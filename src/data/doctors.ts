// Вымышленные демонстрационные профили. Не являются реальными специалистами.
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  education: string;
  experience: string;
  schedule: string;
}

const demo = '[демо] Данные будут заменены';

export const doctors: Doctor[] = [
  { id: 'aliya', name: 'Алия Садыкова', specialty: 'Стоматолог-терапевт', bio: 'Лечение кариеса и восстановление зубов с сохранением природных тканей.', education: demo, experience: demo, schedule: 'Пн, Ср, Пт 10:00–18:00' },
  { id: 'arman', name: 'Арман Нурланов', specialty: 'Стоматолог-хирург', bio: 'Удаление зубов и хирургические вмешательства после предварительного обследования.', education: demo, experience: demo, schedule: 'Вт, Чт, Сб 10:00–18:00' },
  { id: 'dana', name: 'Дана Ахметова', specialty: 'Стоматолог-ортодонт', bio: 'Исправление прикуса и подбор ортодонтических систем.', education: demo, experience: demo, schedule: 'Пн–Пт 12:00–20:00' },
  { id: 'timur', name: 'Тимур Исмаилов', specialty: 'Стоматолог-ортопед', bio: 'Протезирование и планирование несъёмных конструкций.', education: demo, experience: demo, schedule: 'Ср, Пт, Сб 10:00–18:00' },
  { id: 'aigerim', name: 'Айгерим Касымова', specialty: 'Детский стоматолог', bio: 'Бережное лечение детей и знакомство со стоматологом без стресса.', education: demo, experience: demo, schedule: 'Пн–Сб 09:00–15:00' },
  { id: 'ruslan', name: 'Руслан Абдрахманов', specialty: 'Стоматолог-терапевт', bio: 'Терапевтическое лечение и профессиональная гигиена полости рта.', education: demo, experience: demo, schedule: 'Вт, Чт, Сб 12:00–20:00' },
];
