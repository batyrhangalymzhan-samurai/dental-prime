# DENTAL PRIME — демонстрационный сайт стоматологии

## Запуск
    npm install
    npm run dev

## Сборка
    npm run build

## Публикация на Vercel
Импортируйте проект в Vercel. Настройки берутся из vercel.json.

## Адаптация под клиента
1. src/config/clinic.ts — название, слоган, телефон, WhatsApp, Instagram, адрес, график, ссылка на карту.
2. src/data/services.ts — услуги и цены.
3. src/data/doctors.ts — врачи.
4. Фото положите в public/images и замените блоки в Hero и About.
5. Цвета меняются в tailwind.config.js.

Пока поле whatsapp пустое, форма работает в демонстрационном режиме и показывает предпросмотр сообщения.
По умолчанию сайт закрыт от индексации (noindex, robots.txt).
