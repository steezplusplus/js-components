import { loremIpsum } from 'lorem-ipsum';

export const accordionProps = [
  {
    id: '0',
    title: 'Panel 1',
    content: loremIpsum({ count: 2, units: 'sentences' }),
  },
  {
    id: '1',
    title: 'Panel 2',
    content: loremIpsum({ count: 2, units: 'sentences' }),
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
