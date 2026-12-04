import React from 'react';
import { MethodCatalogGroup } from './MethodCatalogGroup';
import { PERSONAL_METHODS } from '../data/catalog';

export function PersonalMethodsSection() {
  return (
    <section id="metodos-pessoais" className="selene-section catalog-blush-section">
      <div className="container">
        <MethodCatalogGroup
          id="vida-pessoal-conteudo"
          categoryLabel="Métodos de Vida Pessoal"
          scriptSubtitle="Vida Pessoal"
          description="Tiragens focadas em autoestima, amor próprio, magnetismo pessoal, ciclos energéticos e clareza para os seus caminhos individuais."
          methods={PERSONAL_METHODS}
        />
      </div>
    </section>
  );
}
