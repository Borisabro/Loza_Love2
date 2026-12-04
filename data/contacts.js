/* ==========================================================================
   КОНТАКТЫ И НАСТРОЙКИ — data/contacts.js
   Мастерская «Солнечная лоза» • Наталья Аброскина (Новороссийск)
   ==========================================================================
   Это единственный файл, где живут все ваши контакты и ссылки.
   Меняйте только то, что внутри кавычек "".
   Если ссылка на мессенджер пустая (""), кнопка на сайте скроется сама.
   ========================================================================== */

window.SITE_CONFIG = {
  // Основная информация
  brandName: "Лоза с душой и светом",
  masterName: "Наталья Аброскина",
  city: "г. Новороссийск",
  tagline: "Практичные и уютные изделия из бумажной лозы ручной работы",
  masterPhoto: "images/site/nata.jpg",

  // Контакты мастера (реальные данные)
  phone: "+7 918 891-16-19",
  phoneDisplay: "+7 (918) 891-16-19",
  email: "79188911620@mail.ru",

  // Ссылки на мессенджеры и соцсети
  telegram: "https://t.me/@Vesta_nata",       // Ссылка на Telegram (для тестов или рабочая)
  whatsapp: "https://wa.me/79188911619",         // WhatsApp для быстрых сообщений и звонков
  max: "https://max.ru/79188911619",             // Профиль в MAX
  vk: "",                                        // Ссылка на ВК (если появится — вставьте)
  ok: "",                                        // Одноклассники (если появятся)

  // Доставка и самовывоз
  pickup: "Бесплатный самовывоз в г. Новороссийске по договорённости.",
  delivery: "Доставка по всей России: СДЭК, Почта России, Ozon, Wildberries (доставку оплачивает покупатель).",
  payment: "Оплата после согласования заказа переводом на карту (чек самозанятой по запросу).",
  schedule: "Отвечаю на сообщения ежедневно с 9:00 до 20:00"
};

// Автоматическая подстановка контактов на всех страницах
function applyContacts() {
  const c = window.SITE_CONFIG;
  if (!c) return;

  // Телефон
  document.querySelectorAll('[data-contact="phone"]').forEach(el => {
    el.href = "tel:" + c.phone.replace(/[^+\d]/g, "");
    el.textContent = c.phoneDisplay;
  });

  // Почта
  document.querySelectorAll('[data-contact="email"]').forEach(el => {
    el.href = "mailto:" + c.email;
    el.textContent = c.email;
  });

  // Город
  document.querySelectorAll('[data-contact="city"]').forEach(el => {
    el.textContent = c.city;
  });

  // Имя мастера
  document.querySelectorAll('[data-contact="master"]').forEach(el => {
    el.textContent = c.masterName;
  });

  // Мессенджеры
  const links = {
    'btn-telegram': c.telegram,
    'btn-whatsapp': c.whatsapp,
    'btn-max': c.max,
    'btn-vk': c.vk
  };

  for (const [id, url] of Object.entries(links)) {
    const el = document.getElementById(id);
    if (el) {
      if (!url || url.trim() === "") {
        el.style.display = "none";
      } else {
        el.href = url;
        el.style.display = "inline-flex";
      }
    }
  }
}

document.addEventListener("DOMContentLoaded", applyContacts);
