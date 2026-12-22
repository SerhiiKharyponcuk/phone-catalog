import React, { useEffect, useState } from 'react';
import { asset, categories } from './catalog';

function Logo({ small }) {
  return (
    <a className="logo" href="#/" aria-label="Nice Gadgets home">
      <picture className="wordmark">
        {small && <source media="(max-width: 1199px)" srcSet={asset('mobileLogo')} />}
        <img src={asset('imgNiceGadgets')} alt="Nice Gadgets" />
      </picture>
      <picture className="logo-hand">
        {small && <source media="(max-width: 1199px)" srcSet={asset('mobileLogoMark')} />}
        <img src={asset('imgImage15')} alt="" />
      </picture>
    </a>
  );
}

export function Header({ page, favoriteCount, itemCount }) {
  const [open, setOpen] = useState(false);
  const links = [{ id: '', label: 'Home' }, ...categories];
  useEffect(() => {
    function close(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  function current(id) {
    return page === id ? 'page' : undefined;
  }

  return (
    <header
      className={open ? 'header menu-open' : 'header'}
      onClick={(event) => {
        if (event.target.closest('a')) setOpen(false);
      }}
    >
      <Logo small />
      <nav aria-label="Main navigation">
        {links.map(({ id }) => (
          <a key={id} href={'#/' + id} aria-current={current(id)}>
            {id || 'Home'}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a
          href="#/favourites"
          aria-label={'Favourites, ' + favoriteCount}
          aria-current={current('favourites')}
        >
          <picture>
            <source media="(max-width: 1199px)" srcSet={asset('tabletHeart')} />
            <img src={asset('imgIconsFavouritesHeartLike')} alt="" />
          </picture>
          {favoriteCount > 0 && <span key={favoriteCount}>{favoriteCount}</span>}
        </a>
        <a href="#/cart" aria-label={'Cart, ' + itemCount} aria-current={current('cart')}>
          <img src={asset('imgGroup17')} alt="" />
          {itemCount > 0 && <span key={itemCount}>{itemCount}</span>}
        </a>
      </div>
      <button
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <img src={asset(open ? 'closeMenu' : 'menu')} alt="" />
      </button>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="container footer">
        <Logo />
        <div className="footer-links">
          <div className="footer-resources">
            <a href="https://github.com/SerhiiKharyponcuk/phone-catalog">Github</a>
            <a href="./lesson.html" target="_blank" rel="noopener">Learn React</a>
          </div>
          <a href="https://github.com/SerhiiKharyponcuk">Contacts</a>
          <a href="#/rights">Rights</a>
        </div>
        <button className="back-to-top" onClick={() => window.scrollTo(0, 0)}>
          Back to top <img src={asset('imgIconsChevronArrowRight')} alt="" />
        </button>
      </div>
    </footer>
  );
}
