// gallery.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Gallery script loaded');
    
    // Данные галереи — УДАЛЕНЫ ЛИШНИЕ ПРОБЕЛЫ В URL
    const galleryData = [
        {
            id: 1,
            title: "Розумний термостат",
            description: "Автоматичне регулювання температури в реальному часі",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "smart-home",
            tags: ["Смарт-дім", "Енергозбереження", "Автоматизація"]
        },
        {
            id: 2,
            title: "Промисловий датчик",
            description: "Моніторинг обладнання в реальному часі",
            image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "industrial",
            tags: ["Промисловість", "Моніторинг", "IIoT"]
        },
        {
            id: 3,
            title: "Медичний монітор",
            description: "Дистанційний моніторинг життєвих показників",
            image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "healthcare",
            tags: ["Медицина", "Здоров'я", "Моніторинг"]
        },
        {
            id: 4,
            title: "Агро-датчик",
            description: "Контроль вологості ґрунту та кліматичних умов",
            image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "agriculture",
            tags: ["Сільське господарство", "Точне землеробство", "Датчики"]
        },
        {
            id: 5,
            title: "Розумний годинник",
            description: "Трекер активності та моніторинг здоров'я",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "wearable",
            tags: ["Носими пристрої", "Здоров'я", "Фітнес"]
        },
        {
            id: 6,
            title: "Розумна лампочка",
            description: "Керування освітленням через додаток",
            image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "smart-home",
            tags: ["Освітлення", "Енергозбереження", "Автоматизація"]
        },
        {
            id: 7,
            title: "Промисловий контролер",
            description: "PLC контролер для автоматизації виробництва",
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "industrial",
            tags: ["Автоматизація", "Контролер", "PLC"]
        },
        {
            id: 8,
            title: "Датчик якості повітря",
            description: "Моніторинг CO2, вологості та температури",
            image: "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "smart-home",
            tags: ["Екологія", "Здоров'я", "Моніторинг"]
        },
        {
            id: 9,
            title: "Автоматизована лінія",
            description: "Роботизована система збирання",
            image: "https://images.unsplash.com/photo-1603732551658-5fabbafa84eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "industrial",
            tags: ["Робототехніка", "Автоматизація", "Виробництво"]
        },
        {
            id: 10,
            title: "Розумний замок",
            description: "Біометричний контроль доступу",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "smart-home",
            tags: ["Безпека", "Біометрія", "Контроль доступу"]
        },
        {
            id: 11,
            title: "Сільськогосподарський дрон",
            description: "Моніторинг полів та оприскування",
            image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "agriculture",
            tags: ["Дрони", "Агротехніка", "Моніторинг"]
        },
        {
            id: 12,
            title: "Фітнес браслет",
            description: "Відстеження активності та сну",
            image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            category: "wearable",
            tags: ["Фітнес", "Здоров'я", "Трекер"]
        }
    ];

    // Проверка существования элементов
    const galleryGrid = document.getElementById('gallery-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sort-select');
    const loadMoreBtn = document.getElementById('load-more');
    const modal = document.getElementById('image-modal');
    
    if (!galleryGrid) {
        console.error('Element #gallery-grid not found!');
        return;
    }
    
    if (!modal) {
        console.error('Element #image-modal not found!');
        return;
    }
    
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalTags = document.getElementById('modal-tags');

    let currentFilter = 'all';
    let currentSort = 'date';
    let visibleItems = 6;

    // Инициализация галереи
    function initGallery() {
        renderGallery();
        setupFilters();
        setupSort();
        setupModal();
        setupLoadMore();
    }

    // Рендер галереи
    function renderGallery() {
        galleryGrid.innerHTML = '';
        
        let filteredItems = galleryData.filter(item => 
            currentFilter === 'all' || item.category === currentFilter
        );
        
        // Сортировка
        filteredItems.sort((a, b) => {
            if (currentSort === 'name') {
                return a.title.localeCompare(b.title);
            } else if (currentSort === 'popular') {
                return b.id - a.id;
            }
            return b.id - a.id;
        });
        
        const itemsToShow = filteredItems.slice(0, visibleItems);
        
        itemsToShow.forEach(item => {
            const galleryItem = createGalleryItem(item);
            galleryGrid.appendChild(galleryItem);
        });
        
        updateLoadMoreButton(filteredItems.length);
        initScrollAnimations();
    }

    // Создание элемента галереи
    function createGalleryItem(item) {
        const div = document.createElement('div');
        div.className = `gallery-item animate-on-scroll`;
        div.dataset.category = item.category;
        
        div.innerHTML = `
            <div class="item-image">
                <img src="${item.image.trim()}" alt="${item.title}" loading="lazy">
                <div class="item-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            </div>
            <div class="item-info">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="item-tags">
                    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        
        // Надёжная обработка ошибок загрузки
        const img = div.querySelector('img');
        img.onerror = function() {
            this.style.display = 'none';
            const parent = this.parentElement;
            if (parent && parent.classList.contains('item-image')) {
                parent.innerHTML = `
                    <div class="image-error">
                        <i class="fas fa-image"></i>
                        <p>Зображення не завантажено</p>
                    </div>
                `;
            }
        };
        
        div.addEventListener('click', () => openModal(item));
        return div;
    }

    // Настройка фильтров
    function setupFilters() {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                visibleItems = 6;
                renderGallery();
            });
        });
    }

    // Настройка сортировки
    function setupSort() {
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                currentSort = e.target.value;
                renderGallery();
            });
        }
    }

    // Настройка кнопки "Показать еще"
    function setupLoadMore() {
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                visibleItems += 6;
                renderGallery();
            });
        }
    }

    // Обновление состояния кнопки "Показать еще"
    function updateLoadMoreButton(totalItems) {
        if (loadMoreBtn) {
            loadMoreBtn.style.display = visibleItems < totalItems ? 'block' : 'none';
        }
    }

    // Настройка модального окна
    function setupModal() {
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }

    // Открытие модального окна
    function openModal(item) {
        modalImage.src = item.image;
        modalImage.alt = item.title;
        modalTitle.textContent = item.title;
        modalDescription.textContent = item.description;
        modalTags.innerHTML = item.tags.map(tag => 
            `<span class="tag">${tag}</span>`
        ).join('');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Закрытие модального окна
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Инициализация анимаций при скролле
    function initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }

    // Графики
    function initCharts() {
        const growthCtx = document.getElementById('growth-chart');
        const sectorsCtx = document.getElementById('sectors-chart');
        
        if (growthCtx) {
            try {
                new Chart(growthCtx, {
                    type: 'line',
                    data: {
                        labels: ['2020', '2021', '2022', '2023', '2024', '2025', '2030'],
                        datasets: [{
                            label: 'Ринок IoT ($ трлн)',
                            data: [0.38, 0.48, 0.62, 0.79, 1.1, 1.4, 2.5],
                            borderColor: '#6366f1',
                            backgroundColor: 'rgba(99, 102, 241, 0.1)',
                            tension: 0.4,
                            fill: true,
                            borderWidth: 3
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                labels: { 
                                    color: '#f1f5f9',
                                    font: { size: 14 }
                                }
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                grid: { 
                                    color: 'rgba(255, 255, 255, 0.1)'
                                },
                                ticks: { 
                                    color: '#94a3b8'
                                }
                            },
                            x: {
                                grid: { 
                                    color: 'rgba(255, 255, 255, 0.1)'
                                },
                                ticks: { 
                                    color: '#94a3b8'
                                }
                            }
                        }
                    }
                });
            } catch (error) {
                console.error('Chart error:', error);
            }
        }
        
        if (sectorsCtx) {
            try {
                new Chart(sectorsCtx, {
                    type: 'doughnut',
                    data: {
                        labels: ['Промисловість', 'Розумний дім', 'Медицина', 'Транспорт', 'Агротех'],
                        datasets: [{
                            data: [30, 25, 20, 15, 10],
                            backgroundColor: ['#6366f1','#8b5cf6','#06b6d4','#10b981','#f59e0b'],
                            borderWidth: 2,
                            borderColor: 'rgba(255, 255, 255, 0.1)'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { position: 'bottom', labels: { color: '#f1f5f9' } }
                        },
                        cutout: '60%'
                    }
                });
            } catch (error) {
                console.error('Chart error:', error);
            }
        }
    }

    // Анимация статистики
    function animateStats() {
        document.querySelectorAll('.stat-number').forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            if (!target) return;
            let current = 0;
            const step = target / 100;
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 20);
        });
    }

    // Запуск
    initGallery();
    initCharts();
    animateStats();
});