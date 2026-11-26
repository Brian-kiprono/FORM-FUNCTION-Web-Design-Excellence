import { initTheme } from './theme.js';
import { initShell } from './shell.js';
import { initCodeInspectors } from './code-inspector.js';
import { initAnimations } from './animations.js';
import { initHeroThreeScene } from './three-hero.js';
import { initSpatialLab } from './three-spatial-lab.js';
import { initTypographyLab } from './labs/typography-lab.js';
import { initColorLab } from './labs/color-lab.js';
import { initSpacingLab } from './labs/spacing-lab.js';
import { initResponsiveLab } from './labs/responsive-lab.js';
import { initAnimationLab } from './labs/animation-lab.js';
import { initUxAndA11yLab } from './labs/ux-a11y-lab.js';
import { initChecklistApp } from './labs/checklist-app.js';

document.addEventListener('DOMContentLoaded', () => {
  initShell();
  initTheme();
  initCodeInspectors();
  initHeroThreeScene();
  initSpatialLab();
  initTypographyLab();
  initColorLab();
  initSpacingLab();
  initResponsiveLab();
  initAnimationLab();
  initUxAndA11yLab();
  initChecklistApp();
  initAnimations();
});
