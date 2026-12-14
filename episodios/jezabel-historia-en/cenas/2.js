// Bloco 2: primeira cena (os profetas perseguidos, os cem escondidos, o banquete de Baal, Elias) e a segunda
// cena (o monte Carmelo: o desafio, o clamor dos profetas de Baal, o fogo do Senhor, o fim deles, o recado).
// Frases 10 a 24 (1 Kings 18:4 a 19:2). Cobre de LIMITES[1] a LIMITES[2].
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  // câmera: o ponto (wx, wy) do mundo fica no centro do quadro, com zoom z e tremor sh
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const hx2 = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => { k = clamp(k); const A = hx2(a), B = hx2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // onde fica, no quadro, um ponto do boneco (coordenadas do boneco), com o mesmo andar, inclinação e balanço do fig
  const ponto = (o, lx, ly) => { const sw = o.walk == null ? 0 : Math.sin(o.walk), bob = (o.bob || 0) - (o.walk == null ? 0 : Math.abs(sw) * 13), ln = ((o.lean || 0) + (o.walk == null ? 0 : sw * 4.5)) * PI / 180, sc = o.s || 1, px = lx * sc * (o.flip ? -1 : 1), py = (ly + bob) * sc; return [o.x + px * Math.cos(ln) - py * Math.sin(ln), o.y + px * Math.sin(ln) + py * Math.cos(ln)]; };
  const glow = (x, y, r, op, id = 'jzGlow') => OP(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})"/>`);
  // silhueta escura (o jzSil do boneco-lib.js trabalha em linearRGB e sai claro demais contra o céu)
  const SIL = (inner) => `<g filter="url(#b2Sil)">${inner}</g>`;
  const blur = (inner, n = 7) => `<g filter="url(#jzBlur${n})">${inner}</g>`;
  // clarão de tela inteira (fora da câmera)
  const clarao = (t, t0, d = 0.35, op = 0.9, c = '#FFF8E8') => { const k = op * (1 - prog(t, t0, t0 + d)); return t >= t0 && k > 0.005 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${c}" opacity="${r3(k)}"/>` : ''; };
  const escuro = (op, c = '#0E0A16') => (op > 0.004 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${c}" opacity="${r3(op)}"/>` : '');
  // céu largo (para as panorâmicas), com os mesmos degradês do comum.js
  const ceuLargo = (id, op = 1) => OP(op, `<rect x="-2600" y="-600" width="8200" height="2300" fill="url(#${id})"/>`);
  // degradês só deste bloco
  const DEFS2 = `<defs>
    <filter id="b2Sil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.04  0 0 0 0 0.06  0 0 0 1 0"/></filter>
    <linearGradient id="b2Baixo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF8A2A" stop-opacity="0.62"/><stop offset="0.55" stop-color="#FF8A2A" stop-opacity="0.12"/><stop offset="1" stop-color="#FF8A2A" stop-opacity="0"/></linearGradient>
    <linearGradient id="b2Col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF5A10" stop-opacity="0"/><stop offset="0.22" stop-color="#FF7A2A" stop-opacity="0.7"/><stop offset="0.4" stop-color="#FFC04A"/><stop offset="0.5" stop-color="#FFFBEA"/><stop offset="0.6" stop-color="#FFC04A"/><stop offset="0.78" stop-color="#FF7A2A" stop-opacity="0.7"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></linearGradient>
    <radialGradient id="b2Fogo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4C8" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFB040" stop-opacity="0.7"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></radialGradient>
    <linearGradient id="b2Rio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D98A6A"/><stop offset="0.35" stop-color="#7A6A8A"/><stop offset="1" stop-color="#3E4A6E"/></linearGradient>
  </defs>`;
  const O = (svg, o = {}) => out(DEFS2 + svg, o);

  // ================================================================ peças deste bloco
  // a chama da tocha (em qualquer escala)
  const chamaTocha = (x, y, t, k = 1) => `<path d="M ${f1(x)} ${f1(y)} C ${f1(x - 30 * k)} ${f1(y - 34 * k)} ${f1(x - 4 * k)} ${f1(y - 70 * k)} ${f1(x + Math.sin(t * 9) * 6 * k)} ${f1(y - (110 + Math.sin(t * 15) * 10) * k)} C ${f1(x + 24 * k)} ${f1(y - 60 * k)} ${f1(x + 32 * k)} ${f1(y - 30 * k)} ${f1(x)} ${f1(y)} Z" fill="#FFB43C" ${stk(5 * k)}/><path d="M ${f1(x)} ${f1(y - 6 * k)} C ${f1(x - 12 * k)} ${f1(y - 26 * k)} ${f1(x)} ${f1(y - 46 * k)} ${f1(x + 2 * k)} ${f1(y - 64 * k)} C ${f1(x + 12 * k)} ${f1(y - 42 * k)} ${f1(x + 12 * k)} ${f1(y - 24 * k)} ${f1(x)} ${f1(y - 6 * k)} Z" fill="#FFF0B3"/>`;
  // lança na mão (prop): a haste inclinada para a frente
  const lanca = (ang = -60) => (x, y) => { const a = ang * PI / 180, dx = Math.cos(a), dy = Math.sin(a); return `<line x1="${f1(x - dx * 120)}" y1="${f1(y - dy * 120)}" x2="${f1(x + dx * 300)}" y2="${f1(y + dy * 300)}" ${stk(14)}/><line x1="${f1(x - dx * 120)}" y1="${f1(y - dy * 120)}" x2="${f1(x + dx * 300)}" y2="${f1(y + dy * 300)}" stroke="#7A5A3A" stroke-width="6" stroke-linecap="round"/><path d="M ${f1(x + dx * 290 - dy * 14)} ${f1(y + dy * 290 + dx * 14)} L ${f1(x + dx * 350)} ${f1(y + dy * 350)} L ${f1(x + dx * 290 + dy * 14)} ${f1(y + dy * 290 - dx * 14)} Z" fill="#C9C2B6" ${stk(4)}/>`; };
  // cajado na mão (prop): de pé, um pouco inclinado
  const cajadoP = (inc = 6) => (x, y) => { const a = (90 + inc) * PI / 180, dx = Math.cos(a), dy = Math.sin(a); const x0 = x - dx * 330, y0 = y - dy * 330, x1 = x + dx * 200, y1 = y + dy * 200; return `<path d="M ${f1(x1)} ${f1(y1)} L ${f1(x0)} ${f1(y0)} q ${f1(-8 + inc)} -40 -36 -34" fill="none" ${stk(17)}/><path d="M ${f1(x1)} ${f1(y1)} L ${f1(x0)} ${f1(y0)} q ${f1(-8 + inc)} -40 -36 -34" fill="none" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/>`; };
  // cajado caído no chão
  const cajadoChao = (x, y, s, rot) => G(x, y, s, `<path d="M -220 0 L 200 0 q 40 -4 38 -40" fill="none" ${stk(17)}/><path d="M -220 0 L 200 0 q 40 -4 38 -40" fill="none" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/>`, rot);
  // cesto com pães
  const cesto = (x, y, s) => G(x, y, s, `<path d="M -70 -50 L 70 -50 L 56 20 Q 0 34 -56 20 Z" fill="#B8864A" ${stk(5)}/>` + [-34, 0, 34].map((xx) => `<path d="M ${xx} -46 L ${xx + 4} 22" stroke="#8A5A2E" stroke-width="4"/>`).join('') + `<path d="M -64 -18 Q 0 -8 64 -18 M -60 6 Q 0 16 60 6" fill="none" stroke="#8A5A2E" stroke-width="4"/>` + paoSvg(-26, -56, 0.62) + paoSvg(24, -60, 0.6) + paoSvg(0, -74, 0.55) + `<path d="M -66 -50 Q 0 -150 66 -50" fill="none" ${stk(7)}/><path d="M -66 -50 Q 0 -150 66 -50" fill="none" stroke="#B8864A" stroke-width="3"/>`);
  // corvo voando (de lado, para a direita); bate = fase da asa
  function corvo(x, y, s, bate, flip = false) {
    const fl = Math.sin(bate), c = '#16121A';
    const asa = (k) => `<path d="M -10 -6 C -30 ${f1(-40 * fl * k - 14)} -70 ${f1(-54 * fl * k - 18)} -96 ${f1(-30 * fl * k - 10)} C -60 ${f1(-18 * fl * k)} -34 -2 -10 6 Z" fill="${c}"/>`;
    return G(x, y, s * (flip ? -1 : 1), asa(0.7) + `<ellipse cx="0" cy="0" rx="40" ry="15" fill="${c}"/><circle cx="38" cy="-6" r="12" fill="${c}"/><path d="M 48 -8 L 68 -2 L 48 2 Z" fill="${c}"/><path d="M -36 -2 L -66 -12 L -62 6 Z" fill="${c}"/>` + asa(1), 0, s);
  }
  // línguas de fogo (fogueira): base em y, largura w, altura h
  const lingua = (x, y, w, h, lean, fill) => `<path d="M ${f1(x - w)} ${f1(y)} C ${f1(x - w)} ${f1(y - h * 0.45)} ${f1(x - w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + lean)} ${f1(y - h)} C ${f1(x + w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + w)} ${f1(y - h * 0.45)} ${f1(x + w)} ${f1(y)} Q ${f1(x)} ${f1(y + w * 0.3)} ${f1(x - w)} ${f1(y)} Z" fill="${fill}"/>`;
  function fogueira(x, y, w, h, t, seed, o = {}) {
    const r = rng(seed), n = o.n || 7, vento = o.vento || 0;
    let g = o.semHalo ? '' : glow(x, y - h * 0.4, Math.max(w, h) * 0.9 * (o.halo || 1), Math.min(0.9, 0.55 * (o.halo || 1)) * (o.op ?? 1), 'b2Fogo');
    for (let k = 0; k < n; k++) {
      const u = n === 1 ? 0.5 : k / (n - 1), ph = r() * 6.28, sp = 7 + r() * 6;
      const hh = h * (0.5 + 0.5 * Math.sin(0.15 + u * 0.7 * PI + 0.15 * PI)) * (0.82 + 0.12 * Math.sin(t * sp + ph) + 0.07 * Math.sin(t * sp * 2.3 + ph));
      const xx = x + (u - 0.5) * w * 0.9 + Math.sin(t * 5 + ph) * w * 0.015, ww = (w / n) * 0.95;
      const ln = Math.sin(t * sp * 0.7 + ph) * ww * 0.5 + vento * hh * 0.3;
      g += lingua(xx, y, ww, hh, ln, '#E8502A') + lingua(xx, y, ww * 0.68, hh * 0.74, ln * 0.8, '#FF9A3C') + lingua(xx, y, ww * 0.36, hh * 0.46, ln * 0.6, '#FFE27A');
    }
    return OP(o.op ?? 1, g);
  }
  // coluna de fogo do céu: de y0 a y1, largura w no pé, intensidade k
  function colunaFogo(cx, y0, y1, w, t, k = 1) {
    if (k <= 0.01 || y1 <= y0 + 10) return '';
    let s = OP(0.55 * k, `<rect x="${f1(cx - w * 1.5)}" y="${f1(y0)}" width="${f1(w * 3)}" height="${f1(y1 - y0)}" fill="url(#b2Col)"/>`);
    const borda = (side, ww, amp, sp) => { const a = []; for (let y = y0; y <= y1 + 1; y += 26) { const u = (y - y0) / Math.max(1, y1 - y0), half = (ww * (0.6 + 0.4 * u)) / 2; a.push([cx + side * (half + amp * Math.sin(y * 0.017 + t * sp) + amp * 0.5 * Math.sin(y * 0.047 - t * sp * 1.6 + side)), y]); } return a; };
    const poly = (ww, amp, sp) => { const L = borda(-1, ww, amp, sp), R = borda(1, ww, amp, sp).reverse(); return 'M ' + L.concat(R).map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L ') + ' Z'; };
    s += OP(k, `<path d="${poly(w, 24, 9)}" fill="#FF6A13"/><path d="${poly(w * 0.72, 18, 11)}" fill="#FFB43C"/><path d="${poly(w * 0.44, 12, 13)}" fill="#FFE9A8"/><path d="${poly(w * 0.2, 6, 15)}" fill="#FFFFFF"/>`);
    // riscos descendo dentro da coluna
    const r = rng(611);
    let rs = '';
    for (let i = 0; i < 14; i++) { const ox = (r() - 0.5) * w * 0.7, sp = 1800 + r() * 1400, L = 80 + r() * 140, y = y0 + (((r() * (y1 - y0) + t * sp) % Math.max(1, y1 - y0)) + (y1 - y0)) % Math.max(1, y1 - y0); rs += `<line x1="${f1(cx + ox)}" y1="${f1(y - L)}" x2="${f1(cx + ox)}" y2="${f1(Math.min(y, y1))}" stroke="#FFFFFF" stroke-width="${f1(3 + r() * 4)}" stroke-linecap="round" opacity="${r3(0.6 * k)}"/>`; }
    return s + rs;
  }
  // poeira e capim levados pelo vento (da esquerda para a direita)
  const poeiraVento = (t, y0, y1, n, seed, cor, sp = 700) => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const y = y0 + r() * (y1 - y0), x = ((((r() * 3200 + t * sp * (0.6 + r() * 0.8)) % 3200) + 3200) % 3200) - 640, w = 8 + r() * 14; g += `<path d="M ${f1(x)} ${f1(y + Math.sin(t * 3 + i) * 12)} q ${f1(w)} -5 ${f1(w * 2)} 0" stroke="${cor}" stroke-width="${f1(2.5 + r() * 3)}" fill="none" stroke-linecap="round" opacity="${r3(0.3 + 0.4 * r())}"/>`; } return g; };
  // centelhas que sobem (brasas), saindo de uma base larga
  const centelhas = (cx, base, t, n, seed, w, alt = 700, op = 1) => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const off = r(), sp = 0.35 + r() * 0.4, sx = (r() - 0.5) * w, ph = (t * sp + off) % 1; const x = cx + sx + Math.sin(t * 3 + i) * 22 + ph * 60 * (r() - 0.3), y = base - ph * alt; g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2.5 + r() * 4)}" fill="${i % 3 ? '#FFC04A' : '#FFF0B3'}" opacity="${r3((1 - ph) * op)}"/>`; } return g; };
  // fumaça escura que sobe
  const fumaca = (cx, base, t, n, seed, w, op = 0.5, c = '#3A2E30') => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const off = r(), sp = 0.14 + r() * 0.08, sx = (r() - 0.5) * w, ph = (t * sp + off) % 1; g += `<circle cx="${f1(cx + sx + ph * 160 + Math.sin(t * 0.8 + i) * 20)}" cy="${f1(base - ph * 820)}" r="${f1(50 + ph * 170)}" fill="${c}" opacity="${r3((1 - ph) * op * Math.min(1, ph * 6))}"/>`; } return g; };

  // pedra irregular (bloco de altar): centro x, base by
  function pedraP(cx, by, w, h, seed, fill, lw = 5, ol = OL) {
    const r = rng(seed), j = (a) => f1((r() - 0.5) * a * 1.8);
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = by - h, y1 = by, k = 18;
    return `<path d="M ${f1(x0 + k)} ${f1(y1 + j(4))} Q ${f1(x0 + j(6))} ${f1(y1)} ${f1(x0 + j(6))} ${f1(y1 - k)} L ${f1(x0 + j(8))} ${f1(y0 + k)} Q ${f1(x0 + j(4))} ${f1(y0)} ${f1(x0 + k)} ${f1(y0 + j(6))} L ${f1(x1 - k)} ${f1(y0 + j(6))} Q ${f1(x1 + j(4))} ${f1(y0)} ${f1(x1 + j(6))} ${f1(y0 + k)} L ${f1(x1 + j(8))} ${f1(y1 - k)} Q ${f1(x1 + j(4))} ${f1(y1)} ${f1(x1 - k)} ${f1(y1 + j(4))} Z" fill="${fill}" ${stk(lw, ol)}/>`;
  }
  // o novilho deitado sobre a lenha (sem sangue); queima 0 a 1 (escurece, vira cinza e some)
  function novilho(x, y, s, o = {}) {
    const q = o.queima || 0;
    if (q >= 1) return '';
    const col = q < 0.55 ? mix('#9A5A36', '#24150F', q / 0.55) : mix('#24150F', '#6E655C', (q - 0.55) / 0.45);
    const dk = shade(col, 0.8), sy = 1 - 0.6 * E.in(clamp((q - 0.6) / 0.4)), op = 1 - clamp((q - 0.82) / 0.18);
    let g = [-96, -44, 60, 112].map((lx) => `<rect x="${lx - 17}" y="-36" width="34" height="40" rx="16" fill="${dk}" ${stk(5)}/>`).join('');
    g += `<path d="M -156 -70 C -192 -66 -198 -36 -188 -10" fill="none" ${stk(10)}/><path d="M -156 -70 C -192 -66 -198 -36 -188 -10" fill="none" stroke="${col}" stroke-width="4"/>`;
    g += `<path d="M -160 -40 C -170 -112 -100 -142 -10 -140 C 80 -142 150 -120 158 -58 C 162 -16 130 0 90 0 L -120 0 C -150 0 -160 -16 -160 -40 Z" fill="${col}" ${stk(6)}/>`;
    if (q < 0.45) g += `<ellipse cx="-40" cy="-98" rx="40" ry="20" fill="#E8DCC0" opacity="${r3(0.85 * (1 - q / 0.45))}"/><path d="M -150 -64 C -120 -120 40 -132 120 -100" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="${r3(0.25 * (1 - q / 0.45))}"/>`;
    g += `<path d="M 120 -88 C 140 -124 200 -130 230 -106 C 252 -86 248 -48 222 -38 C 196 -30 156 -36 136 -52 Z" fill="${col}" ${stk(6)}/>`;
    g += `<path d="M 166 -118 q -16 -28 4 -44 M 206 -120 q 6 -30 28 -34" fill="none" ${stk(10)}/><path d="M 166 -118 q -16 -28 4 -44 M 206 -120 q 6 -30 28 -34" fill="none" stroke="${mix('#E8DCC0', '#3A3030', q)}" stroke-width="4" stroke-linecap="round"/>`;
    g += `<path d="M 194 -88 q 8 5 16 0" fill="none" ${stk(4)}/><ellipse cx="236" cy="-62" rx="14" ry="16" fill="${shade(col, 1.12)}" ${stk(4)}/>`;
    return OP(op, `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s * sy)})">${g}</g>`);
  }
  // lenha empilhada; queima 0 a 1 (carvão, brasa e desaba)
  function lenha(x, y, s, o = {}) {
    const q = o.queima || 0, col = mix('#9A6A3E', '#2A1810', clamp(q * 1.5)), anel = mix('#E0BC84', '#3A2014', clamp(q * 1.5));
    const sy = 1 - 0.7 * E.in(clamp((q - 0.55) / 0.45)), br = clamp((q - 0.15) / 0.4) * (1 - 0.6 * clamp((q - 0.85) / 0.15));
    const tora = (cx, cy, w, h, rot) => `<g transform="translate(${cx} ${cy}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${col}" ${stk(5)}/><ellipse cx="${w / 2 - h * 0.3}" cy="0" rx="${f1(h * 0.3)}" ry="${f1(h / 2 - 3)}" fill="${anel}" ${stk(4)}/>` +
      (br > 0.01 ? `<path d="M ${f1(-w * 0.36)} ${f1(-h * 0.08)} l ${f1(w * 0.12)} ${f1(h * 0.2)} l ${f1(w * 0.1)} ${f1(-h * 0.22)} l ${f1(w * 0.14)} ${f1(h * 0.18)} l ${f1(w * 0.12)} ${f1(-h * 0.14)}" fill="none" stroke="#FF8A2A" stroke-width="6" stroke-linecap="round" opacity="${r3(br)}"/>` : '') + `</g>`;
    let g = '';
    [[-128, -20, 290, 40, 2], [126, -22, 290, 40, -3], [0, -58, 430, 38, 1], [-74, -94, 270, 36, -2], [92, -94, 250, 36, 3]].forEach(([cx, cy, w, h, r]) => { g += tora(cx, cy, w, h, r); });
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)} ${r3(s * sy)})">${g}</g>`;
  }
  // as doze pedras (1 Kings 18:31), em três fileiras de quatro
  const P12 = (() => { const r = rng(1218), a = []; for (let row = 0; row < 3; row++) { const ws = [0, 1, 2, 3].map(() => 0.8 + r() * 0.4), tot = ws.reduce((x, y) => x + y, 0); let x = -260 + (row === 1 ? 14 : -8); ws.forEach((w, i) => { const ww = (520 * w) / tot; a.push({ x: x + ww / 2, y: -row * 70 - (r() - 0.5) * 6, w: ww - 4, h: 66 + r() * 14, seed: 300 + row * 10 + i, cr: r(), cor: ['#A39A8E', '#968C80', '#ADA294', '#9A9286'][Math.floor(r() * 4)] }); x += ww; }); } return a; })();
  // cor da pedra no fogo: cinza, depois escurece e esquenta, fica vermelha e, no fim, branca de tão quente
  const corPedra = (b, base = '#A39A8E') => (b < 0.4 ? mix(base, '#8A6052', b / 0.4) : b < 0.72 ? mix('#8A6052', '#E2541E', (b - 0.4) / 0.32) : mix('#E2541E', '#FFEDB0', (b - 0.72) / 0.28));
  // Altar do Senhor: x = centro, y = chão. o: ruina (pedras espalhadas), agua (0 a 1, a valeta cheia), brasa (0 a 1),
  // derrete (0 a 1: as pedras viram um monte em brasa), lenha (queima), boi (queima), semCima
  function altarSenhor(x, y, s, t, o = {}) {
    let g = '';
    if (o.ruina) {
      const r = rng(77);
      for (let i = 0; i < 10; i++) { const px = (r() - 0.5) * 560, py = 10 + r() * 40, rot = (r() - 0.5) * 40; g += G(px, py, 1, pedraP(0, 0, 110 + r() * 30, 60 + r() * 14, 400 + i, '#A39A8E'), rot); }
      g += pedraP(-40, -40, 120, 64, 420, '#9A9084') + pedraP(70, -30, 110, 60, 421, '#A39A8E');
      return G(x, y, s, g);
    }
    const b = o.brasa || 0, d = o.derrete || 0, ag = o.agua ?? 0;
    // a valeta em volta, com água
    g += `<ellipse cx="0" cy="18" rx="370" ry="54" fill="#5A4A3E" ${stk(6)}/>`;
    if (ag > 0.02) g += `<ellipse cx="0" cy="${f1(22 + 8 * (1 - ag))}" rx="${f1(350 * (0.6 + 0.4 * ag))}" ry="${f1(44 * (0.5 + 0.5 * ag))}" fill="${mix('#6FA8D8', '#FFD8A0', b)}" opacity="${r3(0.85)}"/><path d="M -240 26 q 30 -8 60 0 M 60 32 q 30 -8 60 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.5" stroke-linecap="round"/>`;
    if (b > 0.05) g += glow(0, -120, 520, 0.85 * b, 'b2Fogo');
    // o monte em brasa (as pedras se desfazem)
    if (d > 0.01) {
      g += `<path d="M -310 10 C -250 ${f1(-110 * d)} -100 ${f1(-200 * d)} 0 ${f1(-210 * d)} C 100 ${f1(-200 * d)} 250 ${f1(-110 * d)} 310 10 Z" fill="#E2541E" ${stk(5, '#5A1A08')}/>`;
      const rr = rng(1300);
      for (let i = 0; i < 26; i++) { const u = rr() * 2 - 1, cx = u * 260, top = -220 * d * (1 - u * u) - 10, cy = top * (0.2 + 0.8 * rr()), w = 40 + rr() * 70; g += pedraP(cx, cy + 14, w * (0.6 + 0.4 * d), w * 0.55 * (0.6 + 0.4 * d), 1310 + i, mix('#C2401A', '#FFC860', clamp(0.3 + 0.7 * rr() + 0.15 * Math.sin(t * 6 + i))), 4, '#5A1206'); }
      g += [-150, -40, 60, 170].map((cx, i) => `<path d="M ${cx - 40} ${f1(-70 * d + i * 6)} l 30 -20 l 26 18 l 28 -22" fill="none" stroke="#FFF4C8" stroke-width="5" stroke-linecap="round" opacity="${r3(d * (0.5 + 0.4 * Math.sin(t * 7 + i)))}"/>`).join('');
    }
    P12.forEach((p) => {
      const k = 1 - 0.75 * d, py = p.y * (1 - 0.8 * d);
      if (k < 0.45) return;
      g += `<g transform="translate(${f1(p.x)} ${f1(py)}) scale(${r3(k)})">` + pedraP(0, 0, p.w, p.h, p.seed, mix(corPedra(b, p.cor), '#E8641E', d * 1.6), 5, mix(OL, '#6A1606', clamp((b - 0.4) / 0.4))) + `<path d="M ${f1(-p.w * 0.32)} ${f1(-p.h * 0.72)} q ${f1(p.w * 0.2)} -8 ${f1(p.w * 0.42)} 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.22 * (1 - b))}"/>`;
      if (b > 0.5) g += `<path d="M ${f1(-p.w * 0.3)} ${f1(-p.h * 0.6)} l ${f1(p.w * 0.16)} ${f1(p.h * 0.22)} l ${f1(p.w * 0.1)} ${f1(-p.h * 0.18)} l ${f1(p.w * 0.2)} ${f1(p.h * 0.3)}" fill="none" stroke="#FFF7D0" stroke-width="5" stroke-linecap="round" opacity="${r3(clamp((b - 0.5) / 0.3) * (0.6 + 0.4 * Math.sin(t * 9 + p.cr * 9)))}"/>`;
      g += `</g>`;
    });
    const topo = -210 * (1 - 0.8 * d);
    if (!o.semCima) g += lenha(0, topo, 1, { queima: o.lenha || 0 }) + novilho(-30, topo - 92 * (1 - 0.7 * clamp(((o.lenha || 0) - 0.55) / 0.45)), 0.95, { queima: o.boi || 0 });
    return G(x, y, s, g);
  }
  // Altar de Baal: pedras avermelhadas em pirâmide, pano vermelho na frente, lenha e o novilho em cima
  function altarBaal(x, y, s, t, o = {}) {
    let g = `<ellipse cx="0" cy="8" rx="320" ry="30" fill="#000" opacity="0.16"/>`;
    const rows = [5, 4, 3], cores = ['#A07454', '#946A4C', '#AA7C5A'];
    rows.forEach((n, row) => { for (let i = 0; i < n; i++) g += pedraP((i - (n - 1) / 2) * 104, -row * 66, 100, 66, 500 + row * 10 + i, cores[(i + row) % 3]); });
    g += `<path d="M -120 -190 L 120 -190 L 110 -70 L 0 -40 L -110 -70 Z" fill="#B4472C" ${stk(5)}/><path d="M -110 -84 L 0 -54 L 110 -84" fill="none" stroke="#E4B750" stroke-width="8"/>`;
    g += lenha(0, -198, 0.74, { queima: 0 }) + novilho(-10, -268, 0.74, { flip: true });
    return G(x, y, s, g);
  }
  // O altar de Baal desmorona (frase 22): primeiro racha e balança, depois as pedras se soltam e caem, a lenha fria
  // rola pelo chão, o pano cai e o novilho escorrega para o lado. Mesmo desenho do altarBaal (as mesmas pedras).
  // o: racha (0 a 1), bal (graus), tT (quando cede), tC (quando as pedras batem no chão)
  function altarBaalDesaba(x, y, s, t, o = {}) {
    const tT = o.tT, tC = o.tC, r = rng(808);
    const caiK = (t0, t1) => E.in(clamp((t - t0) / (t1 - t0)));
    const quica = (t1, a = 12) => -Math.sin(clamp((t - t1) / 0.22) * PI) * a * (t > t1 ? 1 : 0);
    const cedeu = t >= tT;
    let g = `<ellipse cx="0" cy="8" rx="${f1(320 + 220 * caiK(tT, tC))}" ry="30" fill="#000" opacity="0.16"/>`;
    const rows = [5, 4, 3], cores = ['#A07454', '#946A4C', '#AA7C5A'];
    let pedras = '', fendas = '';
    rows.forEach((n, row) => {
      for (let i = 0; i < n; i++) {
        const px = (i - (n - 1) / 2) * 104, py = -row * 66, sd = px === 0 ? (r() < 0.5 ? -1 : 1) : Math.sign(px);
        const fx = row === 0 ? px * 1.12 + (r() - 0.5) * 20 : row === 1 ? px * 1.5 + (r() - 0.5) * 60 : px * 2 + sd * (90 + r() * 90);
        const fy = row === 1 ? -22 - r() * 18 : 0, fr = (r() - 0.5) * [16, 50, 80][row];
        const t0 = tT + (2 - row) * 0.03 + r() * 0.06, t1 = tC - 0.04 + r() * 0.1, k = cedeu ? caiK(t0, t1) : 0;
        const cx = lerp(px, fx, row === 0 ? E.out(k) : k), cy = lerp(py, fy, k) + quica(t1, 10 + row * 6), rot = fr * k;
        pedras += G(cx, cy - 33, 1, pedraP(0, 33, 100, 66, 500 + row * 10 + i, cores[(i + row) % 3]), rot);
      }
    });
    // as rachaduras, antes de ceder
    if (!cedeu && (o.racha || 0) > 0.02) fendas = `<path d="M -150 -196 l 16 30 l -14 28 l 20 36 l -14 30 l 18 40 l -10 30" fill="none" stroke="#2A1A10" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="${r3(o.racha)} 1"/><path d="M 156 -186 l -18 28 l 14 30 l -18 32 l 12 34 l -10 30" fill="none" stroke="#2A1A10" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="${r3(o.racha)} 1"/><path d="M -230 -40 l 24 14 l -4 24 M 210 -50 l -20 16 l 8 22" fill="none" stroke="#2A1A10" stroke-width="5" stroke-linecap="round" opacity="${r3(o.racha)}"/>`;
    // o pano vermelho da frente cai e fica no chão
    const kp = cedeu ? caiK(tT + 0.05, tC + 0.05) : 0;
    const pano = `<g transform="translate(${f1(-20 * kp)} ${f1(150 * kp)}) rotate(${f1(-8 * kp)}) scale(1 ${r3(1 - 0.7 * kp)})"><path d="M -120 -190 L 120 -190 L 110 -70 L 0 -40 L -110 -70 Z" fill="#B4472C" ${stk(5)}/><path d="M -110 -84 L 0 -54 L 110 -84" fill="none" stroke="#E4B750" stroke-width="8"/></g>`;
    // a lenha (fria, sem fogo): cada tora cai e sai rolando
    const TORAS = [[-128, -20, 290, 40, 2], [126, -22, 290, 40, -3], [0, -58, 430, 38, 1], [-74, -94, 270, 36, -2], [92, -94, 250, 36, 3]];
    let toras = '';
    TORAS.forEach(([lx, ly, w, h, rr0], i) => {
      const sx = lx * 0.74, sy = -198 + ly * 0.74, sd = lx === 0 ? 1 : Math.sign(lx), t0 = tT + 0.06 + r() * 0.08, t1 = tC + 0.02 + r() * 0.14;
      const k = cedeu ? caiK(t0, t1) : 0, rola = E.out(clamp((t - t1) / 0.6)) * (t > t1 ? 1 : 0);
      const ex = sx * 1.6 + sd * (160 + r() * 160) + sd * 110 * rola, ey = -14, rot = rr0 + sd * (180 * k + 180 * rola);
      const tx = lerp(sx, ex, k), ty = lerp(sy, ey, k) + quica(t1, 16);
      toras += `<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot)}) scale(0.74)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#9A6A3E" ${stk(6)}/><ellipse cx="${f1(w / 2 - h * 0.3)}" cy="0" rx="${f1(h * 0.3)}" ry="${f1(h / 2 - 3)}" fill="#E0BC84" ${stk(5)}/></g>`;
    });
    // o novilho escorrega para o lado e fica deitado no chão
    const kb = cedeu ? caiK(tT + 0.1, tC + 0.12) : 0;
    const boi = G(lerp(-10, -330, kb), lerp(-268, -6, kb) + quica(tC + 0.12, 10), 1, novilho(0, 0, 0.74, { flip: true }), -14 * Math.sin(kb * PI));
    g += (cedeu ? pedras + pano + boi + toras : pedras + pano + fendas + toras + boi);
    return G(x, y, s, g, o.bal || 0);
  }
  // multidão com bracos no sentido normal (0 baixos, 1 erguidos): no figP do comum.js o número vai ao contrário
  // (0 deixa os braços levantados), então aqui ele é invertido antes de chegar lá
  const MD = (t, o) => multidao(t, { ...o, bracos: (i, tt) => 1 - (typeof o.bracos === 'function' ? o.bracos(i, tt) : (o.bracos || 0)) });
  // fileira de figurantes sem espelhar (para todos olharem para o mesmo lado). o: x0, x1, y, s, n, seed, c,
  // boca (i, t), bracos (i, t), olhar (i, t), bob (i, t), sil
  function fileiraP(t, o) {
    const r = rng(o.seed || 5);
    let s = '';
    for (let j = 0; j < o.n; j++) {
      const x = lerp(o.x0, o.x1, (j + 0.5 + (r() - 0.5) * 0.5) / o.n), ph = r() * 6, i = (o.seed || 5) * 7 + j, dy = (r() - 0.5) * 10;
      s += figP(x, o.y + dy, o.s * (0.94 + 0.12 * r()), o.c(i), t, { bracos: 1 - (o.bracos ? o.bracos(i, t, ph) : 0), olhar: o.olhar ? o.olhar(i, t, ph) : 0, bob: o.bob ? o.bob(i, t, ph) : 0, boca: o.boca ? o.boca(i, t, ph) : 0, sil: o.sil });
    }
    return s;
  }
  // de joelhos: o corpo desce, o que passa do chão some e a barra do manto se espalha no chão (k: 0 de pé, 1 ajoelhado)
  function ajoelha(o, chao, k = 1) {
    const s = o.s, L = fig({ ...o, y: chao + 118 * s * k, noShadow: true }), id = 'b2aj' + (UID++), x = o.x, w = 150 * s, hk = 34 * s * k;
    const clip = `<clipPath id="${id}"><rect x="-6000" y="-6000" width="14000" height="${f1(6000 + chao + 6 * s)}"/></clipPath>`;
    const barra = k > 0.05 ? `<path d="M ${f1(x - w)} ${f1(chao + 5 * s)} C ${f1(x - w)} ${f1(chao - hk)} ${f1(x - w * 0.45)} ${f1(chao - hk * 1.5)} ${f1(x)} ${f1(chao - hk * 1.15)} C ${f1(x + w * 0.45)} ${f1(chao - hk * 1.5)} ${f1(x + w)} ${f1(chao - hk)} ${f1(x + w)} ${f1(chao + 5 * s)} Z" fill="${shade(o.c.robe, 0.92)}" ${stk(6.5 * s)}/>` : '';
    const sombra = `<ellipse cx="${f1(x)}" cy="${f1(chao + 4 * s)}" rx="${f1(165 * s)}" ry="${f1(20 * s)}" fill="#000" opacity="0.2"/>`;
    const corpo = clip + `<g clip-path="url(#${id})">${L.tras}${k < 0.9 ? L.pes : ''}${L.corpo}${L.ombros}</g>`;
    return { ...L, sombra, corpo, barra, tudo: sombra + corpo + barra + L.cabeca + L.bracoL + L.bracoR };
  }
  // rua de casas de pedra (de lado), da cidade. o: noite, seed
  function casas(t, x0, x1, chao, o = {}) {
    const noite = o.noite, r = rng(o.seed || 41);
    let s = '';
    for (let x = x0; x < x1;) {
      const w = 260 + r() * 160, h = 300 + r() * 260, q = r(), base = noite ? ['#4A3E48', '#3E3440', '#463A44', '#52434A'][Math.floor(q * 4)] : ['#E2CBB0', '#D7C2A4', '#CDB38E', '#E6D4B6'][Math.floor(q * 4)];
      const y0 = chao - h;
      s += rect(x, y0, w, h, base, stk(6)) + rect(x + w * 0.78, y0 + 3, w * 0.22 - 3, h - 3, '#000', 'opacity="0.13"');
      s += rect(x - 10, y0 - 20, w + 20, 24, shade(base, 0.84), stk(5));
      const px = x + w * (0.18 + r() * 0.36);
      s += `<path d="M ${f1(px)} ${chao} L ${f1(px)} ${f1(chao - 118)} A 42 42 0 0 1 ${f1(px + 84)} ${f1(chao - 118)} L ${f1(px + 84)} ${chao} Z" fill="${noite ? '#160E12' : '#5A4636'}" ${stk(5)}/>`;
      const nj = h > 430 ? 2 : 1;
      for (let j = 0; j < nj; j++) { const jx = x + w * (0.22 + j * 0.42), jy = y0 + 56 + r() * 40, ac = r() < 0.4 && noite; s += rect(jx, jy, 46, 56, ac ? '#FFC870' : noite ? '#160E12' : '#4A3428', stk(4.5) + ' rx="6"'); if (ac) s += glow(jx + 23, jy + 28, 110, 0.45); }
      if (r() < 0.35) s += `<path d="M ${f1(x + w * 0.5)} ${f1(y0 + 150)} l 110 0 l 16 50 l -142 0 Z" fill="${noite ? '#5A2A3A' : '#B4572C'}" ${stk(5)}/>`;
      x += w + 8 + r() * 30;
    }
    return s;
  }
  // calçamento de pedra
  const calcada = (chao, noite, x0 = -1500, x1 = 4500) => { let s = rect(x0, chao, x1 - x0, 1200, noite ? '#2E262C' : '#CDB38E') + `<line x1="${x0}" y1="${chao}" x2="${x1}" y2="${chao}" ${stk(6)}/>`; for (let r = 0; r < 5; r++) { const y = chao + 14 + r * r * 14 + r * 30; s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${noite ? '#1A1418' : '#B39A74'}" stroke-width="3.5"/>`; for (let x = x0 + (r % 2) * 60; x < x1; x += 150 + r * 30) s += `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 24 + r * 12}" stroke="${noite ? '#1A1418' : '#B39A74'}" stroke-width="3.5"/>`; } return s; };

  // ---------------------------------------------------------------- o Carmelo: céu, sol, mar, morros, chão
  // o: tarde (0 a 1), sangue (0 a 1), sol [x, y], hz (horizonte), mar (true), nuvens, chao (cor)
  function carmelo(t, o = {}) {
    const kT = o.tarde || 0, kS = o.sangue || 0, hz = o.hz ?? 560;
    let s = ceuLargo('jzSkyDay') + (kT > 0 ? ceuLargo('jzSkyGold', kT) : '') + (kS > 0 ? ceuLargo('jzSkyRed', kS) : '');
    if (o.nuvens !== false) s += OP(1 - 0.7 * kS, cloud(((200 + t * 10) % 3600) - 1200, hz - 380, 1.2) + cloud(((1600 + t * 7) % 3600) - 1200, hz - 460, 0.9) + cloud(((2700 + t * 9) % 3600) - 1200, hz - 330, 0.7));
    const [sx, sy] = o.sol || [1500, 160];
    if (sx > -300) s += glow(sx, sy, 420, 0.5 + 0.25 * kS, kS > 0.5 ? 'jzGlow' : 'jzGlowW') + `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(64 + 26 * kS)}" fill="${mix(mix('#FFFBEA', '#FFF3C4', kT), '#FFD08A', kS)}"/>`;
    // o mar ao longe, à esquerda (o Carmelo fica junto do Mediterrâneo)
    if (o.mar !== false) { const mc = mix(mix('#7FB2DC', '#D9A47A', kT * 0.6), '#9A4A4E', kS); s += `<path d="M -2600 ${hz - 40} L 700 ${hz - 40} L 1300 ${hz + 30} L -2600 ${hz + 30} Z" fill="${mc}"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M ${f1(-1800 + i * 420 + ((t * 14) % 120))} ${hz - 22 + (i % 3) * 14} q 30 -6 60 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.45" stroke-linecap="round"/>`).join(''); }
    s += hills(hz - 10, 50, 0.0024, 17, mix(mix('#B8A88A', '#C49A72', kT), '#6A3A3A', kS), 0, -2600, 5000);
    s += hills(hz + 30, 34, 0.0036, 19, mix(mix('#A8946E', '#B48A62', kT), '#5A3030', kS), 0, -2600, 5000);
    // o platô do monte
    const ch = o.chao || mix(mix('#C8AE80', '#D4A874', kT), '#8A5444', kS), chDk = shade(ch, 0.88);
    s += rect(-2600, hz + 50, 8200, 1400, ch) + `<path d="M -2600 ${hz + 50} L 5600 ${hz + 50}" stroke="${shade(ch, 0.8)}" stroke-width="5"/>`;
    const r = rng(o.seed || 91);
    for (let i = 0; i < 46; i++) { const x = -2400 + r() * 7600, y = hz + 70 + Math.pow(r(), 1.4) * 520, k = 0.4 + (y - hz) / 520; s += r() < 0.55 ? `<path d="M ${f1(x)} ${f1(y)} q ${f1(4 * k)} ${f1(-24 * k)} ${f1(-6 * k)} ${f1(-40 * k)} M ${f1(x + 9 * k)} ${f1(y)} q ${f1(2 * k)} ${f1(-20 * k)} ${f1(14 * k)} ${f1(-32 * k)}" stroke="${mix('#7A7A4A', '#4A2A22', kS)}" stroke-width="${f1(3.5 * k)}" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(26 * k)}" ry="${f1(12 * k)}" fill="${chDk}" ${stk(3 * k)}/>`; }
    return s;
  }
  // o povo de Israel olhando de longe (pequeno, no horizonte)
  const povoLonge = (t, x0, x1, y, seed, n = 14, sil = null) => fileiraP(t, { x0, x1, y, s: 0.24, n, seed, c: POVO, sil, olhar: () => 0, bob: (i, tt, ph) => Math.sin(tt * 1.5 + ph) * 1 });

  // ================================================================ tempos dos planos
  const T = {
    sac: at(11), per: wt(11, 'the') - 0.06, rua: at(12), cav: at(13), oba: wt(13, 'by') - 0.1,
    ban: at(14), taca: wt(14, 'eating') - 0.1, sil: at(15), mor: wt(15, 'one') - 0.08, eli: at(16),
    car: at(18), lad: wt(18, 'were') - 0.1, com: at(19), cla: at(20), nin: wt(20, 'No') - 0.15,
    ora: at(21), ceu: wt(21, 'And') - 0.1, eng: wt(21, 'burned'), sac2: wt(21, 'the#3') - 0.13, ped: wt(21, 'even') - 0.1,
    est: at(22), rio: wt(22, 'Baal') - 0.1, aca: at(23), enr: at(24), men: wt(24, 'to') - 0.05,
  };
  const FOGO = wt(21, 'fell');   // o fogo toca o altar

  // ================================================================ 11. "Jezabel começa a matar os profetas do Senhor."
  // (a) ela na sacada, à noite, iluminada por baixo pelas tochas, aponta a rua
  function scSacada(t) {
    const T0 = T.sac, tA = wt(11, 'starts') - 0.2, ergue = EZ.over(prog(t, tA, tA + 0.32));
    let s = ceu('noite', t, { luaX: 1560, luaY: 130, seed: 21 });
    s += muro(-500, 40, 2420, 1480, MURO_N, 211, 92);
    s += `<path d="${arcoW(880, 520, -40, 760)}" fill="#24121A" ${stk(9)}/>` + glow(880, 420, 380, 0.4) + cortina(620, 140, 130, 620, t, '#5A1F30') + cortina(1010, 140, 130, 620, t + 1.3, '#5A1F30', -1);
    s += lampPe(1250, 760, 0.9, t);
    const jz = fig({ x: 880, y: 940, s: 1.32, c: JEZ, t, crown: true, noShadow: true, bob: Math.sin(t * 2) * 2, lean: -2 * ergue, tilt: 5 * ergue - 2, hy: -6 * ergue,
      face: { liner: [1, 1], lid: lerp(0.3, 0.5, ergue), brow: [[lerp(0.2, 0.9, ergue), 0], [lerp(0.2, 0.9, ergue), 0]], curve: lerp(0.1, -0.2, ergue), smirk: 0.5 * (1 - ergue), look: [lerp(-0.2, 0.9, ergue), lerp(0.4, 0.75, ergue)], blink: piscar(t, 1.1) * (1 - ergue) },
      armR: { to: lerp2([100, -150], [252, -236], ergue), hand: ergue > 0.4 ? 'point' : 'mitt', l1: 106, l2: 102 }, armL: { to: [-118, -196], hand: 'open' } });
    // a balaustrada de pedra na altura da cintura
    let bal = `<rect x="360" y="676" width="1040" height="40" rx="10" fill="#6A5A62" ${stk(7)}/>`;
    for (let i = 0; i < 9; i++) bal += `<path d="M ${410 + i * 118} 716 q -16 40 0 70 q 16 30 0 70 L ${450 + i * 118} 856 q -16 -40 0 -70 q 16 -30 0 -70 Z" fill="#5A4A52" ${stk(5)}/>`;
    bal += `<rect x="340" y="856" width="1080" height="44" rx="8" fill="#6A5A62" ${stk(7)}/><rect x="340" y="900" width="1080" height="600" fill="#3E3238" ${stk(6)}/>`;
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca + bal + jz.bracoL + jz.bracoR;
    // a luz das tochas, que vem de baixo e treme
    const fl = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 5.7);
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#b2Baixo)" opacity="${r3(0.7 * fl)}"/>`;
    // soldados passando embaixo, em silhueta, com as tochas
    let sold = '';
    for (let i = 0; i < 4; i++) { const x = lerp(-300, 2300, prog(t, T0 + i * 0.28, T0 + 1.5 + i * 0.28)), bob = -Math.abs(Math.sin(t * 9 + i)) * 14; if (x < -250 || x > 2250) continue; sold += figP(x, 1240 + bob, 1.5, SOLDADO(i), t, { sil: '#120A10', bracos: 1 }) + `<line x1="${f1(x + 60)}" y1="${f1(1000 + bob)}" x2="${f1(x + 70)}" y2="${f1(760 + bob)}" stroke="#120A10" stroke-width="16" stroke-linecap="round"/>` + glow(x + 70, 700 + bob, 220, 0.6) + chamaTocha(x + 70, 760 + bob, t + i, 0.9); }
    s += blur(sold, 3);
    const z = lerp(1.0, 1.08, prog(t, T0, T.per)) + 0.03 * EZ.over(prog(t, tA, tA + 0.3));
    return O(V(s, 900, 470, z), { vig: 1.3 });
  }
  // (b) a perseguição na rua: os soldados com tochas atrás de dois profetas, em silhueta
  function scPerseguicao(t) {
    const T0 = T.per, u = t - T0, chao = 900;
    let s = ceuLargo('jzSkyNight') + ceu('noite', t, { lua: false, seed: 23 }).replace(/<rect[^>]*>/, '');
    s += casas(t, -900, 3200, chao, { noite: true, seed: 47 });
    s += calcada(chao, true);
    const px = 1060 + u * 560, sx = 420 + u * 640;
    // a luz das tochas na parede
    for (let i = 0; i < 3; i++) s += glow(sx - i * 250 + 60, chao - 330, 330, 0.5);
    let figs = '', chamas = '';
    [0, 1].forEach((i) => { figs += fig({ x: px + i * 270, y: chao + 8 + i * 4, s: 0.64, c: PROFETA(i), t, walk: t * 17 + i * 2, lean: 10, noShadow: true, face: { look: [-1, 0] }, armL: { to: [-150 - Math.sin(t * 17 + i * 2) * 40, -250] }, armR: { to: [150 - Math.sin(t * 17 + i * 2) * 40, -220] } }).tudo; });
    const cabo = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 60)}" x2="${f1(x)}" y2="${f1(y - 120)}" stroke="#000" stroke-width="16" stroke-linecap="round"/>`;
    [0, 1, 2].forEach((i) => {
      const so = { x: sx - i * 250, y: chao + 10 - i * 3, s: 0.68, c: SOLDADO(i), t, walk: t * 16 + i * 1.7, lean: 8, noShadow: true, face: { plume: Math.sin(t * 20 + i) * 8 },
        armR: { to: [118, -430], hand: 'fist', l1: 104, l2: 100, prop: cabo }, armL: { to: [-40, -230], hand: 'fist', prop: lanca(-14), propBack: true } };
      figs += fig(so).tudo;
      const [fx, fy] = ponto(so, 118, -430 - 120);
      chamas += glow(fx, fy - 40, 220, 0.55) + chamaTocha(fx, fy, t + i, 0.72);
    });
    s += SIL(figs) + chamas;
    s += riscos(t, { seed: 4, n: 8, y0: 300, y1: 880, sp: 1600, c: '#FFD9A0', op: 0.18 });
    return O(V(s, lerp(820, 1240, prog(t, T0, T.rua)), 520, 1.04 + 0.04 * prog(t, T0, T.rua)), { vig: 1.3 });
  }

  // ================================================================ 12. "A Bíblia não conta quantos morreram. Conta quantos escaparam."
  // A rua vazia de manhã, o cajado e o rolo no chão; a câmera desliza até a boca da caverna na encosta.
  function encosta(t, o = {}) {
    let s = `<path d="M 1350 ${o.chao} C 1900 ${o.chao - 40} 2200 600 2500 420 C 2800 260 3200 180 4200 160 L 4200 1600 L 1350 1600 Z" fill="#B89A72" ${stk(7)}/>`;
    s += `<path d="M 1900 860 C 2300 760 2600 600 3000 520 M 2200 980 C 2700 860 3200 700 3800 640" fill="none" stroke="#9A7E5A" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    const r = rng(13);
    for (let i = 0; i < 18; i++) { const x = 1700 + r() * 2300, y = 500 + r() * 600; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(22 + r() * 30)}" ry="${f1(12 + r() * 12)}" fill="#A88A64" ${stk(3.5)}/>`; }
    // a boca da caverna, com uma luz fraca lá dentro
    const fl = 0.7 + 0.3 * Math.sin(t * 11) * Math.sin(t * 4.3);
    s += `<path d="M 2610 600 C 2600 470 2660 400 2760 396 C 2860 400 2920 470 2910 600 Z" fill="#7A6248" ${stk(6)}/><path d="M 2640 600 C 2632 490 2680 430 2760 428 C 2840 430 2888 490 2880 600 Z" fill="#1A1210"/>`;
    s += glow(2760, 560, 120, 0.55 * fl) + `<ellipse cx="2760" cy="590" rx="60" ry="12" fill="#FFC870" opacity="${r3(0.35 * fl)}"/>`;
    s += palmeira(3150, 260, 0.6, t) + `<path d="M 2480 640 q 20 -60 60 -70 q -10 50 -40 80 Z" fill="#7E8A4A" ${stk(4)}/>`;
    return s;
  }
  function scRuaManha(t) {
    const T0 = T.rua, chao = 900, tv = wt(12, 'It') - 0.3, vai = E.inOut(prog(t, tv, tv + 1.4));
    let s = ceuLargo('jzSkyDay') + OP(0.6, ceuLargo('jzSkyGold')) + glow(400, 300, 500, 0.6, 'jzGlowW') + `<circle cx="400" cy="300" r="60" fill="#FFF6D6"/>`;
    s += hills(640, 60, 0.002, 31, '#D8BE98', 0, -1500, 4500);
    s += encosta(t, { chao });
    s += casas(t, -1300, 1250, chao, { seed: 47 });
    s += calcada(chao, false, -1500, 1500);
    // sombras compridas da manhã
    s += `<path d="M -1500 ${chao + 4} L 1400 ${chao + 4} L 1300 ${chao + 70} L -1500 ${chao + 70} Z" fill="#000" opacity="0.08"/>`;
    // o que ficou para trás: o cajado e o rolo
    s += `<ellipse cx="560" cy="${chao + 40}" rx="250" ry="14" fill="#000" opacity="0.15"/>` + cajadoChao(560, chao + 30, 0.85, -5) + `<ellipse cx="860" cy="${chao + 50}" rx="100" ry="14" fill="#000" opacity="0.15"/>` + pergaminho(860, chao + 30, 0.36, { aberto: 0.35, rot: 96 });
    // a luz da manhã entrando de lado pela rua
    s += `<path d="M -400 200 L 0 200 L 1200 ${chao + 200} L 500 ${chao + 200} Z" fill="url(#jzBeam)" opacity="0.35"/>`;
    s += ciscos(t, 200, 500, 1200, 400, 16, 8) + passaros(t, 2, 160, 12, '#5A4A3A');
    const sobe = E.inOut(prog(t, T0 + 0.3, tv));
    const wx = lerp(lerp(700, 720, sobe), 2740, vai), wy = lerp(lerp(850, 700, sobe), 560, vai), z = lerp(lerp(1.85, 1.35, sobe), lerp(1.12, 1.2, prog(t, tv + 1.4, T.cav)), vai);
    const borra = Math.sin(vai * PI);
    const k = V(s, wx, wy, z);
    return O(borra > 0.35 ? `<g filter="url(#jzBlurH)" opacity="1">${k}</g>` : k, { vig: 1 });
  }

  // ================================================================ 13. "Cem. Escondidos em cavernas pelo administrador do palácio, que levava comida e água pra eles."
  // (a) a montanha em corte: duas cavernas, cinquenta em cada (1 Kings 18:4), à luz das lamparinas
  const CAV = [
    { d: 'M 230 790 C 220 560 380 420 650 414 C 920 420 1060 560 1050 790 Z', x0: 300, x1: 990, y0: 660, y1: 800, lx: 650, ly: 790, seed: 31 },
    { d: 'M 1110 800 C 1100 600 1230 452 1470 446 C 1710 452 1830 600 1820 800 Z', x0: 1170, x1: 1770, y0: 676, y1: 810, lx: 1470, ly: 800, seed: 37 },
  ];
  function scCavernas(t) {
    const T0 = T.cav, tc = wt(13, 'hundred') - 0.05, abre = E.inOut(prog(t, tc, tc + 0.4));
    let s = ceuLargo('jzSkyNight') + ceu('noite', t, { lua: true, luaX: 1700, luaY: 110, seed: 33, yMax: 300 }).replace(/<rect[^>]*>/, '');
    // a montanha
    const monte = 'M -600 1500 L -600 300 C -200 240 200 150 600 170 C 1000 190 1300 230 1700 260 C 2000 280 2300 330 2600 380 L 2600 1500 Z';
    s += `<path d="${monte}" fill="#6E5A48" ${stk(8)}/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M -600 ${380 + i * 150} C 0 ${350 + i * 150} 1200 ${420 + i * 150} 2600 ${390 + i * 150}" fill="none" stroke="#5E4C3C" stroke-width="7" opacity="0.6"/>`;
    s += `<path d="M -600 300 C -200 240 200 150 600 170 C 1000 190 1300 230 1700 260 C 2000 280 2300 330 2600 380" fill="none" stroke="#5E7A3E" stroke-width="22" stroke-linecap="round"/>`;
    // as duas cavernas
    CAV.forEach((c, k) => {
      const id = 'b2cv' + k + (UID++), fl = 0.85 + 0.15 * Math.sin(t * 13 + k * 2) * Math.sin(t * 5.1 + k);
      s += `<clipPath id="${id}"><path d="${c.d}"/></clipPath><path d="${c.d}" fill="#24180F"/><g clip-path="url(#${id})">`;
      s += glow(c.lx, c.ly - 120, 520, 0.75 * fl);
      s += MD(t, { x0: c.x0, x1: c.x1, y0: c.y0, y1: c.y1, fileiras: 3, n: 17, s0: 0.34, s1: 0.5, c: PROFETA, seed: c.seed, bob: 0 });
      s += lamparina(c.lx, c.ly - 4, 0.55, t + k);
      s += `<rect x="0" y="0" width="2000" height="1100" fill="#1A0E08" opacity="0.18"/></g><path d="${c.d}" fill="none" ${stk(8)}/>`;
    });
    // antes do "Cem": a encosta por fora, só com as duas bocas escuras; no "Cem", um corte passa e mostra o lado de dentro
    if (abre < 1) {
      const xc = lerp(-700, 2700, abre), idw = 'b2cw' + (UID++);
      let fora = `<path d="${monte}" fill="#7E6850" ${stk(8)}/>`;
      for (let i = 0; i < 6; i++) fora += `<path d="M -600 ${400 + i * 150} C 0 ${370 + i * 150} 1200 ${440 + i * 150} 2600 ${410 + i * 150}" fill="none" stroke="#6A5642" stroke-width="7" opacity="0.6"/>`;
      CAV.forEach((c) => { fora += `<path d="${arcoW(c.lx, 190, c.ly - 190, c.ly)}" fill="#140C08" ${stk(6)}/>` + glow(c.lx, c.ly - 40, 90, 0.45) + `<path d="M ${c.lx - 130} ${c.ly + 6} q 130 -24 260 0" fill="none" stroke="#5E4C3C" stroke-width="10" stroke-linecap="round"/>`; });
      fora += `<path d="M -600 300 C -200 240 200 150 600 170 C 1000 190 1300 230 1700 260 C 2000 280 2300 330 2600 380" fill="none" stroke="#5E7A3E" stroke-width="22" stroke-linecap="round"/>`;
      s += `<clipPath id="${idw}"><rect x="${f1(xc)}" y="-800" width="4000" height="2600"/></clipPath><g clip-path="url(#${idw})">${fora}</g>`;
      if (abre > 0) s += `<rect x="${f1(xc - 6)}" y="-800" width="12" height="2600" fill="#FFF2C8" opacity="0.9"/>` + glow(xc, 560, 260, 0.6, 'jzGlowW');
    }
    const z = 1.0 + 0.04 * EZ.over(prog(t, tc, tc + 0.3)) + 0.05 * prog(t, tc, T.oba);
    return O(V(s, 1040, 560, z), { vig: 1.2 });
  }
  // (b) Obadias chega à boca da caverna com o cesto e o jarro, olhando para trás com medo
  function scObadias(t) {
    const T0 = T.oba, chao = 900, tPara = wt(13, 'palace') + 0.3, tCom = wt(13, 'food'), tAg = wt(13, 'water');
    let s = ceuLargo('jzSkyNight') + ceu('noite', t, { lua: true, luaX: 1720, luaY: 120, seed: 39, yMax: 420 }).replace(/<rect[^>]*>/, '');
    s += hills(640, 60, 0.003, 41, '#3A3446', 0, -600, 2600) + hills(760, 40, 0.004, 43, '#332E3C', 0, -600, 2600);
    s += rect(-600, chao, 3200, 700, '#2E2830') + `<line x1="-600" y1="${chao}" x2="2600" y2="${chao}" ${stk(6)}/>`;
    // a rocha com a boca da caverna, à esquerda
    s += `<path d="M -600 ${chao + 10} L -600 -200 L 520 -200 C 760 -120 900 200 930 520 C 950 700 920 820 900 ${chao + 10} Z" fill="#4E4250" ${stk(8)}/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M -600 ${f1(-60 + i * 200)} C -100 ${f1(-90 + i * 200)} 400 ${f1(-20 + i * 200)} 880 ${f1(40 + i * 180)}" fill="none" stroke="#3E3440" stroke-width="7" opacity="0.7"/>`;
    const boca = arcoW(470, 440, 330, chao + 4), idb = 'b2bc' + (UID++), fl = 0.85 + 0.15 * Math.sin(t * 12) * Math.sin(t * 4.7);
    s += `<clipPath id="${idb}"><path d="${boca}"/></clipPath><path d="${boca}" fill="#120A0C"/><g clip-path="url(#${idb})">` + glow(430, 820, 420, 0.5 * fl);
    // os profetas lá dentro, que saem da sombra para pegar
    const sai1 = E.inOut(prog(t, tCom - 0.6, tCom - 0.1)) * (1 - E.inOut(prog(t, tCom + 0.5, tCom + 0.9)));
    const sai2 = E.inOut(prog(t, tAg - 0.5, tAg)) * (1 - E.inOut(prog(t, tAg + 0.55, tAg + 0.95)));
    const p1o = { x: lerp(330, 570, sai1), y: chao + 6, s: 0.9, c: PROFETA(0), t, noShadow: true, lean: 6 * sai1, face: { look: [0.8, 0.1], wide: 0.3, brow: [[-0.4, 0.4], [-0.4, 0.4]], blink: piscar(t, 0.5), curve: 0.25 * (t > tCom ? 1 : 0) },
      armL: { to: [-60, -170] }, armR: { to: lerp2([90, -150], [236, -214], sai1), hand: 'open', front: true } };
    const p2o = { x: lerp(300, 580, sai2), y: chao + 2, s: 0.86, c: PROFETA(3), t, noShadow: true, lean: 6 * sai2, face: { look: [0.8, 0.1], wide: 0.3, blink: piscar(t, 1.7), curve: 0.25 * (t > tAg ? 1 : 0) },
      armL: { to: [-60, -170] }, armR: { to: lerp2([90, -150], [240, -206], sai2), hand: 'open', front: true } };
    s += figP(240, chao - 30, 0.62, PROFETA(5), t, { olhar: 0.8, bracos: 1 }) + figP(130, chao - 40, 0.56, PROFETA(6), t, { olhar: 0.7, bracos: 1 });
    const P1 = fig(p1o), P2 = fig(p2o), semBraco = (L) => L.tras + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL;
    // o braço que sai da caverna só fica por cima da borda quando ele estende a mão; antes, fica no escuro
    const dentro = (sai) => sai < 0.35;
    s += semBraco(P2) + (dentro(sai2) ? P2.bracoR : '') + semBraco(P1) + (dentro(sai1) ? P1.bracoR : '') + `<rect x="0" y="0" width="1000" height="1000" fill="#120A0C" opacity="${r3(0.55 - 0.3 * Math.max(sai1, sai2))}"/></g><path d="${boca}" fill="none" ${stk(8)}/>` + (dentro(sai2) ? '' : P2.bracoR) + (dentro(sai1) ? '' : P1.bracoR);
    // Obadias
    const anda = kf(t, [[T0, 1800], [tPara, 1010, E.out]]), andando = t < tPara - 0.08;
    const olhaTras = Math.sin(clamp(prog(t, wt(13, 'charge') - 0.1, wt(13, 'palace') + 0.15)) * PI), olha2 = E.inOut(prog(t, tAg + 0.6, tAg + 0.9));
    const entrega = E.inOut(prog(t, tCom - 0.5, tCom - 0.05)) * (1 - E.inOut(prog(t, tCom + 0.1, tCom + 0.4)));
    const jarFrente = E.inOut(prog(t, tCom + 0.15, tAg - 0.2)), entrega2 = E.inOut(prog(t, tAg - 0.2, tAg + 0.05)) * (1 - E.inOut(prog(t, tAg + 0.3, tAg + 0.6)));
    const S = 1.06, X = anda, bob = andando ? 0 : Math.sin(t * 2.2) * 2;
    const hL = lerp2(lerp2([-58, -176], [-182, -214], entrega), [-196, -226], entrega2), hR = lerp2(lerp2([58, -176], [-10, -214], jarFrente), [-104, -228], entrega2);
    const obo = { x: X, y: chao + 4, s: S, c: OBADIAS, t, noShadow: true, walk: andando ? t * 10 : null, lean: andando ? -5 : -3 * Math.max(entrega, entrega2), bob, tilt: -6 * olhaTras + 5 * olha2, hx: 10 * olhaTras + 8 * olha2,
      face: { look: [lerp(lerp(-0.85, 0.95, olhaTras), 0.95, olha2), lerp(0.1, -0.1, olhaTras)], wide: 0.35 + 0.3 * Math.max(olhaTras, olha2), brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.3, sweat: true, blink: piscar(t, 2.6) },
      armL: { to: hL, hand: 'mitt', front: true }, armR: { to: hR, hand: 'mitt', front: true } };
    const ob = fig(obo);
    // o cesto: nas mãos dele até a hora da comida; depois, com o profeta
    const cb = ponto(obo, (hL[0] + (entrega > 0.5 ? hL[0] : hR[0])) / 2, hL[1]), cp = ponto(p1o, 236, -214);
    const pegou = E.inOut(prog(t, tCom - 0.05, tCom + 0.15)), cx = lerp2([cb[0], cb[1] + 34], [cp[0] + 20, cp[1] + 34], pegou);
    // o jarro: nas costas, depois na frente, depois com o outro profeta
    const jc = ponto(obo, 96, -300), jf = ponto(obo, (hR[0] + hL[0] * entrega2) / (1 + entrega2), hR[1]), jp = ponto(p2o, 240, -206);
    const pegou2 = E.inOut(prog(t, tAg + 0.05, tAg + 0.25)), jarro = lerp2(lerp2(jc, [jf[0], jf[1] + 50], jarFrente), [jp[0] + 20, jp[1] + 50], pegou2), jRot = lerp(22, 0, jarFrente);
    const nasCostas = jarFrente < 0.35;
    const vaiC = t > tCom ? clamp(sai1 * 2.5) : 1, vaiJ = t > tAg ? clamp(sai2 * 2.5) : 1;
    s += glow(560, chao - 40, 380, 0.35 * fl);
    s += (nasCostas ? jarroSvg(jarro[0], jarro[1], 1.05, jRot) : '') + ob.tras + ob.pes + ob.corpo + ob.ombros + ob.cabeca + OP(vaiC, cesto(cx[0], cx[1], 0.95)) + (nasCostas ? '' : OP(vaiJ, jarroSvg(jarro[0], jarro[1], 0.9, jRot))) + ob.bracoL + ob.bracoR;
    s += `<ellipse cx="${f1(X)}" cy="${chao + 8}" rx="120" ry="16" fill="#000" opacity="0.25"/>`;
    // o luar de lado
    s += `<rect x="-600" y="-500" width="3200" height="2000" fill="#22264A" opacity="0.18"/>`;
    return O(V(s, lerp(1120, 900, prog(t, T0, T.ban)), 520, lerp(1.0, 1.06, prog(t, T0, T.ban))), { vig: 1.2 });
  }

  // ================================================================ 14 e 15. o banquete dos profetas de Baal (1 Kings 18:19)
  // Mundo largo: três mesas compridas, Jezabel na cabeceira (x 2960), a porta grande à direita (x 3460).
  const MESA = [{ y: 600, s: 0.36, x0: -800, x1: 3200, n: 30, seed: 61 }, { y: 690, s: 0.55, x0: -800, x1: 2900, n: 24, seed: 67 }, { y: 860, s: 0.86, x0: -800, x1: 2640, n: 17, seed: 71 }];
  function comida(x0, x1, y, k, seed) {
    const r = rng(seed);
    let s = '';
    for (let x = x0 + 40; x < x1 - 40; x += (90 + r() * 60) * k) {
      const q = r();
      if (q < 0.3) s += paoSvg(x, y - 10 * k, 0.7 * k);
      else if (q < 0.55) s += tacaSvg(x, y, 0.6 * k);
      else if (q < 0.75) s += G(x, y - 16 * k, k, [[0, 0], [-10, -10], [10, -10], [-5, -20], [5, -20], [0, 10]].map(([a, b]) => `<circle cx="${a}" cy="${-b}" r="9" fill="#6B4A7A" ${stk(2.5)}/>`).join(''));
      else s += G(x, y, k, `<ellipse cx="0" cy="-12" rx="46" ry="14" fill="url(#jzBronze)" ${stk(4)}/><circle cx="-16" cy="-24" r="14" fill="#E8902A" ${stk(3)}/><circle cx="10" cy="-26" r="13" fill="#BB515E" ${stk(3)}/><circle cx="-2" cy="-36" r="12" fill="#D9B24A" ${stk(3)}/>`);
    }
    return s;
  }
  // o: risos (0 a 1), olhaPorta (0 a 1), porta (0 a 1, aberta), brinde (0 a 1), jz (opções do boneco dela)
  function banquete(t, o = {}) {
    const risos = o.risos ?? 1, porta = o.porta || 0, vento = porta;
    let s = rect(-1400, -600, 5600, 2200, '#5A2830');
    for (let r = 0; r < 6; r++) for (let c = 0; c < 30; c++) { const x = c * 170 - (r % 2) * 85 - 1300, y = 120 + r * 100; s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="#6A3238" opacity="0.7"/>`; }
    s += rect(-1400, -600, 5600, 660, '#43202A') + rect(-1400, 40, 5600, 24, 'url(#jzGold)', stk(4));
    // a porta grande à direita: duas folhas de madeira que o vento escancara; lá fora, o fim de tarde
    const PX = 3460, pw = 300, pTopo = 150, pBase = 700;
    s += `<path d="${arcoW(PX, pw + 60, pTopo - 30, pBase)}" fill="#C9A77E" ${stk(7)}/><path d="${arcoW(PX, pw, pTopo, pBase)}" fill="url(#jzSkyRed)" ${stk(7)}/>`;
    const idp = 'b2pt' + (UID++);
    s += `<clipPath id="${idp}"><path d="${arcoW(PX, pw, pTopo, pBase)}"/></clipPath><g clip-path="url(#${idp})"><circle cx="${PX + 30}" cy="560" r="44" fill="#FFE2A0"/><path d="M ${PX - 200} ${pBase} L ${PX - 200} 620 Q ${PX - 60} 590 ${PX + 40} 625 Q ${PX + 120} 600 ${PX + 200} 615 L ${PX + 200} ${pBase} Z" fill="#5F2E29"/></g>`;
    const folha = (sd) => { const k = 1 - 0.92 * EZ.over(clamp(porta)); const w = (pw / 2) * k, x0 = PX + sd * (pw / 2), x1 = x0 - sd * w; return `<path d="M ${f1(x0)} ${pBase} L ${f1(x0)} ${pTopo + pw / 2} ${sd < 0 ? `A ${pw / 2} ${pw / 2} 0 0 1 ${f1(x1)} ${pTopo}` : `A ${pw / 2} ${pw / 2} 0 0 0 ${f1(x1)} ${pTopo}`} L ${f1(x1)} ${pBase} Z" fill="#6B4A33" ${stk(6)}/>` + [0.3, 0.6].map((u) => `<line x1="${f1(lerp(x0, x1, u))}" y1="${pTopo + 60}" x2="${f1(lerp(x0, x1, u))}" y2="${pBase}" stroke="#4A3222" stroke-width="5"/>`).join(''); };
    s += folha(-1) + folha(1);
    if (porta > 0.05) s += `<path d="M ${PX - pw / 2} ${pTopo + 80} L ${PX + pw / 2} ${pTopo + 80} L ${PX + 200} 1500 L ${PX - 1400} 1500 Z" fill="url(#jzBeam)" opacity="${r3(0.6 * clamp(porta))}"/>`;
    // colunas com os braseiros
    for (let x = -1200; x < 3300; x += 620) {
      s += `<rect x="${x - 50}" y="60" width="100" height="660" fill="#C9A77E" ${stk(7)}/><rect x="${x + 12}" y="63" width="35" height="654" fill="#000" opacity="0.14"/><rect x="${x - 68}" y="56" width="136" height="40" rx="10" fill="#B9894A" ${stk(6)}/>`;
      const bx = x + 310, by = 520, fl = 1 + Math.sin(t * 15 + x) * 0.08;
      if (Math.abs(bx - PX) < 300) continue;
      s += glow(bx, by - 60, 230 * fl, 0.7) + `<path d="M ${bx - 50} ${by} L ${bx + 50} ${by} L ${bx + 30} ${by + 40} L ${bx - 30} ${by + 40} Z" fill="url(#jzBronze)" ${stk(5)}/><rect x="${bx - 8}" y="${by + 40}" width="16" height="150" fill="url(#jzBronze)" ${stk(4)}/>` + G(bx, by, 0.5, lingua(0, 0, 50, 130 * fl, Math.sin(t * 9 + x) * 14 + vento * 60, '#FF9A3C') + lingua(0, 0, 28, 80 * fl, Math.sin(t * 11 + x) * 8 + vento * 40, '#FFF0B3'));
    }
    s += rect(-1400, 720, 5600, 900, 'url(#jzPiso)') + `<line x1="-1400" y1="720" x2="4200" y2="720" ${stk(7)}/>`;
    // as três mesas, de trás para a frente
    MESA.forEach((m, k) => {
      const topo = m.y - 100 * m.s * 0.95, fundo = k < 2;
      s += fileiraP(t, { x0: m.x0 + 60, x1: m.x1 - 60, y: m.y, s: m.s, n: m.n, seed: m.seed, c: BAALITA,
        boca: (i, tt, ph) => risos * (0.25 + 0.75 * Math.abs(Math.sin(tt * 6.5 + ph * 3))) * (0.6 + 0.4 * Math.sin(ph * 5)),
        bob: (i, tt, ph) => -risos * Math.abs(Math.sin(tt * 6 + ph)) * 7 * m.s,
        bracos: (i, tt, ph) => Math.max(clamp((Math.sin(tt * 1.2 + ph * 2.3) - 0.55) * 2.4) * 0.6 * risos, (o.brinde || 0) * 0.85),
        olhar: (i, tt, ph) => lerp(Math.sin(ph * 7) * 0.9, 1, o.olhaPorta || 0) });
      if (fundo) s += `<rect x="${m.x0}" y="${f1(m.y - 260 * m.s)}" width="${m.x1 - m.x0}" height="${f1(260 * m.s)}" fill="#2A1218" opacity="${k === 0 ? 0.45 : 0.25}"/>`;
      const h = 54 * m.s, alt = 150 * m.s;
      s += `<rect x="${m.x0}" y="${f1(topo)}" width="${m.x1 - m.x0}" height="${f1(h)}" fill="#EDE4D2" ${stk(6 * m.s)}/><rect x="${m.x0}" y="${f1(topo + h)}" width="${m.x1 - m.x0}" height="${f1(alt)}" fill="#8E2F45" ${stk(6 * m.s)}/><path d="M ${m.x0} ${f1(topo + h + 12 * m.s)} L ${m.x1} ${f1(topo + h + 12 * m.s)}" stroke="#E4B750" stroke-width="${f1(10 * m.s)}"/>`;
      s += comida(m.x0, m.x1, topo + 4, m.s * 1.1, m.seed + 3);
      if (fundo) s += `<rect x="${m.x0}" y="${f1(topo)}" width="${m.x1 - m.x0}" height="${f1(h + alt)}" fill="#2A1218" opacity="${k === 0 ? 0.4 : 0.22}"/>`;
    });
    // Jezabel de pé na cabeceira da mesa da frente
    const J = o.jz || {};
    const jz = fig({ x: 2960, y: 925, s: 0.98, c: JEZ, t, crown: true, noShadow: true, bob: Math.sin(t * 2) * 2, ...J });
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca + (J.armR && J.armR.back ? jz.bracoR : '');
    s += `<rect x="2660" y="${f1(860 - 82)}" width="560" height="46" fill="#EDE4D2" ${stk(6)}/><rect x="2660" y="${f1(860 - 36)}" width="560" height="160" fill="#8E2F45" ${stk(6)}/><path d="M 2660 835 L 3220 835" stroke="#E4B750" stroke-width="9"/>` + comida(2700, 2900, 860 - 78, 0.95, 99);
    s += jz.bracoL + (J.armR && J.armR.back ? '' : jz.bracoR);
    return s;
  }
  const tacaNaMao = (x, y) => tacaSvg(x, y + 26, 0.62);
  // (a) a mesa comprida: a câmera passa por eles até a cabeceira
  function scBanquete(t) {
    const T0 = T.ban, u = E.inOut(prog(t, T0 + 0.1, T.taca + 0.1));
    const s = banquete(t, { jz: { face: { liner: [1, 1], lid: 0.4, smirk: 0.8, curve: 0.35, look: [-0.9, 0.2], blink: piscar(t, 0.6) }, armR: { to: [130, -230], hand: 'fist', prop: tacaNaMao }, armL: { to: [-100, -150] } } });
    return O(V(s, lerp(560, 2330, u), 590, 1.22 + 0.04 * u), { vig: 1.15 });
  }
  // (b) ela ergue a taça para eles
  function scTaca(t) {
    const T0 = T.taca, tR = wt(14, 'queens') - 0.25, ergue = EZ.over(prog(t, tR, tR + 0.32));
    const s = banquete(t, { brinde: E.out(prog(t, tR + 0.05, tR + 0.4)), jz: { hy: -4 * ergue, tilt: -4 * ergue,
      face: { liner: [1, 1], lid: lerp(0.45, 0.3, ergue), smirk: 1, curve: lerp(0.35, 0.6, ergue), look: [lerp(-0.9, -0.6, ergue), lerp(0.25, -0.1, ergue)], blink: piscar(t, 0.6), brow: [[0.15, 0.2], [-0.3, 0.5 * ergue]], glint: Math.sin(prog(t, tR + 0.1, tR + 0.6) * PI) },
      armR: { to: lerp2([130, -230], [196, -540], ergue), hand: 'fist', prop: tacaNaMao, l1: 106, l2: 102 }, armL: { to: [-100, -150] } } });
    return O(V(s, lerp(2830, 2850, prog(t, T0, T.sil)), lerp(560, 540, ergue), lerp(1.75, 1.85, prog(t, T0, T.sil))), { vig: 1.15 });
  }
  // (c) "Até o dia em que um homem": o vento escancara a porta, os risos param, todos olham
  function scSilencio(t) {
    const T0 = T.sil, tp = wt(15, 'Until') + 0.02, porta = clamp(prog(t, tp, tp + 0.22)), olha = EZ.snap(prog(t, tp + 0.06, tp + 0.2));
    const s = banquete(t, { risos: 1 - E.out(prog(t, tp, tp + 0.18)), olhaPorta: olha, porta, brinde: 1 - olha, jz: { hy: -4 * (1 - olha), tilt: lerp(-4, 3, olha), hx: 6 * olha,
      face: { liner: [1, 1], lid: lerp(0.3, 0, olha), smirk: 1 - olha, curve: lerp(0.6, -0.15, olha), wide: 0.35 * olha, look: [lerp(-0.6, 1, olha), lerp(-0.1, 0.05, olha)], blink: 0, brow: [[lerp(0.15, 0.8, olha), lerp(0.2, 0.1, olha)], [lerp(-0.3, 0.8, olha), lerp(0.5, 0.1, olha)]], ear: Math.sin(t * 20) * 10 * olha * (1 - prog(t, tp, tp + 0.8)) },
      armR: { to: lerp2([196, -540], [170, -420], olha), hand: 'fist', prop: tacaNaMao, l1: 106, l2: 102 }, armL: { to: [-100, -150] } } });
    const [sx, sy] = tremor(t, tp, 8, 0.3);
    return O(V(s, lerp(2900, 3020, E.out(prog(t, tp, tp + 0.6))), 520, lerp(1.32, 1.36, prog(t, T0, T.mor)), [sx, sy]), { vig: 1.15 });
  }

  // ================================================================ 15 e 16. o homem no alto do morro; "O nome dele era Elias."
  function poente(t, o = {}) {
    let s = ceu('sangue', t, { solX: o.solX ?? 1000, solY: o.solY ?? 600 });
    s += passaros(t, 3, 220, 17, '#2A1418');
    s += hills(760, 50, 0.003, 27, '#7A3B33', t * 2) + hills(860, 40, 0.0045, 29, '#5F2E29', t * 4);
    return s;
  }
  function scMorro(t) {
    const T0 = T.mor;
    let s = poente(t, { solX: 1020, solY: 560 });
    // o morro em silhueta e o capim que o vento deita
    s += `<path d="M -600 1500 L -600 900 C -100 860 500 640 960 620 C 1400 640 2000 820 2600 880 L 2600 1500 Z" fill="#2A1418"/>`;
    for (let i = 0; i < 26; i++) { const x = 500 + i * 36, y = 640 + Math.pow((x - 960) / 460, 2) * 60, w = -(Math.sin(t * 3 + i) * 6 + 14); s += `<path d="M ${x} ${f1(y)} q ${f1(w * 0.4)} -20 ${f1(w)} -36" fill="none" stroke="#2A1418" stroke-width="5" stroke-linecap="round"/>`; }
    const el = fig({ x: 960, y: 628, s: 0.58, c: { ...ELIAS, cloak: '#2A1418' }, t, noShadow: true, cloakWind: 0.85 + 0.15 * Math.sin(t * 3), bob: Math.sin(t * 2) * 1.5,
      armR: { to: [128, -200], hand: 'fist', prop: cajadoP(4), propBack: true }, armL: { to: [-104, -140] } });
    s += SIL(el.tudo);
    // poeira e folhas voando com o vento
    s += poeiraVento(t, 300, 900, 22, 5, '#F6C6A0', -900);
    const z = lerp(1.0, 1.1, prog(t, T0, T.eli));
    return O(V(s, 960, lerp(520, 480, prog(t, T0, T.eli)), z), { vig: 1.2 });
  }
  function scEliasRosto(t) {
    const T0 = T.eli, tv = wt(16, 'Elijah') - 0.22, vira = E.inOut(prog(t, tv, tv + 0.38));
    let s = blur(poente(t, { solX: 640, solY: 520 }) + `<path d="M -600 1500 L -600 980 C 0 940 900 900 1400 910 C 1800 920 2200 960 2600 990 L 2600 1500 Z" fill="#3A1C20"/>`, 7);
    s += glow(960, 420, 560, 0.55, 'jzGlow');
    const S = 2.05;
    const el = fig({ x: 960, y: 430 + 398 * S, s: S, c: ELIAS, t, noShadow: true, bob: Math.sin(t * 2) * 2, hx: lerp(22, 0, vira), tilt: lerp(-5, 1, vira) + Math.sin(t * 1.7) * 0.8,
      face: { look: [lerp(1, 0, vira), lerp(-0.05, 0.05, vira)], brow: [[lerp(0.3, 0.7, vira), 0], [lerp(0.3, 0.7, vira), 0]], lid: lerp(0.1, 0.25, vira), curve: -0.1, blink: t < tv ? piscar(t, 3.1) : kf(t, [[tv + 0.5, 0], [tv + 0.56, 1], [tv + 0.64, 1], [tv + 0.72, 0]]) },
      armL: { to: [-104, -140] }, armR: { to: [104, -140] } });
    s += el.tudo;
    s += poeiraVento(t, 150, 900, 16, 9, '#F6C6A0', -900);
    const z = lerp(1.0, 1.07, prog(t, T0, at(17))) + 0.025 * EZ.over(prog(t, tv + 0.2, tv + 0.5));
    return O(V(s, 960, 520, z), { vig: 1.25 });
  }

  // ================================================================ 18. "No monte Carmelo, eram quatrocentos e cinquenta profetas de Baal de um lado. E Elias do outro."
  // (a) o monte de longe, junto do mar
  // oliveira (primeiro plano): tronco torto e copa de folhas
  const oliveira = (x, y, s, t, seed) => { const r = rng(seed); let g = `<path d="M -16 0 C -10 -60 -34 -110 -8 -170 L 10 -170 C -6 -110 22 -60 18 0 Z" fill="#6B5238" ${stk(5)}/>`; for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2, rr = 50 + r() * 30, cx = Math.cos(a) * 90 + Math.sin(t * 1.2 + i) * 3, cy = -220 + Math.sin(a) * 50; g += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(rr)}" fill="${i % 2 ? '#7A8A56' : '#6A7A48'}" ${stk(5)}/>`; } g += `<circle cx="0" cy="-230" r="70" fill="#7A8A56"/>`; return G(x, y, s, g); };
  function scCarmeloLonge(t) {
    const T0 = T.car;
    let s = ceuLargo('jzSkyDay') + glow(1700, 150, 460, 0.55, 'jzGlowW') + `<circle cx="1700" cy="150" r="58" fill="#FFFBEA"/>` + cloud(((100 + t * 10) % 2600) - 500, 130, 1.2) + cloud(((900 + t * 7) % 2600) - 500, 220, 0.8);
    // o mar ao longe, à esquerda, e a costa clara à direita
    s += mar(t, 600, 'day') + hills(610, 30, 0.003, 57, '#C9D3D6', 0, 900, 2700);
    // o Carmelo: a serra sai do mar, sobe até o platô e desce para a direita
    const serra = 'M 60 1500 L 60 840 C 200 800 260 700 340 620 C 500 520 640 420 800 392 C 1000 360 1300 360 1460 384 C 1640 410 1800 500 2000 560 C 2200 610 2400 640 2700 650 L 2700 1500 Z';
    s += `<path d="${serra}" fill="#BCA47C" ${stk(6)}/>`;
    // o lado da sombra
    s += `<path d="M 1460 384 C 1640 410 1800 500 2000 560 C 2200 610 2400 640 2700 650 L 2700 1500 L 1500 1500 C 1560 1100 1500 700 1460 384 Z" fill="#000" opacity="0.08"/>`;
    // ressaltos de pedra e mato pela encosta
    const r = rng(9);
    for (let i = 0; i < 110; i++) { const x = 120 + r() * 2500, top = x < 800 ? lerp(760, 392, clamp((x - 60) / 740)) : x < 1460 ? 375 : lerp(384, 650, clamp((x - 1460) / 1240)), y = top + 30 + Math.pow(r(), 0.8) * 560; if (y > 1080) continue; const k = 0.6 + (y - 400) / 700; s += r() < 0.4 ? `<path d="M ${f1(x - 30 * k)} ${f1(y)} q ${f1(30 * k)} ${f1(-14 * k)} ${f1(60 * k)} 0" fill="none" stroke="#8E7656" stroke-width="${f1(6 * k)}" stroke-linecap="round"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1((10 + r() * 12) * k)}" fill="${r() < 0.5 ? '#7E8A4A' : '#6E7A44'}" ${stk(3.5 * k)}/>`; }
    // gente no alto: a mancha vermelha de um lado, um ponto sozinho do outro
    for (let i = 0; i < 90; i++) s += `<circle cx="${f1(880 + r() * 300)}" cy="${f1(370 - r() * 14)}" r="4.5" fill="${['#B4472C', '#C2502E', '#9E3B26'][i % 3]}"/>`;
    s += `<circle cx="1400" cy="374" r="5.5" fill="#4A3A2A"/>` + passaros(t, 3, 230, 4, '#5A4A3A');
    // primeiro plano: o morro escuro com as oliveiras
    s += hills(1000, 50, 0.003, 71, '#8A8A5A', 0, -700, 2700) + oliveira(140, 1060, 1.3, t, 3) + oliveira(1790, 1080, 1.5, t, 5) + oliveira(1560, 1100, 0.9, t, 7);
    return O(V(s, lerp(1000, 1120, E.inOut(prog(t, T0, T.lad))), lerp(560, 460, E.inOut(prog(t, T0, T.lad))), lerp(1.0, 1.2, E.inOut(prog(t, T0, T.lad)))), { vig: 1 });
  }
  // (b) no alto: a multidão vermelha, o altar deles e a estátua; a câmera atravessa até Elias, sozinho
  const ALTB = { x: 760, y: 780, s: 0.8 };
  function scLados(t) {
    const T0 = T.lad, tE = wt(18, 'Elijah') - 0.5, cruza = E.inOut(prog(t, tE, tE + 1.0));
    let s = carmelo(t, { sol: [1700, 150] });
    s += povoLonge(t, 1250, 1900, 640, 83, 16);
    s += altarBaal(ALTB.x, ALTB.y, ALTB.s, t);
    s += MD(t, { x0: -1400, x1: 560, y0: 650, y1: 1010, fileiras: 5, n: 22, s0: 0.34, s1: 0.98, c: BAALITA, seed: 19, olhar: 0.6, bracos: (i, tt) => 0.08 + 0.1 * Math.max(0, Math.sin(tt * 2 + i)), pula: 0 });
    s += MD(t, { x0: 620, x1: 1080, y0: 860, y1: 1020, fileiras: 2, n: 4, s0: 0.8, s1: 1.0, c: (i) => BAALITA(i + 40), seed: 29, olhar: 0.7, pula: 0 });
    // Elias, sozinho, do outro lado, com as pedras do altar do Senhor em ruínas ao lado (1 Kings 18:30)
    s += altarSenhor(2060, 860, 0.7, t, { ruina: true });
    const el = fig({ x: 2440, y: 900, s: 1.0, c: ELIAS, t, bob: Math.sin(t * 2) * 2, tilt: Math.sin(t * 1.3) * 1,
      face: { look: [-0.9, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, 0.8), curve: -0.1 }, armR: { to: [120, -210], hand: 'fist', prop: cajadoP(4), propBack: true }, armL: { to: [-104, -140] } });
    s += el.tudo + ciscos(t * 4, 1900, 300, 1200, 600, 10, 3, '#FFF4DA');
    const wx = lerp(lerp(-420, 380, E.inOut(prog(t, T0, tE + 0.1))), 2300, cruza), z = lerp(1.0, 1.08, cruza) + 0.02 * prog(t, T0, tE);
    const k = V(s, wx, 540, z), vel = Math.sin(cruza * PI);
    return O(vel > 0.4 ? `<g filter="url(#jzBlurH)">${k}</g>` : k, { vig: 1 });
  }

  // ================================================================ 19. "O combinado era simples: o deus que respondesse com fogo, esse era Deus."
  function scCombinado(t) {
    const T0 = T.com, tL = wt(19, 'God') - 0.12, tR = wt(19, 'answers') - 0.05, tF = wt(19, 'fire') - 0.18, tD = wt(19, 'He') - 0.05;
    let s = carmelo(t, { sol: [1500, 140] });
    s += povoLonge(t, 1300, 1850, 650, 85, 12);
    s += altarBaal(360, 860, 0.85, t);
    s += altarSenhor(1640, 900, 0.62, t, { ruina: true });
    const apr = E.inOut(prog(t, T0 + 0.25, T0 + 0.6)) * (1 - E.inOut(prog(t, tL - 0.15, tL + 0.1)));
    const pL = EZ.over(prog(t, tL, tL + 0.22)) * (1 - E.inOut(prog(t, tR - 0.05, tR + 0.2)));
    const pR = EZ.over(prog(t, tR, tR + 0.22)) * (1 - E.inOut(prog(t, tF - 0.05, tF + 0.15)));
    const pC = EZ.over(prog(t, tF, tF + 0.25));
    const aL = [lerp(lerp(lerp(-104, -176, apr), -262, pL), -110, pC), lerp(lerp(lerp(-140, -232, apr), -300, pL), -150, pC)];
    const aR = [lerp(lerp(lerp(104, 176, apr), 250, pR), 116, pC), lerp(lerp(lerp(-140, -232, apr), -250, pR), -572, pC)];
    const acena = t > tD ? Math.sin(prog(t, tD, tD + 0.5) * PI * 2) * 6 : 0;
    const el = fig({ x: 1110, y: 1010, s: 1.28, c: ELIAS, t, bob: Math.sin(t * 2.2) * 2, tilt: lerp(lerp(0, -4, pL), 4, pR) - 2 * pC, hy: acena * 0.8 + (t > tD ? -6 * Math.sin(prog(t, tD, tD + 0.3) * PI) : 0),
      face: { look: [lerp(lerp(lerp(-0.6, -0.3, apr), -1, pL), 1, pR) * (1 - pC), lerp(lerp(0.1, -0.1, pL), 0.25, pR) * (1 - pC) - 0.9 * pC], brow: [[0.5 + 0.3 * pC, 0.2 * pC], [0.5 + 0.3 * pC, 0.2 * pC]], blink: piscar(t, 1.4), curve: -0.05, open: 0 },
      armL: { to: aL, hand: pL > 0.3 ? 'point' : apr > 0.3 ? 'open' : 'mitt', l1: 104, l2: 100 }, armR: { to: [aR[0], aR[1] + acena], hand: pR > 0.3 || pC > 0.3 ? 'point' : apr > 0.3 ? 'open' : 'mitt', l1: 106, l2: 102 } });
    s += el.tudo;
    // as cabeças da multidão vermelha, de costas e fora de foco, na frente à esquerda
    s += blur(fileiraP(t, { x0: -200, x1: 640, y: 1260, s: 1.5, n: 4, seed: 17, c: BAALITA, olhar: () => 0.8 }), 7);
    const z = lerp(1.0, 1.06, prog(t, T0, T.cla)), wy = lerp(540, 430, E.inOut(prog(t, tF - 0.1, tF + 0.6)));
    return O(V(s, lerp(980, 1030, prog(t, T0, T.cla)), wy, z), { vig: 1 });
  }

  // ================================================================ 20. "Os profetas de Baal clamaram da manhã até a tarde. Ninguém respondeu."
  function scClamor(t) {
    const T0 = T.cla, u = prog(t, T0, T.nin), cansa = E.inOut(prog(t, T0 + 1.2, T.nin));
    const sol = [lerp(420, 1700, u), lerp(120, 60, Math.sin(u * PI)) + 260 * u * u];
    let s = carmelo(t, { tarde: E.inOut(u), sol, mar: false });
    // a sombra do altar gira com o sol
    s += `<path d="M 960 800 L ${f1(960 + lerp(600, -600, u))} ${f1(860)} L ${f1(960 + lerp(600, -600, u))} 900 L 960 830 Z" fill="#000" opacity="0.12"/>`;
    const pula = lerp(26, 4, cansa), br = lerp(1, 0.25, cansa);
    s += MD(t, { x0: -300, x1: 2200, y0: 640, y1: 720, fileiras: 2, n: 20, s0: 0.36, s1: 0.48, c: BAALITA, seed: 43, bracos: (i, tt) => br * (0.7 + 0.3 * Math.sin(tt * 7 + i)), pula, olhar: 0, boca: (i, tt) => br * Math.abs(Math.sin(tt * 8 + i)) });
    s += altarBaal(960, 800, 1.0, t);
    s += MD(t, { x0: -400, x1: 2300, y0: 900, y1: 1130, fileiras: 2, n: 12, s0: 0.85, s1: 1.15, c: (i) => BAALITA(i + 7), seed: 47, bracos: (i, tt) => br * (0.75 + 0.25 * Math.sin(tt * 6 + i * 1.3)), pula: pula * 1.2, olhar: 0, boca: (i, tt) => br * Math.abs(Math.sin(tt * 7 + i * 2)) });
    s += ciscos(t * 3, 0, 300, 1920, 700, 14, 6, '#FFF4DA');
    const [sx, sy] = [Math.sin(t * 23) * 4 * br, Math.abs(Math.sin(t * 12)) * 5 * br];
    return O(V(s, 960, 520, lerp(1.0, 1.07, u), [sx, sy]), { vig: 1 });
  }
  function scNinguem(t) {
    const T0 = T.nin, tc = T0 + 0.15;
    let s = carmelo(t, { tarde: 1, sol: [1720, 380], mar: false, nuvens: false });
    s += MD(t, { x0: -200, x1: 2200, y0: 660, y1: 720, fileiras: 2, n: 14, s0: 0.36, s1: 0.46, c: BAALITA, seed: 53, bracos: 0, pula: 0, olhar: 0 });
    s += altarBaal(1000, 930, 1.55, t);
    // dois deles, esgotados, sentados no chão junto ao altar
    const b1 = ajoelha({ x: 420, s: 1.0, c: BAALITA(2), t, tilt: -8, hy: 18, lean: -4, face: { lid: 0.65, curve: -0.5, mouth: 'o', open: 0.4 + 0.2 * Math.sin(t * 6), sweat: true, look: [0.3, 0.6], brow: [[-0.6, 0.3], [-0.6, 0.3]] }, armL: { to: [-118, -60] }, armR: { to: [118, -60] } }, 980);
    const b2 = ajoelha({ x: 1560, s: 0.9, c: BAALITA(5), t, tilt: 10, hy: 22, face: { blink: 1, curve: -0.4, sweat: true }, armL: { to: [-40, -330], hand: 'open', front: true }, armR: { to: [110, -80] } }, 1000);
    s += b1.tudo + b2.tudo;
    // o corvo cruza o céu
    const cx = lerp(-200, 2200, prog(t, tc, tc + 1.6));
    s += corvo(cx, 300 - Math.sin(prog(t, tc, tc + 1.6) * PI) * 80, 1.0, t * 13) + corvo(cx - 260, 360 - Math.sin(prog(t, tc, tc + 1.6) * PI) * 60, 0.75, t * 12 + 1);
    return O(V(s, 980, 520, lerp(1.0, 1.05, prog(t, T0, T.ora))), { vig: 1.1 });
  }

  // ================================================================ 21. "Elias orou. E o fogo do Senhor caiu e queimou tudo: o sacrifício, a lenha e até as pedras do altar."
  // (a) Elias de joelhos, braços erguidos, junto do altar refeito (as doze pedras e a valeta com água, 1 Kings 18:31-35)
  function scOracao(t) {
    const T0 = T.ora, tO = wt(21, 'prayed') - 0.35, ergue = EZ.over(prog(t, tO, tO + 0.4));
    let s = carmelo(t, { tarde: 1, sangue: 0.45, sol: [300, 420], mar: true });
    s += povoLonge(t, 1500, 2300, 660, 89, 12) + MD(t, { x0: -300, x1: 260, y0: 650, y1: 700, fileiras: 2, n: 8, s0: 0.3, s1: 0.4, c: BAALITA, seed: 59, olhar: 0.8, pula: 0 });
    s += altarSenhor(1330, 880, 0.95, t, { agua: 1 });
    const el = ajoelha({ x: 640, s: 1.28, c: ELIAS, t, bob: Math.sin(t * 1.6) * 1.5, tilt: lerp(0, -3, ergue), hy: -6 * ergue,
      face: { look: [lerp(0.6, 0.1, ergue), lerp(0, -0.9, ergue)], blink: ergue > 0.5 ? 1 : piscar(t, 2), brow: [[-0.2 * ergue, 0.4 * ergue], [-0.2 * ergue, 0.4 * ergue]], curve: 0 },
      armL: { to: lerp2([-90, -170], [-200, -560], ergue), hand: ergue > 0.4 ? 'open' : 'mitt', l1: 104, l2: 100 }, armR: { to: lerp2([90, -170], [200, -560], ergue), hand: ergue > 0.4 ? 'open' : 'mitt', l1: 104, l2: 100 } }, 920);
    s += el.tudo;
    // o vento para; a luz baixa
    const z = lerp(1.0, 1.08, prog(t, T0, T.ceu));
    return O(V(s, lerp(900, 860, prog(t, T0, T.ceu)), 500, z), { vig: 1.15 });
  }
  // (b) o céu se abre e a coluna de fogo desce; o impacto
  function scCeu(t) {
    const T0 = T.ceu, ab = E.out(prog(t, T0 + 0.05, T0 + 0.7)), desce = Math.pow(prog(t, T0 + 0.45, FOGO), 1.7), bateu = t >= FOGO, d = t - FOGO;
    const AX = 960, AY = 960, AS = 0.5;
    let s = carmelo(t, { tarde: 1, sangue: 0.6, sol: [180, 860], hz: 900, mar: true, nuvens: false });
    // o céu escurece antes e abre
    s += `<rect x="-1000" y="-800" width="3920" height="2000" fill="#1E1028" opacity="${r3(0.66 * (1 - ab * 0.2))}"/>`;
    s += glow(AX, -120, 240 + 760 * ab, 0.85 * ab, 'jzGlowW') + glow(AX, -60, 200 + 500 * ab, 0.6 * ab, 'b2Fogo') + raios(t, AX, -120, { c: '#FFE6B0', op: 0.4 * ab, r0: 160 + 200 * ab, n: 18 });
    const r = rng(77);
    for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI + r() * 0.3, dd = 130 + 900 * ab + r() * 140, x = AX + Math.cos(a + ab * 0.6) * dd * 1.4, y = -120 + Math.sin(a + ab * 0.6) * dd * 0.45, sc = 1.9 + r() * 1.6;
      // a borda virada para a luz fica dourada
      s += cloud(x - 56 * sc - Math.cos(a) * 16 * sc * ab, y - Math.sin(a) * 9 * sc * ab, sc, mix('#5A4466', '#FFD890', 0.8 * ab), mix('#3E2E4A', '#FFB060', 0.8 * ab)) + cloud(x - 56 * sc, y, sc, mix('#5A4466', '#6E4A6A', ab), mix('#3E2E4A', '#4A2E46', ab)); }
    // o povo nos dois lados, no horizonte
    const recua = bateu ? E.out(prog(t, FOGO, FOGO + 0.3)) : 0;
    s += fileiraP(t, { x0: -300, x1: 640, y: 930, s: 0.34, n: 14, seed: 91, c: BAALITA, bracos: () => recua, olhar: () => 0.9 }) + fileiraP(t, { x0: 1280, x1: 2240, y: 930, s: 0.34, n: 14, seed: 93, c: POVO, bracos: () => recua * 0.8, olhar: () => -0.9 });
    s += altarSenhor(AX, AY, AS, t, { agua: 1, brasa: bateu ? 0.2 * clamp(d * 2) : 0, lenha: bateu ? clamp(d * 0.3) : 0, boi: bateu ? clamp(d * 0.4) : 0 });
    s += ajoelha({ x: 700, s: 0.42, c: ELIAS, t, face: { look: [0.3, -1], blink: 1 }, armL: { to: [-200, -560], hand: 'open' }, armR: { to: [200, -560], hand: 'open' } }, 980).tudo;
    // a coluna
    const yb = bateu ? AY - 200 * AS : lerp(-300, AY - 200 * AS, desce);
    s += colunaFogo(AX, -600, yb, bateu ? lerp(240, 300, clamp(d * 2)) : 200, t, t > T0 + 0.5 ? 1 : 0);
    if (!bateu && desce > 0) s += glow(AX, yb, 300, 0.9, 'b2Fogo');
    if (bateu) {
      // a onda de choque e a poeira
      const q = E.out(prog(t, FOGO, FOGO + 0.7));
      s += `<ellipse cx="${AX}" cy="${AY + 10}" rx="${f1(80 + 1500 * q)}" ry="${f1(14 + 110 * q)}" fill="none" stroke="#FFF2C8" stroke-width="${f1(26 * (1 - q) + 2)}" opacity="${r3(0.85 * (1 - q))}"/>`;
      for (let i = 0; i < 12; i++) { const sd = i % 2 ? 1 : -1, k = (i >> 1) / 6; s += puff(AX + sd * (60 + q * (300 + 700 * k)), AY - 10 - q * (40 + 90 * k), 40 + q * 140 * (0.6 + k), 0.55 * (1 - prog(t, FOGO, FOGO + 1.0)), t, i, '#C8946A'); }
      s += fogueira(AX, AY - 200 * AS, 420, 380 * clamp(d * 4), t, 7, { n: 7 });
      s += centelhas(AX, AY - 120, t, 30, 5, 500, 700);
    }
    const [sx, sy] = tremor(t, FOGO, 36, 0.8);
    const wy = lerp(380, 470, E.inOut(prog(t, T0 + 0.3, FOGO)));
    return O(V(s, AX, wy, lerp(1.0, 1.05, prog(t, T0, T.eng)) + (bateu ? 0.04 * EZ.over(prog(t, FOGO, FOGO + 0.25)) : 0), [sx, sy]) + clarao(t, FOGO, 0.3, 0.95), { vig: 1.1 });
  }
  // (c) mais perto: o altar engolido pelo fogo; Elias em silhueta na frente; o povo recua
  function scEngole(t) {
    const T0 = T.eng, d = t - FOGO, AX = 1120, AY = 930, AS = 1.15;
    let s = carmelo(t, { tarde: 1, sangue: 0.7, sol: [-200, 800], mar: false, nuvens: false });
    s += escuro(0.25, '#2A1020');
    const col = 1 - prog(t, T0, T.sac2 + 0.6);
    s += fogueira(AX, AY - 210 * AS, 760, 640, t, 11, { n: 9, halo: 1.45 });
    s += altarSenhor(AX, AY, AS, t, { agua: lerp(1, 0.6, prog(t, T0, T.sac2)), brasa: 0.25 + 0.15 * prog(t, T0, T.sac2), lenha: 0.25, boi: 0.3 });
    s += fogueira(AX, AY - 200 * AS, 640, 420, t + 0.4, 13, { n: 7, op: 0.85, semHalo: true });
    s += colunaFogo(AX, -700, AY - 260 * AS, 330, t, col);
    s += fumaca(AX, AY - 600, t, 10, 3, 600, 0.35) + centelhas(AX, AY - 200, t, 40, 9, 800, 900);
    // o povo ao fundo, recuando de braços erguidos
    s += SIL(fileiraP(t, { x0: 1600, x1: 2300, y: 1000, s: 0.9, n: 5, seed: 97, c: POVO, bracos: () => 0.9 }));
    const el = ajoelha({ x: 430, s: 1.22, c: ELIAS, t, face: { look: [0.6, -0.6] }, armL: { to: [-200, -560], hand: 'open' }, armR: { to: [200, -560], hand: 'open' } }, 1040);
    s += SIL(el.tudo);
    const [sx, sy] = tremor(t, T0, 16, 0.6);
    return O(V(s, 1000, 520, lerp(1.0, 1.04, prog(t, T0, T.sac2)), [sx + Math.sin(t * 40) * 3, sy + Math.cos(t * 37) * 3]), { vig: 1.2 });
  }
  // (d) "o sacrifício, a lenha": o novilho e a lenha somem no fogo
  function scSacrificio(t) {
    const T0 = T.sac2, tS = wt(21, 'sacrifice'), tL = wt(21, 'wood');
    const boi = clamp(0.3 + 0.7 * prog(t, tS - 0.15, tS + 0.85)), len = clamp(0.25 + 0.75 * prog(t, tL - 0.35, tL + 0.5));
    let s = carmelo(t, { tarde: 1, sangue: 0.8, sol: [-400, 800], mar: false, nuvens: false }) + escuro(0.35, '#2A1020');
    const AX = 960, AY = 1240, AS = 1.9;
    s += fogueira(AX, AY - 210 * AS, 1100, 900, t, 17, { n: 9, halo: 1.3 });
    s += altarSenhor(AX, AY, AS, t, { agua: 0.5, brasa: 0.35 + 0.1 * prog(t, T0, T.ped), lenha: len, boi });
    s += fogueira(AX, AY - 210 * AS + 20, 980, lerp(250, 420, len), t + 0.7, 19, { n: 9, op: 0.85, semHalo: true });
    s += centelhas(AX, AY - 400, t, 46, 21, 1000, 1000) + fumaca(AX, 300, t, 8, 7, 900, 0.3);
    return O(V(s, 960, lerp(520, 560, prog(t, T0, T.ped)), lerp(1.0, 1.05, prog(t, T0, T.ped))), { vig: 1.25 });
  }
  // (e) "e até as pedras do altar.": as pedras em brasa, a água da valeta some, e o fogo ruge sozinho (0,9 s)
  function scPedras(t) {
    const T0 = T.ped, tP = wt(21, 'stones'), b = clamp(0.35 + 0.65 * prog(t, tP - 0.4, tP + 0.7)), der = E.inOut(prog(t, fim(21) - 0.1, fim(21) + 0.9));
    const recua = E.inOut(prog(t, fim(21) - 0.3, T.est - 0.1));
    let s = carmelo(t, { tarde: 1, sangue: 0.85, sol: [-400, 800], mar: true, nuvens: false }) + escuro(0.3, '#2A1020');
    const AX = 1120, AY = 900, AS = 1.1;
    s += povoLonge(t, 1700, 2500, 680, 95, 10, '#2A1418');
    s += fogueira(AX, AY - 210 * AS * (1 - 0.8 * der), lerp(760, 680, der), lerp(700, 640, der), t, 23, { n: 9, halo: 1.4 });
    s += altarSenhor(AX, AY, AS, t, { agua: 1 - prog(t, T0, tP + 0.6), brasa: b, derrete: der, lenha: 1, boi: 1 });
    // a água da valeta vira vapor
    const vap = Math.sin(prog(t, T0 - 0.2, tP + 1.0) * PI);
    for (let i = 0; i < 8; i++) { const ph = (t * 0.6 + i / 8) % 1, x = AX + (i % 2 ? 1 : -1) * (220 + (i * 37) % 160) * AS; s += puff(x, AY + 10 - ph * 260, 30 + ph * 70, 0.55 * vap * (1 - ph), t, i, '#F2ECE6'); }
    s += fogueira(AX, AY - 200 * AS * (1 - 0.8 * der), lerp(640, 600, der), lerp(300, 330, der), t + 0.3, 29, { n: 7, op: 0.8, semHalo: true });
    s += centelhas(AX, AY - 300, t, 36, 31, 800, 900);
    // Elias, de pé, contra o fogo
    s += SIL(fig({ x: 380, y: 950, s: 1.05, c: { ...ELIAS, cloak: '#000' }, t, noShadow: true, cloakWind: 0.25 + 0.1 * Math.sin(t * 3), armR: { to: [120, -210], hand: 'fist', prop: cajadoP(4), propBack: true }, armL: { to: [-104, -140] } }).tudo);
    const wx = lerp(AX, 960, recua), wy = lerp(AY - 120, 520, recua), z = lerp(lerp(1.65, 1.75, prog(t, T0, fim(21))), 1.0, recua);
    return O(V(s, wx, wy, z, [Math.sin(t * 31) * 2, Math.cos(t * 29) * 2]), { vig: 1.2 });
  }

  // ================================================================ 22. "Naquele dia, os profetas de Baal foram mortos." (sem violência: 1 Kings 18:40)
  // (a) o altar de Baal racha e desmorona: as pedras soltam, a lenha fria rola, a poeira sobe
  function scAltarCai(t) {
    const T0 = T.est, tR = T0 + 0.2, tT = wt(22, 'day') - 0.05, tC = tT + 0.42, dc = t - tC;
    const racha = E.out(prog(t, tR, tR + 0.3)), bal = t < tT ? Math.sin(prog(t, tR + 0.15, tT) * PI * 4) * 1.6 * prog(t, tR, tT) : 0;
    let s = carmelo(t, { tarde: 1, sangue: 1, sol: [1500, 640], mar: false, nuvens: false, hz: 660 });
    const AX = 960, AY = 900, AS = 1.18;
    // poeira atrás, quando as pedras batem no chão
    let po = '';
    if (dc > 0) for (let i = 0; i < 10; i++) { const sd = i % 2 ? 1 : -1, k = (i >> 1) / 5; po += puff(AX + sd * (80 + dc * (260 + 320 * k)), AY - 30 - dc * (70 + 60 * k) - (i % 3) * 20, 50 + dc * 150 + i * 6, 0.55 * (1 - prog(t, tC, tC + 1.3)), t, i, '#C89A80'); }
    s += po + altarBaalDesaba(AX, AY, AS, t, { racha, bal, tT, tC });
    // poeira rasteira na frente e pedrinhas que voam
    if (dc > 0) {
      for (let i = 0; i < 6; i++) s += puff(AX - 450 + i * 180, AY + 20 - dc * 25, 36 + dc * 70, 0.4 * (1 - prog(t, tC, tC + 1.0)), t, i + 11, '#C89A80');
      const rr = rng(8);
      for (let i = 0; i < 12; i++) { const vx = (rr() - 0.5) * 900, vy = -260 - rr() * 380, x = AX + vx * dc, y = AY - 60 + vy * dc + 1500 * dc * dc; if (y < AY + 24) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(6 + rr() * 8)}" fill="#946A4C" ${stk(3)}/>`; }
    }
    const [sx, sy] = tremor(t, tC, 26, 0.5);
    return O(V(s, 960, lerp(640, 660, E.inOut(prog(t, T0, T.rio))), lerp(1.24, 1.12, E.inOut(prog(t, tT, T.rio))), [sx, sy]), { vig: 1.2 });
  }
  // (b) o riacho de Quisom ao entardecer, os mantos vermelhos largados na margem, corvos ao longe
  function scRiacho(t) {
    const T0 = T.rio, u = prog(t, T0, T.aca);
    let s = ceuLargo('jzSkyRed') + glow(1500, 520, 520, 0.6) + `<circle cx="1500" cy="520" r="80" fill="#FFE2A0"/>`;
    s += hills(560, 70, 0.0025, 61, '#6A3434', 0, -800, 3000) + hills(640, 50, 0.004, 63, '#553030', 0, -800, 3000);
    s += rect(-800, 640, 3800, 1000, '#6A4A3A');
    // o riacho em perspectiva, de trás para a frente
    const rio = 'M 1100 640 C 1000 700 1060 760 900 820 C 700 900 300 960 -800 1040 L -800 1300 C 400 1150 1000 1000 1300 860 C 1450 790 1300 700 1260 640 Z';
    s += `<path d="${rio}" fill="url(#b2Rio)" ${stk(6)}/>`;
    for (let i = 0; i < 12; i++) { const ph = (t * 0.25 + i / 12) % 1, x = lerp(1180, -400, ph) + Math.sin(i * 3) * 60, y = lerp(660, 1160, ph); s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(30 + ph * 50)} -6 ${f1(60 + ph * 100)} 0" stroke="#FFD8B0" stroke-width="${f1(3 + ph * 4)}" fill="none" opacity="${r3(0.5 * Math.sin(ph * PI))}" stroke-linecap="round"/>`; }
    // pedras e capim nas margens
    const r = rng(65);
    for (let i = 0; i < 16; i++) { const x = -600 + r() * 2600, y = 700 + r() * 500; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(26 + r() * 40)}" ry="${f1(12 + r() * 16)}" fill="#5A4A44" ${stk(4)}/>`; }
    // os mantos largados na margem e um preso numa pedra dentro da água
    // manto largado no chão (visto de cima, achatado): o corpo, as mangas abertas, a gola, a faixa dourada e as dobras
    const manto = (x, y, s_, rot, cor) => { const dk = shade(cor, 0.72); return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s_)} ${r3(s_ * 0.42)})">` +
      `<ellipse cx="0" cy="40" rx="190" ry="40" fill="#000" opacity="0.2"/>` +
      `<path d="M -60 -150 L 60 -150 L 70 -120 L 190 -96 C 206 -60 200 -30 180 -20 L 90 -40 L 120 140 C 60 160 -60 160 -120 140 L -90 -40 L -180 -20 C -200 -30 -206 -60 -190 -96 L -70 -120 Z" fill="${cor}" ${stk(6)}/>` +
      `<path d="M -36 -150 Q 0 -110 36 -150" fill="${dk}" ${stk(5)}/><path d="M -100 10 L 100 10" stroke="#E4B750" stroke-width="16" stroke-linecap="round"/><path d="M -60 40 C -40 80 -50 110 -70 140 M 30 30 C 50 70 40 110 50 146 M -150 -70 C -120 -60 -100 -56 -86 -60 M 150 -70 C 120 -60 100 -56 86 -60" fill="none" stroke="${dk}" stroke-width="7" stroke-linecap="round"/></g>`; };
    s += manto(1540, 880, 0.95, -14, '#B4472C') + manto(1830, 990, 0.85, 10, '#9E3B26') + manto(1360, 1060, 1.1, -4, '#C2502E') + manto(300, 1000, 0.8, 16, '#A8442A');
    // um pano de cabeça com a faixa dourada, e outro manto preso numa pedra, mexendo na correnteza
    s += G(1700, 1080, 0.9, `<path d="M -70 0 C -80 -30 -30 -50 10 -44 C 50 -50 80 -20 72 6 C 40 20 -40 22 -70 0 Z" fill="#D2683A" ${stk(5)}/><path d="M -60 -12 C -20 -30 30 -30 64 -10" fill="none" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/>`, -8);
    s += `<ellipse cx="640" cy="975" rx="70" ry="24" fill="#5A4A44" ${stk(4)}/>` + manto(640, 968, 0.55, -24 + Math.sin(t * 2) * 6, '#B4472C');
    s += `<path d="M 1160 660 C 1080 740 1000 800 820 870 C 600 950 300 1000 -100 1060" fill="none" stroke="#FFB070" stroke-width="10" stroke-linecap="round" opacity="${r3(0.35 + 0.1 * Math.sin(t * 3))}" stroke-dasharray="60 40"/>`;
    // a árvore seca com os corvos, ao longe
    s += `<path d="M 1900 660 L 1900 420 M 1900 520 L 1840 450 M 1900 480 L 1960 410 M 1900 440 L 1870 380" stroke="#2A1418" stroke-width="12" stroke-linecap="round" fill="none"/>` + corvo(1846, 448, 0.4, 0.6) + corvo(1962, 404, 0.36, 0.8, true);
    s += corvo(lerp(2200, 1200, u), 300 + Math.sin(t * 2) * 10, 0.45, t * 11, true);
    return O(V(s, lerp(1000, 1160, E.inOut(u)), 600, lerp(1.08, 1.12, u)), { vig: 1.3 });
  }

  // ================================================================ 23. "Acabe contou tudo a Jezabel." (1 Kings 19:1)
  function scAcabe(t) {
    const T0 = T.aca, tC = wt(23, 'told') - 0.1, tT = wt(23, 'everything') - 0.05, tJ = wt(23, 'Jezebel') - 0.1;
    let s = salaoW(t, { noite: true });
    // Acabe: mãos lá no alto, que descem num gesto de fogo caindo, e abrem
    const ergue = EZ.over(prog(t, T0 + 0.1, T0 + 0.35)), desce = E.in(prog(t, tC, tC + 0.28)), abre = EZ.over(prog(t, tT, tT + 0.25));
    const mao = (sd) => [sd * lerp(lerp(lerp(108, 150, ergue), 70, desce), 230, abre) , lerp(lerp(lerp(-128, -560, ergue), -170, desce), -300, abre)];
    const pulo = Math.abs(Math.sin(prog(t, tC, tC + 0.4) * PI)) * 18;
    const fing = Math.sin(t * 30) * 8 * (desce > 0 && abre < 1 ? 1 : 0);
    const ac = fig({ x: 700, y: 980, s: 1.1, c: ACABE, t, bob: -pulo + Math.sin(t * 9) * 2, lean: 4 * desce - 2 * abre, tilt: Math.sin(t * 7) * 2,
      face: { look: [0.85, -0.1 + 0.3 * desce], wide: 0.8, brow: [[-0.7, 0.8], [-0.7, 0.8]], mouth: 'o', open: 0.5 + 0.3 * Math.abs(Math.sin(t * 9)), sweat: true, crownRot: -6 + Math.sin(t * 8) * 4 },
      armL: { to: [mao(-1)[0], mao(-1)[1] + fing], hand: 'open', l1: 104, l2: 100 }, armR: { to: [mao(1)[0], mao(1)[1] - fing], hand: 'open', l1: 104, l2: 100 } });
    const fecha = E.inOut(prog(t, tT - 0.1, tJ + 0.35));
    const jz = fig({ x: 1260, y: 980, s: 1.12, c: JEZ, t, crown: true, bob: Math.sin(t * 2) * 2, tilt: lerp(2, -4, fecha), lean: -1,
      face: { liner: [1, 1], look: [-0.85, 0], lid: lerp(0.15, 0.5, fecha), smirk: 0.4 * (1 - fecha), curve: lerp(0.2, -0.35, fecha), brow: [[lerp(0, 1.0, fecha), 0], [lerp(0, 1.0, fecha), 0]], blink: piscar(t, 1.9) * (1 - fecha), ear: 0 },
      armL: { to: [-30, -200], front: true }, armR: { to: [40, -214], front: true } });
    s += ac.tudo + jz.tudo;
    const z = lerp(1.0, 1.22, E.inOut(prog(t, tT - 0.2, T.enr))), wx = lerp(980, 1180, E.inOut(prog(t, tT - 0.2, T.enr)));
    return O(V(s, wx, lerp(500, 470, prog(t, T0, T.enr)), z), { vig: 1.2 });
  }

  // ================================================================ 24. "E ela mandou um mensageiro a Elias. Com um recado:" (1 Kings 19:2)
  // (a) ela enrola o pergaminho, devagar, de perto
  function scEnrola(t) {
    const T0 = T.enr, en = E.inOut(prog(t, T0 + 0.25, T.men - 0.25));
    // o salão atrás dela, escurecido (sem desfoque, que custa caro num quadro inteiro)
    let s = salaoW(t, { noite: true, trono: false }) + `<rect x="-600" y="-500" width="3120" height="2100" fill="#140A12" opacity="0.5"/>`;
    const S = 2.0, X = 960, Y = 380 + 398 * S, a = 1 - en, HY = -232, meia = ((120 + 200 * a) / 2 + 6) * 0.95 / S;
    const jz = fig({ x: X, y: Y, s: S, c: JEZ, t, crown: true, noShadow: true, bob: Math.sin(t * 2) * 2, tilt: 3,
      face: { liner: [1, 1], look: [0, 0.75], lid: lerp(0.45, 0.55, en), brow: [[0.7, 0], [0.7, 0]], curve: lerp(-0.1, 0.25, prog(t, T.men - 0.6, T.men)), smirk: prog(t, T.men - 0.6, T.men), blink: 0 },
      armL: { to: [-meia, HY], hand: 'fist', front: true }, armR: { to: [meia, HY], hand: 'fist', front: true } });
    const [, py] = ponto({ x: X, y: Y, s: S, bob: Math.sin(t * 2) * 2 }, 0, HY);
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca + pergaminho(X, py, 0.95, { aberto: a, h: 300 }) + jz.bracoL + jz.bracoR;
    return O(V(s, 960, 540, lerp(1.0, 1.05, prog(t, T0, T.men))), { vig: 1.3 });
  }
  // (b) entrega o rolo ao mensageiro, que sai correndo; a câmera volta para ela
  function scMensageiro(t) {
    const T0 = T.men, tE = wt(24, 'Elijah') - 0.2, tSai = wt(24, 'With') - 0.3, tR = wt(24, 'message') - 0.3;
    let s = salaoW(t, { noite: true });
    const da = EZ.over(prog(t, T0 + 0.05, tE + 0.1)), passa = E.inOut(prog(t, tE + 0.1, tE + 0.35)), recolhe = E.inOut(prog(t, tE + 0.35, tE + 0.75));
    const levanta = E.inOut(prog(t, tE + 0.35, tSai)), corre = prog(t, tSai, tSai + 0.9), corrend = corre > 0;
    // Jezabel estende o rolo
    const jzo = { x: 760, y: 980, s: 1.1, c: JEZ, t, crown: true, bob: Math.sin(t * 2) * 2, tilt: -2 + 4 * prog(t, tSai, tR),
      face: { liner: [1, 1], look: [lerp(0.9, 1, corre), lerp(0.3, 0, levanta)], lid: lerp(0.4, 0.55, prog(t, tR, LIMITES[2])), smirk: lerp(0.4, 1, prog(t, tSai, tR + 0.2)), curve: lerp(0.1, 0.4, prog(t, tSai, tR + 0.2)), brow: [[0.5, 0], [-0.2, 0.4]], blink: piscar(t, 0.4) },
      armR: { to: lerp2(lerp2([100, -150], [250, -250], da), [110, -150], recolhe), hand: 'fist', l1: 106, l2: 102 }, armL: { to: [-60, -190], front: true } };
    const jz = fig(jzo);
    // o mensageiro: de joelhos, pega o rolo, levanta e sai correndo para a direita
    const mx = 1250 + E.in(corre) * 1400, mk = 1 - levanta;
    const hmL = lerp2([-150, -250], [-100, -210], passa), hmR = lerp2([-70, -236], [-40, -214], passa);
    const mo = { x: mx, s: 1.0, c: MENSAGEIRO, t, lean: corrend ? 12 : -4 * mk, tilt: corrend ? 0 : -4,
      face: { look: corrend ? [1, 0] : [-1, -0.3], brow: [[-0.3, 0.3], [-0.3, 0.3]], wide: 0.3, blink: piscar(t, 2.2) },
      armL: corrend ? null : { to: hmL, hand: 'open', front: true }, armR: corrend ? { to: [96, -250], hand: 'fist' } : { to: hmR, hand: 'open', front: true }, walk: corrend ? t * 18 : null };
    const mo2 = { ...mo, y: 980 + 118 * mo.s * (mk > 0.02 ? mk : 0) };
    const ms = mk > 0.02 ? ajoelha(mo, 980, mk) : fig({ ...mo, y: 980 });
    s += jz.tudo + ms.tudo;
    // o rolo: na mão dela, depois nas dele
    const hj = ponto(jzo, jzo.armR.to[0], jzo.armR.to[1]), hm = corrend ? ponto(mo2, 96, -250) : ponto(mo2, (hmL[0] + hmR[0]) / 2, (hmL[1] + hmR[1]) / 2);
    const rolo = lerp2(hj, hm, passa);
    s += pergaminho(rolo[0], rolo[1], 0.3, { aberto: 0, rot: corrend ? 60 : 90 });
    if (corre > 0.05 && corre < 1) s += rastro(mx - 60, 970, t, { n: 5, len: 260, s: 0.5, rate: 2.2, c: '#5A3438' });
    const fz = E.inOut(prog(t, tR - 0.2, LIMITES[2]));
    return O(V(s, lerp(1000, 780, fz), lerp(520, 480, fz), lerp(1.0, 1.55, fz)), { vig: 1.2 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: LIMITES[1], b: T.sac, f: (t) => selo(t, at(10), 1), ref: null, cut: true, dark: true },
    { a: T.sac, b: T.per, f: scSacada, ref: '1 Kings 18:4', cut: true, dark: true },
    { a: T.per, b: T.rua, f: scPerseguicao, ref: null, cut: true, dark: true },
    { a: T.rua, b: T.cav, f: scRuaManha, ref: null, cut: true },
    { a: T.cav, b: T.oba, f: scCavernas, ref: null, cut: true, dark: true },
    { a: T.oba, b: T.ban, f: scObadias, ref: null, cut: true, dark: true },
    { a: T.ban, b: T.taca, f: scBanquete, ref: '1 Kings 18:19', cut: true, dark: true },
    { a: T.taca, b: T.sil, f: scTaca, ref: null, cut: true, dark: true },
    { a: T.sil, b: T.mor, f: scSilencio, ref: null, cut: true, dark: true },
    { a: T.mor, b: T.eli, f: scMorro, ref: null, cut: true, dark: true },
    { a: T.eli, b: at(17), f: scEliasRosto, ref: null, cut: true, dark: true },
    { a: at(17), b: T.car, f: (t) => selo(t, at(17), 2), ref: null, cut: true, dark: true },
    { a: T.car, b: T.lad, f: scCarmeloLonge, ref: '1 Kings 18:20', cut: true },
    { a: T.lad, b: T.com, f: scLados, ref: [[wt(18, 'Elijah') - 0.55, '1 Kings 18:22']], cut: true, dark: (t) => t < wt(18, 'Elijah') - 0.2 },
    { a: T.com, b: T.cla, f: scCombinado, ref: '1 Kings 18:24', cut: true },
    { a: T.cla, b: T.nin, f: scClamor, ref: '1 Kings 18:26', cut: true, dark: true },
    { a: T.nin, b: T.ora, f: scNinguem, ref: null, cut: true, dark: true },
    { a: T.ora, b: T.ceu, f: scOracao, ref: '1 Kings 18:38', cut: true, dark: true },
    { a: T.ceu, b: T.eng, f: scCeu, ref: null, cut: true, dark: true },
    { a: T.eng, b: T.sac2, f: scEngole, ref: null, cut: true, dark: true },
    { a: T.sac2, b: T.ped, f: scSacrificio, ref: null, cut: true, dark: true },
    { a: T.ped, b: T.est, f: scPedras, ref: null, cut: true, dark: true },
    { a: T.est, b: T.rio, f: scAltarCai, ref: '1 Kings 18:40', cut: true, dark: true },
    { a: T.rio, b: T.aca, f: scRiacho, ref: null, cut: true, dark: true },
    { a: T.aca, b: T.enr, f: scAcabe, ref: '1 Kings 19:1', cut: true, dark: true },
    { a: T.enr, b: T.men, f: scEnrola, ref: null, cut: true, dark: true },
    { a: T.men, b: LIMITES[2], f: scMensageiro, ref: null, cut: true, dark: true },
  ];
  const som = [
    [at(10) + 0.35, 'carimbo', 0.9],
    [T.sac, 'tocha', 0.45, 3.3], [wt(11, 'starts') - 0.15, 'whoosh2', 0.3], [T.per + 0.05, 'corrida', 0.6],
    [T.rua, 'brisa', 0.35, 4.3], [wt(12, 'It') - 0.3, 'whoosh2', 0.3],
    [wt(13, 'hundred') - 0.05, 'tambor', 0.6], [T.cav, 'grilos', 0.3, 6.5], [T.oba + 0.1, 'passos_terra', 0.45], [wt(13, 'food'), 'pano', 0.35], [wt(13, 'water') + 0.05, 'agua', 0.3],
    [T.ban, 'multidao', 0.45, 5.6], [T.ban + 0.6, 'comer', 0.35], [wt(14, 'queens') - 0.05, 'taca', 0.6],
    [wt(15, 'Until') + 0.02, 'porta', 0.7], [wt(15, 'Until') + 0.02, 'vento_a', 0.5, 5.6], [wt(16, 'Elijah') - 0.2, 'whoosh2', 0.35],
    [at(17) + 0.35, 'carimbo', 0.9],
    [T.car, 'vento_a', 0.4, 6.7], [T.lad, 'multidao', 0.35, 3.6], [wt(18, 'Elijah') - 0.5, 'whoosh2', 0.4],
    [T.cla + 0.15, 'clamor', 0.65, 3.8], [T.cla + 0.25, 'tambor', 0.45],
    [T.nin + 0.15, 'corvos', 0.5], [T.nin, 'vento_a', 0.3, 1.6],
    [T.ora, 'brisa', 0.3, 1.8], [T.ceu, 'ceu_abre', 0.75], [T.ceu + 0.4, 'riser', 0.6], [FOGO, 'fogo_cai', 1.0], [FOGO, 'trovao', 0.8], [FOGO + 0.1, 'fogo', 0.75, 6.6],
    [wt(21, 'sacrifice'), 'brasas', 0.5], [wt(21, 'stones') - 0.1, 'pedras', 0.45],
    [T.est + 0.2, 'pedras', 0.4], [wt(22, 'day') + 0.37, 'baque', 0.85], [wt(22, 'day') + 0.4, 'pedras', 0.7],
    [T.rio, 'agua', 0.4, 2.1], [T.rio + 0.4, 'corvos', 0.35],
    [T.aca, 'passos_b', 0.4],
    [T.enr + 0.25, 'pergaminho', 0.6], [wt(24, 'Elijah') - 0.05, 'pergaminho', 0.35], [wt(24, 'With') - 0.3, 'corrida', 0.55],
  ];
  // peças deste bloco, para as cenas verticais do curto 2 (cenas/vertical2.js)
  const pecas = { V, mix, lerp2, glow, SIL, blur, clarao, escuro, DEFS2, O, carmelo, altarSenhor, altarBaal, MD, fileiraP, ajoelha, colunaFogo, fogueira, centelhas, fumaca, corvo, povoLonge, oliveira, cajadoP };
  return { cenas, som, pecas };
})();
