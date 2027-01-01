/**
 * This file is part of Blockberg.
 *
 * @copyright 2026 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 *
 * The server of the demo, inside the visitor's browser: it answers `media.php` as Blockberg Media does in PHP
 * (docs/http-api.md there) and keeps the files in the browser's cache. Nothing is sent anywhere.
 */
const STORE = 'blockberg-demo-1';
const BASE = new URL('./', self.location).pathname;
const API = BASE + 'media.php';
const FILES = BASE + 'uploads/';
const INDEX = BASE + 'uploads.json';
const MAX_BYTES = 10 * 1024 * 1024;
const ALL = ['View', 'Upload', 'CreateFolder', 'Rename', 'Move', 'Copy', 'Delete', 'EditImage', 'EditDetails'];
const TYPES = {
	jpg: ['image', 'image/jpeg'], jpeg: ['image', 'image/jpeg'], png: ['image', 'image/png'],
	gif: ['image', 'image/gif'], webp: ['image', 'image/webp'],
	mp4: ['video', 'video/mp4'], webm: ['video', 'video/webm'],
	mp3: ['audio', 'audio/mpeg'], ogg: ['audio', 'audio/ogg'], wav: ['audio', 'audio/wav'],
	pdf: ['document', 'application/pdf'],
};
const EDITABLE = ['image/jpeg', 'image/png', 'image/webp'];
const SAMPLES = ['iceberg-day.jpg', 'iceberg-dusk.jpg', 'landscapes/iceberg-night.jpg', 'iceberg-green.jpg'];

class Refusal extends Error {
	constructor(status, code, message) {
		super(message);
		this.status = status;
		this.code = code;
	}
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
	const url = new URL(event.request.url);
	if (url.origin !== self.location.origin) {
		return;
	}
	const action = url.searchParams.get('r');
	if (url.pathname === API && ['thumbnail', 'download'].includes(action)) {
		event.respondWith(sendFile(event.request, clean(url.searchParams.get('path')), action === 'download'));
	} else if (url.pathname === API) {
		event.respondWith(answer(event.request, url));
	} else if (url.pathname.startsWith(FILES)) {
		event.respondWith(sendFile(event.request, decodeURIComponent(url.pathname.slice(FILES.length))));
	}
});

// One request at a time changes the list.
let queue = Promise.resolve();
function inTurn(work) {
	const result = queue.then(work);
	queue = result.catch(() => {});
	return result;
}

async function answer(request, url) {
	try {
		return await inTurn(() => route(request, url));
	} catch (error) {
		const known = error instanceof Refusal;
		if (!known) {
			console.error(error);
		}
		return json({ error: known ? error.message : 'The demo could not do that.', code: known ? error.code : 'server' }, known ? error.status : 500);
	}
}

async function route(request, url) {
	const values = Object.fromEntries(url.searchParams);
	const name = values.r;
	if (name === 'picker.js') {
		return fetch(BASE + 'library/picker.js');
	}
	if (name === 'asset') {
		return fetch(BASE + 'library/' + (values.name === 'app.css' ? 'app.css' : 'app.js'));
	}
	if (name === 'app') {
		return page(values.locale);
	}

	const list = await load();
	if (request.method === 'GET') {
		switch (name) {
			case 'config': return json(settings());
			case 'items': return json(items(list, values));
			case 'folders': return json({ folders: foldersIn(list, clean(values.folder)) });
		}
		throw new Refusal(404, 'not_found', 'There is no such address.');
	}

	const isJson = (request.headers.get('Content-Type') ?? '').includes('json');
	Object.assign(values, isJson ? await request.json() : Object.fromEntries(await request.formData()));
	const change = changes[name];
	if (!change) {
		throw new Refusal(404, 'not_found', 'There is no such address.');
	}
	const result = await change(list, values);
	await save(list);
	return json(result);
}

