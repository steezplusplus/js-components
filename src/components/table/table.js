import './table.css';

export function mountTable(root, rows = [], pageSize = 5) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Table root not found');
  }

  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('Table rows must be an non-empty array');
  }

  if (typeof pageSize !== 'number' || pageSize < 1 || pageSize > 100) {
    throw new Error('Table page size must be a number >= 1 and <= 100');
  }

  root.dataset.component = 'table';

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');
  const tfooter = document.createElement('tfoot');
  const caption = document.createElement('caption');
  const nextBtn = document.createElement('button');
  const prevBtn = document.createElement('button');
  const paginationDisplay = document.createElement('p');

  caption.textContent = 'Table Caption';

  const numPages = Math.ceil(rows.length / pageSize);
  let currentPage = 0;

  // TODO: The keys of the object are not meant to be display values
  const tableHeaders = Object.keys(rows[0]);
  const headerRow = document.createElement('tr');

  for (const header of tableHeaders) {
    const th = document.createElement('th');
    th.textContent = header;
    headerRow.append(th);
  }
  thead.append(headerRow);

  const renderTableBody = (newPage) => {
    if (newPage < 0 || newPage > numPages - 1) {
      return;
    }

    currentPage = newPage;
    tbody.replaceChildren(); // Instead of emptying and filling can I replace all at once? Also, Is that faster?

    const paginatedRows = rows.slice(
      currentPage * pageSize,
      (currentPage + 1) * pageSize,
    );

    for (const row of paginatedRows) {
      const tr = document.createElement('tr');
      for (const header of tableHeaders) {
        const td = document.createElement('td');
        td.textContent = row[header];
        tr.append(td);
      }
      tbody.append(tr);
    }

    prevBtn.setAttribute('aria-disabled', String(currentPage === 0));
    nextBtn.setAttribute('aria-disabled', String(currentPage === numPages - 1));
    paginationDisplay.textContent = `Displaying page ${currentPage + 1} of ${numPages}`;
  };

  prevBtn.textContent = '<';
  prevBtn.setAttribute('aria-label', 'Previous page');
  prevBtn.addEventListener('click', () => {
    renderTableBody(currentPage - 1);
  });

  nextBtn.textContent = '>';
  nextBtn.setAttribute('aria-label', 'Next page');
  nextBtn.addEventListener('click', () => {
    renderTableBody(currentPage + 1);
  });

  const footerRow = document.createElement('tr');
  const footerCell = document.createElement('td');
  const paginationControls = document.createElement('div');

  footerCell.colSpan = tableHeaders.length;

  paginationControls.append(prevBtn, paginationDisplay, nextBtn);
  footerCell.append(paginationControls);
  footerRow.append(footerCell);
  tfooter.append(footerRow);
  table.append(caption, thead, tbody, tfooter);
  root.append(table);

  renderTableBody(0);
}
