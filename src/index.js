// ГОЛОВНИЙ ФАЙЛ (src/index.js) — ТУТ ЗАПУСКАЄТЬСЯ ВЕСЬ СЕРВЕР

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const config = require('./config');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const apiRouter = require('./routes');

const app = express();

// --- БЕЗПЕКА ТА ІНШІ ШТУКИ ---
// Поставив Helmet, щоб хоч якийсь захист був "з коробки". 
// В майбутньому треба перевірити чи не блокує він щось зайве.
app.use(helmet());
app.use(cors());

// Потрібно, щоб сервер розумів JSON-дані
app.use(express.json()); 

// Мій логер, щоб бачити в консолі що відбувається (хто куди заходить).
// Middleware для логування запитів
app.use(logger);

// Маршрутизація
app.use('/api', apiRouter);

// Головний маршрут для перевірки стану сервера
app.get('/', (req, res) => {
  res.json({
    name: 'Law Analyse API',
    status: 'Operational',
    note: 'Student project'
  });
});

// Обробка помилок
app.use(errorHandler);

// Запуск сервера
const PORT = config.PORT || 3000;
app.listen(PORT, () => {
  console.log(`---`);
  console.log(`Сервер працює на порту ${PORT}`);
  console.log(`Тестувати тут: http://localhost:${PORT}/api/v1/laws`);
  console.log(`---`);
});

module.exports = app;
