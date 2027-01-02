/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * An effect that a site can switch on: what is below the window fades in and rises a little when it is scrolled to,
 * once. Without this script, or for someone who asked for less motion, everything is there from the start.
 *
 * It looks at the content of a page in WordPress. Elsewhere, give the element around the content the attribute
 * data-floe-fade-up.
 */
const ROOTS = '[data-floe-fade-up], .wp-block-post-content, .entry-content';
const WAITS = 'floe-fade-up-waits';

// A section as wide as the page keeps its background in place: what is in it moves.
const partsOf = ( root ) =>
	[ ...root.children ].flatMap( ( child ) => {
		if ( child.matches( '.wp-block-cover' ) ) {
			return [ ...child.querySelectorAll( ':scope > .wp-block-cover__inner-container' ) ];
		}
		return child.matches( '.wp-block-group.alignfull' ) ? partsOf( child ) : child;
	} );

if ( ! matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
	const show = ( part ) => {
		observer.unobserve( part );
		part.classList.remove( WAITS );
	};
	const observer = new IntersectionObserver(
		( entries ) => {
			for ( const { target, isIntersecting } of entries ) {
				if ( isIntersecting ) {
					show( target );
					target.animate(
						{ opacity: [ 0, 1 ], translate: [ '0 28px', '0 0' ] },
						{ duration: 700, easing: 'cubic-bezier(.2, .7, .2, 1)' }
					);
				}
			}
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);

	for ( const root of document.querySelectorAll( ROOTS ) ) {
		// Not the posts in a list on the page: they move with the list.
		if ( root.parentElement.closest( ROOTS ) ) {
			continue;
		}
		for ( const part of partsOf( root ) ) {
			if ( part.getBoundingClientRect().top > innerHeight ) {
				part.classList.add( WAITS );
				observer.observe( part );
			}
		}
	}

	// The keyboard can get there before the page has scrolled.
	document.addEventListener( 'focusin', ( { target } ) => {
		const part = target.closest( `.${ WAITS }` );
		if ( part ) {
			show( part );
		}
	} );
}
