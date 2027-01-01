// Editor-side overrides for the core/gallery variations.
//
// 1) Aspect ratio: core renders the "Aspect ratio" tools panel item whenever
//    the ratio presets resolve to more than one option. Setting a ratio
//    applies it to every image, which flattens the masonry layouts of Grid
//    Lanes and Mosaic Grid. Settings are registered per block type, so
//    theme.json settings would hide the control for every gallery. The
//    official `blockEditor.useSetting.before` filter (applied in
//    getBlockSettings) receives the block client id, which allows emptying
//    the ratio presets for these variations only — plain galleries keep the
//    control.
//
// 2) Stale variation attributes: every transform to core/gallery copies the
//    attributes registered by the variations, so a transformed (inactive)
//    gallery keeps `namespace` and friends on a plain block. They are
//    cleared while editing.
import { addFilter } from '@wordpress/hooks';
import { dispatch, select, subscribe } from '@wordpress/data';
import { store as blockEditorStore } from '@wordpress/block-editor';
import {
	isGridLanesGallery,
	GRID_LANES_NAMESPACE,
} from './blocks/grid-lanes/grid-lanes';
import {
	isMosaicGridGallery,
	MOSAIC_GRID_NAMESPACE,
} from './blocks/mosaic-grid/mosaic-gallery';

// Emptying these makes aspectRatioOptions resolve to ["Original"] only, and
// core skips the panel item when the list holds a single option.
const RATIO_SETTING_PATHS = [
	'dimensions.aspectRatios.default',
	'dimensions.aspectRatios.theme',
];

// Attributes the variations register on core/gallery. They have no meaning
// on a plain gallery.
const VARIATION_ATTRIBUTES = [
	'namespace',
	'columnWidth',
	'gap',
	'tileSize',
	'randomness',
];

function clearInactiveVariationAttributes(): void {
	const clientIds = select( blockEditorStore ).getClientIdsWithDescendants();
	for ( const clientId of clientIds ) {
		const block = select( blockEditorStore ).getBlock( clientId );
		if ( block?.name !== 'core/gallery' ) {
			continue;
		}
		const attributes = block.attributes as Record< string, unknown >;
		const namespace = attributes.namespace;
		if (
			namespace !== GRID_LANES_NAMESPACE &&
			namespace !== MOSAIC_GRID_NAMESPACE
		) {
			continue;
		}
		if (
			isGridLanesGallery( attributes ) ||
			isMosaicGridGallery( attributes )
		) {
			continue;
		}
		// Inactive variation (for example after a transform to the plain
		// gallery): drop the variation attributes so the block is a clean
		// core/gallery again. The condition turns false after this dispatch,
		// so the subscription converges instead of looping.
		dispatch( blockEditorStore ).updateBlockAttributes(
			clientId,
			Object.fromEntries(
				VARIATION_ATTRIBUTES.map( ( key ) => [ key, undefined ] )
			)
		);
	}
}

export default function registerGalleryEditorSettings(): void {
	addFilter(
		'blockEditor.useSetting.before',
		'patchwork-gallery/hideAspectRatio',
		(
			value: unknown,
			path: string,
			clientId: string | null | undefined,
			blockName: string
		) => {
			if ( blockName !== 'core/gallery' || ! clientId ) {
				return value;
			}
			if (
				path !== 'dimensions.defaultAspectRatios' &&
				! RATIO_SETTING_PATHS.includes( path )
			) {
				return value;
			}
			const attributes = select( blockEditorStore ).getBlock( clientId )
				?.attributes as Record< string, unknown > | undefined;
			// Same predicates as the variations' isActive: a transformed
			// gallery keeps the namespace attribute while the layout no
			// longer matches, and is a plain gallery again.
			if (
				! attributes ||
				! (
					isGridLanesGallery( attributes ) ||
					isMosaicGridGallery( attributes )
				)
			) {
				return value;
			}
			return path === 'dimensions.defaultAspectRatios' ? false : [];
		}
	);

	subscribe( clearInactiveVariationAttributes );
}
