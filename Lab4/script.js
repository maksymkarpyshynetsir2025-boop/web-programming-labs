let insects = [
    { id: 1, name: "Бабка", speed: 15, mass: 0.3 },
    { id: 2, name: "Джміль", speed: 3, mass: 0.8 },
    { id: 3, name: "Муха", speed: 5, mass: 0.1 },
    { id: 4, name: "Жук-олень", speed: 1, mass: 3.5 }
];

const itemsContainer = document.getElementById('itemsContainer');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const totalSumContainer = document.getElementById('totalSumContainer');

function render(data) {
    itemsContainer.innerHTML = '';

    if (data.length === 0) {
        itemsContainer.innerHTML = '<p>Нічого не знайдено</p>';
        totalSumContainer.innerText = 'Загальна маса комах: 0 г';
        return;
    }

    let html = '<table><tr><th>Назва</th><th>Швидкість (м/с)</th><th>Маса (г)</th><th>Дії</th></tr>';
    
    html += data.map(item => `
        <tr>
            <td>${item.name}</td>
            <td>${item.speed}</td>
            <td>${item.mass}</td>
            <td><a href="edit.html?id=${item.id}">Редагувати</a></td>
        </tr>
    `).join('');
    
    html += '</table>';
    itemsContainer.insertAdjacentHTML('beforeend', html);

    const totalMass = data.reduce((sum, item) => sum + item.mass, 0);
    totalSumContainer.innerText = `Загальна маса комах: ${totalMass.toFixed(2)} г`;
}

function updateView() {
    let result = [...insects];

    const query = searchInput.value.toLowerCase().trim();
    if (query) {
        result = result.filter(item => item.name.toLowerCase().includes(query));
    }

    const sortVal = sortSelect.value;
    if (sortVal === 'speed-desc') {
        result.sort((a, b) => b.speed - a.speed);
    } else if (sortVal === 'mass-asc') {
        result.sort((a, b) => a.mass - b.mass);
    } else if (sortVal === 'name') {
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    render(result);
}

searchInput.addEventListener('input', updateView);
sortSelect.addEventListener('change', updateView);

render(insects);