export const COLORS = {
  primary: '#000000',
  secondary: '#FFFFFF',
  accent: '#FF6321', // Bold orange for energy
  neutral: '#F5F5F5',
};

export const CATEGORIES = [
  { name: 'Электроника', slug: 'electronics' },
  { name: 'Одежда', slug: 'clothing' },
  { name: 'Дом и сад', slug: 'home-garden' },
  { name: 'Автотовары', slug: 'automotive' },
];

export const CALCULATOR_DEFAULTS = {
  deliveryTypes: [
    { name: 'Авиа (Быстро)', rate: 8, days: '7-12' },
    { name: 'Авто (Стандарт)', rate: 3, days: '15-25' },
    { name: 'Море (Эконом)', rate: 1.5, days: '35-50' },
  ],
  margin: 0.15, // 15% default margin
};
