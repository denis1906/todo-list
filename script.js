// Загрузка сохранённых задач из localStorage при запуске
let tasks = [];

// Загрузка данных при старте
function loadTasks() {
    const saved = localStorage.getItem('todoTasks');
    if (saved) {
        tasks = JSON.parse(saved);
    } else {
        // Начальная демо-задача (только если нет сохранённых)
        tasks = [{ id: Date.now(), text: '✨ Пример задачи: нажми на текст, чтобы отредактировать' }];
    }
    renderTaskList();
}

// Сохранение в localStorage
function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// Добавление новой задачи
function addTask() {
    const input = document.getElementById('newTaskInput');
    const text = input.value.trim();
    
    if (text === '') {
        alert('Введите текст задачи!');
        return;
    }
    
    const newTask = {
        id: Date.now(),
        text: text
    };
    
    tasks.push(newTask);
    saveTasks();
    renderTaskList();
    input.value = ''; // Очищаем поле
    input.focus();
}

// Удаление задачи
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTaskList();
}

// Редактирование задачи (через двойной клик или кнопку)
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    
    const newText = prompt('Редактировать задачу:', task.text);
    if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        saveTasks();
        renderTaskList();
    }
}

// Очистка всех задач
function clearAllTasks() {
    if (confirm('Удалить все задачи? Отменить будет нельзя!')) {
        tasks = [];
        saveTasks();
        renderTaskList();
    }
}

// Обновление счётчика задач
function updateCounter() {
    const counter = document.getElementById('taskCounter');
    const count = tasks.length;
    counter.textContent = `${count} ${count === 1 ? 'задача' : (count >= 2 && count <= 4 ? 'задачи' : 'задач')}`;
}

// Отрисовка списка задач
function renderTaskList() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.textContent = '✨ Нет задач. Добавьте первую!';
        emptyMessage.style.justifyContent = 'center';
        emptyMessage.style.opacity = '0.7';
        taskList.appendChild(emptyMessage);
    } else {
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.setAttribute('data-id', task.id);
            
            // Текст задачи
            const taskText = document.createElement('span');
            taskText.className = 'task-text';
            taskText.textContent = task.text;
            
            // Двойной клик для редактирования
            taskText.ondblclick = () => editTask(task.id);
            
            // Контейнер для кнопок
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'task-actions';
            
            // Кнопка редактирования
            const editBtn = document.createElement('button');
            editBtn.textContent = '✏️';
            editBtn.className = 'edit-btn';
            editBtn.title = 'Редактировать (двойной клик)';
            editBtn.onclick = () => editTask(task.id);
            
            // Кнопка удаления
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '❌';
            deleteBtn.className = 'delete-btn';
            deleteBtn.title = 'Удалить';
            deleteBtn.onclick = () => deleteTask(task.id);
            
            actionsDiv.appendChild(editBtn);
            actionsDiv.appendChild(deleteBtn);
            
            li.appendChild(taskText);
            li.appendChild(actionsDiv);
            taskList.appendChild(li);
        });
    }
    
    updateCounter();
}

// Обработка нажатия Enter в поле ввода
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    
    const input = document.getElementById('newTaskInput');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addTask();
            }
        });
    }
});