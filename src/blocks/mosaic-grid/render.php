<?php

/**
 * Frontend render for the Mosaic Grid block.
 *
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered inner blocks.
 * @var WP_Block $block    Block instance.
 */

defined('ABSPATH') || exit;

$tile_size = isset($attributes['tileSize']) ? max(1, (int) $attributes['tileSize']) : 130;
$gap = isset($attributes['gap']) ? max(0, (int) $attributes['gap']) : 10;
$randomness = isset($attributes['randomness']) ? max(0, (int) $attributes['randomness']) : 20;

$wrapper = get_block_wrapper_attributes([
    'style' => '--s:' . $tile_size . 'px;--g:' . $gap . 'px;--d:' . $randomness . 'px;',
]);

echo '<div ' . $wrapper . '>' . $content . '</div>';
