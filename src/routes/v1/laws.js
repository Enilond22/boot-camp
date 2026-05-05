// РОУТИ ДЛЯ ЗАКОНІВ (src/routes/v1/laws.js) — ТУТ ЕНДПОІНТИ ДЛЯ API

const express = require('express');
const fetchService = require('../../services/fetchService');

const router = express.Router();

// Тимчасове сховище для законів
const laws = [];

/**
 * Отримати список усіх завантажених законів
 */
router.get('/', (req, res) => {
  res.json({
    status: 'success',
    total: laws.length,
    data: laws
  });
});

/**
 * Завантажити новий закон за його ID
 */
router.post('/import', async (req, res, next) => {
  const { lawId } = req.body;

  if (!lawId) {
    return res.status(400).json({ error: 'Потрібно вказати ID закону (наприклад, 2345-20)' });
  }

  try {
    // Викликаємо сервіс для завантаження тексту з сайту
    const html = await fetchService.fetchLawHtml(lawId);

    const newLaw = {
      id: lawId,
      title: `Закон ${lawId}`, // Парсинг назви зробимо у наступному спринті
      importedAt: new Date(),
      contentLength: html.length
    };

    laws.push(newLaw);

    res.status(201).json({
      status: 'success',
      message: 'Закон імпортовано',
      data: newLaw
    });
  } catch (error) {
    next(error); // Передаємо помилку далі
  }
});

module.exports = router;
