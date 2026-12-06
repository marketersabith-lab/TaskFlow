const test = require('node:test');
const assert = require('node:assert/strict');
const {createTask, columns} = require('./board');
const input = {task:' Review copy ', owner:'Alex', due:'2026-12-09'};
test('new assignments start in To do', () => {
  assert.deepEqual(createTask(input), {...input, task:'Review copy', priority:'Medium', stage:0});
});
test('rejects missing fields', () => {
  for (const field of Object.keys(input)) assert.throws(() => createTask({...input,[field]:'  '.trim()}));
  assert.throws(() => createTask({...input,owner:'   '}));
});
test('groups by status and puts the earliest deadline first', () => {
  const a = createTask(input);
  const b = {...a, due:'2026-12-01'};
  const c = {...a, stage:2};
  assert.deepEqual(columns([a,c,b]), [[b,a],[],[c]]);
});
const {deadlineLabel, filterTasks} = require('./board');
test('editing preserves progress', () => {
  const edited = createTask({...input, priority:'High'}, {stage:1});
  assert.equal(edited.stage,1);
  assert.equal(edited.priority,'High');
});
test('completed tasks never appear overdue or due today', () => {
  const t = createTask(input);
  assert.equal(deadlineLabel(t,t.due),'Due today');
  assert.equal(deadlineLabel(t,'2026-12-10'),'Overdue');
  for (const date of [t.due,'2026-12-10']) assert.equal(deadlineLabel({...t,stage:2},date),'');
});
test('combined search matches legacy tasks with no priority', () => {
  const old = {...input, stage:0};
  const tasks = [old, {...old, priority:'High'}, {...old,stage:2}];
  assert.deepEqual(filterTasks(tasks,' ALEX ','Medium','Overdue','2026-12-10'),[old]);
  assert.equal(filterTasks(tasks,'copy','','',input.due).length,3);
  assert.equal(filterTasks(tasks,'unknown','','',input.due).length,0);
});
