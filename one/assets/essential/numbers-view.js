/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/numbers on the page: a number counts up when it comes into view. "1,320", "4.9" and "64%" keep their signs on
 * the way.
 */
const DURATION = 1600;

function countUp( element ) {
	const text = element.textContent;
	const [ number ] = text.match( /\d(?:[\d.,\s]*\d)?/ ) ?? [];
	if ( ! number ) {
		return;
	}
	const [ before, after ] = [ text.slice( 0, text.indexOf( number ) ), text.slice( text.indexOf( number ) + number.length ) ];
	const end = Number( number.replace( /\D/g, '' ) );
	// "4.9" always has a digit before its point. In "1,320" the comma only comes when it is needed.
	const decimals = /[.,](\d+)$/.exec( number )?.[ 1 ].length ?? 0;
	const fewest = decimals === 3 ? 1 : decimals + 1;

	const write = ( value ) => {
		const digits = [ ...String( value ).padStart( fewest, '0' ) ];
		let result = '';
		for ( let i = number.length - 1; i >= 0 && digits.length; i-- ) {
			result = ( /\d/.test( number[ i ] ) ? digits.pop() : number[ i ] ) + result;
		}
		element.textContent = before + result + after;
	};

	const start = performance.now();
	const step = ( now ) => {
		const done = Math.min( 1, Math.max( 0, now - start ) / DURATION );
		if ( done === 1 ) {
			element.textContent = text;
			return;
		}
		write( Math.round( end * ( 1 - ( 1 - done ) ** 4 ) ) );
		requestAnimationFrame( step );
	};
	requestAnimationFrame( step );
}

if ( ! matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
	const observer = new IntersectionObserver( ( entries ) => {
		for ( const { isIntersecting, target } of entries ) {
			if ( isIntersecting ) {
				observer.unobserve( target );
				countUp( target );
			}
		}
	} );
	document.querySelectorAll( '.wp-block-floe-number__value' ).forEach( ( value ) => observer.observe( value ) );
}
