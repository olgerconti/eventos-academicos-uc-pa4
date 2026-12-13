function errorHandler(err, req, res, next) {
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err.message);
  const status = err.status || 500;
  const message = err.status ? err.message : 'Error interno del servidor';
  res.status(status).json({ message });
}

module.exports = errorHandler;