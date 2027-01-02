/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/faq on the page: an answer slides open and shut. Opening it is the work of the accordion, which is a <details>
 * in PHP and a button in WordPress; this only makes the way there visible. Without it, answers open at once.
 */
const ITEM = '.wp-block-accordion-item';
const TIMING = { duration: 320, easing: 'cubic-bezier(.3, 0, .1, 1)' };
const isStill = matchMedia( '(prefers-reduced-motion: reduce)' );

for ( const faq of document.querySelectorAll( '.wp-block-floe-faq' ) ) {
	// What each item looked like when it was clicked. Others can close with it.
	const before = new Map();
	const running = new Map();
	const panelOf = ( item ) => item.querySelector( ':scope > .wp-block-accordion-panel' );

	faq.addEventListener(
		'click',
		() => {
			before.clear();
			if ( ! isStill.matches ) {
				for ( const item of faq.querySelectorAll( ITEM ) ) {
					const panel = panelOf( item );
					before.set( item, {
						height: item.getBoundingClientRect().height,
						gap: panel ? getComputedStyle( panel ).marginBlockStart : '0px',
					} );
				}
			}
		},
		true
	);

	const slide = ( item, panel, isOpen ) => {
		const { height, gap } = before.get( item );
		before.delete( item );
		running.get( item )?.cancel();
		item.classList.remove( 'is-moving', 'is-closing' );
		const end = item.getBoundingClientRect().height;
		if ( end === height ) {
			return;
		}
		// The answer stays until the item is shut.
		item.style.setProperty( '--floe-faq-gap', gap );
		item.classList.add( 'is-moving' );
		item.classList.toggle( 'is-closing', ! isOpen );
		panel.animate( { opacity: isOpen ? [ 0, 1 ] : [ 1, 0 ] }, TIMING );
		const move = item.animate( { height: [ `${ height }px`, `${ end }px` ] }, TIMING );
		running.set( item, move );
		move.onfinish = () => {
			running.delete( item );
			item.classList.remove( 'is-moving', 'is-closing' );
			item.style.removeProperty( '--floe-faq-gap' );
		};
	};

	new MutationObserver( ( changes ) => {
		for ( const { target } of changes ) {
			const item = target.closest( ITEM );
			const panel = item && panelOf( item );
			if ( panel && before.has( item ) && ( target === item || target === panel ) ) {
				slide( item, panel, target === item ? item.open : ! panel.hidden && ! panel.inert );
			}
		}
	} ).observe( faq, { subtree: true, attributes: true, attributeFilter: [ 'open', 'hidden', 'inert' ] } );
}
