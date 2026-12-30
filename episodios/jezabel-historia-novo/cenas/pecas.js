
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
// o ator do cine.js; sentado ou ajoelhado de túnica comprida, a perna dobrada aparece coberta pela túnica
const atorJ = (o0) => { const o = { ...o0, c: { luzPele: true, ...o0.c } }; return ator(o.tipo === 'longa' && o.pose && o.pose.quadril && o.pose.quadril[1] > 40 && !o.pernaCor ? { ...o, pernaCor: shade(o.c.robe, 0.92) } : o); };
// Jezabel: rainha, filha do rei dos sidônios (1 Reis 16:31). Vestido vinho com ouro, cabelo preto comprido, coroa, brincos.
const JEZ_N = { skin: peleJ('#D9A277'), hair: '#2A1A22', hairType: 'rainha', cabeca: (c, f) => cabecaF(c, f), beard: false, robe: '#9A2A48', sash: '#E4B750', trim: '#E4B750', shoe: '#6B2434', browCol: '#17151A', iris: '#3A2A1E' };
// Acabe, rei de Israel: túnica roxa, capa, coroa
const ACABE_N = { skin: peleJ('#C68B59'), hair: '#2F2622', hairType: 'short', beard: true, beardLen: 16, robe: '#4F3F8A', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A4A', browW: 9 };
// Elias: "vestia roupas de pelos e usava cinto de couro" (2 Reis 1:8). Cabelo e barba compridos, manto de pelo cru.
const ELIAS_N = { skin: peleJ('#A86B3C'), hair: '#4A3426', hairType: 'longo', cabeca: (c, f) => { const h = cabecaC(c, f); return { tras: jubaTras() + h.tras, frente: h.frente }; }, semOrelha: true, beard: true, beardLen: 34, robe: '#8A6A4A', sash: '#4A2E1C', trim: '#6E5236', shoe: '#4A3222', browW: 9 };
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

// cabelo comprido e ondulado da rainha, solto pelas costas até a cintura (por trás do corpo)
const cabeloJ = (cor, vento = 0) => ({ CH }) => { const x = CH[0], y = CH[1], v = vento, fio = (a, b) => `M ${f1(x - a)} ${f1(y - 20)} C ${f1(x - a - 26 - v * 30)} ${f1(y + 40)} ${f1(x - a + 8 - v * 60)} ${f1(y + 80)} ${f1(x - b - v * 80)} ${f1(y + 136)}`; return `<path d="M ${f1(x - 46)} ${f1(y - 80)} C ${f1(x - 104 - v * 20)} ${f1(y - 20)} ${f1(x - 66 - v * 40)} ${f1(y + 26)} ${f1(x - 90 - v * 60)} ${f1(y + 74)} C ${f1(x - 104 - v * 80)} ${f1(y + 112)} ${f1(x - 78 - v * 90)} ${f1(y + 140)} ${f1(x - 84 - v * 100)} ${f1(y + 176)} C ${f1(x - 56 - v * 80)} ${f1(y + 186)} ${f1(x - 16 - v * 50)} ${f1(y + 170)} ${f1(x + 4 - v * 20)} ${f1(y + 128)} L ${f1(x + 30)} ${f1(y - 60)} Z" fill="${cor}" ${stk(6)}/><path d="${fio(52, 66)} ${fio(32, 40)}" fill="none" stroke="${shade(cor, 1.75)}" stroke-width="4.5" stroke-linecap="round" opacity="0.7"/>`; };
// tiara da rainha
const coroaJ = () => `<path d="M -40 -72 Q -22 -88 -14 -92 Q -4 -96 2 -118 Q 8 -96 18 -94 Q 34 -88 50 -70 Q 48 -60 46 -56 Q 4 -84 -38 -58 Z" fill="url(#jzGold)" ${stk(5)}/><circle cx="2" cy="-91" r="6.5" fill="#C2314E" ${stk(3)}/><circle cx="-21" cy="-76" r="4" fill="#FFF4CC"/><circle cx="29" cy="-78" r="4" fill="#FFF4CC"/>`;
// a cabeça da rainha (centro (0,0), olhando para +x): rosto fino, cabelo repartido e ondulado, cílios, lábios.
// c.pintura 0..1 = os olhos pintados (2 Reis 9:30): sombra na pálpebra e cílio mais grosso, tudo preso ao olho
function cabecaF(c, f = {}) {
  const giro = Math.min(0.84, clamp(f.giro ?? 0.55)), cx = giro * 25, px = cx * 0.9 + 3, k = c.pintura ?? 0.5, hi = shade(c.hair, 1.75);
  const tras = `<path d="M -62 -30 C -72 -92 -16 -106 12 -96 C 58 -98 76 -56 67 -18 C 78 14 58 32 68 62 C 48 70 24 50 0 44 L -24 92 C -58 112 -96 92 -86 48 C -104 14 -66 -2 -62 -30 Z" fill="${c.hair}" ${stk(6)}/>`;
  let g = `<path d="M -52 -10 C -54 -68 57 -68 56 -10 C 56 28 34 60 8 63 C -22 62 -51 30 -52 -10 Z" fill="${c.skin}" ${stk(5.5)}/><ellipse cx="2" cy="-2" rx="51" ry="56" fill="url(#dcLuzCab)"/>`;
  const lado2 = (l) => { const perto = l < 0; return { q: perto ? 1 - giro * 0.1 : 1 - giro * 0.5, ex: cx + l * 22 * (perto ? 1 - giro * 0.08 : 1 - giro * 0.42) }; };
  for (const l of [-1, 1]) { const { q, ex } = lado2(l); g += `<ellipse cx="${f1(ex + l * 5 * q)}" cy="23" rx="${f1(11 * q)}" ry="7" fill="#E4687A" opacity="0.3"/>`; }
  const lk = f.olhar || [0, 0], pisc = f.piscar || 0, ar = f.arreg || 0, sb = f.sobr || [0, 0];
  for (const l of [-1, 1]) {
    const { q, ex } = lado2(l), ey = -5, X = (d) => f1(ex + l * d * q), topo = ey - 12.5 - ar * 3 + (pisc > 0.5 ? 9 : 0), lw = 3.6 + k * 1.6;
    if (k > 0.02) g += `<path d="M ${X(-11)} ${f1(topo + 5)} Q ${X(-2)} ${f1(topo - 15)} ${X(17)} ${f1(topo - 3)} Q ${X(6)} ${f1(topo + 3)} ${X(-11)} ${f1(topo + 5)} Z" fill="#5E3350" opacity="${r3(0.62 * k)}"/>`;
    if (pisc <= 0.85) { const ix = ex + lk[0] * 4 * q, iy = ey + lk[1] * 3.5, ry = (11.8 + ar * 2) * (1 - pisc * 0.85); g += `<ellipse cx="${f1(ix)}" cy="${f1(iy)}" rx="${f1(8.6 * q)}" ry="${f1(ry)}" fill="#1F1614"/><circle cx="${f1(ix + 2.7 * q)}" cy="${f1(iy - ry * 0.36)}" r="${f1(3.1 * q)}" fill="#fff"/><circle cx="${f1(ix - 2.3 * q)}" cy="${f1(iy + ry * 0.36)}" r="${f1(1.5 * q)}" fill="#fff" opacity="0.7"/>`; }
    // cílio: um traço só, por cima do olho, que afina e sobe no canto de fora
    g += `<path d="M ${X(-10.5)} ${f1(topo + 6)} Q ${X(-3)} ${f1(topo - lw)} ${X(9)} ${f1(topo + 1)} Q ${X(13)} ${f1(topo + 2)} ${X(18)} ${f1(topo - 4.5)} Q ${X(15)} ${f1(topo + 6.5)} ${X(8.5)} ${f1(topo + lw + 2.5)} Q ${X(-2)} ${f1(topo + 1.5)} ${X(-10.5)} ${f1(topo + 6)} Z" fill="#17101A"/>`;
    // sobrancelha fina e arqueada
    const by = -33 - sb[1] * 8 - ar * 5, inc = sb[0] * 6;
    g += `<path d="M ${X(-11)} ${f1(by + 3 + inc)} Q ${X(3)} ${f1(by - 7)} ${X(16)} ${f1(by + 3 - inc * 0.5)}" fill="none" stroke="${c.browCol || c.hair}" stroke-width="4.6" stroke-linecap="round"/>`;
  }
  // lábios
  const mx = cx + giro * 5, my = 36, ab = f.abre || 0, mw = 12.5 * (1 - giro * 0.25), tipo = f.boca || 'reta', cv = tipo === 'sorri' ? 5 : tipo === 'triste' ? -5 : (f.curva || 0) * 5, LAB = '#B8283E';
  const cima = (w, y) => `M ${f1(mx - w)} ${f1(y - cv * 0.5)} Q ${f1(mx - w * 0.45)} ${f1(y - 7)} ${f1(mx)} ${f1(y - 4)} Q ${f1(mx + w * 0.45)} ${f1(y - 7)} ${f1(mx + w)} ${f1(y - cv * 0.5)}`;
  if (ab > 0.06) { const w = mw * (0.9 + ab * 0.2), h = 7 + ab * 15, y = my - 3; g += `<path d="${cima(w, y)} C ${f1(mx + w)} ${f1(y + h * 0.9)} ${f1(mx + w * 0.4)} ${f1(y + h + 3)} ${f1(mx)} ${f1(y + h + 3)} C ${f1(mx - w * 0.4)} ${f1(y + h + 3)} ${f1(mx - w)} ${f1(y + h * 0.9)} ${f1(mx - w)} ${f1(y - cv * 0.5)} Z" fill="${LAB}" stroke="#5E1420" stroke-width="3" stroke-linejoin="round"/><path d="M ${f1(mx - w * 0.74)} ${f1(y + 1)} Q ${f1(mx)} ${f1(y - 1.5)} ${f1(mx + w * 0.74)} ${f1(y + 1)} Q ${f1(mx + w * 0.6)} ${f1(y + h - 2)} ${f1(mx)} ${f1(y + h - 2)} Q ${f1(mx - w * 0.6)} ${f1(y + h - 2)} ${f1(mx - w * 0.74)} ${f1(y + 1)} Z" fill="#3A1418"/>` + (ab > 0.28 ? `<path d="M ${f1(mx - w * 0.66)} ${f1(y + 1.4)} Q ${f1(mx)} ${f1(y - 0.8)} ${f1(mx + w * 0.66)} ${f1(y + 1.4)} L ${f1(mx + w * 0.56)} ${f1(y + 5)} Q ${f1(mx)} ${f1(y + 6)} ${f1(mx - w * 0.56)} ${f1(y + 5)} Z" fill="#FDFBF5"/>` : ''); }
  else g += `<path d="${cima(mw, my)} Q ${f1(mx)} ${f1(my + 13 + cv * 0.4)} ${f1(mx - mw)} ${f1(my - cv * 0.5)} Z" fill="${LAB}" stroke="#5E1420" stroke-width="2.6" stroke-linejoin="round"/><path d="M ${f1(mx - mw * 0.9)} ${f1(my - cv * 0.5)} Q ${f1(mx)} ${f1(my + 2 + cv)} ${f1(mx + mw * 0.9)} ${f1(my - cv * 0.5)}" fill="none" stroke="#5E1420" stroke-width="2.8" stroke-linecap="round"/>`;
  // cabelo da frente: repartido, uma mecha de cada lado do rosto (a de perto cobre a orelha e cai no ombro)
  g += `<path d="M ${f1(px)} -60 C ${f1(px + 18)} -54 46 -44 51 -8 C 53 12 46 30 58 52 C 78 36 64 8 69 -20 C 74 -62 44 -98 ${f1(px)} -95 Z" fill="${c.hair}" ${stk(5.5)}/>`;
  g += `<path d="M ${f1(px)} -60 C ${f1(px - 24)} -52 -30 -42 -36 -6 C -40 18 -26 38 -40 66 C -46 84 -60 96 -76 92 C -98 80 -80 56 -84 38 C -96 12 -68 -4 -64 -32 C -66 -80 -22 -102 ${f1(px)} -95 Z" fill="${c.hair}" ${stk(5.5)}/>`;
  g += `<path d="M ${f1(px - 8)} -80 C -26 -76 -48 -56 -52 -22 C -54 4 -74 18 -66 42 C -60 58 -68 70 -72 78 M ${f1(px - 14)} -68 C -28 -60 -42 -40 -46 -10 M ${f1(px + 14)} -80 C 46 -72 58 -50 60 -18" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`;
  // brinco pendurado, por cima da mecha
  g += `<path d="M -42 28 L -42 38" stroke="${OL}" stroke-width="5"/><path d="M -42 34 Q -54 50 -42 58 Q -30 50 -42 34 Z" fill="url(#jzGold)" ${stk(3.5)}/>`;
  return { tras, frente: g };
}
function jezabelC(o = {}) {
  return atorJ({ id: 'jz', tipo: 'longa', fem: true, alt: 0.98, larg: 0.9, ...o, c: { ...JEZ_N, pintura: o.pintura ?? 0.5, ...(o.c || {}) },
    rosto: { sobr: [0.35, 0], ...(o.rosto || {}) },
    extra: { costas: cabeloJ(JEZ_N.hair, o.vento || 0), cabeca: o.semCoroa ? '' : coroaJ(), ...(o.extra || {}) } });
}
function acabeC(o = {}) {
  return atorJ({ id: 'ac', tipo: 'longa', alt: 1.04, larg: 1.12, ...o, c: { ...ACABE_N, rubor: false, ...(o.c || {}) },
    extra: { costas: o.semCapa ? null : capaC('#7A2E4A', 0), cabeca: o.semCoroa ? '' : `<g transform="rotate(${f1(o.coroaRot || 0)})">${coroaC()}</g>`, ...(o.extra || {}) } });
}
// Elias: cabelo comprido e solto, repartido, caindo atrás da orelha até o ombro (nada de volume por cima da franja)
const jubaE = () => { const h = ELIAS_N.hair, hi = shade(h, 1.5); return `<path d="M 16 -58 C -8 -56 -34 -44 -38 -14 C -42 6 -40 26 -48 48 C -52 66 -66 78 -80 70 C -88 54 -76 40 -80 20 C -84 0 -68 -14 -66 -34 C -62 -76 -22 -92 16 -84 Z" fill="${h}" ${stk(5.5)}/><path d="M 16 -58 C 32 -56 48 -46 53 -22 C 62 -26 64 -34 62 -42 C 58 -68 40 -86 16 -84 Z" fill="${h}" ${stk(5.5)}/><path d="M 2 -72 C -28 -68 -50 -48 -54 -18 C -56 6 -68 22 -64 48 M -6 -62 C -26 -54 -42 -38 -46 -8" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`; };
const jubaTras = () => `<path d="M -60 -30 C -66 -84 40 -96 60 -40 C 70 -10 62 20 54 40 L -30 60 C -70 60 -70 0 -60 -30 Z" fill="${shade(ELIAS_N.hair, 0.8)}" ${stk(6)}/>`;
// manto de pelo por cima dos ombros
const mantoE = (vento = 0) => ({ CH, HIP }) => `<path d="M ${f1(CH[0] + 30)} ${f1(CH[1] + 10)} L ${f1(CH[0] - 48)} ${f1(CH[1] + 12)} C ${f1(CH[0] - 86 - vento * 50)} ${f1(CH[1] + 110)} ${f1(HIP[0] - 90 - vento * 90)} ${f1(HIP[1] + 40)} ${f1(HIP[0] - 78 - vento * 120)} ${f1(HIP[1] + 110)} l 16 -18 l 14 20 l 16 -20 l 14 20 l 16 -20 l 14 20 L ${f1(HIP[0] + 24)} ${f1(HIP[1] + 96)} Z" fill="#6E5236" ${stk(6)}/>`;
function eliasC(o = {}) {
  return atorJ({ id: 'el', tipo: 'longa', alt: 1.0, ...o, c: { ...ELIAS_N, rubor: false, ...(o.c || {}) }, extra: { costas: mantoE(o.vento || 0), cabeca: jubaE(), ...(o.extra || {}) } });
}
const naboteC = (o = {}) => atorJ({ id: 'nb', tipo: 'longa', alt: 0.96, ...o, c: { ...NABOTE_N, rubor: false, ...(o.c || {}) } });
// arco na mão (sem flecha) e a flecha solta
const arcoC = (puxa = 0) => (x, y) => `<path d="M ${f1(x - 10)} ${f1(y - 150)} Q ${f1(x + 70)} ${f1(y)} ${f1(x - 10)} ${f1(y + 150)}" fill="none" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><path d="M ${f1(x - 10)} ${f1(y - 150)} Q ${f1(x + 70)} ${f1(y)} ${f1(x - 10)} ${f1(y + 150)}" fill="none" stroke="#7A5634" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(x - 10)} ${f1(y - 150)} L ${f1(x - 10 - puxa * 90)} ${f1(y)} L ${f1(x - 10)} ${f1(y + 150)}" fill="none" stroke="#E9E1D0" stroke-width="3"/>`;
function jeuC(o = {}) {
  return atorJ({ id: 'ju', tipo: 'guerreiro', alt: 1.06, larg: 1.1, pernaCor: '#5E6B4C', braceira: true, ...o, c: { ...JEU_N, rubor: false, ...(o.c || {}) }, extra: { costas: capaC('#9A2E2A', o.vento || 0), cabeca: o.semElmo ? '' : capIsrC('#5A3A22'), ...(o.extra || {}) } });
}
const joraoC = (o = {}) => atorJ({ id: 'jr', tipo: 'longa', alt: 1.0, ...o, c: { ...JORAO_N, rubor: false, ...(o.c || {}) }, extra: { costas: capaC('#6E2A3E', 0), cabeca: coroaC(), ...(o.extra || {}) } });
const servoC = (i, o = {}) => atorJ({ id: 'sv' + i, tipo: 'longa', alt: [0.98, 0.94, 1.0][i % 3], larg: 0.96, ...o, c: { ...SERVO_N(i), rubor: false, ...(o.c || {}) } });
const povoJ = (i, o = {}) => atorJ({ id: 'pv' + i, tipo: 'longa', alt: [0.98, 0.92, 1.02, 0.95][i % 4], ...o, c: { ...POVO_N(i), rubor: false, ...(o.c || {}) } });
const baalC = (i, o = {}) => atorJ({ id: 'bl' + i, tipo: 'longa', alt: [1.0, 0.96, 1.03][i % 3], ...o, c: { ...BAAL_N(i), rubor: false, ...(o.c || {}) } });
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
  if (fogo > 0.01) { const fl = 1 + 0.1 * Math.sin(t * 14) + 0.06 * Math.sin(t * 31); g += `<circle cx="0" cy="-300" r="${f1(560 * fogo * fl)}" fill="url(#jnQuente)" opacity="${r3(0.45 * fogo)}" style="mix-blend-mode:screen"/>` + flame(-60, -150, 70 * fogo * fl, 330 * fogo * fl, '#FF8A2A') + flame(60, -150, 64 * fogo * fl, 300 * fogo, '#FF8A2A') + flame(0, -150, 96 * fogo * fl, 520 * fogo * fl, '#FFB24A') + flame(0, -152, 46 * fogo * fl, 300 * fogo * fl, '#FFF1B0'); }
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
  L.push(camada(0.86, memo('jnFileira', () => { let s = `<path d="M -3000 742 L 5000 742 L 5000 800 L -3000 800 Z" fill="url(#dcPasto)" opacity="0.75"/>`; for (let i = 0; i < 24; i++) s += parreira(-1500 + i * 190, 778 + (i % 2) * 8, 0.82, i + 40); return s; }), desf ? 'dcBlur5' : 'dcBlur2'));
  L.push(camada(1, memo('jnChaoV', () => terreno(61, 775, { pedras: 10, tufos: 40 }).replace(/<rect[^>]*dcChaoTopo[^>]*>/, '') + [[-620, 790, 1.0], [-250, 790, 1.0], [120, 790, 1.0], [1560, 790, 1.0], [1930, 790, 1.0], [2300, 790, 1.0], [2670, 790, 1.0]].map(([x, y, s], i) => parreira(x, y, s, i + 3)).join(''))));
  return L;
}
const parreirasFrente = (seed = 2) => camada(1.5, memo('jnPF' + seed, () => [[-260, 1230, 1.9], [2180, 1250, 2.0]].map(([x, y, s], i) => parreira(x, y, s, seed + i)).join('')), 'dcBlur5');
// Jezreel por fora: o muro do palácio com a janela no alto (2 Reis 9:30-33) e o portão; o.jan: quem aparece na janela (svg em coordenadas do mundo)
const JAN_X = 1240, JAN_Y = 10;
function jezreelC(t, o = {}) {
  const L = ceuC({ ceu: o.ceu || 'dcCeuTarde', sol: o.sol || [420, 300], nuvem: '#FBE3C2', nuvem2: '#FFF0D8' });
  L.push(camada(0.1, memo('jnSerraJ', () => serras(41, 560, 100, '#B99AA6') + serras(42, 610, 70, '#CFA892'))));
  const d = `M ${JAN_X - 120} ${JAN_Y + 190} L ${JAN_X - 120} ${JAN_Y - 30} A 120 120 0 0 1 ${JAN_X + 120} ${JAN_Y - 30} L ${JAN_X + 120} ${JAN_Y + 190} Z`;
  const fundo = memo('jnMuroJ', () => `<clipPath id="jnClipJ"><rect x="300" y="-700" width="1900" height="1420"/></clipPath><g clip-path="url(#jnClipJ)">` + muro(300, -700, 2200, 720, MURO, 31, 80) + `</g><rect x="300" y="-700" width="1900" height="1420" fill="none" ${stk(7)}/><rect x="300" y="-700" width="1900" height="1420" fill="url(#dcLuzCorpo)" opacity="0.45"/>` +
    `<path d="M 560 720 L 560 380 A 150 150 0 0 1 860 380 L 860 720 Z" fill="#33241E" ${stk(8)}/><path d="M 710 232 L 710 720" stroke="#1F1512" stroke-width="6"/>`);
  L.push(camada(0.92, fundo + `<path d="${d}" fill="#2A1A22" ${stk(9)}/>` + (o.jan ? `<clipPath id="jnClipJan"><path d="${d}"/></clipPath><g clip-path="url(#jnClipJan)">${o.jan}</g>` : '') + `<rect x="${JAN_X - 146}" y="${JAN_Y + 184}" width="292" height="30" rx="8" fill="#DCC6A6" ${stk(7)}/>`));
  L.push(camada(1, memo('jnChaoJ', () => terreno(63, 715, { pedras: 20, tufos: 8 }).replace(/<rect[^>]*dcChaoTopo[^>]*>/, '') + `<path d="M -3000 715 L 5000 715" stroke="${OL}" stroke-width="5"/>`)));
  return L;
}
// o alto do monte Carmelo (1 Reis 18:19-20): o mar ao fundo, rocha, poucas árvores
function carmeloC(t, o = {}) {
  const desf = o.foco === 'perto', tarde = o.ceu === 'dcCeuTarde', L = ceuC({ ceu: o.ceu, sol: o.sol || [1500, 230], nuvem: tarde ? '#FBE3C2' : null });
  L.push(camada(0.06, `<rect x="-3000" y="540" width="8000" height="300" fill="url(#jnMar)"/><path d="M -3000 540 L 5000 540" stroke="#DCEBF2" stroke-width="4" opacity="0.7"/>`));
  // lá embaixo: a costa e os morros que descem para o mar
  L.push(camada(0.16, memo('jnCarm0', () => `<path d="M -3000 700 C -2000 600 -1200 640 -500 600 C 0 574 300 600 620 640 C 760 660 700 700 900 716 C 1200 730 1500 690 1900 660 C 2600 610 3600 640 5000 600 L 5000 1400 L -3000 1400 Z" fill="#8FAE86" ${stk(3.5)}/>` + serras(23, 650, 40, '#7E9E72')), desf ? 'dcBlur5' : null));
  // os penhascos do alto do monte, dos dois lados
  L.push(camada(0.55, memo('jnCarm1', () => { const r = rng(4), pen = (x, lado) => { let d = `M ${x - lado * 1500} 1200 L ${x - lado * 1500} 250 `; const pts = [[-900, 230], [-760, 300], [-600, 276], [-470, 390], [-330, 400], [-240, 520], [-110, 540], [-20, 650], [80, 720]]; pts.forEach(([a, y]) => { d += `L ${x + lado * a} ${y} `; }); let g = `<path d="${d} L ${x + lado * 140} 1200 Z" fill="url(#jnRocha)" ${stk(6)}/>`; [[-820, 330, 190], [-640, 420, 150], [-520, 560, 170], [-330, 560, 110], [-240, 660, 120]].forEach(([a, y, h]) => { g += `<path d="M ${x + lado * a} ${y} l ${lado * 34} ${h * 0.5} l ${-lado * 12} ${h * 0.5}" fill="none" stroke="#6E604A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`; }); return g; }; return pen(330, 1) + pen(1640, -1) + [[-170, 412, 0.55], [60, 560, 0.5], [2150, 400, 0.6], [1900, 556, 0.46]].map(([x, y, s]) => olive(x, y, s, '#6E8E4A', '#547238', OL)).join(''); }), desf ? 'dcBlur5' : null));
  L.push(camada(1, memo('jnChaoC', () => terreno(65, 715, { pedras: 60, tufos: 26 }))));
  return L;
}
// o deserto, um dia de caminhada depois de Berseba (1 Reis 19:3-4)
function desertoJ(t, o = {}) {
  const L = ceuC({ ceu: o.ceu || 'dcCeuTarde', sol: o.sol || [1220, 400], nuvem: '#FBE3C2', nuvem2: '#FFF0D8', semSol: o.estrelas });
  if (o.estrelas) L.splice(1, 1, camada(0.04, `<rect x="-3000" y="-2000" width="8000" height="3400" fill="#10183A" opacity="0.45"/>` + stars(t, 90, 7, 560, 1) + `<circle cx="1500" cy="190" r="62" fill="#FFFFFF"/><circle cx="1500" cy="190" r="190" fill="url(#dcSol)" opacity="0.5"/>`));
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
    let svg = filmar(L, c[0], c[1], c[2], c[3] || [0, 0]);
    // noite: o quadro inteiro em azul e, onde a luz de o.luz [x, y, raio] alcança, as cores de verdade
    if (o.noite) { const l = o.luz && o.luz(t, p, u), q = l && naTela(c, l[0], l[1]), fl = 1 + Math.sin(t * 14) * 0.03 + Math.sin(t * 6.3) * 0.03; svg = `<g filter="url(#jnNoite)">${svg}</g>` + (l ? `<radialGradient id="jnLuzG"><stop offset="0" stop-color="#fff"/><stop offset="0.35" stop-color="#fff" stop-opacity="0.8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="jnLuzM" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(l[2] * c[2] * fl)}" fill="url(#jnLuzG)"/></mask><g mask="url(#jnLuzM)">${svg}</g>` : ''); }
    const fo = typeof o.fim === 'function' ? o.fim(t, p, u) : o.fim || DIA;
    return acabarJ(svg + (o.por ? o.por(t, p, u, c) : ''), fo);
  }, ref || null);
}
const SENTA_J = { quadril: [-14, 96], tronco: -3, peN: [64, 0, 0], peT: [92, 0, 0], brN: { ang: [26, 78] }, brT: { ang: [30, 82] } };

