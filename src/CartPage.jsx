import React, { useRef } from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { asset, productUrl } from './catalog';

export function EmptyState({ children }) {
  return (
    <div className="empty">
      <p>{children}</p>
      <a className="primary" href="#/phones">
        Shop phones
      </a>
    </div>
  );
}

function CartItem({ product, quantity, onChange }) {
  return (
    <li className="cart-item">
      <button onClick={() => onChange(0)} aria-label={'Remove ' + product.name}>
        <img src={asset('remove')} alt="" />
      </button>
      <a className="cart-product" href={productUrl(product)}>
        <img src={asset(product.image)} alt="" />
        {product.name}
      </a>
      <div className="quantity">
        <button
          disabled={quantity === 1}
          onClick={() => onChange(quantity - 1)}
          aria-label="Decrease quantity"
        >
          <img src={asset('minus')} alt="" />
        </button>
        <span key={quantity}>{quantity}</span>
        <button onClick={() => onChange(quantity + 1)} aria-label="Increase quantity">
          <img src={asset('plus')} alt="" />
        </button>
      </div>
      <strong>${product.amount * quantity}</strong>
    </li>
  );
}

export default function CartPage({ items, count, onChange, onClear }) {
  const dialog = useRef(null);
  // Бібліотека відстежує позиції рядків і плавно зсуває їх після видалення.
  const [listRef] = useAutoAnimate({ duration: 220 });
  // Сума залежить від кількості. Обчислюємо її під час рендера, щоб вона завжди була актуальною.
  const total = items.reduce((sum, item) => sum + item.product.amount * item.quantity, 0);

  return (
    <main className="container cart-page">
      <button
        className="detail-back"
        onClick={() => (window.history.length > 1 ? history.back() : (location.hash = '/'))}
      >
        <img src={asset('backIcon')} alt="" />
        Back
      </button>
      <h1>Cart</h1>
      {!count ? (
        <EmptyState>Your cart is empty.</EmptyState>
      ) : (
        <div className="cart-layout">
          <ul ref={listRef} className="cart-list">
            {items.map(({ product, quantity }) => (
              <CartItem
                key={product.id}
                product={product}
                quantity={quantity}
                onChange={(value) => onChange(product.id, value)}
              />
            ))}
          </ul>
          <div className="cart-summary">
            <h2 aria-live="polite">${total}</h2>
            <p>
              Total for {count} {count === 1 ? 'item' : 'items'}
            </p>
            <button className="primary" onClick={() => dialog.current.showModal()}>
              Checkout
            </button>
          </div>
          <dialog ref={dialog} aria-labelledby="checkout-title">
            <h2 id="checkout-title">Demo checkout</h2>
            <p>
              Finish this practice order for ${total} and clear the cart? No payment will be taken.
            </p>
            <form method="dialog">
              <button>Cancel</button>
              <button className="primary" onClick={onClear}>
                Finish demo
              </button>
            </form>
          </dialog>
        </div>
      )}
    </main>
  );
}
