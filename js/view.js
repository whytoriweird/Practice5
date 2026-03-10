export const view = {
    init() {
        // Кешуємо DOM-елементи
        this.loginSec = document.getElementById('login-section');
        this.userSec = document.getElementById('user-section');
        this.adminSec = document.getElementById('admin-section');
        this.dataSec = document.getElementById('data-section');
        this.courseList = document.getElementById('course-list');
        this.btnLogout = document.getElementById('btn-logout');
        this.inputTitle = document.getElementById('course-title');
    },

    // Метод оновлення всього інтерфейсу
    render(role, courses) {
        // 1. Спочатку ховаємо всі секції
        this.loginSec.classList.add('hidden');
        this.userSec.classList.add('hidden');
        this.adminSec.classList.add('hidden');
        this.dataSec.classList.add('hidden');
        this.btnLogout.classList.add('hidden');

        // 2. Показуємо потрібне залежно від ролі (Role-based access)
        if (role === 'guest') {
            this.loginSec.classList.remove('hidden');
        } else {
            this.btnLogout.classList.remove('hidden'); // Кнопка виходу
            this.dataSec.classList.remove('hidden');   // Список курсів

            if (role === 'user') {
                this.userSec.classList.remove('hidden');
                this.renderCourses(courses, false); // false = без кнопок видалення
            } else if (role === 'admin') {
                this.adminSec.classList.remove('hidden');
                this.renderCourses(courses, true);  // true = з кнопками видалення
            }
        }
    },

    // Метод малювання списку
    renderCourses(courses, isAdmin) {
        this.courseList.innerHTML = ''; // Очищаємо список

        courses.forEach(course => {
            const li = document.createElement('li');
            li.innerHTML = `<span>🎓 ${course.title}</span>`;
            
            // Якщо адмін — додаємо хрестик для видалення
            if (isAdmin) {
                const btn = document.createElement('button');
                btn.innerHTML = '✖';
                btn.className = 'delete-btn';
                btn.title = 'Видалити курс';
                btn.dataset.id = course.id;
                li.appendChild(btn);
            }
            this.courseList.appendChild(li);
        });
    },

    clearInput() {
        this.inputTitle.value = '';
    }
};