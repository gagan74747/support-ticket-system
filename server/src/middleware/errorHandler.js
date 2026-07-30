/**
 * Centralized error handler middleware
 */
function errorHandler(err, req, res, next) {
  console.error('[Error Handler]:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    error: message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
}

/**
 * 404 handler for unknown routes
 */
function notFoundHandler(req, res, next) {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
}

module.exports = {
  errorHandler,
  notFoundHandler
};
