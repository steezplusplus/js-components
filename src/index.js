import { mountAccordion } from './components/accordion/accordion';
import { mountTabs } from './components/tabs/tabs';
import { mountTable } from './components/table/table';
import {
  accordionProps,
  tabsProps,
  tableProps,
  tooltipProps,
} from './constants';
import { mountTooltip } from './components/tooltip/tooltip';
import { mountRating } from './components/rating/rating';

const accordionRoot = document.querySelector('#accordion-root');
mountAccordion(accordionRoot, accordionProps);

const tabsRoot = document.querySelector('#tabs-root');
mountTabs(tabsRoot, tabsProps);

const tableRoot = document.querySelector('#table-root');
mountTable(tableRoot, tableProps);

const tooltipRoot = document.querySelector('#tooltip-root');
mountTooltip(tooltipRoot, tooltipProps);

const ratingRoot = document.querySelector('#rating-root');
mountRating(ratingRoot, { initRating: 0, numStars: 5 });
