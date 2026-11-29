import styles from './accordion.module.css';

export function createAccordion(panels) {
  const accordion = document.createElement('div');
  accordion.className = styles.accordion;

  for (const panel of panels) {
    const { id, title, description, expanded } = panel;

    const section = document.createElement('section');
    section.className = styles.section;

    const button = document.createElement('button');
    button.className = styles.button;
    button.type = 'button';
    button.textContent = title;
    button.setAttribute('aria-expanded', String(expanded));

    const body = document.createElement('p');
    body.className = styles.body;
    body.textContent = description;
    body.id = `panel-${id}`;
    body.hidden = !expanded;
    button.setAttribute('aria-controls', body.id);

    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isExpanded));
      body.hidden = isExpanded;
    });

    section.appendChild(button);
    section.appendChild(body);

    accordion.appendChild(section);
  }

  return accordion;
}
