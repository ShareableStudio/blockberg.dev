/**
 * This file is part of Blockberg One.
 *
 * @copyright 2027 Shareable.Studio
 * @author    Yang <yang@shareable.studio>
 * @link      https://blockberg.dev
 * @license   MIT (see LICENSE)
 */

/**
 * floe/guided-tour on the page: a camera that flies over the image from stop to stop. Without this script, the image and
 * the texts are below each other.
 */
const TOUR = 'wp-block-floe-guided-tour';
const isCalm = matchMedia( '(prefers-reduced-motion: reduce)' );
const clamp = ( value, low, high ) => Math.min( Math.max( value, low ), high );

const make = ( tag, name, ...children ) => {
	const element = document.createElement( tag );
	element.className = name && `${ TOUR }__${ name }`;
	if ( tag === 'button' ) {
		element.type = 'button';
	}
	element.append( ...children );
	return element;
};

/**
 * The way from one view to another, each [ x, y, width ]: it rises, moves on and comes down, as the eye expects it.
 * From "Smooth and efficient zooming and panning" by Van Wijk and Nuij, 2003.
 */
function flight( [ x0, y0, w0 ], [ x1, y1, w1 ] ) {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const distance = Math.hypot( dx, dy );
	const rho = Math.SQRT2;

	if ( distance < 1 ) {
		const length = Math.log( w1 / w0 ) / rho;
		return { length: Math.abs( length ), at: ( t ) => [ x0 + t * dx, y0 + t * dy, w0 * Math.exp( rho * t * length ) ] };
	}
	const turn = ( w, sign ) => {
		const b = ( w1 * w1 - w0 * w0 + sign * 4 * distance * distance ) / ( 4 * w * distance );
		return Math.log( Math.sqrt( b * b + 1 ) - b );
	};
	const r0 = turn( w0, 1 );
	const length = ( turn( w1, -1 ) - r0 ) / rho;
	return {
		length,
		at: ( t ) => {
			const r = rho * t * length + r0;
			const part = ( w0 * ( Math.cosh( r0 ) * Math.tanh( r ) - Math.sinh( r0 ) ) ) / ( 2 * distance );
			return [ x0 + part * dx, y0 + part * dy, ( w0 * Math.cosh( r0 ) ) / Math.cosh( r ) ];
		},
	};
}

