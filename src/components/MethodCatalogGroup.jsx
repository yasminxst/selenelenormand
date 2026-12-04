import React, { useState } from 'react';
import { SectionHeading } from './Ornaments';
import { buildWhatsAppUrl } from '../data/profile';

/**
 * Grupo de catálogo de métodos onde cada pílula abre seu pop-up/card explicativo
 * LOGO ABAIXO do método clicado (todos iniciam fechados e abrir um fecha o anterior).
 */
export function MethodCatalogGroup({
  id,
  categoryLabel,
  scriptSubtitle,
  description,
  methods,
  singleColumn = false,
}) {
  const [openId, setOpenId] = useState(null);

  const toggleMethod = (methodId) => {
    setOpenId((prev) => (prev === methodId ? null : methodId));
  };

  const isOddCount = !singleColumn && methods.length % 2 !== 0;

  const renderMethodItem = (method) => {
    const isOpen = openId === method.id;
    const panelId = `method-panel-${method.id}`;
    const bookingMessage = `Olá, Selene! Gostaria de agendar o método "${method.name}" (${categoryLabel} — ${method.price}).`;

    return (
      <div className="method-accordion-item">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => toggleMethod(method.id)}
          className={`catalog-pill w-100 ${isOpen ? 'is-active' : ''}`}
        >
          <span className="catalog-pill-label">
            <span className="pill-name">{method.name}</span>
            <span className="pill-trigger-hint">
              {isOpen ? 'Fechar' : 'Saber mais'}
              <i
                className={`bi bi-chevron-down ms-1 pill-chevron ${
                  isOpen ? 'is-rotated' : ''
                }`}
              />
            </span>
          </span>
          <span className="catalog-pill-price">{method.price}</span>
        </button>

        {isOpen && (
          <article
            id={panelId}
            className="inline-popover-card method-popover-card mt-2 p-3 p-sm-4"
          >
            <div className="mb-3">
              <h4 className="popover-subheading mb-1">Como funciona</h4>
              <p className="popover-summary mb-2">{method.summary}</p>
              <p className="popover-ideal mb-0">
                <strong>Indicado para:</strong> {method.idealFor}
              </p>
            </div>

            <div className="mb-3 pt-3 border-top selene-border-subtle">
              <h4 className="popover-subheading mb-2">
                Perguntas que este método responde
              </h4>
              <ul className="method-questions-list list-unstyled mb-0">
                {method.questions.map((question, idx) => (
                  <li key={idx} className="method-question-item">
                    <span className="question-bullet" aria-hidden="true">
                      ✦
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between gap-2 pt-3 border-top selene-border-subtle">
              <small className="popover-delivery-note text-center text-sm-start">
                <i className="bi bi-camera me-1" />
                Foto das cartas + áudio explicativo
              </small>
              <a
                href={buildWhatsAppUrl(bookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-selene-primary btn-sm px-3 py-2 flex-shrink-0"
              >
                <i className="bi bi-whatsapp me-2" />
                Agendar este método
              </a>
            </div>
          </article>
        )}
      </div>
    );
  };

  return (
    <div id={id} className="method-group-anchor">
      <SectionHeading
        title="MÉTODOS"
        scriptSubtitle={scriptSubtitle}
        description={description}
      />

      {singleColumn ? (
        <div className="row justify-content-center mt-4">
          <div className="col-md-8 col-lg-6">
            <div className="d-flex flex-column gap-3">
              {methods.map((method) => (
                <React.Fragment key={method.id}>
                  {renderMethodItem(method)}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="row justify-content-center align-items-start g-3 method-pills-grid mx-auto mt-4">
          {methods.map((method, index) => {
            const isLastOdd = isOddCount && index === methods.length - 1;
            return (
              <div
                key={method.id}
                className={isLastOdd ? 'col-12 col-lg-6 mx-auto' : 'col-12 col-lg-6'}
              >
                {renderMethodItem(method)}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
