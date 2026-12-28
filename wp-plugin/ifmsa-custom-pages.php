<?php
/**
 * Plugin Name: IFMSA Custom Pages
 * Description: Serves compiled Astro + Tailwind static pages on selected WordPress routes.
 * Version: 0.1.0
 * Requires at least: 5.8
 * Requires PHP: 7.4
 * Author: IFMSA Egypt
 * Update URI: https://github.com/mostafammy/ifmsa-custom-pages
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'IFMSA_CP_VERSION', '0.1.0' );
define( 'IFMSA_CP_DIR', plugin_dir_path( __FILE__ ) );
define( 'IFMSA_CP_BASENAME', plugin_basename( __FILE__ ) );
define( 'IFMSA_CP_GITHUB_REPO', 'mostafammy/ifmsa-custom-pages' );

/**
 * Returns the explicit allowlist mapping WordPress page slugs to compiled HTML files.
 *
 * All slugs not listed here fall through untouched to the active theme and plugins.
 *
 * @return array
 */
function ifmsa_cp_get_routes() {
	$routes = array(
		'test-modern'  => 'dist/test-modern/index.html',
		'home-preview' => 'dist/home-preview/index.html',
		// Enable the front page only after reviewing /home-preview/:
		// '__front_page__' => 'dist/index.html',
	);

	return apply_filters( 'ifmsa_cp_routes', $routes );
}

require_once IFMSA_CP_DIR . 'includes/class-route-bridge.php';
require_once IFMSA_CP_DIR . 'includes/class-github-updater.php';

IFMSA_CP_Route_Bridge::init();
IFMSA_CP_GitHub_Updater::init();
