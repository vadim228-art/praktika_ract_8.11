// Самостоятельное решение задания 1: React здесь не используется.
// Данные и DOM синхронизируются вручную в обработчиках.
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const error = document.querySelector('#error');
let nextId = 4;
let tasks = [
  { id: 1, text: 'Разобраться с DOM' },
  { id: 2, text: 'Добавить обработчик события' },
  { id: 3, text: 'Познакомиться с React' },
];
function createTaskElement(task) {
  const item = document.createElement('li');
  item.dataset.id = String(task.id);
  const marker = document.createElement('span');
  marker.className = 'marker';
  marker.setAttribute('aria-hidden', 'true');
  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task.text; // Ввод не интерпретируется как HTML.
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'delete';
  remove.textContent = '×';
  remove.setAttribute('aria-label', `Удалить задачу: ${task.text}`);
  item.append(marker, text, remove);
  return item;
}
function updateSummary() {
  count.textContent = `Всего задач: ${tasks.length}`;
  empty.hidden = tasks.length > 0;
}
form.addEventListener('submit', (event) => {
  event.preventDefault(); // Без навигации и перезагрузки страницы.
  const text = input.value.trim();
  if (!text) { error.textContent = 'Введите текст задачи.'; input.focus(); return; }
  const task = { id: nextId++, text };
  tasks.push(task);
  list.append(createTaskElement(task)); // Только новый пункт, не вся страница.
  input.value = '';
  error.textContent = '';
  updateSummary();
  input.focus();
});
// Делегирование: один обработчик подходит и для новых кнопок.
list.addEventListener('click', (event) => {
  const button = event.target.closest('button.delete');
  if (!button) return;
  const item = button.closest('li');
  const nextFocus = item.nextElementSibling?.querySelector('button')
    || item.previousElementSibling?.querySelector('button') || input;
  tasks = tasks.filter((task) => task.id !== Number(item.dataset.id));
  item.remove();
  updateSummary();
  nextFocus.focus();
});
for (const task of tasks) list.append(createTaskElement(task));
updateSummary();
