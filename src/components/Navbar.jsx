import React, { useState, useEffect } from 'react';
import { LotusLogo } from './Ornaments';
import { buildWhatsAppUrl } from '../data/profile';

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Quem sou eu' },
  { href: '#avulsas', label: 'Avulsas' },
  { href: '#metodos-amorosos', label: 'Amorosos' },
  { href: '#metodos-financeiros', label: 'Financeiros' },
  { href: '#metodos-pessoais', label: 'Vida Pessoal' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top selene-navbar ${
        scrolled ? 'selene-navbar-scrolled' : ''
      } ${menuOpen ? 'selene-navbar-open' : ''}`}
      aria-label="Navegação principal"
    >
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center gap-2 py-1"
          href="#inicio"
          onClick={handleLinkClick}
        >
          <LotusLogo size="xs" showText={false} />
          <span className="navbar-brand-text">Selene Lenormand</span>
        </a>

        <button
          className="navbar-toggler selene-toggler"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-controls="seleneNavMenu"
          aria-expanded={menuOpen}
          aria-label="Abrir ou fechar menu de navegação"
        >
          <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} />
        </button>

        <div
          className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
          id="seleneNavMenu"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1 py-3 py-lg-0">
            {NAV_LINKS.map((item) => (
              <li className="nav-item" key={item.href}>
                <a
                  className="nav-link selene-nav-link"
                  href={item.href}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-selene-primary btn-sm px-3 py-2"
                onClick={handleLinkClick}
              >
                <i className="bi bi-whatsapp me-2" />
                Agendar
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
