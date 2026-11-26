import { showToast } from './toast.js';

/**
 * Enhances all [data-demo-widget] blocks on a page:
 * - View mode tabs: Preview | HTML | CSS | JS
 * - Good vs Poor practice toggle inside preview
 * - Copy active source code snippet with feedback
 */
export function initCodeInspectors() {
  document.querySelectorAll('[data-demo-widget]').forEach((widget) => {
    const viewBtns = widget.querySelectorAll('[data-demo-view]');
    const panes = widget.querySelectorAll('[data-demo-pane]');
    const qualityBtns = widget.querySelectorAll('[data-quality-mode]');
    const goodNode = widget.querySelector('[data-specimen="good"]');
    const poorNode = widget.querySelector('[data-specimen="poor"]');
    const noteNode = widget.querySelector('[data-specimen-note]');
    const copyBtn = widget.querySelector('[data-copy-code]');

    let activeView = 'preview';

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeView = btn.getAttribute('data-demo-view');
        viewBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
        panes.forEach((pane) => {
          const match = pane.getAttribute('data-demo-pane') === activeView;
          pane.hidden = !match;
        });
      });
    });

    qualityBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-quality-mode');
        qualityBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (goodNode && poorNode) {
          goodNode.hidden = mode !== 'good';
          poorNode.hidden = mode !== 'poor';
        }
        if (noteNode) {
          const msg = btn.getAttribute('data-note');
          if (msg) noteNode.textContent = msg;
        }
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const targetPane =
          widget.querySelector(`[data-demo-pane="${activeView}"] code`) ||
          widget.querySelector('[data-demo-pane="html"] code') ||
          widget.querySelector('[data-demo-pane="css"] code');
        if (!targetPane) return;
        try {
          await navigator.clipboard.writeText(targetPane.textContent || '');
          const original = copyBtn.textContent;
          copyBtn.textContent = 'Copied';
          showToast('Code copied to clipboard.');
          window.setTimeout(() => {
            copyBtn.textContent = original;
          }, 1600);
        } catch {
          showToast('Clipboard permission unavailable in this browser context.');
        }
      });
    }
  });
}
