import { shopReducer } from './shopReducer';

export const tasks = [
  {
    title: 'Додай товар в обране',
    intro:
      'Серце передає id товару. Reducer вирішує, додати цей id чи прибрати. Одна дія має працювати в обох напрямках.',
    action: "{ type: 'favorite/toggle', id: 'silver' }",
    hint: 'Збережи результат state.favorites.includes(action.id). У гілці видалення залиш усі id, крім вибраного. Для додавання розгорни попередній масив через ... і допиши id.',
    expected:
      'Натисни серце двічі. Спершу воно має стати червоним, потім знову порожнім. Кошик має зберегтися.',
  },
  {
    title: 'Запиши кількість',
    intro:
      'Один товар має один запис у кошику. Кнопка передає кінцеву кількість, тому повторне значення 2 має залишити дві одиниці.',
    action: "{ type: 'cart/set', id: 'silver', quantity: 2 }",
    hint: 'Зроби копію за допомогою const cart = { ...state.cart }. Ключ приходить під час кліку, тому звертайся до cart[action.id]. Новий стан має містити цю копію.',
    expected: 'Натисни Add to cart і плюс. Для двох телефонів за $999 побачиш $1998.',
  },
  {
    title: 'Прибери товар із кошика',
    intro:
      'Коли кількість дорівнює нулю, запис треба видалити. Інакше підрахунок ключів покаже зайву позицію.',
    action: "{ type: 'cart/set', id: 'silver', quantity: 0 }",
    hint: 'У тому самому case додай if перед записом кількості. Виконай delete cart[action.id] на копії, коли action.quantity <= 0. Присвоєння кількості перенеси в else.',
    expected:
      'Зменш кількість з 1 до 0. Ключ товару має зникнути з cart, а інші товари залишитися.',
  },
  {
    title: 'Очисть кошик',
    intro:
      'Після навчального оформлення замовлення вміст кошика зникає. Збережені сердечка мають залишитися.',
    action: "{ type: 'cart/clear' }",
    hint: 'Спочатку розгорни попередній стан у новий об’єкт, потім перевизнач тільки поле cart. У JavaScript останнє значення ключа перемагає.',
    expected: 'Додай товар в обране й у кошик. Натисни «Очистити». Серце має залишитися активним.',
  },
  {
    title: 'Дай компонентам спільний стан',
    intro:
      'useReducer повертає стан і функцію dispatch. Provider передає їх усім вкладеним компонентам, а useShop читає найближчий Context.',
    action: 'const [state, dispatch] = useReducer(…)',
    hint: 'Виконай 5а, 5б і 5в у ShopProvider.jsx. Для JSX використай value={{ state, dispatch }}. Зовнішні дужки відкривають вираз JSX, внутрішні створюють об’єкт.',
    expected:
      'Додай товар до кошика в режимі Context. Відкрий навчальну вітрину і перевір лічильник кошика в шапці.',
  },
  {
    title: 'Збережи стан після оновлення',
    intro:
      'Reducer має лише розрахувати новий стан. Запис у браузер виконує useEffect після рендера. Початкове значення читаємо ще до першого запису.',
    action: 'useReducer(shopReducer, initialState, readState)',
    hint: 'У readState використай getItem(storageKey) і JSON.parse. Для запису у useEffect потрібні setItem, JSON.stringify(state) і залежність [state]. Оброби помилку читання та порожній запис.',
    expected:
      'Додай телефон до обраного й кошика, онови вкладку. Переконайся, що обидві зміни відновилися.',
  },
];

// Незалежні приклади для кожної вправи. Заморожування ловить спробу змінити вхідні дані.
function run(action, favorites = ['gold'], cart = { gold: 3 }) {
  const before = Object.freeze({ favorites: Object.freeze(favorites), cart: Object.freeze(cart) });
  return shopReducer(before, action);
}

export function checkReducer(step) {
  try {
    const toggle = { type: 'favorite/toggle', id: 'silver' };
    const set = { type: 'cart/set', id: 'silver', quantity: 2 };
    const both = { gold: 3, silver: 1 };
    if (step === 0) {
      const first = run(toggle);
      const again = run(toggle, first.favorites, first.cart);
      return (
        first.favorites.length === 2 &&
        first.favorites.includes('silver') &&
        again.favorites.length === 1 &&
        again.favorites[0] === 'gold' &&
        again.cart.gold === 3
      );
    }
    if (step === 1) {
      const next = run(set, ['gold'], both);
      return (
        next.cart.silver === 2 &&
        next.cart.gold === 3 &&
        next.favorites[0] === 'gold' &&
        run(set).cart.silver === 2
      );
    }
    if (step === 2) {
      return [0, -1].every((quantity) => {
        const next = run({ ...set, quantity }, ['gold'], both);
        return !('silver' in next.cart) && next.cart.gold === 3 && next.favorites[0] === 'gold';
      });
    }
    const next = run({ type: 'cart/clear' });
    return Object.keys(next.cart).length === 0 && next.favorites[0] === 'gold';
  } catch (error) {
    return 'Перевір, чи повертаєш новий об’єкт із полями cart і favorites. ' + error.message;
  }
}
