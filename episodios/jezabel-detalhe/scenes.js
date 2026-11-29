// A morte de Jezabel (2 Reis 9:22-37): episódio de teste do padrão de detalhe.
// Mesmo roteiro e mesma narração do morte-de-jezabel (com 1 s de pausa depois de "E eles jogaram.").
// Referência de acabamento: OverSimplified (boneco simples que atua, cenário com profundidade, cortes
// no ritmo da fala). O que é nosso: traço de tinta, olho de ponto, paleta e legenda.
//
// Como está montado:
//   1. base: tempo, curvas e chaves (kf)
//   2. boneco: UM desenho só para close e plano aberto (fig), com cabeça, corpo, braços com cotovelo
//      (arm) e boca que abre no ritmo da narração (BOCA, no data.js)
//   3. cavalo e carro
//   4. cenários e efeitos
//   5. cenas e linha do tempo
// As peças ficam aqui enquanto é teste; aprovado o padrão, sobem para o lib.js.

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

const LOCAL_DEFS = `<defs>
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
const out = (svg, o = {}) => ({ svg: LOCAL_DEFS + svg + vig(o.vig ?? 1), html: '' });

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
function head(o) {
  const sk = o.skin, hc = o.hair || '#191919', dy = o.faceDy || 0, bc = o.browCol || shade(hc, 0.75);
  const lk = o.look || [0, 0], lx = lk[0] * 13, ly = lk[1] * 9;
  const blA = Array.isArray(o.blink) ? o.blink : [o.blink || 0, o.blink || 0], wide = o.wide || 0, lid = o.lid || 0, liner = o.liner || [0, 0];
  const ht = o.hairType;
  let back = '', g = '';
  // ---- o que fica atrás da cabeça
  if (ht === 'jez') back += `<g transform="skewX(${f1(o.sway || 0)})"><path d="M -106 -30 C -126 -150 126 -150 106 -30 C 120 60 138 150 148 232 Q 100 258 52 240 Q 0 264 -52 240 Q -100 258 -148 232 C -138 150 -120 60 -106 -30 Z" fill="${hc}" ${stk(6)}/><path d="M -120 110 Q -114 175 -124 220 M 120 110 Q 114 175 124 220 M -86 150 Q -82 200 -88 236 M 86 150 Q 82 200 88 236" fill="none" stroke="#4A4A5A" stroke-width="5" stroke-linecap="round" opacity="0.55"/></g>`;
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
  return { back, front: g };
}

// Braço de dois ossos: do ombro S à mão T, com o cotovelo dobrando para o lado "bend" (1 ou -1).
// a: bend, hand ('mitt' | 'point' | 'fist' | 'open'), prop (x, y, ângulo) => svg, w
function arm(S, T, c, a = {}) {
  const L1 = a.l1 || 92, L2 = a.l2 || 88, W_ = a.w || 46;
  let dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy);
  const dmax = L1 + L2 - 1; if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; } if (d < 14) d = 14;
  const A = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), base = Math.atan2(dy, dx);
  let dir = a.bend ?? 'fora';
  if (typeof dir !== 'number') { const fora = (Math.cos(base + A) - Math.cos(base - A)) * (S[0] < 0 ? -1 : 1) > 0 ? 1 : -1; dir = dir === 'dentro' ? -fora : fora; }
  const ang = base + dir * A;
  const El = [S[0] + L1 * Math.cos(ang), S[1] + L1 * Math.sin(ang)], Hn = [S[0] + dx, S[1] + dy];
  const fa = Math.atan2(Hn[1] - El[1], Hn[0] - El[0]), sl = c.bare ? c.skin : c.sleeve || shade(c.robe, 0.84);
  const ln = (p, q, col, w) => `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="${col}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
  const Wr = [Hn[0] - Math.cos(fa) * 12, Hn[1] - Math.sin(fa) * 12];
  let g = ln(S, El, OL, W_ + 12) + ln(El, Wr, OL, W_ - 5 + 12) + ln(S, El, sl, W_) + ln(El, Wr, sl, W_ - 5);
  if (!c.bare) { const cu = [Hn[0] - Math.cos(fa) * 30, Hn[1] - Math.sin(fa) * 30], nx = -Math.sin(fa), ny = Math.cos(fa), hw = (W_ - 5) / 2 - 2; g += `<line x1="${f1(cu[0] - nx * hw)}" y1="${f1(cu[1] - ny * hw)}" x2="${f1(cu[0] + nx * hw)}" y2="${f1(cu[1] + ny * hw)}" stroke="${c.trim || shade(sl, 0.75)}" stroke-width="9"/>`; }
  return g + hand(Hn, fa, c.skin, a.hand || 'mitt', a);
}
function hand(Hn, fa, skin, kind, a = {}) {
  const [x, y] = Hn, cx = Math.cos(fa), sy = Math.sin(fa), side = a.thumb ?? 1;
  const cap = (x0, y0, x1, y1, w) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="${w + 10}" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${skin}" stroke-width="${w}" stroke-linecap="round"/>`;
  let g = '';
  if (a.prop && a.propBack) g += a.prop(x, y, fa);
  if (kind === 'point') g += cap(x, y, x + cx * 46, y + sy * 46, 13);
  if (kind === 'open') for (let k = -1.5; k <= 1.5; k++) { const an = fa + k * 0.34; g += cap(x, y, x + Math.cos(an) * 38, y + Math.sin(an) * 38, 9); }
  if (kind !== 'fist') g += `<circle cx="${f1(x - sy * side * 17 - cx * 2)}" cy="${f1(y + cx * side * 17 - sy * 2)}" r="10" fill="${skin}" ${stk(5)}/>`;
  g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="23" fill="${skin}" ${stk(5.5)}/>`;
  if (kind === 'fist') g += `<path d="M ${f1(x + cx * 10 - sy * 10)} ${f1(y + sy * 10 + cx * 10)} l ${f1(cx * 9)} ${f1(sy * 9)} M ${f1(x + cx * 13)} ${f1(y + sy * 13)} l ${f1(cx * 9)} ${f1(sy * 9)} M ${f1(x + cx * 10 + sy * 10)} ${f1(y + sy * 10 - cx * 10)} l ${f1(cx * 9)} ${f1(sy * 9)}" fill="none" ${stk(3.5)} opacity="0.55"/>`;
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

// Personagens
const JEZ = { skin: '#C98E5E', hair: '#17151A', hairType: 'jez', earrings: true, robe: '#8E2F45', trim: '#E4B750', costume: 'rainha', shoe: '#6B2434', gems: ['#BB515E', '#2383E2'] };
const JEU = { skin: '#B37B50', hair: '#2A1D16', hairType: null, beard: true, helmet: true, faceDy: 10, robe: '#5E6B4C', costume: 'guerreiro', cloak: '#8C2F2F', bow: true, sleeve: '#4E5A40', trim: '#C9A45A', browW: 11, shoe: '#4A3222' };
const SERVO = (i) => ({ skin: ['#A86B3C', '#E0AC69', '#8D5524'][i % 3], hair: '#2F2622', hairType: 'cloth', cloth: ['#E8DFD3', '#D8CBBB', '#EFE6DA'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], robe: ['#D9CEC0', '#C9BBAE', '#E3D9CC'][i % 3], sash: ['#9C8268', '#7B8A6A', '#A2653F'][i % 3], costume: 'servo', shoe: '#6B4A33' });
const ELIAS = { skin: '#A86B3C', hair: '#4A3426', hairType: 'wild', beard: true, beardLen: 26, robe: '#8A6A4A', costume: 'profeta', shoe: '#4A3222' };
const ACABE = { skin: '#C68B59', hair: '#2F2622', hairType: 'short', beard: true, robe: '#4B3A6B', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#2383E2', '#BB515E'], shoe: '#3A2A4A' };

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
  const rd = fig({ x: 16, y: -98 + cb, s: 0.62, c: JEU, noShadow: true, t, ...rdo, armR: { bend: 1, hand: 'fist', ...(rdo.armR || {}), to: aR } });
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
function jezreel(x, y, s, t, o = {}) {
  const w = o.wall || '#EFE3D0', sh = o.shade || '#D6C4A8', ol = o.ol || OL;
  let g = `<path d="M -330 20 C -220 -60 220 -60 330 20 Z" fill="${o.hill || '#C79A6E'}" ${stk(5, ol)}/>`;
  [[-200, 120, 110], [-96, 170, 96], [0, 210, 120], [116, 150, 100]].forEach(([hx, hh, hw]) => { g += rect(hx, -hh - 40, hw, hh, w, stk(5, ol)) + rect(hx + hw * 0.64, -hh - 37.5, hw * 0.36 - 2.5, hh - 2.5, sh) + rect(hx + hw * 0.2, -hh - 12, 16, 22, '#7B7471', `rx="4"`); });
  g += rect(-270, -140, 540, 100, w, stk(5, ol)) + rect(120, -137.5, 147.5, 95, sh);
  for (let i = 0; i < 12; i++) g += rect(-270 + i * 46, -164, 26, 26, i > 8 ? sh : w, stk(5, ol));
  g += rect(200, -330, 74, 290, w, stk(5, ol)) + rect(246, -327.5, 25.5, 285, sh) + [0, 1, 2].map((i) => rect(196 + i * 30, -352, 20, 24, w, stk(4, ol))).join('');
  g += `<path d="M -46 -40 L -46 -92 C -46 -128 46 -128 46 -92 L 46 -40 Z" fill="#5A4636" ${stk(5, ol)}/>`;
  g += bandeira(-150, -250, 60, t, '#8E2F45') + bandeira(60, -290, 60, t + 1, '#8E2F45');
  return G(x, y, s, g);
}

// ====================================================================== 5. cenas
// ------------------------------------------------------------------ 1. o salão dela e a corrida do Jeú
function salao(t) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#7C3A3C"/>`;
  // padrão discreto da parede
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { const x = c * 150 - (r % 2) * 75 - 40, y = 300 + r * 100; s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="#8A4444" opacity="0.7"/>`; }
  s += `<rect x="-300" y="-200" width="1700" height="440" fill="#5A282E"/><rect x="-300" y="226" width="1700" height="30" fill="url(#jzGold)" ${stk(4.5)}/>`;
  // janela em arco à esquerda, com o céu da tarde, e a luz que entra
  s += `<path d="M 96 900 L 96 520 A 130 130 0 0 1 356 520 L 356 900 Z" fill="url(#jzSkyGold)" ${stk(8)}/><circle cx="226" cy="600" r="46" fill="#FFF3C4" opacity="0.9"/><rect x="74" y="894" width="304" height="32" rx="8" fill="#B9894A" ${stk(6)}/>`;
  s += `<path d="M 100 540 L 352 540 L 760 1960 L 20 1960 Z" fill="url(#jzBeam)" opacity="0.5"/>`;
  // colunas
  [[-10, 0], [1090, 1]].forEach(([x]) => { s += `<rect x="${x - 62}" y="256" width="124" height="900" fill="#C9A77E" ${stk(7)}/><rect x="${x + 14}" y="259.5" width="44.5" height="893" fill="#000" opacity="0.14"/><rect x="${x - 84}" y="250" width="168" height="46" rx="10" fill="#B9894A" ${stk(6)}/><rect x="${x - 84}" y="1110" width="168" height="50" rx="10" fill="#B9894A" ${stk(6)}/>` + [-30, 0, 30].map((d) => `<line x1="${x + d}" y1="300" x2="${x + d}" y2="1106" stroke="#A98A62" stroke-width="5"/>`).join(''); });
  // piso em perspectiva
  s += `<rect x="-300" y="1156" width="1700" height="900" fill="url(#jzPiso)"/><line x1="-300" y1="1156" x2="1400" y2="1156" ${stk(7)}/>`;
  for (let i = -4; i <= 14; i++) s += `<line x1="${540 + (i - 5) * 150}" y1="1156" x2="${540 + (i - 5) * 520}" y2="2000" stroke="#22141A" stroke-width="4" opacity="0.6"/>`;
  [1220, 1320, 1470, 1700].forEach((y) => { s += `<line x1="-300" y1="${y}" x2="1400" y2="${y}" stroke="#22141A" stroke-width="4" opacity="0.6"/>`; });
  // tapete que vem do estrado até a câmera
  s += `<path d="M 380 1276 L 700 1276 L 980 2000 L 100 2000 Z" fill="#8E2F45" ${stk(6)}/><path d="M 410 1276 L 440 1276 L 250 2000 L 180 2000 Z M 640 1276 L 670 1276 L 900 2000 L 830 2000 Z" fill="#E4B750" opacity="0.85"/>`;
  // trono no estrado, com o encosto alto
  s += `<path d="M 250 1240 L 830 1240 L 800 1160 L 280 1160 Z" fill="#8A6642" ${stk(7)}/><rect x="230" y="1236" width="620" height="40" rx="8" fill="#6B4A33" ${stk(7)}/>`;
  s += `<path d="M 330 1160 L 330 520 C 330 400 750 400 750 520 L 750 1160 Z" fill="url(#jzGold)" ${stk(8)}/><path d="M 372 1160 L 372 540 C 372 452 708 452 708 540 L 708 1160 Z" fill="#8E2F45" ${stk(6)}/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) s += `<circle cx="${450 + c * 90}" cy="${560 + r * 110}" r="8" fill="#6B2434"/>`;
  s += `<circle cx="540" cy="424" r="34" fill="url(#jzGold)" ${stk(6)}/><circle cx="540" cy="424" r="14" fill="#2383E2" ${stk(4)}/>`;
  s += `<rect x="296" y="900" width="70" height="264" rx="14" fill="url(#jzGold)" ${stk(7)}/><rect x="714" y="900" width="70" height="264" rx="14" fill="url(#jzGold)" ${stk(7)}/><circle cx="331" cy="900" r="38" fill="url(#jzGold)" ${stk(7)}/><circle cx="749" cy="900" r="38" fill="url(#jzGold)" ${stk(7)}/>`;
  s += ciscos(t, 60, 560, 620, 1100, 22, 4);
  // ela, entediada, olhando as unhas; a buzina da sentinela (1,15 s) faz os dois olharem para a janela
  const tb = 1.12, olha = E.out(prog(t, tb, tb + 0.14)), baixa = E.inOut(prog(t, tb + 0.1, tb + 0.45));
  const dedos = Math.sin(t * 7) * 6 * (1 - olha);
  const jz = fig({ x: 540, y: 1248, s: 1.42, c: JEZ, t, tilt: lerp(6, -5, olha), hy: Math.sin(t * 2) * 2, bob: Math.sin(t * 2) * 2,
    face: { look: [lerp(0.55, -1, olha), lerp(0.6, -0.35, olha)], lid: lerp(0.5, 0, olha), curve: -0.2, brow: [[lerp(0, -0.2, olha), lerp(0, 0.9, olha)], [lerp(-0.3, -0.2, olha), lerp(0.5, 0.9, olha)]], blink: piscar(t, 0.9) * (1 - olha), ear: -olha * 14 * Math.max(0, 1 - prog(t, tb, tb + 0.6)) },
    armR: { to: [lerp(70, 108, baixa), lerp(-262 + dedos * 0.3, -140, baixa)], hand: 'open', front: true }, armL: { to: [-112, -176] } });
  // o servo com o abano de palma (para quando ouve a buzina)
  const ab = Math.sin(t * 4.2) * 9 * (1 - olha) - 4 * olha;
  const sv = fig({ x: 905, y: 1226, s: 1.12, c: SERVO(0), t, face: { look: [lerp(-0.5, -1, olha), lerp(0, -0.3, olha)], wide: olha * 0.6, brow: [[0, olha * 0.6], [0, olha * 0.6]], curve: 0, blink: piscar(t, 2.3) * (1 - olha) },
    armL: { to: [-116 + ab * 0.6, -300], front: true }, armR: { to: [-40 + ab * 0.6, -220], bend: 'dentro', front: true } });
  const leque = `<g transform="translate(${f1(905 - 80 * 1.12)} ${f1(1226 - 262 * 1.12)}) rotate(${f1(-18 + ab)})"><line x1="0" y1="120" x2="0" y2="-330" ${stk(17)}/><line x1="0" y1="120" x2="0" y2="-330" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/><path d="M 0 -310 C -150 -330 -190 -470 -110 -560 C -60 -610 60 -610 110 -560 C 190 -470 150 -330 0 -310 Z" fill="#7E9A54" ${stk(7)}/><path d="M 0 -316 L 0 -590 M 0 -340 L -110 -470 M 0 -340 L 110 -470 M 0 -400 L -86 -540 M 0 -400 L 86 -540" fill="none" stroke="#5F7A3E" stroke-width="6" stroke-linecap="round"/></g>`;
  s += sv.sombra + sv.tras + sv.pes + sv.corpo + sv.ombros + sv.cabeca + leque + sv.bracoL + sv.bracoR;
  s += jz.tudo;
  // a coroa, por enquanto, na almofada ao lado
  s += `<path d="M 96 1236 C 96 1196 244 1196 244 1236 C 244 1262 96 1262 96 1236 Z" fill="#2383E2" ${stk(6)}/>` + G(170, 1208, 0.9, crownSvg(JEZ.gems, 0.5 + 0.5 * Math.sin(t * 3)));
  return cam(s, 540, 900, 1.0 + 0.045 * prog(t, 0, 2));
}
function corrida(t, t0) {
  const u = prog(t, t0, at(1)), ph = t * 15;
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyGold)"/>`;
  s += `<circle cx="800" cy="600" r="330" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="800" cy="600" r="74" fill="#FFF6D6"/>`;
  s += cloud(((180 - t * 30) % 1500 + 1500) % 1500 - 200, 330, 1.0, '#FFF4E4', '#EBCFB0') + cloud(((900 - t * 22) % 1500 + 1500) % 1500 - 200, 230, 0.7, '#FFF4E4', '#EBCFB0');
  s += hills(940, 90, 0.0028, 41, '#DDB58C', t * 60) + jezreel(lerp(1010, 850, u), 970, lerp(0.46, 0.6, u), t) + hills(1040, 60, 0.0042, 43, '#CFA273', t * 140);
  s += passaros(t, 4, 330, 7);
  // palmeiras do meio do caminho passando
  for (let i = 0; i < 4; i++) { const x = (((i * 520 + 200 - t * 620) % 2080) + 2080) % 2080 - 400; s += palmeira(x, 1130, 0.62 + (i % 2) * 0.1, t + i); }
  // chão: estrada com marcas passando depressa
  s += `<rect x="-300" y="1110" width="1700" height="900" fill="url(#jzAreia)"/><rect x="-300" y="1150" width="1700" height="120" fill="#F0E0C2"/><line x1="-300" y1="1110" x2="1400" y2="1110" stroke="#B89870" stroke-width="5"/>`;
  s += riscos(t, { seed: 5, n: 12, y0: 1160, y1: 1262, sp: 2600, c: '#CDB088', op: 0.9 }) + riscos(t, { seed: 9, n: 8, y0: 1300, y1: 1880, sp: 3300, c: '#C2A27A', op: 0.7 });
  // Jeú "guia como louco" (2 Reis 9:20): inclinado, capa ao vento, chicote
  const chic = Math.sin(t * 9);
  const bx = 250 + Math.sin(t * 2.2) * 14, by = 1212;
  s += rastro(bx - 70, by - 30, t, { n: 10, len: 600, s: 1.2, rate: 2.2 });
  s += biga({ x: bx, y: by, s: 1.1, gallop: ph, spin: t * 26, t,
    rider: { lean: 7, cloakWind: 0.9, face: { brow: [[1, 0], [1, 0]], open: 0.5 + 0.3 * Math.sin(t * 8), mw: 30, look: [0.8, 0], plume: -14 + Math.sin(t * 20) * 4 }, armR: { to: [150, -240] },
      armL: { to: [-150 + chic * 30, -470 + Math.abs(chic) * 30], hand: 'fist', back: true, l1: 104, l2: 100, prop: (x, y) => `<path d="M ${f1(x)} ${f1(y)} q ${f1(-40 + chic * 70)} ${f1(-170)} ${f1(-250 + chic * 80)} ${f1(-120 + chic * 110)}" fill="none" ${stk(6)}/>` } } });
  s += riscos(t, { seed: 13, n: 9, y0: 420, y1: 1080, sp: 2100, op: 0.45 });
  // mato em primeiro plano, borrado de tão depressa
  let mato = '';
  for (let i = 0; i < 5; i++) { const x = (((i * 460 - t * 3600) % 2300) + 2300) % 2300 - 500; mato += `<path d="M ${f1(x)} 1960 q 30 -200 -30 -330 q 90 110 110 330 q 30 -180 100 -260 q -30 140 -10 260 Z" fill="#7E8A4A"/>`; }
  s += `<g filter="url(#jzBlurH)" opacity="0.9">${mato}</g>`;
  const gb = Math.sin(ph * 2) * 5;
  return cam(s, 540, 1000, 1.0 + 0.05 * u, 0, gb);
}
function scAbertura(t) {
  const tw = wordTime(0, 'quando') - 0.16, p = prog(t, tw, tw + 0.26);
  if (p <= 0) return out(salao(t));
  if (p >= 1) return out(corrida(t, tw));
  // panorâmica rápida: o salão sai pela esquerda e a estrada entra pela direita
  const off = E.inOut(p) * 1500;
  return out(`<rect width="${W}" height="${H}" fill="#C89468"/><g filter="url(#jzBlurH)"><g transform="translate(${f1(-off)} 0)">${salao(t)}</g><g transform="translate(${f1(1500 - off)} 0)">${corrida(t, tw)}</g></g>`);
}

