// Ждем полной загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Личный кабинет F&D загружается...');
    
    // ===== ПЕРЕМЕННЫЕ =====
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const tabPurchases = document.getElementById('tab-purchases');
    const tabOrders = document.getElementById('tab-orders');
    const pageTitle = document.getElementById('page-title');
    const ordersSection = document.getElementById('orders-section');
    const productsSection = document.getElementById('products-section');
    const emptyState = document.getElementById('empty-state');
    const topupBtn = document.getElementById('topup-btn');
    const payBtn = document.getElementById('pay-btn');
    const buyBtn = document.getElementById('buy-btn');
    const shopBtn = document.getElementById('shop-btn');
    const globalSearch = document.getElementById('global-search');
    const localSearch = document.getElementById('local-search');
    const searchBtn = document.querySelector('.search-btn');
    const submenuItems = document.querySelectorAll('.menu-item.submenu');
    
    // ===== МОБИЛЬНОЕ МЕНЮ =====
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebar.classList.toggle('mobile-open');
            
            if (sidebar.classList.contains('mobile-open')) {
                this.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                this.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // Закрытие меню при клике вне
        document.addEventListener('click', function(event) {
            if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                sidebar.classList.remove('mobile-open');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // Закрытие меню при клике на ссылку внутри
        sidebar.addEventListener('click', function(event) {
            if (event.target.tagName === 'A' || event.target.closest('a')) {
                if (window.innerWidth <= 768) {
                    sidebar.classList.remove('mobile-open');
                    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    }
    
    // ===== ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК =====
    function switchTab(activeTab, tabName) {
        // Сброс активных вкладок
        document.querySelectorAll('.simple-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Активация выбранной вкладки
        activeTab.classList.add('active');
        pageTitle.textContent = tabName;
        
        // Показ соответствующего контента
        if (tabName === 'Покупки') {
            ordersSection.style.display = 'grid';
            productsSection.style.display = 'none';
            emptyState.style.display = 'none';
        } else if (tabName === 'Заказы') {
            ordersSection.style.display = 'none';
            productsSection.style.display = 'grid';
            emptyState.style.display = 'none';
        }
    }
    
    if (tabPurchases) {
        tabPurchases.addEventListener('click', function(e) {
            e.preventDefault();
            switchTab(this, 'Покупки');
        });
    }
    
    if (tabOrders) {
        tabOrders.addEventListener('click', function(e) {
            e.preventDefault();
            switchTab(this, 'Заказы');
        });
    }
    
    // ===== ПОПОЛНЕНИЕ КОШЕЛЬКА =====
    if (topupBtn) {
        topupBtn.addEventListener('click', function() {
            const amount = prompt('Введите сумму для пополнения (₽):', '500');
            if (amount && !isNaN(amount) && amount > 0) {
                const balanceElement = document.querySelector('.balance-amount');
                let currentBalance = parseInt(balanceElement.textContent.replace(/\s/g, '').replace('₽', ''));
                let newBalance = currentBalance + parseInt(amount);
                
                balanceElement.textContent = newBalance.toLocaleString('ru-RU') + ' ₽';
                
                // Анимация кнопки
                const originalHTML = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Успешно!';
                this.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
                
                setTimeout(() => {
                    this.innerHTML = originalHTML;
                    this.style.backgroundColor = '';
                }, 2000);
                
                alert(`Кошелёк пополнен на ${amount} ₽. Новый баланс: ${newBalance} ₽`);
            } else if (amount) {
                alert('Пожалуйста, введите корректную сумму');
            }
        });
    }
    
    // ===== ОПЛАТА ЗАКАЗА =====
    if (payBtn) {
        payBtn.addEventListener('click', function() {
            const orderCard = this.closest('.order-card');
            const orderId = orderCard.querySelector('.order-id').textContent;
            const orderAmount = orderCard.querySelector('.total-amount').textContent;
            
            if (confirm(`Оплатить заказ ${orderId} на сумму ${orderAmount}?`)) {
                // Меняем статус
                const statusElement = orderCard.querySelector('.order-status');
                statusElement.textContent = 'Оплачено';
                statusElement.className = 'order-status status-completed';
                
                // Меняем кнопку
                this.textContent = 'Подробнее';
                this.className = 'btn-details';
                
                // Новый обработчик для кнопки "Подробнее"
                const newHandler = function() {
                    alert(`Заказ ${orderId}\nСтатус: Оплачено\nСумма: ${orderAmount}\nДата: 25 декабря 2025`);
                };
                
                this.replaceWith(this.cloneNode(true));
                document.getElementById('pay-btn').addEventListener('click', newHandler);
                document.getElementById('pay-btn').textContent = 'Подробнее';
                document.getElementById('pay-btn').className = 'btn-details';
                
                alert('Заказ успешно оплачен!');
            }
        });
    }
    
    // ===== КУПИТЬ СНОВА =====
    if (buyBtn) {
        buyBtn.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            alert(`Товар "${productName}" добавлен в корзину!`);
            
            // Анимация кнопки
            const originalText = this.textContent;
            this.textContent = 'Добавлено ✓';
            this.style.backgroundColor = '#28a745';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
                this.disabled = false;
            }, 2000);
        });
    }
    
    // ===== ПЕРЕЙТИ В МАГАЗИН =====
    if (shopBtn) {
        shopBtn.addEventListener('click', function() {
            alert('Переход в магазин...');
            // window.location.href = '/shop'; // в реальном проекте
        });
    }
    
    // ===== ГЛОБАЛЬНЫЙ ПОИСК =====
    if (globalSearch && searchBtn) {
        function performGlobalSearch() {
            const query = globalSearch.value.trim();
            if (query) {
                alert(`Глобальный поиск: "${query}"\nРезультаты будут показаны на странице поиска`);
                // window.location.href = `/search?q=${encodeURIComponent(query)}`;
            } else {
                alert('Введите запрос для поиска');
                globalSearch.focus();
            }
        }
        
        searchBtn.addEventListener('click', performGlobalSearch);
        
        globalSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performGlobalSearch();
            }
        });
    }
    
    // ===== ЛОКАЛЬНЫЙ ПОИСК =====
    if (localSearch) {
        localSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                return;
            }
            
            // Проверяем, какая вкладка активна
            const activeTab = document.querySelector('.simple-tab.active');
            if (!activeTab) return;
            
            const isPurchasesTab = activeTab.textContent.includes('Покупки');
            const isOrdersTab = activeTab.textContent.includes('Заказы');
            
            if (isPurchasesTab) {
                // Поиск в заказах
                const orders = document.querySelectorAll('.order-card');
                let found = false;
                
                orders.forEach(order => {
                    const orderId = order.querySelector('.order-id').textContent.toLowerCase();
                    const products = order.querySelectorAll('.product-info h4');
                    
                    let match = orderId.includes(searchTerm);
                    
                    if (!match) {
                        products.forEach(product => {
                            if (product.textContent.toLowerCase().includes(searchTerm)) {
                                match = true;
                            }
                        });
                    }
                    
                    order.style.display = match ? 'block' : 'none';
                    if (match) found = true;
                });
                
                if (!found) {
                    emptyState.style.display = 'flex';
                    emptyState.innerHTML = `
                        <i class="fas fa-search fa-3x"></i>
                        <h3>Ничего не найдено</h3>
                        <p>По запросу "${searchTerm}" заказы не найдены</p>
                        <button class="btn-primary" id="clear-search">Очистить поиск</button>
                    `;
                    
                    document.getElementById('clear-search').addEventListener('click', function() {
                        localSearch.value = '';
                        localSearch.dispatchEvent(new Event('input'));
                        orders.forEach(order => order.style.display = 'block');
                    });
                } else {
                    emptyState.style.display = 'none';
                }
            }
        });
    }
    
    // ===== ПОДПУНКТЫ МЕНЮ =====
    submenuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Удаляем активный класс у всех подпунктов
            submenuItems.forEach(i => {
                i.classList.remove('active');
            });
            
            // Добавляем активный класс текущему
            this.classList.add('active');
            
            const sectionName = this.querySelector('span:nth-child(2)').textContent;
            
            // Меняем заголовок страницы
            pageTitle.textContent = sectionName;
            
            // Скрываем все основные разделы
            ordersSection.style.display = 'none';
            productsSection.style.display = 'none';
            
            // Показываем сообщение о разработке
            emptyState.style.display = 'flex';
            emptyState.innerHTML = `
                <i class="fas fa-tools fa-3x"></i>
                <h3>Раздел в разработке</h3>
                <p>Раздел "${sectionName}" скоро будет доступен</p>
                <button class="btn-primary" id="back-btn">Вернуться к покупкам</button>
            `;
            
            // Кнопка возврата
            document.getElementById('back-btn').addEventListener('click', function() {
                tabPurchases.click();
                submenuItems.forEach(i => i.classList.remove('active'));
            });
        });
    });
    
    // ===== ВЫПАДАЮЩЕЕ МЕНЮ =====
    const userDropdowns = document.querySelectorAll('.user-dropdown');
    userDropdowns.forEach(dropdown => {
        dropdown.addEventListener('mouseenter', function() {
            const menu = this.querySelector('.dropdown-menu');
            if (menu) {
                menu.style.opacity = '1';
                menu.style.visibility = 'visible';
                menu.style.transform = 'translateY(0)';
            }
        });
        
        dropdown.addEventListener('mouseleave', function() {
            const menu = this.querySelector('.dropdown-menu');
            if (menu) {
                menu.style.opacity = '0';
                menu.style.visibility = 'hidden';
                menu.style.transform = 'translateY(10px)';
            }
        });
    });
    
    console.log('Личный кабинет F&D успешно загружен!');
});