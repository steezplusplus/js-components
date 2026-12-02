export function createTabList(rootId = '', tabs = [], initActiveTab = 0) {
  const root = document.getElementById(rootId);
  root.setAttribute('role', 'tablist');
  root.setAttribute('aria-label', 'Tabs'); // TODO: Make this a parameter

  const tabList = [];
  const tabPanel = [];

  let activeTab = initActiveTab;

  const updateActiveTab = (newActiveTab) => {
    const newTabList = [];
    const newTabPanel = [];
    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];

      const tabBtn = document.createElement('button');
      tabBtn.textContent = tab.label;
      tabBtn.id = `${rootId}-tab-btn-${i}`;
      tabBtn.setAttribute('aria-selected', i === newActiveTab);
      tabBtn.setAttribute('role', 'tab');
      tabBtn.setAttribute('aria-controls', `${rootId}-tab-panel-${i}`);
      tabBtn.addEventListener('click', () => updateActiveTab(i));
      newTabList.push(tabBtn);

      const tabPanel = document.createElement('div');
      tabPanel.textContent = tab.content;
      tabPanel.id = `${rootId}-tab-panel-${i}`;
      tabPanel.setAttribute('role', 'tabpanel');
      tabPanel.hidden = i !== newActiveTab;
      newTabPanel.push(tabPanel);
    }

    root.replaceChildren(...newTabList, ...newTabPanel);
  };

  for (let i = 0; i < tabs.length; i++) {
    const tab = tabs[i];

    const tabBtn = document.createElement('button');
    tabBtn.textContent = tab.label;
    tabBtn.id = `${rootId}-tab-btn-${i}`;
    tabBtn.setAttribute('aria-selected', i === activeTab);
    tabBtn.setAttribute('role', 'tab');
    tabBtn.setAttribute('aria-controls', `${rootId}-tab-panel-${i}`);
    tabBtn.addEventListener('click', () => updateActiveTab(i));
    tabList.push(tabBtn);

    const tabPanel = document.createElement('div');
    tabPanel.textContent = tab.content;
    tabPanel.id = `${rootId}-tab-panel-${i}`;
    tabPanel.setAttribute('role', 'tabpanel');
    tabPanel.hidden = i !== activeTab;
    tabPanel.push(tabPanel);
  }

  root.append(...tabList, ...tabPanel);
}
