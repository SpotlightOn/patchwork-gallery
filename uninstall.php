<?php

/**
 * Uninstall routine: removes the plugin's stored options.
 *
 * Only options this plugin itself created are removed; user files in the
 * uploads directory are never deleted.
 *
 * @package patchwork-gallery
 */

defined('WP_UNINSTALL_PLUGIN') || exit;