// ------------------------------------------------------------------ 2. o espelho: pintou os olhos, arrumou o cabelo, foi pra janela
// O que o espelho reflete: o quarto atrás dela (desfocado). Volta vazio no fim do vídeo.
function quartoReflexo(t, noite = 0) {
  let s = rect(-200, -200, 1500, 2400, noite ? '#3A2530' : '#8A4A44');
  s += rect(120, 300, 620, 900, noite ? '#3E1C28' : '#7E2E36', stk(8));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const x = 200 + c * 150, y = 400 + r * 140; s += `<path d="M ${x} ${y - 44} L ${x + 44} ${y} L ${x} ${y + 44} L ${x - 44} ${y} Z" fill="${noite ? '#4A2A38' : (r + c) % 2 ? '#A2464C' : '#C68A3A'}"/>`; }
  s += `<path d="M 800 1500 L 800 560 A 150 150 0 0 1 1100 560 L 1100 1500 Z" fill="${noite ? '#2A2F52' : 'url(#jzSkyGold)'}" ${stk(8)}/>`;
  if (noite) s += `<circle cx="930" cy="640" r="44" fill="#F3EBD2"/><circle cx="950" cy="628" r="40" fill="#2A2F52"/>`;
  else s += `<circle cx="300" cy="1000" r="330" fill="url(#jzGlow)" opacity="0.5"/>`;
  return `<g filter="url(#jzBlur7)">${s}</g>`;
}
const VIDRO = 'M 70 2000 L 70 560 A 470 470 0 0 1 1010 560 L 1010 2000 Z';
function moldura() {
  let s = `<path fill-rule="evenodd" d="M -20 -20 L 1100 -20 L 1100 2000 L -20 2000 Z ${VIDRO}" fill="url(#jzBronze)"/><path fill-rule="evenodd" d="M -20 -20 L 1100 -20 L 1100 2000 L -20 2000 Z ${VIDRO}" fill="#3A2214" opacity="0.35"/>`;
  s += `<path d="${VIDRO}" fill="none" ${stk(12)}/><path d="M 44 2000 L 44 560 A 496 496 0 0 1 1036 560 L 1036 2000" fill="none" stroke="#F2C24E" stroke-width="7" opacity="0.8"/>`;
  for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI; s += `<circle cx="${f1(540 + Math.cos(a) * 520)}" cy="${f1(560 + Math.sin(a) * 520)}" r="11" fill="url(#jzGold)" ${stk(4)}/>`; }
  for (let y = 640; y < 1960; y += 120) s += `<circle cx="20" cy="${y}" r="11" fill="url(#jzGold)" ${stk(4)}/><circle cx="1060" cy="${y}" r="11" fill="url(#jzGold)" ${stk(4)}/>`;
  return s;
}
const brilhoVidro = `<clipPath id="jzVd"><path d="${VIDRO}"/></clipPath><g clip-path="url(#jzVd)"><path d="M 60 1100 L 520 80 L 640 80 L 180 1100 Z M 700 1500 L 1010 800 L 1010 960 L 770 1500 Z" fill="#FFFFFF" opacity="0.07"/></g>`;
function scEspelho(t) {
  const T0 = at(1), [p1, p2, p3] = SEGS[1][3];
  const tSai = p3[0] + 0.45;
  if (t < tSai) {
    // --- o pincel de kohl: a mão direita pinta um olho, a esquerda pinta o outro
    const pinc = (dx) => (x, y) => `<line x1="${f1(x - dx * 4)}" y1="${f1(y - 4)}" x2="${f1(x - dx * 46)}" y2="${f1(y - 46)}" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><line x1="${f1(x - dx * 4)}" y1="${f1(y - 4)}" x2="${f1(x - dx * 44)}" y2="${f1(y - 44)}" stroke="#2A2030" stroke-width="7" stroke-linecap="round"/>`;
    const tipR = kf2(t, [[T0, [200, -30]], [4.24, [20, -402], EZ.snap], [4.56, [72, -422], E.inOut], [4.62, [78, -408], E.out], [4.92, [240, -20], E.in]]);
    const tipL = kf2(t, [[4.46, [-240, -20]], [4.70, [-20, -402], EZ.snap], [5.00, [-72, -422], E.inOut], [5.08, [-78, -400], E.out], [5.4, [-240, -20], E.in]]);
    const lin = [E.out(prog(t, 4.70, 5.00)), E.out(prog(t, 4.24, 4.56))];
    const fecha = [kf(t, [[4.6, 0], [4.68, 0.85], [5.02, 0.85], [5.1, 0]]), kf(t, [[4.12, 0], [4.2, 0.85], [4.58, 0.85], [4.66, 0]])];
    const pisca2 = Math.max(kf(t, [[5.14, 0], [5.19, 1], [5.25, 0], [5.31, 1], [5.38, 0]]), t > 6.7 ? piscar(t, 0.4) : 0);
    // --- as mãos ajeitam o cabelo e depois trazem a coroa
    const tC = p2[0] + 0.42, tL = tC + 0.46;                       // pega a coroa; a coroa pousa
    const cy = kf(t, [[tC, 150], [tC + 0.3, -524, EZ.snap], [tL, -488, E.in]]);
    const maos = (sx) => kf2(t, [[5.4, [sx * 286, 26]], [p2[0] + 0.1, [sx * 128, -392], EZ.snap], [p2[0] + 0.36, [sx * 152, -236], E.inOut], [tC, [sx * 78, 160], E.in], [tC + 0.3, [sx * 78, -508], EZ.snap], [tL, [sx * 78, -472], E.in], [tL + 0.34, [sx * 110, -140], E.inOut]]);
    const pousou = t >= tL, dep = Math.max(0, t - tL);
    const sorri = E.out(prog(t, tL + 0.12, tL + 0.4));
    const sai = prog(t, p3[0], tSai), corre = E.in(clamp((sai - 0.25) / 0.75)), xs = 540 + (sai > 0 ? lerp(0, -30, E.out(Math.min(1, sai * 4))) + corre * 1300 : 0);
    const cab = Math.sin(prog(t, p2[0] + 0.1, p2[0] + 0.5) * Math.PI * 2) * 5 * (t < p2[0] + 0.5 ? 1 : 0) - corre * 22;
    const X = 540, S = 2.9, Y = 760 + 398 * S;
    const sob = kf(t, [[4.2, 0], [4.3, 0.7], [5.05, 0.7], [5.15, 0.1]]);
    const jz = fig({ x: xs, y: Y, s: S, c: { ...JEZ, semFaixa: true }, t, crown: pousou, noShadow: true,
      lean: corre * 9, hy: kf(t, [[tL, 0], [tL + 0.06, 9, E.out], [tL + 0.22, 0, E.inOut]]) + Math.sin(t * 2.2) * 1.5, tilt: kf(t, [[T0, 3], [4.2, -3], [4.68, 4], [5.1, 0], [tL + 0.1, 0], [tL + 0.4, 5]]),
      face: { liner: lin, blink: [Math.max(fecha[0], pisca2), Math.max(fecha[1], pisca2)], lid: 0.45 * sorri, smirk: sorri, curve: lerp(0.1, 0.55, sorri), mouth: t > 4.2 && t < 5.05 ? 'o' : null, open: 0, sway: cab, ear: pousou ? Math.sin(dep * 18) * 12 * Math.exp(-dep * 5) : cab,
        look: [kf(t, [[4.12, 0], [4.24, 0.25], [4.6, 0.25], [4.72, -0.25], [5.04, -0.25], [5.14, 0]]), 0],
        brow: [[0.15 * sorri, sob + 0.2 * sorri], [-0.35 * sorri, sob + 0.75 * sorri]],
        crownDy: kf(t, [[tL, 8], [tL + 0.06, -7, E.out], [tL + 0.18, 0, E.inOut]]), glint: Math.sin(prog(t, tL + 0.02, tL + 0.5) * Math.PI) },
      armR: t < 4.92 ? { to: [tipR[0] + 46, tipR[1] + 46], front: true, prop: pinc(1), propBack: true } : { to: maos(1), front: true, l1: 100, l2: 98 },
      armL: t < 5.4 ? { to: [tipL[0] - 46, tipL[1] + 46], front: true, prop: t > 4.46 ? pinc(-1) : null, propBack: true } : { to: maos(-1), front: true, l1: 100, l2: 98 } });
    let s = quartoReflexo(t);
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca;
    // a coroa vem nas mãos, de baixo, e pousa (depois disso quem desenha é a cabeça)
    if (t > tC - 0.02 && !pousou) s += G(X, Y + cy * S, S, crownSvg(JEZ.gems, 0), kf(t, [[tC, -8], [tL, 0]]));
    s += jz.bracoL + jz.bracoR;
    s += brilhoVidro + moldura();
    // potes da penteadeira em primeiro plano, fora de foco
    s += `<rect x="-20" y="1640" width="1120" height="320" fill="#5E4030" ${stk(9)}/><rect x="-20" y="1640" width="1120" height="26" fill="#7A563C"/><g filter="url(#jzBlur3)">${potinho(190, 1650, 2.2)}${potinho(900, 1650, 1.8)}<circle cx="720" cy="1622" r="30" fill="url(#jzGold)" ${stk(7)}/><circle cx="790" cy="1630" r="20" fill="#2383E2" ${stk(6)}/></g>`;
    return out(cam(s, 540, 860, kf(t, [[T0, 1.06], [p1[1], 1.0, E.out], [tL, 1.0], [tL + 0.12, 1.035, E.out], [tL + 0.5, 1.02]])), { vig: 0.9 });
  }
  // --- plano aberto: ela atravessa o quarto até a janela; a luz toma a tela
  const go = E.inOut(prog(t, tSai, p3[1] + 0.12)), x = lerp(250, 640, go), anda = go > 0 && go < 1;
  let s = rect(-200, -200, 1500, 2400, '#8A4A44');
  s += rect(60, 300, 520, 800, '#7E2E36', stk(7));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const xx = 126 + c * 130, yy = 370 + r * 126; s += `<path d="M ${xx} ${yy - 38} L ${xx + 38} ${yy} L ${xx} ${yy + 38} L ${xx - 38} ${yy} Z" fill="${(r + c) % 2 ? '#A2464C' : '#C68A3A'}" stroke="#5A1F25" stroke-width="3"/>`; }
  s += rect(60, 300, 520, 34, 'url(#jzGold)', stk(5)) + rect(60, 1066, 520, 34, 'url(#jzGold)', stk(5));
  s += `<path d="M 690 1200 L 690 560 A 170 170 0 0 1 1030 560 L 1030 1200 Z" fill="url(#jzSkyDay)" ${stk(9)}/>` + cloud(760, 640, 0.7) + `<rect x="664" y="1192" width="392" height="36" rx="9" fill="#C9A77E" ${stk(7)}/>`;
  s += rect(-200, 1228, 1500, 900, 'url(#jzPiso)') + `<line x1="-200" y1="1228" x2="1300" y2="1228" ${stk(7)}/>`;
  for (let i = 0; i < 10; i++) s += `<line x1="${-200 + i * 170}" y1="1228" x2="${-700 + i * 280}" y2="2000" stroke="#22141A" stroke-width="4" opacity="0.6"/>`;
  s += `<path d="M 700 600 L 1020 600 L 900 2000 L 60 2000 Z" fill="url(#jzBeam)" opacity="0.55"/>` + ciscos(t, 520, 620, 500, 800, 26, 9);
  s += cortina(610, 400, 150, 840, t, '#C68A3A') + cortina(960, 400, 150, 840, t + 1, '#C68A3A', -1);
  // a penteadeira ficou para trás, com o espelho
  s += rect(40, 1090, 250, 150, '#6B4A33', stk(7)) + `<path d="M 100 1090 L 100 900 A 65 65 0 0 1 230 900 L 230 1090 Z" fill="#CFE3F7" ${stk(8)}/>` + potinho(250, 1090, 0.8) + lamparina(60, 1090, 0.7, t);
  s += `<ellipse cx="${f1(x - 150)}" cy="1262" rx="230" ry="20" fill="#000" opacity="0.22"/>`;
  s += fig({ x, y: 1262, s: 0.98, c: JEZ, t, crown: true, noShadow: true, walk: anda ? t * 10 : null, face: { liner: [1, 1], lid: 0.35, smirk: 1, curve: 0.4, look: [0.9, -0.1], sway: anda ? -8 : 0, ear: anda ? Math.sin(t * 10) * 10 : 0 },
    armR: anda ? null : { to: [150, -200] } }).tudo;
  const branco = E.in(prog(t, p3[1] + 0.02, at(2)));
  return out(cam(s, 760, 900, 1.0 + 0.14 * E.inOut(prog(t, tSai, at(2)))) + `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(branco)}"/>`, { vig: 1 - branco });
}

