// Boneco articulado, cavalo, carro e peças de cenário: o padrão de detalhe testado em episodios/jezabel-detalhe
// (aprovado pelo Giovanni em 28/11/2026). Carregado pelo index.html depois do lib.js, só nos episódios que pedem:
//   const BONECO = true;   // no data.js do episódio
// Os episódios antigos não carregam este arquivo e continuam como estão.
//
// O que tem aqui:
//   1. base: atalhos de tempo (at, seg, fim, sub), curvas (EZ), chaves (kf, kf2), boca no ritmo da voz (falar; pede
//      a constante BOCA no data.js, medida na narração: ver episodios/jezabel-detalhe/pausa.py), piscar, tremor de
//      câmera, e out(svg), que devolve a cena com os gradientes e filtros destas peças (BONECO_DEFS, ids jz*)
//   2. boneco: fig(o) desenha UM personagem para close e plano aberto (pés em (0, 0), ombros em y -292, centro da
//      cabeça em y -398) e devolve as camadas {sombra, tras, pes, corpo, bracoL, bracoR, ombros, cabeca, tudo};
//      figGira gira o boneco em torno da cintura (tombar, cair). O personagem é um objeto de cores e fantasia
//      (ver JEZ, JEU, SERVO no scenes.js do jezabel-detalhe).
//   3. cavalo, carro, biga (o condutor vai em rider.c) e cachorro
//   4. cenário e efeitos: poeira, rastro, riscos de velocidade, raios, ciscos de luz, pássaros, palmeira, muro de
//      pedra, bandeira, cortina, lamparina, potinho

// ====================================================================== 1. base
const at = (i) => SEGS[i][0] - 0.25;
const seg = (i) => SEGS[i][0];
const fim = (i) => SEGS[i][1];
const sub = (i, k) => SEGS[i][3][k];
const OL = C.ink;
const r3 = (n) => Math.round(n * 1000) / 1000;
const stk = (w, c = OL) => `stroke="${c}" stroke-width="${f1(w)}" stroke-linejoin="round" stroke-linecap="round"`;
const G = (x, y, s, inner, rot = 0, sy = null) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s)} ${r3(sy == null ? s : sy)})">${inner}</g>`;
const OP = (op, inner) => (op <= 0.004 ? '' : op >= 0.996 ? inner : `<g opacity="${r3(op)}">${inner}</g>`);
let UID = 0;
const EZ = {
  lin: (p) => p,
  snap: (p) => 1 - Math.pow(1 - p, 4),
  over: (p) => { const c = 2.4; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
  elastic: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : Math.pow(2, -9 * p) * Math.sin(((p * 10 - 0.75) * 2 * Math.PI) / 3) + 1),
  antecipa: (p) => { const c = 1.9; return (c + 1) * p * p * p - c * p * p; },
};
// kf(t, [[t0, v0], [t1, v1, curva], ...]): valor entre chaves; a curva é a da chave de chegada.
function kf(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t < keys[i][0]) { const [ta, va] = keys[i - 1], [tb, vb, e] = keys[i]; return va + (vb - va) * (e || E.inOut)(prog(t, ta, tb)); }
  }
  return keys[keys.length - 1][1];
}
const kf2 = (t, keys) => [kf(t, keys.map((k) => [k[0], k[1][0], k[2]])), kf(t, keys.map((k) => [k[0], k[1][1], k[2]]))];
// boca: abertura medida na narração (0 a 1), só enquanto o personagem fala; em degraus, para a boca "bater"
const bocaAt = (t) => { const i = Math.floor(t * 30); return Math.max(+(BOCA[i] || 0), 0.6 * +(BOCA[i + 1] || 0)) / 9; };
const falar = (t, a, b) => (t > a - 0.04 && t < b + 0.06 ? Math.round(clamp(bocaAt(t) * 1.3) * 4) / 4 : 0);
// piscar: fecha em 2 quadros, abre em 3, a cada ~3 s (com semente para os personagens não piscarem juntos)
function piscar(t, seed = 0) { const u = (t + seed * 1.71) % 3.3; return u < 0.07 ? u / 0.07 : u < 0.12 ? 1 : u < 0.21 ? 1 - (u - 0.12) / 0.09 : 0; }
// tremor de câmera que morre rápido
function tremor(t, t0, amp = 16, dur = 0.45) { const p = prog(t, t0, t0 + dur); if (t < t0 || p >= 1) return [0, 0]; const k = amp * (1 - p) * (1 - p); return [Math.sin(t * 91) * k, Math.cos(t * 73) * k]; }

const BONECO_DEFS = `<defs>
  <radialGradient id="jzShHead" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity="0.2"/><stop offset="0.42" stop-color="#fff" stop-opacity="0"/><stop offset="0.72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.22"/></radialGradient>
  <linearGradient id="jzShBody" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stop-color="#fff" stop-opacity="0.1"/><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.24"/></linearGradient>
  <linearGradient id="jzGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE38E"/><stop offset="1" stop-color="#DFA436"/></linearGradient>
  <linearGradient id="jzBronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E2B467"/><stop offset="1" stop-color="#96652A"/></linearGradient>
  <radialGradient id="jzVig" cx="50%" cy="42%" r="72%"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.4"/></radialGradient>
  <radialGradient id="jzGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD27A" stop-opacity="0.9"/><stop offset="1" stop-color="#FFB24A" stop-opacity="0"/></radialGradient>
  <radialGradient id="jzGlowW" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF6DC" stop-opacity="0.95"/><stop offset="1" stop-color="#FFF6DC" stop-opacity="0"/></radialGradient>
  <linearGradient id="jzSkyGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFA765"/><stop offset="0.5" stop-color="#F7D29C"/><stop offset="1" stop-color="#FBEBD0"/></linearGradient>
  <linearGradient id="jzSkyRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A1B24"/><stop offset="0.5" stop-color="#A5443A"/><stop offset="1" stop-color="#EDA669"/></linearGradient>
  <linearGradient id="jzSkyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CCBF3"/><stop offset="0.6" stop-color="#D5E8F7"/><stop offset="1" stop-color="#F3ECDD"/></linearGradient>
  <linearGradient id="jzSkyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141526"/><stop offset="0.6" stop-color="#2A2238"/><stop offset="1" stop-color="#5A3440"/></linearGradient>
  <linearGradient id="jzBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1CF" stop-opacity="0.55"/><stop offset="1" stop-color="#FFF1CF" stop-opacity="0"/></linearGradient>
  <linearGradient id="jzFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></linearGradient>
  <filter id="jzBlur3" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="jzBlur7" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="jzBlur16" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="jzBlurH" x="-30%" y="0" width="160%" height="100%"><feGaussianBlur stdDeviation="46 0"/></filter>
  <linearGradient id="jzPiso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3438"/><stop offset="1" stop-color="#2E1A1E"/></linearGradient>
  <linearGradient id="jzAreia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D3AE"/><stop offset="1" stop-color="#D2B488"/></linearGradient>
  <filter id="jzSil"><feColorMatrix type="matrix" values="0 0 0 0 0.11  0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 1 0"/></filter>
  <filter id="jzSepia"><feColorMatrix type="matrix" values="0.42 0.74 0.18 0 0.03  0.36 0.66 0.16 0 0.02  0.27 0.51 0.13 0 0  0 0 0 1 0"/></filter>
</defs>`;
const vig = (op = 1) => `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="url(#jzVig)" opacity="${op}"/>`;
const out = (svg, o = {}) => ({ svg: BONECO_DEFS + svg + vig(o.vig ?? 1), html: '' });


