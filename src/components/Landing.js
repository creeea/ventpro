import React, { useEffect, useState } from 'react';
import './Landing.css';
import Services from './Services';
import Team from './Team';
import References from './References';
import Contact from './Contact';

const navItems = [
  { href: '#services', label: 'Services', short: 'Services' },
  { href: '#references', label: 'Partner', short: 'Partner' },
  { href: '#team', label: 'Team', short: 'Team' },
  { href: '#contact', label: 'Kontakt', short: 'Kontakt' },
];

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.8 21 3 13.2 3 3c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6.5h16a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V8A1.5 1.5 0 0 1 4 6.5z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m3.5 8 8.5 6 8.5-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Landing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a href="#hero" className="brand" onClick={closeMenu} aria-label="VentPro Startseite">
            <img
              src={`${process.env.PUBLIC_URL}/logo_outside.png`}
              alt="VentPro"
              className="brand__mark"
            />
            <span className="brand__name">VentPro</span>
          </a>

          <nav className="nav-desktop" aria-label="Hauptnavigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="tel:+41783316101" className="btn btn-primary header-cta">
            <IconPhone />
            +41 78 331 61 01
          </a>

          <button
            type="button"
            className={`menu-toggle ${isMenuOpen ? 'is-open' : ''}`}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-drawer"
            aria-label={isMenuOpen ? 'Menü schliessen' : 'Menü öffnen'}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        className={`mobile-drawer ${isMenuOpen ? 'is-open' : ''}`}
        id="mobile-drawer"
        aria-hidden={!isMenuOpen}
      >
        <nav className="mobile-drawer__nav" aria-label="Mobiles Menü">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a href="mailto:info@ventpro.ch" className="btn btn-secondary" onClick={closeMenu}>
            <IconMail />
            info@ventpro.ch
          </a>
          <a href="tel:+41783316101" className="btn btn-primary" onClick={closeMenu}>
            <IconPhone />
            +41 78 331 61 01
          </a>
        </nav>
      </div>
      {isMenuOpen && <button type="button" className="mobile-backdrop" aria-label="Menü schliessen" onClick={closeMenu} />}

      <section className="hero" id="hero">
        <div className="hero__media" aria-hidden="true" />
        <div className="hero__overlay" aria-hidden="true" />
        <div className="container hero__content">
          <div className="hero__copy">
            <p className="hero__brand">VentPro</p>
            <h1 className="hero__title">
              Ihr Fachexperte für <span>Lüftungshygiene</span>
            </h1>
            <p className="hero__text">
              Ob einfache Lüftungsanlagen oder komplexe Systeme — wir garantieren höchste
              Reinigungsstandards und einen Service, der überzeugt.
            </p>
            <div className="hero__actions">
              <a href="tel:+41783316101" className="btn btn-primary">
                <IconPhone />
                +41 78 331 61 01
              </a>
              <a href="mailto:info@ventpro.ch" className="btn btn-ghost">
                <IconMail />
                info@ventpro.ch
              </a>
            </div>
          </div>

          <div className="hero__logo" aria-hidden="true">
            <div className="hero__logo-ring">
              <img
                src={`${process.env.PUBLIC_URL}/logo_outside.png`}
                alt=""
                className="hero__logo-outer"
              />
              <img
                src={`${process.env.PUBLIC_URL}/logo_inside.png`}
                alt=""
                className="hero__logo-inner"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="site-dark">
        <div id="services">
          <Services />
        </div>
        <div id="references">
          <References />
        </div>
        <div id="team">
          <Team />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </div>

      <nav className="bottom-nav" aria-label="Schnellnavigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="bottom-nav__item">
            <span className="bottom-nav__dot" aria-hidden="true" />
            <span>{item.short}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

export default Landing;
