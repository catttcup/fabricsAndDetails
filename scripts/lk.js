// 1. Находим все кнопки-вкладки
const tabButtons = document.querySelectorAll('[data-tab]');
// 2. Навешиваем на каждую обработчик события "клик"
tabButtons.forEach(button => {
    button.addEventListener('click', function() {
        // 3. При клике: убираем класс 'active' у всех кнопок и вкладок
        // 4. Добавляем класс 'active' только нажатой кнопке и соответствующей вкладке
        const tabId = this.getAttribute('data-tab'); // 'profile', 'orders'...
        openTab(tabId);
    });
});

function openTab(tabId) {
    // Логика скрытия/показа нужных блоков
}

const editButton = document.getElementById('edit-profile-btn');
editButton.addEventListener('click', function() {
    // 1. Показываем форму редактирования вместо статичных данных
    // 2. При сохранении формы: собираем данные, проверяем их (валидация)
    // 3. Отправляем данные на сервер (например, через Fetch API)
    // 4. Получаем ответ от сервера и обновляем текст на странице (например, имя пользователя)
});