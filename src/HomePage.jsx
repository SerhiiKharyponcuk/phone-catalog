import React, { useState, useRef } from 'react';
import ProductSection, { Arrow } from './ProductSection';
import { asset, categories, products, productUrl } from './catalog';

const featured = products.filter((product) => product.frame);
const otherModels = products.filter((product) => !product.frame);
const newModels = [
  ...featured.slice(0, 4),
  ...otherModels.filter((item) => item.year >= 2021).slice(0, 8),
];
const deals = [...featured.slice(4), ...otherModels.filter((item) => item.oldPrice).slice(0, 8)];

const slides = [
  { name: 'iPhone 14 Pro', url: productUrl(featured[0]), image: 'imgBanner' },
  {
    name: 'iPad Pro',
    url: '#/tablets',
    image: 'img/tablets/apple-ipad-pro-11-2021/spacegray/00.webp',
  },
  {
    name: 'Apple Watch',
    url: '#/accessories',
    image: products.find((p) => p.model === 'apple-watch-se').image,
  },
];

function Banner() {
  // Номер слайда потрібен лише банеру, тому стан залишається в цьому компоненті.
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const slide = slides[index];

  function move(step) {
    setIndex((current) => (current + step + slides.length) % slides.length);
  }

  function swipe(event) {
    const distance = startX.current - event.changedTouches[0].clientX;
    if (Math.abs(distance) > 48) move(distance > 0 ? 1 : -1);
  }

  return (
    <section className="hero" aria-label="Featured gadgets">
      <Arrow direction="left" onClick={() => move(-1)} />
      <a
        className="banner"
        href={slide.url}
        aria-label={'Shop ' + slide.name}
        onTouchStart={(event) => {
          startX.current = event.touches[0].clientX;
        }}
        onTouchEnd={swipe}
      >
        {index === 0 ? (
          <picture>
            <source media="(max-width: 639px)" srcSet={asset('mobileBanner')} />
            <img src={asset(slide.image)} alt="Now available in our store. iPhone 14 Pro." />
          </picture>
        ) : (
          <div key={slide.name} className="promotion">
            <div>
              <strong>{slide.name}</strong>
              <span>Shop now</span>
            </div>
            <img src={asset(slide.image)} alt="" />
          </div>
        )}
      </a>
      <Arrow direction="right" onClick={() => move(1)} />
      <div className="banner-dots">
        {slides.map(({ name }, position) => (
          <button
            key={name}
            onClick={() => setIndex(position)}
            aria-label={name}
            aria-pressed={position === index}
          >
            <img src={asset(position === index ? 'imgGroup18' : 'imgGroup19')} alt="" />
          </button>
        ))}
      </div>
    </section>
  );
}

export default function HomePage({ renderCard }) {
  return (
    <main className="container home">
      <h1>Welcome to Nice Gadgets store!</h1>
      <Banner />
      <ProductSection title="Brand new models" id="new-models">
        {newModels.map(renderCard)}
      </ProductSection>
      <section className="section">
        <h2>Shop by category</h2>
        <div className="categories">
          {categories.map(({ id, image, label, color }) => (
            <a href={'#/' + id} key={id}>
              <div className={'category-photo ' + id} style={{ backgroundColor: color }}>
                <img src={asset(image)} alt="" />
              </div>
              <h3>{label}</h3>
              <p>{products.filter((product) => product.category === id).length} models</p>
            </a>
          ))}
        </div>
      </section>
      <ProductSection title="Hot prices" id="hot-prices">
        {deals.map(renderCard)}
      </ProductSection>
    </main>
  );
}
