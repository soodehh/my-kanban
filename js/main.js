// Get Dom element
const formEl = document.querySelector('#addTask');
const inputEl = document.querySelector('#inputTask');
let tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const inputValue = inputEl.value.trim();
  if (!inputValue) {
    return;
  }
  tasks = [...tasks, { id: Date.now(), title: inputValue, status: 'todo' }];
  localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
  inputEl.value = '';
  console.log(tasks);
});
