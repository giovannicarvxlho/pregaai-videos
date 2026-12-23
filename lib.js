// Primitivas de desenho e animação. Tudo é função pura do tempo: o mesmo t
// sempre gera o mesmo quadro, então o render pode pular, repetir e paralelizar.

// Formato: vertical 1080×1920 (Shorts) ou, com FORMAT = 'wide' no data.js do episódio,
// horizontal 1920×1080 (vídeo longo). O data.js carrega antes deste arquivo.
const WIDE = typeof FORMAT !== 'undefined' && FORMAT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  out: (t) => 1 - Math.pow(1 - t, 3),
  in: (t) => t * t * t,
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  sine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
};
function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const f1 = (n) => Math.round(n * 10) / 10;

// Paleta: neutros e escala azul do PregaAI (src/constants/theme.ts e
// docs/design.md §2.3). Âmbar, pêssego, vermelho e verde vêm da paleta base.
const C = {
  paper: '#F8F7F4', white: '#FFFFFF', ink: '#37352F', inkDeep: '#181614', muted: '#87857F', border: '#D2D1CE',
  g100: '#FBF9F8', g200: '#F8F4F1', g300: '#EFE8E4', g400: '#D1C6BF', g500: '#B5A399', g600: '#AB988C', g700: '#7B7471', g800: '#292726',
  ch100: '#73767D', ch200: '#595A5C', ch300: '#505153', ch400: '#444547', ch500: '#353638', ch600: '#2F3032', ch900: '#222324', ch1100: '#191A1C',
  d1: '#191919', d2: '#202020', d3: '#2B2B2B', d0: '#0C0C0C',
  b300: '#AAD1FF', b400: '#6FB1FC', b500: '#2383E2', b600: '#0675D3',
  a300: '#F9D779', a400: '#E4B750', a600: '#B67700',
  p300: '#FFC19B', p400: '#D4946C', p500: '#BA7A53', p600: '#A2653F',
  r300: '#FFAEB7', r400: '#E3858F', r600: '#BB515E',
  gr300: '#A1E0A9', gr400: '#76C382', gr600: '#319751',
  olive: '#B9B79C', oliveDk: '#9E9C80', wood: '#6B4A33',
};

// Medida de texto com as fontes já carregadas (para dimensionar etiquetas em SVG).
const _ctx = document.createElement('canvas').getContext('2d');
function measure(text, font) { _ctx.font = font; return _ctx.measureText(text).width; }
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---------- céu, terreno e cenário ----------

function rect(x, y, w, h, fill, extra = '') { return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}" ${extra}/>`; }

function skyGrad(id, stops) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
function radial(id, color, op = 1) {
  return `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${op}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
}

// Morro suave: soma de senoides, fechado até o pé da tela.
function hills(y0, amp, freq, seed, fill, ox = 0, x0 = -400, x1 = W + 400) {
  const r = rng(seed); const ph1 = r() * 6.28, ph2 = r() * 6.28, ph3 = r() * 6.28;
  let d = `M ${x0} ${H + 400}`;
  for (let x = x0; x <= x1; x += 24) {
    const u = x + ox;
    const y = y0 - amp * (0.55 * Math.sin(u * freq + ph1) + 0.3 * Math.sin(u * freq * 2.1 + ph2) + 0.15 * Math.sin(u * freq * 4.3 + ph3));
    d += ` L ${x} ${f1(y)}`;
  }
  return `<path d="${d} L ${x1} ${H + 400} Z" fill="${fill}"/>`;
}

function sun(x, y, r, t = 0) {
  const pulse = 1 + 0.03 * Math.sin(t * 1.5);
  return `<circle cx="${x}" cy="${y}" r="${f1(r * 2.4 * pulse)}" fill="${C.a300}" opacity="0.18"/>
    <circle cx="${x}" cy="${y}" r="${f1(r * 1.5)}" fill="${C.a300}" opacity="0.25"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${C.a300}"/>`;
}

// Nuvem com sombra dura embaixo (a "edge" da marca).
function cloud(x, y, s, fill = C.white, edge = '#E7E2DB') {
  const parts = [[0, 0, 46], [52, -18, 58], [112, 0, 44], [56, 14, 50]];
  const body = (dy, c) => parts.map(([px, py, r]) => `<circle cx="${px}" cy="${py + dy}" r="${r}" fill="${c}"/>`).join('') +
    `<rect x="0" y="${dy}" width="112" height="${44 + 10}" fill="${c}"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${body(10, edge)}${body(0, fill)}</g>`;
}

function stars(t, n, seed, yMax = 1000, op = 1) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * yMax, rad = 1.2 + r() * 2.6, ph = r() * 6.28, sp = 1 + r() * 2;
    const o = op * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * sp + ph)));
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rad)}" fill="#fff" opacity="${f1(o * 100) / 100}"/>`;
  }
  return s;
}
function moon(x, y, r, sky) {
  return `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="#fff" opacity="0.05"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${C.paper}"/>
    <circle cx="${x + r * 0.42}" cy="${y - r * 0.18}" r="${r * 0.92}" fill="${sky}"/>`;
}

// Traço de tinta do cenário (o mesmo das pessoas).
const ink = (w = 5, c = C.ink) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`;

// Caverna: massa de pedra com abertura escura.
function cave(x, base, s = 1, tone = 'day') {
  const day = tone === 'day';
  const rock = day ? C.g500 : '#3A3836', facet = day ? C.g600 : '#302E2C', crack = day ? C.g700 : '#262422', ol = day ? C.ink : '#0E0D0C';
  return `<g transform="translate(${x} ${base}) scale(${s})">
    <path d="M -330 0 C -340 -170 -250 -380 -60 -440 C 120 -490 300 -360 330 -170 C 340 -90 336 -30 340 0 Z" fill="${rock}" ${ink(6, ol)}/>
    <path d="M 64 -452 C 200 -428 308 -330 327 -170 C 337 -90 333 -30 337 -3 L 152 -3 C 192 -150 172 -330 64 -452 Z" fill="${facet}"/>
    <path d="M -230 -250 C -200 -300 -160 -330 -110 -350" stroke="${crack}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M 200 -300 C 230 -260 250 -220 256 -170" stroke="${crack}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M -270 -60 C -250 -80 -220 -84 -196 -70" stroke="${crack}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M -120 0 L -120 -150 C -120 -270 110 -270 110 -150 L 110 0 Z" fill="${C.g800}" ${ink(6, ol)}/>
    <path d="M -80 0 L -80 -140 C -80 -220 70 -220 70 -140 L 70 0 Z" fill="#1A1817"/>
  </g>`;
}

// Cidade murada. o.fire põe as casas em chamas e escurece tudo.
function city(x, base, s, t, o = {}) {
  const dark = !!o.fire, ol = dark ? '#120E0C' : C.ink;
  const wall = dark ? '#3B302A' : C.g300, wallSh = dark ? '#2E2621' : C.g400, house = dark ? '#45372F' : '#FFFFFF', houseSh = dark ? '#33291F' : C.g300, win = dark ? C.a400 : C.g700;
  let g = '';
  const houses = [[-200, 150, 120], [-90, 196, 100], [10, 236, 120], [120, 170, 100], [200, 140, 90]];
  houses.forEach(([hx, hh, hw], i) => {
    g += rect(hx, -hh, hw, hh, house, ink(5, ol)) + rect(hx + hw * 0.66, -hh + 2.5, hw * 0.34 - 2.5, hh - 2.5, houseSh);
    g += rect(hx + hw * 0.2, -hh + 30, 18, 24, win, `rx="4" ${ink(3, ol)}`);
    if (hh > 160) g += rect(hx + hw * 0.2, -hh + 82, 18, 24, win, `rx="4" ${ink(3, ol)}`);
    if (o.fire) g += flames(hx + hw * 0.5, -hh + 2, 0.8 + (i % 3) * 0.25, t, i);
  });
  g += rect(-280, -120, 560, 120, wall, ink(5, ol)) + rect(122, -117.5, 155.5, 115, wallSh);
  for (let i = 0; i < 12; i++) g += rect(-280 + i * 48, -146, 26, 28, i > 8 ? wallSh : wall, ink(5, ol));
  g += rect(-320, -190, 70, 190, wallSh, ink(5, ol)) + rect(250, -190, 70, 190, wallSh, ink(5, ol));
  for (let i = 0; i < 2; i++) g += rect(-320 + i * 44, -212, 26, 24, wallSh, ink(5, ol)) + rect(250 + i * 44, -212, 26, 24, wallSh, ink(5, ol));
  g += `<path d="M -50 0 L -50 -60 C -50 -100 50 -100 50 -60 L 50 0 Z" fill="${dark ? '#1A1512' : C.g700}" ${ink(5, ol)}/>`;
  if (o.fire) g += flames(-285, -212, 1.2, t, 7) + flames(285, -212, 1.0, t, 9);
  return `<g transform="translate(${x} ${base}) scale(${s})">${g}</g>`;
}

function tent(x, base, s, fill = C.ch400, shadeC = C.ch500, flag = C.r400, ol = C.ink) {
  return `<g transform="translate(${x} ${base}) scale(${s})">
    <line x1="0" y1="-150" x2="0" y2="-212" stroke="${ol}" stroke-width="13" stroke-linecap="round"/><line x1="0" y1="-150" x2="0" y2="-212" stroke="${C.wood}" stroke-width="5" stroke-linecap="round"/>
    <path d="M 0 -212 L 46 -199 L 0 -184 Z" fill="${flag}" ${ink(4, ol)}/>
    <path d="M -110 0 C -80 -40 -30 -110 0 -150 C 30 -110 80 -40 110 0 Z" fill="${fill}" ${ink(5, ol)}/>
    <path d="M 2 -146 C 32 -106 78 -42 106 -3 L 2 -3 Z" fill="${shadeC}"/>
    <path d="M -16 0 L 0 -70 L 16 0 Z" fill="#141414" ${ink(4, ol)}/>
  </g>`;
}

function well(x, base, s, glow = 0) {
  const post = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.wood}" stroke-width="12" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${base}) scale(${s})">
    ${glow ? `<circle cx="0" cy="-60" r="180" fill="url(#gBlue)" opacity="${f1(glow * 100) / 100}"/>` : ''}
    ${post(-62, -40, -62, -170)}${post(62, -40, 62, -170)}${post(-78, -168, 78, -168)}
    <line x1="0" y1="-166" x2="0" y2="-102" stroke="${C.ink}" stroke-width="4"/>
    <path d="M -15 -102 L 15 -102 L 11 -76 L -11 -76 Z" fill="${C.p400}" ${ink(4)}/>
    <path d="M -84 -50 L 84 -50 L 80 0 L -80 0 Z" fill="${C.g500}" ${ink(5)}/>
    <path d="M 32 -48 L 81.5 -48 L 78 -2.5 L 32 -2.5 Z" fill="${C.g600}"/>
    <ellipse cx="0" cy="-50" rx="86" ry="17" fill="${C.g300}" ${ink(5)}/>
    <ellipse cx="0" cy="-50" rx="62" ry="10" fill="${C.b500}" ${ink(3)}/>
  </g>`;
}

