import { createBlock, registerBlockType } from '@wordpress/blocks';
import metadata from './block.json';
import type { MosaicGridAttributes } from './controls';
import edit from './edit';
import registerGalleryVariation from './gallery-variation';
import './style.css';
import './editor.css';

// All attributes live in block.json (single source of truth); only the
// opt-in settings subset is passed here.
registerBlockType< MosaicGridAttributes >( metadata.name, {
	edit,
	save: () => null,
	transforms: {
		to: [
			{
				type: 'block',
				blocks: [ 'core/gallery' ],
				transform: ( _attributes, innerBlocks ) =>
					createBlock(
						'core/gallery',
						{ layout: { type: 'flex' } },
						innerBlocks
					),
			},
		],
	},
} );

registerGalleryVariation();
