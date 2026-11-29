import { createAccordion } from './components/accordion/accordion.js';

const accordionPanels = [
    { id: 0, title: 'Example Title 1', description: 'Example description 1', expanded: false },
    { id: 1, title: 'Example Title 2', description: 'Example description 2', expanded: false },
    { id: 2, title: 'Example Title 3', description: 'Example description 3', expanded: false },
]
const accordionRoot = document.querySelector('#accordion-root');
accordionRoot.append(createAccordion(accordionPanels));
