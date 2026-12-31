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
	 * Whether the current request matched a virtual /v2/ route.
	 *
	 * @var bool
	 */
	private static $is_virtual = false;

	/**
	 * Register WordPress hooks.
	 *
	 * @return void
	 */
	public static function init() {
		add_action( 'template_redirect', array( __CLASS__, 'maybe_redirect_v2_case' ), 1 );
		add_action( 'template_redirect', array( __CLASS__, 'prepare_virtual_route' ), 5 );
		add_filter( 'template_include', array( __CLASS__, 'intercept_template' ), 99 );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'isolate_assets' ), 9999 );
		add_action( 'wp_print_styles', array( __CLASS__, 'isolate_styles' ), 9999 );
		add_action( 'wp_print_scripts', array( __CLASS__, 'isolate_scripts' ), 9999 );
		add_action( 'wp_print_footer_scripts', array( __CLASS__, 'isolate_assets' ), 1 );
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
	 * Return whether the current request matched a virtual /v2/ route.
	 *
	 * @return bool
	 */
	public static function is_virtual_route() {
		return self::$is_virtual;
	}

	/**
	 * Extract the raw request URI path relative to the site root.
	 *
	 * @return string
	 */
	private static function get_request_path() {
		if ( ! isset( $_SERVER['REQUEST_URI'] ) ) {
			return '';
		}
		$raw_uri = (string) $_SERVER['REQUEST_URI'];
		$path    = parse_url( $raw_uri, PHP_URL_PATH );
		if ( ! is_string( $path ) ) {
			return '';
		}

		// Account for subdirectory WordPress installs if home_url() has a path prefix.
		$home_path = parse_url( home_url( '/' ), PHP_URL_PATH );
		if ( is_string( $home_path ) && '/' !== $home_path && '' !== $home_path ) {
			$trimmed_home = rtrim( $home_path, '/' );
			if ( 0 === strpos( $path, $trimmed_home . '/' ) || $path === $trimmed_home ) {
				$path = substr( $path, strlen( $trimmed_home ) );
			}
		}

		return $path;
	}

	/**
	 * Redirect uppercase /V2/... or missing trailing slashes on valid virtual /v2/ routes.
	 *
	 * @return void
	 */
	public static function maybe_redirect_v2_case() {
		if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
			return;
		}

		if ( ! function_exists( 'ifmsa_cp_get_v2_routes' ) ) {
			return;
		}

		$raw_path = self::get_request_path();
		if ( '' === $raw_path ) {
			return;
		}

		$trimmed = trim( $raw_path, '/' );
		if ( '' === $trimmed ) {
			return;
		}

		$lower = strtolower( $trimmed );
		$is_preview_prefix = (
			'v2' === $lower ||
			0 === strpos( $lower, 'v2/' ) ||
			'v2.1' === $lower ||
			0 === strpos( $lower, 'v2.1/' ) ||
			'v2-1' === $lower ||
			0 === strpos( $lower, 'v2-1/' )
		);
		if ( ! $is_preview_prefix ) {
			return;
		}

		$v2_routes = ifmsa_cp_get_v2_routes();
		if ( ! is_array( $v2_routes ) || ! isset( $v2_routes[ $lower ] ) ) {
			return;
		}

		$canonical = '/' . $lower . '/';
		if ( $raw_path !== $canonical ) {
			wp_safe_redirect( home_url( $canonical ), 301 );
			exit;
		}
	}

	/**
	 * Clear WordPress 404 flags on valid virtual /v2/ routes so HTTP status is 200.
	 *
	 * @return void
	 */
	public static function prepare_virtual_route() {
		$file = self::resolve_route_file();
		if ( null === $file || ! self::$is_virtual ) {
			return;
		}

		global $wp_query;
		if ( isset( $wp_query ) && is_object( $wp_query ) ) {
			$wp_query->is_404 = false;
		}

		status_header( 200 );
	}

	/**
	 * Validate a relative HTML file path strictly inside wp-plugin/dist/.
	 *
	 * @param string $relative_path Relative path inside plugin directory.
	 * @return string|null
	 */
	private static function validate_dist_file( $relative_path ) {
		if ( ! is_string( $relative_path ) || '' === $relative_path ) {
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
	 * Resolve the current request to a validated file inside wp-plugin/dist/.
	 *
	 * @return string|null
	 */
	public static function resolve_route_file() {
		if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
			return null;
		}

		$matched_relative = null;
		$is_virtual       = false;

		if ( function_exists( 'ifmsa_cp_get_routes' ) ) {
			$routes = ifmsa_cp_get_routes();
			if ( is_array( $routes ) && ! empty( $routes ) ) {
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
			}
		}

		if ( null === $matched_relative && function_exists( 'ifmsa_cp_get_v2_routes' ) ) {
			$v2_routes = ifmsa_cp_get_v2_routes();
			if ( is_array( $v2_routes ) && ! empty( $v2_routes ) ) {
				$req_path = strtolower( trim( self::get_request_path(), '/' ) );
				if ( '' !== $req_path && isset( $v2_routes[ $req_path ] ) ) {
					$matched_relative = $v2_routes[ $req_path ];
					$is_virtual       = true;
				}
			}
		}

		if ( null === $matched_relative || ! is_string( $matched_relative ) ) {
			self::$is_virtual = false;
			return null;
		}

		$candidate = self::validate_dist_file( $matched_relative );
		if ( null === $candidate ) {
			self::$is_virtual = false;
			return null;
		}

		self::$is_virtual = $is_virtual;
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
	 * Run both style and script allowlist isolation on intercepted Astro routes.
	 *
	 * @return void
	 */
	public static function isolate_assets() {
		if ( null === self::resolve_route_file() ) {
			return;
		}

		self::isolate_styles();
		self::isolate_scripts();
	}

	/**
	 * Strip all WordPress theme and plugin stylesheets on intercepted routes only.
	 *
	 * Keeps only admin-bar and dashicons when a user is logged in. Astro's own
	 * compiled stylesheet lives in the static HTML and is unaffected.
	 *
	 * @return void
	 */
	public static function isolate_styles() {
		if ( null === self::resolve_route_file() ) {
			return;
		}

		$allowed_handles = array();
		if ( is_user_logged_in() ) {
			$allowed_handles = array(
				'admin-bar',
				'dashicons',
			);
		}

		global $wp_styles;
		if ( ! isset( $wp_styles ) || ! is_object( $wp_styles ) || ! isset( $wp_styles->queue ) || ! is_array( $wp_styles->queue ) ) {
			return;
		}

		$queue = array_values( $wp_styles->queue );
		foreach ( $queue as $handle ) {
			if ( in_array( $handle, $allowed_handles, true ) ) {
				continue;
			}
			wp_dequeue_style( $handle );
		}
	}

	/**
	 * Strip all unused WordPress theme and plugin scripts on intercepted routes only.
	 *
	 * Preserves MonsterInsights / Google Analytics and admin-bar (when logged in).
	 *
	 * @return void
	 */
	public static function isolate_scripts() {
		if ( null === self::resolve_route_file() ) {
			return;
		}

		$allowed_handles = array();
		if ( is_user_logged_in() ) {
			$allowed_handles[] = 'admin-bar';
		}

		$allowed_src_fragments = array(
			'googletagmanager.com',
			'google-analytics.com',
			'google-analytics-for-wordpress',
		);

		global $wp_scripts;
		if ( ! isset( $wp_scripts ) || ! is_object( $wp_scripts ) || ! isset( $wp_scripts->queue ) || ! is_array( $wp_scripts->queue ) ) {
			return;
		}

		// Keep any dependency of an explicitly allowed handle (e.g. admin-bar).
		$expanded_allowed = $allowed_handles;
		foreach ( $allowed_handles as $handle ) {
			if ( isset( $wp_scripts->registered[ $handle ]->deps ) && is_array( $wp_scripts->registered[ $handle ]->deps ) ) {
				$expanded_allowed = array_merge( $expanded_allowed, $wp_scripts->registered[ $handle ]->deps );
			}
		}

		$queue = array_values( $wp_scripts->queue );
		foreach ( $queue as $handle ) {
			if ( in_array( $handle, $expanded_allowed, true ) ) {
				continue;
			}

			if ( 0 === strpos( (string) $handle, 'monsterinsights-' ) ) {
				continue;
			}

			$src = '';
			if ( isset( $wp_scripts->registered[ $handle ]->src ) ) {
				$src = (string) $wp_scripts->registered[ $handle ]->src;
			}

			$keep = false;
			if ( '' !== $src ) {
				foreach ( $allowed_src_fragments as $fragment ) {
					if ( false !== strpos( $src, $fragment ) ) {
						$keep = true;
						break;
					}
				}
			}

			if ( ! $keep ) {
				wp_dequeue_script( $handle );
			}
		}
	}
}
