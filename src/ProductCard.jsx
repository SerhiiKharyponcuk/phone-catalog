import React from 'react';
import { asset } from './catalog';

export default function ProductCard({ product, favorite, inBag, onFavorite, onBag }) {
  return (
    <article className="card">
      <div className="product-photo" data-product={product.id}>
        <img src={asset(product.image)} alt="" />
      </div>
      <h3>{product.name}</h3>
      <div className="prices"><strong>{product.price}</strong>{product.oldPrice && <del>{product.oldPrice}</del>}</div>
      <dl>{Object.entries(product.specs).map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}</dl>
      <div className="card-actions">
        <button className="primary" aria-pressed={inBag} onClick={onBag}>{inBag ? 'Added to cart' : 'Add to cart'}</button>
        <button className="icon-button" aria-label="Favorite" aria-pressed={favorite} onClick={onFavorite}>
          <img src={asset('imgIconsFavouritesHeartLike')} alt="" />
        </button>
      </div>
    </article>
  );
}
