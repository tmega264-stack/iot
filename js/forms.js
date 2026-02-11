// forms.js
document.addEventListener('DOMContentLoaded', function() {
    // Валидация форм
    setupFormValidation();
    setupFAQ();
});

function setupFormValidation() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm();
        }
    });

    // Валидация в реальном времени
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearError(input));
    });
}

function validateForm() {
    let isValid = true;
    const form = document.getElementById('contact-form');
    
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const errorId = `${field.id}-error`;
    const errorElement = document.getElementById(errorId);
    
    // Очищаем предыдущую ошибку
    clearError(field);
    
    let isValid = true;
    let errorMessage = '';
    
    if (field.required && !field.value.trim()) {
        isValid = false;
        errorMessage = 'Це поле обов\'язкове для заповнення';
    } else if (field.type === 'email' && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Введіть коректну email адресу';
        }
    } else if (field.type === 'tel' && field.value.trim()) {
        const phoneRegex = /^[\d\s\+\-\(\)]+$/;
        if (!phoneRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Введіть коректний номер телефону';
        }
    }
    
    if (!isValid && errorElement) {
        errorElement.textContent = errorMessage;
        errorElement.classList.add('show');
        field.style.borderColor = 'var(--danger)';
    }
    
    return isValid;
}

function clearError(field) {
    const errorId = `${field.id}-error`;
    const errorElement = document.getElementById(errorId);
    
    if (errorElement) {
        errorElement.classList.remove('show');
        errorElement.textContent = '';
    }
    
    field.style.borderColor = '';
}

function submitForm() {
    const form = document.getElementById('contact-form');
    const statusElement = document.getElementById('form-status');
    
    // Симуляция отправки
    statusElement.textContent = 'Відправка повідомлення...';
    statusElement.className = 'form-status';
    
    setTimeout(() => {
        statusElement.textContent = 'Дякуємо! Ваше повідомлення успішно відправлено. Ми зв\'яжемося з вами найближчим часом.';
        statusElement.className = 'form-status success';
        form.reset();
        
        // Скрыть статус через 5 секунд
        setTimeout(() => {
            statusElement.style.display = 'none';
        }, 5000);
    }, 1500);
}

function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Закрываем все остальные элементы
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Открываем/закрываем текущий элемент
            item.classList.toggle('active');
        });
    });
}