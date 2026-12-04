import { createAccordion } from './components/accordion/accordion.js';
import { createTabList } from './components/tab-list/tab-list.js';
import { accordionProps, tabsProps } from './constants.js';

// TODO: Update createAccordion' function params to accept a root as prop similar to createTabs()
const accordionRoot = document.querySelector('#accordion-root');
if (accordionRoot) {
  accordionRoot.append(createAccordion(accordionProps));
}

createTabList('tabs-root', tabsProps, 0);
