// ====================================================================== pecas.js
// Peças do longo "Davi contra Golias" (16:9, 1920×1080; 1 Samuel 16 e 17), no traço do boneco-lib.js (fig) e do lib.js.
// Carregado antes de planos.js pelo montar.cjs. Peça nova só aqui (o lib.js e o boneco-lib.js não mudam).
// Regras: mãos sem dedos (o boneco já faz), braço sem atravessar nada (quem segura um objeto segura pelo cabo e o objeto
// é desenhado na mão; o que está na frente vem por cima), câmera com zoom em todo plano, nada de auréola nem de
// iconografia de igreja, nada de sangue; a cabeça de Golias nunca aparece (pano fechado, de longe).
//
// Quadro: x de 0 a 1920, y de 0 a 1080. Legenda (Anton) em y ~868 a ~1040: rosto e mão que importam acima de y 840.

// ---------------------------------------------------------------------- tempo e câmera
const PI = Math.PI;
// instante da palavra w na frase i (lê o 5º item do SEGS); 'palavra#2' = a 2ª vez na frase
function wt(i, w, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const [pal, nth] = w.split('#'), n = (x) => x.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase(), alvo = n(pal);
  let vez = Number(nth || 1);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo && --vez === 0) return ts[k] + d;
  console.error(`ERRO: palavra "${w}" não está na frase ${i}`);
  return s[0] + d;
}
const pw = (i, w, d = 0) => wt(i, w, d - 0.04);
const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
const hex2 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
// câmera de um plano: de [x, y, z] a [x, y, z] ao longo de [a, b], com curva
function camPlano(t, a, b, c0, c1, ez = E.inOut) { const p = ez(prog(t, a, b)); return [lerp(c0[0], c1[0], p), lerp(c0[1], c1[1], p), zl(p, c0[2], c1[2])]; }
const PE_LEGENDA = `<defs><linearGradient id="dgPeLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.55" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0.48"/></linearGradient></defs><rect x="0" y="790" width="${W}" height="${H - 790}" fill="url(#dgPeLeg)"/>`;
const REF_CSS = '<style>.wide .ref{color:#F2F0EA;text-shadow:0 0 3px #000,0 2px 10px rgba(0,0,0,0.85)}</style>';
const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');

// ---------------------------------------------------------------------- boneco com peças a mais
// As mesmas transformações do fig (boneco-lib.js), para desenhar peça presa ao corpo, aos pés ou à cabeça.
function figT(o) {
  const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
  const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5), fx = o.flip ? -1 : 1;
  const base = (inner) => `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx)} ${r3(s)})">${inner}</g>`;
  return {
    pe: base,
    corpo: (inner) => base(`<g transform="translate(0 ${f1(bob)})">${inner}</g>`),
    cabeca: (inner) => base(`<g transform="translate(0 ${f1(bob)})"><g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g></g>`),
  };
}
// x: { atras (corpo, antes de tudo), pernas (pés), corpo (por cima da roupa, debaixo dos braços), cabeca (por cima da
// cabeça), frente (corpo, por cima de tudo menos dos braços com front: true) }. o.larg alarga o boneco (Golias).
function boneco(o, x = {}) {
  const L = fig(o), T = figT(o), bk = (a) => a && a.back, fr = (a) => a && a.front;
  const ex = (k, w) => (x[k] ? w(x[k]) : '');
  const g = L.sombra + ex('atras', T.corpo) + L.tras + L.pes + ex('pernas', T.pe) + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + L.corpo + ex('corpo', T.corpo) +
    (!bk(o.armL) && !fr(o.armL) ? L.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? L.bracoR : '') + L.ombros + L.cabeca + ex('cabeca', T.cabeca) + ex('frente', T.corpo) +
    (fr(o.armL) ? L.bracoL : '') + (fr(o.armR) ? L.bracoR : '') + ex('topo', T.corpo);
  return o.larg ? `<g transform="translate(${f1(o.x)} 0) scale(${r3(o.larg)} 1) translate(${f1(-o.x)} 0)">${g}</g>` : g;
}
// ponto do boneco (coordenadas dele) -> ponto do quadro (sem walk nem lean)
const noMundo = (o, px, py) => [o.x + (o.flip ? -1 : 1) * px * (o.s || 1) * (o.larg || 1), o.y + py * (o.s || 1)];
const doMundo = (o, wx, wy) => [((wx - o.x) / ((o.s || 1) * (o.larg || 1))) * (o.flip ? -1 : 1), (wy - o.y) / (o.s || 1)];
// pausa de respiração: um sobe e desce de poucos pixels
const resp = (t, k = 0) => Math.sin(t * 2.1 + k) * 3;