// ------------------------------------------------------------------ 3. "Jeú tinha acabado de matar o filho dela, o rei."
function scJorao(t) {
  const T0 = at(2), z = kf(t, [[T0, 2.5], [T0 + 0.35, 2.5], [10.2, 1.32, E.inOut], [at(3), 1.4, EZ.lin]]), q = (z - 1.32) / 1.18;
  let s = `<rect x="-800" y="-600" width="2700" height="3200" fill="url(#jzSkyRed)"/>`;
  s += `<circle cx="250" cy="1000" r="420" fill="url(#jzGlow)" opacity="0.5"/><circle cx="250" cy="1010" r="96" fill="#FFE2A0"/>`;
  s += passaros(t, 5, 420, 21, '#1E1014');
  s += hills(940, 70, 0.0034, 61, '#7A3B33');
  // Jeú já vai longe, rumo a Jezreel (silhueta na crista, com a poeira atrás)
  const jx = lerp(430, 1040, prog(t, T0 + 0.4, at(3)));
  s += `<g filter="url(#jzSil)">${rastro(jx - 20, 924, t, { n: 6, len: 130, s: 0.26, rate: 2, c: '#3A1E22' })}${biga({ x: jx, y: 934, s: 0.2, gallop: t * 15, spin: t * 26, t, rider: { cloakWind: 0.9, lean: 6 } })}</g>`;
  s += hills(1000, 46, 0.0052, 63, '#5F2E29');
  s += `<rect x="-800" y="1040" width="2700" height="1500" fill="#432622"/>`;
  // a vinha de Nabote (2 Reis 9:25-26)
  for (let r = 0; r < 3; r++) for (let c = -2; c < 9; c++) { const x = c * 190 - r * 60 + 40, y = 1070 + r * 54, k = 0.5 + r * 0.22; s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${f1(y - 66 * k)}" stroke="#23130F" stroke-width="${f1(6 * k)}"/><circle cx="${f1(x - 14 * k)}" cy="${f1(y - 68 * k)}" r="${f1(22 * k)}" fill="#3E5A2E" stroke="#1E140F" stroke-width="3"/><circle cx="${f1(x + 16 * k)}" cy="${f1(y - 62 * k)}" r="${f1(18 * k)}" fill="#355028" stroke="#1E140F" stroke-width="3"/>`; }
  // o carro do rei tombado, a roda ainda girando; a flecha na terra; a coroa caída
  s += `<ellipse cx="760" cy="1236" rx="250" ry="24" fill="#000" opacity="0.3"/><g transform="translate(800 1230) rotate(-98) scale(1.15)">${(() => { const c = carro({ spin: -t * 1.6 }); return c.tras + c.frente; })()}</g>`;
  s += `<g transform="translate(646 1236) rotate(-52)"><line x1="0" y1="0" x2="0" y2="-210" stroke="#1E140F" stroke-width="14" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="-210" stroke="#8A5A33" stroke-width="7" stroke-linecap="round"/><path d="M -16 -186 L 0 -226 L 16 -186 M -16 -160 L 0 -200 L 16 -160" fill="none" stroke="#EDE6D8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g><ellipse cx="646" cy="1238" rx="30" ry="8" fill="#23130F"/>`;
  const gl = t > sub(2, 1)[0] - 0.05 ? Math.sin(prog(t, sub(2, 1)[0] - 0.05, sub(2, 1)[0] + 0.5) * Math.PI) : 0.25 + 0.2 * Math.sin(t * 3);
  s += `<ellipse cx="440" cy="1222" rx="150" ry="16" fill="#000" opacity="0.35"/>` + G(440, 1218, 2.1, crownSvg(['#2383E2', '#BB515E'], gl), -17);
  // poeira que ainda assenta
  for (let i = 0; i < 5; i++) s += puff(330 + i * 60, 1210 - ((t - T0) * 14 + i * 9) % 60, 20 + i * 5, 0.25 * (1 - prog(t, T0, T0 + 2.6)), t, i, '#A0624A');
  const k = cam(s, 440, 1150, z, lerp(-70, 100, q), lerp(-210, -290, q));
  const branco = 1 - E.out(prog(t, T0, T0 + 0.3));
  return out(k + `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(branco)}"/>`, { vig: 1.25 });
}

// ------------------------------------------------------------------ 4. o portão; a câmera sobe até a janela
// Mundo alto: o pátio embaixo (chão em y 1340) e a janela dela lá em cima (parapeito em y -60).
const JAN = { x: 600, w: 420, topo: -560, base: -60 };
const arco = (x, w, topo, base) => `M ${x - w / 2} ${base} L ${x - w / 2} ${topo + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${topo + w / 2} L ${x + w / 2} ${base} Z`;
function fachada(t, dentro, o = {}) {
  const pal = o.noite ? MURO_N : MURO;
  let s = `<rect x="-300" y="-1700" width="1700" height="4000" fill="url(#${o.noite ? 'jzSkyNight' : 'jzSkyDay'})"/>`;
  if (!o.noite) s += cloud(((100 + t * 9) % 1500) - 200, -1250, 1.1) + cloud(((800 + t * 6) % 1500) - 200, -1340, 0.8);
  s += muro(-300, -1080, 1400, 1344, pal, 77);
  // ameias
  for (let i = 0; i < 9; i++) s += rect(-260 + i * 180, -1150, 100, 74, pal.base, stk(7));
  s += `<rect x="-300" y="-1084" width="1700" height="34" fill="${shade(pal.base, 0.86)}" ${stk(7)}/>`;
  // sombra suave no alto do muro e junto ao chão
  s += `<rect x="-300" y="-1050" width="1700" height="160" fill="#000" opacity="0.07"/><rect x="-300" y="1200" width="1700" height="144" fill="#000" opacity="0.08"/>`;
  // a janela dela
  const d = arco(JAN.x, JAN.w, JAN.topo, JAN.base), id = 'jw' + (UID++);
  s += `<path d="${arco(JAN.x, JAN.w + 60, JAN.topo - 30, JAN.base)}" fill="${shade(pal.base, 0.88)}" ${stk(7)}/>`;
  s += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${o.noite ? '#0E0A10' : '#3A2228'}"/><g clip-path="url(#${id})">${dentro || ''}</g><path d="${d}" fill="none" ${stk(9)}/>`;
  return s;
}
// parapeito com o pano pendurado (fica por cima de quem está na janela)
function parapeito(o = {}) {
  const pal = o.noite ? MURO_N : MURO, x0 = JAN.x - JAN.w / 2 - 54, w = JAN.w + 108;
  return `<path d="M ${x0 + 60} ${JAN.base + 30} L ${x0 + w - 60} ${JAN.base + 30} L ${x0 + w - 60} ${JAN.base + 320} L ${JAN.x} ${JAN.base + 390} L ${x0 + 60} ${JAN.base + 320} Z" fill="${o.noite ? '#4A1C2A' : '#8E2F45'}" ${stk(7)}/><path d="M ${x0 + 60} ${JAN.base + 296} L ${JAN.x} ${JAN.base + 366} L ${x0 + w - 60} ${JAN.base + 296}" fill="none" stroke="${o.noite ? '#8A6A2E' : '#E4B750'}" stroke-width="12"/><circle cx="${JAN.x}" cy="${JAN.base + 190}" r="44" fill="none" stroke="${o.noite ? '#8A6A2E' : '#E4B750'}" stroke-width="10"/>` +
    `<rect x="${x0}" y="${JAN.base - 8}" width="${w}" height="46" rx="12" fill="${shade(pal.base, 0.82)}" ${stk(7)}/>`;
}
function patio(y0, noite) {
  let s = `<rect x="-300" y="${y0}" width="1700" height="1400" fill="${noite ? '#2A2228' : '#DCC8A8'}"/><line x1="-300" y1="${y0}" x2="1400" y2="${y0}" ${stk(7)}/>`;
  for (let r = 0; r < 8; r++) { const y = y0 + 16 + r * r * 15 + r * 34, h = 22 + r * 12, w = 170 + r * 40; for (let c = -1; c < 10; c++) { const x = c * w - (r % 2) * w / 2 - 80; if ((c * 7 + r * 3) % 4 === 0) s += `<rect x="${f1(x + 6)}" y="${f1(y + 4)}" width="${f1(w - 12)}" height="${f1(h)}" rx="8" fill="${noite ? '#332A30' : '#E6D4B6'}"/>`; s += `<path d="M ${f1(x)} ${f1(y)} l 0 ${f1(h + 8)}" stroke="${noite ? '#18121A' : '#B9A27E'}" stroke-width="3.5"/>`; } s += `<line x1="-300" y1="${f1(y)}" x2="1400" y2="${f1(y)}" stroke="${noite ? '#18121A' : '#B9A27E'}" stroke-width="3.5"/>`; }
  return s;
}
function scPortao(t) {
  const T0 = at(3), CH = 1340;
  // ela na janela, vendo a chegada lá de cima
  const debr = E.inOut(prog(t, sub(3, 1)[0] - 0.1, sub(3, 1)[0] + 0.4));
  const jz = fig({ x: JAN.x, y: JAN.base + 262, s: 1.12, c: JEZ, crown: true, noShadow: true, t, hy: debr * 14, tilt: debr * 6, bob: Math.sin(t * 2) * 2,
    face: { liner: [1, 1], lid: 0.4, smirk: debr, curve: 0.2 + 0.3 * debr, look: [lerp(0.6, -0.5, prog(t, T0 + 0.3, T0 + 1.5)), 0.9], blink: piscar(t, 0.3), brow: [[0.2, 0.2], [-0.3, 0.3 + 0.4 * debr]] },
    armL: { to: [-70, -232] }, armR: { to: [70, -236] } });
  let s = fachada(t, jz.tras + jz.corpo + jz.cabeca);
  s += bandeira(170, -960, 150, t, '#8E2F45') + bandeira(1010, -960, 150, t + 1.2, '#8E2F45');
  s += parapeito() + jz.bracoL + jz.bracoR;
  // a trepadeira e o portão (arco aberto, com as folhas de madeira para os lados)
  const PX = 250, PW = 400, PT = 690, dp = arco(PX, PW, PT, CH);
  s += portaoVinha(CH);
  s += patio(CH, false);
  // Jeú entra pelo portão e freia debaixo da janela
  const chega = kf(t, [[T0 + 0.1, 0], [13.42, 1, E.out]]), bx = lerp(-560, 330, chega), parado = chega >= 1;
  const rear = kf(t, [[13.2, 0], [13.5, 12, E.out], [13.95, 0, E.inOut]]);
  const car = biga({ x: bx, y: CH + 2, s: 0.86, gallop: parado ? null : t * 14, spin: parado ? 0 : t * 22 * (1 - chega * 0.7), rear, t, fast: chega < 0.7,
    rider: { lean: parado ? kf(t, [[13.42, -9], [13.9, 0]]) : 5 - chega * 12, cloakWind: 0.8 * (1 - chega), face: { brow: [[0.9, 0], [0.9, 0]], look: parado ? [0.3, -1] : [0.8, 0], blink: piscar(t, 1.3) }, armR: { to: [parado ? 120 : 150, parado ? -250 : -236] } } });
  const idc = 'jc' + (UID++);
  s += `<clipPath id="${idc}"><path d="${dp} M ${PX + PW / 2} -2000 L 1500 -2000 L 1500 2600 L ${PX + PW / 2} 2600 Z"/></clipPath><g clip-path="url(#${idc})">${chega < 1 ? rastro(bx - 60, CH - 20, t, { n: 7, len: 420, s: 0.9, rate: 2 }) : ''}${car}</g>`;
  if (t > 13.3 && t < 14.4) for (let i = 0; i < 6; i++) s += puff(bx + 80 + i * 90, CH - 10 - (t - 13.3) * 40, 30 + (t - 13.3) * 50 + i * 4, 0.6 * (1 - prog(t, 13.3, 14.4)), t, i);
  s += passaros(t, 3, -1300, 5);
  // a câmera sobe do pátio até a janela
  const sobe = E.inOut(prog(t, sub(3, 1)[0] - 0.2, sub(3, 1)[0] + 0.75));
  return out(cam(`<g transform="translate(${f1(lerp(0, -60, sobe))} ${f1(lerp(-130, 1100, sobe))})">${s}</g>`, 540, 900, lerp(1.0, 1.42, sobe)), { vig: 0.9 });
}

// ------------------------------------------------------------------ 5. "Como vai, assassino?"
// A janela de perto: sempre a mesma moldura (provoca, funcionários, queda), para os cortes baterem.
const JC = { x: 540, s: 2.2, cabeca: 700, soleira: 1190 };
const VAO = `M 96 ${JC.soleira + 20} L 96 590 A 444 444 0 0 1 984 590 L 984 ${JC.soleira + 20} Z`;
function janelaPerto(t, dentro, frente = '', o = {}) {
  let s = muro(-100, -100, 1180, 2000, MURO, 78, 96);
  s += `<path d="M 40 ${JC.soleira + 20} L 40 590 A 500 500 0 0 1 1040 590 L 1040 ${JC.soleira + 20} Z" fill="${shade(MURO.base, 0.86)}" ${stk(9)}/>`;
  for (let i = 1; i < 8; i++) { const a = Math.PI + (i / 8) * Math.PI; s += `<line x1="${f1(540 + Math.cos(a) * 446)}" y1="${f1(590 + Math.sin(a) * 446)}" x2="${f1(540 + Math.cos(a) * 498)}" y2="${f1(590 + Math.sin(a) * 498)}" stroke="${MURO.line}" stroke-width="5"/>`; }
  const id = 'jv' + (UID++);
  s += `<clipPath id="${id}"><path d="${VAO}"/></clipPath><path d="${VAO}" fill="#3A2228"/><g clip-path="url(#${id})"><rect x="96" y="100" width="888" height="1200" fill="url(#jzFade)" opacity="0.5"/>`;
  s += cortina(96, 130, 170, 1100, t, '#7A2A3C') + cortina(814, 130, 170, 1100, t + 1.4, '#7A2A3C', -1) + (o.fundo || '') + `<rect x="96" y="930" width="888" height="300" fill="url(#jzFade)"/><rect x="96" y="1080" width="888" height="140" fill="#1A0E14"/>` + dentro + `</g>`;
  s += `<path d="${VAO}" fill="none" ${stk(11)}/>`;
  // pano pendurado e parapeito
  s += `<path d="M 150 ${JC.soleira + 40} L 930 ${JC.soleira + 40} L 930 2000 L 150 2000 Z" fill="#8E2F45" ${stk(9)}/><circle cx="540" cy="${JC.soleira + 430}" r="92" fill="none" stroke="#E4B750" stroke-width="21"/>`;
  s += `<rect x="30" y="${JC.soleira}" width="1020" height="62" rx="16" fill="${shade(MURO.base, 0.8)}" ${stk(9)}/><rect x="30" y="${JC.soleira + 44}" width="1020" height="18" rx="9" fill="#000" opacity="0.14"/>`;
  return s + frente;
}
function scProvoca(t) {
  const T0 = seg(4) - 0.2, a = seg(4), b = fim(4), tA = wordTime(4, 'assassino');
  const boca = falar(t, a, b);
  const entra = E.out(prog(t, T0, T0 + 0.3));
  const aceno = prog(t, tA - 0.05, b + 0.25), ac = aceno > 0 && aceno < 1;
  const mao = ac ? [150 + Math.sin(t * 22) * 16, lerp(-200, -330, EZ.snap(Math.min(1, aceno * 4)))] : [-46, -188];
  const jz = fig({ x: JC.x, y: JC.cabeca + 398 * JC.s, s: JC.s, c: JEZ, crown: true, noShadow: true, t,
    hy: lerp(-10, 12, entra) + boca * 5, hx: 10, tilt: lerp(0, 8, entra) + Math.sin(t * 3) * 1.2, bob: Math.sin(t * 2.2) * 2,
    face: { liner: [1, 1], lid: kf(t, [[T0, 0.3], [tA, 0.45], [tA + 0.15, 0.7]]), smirk: 1, curve: 0.5, open: boca, mw: 29, look: [-0.5, 0.85], blink: piscar(t, 2.2),
      brow: [[0.25, 0.2], [-0.45, 0.8]], ear: Math.sin(t * 6) * 5 },
    armL: { to: [44, -190] }, armR: { to: mao, hand: ac && aceno > 0.2 ? 'open' : 'mitt' } });
  const s = janelaPerto(t, jz.tras + jz.corpo + jz.cabeca, jz.bracoL + jz.bracoR);
  return out(cam(s, 540, 760, lerp(1.06, 1.0, entra) + 0.03 * prog(t, a, at(5))), { vig: 0.9 });
}

// ------------------------------------------------------------------ 6 a 9. Jeú embaixo, os funcionários, a ordem e a queda
// Jeú de perto, no carro: o pátio atrás (fora de foco), a frente do carro embaixo, as mãos nas rédeas.
const JU = { x: 540, s: 2.1, cabeca: 770 };
function fundoPatio(t) {
  let s = `<rect x="-200" y="-200" width="1500" height="2400" fill="url(#jzSkyDay)"/>` + cloud(((640 + t * 14) % 1500) - 200, 250, 1.3);
  s += muro(-200, 430, 1300, 1060, MURO, 81, 110) + `<rect x="-200" y="404" width="1500" height="40" fill="${shade(MURO.base, 0.84)}"/>`;
  for (let i = 0; i < 6; i++) s += rect(-160 + i * 260, 330, 150, 80, MURO.base);
  s += `<path d="M 60 1060 L 60 760 A 170 170 0 0 1 400 760 L 400 1060 Z" fill="#2B1E1E"/>` + bandeira(820, 520, 190, t, '#8E2F45');
  s += `<rect x="-200" y="1060" width="1500" height="1000" fill="#DCC8A8"/>`;
  return `<g filter="url(#jzBlur7)">${s}</g>`;
}
function frenteCarro() {
  const d = 'M 30 2000 L 30 1352 Q 540 1196 1050 1352 L 1050 2000 Z';
  let s = `<path d="${d}" fill="#8A6642" ${stk(11)}/><path d="${d}" fill="url(#jzShBody)"/><path d="M 30 1352 Q 540 1196 1050 1352" fill="none" stroke="#E4B750" stroke-width="20" stroke-linecap="round"/><path d="M 30 1352 Q 540 1196 1050 1352" fill="none" ${stk(4)} opacity="0.5"/>`;
  for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, x = 30 + 1020 * u, y = 1352 - 312 * u * (1 - u) + 44; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="#E4B750" ${stk(3)}/>`; }
  return s;
}
function jeuPlano(t, o) {
  const jf = fig({ x: JU.x + (o.dx || 0), y: JU.cabeca + 398 * JU.s + (o.dy || 0), s: JU.s, c: JEU, noShadow: true, t, cloakWind: 0.12, bob: Math.sin(t * 2.4) * 2.5, ...o,
    face: { plume: Math.sin(t * 3) * 6, ...(o.face || {}) },
    armL: { to: [-76, -168], hand: 'fist', ...(o.armL || {}) }, armR: { to: [76, -168], hand: 'fist', ...(o.armR || {}) } });
  const redeas = `<path d="M ${JU.x - 160} 1250 Q ${JU.x - 190} 1560 ${JU.x - 110} 2000 M ${JU.x + 160} 1250 Q ${JU.x + 190} 1560 ${JU.x + 110} 2000" fill="none" ${stk(9)}/><g filter="url(#jzBlur7)"><path d="M 250 2000 Q 540 1560 830 2000 Z" fill="#6B4E3A" ${stk(10)}/><path d="M 470 1800 Q 540 1740 610 1800" fill="none" stroke="#2E211A" stroke-width="40" stroke-linecap="round"/></g>`;
  return fundoPatio(t) + (o.atras || '') + jf.tras + jf.corpo + jf.ombros + (o.armR && o.armR.alto ? jf.bracoR : '') + jf.cabeca + frenteCarro() + redeas + jf.bracoL + (o.armR && o.armR.alto ? '' : jf.bracoR) + (o.frente || '');
}
function scJeu(t) {
  const [q1, q2] = SEGS[5][3], tG = wordTime(5, 'gritou'), a = seg(6), b = fim(6);
  const olha = EZ.snap(prog(t, q2[0] - 0.02, q2[0] + 0.14)), vira = E.inOut(prog(t, q2[0] + 0.1, q2[0] + 0.45));
  const insp = E.inOut(prog(t, tG - 0.05, a - 0.08)), grita = t >= a - 0.08, g = EZ.over(prog(t, a - 0.08, a + 0.1));
  const boca = falar(t, a, b);
  const [sx, sy] = tremor(t, a - 0.04, 20, 0.5);
  const punho = grita ? [150 + Math.sin(t * 40) * 5, lerp(-230, -548, g)] : [76, -168];
  const s = jeuPlano(t, { dy: lerp(0, -16, insp) * (1 - g) + g * 10, hx: g * 8, hy: -vira * 8 - insp * 12 * (1 - g) + boca * 6, tilt: -vira * 5 - insp * 6 * (1 - g) + g * 3, squash: -0.03 * insp * (1 - g),
    cloakWind: 0.12 + 0.3 * g * (0.6 + 0.4 * Math.sin(t * 30)),
    face: { look: t < q2[0] - 0.02 ? [kf(t, [[q1[0], 0], [q1[0] + 0.12, 0.85, EZ.snap], [q1[0] + 0.62, 0.85], [q1[0] + 0.74, 0, EZ.snap]]), kf(t, [[q1[0], 0], [q1[0] + 0.12, -0.6, EZ.snap], [q1[0] + 0.62, -0.6], [q1[0] + 0.74, 0, EZ.snap]])] : [lerp(0, 0.75, olha), lerp(0, -0.95, olha)],
      lid: (t > q1[0] + 0.7 ? 0.42 : 0.2) * (1 - olha), blink: t < q2[0] ? kf(t, [[q1[0] + 0.86, 0], [q1[0] + 0.95, 1], [q1[0] + 1.12, 1], [q1[0] + 1.24, 0]]) : 0,
      brow: grita ? [[1.15, 0], [1.15, 0]] : [[lerp(0.35, 0.6, vira), 0], [lerp(0.35, -0.3, olha), lerp(0, 0.7, olha)]],
      curve: -0.25, mw: grita ? 36 : 22, open: grita ? Math.max(boca, 0.25) : 0, mouth: !grita && insp > 0.5 ? 'o' : null },
    armR: grita ? { to: punho, hand: 'fist', l1: 110, l2: 104, alto: true } : null,
    atras: grita ? raios(t, 540, 780, { op: 0.42, n: 18 }) : '' });
  return out(cam(s, 540, 860, kf(t, [[at(5), 1.0], [q2[0], 1.03, EZ.lin], [a - 0.08, 1.05], [a + 0.06, 1.16, E.out], [at(7), 1.2, EZ.lin]]), sx, sy), { vig: 0.9 });
}
// os funcionários surgem atrás dela, na mesma janela
const JW = { x: 540, s: 1.7, cabeca: 730 };
const SV = [{ x: 252, s: 1.55, cab: 560 }, { x: 828, s: 1.55, cab: 560 }, { x: 742, s: 1.3, cab: 366 }];
function servoJan(i, t, o = {}) {
  const v = SV[i];
  return fig({ x: v.x + (o.dx || 0), y: v.cab + 398 * v.s + (o.dy || 0), s: v.s, c: SERVO(i), noShadow: true, t, bob: Math.sin(t * 2.6 + i) * 2, ...o });
}
function scServos(t) {
  const t1 = wordTime(7, 'Dois') - 0.06, t2 = t1 + 0.3, t3 = wordTime(7, 'três') + 0.1, tA = wordTime(7, 'apareceram');
  const sobe = (t0, d = 0.3) => (1 - EZ.over(prog(t, t0, t0 + d))) * 1000;
  const perc = E.out(prog(t, t2 + 0.1, t2 + 0.3)), aflita = E.inOut(prog(t, tA - 0.1, tA + 0.35));
  const olhoX = kf(t, [[t1, -0.5], [t2 + 0.1, -0.5], [t2 + 0.2, -1, EZ.snap], [tA, -1], [tA + 0.1, 1, EZ.snap], [tA + 0.5, 1], [tA + 0.6, 0, EZ.snap]]);
  const cara = (i, t0) => ({ look: [i === 0 ? 0.7 : -0.7, 0.9], wide: 0.75, mouth: i === 2 ? 'o' : null, curve: -0.3, brow: [[-0.5, 0.5], [-0.5, 0.5]], blink: piscar(t, i * 1.3 + 0.5), sweat: i === 2 });
  const v0 = servoJan(0, t, { dy: sobe(t1), face: cara(0), squash: 0.05 * Math.sin(prog(t, t1 + 0.2, t1 + 0.45) * Math.PI) });
  const v1 = servoJan(1, t, { dy: sobe(t2), face: cara(1), squash: 0.05 * Math.sin(prog(t, t2 + 0.2, t2 + 0.45) * Math.PI) });
  const v2 = servoJan(2, t, { dy: (1 - E.out(prog(t, t3, t3 + 0.5))) * 420, face: { ...cara(2), look: [-0.4, 0.9] } });
  const jz = fig({ x: JW.x, y: JW.cabeca + 398 * JW.s, s: JW.s, c: JEZ, crown: true, noShadow: true, t, hy: 12 - perc * 8, hx: 8, tilt: lerp(8, 0, perc), bob: Math.sin(t * 2.2) * 2,
    face: { liner: [1, 1], lid: lerp(0.5, 0, perc), smirk: 1 - aflita, curve: lerp(0.5, -0.35, aflita), look: [olhoX, lerp(0.85, 0, perc)], wide: 0.5 * aflita, blink: piscar(t, 2.2) * (1 - perc),
      brow: [[lerp(0.25, -0.6, aflita), lerp(0.2, 0.7, aflita)], [lerp(-0.45, -0.6, aflita), lerp(0.8, 0.7, aflita)]], sweat: aflita > 0.6, ear: Math.sin(t * 9) * 8 * perc },
    armL: { to: [-58, -138] }, armR: { to: [58, -136] } });
  const fundo = v2.tudo + v1.tudo + v0.tudo + `<rect x="0" y="0" width="1080" height="1400" fill="#1A0E14" opacity="0.2"/>`;
  const dentro = jz.tras + jz.corpo + jz.cabeca;
  return out(cam(janelaPerto(t, dentro, jz.bracoL + jz.bracoR, { fundo }), 540, 760, 1.0 + 0.03 * prog(t, at(7), at(8))), { vig: 0.9 });
}
function scOrdem(t) {
  const a = seg(8), b = fim(8), tL = wordTime(8, 'lá') - 0.06, boca = falar(t, a, b);
  const sobe = EZ.over(prog(t, a - 0.12, a + 0.1)), desce = EZ.over(prog(t, tL, tL + 0.14));
  const mao = [lerp(lerp(120, 196, sobe), 136, desce), lerp(lerp(-200, -560, sobe), -204, desce)];
  const [sx, sy] = tremor(t, tL + 0.1, 16, 0.4);
  const s = jeuPlano(t, { hy: boca * 6 + desce * 8, hx: 6, tilt: lerp(-4, 4, desce), cloakWind: 0.2,
    face: { look: [lerp(0.7, 0.2, desce), lerp(-0.95, -0.3, desce)], brow: [[1.2, 0], [1.2, 0]], curve: -0.4, mw: 34, open: Math.max(boca, t > a && t < b ? 0.2 : 0) },
    armR: { to: mao, hand: 'point', l1: 110, l2: 104, alto: true, bend: desce > 0.5 ? 'fora' : 'fora' } });
  return out(cam(s, 540, 860, kf(t, [[at(8), 1.16], [tL, 1.19, EZ.lin], [tL + 0.14, 1.25, E.out], [at(9), 1.27, EZ.lin]]), sx, sy), { vig: 1 });
}
// ------------------------------------------------------------------ 9. "E eles jogaram.": três planos
// (1) na janela, de perto: pegam, puxam para trás e a tombam por cima do parapeito;
// (2) do pátio: ela cai rodando, a câmera desce junto, o cavalo se assusta;
// (3) o baque fica fora de quadro, no rosto de Jeú; a coroa chega depois.
const QD = { pega: seg(9) - 0.06, solta: seg(9) + 0.31, corte: seg(9) + 0.52, baque: seg(9) + 1.42, coroa: seg(9) + 1.87 };
// Boneco girado em torno da cintura (para tombar e cair): devolve as mesmas camadas do fig.
function figGira(o, rot, px, py) {
  const s = o.s || 1, L = fig({ ...o, x: 0, y: 190 * s, noShadow: true }), R = {};
  for (const k of Object.keys(L)) R[k] = L[k] ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${L[k]}</g>` : '';
  return R;
}
function scJogaram(t) {
  const T0 = at(9), tP = QD.pega, tR = tP + 0.06, tE = tP + 0.2, tQ = QD.solta;      // pegam; puxam para trás; erguem e tombam; soltam
  const pega = EZ.over(prog(t, tP, tP + 0.1)), cai = prog(t, tQ, QD.corte);
  // onde ela está (cintura), quanto girou e o tamanho, em função das três fases
  const pose = (recua, ergue, cai) => ({ rot: 30 * ergue + 90 * cai, sc: JW.s * (1 - 0.05 * recua + 0.05 * ergue + 0.22 * cai),
    px: JW.x + 10 * ergue + 150 * cai, py: JW.cabeca + 208 * JW.s + 34 * recua - 250 * ergue + 680 * E.in(cai) });
  const recua = Math.sin(prog(t, tR, tE + 0.04) * Math.PI), ergue = E.inOut(prog(t, tE, tQ));
  const P = pose(recua, ergue, cai), PQ = pose(0, 1, 0);
  const ponto = (p, gx, gy) => { const a = p.rot * Math.PI / 180; return [p.px + (gx * Math.cos(a) - gy * Math.sin(a)) * p.sc, p.py + (gx * Math.sin(a) + gy * Math.cos(a)) * p.sc]; };
  const fl = Math.sin(t * 38);
  const jz = figGira({ s: P.sc, c: JEZ, crown: t < tQ, t, legs: ergue > 0.02 ? t * 30 : null, tilt: -8 * ergue + fl * 5 * cai, squash: 0.06 * recua - 0.05 * Math.sin(ergue * Math.PI), hx: 10 * (1 - pega),
    face: { liner: [1, 1], wide: lerp(0.5, 1, pega), mouth: 'o', open: pega, look: [kf(t, [[T0, 0], [T0 + 0.1, -1, EZ.snap], [tP - 0.08, 1, EZ.snap], [tP, 0]]), 0.5 * cai - 0.3 * ergue], brow: [[-0.8, 1], [-0.8, 1]], sweat: true,
      crownRot: 14 * pega + 22 * ergue, crownDy: 14 * ergue, sway: 14 * ergue - 30 * cai, ear: Math.sin(t * 30) * 14 },
    armL: { to: [lerp(-58, -176, pega) - 30 * cai, lerp(-138, -330 - 50 * ergue, pega) + fl * 34 * cai], hand: 'open', front: true },
    armR: { to: [lerp(58, 176, pega) + 40 * cai, lerp(-136, -330 - 50 * ergue, pega) - fl * 34 * cai], hand: 'open', front: true } }, P.rot, P.px, P.py);
  // os dois da frente a seguram pelos braços, puxam, erguem e empurram; o de trás tapa os olhos
  const alvo = (i, p) => { const v = SV[i], [wx, wy] = ponto(p, i === 0 ? -100 : 100, -34); return [(wx - v.x - (i === 0 ? 1 : -1) * 14 * ergue) / v.s, (wy - (v.cab + 398 * v.s) - 16 * recua + 40 * ergue) / v.s]; };
  const empurra = E.out(prog(t, tQ, tQ + 0.07)), solta = E.inOut(prog(t, tQ + 0.09, tQ + 0.24)), PE = pose(0, 1, 0.3), espia = E.inOut(prog(t, tQ + 0.04, tQ + 0.22));
  const braco = (i) => (pega > 0 ? { to: t >= tQ ? [lerp(lerp(alvo(i, PQ)[0], alvo(i, PE)[0], empurra), i === 0 ? 150 : -150, solta), lerp(lerp(alvo(i, PQ)[1], alvo(i, PE)[1], empurra), -196, solta)] : alvo(i, P), hand: t >= tQ ? 'open' : 'fist', front: true, bend: 'dentro', l1: 104, l2: 100 } : null);
  const caraS = (i) => ({ look: [i === 0 ? lerp(1, 0.5, pega) : lerp(-1, -0.5, pega), lerp(-0.4 * ergue, 1, espia)], wide: 0.6, curve: -0.5, brow: [[0.6 * pega, 0.2], [0.6 * pega, 0.2]], blink: 0, mouth: ergue > 0.3 && solta < 0.5 ? 'o' : null, open: ergue > 0.3 && solta < 0.5 ? 0.5 : 0 });
  const corpoS = (i) => ({ dy: 16 * recua - 40 * ergue * (1 - solta), dx: (i === 0 ? 1 : -1) * 14 * ergue * (1 - solta), lean: (i === 0 ? 1 : -1) * (7 * ergue * (1 - solta) - 4 * recua), hy: espia * 46 + Math.sin(prog(t, T0 + 0.04 + i * 0.06, T0 + 0.24 + i * 0.06) * Math.PI) * 14 });
  const v0 = servoJan(0, t, { face: caraS(0), armR: braco(0), ...corpoS(0) });
  const v1 = servoJan(1, t, { face: caraS(1), armL: braco(1), ...corpoS(1) });
  const tapa = E.out(prog(t, tP, tP + 0.2));
  const v2 = servoJan(2, t, { face: { blink: 1, curve: -0.6, brow: [[-0.7, 0.4], [-0.7, 0.4]] }, armL: { to: [lerp(-108, -40, tapa), lerp(-128, -404, tapa)], front: true, hand: 'open' }, armR: { to: [lerp(108, 40, tapa), lerp(-128, -404, tapa)], front: true, hand: 'open' } });
  const sombra = `<rect x="0" y="0" width="1080" height="1400" fill="#1A0E14" opacity="0.2"/>`;
  const naJanela = t < tQ, pg = pega > 0;                              // depois de solta, ela já passou do parapeito: desenhada por cima
  // a coroa solta da cabeça no alto e sai girando
  let coroa = '';
  if (t >= tQ) { const d = t - tQ, [cx0, cy0] = ponto(PQ, 0, -344); coroa = G(cx0 + 150 * d, cy0 - 520 * d + 2600 * d * d, JW.s, crownSvg(JEZ.gems, 0.6), 36 + d * 640); }
  // riscos de movimento atrás dela, na direção da queda
  let risc = '';
  if (cai > 0.08) for (let i = 0; i < 6; i++) { const [rx, ry] = ponto(P, -150 + i * 60, -420 - (i % 2) * 50); risc += `<line x1="${f1(rx)}" y1="${f1(ry)}" x2="${f1(rx - 130 * cai)}" y2="${f1(ry - 330 * cai)}" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="${r3(0.55 * cai)}"/>`; }
  const fundo = v2.tudo + v1.tras + v1.pes + v1.corpo + v1.ombros + v1.bracoR + (pg ? '' : v1.bracoL) + v1.cabeca + v0.tras + v0.pes + v0.corpo + v0.ombros + v0.bracoL + (pg ? '' : v0.bracoR) + v0.cabeca + sombra;
  const dentro = (naJanela ? jz.tras + jz.corpo : '') + (pg ? v0.bracoR + v1.bracoL : '') + (naJanela ? jz.cabeca + jz.bracoL + jz.bracoR : '');
  const frente = (naJanela ? '' : risc + jz.tudo) + coroa;
  const [sx, sy] = tremor(t, tQ, 14, 0.3);
  return out(cam(janelaPerto(t, dentro, frente, { fundo }), 540, 760, 1.03 + 0.05 * prog(t, T0, tQ), sx, sy - 110 * E.in(cai)), { vig: 0.9 });
}
// a trepadeira e o portão do pátio (o mesmo desenho na chegada e na queda)
function portaoVinha(CH) {
  const PX = 250, PW = 400, PT = 690, dp = arco(PX, PW, PT, CH);
  let s = `<path d="M 1040 ${CH} C 1000 1000 1070 800 1020 560 C 990 420 1040 300 1010 120" fill="none" stroke="#4E6B3A" stroke-width="12" stroke-linecap="round"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const y = 1180 - i * 130, x = 1024 + (i % 2 ? 26 : -24); return `<ellipse cx="${x}" cy="${y}" rx="28" ry="15" fill="${i % 2 ? '#5F7F45' : '#6E8A4A'}" ${stk(4)} transform="rotate(${i % 2 ? 30 : -30} ${x} ${y})"/>`; }).join('');
  s += `<path d="${arco(PX, PW + 80, PT - 40, CH)}" fill="${shade(MURO.base, 0.86)}" ${stk(8)}/><path d="${dp}" fill="#2B1E1E"/><path d="M ${PX - PW / 2} ${CH} L ${PX - PW / 2} ${PT + PW / 2} A ${PW / 2} ${PW / 2} 0 0 1 ${PX - 40} ${PT + 6} L ${PX - 40} ${CH} Z" fill="#F3E3C0" opacity="0.28"/><path d="${dp}" fill="none" ${stk(9)}/>`;
  s += `<path d="M ${PX + PW / 2 + 40} ${CH} L ${PX + PW / 2 + 40} 800 L ${PX + PW / 2 + 150} 770 L ${PX + PW / 2 + 150} ${CH} Z" fill="#7A563C" ${stk(8)}/>` + [0, 1, 2].map((i) => `<line x1="${PX + PW / 2 + 60 + i * 34}" y1="${800 - i * 9}" x2="${PX + PW / 2 + 60 + i * 34}" y2="${CH}" stroke="#5A3E2A" stroke-width="5"/>`).join('') + [880, 1040, 1200].map((y) => `<circle cx="${PX + PW / 2 + 126}" cy="${y}" r="9" fill="#3A3A3E"/>`).join('');
  return s;
}
// (2) a queda, vista do pátio: ela sai da janela já tombando, cai rodando e passa na frente do cavalo; a câmera desce junto
function scQueda(t) {
  const CH = 1340, T0 = QD.corte, D = QD.baque - T0, d = clamp(t - T0, 0, D + 0.2), u = d / D;
  const acel = (CH - 330 + 40 - 520 * D) / (D * D);                    // o plano corta um instante antes de ela tocar o chão
  const x = 690 + 350 * u, y = -40 + 520 * d + acel * d * d, rot = 120 + 390 * u;
  const fl = Math.sin(t * 34), fl2 = Math.cos(t * 29);
  const jz = figGira({ s: 0.9, c: JEZ, crown: false, t, legs: t * 26, tilt: fl * 9, hx: fl2 * 6, squash: 0.04 * Math.sin(t * 21),
    face: { liner: [1, 1], wide: 1, mouth: 'o', open: 1, look: [0, 0.4], brow: [[-0.8, 1], [-0.8, 1]], sweat: true, sway: fl * 24, ear: fl * 16 },
    armL: { to: [-190 + fl * 50, -330 + fl2 * 60], hand: 'open', front: true }, armR: { to: [190 + fl2 * 50, -330 - fl * 60], hand: 'open', front: true } }, rot, x, y);
  // os dois que jogaram, debruçados no parapeito, vendo cair
  const sv = (i, dx) => fig({ x: JAN.x + dx, y: JAN.base + 222, s: 0.9, c: SERVO(i), noShadow: true, t, hy: 26, tilt: dx < 0 ? 8 : -8, bob: Math.sin(t * 3 + i) * 2,
    face: { look: [lerp(0.2, 0.8, u), 1], wide: 0.7, curve: -0.5, brow: [[-0.5, 0.5], [-0.5, 0.5]] }, armL: { to: [-64, -236] }, armR: { to: [64, -236] } });
  const s0 = sv(0, -104), s1 = sv(1, 104);
  const s2 = fig({ x: JAN.x + 6, y: JAN.base + 150, s: 0.8, c: SERVO(2), noShadow: true, t, face: { blink: 1, curve: -0.6, brow: [[-0.7, 0.4], [-0.7, 0.4]] }, armL: { to: [-40, -404], front: true, hand: 'open' }, armR: { to: [40, -404], front: true, hand: 'open' } });   // o de trás continua de olhos tapados
  let s = fachada(t, s2.tudo + s1.tras + s1.corpo + s1.cabeca + s0.tras + s0.corpo + s0.cabeca);
  s += bandeira(170, -960, 150, t, '#8E2F45') + bandeira(1010, -960, 150, t + 1.2, '#8E2F45');
  s += parapeito() + s0.bracoL + s0.bracoR + s1.bracoL + s1.bracoR + portaoVinha(CH) + patio(CH, false);
  // Jeú acompanha a queda com os olhos; o cavalo empina quando ela passa na frente dele
  const rear = kf(t, [[T0 + D * 0.5, 0], [T0 + D * 0.92, 16, E.out]]);
  s += biga({ x: 200, y: CH + 2, s: 1.15, gallop: null, spin: 0, rear, t, fast: false,
    rider: { lean: -3 - 5 * (rear / 16), cloakWind: 0.1, face: { brow: [[0.9, 0], [0.9, 0]], look: [lerp(0.5, 1, u), lerp(-1, 0.3, E.in(u))] }, armR: { to: [120 - 20 * (rear / 16), -250 - 16 * (rear / 16)] } } });
  // a coroa vem atrás, girando; riscos de velocidade na direção oposta à da queda
  s += G(x - 20 - 60 * u, y - 330 - 240 * u, 0.9, crownSvg(JEZ.gems, 0.5 + 0.5 * Math.sin(t * 20)), t * 520);
  const vx = 350 / D, vy = 520 + 2 * acel * d, vm = Math.hypot(vx, vy), nx = vx / vm, ny = vy / vm, len = 100 + vm * 0.12;
  for (let i = 0; i < 6; i++) { const o = (i - 2.5) * 50, x0 = x - ny * o - nx * (220 + (i % 2) * 60), y0 = y + nx * o - ny * (220 + (i % 2) * 60);
    s += `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x0 - nx * len)}" y2="${f1(y0 - ny * len)}" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="${r3(0.18 + 0.4 * u)}"/>`; }
  s += jz.tudo;
  const k = Math.pow(u, 1.5);
  return out(cam(`<g transform="translate(${f1(lerp(-90, -150, k))} ${f1(lerp(560, 60, k))})">${s}</g>`, 540, 900, 1.06 - 0.1 * u), { vig: 0.9 });
}
// (3) o corte é o baque: Jeú se encolhe, a poeira vem do lado onde ela caiu; a coroa bate no carro e quica
function scBaque(t) {
  const tB = QD.baque, tC = QD.coroa;
  const [sx, sy] = tremor(t, tB, 30, 0.55), [cx, cy] = tremor(t, tC, 10, 0.25);
  const susto = Math.sin(prog(t, tB, tB + 0.4) * Math.PI);
  let coroa = '';
  if (t > tC - 0.28) {
    const d = t - tC;
    const p = d < 0 ? [880 + d * 90, 1296 + d * 3300, 200 + d * 700] : [880 + d * 420, 1296 - 950 * d + 3400 * d * d, 200 + d * 900];
    coroa = G(p[0], p[1], 1.9, crownSvg(JEZ.gems, d > 0 && d < 0.2 ? 1 : 0.3), p[2]);
    if (d >= 0 && d < 0.14) coroa += `<path d="M 880 1280 l -50 -40 M 880 1280 l 0 -64 M 880 1280 l 50 -40" fill="none" stroke="#FFF6CF" stroke-width="10" stroke-linecap="round" opacity="${r3(1 - d / 0.14)}"/>`;
  }
  // a poeira sobe do lado direito (onde ela caiu, na frente dos cavalos) e se espalha
  let po = '';
  let poF = '';
  for (let i = 0; i < 5; i++) { const dt = t - tB; poF += puff(1150 - i * 70 - dt * 120, 1500 - dt * 520 - (i % 2) * 70, 120 + dt * 230 + i * 8, 0.75 * Math.min(1, dt * 14) * (1 - prog(t, tB, tB + 1.2)), t, i + 20, '#C8AC86'); }
  for (let i = 0; i < 10; i++) { const dt = t - tB, lado = i < 7; po += puff(lado ? 1130 - i * 86 - dt * 170 : 30 + (i - 7) * 90, (lado ? 1210 : 1330) - dt * 420 - (i % 3) * 56, 110 + dt * 210 + i * 6, (lado ? 0.9 : 0.5) * Math.min(1, dt * 14) * (1 - prog(t, tB, tB + 1.4)), t, i, lado ? '#C8AC86' : '#EAD8BE'); }
  const veCoroa = t > tC - 0.2;
  const s = jeuPlano(t, { dy: susto * 22, squash: 0.08 * susto, hy: susto * 20, tilt: 3 - 7 * susto, hx: -8 * susto,
    face: { look: [veCoroa ? 0.9 : 0.85, veCoroa ? kf(t, [[tC - 0.2, 0.2], [tC, 0.6, EZ.lin], [tC + 0.3, 1]]) : 0.8], brow: [[lerp(0.9, 0.3, susto), 0.3 * susto], [lerp(0.9, 0.3, susto), 0.3 * susto]], curve: -0.3 - 0.4 * susto, mw: 22, blink: prog(t, tB, tB + 0.06) * (1 - prog(t, tB + 0.3, tB + 0.42)), plume: Math.sin(t * 30) * 14 * susto },
    atras: po, frente: poF + coroa });
  return out(cam(s, 540, 860, 1.16 + 0.04 * E.out(prog(t, tB, tB + 0.25)), sx + cx, sy + cy), { vig: 1 });
}

