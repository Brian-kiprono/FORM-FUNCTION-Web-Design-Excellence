# FORM / FUNCTION

**Design meets usability.**

FORM / FUNCTION is a static multi-page interactive web design publication, design system showcase, and frontend engineering laboratory built with **semantic HTML5, modular CSS3 custom properties, and vanilla ES6+ JavaScript**—with zero frontend UI frameworks (no React, Tailwind CSS, Bootstrap, or jQuery).

## Key Features

- **20 Connected Pages**: Editorial home experience, 18 topic chapters, interactive Quality Evaluation Tool, and custom 404 recovery page.
- **Interactive Good-vs-Poor Practice Comparisons**: Live component switchers paired with **Live Preview / HTML / CSS / JavaScript** tabs and clipboard copy.
- **7 Design Laboratories**: Typography & Measure, WCAG 2.2 Contrast Checker, Spacing & Nested Radius, Responsive Container-Query Viewport Simulator, Component States, Easing & Reduced Motion, and Spatial 3D Studio.
- **Website Quality Evaluation Tool**: 48-point pre-launch checklist across 12 disciplines with `localStorage` persistence and Markdown report export.
- **Selective Three.js & GSAP**: Three-point studio-lit WebGL architectural scenes (with viewport auto-pause, WebGL fallback, and GPU disposal) and lightweight IntersectionObserver-triggered transitions honoring `prefers-reduced-motion`.
- **Performance Optimized**: Compressed WebP imagery with progressive JPEG fallbacks, `content-visibility: auto` on below-the-fold sections, and cached scroll bounds.

## Security Architecture

- **Zero Inline Scripts**: All interactivity lives in external ES modules; zero `eval()`, `document.write()`, or inline `onclick=` handlers.
- **Safe DOM Manipulation**: User-facing strings and search inputs render strictly via `.textContent` and `document.createElement` (never raw `innerHTML`).
- **Prototype-Safe Storage & Input Validation**: `localStorage` reads strip prototype-pollution keys (`__proto__`, `constructor`, `prototype`) and enforce strict types and lengths.
- **Static Deployment Security Headers**: Includes `/public/_headers` with strict `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- **Zero Secrets or Trackers**: Purely client-side static site with no embedded API keys, credentials, or third-party tracking scripts.

## Project Structure

```text
├── index.html
├── 404.html
├── LICENSE
├── README.md
├── .gitignore
├── css/                # Tokenized CSS3 design system (variables, reset, typography, layout, components, pages)
├── js/                 # Vanilla ES modules, Three.js viewports, GSAP animations, and 7 interactive labs
├── data/               # Curriculum index, 48-point checklist criteria, and curated resources
├── pages/              # 19 dedicated educational and laboratory HTML pages
├── public/             # favicon.svg, robots.txt, sitemap.xml, and static security _headers
├── src/assets/images/  # Compressed WebP + progressive JPEG editorial photography
└── docs/               # DESIGN-SYSTEM.md and ARCHITECTURE.md
```

## Local Development & Deployment

```bash
npm install
npm run dev      # Local multi-page dev server at http://localhost:3000
npm run build    # Compiles static multi-page bundle into dist/
```

The compiled `dist/` directory is completely static and ready to deploy on GitHub Pages, Cloudflare Pages, or Netlify.

## License

Licensed under the [MIT License](./LICENSE).

https://webdesignexcellence.vercel.app/
