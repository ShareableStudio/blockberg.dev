/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/countdown on the page: the time left until a moment, in the language of the page. Without this script the date is
 * shown.
 */
const UNITS = [
	[ 'day', 86400 ],
	[ 'hour', 3600 ],
	[ 'minute', 60 ],
	[ 'second', 1 ],
];

/**
 * @param {number} seconds
 * @param {string} [language] Such as `en-US`.
 * @return {Array<{number: string, unit: string}>} Days, hours, minutes and seconds.
 */
export function partsOf( seconds, language ) {
	return UNITS.map( ( [ unit, length ], i ) => {
		const value = Math.floor( ( i ? seconds % UNITS[ i - 1 ][ 1 ] : seconds ) / length );
		const parts = new Intl.NumberFormat( language || undefined, { style: 'unit', unit, unitDisplay: 'long' } ).formatToParts( value );
		const text = ( isUnit ) =>
			parts
				.filter( ( { type } ) => ( type === 'unit' ) === isUnit && type !== 'literal' )
				.map( ( part ) => part.value )
				.join( '' );
		return { number: text( false ), unit: text( true ) };
	} );
}

function start( countdown ) {
	const until = Date.parse( countdown.dataset.until );
	if ( Number.isNaN( until ) ) {
		return;
	}
	const clock = document.createElement( 'div' );
	clock.className = 'wp-block-floe-countdown__clock';
	clock.setAttribute( 'role', 'timer' );
	const fields = UNITS.map( () => {
		const part = document.createElement( 'span' );
		const [ number, unit ] = [ 'number', 'unit' ].map( ( name ) => {
			const field = document.createElement( 'span' );
			field.className = `wp-block-floe-countdown__${ name }`;
			return field;
		} );
		part.className = 'wp-block-floe-countdown__part';
		part.append( number, ' ', unit );
		clock.append( part );
		return { number, unit };
	} );

	const show = () => {
		const left = Math.ceil( ( until - Date.now() ) / 1000 );
		if ( left <= 0 ) {
			clock.remove();
			countdown.classList.add( 'is-over' );
			return;
		}
		partsOf( left, document.documentElement.lang ).forEach( ( part, i ) => {
			fields[ i ].number.textContent = part.number;
			fields[ i ].unit.textContent = part.unit;
		} );
		setTimeout( show, ( ( until - Date.now() ) % 1000 ) + 5 );
	};
	countdown.prepend( clock );
	show();
}

document.querySelectorAll( '.wp-block-floe-countdown[data-until]:not(.block-editor-block-list__block)' ).forEach( start );
