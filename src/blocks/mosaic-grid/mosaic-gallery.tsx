import { InspectorControls } from '@wordpress/block-editor';
import {
	registerBlockVariation,
	type BlockEditProps,
	type BlockType,
} from '@wordpress/blocks';
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';
import type { ComponentType } from 'react';
import MosaicGridControls, {
	DEFAULT_GAP,
	DEFAULT_RANDOMNESS,
	DEFAULT_TILE_SIZE,
	type MosaicGridAttributes,
} from './controls';

const GALLERY_BLOCK_NAME = 'core/gallery';
export const MOSAIC_GRID_NAMESPACE = 'patchwork-gallery/mosaic-grid';
const MOSAIC_GRID_CLASS_NAME = 'pgallery-mosaic-grid';

type GalleryAttributes = Partial< MosaicGridAttributes > & {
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

export function isMosaicGridGallery(
	attributes: Record< string, unknown >
): boolean {
	const layout = attributes.layout as { type?: string } | undefined;

	return (
		attributes.namespace === MOSAIC_GRID_NAMESPACE &&
		layout?.type === 'default'
	);
}

function getMosaicAttributes(
	attributes: GalleryAttributes
): MosaicGridAttributes {
	return {
		tileSize: attributes.tileSize ?? DEFAULT_TILE_SIZE,
		gap: attributes.gap ?? DEFAULT_GAP,
		randomness: attributes.randomness ?? DEFAULT_RANDOMNESS,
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
			tileSize: {
				type: 'number',
				default: DEFAULT_TILE_SIZE,
			},
			gap: {
				type: 'number',
				default: DEFAULT_GAP,
			},
			randomness: {
				type: 'number',
				default: DEFAULT_RANDOMNESS,
			},
		},
	};
}

function withMosaicGridControls(
	BlockEdit: ComponentType< BlockEditProps< GalleryAttributes > >
) {
	return function MosaicGridGalleryEdit(
		props: BlockEditProps< GalleryAttributes >
	) {
		const isMosaicGrid =
			props.name === GALLERY_BLOCK_NAME &&
			isMosaicGridGallery( props.attributes );

		return (
			<>
				<BlockEdit { ...props } />
				{ isMosaicGrid && (
					<InspectorControls>
						<MosaicGridControls
							attributes={ getMosaicAttributes(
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

function withMosaicGridStyles(
	BlockListBlock: ComponentType< GalleryBlockListBlockProps >
) {
	return function MosaicGridGalleryBlock(
		props: GalleryBlockListBlockProps
	) {
		if (
			props.name !== GALLERY_BLOCK_NAME ||
			! isMosaicGridGallery( props.attributes )
		) {
			return <BlockListBlock { ...props } />;
		}

		const { tileSize, gap, randomness } = getMosaicAttributes(
			props.attributes
		);
		const wrapperProps = {
			...props.wrapperProps,
			className: [ props.wrapperProps?.className, MOSAIC_GRID_CLASS_NAME ]
				.filter( Boolean )
				.join( ' ' ),
			style: {
				...props.wrapperProps?.style,
				'--s': `${ tileSize }px`,
				'--g': `${ gap }px`,
				'--d': `${ randomness }px`,
			},
		};

		return <BlockListBlock { ...props } wrapperProps={ wrapperProps } />;
	};
}

export default function registerGalleryVariation(): void {
	addFilter(
		'blocks.registerBlockType',
		'patchwork-gallery/mosaic-grid-attributes',
		addGalleryAttributes
	);
	addFilter(
		'editor.BlockEdit',
		'patchwork-gallery/mosaic-grid-controls',
		withMosaicGridControls
	);
	addFilter(
		'editor.BlockListBlock',
		'patchwork-gallery/mosaic-grid-styles',
		withMosaicGridStyles
	);

	registerBlockVariation( GALLERY_BLOCK_NAME, {
		name: 'mosaic-grid',
		title: __( 'Mosaic Grid', 'patchwork-gallery' ),
		description: __(
			'Responsive mosaic grid of images with irregular tile shapes.',
			'patchwork-gallery'
		),
		category: 'media',
		icon: 'format-gallery',
		keywords: [
			__( 'gallery', 'patchwork-gallery' ),
			__( 'grid', 'patchwork-gallery' ),
			__( 'mosaic', 'patchwork-gallery' ),
			__( 'images', 'patchwork-gallery' ),
		],
		attributes: {
			namespace: MOSAIC_GRID_NAMESPACE,
			// Official opt-out of the in-between inserter (the hover ruler
			// with the "+" between images): core's use-in-between-inserter
			// skips containers whose layout has isManualPlacement. Inert
			// without layout type "grid".
			layout: { type: 'default', isManualPlacement: true },
			tileSize: DEFAULT_TILE_SIZE,
			gap: DEFAULT_GAP,
			randomness: DEFAULT_RANDOMNESS,
		},
		isActive: ( blockAttributes ) => isMosaicGridGallery( blockAttributes ),
		scope: [ 'block', 'inserter', 'transform' ],
	} );
}
