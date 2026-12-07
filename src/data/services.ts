export type ServiceCategory = 'Терапия' | 'Хирургия' | 'Ортодонтия' | 'Эстетическая' | 'Детская';

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  price: number;
  description: string;
}

export const serviceCategories: ServiceCategory[] = ['Терапия', 'Хирургия', 'Ортодонтия', 'Эстетическая', 'Детская'];

export const services: Service[] = [
  { id: 'consult', title: 'Консультация стоматолога', category: 'Терапия', price: 5000, description: 'Осмотр, обсуждение жалоб и предварительный план визита.' },
  { id: 'diagnostics', title: 'Диагностика и рентген', category: 'Терапия', price: 5000, description: 'Осмотр и снимки, необходимые для оценки состояния зубов.' },
  { id: 'caries', title: 'Лечение кариеса', category: 'Терапия', price: 20000, description: 'Удаление поражённых тканей и восстановление зуба пломбой.' },
  { id: 'canals', title: 'Лечение корневых каналов', category: 'Терапия', price: 30000, description: 'Обработка и пломбирование корневых каналов.' },
  { id: 'cleaning', title: 'Профессиональная чистка зубов', category: 'Терапия', price: 25000, description: 'Удаление налёта и зубного камня, полировка.' },
  { id: 'extraction', title: 'Удаление зубов', category: 'Хирургия', price: 15000, description: 'Удаление зуба с предварительным осмотром и рентгеном.' },
  { id: 'implant', title: 'Имплантация зубов', category: 'Хирургия', price: 180000, description: 'Установка импланта. План и сроки определяет врач после обследования.' },
  { id: 'braces', title: 'Установка брекетов', category: 'Ортодонтия', price: 150000, description: 'Исправление прикуса и положения зубов. Стоимость зависит от системы.' },
  { id: 'prosthetics', title: 'Протезирование зубов', category: 'Ортодонтия', price: 80000, description: 'Коронки и конструкции по индивидуальному плану.' },
  { id: 'whitening', title: 'Отбеливание зубов', category: 'Эстетическая', price: 60000, description: 'Профессиональное отбеливание с оценкой состояния эмали.' },
  { id: 'veneers', title: 'Установка виниров', category: 'Эстетическая', price: 100000, description: 'Тонкие керамические накладки для эстетики улыбки.' },
  { id: 'kids', title: 'Детская стоматология', category: 'Детская', price: 10000, description: 'Бережный осмотр и лечение с учётом возраста ребёнка.' },
];
