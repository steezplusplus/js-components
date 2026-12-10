import styles from './accordion.module.css';

// TODO: Rewrite styles using attribute selectors
// TODO: Add up/down arrow to each panel
export function mountAccordion(root, panels = []) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Accordion root not found.');
  }

  if (panels.length === 0) {
    throw new Error('Panels cannot be an empty array.');
  }

  root.className = styles.accordion;

  const panelItems = panels.map((panel) => {
    const { id, title, content } = panel;
    const panelSectionId = `panel-${id}`;
    const panelButtonId = `panel-btn-${id}`;

    const panelItem = document.createElement('div');
    panelItem.className = styles.item;

    const panelHeading = document.createElement('h3');
    panelHeading.className = styles.heading;

    const panelButton = document.createElement('button');
    panelButton.className = styles.button;
    panelButton.textContent = title;
    panelButton.id = panelButtonId;
    panelButton.type = 'button';
    panelButton.setAttribute('aria-expanded', 'false');
    panelButton.setAttribute('aria-controls', panelSectionId);

    const panelSection = document.createElement('div');
    panelSection.className = styles.body;
    panelSection.textContent = content;
    panelSection.id = panelSectionId;
    panelSection.hidden = true;
    panelSection.role = 'region';
    panelSection.setAttribute('aria-labelledby', panelButtonId);

    panelButton.addEventListener('click', () => {
      const isExpanded = panelButton.getAttribute('aria-expanded') === 'true';
      panelButton.setAttribute('aria-expanded', !isExpanded);
      panelSection.hidden = isExpanded;
    });

    panelHeading.append(panelButton);
    panelItem.append(panelHeading, panelSection);
    return panelItem;
  });

  root.append(...panelItems);
}
