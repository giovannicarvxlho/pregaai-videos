// O diabo tem que pedir permissão (Jó 1:10-12; 2:6; 1 Coríntios 10:13; Tiago 4:7; Romanos 8:34, 38-39; Lucas 22:31-32)
// Curto vertical no padrão do boneco articulado (boneco-lib.js), na estrutura do post do garimpo (quatro limites e a
// oração de Jesus por Pedro). Satanás nunca é desenhado: ele é uma sombra sem rosto, e o limite é uma linha de luz no
// chão (a "cerca" de Jó 1:10). Deus também não aparece como figura: é a luz que vem do alto.
// Regras de 2026-12-05: mãos sem dedos (luva), gesto sem atravessar o ombro, e cada plano com movimento de câmera.

// wordTime antes do index.html montar CHUNKS (a linha do tempo, no fim deste arquivo, já precisa dos tempos das palavras)
const _CHUNKS = buildChunks(SEGS);
const wtp = (i, word, n = 1) => { let k = 0; for (const c of _CHUNKS) if (c.seg === i) for (const x of c.words) if (x.w.replace(/[^\p{L}]/gu, '').toLowerCase() === word.toLowerCase() && ++k === n) return x.t; throw new Error(`palavra não achada: ${i} ${word}`); };
const kfe = (t, keys, e) => kf(t, keys.map((k, i) => (i ? [k[0], k[1], e] : k)));

// ====================================================================== personagens
const JO = { skin: '#B98458', hair: '#E8E2D8', hairType: 'cloth', cloth: '#D9CBB4', band: '#7A5A3E', beard: true, beardLen: 20, robe: '#8A6A4D', sash: '#5E4A36', shoe: '#4A3222', browCol: '#B9B0A4' };
const JO_LUTO = { ...JO, robe: '#6E5E52', cloth: '#8E8478', band: '#55483E', sash: '#3E342C' };
const JESUS = { skin: '#B97A4A', hair: '#2F2622', hairType: 'wild', beard: true, beardLen: 16, robe: '#EFE6D6', cloak: '#A8483A', sash: '#C9A45A', shoe: '#5A3A22' };
const PEDRO = { skin: '#C68B59', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 10, robe: '#8A5634', sash: '#4A3222', shoe: '#3A2A1E', browW: 11 };
const APOST = { skin: '#A86B3C', hair: '#2F2622', hairType: 'cloth', cloth: '#C9BBAE', band: '#6E5A44', beard: true, robe: '#5E6B4C', sash: '#3E4A32', shoe: '#3A2A1E' };
// "você": a pessoa de hoje que atravessa os quatro limites
const VOCE = { skin: '#C68B59', hair: '#2A1E18', hairType: 'short', robe: '#2E6B9E', costume: 'moderno', tee: '#E9E1D2', jeans: '#34405A', shoe: '#2A2A2A' };

