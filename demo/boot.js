/**
 * This file is part of Blockberg.
 *
 * @copyright 2026 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 *
 * Starts the demo's server (sw.js) and waits until it answers for this page.
 */
const base = new URL('./', document.currentScript.src);

/** @return {Promise<boolean>} False where the browser has no service workers, such as some private windows. */
window.demoServer = (async () => {
	if (!navigator.serviceWorker) {
		return false;
	}
	try {
		await navigator.serviceWorker.register(new URL('sw.js', base), { scope: base.pathname });
		if (!navigator.serviceWorker.controller) {
			await Promise.race([
				new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true })),
				new Promise((resolve) => setTimeout(resolve, 5000)),
			]);
		}
		return navigator.serviceWorker.controller !== null;
	} catch (error) {
		console.error(error);
		return false;
	}
})();

/** Brings back the first files. */
window.resetDemoFiles = () => caches.delete('blockberg-demo-1');
