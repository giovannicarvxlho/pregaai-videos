
// ====================================================================== pecas.js (jezabel-historia-novo)
// Elenco e cenários da história de Jezabel (1 Reis 16 a 22; 2 Reis 9) no estilo do "Davi contra Golias": o ator de corpo
// inteiro e o cenário em camadas vêm de ../davi-golias/cenas (pecas.js e cine.js); aqui ficam só as peças deste episódio.
// Regras de sempre: mão sem dedos, braço que não atravessa nada, uma ideia por plano, nada de sangue; o corpo de Jezabel
// nunca aparece depois da queda, e os cães só de longe.
// Mundo: chão dos atores em y = 930, horizonte em ~715. Quadro 1920×1080; rosto e mão que importam acima de y 840.

const JZ_DEFS = `<defs>
  <linearGradient id="jnParede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A1A24"/><stop offset="1" stop-color="#5A2A34"/></linearGradient>
  <linearGradient id="jnPedra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6D2B0"/><stop offset="1" stop-color="#C9AE86"/></linearGradient>
  <linearGradient id="jnMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E9CC8"/><stop offset="1" stop-color="#3D76A8"/></linearGradient>
  <linearGradient id="jnRocha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B8A88E"/><stop offset="1" stop-color="#8A7A62"/></linearGradient>
  <radialGradient id="jnQuente" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD58A" stop-opacity="0.95"/><stop offset="0.45" stop-color="#FFB45A" stop-opacity="0.4"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient>
  <linearGradient id="jnJanela" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FA6DA"/><stop offset="1" stop-color="#F3E2BC"/></linearGradient>
  <filter id="jnNoite" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.40 0.06 0.04 0 0.015  0.05 0.44 0.07 0 0.03  0.08 0.14 0.66 0 0.07  0 0 0 1 0"/></filter>
</defs>`;
// o acabar do cine.js, com os defs deste episódio
const acabarJ = (svg, o = {}) => { const r = acabar(svg, o); return { svg: JZ_DEFS + r.svg, html: r.html }; };
const INTERIOR = { tom: '#D8503A', tomOp: 0.14, vig: 1.2 }, DIA = { sol: [1480, 250, 900, 0.42] }, TARDE = { tom: '#F08A3C', tomOp: 0.22, vig: 1.0 }, NOITE_J = { tom: '#5A78D8', tomOp: 0.16, vig: 1.15 };

