import { model } from './model.js';
import { view } from './view.js';

const controller = {
    init() {
        view.init();
        this.setupEventListeners();
        // Рендеримо сторінку при першому завантаженні
        view.render(model.currentUser.role, model.courses);
    },

    setupEventListeners() {
        // Логін як User
        document.getElementById('btn-login-user').addEventListener('click', () => {
            model.setRole('user');
            view.render(model.currentUser.role, model.courses);
        });

        // Логін як Admin
        document.getElementById('btn-login-admin').addEventListener('click', () => {
            model.setRole('admin');
            view.render(model.currentUser.role, model.courses);
        });

        // Вихід (Logout)
        document.getElementById('btn-logout').addEventListener('click', () => {
            model.setRole('guest');
            view.render(model.currentUser.role, model.courses);
        });

        // Додавання курсу (тільки для Admin)
        document.getElementById('add-course-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('course-title').value.trim();
            if (title) {
                model.addCourse(title);
                view.clearInput();
                view.render(model.currentUser.role, model.courses);
            }
        });

        // Видалення курсу (Делегування подій)
        document.getElementById('course-list').addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                const id = Number(e.target.dataset.id);
                // Підтвердження видалення (Alert/Confirm)
                if(confirm('Ви впевнені, що хочете видалити цей курс?')) {
                    model.deleteCourse(id);
                    view.render(model.currentUser.role, model.courses);
                }
            }
        });
    }
};

// Запуск програми
controller.init();