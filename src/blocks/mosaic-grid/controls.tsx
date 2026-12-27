import { PanelBody, RangeControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export const DEFAULT_TILE_SIZE = 130;
export const DEFAULT_GAP = 10;
export const DEFAULT_RANDOMNESS = 20;

export type MosaicGridAttributes = {
	tileSize: number;
	gap: number;
	randomness: number;
};

type MosaicGridControlsProps = {
	attributes: MosaicGridAttributes;
	setAttributes: ( attributes: Partial< MosaicGridAttributes > ) => void;
};

export default function MosaicGridControls( {
	attributes,
	setAttributes,
}: MosaicGridControlsProps ) {
	const { tileSize, gap, randomness } = attributes;

	return (
		<PanelBody title={ __( 'Layout', 'patchwork-gallery' ) }>
			<RangeControl
				label={ __( 'Tile size', 'patchwork-gallery' ) }
				value={ tileSize }
				onChange={ ( value ) =>
					setAttributes( {
						tileSize: value ?? DEFAULT_TILE_SIZE,
					} )
				}
				min={ 60 }
				max={ 320 }
				step={ 10 }
			/>
			<RangeControl
				label={ __( 'Gap', 'patchwork-gallery' ) }
				value={ gap }
				onChange={ ( value ) =>
					setAttributes( { gap: value ?? DEFAULT_GAP } )
				}
				min={ 0 }
				max={ 40 }
			/>
			<RangeControl
				label={ __( 'Randomness', 'patchwork-gallery' ) }
				value={ randomness }
				onChange={ ( value ) =>
					setAttributes( {
						randomness: value ?? DEFAULT_RANDOMNESS,
					} )
				}
				min={ 0 }
				max={ 40 }
			/>
		</PanelBody>
	);
}
