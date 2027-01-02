/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/before-after on the page: a slider over the images that moves the line. The browser makes it work with a mouse,
 * a finger and the arrow keys.
 */
const CLASS = 'wp-block-floe-before-after';

for ( const figure of document.querySelectorAll( `.${ CLASS }` ) ) {
	const images = figure.querySelectorAll( ':scope > img' );
	if ( images.length === 2 ) {
		const range = document.createElement( 'input' );
		range.type = 'range';
		range.className = `${ CLASS }__range`;
		range.step = 'any';
		const labels = [ ...figure.querySelectorAll( ':scope > span' ) ].map( ( label ) => label.textContent );
		range.setAttribute( 'aria-label', labels.join( ' / ' ) || [ ...images ].map( ( image ) => image.alt ).join( ' / ' ) );
		range.addEventListener( 'input', () => figure.style.setProperty( '--floe-line', `${ range.value }%` ) );
		figure.append( range );
	}
}
