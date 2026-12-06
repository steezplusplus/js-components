// TODO: Missing keybaord controls, role tab and tablist missing, losing tabindex
export function mountTabList(root, tabs = [], initActiveTab = 0) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Tab list root must be an HTMLElement.');
  }

  const rootId = root.id;
  const tabBtns = [];
  const tabPanels = [];

  const updateActiveTab = (newActiveTabIndex) => {
    tabBtns.forEach((tabBtn, i) => {
      tabBtn.setAttribute('aria-selected', i === newActiveTabIndex);
    });
    tabPanels.forEach((tabPanel, i) => {
      tabPanel.hidden = i !== newActiveTabIndex;
    });
  };

  const render = () => {
    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];

      const tabBtn = document.createElement('button');
      tabBtn.textContent = tab.label;
      tabBtn.id = `${rootId}-tab-btn-${i}`;
      tabBtn.setAttribute('role', 'tab');
      tabBtn.setAttribute('aria-controls', `${rootId}-tab-panel-${i}`);
      tabBtn.addEventListener('click', () => updateActiveTab(i));
      tabBtns.push(tabBtn);

      const tabPanel = document.createElement('div');
      tabPanel.textContent = tab.content;
      tabPanel.id = `${rootId}-tab-panel-${i}`;
      tabPanel.setAttribute('role', 'tabpanel');
      tabPanels.push(tabPanel);
    }

    root.replaceChildren(...tabBtns, ...tabPanels);
    updateActiveTab(initActiveTab);
  };

  render();
}