// Oliveira: contorno só na borda de fora da copa (traço largo por baixo).
function olive(x, base, s, c1 = C.olive, c2 = C.oliveDk, ol = C.ink) {
  const blobs = [[-40, -130, 44, c2], [34, -136, 48, c2], [-6, -172, 50, c1], [-46, -142, 34, c1], [40, -148, 36, c1]];
  return `<g transform="translate(${x} ${base}) scale(${s})">
    <path d="M -9 0 C -7 -40 -19 -70 -5 -112 L 9 -112 C 5 -70 15 -40 11 0 Z" fill="${C.wood}" ${ink(5, ol)}/>
    ${blobs.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r + 5}" fill="${ol}"/>`).join('')}
    ${blobs.map(([bx, by, r, c]) => `<circle cx="${bx}" cy="${by}" r="${r}" fill="${c}"/>`).join('')}
  </g>`;
}

function throne(x, base, s, fill = C.a400) {
  return `<g transform="translate(${x} ${base}) scale(${s})">
    <path d="M -70 0 L -70 -140 L -86 -150 L -86 -330 C -86 -360 86 -360 86 -330 L 86 -150 L 70 -140 L 70 0 Z" fill="${fill}" ${ink(6)}/>
    <path d="M -60 -170 L -60 -320 C -60 -336 60 -336 60 -320 L 60 -170 Z" fill="${C.r600}" ${ink(5)}/>
    <rect x="-96" y="-160" width="192" height="34" rx="10" fill="${shade(fill, 0.85)}" ${ink(5)}/>
  </g>`;
}

// Carro de guerra de lado (voltado para a direita); horse = desenha o cavalo.
function chariot(x, base, s, o = {}) {
  const fill = o.fill || C.g500, ol = o.ol || C.ink, sil = o.sil, c = (v) => sil || v;
  const wr = 70, ph = o.spin || 0;
  let g = '';
  if (o.horse) {
    const gal = o.gallop, lg = (lx, k) => `<rect x="${lx - 12}" y="-124" width="24" height="126" rx="12" fill="${c('#5A4636')}" ${ink(4, ol)} transform="rotate(${gal == null ? 0 : f1(Math.sin(gal + k) * 14)} ${lx} -122)"/>`;
    g += `<g transform="translate(250 0)">${lg(-70, 0)}${lg(-40, 2)}${lg(60, 1)}${lg(90, 3)}
      <ellipse cx="10" cy="-166" rx="118" ry="60" fill="${c('#6B5342')}" ${ink(5, ol)}/>
      <path d="M 70 -196 L 132 -282 L 186 -268 L 128 -150 Z" fill="${c('#6B5342')}" ${ink(5, ol)}/>
      <path d="M 70 -200 L 128 -286 L 112 -292 L 56 -206 Z" fill="${c('#3A2E25')}" ${ink(4, ol)}/>
      <ellipse cx="176" cy="-262" rx="44" ry="24" transform="rotate(28 176 -262)" fill="${c('#6B5342')}" ${ink(5, ol)}/>
      <path d="M 120 -280 L 150 -300 L 150 -270 Z" fill="${c('#4A3A2E')}" ${ink(4, ol)}/>
      <path d="M -108 -170 C -150 -160 -160 -110 -150 -80" fill="none" stroke="${c('#3A2E25')}" stroke-width="16" stroke-linecap="round"/></g>`;
    g += `<line x1="90" y1="-110" x2="260" y2="-150" stroke="${ol}" stroke-width="14" stroke-linecap="round"/><line x1="90" y1="-110" x2="260" y2="-150" stroke="${c(C.wood)}" stroke-width="7" stroke-linecap="round"/>`;
  }
  if (o.rider) g += o.rider;
  g += `<path d="M -110 -60 L -110 -170 L -96 -170 L -80 -90 L 100 -90 L 110 -60 Z" fill="${c(fill)}" ${ink(6, ol)}/>`;
  g += `<path d="M -110 -170 L -96 -170 L -80 -90 L -110 -90 Z" fill="${c(shade(fill, 0.8))}"/>`;
  g += `<circle cx="0" cy="-${wr}" r="${wr}" fill="${c(C.g600)}" ${ink(6, ol)}/><circle cx="0" cy="-${wr}" r="${wr - 14}" fill="none" stroke="${c(C.wood)}" stroke-width="8"/>`;
  for (let k = 0; k < 6; k++) { const a = ph + (k * Math.PI) / 3; g += `<line x1="0" y1="-${wr}" x2="${f1(Math.cos(a) * (wr - 12))}" y2="${f1(-wr + Math.sin(a) * (wr - 12))}" stroke="${c(C.wood)}" stroke-width="6"/>`; }
  g += `<circle cx="0" cy="-${wr}" r="12" fill="${c(C.g700)}" ${ink(4, ol)}/>`;
  return `<g transform="translate(${f1(x)} ${f1(base)}) scale(${o.flip ? -s : s} ${s})">${g}</g>`;
}

function sheep(x, base, s, t = 0, look = 1) {
  const blobs = [[-30, -70, 30], [0, -82, 34], [30, -70, 30], [-12, -50, 30], [18, -50, 30]];
  return `<g transform="translate(${f1(x)} ${f1(base)}) scale(${f1(look * s * 100) / 100} ${s})">
    <rect x="-28" y="-40" width="10" height="40" rx="5" fill="${C.g800}" ${ink(3)}/><rect x="18" y="-40" width="10" height="40" rx="5" fill="${C.g800}" ${ink(3)}/>
    ${blobs.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r + 5}" fill="${C.ink}"/>`).join('')}
    ${blobs.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r}" fill="#FBF9F8"/>`).join('')}
    <ellipse cx="${f1(60 + Math.sin(t * 2) * 2)}" cy="-82" rx="20" ry="16" fill="${C.g700}" ${ink(4)}/>
  </g>`;
}

// ---------- mar da Galileia, barco, rede e peixes (João 21; Lucas 5) ----------
// Mar: água do y0 até o pé da tela, com ondinhas que andam devagar. tom: 'day', 'dawn' (amanhecer) ou 'night'.
function mar(t, y0, tom = 'day', ox = 0) {
  const P = { day: [C.b400, C.b500, '#FFFFFF'], dawn: ['#6F8FA6', '#3E5A70', '#FBE3CF'], night: ['#202C38', '#121A22', '#56677A'] }[tom];
  let s = `<linearGradient id="gMar_${tom}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient>`;
  s += `<rect x="-600" y="${f1(y0)}" width="${W + 1200}" height="${f1(H - y0 + 600)}" fill="url(#gMar_${tom})"/>`;
  const r = rng(91);
  for (let i = 0; i < (WIDE ? 30 : 20); i++) {
    const d = r(), y = y0 + 14 + d * Math.max(40, H - y0 - 10), len = 34 + d * 80, sp = 8 + d * 22;
    const span = W + 400, x = ((((r() * span + t * sp - ox * (0.5 + d)) % span) + span) % span) - 200;
    s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(len / 2)} ${f1(-8 - d * 6)} ${f1(len)} 0" stroke="${P[2]}" stroke-width="${f1(3 + d * 3)}" fill="none" opacity="${f1((0.3 + d * 0.3) * 100) / 100}" stroke-linecap="round"/>`;
  }
  return s;
}
// Peixe de lado (não é o peixe da marca): corpo, rabo e olho, no traço de tinta.
function peixe(x, y, s = 1, ang = 0, col = '#9DB3BF', ol = C.ink) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${f1(s * 100) / 100})">
    <path d="M -28 0 L -54 -17 L -51 17 Z" fill="${shade(col, 0.82)}" ${ink(4, ol)}/>
    <path d="M -36 0 C -20 -21 22 -21 40 0 C 22 21 -20 21 -36 0 Z" fill="${col}" ${ink(4, ol)}/>
    <path d="M 8 -14 C 2 -6 2 6 8 14" stroke="${shade(col, 0.75)}" stroke-width="3" fill="none"/>
    <circle cx="26" cy="-4" r="3.6" fill="${ol}"/>
  </g>`;
}
const PEIXES = ['#9DB3BF', '#B8C7CF', '#8FA3AE', '#C9B8A6'];
// Barco de pesca de lado, com a linha d'água em y. o.inside: o que vai dentro (pessoas com os pés em y - 46*s),
// desenhado antes do casco e balançando junto; o.water: cor da água que cobre o fundo; o.t: balanço; o.mast: mastro.
function barco(x, y, s = 1, o = {}) {
  const ol = o.ol || C.ink, rock = o.t == null ? 0 : Math.sin(o.t * 1.3) * 1.6, bob = o.t == null ? 0 : Math.sin(o.t * 1.7) * 4;
  const hull = `<path d="M -330 -96 C -300 -96 300 -96 330 -96 C 318 -30 250 18 160 26 L -160 26 C -250 18 -318 -30 -330 -96 Z" fill="${o.fill || '#7A563B'}" ${ink(7, ol)}/>
    <path d="M -318 -66 C -200 -62 200 -62 318 -66" stroke="${shade(o.fill || '#7A563B', 0.75)}" stroke-width="7" fill="none"/>
    <path d="M -300 -30 C -200 -24 200 -24 300 -30" stroke="${shade(o.fill || '#7A563B', 0.75)}" stroke-width="6" fill="none"/>
    <path d="M 318 -94 C 340 -120 352 -150 346 -176" stroke="${ol}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M 318 -94 C 340 -120 352 -150 346 -176" stroke="${o.fill || '#7A563B'}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M -318 -94 C -336 -116 -344 -140 -340 -160" stroke="${ol}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M -318 -94 C -336 -116 -344 -140 -340 -160" stroke="${o.fill || '#7A563B'}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const mast = o.mast ? `<line x1="-40" y1="-96" x2="-40" y2="-520" stroke="${ol}" stroke-width="16" stroke-linecap="round"/><line x1="-40" y1="-96" x2="-40" y2="-520" stroke="${C.wood}" stroke-width="8" stroke-linecap="round"/>` : '';
  const water = o.water ? `<path d="M -360 0 q 45 -9 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 L 360 44 C 200 50 -200 50 -360 44 Z" fill="${o.water}"/>` : '';
  return `<g transform="translate(${f1(x)} ${f1(y + bob)}) rotate(${f1(rock)}) scale(${f1(s * 1000) / 1000})">${mast}<g transform="scale(${f1(1000 / s) / 1000})">${o.inside ? `<g transform="translate(${f1(-x)} ${f1(-y)})">${o.inside}</g>` : ''}</g>${hull}${water}</g>`;
}
// Rede de pesca: um saco de malha preso de (x0, y0) a (x1, y1), com o fundo d abaixo; n peixes dentro.
// o.id: prefixo do recorte (cada rede do quadro com o seu); o.t: os peixes mexem; o.fs: tamanho dos peixes;
// o.rasga (0..1): o fundo começa a abrir e um peixe escapa (Lucas 5:6); o.boias: boias na borda de cima.
function rede(x0, y0, x1, y1, d, n = 0, o = {}) {
  const id = o.id || 'rede', ol = o.ol || C.ink, my = Math.max(y0, y1), t = o.t || 0;
  const path = `M ${f1(x0)} ${f1(y0)} C ${f1(x0 + (x1 - x0) * 0.04)} ${f1(my + d)} ${f1(x1 - (x1 - x0) * 0.04)} ${f1(my + d)} ${f1(x1)} ${f1(y1)} Z`;
  const r = rng(o.seed || 5);
  let f = '';
  for (let i = 0; i < n; i++) {
    const u = 0.08 + 0.84 * r(), v = r(), top = lerp(y0, y1, u), bot = my + d * 0.7 * (1 - Math.pow(2 * u - 1, 2)) + 10;
    const fy = top + (bot - top) * (0.2 + 0.75 * v), wig = Math.sin(t * 9 + i * 1.7);
    f += peixe(lerp(x0, x1, u), fy + wig * 3, (o.fs || 0.8) * (0.8 + 0.4 * r()), (r() - 0.5) * 60 + wig * 10, PEIXES[i % 4], ol);
  }
  const xa = Math.min(x0, x1) - d - 60, xb = Math.max(x0, x1) + 60, ya = Math.min(y0, y1) - 20, L = (my + d) - ya + Math.abs(x1 - x0) + 120;
  let m = '';
  for (let x = xa; x < xb + d; x += o.step || 32) m += `M ${f1(x)} ${f1(ya)} l ${f1(L)} ${f1(L)} M ${f1(x + L)} ${f1(ya)} l ${f1(-L)} ${f1(L)} `;
  let s = `<clipPath id="${id}"><path d="${path}"/></clipPath>`;
  s += `<g clip-path="url(#${id})"><path d="${path}" fill="${o.bg || '#000'}" opacity="${o.bgOp ?? 0.12}"/>${f}<path d="${m}" stroke="${o.col || '#EDE6DC'}" stroke-width="${o.w || 3}" fill="none" opacity="0.85"/></g>`;
  s += `<path d="${path}" fill="none" stroke="${ol}" stroke-width="5" stroke-linejoin="round"/>`;
  if (o.rasga) {
    const cx = (x0 + x1) / 2, cy = my + d * 0.75, k = o.rasga;
    s += `<path d="M ${f1(cx - 40 * k)} ${f1(cy - 4)} L ${f1(cx - 14 * k)} ${f1(cy + 16 * k)} L ${f1(cx + 6)} ${f1(cy + 2)} L ${f1(cx + 26 * k)} ${f1(cy + 18 * k)} L ${f1(cx + 44 * k)} ${f1(cy - 2)}" stroke="${o.hole || '#2A2420'}" stroke-width="${f1(8 + 6 * k)}" fill="none" stroke-linecap="round"/>`;
    for (let j = 0; j < 4; j++) s += `<path d="M ${f1(cx - 30 + j * 20)} ${f1(cy + 6)} q ${f1(6 - j * 3)} ${f1(30 * k)} ${f1(-4 + j * 2)} ${f1(56 * k)}" stroke="${o.col || '#EDE6DC'}" stroke-width="3" fill="none" opacity="0.9"/>`;
    s += peixe(cx + 6, cy + 30 + 70 * k, (o.fs || 0.8), 80, PEIXES[1], ol);
  }
  if (o.boias !== false) for (let k = 0; k <= 6; k++) s += `<circle cx="${f1(lerp(x0, x1, k / 6))}" cy="${f1(lerp(y0, y1, k / 6))}" r="9" fill="${C.a400}" ${ink(4, ol)}/>`;
  return s;
}
// Pães redondos (n), lado a lado, com o pé em (x, y).
function paes(x, y, s = 1, n = 3, ol = C.ink) {
  let g = '';
  for (let i = 0; i < n; i++) {
    const px = x + (i - (n - 1) / 2) * 62 * s;
    g += `<ellipse cx="${f1(px)}" cy="${f1(y - 18 * s)}" rx="${f1(34 * s)}" ry="${f1(22 * s)}" fill="#C98E52" ${ink(4, ol)}/><path d="M ${f1(px - 16 * s)} ${f1(y - 26 * s)} q ${f1(16 * s)} ${f1(-8 * s)} ${f1(32 * s)} 0" stroke="#8C5A2E" stroke-width="${f1(4 * s)}" fill="none" stroke-linecap="round"/>`;
  }
  return g;
}

