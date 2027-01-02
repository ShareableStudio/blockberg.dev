/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/hotspots on the page. A point opens by itself: it is a <details>. This closes the one that was open before, and
 * the last one with Escape or a click beside it.
 */
const points = [ ...document.querySelectorAll( '.wp-block-floe-hotspot' ) ];
const closeAllBut = ( kept ) => points.forEach( ( point ) => point !== kept && ( point.open = false ) );

document.addEventListener( 'click', ( { target } ) => closeAllBut( target.closest( '.wp-block-floe-hotspot' ) ) );
document.addEventListener( 'keydown', ( { key } ) => {
	if ( key === 'Escape' ) {
		points.find( ( point ) => point.open && point.contains( document.activeElement ) )?.firstElementChild.focus();
		closeAllBut();
	}
} );
