/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/pricing-table on the page: turns the names of the two periods into buttons, and shows the prices of the one that
 * is chosen. Without this script all prices are shown.
 */
for ( const table of document.querySelectorAll( '.wp-block-floe-pricing-table.has-periods' ) ) {
	const names = table.querySelectorAll( ':scope > .wp-block-floe-pricing-table__periods > span' );
	if ( names.length === 2 ) {
		const buttons = [ ...names ].map( ( name ) => {
			const button = document.createElement( 'button' );
			button.type = 'button';
			button.textContent = name.textContent;
			name.replaceWith( button );
			return button;
		} );
		const show = ( chosen ) => {
			buttons.forEach( ( button, i ) => button.setAttribute( 'aria-pressed', String( i === chosen ) ) );
			for ( const plan of table.querySelectorAll( ':scope > .wp-block-floe-pricing-plan' ) ) {
				const prices = plan.querySelectorAll( ':scope > .wp-block-floe-pricing-plan__price' );
				// A plan with one price costs the same in both.
				if ( prices.length === 2 ) {
					prices.forEach( ( price, i ) => ( price.hidden = i !== chosen ) );
				}
			}
		};
		buttons.forEach( ( button, i ) => button.addEventListener( 'click', () => {
			table.classList.add( 'is-switched' );
			show( i );
		} ) );
		buttons[ 0 ].parentElement.setAttribute( 'role', 'group' );
		show( 0 );
	}
}
