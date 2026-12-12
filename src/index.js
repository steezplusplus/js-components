import { mountAccordion } from './components/accordion/accordion';
import { mountTabs } from './components/tabs/tabs';
import { mountTable } from './components/table/table';
import { accordionProps, tabsProps, tableProps } from './constants';

const accordionRoot = document.getElementById('accordion-root');
mountAccordion(accordionRoot, accordionProps);

const tabsRoot = document.getElementById('tabs-root');
mountTabs(tabsRoot, tabsProps);

const tableRoot = document.getElementById('table-root');
mountTable(tableRoot, tableProps);
