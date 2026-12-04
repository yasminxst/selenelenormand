import React from 'react';
import portraitImg from '../assets/selene-portrait.jpg';
import { CornerOrnament, LotusLogo, TarotCardsIllustration } from './Ornaments';
import { PROFILE } from '../data/profile';

export function HeroSection() {
  return (
    <section id="inicio" className="hero-section position-relative overflow-hidden">
      {/* Ornamentos sutis apenas na Hero para preservar a identidade sem poluir o resto do site */}
      <CornerOrnament position="top-left" />
      <CornerOrnament position="top-right" />
      <CornerOrnament position="bottom-left" />
      <CornerOrnament position="bottom-right" />

      <div className="container position-relative z-2">
        <div className="hero-grid">
          {/* Bloco 1: Logo Flor de Lótus + Marca (topo no mobile, topo-esquerdo no desktop) */}
          <div className="hero-brand-area text-center text-lg-start">
            <LotusLogo size="lg" showText={true} />
            <p className="hero-eyebrow text-uppercase mt-2 mb-0">
              {PROFILE.tagline}
            </p>
          </div>

          {/* Bloco 2: Foto na moldura scalloped + Cartas (meio no mobile, direita no desktop) */}
          <div className="hero-visual-area d-flex flex-column align-items-center justify-content-center">
            <div className="portrait-showcase position-relative">
              <svg
                className="scalloped-frame-svg"
                viewBox="0 0 360 410"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="portraitCircleClip">
                    <circle cx="180" cy="205" r="110" />
                  </clipPath>
                </defs>
                <path
                  d="M180 14
                     C198 30 226 30 245 48
                     C268 48 286 68 286 92
                     C306 108 310 138 298 162
                     C320 182 320 228 298 248
                     C310 272 306 302 286 318
                     C286 342 268 362 245 362
                     C226 380 198 380 180 396
                     C162 380 134 380 115 362
                     C92 362 74 342 74 318
                     C54 302 50 272 62 248
                     C40 228 40 182 62 162
                     C50 138 54 108 74 92
                     C74 68 92 48 115 48
                     C134 30 162 30 180 14 Z"
                  fill="#7A6A66"
                />
                <path
                  d="M180 28
                     C196 42 221 42 238 58
                     C258 58 274 75 274 97
                     C292 111 296 138 285 160
                     C305 178 305 232 285 250
                     C296 272 292 299 274 313
                     C274 335 258 352 238 352
                     C221 368 196 368 180 382
                     C164 368 139 368 122 352
                     C102 352 86 335 86 313
                     C68 299 64 272 75 250
                     C55 232 55 178 75 160
                     C64 138 68 111 86 97
                     C86 75 102 58 122 58
                     C139 42 164 42 180 28 Z"
                  stroke="#F7E6E4"
                  strokeWidth="1.8"
                  fill="none"
                />
                <image
                  href={portraitImg}
                  x="68"
                  y="93"
                  width="224"
                  height="224"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#portraitCircleClip)"
                />
                <circle
                  cx="180"
                  cy="205"
                  r="110"
                  stroke="#F2D8D5"
                  strokeWidth="1.8"
                  fill="none"
                />
              </svg>

              <div className="hero-cards-accent">
                <TarotCardsIllustration />
              </div>
            </div>
          </div>

          {/* Bloco 3: Headline, descrição e botões (abaixo da foto no mobile, esquerda no desktop) */}
          <div className="hero-copy-area text-center text-lg-start">
            <h1 className="hero-title mb-3">{PROFILE.heroHeadline}</h1>
            <p className="hero-description mb-4 mx-auto mx-lg-0">
              {PROFILE.heroDescription}
            </p>
            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
              <a href="#avulsas" className="btn btn-selene-primary hero-cta-btn">
                Ver catálogos
              </a>
              <a href="#sobre" className="btn btn-selene-outline hero-cta-btn">
                Saber mais
                <i className="bi bi-arrow-down-short ms-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