// ====================================================================== 2. boneco
// Cabeça em coordenadas próprias: centro em (0, 0), raio 100.
// o: skin, hair, hairType ('jez' | 'short' | 'wild' | 'cloth' | null), cloth, band, beard, beardLen,
//    look [x, y] (-1 a 1), blink, wide (olho arregalado), lid (pálpebra baixa), liner [esq, dir],
//    brow [[ang, alto], [ang, alto]] (ang > 0 = bravo; < 0 = aflito), open, curve, smirk, mw, mouth ('o'),
//    crown, crownDy, crownRot, glint, helmet, plume, earrings, ear, sway, sweat, faceDy
function crownSvg(gems = ['#BB515E', '#2383E2'], glint = 0) {
  let g = `<path d="M -60 0 L -70 -72 L -36 -34 L 0 -86 L 36 -34 L 70 -72 L 60 0 Z" fill="url(#jzGold)" ${stk(6)}/>`;
  g += `<path d="M -60 0 L -62.5 -19 L 62.5 -19 L 60 0 Z" fill="#C98F2B" ${stk(4)}/>`;
  g += `<path d="M -51 -24 L -57 -52" stroke="#FFF6CF" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
  g += `<circle cx="0" cy="-42" r="8.5" fill="${gems[0]}" ${stk(3)}/><circle cx="-34" cy="-9.5" r="5" fill="${gems[1]}"/><circle cx="34" cy="-9.5" r="5" fill="${gems[1]}"/><circle cx="0" cy="-9.5" r="5" fill="${gems[0]}"/>`;
  g += [[-70, -72], [0, -86], [70, -72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="#FFF2B8" ${stk(3.5)}/>`).join('');
  if (glint > 0.02) g += `<path d="M 52 -84 l 5 -17 l 5 17 l 17 5 l -17 5 l -5 17 l -5 -17 l -17 -5 Z" fill="#FFFBE6" opacity="${r3(glint)}" transform="rotate(${f1(glint * 40)} 57 -79)"/>`;
  return g;
}
// Coroa de espinhos (João 19:2; episodios/pilatos-lavou-as-maos): dois ramos trançados em volta da testa, com espinhos
// curtos para fora. Sem sangue. Na cabeça: face { espinhos: true }.
function coroaEspinhos() {
  let g = '';
  [0, 1].forEach((k) => {
    let d = '';
    for (let i = 0; i <= 24; i++) { const a = Math.PI * (1 + i / 24), x = Math.cos(a) * 112, y = -64 + Math.sin(a) * 20 + Math.sin(i * 1.7 + k * 2) * 7; d += `${i ? 'L' : 'M'} ${f1(x)} ${f1(y)} `; }
    g += `<path d="${d}" fill="none" stroke="${OL}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${k ? '#7A5634' : '#5E3F24'}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  for (let i = 0; i < 11; i++) { const a = Math.PI * (1.04 + i * 0.092), x = Math.cos(a) * 112, y = -64 + Math.sin(a) * 20, ex = Math.cos(a) * 26, ey = -10 - Math.abs(Math.sin(a)) * 12; g += `<path d="M ${f1(x - 5)} ${f1(y)} L ${f1(x + ex * 0.6)} ${f1(y + ey)} L ${f1(x + 5)} ${f1(y)} Z" fill="#5E3F24" ${stk(3.5)}/>`; }
  return g;
}
function head(o) {
  const sk = o.skin, hc = o.hair || '#191919', dy = o.faceDy || 0, bc = o.browCol || shade(hc, 0.75);
  const lk = o.look || [0, 0], lx = lk[0] * 13, ly = lk[1] * 9;
  const blA = Array.isArray(o.blink) ? o.blink : [o.blink || 0, o.blink || 0], wide = o.wide || 0, lid = o.lid || 0, liner = o.liner || [0, 0];
  const ht = o.hairType;
  let back = '', g = '';
  // ---- o que fica atrás da cabeça
  // o.hairLen (1): o comprimento do cabelo abaixo da orelha (sentado, 0,55, para não descer até o chão)
  const hLen = o.hairLen ?? 1, Y = (y) => f1(-30 + (y + 30) * hLen);
  if (ht === 'jez') back += `<g transform="skewX(${f1(o.sway || 0)})"><path d="M -106 -30 C -126 -150 126 -150 106 -30 C 120 ${Y(60)} 138 ${Y(150)} 148 ${Y(232)} Q 100 ${Y(258)} 52 ${Y(240)} Q 0 ${Y(264)} -52 ${Y(240)} Q -100 ${Y(258)} -148 ${Y(232)} C -138 ${Y(150)} -120 ${Y(60)} -106 -30 Z" fill="${hc}" ${stk(6)}/><path d="M -120 ${Y(110)} Q -114 ${Y(175)} -124 ${Y(220)} M 120 ${Y(110)} Q 114 ${Y(175)} 124 ${Y(220)} M -86 ${Y(150)} Q -82 ${Y(200)} -88 ${Y(236)} M 86 ${Y(150)} Q 82 ${Y(200)} 88 ${Y(236)}" fill="none" stroke="#4A4A5A" stroke-width="5" stroke-linecap="round" opacity="0.55"/></g>`;
  if (ht === 'cloth') back += `<path d="M -104 -20 C -118 40 -128 96 -116 138 L 116 138 C 128 96 118 40 104 -20 Z" fill="${o.cloth}" ${stk(6)}/>`;
  if (ht === 'wild') for (let i = 0; i < 12; i++) { const a = Math.PI * (0.98 + i * 0.095); back += `<circle cx="${f1(Math.cos(a) * 92)}" cy="${f1(Math.sin(a) * 92 - 6)}" r="${34 + (i % 3) * 4}" fill="${hc}" ${stk(5.5)}/>`; }
  // ---- brincos (antes do rosto, para a cabeça cobrir o fecho)
  if (o.earrings) [-1, 1].forEach((sx) => { g += `<g transform="rotate(${f1((o.ear || 0) * sx)} ${sx * 98} 14)"><circle cx="${sx * 103}" cy="36" r="15" fill="none" stroke="${OL}" stroke-width="10.5"/><circle cx="${sx * 103}" cy="36" r="15" fill="none" stroke="#F2C24E" stroke-width="5.5"/></g>`; });
  // ---- rosto
  g += `<circle r="100" fill="${sk}" ${stk(6.5)}/>`;
  const bl2 = o.blush ?? 0.26;
  g += `<ellipse cx="-60" cy="${36 + dy}" rx="19" ry="11" fill="#E0606E" opacity="${bl2}"/><ellipse cx="60" cy="${36 + dy}" rx="19" ry="11" fill="#E0606E" opacity="${bl2}"/>`;
  const ey = -4 + dy + ly, lids = [], hl = [];
  [-1, 1].forEach((sx, ei) => {
    const cx = sx * 37 + lx, bl = clamp(blA[ei]);
    if (o.olhos === 'vivos' && o.eyes !== 'feliz') {
      // olhos vivos (piloto de 2026-12-16): branco do olho, íris com pupila e dois brilhos, e a pálpebra de cima que
      // desce com lid e blink, com o contorno de cima na espessura do contorno normal e sem cílios (Giovanni, 2026-12-16)
      // (amendoado aberto, reto no meio, arco para baixo fechado)
      const ex = sx * 38 + lx * 0.35, eyy = ey - ly * 0.35, rx = 17 + 5 * wide, ry = 20 + 7 * wide, id = 'jv' + (UID++);
      const ix = ex + lk[0] * (rx - 11) * 0.8 + (o.sac ? o.sac[0] : 0), iy = eyy + lk[1] * (ry - 12) * 0.75 + (o.sac ? o.sac[1] : 0);
      const fe = clamp(Math.max(bl, lid * 0.62)), cy = eyy - 2 * ry * (1 - 2 * fe), pele = shade(sk, 0.93);
      const borda = `M ${f1(ex - sx * rx)} ${f1(eyy)} Q ${f1(ex)} ${f1(cy)} ${f1(ex + sx * rx)} ${f1(eyy)}`;
      g += `<clipPath id="${id}"><ellipse cx="${f1(ex)}" cy="${f1(eyy)}" rx="${f1(rx)}" ry="${f1(ry)}"/></clipPath>`;
      g += `<ellipse cx="${f1(ex)}" cy="${f1(eyy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#FBF4EA"/><g clip-path="url(#${id})">`;
      g += `<circle cx="${f1(ix)}" cy="${f1(iy)}" r="12.5" fill="${o.iris || '#5A3720'}"/><circle cx="${f1(ix)}" cy="${f1(iy)}" r="11.2" fill="none" stroke="#24140A" stroke-width="2.6"/>`;
      g += `<circle cx="${f1(ix)}" cy="${f1(iy)}" r="6.4" fill="#0B0705"/><circle cx="${f1(ix - 4.2)}" cy="${f1(iy - 4.6)}" r="3.9" fill="#FFFFFF" opacity="0.95"/><circle cx="${f1(ix + 4.4)}" cy="${f1(iy + 4.2)}" r="1.7" fill="#FFFFFF" opacity="0.7"/>`;
      // olho molhado (o.molhado 0 a 1): o brilho maior e a linha d'água em cima da pálpebra de baixo
      const mo_ = clamp(o.molhado || 0);
      if (mo_ > 0.01) g += `<circle cx="${f1(ix - 4.2)}" cy="${f1(iy - 4.6)}" r="${f1(3.9 + 2.2 * mo_)}" fill="#FFFFFF" opacity="${r3(0.5 * mo_)}"/><path d="M ${f1(ex - rx * 0.78)} ${f1(eyy + ry * 0.52)} Q ${f1(ex)} ${f1(eyy + ry * 1.02)} ${f1(ex + rx * 0.78)} ${f1(eyy + ry * 0.52)}" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="${r3(0.75 * mo_)}"/>`;
      g += `<ellipse cx="${f1(ex)}" cy="${f1(eyy - ry * 0.95)}" rx="${f1(rx * 1.2)}" ry="${f1(ry * 0.42)}" fill="#6A4A5A" opacity="0.22"/>`;
      g += `<path d="M ${f1(ex - rx - 6)} ${f1(eyy - ry - 12)} L ${f1(ex + rx + 6)} ${f1(eyy - ry - 12)} L ${f1(ex + rx + 6)} ${f1(eyy)} L ${f1(ex + rx)} ${f1(eyy)} Q ${f1(ex)} ${f1(cy)} ${f1(ex - rx)} ${f1(eyy)} L ${f1(ex - rx - 6)} ${f1(eyy)} Z" fill="${pele}"/></g>`;
      g += `<path d="M ${f1(ex - rx + 2)} ${f1(eyy + 4)} Q ${f1(ex)} ${f1(eyy + ry * 1.12)} ${f1(ex + rx - 2)} ${f1(eyy + 4)}" fill="none" stroke="${C.d1}" stroke-width="2.4" opacity="0.45"/>`;
      g += `<path d="${borda}" fill="none" stroke="${C.d1}" stroke-width="4.5" stroke-linecap="round"/>`;
      return;
    }
    if (wide > 0.05) {
      const rw = 13 + 9 * wide;
      g += `<ellipse cx="${f1(sx * 37 + lx * 0.45)}" cy="${f1(ey - ly * 0.45)}" rx="${f1(rw)}" ry="${f1(Math.max(2, rw * (1 - bl * 0.92)))}" fill="#FFFFFF" ${stk(4.5)}/>`;
      if (bl < 0.6) { g += `<circle cx="${f1(cx)}" cy="${f1(ey)}" r="${f1(11 - 3.5 * wide)}" fill="${C.d1}"/>`; hl.push([cx - 3, ey - 3.5, 2.8]); }
    } else if (o.eyes === 'feliz') {
      g += `<path d="M ${f1(cx - 13)} ${f1(ey + 3)} Q ${f1(cx)} ${f1(ey - 13)} ${f1(cx + 13)} ${f1(ey + 3)}" fill="none" ${stk(6.5, C.d1)}/>`;
    } else {
      g += `<ellipse cx="${f1(cx)}" cy="${f1(ey)}" rx="11.5" ry="${f1(Math.max(1.6, 11.5 * (1 - bl)))}" fill="${C.d1}"/>`;
      if (lid > 0.02 && bl < 0.5) { const y0 = ey - 12 + 15 * lid; g += `<rect x="${f1(cx - 15)}" y="${f1(ey - 15)}" width="30" height="${f1(y0 - (ey - 15))}" fill="${sk}"/>`; lids.push([cx, y0]); }
      if (bl < 0.5) hl.push([cx - 3.6, ey - (lid > 0.3 ? -1 : 4), 3.3]);
    }
  });
  // nariz pequeno, só nos olhos vivos (a sombra embaixo da ponta)
  if (o.olhos === 'vivos') g += `<path d="M ${f1(lx * 0.45 - 8)} ${f1(24 + dy + ly * 0.3)} Q ${f1(lx * 0.45)} ${f1(31 + dy + ly * 0.3)} ${f1(lx * 0.45 + 8)} ${f1(24 + dy + ly * 0.3)}" fill="none" stroke="${shade(sk, 0.62)}" stroke-width="4.5" stroke-linecap="round"/>`;
  g += `<circle r="96.5" fill="url(#jzShHead)"/>`;
  lids.forEach(([cx, y0]) => { g += `<line x1="${f1(cx - 13)}" y1="${f1(y0)}" x2="${f1(cx + 13)}" y2="${f1(y0)}" ${stk(4.5, C.d1)}/>`; });
  hl.forEach(([x, y, r]) => { g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#FFFFFF" opacity="0.92"/>`; });
  // delineado (a maquiagem dela): entra aos poucos, um olho de cada vez
  [-1, 1].forEach((sx, i) => {
    const k = liner[i]; if (k <= 0.01 || wide > 0.5) return;
    const cx = sx * 37 + lx, yt = lid > 0.02 ? ey - 12 + 15 * lid : ey - 13, fl = lid > 0.02 ? 0 : 1;
    const xi = cx - sx * 14, xo = cx + sx * 15;
    g += `<path d="M ${f1(xi)} ${f1(yt + fl * 9)} Q ${f1(cx)} ${f1(yt - fl * 4)} ${f1(xo)} ${f1(yt + fl * 7)} L ${f1(xo + sx * 15)} ${f1(yt - 8 + fl * 4)}" fill="none" stroke="${C.d1}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${r3(k)} 1"/>`;
    if (k > 0.95) g += `<path d="M ${f1(xo + sx * 3)} ${f1(yt + fl * 6 - 2)} l ${sx * 9} ${-9} M ${f1(xo - sx * 5)} ${f1(yt + fl * 3 - 3)} l ${sx * 6} ${-10}" fill="none" stroke="${C.d1}" stroke-width="3.5" stroke-linecap="round"/>`;
  });
  if (wide > 0.5 && (liner[0] > 0.5 || liner[1] > 0.5)) [-1, 1].forEach((sx) => { const cx = sx * 37 + lx * 0.45, rw = 13 + 9 * wide; g += `<path d="M ${f1(cx + sx * rw * 0.7)} ${f1(ey - rw * 0.7)} l ${sx * 13} ${-9}" fill="none" stroke="${C.d1}" stroke-width="5.5" stroke-linecap="round"/>`; });
  // sobrancelhas
  const br = o.brow || [[0, 0], [0, 0]];
  [-1, 1].forEach((sx, i) => {
    const [ang, up] = br[i], cx = sx * 37 + lx * 0.6, by = -37 + dy - up * 13 + ly * 0.4 - wide * 7;
    const xi = cx - sx * 21, xo = cx + sx * 23, yi = by + ang * 11, yo = by - ang * 9;
    g += `<path d="M ${f1(xi)} ${f1(yi)} Q ${f1(cx)} ${f1((yi + yo) / 2 - 5 - up * 3)} ${f1(xo)} ${f1(yo)}" fill="none" stroke="${bc}" stroke-width="${o.browW || 9.5}" stroke-linecap="round"/>`;
  });
  // barba e bigode
  if (o.beard) {
    const bL = o.beardLen || 0;
    g += `<path d="M -98 ${-6 + dy} C -106 70 -64 ${138 + bL} 0 ${142 + bL} C 64 ${138 + bL} 106 70 98 ${-6 + dy} C 92 30 74 60 46 ${72 + dy} Q 0 ${86 + dy} -46 ${72 + dy} C -74 60 -92 30 -98 ${-6 + dy} Z" fill="${hc}" ${stk(6)}/>`;
    g += `<path d="M -40 ${112 + bL * 0.5} q 8 14 4 26 M 0 ${118 + bL * 0.6} q 5 12 0 20 M 40 ${112 + bL * 0.5} q -8 14 -4 26" fill="none" stroke="${shade(hc, 1.5)}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
    g += `<path d="M -46 ${52 + dy} C -42 ${31 + dy} -12 ${29 + dy} 0 ${40 + dy} C 12 ${29 + dy} 42 ${31 + dy} 46 ${52 + dy} C 30 ${45 + dy} 12 ${46 + dy} 0 ${50 + dy} C -12 ${46 + dy} -30 ${45 + dy} -46 ${52 + dy} Z" fill="${hc}" ${stk(5)}/>`;
  }
  // boca
  const my = (o.beard ? 62 : 52) + dy, mo = clamp(o.open || 0), cv = o.curve ?? 0, mw = o.mw || 27, smk = o.smirk || 0, mx = lx * 0.35;
  if (o.mouth === 'o') g += `<ellipse cx="${f1(mx)}" cy="${f1(my + 5)}" rx="${f1(11 + mo * 5)}" ry="${f1(14 + mo * 9)}" fill="#4A1A20" ${stk(5.5, C.d1)}/>`;
  else if (mo < 0.1) g += `<path d="M ${f1(mx - mw)} ${f1(my - cv * 7 + smk * 3)} Q ${f1(mx + smk * 6)} ${f1(my + cv * 13)} ${f1(mx + mw)} ${f1(my - cv * 7 - smk * 11)}" fill="none" stroke="${C.d1}" stroke-width="6.5" stroke-linecap="round"/>`;
  else {
    const yc = my - cv * 6, yb = my + 9 + mo * 32, id = 'jm' + (UID++);
    const d = `M ${f1(mx - mw)} ${f1(yc + smk * 3)} Q ${f1(mx)} ${f1(my - 5 + cv * 4)} ${f1(mx + mw)} ${f1(yc - smk * 9)} Q ${f1(mx + mw * 0.82)} ${f1(yb)} ${f1(mx)} ${f1(yb + 3)} Q ${f1(mx - mw * 0.82)} ${f1(yb)} ${f1(mx - mw)} ${f1(yc + smk * 3)} Z`;
    g += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#4A1A20"/><g clip-path="url(#${id})">` +
      (mo > 0.3 ? `<rect x="${f1(mx - mw)}" y="${f1(my - 16)}" width="${mw * 2}" height="${f1(19 + cv * 3)}" fill="#FFFFFF"/>` : '') +
      (mo > 0.45 ? `<ellipse cx="${f1(mx)}" cy="${f1(yb + 5)}" rx="${f1(mw * 0.62)}" ry="${f1(6 + mo * 12)}" fill="#D9606B"/>` : '') +
      `</g><path d="${d}" fill="none" ${stk(5.5, C.d1)}/>`;
  }
  if (o.sweat) { const d0 = ((o.t || 0) * 55) % 46; g += `<path d="M 86 ${f1(-74 + d0)} C 77 ${f1(-60 + d0)} 77 ${f1(-50 + d0)} 86 ${f1(-50 + d0)} C 95 ${f1(-50 + d0)} 95 ${f1(-60 + d0)} 86 ${f1(-74 + d0)} Z" fill="${C.b300}" ${stk(4)}/>`; }
  // ---- cabelo da frente e o que vai na cabeça (sempre por cima de olho e sobrancelha)
  if (ht === 'jez') g += `<path d="M -103 -6 C -110 -92 -52 -114 0 -110 C 52 -114 110 -92 103 -6 C 94 -50 58 -78 4 -82 L 0 -70 L -4 -82 C -58 -78 -94 -50 -103 -6 Z" fill="${hc}" ${stk(6)}/><path d="M -78 -66 Q -46 -92 -14 -94 M 78 -66 Q 46 -92 14 -94" fill="none" stroke="#4A4A5A" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
  if (ht === 'short') g += `<path d="M -102 -10 C -108 -90 -56 -114 0 -114 C 56 -114 108 -90 102 -10 C 86 -52 48 -70 0 -70 C -48 -70 -86 -52 -102 -10 Z" fill="${hc}" ${stk(6)}/>`;
  if (ht === 'wild') { for (let i = 0; i < 6; i++) { const a = Math.PI * (1.14 + i * 0.145); g += `<circle cx="${f1(Math.cos(a) * 80)}" cy="${f1(Math.sin(a) * 80)}" r="27" fill="${hc}" ${stk(5)}/>`; } g += `<path d="M -84 -34 C -60 -84 60 -84 84 -34 C 50 -62 -50 -62 -84 -34 Z" fill="${hc}"/>`; }
  if (ht === 'cloth') g += `<path d="M -104 -16 C -108 -94 -56 -118 0 -118 C 56 -118 108 -94 104 -16 C 70 -46 -70 -46 -104 -16 Z" fill="${o.cloth}" ${stk(6)}/><path d="M -102 -34 C -70 -60 70 -60 102 -34" fill="none" stroke="${o.band || '#7B7471'}" stroke-width="13" stroke-linecap="round"/>`;
  if (o.helmet) {
    const pw = o.plume || 0;
    g += `<path d="M -11 -150 C -18 -196 ${f1(-30 + pw)} -214 ${f1(-6 + pw * 1.6)} -236 C ${f1(18 + pw)} -214 19 -190 11 -150 Z" fill="#B23A3A" ${stk(5)}/>`;
    g += `<path d="M -110 -46 C -112 -132 -62 -166 0 -166 C 62 -166 112 -132 110 -46 Z" fill="url(#jzBronze)" ${stk(6.5)}/>`;
    g += `<path d="M -76 -108 Q -42 -150 8 -154" fill="none" stroke="#F8E2AE" stroke-width="9" stroke-linecap="round" opacity="0.75"/>`;
    g += `<path d="M -116 -63 L 116 -63 L 113 -40 L -113 -40 Z" fill="#8F6226" ${stk(5.5)}/>` + [-80, -40, 0, 40, 80].map((x) => `<circle cx="${x}" cy="-51.5" r="4.5" fill="#E2B467"/>`).join('');
    g += `<circle cx="0" cy="-166" r="10" fill="#E2B467" ${stk(4.5)}/>`;
  }
  if (o.crown) g += `<g transform="translate(0 ${f1(-90 - (o.crownDy || 0))}) rotate(${f1(o.crownRot || 0)})">${crownSvg(o.gems, o.glint || 0)}</g>`;
  if (o.espinhos) g += coroaEspinhos();
  return { back, front: g };
}

// Braço de dois ossos: do ombro S à mão T, com o cotovelo dobrando para o lado "bend" (1 ou -1).
// a: bend, hand ('mitt' | 'point' | 'fist' | 'open'), prop (x, y, ângulo) => svg, w
function arm(S, T, c, a = {}) {
  const L1 = a.l1 || 92, L2 = a.l2 || 88, W_ = a.w || 46;
  let dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy);
  // mão em cima do ombro: o ângulo do braço vira de uma vez; a mão é empurrada um pouco para fora e para baixo. Mesmo
  // assim, um gesto cuja mão passa rente ao ombro (a menos de ~60) ainda gira o braço depressa: na cena, faça a mão
  // contornar o ombro com uma chave no meio (kf2), em vez de uma reta que passa por cima dele.
  const sd0 = S[0] < 0 ? -1 : 1;
  if (d < 40) { dx += sd0 * 0.7 * (40 - d); dy += 0.7 * (40 - d); d = Math.hypot(dx, dy); }
  const dmax = L1 + L2 - 1; if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; } if (d < 14) d = 14;
  const A = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), base = Math.atan2(dy, dx);
  // Cotovelo: das duas posições possíveis, a mais para fora e um pouco para baixo. Antes era uma ou outra, e o cotovelo
  // trocava de lado de uma vez no meio do gesto (braço "quebrado", Giovanni em 2026-12-05); agora, perto do empate, ele
  // passa pela linha do braço (o braço estica por um instante) em vez de pular.
  const pos = (k) => [S[0] + L1 * Math.cos(base + k * A), S[1] + L1 * Math.sin(base + k * A)];
  let El;
  if (typeof a.bend === 'number') El = pos(a.bend);
  else {
    const nota = (k) => sd0 * Math.cos(base + k * A) + 0.35 * Math.sin(base + k * A);
    let w = clamp((nota(1) - nota(-1)) / 0.5 + 0.5); w = w * w * (3 - 2 * w); if (a.bend === 'dentro') w = 1 - w;
    const P = pos(1), M = pos(-1); El = [M[0] + (P[0] - M[0]) * w, M[1] + (P[1] - M[1]) * w];
  }
  const Hn = [S[0] + dx, S[1] + dy];
  const fa = Math.atan2(Hn[1] - El[1], Hn[0] - El[0]), sl = c.bare ? c.skin : c.sleeve || shade(c.robe, 0.84);
  const ln = (p, q, col, w) => `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="${col}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
  const Wr = [Hn[0] - Math.cos(fa) * 12, Hn[1] - Math.sin(fa) * 12];
  let g = ln(S, El, OL, W_ + 12) + ln(El, Wr, OL, W_ - 5 + 12) + ln(S, El, sl, W_) + ln(El, Wr, sl, W_ - 5);
  if (!c.bare) { const cu = [Hn[0] - Math.cos(fa) * 30, Hn[1] - Math.sin(fa) * 30], nx = -Math.sin(fa), ny = Math.cos(fa), hw = (W_ - 5) / 2 - 2; g += `<line x1="${f1(cu[0] - nx * hw)}" y1="${f1(cu[1] - ny * hw)}" x2="${f1(cu[0] + nx * hw)}" y2="${f1(cu[1] + ny * hw)}" stroke="${c.trim || shade(sl, 0.75)}" stroke-width="9"/>`; }
  return g + hand(Hn, fa, c.skin, a.hand || 'mitt', a);
}
// Mão sem dedos (Giovanni, 2026-12-05: "as mãos dos personagens estão bugando, é melhor retirar os dedos"): uma luva
// redonda em toda pose; hand ('mitt', 'open', 'point', 'fist') só muda o tamanho, e o gesto fica no braço.
function hand(Hn, fa, skin, kind, a = {}) {
  const [x, y] = Hn, r = kind === 'fist' ? 23 : 25;
  let g = '';
  if (a.prop && a.propBack) g += a.prop(x, y, fa);
  g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${skin}" ${stk(5.5)}/>`;
  if (a.prop && !a.propBack) g += a.prop(x, y, fa);
  return g;
}

