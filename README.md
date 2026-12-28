# IFMSA Custom Pages

> **For AI coding agents & maintainers:** Read [AGENTS.md](./AGENTS.md) first for production constraints (WP 6.4.15, Apache, strict PHP 7.4+), asset isolation details, live benchmarks, and mandatory verification checklists.

Standalone WordPress plugin that serves compiled **Astro + Tailwind CSS v4** static pages on explicitly allowlisted routes for [IFMSA Egypt](https://www.ifmsa-egypt.org.eg/), while leaving `Neve`, WooCommerce, The Events Calendar, Certificate Verification, Yoast SEO, MonsterInsights, and all unmigrated pages untouched.

- **Deployment:** `wp-admin`-only via public GitHub Releases (zero tokens, zero SFTP/SSH)
- **WordPress compatibility:** 5.8+ (tested for WP 6.4.15)
- **PHP compatibility:** Strict PHP 7.4+ syntax (no PHP 8.0+ features)

## Local Development

```bash
pnpm install
pnpm dev
```

Visit the local preview (including `/`, `/home-preview/`, and `/test-modern/`).

To test the exact production build locally:

```bash
pnpm build:prod
```

Compiled output is written to `wp-plugin/dist/` (git-ignored) with asset URLs prefixed to `/wp-content/plugins/ifmsa-custom-pages/dist/assets/...`.

## Adding a New Migrated Route

1. Create your Astro page under `src/pages/<slug>.astro` using `BaseLayout.astro`.
2. Add the exact slug mapping in `wp-plugin/ifmsa-custom-pages.php` inside `ifmsa_cp_get_routes()`:
   ```php
   $routes = array(
       'test-modern' => 'dist/test-modern/index.html',
       'about-us'    => 'dist/about-us/index.html',
   );
   ```
   To replace the homepage later, uncomment `'__front_page__' => 'dist/index.html'`.
3. Ensure a published WordPress Page exists with that slug.
4. Cut a new release tag (below).

## Cutting a Release

Pushing a semantic version tag (`v*.*.*`) triggers `.github/workflows/release.yml` to build Astro, stamp the version, lint all PHP files, package `ifmsa-custom-pages.zip`, and publish a GitHub Release:

```bash
git tag v0.1.0
git push origin v0.1.0
```

## First-Time WordPress Install & Updates

1. Download `ifmsa-custom-pages.zip` from the latest GitHub Release.
2. In `wp-admin`, go to **Plugins → Add New → Upload Plugin**, upload `ifmsa-custom-pages.zip`, and click **Activate**.
3. Create a WordPress page with slug `test-modern`, publish it, and visit `/test-modern/` to verify:
   - HTTP 200 and Tailwind styles loaded cleanly
   - Single `<title>` controlled by Yoast SEO
   - MonsterInsights / Google Analytics still firing
   - Unmigrated routes untouched
4. Optionally enable **Auto-updates** for **IFMSA Custom Pages** on **Plugins → Installed Plugins**.

## Cache Purging Note

When this plugin updates via `wp-admin`, it automatically calls `do_action( 'litespeed_purge_all' )`. Because **LiteSpeed Cache** and **WP-Optimize** are both active on production, if an updated page does not appear immediately after updating, purge both caches from the top admin bar (and Themify Cache if needed).
