import { readStorage, writeStorage } from '../storage.js';

export function initTypographyLab() {
  const root = document.getElementById('typography-lab');
  if (!root) return;

  const sizeInput = root.querySelector('#lab-type-size');
  const leadingInput = root.querySelector('#lab-type-leading');
  const measureInput = root.querySelector('#lab-type-measure');
  const trackingInput = root.querySelector('#lab-type-tracking');
  const fontSelect = root.querySelector('#lab-type-font');
  const weightSelect = root.querySelector('#lab-type-weight');
  const resetBtn = root.querySelector('#lab-type-reset');

  const specimenHeading = root.querySelector('#lab-type-heading');
  const specimenBody = root.querySelector('#lab-type-body');
  const cssOutput = root.querySelector('#lab-type-css');

  const defaults = {
    size: 18,
    leading: 1.65,
    measure: 64,
    tracking: 0,
    font: 'sans',
    weight: '400',
  };

  const state = { ...defaults, ...readStorage('typo_lab', {}) };

  const apply = () => {
    const family =
      state.font === 'serif'
        ? 'var(--font-display)'
        : state.font === 'mono'
        ? 'var(--font-mono)'
        : 'var(--font-sans)';

    specimenBody.style.fontFamily = family;
    specimenBody.style.fontSize = `${state.size}px`;
    specimenBody.style.lineHeight = String(state.leading);
    specimenBody.style.maxWidth = `${state.measure}ch`;
    specimenBody.style.letterSpacing = `${state.tracking}em`;
    specimenBody.style.fontWeight = state.weight;

    if (specimenHeading) {
      specimenHeading.style.fontSize = `${Math.round(state.size * 1.9)}px`;
    }

    root.querySelector('#lab-type-size-val').textContent = `${state.size}px`;
    root.querySelector('#lab-type-leading-val').textContent = Number(state.leading).toFixed(2);
    root.querySelector('#lab-type-measure-val').textContent = `${state.measure}ch`;
    root.querySelector('#lab-type-tracking-val').textContent = `${state.tracking}em`;

    if (cssOutput) {
      cssOutput.textContent = `.editorial-prose {\n  font-family: ${state.font === 'serif' ? '"Fraunces", serif' : state.font === 'mono' ? '"JetBrains Mono", monospace' : '"Plus Jakarta Sans", sans-serif'};\n  font-size: ${state.size}px;\n  font-weight: ${state.weight};\n  line-height: ${Number(state.leading).toFixed(2)};\n  letter-spacing: ${state.tracking}em;\n  max-width: ${state.measure}ch;\n}`;
    }

    writeStorage('typo_lab', state);
  };

  sizeInput.value = state.size;
  leadingInput.value = state.leading;
  measureInput.value = state.measure;
  trackingInput.value = state.tracking;
  fontSelect.value = state.font;
  weightSelect.value = state.weight;

  sizeInput.addEventListener('input', () => { state.size = Number(sizeInput.value); apply(); });
  leadingInput.addEventListener('input', () => { state.leading = Number(leadingInput.value); apply(); });
  measureInput.addEventListener('input', () => { state.measure = Number(measureInput.value); apply(); });
  trackingInput.addEventListener('input', () => { state.tracking = Number(trackingInput.value); apply(); });
  fontSelect.addEventListener('change', () => { state.font = fontSelect.value; apply(); });
  weightSelect.addEventListener('change', () => { state.weight = weightSelect.value; apply(); });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      Object.assign(state, defaults);
      sizeInput.value = state.size;
      leadingInput.value = state.leading;
      measureInput.value = state.measure;
      trackingInput.value = state.tracking;
      fontSelect.value = state.font;
      weightSelect.value = state.weight;
      apply();
    });
  }

  apply();
}
