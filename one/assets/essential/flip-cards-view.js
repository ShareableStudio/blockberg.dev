/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/flip-cards on the page: a card turns around under the mouse, with a tap and with the keyboard.
 */
for ( const cards of document.querySelectorAll( '.wp-block-floe-flip-cards' ) ) {
	for ( const card of cards.querySelectorAll( ':scope > .wp-block-floe-flip-card' ) ) {
		const front = card.querySelector( ':scope > .wp-block-floe-flip-card__front' );
		const back = card.querySelector( ':scope > .wp-block-floe-flip-card__back' );
		const button = document.createElement( 'button' );
		let pointer = '';
		const turn = ( isTurned ) => {
			card.classList.toggle( 'is-turned', isTurned );
			button.setAttribute( 'aria-expanded', String( isTurned ) );
		};
		button.type = 'button';
		button.className = 'wp-block-floe-flip-card__turn';
		button.setAttribute( 'aria-label', front.textContent.trim() || '↻' );
		front.append( button );
		turn( false );

		// A quick click of the mouse comes while the card is still turning: it must not turn it back. The keyboard has detail 0.
		button.addEventListener( 'click', ( { detail } ) =>
			turn( ( pointer === 'mouse' && detail > 0 ) || ! card.classList.contains( 'is-turned' ) )
		);
		card.addEventListener( 'pointerdown', ( { pointerType } ) => ( pointer = pointerType ) );
		// The mouse turns the card by being there: a click on the back, or a text that is selected, leaves it as it is.
		back.addEventListener( 'click', ( { target } ) => {
			if ( pointer !== 'mouse' && ! target.closest( 'a, button' ) ) {
				turn( ! card.classList.contains( 'is-turned' ) );
			}
		} );
		card.addEventListener( 'pointerenter', ( { pointerType } ) => pointerType === 'mouse' && turn( true ) );
		card.addEventListener( 'pointerleave', ( { pointerType } ) => pointerType === 'mouse' && turn( false ) );
	}
	cards.classList.add( 'is-live' );
}
