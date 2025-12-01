 const size = 10;
  const table = document.createElement('table');

  for (let i = 1; i <= size; i++) {
    const tr = document.createElement('tr');

    for (let j = 1; j <= size; j++) {
      const td = document.createElement('td');
      td.textContent = i * j;
      tr.appendChild(td);
    }

    table.appendChild(tr);
  }

  document.body.prepend(table);