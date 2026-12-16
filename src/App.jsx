import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { asset, products } from './catalog';

const categories = [
  { id: 'phones', label: 'Mobile phones', count: 95, image: 'imgImage5', color: '#6d6474' },
  { id: 'tablets', label: 'Tablets', count: 24, image: 'imgImage14', color: '#8d8d92' },
  { id: 'accessories', label: 'Accessories', count: 100, image: 'imgImage13', color: '#973d5f' },
];

function Logo() {
  return <a className="logo" href="#home" aria-label="Nice Gadgets home">
    <img src={asset('imgNiceGadgets')} alt="Nice Gadgets" />
    <img src={asset('imgImage15')} width="12" height="17" alt="" />
  </a>;
}

export default function App() {
  const [favorites, setFavorites] = useState([]);
  const [bag, setBag] = useState([]);
  const [panel, setPanel] = useState(null);

  function toggle(setItems, id) {
    setItems((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }

  function renderProducts(title, items, id) {
    return <section className="section" id={id}>
      <h2>{title}</h2>
      <div className="product-grid">
        {items.map((product) => <ProductCard key={product.id} product={product}
          favorite={favorites.includes(product.id)} inBag={bag.includes(product.id)}
          onFavorite={() => toggle(setFavorites, product.id)} onBag={() => toggle(setBag, product.id)} />)}
      </div>
    </section>;
  }

  return <>
    <header id="home" className="header">
      <Logo />
      <nav aria-label="Main navigation">
        <a href="#home" aria-current="page">Home</a>
        {categories.map(({ id }) => <a key={id} href={'#' + id}>{id}</a>)}
      </nav>
      <div className="header-actions">
        <button aria-pressed={panel === 'favorites'} onClick={() => setPanel(panel === 'favorites' ? null : 'favorites')} aria-label="Favorites">
          <img src={asset('imgIconsFavouritesHeartLike')} alt="" />{favorites.length || ''}
        </button>
        <button aria-pressed={panel === 'bag'} onClick={() => setPanel(panel === 'bag' ? null : 'bag')} aria-label="Shopping bag">
          <img src={asset('imgGroup17')} alt="" />{bag.length || ''}
        </button>
      </div>
    </header>
    <main className="container">
      {panel && <section className="selection" aria-label={panel === 'bag' ? 'Shopping bag' : 'Favorites'}>
        <h2>{panel === 'bag' ? 'Shopping bag' : 'Favorites'}</h2>
        {(panel === 'bag' ? bag : favorites).length ? <ul>
          {products.filter(({ id }) => (panel === 'bag' ? bag : favorites).includes(id)).map(({ id, name }) => <li key={id}>{name}</li>)}
        </ul> : <p>No items yet.</p>}
      </section>}
      <h1>Welcome to Nice Gadgets store!</h1>
      <a className="banner" href="#new-models" aria-label="Shop the iPhone 14 Pro">
        <img src={asset('imgBanner')} alt="Now available in our store. iPhone 14 Pro." />
      </a>
      {renderProducts('Brand new models', products.slice(0, 4), 'new-models')}
      <section className="section">
        <h2>Shop by category</h2>
        <div className="categories">
          {categories.map(({ id, image, label, count, color }) => <article id={id} key={id}>
            <div className={'category-photo ' + id} style={{ backgroundColor: color }}>
              <img src={asset(image)} alt="" />
            </div>
            <h3>{label}</h3>
            <p>{count} models</p>
          </article>)}
        </div>
      </section>
      {renderProducts('Hot prices', products.slice(4), 'hot-prices')}
    </main>
    <footer><div className="container footer"><Logo /><a href="#home">Back to top <img src={asset('imgIconsChevronArrowRight')} alt="" /></a></div></footer>
  </>;
}
