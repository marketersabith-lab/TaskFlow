const test = require('node:test');
const assert = require('node:assert/strict');
const {createTask, columns} = require('./board');
const input = {task:' Review copy ', owner:'Alex', due:'2026-12-09'};
test('new assignments start in To do', () => {
  assert.deepEqual(createTask(input), {...input, task:'Review copy', stage:0});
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
