export function mountTable(root, rows = []) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Table root not found');
  }

  if (!Array.isArray(rows)) {
    throw new Error('Table rows must be an array');
  }

  if (rows.length === 0) {
    throw new Error('Table rows must not be empty');
  }

  // TODO: Footer w/ pagination
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');

  const tableHeaders = Object.keys(rows[0]);
  for (const header of tableHeaders) {
    const th = document.createElement('th');
    th.textContent = header;
    thead.append(th);
  }

  for (const row of rows) {
    const tr = document.createElement('tr');
    for (const val of Object.values(row)) {
      const td = document.createElement('td');
      td.textContent = val;
      tr.append(td);
    }

    tbody.append(tr);
  }

  table.append(thead, tbody);
  root.append(table);
}
