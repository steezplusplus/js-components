import styles from './accordion.module.css';

export function createAccordion(panels) {
  const accordion = document.createElement('div');
  accordion.className = styles.accordion;

  for (const panel of panels) {
    const { id, title, description, expanded } = panel;

    const section = document.createElement('section');
    section.className = styles.section;
    section.id = `section-${id}`;

    const button = document.createElement('button');
    button.className = styles.button;
    button.textContent = title;
    button['aria-expanded'] = expanded;

    const body = document.createElement('p');
    body.className = styles.body;
    body.textContent = description;

    section.appendChild(button);
    section.appendChild(body);

    accordion.appendChild(section);
  }

  return accordion;
}
