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

function render() {
  board.replaceChildren();
  const groups = columns(tasks);
  document.querySelector('#summary').textContent = tasks.length
    ? groups[2].length + ' of ' + tasks.length + ' tasks complete'
    : 'Add your first task to start planning.';
  groups.forEach((group, i) => {
    const lane = add(board, 'div', '');
    add(lane, 'h2', stages[i] + ' · ' + group.length);
    if (!group.length) add(lane, 'p', 'No tasks here');
    for (const item of group) {
      const card = add(lane, 'article', '');
      add(card, 'b', item.task);
      add(card, 'p', item.owner + ' · Due ' + item.due);
      const menu = add(card, 'select', '');
      menu.setAttribute('aria-label', 'Status of ' + item.task);
      stages.forEach(stage => add(menu, 'option', stage));
      menu.selectedIndex = i;
      menu.onchange = () => save(tasks.map(t => t === item ? {...t, stage: menu.selectedIndex} : t));
      add(card, 'button', 'Delete').onclick = () => {
        if (confirm('Delete “' + item.task + '”?')) save(tasks.filter(t => t !== item));
      };
    }
  });
}

form.onsubmit = event => {
  event.preventDefault();
  let item;
  try {
    item = createTask(Object.fromEntries(new FormData(form)));
  } catch (error) {
    alert(error.message);
    return;
  }
  if (save([...tasks, item])) form.reset();
};
render();
