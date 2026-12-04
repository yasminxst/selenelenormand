// =============================================================================
// APLICAÇÃO REACT (SEM BUILD) — SELENE LENORMAND
// Funciona diretamente no navegador, Live Server, GitHub Pages e Render.
// =============================================================================

(function () {
  const { useState, useEffect } = React;
  const h = React.createElement;
  const PROFILE = window.SELENE_PROFILE;
  const CATALOG = window.SELENE_CATALOG;
  const buildWhatsAppUrl = window.buildWhatsAppUrl;
  const {
    LotusLogo,
    CornerOrnament,
    SectionHeading,
    TarotCardsIllustration,
    LotusDivider,
  } = window.SeleneOrnaments;

  const NAV_LINKS = [
    { href: '#inicio', label: 'Início' },
    { href: '#sobre', label: 'Quem sou eu' },
    { href: '#avulsas', label: 'Avulsas' },
    { href: '#metodos-amorosos', label: 'Amorosos' },
    { href: '#metodos-financeiros', label: 'Financeiros' },
    { href: '#metodos-pessoais', label: 'Vida Pessoal' },
  ];

  const FOOTER_LINKS = [
    { href: '#inicio', label: 'Início' },
    { href: '#sobre', label: 'Quem sou eu & Pix' },
    { href: '#avulsas', label: 'Perguntas Avulsas' },
    { href: '#metodos-amorosos', label: 'Métodos Amorosos' },
    { href: '#metodos-financeiros', label: 'Métodos Financeiros' },
    { href: '#metodos-pessoais', label: 'Vida Pessoal' },
  ];

  // ---------------------------------------------------------------------------
  // NAVBAR
  // ---------------------------------------------------------------------------
  function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 20);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return h(
      'nav',
      {
        className:
          'navbar navbar-expand-lg fixed-top selene-navbar' +
          (scrolled ? ' selene-navbar-scrolled' : '') +
          (menuOpen ? ' selene-navbar-open' : ''),
        'aria-label': 'Navegação principal',
      },
      h(
        'div',
        { className: 'container' },
        h(
          'a',
          {
            className: 'navbar-brand d-flex align-items-center gap-2 py-1',
            href: '#inicio',
            onClick: closeMenu,
          },
          h(LotusLogo, { size: 'xs', showText: false }),
          h('span', { className: 'navbar-brand-text' }, PROFILE.brandName)
        ),
        h(
          'button',
          {
            className: 'navbar-toggler selene-toggler',
            type: 'button',
            onClick: () => setMenuOpen((prev) => !prev),
            'aria-controls': 'seleneNavMenu',
            'aria-expanded': menuOpen,
            'aria-label': 'Abrir ou fechar menu de navegação',
          },
          h('i', { className: 'bi ' + (menuOpen ? 'bi-x-lg' : 'bi-list') })
        ),
        h(
          'div',
          {
            className: 'collapse navbar-collapse' + (menuOpen ? ' show' : ''),
            id: 'seleneNavMenu',
          },
          h(
            'ul',
            { className: 'navbar-nav ms-auto align-items-lg-center gap-1 py-3 py-lg-0' },
            NAV_LINKS.map((item) =>
              h(
                'li',
                { className: 'nav-item', key: item.href },
                h(
                  'a',
                  {
                    className: 'nav-link selene-nav-link',
                    href: item.href,
                    onClick: closeMenu,
                  },
                  item.label
                )
              )
            ),
            h(
              'li',
              { className: 'nav-item ms-lg-3 mt-2 mt-lg-0' },
              h(
                'a',
                {
                  href: buildWhatsAppUrl(),
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'btn btn-selene-primary btn-sm px-3 py-2',
                  onClick: closeMenu,
                },
                h('i', { className: 'bi bi-whatsapp me-2' }),
                'Agendar'
              )
            )
          )
        )
      )
    );
  }

  // ---------------------------------------------------------------------------
  // SEÇÃO 1 — HERO
  // ---------------------------------------------------------------------------
  function HeroSection() {
    return h(
      'section',
      { id: 'inicio', className: 'hero-section position-relative overflow-hidden' },
      h(CornerOrnament, { position: 'top-left' }),
      h(CornerOrnament, { position: 'top-right' }),
      h(CornerOrnament, { position: 'bottom-left' }),
      h(CornerOrnament, { position: 'bottom-right' }),
      h(
        'div',
        { className: 'container position-relative z-2' },
        h(
          'div',
          { className: 'hero-grid' },
          // Bloco 1: Logo + Marca
          h(
            'div',
            { className: 'hero-brand-area text-center text-lg-start' },
            h(LotusLogo, { size: 'lg', showText: true }),
            h('p', { className: 'hero-eyebrow text-uppercase mt-2 mb-0' }, PROFILE.tagline)
          ),
          // Bloco 2: Foto na moldura scalloped + Cartas
          h(
            'div',
            { className: 'hero-visual-area d-flex flex-column align-items-center justify-content-center' },
            h(
              'div',
              { className: 'portrait-showcase position-relative' },
              h(
                'svg',
                {
                  className: 'scalloped-frame-svg',
                  viewBox: '0 0 360 410',
                  fill: 'none',
                  xmlns: 'http://www.w3.org/2000/svg',
                  'aria-hidden': 'true',
                },
                h(
                  'defs',
                  null,
                  h(
                    'clipPath',
                    { id: 'portraitCircleClip' },
                    h('circle', { cx: '180', cy: '205', r: '110' })
                  )
                ),
                h('path', {
                  d: 'M180 14 C198 30 226 30 245 48 C268 48 286 68 286 92 C306 108 310 138 298 162 C320 182 320 228 298 248 C310 272 306 302 286 318 C286 342 268 362 245 362 C226 380 198 380 180 396 C162 380 134 380 115 362 C92 362 74 342 74 318 C54 302 50 272 62 248 C40 228 40 182 62 162 C50 138 54 108 74 92 C74 68 92 48 115 48 C134 30 162 30 180 14 Z',
                  fill: '#7A6A66',
                }),
                h('path', {
                  d: 'M180 28 C196 42 221 42 238 58 C258 58 274 75 274 97 C292 111 296 138 285 160 C305 178 305 232 285 250 C296 272 292 299 274 313 C274 335 258 352 238 352 C221 368 196 368 180 382 C164 368 139 368 122 352 C102 352 86 335 86 313 C68 299 64 272 75 250 C55 232 55 178 75 160 C64 138 68 111 86 97 C86 75 102 58 122 58 C139 42 164 42 180 28 Z',
                  stroke: '#F7E6E4',
                  strokeWidth: '1.8',
                  fill: 'none',
                }),
                h('image', {
                  href: './assets/selene-portrait.jpg',
                  x: '68',
                  y: '93',
                  width: '224',
                  height: '224',
                  preserveAspectRatio: 'xMidYMid slice',
                  clipPath: 'url(#portraitCircleClip)',
                }),
                h('circle', {
                  cx: '180',
                  cy: '205',
                  r: '110',
                  stroke: '#F2D8D5',
                  strokeWidth: '1.8',
                  fill: 'none',
                })
              ),
              h('div', { className: 'hero-cards-accent' }, h(TarotCardsIllustration))
            )
          ),
          // Bloco 3: Texto e botões
          h(
            'div',
            { className: 'hero-copy-area text-center text-lg-start' },
            h('h1', { className: 'hero-title mb-3' }, PROFILE.heroHeadline),
            h('p', { className: 'hero-description mb-4 mx-auto mx-lg-0' }, PROFILE.heroDescription),
            h(
              'div',
              { className: 'd-flex flex-wrap justify-content-center justify-content-lg-start gap-3' },
              h('a', { href: '#avulsas', className: 'btn btn-selene-primary hero-cta-btn' }, 'Ver catálogos'),
              h(
                'a',
                { href: '#sobre', className: 'btn btn-selene-outline hero-cta-btn' },
                'Saber mais',
                h('i', { className: 'bi bi-arrow-down-short ms-1' })
              )
            )
          )
        )
      )
    );
  }

  // ---------------------------------------------------------------------------
  // SEÇÃO 2 — SOBRE MIM, HORÁRIOS, CONTATO E PIX
  // ---------------------------------------------------------------------------
  function AboutSection() {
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
      } catch (_err) {
        setCopied(false);
      }
    };

    return h(
      'section',
      { id: 'sobre', className: 'selene-section about-section' },
      h(
        'div',
        { className: 'container' },
        h(SectionHeading, {
          title: 'SOBRE MIM',
          scriptSubtitle: 'Quem sou eu',
          description:
            'Conheça minha trajetória com o Baralho Cigano e todas as informações práticas para a sua consulta.',
        }),
        h(
          'div',
          { className: 'row g-4 mt-3' },
          h(
            'div',
            { className: 'col-lg-6' },
            h(
              'div',
              { className: 'selene-card h-100 p-4 p-lg-5' },
              h('span', { className: 'card-kicker text-uppercase' }, 'Apresentação'),
              h('h3', { className: 'card-serif-title mt-1 mb-3' }, PROFILE.aboutTitle),
              PROFILE.aboutParagraphs.map((paragraph, idx) =>
                h(
                  'p',
                  {
                    key: idx,
                    className:
                      'about-text ' +
                      (idx === PROFILE.aboutParagraphs.length - 1 ? 'mb-0' : 'mb-3'),
                  },
                  paragraph
                )
              )
            )
          ),
          h(
            'div',
            { className: 'col-lg-6' },
            h(
              'div',
              { className: 'selene-card selene-card-study h-100 p-4 p-lg-5' },
              h('span', { className: 'card-kicker text-uppercase' }, 'Estudo & Prática'),
              h('h3', { className: 'card-serif-title mt-1 mb-3' }, PROFILE.deckStudyTitle),
              h('p', { className: 'about-text mb-0' }, PROFILE.deckStudyText)
            )
          )
        ),
        h(
          'div',
          { className: 'row g-4 mt-1' },
          // Horário
          h(
            'div',
            { className: 'col-md-4' },
            h(
              'div',
              { className: 'selene-info-card h-100 p-4' },
              h(
                'div',
                { className: 'd-flex align-items-center gap-2 mb-3' },
                h('span', { className: 'info-icon-circle' }, h('i', { className: 'bi bi-clock' })),
                h('h4', { className: 'info-card-title mb-0' }, 'Atendimento')
              ),
              h('p', { className: 'info-highlight mb-1' }, PROFILE.schedule.days),
              h('p', { className: 'info-subhighlight mb-3' }, PROFILE.schedule.hours),
              h('p', { className: 'info-card-desc mb-0' }, PROFILE.schedule.deliveryNote)
            )
          ),
          // Contato
          h(
            'div',
            { className: 'col-md-4' },
            h(
              'div',
              { className: 'selene-info-card h-100 p-4 d-flex flex-column justify-content-between' },
              h(
                'div',
                null,
                h(
                  'div',
                  { className: 'd-flex align-items-center gap-2 mb-3' },
                  h('span', { className: 'info-icon-circle' }, h('i', { className: 'bi bi-chat-heart' })),
                  h('h4', { className: 'info-card-title mb-0' }, 'Contato')
                ),
                h(
                  'p',
                  { className: 'info-card-desc mb-3' },
                  'Agende sua tiragem diretamente pelo WhatsApp ou acompanhe novidades no Instagram.'
                )
              ),
              h(
                'div',
                { className: 'd-grid gap-2' },
                h(
                  'a',
                  {
                    href: buildWhatsAppUrl(),
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'btn btn-selene-primary btn-sm py-2',
                  },
                  h('i', { className: 'bi bi-whatsapp me-2' }),
                  PROFILE.contact.whatsappDisplay
                ),
                h(
                  'a',
                  {
                    href: PROFILE.contact.instagramUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'btn btn-selene-outline btn-sm py-2',
                  },
                  h('i', { className: 'bi bi-instagram me-2' }),
                  PROFILE.contact.instagramHandle
                )
              )
            )
          ),
          // Pix
          h(
            'div',
            { className: 'col-md-4' },
            h(
              'div',
              { className: 'selene-info-card h-100 p-4 d-flex flex-column justify-content-between' },
              h(
                'div',
                null,
                h(
                  'div',
                  { className: 'd-flex align-items-center gap-2 mb-3' },
                  h('span', { className: 'info-icon-circle' }, h('i', { className: 'bi bi-qr-code' })),
                  h('h4', { className: 'info-card-title mb-0' }, 'Pix')
                ),
                h('p', { className: 'info-card-desc mb-3' }, PROFILE.pix.instructions)
              ),
              h(
                'div',
                { className: 'pix-box p-3' },
                h('small', { className: 'pix-label d-block mb-1' }, PROFILE.pix.keyType),
                h(
                  'div',
                  { className: 'pix-key-value mb-2', title: PROFILE.pix.keyValue },
                  PROFILE.pix.keyValue
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: handleCopyPix,
                    className:
                      'btn btn-sm w-100 ' + (copied ? 'btn-selene-copied' : 'btn-selene-primary'),
                  },
                  h('i', {
                    className: 'bi ' + (copied ? 'bi-check2-circle' : 'bi-clipboard') + ' me-2',
                  }),
                  copied ? 'Chave Pix copiada!' : 'Copiar chave Pix'
                )
              )
            )
          )
        )
      )
    );
  }

  // ---------------------------------------------------------------------------
  // SEÇÃO 3 — PERGUNTAS AVULSAS (ABERTURA LOGO ABAIXO DE CADA PÍLULA)
  // ---------------------------------------------------------------------------
  function SingleQuestionsSection() {
    const [openId, setOpenId] = useState(null);
    const info = CATALOG.singleQuestions;

    const toggleItem = (id) => {
      setOpenId((prev) => (prev === id ? null : id));
    };

    return h(
      'section',
      { id: 'avulsas', className: 'selene-section catalog-blush-section' },
      h(
        'div',
        { className: 'container' },
        h(SectionHeading, { title: 'PERGUNTAS', scriptSubtitle: 'Avulsas' }),
        h(
          'div',
          { className: 'row justify-content-center mt-3 mb-4' },
          h(
            'div',
            { className: 'col-lg-7' },
            h(
              'div',
              { className: 'avulsas-note-card text-center px-4 py-3' },
              h('span', { className: 'avulsas-cards-badge d-inline-block mb-2' }, info.cardsBadge),
              h('p', { className: 'mb-0 avulsas-note-text' }, info.cardsExplanation)
            )
          )
        ),
        h(
          'div',
          { className: 'row justify-content-center' },
          h(
            'div',
            { className: 'col-md-8 col-lg-6' },
            h(
              'div',
              { className: 'd-flex flex-column gap-3' },
              info.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = 'avulsa-panel-' + item.id;
                const bookingMessage =
                  'Olá, Selene! Gostaria de agendar "' +
                  item.label +
                  '" avulsa(s) (' +
                  item.price +
                  ') — 6 cartas + 1 conselho.';

                return h(
                  'div',
                  { key: item.id, className: 'catalog-item-wrap' },
                  h(
                    'button',
                    {
                      type: 'button',
                      'aria-expanded': isOpen,
                      'aria-controls': panelId,
                      onClick: () => toggleItem(item.id),
                      className: 'catalog-pill w-100' + (isOpen ? ' is-active' : ''),
                    },
                    h(
                      'span',
                      { className: 'catalog-pill-label' },
                      h('span', { className: 'pill-name' }, item.label),
                      h(
                        'span',
                        { className: 'pill-trigger-hint' },
                        isOpen ? 'Fechar' : 'Selecionar',
                        h('i', {
                          className:
                            'bi bi-chevron-down ms-1 pill-chevron' + (isOpen ? ' is-rotated' : ''),
                        })
                      )
                    ),
                    h('span', { className: 'catalog-pill-price' }, item.price)
                  ),
                  isOpen &&
                    h(
                      'div',
                      {
                        id: panelId,
                        className: 'inline-popover-card avulsa-popover-card mt-2 p-3 p-sm-4',
                      },
                      h(
                        'div',
                        {
                          className:
                            'd-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3',
                        },
                        h(
                          'div',
                          { className: 'text-center text-sm-start' },
                          h(
                            'strong',
                            { className: 'd-block popover-mini-title' },
                            item.label + ' • ' + item.price
                          ),
                          h(
                            'small',
                            { className: 'popover-mini-desc' },
                            '6 cartas do Baralho Lenormand + 1 conselho por pergunta, com foto da mesa e explicação.'
                          )
                        ),
                        h(
                          'a',
                          {
                            href: buildWhatsAppUrl(bookingMessage),
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            className: 'btn btn-selene-primary btn-sm px-4 py-2 flex-shrink-0',
                          },
                          h('i', { className: 'bi bi-whatsapp me-2' }),
                          'Agendar no WhatsApp'
                        )
                      )
                    )
                );
              })
            )
          )
        )
      )
    );
  }

  // ---------------------------------------------------------------------------
  // GRUPO REUTILIZÁVEL DE MÉTODOS (POP-UP INLINE LOGO ABAIXO DO MÉTODO)
  // ---------------------------------------------------------------------------
  function MethodCatalogGroup({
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
      const panelId = 'method-panel-' + method.id;
      const bookingMessage =
        'Olá, Selene! Gostaria de agendar o método "' +
        method.name +
        '" (' +
        categoryLabel +
        ' — ' +
        method.price +
        ').';

      return h(
        'div',
        { className: 'method-accordion-item' },
        h(
          'button',
          {
            type: 'button',
            'aria-expanded': isOpen,
            'aria-controls': panelId,
            onClick: () => toggleMethod(method.id),
            className: 'catalog-pill w-100' + (isOpen ? ' is-active' : ''),
          },
          h(
            'span',
            { className: 'catalog-pill-label' },
            h('span', { className: 'pill-name' }, method.name),
            h(
              'span',
              { className: 'pill-trigger-hint' },
              isOpen ? 'Fechar' : 'Saber mais',
              h('i', {
                className: 'bi bi-chevron-down ms-1 pill-chevron' + (isOpen ? ' is-rotated' : ''),
              })
            )
          ),
          h('span', { className: 'catalog-pill-price' }, method.price)
        ),
        isOpen &&
          h(
            'article',
            {
              id: panelId,
              className: 'inline-popover-card method-popover-card mt-2 p-3 p-sm-4',
            },
            h(
              'div',
              { className: 'mb-3' },
              h('h4', { className: 'popover-subheading mb-1' }, 'Como funciona'),
              h('p', { className: 'popover-summary mb-2' }, method.summary),
              h(
                'p',
                { className: 'popover-ideal mb-0' },
                h('strong', null, 'Indicado para: '),
                method.idealFor
              )
            ),
            h(
              'div',
              { className: 'mb-3 pt-3 border-top selene-border-subtle' },
              h('h4', { className: 'popover-subheading mb-2' }, 'Perguntas que este método responde'),
              h(
                'ul',
                { className: 'method-questions-list list-unstyled mb-0' },
                method.questions.map((question, idx) =>
                  h(
                    'li',
                    { key: idx, className: 'method-question-item' },
                    h('span', { className: 'question-bullet', 'aria-hidden': 'true' }, '✦'),
                    h('span', null, question)
                  )
                )
              )
            ),
            h(
              'div',
              {
                className:
                  'd-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between gap-2 pt-3 border-top selene-border-subtle',
              },
              h(
                'small',
                { className: 'popover-delivery-note text-center text-sm-start' },
                h('i', { className: 'bi bi-camera me-1' }),
                'Foto das cartas + áudio explicativo'
              ),
              h(
                'a',
                {
                  href: buildWhatsAppUrl(bookingMessage),
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'btn btn-selene-primary btn-sm px-3 py-2 flex-shrink-0',
                },
                h('i', { className: 'bi bi-whatsapp me-2' }),
                'Agendar este método'
              )
            )
          )
      );
    };

    return h(
      'div',
      { id: id, className: 'method-group-anchor' },
      h(SectionHeading, {
        title: 'MÉTODOS',
        scriptSubtitle: scriptSubtitle,
        description: description,
      }),
      singleColumn
        ? h(
            'div',
            { className: 'row justify-content-center mt-4' },
            h(
              'div',
              { className: 'col-md-8 col-lg-6' },
              h(
                'div',
                { className: 'd-flex flex-column gap-3' },
                methods.map((method) =>
                  h(React.Fragment, { key: method.id }, renderMethodItem(method))
                )
              )
            )
          )
        : h(
            'div',
            {
              className:
                'row justify-content-center align-items-start g-3 method-pills-grid mx-auto mt-4',
            },
            methods.map((method, index) => {
              const isLastOdd = isOddCount && index === methods.length - 1;
              return h(
                'div',
                {
                  key: method.id,
                  className: isLastOdd ? 'col-12 col-lg-6 mx-auto' : 'col-12 col-lg-6',
                },
                renderMethodItem(method)
              );
            })
          )
    );
  }

  // ---------------------------------------------------------------------------
  // SEÇÃO 4 — MÉTODOS AMOROSOS + MÉTODOS FINANCEIROS
  // ---------------------------------------------------------------------------
  function MethodsSection() {
    return h(
      'section',
      { id: 'metodos', className: 'selene-section methods-section' },
      h(
        'div',
        { className: 'container' },
        h(MethodCatalogGroup, {
          id: 'metodos-amorosos',
          categoryLabel: 'Métodos Amorosos',
          scriptSubtitle: 'Amorosos',
          description:
            'Tiragens aprofundadas para compreender sentimentos, intenções, reconciliações, encontros e o futuro da sua vida afetiva.',
          methods: CATALOG.loveMethods,
        }),
        h(LotusDivider),
        h(MethodCatalogGroup, {
          id: 'metodos-financeiros',
          categoryLabel: 'Métodos Financeiros',
          scriptSubtitle: 'Financeiros',
          description:
            'Leituras estratégicas para destravar sua prosperidade, enxergar oportunidades de ganho e tomar decisões mais seguras na carreira e nas finanças.',
          methods: CATALOG.financialMethods,
          singleColumn: true,
        })
      )
    );
  }

  // ---------------------------------------------------------------------------
  // SEÇÃO 5 — MÉTODOS VIDA PESSOAL
  // ---------------------------------------------------------------------------
  function PersonalMethodsSection() {
    return h(
      'section',
      { id: 'metodos-pessoais', className: 'selene-section catalog-blush-section' },
      h(
        'div',
        { className: 'container' },
        h(MethodCatalogGroup, {
          id: 'vida-pessoal-conteudo',
          categoryLabel: 'Métodos de Vida Pessoal',
          scriptSubtitle: 'Vida Pessoal',
          description:
            'Tiragens focadas em autoestima, amor próprio, magnetismo pessoal, ciclos energéticos e clareza para os seus caminhos individuais.',
          methods: CATALOG.personalMethods,
        })
      )
    );
  }

  // ---------------------------------------------------------------------------
  // FOOTER
  // ---------------------------------------------------------------------------
  function Footer() {
    const currentYear = new Date().getFullYear();

    return h(
      'footer',
      { className: 'selene-footer' },
      h(
        'div',
        { className: 'container py-5' },
        h(
          'div',
          { className: 'row g-4 align-items-start justify-content-between' },
          h(
            'div',
            { className: 'col-lg-4 text-center text-lg-start' },
            h(LotusLogo, { size: 'md', showText: true, light: true }),
            h(
              'p',
              { className: 'footer-tagline mt-3 mb-0 mx-auto mx-lg-0' },
              'Cartomancia com acolhimento, ética e a sabedoria simbólica do Baralho Cigano (Lenormand).'
            )
          ),
          h(
            'div',
            { className: 'col-sm-6 col-lg-4 text-center text-sm-start' },
            h('h5', { className: 'footer-heading text-uppercase mb-3' }, 'Navegação'),
            h(
              'ul',
              { className: 'list-unstyled row row-cols-2 g-2 mb-0' },
              FOOTER_LINKS.map((link) =>
                h(
                  'li',
                  { key: link.href, className: 'col' },
                  h('a', { href: link.href, className: 'footer-link' }, link.label)
                )
              )
            )
          ),
          h(
            'div',
            { className: 'col-sm-6 col-lg-3 text-center text-sm-start' },
            h('h5', { className: 'footer-heading text-uppercase mb-3' }, 'Redes & Contato'),
            h(
              'div',
              { className: 'd-grid gap-2' },
              h(
                'a',
                {
                  href: buildWhatsAppUrl(),
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'btn btn-footer-social',
                },
                h('i', { className: 'bi bi-whatsapp me-2' }),
                'WhatsApp'
              ),
              h(
                'a',
                {
                  href: PROFILE.contact.instagramUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'btn btn-footer-social',
                },
                h('i', { className: 'bi bi-instagram me-2' }),
                PROFILE.contact.instagramHandle
              )
            )
          )
        ),
        h('hr', { className: 'footer-divider my-4' }),
        h(
          'div',
          {
            className:
              'd-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 footer-bottom-text text-center',
          },
          h('span', null, '© ' + currentYear + ' ' + PROFILE.brandName + '. Todos os direitos reservados.'),
          h('span', null, 'Leituras online com Baralho Cigano (Lenormand)')
        )
      )
    );
  }

  // ---------------------------------------------------------------------------
  // APP ROOT
  // ---------------------------------------------------------------------------
  function App() {
    return h(
      React.Fragment,
      null,
      h(Navbar),
      h(
        'main',
        null,
        h(HeroSection),
        h(AboutSection),
        h(SingleQuestionsSection),
        h(MethodsSection),
        h(PersonalMethodsSection)
      ),
      h(Footer)
    );
  }

  const rootEl = document.getElementById('root');
  ReactDOM.createRoot(rootEl).render(h(App));
})();
