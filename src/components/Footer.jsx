import React from 'react';
import { LotusLogo } from './Ornaments';
import { PROFILE, buildWhatsAppUrl } from '../data/profile';

const FOOTER_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Quem sou eu & Pix' },
  { href: '#avulsas', label: 'Perguntas Avulsas' },
  { href: '#metodos-amorosos', label: 'Métodos Amorosos' },
  { href: '#metodos-financeiros', label: 'Métodos Financeiros' },
  { href: '#metodos-pessoais', label: 'Vida Pessoal' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="selene-footer">
      <div className="container py-5">
        <div className="row g-4 align-items-start justify-content-between">
          {/* Logo da marca */}
          <div className="col-lg-4 text-center text-lg-start">
            <LotusLogo size="md" showText={true} light={true} />
            <p className="footer-tagline mt-3 mb-0 mx-auto mx-lg-0">
              Cartomancia com acolhimento, ética e a sabedoria simbólica do Baralho Cigano (Lenormand).
            </p>
          </div>

          {/* Navegação */}
          <div className="col-sm-6 col-lg-4 text-center text-sm-start">
            <h5 className="footer-heading text-uppercase mb-3">Navegação</h5>
            <ul className="list-unstyled row row-cols-2 g-2 mb-0">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href} className="col">
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp e Instagram */}
          <div className="col-sm-6 col-lg-3 text-center text-sm-start">
            <h5 className="footer-heading text-uppercase mb-3">Redes &amp; Contato</h5>
            <div className="d-grid gap-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-footer-social"
              >
                <i className="bi bi-whatsapp me-2" />
                WhatsApp
              </a>
              <a
                href={PROFILE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-footer-social"
              >
                <i className="bi bi-instagram me-2" />
                {PROFILE.contact.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <hr className="footer-divider my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 footer-bottom-text text-center">
          <span>© {currentYear} {PROFILE.brandName}. Todos os direitos reservados.</span>
          <span>Leituras online com Baralho Cigano (Lenormand)</span>
        </div>
      </div>
    </footer>
  );
}