function dog(x, base, s, fill = '#2B2B2B', t = 0) {
  const lap = Math.sin(t * 9) * 3;
  return `<g transform="translate(${f1(x)} ${f1(base)}) scale(${s})" fill="${fill}">
    <rect x="-60" y="-70" width="12" height="70" rx="6"/><rect x="-36" y="-70" width="12" height="70" rx="6"/><rect x="34" y="-70" width="12" height="70" rx="6"/><rect x="56" y="-70" width="12" height="70" rx="6"/>
    <ellipse cx="0" cy="-86" rx="78" ry="30"/><path d="M -72 -96 C -100 -120 -110 -130 -104 -146" stroke="${fill}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M 60 -96 L 96 ${f1(-40 + lap)} L 122 ${f1(-30 + lap)} L 122 ${f1(-14 + lap)} L 90 ${f1(-20 + lap)} L 50 -70 Z"/><path d="M 88 ${f1(-44 + lap)} L 94 ${f1(-74 + lap)} L 108 ${f1(-46 + lap)} Z"/>
  </g>`;
}

// Mira (alvo) vermelha.
function target(x, y, r, t, op = 1) {
  return `<g transform="translate(${f1(x)} ${f1(y)})" opacity="${f1(op * 100) / 100}">
    <circle r="${r}" fill="none" stroke="${C.r600}" stroke-width="8" stroke-dasharray="${f1(r * 0.9)} ${f1(r * 0.67)}" transform="rotate(${f1(t * 60)})"/>
    <circle r="${f1(r * 0.4)}" fill="none" stroke="${C.r600}" stroke-width="6"/>
    <line x1="${-r - 20}" y1="0" x2="${-r * 0.55}" y2="0" stroke="${C.r600}" stroke-width="6"/><line x1="${r * 0.55}" y1="0" x2="${r + 20}" y2="0" stroke="${C.r600}" stroke-width="6"/>
    <line y1="${-r - 20}" x1="0" y2="${-r * 0.55}" x2="0" stroke="${C.r600}" stroke-width="6"/><line y1="${r * 0.55}" x1="0" y2="${r + 20}" x2="0" stroke="${C.r600}" stroke-width="6"/>
  </g>`;
}

// Arqueiro de perfil, virado para a direita, em silhueta. aim = ângulo do tiro
// (graus; negativo aponta para cima), draw = quanto a corda está puxada (0..1),
// nocked = flecha encaixada. Pés em (x, base); ~300 de altura em s = 1.
function archer(x, base, s, o = {}) {
  const c = o.fill || '#16110F', aim = o.aim ?? -35, draw = o.draw ?? 0, rim = o.rim;
  const hx = 70 - 56 * draw;
  const body = (col, w = 0) => {
    const k = (v) => v + w;
    return `<line x1="0" y1="-112" x2="40" y2="0" stroke="${col}" stroke-width="${k(24)}" stroke-linecap="round"/>
      <line x1="0" y1="-112" x2="-38" y2="0" stroke="${col}" stroke-width="${k(24)}" stroke-linecap="round"/>
      <path d="M -24 -120 C -26 -170 -16 -226 6 -238 C 24 -232 30 -176 26 -120 Z" fill="${col}" stroke="${col}" stroke-width="${k(0) || 0.1}" stroke-linejoin="round"/>
      <circle cx="16" cy="-266" r="${30 + w / 2}" fill="${col}"/>
      <path d="M -14 -268 C -14 -306 46 -306 46 -268 L 50 -262 L -18 -262 Z" fill="${col}" stroke="${col}" stroke-width="${k(0) || 0.1}"/>
      <g transform="rotate(${f1(aim)} 8 -222)">
        <line x1="8" y1="-222" x2="104" y2="-222" stroke="${col}" stroke-width="${k(18)}" stroke-linecap="round"/>
        <path d="M 100 -316 Q 156 -222 100 -128" fill="none" stroke="${col}" stroke-width="${k(10)}" stroke-linecap="round"/>
        <path d="M 8 -222 L ${f1(-22 + 30 * (1 - draw))} -196 L ${f1(hx)} -222" fill="none" stroke="${col}" stroke-width="${k(17)}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 100 -316 L ${f1(hx)} -222 L 100 -128" fill="none" stroke="${col}" stroke-width="${k(3)}"/>
        ${o.nocked ? `<line x1="${f1(hx)}" y1="-222" x2="${f1(hx + 130)}" y2="-222" stroke="${col}" stroke-width="${k(6)}" stroke-linecap="round"/><path d="M ${f1(hx + 146)} -222 L ${f1(hx + 124)} -232 L ${f1(hx + 124)} -212 Z" fill="${col}"/>` : ''}
      </g>`;
  };
  return `<g transform="translate(${f1(x)} ${f1(base)}) scale(${s})">
    <ellipse cx="0" cy="2" rx="60" ry="10" fill="#000" opacity="0.25"/>
    ${rim ? `<g transform="translate(-5 -3)">${body(rim, 2)}</g>` : ''}${body(c)}
  </g>`;
}

// Flecha de lado, ponta em (x, y), apontando no ângulo ang (graus).
function arrow(x, y, ang, s = 1, ol = C.ink) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${s})">
    <line x1="-150" y1="0" x2="-10" y2="0" stroke="${ol}" stroke-width="12" stroke-linecap="round"/><line x1="-150" y1="0" x2="-10" y2="0" stroke="${C.wood}" stroke-width="5" stroke-linecap="round"/>
    <path d="M 0 0 L -26 -12 L -26 12 Z" fill="${C.ch200}" ${ink(4, ol)}/>
    <path d="M -150 0 L -170 -14 L -136 0 L -170 14 Z" fill="${C.r400}" ${ink(3, ol)}/>
  </g>`;
}

function jar(x, y, s, rot = 0) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})">
    <path d="M -16 -62 L 16 -62 L 14 -46 C 40 -36 46 -6 34 18 C 26 34 -26 34 -34 18 C -46 -6 -40 -36 -14 -46 Z" fill="${C.p400}" ${ink(5)}/>
    <path d="M 10 -44 C 38 -34 42 -6 32 16 C 28 24 20 28 12 29 C 26 6 26 -22 10 -44 Z" fill="${C.p500}"/>
    <rect x="-21" y="-70" width="42" height="12" rx="6" fill="${C.p500}" ${ink(4)}/>
  </g>`;
}

function flame(x, y, w, h, fill) {
  return `<path d="M ${f1(x)} ${f1(y)} C ${f1(x - w)} ${f1(y)} ${f1(x - w * 0.9)} ${f1(y - h * 0.55)} ${f1(x)} ${f1(y - h)} C ${f1(x + w * 0.9)} ${f1(y - h * 0.55)} ${f1(x + w)} ${f1(y)} ${f1(x)} ${f1(y)} Z" fill="${fill}"/>`;
}
function flames(x, y, s, t, seed) {
  let g = '';
  for (let k = 0; k < 3; k++) {
    const ph = seed * 1.7 + k * 2.1;
    const h = (90 + 30 * Math.sin(t * 9 + ph) + 18 * Math.sin(t * 17 + ph * 2)) * s;
    const dx = (k - 1) * 26 * s + Math.sin(t * 6 + ph) * 4;
    g += flame(x + dx, y, 26 * s, h, C.r400) + flame(x + dx, y, 18 * s, h * 0.72, C.p300) + flame(x + dx, y, 10 * s, h * 0.45, C.a300);
  }
  return `<circle cx="${x}" cy="${y - 40 * s}" r="${150 * s}" fill="url(#gAmber)" opacity="0.55"/>` + g;
}

function smoke(cx, base, t, n, seed, spread = 1, color = '#6E6862') {
  const r = rng(seed); let g = '';
  for (let i = 0; i < n; i++) {
    const off = r(), sp = 0.12 + r() * 0.06, sx = (r() - 0.5) * 120 * spread;
    const ph = (t * sp + off) % 1;
    const y = base - ph * 760, x = cx + sx + ph * 200 + Math.sin(t * 0.8 + i) * 20;
    const rad = 40 + ph * 150;
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rad)}" fill="${color}" opacity="${f1((1 - ph) * 0.45 * 100) / 100}"/>`;
  }
  return g;
}
function embers(cx, base, t, n, seed, w = 500) {
  const r = rng(seed); let g = '';
  for (let i = 0; i < n; i++) {
    const off = r(), sp = 0.25 + r() * 0.3, sx = (r() - 0.5) * w;
    const ph = (t * sp + off) % 1;
    const x = cx + sx + Math.sin(t * 3 + i) * 18 + ph * 80, y = base - ph * 700;
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(3 + r() * 3)}" fill="${i % 2 ? C.a300 : C.p300}" opacity="${f1((1 - ph) * 100) / 100}"/>`;
  }
  return g;
}

// Raio de luz vindo de cima.
function beam(x0, y0, x1, y1, w0, w1, op) {
  return `<path d="M ${x0 - w0} ${y0} L ${x0 + w0} ${y0} L ${x1 + w1} ${y1} L ${x1 - w1} ${y1} Z" fill="url(#gBeam)" opacity="${f1(op * 100) / 100}"/>`;
}

function dust(x, y, t, t0, n = 3, color = C.g400) {
  let g = '';
  for (let i = 0; i < n; i++) {
    const ph = clamp((t - t0 - i * 0.08) / 0.7);
    if (ph <= 0 || ph >= 1) continue;
    g += `<circle cx="${f1(x - ph * 60 - i * 20)}" cy="${f1(y - ph * 30)}" r="${f1(14 + ph * 34)}" fill="${color}" opacity="${f1((1 - ph) * 0.6 * 100) / 100}"/>`;
  }
  return g;
}

// ---------- pessoas ----------

const SKINS = ['#C68B59', '#8D5524', '#E0AC69', '#A86B3C', '#7A4A26', '#B97A4A'];
const HAIRS = ['#292726', '#3A2A20', '#191919', '#5A3A28', '#2F2622'];
const ROBES = [C.g300, C.g400, C.g500, C.g600, C.g200, '#C9BBAE', '#D9CFC7'];
const COVERS = [C.g100, C.g300, '#E2D8CF', C.g400];

function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  r = Math.round(r * k); g = Math.round(g * k); b = Math.round(b * k);
  return '#' + ((1 << 24) + (clamp(r, 0, 255) << 16) + (clamp(g, 0, 255) << 8) + clamp(b, 0, 255)).toString(16).slice(1);
}

