import { CHAPTERS, NAV_GROUPS, getAdjacentChapters, getChapterById } from '../data/curriculum.js';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

export function initShell() {
  const pageId = document.body.getAttribute('data-page-id') || 'home';
  const currentChapter = getChapterById(pageId);

  // 1. Reading Progress Bar
  const progressWrap = createEl('div', 'reading-progress');
  progressWrap.setAttribute('aria-hidden', 'true');
  const progressBar = createEl('div', 'reading-progress-bar');
  progressWrap.appendChild(progressBar);
  document.body.prepend(progressWrap);

  let cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  let scrollTicking = false;

  const refreshScrollBounds = () => {
    cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  };

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(refreshScrollBounds).observe(document.body);
  }
  window.addEventListener('resize', refreshScrollBounds, { passive: true });

  const renderProgress = () => {
    scrollTicking = false;
    const y = window.scrollY;
    const ratio = cachedMaxScroll > 0 ? Math.min(1, Math.max(0, y / cachedMaxScroll)) : 0;
    progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    const backBtn = document.getElementById('ff-back-to-top');
    if (backBtn) {
      backBtn.classList.toggle('is-visible', y > 420);
    }
  };

  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(renderProgress);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  renderProgress();

  // 2. Skip Link
  const skip = createEl('a', 'skip-link', 'Skip to main content');
  skip.href = '#main-content';
  document.body.prepend(skip);

  // 3. Global Header (3-Zone Top Bar Contract)
  const headerMount = document.getElementById('site-header-mount');
  if (headerMount) {
    const header = createEl('header', 'site-header');
    const inner = createEl('div', 'container site-header-inner');

    const brand = createEl('a', 'brand-wordmark', 'FORM / FUNCTION');
    brand.href = '/index.html';

    const nav = createEl('nav', 'primary-nav');
    nav.setAttribute('aria-label', 'Primary');

    const chaptersBtn = createEl('button', 'nav-trigger', 'Curriculum');
    chaptersBtn.type = 'button';
    chaptersBtn.setAttribute('aria-expanded', 'false');
    chaptersBtn.setAttribute('aria-controls', 'ff-mega-menu');

    const navLinks = [
      { label: 'Fundamentals', href: '/pages/fundamentals.html', id: 'fundamentals' },
      { label: 'Components', href: '/pages/component-library.html', id: 'component-library' },
      { label: 'Advanced 3D', href: '/pages/advanced-design.html', id: 'advanced-design' },
      { label: 'Audit Tool', href: '/pages/quality-checklist.html', id: 'quality-checklist' },
    ];

    nav.appendChild(chaptersBtn);
    for (const item of navLinks) {
      const a = createEl('a', 'nav-link', item.label);
      a.href = item.href;
      if (item.id === pageId) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    }

    const actions = createEl('div', 'header-actions');
    const searchBtn = createEl('button', 'btn btn-secondary btn-sm', 'Search (/)');
    searchBtn.type = 'button';
    searchBtn.setAttribute('data-open-search', 'true');

    const mobileBtn = createEl('button', 'mobile-menu-btn', 'Menu');
    mobileBtn.type = 'button';
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileBtn.setAttribute('aria-controls', 'ff-mobile-drawer');
    mobileBtn.setAttribute('aria-label', 'Open navigation menu');

    actions.append(searchBtn, mobileBtn);
    inner.append(brand, nav, actions);
    header.appendChild(inner);
    headerMount.replaceWith(header);

    // Mega Menu Drawer
    const megaMenu = createEl('div', 'mega-menu');
    megaMenu.id = 'ff-mega-menu';
    megaMenu.hidden = true;
    megaMenu.setAttribute('role', 'region');
    megaMenu.setAttribute('aria-label', 'All 20 Chapters');

    const megaContainer = createEl('div', 'container');
    const megaGrid = createEl('div', 'mega-grid');

    for (const group of NAV_GROUPS) {
      const col = createEl('div');
      col.appendChild(createEl('div', 'mega-group-title', group));
      const list = createEl('ul', 'mega-list');
      for (const ch of CHAPTERS.filter((c) => c.group === group)) {
        const li = createEl('li');
        const link = createEl('a', 'mega-item');
        link.href = ch.href;
        if (ch.id === pageId) link.setAttribute('aria-current', 'page');
        link.append(createEl('span', 'mega-num', ch.number), createEl('span', '', ch.shortTitle));
        li.appendChild(link);
        list.appendChild(li);
      }
      col.appendChild(list);
      megaGrid.appendChild(col);
    }
    megaContainer.appendChild(megaGrid);
    megaMenu.appendChild(megaContainer);
    header.after(megaMenu);

    // Mobile Navigation Drawer
    const mobileDrawer = createEl('div', 'mobile-drawer');
    mobileDrawer.id = 'ff-mobile-drawer';
    mobileDrawer.hidden = true;
    mobileDrawer.setAttribute('role', 'dialog');
    mobileDrawer.setAttribute('aria-modal', 'true');
    mobileDrawer.setAttribute('aria-label', 'Site navigation');

    const mobileWrap = createEl('div', 'stack-lg');
    const mobileThemeBtn = createEl('button', 'btn btn-secondary');
    mobileThemeBtn.type = 'button';
    mobileThemeBtn.setAttribute('data-theme-toggle', 'true');
    mobileThemeBtn.appendChild(createEl('span', '', 'Switch Theme'));
    const mobileThemeLabel = createEl('span', 'sr-only', 'Switch to Dark Mode');
    mobileThemeLabel.setAttribute('data-theme-label', 'true');
    mobileThemeBtn.appendChild(mobileThemeLabel);
    mobileWrap.appendChild(mobileThemeBtn);

    for (const group of NAV_GROUPS) {
      const sec = createEl('div');
      sec.appendChild(createEl('div', 'mega-group-title', group));
      const list = createEl('ul', 'mega-list');
      for (const ch of CHAPTERS.filter((c) => c.group === group)) {
        const li = createEl('li');
        const link = createEl('a', 'mega-item');
        link.href = ch.href;
        if (ch.id === pageId) link.setAttribute('aria-current', 'page');
        link.append(createEl('span', 'mega-num', ch.number), createEl('span', '', ch.title));
        li.appendChild(link);
        list.appendChild(li);
      }
      sec.appendChild(list);
      mobileWrap.appendChild(sec);
    }
    mobileDrawer.appendChild(mobileWrap);
    megaMenu.after(mobileDrawer);

    // Toggle handlers
    const closeMega = () => {
      megaMenu.hidden = true;
      chaptersBtn.setAttribute('aria-expanded', 'false');
    };
    const closeMobile = () => {
      mobileDrawer.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.textContent = 'Menu';
    };

    chaptersBtn.addEventListener('click', () => {
      const opening = megaMenu.hidden;
      closeMobile();
      megaMenu.hidden = !opening;
      chaptersBtn.setAttribute('aria-expanded', String(opening));
    });

    mobileBtn.addEventListener('click', () => {
      const opening = mobileDrawer.hidden;
      closeMega();
      mobileDrawer.hidden = !opening;
      mobileBtn.setAttribute('aria-expanded', String(opening));
      mobileBtn.textContent = opening ? 'Close' : 'Menu';
    });

    document.addEventListener('click', (e) => {
      if (!megaMenu.hidden && !megaMenu.contains(e.target) && !chaptersBtn.contains(e.target)) {
        closeMega();
      }
    });

    // 4. Page Utility Bar (Breadcrumbs + Theme Toggle)
    const utilityMount = document.getElementById('page-utility-mount');
    if (utilityMount) {
      const bar = createEl('div', 'page-utility-bar');
      const barInner = createEl('div', 'container page-utility-inner');

      const crumbs = createEl('nav', 'breadcrumbs');
      crumbs.setAttribute('aria-label', 'Breadcrumb');
      const homeLink = createEl('a', '', 'Home');
      homeLink.href = '/index.html';
      crumbs.appendChild(homeLink);
      if (pageId !== 'home' && pageId !== '404') {
        crumbs.appendChild(createEl('span', '', '/'));
        crumbs.appendChild(createEl('span', '', currentChapter.group));
        crumbs.appendChild(createEl('span', '', '/'));
        const cur = createEl('span', '', `${currentChapter.number}. ${currentChapter.shortTitle}`);
        cur.setAttribute('aria-current', 'page');
        cur.style.color = 'var(--text-primary)';
        cur.style.fontWeight = '600';
        crumbs.appendChild(cur);
      }

      const rightControls = createEl('div', 'cluster');
      const themeBtn = createEl('button', 'btn btn-ghost btn-sm');
      themeBtn.type = 'button';
      themeBtn.setAttribute('data-theme-toggle', 'true');
      const themeLabel = createEl('span', '', 'Switch to Dark Mode');
      themeLabel.setAttribute('data-theme-label', 'true');
      themeBtn.appendChild(themeLabel);
      rightControls.appendChild(themeBtn);

      barInner.append(crumbs, rightControls);
      bar.appendChild(barInner);
      utilityMount.replaceWith(bar);
    }
  }

  // 5. Command Search Modal
  const searchModal = createEl('div', 'search-modal');
  searchModal.id = 'ff-search-modal';
  searchModal.hidden = true;
  searchModal.setAttribute('role', 'dialog');
  searchModal.setAttribute('aria-modal', 'true');
  searchModal.setAttribute('aria-label', 'Search curriculum');

  const searchDialog = createEl('div', 'search-dialog');
  const searchHeader = createEl('div', 'search-header');
  const searchInput = createEl('input', 'search-input');
  searchInput.type = 'search';
  searchInput.placeholder = 'Search chapters, principles, CSS Grid, WCAG, Three.js...';
  searchInput.setAttribute('aria-label', 'Search chapters and principles');
  const closeSearchBtn = createEl('button', 'btn btn-ghost btn-sm', 'Esc');
  closeSearchBtn.type = 'button';
  searchHeader.append(searchInput, closeSearchBtn);

  const searchResults = createEl('div', 'search-results');
  searchDialog.append(searchHeader, searchResults);
  searchModal.appendChild(searchDialog);
  document.body.appendChild(searchModal);

  let lastTrigger = null;

  const renderSearchResults = (query) => {
    searchResults.replaceChildren();
    const q = query.trim().toLowerCase();
    const matches = CHAPTERS.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.includes(q))
    );

    if (matches.length === 0) {
      const empty = createEl('p', 'field-hint', 'No matching chapters found. Try "contrast", "grid", "wcag", or "three".');
      empty.style.padding = '1rem';
      searchResults.appendChild(empty);
      return;
    }

    for (const ch of matches.slice(0, 12)) {
      const item = createEl('a', 'search-result-item');
      item.href = ch.href;
      const left = createEl('div');
      const title = createEl('div', '', `${ch.number}. ${ch.title}`);
      title.style.fontWeight = '600';
      title.style.fontSize = '0.9rem';
      const sub = createEl('div', 'field-hint', ch.summary);
      left.append(title, sub);
      const group = createEl('span', 'mega-num', ch.group);
      item.append(left, group);
      searchResults.appendChild(item);
    }
  };

  const openSearch = (trigger) => {
    lastTrigger = trigger || document.activeElement;
    searchModal.hidden = false;
    renderSearchResults('');
    searchInput.value = '';
    searchInput.focus();
  };

  const closeSearch = () => {
    searchModal.hidden = true;
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-search]');
    if (trigger) openSearch(trigger);
    if (e.target === searchModal) closeSearch();
  });

  closeSearchBtn.addEventListener('click', closeSearch);
  searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));

  document.addEventListener('keydown', (e) => {
    if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      openSearch(document.activeElement);
    } else if (e.key === 'Escape') {
      if (!searchModal.hidden) closeSearch();
      const mega = document.getElementById('ff-mega-menu');
      if (mega && !mega.hidden) {
        mega.hidden = true;
        document.querySelector('.nav-trigger')?.setAttribute('aria-expanded', 'false');
      }
      const mob = document.getElementById('ff-mobile-drawer');
      if (mob && !mob.hidden) {
        mob.hidden = true;
        const mBtn = document.querySelector('.mobile-menu-btn');
        if (mBtn) {
          mBtn.setAttribute('aria-expanded', 'false');
          mBtn.textContent = 'Menu';
        }
      }
    }
  });

  // 6. Previous / Next Lesson Pager
  const pagerMount = document.getElementById('lesson-pager-mount');
  if (pagerMount && pageId !== 'home' && pageId !== '404') {
    const { prev, next } = getAdjacentChapters(pageId);
    const wrap = createEl('section', 'section-compact');
    const container = createEl('div', 'container');
    const pager = createEl('nav', 'lesson-pager');
    pager.setAttribute('aria-label', 'Chapter navigation');

    if (prev) {
      const a = createEl('a', 'pager-link');
      a.href = prev.href;
      a.append(
        createEl('span', 'field-hint', 'Previous Chapter'),
        createEl('span', 'h4', `${prev.number}. ${prev.title}`)
      );
      pager.appendChild(a);
    } else {
      pager.appendChild(createEl('div'));
    }

    if (next) {
      const a = createEl('a', 'pager-link pager-link-next');
      a.href = next.href;
      a.append(
        createEl('span', 'field-hint', 'Next Chapter'),
        createEl('span', 'h4', `${next.number}. ${next.title}`)
      );
      pager.appendChild(a);
    }

    container.appendChild(pager);
    wrap.appendChild(container);
    pagerMount.replaceWith(wrap);
  }

  // 7. Global Footer
  const footerMount = document.getElementById('site-footer-mount');
  if (footerMount) {
    const footer = createEl('footer', 'site-footer');
    const container = createEl('div', 'container');
    const grid = createEl('div', 'footer-grid');

    const brandCol = createEl('div', 'stack-sm');
    const brandTitle = createEl('div', 'brand-wordmark', 'FORM / FUNCTION');
    const brandDesc = createEl(
      'p',
      'field-hint',
      'Design meets usability. Built exclusively with semantic HTML5, modern CSS custom properties, vanilla ES modules, Three.js, and GSAP.'
    );
    brandDesc.style.maxWidth = '34ch';
    const footerThemeBtn = createEl('button', 'btn btn-secondary btn-sm');
    footerThemeBtn.type = 'button';
    footerThemeBtn.style.justifySelf = 'start';
    footerThemeBtn.style.marginTop = '0.5rem';
    footerThemeBtn.setAttribute('data-theme-toggle', 'true');
    const ftLabel = createEl('span', '', 'Switch to Dark Mode');
    ftLabel.setAttribute('data-theme-label', 'true');
    footerThemeBtn.appendChild(ftLabel);
    brandCol.append(brandTitle, brandDesc, footerThemeBtn);
    grid.appendChild(brandCol);

    const colGroups = [
      { title: 'Foundations', items: CHAPTERS.filter((c) => c.group === 'Foundations') },
      { title: 'Craft & Systems', items: CHAPTERS.filter((c) => c.group === 'Craft & Systems') },
      { title: 'Engineering & Audit', items: CHAPTERS.filter((c) => c.group === 'Engineering & Trust' || c.group === 'Practice & Audit') },
    ];

    for (const colData of colGroups) {
      const col = createEl('div');
      col.appendChild(createEl('div', 'footer-col-title', colData.title));
      const ul = createEl('ul', 'footer-links');
      for (const ch of colData.items) {
        const li = createEl('li');
        const a = createEl('a', '', `${ch.number}. ${ch.shortTitle}`);
        a.href = ch.href;
        li.appendChild(a);
        ul.appendChild(li);
      }
      col.appendChild(ul);
      grid.appendChild(col);
    }

    const bottom = createEl('div', 'footer-bottom');
    bottom.append(
      createEl('span', '', 'FORM / FUNCTION — Editorial Web Craft & Interactive Reference'),
      createEl('span', '', 'WCAG 2.2 AA Target · Zero Frameworks · Static Multi-Page Architecture')
    );

    container.append(grid, bottom);
    footer.appendChild(container);
    footerMount.replaceWith(footer);
  }

  // 8. Back-to-Top Control
  const backTop = createEl('button', 'back-to-top', 'Top ↑');
  backTop.id = 'ff-back-to-top';
  backTop.type = 'button';
  backTop.setAttribute('aria-label', 'Scroll back to top');
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(backTop);
}
