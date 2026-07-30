const request = require('supertest');
const app = require('../src/app');
const db = require('../src/db/connection');

describe('Tickets API Endpoint Integration Tests', () => {

  describe('GET /api/tickets', () => {
    test('should return list of all tickets', async () => {
      const res = await request(app).get('/api/tickets');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });

    test('should search tickets by keyword query ?q=', async () => {
      const res = await request(app).get('/api/tickets?q=login');
      expect(res.statusCode).toBe(200);
      expect(res.body.length).toBe(1);
      expect(res.body[0].title).toContain('Login');
    });

    test('should filter tickets by status ?status=', async () => {
      const res = await request(app).get('/api/tickets?status=Open');
      expect(res.statusCode).toBe(200);
      expect(res.body.every(t => t.status === 'Open')).toBe(true);
    });
  });

  describe('GET /api/tickets/:id', () => {
    test('should return ticket detail with creator, assignee, and comments', async () => {
      const res = await request(app).get('/api/tickets/1');
      expect(res.statusCode).toBe(200);
      expect(res.body.id).toBe(1);
      expect(res.body.creator_name).toBeDefined();
      expect(Array.isArray(res.body.comments)).toBe(true);
      expect(Array.isArray(res.body.validNextStatuses)).toBe(true);
    });

    test('should return 404 for non-existent ticket', async () => {
      const res = await request(app).get('/api/tickets/99999');
      expect(res.statusCode).toBe(404);
      expect(res.body.error).toBe('Ticket not found');
    });
  });

  describe('POST /api/tickets', () => {
    test('should create a new ticket with valid data', async () => {
      const newTicketData = {
        title: 'New Automated Test Ticket',
        description: 'Testing ticket creation API',
        priority: 'High',
        created_by: 1,
        assigned_to: 2
      };

      const res = await request(app)
        .post('/api/tickets')
        .send(newTicketData);

      expect(res.statusCode).toBe(201);
      expect(res.body.title).toBe(newTicketData.title);
      expect(res.body.status).toBe('Open');
      expect(res.body.priority).toBe('High');
    });

    test('should reject creation if title or description is missing', async () => {
      const res = await request(app)
        .post('/api/tickets')
        .send({ created_by: 1 });

      expect(res.statusCode).toBe(400);
      expect(res.body.error).toBe('Validation Failed');
    });
  });

  describe('PUT /api/tickets/:id', () => {
    test('should update ticket fields (title, priority, assignee)', async () => {
      const res = await request(app)
        .put('/api/tickets/1')
        .send({
          title: 'Updated Login Page Bug Title',
          priority: 'Critical',
          assigned_to: 3
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.title).toBe('Updated Login Page Bug Title');
      expect(res.body.priority).toBe('Critical');
      expect(res.body.assigned_to).toBe(3);
    });
  });
});