// Pessoa de frente, com traço de tinta (como as ilustrações do Notion). Pés em
// (x, y); ~300 de altura em s = 1.
// o: robe, skin, hair, beard, cover, mood, look, walk (fase), armL/armR (graus
// a partir do corpo, 0 = para baixo), kneel, gear {helmet, armor, shield, spear,
// sword, stone}, flip, sil (cor de silhueta), rim, op, shake, lean, ol (traço).
function person(o) {
  const s = o.s || 1, sil = o.sil;
  const col = (c) => sil || c;
  const OL = sil ? sil : (o.ol || C.ink), SW = sil ? 0 : 5;
  const st = (w = SW) => (w ? `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round"` : '');
  const robe = col(o.robe || C.g400), robeDk = col(shade(o.robe || C.g400, 0.84)), skin = col(o.skin || SKINS[0]), hair = col(o.hair || HAIRS[0]);
  const k = o.kneel ? 1 : 0;
  let g = '';
  if (!o.noShadow) g += `<ellipse cx="0" cy="2" rx="${k ? 70 : 54}" ry="11" fill="#000" opacity="${sil ? 0.25 : 0.13}"/>`;
  if (!k) {
    const a = o.walk == null ? 0 : Math.sin(o.walk) * 24;
    const leg = (x, ang) => `<g transform="translate(${x} -46) rotate(${f1(ang)})"><rect x="-9" y="0" width="18" height="50" rx="9" fill="${col(C.g800)}" ${st(4)}/></g>`;
    g += leg(-13, a) + leg(13, -a);
  }
  const gear = o.gear || {};
  const hem = k ? 0 : -34, hw = k ? 62 : 50;
  let b = '';
  // braços: traço largo por baixo, cor por cima
  const arm = (side, ang, len = 86) => {
    const sx = side * 34, sy = -154, r = (ang * Math.PI) / 180;
    return { sx, sy, hx: sx + side * len * Math.sin(r), hy: sy + len * Math.cos(r) };
  };
  const aL = arm(-1, o.armL ?? 14), aR = arm(1, o.armR ?? 14);
  const sleeve = gear.armor ? col(C.ch200) : robeDk;
  const drawArm = (a) => (SW ? `<line x1="${a.sx}" y1="${a.sy}" x2="${f1(a.hx)}" y2="${f1(a.hy)}" stroke="${OL}" stroke-width="${22 + SW * 2}" stroke-linecap="round"/>` : '') +
    `<line x1="${a.sx}" y1="${a.sy}" x2="${f1(a.hx)}" y2="${f1(a.hy)}" stroke="${sleeve}" stroke-width="22" stroke-linecap="round"/><circle cx="${f1(a.hx)}" cy="${f1(a.hy)}" r="11" fill="${skin}" ${st(4)}/>`;
  const spearAt = (a) => (SW ? `<line x1="${f1(a.hx)}" y1="${f1(a.hy + 70)}" x2="${f1(a.hx)}" y2="${f1(a.hy - 250)}" stroke="${OL}" stroke-width="15" stroke-linecap="round"/>` : '') +
    `<line x1="${f1(a.hx)}" y1="${f1(a.hy + 70)}" x2="${f1(a.hx)}" y2="${f1(a.hy - 250)}" stroke="${col(C.wood)}" stroke-width="7" stroke-linecap="round"/><path d="M ${f1(a.hx - 12)} ${f1(a.hy - 244)} L ${f1(a.hx)} ${f1(a.hy - 296)} L ${f1(a.hx + 12)} ${f1(a.hy - 244)} Z" fill="${col(C.ch100)}" ${st(4)}/>`;
  // braço de trás (o que segura lança) vai antes do corpo
  if (gear.spear === 'r') b += spearAt(aR);
  if (gear.spear === 'l') b += spearAt(aL);
  b += `<path d="M -38 -166 C -40 -120 -46 -80 -${hw} ${hem - 10} Q -${hw} ${hem} -40 ${hem} L 40 ${hem} Q ${hw} ${hem} ${hw} ${hem - 10} C 46 -80 40 -120 38 -166 Q 0 -180 -38 -166 Z" fill="${robe}" ${st()}/>`;
  if (!sil) b += `<path d="M 16 -170 L 36 -165 C 39 -120 45 -80 ${hw - 3} ${hem - 10} Q ${hw - 3} ${hem - 3} 40 ${hem - 3} L 24 ${hem - 3} Z" fill="#000" opacity="0.08"/>`;
  b += `<path d="M -42 -111 L 42 -111 L 43 -99 L -43 -99 Z" fill="${robeDk}" ${st(3)}/>`;
  if (gear.armor) {
    b += `<path d="M -36 -166 L 36 -166 L 41 -104 L -41 -104 Z" fill="${col(C.g700)}" ${st()}/>`;
    if (!sil) for (let i = 0; i < 3; i++) b += `<line x1="-34" y1="${-150 + i * 15}" x2="34" y2="${-150 + i * 15}" stroke="${C.ch200}" stroke-width="4"/>`;
  }
  b += drawArm(aL) + drawArm(aR);
  if (gear.armor) b += `<circle cx="-35" cy="-158" r="16" fill="${col(C.ch200)}" ${st(4)}/><circle cx="35" cy="-158" r="16" fill="${col(C.ch200)}" ${st(4)}/>`;
  if (gear.sword) {
    const a = gear.sword === 'l' ? aL : aR;
    b += `<path d="M ${f1(a.hx - 6)} ${f1(a.hy - 6)} L ${f1(a.hx)} ${f1(a.hy - 128)} L ${f1(a.hx + 8)} ${f1(a.hy - 6)} Z" fill="${col('#EEECE8')}" ${st(4)}/><line x1="${f1(a.hx - 20)}" y1="${f1(a.hy - 8)}" x2="${f1(a.hx + 20)}" y2="${f1(a.hy - 8)}" stroke="${col(C.g700)}" stroke-width="9" stroke-linecap="round"/>`;
  }
  if (gear.bow) {
    const a = gear.bow === 'l' ? aL : aR, d = gear.bow === 'l' ? -1 : 1;
    b += `<path d="M ${f1(a.hx - d * 8)} ${f1(a.hy - 92)} Q ${f1(a.hx + d * 62)} ${f1(a.hy)} ${f1(a.hx - d * 8)} ${f1(a.hy + 92)}" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M ${f1(a.hx - d * 8)} ${f1(a.hy - 92)} Q ${f1(a.hx + d * 62)} ${f1(a.hy)} ${f1(a.hx - d * 8)} ${f1(a.hy + 92)}" fill="none" stroke="${col(C.wood)}" stroke-width="7" stroke-linecap="round"/>`;
    b += `<line x1="${f1(a.hx - d * 8)}" y1="${f1(a.hy - 92)}" x2="${f1(a.hx - d * (8 + 40 * (gear.draw || 0)))}" y2="${f1(a.hy)}" stroke="${OL}" stroke-width="3"/><line x1="${f1(a.hx - d * (8 + 40 * (gear.draw || 0)))}" y1="${f1(a.hy)}" x2="${f1(a.hx - d * 8)}" y2="${f1(a.hy + 92)}" stroke="${OL}" stroke-width="3"/>`;
  }
  if (gear.horns) {
    [aL, aR].forEach((a, i) => {
      const d = i ? 1 : -1;
      b += `<path d="M ${f1(a.hx)} ${f1(a.hy)} C ${f1(a.hx + d * 10)} ${f1(a.hy - 60)} ${f1(a.hx + d * 50)} ${f1(a.hy - 90)} ${f1(a.hx + d * 70)} ${f1(a.hy - 96)} C ${f1(a.hx + d * 40)} ${f1(a.hy - 70)} ${f1(a.hx + d * 22)} ${f1(a.hy - 40)} ${f1(a.hx + d * 16)} ${f1(a.hy)} Z" fill="${col(C.ch100)}" ${st(5)}/>`;
    });
  }
  if (gear.stone) {
    const a = gear.stone === 'l' ? aL : aR;
    b += `<circle cx="${f1(a.hx)}" cy="${f1(a.hy - 16)}" r="18" fill="${col(C.g600)}" ${st(4)}/><circle cx="${f1(a.hx - 5)}" cy="${f1(a.hy - 21)}" r="5" fill="${col(C.g400)}"/>`;
  }
  if (gear.shield) {
    const a = gear.shield === 'l' ? aL : aR, phil = gear.helmet === 'phil';
    b += `<circle cx="${f1(a.hx)}" cy="${f1(a.hy - 10)}" r="45" fill="${col(phil ? C.ch400 : C.g500)}" ${st()}/><circle cx="${f1(a.hx)}" cy="${f1(a.hy - 10)}" r="33" fill="none" stroke="${col(phil ? C.ch100 : C.g600)}" stroke-width="6"/><circle cx="${f1(a.hx)}" cy="${f1(a.hy - 10)}" r="9" fill="${col(phil ? C.ch100 : C.g700)}" ${st(3)}/>`;
  }
  // cabeça
  const lx = (o.look || 0) * 7;
  let h = `<circle cx="0" cy="-206" r="36" fill="${skin}" ${st()}/>`;
  if (o.cover && !gear.helmet) {
    h += `<path d="M -42 -196 C -46 -238 -26 -254 0 -254 C 26 -254 46 -238 42 -196 L 50 -162 L 30 -162 L 30 -200 C 28 -222 14 -230 0 -230 C -14 -230 -28 -222 -30 -200 L -30 -162 L -50 -162 Z" fill="${col(o.cover)}" ${st()}/>`;
    h += `<rect x="-38" y="-239" width="76" height="10" rx="5" fill="${col(shade(o.cover, 0.8))}" ${st(3)}/>`;
  } else if (!gear.helmet && !o.bald) {
    h += `<path d="M -37 -204 C -40 -238 -20 -249 0 -249 C 20 -249 40 -238 37 -204 C 30 -222 14 -229 0 -229 C -14 -229 -30 -222 -37 -204 Z" fill="${hair}" ${st()}/>`;
  }
  if (o.beard) h += `<path d="M -34 -202 C -34 -175 -17 -162 0 -162 C 17 -162 34 -175 34 -202 C 24 -191 12 -187 0 -187 C -12 -187 -24 -191 -34 -202 Z" fill="${hair}" ${st(4)}/>`;
  if (gear.helmet === 'isr') h += `<path d="M -41 -202 C -41 -252 41 -252 41 -202 L 45 -196 L -45 -196 Z" fill="${col(C.g700)}" ${st()}/><rect x="-5" y="-260" width="10" height="16" rx="5" fill="${col(C.ch200)}" ${st(3)}/>`;
  // romano: 'rom' com a crista de frente para trás, 'cent' (centurião) com a crista atravessada.
  // O casco fica acima das sobrancelhas, para os olhos não caírem em cima dele.
  if (gear.helmet === 'rom' || gear.helmet === 'cent') {
    h += gear.helmet === 'cent'
      ? `<path d="M -52 -248 C -48 -314 48 -314 52 -248 C 34 -272 -34 -272 -52 -248 Z" fill="${col(C.r600)}" ${st(4)}/>` +
        (sil ? '' : [-3, -2, -1, 0, 1, 2, 3].map((i) => `<line x1="${i * 12}" y1="${-270 + Math.abs(i) * 3}" x2="${i * 14}" y2="${-295 + Math.abs(i) * 6}" stroke="${shade(C.r600, 0.72)}" stroke-width="3" stroke-linecap="round"/>`).join(''))
      : `<rect x="-10" y="-312" width="20" height="56" rx="9" fill="${col(C.r600)}" ${st(4)}/>`;
    h += `<path d="M -45 -230 L -47 -168 Q -40 -160 -31 -168 L -31 -230 Z M 45 -230 L 47 -168 Q 40 -160 31 -168 L 31 -230 Z" fill="${col(C.a400)}" ${st(4)}/>`;
    h += `<path d="M -40 -232 C -40 -272 40 -272 40 -232 L 46 -228 L -46 -228 Z" fill="${col(C.a400)}" ${st()}/>`;
  }
  if (gear.crown) {
    h += `<path d="M -32 -238 L -36 -280 L -18 -258 L 0 -286 L 18 -258 L 36 -280 L 32 -238 Z" fill="${col(gear.crown === true ? C.a300 : gear.crown)}" ${st(5)}/>`;
    if (!sil) h += `<circle cx="0" cy="-252" r="5" fill="${C.r600}"/>`;
  }
  if (gear.helmet === 'phil') {
    for (let i = -3; i <= 3; i++) h += `<rect x="${i * 10 - 4}" y="-292" width="8" height="${58 - Math.abs(i) * 5}" rx="4" fill="${col(C.ch100)}" transform="rotate(${i * 5} 0 -230)" ${st(3)}/>`;
    h += `<rect x="-41" y="-239" width="82" height="17" rx="6" fill="${col(C.ch400)}" ${st(4)}/>`;
  }
  if (!sil) {
    const mood = o.mood || 'calm', ey = -209, ink = C.d1;
    const arc = (x, up) => `<path d="M ${x - 6 + lx} ${ey + (up ? 2 : 0)} Q ${x + lx} ${ey + (up ? -6 : 5)} ${x + 6 + lx} ${ey + (up ? 2 : 0)}" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    if (mood === 'happy') h += arc(-12, true) + arc(12, true);
    else if (mood === 'closed') h += arc(-12, false) + arc(12, false);
    else {
      if (mood === 'fear') h += `<circle cx="${-12 + lx}" cy="${ey}" r="9.5" fill="#fff" ${st(3)}/><circle cx="${12 + lx}" cy="${ey}" r="9.5" fill="#fff" ${st(3)}/>`;
      const er = mood === 'fear' ? 4.5 : 5;
      h += `<circle cx="${-12 + lx * 1.3}" cy="${ey}" r="${er}" fill="${ink}"/><circle cx="${12 + lx * 1.3}" cy="${ey}" r="${er}" fill="${ink}"/>`;
    }
    if (o.liner) {
      // olhos pintados (Jezabel): traço grosso com a ponta puxada para fora
      const k = o.liner;
      h += `<path d="M ${-22 + lx} ${ey - 2} Q ${-12 + lx} ${ey - 12} ${-2 + lx} ${ey - 3} L ${-26 + lx - 8 * k} ${ey - 12 - 6 * k}" fill="none" stroke="${ink}" stroke-width="${f1(4 * k)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      h += `<path d="M ${22 + lx} ${ey - 2} Q ${12 + lx} ${ey - 12} ${2 + lx} ${ey - 3} M ${22 + lx} ${ey - 2} L ${26 + lx + 8 * k} ${ey - 12 - 6 * k}" fill="none" stroke="${ink}" stroke-width="${f1(4 * k)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    const brow = (x1, y1, x2, y2) => `<line x1="${x1 + lx}" y1="${y1}" x2="${x2 + lx}" y2="${y2}" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (mood === 'fear' || mood === 'sad') h += brow(-22, -222, -8, -228) + brow(22, -222, 8, -228);
    if (mood === 'angry') h += brow(-22, -230, -7, -222) + brow(22, -230, 7, -222);
    if (mood === 'fear') {
      const dropY = -230 + (((o.t || 0) * 50) % 36);
      h += `<path d="M 44 ${dropY} C 37 ${dropY + 11} 37 ${dropY + 18} 44 ${dropY + 18} C 51 ${dropY + 18} 51 ${dropY + 11} 44 ${dropY} Z" fill="${C.b300}" ${st(3)}/>`;
    }
  }
  g += `<g transform="translate(0 ${k ? 40 : 0}) rotate(${o.lean || 0} 0 -40)">${b}${h}</g>`;
  const shake = o.shake ? `translate(${f1(Math.sin((o.t || 0) * 47) * o.shake)} 0)` : '';
  const flip = o.flip ? -1 : 1;
  let out = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) ${shake} scale(${f1(s * flip * 1000) / 1000} ${f1(s * 1000) / 1000})">${g}</g>`;
  if (o.rim) out = `<g transform="translate(${f1(-6 * s)} ${f1(-3 * s)})">${person({ ...o, rim: null, sil: o.rim, noShadow: true, op: 1 })}</g>` + out;
  if (o.op != null && o.op < 1) out = `<g opacity="${f1(o.op * 100) / 100}">${out}</g>`;
  return out;
}

// Homem do grupo, com variação estável por semente.
function man(seed, extra = {}) {
  const r = rng(seed * 7919 + 13);
  return {
    robe: pick(r, ROBES), skin: pick(r, SKINS), hair: pick(r, HAIRS), beard: r() < 0.75,
    cover: r() < 0.4 ? pick(r, COVERS) : null, ...extra,
  };
}
const DAVI = { robe: C.b500, skin: '#E0AC69', hair: '#8B4A2B', beard: false };

// ---------- etiquetas em SVG (estilo da marca: borda + sombra dura) ----------

function badge(x, y, text, o = {}) {
  const size = o.size || 32, weight = o.weight || 700, fam = o.fam || 'Geist';
  const label = o.upper ? text.toUpperCase() : text;
  const ls = o.upper ? size * 0.06 : 0;
  const tw = measure(label, `${weight} ${size}px ${fam}`) + ls * label.length;
  const px = size * 0.6, ph = size * 1.7, wdt = tw + px * 2, edge = o.edge || C.border;
  const sc = o.scale ?? 1;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(sc * 1000) / 1000})" opacity="${o.op ?? 1}">
    <rect x="${f1(-wdt / 2)}" y="${f1(-ph / 2 + 7)}" width="${f1(wdt)}" height="${f1(ph)}" rx="${size * 0.42}" fill="${edge}"/>
    <rect x="${f1(-wdt / 2)}" y="${f1(-ph / 2)}" width="${f1(wdt)}" height="${f1(ph)}" rx="${size * 0.42}" fill="${o.fill || C.white}" stroke="${edge}" stroke-width="3"/>
    <text x="0" y="${f1(size * 0.36)}" text-anchor="middle" font-family="${fam}" font-weight="${weight}" font-size="${size}" letter-spacing="${ls}" fill="${o.color || C.inkDeep}">${esc(label)}</text>
  </g>`;
}

// Peixe do PregaAI (src/components/ui/FishGlyph.tsx), viewBox 400×200.
function fishGlyph(color, eyeColor) {
  return `<g transform="translate(400 0) scale(-1 1)">
    <path d="M 40 100 Q 180 -2 292 100 Q 180 202 40 100 Z" fill="${color}" stroke="${color}" stroke-width="44" stroke-linejoin="round"/>
    <path d="M 290 100 L 366 48 L 366 152 Z" fill="${color}" stroke="${color}" stroke-width="44" stroke-linejoin="round"/>
  </g><circle cx="300" cy="86" r="16" fill="${eyeColor}"/>`;
}
// Wordmark "PREGAAI" (mesmo arquivo), viewBox 651×100.
const WM_A = 'M7 93 L42 7 H70 L105 93 H89 L80 72 H32 L23 93 Z M36 60 H76 L56 12 Z';
const WM = [
  [0, 'M7 7 H54 A30 30 0 0 1 54 67 H23 V93 H7 Z M23 17 H54 A20 20 0 0 1 54 57 H23 Z'],
  [95, 'M7 7 H54 A30 30 0 0 1 72 61.6 L90 93 H72 L50 67 H23 V93 H7 Z M23 17 H54 A20 20 0 0 1 54 57 H23 Z'],
  [196, 'M7 7 H80 V17 H23 V44 H72 V56 H23 V83 H80 V93 H7 Z'],
  [287, 'M88.07 30 A43 43 0 1 0 92.81 54 L76.70 54 A27 27 0 1 1 68.14 30 Z'],
  [287, 'M60 54 H92.81 V62 H60 Z'],
  [387, WM_A], [505, WM_A], [621, 'M7 7 H23 V93 H7 Z'],
];
function wordmark(color) {
  return WM.map(([x, d]) => `<path d="${d}" transform="translate(${x} 0)" fill="${color}" fill-rule="evenodd" stroke="${color}" stroke-width="14" stroke-linejoin="round"/>`).join('');
}

// Ícones lucide (stroke 2, viewBox 24), usados nos selos.
const ICON = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
};
const icon = (name, size, color, sw = 2.4) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICON[name]}</svg>`;

// ---------- cena: fundo, câmera e componentes comuns ----------

const DEFS = `<defs>
  ${skyGrad('skyDay', [[0, '#D9E9FB'], [0.5, '#EEF3F8'], [1, '#F8F7F4']])}
  ${skyGrad('skyNight', [[0, '#101419'], [0.55, '#191D23'], [1, '#272A2E']])}
  ${skyGrad('skyDusk', [[0, '#1C1715'], [0.45, '#3B2820'], [1, '#93573A']])}
  ${skyGrad('skyRed', [[0, '#1D1514'], [0.5, '#3E2222'], [1, '#7A3A38']])}
  ${skyGrad('skyGloom', [[0, '#C9C6C1'], [0.6, '#DAD5CF'], [1, '#E6E0D9']])}
  ${skyGrad('skySunrise', [[0, '#E3EEF9'], [0.45, '#F8F2EA'], [1, '#FFD9BD']])}
  ${skyGrad('skyDawn', [[0, '#151A21'], [0.55, '#1E2530'], [1, '#33404F']])}
  ${radial('gAmber', C.a300, 0.9)}
  ${radial('gBlue', C.b400, 0.85)}
  ${radial('gWhite', '#FFFFFF', 0.9)}
  ${radial('gPeach', C.p300, 0.9)}
  <linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.b400}"/><stop offset="1" stop-color="${C.b500}"/></linearGradient>
  ${skyGrad('gFloorDay', [[0, '#E9E1D8'], [1, '#D8CCBE']])}
  ${skyGrad('gFloorNight', [[0, '#15181B'], [1, '#0C0E10']])}
  ${skyGrad('gFloorDusk', [[0, '#271F1B'], [1, '#17120F']])}
  <filter id="fSmoke" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>
  <radialGradient id="gVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></radialGradient>
</defs>`;

const cam = (inner, cx, cy, s, tx = 0, ty = 0) => `<g transform="translate(${f1(cx + tx)} ${f1(cy + ty)}) scale(${(s).toFixed(4)}) translate(${-cx} ${-cy})">${inner}</g>`;
const pop = (t, t0, d = 0.35) => { const p = prog(t, t0, t0 + d); return p <= 0 ? 0 : E.back(p); };
const GROUND = WIDE ? 640 : 1040; // linha do horizonte

// Chão até o pé da tela, com pedrinhas e tufos (com paralaxe quando a câmera anda).
function floor(kind, ox = 0, y0 = GROUND) {
  const P = { day: ['gFloorDay', '#D3C7BA', C.ink], night: ['gFloorNight', '#23272B', '#060708'], dusk: ['gFloorDusk', '#3A2D26', '#0E0B09'] }[kind];
  let s = `<rect x="-400" y="${y0}" width="${W + 800}" height="${H - y0 + 400}" fill="url(#${P[0]})"/>`;
  const r = rng(kind.length * 31 + 7);
  for (let i = 0; i < (WIDE ? 40 : 24); i++) {
    const depth = r(), y = y0 + 110 + depth * (H - y0 - 90), sc = 0.5 + depth * 1.2;
    const span = W + 620, x = ((((r() * span - ox * (0.8 + depth * 0.7)) % span) + span) % span) - 300;
    const w = f1(2.6 * Math.min(sc, 1.3));
    if (r() < 0.5) s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(13 * sc)}" ry="${f1(7 * sc)}" fill="${P[1]}" stroke="${P[2]}" stroke-width="${w}"/>`;
    else s += `<path d="M ${f1(x - 11 * sc)} ${f1(y)} Q ${f1(x - 9 * sc)} ${f1(y - 16 * sc)} ${f1(x - 16 * sc)} ${f1(y - 25 * sc)} M ${f1(x)} ${f1(y)} Q ${f1(x)} ${f1(y - 21 * sc)} ${f1(x + 3 * sc)} ${f1(y - 32 * sc)} M ${f1(x + 11 * sc)} ${f1(y)} Q ${f1(x + 10 * sc)} ${f1(y - 15 * sc)} ${f1(x + 18 * sc)} ${f1(y - 23 * sc)}" stroke="${P[2]}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="0.5"/>`;
  }
  return s;
}

