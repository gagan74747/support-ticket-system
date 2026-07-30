const request = require('supertest');
const app = require('../src/app');
const db = require('../src/db/connection');

describe('Status State Machine Integration Tests', () => {
  let ticketId;

  beforeEach(async () => {
    // Reset DB to seed state before each test
    await db.seed.run();

    // Create a fresh test ticket starting in 'Open' status
    const [id] = await db('tickets').insert({
      title: 'State Machine Test Ticket',
      description: 'Testing valid and invalid status transitions',
      priority: 'Medium',
      status: 'Open',
      created_by: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
    ticketId = id;
  });

  // ==========================================
  // VALID TRANSITIONS
  // ==========================================
  describe('Valid Status Transitions', () => {
    test('Open -> In Progress should succeed', async () => {
      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'In Progress' });

      expect(res.statusCode).toBe(200);
      expect(res.body.ticket.status).toBe('In Progress');
    });

    test('Open -> Cancelled should succeed', async () => {
      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'Cancelled' });

      expect(res.statusCode).toBe(200);
      expect(res.body.ticket.status).toBe('Cancelled');
    });

    test('In Progress -> Resolved should succeed', async () => {
      // First move Open -> In Progress
      await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'In Progress' });

      // Then move In Progress -> Resolved
      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'Resolved' });

      expect(res.statusCode).toBe(200);
      expect(res.body.ticket.status).toBe('Resolved');
    });

    test('In Progress -> Cancelled should succeed', async () => {
      await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'In Progress' });

      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'Cancelled' });

      expect(res.statusCode).toBe(200);
      expect(res.body.ticket.status).toBe('Cancelled');
    });

    test('Resolved -> Closed should succeed', async () => {
      // Open -> In Progress -> Resolved
      await request(app).patch(`/api/tickets/${ticketId}/status`).send({ status: 'In Progress' });
      await request(app).patch(`/api/tickets/${ticketId}/status`).send({ status: 'Resolved' });

      // Resolved -> Closed
      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'Closed' });

      expect(res.statusCode).toBe(200);
      expect(res.body.ticket.status).toBe('Closed');
    });
  });

  // ==========================================
  // INVALID TRANSITIONS (REJECTED BY BACKEND)
  // ==========================================
  describe('Invalid Status Transitions (Must be rejected with 422)', () => {
    test('Open -> Resolved should be rejected', async () => {
      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'Resolved' });

      expect(res.statusCode).toBe(422);
      expect(res.body.error).toContain('Invalid status transition');
      expect(res.body.allowedTransitions).toEqual(['In Progress', 'Cancelled']);
    });

    test('Open -> Closed should be rejected', async () => {
      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'Closed' });

      expect(res.statusCode).toBe(422);
      expect(res.body.error).toContain('Invalid status transition');
    });

    test('Resolved -> In Progress (backwards) should be rejected', async () => {
      await request(app).patch(`/api/tickets/${ticketId}/status`).send({ status: 'In Progress' });
      await request(app).patch(`/api/tickets/${ticketId}/status`).send({ status: 'Resolved' });

      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'In Progress' });

      expect(res.statusCode).toBe(422);
      expect(res.body.error).toContain('Invalid status transition');
      expect(res.body.allowedTransitions).toEqual(['Closed']);
    });

    test('Closed -> any state (terminal state) should be rejected', async () => {
      await request(app).patch(`/api/tickets/${ticketId}/status`).send({ status: 'In Progress' });
      await request(app).patch(`/api/tickets/${ticketId}/status`).send({ status: 'Resolved' });
      await request(app).patch(`/api/tickets/${ticketId}/status`).send({ status: 'Closed' });

      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'Open' });

      expect(res.statusCode).toBe(422);
      expect(res.body.allowedTransitions).toEqual([]);
    });

    test('Cancelled -> any state (terminal state) should be rejected', async () => {
      await request(app).patch(`/api/tickets/${ticketId}/status`).send({ status: 'Cancelled' });

      const res = await request(app)
        .patch(`/api/tickets/${ticketId}/status`)
        .send({ status: 'In Progress' });

      expect(res.statusCode).toBe(422);
      expect(res.body.allowedTransitions).toEqual([]);
    });
  });
});