// ------------------------------------------------------------------ 10 e 11. a noite no pátio; os cães
function pegadas(x0, x1, y, seed) {
  const r = rng(seed);
  let s = '';
  for (let x = x0, i = 0; x > x1; x -= 78, i++) { const yy = y + (i % 2) * 34 + r() * 10, k = 0.9 + r() * 0.3; s += `<g transform="translate(${f1(x)} ${f1(yy)}) scale(${r3(k)}) rotate(${f1(-78 + r() * 16)})" fill="#120C12" opacity="0.8"><ellipse cx="0" cy="6" rx="11" ry="9"/><circle cx="-11" cy="-8" r="4.5"/><circle cx="-4" cy="-13" r="4.5"/><circle cx="4" cy="-13" r="4.5"/><circle cx="11" cy="-8" r="4.5"/></g>`; }
  return s;
}
function scNoite(t) {
  const T0 = at(10), CH = 1340, [n1, n2, n3] = SEGS[10][3];
  const pan = E.inOut(prog(t, at(11) - 0.15, at(11) + 0.75)) * 900;
  let s = fachada(t, `<rect x="300" y="-700" width="600" height="700" fill="#0E0A10"/>` + cortina(390, -560, 150, 520, t, '#3E1C28'), { noite: true }) + parapeito({ noite: true });
  // estrelas e lua por cima do muro não aparecem: a cena fica junto ao chão. Uma tocha apagada na parede, um barril.
  s += `<rect x="-1500" y="-1080" width="1300" height="2424" fill="${MURO_N.base}"/>` + muro(-1500, 400, -300, 1344, MURO_N, 91);
  s += `<path d="M -640 ${CH} L -640 1150 Q -560 1120 -480 1150 L -480 ${CH} Z" fill="#3A2A26" stroke="#15101A" stroke-width="7"/><path d="M -640 1200 L -480 1200 M -640 1280 L -480 1280" stroke="#15101A" stroke-width="6"/>`;
  s += patio(CH, true) + `<rect x="-1500" y="${CH}" width="1300" height="1400" fill="#2A2228"/><line x1="-1500" y1="${CH}" x2="-300" y2="${CH}" stroke="${OL}" stroke-width="7"/>`;
  // luar no canto dos cães
  s += `<ellipse cx="-360" cy="${CH + 50}" rx="560" ry="170" fill="#9FB3E6" opacity="0.34"/><path d="M -900 300 L -260 300 L 160 ${CH + 120} L -820 ${CH + 120} Z" fill="#9FB3E6" opacity="0.13"/>`;
  // o que ficou no chão: o véu rasgado e a coroa; e as pegadas que saem dali
  s += `<path d="M 170 ${CH + 86} Q 260 ${CH + 30} 360 ${CH + 70} Q 440 ${CH + 100} 500 ${CH + 60} L 530 ${CH + 104} Q 400 ${CH + 150} 260 ${CH + 126} Q 200 ${CH + 120} 170 ${CH + 86} Z" fill="#7A2A3C" stroke="#15101A" stroke-width="6"/>`;
  s += G(320, CH + 74, 1.4, crownSvg(JEZ.gems, 0.3 + 0.3 * Math.sin(t * 3)), 22);
  s += pegadas(130, -160, CH + 96, 7);
  // os dois funcionários chegam com a tocha e o lençol do enterro (2 Reis 9:34-35)
  const chega = E.out(prog(t, T0 + 0.05, n1[1] - 0.25)), anda = chega < 1, ve = E.out(prog(t, n2[0] - 0.05, n2[0] + 0.25)), vira = E.inOut(prog(t, n3[0], n3[0] + 0.4));
  const ax = lerp(1300, 640, chega) + 34 * E.inOut(prog(t, n3[0], n3[0] + 0.3)), bxx = lerp(1500, 830, chega), fy = CH + 60, S = 1.0;
  const tm = [lerp(-150, -196, ve), lerp(-390, -270, ve)];
  const tx = ax + tm[0] * S, ty = fy + tm[1] * S - 150 * S;                // a chama
  const fl = Math.sin(t * 16) * 0.08 + Math.sin(t * 7.1) * 0.06;
  s += `<circle cx="${f1(tx)}" cy="${f1(ty + 80)}" r="${f1(520 * (1 + fl))}" fill="url(#jzGlow)" opacity="0.68"/>`;
  s += `<ellipse cx="${f1(ax + 200)}" cy="${fy + 6}" rx="250" ry="20" fill="#000" opacity="0.3"/><ellipse cx="${f1(bxx + 200)}" cy="${fy + 6}" rx="250" ry="20" fill="#000" opacity="0.3"/>`;
  const tocha = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 60)}" x2="${f1(x)}" y2="${f1(y - 110)}" ${stk(17)}/><line x1="${f1(x)}" y1="${f1(y + 60)}" x2="${f1(x)}" y2="${f1(y - 110)}" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(x - 20)} ${f1(y - 100)} L ${f1(x + 20)} ${f1(y - 100)} L ${f1(x + 14)} ${f1(y - 130)} L ${f1(x - 14)} ${f1(y - 130)} Z" fill="#3A2618" ${stk(5)}/><path d="M ${f1(x)} ${f1(y - 126)} C ${f1(x - 30)} ${f1(y - 160)} ${f1(x - 4)} ${f1(y - 196)} ${f1(x + Math.sin(t * 9) * 6)} ${f1(y - 236 + Math.sin(t * 15) * 10)} C ${f1(x + 24)} ${f1(y - 186)} ${f1(x + 32)} ${f1(y - 156)} ${f1(x)} ${f1(y - 126)} Z" fill="#FFB43C" ${stk(5)}/><path d="M ${f1(x)} ${f1(y - 132)} C ${f1(x - 12)} ${f1(y - 152)} ${f1(x)} ${f1(y - 172)} ${f1(x + 2)} ${f1(y - 190)} C ${f1(x + 12)} ${f1(y - 168)} ${f1(x + 12)} ${f1(y - 150)} ${f1(x)} ${f1(y - 132)} Z" fill="#FFF0B3"/>`;
  s += fig({ x: ax, y: fy, s: S, c: SERVO(0), t, noShadow: true, walk: anda ? t * 9 : null, bob: 26 * ve * (1 - vira), lean: -7 * ve * (1 - vira) + 5 * vira, hy: 10 * ve * (1 - vira),
    face: { look: [lerp(-0.6, -0.9, ve), lerp(0.2, 0.9, ve)], wide: 0.8 * ve, curve: -0.5 * ve, brow: [[-0.7 * ve, 0.6 * ve], [-0.7 * ve, 0.6 * ve]], blink: piscar(t, 0.7) * (1 - ve), sweat: ve > 0.8 },
    armL: { to: tm, hand: 'fist', prop: tocha, front: true, l1: 104, l2: 100 } }).tudo;
  const boca = E.out(prog(t, n2[0] + 0.15, n2[0] + 0.4));
  const sb = fig({ x: bxx, y: fy, s: S, c: SERVO(1), t, noShadow: true, walk: anda ? t * 9 + 1.5 : null, lean: vira * 5,
    face: { look: [lerp(-0.6, lerp(-0.9, 0.9, vira), ve), lerp(0.2, lerp(0.9, 0, vira), ve)], wide: 0.8 * ve * (1 - vira), blink: Math.max(piscar(t, 1.9) * (1 - ve), vira), curve: -0.6 * ve, brow: [[-0.8 * ve, 0.5 * ve], [-0.8 * ve, 0.5 * ve]] },
    armL: { to: [lerp(-40, 10, boca), lerp(-196, -348, boca)], front: true, hand: boca > 0.5 ? 'open' : 'mitt' }, armR: { to: [44, -190], front: true } });
  s += sb.tras + sb.pes + sb.corpo + sb.ombros + sb.cabeca + (boca < 0.3 ? `<path d="M ${f1(bxx - 84)} ${fy - 232} L ${f1(bxx + 84)} ${fy - 232} L ${f1(bxx + 92)} ${fy - 150} L ${f1(bxx - 92)} ${fy - 150} Z" fill="#EFE6DA" ${stk(6)}/><path d="M ${f1(bxx - 84)} ${fy - 204} L ${f1(bxx + 88)} ${fy - 204} M ${f1(bxx - 88)} ${fy - 178} L ${f1(bxx + 90)} ${fy - 178}" stroke="#C9BBAE" stroke-width="5"/>` : `<path d="M ${f1(bxx - 40)} ${fy - 190} L ${f1(bxx + 96)} ${fy - 214} L ${f1(bxx + 110)} ${fy - 60} L ${f1(bxx + 20)} ${fy - 40} Z" fill="#EFE6DA" ${stk(6)}/>`) + sb.bracoL + sb.bracoR;
  // os cães, já de barriga cheia, no canto escuro
  const tc = seg(11), lamb = t > tc + 0.25 ? ((t - tc - 0.25) * 1.9) % 1 : 0, vai = E.in(prog(t, tc + 0.5, at(12)));
  s += cao({ x: -560 - vai * 420, y: CH + 54 - Math.abs(Math.sin(t * 13)) * 5, s: 1.25, flip: true, walk: t * 13, t, wag: 0.8, rim: '#7C90CC', col: '#1E1826' }) + cao({ x: -790 - vai * 520, y: CH + 30 - Math.abs(Math.sin(t * 13 + 1)) * 5, s: 1.05, flip: true, walk: t * 13 + 1, t, wag: 0.8, rim: '#7C90CC', col: '#1E1826' });
  s += cao({ x: -300, y: CH + 90, s: 1.7, t, wag: 1, rim: '#9FB3E6', col: '#1E1826', lick: t > tc + 0.25 && t < tc + 1.6 ? lamb : 0, head: Math.sin(t * 3) * 3 - 4 });
  // a escuridão em volta da tocha
  const idn = 'jn' + (UID++);
  s += `<radialGradient id="${idn}" gradientUnits="userSpaceOnUse" cx="${f1(tx)}" cy="${f1(ty + 100)}" r="900"><stop offset="0.3" stop-color="#0F1030" stop-opacity="0"/><stop offset="1" stop-color="#0F1030" stop-opacity="0.5"/></radialGradient><rect x="-1700" y="-1500" width="3600" height="4200" fill="url(#${idn})"/>`;
  const z = 1.0 + 0.1 * E.inOut(prog(t, n1[1], n3[0])) - 0.06 * (pan / 900);
  return out(cam(`<g transform="translate(${f1(pan)} -210)">${s}</g>`, 600, 1100, z), { vig: 1.0 });
}

// ------------------------------------------------------------------ 12. anos antes: Elias avisa Acabe na vinha de Nabote (1 Reis 21:17-23)
function scElias(t) {
  const T0 = at(12), u = prog(t, T0, at(13)), a = seg(12), b = fim(12), boca = falar(t, a, b);
  let s = `<rect x="-300" y="-300" width="1700" height="2600" fill="#F6E9CC"/>` + `<circle cx="820" cy="560" r="300" fill="url(#jzGlowW)" opacity="0.7"/>` + hills(1010, 70, 0.004, 33, '#DCC7A0') + hills(1070, 40, 0.006, 35, '#CDB58A');
  s += `<rect x="-300" y="1120" width="1700" height="1200" fill="#E0CCA6"/>`;
  // a vinha: estacas com parreiras e cachos
  for (let r = 0; r < 3; r++) for (let c = -1; c < 8; c++) { const x = c * 190 + r * 70 - 40, y = 1150 + r * 62, k = 0.62 + r * 0.24; s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${f1(y - 92 * k)}" stroke="#5A4630" stroke-width="${f1(8 * k)}" stroke-linecap="round"/><circle cx="${f1(x - 18 * k)}" cy="${f1(y - 96 * k)}" r="${f1(28 * k)}" fill="#7E8A5A" ${stk(4)}/><circle cx="${f1(x + 20 * k)}" cy="${f1(y - 88 * k)}" r="${f1(24 * k)}" fill="#6E7A4A" ${stk(4)}/><circle cx="${f1(x + 2 * k)}" cy="${f1(y - 58 * k)}" r="${f1(9 * k)}" fill="#6B4A7A"/><circle cx="${f1(x - 8 * k)}" cy="${f1(y - 48 * k)}" r="${f1(8 * k)}" fill="#6B4A7A"/><circle cx="${f1(x + 9 * k)}" cy="${f1(y - 46 * k)}" r="${f1(8 * k)}" fill="#6B4A7A"/>`; }
  // Acabe recua; Elias aponta e fala
  const recua = E.out(prog(t, a - 0.1, a + 0.5)), treme = Math.sin(t * 34) * 2 * recua;
  s += fig({ x: lerp(390, 350, recua) + treme, y: 1270, s: 1.16, c: ACABE, t, lean: -7 * recua, hy: recua * 6,
    face: { wide: 0.5 + 0.5 * recua, look: [1, -0.1], curve: -0.8, mw: 22, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: true, crownRot: -10 * recua, ear: 0 },
    armL: { to: [lerp(-108, -170, recua), lerp(-128, -350, recua)], hand: 'open' }, armR: { to: [lerp(108, 70, recua), lerp(-128, -236, recua)], hand: 'open', front: true } }).tudo;
  const aponta = EZ.over(prog(t, T0 + 0.1, T0 + 0.34));
  s += fig({ x: 836, y: 1270, s: 1.16, c: ELIAS, t, lean: -3, hy: boca * 5, bob: Math.sin(t * 2.4) * 2, tilt: -4,
    face: { look: [-1, 0.1], brow: [[1.1, 0], [1.1, 0]], open: Math.max(boca, 0.15), curve: -0.4, mw: 32 },
    armL: { to: [lerp(-108, -252, aponta), lerp(-128, -290 + Math.sin(t * 12) * 6 * boca, aponta)], hand: 'point', front: true, l1: 104, l2: 100 }, armR: { to: [112, -150], hand: 'fist' } }).tudo;
  // película antiga: sépia, borda, grão, riscos, tremor de luz
  let risc = '';
  const r = rng(Math.floor(t * 12));
  for (let i = 0; i < 3; i++) if (r() < 0.6) { const x = r() * 1080; risc += `<line x1="${f1(x)}" y1="0" x2="${f1(x + r() * 10 - 5)}" y2="1920" stroke="#2A1E14" stroke-width="${f1(1.5 + r() * 2)}" opacity="${r3(0.2 + r() * 0.3)}"/>`; }
  for (let i = 0; i < 26; i++) risc += `<circle cx="${f1(r() * 1080)}" cy="${f1(r() * 1920)}" r="${f1(1.5 + r() * 3.5)}" fill="#2A1E14" opacity="${r3(0.25 + r() * 0.35)}"/>`;
  const moldura_ = `<path fill-rule="evenodd" d="M -20 -20 L 1100 -20 L 1100 1940 L -20 1940 Z M 50 110 Q 50 60 100 60 L 980 60 Q 1030 60 1030 110 L 1030 1810 Q 1030 1860 980 1860 L 100 1860 Q 50 1860 50 1810 Z" fill="#1E150E"/>`;
  const luz = `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.05 + 0.05 * Math.sin(t * 31) * Math.sin(t * 7.3))}"/>`;
  const clarao = `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.85 * clamp(1 - prog(t, T0, T0 + 0.25)))}"/>`;
  return { svg: LOCAL_DEFS + `<g filter="url(#jzSepia)">${cam(s, 560, 960, 1.07 + 0.05 * u, Math.sin(t * 40) * 1.2, Math.cos(t * 33) * 1.2)}</g>` + risc + luz + vig(1.5) + moldura_ + clarao, html: '' };
}