const changes = {
	async upload(list, { folder, file }) {
		if (!(file instanceof File)) {
			throw new Refusal(422, 'invalid_input', 'No file was sent.');
		}
		const type = typeOf(file.name);
		if (!type) {
			throw new Refusal(415, 'file_type', 'This type of file is not allowed.');
		}
		if (file.size > MAX_BYTES) {
			throw new Refusal(413, 'too_large', 'The file is too large for the demo.');
		}
		const parent = existingFolder(list, clean(folder));
		return put(list, free(list, join(parent, plainName(file.name))), file, type[1]);
	},

	async 'folder/create'(list, { folder, name }) {
		const path = join(existingFolder(list, clean(folder)), plainName(name));
		if (list[path]) {
			throw new Refusal(409, 'conflict', 'That name is taken.');
		}
		list[path] = { folder: true, modified: now() };
		return describe(list, path);
	},

	async rename(list, { path, name }) {
		const from = existing(list, clean(path));
		const to = join(parentOf(from), plainName(name));
		if (!list[from].folder && typeOf(to)?.[1] !== typeOf(from)[1]) {
			throw new Refusal(415, 'file_type', 'The ending of the name has to stay.');
		}
		if (to !== from) {
			if (list[to]) {
				throw new Refusal(409, 'conflict', 'That name is taken.');
			}
			await transfer(list, from, to, true);
		}
		return describe(list, to);
	},

	async move(list, { paths, target }) {
		const folder = existingFolder(list, clean(target));
		const moves = selection(list, paths).map((from) => ({ from, to: join(folder, nameOf(from)) }));
		for (const { from, to } of moves) {
			if (list[from].folder && isWithin(folder, from)) {
				throw new Refusal(422, 'invalid_path', 'A folder can\'t be moved into itself.');
			}
			if (list[to] || moves.filter((other) => other.to === to).length > 1) {
				throw new Refusal(409, 'conflict', `"${nameOf(from)}" exists already in that folder.`);
			}
		}
		for (const { from, to } of moves) {
			await transfer(list, from, to, true);
		}
		return { moved: moves };
	},

	async copy(list, { paths, target }) {
		const folder = existingFolder(list, clean(target));
		const copied = [];
		for (const from of selection(list, paths)) {
			if (list[from].folder && isWithin(folder, from)) {
				throw new Refusal(422, 'invalid_path', 'A folder can\'t be copied into itself.');
			}
			const to = free(list, join(folder, nameOf(from)));
			await transfer(list, from, to, false);
			copied.push({ from, to });
		}
		return { copied };
	},

	async delete(list, { paths }) {
		const deleted = selection(list, paths);
		const cache = await caches.open(STORE);
		for (const path of deleted) {
			for (const item of Object.keys(list).filter((other) => isWithin(other, path))) {
				await cache.delete(address(item));
				delete list[item];
			}
		}
		return { deleted };
	},

	async details(list, { path, alt = '', caption = '' }) {
		const file = existing(list, clean(path));
		Object.assign(list[file], { alt: alt.trim(), caption: caption.trim() });
		return describe(list, file);
	},

	async 'image/edit'(list, { path, ...change }) {
		const file = existing(list, clean(path));
		const { mime, alt, caption } = list[file];
		if (!EDITABLE.includes(mime)) {
			throw new Refusal(422, 'image', 'This picture can\'t be edited.');
		}
		const blob = await edit(await content(file), mime, change);
		const target = change.asCopy ? free(list, file) : file;
		return put(list, target, blob, mime, { alt, caption });
	},
};

/** Turns, mirrors, crops and makes smaller, in this order. */
async function edit(blob, mime, { rotate = 0, flipHorizontal, flipVertical, crop, maxWidth, maxHeight }) {
	const picture = await createImageBitmap(blob);
	const turned = Math.abs(rotate) % 180 === 90;
	const width = turned ? picture.height : picture.width;
	const height = turned ? picture.width : picture.height;
	const area = crop ?? { x: 0, y: 0, width, height };
	const scale = Math.min(1, (maxWidth || Infinity) / area.width, (maxHeight || Infinity) / area.height);
	const canvas = new OffscreenCanvas(Math.max(1, Math.round(area.width * scale)), Math.max(1, Math.round(area.height * scale)));
	const context = canvas.getContext('2d');
	context.scale(scale, scale);
	context.translate(-area.x + width / 2, -area.y + height / 2);
	context.scale(flipHorizontal ? -1 : 1, flipVertical ? -1 : 1);
	context.rotate((rotate * Math.PI) / 180);
	context.drawImage(picture, -picture.width / 2, -picture.height / 2);
	return canvas.convertToBlob({ type: mime, quality: 0.9 });
}

