import assets from './data/assets.json';
import records from './data/products.json';
import models from './data/models.json';

// BASE_URL залишає посилання робочими й у підпапці GitHub Pages.
export function asset(key) {
  const path = assets[key] ? 'assets/' + assets[key] : key;
  return import.meta.env.BASE_URL + path;
}

export const categories = [
  { id: 'phones', label: 'Mobile phones', image: 'imgImage5', color: '#6d6474' },
  { id: 'tablets', label: 'Tablets', image: 'imgImage14', color: '#8d8d92' },
  { id: 'accessories', label: 'Accessories', image: 'imgImage13', color: '#973d5f' },
];

function withUnits(value) {
  return value.replace(/(\d)([a-z])/i, '$1 $2');
}

// Готуємо дані один раз. Суму рахуємо числами, знак долара додаємо для показу.
export const products = records.map((item) => {
  const model = models[item.model];
  return {
    ...item,
    amount: item.price,
    price: '$' + item.price,
    oldPrice: item.fullPrice > item.price ? '$' + item.fullPrice : null,
    image: item.images[0],
    specs: {
      Screen: item.screen,
      Capacity: withUnits(item.capacity),
      RAM: withUnits(item.ram),
    },
    details: {
      ...model,
      namespaceId: item.model,
      images: item.images,
      capacity: item.capacity,
      color: item.color,
    },
  };
});

export const productUrl = (product) => '#/' + product.category + '/' + product.id;
