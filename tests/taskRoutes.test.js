const request = require('supertest');
const app = require('../src/app');
const service = require('../src/services/taskService');

beforeEach(() => {
  service._reset();
});

describe('PATCH /tasks/:id/assign', () => {

  test('assigns task successfully', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Test Task' });

    const id = createRes.body.id;

    const res = await request(app)
      .patch(`/tasks/${id}/assign`)
      .send({ assignee: 'Suman' });

    expect(res.status).toBe(200);
    expect(res.body.assignee).toBe('Suman');
    expect(res.body.id).toBe(id);
  });

  test('returns 404 for invalid task', async () => {
    const res = await request(app)
      .patch('/tasks/wrong-id/assign')
      .send({ assignee: 'Suman' });

    expect(res.status).toBe(404);
  });

  test('returns 400 for empty assignee', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Task' });

    const id = createRes.body.id;

    const res = await request(app)
      .patch(`/tasks/${id}/assign`)
      .send({ assignee: '' });

    expect(res.status).toBe(400);
  });

  // ✅ NEW: missing assignee field
  test('returns 400 if assignee is missing', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Task' });

    const id = createRes.body.id;

    const res = await request(app)
      .patch(`/tasks/${id}/assign`)
      .send({}); // no assignee

    expect(res.status).toBe(400);
  });

  // ✅ NEW: trims assignee value
  test('trims assignee before saving', async () => {
    const createRes = await request(app)
      .post('/tasks')
      .send({ title: 'Task' });

    const id = createRes.body.id;

    const res = await request(app)
      .patch(`/tasks/${id}/assign`)
      .send({ assignee: '  Suman  ' });

    expect(res.status).toBe(200);
    expect(res.body.assignee).toBe('Suman');
  });

});