// ---------------------------------------------------------------------- elenco
const peleJ = (h) => mix(h, '#DDBFA4', 0.42);
// Jezabel: rainha, filha do rei dos sidônios (1 Reis 16:31). Vestido vinho com ouro, cabelo preto comprido, coroa, brincos.
const JEZ_N = { skin: peleJ('#C98E5E'), hair: '#17151A', hairType: 'short', beard: false, robe: '#9A2A48', sash: '#E4B750', trim: '#E4B750', shoe: '#6B2434', browCol: '#17151A', iris: '#3A2A1E' };
// Acabe, rei de Israel: túnica roxa, capa, coroa
const ACABE_N = { skin: peleJ('#C68B59'), hair: '#2F2622', hairType: 'short', beard: true, beardLen: 16, robe: '#4F3F8A', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A4A', browW: 9 };
// Elias: "vestia roupas de pelos e usava cinto de couro" (2 Reis 1:8). Cabelo e barba compridos, manto de pelo cru.
const ELIAS_N = { skin: peleJ('#A86B3C'), hair: '#4A3426', hairType: 'short', beard: true, beardLen: 34, robe: '#8A6A4A', sash: '#4A2E1C', trim: '#6E5236', shoe: '#4A3222', browW: 9 };
// Nabote de Jezreel, dono da vinha: homem do campo, pano na cabeça, túnica verde
const NABOTE_N = { skin: peleJ('#B07A4E'), hair: '#9C958C', hairType: 'cloth', cloth: '#E3D5B8', band: '#7E6A4A', beard: true, beardLen: 14, robe: '#5E7E4A', sash: '#8A6A3A', shoe: '#5A3A22', browCol: '#7A746C' };
// Jeú, comandante do exército (2 Reis 9:5): couraça, capa vermelha, arco
const JEU_N = { skin: peleJ('#B37B50'), hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 12, robe: '#5E6B4C', sleeve: '#4E5A40', trim: '#C9A45A', shoe: '#4A3222', browW: 10 };
// Jorão, filho de Jezabel, rei (2 Reis 9:21): moço, coroa, túnica azul
const JORAO_N = { skin: peleJ('#C98E5E'), hair: '#1F1A1C', hairType: 'short', beard: true, beardLen: 6, robe: '#2F5E8A', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' };
const SERVO_N = (i) => ({ skin: peleJ(['#C68B59', '#B97A4A', '#D6A27A'][i % 3]), hair: '#2A1D16', hairType: 'short', beard: false, robe: ['#C9B48A', '#B8A680', '#D2C09A'][i % 3], sash: '#8E2F45', trim: '#8E2F45', shoe: '#5A3A22' });
const POVO_N = (i) => ({ skin: peleJ(['#C98E5E', '#B97A4A', '#D6A27A', '#A86B3C'][i % 4]), hair: ['#2A1D16', '#3A2A20', '#191919'][i % 3], hairType: i % 2 ? 'cloth' : 'short', cloth: ['#C9BBAE', '#8A7356'][i % 2], band: '#5E4A36', beard: i % 3 !== 1, beardLen: 10, robe: ['#7A6A4A', '#8A6A5A', '#6E7A5A', '#A88A6A', '#7E6A52'][i % 5], sash: '#5A3A22', shoe: '#4A3222' });
// profetas de Baal: túnica escura com faixa vermelha, cabeça raspada
const BAAL_N = (i) => ({ skin: peleJ(['#B97A4A', '#C68B59', '#A86B3C'][i % 3]), hair: '#2A1D16', hairType: null, beard: i % 2 === 0, beardLen: 8, robe: ['#3A2A4E', '#4A2A3E', '#33304E'][i % 3], sash: '#B23A3A', trim: '#B23A3A', shoe: '#3A2A22' });

// cabelo comprido caindo pelas costas (por trás do corpo)
const cabeloJ = (cor, vento = 0) => ({ CH }) => `<path d="M ${f1(CH[0] - 56)} ${f1(CH[1] - 84)} C ${f1(CH[0] - 92 - vento * 30)} ${f1(CH[1] - 10)} ${f1(CH[0] - 82 - vento * 60)} ${f1(CH[1] + 70)} ${f1(CH[0] - 52 - vento * 80)} ${f1(CH[1] + 118)} L ${f1(CH[0] + 22)} ${f1(CH[1] + 84)} L ${f1(CH[0] + 30)} ${f1(CH[1] - 70)} Z" fill="${cor}" ${stk(6)}/><path d="M ${f1(CH[0] - 40)} ${f1(CH[1] - 30)} Q ${f1(CH[0] - 58 - vento * 40)} ${f1(CH[1] + 40)} ${f1(CH[0] - 36 - vento * 60)} ${f1(CH[1] + 96)}" fill="none" stroke="${shade(cor, 1.9)}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
// coroa pequena de rainha, com véu curto atrás, e o brinco
const coroaJ = () => `<path d="M -44 -56 L -50 -92 L -28 -76 L -10 -100 L 8 -78 L 28 -98 L 40 -74 L 54 -88 L 50 -54 Q 2 -72 -44 -56 Z" fill="url(#jzGold)" ${stk(5)}/><circle cx="-10" cy="-74" r="5" fill="#BB515E"/><circle cx="28" cy="-72" r="5" fill="#2383E2"/>`;
const brincoJ = (giro) => `<circle cx="${f1(-46 + giro * 14)}" cy="30" r="8" fill="url(#jzGold)" ${stk(3.5)}/>`;
// os olhos pintados (2 Reis 9:30): sombra escura em cima do olho e o risco para fora. k = 0 sem pintura, 1 pintada
const pinturaJ = (giro, k = 1) => { if (k <= 0.01) return ''; const cx = giro * 27; return [-1, 1].map((lado) => { const perto = lado < 0, q = perto ? 1 - giro * 0.12 : 1 - giro * 0.62, ex = cx + lado * 22 * (perto ? 1 - giro * 0.1 : 1 - giro * 0.55); return `<path d="M ${f1(ex - 11 * q)} -1 Q ${f1(ex)} -24 ${f1(ex + 11 * q)} -3" fill="#3E4E9A" opacity="${r3(0.75 * k)}"/><path d="M ${f1(ex + lado * 9 * q)} 2 l ${f1(lado * 11 * q)} -7" fill="none" stroke="#17151A" stroke-width="4" stroke-linecap="round" opacity="${r3(k)}"/>`; }).join(''); };
function jezabelC(o = {}) {
  const giro = (o.rosto && o.rosto.giro) ?? 0.55;
  return ator({ id: 'jz', tipo: 'longa', alt: 0.98, larg: 0.9, ...o, c: { ...JEZ_N, rubor: true, ...(o.c || {}) },
    rosto: { sobr: [0.35, 0], ...(o.rosto || {}) },
    extra: { costas: cabeloJ(JEZ_N.hair, o.vento || 0), cabeca: (o.semCoroa ? '' : coroaJ()) + brincoJ(giro) + pinturaJ(giro, o.pintura ?? 0.6), ...(o.extra || {}) } });
}
function acabeC(o = {}) {
  return ator({ id: 'ac', tipo: 'longa', alt: 1.04, larg: 1.12, ...o, c: { ...ACABE_N, rubor: false, ...(o.c || {}) },
    extra: { costas: o.semCapa ? null : capaC('#7A2E4A', 0), cabeca: o.semCoroa ? '' : `<g transform="rotate(${f1(o.coroaRot || 0)})">${coroaC()}</g>`, ...(o.extra || {}) } });
}
// cabelo solto do profeta, por cima da cabeça (centro (0,0), raio 60)
const jubaE = () => `<path d="M -66 30 C -84 -20 -76 -78 -34 -90 C -20 -104 14 -104 26 -92 C 56 -92 70 -60 62 -28 C 50 -50 20 -58 -6 -54 C -34 -50 -50 -30 -52 2 C -52 30 -58 44 -66 30 Z" fill="${ELIAS_N.hair}" ${stk(6)}/><path d="M -40 -70 Q -10 -88 30 -76" fill="none" stroke="${shade(ELIAS_N.hair, 1.5)}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`;
// manto de pelo por cima dos ombros
const mantoE = (vento = 0) => ({ CH, HIP }) => `<path d="M ${f1(CH[0] + 30)} ${f1(CH[1] + 10)} L ${f1(CH[0] - 48)} ${f1(CH[1] + 12)} C ${f1(CH[0] - 86 - vento * 50)} ${f1(CH[1] + 110)} ${f1(HIP[0] - 90 - vento * 90)} ${f1(HIP[1] + 40)} ${f1(HIP[0] - 78 - vento * 120)} ${f1(HIP[1] + 110)} l 16 -18 l 14 20 l 16 -20 l 14 20 l 16 -20 l 14 20 L ${f1(HIP[0] + 24)} ${f1(HIP[1] + 96)} Z" fill="#6E5236" ${stk(6)}/>`;
function eliasC(o = {}) {
  return ator({ id: 'el', tipo: 'longa', alt: 1.0, ...o, c: { ...ELIAS_N, rubor: false, ...(o.c || {}) }, extra: { costas: mantoE(o.vento || 0), cabeca: jubaE(), ...(o.extra || {}) } });
}
const naboteC = (o = {}) => ator({ id: 'nb', tipo: 'longa', alt: 0.96, ...o, c: { ...NABOTE_N, rubor: false, ...(o.c || {}) } });
// arco na mão (sem flecha) e a flecha solta
const arcoC = (puxa = 0) => (x, y) => `<path d="M ${f1(x - 10)} ${f1(y - 150)} Q ${f1(x + 70)} ${f1(y)} ${f1(x - 10)} ${f1(y + 150)}" fill="none" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><path d="M ${f1(x - 10)} ${f1(y - 150)} Q ${f1(x + 70)} ${f1(y)} ${f1(x - 10)} ${f1(y + 150)}" fill="none" stroke="#7A5634" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(x - 10)} ${f1(y - 150)} L ${f1(x - 10 - puxa * 90)} ${f1(y)} L ${f1(x - 10)} ${f1(y + 150)}" fill="none" stroke="#E9E1D0" stroke-width="3"/>`;
function jeuC(o = {}) {
  return ator({ id: 'ju', tipo: 'guerreiro', alt: 1.06, larg: 1.1, pernaCor: '#5E6B4C', braceira: true, ...o, c: { ...JEU_N, rubor: false, ...(o.c || {}) }, extra: { costas: capaC('#9A2E2A', o.vento || 0), cabeca: o.semElmo ? '' : capIsrC('#5A3A22'), ...(o.extra || {}) } });
}
const joraoC = (o = {}) => ator({ id: 'jr', tipo: 'longa', alt: 1.0, ...o, c: { ...JORAO_N, rubor: false, ...(o.c || {}) }, extra: { costas: capaC('#6E2A3E', 0), cabeca: coroaC(), ...(o.extra || {}) } });
const servoC = (i, o = {}) => ator({ id: 'sv' + i, tipo: 'longa', alt: [0.98, 0.94, 1.0][i % 3], larg: 0.96, ...o, c: { ...SERVO_N(i), rubor: false, ...(o.c || {}) } });
const povoJ = (i, o = {}) => ator({ id: 'pv' + i, tipo: 'longa', alt: [0.98, 0.92, 1.02, 0.95][i % 4], ...o, c: { ...POVO_N(i), rubor: false, ...(o.c || {}) } });
const baalC = (i, o = {}) => ator({ id: 'bl' + i, tipo: 'longa', alt: [1.0, 0.96, 1.03][i % 3], ...o, c: { ...BAAL_N(i), rubor: false, ...(o.c || {}) } });
// soldado de Jeú e o mensageiro (o mesmo soldado de Israel do cine.js)
const soldadoJ = (i, o = {}) => soldadoIsrC({ ...o, c: { skin: peleJ(ISR(i).skin), ...(o.c || {}) } }, i);

// ---------------------------------------------------------------------- objetos
function tochaJ(x, y, t, i = 0) {
  const fl = 1 + 0.12 * Math.sin(t * 13 + i * 2) + 0.06 * Math.sin(t * 29 + i);
  return `<circle cx="${x}" cy="${y - 60}" r="${f1(280 * fl)}" fill="url(#jnQuente)" opacity="0.5" style="mix-blend-mode:screen"/><rect x="${x - 12}" y="${y - 30}" width="24" height="120" rx="8" fill="#5A3A22" ${stk(5)}/><path d="M ${x - 30} ${y - 30} L ${x + 30} ${y - 30} L ${x + 20} ${y - 6} L ${x - 20} ${y - 6} Z" fill="#8A6642" ${stk(5)}/>` +
    flame(x, y - 34, 24 * fl, 70 * fl, '#FFB24A') + flame(x, y - 36, 12 * fl, 40 * fl, '#FFF1B0');
}
function tronoJ(x, base, s) {
  return G(x, base, s, `<path d="M -170 0 L -170 -560 Q -170 -640 -90 -660 L 90 -660 Q 170 -640 170 -560 L 170 0 Z" fill="#6E2434" ${stk(8)}/><path d="M -120 -40 L -120 -520 Q -120 -590 -60 -600 L 60 -600 Q 120 -590 120 -520 L 120 -40 Z" fill="#9A2A48" ${stk(5)}/>` +
    `<rect x="-210" y="-290" width="420" height="70" rx="14" fill="url(#jzGold)" ${stk(6)}/><circle cx="0" cy="-640" r="34" fill="url(#jzGold)" ${stk(5)}/>`);
}
// carta enrolada com o selo de cera (1 Reis 21:8), na mão
const cartaC = (selo = true) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(-18)"><rect x="-44" y="-17" width="88" height="34" rx="14" fill="#EFE2C2" ${stk(5)}/><path d="M -30 -17 L -30 17 M 30 -17 L 30 17" stroke="#C9B48A" stroke-width="4"/>${selo ? `<circle cx="0" cy="2" r="13" fill="#B4262E" ${stk(4)}/><circle cx="0" cy="2" r="5" fill="#7E161C"/>` : ''}</g>`;
// parreira: estaca, ramos, folhas e cachos de uva
function parreira(x, base, s = 1, seed = 1) {
  const r = rng(seed * 13 + 5); let g = `<path d="M 0 0 C -8 -60 10 -110 -2 -170" fill="none" stroke="${OL}" stroke-width="19" stroke-linecap="round"/><path d="M 0 0 C -8 -60 10 -110 -2 -170" fill="none" stroke="#7A5634" stroke-width="10" stroke-linecap="round"/><path d="M -96 -150 Q 0 -190 96 -150" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M -96 -150 Q 0 -190 96 -150" fill="none" stroke="#7A5634" stroke-width="6" stroke-linecap="round"/>`;
  for (let i = 0; i < 9; i++) { const fx = -100 + i * 25 + r() * 10, fy = -168 + Math.abs(i - 4) * 5 + r() * 26 - 12; g += `<ellipse cx="${f1(fx)}" cy="${f1(fy)}" rx="${f1(30 + r() * 10)}" ry="${f1(24 + r() * 8)}" fill="${['#5E8E3E', '#6E9E4A', '#4E7E34'][i % 3]}" ${stk(4.5)}/>`; }
  for (let i = 0; i < 3; i++) { const ux = -64 + i * 62 + r() * 12, uy = -128 + r() * 10; g += `<path d="M ${f1(ux - 15)} ${f1(uy)} L ${f1(ux + 15)} ${f1(uy)} L ${f1(ux)} ${f1(uy + 46)} Z" fill="#5A2E6E" ${stk(4)}/><circle cx="${f1(ux - 6)}" cy="${f1(uy + 10)}" r="5" fill="#8A5AA0"/><circle cx="${f1(ux + 5)}" cy="${f1(uy + 22)}" r="4.5" fill="#8A5AA0"/>`; }
  return G(x, base, s, g);
}
// altar de doze pedras com a lenha em cima (1 Reis 18:31-33); fogo: 0 a 1
function altarC(x, base, s = 1, t = 0, fogo = 0) {
  let g = '';
  [[-120, 0], [-40, 0], [40, 0], [120, 0], [-80, -62], [0, -62], [80, -62]].forEach(([px, py], i) => { g += `<rect x="${px - 44}" y="${py - 62}" width="88" height="66" rx="16" fill="${['#B8A88E', '#A89A82', '#C4B49A'][i % 3]}" ${stk(6)}/>`; });
  g += `<path d="M -110 -132 L 110 -150 M -110 -150 L 110 -132 M -90 -160 L 96 -164" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M -110 -132 L 110 -150 M -110 -150 L 110 -132 M -90 -160 L 96 -164" stroke="#8A6440" stroke-width="12" stroke-linecap="round"/>`;
  if (fogo > 0.01) { const fl = 1 + 0.1 * Math.sin(t * 14) + 0.06 * Math.sin(t * 31); g += `<circle cx="0" cy="-300" r="${f1(700 * fogo * fl)}" fill="url(#jnQuente)" opacity="${r3(0.8 * fogo)}" style="mix-blend-mode:screen"/>` + flame(-60, -150, 70 * fogo * fl, 330 * fogo * fl, '#FF8A2A') + flame(60, -150, 64 * fogo * fl, 300 * fogo, '#FF8A2A') + flame(0, -150, 96 * fogo * fl, 520 * fogo * fl, '#FFB24A') + flame(0, -152, 46 * fogo * fl, 300 * fogo * fl, '#FFF1B0'); }
  return G(x, base, s, g);
}
// o pé de giesta do deserto (1 Reis 19:4): arbusto de galhos finos
function giestaC(x, base, s = 1) {
  const r = rng(77); let g = '';
  for (let i = 0; i < 16; i++) { const a = -90 + (i - 7.5) * 11 + r() * 6, L = 220 + r() * 120, ex = Math.cos(radC(a)) * L, ey = Math.sin(radC(a)) * L; g += `<path d="M 0 0 Q ${f1(ex * 0.4 + (r() - 0.5) * 60)} ${f1(ey * 0.6)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="${['#6E7A4A', '#7E8A52', '#5E6A3E'][i % 3]}" stroke-width="${f1(9 - r() * 3)}" stroke-linecap="round"/>`; if (i % 2) g += `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="9" fill="#EDE6C8"/>`; }
  return G(x, base, s, `<ellipse cx="0" cy="6" rx="300" ry="30" fill="url(#dcSombra)"/>` + g);
}

// ---------------------------------------------------------------------- cenários (camadas, como no cine.js)
// salão do palácio de Samaria: parede vinho com losangos, colunas, tochas; o.jan: x de uma janela com o dia lá fora; o.trono: x
function palacioJ(t, o = {}) {
  const parede = memo('jnPal', () => { let s = `<rect x="-3000" y="-2600" width="8000" height="3490" fill="url(#jnParede)"/>`; for (let r = 0; r < 9; r++) for (let c = 0; c < 30; c++) { const x = c * 150 - (r % 2) * 75 - 1400, y = 60 + r * 96; s += `<path d="M ${x} ${y - 20} l 20 20 l -20 20 l -20 -20 Z" fill="#6A323E" opacity="0.8"/>`; } return s + `<rect x="-3000" y="-2600" width="8000" height="2560" fill="#2A121A"/><rect x="-3000" y="-44" width="8000" height="26" fill="url(#jzGold)" ${stk(4.5)}/><rect x="-3000" y="820" width="8000" height="68" fill="#2E151C" ${stk(5)}/>`; });
  const col = (x) => `<rect x="${x - 60}" y="-18" width="120" height="906" fill="#8A4A4A" ${stk(7)}/><rect x="${x + 14}" y="-15" width="43" height="900" fill="#000" opacity="0.22"/><rect x="${x - 78}" y="840" width="156" height="48" rx="8" fill="#5A2E30" ${stk(6)}/><rect x="${x - 78}" y="-18" width="156" height="44" rx="8" fill="url(#jzGold)" ${stk(6)}/>`;
  let s = parede;
  if (o.jan != null) { const jx = o.jan, d = `M ${jx - 130} 720 L ${jx - 130} 360 A 130 130 0 0 1 ${jx + 130} 360 L ${jx + 130} 720 Z`; s += `<path d="${d}" fill="url(#jnJanela)" ${stk(9)}/><path d="M ${jx - 130} 720 L ${jx + 130} 720" stroke="#E6D2B0" stroke-width="22"/><path d="M ${jx - 150} 730 L ${jx + 150} 730" ${stk(7)}/>`; }
  s += (o.cols || [330, 1590]).map(col).join('');
  (o.tochas || [640, 1280]).forEach((x, i) => { s += tochaJ(x, 430, t, i); });
  if (o.trono != null) s += tronoJ(o.trono, 900, 0.78);
  if (o.cama != null) s += camaJ(o.cama, 900, 1);
  const piso = memo('jnPiso', () => { let p = `<rect x="-3000" y="886" width="8000" height="1700" fill="url(#jzPiso)"/><path d="M -3000 886 L 5000 886" ${stk(6)}/>`; for (let i = -14; i <= 26; i++) p += `<line x1="${960 + (i - 6) * 150}" y1="886" x2="${960 + (i - 6) * 520}" y2="1700" stroke="#1A0D12" stroke-width="4" opacity="0.5"/>`; return p; });
  return [camada(0.94, s), camada(1, piso)];
}
// a cama do rei, encostada na parede (1 Reis 21:4)
function camaJ(x, base, s = 1) {
  return G(x, base, s, `<rect x="-330" y="-150" width="660" height="110" rx="20" fill="#5A3A22" ${stk(7)}/><rect x="-350" y="-330" width="60" height="330" rx="14" fill="#6B4A33" ${stk(7)}/><rect x="300" y="-210" width="50" height="210" rx="12" fill="#6B4A33" ${stk(7)}/><rect x="-300" y="-190" width="600" height="64" rx="26" fill="#E9E1D0" ${stk(6)}/><ellipse cx="-220" cy="-206" rx="76" ry="34" fill="#F4EEE0" ${stk(6)}/>`);
}
// a vinha de Nabote em Jezreel, ao lado do palácio (1 Reis 21:1): o palácio de pedra ao fundo, à esquerda; parreiras em fileiras
function vinhaC(t, o = {}) {
  const desf = o.foco === 'perto', L = ceuC({ ceu: o.ceu, sol: o.sol || [1500, 240], nuvem: o.ceu === 'dcCeuTarde' ? '#FBE3C2' : null });
  L.push(camada(0.1, memo('jnSerra', () => serras(21, 540, 90, '#A9BCC4') + serras(22, 590, 70, '#B8C4A0')), desf ? 'dcBlur5' : null));
  L.push(camada(0.3, memo('jnMorroV', () => `<path d="M -3000 660 C -1800 590 -900 630 -200 610 C 500 590 1100 560 1700 585 C 2400 610 3200 570 5000 630 L 5000 1400 L -3000 1400 Z" fill="#A8BE7E" ${stk(4)}/>`), desf ? 'dcBlur5' : null));
  L.push(camada(0.6, memo('jnPalFora', () => `<clipPath id="jnClipPal"><path d="M -900 716 L -900 300 L 380 300 L 380 716 Z"/></clipPath><g clip-path="url(#jnClipPal)">` + muro(-900, 300, 380, 716, MURO, 23, 64) + `</g><path d="M -900 716 L -900 300 L 380 300 L 380 716" fill="none" ${stk(6)}/>` + [-860, -700, -540, -380, -220, -60, 100, 260].map((x) => `<rect x="${x}" y="262" width="84" height="44" fill="#DCC6A6" ${stk(5)}/>`).join('') + `<path d="M -60 716 L -60 520 A 70 70 0 0 1 80 520 L 80 716 Z" fill="#33241E" ${stk(6)}/><path d="M 200 470 L 200 410 A 36 36 0 0 1 272 410 L 272 470 Z" fill="#33241E" ${stk(5)}/>` + [[520, 716, 0.6], [760, 716, 0.6], [1000, 716, 0.6], [1240, 716, 0.6], [1480, 716, 0.6], [1720, 716, 0.6], [1960, 716, 0.6], [2200, 716, 0.6], [2440, 716, 0.6], [2680, 716, 0.6]].map(([x, y, s], i) => parreira(x, y, s, i + 20)).join('')), desf ? 'dcBlur2' : null));
  L.push(camada(1, memo('jnChaoV', () => terreno(61, 715, { pedras: 10, tufos: 22 }) + [[-620, 790, 1.0], [-250, 790, 1.0], [120, 790, 1.0], [1560, 790, 1.0], [1930, 790, 1.0], [2300, 790, 1.0], [2670, 790, 1.0]].map(([x, y, s], i) => parreira(x, y, s, i + 3)).join(''))));
  return L;
}
const parreirasFrente = (seed = 2) => camada(1.5, memo('jnPF' + seed, () => [[-260, 1230, 1.9], [2180, 1250, 2.0]].map(([x, y, s], i) => parreira(x, y, s, seed + i)).join('')), 'dcBlur5');
// Jezreel por fora: o muro do palácio com a janela no alto (2 Reis 9:30-33) e o portão; o.jan: quem aparece na janela (svg em coordenadas do mundo)
const JAN_X = 1240, JAN_Y = 250;
function jezreelC(t, o = {}) {
  const L = ceuC({ ceu: o.ceu || 'dcCeuTarde', sol: o.sol || [420, 300], nuvem: '#FBE3C2', nuvem2: '#FFF0D8' });
  L.push(camada(0.1, memo('jnSerraJ', () => serras(41, 560, 100, '#B99AA6') + serras(42, 610, 70, '#CFA892'))));
  const d = `M ${JAN_X - 120} ${JAN_Y + 190} L ${JAN_X - 120} ${JAN_Y - 30} A 120 120 0 0 1 ${JAN_X + 120} ${JAN_Y - 30} L ${JAN_X + 120} ${JAN_Y + 190} Z`;
  const fundo = memo('jnMuroJ', () => `<clipPath id="jnClipJ"><rect x="300" y="-700" width="1900" height="1420"/></clipPath><g clip-path="url(#jnClipJ)">` + muro(300, -700, 2200, 720, MURO, 31, 80) + `</g><rect x="300" y="-700" width="1900" height="1420" fill="none" ${stk(7)}/><rect x="300" y="-700" width="1900" height="1420" fill="url(#dcLuzCorpo)" opacity="0.45"/>` +
    `<path d="M 560 720 L 560 380 A 150 150 0 0 1 860 380 L 860 720 Z" fill="#33241E" ${stk(8)}/><path d="M 710 232 L 710 720" stroke="#1F1512" stroke-width="6"/>`);
  L.push(camada(0.92, fundo + `<path d="${d}" fill="#2A1A22" ${stk(9)}/>` + (o.jan ? `<clipPath id="jnClipJan"><path d="${d}"/></clipPath><g clip-path="url(#jnClipJan)">${o.jan}</g>` : '') + `<rect x="${JAN_X - 146}" y="${JAN_Y + 184}" width="292" height="30" rx="8" fill="#DCC6A6" ${stk(7)}/>`));
  L.push(camada(1, memo('jnChaoJ', () => terreno(63, 715, { pedras: 20, tufos: 8 }))));
  return L;
}
// o alto do monte Carmelo (1 Reis 18:19-20): o mar ao fundo, rocha, poucas árvores
function carmeloC(t, o = {}) {
  const desf = o.foco === 'perto', L = ceuC({ ceu: o.ceu, sol: o.sol || [1500, 230], nuvem: o.ceu === 'dcCeuTarde' ? '#FBE3C2' : null });
  L.push(camada(0.06, `<rect x="-3000" y="560" width="8000" height="200" fill="url(#jnMar)"/><path d="M -3000 560 L 5000 560" stroke="#DCEBF2" stroke-width="4" opacity="0.7"/>`));
  L.push(camada(0.25, memo('jnCarm1', () => `<path d="M -3000 700 C -2200 640 -1500 600 -900 640 C -300 680 200 690 700 650 C 1300 600 2000 590 2700 640 C 3400 690 4200 660 5000 690 L 5000 1400 L -3000 1400 Z" fill="#9CB07A" ${stk(4)}/>`), desf ? 'dcBlur5' : null));
  L.push(camada(0.6, memo('jnCarm2', () => `<path d="M -3000 730 C -2000 690 -1200 720 -400 700 C 400 680 1200 716 2000 696 C 2800 680 3800 720 5000 700 L 5000 1400 L -3000 1400 Z" fill="url(#jnRocha)" ${stk(4)}/>` + [[-700, 716, 0.6], [2500, 700, 0.66]].map(([x, y, s]) => olive(x, y, s, '#6E8E4A', '#547238', OL)).join('')), desf ? 'dcBlur2' : null));
  L.push(camada(1, memo('jnChaoC', () => terreno(65, 715, { pedras: 46, tufos: 26 }))));
  return L;
}
// o deserto, um dia de caminhada depois de Berseba (1 Reis 19:3-4)
function desertoJ(t, o = {}) {
  const L = ceuC({ ceu: o.ceu || 'dcCeuTarde', sol: o.sol || [1220, 400], nuvem: '#FBE3C2', nuvem2: '#FFF0D8' });
  L.push(camada(0.1, memo('jnDS', () => serras(41, 560, 120, '#B99AA6') + serras(42, 610, 80, '#CFA892'))));
  L.push(camada(0.35, memo('jnD1', () => `<path d="M -3000 670 C -2000 580 -1200 660 -400 610 C 300 570 900 660 1700 610 C 2500 560 3300 650 5000 610 L 5000 1500 L -3000 1500 Z" fill="#E2BD8A" ${stk(4)}/><rect x="-3000" y="600" width="8000" height="140" fill="url(#dcNevoa)" opacity="0.45"/>`)));
  L.push(camada(0.65, memo('jnD2', () => `<path d="M -3000 720 C -1900 650 -900 730 0 680 C 800 640 1500 720 2300 670 C 3100 630 4000 700 5000 680 L 5000 1500 L -3000 1500 Z" fill="#D6AC74" ${stk(4)}/>`)));
  L.push(camada(1, memo('jnDC', () => terreno(91, 715, { pedras: 12, tufos: 6 }))));
  return L;
}

// ---------------------------------------------------------------------- plano (o Pl do cine.js, com o acabamento daqui)
function PlJ(a, b, o, ref) {
  P(a, b, (t) => {
    const p = prog(t, a, b), u = t - a;
    const L = o.set(t, p, u);
    if (o.meio) L.push(camada(o.meioK || 0.85, o.meio(t, p, u), o.meioF === undefined ? 'dcBlur2' : o.meioF));
    L.push(atores(o.at ? o.at(t, p, u) : ''));
    if (o.pp) L.push(typeof o.pp === 'number' ? primeiroPlano(o.pp) : o.pp);
    const c = typeof o.cam === 'function' ? o.cam(t, p, u) : mixPose(o.cam[0], o.cam[1], (o.ez || E.inOut)(p));
    const svg = filmar(L, c[0], c[1], c[2], c[3] || [0, 0]);
    const fo = typeof o.fim === 'function' ? o.fim(t, p, u) : o.fim || DIA;
    return acabarJ(svg + (o.por ? o.por(t, p, u) : ''), fo);
  }, ref || null);
}
const SENTA_J = { quadril: [-14, 96], tronco: -3, peN: [64, 0, 0], peT: [92, 0, 0], brN: { ang: [26, 78] }, brT: { ang: [30, 82] } };
