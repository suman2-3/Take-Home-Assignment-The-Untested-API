const service = require('../src/services/taskService');

beforeEach(() => {
  service._reset();
});

test('creates a task', () => {
  const task = service.create({ title: 'Test' });

  expect(task.title).toBe('Test');
  expect(task.status).toBe('todo');
});

test('filters correct status', () => {
  service.create({ title: 'A', status: 'todo' });
  service.create({ title: 'B', status: 'done' });

  const result = service.getByStatus('todo');

  expect(result.length).toBe(1);
});

test('assign task to user', () => {
  const task = service.create({ title: 'Task' });

  const updated = service.assignTask(task.id, 'Hardik');

  expect(updated.assignee).toBe('Hardik');
});

test('assign returns null for invalid task', () => {
  const result = service.assignTask('wrong-id', 'Hardik');

  expect(result).toBeNull();
});

test('assign throws error for empty assignee', () => {
  const task = service.create({ title: 'Task' });

  expect(() => {
    service.assignTask(task.id, '');
  }).toThrow();
});

test('filters by exact status (no partial match)', () => {
  service.create({ title: 'A', status: 'todo' });
  service.create({ title: 'B', status: 'done' });

  const result = service.getByStatus('do');

  expect(result.length).toBe(0); // should FAIL → bug
});

test('pagination page 1 returns first items', () => {
  for (let i = 0; i < 5; i++) {
    service.create({ title: `Task ${i}` });
  }

  const result = service.getPaginated(1, 2);

  expect(result[0].title).toBe('Task 0'); // may FAIL → bug
});

test('complete task should not change priority', () => {
  const task = service.create({ title: 'Task', priority: 'high' });

  const updated = service.completeTask(task.id);

  expect(updated.priority).toBe('high'); // should FAIL → bug
});

test('findById returns undefined for invalid id', () => {
  const result = service.findById('invalid');
  expect(result).toBeUndefined();
});

test('remove deletes task', () => {
  const task = service.create({ title: 'Task' });

  const result = service.remove(task.id);

  expect(result).toBe(true);
});

test('getAll returns all tasks', () => {
  service.create({ title: 'A' });
  service.create({ title: 'B' });

  const tasks = service.getAll();

  expect(tasks.length).toBe(2);
});

test('update task works', () => {
  const task = service.create({ title: 'Old' });

  const updated = service.update(task.id, { title: 'New' });

  expect(updated.title).toBe('New');
});

test('update returns null for invalid id', () => {
  const result = service.update('wrong', { title: 'X' });

  expect(result).toBeNull();
});

test('getStats counts correctly', () => {
  service.create({ title: 'A', status: 'todo' });
  service.create({ title: 'B', status: 'done' });

  const stats = service.getStats();

  expect(stats.todo).toBe(1);
  expect(stats.done).toBe(1);
});

test('getStats counts overdue tasks', () => {
  service.create({
    title: 'Late',
    status: 'todo',
    dueDate: '2000-01-01'
  });

  const stats = service.getStats();

  expect(stats.overdue).toBe(1);
});