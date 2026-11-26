function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function relativeLuminance({ r, g, b }) {
  const toLinear = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function computeContrastRatio(fgHex, bgHex) {
  const l1 = relativeLuminance(hexToRgb(fgHex));
  const l2 = relativeLuminance(hexToRgb(bgHex));
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

export function initColorLab() {
  const root = document.getElementById('color-contrast-lab');
  if (!root) return;

  const fgInput = root.querySelector('#lab-fg-color');
  const bgInput = root.querySelector('#lab-bg-color');
  const swapBtn = root.querySelector('#lab-color-swap');
  const ratioEl = root.querySelector('#lab-contrast-ratio');
  const aaNormalEl = root.querySelector('#lab-wcag-aa-normal');
  const aaLargeEl = root.querySelector('#lab-wcag-aa-large');
  const aaaNormalEl = root.querySelector('#lab-wcag-aaa-normal');
  const previewCard = root.querySelector('#lab-contrast-preview');
  const fgHexLabel = root.querySelector('#lab-fg-hex');
  const bgHexLabel = root.querySelector('#lab-bg-hex');

  const setStatus = (el, pass, threshold) => {
    if (!el) return;
    el.textContent = pass ? `Pass (>= ${threshold})` : `Fail (< ${threshold})`;
    el.className = `state-tag ${pass ? 'state-tag-good' : 'state-tag-poor'}`;
  };

  const update = () => {
    const fg = fgInput.value;
    const bg = bgInput.value;
    const ratio = computeContrastRatio(fg, bg);

    if (fgHexLabel) fgHexLabel.textContent = fg.toUpperCase();
    if (bgHexLabel) bgHexLabel.textContent = bg.toUpperCase();
    if (ratioEl) ratioEl.textContent = `${ratio.toFixed(2)} : 1`;

    if (previewCard) {
      previewCard.style.color = fg;
      previewCard.style.backgroundColor = bg;
    }

    setStatus(aaNormalEl, ratio >= 4.5, '4.5:1');
    setStatus(aaLargeEl, ratio >= 3.0, '3.0:1');
    setStatus(aaaNormalEl, ratio >= 7.0, '7.0:1');
  };

  fgInput.addEventListener('input', update);
  bgInput.addEventListener('input', update);

  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const tmp = fgInput.value;
      fgInput.value = bgInput.value;
      bgInput.value = tmp;
      update();
    });
  }

  root.querySelectorAll('[data-color-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      fgInput.value = btn.getAttribute('data-fg');
      bgInput.value = btn.getAttribute('data-bg');
      update();
    });
  });

  update();
}