// Duas nuvens que atravessam o céu devagar (as cores mudam no céu nublado).
function clouds(t, ox = 0, fill, edge, sp = [9, 6], x0 = [140, 760]) {
  const wrap = W + 320, y = WIDE ? [170, 105] : [400, 320];
  return cloud(((x0[0] + t * sp[0] - ox * 0.08) % wrap) - 200, y[0], 0.9, fill, edge) + cloud(((x0[1] + t * sp[1] - ox * 0.08) % wrap) - 200, y[1], 0.66, fill, edge);
}

// Céu nublado (o dia da cruz).
function bgGloom(t, o = {}) {
  const sd = o.seed || 7;
  let s = `<rect x="-600" y="-600" width="${W + 1200}" height="${H + 1200}" fill="url(#skyGloom)"/>`;
  if (o.sun) s += sun(o.sun[0], o.sun[1], 54, t);
  s += WIDE ? clouds(t, 0, '#ECE8E3', '#D3CCC4', [8, 5], [120, 760])
    : cloud(((120 + t * 8) % 1400) - 200, 360, 0.9, '#ECE8E3', '#D3CCC4') + cloud(((760 + t * 5) % 1400) - 200, 280, 0.66, '#ECE8E3', '#D3CCC4');
  s += hills(GROUND - 135, 80, 0.0032, sd, '#D8D0C7') + hills(GROUND - 55, 55, 0.0055, sd + 2, '#CDC3B8');
  s += floor('day');
  return s;
}
const bgDark = (t) => bgNight(t, { moon: false, starOp: 0 });

