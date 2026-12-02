export function createTabs(rootId = '', tabs = [], initActiveTab = 0) {
  const root = document.getElementById(rootId);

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
      tabBtn.setAttribute('aria-pressed', i === newActiveTab);
      tabBtn.addEventListener('click', () => updateActiveTab(i));
      newTabList.push(tabBtn);

      const tabBody = document.createElement('div');
      tabBody.textContent = tab.content;
      tabBody.id = `${rootId}-tab-body-${i}`;
      tabBody.hidden = i !== newActiveTab;
      newTabPanel.push(tabBody);
    }

    root.replaceChildren(...newTabList, ...newTabPanel);
  };

  for (let i = 0; i < tabs.length; i++) {
    const tab = tabs[i];

    const tabBtn = document.createElement('button');
    tabBtn.textContent = tab.label;
    tabBtn.id = `${rootId}-tab-btn-${i}`;
    tabBtn.setAttribute('aria-pressed', i === activeTab);
    tabBtn.addEventListener('click', () => updateActiveTab(i));
    tabList.push(tabBtn);

    const tabBody = document.createElement('div');
    tabBody.textContent = tab.content;
    tabBody.id = `${rootId}-tab-body-${i}`;
    tabBody.hidden = i !== activeTab;
    tabPanel.push(tabBody);
  }

  root.append(...tabList, ...tabPanel);
}
