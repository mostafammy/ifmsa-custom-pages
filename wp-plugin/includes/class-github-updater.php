<?php
/**
 * Native WordPress plugin updater backed by public GitHub Releases (zero auth).
 *
 * Strict PHP 7.4+ compatibility required.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class IFMSA_CP_GitHub_Updater {

	/**
	 * Transient key for caching GitHub release metadata.
	 *
	 * @var string
	 */
	const TRANSIENT_KEY = 'ifmsa_cp_gh_release';

	/**
	 * Transient key for caching a short diagnostic status string for wp-admin.
	 *
	 * @var string
	 */
	const STATUS_TRANSIENT_KEY = 'ifmsa_cp_gh_status';

	/**
	 * Expected release asset filename attached to each GitHub Release.
	 *
	 * @var string
	 */
	const ASSET_NAME = 'ifmsa-custom-pages.zip';

	/**
	 * Plugin slug used by WordPress plugins_api.
	 *
	 * @var string
	 */
	const PLUGIN_SLUG = 'ifmsa-custom-pages';

	/**
	 * Register WordPress update hooks.
	 *
	 * @return void
	 */
	public static function init() {
		add_filter( 'update_plugins_github.com', array( __CLASS__, 'check_for_update' ), 10, 4 );
		add_filter( 'plugins_api', array( __CLASS__, 'plugin_info' ), 10, 3 );
		add_action( 'upgrader_process_complete', array( __CLASS__, 'on_upgrader_complete' ), 10, 2 );
		add_action( 'admin_init', array( __CLASS__, 'maybe_clear_cache_on_force_check' ), 1 );
		add_filter( 'plugin_row_meta', array( __CLASS__, 'add_plugin_row_status' ), 10, 2 );
	}

	/**
	 * Clear cached release data when the admin clicks "Check again" on the Updates screen.
	 *
	 * Runs on admin_init (priority 1) so the cache is cleared before wp_update_plugins() fires.
	 *
	 * @return void
	 */
	public static function maybe_clear_cache_on_force_check() {
		global $pagenow;
		if ( 'update-core.php' === $pagenow && ! empty( $_GET['force-check'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			delete_transient( self::TRANSIENT_KEY );
			delete_transient( self::STATUS_TRANSIENT_KEY );
		}
	}

	/**
	 * Display a concise 1-line GitHub updater status note on Plugins -> Installed Plugins.
	 *
	 * @param string[] $links Existing row meta links.
	 * @param string   $file  Plugin basename relative to plugins directory.
	 * @return string[]
	 */
	public static function add_plugin_row_status( $links, $file ) {
		if ( IFMSA_CP_BASENAME !== $file ) {
			return $links;
		}

		$status = get_transient( self::STATUS_TRANSIENT_KEY );
		if ( ! is_string( $status ) || '' === $status ) {
			$status = 'Not checked yet (click Dashboard -> Updates -> Check again)';
		}

		$links[] = '<span>' . esc_html( 'GitHub updater: ' . $status ) . '</span>';

		return $links;
	}

	/**
	 * Fetch and cache the latest public GitHub release object.
	 *
	 * @return object|null
	 */
	private static function get_latest_release() {
		$cached = get_transient( self::TRANSIENT_KEY );
		if ( 'error' === $cached ) {
			return null;
		}
		if ( is_object( $cached ) && isset( $cached->tag_name ) ) {
			return $cached;
		}

		$url      = 'https://api.github.com/repos/' . IFMSA_CP_GITHUB_REPO . '/releases/latest';
		$response = wp_remote_get(
			$url,
			array(
				'timeout' => 15,
				'headers' => array(
					'User-Agent' => 'IFMSA-Custom-Pages-Updater',
					'Accept'     => 'application/vnd.github+json',
				),
			)
		);

		if ( is_wp_error( $response ) ) {
			set_transient( self::TRANSIENT_KEY, 'error', 5 * MINUTE_IN_SECONDS );
			set_transient( self::STATUS_TRANSIENT_KEY, 'WP_Error: ' . $response->get_error_message(), 6 * HOUR_IN_SECONDS );
			return null;
		}

		$code = (int) wp_remote_retrieve_response_code( $response );
		if ( 200 !== $code ) {
			set_transient( self::TRANSIENT_KEY, 'error', 5 * MINUTE_IN_SECONDS );
			$msg = 'GitHub API HTTP ' . $code;
			if ( 403 === $code ) {
				$msg .= ' (likely shared-IP rate limit)';
			}
			set_transient( self::STATUS_TRANSIENT_KEY, $msg, 6 * HOUR_IN_SECONDS );
			return null;
		}

		$body    = wp_remote_retrieve_body( $response );
		$release = json_decode( $body );

		if ( ! is_object( $release ) || empty( $release->tag_name ) ) {
			set_transient( self::TRANSIENT_KEY, 'error', 5 * MINUTE_IN_SECONDS );
			set_transient( self::STATUS_TRANSIENT_KEY, 'Invalid JSON response from GitHub API', 6 * HOUR_IN_SECONDS );
			return null;
		}

		set_transient( self::TRANSIENT_KEY, $release, 6 * HOUR_IN_SECONDS );
		set_transient( self::STATUS_TRANSIENT_KEY, 'OK — latest release ' . (string) $release->tag_name, 6 * HOUR_IN_SECONDS );

		return $release;
	}

	/**
	 * Locate the exact uploaded plugin ZIP asset URL on a release.
	 *
	 * Never falls back to GitHub's zipball_url.
	 *
	 * @param object $release Decoded GitHub release object.
	 * @return string|null
	 */
	private static function find_asset_download_url( $release ) {
		if ( ! isset( $release->assets ) || ! is_array( $release->assets ) ) {
			return null;
		}

		foreach ( $release->assets as $asset ) {
			if (
				is_object( $asset ) &&
				isset( $asset->name, $asset->browser_download_url ) &&
				self::ASSET_NAME === $asset->name &&
				'' !== $asset->browser_download_url
			) {
				return (string) $asset->browser_download_url;
			}
		}

		return null;
	}

	/**
	 * Supply update metadata to WordPress for this plugin only.
	 *
	 * @param array|false $update      Existing update payload.
	 * @param array       $plugin_data Plugin header metadata.
	 * @param string      $plugin_file Plugin basename relative to plugins directory.
	 * @param string[]    $locales     Installed locales.
	 * @return array|false
	 */
	public static function check_for_update( $update, $plugin_data, $plugin_file, $locales ) {
		unset( $locales );

		// Guard so other GitHub-hosted plugins are completely unaffected.
		if ( IFMSA_CP_BASENAME !== $plugin_file ) {
			return $update;
		}

		$release = self::get_latest_release();
		if ( null === $release ) {
			return $update;
		}

		$asset_url = self::find_asset_download_url( $release );
		if ( null === $asset_url ) {
			return $update;
		}

		$remote_version    = ltrim( (string) $release->tag_name, 'vV' );
		$installed_version = isset( $plugin_data['Version'] ) ? (string) $plugin_data['Version'] : IFMSA_CP_VERSION;

		if ( '' === $remote_version || ! version_compare( $remote_version, $installed_version, '>' ) ) {
			return $update;
		}

		$update_uri = isset( $plugin_data['UpdateURI'] ) ? (string) $plugin_data['UpdateURI'] : 'https://github.com/' . IFMSA_CP_GITHUB_REPO;

		return array(
			'id'      => $update_uri,
			'slug'    => self::PLUGIN_SLUG,
			'version' => $remote_version,
			'url'     => isset( $release->html_url ) ? (string) $release->html_url : '',
			'package' => $asset_url,
		);
	}

	/**
	 * Populate the "View version details" modal inside wp-admin.
	 *
	 * @param false|object|array $result Current plugins_api response.
	 * @param string             $action API action name.
	 * @param object             $args   API request arguments.
	 * @return false|object|array
	 */
	public static function plugin_info( $result, $action, $args ) {
		if ( 'plugin_information' !== $action ) {
			return $result;
		}

		if ( ! is_object( $args ) || ! isset( $args->slug ) || self::PLUGIN_SLUG !== $args->slug ) {
			return $result;
		}

		$release = self::get_latest_release();
		if ( null === $release ) {
			return $result;
		}

		$asset_url      = self::find_asset_download_url( $release );
		$remote_version = ltrim( (string) $release->tag_name, 'vV' );
		$changelog      = isset( $release->body ) && '' !== trim( (string) $release->body )
			? nl2br( esc_html( (string) $release->body ) )
			: esc_html__( 'See the GitHub Release for full release notes.', 'ifmsa-custom-pages' );

		$info                = new stdClass();
		$info->name          = 'IFMSA Custom Pages';
		$info->slug          = self::PLUGIN_SLUG;
		$info->version       = $remote_version;
		$info->author        = 'IFMSA Egypt';
		$info->homepage      = 'https://github.com/' . IFMSA_CP_GITHUB_REPO;
		$info->requires      = '5.8';
		$info->requires_php  = '7.4';
		$info->last_updated  = isset( $release->published_at ) ? (string) $release->published_at : '';
		$info->download_link = null !== $asset_url ? $asset_url : '';
		$info->sections      = array(
			'description' => '<p>' . esc_html__( 'Serves compiled Astro + Tailwind CSS v4 static pages on explicitly allowlisted WordPress routes.', 'ifmsa-custom-pages' ) . '</p>',
			'changelog'   => $changelog,
		);

		return $info;
	}

	/**
	 * Clear cached release data and purge LiteSpeed Cache when this plugin updates.
	 *
	 * @param WP_Upgrader $upgrader Upgrader instance.
	 * @param array       $options  Array of bulk item update data.
	 * @return void
	 */
	public static function on_upgrader_complete( $upgrader, $options ) {
		unset( $upgrader );

		if ( ! is_array( $options ) ) {
			return;
		}

		$action = isset( $options['action'] ) ? $options['action'] : '';
		$type   = isset( $options['type'] ) ? $options['type'] : '';

		if ( 'update' !== $action || 'plugin' !== $type ) {
			return;
		}

		$updated_this_plugin = false;

		if ( isset( $options['plugins'] ) && is_array( $options['plugins'] ) ) {
			if ( in_array( IFMSA_CP_BASENAME, $options['plugins'], true ) ) {
				$updated_this_plugin = true;
			}
		} elseif ( isset( $options['plugin'] ) && IFMSA_CP_BASENAME === $options['plugin'] ) {
			$updated_this_plugin = true;
		}

		if ( ! $updated_this_plugin ) {
			return;
		}

		delete_transient( self::TRANSIENT_KEY );

		// Safe no-op if LiteSpeed Cache is inactive.
		do_action( 'litespeed_purge_all' );

		// Safe no-op if WP-Optimize page cache is inactive.
		if ( function_exists( 'wpo_cache_flush' ) ) {
			wpo_cache_flush();
		}
	}
}
