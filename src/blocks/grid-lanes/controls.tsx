import { PanelBody, RangeControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export const DEFAULT_COLUMN_WIDTH = 220;
export const DEFAULT_GAP = 16;

export type GridLanesAttributes = {
	columnWidth: number;
	gap: number;
};

type GridLanesControlsProps = {
	attributes: GridLanesAttributes;
	setAttributes: ( attributes: Partial< GridLanesAttributes > ) => void;
};

export default function GridLanesControls( {
	attributes,
	setAttributes,
}: GridLanesControlsProps ) {
	const { columnWidth, gap } = attributes;

	return (
		<PanelBody title={ __( 'Layout', 'patchwork-gallery' ) }>
			<RangeControl
				label={ __( 'Column width', 'patchwork-gallery' ) }
				value={ columnWidth }
				onChange={ ( value ) =>
					setAttributes( {
						columnWidth: value ?? DEFAULT_COLUMN_WIDTH,
					} )
				}
				min={ 80 }
				max={ 400 }
				step={ 10 }
			/>
			<RangeControl
				label={ __( 'Gap', 'patchwork-gallery' ) }
				value={ gap }
				onChange={ ( value ) =>
					setAttributes( { gap: value ?? DEFAULT_GAP } )
				}
				min={ 0 }
				max={ 48 }
			/>
		</PanelBody>
	);
}
