/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/logo-list on the page: the logos pass by in a belt that never ends. It is the list and as many copies of it as
 * fill the width, and a button that stops it. Without this script, or for people who want less motion, they are an ordinary row.
 */
const SPEED = 50; // Pixels a second.

async function start( list ) {
	const images = [ ...list.querySelectorAll( 'img' ) ];
	if ( ! images.length ) {
		return;
	}
	// Their width is only known once they are here.
	images.forEach( ( image ) => ( image.loading = 'eager' ) );
	await Promise.all( images.map( ( image ) => image.decode().catch( () => {} ) ) );

	const belt = document.createElement( 'div' );
	belt.className = 'wp-block-floe-logo-list__belt';
	belt.append( ...list.childNodes );
	const view = document.createElement( 'div' );
	view.className = 'wp-block-floe-logo-list__view';
	view.append( belt );
	list.append( view );
	list.classList.add( 'is-running' );

	const { width } = belt.getBoundingClientRect();
	const copies = Math.ceil( Math.max( list.clientWidth, window.screen.width ) / width );
	list.style.setProperty( '--floe-belt-time', `${ width / SPEED }s` );
	for ( let i = 0; i < copies; i++ ) {
		const copy = belt.cloneNode( true );
		copy.inert = true;
		copy.setAttribute( 'aria-hidden', 'true' );
		copy.querySelectorAll( '[id]' ).forEach( ( element ) => element.removeAttribute( 'id' ) );
		view.append( copy );
	}

	const button = document.createElement( 'button' );
	button.type = 'button';
	button.className = 'wp-block-floe-logo-list__stop';
	button.setAttribute( 'aria-label', list.dataset.stopLabel || 'Stop the logos' );
	button.setAttribute( 'aria-pressed', 'false' );
	button.addEventListener( 'click', () => {
		button.setAttribute( 'aria-pressed', String( list.classList.toggle( 'is-stopped' ) ) );
	} );
	list.prepend( button );
}

if ( ! matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
	document.querySelectorAll( '.wp-block-floe-logo-list.is-moving' ).forEach( start );
}
