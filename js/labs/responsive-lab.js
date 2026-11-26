export function initResponsiveLab() {
  const root = document.getElementById('responsive-lab');
  if (!root) return;

  const frame = root.querySelector('#resp-viewport-frame');
  const readout = root.querySelector('#resp-width-readout');
  const btns = root.querySelectorAll('[data-viewport-width]');

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const width = btn.getAttribute('data-viewport-width');
      const label = btn.getAttribute('data-viewport-label');
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (frame) frame.style.width = width === '100%' ? '100%' : `${width}px`;
      if (readout) readout.textContent = label || width;
    });
  });

  // Layout Grid Lab (on layout-composition page)
  const gridLab = document.getElementById('grid-composition-lab');
  if (gridLab) {
    const stage = gridLab.querySelector('#grid-lab-stage');
    const colsSelect = gridLab.querySelector('#grid-lab-cols');
    const gapInput = gridLab.querySelector('#grid-lab-gap');
    const gapVal = gridLab.querySelector('#grid-lab-gap-val');

    const updateGrid = () => {
      if (!stage) return;
      const cols = colsSelect ? colsSelect.value : '3';
      const gap = gapInput ? gapInput.value : '20';
      if (cols === 'asymmetric') {
        stage.style.gridTemplateColumns = 'minmax(0, 1.6fr) minmax(0, 1fr)';
      } else {
        stage.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
      }
      stage.style.gap = `${gap}px`;
      if (gapVal) gapVal.textContent = `${gap}px`;
    };

    if (colsSelect) colsSelect.addEventListener('change', updateGrid);
    if (gapInput) gapInput.addEventListener('input', updateGrid);
    updateGrid();
  }
}
