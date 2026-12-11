let insects = [];

const itemsContainer = document.getElementById('itemsContainer');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const totalSumContainer = document.getElementById('totalSumContainer');


function fetchInsects() {
    fetch(`${API_URL}/insects`) 
        .then(response => response.json())

        .then(data => {
            insects = data;
            updateView();
        })

        .catch(error => {
            console.error('Помилка завантаження:', error);
            itemsContainer.innerHTML = '<p style="color: red;">Не вдалося підключитися до сервера!</p>';
        });
}

async function deleteInsect(id) {
    if (!confirm("Ви впевнені, що хочете видалити цю комаху?")) return;
    try {
        await fetch(`${API_URL}/insects/${id}`, { 
            method: 'DELETE'
        });
        fetchInsects();
    } catch (error) {
        console.error('Помилка видалення:', error);
    }
}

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
            <td>
                <a href="edit.html?id=${item.id}">Редагувати</a> |
                <button onclick="deleteInsect('${item.id}')" style="background: #e74c3c; color: white; border: none; padding: 4px 8px; border-radius: 3px; cursor: pointer;">Видалити</button>
            </td>
        </tr>
    `).join('');

    html += '</table>';
    itemsContainer.insertAdjacentHTML('beforeend', html);

    const totalMass = data.reduce((sum, item) => sum + Number(item.mass), 0);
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

fetchInsects();