# AGENTS.md — IFMSA Custom Pages (`ifmsa-custom-pages`)

> Authoritative engineering handoff and workflow guide for any AI coding agent or developer working on this repository. Read this file in full before modifying code, adding routes, or cutting releases.

---

## 1. Mission & Deployment Model

**IFMSA Custom Pages** replaces selected static marketing pages on **IFMSA Egypt** (`https://www.ifmsa-egypt.org.eg/`) with compiled **Astro + Tailwind CSS v4** static HTML/CSS/JS while leaving the active WordPress theme (`Neve`), WooCommerce, payment gateways, Events, Certificate Verification, Yoast SEO, MonsterInsights, and all unmigrated routes completely untouched.

- **Repository (public):** `https://github.com/mostafammy/ifmsa-custom-pages`
- **Local workspace path:** `/Users/mac/Documents/ifmsa-custom-pages`
- **Deployment model:** **Strictly `wp-admin`-only** via **public GitHub Releases** (no SFTP/SSH/cPanel access, no auth tokens).
- **Current production version verified live:** `v0.1.2` (on `/test-modern/`)

---

## 2. Production WordPress Environment (Hard Constraints)

Every decision in this repository is bound by these live production facts:

| Area | Live Production State | Engineering Constraint |
|---|---|---|
| **Canonical URL** | `https://www.ifmsa-egypt.org.eg/` | Always assume canonical `www.` |
| **Web Server** | `Apache` *(NOT LiteSpeed Web Server)* | LiteSpeed's server-level page cache does NOT run on Apache. **WP-Optimize Page Cache** handles full-page caching (`wpo-cache-status: cached`). |
| **WordPress Version** | `6.4.15` | Do NOT rely on WordPress 6.5+ or 7.x-only APIs. Minimum declared: `Requires at least: 5.8`. |
| **PHP Version** | Outdated (older PHP; incompatible with PHP 8-only plugin updates like Media Cleaner 7.4.1) | **STRICT PHP 7.4+ SYNTAX ONLY.** Any fatal error on activation can lock out `wp-admin` (no cPanel/SFTP recovery). |
| **Site Scale** | 32 static Pages, 53 active plugins (72 installed), 2 MU plugins, 1 Drop-in | Expect heavy plugin hook/asset noise on every uncached request. |
| **Active Theme** | `Neve` (`3.8.3`, Header Footer Grid `hfg_*` / `nv-*`) | Never modify theme files. |
| **Page Builders / UI** | `Themify Builder (7.8.1)`, `Otter Blocks (2.6.5)`, `All-in-One Sticky Anything (1.1.9)` | Strip their CSS/JS on intercepted Astro routes only. |
| **Caching Plugins** | `WP-Optimize (4.7.0)` *(active page cache)*, `LiteSpeed Cache (7.9.1)` *(still installed)*, `Performance Lab (3.2.0)` | Flush **both** LiteSpeed (`do_action('litespeed_purge_all')`) and WP-Optimize (`wpo_cache_flush()`) on plugin update. |
| **SEO & Analytics** | `Yoast SEO (22.2)`, `IndexNow (1.0.4)`, `Meta Tag Manager (3.3)`, `MonsterInsights (11.3.0)` (`G-RLG14YVN6K`) | Always execute `wp_head()` and `wp_footer()`. Strip Astro's dev `<title>` so Yoast SEO stays the single source of truth. Preserve MonsterInsights / `gtag.js`. |
| **Admin / Security** | `Wordfence Security (9.0.2)`, `WPS Hide Login (1.9.19)`, `Limit Login Attempts Reloaded`, `LoginPress`, `Ultimate Client Dash`, `Ultimate Dashboard`, `Simple History`, `WP Activity Log` | **Never hardcode `/wp-login.php`.** Do not interfere with `wp-admin`, REST, or AJAX requests. |

