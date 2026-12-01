/* Pressed-flower style illustrations for week 2 (ช่อดอกไม้ความรู้สึก).
   Petals use radial gradients, faint veins, a paper-grain filter and a soft shadow so
   they read like dried, pressed flowers. Shapes are seeded so each flower always
   looks the same in the cards and in the bouquet. */
(function (EC) {
  const PAL = {
    pink: ['#e5a1b6', '#f2c3d0', '#fadce4', '#c97f98'],
    cream: ['#e6d6b4', '#f5eddb', '#fffaf0', '#cbb896'],
    mauve: ['#6e3358', '#b86f97', '#e9bdd2', '#8f4b72'],
    beige: ['#c4a27c', '#e2cbad', '#f4e8d7', '#b0906b'],
    sky: ['#8aa2cc', '#c1cfe9', '#f0f4fb', '#7a91bb'],
    white: ['#e3dccd', '#f6f1e7', '#fffdf8', '#d0c5b0'],
    rose: ['#d56d8b', '#ec9db2', '#f8cbd6', '#c05b79'],
    yellow: ['#e4b15e', '#f2d597', '#fbedca', '#d39f4c'],
    leaf: ['#557f3e', '#7ea45a', '#a6c582', '#46693a'],
    violet: ['#3f3797', '#655cc0', '#9a93dc', '#342d85'],
    blossom: ['#e78aa3', '#f5b7c7', '#fde4eb', '#d47290'],
    peri: ['#646fc1', '#929bdb', '#c6ccf0', '#545caa'],
    dusty: ['#b0566a', '#d48c98', '#efc6c9', '#9e4a5d'],
    lav: ['#7059ad', '#9f86d3', '#cbbcee', '#5d4996'],
    statice: ['#a84f72', '#cf88a3', '#ecbccd', '#94446a']
  };

  /* shared <defs>: gradients per palette, paper-grain + shadow filter */
  EC.ensureFlowerDefs = function () {
    if (document.getElementById('ecFlowerDefs')) return;
    const grads = Object.entries(PAL).map(([k, [a, b, c]]) => `
      <radialGradient id="pg-${k}" cx=".5" cy="1" r="1.05" fx=".5" fy="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>
      <radialGradient id="pc-${k}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${c}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient>`).join('');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'ecFlowerDefs';
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute';
    svg.innerHTML = `<defs>${grads}
      <filter id="press" x="-25%" y="-25%" width="150%" height="150%">
        <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 .3  0 0 0 0 .22  0 0 0 0 .15  0 0 0 .22 0" result="na"/>
        <feComposite in="na" in2="SourceGraphic" operator="in" result="tex"/>
        <feDropShadow in="SourceGraphic" dx=".8" dy="1.4" stdDeviation="1.1" flood-color="#5a4032" flood-opacity=".28" result="ds"/>
        <feMerge><feMergeNode in="ds"/><feMergeNode in="tex"/></feMerge>
      </filter>
      <filter id="paperGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .27  0 0 0 0 .18  0 0 0 .16 0" result="na"/>
        <feComposite in="na" in2="SourceGraphic" operator="in" result="tex"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="tex"/></feMerge>
      </filter>
      <linearGradient id="stemG" x1="0" x2="1"><stop offset="0" stop-color="#6d8a4c"/><stop offset="1" stop-color="#8fa86a"/></linearGradient>
      <radialGradient id="centerDark" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#4a3a2c"/><stop offset="1" stop-color="#1e1712"/></radialGradient>
      <radialGradient id="centerBrown" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#b58552"/><stop offset="1" stop-color="#6e4a2a"/></radialGradient>
      <radialGradient id="centerYellow" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#f6e08a"/><stop offset="1" stop-color="#d4a843"/></radialGradient>
    </defs>`;
    document.body.prepend(svg);
  };

  // seeded random so a flower always renders the same
  function rng(seed) { let s = 0; for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  const SHAPE = {
    round: (l, w) => `M0 0C${w} ${-l * .15} ${w * 1.05} ${-l * .85} 0 ${-l}C${-w * 1.05} ${-l * .85} ${-w} ${-l * .15} 0 0Z`,
    broad: (l, w) => `M0 0C${w * .9} ${-l * .2} ${w * 1.2} ${-l * .78} ${w * .5} ${-l * .97}Q${w * .15} ${-l * 1.06} 0 ${-l * .98}Q${-w * .15} ${-l * 1.06} ${-w * .5} ${-l * .97}C${-w * 1.2} ${-l * .78} ${-w * .9} ${-l * .2} 0 0Z`,
    pointed: (l, w) => `M0 0C${w} ${-l * .3} ${w * .65} ${-l * .78} 0 ${-l}C${-w * .65} ${-l * .78} ${-w} ${-l * .3} 0 0Z`,
    notch: (l, w) => `M0 0C${w} ${-l * .25} ${w * 1.1} ${-l * .8} ${w * .45} ${-l}L0 ${-l * .86}L${-w * .45} ${-l}C${-w * 1.1} ${-l * .8} ${-w} ${-l * .25} 0 0Z`,
    heart: (l, w) => `M0 0C${w * .25} ${-l * .3} ${w * 1.15} ${-l * .45} ${w * .95} ${-l * .85}C${w * .75} ${-l * 1.12} ${w * .12} ${-l * 1.05} 0 ${-l * .78}C${-w * .12} ${-l * 1.05} ${-w * .75} ${-l * 1.12} ${-w * .95} ${-l * .85}C${-w * 1.15} ${-l * .45} ${-w * .25} ${-l * .3} 0 0Z`
  };

  function ring(r, o) {
    // o: { n, shape, l, w, pal, rot, jitter, veins, start }
    let s = '';
    const n = o.n, pal = PAL[o.pal];
    for (let i = 0; i < n; i++) {
      const a = (o.rot || 0) + 360 / n * i + (r() - .5) * (o.jitter ?? 10);
      const l = o.l * (.9 + r() * .18), w = o.w * (.88 + r() * .2);
      const veins = o.veins === false ? '' : `<path d="M0 ${-l * .08}Q${(r() - .5) * w * .3} ${-l * .5} 0 ${-l * .9}M0 ${-l * .2}Q${w * .35} ${-l * .5} ${w * .4} ${-l * .8}M0 ${-l * .2}Q${-w * .35} ${-l * .5} ${-w * .4} ${-l * .8}" fill="none" stroke="${pal[3]}" stroke-width=".55" opacity=".45"/>`;
      s += `<g transform="rotate(${a.toFixed(1)}) translate(0 ${-(o.start || 0)})"><path d="${SHAPE[o.shape](l, w)}" fill="url(#pg-${o.pal})" stroke="${pal[3]}" stroke-width=".5" stroke-opacity=".5"/>${veins}</g>`;
    }
    return s;
  }
  const stamens = (r, n, len, col, tip) => Array.from({ length: n }, (_, i) => {
    const a = 360 / n * i + (r() - .5) * 20, l = len * (.75 + r() * .4);
    return `<g transform="rotate(${a.toFixed(1)})"><path d="M0 0Q${(r() - .5) * 3} ${-l / 2} 0 ${-l}" stroke="${col}" stroke-width=".7" fill="none"/><ellipse cx="0" cy="${-l}" rx="1.3" ry="1" fill="${tip}"/></g>`;
  }).join('');
  const dots = (r, n, rad, col) => Array.from({ length: n }, () => { const a = r() * 6.283, d = Math.sqrt(r()) * rad; return `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${(.5 + r() * .8).toFixed(1)}" fill="${col}"/>`; }).join('');

  function sprig(r, pal, opts) {
    // dried sprig: stem with clusters of tiny florets (statice / lavender)
    const p = PAL[pal];
    let s = `<path d="M0 30Q-2 6 1 -26" stroke="#7a8c58" stroke-width="1.6" fill="none"/>`;
    if (opts.branches) s += `<path d="M0 8Q8 0 12 -12M0 -2Q-9 -8 -12 -18M1 -14Q7 -20 8 -28" stroke="#7a8c58" stroke-width="1.1" fill="none"/>`;
    const pts = opts.pts;
    pts.forEach(([x, y, k]) => {
      for (let i = 0; i < k; i++) {
        const dx = x + (r() - .5) * 7, dy = y + (r() - .5) * 6, rr = 1.6 + r() * 1.6;
        s += `<ellipse cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(rr * (opts.tall ? 1.5 : 1)).toFixed(1)}" fill="${r() < .5 ? p[1] : p[0]}" stroke="${p[3]}" stroke-width=".35" opacity=".95"/>`;
      }
    });
    return s;
  }

  const PRESSED = {
    p_hydrangea: (r) => ring(r, { n: 4, shape: 'round', l: 24, w: 15, pal: 'pink', rot: 45 }) + `<circle r="2.2" fill="#9b6b8f"/>`,
    p_lily: (r) => ring(r, { n: 6, shape: 'pointed', l: 28, w: 9, pal: 'cream', rot: 10, jitter: 16 }) + `<circle r="4" fill="#e9e3b0" opacity=".8"/>` + stamens(r, 6, 17, '#a7a56a', '#b98a3e'),
    p_statice: (r) => sprig(r, 'statice', { branches: true, pts: [[1, -24, 7], [12, -12, 6], [-12, -18, 6], [8, -28, 5], [-4, -10, 4]] }),
    p_hollyhock: (r) => ring(r, { n: 5, shape: 'broad', l: 25, w: 17, pal: 'mauve', rot: 0 }) + `<circle r="7" fill="url(#centerDark)" opacity=".85"/>` + `<ellipse rx="2.4" ry="5" cy="-1" fill="#f4ecd6"/>` + dots(r, 10, 4, '#f6eed8'),
    p_daisy: (r) => ring(r, { n: 20, shape: 'pointed', l: 25, w: 3.6, pal: 'beige', jitter: 7 }) + ring(r, { n: 14, shape: 'pointed', l: 19, w: 3, pal: 'beige', rot: 9, veins: false }) + `<circle r="7.5" fill="url(#centerBrown)"/>` + dots(r, 16, 6, '#e3c48c'),
    p_delphinium: (r) => ring(r, { n: 5, shape: 'pointed', l: 25, w: 12, pal: 'sky', rot: 8, jitter: 14 }) + ring(r, { n: 4, shape: 'round', l: 10, w: 5, pal: 'white', rot: 30, veins: false }) + `<circle r="2.4" fill="#5d6a8a"/>`,
    p_anemone: (r) => ring(r, { n: 6, shape: 'round', l: 25, w: 14, pal: 'white', rot: 15 }) + `<circle r="8.5" fill="url(#centerDark)"/>` + dots(r, 14, 9.5, '#2a211a') + dots(r, 6, 4, '#6b5a48'),
    p_columbine: (r) => ring(r, { n: 5, shape: 'pointed', l: 27, w: 10, pal: 'rose', rot: 0 }) + ring(r, { n: 5, shape: 'round', l: 13, w: 6, pal: 'blossom', rot: 36 }) + stamens(r, 8, 8, '#e7cf8e', '#f2d77f'),
    p_hibiscus: (r) => ring(r, { n: 5, shape: 'broad', l: 26, w: 16, pal: 'yellow', rot: 20 }) + `<circle r="5" fill="#e09a4b" opacity=".55"/><path d="M0 0Q4 -12 3 -24" stroke="#d6a24e" stroke-width="1.6" fill="none"/>` + `<g transform="translate(3 -24)">${dots(r, 8, 3, '#c98a3a')}</g>`,
    p_clover: (r) => `<path d="M0 30Q-1 12 0 0" stroke="#5f7f43" stroke-width="1.8" fill="none"/>` + ring(r, { n: 3, shape: 'heart', l: 22, w: 13, pal: 'leaf', rot: 0, jitter: 8 }) + `<circle r="1.6" fill="#46693a"/>`,
    p_bell: (r) => {
      // side view of a bellflower: petals fan out from a calyx
      const p = PAL.violet;
      let s = `<path d="M-14 26Q-10 10 -4 2" stroke="#6e7d52" stroke-width="1.6" fill="none"/>`;
      for (let i = 0; i < 5; i++) {
        const a = 10 + i * 20 + (r() - .5) * 6, l = 24 * (.9 + r() * .15);
        s += `<g transform="translate(-4 2) rotate(${a.toFixed(1)})"><path d="${SHAPE.pointed(l, 8)}" fill="url(#pg-violet)" stroke="${p[3]}" stroke-width=".5" stroke-opacity=".5"/><path d="M0 -2Q0 ${-l * .5} 0 ${-l * .9}" stroke="${p[3]}" stroke-width=".5" opacity=".45" fill="none"/></g>`;
      }
      return s + `<path d="M-8 6Q-5 -1 0 2Q-3 6 -8 6z" fill="#7d8a4c"/>`;
    },
    p_sakura: (r) => ring(r, { n: 5, shape: 'notch', l: 24, w: 13, pal: 'blossom', rot: 0 }) + stamens(r, 12, 9, '#e7889f', '#c9576f') + `<circle r="2.4" fill="#e87e98"/>`,
    p_bluehydr: (r) => ring(r, { n: 4, shape: 'round', l: 25, w: 16, pal: 'peri', rot: 10 }) + `<circle r="2.6" fill="#f2f0e0"/>`,
    p_lavender: (r) => sprig(r, 'lav', { tall: true, pts: [[1, -26, 4], [0, -18, 4], [-1, -10, 4], [0, -2, 3], [1, 6, 3]] }),
    p_cosmos: (r) => [[-8, -6, 15], [9, -2, 14], [0, 10, 13]].map(([x, y, l]) => `<g transform="translate(${x} ${y}) scale(${(l / 24).toFixed(2)})">${ring(r, { n: 5, shape: 'notch', l: 24, w: 14, pal: 'dusty', rot: r() * 60 })}<circle r="2.6" fill="#d9c27a"/></g>`).join('')
  };

  const legacy = EC.flowerHead;
  EC.flowerHead = function (type) {
    if (!PRESSED[type]) return legacy(type);
    EC.ensureFlowerDefs();
    return `<g filter="url(#press)">${PRESSED[type](rng(type))}</g>`;
  };

  /* the 15 feelings of week 2 (from the expert's reference design) */
  EC.FLOWERS = [
    { id: 'happy', name: 'ดีใจ', ex: 'รู้สึกมีความสุข เมื่อเห็นความก้าวหน้าของเด็ก', flower: 'p_hydrangea', color: '#f2c3d0', tag: '#f6c9d3' },
    { id: 'proud', name: 'ภูมิใจ', ex: 'รู้สึกภาคภูมิใจ ในความพยายามของเด็ก', flower: 'p_lily', color: '#f5eddb', tag: '#f3d9a4' },
    { id: 'worried', name: 'กังวล', ex: 'รู้สึกไม่สบายใจ หรือกลัวว่าจะเกิดปัญหา', flower: 'p_statice', color: '#cf88a3', tag: '#e0d3ec' },
    { id: 'angry', name: 'หงุดหงิด', ex: 'รู้สึกไม่พอใจ หรือรำคาญ', flower: 'p_hollyhock', color: '#b86f97', tag: '#efb4ad' },
    { id: 'tired', name: 'เหนื่อย', ex: 'รู้สึกอ่อนแรง หรือหมดพลัง', flower: 'p_daisy', color: '#e2cbad', tag: '#ead9c4' },
    { id: 'sad', name: 'เศร้า', ex: 'รู้สึกเสียใจ หรือท้อใจ', flower: 'p_delphinium', color: '#c1cfe9', tag: '#c8d6ec' },
    { id: 'calm', name: 'สงบ', ex: 'รู้สึกผ่อนคลาย และสบายใจ', flower: 'p_anemone', color: '#f6f1e7', tag: '#d6dfc6' },
    { id: 'confused', name: 'สับสน', ex: 'ไม่แน่ใจว่าจะจัดการ อย่างไรต่อ', flower: 'p_columbine', color: '#ec9db2', tag: '#d9cfe9' },
    { id: 'pressured', name: 'กดดัน', ex: 'รู้สึกเครียด หรือต้องรีบจัดการ', flower: 'p_hibiscus', color: '#f2d597', tag: '#f4d39b' },
    { id: 'hopeful', name: 'หวัง', ex: 'รู้สึกมีความหวัง ว่าเด็กจะพัฒนาขึ้น', flower: 'p_clover', color: '#a6c582', tag: '#d3e1c0' },
    { id: 'relieved', name: 'โล่งใจ', ex: 'รู้สึกสบายใจ เมื่อสถานการณ์คลี่คลาย', flower: 'p_bell', color: '#9a93dc', tag: '#c8d6ec' },
    { id: 'love', name: 'รัก/เอ็นดู', ex: 'รู้สึกอบอุ่น และผูกพันกับเด็ก', flower: 'p_sakura', color: '#f5b7c7', tag: '#f3bfc3' },
    { id: 'confident', name: 'มั่นใจ', ex: 'รู้สึกพร้อม และเชื่อมั่นในการสอน', flower: 'p_bluehydr', color: '#929bdb', tag: '#d6d3ef' },
    { id: 'bored', name: 'เบื่อ', ex: 'รู้สึกจำเจ หรือขาดแรงจูงใจ', flower: 'p_lavender', color: '#9f86d3', tag: '#c8d6ec' },
    { id: 'discouraged', name: 'ท้อ', ex: 'รู้สึกหมดกำลังใจ หรืออยากพัก', flower: 'p_cosmos', color: '#d48c98', tag: '#f3c9c4' }
  ];

  /* bouquet decoration options */
  EC.WRAPS = [
    { id: 'kraft', name: 'กระดาษคราฟต์', back: '#c9a37a', front: '#dcbb92', line: '#b58d63' },
    { id: 'cream', name: 'ครีมวินเทจ', back: '#e9dcc4', front: '#f6eedd', line: '#d6c6a6' },
    { id: 'blush', name: 'ชมพูพาสเทล', back: '#ecbcc5', front: '#f6d6dc', line: '#dba3ae' },
    { id: 'sage', name: 'เขียวเสจ', back: '#b9c9a6', front: '#d4e0c4', line: '#a3b58e' },
    { id: 'lilac', name: 'ม่วงไลแลค', back: '#cdbfe3', front: '#e3daf1', line: '#b6a6d3' },
    { id: 'news', name: 'หนังสือพิมพ์', back: '#ddd8cc', front: '#eeebe3', line: '#b9b2a2', print: true }
  ];
  EC.RIBBONS = [
    { id: 'satin-pink', name: 'โบว์ผ้าซาตินชมพู', c1: '#ec9fb0', c2: '#f7c3ce' },
    { id: 'red', name: 'โบว์แดง', c1: '#c4485a', c2: '#e07383' },
    { id: 'sky', name: 'โบว์ฟ้า', c1: '#8fb2dc', c2: '#bcd2ee' },
    { id: 'gold', name: 'โบว์ทอง', c1: '#d5a948', c2: '#efd287' },
    { id: 'twine', name: 'เชือกป่าน', c1: '#a07a50', c2: '#c49f72', twine: true }
  ];
  EC.FILLERS = [
    { id: 'gyp', name: 'ยิปโซ' },
    { id: 'euca', name: 'ใบยูคาลิปตัส' },
    { id: 'none', name: 'ไม่ใส่' }
  ];
})(window.EC);
