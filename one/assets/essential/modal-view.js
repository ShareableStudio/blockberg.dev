/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/modal on the page: what the <details> would open below the button opens in a window over the page.
 */
for ( const modal of document.querySelectorAll( '.wp-block-floe-modal' ) ) {
	const button = modal.querySelector( ':scope > summary' );
	const content = modal.querySelector( ':scope > .wp-block-floe-modal__content' );
	const open = document.createElement( 'dialog' );
	const close = document.createElement( 'button' );

	open.className = 'wp-block-floe-modal__window';
	open.setAttribute( 'aria-label', button.textContent.trim() );
	close.type = 'button';
	close.className = 'wp-block-floe-modal__close';
	close.setAttribute( 'aria-label', modal.dataset.closeLabel || 'Close' );
	close.innerHTML =
		'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
	open.append( close );
	button.setAttribute( 'aria-haspopup', 'dialog' );

	button.addEventListener( 'click', ( event ) => {
		event.preventDefault();
		if ( ! open.isConnected ) {
			// Beside the button, so that it has the same font.
			modal.after( open );
			open.append( content );
		}
		open.showModal();
	} );
	close.addEventListener( 'click', () => open.close() );

	// Beside the window. A text that is selected and let go outside doesn't count.
	let isOutside = false;
	open.addEventListener( 'pointerdown', ( { target, clientX, clientY } ) => {
		const { left, right, top, bottom } = open.getBoundingClientRect();
		isOutside = target === open && ( clientX < left || clientX > right || clientY < top || clientY > bottom );
	} );
	open.addEventListener( 'click', ( { target } ) => isOutside && target === open && open.close() );
}
