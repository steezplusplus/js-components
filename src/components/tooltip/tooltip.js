import './tooltip.css';

export function mountTooltip(root, description = '') {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Tooltip root not found');
  }

  if (typeof description !== 'string' || description.length === 0) {
    throw new Error('Description must be a non empty string');
  }

  root.dataset.component = 'tooltip';
  const tooltipAriaId = `tooltip-${crypto.randomUUID()}`;

  const toggleBtn = document.createElement('button');
  toggleBtn.setAttribute('popovertarget', tooltipAriaId);
  toggleBtn.setAttribute('popovertargetaction', 'toggle');
  toggleBtn.setAttribute('aria-label', 'Toggles tooltip display');
  toggleBtn.textContent = '?';

  const popover = document.createElement('div');
  popover.id = tooltipAriaId;
  popover.popover = 'auto';
  popover.textContent = description;

  root.append(toggleBtn, popover);
}
