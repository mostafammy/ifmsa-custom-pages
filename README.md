# IFMSA Custom Pages

> **For AI coding agents & maintainers:** Read [AGENTS.md](./AGENTS.md) first for production constraints (WP 6.4.15, Apache, strict PHP 7.4+), asset isolation details, live benchmarks, and mandatory verification checklists.

Standalone WordPress plugin that serves compiled **Astro + Tailwind CSS v4** static pages on explicitly allowlisted routes for [IFMSA Egypt](https://www.ifmsa-egypt.org.eg/), while leaving `Neve`, WooCommerce, The Events Calendar, Certificate Verification, Yoast SEO, MonsterInsights, and all unmigrated pages untouched.

- **Deployment:** `wp-admin`-only via public GitHub Releases (zero tokens, zero SFTP/SSH)
- **WordPress compatibility:** 5.8+ (tested for WP 6.4.15)
- **PHP compatibility:** Strict PHP 7.4+ syntax (no PHP 8.0+ features)

## Homepage Redesign & Performance Architecture

> Serves IFMSA-Egypt's official brand homepage as pre-compiled static HTML/CSS/WebP inside WordPress — reducing homepage hero/section imagery from **16.8 MB to 169 KB (~100× lighter)** and cutting site-hosted code by **96.1%** while keeping Yoast SEO, Google Analytics, WooCommerce, and Events untouched.

### Why It Matters
- **Dramatically faster mobile loads:** Replaces two uncompressed multi-megabyte PNGs (`IMG_7005.png` at `7.3 MB`, `IMG_0836.png` at `8.5 MB`) and legacy builder payloads with `24 KB` / `29 KB` bundled WebPs and tree-shaken Tailwind CSS v4.
- **Official brand fidelity:** Matches the **IFMSA-Egypt Corporate Identity Manual (Oct 2022)** (`#B71F24` red, official Standing Committee palette, **Montserrat** + **Merriweather** fonts, and official tagline lockup).
- **Zero-risk incremental migration:** Only slugs listed in `ifmsa_cp_get_routes()` are intercepted; WooCommerce, Paymob, Kashier, The Events Calendar, Certificate Verification, and unmigrated pages fall through to `Neve` untouched.

### How It Works

```mermaid
flowchart LR
    A["Astro + Tailwind v4 + WebP\n(src/pages & src/assets)"] -->|"pnpm build:prod\n(assetsPrefix)"| B["wp-plugin/dist/\n(HTML + Hashed CSS/WebP)"]
    B -->|"GitHub Release ZIP\n(ifmsa-custom-pages.zip)"| C["IFMSA_CP_Route_Bridge\n(template_include p.99)"]
    C -->|"Allowlisted slug only"| D["renderer.php\n(wp_head/wp_footer + Yoast/GA)"]
    C -->|"Unmigrated route"| E["Active Neve Theme\n& Legacy Plugins"]
    D -->|"Allowlist strips theme/plugin\nCSS & JS bloat"| F["WP-Optimize Page Cache\n(wpo-cache-status: cached)"]
```

1. **Build time:** `NODE_ENV=production pnpm run build` compiles pages and local WebP assets into `wp-plugin/dist/assets/` with content-hashed filenames prefixed to `/wp-content/plugins/ifmsa-custom-pages/dist`.
2. **Route interception:** [class-route-bridge.php](wp-plugin/includes/class-route-bridge.php) matches only slugs returned by `ifmsa_cp_get_routes()` (skipping `is_admin()`, AJAX, and REST requests) and validates file paths with `realpath()`.
3. **WordPress integration:** [renderer.php](wp-plugin/includes/renderer.php) buffers `wp_head()` / `wp_footer()`, strips the dev `<title>` so Yoast SEO remains authoritative, merges `get_body_class()`, and strips late direct-echoed Themify stylesheets (`themify-concate`, `/themify-builder/`).
4. **Asset isolation & caching:** Strict allowlists keep only **MonsterInsights / Google Analytics** (`G-RLG14YVN6K`) and `admin-bar`/`dashicons` (when logged in). On Apache, **WP-Optimize Page Cache** serves cached HTML at `~0.24s` TTFB (and plugin updates flush both LiteSpeed and WP-Optimize).

### Key Engineering Decisions

| Decision | Rationale | Trade-off |
|---|---|---|
| **Explicit route allowlist** (`ifmsa_cp_get_routes()`) | Protects WooCommerce, Paymob, Kashier, Events, and Certificate Verification from accidental interception | Requires adding each migrated slug and having a published WP Page with that slug |
| **Allowlist CSS/JS isolation** | 53 active plugins enqueue assets globally; blocklists miss new plugins | Must explicitly keep `monsterinsights-*` / GA and logged-in `admin-bar` handles |
| **Local bundled WebP assets** (`src/assets/`) | Eliminates `15.8 MB` of uncompressed PNGs (`IMG_7005.png`, `IMG_0836.png`) and guarantees hashed caching | Increases plugin ZIP size slightly (`+53 KB` total) |
| **Public GitHub Releases updater** (`admin_init` p.1) | Native WP 5.8+ `update_plugins_github.com` updates with zero tokens or SFTP; clearing cache on `admin_init` ensures `force-check` works on the first click | Repository must stay public (acceptable: frontend marketing pages only) |

### Measured Performance & Media Impact

Full live benchmark details and page-by-page tables are recorded in [docs/benchmark-astro-vs-wordpress.md](docs/benchmark-astro-vs-wordpress.md).

| Metric | Legacy WordPress | Astro Build | Savings |
|---|---|---|---|
| **Homepage Imagery (5 hero/section photos)** | `16.8 MB` | **`169 KB`** | **~100× lighter** |
| **`IMG_7005.png` (Standing Committees)** | `7,298 KB` | **`24 KB` WebP** | **99.7%** |
| **`IMG_0836.png` (Exchange)** | `8,471 KB` | **`29 KB` WebP** | **99.7%** |
| **`2cfbf3a0...png` (Support Divisions)** | `843 KB` | **`39 KB` `.webp`** | **95.4%** |
| **`cover-final...png` (Hero visual)** | `99 KB` | **`32 KB` `.webp`** | **67.7%** |
| **`IMG_2216...jpeg` (Who we are)** | `110 KB` | **`45 KB` `.webp`** | **59.1%** |
| **Site-Hosted Code (excl. `gtag.js`, `/test-modern/` `v0.1.2`)** | `726.3 KB` gz | **`28.0 KB` gz** | **96.1% lighter (26×)** |
| **HTTP Requests (HTML + CSS + ext. JS, `/test-modern/` `v0.1.2`)** | `46` | **`5`** | **89% fewer** |
| **Server TTFB (WP-Optimize cached vs. uncached)** | `1.23s – 1.57s` | **`0.24s`** | **~5.5–6.8× faster** |

### UX, Accessibility & Brand Compliance
- **Brand identity:** Official `#B71F24` red, `#0D0D0F` black, `#F5F4F2` warm surface, official Standing Committee hex colors (`SCOPH`, `SCORA`, `SCOME`, `SCORP`, `SCOPE`, `SCORE`), and **Montserrat** / **Merriweather** webfonts from Google Fonts.
- **Accessibility:** Includes a `Skip to content` link, semantic `<header>` / `<nav>` / `<main>` / `<footer>` landmarks, `aria-current`, `aria-expanded`, `44px+` mobile touch targets, visible `#B71F24` keyboard focus rings, and full `prefers-reduced-motion` support.
- **Motion:** Subtle one-time hero entrance on load and quiet hover photo zoom (`1.03–1.04`); zero scroll-jacking or heavy JS animation libraries.

### Known Limitations & Roadmap
- **Late `themify-concate` stylesheet (`~1.1 KB` gz):** Injected by Themify's own output buffer *after* `wp_footer()` completes on `/test-modern/`. Low impact (`1.1 KB`), removable later via `template_redirect` output buffering if needed.
- **Staged homepage cutover:** `'home-preview'` is mapped for safe production review on `/home-preview/`; `'__front_page__'` remains commented out until explicitly approved.
- **Origin TTFB:** Uncached PHP hits still boot all 53 plugins (`~1.2s–1.6s`) on Apache. **WP-Optimize Page Cache** already lowers warm hits to `~0.24s`; adding **Cloudflare** edge cache rules later can drop cached TTFB further.
- **External assets:** The 3 `.webp` WordPress uploads and 8 partner logos still reference `www.ifmsa-egypt.org.eg/wp-content/uploads/`.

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