// Roupas (coordenadas do boneco: pés em (0, 0), ombros em y -292, centro da cabeça em y -398).
const ROBE = 'M -92 -298 Q -96 -326 -58 -328 L 58 -328 Q 96 -326 92 -298 L 114 -62 Q 116 -38 92 -38 L -92 -38 Q -116 -38 -114 -62 Z';
function torso(c) {
  const robe = c.robe, tr = c.trim || '#E4B750';
  let g = `<path d="${ROBE}" fill="${robe}" ${stk(6.5)}/>`;
  const id = 'jt' + (UID++);
  g += `<clipPath id="${id}"><path d="${ROBE}"/></clipPath><g clip-path="url(#${id})">`;
  if (c.costume === 'rainha') {
    g += `<path d="M 0 -250 L 0 -40" stroke="${shade(robe, 0.8)}" stroke-width="5"/>`;
    if (!c.semFaixa) g += `<path d="M -120 -190 L 120 -190 L 120 -160 L -120 -160 Z" fill="url(#jzGold)" ${stk(4.5)}/><path d="M 28 -160 L 20 -92 L 44 -100 L 52 -160 Z" fill="url(#jzGold)" ${stk(4.5)}/>`;
    g += `<path d="M -124 -76 L 124 -76" stroke="${tr}" stroke-width="12"/><path d="M -124 -62 L 124 -62" stroke="${shade(tr, 0.8)}" stroke-width="4"/>`;
    g += `<path d="M -104 -334 Q 0 -196 104 -334 Z" fill="url(#jzGold)" ${stk(4.5)}/><path d="M -84 -330 Q 0 -232 84 -330" fill="none" stroke="#C98F2B" stroke-width="5"/>`;
    for (let i = -3; i <= 3; i++) { const u = (i * 23 + 104) / 208; g += `<circle cx="${i * 23}" cy="${f1(-334 + 276 * u * (1 - u) + 9)}" r="7" fill="${i % 2 ? '#2383E2' : '#BB515E'}" ${stk(2.5)}/>`; }
  } else if (c.costume === 'guerreiro') {
    g += `<path d="M -124 -330 L 124 -330 L 124 -178 L -124 -178 Z" fill="#9A9CA3"/>`;
    for (let r = 0; r < 6; r++) for (let k = -5; k <= 5; k++) { const x = k * 24 + (r % 2) * 12, y = -322 + r * 26; g += `<path d="M ${x - 12} ${y} Q ${x} ${y + 22} ${x + 12} ${y}" fill="${(k + r) % 3 ? '#8A8C93' : '#A9ABB2'}" stroke="#5A5C63" stroke-width="3"/>`; }
    g += `<path d="M -124 -178 L 124 -178" ${stk(5)}/>`;
    g += `<path d="M -70 -334 L 96 -196" stroke="${OL}" stroke-width="20"/><path d="M -70 -334 L 96 -196" stroke="#6B4A33" stroke-width="12"/>`;
    g += `<path d="M -124 -186 L 124 -186 L 124 -158 L -124 -158 Z" fill="#5A3A22" ${stk(4.5)}/><rect x="-18" y="-192" width="36" height="40" rx="6" fill="url(#jzBronze)" ${stk(4.5)}/>`;
    for (let k = -4; k <= 4; k++) g += `<path d="M ${k * 26 - 11} -156 L ${k * 26 - 11} -92 Q ${k * 26} -80 ${k * 26 + 11} -92 L ${k * 26 + 11} -156 Z" fill="${k % 2 ? '#7A4A2E' : '#8E5A38'}" ${stk(3.5)}/>`;
  } else if (c.costume === 'profeta') {
    for (let i = 0; i < 16; i++) { const r = rng(i * 13 + 5), x = -100 + r() * 200, y = -300 + r() * 240; g += `<path d="M ${f1(x)} ${f1(y)} l ${f1(-4 + r() * 8)} 16" stroke="${shade(robe, 0.72)}" stroke-width="4" stroke-linecap="round"/>`; }
    g += `<path d="M -124 -186 L 124 -186 L 124 -160 L -124 -160 Z" fill="#3A2618" ${stk(4.5)}/><path d="M -124 -44 l 22 -22 l 22 22 l 22 -22 l 22 22 l 22 -22 l 22 22 l 22 -22 l 22 22 l 22 -22 l 22 22 l 22 -22 L 124 -20 L -124 -20 Z" fill="${shade(robe, 0.6)}"/>`;
  } else if (c.costume === 'rei') {
    g += `<path d="M 0 -250 L 0 -40" stroke="${shade(robe, 0.8)}" stroke-width="5"/><path d="M -100 -332 Q 0 -232 100 -332 Z" fill="url(#jzGold)" ${stk(4.5)}/>`;
    g += `<path d="M -124 -190 L 124 -190 L 124 -162 L -124 -162 Z" fill="url(#jzGold)" ${stk(4.5)}/><path d="M -124 -74 L 124 -74" stroke="${tr}" stroke-width="12"/>`;
  } else if (c.costume === 'romano') {
    // autoridade romana (episodios/pilatos-lavou-as-maos): túnica clara com duas listras estreitas e a toga atravessada
    // do ombro (à esquerda de quem vê) ao quadril, com a barra colorida e a fivela dourada
    const tg = c.toga || '#FBF7EE', li = c.listra || '#8E2F45';
    g += `<path d="M 46 -330 L 42 -40 M 84 -330 L 80 -40" fill="none" stroke="${li}" stroke-width="9"/><path d="M -124 -64 L 124 -64" stroke="${shade(robe, 0.8)}" stroke-width="6"/>`;
    g += `<path d="M -130 -344 L -6 -344 L 132 -168 L 132 -30 L 30 -30 L -130 -214 Z" fill="${tg}" ${stk(5)}/>`;
    g += `<path d="M -112 -300 Q 0 -190 104 -52 M -76 -336 Q 40 -220 128 -110 M -128 -262 Q -40 -170 62 -36" fill="none" stroke="${shade(tg, 0.82)}" stroke-width="5" stroke-linecap="round"/>`;
    g += `<path d="M -130 -214 L 30 -30" stroke="${li}" stroke-width="13"/><circle cx="-66" cy="-316" r="16" fill="url(#jzGold)" ${stk(4.5)}/><circle cx="-66" cy="-316" r="6" fill="${li}"/>`;
  } else if (c.costume === 'moderno' || c.moderno) {
    // roupa de hoje (episodios/me-afastei-de-deus): jaqueta aberta (cor do robe) sobre camiseta, calça jeans até os pés
    const tee = c.tee || '#E9E4DA', jeans = c.jeans || '#2E3A52';
    g += `<path d="M -130 -150 L 130 -150 L 130 -20 L -130 -20 Z" fill="${jeans}"/><path d="M 0 -146 L 0 -24" stroke="${shade(jeans, 0.7)}" stroke-width="7"/>` +
      `<path d="M -130 -150 L 130 -150" stroke="${shade(jeans, 0.62)}" stroke-width="10"/><path d="M -70 -128 q 22 10 40 0 M 30 -128 q 22 10 40 0" fill="none" stroke="${shade(jeans, 1.35)}" stroke-width="4" opacity="0.6"/>`;
    g += `<path d="M -46 -332 L 46 -332 L 40 -150 L -40 -150 Z" fill="${tee}" ${stk(4.5)}/><path d="M -36 -332 Q 0 -300 36 -332" fill="none" stroke="${shade(tee, 0.8)}" stroke-width="6"/>`;
    g += [-1, 1].map((sd) => `<path d="M ${sd * 44} -334 L ${sd * 36} -150 L ${sd * 132} -150 L ${sd * 132} -334 Z" fill="${robe}" ${stk(5)}/><path d="M ${sd * 44} -334 L ${sd * 74} -276 L ${sd * 58} -262 L ${sd * 40} -310 Z" fill="${shade(robe, 0.82)}" ${stk(4)}/>`).join('');
    g += `<path d="M -40 -150 L -36 -132 M 40 -150 L 36 -132" stroke="${shade(robe, 0.7)}" stroke-width="5"/><path d="M -132 -158 L -40 -158 M 40 -158 L 132 -158" stroke="${shade(robe, 0.72)}" stroke-width="9"/>`;
  } else {
    g += `<path d="M -10 -328 L -4 -40 M 24 -328 Q 30 -200 22 -40" fill="none" stroke="${shade(robe, 0.84)}" stroke-width="5"/>`;
    g += `<path d="M -124 -190 L 124 -190 L 124 -166 L -124 -166 Z" fill="${c.sash || '#9C8268'}" ${stk(4.5)}/><path d="M -40 -166 L -46 -104 L -24 -110 L -18 -166 Z" fill="${c.sash || '#9C8268'}" ${stk(4.5)}/>`;
  }
  g += `<rect x="-130" y="-340" width="260" height="320" fill="url(#jzShBody)"/></g>`;
  return g + `<path d="${ROBE}" fill="none" ${stk(6.5)}/>`;
}

