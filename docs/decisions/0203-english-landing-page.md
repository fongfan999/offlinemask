# 0203 — Full English landing page at /en/ with top-header language switcher

Date: 12 December 2026. Status: implemented. Owner requested an English version of the landing page and confirmed upgrading `/en/` from the short overview page (decision 0201) to the full landing page, keeping supporting pages in Vietnamese, and adding a quiet `VI / EN` switcher in the top header of both `/` and `/en/`.

## Decision

- **Full landing page at `/en/`**: `landing/en/product.html` mirrors `landing/product.html` (hero with scan window, intro video modal, 3-step interactive role scenes, Quick Mask / Detection / Spreadsheets & documents bento cards, privacy marquee, FAQ, platform-aware download section, dock, and footer). `landing/en/index.html` and `landing/en/en.js` now use the same build-time fragment injection, font preloading, and deferred animation boot as the Vietnamese home page.
- **Honest scope preserved**: the Detection card and FAQ state plainly that the desktop app's interface is currently Vietnamese and the optional pack is tuned for Vietnamese names, addresses, and organizations, while non-Vietnamese text still detects emails, country-coded phone numbers, and labelled account, passport, and tax IDs.
- **Locale-aware runtime**: `landing/product.js` and `landing/latest.js` read `lang` from the page root (`en` vs `vi`) for dynamic download labels, scene-loop status text, and release date formatting.
- **Quiet `VI / EN` switcher**: a compact pill (`nav.om-lang`) sits in the top-right corner of the hero on both `/` and `/en/`, scrolling away with the top of the page so it never interferes with the centered ninja logo or headings below. Footer language links remain as well.
- **Browser-language default**: an inline `<head>` script on `/` redirects first-time visitors whose `navigator.languages` does not include `vi` to `/en/` (preserving query and hash via `location.replace`), while skipping crawlers, same-origin navigation, and visitors who explicitly switched to `VI` (remembered in `sessionStorage` for the tab — no cookies, keeping `landing/privacy.html` accurate).
- **Supporting pages stay Vietnamese**: `/privacy`, `/install`, `/bao-loi`, `/blog/`, and `/huong-dan/` remain Vietnamese and are clearly marked as Vietnamese where linked from `/en/`.
- **Structured data & IndexNow**: `structuredData()` in `landing/search.js` emits a `WebPage` (`about: { "@id": "https://offlinemask.com/#app" }`) plus an English `FAQPage` read from `landing/en/product.html`, and `changedUrls()` maps `landing/en/product.html` to `/en/`.

Nothing changes networking or what the app stores, so `landing/privacy.html` is unchanged.

## Verification

`pnpm lint`, `pnpm -C desktop test`, and `pnpm -C landing deploy:check` pass.
