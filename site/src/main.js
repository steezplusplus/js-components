import '@styles/index.css';
import details from '@components/details/details.html?raw';
import accordion from '@components/accordion/accordion.html?raw';
import { mountTabs } from '@components/tabs/tabs';
import { mountTable } from '@components/table/table';
import { tabsProps, tableProps, tooltipProps } from './constants';
import { mountTooltip } from '@components/tooltip/tooltip';

document.querySelector('#accordion-root').innerHTML = accordion;
document.querySelector('#details-root').innerHTML = details;

const tabsRoot = document.querySelector('#tabs-root');
mountTabs(tabsRoot, tabsProps);

const tableRoot = document.querySelector('#table-root');
mountTable(tableRoot, tableProps);

const tooltipRoot = document.querySelector('#tooltip-root');
mountTooltip(tooltipRoot, tooltipProps);
