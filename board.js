const stages = ['To do', 'In progress', 'Done'];

function createTask({task, owner, due, priority = 'Medium'}, previous) {
  if (!task.trim() || !owner.trim() || !due) throw Error('Enter a task, owner and due date.');
  return {task: task.trim(), owner: owner.trim(), due, priority, stage: previous?.stage ?? 0};
}

function columns(tasks) {
  return stages.map((_, i) => tasks.filter(t => t.stage === i)
    .sort((a, b) => a.due.localeCompare(b.due)));
}

function deadlineLabel(item, today) {
  if (item.stage === 2) return '';
  if (item.due < today) return 'Overdue';
  return item.due === today ? 'Due today' : '';
}

function filterTasks(tasks, query, priority, deadline, today) {
  const term = query.trim().toLowerCase();
  return tasks.filter(t =>
    (t.task + ' ' + t.owner).toLowerCase().includes(term) &&
    (!priority || (t.priority || 'Medium') === priority) &&
    (!deadline || deadlineLabel(t, today) === deadline));
}

if (typeof module !== 'undefined') module.exports = {createTask, columns, deadlineLabel, filterTasks};
