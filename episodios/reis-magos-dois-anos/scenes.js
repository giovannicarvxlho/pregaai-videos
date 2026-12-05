// Por que Herodes mandou matar os meninos de até dois anos? (Mateus 2:7-16; Lucas 2:16)
// Curto vertical escrito do zero, no padrão de detalhe do jezabel-detalhe (boneco articulado do boneco-lib.js).
// O 1º quadro mostra o que a 1ª frase diz (leitura 33 do MARK1): Herodes grande, furioso, dando a ordem.
// Sem violência na tela: a ordem é dada, os soldados saem, e a câmera fica com Herodes.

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
// dois dedos levantados (a conta dos dois anos): prop da mão aberta
const doisDedos = (x, y, fa) => { const c = Math.cos(fa), s = Math.sin(fa), dedo = (da) => { const a = fa + da; return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + Math.cos(a) * 58)}" y2="${f1(y + Math.sin(a) * 58)}" ${stk(23)}/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + Math.cos(a) * 58)}" y2="${f1(y + Math.sin(a) * 58)}" stroke="${HERODES.skin}" stroke-width="13" stroke-linecap="round"/>`; }; return dedo(-0.2) + dedo(0.2) + `<circle cx="${f1(x - c * 4)}" cy="${f1(y - s * 4)}" r="24" fill="${HERODES.skin}" ${stk(5.5)}/>`; };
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

// ====================================================================== cenas
// ------------------------------------------------------------------ 0. "Por que Herodes mandou matar os meninos de até dois anos?"
// Herodes grande, furioso, com a luz vermelha das tochas; em "mandou", o braço estende e dois soldados saem.
// salto: também é o plano de "mandou matar" no fim (cena 7), com o tempo da ordem em tm.
function herodesOrdem(t, tm, o = {}) {
  let s = salaHerodes(t);
  const ord = EZ.over(prog(t, tm - 0.12, tm + 0.2)), grito = t > tm - 0.05 && t < tm + 0.9 ? 0.55 + 0.25 * Math.sin(t * 22) : 0.15;
  // soldados ao fundo, marchando para a porta depois da ordem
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
    armR: { to: [lerp(70, 300, ord), lerp(-160, -330, ord)], hand: ord > 0.5 ? 'point' : 'fist', front: true, l1: 104, l2: 100 },
    armL: { to: [-112, lerp(-150, -180, ord)], hand: 'fist' } }).tudo;
  s += vermelho(t, o.vermelho ?? 1);
  return out(cam(s, 540, 900, (o.z0 ?? 1.0) + 0.05 * prog(t, o.a ?? 0, o.b ?? 3.6), tx, ty), { vig: 1.2 });
}
const scAbertura = (t) => herodesOrdem(t, wtp(0, 'mandou'), { a: 0, b: at(1) });

// ------------------------------------------------------------------ 1 e 2a. a cena de Natal de sempre; em Mateus, uma casa
// O cartão de Natal (moldura de papel, estrela, manjedoura, três reis de coroa); em "Em Mateus", a casa sobe por baixo,
// a manjedoura e os outros somem, e fica Maria com o menino no colo.
function cenaNatal(t) {
  let s = ceuNoite(t, { n: 60, seed: 5 });
  s += `<circle cx="540" cy="860" r="${f1(600 + 30 * Math.sin(t * 2))}" fill="url(#jzGlow)" opacity="0.5"/>`;
  s += estrela(540, 330, 0.8, t, { glow: 0.65 });
  // o estábulo: telhado de palha e duas traves
  s += `<path d="M 150 640 L 540 470 L 930 640 L 900 670 L 540 520 L 180 670 Z" fill="#B48A4E" ${stk(7)}/><line x1="230" y1="650" x2="230" y2="1160" ${stk(26)}/><line x1="230" y1="650" x2="230" y2="1160" stroke="#6B4A33" stroke-width="16"/><line x1="850" y1="650" x2="850" y2="1160" ${stk(26)}/><line x1="850" y1="650" x2="850" y2="1160" stroke="#6B4A33" stroke-width="16"/>`;
  s += `<rect x="-300" y="1150" width="1700" height="900" fill="#4A3828"/><line x1="-300" y1="1150" x2="1400" y2="1150" ${stk(7)}/>`;
  for (let i = 0; i < 40; i++) { const r = rng(i * 5 + 1), x = r() * 1080, y = 1160 + r() * 90; s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + 16)}" y2="${f1(y - 10)}" stroke="#C9A45A" stroke-width="4" stroke-linecap="round"/>`; }
  s += fig({ x: 300, y: 1160, s: 0.8, c: JOSE, t, face: { look: [0.7, 0.3], curve: 0.6, eyes: 'feliz' }, armL: { to: [-100, -140] }, armR: { to: [60, -200], hand: 'open' } }).tudo;
  s += fig({ x: 405, y: 1175, s: 0.78, c: MARIA, t, face: { look: [0.8, 0.5], curve: 0.7, eyes: 'feliz' }, armR: { to: [90, -170], hand: 'open', front: true } }).tudo;
  s += manjedoura(560, 1172, 0.62);
  [[700, 1150, 0.7], [800, 1165, 0.72], [905, 1180, 0.74]].forEach(([x, y, k], i) => {
    s += fig({ x, y, s: k, c: REI_TRAD[i], t, face: { look: [-0.9, 0.35], curve: 0.6, blink: piscar(t, i + 2) }, armL: { to: [-130, -190], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return s;
}
// moldura de cartão de Natal (papel creme com fita dourada e bolinhas)
function moldura(t, op = 1) {
  if (op <= 0.01) return '';
  let g = `<path fill-rule="evenodd" d="M -20 -20 L 1100 -20 L 1100 1940 L -20 1940 Z M 90 150 Q 90 110 130 110 L 950 110 Q 990 110 990 150 L 990 1240 Q 990 1280 950 1280 L 130 1280 Q 90 1280 90 1240 Z" fill="#F3E9D6"/>`;
  g += `<path d="M 90 150 Q 90 110 130 110 L 950 110 Q 990 110 990 150 L 990 1240 Q 990 1280 950 1280 L 130 1280 Q 90 1280 90 1240 Z" fill="none" stroke="#C9A45A" stroke-width="14"/><path d="M 70 130 Q 70 90 110 90 L 970 90 Q 1010 90 1010 130 L 1010 1260 Q 1010 1300 970 1300 L 110 1300 Q 70 1300 70 1260 Z" fill="none" ${stk(5)}/>`;
  for (let i = 0; i < 40; i++) { const r = rng(i * 3 + 9), x = r() * 1080, y = r() < 0.5 ? 20 + r() * 60 : 1320 + r() * 560; g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 + r() * 7)}" fill="${['#B5484E', '#2E6B5E', '#E4B750'][i % 3]}" opacity="0.8"/>`; }
  return OP(op, g);
}
function scNatal(t) {
  const tm = seg(2), sobe = E.inOut(prog(t, tm + 0.05, tm + 0.95));
  const base = cenaNatal(t) + moldura(t, 1 - E.inOut(prog(t, tm, tm + 0.5)));
  if (sobe <= 0) return out(cam(base, 540, 700, 1.0 + 0.03 * prog(t, at(1), tm)), { vig: 0.8 });
  // a casa: paredes de barro sobem do chão, e por dentro, Maria com o menino no colo; os magos chegam (sem coroa)
  const yTopo = lerp(1960, -40, sobe);
  let casa = casaDentro(t, { janX: 760 });
  casa += `<circle cx="420" cy="900" r="560" fill="url(#jzGlow)" opacity="0.45"/>` + lamparina(160, 1140, 1.0, t);
  const chega = E.out(prog(t, tm + 0.9, tm + 2.2));
  casa += fig({ x: 380, y: 1200, s: 1.05, c: MARIA, t, face: { look: [lerp(0.2, 0.8, chega), 0.4], curve: 0.6, blink: piscar(t, 4) }, armR: { to: [70, -200], hand: 'open', front: true }, armL: { to: [-30, -170], front: true, bend: 'dentro' } }).tudo;
  casa += bebe(400, 1004, 1.1, -10);
  [[780, 1205, 0.92], [930, 1195, 0.88]].forEach(([x, y, k], i) => {
    casa += fig({ x: x + (1 - chega) * 260, y, s: k, c: MAGO[i], t, walk: chega < 1 ? t * 10 : null, face: { look: [-1, 0.3], wide: 0.4 * chega, curve: 0.3, blink: piscar(t, i + 6) }, armL: { to: [-120, -200], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(`${cam(base, 540, 700, 1.03)}<clipPath id="rmSobe"><rect x="-20" y="${f1(yTopo)}" width="1120" height="2100"/></clipPath><g clip-path="url(#rmSobe)">${casa}</g>` +
    (sobe < 1 ? `<rect x="-20" y="${f1(yTopo - 16)}" width="1120" height="32" fill="#8A6A4D" ${stk(6)}/>` : ''), { vig: 0.9 });
}

// ------------------------------------------------------------------ 2b. "E, antes, Herodes fez uma pergunta a eles em segredo."
// Close: Herodes cochicha, com a mão do lado da boca; dois magos se inclinam para ouvir. Uma lamparina só.
function scSegredo(t) {
  const T0 = sub(2, 2)[0] - 0.15, tSeg = wtp(2, 'segredo');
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
    armR: { to: [lerp(100, 120, inc), lerp(-170, -410, inc)], hand: 'open', front: true, l1: 104, l2: 100 }, armL: { to: [-104, -140] } }).tudo;
  return out(cam(s, 560, 900, 1.06 + 0.06 * prog(t, T0, at(3))), { vig: 1.3 });
}

// ------------------------------------------------------------------ 3. "Ele chamou os magos e quis saber o tempo exato em que a estrela tinha aparecido."
// Herodes de dedo levantado; os três magos diante dele; em "estrela", a câmera vai até a janela.
function scPergunta(t) {
  const T0 = at(3), tQ = wtp(3, 'saber'), tE = wtp(3, 'estrela');
  let s = salaHerodes(t);
  // janela com a estrela, no alto, à esquerda
  s += `<path d="M 120 760 L 120 420 A 130 130 0 0 1 380 420 L 380 760 Z" fill="#1A1C30" ${stk(8)}/>`;
  s += `<clipPath id="rmJanP"><path d="M 120 760 L 120 420 A 130 130 0 0 1 380 420 L 380 760 Z"/></clipPath><g clip-path="url(#rmJanP)">${estrela(250, 520, 0.5, t, { glow: 0.4 + 0.5 * pop(t, tE, 0.5) })}</g>`;
  s += `<rect x="100" y="752" width="300" height="28" rx="8" fill="#8A6642" ${stk(6)}/>`;
  const dedo = EZ.over(prog(t, tQ - 0.15, tQ + 0.15));
  s += fig({ x: 690, y: 1200, s: 1.12, c: HERODES, t, tilt: -3, bob: Math.sin(t * 2) * 2,
    face: { look: [-0.8, -0.1], brow: [[0.4, 0.4], [0.4, 0.4]], curve: 0.1, lid: 0.25, blink: piscar(t, 1) },
    armR: { to: [lerp(110, 60, dedo), lerp(-150, -420, dedo)], hand: dedo > 0.5 ? 'point' : 'mitt', front: true, l1: 104, l2: 100 }, armL: { to: [-110, -140] } }).tudo;
  [[170, 1330, 1.05], [330, 1360, 1.1], [500, 1390, 1.15]].forEach(([x, y, k], i) => {
    s += fig({ x, y, s: k, c: MAGO[i], t, face: { look: [1, -0.4], curve: 0, blink: piscar(t, i + 2) }, armL: { to: [-104, -140] } }).tudo;
  });
  const vai = E.inOut(prog(t, tE - 0.2, tE + 0.6));
  return out(cam(s, lerp(560, 280, vai), lerp(900, 640, vai), lerp(1.0, 1.6, vai)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 4. "Ao entrarem na casa, viram o menino com Maria, sua mãe."
// Lá fora, a estrela vai à frente e para sobre a casa (Mateus 2:9); em "casa", corte para dentro.
function scCaminho(t) {
  const T0 = fim(3) + 0.1, tP = wtp(4, 'casa') - 0.05;
  let s = ceuNoite(t, { n: 80, seed: 21 });
  s += hills(1060, 60, 0.004, 12, '#2A2436', 0) + casaFora(800, 1160, 0.8, 1);
  const u = E.out(prog(t, T0, tP - 0.2));
  s += estrela(lerp(260, 800, u), lerp(360, 640, u), 0.6, t, { glow: 0.9 });
  s += `<rect x="-300" y="1150" width="1700" height="900" fill="#3A3040"/><line x1="-300" y1="1150" x2="1400" y2="1150" ${stk(7)}/>`;
  MAGO.forEach((c, i) => {
    s += fig({ x: lerp(330, 520, prog(t, T0 - 0.3, tP + 0.3)) - i * 140, y: 1240 + i * 6, s: 0.85, c, t, walk: t * 10 + i, face: { look: [1, -0.5], curve: 0.3, wide: 0.2, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(cam(s, 560, 920, 1.0), { vig: 1.0 });
}
function scViram(t) {
  const T0 = wtp(4, 'casa') - 0.05, tM = wtp(4, 'maria');
  let s = casaDentro(t, { janX: 780 });
  s += `<circle cx="380" cy="900" r="620" fill="url(#jzGlow)" opacity="0.5"/>` + lamparina(150, 1140, 1.05, t);
  s += fig({ x: 360, y: 1210, s: 1.12, c: MARIA, t, face: { look: [0.9, 0.3], curve: 0.7, blink: piscar(t, 4) }, armR: { to: [70, -200], hand: 'open', front: true }, armL: { to: [-30, -170], front: true, bend: 'dentro' } }).tudo;
  s += bebe(382, 990, 1.18, -10);
  const para = E.out(prog(t, T0, T0 + 0.6));
  [[700, 1225, 0.98], [850, 1210, 0.92], [985, 1195, 0.86]].forEach(([x, y, k], i) => {
    s += fig({ x: x + (1 - para) * 200, y, s: k, c: MAGO[i], t, face: { look: [-1, 0.3], wide: 0.7, mouth: t > tM ? 'o' : null, open: 0.2, curve: 0.2, blink: piscar(t, i + 6) }, armL: { to: [-120, -200], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(cam(s, kf(t, [[T0, 700], [tM, 460]]), 880, kf(t, [[T0, 1.0], [tM, 1.18]])), { vig: 1.0 });
}

// ------------------------------------------------------------------ 5. "Numa casa. A manjedoura é a cena dos pastores, em Lucas."
// Tela dividida: em cima, a casa (Mateus); embaixo, a manjedoura com os pastores (Lucas).
function painelCasa(t) {
  let s = ceuNoite(t, { n: 40, seed: 31 }) + casaFora(540, 1150, 1.1, 1) + estrela(540, 420, 0.55, t, { glow: 0.7 });
  s += `<rect x="-300" y="1140" width="1700" height="900" fill="#3A3040"/><line x1="-300" y1="1140" x2="1400" y2="1140" ${stk(7)}/>`;
  return s;
}
function painelPastores(t) {
  let s = ceuNoite(t, { n: 30, seed: 41 });
  s += `<circle cx="540" cy="1000" r="560" fill="url(#jzGlow)" opacity="0.5"/>`;
  s += `<rect x="-300" y="1150" width="1700" height="900" fill="#4A3828"/><line x1="-300" y1="1150" x2="1400" y2="1150" ${stk(7)}/>`;
  s += fig({ x: 300, y: 1165, s: 0.95, c: MARIA, t, face: { look: [0.8, 0.5], curve: 0.6, blink: piscar(t, 1) }, armR: { to: [90, -170], hand: 'open', front: true } }).tudo;
  s += manjedoura(540, 1175, 0.78);
  [[780, 1160, 0.9], [930, 1150, 0.86]].forEach(([x, y, k], i) => {
    s += fig({ x, y, s: k, c: PASTOR(i), t, face: { look: [-1, 0.4], wide: 0.4, curve: 0.4, blink: piscar(t, i + 3) }, armL: { to: [-110, -150] }, armR: { to: [110, -150], prop: i === 0 ? (x, y) => `<path d="M ${f1(x)} ${f1(y + 200)} L ${f1(x)} ${f1(y - 220)} q 0 -50 40 -50 q 40 0 40 40" fill="none" ${stk(14)}/><path d="M ${f1(x)} ${f1(y + 200)} L ${f1(x)} ${f1(y - 220)} q 0 -50 40 -50 q 40 0 40 40" fill="none" stroke="#8A6642" stroke-width="7"/>` : null } }).tudo;
  });
  return s;
}
const etiqueta = (x, y, txt, p) => (p <= 0 ? '' : G(x, y, p, `<rect x="-${txt.length * 21 + 34}" y="-42" width="${txt.length * 42 + 68}" height="84" rx="42" fill="${C.b500}" ${stk(5)}/><text x="0" y="18" text-anchor="middle" font-family="Gasoek One" font-size="50" fill="#FFFFFF">${txt}</text>`));
function scComparar(t) {
  const T0 = at(5), tM = wtp(5, 'manjedoura') - 0.1, tL = wtp(5, 'lucas'), div = E.inOut(prog(t, tM, tM + 0.45));
  // painel de cima: a casa (cheia no começo, encolhe para a metade de cima)
  const y0 = 90, h0 = lerp(1830, 590, div), y1 = 700;
  let s = `<rect width="1080" height="1920" fill="#14131E"/>`;
  s += `<clipPath id="rmP1"><rect x="40" y="${f1(lerp(-20, y0, div))}" width="1000" height="${f1(lerp(1960, 590, div))}" rx="${f1(30 * div)}"/></clipPath>`;
  s += `<g clip-path="url(#rmP1)">${cam(painelCasa(t), 540, lerp(900, 880, div), lerp(1.0, 0.62, div), 0, lerp(0, -470, div))}</g>`;
  if (div > 0) {
    s += `<rect x="40" y="${y0}" width="1000" height="${f1(h0)}" rx="30" fill="none" stroke="#F3E9D6" stroke-width="8" opacity="${r3(div)}"/>`;
    s += `<clipPath id="rmP2"><rect x="40" y="${y1}" width="1000" height="560" rx="30"/></clipPath><g clip-path="url(#rmP2)" opacity="${r3(div)}">${cam(painelPastores(t), 540, 900, 0.6, 0, 70 + (1 - div) * 400)}</g>`;
    s += `<rect x="40" y="${y1}" width="1000" height="560" rx="30" fill="none" stroke="#F3E9D6" stroke-width="8" opacity="${r3(div)}"/>`;
  }
  s += etiqueta(540, lerp(150, 120, div), 'MATEUS', pop(t, T0 + 0.25, 0.4)) + etiqueta(540, 730, 'LUCAS', pop(t, tL - 0.1, 0.4));
  return out(s, { vig: 0.7 });
}

// ------------------------------------------------------------------ 6. "Os magos não voltaram a Herodes."
// Ao amanhecer, os magos vão embora por outro caminho (Mateus 2:12); o palácio fica para trás, ao longe.
function scOutroCaminho(t) {
  const T0 = at(6);
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyRed)"/><circle cx="820" cy="980" r="90" fill="#FFE3A3" opacity="0.9"/>`;
  s += hills(1000, 70, 0.003, 7, '#6E4A52', 0);
  // o palácio de Herodes, ao longe, à esquerda
  s += G(170, 1010, 0.55, `<rect x="-160" y="-260" width="320" height="260" fill="#4A2A34" ${stk(8)}/><rect x="-60" y="-380" width="120" height="120" fill="#4A2A34" ${stk(8)}/>` + [0, 1, 2, 3, 4].map((i) => `<rect x="${-160 + i * 72}" y="-290" width="40" height="30" fill="#4A2A34" ${stk(6)}/>`).join('') + `<rect x="-20" y="-330" width="40" height="50" fill="#FFD27A"/>`);
  s += `<rect x="-300" y="1040" width="1700" height="1000" fill="#B88A66"/><line x1="-300" y1="1040" x2="1400" y2="1040" ${stk(6)}/>`;
  // dois caminhos: o de Jerusalém (vazio) e o outro, por onde eles vão
  s += `<path d="M 470 1960 C 470 1500 300 1200 200 1040 L 240 1040 C 360 1200 560 1500 600 1960 Z" fill="#D9BC94" opacity="0.7"/>`;
  s += `<path d="M 560 1960 C 620 1500 820 1200 1100 1080 L 1100 1140 C 860 1260 720 1520 720 1960 Z" fill="#EAD3AE"/>`;
  const u = prog(t, T0 - 0.3, at(7) + 0.2);
  MAGO.forEach((c, i) => {
    const p = clamp(u * 1.1 - i * 0.08), x = lerp(560 + i * 70, 960 + i * 50, p), y = lerp(1250 + i * 18, 1110 + i * 8, p), k = lerp(0.95, 0.5, p);
    s += fig({ x, y, s: k, c, t, walk: t * 10 + i * 1.3, face: { look: [1, 0], curve: 0, blink: piscar(t, i) } }).tudo;
  });
  return out(cam(s, 540, 960, 1.04), { vig: 1.1 });
}

// ------------------------------------------------------------------ 7. "E ele, furioso, mandou matar os meninos de dois anos pra baixo, de acordo com o que os magos tinham dito."
// Herodes na janela, furioso (o soco no parapeito em "furioso"); em "mandou", o mesmo plano do 1º quadro.
function scFurioso(t) {
  const T0 = at(7), tF = wtp(7, 'furioso');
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
  return out(cam(s, 540, 900, 1.0 + 0.04 * prog(t, T0, tF), tx, ty), { vig: 1.3 });
}
const scOrdem = (t) => herodesOrdem(t, wtp(7, 'mandou') + 0.05, { a: wtp(7, 'mandou'), b: at(8), z0: 1.04 });

// ------------------------------------------------------------------ 8. "Dois anos. A conta saiu do que eles contaram da estrela."
// Herodes faz a conta nos dedos: dois. Atrás dele, a estrela na janela acende em "estrela".
function scConta(t) {
  const T0 = at(8), tD = seg(8), tE = wtp(8, 'estrela');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#2A141C"/><circle cx="760" cy="520" r="520" fill="url(#jzGlow)" opacity="0.25"/>`;
  s += `<path d="M 620 860 L 620 460 A 150 150 0 0 1 920 460 L 920 860 Z" fill="#1A1C30" ${stk(8)}/>`;
  s += `<clipPath id="rmJanC"><path d="M 620 860 L 620 460 A 150 150 0 0 1 920 460 L 920 860 Z"/></clipPath><g clip-path="url(#rmJanC)">${estrela(770, 590, 0.6, t, { glow: 0.35 + 0.6 * pop(t, tE - 0.1, 0.5) })}</g>`;
  s += `<rect x="600" y="852" width="340" height="30" rx="8" fill="#8A6642" ${stk(6)}/>`;
  s += tocha(160, 620, t, 2);
  const dois = EZ.over(prog(t, tD - 0.1, tD + 0.2)), olha = E.inOut(prog(t, tE - 0.5, tE));
  s += fig({ x: 420, y: 1560, s: 1.7, c: HERODES, t, tilt: lerp(-4, 6, olha), bob: Math.sin(t * 2) * 2,
    face: { look: [lerp(0.9, 1, olha), lerp(-0.6, -0.9, olha)], lid: lerp(0.3, 0.1, olha), brow: [[0.9, 0.2], [0.9, 0.2]], curve: -0.4, blink: piscar(t, 1) },
    armR: { to: [lerp(110, 150, dois), lerp(-160, -470, dois)], hand: 'open', front: true, l1: 104, l2: 100, prop: dois > 0.5 ? doisDedos : null }, armL: { to: [-110, -150] } }).tudo;
  return out(cam(s, 540, 900, 1.0 + 0.05 * prog(t, T0, at(9))), { vig: 1.3 });
}

// ------------------------------------------------------------------ 9. "Mateus não diz quanto tempo tinha passado."
// A casa quieta à noite, debaixo da estrela; o céu gira devagar.
function scQuieto(t) {
  const T0 = at(9);
  let s = ceuNoite(t, { n: 110, seed: 61, yMax: 1200 });
  s += estrela(540, 380, 0.7, t, { glow: 0.8 }) + `<path d="M 520 420 L 360 1000 L 720 1000 L 560 420 Z" fill="url(#jzBeam)" opacity="0.6"/>`;
  s += hills(1080, 50, 0.004, 3, '#2A2436', 0) + casaFora(540, 1140, 1.0, 1);
  s += `<rect x="-300" y="1130" width="1700" height="900" fill="#2E2836"/><line x1="-300" y1="1130" x2="1400" y2="1130" ${stk(7)}/>`;
  return out(cam(s, 540, 860, 1.12 - 0.08 * prog(t, T0, at(10))), { vig: 1.2 });
}

// ------------------------------------------------------------------ 10. "Neste Natal, lembra o que os magos fizeram quando acharam o menino: "prostrando-se, o adoraram"."
// Dentro da casa, luz quente: em "prostrando-se", os três se curvam até o chão diante do menino.
function scAdoraram(t) {
  const T0 = at(10), tP = wtp(10, 'prostrandose') - 0.1, tA = wtp(10, 'adoraram');
  let s = casaDentro(t, { janX: 120 });
  s += `<circle cx="340" cy="960" r="700" fill="url(#jzGlow)" opacity="${r3(0.45 + 0.25 * prog(t, tP, tA))}"/>`;
  s += fig({ x: 300, y: 1200, s: 1.08, c: MARIA, t, face: { look: [0.8, 0.4], curve: 0.6, blink: piscar(t, 4) }, armR: { to: [70, -200], hand: 'open', front: true }, armL: { to: [-30, -170], front: true, bend: 'dentro' } }).tudo;
  s += bebe(322, 990, 1.14, -10);
  s += bau(560, 1260, 0.9) + pote(650, 1262, 0.8, '#CDBBA6', t, 1) + pote(735, 1264, 0.78, '#8A5A6E');
  const curva = E.inOut(prog(t, tP, tP + 0.9));
  [[680, 1230, 0.98], [830, 1215, 0.92], [970, 1200, 0.86]].forEach(([x, y, k], i) => {
    const c = clamp(curva * 1.2 - i * 0.1);
    s += fig({ x: x + c * 20, y: y + c * 120 * k, s: k, c: MAGO[i], t, lean: -38 * c, squash: 0.28 * c, tilt: -12 * c,
      face: { look: [-1, 0.6], lid: 0.5 * c, curve: 0.4, eyes: c > 0.6 ? 'feliz' : null, blink: c > 0.6 ? 0 : piscar(t, i + 6) },
      armL: { to: [lerp(-110, -200, c), lerp(-150, -40, c)], hand: 'open' }, armR: { to: [lerp(110, 30, c), lerp(-150, -40, c)], hand: 'open', front: true } }).tudo;
  });
  return out(cam(s, kf(t, [[T0, 620], [tP, 560]]), 900, kf(t, [[T0, 1.12], [tA, 1.0]])), { vig: 1.0 });
}

// ------------------------------------------------------------------ 11. a chamada do app: hoje, uma família na sala enfeitada abre a Bíblia no celular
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
  const T0 = at(11), tC = wtp(11, 'começar');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#E9DCC6"/>`;
  s += `<rect x="620" y="260" width="330" height="420" rx="14" fill="#1E2240" ${stk(8)}/>` + `<clipPath id="rmJanF"><rect x="620" y="260" width="330" height="420" rx="14"/></clipPath><g clip-path="url(#rmJanF)"></g><line x1="785" y1="260" x2="785" y2="680" ${stk(7)}/><line x1="620" y1="470" x2="950" y2="470" ${stk(7)}/>`;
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
  return out(cam(s, 600, 900, 1.0 + 0.08 * prog(t, T0, tC)), { vig: 0.6 });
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
const T_APP = wtp(11, 'aplicativo') - 0.12;
const scApp = (t) => cartaoPlano(t, T_APP);
const PRELOAD = ['assets/google-play-badge.png'];

// ------------------------------------------------------------------ linha do tempo (corte seco entre os planos)
const T_SEGREDO = sub(2, 2)[0] - 0.15, T_CASA = wtp(4, 'casa') - 0.05, T_ORDEM = wtp(7, 'mandou') - 0.06;
const SCENES = [
  { a: 0, b: at(1), f: scAbertura, ref: null, dark: true },
  { a: at(1), b: T_SEGREDO, f: scNatal, ref: [[seg(2) + 0.3, 'Mateus 2:11']], cut: true, dark: true },
  { a: T_SEGREDO, b: at(3), f: scSegredo, ref: 'Mateus 2:7', cut: true, dark: true },
  { a: at(3), b: fim(3) + 0.1, f: scPergunta, ref: null, cut: true, dark: true },
  { a: fim(3) + 0.1, b: T_CASA, f: scCaminho, ref: 'Mateus 2:9', cut: true, dark: true },
  { a: T_CASA, b: at(5), f: scViram, ref: 'Mateus 2:11', cut: true, dark: true },
  { a: at(5), b: at(6), f: scComparar, ref: null, cut: true, dark: true },
  { a: at(6), b: at(7), f: scOutroCaminho, ref: 'Mateus 2:12', cut: true, dark: true },
  { a: at(7), b: T_ORDEM, f: scFurioso, ref: 'Mateus 2:16', cut: true, dark: true },
  { a: T_ORDEM, b: at(8), f: scOrdem, ref: null, cut: true, dark: true },
  { a: at(8), b: at(9), f: scConta, ref: null, cut: true, dark: true },
  { a: at(9), b: at(10), f: scQuieto, ref: null, cut: true, dark: true },
  { a: at(10), b: at(11), f: scAdoraram, ref: 'Mateus 2:11', cut: true, dark: true },
  { a: at(11), b: T_APP, f: scFamilia, ref: null, cut: true, dark: false },
  { a: T_APP, b: AUDIO_END + 0.2, f: scApp, ref: null, cut: true, dark: false, semCta: true },
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scApp, ref: null, end: true, cut: true },
];

// ------------------------------------------------------------------ efeitos sonoros: [t (narração), 'nome' de assets/sons, volume 0 a 1, duração se for ambiente]
// O instante vem das próprias cenas (a palavra ou a ação); o tempos_som.cjs grava a lista em som.json para o som.py.
const T_MANDOU = wtp(0, 'mandou');
const SOM = [
  [0.0, 'abertura', 0.75], [0.0, 'tocha', 0.45, at(1)], [T_MANDOU - 0.05, 'tambor', 0.7], [T_MANDOU + 0.25, 'passos_b', 0.45],
  [at(1), 'whoosh2', 0.5], [at(1) + 0.05, 'ceu_abre', 0.45],
  [seg(2) + 0.05, 'whoosh2', 0.5], [seg(2) + 0.9, 'passos_terra', 0.3],
  [T_SEGREDO, 'pano', 0.45], [T_SEGREDO, 'brasas', 0.3, at(3) - T_SEGREDO],
  [at(3), 'tocha', 0.35, fim(3) + 0.1 - at(3)], [wtp(3, 'saber') - 0.15, 'pano', 0.35], [wtp(3, 'estrela') - 0.1, 'ceu_abre', 0.5],
  [fim(3) + 0.1, 'grilos', 0.4, T_CASA - fim(3) - 0.1], [fim(3) + 0.1, 'passos_terra', 0.45],
  [T_CASA, 'porta', 0.35], [T_CASA, 'brasas', 0.25, at(5) - T_CASA],
  [at(5) + 0.25, 'toque', 0.6], [wtp(5, 'manjedoura') - 0.1, 'whoosh2', 0.5], [wtp(5, 'lucas') - 0.1, 'toque', 0.6], [wtp(5, 'manjedoura') + 0.5, 'ovelha', 0.3],
  [at(6), 'passaros', 0.3, at(7) - at(6)], [at(6), 'passos_terra', 0.4],
  [at(7), 'trovao', 0.55], [wtp(7, 'furioso') - 0.05, 'baque', 0.7], [wtp(7, 'furioso') - 0.05, 'tambor', 0.55],
  [T_ORDEM, 'slam', 0.7], [T_ORDEM, 'tocha', 0.4, at(8) - T_ORDEM], [T_ORDEM + 0.3, 'passos_b', 0.45],
  [seg(8) - 0.1, 'coracao', 0.7], [wtp(8, 'estrela') - 0.1, 'ceu_abre', 0.45],
  [at(9), 'grilos', 0.4, at(10) - at(9)],
  [wtp(10, 'prostrandose') - 0.1, 'pano', 0.5], [wtp(10, 'adoraram') - 0.2, 'ceu_abre', 0.45],
  [at(11) + 0.6, 'toque', 0.6], [T_APP, 'notificacao', 0.55], [T_APP + 1.2, 'toque', 0.45],
];
