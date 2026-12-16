import './tooltip.css';

export function mountTooltip(root, description = '') {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Tooltip root not found');
  }

  if (typeof description !== 'string' || description.length === 0) {
    throw new Error('Description must be a non empty string');
  }

  root.dataset.component = 'tooltip';
  const tooltipId = `tooltip-${crypto.randomUUID()}`;

  const toggleBtn = document.createElement('button');
  toggleBtn.setAttribute('popovertarget', tooltipId);
  toggleBtn.setAttribute('popovertargetaction', 'toggle');
  toggleBtn.setAttribute('aria-label', 'Toggles tooltip display');
  toggleBtn.textContent = '?';

  const popover = document.createElement('div');
  popover.id = tooltipId;
  popover.popover = 'auto';
  popover.textContent = description;

  root.append(toggleBtn, popover);
}