// ---------------------------------------------------------------------- personagens
// Davi: rapaz ruivo, sem barba (1 Samuel 16:12; 17:42), túnica de pastor, bolsa de pastor, cajado e atiradeira (17:40).
const DAVI_C = { skin: '#EDBE91', hair: '#C2562B', hairType: 'short', beard: false, robe: '#D8C49B', sash: '#7A5634', trim: '#9C7A50', shoe: '#6B4A33', browCol: '#9A3F1E' };
// Golias de Gate (17:4-7): capacete, couraça de escamas, caneleiras e dardo de bronze; lança com ponta de ferro.
const GOLIAS = { skin: '#B37B50', hair: '#241812', hairType: null, beard: true, beardLen: 26, robe: '#5A2E26', costume: 'guerreiro', sleeve: '#4A2620', trim: '#C9A45A', shoe: '#3A2A22', browW: 13, browCol: '#1A120D', faceDy: 8 };
// filisteus: o capacete de penas (o dos relevos dos povos do mar), túnica azul ou vermelha e escudo redondo
const FIL = (i) => ({ skin: ['#C68B59', '#B37B50', '#D6A27A'][i % 3], hair: '#2A1D16', hairType: null, beard: i % 3 === 1, beardLen: 4, robe: ['#2F5E7A', '#7A3A2E', '#35607E'][i % 3], costume: 'guerreiro', sleeve: ['#284E66', '#66302A', '#2C516B'][i % 3], trim: '#C9A45A', shoe: '#3A2A22' });
const ESCUDEIRO = { ...FIL(0), beard: false, robe: '#35607E' };
// Israel: gorro de couro, colete de couro, túnicas de cor de terra, lança e escudo pequeno de madeira
const ISR = (i) => ({ skin: ['#C68B59', '#B97A4A', '#D6A27A', '#A86B3C'][i % 4], hair: ['#2A1D16', '#3A2A20', '#191919'][i % 3], hairType: 'short', beard: i % 4 !== 2, beardLen: 6, robe: ['#7A6A4A', '#6E5A44', '#8A7A5A', '#5E6B4C', '#7E6A52'][i % 5], sash: '#5A3A22', trim: '#5A3A22', shoe: '#4A3222' });
const ELIABE = { skin: '#C98E5E', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 10, robe: '#6E5A44', sash: '#4A3222', trim: '#4A3222', shoe: '#4A3222' };
// Saul: o mais alto (9:2; 10:23), de coroa e couraça; Abner, o comandante (17:55), de capa azul
const SAUL = { skin: '#C98E5E', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 18, robe: '#34507A', costume: 'guerreiro', sleeve: '#2C4468', trim: '#E4B750', cloak: '#7A2E4A', crown: true, gems: ['#BB515E', '#2383E2'], shoe: '#3A2A22' };
const ABNER = { skin: '#B97A4A', hair: '#2F2622', hairType: 'short', beard: true, beardLen: 10, robe: '#5E6B4C', costume: 'guerreiro', sleeve: '#4E5A40', cloak: '#3D6690', trim: '#C9A45A', shoe: '#3A2A22' };
// Jessé, idoso; Samuel, o profeta (sem manto claro nem nada de santo: túnica de lã marrom e pano na cabeça)
const JESSE = { skin: '#C68B59', hair: '#E9E5DE', hairType: 'cloth', cloth: '#CDBBA0', band: '#7B6A52', beard: true, beardLen: 34, robe: '#7A5A3E', sash: '#5E4A36', shoe: '#4A3222', browCol: '#B8B1A6' };
const SAMUEL = { skin: '#B97A4A', hair: '#F1EEE8', hairType: 'cloth', cloth: '#8A7356', band: '#5E4A36', beard: true, beardLen: 44, robe: '#6E5A44', costume: 'profeta', shoe: '#4A3222', browCol: '#C9C2B6' };
const IRMAO = (i) => ({ skin: ['#C98E5E', '#B97A4A', '#D6A27A', '#C68B59', '#A86B3C', '#B37B50', '#C98E5E'][i % 7], hair: ['#2A1D16', '#3A2A20', '#5A3A28', '#191919'][i % 4], hairType: 'short', beard: i < 4, beardLen: 8, robe: ['#6E5A44', '#7E8A6A', '#8A6A5A', '#A88A6A', '#5E6B4C', '#7A6A4A', '#8A7A62'][i % 7], sash: '#5A3A22', shoe: '#4A3222' });
const PASTOR2 = { skin: '#A86B3C', hair: '#2F2622', hairType: 'cloth', cloth: '#E2D8CF', band: '#7B7471', beard: true, beardLen: 10, robe: '#8A7A62', sash: '#5E4A36', shoe: '#4A3222' };

// ---------------------------------------------------------------------- o que vai na cabeça (coordenadas da cabeça: centro (0, 0), raio 100)
// capacete de bronze de Golias: domo, aba, guarda do nariz e guardas do rosto (sem pluma)
const elmoGolias = () =>
  `<path d="M -116 -52 C -122 -176 122 -176 116 -52 L 112 26 Q 102 44 84 40 L 70 -40 L -70 -40 L -84 40 Q -102 44 -112 26 Z" fill="url(#jzBronze)" ${stk(6.5)}/>` +
  `<path d="M -120 -60 L 120 -60 L 117 -38 L -117 -38 Z" fill="#8F6226" ${stk(5.5)}/>` + [-90, -45, 0, 45, 90].map((x) => `<circle cx="${x}" cy="-49" r="5" fill="#F2D28A"/>`).join('') +
  `<path d="M -7 -40 L 7 -40 L 6 6 Q 0 14 -6 6 Z" fill="#B8873E" ${stk(4.5)}/>` +
  `<path d="M -22 -168 Q 0 -196 22 -168 L 18 -150 L -18 -150 Z" fill="#B8873E" ${stk(5)}/><path d="M -80 -112 Q -46 -152 6 -158" fill="none" stroke="#F8E2AE" stroke-width="9" stroke-linecap="round" opacity="0.7"/>`;
