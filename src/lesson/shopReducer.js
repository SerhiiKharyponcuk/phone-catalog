// Відкрий npm run lesson. Редагуй тільки ділянки з TODO.
// favorites містить id товарів. У cart ключ — id, значення — кількість.
// Приклад стану: { favorites: ['silver'], cart: { silver: 2, gold: 1 } }
export const initialState = { favorites: [], cart: {} };

// React викликає reducer з попереднім станом і дією від кнопки.
// Поверни новий стан. Початковий об’єкт має залишитися придатним для інших компонентів.
export function shopReducer(state, action) {
  switch (action.type) {
    case 'favorite/toggle': {
      // TODO 1. Знайди action.id у state.favorites через includes.
      // Якщо він є — прибери через filter. Інакше допиши в копію масиву.
      // Поверни { ...state, favorites: новийМасив } замість наступного рядка.
      return state;
    }

    case 'cart/set': {
      // TODO 2. Скопіюй state.cart. Запиши action.quantity за ключем action.id.
      // TODO 3. Якщо кількість <= 0, видали цей ключ із копії.
      // Інші товари та вибране мають зберегтися.
      return state;
    }

    case 'cart/clear': {
      // TODO 4. Очисти лише кошик. Подумай, що станеться з обраним,
      // якщо повернути initialState замість копії поточного state.
      return state;
    }

    default:
      return state;
  }
}
