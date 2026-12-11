const form = document.getElementById('createForm');

form.addEventListener('submit', function(event) {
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

    alert(`Успішно! Комаха "${name}" додана.`);
    window.location.href = 'index.html';
});