// Boneco inteiro. Devolve as camadas separadas (para braço passar na frente de parapeito etc.) e .tudo.
// o: x, y, s, c (personagem), face {…}, armL / armR { to: [x, y], bend, hand, prop, front, back },
//    walk (fase), bob, lean, squash, hx, hy, tilt, flip, crown, cloakWind, noShadow, t
function fig(o) {
  const c = o.c, s = o.s || 1, f = o.face || {}, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
  const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), sq = o.squash || 0, lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
  const hd = head({ ...c, ...f, crown: o.crown ?? c.crown, t: o.t });
  const SL = [-84, -292], SR = [84, -292];
  const TL = (o.armL && o.armL.to) || [-108 - sw * 22, -128 - Math.abs(sw) * 6], TR = (o.armR && o.armR.to) || [108 - sw * 22, -128 - Math.abs(sw) * 6];
  const aL = arm(SL, TL, c, { thumb: -1, ...(o.armL || {}) }), aR = arm(SR, TR, c, { thumb: 1, ...(o.armR || {}) });
  const fx = o.flip ? -1 : 1;
  const wrap = (inner) => (inner ? `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})">${inner}</g>` : '');
  const up = (inner) => `<g transform="translate(0 ${f1(bob)})">${inner}</g>`;
  const hg = (inner) => `<g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g>`;
  let tras = '';
  if (c.cloak) {
    const w = o.cloakWind || 0, fl = Math.sin((o.t || 0) * 7) * (6 + 22 * w);
    tras += `<path d="M -96 -320 C ${f1(-150 - 120 * w)} ${f1(-260 - 40 * w)} ${f1(-176 - 250 * w + fl)} ${f1(-160 - 110 * w)} ${f1(-156 - 330 * w + fl * 1.5)} ${f1(-66 - 190 * w)} L ${f1(150 - 300 * w + fl * 1.5)} ${f1(-66 - 60 * w)} C ${f1(172 - 150 * w + fl)} -160 150 -260 96 -320 Z" fill="${c.cloak}" ${stk(6.5)}/><path d="M -60 -300 C ${f1(-90 - 110 * w)} -220 ${f1(-100 - 220 * w + fl)} ${f1(-150 - 70 * w)} ${f1(-90 - 290 * w + fl)} ${f1(-72 - 150 * w)}" fill="none" stroke="${shade(c.cloak, 0.78)}" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (c.bow) tras += `<path d="M 44 -372 Q 214 -238 74 -92" fill="none" stroke="${OL}" stroke-width="19" stroke-linecap="round"/><path d="M 44 -372 Q 214 -238 74 -92" fill="none" stroke="#8A5A33" stroke-width="9" stroke-linecap="round"/><line x1="44" y1="-372" x2="74" y2="-92" stroke="${OL}" stroke-width="3"/>`;
  tras += hg(hd.back);
  const lf = wk == null ? [0, 0] : [Math.max(0, sw) * 18, Math.max(0, -sw) * 18];
  const perna = (sd) => { const a = Math.sin(o.legs + (sd > 0 ? Math.PI : 0)) * 24 + sd * 6; return `<g transform="rotate(${f1(a)} ${sd * 42} -46)"><rect x="${sd * 42 - 17}" y="-50" width="34" height="104" rx="17" fill="${c.skin}" ${stk(5.5)}/><ellipse cx="${sd * 42 + 7}" cy="60" rx="31" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/></g>`; };
  const pes = o.legs != null ? perna(-1) + perna(1) : `<ellipse cx="${f1(-42 + (wk == null ? 0 : sw * 8))}" cy="${f1(-17 - lf[0])}" rx="31" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/><ellipse cx="${f1(42 + (wk == null ? 0 : sw * 8))}" cy="${f1(-17 - lf[1])}" rx="31" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/>`;
  const corpo = torso(c) + `<ellipse cx="${f1(o.hx || 0)}" cy="-304" rx="74" ry="15" fill="#000" opacity="0.16"/>`;
  const om = c.costume === 'guerreiro' ? `<circle cx="-88" cy="-298" r="31" fill="url(#jzBronze)" ${stk(5.5)}/><circle cx="88" cy="-298" r="31" fill="url(#jzBronze)" ${stk(5.5)}/>` : '';
  const L = { sombra: o.noShadow ? '' : `<ellipse cx="${f1(o.x)}" cy="${f1(o.y + 2 * s)}" rx="${f1(118 * s)}" ry="${f1(19 * s)}" fill="#000" opacity="0.17"/>`,
    tras: wrap(up(tras)), pes: wrap(pes), corpo: wrap(up(corpo)), bracoL: wrap(up(aL)), bracoR: wrap(up(aR)), ombros: wrap(up(om)), cabeca: wrap(up(hg(hd.front))) };
  const bk = (a) => a && a.back, fr = (a) => a && a.front;
  L.tudo = L.sombra + L.tras + L.pes + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + L.corpo +
    (!bk(o.armL) && !fr(o.armL) ? L.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? L.bracoR : '') + L.ombros + L.cabeca + (fr(o.armL) ? L.bracoL : '') + (fr(o.armR) ? L.bracoR : '');
  return L;
}

// Boneco girado em torno da cintura (para tombar e cair): devolve as mesmas camadas do fig.
function figGira(o, rot, px, py) {
  const s = o.s || 1, L = fig({ ...o, x: 0, y: 190 * s, noShadow: true }), R = {};
  for (const k of Object.keys(L)) R[k] = L[k] ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${L[k]}</g>` : '';
  return R;
}