function items(list, { folder = '', search = '', type = '', sort = 'name', descending = '', page = 1, perPage = 60 }) {
	const parent = existingFolder(list, clean(folder));
	const wanted = type.split(',').filter(Boolean);
	const found = Object.keys(list).filter((path) =>
		search ? path !== parent && isWithin(path, parent) && nameOf(path).toLowerCase().includes(search.toLowerCase()) : parentOf(path) === parent);
	const files = found.filter((path) => !list[path].folder).map((path) => describe(list, path))
		.filter((file) => wanted.length === 0 || wanted.includes(file.type) || wanted.includes(file.mime))
		.sort((a, b) => (sort === 'name' ? 0 : a[sort] - b[sort]) || byName(a, b));
	if (['1', 'true'].includes(descending)) {
		files.reverse();
	}
	const size = Number(perPage);
	return {
		folder: parent, can: ALL,
		folders: found.filter((path) => list[path].folder).map((path) => describe(list, path)).sort(byName),
		files: files.slice((page - 1) * size, page * size),
		total: files.length, page: Number(page), pages: Math.max(1, Math.ceil(files.length / size)),
	};
}

function foldersIn(list, parent) {
	return Object.keys(list).filter((path) => list[path].folder && parentOf(path) === parent)
		.map((path) => describe(list, path)).sort(byName);
}

function settings() {
	const types = {};
	for (const [ending, [kind]] of Object.entries(TYPES)) {
		(types[kind] ??= []).push(ending);
	}
	return { types, editable: EDITABLE, maxBytes: MAX_BYTES, uploadFromUrl: false, slugNames: false, csrfToken: 'demo' };
}

function describe(list, path) {
	const item = list[path];
	if (item.folder) {
		return { id: path, name: nameOf(path), modified: item.modified };
	}
	return {
		id: path, url: address(path), alt: item.alt ?? '', width: item.width ?? null, height: item.height ?? null,
		mime: item.mime, name: nameOf(path), size: item.size, caption: item.caption ?? '',
		type: typeOf(path)[0], modified: item.modified,
	};
}

/* Storage: a list of all items, and one cache entry for each file. */

async function load() {
	const cache = await caches.open(STORE);
	const stored = await cache.match(INDEX);
	if (stored) {
		return stored.json();
	}
	const list = { landscapes: { folder: true, modified: now() } };
	for (const path of SAMPLES) {
		const sample = await fetch(BASE + 'files/' + nameOf(path));
		if (sample.ok) {
			await put(list, path, await sample.blob(), 'image/jpeg', { alt: 'An iceberg built from blocks' });
		}
	}
	await save(list);
	return list;
}

async function save(list) {
	await (await caches.open(STORE)).put(INDEX, json(list));
}

async function put(list, path, blob, mime, details = {}) {
	const item = { ...details, mime, size: blob.size, modified: now() };
	if (mime.startsWith('image/')) {
		const picture = await createImageBitmap(blob).catch(() => {
			throw new Refusal(415, 'file_type', 'The picture can\'t be read.');
		});
		Object.assign(item, { width: picture.width, height: picture.height });
		picture.close();
	}
	await store(path, blob, mime);
	list[path] = item;
	return describe(list, path);
}