### Protected Operational Plugins (NEVER Intercept or Break)
All URLs **not** explicitly listed in `ifmsa_cp_get_routes()` fall through untouched to preserve:
- **Payments & Store:** `WooCommerce (8.6.1)`, `Paymob for WooCommerce (1.0.10)`, `WooCommerce Kashier Gateway (4.0.0)`
- **Events & Ticketing:** `The Events Calendar (6.3.4)`, `Event Tickets (5.13.3.1)`, `Themify Event Post (1.3.7)`
- **Member Services & Data:** `Certificate Verification (2.0)`, `TablePress (2.2.5)`, `WP Table Builder (2.2.3)`, `Team Members (5.4.1)`, PDF viewers (`PDF Embedder`, `PDFjs Viewer`, `3D FlipBook`, `DearFlip Lite`)

### Canonical Primary Navigation Routes
Use these exact paths in `Navbar.astro` and `Footer.astro` so links work seamlessly across both migrated and unmigrated pages:
- Home: `/`
- About Us: `/about-us/`
- Exchange: `/exchange/`
- Standing Committees: `/standing-committees/`
- Support Divisions: `/support-divisions/`
- Alumni: `/alumni/`

---

## 3. Repository Layout

```text
ifmsa-custom-pages/
├── .github/
│   └── workflows/
│       └── release.yml                # Builds Astro, stamps version, lints PHP, zips, publishes GitHub Release
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro           # Shared layout with WP_TITLE / WP_HEAD / WP_FOOTER markers
│   ├── components/
│   │   ├── Navbar.astro               # Fixed header (.wp-fixed-header) with canonical IFMSA Egypt links
│   │   └── Footer.astro               # Shared footer with canonical IFMSA Egypt links
│   ├── pages/
│   │   ├── index.astro                # Starter homepage (NOT mapped in PHP until '__front_page__' enabled)
│   │   └── test-modern.astro          # Live verification route (/test-modern/)
│   └── styles/
│       └── global.css                 # @import "tailwindcss"; + body.admin-bar fixed-header offsets
├── wp-plugin/
│   ├── ifmsa-custom-pages.php         # Plugin headers (incl. Update URI), constants, explicit route allowlist
│   ├── includes/
│   │   ├── class-route-bridge.php     # template_include (99), realpath() guard, strict CSS/JS allowlist
│   │   ├── class-github-updater.php   # Native update_plugins_github.com updater + status row + cache flush
│   │   └── renderer.php               # Buffers wp_head()/wp_footer(), strips dev <title> & late Themify CSS
│   └── dist/                          # Git-ignored Astro static build output
├── astro.config.mjs                   # output: 'static', Tailwind v4 @tailwindcss/vite, prod assetsPrefix
├── package.json                       # dev, build, build:prod, preview
├── .gitignore                         # Ignores node_modules/, wp-plugin/dist/, .astro/, build/, *.zip
├── AGENTS.md                          # This file
└── README.md                          # Short human quickstart
```

---

## 4. How Every Subsystem Works

### A. Astro + Tailwind CSS v4 (`astro.config.mjs` & `src/`)
- Uses **`tailwindcss` + `@tailwindcss/vite`** (NOT the deprecated `@astrojs/tailwind`).
- `NODE_ENV=production` sets `assetsPrefix: '/wp-content/plugins/ifmsa-custom-pages/dist'` so hashed CSS/JS resolve directly inside the WordPress plugin folder, bypassing LiteSpeed/browser stale-cache issues.
- `BaseLayout.astro` emits three required markers:
  - `<!-- WP_TITLE_START --><title>{title}</title><!-- WP_TITLE_END -->`
  - `<!-- WP_HEAD -->` immediately before `</head>`
  - `<!-- WP_FOOTER -->` immediately before `</body>`
- `global.css` offsets `.wp-fixed-header` by `46px` on mobile and `32px` at `>=783px` when `body.admin-bar` is present.

### B. Route Bridge & Rendering (`class-route-bridge.php`, `renderer.php`)
- **Explicit Allowlist:** Only slugs returned by `ifmsa_cp_get_routes()` (filterable via `ifmsa_cp_routes`) are intercepted.
  - `'test-modern' => 'dist/test-modern/index.html'` is active.
  - `'__front_page__' => 'dist/index.html'` is commented out until explicitly approved.
