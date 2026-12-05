// Por que Herodes mandou matar os meninos de até dois anos? (Mateus 2:1-16)
// Curto vertical para o YouTube Shorts, no padrão do boneco articulado (boneco-lib.js). Reescreve reis-magos-dois-anos
// com um objetivo só: cada plano empurra a pergunta do gancho, e a resposta vem em três partes (o "rei dos judeus",
// o tempo da estrela, o menino que já não estava lá). Personagens e peças copiados de reis-magos-dois-anos.
// Regras de 2026-12-05: mãos sem dedos (luva), gesto sem atravessar o ombro, e cada plano com movimento de câmera
// (aproxima na fala forte, afasta para revelar, empurrão rápido no corte). Sem violência na tela.

// wordTime antes do index.html montar CHUNKS (a linha do tempo, no fim deste arquivo, já precisa dos tempos das palavras)
const _CHUNKS = buildChunks(SEGS);
const wtp = (i, word) => { for (const c of _CHUNKS) if (c.seg === i) for (const x of c.words) if (x.w.replace(/[^\p{L}]/gu, '').toLowerCase() === word.toLowerCase()) return x.t; throw new Error(`palavra não achada: ${i} ${word}`); };

// ====================================================================== personagens
const HERODES = { skin: '#E0AC69', hair: '#2A1E18', hairType: 'short', beard: true, robe: '#7A2E3A', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#2383E2', '#BB515E'], shoe: '#3A2424' };
// os magos (Mateus 2:1): turbante de pano, sem coroa; na "cena de Natal" de sempre, com coroa (a tradição)
const MAGO = [
  { skin: '#8D5524', hair: '#191919', hairType: 'cloth', cloth: '#E4B750', band: '#9C6B1E', beard: true, robe: '#2E6B5E', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' },
  { skin: '#E0AC69', hair: '#5A3A28', hairType: 'cloth', cloth: '#F3EFE8', band: '#6B3A7A', beard: true, beardLen: 18, robe: '#6B3A7A', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' },
  { skin: '#A86B3C', hair: '#292726', hairType: 'cloth', cloth: '#2E6B5E', band: '#E4B750', beard: false, robe: '#A2653F', sash: '#2E6B5E', trim: '#E4B750', shoe: '#3A2A22' },
];
const REI_TRAD = MAGO.map((m) => ({ ...m, hairType: 'short', crown: true, gems: ['#BB515E', '#2383E2'] }));
const MARIA = { skin: '#C68B59', hair: '#3A2A20', hairType: 'cloth', cloth: '#4F7FAF', band: '#3D6690', robe: '#E9E1D8', sash: '#4F7FAF', shoe: '#5A3A22' };
const JOSE = { skin: '#B97A4A', hair: '#2F2622', hairType: 'cloth', cloth: '#C9BBAE', band: '#8A6A4D', beard: true, robe: '#8A6A4D', sash: '#5E4A36', shoe: '#4A3222' };
const PASTOR = (i) => ({ skin: ['#A86B3C', '#C68B59'][i % 2], hair: '#2F2622', hairType: 'cloth', cloth: ['#E2D8CF', '#C9BBAE'][i % 2], band: '#7B7471', beard: i === 0, robe: ['#8A7A62', '#6E5A44'][i % 2], sash: '#5E4A36', shoe: '#4A3222' });
const SOLDADO = (i) => ({ skin: ['#B37B50', '#C98E5E'][i % 2], hair: '#2A1D16', hairType: null, beard: i === 1, helmet: true, faceDy: 10, robe: '#5E6B4C', costume: 'guerreiro', cloak: '#8C2F2F', sleeve: '#4E5A40', trim: '#C9A45A', browW: 11, shoe: '#4A3222' });
// hoje: a família da chamada do app
const MAE = { skin: '#C68B59', hair: '#2A1E18', hairType: 'jez', robe: '#B5484E', costume: 'moderno', tee: '#F1E9DC', jeans: '#2E3A52', shoe: '#3A2A22' };
const FILHO = { skin: '#C68B59', hair: '#2A1E18', hairType: 'short', robe: '#2E6B9E', costume: 'moderno', tee: '#F3D36B', jeans: '#3A4660', shoe: '#2A2A2A' };

// ====================================================================== peças
function estrela(x, y, s, t, o = {}) {
  const tw = 1 + 0.08 * Math.sin(t * 6.3) + 0.05 * Math.sin(t * 11.1), r = 46 * s * tw, r2 = 18 * s * tw;
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(260 * s * (o.halo || 1))}" fill="url(#jzGlowW)" opacity="${r3(o.glow ?? 0.85)}"/>`;
  g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(120 * s)}" fill="url(#jzGlow)" opacity="0.7"/>`;
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8 - Math.PI / 2, rr = i % 4 === 0 ? r * 1.9 : i % 2 === 0 ? r * 1.05 : r2; pts.push(`${f1(x + rr * Math.cos(a))} ${f1(y + rr * Math.sin(a))}`); }
  return g + `<path d="M ${pts.join(' L ')} Z" fill="#FFF7DA" ${stk(4 * s)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(12 * s)}" fill="#FFFFFF"/>`;
}
// o menino enrolado no pano (no colo de Maria ou na manjedoura)
function bebe(x, y, s = 1, rot = 0) {
  let g = `<ellipse cx="-8" cy="4" rx="58" ry="26" fill="#F6F1E8" ${stk(5)}/>`;
  for (let i = 0; i < 3; i++) g += `<path d="M ${-46 + i * 26} -18 Q ${-38 + i * 26} 4 ${-46 + i * 26} 26" fill="none" stroke="#C9C2B6" stroke-width="4"/>`;
  g += `<circle cx="52" cy="-2" r="22" fill="#D6A27A" ${stk(5)}/><path d="M 32 -16 Q 52 -36 72 -12" fill="#F6F1E8" ${stk(4)}/><circle cx="58" cy="-2" r="2.6" fill="${C.d1}"/>`;
  return G(x, y, s, g, rot);
}
function manjedoura(x, base, s = 1, comBebe = true) {
  const wood = '#8A6440', woodDk = '#6B4A33';
  let g = `<ellipse cx="0" cy="4" rx="190" ry="16" fill="#000" opacity="0.18"/>`;
  [[-130, -1], [130, 1]].forEach(([lx, d]) => {
    g += `<line x1="${lx - 40 * d}" y1="0" x2="${lx + 30 * d}" y2="-120" ${stk(26)}/><line x1="${lx - 40 * d}" y1="0" x2="${lx + 30 * d}" y2="-120" stroke="${woodDk}" stroke-width="15" stroke-linecap="round"/>`;
    g += `<line x1="${lx + 40 * d}" y1="0" x2="${lx - 30 * d}" y2="-120" ${stk(26)}/><line x1="${lx + 40 * d}" y1="0" x2="${lx - 30 * d}" y2="-120" stroke="${wood}" stroke-width="15" stroke-linecap="round"/>`;
  });
  g += `<path d="M -190 -190 L 190 -190 L 150 -100 L -150 -100 Z" fill="${wood}" ${stk(6)}/><line x1="-176" y1="-160" x2="176" y2="-160" stroke="${woodDk}" stroke-width="5"/><line x1="-162" y1="-130" x2="162" y2="-130" stroke="${woodDk}" stroke-width="5"/>`;
  const r = rng(77);
  for (let i = 0; i < 22; i++) { const px = -170 + i * 16 + r() * 8, a = -0.6 + r() * 1.2; g += `<line x1="${f1(px)}" y1="-188" x2="${f1(px + 30 * Math.sin(a))}" y2="${f1(-188 - 26 * Math.cos(a))}" stroke="#D9B45A" stroke-width="5" stroke-linecap="round"/>`; }
  g += `<path d="M -186 -190 Q 0 -214 186 -190 Z" fill="#E7C66E" ${stk(5)}/>`;
  if (comBebe) g += bebe(0, -212, 1.05);
  return G(x, base, s, g);
}
function bau(x, y, s) {
  return G(x, y, s, `<rect x="-60" y="-70" width="120" height="70" rx="8" fill="#8A5A2E" ${stk(5)}/><path d="M -64 -66 Q 0 -120 64 -66 Z" fill="url(#jzGold)" ${stk(5)}/><rect x="-10" y="-52" width="20" height="24" rx="4" fill="#FBE38E" ${stk(3)}/>`);
}
function pote(x, y, s, cor, t = 0, fumaca = 0) {
  let g = `<path d="M -34 0 C -50 -60 -30 -86 -18 -92 L 18 -92 C 30 -86 50 -60 34 0 Z" fill="${cor}" ${stk(5)}/><rect x="-22" y="-106" width="44" height="16" rx="6" fill="#E4B750" ${stk(4)}/>`;
  if (fumaca) for (let i = 0; i < 3; i++) { const p = (t * 0.4 + i / 3) % 1; g += `<circle cx="${f1(Math.sin(p * 7 + i) * 16)}" cy="${f1(-120 - p * 140)}" r="${f1(10 + p * 16)}" fill="#EDE8E1" opacity="${r3(fumaca * (1 - p) * 0.8)}"/>`; }
  return G(x, y, s, g);
}
// presente na mão de um mago (prop do braço)
const PRESENTE = [(x, y) => bau(x, y + 30, 0.62), (x, y) => pote(x, y + 34, 0.62, '#CDBBA6'), (x, y) => pote(x, y + 34, 0.6, '#8A5A6E')];
// tocha na parede, com a luz vermelha que balança
function tocha(x, y, t, i = 0) {
  const fl = 1 + 0.12 * Math.sin(t * 13 + i * 2) + 0.06 * Math.sin(t * 29 + i);
  return `<circle cx="${x}" cy="${y - 60}" r="${f1(260 * fl)}" fill="url(#jzGlow)" opacity="0.55"/><rect x="${x - 12}" y="${y - 30}" width="24" height="120" rx="8" fill="#5A3A22" ${stk(5)}/><path d="M ${x - 30} ${y - 30} L ${x + 30} ${y - 30} L ${x + 20} ${y - 6} L ${x - 20} ${y - 6} Z" fill="#8A6642" ${stk(5)}/>` +
    flame(x, y - 34, 24 * fl, 70 * fl, '#FFB24A') + flame(x, y - 36, 12 * fl, 40 * fl, '#FFF1B0');
}
// lança na mão do soldado
const lanca = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 150)}" x2="${f1(x)}" y2="${f1(y - 330)}" ${stk(16)}/><line x1="${f1(x)}" y1="${f1(y + 150)}" x2="${f1(x)}" y2="${f1(y - 330)}" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(x)} ${f1(y - 390)} L ${f1(x + 18)} ${f1(y - 330)} L ${f1(x - 18)} ${f1(y - 330)} Z" fill="#C9CCD3" ${stk(5)}/>`;

// céu de Belém à noite com estrelas
function ceuNoite(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyNight)"/>` + stars(t, o.n || 70, o.seed || 11, o.yMax || 1100, 0.9);
  return s;
}
// a casa de Belém, de fora; luz acende porta e janelas
function casaFora(x, base, s, luz = 1) {
  let g = `<circle cx="0" cy="-160" r="520" fill="url(#jzGlow)" opacity="${r3(0.45 * luz)}"/>`;
  g += `<rect x="-260" y="-300" width="520" height="300" fill="#C9AE8C" ${stk(7)}/><rect x="120" y="-297" width="137" height="294" fill="#A88E6E"/>`;
  g += `<rect x="-282" y="-322" width="564" height="32" rx="8" fill="#8A6A4D" ${stk(6)}/><rect x="-200" y="-372" width="120" height="50" fill="#C9AE8C" ${stk(6)}/>`;
  g += `<path d="M -60 0 L -60 -150 C -60 -200 60 -200 60 -150 L 60 0 Z" fill="${luz > 0.5 ? '#FFE3A3' : '#2A2018'}" ${stk(6)}/>`;
  g += [-200, 150].map((dx) => `<rect x="${dx}" y="-240" width="60" height="70" rx="8" fill="${luz > 0.5 ? '#FFD27A' : '#2A2018'}" ${stk(5)}/>`).join('');
  return G(x, base, s, g);
}
// interior da casa: parede de barro, janela com a noite, lamparina, tapete
function casaDentro(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#D9C2A0"/>`;
  for (let i = 0; i < 26; i++) { const r = rng(i * 7 + 3); s += `<path d="M ${f1(r() * 1100)} ${f1(80 + r() * 1000)} q 14 -6 28 0" fill="none" stroke="#B89A74" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`; }
  s += `<rect x="-300" y="1140" width="1700" height="900" fill="#B08C66"/><line x1="-300" y1="1140" x2="1400" y2="1140" ${stk(7)}/>`;
  s += `<path d="M 140 1180 L 940 1180 L 1040 1500 L 40 1500 Z" fill="#8E3A3A" ${stk(6)}/><path d="M 180 1210 L 900 1210 L 980 1460 L 100 1460 Z" fill="none" stroke="#E4B750" stroke-width="7"/>`;
  // janela com a estrela
  s += `<rect x="${o.janX ?? 720}" y="300" width="230" height="270" rx="16" fill="#1E2034" ${stk(8)}/>`
  s += `<clipPath id="rmJan"><rect x="${o.janX ?? 720}" y="300" width="230" height="270" rx="16"/></clipPath><g clip-path="url(#rmJan)">${estrela((o.janX ?? 720) + 115, 400, 0.42, t, { glow: 0.5 })}</g>`;
  s += `<rect x="${(o.janX ?? 720) - 14}" y="562" width="258" height="26" rx="8" fill="#8A6A4D" ${stk(6)}/>`;
  return s;
}
// sala do palácio à noite, com tochas: a luz vermelha do 1º quadro
function salaHerodes(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#3A1B22"/>`;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 9; c++) { const x = c * 150 - (r % 2) * 75 - 40, y = 220 + r * 100; s += `<path d="M ${x} ${y - 20} l 20 20 l -20 20 l -20 -20 Z" fill="#4A2229" opacity="0.8"/>`; }
  s += `<rect x="-300" y="-200" width="1700" height="360" fill="#28111A"/><rect x="-300" y="150" width="1700" height="26" fill="url(#jzGold)" ${stk(4.5)}/>`;
  // porta à direita, por onde os soldados saem
  s += `<path d="M 840 1150 L 840 640 A 130 130 0 0 1 1100 640 L 1100 1150 Z" fill="#120A0E" ${stk(8)}/>`;
  [[60, 0], [1020, 1]].forEach(([x]) => { s += `<rect x="${x - 56}" y="176" width="112" height="980" fill="#6B3A3A" ${stk(7)}/><rect x="${x + 12}" y="179" width="41" height="974" fill="#000" opacity="0.22"/>`; });
  s += tocha(220, 560, t, 0) + tocha(780, 520, t, 1);
  s += `<rect x="-300" y="1150" width="1700" height="900" fill="url(#jzPiso)"/><line x1="-300" y1="1150" x2="1400" y2="1150" ${stk(7)}/>`;
  for (let i = -4; i <= 14; i++) s += `<line x1="${540 + (i - 5) * 150}" y1="1150" x2="${540 + (i - 5) * 520}" y2="2000" stroke="#1A0D12" stroke-width="4" opacity="0.6"/>`;
  s += `<path d="M 380 1176 L 700 1176 L 980 2000 L 100 2000 Z" fill="#7A2E3A" ${stk(6)}/>`;
  return s;
}
// luz vermelha que pulsa por cima de tudo (fúria)
const vermelho = (t, op = 1) => `<rect x="-20" y="-20" width="1120" height="1960" fill="#C0302A" opacity="${r3(op * (0.10 + 0.04 * Math.sin(t * 9)))}" style="mix-blend-mode:multiply"/>`;
// Deitado de lado (de jesus-dormiu-na-tempestade, que veio da jezabel-historia): como o figGira, com o corpo mais fino
// na largura (kx) e mais comprido (ky). Desenhado com os pés em (0, 190·s) e girado rot graus em torno de (0, 0), que vai
// para (px, py); com rot = -90 a cabeça fica à esquerda.
function deita(o, rot, px, py, kx = 1, ky = 1) {
  const s = o.s || 1, L = fig({ ...o, x: 0, y: 190 * s, noShadow: true });
  const fino = (x) => (x ? `<g transform="scale(${r3(kx)} ${r3(ky)})">${x}</g>` : '');
  const gira = (x) => (x ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${x}</g>` : '');
  return gira(fino(L.tras)) + gira(fino(L.pes)) + gira(fino(L.corpo)) + gira(fino(L.bracoL)) + gira(fino(L.bracoR)) + gira(fino(L.ombros)) + gira(L.cabeca);
}
// kf com a mesma curva em todos os trechos (EZ.over dá o empurrão rápido que passa um pouco e volta)
const kfe = (t, keys, e) => kf(t, keys.map((k, i) => (i ? [k[0], k[1], e] : k)));
// esteira e coberta de quem dorme
const esteira = (x, y, w, cor = '#B79B72') => `<rect x="${f1(x - w / 2)}" y="${f1(y - 8)}" width="${f1(w)}" height="22" rx="10" fill="${cor}" ${stk(5)}/>`;
const coberta = (x, y, w, cor) => `<path d="M ${f1(x - w / 2)} ${f1(y)} Q ${f1(x - w / 2)} ${f1(y - 70)} ${f1(x)} ${f1(y - 74)} Q ${f1(x + w / 2)} ${f1(y - 70)} ${f1(x + w / 2)} ${f1(y)} Z" fill="${cor}" ${stk(5.5)}/>`;
// o aviso de Deus em sonho (Mateus 2:12-13): uma luz que desce do alto, sem figura de anjo
function luzSonho(x, y, t, op) {
  if (op <= 0.01) return '';
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(380 + 20 * Math.sin(t * 3))}" fill="url(#jzGlowW)" opacity="${r3(0.9 * op)}"/>`;
  g += `<path d="M ${f1(x - 70)} -100 L ${f1(x - 260)} ${f1(y + 260)} L ${f1(x + 260)} ${f1(y + 260)} L ${f1(x + 70)} -100 Z" fill="url(#jzBeam)" opacity="${r3(0.7 * op)}"/>`;
  return g + ciscos(t, x - 220, y - 300, 440, 520, 16, 7);
}
// as muralhas de Jerusalém com o portão e duas torres; luz nas janelas
function jerusalem(x, base, s, t) {
  let g = muro(-520, -360, 520, 0, MURO_N, 4, 60);
  g += `<rect x="-520" y="-360" width="1040" height="360" fill="none" ${stk(7)}/>`;
  for (let i = 0; i < 13; i++) g += `<rect x="${-520 + i * 82}" y="-392" width="46" height="34" fill="#5A4A52" ${stk(5)}/>`;
  [[-330, 1], [330, -1]].forEach(([tx]) => {
    g += `<rect x="${tx - 90}" y="-560" width="180" height="560" fill="#4E4048" ${stk(7)}/>`;
    for (let i = 0; i < 4; i++) g += `<rect x="${tx - 90 + i * 50}" y="-592" width="30" height="34" fill="#4E4048" ${stk(5)}/>`;
    g += `<rect x="${tx - 18}" y="-470" width="36" height="56" rx="6" fill="#FFD27A" ${stk(4)}/>`;
  });
  g += `<path d="M -110 0 L -110 -200 A 110 110 0 0 1 110 -200 L 110 0 Z" fill="#1A1218" ${stk(7)}/>`;
  g += `<circle cx="0" cy="-160" r="${f1(150 + 8 * Math.sin(t * 9))}" fill="url(#jzGlow)" opacity="0.4"/>`;
  return G(x, base, s, g);
}
// trono de Herodes, atrás dele
function trono(x, base, s) {
  return G(x, base, s, `<path d="M -170 0 L -170 -560 Q -170 -640 -90 -660 L 90 -660 Q 170 -640 170 -560 L 170 0 Z" fill="#8C2F3A" ${stk(8)}/><path d="M -120 -40 L -120 -520 Q -120 -590 -60 -600 L 60 -600 Q 120 -590 120 -520 L 120 -40 Z" fill="#B5484E" ${stk(5)}/>` +
    `<rect x="-210" y="-290" width="420" height="70" rx="14" fill="url(#jzGold)" ${stk(6)}/><circle cx="0" cy="-640" r="34" fill="url(#jzGold)" ${stk(5)}/>`);
}

// ====================================================================== cenas
// ------------------------------------------------------------------ 0. "Por que Herodes mandou matar os meninos de até dois anos?"
// Herodes grande, furioso, com a luz vermelha das tochas; em "mandou", o braço estende, dois soldados saem e a câmera
// dá um empurrão rápido no rosto. Também é o plano de "mandou matar" (cena da ordem), com o tempo da ordem em tm.
function herodesOrdem(t, tm, o = {}) {
  let s = salaHerodes(t);
  const ord = EZ.over(prog(t, tm - 0.12, tm + 0.2)), grito = t > tm - 0.05 && t < tm + 0.9 ? 0.55 + 0.25 * Math.sin(t * 22) : 0.15;
  [0, 1].forEach((i) => {
    const u = prog(t, tm + 0.15 + i * 0.25, tm + 2.4 + i * 0.25), x = lerp(-120 - i * 170, 1000, u);
    if (u <= 0 || u >= 1) return;
    s += fig({ x, y: 1150, s: 0.72, c: SOLDADO(i), t, walk: t * 11 + i * 2, flip: false,
      face: { look: [1, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, i + 3) },
      armR: { to: [96, -150], front: true, prop: lanca }, armL: { to: [-104, -130] } }).tudo;
  });
  const [tx, ty] = tremor(t, tm, 10, 0.5);
  const tr = Math.sin(t * 31) * 1.4;
  s += fig({ x: 470 + tr, y: 1510, s: 1.62, c: HERODES, t, lean: lerp(0, 4, ord), tilt: lerp(-3, 2, ord) + Math.sin(t * 2.2) * 1.5, bob: Math.sin(t * 3) * 3,
    face: { look: [lerp(0.15, 0.9, ord), lerp(-0.05, 0.05, ord)], brow: [[1.3, 0], [1.3, 0]], wide: 0.25 * ord, open: grito, curve: -0.9, mw: 32, blink: t > tm - 0.3 ? 0 : piscar(t, 1), crownRot: Math.sin(t * 17) * 2 },
    armR: { to: [lerp(90, 300, ord), lerp(-170, -330, ord)], hand: 'fist', front: true, l1: 104, l2: 100 },
    armL: { to: [-112, lerp(-150, -180, ord)], hand: 'fist' } }).tudo;
  s += vermelho(t, o.vermelho ?? 1);
  // câmera: abre um pouco largo e dá o empurrão no rosto na ordem
  const z = kfe(t, [[tm - 0.15, o.z0 ?? 1.0], [tm + 0.2, (o.z0 ?? 1.0) + 0.2], [tm + 2.5, (o.z0 ?? 1.0) + 0.26]], EZ.over);
  const cy = kf(t, [[tm - 0.15, 900], [tm + 0.2, 820]]);
  return out(cam(s, 520, cy, z, tx, ty), { vig: 1.2 });
}
const scAbertura = (t) => herodesOrdem(t, wtp(0, 'mandou'));

// ------------------------------------------------------------------ 1. "Começou com uma pergunta de uns magos do Oriente:"
// Os três magos chegam a Jerusalém de noite, seguindo a estrela; a câmera abre devagar para mostrar a cidade.
function scChegada(t) {
  const T0 = at(1), T1 = at(2);
  let s = ceuNoite(t, { n: 90, seed: 13 });
  s += estrela(860, 300, 0.55, t, { glow: 0.8 });
  s += hills(1120, 60, 0.004, 9, '#2A2436', 0) + jerusalem(640, 1180, 0.62, t);
  s += `<rect x="-300" y="1170" width="1700" height="900" fill="#3A3040"/><line x1="-300" y1="1170" x2="1400" y2="1170" ${stk(7)}/>`;
  s += `<path d="M 640 1176 C 560 1400 300 1600 120 2000 L 520 2000 C 620 1600 700 1400 700 1176 Z" fill="#4A4052"/>`;
  const u = prog(t, T0 - 0.3, T1 + 0.3);
  MAGO.forEach((c, i) => {
    s += fig({ x: lerp(120, 380, u) - i * 150, y: 1380 + i * 30, s: 0.95 - i * 0.04, c, t, walk: t * 10 + i * 1.4,
      face: { look: [0.9, -0.5], curve: 0.2, wide: 0.15, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo;
  });
  // afasta para revelar: começa perto dos magos e abre na cidade
  return out(cam(s, kfe(t, [[T0, 360], [T1, 540]]), kf(t, [[T0, 1200], [T1, 1000]]), kf(t, [[T0, 1.45], [T1, 1.0]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 2. "Onde está o recém-nascido rei dos judeus?"
// No portão da cidade, o primeiro mago pergunta, apontando a estrela com o braço aberto; as pessoas se olham.
function scPerguntaMago(t) {
  const T0 = at(2), a = seg(2), b = fim(2), tR = wtp(2, 'rei');
  let s = ceuNoite(t, { n: 50, seed: 17 }) + estrela(830, 260, 0.45, t, { glow: 0.6 + 0.4 * pop(t, tR - 0.1, 0.5) });
  s += muro(-300, 380, 1400, 1180, MURO_N, 9, 70) + tocha(140, 640, t, 0) + tocha(940, 640, t, 1);
  s += `<rect x="-300" y="1170" width="1700" height="900" fill="#3A3040"/><line x1="-300" y1="1170" x2="1400" y2="1170" ${stk(7)}/>`;
  // dois moradores ouvindo, ao fundo à direita
  [[820, 1260, 0.92, 0], [960, 1240, 0.86, 1]].forEach(([x, y, k, i]) => {
    s += fig({ x, y, s: k, c: PASTOR(i), t, face: { look: [-1, 0.1], wide: 0.25 + 0.5 * prog(t, tR - 0.1, tR + 0.3), brow: [[0.2, 0.6], [0.2, 0.6]], curve: -0.1, blink: piscar(t, i + 4) } }).tudo;
  });
  MAGO.slice(1).forEach((c, i) => {
    s += fig({ x: 140 - i * 120, y: 1420, s: 1.1, c, t, face: { look: [1, -0.2], curve: 0.1, blink: piscar(t, i + 7) } }).tudo;
  });
  const ap = E.out(prog(t, a - 0.1, a + 0.35));
  s += fig({ x: 420, y: 1500, s: 1.45, c: MAGO[0], t, tilt: 2, bob: Math.sin(t * 2.4) * 2,
    face: { look: [0.8, -0.3], curve: 0.3, wide: 0.2, open: falar(t, a, b), mw: 24, blink: piscar(t, 2) },
    armR: { to: [lerp(110, 230, ap), lerp(-160, -330, ap)], hand: 'open', front: true, l1: 104, l2: 100 }, armL: { to: [-110, -150] } }).tudo;
  // aproxima no mago enquanto ele pergunta
  return out(cam(s, kf(t, [[T0, 560], [b, 500]]), kf(t, [[T0, 960], [b, 900]]), kf(t, [[T0, 1.0], [b, 1.18]])), { vig: 1.1 });
}

// ------------------------------------------------------------------ 3. "Só que o rei ali era Herodes."
// O trono: Herodes ouve e fica perturbado (Mateus 2:3); em "Herodes", empurrão rápido no rosto.
function scRei(t) {
  const T0 = at(3), tH = wtp(3, 'herodes');
  let s = salaHerodes(t) + trono(540, 1180, 1.05);
  const pert = E.out(prog(t, tH - 0.2, tH + 0.3));
  s += fig({ x: 540, y: 1520, s: 1.55, c: HERODES, t, tilt: Math.sin(t * 1.8) * 1.2 - 3 * pert, bob: Math.sin(t * 2.6) * 2,
    face: { look: [lerp(0.6, 0.05, pert), lerp(0.2, -0.1, pert)], brow: [[lerp(0.2, 1.0, pert), lerp(0, 0.5, pert)], [lerp(0.2, 1.0, pert), lerp(0, 0.5, pert)]], wide: 0.45 * pert, curve: lerp(0.3, -0.6, pert), lid: lerp(0.35, 0, pert), blink: piscar(t, 3) },
    armR: { to: [lerp(140, 120, pert), lerp(-120, -200, pert)], hand: 'fist', front: true }, armL: { to: [-140, -120], hand: 'fist' } }).tudo;
  const z = kfe(t, [[T0, 1.0], [tH - 0.1, 1.04], [tH + 0.15, 1.32], [fim(3) + 0.4, 1.36]], EZ.over);
  return out(cam(s, 540, kf(t, [[tH - 0.1, 950], [tH + 0.15, 830]]), z, ...tremor(t, tH + 0.1, 6, 0.3)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 4a. "Ele chamou os magos em segredo"
// Close: Herodes cochicha, com a mão do lado da boca; dois magos se inclinam para ouvir. Uma lamparina só.
const T_QUIS = wtp(4, 'quis') - 0.1;
function scSegredo(t) {
  const T0 = at(4), tSeg = wtp(4, 'segredo');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#22141A"/><circle cx="540" cy="820" r="700" fill="url(#jzGlow)" opacity="0.35"/>`;
  s += cortina(-40, 0, 260, 1400, t, '#6B2434', 1) + cortina(860, 0, 260, 1400, t, '#6B2434', -1);
  s += `<rect x="-300" y="1160" width="1700" height="900" fill="#2E1A1E"/>`;
  s += lamparina(540, 1240, 1.3, t);
  const inc = E.out(prog(t, T0 + 0.2, T0 + 0.8));
  [[800, 1430, 1.45, 0], [1010, 1420, 1.3, 1]].forEach(([x, y, k, i]) => {
    s += fig({ x, y, s: k, c: MAGO[i], t, lean: -9 * inc, tilt: -6 * inc, face: { look: [-1, 0.1], wide: 0.25, curve: 0, blink: piscar(t, i + 5) }, armL: { to: [-100, -150] } }).tudo;
  });
  const ch = t > tSeg - 0.4 && t < tSeg + 0.6 ? 0.25 + 0.15 * Math.sin(t * 25) : 0.1;
  s += fig({ x: 300, y: 1440, s: 1.5, c: HERODES, t, lean: 8 * inc, tilt: 7 * inc,
    face: { look: [1, 0.15], lid: 0.45, smirk: 0.8, curve: 0.2, open: ch, mw: 22, brow: [[0.5, 0.2], [-0.2, 0.6]], blink: piscar(t, 2) },
    armR: { to: [lerp(110, 150, inc), lerp(-170, -400, inc)], hand: 'mitt', front: true, l1: 104, l2: 100 }, armL: { to: [-104, -140] } }).tudo;
  // aproxima devagar até o cochicho
  return out(cam(s, kf(t, [[T0, 600], [T_QUIS, 520]]), 880, kf(t, [[T0, 1.0], [T_QUIS, 1.22]])), { vig: 1.3 });
}

// ------------------------------------------------------------------ 4b. "e quis saber o tempo exato em que a estrela tinha aparecido."
// Herodes de dedo... de braço erguido para a janela; em "estrela", a câmera corre até ela e aproxima.
function scPergunta(t) {
  const T0 = T_QUIS, tQ = wtp(4, 'saber'), tE = wtp(4, 'estrela');
  let s = salaHerodes(t);
  s += `<path d="M 120 760 L 120 420 A 130 130 0 0 1 380 420 L 380 760 Z" fill="#1A1C30" ${stk(8)}/>`;
  s += `<clipPath id="hdJanP"><path d="M 120 760 L 120 420 A 130 130 0 0 1 380 420 L 380 760 Z"/></clipPath><g clip-path="url(#hdJanP)">${estrela(250, 520, 0.5, t, { glow: 0.4 + 0.5 * pop(t, tE, 0.5) })}</g>`;
  s += `<rect x="100" y="752" width="300" height="28" rx="8" fill="#8A6642" ${stk(6)}/>`;
  const ergue = EZ.over(prog(t, tQ - 0.15, tQ + 0.2));
  // o braço sobe por fora do corpo (para a frente e para cima), sem cruzar o ombro
  s += fig({ x: 690, y: 1200, s: 1.12, c: HERODES, t, tilt: -3, bob: Math.sin(t * 2) * 2,
    face: { look: [-0.8, -0.1], brow: [[0.4, 0.4], [0.4, 0.4]], curve: 0.1, lid: 0.25, open: falar(t, tQ, tE + 0.5) * 0.5, blink: piscar(t, 1) },
    armL: { to: [lerp(-110, -170, ergue), lerp(-150, -420, ergue)], hand: 'mitt', front: true, l1: 104, l2: 100 }, armR: { to: [110, -140] } }).tudo;
  [[170, 1330, 1.05], [330, 1360, 1.1], [500, 1390, 1.15]].forEach(([x, y, k], i) => {
    s += fig({ x, y, s: k, c: MAGO[i], t, face: { look: [1, -0.4], curve: 0, blink: piscar(t, i + 2) }, armL: { to: [-104, -140] } }).tudo;
  });
  const vai = E.inOut(prog(t, tE - 0.3, tE + 0.5));
  return out(cam(s, lerp(580, 270, vai), lerp(900, 600, vai), lerp(1.05, 1.75, vai)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 5. "E mandou os magos pra Belém achar o menino e voltar pra contar."
// Na estrada, os magos seguem a estrela até ela parar sobre a casa (Mateus 2:9); a câmera acompanha e abre no fim.
function scCaminho(t) {
  const T0 = at(5), T1 = at(6);
  let s = ceuNoite(t, { n: 80, seed: 21 });
  s += hills(1060, 60, 0.004, 12, '#2A2436', 0) + casaFora(800, 1160, 0.8, 1);
  const u = E.inOut(prog(t, T0, T1 - 0.6));
  s += estrela(lerp(200, 800, u), lerp(330, 640, u), 0.6, t, { glow: 0.9 });
  if (u > 0.9) s += `<path d="M 780 680 L 650 1000 L 950 1000 L 820 680 Z" fill="url(#jzBeam)" opacity="${r3(0.7 * prog(u, 0.9, 1))}"/>`;
  s += `<rect x="-300" y="1150" width="1700" height="900" fill="#3A3040"/><line x1="-300" y1="1150" x2="1400" y2="1150" ${stk(7)}/>`;
  MAGO.forEach((c, i) => {
    s += fig({ x: lerp(240, 560, prog(t, T0 - 0.3, T1 + 0.3)) - i * 140, y: 1240 + i * 6, s: 0.85, c, t, walk: t * 10 + i, face: { look: [1, -0.5], curve: 0.3, wide: 0.2, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(cam(s, kfe(t, [[T0, 380], [T1, 600]]), kf(t, [[T0, 1000], [T1, 900]]), kf(t, [[T0, 1.25], [T1, 1.0]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 6a. "Eles acharam."
// Dentro da casa, Maria com o menino; os magos param, espantados. Empurrão rápido no menino.
const T_MAS = wtp(6, 'mas') - 0.12, T_VOLTA = wtp(6, 'voltaram') - 0.12;
function scAcharam(t) {
  const T0 = at(6), tA = wtp(6, 'acharam');
  let s = casaDentro(t, { janX: 780 });
  s += `<circle cx="380" cy="900" r="620" fill="url(#jzGlow)" opacity="0.5"/>` + lamparina(150, 1140, 1.05, t);
  s += fig({ x: 360, y: 1210, s: 1.12, c: MARIA, t, face: { look: [0.9, 0.3], curve: 0.7, blink: piscar(t, 4) }, armR: { to: [70, -200], hand: 'open', front: true }, armL: { to: [-30, -170], front: true, bend: 'dentro' } }).tudo;
  s += bebe(382, 990, 1.18, -10);
  const para = E.out(prog(t, T0, T0 + 0.5));
  [[700, 1225, 0.98], [850, 1210, 0.92], [985, 1195, 0.86]].forEach(([x, y, k], i) => {
    s += fig({ x: x + (1 - para) * 200, y, s: k, c: MAGO[i], t, face: { look: [-1, 0.3], wide: 0.7, curve: 0.4, eyes: t > tA + 0.3 ? 'feliz' : null, blink: piscar(t, i + 6) }, armL: { to: [-120, -200], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(cam(s, kfe(t, [[T0, 640], [tA, 440]], EZ.over), kfe(t, [[T0, 900], [tA, 920]]), kf(t, [[T0, 1.0], [tA + 0.2, 1.3]], EZ.over)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 6b. "Mas, avisados em sonho,"
// Os magos dormem na estrada; em "sonho", desce uma luz e um deles abre os olhos (Mateus 2:12).
function scSonhoMagos(t) {
  const T0 = T_MAS, tS = wtp(6, 'sonho');
  let s = ceuNoite(t, { n: 100, seed: 33, yMax: 1100 });
  s += hills(1080, 50, 0.004, 5, '#231E2E', 0);
  s += `<rect x="-300" y="1100" width="1700" height="900" fill="#2E2836"/><line x1="-300" y1="1100" x2="1400" y2="1100" ${stk(7)}/>`;
  // a fogueira apagando, no meio
  s += `<circle cx="540" cy="1360" r="230" fill="url(#jzGlow)" opacity="0.35"/>` + flame(540, 1380, 22, 46 + 6 * Math.sin(t * 9), '#FF8A3D') + `<path d="M 490 1392 L 590 1392" ${stk(14)}/>`;
  const luz = E.out(prog(t, tS - 0.3, tS + 0.4)), acorda = E.out(prog(t, tS + 0.1, tS + 0.5));
  s += luzSonho(260, 860, t, luz);
  // os três lado a lado, acima da faixa da legenda (cabeça à esquerda)
  [[230, 1170, 0], [560, 1190, 1], [890, 1170, 2]].forEach(([x, y, i]) => {
    s += esteira(x - 20, y + 18, 380) + deita({ s: 0.7, c: MAGO[i], t, face: { look: [0, -1], lid: i === 0 ? 1 - acorda : 1, wide: i === 0 ? 0.4 * acorda : 0, curve: 0.1, blink: 0 } }, -90, x, y, 0.85, 1.05);
    s += coberta(x + 60, y + 20, 200, MAGO[i].robe);
  });
  return out(cam(s, kf(t, [[T0, 540], [T_VOLTA, 260]]), 1160, kf(t, [[T0, 1.0], [T_VOLTA, 1.3]])), { vig: 1.2 });
}

// ------------------------------------------------------------------ 6c. "voltaram pra terra deles por outro caminho."
// Ao amanhecer, os magos vão embora por outro caminho; o palácio de Herodes fica para trás. A câmera abre.
function scOutroCaminho(t) {
  const T0 = T_VOLTA, T1 = at(7);
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyRed)"/><circle cx="820" cy="980" r="90" fill="#FFE3A3" opacity="0.9"/>`;
  s += hills(1000, 70, 0.003, 7, '#6E4A52', 0);
  s += G(170, 1010, 0.55, `<rect x="-160" y="-260" width="320" height="260" fill="#4A2A34" ${stk(8)}/><rect x="-60" y="-380" width="120" height="120" fill="#4A2A34" ${stk(8)}/>` + [0, 1, 2, 3, 4].map((i) => `<rect x="${-160 + i * 72}" y="-290" width="40" height="30" fill="#4A2A34" ${stk(6)}/>`).join('') + `<rect x="-20" y="-330" width="40" height="50" fill="#FFD27A"/>`);
  s += `<rect x="-300" y="1040" width="1700" height="1000" fill="#B88A66"/><line x1="-300" y1="1040" x2="1400" y2="1040" ${stk(6)}/>`;
  s += `<path d="M 470 1960 C 470 1500 300 1200 200 1040 L 240 1040 C 360 1200 560 1500 600 1960 Z" fill="#D9BC94" opacity="0.7"/>`;
  s += `<path d="M 560 1960 C 620 1500 820 1200 1100 1080 L 1100 1140 C 860 1260 720 1520 720 1960 Z" fill="#EAD3AE"/>`;
  const u = prog(t, T0 - 0.3, T1 + 0.2);
  MAGO.forEach((c, i) => {
    const p = clamp(u * 1.1 - i * 0.08), x = lerp(560 + i * 70, 960 + i * 50, p), y = lerp(1250 + i * 18, 1110 + i * 8, p), k = lerp(0.95, 0.5, p);
    s += fig({ x, y, s: k, c, t, walk: t * 10 + i * 1.3, face: { look: [1, 0], curve: 0, blink: piscar(t, i) } }).tudo;
  });
  return out(cam(s, kfe(t, [[T0, 640], [T1, 540]]), kf(t, [[T0, 1200], [T1, 960]]), kf(t, [[T0, 1.4], [T1, 1.02]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 7a. "Furioso, Herodes"
// Herodes na janela, furioso: o soco no parapeito em "furioso", com tremor e empurrão.
const T_ORDEM = wtp(7, 'mandou') - 0.06;
function scFurioso(t) {
  const T0 = at(7), tF = wtp(7, 'furioso') + 0.15;
  let s = ceuNoite(t, { n: 30, seed: 51 });
  s += `<rect x="-300" y="-200" width="1700" height="2400" fill="#2A1218" opacity="0.4"/>`;
  s += `<path fill-rule="evenodd" d="M -300 -200 L 1400 -200 L 1400 2200 L -300 2200 Z M 140 1500 L 140 560 A 400 400 0 0 1 940 560 L 940 1500 Z" fill="#4A2229"/>`;
  s += `<path d="M 140 1500 L 140 560 A 400 400 0 0 1 940 560 L 940 1500 Z" fill="none" ${stk(10)}/>`;
  const soco = EZ.snap(prog(t, tF - 0.05, tF + 0.08)) * (1 - prog(t, tF + 0.3, tF + 0.7));
  const [tx, ty] = tremor(t, tF + 0.06, 14, 0.4);
  s += fig({ x: 540, y: 1560, s: 1.75, c: HERODES, t, bob: Math.sin(t * 3) * 3, tilt: Math.sin(t * 23) * 1.5,
    face: { look: [0.2, -0.1], brow: [[1.4, 0], [1.4, 0]], wide: 0.3 + 0.3 * soco, curve: -1, open: 0.35 + 0.3 * soco, mw: 30, blink: piscar(t, 3), crownRot: Math.sin(t * 19) * 2 + soco * 6 },
    armR: { to: [130, lerp(-180, -120, soco)], hand: 'fist', front: true }, armL: { to: [-130, lerp(-180, -120, soco)], hand: 'fist', front: true } }).tudo;
  s += `<rect x="60" y="1300" width="960" height="70" rx="14" fill="#6B3A3A" ${stk(9)}/>`;
  s += vermelho(t, 0.9);
  return out(cam(s, 540, kfe(t, [[T0, 940], [tF + 0.1, 860]]), kf(t, [[T0, 1.0], [tF + 0.1, 1.18]], EZ.over), tx, ty), { vig: 1.3 });
}
// 7b. "mandou matar os meninos de Belém e arredores, de dois anos pra baixo." O mesmo plano do 1º quadro (o laço fecha).
const scOrdem = (t) => herodesOrdem(t, wtp(7, 'mandou') + 0.05, { z0: 1.02 });

// ------------------------------------------------------------------ 8. "Por que dois anos? Pelo que ele perguntou em segredo: o tempo da estrela."
// Herodes à mesa: em "dois", duas batidas do punho na mesa (as duas contagens); em "segredo", ele se inclina; em
// "estrela", a câmera vai até a estrela na janela.
function scConta(t) {
  const T0 = at(8), tD = wtp(8, 'dois'), tS = wtp(8, 'segredo'), tE = wtp(8, 'estrela');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#2A141C"/><circle cx="760" cy="520" r="520" fill="url(#jzGlow)" opacity="0.25"/>`;
  s += `<path d="M 620 860 L 620 460 A 150 150 0 0 1 920 460 L 920 860 Z" fill="#1A1C30" ${stk(8)}/>`;
  s += `<clipPath id="hdJanC"><path d="M 620 860 L 620 460 A 150 150 0 0 1 920 460 L 920 860 Z"/></clipPath><g clip-path="url(#hdJanC)">${estrela(770, 590, 0.6, t, { glow: 0.35 + 0.6 * pop(t, tE - 0.1, 0.5) })}</g>`;
  s += `<rect x="600" y="852" width="340" height="30" rx="8" fill="#8A6642" ${stk(6)}/>`;
  s += tocha(160, 620, t, 2);
  // duas batidas: a primeira em "dois", a segunda logo depois
  const bate = (t0) => EZ.snap(prog(t, t0 - 0.06, t0 + 0.04)) * (1 - prog(t, t0 + 0.1, t0 + 0.28));
  const b = Math.max(bate(tD), bate(tD + 0.34)), olha = E.inOut(prog(t, tE - 0.5, tE)), inc = E.inOut(prog(t, tS - 0.3, tS + 0.2)) * (1 - olha);
  s += fig({ x: 420, y: 1560, s: 1.7, c: HERODES, t, lean: 6 * inc, tilt: lerp(-4, 6, olha) + 4 * inc, bob: Math.sin(t * 2) * 2,
    face: { look: [lerp(0.6, 1, olha), lerp(0.4, -0.9, olha)], lid: lerp(0.35, 0.1, olha), smirk: 0.5 * inc, brow: [[0.9, 0.2], [0.9, 0.2]], curve: -0.4, blink: piscar(t, 1) },
    armR: { to: [150, lerp(-170, -110, b)], hand: 'fist', front: true }, armL: { to: [-120, -150], hand: 'fist' } }).tudo;
  s += `<rect x="20" y="1330" width="1040" height="80" rx="14" fill="#6B3A3A" ${stk(9)}/>`;
  const [tx, ty] = tremor(t, tD, 6, 0.25), [tx2, ty2] = tremor(t, tD + 0.34, 6, 0.25);
  const vai = E.inOut(prog(t, tE - 0.4, tE + 0.4));
  return out(cam(s, lerp(480, 770, vai), lerp(1000, 640, vai), kf(t, [[T0, 1.05], [tD + 0.4, 1.2], [tE - 0.4, 1.22], [tE + 0.4, 1.7]]), tx + tx2, ty + ty2), { vig: 1.3 });
}

// ------------------------------------------------------------------ 9. "E o menino que ele queria matar já não estava lá."
// A casa de Belém por dentro, vazia: a esteira, a lamparina apagada, a porta aberta para a noite. A câmera abre devagar
// e mostra que não há ninguém.
function scVazia(t) {
  const T0 = at(9), T1 = at(10);
  let s = casaDentro(t, { janX: 760 });
  s += `<rect x="-300" y="-200" width="1700" height="2400" fill="#0E1020" opacity="0.45"/>`;
  s += `<path d="M 120 1140 L 120 720 A 110 110 0 0 1 340 720 L 340 1140 Z" fill="#1E2034" ${stk(8)}/>` + `<path d="M 340 1140 L 340 720 L 430 760 L 430 1110 Z" fill="#8A6A4D" ${stk(6)}/>`;
  s += lamparina(560, 1240, 1.1, t, 1) + `<path d="M 650 1210 q 10 -40 -6 -80 q -14 -40 6 -80" fill="none" stroke="#C9C2B6" stroke-width="5" opacity="${r3(0.5 * (1 - prog(t, T0, T1)))}"/>`;
  s += esteira(560, 1420, 520, '#A88A62') + `<path d="M 380 1410 Q 520 1360 700 1400" fill="none" stroke="#E9E1D8" stroke-width="16" stroke-linecap="round"/>`;
  return out(cam(s, kfe(t, [[T0, 600], [T1, 540]]), kf(t, [[T0, 1300], [T1, 1000]]), kf(t, [[T0, 1.55], [T1, 1.0]], E.inOut)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 10a. "Um anjo avisou José,"
// José dorme; a luz do aviso desce e ele acorda (Mateus 2:13). Aproxima no rosto.
const T_FUGIU = wtp(10, 'fugiu') - 0.3;
function scAviso(t) {
  const T0 = at(10), tA = wtp(10, 'anjo'), tV = wtp(10, 'avisou');
  let s = casaDentro(t, { janX: 760 }) + `<rect x="-300" y="-200" width="1700" height="2400" fill="#0E1020" opacity="0.5"/>`;
  const luz = E.out(prog(t, tA - 0.3, tA + 0.3)), acorda = E.out(prog(t, tV, tV + 0.35));
  s += luzSonho(560, 1000, t, luz);
  s += esteira(610, 1232, 520) + deita({ s: 0.95, c: JOSE, t, face: { look: [0, -1], lid: 1 - acorda, wide: 0.5 * acorda, brow: [[0, 0.6 * acorda], [0, 0.6 * acorda]], blink: 0 } }, -90, 500, 1212, 0.85, 1.05);
  s += coberta(660, 1236, 300, '#8A6A4D');
  return out(cam(s, kfe(t, [[T0, 600], [T_FUGIU, 420]], E.inOut), kfe(t, [[T0, 1150], [T_FUGIU, 1180]], E.inOut), kfe(t, [[T0, 1.0], [T_FUGIU, 1.4]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 10b. "que fugiu pro Egito com Maria e o menino."
// De noite, José na frente e Maria com o menino no colo andam para longe; a câmera abre e eles ficam pequenos.
function scFuga(t) {
  const T0 = T_FUGIU, T1 = at(11);
  let s = ceuNoite(t, { n: 110, seed: 71, yMax: 1100 }) + `<circle cx="820" cy="300" r="70" fill="#F3EFE8" ${stk(5)}/><circle cx="820" cy="300" r="300" fill="url(#jzGlowW)" opacity="0.35"/>`;
  s += hills(1040, 60, 0.004, 15, '#2A2436', 0) + hills(1110, 40, 0.006, 4, '#332C40', 0);
  s += palmeira(150, 1120, 0.7, t) + palmeira(930, 1110, 0.55, t);
  s += `<rect x="-300" y="1110" width="1700" height="900" fill="#3A3346"/><line x1="-300" y1="1110" x2="1400" y2="1110" ${stk(7)}/>`;
  s += `<path d="M 300 2000 C 400 1600 520 1300 560 1112 L 600 1112 C 640 1300 760 1600 900 2000 Z" fill="#4A4258"/>`;
  const u = prog(t, T0 - 0.2, T1 + 0.4), k = lerp(1.15, 0.55, u), y = lerp(1700, 1230, u);
  s += fig({ x: 560 + 70 * k, y, s: k, c: JOSE, t, walk: t * 9, face: { look: [-0.2, -0.8], curve: 0, blink: piscar(t, 1) }, armR: { to: [100, -150] }, armL: { to: [-100, -150] }, flip: true }).tudo;
  s += fig({ x: 560 - 90 * k, y: y + 30 * k, s: k * 0.95, c: MARIA, t, walk: t * 9 + 1.5, face: { look: [0.3, 0.4], curve: 0.2, blink: piscar(t, 4) }, armR: { to: [70, -200], hand: 'open', front: true }, armL: { to: [-30, -170], front: true, bend: 'dentro' } }).tudo;
  s += bebe(560 - 90 * k + 22 * k, y + 30 * k - 210 * k, 1.05 * k, -10);
  return out(cam(s, 560, kfe(t, [[T0, 1350], [T1, 1000]]), kf(t, [[T0, 1.3], [T1, 1.0]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 11a. "Herodes tinha todo o poder."
// O salão do trono com soldados enfileirados: começa no rosto de Herodes e abre até o salão inteiro.
const T_BASTOU = wtp(11, 'bastou') - 0.15;
function scPoder(t) {
  const T0 = at(11);
  let s = salaHerodes(t) + trono(540, 1180, 1.05);
  for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) {
    const x = 540 + sd * (250 + i * 150), y = 1240 + i * 110;
    s += fig({ x, y, s: 0.8 + i * 0.1, c: SOLDADO(i), t, flip: sd > 0, face: { look: [-sd * 0.3, 0], brow: [[0.5, 0], [0.5, 0]], blink: piscar(t, i * 2 + (sd > 0 ? 1 : 0)) }, armR: { to: [96, -150], front: true, prop: lanca }, armL: { to: [-104, -130] } }).tudo;
  }
  s += fig({ x: 540, y: 1300, s: 1.05, c: HERODES, t, bob: Math.sin(t * 2) * 2, face: { look: [0, 0.1], lid: 0.35, smirk: 0.6, curve: 0.1, brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, 2) },
    armR: { to: [140, -130], hand: 'fist' }, armL: { to: [-140, -130], hand: 'fist' } }).tudo;
  return out(cam(s, 540, kfe(t, [[T0, 860], [T_BASTOU, 1000]]), kf(t, [[T0, 1.7], [T_BASTOU, 0.98]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 11b. "Bastou um sonho pra Deus guardar aquele menino."
// À beira da estrada, de noite, Maria com o menino dormindo no colo, ao lado de uma fogueira; a luz esquenta e a câmera
// aproxima devagar no menino.
function scGuardado(t) {
  const T0 = T_BASTOU, T1 = at(12), tM = wtp(11, 'menino');
  let s = ceuNoite(t, { n: 90, seed: 81 }) + hills(1080, 50, 0.004, 6, '#2A2436', 0);
  s += `<rect x="-300" y="1100" width="1700" height="900" fill="#3A3346"/><line x1="-300" y1="1100" x2="1400" y2="1100" ${stk(7)}/>`;
  s += `<circle cx="480" cy="1150" r="${f1(620 + 80 * prog(t, T0, tM))}" fill="url(#jzGlow)" opacity="${r3(0.45 + 0.25 * prog(t, T0, tM))}"/>`;
  s += flame(800, 1300, 30, 70 + 8 * Math.sin(t * 9), '#FFB24A') + flame(800, 1300, 14, 40, '#FFF1B0') + `<path d="M 740 1312 L 860 1312 M 750 1300 L 850 1320" ${stk(14)}/>`;
  s += fig({ x: 300, y: 1280, s: 0.9, c: JOSE, t, face: { look: [0.8, 0.5], lid: 0.4, curve: 0.5, blink: piscar(t, 1) }, armR: { to: [100, -150] }, armL: { to: [-100, -150] } }).tudo;
  s += fig({ x: 480, y: 1320, s: 1.05, c: MARIA, t, face: { look: [0.3, 0.9], curve: 0.7, eyes: 'feliz' }, armR: { to: [70, -200], hand: 'open', front: true }, armL: { to: [-30, -170], front: true, bend: 'dentro' } }).tudo;
  s += bebe(502, 1100, 1.1, -10);
  return out(cam(s, kfe(t, [[T0, 560], [T1, 500]]), kf(t, [[T0, 1080], [T1, 1060]]), kf(t, [[T0, 1.0], [T1, 1.35]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 12. a chamada do app: uma família na sala abre a Bíblia no celular
function arvore(x, base, s, t) {
  let g = `<rect x="-20" y="-60" width="40" height="70" fill="#6B4A33" ${stk(5)}/>`;
  [[-200, -60, 0], [-160, -230, 1], [-115, -390, 2]].forEach(([w, y]) => { g += `<path d="M ${w} ${y} L 0 ${y - 260} L ${-w} ${y} Z" fill="#2E6B4E" ${stk(6)}/>`; });
  const cores = ['#FFD27A', '#F07A6E', '#6FB1FC', '#FFF1B0'];
  for (let i = 0; i < 18; i++) { const r = rng(i * 11 + 2), yy = -80 - r() * 520, ww = (yy + 650) * 0.32, xx = (r() * 2 - 1) * ww * 0.8, on = 0.55 + 0.45 * Math.sin(t * 4 + i * 1.7); g += `<circle cx="${f1(xx)}" cy="${f1(yy)}" r="11" fill="${cores[i % 4]}" opacity="${r3(on)}" ${stk(3)}/>`; }
  g += estrela(0, -680, 0.35, t, { glow: 0.5 });
  return G(x, base, s, g);
}
const celular = (x, y, fa) => `<g transform="translate(${f1(x)} ${f1(y - 40)}) rotate(-8)"><rect x="-44" y="-80" width="88" height="160" rx="14" fill="#1E1E24" ${stk(5)}/><rect x="-36" y="-70" width="72" height="140" rx="8" fill="#F6F1E8"/><circle cx="0" cy="-48" r="9" fill="${C.b500}"/>` + [0, 1, 2, 3, 4].map((i) => `<rect x="-26" y="${-30 + i * 18}" width="${i % 2 ? 40 : 52}" height="7" rx="3" fill="#8A8478"/>`).join('') + `</g>`;
function scFamilia(t) {
  const T0 = at(12), tC = wtp(12, 'começar');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#E9DCC6"/>`;
  s += `<rect x="620" y="260" width="330" height="420" rx="14" fill="#1E2240" ${stk(8)}/>` + `<clipPath id="hdJanF"><rect x="620" y="260" width="330" height="420" rx="14"/></clipPath><g clip-path="url(#hdJanF)"></g><line x1="785" y1="260" x2="785" y2="680" ${stk(7)}/><line x1="620" y1="470" x2="950" y2="470" ${stk(7)}/>`;
  // varal de luzinhas na parede
  s += `<path d="M -20 180 Q 270 300 540 200 Q 810 300 1100 180" fill="none" stroke="#3A3330" stroke-width="5"/>` + [...Array(12)].map((_, i) => { const x = i * 95 + 20, y = 180 + 90 * Math.sin((i / 11) * Math.PI) * (i < 6 ? 1 : 1) - (i % 6 === 0 ? 0 : 0); return `<circle cx="${x}" cy="${f1(y + (i % 2) * 8)}" r="13" fill="${['#FFD27A', '#F07A6E', '#6FB1FC'][i % 3]}" opacity="${r3(0.6 + 0.4 * Math.sin(t * 5 + i))}" ${stk(3)}/>`; }).join('');
  s += arvore(170, 1180, 1.0, t);
  s += `<rect x="-300" y="1170" width="1700" height="900" fill="#B9946E"/><line x1="-300" y1="1170" x2="1400" y2="1170" ${stk(7)}/>`;
  // sofá
  s += `<rect x="330" y="880" width="700" height="200" rx="40" fill="#5A7A8E" ${stk(8)}/><rect x="300" y="1000" width="760" height="190" rx="36" fill="#6E90A4" ${stk(8)}/>`;
  const abre = E.out(prog(t, T0 + 0.3, T0 + 0.9));
  s += fig({ x: 560, y: 1230, s: 0.98, c: MAE, t, bob: Math.sin(t * 2) * 2, face: { look: [lerp(0.6, 0.2, abre), lerp(0, 0.8, abre)], curve: 0.5, blink: piscar(t, 1) },
    armR: { to: [lerp(100, 40, abre), lerp(-130, -250, abre)], hand: 'open', front: true, prop: abre > 0.3 ? celular : null }, armL: { to: [-100, -150] } }).tudo;
  s += fig({ x: 820, y: 1230, s: 0.8, c: FILHO, t, lean: -6 * abre, tilt: -8 * abre, face: { look: [-1, 0.6], curve: 0.4, wide: 0.2, blink: piscar(t, 3) } }).tudo;
  return out(cam(s, kfe(t, [[T0, 700], [T_APP, 640]]), kf(t, [[T0, 1000], [T_APP, 900]]), kf(t, [[T0, 1.25], [T_APP, 1.05]], E.inOut)), { vig: 0.6 });
}

// ------------------------------------------------------------------ cartão final dos curtos (regra de 2026-11-30), já durante a chamada falada
// Logo do PregaAI, "Faça seu plano sob medida", o selo da Google Play e o endereço do iPhone (o mesmo do cartaoPlano
// de episodios/jezabel-historia/cenas/curto.js).
function cartaoPlano(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), ip = E.out(prog(lt, 1.6, 2.0)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px">Faça seu plano sob medida</div>
    <img class="play" src="assets/google-play-badge.png" style="margin-top:70px;width:560px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <div class="end-web" style="${up(ip)};margin-top:44px">No iPhone: <b>app.pregaai.com</b></div>
  </div>
  <div class="legal" style="opacity:${lg}">Google Play e o logotipo do Google Play são marcas da Google LLC.</div>`;
  return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html: corpo };
}
const T_APP = wtp(12, 'aplicativo') - 0.12;
const scApp = (t) => cartaoPlano(t, T_APP);
const PRELOAD = ['assets/google-play-badge.png'];

// ------------------------------------------------------------------ linha do tempo (corte seco entre os planos)
const SCENES = [
  { a: 0, b: at(1), f: scAbertura, ref: null, dark: true },
  { a: at(1), b: at(2), f: scChegada, ref: 'Mateus 2:1-2', cut: true, dark: true },
  { a: at(2), b: at(3), f: scPerguntaMago, ref: null, cut: true, dark: true },
  { a: at(3), b: at(4), f: scRei, ref: 'Mateus 2:3', cut: true, dark: true },
  { a: at(4), b: T_QUIS, f: scSegredo, ref: 'Mateus 2:7', cut: true, dark: true },
  { a: T_QUIS, b: at(5), f: scPergunta, ref: null, cut: true, dark: true },
  { a: at(5), b: at(6), f: scCaminho, ref: 'Mateus 2:8-9', cut: true, dark: true },
  { a: at(6), b: T_MAS, f: scAcharam, ref: 'Mateus 2:11', cut: true, dark: true },
  { a: T_MAS, b: T_VOLTA, f: scSonhoMagos, ref: 'Mateus 2:12', cut: true, dark: true },
  { a: T_VOLTA, b: at(7), f: scOutroCaminho, ref: null, cut: true, dark: true },
  { a: at(7), b: T_ORDEM, f: scFurioso, ref: 'Mateus 2:16', cut: true, dark: true },
  { a: T_ORDEM, b: at(8), f: scOrdem, ref: null, cut: true, dark: true },
  { a: at(8), b: at(9), f: scConta, ref: 'Mateus 2:7, 16', cut: true, dark: true },
  { a: at(9), b: at(10), f: scVazia, ref: null, cut: true, dark: true },
  { a: at(10), b: T_FUGIU, f: scAviso, ref: 'Mateus 2:13-14', cut: true, dark: true },
  { a: T_FUGIU, b: at(11), f: scFuga, ref: null, cut: true, dark: true },
  { a: at(11), b: T_BASTOU, f: scPoder, ref: null, cut: true, dark: true },
  { a: T_BASTOU, b: at(12), f: scGuardado, ref: null, cut: true, dark: true },
  { a: at(12), b: T_APP, f: scFamilia, ref: null, cut: true, dark: false },
  { a: T_APP, b: AUDIO_END + 0.2, f: scApp, ref: null, cut: true, dark: false, semCta: true },
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scApp, ref: null, end: true, cut: true },
];

// ------------------------------------------------------------------ efeitos sonoros: [t (narração), 'nome' de assets/sons, volume 0 a 1, duração se for ambiente]
// O instante vem das próprias cenas (a palavra ou a ação); o tempos_som.cjs grava a lista em som.json para o som.py.
const T_MANDOU = wtp(0, 'mandou');
const SOM = [
  [0.0, 'abertura', 0.75], [0.0, 'tocha', 0.45, at(1)], [T_MANDOU - 0.05, 'tambor', 0.7], [T_MANDOU + 0.15, 'whoosh2', 0.45], [T_MANDOU + 0.25, 'passos_b', 0.45],
  [at(1), 'whoosh2', 0.45], [at(1), 'grilos', 0.35, at(2) - at(1)], [at(1) + 0.2, 'passos_terra', 0.4],
  [at(2), 'tocha', 0.35, at(3) - at(2)], [wtp(2, 'rei') - 0.1, 'ceu_abre', 0.4],
  [wtp(3, 'herodes') - 0.05, 'tambor', 0.65], [wtp(3, 'herodes') + 0.05, 'whoosh2', 0.4],
  [at(4), 'pano', 0.45], [at(4), 'brasas', 0.3, T_QUIS - at(4)],
  [T_QUIS, 'tocha', 0.35, at(5) - T_QUIS], [wtp(4, 'saber') - 0.15, 'pano', 0.35], [wtp(4, 'estrela') - 0.25, 'whoosh2', 0.35], [wtp(4, 'estrela') - 0.1, 'ceu_abre', 0.5],
  [at(5), 'grilos', 0.4, at(6) - at(5)], [at(5), 'passos_terra', 0.45], [at(6) - 0.9, 'ceu_abre', 0.4],
  [at(6), 'porta', 0.35], [wtp(6, 'acharam') - 0.05, 'toque', 0.55],
  [T_MAS, 'grilos', 0.4, T_VOLTA - T_MAS], [wtp(6, 'sonho') - 0.3, 'ceu_abre', 0.55],
  [T_VOLTA, 'passaros', 0.3, at(7) - T_VOLTA], [T_VOLTA, 'passos_terra', 0.4],
  [at(7), 'trovao', 0.55], [wtp(7, 'furioso') + 0.1, 'baque', 0.7], [wtp(7, 'furioso') + 0.1, 'tambor', 0.55],
  [T_ORDEM, 'slam', 0.7], [T_ORDEM, 'tocha', 0.4, at(8) - T_ORDEM], [T_ORDEM + 0.3, 'passos_b', 0.45],
  [wtp(8, 'dois') - 0.06, 'baque', 0.6], [wtp(8, 'dois') + 0.28, 'baque', 0.6], [wtp(8, 'segredo') - 0.3, 'pano', 0.35], [wtp(8, 'estrela') - 0.3, 'whoosh2', 0.35], [wtp(8, 'estrela') - 0.1, 'ceu_abre', 0.45],
  [at(9), 'vento_a', 0.35, at(10) - at(9)], [wtp(9, 'lá') - 0.1, 'coracao', 0.6],
  [at(10), 'grilos', 0.3, T_FUGIU - at(10)], [wtp(10, 'anjo') - 0.3, 'ceu_abre', 0.55],
  [T_FUGIU, 'grilos', 0.35, at(11) - T_FUGIU], [T_FUGIU, 'passos_terra', 0.45],
  [at(11), 'tocha', 0.35, T_BASTOU - at(11)], [at(11) + 0.1, 'sino_grave', 0.5],
  [T_BASTOU, 'brasas', 0.35, at(12) - T_BASTOU], [wtp(11, 'deus') - 0.1, 'ceu_abre', 0.4],
  [at(12) + 0.6, 'toque', 0.6], [T_APP, 'notificacao', 0.55], [T_APP + 1.2, 'toque', 0.45],
];
