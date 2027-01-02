// The page without Floes and with them.
const stage = document.getElementById('stage');
const drag = document.getElementById('drag');
stage.classList.add('opens');
drag.addEventListener('input', () => {
	stage.classList.remove('opens');
	stage.style.setProperty('--at', drag.value + '%');
});

// The Floes in the title drift a little with the mouse, like ice.
const hero = document.querySelector('.hero');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
	hero.addEventListener('pointermove', ({ pointerType, clientX, clientY }) => {
		if (pointerType === 'mouse') {
			const { left, top, width, height } = hero.getBoundingClientRect();
			hero.style.setProperty('--mx', ((clientX - left) / width - .5).toFixed(3));
			hero.style.setProperty('--my', ((clientY - top) / height - .5).toFixed(3));
		}
	});
	hero.addEventListener('pointerleave', () => ['--mx', '--my'].forEach((name) => hero.style.removeProperty(name)));
}

// A Floe plays while you point at it, and once when it comes into view.
const cards = [...document.querySelectorAll('.card')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
	seen.unobserve(target);
	target.classList.add('on');
	setTimeout(() => target.matches(':hover') || target.classList.remove('on'), 2200);
}), { threshold: 0.9 });
cards.forEach((card) => {
	card.addEventListener('pointerenter', () => {
		clearTimeout(card.rest);
		card.classList.add('on');
	});
	// A finger leaves as soon as it is lifted: the Floe then plays for a while.
	card.addEventListener('pointerleave', ({ pointerType }) => {
		clearTimeout(card.rest);
		card.rest = setTimeout(() => card.classList.remove('on'), pointerType === 'mouse' ? 0 : 3000);
	});
	card.addEventListener('focusin', () => card.classList.add('on'));
	card.addEventListener('focusout', () => card.classList.remove('on'));
	if (!calm) {
		seen.observe(card);
	}
});

// The ice over what is coming melts where the mouse or the finger is.
document.querySelectorAll('.ice .v').forEach((view) => ['pointerdown', 'pointermove'].forEach((name) => view.addEventListener(name, ({ clientX, clientY }) => {
	const { left, top } = view.getBoundingClientRect();
	view.style.setProperty('--fx', clientX - left + 'px');
	view.style.setProperty('--fy', clientY - top + 'px');
})));

// The two blocks in the title of Advanced play when they come into view, and again when you point at them.
const nightHead = document.querySelector('.night-head');
const play = () => {
	nightHead.classList.remove('plays');
	void nightHead.offsetWidth;
	nightHead.classList.add('plays');
};
new IntersectionObserver(([{ isIntersecting }], watcher) => {
	if (isIntersecting) {
		watcher.disconnect();
		play();
	}
}, { threshold: 0.4 }).observe(nightHead);
nightHead.querySelectorAll('.brick2').forEach((brick) => brick.addEventListener('pointerenter', play));

const list = document.getElementById('cards');
let last;
// What is under the cards slides to its new place.
const resize = (from) => list.animate({ height: [from + 'px', list.offsetHeight + 'px'] }, { duration: 450, easing: 'cubic-bezier(.3,0,.1,1)' });
const filters = [...document.querySelectorAll('[data-show]')];
filters.forEach((filter) => filter.addEventListener('click', () => {
	const change = () => {
		filters.forEach((other) => other.setAttribute('aria-pressed', String(other === filter)));
		cards.filter((card) => card.dataset.group).forEach((card) => { card.hidden = filter.dataset.show !== '' && card.dataset.group !== filter.dataset.show; });
	};
	const from = list.offsetHeight;
	if (calm) {
		change();
	} else if (document.startViewTransition) {
		document.documentElement.classList.add('sorts');
		const sorting = document.startViewTransition(() => {
			change();
			resize(from);
		});
		sorting.finished.finally(() => document.documentElement.classList.toggle('sorts', sorting !== last));
		last = sorting;
	} else {
		change();
		resize(from);
	}
}));

// The iceberg of switches.
const blocks = [...document.querySelectorAll('.b')];
const groups = [...document.querySelectorAll('[data-all]')];
const told = document.getElementById('told');
const isOn = (block) => block.getAttribute('aria-pressed') === 'true';
function turn(block, on) {
	block.setAttribute('aria-pressed', String(on));
}
function show(text) {
	groups.forEach((group) => {
		const on = blocks.filter((block) => block.dataset.group === group.dataset.all).map(isOn);
		group.checked = on.every(Boolean);
		group.indeterminate = !group.checked && on.some(Boolean);
	});
	told.textContent = text ?? `All ${blocks.length} are on.`;
}
blocks.forEach((block, index) => {
	// Blocks on the left drift to the left, the others to the right.
	const row = [...block.parentNode.children];
	const side = row.indexOf(block) < row.length / 2 ? -1 : 1;
	block.style.setProperty('--x', side * (2 + (index * 7) % 6) + 'px');
	block.style.setProperty('--y', 2 + (index * 5) % 5 + 'px');
	block.style.setProperty('--r', side * (2 + index % 4) + 'deg');
	block.addEventListener('click', () => {
		turn(block, !isOn(block));
		show(isOn(block)
			? `${block.textContent} is on again. Writers can add it.`
			: `${block.textContent} is off. Writers can't add a new one. Pages that already use it stay as they are, and can still be edited.`);
	});
});
groups.forEach((group) => group.addEventListener('change', () => {
	const on = group.checked;
	blocks.filter((block) => block.dataset.group === group.dataset.all).forEach((block) => turn(block, on));
	const name = group.parentNode.textContent.trim();
	show(on ? `${name} is on again, with all its Floes.` : `${name} is off, with all its Floes. Pages that already use them stay as they are, and can still be edited.`);
}));
show();

// The code for one framework at a time. Without this file they are all there, one below the other.
const kits = [...document.querySelectorAll('.kit')];
const kitButtons = [...document.querySelectorAll('[data-kit]')];
const openKit = (name) => {
	if (kits.some((kit) => kit.id === name)) {
		kits.forEach((kit) => { kit.hidden = kit.id !== name; });
		kitButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.kit === name)));
	}
};
document.querySelector('.kits').hidden = false;
openKit(kits[0].id);
openKit(location.hash.slice(1));
addEventListener('hashchange', () => openKit(location.hash.slice(1)));
kitButtons.forEach((button) => button.addEventListener('click', () => openKit(button.dataset.kit)));
// The links at the top: the code has to be there before the browser goes to it.
document.querySelectorAll('.fits a').forEach((link) => link.addEventListener('click', () => openKit(link.hash.slice(1))));

// What is below the window fades in and rises when it is scrolled to, once.
if (!calm) {
	const reveal = (part, delay = 0) => {
		rising.unobserve(part);
		part.classList.remove('waits');
		part.animate({ opacity: [0, 1], translate: ['0 32px', '0 0'] }, { duration: 700, delay, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.2,1)' });
	};
	const rising = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting)
		.forEach(({ target }, index) => reveal(target, Math.min(index, 4) * 70)), { rootMargin: '0px 0px -8% 0px' });
	document.querySelectorAll('.head, .night-head, .tour, .pile, .under, .card, .examples h2, .examples .lead, .shots a, .say, .berg, .ways h2, .two > div, .ask > div').forEach((part) => {
		if (part.getBoundingClientRect().top > innerHeight) {
			part.classList.add('waits');
			rising.observe(part);
		}
	});
	// The keyboard can get there before the page has scrolled.
	document.addEventListener('focusin', ({ target }) => {
		const part = target.closest('.waits');
		if (part) {
			reveal(part);
		}
	});
}
