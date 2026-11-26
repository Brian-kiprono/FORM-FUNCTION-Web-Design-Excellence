export function initSpacingLab() {
  const root = document.getElementById('spacing-lab');
  if (!root) return;

  const padInput = root.querySelector('#lab-space-pad');
  const gapInput = root.querySelector('#lab-space-gap');
  const radiusInput = root.querySelector('#lab-space-radius');
  const stage = root.querySelector('#lab-space-stage');
  const innerCard = root.querySelector('#lab-space-inner');
  const formulaEl = root.querySelector('#lab-space-formula');

  const apply = () => {
    const pad = Number(padInput.value);
    const gap = Number(gapInput.value);
    const outerR = Number(radiusInput.value);
    const innerR = Math.max(0, outerR - Math.round(pad * 0.4));

    if (stage) {
      stage.style.padding = `${pad}px`;
      stage.style.gap = `${gap}px`;
      stage.style.borderRadius = `${outerR}px`;
    }
    if (innerCard) {
      innerCard.style.borderRadius = `${innerR}px`;
    }

    root.querySelector('#lab-space-pad-val').textContent = `${pad}px`;
    root.querySelector('#lab-space-gap-val').textContent = `${gap}px`;
    root.querySelector('#lab-space-radius-val').textContent = `${outerR}px`;
    if (formulaEl) {
      formulaEl.textContent = `Outer radius (${outerR}px) - Padding offset = Inner radius (${innerR}px) · Outer padding >= child gap (${pad >= gap ? 'Balanced' : 'Increase outer padding'})`;
    }
  };

  padInput.addEventListener('input', apply);
  gapInput.addEventListener('input', apply);
  radiusInput.addEventListener('input', apply);
  apply();
}
