const express = require('express');
const router = express.Router();
const db = require('../db/connection');

/**
 * GET /api/users
 * Returns list of seeded users for creator/assignee selection
 */
router.get('/', async (req, res, next) => {
  try {
    const users = await db('users').select('*').orderBy('name', 'asc');
    res.json(users);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/users/:id
 * Fetch single user
 */
router.get('/:id', async (req, res, next) => {
  try {
    const user = await db('users').where('id', req.params.id).first();
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
