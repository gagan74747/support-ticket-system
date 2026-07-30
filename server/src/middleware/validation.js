const { isValidTransition } = require('../models/statusMachine');

const VALID_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

/**
 * Validates ticket creation body
 */
function validateTicketCreate(req, res, next) {
  const { title, description, priority, created_by, assigned_to } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    errors.push('Title is required and cannot be empty');
  } else if (title.trim().length > 200) {
    errors.push('Title cannot exceed 200 characters');
  }

  if (!description || typeof description !== 'string' || description.trim().length === 0) {
    errors.push('Description is required and cannot be empty');
  }

  if (priority && !VALID_PRIORITIES.includes(priority)) {
    errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(', ')}`);
  }

  if (!created_by) {
    errors.push('created_by (user ID) is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation Failed', details: errors });
  }

  next();
}

/**
 * Validates ticket update body (title, description, priority, assigned_to)
 */
function validateTicketUpdate(req, res, next) {
  const { title, description, priority } = req.body;
  const errors = [];

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      errors.push('Title cannot be empty');
    } else if (title.trim().length > 200) {
      errors.push('Title cannot exceed 200 characters');
    }
  }

  if (description !== undefined) {
    if (typeof description !== 'string' || description.trim().length === 0) {
      errors.push('Description cannot be empty');
    }
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(', ')}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation Failed', details: errors });
  }

  next();
}

/**
 * Validates comment creation
 */
function validateCommentCreate(req, res, next) {
  const { message, created_by } = req.body;
  const errors = [];

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    errors.push('Comment message is required and cannot be empty');
  }

  if (!created_by) {
    errors.push('created_by (user ID) is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation Failed', details: errors });
  }

  next();
}

module.exports = {
  validateTicketCreate,
  validateTicketUpdate,
  validateCommentCreate
};
