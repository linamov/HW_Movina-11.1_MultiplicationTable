const generateBtn = document.getElementById('generateBtn');
const tableContainer = document.getElementById('tableContainer');

generateBtn.addEventListener('click', function() {
    tableContainer.innerHTML = '';

    const table = document.createElement('table');

    const headerRow = document.createElement('tr');
    const emptyCell = document.createElement('th');
    headerRow.appendChild(emptyCell);

    for (let i = 1; i <= 10; i++) {
        const th = document.createElement('th');
        th.textContent = i;
        headerRow.appendChild(th);
    }
    table.appendChild(headerRow);

    for (let i = 1; i <= 10; i++) {
        const row = document.createElement('tr');

        const rowHeader = document.createElement('th');
        rowHeader.textContent = i;
        row.appendChild(rowHeader);

        for (let j = 1; j <= 10; j++) {
            const cell = document.createElement('td');
            cell.textContent = i * j;

            cell.addEventListener('click', function() {
                alert('Cell clicked! Value: ' + cell.textContent);
            });

            row.appendChild(cell);
        }

        table.appendChild(row);
    }

    tableContainer.appendChild(table);
});
