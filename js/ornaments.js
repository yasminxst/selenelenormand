// =============================================================================
// ORNAMENTOS E COMPONENTES VETORIAIS (SVG) — SELENE LENORMAND
// =============================================================================

(function () {
  const h = React.createElement;

  function LotusLogo({ size = 'md', showText = true, light = false, className = '' }) {
    const sizes = {
      xs: { width: 42, height: 24, fontSize: '0.95rem' },
      sm: { width: 58, height: 34, fontSize: '1.15rem' },
      md: { width: 112, height: 64, fontSize: '1.75rem' },
      lg: { width: 148, height: 84, fontSize: '2.2rem' },
    };
    const dim = sizes[size] || sizes.md;
    const strokeColor = light ? '#F2D8D5' : '#6F5F5B';
    const textColor = light ? '#FAF6F5' : '#4E3F39';

    return h(
      'div',
      { className: 'lotus-brand d-inline-flex flex-column align-items-center ' + className },
      h(
        'svg',
        {
          width: dim.width,
          height: dim.height,
          viewBox: '0 0 180 100',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          'aria-hidden': 'true',
          className: 'lotus-svg',
        },
        h('path', {
          d: 'M90 84 C72 60 72 28 90 10 C108 28 108 60 90 84 Z',
          stroke: strokeColor,
          strokeWidth: '2.1',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M90 84 C65 73 48 48 52 22 C69 31 82 54 90 84 Z',
          stroke: strokeColor,
          strokeWidth: '2.1',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M90 84 C115 73 132 48 128 22 C111 31 98 54 90 84 Z',
          stroke: strokeColor,
          strokeWidth: '2.1',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M90 84 C55 83 30 66 24 44 C46 43 72 58 90 84 Z',
          stroke: strokeColor,
          strokeWidth: '2.1',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M90 84 C125 83 150 66 156 44 C134 43 108 58 90 84 Z',
          stroke: strokeColor,
          strokeWidth: '2.1',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M90 84 C62 93 36 86 22 72 C42 74 66 78 90 84 Z',
          stroke: strokeColor,
          strokeWidth: '1.9',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M90 84 C118 93 144 86 158 72 C138 74 114 78 90 84 Z',
          stroke: strokeColor,
          strokeWidth: '1.9',
          strokeLinejoin: 'round',
        }),
        h('path', {
          d: 'M66 29 C65 21 69 16 74 15 C76 22 76 28 74 34',
          stroke: strokeColor,
          strokeWidth: '1.7',
          strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M114 29 C115 21 111 16 106 15 C104 22 104 28 106 34',
          stroke: strokeColor,
          strokeWidth: '1.7',
          strokeLinecap: 'round',
        })
      ),
      showText &&
        h(
          'span',
          {
            className: 'lotus-brand-name',
            style: { fontSize: dim.fontSize, color: textColor },
          },
          'Selene Lenormand'
        )
    );
  }

  function CornerOrnament({ position = 'top-left', light = false }) {
    const transforms = {
      'top-left': 'none',
      'top-right': 'scaleX(-1)',
      'bottom-left': 'scaleY(-1)',
      'bottom-right': 'scale(-1, -1)',
    };
    const color = light ? 'rgba(242, 216, 213, 0.35)' : '#7A6A66';

    return h(
      'svg',
      {
        className: 'corner-ornament corner-' + position,
        style: { transform: transforms[position] },
        viewBox: '0 0 140 140',
        fill: 'none',
        xmlns: 'http://www.w3.org/2000/svg',
        'aria-hidden': 'true',
      },
      h('path', {
        d: 'M8 8 H128 C126 17 116 20 105 23 C58 34 34 58 23 105 C20 116 17 126 8 128 Z',
        stroke: color,
        strokeWidth: '2.4',
        strokeLinejoin: 'round',
      }),
      h('path', { d: 'M8 58 A50 50 0 0 0 58 8', stroke: color, strokeWidth: '2.1' }),
      h('path', {
        d: 'M8 76 A68 68 0 0 0 76 8',
        stroke: color,
        strokeWidth: '1.8',
        strokeDasharray: '6 6',
      }),
      h('line', { x1: '8', y1: '8', x2: '36', y2: '36', stroke: color, strokeWidth: '2' }),
      h('line', { x1: '8', y1: '8', x2: '46', y2: '21', stroke: color, strokeWidth: '1.8' }),
      h('line', { x1: '8', y1: '8', x2: '21', y2: '46', stroke: color, strokeWidth: '1.8' }),
      h('line', { x1: '8', y1: '8', x2: '50', y2: '12', stroke: color, strokeWidth: '1.5' }),
      h('line', { x1: '8', y1: '8', x2: '12', y2: '50', stroke: color, strokeWidth: '1.5' }),
      h('path', { d: 'M68 8 A16 16 0 0 0 100 8', stroke: color, strokeWidth: '2' }),
      h('circle', { cx: '84', cy: '12', r: '5', fill: color }),
      h('path', { d: 'M8 68 A16 16 0 0 1 8 100', stroke: color, strokeWidth: '2' }),
      h('circle', { cx: '12', cy: '84', r: '5', fill: color })
    );
  }

  function SectionHeading({ title, scriptSubtitle, description, className = '' }) {
    return h(
      'header',
      { className: 'section-heading text-center ' + className },
      h(
        'div',
        { className: 'heading-lockup position-relative d-inline-block' },
        h('h2', { className: 'heading-serif text-uppercase mb-0' }, title),
        h('span', { className: 'heading-script' }, scriptSubtitle)
      ),
      description && h('p', { className: 'section-intro mx-auto mt-3 mb-0' }, description)
    );
  }

  function TarotCardsIllustration({ className = '' }) {
    const sunRays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) =>
      h('path', {
        key: deg,
        d: 'M60 56 L63 63 L57 63 Z',
        fill: deg % 60 === 0 ? '#4A3A33' : 'none',
        stroke: '#4A3A33',
        strokeWidth: '1.2',
        transform: 'rotate(' + deg + ' 60 83)',
      })
    );

    return h(
      'svg',
      {
        className: 'tarot-illustration ' + className,
        viewBox: '0 0 280 205',
        fill: 'none',
        xmlns: 'http://www.w3.org/2000/svg',
        'aria-hidden': 'true',
      },
      // Carta esquerda — XIX THE SUN
      h(
        'g',
        { transform: 'translate(22 24) rotate(-13 60 80)' },
        h('rect', {
          x: '6',
          y: '6',
          width: '108',
          height: '156',
          rx: '10',
          fill: '#F7E5E2',
          stroke: '#4A3A33',
          strokeWidth: '2.2',
        }),
        h('rect', {
          x: '13',
          y: '13',
          width: '94',
          height: '142',
          rx: '6',
          stroke: '#7A6A66',
          strokeWidth: '1.2',
        }),
        h('rect', {
          x: '38',
          y: '16',
          width: '44',
          height: '15',
          rx: '3',
          fill: '#F2D8D5',
          stroke: '#4A3A33',
          strokeWidth: '1.2',
        }),
        h(
          'text',
          {
            x: '60',
            y: '27',
            textAnchor: 'middle',
            fill: '#3D2F28',
            fontSize: '9.5',
            fontFamily: 'Cormorant Garamond, serif',
            fontWeight: '600',
          },
          'XIX'
        ),
        h('circle', {
          cx: '60',
          cy: '83',
          r: '19',
          fill: '#F2D8D5',
          stroke: '#4A3A33',
          strokeWidth: '1.8',
        }),
        ...sunRays,
        h('circle', { cx: '53', cy: '80', r: '1.5', fill: '#4A3A33' }),
        h('circle', { cx: '67', cy: '80', r: '1.5', fill: '#4A3A33' }),
        h('path', {
          d: 'M55 88 Q60 92 65 88',
          stroke: '#4A3A33',
          strokeWidth: '1.3',
          strokeLinecap: 'round',
        }),
        h('circle', { cx: '28', cy: '46', r: '1.4', fill: '#7A6A66' }),
        h('circle', { cx: '92', cy: '52', r: '1.4', fill: '#7A6A66' }),
        h('circle', { cx: '30', cy: '118', r: '1.4', fill: '#7A6A66' }),
        h(
          'text',
          {
            x: '60',
            y: '147',
            textAnchor: 'middle',
            fill: '#3D2F28',
            fontSize: '9.5',
            fontFamily: 'Cormorant Garamond, serif',
            fontWeight: '600',
            letterSpacing: '1.2',
          },
          'THE SUN'
        )
      ),
      // Carta direita — XVII THE STAR
      h(
        'g',
        { transform: 'translate(142 16) rotate(9 60 80)' },
        h('rect', {
          x: '6',
          y: '6',
          width: '108',
          height: '156',
          rx: '10',
          fill: '#F7E5E2',
          stroke: '#4A3A33',
          strokeWidth: '2.2',
        }),
        h('rect', {
          x: '13',
          y: '13',
          width: '94',
          height: '142',
          rx: '6',
          stroke: '#7A6A66',
          strokeWidth: '1.2',
        }),
        h('rect', {
          x: '38',
          y: '16',
          width: '44',
          height: '15',
          rx: '3',
          fill: '#F2D8D5',
          stroke: '#4A3A33',
          strokeWidth: '1.2',
        }),
        h(
          'text',
          {
            x: '60',
            y: '27',
            textAnchor: 'middle',
            fill: '#3D2F28',
            fontSize: '9.5',
            fontFamily: 'Cormorant Garamond, serif',
            fontWeight: '600',
          },
          'XVII'
        ),
        h('path', {
          d: 'M60 50 L66 76 L92 82 L66 88 L60 114 L54 88 L28 82 L54 76 Z',
          fill: '#4A3A33',
        }),
        h('path', {
          d: 'M60 62 L64 78 L80 82 L64 86 L60 102 L56 86 L40 82 L56 78 Z',
          fill: '#F7E5E2',
        }),
        h('path', {
          d: 'M44 66 L57 79 L76 66 L63 82 L76 98 L57 85 L44 98 L57 82 Z',
          stroke: '#4A3A33',
          strokeWidth: '1.2',
          fill: '#4A3A33',
        }),
        h('path', { d: 'M26 52 L37 44 L48 49', stroke: '#7A6A66', strokeWidth: '0.9' }),
        h('circle', { cx: '26', cy: '52', r: '1.4', fill: '#7A6A66' }),
        h('circle', { cx: '37', cy: '44', r: '1.4', fill: '#7A6A66' }),
        h('circle', { cx: '48', cy: '49', r: '1.4', fill: '#7A6A66' }),
        h('path', { d: 'M74 114 L86 108 L94 119', stroke: '#7A6A66', strokeWidth: '0.9' }),
        h('circle', { cx: '74', cy: '114', r: '1.4', fill: '#7A6A66' }),
        h('circle', { cx: '86', cy: '108', r: '1.4', fill: '#7A6A66' }),
        h('circle', { cx: '94', cy: '119', r: '1.4', fill: '#7A6A66' }),
        h(
          'text',
          {
            x: '60',
            y: '147',
            textAnchor: 'middle',
            fill: '#3D2F28',
            fontSize: '9.5',
            fontFamily: 'Cormorant Garamond, serif',
            fontWeight: '600',
            letterSpacing: '1.2',
          },
          'THE STAR'
        )
      )
    );
  }

  function LotusDivider() {
    return h(
      'div',
      {
        className: 'lotus-divider d-flex align-items-center justify-content-center gap-3 my-5',
        'aria-hidden': 'true',
      },
      h('span', { className: 'divider-line' }),
      h(LotusLogo, { size: 'xs', showText: false }),
      h('span', { className: 'divider-line' })
    );
  }

  window.SeleneOrnaments = {
    LotusLogo,
    CornerOrnament,
    SectionHeading,
    TarotCardsIllustration,
    LotusDivider,
  };
})();
