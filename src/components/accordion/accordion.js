import styles from './accordion.module.css';

export function mountAccordion(root, panels = []) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Accordion root not found');
  }

  root.className = styles.accordion;

  const panelList = panels.map((panel) => {
    const { id, title, content, expanded } = panel;

    const panelItem = document.createElement('div');
    panelItem.className = styles.item;

    const panelHeading = document.createElement('h3');
    panelHeading.className = styles.heading;

    const panelButton = document.createElement('button');
    panelButton.className = styles.button;

    const panelSection = document.createElement('div');
    panelSection.className = styles.body;

    const panelSectionId = `panel-${id}`; // TODO: Not safe; collision ID

    panelButton.textContent = title;
    panelButton.setAttribute('type', 'button');
    panelButton.setAttribute('aria-expanded', expanded);
    panelButton.setAttribute('aria-controls', panelSectionId);

    panelSection.textContent = content;
    panelSection.hidden = !expanded;
    panelSection.id = panelSectionId;

    panelButton.addEventListener('click', () => {
      const isExpanded = panelButton.getAttribute('aria-expanded') === 'true';
      panelButton.setAttribute('aria-expanded', !isExpanded);
      panelSection.hidden = isExpanded;
    });

    panelHeading.append(panelButton);
    panelItem.append(panelHeading, panelSection);
    return panelItem;
  });

  root.append(...panelList);
}
