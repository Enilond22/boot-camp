// Налаштування (src/config.js) — всі порти та посилання тут

require('dotenv').config();

module.exports = {
  // Якщо в .env немає порту, то беремо 3000. Простіше не придумаєш.
  PORT: process.env.PORT || 3000,
  
  // Основне джерело даних. Сайт Ради. 
  // TODO: Подумати про парсинг Reyestr пізніше.
  RADA_BASE_URL: 'https://zakon.rada.gov.ua/laws/show/',
  
  // Важливо: 10 секунд таймауту, бо сайт Ради буває дуже тупить!
  FETCH_TIMEOUT: 10000, 
  
  // Для майбутньої бази даних. Поки що просто лежить тут.
  DATABASE_URL: process.env.DATABASE_URL
};