- **Safety Checks:** `resolve_route_file()` immediately returns `null` for `is_admin()`, `wp_doing_ajax()`, and `REST_REQUEST`. It also validates the target HTML path using `realpath()` to ensure it resides strictly inside `wp-plugin/dist/`.
- **Strict Page Requirement:** Uses `is_page( $slug )` — a **published WordPress Page** with the matching slug MUST exist in `wp-admin` or WordPress serves its default 404 from `Neve`. (Leave the page editor body/Themify Builder blank; our plugin replaces the template completely.)
- **Renderer Pipeline (`renderer.php`):**
  1. Reads the compiled HTML file.
  2. Captures `wp_head()` and `wp_footer()` using `ob_start()` / `ob_get_clean()`.
  3. Strips late direct-echoed Themify stylesheets (`themify-concate` and `/themify-builder/`) from the captured buffers.
  4. Strips `<!-- WP_TITLE_START -->...<!-- WP_TITLE_END -->` so Yoast SEO owns `<title>`.
  5. Merges `get_body_class()` (incl. `admin-bar`) onto `<body>` while preserving Astro's Tailwind classes.
  6. Replaces `<!-- WP_HEAD -->` and `<!-- WP_FOOTER -->` and echoes the final document.

### C. Strict CSS/JS Allowlist Isolation (`class-route-bridge.php`, added in `v0.1.1`)
Because 53 plugins enqueue assets globally on WordPress, a blocklist was insufficient. On **intercepted Astro routes only**, hooks fire at:
- `wp_enqueue_scripts` (priority `9999`)
- `wp_print_styles` (priority `9999`)
- `wp_print_scripts` (priority `9999`)
- `wp_print_footer_scripts` (priority `1`)

Allowlists:
- **Stylesheets:** Keep ONLY `admin-bar` and `dashicons` when `is_user_logged_in()`. Logged-out visitors get zero WordPress theme/plugin queued stylesheets (Astro's `<link rel="stylesheet">` is static HTML and unaffected).
- **Scripts:** Keep ONLY `monsterinsights-*` handles, scripts whose `src` contains `googletagmanager.com` / `google-analytics.com` / `google-analytics-for-wordpress`, and `admin-bar` (+ its dependencies) when logged in.
- **Known minor leftover:** `themify-concate/.../themify-*.css` (~`1.1 KB` gzipped) is injected by Themify's own output buffer *after* `wp_footer()` finishes (so `renderer.php` doesn't see it). Harmless at `1.1 KB`, or can be removed later via `template_redirect` output buffering if ever desired.

### D. Native Public GitHub Releases Updater (`class-github-updater.php`)
- **Zero tokens / zero settings UI.** WordPress knows the plugin belongs to GitHub via the header:
  ```php
  * Update URI: https://github.com/mostafammy/ifmsa-custom-pages
  ```
- Hooks `update_plugins_github.com` (10, 4) — WordPress 5.8+ fires this natively.
  - **Critical guard:** Immediately returns `$update` if `IFMSA_CP_BASENAME !== $plugin_file`.
- Calls `https://api.github.com/repos/mostafammy/ifmsa-custom-pages/releases/latest` with `User-Agent: IFMSA-Custom-Pages-Updater` and `Accept: application/vnd.github+json`.
- Caches release JSON in transient `ifmsa_cp_gh_release` (6h; `'error'` for 5m on failure).
- Uses the exact uploaded release asset named **`ifmsa-custom-pages.zip`** (`browser_download_url`), **never** `zipball_url`.
- Hooks `admin_init` (priority **`1`**) to delete both transients when `update-core.php?force-check=1` is loaded. *(History: in `v0.1.0`–`v0.1.1` this was hooked on `load-update-core.php`, which fired AFTER `wp_update_plugins()` ran on `admin_init`, causing stale-cache misses on the first click. Fixed in `v0.1.2`.)*
- Hooks `plugin_row_meta` (10, 2) to display a live 1-line status note on **Plugins → Installed Plugins**:
  - Verified live on production: **`GitHub updater: OK — latest release v0.1.2`**
