let tasks = JSON.parse(localStorage.getItem('tasks_v1')) || [
    { id: 1, text: 'Configurar entorno de desarrollo en VS Code', priority: 'alta', completed: true },
    { id: 2, text: 'Inicializar repositorio local con Git', priority: 'media', completed: true },
    { id: 3, text: 'Probar orquestación y despliegue web', priority: 'alta', completed: false }
];

let currentFilter = 'all';

function saveTasks() {
    localStorage.setItem('tasks_v1', JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    const emptyState = document.getElementById('emptyState');
    taskList.innerHTML = '';

    const filtered = tasks.filter(task => {
        if (currentFilter === 'pending') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    if (filtered.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }

    filtered.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
                <span class="task-text">${escapeHtml(task.text)}</span>
                <span class="priority-tag priority-${task.priority}">${task.priority}</span>
            </div>
            <button class="btn-delete" onclick="deleteTask(${task.id})" title="Eliminar">&times;</button>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById('taskInput');
    const prioritySelect = document.getElementById('prioritySelect');
    const text = input.value.trim();

    if (!text) return;

    const newTask = {
        id: Date.now(),
        text: text,
        priority: prioritySelect.value,
        completed: false
    };

    tasks.unshift(newTask);
    saveTasks();
    renderTasks();

    input.value = '';
    input.focus();
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function filterTasks(filter, btn) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTasks();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
}

document.getElementById('taskInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

renderTasks();