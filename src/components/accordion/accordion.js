import styles from './accordion.module.css';

export function createAccordion() {
  const section = document.createElement('section');
  section.className = styles.accordion;
  return section;
}