- Hooks `plugins_api` (10, 3) so **View version X.Y.Z details** displays release notes inside `wp-admin`.
- Hooks `upgrader_process_complete` (10, 2): clears transient, calls `do_action( 'litespeed_purge_all' )`, and calls `wpo_cache_flush()` when available.

### E. CI/CD Release Pipeline (`.github/workflows/release.yml`)
Triggered on `push` of any tag matching `v*.*.*`:
1. `actions/checkout@v4` + `actions/setup-node@v4` (Node `22`, npm cache)
2. `npm ci`
3. `NODE_ENV=production npm run build`
4. Stamps **both** `* Version:` and `define( 'IFMSA_CP_VERSION', ... )` in `wp-plugin/ifmsa-custom-pages.php` from `${GITHUB_REF_NAME#v}`
5. Runs `find wp-plugin -name "*.php" -exec php -l {} \;`
6. Packages `wp-plugin/` into `ifmsa-custom-pages.zip` with a **single top-level folder `ifmsa-custom-pages/`** (`ifmsa-custom-pages/ifmsa-custom-pages.php`)
7. Publishes GitHub Release via `softprops/action-gh-release@v3`

*(Harmless CI note: GitHub Actions prints a Node 20 deprecation notice for `actions/checkout@v4` and `actions/setup-node@v4`, forced onto Node 24. Non-blocking; can be upgraded to `v5` when convenient.)*

---

## 5. Verified Live Benchmark (2026-12-28, `v0.1.2`)

Measured live against `https://www.ifmsa-egypt.org.eg/` (cached TTFB = 3-run average; all 7 pages returned HTTP `200` with `wpo-cache-status: cached`):

| Page | Uncached TTFB | Cached TTFB | HTML (gz / raw) | CSS # / gz | Ext. JS # / gz | Total (gz) | Total (raw) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Astro (`/test-modern/` `v0.1.2`)** | `1.62s` | **`0.24s`** | **`10.9K` / `35.2K`** | **`2` / `5.4K`** | **`2` / `480.9K`** | **`497.3K`** | **`537.4K`** |
| Home (`/`) | `1.24s` | `0.25s` | `25.9K` / `126.7K` | `17` / `109.6K` | `28` / `1,057.5K` | `1,193.0K` | `1,672.8K` |
| About Us (`/about-us/`) | `1.54s` | `0.24s` | `27.7K` / `136.4K` | `17` / `109.4K` | `28` / `1,057.5K` | `1,194.6K` | `1,679.6K` |
| Exchange (`/exchange/`) | `1.57s` | `0.24s` | `35.9K` / `173.5K` | `17` / `110.3K` | `28` / `1,057.5K` | `1,203.7K` | `1,726.8K` |
| Standing Committees | `1.23s` | `0.23s` | `25.9K` / `125.6K` | `17` / `109.5K` | `28` / `1,057.5K` | `1,192.9K` | `1,669.1K` |
| Support Divisions | `1.44s` | `0.25s` | `25.8K` / `125.9K` | `17` / `109.5K` | `28` / `1,057.5K` | `1,192.8K` | `1,669.6K` |
| Alumni (`/alumni/`) | `1.31s` | `0.23s` | `28.7K` / `182.0K` | `17` / `108.6K` | `28` / `1,057.5K` | `1,194.8K` | `1,721.0K` |