// capacete de penas dos filisteus: tiara com as penas em leque
function capFil(cor = '#B23A3A') {
  let g = '';
  for (let i = -5; i <= 5; i++) g += `<g transform="rotate(${i * 9} 0 -40)"><path d="M -9 -56 L -11 -176 Q 0 -190 11 -176 L 9 -56 Z" fill="#EFE5CF" ${stk(4)}/></g>`;
  return g + `<path d="M -108 -40 C -100 -74 100 -74 108 -40 L 106 -22 C 60 -44 -60 -44 -106 -22 Z" fill="${cor}" ${stk(5.5)}/>` + [-60, -20, 20, 60].map((x) => `<circle cx="${x}" cy="-44" r="6" fill="#E4B750"/>`).join('');
}
// gorro de couro de Israel
const capIsr = (cor = '#7A5634') => `<path d="M -108 -30 C -114 -140 114 -140 108 -30 Q 0 -58 -108 -30 Z" fill="${cor}" ${stk(6)}/><path d="M -104 -44 Q 0 -72 104 -44" fill="none" stroke="${shade(cor, 0.75)}" stroke-width="9" stroke-linecap="round"/>`;
// capacete de bronze simples (o de Saul que Davi experimenta, 17:38; o de Abner)
const elmoBronze = () => `<path d="M -114 -34 C -120 -168 120 -168 114 -34 Q 0 -60 -114 -34 Z" fill="url(#jzBronze)" ${stk(6.5)}/><path d="M -112 -48 Q 0 -76 112 -48" fill="none" stroke="#8F6226" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="-160" r="11" fill="#E2B467" ${stk(4.5)}/>`;

// ---------------------------------------------------------------------- o que vai no corpo (coordenadas do boneco)
// colete de couro dos soldados de Israel
const colete = (cor = '#8A6440') => `<path d="M -98 -322 L 98 -322 L 106 -184 L -106 -184 Z" fill="${cor}" ${stk(5)}/><path d="M -98 -280 L 98 -280 M -102 -232 L 102 -232" stroke="${shade(cor, 0.72)}" stroke-width="5"/>`;
// caneleiras de bronze de Golias (nos pés; a barra da roupa cobre o alto delas)
const caneleiras = () => [-1, 1].map((sd) => `<rect x="${sd * 42 - 24}" y="-74" width="48" height="58" rx="16" fill="url(#jzBronze)" ${stk(5.5)}/><path d="M ${sd * 42 - 10} -64 L ${sd * 42 - 10} -28" stroke="#F8E2AE" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`).join('');
// dardo de bronze pendurado nas costas (atravessado atrás do corpo; a ponta aparece acima do ombro direito)
const dardoCostas = () => `<line x1="-150" y1="-40" x2="168" y2="-500" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><line x1="-150" y1="-40" x2="168" y2="-500" stroke="#B8873E" stroke-width="11" stroke-linecap="round"/>` +
  `<g transform="translate(168 -500) rotate(34.6)"><path d="M -13 6 L 0 -58 L 13 6 Z" fill="url(#jzBronze)" ${stk(4.5)}/></g>`;
// bainha da espada no quadril esquerdo (Golias; a espada de 17:51)
const bainha = (comEspada = true) => `<g transform="translate(-104 -150) rotate(18)"><rect x="-13" y="0" width="26" height="150" rx="10" fill="#5A3A22" ${stk(5)}/>` + (comEspada ? `<rect x="-26" y="-14" width="52" height="16" rx="6" fill="#8F6226" ${stk(4)}/><rect x="-7" y="-58" width="14" height="46" rx="5" fill="#5A3A22" ${stk(4)}/>` : '') + `</g>`;
// bolsa de pastor (17:40) no quadril direito: o fundo vai no corpo e a borda da frente por cima da mão
const bolsaFundo = () => `<path d="M -84 -320 L 104 -150" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><path d="M -84 -320 L 104 -150" stroke="#7A5634" stroke-width="8" stroke-linecap="round"/>` +
  `<path d="M 66 -156 L 156 -156 Q 168 -92 140 -64 Q 112 -50 84 -64 Q 56 -92 66 -156 Z" fill="#8A6440" ${stk(5.5)}/>`;
const bolsaFrente = () => `<path d="M 62 -142 Q 112 -118 160 -142 Q 166 -100 140 -70 Q 112 -56 84 -70 Q 58 -100 62 -142 Z" fill="#9C7350" ${stk(5.5)}/><circle cx="112" cy="-118" r="7" fill="#E4B750" ${stk(3)}/>`;
// a armadura de Saul em Davi (17:38-39): couraça, a túnica azul de Saul por baixo, espada no quadril
const couracaSaul = () => `<path d="M -104 -330 L 104 -330 L 112 -176 L -112 -176 Z" fill="#9A9CA3" ${stk(5.5)}/>` +
  Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, k) => { const x = -96 + k * 24 + (r % 2) * 12, y = -322 + r * 28; return `<path d="M ${x - 12} ${y} Q ${x} ${y + 22} ${x + 12} ${y}" fill="${(k + r) % 3 ? '#8A8C93' : '#A9ABB2'}" stroke="#5A5C63" stroke-width="3"/>`; }).join('')).join('') +
  `<path d="M -112 -184 L 112 -184 L 112 -160 L -112 -160 Z" fill="#5A3A22" ${stk(4.5)}/>`;

