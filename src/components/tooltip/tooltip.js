import './tooltip.css';

export function mountTooltip(root, description = '') {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Tooltip root not found');
  }

  if (typeof description !== 'string' || description.length === 0) {
    throw new Error('Description must be a non empty string');
  }

  root.dataset.component = 'tooltip';

  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = '?';
  toggleBtn.setAttribute('popovertarget', 'mypopover'); // TODO: This cannot be hardcoded
  toggleBtn.setAttribute('popovertargetaction', 'toggle'); // TODO: This could be defined by a param

  const popover = document.createElement('div');
  popover.id = 'mypopover'; // TODO: This cannot be hardcoded
  popover.popover = 'auto';
  popover.textContent = description;

  root.append(toggleBtn, popover);
}