**Key facts:**
- `469.3 KB` of Astro's `480.9 KB` external JS is **Google's `gtag.js`** (identical on all pages).
- **Site-hosted code (excl. `gtag.js`):** **`28.0 KB` gzipped** on Astro vs. **`726.3 KB` avg** on legacy WP (**96.1% lighter — 26×**).
- **First-party JS:** **`11.6 KB`** (MonsterInsights only; Astro ships `< 0.5 KB` inline toggle) vs. **`588.2 KB`** on legacy WP (**98.0% reduction**).
- **CSS:** **`5.4 KB`** (`BaseLayout.*.css` is `4.3 KB` + leftover `themify-concate` `1.1 KB`) vs. **`109.5 KB`** (**95.0% reduction**).
- **HTTP requests (HTML + CSS + ext. JS):** **`5`** vs. **`46`** (**89% fewer**).
- **Evolution of `/test-modern/`:** `v0.1.0` (15 CSS, 49 `<script>`, 55 KB HTML) → `v0.1.1` (3 CSS, 12 `<script>`, 36 KB HTML) → `v0.1.2` (2 CSS, 12 `<script>`, 35 KB HTML).
- **Optional future server speedup:** Putting **Cloudflare** in front (requires DNS nameserver control) with bypass rules for `/wp-admin`, `/wp-json`, `/cart`, `/checkout`, `/my-account`, `/wc-api`, custom login slug, and `wordpress_logged_in_` / WooCommerce cookies, and cache rules for public Astro slugs.

---

## 6. Standard Agent Workflows

### A. Local Development
- Local toolchain verified on this Mac: Node `v24.21.0`, **pnpm `12.5.1`** *(default package manager — do NOT use `npm`)*, PHP `8.6.1` (`/opt/homebrew/bin/php` via Homebrew — **no XAMPP/MAMP needed**), `git`, `zip`, `gh` (logged in as `mostafammy`).
- Start dev server:
  ```bash
  pnpm dev
  ```
- Production build preview:
  ```bash
  pnpm build:prod
  ```

### B. Adding & Migrating a New Page
1. Check existing content/URL and official branding (e.g., `IFMSA-Egypt Corporate Identity Manual 2022 (1).pdf` in `~/Downloads` if referenced by the user).
2. Create `src/pages/<slug>.astro` using `BaseLayout.astro` (pass `title` and `currentPath="/<slug>/"`).
   - Use shared `Navbar.astro` and `Footer.astro` with canonical paths.
   - Keep zero unnecessary client-side JS; use plain inline `<script is:inline>` only for tiny UI interactions.
   - For the homepage (`/`), edit `src/pages/index.astro`.
3. Register the route explicitly in `wp-plugin/ifmsa-custom-pages.php` inside `ifmsa_cp_get_routes()`:
   ```php
   $routes = array(
       'test-modern' => 'dist/test-modern/index.html',
       'about-us'    => 'dist/about-us/index.html',
       // '__front_page__' => 'dist/index.html', // only when migrating "/"
   );
   ```
4. **Verify locally BEFORE committing or tagging** (Section 7).
5. Cut a new release tag (Section 6C).
6. In `wp-admin`:
   - Confirm a **published** WordPress Page exists with that exact `<slug>` (its content/Themify layout can stay empty or intact as fallback if the plugin is deactivated).
   - Update **IFMSA Custom Pages** via **Dashboard → Updates → Check again → Update Plugins** (or wait for auto-update if enabled).
   - Note: `upgrader_process_complete` automatically flushes both LiteSpeed Cache and WP-Optimize. If a page looks stale, manually purge WP-Optimize (and LiteSpeed/Themify Cache if needed).
7. **Verify live** via `curl`:
   - HTTP `200`, `wpo-cache-status: cached` on 2nd hit
   - Single Yoast `<title>` tag, zero leftover `WP_TITLE_*`/`WP_HEAD`/`WP_FOOTER` markers
   - Astro CSS URL returns HTTP `200`
   - `G-RLG14YVN6K` / MonsterInsights present
   - Unmigrated routes (e.g. `/`, `/cart/`, etc.) remain untouched

### C. Cutting & Shipping a Release
```bash
git add -A
git commit -m "feat: add <page> page"
git push origin main
git tag v0.X.Y
git push origin v0.X.Y
```
Wait for GitHub Actions to succeed:
```bash
gh run list --limit 1
gh release view v0.X.Y --json tagName,url,assets
```
*(Do NOT manually bump `Version:` in `wp-plugin/ifmsa-custom-pages.php` unless keeping local parity—CI stamps both the plugin header and `IFMSA_CP_VERSION` automatically from the git tag.)*

