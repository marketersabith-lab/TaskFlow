const stages = ['To do', 'In progress', 'Done'];

function createTask({task, owner, due}) {
  if (!task.trim() || !owner.trim() || !due) throw Error('Enter a task, owner and due date.');
  return {task: task.trim(), owner: owner.trim(), due, stage: 0};
}

function columns(tasks) {
  return stages.map((_, i) => tasks.filter(t => t.stage === i)
    .sort((a, b) => a.due.localeCompare(b.due)));
}

if (typeof module !== 'undefined') module.exports = {createTask, columns};
