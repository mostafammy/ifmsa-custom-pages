<?php
/**
 * Renders the compiled Astro HTML document with WordPress head, footer, and body classes injected.
 *
 * Strict PHP 7.4+ compatibility required.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$ifmsa_cp_file = IFMSA_CP_Route_Bridge::get_current_file();
if ( null === $ifmsa_cp_file || ! is_file( $ifmsa_cp_file ) || ! is_readable( $ifmsa_cp_file ) ) {
	return;
}

$ifmsa_cp_html = file_get_contents( $ifmsa_cp_file );
if ( false === $ifmsa_cp_html || '' === $ifmsa_cp_html ) {
	return;
}

// Capture wp_head() and wp_footer() so Yoast SEO, MonsterInsights, and admin-bar keep working.
ob_start();
wp_head();
$ifmsa_cp_head = ob_get_clean();

ob_start();
wp_footer();
$ifmsa_cp_footer = ob_get_clean();

// Strip late Themify Builder stylesheets echoed directly outside wp_enqueue_style().
$ifmsa_cp_strip_themify_css = function ( $markup ) {
	$cleaned = preg_replace_callback(
		'/<link\b[^>]*>/i',
		function ( $matches ) {
			$tag = $matches[0];
			if (
				preg_match( '/\brel=["\']stylesheet["\']/i', $tag ) &&
				( false !== strpos( $tag, 'themify-concate' ) || false !== strpos( $tag, '/themify-builder/' ) )
			) {
				return '';
			}
			return $tag;
		},
		$markup
	);
	return null !== $cleaned ? $cleaned : $markup;
};

$ifmsa_cp_head   = $ifmsa_cp_strip_themify_css( $ifmsa_cp_head );
$ifmsa_cp_footer = $ifmsa_cp_strip_themify_css( $ifmsa_cp_footer );

$ifmsa_cp_is_virtual = IFMSA_CP_Route_Bridge::is_virtual_route();

if ( $ifmsa_cp_is_virtual ) {
	// Virtual /v2/ preview routes have no WP page record, so Yoast emits a fallback 404 title.
	// Strip Yoast's <title> and robots tags, keep Astro's per-page <title>, and mark noindex.
	$ifmsa_cp_head_clean = preg_replace( '/<title\b[^>]*>.*?<\/title>/is', '', $ifmsa_cp_head );
	if ( null !== $ifmsa_cp_head_clean ) {
		$ifmsa_cp_head = $ifmsa_cp_head_clean;
	}
	$ifmsa_cp_head_clean = preg_replace( '/<meta\b[^>]*\bname=["\']robots["\'][^>]*>/i', '', $ifmsa_cp_head );
	if ( null !== $ifmsa_cp_head_clean ) {
		$ifmsa_cp_head = $ifmsa_cp_head_clean;
	}
	$ifmsa_cp_head = '<meta name="robots" content="noindex, nofollow" />' . "\n" . $ifmsa_cp_head;

	$ifmsa_cp_html = str_replace( array( '<!-- WP_TITLE_START -->', '<!-- WP_TITLE_END -->' ), '', $ifmsa_cp_html );
} else {
	// Strip Astro's dev-only title tag so Yoast SEO remains the single source of truth.
	$ifmsa_cp_stripped = preg_replace(
		'/<!--\s*WP_TITLE_START\s*-->.*?<!--\s*WP_TITLE_END\s*-->/is',
		'',
		$ifmsa_cp_html
	);
	if ( null !== $ifmsa_cp_stripped ) {
		$ifmsa_cp_html = $ifmsa_cp_stripped;
	}
}

// Merge WordPress body classes (including admin-bar when logged in) into the <body> tag.
$ifmsa_cp_wp_classes = get_body_class();
if ( ! empty( $ifmsa_cp_wp_classes ) && is_array( $ifmsa_cp_wp_classes ) ) {
	$ifmsa_cp_merged_html = preg_replace_callback(
		'/<body(\s[^>]*)?>/i',
		function ( $matches ) use ( $ifmsa_cp_wp_classes ) {
			$attrs = isset( $matches[1] ) ? $matches[1] : '';

			if ( preg_match( '/\bclass=(["\'])(.*?)\1/i', $attrs, $class_match ) ) {
				$quote    = $class_match[1];
				$existing = preg_split( '/\s+/', trim( $class_match[2] ) );
				if ( ! is_array( $existing ) ) {
					$existing = array();
				}
				$all_classes = array_filter( array_unique( array_merge( $existing, $ifmsa_cp_wp_classes ) ) );
				$sanitized   = array_map( 'sanitize_html_class', $all_classes );
				$new_attr    = 'class=' . $quote . esc_attr( implode( ' ', array_filter( $sanitized ) ) ) . $quote;
				$attrs       = preg_replace( '/\bclass=(["\'])(.*?)\1/i', $new_attr, $attrs, 1 );
				return '<body' . $attrs . '>';
			}

			$sanitized = array_map( 'sanitize_html_class', array_unique( $ifmsa_cp_wp_classes ) );
			$new_attr  = ' class="' . esc_attr( implode( ' ', array_filter( $sanitized ) ) ) . '"';
			return '<body' . $attrs . $new_attr . '>';
		},
		$ifmsa_cp_html,
		1
	);

	if ( null !== $ifmsa_cp_merged_html ) {
		$ifmsa_cp_html = $ifmsa_cp_merged_html;
	}
}

$ifmsa_cp_html = str_replace( '<!-- WP_HEAD -->', $ifmsa_cp_head, $ifmsa_cp_html );
$ifmsa_cp_html = str_replace( '<!-- WP_FOOTER -->', $ifmsa_cp_footer, $ifmsa_cp_html );

// Prevent Themify Builder's post-output lazy-loader from replacing Astro <img> tags with blurred SVG placeholders.
$ifmsa_cp_no_tf_lazy = preg_replace(
	'/<img\b(?![^>]*\bdata-tf-not-load\b)/i',
	'<img data-tf-not-load',
	$ifmsa_cp_html
);
if ( null !== $ifmsa_cp_no_tf_lazy ) {
	$ifmsa_cp_html = $ifmsa_cp_no_tf_lazy;
}

// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Compiled static HTML + wp_head()/wp_footer() output.
echo $ifmsa_cp_html;
