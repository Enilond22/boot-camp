// src/middleware/logger.js
// Логер запитів

const logger = (req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
};

module.exports = logger;
