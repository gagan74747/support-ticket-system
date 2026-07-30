const express = require('express');
const router = express.Router({ mergeParams: true });
const db = require('../db/connection');
const { validateCommentCreate } = require('../middleware/validation');

/**
 * GET /api/tickets/:id/comments
 * Fetch comments for a specific ticket
 */
router.get('/', async (req, res, next) => {
  try {
    const ticketId = req.params.id || req.baseUrl.split('/')[3];

    const ticket = await db('tickets').where('id', ticketId).first();
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    const comments = await db('comments')
      .leftJoin('users', 'comments.created_by', 'users.id')
      .select(
        'comments.*',
        'users.name as author_name',
        'users.email as author_email',
        'users.role as author_role'
      )
      .where('comments.ticket_id', ticketId)
      .orderBy('comments.created_at', 'asc');

    res.json(comments);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/tickets/:id/comments
 * Add a comment to a specific ticket
 */
router.post('/', validateCommentCreate, async (req, res, next) => {
  try {
    const ticketId = req.params.id || req.baseUrl.split('/')[3];
    const { message, created_by } = req.body;

    // Check ticket exists
    const ticket = await db('tickets').where('id', ticketId).first();
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    // Check user exists
    const user = await db('users').where('id', created_by).first();
    if (!user) {
      return res.status(400).json({ error: `User ID ${created_by} does not exist` });
    }

    const now = new Date().toISOString();
    const [id] = await db('comments').insert({
      ticket_id: ticketId,
      message: message.trim(),
      created_by,
      created_at: now
    });

    // Touch ticket's updated_at timestamp
    await db('tickets').where('id', ticketId).update({ updated_at: now });

    const newComment = await db('comments')
      .leftJoin('users', 'comments.created_by', 'users.id')
      .select(
        'comments.*',
        'users.name as author_name',
        'users.email as author_email',
        'users.role as author_role'
      )
      .where('comments.id', id)
      .first();

    res.status(201).json(newComment);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
