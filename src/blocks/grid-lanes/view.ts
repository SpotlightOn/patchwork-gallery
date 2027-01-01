import { init } from 'grid-lanes-polyfill';

declare global {
	interface Window {
		__patchworkGalleryGridLanesPolyfill?: boolean;
	}
}

// The view script can be enqueued twice for the same document (frontend and
// editor canvas), so initialize the polyfill only once per window.
if ( ! window.__patchworkGalleryGridLanesPolyfill ) {
	window.__patchworkGalleryGridLanesPolyfill = true;

	const start = () => {
		init( { force: true } );
	};

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', start, {
			once: true,
		} );
	} else {
		start();
	}
}
