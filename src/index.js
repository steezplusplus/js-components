import { createAccordion } from './components/accordion/accordion.js';
import { createTabList } from './components/tab-list/tab-list.js';
import { accordionProps, tabsProps } from './constants.js';

createAccordion('accordion-root', accordionProps);

createTabList('tabs-root', tabsProps, 0);
