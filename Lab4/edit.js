const urlParams = new URLSearchParams(window.location.search);
const itemId = urlParams.get('id') || 1;

document.getElementById('editName').value = "Бабка";
document.getElementById('editSpeed').value = 15;
document.getElementById('editMass').value = 0.3;


document.getElementById('editName').value = "Джміль";
document.getElementById('editSpeed').value = 3;
document.getElementById('editMass').value = 0.8;

document.getElementById('editName').value = "Муха";
document.getElementById('editSpeed').value = 5;
document.getElementById('editMass').value = 0.1;

document.getElementById('editName').value = "Жук-олень";
document.getElementById('editSpeed').value = 1;
document.getElementById('editMass').value = 3.5;

document.getElementById('editForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const mass = parseFloat(document.getElementById('editMass').value);

    if (mass <= 0) {
        alert("Помилка: Маса не може бути нульовою чи від'ємною!");
        return;
    }

    alert("Дані успішно оновлено!");
    window.location.href = 'index.html';
});