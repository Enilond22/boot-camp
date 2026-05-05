// ОБРОБКА ПОМИЛОК (src/middleware/errorHandler.js) — ЛОВИТЬ ВСІ КРАШІ ТА ПРОБЛЕМИ

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  
  // В консоль виводжу все як є, щоб бачити де я нафакапив.
  console.error(`Помилка: ${err.message}`);
  console.error(err.stack); // Тільки для дебагу!
  
  res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Щось зламалося всередині. Треба фіксити!'
  });
};

module.exports = errorHandler;