// Morro em primeiro plano, topo em (cx, top), meia largura hw.
function hill(cx, top, hw, fill, ol = C.ink) {
  const b = f1(top + hw * 0.42);
  return `<path d="M ${cx - hw - 10} ${H + 600} L ${cx - hw} ${b} C ${cx - hw * 0.55} ${top + 30} ${cx - hw * 0.3} ${top} ${cx} ${top} C ${cx + hw * 0.3} ${top} ${cx + hw * 0.55} ${top + 30} ${cx + hw} ${b} L ${cx + hw + 10} ${H + 600} Z" fill="${fill}" ${ink(6, ol)}/>`;
}

// Cruz com o corpo em silhueta (sem sangue nem ferida). Base em (x, base); ~530 de altura em s = 1.
// o.bow (0..1) curva a cabeça (João 19:30); o.plaque põe a placa (Mateus 27:37);
// o.body = false desenha só a madeira; o.wood pinta a madeira; o.rot deita a cruz (graus, a partir da base).
function crossFig(x, base, s, o = {}) {
  const c = o.fill || '#16110F', b = o.bow || 0, rim = o.rim;
  const wood = o.wood ? `fill="${C.wood}" ${ink(6)}` : `fill="${c}"`;
  let g = `<rect x="-15" y="-530" width="30" height="530" ${wood}/><rect x="-162" y="-442" width="324" height="28" ${wood}/>`;
  if (o.plaque) g += `<rect x="-42" y="-524" width="84" height="34" ${wood}/>`;
  const body = (col) => `<path d="M -36 -410 Q 0 -418 36 -410 L 25 -292 L 27 -282 L 14 -150 L -14 -150 L -27 -282 L -25 -292 Z" fill="${col}"/>
    <line x1="-28" y1="-404" x2="-146" y2="-428" stroke="${col}" stroke-width="22" stroke-linecap="round"/><line x1="28" y1="-404" x2="146" y2="-428" stroke="${col}" stroke-width="22" stroke-linecap="round"/>
    <path d="M -9 -420 L 9 -420 L ${f1(9 + b * 10)} ${f1(-404 + b * 6)} L ${f1(-9 + b * 10)} ${f1(-404 + b * 6)} Z" fill="${col}"/>
    <circle cx="${f1(b * 13)}" cy="${f1(-442 + b * 26)}" r="27" fill="${col}"/>`;
  if (o.body !== false) g += (rim ? `<g transform="translate(-5 -4)">${body(rim)}</g>` : '') + body(c);
  return `<g transform="translate(${f1(x)} ${f1(base)}) rotate(${f1(o.rot || 0)}) scale(${s})"${o.op != null ? ` opacity="${f1(o.op * 100) / 100}"` : ''}>${g}</g>`;
}

// Coroa de espinhos na cabeça de quem tem os pés em (px, py) e escala ps; drop a levanta.
function thornCrown(px, py, ps, drop = 0) {
  let g = '';
  for (const k of [0, 1]) g += `<ellipse cx="0" cy="${-236 + k * 4}" rx="44" ry="11" transform="rotate(${k ? -5 : 5} 0 -236)" fill="none" stroke="${C.ink}" stroke-width="13"/><ellipse cx="0" cy="${-236 + k * 4}" rx="44" ry="11" transform="rotate(${k ? -5 : 5} 0 -236)" fill="none" stroke="#7A5A3A" stroke-width="6"/>`;
  for (let i = 0; i < 13; i++) {
    const a = (i / 12) * Math.PI * 2, x = Math.cos(a) * 44, y = -236 + Math.sin(a) * 11;
    const dx = Math.cos(a) * 12 + (i % 2 ? 4 : -4), dy = Math.sin(a) > 0 ? 9 : -14;
    g += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + dx)}" y2="${f1(y + dy)}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${f1(px)} ${f1(py - drop)}) scale(${ps})">${g}</g>`;
}

// Querubim bordado no véu (Êxodo 26:31; 2 Crônicas 3:14): figura de pé com as asas abertas para cima
// (Êxodo 25:20), feita só de linha, como bordado em fio de ouro sobre o tecido. Pés em (x, y); ~215 de altura
// em s = 1. o.p (0..1) borda o desenho aos poucos (uma linha depois da outra); o.col: cor do fio.
const QUERUBIM = [
  'M -22 -118 C -28 -76 -34 -36 -38 0 L 38 0 C 34 -36 28 -76 22 -118 Z', // veste
  'M -26 -84 L 26 -84', // cinto
  'M 0 -156 C 9 -156 16 -149 16 -140 C 16 -131 9 -124 0 -124 C -9 -124 -16 -131 -16 -140 C -16 -149 -9 -156 0 -156 Z', // cabeça
  'M -20 -112 C -62 -118 -98 -158 -92 -214 C -74 -196 -54 -178 -32 -166 C -40 -150 -34 -132 -22 -124', // asa esquerda
  'M 20 -112 C 62 -118 98 -158 92 -214 C 74 -196 54 -178 32 -166 C 40 -150 34 -132 22 -124', // asa direita
  'M -38 -128 L -74 -156 M -52 -152 L -84 -190 M 38 -128 L 74 -156 M 52 -152 L 84 -190', // penas
];
function querubim(x, y, s = 1, o = {}) {
  const p = o.p ?? 1, n = QUERUBIM.length;
  if (p <= 0) return '';
  const col = o.col || '#F3DC9A', sh = o.sombra || C.a600;
  let fio = '', sombra = '';
  QUERUBIM.forEach((d, k) => {
    const q = clamp(p * n - k);
    if (q <= 0) return;
    const dash = q < 1 ? ` pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${f1((1 - q) * 1000) / 1000}"` : '';
    sombra += `<path d="${d}" fill="none" stroke="${sh}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;
    fio += `<path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;
  });
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s * 1000) / 1000})"><g transform="translate(2 3)" opacity="0.75">${sombra}</g>${fio}</g>`;
}

