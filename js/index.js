// index.js - JavaScript для главной страницы
document.addEventListener('DOMContentLoaded', function() {
    // Анимация счетчиков в герое
    animateHeroCounters();
    
    // Инициализация видео
    initVideoPlayer();
    
    // Инициализация формы CTA
    initCTAForm();
    
    // Анимация карточек
    initCardsAnimation();
});

// Анимация счетчиков
function animateHeroCounters() {
    const counters = document.querySelectorAll('.hero .stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        if (isNaN(target)) return;
        
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current);
                setTimeout(updateCounter, 30);
            } else {
                counter.textContent = target;
            }
        };
        
        // Запускаем анимацию когда элемент виден
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCounter();
                observer.unobserve(counter);
            }
        });
        
        observer.observe(counter);
    });
}

// Инициализация видео плеера
function initVideoPlayer() {
    const playButton = document.getElementById('playButton');
    const videoContainer = document.getElementById('videoContainer');
    const videoOverlay = document.getElementById('videoOverlay');
    
    if (!playButton || !videoContainer) return;
    
    playButton.addEventListener('click', () => {
        // Создаем iframe только при клике (ленивая загрузка)
        const iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube.com/embed/LlhmzVL5bm8?autoplay=1&rel=0&modestbranding=1';
        iframe.title = 'IoT Demo Video';
        iframe.frameBorder = '0';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        
        // Стили для iframe
        iframe.style.position = 'absolute';
        iframe.style.top = '0';
        iframe.style.left = '0';
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = 'none';
        
        // Удаляем превью и добавляем iframe
        const preview = videoOverlay.querySelector('.video-preview');
        if (preview) preview.style.opacity = '0';
        
        // Добавляем iframe
        videoContainer.appendChild(iframe);
        
        // Плавно скрываем оверлей
        setTimeout(() => {
            videoOverlay.style.opacity = '0';
            setTimeout(() => {
                videoOverlay.style.display = 'none';
            }, 300);
        }, 500);
        
        // Отслеживаем статистику просмотра
        trackVideoPlay();
    });
    
    // Альтернативный способ для пользователей без JS
    videoContainer.addEventListener('click', (e) => {
        if (e.target === videoContainer || e.target === videoOverlay) {
            playButton.click();
        }
    });
}

// Отслеживание просмотра видео
function trackVideoPlay() {
    console.log('Video started playing');
    // Здесь можно добавить аналитику (Google Analytics и т.д.)
    // Например: gtag('event', 'video_play', { 'video_title': 'IoT Demo' });
}

// Инициализация формы CTA
function initCTAForm() {
    const ctaForm = document.querySelector('.cta-form');
    if (!ctaForm) return;
    
    ctaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (!isValidEmail(email)) {
            showFormError(emailInput, 'Будь ласка, введіть коректний email');
            return;
        }
        
        // Показываем сообщение об успехе
        showFormSuccess(this, 'Дякуємо! Ми зв\'яжемося з вами найближчим часом.');
        
        // Очищаем форму
        emailInput.value = '';
        
        // Здесь можно добавить отправку на сервер
        // submitToServer(email);
    });
}

// Валидация email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Показать ошибку формы
function showFormError(input, message) {
    // Удаляем старые сообщения об ошибках
    const oldError = input.parentElement.querySelector('.error-message');
    if (oldError) oldError.remove();
    
    // Создаем новое сообщение
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = 'var(--danger)';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';
    
    input.parentElement.appendChild(errorDiv);
    input.style.borderColor = 'var(--danger)';
    
    // Убираем ошибку через 5 секунд
    setTimeout(() => {
        errorDiv.remove();
        input.style.borderColor = '';
    }, 5000);
}

// Показать успешное сообщение
function showFormSuccess(form, message) {
    // Удаляем старые сообщения
    const oldMessage = form.querySelector('.success-message');
    if (oldMessage) oldMessage.remove();
    
    // Создаем новое сообщение
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.color = 'var(--success)';
    successDiv.style.marginTop = '1rem';
    successDiv.style.padding = '1rem';
    successDiv.style.background = 'rgba(16, 185, 129, 0.1)';
    successDiv.style.borderRadius = '8px';
    successDiv.style.border = '1px solid var(--success)';
    
    form.appendChild(successDiv);
    
    // Убираем сообщение через 5 секунд
    setTimeout(() => {
        successDiv.style.opacity = '0';
        successDiv.style.transition = 'opacity 0.3s ease';
        setTimeout(() => successDiv.remove(), 300);
    }, 5000);
}

// Анимация карточек при наведении
function initCardsAnimation() {
    const cards = document.querySelectorAll('.card-hover');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Анимация прогресс-баров
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0';
                
                setTimeout(() => {
                    bar.style.transition = 'width 1.5s ease-out';
                    bar.style.width = width;
                }, 300);
                
                observer.unobserve(bar);
            }
        });
    });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// Запускаем анимацию прогресс-баров после загрузки
window.addEventListener('load', animateProgressBars);