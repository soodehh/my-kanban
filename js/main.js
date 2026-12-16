// Get Dom element
const formEl = document.querySelector('#addTask');
const inputEl = document.querySelector('#inputTask');

let tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];

// Render data
const renderData = () => {
  const columnCards = document.querySelectorAll('.column__cards');
  columnCards.forEach((element) => {
    element.textContent = '';
  });
  tasks.forEach((task) => {
    const column = document.querySelector(`#${task.status}`);
    const list = column.querySelector('.column__cards');
    const li = document.createElement('li');
    li.classList.add('card');
    li.textContent = task.title;
    list.appendChild(li);
  });
};
renderData();

// Add task form
formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const inputValue = inputEl.value.trim();
  if (!inputValue) {
    return;
  }
  tasks = [...tasks, { id: Date.now(), title: inputValue, status: 'todo' }];
  localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
  inputEl.value = '';
  renderData(tasks);
});
