import '@styles/index.css';
import details from '@components/details/details.html?raw';
import accordion from '@components/accordion/accordion.html?raw';
import tabs from '@components/tabs/tabs.html?raw';
import { mountTable } from '@components/table/table';
import { tableProps, tooltipProps } from './constants';
import { mountTooltip } from '@components/tooltip/tooltip';

document.querySelector('#accordion-root').innerHTML = accordion;
document.querySelector('#details-root').innerHTML = details;
document.querySelector('#tabs-root').innerHTML = tabs;

const tableRoot = document.querySelector('#table-root');
mountTable(tableRoot, tableProps);

const tooltipRoot = document.querySelector('#tooltip-root');
mountTooltip(tooltipRoot, tooltipProps);