// ---------------------------------------------------------------------- objetos na mão (prop: (x, y, ângulo do antebraço) => svg)
// Todos seguram pelo cabo: a mão fica em (x, y) e o objeto sai dela. propBack: true põe o objeto atrás da luva.
// cajado de pastor, em pé ao lado do corpo: o pé no chão quando a mão está na altura da cintura; o gancho no alto
const cajado = (o = {}) => (x, y) => {
  const ang = o.ang || 0, emb = o.emb ?? 128, cima = o.cima ?? 300;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="M 0 ${emb} L 0 ${-cima} C 0 ${-cima - 70} 70 ${-cima - 70} 66 ${-cima - 16}" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M 0 ${emb} L 0 ${-cima} C 0 ${-cima - 70} 70 ${-cima - 70} 66 ${-cima - 16}" fill="none" stroke="#8A6440" stroke-width="12" stroke-linecap="round"/></g>`;
};
// bordão reto de quem é velho (Jessé)
const bordao = (emb = 128, cima = 150) => (x, y) => `<line x1="${f1(x)}" y1="${f1(y + emb)}" x2="${f1(x)}" y2="${f1(y - cima)}" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y + emb)}" x2="${f1(x)}" y2="${f1(y - cima)}" stroke="#7A5634" stroke-width="10" stroke-linecap="round"/>`;
// lança: ang = inclinação (graus, 0 = em pé, positivo = ponta para a direita); emb e cima: quanto passa da mão para baixo e para cima
const lanca = (o = {}) => (x, y) => {
  const ang = o.ang || 0, emb = o.emb ?? 150, cima = o.cima ?? 380, g1 = o.grossa ? 30 : 20, g2 = o.grossa ? 16 : 9, ponta = o.ponta || '#8E949C', L = o.grossa ? 92 : 64;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><line x1="0" y1="${emb}" x2="0" y2="${-cima}" stroke="${OL}" stroke-width="${g1}" stroke-linecap="round"/><line x1="0" y1="${emb}" x2="0" y2="${-cima}" stroke="#7A5634" stroke-width="${g2}" stroke-linecap="round"/>` +
    `<path d="M ${-g2 * 1.4} ${-cima + 6} L 0 ${-cima - L} L ${g2 * 1.4} ${-cima + 6} Z" fill="${ponta}" ${stk(5)}/><path d="M -3 ${-cima - 10} L -3 ${-cima - L * 0.7}" stroke="#E6E8EC" stroke-width="4" stroke-linecap="round"/></g>`;
};
// escudo redondo no antebraço (centro na mão; cobre a mão)
const escudo = (r = 70, cor = '#8A6440', aro = '#5A3A22') => (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${cor}" ${stk(6)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.74)}" fill="none" stroke="${aro}" stroke-width="7"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.2)}" fill="url(#jzBronze)" ${stk(4)}/>`;
// atiradeira (17:40): duas cordas da mão até o couro com a pedra. ang: direção das cordas (graus; 0 = para baixo).
const atiradeira = (ang = 0, pedra = true, len = 92) => (x, y) => {
  const r = (ang * PI) / 180, ex = x + Math.sin(r) * len, ey = y + Math.cos(r) * len, nx = Math.cos(r) * 9, ny = -Math.sin(r) * 9;
  return `<path d="M ${f1(x)} ${f1(y)} L ${f1(ex - nx)} ${f1(ey - ny)} M ${f1(x)} ${f1(y)} L ${f1(ex + nx)} ${f1(ey + ny)}" stroke="#5A3A22" stroke-width="5" stroke-linecap="round"/>` +
    `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="17" ry="12" transform="rotate(${f1(-ang)} ${f1(ex)} ${f1(ey)})" fill="#8A6440" ${stk(4)}/>` + (pedra ? `<circle cx="${f1(ex)}" cy="${f1(ey - 3)}" r="9" fill="#9A9690" ${stk(3)}/>` : '');
};
// espada pelo cabo: a lâmina sai da mão no ângulo ang (graus; 0 = para cima)
const espada = (ang = 0, comp = 170) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="M -11 -22 L 0 ${-22 - comp} L 11 -22 Z" fill="#D9DCE2" ${stk(5)}/><rect x="-30" y="-26" width="60" height="14" rx="6" fill="#8F6226" ${stk(4)}/><rect x="-7" y="-14" width="14" height="34" rx="5" fill="#5A3A22" ${stk(4)}/></g>`;
// chifre de óleo (16:13): a boca larga para o lado de ang (graus; 0 = boca para cima), a ponta na mão
const chifre = (ang = 0, pinga = 0, t = 0) => (x, y) => {
  let g = `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="M -6 18 C -30 -10 -36 -50 -24 -92 L 26 -92 C 18 -56 22 -24 10 18 Z" fill="#E8DCC0" ${stk(5)}/><ellipse cx="1" cy="-92" rx="25" ry="9" fill="#C9A45A" ${stk(4.5)}/><path d="M -20 -30 L 16 -30 M -18 -60 L 20 -60" stroke="#B8A57E" stroke-width="4"/></g>`;
  if (pinga > 0.01) {
    const r = (ang * PI) / 180, bx = x + Math.sin(r) * 92, by = y - Math.cos(r) * 92;
    for (let i = 0; i < 4; i++) { const p = (t * 1.6 + i / 4) % 1; g += `<ellipse cx="${f1(bx)}" cy="${f1(by + 8 + p * 26)}" rx="6" ry="9" fill="#E8B83E" opacity="${r3(pinga * (1 - p))}" ${stk(2)}/>`; }
  }
  return g;
};
// cesto com a comida para os irmãos (17:17-18), pela alça
const cesto = () => (x, y) => `<path d="M ${f1(x - 34)} ${f1(y + 30)} Q ${f1(x)} ${f1(y - 30)} ${f1(x + 34)} ${f1(y + 30)}" fill="none" stroke="${OL}" stroke-width="13"/><path d="M ${f1(x - 34)} ${f1(y + 30)} Q ${f1(x)} ${f1(y - 30)} ${f1(x + 34)} ${f1(y + 30)}" fill="none" stroke="#B08850" stroke-width="6"/>` +
  `<path d="M ${f1(x - 58)} ${f1(y + 26)} L ${f1(x + 58)} ${f1(y + 26)} L ${f1(x + 44)} ${f1(y + 96)} L ${f1(x - 44)} ${f1(y + 96)} Z" fill="#C8A06A" ${stk(5)}/><circle cx="${f1(x - 26)}" cy="${f1(y + 22)}" r="16" fill="#D9A55A" ${stk(4)}/><circle cx="${f1(x + 8)}" cy="${f1(y + 18)}" r="18" fill="#E2B467" ${stk(4)}/><circle cx="${f1(x + 36)}" cy="${f1(y + 24)}" r="14" fill="#F1E6C8" ${stk(4)}/>` +
  `<path d="M ${f1(x - 50)} ${f1(y + 52)} L ${f1(x + 50)} ${f1(y + 52)} M ${f1(x - 46)} ${f1(y + 74)} L ${f1(x + 46)} ${f1(y + 74)}" stroke="#9C7A50" stroke-width="4"/>`;
// trouxa de pano fechada, pelo nó (17:57: o que Davi carrega; nada aparece de dentro)
const trouxa = () => (x, y) => `<path d="M ${f1(x - 10)} ${f1(y + 8)} C ${f1(x - 70)} ${f1(y + 20)} ${f1(x - 80)} ${f1(y + 130)} ${f1(x)} ${f1(y + 140)} C ${f1(x + 80)} ${f1(y + 130)} ${f1(x + 70)} ${f1(y + 20)} ${f1(x + 10)} ${f1(y + 8)} Z" fill="#8C7B66" ${stk(5.5)}/>` +
  `<path d="M ${f1(x - 30)} ${f1(y + 60)} Q ${f1(x)} ${f1(y + 80)} ${f1(x + 34)} ${f1(y + 58)}" fill="none" stroke="#6E604E" stroke-width="5"/><path d="M ${f1(x - 18)} ${f1(y + 4)} L ${f1(x - 30)} ${f1(y - 22)} M ${f1(x + 18)} ${f1(y + 4)} L ${f1(x + 30)} ${f1(y - 22)}" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M ${f1(x - 18)} ${f1(y + 4)} L ${f1(x - 30)} ${f1(y - 22)} M ${f1(x + 18)} ${f1(y + 4)} L ${f1(x + 30)} ${f1(y - 22)}" stroke="#8C7B66" stroke-width="5" stroke-linecap="round"/>`;
// pedra lisa (17:40)
const pedraLisa = (x, y, s = 1, rot = 0, cor = '#A8A49C') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s)})"><ellipse rx="26" ry="18" fill="${cor}" ${stk(4.5)}/><ellipse cx="-8" cy="-6" rx="9" ry="5" fill="#FFFFFF" opacity="0.45"/></g>`;

