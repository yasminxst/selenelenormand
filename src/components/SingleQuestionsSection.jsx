import React, { useState } from 'react';
import { SectionHeading } from './Ornaments';
import { SINGLE_QUESTIONS_INFO } from '../data/catalog';
import { buildWhatsAppUrl } from '../data/profile';

export function SingleQuestionsSection() {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="avulsas" className="selene-section catalog-blush-section">
      <div className="container">
        <SectionHeading title="PERGUNTAS" scriptSubtitle="Avulsas" />

        {/* Texto curto explicando 6 cartas + 1 conselho */}
        <div className="row justify-content-center mt-3 mb-4">
          <div className="col-lg-7">
            <div className="avulsas-note-card text-center px-4 py-3">
              <span className="avulsas-cards-badge d-inline-block mb-2">
                {SINGLE_QUESTIONS_INFO.cardsBadge}
              </span>
              <p className="mb-0 avulsas-note-text">
                {SINGLE_QUESTIONS_INFO.cardsExplanation}
              </p>
            </div>
          </div>
        </div>

        {/* Lista limpa das 5 pílulas — ao clicar, abre o agendamento logo abaixo da pílula */}
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="d-flex flex-column gap-3">
              {SINGLE_QUESTIONS_INFO.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `avulsa-panel-${item.id}`;
                const bookingMessage = `Olá, Selene! Gostaria de agendar "${item.label}" avulsa(s) (${item.price}) — 6 cartas + 1 conselho.`;

                return (
                  <div key={item.id} className="catalog-item-wrap">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className={`catalog-pill w-100 ${isOpen ? 'is-active' : ''}`}
                    >
                      <span className="catalog-pill-label">
                        <span className="pill-name">{item.label}</span>
                        <span className="pill-trigger-hint">
                          {isOpen ? 'Fechar' : 'Selecionar'}
                          <i
                            className={`bi bi-chevron-down ms-1 pill-chevron ${
                              isOpen ? 'is-rotated' : ''
                            }`}
                          />
                        </span>
                      </span>
                      <span className="catalog-pill-price">{item.price}</span>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="inline-popover-card avulsa-popover-card mt-2 p-3 p-sm-4"
                      >
                        <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
                          <div className="text-center text-sm-start">
                            <strong className="d-block popover-mini-title">
                              {item.label} • {item.price}
                            </strong>
                            <small className="popover-mini-desc">
                              6 cartas do Baralho Lenormand + 1 conselho por pergunta, com foto da mesa e explicação.
                            </small>
                          </div>
                          <a
                            href={buildWhatsAppUrl(bookingMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-selene-primary btn-sm px-4 py-2 flex-shrink-0"
                          >
                            <i className="bi bi-whatsapp me-2" />
                            Agendar no WhatsApp
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
