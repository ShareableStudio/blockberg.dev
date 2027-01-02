/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/carousel on the page: buttons to go on and back, and a line that shows how far it is. The slides scroll by
 * themselves.
 */
const arrow = ( path ) =>
	`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${ path }" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

for ( const carousel of document.querySelectorAll( '.wp-block-floe-carousel' ) ) {
	const slides = carousel.querySelector( ':scope > .wp-block-floe-carousel__slides' );
	const bar = document.createElement( 'div' );
	const line = document.createElement( 'span' );
	const button = ( label, path, direction ) => {
		const element = document.createElement( 'button' );
		element.type = 'button';
		element.setAttribute( 'aria-label', label );
		element.innerHTML = arrow( path );
		element.addEventListener( 'click', () => {
			const [ first, second ] = slides.children;
			const step = second ? Math.abs( second.offsetLeft - first.offsetLeft ) : slides.clientWidth;
			slides.scrollBy( {
				left: step * direction * ( getComputedStyle( slides ).direction === 'rtl' ? -1 : 1 ),
				behavior: matchMedia( '(prefers-reduced-motion: reduce)' ).matches ? 'instant' : 'smooth',
			} );
		} );
		return element;
	};
	const back = button( carousel.dataset.previousLabel || 'Back', 'm15 5-7 7 7 7', -1 );
	const next = button( carousel.dataset.nextLabel || 'Next', 'm9 5 7 7-7 7', 1 );

	bar.className = 'wp-block-floe-carousel__bar';
	bar.append( line, back, next );
	carousel.append( bar );
	carousel.classList.add( 'is-live' );

	const update = () => {
		const hidden = slides.scrollWidth - slides.clientWidth;
		const at = Math.abs( slides.scrollLeft );
		bar.hidden = hidden < 2;
		bar.style.display = bar.hidden ? 'none' : '';
		slides.tabIndex = bar.hidden ? -1 : 0;
		back.disabled = at < 2;
		next.disabled = at > hidden - 2;
		line.style.setProperty( '--floe-part', `${ ( slides.clientWidth / slides.scrollWidth ) * 100 }%` );
		line.style.setProperty( '--floe-at', `${ hidden > 0 ? ( at / hidden ) * 100 : 0 }%` );
	};
	slides.addEventListener( 'scroll', update, { passive: true } );
	new ResizeObserver( update ).observe( slides );
	update();
}
