import React from 'react';
import { asset, productUrl } from './catalog';

// Однакові кнопки в картці та на сторінці товару отримують ті самі обробники.
export function ProductActions({
  favorite,
  inBag,
  onFavorite,
  onBag,
  heartIcon = 'imgIconsFavouritesHeartLike',
}) {
  return (
    <div className="card-actions">
      <button className="primary" aria-pressed={inBag} onClick={onBag}>
        {inBag ? 'Added to cart' : 'Add to cart'}
      </button>
      <button
        className="icon-button"
        aria-label="Favourite"
        aria-pressed={favorite}
        onClick={onFavorite}
      >
        <img src={asset(favorite ? 'filledHeart' : heartIcon)} alt="" />
      </button>
    </div>
  );
}

export default function ProductCard({ product, ...actions }) {
  const url = productUrl(product);
  return (
    <article className="card">
      <a
        href={url}
        className="product-photo"
        data-product={product.frame}
        aria-label={product.name}
      >
        <img src={asset(product.image)} alt="" />
      </a>
      <h3>
        <a href={url}>{product.name}</a>
      </h3>
      <div className="prices">
        <strong>{product.price}</strong>
        {product.oldPrice && <del>{product.oldPrice}</del>}
      </div>
      <dl>
        {Object.entries(product.specs).map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <ProductActions {...actions} />
    </article>
  );
}
