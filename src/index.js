import { createAccordion } from './components/accordion/accordion.js';
import { TabList } from './components/tab-list/tab-list.js';
import { accordionProps, tabsProps } from './constants.js';

createAccordion('accordion-root', accordionProps);

TabList('tabs-root', tabsProps, 0);
