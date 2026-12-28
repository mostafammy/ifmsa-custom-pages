<?php
/**
 * Route interception and stylesheet isolation for IFMSA Custom Pages.
 *
 * Strict PHP 7.4+ compatibility required.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class IFMSA_CP_Route_Bridge {

	/**
	 * Resolved absolute path to the compiled HTML file for the current request.
	 *
	 * @var string|null
	 */
	private static $current_file = null;

	/**
	 * Register WordPress hooks.
	 *
	 * @return void
	 */
	public static function init() {
		add_filter( 'template_include', array( __CLASS__, 'intercept_template' ), 99 );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'isolate_styles' ), 999 );
	}

	/**
	 * Return the resolved HTML file path for the current request.
	 *
	 * @return string|null
	 */
	public static function get_current_file() {
		return self::$current_file;
	}

	/**
	 * Resolve the current request to a validated file inside wp-plugin/dist/.
	 *
	 * @return string|null
	 */
	public static function resolve_route_file() {
		if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
			return null;
		}

		if ( ! function_exists( 'ifmsa_cp_get_routes' ) ) {
			return null;
		}

		$routes = ifmsa_cp_get_routes();
		if ( ! is_array( $routes ) || empty( $routes ) ) {
			return null;
		}

		$matched_relative = null;
		foreach ( $routes as $slug => $relative_path ) {
			if ( '__front_page__' === $slug ) {
				if ( is_front_page() ) {
					$matched_relative = $relative_path;
					break;
				}
			} elseif ( is_string( $slug ) && '' !== $slug && is_page( $slug ) ) {
				$matched_relative = $relative_path;
				break;
			}
		}

		if ( null === $matched_relative || ! is_string( $matched_relative ) ) {
			return null;
		}

		$dist_root = realpath( IFMSA_CP_DIR . 'dist' );
		if ( false === $dist_root ) {
			return null;
		}

		$candidate = realpath( IFMSA_CP_DIR . ltrim( $relative_path, '/\\' ) );
		if ( false === $candidate ) {
			return null;
		}

		$dist_prefix = rtrim( $dist_root, DIRECTORY_SEPARATOR ) . DIRECTORY_SEPARATOR;
		if ( 0 !== strpos( $candidate, $dist_prefix ) ) {
			return null;
		}

		if ( ! is_file( $candidate ) || ! is_readable( $candidate ) ) {
			return null;
		}

		return $candidate;
	}

	/**
	 * Replace the WordPress template only on explicitly allowlisted routes.
	 *
	 * @param string $template Default template path resolved by WordPress.
	 * @return string
	 */
	public static function intercept_template( $template ) {
		$file = self::resolve_route_file();
		if ( null === $file ) {
			return $template;
		}

		$renderer = IFMSA_CP_DIR . 'includes/renderer.php';
		if ( ! is_file( $renderer ) || ! is_readable( $renderer ) ) {
			return $template;
		}

		self::$current_file = $file;

		return $renderer;
	}

	/**
	 * Dequeue conflicting theme and page builder styles on intercepted routes only.
	 *
	 * Preserves admin-bar, dashicons, and all scripts (including analytics).
	 *
	 * @return void
	 */
	public static function isolate_styles() {
		if ( null === self::resolve_route_file() ) {
			return;
		}

		$preserved_handles = array(
			'admin-bar',
			'dashicons',
		);

		$blocked_src_fragments = array(
			'/wp-content/themes/',
			'/themify-builder/',
			'/otter-blocks/',
			'/wp-includes/css/dist/block-library/',
		);

		global $wp_styles;
		if ( isset( $wp_styles ) && is_object( $wp_styles ) && isset( $wp_styles->registered ) && is_array( $wp_styles->registered ) ) {
			$handles_to_check = array_keys( $wp_styles->registered );
			if ( isset( $wp_styles->queue ) && is_array( $wp_styles->queue ) ) {
				$handles_to_check = array_unique( array_merge( $handles_to_check, $wp_styles->queue ) );
			}

			foreach ( $handles_to_check as $handle ) {
				if ( in_array( $handle, $preserved_handles, true ) ) {
					continue;
				}

				if ( ! isset( $wp_styles->registered[ $handle ] ) ) {
					continue;
				}

				$src = isset( $wp_styles->registered[ $handle ]->src ) ? (string) $wp_styles->registered[ $handle ]->src : '';
				if ( '' === $src ) {
					continue;
				}

				foreach ( $blocked_src_fragments as $fragment ) {
					if ( false !== strpos( $src, $fragment ) ) {
						wp_dequeue_style( $handle );
						wp_deregister_style( $handle );
						break;
					}
				}
			}
		}

		$fallback_handles = array(
			'neve-style',
			'themify-builder-style',
			'otter-blocks',
			'wp-block-library',
			'wp-block-library-theme',
			'global-styles',
			'classic-theme-styles',
		);

		foreach ( $fallback_handles as $handle ) {
			if ( in_array( $handle, $preserved_handles, true ) ) {
				continue;
			}
			wp_dequeue_style( $handle );
			wp_deregister_style( $handle );
		}
	}
}
