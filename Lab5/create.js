const form = document.getElementById('createForm');

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const speed = parseFloat(document.getElementById('speed').value);
    const mass = parseFloat(document.getElementById('mass').value);

    if (speed < 0) {
        alert("Помилка: Швидкість не може бути від'ємною!");
        return;
    }

    if (mass <= 0) {
        alert("Помилка: Маса повинна бути більшою за 0!");
        return;
    }

    const newInsect = { name, speed, mass };

    try {
        const response = await fetch(`${API_URL}/insects`, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newInsect)
        });

        if (response.ok) {
            alert(`Успішно! Комаха "${name}" додана.`);
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 50);
        } else {
            alert("Помилка при збереженні!");
        }
    } catch (error) {
        console.error("Помилка:", error);
        alert("Не вдалося підключитися до сервера!");
    }
});