// ------------------------------------------------------------------ 13. o espelho vazio: "a última palavra nunca foi dela"
function scFinal(t) {
  const T0 = at(13), tPal = wordTime(13, 'palácio'), tCo = wordTime(13, 'coroa'), tMa = wordTime(13, 'maquiagem'), tUl = seg(14), tNu = wordTime(14, 'nunca');
  const apaga = E.inOut(prog(t, tUl + 0.5, tUl + 0.85)), rolo = E.out(prog(t, tNu - 0.3, tNu + 0.6));
  let s = quartoReflexo(t, 1);
  s += brilhoVidro + moldura();
  // a bancada: a coroa amassada, o pote de kohl, o pincel e a lamparina
  s += `<rect x="-20" y="1150" width="1120" height="820" fill="#4A3226" ${stk(9)}/><rect x="-20" y="1150" width="1120" height="30" fill="#6B4A33"/><rect x="-20" y="1176" width="1120" height="16" fill="#000" opacity="0.2"/>`;
  const pulo = (t0) => 1 + 0.12 * Math.sin(prog(t, t0 - 0.04, t0 + 0.3) * Math.PI);
  const gl = (t0) => Math.sin(prog(t, t0 - 0.04, t0 + 0.55) * Math.PI);
  s += `<ellipse cx="330" cy="1156" rx="170" ry="14" fill="#000" opacity="0.35"/>` + G(330, 1150, 1.75 * pulo(tCo), crownSvg(JEZ.gems, Math.max(gl(tCo), 0.12)), -11);
  s += `<ellipse cx="660" cy="1156" rx="70" ry="10" fill="#000" opacity="0.35"/>` + potinho(660, 1150, 1.7 * pulo(tMa)) + `<line x1="730" y1="1142" x2="850" y2="1128" ${stk(14)}/><line x1="730" y1="1142" x2="848" y2="1128" stroke="#2A2030" stroke-width="7" stroke-linecap="round"/>`;
  if (gl(tMa) > 0.02) s += `<path d="M 700 1040 l 6 -20 l 6 20 l 20 6 l -20 6 l -6 20 l -6 -20 l -20 -6 Z" fill="#FFFBE6" opacity="${r3(gl(tMa))}"/>`;
  s += lamparina(930, 1150, 1.15, t, apaga);
  if (apaga > 0.3) { const d = t - (tUl + 0.6); s += `<path d="M 1034 1010 C ${f1(1020 + Math.sin(d * 4) * 20)} ${f1(940 - d * 60)} ${f1(1060 + Math.sin(d * 3) * 26)} ${f1(880 - d * 90)} ${f1(1036 + Math.sin(d * 5) * 14)} ${f1(800 - d * 120)}" fill="none" stroke="#C9C2CC" stroke-width="12" stroke-linecap="round" opacity="${r3(0.5 * clamp(1 - d / 1.6))}" filter="url(#jzBlur3)"/>`; }
  // quando a lamparina apaga, o quarto escurece; fica a luz do rolo
  s += `<rect x="-20" y="-20" width="1120" height="1990" fill="#06050C" opacity="${r3(0.5 * apaga)}"/>`;
  // o rolo aparece dentro do espelho, onde antes estava o rosto dela
  let rl = '';
  if (rolo > 0) {
    const w = 110 + 500 * rolo, cx = 540, cy = 660;
    rl += `<circle cx="${cx}" cy="${cy}" r="${f1(470 * rolo)}" fill="url(#jzGlowW)" opacity="${r3(0.8 * rolo)}"/>`;
    rl += `<rect x="${f1(cx - w / 2)}" y="${cy - 170}" width="${f1(w)}" height="340" fill="#F6E8C8" ${stk(8)}/><rect x="${f1(cx - w / 2)}" y="${cy - 170}" width="${f1(w)}" height="340" fill="url(#jzShBody)" opacity="0.6"/>`;
    for (let i = 0; i < 6; i++) { const lw = (w - 110) * (i % 3 === 2 ? 0.62 : 0.9); if (lw > 20) rl += `<path d="M ${f1(cx - (w - 110) * 0.45)} ${cy - 118 + i * 46} q ${f1(lw / 8)} -9 ${f1(lw / 4)} 0 t ${f1(lw / 4)} 0 t ${f1(lw / 4)} 0 t ${f1(lw / 4)} 0" fill="none" stroke="#8A7350" stroke-width="8" stroke-linecap="round" opacity="${r3(rolo)}"/>`; }
    rl += `<rect x="${f1(cx - w / 2 - 46)}" y="${cy - 200}" width="56" height="400" rx="26" fill="#8A5A33" ${stk(8)}/><rect x="${f1(cx + w / 2 - 10)}" y="${cy - 200}" width="56" height="400" rx="26" fill="#8A5A33" ${stk(8)}/>` + [-1, 1].map((sx) => `<circle cx="${f1(cx + sx * (w / 2 + 18))}" cy="${cy - 212}" r="20" fill="url(#jzGold)" ${stk(6)}/><circle cx="${f1(cx + sx * (w / 2 + 18))}" cy="${cy + 212}" r="20" fill="url(#jzGold)" ${stk(6)}/>`).join('');
  }
  s += rl;
  if (rolo > 0.3) s += `<circle cx="540" cy="700" r="640" fill="url(#jzGlowW)" opacity="${r3(0.16 * rolo)}"/>`;
  const z = kf(t, [[T0, 1.1], [tCo, 1.0, E.inOut], [tUl, 1.0], [AUDIO_END + 0.2, 1.07, E.inOut]]);
  return out(cam(s, 540, kf(t, [[T0, 620], [tCo, 880, E.inOut]]), z), { vig: 1.1 });
}

