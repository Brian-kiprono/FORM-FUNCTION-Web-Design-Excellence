# FORM / FUNCTION — Architecture Overview

## Multi-Page Static Structure

Every page under `/` and `/pages/` is a standalone, crawlable HTML5 document sharing:
- `/css/main.css` (token-driven CSS cascade)
- `/js/main.js` (page-aware ES module bootstrapper)
- `/data/curriculum.js` (single source of truth for navigation, breadcrumbs, search, and prev/next lesson pagination)

## Why Pure HTML, CSS, and Vanilla ES Modules?

1. Zero framework runtime overhead on initial load.
2. Semantic HTML content is present immediately in the HTML document for SEO and screen readers.
3. Deploys cleanly as static files to GitHub Pages, Cloudflare Pages, or any CDN.
4. Demonstrates mastery of native browser APIs: CSS Grid, `@container` queries, CSS custom properties, WebGL via Three.js, `ResizeObserver`, `localStorage`, and ARIA focus management.
