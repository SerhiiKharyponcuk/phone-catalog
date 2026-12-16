import React, { useRef, useState } from 'react';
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
    <picture>
      <source media="(max-width: 639px)" srcSet={asset('mobileLogoMark')} />
      <img src={asset('imgImage15')} width="12" height="17" alt="" />
    </picture>
  </a>;
}

function Arrow({ direction, disabled, onClick }) {
  const left = direction === 'left';
  return <button className="arrow" type="button" disabled={disabled} onClick={onClick}
    aria-label={left ? 'Previous' : 'Next'}>
    <img src={asset(left ? 'imgIconsChevronArrowLeft' : 'imgIconsChevronArrowRight')} alt="" />
  </button>;
}

function ProductSection({ title, id, children }) {
  const row = useRef(null);
  const [offset, setOffset] = useState(0);
  function move(direction) {
    const list = row.current;
    const step = list.children[1].offsetLeft - list.children[0].offsetLeft;
    list.scrollBy({ left: direction * step, behavior: 'smooth' });
  }
  return <section className="section" id={id}>
    <div className="section-heading">
      <h2>{title}</h2>
      <div className="arrows">
        <Arrow direction="left" disabled={offset <= 0} onClick={() => move(-1)} />
        <Arrow direction="right" onClick={() => move(1)} />
      </div>
    </div>
    <div className="product-grid" ref={row} onScroll={(event) => setOffset(event.currentTarget.scrollLeft)}>
      {children}
    </div>
  </section>;
}

export default function App() {
  const [favorites, setFavorites] = useState([]);
  const [bag, setBag] = useState([]);
  const [panel, setPanel] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function toggle(setItems, id) {
    setItems((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }

  function renderProducts(title, items, id) {
    return <ProductSection title={title} id={id}>
        {items.map((product) => <ProductCard key={product.id} product={product}
          favorite={favorites.includes(product.id)} inBag={bag.includes(product.id)}
          onFavorite={() => toggle(setFavorites, product.id)} onBag={() => toggle(setBag, product.id)} />)}
    </ProductSection>;
  }

  return <>
    <header id="home" className={menuOpen ? 'header menu-open' : 'header'}>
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
      <button className="menu-toggle" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <img src={asset('menu')} alt="" />
      </button>
    </header>
    <main className="container">
      {panel && <section className="selection" aria-label={panel === 'bag' ? 'Shopping bag' : 'Favorites'}>
        <h2>{panel === 'bag' ? 'Shopping bag' : 'Favorites'}</h2>
        {(panel === 'bag' ? bag : favorites).length ? <ul>
          {products.filter(({ id }) => (panel === 'bag' ? bag : favorites).includes(id)).map(({ id, name }) => <li key={id}>{name}</li>)}
        </ul> : <p>No items yet.</p>}
      </section>}
      <h1>Welcome to Nice Gadgets store!</h1>
      <div className="hero">
        <Arrow direction="left" disabled />
        <a className="banner" href="#new-models" aria-label="Shop the iPhone 14 Pro">
          <picture>
            <source media="(max-width: 639px)" srcSet={asset('mobileBanner')} />
            <img src={asset('imgBanner')} alt="Now available in our store. iPhone 14 Pro." />
          </picture>
        </a>
        <Arrow direction="right" disabled />
        <div className="banner-dots" aria-hidden="true">
          {['imgGroup18', 'imgGroup19', 'imgGroup20'].map((dot) => <img key={dot} src={asset(dot)} alt="" />)}
        </div>
      </div>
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
    <footer><div className="container footer">
      <Logo />
      <div className="footer-links">
        <a href="https://github.com/SerhiiKharyponcuk/phone-catalog">Github</a>
        <span>Contacts</span>
        <span>Rights</span>
      </div>
      <a href="#home">Back to top <img src={asset('imgIconsChevronArrowRight')} alt="" /></a>
    </div></footer>
  </>;
}