const scFim = (t) => endCard(t, AUDIO_END + 0.2, ['1 Reis 21', '2 Reis 9']);

// ------------------------------------------------------------------ linha do tempo (corte seco entre os planos)
const SCENES = [
  { a: 0, b: at(1), f: scAbertura, ref: '2 Reis 9:30', dark: (t) => t < wordTime(0, 'quando') - 0.03 },
  { a: at(1), b: at(2), f: scEspelho, ref: null, cut: true, dark: true },
  { a: at(2), b: at(3), f: scJorao, ref: '2 Reis 9:24', cut: true, dark: true },
  { a: at(3), b: seg(4) - 0.2, f: scPortao, ref: [[sub(3, 1)[0] + 0.8, '2 Reis 9:31']], cut: true, dark: (t) => t > sub(3, 1)[0] + 0.3 },
  { a: seg(4) - 0.2, b: at(5), f: scProvoca, ref: null, cut: true, dark: true },
  { a: at(5), b: at(7), f: scJeu, ref: '2 Reis 9:32', cut: true, dark: true },
  { a: at(7), b: at(8), f: scServos, ref: null, cut: true, dark: true },
  { a: at(8), b: at(9), f: scOrdem, ref: '2 Reis 9:33', cut: true, dark: true },
  { a: at(9), b: QD.corte, f: scJogaram, ref: null, cut: true, dark: true },
  { a: QD.corte, b: QD.baque, f: scQueda, ref: null, cut: true, dark: true },
  { a: QD.baque, b: at(10), f: scBaque, ref: null, cut: true, dark: true },
  { a: at(10), b: at(12), f: scNoite, ref: [[at(10), '2 Reis 9:35'], [at(11), '2 Reis 9:36']], cut: true, dark: true },
  { a: at(12), b: at(13), f: scElias, ref: '1 Reis 21:23', cut: true },
  { a: at(13), b: AUDIO_END + 0.2, f: scFinal, ref: null, cut: true, dark: true },
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true },
];
