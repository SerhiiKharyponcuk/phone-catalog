import React, { useReducer, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../fonts.css';
import '../styles.css';
import { Storefront, useDemoShop } from '../App';
import { asset, products } from '../catalog';
import { ProductActions } from '../ProductCard';
import { ShopProvider, storageKey, useShop } from './ShopProvider';
import { initialState, shopReducer } from './shopReducer';
import { tasks, checkReducer } from './tasks';
import './lesson.css';

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(storageKey));
  } catch {
    return null;
  }
}

// Фіксуємо значення, яке було в браузері саме перед першим рендером.
const savedAtStart = readSaved();

function Practice() {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [preview, setPreview] = useState(false);
  const [demo, setDemo] = useState(true);
  const example = useDemoShop();

  // Перші чотири вправи можна перевіряти до створення Provider.
  const [localState, localDispatch] = useReducer(shopReducer, initialState);
  const context = useShop();
  const { state: practiceState, dispatch } = context ?? {
    state: localState,
    dispatch: localDispatch,
  };
  const state = demo ? { favorites: example.favorites, cart: example.cart } : practiceState;
  const [restored] = useState(
    () =>
      Boolean(savedAtStart) &&
      JSON.stringify(savedAtStart) === JSON.stringify(practiceState) &&
      Boolean(practiceState.favorites.length || Object.keys(practiceState.cart).length),
  );

  const task = tasks[step];
  const product = products[choice];
  const quantity = state.cart[product.id] ?? 0;
  const total = products.reduce((sum, item) => sum + item.amount * (state.cart[item.id] ?? 0), 0);
  const connected = Boolean(context) && typeof dispatch === 'function';
  const actions = demo
    ? example
    : {
        toggleFavorite: (id) => dispatch({ type: 'favorite/toggle', id }),
        changeQuantity: (id, quantity) => dispatch({ type: 'cart/set', id, quantity }),
        clearCart: () => dispatch({ type: 'cart/clear' }),
      };

  function selectTask(index) {
    setStep(index);
    setFeedback('');
  }

  function verify() {
    setDemo(false);
    if (step <= 3) {
      const result = checkReducer(step);
      if (typeof result === 'string') return setFeedback(result);
      setFeedback(
        result
          ? 'Перевірку пройдено. Спробуй дію на картці.'
          : 'Поки що результат інший. Звір стан із прикладом і відкрий підказку.',
      );
    } else if (step === 4) {
      const changed = practiceState.favorites.length || Object.keys(practiceState.cart).length;
      setFeedback(
        connected && changed
          ? 'Context підключено. Тепер перевір вітрину.'
          : 'Підключи Provider і натисни серце або Add to cart.',
      );
    } else {
      const stored = JSON.stringify(readSaved()) === JSON.stringify(practiceState);
      setFeedback(
        connected && restored && stored
          ? 'Стан відновлено після перезавантаження.'
          : 'Зміни кошик, онови вкладку і знову перевір крок 6.',
      );
    }
  }

  if (preview) {
    return (
      <>
        <button className="return-lesson" onClick={() => setPreview(false)}>
          ← До вправи
        </button>
        <Storefront favorites={state.favorites} cart={state.cart} {...actions} />
      </>
    );
  }

  return (
    <main className="lesson">
      <header className="lesson-bar">
        <a href="./" aria-label="Відкрити основний магазин">
          <img src={asset('imgNiceGadgets')} alt="Nice Gadgets" />
        </a>
        <span>Практикум React</span>
        <a href="./">До магазину ↗</a>
      </header>
      <h1>Глобальний стан магазину</h1>
      <div className="lesson-layout">
        <div className="lesson-task">
          <nav aria-label="Вправи">
            {tasks.map(({ title }, index) => (
              <button
                key={title}
                aria-label={title}
                aria-current={index === step ? 'step' : undefined}
                onClick={() => selectTask(index)}
              >
                {index + 1}
              </button>
            ))}
          </nav>
          <h2>{task.title}</h2>
          <code className="file-location">
            src/lesson/{step < 4 ? 'shopReducer.js' : 'ShopProvider.jsx'} · TODO {step + 1}
          </code>
          <p>{task.intro}</p>
          <pre>{task.action}</pre>
          <details key={step}>
            <summary>Підказка</summary>
            <p>{task.hint}</p>
          </details>
          <h3>Як перевірити</h3>
          <p>{task.expected}</p>
          <div className="lesson-controls">
            <button className="primary" onClick={verify}>
              Перевірити код
            </button>
            {step < 5 && <button onClick={() => selectTask(step + 1)}>Далі →</button>}
          </div>
          <p role="status">{feedback}</p>
        </div>
        <aside className="sandbox">
          <div className="sandbox-bar">
            <div className="mode-toggle">
              <button aria-pressed={demo} onClick={() => setDemo(true)}>
                Зразок
              </button>
              <button aria-pressed={!demo} onClick={() => setDemo(false)}>
                Мій код
              </button>
            </div>
            <button onClick={() => setChoice(choice === 0 ? 2 : 0)}>Змінити товар ⇄</button>
          </div>
          <div className="sample">
            <img src={asset(product.image)} alt="" />
            <div>
              <h3>{product.name}</h3>
              <strong>{product.price}</strong>
            </div>
          </div>
          <ProductActions
            favorite={state.favorites.includes(product.id)}
            inBag={quantity > 0}
            onFavorite={() => actions.toggleFavorite(product.id)}
            onBag={() => actions.changeQuantity(product.id, quantity ? 0 : 1)}
          />
          <div className="sandbox-bar">
            <div className="quantity">
              <button
                disabled={!quantity}
                aria-label="Зменшити"
                onClick={() => actions.changeQuantity(product.id, quantity - 1)}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                aria-label="Збільшити"
                onClick={() => actions.changeQuantity(product.id, quantity + 1)}
              >
                +
              </button>
            </div>
            <button onClick={actions.clearCart}>Очистити</button>
            <strong>${total}</strong>
          </div>
          <h3>Поточний стан</h3>
          <pre aria-live="polite">{JSON.stringify(state, null, 2)}</pre>
          <button className="preview-store" onClick={() => setPreview(true)}>
            Відкрити навчальну вітрину →
          </button>
          <p className="mode-tip">
            {demo
              ? 'Спробуй кнопки й простеж, як змінюється стан. Для власної реалізації запусти npm run lesson локально.'
              : connected
                ? 'Вітрина отримує стан із твого Context.'
                : 'Тут працює твій reducer. До виконання TODO відповідні кнопки залишають стан без змін.'}
          </p>
        </aside>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <ShopProvider>
    <Practice />
  </ShopProvider>,
);