// Véu do santuário (Mateus 27:51), azul, roxo e vermelho (Êxodo 26:31), de X0 a X1 e de Y0 a Y1,
// com a luz atrás. p (0..1) é o rasgo, de alto a baixo; a luz só chega ao chão quando ele termina.
// o.beamTo: até onde a luz desce; o.id: prefixo dos recortes (dois véus no mesmo quadro).
// Opcionais (sem eles o véu sai como sempre saiu): o.querubins (0..1) borda os querubins (2 Crônicas 3:14),
// o.linho põe as faixas de linho fino, o.realce {azul, roxo, vermelho, linho} (0..1) acende cada cor quando a
// narração fala dela, o.fios solta fiapos nas bordas do rasgo e o.metades abre o contorno junto com o rasgo.
function veil(p, X0, X1, Y0, Y1, o = {}) {
  const cx = (X0 + X1) / 2, id = o.id || 'veu', beamTo = o.beamTo ?? H - 20, gapMax = o.gapMax ?? 150;
  let s = `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="${o.fundo || '#FFF6DF'}"/>`; // o.fundo: o que aparece no rasgo
  const q = prog(p, 0.75, 1);
  if (q > 0) s += `<path d="M ${cx - 70 * q} ${Y1} L ${cx + 70 * q} ${Y1} L ${cx + 420 * q} ${beamTo} L ${cx - 420 * q} ${beamTo} Z" fill="url(#gBeam)" opacity="${f1(q * 0.7 * 100) / 100}"/>`;
  const yf = lerp(Y0, Y1 + 30, p), r = rng(77);
  const jag = []; for (let y = Y0; y <= Y1; y += 30) jag.push([y, (r() - 0.5) * 22]);
  const gap = (y) => (y >= yf ? 0 : gapMax * p * Math.pow((yf - y) / (yf - Y0), 0.8));
  const half = (side) => {
    const edge = jag.map(([y, j]) => `${f1(cx + side * gap(y) / 2 + j)} ${y}`);
    return `M ${side < 0 ? X0 : X1} ${Y0} L ${edge.join(' L ')} L ${side < 0 ? X0 : X1} ${Y1} Z`;
  };
  const re = o.realce || {}, acende = (v, svg) => (v > 0 ? `<g opacity="${f1(clamp(v) * 0.42 * 100) / 100}">${svg}</g>` : '');
  let cloth = rect(X0, Y0, X1 - X0, Y1 - Y0, C.b500);
  for (let x = X0 + 60; x < X1; x += 78) cloth += `<line x1="${x}" y1="${Y0}" x2="${x}" y2="${Y1}" stroke="${C.b600}" stroke-width="10"/>`;
  if (re.azul) cloth += acende(re.azul, rect(X0, Y0, X1 - X0, Y1 - Y0, '#FFFFFF'));
  const faixas = [[Y0 + 40, '#5B3F7A'], [Y0 + 70, C.r600], [Y1 - 110, C.r600], [Y1 - 80, '#5B3F7A']];
  faixas.forEach(([y, c]) => (cloth += rect(X0, y, X1 - X0, 22, c)));
  faixas.forEach(([y, c]) => (cloth += acende(c === C.r600 ? re.vermelho : re.roxo, rect(X0, y, X1 - X0, 22, '#FFFFFF'))));
  if (o.linho) [Y0 + 100, Y1 - 130].forEach((y) => (cloth += rect(X0, y, X1 - X0, 12, '#F1E8D6') + acende(re.linho, rect(X0, y, X1 - X0, 12, '#FFFFFF'))));
  if (o.querubins) {
    // duas fileiras de quatro, longe do meio (por onde o rasgo passa)
    const top = Y0 + (o.linho ? 118 : 98), bot = Y1 - (o.linho ? 140 : 120), Wv = X1 - X0;
    const sc = Math.min(((bot - top) / 2 - 18) / 216, (Wv * 0.19) / 200);
    [0, 1].forEach((row) => [-0.37, -0.15, 0.15, 0.37].forEach((u, k) => {
      cloth += querubim(cx + u * Wv, top + ((row + 1) * (bot - top)) / 2 - 8, sc, { p: clamp(o.querubins * 1.7 - (row * 4 + k) * 0.09) });
    }));
  }
  [-1, 1].forEach((side) => {
    s += `<clipPath id="${id}${side}"><path d="${half(side)}"/></clipPath><g clip-path="url(#${id}${side})">${cloth}</g>`;
    const torn = jag.filter(([y]) => y <= yf + 30);
    if (p > 0 && torn.length > 1) s += `<path d="M ${torn.map(([y, j]) => `${f1(cx + side * gap(y) / 2 + j)} ${y}`).join(' L ')}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>`;
    // fiapos soltos na borda rasgada, para dentro do rasgo
    if (o.fios && p > 0) torn.forEach(([y, j], k) => {
      if (k % 2 || y > yf - 10 || gap(y) < 14) return;
      const ex = cx + side * gap(y) / 2 + j, len = 10 + ((k * 7) % 5) * 4;
      s += `<path d="M ${f1(ex)} ${y} q ${f1(-side * len * 0.6)} 4 ${f1(-side * len)} ${f1(10 + (k % 3) * 4)}" fill="none" stroke="${k % 4 ? C.b400 : '#F1E8D6'}" stroke-width="3" stroke-linecap="round"/>`;
    });
  });
  // abaixo da ponta do rasgo o véu ainda é uma peça só (cobre a emenda das duas metades)
  if (yf < Y1) s += `<clipPath id="${id}B"><rect x="${X0}" y="${f1(yf)}" width="${X1 - X0}" height="${f1(Y1 - yf)}"/></clipPath><g clip-path="url(#${id}B)">${cloth}</g>`;
  if (o.metades) {
    // contorno de cada metade: em cima e embaixo ele para onde o pano rasgou
    const jb = jag[jag.length - 1][1];
    [-1, 1].forEach((side) => (s += `<path d="M ${f1(cx + side * gap(Y0) / 2 + jag[0][1])} ${Y0} L ${side < 0 ? X0 : X1} ${Y0} L ${side < 0 ? X0 : X1} ${Y1} L ${f1(cx + side * gap(Y1) / 2 + jb)} ${Y1}" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>`));
  } else s += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="none" stroke="${C.ink}" stroke-width="7"/>`;
  s += rect(X0 - 50, Y0 - 34, X1 - X0 + 100, 30, C.a400, `rx="15" ${ink(6)}`);
  for (let x = X0 + 20; x < X1; x += 76) s += `<circle cx="${x}" cy="${Y0 - 4}" r="11" fill="none" stroke="${C.a600}" stroke-width="6"/>`;
  return s;
}

// Sepulcro cavado na rocha, com a pedra redonda na entrada (o mesmo desenho de cave() e da pedra do longo da
// ressurreição). Pé da rocha em (x, base). o.rola (0..1): a pedra rola para a direita; o.racha (0..1): uma
// rachadura atravessa a pedra; o.parte (0..1): a pedra se parte em duas metades que se afastam e tombam;
// o.luz (0..1): luz suave saindo da entrada, sem ninguém dentro; o.tom: 'dia', 'escuro' (a tarde das
// trevas) ou 'amanhecer'; o.id: prefixo dos recortes (um por sepulcro no mesmo quadro).
const TOM_SEPULCRO = {
  dia: [C.g500, C.g600, C.g700, C.ink, C.g600, C.g700, C.g800],
  escuro: ['#4A4643', '#3F3B38', '#2C2927', '#0E0D0C', '#625C57', '#46413D', '#151312'],
  amanhecer: ['#A39488', '#938478', '#74675D', '#2A2420', '#AE9F93', '#857669', '#2E2723'],
};
function sepulcro(x, base, s = 1, o = {}) {
  const [rock, facet, crack, ol, stone, mark, mouth] = TOM_SEPULCRO[o.tom || 'dia'];
  const id = o.id || 'sep', R = 111, luz = clamp(o.luz || 0), racha = clamp(o.racha || 0), parte = clamp(o.parte || 0), rola = clamp(o.rola || 0);
  let g = `<path d="M -330 0 C -340 -170 -250 -380 -60 -440 C 120 -490 300 -360 330 -170 C 340 -90 336 -30 340 0 Z" fill="${rock}" ${ink(6, ol)}/>
    <path d="M 64 -452 C 200 -428 308 -330 327 -170 C 337 -90 333 -30 337 -3 L 152 -3 C 192 -150 172 -330 64 -452 Z" fill="${facet}"/>
    <path d="M -230 -250 C -200 -300 -160 -330 -110 -350" stroke="${crack}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M 200 -300 C 230 -260 250 -220 256 -170" stroke="${crack}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M -270 -60 C -250 -80 -220 -84 -196 -70" stroke="${crack}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M -120 0 L -120 -150 C -120 -270 110 -270 110 -150 L 110 0 Z" fill="${mouth}" ${ink(6, ol)}/>
    <path d="M -80 0 L -80 -140 C -80 -220 70 -220 70 -140 L 70 0 Z" fill="${shade(mouth, 0.7)}"/>`;
  if (luz > 0) {
    g += `<clipPath id="${id}M"><path d="M -120 0 L -120 -150 C -120 -270 110 -270 110 -150 L 110 0 Z"/></clipPath>`;
    g += `<g clip-path="url(#${id}M)"><rect x="-130" y="-280" width="250" height="290" fill="#FFF3D6" opacity="${f1(luz * 0.85 * 100) / 100}"/><circle cx="-5" cy="-90" r="150" fill="url(#gWhite)" opacity="${f1(luz * 100) / 100}"/></g>`;
    g += `<circle cx="-5" cy="-110" r="${f1(230 + 60 * luz)}" fill="url(#gAmber)" opacity="${f1(luz * 0.45 * 100) / 100}"/>`;
    g += `<ellipse cx="-5" cy="6" rx="${f1(170 + 90 * luz)}" ry="26" fill="url(#gWhite)" opacity="${f1(luz * 0.6 * 100) / 100}"/>`;
  }
  // a pedra: inteira (rolando) ou partida ao meio pela rachadura
  const dx = 221 * rola, sx = -9 + dx, sy = -R, rot = (dx / R) * 57.3;
  const marcas = `<path d="M ${f1(-R * 0.55)} ${f1(-R * 0.35)} C ${f1(-R * 0.2)} ${f1(-R * 0.6)} ${f1(R * 0.25)} ${f1(-R * 0.55)} ${f1(R * 0.5)} ${f1(-R * 0.25)}" stroke="${mark}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M ${f1(-R * 0.3)} ${f1(R * 0.45)} C ${f1(-R * 0.1)} ${f1(R * 0.55)} ${f1(R * 0.12)} ${f1(R * 0.52)} ${f1(R * 0.28)} ${f1(R * 0.4)}" stroke="${mark}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const disco = `<circle cx="0" cy="0" r="${R}" fill="${stone}" ${ink(7, ol)}/>${marcas}`;
  const fenda = 'L 6 -118 L -8 -74 L 10 -36 L -6 4 L 8 42 L -6 80 L 4 118', risco = 'M' + fenda.slice(1);
  if (parte > 0) {
    [-1, 1].forEach((side) => {
      const clip = `M ${side * 200} -200 ${fenda} L ${side * 200} 200 Z`;
      g += `<clipPath id="${id}${side}"><path d="${clip}"/></clipPath>`;
      g += `<g transform="translate(${f1(sx + side * 78 * parte)} ${f1(sy + 10 * parte)}) rotate(${f1(side * 24 * parte)} ${f1(side * R * 0.55)} ${R})"><g clip-path="url(#${id}${side})">${disco}</g><path d="${risco}" fill="none" stroke="${ol}" stroke-width="7" stroke-linejoin="round"/></g>`;
    });
  } else {
    g += `<g transform="translate(${f1(sx)} ${f1(sy)})"><g transform="rotate(${f1(rot)})">${disco}</g>`;
    if (racha > 0) g += `<path d="${risco}" fill="none" stroke="${ol}" stroke-width="7" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${f1((1 - racha) * 1000) / 1000}"/>`;
    g += `</g>`;
  }
  return `<g transform="translate(${f1(x)} ${f1(base)}) scale(${f1(s * 1000) / 1000})">${g}</g>`;
}

function bgDay(t, o = {}) {
  const ox = o.ox || 0, seed = o.seed || 3;
  let s = `<rect x="-600" width="${W + 1200}" height="${H}" fill="url(#skyDay)"/>`;
  if (o.sun !== false) s += sun(o.sunX ?? (WIDE ? 1500 : 830), o.sunY ?? (WIDE ? 250 : 520), 58, t);
  s += clouds(t, ox);
  s += hills(GROUND - 135, 80, 0.0032, seed, '#E3DBD2', ox * 0.3) + hills(GROUND - 55, 55, 0.0055, seed + 2, '#D6CBC0', ox * 0.6);
  s += floor('day', ox);
  return s;
}
function bgNight(t, o = {}) {
  const ox = o.ox || 0;
  let s = `<rect x="-600" width="${W + 1200}" height="${H}" fill="url(#${o.sky || 'skyNight'})"/>` + stars(t, WIDE ? 110 : 70, 11, GROUND - 60, o.starOp ?? 1);
  if (o.moon !== false) s += moon(o.moonX ?? (WIDE ? 1500 : 820), o.moonY ?? (WIDE ? 220 : 480), 46, '#14181D');
  s += hills(GROUND - 120, 80, 0.0032, 7, '#1F2428', ox * 0.3) + hills(GROUND - 50, 55, 0.0055, 9, '#191D21', ox * 0.6);
  s += floor('night', ox);
  return s;
}
function bgDusk(t, o = {}) {
  const ox = o.ox || 0;
  let s = `<rect x="-600" width="${W + 1200}" height="${H}" fill="url(#${o.sky || 'skyDusk'})"/>`;
  s += `<circle cx="${(WIDE ? 1050 : 600) - ox * 0.2}" cy="${GROUND - 60}" r="${WIDE ? 760 : 520}" fill="url(#gPeach)" opacity="0.35"/>`;
  s += hills(GROUND - 115, 70, 0.0032, 13, '#3B2D26', ox * 0.3) + hills(GROUND - 45, 50, 0.0055, 15, '#30251F', ox * 0.6);
  s += floor('dusk', ox);
  return s;
}

const XF = 0.32; // duração da transição

// Marca-texto que avança palavra por palavra (funciona com quebra de linha).
function hlWords(tokens, p) {
  const tk = Array.isArray(tokens) ? tokens : tokens.split(' ');
  return tk.map((w, i) => `<mark style="--p:${f1(clamp(p * tk.length - i) * 100)}%">${w} </mark>`).join('');
}

function verseCard(text, ref, p, size, center) {
  return `<div class="verse ${size} ${center ? 'center' : ''}" style="opacity:${p};transform:translate(-50%, ${f1((1 - p) * 30)}px) scale(${f1((0.97 + 0.03 * p) * 1000) / 1000})">
    <div class="eyebrow">${size === 'big' ? 'A Bíblia diz' : 'Deus disse'}</div><div class="vtext">${text}</div><div class="vref">${ref}</div></div>`;
}

// Cartão final: o peixe entra nadando, as referências e o app na Google Play.
// O selo é o oficial em português (o mesmo de src/components/onboarding/PlayStoreCTA.tsx do app).
// o.semApp: versão sem promoção do app (sem o cartão da Play), para vídeos que entram no
// Programa de Recompensas do TikTok sem divulgação comercial (decisão de 04/11/2026).
// Cartão final: os dois selos lado a lado, App Store primeiro (regra da Apple) e o da Google Play com a mesma altura
// visível (o PNG da Google tem margem: 141 px de imagem = ~108 px de selo). Desde 2026-12-10 (o app está na App Store).
function endCard(t, t0, refs, o = {}) {
  const lt = t - t0;
  const s = `<rect width="${W}" height="${H}" fill="${C.paper}"/>`;
  const swim = E.out(prog(lt, 0.0, 0.9));
  const fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), rf = E.out(prog(lt, 1.0, 1.4));
  const card = pop(lt, 1.3, 0.45), badgeIn = pop(lt, 1.65, 0.45), fol = E.out(prog(lt, 2.1, 2.5)), legal = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // o.soApp (Giovanni, 22/12/2026; o.en = selos e textos em inglês): só o cartão do app com os dois selos, no centro do quadro; as linhas de marca ficam no rodapé
  if (o.soApp) {
    const c2 = pop(lt, 0.25, 0.5), b2 = pop(lt, 0.6, 0.45), l2 = E.out(prog(lt, 0.9, 1.3));
    return { svg: s, html: `<div class="end" style="left:0;right:0;top:0;width:auto;height:${H}px;justify-content:center">
      <div class="app" style="margin-top:0;opacity:${f1(clamp(c2) * 100) / 100};transform:scale(${f1(c2 * 140) / 100})">
        <div class="app-row"><img class="app-icon" src="assets/icon.png"><div><div class="app-name">PregaAI</div><div class="app-desc">${o.en ? 'AI-powered Bible reading plan' : 'Plano de leitura bíblica com IA'}</div></div></div>
        <div class="lojas" style="display:flex;align-items:center;justify-content:center;gap:18px;margin-top:34px;opacity:${f1(clamp(b2) * 100) / 100};transform:scale(${f1(b2 * 100) / 100})">
          <img src="assets/app-store-badge${o.en ? '-en' : ''}.svg" style="height:108px;width:auto"><img src="assets/google-play-badge${o.en ? '-en' : ''}.png" style="height:141px;width:auto">
        </div>
      </div>
    </div>
    <div class="legal" style="left:0;right:0;width:auto;opacity:${l2}">${o.en ? 'Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.' : 'Apple, o logotipo da Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play e o logotipo do Google Play são marcas da Google LLC.'}</div>` };
  }
  const html = `<div class="end">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)}">${o.head || (o.semApp ? 'Leia essa história na Bíblia' : 'Leia essa história no app')}</div>
    <div class="end-refs" style="${up(rf)}">${refs.map((r) => `<span>${r}</span>`).join('')}</div>
    ${o.semApp ? '' : `<div class="app" style="opacity:${f1(clamp(card) * 100) / 100};transform:scale(${f1(card * 100) / 100})">
      <div class="app-row"><img class="app-icon" src="assets/icon.png"><div><div class="app-name">PregaAI</div><div class="app-desc">Plano de leitura bíblica com IA</div></div></div>
      <div class="lojas" style="display:flex;align-items:center;justify-content:center;gap:18px;margin-top:34px;opacity:${f1(clamp(badgeIn) * 100) / 100};transform:scale(${f1(badgeIn * 100) / 100})">
        <img src="assets/app-store-badge.svg" style="height:108px;width:auto"><img src="assets/google-play-badge.png" style="height:141px;width:auto">
      </div>
    </div>`}
    ${o.web ? `<div class="end-web" style="${up(E.out(prog(lt, 1.9, 2.3)))}">No iPhone e na web: <b>${o.web}</b></div>` : ''}
    <div class="follow" style="${up(fol)}">Siga para a próxima história</div>
  </div>
  ${o.semApp ? '' : `<div class="legal" style="opacity:${legal}">Apple, o logotipo da Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play e o logotipo do Google Play são marcas da Google LLC.</div>`}`;
  return { svg: s, html };
}

