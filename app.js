const form = document.querySelector('form');
const board = document.querySelector('section');
const key = 'taskflow.v1';
let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem(key) || '[]');
} catch {
  alert('Unable to read saved tasks. Check your browser storage settings.');
}

function add(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}

function save(next) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    alert('Could not save changes. Check available browser storage.');
    render();
    return false;
  }
  tasks = next;
  render();
  return true;
}

const byId = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const filters = ['search', 'priority', 'deadline'].map(byId);
let editing;

function openEditor(item) {
  editing = item;
  form.reset();
  byId('heading').textContent = item ? 'Edit task' : 'New task';
  if (item) {
    for (const name of ['task', 'owner', 'due', 'priority']) {
      form.elements[name].value = item[name] ?? 'Medium';
    }
  }
  dialog.showModal();
  form.elements.task.focus();
}

function render() {
  board.replaceChildren();
  const now = new Date();
  const today = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'),
    String(now.getDate()).padStart(2,'0')].join('-');
  const visible = filterTasks(tasks, ...filters.map(f => f.value), today);
  const done = tasks.filter(t => t.stage === 2).length;
  const late = tasks.filter(t => deadlineLabel(t,today) === 'Overdue').length;
  document.querySelector('progress').value = done / (tasks.length || 1);
  byId('summary').textContent = tasks.length
    ? done + ' of ' + tasks.length + ' complete · ' + late + ' overdue · Showing ' + visible.length
    : 'Add your first task to start planning.';
  columns(visible).forEach((group, i) => {
    const lane = add(board, 'div', '');
    add(lane, 'h2', stages[i] + ' · ' + group.length);
    if (!group.length) add(lane, 'p', 'No tasks here');
    for (const item of group) {
      const card = add(lane, 'article', '');
      const priority = item.priority || 'Medium';
      add(card, 'span', priority).className = 'badge ' + priority;
      const label = deadlineLabel(item,today);
      if (label) add(card, 'span', label).className = 'badge late';
      add(card, 'b', item.task);
      add(card, 'p', item.owner + ' · Due ' + item.due);
      const actions = add(card, 'div', '');
      actions.className = 'actions';
      const menu = add(actions, 'select', '');
      menu.setAttribute('aria-label', 'Status of ' + item.task);
      stages.forEach(stage => add(menu, 'option', stage));
      menu.selectedIndex = i;
      menu.onchange = () => save(tasks.map(t => t === item ? {...t, stage: menu.selectedIndex} : t));
      add(actions, 'button', 'Edit').onclick = () => openEditor(item);
      add(actions, 'button', 'Delete').onclick = () => {
        if (confirm('Delete “' + item.task + '”?')) save(tasks.filter(t => t !== item));
      };
    }
  });
}

function resetFilters() {
  filters.forEach(f => f.value = '');
  render();
}

byId('new').onclick = () => openEditor();
byId('cancel').onclick = () => dialog.close();
byId('reset').onclick = resetFilters;
filters.forEach(f => f.oninput = render);
form.onsubmit = event => {
  event.preventDefault();
  let item;
  try {
    item = createTask(Object.fromEntries(new FormData(form)), editing);
  } catch (error) {
    alert(error.message);
    return;
  }
  if (save(editing ? tasks.map(t => t === editing ? item : t) : [...tasks, item])) {
    dialog.close();
    resetFilters();
  }
};
window.addEventListener('storage', event => {
  if (event.key === key || event.key === null) {
    dialog.close();
    tasks = JSON.parse(localStorage.getItem(key) || '[]');
    render();
  }
});
let day = new Date().toDateString();
setInterval(() => {
  const current = new Date().toDateString();
  if (day !== current) { day = current; render(); }
}, 30000);
render();
