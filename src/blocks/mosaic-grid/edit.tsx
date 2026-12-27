import {
	BlockControls,
	InspectorControls,
	InnerBlocks,
	MediaPlaceholder,
	MediaReplaceFlow,
	store as blockEditorStore,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	createBlock,
	type Block,
	type BlockEditProps,
} from '@wordpress/blocks';
import { useDispatch, useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import type { CSSProperties } from 'react';
import MosaicGridControls, { type MosaicGridAttributes } from './controls';

const ALLOWED_BLOCKS = [ 'core/image' ];
const ALLOWED_MEDIA_TYPES = [ 'image' ];

type GalleryImage = {
	id?: number;
	url?: string;
	alt?: string;
	caption?: string;
};

export default function Edit( {
	attributes,
	setAttributes,
	clientId,
}: BlockEditProps< MosaicGridAttributes > ) {
	const { tileSize, gap, randomness } = attributes;
	const innerBlocks = useSelect(
		( select ) =>
			select( blockEditorStore ).getBlocks( clientId ) as Block[],
		[ clientId ]
	);
	const { replaceInnerBlocks } = useDispatch( blockEditorStore );
	const hasImages = innerBlocks.length > 0;
	const mediaIds = innerBlocks
		.map( ( block ) => block.attributes.id )
		.filter( ( id ): id is number => typeof id === 'number' );

	const blockProps = useBlockProps( {
		style: {
			'--s': `${ tileSize }px`,
			'--g': `${ gap }px`,
			'--d': `${ randomness }px`,
		} as CSSProperties,
	} );

	function addImages( images: GalleryImage[] ) {
		const existingIds = new Set( mediaIds );
		const existingUrls = new Set(
			innerBlocks
				.map( ( block ) => block.attributes.url )
				.filter( ( url ): url is string => typeof url === 'string' )
		);
		const newBlocks = [];

		for ( const image of images ) {
			if (
				! image.url ||
				( image.id !== undefined && existingIds.has( image.id ) ) ||
				existingUrls.has( image.url )
			) {
				continue;
			}

			if ( image.id !== undefined ) {
				existingIds.add( image.id );
			}
			existingUrls.add( image.url );
			newBlocks.push(
				createBlock( 'core/image', {
					id: image.id,
					url: image.url,
					alt: image.alt ?? '',
					caption: image.caption ?? '',
				} )
			);
		}

		if ( newBlocks.length > 0 ) {
			replaceInnerBlocks( clientId, [ ...innerBlocks, ...newBlocks ] );
		}
	}

	return (
		<>
			<InspectorControls>
				<MosaicGridControls
					attributes={ attributes }
					setAttributes={ setAttributes }
				/>
			</InspectorControls>

			{ hasImages && (
				<BlockControls group="other">
					<MediaReplaceFlow< GalleryImage[] >
						allowedTypes={ ALLOWED_MEDIA_TYPES }
						name={ __( 'Add', 'patchwork-gallery' ) }
						mediaIds={ mediaIds }
						addToGallery={ mediaIds.length > 0 }
						multiple
						onSelect={ addImages }
					/>
				</BlockControls>
			) }

			<div { ...blockProps }>
				<InnerBlocks
					allowedBlocks={ ALLOWED_BLOCKS }
					renderAppender={ false }
				/>
				{ ! hasImages && (
					<MediaPlaceholder< GalleryImage[] >
						icon="format-gallery"
						labels={ {
							title: __( 'Mosaic Grid', 'patchwork-gallery' ),
							instructions: __(
								'Drag and drop images, upload, or choose from your library.',
								'patchwork-gallery'
							),
						} }
						allowedTypes={ ALLOWED_MEDIA_TYPES }
						multiple
						onSelect={ addImages }
					/>
				) }
			</div>
		</>
	);
}
