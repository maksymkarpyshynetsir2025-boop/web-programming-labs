const urlParams = new URLSearchParams(window.location.search);
const itemId = urlParams.get('id');

async function loadInsectData() {
    if (!itemId) return;
    try {
        const response = await fetch(`${API_URL}/insects/${itemId}`); 
        if (response.ok) {
            const insect = await response.json();
            document.getElementById('editName').value = insect.name;
            document.getElementById('editSpeed').value = insect.speed;
            document.getElementById('editMass').value = insect.mass;
        } else {
            alert("Комаху не знайдено!");
        }
    } catch (error) {
        console.error("Помилка завантаження:", error);
    }
}

loadInsectData();

document.getElementById('editForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const name = document.getElementById('editName').value.trim();
    const speed = parseFloat(document.getElementById('editSpeed').value);
    const mass = parseFloat(document.getElementById('editMass').value);

    if (mass <= 0) {
        alert("Помилка: Маса не може бути нульовою чи від'ємною!");
        return;
    }

    const updatedInsect = { name, speed, mass };

    try {
        const response = await fetch(`${API_URL}/insects/${itemId}`, { 
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedInsect)
        });

        if (response.ok) {
            alert("Дані успішно оновлено!");
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 50);
        } else {
            alert("Помилка при оновленні!");
        }
    } catch (error) {
        console.error("Помилка:", error);
        alert("Не вдалося підключитися до сервера!");
    }
});