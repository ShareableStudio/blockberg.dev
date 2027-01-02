/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/scroll-story on the page: says which step is being read. The stylesheet does the rest.
 */
for ( const story of document.querySelectorAll( '.wp-block-floe-scroll-story' ) ) {
	const steps = [ ...story.querySelectorAll( ':scope > * > .wp-block-floe-story-step' ) ];
	// Without an image for each step there would be an empty place.
	if ( steps.length > 1 && steps.every( ( step ) => step.querySelector( ':scope > img' ) ) ) {
		const show = ( current ) => steps.forEach( ( step ) => step.classList.toggle( 'is-current', step === current ) );
		story.style.setProperty( '--floe-story-steps', steps.length );
		story.classList.add( 'is-live' );
		show( steps[ 0 ] );

		// The step that is at a line across the screen: in the middle, or under the image on a phone.
		const line = getComputedStyle( steps[ 0 ].lastElementChild ).gridColumnStart === '1' && story.clientWidth < 704 ? 72 : 50;
		const observer = new IntersectionObserver(
			( entries ) => {
				for ( const { isIntersecting, target } of entries ) {
					if ( isIntersecting ) {
						show( target.parentElement );
					}
				}
			},
			{ rootMargin: `-${ line }% 0px -${ 100 - line }% 0px` }
		);
		steps.forEach( ( step ) => observer.observe( step.querySelector( ':scope > .wp-block-floe-story-step__text' ) ) );
	}
}
