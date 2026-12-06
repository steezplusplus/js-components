export function mountTabs(root, tabs = [], initActiveTabId = '') {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Root element for Tabs not found');
  }

  if (tabs.length === 0) {
    throw new Error('Tabs cannot be an empty array');
  }

  let activeTabId = tabs.find((tab) => tab.id === initActiveTabId)
    ? initActiveTabId
    : tabs[0].id;

  const tabList = document.createElement('div');
  const tabPanels = document.createElement('div');

  const updateActiveTab = (newActiveTabId) => {
    activeTabId = newActiveTabId;
    for (let i = 0; i < tabList.children.length; i++) {
      const isActive = tabs[i].id === activeTabId;
      tabList.children[i].setAttribute('aria-selected', String(isActive));
      tabPanels.children[i].hidden = !isActive;
    }
  };

  for (const tab of tabs) {
    const { id, label, content } = tab;

    const tabBtn = document.createElement('button');
    const tabPanel = document.createElement('div');

    const tabPanelId = `tab-panel-${id}`;

    tabBtn.textContent = label;
    tabBtn.setAttribute('type', 'button');
    tabBtn.setAttribute('aria-controls', tabPanelId);
    tabBtn.setAttribute('aria-selected', id === activeTabId);

    tabPanel.textContent = content;
    tabPanel.id = tabPanelId;
    tabPanel.hidden = id !== activeTabId;

    tabBtn.addEventListener('click', () => updateActiveTab(id));

    tabList.append(tabBtn);
    tabPanels.append(tabPanel);
  }

  root.append(tabList, tabPanels);
}