// ---------------------------------------------------------------------- poses e câmera de todo dia
const AJOELHA = { quadril: [0, 104], tronco: 6, peN: [-96, 0, 62], peT: [44, 0, 0], brN: { ang: [20, 60] }, brT: { ang: [26, 66] } };
const FALA_J = (k = 0, g = 0) => ({ ...POSE.pe, tronco: 3, brN: { ang: [lerp(8, 46, k), lerp(18, 104 + g, k)] } });
const anda = (u, x0, dir = 1, s = 1, vel = 0.9) => { const ph = u * vel; return { x: x0 + dir * ph * porCiclo(62, s, 0.58), pose: passo(ph), dir, s }; };
const corre = (u, x0, dir = 1, s = 1, vel = 1.5) => { const ph = u * vel; return { x: x0 + dir * ph * porCiclo(118, s, 0.36) * 0.8, pose: passo(ph, { corre: true }), dir, s }; };
// câmera no rosto (CR) ou em outro ponto do ator (CP), com zoom de z0 a z1
const CR = (id, dx, dy, z0, z1, ez) => (t, p) => { const c = noRosto(id, dx, dy); return [c[0], c[1], lerp(z0, z1, (ez || E.inOut)(p))]; };
const CP = (id, parte, dx, dy, z0, z1, ez) => (t, p) => { const c = ULT[id][parte]; return [c[0] + dx, c[1] + dy, lerp(z0, z1, (ez || E.inOut)(p))]; };
// ponto do mundo (camada 1) na tela, para a câmera c
const naTela = (c, x, y) => [960 + (x - c[0]) * c[2], 540 + (y - c[1]) * c[2]];
const luzTela = (c, x, y, r, op = 0.7) => { const q = naTela(c, x, y), f = 1 + Math.sin(AGORA * 14) * 0.05 + Math.sin(AGORA * 6.3) * 0.05; return `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(r * c[2] * f)}" fill="url(#jnQuente)" opacity="${op}" style="mix-blend-mode:screen"/>`; };
const LUA_J = { tom: '#5A78D8', tomOp: 0.12, vig: 1.15 };

