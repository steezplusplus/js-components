import { mountAccordion } from './components/accordion/accordion.js';
import { mountTabList } from './components/tab-list/tab-list.js';
import { accordionProps, tabsProps } from './constants.js';

const accordionRoot = document.getElementById('accordion-root');
mountAccordion(accordionRoot, accordionProps);

const tabListRoot = document.getElementById('tabs-root');
mountTabList(tabListRoot, tabsProps, 0);
