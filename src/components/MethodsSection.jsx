import React from 'react';
import { LotusDivider } from './Ornaments';
import { MethodCatalogGroup } from './MethodCatalogGroup';
import { LOVE_METHODS, FINANCIAL_METHODS } from '../data/catalog';

export function MethodsSection() {
  return (
    <section id="metodos" className="selene-section methods-section">
      <div className="container">
        {/* Parte 1 da Seção 4 — Métodos Amorosos */}
        <MethodCatalogGroup
          id="metodos-amorosos"
          categoryLabel="Métodos Amorosos"
          scriptSubtitle="Amorosos"
          description="Tiragens aprofundadas para compreender sentimentos, intenções, reconciliações, encontros e o futuro da sua vida afetiva."
          methods={LOVE_METHODS}
        />

        <LotusDivider />

        {/* Parte 2 da Seção 4 — Métodos Financeiros */}
        <MethodCatalogGroup
          id="metodos-financeiros"
          categoryLabel="Métodos Financeiros"
          scriptSubtitle="Financeiros"
          description="Leituras estratégicas para destravar sua prosperidade, enxergar oportunidades de ganho e tomar decisões mais seguras na carreira e nas finanças."
          methods={FINANCIAL_METHODS}
          singleColumn={true}
        />
      </div>
    </section>
  );
}
