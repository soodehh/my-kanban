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
    const cardTitle = document.createElement('span');
    const removeButton = document.createElement('button');
    li.classList.add('card');
    cardTitle.classList.add('card__title');
    removeButton.classList.add('card__delete');
    removeButton.setAttribute('aria-label', 'Delete task');
    li.draggable = true;
    cardTitle.textContent = task.title;
    removeButton.textContent = 'X';
    removeButton.addEventListener('click', () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      renderData();
    });
    li.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', task.id);
    });
    li.append(cardTitle, removeButton);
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