function start( tour ) {
	const stage = tour.querySelector( `:scope > .${ TOUR }__stage` );
	const list = tour.querySelector( `:scope > .${ TOUR }__stops` );
	const image = stage?.querySelector( 'img' );
	const stops = [ ...( list?.children ?? [] ) ].map( ( element, index ) => ( {
		element,
		x: Number( element.dataset.x ) / 100,
		y: Number( element.dataset.y ) / 100,
		zoom: Number( element.dataset.zoom ) || 2.5,
		title: element.querySelector( 'h1, h2, h3, h4, h5, h6' )?.textContent.trim() || String( index + 1 ),
	} ) );
	// Nothing to fly over: the texts stay as they are.
	if ( ! image || ! stops.length || ( image.complete && ! image.naturalWidth ) ) {
		return;
	}

	const text = ( name, fallback ) => tour.dataset[ `${ name }Label` ] || fallback;
	const back = make( 'button', 'back', text( 'previous', 'Back' ) );
	const next = make( 'button', 'next' );
	const count = make( 'span', 'count' );
	const status = make( 'span', 'status' );
	const index = make( 'ol', 'index' );
	const pins = make( 'div', 'pins' );
	const shade = make( 'div', 'shade' );
	const panel = make( 'div', 'panel' );
	const route = document.createElementNS( 'http://www.w3.org/2000/svg', 'svg' );
	route.setAttribute( 'class', `${ TOUR }__route` );
	route.setAttribute( 'aria-hidden', 'true' );
	status.setAttribute( 'role', 'status' );

	stops.forEach( ( stop, number ) => {
		stop.pin = make( 'button', 'pin', make( 'span', 'number', String( number + 1 ) ), make( 'span', 'name', stop.title ) );
		stop.pin.addEventListener( 'click', () => go( number ) );
		pins.append( stop.pin );

		const entry = make( 'button', '', stop.title );
		entry.addEventListener( 'click', () => {
			go( number );
			// The list is gone now.
			next.focus( { preventScroll: true } );
		} );
		index.append( make( 'li', '', entry ) );

		if ( number ) {
			stop.line = document.createElementNS( route.namespaceURI, 'line' );
			route.append( stop.line );
		}
	} );

	list.append( index );
	stage.append( shade, route, pins );
	panel.append( list, make( 'div', 'bar', count, back, next ), status );
	tour.append( panel );
	tour.classList.add( 'is-live' );
	// One side for the whole tour, so that the buttons stay where they are: the one with fewer stops under the text.
	const left = stops.filter( ( { x } ) => x < 0.4 ).length;
	tour.classList.toggle( 'has-text-right', left > stops.filter( ( { x } ) => x > 0.6 ).length );

	let current = -1;
	let view;
	let size;
	let frame = 0;

	const measure = () => {
		const width = stage.clientWidth;
		const height = stage.clientHeight;
		const ratio = image.naturalWidth / image.naturalHeight || 16 / 9;
		const fit = Math.min( width, height * ratio );
		const fill = Math.max( width, height * ratio );
		// The whole image, unless only a narrow strip would be missing when it fills the stage.
		const base = fill / fit < 1.2 ? fill : fit;
		size = { width, height, world: [ base, base / ratio ] };
		image.style.width = `${ base }px`;
		image.style.height = `${ base / ratio }px`;
	};

	// No view shows more than there is, and an image that is smaller than the stage is in the middle.
	const inside = ( [ x, y, w ] ) => {
		const half = [ w / 2, ( w * size.height ) / size.width / 2 ];
		const keep = ( value, axis ) =>
			half[ axis ] * 2 >= size.world[ axis ] ? size.world[ axis ] / 2 : clamp( value, half[ axis ], size.world[ axis ] - half[ axis ] );
		return [ keep( x, 0 ), keep( y, 1 ), w ];
	};

	const target = () => {
		const [ width, height ] = size.world;
		if ( current < 0 ) {
			return [ width / 2, height / 2, size.width ];
		}
		const { x, y, zoom } = stops[ current ];
		const w = size.width / zoom;
		// Beside the text, where the text is on the image.
		const covered = getComputedStyle( panel ).position === 'absolute' ? panel.offsetWidth / 2 / zoom : 0;
		return inside( [ x * width + ( tour.classList.contains( 'has-text-right' ) ? covered : -covered ), y * height, w ] );
	};

	const draw = ( next ) => {
		view = next;
		const scale = size.width / view[ 2 ];
		const toStage = ( x, y ) => [
			size.width / 2 + ( x * size.world[ 0 ] - view[ 0 ] ) * scale,
			size.height / 2 + ( y * size.world[ 1 ] - view[ 1 ] ) * scale,
		];
		const [ left0, top0 ] = toStage( 0, 0 );
		image.style.transform = `translate(${ left0 }px, ${ top0 }px) scale(${ scale })`;

		let before;
		for ( const { x, y, pin, line } of stops ) {
			const [ left1, top1 ] = toStage( x, y );
			pin.style.transform = `translate(${ left1 }px, ${ top1 }px)`;
			pin.style.visibility = left1 < 0 || top1 < 0 || left1 > size.width || top1 > size.height ? 'hidden' : '';
			if ( line ) {
				line.setAttribute( 'x1', before[ 0 ] );
				line.setAttribute( 'y1', before[ 1 ] );
				line.setAttribute( 'x2', left1 );
				line.setAttribute( 'y2', top1 );
			}
			before = [ left1, top1 ];
		}
		if ( current >= 0 ) {
			const [ x, y ] = toStage( stops[ current ].x, stops[ current ].y );
			shade.style.setProperty( '--floe-x', `${ x }px` );
			shade.style.setProperty( '--floe-y', `${ y }px` );
		}
	};

	const show = () => {
		const isLast = current === stops.length - 1;
		tour.classList.toggle( 'is-touring', current >= 0 );
		stops.forEach( ( { element, pin, line }, number ) => {
			element.classList.toggle( 'is-current', number === current );
			pin.toggleAttribute( 'aria-current', number === current );
			line?.classList.toggle( 'is-done', number <= current );
		} );
		count.textContent = current < 0 ? '' : `${ current + 1 } / ${ stops.length }`;
		next.textContent = current < 0 ? text( 'start', 'Start the tour' ) : isLast ? text( 'whole', 'Whole image' ) : text( 'next', 'Next' );
		status.textContent = current < 0 ? '' : `${ count.textContent }: ${ stops[ current ].title }`;
	};

	function go( number ) {
		if ( number === current ) {
			return;
		}
		current = number;
		cancelAnimationFrame( frame );
		const path = flight( view, target() );
		const duration = isCalm.matches ? 0 : clamp( path.length * 950, 600, 2600 );
		tour.style.setProperty( '--floe-flight', `${ duration }ms` );
		show();
		if ( ! duration ) {
			draw( target() );
			return;
		}

		tour.classList.add( 'is-flying' );
		let before;
		let passed = 0;
		const step = ( now ) => {
			// After a pause, such as for a large image, it goes on from where it was.
			passed += Math.min( now - ( before ?? now ), 50 );
			before = now;
			const t = Math.min( passed / duration, 1 );
			const eased = t < 0.5 ? 4 * t ** 3 : 1 - ( -2 * t + 2 ) ** 3 / 2;
			const [ x, y, w ] = path.at( eased );
			draw( inside( [ x, y, Math.min( w, size.width ) ] ) );
			if ( t < 1 ) {
				frame = requestAnimationFrame( step );
			} else {
				tour.classList.remove( 'is-flying' );
			}
		};
		frame = requestAnimationFrame( step );
	}
	const move = ( by ) => {
		if ( current + by >= -1 ) {
			go( current + by < stops.length ? current + by : -1 );
		}
	};

	next.addEventListener( 'click', () => move( 1 ) );
	back.addEventListener( 'click', () => {
		move( -1 );
		if ( current < 0 ) {
			next.focus( { preventScroll: true } );
		}
	} );
	tour.addEventListener( 'keydown', ( event ) => {
		const forward = getComputedStyle( tour ).direction === 'rtl' ? -1 : 1;
		const by = { ArrowRight: forward, ArrowLeft: -forward }[ event.key ];
		if ( by && ! event.target.closest( 'input, textarea, select' ) ) {
			event.preventDefault();
			move( by );
		} else if ( event.key === 'Escape' && current >= 0 ) {
			go( -1 );
			next.focus( { preventScroll: true } );
		}
	} );

	// A swipe to the side. Up and down still scrolls the page.
	let touch;
	stage.addEventListener( 'pointerdown', ( { clientX, pointerType } ) => ( touch = pointerType === 'mouse' ? undefined : clientX ) );
	stage.addEventListener( 'pointerup', ( { clientX } ) => {
		const way = touch === undefined ? 0 : clientX - touch;
		touch = undefined;
		if ( Math.abs( way ) > 40 ) {
			move( way < 0 === ( getComputedStyle( tour ).direction !== 'rtl' ) ? 1 : -1 );
		}
	} );

	const settle = () => {
		cancelAnimationFrame( frame );
		tour.classList.remove( 'is-flying' );
		if ( image.naturalWidth ) {
			stage.style.setProperty( '--floe-ratio', image.naturalWidth / image.naturalHeight );
			stage.style.setProperty( '--floe-image', `url(${ JSON.stringify( image.currentSrc ) })` );
		}
		measure();
		draw( target() );
	};
	show();
	settle();
	image.addEventListener( 'load', settle );
	new ResizeObserver( () => {
		if ( stage.clientWidth !== size.width || stage.clientHeight !== size.height ) {
			settle();
		}
	} ).observe( stage );
}

document.querySelectorAll( `.${ TOUR }` ).forEach( start );
