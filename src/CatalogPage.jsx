import React from 'react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { asset } from './catalog';
import './CatalogPage.css';

const categoryLabels = {
  phones: 'Phones',
  tablets: 'Tablets',
  accessories: 'Accessories',
};

const sortOptions = [
  { value: 'newest', label: 'Newest', compare: (a, b) => b.year - a.year },
  { value: 'name', label: 'Alphabetically', compare: (a, b) => a.name.localeCompare(b.name) },
  { value: 'price', label: 'Cheapest', compare: (a, b) => a.amount - b.amount },
];

const pageSizes = [4, 8, 16, 32];

export function Breadcrumbs({ label }) {
  return (
    <nav className="catalog-breadcrumbs" aria-label="Breadcrumb">
      <a href="#/" aria-label="Home">
        <img src={asset('homeIcon')} alt="" />
      </a>
      <img src={asset('breadcrumbArrow')} alt="" />
      <span aria-current="page">{label}</span>
    </nav>
  );
}

export function CatalogGrid({ children }) {
  // Сталі key карток дозволяють відстежити товар під час сортування.
  const [gridRef] = useAutoAnimate({ duration: 240 });
  return <div ref={gridRef} className="catalog-grid">{children}</div>;
}

function Pagination({ page, pageCount, pageUrl }) {
  if (pageCount <= 1) return null;

  // У макеті поміщається чотири номери. Зсуваємо їх разом з активною сторінкою.
  const first = Math.max(1, Math.min(page - 1, pageCount - 3));
  const numbers = Array.from({ length: Math.min(4, pageCount) }, (_, index) => first + index);

  return (
    <nav className="catalog-pagination" aria-label="Pagination">
      <a
        href={page > 1 ? pageUrl(page - 1) : undefined}
        aria-disabled={page === 1}
        aria-label="Previous page"
      >
        <img src={asset('imgIconsChevronArrowLeft')} alt="" />
      </a>
      {numbers.map((number) => (
        <a
          key={number}
          href={pageUrl(number)}
          aria-current={number === page ? 'page' : undefined}
          aria-label={`Page ${number}`}
        >
          {number}
        </a>
      ))}
      <a
        href={page < pageCount ? pageUrl(page + 1) : undefined}
        aria-disabled={page === pageCount}
        aria-label="Next page"
      >
        <img src={asset('imgIconsChevronArrowRight')} alt="" />
      </a>
    </nav>
  );
}

export default function CatalogPage({ category, products, renderCard, query = '' }) {
  // Параметри з адреси відновлюють вибір після перезавантаження й натискання «Назад».
  const params = new URLSearchParams(query);
  const sort = sortOptions.find((option) => option.value === params.get('sort')) ?? sortOptions[0];
  const perPage = pageSizes.find((size) => size === Number(params.get('perPage'))) ?? 16;
  const pageCount = Math.ceil(products.length / perPage);
  const requestedPage = Number(params.get('page'));
  const page = Number.isInteger(requestedPage)
    ? Math.max(1, Math.min(requestedPage, pageCount))
    : 1;

  // sort() змінює масив. Копія зберігає початковий порядок товарів у батьківському компоненті.
  const sortedProducts = [...products].sort(sort.compare);
  const start = (page - 1) * perPage;
  const visibleProducts = sortedProducts.slice(start, start + perPage);

  function pageUrl(number) {
    return `#/${category}?sort=${sort.value}&perPage=${perPage}&page=${number}`;
  }

  function changeFilter(event) {
    // Зміна сортування чи кількості товарів повертає нас на першу сторінку.
    params.set(event.target.name, event.target.value);
    params.delete('page');
    window.location.hash = `#/${category}?${params}`;
  }

  const label = categoryLabels[category];

  return (
    <main className="container catalog-page">
      <Breadcrumbs label={label} />
      <h1>{category === 'phones' ? 'Mobile phones' : label}</h1>
      <p className="catalog-page__count">
        {products.length} {products.length === 1 ? 'model' : 'models'}
      </p>
      <div className="catalog-filters">
        <label>
          Sort by
          <select name="sort" value={sort.value} onChange={changeFilter}>
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <img src={asset('dropdownArrow')} alt="" />
        </label>
        <label>
          Items on page
          <select name="perPage" value={perPage} onChange={changeFilter}>
            {pageSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <img src={asset('dropdownArrow')} alt="" />
        </label>
      </div>
      <CatalogGrid>{visibleProducts.map(renderCard)}</CatalogGrid>
      <Pagination page={page} pageCount={pageCount} pageUrl={pageUrl} />
    </main>
  );
}
