// Единый конфиг клиники. Меняйте данные здесь — весь сайт обновится.
export const clinic = {
  name: 'DENTAL PRIME',
  slogan: 'Современная стоматология. Забота о каждой улыбке.',
  city: 'Алматы, Казахстан',
  address: 'Адрес уточняется',
  phone: '+77055755098',
  phoneDisplay: '+7 (705) 575-50-98',
  whatsapp: '77055755098',           // номер без + и пробелов
  instagram: 'https://instagram.com/',
  mapUrl: '',                      // ссылка для iframe (Google Maps или 2ГИС)
  hours: 'Пн–Сб: 09:00–20:00',
  workStart: 9,
  workEnd: 20,
  demoMode: true,
};

export const isWhatsAppConfigured = clinic.whatsapp.length > 0;
