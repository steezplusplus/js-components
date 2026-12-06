import { mountAccordion } from './components/accordion/accordion';
import { mountTabs } from './components/tabs/tabs';
import { accordionProps, tabsProps } from './constants';

const accordionRoot = document.getElementById('accordion-root');
mountAccordion(accordionRoot, accordionProps);

const tabsRoot = document.getElementById('tabs-root');
mountTabs(tabsRoot, tabsProps, '0');
