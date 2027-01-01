<?php

/**
 * Plugin Name:       Patchwork Gallery
 * Description:       Grid gallery plugin for WordPress.
 * Version:           0.1.0
 * Requires at least: 6.6
 * Requires PHP:      8.4
 * Author:            svgforge
 * License:           MIT
 * License URI:       https://opensource.org/licenses/MIT
 * Text Domain:       patchwork-gallery
 * Domain Path:       /languages
 */

namespace PatchworkGallery;

defined('ABSPATH') || exit;

const PLUGIN_FILE = __FILE__;
const PLUGIN_DIR = __DIR__;

/**
 * Registers every block from its block.json in /build/blocks.
 *
 * Each block lives in its own folder under src/blocks/<slug>/, and the build
 * mirrors that layout, so adding a block needs no change here.
 */
function register_blocks(): void
{
    $block_dirs = glob(PLUGIN_DIR . '/build/blocks/*', GLOB_ONLYDIR) ?: [];

    foreach ($block_dirs as $block_dir) {
        if (is_readable($block_dir . '/block.json')) {
            register_block_type($block_dir);
        }
    }
}
add_action('init', __NAMESPACE__ . '\register_blocks');

/**
 * Applies the mosaic layout to its Gallery block variation.
 *
 * @param string $block_content Rendered Gallery block.
 * @param array  $block         Parsed Gallery block.
 * @return string
 */
function render_mosaic_grid_gallery(string $block_content, array $block): string
{
    $attributes = isset($block['attrs']) && is_array($block['attrs']) ? $block['attrs'] : [];
    $layout = $attributes['layout'] ?? [];

    if (
        ($attributes['namespace'] ?? '') !== 'patchwork-gallery/mosaic-grid'
        || ! is_array($layout)
        || ($layout['type'] ?? '') !== 'default'
    ) {
        return $block_content;
    }

    $processor = new \WP_HTML_Tag_Processor($block_content);

    if (! $processor->next_tag()) {
        return $block_content;
    }

    wp_enqueue_style(generate_block_asset_handle('patchwork-gallery/mosaic-grid', 'style'));

    $tile_size = isset($attributes['tileSize']) ? max(1, (int) $attributes['tileSize']) : 130;
    $gap = isset($attributes['gap']) ? max(0, (int) $attributes['gap']) : 10;
    $randomness = isset($attributes['randomness']) ? max(0, (int) $attributes['randomness']) : 20;
    $style = $processor->get_attribute('style');
    $style = is_string($style) ? trim($style) : '';

    if ($style !== '' && ! str_ends_with($style, ';')) {
        $style .= ';';
    }

    $processor->add_class('pgallery-mosaic-grid');
    $processor->set_attribute(
        'style',
        sprintf('%s--s:%dpx;--g:%dpx;--d:%dpx;', $style, $tile_size, $gap, $randomness),
    );

    return $processor->get_updated_html();
}
// The hook name uses the block name with a slash: render_block_core/gallery.
add_filter('render_block_core/gallery', __NAMESPACE__ . '\render_mosaic_grid_gallery', 10, 2);

/**
 * Applies the grid lanes layout to its Gallery block variation.
 *
 * @param string $block_content Rendered Gallery block.
 * @param array  $block         Parsed Gallery block.
 * @return string
 */
function render_grid_lanes_gallery(string $block_content, array $block): string
{
    $attributes = isset($block['attrs']) && is_array($block['attrs']) ? $block['attrs'] : [];
    $layout = $attributes['layout'] ?? [];

    if (
        ($attributes['namespace'] ?? '') !== 'patchwork-gallery/grid-lanes'
        || ! is_array($layout)
        || ($layout['type'] ?? '') !== 'default'
    ) {
        return $block_content;
    }

    $processor = new \WP_HTML_Tag_Processor($block_content);

    if (! $processor->next_tag()) {
        return $block_content;
    }

    wp_enqueue_style(generate_block_asset_handle('patchwork-gallery/grid-lanes', 'style'));
    wp_enqueue_script(generate_block_asset_handle('patchwork-gallery/grid-lanes', 'viewScript'));

    $column_width = isset($attributes['columnWidth']) ? max(1, (int) $attributes['columnWidth']) : 220;
    $gap = isset($attributes['gap']) ? max(0, (int) $attributes['gap']) : 16;
    $style = $processor->get_attribute('style');
    $style = is_string($style) ? trim($style) : '';

    if ($style !== '' && ! str_ends_with($style, ';')) {
        $style .= ';';
    }

    $processor->add_class('pgallery-grid-lanes');

    // The polyfill parses these declarations verbatim, so the lane template
    // and gap repeat the custom property values instead of using var().
    $processor->set_attribute(
        'style',
        sprintf(
            '%s--s:%dpx;--g:%dpx;display:grid-lanes;grid-template-columns:repeat(auto-fill, minmax(%dpx, 1fr));gap:%dpx;',
            $style,
            $column_width,
            $gap,
            $column_width,
            $gap,
        ),
    );

    return $processor->get_updated_html();
}
add_filter('render_block_core/gallery', __NAMESPACE__ . '\render_grid_lanes_gallery', 10, 2);

/**
 * Enqueues the grid lanes view script (polyfill starter) inside the iframed
 * block editor canvas, where WordPress fires `enqueue_block_assets` while
 * building the editor iframe assets.
 */
function enqueue_grid_lanes_editor_assets(): void
{
    if (! is_admin()) {
        return;
    }

    wp_enqueue_style(generate_block_asset_handle('patchwork-gallery/grid-lanes', 'style'));
    wp_enqueue_script(generate_block_asset_handle('patchwork-gallery/grid-lanes', 'viewScript'));
}
add_action('enqueue_block_assets', __NAMESPACE__ . '\enqueue_grid_lanes_editor_assets');
