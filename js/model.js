export const model = {
    // Стан користувача
    currentUser: JSON.parse(localStorage.getItem('userState')) || { role: 'guest' },
    
    // База даних (Курси)
    courses: JSON.parse(localStorage.getItem('courseData')) || [
        { id: 1710001000, title: 'HTML & CSS: З нуля до профі' },
        { id: 1710002000, title: 'JavaScript Fundamentals' },
        { id: 1710003000, title: 'Паттерни проєктування (MVC)' }
    ],

    // Збереження стану в LocalStorage
    saveState() {
        localStorage.setItem('userState', JSON.stringify(this.currentUser));
        localStorage.setItem('courseData', JSON.stringify(this.courses));
    },

    // Авторизація
    setRole(role) {
        this.currentUser.role = role;
        this.saveState();
    },

    // CRUD: Додати
    addCourse(title) {
        this.courses.push({ id: Date.now(), title });
        this.saveState();
    },

    // CRUD: Видалити
    deleteCourse(id) {
        this.courses = this.courses.filter(course => course.id !== id);
        this.saveState();
    }
};