// ---------- legenda ----------

// Sílabas aproximadas (grupos de vogais, sem acento): a fala do TTS tem ritmo
// quase constante dentro de uma frase, então dividir o tempo pelas sílabas
// erra pouco.
function syl(w) {
  const m = w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[aeiouy]+/g);
  return Math.max(1, m ? m.length : 1);
}

// Blocos de legenda com o tempo de cada palavra.
// Monta os blocos a partir de SEGS (início, fim, texto) do episódio.
function buildChunks(SEGS) {
  const out = [];
  // spans (opcional): [início, fim] de cada bloco "|", quando a voz faz pausa dentro da frase.
  // wst (opcional, 5º item): o início de cada palavra, devolvido pela ElevenLabs (tools/tempos.py); deixa o wordTime exato.
  SEGS.forEach(([a, b, raw, spans, wst], si) => {
    const hidden = raw.startsWith('!');
    const text = hidden ? raw.slice(1) : raw;
    const parts = text.split('|').map((p) => p.trim());
    const words = [];
    parts.forEach((p, pi) => p.split(/\s+/).forEach((w) => words.push({ w, part: pi })));
    // destaque: *...* pode cobrir mais de uma palavra
    let inK = false;
    words.forEach((x) => {
      const open = x.w.includes('*') && !inK;
      let w = x.w;
      if (open) { inK = true; w = w.replace('*', ''); }
      x.k = inK;
      if (inK && w.includes('*')) { inK = false; w = w.replace('*', ''); }
      x.w = w;
    });
    const time = (ws, a0, b0) => {
      const weights = ws.map((x, i) => syl(x.w) + 0.35 + (i < ws.length - 1 && /[,:;]$/.test(x.w) ? 0.6 : 0));
      const total = weights.reduce((s, v) => s + v, 0);
      let acc = 0;
      ws.forEach((x, i) => { x.t = a0 + (acc / total) * (b0 - a0) - 0.04; acc += weights[i]; });
    };
    if (wst && wst.length === words.length) words.forEach((x, i) => { x.t = wst[i] - 0.04; });
    else if (spans) parts.forEach((_, pi) => time(words.filter((x) => x.part === pi), ...spans[pi]));
    else time(words, a, b);
    parts.forEach((_, pi) => {
      const ws = words.filter((x) => x.part === pi);
      out.push({ seg: si, segEnd: spans ? spans[pi][1] : b, t0: ws[0].t - 0.06, words: ws, hidden, last: pi === parts.length - 1 });
    });
  });
  out.forEach((c, i) => {
    const next = out[i + 1];
    const hold = next && next.t0 - c.segEnd < 0.6 ? next.t0 : c.segEnd + 0.4;
    c.t1 = next ? Math.min(hold, next.t0) : c.segEnd + 0.5;
  });
  return out;
}

// Hora em que uma palavra (pela ordem na frase) é falada; as cenas sincronizam por aqui.
function wordTime(segIndex, word) {
  for (const c of CHUNKS) if (c.seg === segIndex) for (const x of c.words) if (x.w.replace(/[^\p{L}]/gu, '').toLowerCase() === word.toLowerCase()) return x.t;
  return SEGS[segIndex][0];
}

// ---------- banner de CTA do app ----------
// Decisão do Giovanni (06/11/2026): banner a cada 30 s, para trazer downloads e testes. tv é o tempo do
// vídeo final (num vídeo cortado, não é o tempo da narração). Entra aos 30 s, fica ~4,5 s e alterna:
// 1ª, 3ª, 5ª vez o Android, com o selo oficial "Disponível no Google Play" (pedido do Giovanni em
// 07/11/2026); 2ª, 4ª, 6ª o iPhone, com o endereço da versão web. O cartão final já tem o app, então o
// banner não aparece ali (o chromeHTML não roda no cartão final).
// Regras do selo (Partner Marketing Hub do Google Play, "Lockups, icons, & badges"): o selo vai inteiro,
// sem mudar cor, proporção nem elementos, sobre fundo sólido com contraste, com respiro de 1/4 da altura
// dele em volta e altura mínima de 28 px. O ícone do Play (o triângulo) sozinho não pode ir em material de
// marketing, e escrever "Android" pede a linha "Android é uma marca da Google LLC"; por isso o selo fala pelo Android.
// O selo anima só junto com o cartão (entra e sai inteiro), nunca por dentro.
// Onde fica: no longo (16:9), no canto de cima à direita; no curto vertical (recorte), no lugar do
// título, que some enquanto o banner está na tela (ctaFase dá o quanto, para o index.html).
function ctaFase(tv, o = {}) {
  if (typeof CTA_FIXO !== 'undefined' && CTA_FIXO) {
    return { n: 1, ios: false, p: 1, titulo: 0 };
  }
  const ciclo = o.ciclo || 30, dura = o.dura || 4.5;
  // o.adia ({ ciclo: segundos }, do CTA_ADIA do data.js): empurra um ciclo para não cair num momento de pico do vídeo
  // (a queda, o "Deus viu"). O número de banners e a alternância Android/iPhone não mudam.
  const adia = o.adia || {};
  let n = null, lt = 0;
  for (const k in adia) { const a = Number(k) * ciclo + adia[k]; if (tv >= a && tv <= a + dura) { n = Number(k); lt = tv - a; } }
  if (n == null) {
    if (tv < ciclo) return null;
    n = Math.floor(tv / ciclo); lt = tv - n * ciclo;
    if (lt > dura || n in adia) return null;
  }
  // p: o cartão; titulo: quanto o título do recorte some. Um sai antes de o outro entrar, para não se misturarem.
  return {
    n, ios: n % 2 === 0,
    p: E.out(prog(lt, 0.12, 0.42)) * (1 - E.in(prog(lt, dura - 0.52, dura - 0.22))),
    titulo: E.out(prog(lt, 0, 0.15)) * (1 - E.in(prog(lt, dura - 0.2, dura))),
  };
}
function ctaBanner(tv, o = {}) {
  const f = ctaFase(tv, o);
  if (!f) return '';
  const linha = f.ios ? 'No iPhone: <b>app.pregaai.com</b>' : 'Plano de leitura bíblica';
  const selo = f.ios ? '' : '<img class="cta-selo" src="assets/google-play-badge.png" alt="Disponível no Google Play">';
  return `<div class="cta${f.ios ? ' ios' : ''}" style="opacity:${f1(f.p * 100) / 100};translate:0 ${f1((1 - f.p) * -16)}px">
    <img class="cta-icon" src="assets/icon.png"><div class="cta-app"><div class="cta-nome">PregaAI</div><div class="cta-txt">${linha}</div></div>${selo}</div>`;
}


// Peças que estavam copiadas em 3 ou mais episódios (movidas em 11/11/2026; a regra é: peça nova entra aqui).
// Um episódio ainda pode ter a sua versão com "function" (vale só para ele); com "const", dá erro de nome repetido.
function mao(o, side) {
  const s = o.s || 1, f = o.flip ? -1 : 1, ang = (side > 0 ? o.armR : o.armL) ?? 14, r = (ang * Math.PI) / 180;
  return [o.x + f * s * side * (34 + 86 * Math.sin(r)), o.y + s * (-154 + 86 * Math.cos(r) + (o.kneel ? 40 : 0))];
}
function xcut(t, tc, A, B) {
  const p = E.sine(prog(t, tc - XF / 2, tc + XF / 2));
  if (p <= 0) return A(t);
  if (p >= 1) return B(t);
  return A(t) + `<g opacity="${p.toFixed(3)}">${B(t)}</g>`;
}
const opg = (op, svg) => (op <= 0 ? '' : op >= 1 ? svg : `<g opacity="${f1(op * 100) / 100}">${svg}</g>`);
const fala = (t, t0, t1, base = 20, amp = 30) => base + amp * Math.abs(Math.sin(t * 5.5)) * (t > t0 && t < t1 ? 1 : 0);
function livro(x, y, s, t, turn) {
  const pg = (side) => `<path d="M ${f1(x)} ${f1(y)} L ${f1(x + side * 112 * s)} ${f1(y - 10 * s)} L ${f1(x + side * 104 * s)} ${f1(y - 74 * s)} L ${f1(x)} ${f1(y - 62 * s)} Z" fill="#FBF9F4" ${ink(4)}/>`;
  let g = `<path d="M ${f1(x - 120 * s)} ${f1(y - 6 * s)} L ${f1(x)} ${f1(y + 8 * s)} L ${f1(x + 120 * s)} ${f1(y - 6 * s)} L ${f1(x + 116 * s)} ${f1(y + 4 * s)} L ${f1(x)} ${f1(y + 18 * s)} L ${f1(x - 116 * s)} ${f1(y + 4 * s)} Z" fill="${C.r600}" ${ink(4)}/>`;
  g += pg(-1) + pg(1);
  for (let k = 0; k < 4; k++) [-1, 1].forEach((sd) => (g += `<line x1="${f1(x + sd * 18 * s)}" y1="${f1(y - (50 - k * 11) * s)}" x2="${f1(x + sd * 92 * s)}" y2="${f1(y - (58 - k * 11) * s)}" stroke="${C.g400}" stroke-width="4" stroke-linecap="round"/>`));
  if (turn > 0 && turn < 1) {
    const k = Math.cos(Math.PI * turn), lift = Math.sin(Math.PI * turn) * 30 * s;
    g += `<path d="M ${f1(x)} ${f1(y)} L ${f1(x + k * 112 * s)} ${f1(y - 10 * s - lift)} L ${f1(x + k * 104 * s)} ${f1(y - 74 * s - lift)} L ${f1(x)} ${f1(y - 62 * s)} Z" fill="#FFFFFF" ${ink(4)}/>`;
  }
  return g;
}
const lider = (seed, extra = {}) => ({ ...man(seed), cover: COVERS[seed % 4], beard: true, ...extra });
const flipX = (x, svg) => `<g transform="translate(${2 * x} 0) scale(-1 1)">${svg}</g>`;
function lagrimas(x, y, s, t, op = 1) {
  let g = '';
  [-12, 12].forEach((dx, i) => {
    const ph = (t * 0.9 + i * 0.5) % 1, ty = y + s * (-200 + ph * 40);
    g += `<path d="M ${f1(x + dx * s)} ${f1(ty)} q ${f1(-6 * s)} ${f1(10 * s)} 0 ${f1(14 * s)} q ${f1(6 * s)} ${f1(-4 * s)} 0 ${f1(-14 * s)} Z" fill="${C.b300}" opacity="${f1((1 - ph) * op * 100) / 100}"/>`;
  });
  return g;
}
function dot(x, y, n, sc = 1, op = 1) {
  if (sc <= 0 || op <= 0) return '';
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(sc * 100) / 100})" opacity="${f1(op * 100) / 100}">
    <circle cy="8" r="42" fill="${C.ink}"/><circle r="42" fill="${C.b500}" stroke="${C.ink}" stroke-width="6"/>
    <text y="16" text-anchor="middle" font-family="Geist" font-weight="800" font-size="46" fill="#fff">${n}</text></g>`;
}
