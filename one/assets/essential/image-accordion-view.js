/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/image-accordion on the page: one image is open, and the others make room. It opens under the mouse, with a tap
 * and with the keyboard.
 */
for ( const accordion of document.querySelectorAll( '.wp-block-floe-image-accordion' ) ) {
	const panels = [ ...accordion.querySelectorAll( ':scope > * > .wp-block-floe-image-panel' ) ];
	if ( panels.length > 1 ) {
		const open = ( chosen ) =>
			panels.forEach( ( panel ) => {
				panel.classList.toggle( 'is-open', panel === chosen );
				panel.lastElementChild.setAttribute( 'aria-expanded', String( panel === chosen ) );
			} );
		panels.forEach( ( panel, i ) => {
			const button = document.createElement( 'button' );
			button.type = 'button';
			button.className = 'wp-block-floe-image-panel__open';
			button.setAttribute(
				'aria-label',
				panel.querySelector( '.wp-block-floe-image-panel__title' )?.textContent || String( i + 1 )
			);
			button.addEventListener( 'click', () => open( panel ) );
			panel.addEventListener( 'pointerenter', ( { pointerType } ) => pointerType === 'mouse' && open( panel ) );
			panel.append( button );
		} );
		open( panels[ 0 ] );
		accordion.classList.add( 'is-live' );
	}
}
