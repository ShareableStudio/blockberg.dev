/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/card-stack on the page: each card stays where it is while the next one comes over it. The browser holds them in
 * place (position: sticky); this says where, and how deep in the pile each of them is. Without this script, and for
 * visitors who prefer less motion, the cards are below each other.
 */
const clamp = ( value ) => Math.min( Math.max( value, 0 ), 1 );

// Inside a part of the page that cuts off or scrolls by itself, nothing can stay in place.
function canStick( element ) {
	for ( let parent = element.parentElement; parent && parent !== document.body; parent = parent.parentElement ) {
		if ( ! [ 'visible', 'clip' ].includes( getComputedStyle( parent ).overflowY ) ) {
			return false;
		}
	}
	return true;
}

function start( stack ) {
	const cards = [ ...stack.querySelectorAll( ':scope > .wp-block-floe-stack-card' ) ];
	if ( cards.length < 2 || ! canStick( stack ) ) {
		return;
	}
	const fillsScreen = stack.classList.contains( 'is-style-screen' );
	stack.classList.add( 'is-live' );

	// From one card to the next, and where each stays, from the top of the window.
	let distance = 1;
	let tops = [];
	const place = ( index ) => stack.getBoundingClientRect().top + index * distance;

	function update() {
		let depth = 0;
		for ( let index = cards.length - 1; index >= 0; index-- ) {
			const arrival = index ? clamp( 1 - ( place( index ) - tops[ index ] ) / distance ) : 1;
			cards[ index ].style.setProperty( '--floe-depth', depth.toFixed( 3 ) );
			cards[ index ].style.setProperty( '--floe-arrival', arrival.toFixed( 3 ) );
			depth += arrival;
		}
	}

	function measure() {
		// All as high as the highest, or a card would show below the one that covers it.
		stack.style.removeProperty( '--floe-height' );
		const height = Math.max( ...cards.map( ( card ) => card.offsetHeight ) );
		stack.style.setProperty( '--floe-height', `${ height }px` );
		distance = height + parseFloat( getComputedStyle( cards[ 1 ] ).marginTop );

		// In the middle of the window, a little lower each. One that is higher than the window stays when its end is in view.
		const view = document.documentElement.clientHeight;
		const step = fillsScreen ? 0 : Math.min( 14, 70 / ( cards.length - 1 ) );
		const space = view - height - step * ( cards.length - 1 );
		const first = fillsScreen ? Math.min( space, 0 ) : Math.min( space / 2, space - 16 );
		tops = cards.map( ( _, index ) => first + index * step );
		cards.forEach( ( card, index ) => {
			card.style.top = `${ tops[ index ] }px`;
		} );
		update();
	}

	let isWaiting = false;
	const onScroll = () => {
		if ( ! isWaiting ) {
			isWaiting = true;
			requestAnimationFrame( () => {
				isWaiting = false;
				update();
			} );
		}
	};
	new IntersectionObserver( ( [ { isIntersecting } ] ) => {
		update();
		window[ isIntersecting ? 'addEventListener' : 'removeEventListener' ]( 'scroll', onScroll, { passive: true } );
	} ).observe( stack );

	// The keyboard reaches a link that the next card covers: go back to where its own card is on top. First the browser
	// scrolls to it, as it does for every link.
	stack.addEventListener( 'focusin', ( { target } ) =>
		requestAnimationFrame( () => {
			const index = cards.findIndex( ( card ) => card.contains( target ) );
			const next = cards[ index + 1 ];
			if ( next && index >= 0 && next.getBoundingClientRect().top < target.getBoundingClientRect().bottom ) {
				window.scrollTo( { top: window.scrollY + place( index ) - tops[ index ], behavior: 'instant' } );
			}
		} )
	);

	measure();
	new ResizeObserver( measure ).observe( stack );
	window.addEventListener( 'resize', measure );
}

if ( ! matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
	document.querySelectorAll( '.wp-block-floe-card-stack' ).forEach( start );
}
