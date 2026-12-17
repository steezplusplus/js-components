import './accordion.css';

// TODO: Keyboard controls
export function mountAccordion(root, panels = []) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Accordion root not found.');
  }

  if (!Array.isArray(panels) || panels.length === 0) {
    throw new Error('Panels cannot be an empty array.');
  }

  root.dataset.component = 'accordion';

  const panelItems = panels.map((panel) => {
    const { title, content } = panel;
    const panelSectionAriaId = `panel-${crypto.randomUUID()}`;
    const panelButtonAriaId = `panel-btn-${crypto.randomUUID()}`;

    const panelItem = document.createElement('div');

    const panelHeading = document.createElement('h3');

    const panelButton = document.createElement('button');
    panelButton.textContent = title;
    panelButton.id = panelButtonAriaId;
    panelButton.type = 'button';
    panelButton.setAttribute('aria-expanded', 'false');
    panelButton.setAttribute('aria-controls', panelSectionAriaId);

    const panelIcon = document.createElement('span');
    panelIcon.dataset.icon = 'plus-sign';
    panelIcon.setAttribute('aria-hidden', 'true');

    const panelSection = document.createElement('div');
    panelSection.textContent = content;
    panelSection.id = panelSectionAriaId;
    panelSection.hidden = true;
    panelSection.role = 'region';
    panelSection.setAttribute('aria-labelledby', panelButtonAriaId);

    panelButton.addEventListener('click', () => {
      const isExpanded = panelButton.getAttribute('aria-expanded') === 'true';
      panelButton.setAttribute('aria-expanded', !isExpanded);
      panelSection.hidden = isExpanded;
      panelIcon.dataset.icon = isExpanded ? 'plus-sign' : 'minus-sign';
    });

    panelButton.append(panelIcon);
    panelHeading.append(panelButton);
    panelItem.append(panelHeading, panelSection);
    return panelItem;
  });

  root.append(...panelItems);
}