// ---------------------------------------------------------------------- mais objetos
// tocha segurada pelo cabo
const tochaMao = (t) => (x, y) => { const fl = 1 + 0.12 * Math.sin(t * 13) + 0.06 * Math.sin(t * 29); return `<line x1="${f1(x)}" y1="${f1(y + 46)}" x2="${f1(x)}" y2="${f1(y - 74)}" stroke="${OL}" stroke-width="19" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y + 46)}" x2="${f1(x)}" y2="${f1(y - 74)}" stroke="#7A5634" stroke-width="9" stroke-linecap="round"/><path d="M ${f1(x - 17)} ${f1(y - 96)} L ${f1(x + 17)} ${f1(y - 96)} L ${f1(x + 12)} ${f1(y - 66)} L ${f1(x - 12)} ${f1(y - 66)} Z" fill="#8A6642" ${stk(4.5)}/>` + flame(x, y - 92, 24 * fl, 84 * fl, '#FF9A3A') + flame(x, y - 94, 14 * fl, 52 * fl, '#FFD27A'); };
// pano dobrado nos braços
const panoC = (x, y) => `<path d="M ${f1(x - 46)} ${f1(y - 14)} Q ${f1(x)} ${f1(y - 40)} ${f1(x + 46)} ${f1(y - 14)} L ${f1(x + 40)} ${f1(y + 26)} Q ${f1(x)} ${f1(y + 40)} ${f1(x - 40)} ${f1(y + 26)} Z" fill="#E9E1D0" ${stk(5)}/><path d="M ${f1(x - 36)} ${f1(y + 6)} Q ${f1(x)} ${f1(y - 8)} ${f1(x + 38)} ${f1(y + 6)}" fill="none" stroke="#C9BBA0" stroke-width="4"/>`;
const cestoJ = (x, y) => `<path d="M ${f1(x - 58)} ${f1(y - 20)} Q ${f1(x)} ${f1(y - 118)} ${f1(x + 58)} ${f1(y - 20)}" fill="none" stroke="${OL}" stroke-width="13"/><path d="M ${f1(x - 58)} ${f1(y - 20)} Q ${f1(x)} ${f1(y - 118)} ${f1(x + 58)} ${f1(y - 20)}" fill="none" stroke="#A47A50" stroke-width="5"/>` + [[-30, -26], [4, -34], [34, -26]].map(([a, b]) => `<ellipse cx="${f1(x + a)}" cy="${f1(y + b)}" rx="26" ry="17" fill="#D79A54" ${stk(4)}/>`).join('') + `<path d="M ${f1(x - 64)} ${f1(y - 22)} L ${f1(x + 64)} ${f1(y - 22)} L ${f1(x + 48)} ${f1(y + 44)} Q ${f1(x)} ${f1(y + 54)} ${f1(x - 48)} ${f1(y + 44)} Z" fill="#B98A54" ${stk(5)}/><path d="M ${f1(x - 56)} ${f1(y + 2)} L ${f1(x + 56)} ${f1(y + 2)} M ${f1(x - 50)} ${f1(y + 24)} L ${f1(x + 50)} ${f1(y + 24)}" stroke="#8A6236" stroke-width="4"/>`;
const jarroJ = (x, y, s = 1, rot = 0) => G(x, y, s, `<path d="M -20 -78 L 20 -78 L 16 -58 C 46 -44 52 -6 36 20 C 26 34 -26 34 -36 20 C -52 -6 -46 -44 -16 -58 Z" fill="#B9774A" ${stk(5)}/><path d="M 14 -52 C 40 -38 46 -6 32 18 C 26 26 16 28 8 29 C 24 4 26 -26 14 -52 Z" fill="#8E5632"/><path d="M 20 -70 Q 54 -62 40 -28" fill="none" ${stk(8)}/>`, rot);
const tacaJ = (x, y) => `<path d="M ${f1(x - 20)} ${f1(y - 44)} L ${f1(x + 20)} ${f1(y - 44)} Q ${f1(x + 18)} ${f1(y - 10)} ${f1(x)} ${f1(y - 8)} Q ${f1(x - 18)} ${f1(y - 10)} ${f1(x - 20)} ${f1(y - 44)} Z" fill="url(#jzGold)" ${stk(4.5)}/><path d="M ${f1(x)} ${f1(y - 8)} L ${f1(x)} ${f1(y + 12)} M ${f1(x - 14)} ${f1(y + 14)} L ${f1(x + 14)} ${f1(y + 14)}" ${stk(7)}/>`;
// mesa comprida de banquete, coberta por um pano, com pão, taças e uvas
function mesaJ(x0, x1, y, seed = 1) {
  const r = rng(seed); let g = `<path d="M ${x0} ${y} L ${x1} ${y} L ${x1 + 10} ${y + 190} L ${x0 - 10} ${y + 190} Z" fill="#7E2A3E" ${stk(6)}/>`;
  for (let x = x0 + 60; x < x1; x += 110) g += `<path d="M ${x} ${y + 26} L ${x + 6} ${y + 184}" stroke="#5E1C2E" stroke-width="5"/>`;
  g += `<rect x="${x0 - 14}" y="${y - 12}" width="${x1 - x0 + 28}" height="34" rx="10" fill="#E9E1D0" ${stk(6)}/>`;
  for (let x = x0 + 60, i = 0; x < x1 - 30; x += 105, i++) g += i % 3 === 0 ? tacaJ(x, y - 24) : i % 3 === 1 ? `<ellipse cx="${x}" cy="${y - 24}" rx="44" ry="13" fill="#C9A45A" ${stk(4)}/><ellipse cx="${x - 12}" cy="${y - 40}" rx="25" ry="17" fill="#D79A54" ${stk(4)}/><ellipse cx="${x + 16}" cy="${y - 38}" rx="23" ry="15" fill="#C98842" ${stk(4)}/>` : `<ellipse cx="${x}" cy="${y - 22}" rx="42" ry="12" fill="#C9A45A" ${stk(4)}/>` + [[-18, -34], [0, -36], [18, -34], [-9, -48], [9, -48]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="11" fill="#6A3A80" ${stk(3.5)}/>`).join('');
  return g;
}
// frasco de óleo (2 Reis 9:1) virando na mão; k = 0 em pé, 1 derramando
const frascoC = (k = 0) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(k * 128)})"><path d="M -11 -58 L 11 -58 L 9 -36 C 30 -26 32 14 18 26 L -18 26 C -32 14 -30 -26 -9 -36 Z" fill="#B9774A" ${stk(5)}/><rect x="-14" y="-66" width="28" height="12" rx="5" fill="#8E5632" ${stk(4)}/></g>`;
// a coluna sagrada de Baal (2 Reis 3:2): pedra alta, sem rosto, com o disco e os chifres gravados
function colunaBaalC(x, base, s, luz = 0) {
  const P1 = '#9A8876', Pd = '#6E6052', cor = luz > 0.05 ? '#FF9A4A' : Pd, d = 'M -112 -150 L -92 -880 Q 0 -1000 92 -880 L 112 -150 Z';
  return G(x, base, s, `<rect x="-210" y="-80" width="420" height="80" fill="${Pd}" ${stk(7)}/><rect x="-165" y="-150" width="330" height="74" fill="${P1}" ${stk(7)}/><path d="${d}" fill="${P1}" ${stk(8)}/><path d="M 30 -150 L 40 -900 Q 70 -880 92 -880 L 112 -150 Z" fill="#000" opacity="0.2"/>` + [-330, -360, -600, -630].map((y) => `<path d="M -98 ${y} L 98 ${y}" stroke="${Pd}" stroke-width="6"/>`).join('') +
    (luz > 0.02 ? `<circle cx="0" cy="-790" r="${f1(190 + 90 * luz)}" fill="url(#jnQuente)" opacity="${r3(luz)}"/>` : '') + `<path d="M -66 -800 C -120 -830 -120 -900 -84 -930 C -96 -880 -80 -848 -40 -826 Z M 66 -800 C 120 -830 120 -900 84 -930 C 96 -880 80 -848 40 -826 Z" fill="#B9A896" stroke="${cor}" stroke-width="6"/><circle cx="0" cy="-790" r="52" fill="#B9A896" stroke="${cor}" stroke-width="7"/><circle cx="0" cy="-790" r="30" fill="none" stroke="${cor}" stroke-width="5"/>`);
}
const braseiroJ = (x, y, t, s = 1) => G(x, y, s, `<circle cx="0" cy="-190" r="300" fill="url(#jnQuente)" opacity="0.6" style="mix-blend-mode:screen"/><rect x="-10" y="-70" width="20" height="70" fill="#8A5A22" ${stk(5)}/><path d="M -70 -130 L 70 -130 L 34 -64 L -34 -64 Z" fill="url(#jzBronze)" ${stk(6)}/>`) + flame(x - 18 * s, y - 128 * s, 30 * s, (100 + 14 * Math.sin(t * 12)) * s, '#FF8A2A') + flame(x + 18 * s, y - 128 * s, 28 * s, (86 + 14 * Math.sin(t * 15 + 1)) * s, '#FF8A2A') + flame(x, y - 128 * s, 26 * s, (74 + 10 * Math.sin(t * 17)) * s, '#FFD27A');
// homem rico qualquer, homem do povo, profetas do Senhor e o anjo (1 Reis 19:5: "um anjo tocou nele"; sem asas nem auréola)
const profC = (i, o = {}) => atorJ({ id: 'pf' + i, tipo: 'longa', alt: [0.97, 1.0, 0.93, 1.02][i % 4], ...o, c: { skin: peleJ(['#B97A4A', '#C68B59', '#A86B3C'][i % 3]), hair: ['#8A8078', '#3A2A20', '#5E4A3A'][i % 3], hairType: i % 2 ? 'cloth' : 'short', cloth: ['#B8A98E', '#D8C9A8'][(i >> 1) % 2], band: '#6E5236', beard: true, beardLen: 14 + (i % 3) * 7, robe: ['#A8906A', '#8E8064', '#B09A7A', '#7E7258'][i % 4], sash: '#5A3A22', shoe: '#4A3222', rubor: false, ...(o.c || {}) } });
const anjoC = (o = {}) => atorJ({ id: 'an', tipo: 'longa', alt: 1.05, ...o, c: { skin: peleJ('#D6A27A'), hair: '#5E3E26', hairType: 'short', beard: false, robe: '#F6F1E2', sash: '#E4B750', trim: '#E4B750', shoe: '#8A6642', rubor: false } });
// administrador do palácio, Obadias (1 Reis 18:3-4)
const obadC = (o = {}) => atorJ({ id: 'ob', tipo: 'longa', alt: 1.0, ...o, c: { skin: peleJ('#B97A4A'), hair: '#2F2622', hairType: 'cloth', cloth: '#4E5E7A', band: '#C9A45A', beard: true, beardLen: 14, robe: '#6E7E9A', sash: '#C9A45A', trim: '#C9A45A', shoe: '#4A3222', rubor: false } });

// ---------------------------------------------------------------------- mais cenários
// caverna por dentro: rocha escura, a boca clara ao fundo e a luz da lamparina
function cavernaC(t, o = {}) {
  const bx = o.boca ?? 1500;
  return [camada(0.3, memo('jnCavF' + bx, () => `<rect x="-3000" y="-2000" width="8000" height="4000" fill="#2E241E"/><path d="M ${bx - 230} 760 C ${bx - 250} 470 ${bx - 120} 330 ${bx} 330 C ${bx + 130} 330 ${bx + 250} 470 ${bx + 230} 760 Z" fill="${o.noite ? '#3E5A8E' : 'url(#dcCeu)'}" ${stk(8)}/>`)),
    camada(0.75, memo('jnCavM' + bx, () => { const r = rng(12); let s = `<path d="M -3000 -2000 L 5000 -2000 L 5000 1400 L ${bx + 330} 1400 C ${bx + 380} 700 ${bx + 250} 250 ${bx} 240 C ${bx - 260} 250 ${bx - 370} 700 ${bx - 330} 1400 L -3000 1400 Z" fill="#4E4034" ${stk(8)}/>`; for (let i = 0; i < 40; i++) { const x = -900 + r() * 3600, y = -200 + r() * 900; if (Math.abs(x - bx) < 420) continue; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(50 + r() * 60)} ${f1(-20 + r() * 40)} ${f1(110 + r() * 80)} ${f1(10 + r() * 30)}" fill="none" stroke="${r() > 0.5 ? '#3E3228' : '#5E4E40'}" stroke-width="9" stroke-linecap="round"/>`; } return s; })),
    camada(1, memo('jnCavC', () => { const r = rng(9); let s = `<rect x="-3000" y="760" width="8000" height="1600" fill="#5E4E3E"/><path d="M -3000 760 L 5000 760" ${stk(6)}/>`; for (let i = 0; i < 40; i++) { const x = -900 + r() * 3700, y = 800 + r() * 400; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 + r() * 30)}" ry="${f1(7 + r() * 12)}" fill="#4A3C30" stroke="${OL}" stroke-width="2.5"/>`; } return s; }))];
}
// uma casa simples por dentro
function casaJ(t, o = {}) {
  return [camada(0.94, memo('jnCasaI', () => muro(-1600, -500, 3600, 890, { base: '#B89A78', line: '#8E7256' }, 51, 92) + `<rect x="-1600" y="-500" width="5200" height="1390" fill="#4A2E1E" opacity="0.32"/><rect x="1420" y="250" width="190" height="230" rx="10" fill="url(#jnJanela)" ${stk(9)}/><path d="M 330 890 L 330 330 L 620 330 L 620 890 Z" fill="#5A3A22" ${stk(8)}/><path d="M 426 334 L 426 888 M 524 334 L 524 888" stroke="#3E2616" stroke-width="6"/>` + `<rect x="1820" y="520" width="330" height="22" fill="#6B4A33" ${stk(6)}/>` + [1870, 1960, 2060].map((x) => jarroJ(x, 490, 0.9)).join(''))),
    camada(1, memo('jnCasaP', () => `<rect x="-3000" y="886" width="8000" height="1600" fill="#9A7C5C"/><path d="M -3000 886 L 5000 886" ${stk(6)}/>` + [[300, 960, 700], [1100, 1010, 900], [1900, 950, 600]].map(([x, y, w]) => `<path d="M ${x} ${y} q ${w / 2} 12 ${w} 0" fill="none" stroke="#7E6246" stroke-width="6"/>`).join('')))];
}
// carro de guerra com o cavalo (peças do boneco-lib) e o condutor do elenco daqui; quem(o) desenha o condutor
function bigaC(o) {
  const ph = o.gallop, t = AGORA, run = ph != null, S = o.s || 1, d = o.flip ? -1 : 1, cb = run ? Math.sin(ph * 2 + 1) * 4 : 0, car = carro({ spin: o.spin || 0, fast: run });
  const rs = 0.7, cond = o.quem ? o.quem({ x: 22, y: -92 + cb, s: rs, sombra: false }) : '';
  let mao = [118, -236]; if (o.quem && ULT[o.id]) { mao = ULT[o.id].maoT.slice(); const U = ULT[o.id], R = {}; for (const k in U) R[k] = [o.x + d * U[k][0] * S, o.y + U[k][1] * S]; ULT[o.id] = R; }
  const hb = run ? Math.sin(ph * 2) * 7 : Math.sin(t * 1.7) * 1.5, bit = [606, -306 + hb + (run ? Math.sin(ph * 2 + 0.6) * 10 : 0)];
  const redea = o.semRedea ? '' : `<path d="M ${f1(mao[0])} ${f1(mao[1])} Q ${f1((mao[0] + bit[0]) / 2)} ${f1((mao[1] + bit[1]) / 2 + (run ? 18 : 40))} ${f1(bit[0])} ${f1(bit[1])}" fill="none" ${stk(5)}/>`;
  const g = `<ellipse cx="20" cy="6" rx="190" ry="24" fill="url(#dcSombra)"/><ellipse cx="350" cy="6" rx="220" ry="24" fill="url(#dcSombra)"/><g transform="translate(0 ${f1(cb)})">${car.tras}</g><line x1="104" y1="-116" x2="372" y2="-200" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="104" y1="-116" x2="372" y2="-200" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>` + G(350, 0, 1, horse({ gallop: ph, t, col: o.col, nod: o.nod, rear: o.rear })) + redea + cond + `<g transform="translate(0 ${f1(cb)})">${car.frente}</g>`;
  return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3(S * d)} ${r3(S)})">${g}</g>`;
}
// cão ao longe, em silhueta
const caoL = (x, y, s, t, i = 0, o = {}) => cao({ x, y, s, t: t + i, walk: o.parado ? null : t * 9 + i, wag: 0.4, col: '#2A2026', rim: '#5A4A56', flip: o.flip, ...o });
// o fogo que cai do céu sobre o altar (1 Reis 18:38): k = 0 a 1 descendo, forte = o tamanho
function fogoCeu(x, y, t, k, forte = 1) {
  if (k <= 0.01) return '';
  const topo = -1500, yb = lerp(topo, y, k), r = rng(5); let s = '';
  // cada faixa tem as duas bordas em curva, ondulando para baixo, como labareda, e afina no alto
  const faixa = (w, cor, op, sd) => {
    const n = 16, pt = (lado) => Array.from({ length: n + 1 }, (_, i) => { const q = i / n, larg = w * (0.42 + 0.58 * q) * (q > 0.93 ? 0.8 : 1), o = Math.sin(i * 1.15 - t * 17 + sd + lado) * w * 0.3 + Math.sin(i * 2.3 - t * 26 + sd * 2 - lado) * w * 0.15; return [x + lado * larg + o + Math.sin(i * 0.5 - t * 7) * w * 0.25, lerp(topo, yb, q)]; });
    const curva = (P) => P.map((p, i) => { if (!i) return ''; const m = [(P[i - 1][0] + p[0]) / 2, (P[i - 1][1] + p[1]) / 2]; return `Q ${f1(P[i - 1][0])} ${f1(P[i - 1][1])} ${f1(m[0])} ${f1(m[1])}`; }).join(' ');
    const A = pt(-1), B = pt(1).reverse();
    return `<path d="M ${f1(A[0][0])} ${f1(A[0][1])} ${curva(A)} Q ${f1(x)} ${f1(yb + w * 0.5)} ${f1(B[0][0])} ${f1(B[0][1])} ${curva(B)} Z" fill="${cor}" opacity="${op}"/>`;
  };
  s += `<g filter="url(#dcBlur22)">` + faixa(170 * forte, '#FF5E14', 0.6, 0) + `</g>` + faixa(112 * forte, '#F26A1B', 1, 2) + faixa(76 * forte, '#FF9A2E', 1, 4) + faixa(44 * forte, '#FFC95A', 1, 5) + faixa(18 * forte, '#FFF6D0', 1, 6);
  if (k > 0.98) for (let i = 0; i < 9; i++) { const a = (i - 4) * 46 * forte, h = (150 + 60 * Math.sin(t * 13 + i * 2.1) + (4 - Math.abs(i - 4)) * 34) * forte; s += flame(x + a, y + 70, 44 * forte, h, i % 2 ? '#F26A1B' : '#FF9A2E') + flame(x + a, y + 70, 22 * forte, h * 0.6, '#FFC95A'); }
  for (let i = 0; i < 22; i++) { const a = r(), q = (t * (0.8 + a) + r()) % 1, sx = x + (r() - 0.5) * 620 * forte * (0.4 + q); s += `<circle cx="${f1(sx)}" cy="${f1(yb + 40 - q * 520)}" r="${f1((1 - q) * 9 + 2)}" fill="${i % 2 ? '#FFD27A' : '#FF8A2A'}" opacity="${r3(1 - q)}"/>`; }
  return `<circle cx="${x}" cy="${f1(yb - 120)}" r="${f1(820 * forte)}" fill="url(#jnQuente)" opacity="${r3(0.5 * k)}" style="mix-blend-mode:screen"/>` + s;
}
// o altar de Baal, de tijolo vermelho, com a lenha em cima
const altarB = (x, base, s = 1) => G(x, base, s, `<path d="M -170 0 L -150 -150 L 150 -150 L 170 0 Z" fill="#9A5A48" ${stk(7)}/><path d="M -164 -50 L 164 -50 M -157 -100 L 157 -100 M -60 0 L -58 -50 M 60 0 L 58 -50 M 0 -50 L 0 -100 M -100 -50 L -96 -100 M 100 -50 L 96 -100 M -50 -100 L -48 -150 M 50 -100 L 48 -150" stroke="#6E3A2E" stroke-width="6"/><rect x="-176" y="-172" width="352" height="30" rx="8" fill="#B26A54" ${stk(6)}/><path d="M -120 -190 L 120 -204 M -116 -206 L 118 -188 M -96 -222 L 96 -222" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M -120 -190 L 120 -204 M -116 -206 L 118 -188 M -96 -222 L 96 -222" stroke="#8A6440" stroke-width="13" stroke-linecap="round"/>`);
// ator deitado de costas ou de lado no chão: cabeça para a esquerda; f desenha o ator
const deitado = (f, o) => f({ ...o, sombra: false, rot: -88, pose: { ...POSE.pe, tronco: 0, cab: 4, peN: [-10, 0, 0], peT: [14, 0, 0], brN: { ang: [10, 40] }, brT: { ang: [4, 16] }, ...(o.pose || {}) } });
// homem prostrado, o rosto perto do chão
const PROSTRA = { quadril: [-20, 112], tronco: 66, cab: 14, peN: [-110, 0, 62], peT: [-60, 0, 62], brN: { ang: [66, 84] }, brT: { ang: [70, 88] } };

// a cabeça vista de costas (quem está virado para a parede): o cabelo cobre o rosto
const nucaJ = (cor) => `<ellipse cx="4" cy="-4" rx="66" ry="70" fill="${cor}" ${stk(6)}/><path d="M -30 -50 Q 6 -68 40 -48 M -40 -20 Q -20 -36 0 -34 M 10 -30 Q 34 -30 48 -14" fill="none" stroke="${shade(cor, 1.5)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
// Acabe na cama (1 Reis 21:4): a cama no chão dos atores, ele deitado e a coberta por cima; virado = de cara para a parede
// o corpo só aparece da gola para cima (recorte); braços e tronco ficam debaixo da coberta, que cobre tudo dali aos pés
const NA_CAMA = (cx, o = {}) => camaJ(cx, 930, 1.08) + `<clipPath id="jnClipCama${cx}"><rect x="${cx - 700}" y="300" width="${700 - 52}" height="640"/></clipPath><g clip-path="url(#jnClipCama${cx})">` + deitado(acabeC, { x: cx + 285, y: 700, s: 0.95, semCapa: true, semCoroa: true, ...o, pose: { brN: { ang: [-4, -2] }, brT: { ang: [2, 4] } }, extra: { ...(o.virado ? { cabeca: nucaJ(ACABE_N.hair) } : {}) } }) + '</g>' +
  `<path d="M ${cx - 60} 800 C ${cx - 84} 720 ${cx - 76} 636 ${cx - 20} 618 C ${cx + 60} 598 ${cx + 130} 640 ${cx + 210} 642 C ${cx + 280} 640 ${cx + 316} 610 ${cx + 346} 640 C ${cx + 366} 680 ${cx + 362} 760 ${cx + 356} 812 Q ${cx + 140} 836 ${cx - 60} 812 Z" fill="#8E3A4E" ${stk(6)}/><path d="M ${cx + 46} 690 Q ${cx + 150} 700 ${cx + 250} 676 M ${cx + 40} 770 Q ${cx + 180} 750 ${cx + 340} 772 M ${cx + 296} 640 Q ${cx + 280} 700 ${cx + 300} 760" fill="none" stroke="#6A2438" stroke-width="5" stroke-linecap="round"/><path d="M ${cx - 62} 812 C ${cx - 96} 730 ${cx - 92} 634 ${cx - 26} 616 Q ${cx + 6} 606 ${cx + 32} 610 C ${cx - 14} 660 ${cx - 12} 740 ${cx + 16} 818 Z" fill="#E4B750" ${stk(5.5)}/>`;
// carta aberta, vista de cima da mesa: linhas de escrita (sem texto legível), a cera e o anel do rei.
// esc 0..1 = quanto já foi escrito; selo 0..1 = o anel desce; feito = a marca já está na cera. Ocupa 1100×700 em volta de (x, y)
function cartaMesa(x, y, s, o = {}) {
  const r = rng(o.seed || 3), n = 7, esc = o.esc ?? 1, selo = o.selo || 0, feito = o.feito || selo > 0.97; let g = '';
  g += `<path d="M -470 -330 Q 0 -350 470 -330 L 480 330 Q 0 350 -480 330 Z" fill="#000" opacity="0.28" transform="translate(16 22)"/><path d="M -470 -330 Q 0 -346 470 -330 L 480 330 Q 0 346 -480 330 Z" fill="#EFE2C2" ${stk(7)}/><rect x="-500" y="-362" width="1000" height="54" rx="26" fill="#D9C497" ${stk(6)}/><rect x="-506" y="306" width="1012" height="54" rx="26" fill="#D9C497" ${stk(6)}/>`;
  let ponta = null;
  for (let i = 0; i < n; i++) {
    const yy = -236 + i * 62, L = i === n - 1 ? 520 : 780 + r() * 40, q = clamp(esc * n - i); let d = '', X = 390;
    const passo = 26; for (let k = 0; k * passo < L * q; k++) { const h = 14 + r() * 16, tp = Math.floor(r() * 4), px = X - k * passo; if (r() < 0.16) continue; d += tp === 0 ? `M ${f1(px)} ${f1(yy - h)} l 0 ${f1(h)} l -14 0 ` : tp === 1 ? `M ${f1(px)} ${f1(yy - h)} l -16 0 l 0 ${f1(h)} ` : tp === 2 ? `M ${f1(px)} ${f1(yy - h)} l -14 ${f1(h)} M ${f1(px - 14)} ${f1(yy - h)} l 6 ${f1(h * 0.5)} ` : `M ${f1(px)} ${f1(yy - h)} l 0 ${f1(h)} M ${f1(px - 12)} ${f1(yy - h * 0.7)} l 0 ${f1(h * 0.7)} `; ponta = [px - 8, yy]; }
    g += `<path d="${d}" fill="none" stroke="${i === n - 1 && o.ultima ? '#8E1C22' : '#3A2A22'}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (selo > 0 || feito) g += `<path d="M -330 226 C -352 180 -300 148 -262 160 C -214 150 -180 190 -196 226 C -190 268 -240 286 -272 272 C -312 282 -346 258 -330 226 Z" fill="#B4262E" ${stk(6)}/>` + (feito ? `<circle cx="-262" cy="216" r="38" fill="#8E1820" ${stk(4)}/><path d="M -282 230 L -286 202 L -272 212 L -262 196 L -252 212 L -238 202 L -242 230 Z" fill="#D8555C"/>` : '');
  // a mão que escreve (ou a que carimba com o anel), entrando de baixo, pela direita
  const maoCom = (mx, my, objeto) => { const mg = o.manga || JEZ_N.robe; return `<path d="M ${mx} ${my} L ${mx + 230} ${my + 420}" stroke="${OL}" stroke-width="118" stroke-linecap="round"/><path d="M ${mx} ${my} L ${mx + 230} ${my + 420}" stroke="${JEZ_N.skin}" stroke-width="102" stroke-linecap="round"/><path d="M ${mx + 104} ${my + 190} L ${mx + 330} ${my + 600}" stroke="${OL}" stroke-width="166"/><path d="M ${mx + 104} ${my + 190} L ${mx + 330} ${my + 600}" stroke="${mg}" stroke-width="148"/><path d="M ${mx + 40} ${my + 226} L ${mx + 170} ${my + 154}" stroke="#E4B750" stroke-width="16"/>` + objeto + `<circle cx="${mx}" cy="${my}" r="66" fill="${JEZ_N.skin}" ${stk(7)}/>`; };
  if (selo > 0 && !o.semMao) { const my = lerp(-120, 196, selo) - (o.sai || 0) * 420; g += maoCom(-236, my + 20 - 60, `<rect x="-292" y="${f1(my - 24)}" width="60" height="50" rx="10" fill="url(#jzGold)" ${stk(6)}/>`); }
  else if (o.escreve && ponta) g += maoCom(ponta[0] + 74, ponta[1] + 20, `<path d="M ${f1(ponta[0])} ${f1(ponta[1])} L ${f1(ponta[0] + 130)} ${f1(ponta[1] - 190)}" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><path d="M ${f1(ponta[0])} ${f1(ponta[1])} L ${f1(ponta[0] + 130)} ${f1(ponta[1] - 190)}" stroke="#A47A50" stroke-width="10" stroke-linecap="round"/>`);
  return G(x, y, s, g);
}
const tampoJ = () => [camada(1, memo('jnTampo', () => { let s = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#6B452C"/>`; const r = rng(8); for (let i = 0; i < 22; i++) { const y = -900 + i * 130; s += `<path d="M -2000 ${y} L 4000 ${y + 14}" stroke="#4A2E1C" stroke-width="7"/>`; for (let k = 0; k < 5; k++) s += `<path d="M ${f1(-900 + r() * 3600)} ${f1(y + 30 + r() * 70)} q 150 ${f1(-8 + r() * 16)} ${f1(260 + r() * 200)} 0" fill="none" stroke="#5A3822" stroke-width="5" opacity="0.8"/>`; } return s; }))];

// ---------------------------------------------------------------------- Jeú, a janela e o fecho
const coroaChaoJ = (x, y, s = 1, rot = 14) => `<ellipse cx="${f1(x)}" cy="${f1(y + 4)}" rx="${f1(84 * s)}" ry="${f1(13 * s)}" fill="url(#dcSombra)"/>` + G(x, y + 48 * s, s, coroaC(), rot);
// atirando com o arco: o braço de trás segura o arco à frente, o da frente puxa a corda; puxa 0..1
const ATIRA = (puxa) => ({ ...POSE.firme, tronco: -3, brT: { to: [138, -330] }, brN: { to: [128 - 10 - puxa * 84, -330], dobra: -1 } });
const arcoFlecha = (puxa, comFlecha = true) => (x, y) => arcoC(puxa)(x, y) + (comFlecha ? `<line x1="${f1(x - 10 - puxa * 90)}" y1="${f1(y)}" x2="${f1(x + 78)}" y2="${f1(y)}" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><line x1="${f1(x - 10 - puxa * 90)}" y1="${f1(y)}" x2="${f1(x + 78)}" y2="${f1(y)}" stroke="#A47A50" stroke-width="4"/><path d="M ${f1(x + 104)} ${f1(y)} l -30 -12 l 0 24 Z" fill="url(#dcFerro)" ${stk(4)}/>` : '');
// quem aparece na janela de Jezreel: lista de atores já desenhados em JAN_X; a janela recorta
const NA_JAN = (t, o = {}) => jezabelC({ x: JAN_X - 6, y: JAN_Y + 420, s: 0.9, sombra: false, dir: -1, pintura: 1, ...o });
// cabelo de quem cai: as mechas voam para trás e para cima, presas na nuca
const cabeloQueda = (cor, t) => ({ CH }) => {
  const x = CH[0] - 6, y = CH[1] - 52, o = (dx, f) => Math.sin(t * 11 - dx * 0.014 + f) * dx * 0.075, p = (dx, dy, f = 0) => `${f1(x - dx)} ${f1(y + dy + o(dx, f))}`;
  const d = `M ${p(0, -66)} C ${p(70, -92)} ${p(130, -40)} ${p(196, -84)} Q ${p(232, -104)} ${p(272, -88)} Q ${p(236, -72)} ${p(222, -50)} Q ${p(262, -46)} ${p(318, -34)} Q ${p(266, -14)} ${p(236, -8)} Q ${p(262, 8)} ${p(286, 34)} Q ${p(226, 34)} ${p(182, 20)} C ${p(124, 4)} ${p(80, 56)} ${p(0, 48)} Z`;
  return `<path d="${d}" fill="${cor}" ${stk(6)}/><path d="M ${p(64, -56)} C ${p(110, -52)} ${p(140, -26)} ${p(206, -58)} M ${p(60, -16)} C ${p(110, -24)} ${p(150, 10)} ${p(226, -28)} M ${p(62, 22)} C ${p(100, 20)} ${p(130, -6)} ${p(180, 6)}" fill="none" stroke="${shade(cor, 1.75)}" stroke-width="4.5" stroke-linecap="round" opacity="0.65"/>`;
};
// Jezabel no ar: (x, y) é o meio do corpo, rot o giro dele; cabelo, vestido e braços ficam para trás
const JEZ_CAI = (t, x, y, rot, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})">` + jezabelC({ x: 0, y: 270 * s, s, sombra: false, vivo: false, pose: { ...POSE.pe, tronco: 6, cab: -14, vento: 2.2, peN: [-64, -34, 40], peT: [-14, -10, 34], brN: { ang: [112 + Math.sin(t * 15) * 10, 138 + Math.sin(t * 15 + 0.6) * 12] }, brT: { ang: [78 + Math.sin(t * 15 + 2) * 10, 104 + Math.sin(t * 15 + 2.4) * 12] } }, rosto: { giro: 0.6, arreg: 1, sobr: [-0.8, 0.9], boca: 'o', abre: 0.75, olhar: [0.6, 0.2] }, extra: { costas: cabeloQueda(JEZ_N.hair, t) } }) + '</g>';
// a parede alta do palácio vista de perto, com a janela no alto; y cresce para baixo sem chão à vista
const PAREDAO = (jan) => { const d = `M ${JAN_X - 120} ${JAN_Y + 190} L ${JAN_X - 120} ${JAN_Y - 30} A 120 120 0 0 1 ${JAN_X + 120} ${JAN_Y - 30} L ${JAN_X + 120} ${JAN_Y + 190} Z`; return [camada(1, memo('jnParedao', () => muro(-400, -800, 3400, 3400, MURO, 31, 80) + `<rect x="-400" y="-800" width="3400" height="3400" fill="url(#dcLuzCorpo)" opacity="0.45"/>`) + `<path d="${d}" fill="#2A1A22" ${stk(9)}/><clipPath id="jnClipJan2"><path d="${d}"/></clipPath><g clip-path="url(#jnClipJan2)">${jan}</g><rect x="${JAN_X - 146}" y="${JAN_Y + 184}" width="292" height="30" rx="8" fill="#DCC6A6" ${stk(7)}/>`)]; };
// a noite de Jezreel com a lua
const JZN = (t, o = {}) => { const L = jezreelC(t, { ceu: 'dcCeu', ...o }); L.splice(1, 1, camada(0.04, `<rect x="-3000" y="-2000" width="8000" height="3400" fill="#10183A" opacity="0.45"/>` + stars(t, 70, 9, 560, 1) + `<circle cx="190" cy="210" r="58" fill="#FFFFFF"/><circle cx="190" cy="210" r="180" fill="url(#dcSol)" opacity="0.5"/>`)); return L; };
