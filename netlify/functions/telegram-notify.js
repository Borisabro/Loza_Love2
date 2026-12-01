// netlify/functions/telegram-notify.js
// Безопасная отправка уведомлений в Telegram без публикации токена бота на сайте

exports.handler = async (event) => {
  // Разрешаем только POST запросы
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  // Переменные окружения берутся из настроек Netlify
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        error: 'Telegram-бот ещё не настроен в переменных Netlify (TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID).' 
      })
    };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    const { name, contact, messenger, message, itemTitle } = data;

    let text = `☀️ <b>Новый заказ с сайта «Солнечная лоза»!</b>\n\n`;
    if (name) text += `👤 <b>Имя:</b> ${escapeHtml(name)}\n`;
    if (contact) text += `📞 <b>Контакт:</b> ${escapeHtml(contact)}\n`;
    if (messenger) text += `💬 <b>Удобная связь:</b> ${escapeHtml(messenger)}\n`;
    if (itemTitle) text += `🏷 <b>Изделие:</b> ${escapeHtml(itemTitle)}\n`;
    if (message) text += `📝 <b>Пожелания:</b>\n${escapeHtml(message)}\n`;
    
    const now = new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' });
    text += `\n⏰ <i>Время заявки: ${now} (МСК)</i>`;

    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: 'HTML'
      })
    });

    const resData = await response.json();
    if (!resData.ok) {
      return {
        statusCode: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: resData.description || 'Ошибка Telegram API' })
      };
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: true, message: 'Заявка успешно отправлена в Telegram!' })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message })
    };
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