// ---------------------------------------------------------------------- os personagens montados
// Golias: o.lanca {ang, emb, cima} na mão direita; o.braco: alvo da mão direita; o.esq: alvo da mão esquerda
function golias(o) {
  const ar = o.armR || { to: [150, -150], bend: 1, prop: lanca({ grossa: true, ang: 4, emb: 200, cima: 330, ...(o.lanca || {}) }), propBack: true };
  const c = { ...GOLIAS, ...(o.c || {}) };
  return boneco({ larg: 1.1, ...o, c, armR: ar, armL: o.armL || { to: [-128, -130], hand: 'fist' }, face: { brow: [[0.7, 0], [0.7, 0]], ...(o.face || {}) } },
    { atras: dardoCostas(), pernas: caneleiras(), corpo: o.semBainha ? '' : bainha(!o.semEspada), cabeca: elmoGolias() });
}
// o escudeiro (17:7, 41): o escudo grande na frente, seguro pelas duas bordas
function escudeiro(o) {
  const esc = `<path d="M -150 -380 Q 0 -414 150 -380 L 140 -66 Q 0 -40 -140 -66 Z" fill="#8A6440" ${stk(7)}/><path d="M -120 -352 Q 0 -380 120 -352 L 112 -92 Q 0 -72 -112 -92 Z" fill="none" stroke="#5A3A22" stroke-width="9"/>` +
    `<circle cx="0" cy="-222" r="34" fill="url(#jzBronze)" ${stk(5)}/>` + [[-90, -330], [90, -330], [-86, -110], [86, -110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#E2B467" ${stk(3)}/>`).join('');
  return boneco({ ...o, c: ESCUDEIRO, armL: { to: [-132, -250], front: true, hand: 'fist' }, armR: { to: [132, -250], front: true, hand: 'fist' } }, { cabeca: capFil('#2F5E7A'), frente: esc });
}
// soldado de Israel: lança na direita e escudo pequeno na esquerda; o.medo, o.grito mudam o rosto
function soldadoIsr(o, i = 0) {
  const c = o.c || ISR(i);
  const face = o.medo ? { wide: 0.8, brow: [[-0.6, 0.5], [-0.6, 0.5]], mouth: 'o', open: 0.3 } : o.grito ? { open: 0.9, brow: [[0.7, 0], [0.7, 0]] } : {};
  return boneco({ ...o, c, face: { ...face, ...(o.face || {}) }, armR: o.armR || { to: [118, -150], bend: 1, prop: lanca({ ang: o.ang ?? 4 }), propBack: true }, armL: o.armL || { to: [-112, -170], prop: escudo(64) } },
    { cabeca: capIsr(['#7A5634', '#6B4A33', '#8A6440'][i % 3]), corpo: colete(['#8A6440', '#7A5634', '#9C7350'][i % 3]) });
}
function soldadoFil(o, i = 0) {
  const face = o.medo ? { wide: 0.8, brow: [[-0.6, 0.5], [-0.6, 0.5]], mouth: 'o', open: 0.3 } : o.grito ? { open: 0.8, brow: [[0.7, 0], [0.7, 0]] } : {};
  return boneco({ ...o, c: FIL(i), face: { ...face, ...(o.face || {}) }, armR: o.armR || { to: [118, -150], bend: 1, prop: lanca({ ang: o.ang ?? -4 }), propBack: true }, armL: o.armL || { to: [-112, -170], prop: escudo(66, '#B8873E', '#7A5A2A') } },
    { cabeca: capFil(['#B23A3A', '#2F5E7A', '#E4B750'][i % 3]) });
}
// Davi: o.cajado (mão esquerda), o.atiradeira (ângulo das cordas, mão direita), o.bolsa (padrão: sim)
function davi(o) {
  const armL = o.armL || (o.semCajado ? { to: [-110, -132] } : { to: [-118, -150], bend: -1, prop: cajado(), propBack: true });
  const armR = o.armR || (o.atiradeira != null ? { to: [112, -140], prop: atiradeira(o.atiradeira, o.comPedra ?? true) } : { to: [108, -132] });
  const x = { corpo: (o.bolsa === false ? '' : bolsaFundo()) + (o.couraca ? couracaSaul() + (o.espada ? bainha(true) : '') : ''), frente: o.bolsa === false ? '' : bolsaFrente(), cabeca: o.elmo ? `<g transform="translate(0 ${f1(o.elmoDy ?? 34)}) scale(1.12)">${elmoBronze()}</g>` : '' };
  return boneco({ ...o, c: { ...DAVI_C, ...(o.c || {}) }, armL, armR }, x);
}
const saul = (o) => boneco({ ...o, c: SAUL, armL: o.armL || { to: [-112, -150] }, armR: o.armR || { to: [116, -150] } });
const abner = (o) => boneco({ ...o, c: ABNER, armR: o.armR || { to: [118, -150], bend: 1, prop: lanca({ ang: 3 }), propBack: true } }, { cabeca: capIsr('#5A3A22') });

// ---------------------------------------------------------------------- cenários
// céu de dia (gradiente da boneco-lib) com nuvens que andam
function ceu(t, o = {}) {
  let s = `<rect x="-1400" y="-1200" width="4720" height="3500" fill="url(#${o.id || 'jzSkyDay'})"/>`;
  if (o.sol) s += brilho(o.sol[0], o.sol[1], 420, 0.8, 'jzGlowW') + `<circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="58" fill="#FFF6D6"/>`;
  for (let i = 0; i < (o.n || 4); i++) s += cloud(((200 + i * 760 + t * (8 + i * 2)) % 3600) - 900, (o.y || 120) + (i % 3) * 90, 0.8 + (i % 2) * 0.4, o.nuvem || '#FFFFFF', o.borda || '#E3E7EE');
  return s;
}
// perfil de colina: y em x (para os soldados pisarem na crista)
const colinaE = (x) => 470 + 300 * E.inOut(clamp((x + 200) / 1150));      // Israel, à esquerda (alta em x < -200, desce até ~950)
const colinaD = (x) => 480 + 300 * E.inOut(clamp((2120 - x) / 1150));     // filisteus, à direita
const perfil = (f, x0, x1, yBase, passo = 40) => { let d = `M ${x0} ${yBase} `; for (let x = x0; x <= x1; x += passo) d += `L ${x} ${f1(f(x))} `; return d + `L ${x1} ${yBase} Z`; };
// tendas pequenas atrás da crista
const tendas = (lista, cor = '#D9C7A6', sombra = '#B8A27E', flag = '#7A2E4A') => lista.map(([x, y, s]) => tent(x, y, s, cor, sombra, flag, OL)).join('');
// o vale de Elá (17:1-3): uma colina de cada lado e o vale no meio, com o riacho. o.tropas: soldados nas cristas.
// o.estado: 'parado' | 'medo' (Israel recua) | 'grito' (Israel avança gritando) | 'fogem' (filisteus correm) ; o.tt tempo do estado
function vale(t, o = {}) {
  let s = ceu(t, { sol: o.sol || [1620, 150], y: 90 });
  // serras ao longe
  s += `<path d="M -1400 560 C -900 470 -500 520 -100 470 C 300 430 700 500 960 480 C 1300 450 1700 420 2100 470 C 2500 510 2900 470 3300 520 L 3300 900 L -1400 900 Z" fill="#C9C3B4"/>`;
  s += `<path d="M -1400 620 C -800 560 -300 600 200 580 C 700 560 1200 600 1700 570 C 2300 540 2800 580 3300 600 L 3300 900 L -1400 900 Z" fill="#BDB49E"/>`;
  // o fundo do vale e as colinas: o contorno só na crista (as bordas de lado não aparecem)
  s += `<rect x="-1400" y="700" width="4720" height="1600" fill="#CDBB8E"/>`;
  const crista = (f, x0, x1) => { let d = ''; for (let x = x0; x <= x1; x += 40) d += `${x === x0 ? 'M' : 'L'} ${x} ${f1(f(x))} `; return d; };
  s += `<path d="${crista(colinaE, -1400, 980)} L 980 1600 L -1400 1600 Z" fill="#B9A67E"/><path d="${crista(colinaE, -1400, 1000)}" fill="none" ${stk(6)}/>`;
  s += `<path d="${crista(colinaD, 940, 3320)} L 3320 1600 L 940 1600 Z" fill="#B9A67E"/><path d="${crista(colinaD, 920, 3320)}" fill="none" ${stk(6)}/>`;
  // o riacho (17:40) desce pelo meio do vale, na direção de quem olha
  s += `<path d="M 950 770 C 900 840 1060 900 960 980 C 860 1060 1060 1160 930 1260 C 840 1340 960 1440 900 1560 L 1030 1560 C 1080 1440 990 1340 1060 1260 C 1180 1160 980 1060 1070 980 C 1160 900 1000 840 990 770 Z" fill="#9DB6C2" ${stk(4)}/>`;
  for (let i = 0; i < 12; i++) { const r = rng(i * 7 + 3), y = 800 + i * 60, x = 975 + Math.sin(y * 0.011) * 60 + (r() - 0.5) * 50; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(9 + r() * 8 + i)}" ry="${f1(5 + r() * 4 + i * 0.5)}" fill="#B9B3A8" ${stk(2.5)}/>`; }
  // arbustos nas encostas
  const r = rng(91);
  for (let i = 0; i < 16; i++) { const lado = i % 2, x = lado ? 1300 + r() * 1700 : -900 + r() * 1700, y = (lado ? colinaD(x) : colinaE(x)) + 60 + r() * 260; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(26 + r() * 22)}" ry="${f1(14 + r() * 8)}" fill="${lado ? '#8E8A5C' : '#949A62'}" ${stk(3.5)}/>`; }
  // tendas atrás das cristas
  s += tendas([[-640, colinaE(-640) + 6, 0.42], [-420, colinaE(-420) + 6, 0.36], [-180, colinaE(-180) + 4, 0.3]], '#D9C7A6', '#B8A27E', '#7A5634');
  s += tendas([[2560, colinaD(2560) + 6, 0.42], [2340, colinaD(2340) + 6, 0.36], [2120, colinaD(2120) + 4, 0.3]], '#C9B6A0', '#A8927C', '#B23A3A');
  if (o.tropas !== false) s += tropas(t, o);
  return s;
}
// as duas fileiras de soldados nas cristas, pequenos. Israel em x de -760 a 300; filisteus de 1620 a 2680.
function tropas(t, o = {}) {
  let s = '';
  const est = o.estado || 'parado', tt = o.tt ?? 0, sc = o.sTropa || 0.15;
  // Israel
  for (let k = 0; k < 2; k++) for (let i = 0; i < 12; i++) {
    let x = -760 + i * 92 + k * 46, j = i + k * 12;
    const medo = est === 'medo', grito = est === 'grito';
    const dx = medo ? -70 * E.out(prog(t, tt + j * 0.02, tt + 0.9)) : grito ? 900 * prog(t, tt + j * 0.03, tt + 4) : 0;
    x += dx;
    const y = colinaE(x) + 8 + k * 18 + (grito ? 120 * prog(t, tt, tt + 4) : 0);
    s += soldadoIsr({ x, y, s: sc * (1 + k * 0.1), t, walk: grito || (medo && t < tt + 0.9) ? t * 10 + j : null, medo, grito, noShadow: true, ang: grito ? 30 : 4 }, j);
  }
  // filisteus
  for (let k = 0; k < 2; k++) for (let i = 0; i < 12; i++) {
    let x = 1620 + i * 92 + k * 46, j = i + k * 12;
    const foge = est === 'fogem';
    x += foge ? 900 * prog(t, tt + j * 0.02, tt + 4) : 0;
    const y = colinaD(x) + 8 + k * 18;
    s += soldadoFil({ x, y, s: sc * (1 + k * 0.1), t, walk: foge ? t * 12 + j : null, medo: foge, noShadow: true, flip: foge }, j);
  }
  return s;
}
// chão do vale de perto (plano médio): terra, pedras, tufos; a colina de um lado ao fundo
function chaoVale(t, o = {}) {
  let s = ceu(t, { sol: o.sol, y: o.yNuvem || 110 });
  s += `<path d="M -1400 ${o.hz || 640} C -400 ${(o.hz || 640) - 60} 800 ${(o.hz || 640) - 20} 1500 ${(o.hz || 640) - 50} C 2200 ${(o.hz || 640) - 80} 2800 ${(o.hz || 640) - 30} 3300 ${(o.hz || 640) - 40} L 3300 1600 L -1400 1600 Z" fill="#C9BE9E" ${stk(5)}/>`;
  s += `<rect x="-1400" y="${(o.hz || 640) + 40}" width="4720" height="1600" fill="#CDBB8E"/>`;
  const r = rng(o.seed || 23);
  for (let i = 0; i < 26; i++) { const y = (o.hz || 640) + 60 + r() * 900, x = -600 + r() * 3200, k = Math.max(0.3, 0.5 + (y - 640) / 500); s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(12 * k)}" ry="${f1(7 * k)}" fill="#B9AD8E" ${stk(2.5 * Math.min(k, 1.6))}/>`; }
  return s;
}
// campo de Belém (16:11; 17:15): morros verdes, ovelhas, uma vila ao longe
function campoBelem(t, o = {}) {
  let s = ceu(t, { id: o.ceu || 'jzSkyDay', y: 110, sol: o.sol });
  s += `<path d="M -1400 560 C -800 480 -200 540 400 500 C 1000 460 1600 520 2200 480 C 2700 450 3000 500 3300 520 L 3300 1600 L -1400 1600 Z" fill="#A9BE84" ${stk(5)}/>`;
  // vila de Belém no alto
  for (let i = 0; i < 9; i++) { const x = 1380 + i * 46 + (i % 3) * 8, h = 30 + (i * 13) % 24; s += `<rect x="${x}" y="${f1(492 - h)}" width="42" height="${h + 8}" fill="#E2D3B4" ${stk(3.5)}/><rect x="${x + 14}" y="${f1(504 - h * 0.5)}" width="10" height="12" fill="#7A6A52"/>`; }
  s += `<path d="M -1400 680 C -600 620 300 700 1000 650 C 1700 600 2500 680 3300 640 L 3300 1600 L -1400 1600 Z" fill="#9CB27A" ${stk(5)}/>`;
  s += `<rect x="-1400" y="760" width="4720" height="1200" fill="#94AA72"/>`;
  const r = rng(o.seed || 61);
  for (let i = 0; i < 22; i++) { const y = 700 + r() * 700, x = -500 + r() * 2900, k = 0.6 + (y - 700) / 600; s += `<path d="M ${f1(x - 10 * k)} ${f1(y)} q 3 -18 -4 -26 M ${f1(x)} ${f1(y)} q 0 -22 3 -32 M ${f1(x + 10 * k)} ${f1(y)} q 2 -16 8 -22" stroke="#6E8A4A" stroke-width="${f1(3 * k)}" fill="none" stroke-linecap="round"/>`; }
  return s;
}
const ovelhas = (t, lista) => lista.map(([x, y, k, l], i) => sheep(x, y + Math.sin(t * 1.3 + i) * 1.5, k, t + i, l || 1)).join('');
// casa de Jessé por fora (16:5-11): parede de pedra, porta, figueira; chão de terra batida
function casaJesse(t, o = {}) {
  let s = ceu(t, { y: 100, sol: [300, 160] });
  s += `<path d="M -1400 600 C -600 540 400 590 1200 560 C 2000 530 2700 590 3300 570 L 3300 1600 L -1400 1600 Z" fill="#B7C08E" ${stk(5)}/>`;
  s += muro(1180, 300, 2300, 720, MURO, 17, 70) + `<rect x="1180" y="300" width="1120" height="420" fill="none" ${stk(6)}/><path d="M 1150 300 L 2330 300 L 2330 272 L 1150 272 Z" fill="#8A6440" ${stk(5)}/>`;
  s += `<path d="M 1560 720 L 1560 520 Q 1630 460 1700 520 L 1700 720 Z" fill="#3A2A22" ${stk(5)}/>`;
  s += `<rect x="-1400" y="700" width="4720" height="1200" fill="#D9C7A6"/><path d="M -1400 700 L 3300 700" ${stk(4)}/>`;
  return s;
}
// acampamento de Saul (17:20): tendas grandes, a carroça dos suprimentos, estacas
function acampamento(t, o = {}) {
  let s = ceu(t, { y: 100, id: o.madrugada ? 'jzSkyGold' : 'jzSkyDay' });
  s += `<path d="M -1400 560 C -600 500 400 560 1200 530 C 2000 500 2700 560 3300 540 L 3300 1600 L -1400 1600 Z" fill="#C2B48E" ${stk(5)}/>`;
  s += tendas([[-300, 600, 0.9], [220, 586, 0.8], [1500, 590, 0.85], [2000, 600, 0.95], [700, 575, 0.6]], '#D9C7A6', '#B8A27E', '#7A5634');
  s += `<rect x="-1400" y="640" width="4720" height="1200" fill="#CDBB8E"/><path d="M -1400 640 L 3300 640" ${stk(4)}/>`;
  return s;
}
// tenda do rei (17:31): grande, de pano vermelho e azul, com a entrada aberta
function tendaRei(x, y, s = 1) {
  const g = `<path d="M -420 0 L -360 -360 Q 0 -480 360 -360 L 420 0 Z" fill="#8A3A4A" ${stk(7)}/><path d="M -360 -360 Q 0 -480 360 -360 L 330 -300 Q 0 -410 -330 -300 Z" fill="#3D5A8A" ${stk(5)}/>` +
    `<path d="M -120 0 L -90 -300 Q 0 -330 90 -300 L 120 0 Z" fill="#3A2420" ${stk(6)}/><path d="M -90 -300 L -170 0 L -120 0 Z M 90 -300 L 170 0 L 120 0 Z" fill="#A84C5C" ${stk(5)}/>` +
    `<line x1="0" y1="-430" x2="0" y2="-540" ${stk(12)}/><path d="M 0 -540 L 70 -520 L 0 -500 Z" fill="#E4B750" ${stk(4)}/>`;
  return G(x, y, s, g);
}
// carroça dos suprimentos (17:20, 22), com sacos e cestos
function carroca(x, y, s = 1) {
  const g = `<rect x="-200" y="-150" width="400" height="90" rx="10" fill="#8A6440" ${stk(6)}/><path d="M -200 -120 L 200 -120" stroke="#6B4A33" stroke-width="5"/>` +
    `<circle cx="-120" cy="-50" r="56" fill="none" ${stk(20)}/><circle cx="-120" cy="-50" r="56" fill="none" stroke="#7A5634" stroke-width="10"/><circle cx="120" cy="-50" r="56" fill="none" ${stk(20)}/><circle cx="120" cy="-50" r="56" fill="none" stroke="#7A5634" stroke-width="10"/>` +
    `<ellipse cx="-90" cy="-170" rx="70" ry="40" fill="#D9C7A6" ${stk(5)}/><ellipse cx="20" cy="-180" rx="64" ry="46" fill="#CDBBA0" ${stk(5)}/><ellipse cx="120" cy="-168" rx="56" ry="36" fill="#E2D3B4" ${stk(5)}/>`;
  return G(x, y, s, g);
}
// poeira de quem corre ou cai
const poeira = (t, x, y, t0, k = 1, n = 6) => { let s = ''; for (let i = 0; i < n; i++) { const p = prog(t, t0 + i * 0.04, t0 + 0.9 + i * 0.04); if (p <= 0 || p >= 1) continue; s += puff(x + (i - n / 2) * 40 * k * (0.4 + p), y - p * 60 * k, (30 + p * 70) * k, (1 - p) * 0.8, t, i); } return s; };
