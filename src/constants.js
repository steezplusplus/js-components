import { loremIpsum } from 'lorem-ipsum';

export const accordionProps = [
  {
    id: '0',
    title: 'What is an accordion?',
    content: loremIpsum({ count: 2, units: 'sentences' }),
    expanded: false,
  },
  {
    id: '1',
    title: 'When should I use one?',
    content: loremIpsum({ count: 2, units: 'sentences' }),
    expanded: false,
  },
];

export const tabsProps = [
  {
    id: '0',
    label: 'Label 1',
    content: loremIpsum({ count: 2, units: 'sentences' }),
  },
  {
    id: '1',
    label: 'Label 2',
    content: loremIpsum({ count: 2, units: 'sentences' }),
  },
];