// ====================================================================== 3. cavalo e carro
// Cavalo de lado, olhando para a direita; cascos no chão em y = 0. gallop = fase do galope (null = parado).
function horse(o = {}) {
  const col = o.col || '#7A5A42', dk = shade(col, 0.72), far = shade(col, 0.82), crina = '#2E211A';
  const ph = o.gallop, run = ph != null, t = o.t || 0;
  const bob = run ? Math.sin(ph * 2) * 7 : Math.sin(t * 1.7) * 1.5;
  const nod = (run ? Math.sin(ph * 2 + 0.6) * 5 : Math.sin(t * 1.3) * 1.5) + (o.nod || 0);
  const leg = (hx, off, c) => {
    const a = run ? -Math.sin(ph + off) * 44 : 0, k = run ? Math.max(0, Math.cos(ph + off)) * 66 : 0;
    return `<g transform="translate(${hx} ${f1(-170 + bob)}) rotate(${f1(a)})"><rect x="-15" y="-8" width="30" height="96" rx="14" fill="${c}" ${stk(5)}/><g transform="translate(0 82) rotate(${f1(k)})"><rect x="-12" y="-8" width="24" height="84" rx="11" fill="${c}" ${stk(5)}/><path d="M -15 64 L 15 64 L 18 88 L -18 88 Z" fill="#2B2320" ${stk(4)}/></g></g>`;
  };
  const tw = run ? 0 : Math.sin(t * 2.2) * 10;
  let g = run
    ? `<path d="M -120 ${f1(-250 + bob)} C -190 ${f1(-286 + bob)} -250 ${f1(-262 + Math.sin(ph * 2) * 14)} -300 ${f1(-236 + Math.sin(ph * 2 + 1) * 20)}" fill="none" stroke="${OL}" stroke-width="36" stroke-linecap="round"/><path d="M -120 ${f1(-250 + bob)} C -190 ${f1(-286 + bob)} -250 ${f1(-262 + Math.sin(ph * 2) * 14)} -300 ${f1(-236 + Math.sin(ph * 2 + 1) * 20)}" fill="none" stroke="${crina}" stroke-width="25" stroke-linecap="round"/>`
    : `<path d="M -120 -248 C -176 -262 ${f1(-206 + tw)} -200 ${f1(-194 + tw * 1.6)} -112" fill="none" stroke="${OL}" stroke-width="36" stroke-linecap="round"/><path d="M -120 -248 C -176 -262 ${f1(-206 + tw)} -200 ${f1(-194 + tw * 1.6)} -112" fill="none" stroke="${crina}" stroke-width="25" stroke-linecap="round"/>`;
  g += leg(-98, Math.PI + 0.5, far) + leg(64, 0.5, far);
  const body = `M -128 -214 C -134 -276 -70 -290 0 -286 C 60 -286 114 -282 126 -232 C 136 -180 100 -146 30 -144 C -40 -140 -124 -150 -128 -214 Z`;
  g += `<g transform="translate(0 ${f1(bob)})"><path d="${body}" fill="${col}" ${stk(6)}/><path d="${body}" fill="url(#jzShBody)"/><path d="M -60 -150 C -20 -140 40 -140 80 -152" fill="none" stroke="${dk}" stroke-width="8" stroke-linecap="round" opacity="0.5"/></g>`;
  g += leg(-74, Math.PI, col) + leg(88, 0, col);
  // arreio: peitoral e barrigueira
  g += `<g transform="translate(0 ${f1(bob)})"><path d="M 10 -286 C 2 -230 4 -190 14 -146" fill="none" stroke="${OL}" stroke-width="17"/><path d="M 10 -286 C 2 -230 4 -190 14 -146" fill="none" stroke="#5A3A22" stroke-width="8"/>`;
  // pescoço e cabeça (balançam juntos)
  g += `<g transform="rotate(${f1(nod)} 96 -250)"><path d="M 58 -272 C 96 -332 130 -374 166 -398 L 216 -354 C 182 -320 152 -264 130 -206 Z" fill="${col}" ${stk(6)}/>`;
  g += `<path d="M 62 -272 C 84 -232 104 -200 128 -176" fill="none" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><path d="M 62 -272 C 84 -232 104 -200 128 -176" fill="none" stroke="#8C2F2F" stroke-width="15" stroke-linecap="round"/>` + [[72, -256], [90, -226], [110, -196]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#F2C24E"/>`).join('');
  g += `<path d="M 172 -404 L 174 -450 L 202 -414 Z" fill="${col}" ${stk(5)}/>`;
  g += `<path d="M 160 -404 C 186 -426 216 -412 228 -390 L 284 -334 C 298 -316 288 -296 268 -294 L 238 -296 C 208 -306 180 -330 166 -356 Z" fill="${col}" ${stk(6)}/><path d="M 256 -330 L 280 -338 C 298 -316 288 -296 268 -294 L 246 -296 Z" fill="${dk}"/>`;
  const mfl = run ? Math.sin(ph * 2) * 10 : 0;
  g += `<path d="M 178 -414 C 150 -404 ${f1(100 - mfl)} -372 ${f1(70 - mfl * 2)} -330 L ${f1(52 - mfl * 2)} -290 L 62 -274 C 84 -332 122 -384 162 -410 Z" fill="${crina}" ${stk(5)}/>`;
  g += `<circle cx="214" cy="-374" r="7.5" fill="${C.d1}"/><circle cx="212" cy="-377" r="2.4" fill="#fff"/><circle cx="277" cy="-314" r="3.6" fill="${C.d1}"/>`;
  g += `<path d="M 226 -392 L 252 -300 M 240 -342 L 268 -350" fill="none" stroke="#5A3A22" stroke-width="6" stroke-linecap="round"/>`;
  g += `</g></g>`;
  return o.rear ? `<g transform="rotate(${f1(-o.rear)} -84 0)">${g}</g>` : g;
}
// Carro de guerra de lado (frente para a direita); a roda toca o chão em (0, 0). Devolve as camadas.
function carro(o = {}) {
  const wood = '#8A6642', sp = o.spin || 0;
  let roda = `<circle cx="0" cy="-80" r="72" fill="none" stroke="${OL}" stroke-width="25"/><circle cx="0" cy="-80" r="72" fill="none" stroke="${wood}" stroke-width="13"/>`;
  if (o.fast) roda += `<circle cx="0" cy="-80" r="62" fill="${wood}" opacity="0.28"/>`;
  for (let k = 0; k < (o.fast ? 4 : 8); k++) { const a = sp + (k * Math.PI) / (o.fast ? 2 : 4), x = Math.cos(a) * 62, y = -80 + Math.sin(a) * 62; roda += `<line x1="0" y1="-80" x2="${f1(x)}" y2="${f1(y)}" stroke="${OL}" stroke-width="13"/><line x1="0" y1="-80" x2="${f1(x)}" y2="${f1(y)}" stroke="${wood}" stroke-width="6" opacity="${o.fast ? 0.6 : 1}"/>`; }
  roda += `<circle cx="0" cy="-80" r="17" fill="url(#jzBronze)" ${stk(5)}/>`;
  const box = 'M -92 -104 L 104 -104 C 150 -140 152 -210 140 -272 L 116 -276 C 120 -200 104 -168 60 -160 L -92 -160 Z';
  const caixa = `<path d="${box}" fill="${wood}" ${stk(6)}/><path d="${box}" fill="url(#jzShBody)"/><path d="M -92 -160 L 60 -160 C 104 -168 120 -200 116 -276" fill="none" stroke="#E4B750" stroke-width="8" stroke-linecap="round"/><path d="M -70 -132 L 80 -132" stroke="#6B4A33" stroke-width="6" stroke-linecap="round"/>` + [-60, -20, 20, 60].map((x) => `<circle cx="${x}" cy="-118" r="4.5" fill="#E4B750"/>`).join('');
  return { tras: `<g transform="translate(16 -6)" opacity="0.8">${roda.replace(new RegExp(wood, 'g'), '#6B4A33')}</g>`, frente: caixa + roda };
}
// Jeú no carro: cavalo, carro, condutor e rédeas. x, y = ponto em que a roda toca o chão.
function biga(o) {
  const ph = o.gallop, t = o.t || 0, run = ph != null, cb = run ? Math.sin(ph * 2 + 1) * 4 : 0;
  const car = carro({ spin: o.spin, fast: run && o.fast !== false });
  const rdo = o.rider || {}, aR = (rdo.armR && rdo.armR.to) || [150, -236];
  const rd = fig({ x: 16, y: -98 + cb, s: 0.62, noShadow: true, t, ...rdo, armR: { bend: 1, hand: 'fist', ...(rdo.armR || {}), to: aR } });
  const hand = [16 + aR[0] * 0.62, -98 + cb + aR[1] * 0.62], bit = [350 + 256, -306 + (run ? Math.sin(ph * 2 + 0.6) * 12 : 0)];
  const rein = `<path d="M ${f1(hand[0])} ${f1(hand[1])} Q ${f1((hand[0] + bit[0]) / 2)} ${f1((hand[1] + bit[1]) / 2 + (run ? 18 : 44))} ${f1(bit[0])} ${f1(bit[1])}" fill="none" ${stk(5)}/>`;
  const pole = `<line x1="104" y1="-116" x2="372" y2="-200" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="104" y1="-116" x2="372" y2="-200" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>`;
  const sombra = `<ellipse cx="20" cy="4" rx="150" ry="18" fill="#000" opacity="0.16"/><ellipse cx="350" cy="4" rx="170" ry="18" fill="#000" opacity="0.16"/>`;
  const inner = sombra + `<g transform="translate(0 ${f1(cb)})">${car.tras}</g>` + pole + G(350, 0, 1, horse({ gallop: ph, t, rear: o.rear, col: o.col, nod: o.nod })) + rein + rd.tudo + `<g transform="translate(0 ${f1(cb)})">${car.frente}</g>`;
  return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3(o.s * (o.flip ? -1 : 1))} ${r3(o.s)})">${inner}</g>`;
}
// Cachorro de rua de lado (olhando para a direita), em silhueta com contraluz.
function cao(o) {
  const c = o.col || '#17131B', rim = o.rim || '#4A3B48', t = o.t || 0, ph = o.walk;
  const lg = (x, off) => { const a = ph == null ? 0 : Math.sin(ph + off) * 26; return `<rect x="${x - 8}" y="-72" width="16" height="74" rx="8" fill="${c}" transform="rotate(${f1(a)} ${x} -70)"/>`; };
  const wag = Math.sin(t * 9) * 14 * (o.wag ?? 0.4);
  let g = lg(-52, 0) + lg(-34, Math.PI) + lg(40, Math.PI) + lg(58, 0);
  g += `<path d="M -70 -92 C -100 -112 ${f1(-112 + wag * 0.3)} -138 ${f1(-104 + wag)} -160" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`;
  g += `<path d="M -76 -84 C -80 -120 -40 -124 0 -120 C 40 -122 74 -124 78 -92 C 80 -64 40 -58 0 -60 C -40 -56 -74 -58 -76 -84 Z" fill="${c}"/><path d="M -60 -116 C -30 -124 30 -124 64 -116" fill="none" stroke="${rim}" stroke-width="5" stroke-linecap="round"/>`;
  const hd = o.head || 0;
  g += `<g transform="rotate(${f1(hd)} 62 -106)"><path d="M 50 -110 L 78 -150 C 96 -166 124 -160 132 -142 L 166 -132 C 176 -126 174 -112 162 -110 L 128 -106 C 110 -96 84 -92 64 -94 Z" fill="${c}"/><path d="M 84 -150 L 82 -184 L 106 -158 Z" fill="${c}"/><path d="M 82 -150 C 98 -164 122 -158 130 -144" fill="none" stroke="${rim}" stroke-width="4.5" stroke-linecap="round"/><circle cx="118" cy="-138" r="5.5" fill="${o.eye || '#F2C24E'}"/><circle cx="168" cy="-126" r="4" fill="#000"/>`;
  if (o.lick > 0) { const k = Math.sin(o.lick * Math.PI); g += `<path d="M 150 -112 C ${f1(160 + k * 14)} ${f1(-112 - k * 16)} ${f1(172 + k * 10)} ${f1(-124 - k * 14)} ${f1(166 + k * 4)} ${f1(-130 - k * 6)}" fill="none" stroke="#C4525E" stroke-width="9" stroke-linecap="round"/>`; }
  g += `</g>`;
  return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3(o.s * (o.flip ? -1 : 1))} ${r3(o.s)})">${g}</g>`;
}