### D. Emergency Upload / Rollback (`wp-admin` Only)
- Never upload GitHub's auto-generated source archive ("Download ZIP" / `ifmsa-custom-pages-main/`). It lacks `wp-plugin/dist/` and has the wrong top-level directory.
- Always download the **release asset** `ifmsa-custom-pages.zip`:
  ```bash
  gh release download v0.X.Y --repo mostafammy/ifmsa-custom-pages --pattern "ifmsa-custom-pages.zip" --output ~/Downloads/ifmsa-custom-pages-0.X.Y.zip --clobber
  ```
- In `wp-admin`, go directly to `https://www.ifmsa-egypt.org.eg/wp-admin/plugin-install.php?tab=upload` (bypasses any admin JS conflict on the *Upload Plugin* toggle button), upload the ZIP, and click **Replace current with uploaded**.
- Note: Safari auto-extracts `.zip` files if *Open "safe" files after downloading* is enabled — downloading via `gh release download` avoids that.
- **Instant safe rollback for a single broken route:** Remove its slug from `ifmsa_cp_get_routes()`, push a new tag (or deactivate the plugin). Because WordPress's original page remains intact in the database, the site falls straight back to `Neve`.

---

## 7. Mandatory Pre-Release Verification Checklist

Run **all 3 checks** locally before every `git tag`:

1. **Production Astro Build & Asset Prefix Check:**
   ```bash
   NODE_ENV=production pnpm run build
   grep -q '/wp-content/plugins/ifmsa-custom-pages/dist/assets/' wp-plugin/dist/test-modern/index.html && echo "OK: asset prefix verified"
   ```
2. **PHP Syntax Lint (Every File):**
   ```bash
   find wp-plugin -name "*.php" -exec php -l {} \;
   ```
3. **Strict PHP 7.4 Compatibility Audit:**
   ```bash
   ! grep -rnE '\b(str_contains|str_starts_with|str_ends_with|readonly|match\s*\()' wp-plugin/ && echo "OK: no PHP 8-only keywords"
   ```
   Also manually confirm zero:
   - Union types (`int|string`), nullable syntax issues, `mixed` return type
   - Constructor property promotion (`public function __construct(private ...)`)
   - Named arguments (`foo(bar: 1)`)
   - Trailing commas in **parameter** lists (`function f($a, )`)

---

## 8. Hard Guardrails for Future Agents

- **NEVER** ask the user for or paste production `wp-admin` passwords, API keys, or credentials in chat.
- **NEVER** use PHP 8.0+ syntax in `wp-plugin/`.
- **NEVER** use WordPress 6.5+ / 7.x-only APIs (`Requires at least: 5.8`, prod is `6.4.15`).
- **NEVER** intercept routes outside `ifmsa_cp_get_routes()`, and never intercept `/wp-admin`, AJAX, REST, WooCommerce, Paymob, Kashier, Events, or Certificate Verification.
- **NEVER** update unrelated WordPress plugins, themes, or core (there are 36 pending legacy updates on prod — leave them alone unless explicitly requested).
- **NEVER** use `@astrojs/tailwind` (Tailwind v4 uses `@tailwindcss/vite`).
- **NEVER** remove `<!-- WP_HEAD -->`, `<!-- WP_FOOTER -->`, or `<!-- WP_TITLE_START/END -->` from `BaseLayout.astro`.
- **NEVER** switch the updater to `zipball_url` — always use the `ifmsa-custom-pages.zip` release asset.
- **NEVER** change `ifmsa-custom-pages/` top-level ZIP folder name — WordPress requires it to overwrite in place.
- **NEVER** leave `load-update-core.php` in place of `admin_init` (priority `1`) for `force-check` transient clearing.
- **ALWAYS** use `pnpm` (never `npm` or `package-lock.json`) for installs, scripts, and CI.
- **ALWAYS** use `array()` syntax in PHP, `strpos(...) !== false`, `0 === strpos(...)`, and `if ( ! defined( 'ABSPATH' ) ) { exit; }` at the top of every PHP file.
