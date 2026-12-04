// TODO: Keyboard controls
export function createTabList(rootId = '', tabs = [], initActiveTab = 0) {
  const root = document.getElementById(rootId);
  if (!root) {
    throw new Error(`TabList element with id "${rootId}" was not found.`);
  }

  root.setAttribute('role', 'tablist'); // TODO Wrong place
  root.setAttribute('aria-label', 'Tabs'); // TODO: Make this a parameter

  const tabBtns = [];
  const tabPanels = [];

  const updateActiveTab = (newActiveTab) => {
    const newTabBtns = [];
    const newTabPanels = [];

    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];

      const tabBtn = document.createElement('button');
      tabBtn.textContent = tab.label;
      tabBtn.id = `${rootId}-tab-btn-${i}`;
      tabBtn.setAttribute('aria-selected', i === newActiveTab);
      tabBtn.setAttribute('role', 'tab');
      tabBtn.setAttribute('aria-controls', `${rootId}-tab-panel-${i}`);
      tabBtn.addEventListener('click', () => updateActiveTab(i));
      newTabBtns.push(tabBtn);

      // TODO: Needs aria-labelledby
      const tabPanel = document.createElement('div');
      tabPanel.textContent = tab.content;
      tabPanel.id = `${rootId}-tab-panel-${i}`;
      tabPanel.setAttribute('role', 'tabpanel');
      tabPanel.hidden = i !== newActiveTab;
      newTabPanels.push(tabPanel);
    }

    // TODO: replaceChildren makes the user lose focus, programmatically re add it
    root.replaceChildren(...newTabBtns, ...newTabPanels);
  };

  for (let i = 0; i < tabs.length; i++) {
    const tab = tabs[i];

    const tabBtn = document.createElement('button');
    tabBtn.textContent = tab.label;
    tabBtn.id = `${rootId}-tab-btn-${i}`;
    tabBtn.setAttribute('aria-selected', i === initActiveTab);
    tabBtn.setAttribute('role', 'tab');
    tabBtn.setAttribute('aria-controls', `${rootId}-tab-panel-${i}`);
    tabBtn.addEventListener('click', () => updateActiveTab(i));
    tabBtns.push(tabBtn);

    const tabPanel = document.createElement('div');
    tabPanel.textContent = tab.content;
    tabPanel.id = `${rootId}-tab-panel-${i}`;
    tabPanel.setAttribute('role', 'tabpanel');
    tabPanel.hidden = i !== initActiveTab;
    tabPanels.push(tabPanel);
  }

  root.append(...tabBtns, ...tabPanels);
}