// ====================================================================== 4. cenários e efeitos
function puff(x, y, r, op, t = 0, i = 0, c = '#EAD8BE') {
  return OP(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}"/><circle cx="${f1(x - r * 0.55 + Math.sin(t * 2 + i) * 4)}" cy="${f1(y + r * 0.2)}" r="${f1(r * 0.7)}" fill="${shade(c, 1.03)}"/><circle cx="${f1(x + r * 0.5)}" cy="${f1(y - r * 0.25)}" r="${f1(r * 0.6)}" fill="${shade(c, 0.96)}"/>`);
}
// rastro de poeira que nasce em (x, y) e fica para trás (dir = -1: para a esquerda)
function rastro(x, y, t, o = {}) {
  const n = o.n || 9, len = o.len || 520, k = o.s || 1, dir = o.dir || -1;
  let s = '';
  for (let i = 0; i < n; i++) { const a = ((t * (o.rate || 1.6) + i / n) % 1 + 1) % 1; s += puff(x + dir * a * len, y - a * 46 * k - Math.sin(i * 2.1) * 10, (26 + a * 86) * k, (1 - a) * 0.85, t, i, o.c); }
  return s;
}
// riscos de velocidade horizontais (o mundo passando)
function riscos(t, o = {}) {
  const r = rng(o.seed || 3), n = o.n || 10, sp = o.sp || 1900;
  let s = '';
  for (let i = 0; i < n; i++) { const y = (o.y0 || 300) + r() * ((o.y1 || 1200) - (o.y0 || 300)), w = 120 + r() * 260, x = ((((r() * 1700 - t * sp * (0.7 + r() * 0.6)) % 1700) + 1700) % 1700) - 300; s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(3 + r() * 4)}" rx="3" fill="${o.c || '#FFFFFF'}" opacity="${r3((o.op || 0.5) * (0.4 + r() * 0.6))}"/>`; }
  return s;
}
// linhas de impacto saindo do centro (grito)
function raios(t, cx, cy, o = {}) {
  const r = rng(Math.floor(t * 15) + (o.seed || 0)), n = o.n || 16;
  let s = '';
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + r() * 0.3, r0 = (o.r0 || 560) + r() * 120, r1 = r0 + 260 + r() * 300, w = 0.016 + r() * 0.02; s += `<path d="M ${f1(cx + Math.cos(a - w) * r1)} ${f1(cy + Math.sin(a - w) * r1)} L ${f1(cx + Math.cos(a) * r0)} ${f1(cy + Math.sin(a) * r0)} L ${f1(cx + Math.cos(a + w) * r1)} ${f1(cy + Math.sin(a + w) * r1)} Z" fill="${o.c || '#FFFFFF'}" opacity="${o.op || 0.5}"/>`; }
  return s;
}
function ciscos(t, x, y, w, h, n, seed, cor = '#FFF4DA') {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) { const px = x + ((r() * w + Math.sin(t * 0.7 + i) * 30) % w), py = y + (((r() * h - t * (8 + r() * 14)) % h) + h) % h; s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(2 + r() * 3)}" fill="${cor}" opacity="${r3(0.3 + 0.5 * r())}"/>`; }
  return s;
}
function passaros(t, n, y0, seed, cor = '#3A2F2A') {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) { const sp = 40 + r() * 50, x = ((r() * 1400 + t * sp) % 1400) - 160, y = y0 + r() * 220 + Math.sin(t * 2 + i) * 10, fl = Math.sin(t * 9 + i * 2) * 8, k = 0.7 + r() * 0.6; s += `<path d="M ${f1(x - 16 * k)} ${f1(y - fl * k)} Q ${f1(x - 6 * k)} ${f1(y - 8 * k)} ${f1(x)} ${f1(y)} Q ${f1(x + 6 * k)} ${f1(y - 8 * k)} ${f1(x + 16 * k)} ${f1(y - fl * k)}" fill="none" stroke="${cor}" stroke-width="${f1(4 * k)}" stroke-linecap="round"/>`; }
  return s;
}
function palmeira(x, base, s, t, tone = {}) {
  const trunk = tone.trunk || '#9C7350', leaf = tone.leaf || '#6E8A4A', leafDk = shade(leaf, 0.8), ol = tone.ol || OL;
  let g = '';
  for (let i = 0; i < 7; i++) g += `<path d="M ${-14 + i * 1.5} ${-i * 46} L ${14 + i * 1.5} ${-i * 46} L ${12 + (i + 1) * 1.5} ${-(i + 1) * 46} L ${-12 + (i + 1) * 1.5} ${-(i + 1) * 46} Z" fill="${shade(trunk, i % 2 ? 0.9 : 1)}" ${stk(4, ol)}/>`;
  const sw = Math.sin(t * 1.6) * 5;
  [[-170, 50], [-116, -6], [-42, -44], [42, -44], [116, -6], [170, 50]].forEach(([dx, dy], i) => { const ex = dx + sw, ey = dy - 282; g += `<path d="M 10 -322 Q ${f1(dx * 0.5)} ${f1(-384 + dy * 0.3)} ${f1(ex)} ${f1(ey)} Q ${f1(dx * 0.55)} ${f1(-350 + dy * 0.2)} 10 -316 Z" fill="${i % 2 ? leaf : leafDk}" ${stk(4, ol)}/>`; });
  return G(x, base, s, g);
}
// muro de pedra: blocos de tamanho variado, um ou outro mais claro ou rachado, sem linha demais
function muro(x0, y0, x1, y1, pal, seed, hBloco = 78) {
  const r = rng(seed);
  let s = rect(x0, y0, x1 - x0, y1 - y0, pal.base);
  for (let y = y0, row = 0; y < y1; y += hBloco, row++) {
    let x = x0 - (row % 2) * 90 - r() * 50;
    while (x < x1) {
      const w = 150 + r() * 130, q = r();
      if (q < 0.34) s += `<rect x="${f1(x + 5)}" y="${f1(y + 5)}" width="${f1(w - 10)}" height="${hBloco - 10}" rx="10" fill="${shade(pal.base, q < 0.17 ? 0.94 : 1.05)}"/>`;
      s += `<path d="M ${f1(x)} ${f1(y)} L ${f1(x)} ${f1(y + hBloco)}" stroke="${pal.line}" stroke-width="4" opacity="0.75"/>`;
      if (r() < 0.07) s += `<path d="M ${f1(x + w * 0.4)} ${f1(y + 8)} l 10 18 l -8 14 l 12 20" stroke="${pal.line}" stroke-width="3.5" fill="none"/>`;
      x += w;
    }
    s += `<path d="M ${x0} ${f1(y)} L ${x1} ${f1(y)}" stroke="${pal.line}" stroke-width="4" opacity="0.75"/>`;
  }
  return s;
}
const MURO = { base: '#E2CBB0', line: '#B79B7A' }, MURO_N = { base: '#5A4A52', line: '#33272F' };
function bandeira(x, y, h, t, cor, faixa = '#E4B750') {
  const w = 96, wav = (k) => Math.sin(t * 3 + k) * 8;
  return `<line x1="${x}" y1="${y - 30}" x2="${x}" y2="${y + h + 10}" ${stk(9)}/>` +
    `<path d="M ${x} ${y} L ${f1(x + w)} ${f1(y + wav(0))} L ${f1(x + w + wav(1))} ${f1(y + h * 0.5)} L ${f1(x + w)} ${f1(y + h + wav(2))} L ${f1(x + w / 2)} ${f1(y + h - 30)} L ${x} ${y + h} Z" fill="${cor}" ${stk(5.5)}/>` +
    `<path d="M ${x + 14} ${y + 28} L ${f1(x + w - 14)} ${f1(y + 28 + wav(0) * 0.6)}" stroke="${faixa}" stroke-width="11" stroke-linecap="round"/><circle cx="${x}" cy="${y - 34}" r="11" fill="url(#jzGold)" ${stk(4)}/>`;
}
function cortina(x, y, w, h, t, cor, side = 1) {
  const sway = Math.sin(t * 1.3) * 12;
  let s = `<path d="M ${x} ${y} L ${x + w} ${y} C ${f1(x + w * 0.8 + sway)} ${y + h * 0.4} ${f1(x + w * 0.5 + sway)} ${y + h * 0.7} ${f1(x + w * 0.55 + sway * 1.5)} ${y + h} L ${x} ${y + h} Z" fill="${cor}" ${stk(5.5)}/>`;
  for (let i = 1; i < 4; i++) s += `<path d="M ${f1(x + w * i * 0.18)} ${y + 10} Q ${f1(x + w * i * 0.16 + sway * 0.5)} ${y + h * 0.6} ${f1(x + w * i * 0.14 + sway)} ${y + h - 10}" stroke="${shade(cor, 0.8)}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  return side < 0 ? flipX(x + w / 2, s) : s;
}
function lamparina(x, y, s, t, apagada = 0) {
  const fl = 1 + Math.sin(t * 17) * 0.08 + Math.sin(t * 7.3) * 0.06, k = 1 - apagada;
  return OP(0.75 * k, `<circle cx="${x}" cy="${f1(y - 60 * s)}" r="${f1(190 * s * fl)}" fill="url(#jzGlow)"/>`) + G(x, y, s,
    `<path d="M -60 0 Q -60 -36 0 -36 Q 70 -36 92 -22 L 60 -10 Q 50 0 30 0 Z" fill="url(#jzBronze)" ${stk(5)}/><ellipse cx="0" cy="-36" rx="34" ry="9" fill="#8F6226" ${stk(4)}/>` +
    (k > 0.05 ? `<path d="M 86 -24 C 72 ${f1(-60 * fl * k)} 98 ${f1(-86 * fl * k)} 94 ${f1(-114 * fl * k)} C 114 ${f1(-82 * fl * k)} 112 -50 98 -24 Z" fill="#FFB43C" ${stk(4)}/><path d="M 91 -30 C 87 ${f1(-52 * k)} 97 ${f1(-64 * k)} 95 ${f1(-78 * k)} C 105 ${f1(-62 * k)} 103 -44 97 -30 Z" fill="#FFF0B3"/>` : ''));
}
function potinho(x, y, s, rot = 0) {
  return G(x, y, s, `<path d="M -26 0 Q -34 -42 -16 -54 L 16 -54 Q 34 -42 26 0 Z" fill="#2F5E6E" ${stk(5)}/><path d="M -26 0 Q -34 -42 -16 -54 L 16 -54 Q 34 -42 26 0 Z" fill="url(#jzShBody)"/><rect x="-20" y="-68" width="40" height="16" rx="5" fill="url(#jzGold)" ${stk(4)}/><path d="M -22 -30 L 22 -30" stroke="#F2C24E" stroke-width="5"/>`, rot);
}
// cidade de Jezreel ao longe, no alto do morro, com a torre da sentinela (2 Reis 9:17)
