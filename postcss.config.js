const postcssPlugins = require( '@wordpress/postcss-plugins-preset' );
const cssnano = require( 'cssnano' );

// Match the @wordpress/scripts defaults without inheriting the theme config.
module.exports = ( ctx ) => ( {
	plugins: [
		...postcssPlugins,
		...( ctx.env === 'production'
			? [
					cssnano( {
						preset: [
							'default',
							{ discardComments: { removeAll: true } },
						],
					} ),
				]
			: [] ),
	],
} );
