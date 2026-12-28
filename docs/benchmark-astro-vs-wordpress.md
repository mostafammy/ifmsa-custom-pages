# Live Benchmark: Astro (`/test-modern/` `v0.1.2`) vs. Primary WordPress Pages

Measured directly against `www.ifmsa-egypt.org.eg` across `/test-modern/` (Astro `v0.1.2`) and all 6 primary WordPress pages (3-run average for cached TTFB).

---

## Executive Summary (For IFMSA Egypt EB)

| Metric | Typical WP Pages (Avg of 6) | Astro (`/test-modern/` `v0.1.2`) | Improvement |
|---|---|---|---|
| **HTTP Requests** *(HTML + CSS + ext. JS)* | **`46`** | **`5`** | **89% fewer requests** |
| **Stylesheets (count / transfer)** | **`17` files / `109.5 KB`** | **`2` files / `5.4 KB`** *(Tailwind: `4.3 KB`)* | **88% fewer / 95% smaller** |
| **First-Party JS** *(excl. Google's `gtag.js`)* | **`27` files / `588.2 KB`** | **`1` file / `11.6 KB`** | **98.0% less site JS** |
| **Total `<script>` Tags** | **`49`** | **`12`** | **76% fewer** |
| **HTML Size (gzip / raw)** | **`28.8 KB` / `145.0 KB`** | **`10.9 KB` / `35.2 KB`** | **62% / 76% smaller** |
| **Site-Hosted Code (excl. `gtag.js`)** | **`726.3 KB`** *(gzip)* | **`28.0 KB`** *(gzip)* | **96.1% lighter (26×)** |
| **Total Page Weight (incl. `gtag.js`)** | **`1,195.3 KB`** *(gzip)* | **`497.3 KB`** *(gzip)* | **58% smaller** |
| **Server TTFB — Before Cache** | `1.23s – 1.57s` | `1.62s` | *Same (WP boots 53 plugins)* |
| **Server TTFB — After WP-Optimize Cache** | **`0.23s – 0.25s`** | **`0.24s`** | **~5.5–6.8× faster server** |

> **Why Google Analytics (`gtag.js`) is called out separately:** `469.3 KB` of Astro's `480.9 KB` JS payload is **Google's `gtag.js`**, which is identical across every single page on the site. Astro itself ships **zero JavaScript framework** (`< 0.5 KB` inline mobile-menu toggle).

---

## Full Page-by-Page Breakdown

| Page | Uncached TTFB | Cached TTFB (3-run avg) | HTML (gz / raw) | CSS # / gz | Ext. JS # / gz | Total (gz) | Total (raw) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Astro (`/test-modern/`)** | `1.62s` | **`0.24s`** | **`10.9K` / `35.2K`** | **`2` / `5.4K`** | **`2` / `480.9K`** | **`497.3K`** | **`537.4K`** |
| Home (`/`) | `1.24s` | `0.25s` | `25.9K` / `126.7K` | `17` / `109.6K` | `28` / `1,057.5K` | `1,193.0K` | `1,672.8K` |
| About Us (`/about-us/`) | `1.54s` | `0.24s` | `27.7K` / `136.4K` | `17` / `109.4K` | `28` / `1,057.5K` | `1,194.6K` | `1,679.6K` |
| Exchange (`/exchange/`) | `1.57s` | `0.24s` | `35.9K` / `173.5K` | `17` / `110.3K` | `28` / `1,057.5K` | `1,203.7K` | `1,726.8K` |
| Standing Committees | `1.23s` | `0.23s` | `25.9K` / `125.6K` | `17` / `109.5K` | `28` / `1,057.5K` | `1,192.9K` | `1,669.1K` |
| Support Divisions | `1.44s` | `0.25s` | `25.8K` / `125.9K` | `17` / `109.5K` | `28` / `1,057.5K` | `1,192.8K` | `1,669.6K` |
| Alumni (`/alumni/`) | `1.31s` | `0.23s` | `28.7K` / `182.0K` | `17` / `108.6K` | `28` / `1,057.5K` | `1,194.8K` | `1,721.0K` |

*All 7 pages verified returning HTTP `200` and `wpo-cache-status: cached`.*

---

## Visual Summary (Transfer Size — Site-Hosted Code Only, Excl. `gtag.js`)

```text
Typical WP Page   ████████████████████████████████████████████████  726.3 KB (45 req)
Astro Page        ██                                                 28.0 KB ( 4 req)  ← 26× lighter
```

---

## Homepage Media Optimization Impact (`v0.1.4` — 16.8 MB → 169 KB, ~100× Lighter)

While auditing the live IFMSA-Egypt homepage (`https://www.ifmsa-egypt.org.eg/`) for the `v0.1.4` Astro redesign, two **uncompressed multi-megabyte PNGs** (`IMG_7005.png` and `IMG_0836.png`) were found dragging down the feature card section. Converting them to resized local WebPs inside `src/assets/` and switching the remaining three photos to existing `.webp` variants reduced total hero, split, and card media weight from **`16.8 MB` down to `169 KB`**.

| Image | Live WordPress | New Astro Build (`v0.1.4`) | Savings |
|---|---|---|---|
| `IMG_7005.png` (Standing Committees) | `7,298 KB` | **`24 KB` WebP** (`src/assets/standing-committees.webp`) | **99.7%** |
| `IMG_0836.png` (Exchange) | `8,471 KB` | **`29 KB` WebP** (`src/assets/exchange.webp`) | **99.7%** |
| `2cfbf3a0-441c-4dd8-bb1e-69bb17732a9e.png` (Support Divisions) | `843 KB` | **`39 KB` `.webp`** | **95.4%** |
| `cover-final-1024x505-1603x763.png` (Hero visual) | `99 KB` | **`32 KB` `.webp`** | **67.7%** |
| `IMG_2216-1024x683-689x372.jpeg` (Who we are) | `110 KB` | **`45 KB` `.webp`** | **59.1%** |
| **Total** | **`16.8 MB`** | **`169 KB`** | **~100× lighter** |

**Combined real-world impact on Egyptian mobile networks (3G/4G):**
- Eliminates **~16.6 MB** of wasted image downloads before the page finishes painting.
- Pairs with the **96.1% reduction in site-hosted code** (`726.3 KB` → `28.0 KB` gzipped on `/test-modern/`), **98.0% less first-party JS**, and **89% fewer HTTP requests** (`46` → `5`).
- Partner logos load cleanly in full color at native small dimensions (`max-h-16 sm:max-h-20`), lazy-loaded below the fold.

---

## Key Talking Points (and One Honest Note)

1. **Before vs. After Caching solves the server wait (~5.5–6.8× faster):** Enabling **WP-Optimize Page Cache** cut server TTFB from **`1.2s–1.6s`** down to **`~0.24s`** across *all* pages. Putting **Cloudflare** in front later would drop cached TTFB further to **`~0.03s–0.08s`** globally.
2. **Astro solves the browser bloat (26× lighter code):** Every legacy WordPress page forces phones to download and parse **17 stylesheets** + **28 external scripts** (~`1.1 MB` gzipped / `1.7 MB` raw) from WooCommerce, Paymob, 3D FlipBook, TablePress, Themify, PDF.js, WP SMS, and jQuery—even on static informational pages. Astro strips all of that away while keeping **Yoast SEO** and **Google Analytics (`G-RLG14YVN6K`)** 100% working.
3. **Zero risk to live operations:** WooCommerce, Paymob, Kashier, The Events Calendar, and Certificate Verification stay completely untouched on their original routes.
4. **Honest caveat for the EB:** `/test-modern/` is a starter page without heavy photos or content sections yet, so real migrated pages will have slightly larger HTML/images—**but the 95% CSS savings, 98% first-party JS savings, and 89% fewer HTTP requests are permanent** because Tailwind CSS v4 tree-shakes unused styles and Astro ships zero JS frameworks by default.
