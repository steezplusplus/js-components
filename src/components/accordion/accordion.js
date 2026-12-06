import styles from './accordion.module.css';

export function mountAccordion(root, panels = []) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Accordion root must be an HTMLElement.');
  }

  const accordion = document.createElement('div');
  accordion.className = styles.accordion;

  for (const panel of panels) {
    const { id, title, description, expanded } = panel;

    const item = document.createElement('div');
    item.className = styles.item;

    const heading = document.createElement('h3');
    heading.className = styles.heading;

    const button = document.createElement('button');
    button.className = styles.button;
    button.type = 'button';
    button.textContent = title;
    button.setAttribute('aria-expanded', expanded);
    button.setAttribute('aria-controls', id);

    const body = document.createElement('div');
    body.className = styles.body;
    body.textContent = description; // TODO What if this was an html element instead of just a string?
    body.id = id;
    body.hidden = !expanded;

    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', !isExpanded);
      body.hidden = isExpanded;
    });

    heading.appendChild(button);
    item.appendChild(heading);
    item.appendChild(body);
    accordion.appendChild(item);
  }

  root.append(accordion);
}
