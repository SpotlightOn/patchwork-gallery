import { InspectorControls } from '@wordpress/block-editor';
import {
	registerBlockVariation,
	type BlockEditProps,
	type BlockType,
} from '@wordpress/blocks';
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';
import type { ComponentType } from 'react';
import GridLanesControls, {
	DEFAULT_COLUMN_WIDTH,
	DEFAULT_GAP,
	type GridLanesAttributes,
} from './controls';

const GALLERY_BLOCK_NAME = 'core/gallery';
export const GRID_LANES_NAMESPACE = 'patchwork-gallery/grid-lanes';
const GRID_LANES_CLASS_NAME = 'pgallery-grid-lanes';

type GalleryAttributes = Partial< GridLanesAttributes > & {
	namespace?: string;
	layout?: {
		type?: string;
	};
};

type GalleryBlockListBlockProps = {
	name: string;
	attributes: GalleryAttributes;
	wrapperProps?: {
		className?: string;
		style?: Record< string, string | number | undefined >;
		[ key: string ]: unknown;
	};
};

export function isGridLanesGallery(
	attributes: Record< string, unknown >
): boolean {
	const layout = attributes.layout as { type?: string } | undefined;

	return (
		attributes.namespace === GRID_LANES_NAMESPACE &&
		layout?.type === 'default'
	);
}

function getGridLanesAttributes(
	attributes: GalleryAttributes
): GridLanesAttributes {
	return {
		columnWidth: attributes.columnWidth ?? DEFAULT_COLUMN_WIDTH,
		gap: attributes.gap ?? DEFAULT_GAP,
	};
}

function addGalleryAttributes( settings: BlockType, name: string ): BlockType {
	if ( name !== GALLERY_BLOCK_NAME ) {
		return settings;
	}

	return {
		...settings,
		attributes: {
			...settings.attributes,
			namespace: {
				type: 'string',
			},
			columnWidth: {
				type: 'number',
				default: DEFAULT_COLUMN_WIDTH,
			},
			gap: {
				type: 'number',
				default: DEFAULT_GAP,
			},
		},
	};
}

function withGridLanesControls(
	BlockEdit: ComponentType< BlockEditProps< GalleryAttributes > >
) {
	return function GridLanesGalleryEdit(
		props: BlockEditProps< GalleryAttributes >
	) {
		const isGridLanes =
			props.name === GALLERY_BLOCK_NAME &&
			isGridLanesGallery( props.attributes );

		return (
			<>
				<BlockEdit { ...props } />
				{ isGridLanes && (
					<InspectorControls>
						<GridLanesControls
							attributes={ getGridLanesAttributes(
								props.attributes
							) }
							setAttributes={ props.setAttributes }
						/>
					</InspectorControls>
				) }
			</>
		);
	};
}

function withGridLanesStyles(
	BlockListBlock: ComponentType< GalleryBlockListBlockProps >
) {
	return function GridLanesGalleryBlock( props: GalleryBlockListBlockProps ) {
		if (
			props.name !== GALLERY_BLOCK_NAME ||
			! isGridLanesGallery( props.attributes )
		) {
			return <BlockListBlock { ...props } />;
		}

		// Editor canvas runs the polyfill (loaded into the iframe), so the
		// lane template and gap are written inline as literal values. `display`
		// is intentionally omitted: the editor style sanitizer strips it and
		// style.css provides `display: grid-lanes`.
		const { columnWidth, gap } = getGridLanesAttributes( props.attributes );
		const laneTemplate = `repeat(auto-fill, minmax(${ columnWidth }px, 1fr))`;
		const wrapperProps = {
			...props.wrapperProps,
			className: [ props.wrapperProps?.className, GRID_LANES_CLASS_NAME ]
				.filter( Boolean )
				.join( ' ' ),
			style: {
				...props.wrapperProps?.style,
				'--s': `${ columnWidth }px`,
				'--g': `${ gap }px`,
				gap: `${ gap }px`,
				gridTemplateColumns: laneTemplate,
			},
		};

		return <BlockListBlock { ...props } wrapperProps={ wrapperProps } />;
	};
}

export default function registerGalleryVariation(): void {
	addFilter(
		'blocks.registerBlockType',
		'patchwork-gallery/grid-lanes-attributes',
		addGalleryAttributes
	);
	addFilter(
		'editor.BlockEdit',
		'patchwork-gallery/grid-lanes-controls',
		withGridLanesControls
	);
	addFilter(
		'editor.BlockListBlock',
		'patchwork-gallery/grid-lanes-styles',
		withGridLanesStyles
	);

	registerBlockVariation( GALLERY_BLOCK_NAME, {
		name: 'grid-lanes',
		title: __( 'Grid Lanes', 'patchwork-gallery' ),
		description: __(
			'Masonry gallery using CSS grid lanes, with more columns as the gallery grows.',
			'patchwork-gallery'
		),
		category: 'media',
		icon: 'format-gallery',
		keywords: [
			__( 'gallery', 'patchwork-gallery' ),
			__( 'grid', 'patchwork-gallery' ),
			__( 'masonry', 'patchwork-gallery' ),
			__( 'lanes', 'patchwork-gallery' ),
			__( 'images', 'patchwork-gallery' ),
		],
		attributes: {
			namespace: GRID_LANES_NAMESPACE,
			columnWidth: DEFAULT_COLUMN_WIDTH,
			gap: DEFAULT_GAP,
			// Official opt-out of the in-between inserter (the hover ruler
			// with the "+" between images): core's use-in-between-inserter
			// skips containers whose layout has isManualPlacement. The
			// polyfill positions the images, so DOM order has no visual
			// meaning there. Inert without layout type "grid".
			layout: { type: 'default', isManualPlacement: true },
		},
		isActive: ( blockAttributes ) => isGridLanesGallery( blockAttributes ),
		scope: [ 'block', 'inserter', 'transform' ],
	} );
}
