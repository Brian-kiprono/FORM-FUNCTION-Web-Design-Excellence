export function initAnimationLab() {
  const root = document.getElementById('animation-lab');
  if (!root) return;

  const track = root.querySelector('#motion-track');
  const puckOut = root.querySelector('#motion-puck-out');
  const puckLinear = root.querySelector('#motion-puck-linear');
  const durationInput = root.querySelector('#motion-duration');
  const durationVal = root.querySelector('#motion-duration-val');
  const reducedCheck = root.querySelector('#motion-reduced-toggle');
  const playBtn = root.querySelector('#motion-play-btn');
  const resetBtn = root.querySelector('#motion-reset-btn');

  let moved = false;

  const runMotion = () => {
    if (!track || !puckOut || !puckLinear) return;
    const distance = Math.max(40, track.clientWidth - 72);
    const ms = reducedCheck && reducedCheck.checked ? 0 : Number(durationInput ? durationInput.value : 420);

    moved = !moved;
    const x = moved ? distance : 0;

    puckOut.style.transition = `transform ${ms}ms cubic-bezier(0.16, 1, 0.3, 1)`;
    puckLinear.style.transition = `transform ${ms}ms linear`;
    puckOut.style.transform = `translateX(${x}px)`;
    puckLinear.style.transform = `translateX(${x}px)`;
  };

  if (durationInput && durationVal) {
    durationInput.addEventListener('input', () => {
      durationVal.textContent = `${durationInput.value}ms`;
    });
  }

  if (playBtn) playBtn.addEventListener('click', runMotion);
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      moved = true;
      runMotion();
    });
  }
}
