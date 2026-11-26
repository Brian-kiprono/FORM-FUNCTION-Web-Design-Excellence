export const CHECKLIST_CATEGORIES = [
  {
    id: 'visual',
    title: '01. Visual Design & Hierarchy',
    items: [
      { id: 'v1', priority: 'Critical', text: 'Every screen establishes one clear primary focal anchor and unambiguous CTA.' },
      { id: 'v2', priority: 'Critical', text: 'Typography uses a deliberate scale (max 2-3 families) with 65-75ch reading measure.' },
      { id: 'v3', priority: 'High', text: 'Color allocation follows a disciplined 60-30-10 neutral-surface-accent ratio.' },
      { id: 'v4', priority: 'Standard', text: 'Spacing, borders, and radii adhere to documented design tokens without ad-hoc overrides.' },
    ],
  },
  {
    id: 'layout',
    title: '02. Layout & Composition',
    items: [
      { id: 'l1', priority: 'Critical', text: 'Content aligns to a consistent grid with generous outer and inner whitespace.' },
      { id: 'l2', priority: 'High', text: 'Cards avoid nested boxes inside boxes; elevation is limited to a single clear layer.' },
      { id: 'l3', priority: 'Standard', text: 'Sections alternate density and breathing room to maintain visual rhythm.' },
      { id: 'l4', priority: 'Standard', text: 'Tabular numbers (tabular-nums) are enabled on all metrics, pricing, and tables.' },
    ],
  },
  {
    id: 'responsive',
    title: '03. Responsiveness',
    items: [
      { id: 'r1', priority: 'Critical', text: 'Zero horizontal overflow at 320px, 375px, 768px, 1024px, and 1440px viewports.' },
      { id: 'r2', priority: 'Critical', text: 'All interactive targets on touch screens meet at least 44x44px hit area.' },
      { id: 'r3', priority: 'High', text: 'Mobile navigation is purpose-built (drawer/sheet) rather than squeezed desktop links.' },
      { id: 'r4', priority: 'Standard', text: 'Typography and spacing scale smoothly using clamp() and flexible grid tracks.' },
    ],
  },
  {
    id: 'ux',
    title: '04. User Experience',
    items: [
      { id: 'u1', priority: 'Critical', text: 'Navigation labels are concise, predictable, and show clear active page state.' },
      { id: 'u2', priority: 'Critical', text: 'Forms validate inline with explicit, helpful recovery instructions near the field.' },
      { id: 'u3', priority: 'High', text: 'Every interactive control triggers real feedback (loading, empty, error, success states).' },
      { id: 'u4', priority: 'Standard', text: 'Deep pages provide breadcrumbs, table of contents, or contextual next-step links.' },
    ],
  },
  {
    id: 'a11y',
    title: '05. Accessibility (WCAG 2.2 AA)',
    items: [
      { id: 'a1', priority: 'Critical', text: 'Body text meets >= 4.5:1 contrast; large text and UI controls meet >= 3:1.' },
      { id: 'a2', priority: 'Critical', text: 'Entire interface is operable via keyboard alone with visible :focus-visible rings.' },
      { id: 'a3', priority: 'Critical', text: 'Semantic landmarks (header, nav, main, footer) and logical H1-H4 order are intact.' },
      { id: 'a4', priority: 'High', text: 'All animations respect @media (prefers-reduced-motion: reduce).' },
    ],
  },
  {
    id: 'perf',
    title: '06. Performance & Core Web Vitals',
    items: [
      { id: 'p1', priority: 'Critical', text: 'Images declare explicit width/height or aspect-ratio to prevent layout shift (CLS <= 0.1).' },
      { id: 'p2', priority: 'High', text: 'Below-the-fold images use loading="lazy" and modern formats (AVIF/WebP).' },
      { id: 'p3', priority: 'High', text: 'Hero media and critical fonts load early without render-blocking script bloat.' },
      { id: 'p4', priority: 'Standard', text: 'Animations animate only GPU-composited properties (transform, opacity).' },
    ],
  },
  {
    id: 'seo',
    title: '07. SEO & Discoverability',
    items: [
      { id: 's1', priority: 'Critical', text: 'Every page has a unique <title> and accurate <meta name="description">.' },
      { id: 's2', priority: 'High', text: 'Open Graph metadata, canonical link, sitemap.xml, and robots.txt are configured.' },
      { id: 's3', priority: 'High', text: 'Primary content is present in initial HTML rather than hidden behind empty JS shells.' },
      { id: 's4', priority: 'Standard', text: 'Descriptive anchor text and internal cross-links connect related topic pages.' },
    ],
  },
  {
    id: 'security',
    title: '08. Security & Privacy',
    items: [
      { id: 'sec1', priority: 'Critical', text: 'No API keys, tokens, or secrets are exposed in client-side code or repositories.' },
      { id: 'sec2', priority: 'Critical', text: 'Untrusted strings are rendered with textContent or sanitized—never raw innerHTML.' },
      { id: 'sec3', priority: 'High', text: 'Production deployment enforces HTTPS and appropriate Content-Security-Policy headers.' },
      { id: 'sec4', priority: 'Standard', text: 'External target="_blank" links include rel="noopener noreferrer".' },
    ],
  },
  {
    id: 'compat',
    title: '09. Browser Compatibility & Code Quality',
    items: [
      { id: 'c1', priority: 'Critical', text: 'Zero uncaught console errors or broken asset requests across page loads.' },
      { id: 'c2', priority: 'High', text: 'HTML validates cleanly with proper landmark nesting and form label associations.' },
      { id: 'c3', priority: 'Standard', text: 'Modern CSS features include sensible fallbacks or @supports guards.' },
      { id: 'c4', priority: 'Standard', text: 'WebGL / Three.js viewports include graceful fallback states and context cleanup.' },
    ],
  },
  {
    id: 'content',
    title: '10. Content & Copywriting',
    items: [
      { id: 'co1', priority: 'High', text: 'Headlines communicate concrete user value rather than vague marketing slogans.' },
      { id: 'co2', priority: 'High', text: 'Paragraphs stay concise (2-4 lines) with scannable subheadings and lists.' },
      { id: 'co3', priority: 'Standard', text: 'Buttons use explicit action verbs ("Export Report", not "Click Here" or "Submit").' },
      { id: 'co4', priority: 'Standard', text: 'All imagery carries purposeful alt descriptions or alt="" when purely decorative.' },
    ],
  },
  {
    id: 'func',
    title: '11. Functionality & Interactive Integrity',
    items: [
      { id: 'f1', priority: 'Critical', text: 'Every link, button, tab, modal, and filter executes a verified working action.' },
      { id: 'f2', priority: 'High', text: 'Modals trap focus while open, close on Escape, and restore focus to trigger.' },
      { id: 'f3', priority: 'Standard', text: 'Theme and user tool preferences persist cleanly in localStorage.' },
      { id: 'f4', priority: 'Standard', text: 'Custom 404 page helps lost visitors return to primary destinations.' },
    ],
  },
  {
    id: 'launch',
    title: '12. Launch Readiness',
    items: [
      { id: 'la1', priority: 'Critical', text: 'Production build compiles cleanly and all relative asset paths resolve.' },
      { id: 'la2', priority: 'High', text: 'Favicon, social preview metadata, and print/share states look intentional.' },
      { id: 'la3', priority: 'Standard', text: 'README and architecture documentation accurately reflect the live implementation.' },
      { id: 'la4', priority: 'Standard', text: 'Post-launch analytics, error monitoring, and Core Web Vitals checks are scheduled.' },
    ],
  },
];
