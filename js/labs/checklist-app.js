import { CHECKLIST_CATEGORIES } from '../../data/checklist.js';
import { readStorage, writeStorage } from '../storage.js';
import { showToast } from '../toast.js';

export function initChecklistApp() {
  const root = document.getElementById('quality-checklist-app');
  if (!root) return;

  const listMount = root.querySelector('#checklist-categories-mount');
  const projectInput = root.querySelector('#checklist-project-name');
  const filterBtns = root.querySelectorAll('[data-priority-filter]');
  const scoreReadout = root.querySelector('#checklist-score-pct');
  const countReadout = root.querySelector('#checklist-score-count');
  const criticalReadout = root.querySelector('#checklist-critical-count');
  const progressBar = root.querySelector('#checklist-progress-bar');
  const exportBtn = root.querySelector('#checklist-export-btn');
  const resetBtn = root.querySelector('#checklist-reset-btn');

  const rawState = readStorage('audit_checklist', null);
  const validChecked = Object.create(null);
  if (rawState && typeof rawState.checked === 'object' && rawState.checked !== null) {
    for (const [k, v] of Object.entries(rawState.checked)) {
      if (typeof v === 'boolean') validChecked[k] = v;
    }
  }
  let state = {
    project:
      rawState && typeof rawState.project === 'string'
        ? rawState.project.slice(0, 120)
        : 'Untitled Website Audit',
    checked: validChecked,
  };
  let activePriority = 'All';

  if (projectInput) {
    projectInput.maxLength = 120;
    projectInput.value = state.project;
    projectInput.addEventListener('input', () => {
      state.project = projectInput.value.slice(0, 120);
      writeStorage('audit_checklist', state);
    });
  }

  const updateMetrics = () => {
    const allItems = CHECKLIST_CATEGORIES.flatMap((c) => c.items);
    const total = allItems.length;
    const done = allItems.filter((i) => state.checked[i.id]).length;
    const criticalItems = allItems.filter((i) => i.priority === 'Critical');
    const criticalDone = criticalItems.filter((i) => state.checked[i.id]).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    if (scoreReadout) scoreReadout.textContent = `${pct}%`;
    if (countReadout) countReadout.textContent = `${done} of ${total} checks passed`;
    if (criticalReadout) criticalReadout.textContent = `${criticalDone} / ${criticalItems.length} critical`;
    if (progressBar) progressBar.style.width = `${pct}%`;
  };

  const render = () => {
    if (!listMount) return;
    listMount.replaceChildren();

    for (const cat of CHECKLIST_CATEGORIES) {
      const visibleItems = cat.items.filter(
        (i) => activePriority === 'All' || i.priority === activePriority
      );
      if (visibleItems.length === 0) continue;

      const catDone = cat.items.filter((i) => state.checked[i.id]).length;
      const card = document.createElement('section');
      card.className = 'card stack-sm';

      const head = document.createElement('div');
      head.style.display = 'flex';
      head.style.justifyContent = 'space-between';
      head.style.alignItems = 'baseline';
      head.style.gap = '1rem';

      const title = document.createElement('h3');
      title.className = 'h4';
      title.textContent = cat.title;

      const ratio = document.createElement('span');
      ratio.className = 'mono field-hint';
      ratio.textContent = `${catDone}/${cat.items.length}`;

      head.append(title, ratio);
      card.appendChild(head);

      const list = document.createElement('div');
      for (const item of visibleItems) {
        const label = document.createElement('label');
        label.className = 'checklist-item';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = Boolean(state.checked[item.id]);
        cb.addEventListener('change', () => {
          state.checked[item.id] = cb.checked;
          writeStorage('audit_checklist', state);
          updateMetrics();
          const newCatDone = cat.items.filter((i) => state.checked[i.id]).length;
          ratio.textContent = `${newCatDone}/${cat.items.length}`;
        });

        const body = document.createElement('div');
        body.style.display = 'grid';
        body.style.gap = '0.2rem';

        const text = document.createElement('span');
        text.textContent = item.text;
        text.style.fontSize = '0.9375rem';

        const meta = document.createElement('span');
        meta.className = 'field-hint';
        meta.textContent = `Priority: ${item.priority}`;

        body.append(text, meta);
        label.append(cb, body);
        list.appendChild(label);
      }

      card.appendChild(list);
      listMount.appendChild(card);
    }

    updateMetrics();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activePriority = btn.getAttribute('data-priority-filter') || 'All';
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      render();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.checked = {};
      writeStorage('audit_checklist', state);
      render();
      showToast('Audit checklist cleared.');
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const lines = [
        `# Website Quality Audit: ${state.project || 'Untitled Project'}`,
        `Date: ${new Date().toISOString().slice(0, 10)}`,
        '',
      ];
      for (const cat of CHECKLIST_CATEGORIES) {
        lines.push(`## ${cat.title}`);
        for (const item of cat.items) {
          const mark = state.checked[item.id] ? 'x' : ' ';
          lines.push(`- [${mark}] (${item.priority}) ${item.text}`);
        }
        lines.push('');
      }
      const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'website-quality-audit.md';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Markdown audit report downloaded.');
    });
  }

  render();
}
