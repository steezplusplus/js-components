import './tabs.module.css';

// TODO: Keyboard controls
export function mountTabs(root, tabs = [], initActiveTabId = '') {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Root element for Tabs not found');
  }

  if (!Array.isArray(tabs)) {
    throw new Error('Tabs must be an array');
  }

  if (tabs.length === 0) {
    throw new Error('Tabs cannot be an empty array');
  }

  root.dataset.component = 'tabs';

  // Active tab defaults to the 0'th tab if not provided
  let activeTabId = tabs.find((tab) => tab.id === initActiveTabId)
    ? initActiveTabId
    : tabs[0].id;

  const tabList = document.createElement('div');
  tabList.setAttribute('role', 'tablist');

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
    tabBtn.setAttribute('role', 'tab');

    const tabPanel = document.createElement('div');
    tabPanel.setAttribute('role', 'tabpanel');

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
