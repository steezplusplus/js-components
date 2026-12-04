import { loremIpsum } from 'lorem-ipsum';

export const accordionProps = [
  {
    id: '0',
    title: 'What is an accordion?',
    description: loremIpsum({ count: 2, units: 'sentences' }),
    expanded: false,
  },
  {
    id: '1',
    title: 'When should I use one?',
    description: loremIpsum({ count: 2, units: 'sentences' }),
    expanded: false,
  },
];

export const tabsProps = [
  { label: 'Label 1', content: loremIpsum({ count: 2, units: 'sentences' }) },
  { label: 'Label 2', content: loremIpsum({ count: 2, units: 'sentences' }) },
];
