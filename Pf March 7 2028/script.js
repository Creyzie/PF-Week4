
let tasks = [];

const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');


function renderTasks() {
    
    taskList.innerHTML = '';

    
    if (tasks.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.textContent = 'No tasks available';
        emptyMessage.className = 'empty-state';
        taskList.appendChild(emptyMessage);
        return;
    }

    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';

        const taskText = document.createElement('span');
        taskText.textContent = task.text;
        taskText.className = 'task-text';

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-btn';
        deleteButton.dataset.index = index;

        li.appendChild(taskText);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}


function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    tasks.push({ text: taskText, completed: false });
    taskInput.value = '';
    renderTasks();
}


function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}


function toggleCompleted(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}


taskList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const index = parseInt(e.target.dataset.index);
        deleteTask(index);
    } else if (e.target.classList.contains('task-text') || e.target.tagName === 'LI') {
        
        let li = e.target;
        if (e.target.classList.contains('task-text')) {
            li = e.target.parentElement;
        }
        const index = Array.from(taskList.children).indexOf(li);
        if (index >= 0 && tasks[index]) {
            toggleCompleted(index);
        }
    }
});


addButton.addEventListener('click', addTask);


taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

renderTasks();
