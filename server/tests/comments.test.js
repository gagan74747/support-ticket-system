const request = require('supertest');
const app = require('../src/app');
const db = require('../src/db/connection');

describe('Comments API Integration Tests', () => {

  test('GET /api/tickets/:id/comments should return comments for ticket', async () => {
    const res = await request(app).get('/api/tickets/1/comments');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0].author_name).toBeDefined();
  });

  test('POST /api/tickets/:id/comments should add a comment to ticket', async () => {
    const res = await request(app)
      .post('/api/tickets/1/comments')
      .send({
        message: 'This is a new test comment added via API',
        created_by: 1
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('This is a new test comment added via API');
    expect(res.body.author_name).toBeDefined();
  });

  test('POST comment with missing message should be rejected', async () => {
    const res = await request(app)
      .post('/api/tickets/1/comments')
      .send({ created_by: 1 });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Validation Failed');
  });
});
