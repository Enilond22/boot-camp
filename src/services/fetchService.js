// СЕРВІС ЗАВАНТАЖЕННЯ (src/services/fetchService.js) — ВІДПОВІДАЄ ЗА РОБОТУ З ІНТЕРНЕТОМ

const axios = require('axios');
const config = require('../config');

class FetchService {
  /**
   * ТУТ Я СТЯГУЮ HTML З САЙТУ ВРУ.
   * Вибрав AXIOS, бо він просто зручніший за стандартні модулі Node.
   */
  async fetchLawHtml(lawId) {
    const url = `${config.RADA_BASE_URL}${lawId}`;
    
    try {
      console.log(`Завантажую дані з: ${url}`);
      
      const response = await axios.get(url, {
        timeout: config.FETCH_TIMEOUT,
        headers: {
          'Accept': 'text/html',
          // Додав фейковий User-Agent, щоб сайт нас не забанив як ботів.
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) StudentProjectBot/1.0'
        }
      });

      return response.data;
    } catch (error) {
      // Якщо щось пішло не так — виводимо помилку в консоль
      console.error(`Помилка при завантаженні ${lawId}:`, error.message);
      
      // Повідомлення для API
      throw new Error(`Упс! Не вдалося стягнути закон ${lawId}. Може ID кривий?`);
    }
  }
}

// Експортую вже готовий об'єкт, щоб всюди був один і той самий сервіс.
module.exports = new FetchService();
