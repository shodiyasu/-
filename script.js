document.getElementById('ad-form').addEventListener('submit', function(e) {
    // 1. Отменяем перезагрузку страницы
    e.preventDefault();

    // 2. Получаем значения из полей ввода
    const title = document.getElementById('title').value;
    const text = document.getElementById('text').value;
    const price = document.getElementById('price').value;
    const contact = document.getElementById('contact').value;

    // 3. Создаем HTML-структуру для нового объявления
    const adCard = document.createElement('div');
    adCard.classList.add('ad-card');

    adCard.innerHTML = `
        <h3>${title}</h3>
        <p>${text}</p>
        <p><strong>Цена:</strong> ${price} ₽</p>
        <p><strong>Контакт:</strong> ${contact}</p>
    `;

    // 4. Добавляем карточку в список
    const adsList = document.getElementById('ads-list');
    adsList.appendChild(adCard);

    // 5. Очищаем форму
    this.reset();
});