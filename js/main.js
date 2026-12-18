// Get Dom element
const formEl = document.querySelector('#addTask');
const inputEl = document.querySelector('#inputTask');

let tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];

const saveTasks = () => {
  localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
};

// Render data
const renderTasks = () => {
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
    removeButton.textContent = '×';
    // Listener on delete button
    removeButton.addEventListener('click', () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      renderTasks();
    });
    // Listener on dragging
    li.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', task.id);
    });
    // Listener on title to change to input
    cardTitle.addEventListener('dblclick', () => {
      const editInput = document.createElement('input');
      editInput.classList.add('card__input');
      editInput.setAttribute('aria-label', 'Edit task');
      editInput.value = task.title;
      cardTitle.replaceWith(editInput);
      editInput.focus();

      const saveEdit = () => {
        const newTitle = editInput.value.trim();
        if (!newTitle) {
          renderTasks();
          return;
        }
        tasks = tasks.map((item) => {
          if (item.id === task.id) {
            return { ...item, title: newTitle };
          }
          return item;
        });
        saveTasks();
        renderTasks();
      };

      editInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          saveEdit();
        }
      });

      editInput.addEventListener('blur', saveEdit);
    });

    li.append(cardTitle, removeButton);
    list.appendChild(li);
  });
};
renderTasks();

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
    renderTasks();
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
  renderTasks();
});
