export function mountTable(root, rows = [], pageSize = 5) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Table root not found');
  }

  if (!Array.isArray(rows)) {
    throw new Error('Table rows must be an array');
  }

  if (rows.length === 0) {
    throw new Error('Table rows must not be empty');
  }

  if (typeof pageSize !== 'number') {
    throw new Error('Table page size must be a number');
  }

  if (pageSize < 1) {
    throw new Error('Table page size must be >= 1');
  }

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');
  const tfooter = document.createElement('tfoot');
  const nextBtn = document.createElement('button');
  const prevBtn = document.createElement('button');

  const lastPage = Math.ceil(rows.length / pageSize) - 1;
  let currentPage = 0;

  const tableHeaders = Object.keys(rows[0]);
  for (const header of tableHeaders) {
    const th = document.createElement('th');
    th.textContent = header;
    thead.append(th);
  }

  const renderTableBody = (newPage) => {
    currentPage = Math.max(0, Math.min(newPage, lastPage));

    tbody.replaceChildren();

    const paginatedRows = rows.slice(
      currentPage * pageSize,
      (currentPage + 1) * pageSize,
    );
    for (const row of paginatedRows) {
      const tr = document.createElement('tr');
      for (const val of Object.values(row)) {
        const td = document.createElement('td');
        td.textContent = val;
        tr.append(td);
      }

      tbody.append(tr);
    }

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === lastPage;
  };

  prevBtn.textContent = '<';
  prevBtn.addEventListener('click', () => {
    renderTableBody(currentPage - 1);
  });

  nextBtn.textContent = '>';
  nextBtn.addEventListener('click', () => {
    renderTableBody(currentPage + 1);
  });

  tfooter.append(prevBtn, nextBtn);
  table.append(thead, tbody, tfooter);
  root.append(table);

  renderTableBody(0);
}
