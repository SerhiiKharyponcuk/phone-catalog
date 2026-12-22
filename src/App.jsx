import React, { useEffect, useState } from 'react';
import { products, categories } from './catalog';
import HomePage from './HomePage';
import { Header, Footer } from './Layout';
import CatalogPage, { Breadcrumbs, CatalogGrid } from './CatalogPage';
import ProductPage from './ProductPage';
import ProductCard from './ProductCard';
import CartPage, { EmptyState } from './CartPage';
import './shop.css';
import './motion.css';

function useRoute() {
  // Усе після # читає React. Після оновлення сторінки GitHub Pages знову відкриє index.html.
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    function navigate() {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  const [path, query] = hash.replace(/^#\/?/, '').split('?');
  const [page, id] = path.split('/');
  return { page, id, query };
}

// Базова версія тримає стан у спільному батьківському компоненті.
// На уроці в src/lesson перенесемо ці рішення в reducer і Context.
export function useDemoShop() {
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});

  function toggleFavorite(id) {
    // React передає останню версію масиву. Повертаємо новий масив для кожної зміни.
    setFavorites((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );
  }

  function changeQuantity(id, quantity) {
    setCart((previous) => {
      const next = { ...previous };
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return next;
    });
  }

  return { favorites, cart, toggleFavorite, changeQuantity, clearCart: () => setCart({}) };
}

export default function App() {
  const shop = useDemoShop();
  return <Storefront {...shop} />;
}

// Цю саму вітрину підключаємо до вашого Context у режимі уроку.
export function Storefront({ favorites, cart, toggleFavorite, changeQuantity, clearCart }) {
  const { page, id, query } = useRoute();

  // У картці та на сторінці товару кнопки відображають один і той самий стан.
  function actionsFor(product) {
    const { id } = product;
    return {
      favorite: favorites.includes(id),
      inBag: Boolean(cart[id]),
      onFavorite: () => toggleFavorite(id),
      onBag: () => changeQuantity(id, cart[id] ? 0 : 1),
    };
  }

  function renderCard(product) {
    return <ProductCard key={product.id} product={product} {...actionsFor(product)} />;
  }

  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const category = categories.find((item) => item.id === page);
  const selected = products.find((item) => item.id === id && item.category === page);

  function renderPage() {
    if (!page) return <HomePage renderCard={renderCard} />;
    if (selected) {
      return (
        <ProductPage
          key={selected.id}
          product={selected}
          products={products}
          renderCard={renderCard}
          {...actionsFor(selected)}
        />
      );
    }
    if (category && !id) {
      const matches = products.filter((product) => product.category === page);
      return (
        <CatalogPage
          key={page}
          category={page}
          products={matches}
          renderCard={renderCard}
          query={query}
        />
      );
    }
    if (page === 'favourites') {
      const saved = products.filter((product) => favorites.includes(product.id));
      return (
        <main className="container catalog-page">
          <Breadcrumbs label="Favourites" />
          <h1>Favourites</h1>
          <p className="catalog-page__count">
            {saved.length} {saved.length === 1 ? 'item' : 'items'}
          </p>
          {saved.length ? (
            <CatalogGrid>{saved.map(renderCard)}</CatalogGrid>
          ) : (
            <EmptyState>Tap the heart on a product to save it here.</EmptyState>
          )}
        </main>
      );
    }
    if (page === 'cart') {
      const items = Object.entries(cart).map(([id, quantity]) => ({
        product: products.find((product) => product.id === id),
        quantity,
      }));
      return <CartPage items={items} count={count} onChange={changeQuantity} onClear={clearCart} />;
    }
    if (page === 'rights') {
      return (
        <main className="container catalog-page">
          <Breadcrumbs label="Rights" />
          <h1>Rights</h1>
          <p>
            Nice Gadgets is a React learning project. Prices and specifications are for practice.
          </p>
          <p>
            Product data, photos and Mont fonts come from the{' '}
            <a className="credit" href="https://github.com/mate-academy/react_phone-catalog">
              Mate Academy catalog
            </a>
            .
          </p>
        </main>
      );
    }
    return (
      <main className="container catalog-page">
        <h1>Page not found</h1>
        <a href="#/">Back to home</a>
      </main>
    );
  }

  return (
    <>
      <Header
        key={'header-' + page}
        page={page}
        favoriteCount={favorites.length}
        itemCount={count}
      />
      {renderPage()}
      <Footer />
    </>
  );
}
