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
 * Returns the explicit allowlist of virtual /v2/, /v2.1/, and dot-free /v2-1/ preview routes.
 *
 * These routes serve compiled Astro HTML directly without requiring dummy
 * WordPress pages in wp-admin, while never affecting unmigrated routes.
 *
 * @return array
 */
function ifmsa_cp_get_v2_routes() {
	$suffixes = array(
		''                          => 'index.html',
		'/about-us'                 => 'about-us/index.html',
		'/exchange'                 => 'exchange/index.html',
		'/standing-committees'      => 'standing-committees/index.html',
		'/standing-committees/scoph' => 'standing-committees/scoph/index.html',
		'/standing-committees/scora' => 'standing-committees/scora/index.html',
		'/standing-committees/scome' => 'standing-committees/scome/index.html',
		'/standing-committees/scorp' => 'standing-committees/scorp/index.html',
		'/support-divisions'        => 'support-divisions/index.html',
		'/support-divisions/cbsd'   => 'support-divisions/cbsd/index.html',
		'/support-divisions/psd'    => 'support-divisions/psd/index.html',
		'/support-divisions/pnsd'   => 'support-divisions/pnsd/index.html',
		'/support-divisions/fsd'    => 'support-divisions/fsd/index.html',
		'/support-divisions/rsd'    => 'support-divisions/rsd/index.html',
		'/alumni'                   => 'alumni/index.html',
	);

	$routes = array();
	foreach ( $suffixes as $suffix => $file ) {
		$routes[ 'v2' . $suffix ]   = 'dist/v2/' . $file;
		$routes[ 'v2.1' . $suffix ] = 'dist/v2.1/' . $file;
		$routes[ 'v2-1' . $suffix ] = 'dist/v2.1/' . $file;
	}

	return apply_filters( 'ifmsa_cp_v2_routes', $routes );
}

require_once IFMSA_CP_DIR . 'includes/class-route-bridge.php';
require_once IFMSA_CP_DIR . 'includes/class-github-updater.php';

IFMSA_CP_Route_Bridge::init();
IFMSA_CP_GitHub_Updater::init();