async function store(path, blob, mime) {
	const headers = { 'Content-Type': mime, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' };
	await (await caches.open(STORE)).put(address(path), new Response(blob, { headers }));
}

async function content(path) {
	const stored = await (await caches.open(STORE)).match(address(path));
	if (!stored) {
		throw new Refusal(404, 'not_found', 'The file does not exist.');
	}
	return stored.blob();
}

async function transfer(list, from, to, isMove) {
	const cache = await caches.open(STORE);
	for (const path of Object.keys(list).filter((other) => isWithin(other, from))) {
		const target = to + path.slice(from.length);
		if (!list[path].folder) {
			await store(target, await content(path), list[path].mime);
		}
		list[target] = { ...list[path] };
		if (isMove) {
			await cache.delete(address(path));
			delete list[path];
		}
	}
}

async function sendFile(request, path, asDownload = false) {
	let blob;
	try {
		await inTurn(load);
		blob = await content(path);
	} catch {
		return new Response('Not found', { status: 404 });
	}
	const headers = { 'Content-Type': blob.type, 'Accept-Ranges': 'bytes', 'Content-Length': String(blob.size) };
	if (asDownload) {
		headers['Content-Disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent(nameOf(path))}`;
	}
	// Safari plays video and sound only from parts.
	const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('Range') ?? '');
	if (range) {
		const start = Number(range[1]);
		const end = Math.min(range[2] === '' ? Infinity : Number(range[2]), blob.size - 1);
		headers['Content-Range'] = `bytes ${start}-${end}/${blob.size}`;
		headers['Content-Length'] = String(end - start + 1);
		return new Response(blob.slice(start, end + 1, blob.type), { status: 206, headers });
	}
	return new Response(blob, { headers });
}

/* Paths */

const now = () => Math.floor(Date.now() / 1000);
const address = (path) => FILES + path.split('/').map(encodeURIComponent).join('/');
const nameOf = (path) => path.split('/').pop();
const parentOf = (path) => path.split('/').slice(0, -1).join('/');
const join = (folder, name) => (folder === '' ? name : `${folder}/${name}`);
const isWithin = (path, folder) => folder === '' || path === folder || path.startsWith(folder + '/');
const typeOf = (path) => (Object.hasOwn(TYPES, ending(path)) ? TYPES[ending(path)] : null);
const ending = (path) => nameOf(path).split('.').pop().toLowerCase();
const byName = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
const clean = (path) => String(path ?? '').split('/').filter(Boolean).join('/');

function plainName(name) {
	const plain = String(name ?? '').trim();
	if (plain === '' || plain.startsWith('.') || /[\/\\:*?"<>|\x00-\x1f]/.test(plain) || plain.length > 200) {
		throw new Refusal(422, 'invalid_path', 'That name can\'t be used.');
	}
	return plain;
}

function existing(list, path) {
	if (!Object.hasOwn(list, path)) {
		throw new Refusal(404, 'not_found', 'That does not exist.');
	}
	return path;
}

function existingFolder(list, path) {
	if (path !== '' && !list[existing(list, path)].folder) {
		throw new Refusal(404, 'not_found', 'That folder does not exist.');
	}
	return path;
}

function selection(list, paths) {
	return [paths ?? []].flat().map((path) => existing(list, clean(path)));
}

function free(list, path) {
	const dot = nameOf(path).lastIndexOf('.');
	const at = dot > 0 && !list[path]?.folder ? path.length - nameOf(path).length + dot : path.length;
	let result = path;
	for (let number = 2; Object.hasOwn(list, result); number++) {
		result = `${path.slice(0, at)}-${number}${path.slice(at)}`;
	}
	return result;
}

/* Answers */

function json(value, status = 200) {
	return new Response(JSON.stringify(value), { status, headers: { 'Content-Type': 'application/json' } });
}

function page(locale) {
	const language = ['en', 'vi'].includes(locale) ? ` lang="${locale}" data-locale="${locale}"` : ' lang="en"';
	return new Response(`<!DOCTYPE html><html${language}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Blockberg Media</title>
<link rel="stylesheet" href="../fonts/fonts.css"><style>:root{--blockberg-media-font:Geist,system-ui,sans-serif}</style>
<link rel="stylesheet" href="library/app.css"><script type="module" src="library/app.js"></script></head>
<body><div id="app"></div></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
