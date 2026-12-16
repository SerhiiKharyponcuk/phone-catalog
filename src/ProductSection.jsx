import React, { useEffect, useRef, useState } from 'react';
import { asset } from './catalog';

export function Arrow({ direction, disabled, onClick }) {
  const left = direction === 'left';
  const icon = left ? 'imgIconsChevronArrowLeft' : 'imgIconsChevronArrowRight';
  return (
    <button
      className="arrow"
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={left ? 'Previous' : 'Next'}
    >
      <img src={asset(disabled ? 'imgIconsChevronArrowRight1' : icon)} alt="" />
    </button>
  );
}

export default function ProductSection({ title, id, children }) {
  // ref дає доступ до DOM-елемента. Стан потрібен лише для доступності стрілок.
  const row = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const list = row.current;
    function updateArrows() {
      setAtStart(list.scrollLeft <= 1);
      setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
    }
    const observer = new ResizeObserver(updateArrows);
    observer.observe(list);
    list.addEventListener('scroll', updateArrows);
    return () => {
      observer.disconnect();
      list.removeEventListener('scroll', updateArrows);
    };
  }, []);

  function move(direction) {
    const list = row.current;
    if (list.children.length < 2) return;
    const step = list.children[1].offsetLeft - list.children[0].offsetLeft;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollBy({ left: direction * step, behavior: reduced ? 'instant' : 'smooth' });
  }

  return (
    <section className="section" id={id} aria-label={title}>
      <div className="section-heading">
        <h2>{title}</h2>
        <div className="arrows">
          <Arrow direction="left" disabled={atStart} onClick={() => move(-1)} />
          <Arrow direction="right" disabled={atEnd} onClick={() => move(1)} />
        </div>
      </div>
      <div className="product-grid" ref={row}>
        {children}
      </div>
    </section>
  );
}
