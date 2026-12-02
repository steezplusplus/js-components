import { createAccordion } from './components/accordion/accordion.js';
import { createTabs } from './components/tabs/tabs.js';

const accordionPanels = [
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

const accordionRoot = document.querySelector('#accordion-root');
if (accordionRoot) {
  accordionRoot.append(createAccordion(accordionPanels));
}

const tabsProps = [
  { label: 'Label 1', content: 'Content 1' },
  { label: 'Label 2', content: 'Content 2' },
];

createTabs('tabs-root', tabsProps, 0);