// ====================================================================== peças
// a sombra (Satanás sem figura): fumaça escura que gira; op some, s muda o tamanho; o.dir puxa os fiapos para um lado
function sombra(x, y, s, t, op = 1, o = {}) {
  if (op <= 0.01) return '';
  const r = rng(o.seed || 5), dir = o.dir ?? 1;
  let g = `<circle cx="0" cy="0" r="300" fill="#7A3A8A" opacity="0.35" filter="url(#jzBlur16)"/>`;
  const bl = [];
  for (let i = 0; i < 16; i++) {
    const a = r() * 6.28 + t * (0.5 + r() * 0.9) * (i % 2 ? 1 : -1), d = 30 + r() * 100, rr = 56 + r() * 70 + 10 * Math.sin(t * 3 + i);
    bl.push([Math.cos(a) * d, Math.sin(a) * d * 0.8, rr, ['#1A1322', '#251A30', '#120E18'][i % 3]]);
  }
  // contorno violeta por baixo, para a sombra se separar do fundo escuro
  g += bl.map(([x, y, rr]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr + 9)}" fill="#8A5AA8"/>`).join('');
  g += bl.map(([x, y, rr, c]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="${c}"/>`).join('');
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.7 + i / 5) % 1, yy = -120 + i * 60, xx = -dir * (120 + ph * 260);
    g += `<circle cx="${f1(xx)}" cy="${f1(yy + Math.sin(t * 2 + i) * 20)}" r="${f1(46 * (1 - ph) + 8)}" fill="#1E1628" opacity="${r3(0.8 * (1 - ph))}"/>`;
  }
  g += `<circle cx="0" cy="0" r="150" fill="#3A2A4A" opacity="0.18" filter="url(#jzBlur7)"/>`;
  return OP(op, G(x, y, s, g, 0, s * 0.92));
}
// linha de luz desenhada no chão de (x0, y0) até (x1, y1), conforme p
function linhaLuz(x0, y0, x1, y1, p, t, w = 12, flash = 0) {
  if (p <= 0.005) return '';
  const x = lerp(x0, x1, clamp(p)), y = lerp(y0, y1, clamp(p)), fl = 0.85 + 0.15 * Math.sin(t * 7) + flash;
  let g = `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFC94A" stroke-width="${f1(w * 6)}" stroke-linecap="round" opacity="${r3(0.22 * fl)}" filter="url(#jzBlur7)"/>`;
  g += `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFE7A0" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
  if (p < 1) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(w * 2.4)}" fill="#FFF8E0"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(w * 7)}" fill="url(#jzGlowW)"/>`;
  return g;
}
// anel de luz no chão (a "cerca" em volta de Jó, Jó 1:10), desenhado conforme p
function anel(cx, cy, rx, ry, p, t, o = {}) {
  if (p <= 0.005) return '';
  const fl = 0.85 + 0.15 * Math.sin(t * 6) + (o.flash || 0), w = o.w || 12, pp = r3(clamp(p));
  const el = (sw, col, op, f = '') => `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="none" stroke="${col}" stroke-width="${f1(sw)}" stroke-linecap="round" pathLength="1" stroke-dasharray="${pp} 1" opacity="${r3(op)}" ${f}/>`;
  return el(w * 6, '#FFC94A', 0.25 * fl, 'filter="url(#jzBlur7)"') + el(w, '#FFE7A0', 1);
}
// metade de trás e metade da frente do anel (para o personagem ficar dentro dele)
const anelTras = (cx, cy, rx, ry, p, t, o) => `<clipPath id="spAt${o.id || 0}"><rect x="-400" y="-400" width="2000" height="${f1(cy + 400)}"/></clipPath><g clip-path="url(#spAt${o.id || 0})">${anel(cx, cy, rx, ry, p, t, o)}</g>`;
const anelFrente = (cx, cy, rx, ry, p, t, o) => `<clipPath id="spAf${o.id || 0}"><rect x="-400" y="${f1(cy)}" width="2000" height="3000"/></clipPath><g clip-path="url(#spAf${o.id || 0})">${anel(cx, cy, rx, ry, p, t, o)}</g>`;
// luz que desce do alto (Deus fala; sem figura)
function luzAlto(x, t, op, larg = 260, y1 = 1500) {
  if (op <= 0.01) return '';
  return OP(op, `<path d="M ${f1(x - larg * 0.35)} -200 L ${f1(x - larg)} ${y1} L ${f1(x + larg)} ${y1} L ${f1(x + larg * 0.35)} -200 Z" fill="url(#jzBeam)"/>` + ciscos(t, x - larg, 200, larg * 2, y1 - 300, 14, 9));
}
const ceuNoite = (t, n = 70, seed = 11) => `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyNight)"/>` + stars(t, n, seed, 1000, 0.9);
// a tenda de Jó e o chão do deserto à noite
function campoJo(t, o = {}) {
  let s = ceuNoite(t, 80, o.seed || 13) + `<circle cx="860" cy="300" r="60" fill="#F3EFE8" ${stk(5)}/><circle cx="860" cy="300" r="260" fill="url(#jzGlowW)" opacity="0.3"/>`;
  s += hills(1040, 70, 0.004, 9, '#2A2436', 0) + hills(1110, 40, 0.006, 3, '#332C40', 0);
  s += `<rect x="-300" y="1100" width="1700" height="900" fill="#4A3E48"/><line x1="-300" y1="1100" x2="1400" y2="1100" ${stk(7)}/>`;
  if (o.tenda !== false) s += tent(o.tx ?? 300, 1150, 2.6, '#B79B72', '#8E7452', '#A8483A');
  return s;
}
// mesa da ceia com pão e cálice, na frente dos personagens
function mesa(x, y, w, t) {
  let g = `<rect x="${f1(x - w / 2)}" y="${f1(y)}" width="${f1(w)}" height="300" fill="#6B4A33" ${stk(7)}/><rect x="${f1(x - w / 2 - 20)}" y="${f1(y - 26)}" width="${f1(w + 40)}" height="40" rx="10" fill="#8A6440" ${stk(7)}/>`;
  g += `<ellipse cx="${f1(x - 120)}" cy="${f1(y - 40)}" rx="70" ry="30" fill="#D9A55A" ${stk(5)}/><path d="M ${f1(x - 160)} ${f1(y - 48)} q 40 -14 80 0" fill="none" stroke="#A8743A" stroke-width="5"/>`;
  g += `<path d="M ${f1(x + 90)} ${f1(y - 120)} L ${f1(x + 150)} ${f1(y - 120)} Q ${f1(x + 150)} ${f1(y - 70)} ${f1(x + 120)} ${f1(y - 64)} L ${f1(x + 120)} ${f1(y - 34)} L ${f1(x + 96)} ${f1(y - 26)} L ${f1(x + 144)} ${f1(y - 26)} L ${f1(x + 120)} ${f1(y - 34)} L ${f1(x + 120)} ${f1(y - 64)} Q ${f1(x + 90)} ${f1(y - 70)} ${f1(x + 90)} ${f1(y - 120)} Z" fill="url(#jzBronze)" ${stk(5)}/>`;
  return g;
}
// sala da ceia à noite (Lucas 22), com a janela para a noite
function salaCeia(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#3A2A24"/>`;
  for (let i = 0; i < 20; i++) { const r = rng(i * 7 + 3); s += `<path d="M ${f1(r() * 1100)} ${f1(80 + r() * 900)} q 14 -6 28 0" fill="none" stroke="#2A1E1A" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`; }
  const jx = o.janX ?? 780;
  s += `<rect x="${jx}" y="300" width="230" height="300" rx="16" fill="#141526" ${stk(8)}/><clipPath id="spJan${o.id || 0}"><rect x="${jx}" y="300" width="230" height="300" rx="16"/></clipPath><g clip-path="url(#spJan${o.id || 0})">${stars(t, 12, 41, 600, 0.9)}${o.janela || ''}</g>`;
  s += `<rect x="${jx - 14}" y="592" width="258" height="26" rx="8" fill="#6B4A33" ${stk(6)}/>`;
  s += `<rect x="-300" y="1180" width="1700" height="900" fill="#2A1E1A"/><line x1="-300" y1="1180" x2="1400" y2="1180" ${stk(7)}/>`;
  return s;
}
// quarto de hoje, à noite
function quarto(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="${o.parede || '#2C3142'}"/>`;
  s += `<rect x="${o.janX ?? 700}" y="280" width="280" height="360" rx="12" fill="#141526" ${stk(8)}/><line x1="${(o.janX ?? 700) + 140}" y1="280" x2="${(o.janX ?? 700) + 140}" y2="640" ${stk(6)}/>`;
  s += `<rect x="-300" y="1160" width="1700" height="900" fill="${o.chao || '#3A3242'}"/><line x1="-300" y1="1160" x2="1400" y2="1160" ${stk(7)}/>`;
  return s;
}
// saco pesado nas costas (1 Coríntios 10:13): k é o tamanho
const saco = (k) => (x, y) => `<g transform="translate(${f1(x + 10)} ${f1(y - 60)}) scale(${r3(k)})"><path d="M -110 40 Q -140 -120 -20 -150 L 30 -150 Q 140 -120 110 40 Q 0 80 -110 40 Z" fill="#7A6450" ${stk(6)}/><path d="M -30 -150 Q 0 -190 30 -150" fill="none" ${stk(8)}/><path d="M -60 -60 q 30 20 60 0" fill="none" stroke="#5A4A3A" stroke-width="6"/></g>`;
const celular = (x, y) => `<g transform="translate(${f1(x)} ${f1(y - 40)}) rotate(-8)"><rect x="-44" y="-80" width="88" height="160" rx="14" fill="#1E1E24" ${stk(5)}/><rect x="-36" y="-70" width="72" height="140" rx="8" fill="#F6F1E8"/><circle cx="0" cy="-48" r="9" fill="${C.b500}"/>` + [0, 1, 2, 3, 4].map((i) => `<rect x="-26" y="${-30 + i * 18}" width="${i % 2 ? 40 : 52}" height="7" rx="3" fill="#8A8478"/>`).join('') + `</g>`;
// peneira com o trigo (Lucas 22:31)
function peneira(x, y, s, t, sac) {
  const dx = Math.sin(t * 22) * 26 * sac, rot = Math.sin(t * 22) * 6 * sac;
  let g = '';
  const r = rng(3);
  for (let i = 0; i < 26; i++) { const ph = (t * (0.9 + r() * 0.6) + r()) % 1, px = -150 + r() * 300; g += `<ellipse cx="${f1(px + Math.sin(i) * 10)}" cy="${f1(40 + ph * 520)}" rx="9" ry="14" fill="#E4B750" opacity="${r3(sac * (1 - ph))}" ${stk(2.5)}/>`; }
  g += `<g transform="translate(${f1(dx)} 0) rotate(${f1(rot)})"><ellipse cx="0" cy="0" rx="230" ry="70" fill="#8A6440" ${stk(7)}/><ellipse cx="0" cy="-8" rx="200" ry="52" fill="#3A2A1E"/>`;
  for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = r(); g += `<ellipse cx="${f1(Math.cos(a) * d * 170)}" cy="${f1(-10 + Math.sin(a) * d * 40)}" rx="10" ry="15" fill="#E4B750" ${stk(2.5)} transform="rotate(${f1(r() * 180)} ${f1(Math.cos(a) * d * 170)} ${f1(-10 + Math.sin(a) * d * 40)})"/>`; }
  g += `<path d="M -230 0 Q 0 140 230 0" fill="none" ${stk(7)}/></g>`;
  return G(x, y, s, g);
}
// fogueira do pátio (Lucas 22:55)
function fogueira(x, y, s, t, k = 1) {
  return `<circle cx="${f1(x)}" cy="${f1(y - 60 * s)}" r="${f1(380 * s * (0.6 + 0.4 * k))}" fill="url(#jzGlow)" opacity="${r3(0.55 * k)}"/>` +
    G(x, y, s, flame(0, 0, 40, (110 + 14 * Math.sin(t * 9)) * k, '#FF8A3D') + flame(0, 0, 22, (70 + 10 * Math.sin(t * 13)) * k, '#FFD27A') + `<path d="M -70 12 L 70 -4 M -60 -4 L 64 14" ${stk(18)}/><path d="M -70 12 L 70 -4 M -60 -4 L 64 14" stroke="#6B4A33" stroke-width="9" stroke-linecap="round"/>`);
}

// ====================================================================== cenas
// ------------------------------------------------------------------ 0. "O diabo tem que pedir permissão. E isso tá na Bíblia."
// A tenda de Jó à noite dentro de um anel de luz; a sombra chega pela direita e para no anel. Em "permissão", o anel
// brilha e a sombra recua; em "Bíblia", a câmera abre.
function scAbertura(t) {
  const tP = wtp(0, 'permissão'), tB = wtp(0, 'bíblia');
  let s = campoJo(t);
  for (let i = 0; i < 4; i++) s += sheep(560 + i * 70 - (i % 2) * 40, 1230 + (i % 2) * 30, 0.75, t, i % 2 ? 1 : -1);
  const fl = 0.8 * Math.max(0, 1 - Math.abs(t - tP - 0.1) / 0.35);
  s += anel(470, 1240, 420, 120, 1, t, { flash: fl });
  const chega = E.out(prog(t, 0, tP - 0.1)), recua = EZ.over(prog(t, tP, tP + 0.4));
  s += sombra(lerp(1280, 1010, chega) + 90 * recua, lerp(1060, 1120, chega), 1.25 - 0.15 * recua, t, 1, { dir: -1 });
  s += `<circle cx="900" cy="1200" r="${f1(120 + 200 * fl)}" fill="url(#jzGlowW)" opacity="${r3(fl)}"/>`;
  const [tx, ty] = tremor(t, tP, 10, 0.35);
  return out(cam(s, kfe(t, [[0, 900], [tP, 860], [tB, 640]]), kf(t, [[0, 1130], [tB, 1050]]), kfe(t, [[0, 1.6], [tP - 0.05, 1.7], [tP + 0.2, 1.85], [tB, 1.05]], EZ.over), tx, ty), { vig: 1.3 });
}

// ------------------------------------------------------------------ 1. "Muita gente imagina Deus de um lado, o diabo do outro, meio a meio, e você no meio."
// Cabo de guerra: a luz à esquerda, a sombra à direita, e você no meio, puxado pelos dois braços.
function cabo(t, o) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#1E1A28"/>`;
  s += `<rect x="-300" y="1160" width="1700" height="900" fill="#2A2434"/><line x1="-300" y1="1160" x2="1400" y2="1160" ${stk(7)}/>`;
  const L = o.luz, D = o.sombra, sw = o.balanco || 0;
  if (L > 0) s += `<circle cx="80" cy="840" r="${f1(420 * L)}" fill="url(#jzGlowW)" opacity="${r3(L)}"/><circle cx="80" cy="840" r="${f1(110 * L)}" fill="#FFF3D0" opacity="${r3(L)}"/>`;
  s += sombra(1010, 840, 1.05 * D * (o.encolhe ?? 1), t, Math.min(1, D * 1.5), { dir: 1 });
  const vx = 540 + sw * 30, hy = -250;
  // as cordas: da luz até a mão esquerda, da sombra até a direita
  const cordaL = L > 0.05 ? `<path d="M 160 ${f1(840)} Q ${f1((160 + vx - 170) / 2)} ${f1(900 + 20 * Math.sin(t * 4))} ${f1(vx - 170 * 1.1)} ${f1(1420 + hy * 1.1)}" fill="none" stroke="#E8D3A0" stroke-width="12" ${o.cortaL ? 'opacity="0"' : ''}/>` : '';
  const cordaD = D > 0.05 && !o.cortaD ? `<path d="M 930 ${f1(860)} Q ${f1((930 + vx + 170) / 2)} ${f1(930 + 20 * Math.sin(t * 4 + 1))} ${f1(vx + 170 * 1.1)} ${f1(1420 + hy * 1.1)}" fill="none" stroke="#3A2E48" stroke-width="12"/>` : '';
  s += cordaL + cordaD;
  s += fig({ x: vx, y: 1420, s: 1.1, c: VOCE, t, lean: sw * 6, tilt: -sw * 5, bob: Math.sin(t * 3) * 3,
    face: { look: [sw * -0.8, 0.1], wide: o.medo ?? 0.4, brow: [[0, 0.8], [0, 0.8]], curve: -0.4, blink: piscar(t, 2) },
    armL: { to: [-170, hy], hand: 'fist' }, armR: { to: o.cortaD ? [120, -140] : [170, hy], hand: 'fist' } }).tudo;
  return s;
}
function scMeio(t) {
  const T0 = at(1), T1 = at(2), tD = wtp(1, 'deus'), tDi = wtp(1, 'diabo'), tM = wtp(1, 'meio'), tV = wtp(1, 'você');
  const s = cabo(t, { luz: E.out(prog(t, tD - 0.2, tD + 0.3)), sombra: E.out(prog(t, tDi - 0.2, tDi + 0.3)), balanco: Math.sin(t * 2.6) * prog(t, tM - 0.3, tM) });
  return out(cam(s, kfe(t, [[T0, 540], [tD, 300], [tDi, 780], [tM, 540]], E.inOut), kfe(t, [[T0, 1000], [tV, 1000], [T1, 930]]), kfe(t, [[T0, 1.25], [tM, 1.0], [tV, 1.0], [T1, 1.35]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 2. "Não é assim. São quatro limites, e o quarto é o maior."
// Em "Não", a corda da sombra arrebenta e ela encolhe; depois quatro colunas de luz sobem do chão, a quarta maior.
function scQuatro(t) {
  const T0 = at(2), T1 = at(3), tN = wtp(2, 'não'), tQ = wtp(2, 'quatro'), tM = wtp(2, 'maior');
  const corta = t > tN + 0.05, enc = E.out(prog(t, tN + 0.05, tN + 0.6));
  let s = cabo(t, { luz: 1, sombra: 1, encolhe: lerp(1, 0.45, enc), cortaD: corta, medo: lerp(0.4, 0.1, enc) });
  const alt = [260, 300, 340, 560];
  for (let i = 0; i < 4; i++) {
    const ti = i < 3 ? tQ + i * 0.3 : tM - 0.15, p = EZ.over(prog(t, ti - 0.1, ti + 0.3)), x = 210 + i * 220, h = alt[i] * p;
    if (p <= 0.01) continue;
    s += `<rect x="${x - 26}" y="${f1(1700 - h)}" width="52" height="${f1(h)}" rx="26" fill="#FFE7A0" opacity="0.95"/><rect x="${x - 70}" y="${f1(1700 - h - 40)}" width="140" height="${f1(h + 80)}" rx="70" fill="#FFC94A" opacity="0.25" filter="url(#jzBlur16)"/>`;
  }
  const vai = E.inOut(prog(t, tQ - 0.4, tQ + 0.2));
  return out(cam(s, kfe(t, [[T0, 540], [tM, 560], [T1, 760]]), lerp(1000, 1300, vai), kfe(t, [[T0, 1.05], [tN + 0.1, 1.2], [tQ - 0.4, 1.22], [tQ + 0.2, 0.95], [tM, 1.0], [T1, 1.15]], EZ.over), ...tremor(t, tN + 0.05, 12, 0.35)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 3. "E no fim, a oração que Jesus fez por um amigo, na noite em que ele ia cair."
// A sala da ceia: Jesus olha para Pedro; em "cair", a câmera vai no rosto de Pedro e a lamparina treme.
function ceia(t, o = {}) {
  let s = salaCeia(t, o);
  s += `<circle cx="540" cy="980" r="640" fill="url(#jzGlow)" opacity="0.4"/>`;
  [[150, 1260, 0.85, 0], [980, 1260, 0.85, 1]].forEach(([x, y, k, i]) => {
    if (o.semApost) return;
    s += fig({ x, y, s: k, c: { ...APOST, skin: ['#A86B3C', '#B98458'][i], robe: ['#5E6B4C', '#6B4A5A'][i] }, t, face: { look: [i ? -1 : 1, 0.2], curve: 0, blink: piscar(t, i + 6) }, flip: i === 1 }).tudo;
  });
  s += o.jesus ?? fig({ x: 360, y: 1480, s: 1.25, c: JESUS, t, bob: Math.sin(t * 2) * 2, face: { look: [1, 0.15], curve: 0.1, blink: piscar(t, 1), ...(o.jf || {}) }, armR: o.jaR || { to: [110, -150] }, armL: { to: [-104, -150] } }).tudo;
  s += o.pedro ?? fig({ x: 730, y: 1480, s: 1.25, c: PEDRO, t, bob: Math.sin(t * 2.2) * 2, face: { look: [-1, 0.1], curve: 0.2, blink: piscar(t, 3), ...(o.pf || {}) }, armR: { to: [110, -150] }, armL: { to: [-110, -150] } }).tudo;
  s += mesa(540, 1230, 900, t) + lamparina(540, 1196, 1.2, t);
  return s;
}
function scAmigo(t) {
  const T0 = at(3), T1 = at(4), tO = wtp(3, 'oração'), tC = wtp(3, 'cair');
  const s = ceia(t, { pf: { look: [-0.6, 0.6], lid: 0.2 * prog(t, tC - 0.3, tC), brow: [[0, 0.4], [0, 0.4]], curve: lerp(0.2, -0.3, prog(t, tC - 0.3, tC)) } });
  const vai = E.inOut(prog(t, tC - 0.5, tC + 0.1));
  return out(cam(s, lerp(kf(t, [[T0, 540], [tO, 420]]), 730, vai), lerp(1120, 1080, vai), kfe(t, [[T0, 1.0], [tO, 1.12], [tC - 0.5, 1.15], [tC + 0.1, 1.6]], E.inOut)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 4. "Primeiro: ele não age sem permissão."
// Jó na porta da tenda, dentro do anel; a sombra rodeia por fora, sem entrar. A câmera desce do alto.
function jo(t, o = {}) {
  return fig({ x: o.x ?? 470, y: o.y ?? 1340, s: o.s ?? 1.15, c: o.c || JO, t, lean: o.lean || 0, tilt: o.tilt ?? 0, bob: Math.sin(t * 2) * 2,
    face: { look: o.look || [0.6, 0], curve: o.curve ?? 0.2, lid: o.lid || 0, brow: o.brow, wide: o.wide || 0, blink: piscar(t, 4) },
    armR: o.armR || { to: [104, -150] }, armL: o.armL || { to: [-104, -150] } }).tudo;
}
function scPrimeiro(t) {
  const T0 = at(4), T1 = at(5), tP = wtp(4, 'permissão');
  let s = campoJo(t, { tx: 240 });
  for (let i = 0; i < 5; i++) s += sheep(640 + i * 70 - (i % 2) * 50, 1190 + (i % 2) * 26, 0.62, t, i % 2 ? 1 : -1);
  const fl = 0.7 * Math.max(0, 1 - Math.abs(t - tP - 0.1) / 0.35), a = t * 0.9;
  s += anelTras(520, 1300, 470, 130, 1, t, { flash: fl, id: 4 });
  const sx = 520 + Math.cos(a) * 640, sy = 1300 + Math.sin(a) * 170;
  const atras = Math.sin(a) < 0;
  if (atras) s += sombra(sx, sy - 160, 0.85, t, 0.95, { dir: -Math.sign(Math.cos(a + 1.57)) });
  s += jo(t, { look: [Math.cos(a) * 0.8, 0.1], curve: 0.1, wide: 0.15 });
  s += anelFrente(520, 1300, 470, 130, 1, t, { flash: fl, id: 4 });
  if (!atras) s += sombra(sx, sy - 160, 1.0, t, 0.95, { dir: -Math.sign(Math.cos(a + 1.57)) });
  return out(cam(s, 540, kfe(t, [[T0, 820], [T1, 1080]]), kfe(t, [[T0, 0.95], [T1, 1.2]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 5. "Em Jó, Deus diz a Satanás: 'apenas não encoste um dedo nele'."
// A luz desce do alto; o anel encolhe até ficar só em volta de Jó (o que ele tinha fica de fora, Jó 1:12).
function scDedo(t) {
  const T0 = at(5), T1 = at(6), tDz = wtp(5, 'diz'), tA = wtp(5, 'apenas'), tN = wtp(5, 'nele');
  let s = campoJo(t, { tx: 240 });
  for (let i = 0; i < 5; i++) s += sheep(640 + i * 70 - (i % 2) * 50, 1190 + (i % 2) * 26, 0.62, t, i % 2 ? 1 : -1);
  s += luzAlto(470, t, E.out(prog(t, tDz - 0.3, tDz + 0.4)), 300);
  const enc = E.inOut(prog(t, tA, tN + 0.1)), rx = lerp(470, 170, enc), ry = lerp(130, 52, enc), fl = 0.8 * Math.max(0, 1 - Math.abs(t - tN - 0.15) / 0.4);
  s += anelTras(470, 1350, rx, ry, 1, t, { id: 5, flash: fl });
  s += sombra(lerp(1150, 900, prog(t, T0, tA)), 1080, 1.05, t, 1, { dir: -1 });
  s += jo(t, { x: 470, y: 1350, look: [0.3, -0.6], wide: 0.3, curve: 0 });
  s += anelFrente(470, 1350, rx, ry, 1, t, { id: 5, flash: fl });
  return out(cam(s, kfe(t, [[T0, 620], [tN, 520]]), kfe(t, [[T0, 1000], [tN, 1080]]), kfe(t, [[T0, 1.0], [tA, 1.05], [tN + 0.2, 1.4]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 6. "Satanás volta, quer mais, e ouve outro limite: 'apenas poupe a vida dele'."
// Jó sozinho, de luto, cabeça baixa; a sombra volta maior em "volta" e aperta; em "poupe", a luz desce e o anel
// fecha rente a ele (Jó 2:6).
function scPoupe(t) {
  const T0 = at(6), T1 = at(7), tV = wtp(6, 'volta'), tMa = wtp(6, 'mais'), tP = wtp(6, 'poupe'), tVi = wtp(6, 'vida');
  let s = campoJo(t, { tenda: false, seed: 19 }) + `<rect x="-300" y="-200" width="1700" height="2400" fill="#0A0812" opacity="0.35"/>`;
  const vem = EZ.over(prog(t, tV - 0.1, tV + 0.4)), cresce = E.out(prog(t, tMa - 0.1, tMa + 0.5)), luz = E.out(prog(t, tP - 0.3, tP + 0.3));
  s += luzAlto(520, t, luz, 280);
  const fl = 0.8 * Math.max(0, 1 - Math.abs(t - tVi) / 0.4);
  s += anelTras(520, 1360, 190, 56, 1, t, { id: 6, flash: fl });
  s += sombra(lerp(1300, 900, vem) + 60 * luz, lerp(1000, 1040, vem), lerp(1.0, 1.5, cresce) - 0.25 * luz, t, 1, { dir: -1 });
  s += jo(t, { c: JO_LUTO, x: 520, y: 1360, s: 1.2, lean: 6, tilt: 10 - 10 * luz, look: [0.2 + 0.4 * cresce, lerp(0.9, -0.6, luz)], lid: lerp(0.5, 0.1, luz), curve: -0.5, brow: [[0, 0.8], [0, 0.8]], armL: { to: [-60, -170], front: true }, armR: { to: [60, -170], front: true } });
  s += anelFrente(520, 1360, 190, 56, 1, t, { id: 6, flash: fl });
  return out(cam(s, kfe(t, [[T0, 560], [tMa, 680], [tP, 560]]), kf(t, [[T0, 1000], [T1, 960]]), kfe(t, [[T0, 1.1], [tV + 0.1, 1.25], [tP - 0.2, 1.3], [T1, 1.5]], EZ.over), ...tremor(t, tV, 8, 0.3)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 7. "Duas vezes, Deus põe a linha."
// Duas linhas de luz riscam o chão, uma em "Duas" e a outra em "linha"; a sombra bate e para.
function scLinha(t) {
  const T0 = at(7), T1 = at(8), tD = wtp(7, 'duas'), tL = wtp(7, 'linha');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#1A1622"/><rect x="-300" y="900" width="1700" height="1200" fill="#2E2836"/><line x1="-300" y1="900" x2="1400" y2="900" ${stk(7)}/>`;
  s += linhaLuz(-100, 1120, 1180, 1060, E.out(prog(t, tD - 0.15, tD + 0.25)), t, 12);
  s += linhaLuz(-100, 1420, 1180, 1340, E.out(prog(t, tL - 0.2, tL + 0.2)), t, 16, 0.6 * Math.max(0, 1 - Math.abs(t - tL - 0.2) / 0.4));
  const bate = EZ.over(prog(t, T0, tD + 0.2));
  s += sombra(lerp(560, 540, bate), lerp(600, 900, bate), 1.15, t, 1, { dir: 1, seed: 8 });
  return out(cam(s, 540, kfe(t, [[T0, 860], [tL, 1060]]), kfe(t, [[T0, 1.05], [tL - 0.1, 1.15], [tL + 0.2, 1.3]], EZ.over), ...tremor(t, tD + 0.15, 8, 0.3)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 8. "Segundo: ele não pode te tentar além do que você suporta."
// Você carrega um saco que cresce; em "suporta", ele para de crescer no contorno de luz.
function carrega(t, k, o = {}) {
  let s = quarto(t, { parede: '#2E2A3A', chao: '#3A3442' });
  s += sombra(980, 700, 0.9, t, o.sombra ?? 0.8, { dir: -1, seed: 12 });
  if (o.luz) s += luzAlto(500, t, o.luz, 300);
  const peso = o.peso ?? k;
  const F = fig({ x: 520, y: 1460, s: 1.2, c: VOCE, t, lean: 4 + 10 * peso, tilt: 6 * peso, bob: Math.sin(t * 2.6) * 2 - 10 * peso,
    face: { look: [0.4, 0.5 - 0.5 * (o.olha || 0)], curve: lerp(0, -0.5, peso), brow: [[0, 0.7 * peso], [0, 0.7 * peso]], lid: 0.2 * peso, blink: piscar(t, 2) },
    armR: { to: [96, -360], hand: 'fist' }, armL: { to: [-112, -170], hand: 'fist' } });
  const kk = 0.7 + 0.8 * k, bx = 520 + 1.2 * 150, by = 1460 - 1.2 * 300 - 10 * peso;
  s += saco(kk)(bx, by + 60 * kk) .replace('<g ', `<g opacity="1" `);
  s += F.tudo;
  return s;
}
function scSegundo(t) {
  const T0 = at(8), T1 = at(9), tT = wtp(8, 'tentar'), tS = wtp(8, 'suporta');
  const k = E.inOut(prog(t, tT - 0.2, tS)), lim = 0.6 * Math.max(0, 1 - Math.abs(t - tS - 0.1) / 0.5);
  let s = carrega(t, k);
  // o contorno de luz do tamanho que você aguenta
  s += OP(clamp(prog(t, tT, tT + 0.4)), `<g transform="translate(${f1(520 + 1.2 * 150 + 10)} ${f1(1460 - 1.2 * 300 - 10 * k + 60 * 1.5 - 60)}) scale(1.5)"><path d="M -110 40 Q -140 -120 -20 -150 L 30 -150 Q 140 -120 110 40 Q 0 80 -110 40 Z" fill="none" stroke="#FFE7A0" stroke-width="${f1(4 + 6 * lim)}" stroke-dasharray="14 10" opacity="${r3(0.6 + lim)}"/></g>`);
  return out(cam(s, kfe(t, [[T0, 520], [T1, 560]]), kfe(t, [[T0, 1100], [T1, 900]]), kfe(t, [[T0, 1.3], [T1, 1.0]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 9. "Deus 'não permitirá que vocês sejam tentados além do que podem suportar'."
// A luz desce e alivia o peso: o saco fica do mesmo tamanho e você se endireita.
function scSuportar(t) {
  const T0 = at(9), T1 = at(10), tP = wtp(9, 'permitirá'), tS = wtp(9, 'suportar');
  const luz = E.out(prog(t, T0, tP + 0.3)), alivia = E.inOut(prog(t, tP, tS + 0.3));
  const s = carrega(t, 1, { luz, peso: lerp(1, 0.25, alivia), olha: alivia, sombra: lerp(0.8, 0.3, alivia) });
  return out(cam(s, kfe(t, [[T0, 560], [T1, 520]]), kfe(t, [[T0, 900], [T1, 880]]), kfe(t, [[T0, 1.0], [T1, 1.25]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 10. "E, junto com a tentação, vem o escape."
// Sala escura com a sombra nas paredes; em "escape", uma porta de luz se abre e você se vira para ela.
function scEscape(t) {
  const T0 = at(10), T1 = at(11), tE = wtp(10, 'escape');
  let s = quarto(t, { parede: '#221E2C', chao: '#2E2838' });
  s += sombra(150, 600, 1.1, t, 0.9, { dir: 1, seed: 21 }) + sombra(980, 520, 1.0, t, 0.9, { dir: -1, seed: 22 });
  const abre = EZ.over(prog(t, tE - 0.2, tE + 0.35));
  s += `<rect x="740" y="640" width="240" height="520" fill="#141018" ${stk(8)}/>`;
  if (abre > 0) s += `<circle cx="860" cy="900" r="${f1(520 * abre)}" fill="url(#jzGlowW)" opacity="${r3(0.9 * clamp(abre))}"/><rect x="${f1(860 - 120 * clamp(abre))}" y="640" width="${f1(240 * clamp(abre))}" height="520" fill="#FFF3D0"/><path d="M 980 1160 L 1300 1900 L 420 1900 L 740 1160 Z" fill="url(#jzBeam)" opacity="${r3(0.8 * clamp(abre))}"/>`;
  s += fig({ x: 400, y: 1440, s: 1.2, c: VOCE, t, bob: Math.sin(t * 2.4) * 2, tilt: lerp(-4, 4, abre),
    face: { look: [lerp(-0.6, 1, abre), lerp(0.4, -0.1, abre)], wide: 0.4 * abre, curve: lerp(-0.4, 0.3, abre), brow: [[0, 0.6 * (1 - abre)], [0, 0.6 * (1 - abre)]], blink: piscar(t, 5) },
    armR: { to: [lerp(110, 200, abre), lerp(-140, -260, abre)], hand: 'open', front: true }, armL: { to: [-104, -150] } }).tudo;
  return out(cam(s, kfe(t, [[T0, 460], [tE, 600]]), kfe(t, [[T0, 1000], [T1, 960]]), kfe(t, [[T0, 1.3], [tE - 0.2, 1.2], [tE + 0.2, 1.0]], EZ.over)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 11-13. Tiago 4:7 na rua à noite
// Você firme, a sombra girando; em "Submetam", a cabeça se inclina para a luz; em "Resistam", o braço estende; em
// "fugirá", a sombra foge para fora do quadro.
function rua(t) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#151826"/>` + stars(t, 30, 61, 500, 0.7);
  [[-40, 260, 520], [260, 200, 620], [700, 280, 560], [960, 220, 640]].forEach(([x, w, h], i) => { s += `<rect x="${x}" y="${1160 - h}" width="${w}" height="${h}" fill="${['#232838', '#1E2232'][i % 2]}" ${stk(6)}/>`; for (let j = 0; j < 3; j++) s += `<rect x="${x + 40 + (j % 2) * 90}" y="${1160 - h + 60 + j * 140}" width="50" height="70" fill="${(i + j) % 3 ? '#3A3E52' : '#FFD27A'}" ${stk(4)}/>`; });
  s += `<rect x="-300" y="1160" width="1700" height="900" fill="#2A2C38"/><line x1="-300" y1="1160" x2="1400" y2="1160" ${stk(7)}/>`;
  s += `<line x1="180" y1="1160" x2="180" y2="600" ${stk(14)}/><circle cx="180" cy="590" r="26" fill="#FFE3A3" ${stk(5)}/><circle cx="180" cy="600" r="240" fill="url(#jzGlow)" opacity="0.4"/>`;
  return s;
}
function voceRua(t, o) {
  return fig({ x: o.x ?? 540, y: o.y ?? 1460, s: o.s ?? 1.25, c: VOCE, t, lean: o.lean || 0, tilt: o.tilt || 0, bob: Math.sin(t * 2.4) * 2,
    face: { look: o.look || [0.5, 0], wide: o.wide || 0, curve: o.curve ?? 0, lid: o.lid || 0, brow: o.brow, eyes: o.eyes, blink: o.semPiscar ? 0 : piscar(t, 3) },
    armR: o.armR || { to: [104, -150] }, armL: o.armL || { to: [-104, -150] } }).tudo;
}
function scTerceiro(t) {
  const T0 = at(11), T1 = at(12), tR = wtp(11, 'resiste');
  let s = rua(t);
  const a = t * 1.6, firme = E.out(prog(t, tR - 0.2, tR + 0.3));
  const sx = 540 + Math.cos(a) * lerp(330, 380, firme), sy = 1100 + Math.sin(a) * 90;
  if (Math.sin(a) < 0) s += sombra(sx, sy - 100, 0.9, t, lerp(1, 0.7, firme), { dir: -Math.sign(Math.cos(a + 1.57)), seed: 31 });
  s += voceRua(t, { look: [Math.cos(a) * 0.7 * (1 - firme), 0.1], wide: lerp(0.3, 0, firme), brow: [[lerp(0, 0.8, firme), 0], [lerp(0, 0.8, firme), 0]], curve: lerp(-0.3, -0.1, firme), armL: { to: [-120, -120], hand: 'fist' }, armR: { to: [120, -120], hand: 'fist' } });
  if (Math.sin(a) >= 0) s += sombra(sx, sy - 100, 1.0, t, lerp(1, 0.7, firme), { dir: -Math.sign(Math.cos(a + 1.57)), seed: 31 });
  return out(cam(s, 540, kfe(t, [[T0, 1000], [tR, 940]]), kfe(t, [[T0, 1.0], [tR - 0.1, 1.08], [tR + 0.2, 1.3]], EZ.over)), { vig: 1.3 });
}
const T_RES = wtp(12, 'resistam') - 0.12;
function scSubmetam(t) {
  const T0 = at(12), tS = wtp(12, 'submetamse'), tD = wtp(12, 'deus');
  let s = rua(t) + luzAlto(540, t, E.out(prog(t, tS - 0.2, tD)), 280);
  const inc = E.inOut(prog(t, tS - 0.1, tD + 0.2));
  s += sombra(950, 980, 0.9, t, 0.8, { dir: -1, seed: 31 });
  s += voceRua(t, { lean: 3 * inc, tilt: 14 * inc, look: [0, lerp(0, 0.9, inc)], lid: 0.7 * inc, curve: 0.3 * inc, armL: { to: [-50, -200], front: true }, armR: { to: [50, -200], front: true } });
  return out(cam(s, 540, kfe(t, [[T0, 960], [T_RES, 900]]), kfe(t, [[T0, 1.05], [T_RES, 1.35]], E.inOut)), { vig: 1.2 });
}
function scResistam(t) {
  const T0 = T_RES, T1 = at(13), tR = wtp(12, 'resistam'), tF = wtp(12, 'fugirá');
  let s = rua(t) + luzAlto(540, t, 0.6, 280);
  const est = EZ.over(prog(t, tR - 0.1, tR + 0.25)), foge = E.in(prog(t, tF - 0.1, tF + 0.45));
  s += sombra(lerp(900, 1700, foge), lerp(980, 700, foge), lerp(1.0, 0.5, foge), t, 1 - 0.6 * foge, { dir: -1, seed: 31 });
  if (foge > 0 && foge < 1) s += riscos(t, { y0: 600, y1: 1100, c: '#3A2E48', op: 0.6 * (1 - foge), sp: 2600 });
  s += voceRua(t, { x: 440, brow: [[0.9, 0], [0.9, 0]], look: [1, 0], curve: -0.1, armR: { to: [lerp(110, 210, est), lerp(-150, -300, est)], hand: 'open', front: true, l1: 100, l2: 96 }, armL: { to: [-110, -130], hand: 'fist' } });
  return out(cam(s, kfe(t, [[T0, 560], [tF, 640]]), kfe(t, [[T0, 900], [T1, 960]]), kfe(t, [[T0, 1.3], [tR + 0.2, 1.4], [tF, 1.3], [T1, 1.05]], EZ.over), ...tremor(t, tF, 10, 0.35)), { vig: 1.2 });
}
// ------------------------------------------------------------------ 13. "Primeiro perto de Deus. Depois o não."
// Close: olhos fechados na luz; em "não", os olhos abrem e o braço estende, com empurrão rápido.
function scPerto(t) {
  const T0 = at(13), T1 = at(14), tP = wtp(13, 'perto'), tN = wtp(13, 'não');
  let s = rua(t) + `<rect x="-300" y="-200" width="1700" height="2400" fill="#000" opacity="0.25"/>` + luzAlto(540, t, 0.9, 300) + `<circle cx="540" cy="900" r="${f1(520 + 60 * prog(t, T0, tP))}" fill="url(#jzGlowW)" opacity="0.55"/>`;
  const no = EZ.over(prog(t, tN - 0.1, tN + 0.2));
  s += sombra(1060, 820, 0.8, t, 0.7 * (1 - prog(t, tN, tN + 0.5)), { dir: -1, seed: 32 });
  s += voceRua(t, { y: 1560, s: 1.6, look: [lerp(0, 0.8, no), lerp(-0.6, 0, no)], lid: lerp(1, 0, no), brow: [[lerp(0, 0.9, no), lerp(0.4, 0, no)], [lerp(0, 0.9, no), lerp(0.4, 0, no)]], curve: lerp(0.4, -0.1, no), semPiscar: no < 0.5, armR: { to: [lerp(70, 230, no), lerp(-200, -300, no)], hand: 'open', front: true, l1: 100, l2: 96 }, armL: { to: [-70, -200], front: true } });
  return out(cam(s, kfe(t, [[T0, 540], [tN, 600]]), kfe(t, [[T0, 900], [tN, 860]]), kfe(t, [[T0, 1.05], [tN - 0.1, 1.15], [tN + 0.15, 1.38], [T1, 1.42]], EZ.over), ...tremor(t, tN, 8, 0.3)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 14-15. Romanos 8:38-39
// Você dentro de uma luz grande; a sombra tenta entrar e escorrega por fora; "nem anjos nem demônios": várias sombras
// rodeiam a luz e nenhuma entra. A câmera abre.
function bolha(t, r, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#141220"/>` + stars(t, 50, 71, 1900, 0.6);
  s += `<circle cx="540" cy="1000" r="${f1(r * 1.5)}" fill="url(#jzGlow)" opacity="0.55"/><circle cx="540" cy="1000" r="${f1(r)}" fill="url(#jzGlowW)" opacity="0.8"/><circle cx="540" cy="1000" r="${f1(r * 0.98)}" fill="none" stroke="#FFE7A0" stroke-width="6" opacity="0.6"/>`;
  s += fig({ x: 540, y: 1240, s: 1.0, c: VOCE, t, bob: Math.sin(t * 2) * 3, face: { look: o.look || [0, -0.3], eyes: o.eyes, curve: 0.5, blink: piscar(t, 4) }, armL: { to: [-70, -190], front: true }, armR: { to: [70, -190], front: true } }).tudo;
  return s;
}
function scQuarto(t) {
  const T0 = at(14), T1 = at(15), tS = wtp(14, 'separar'), tA = wtp(14, 'amor');
  const cresce = E.out(prog(t, tA - 0.2, tA + 0.5));
  let s = bolha(t, lerp(330, 420, cresce), { eyes: t > tA ? 'feliz' : null });
  const vai = EZ.over(prog(t, tS - 0.5, tS)), bate = prog(t, tS, tS + 0.6);
  const ang = -0.6 + bate * 1.6, rr = lerp(900, 420, vai) + 80 * bate;
  s += sombra(540 + Math.cos(ang) * rr, 1000 + Math.sin(ang) * rr, 0.9, t, 1, { dir: -1, seed: 41 });
  return out(cam(s, 540, kfe(t, [[T0, 1000], [T1, 980]]), kfe(t, [[T0, 1.45], [tS, 1.3], [tA, 1.25], [T1, 1.1]], E.inOut), ...tremor(t, tS, 8, 0.3)), { vig: 1.2 });
}
function scNemAnjos(t) {
  const T0 = at(15), T1 = at(16);
  let s = bolha(t, 420, { eyes: 'feliz' });
  for (let i = 0; i < 5; i++) { const a = t * 1.2 + (i * Math.PI * 2) / 5, rr = 560 + 30 * Math.sin(t * 3 + i); s += sombra(540 + Math.cos(a) * rr, 1000 + Math.sin(a) * rr * 0.9, 0.6, t, clamp(prog(t, T0 + i * 0.15, T0 + i * 0.15 + 0.4)), { seed: 50 + i, dir: -Math.sign(Math.cos(a + 1.57)) }); }
  return out(cam(s, 540, 1000, kfe(t, [[T0, 1.1], [T1, 0.82]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 16. "Tá, mas então por que a gente ainda cai?"
// Você tropeça e cai de joelhos no quarto escuro, em "cai".
function scCai(t) {
  const T0 = at(16), T1 = at(17), tC = wtp(16, 'cai');
  let s = quarto(t, { parede: '#262232', chao: '#322C3C' });
  const c = EZ.snap(prog(t, tC - 0.15, tC + 0.1));
  s += fig({ x: lerp(480, 560, c), y: lerp(1460, 1560, c), s: 1.2, c: VOCE, t, lean: lerp(0, 22, c), tilt: lerp(0, 14, c), squash: 0.14 * c, bob: Math.sin(t * 2) * 2,
    face: { look: [0.3, lerp(0, 0.9, c)], wide: lerp(0.1, 0.5, c), curve: -0.5, brow: [[0, 0.8], [0, 0.8]], blink: piscar(t, 6) },
    armR: { to: [lerp(110, 150, c), lerp(-150, 20, c)], hand: 'open' }, armL: { to: [lerp(-110, -60, c), lerp(-150, 20, c)], hand: 'open', front: true } }).tudo;
  return out(cam(s, kfe(t, [[T0, 520], [tC, 560]]), kfe(t, [[T0, 1000], [tC, 1080]]), kfe(t, [[T0, 1.0], [tC - 0.1, 1.08], [tC + 0.15, 1.3]], EZ.over), ...tremor(t, tC, 12, 0.35)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 17. "Na última ceia, Jesus diz: 'Simão, Simão, Satanás pediu vocês para peneirá-los como trigo.'"
const T_PEN = wtp(17, 'peneirálos') - 0.12;
function scSimao(t) {
  const T0 = at(17), tJ = wtp(17, 'jesus'), tS = wtp(17, 'simão'), tSa = wtp(17, 'satanás'), tP = wtp(17, 'pediu');
  const vira = E.out(prog(t, tS - 0.2, tS + 0.2));
  const s = ceia(t, { jf: { look: [1, 0.1], curve: -0.1, brow: [[0.3, 0.5], [0.3, 0.5]], open: falar(t, tS - 0.05, T_PEN + 0.3) }, jaR: { to: [lerp(110, 200, vira), lerp(-150, -230, vira)], hand: 'open', front: true },
    pf: { look: [-1, -0.1], wide: 0.2 + 0.4 * prog(t, tSa, tP + 0.2), brow: [[0, 0.6], [0, 0.6]], curve: lerp(0.2, -0.3, prog(t, tSa, tP)) },
    janela: sombra(895, 470, 0.5, t, E.out(prog(t, tSa - 0.2, tSa + 0.4)), { seed: 61 }) });
  return out(cam(s, kfe(t, [[T0, 540], [tJ, 420], [tSa, 600]], E.inOut), kfe(t, [[T0, 1120], [tJ, 1080], [tSa, 1000]]), kfe(t, [[T0, 1.0], [tJ, 1.3], [tS, 1.35], [tSa, 1.15]], E.inOut)), { vig: 1.3 });
}
function scPeneira(t) {
  const T0 = T_PEN, T1 = at(18), tT = wtp(17, 'trigo');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#1C1418"/><circle cx="540" cy="860" r="620" fill="url(#jzGlow)" opacity="0.3"/>`;
  s += sombra(540, 520, 1.3, t, 0.7, { seed: 62 });
  s += peneira(540, 900, 1.3, t, E.out(prog(t, T0, T0 + 0.3)));
  return out(cam(s, 540, kfe(t, [[T0, 860], [T1, 980]]), kfe(t, [[T0, 1.3], [tT, 1.1], [T1, 1.05]], E.inOut), ...tremor(t, T0 + 0.1, 5, 0.5)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 18. "Pediu. De novo, permissão."
// Close em Jesus, sério; na janela, a sombra parada na linha de luz do parapeito, que brilha em "permissão".
function scPediu(t) {
  const T0 = at(18), T1 = at(19), tPd = wtp(18, 'pediu'), tPm = wtp(18, 'permissão');
  const fl = 0.8 * Math.max(0, 1 - Math.abs(t - tPm - 0.1) / 0.4);
  const jan = sombra(lerp(1060, 900, E.out(prog(t, T0, tPd + 0.3))), 470, 0.6, t, 1, { seed: 61, dir: 1 }) + linhaLuz(780, 600, 1010, 600, 1, t, 10, fl);
  let s = salaCeia(t, { id: 18, janela: jan }) + linhaLuz(766, 596, 1024, 596, 1, t, 10, fl);
  s += `<circle cx="380" cy="980" r="600" fill="url(#jzGlow)" opacity="0.35"/>` + lamparina(200, 1250, 1.2, t);
  s += fig({ x: 380, y: 1600, s: 1.6, c: JESUS, t, bob: Math.sin(t * 2) * 2, face: { look: [0.9, -0.2], curve: -0.1, brow: [[0.2, 0.4], [0.2, 0.4]], blink: piscar(t, 1) }, armR: { to: [110, -150] }, armL: { to: [-104, -150] } }).tudo;
  const vai = E.inOut(prog(t, tPm - 0.5, tPm));
  return out(cam(s, lerp(420, 860, vai), lerp(900, 560, vai), kfe(t, [[T0, 1.2], [tPm - 0.5, 1.25], [tPm + 0.1, 1.9]], E.inOut)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 19. "Mas eu orei por você, para que a sua fé não desfaleça."
// Jesus põe a mão no ombro de Pedro; a luz esquenta.
function scOrei(t) {
  const T0 = at(19), T1 = at(20), tO = wtp(19, 'orei'), tF = wtp(19, 'fé');
  const mao = E.inOut(prog(t, T0, tO + 0.1)), luz = E.out(prog(t, tO, tF + 0.3));
  let s = salaCeia(t, { id: 19 }) + `<circle cx="560" cy="940" r="${f1(520 + 200 * luz)}" fill="url(#jzGlow)" opacity="${r3(0.35 + 0.3 * luz)}"/>`;
  s += fig({ x: 700, y: 1560, s: 1.45, c: PEDRO, t, bob: Math.sin(t * 2.2) * 2, face: { look: [-1, -0.2], wide: 0.2, curve: lerp(-0.2, 0.2, luz), brow: [[0, 0.5], [0, 0.5]], blink: piscar(t, 3) }, armR: { to: [110, -150] }, armL: { to: [-110, -150] } }).tudo;
  s += fig({ x: 360, y: 1560, s: 1.45, c: JESUS, t, bob: Math.sin(t * 2) * 2, face: { look: [1, 0.1], curve: 0.4, open: falar(t, seg(19), fim(19)), blink: piscar(t, 1) },
    armR: { to: kf2(t, [[T0, [110, -150]], [tO - 0.2, [200, -260]], [tO + 0.1, [300, -296]]]), hand: 'mitt', front: true, l1: 110, l2: 106 }, armL: { to: [-104, -150] } }).tudo;
  s += mesa(540, 1330, 1000, t) + lamparina(540, 1296, 1.2, t);
  return out(cam(s, kfe(t, [[T0, 520], [T1, 540]]), kfe(t, [[T0, 1080], [T1, 1040]]), kfe(t, [[T0, 1.05], [T1, 1.3]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 20. "Jesus não pediu que Pedro não caísse. Pediu que a fé dele não acabasse."
// Pátio à noite: Pedro sentado perto da fogueira, cabeça baixa (Lucas 22:55-62). A fogueira baixa em "caísse" e não
// apaga em "acabasse".
function patio(t, fogo, o = {}) {
  let s = ceuNoite(t, 60, 81);
  s += `<rect x="-300" y="300" width="1700" height="860" fill="#2E2A36"/>` + muro(-300, 380, 1400, 1160, MURO_N, 9, 70);
  s += `<rect x="-300" y="1160" width="1700" height="900" fill="#3A3346"/><line x1="-300" y1="1160" x2="1400" y2="1160" ${stk(7)}/>`;
  s += fogueira(700, 1420, 1.1, t, fogo);
  return s;
}
function scFeNaoAcabou(t) {
  const T0 = at(20), T1 = at(21), tC = wtp(20, 'caísse'), tA = wtp(20, 'acabasse');
  const baixa = E.inOut(prog(t, tC - 0.2, tC + 0.4)), volta = E.out(prog(t, tA - 0.3, tA + 0.3));
  const fogo = lerp(1, 0.35, baixa) + 0.65 * volta;
  let s = patio(t, fogo);
  s += fig({ x: 380, y: 1520, s: 1.25, c: PEDRO, t, lean: 8, tilt: lerp(14, 6, volta), squash: 0.12, bob: -40,
    face: { look: [0.6, lerp(0.9, 0.4, volta)], lid: lerp(0.6, 0.3, volta), curve: -0.6, brow: [[0, 0.9], [0, 0.9]], blink: piscar(t, 3) },
    armL: { to: [-20, -160], front: true }, armR: { to: [60, -170], front: true } }).tudo;
  return out(cam(s, kfe(t, [[T0, 460], [T1, 560]]), kfe(t, [[T0, 1180], [T1, 1200]]), kfe(t, [[T0, 1.35], [tA, 1.15], [T1, 1.1]], E.inOut)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 21. "E disse: 'quando você se converter'. Quando. Não se."
// O dia nasce; Pedro se levanta e olha o sol. Em "Quando", empurrão; em "Não se", a câmera abre na luz.
function scQuando(t) {
  const T0 = at(21), T1 = at(22), tQ2 = wtp(21, 'quando', 2), tNs = wtp(21, 'não');
  const dia = E.inOut(prog(t, T0, tNs + 0.4)), sobe = E.out(prog(t, T0 + 0.2, tQ2));
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyNight)"/>` + OP(dia, `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyGold)"/>`);
  s += `<circle cx="760" cy="${f1(lerp(1180, 760, dia))}" r="120" fill="#FFE3A3"/><circle cx="760" cy="${f1(lerp(1180, 760, dia))}" r="${f1(420 + 200 * dia)}" fill="url(#jzGlowW)" opacity="${r3(0.4 + 0.4 * dia)}"/>`;
  s += hills(1090, 60, 0.004, 9, shade('#6E4A52', 0.8 + 0.3 * dia), 0) + `<rect x="-300" y="1160" width="1700" height="900" fill="${shade('#8A6A5A', 0.7 + 0.3 * dia)}"/><line x1="-300" y1="1160" x2="1400" y2="1160" ${stk(7)}/>`;
  s += fig({ x: 380, y: lerp(1560, 1480, sobe), s: 1.25, c: PEDRO, t, lean: lerp(8, -2, sobe), tilt: lerp(10, -6, sobe), squash: lerp(0.12, 0, sobe), bob: lerp(-40, 0, sobe) + Math.sin(t * 2) * 2,
    face: { look: [0.9, lerp(0.6, -0.5, sobe)], lid: lerp(0.5, 0, sobe), curve: lerp(-0.5, 0.4, dia), wide: 0.2 * sobe, brow: [[0, lerp(0.8, 0.2, sobe)], [0, lerp(0.8, 0.2, sobe)]], blink: piscar(t, 3) },
    armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo;
  return out(cam(s, kfe(t, [[T0, 460], [tQ2, 440], [tNs, 560]]), kfe(t, [[T0, 1000], [tQ2, 900], [T1, 960]]), kfe(t, [[T0, 1.1], [tQ2 - 0.1, 1.15], [tQ2 + 0.15, 1.4], [tNs, 1.35], [T1, 1.0]], EZ.over)), { vig: 0.9 });
}

// ------------------------------------------------------------------ 22. "Nunca foi meio a meio."
// O cabo de guerra volta: em "Nunca", a sombra encolhe de uma vez e a luz cresce.
function scNunca(t) {
  const T0 = at(22), T1 = at(23), tN = wtp(22, 'nunca');
  const vira = EZ.over(prog(t, tN - 0.1, tN + 0.3));
  let s = cabo(t, { luz: lerp(1, 1.5, vira), sombra: lerp(1, 0.35, vira), medo: lerp(0.4, 0, vira), balanco: -0.6 * vira });
  return out(cam(s, kfe(t, [[T0, 540], [T1, 480]]), kfe(t, [[T0, 1000], [T1, 960]]), kfe(t, [[T0, 0.95], [tN + 0.2, 1.08], [T1, 1.12]], EZ.over), ...tremor(t, tN, 8, 0.3)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 23. "De um lado, alguém que tem que pedir permissão."
// A sombra pequena, parada na linha de luz, que brilha em "permissão" (o 1º quadro de volta).
function scDeUmLado(t) {
  const T0 = at(23), T1 = at(24), tP = wtp(23, 'permissão');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#1A1622"/><rect x="-300" y="900" width="1700" height="1200" fill="#2E2836"/><line x1="-300" y1="900" x2="1400" y2="900" ${stk(7)}/>`;
  const fl = 0.8 * Math.max(0, 1 - Math.abs(t - tP - 0.1) / 0.4);
  s += sombra(560, 1000, 0.6, t, 1, { dir: 1, seed: 8 });
  s += linhaLuz(-100, 1180, 1180, 1140, 1, t, 14, fl) + `<circle cx="540" cy="1160" r="${f1(100 + 250 * fl)}" fill="url(#jzGlowW)" opacity="${r3(fl)}"/>`;
  return out(cam(s, 540, kfe(t, [[T0, 1060], [T1, 1080]]), kfe(t, [[T0, 1.05], [tP - 0.1, 1.15], [tP + 0.15, 1.35]], EZ.over)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 24. "Do outro, Jesus, que intercede por você."
// Jesus de joelhos, orando, na luz (Romanos 8:34); você de pé ao lado, olhando para ele. A câmera abre devagar.
function scIntercede(t) {
  const T0 = at(24), T1 = at(25), tI = wtp(24, 'intercede');
  const luz = E.out(prog(t, T0, tI + 0.3));
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#1E1A2A"/>` + OP(luz, `<rect x="-300" y="-200" width="1700" height="2400" fill="#3A2E36"/>`);
  s += luzAlto(400, t, 0.4 + 0.5 * luz, 320) + `<circle cx="400" cy="1000" r="${f1(460 + 160 * luz)}" fill="url(#jzGlowW)" opacity="${r3(0.35 + 0.35 * luz)}"/>`;
  s += `<rect x="-300" y="1180" width="1700" height="900" fill="#2E2836"/><line x1="-300" y1="1180" x2="1400" y2="1180" ${stk(7)}/>`;
  s += fig({ x: 400, y: 1560, s: 1.3, c: JESUS, t, lean: -3, tilt: -8, squash: 0.12, bob: -50 + Math.sin(t * 1.6) * 2,
    face: { look: [-0.1, -0.9], lid: 0.85, curve: 0.2, open: 0, blink: 0 }, armL: { to: [-40, -230], front: true }, armR: { to: [40, -230], front: true } }).tudo;
  s += fig({ x: 820, y: 1440, s: 1.05, c: VOCE, t, bob: Math.sin(t * 2.2) * 2, face: { look: [-1, 0.3], curve: lerp(0, 0.5, luz), wide: 0.2, blink: piscar(t, 5) }, armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo;
  return out(cam(s, kfe(t, [[T0, 480], [T1, 600]]), kfe(t, [[T0, 1080], [T1, 1000]]), kfe(t, [[T0, 1.4], [T1, 1.02]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 25. a chamada do app: você no sofá, abre o plano no celular
const T_APP = wtp(25, 'acessa') - 0.12;
function scCta(t) {
  const T0 = at(25);
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#E9DCC6"/>`;
  s += `<rect x="620" y="260" width="330" height="420" rx="14" fill="#8FB7D9" ${stk(8)}/><line x1="785" y1="260" x2="785" y2="680" ${stk(7)}/><line x1="620" y1="470" x2="950" y2="470" ${stk(7)}/>`;
  s += `<rect x="150" y="320" width="260" height="300" rx="10" fill="#F6F1E8" ${stk(7)}/>` + [0, 1, 2, 3].map((i) => `<rect x="180" y="${400 + i * 52}" width="${i % 2 ? 150 : 200}" height="16" rx="8" fill="#C9BBAE"/>`).join('') + `<rect x="150" y="320" width="260" height="56" rx="10" fill="#BB515E" ${stk(7)}/>`;
  s += `<rect x="-300" y="1170" width="1700" height="900" fill="#B9946E"/><line x1="-300" y1="1170" x2="1400" y2="1170" ${stk(7)}/>`;
  s += `<rect x="230" y="880" width="760" height="200" rx="40" fill="#5A7A8E" ${stk(8)}/><rect x="200" y="1000" width="820" height="190" rx="36" fill="#6E90A4" ${stk(8)}/>`;
  const abre = E.out(prog(t, T0 + 0.4, T0 + 1.0));
  s += fig({ x: 560, y: 1230, s: 1.0, c: VOCE, t, bob: Math.sin(t * 2) * 2, face: { look: [lerp(0.6, 0.9, abre), lerp(0, 0.6, abre)], curve: 0.5, blink: piscar(t, 1) },
    armR: { to: [lerp(100, 150, abre), lerp(-130, -230, abre)], hand: 'open', front: true, prop: abre > 0.3 ? celular : null }, armL: { to: [-100, -150] } }).tudo;
  return out(cam(s, kfe(t, [[T0, 680], [T_APP, 600]]), kf(t, [[T0, 1000], [T_APP, 920]]), kf(t, [[T0, 1.25], [T_APP, 1.05]], E.inOut)), { vig: 0.6 });
}

// ------------------------------------------------------------------ cartão final dos curtos (molde de stories-2027-constancia)
function cartaoPlano(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.15, 1.0)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.6, 1.1)), hd = E.out(prog(lt, 0.9, 1.3)), bd = pop(lt, 1.25, 0.45), gp = pop(lt, 1.45, 0.45), lg = E.out(prog(lt, 1.85, 2.25));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div style="opacity:${f1(prog(lt, 0.1, 0.3) * 100) / 100}"><div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px">Faça seu plano sob medida</div>
    <img class="play" src="assets/app-store-badge.svg" style="margin-top:70px;width:auto;height:166px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <img class="play" src="assets/google-play-badge.png" style="margin-top:17px;width:560px;opacity:${f1(clamp(gp) * 100) / 100};transform:scale(${f1(gp * 100) / 100})">
  </div>
  <div class="legal" style="opacity:${lg}">Apple, o logotipo da Apple e App Store são marcas da Apple Inc.,<br>registradas nos EUA e em outros países.<br>Google Play e o logotipo do Google Play são marcas da Google LLC.</div></div>`;
  const abre = E.out(prog(lt, 0, 0.42));
  const svg = abre >= 1 ? `<rect width="${W}" height="${H}" fill="${C.paper}"/>` : scCta(t0 - 0.01).svg + `<circle cx="540" cy="900" r="${f1(1250 * abre)}" fill="${C.paper}"/>`;
  return { svg, html: corpo };
}
const scApp = (t) => cartaoPlano(t, T_APP);
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png'];

// ------------------------------------------------------------------ linha do tempo (corte seco entre os planos)
const SCENES = [
  { a: 0, b: at(1), f: scAbertura, ref: null, dark: true },
  { a: at(1), b: at(2), f: scMeio, ref: null, cut: true, dark: true },
  { a: at(2), b: at(3), f: scQuatro, ref: null, cut: true, dark: true },
  { a: at(3), b: at(4), f: scAmigo, ref: 'Lucas 22:31-32', cut: true, dark: true },
  { a: at(4), b: at(5), f: scPrimeiro, ref: 'Jó 1:10', cut: true, dark: true },
  { a: at(5), b: at(6), f: scDedo, ref: 'Jó 1:12', cut: true, dark: true },
  { a: at(6), b: at(7), f: scPoupe, ref: 'Jó 2:6', cut: true, dark: true },
  { a: at(7), b: at(8), f: scLinha, ref: null, cut: true, dark: true },
  { a: at(8), b: at(9), f: scSegundo, ref: '1 Coríntios 10:13', cut: true, dark: true },
  { a: at(9), b: at(10), f: scSuportar, ref: null, cut: true, dark: true },
  { a: at(10), b: at(11), f: scEscape, ref: null, cut: true, dark: true },
  { a: at(11), b: at(12), f: scTerceiro, ref: 'Tiago 4:7', cut: true, dark: true },
  { a: at(12), b: T_RES, f: scSubmetam, ref: null, cut: true, dark: true },
  { a: T_RES, b: at(13), f: scResistam, ref: null, cut: true, dark: true },
  { a: at(13), b: at(14), f: scPerto, ref: 'Tiago 4:7-8', cut: true, dark: true },
  { a: at(14), b: at(15), f: scQuarto, ref: 'Romanos 8:38-39', cut: true, dark: true },
  { a: at(15), b: at(16), f: scNemAnjos, ref: null, cut: true, dark: true },
  { a: at(16), b: at(17), f: scCai, ref: null, cut: true, dark: true },
  { a: at(17), b: T_PEN, f: scSimao, ref: 'Lucas 22:31', cut: true, dark: true },
  { a: T_PEN, b: at(18), f: scPeneira, ref: null, cut: true, dark: true },
  { a: at(18), b: at(19), f: scPediu, ref: null, cut: true, dark: true },
  { a: at(19), b: at(20), f: scOrei, ref: 'Lucas 22:32', cut: true, dark: true },
  { a: at(20), b: at(21), f: scFeNaoAcabou, ref: 'Lucas 22:55-62', cut: true, dark: true },
  { a: at(21), b: at(22), f: scQuando, ref: 'Lucas 22:32', cut: true, dark: false },
  { a: at(22), b: at(23), f: scNunca, ref: null, cut: true, dark: true },
  { a: at(23), b: at(24), f: scDeUmLado, ref: null, cut: true, dark: true },
  { a: at(24), b: at(25), f: scIntercede, ref: 'Romanos 8:34', cut: true, dark: true },
  { a: at(25), b: T_APP, f: scCta, ref: null, cut: true, dark: false },
  { a: T_APP, b: AUDIO_END + 0.2, f: scApp, ref: null, cut: true, dark: false, semCta: true },
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scApp, ref: null, end: true, cut: true },
];

// ------------------------------------------------------------------ efeitos sonoros: [t (narração), 'nome' de assets/sons, volume 0 a 1, duração se for ambiente]
const SOM = [
  [0.0, 'abertura', 0.7], [0.0, 'vento_deserto', 0.35, at(1)], [0.0, 'trevas_vento', 0.45, wtp(0, 'permissão')], [wtp(0, 'permissão') - 0.05, 'tambor', 0.7], [wtp(0, 'permissão'), 'luz_surge', 0.55], [wtp(0, 'bíblia') - 0.2, 'whoosh2', 0.35],
  [wtp(1, 'deus') - 0.15, 'luz_surge', 0.4], [wtp(1, 'diabo') - 0.15, 'trevas_vento', 0.45, 1.6], [wtp(1, 'meio'), 'agarra', 0.4],
  [wtp(2, 'não') + 0.02, 'chicote_a', 0.55], [wtp(2, 'não') + 0.05, 'baque', 0.5], [wtp(2, 'quatro'), 'tique', 0.0], [wtp(2, 'quatro') - 0.05, 'tinido_a', 0.3], [wtp(2, 'quatro') + 0.25, 'tinido_a', 0.3], [wtp(2, 'quatro') + 0.55, 'tinido_a', 0.3], [wtp(2, 'maior') - 0.2, 'sino_grave', 0.5],
  [at(3), 'tenda_noite', 0.3, at(4) - at(3)], [wtp(3, 'cair') - 0.1, 'coracao', 0.5],
  [at(4), 'vento_deserto', 0.35, at(7) - at(4)], [at(4) + 0.3, 'ovelha', 0.3], [at(4), 'trevas_vento', 0.4, at(5) - at(4)],
  [wtp(5, 'diz') - 0.3, 'ceu_abre', 0.45], [wtp(5, 'nele'), 'luz_surge', 0.5],
  [wtp(6, 'volta') - 0.1, 'trevas_vento', 0.6, 2.2], [wtp(6, 'volta'), 'tambor', 0.5], [wtp(6, 'poupe') - 0.3, 'ceu_abre', 0.5], [wtp(6, 'vida'), 'luz_surge', 0.5],
  [wtp(7, 'duas') - 0.15, 'riser', 0.3], [wtp(7, 'duas'), 'pincel', 0.5], [wtp(7, 'duas') + 0.15, 'baque', 0.45], [wtp(7, 'linha') - 0.2, 'pincel', 0.55], [wtp(7, 'linha') + 0.1, 'sino_grave', 0.45],
  [at(8), 'trevas_vento', 0.3, at(10) - at(8)], [wtp(8, 'tentar'), 'pano', 0.4], [wtp(8, 'suporta') - 0.05, 'tique', 0.0], [wtp(8, 'suporta'), 'luz_surge', 0.35],
  [wtp(9, 'permitirá') - 0.3, 'ceu_abre', 0.45], [wtp(9, 'suportar'), 'ar_sobe', 0.35],
  [wtp(10, 'escape') - 0.2, 'porta', 0.5], [wtp(10, 'escape'), 'luz_surge', 0.55],
  [at(11), 'cidade_manha', 0.0], [at(11), 'grilos', 0.3, at(14) - at(11)], [at(11), 'trevas_vento', 0.45, at(12) - at(11)], [wtp(11, 'resiste'), 'baque', 0.45],
  [wtp(12, 'submetamse') - 0.2, 'ceu_abre', 0.4], [wtp(12, 'resistam') - 0.05, 'whoosh2', 0.4], [wtp(12, 'fugirá') - 0.1, 'sugada', 0.55], [wtp(12, 'fugirá') + 0.05, 'trevas_vento', 0.5, 0.8],
  [wtp(13, 'perto') - 0.2, 'luz_surge', 0.35], [wtp(13, 'não') - 0.03, 'tambor', 0.55], [wtp(13, 'não'), 'whoosh2', 0.35],
  [at(14), 'luz_surge', 0.4], [wtp(14, 'separar') - 0.4, 'trevas_vento', 0.45, 1.0], [wtp(14, 'separar'), 'baque', 0.4], [wtp(14, 'amor') - 0.1, 'ceu_abre', 0.5],
  [at(15), 'trevas_vento', 0.35, at(16) - at(15)],
  [wtp(16, 'cai') - 0.1, 'baque', 0.65], [wtp(16, 'cai') - 0.05, 'pano', 0.35],
  [at(17), 'tenda_noite', 0.3, at(19) - at(17)], [wtp(17, 'satanás') - 0.2, 'trevas_vento', 0.4, 1.5],
  [wtp(17, 'peneirálos') - 0.15, 'areia_corrida', 0.5], [wtp(17, 'trigo'), 'malhar_trigo', 0.35],
  [wtp(18, 'pediu'), 'tambor', 0.45], [wtp(18, 'permissão'), 'luz_surge', 0.5],
  [wtp(19, 'orei') - 0.2, 'pano', 0.35], [wtp(19, 'fé') - 0.1, 'luz_surge', 0.4],
  [at(20), 'fogo', 0.4, at(21) - at(20)], [at(20), 'grilos', 0.25, at(21) - at(20)], [wtp(20, 'caísse'), 'coracao', 0.5], [wtp(20, 'acabasse') - 0.2, 'lenha', 0.45],
  [at(21), 'passaros', 0.35, at(22) - at(21)], [wtp(21, 'quando', 2) - 0.05, 'tambor', 0.45], [wtp(21, 'não') - 0.2, 'luz_surge', 0.45],
  [wtp(22, 'nunca') - 0.05, 'sugada', 0.5], [wtp(22, 'nunca'), 'baque', 0.5],
  [wtp(23, 'permissão'), 'sino_grave', 0.5], [wtp(23, 'permissão') + 0.05, 'luz_surge', 0.4],
  [at(24), 'ceu_abre', 0.4],
  [at(25) + 0.6, 'toque', 0.5], [T_APP, 'notificacao', 0.5], [T_APP + 1.2, 'toque', 0.45],
].filter((c) => c[2] > 0);
