import { showToast } from '../toast.js';

export function initUxAndA11yLab() {
  const divTrap = document.getElementById('demo-div-trap');
  if (divTrap) {
    divTrap.addEventListener('click', () => {
      divTrap.textContent = 'Clicked with mouse only';
    });
  }

  // 1. Accessible Tabs
  document.querySelectorAll('[data-tabs]').forEach((tabGroup) => {
    const tabs = tabGroup.querySelectorAll('[role="tab"]');
    const panels = tabGroup.querySelectorAll('[role="tabpanel"]');

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        const target = tab.getAttribute('aria-controls');
        panels.forEach((p) => {
          p.hidden = p.id !== target;
        });
      });

      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
          tabs[nextIdx].focus();
          tabs[nextIdx].click();
        }
      });
    });
  });

  // 2. Accessible Accordions
  document.querySelectorAll('[data-accordion-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // 3. Accessible Modal with Focus Return & Escape
  const modal = document.getElementById('ff-demo-modal');
  const openModalBtn = document.getElementById('ff-open-demo-modal');
  const closeModalBtns = document.querySelectorAll('[data-close-demo-modal]');
  let modalReturnTarget = null;

  if (modal && openModalBtn) {
    const closeModal = () => {
      modal.hidden = true;
      if (modalReturnTarget) modalReturnTarget.focus();
    };

    openModalBtn.addEventListener('click', () => {
      modalReturnTarget = openModalBtn;
      modal.hidden = false;
      const firstBtn = modal.querySelector('button, input');
      if (firstBtn) firstBtn.focus();
    });

    closeModalBtns.forEach((b) => b.addEventListener('click', closeModal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  // 4. Toast Trigger Buttons (Component Lab)
  document.querySelectorAll('[data-trigger-toast]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(btn.getAttribute('data-trigger-toast') || 'Action completed cleanly.');
    });
  });

  // 5. Loading State Button Demo
  const loadingBtn = document.getElementById('demo-loading-btn');
  if (loadingBtn) {
    loadingBtn.addEventListener('click', () => {
      if (loadingBtn.disabled) return;
      const original = loadingBtn.textContent;
      loadingBtn.disabled = true;
      loadingBtn.textContent = 'Saving changes...';
      window.setTimeout(() => {
        loadingBtn.disabled = false;
        loadingBtn.textContent = original;
        showToast('Draft saved without blocking the page.');
      }, 1200);
    });
  }

  // 6. Accessible Inline Form Validation Demo (UX Page)
  const uxForm = document.getElementById('ux-validation-form');
  if (uxForm) {
    uxForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = uxForm.querySelector('#ux-email');
      const name = uxForm.querySelector('#ux-name');
      const emailErr = uxForm.querySelector('#ux-email-error');
      const nameErr = uxForm.querySelector('#ux-name-error');
      const status = uxForm.querySelector('#ux-form-status');

      let valid = true;
      if (name && !name.value.trim()) {
        name.setAttribute('aria-invalid', 'true');
        if (nameErr) nameErr.textContent = 'Please enter your full name so we can personalize the reply.';
        valid = false;
      } else if (name) {
        name.removeAttribute('aria-invalid');
        if (nameErr) nameErr.textContent = '';
      }

      const emailVal = email ? email.value.trim() : '';
      if (email && (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal))) {
        email.setAttribute('aria-invalid', 'true');
        if (emailErr) emailErr.textContent = 'Enter a valid email address (for example, alex@studio.org).';
        valid = false;
      } else if (email) {
        email.removeAttribute('aria-invalid');
        if (emailErr) emailErr.textContent = '';
      }

      if (status) {
        status.textContent = valid
          ? 'Validation passed: clear field labels, specific error recovery, and preserved user input.'
          : 'Fix the highlighted fields above; your entered data was preserved.';
        status.className = valid ? 'state-tag state-tag-good' : 'state-tag state-tag-poor';
      }
    });
  }

  // 7. Interactive Performance CLS / Aspect-Ratio Demo
  const clsToggle = document.getElementById('cls-reserve-toggle');
  const clsStage = document.getElementById('cls-demo-stage');
  const clsRunBtn = document.getElementById('cls-simulate-load');
  if (clsRunBtn && clsStage) {
    clsRunBtn.addEventListener('click', () => {
      const reserve = clsToggle ? clsToggle.checked : true;
      clsStage.replaceChildren();
      const box = document.createElement('div');
      box.style.background = 'var(--bg-subtle)';
      box.style.border = '1px solid var(--border-strong)';
      box.style.borderRadius = 'var(--radius-sm)';
      box.style.display = 'grid';
      box.style.placeItems = 'center';
      box.style.fontSize = '0.85rem';
      box.style.color = 'var(--text-muted)';
      if (reserve) {
        box.style.aspectRatio = '16 / 9';
        box.textContent = 'Reserved 16:9 space — Loading media...';
      } else {
        box.style.height = '24px';
        box.textContent = 'Unreserved height — Shifting soon...';
      }
      const caption = document.createElement('p');
      caption.className = 'field-hint';
      caption.style.marginTop = '0.75rem';
      caption.textContent = reserve
        ? 'Notice this paragraph stays completely stationary while the image loads above it (CLS = 0).'
        : 'Watch this paragraph jump downward once the image dimensions arrive (Layout Shift).';

      clsStage.append(box, caption);

      window.setTimeout(() => {
        if (!reserve) {
          box.style.height = '180px';
        }
        box.textContent = reserve
          ? 'Loaded cleanly inside pre-allocated 16:9 frame.'
          : 'Image loaded late and pushed content downward.';
      }, 650);
    });
  }

  // 8. Interactive Brand Identity Switcher (Branding Page)
  const brandLab = document.getElementById('brand-identity-lab');
  if (brandLab) {
    const preview = brandLab.querySelector('#brand-preview-card');
    const heading = brandLab.querySelector('#brand-preview-title');
    const copy = brandLab.querySelector('#brand-preview-copy');
    const cta = brandLab.querySelector('#brand-preview-cta');
    const btns = brandLab.querySelectorAll('[data-brand-preset]');

    const presets = {
      editorial: {
        bg: '#F8F6F1',
        fg: '#141413',
        accent: '#B4431E',
        font: 'var(--font-display)',
        radius: '4px',
        title: 'Monograph Quarterly',
        copy: 'Long-form architectural criticism printed on archival stock and typeset for quiet focus.',
        ctaText: 'Read Issue 14',
      },
      civic: {
        bg: '#FFFFFF',
        fg: '#0F172A',
        accent: '#1D4ED8',
        font: 'var(--font-sans)',
        radius: '6px',
        title: 'Municipal Transit Portal',
        copy: 'High-contrast public service schedules engineered for instant legibility across every screen.',
        ctaText: 'Check Route Status',
      },
      craft: {
        bg: '#16181C',
        fg: '#F2EFE9',
        accent: '#C8643C',
        font: 'var(--font-display)',
        radius: '12px',
        title: 'Atelier Chronometer',
        copy: 'Precision mechanical instruments photographed in low-key studio lighting with measured restraint.',
        ctaText: 'Explore Calibers',
      },
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-brand-preset');
        const p = presets[key];
        if (!p || !preview) return;
        btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        preview.style.backgroundColor = p.bg;
        preview.style.color = p.fg;
        preview.style.borderRadius = p.radius;
        if (heading) {
          heading.textContent = p.title;
          heading.style.fontFamily = p.font;
        }
        if (copy) copy.textContent = p.copy;
        if (cta) {
          cta.textContent = p.ctaText;
          cta.style.backgroundColor = p.accent;
          cta.style.borderRadius = p.radius;
        }
      });
    });
  }

  // 9. Magnetic Button (Advanced Design Page)
  const magBtn = document.getElementById('magnetic-demo-btn');
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (magBtn && !prefersReduced) {
    magBtn.addEventListener('pointermove', (e) => {
      const rect = magBtn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
      magBtn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    magBtn.addEventListener('pointerleave', () => {
      magBtn.style.transform = 'translate3d(0, 0, 0)';
    });
  }
}
