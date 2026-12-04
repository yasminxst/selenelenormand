import React, { useState } from 'react';
import { SectionHeading } from './Ornaments';
import { PROFILE, buildWhatsAppUrl } from '../data/profile';

export function AboutSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPix = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.pix.keyValue);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = PROFILE.pix.keyValue;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="sobre" className="selene-section about-section">
      <div className="container">
        <SectionHeading
          title="SOBRE MIM"
          scriptSubtitle="Quem sou eu"
          description="Conheça minha trajetória com o Baralho Cigano e todas as informações práticas para a sua consulta."
        />

        {/* Apresentação pessoal + Estudo em baralho */}
        <div className="row g-4 mt-3">
          <div className="col-lg-6">
            <div className="selene-card h-100 p-4 p-lg-5">
              <span className="card-kicker text-uppercase">Apresentação</span>
              <h3 className="card-serif-title mt-1 mb-3">{PROFILE.aboutTitle}</h3>
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`about-text ${
                    idx === PROFILE.aboutParagraphs.length - 1 ? 'mb-0' : 'mb-3'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="col-lg-6">
            <div className="selene-card selene-card-study h-100 p-4 p-lg-5">
              <span className="card-kicker text-uppercase">Estudo &amp; Prática</span>
              <h3 className="card-serif-title mt-1 mb-3">
                {PROFILE.deckStudyTitle}
              </h3>
              <p className="about-text mb-0">{PROFILE.deckStudyText}</p>
            </div>
          </div>
        </div>

        {/* Informações práticas: Horário, Contato e Pix */}
        <div className="row g-4 mt-1">
          <div className="col-md-4">
            <div className="selene-info-card h-100 p-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="info-icon-circle">
                  <i className="bi bi-clock" />
                </span>
                <h4 className="info-card-title mb-0">Atendimento</h4>
              </div>
              <p className="info-highlight mb-1">{PROFILE.schedule.days}</p>
              <p className="info-subhighlight mb-3">{PROFILE.schedule.hours}</p>
              <p className="info-card-desc mb-0">{PROFILE.schedule.deliveryNote}</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="selene-info-card h-100 p-4 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <span className="info-icon-circle">
                    <i className="bi bi-chat-heart" />
                  </span>
                  <h4 className="info-card-title mb-0">Contato</h4>
                </div>
                <p className="info-card-desc mb-3">
                  Agende sua tiragem diretamente pelo WhatsApp ou acompanhe novidades no Instagram.
                </p>
              </div>
              <div className="d-grid gap-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-selene-primary btn-sm py-2"
                >
                  <i className="bi bi-whatsapp me-2" />
                  {PROFILE.contact.whatsappDisplay}
                </a>
                <a
                  href={PROFILE.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-selene-outline btn-sm py-2"
                >
                  <i className="bi bi-instagram me-2" />
                  {PROFILE.contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="selene-info-card h-100 p-4 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <span className="info-icon-circle">
                    <i className="bi bi-qr-code" />
                  </span>
                  <h4 className="info-card-title mb-0">Pix</h4>
                </div>
                <p className="info-card-desc mb-3">{PROFILE.pix.instructions}</p>
              </div>

              <div className="pix-box p-3">
                <small className="pix-label d-block mb-1">{PROFILE.pix.keyType}</small>
                <div className="pix-key-value mb-2" title={PROFILE.pix.keyValue}>
                  {PROFILE.pix.keyValue}
                </div>
                <button
                  type="button"
                  onClick={handleCopyPix}
                  className={`btn btn-sm w-100 ${
                    copied ? 'btn-selene-copied' : 'btn-selene-primary'
                  }`}
                >
                  <i className={`bi ${copied ? 'bi-check2-circle' : 'bi-clipboard'} me-2`} />
                  {copied ? 'Chave Pix copiada!' : 'Copiar chave Pix'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
