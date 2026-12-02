import { createAccordion } from './components/accordion/accordion.js';
import { createTabList } from './components/tab-list/tab-list.js';

const accordionProps = [
  {
    id: 'what',
    title: 'What is an accordion?',
    description:
      'A compact component that lets people reveal only the details they need, right when they need them.',
    expanded: false,
  },
  {
    id: 'when',
    title: 'When should I use one?',
    description:
      'Use an accordion for related, optional details. Keep important information visible and easy to find.',
    expanded: false,
  },
];

const tabsProps = [
  { label: 'Label 1', content: 'Content 1' },
  { label: 'Label 2', content: 'Content 2' },
];

// TODO: Update createAccordion' function params to accept a root as prop similar to createTabs()
const accordionRoot = document.querySelector('#accordion-root');
if (accordionRoot) {
  accordionRoot.append(createAccordion(accordionProps));
}

createTabList('tabs-root', tabsProps, 0);
