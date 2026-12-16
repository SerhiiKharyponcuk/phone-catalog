import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { initialState, shopReducer } from './shopReducer';

export const storageKey = 'nice-gadgets:lesson:v1';
const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  // TODO 5а. Заміни два рядки нижче одним викликом useReducer.
  // Перший аргумент — shopReducer, другий — initialState.
  const state = initialState;
  const dispatch = () => {};

  // TODO 6. Збережи state у localStorage всередині useEffect із залежністю [state].
  // Передай readState третім аргументом useReducer для відновлення при старті.

  // TODO 5б. Обгорни children у ShopContext.Provider.
  // У value передай об’єкт із двома полями — state і dispatch.
  return <>{children}</>;
}

export function useShop() {
  // TODO 5в. Поверни результат useContext(ShopContext).
  // Поки тут null, практикум показує окрему пісочницю для кроків 1–4.
  return null;
}

function readState(fallback) {
  // TODO 6. Прочитай localStorage за storageKey. Якщо запис порожній
  // або JSON пошкоджений, поверни fallback. Для помилок використай try/catch.
  return fallback;
}
