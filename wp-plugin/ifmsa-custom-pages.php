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

/**
 * Returns the explicit allowlist of virtual /v2/ preview routes.
 *
 * These routes serve compiled Astro HTML directly without requiring dummy
 * WordPress pages in wp-admin, while never affecting unmigrated routes.
 *
 * @return array
 */
function ifmsa_cp_get_v2_routes() {
	$routes = array(
		'v2'                            => 'dist/v2/index.html',
		'v2/about-us'                   => 'dist/v2/about-us/index.html',
		'v2/exchange'                   => 'dist/v2/exchange/index.html',
		'v2/standing-committees'        => 'dist/v2/standing-committees/index.html',
		'v2/standing-committees/scoph'  => 'dist/v2/standing-committees/scoph/index.html',
		'v2/standing-committees/scora'  => 'dist/v2/standing-committees/scora/index.html',
		'v2/standing-committees/scome'  => 'dist/v2/standing-committees/scome/index.html',
		'v2/standing-committees/scorp'  => 'dist/v2/standing-committees/scorp/index.html',
		'v2/support-divisions'          => 'dist/v2/support-divisions/index.html',
		'v2/support-divisions/cbsd'     => 'dist/v2/support-divisions/cbsd/index.html',
		'v2/support-divisions/psd'      => 'dist/v2/support-divisions/psd/index.html',
		'v2/support-divisions/pnsd'     => 'dist/v2/support-divisions/pnsd/index.html',
		'v2/support-divisions/fsd'      => 'dist/v2/support-divisions/fsd/index.html',
		'v2/support-divisions/rsd'      => 'dist/v2/support-divisions/rsd/index.html',
		'v2/alumni'                     => 'dist/v2/alumni/index.html',
	);

	return apply_filters( 'ifmsa_cp_v2_routes', $routes );
}

require_once IFMSA_CP_DIR . 'includes/class-route-bridge.php';
require_once IFMSA_CP_DIR . 'includes/class-github-updater.php';

IFMSA_CP_Route_Bridge::init();
IFMSA_CP_GitHub_Updater::init();
