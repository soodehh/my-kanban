// Get Dom element
const formEl = document.querySelector('#addTask');
const inputEl = document.querySelector('#inputTask');

let tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];

const saveTasks = () => {
  localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
};

// Render data
const renderData = () => {
  const columnCards = document.querySelectorAll('.column__cards');
  columnCards.forEach((list) => {
    list.textContent = '';
  });
  tasks.forEach((task) => {
    const column = document.querySelector(`#${task.status}`);
    const list = column.querySelector('.column__cards');
    const li = document.createElement('li');
    li.draggable = true;
    li.classList.add('card');
    li.textContent = task.title;
    li.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', task.id);
    });
    list.appendChild(li);
  });
};
renderData();

// Dragover and Drop
const allColumns = document.querySelectorAll('.column');
allColumns.forEach((column) => {
  column.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  column.addEventListener('drop', (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');

    tasks = tasks.map((task) => {
      if (task.id === Number(taskId)) {
        return { ...task, status: column.id };
      }
      return task;
    });
    saveTasks();
    renderData();
  });
});

// Add task form
formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const inputValue = inputEl.value.trim();
  if (!inputValue) {
    return;
  }
  tasks = [...tasks, { id: Date.now(), title: inputValue, status: 'todo' }];
  saveTasks();
  inputEl.value = '';
  renderData();
});
