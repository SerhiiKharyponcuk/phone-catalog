import React, { useState } from 'react';
import { asset } from './catalog';
import { ProductActions } from './ProductCard';
import ProductSection from './ProductSection';
import './ProductPage.css';

const finishes = {
  black: '#292929',
  blue: '#37617e',
  coral: '#fa7268',
  deeppurple: '#655b72',
  gold: '#fcdbc1',
  graphite: '#515152',
  green: '#aee1cd',
  midnight: '#232a31',
  midnightgreen: '#5f7170',
  pink: '#faddd7',
  purple: '#c6bbdc',
  red: '#d52a3b',
  rosegold: '#edc0b9',
  sierrablue: '#a7c1d9',
  silver: '#f0f0f0',
  skyblue: '#bad1e2',
  spaceblack: '#403e3d',
  spacegray: '#4c4c4c',
  starlight: '#faf0e6',
  white: '#f8f8f6',
  yellow: '#ffe681',
};

function Gallery({ product }) {
  // Локальний стан потрібен тільки галереї. Зберігаємо номер фото,
  // а адресу великого зображення щоразу беремо з масиву за цим номером.
  const [selected, setSelected] = useState(0);
  const images = product.details?.images?.length ? product.details.images : [product.image];

  return (
    <div className="detail-gallery">
      {images.length > 1 && (
        <div className="detail-thumbnails" role="group" aria-label="Product photos">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Photo ${index + 1} of ${images.length}`}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <img src={asset(image)} alt="" />
            </button>
          ))}
        </div>
      )}
      <img key={images[selected]} className="detail-photo" src={asset(images[selected])} alt={product.name} />
    </div>
  );
}

function VariantPicker({ product, products }) {
  const { details, category } = product;
  if (!details) return null;

  // Кожна комбінація кольору й пам’яті має власний URL та ціну.
  // Фільтруємо товари з каталогу, щоб кожне посилання вело на наявну модель.
  const variants = products.filter((item) => item.details?.namespaceId === details.namespaceId);
  const colors = variants.filter((item) => item.details.capacity === details.capacity);
  const capacities = variants.filter((item) => item.details.color === details.color);

  return (
    <div className="detail-options">
      <div className="detail-option-group">
        <span>Available colors</span>
        <div className="detail-choices">
          {colors.map((variant) => {
            const { color } = variant.details;
            const finish = color.toLowerCase().replace(/[ -]/g, '');
            return (
              <a
                key={variant.id}
                href={`#/${category}/${variant.id}`}
                aria-current={product.id === variant.id ? 'true' : undefined}
                className="detail-swatch"
                style={{ backgroundColor: finishes[finish] ?? color }}
                aria-label={color}
                title={color}
              />
            );
          })}
        </div>
      </div>
      <div className="detail-option-group">
        <span>{category === 'accessories' ? 'Select size' : 'Select capacity'}</span>
        <div className="detail-choices">
          {capacities.map((variant) => (
            <a
              key={variant.id}
              href={`#/${category}/${variant.id}`}
              aria-current={product.id === variant.id ? 'true' : undefined}
              className="detail-size"
            >
              {variant.specs.Capacity}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Specifications({ rows }) {
  return (
    <dl className="detail-specs">
      {Object.entries(rows).map(
        ([label, value]) =>
          value && (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ),
      )}
    </dl>
  );
}

function Navigation({ product }) {
  const category = product.category;
  const categoryName = category[0].toUpperCase() + category.slice(1);

  function goBack() {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.hash = '/' + category;
    }
  }

  return (
    <>
      <div role="navigation" aria-label="Breadcrumbs" className="detail-path">
        <a href="#/" aria-label="Home">
          <img src={asset('homeIcon')} alt="" />
        </a>
        <img src={asset('breadcrumbArrow')} alt="" />
        <a href={'#/' + category}>{categoryName}</a>
        <img src={asset('breadcrumbArrow')} alt="" />
        <span aria-current="page">{product.name}</span>
      </div>
      <button className="detail-back" type="button" onClick={goBack}>
        <img src={asset('backIcon')} alt="" />
        Back
      </button>
    </>
  );
}

// Пропси передають дані вниз, а функції onFavorite та onBag повідомляють
// батьківський компонент про дію. Картка й сторінка бачать один і той самий кошик.
export default function ProductPage({
  product,
  products,
  renderCard,
  favorite,
  inBag,
  onFavorite,
  onBag,
}) {
  const { details, specs } = product;
  const summary = {
    Screen: specs.Screen,
    Resolution: details?.resolution,
    Processor: details?.processor,
    RAM: specs.RAM,
  };
  const specifications = {
    ...summary,
    [product.category === 'accessories' ? 'Case size' : 'Built in memory']: specs.Capacity,
    Camera: details?.camera,
    Zoom: details?.zoom,
    Cell: details?.cell?.join(', '),
  };

  // Достатньо однієї пропозиції від кожної моделі, навіть якщо є різні кольори.
  const related = [];
  const shown = new Set([details?.namespaceId ?? product.id]);
  for (const item of products) {
    const model = item.details?.namespaceId ?? item.id;
    if (item.category !== product.category || shown.has(model)) continue;
    shown.add(model);
    related.push(item);
    if (related.length === 8) break;
  }

  return (
    <main className="container product-page">
      <Navigation product={product} />
      <h1>{product.name}</h1>
      <div className="detail-overview">
        {/* Інший key дає новій моделі власну галерею з першим фото. */}
        <Gallery key={product.id} product={product} />
        <div className="detail-purchase">
          <span className="detail-id">ID: {product.number}</span>
          <VariantPicker product={product} products={products} />
          <div className="detail-price">
            <strong>{product.price}</strong>
            {product.oldPrice && <del>{product.oldPrice}</del>}
          </div>
          <ProductActions
            favorite={favorite}
            inBag={inBag}
            onFavorite={onFavorite}
            onBag={onBag}
            heartIcon="productHeart"
          />
          <Specifications rows={summary} />
        </div>
      </div>
      <div className="detail-description">
        <section>
          <h2>About</h2>
          <div className="detail-copy">
            <h3>Display</h3>
            <p>
              The {specs.Screen} display has a resolution of {details.resolution} pixels.
            </p>
          </div>
          <div className="detail-copy">
            <h3>Performance</h3>
            <p>
              This model pairs the {details.processor} chip with {specs.RAM} of RAM.
              {product.category !== 'accessories' &&
                ' It comes with ' + specs.Capacity + ' of built-in storage.'}
            </p>
          </div>
        </section>
        <section>
          <h2>Tech specs</h2>
          <Specifications rows={specifications} />
        </section>
      </div>
      {related.length > 0 && (
        <ProductSection title="You may also like" id="related" key={product.id}>
          {related.map(renderCard)}
        </ProductSection>
      )}
    </main>
  );
}
