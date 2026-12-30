// GERADO pelo montar.cjs a partir do jezabel-historia-novo (não edite).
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
// ====================================================================== cine.js
// Boneco articulado de corpo inteiro (ator) e cenário em camadas com profundidade, para o "Davi contra Golias".
// O mesmo traço de tinta e as mesmas cores do boneco-lib, mas com corpo de três quartos ou de perfil, pernas e braços
// com cotovelo e joelho, ciclo de andar e de correr, luz de um lado e câmera com paralaxe.
// Regras do AGENTS.md: mão sem dedos (luva redonda), braço que não atravessa o corpo (o braço de trás é desenhado atrás
// do tronco e o da frente por cima), objeto seguro pelo cabo, uma ideia por plano, nada de sangue.
//
// Coordenadas do ator: origem no chão, debaixo do quadril; x para a frente (o lado para onde ele olha), y para cima negativo.

// ---------------------------------------------------------------------- defs
const CINE_DEFS = `<defs>
  <linearGradient id="dcCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E7FC4"/><stop offset="0.42" stop-color="#8FC0E8"/><stop offset="0.72" stop-color="#DCE6E2"/><stop offset="1" stop-color="#F7E6C2"/></linearGradient>
  <linearGradient id="dcCeuTarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4C6FA3"/><stop offset="0.4" stop-color="#C79A8E"/><stop offset="0.75" stop-color="#F5C583"/><stop offset="1" stop-color="#FBE2AE"/></linearGradient>
  <radialGradient id="dcSol" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFFDF2" stop-opacity="1"/><stop offset="0.12" stop-color="#FFF3CC" stop-opacity="0.85"/><stop offset="0.45" stop-color="#FFE2A0" stop-opacity="0.28"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></radialGradient>
  <linearGradient id="dcChao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCC79A"/><stop offset="0.35" stop-color="#CDB27F"/><stop offset="1" stop-color="#A98A5B"/></linearGradient>
  <linearGradient id="dcPasto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9C47E"/><stop offset="0.35" stop-color="#93B268"/><stop offset="1" stop-color="#6E8E4A"/></linearGradient>
  <linearGradient id="dcChaoTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCC79A" stop-opacity="0"/><stop offset="0.5" stop-color="#DCC79A" stop-opacity="1"/><stop offset="1" stop-color="#DCC79A" stop-opacity="1"/></linearGradient>
  <linearGradient id="dcNevoa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E6C4" stop-opacity="0"/><stop offset="1" stop-color="#F6E6C4" stop-opacity="0.85"/></linearGradient>
  <linearGradient id="dcLuzCorpo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#201018" stop-opacity="0.34"/><stop offset="0.5" stop-color="#201018" stop-opacity="0.06"/><stop offset="0.8" stop-color="#FFF2CC" stop-opacity="0"/><stop offset="1" stop-color="#FFF2CC" stop-opacity="0.3"/></linearGradient>
  <radialGradient id="dcLuzCab" cx="70%" cy="30%" r="80%"><stop offset="0" stop-color="#FFF6DC" stop-opacity="0.3"/><stop offset="0.4" stop-color="#FFF6DC" stop-opacity="0"/><stop offset="0.7" stop-color="#201018" stop-opacity="0.05"/><stop offset="1" stop-color="#201018" stop-opacity="0.36"/></radialGradient>
  <linearGradient id="dcBronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A5A22"/><stop offset="0.45" stop-color="#C8964A"/><stop offset="0.75" stop-color="#F2D08A"/><stop offset="1" stop-color="#B8843A"/></linearGradient>
  <linearGradient id="dcFerro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E747C"/><stop offset="0.6" stop-color="#C9CED6"/><stop offset="1" stop-color="#8C929A"/></linearGradient>
  <pattern id="dcEscamas" width="26" height="22" patternUnits="userSpaceOnUse"><rect width="26" height="22" fill="#A87838"/><path d="M 0 0 Q 6.5 15 13 0 Q 19.5 15 26 0" fill="#D2A257" stroke="#6E4A1C" stroke-width="2.2"/><path d="M -13 11 Q -6.5 26 0 11 Q 6.5 26 13 11 Q 19.5 26 26 11 Q 32.5 26 39 11" fill="#C08F47" stroke="#6E4A1C" stroke-width="2.2"/></pattern>
  <radialGradient id="dcVig" cx="50%" cy="46%" r="75%"><stop offset="0.55" stop-color="#1A0E12" stop-opacity="0"/><stop offset="1" stop-color="#1A0E12" stop-opacity="0.55"/></radialGradient>
  <radialGradient id="dcSombra" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2A1A16" stop-opacity="0.5"/><stop offset="0.7" stop-color="#2A1A16" stop-opacity="0.22"/><stop offset="1" stop-color="#2A1A16" stop-opacity="0"/></radialGradient>
  <radialGradient id="dcPo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F1DFBB" stop-opacity="0.95"/><stop offset="0.6" stop-color="#E6CFA4" stop-opacity="0.55"/><stop offset="1" stop-color="#E6CFA4" stop-opacity="0"/></radialGradient>
  <filter id="dcBlur2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="dcBlur5" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>
  <filter id="dcBlur10" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="dcBlur22" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="22"/></filter>
  <filter id="dcBlurX" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="38 0"/></filter>
  <linearGradient id="dcFriaD" x1="1" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="#27304A" stop-opacity="0"/><stop offset="1" stop-color="#27304A" stop-opacity="0.34"/></linearGradient>
  <linearGradient id="dcFriaE" x1="0" y1="0" x2="1" y2="1"><stop offset="0.35" stop-color="#27304A" stop-opacity="0"/><stop offset="1" stop-color="#27304A" stop-opacity="0.34"/></linearGradient>
  <linearGradient id="dcRaio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C4" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF1C4" stop-opacity="0"/></linearGradient>
  <filter id="dcViva" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="1.22"/><feComponentTransfer><feFuncR type="linear" slope="1.06" intercept="-0.03"/><feFuncG type="linear" slope="1.06" intercept="-0.03"/><feFuncB type="linear" slope="1.06" intercept="-0.03"/></feComponentTransfer></filter>
  <filter id="dcFunda" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="1.5"/><feComponentTransfer><feFuncR type="gamma" amplitude="1.05" exponent="1.3"/><feFuncG type="gamma" amplitude="1.04" exponent="1.34"/><feFuncB type="gamma" amplitude="1.06" exponent="1.28"/></feComponentTransfer></filter>
  <filter id="dcSilhueta"><feColorMatrix type="matrix" values="0 0 0 0 0.13  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 1 0"/></filter>
</defs>`;

// ---------------------------------------------------------------------- contas
// AGORA: o tempo do quadro que está sendo desenhado (o montar.cjs atualiza antes de cada plano); LADO_SOL: de que lado vem a luz
let AGORA = 0, LADO_SOL = 1;
// estilo em teste: rosto (0 atual, 1 nariz discreto, 2 olhos com branco e nariz em traço) e cor (0 atual, 1 viva, 2 viva com túnica de cor)
// rosto 3 e 4: sem nariz (3 olho preto maior, 4 olho com branco); cor 3: túnica verde-azulada; cen 1: cenário de cor mais funda
let EST = { rosto: 3, cor: 3, cen: 1 };
const radC = (g) => (g * Math.PI) / 180;
const rot2 = (x, y, g) => { const c = Math.cos(radC(g)), s = Math.sin(radC(g)); return [x * c - y * s, x * s + y * c]; };
// junta de dois ossos: de A até T, com ossos l1 e l2; lado: +1 dobra para a frente, -1 para trás
function ik2(ax, ay, tx, ty, l1, l2, lado = 1) {
  let dx = tx - ax, dy = ty - ay, d = Math.hypot(dx, dy) || 0.001;
  const m = l1 + l2 - 0.5;
  if (d > m) { tx = ax + (dx / d) * m; ty = ay + (dy / d) * m; dx = tx - ax; dy = ty - ay; d = m; }
  const a = (d * d + l1 * l1 - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const mx = ax + (dx / d) * a, my = ay + (dy / d) * a;
  return { j: [mx + (-dy / d) * h * lado, my + (dx / d) * h * lado], t: [tx, ty] };
}
// mistura duas poses (objetos de números e vetores)
function mixPose(a, b, k) {
  if (a == null) return b; if (b == null) return a;
  if (typeof a === 'number') return typeof b === 'number' ? a + (b - a) * k : a;
  if (Array.isArray(a)) return a.map((v, i) => mixPose(v, b[i], k));
  if (typeof a === 'object') { const r = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) r[key] = mixPose(a[key], b[key], k); return r; }
  return k < 0.5 ? a : b;
}
// pose ao longo do tempo: chaves [[t, pose, curva?], ...]
function poseKf(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const ez = keys[i][2] || E.inOut; return mixPose(keys[i - 1][1], keys[i][1], ez(prog(t, keys[i - 1][0], keys[i][0]))); }
  return keys[keys.length - 1][1];
}
const pl = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'} ${f1(p[0])} ${f1(p[1])}`).join(' ');
// membro com contorno de tinta: linha grossa escura e a cor por cima; luz: um fio claro do lado do sol
function membro(pts, w, cor, o = {}) {
  const d = pl(pts);
  let g = `<path d="${d}" fill="none" stroke="${OL}" stroke-width="${f1(w + 11)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${cor}" stroke-width="${f1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (o.sombra !== false) g += `<path d="${d}" fill="none" stroke="#201018" stroke-opacity="${o.escuro ?? 0.16}" stroke-width="${f1(w * 0.42)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${f1(-w * 0.26)} ${f1(w * 0.08)})"/>`;
  return g;
}

// ---------------------------------------------------------------------- poses de base
// Ângulos dos braços em graus: 0 = para baixo, positivo = para a frente. Pés: [x, y] no chão (y negativo = no ar), ang = ponta para baixo.
const POSE = {
  pe: { quadril: [0, 0], tronco: 2, cab: 0, olharCab: 0, brN: { ang: [8, 18] }, brT: { ang: [-6, 8] }, peN: [-22, 0, 0], peT: [26, 0, 0] },
  firme: { quadril: [0, 4], tronco: 0, cab: 0, brN: { ang: [-12, 10] }, brT: { ang: [14, 30] }, peN: [-44, 0, 0], peT: [46, 0, 0] },
};
// ciclo de andar e de correr: ph em voltas (1 = um ciclo, dois passos); devolve a pose.
// Segue as quatro poses de sempre do ciclo (contato, baixo, passagem, alto): no contato a perna da frente chega esticada,
// de calcanhar, com a ponta do pé para cima; no baixo o peso cai nela e o quadril desce; na passagem a perna de apoio
// está reta debaixo do corpo e a outra passa dobrada; no alto o pé de trás empurra na ponta. Braço oposto à perna.
// Na corrida: contato, baixo, impulso e o alto no ar (os dois pés fora do chão), com o calcanhar de trás subindo.
function passo(ph, o = {}) {
  const corre = o.corre ? 1 : 0, S = (o.S ?? (corre ? 118 : 62)) * (corre ? 0.8 : 1), alto = o.alto ?? (corre ? 96 : 30), apoio = corre ? 0.36 : 0.58, PE = 38;
  const pe = (u) => {
    u = ((u % 1) + 1) % 1;
    if (u < apoio) {
      const k = u / apoio, x = lerp(S, -S, k);
      // calcanhar primeiro (ponta para cima), pé chato, e no fim o calcanhar sobe girando na ponta
      const ang = k < 0.14 ? lerp(corre ? -6 : -20, 0, k / 0.14) : k > 0.62 ? lerp(0, corre ? 62 : 50, E.sine((k - 0.62) / 0.38)) : 0;
      const r = radC(Math.max(0, ang));
      return [x + (1 - Math.cos(r)) * PE, -Math.sin(r) * PE, ang];
    }
    const k = (u - apoio) / (1 - apoio), r0 = radC(corre ? 62 : 50);
    const x = lerp(-S + (1 - Math.cos(r0)) * PE, S, E.inOut(k));
    // o pé sai de trás já levantado pelo calcanhar, sobe (na corrida, o calcanhar vai alto atrás) e desce esticando para o contato
    const y = -Math.sin(r0) * PE * (1 - k) - alto * Math.sin(Math.PI * Math.pow(k, corre ? 0.62 : 0.8));
    const ang = k < 0.35 ? lerp(corre ? 62 : 50, corre ? 78 : 34, k / 0.35) : lerp(corre ? 78 : 34, corre ? -6 : -20, E.inOut((k - 0.35) / 0.65));
    return [x, y, ang];
  };
  const c = Math.cos(ph * 2 * Math.PI), bal = corre ? 44 : 20;
  // sobreposição: o antebraço, a cabeça, o cabelo e a barra da roupa chegam um pouco depois do corpo
  const ca = Math.cos((ph - 0.07) * 2 * Math.PI), q2 = Math.cos(4 * Math.PI * (ph - (corre ? 0.11 : 0.09))), q2a = Math.cos(4 * Math.PI * (ph - (corre ? 0.19 : 0.17)));
  const desce = corre ? 11 + 9 * Math.cos(4 * Math.PI * (ph - 0.11)) : 2.5 + 4.5 * Math.cos(4 * Math.PI * (ph - 0.09));
  return {
    quadril: [0, desce], tronco: corre ? 15 + q2 * 2.5 : 3.5 + q2 * 1.2, cab: corre ? -7 + q2a * 3.5 : -1 + q2a * 1.8,
    esticar: corre ? -q2 * 0.035 : -q2 * 0.012, vento: corre ? 0.5 + q2a * 0.35 : 0.12 + q2a * 0.14, cabelo: corre ? 7 + q2a * 5 : q2a * 3,
    brN: { ang: corre ? [-c * bal - 4, -ca * bal * 1.1 + 82] : [-c * bal, -ca * bal * 1.15 + 16 + (1 - ca) * 6] }, brT: { ang: corre ? [c * bal - 4, ca * bal * 1.1 + 82] : [c * bal, ca * bal * 1.15 + 16 + (1 + ca) * 6] },
    peN: pe(ph), peT: pe(ph + 0.5),
  };
}

// ---------------------------------------------------------------------- cabeça (centro (0,0), raio ~60; olhando para +x)
// f: giro (0 = de frente, 1 = perfil), olhar [x, y], piscar, abre (boca 0..1), sobr [inclinação, altura], arreg (olho arregalado),
//    boca: 'reta' | 'sorri' | 'triste' | 'o' | 'dentes', rubor
function cabecaC(c, f = {}) {
  const giro = Math.min(0.84, clamp(f.giro ?? 0.55)), cx = giro * 27, R = 60;   // nunca de perfil total: os dois olhos sempre aparecem
  const skin = c.skin, esc = shade(skin, 0.78);
  let tras = '', g = '';
  // orelha de trás e nariz (saem do contorno; ficam por baixo do rosto)
  const narizX = cx + 22 + giro * (EST.rosto === 1 ? 13 : 19), semBola = EST.rosto >= 2;
  if (EST.rosto === 1 && giro > 0.25) tras += `<ellipse cx="${f1(narizX)}" cy="15" rx="${f1(3.5 + giro * 2.5)}" ry="5.5" fill="${skin}" ${stk(5)}/>`;
  else if (giro > 0.25 && !semBola) tras += `<ellipse cx="${f1(narizX)}" cy="14" rx="${f1(6 + giro * 5)}" ry="8.5" fill="${skin}" ${stk(5.5)}/>`;
  // cabelo de trás
  if (c.hairType === 'short') tras += `<path transform="translate(0 -12) skewX(${f1(f.cabelo || 0)}) translate(0 12)" d="M ${f1(-58)} 6 C -76 -64 -30 -84 8 -80 C 40 -82 62 -62 60 -24 L -40 -20 Z" fill="${c.hair}" ${stk(6)}/>`;
  if (c.hairType === 'cloth') tras += `<path d="M -66 -10 C -74 -84 70 -92 64 -22 C 52 10 30 44 -30 78 C -70 70 -80 30 -66 -10 Z" fill="${c.cloth}" ${stk(6)}/>`;
  // rosto
  g += `<ellipse cx="0" cy="0" rx="${R - 2}" ry="${R + 2}" fill="${skin}" ${stk(6)}/>`;
  if (EST.rosto === 1 && giro > 0.25) g += `<ellipse cx="${f1(narizX - 3)}" cy="15" rx="${f1(3.5 + giro * 3)}" ry="5" fill="${skin}"/>`;
  else if (EST.rosto === 2) g += `<path d="M ${f1(cx + 3 + giro * 8)} 6 q ${f1(7 + giro * 3)} 9 ${f1(-2)} 13" fill="none" stroke="${esc}" stroke-width="4.5" stroke-linecap="round"/>`;
  else if (giro > 0.25 && !semBola) g += `<ellipse cx="${f1(narizX - 3)}" cy="14" rx="${f1(4.5 + giro * 4.5)}" ry="6.5" fill="${skin}"/>`;
  // orelha
  const ox = -(52 - giro * 26);
  // (a orelha é desenhada no fim, por cima da barba e do cabelo)
  // barba (por baixo dos olhos e da boca)
  if (c.beard) {
    const L = c.beardLen || 10, bc = c.beardCol || c.hair;
    // a barba segue o contorno do rosto (mesma elipse, mais comprida embaixo) e nasce na orelha, em qualquer giro da cabeça
    const brx = R - 1, bry = R + 3 + L, x0 = Math.max(-brx * 0.985, ox - 20), y0 = bry * Math.sqrt(1 - (x0 / brx) ** 2), x1 = brx * 0.995, y1 = bry * Math.sqrt(1 - 0.995 ** 2), kf = 1 - giro * 0.45;
    g += `<path d="M ${f1(ox - 2)} 12 Q ${f1(x0 - 2)} ${f1(Math.min(y0, 16))} ${f1(x0)} ${f1(y0)} A ${f1(brx)} ${f1(bry)} 0 0 0 ${f1(x1)} ${f1(y1)} Q ${f1(cx + 40 * kf + 8)} 26 ${f1(cx + 22 * kf)} 21 Q ${f1(cx + 10 * kf)} 17 ${f1(cx + 2)} 19 Q ${f1(cx - 14)} 22 ${f1(lerp(ox, cx, 0.42))} 24 Q ${f1(ox + 10)} 27 ${f1(ox - 2)} 12 Z" fill="${bc}" ${stk(5.5)}/>`;
  }
  if (c.luzPele) g += `<ellipse cx="0" cy="0" rx="${R - 4}" ry="${R}" fill="url(#dcLuzCab)"/>`;
  // rubor
  if (c.rubor !== false && !c.beard && EST.rosto !== 2 && EST.rosto !== 4) g += `<ellipse cx="${f1(cx - 30 * (1 - giro * 0.3))}" cy="24" rx="12" ry="8" fill="#E8866A" opacity="${EST.rosto === 1 || EST.rosto === 3 ? 0.24 : 0.4}"/>` + (giro < 0.8 ? `<ellipse cx="${f1(cx + 30 * (1 - giro * 0.75))}" cy="24" rx="${f1(11 * (1 - giro * 0.6))}" ry="8" fill="#E8866A" opacity="0.4"/>` : '');
  // olhos
  const lk = f.olhar || [0, 0], pisc = f.piscar || 0, arreg = f.arreg || 0;
  const olho = (lado) => {
    const perto = lado < 0, k = perto ? 1 - giro * 0.12 : 1 - giro * 0.62;
    if (!perto && giro > 0.92) return '';
    const ex = cx + lado * 22 * (perto ? 1 - giro * 0.1 : 1 - giro * 0.55), ey = -6;
    const rx = 6.4 * k, ry = 9 * (1 - pisc * 0.9);
    let s = '';
    if (EST.rosto === 3) {
      if (pisc > 0.85) return `<path d="M ${f1(ex - 10 * k)} ${f1(ey)} q ${f1(10 * k)} 6 ${f1(20 * k)} 0" fill="none" ${stk(4.5)}/>`;
      const px = ex + lk[0] * 5 * k, py = ey + lk[1] * 4;
      return `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(8.2 * k * (1 + arreg * 0.14))}" ry="${f1(11.5 * (1 - pisc * 0.9) * (1 + arreg * 0.2))}" fill="#1F1614"/><circle cx="${f1(px + 2.6 * k)}" cy="${f1(py - 4)}" r="${f1(3 * k)}" fill="#fff"/><circle cx="${f1(px - 2.2 * k)}" cy="${f1(py + 4)}" r="${f1(1.4 * k)}" fill="#fff" opacity="0.7"/>`;
    }
    if (EST.rosto === 2 || EST.rosto === 4) {
      const gr = c.beard && EST.rosto === 4 ? 0.82 : 1, bw = (11.5 + arreg * 4) * k * gr, bh = (13 + arreg * 5) * (1 - pisc * 0.9) * gr, ix = ex + lk[0] * 4.5 * k + 1.5 * k, iy = ey + lk[1] * 3.5 + 1;
      if (pisc > 0.85) return `<path d="M ${f1(ex - 10 * k)} ${f1(ey)} q ${f1(10 * k)} 6 ${f1(20 * k)} 0" fill="none" ${stk(4.5)}/>`;
      return `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(bw)}" ry="${f1(bh)}" fill="#FFFDF6" ${stk(4)}/><ellipse cx="${f1(ix)}" cy="${f1(iy)}" rx="${f1(7 * k)}" ry="${f1(Math.min(8.2, bh - 1.5))}" fill="${c.iris || '#6B4226'}"/><ellipse cx="${f1(ix)}" cy="${f1(iy)}" rx="${f1(3.8 * k)}" ry="${f1(Math.min(4.6, bh - 2))}" fill="#1F1614"/><circle cx="${f1(ix + 2.6 * k)}" cy="${f1(iy - 3.2)}" r="${f1(2.2 * k)}" fill="#fff"/>`;
    }
    if (arreg > 0.02) s += `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1((11 + arreg * 5) * k)}" ry="${f1((12 + arreg * 6) * (1 - pisc * 0.9))}" fill="#FDFBF5" ${stk(3.5)}/>`;
    if (pisc > 0.85) return s + `<path d="M ${f1(ex - 9 * k)} ${f1(ey)} q ${f1(9 * k)} 6 ${f1(18 * k)} 0" fill="none" ${stk(4.5)}/>`;
    s += `<ellipse cx="${f1(ex + lk[0] * 5 * k)}" cy="${f1(ey + lk[1] * 4)}" rx="${f1(rx * (1 - arreg * 0.2))}" ry="${f1(ry * (1 - arreg * 0.25))}" fill="#1F1614"/><circle cx="${f1(ex + lk[0] * 5 * k + 2 * k)}" cy="${f1(ey + lk[1] * 4 - 3)}" r="${f1(2.1 * k)}" fill="#fff"/>`;
    return s;
  };
  g += olho(-1) + olho(1);
  // sobrancelhas: [inclinação (positivo = bravo), altura (positivo = sobe)]
  const sb = f.sobr || [0, 0], bcor = c.browCol || shade(c.hair || '#2A1D16', 0.7);
  const sobr = (lado) => {
    const perto = lado < 0, k = perto ? 1 : 1 - giro * 0.6;
    if (!perto && giro > 0.92) return '';
    const ex = cx + lado * 22 * (perto ? 1 - giro * 0.1 : 1 - giro * 0.55), ey = -27 - sb[1] * 9 - arreg * 6, w = 13 * k, inc = sb[0] * 8;
    return `<path d="M ${f1(ex - w)} ${f1(ey + (lado < 0 ? -inc : inc))} Q ${f1(ex)} ${f1(ey - 4)} ${f1(ex + w)} ${f1(ey + (lado < 0 ? inc : -inc))}" fill="none" stroke="${bcor}" stroke-width="${f1(c.browW || 7.5)}" stroke-linecap="round"/>`;
  };
  g += sobr(-1) + sobr(1);
  // boca
  const mx = cx + giro * 6, my = 34, ab = f.abre || 0, mw = 15 * (1 - giro * 0.35), tipo = f.boca || 'reta';
  if (c.beard) g += `<path d="M ${f1(mx - mw - 9)} ${f1(my - 1)} Q ${f1(mx - mw * 0.5)} ${f1(my - 15)} ${f1(mx)} ${f1(my - 8)} Q ${f1(mx + mw * 0.5)} ${f1(my - 15)} ${f1(mx + mw + 9)} ${f1(my - 1)} Q ${f1(mx)} ${f1(my + 5)} ${f1(mx - mw - 9)} ${f1(my - 1)} Z" fill="${shade(c.beardCol || c.hair, 1.5)}" ${stk(4)}/>`;
  const myb = c.beard ? my + 9 : my;
  if (ab > 0.06) {
    // boca aberta: uma forma só (reta em cima, redonda embaixo), dentes em faixa colada no alto e língua no fundo, tudo dentro do contorno
    const w = mw * (0.82 + ab * 0.3), h = 5 + ab * 16, top = myb - 3, boca = `M ${f1(mx - w)} ${f1(top)} Q ${f1(mx)} ${f1(top - 2.5)} ${f1(mx + w)} ${f1(top)} C ${f1(mx + w)} ${f1(top + h * 0.95)} ${f1(mx + w * 0.5)} ${f1(top + h)} ${f1(mx)} ${f1(top + h)} C ${f1(mx - w * 0.5)} ${f1(top + h)} ${f1(mx - w)} ${f1(top + h * 0.95)} ${f1(mx - w)} ${f1(top)} Z`;
    const dh = Math.min(5.5, h * 0.3);
    g += `<path d="${boca}" fill="#3A1418"/>` +
      (ab > 0.5 ? `<ellipse cx="${f1(mx)}" cy="${f1(top + h * 0.8)}" rx="${f1(w * 0.46)}" ry="${f1(h * 0.17)}" fill="#C4525A"/>` : '') +
      (tipo === 'dentes' || ab > 0.3 ? `<path d="M ${f1(mx - w * 0.84)} ${f1(top + 0.5)} Q ${f1(mx)} ${f1(top - 2)} ${f1(mx + w * 0.84)} ${f1(top + 0.5)} L ${f1(mx + w * 0.74)} ${f1(top + dh)} Q ${f1(mx)} ${f1(top + dh + 1.5)} ${f1(mx - w * 0.74)} ${f1(top + dh)} Z" fill="#FDFBF5"/>` : '') +
      `<path d="${boca}" fill="none" ${stk(4.5)}/>`;
  }
  else { const cv = tipo === 'sorri' ? 8 : tipo === 'triste' ? -7 : (f.curva || 0) * 8; g += `<path d="M ${f1(mx - mw)} ${f1(myb)} Q ${f1(mx)} ${f1(myb + cv)} ${f1(mx + mw)} ${f1(myb)}" fill="none" stroke="${c.beard ? shade(c.beardCol || c.hair, 2.2) : OL}" stroke-width="5" stroke-linecap="round"/>`; }
  // cabelo da frente
  if (c.hairType === 'short') {
    const fx = cx * 0.9, hi = shade(c.hair, 1.3);
    g += `<g transform="translate(0 -12) skewX(${f1(f.cabelo || 0)}) translate(0 12)">`;
    g += `<path d="M -62 2 C -74 -40 -60 -74 -30 -80 C -22 -92 4 -92 12 -82 C 36 -88 62 -66 60 -30 C 60 -22 58 -16 56 -12 C 52 -34 ${f1(fx + 40)} -46 ${f1(fx + 26)} -42 C ${f1(fx + 22)} -30 ${f1(fx + 6)} -30 ${f1(fx - 2)} -42 C ${f1(fx - 10)} -30 ${f1(fx - 28)} -30 ${f1(fx - 36)} -42 C ${f1(ox + 26)} -38 ${f1(ox + 10)} -26 ${f1(ox + 4)} -8 C ${f1(ox - 2)} -4 -58 0 -62 2 Z" fill="${c.hair}" ${stk(6)}/>` +
      `<path d="M -42 -56 Q -14 -76 22 -66 M -50 -34 Q -44 -50 -30 -56" fill="none" stroke="${hi}" stroke-width="6" stroke-linecap="round" opacity="0.75"/></g>`;
  }
  if (c.hairType === 'cloth') g += `<path d="M -62 -4 C -72 -78 68 -86 60 -24 C 30 -44 -20 -46 ${f1(ox + 8)} -22 C ${f1(ox)} -8 -56 -2 -62 -4 Z" fill="${c.cloth}" ${stk(6)}/><path d="M -62 -22 C -30 -50 30 -52 60 -30" fill="none" stroke="${c.band}" stroke-width="9" stroke-linecap="round"/>`;
  // luz
  if (!c.luzPele) g += `<ellipse cx="0" cy="0" rx="${R - 4}" ry="${R}" fill="url(#dcLuzCab)"/>`;
  if (!c.semOrelha && c.hairType !== 'cloth') g += `<ellipse cx="${f1(ox)}" cy="6" rx="${f1(11 + giro * 3)}" ry="15" fill="${skin}" ${stk(5)}/><path d="M ${f1(ox - 3)} 2 q 5 4 1 10" fill="none" stroke="${esc}" stroke-width="3.5" stroke-linecap="round"/>`;
  return { tras, frente: g };
}
// capacete de bronze de Golias (17:5), de três quartos: domo, aba, guarda do nariz e do rosto
const elmoGoliasC = (giro = 0.55) => {
  return `<path d="M -66 -34 L -66 16 Q -56 30 -44 20 L ${f1(-40 + giro * 8)} -34 Z" fill="#9A6A2A" ${stk(5.5)}/>` +
    `<path d="M -68 -36 C -80 -122 78 -126 66 -40 Q 0 -62 -68 -36 Z" fill="url(#dcBronze)" ${stk(6)}/>` +
    `<path d="M -70 -52 Q 0 -78 68 -54 L 67 -36 Q 0 -60 -69 -32 Z" fill="#7E5420" ${stk(4.5)}/>` + [-48, -22, 6, 34, 54].map((x) => `<circle cx="${x}" cy="${f1(-52 - (1 - Math.abs(x) / 70) * 11)}" r="3.8" fill="#F8E2AE"/>`).join('') +
    `<path d="M -16 -116 Q 0 -138 16 -116 L 12 -104 L -12 -104 Z" fill="#B8843A" ${stk(4.5)}/><path d="M -44 -94 Q -8 -114 30 -104" fill="none" stroke="#FFF0C8" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`;
};
const capIsrC = (cor = '#7A5634') => `<path d="M -64 -16 C -72 -98 70 -102 62 -20 Q 0 -44 -64 -16 Z" fill="${cor}" ${stk(6)}/><path d="M -62 -26 Q 0 -52 60 -30" fill="none" stroke="${shade(cor, 0.7)}" stroke-width="7" stroke-linecap="round"/>`;
function capFilC(cor = '#B23A3A') {
  let g = '';
  for (let i = -4; i <= 4; i++) g += `<g transform="rotate(${i * 10} 0 -20)"><path d="M -6 -34 L -8 -108 Q 0 -118 8 -108 L 6 -34 Z" fill="#EFE5CF" ${stk(3.5)}/></g>`;
  return g + `<path d="M -66 -20 C -62 -48 60 -50 64 -22 L 62 -8 C 30 -28 -30 -28 -64 -6 Z" fill="${cor}" ${stk(5)}/>` + [-36, -12, 12, 36].map((x) => `<circle cx="${x}" cy="-28" r="4" fill="#E4B750"/>`).join('');
}

// ---------------------------------------------------------------------- o ator
// o: x, y, s, dir (1 olha para a direita, -1 para a esquerda), c (personagem), pose (ver POSE), rosto {…},
//    tipo: 'tunica' (curta, pernas de fora) | 'longa' | 'guerreiro' (couraça de escamas) | 'soldado' (colete de couro)
//    medidas: alt (multiplica as pernas e o tronco), larg (ombros), cab (tamanho da cabeça)
//    propN / propT: (x, y, ângulo do antebraço) => svg na mão da frente / de trás; propAtras: o objeto fica atrás da luva
//    extra: { costas, cintura, cabeca } svg a mais; sombra: false tira a sombra do chão; costas: true = visto de costas
function ator(o) {
  const c = o.c, s = o.s || 1, dir = o.dir || 1, P = o.pose || POSE.pe;
  // vida: quem está parado nunca fica congelado (peso que muda de leve, cabeça que acompanha) e todo mundo pisca
  const sem = (o.x || 0) * 0.013 + (o.id ? o.id.charCodeAt(0) : 0), vivo = o.vivo === false ? 0 : 1;
  const tp = (AGORA + sem * 1.7) % (3.1 + (sem % 1.9)), piscaSo = tp < 0.14 ? Math.sin((tp / 0.14) * Math.PI) : 0;
  const rosto = { cabelo: P.cabelo || 0, ...(o.rosto || {}), piscar: Math.max((o.rosto && o.rosto.piscar) || 0, piscaSo * vivo) };
  const alt = o.alt || 1, larg = o.larg || 1, kc = o.cab || 1, tipo = o.tipo || 'tunica';
  const COXA = 104 * alt, CANELA = 104 * alt, TRONCO = 150 * alt, BR1 = 78 * alt * (o.braco || 1), BR2 = 76 * alt * (o.braco || 1);
  const fem = o.fem ? 1 : 0;                              // corpo de mulher: ombro e braço finos, cintura alta e marcada, saia aberta
  const wPerna = 30 * larg, wBraco = 25 * larg * (fem ? 0.82 : 1);
  const q = P.quadril || [0, 0], HIP = [q[0], -(COXA + CANELA) * 0.985 - 14 + q[1]];
  const resp = o.resp === false ? 0 : Math.sin(AGORA * 1.9 + (o.x || 0) * 0.013) * 1.8 * alt;
  const tr = (P.tronco || 0) + Math.sin(AGORA * 0.9 + sem) * 0.7 * vivo, up = rot2(0, -TRONCO, tr), CH = [HIP[0] + up[0], HIP[1] + up[1] + resp];           // base do pescoço
  const om = 34 * larg * (fem ? 0.8 : 1), OMB_N = [CH[0] - om * 0.75, CH[1] + 20], OMB_T = [CH[0] + om * 0.95, CH[1] + 18];
  const robe = c.robe, sombraRobe = shade(robe, 0.78);
  // pernas
  const perna = (pe, hx) => { const alvo = [pe[0], -14 + pe[1]]; const r = ik2(hx, HIP[1], alvo[0], alvo[1], COXA, CANELA, -1); return { j: r.j, t: r.t, ang: pe[2] || 0, h: [hx, HIP[1]] }; };
  const LN = perna(P.peN || [-22, 0, 0], HIP[0] - 12 * larg), LT = perna(P.peT || [26, 0, 0], HIP[0] + 14 * larg);
  const pele = c.skin, calca = o.pernaCor || pele;
  const ksap = Math.min(1.5, wPerna / 30), solaC = shade(c.shoe || '#5A3A22', 0.62);
  const sapato = (L) => `<g transform="translate(${f1(L.t[0])} ${f1(L.t[1])}) rotate(${f1(L.ang)}) scale(${r3(ksap)} 1)"><path d="M -20 -17 L 14 -17 Q 16 -9 27 -6 Q 47 -2 47 8 Q 47 14 39 14 L -14 14 Q -24 14 -23 3 Z" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/><path d="M -20 10 L 44 10" stroke="${solaC}" stroke-width="5" stroke-linecap="round"/></g>`;
  const fimPerna = (L) => { const e = Math.max(0, (wPerna - 30) * 0.62), dx = L.j[0] - L.t[0], dy = L.j[1] - L.t[1], d = Math.hypot(dx, dy) || 1; return [L.t[0] + (dx / d) * e, L.t[1] + (dy / d) * e]; };
  const desPerna = (L, tras) => membro([L.h, L.j, fimPerna(L)], wPerna, tras ? shade(calca, 0.82) : calca) + (o.caneleira ? `<g transform="translate(${f1(L.t[0])} ${f1(L.t[1])}) rotate(${f1((Math.atan2(L.j[1] - L.t[1], L.j[0] - L.t[0]) * 180) / Math.PI + 90)})"><path d="M ${f1(-wPerna * 0.62)} -22 L ${f1(-wPerna * 0.55)} ${f1(-CANELA * 0.78)} Q 0 ${f1(-CANELA * 0.9)} ${f1(wPerna * 0.62)} ${f1(-CANELA * 0.78)} L ${f1(wPerna * 0.66)} -22 Z" fill="url(#dcBronze)" ${stk(5)}/><path d="M 4 -30 L 4 ${f1(-CANELA * 0.7)}" stroke="#FFF0C8" stroke-width="4" stroke-linecap="round" opacity="0.6"/></g>` : '') + sapato(L);
  // braços
  const braco = (B, S, ladoDobra) => {
    let J, T;
    if (B && B.to) { const r = ik2(S[0], S[1], B.to[0], B.to[1], BR1, BR2, B.dobra ?? ladoDobra); J = r.j; T = r.t; }
    else { const a = (B && B.ang) || [0, 10]; const u = rot2(0, BR1, -a[0]), v = rot2(0, BR2, -a[1]); J = [S[0] + u[0], S[1] + u[1]]; T = [J[0] + v[0], J[1] + v[1]]; }
    return { S, J, T, ang: (Math.atan2(T[1] - J[1], T[0] - J[0]) * 180) / Math.PI };
  };
  const AN = braco(P.brN, OMB_N, 1), AT = braco(P.brT, OMB_T, 1);
  const manga = c.sleeve || robe;
  const desBraco = (A, tras, prop, propAtras) => {
    const cm = tras ? shade(manga, 0.8) : manga, cp = tras ? shade(pele, 0.85) : pele;
    const meio = [lerp(A.J[0], A.T[0], 0.12), lerp(A.J[1], A.T[1], 0.12)];
    const p = prop ? prop(A.T[0], A.T[1], A.ang) : '';
    const luva = `<circle cx="${f1(A.T[0])}" cy="${f1(A.T[1])}" r="${f1(wBraco * 0.66)}" fill="${cp}" ${stk(5.5)}/>`;
    return membro([meio, A.T], wBraco * 0.86, cp) + (o.braceira ? membro([[lerp(A.J[0], A.T[0], 0.3), lerp(A.J[1], A.T[1], 0.3)], [lerp(A.J[0], A.T[0], 0.78), lerp(A.J[1], A.T[1], 0.78)]], wBraco * 0.95, '#B8843A', { sombra: false }) : '') +
      membro([A.S, A.J, meio], wBraco * 1.08, cm) + (propAtras ? p + luva : luva + p);
  };
  // tronco e roupa
  const kCin = fem ? 0.34 : 0.08, cintura = [HIP[0] + up[0] * kCin, HIP[1] + up[1] * kCin];
  const wq = (fem ? 31 : 46) * larg, wo = (fem ? 44 : 52) * larg;
  const barra = tipo === 'longa' ? COXA + CANELA * 0.7 : tipo === 'guerreiro' ? COXA * 0.72 : COXA * 0.92;
  // a barra acompanha as pernas: ponto da perna na altura da barra
  const naPerna = (L, d) => { const k = clamp(d / COXA); return d <= COXA ? [lerp(L.h[0], L.j[0], k), lerp(L.h[1], L.j[1], k)] : [lerp(L.j[0], L.t[0], (d - COXA) / CANELA), lerp(L.j[1], L.t[1], (d - COXA) / CANELA)]; };
  const bN = naPerna(LN, barra), bT = naPerna(LT, barra);
  const bxF = Math.max(bN[0], bT[0]) + wPerna * 0.9 + (tipo === 'longa' ? 14 + fem * 16 : 6), bxB = Math.min(bN[0], bT[0]) - wPerna * 0.9 - (tipo === 'longa' ? 14 + fem * 16 : 6);
  const by = Math.max(bN[1], bT[1], HIP[1] + barra * 0.8) + 6, vento = ((o.vento || 0) + (P.vento || 0)) * 16;
  const nx = rot2(1, 0, tr);       // eixo "frente" do tronco
  const oF = [CH[0] + nx[0] * wo, CH[1] + nx[1] * wo + 16], oB = [CH[0] - nx[0] * wo * 0.9, CH[1] - nx[1] * wo * 0.9 + 18];
  const qF = [cintura[0] + wq, cintura[1]], qB = [cintura[0] - wq, cintura[1]];
  const corpoD = `M ${f1(oB[0])} ${f1(oB[1])} Q ${f1(CH[0])} ${f1(CH[1] - 6)} ${f1(oF[0])} ${f1(oF[1])} Q ${f1(qF[0] + 10)} ${f1(lerp(oF[1], qF[1], 0.55))} ${f1(qF[0])} ${f1(qF[1])} Q ${f1(lerp(qF[0], bxF, 0.7))} ${f1(lerp(qF[1], by, 0.5))} ${f1(bxF)} ${f1(by)} Q ${f1((bxF + bxB) / 2 - vento)} ${f1(by + 12)} ${f1(bxB - vento)} ${f1(by - 2)} Q ${f1(lerp(qB[0], bxB, 0.6) - vento * 0.4)} ${f1(lerp(qB[1], by, 0.5))} ${f1(qB[0])} ${f1(qB[1])} Q ${f1(qB[0] - 6)} ${f1(lerp(oB[1], qB[1], 0.5))} ${f1(oB[0])} ${f1(oB[1])} Z`;
  let corpo = `<path d="${corpoD}" fill="${robe}" ${stk(6)}/>`;
  const cid = 'dcc' + (o.id || Math.round(o.x * 7 + o.y * 3 + s * 100));
  let det = '';
  if (tipo === 'guerreiro') {
    // couraça de escamas do ombro até o quadril, saiote de tiras
    det += `<path d="M ${f1(oB[0] - 4)} ${f1(oB[1] - 4)} Q ${f1(CH[0])} ${f1(CH[1] - 12)} ${f1(oF[0] + 4)} ${f1(oF[1] - 4)} L ${f1(qF[0] + 6)} ${f1(qF[1] + 10)} L ${f1(qB[0] - 6)} ${f1(qB[1] + 10)} Z" fill="url(#dcEscamas)" ${stk(5.5)}/>`;
    for (let i = 0; i < 5; i++) { const k = i / 4, x0 = lerp(qB[0] - 4, qF[0] - 14, k), x1 = lerp(bxB - vento + 4, bxF - 22, k); det += `<path d="M ${f1(x0)} ${f1(qF[1] + 8)} L ${f1(x0 + 20)} ${f1(qF[1] + 8)} L ${f1(x1 + 22)} ${f1(by - 4)} L ${f1(x1)} ${f1(by - 4)} Z" fill="${i % 2 ? '#7A4A2A' : '#8E5A34'}" ${stk(4)}/>`; }
    det += `<path d="M ${f1(qB[0] - 8)} ${f1(qB[1] - 4)} L ${f1(qF[0] + 8)} ${f1(qF[1] - 4)} L ${f1(qF[0] + 8)} ${f1(qF[1] + 14)} L ${f1(qB[0] - 8)} ${f1(qB[1] + 14)} Z" fill="#5A3A22" ${stk(4.5)}/><circle cx="${f1(cintura[0] + 12)}" cy="${f1(cintura[1] + 5)}" r="9" fill="url(#dcBronze)" ${stk(3.5)}/>`;
  } else {
    // dobras da túnica e a faixa na cintura
    det += `<path d="M ${f1(lerp(qB[0], qF[0], 0.3))} ${f1(qF[1] + 14)} Q ${f1(lerp(bxB, bxF, 0.3) - vento * 0.6)} ${f1(lerp(qF[1], by, 0.6))} ${f1(lerp(bxB, bxF, 0.28) - vento * 0.8)} ${f1(by - 4)} M ${f1(lerp(qB[0], qF[0], 0.7))} ${f1(qF[1] + 14)} Q ${f1(lerp(bxB, bxF, 0.72) - vento * 0.5)} ${f1(lerp(qF[1], by, 0.6))} ${f1(lerp(bxB, bxF, 0.7) - vento * 0.7)} ${f1(by - 2)}" fill="none" stroke="${sombraRobe}" stroke-width="5" stroke-linecap="round"/>`;
    det += `<path d="M ${f1(CH[0] - 16)} ${f1(CH[1] + 10)} Q ${f1(CH[0] + 8)} ${f1(CH[1] + 44)} ${f1(CH[0] + 30)} ${f1(CH[1] + 10)}" fill="none" stroke="${c.trim || sombraRobe}" stroke-width="6" stroke-linecap="round"/>`;
    if (tipo === 'soldado') det += `<path d="M ${f1(oB[0] + 4)} ${f1(oB[1] + 8)} Q ${f1(CH[0])} ${f1(CH[1])} ${f1(oF[0] - 4)} ${f1(oF[1] + 8)} L ${f1(qF[0] + 2)} ${f1(qF[1] - 6)} L ${f1(qB[0] - 2)} ${f1(qB[1] - 6)} Z" fill="${o.colete || '#8A6440'}" ${stk(5)}/><path d="M ${f1(lerp(oB[0], qB[0], 0.45))} ${f1(lerp(oB[1], qB[1], 0.45))} L ${f1(lerp(oF[0], qF[0], 0.45))} ${f1(lerp(oF[1], qF[1], 0.45))}" stroke="${shade(o.colete || '#8A6440', 0.7)}" stroke-width="5"/>`;
    det += `<path d="M ${f1(qB[0] - 5)} ${f1(qB[1] - 8)} L ${f1(qF[0] + 5)} ${f1(qF[1] - 8)} L ${f1(qF[0] + 6)} ${f1(qF[1] + 12)} L ${f1(qB[0] - 6)} ${f1(qB[1] + 12)} Z" fill="${c.sash || '#7A5634'}" ${stk(4.5)}/>`;
  }
  corpo += det + (o.extra && o.extra.cintura ? o.extra.cintura(cintura, { HIP, CH, oF, oB, qF, qB }) : '');
  corpo += `<clipPath id="${cid}"><path d="${corpoD}"/></clipPath><g clip-path="url(#${cid})"><rect x="${f1(Math.min(oB[0], bxB) - 30)}" y="${f1(CH[1] - 20)}" width="${f1(Math.max(oF[0], bxF) - Math.min(oB[0], bxB) + 60)}" height="${f1(by - CH[1] + 60)}" fill="url(#dcLuzCorpo)"/></g>`;
  // cabeça
  const hd = (c.cabeca || cabecaC)(c, rosto), HC = [CH[0] + up[0] * 0.02 + (P.cabX || 0), CH[1] - 54 * kc];
  const hg = (inner) => `<g transform="translate(${f1(HC[0])} ${f1(HC[1])}) rotate(${f1((P.cab || 0) + tr * 0.5 + Math.sin(AGORA * 0.7 + sem * 2.3) * 1.1 * vivo)} 0 ${f1(50 * kc)}) scale(${r3(kc)})">${inner}</g>`;
  const pescoco = membro([[CH[0], CH[1] + 8], [HC[0], HC[1] + 34 * kc]], 30 * larg, shade(pele, 0.9), { sombra: false });
  const ombreira = tipo === 'guerreiro' ? `<ellipse cx="${f1(OMB_N[0] - 4)}" cy="${f1(OMB_N[1] - 4)}" rx="${f1(21 * larg)}" ry="${f1(15 * larg)}" fill="url(#dcBronze)" ${stk(5)}/>` : '';
  const ombreiraT = tipo === 'guerreiro' ? `<ellipse cx="${f1(OMB_T[0] + 2)}" cy="${f1(OMB_T[1] - 4)}" rx="${f1(18 * larg)}" ry="${f1(14 * larg)}" fill="#9A6A2A" ${stk(5)}/>` : '';
  const ex = o.extra || {};
  let g = '';
  g += ex.costas ? ex.costas({ HIP, CH, OMB_N, OMB_T }) : '';
  g += desBraco(AT, true, o.propT, o.propAtras) + ombreiraT;
  g += desPerna(LT, true) + desPerna(LN, false);
  g += pescoco + corpo;
  g += hg(hd.tras + hd.frente + (ex.cabeca || ''));
  g += desBraco(AN, false, o.propN, o.propAtras) + ombreira;
  g += ex.frente ? ex.frente({ HIP, CH, AN, AT }) : '';
  const som = o.sombra === false ? '' : `<ellipse cx="${f1(o.x + (o.sombraDx || 0))}" cy="${f1(o.y + 4 * s)}" rx="${f1(120 * s * larg * (o.sombraK || 1))}" ry="${f1(22 * s)}" fill="url(#dcSombra)"/>`;
  if (o.id) ULT[o.id] = { cab: [o.x + dir * HC[0] * s, o.y + HC[1] * s], peito: [o.x + dir * CH[0] * s, o.y + (CH[1] + 60) * s], maoN: [o.x + dir * AN.T[0] * s, o.y + AN.T[1] * s], maoT: [o.x + dir * AT.T[0] * s, o.y + AT.T[1] * s], cint: [o.x + dir * cintura[0] * s, o.y + cintura[1] * s] };
  const giro = o.rot ? ` rotate(${f1(o.rot)} ${f1(o.rx || 0)} ${f1(o.ry || 0)})` : '';
  return som + `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3(s * dir * (1 - (P.esticar || 0) * 0.7))} ${r3(s * (1 + (P.esticar || 0)))})${giro}">${g}</g>`;
}
// ponto do ator no quadro
const ULT = {};
const doAtor = (o, px, py) => [o.x + (o.dir || 1) * px * (o.s || 1), o.y + py * (o.s || 1)];

// ---------------------------------------------------------------------- objetos na mão (x, y, ângulo do antebraço)
const lancaC = (o = {}) => (x, y) => {
  const ang = o.ang || 0, emb = o.emb ?? 190, cima = o.cima ?? 420, g1 = o.grossa ? 26 : 17, g2 = o.grossa ? 14 : 8, L = o.grossa ? 96 : 60;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><line x1="0" y1="${emb}" x2="0" y2="${-cima}" stroke="${OL}" stroke-width="${g1}" stroke-linecap="round"/><line x1="0" y1="${emb}" x2="0" y2="${-cima}" stroke="#7A5634" stroke-width="${g2}" stroke-linecap="round"/><line x1="${-g2 * 0.2}" y1="${emb - 6}" x2="${-g2 * 0.2}" y2="${-cima}" stroke="#A47A50" stroke-width="${f1(g2 * 0.3)}" stroke-linecap="round"/>` +
    `<path d="M ${-g2 * 1.5} ${-cima + 8} Q ${-g2 * 1.9} ${-cima - L * 0.45} 0 ${-cima - L} Q ${g2 * 1.9} ${-cima - L * 0.45} ${g2 * 1.5} ${-cima + 8} Z" fill="url(#dcFerro)" ${stk(5)}/><path d="M 0 ${-cima + 2} L 0 ${-cima - L * 0.8}" stroke="#5A6068" stroke-width="3"/></g>`;
};
const cajadoC = (o = {}) => (x, y) => {
  const ang = o.ang || 0, emb = o.emb ?? 190, cima = o.cima ?? 250;
  const d = `M 0 ${emb} L 0 ${-cima} C 0 ${-cima - 60} 60 ${-cima - 60} 56 ${-cima - 12}`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="${d}" fill="none" stroke="${OL}" stroke-width="21" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#8A6440" stroke-width="10" stroke-linecap="round"/></g>`;
};
// atiradeira (17:40): as duas cordas da mão até o couro; ang = direção das cordas (0 = para baixo, no quadro); borrao = arco do giro
const atiradeiraC = (ang = 0, pedra = true, len = 120, dir = 1) => (x, y) => {
  const r = radC(ang) * dir, ex = x + Math.sin(r) * len, ey = y + Math.cos(r) * len, nx = Math.cos(r) * 7, ny = -Math.sin(r) * 7;
  return `<path d="M ${f1(x)} ${f1(y)} L ${f1(ex - nx)} ${f1(ey - ny)} M ${f1(x)} ${f1(y)} L ${f1(ex + nx)} ${f1(ey + ny)}" stroke="${OL}" stroke-width="6.5" stroke-linecap="round"/><path d="M ${f1(x)} ${f1(y)} L ${f1(ex - nx)} ${f1(ey - ny)} M ${f1(x)} ${f1(y)} L ${f1(ex + nx)} ${f1(ey + ny)}" stroke="#8A6440" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="17" ry="11" transform="rotate(${f1((-r * 180) / Math.PI)} ${f1(ex)} ${f1(ey)})" fill="#8A6440" ${stk(4)}/>` + (pedra ? pedraC(ex, ey - 2, 0.5) : '');
};
// pedra lisa do riacho
const pedraC = (x, y, s = 1, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s)})"><ellipse rx="24" ry="17" fill="#A9A49A" ${stk(4.5 / Math.max(0.5, s))}/><path d="M -14 4 Q 0 14 16 5" fill="none" stroke="#7E796F" stroke-width="4" stroke-linecap="round"/><ellipse cx="-7" cy="-6" rx="9" ry="4.5" fill="#fff" opacity="0.6"/></g>`;
// bolsa de pastor a tiracolo: fundo (no corpo) e a frente (por cima da mão que entra)
const bolsaC = (abre = 0) => (cint, K) => `<path d="M ${f1(K.oB[0] + 14)} ${f1(K.oB[1] + 4)} L ${f1(cint[0] + 34)} ${f1(cint[1] + 20)}" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M ${f1(K.oB[0] + 14)} ${f1(K.oB[1] + 4)} L ${f1(cint[0] + 34)} ${f1(cint[1] + 20)}" stroke="#7A5634" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M ${f1(cint[0] - 6)} ${f1(cint[1] + 14)} L ${f1(cint[0] + 66)} ${f1(cint[1] + 14)} Q ${f1(cint[0] + 76)} ${f1(cint[1] + 70)} ${f1(cint[0] + 52)} ${f1(cint[1] + 90)} Q ${f1(cint[0] + 30)} ${f1(cint[1] + 100)} ${f1(cint[0] + 8)} ${f1(cint[1] + 90)} Q ${f1(cint[0] - 16)} ${f1(cint[1] + 70)} ${f1(cint[0] - 6)} ${f1(cint[1] + 14)} Z" fill="#8A6440" ${stk(5)}/>` +
  `<path d="M ${f1(cint[0] - 8)} ${f1(cint[1] + 16)} Q ${f1(cint[0] + 30)} ${f1(cint[1] + 44 - abre * 18)} ${f1(cint[0] + 68)} ${f1(cint[1] + 16)}" fill="#9C7350" ${stk(4.5)}/>`;

// ---------------------------------------------------------------------- personagens prontos
// Davi: rapaz ruivo, de túnica curta de pastor e bolsa a tiracolo
function daviC(o) {
  return ator({ id: 'dv', tipo: 'tunica', alt: 0.86, cab: 1.12, larg: 0.92, ...o, c: { ...DAVI_C, rubor: true, ...[{}, { skin: '#F2B580', hair: '#CC4A1E', robe: '#F4E6C2', sash: '#B4432A', trim: '#B4432A', shoe: '#7A4A28', iris: '#4E7A3A' }, { skin: '#F2B580', hair: '#CC4A1E', robe: '#E3A83C', sash: '#8E2F22', trim: '#8E2F22', shoe: '#7A4A28', iris: '#4E7A3A' }, { skin: '#F0C49A', hair: '#C4502A', robe: '#2F8F8C', sash: '#F0C23C', trim: '#F0C23C', shoe: '#7A4A28', iris: '#6B4226' }][EST.cor], ...(o.c || {}) }, extra: { cintura: o.bolsa === false ? null : bolsaC(o.bolsaAbre || 0), ...(o.extra || {}) } });
}
// Golias: muito mais alto, ombros largos, cabeça pequena para o corpo; capacete, couraça de escamas, caneleiras, espada na bainha
function goliasC(o) {
  const giro = (o.rosto && o.rosto.giro) ?? 0.5;
  const bainhaC = (cint) => (o.semBainha ? '' : `<g transform="translate(${f1(cint[0] - 30)} ${f1(cint[1] + 6)}) rotate(24)"><rect x="-11" y="0" width="22" height="150" rx="9" fill="#5A3A22" ${stk(4.5)}/><rect x="-11" y="118" width="22" height="32" rx="9" fill="url(#dcBronze)" ${stk(3.5)}/>` + (o.semEspada ? '' : `<rect x="-24" y="-12" width="48" height="14" rx="6" fill="url(#dcBronze)" ${stk(4)}/><rect x="-6" y="-52" width="12" height="42" rx="5" fill="#4A2E1C" ${stk(4)}/><circle cx="0" cy="-56" r="9" fill="url(#dcBronze)" ${stk(3.5)}/>`) + `</g>`);
  const dardo = ({ CH, HIP }) => `<g transform="translate(${f1(CH[0] - 30)} ${f1(CH[1] + 60)}) rotate(-32)"><line x1="0" y1="150" x2="0" y2="-230" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="0" y1="150" x2="0" y2="-230" stroke="#B8843A" stroke-width="8" stroke-linecap="round"/><path d="M -11 -224 L 0 -280 L 11 -224 Z" fill="url(#dcBronze)" ${stk(4.5)}/></g>`;
  return ator({ id: 'gl', tipo: 'guerreiro', alt: 1.5, larg: 1.62, cab: 1.5, braco: 0.92, caneleira: true, braceira: true, pernaCor: '#B37B50', sombraK: 1.5, ...o, c: { ...GOLIAS, skin: '#C08A5C', beardLen: 14, ...(EST.cor ? { skin: EST.cen ? '#BE8E66' : '#C98752', robe: '#8E2B22', sleeve: '#74231C', trim: '#E2B24A' } : {}), ...(o.c || {}) },
    rosto: { sobr: [0.8, 0], ...(o.rosto || {}) }, extra: { costas: o.semDardo ? null : dardo, cintura: bainhaC, cabeca: o.semElmo ? '' : elmoGoliasC(giro) + (o.naTesta ? o.naTesta(giro) : ''), ...(o.extra || {}) } });
}
function soldadoIsrC(o, i = 0) {
  return ator({ id: 'si' + i, tipo: 'soldado', colete: ['#8A6440', '#7A5634', '#9C7350'][i % 3], alt: 0.98 + (i % 3) * 0.03, ...o, c: { ...ISR(i), ...(o.c || {}) }, extra: { cabeca: capIsrC(['#7A5634', '#6B4A33', '#8A6440'][i % 3]), ...(o.extra || {}) } });
}
function soldadoFilC(o, i = 0) {
  return ator({ id: 'sf' + i, tipo: 'guerreiro', alt: 1.02, larg: 1.05, ...o, c: { ...FIL(i), ...(o.c || {}) }, extra: { cabeca: capFilC(['#B23A3A', '#2F5E7A', '#E4B750'][i % 3]), ...(o.extra || {}) } });
}

// ---------------------------------------------------------------------- cenário em camadas
// camada de mundo: k = quanto ela anda com a câmera (0 = céu parado, 1 = o chão dos atores, >1 = primeiro plano)
const camada = (k, svg, filtro) => ({ k, svg, filtro });
// camada dos atores (no chão, k = 1)
const atores = (svg) => camada(1, svg, EST.cor && !EST.cen ? 'dcViva' : undefined);
// monta as camadas para a câmera olhando o ponto (cx, cy) do mundo com zoom z; treme = [dx, dy]
function filmar(camadas, cx, cy, z, treme = [0, 0]) {
  let s = '';
  cx += (Math.sin(AGORA * 0.83) * 3.2 + Math.sin(AGORA * 2.1) * 1.1) / z; cy += (Math.cos(AGORA * 0.67) * 2.4 + Math.sin(AGORA * 1.7) * 0.9) / z; z *= 1 + Math.sin(AGORA * 0.5) * 0.004;
  for (const L of camadas) {
    if (!L || !L.svg) continue;
    const zk = 1 + (z - 1) * Math.min(1.25, L.k), px = 960 + (cx - 960) * L.k, py = 540 + (cy - 540) * L.k;
    s += `<g transform="translate(${f1(960 + treme[0] * L.k)} ${f1(540 + treme[1] * L.k)}) scale(${r3(zk)}) translate(${f1(-px)} ${f1(-py)})"${L.filtro ? ` filter="url(#${L.filtro})"` : ''}>${L.svg}</g>`;
  }
  return s;
}
// acabamento: vinheta, luz quente do sol e a sombra debaixo da legenda
const raiosC = (sol) => { let s = ''; for (let i = 0; i < 5; i++) { const a = 90 + (i - 2) * 24 + Math.sin(AGORA * 0.21 + i * 1.9) * 5 + (sol[0] > 960 ? 26 : -26), w = 7 + (i % 2) * 5, op = (0.3 + 0.1 * Math.sin(AGORA * 0.5 + i * 2.3)) * (EST.cor ? 0.55 : 1); s += `<path transform="translate(${f1(sol[0])} ${f1(sol[1])}) rotate(${f1(a - 90)})" d="M 0 0 L ${f1(-Math.tan(radC(w)) * 1700)} 1700 L ${f1(Math.tan(radC(w)) * 1700)} 1700 Z" fill="url(#dcRaio)" opacity="${r3(op)}"/>`; } return `<g filter="url(#dcBlur10)" style="mix-blend-mode:screen">${s}</g>`; };
const acabar = (svg, o = {}) => ({ svg: BONECO_DEFS + CINE_DEFS + (EST.cen ? `<g filter="url(#dcFunda)">${svg}</g>` : svg) + (o.sol && o.raios !== false ? raiosC(o.sol) + `<rect x="0" y="0" width="1920" height="1080" fill="url(#${o.sol[0] < 960 ? 'dcFriaE' : 'dcFriaD'})" style="mix-blend-mode:multiply"/>` : '') + (o.sol ? `<circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="${o.sol[2] || 900}" fill="url(#dcSol)" opacity="${(o.sol[3] ?? 0.5) * (EST.cen ? 0.25 : EST.cor ? 0.45 : 1)}" style="mix-blend-mode:screen"/>` : '') +
  `<rect x="0" y="0" width="${W}" height="${H}" fill="${o.tom || '#F2B66A'}" opacity="${o.tomOp ?? 0.1}" style="mix-blend-mode:soft-light"/><rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="url(#dcVig)" opacity="${o.vig ?? 0.9}"/>` + (o.barras ? `<rect x="0" y="0" width="${W}" height="${f1(o.barras)}" fill="#0B0708"/><rect x="0" y="${f1(H - o.barras)}" width="${W}" height="${f1(o.barras)}" fill="#0B0708"/>` : ''), html: '' });

const _cache = {};
const memo = (k, f) => (_cache[k] ??= f());
// serras ao longe, em três tons, cada vez mais claras (névoa)
function serras(seed, y0, amp, cor, x0 = -2600, x1 = 4600) {
  const r = rng(seed); let d = `M ${x0} 1400 L ${x0} ${y0}`; let x = x0, y = y0;
  while (x < x1) { const dx = 180 + r() * 260, ny = y0 - r() * amp; d += ` Q ${f1(x + dx * 0.5)} ${f1(Math.min(y, ny) - r() * amp * 0.35)} ${f1(x + dx)} ${f1(ny)}`; x += dx; y = ny; }
  return `<path d="${d} L ${x1} 1400 Z" fill="${cor}"/>`;
}
// soldadinho ao longe (fileira na crista): corpo, cabeça, lança e um ponto de brilho
function tropaLonge(x0, x1, yf, n, seed, lado, o = {}) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, (i + r() * 0.7) / n), y = yf(x) + r() * 10, h = (o.h || 46) * (0.9 + r() * 0.25);
    const cor = lado ? ['#3E5A72', '#6E3A30', '#4A4F66'][i % 3] : ['#6E5E46', '#7A6A4E', '#5E5240'][i % 3];
    const dx = o.dx ? o.dx(i) : 0, pula = o.pulo ? Math.abs(Math.sin(o.pulo + i * 1.7)) * 6 : 0;
    s += `<g transform="translate(${f1(x + dx)} ${f1(y - pula)})"><line x1="${lado ? -9 : 9}" y1="${f1(-h * 0.2)}" x2="${f1((lado ? -9 : 9) + (o.inclina || 0))}" y2="${f1(-h * 1.75)}" stroke="#3A2A22" stroke-width="2.6"/><path d="M ${-h * 0.2} 0 L ${-h * 0.17} ${f1(-h * 0.62)} Q 0 ${f1(-h * 0.78)} ${h * 0.17} ${f1(-h * 0.62)} L ${h * 0.2} 0 Z" fill="${cor}" stroke="#2A1D18" stroke-width="2.5"/><circle cx="0" cy="${f1(-h * 0.82)}" r="${f1(h * 0.19)}" fill="${lado ? '#C9A45A' : '#8A6440'}" stroke="#2A1D18" stroke-width="2.5"/><circle cx="${lado ? -6 : 6}" cy="${f1(-h * 0.28)}" r="${f1(h * 0.16)}" fill="${lado ? '#B8873E' : '#7A5634'}" stroke="#2A1D18" stroke-width="2.2"/></g>`;
  }
  return s;
}
// perfil das duas colinas do vale de Elá (mundo: Israel à esquerda, filisteus à direita; o fundo do vale em y ~ 690)
const morroE = (x) => 380 + 300 * E.sine(clamp((x + 700) / 1500));
const morroD = (x) => 380 + 300 * E.sine(clamp((2620 - x) / 1500));
const cristaC = (f, x0, x1, base = 1500, passo = 50) => { let d = `M ${x0} ${base}`; for (let x = x0; x <= x1; x += passo) d += ` L ${x} ${f1(f(x))}`; return d + ` L ${x1} ${base} Z`; };
// chão com textura: faixas de terra, pedrinhas, tufos de capim seco; horizonte em hz
function terreno(seed, hz, o = {}) {
  const r = rng(seed); let s = `<rect x="-3000" y="${hz - 110}" width="8000" height="112" fill="url(#dcChaoTopo)"/><rect x="-3000" y="${hz}" width="8000" height="1600" fill="url(#dcChao)"/>`;
  for (let i = 0; i < 26; i++) { const y = hz + 20 + Math.pow(r(), 1.6) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, w = 160 + r() * 420 * (0.4 + k); s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w * 0.5)} ${f1(-6 - r() * 8)} ${f1(w)} 0" fill="none" stroke="${r() > 0.5 ? '#B99C6A' : '#E4D2A8'}" stroke-width="${f1(3 + k * 5)}" stroke-linecap="round" opacity="${f1(0.35 + r() * 0.3)}"/>`; }
  for (let i = 0; i < (o.pedras ?? 34); i++) { const y = hz + 30 + Math.pow(r(), 1.4) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, w = 8 + k * 26 * (0.5 + r()); s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(w * 0.55)}" fill="${['#A49A88', '#B6AB96', '#8E8676'][i % 3]}" stroke="${OL}" stroke-width="${f1(1.6 + k * 2.4)}"/><ellipse cx="${f1(x + w * 0.2)}" cy="${f1(y + w * 0.6)}" rx="${f1(w * 1.1)}" ry="${f1(w * 0.22)}" fill="#3A2A1E" opacity="0.16"/>`; }
  for (let i = 0; i < (o.tufos ?? 30); i++) { const y = hz + 24 + Math.pow(r(), 1.3) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, h = 10 + k * 34; let t = ''; for (let j = -2; j <= 2; j++) t += `M 0 0 Q ${f1(j * h * 0.22)} ${f1(-h * 0.6)} ${f1(j * h * 0.42 + (o.vento || 0) * h * 0.2)} ${f1(-h * (1 - Math.abs(j) * 0.15))} `; s += `<path transform="translate(${f1(x)} ${f1(y)})" d="${t}" fill="none" stroke="${['#8C8A52', '#A39A5A', '#77774A'][i % 3]}" stroke-width="${f1(2.2 + k * 3)}" stroke-linecap="round"/>`; }
  return s;
}
// o riacho no fundo do vale (17:40)
const riachoC = () => `<path d="M -1600 742 C -900 720 -300 770 300 744 C 800 722 1100 772 1700 748 C 2300 726 2900 770 3600 744 L 3600 776 C 2900 804 2300 760 1700 784 C 1100 808 800 756 300 780 C -300 806 -900 754 -1600 778 Z" fill="#8FB6C8" ${stk(3.5)}/><path d="M -900 752 q 200 -10 380 6 M 200 762 q 260 -14 520 4 M 1500 764 q 240 -12 460 2 M 2500 756 q 200 -8 400 6" fill="none" stroke="#E4F1F5" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`;
// o vale de Elá em camadas. o: sol [x, y], tropas (padrão sim), fuga (0..1: os filisteus correm), grito (Israel avança), foco: 'perto' desfoca o fundo
function valeC(t, o = {}) {
  const sol = o.sol || [1480, 250], desf = o.foco === 'perto';
  LADO_SOL = sol[0] < 960 ? -1 : 1;
  const L = [];
  L.push(camada(0, `<rect x="-3000" y="-2000" width="8000" height="3400" fill="url(#${o.ceu || 'dcCeu'})"/>`));
  L.push(camada(0.04, `<circle cx="${sol[0]}" cy="${sol[1]}" r="620" fill="url(#dcSol)"/><circle cx="${sol[0]}" cy="${sol[1]}" r="46" fill="#FFFBEA"/>` + memo('nuv', () => [[300, 150, 1.5], [1100, 90, 1.1], [1900, 210, 1.7], [-500, 240, 1.2], [2700, 130, 1.3]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="0.85"><ellipse cx="0" cy="0" rx="150" ry="26" fill="#FFF8E8"/><ellipse cx="-60" cy="-16" rx="80" ry="24" fill="#FFF8E8"/><ellipse cx="50" cy="-22" rx="96" ry="30" fill="#FFFDF4"/></g>`).join(''))));
  L.push(camada(0.1, memo('serra1', () => serras(11, 520, 110, '#B9B7C6') + serras(12, 570, 80, '#C9C1BE')), desf ? 'dcBlur5' : null));
  L.push(camada(0.22, memo('serra2', () => serras(13, 610, 70, '#C4B49A') + `<rect x="-3000" y="560" width="8000" height="200" fill="url(#dcNevoa)" opacity="0.7"/>`), desf ? 'dcBlur5' : null));
  // as duas colinas com os exércitos (17:3)
  const fuga = o.fuga || 0, grito = o.grito || 0;
  const tropas = o.tropas === false ? '' : (o.parado === false || fuga || grito ? null : memo('tropas', () => 0)) || '';
  const tr = o.tropas === false ? '' :
    tropaLonge(-900, 560, morroE, 44, 5, 0, { h: 30, dx: grito ? (i) => grito * (300 + i * 14) : null, pulo: grito ? t * 9 : 0, inclina: grito ? 18 : 0 }) + tropaLonge(-940, 520, (x) => morroE(x) + 20, 40, 6, 0, { h: 34, dx: grito ? (i) => grito * (340 + i * 16) : null, pulo: grito ? t * 9 + 1 : 0, inclina: grito ? 20 : 0 }) +
    tropaLonge(1400, 2860, morroD, 44, 7, 1, { h: 30, dx: fuga ? (i) => fuga * (260 + i * 22) : null, pulo: fuga ? t * 11 : 0 }) + tropaLonge(1440, 2900, (x) => morroD(x) + 20, 40, 8, 1, { h: 34, dx: fuga ? (i) => fuga * (300 + i * 24) : null, pulo: fuga ? t * 11 + 2 : 0 });
  const tendasE = memo('tendasE', () => [[-760, 0.5], [-520, 0.42], [-1050, 0.56]].map(([x, s]) => tent(x, morroE(x) + 4, s, '#E2D2B0', '#BBA680', '#7A5634', OL)).join(''));
  const tendasD = memo('tendasD', () => [[2700, 0.5], [2460, 0.42], [2980, 0.56]].map(([x, s]) => tent(x, morroD(x) + 4, s, '#D2BEA6', '#A8927C', '#B23A3A', OL)).join(''));
  L.push(camada(0.55, tendasE + tendasD + `<path d="${cristaC(morroE, -2600, 960)}" fill="#C2AC7C" ${stk(5)}/><path d="${cristaC(morroD, 960, 4600)}" fill="#BCA474" ${stk(5)}/>` +
    memo('moitas', () => { const r = rng(40); let s = ''; for (let i = 0; i < 26; i++) { const lado = i % 2, x = lado ? 1300 + r() * 2200 : -1500 + r() * 2200, y = (lado ? morroD(x) : morroE(x)) + 50 + r() * 200; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(22 + r() * 26)}" ry="${f1(10 + r() * 8)}" fill="${['#8E8A5C', '#9A9862', '#7E7C52'][i % 3]}" stroke="${OL}" stroke-width="2.5" opacity="0.9"/>`; } return s; }) + tr +
    `<rect x="-3000" y="600" width="8000" height="140" fill="url(#dcNevoa)" opacity="0.55"/>`, desf ? 'dcBlur5' : null));
  // o fundo do vale
  L.push(camada(1, memo('terreno' + (o.semRiacho ? 0 : 1), () => terreno(21, 690, {}) + (o.semRiacho ? '' : riachoC())), null));
  return L;
}
// primeiro plano desfocado (pedras e capim nas bordas do quadro), para dar profundidade
const primeiroPlano = (seed = 3, o = {}) => camada(o.k || 1.5, memo('pp' + seed, () => { const r = rng(seed); let s = ''; for (let i = 0; i < 7; i++) { const x = -900 + i * 620 + r() * 300, y = 1150 + r() * 60, w = 120 + r() * 160; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(w * 0.55)}" fill="#6E5E48"/>`; for (let j = 0; j < 7; j++) s += `<path d="M ${f1(x + w + j * 16)} ${f1(y + 40)} q ${f1(-10 + j * 6)} ${f1(-120 - r() * 90)} ${f1(-30 + j * 14)} ${f1(-200 - r() * 80)}" fill="none" stroke="#6A6A3C" stroke-width="12" stroke-linecap="round"/>`; } return s; }), 'dcBlur10');
// poeira: n nuvens que sobem e abrem a partir de (x, y), de t0 em diante
function poC(t, t0, x, y, o = {}) {
  const n = o.n || 6, dur = o.dur || 1.4, R = o.r || 60, r = rng(o.seed || 1); let s = '';
  for (let i = 0; i < n; i++) {
    const a0 = r(), b0 = r(), c0 = r(), p = prog(t, t0 + i * 0.03, t0 + dur * (0.7 + c0 * 0.5));
    if (p <= 0 || p >= 1) continue;
    const e = E.out(p), dx = (a0 - 0.5) * 2 * (o.abre || 3) * R * e + (o.vx || 0) * e, dy = -b0 * R * 1.3 * e - (o.sobe || 0) * e;
    s += `<circle cx="${f1(x + dx)}" cy="${f1(y + dy)}" r="${f1(R * (0.5 + e * (0.9 + c0)))}" fill="url(#dcPo)" opacity="${r3((1 - p) * (o.op || 0.8))}"/>`;
  }
  return s;
}
// tremor de câmera que morre: amplitude a partir de t0
const tremer = (t, t0, amp = 22, dur = 0.7) => { const p = prog(t, t0, t0 + dur); if (t < t0 || p >= 1) return [0, 0]; const k = amp * Math.pow(1 - p, 2); return [Math.sin(t * 71) * k, Math.cos(t * 57) * k]; };

// ---------------------------------------------------------------------- mais personagens
const coroaC = () => `<path d="M -50 -52 L -56 -96 L -30 -76 L -12 -104 L 6 -78 L 26 -104 L 40 -76 L 60 -94 L 54 -50 Q 0 -70 -50 -52 Z" fill="url(#jzGold)" ${stk(5)}/><circle cx="-12" cy="-72" r="5" fill="#BB515E"/><circle cx="26" cy="-72" r="5" fill="#2383E2"/>`;
// capa presa nos ombros, caindo pelas costas até a canela
const capaC = (cor, vento = 0) => ({ CH, HIP }) => `<path d="M ${f1(CH[0] + 26)} ${f1(CH[1] + 12)} L ${f1(CH[0] - 44)} ${f1(CH[1] + 14)} C ${f1(CH[0] - 84 - vento * 60)} ${f1(CH[1] + 120)} ${f1(HIP[0] - 96 - vento * 110)} ${f1(HIP[1] + 60)} ${f1(HIP[0] - 84 - vento * 150)} -34 L ${f1(HIP[0] + 30)} -40 Z" fill="${cor}" ${stk(6)}/><path d="M ${f1(CH[0] - 30)} ${f1(CH[1] + 60)} Q ${f1(HIP[0] - 56 - vento * 60)} ${f1(HIP[1] + 40)} ${f1(HIP[0] - 50 - vento * 100)} -44" fill="none" stroke="${shade(cor, 0.72)}" stroke-width="6" stroke-linecap="round"/>`;
// Saul: o mais alto de Israel (9:2), de coroa, couraça e capa
function saulC(o) {
  const giro = (o.rosto && o.rosto.giro) ?? 0.55;
  return ator({ id: 'sa', tipo: 'guerreiro', alt: 1.16, larg: 1.18, cab: 1.12, braceira: true, pernaCor: '#34507A', ...o, c: { ...SAUL, robe: '#34507A', ...(o.c || {}) }, extra: { costas: capaC('#7A2E4A', o.vento || 0), cabeca: coroaC(), ...(o.extra || {}) } });
}
function abnerC(o) {
  return ator({ id: 'ab', tipo: 'guerreiro', alt: 1.04, larg: 1.08, pernaCor: '#5E6B4C', ...o, c: { ...ABNER, ...(o.c || {}) }, extra: { costas: capaC('#3D6690', 0), cabeca: capIsrC('#5A3A22'), ...(o.extra || {}) } });
}
const jesseC = (o) => ator({ id: 'je', tipo: 'longa', alt: 0.94, ...o, c: { ...JESSE, rubor: false, ...(o.c || {}) } });
const samuelC = (o) => ator({ id: 'sm', tipo: 'longa', alt: 1.0, ...o, c: { ...SAMUEL, rubor: false, ...(o.c || {}) } });
const eliabeC = (o) => ator({ id: 'el', tipo: 'soldado', alt: 1.08, larg: 1.08, colete: '#7A5634', ...o, c: { ...ELIABE, ...(o.c || {}) }, extra: { cabeca: capIsrC('#6B4A33'), ...(o.extra || {}) } });
const irmaoC = (o, i = 0) => ator({ id: 'ir' + i, tipo: 'tunica', alt: 1.04 - i * 0.025, ...o, c: { ...IRMAO(i), ...(o.c || {}) } });
const pastorC = (o) => ator({ id: 'pa', tipo: 'longa', alt: 0.98, ...o, c: { ...PASTOR2, ...(o.c || {}) } });
const bordaoC = (emb = 200, cima = 150) => (x, y) => `<line x1="${f1(x)}" y1="${f1(y + emb)}" x2="${f1(x + 6)}" y2="${f1(y - cima)}" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y + emb)}" x2="${f1(x + 6)}" y2="${f1(y - cima)}" stroke="#7A5634" stroke-width="9" stroke-linecap="round"/>`;
const escudoC = (r = 58, cor = '#8A6440', aro = '#5A3A22') => (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${cor}" ${stk(6)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.72)}" fill="none" stroke="${aro}" stroke-width="6"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.2)}" fill="url(#dcBronze)" ${stk(4)}/>`;
const espadaC = (ang = 0, comp = 190) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="M -11 -22 L -9 ${-comp} L 0 ${-22 - comp} L 9 ${-comp} L 11 -22 Z" fill="url(#dcFerro)" ${stk(5)}/><rect x="-30" y="-26" width="60" height="14" rx="6" fill="url(#dcBronze)" ${stk(4)}/><rect x="-7" y="-14" width="14" height="36" rx="5" fill="#5A3A22" ${stk(4)}/></g>`;
// o escudeiro (17:7, 41): o escudo grande na frente do corpo
function escudeiroC(o) {
  const esc = ({ CH, HIP }) => `<g transform="translate(${f1(CH[0] + 62)} ${f1((CH[1] + HIP[1]) / 2 + 40)})"><path d="M -40 -190 Q 0 -206 40 -190 L 36 170 Q 0 184 -36 170 Z" fill="#8A6440" ${stk(6)}/><path d="M -22 -160 Q 0 -170 22 -160 L 20 140 Q 0 150 -20 140 Z" fill="none" stroke="#5A3A22" stroke-width="7"/><ellipse cx="0" cy="-10" rx="14" ry="26" fill="url(#dcBronze)" ${stk(4)}/></g>`;
  return ator({ id: 'es', tipo: 'guerreiro', alt: 1.0, ...o, c: { ...ESCUDEIRO, ...(o.c || {}) }, pose: { ...(o.pose || POSE.pe), brN: { to: [70, -250] }, brT: { to: [84, -210] } }, extra: { cabeca: capFilC('#2F5E7A'), frente: esc } });
}
// leão, urso e ovelha (de lado)
function leaoC(x, y, s = 1, o = {}) {
  const c = '#C9923E', jb = '#8A5A22', an = o.anda ?? 0;
  let g = [-130, 110].map((lx, i) => `<rect x="${lx - 20}" y="-70" width="40" height="74" rx="16" fill="${shade(c, 0.8)}" ${stk(5)} transform="rotate(${f1(Math.sin(an + i * 3.1 + 1.5) * 16)} ${lx} -64)"/>`).join('');
  g += `<path d="M -160 -100 C -220 -100 -246 -140 -230 -186" fill="none" ${stk(11)}/><path d="M -160 -100 C -220 -100 -246 -140 -230 -186" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="-230" cy="-192" r="13" fill="${jb}" ${stk(4)}/>`;
  g += `<path d="M -160 -90 C -170 -150 -60 -170 40 -160 C 110 -156 150 -120 150 -80 C 150 -40 100 -30 40 -34 C -40 -30 -150 -30 -160 -90 Z" fill="${c}" ${stk(6)}/>`;
  g += [-70, 60].map((lx, i) => `<rect x="${lx - 20}" y="-70" width="40" height="74" rx="16" fill="${c}" ${stk(5)} transform="rotate(${f1(Math.sin(an + i * 3.1) * 16)} ${lx} -64)"/>`).join('');
  g += `<circle cx="150" cy="-150" r="80" fill="${jb}" ${stk(6)}/><circle cx="120" cy="-196" r="16" fill="${jb}" ${stk(5)}/><ellipse cx="176" cy="-140" rx="50" ry="48" fill="${c}" ${stk(5)}/><ellipse cx="212" cy="-124" rx="24" ry="19" fill="#E8C98A" ${stk(4)}/><circle cx="182" cy="-154" r="6.5" fill="#1F1614"/><path d="M 164 -172 l 28 6" ${stk(6)}/><circle cx="232" cy="-130" r="7" fill="#3A2420"/>` + (o.ruge ? `<ellipse cx="212" cy="-106" rx="16" ry="${f1(6 + o.ruge * 12)}" fill="#3A1418" ${stk(3.5)}/>` : `<path d="M 198 -110 Q 212 -104 226 -112" fill="none" ${stk(4)}/>`);
  return `<ellipse cx="${f1(x)}" cy="${f1(y + 4)}" rx="${f1(190 * s)}" ry="${f1(22 * s)}" fill="url(#dcSombra)"/>` + G(x, y + Math.abs(Math.sin(an)) * -6 * s, s * (o.flip ? -1 : 1), g, 0, s);
}
function ursoC(x, y, s = 1, o = {}) {
  const c = '#6B4A33', an = o.anda ?? 0, pe = o.empe || 0;
  let g = [-130, 110].map((lx, i) => `<rect x="${lx - 18}" y="-60" width="36" height="64" rx="14" fill="${shade(c, 0.78)}" ${stk(5)} transform="rotate(${f1(Math.sin(an + i * 3.1 + 1.5) * 14)} ${lx} -60)"/>`).join('');
  g += `<path d="M -170 -80 C -180 -190 -40 -214 60 -194 C 140 -180 170 -130 160 -80 C 150 -30 100 -24 40 -26 C -60 -22 -164 -20 -170 -80 Z" fill="${c}" ${stk(6)}/>`;
  g += [-70, 60].map((lx, i) => `<rect x="${lx - 18}" y="-60" width="36" height="64" rx="14" fill="${c}" ${stk(5)} transform="rotate(${f1(Math.sin(an + i * 3.1) * 14)} ${lx} -60)"/>`).join('');
  g += `<circle cx="140" cy="-210" r="19" fill="${c}" ${stk(5)}/><circle cx="160" cy="-152" r="64" fill="${c}" ${stk(6)}/><ellipse cx="210" cy="-138" rx="32" ry="24" fill="#9C7350" ${stk(4)}/><circle cx="170" cy="-166" r="6.5" fill="#1F1614"/><path d="M 152 -184 l 28 8" ${stk(6)}/><circle cx="236" cy="-144" r="8" fill="#1F1614"/>` + (o.ruge ? `<ellipse cx="214" cy="-122" rx="15" ry="${f1(5 + o.ruge * 11)}" fill="#3A1418" ${stk(3.5)}/>` : '');
  return `<ellipse cx="${f1(x)}" cy="${f1(y + 4)}" rx="${f1(200 * s)}" ry="${f1(24 * s)}" fill="url(#dcSombra)"/>` + `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-pe * 38 * (o.flip ? -1 : 1))})">` + G(0, 0, s * (o.flip ? -1 : 1), g, 0, s) + `</g>`;
}
const ovelhaC = (x, y, s, t = 0, olha = 1) => `<ellipse cx="${f1(x)}" cy="${f1(y + 2)}" rx="${f1(70 * s)}" ry="${f1(12 * s)}" fill="url(#dcSombra)"/>` + sheep(x, y, s, t, olha);
const rebanho = (t, lista) => lista.map(([x, y, k, l], i) => ovelhaC(x, y + Math.sin(t * 1.3 + i) * 1.5, k, t + i, l || 1)).join('');

// ---------------------------------------------------------------------- mais cenários (em camadas, como o valeC)
const ceuC = (o = {}) => { const sol = o.sol || [1480, 250]; LADO_SOL = sol[0] < 960 ? -1 : 1; return [camada(0, `<rect x="-3000" y="-2000" width="8000" height="3400" fill="url(#${o.ceu || 'dcCeu'})"/>`), camada(0.04, (o.semSol ? '' : `<circle cx="${sol[0]}" cy="${sol[1]}" r="620" fill="url(#dcSol)"/><circle cx="${sol[0]}" cy="${sol[1]}" r="46" fill="#FFFBEA"/>`) + memo('nuv' + (o.ceu || ''), () => [[300, 150, 1.5], [1100, 90, 1.1], [1900, 210, 1.7], [-500, 240, 1.2], [2700, 130, 1.3]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="0.85"><ellipse cx="0" cy="0" rx="150" ry="26" fill="${o.nuvem || '#FFF8E8'}"/><ellipse cx="-60" cy="-16" rx="80" ry="24" fill="${o.nuvem || '#FFF8E8'}"/><ellipse cx="50" cy="-22" rx="96" ry="30" fill="${o.nuvem2 || '#FFFDF4'}"/></g>`).join('')))]; };
// pasto: morros verdes, capim; horizonte em hz
function pasto(seed, hz) {
  const r = rng(seed); let s = `<rect x="-3000" y="${hz}" width="8000" height="1600" fill="url(#dcPasto)"/>`;
  for (let i = 0; i < 24; i++) { const y = hz + 20 + Math.pow(r(), 1.6) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, w = 160 + r() * 420 * (0.4 + k); s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w * 0.5)} ${f1(-6 - r() * 8)} ${f1(w)} 0" fill="none" stroke="${r() > 0.5 ? '#7E9A56' : '#B4CC86'}" stroke-width="${f1(3 + k * 5)}" stroke-linecap="round" opacity="${f1(0.35 + r() * 0.3)}"/>`; }
  for (let i = 0; i < 46; i++) { const y = hz + 24 + Math.pow(r(), 1.3) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, h = 10 + k * 30; let t = ''; for (let j = -2; j <= 2; j++) t += `M 0 0 Q ${f1(j * h * 0.22)} ${f1(-h * 0.6)} ${f1(j * h * 0.42)} ${f1(-h * (1 - Math.abs(j) * 0.15))} `; s += `<path transform="translate(${f1(x)} ${f1(y)})" d="${t}" fill="none" stroke="${['#5E7E3E', '#6E8E4A', '#547238'][i % 3]}" stroke-width="${f1(2.2 + k * 3)}" stroke-linecap="round"/>`; }
  for (let i = 0; i < 14; i++) { const y = hz + 40 + Math.pow(r(), 1.4) * 500, k = (y - hz) / 520, x = -1400 + r() * 4800; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(3 + k * 5)}" fill="${['#F4E9A8', '#F1F1F1', '#E8B0B0'][i % 3]}"/>`; }
  return s;
}
// vila de Belém no alto de um morro, ao longe
const vilaC = (x0, y0) => { let s = ''; for (let i = 0; i < 11; i++) { const x = x0 + i * 44 + (i % 3) * 8, h = 28 + ((i * 13) % 26); s += `<rect x="${x}" y="${f1(y0 - h)}" width="42" height="${h + 10}" fill="${i % 2 ? '#E8DAB8' : '#DCCBA6'}" stroke="${OL}" stroke-width="3"/><rect x="${x + 14}" y="${f1(y0 + 8 - h * 0.5)}" width="9" height="12" fill="#6E5E48"/>`; } return s; };
// campo de Belém (16:11; 17:15). o.ceu: 'dcCeu' | 'dcCeuTarde'; foco: 'perto'
function belemC(t, o = {}) {
  const desf = o.foco === 'perto', L = ceuC({ ceu: o.ceu, sol: o.sol || [420, 230], nuvem: o.ceu === 'dcCeuTarde' ? '#FBE3C2' : null, nuvem2: o.ceu === 'dcCeuTarde' ? '#FFF0D8' : null });
  L.push(camada(0.1, memo('bserra', () => serras(31, 540, 90, '#A9BCC4') + serras(32, 590, 70, '#A8C09A')), desf ? 'dcBlur5' : null));
  L.push(camada(0.3, memo('bmorro', () => `<path d="M -3000 640 C -1800 540 -900 600 -200 560 C 500 520 1100 470 1700 500 C 2400 540 3200 500 5000 580 L 5000 1400 L -3000 1400 Z" fill="#98B878" ${stk(4)}/>` + vilaC(1380, 494) + `<rect x="-3000" y="600" width="8000" height="140" fill="url(#dcNevoa)" opacity="0.4"/>`), desf ? 'dcBlur5' : null));
  L.push(camada(0.6, memo('bmorro2', () => `<path d="M -3000 700 C -1700 640 -700 700 100 660 C 900 620 1600 690 2400 650 C 3200 620 4000 680 5000 650 L 5000 1400 L -3000 1400 Z" fill="#8CAE6A" ${stk(4)}/>` + [[-600, 668, 0.5], [2300, 650, 0.6], [900, 640, 0.42]].map(([x, y, s]) => olive(x, y, s, '#6E8E4A', '#547238', OL)).join('')), desf ? 'dcBlur2' : null));
  L.push(camada(1, memo('pasto', () => pasto(51, 700))));
  return L;
}
// a casa de Jessé em Belém (16:5-11), por fora: a casa de pedra de um lado, o pátio de terra, uma oliveira
function casaC(t, o = {}) {
  const desf = o.foco === 'perto', L = ceuC({ sol: o.sol || [380, 220] });
  L.push(camada(0.1, memo('bserra', () => serras(31, 540, 90, '#A9BCC4') + serras(32, 590, 70, '#A8C09A')), desf ? 'dcBlur5' : null));
  L.push(camada(0.3, memo('cmorro', () => `<path d="M -3000 660 C -1800 580 -900 620 -200 600 C 500 580 1100 540 1700 570 C 2400 600 3200 560 5000 620 L 5000 1400 L -3000 1400 Z" fill="#98B878" ${stk(4)}/>`), desf ? 'dcBlur5' : null));
  L.push(camada(0.85, memo('ccasa', () => olive(420, 720, 1.5, '#6E8E4A', '#547238', OL) + `<clipPath id="dcClipCasa"><rect x="1250" y="250" width="1250" height="480"/></clipPath><g clip-path="url(#dcClipCasa)">` + muro(1250, 250, 2500, 730, MURO, 17, 70) + `</g>` + `<rect x="1250" y="250" width="1250" height="480" fill="none" ${stk(6)}/><path d="M 1215 250 L 2535 250 L 2535 218 L 1215 218 Z" fill="#8A6440" ${stk(5)}/>` +
    `<path d="M 1640 730 L 1640 500 Q 1720 430 1800 500 L 1800 730 Z" fill="#33241E" ${stk(6)}/><rect x="2060" y="400" width="110" height="120" rx="8" fill="#33241E" ${stk(5)}/><path d="M 1250 250 L 2500 250 L 2500 730 L 1250 730 Z" fill="url(#dcLuzCorpo)" opacity="0.5"/>` +
    `<ellipse cx="1420" cy="720" rx="50" ry="60" fill="#B9774A" ${stk(5)}/><ellipse cx="1420" cy="664" rx="26" ry="9" fill="#6E3E22" ${stk(4)}/>`), desf ? 'dcBlur2' : null));
  L.push(camada(1, memo('cchao', () => terreno(71, 715, { pedras: 14, tufos: 16 }))));
  return L;
}
// acampamento de Israel (17:20): tendas, a tenda do rei (o.rei), a carroça dos suprimentos (o.carroca)
function campoC(t, o = {}) {
  const desf = o.foco === 'perto', L = ceuC({ ceu: o.ceu, sol: o.sol || [1500, 240], nuvem: o.ceu === 'dcCeuTarde' ? '#FBE3C2' : null });
  L.push(camada(0.1, memo('serra1', () => serras(11, 520, 110, '#B9B7C6') + serras(12, 570, 80, '#C9C1BE')), desf ? 'dcBlur5' : null));
  L.push(camada(0.3, memo('kmorro', () => `<path d="M -3000 640 C -1800 560 -900 610 -200 580 C 500 550 1100 600 1700 570 C 2400 540 3200 600 5000 580 L 5000 1400 L -3000 1400 Z" fill="#C6B284" ${stk(4)}/>` + [[-900, 596, 0.5], [-520, 590, 0.42], [-160, 584, 0.5], [2100, 566, 0.46], [2500, 574, 0.54], [2950, 590, 0.48], [260, 572, 0.36], [1750, 572, 0.36]].map(([x, y, s]) => tent(x, y, s, '#E2D2B0', '#BBA680', '#7A5634', OL)).join('') + `<rect x="-3000" y="560" width="8000" height="160" fill="url(#dcNevoa)" opacity="0.5"/>`), desf ? 'dcBlur5' : null));
  L.push(camada(0.75, memo('ktendas' + (o.rei ? 1 : 0) + (o.carroca ? 1 : 0), () => [[-700, 720, 1.25], [-160, 712, 1.05], [2300, 716, 1.2], [2820, 722, 1.3]].map(([x, y, s]) => tent(x, y, s, '#E6D6B4', '#BFAA84', '#7A5634', OL)).join('') + (o.rei ? tendaRei(o.rei[0], 724, o.rei[1] || 1.15) : '') + (o.carroca ? carroca(o.carroca, 730, 0.9) : '')), desf ? 'dcBlur2' : null));
  L.push(camada(1, memo('kchao', () => terreno(81, 715, { pedras: 18, tufos: 14 }))));
  return L;
}
// tom de lembrança (o leão e o urso): tudo em sépia
const lembrarC = (svg) => `<g filter="url(#jzSepia)">${svg}</g>`;
// boca no ritmo da narração entre a e b
const falaC = (t, a, b) => falar(t, a, b);
// fecha no ator: câmera no rosto (id do ator), com folga dx, dy
const noRosto = (id, dx = 0, dy = 0) => [ULT[id].cab[0] + dx, ULT[id].cab[1] + dy];

// ---------------------------------------------------------------------- plano curto
// Pl(a, b, { set(t, p) → camadas, at(t, p, u) → atores no chão (k = 1), meio(t, p, u) → atrás deles (k = 0.85, desfocado),
//   cam: [[cx, cy, z], [cx, cy, z]] | (t, p, u) → [cx, cy, z, treme], pp: semente do primeiro plano, fim: opções do acabar, sepia }, ref)
const SOLP = [1480, 250, 900, 0.42];
function Pl(a, b, o, ref) {
  P(a, b, (t) => {
    const p = prog(t, a, b), u = t - a;
    const L = o.set(t, p, u);
    if (o.meio) L.push(camada(o.meioK || 0.85, o.meio(t, p, u), o.meioF === undefined ? 'dcBlur2' : o.meioF));
    L.push(atores(o.at ? o.at(t, p, u) : ''));
    if (o.pp) L.push(primeiroPlano(o.pp));
    const c = typeof o.cam === 'function' ? o.cam(t, p, u) : mixPose(o.cam[0], o.cam[1], (o.ez || E.inOut)(p));
    const svg = filmar(L, c[0], c[1], c[2], c[3] || [0, 0]);
    const fo = typeof o.fim === 'function' ? o.fim(t, p, u) : o.fim || { sol: SOLP };
    return acabar((o.sepia ? lembrarC(svg) : svg) + (o.por ? o.por(t, p, u) : ''), fo);
  }, ref || null);
}
// boca no ritmo da frase i (ou do trecho a..b)
const voz = (t, i, a, b) => falar(t, a ?? at(i), b ?? fim(i));
// fileira de soldados de Israel: lista de [x, s, i, giro, dy]; o: medo (0..1), olhar, recuo, lanca, dir, y
const lancaS = lancaC({ ang: 3, emb: 250, cima: 330 });
function fileiraIsr(t, lista, o = {}) {
  const m = o.medo || 0; let s = '';
  lista.forEach(([x, k, i, g, dy], n) => {
    const tre = m > 0.5 ? Math.sin(t * 31 + n * 2) * 1.6 * m : 0;
    s += soldadoIsrC({ x: x + tre - (o.recuo || 0) * (40 + n * 12), y: (o.y || 930) + (dy || 0), s: k, dir: o.dir || 1,
      pose: { ...POSE.firme, quadril: [-(o.recuo || 0) * 14, m * 2], tronco: 1 - m * 3 + (o.inclina || 0), cab: o.cab ?? m * 3, brT: { to: [86, -250] }, brN: { ang: [4 - m * 10, 24 + m * 40] }, ...(o.pose || {}) },
      propT: o.lanca === false ? null : lancaS, propAtras: true,
      rosto: { giro: g ?? 0.66, arreg: 0.8 * m, olhar: o.olhar || [0.6, 0], abre: o.abre ? o.abre(n) : m * 0.14, boca: m > 0.3 ? 'o' : 'reta', sobr: [-0.5 * m, 0.7 * m], piscar: piscar(t, n + 1), ...(o.rosto || {}) } }, i);
  });
  return s;
}
function fileiraFil(t, lista, o = {}) {
  const m = o.medo || 0; let s = '';
  lista.forEach(([x, k, i, g, dy], n) => {
    s += soldadoFilC({ x, y: (o.y || 930) + (dy || 0), s: k, dir: o.dir || -1,
      pose: { ...POSE.firme, tronco: 2 - m * 6, brT: { to: [86, -250] }, brN: { ang: [4 - m * 10, 24 + m * 50] }, ...(o.pose ? o.pose(n) : {}) }, propT: o.lanca === false ? null : lancaS, propAtras: true,
      rosto: { giro: g ?? 0.66, arreg: 0.85 * m, olhar: o.olhar || [0.6, 0], abre: o.abre ? o.abre(n) : m * 0.3, boca: m > 0.3 ? 'o' : o.boca || 'reta', sobr: m ? [-0.5 * m, 0.7 * m] : [0.6, 0], piscar: piscar(t, n + 4), ...(o.rosto || {}) } }, i);
  });
  return s;
}
// Golias de pé com a lança na mão de trás
const lancaG = lancaC({ grossa: true, ang: -3, emb: 330, cima: 440 });
const GOL_PE = { ...POSE.firme, brT: { to: [120, -330] }, brN: { ang: [-4, 16] } };
const GOL_ANDA = (ph) => { const p = passo(ph, { S: 108, alto: 40 }); return { ...p, tronco: 5, brT: { to: [120, -330] }, brN: { ang: [p.brN.ang[0] * 0.7 - 6, p.brN.ang[1] * 0.7 + 12] } }; };
const porCiclo = (S, s, apoio) => (2 * S * s) / apoio;
const golC = (o) => goliasC({ y: 930, dir: -1, pose: GOL_PE, propT: lancaG, propAtras: true, ...o });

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
// ---------------------------------------------------------------------- câmera em pé
// A tela 9:16 mostra 607 × 1080 da composição 16:9 (layout foco, janela no meio). camV refaz a câmera de cada plano para essa
// janela: abre um pouco (o quadro em pé é mais alto), põe o rosto acima da legenda e, com dois ou mais atores, enquadra o grupo
// se ele couber. O que precisa de escolha vai em CAMV: { "<plano>": [[x, y, z], [x, y, z]] } (do começo ao fim, em unidades da
// cena) ou { segue: id, dx, dy, z: [z0, z1] } para acompanhar um ator.
let NPLANO = 0;
const CAMV = {
  // gancho e apresentação
  0: { segue: 'sv0', dx: 120, dy: 55, z: [1.08, 1.25] }, 1: [[1124, 572, 1.22], [1130, 580, 1.36]], 4: [[1003, 645, 0.88], [1003, 638, 0.92]], 13: [[800, 600, 0.95], [1390, 590, 1.0]],
  22: [[900, 630, 1.0], [890, 622, 1.08]], 23: { segue: 'pf0', dx: -290, dy: 160, z: [0.84, 0.88] }, 24: [[960, 900, 0.95], [965, 930, 1.15]], 28: [[1130, 610, 1.15], [1130, 600, 1.25]],
  // Carmelo e o recado
  40: [[960, 650, 0.9], [960, 640, 0.96]], 44: [[805, 650, 0.82], [815, 645, 0.84]], 47: [[870, 660, 0.9], [870, 665, 0.86]], 50: [[915, 642, 1.03], [850, 635, 1.1]], 59: [[850, 645, 0.86], [830, 640, 0.9]],
  66: [[930, 860, 1.1], [900, 880, 1.35]], 67: [[900, 840, 1.05], [760, 740, 0.95]], 68: { dy: 190 },
  // a vinha de Nabote
  73: [[200, 560, 0.95], [900, 590, 0.95]], 79: { dx: -80, z: [1.25, 1.45] }, 84: [[1000, 790, 0.9], [960, 790, 1.0]], 85: [[900, 770, 1.1], [830, 770, 1.45]], 86: [[680, 770, 1.25], [800, 770, 1.0]],
  87: [[1000, 760, 0.95], [1180, 660, 0.95]], 89: [[1090, 660, 1.0], [1100, 645, 1.1]], 93: [[1150, 540, 1.0], [1150, 540, 1.1]], 98: [[960, 677, 0.85], [970, 665, 0.88]], 99: [[780, 640, 1.15], [775, 630, 1.25]],
  100: [[960, 665, 0.9], [950, 640, 1.1]], 108: [[860, 870, 1.15], [900, 800, 0.9]], 111: [[960, 960, 1.2], [960, 960, 1.45]], 115: [[1210, 620, 1.2], [1007, 660, 0.86]], 118: [[1007, 660, 0.86], [1007, 650, 0.89]],
  120: [[760, 700, 1.1], [860, 700, 1.1]], 124: [[1230, 110, 1.14], [930, 640, 1.0]], 125: [[980, 645, 0.9], [970, 655, 0.85]],
  // Jeú
  137: { dx: -90, z: [1.2, 1.35] }, 143: [[450, 650, 0.95], [600, 650, 0.95]], 144: [[1470, 650, 0.95], [1280, 650, 0.92]], 152: [[960, 800, 1.1], [880, 850, 1.25]], 156: [[1003, 660, 0.86], [1003, 650, 0.89]],
  158: [[870, 900, 1.3], [900, 880, 1.1]], 160: [[1000, 650, 1.0], [972, 630, 1.1]], 163: [[1230, 60, 1.5], [1180, 160, 1.1]], 169: [[1100, 300, 0.95], [1200, 100, 1.25]], 179: [[950, 690, 1.15], [940, 690, 1.35]],
  // o fim
  187: [[1124, 650, 1.2], [1130, 625, 1.38]], 194: [[880, 680, 1.0], [960, 690, 1.1]], 197: [[960, 900, 1.3], [960, 880, 1.05]],

};
const ZV = (z) => Math.max(0.95, Math.min(1.75, z * 0.76)), LV = 607.5, AUTOV = {};
const limpaULT = () => Object.keys(ULT).forEach((k) => delete ULT[k]);
const camO = (o, t, p, u) => (typeof o.cam === 'function' ? o.cam(t, p, u) : mixPose(o.cam[0], o.cam[1], (o.ez || E.inOut)(p)));
function quadroV(a, b, o, p) {
  const t = lerp(a, b, p), u = t - a; limpaULT(); o.at && o.at(t, p, u);
  const c = camO(o, t, p, u), z = ZV(c[2]);
  const v = Object.entries(ULT).filter(([, k]) => Math.abs(k.cab[0] - c[0]) < 900 / c[2]).map(([id, k]) => ({ id, x: k.cab[0], y: k.cab[1] })).sort((q, r) => q.x - r.x);
  const vao = v.length ? v[v.length - 1].x - v[0].x : 0;
  return { c, z, v, vao };
}
function autoV(n, a, b, o) {
  const q = [0.02, 0.98].map((p) => quadroV(a, b, o, p)), r = q.map(({ c, z, v, vao }) => {
    let x = c[0], y = c[1], zz = z, larga = false;
    if (v.length === 1) x = v[0].x + clamp((c[0] - v[0].x) / 140 + 0.5) * 140 - 70;
    else if (v.length > 1) { const cabe = LV / (vao + 170); if (cabe >= 0.86) { x = (v[0].x + v[v.length - 1].x) / 2; zz = Math.min(z, cabe); } else larga = true; }
    if (v.length) { const hy = Math.min(...v.map((w) => w.y)); y = hy + (0.5 - 0.37) * 1080 / zz; }
    return { q: [x, y, zz], larga };
  });
  return { k: r.map((x) => x.q), larga: r.some((x) => x.larga), ids: q.map((x) => x.v.map((w) => w.id + ':' + Math.round(w.x)).join(' ')), c: q.map((x) => x.c.slice(0, 3).map((w) => +w.toFixed(2))) };
}
function camV(n, a, b, o, t, p, u) {
  const e = E.inOut(p), m = CAMV[n];
  if (Array.isArray(m)) { const c = mixPose(m[0], m[1], e); return [c[0], c[1], c[2], camO(o, t, p, u)[3]]; }
  const c0 = camO(o, t, p, u);
  if (m && m.segue) { const h = ULT[m.segue].cab, z = lerp(m.z[0], m.z[1], e); return [h[0] + (m.dx || 0), h[1] + (m.dy ?? 0.13 * 1080 / z), z, c0[3]]; }
  if (typeof o.cam === 'function') {
    // o plano já segue alguém (ou uma mão, um objeto): o mesmo alvo, com o rosto um pouco acima do meio
    const z = m && m.z ? lerp(m.z[0], m.z[1], e) : ZV(c0[2]); return [c0[0] + ((m && m.dx) || 0), c0[1] + ((m && m.dy) ?? 0.09 * 1080 / z), z, c0[3]];
  }
  if (!AUTOV[n]) { const guarda = { ...ULT }; AUTOV[n] = autoV(n, a, b, o); limpaULT(); Object.assign(ULT, guarda); }
  const c = mixPose(AUTOV[n].k[0], AUTOV[n].k[1], e); return [c[0], c[1], c[2], c0[3]];
}
// "Essa é a história de Jezabel.": na pausa com a música, a sombra fecha em volta dela, como no vídeo do Giovanni
const T_IRIS = 27.55;
function irisV(n, t) {
  if (n !== 14 || t < T_IRIS) return '';
  const k = E.inOut(prog(t, T_IRIS, T_IRIS + 0.8));
  return `<radialGradient id="jvIris" gradientUnits="userSpaceOnUse" cx="960" cy="430" r="${f1(lerp(1300, 470, k))}"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="0.95" stop-color="#000" stop-opacity="${r3(Math.min(1, k * 1.5))}"/></radialGradient><rect x="0" y="0" width="1920" height="1080" fill="url(#jvIris)"/>`;
}
function PlJ(a, b, o, ref) {
  const nPlano = NPLANO++;
  P(a, b, (t) => {
    const p = prog(t, a, b), u = t - a;
    const L = o.set(t, p, u);
    if (o.meio) L.push(camada(o.meioK || 0.85, o.meio(t, p, u), o.meioF === undefined ? 'dcBlur2' : o.meioF));
    L.push(atores(o.at ? o.at(t, p, u) : ''));
    if (o.pp) L.push(typeof o.pp === 'number' ? primeiroPlano(o.pp) : o.pp);
    const c = camV(nPlano, a, b, o, t, p, u);
    let svg = filmar(L, c[0], c[1], c[2], c[3] || [0, 0]);
    // noite: o quadro inteiro em azul e, onde a luz de o.luz [x, y, raio] alcança, as cores de verdade
    if (o.noite) { const l = o.luz && o.luz(t, p, u), q = l && naTela(c, l[0], l[1]), fl = 1 + Math.sin(t * 14) * 0.03 + Math.sin(t * 6.3) * 0.03; svg = `<g filter="url(#jnNoite)">${svg}</g>` + (l ? `<radialGradient id="jnLuzG"><stop offset="0" stop-color="#fff"/><stop offset="0.35" stop-color="#fff" stop-opacity="0.8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="jnLuzM" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(l[2] * c[2] * fl)}" fill="url(#jnLuzG)"/></mask><g mask="url(#jnLuzM)">${svg}</g>` : ''); }
    const fo = typeof o.fim === 'function' ? o.fim(t, p, u) : o.fim || DIA;
    return acabarJ(svg + (o.por ? o.por(t, p, u, c) : '') + irisV(nPlano, t), fo);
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

// ---------------------------------------------------------------------- planos (cada planos*.js acrescenta os seus)
const SHOTS = [], SONS = [];
const P = (a, b, f, ref = null) => SHOTS.push({ a, b, f, ref });
const som = (t, nome, vol, dur) => SONS.push(dur ? [t, nome, vol, dur] : [t, nome, vol]);

// ====================================================================== planos1.js
// Planos 1: o gancho e a apresentação (frases 0 a 8).
// 0. "Uns homens foram enterrar uma rainha e só acharam o crânio, os pés e as mãos." O que eles acharam nunca aparece.
const T0B = pw(0, 'só') - 0.3, T0C = pw(0, 'pés') - 0.35;
const coveiros = (t, u, o = {}) => {
  const A = anda(Math.min(u, o.para ?? 9), o.x ?? 1290, -1, 1.02, 0.72), par = u > (o.para ?? 9), k = o.susto || 0;
  const pA = par || o.parado ? { ...POSE.pe, tronco: 3 - 8 * k, cab: 14 - 6 * k } : A.pose;
  return servoC(1, { x: A.x + 260, y: 940, s: 1.0, dir: -1, pose: { ...(par || o.parado ? { ...POSE.pe, cab: 12, tronco: 2 - 8 * k } : passo(u * 0.72 + 0.3)), brN: { to: [78, -250] }, brT: { to: [92, -252] } }, propN: panoC, rosto: { giro: 0.6, olhar: [0.5, k ? 0.8 : 0.2], arreg: 0.9 * k, sobr: [-0.6 * k, 0.8 * k], boca: k > 0.3 ? 'o' : 'reta', abre: 0.3 * k } }) +
    servoC(0, { x: A.x, y: 950, s: 1.04, dir: -1, pose: { ...pA, brT: { to: [104, lerp(-330, -250, o.baixa || 0)] }, brN: { ang: [6 - 20 * k, 20 + 40 * k] } }, propT: tochaMao(t), rosto: { giro: 0.6, olhar: [0.5, k ? 0.9 : 0.2], arreg: k, sobr: [-0.7 * k, 0.8 * k], boca: k > 0.3 ? 'o' : 'reta', abre: 0.35 * k } });
};
const caesLonge = (t) => caoL(300 - t * 46, 772, 0.5, t, 0, { flip: true }) + caoL(430 - t * 42, 760, 0.44, t, 1.4, { flip: true }) + caoL(150 - t * 50, 768, 0.46, t, 2.2, { flip: true });
const luzTocha = () => (t, p, u, c) => luzTela(c, ULT.sv0.maoT[0], ULT.sv0.maoT[1] - 110, 260, 0.55);
const LT = () => [ULT.sv0.maoT[0] + 60, ULT.sv0.maoT[1] - 60, 520];
PlJ(0, T0B, {
  set: (t) => JZN(t), noite: true, luz: LT, fim: LUA_J, pp: 5,
  at: (t, p, u) => caesLonge(t) + coveiros(t, u),
  cam: (t, p) => [ULT.sv0.cab[0] - 90, lerp(620, 600, p), lerp(1.18, 1.42, p)], por: luzTocha(),
}, '2 Reis 9:35');
PlJ(T0B, T0C, {
  set: (t) => JZN(t), noite: true, luz: LT, fim: LUA_J,
  at: (t, p, u) => coveiros(t, 0, { x: 1000, parado: true, susto: EZ.snap(prog(t, pw(0, 'crânio') - 0.15, pw(0, 'crânio') + 0.3)), baixa: E.inOut(prog(t, T0B, T0B + 0.6)) }),
  cam: (t, p) => { const c = noRosto('sv0', 90, 60); return [c[0], c[1], lerp(1.75, 2.15, E.inOut(p))]; }, por: luzTocha(),
}, '2 Reis 9:35');
PlJ(T0C, at(1), {
  set: (t) => JZN(t), noite: true, luz: LT, fim: LUA_J, pp: camada(1.35, memo('jnTufoJ', () => { let s = ''; for (let i = 0; i < 26; i++) s += `<path d="M ${560 + i * 26} 1130 q ${-14 + (i % 5) * 7} -90 ${-34 + (i % 7) * 12} ${-150 - (i * 37) % 70}" fill="none" stroke="${i % 2 ? '#3E4A2E' : '#55613A'}" stroke-width="13" stroke-linecap="round"/>`; return s; }), 'dcBlur2'),
  at: (t, p, u) => coveiros(t, 0, { x: 1130 + E.out(prog(u, 0, 0.8)) * 60, parado: true, susto: 1, baixa: 0.9 }),
  cam: [[1080, 650, 1.55], [1090, 610, 1.3]], por: luzTocha(),
}, '2 Reis 9:35');
// 1. "E esse fim tinha sido anunciado mais de dez anos antes." Elias aponta, na vinha (1 Reis 21:23)
const T1B = pw(1, 'mais') - 0.3;
const EL1 = (t, o = {}) => { const k = EZ.over(prog(t, at(1) + 0.25, at(1) + 0.7)); return eliasC({ x: 880, y: 930, s: 1.06, vento: 0.5 + Math.sin(t * 2) * 0.15, pose: { ...POSE.firme, tronco: 3, brT: { ang: [lerp(10, 92, k), lerp(20, 94, k)] } }, rosto: { giro: 0.62, abre: voz(t, 1), sobr: [0.8, -0.1], olhar: [0.6, 0] }, ...o }); };
PlJ(at(1), T1B, { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => EL1(t), cam: CR('el', 90, 70, 1.7, 1.95) }, '1 Reis 21:23');
PlJ(T1B, at(2), { set: (t) => vinhaC(t, {}), at: (t) => EL1(t, { x: 760 }) + acabeC({ x: 1230, y: 936, s: 1.0, dir: -1, pose: { ...POSE.pe, tronco: -4, cab: 5, brN: { ang: [18, 80] } }, rosto: { giro: 0.6, arreg: 0.6, sobr: [-0.5, 0.6] } }), cam: [[1000, 600, 1.45], [960, 590, 1.16]], ez: E.out, pp: 7 }, '1 Reis 21:23');
// 2. "Essa rainha fez um profeta pedir pra morrer. E mandou matar um homem que só disse não."
const T2B = pw(2, 'profeta') - 0.25, T2C = pw(2, 'mandou') - 0.3, T2D = pw(2, 'homem') - 0.3, T2E = pw(2, 'só') - 0.25;
const RAINHA = (t, o = {}) => jezabelC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.pe, tronco: 0, brN: { ang: [12, 84] }, brT: { ang: [16, 88] } }, rosto: { giro: 0.45, olhar: [0.5, 0], sobr: [0.5, 0.1], curva: 0.35, piscar: piscar(t, 4) }, ...o });
PlJ(at(2), T2B, { set: (t) => palacioJ(t, { trono: 960 }), fim: INTERIOR, at: (t) => RAINHA(t), cam: CR('jz', 10, 30, 1.9, 2.4) }, null);
PlJ(T2B, T2C, { set: (t) => desertoJ(t), fim: TARDE, meio: () => giestaC(1040, 900, 1.35), meioK: 1, meioF: null, at: (t) => eliasC({ x: 960, y: 945, s: 1.0, pose: { ...SENTA_J, tronco: 12, cab: 20 }, rosto: { giro: 0.5, olhar: [0.2, 0.9], sobr: [-0.7, 0.2], boca: 'triste', piscar: 0.35 } }), cam: CR('el', 20, 40, 1.3, 1.7) }, '1 Reis 19:4');
PlJ(T2C, T2D, { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => { const k = EZ.over(prog(t, T2C + 0.05, T2C + 0.4)); return RAINHA(t, { pose: { ...POSE.pe, brN: { ang: [lerp(12, 66, k), lerp(84, 92, k)] } }, propN: cartaC(), rosto: { giro: 0.6, olhar: [0.6, 0], sobr: [0.7, 0] } }); }, cam: CP('jz', 'maoN', -50, -20, 2.2, 2.6) }, null);
const NAO = (t, o = {}) => naboteC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.pe, cab: 0, cabX: Math.sin((t - T2E) * 9) * 5 * (t > T2E ? 1 : 0), brN: { ang: [30, 138] } }, rosto: { giro: 0.5 + (t > T2E ? Math.sin((t - T2E) * 9) * 0.22 : 0), olhar: [0.5, 0], sobr: [0.2, 0.2], piscar: piscar(t, 2) }, ...o });
PlJ(T2D, T2E, { set: (t) => vinhaC(t, {}), at: (t) => NAO(t), cam: [[960, 610, 1.3], [970, 590, 1.45]], pp: parreirasFrente(2) }, null);
PlJ(T2E, at(3), { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => NAO(t), cam: CR('nb', 10, 50, 2.1, 2.4) }, null);
// 3. "E, durante todo esse tempo, ela continuou no palácio." no trono, a câmera abre
const NO_TRONO = (t, o = {}) => jezabelC({ x: 965, y: 905, s: 0.98, pose: { quadril: [-10, 78], tronco: -3, peN: [52, 0, 0], peT: [80, 0, 0], brN: { ang: [20, 74] }, brT: { ang: [28, 80] } }, rosto: { giro: 0.4, olhar: [0.4, 0], sobr: [0.4, 0.1], curva: 0.3, piscar: piscar(t, 4) }, ...o });
PlJ(at(3), at(4), { set: (t) => palacioJ(t, { trono: 950 }), fim: INTERIOR, at: (t) => servoC(0, { x: 520, y: 930, s: 0.94, pose: { ...POSE.pe, cab: 8 }, rosto: { giro: 0.6, olhar: [0.6, 0.3] } }) + NO_TRONO(t) + servoC(2, { x: 1400, y: 930, s: 0.94, dir: -1, pose: { ...POSE.pe, cab: 8 }, rosto: { giro: 0.6, olhar: [0.6, 0.3] } }), cam: [[960, 560, 1.75], [960, 560, 1.08]], ez: E.inOut }, null);
// 4. "Você já viu alguém poderoso fazer uma injustiça e não pagar por isso?" um homem rico leva o cesto do pobre
const T4B = pw(4, 'injustiça') - 0.35, T4C = pw(4, 'não') - 0.3;
const ricoJ = (o) => atorJ({ id: 'ri', tipo: 'longa', alt: 1.08, larg: 1.2, ...o, c: { skin: peleJ('#C68B59'), hair: '#2A1D16', hairType: 'cloth', cloth: '#7A2E4A', band: '#E4B750', beard: true, beardLen: 18, robe: '#5E3A6E', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A4A', rubor: false } });
const pobreJ = (o) => povoJ(0, { c: { robe: '#A0906E', hairType: 'short' }, ...o });
PlJ(at(4), T4B, { set: (t) => casaC(t, {}), at: (t) => { const k = E.inOut(prog(t, pw(4, 'alguém') - 0.2, pw(4, 'poderoso') + 0.3)), hx = lerp(960, 840, k); return pobreJ({ x: 1110, y: 930, s: 0.98, dir: -1, pose: { ...POSE.pe, tronco: 4 + 6 * k, brN: { to: [lerp(96, 120, k), -232] }, brT: { to: [lerp(110, 130, k), -236] } }, rosto: { giro: 0.6, arreg: 0.6 * k, sobr: [-0.6 * k, 0.6 * k] } }) + ricoJ({ x: 740, y: 930, s: 1.06, pose: { ...POSE.firme, tronco: 6 - 9 * k, brN: { to: [lerp(150, 92, k), -240] }, brT: { to: [lerp(160, 100, k), -246] } }, rosto: { giro: 0.6, sobr: [0.7, 0] } }) + cestoJ(hx, 706); }, cam: [[930, 600, 1.35], [900, 590, 1.55]] }, null);
PlJ(T4B, T4C, { set: (t) => casaC(t, { foco: 'perto' }), at: (t) => pobreJ({ x: 960, y: 930, s: 1.06, dir: -1, pose: { ...POSE.pe, tronco: 3, cab: 6, brN: { ang: [30, 70] }, brT: { ang: [34, 74] } }, rosto: { giro: 0.55, olhar: [0.7, 0.1], sobr: [-0.8, 0.3], boca: 'triste' } }), cam: CR('pv0', -10, 60, 1.9, 2.2) }, null);
PlJ(T4C, at(5), { set: (t) => casaC(t, {}), at: (t, p, u) => { const A = anda(u, 1010, 1, 1.12, 0.85); return pobreJ({ x: 560, y: 920, s: 0.9, pose: { ...POSE.pe, cab: 8, brN: { ang: [10, 24] } }, rosto: { giro: 0.6, olhar: [0.7, 0], sobr: [-0.7, 0.2], boca: 'triste' } }) + ricoJ({ ...A, y: 945, pose: { ...A.pose, brN: { to: [84, -238] }, brT: { to: [96, -242] } }, propN: cestoJ, rosto: { giro: 0.62, boca: 'sorri', olhar: [0.4, 0] } }); }, cam: [[880, 610, 1.3], [1010, 600, 1.42]] }, null);
// 5. "Essa é a história de Jezabel." ela vira o rosto para a câmera
PlJ(at(5), at(6), { set: (t) => palacioJ(t, { tochas: [420, 1500], cols: [200, 1720] }), fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, at(5) + 0.3, at(5) + 1.0)); return RAINHA(t, { rosto: { giro: lerp(0.8, 0.12, k), olhar: [lerp(0.7, 0, k), 0], sobr: [0.55, 0.1], curva: 0.4 * k, piscar: k > 0.3 && k < 0.6 ? 1 : 0 } }); }, cam: CR('jz', 0, 40, 1.7, 2.35) }, null);
// 6. "Ela era filha de um rei de fora de Israel. E se casou com o rei de Israel, Acabe." (1 Reis 16:31)
const T6B = pw(6, 'casou') - 0.45, T6C = pw(6, 'Acabe') - 0.35;
const paiJ = (o) => atorJ({ id: 'et', tipo: 'longa', alt: 1.04, larg: 1.15, ...o, c: { skin: peleJ('#C08A5C'), hair: '#6E665E', hairType: 'short', beard: true, beardLen: 30, robe: '#2F6E7A', sash: '#E4B750', trim: '#E4B750', shoe: '#2A3A42', rubor: false }, extra: { costas: capaC('#1F4A5E', 0.2), cabeca: coroaC() } });
PlJ(at(6), T6B, { set: (t) => carmeloC(t, {}), meio: (t) => palmeira(420, 860, 1.35, t) + palmeira(1560, 850, 1.1, t + 2), meioF: null, at: (t, p, u) => paiJ({ x: 780, y: 930, s: 1.04, pose: { ...POSE.pe, brN: { ang: [16, 60] } }, rosto: { giro: 0.5, olhar: [0.6, 0], curva: 0.3 } }) + jezabelC({ x: 1090, y: 930, s: 0.98, semCoroa: true, vento: 0.5 + 0.2 * Math.sin(t * 2), pintura: 0, pose: { ...POSE.pe, brN: { ang: [14, 60] } }, rosto: { giro: 0.5, olhar: [0.5, 0], curva: 0.2 } }), cam: [[940, 560, 1.18], [1010, 550, 1.55]] }, '1 Reis 16:31');
PlJ(T6B, T6C, { set: (t) => palacioJ(t, { jan: 960, cols: [430, 1490], tochas: [620, 1300] }), fim: INTERIOR, at: (t, p) => { const k = E.inOut(prog(t, T6B, T6B + 0.8)); return acabeC({ x: 780, y: 930, s: 1.04, pose: { ...POSE.pe, brN: { ang: [lerp(10, 42, k), lerp(20, 78, k)] } }, rosto: { giro: 0.6, olhar: [0.7, 0], boca: 'sorri' } }) + jezabelC({ x: 1140, y: 930, s: 1.0, dir: -1, pose: { ...POSE.pe, brN: { ang: [lerp(10, 40, k), lerp(20, 76, k)] } }, rosto: { giro: 0.55, olhar: [0.6, -0.1], curva: 0.5 } }); }, cam: [[960, 610, 1.25], [960, 600, 1.45]] }, '1 Reis 16:31');
PlJ(T6C, at(7), { set: (t) => palacioJ(t, { trono: 960, cols: [330, 1590] }), fim: INTERIOR, at: (t) => acabeC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.firme, tronco: -2 }, rosto: { giro: 0.5, olhar: [0.4, 0], curva: 0.3 } }), cam: CR('ac', 10, 50, 1.8, 2.1) }, '1 Reis 16:31');
// 7. "E Acabe passou a adorar outro deus: Baal."
const T7B = pw(7, 'outro') - 0.25;
const TEMPLO = (t, luz) => [...palacioJ(t, { cols: [240, 1760], tochas: [] }), camada(0.97, colunaBaalC(1180, 900, 0.95, luz) + braseiroJ(860, 900, t, 0.9) + braseiroJ(1500, 900, t + 2, 0.9))];
const ADORA = (t) => { const k = E.inOut(prog(t, pw(7, 'passou') - 0.1, pw(7, 'adorar') + 0.4)); return acabeC({ x: 700, y: 940, s: 1.0, pose: { ...AJOELHA, tronco: lerp(4, 34, k), cab: lerp(0, 16, k), brN: { ang: [lerp(40, 74, k), lerp(70, 40, k)] }, brT: { ang: [lerp(46, 80, k), lerp(76, 46, k)] } }, rosto: { giro: 0.65, olhar: [0.5, lerp(-0.4, 0.8, k)], piscar: k > 0.8 ? 1 : 0 } }); };
PlJ(at(7), T7B, { set: (t) => TEMPLO(t, 0), fim: INTERIOR, at: ADORA, cam: [[880, 640, 1.35], [850, 660, 1.6]] }, '1 Reis 16:31');
PlJ(T7B, at(8), { set: (t) => TEMPLO(t, E.out(prog(t, pw(7, 'baal') - 0.1, pw(7, 'baal') + 0.3))), fim: INTERIOR, at: ADORA, cam: [[1130, 520, 1.5], [1170, 200, 1.75]] }, '1 Reis 16:31');
// 8. "A Bíblia diz que ele se vendeu pra fazer o que o Senhor reprova, pressionado pela mulher." (1 Reis 21:25)
const T8B = pw(8, 'pressionado') - 0.3;
const COCHICHO = (t, o = {}) => acabeC({ x: 900, y: 905, s: 1.0, pose: { quadril: [-10, 78], tronco: 2, cab: 6, peN: [52, 0, 0], peT: [80, 0, 0], brN: { ang: [6, 62] }, brT: { ang: [12, 66] } }, rosto: { giro: 0.5, olhar: [o.ol ?? 0.2, 0.5], sobr: [-0.4, 0.1], curva: -0.3, piscar: piscar(t, 6) } }) + jezabelC({ x: 1150, y: 930, s: 0.98, dir: -1, pose: { ...POSE.pe, tronco: 13, cab: 6, brN: { ang: [4, 128] }, brT: { ang: [-4, 20] } }, rosto: { giro: 0.68, abre: voz(t, 8, T8B, fim(8)), olhar: [0.6, 0.2], sobr: [0.6, 0], curva: 0.3 } });
PlJ(at(8), T8B, { set: (t) => palacioJ(t, { trono: 890 }), fim: INTERIOR, at: (t) => COCHICHO(t, {}), cam: [[960, 610, 1.3], [940, 600, 1.7]] }, '1 Reis 21:25');
PlJ(T8B, at(9), { set: (t) => palacioJ(t, { trono: 890 }), fim: INTERIOR, at: (t) => COCHICHO(t, { ol: 0.7 }), cam: CR('jz', -90, 40, 2.2, 2.5) }, '1 Reis 21:25');


// ====================================================================== planos2.js
// Planos 2: primeira cena, os profetas perseguidos (frases 9 a 15; 1 Reis 18:4, 13, 19).
// 9. "Jezabel começa a matar os profetas do Senhor." ela dá a ordem; os soldados saem; o profeta foge de noite
const T10B = pw(9, 'matar') - 0.25;
PlJ(at(9), T10B, { set: (t) => palacioJ(t, { trono: 700 }), fim: INTERIOR, at: (t) => { const k = EZ.over(prog(t, at(9) + 0.15, at(9) + 0.5)); return jezabelC({ x: 760, y: 930, s: 1.05, pose: { ...POSE.pe, tronco: 4 * k, brN: { ang: [lerp(10, 90, k), lerp(20, 92, k)] } }, rosto: { giro: 0.65, sobr: [0.9, 0], olhar: [0.6, 0], boca: 'triste' } }) + [0, 1].map((i) => { const A = anda(Math.max(0, t - at(9) - 0.3), 1230 + i * 230, 1, 1.02, 1.0); return soldadoJ(i, { ...A, y: 935 + i * 12, pose: { ...A.pose, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.75, sobr: [0.5, 0] } }); }).join(''); }, cam: [[960, 590, 1.3], [1010, 580, 1.42]] }, '1 Reis 18:4');
PlJ(T10B, at(10), { set: (t) => casaC(t, {}), noite: true, luz: () => [ULT.si0 ? ULT.si0.maoT[0] : 500, 640, 460], fim: LUA_J, pp: 6,
  at: (t, p, u) => { const F = corre(u, 1120, 1, 1.0, 1.35), S1 = corre(u + 0.2, 430, 1, 1.0, 1.35), S2 = corre(u + 0.5, 170, 1, 1.0, 1.35); return soldadoJ(1, { ...S2, y: 925, pose: { ...S2.pose, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.75, sobr: [0.8, 0] } }) + soldadoJ(0, { ...S1, y: 938, pose: { ...S1.pose, brT: { to: [96, -300] } }, propT: tochaMao(t), rosto: { giro: 0.75, sobr: [0.8, 0] } }) + profC(0, { ...F, y: 935, rosto: { giro: 0.7, arreg: 0.8, sobr: [-0.7, 0.7], boca: 'o', abre: 0.4, olhar: [0.5, 0] } }); },
  cam: (t, p) => [ULT.pf0.cab[0] - 330, 610, lerp(1.25, 1.35, p)], por: (t, p, u, c) => luzTela(c, ULT.si0.maoT[0], ULT.si0.maoT[1] - 100, 240, 0.5) }, '1 Reis 18:4');
// 10. "A Bíblia não conta quantos morreram. Conta quantos escaparam."
const T11B = pw(10, 'conta#2') - 0.25;
PlJ(at(10), T11B, { set: (t) => casaC(t, {}), noite: true, fim: LUA_J, at: (t) => `<g transform="translate(980 936) rotate(84)">` + cajadoC({ emb: 190, cima: 230 })(0, 0) + '</g>' + `<ellipse cx="820" cy="958" rx="90" ry="20" fill="#B8A98E" ${stk(5)}/><path d="M 750 956 q 60 -26 130 -4" fill="none" stroke="#8A7A5E" stroke-width="5"/>`, cam: [[960, 700, 1.25], [940, 868, 1.7]] }, '1 Reis 18:4');
PlJ(T11B, at(11), { set: (t) => cavernaC(t, { noite: true }), fim: { tom: '#F08A3C', tomOp: 0.2, vig: 1.3 }, at: (t) => profC(1, { x: 860, y: 900, s: 1.05, pose: { ...POSE.pe, brN: { to: [70, -250] }, brT: { to: [84, -254] } }, propN: null, rosto: { giro: 0.4, olhar: [0.4, -0.1], sobr: [-0.3, 0.3] } }) + lamparina(990, 640, 0.6, t), cam: (t, p) => [920, 520, lerp(1.7, 1.95, p)], por: (t, p, u, c) => luzTela(c, 1040, 590, 330, 0.75) }, '1 Reis 18:4');
// 11. "Cem. Escondidos em cavernas pelo administrador do palácio, que levava comida e água pra eles."
const T12B = pw(11, 'administrador') - 0.35, T12C = pw(11, 'comida') - 0.35, T12D = pw(11, 'água') - 0.3;
const FILA_PF = [[420, 846, 0.66, 4], [560, 838, 0.62, 5], [700, 846, 0.66, 6], [850, 838, 0.62, 7], [1000, 846, 0.66, 8], [1140, 838, 0.62, 9], [300, 880, 0.8, 10], [470, 890, 0.82, 0], [650, 884, 0.8, 1], [840, 892, 0.82, 2], [1030, 884, 0.8, 3], [1210, 880, 0.8, 11]];
const PROFETAS = (t, o = {}) => FILA_PF.map(([x, y, s, i]) => profC(i, { x, y, s, dir: x > 760 && !o.boca ? -1 : 1, pose: { ...POSE.pe, cab: 2 + (i % 3) * 3, brN: { ang: [10, 40 + (i % 4) * 14] } }, rosto: { giro: 0.5, olhar: [0.5, o.boca ? 0 : 0.2], sobr: [-0.3, 0.3] } })).join('');
const LUZ_CAV = (t, p, u, c) => luzTela(c, 760, 760, 620, 0.6);
PlJ(at(11), T12B, { set: (t) => cavernaC(t, { noite: true }), fim: { tom: '#F08A3C', tomOp: 0.2, vig: 1.3 }, at: (t) => PROFETAS(t) + lamparina(740, 930, 0.8, t), cam: [[760, 680, 1.9], [820, 590, 1.1]], ez: E.inOut, por: LUZ_CAV }, '1 Reis 18:4');
PlJ(T12B, T12C, { set: (t) => palacioJ(t, { jan: null, cols: [420, 1500] }), fim: INTERIOR, at: (t, p, u) => { const A = anda(u, 760, 1, 1.05, 0.8), k = Math.sin(clamp(prog(u, 0.5, 1.6)) * Math.PI); return obadC({ ...A, y: 935, pose: { ...A.pose, cab: -4 * k, brN: { to: [84, -238] }, brT: { to: [96, -242] } }, propN: cestoJ, rosto: { giro: lerp(0.7, 0.1, k), olhar: [lerp(0.6, -0.8, k), 0], arreg: 0.3 * k, sobr: [-0.3, 0.4 * k] } }); }, cam: (t, p) => [ULT.ob.cab[0] + 50, 610, lerp(1.45, 1.7, p)] }, '1 Reis 18:3-4');
const OBAD_CAV = (t, k, o = {}) => obadC({ x: 1300, y: 905, s: 1.0, dir: -1, pose: { ...POSE.pe, tronco: 4 + 5 * k, brN: { to: [lerp(84, 140, k), -240] }, brT: { to: [lerp(96, 150, k), -244] } }, rosto: { giro: 0.6, olhar: [0.6, 0.1], curva: 0.4 }, ...o });
PlJ(T12C, T12D, { set: (t) => cavernaC(t, { noite: true, boca: 1500 }), fim: { tom: '#F08A3C', tomOp: 0.2, vig: 1.2 }, at: (t) => { const k = E.inOut(prog(t, T12C, T12C + 0.5)); return profC(4, { x: 640, y: 870, s: 0.86, rosto: { giro: 0.6, olhar: [0.6, 0.1] } }) + OBAD_CAV(t, k) + profC(1, { x: 960, y: 905, s: 1.0, pose: { ...POSE.pe, tronco: 5, brN: { to: [lerp(100, 150, k), -236] }, brT: { to: [lerp(110, 160, k), -240] } }, rosto: { giro: 0.6, olhar: [0.6, 0.2], sobr: [-0.3, 0.4] } }) + cestoJ(lerp(1190, 1130, k), 690); }, cam: [[1080, 570, 1.5], [1090, 570, 1.7]], por: (t, p, u, c) => luzTela(c, 860, 700, 420, 0.45) }, '1 Reis 18:4');
PlJ(T12D, at(12), { set: (t) => cavernaC(t, { noite: true, boca: 1500 }), fim: { tom: '#F08A3C', tomOp: 0.2, vig: 1.2 }, at: (t, p, u) => { const k = E.inOut(prog(u, 0.05, 0.6)); return profC(2, { x: 960, y: 905, s: 1.02, pose: { ...POSE.pe, tronco: -5 * k, cab: -10 * k, brN: { to: [lerp(60, 66, k), lerp(-250, -322, k)] }, brT: { to: [lerp(74, 78, k), lerp(-250, -330, k)] } }, propN: (x, y) => jarroJ(x + 8, y + 14, 0.8, -26 - 20 * k), rosto: { giro: 0.5, piscar: k > 0.6 ? 1 : 0 } }); }, cam: CR('pf2', 40, 50, 1.9, 2.15), por: (t, p, u, c) => luzTela(c, 800, 700, 420, 0.4) }, '1 Reis 18:4');
// 12. "Enquanto isso, centenas de profetas de outros deuses comiam à mesa da rainha." (1 Reis 18:19)
const T13B = pw(12, 'comiam') - 0.3;
const COME = (t, i) => { const q = Math.max(0, Math.sin(t * 2.1 + i * 1.7)); return { quadril: [0, 60], tronco: 5 + 3 * q, cab: 4, peN: [30, 0, 0], peT: [60, 0, 0], brN: { to: [lerp(96, 72, q), lerp(-196, -300, q)] }, brT: { ang: [30, 80] } }; };
const BANQUETE = (t) => [[330, 0], [560, 1], [790, 2], [1130, 3], [1360, 4], [1590, 5]].map(([x, i]) => baalC(i, { x, y: 905, s: 0.92, dir: x < 960 ? 1 : -1, pose: COME(t, i), propN: i % 2 ? tacaJ : (a, b) => `<ellipse cx="${f1(a + 8)}" cy="${f1(b - 10)}" rx="18" ry="12" fill="#D79A54" ${stk(4)}/>`, rosto: { giro: 0.55, curva: 0.6, olhar: [0.5, 0.2], abre: Math.max(0, Math.sin(t * 9 + i * 2)) * 0.35 } })).join('') + mesaJ(210, 1710, 792, 3);
PlJ(at(12), T13B, { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: BANQUETE, cam: (t, p) => [lerp(620, 1240, E.inOut(p)), 640, 1.55] }, '1 Reis 18:19');
PlJ(T13B, at(13), { set: (t) => palacioJ(t, { trono: 960 }), fim: INTERIOR, at: (t) => NO_TRONO(t, { x: 965, y: 860, pose: { quadril: [-10, 78], tronco: -4, cab: -2, peN: [52, 0, 0], peT: [80, 0, 0], brN: { to: [84, -300 - Math.sin(t * 1.6) * 6] }, brT: { ang: [28, 80] } }, propN: tacaJ, rosto: { giro: 0.4, olhar: [0.5, 0.2], curva: 0.8, sobr: [0.3, 0.2] } }) + BANQUETE(t), cam: [[960, 560, 2.0], [960, 570, 1.12]], ez: E.inOut }, '1 Reis 18:19');
// 13. "Até o dia em que um homem desafiou todos eles." o vulto contra a luz
PlJ(at(13), at(14), { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', sol: [960, 420] }), fim: { ...TARDE, vig: 1.3 }, at: (t, p, u) => { const A = anda(u, 720, 1, 1.0, 0.75); return eliasC({ ...A, y: 935, vento: 0.7 + Math.sin(t * 2) * 0.2, pose: { ...A.pose, brT: { to: [84, -210] } }, propT: cajadoC({}), propAtras: true, rosto: { giro: 0.7 } }); }, cam: (t, p) => [ULT.el.cab[0] + 60, lerp(700, 600, E.inOut(p)), lerp(1.15, 1.4, p)], pp: 4 }, '1 Reis 18:19');
// 14. "O nome dele era Elias."
PlJ(at(14), at(15), { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [1400, 380] }), fim: TARDE, at: (t) => eliasC({ x: 960, y: 935, s: 1.05, vento: 0.7, pose: { ...POSE.firme, brT: { to: [84, -210] } }, propT: cajadoC({}), propAtras: true, rosto: { giro: 0.5, sobr: [0.7, -0.1], olhar: [0.4, 0] } }), cam: CR('el', 20, 40, 1.9, 2.5) }, '1 Reis 18:19');


// ====================================================================== planos3.js
// Planos 3: segunda cena, o Carmelo, o recado e o deserto (frases 16 a 32; 1 Reis 18:20 a 19:8).
const BAALS = (t, o = {}) => (o.lista || [[250, 0.8, 0, -44], [420, 0.8, 1, -40], [590, 0.8, 2, -46], [760, 0.8, 3, -42], [930, 0.8, 4, -44], [150, 1, 5, 0], [350, 1.02, 6, 6], [560, 1, 7, 2], [780, 1.02, 8, 8], [1000, 1, 9, 0]]).map(([x, s, i, dy], n) => baalC(i, { x: x + (o.dx ? o.dx(n) : 0), y: 940 + dy - (o.pula ? Math.abs(Math.sin(t * 6 + n * 1.3)) * 26 * o.pula : 0), s, pose: o.pose ? o.pose(n) : { ...POSE.firme, brN: { ang: [18, 78] }, brT: { ang: [24, 82] } }, rosto: { giro: 0.6, olhar: [0.6, 0], sobr: [0.4, 0], ...(o.rosto ? o.rosto(n) : {}) } })).join('');
// a multidão de profetas de Baal ao fundo (os quatrocentos e cinquenta, de longe)
const baalLonge = (x0, x1, y, n, seed) => memo('jnBL' + x0 + seed, () => { const r = rng(seed); let s = ''; for (let f = 0; f < 3; f++) for (let i = 0; i < n; i++) { const x = lerp(x0, x1, (i + r() * 0.7) / n), yy = y + f * 26 + r() * 8, h = 100 + f * 10; s += `<path d="M ${f1(x - h * 0.2)} ${f1(yy)} L ${f1(x - h * 0.14)} ${f1(yy - h * 0.66)} Q ${f1(x)} ${f1(yy - h * 0.8)} ${f1(x + h * 0.14)} ${f1(yy - h * 0.66)} L ${f1(x + h * 0.2)} ${f1(yy)} Z" fill="${['#3A2A4E', '#4A2A3E', '#33304E'][(i + f) % 3]}" ${stk(3.5)}/><circle cx="${f1(x)}" cy="${f1(yy - h * 0.86)}" r="${f1(h * 0.15)}" fill="${['#C68B59', '#B97A4A', '#A86B3C'][i % 3]}" ${stk(3.5)}/>`; } return s; });
// 15. "No monte Carmelo, eram quatrocentos e cinquenta profetas de Baal de um lado. E Elias do outro."
const T17B = pw(15, 'profetas') - 0.25, T17C = pw(15, 'elias') - 0.45;
PlJ(at(15), T17B, { set: (t) => [...carmeloC(t, {}), camada(0.85, baalLonge(-300, 1500, 800, 30, 3) )], at: (t) => BAALS(t), cam: [[420, 640, 1.5], [860, 600, 1.12]], ez: E.inOut }, '1 Reis 18:22');
PlJ(T17B, T17C, { set: (t) => [...carmeloC(t, { foco: 'perto' }), camada(0.85, baalLonge(-300, 1500, 800, 30, 3), 'dcBlur2')], at: (t) => BAALS(t), cam: (t, p) => [lerp(330, 830, p), 600, 1.95] }, '1 Reis 18:22');
PlJ(T17C, at(16), { set: (t) => carmeloC(t, {}), at: (t) => eliasC({ x: 1260, y: 935, s: 1.0, dir: -1, vento: -0.4, pose: { ...POSE.firme, brT: { to: [84, -210] } }, propT: cajadoC({}), propAtras: true, rosto: { giro: 0.6, sobr: [0.5, 0], olhar: [0.6, 0], piscar: piscar(t, 3) } }), cam: [[1180, 560, 1.7], [1040, 580, 1.12]], ez: E.out, pp: 9 }, '1 Reis 18:22');
// 16. "O combinado era simples: o deus que respondesse com fogo, esse era Deus."
const T18B = pw(16, 'deus') - 0.3, T18C = pw(16, 'esse') - 0.3;
const EL18 = (t, o = {}) => { const k = E.inOut(prog(t, pw(16, 'combinado') - 0.1, pw(16, 'simples'))); return eliasC({ x: 960, y: 935, s: 1.02, vento: 0.4, pose: { ...POSE.firme, brN: { ang: [lerp(10, 48, k), lerp(20, 86 + Math.sin(t * 3) * 6, k)] }, brT: { ang: [lerp(6, 40, k), lerp(16, 78, k)] } }, rosto: { giro: 0.4, abre: voz(t, 16), sobr: [0.4, 0.1], olhar: [0.4, 0] }, ...o }); };
PlJ(at(16), T18B, { set: (t) => carmeloC(t, {}), at: (t) => altarB(470, 900, 0.85) + altarC(1450, 905, 0.9) + EL18(t), cam: [[960, 620, 1.12], [960, 600, 1.35]] }, '1 Reis 18:24');
PlJ(T18B, T18C, { set: (t) => carmeloC(t, { foco: 'perto' }), at: (t) => altarC(960, 905, 1.3) , cam: [[960, 700, 1.5], [960, 640, 2.0]] }, '1 Reis 18:24');
PlJ(T18C, at(17), { set: (t) => carmeloC(t, { foco: 'perto' }), at: (t) => { const k = EZ.over(prog(t, T18C + 0.05, T18C + 0.4)); return EL18(t, { pose: { ...POSE.firme, cab: -6 * k, brN: { ang: [10, 24] }, brT: { ang: [lerp(40, 128, k), lerp(78, 168, k)] } }, rosto: { giro: 0.5, abre: voz(t, 16), sobr: [0.6, 0.1], olhar: [0.4, -0.6 * k] } }); }, cam: CR('el', 30, 10, 1.7, 1.95) }, '1 Reis 18:24');
// 17. "Os profetas de Baal clamaram da manhã até a tarde. Ninguém respondeu."
const T19B = pw(17, 'até') - 0.25, T19C = pw(17, 'ninguém') - 0.35;
const LISTA19 = [[560, 0.96, 0, -20], [740, 1, 1, 4], [1190, 1, 2, 4], [1370, 0.96, 3, -20], [380, 1.0, 4, 14], [1560, 1.0, 5, 14]];
const clamor = (t, can) => LISTA19.map(([x, s, i, dy], n) => { const q = Math.sin(t * 5 + n * 1.4), pu = Math.abs(Math.sin(t * 6 + n)) * 22 * (1 - can); return baalC(i, { x, y: 935 + dy - pu, s, dir: x < 960 ? 1 : -1, pose: mixPose({ ...POSE.firme, tronco: -4, cab: -10, brN: { ang: [-152 + q * 8, -168 + q * 12] }, brT: { ang: [146 - q * 10, 166 - q * 8] } }, { ...AJOELHA, tronco: 22, cab: 14, brN: { ang: [30, 40] }, brT: { ang: [36, 44] } }, can), rosto: { giro: 0.45, olhar: [0.3, lerp(-0.7, 0.6, can)], abre: can < 0.5 ? 0.35 + 0.35 * Math.abs(Math.sin(t * 8 + n * 1.9)) : 0.12, sobr: [-0.4, 0.4], piscar: can > 0.5 ? 0.4 : 0 } }); }).join('');
PlJ(at(17), T19B, { set: (t) => carmeloC(t, { sol: [430, 240] }), fim: { sol: [430, 240, 900, 0.42] }, at: (t) => altarB(960, 900, 1.0) + clamor(t, 0), cam: [[960, 590, 1.12], [960, 570, 1.32]] }, '1 Reis 18:26');
PlJ(T19B, T19C, { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', sol: [1500, 480] }), fim: TARDE, at: (t) => altarB(960, 900, 1.0) + clamor(t, 1), cam: [[960, 640, 1.4], [960, 630, 1.55]] }, '1 Reis 18:29');
PlJ(T19C, at(18), { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [1500, 480] }), fim: { ...TARDE, vig: 1.2 }, at: (t) => altarB(960, 905, 1.25), cam: [[960, 700, 2.0], [960, 620, 1.35]], ez: E.out }, '1 Reis 18:29');
// 18. "Elias orou. E o fogo do Senhor caiu e queimou tudo: o sacrifício, a lenha e até as pedras do altar."
const T20B = pw(18, 'fogo') - 0.35, T20C = pw(18, 'sacrifício') - 0.35, T20D = pw(18, 'pedras') - 0.4, T20E = fim(18) + 0.1, T20Q = pw(18, 'caiu') - 0.15;
PlJ(at(18), T20B, { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [420, 420] }), fim: TARDE, at: (t) => { const k = E.inOut(prog(t, at(18) + 0.05, at(18) + 0.7)); return eliasC({ x: 900, y: 935, s: 1.04, vento: 0.5, pose: { ...POSE.firme, tronco: -3 * k, cab: -12 * k, brN: { ang: [lerp(20, 74, k), lerp(60, 128, k)] }, brT: { ang: [lerp(26, 112, k), lerp(66, 156, k)] } }, rosto: { giro: 0.5, piscar: k > 0.6 ? 1 : 0, sobr: [-0.3, 0.3] } }); }, cam: CR('el', 50, 20, 1.6, 1.9) }, '1 Reis 18:36');
const CENA20 = (t, o = {}) => altarC(1160, 905, 1.0, t, o.fogo || 0) + eliasC({ x: 560, y: 935, s: 1.0, vento: 0.5 + (o.fogo || 0) * 0.6, pose: { ...POSE.firme, tronco: -4 - 5 * (o.fogo || 0), brN: { ang: [74, 128] }, brT: { ang: [112, 156] } }, rosto: { giro: 0.6, olhar: [0.6, -0.4], arreg: 0.5 * (o.fogo || 0) } });
PlJ(T20B, T20C, { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', sol: [420, 420] }), fim: { ...TARDE, vig: 1.3 }, at: (t) => { const k = E.in ? E.in(prog(t, T20Q, T20Q + 0.22)) : prog(t, T20Q, T20Q + 0.22); return CENA20(t, { fogo: prog(t, T20Q + 0.2, T20Q + 0.5) }) + fogoCeu(1160, 780, t, k); }, cam: (t, p) => [lerp(960, 1010, p), lerp(480, 520, p), lerp(1.02, 1.18, p), tremer(t, T20Q + 0.2, 34, 1.1)] }, '1 Reis 18:38');
PlJ(T20C, T20D, { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [420, 420] }), fim: { ...TARDE, vig: 1.3 }, at: (t) => altarC(960, 905, 1.3, t, 1) + fogoCeu(960, 740, t, 1, 0.9), cam: (t, p) => [960, lerp(620, 680, p), lerp(1.4, 1.75, p), [Math.sin(t * 40) * 3, Math.cos(t * 33) * 3]] }, '1 Reis 18:38');
PlJ(T20D, T20E, { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [420, 420] }), fim: { ...TARDE, vig: 1.3 }, at: (t) => { const k = E.inOut(prog(t, T20D + 0.2, T20E)); return `<ellipse cx="960" cy="905" rx="300" ry="34" fill="#2A1E1A" opacity="${r3(k)}"/>` + (k < 0.98 ? `<g opacity="${r3(1 - k * 0.9)}" transform="translate(0 ${f1(905 * k * 0.55)}) scale(1 ${r3(1 - k * 0.55)})">${altarC(960, 905, 1.3, t, 1 - k * 0.3)}</g>` : '') + OP(1 - k, fogoCeu(960, 740, t, 1, 0.9 * (1 - k * 0.5))); }, cam: [[960, 700, 1.7], [960, 690, 1.5]] }, '1 Reis 18:38');
PlJ(T20E, at(19), { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', sol: [420, 420] }), fim: { ...TARDE, vig: 1.2 }, at: (t) => { const k = i => E.inOut(prog(t, T20E - 0.2 + i * 0.05, T20E + 0.7 + i * 0.05)); return `<ellipse cx="1160" cy="905" rx="240" ry="28" fill="#2A1E1A"/>` + eliasC({ x: 700, y: 925, s: 0.95, vento: 0.5, pose: POSE.firme, rosto: { giro: 0.6 } }) + [[330, 0], [500, 1], [1480, 2], [1650, 3], [1330, 4]].map(([x, i]) => povoJ(i, { x, y: 950 + (i % 2) * 18, s: 0.95, dir: x < 1100 ? 1 : -1, pose: mixPose(POSE.pe, PROSTRA, k(i)), rosto: { giro: 0.6, piscar: k(i) } })).join(''); }, cam: [[960, 620, 1.3], [960, 610, 1.1]], ez: E.out }, '1 Reis 18:39');
// 19. "Naquele dia, os profetas de Baal foram mortos." levados pelo povo, de longe, contra o sol
PlJ(at(19), at(20), { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', sol: [960, 470] }), fim: { ...TARDE, vig: 1.4 }, at: (t, p, u) => `<g filter="url(#dcSilhueta)">` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const A = anda(u + i * 0.21, 620 + i * 190, -1, 0.8, 0.62); return i % 3 === 1 ? povoJ(i % 4, { ...A, y: 850, pose: { ...A.pose, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true }) : baalC(i, { ...A, y: 850, pose: { ...A.pose, cab: 18, tronco: 8, brN: { ang: [-14, -4] }, brT: { ang: [-18, -6] } } }); }).join('') + '</g>', cam: [[1000, 600, 1.3], [960, 560, 1.12]], pp: 4 }, '1 Reis 18:40');
// 20. "Acabe contou tudo a Jezabel."
PlJ(at(20), at(21), { set: (t) => palacioJ(t, { jan: 960, cols: [430, 1490], tochas: [620, 1300] }), fim: INTERIOR, at: (t) => { const q = Math.sin(t * 5); return acabeC({ x: 760, y: 930, s: 1.04, pose: { ...POSE.pe, tronco: 5, brN: { ang: [48 + q * 8, 104 + q * 14] }, brT: { ang: [40 - q * 6, 92 - q * 12] } }, rosto: { giro: 0.6, abre: 0.25 + 0.3 * Math.abs(Math.sin(t * 9)), arreg: 0.4, sobr: [-0.4, 0.5], olhar: [0.6, 0] } }) + jezabelC({ x: 1130, y: 930, s: 1.0, dir: -1, pose: { ...POSE.pe, brN: { ang: [18, 100] }, brT: { ang: [14, 96] } }, rosto: { giro: 0.55, sobr: [0.9, -0.1], olhar: [0.6, 0], boca: 'triste' } }); }, cam: [[960, 590, 1.35], [1010, 580, 1.6]] }, '1 Reis 19:1');
// 21. "E ela mandou um mensageiro a Elias. Com um recado:"
const T23B = pw(21, 'com') - 0.3;
const mensC = (o) => servoC(1, { c: { robe: '#8A6A4A', sash: '#5A3A22', trim: '#5A3A22' }, ...o });
PlJ(at(21), T23B, { set: (t) => palacioJ(t, { trono: 620 }), fim: INTERIOR, at: (t, p, u) => { const k = EZ.over(prog(u, 0.1, 0.45)), A = anda(Math.max(0, u - 0.7), 1120, 1, 1.0, 1.2); return jezabelC({ x: 740, y: 930, s: 1.02, pose: { ...POSE.pe, brN: { ang: [lerp(10, 84, k), lerp(20, 88, k)] } }, rosto: { giro: 0.65, sobr: [0.9, -0.1], olhar: [0.6, 0] } }) + mensC({ ...A, y: 935, dir: u > 0.7 ? 1 : -1, pose: u > 0.7 ? A.pose : { ...POSE.pe, tronco: 14, cab: 12 }, rosto: { giro: 0.65, olhar: [0.5, 0.2] } }); }, cam: [[940, 600, 1.35], [980, 590, 1.5]] }, '1 Reis 19:2');
PlJ(T23B, at(22), { set: (t) => palacioJ(t, { trono: 960 }), fim: INTERIOR, at: (t) => jezabelC({ x: 960, y: 930, s: 1.06, rosto: { giro: 0.5, sobr: [0.9, -0.2], olhar: [0.6, 0] } }), cam: CR('jz', 10, 40, 2.0, 2.3) }, '1 Reis 19:2');
// 22. "'Que os deuses me castiguem com todo o rigor, caso amanhã nesta hora eu não faça com a sua vida o que você fez com a deles.'"
const T24B = pw(22, 'caso') - 0.3, T24C = pw(22, 'faça') - 0.3;
PlJ(at(22), T24B, { set: (t) => palacioJ(t, { trono: 960 }), fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, at(22) + 0.1, at(22) + 0.8)); return jezabelC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.pe, tronco: -2 * k, brN: { ang: [12, 70] }, brT: { ang: [lerp(10, 124, k), lerp(20, 168 + Math.sin(t * 4) * 5, k)] } }, rosto: { giro: 0.45, abre: voz(t, 22), sobr: [1, -0.1], olhar: [0.3, -0.2 * k] } }); }, cam: CR('jz', 20, 60, 1.6, 1.85) }, '1 Reis 19:2');
const RECADO = (t, o = {}) => mensC({ x: 720, y: 930, s: 1.0, pose: { ...POSE.pe, tronco: 3, brN: { ang: [44 + Math.sin(t * 4) * 5, 92] } }, rosto: { giro: 0.62, abre: voz(t, 22), sobr: [0.3, 0], olhar: [0.6, 0] } }) + eliasC({ x: 1160, y: 935, s: 1.02, dir: -1, pose: { ...POSE.pe, tronco: -4 * (o.m || 0), brN: { ang: [14, 60] } }, rosto: { giro: 0.55, olhar: [0.6, 0], arreg: 0.6 * (o.m || 0), sobr: [-0.5 * (o.m || 0), 0.5 * (o.m || 0)] } });
PlJ(T24B, T24C, { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [420, 400] }), fim: TARDE, at: (t) => RECADO(t, { m: prog(t, T24B + 0.6, T24C) }), cam: [[940, 590, 1.4], [970, 580, 1.6]] }, '1 Reis 19:2');
PlJ(T24C, at(23), { set: (t) => palacioJ(t, { trono: 960 }), fim: INTERIOR, at: (t) => jezabelC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.pe, tronco: 4, brN: { ang: [30, 128] } }, rosto: { giro: 0.35, abre: voz(t, 22), sobr: [1.1, -0.2], olhar: [0.2, 0], piscar: 0 } }), cam: CR('jz', 5, 40, 2.3, 2.9) }, '1 Reis 19:2');
// 23. "Traduzindo: amanhã, a esta hora, você morre."
PlJ(at(23), at(24), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [420, 400] }), fim: TARDE, at: (t) => { const k = E.inOut(prog(t, pw(23, 'você') - 0.4, pw(23, 'morre'))); return eliasC({ x: 960, y: 935, s: 1.06, dir: -1, pose: { ...POSE.pe, tronco: -5 * k, brN: { ang: [14, 60 + 40 * k] } }, rosto: { giro: 0.45, olhar: [0.6 - 0.4 * k, 0], arreg: 0.8 * k, sobr: [-0.7 * k, 0.6 * k], boca: k > 0.5 ? 'o' : 'reta', abre: 0.15 * k } }); }, cam: CR('el', -10, 40, 1.8, 2.5) }, '1 Reis 19:2');
// 24. "E o homem que tinha acabado de ver o fogo cair teve medo. E fugiu pra salvar a vida."
const T26B = pw(24, 'teve') - 0.3, T26C = pw(24, 'fugiu') - 0.35;
PlJ(at(24), T26B, { set: (t) => carmeloC(t, { ceu: 'dcCeuTarde', sol: [420, 420] }), fim: { ...TARDE, vig: 1.3 }, at: (t) => CENA20(t, { fogo: 1 }) + fogoCeu(1160, 780, t, 1), cam: [[700, 560, 1.7], [820, 540, 1.25]] }, '1 Reis 18:38');
PlJ(T26B, T26C, { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [420, 400] }), fim: { ...TARDE, vig: 1.3 }, at: (t) => { const tr = Math.sin(t * 33) * 1.6; return eliasC({ x: 960 + tr, y: 935, s: 1.06, dir: 1, pose: { ...POSE.pe, tronco: -4, brN: { ang: [30, 130] }, brT: { ang: [36, 134] } }, rosto: { giro: 0.4, olhar: [-0.7, 0], arreg: 0.9, sobr: [-0.8, 0.8], boca: 'o', abre: 0.25 } }); }, cam: CR('el', 20, 50, 2.0, 2.35) }, '1 Reis 19:3');
const FOGE = (t, u, o = {}) => { const A = corre(u, 420, 1, 0.95, 1.4); return poC(t, t - (u % 0.4), A.x - 60, 935, { n: 4, r: 34, dur: 0.6, op: 0.5 }) + eliasC({ ...A, y: 935, vento: 1.1, rosto: { giro: 0.7, arreg: 0.6, sobr: [-0.6, 0.6], boca: 'o', abre: 0.3 }, ...o }); };
PlJ(T26C, at(25), { set: (t) => desertoJ(t, {}), fim: TARDE, at: (t, p, u) => FOGE(t, u), cam: (t, p) => [ULT.el.cab[0] + 170, 600, lerp(1.45, 1.25, p)], pp: 5 }, '1 Reis 19:3');
// 25. "Quatrocentos e cinquenta profetas não fizeram Elias recuar. Um recado dela fez."
const T27B = pw(25, 'recado') - 0.4;
PlJ(at(25), T27B, { set: (t) => [...carmeloC(t, {}), camada(0.85, baalLonge(300, 2100, 800, 30, 9))], at: (t) => eliasC({ x: 560, y: 945, s: 1.08, vento: -0.3, pose: { ...POSE.firme, brT: { to: [84, -210] } }, propT: cajadoC({}), propAtras: true, rosto: { giro: 0.7, sobr: [0.8, -0.1], olhar: [0.6, 0] } }) + BAALS(t, { lista: [[1080, 0.95, 0, -10], [1240, 1, 1, 4], [1420, 0.96, 2, -8], [1600, 1, 3, 6], [1780, 0.97, 4, -6]], rosto: () => ({ giro: 0.6, sobr: [0.9, 0] }) }).replace(/^/, ''), cam: [[900, 590, 1.12], [820, 590, 1.3]] }, '1 Reis 18:22');
PlJ(T27B, at(26), { set: (t) => desertoJ(t, {}), fim: { ...TARDE, vig: 1.3 }, at: (t, p, u) => FOGE(t, u, { s: 0.62 }), cam: [[960, 560, 1.0], [1000, 580, 1.12]], pp: 6 }, '1 Reis 19:3');
// 26. "Ele andou um dia inteiro deserto adentro, sentou debaixo de um arbusto e pediu pra morrer:"
const T28B = pw(26, 'sentou') - 0.3, T28C = pw(26, 'pediu') - 0.3;
PlJ(at(26), T28B, { set: (t) => desertoJ(t, { ceu: 'dcCeu', sol: [960, 170] }), fim: { sol: [960, 170, 1000, 0.5], tom: '#F8C060', tomOp: 0.2 }, at: (t, p, u) => { const A = anda(u, 760, 1, 1.0, 0.55); return eliasC({ ...A, y: 940, vento: 0.1, pose: { ...A.pose, tronco: 14, cab: 14, brN: { ang: [A.pose.brN.ang[0] * 0.5, 10] }, brT: { ang: [A.pose.brT.ang[0] * 0.5, 10] } }, rosto: { giro: 0.65, piscar: 0.45, sobr: [-0.6, 0], abre: 0.12, olhar: [0.3, 0.6] } }); }, cam: (t, p) => [ULT.el.cab[0] + 60, 610, lerp(1.2, 1.5, p)] }, '1 Reis 19:4');
const SOB = (t, o = {}) => eliasC({ x: 940, y: 945, s: 1.0, pose: { ...SENTA_J, tronco: 12, cab: 18, ...(o.pose || {}) }, rosto: { giro: 0.5, olhar: [0.2, 0.8], sobr: [-0.7, 0.2], boca: 'triste', piscar: 0.35, ...(o.rosto || {}) } });
const GIESTA = () => giestaC(1040, 900, 1.45);
PlJ(T28B, T28C, { set: (t) => desertoJ(t), fim: TARDE, meio: GIESTA, meioK: 1, meioF: null, at: (t) => { const k = E.inOut(prog(t, T28B, T28B + 0.7)); return SOB(t, { pose: { quadril: [lerp(0, -14, k), lerp(20, 96, k)], peN: [lerp(20, 64, k), 0, 0], peT: [lerp(40, 92, k), 0, 0] } }); }, cam: [[960, 640, 1.15], [960, 650, 1.35]] }, '1 Reis 19:4');
PlJ(T28C, at(27), { set: (t) => desertoJ(t), fim: TARDE, meio: GIESTA, meioK: 1, meioF: null, at: (t) => { const k = E.inOut(prog(t, T28C, T28C + 0.6)); return SOB(t, { pose: { cab: lerp(18, -14, k), tronco: lerp(12, 2, k) }, rosto: { olhar: [0.2, lerp(0.8, -0.7, k)], piscar: lerp(0.35, 0, k) } }); }, cam: CR('el', 30, 40, 1.6, 1.8) }, '1 Reis 19:4');
// 27. "'Já tive o bastante, Senhor.'"
PlJ(at(27), at(28), { set: (t) => desertoJ(t), fim: { ...TARDE, vig: 1.3 }, meio: GIESTA, meioK: 1, meioF: 'dcBlur2', at: (t) => SOB(t, { pose: { cab: -14, tronco: 2 }, rosto: { giro: 0.4, abre: voz(t, 27) * 0.7, olhar: [0.2, -0.7], sobr: [-0.9, 0.3], piscar: 0.15 } }), cam: CR('el', 10, 30, 2.2, 2.6) }, '1 Reis 19:4');
// 28. "Se você já deu tudo de si e mesmo assim quis desistir, você entende esse homem." ele deita, o deserto em volta
const T30B = pw(28, 'você#2') - 0.35;
const DORME = (t, o = {}) => deitado(eliasC, { x: 1220, y: 906, s: 0.98, rosto: { giro: 0.5, piscar: 1, sobr: [-0.3, 0.2] }, ...o });
PlJ(at(28), T30B, { set: (t) => desertoJ(t), fim: { ...TARDE, vig: 1.3 }, meio: GIESTA, meioK: 1, meioF: null, at: (t) => SOB(t, { pose: { tronco: 24, cab: 26, brN: { ang: [50, 60] }, brT: { ang: [54, 64] } }, rosto: { piscar: 1 } }), cam: [[950, 660, 1.9], [960, 580, 1.0]], ez: E.inOut }, '1 Reis 19:4');
PlJ(T30B, at(29), { set: (t) => desertoJ(t, { ceu: 'dcCeu', estrelas: true }), noite: true, fim: LUA_J, meio: GIESTA, meioK: 1, meioF: null, luz: () => [860, 800, 620], at: (t) => DORME(t), cam: [[940, 790, 1.4], [900, 820, 1.7]] }, '1 Reis 19:5');
// 29. "Elias não morreu ali. Um anjo acordou ele e mandou ele comer."
const LUZ_AN = (t) => [720, 720, 560 + 460 * E.inOut(prog(t, pw(29, 'anjo') - 0.5, pw(29, 'anjo') + 0.2)) + 1];
const T31B = pw(29, 'acordou') - 0.25, T31C = pw(29, 'comer') - 0.5, FAN = { tom: '#FFE2A0', tomOp: 0.3, vig: 1.0 };
PlJ(at(29), T31B, { set: (t) => desertoJ(t, { ceu: 'dcCeu', estrelas: true }), noite: true, luz: LUZ_AN, fim: { ...FAN, tomOp: 0.12 }, meio: GIESTA, meioK: 1, meioF: null, at: (t) => { const k = E.inOut(prog(t, pw(29, 'anjo') - 0.5, pw(29, 'anjo') + 0.1)); return DORME(t) + `<circle cx="560" cy="640" r="${f1(420 * k)}" fill="url(#jnQuente)" opacity="0.7" style="mix-blend-mode:screen"/>` + OP(k, anjoC({ x: 560, y: 935, s: 1.0, pose: { ...POSE.pe, tronco: 8, cab: 10 }, rosto: { giro: 0.6, olhar: [0.5, 0.7], curva: 0.4 } })); }, cam: [[900, 800, 1.5], [830, 710, 1.4]] }, '1 Reis 19:5');
PlJ(T31B, T31C, { set: (t) => desertoJ(t, { ceu: 'dcCeu', estrelas: true }), noite: true, luz: LUZ_AN, fim: { ...FAN, tomOp: 0.12 }, meio: GIESTA, meioK: 1, meioF: null, at: (t) => { const k = E.inOut(prog(t, T31B, T31B + 0.4)), ac = prog(t, T31B + 0.45, T31B + 0.7); return DORME(t, { x: 1240, rosto: { giro: 0.5, piscar: 1 - ac, olhar: [0, -0.3], arreg: 0.4 * ac } }) + `<circle cx="600" cy="640" r="520" fill="url(#jnQuente)" opacity="0.6" style="mix-blend-mode:screen"/>` + anjoC({ x: 610, y: 945, s: 1.0, pose: { ...AJOELHA, tronco: lerp(8, 16, k), cab: 12, brN: { to: [lerp(90, 150, k), lerp(-170, -96, k)] }, brT: { ang: [20, 50] } }, rosto: { giro: 0.6, olhar: [0.5, 0.8], curva: 0.5 } }); }, cam: [[790, 770, 1.6], [790, 780, 1.8]] }, '1 Reis 19:5');
PlJ(T31C, at(30), { set: (t) => desertoJ(t, { ceu: 'dcCeu', sol: [420, 330] }), fim: { sol: [420, 330, 900, 0.45] }, meio: GIESTA, meioK: 1, meioF: null, at: (t) => { const k = E.inOut(prog(t, T31C + 0.05, T31C + 0.55)); return jarroJ(1190, 915, 0.95) + SOB(t, { pose: { tronco: 6, cab: 8, brN: { to: [lerp(110, 66, k), lerp(-190, -262, k)] } }, rosto: { giro: 0.5, olhar: [0.4, 0.4], piscar: 0, boca: 'reta', abre: k > 0.9 ? 0.2 : 0.1, sobr: [-0.3, 0.3] } }).replace(/^/, '') + (() => { const m = ULT.el.maoN; return `<ellipse cx="${f1(m[0] + 14)}" cy="${f1(m[1] - 14)}" rx="34" ry="22" fill="#D79A54" ${stk(5)}/><circle cx="${f1(m[0])}" cy="${f1(m[1])}" r="16" fill="${ELIAS_N.skin}" ${stk(5)}/>`; })(); }, cam: CR('el', 60, 70, 1.6, 1.8) }, '1 Reis 19:6');
// 30. "E Jezabel ia usar um recado de novo. Só que, da próxima vez, com o selo do rei."
const T32B = pw(30, 'só') - 0.3, T32C = pw(30, 'selo') - 0.4;
PlJ(at(30), T32B, { set: (t) => palacioJ(t, { jan: 1210, cols: [520, 1620], tochas: [760] }), fim: INTERIOR, at: (t) => jezabelC({ x: 900, y: 930, s: 1.04, pose: { ...POSE.pe, brN: { ang: [14, 90] }, brT: { ang: [18, 94] } }, rosto: { giro: 0.8, olhar: [0.7, 0], sobr: [0.5, 0], curva: 0.3 } }), cam: [[1010, 590, 1.3], [980, 570, 1.55]] }, null);
PlJ(T32B, T32C, { set: (t) => palacioJ(t, { cols: [330, 1590] }), fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, T32B + 0.2, T32B + 0.9)); return jezabelC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.pe, brN: { ang: [lerp(10, 52, k), lerp(20, 128, k)] } }, propN: cartaC(), rosto: { giro: lerp(0.75, 0.3, k), olhar: [0.3, 0.2], sobr: [0.7, 0], curva: 0.5 * k } }); }, cam: CR('jz', 30, 60, 1.7, 1.95) }, null);
PlJ(T32C, at(31), { set: (t) => palacioJ(t, { cols: [330, 1590] }), fim: INTERIOR, at: (t) => jezabelC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.pe, brN: { ang: [52, 128] } }, propN: cartaC(), rosto: { giro: 0.3, olhar: [0.3, 0.2], sobr: [0.7, 0], curva: 0.5 } }), cam: CP('jz', 'maoN', -10, 20, 2.6, 4.2, E.inOut) }, null);


// ====================================================================== planos4.js
// Planos 4: terceira cena, a vinha de Nabote e as cartas (frases 33 a 57; 1 Reis 21).
// 31. "Em Jezreel, ao lado do palácio de Acabe, tinha uma vinha: uma plantação de uvas."
const T34B = pw(31, 'vinha') - 0.4;
PlJ(at(31), T34B, { set: (t) => vinhaC(t, {}), at: () => '', cam: [[420, 520, 1.45], [860, 580, 1.2]], ez: E.inOut }, '1 Reis 21:1');
PlJ(T34B, at(32), { set: (t) => vinhaC(t, { foco: 'perto' }), at: () => [[660, 990, 2.1, 4], [1160, 1000, 2.2, 7], [1660, 990, 2.1, 9]].map(([x, y, s, i]) => parreira(x, y, s, i)).join(''), cam: [[830, 690, 1.5], [1000, 680, 1.7]] }, '1 Reis 21:1');
// 32. "O dono era um homem chamado Nabote." ele cuida da parreira e olha para cá
const T35B = pw(32, 'chamado') - 0.3;
const CUIDA = (t, o = {}) => parreira(1180, 948, 1.5, 7) + naboteC({ x: 900, y: 940, s: 1.04, pose: { ...POSE.pe, tronco: 6, brN: { to: [120, -262 + Math.sin(t * 3) * 8] }, brT: { to: [140, -300 - Math.sin(t * 3) * 6] } }, rosto: { giro: 0.65, olhar: [0.6, -0.1], curva: 0.4 }, ...o });
PlJ(at(32), T35B, { set: (t) => vinhaC(t, {}), at: (t) => CUIDA(t), cam: [[1030, 610, 1.3], [1000, 600, 1.45]], pp: parreirasFrente(5) }, '1 Reis 21:1');
PlJ(T35B, at(33), { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => { const k = E.inOut(prog(t, T35B + 0.05, T35B + 0.5)); return CUIDA(t, { pose: { ...POSE.pe, tronco: lerp(6, 1, k), brN: { to: [lerp(120, 96, k), lerp(-262, -230, k)] }, brT: { to: [140, -290] } }, rosto: { giro: lerp(0.65, 0.2, k), olhar: [lerp(0.6, 0, k), 0], boca: 'sorri' } }); }, cam: CR('nb', 40, 40, 1.9, 2.2) }, '1 Reis 21:1');
// 33. "Acabe queria o terreno pra fazer uma horta. Ofereceu uma vinha melhor em troca. Ou dinheiro."
const T36B = pw(33, 'ofereceu') - 0.3, T36C = pw(33, 'dinheiro') - 0.55;
PlJ(at(33), T36B, { set: (t) => vinhaC(t, {}), at: (t, p, u) => { const A = anda(u, 560, 1, 1.02, 0.6), k = E.inOut(prog(t, pw(33, 'terreno') - 0.3, pw(33, 'terreno') + 0.3)); return acabeC({ ...A, y: 940, pose: { ...A.pose, brT: { ang: [lerp(A.pose.brT.ang[0], 82, k), lerp(A.pose.brT.ang[1], 90, k)] } }, rosto: { giro: 0.6, olhar: [0.6, 0], boca: 'sorri' } }); }, cam: [[900, 610, 1.25], [980, 600, 1.4]], pp: parreirasFrente(2) }, '1 Reis 21:2');
const OFERTA = (t, o = {}) => acabeC({ x: 720, y: 936, s: 1.04, pose: { ...POSE.pe, tronco: 4, brN: o.moeda ? { ang: [58, 92] } : { ang: [46 + Math.sin(t * 3.4) * 7, 96 + Math.sin(t * 3.4) * 12] }, brT: { ang: [20, 60] } }, propN: o.moeda ? (x, y) => `<path d="M ${f1(x - 26)} ${f1(y - 4)} Q ${f1(x - 34)} ${f1(y - 50)} ${f1(x - 6)} ${f1(y - 54)} L ${f1(x + 14)} ${f1(y - 54)} Q ${f1(x + 42)} ${f1(y - 50)} ${f1(x + 32)} ${f1(y - 4)} Q ${f1(x)} ${f1(y + 10)} ${f1(x - 26)} ${f1(y - 4)} Z" fill="#8A6440" ${stk(5)}/><path d="M ${f1(x - 10)} ${f1(y - 52)} l -8 -20 l 12 6 l 8 -10 l 8 10 l 12 -4 l -8 18" fill="#A47A50" ${stk(4)}/>` : null, rosto: { giro: 0.6, abre: 0.15 + 0.3 * Math.abs(Math.sin(t * 8)) * (o.cala ? 0 : 1), olhar: [0.6, 0], sobr: [-0.1, 0.3], boca: 'sorri' } }) + naboteC({ x: 1180, y: 936, s: 1.0, dir: -1, pose: { ...POSE.pe, brN: { ang: [10, 30] } }, rosto: { giro: 0.55, olhar: [0.6, o.moeda ? 0.4 : 0], sobr: [0.1, o.moeda ? 0.4 : 0.1], piscar: piscar(t, 2) } });
PlJ(T36B, T36C, { set: (t) => vinhaC(t, {}), at: (t) => OFERTA(t), cam: [[960, 600, 1.3], [960, 590, 1.45]] }, '1 Reis 21:2');
PlJ(T36C, at(34), { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => OFERTA(t, { moeda: true, cala: true }), cam: CP('ac', 'maoN', 60, -40, 2.1, 2.4) }, '1 Reis 21:2');
// 34. "Nabote respondeu: 'O Senhor me livre de dar a ti a herança dos meus pais!'"
const T37B = pw(34, 'herança') - 0.45;
PlJ(at(34), T37B, { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => { const k = E.inOut(prog(t, pw(34, 'senhor') - 0.2, pw(34, 'livre'))); return naboteC({ x: 960, y: 936, s: 1.06, dir: -1, pose: { ...POSE.pe, tronco: -2 * k, brN: { ang: [lerp(10, 62, k), lerp(30, 150, k)] } }, rosto: { giro: 0.5, abre: voz(t, 34, pw(34, 'O') - 0.05), olhar: [0.5, 0], sobr: [0.4, 0.2] } }); }, cam: CR('nb', -10, 60, 1.75, 2.0) }, '1 Reis 21:3');
PlJ(T37B, at(35), { set: (t) => vinhaC(t, {}), at: (t) => { const k = E.inOut(prog(t, T37B, T37B + 0.6)); return parreira(600, 946, 1.35, 6) + naboteC({ x: 860, y: 936, s: 1.02, dir: -1, pose: { ...POSE.pe, brN: { to: [lerp(60, 128, k), lerp(-230, -262, k)] }, brT: { ang: [16, 40] } }, rosto: { giro: 0.5, abre: voz(t, 34), olhar: [0.5, 0], sobr: [0.1, 0.4] } }); }, cam: [[800, 610, 1.6], [860, 600, 1.35]] }, '1 Reis 21:3');
// 35. "Era a terra da família dele." o pai e o menino plantando, na lembrança
PlJ(at(35), at(36), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', sol: [420, 380] }), fim: { ...TARDE, tomOp: 0.4 }, at: (t) => parreira(980, 946, 1.1, 8) + naboteC({ id: 'pa', x: 720, y: 936, s: 1.0, c: { robe: '#7E6A4A', beard: true, beardLen: 26, hair: '#E4DED2' }, pose: { ...POSE.pe, tronco: 8, cab: 10, brN: { ang: [44, 62] } }, rosto: { giro: 0.6, olhar: [0.6, 0.5], boca: 'sorri' } }) + naboteC({ id: 'fi', x: 1190, y: 940, s: 0.66, cab: 1.25, dir: -1, c: { robe: '#5E7E4A', beard: false, hairType: 'short', hair: '#3A2A20', rubor: true }, pose: { ...POSE.pe, brN: { to: [104, -250 + Math.sin(t * 4) * 8] }, brT: { to: [116, -270] } }, rosto: { giro: 0.55, olhar: [0.5, -0.4], boca: 'sorri' } }), cam: [[950, 640, 1.4], [950, 650, 1.6]] }, '1 Reis 21:3');
// 36. "E o rei de Israel foi pra casa, deitou na cama, virou o rosto pra parede e não quis comer."
const T39B = pw(36, 'deitou') - 0.25, T39C = pw(36, 'virou') - 0.2, T39D = pw(36, 'não') - 0.35;
PlJ(at(36), T39B, { set: (t) => palacioJ(t, { trono: 1500 }), fim: INTERIOR, at: (t, p, u) => { const A = anda(u, 720, 1, 1.05, 0.85); return acabeC({ ...A, y: 936, pose: { ...A.pose, tronco: 8, cab: 12 }, rosto: { giro: 0.6, olhar: [0.4, 0.6], sobr: [0.8, -0.1], boca: 'triste' } }); }, cam: (t, p) => [ULT.ac.cab[0] + 40, 610, lerp(1.4, 1.6, p)] }, '1 Reis 21:4');
const QUARTO = (t) => palacioJ(t, { cols: [240, 1720], tochas: [560] });
PlJ(T39B, T39C, { set: QUARTO, fim: { ...INTERIOR, vig: 1.3 }, at: (t) => { const k = EZ.over(prog(t, T39B, T39B + 0.35)); return `<g transform="translate(0 ${f1((1 - k) * -70)})">` + NA_CAMA(960, { rosto: { giro: 0.4, olhar: [0, -0.3], sobr: [0.8, -0.1], boca: 'triste' } }).replace(camaJ(960, 930, 1.08), '') + '</g>'; }, meio: () => camaJ(960, 930, 1.08), meioK: 1, meioF: null, cam: [[960, 690, 1.35], [900, 690, 1.5]] }, '1 Reis 21:4');
PlJ(T39C, T39D, { set: QUARTO, fim: { ...INTERIOR, vig: 1.3 }, at: (t) => NA_CAMA(960, { virado: true }), cam: [[820, 720, 1.9], [800, 720, 2.1]] }, '1 Reis 21:4');
const BANCO = (x) => `<path d="M ${x - 110} 846 L ${x + 110} 846 L ${x + 100} 940 M ${x - 100} 940 L ${x - 104} 850" fill="none" ${stk(12)}/><rect x="${x - 124}" y="820" width="248" height="28" rx="8" fill="#6B4A33" ${stk(6)}/><ellipse cx="${x}" cy="814" rx="78" ry="17" fill="#C9A45A" ${stk(5)}/><ellipse cx="${x - 22}" cy="794" rx="38" ry="24" fill="#D79A54" ${stk(5)}/><ellipse cx="${x + 26}" cy="798" rx="34" ry="21" fill="#C98842" ${stk(5)}/>`;
PlJ(T39D, at(37), { set: QUARTO, fim: { ...INTERIOR, vig: 1.3 }, at: (t) => NA_CAMA(960, { virado: true }) + BANCO(520), cam: [[640, 730, 1.7], [760, 700, 1.25]] }, '1 Reis 21:4');
// 37. "Jezabel entrou e, quando soube o motivo, disse:"
const T40B = pw(37, 'soube') - 0.3;
PlJ(at(37), T40B, { set: QUARTO, fim: INTERIOR, at: (t, p, u) => { const A = anda(u, 1760, -1, 1.04, 0.9); return NA_CAMA(820, { virado: true }) + jezabelC({ ...A, y: 940, rosto: { giro: 0.65, olhar: [0.6, 0], sobr: [0.4, 0.1] } }); }, cam: [[1120, 610, 1.15], [1080, 610, 1.3]] }, '1 Reis 21:5');
PlJ(T40B, at(38), { set: QUARTO, fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, T40B + 0.1, T40B + 0.7)); return jezabelC({ x: 960, y: 936, s: 1.06, dir: -1, pose: { ...POSE.pe, tronco: lerp(4, -2, k), brN: { ang: [lerp(10, -30, k), lerp(30, 40, k)] } }, rosto: { giro: 0.5, olhar: [0.5, 0.4], sobr: [lerp(0.1, 0.9, k), lerp(0.4, 0, k)], boca: k > 0.6 ? 'triste' : 'reta' } }); }, cam: CR('jz', -10, 50, 1.8, 2.1) }, '1 Reis 21:6');
// 38. "'É assim que você age como rei de Israel? Levante-se e coma! Anime-se. Conseguirei para você a vinha de Nabote.'"
const T41B = pw(38, 'levante-se') - 0.25, T41C = pw(38, 'conseguirei') - 0.35, T41D = pw(38, 'vinha') - 0.4;
PlJ(at(38), T41B, { set: QUARTO, fim: INTERIOR, at: (t) => NA_CAMA(700, { rosto: { giro: 0.2, olhar: [0, -0.8], sobr: [-0.3, 0.4] } }) + jezabelC({ x: 1230, y: 940, s: 1.04, dir: -1, pose: { ...POSE.pe, tronco: 6, brN: { ang: [66 + Math.sin(t * 4) * 5, 84 + Math.sin(t * 4) * 8] } }, rosto: { giro: 0.6, abre: voz(t, 38), olhar: [0.6, 0.5], sobr: [0.9, 0] } }), cam: [[1010, 640, 1.35], [1030, 620, 1.5]] }, '1 Reis 21:7');
PlJ(T41B, T41C, { set: QUARTO, fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, T41B + 0.1, T41B + 0.7)); return camaJ(700, 930, 1.08) + acabeC({ x: 760, y: 880, s: 1.0, semCapa: true, semCoroa: true, pose: { quadril: [-14, lerp(110, 86, k)], tronco: lerp(-24, 2, k), cab: lerp(-6, 2, k), peN: [70, 40, 0], peT: [98, 40, 0], brN: { ang: [20, 60] }, brT: { ang: [26, 66] } }, rosto: { giro: 0.55, olhar: [0.6, -0.5], sobr: [-0.4, 0.4] } }) + jezabelC({ x: 1210, y: 940, s: 1.04, dir: -1, pose: { ...POSE.pe, tronco: 2, brT: { ang: [lerp(20, 96, k), lerp(40, 150, k)] } }, rosto: { giro: 0.6, abre: voz(t, 38), olhar: [0.6, 0.2], sobr: [0.6, 0.1] } }); }, cam: [[980, 620, 1.35], [980, 610, 1.5]] }, '1 Reis 21:7');
PlJ(T41C, T41D, { set: QUARTO, fim: INTERIOR, at: (t) => jezabelC({ x: 960, y: 936, s: 1.06, dir: -1, pose: { ...POSE.pe, brN: { ang: [34, 132] } }, rosto: { giro: 0.45, abre: voz(t, 38), olhar: [0.4, 0.1], sobr: [0.6, 0], curva: 0.4 } }), cam: CR('jz', -10, 50, 1.9, 2.2) }, '1 Reis 21:7');
PlJ(T41D, at(39), { set: QUARTO, fim: { ...INTERIOR, vig: 1.35 }, at: (t) => jezabelC({ x: 960, y: 936, s: 1.06, dir: -1, pose: { ...POSE.pe, brN: { ang: [34, 132] } }, rosto: { giro: 0.25, abre: voz(t, 38), olhar: [0.1, 0], sobr: [0.8, 0], curva: 0.7, piscar: 0.15 } }), cam: CR('jz', -5, 25, 2.6, 3.1) }, '1 Reis 21:7');
// 39. "Ela escreveu cartas em nome de Acabe. E pôs nelas o selo do rei."
const T42B = pw(39, 'pôs') - 0.35, FMESA = { tom: '#F08A3C', tomOp: 0.2, vig: 1.25 };
PlJ(at(39), T42B, { set: tampoJ, fim: FMESA, at: (t, p) => cartaMesa(960, 520, 1.0, { esc: 0.12 + 0.62 * p, escreve: true }), cam: [[1010, 470, 1.15], [960, 500, 1.4]] }, '1 Reis 21:8');
const T42S = pw(39, 'selo');
PlJ(T42B, at(40), { set: tampoJ, fim: FMESA, at: (t) => { const k = kf(t, [[T42B, 0.05], [T42S - 0.25, 0.35], [T42S + 0.02, 1, E.in || EZ.lin]]), sai = E.inOut(prog(t, T42S + 0.45, T42S + 0.95)); return cartaMesa(960, 520, 1.0, { esc: 1, selo: k, feito: t > T42S, sai }); }, cam: (t, p) => [lerp(860, 730, p), lerp(560, 690, p), lerp(1.4, 2.1, E.inOut(p)), tremer(t, T42S, 10, 0.4)] }, '1 Reis 21:8');
// 40. "O plano estava nas cartas." a carta chega às autoridades de Jezreel
const anciao = (i, o) => povoJ(i, { c: { hairType: 'cloth', cloth: ['#5E4E6E', '#6E4A3A', '#4E5E6A'][i % 3], band: '#C9A45A', robe: ['#7E6A8A', '#8E6A4A', '#5E7282'][i % 3], sash: '#C9A45A', beard: true, beardLen: 24, hair: ['#A89E92', '#5E5248', '#C9C0B4'][i % 3] }, ...o });
const cartaLida = (x, y) => `<path d="M ${f1(x - 26)} ${f1(y - 92)} L ${f1(x + 84)} ${f1(y - 92)} L ${f1(x + 84)} ${f1(y + 56)} L ${f1(x - 26)} ${f1(y + 56)} Z" fill="#EFE2C2" ${stk(5)}/><rect x="${f1(x - 36)}" y="${f1(y - 104)}" width="130" height="22" rx="10" fill="#D9C497" ${stk(4.5)}/><rect x="${f1(x - 36)}" y="${f1(y + 46)}" width="130" height="22" rx="10" fill="#D9C497" ${stk(4.5)}/>` + [0, 1, 2, 3].map((k) => `<path d="M ${f1(x - 10)} ${f1(y - 66 + k * 22)} l ${[78, 70, 80, 40][k]} 0" stroke="#6E5A48" stroke-width="5" stroke-dasharray="9 6"/>`).join('') + `<circle cx="${f1(x + 60)}" cy="${f1(y + 28)}" r="12" fill="#B4262E" ${stk(4)}/>`;
const JZR = (t, o = {}) => jezreelC(t, { ceu: 'dcCeu', sol: [420, 220], ...o }), FJZ = { sol: [420, 220, 900, 0.42], raios: false };
PlJ(at(40), at(41), { set: JZR, fim: FJZ, at: (t) => anciao(1, { x: 700, y: 930, s: 0.98, rosto: { giro: 0.6, olhar: [0.6, 0.3], arreg: 0.3, sobr: [-0.3, 0.4] } }) + anciao(0, { x: 930, y: 940, s: 1.04, pose: { ...POSE.pe, cab: 12, brN: { ang: [30, 84] }, brT: { ang: [36, 86] } }, propN: cartaLida, rosto: { giro: 0.55, olhar: [0.4, 0.8], sobr: [-0.1, 0.3] } }) + anciao(2, { x: 1290, y: 930, s: 0.98, dir: -1, rosto: { giro: 0.6, olhar: [0.6, 0.3], sobr: [-0.3, 0.3] } }), cam: [[990, 590, 1.35], [1000, 590, 1.6]] }, '1 Reis 21:8-9');
// 41. "Reunir o povo e pôr Nabote sentado num lugar de destaque."
const T44B = pw(41, 'nabote') - 0.35;
const POVAO = (t, o = {}) => [[330, 0, -30], [500, 1, -24], [670, 2, -34], [1250, 3, -30], [1420, 4, -24], [1590, 5, -34], [230, 6, 8], [1700, 7, 8]].map(([x, i, dy], n) => povoJ(i, { x, y: 940 + dy, s: 0.92, dir: x < 960 ? 1 : -1, pose: { ...POSE.pe, ...(o.pose ? o.pose(n) : {}) }, rosto: { giro: 0.6, olhar: [0.6, 0], ...(o.rosto ? o.rosto(n) : {}) } })).join('');
const ESTRADO = `<rect x="760" y="880" width="400" height="70" rx="10" fill="#C9AE86" ${stk(6)}/><rect x="850" y="770" width="220" height="116" rx="10" fill="#8A6642" ${stk(6)}/>`;
const NAB_S = (t, o = {}) => naboteC({ x: 960, y: 880, s: 0.98, pose: { quadril: [-8, 92], tronco: 0, peN: [46, 0, 0], peT: [74, 0, 0], brN: { ang: [20, 70] }, brT: { ang: [26, 74] } }, rosto: { giro: 0.45, olhar: [0.4, 0], sobr: [-0.1, 0.2], piscar: piscar(t, 2) }, ...o });
PlJ(at(41), T44B, { set: JZR, fim: FJZ, at: (t) => { const k = E.out(prog(t, at(41), T44B)); return ESTRADO + `<g transform="translate(0 0)">` + POVAO(t, { pose: (n) => passo(t * 0.8 + n * 0.3, { S: 40 * (1 - k * 0.7) }) }) + '</g>'; }, cam: [[960, 590, 1.0], [960, 600, 1.12]], pp: 5 }, '1 Reis 21:9');
PlJ(T44B, at(42), { set: JZR, fim: FJZ, at: (t) => POVAO(t) + ESTRADO + NAB_S(t), cam: [[960, 620, 1.3], [960, 620, 1.65]] }, '1 Reis 21:9');
// 42. "Na frente dele, dois homens sem caráter, pra testemunhar que ele tinha amaldiçoado a Deus e ao rei."
const T45B = pw(42, 'testemunhar') - 0.3, T45C = pw(42, 'amaldiçoado') - 0.35;
const vilaoJ = (i, o) => ator({ id: 'vl' + i, tipo: 'tunica', alt: [1.02, 0.94][i], larg: [1.1, 0.98][i], ...o, c: { skin: peleJ(['#B97A4A', '#C68B59'][i]), hair: ['#1F1A1C', '#5E3A22'][i], hairType: 'short', beard: true, beardLen: [4, 14][i], robe: ['#5A4A5E', '#6E5A3A'][i], sash: '#3A2A22', shoe: '#3A2A22', rubor: false, browW: 10 } });
PlJ(at(42), T45B, { set: JZR, fim: FJZ, at: (t, p, u) => { const q = Math.min(u, 1.5), par = u >= 1.5; const A = anda(q, 385, 1, 1.02, 0.9), B = anda(q, 1560, -1, 1.02, 0.9); return ESTRADO + NAB_S(t, { rosto: { giro: 0.4, olhar: [-0.6, 0], sobr: [-0.3, 0.4] } }) + vilaoJ(0, { ...A, y: 950, pose: par ? POSE.firme : A.pose, rosto: { giro: 0.6, sobr: [0.9, 0], curva: 0.5, olhar: [0.6, 0] } }) + vilaoJ(1, { ...B, y: 950, pose: par ? POSE.firme : B.pose, rosto: { giro: 0.6, sobr: [0.9, 0], curva: 0.5, olhar: [0.6, 0] } }); }, cam: [[960, 610, 1.2], [960, 610, 1.4]] }, '1 Reis 21:10');
const APONTA = (t, i, t0) => { const k = EZ.over(prog(t, t0, t0 + 0.35)); return { ...POSE.firme, tronco: 5 * k, brT: { ang: [lerp(10, 86, k), lerp(20, 88 + Math.sin(t * 9 + i) * 3, k)] } }; };
PlJ(T45B, T45C, { set: (t) => JZR(t), fim: FJZ, at: (t) => ESTRADO + NAB_S(t, { rosto: { giro: 0.4, olhar: [-0.7, 0], arreg: 0.6, sobr: [-0.6, 0.6] } }) + vilaoJ(0, { x: 575, y: 950, s: 1.04, pose: APONTA(t, 0, T45B + 0.05), rosto: { giro: 0.65, sobr: [1, 0], abre: 0.25 + 0.4 * Math.abs(Math.sin(t * 9)), olhar: [0.6, 0] } }), cam: CR('vl0', 190, 50, 1.65, 1.85) }, '1 Reis 21:10');
PlJ(T45C, at(43), { set: (t) => JZR(t), fim: FJZ, at: (t) => POVAO(t, { rosto: () => ({ arreg: 0.7, sobr: [-0.4, 0.6], boca: 'o', abre: 0.25 }) }) + ESTRADO + NAB_S(t, { pose: { quadril: [-8, 92], tronco: -3, cab: Math.sin(t * 8) * 3, peN: [46, 0, 0], peT: [74, 0, 0], brN: { ang: [40, 110] }, brT: { ang: [44, 112] } }, rosto: { giro: 0.4 + Math.sin(t * 8) * 0.15, arreg: 0.8, sobr: [-0.8, 0.7], boca: 'o', abre: 0.3, olhar: [0.2, 0] } }) + vilaoJ(0, { x: 575, y: 952, s: 1.04, pose: APONTA(t, 0, T45C - 1), rosto: { giro: 0.65, sobr: [1, 0], abre: 0.2 } }) + vilaoJ(1, { x: 1350, y: 952, s: 1.04, dir: -1, pose: APONTA(t, 1, T45C), rosto: { giro: 0.65, sobr: [1, 0], abre: 0.25 + 0.4 * Math.abs(Math.sin(t * 9 + 1)), olhar: [0.6, 0] } }), cam: [[960, 610, 1.3], [960, 620, 1.6]] }, '1 Reis 21:10');
// 43. "E a última linha: 'Levem-no para fora e apedrejem-no até a morte.'"
const T46B = pw(43, 'levem-no') - 0.2;
PlJ(at(43), T46B, { set: tampoJ, fim: FMESA, at: () => cartaMesa(960, 520, 1.0, { feito: true, selo: 0, semMao: true }), cam: [[960, 440, 1.25], [960, 620, 1.55]] }, '1 Reis 21:10');
PlJ(T46B, at(44), { set: tampoJ, fim: { ...FMESA, vig: 1.5 }, at: () => cartaMesa(960, 520, 1.0, { feito: true, ultima: true }), cam: [[1210, 640, 2.4], [850, 660, 2.2]], ez: E.sine ? (p) => p : null }, '1 Reis 21:10');
// 44. "A mulher que matava os profetas de Deus mandou acusar um homem de amaldiçoar a Deus."
const T47B = pw(44, 'acusar') - 0.35;
PlJ(at(44), T47B, { set: (t) => palacioJ(t, { trono: 960 }), fim: INTERIOR, at: (t) => NO_TRONO(t, { x: 970, rosto: { giro: 0.4, olhar: [0.4, 0], sobr: [0.7, 0], curva: 0.4 } }), cam: [[960, 600, 1.35], [970, 590, 1.9]] }, null);
PlJ(T47B, at(45), { set: (t) => JZR(t), fim: FJZ, at: (t) => ESTRADO + NAB_S(t, { rosto: { giro: 0.35, olhar: [0.3, -0.3], sobr: [-0.8, 0.5], arreg: 0.3, boca: 'triste' } }), cam: CR('nb', 10, 40, 2.0, 2.4) }, '1 Reis 21:13');
// 45. "E as autoridades da cidade fizeram exatamente o que estava escrito." levam Nabote pelo portão
const T48B = pw(45, 'exatamente') - 0.4;
PlJ(at(45), T48B, { set: JZR, fim: FJZ, at: (t) => { const k = E.inOut(prog(t, at(45) + 0.5, at(45) + 1.1)); return [[620, 1, 1], [960, 0, 1], [1290, 2, -1]].map(([x, i, d]) => anciao(i, { x, y: 936, s: 1.04, dir: d, pose: { ...POSE.pe, cab: 10 * Math.sin(k * Math.PI), brT: i === 0 ? { ang: [lerp(10, 80, k), lerp(20, 86, k)] } : { ang: [8, 20] } }, rosto: { giro: 0.5, olhar: [0.5, 0], sobr: [0.3, -0.1], boca: 'triste' } })).join(''); }, cam: [[960, 590, 1.35], [960, 570, 1.55]] }, '1 Reis 21:11');
PlJ(T48B, at(46), { set: JZR, fim: FJZ, at: (t, p, u) => { const v = 0.62, N = anda(u + 0.2, 1160, -1, 0.98, v), X = anda(u + 0.5, 1010, -1, 1.0, v), Y = anda(u, 1330, -1, 1.0, v); return POVAO(t, { rosto: () => ({ sobr: [-0.3, 0.4] }) }) + vilaoJ(1, { ...X, y: 945, x: X.x, rosto: { giro: 0.7, sobr: [0.8, 0] } }) + naboteC({ ...N, y: 950, pose: { ...N.pose, cab: 12, tronco: 5, brN: { ang: [-12, 0] }, brT: { ang: [-16, -4] } }, rosto: { giro: 0.5, olhar: [0.2, 0.3], sobr: [-0.8, 0.4], boca: 'triste' } }) + vilaoJ(0, { ...Y, y: 952, pose: { ...Y.pose, brT: { to: [116, -260] } }, rosto: { giro: 0.7, sobr: [0.8, 0] } }); }, cam: [[1060, 610, 1.3], [900, 600, 1.45]] }, '1 Reis 21:13');
// 46. "Nabote não tinha feito nada. Só tinha dito não." o rosto dele; depois a vinha vazia
const T49B = pw(46, 'só') - 0.35;
PlJ(at(46), T49B, { set: (t) => JZR(t), fim: FJZ, at: (t) => naboteC({ x: 960, y: 940, s: 1.06, pose: { ...POSE.pe, cab: 2, brN: { ang: [-10, 0] }, brT: { ang: [-14, -4] } }, rosto: { giro: 0.3, olhar: [0.1, -0.1], sobr: [-0.7, 0.4], boca: 'triste', piscar: piscar(t, 5) } }), cam: CR('nb', 0, 40, 2.0, 2.4) }, '1 Reis 21:13');
PlJ(T49B, at(47), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', sol: [1500, 420] }), fim: { ...TARDE, vig: 1.3 }, at: () => parreira(1040, 950, 1.5, 7) + `<g transform="translate(760 942) rotate(80)">` + cajadoC({ emb: 150, cima: 180 })(0, 0) + '</g>', cam: [[900, 800, 1.7], [940, 700, 1.25]], ez: E.inOut }, '1 Reis 21:13');
// 47. "Quando Jezabel soube, disse ao marido: 'Levante-se e tome posse da vinha.'"
const T50B = pw(47, 'levante-se') - 0.3;
PlJ(at(47), T50B, { set: (t) => palacioJ(t, { trono: 700 }), fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, at(47) + 0.5, at(47) + 1.2)); return mensC({ x: 720, y: 936, s: 0.98, pose: { ...POSE.pe, tronco: 12, cab: 10 }, rosto: { giro: 0.6, olhar: [0.5, -0.2], abre: 0.25 * Math.abs(Math.sin(t * 9)) * (1 - k) } }) + jezabelC({ x: 1130, y: 936, s: 1.04, dir: -1, pose: { ...POSE.pe, brN: { ang: [30, 124] } }, rosto: { giro: 0.5, olhar: [0.6, 0], sobr: [0.5, 0.1], curva: k } }); }, cam: [[980, 600, 1.35], [1060, 580, 1.75]] }, '1 Reis 21:15');
PlJ(T50B, at(48), { set: QUARTO, fim: INTERIOR, at: (t) => { const k = EZ.over(prog(t, T50B + 0.1, T50B + 0.5)); return camaJ(640, 930, 1.08) + acabeC({ x: 720, y: 880, s: 1.0, semCapa: true, pose: { quadril: [-14, 86], tronco: 2, peN: [70, 40, 0], peT: [98, 40, 0], brN: { ang: [20, 60] }, brT: { ang: [26, 66] } }, rosto: { giro: 0.55, olhar: [0.6, -0.5], arreg: 0.5, sobr: [-0.2, 0.6], boca: 'sorri' } }) + jezabelC({ x: 1180, y: 940, s: 1.04, dir: 1, pose: { ...POSE.pe, tronco: 2, brT: { ang: [lerp(10, 88, k), lerp(20, 92, k)] } }, rosto: { giro: 0.2, abre: voz(t, 47), olhar: [-0.7, 0.1], sobr: [0.6, 0], curva: 0.4 } }); }, cam: [[980, 610, 1.35], [1060, 600, 1.5]] }, '1 Reis 21:15');
// 48. "Ela não jogou uma pedra. Bastou o selo."
const T51B = pw(48, 'bastou') - 0.3;
PlJ(at(48), T51B, { set: (t) => JZR(t, { ceu: 'dcCeuTarde' }), fim: TARDE, at: () => pedraC(880, 930, 2.0, 12) + pedraC(1060, 946, 1.6, -20) + pedraC(1180, 922, 1.3, 40) + pedraC(740, 950, 1.4, 60), cam: [[960, 800, 1.7], [960, 830, 2.0]] }, '1 Reis 21:13');
PlJ(T51B, at(49), { set: tampoJ, fim: FMESA, at: () => cartaMesa(960, 520, 1.0, { feito: true }), cam: [[760, 700, 2.4], [700, 730, 3.3]], ez: E.out }, '1 Reis 21:8');
// 49. "E Acabe foi tomar posse."
PlJ(at(49), at(50), { set: (t) => vinhaC(t, {}), at: (t, p, u) => { const A = anda(u, 640, 1, 1.04, 0.85); return acabeC({ ...A, y: 940, pose: { ...A.pose, tronco: -3 }, rosto: { giro: 0.6, olhar: [0.5, -0.1], boca: 'sorri' } }); }, cam: (t, p) => [ULT.ac.cab[0] + 120, 610, lerp(1.25, 1.4, p)], pp: parreirasFrente(2) }, '1 Reis 21:16');
// 50. "Foi lá, na vinha, que Elias apareceu de novo."
const T53B = pw(50, 'elias') - 0.4;
const NA_VINHA = (t, a = {}, e = {}) => eliasC({ x: 1290, y: 940, s: 1.06, dir: -1, vento: -0.4 - 0.2 * Math.sin(t * 2), pose: { ...POSE.firme, ...(e.pose || {}) }, rosto: { giro: 0.6, olhar: [0.6, 0], sobr: [0.8, 0], ...(e.rosto || {}) } }) + acabeC({ x: 740, y: 940, s: 1.02, pose: { ...POSE.pe, ...(a.pose || {}) }, rosto: { giro: 0.6, olhar: [0.6, 0], ...(a.rosto || {}) } });
PlJ(at(50), T53B, { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => { const k = EZ.over(prog(t, pw(50, 'vinha'), pw(50, 'vinha') + 0.4)); return parreira(1230, 960, 1.5, 7) + acabeC({ x: 880, y: 940, s: 1.05, pose: { ...POSE.pe, tronco: 4 - 9 * k, cab: 2 * k, brN: { to: [lerp(150, 60, k), lerp(-280, -220, k)] } }, rosto: { giro: 0.6, olhar: [0.6, k ? 0 : 0.2], boca: k > 0.5 ? 'o' : 'sorri', abre: 0.25 * k, arreg: 0.8 * k, sobr: [-0.5 * k, 0.6 * k] } }); }, cam: CR('ac', 100, 60, 1.6, 1.85) }, '1 Reis 21:17-18');
PlJ(T53B, at(51), { set: (t) => vinhaC(t, {}), at: (t) => NA_VINHA(t, { pose: { tronco: -5, brN: { ang: [20, 70] } }, rosto: { arreg: 0.7, sobr: [-0.5, 0.6] } }), cam: [[1220, 580, 1.7], [1020, 600, 1.25]], ez: E.out }, '1 Reis 21:18');
// 51. "'Você assassinou um homem e ainda se apossou de sua propriedade?'"
const T54B = pw(51, 'ainda') - 0.3;
PlJ(at(51), T54B, { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => { const k = EZ.over(prog(t, at(51) + 0.2, at(51) + 0.55)); return NA_VINHA(t, {}, { pose: { tronco: 5 * k, brT: { ang: [lerp(10, 86, k), lerp(20, 90, k)] } }, rosto: { abre: voz(t, 51), sobr: [1, 0] } }); }, cam: CR('el', -80, 60, 1.8, 2.0) }, '1 Reis 21:19');
PlJ(T54B, at(52), { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => NA_VINHA(t, { pose: { tronco: -7, cab: 4, brN: { ang: [36, 116] } }, rosto: { arreg: 0.8, sobr: [-0.7, 0.6], olhar: [0.6, 0], boca: 'triste' } }, { pose: { brT: { ang: [86, 90] } } }), cam: CR('ac', 60, 60, 1.7, 2.0) }, '1 Reis 21:19');
// 52. "E vieram duas sentenças." o céu fecha a tarde
PlJ(at(52), at(53), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', sol: [1500, 420] }), fim: { ...TARDE, vig: 1.3 }, at: (t) => { const k = E.inOut(prog(t, at(52) + 0.1, at(52) + 0.7)); return NA_VINHA(t, { pose: { tronco: -6 }, rosto: { arreg: 0.6, sobr: [-0.6, 0.5] } }, { pose: { cab: -5 * k, brT: { ang: [lerp(20, 128, k), lerp(40, 166, k)] } } }); }, cam: [[1010, 600, 1.2], [1040, 590, 1.4]] }, '1 Reis 21:19');
// 53. "Pra Acabe: 'No local onde os cães lamberam o sangue de Nabote, lamberão também o seu sangue.'"
const T56B = pw(53, 'onde') - 0.3, T56C = pw(53, 'lamberão') - 0.35;
PlJ(at(53), T56B, { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [1500, 420] }), fim: TARDE, at: (t) => NA_VINHA(t, {}, { pose: { tronco: 4, brT: { ang: [86, 90] } }, rosto: { abre: voz(t, 53), sobr: [1, 0] } }), cam: CR('el', -40, 40, 2.0, 2.2) }, '1 Reis 21:19');
PlJ(T56B, T56C, { set: (t) => JZR(t, { ceu: 'dcCeuTarde' }), fim: { ...TARDE, vig: 1.4 }, at: (t, p, u) => `<g filter="url(#dcSilhueta)">` + caoL(620 + u * 90, 800, 0.62, t, 0) + caoL(790 + u * 80, 790, 0.54, t, 1.7) + caoL(450 + u * 96, 808, 0.58, t, 2.9) + '</g>', cam: [[900, 640, 1.1], [980, 650, 1.3]] }, '1 Reis 21:19');
PlJ(T56C, at(54), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [1500, 420] }), fim: { ...TARDE, vig: 1.3 }, at: (t) => { const tr = Math.sin(t * 33) * 1.3; return NA_VINHA(t, { pose: { tronco: -8, cab: 5, brN: { ang: [40, 124] }, brT: { ang: [44, 126] }, quadril: [tr, 4] }, rosto: { arreg: 1, sobr: [-0.8, 0.8], boca: 'o', abre: 0.3 } }); }, cam: CR('ac', 20, 40, 2.0, 2.5) }, '1 Reis 21:19');
// 54. "Pra Jezabel: 'Os cães devorarão Jezabel junto ao muro de Jezreel.'"
const T57B = pw(54, 'cães') - 0.35, T57C = pw(54, 'muro') - 0.45;
PlJ(at(54), T57B, { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', sol: [1500, 420] }), fim: TARDE, at: (t) => { const k = EZ.over(prog(t, at(54) + 0.3, at(54) + 0.7)); return eliasC({ x: 1010, y: 940, s: 1.06, dir: -1, vento: -0.5, pose: { ...POSE.firme, tronco: 3 * k, brT: { ang: [lerp(10, 100, k), lerp(20, 104, k)] } }, rosto: { giro: 0.65, abre: voz(t, 54), sobr: [1, 0], olhar: [0.6, -0.1] } }); }, cam: [[930, 590, 1.5], [700, 560, 1.35]], ez: E.inOut }, '1 Reis 21:23');
const JANELA = (t, o = {}) => jezabelC({ x: JAN_X, y: JAN_Y + 420, s: 0.9, sombra: false, dir: -1, ...o });
PlJ(T57B, T57C, { set: (t) => JZR(t, { ceu: 'dcCeuTarde', jan: JANELA(t, { rosto: { giro: 0.4, olhar: [0.4, 0.2], sobr: [0.5, 0], curva: 0.3 } }) }), fim: TARDE, at: () => '', cam: [[1200, 80, 1.7], [1230, 40, 2.3]] }, '1 Reis 21:23');
PlJ(T57C, at(55), { set: (t) => JZR(t, { ceu: 'dcCeuTarde', jan: JANELA(t, {}) }), fim: { ...TARDE, vig: 1.4 }, at: (t, p, u) => `<g filter="url(#dcSilhueta)">` + caoL(700 + u * 80, 806, 0.6, t, 0) + caoL(560 + u * 84, 796, 0.52, t, 1.7) + '</g>', cam: [[1200, 90, 1.5], [1050, 620, 1.2]], ez: E.inOut }, '1 Reis 21:23');


// ====================================================================== planos5.js
// Planos 5: a sentença de Acabe, Jeú e a flecha (frases 58 a 73; 1 Reis 22; 2 Reis 9:1-26).
const CARRO = { gallop: null };
// 55. "A sentença de Acabe se cumpriu primeiro." o rei encostado no carro, o sol se pondo (1 Reis 22:34-35)
PlJ(at(55), at(56), { set: (t) => desertoJ(t, { sol: [1240, 470] }), fim: { ...TARDE, vig: 1.35 }, at: (t) => bigaC({ id: 'ac', x: 820, y: 935, s: 1.1, col: '#8A7A6A', nod: 10, quem: (o) => acabeC({ ...o, pose: { ...POSE.pe, tronco: -13, cab: 20, brN: { ang: [30, 40] }, brT: { to: [110, -226] } }, rosto: { giro: 0.5, piscar: 1, sobr: [-0.6, 0.3], boca: 'triste' } }) }) + poC(t, at(55) - 0.4, 640, 930, { n: 6, r: 40, dur: 3, op: 0.4 }), cam: [[1000, 640, 1.45], [980, 600, 1.15]], ez: E.out }, '1 Reis 22:35-38');
// 56. "A de Jezabel demorou." ela no trono, sozinha
PlJ(at(56), at(57), { set: (t) => palacioJ(t, { trono: 960 }), fim: { ...INTERIOR, vig: 1.35 }, at: (t) => NO_TRONO(t, { x: 970, rosto: { giro: 0.35, olhar: [0.3, 0], sobr: [0.5, 0], curva: 0.4, piscar: piscar(t, 4) } }), cam: [[970, 580, 2.1], [965, 570, 1.6]] }, null);
// 57. "Acabe morreu. E ela continuou no palácio, agora como mãe do rei."
const T60B = pw(57, 'ela') - 0.4, T60C = pw(57, 'agora') - 0.3;
PlJ(at(57), T60B, { set: (t) => palacioJ(t, { trono: 960 }), fim: { ...INTERIOR, vig: 1.35 }, at: () => coroaChaoJ(968, 668, 0.9, 6), cam: [[965, 640, 1.5], [965, 620, 2.0]] }, '1 Reis 22:40');
const REI_MAE = (t, o = {}) => joraoC({ x: 860, y: 905, s: 0.98, pose: { quadril: [-10, 78], tronco: 0, peN: [52, 0, 0], peT: [80, 0, 0], brN: { ang: [16, 72] }, brT: { ang: [22, 76] } }, rosto: { giro: 0.45, olhar: [0.5, 0], piscar: piscar(t, 5), ...(o.r || {}) } }) + jezabelC({ x: 1160, y: 930, s: 1.02, dir: -1, pose: { ...POSE.pe, brN: { ang: [18, 92] }, brT: { ang: [14, 88] } }, rosto: { giro: 0.4, olhar: [0.4, 0], sobr: [0.5, 0], curva: 0.4 } });
PlJ(T60B, T60C, { set: (t) => palacioJ(t, { jan: 1300, cols: [520, 1660], tochas: [760] }), fim: INTERIOR, at: (t, p, u) => { const A = anda(u, 820, 1, 1.05, 0.6); return jezabelC({ ...A, y: 936, rosto: { giro: 0.65, olhar: [0.5, 0], sobr: [0.4, 0.1], curva: 0.3 } }); }, cam: (t, p) => [ULT.jz.cab[0] + 60, 600, lerp(1.35, 1.5, p)] }, null);
PlJ(T60C, at(58), { set: (t) => palacioJ(t, { trono: 850 }), fim: INTERIOR, at: (t) => REI_MAE(t), cam: [[980, 590, 1.25], [990, 580, 1.55]] }, '2 Reis 3:1-2');
// 58. "O filho dela reinou doze anos."
PlJ(at(58), at(59), { set: (t) => palacioJ(t, { trono: 850 }), fim: INTERIOR, at: (t) => REI_MAE(t, { r: { sobr: [0.2, 0] } }), cam: CR('jr', 40, 40, 1.9, 2.2) }, '2 Reis 3:1');
// 59. "Até que um jovem profeta procurou um comandante do exército chamado Jeú."
const T62B = pw(59, 'comandante') - 0.35, T62C = pw(59, 'jeú') - 0.4;
const jovemP = (o) => ator({ id: 'jp', tipo: 'longa', alt: 0.95, ...o, c: { skin: peleJ('#C68B59'), hair: '#4A2E1C', hairType: 'short', beard: false, robe: '#A08A62', sash: '#5A3A22', trim: '#6E5236', shoe: '#4A3222', rubor: true } });
PlJ(at(59), T62B, { set: (t) => campoC(t, {}), at: (t, p, u) => { const A = corre(u, 640, 1, 1.0, 1.2); return poC(t, t - (u % 0.45), A.x - 50, 935, { n: 4, r: 30, dur: 0.6, op: 0.5 }) + jovemP({ ...A, y: 936, propN: frascoC(0), pose: { ...A.pose, brN: { ang: [14, 96] } }, rosto: { giro: 0.7, olhar: [0.6, 0], sobr: [-0.1, 0.2] } }); }, cam: (t, p) => [ULT.jp.cab[0] + 150, 600, lerp(1.3, 1.5, p)], pp: 5 }, '2 Reis 9:1-4');
const OFICIAIS = (t, o = {}) => soldadoJ(1, { x: 640, y: 926, s: 0.98, pose: { ...POSE.firme, brN: { ang: [20, 70] } }, rosto: { giro: 0.6, olhar: [0.6, 0] } }) + soldadoJ(2, { x: 1300, y: 926, s: 0.98, dir: -1, pose: { ...POSE.firme }, rosto: { giro: 0.6, olhar: [0.6, 0] } }) + jeuC({ x: 960, y: 940, s: 1.04, pose: { ...POSE.firme, brN: { ang: [10, 60] } }, rosto: { giro: 0.5, olhar: [0.5, 0], sobr: [0.5, 0], piscar: piscar(t, 3) }, ...o });
PlJ(T62B, T62C, { set: (t) => campoC(t, {}), at: (t) => OFICIAIS(t), cam: [[960, 600, 1.2], [960, 590, 1.4]] }, '2 Reis 9:5');
PlJ(T62C, at(60), { set: (t) => campoC(t, { foco: 'perto' }), at: (t) => OFICIAIS(t, { rosto: { giro: lerp(0.6, 0.3, E.inOut(prog(t, T62C, T62C + 0.5))), olhar: [0.4, 0], sobr: [0.6, 0] } }), cam: CR('ju', 10, 40, 1.9, 2.4) }, '2 Reis 9:5');
// 60. "Chamou ele pra dentro de casa, derramou óleo na cabeça dele e disse que Deus estava fazendo dele o rei de Israel."
const T63B = pw(60, 'derramou') - 0.3, T63C = pw(60, 'disse') - 0.35, T63D = pw(60, 'rei') - 0.5, FCASA = { tom: '#F0A04C', tomOp: 0.18, vig: 1.15 };
PlJ(at(60), T63B, { set: (t) => casaJ(t), fim: FCASA, at: (t, p, u) => { const A = anda(u, 560, 1, 1.0, 0.7), B = anda(Math.max(0, u - 0.3), 420, 1, 1.02, 0.7); return jeuC({ ...B, y: 940, semElmo: true, rosto: { giro: 0.6, olhar: [0.6, 0] } }) + jovemP({ x: A.x + 260, y: 932, s: 0.98, pose: { ...A.pose, brN: { ang: [30, 92] } }, propN: frascoC(0), rosto: { giro: 0.65, olhar: [0.3, 0] } }); }, cam: [[820, 610, 1.3], [900, 600, 1.42]] }, '2 Reis 9:6');
const UNGE = (t, k, o = {}) => jeuC({ x: 985, y: 945, s: 1.02, semElmo: true, dir: -1, pose: { ...AJOELHA, tronco: 4, cab: 6, brN: { ang: [14, 40] }, brT: { ang: [18, 44] } }, rosto: { giro: 0.45, olhar: [0.4, lerp(0, -0.3, k)], piscar: k > 0.2 && k < 1 ? 1 : 0, sobr: [-0.1, 0.3], ...(o.ju || {}) } }) + jovemP({ x: 760, y: 936, s: 1.02, pose: { ...POSE.pe, tronco: 5, brT: { to: [150, -440] }, brN: { ang: [18, 50] } }, propT: frascoC(k), rosto: { giro: 0.6, olhar: [0.6, 0.3], sobr: [0.1, 0.2], ...(o.jp || {}) } }) + (k > 0.7 && !o.seco ? (() => { const m = ULT.jp.maoT, c = ULT.ju.cab, bx = m[0] + 42, by = m[1] + 40, fy = c[1] - 78, d = `M ${f1(bx)} ${f1(by)} Q ${f1(bx + 10)} ${f1((by + fy) / 2)} ${f1(bx + 8 + Math.sin(t * 9) * 2)} ${f1(fy)}`; return `<path d="${d}" fill="none" stroke="#8A5A1A" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFD66A" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(bx - 14)} ${f1(fy)} Q ${f1(bx + 8)} ${f1(fy - 12)} ${f1(bx + 34)} ${f1(fy + 4)} Q ${f1(bx + 38)} ${f1(fy + 22)} ${f1(bx + 26)} ${f1(fy + 18)} Q ${f1(bx + 8)} ${f1(fy + 8)} ${f1(bx - 6)} ${f1(fy + 26)} Q ${f1(bx - 18)} ${f1(fy + 18)} ${f1(bx - 14)} ${f1(fy)} Z" fill="#FFD66A" stroke="#8A5A1A" stroke-width="4"/>`; })() : '');
PlJ(T63B, T63C, { set: (t) => casaJ(t), fim: FCASA, at: (t) => UNGE(t, E.inOut(prog(t, T63B + 0.05, T63B + 0.55))), cam: [[920, 620, 1.55], [950, 600, 1.85]] }, '2 Reis 9:6');
PlJ(T63C, T63D, { set: (t) => casaJ(t), fim: FCASA, at: (t) => UNGE(t, 0.3, { seco: true, jp: { abre: voz(t, 60) } }), cam: CR('jp', 80, 60, 1.8, 2.0) }, '2 Reis 9:6');
PlJ(T63D, at(61), { set: (t) => casaJ(t), fim: FCASA, at: (t) => UNGE(t, 1, { seco: true, ju: { arreg: 0.5, olhar: [0.5, -0.5], sobr: [-0.3, 0.6], piscar: 0 } }), cam: CR('ju', -20, 30, 2.0, 2.5) }, '2 Reis 9:6');
// 61. "E repetiu a sentença de Jezabel, com um detalhe a mais: 'ninguém a sepultará'."
const T64B = pw(61, 'com') - 0.25, T64C = pw(61, 'ninguém') - 0.3;
PlJ(at(61), T64B, { set: (t) => casaJ(t), fim: FCASA, at: (t) => jovemP({ x: 760, y: 936, s: 1.02, pose: { ...POSE.pe, tronco: 3, brN: { ang: [50 + Math.sin(t * 4) * 6, 98] } }, rosto: { giro: 0.6, abre: voz(t, 61), olhar: [0.6, 0], sobr: [0.6, 0] } }) + jeuC({ x: 1180, y: 940, s: 1.04, semElmo: true, dir: -1, pose: POSE.firme, rosto: { giro: 0.55, olhar: [0.6, 0], sobr: [0.4, 0.1] } }), cam: [[970, 600, 1.4], [960, 590, 1.55]] }, '2 Reis 9:10');
PlJ(T64B, T64C, { set: (t) => JZN(t, { jan: `<rect x="${JAN_X - 200}" y="${JAN_Y - 200}" width="400" height="500" fill="#F0A04C" opacity="0.55"/>` + JANELA(t, { rosto: { giro: 0.4, olhar: [0.5, 0.1], sobr: [0.4, 0] } }) }), noite: true, luz: () => [JAN_X, JAN_Y + 60, 330], fim: LUA_J, at: () => '', cam: [[1130, 260, 1.15], [1190, 130, 1.6]] }, '2 Reis 9:10');
PlJ(T64C, at(62), { set: (t) => casaJ(t), fim: { ...FCASA, vig: 1.4 }, at: (t) => jovemP({ x: 960, y: 936, s: 1.06, pose: { ...POSE.pe, tronco: 2 }, rosto: { giro: 0.35, abre: voz(t, 61), olhar: [0.3, 0], sobr: [0.8, 0], piscar: 0 } }), cam: CR('jp', 10, 40, 2.1, 2.7) }, '2 Reis 9:10');
// 62. "Jeú foi pra Jezreel. E o rei, filho de Jezabel, saiu ao encontro dele."
const T65B = pw(62, 'rei') - 0.35;
const GALOPE = (id, quem, t, u, o = {}) => { const v = o.v || 620, x = (o.x || 400) + (o.flip ? -1 : 1) * u * v; return poC(t, t - (u % 0.5), x - (o.flip ? -60 : 60), 940, { n: 6, r: 46, dur: 0.8, op: 0.6 }) + poC(t, t - ((u + 0.25) % 0.5), x - (o.flip ? -120 : 120), 940, { n: 5, r: 40, dur: 0.8, op: 0.5, seed: 4 }) + bigaC({ id, x, y: 940, s: o.s || 1.05, flip: o.flip, gallop: u * 11, spin: u * 7, col: o.col, quem }); };
const jeuCarro = (r = {}, p = {}, e = {}) => (o) => jeuC({ ...o, vento: 1.0, pose: { ...POSE.firme, tronco: 8, brT: { to: [138, -250] }, brN: { to: [120, -236] }, ...p }, rosto: { giro: 0.65, sobr: [0.9, 0], olhar: [0.6, 0], ...r }, ...e });
const jorCarro = (r = {}, p = {}, e = {}) => (o) => joraoC({ ...o, pose: { ...POSE.firme, tronco: 3, brT: { to: [138, -250] }, brN: { to: [118, -236] }, ...p }, rosto: { giro: 0.65, olhar: [0.6, 0], ...r }, ...e });
PlJ(at(62), T65B, { set: (t) => desertoJ(t, { ceu: 'dcCeu', sol: [420, 250] }), fim: { sol: [420, 250, 900, 0.42] }, at: (t, p, u) => GALOPE('ju', jeuCarro(), t, u, { x: 500 }), cam: (t, p) => [ULT.ju.cab[0] + 230, 610, lerp(1.15, 1.35, p), [Math.sin(t * 37) * 3, Math.cos(t * 29) * 4]], pp: 5 }, '2 Reis 9:16, 20');
PlJ(T65B, at(63), { set: (t) => JZR(t), fim: FJZ, at: (t, p, u) => GALOPE('jr', jorCarro({ sobr: [0.1, 0.2] }), t, u, { x: 1240, v: 330, flip: true, col: '#C9B89A' }), cam: (t, p) => [ULT.jr.cab[0] - 170, 610, lerp(1.15, 1.3, p)] }, '2 Reis 9:21');
// 63. "Os dois se encontraram no terreno que tinha sido de Nabote."
const T66B = pw(63, 'terreno') - 0.3;
const FRENTE = (t, o = {}) => bigaC({ id: 'ju', x: 260, y: 940, s: 0.95, quem: jeuCarro({ ...(o.ju || {}) }, { tronco: 2, ...(o.jup || {}) }, { vento: 0.3, ...(o.jue || {}) }) }) + bigaC({ id: 'jr', x: 1660, y: 940, s: 0.95, flip: true, col: '#C9B89A', quem: jorCarro({ ...(o.jr || {}) }, { ...(o.jrp || {}) }) });
PlJ(at(63), T66B, { set: (t) => vinhaC(t, {}), at: (t) => FRENTE(t), cam: [[960, 640, 1.2], [960, 620, 1.05]], ez: E.out }, '2 Reis 9:21');
PlJ(T66B, at(64), { set: (t) => vinhaC(t, {}), at: (t) => FRENTE(t), cam: [[960, 700, 1.35], [960, 640, 1.15]], pp: parreirasFrente(2) }, '2 Reis 9:21');
// 64. "'Você vem em paz, Jeú?'"
PlJ(at(64), at(65), { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => FRENTE(t, { jr: { abre: voz(t, 64), sobr: [-0.3, 0.4], arreg: 0.2 } }), cam: CR('jr', -60, 40, 2.4, 2.7) }, '2 Reis 9:22');
// 65. "'Como pode haver paz, enquanto continua toda a idolatria e as feitiçarias de sua mãe Jezabel?'"
const T68B = pw(65, 'idolatria') - 0.35, T68C = pw(65, 'mãe') - 0.45;
PlJ(at(65), T68B, { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => FRENTE(t, { ju: { abre: voz(t, 65), sobr: [1, 0] } }), cam: CR('ju', 60, 40, 2.4, 2.8) }, '2 Reis 9:22');
PlJ(T68B, T68C, { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => FRENTE(t, { jr: { arreg: 0.8 * prog(t, T68B, T68B + 0.6), sobr: [-0.6, 0.6], boca: 'o', abre: 0.2 }, jrp: { tronco: -5 } }), cam: CR('jr', -20, 40, 2.5, 2.8) }, '2 Reis 9:22');
PlJ(T68C, at(66), { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => { const k = EZ.over(prog(t, T68C + 0.05, T68C + 0.4)); return FRENTE(t, { ju: { abre: voz(t, 65), sobr: [1.1, -0.1] }, jup: { tronco: 5, brN: { ang: [lerp(40, 84, k), lerp(60, 90, k)] } } }); }, cam: CR('ju', 90, 60, 2.2, 2.4) }, '2 Reis 9:22');
// 66. "O rei deu meia-volta e fugiu. Jeú atirou. A flecha atravessou o coração." a flecha voa; o que ela faz não aparece
const T69B = pw(66, 'jeú') - 0.35, T69C = pw(66, 'flecha') - 0.45, T69D = pw(66, 'atravessou') + 0.25, T69S = pw(66, 'atirou') + 0.1;
PlJ(at(66), T69B, { set: (t) => vinhaC(t, {}), at: (t, p, u) => GALOPE('jr', jorCarro({ arreg: 0.9, sobr: [-0.8, 0.8], boca: 'o', abre: 0.4, olhar: [-0.7, 0] }, { tronco: 14 }), t, u, { x: 640, v: 560, col: '#C9B89A' }), cam: (t, p) => [ULT.jr.cab[0] + 170, 620, lerp(1.3, 1.45, p), [Math.sin(t * 37) * 3, Math.cos(t * 29) * 4]], pp: parreirasFrente(2) }, '2 Reis 9:23');
PlJ(T69B, T69C, { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => { const k = E.inOut(prog(t, T69B, T69S - 0.1)) * (t < T69S ? 1 : 0); return bigaC({ id: 'ju', x: 860, y: 940, s: 1.05, semRedea: true, quem: (o) => jeuC({ ...o, vento: 0.5, pose: ATIRA(k), propT: arcoFlecha(k, t < T69S), rosto: { giro: 0.75, sobr: [1, -0.1], olhar: [0.7, 0] } }) }); }, cam: (t, p) => [ULT.ju.cab[0] + 90, ULT.ju.cab[1] + 50, lerp(2.1, 2.4, p)] }, '2 Reis 9:24');
PlJ(T69C, T69D, { set: (t) => { const L = vinhaC(t, { foco: 'perto', ceu: 'dcCeuTarde', sol: [1500, 380] }); return L; }, fim: TARDE, at: (t, p, u) => arrow(700 + u * 1500, 430 + Math.sin(u * 5) * 4, 3, 1.5), cam: (t, p, u) => [640 + u * 1440, 440, lerp(1.5, 1.7, p)] }, '2 Reis 9:24');
PlJ(T69D, at(67), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', sol: [1500, 420] }), fim: { ...TARDE, vig: 1.35 }, at: (t, p, u) => { const c = E.out(prog(u, 0, 0.35)), q = Math.abs(Math.sin(clamp(prog(u, 0.35, 0.75)) * Math.PI)) * 26; return bigaC({ x: 1330, y: 925, s: 0.95, col: '#C9B89A', nod: 14 }) + coroaChaoJ(lerp(1160, 800, E.out(prog(u, 0, 0.9))), lerp(640, 930, c * c) - q, 1.0, lerp(-120, 14, E.out(prog(u, 0, 0.9)))); }, cam: [[960, 740, 1.45], [880, 760, 1.7]] }, '2 Reis 9:24');
// 67. "Jeú mandou jogar o corpo ali mesmo. E disse por quê."
const T70B = pw(67, 'disse') - 0.4;
const BIDCAR = (t, o = {}) => soldadoJ(1, { x: 1200, y: 936, s: 1.0, dir: -1, pose: { ...POSE.firme, cab: 6 }, rosto: { giro: 0.6, olhar: [0.6, 0], sobr: [0.2, 0.1] } }) + jeuC({ x: 820, y: 940, s: 1.05, vento: 0.3, pose: { ...POSE.firme, ...(o.p || {}) }, rosto: { giro: 0.6, olhar: [0.6, 0], sobr: [0.8, 0], ...(o.r || {}) } });
PlJ(at(67), T70B, { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', sol: [1500, 420] }), fim: TARDE, at: (t) => { const k = EZ.over(prog(t, at(67) + 0.3, at(67) + 0.7)); return BIDCAR(t, { p: { tronco: 4 * k, brN: { ang: [lerp(10, 52, k), lerp(20, 46, k)] } }, r: { abre: 0.2 + 0.3 * Math.abs(Math.sin(t * 9)) * (1 - prog(t, T70B - 0.4, T70B)) } }); }, cam: [[980, 610, 1.3], [990, 600, 1.45]], pp: parreirasFrente(5) }, '2 Reis 9:25');
PlJ(T70B, at(68), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [1500, 420] }), fim: TARDE, at: (t) => BIDCAR(t, { r: { olhar: [0.3, 0.2] } }), cam: CR('ju', 20, 40, 1.9, 2.3) }, '2 Reis 9:25');
// 68. "Ele lembrava de uma sentença dita contra Acabe, anos antes: 'Ontem, vi o sangue de Nabote', declara o Senhor."
const T71B = pw(68, 'sentença') - 0.4, T71C = pw(68, 'ontem') - 0.35;
PlJ(at(68), T71B, { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [1500, 420] }), fim: TARDE, at: (t) => BIDCAR(t, { p: { cab: 4 }, r: { olhar: [0.1, -0.3], sobr: [0.2, 0.1] } }), cam: CR('ju', 10, 30, 2.3, 2.5) }, '2 Reis 9:25');
PlJ(T71B, T71C, { set: (t) => vinhaC(t, {}), at: (t) => NA_VINHA(t, { pose: { tronco: -5 }, rosto: { arreg: 0.6, sobr: [-0.5, 0.5] } }, { pose: { tronco: 4, brT: { ang: [86, 90] } }, rosto: { abre: 0.2 + 0.3 * Math.abs(Math.sin(t * 8)) } }), fim: { tom: '#C88A3A', tomOp: 0.6, vig: 1.6 }, cam: [[1010, 600, 1.15], [1010, 600, 1.3]] }, '2 Reis 9:26');
PlJ(T71C, at(69), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [1500, 420] }), fim: { ...TARDE, vig: 1.3 }, at: (t) => { const k = E.inOut(prog(t, T71C, T71C + 0.6)); return BIDCAR(t, { p: { tronco: 2, brN: { ang: [lerp(10, 46, k), lerp(20, 96, k)] } }, r: { abre: voz(t, 68), sobr: [0.7, 0.1], olhar: [0.5, 0] } }); }, cam: CR('ju', 60, 60, 1.75, 2.05) }, '2 Reis 9:26');
// 69. "E a conta ia ser cobrada naquele mesmo terreno."
PlJ(at(69), at(70), { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', sol: [1500, 420] }), fim: { ...TARDE, vig: 1.3 }, at: () => coroaChaoJ(860, 936, 0.95, 14), cam: [[870, 850, 1.9], [980, 715, 1.15]], ez: E.inOut }, '2 Reis 9:26');
// 70. "Faltava a mãe." a janela acesa
PlJ(at(70), at(71), { set: (t) => JZR(t, { ceu: 'dcCeuTarde', jan: JANELA(t, { rosto: { giro: 0.3, olhar: [0.3, 0.1], sobr: [0.6, 0] } }) }), fim: { ...TARDE, vig: 1.35 }, at: () => '', cam: [[1190, 130, 1.5], [1225, 60, 2.2]] }, null);


// ====================================================================== planos6.js
// Planos 6: quarta cena, a janela, e o fecho (frases 74 a 93; 2 Reis 9:30-37).
// 71. "Quando soube que Jeú tinha entrado em Jezreel, Jezabel pintou os olhos, arrumou o cabelo e ficou olhando de uma janela do palácio."
const T75B = pw(71, 'pintou') - 0.55, T75C = pw(71, 'arrumou') - 0.3, T75D = pw(71, 'ficou') - 0.3;
const CAMARIM = (t) => palacioJ(t, { jan: 1330, cols: [420, 1680], tochas: [700] });
PlJ(at(71), T75B, { set: CAMARIM, fim: INTERIOR, at: (t, p, u) => { const c = Math.min(u, 1.0), A = corre(c, 190, 1, 0.96, 1.2), k = E.inOut(prog(t, at(71) + 1.0, at(71) + 1.6)); return servoC(0, { ...A, y: 934, pose: u < 1.0 ? A.pose : { ...POSE.pe, tronco: 10, brN: { ang: [40, 80] } }, rosto: { giro: 0.65, arreg: 0.6, sobr: [-0.5, 0.6], abre: u > 0.9 ? 0.2 + 0.3 * Math.abs(Math.sin(t * 9)) : 0.2, boca: 'o' } }) + jezabelC({ x: 1130, y: 936, s: 1.04, dir: -1, pintura: 0, semCoroa: true, pose: { ...POSE.pe, brN: { ang: [16, 88] } }, rosto: { giro: lerp(0.2, 0.55, k), olhar: [0.5, 0], sobr: [0.4 * k, 0.1] } }); }, cam: [[960, 600, 1.25], [1020, 590, 1.45]] }, '2 Reis 9:30');
const espelhoJ = (x, y) => `<path d="M ${f1(x)} ${f1(y + 40)} L ${f1(x)} ${f1(y - 40)}" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><path d="M ${f1(x)} ${f1(y + 40)} L ${f1(x)} ${f1(y - 40)}" stroke="#B8843A" stroke-width="9" stroke-linecap="round"/><ellipse cx="${f1(x)}" cy="${f1(y - 86)}" rx="42" ry="50" fill="url(#dcBronze)" ${stk(6)}/><ellipse cx="${f1(x - 4)}" cy="${f1(y - 88)}" rx="28" ry="36" fill="#F6E2B0" opacity="0.75"/>`;
PlJ(T75B, T75C, { set: CAMARIM, fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, T75B + 0.3, T75C - 0.1)); return jezabelC({ x: 960, y: 936, s: 1.06, semCoroa: true, pintura: k, pose: { ...POSE.pe, brN: { to: [66 + Math.sin(t * 9) * 3, -300] }, brT: { to: [128, -286] } }, propT: espelhoJ, propN: (x, y) => { return `<path d="M ${f1(x)} ${f1(y)} L ${f1(x - 6)} ${f1(y - 58)}" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M ${f1(x)} ${f1(y)} L ${f1(x - 6)} ${f1(y - 58)}" stroke="#A47A50" stroke-width="5" stroke-linecap="round"/>`; }, rosto: { giro: 0.5, olhar: [0.6, 0.1], sobr: [0.2, 0.3], piscar: 0 } }); }, cam: CR('jz', 40, 25, 2.3, 2.8) }, '2 Reis 9:30');
// arruma o cabelo: a mão desce pela mecha, com a tiara já posta e o espelho na outra mão
PlJ(T75C, T75D, { set: CAMARIM, fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, T75C + 0.1, T75D - 0.1)); return jezabelC({ x: 960, y: 936, s: 1.06, pintura: 1, pose: { ...POSE.pe, cab: lerp(-4, 3, k), brN: { to: [lerp(-74, -84, k), lerp(-392, -292, k)], dobra: -1 }, brT: { to: [128, -286] } }, propT: espelhoJ, rosto: { giro: 0.5, olhar: [0.6, 0.1], sobr: [0.4, 0.2], curva: 0.4, piscar: 0 } }); }, cam: CR('jz', 30, 40, 2.1, 2.35) }, '2 Reis 9:30');
PlJ(T75D, at(72), { set: (t) => JZR(t, { jan: NA_JAN(t, { rosto: { giro: 0.5, olhar: [0.5, 0.4], sobr: [0.5, 0], piscar: piscar(t, 4) } }) }), fim: FJZ, at: () => '', cam: [[1230, 40, 2.4], [1130, 160, 1.4]], ez: E.inOut }, '2 Reis 9:30');
// 72. "Quando ele passou pelo portão, ela gritou: 'Como vai, Zinri, assassino do seu senhor?'"
const T76B = pw(72, 'ela') - 0.4;
PlJ(at(72), T76B, { set: (t) => JZR(t), fim: FJZ, at: (t, p, u) => { const x = 420 + E.out(p) * 260, ph = u * 5; return bigaC({ id: 'ju', x, y: 935, s: 0.95, gallop: ph, spin: x / 70, quem: jeuCarro({ sobr: [0.6, 0] }, { tronco: 2 }, { vento: 0.3 }) }); }, cam: [[820, 600, 1.15], [900, 590, 1.25]] }, '2 Reis 9:31');
PlJ(T76B, at(73), { set: (t) => JZR(t, { jan: NA_JAN(t, { pose: { ...POSE.pe, tronco: 7, brN: { ang: [40, 130] } }, rosto: { giro: 0.5, abre: voz(t, 72, pw(72, 'como') - 0.05), olhar: [0.5, 0.5], sobr: [0.9, 0.1] } }) }), fim: FJZ, at: () => '', cam: [[1220, 60, 2.0], [1225, 45, 2.7]] }, '2 Reis 9:31');
// 73. "Zinri foi um oficial que matou o próprio rei pra ficar com o trono. E durou sete dias." (1 Reis 16:9-18)
const T77B = pw(73, 'ficar') - 0.4, T77C = pw(73, 'durou') - 0.45;
const zinriC = (o) => ator({ id: 'zi', tipo: 'guerreiro', alt: 1.03, larg: 1.05, pernaCor: '#4E4A5E', ...o, c: { skin: peleJ('#B97A4A'), hair: '#3A2A20', hairType: 'short', beard: true, beardLen: 8, robe: '#4E4A5E', sleeve: '#3E3A4E', trim: '#C9A45A', shoe: '#3A2A22', rubor: false, browW: 10 }, extra: { costas: capaC('#33304E', 0), cabeca: o.coroa ? coroaC() : '' } });
const FZIN = { tom: '#5A4AA8', tomOp: 0.3, vig: 1.55 };
PlJ(at(73), T77B, { set: (t) => palacioJ(t, { trono: 1200, tochas: [640] }), fim: FZIN, at: (t, p, u) => { const A = anda(u, 660, 1, 1.02, 0.5); return coroaChaoJ(1206, 668, 0.88, 4) + zinriC({ ...A, y: 938, pose: { ...A.pose, tronco: 7, cab: 4 }, rosto: { giro: 0.6, olhar: [0.6, 0], sobr: [0.9, 0] } }); }, cam: [[880, 610, 1.4], [1000, 600, 1.5]] }, '1 Reis 16:9-10');
PlJ(T77B, T77C, { set: (t) => palacioJ(t, { trono: 960, tochas: [560, 1360] }), fim: FZIN, at: (t) => zinriC({ x: 970, y: 905, s: 1.0, coroa: true, pose: { quadril: [-10, 78], tronco: -3, peN: [52, 0, 0], peT: [80, 0, 0], brN: { ang: [18, 74] }, brT: { ang: [26, 80] } }, rosto: { giro: 0.45, olhar: [0.4, 0], sobr: [0.7, 0], boca: 'sorri' } }), cam: [[965, 600, 1.4], [965, 580, 1.75]] }, '1 Reis 16:10');
PlJ(T77C, at(74), { set: (t) => palacioJ(t, { trono: 960, tochas: [560, 1360] }), fim: { tom: '#FF7A2A', tomOp: 0.4, vig: 1.4 }, at: (t) => `<circle cx="960" cy="860" r="900" fill="url(#jnQuente)" opacity="0.55" style="mix-blend-mode:screen"/>` + coroaChaoJ(966, 668, 0.9, 6), pp: null, por: (t, p, u, c) => { let s = ''; const r = rng(3); for (let i = 0; i < 15; i++) { const h = (260 + r() * 260 + Math.sin(t * 9 + i * 2) * 60) * E.out(prog(u, 0, 0.8)), x = -40 + i * 145; s += flame(x, 1120, 120, h, i % 2 ? '#F26A1B' : '#FF8A2A') + flame(x, 1120, 62, h * 0.6, '#FFC95A'); } return s; }, cam: [[965, 620, 1.7], [965, 600, 1.4]] }, '1 Reis 16:15, 18');
// 74. "A última frase que a Bíblia registra dela não foi um pedido. Foi uma provocação."
const T78B = pw(74, 'foi#2') - 0.3;
const ALTIVA = (t, r = {}, p = {}) => NA_JAN(t, { pose: { ...POSE.pe, tronco: -2, cab: -4, ...p }, rosto: { giro: 0.45, olhar: [0.5, 0.3], sobr: [0.7, 0.1], curva: 0.3, piscar: piscar(t, 4), ...r } });
PlJ(at(74), T78B, { set: (t) => JZR(t, { jan: ALTIVA(t) }), fim: FJZ, at: () => '', cam: [[1050, 330, 1.1], [1190, 90, 1.7]] }, '2 Reis 9:31');
PlJ(T78B, at(75), { set: (t) => JZR(t, { jan: ALTIVA(t, { curva: 0.8, piscar: 0 }) }), fim: FJZ, at: () => '', cam: [[1228, 40, 2.6], [1230, 25, 3.2]] }, '2 Reis 9:31');
// 75. "Jeú olhou pra cima e gritou: 'Quem de vocês está do meu lado?'"
const T79B = pw(75, 'quem') - 0.35;
const EMBAIXO = (t, r = {}, p = {}) => bigaC({ id: 'ju', x: 640, y: 940, s: 1.0, quem: jeuCarro({ olhar: [0.6, -0.8], ...r }, { tronco: -4, cab: -14, ...p }, { vento: 0.2 }) });
PlJ(at(75), T79B, { set: (t) => JZR(t, { jan: ALTIVA(t) }), fim: FJZ, at: (t) => EMBAIXO(t), cam: [[760, 620, 1.7], [900, 480, 1.12]], ez: E.inOut }, '2 Reis 9:32');
PlJ(T79B, at(76), { set: (t) => JZR(t), fim: FJZ, at: (t) => { const k = EZ.over(prog(t, T79B + 0.05, T79B + 0.4)); return EMBAIXO(t, { abre: voz(t, 75), sobr: [0.9, 0.1] }, { brN: { ang: [lerp(40, 60, k), lerp(60, 128, k)] } }); }, cam: CR('ju', 60, 40, 2.2, 2.5) }, '2 Reis 9:32');
// 76. "Dois ou três funcionários do palácio olharam pra ele." aparecem na janela, atrás dela
const FUNC = (t, k, o = {}) => [[-92, 0, 1], [92, 1, -1], [20, 2, -1]].slice(0, o.n || 3).map(([dx, i, d], n) => { const q = EZ.over(clamp(k * 2.2 - n * 0.5)); return servoC(i, { x: JAN_X + dx, y: JAN_Y + lerp(700, i === 2 ? 392 : 424, q), s: 0.84, sombra: false, dir: d, pose: { ...POSE.pe, tronco: 4 }, rosto: { giro: 0.4, olhar: [0.3, 0.6], sobr: [-0.1, 0.3], ...(o.r || {}) } }); }).join('');
PlJ(at(76), at(77), { set: (t) => JZR(t, { jan: FUNC(t, prog(t, at(76) + 0.05, at(76) + 1.3)) + NA_JAN(t, { x: JAN_X + 4, y: JAN_Y + 452, pose: { ...POSE.pe }, rosto: { giro: 0.45, olhar: [t > at(76) + 1.4 ? -0.8 : 0.4, 0.2], sobr: [0.5, 0.1] } }) }), fim: FJZ, at: () => '', cam: [[1230, 60, 1.9], [1236, 50, 2.4]] }, '2 Reis 9:32');
// 77. "'Joguem essa mulher para baixo!'"
PlJ(at(77), at(78), { set: (t) => JZR(t), fim: FJZ, at: (t) => EMBAIXO(t, { abre: voz(t, 77), sobr: [1.1, 0], olhar: [0.6, -0.8] }, { brN: { ang: [lerp(120, 60, E.inOut(prog(t, pw(77, 'para') - 0.1, pw(77, 'baixo')))), 110] } }), cam: CR('ju', 40, 30, 2.5, 3.0) }, '2 Reis 9:33');
// 78. "E eles jogaram." as mãos nos ombros dela; ela cai junto da parede e sai do quadro; a tiara bate no chão. O corpo no chão não aparece
const T82B = pw(78, 'jogaram') + 0.08, T82C = T82B + 1.15, T82D = T82C + 1.0;
PlJ(at(78), T82B, { set: (t) => { const k = EZ.over(prog(t, at(78) + 0.08, at(78) + 0.4)), z = E.inOut(prog(t, T82B - 0.22, T82B)); const j = NA_JAN(t, { x: JAN_X + 4 + 10 * z, y: JAN_Y + 452 + 26 * z, pose: { ...POSE.pe, tronco: 6 * k + 16 * z }, rosto: { giro: 0.3, arreg: k, sobr: [-0.8 * k, 0.9 * k], boca: 'o', abre: 0.45 * k, olhar: [0.1, 0.2] } }), P = ULT.jz.peito; return JZR(t, { jan: FUNC(t, 1, { n: 2, r: { sobr: [0.8, 0] } }) + j + [[-1, 0], [1, 1]].map(([d, i]) => { const hx = P[0] + d * lerp(84, 50, k), hy = P[1] - 30; return membro([[P[0] + d * 118, hy + 96], [hx, hy]], 24, SERVO_N(i).robe) + `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="16" fill="${SERVO_N(i).skin}" ${stk(5)}/>`; }).join('') }); }, fim: FJZ, at: () => '', cam: [[1238, 60, 2.5], [1240, 90, 2.8]] }, '2 Reis 9:33');
const QY = (u) => JAN_Y + 330 + 300 * u + 620 * u * u;            // a altura dela, u segundos depois de sair da janela
PlJ(T82B, T82C, { set: (t) => PAREDAO(FUNC(t, 1, { n: 2, r: { olhar: [0.3, 0.9], arreg: 0.4, sobr: [-0.3, 0.4] } })), fim: { ...FJZ, vig: 1.4 }, at: (t, p, u) => JEZ_CAI(t, JAN_X - 10 - 50 * u, QY(u), lerp(42, 122, E.inOut(p)), 0.95), cam: (t, p, u) => { const k = Math.min(u, 0.78), solta = Math.max(0, u - 0.78); return [JAN_X - 20 - 50 * u, QY(k) + lerp(-30, 70, E.out(clamp(u / 0.4))) + solta * 260, lerp(1.45, 1.6, p)]; } }, '2 Reis 9:33');
// a tiara cai, quica e para na terra
PlJ(T82C, T82D, { set: (t) => JZR(t), fim: { ...FJZ, vig: 1.5 }, at: (t, p, u) => { const v = u < 0.22 ? [lerp(-420, 0, (u / 0.22) ** 2), -50] : u < 0.5 ? [-70 * Math.sin(((u - 0.22) / 0.28) * Math.PI), lerp(-50, -10, (u - 0.22) / 0.28)] : u < 0.66 ? [-16 * Math.sin(((u - 0.5) / 0.16) * Math.PI), lerp(-10, 9, (u - 0.5) / 0.16)] : [0, 9], x = 1130 + 70 * E.out(clamp(u / 0.7)); return `<ellipse cx="${f1(x)}" cy="836" rx="${f1(74 * (1 + v[0] / 700))}" ry="11" fill="#000" opacity="0.3"/><g transform="translate(${f1(x)} ${f1(830 + v[0])}) rotate(${f1(v[1])}) scale(1.35) translate(-4 62)">${coroaJ()}</g>`; }, cam: [[1190, 700, 2.0], [1200, 730, 2.35]], ez: E.out }, '2 Reis 9:33');
PlJ(T82D, at(79), { set: (t) => JZR(t), fim: { ...FJZ, vig: 1.4 }, at: (t) => { const k = EZ.snap(prog(t, T82D - 0.1, T82D + 0.2)); return EMBAIXO(t, { olhar: [0.6, lerp(-0.2, 0.8, k)], sobr: [0.4, 0.1], piscar: t > T82D + 0.45 ? 1 : 0 }, { cab: lerp(-4, 10, k) }); }, cam: CR('ju', 40, 40, 2.1, 2.3) }, '2 Reis 9:33');
// 79. "Ela se arrumou como rainha. E foi jogada por gente da própria casa."
const T83B = pw(79, 'foi') - 0.4;
PlJ(at(79), T83B, { set: CAMARIM, fim: { ...INTERIOR, vig: 1.4 }, at: (t) => `<path d="M 700 760 L 1220 760 L 1200 940 M 724 940 L 712 764" fill="none" ${stk(14)}/><rect x="670" y="736" width="580" height="34" rx="10" fill="#6B4A33" ${stk(6)}/>` + espelhoJ(840, 700) + potinho(990, 736, 1.0) + potinho(1070, 736, 0.8) + `<path d="M 1110 730 L 1200 716" ${stk(12)}/><path d="M 1110 730 L 1200 716" stroke="#A47A50" stroke-width="5" stroke-linecap="round"/>`, cam: [[960, 680, 1.8], [940, 670, 2.2]] }, '2 Reis 9:30');
PlJ(T83B, at(80), { set: (t) => JZR(t, { ceu: 'dcCeuTarde', jan: FUNC(t, 1, { n: 3, r: { olhar: [0.3, 0.9], sobr: [-0.4, 0.4] } }) }), fim: TARDE, at: () => '', cam: [[1238, 60, 2.6], [1200, 130, 1.6]] }, '2 Reis 9:33');
// 80. "Jeú entrou, comeu, bebeu e só então deu a ordem:"
const T84B = pw(80, 'comeu') - 0.25, T84C = pw(80, 'só') - 0.3;
const MESA_JEU = (t, pose, o = {}) => jeuC({ x: 960, y: 905, s: 1.0, semElmo: true, pose: { quadril: [0, 60], tronco: 3, peN: [30, 0, 0], peT: [60, 0, 0], brN: { ang: [30, 80] }, brT: { ang: [36, 84] }, ...pose }, ...o }) + mesaJ(520, 1420, 792, 6);
PlJ(at(80), T84B, { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t, p, u) => { const A = anda(u, 700, 1, 1.05, 0.85); return jeuC({ ...A, y: 938, vento: 0.4, rosto: { giro: 0.65, olhar: [0.5, 0], sobr: [0.4, 0] } }); }, cam: (t, p) => [ULT.ju.cab[0] + 60, 610, lerp(1.35, 1.5, p)] }, '2 Reis 9:34');
PlJ(T84B, T84C, { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => { const tb = pw(80, 'bebeu') - 0.3, k = E.inOut(prog(t, tb, tb + 0.35)), q = t < tb ? Math.max(0, Math.sin((t - T84B) * 5)) : 0; return MESA_JEU(t, { cab: -8 * k, brN: { to: [lerp(100, 66, Math.max(q, k)), lerp(-200, -306, Math.max(q, k))] } }, { propN: t < tb ? (a, b) => `<ellipse cx="${f1(a + 8)}" cy="${f1(b - 10)}" rx="22" ry="14" fill="#D79A54" ${stk(4)}/>` : tacaJ, rosto: { giro: 0.5, olhar: [0.4, 0.2], abre: t < tb ? 0.3 * Math.abs(Math.sin(t * 9)) : 0, piscar: k > 0.8 ? 1 : 0 } }); }, cam: [[960, 610, 1.4], [960, 600, 1.65]] }, '2 Reis 9:34');
PlJ(T84C, at(81), { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, T84C + 0.1, T84C + 0.7)); return MESA_JEU(t, { cab: lerp(6, 0, k) }, { rosto: { giro: 0.5, olhar: [0.4, lerp(0.7, 0, k)], sobr: [0.3, 0] } }); }, cam: CR('ju', 20, 50, 1.8, 2.1) }, '2 Reis 9:34');
// 81. "'Peguem aquela maldita e sepultem-na, afinal era filha de rei.'"
const T85B = pw(81, 'afinal') - 0.3;
PlJ(at(81), T85B, { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => { const k = EZ.over(prog(t, at(81) + 0.1, at(81) + 0.5)); return servoC(0, { x: 1420, y: 940, s: 1.0, dir: -1, pose: { ...POSE.pe, tronco: 8, cab: 8 }, rosto: { giro: 0.6, olhar: [0.6, -0.2] } }) + servoC(1, { x: 1600, y: 936, s: 0.98, dir: -1, pose: { ...POSE.pe, tronco: 8, cab: 8 }, rosto: { giro: 0.6, olhar: [0.6, -0.2] } }) + MESA_JEU(t, { brT: { ang: [lerp(36, 82, k), lerp(84, 88, k)] } }, { rosto: { giro: 0.6, abre: voz(t, 81), olhar: [0.6, 0], sobr: [0.7, 0] } }); }, cam: [[1150, 600, 1.25], [1180, 590, 1.4]] }, '2 Reis 9:34');
PlJ(T85B, at(82), { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => MESA_JEU(t, {}, { rosto: { giro: 0.45, abre: voz(t, 81), olhar: [0.3, 0.3], sobr: [0.2, 0.2] } }), cam: CR('ju', 10, 40, 2.1, 2.4) }, '2 Reis 9:34');
// 82. "Foram sepultar. E só encontraram o crânio, os pés e as mãos." de volta à primeira cena
const T86B = pw(82, 'só') - 0.35, T86C = pw(82, 'pés') - 0.3;
PlJ(at(82), T86B, { set: (t) => JZN(t), noite: true, luz: LT, fim: LUA_J, at: (t, p, u) => caesLonge(t - at(82)) + coveiros(t, u, { x: 1150 }), cam: (t, p) => [ULT.sv0.cab[0] + 60, 610, lerp(1.35, 1.5, p)], por: luzTocha(), pp: 5 }, '2 Reis 9:35');
PlJ(T86B, T86C, { set: (t) => JZN(t), noite: true, luz: LT, fim: LUA_J, at: (t) => coveiros(t, 0, { x: 1000, parado: true, susto: EZ.snap(prog(t, pw(82, 'crânio') - 0.15, pw(82, 'crânio') + 0.3)), baixa: 1 }), cam: (t, p) => { const c = noRosto('sv1', -70, 60); return [c[0], c[1], lerp(1.9, 2.2, p)]; }, por: luzTocha() }, '2 Reis 9:35');
PlJ(T86C, at(83), { set: (t) => JZN(t), noite: true, luz: LT, fim: { ...LUA_J, vig: 1.4 }, at: (t, p, u) => coveiros(t, 0, { x: 1130 + 30 * E.out(p), parado: true, susto: 0.9, baixa: 0.8 }), cam: [[1150, 640, 1.5], [1000, 520, 0.98]], ez: E.inOut, por: luzTocha() }, '2 Reis 9:35');
// 83. "Voltaram e contaram a Jeú. E ele disse:"
const T87B = pw(83, 'ele') - 0.35;
PlJ(at(83), T87B, { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => servoC(1, { x: 1500, y: 936, s: 0.98, dir: -1, pose: { ...POSE.pe, tronco: 4, cab: 10 }, rosto: { giro: 0.6, sobr: [-0.7, 0.4], olhar: [0.4, 0.5], boca: 'triste' } }) + servoC(0, { x: 1330, y: 942, s: 1.0, dir: -1, pose: { ...POSE.pe, tronco: 5, brN: { ang: [44, 86 + Math.sin(t * 6) * 8] } }, rosto: { giro: 0.6, arreg: 0.5, sobr: [-0.6, 0.6], abre: 0.2 + 0.3 * Math.abs(Math.sin(t * 9)), olhar: [0.6, 0] } }) + MESA_JEU(t, {}, { rosto: { giro: 0.6, olhar: [0.6, 0], sobr: [0, 0.3] } }), cam: [[1180, 600, 1.3], [1160, 590, 1.45]] }, '2 Reis 9:36');
PlJ(T87B, at(84), { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => MESA_JEU(t, { cab: 6 }, { rosto: { giro: 0.45, olhar: [0.2, 0.6], sobr: [-0.1, 0.2], piscar: 0.2 } }), cam: CR('ju', 10, 40, 2.0, 2.2) }, '2 Reis 9:36');
// 84. "'Cumpriu-se a palavra do Senhor, anunciada por meio do seu servo Elias: num terreno em Jezreel, cães devorarão a carne de Jezabel.'"
const T88B = pw(84, 'elias') - 0.9, T88C = pw(84, 'num') - 0.3, T88D = pw(84, 'cães') - 0.35;
PlJ(at(84), T88B, { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => MESA_JEU(t, { brN: { ang: [44, 118] } }, { rosto: { giro: 0.45, abre: voz(t, 84), olhar: [0.3, 0], sobr: [0.4, 0.1] } }), cam: CR('ju', 20, 60, 1.7, 2.0) }, '2 Reis 9:36');
PlJ(T88B, T88C, { set: (t) => vinhaC(t, { foco: 'perto' }), fim: { tom: '#C88A3A', tomOp: 0.6, vig: 1.6 }, at: (t) => eliasC({ x: 960, y: 940, s: 1.06, vento: 0.6, pose: { ...POSE.firme, brT: { ang: [92, 96] } }, rosto: { giro: 0.55, abre: 0.2 + 0.25 * Math.abs(Math.sin(t * 8)), sobr: [0.9, 0], olhar: [0.6, 0] } }), cam: CR('el', 60, 50, 1.9, 2.1) }, '1 Reis 21:23');
PlJ(T88C, T88D, { set: (t) => JZN(t), noite: true, fim: LUA_J, at: () => '', cam: [[900, 520, 0.98], [960, 560, 1.12]] }, '2 Reis 9:36');
PlJ(T88D, at(85), { set: (t) => JZN(t), noite: true, fim: { ...LUA_J, vig: 1.4 }, at: (t, p, u) => `<g>` + caoL(760 + u * 70, 800, 0.56, t, 0) + caoL(900 + u * 66, 792, 0.5, t, 1.7) + caoL(620 + u * 74, 806, 0.54, t, 2.9) + '</g>', cam: [[1000, 600, 1.15], [1130, 620, 1.35]] }, '2 Reis 9:36');
// 85. "O novo rei tinha mandado sepultar. Mas a sentença dizia outra coisa: 'ninguém a sepultará'."
const T89B = pw(85, 'mas') - 0.3, T89C = pw(85, 'ninguém') - 0.35;
PlJ(at(85), T89B, { set: (t) => palacioJ(t, { trono: 960 }), fim: INTERIOR, at: (t) => jeuC({ x: 965, y: 905, s: 1.0, semElmo: true, extra: { cabeca: coroaC() }, pose: { quadril: [-10, 78], tronco: 0, peN: [52, 0, 0], peT: [80, 0, 0], brN: { ang: [18, 74] }, brT: { ang: [26, 80] } }, rosto: { giro: 0.45, olhar: [0.4, 0], sobr: [0.4, 0], piscar: piscar(t, 3) } }), cam: [[965, 600, 1.35], [965, 580, 1.75]] }, '2 Reis 9:34');
PlJ(T89B, T89C, { set: (t) => casaJ(t), fim: { ...FCASA, tomOp: 0.45, vig: 1.6 }, at: (t) => jovemP({ x: 760, y: 936, s: 1.02, pose: { ...POSE.pe, tronco: 3, brN: { ang: [50, 98 + Math.sin(t * 5) * 6] } }, rosto: { giro: 0.6, abre: 0.2 + 0.3 * Math.abs(Math.sin(t * 8)), olhar: [0.6, 0], sobr: [0.6, 0] } }) + jeuC({ x: 1180, y: 940, s: 1.04, semElmo: true, dir: -1, pose: POSE.firme, rosto: { giro: 0.55, olhar: [0.6, 0] } }), cam: [[930, 590, 1.4], [900, 580, 1.6]] }, '2 Reis 9:10');
PlJ(T89C, at(86), { set: (t) => JZN(t), noite: true, luz: () => [960, 900, 420], fim: { ...LUA_J, vig: 1.5 }, at: (t) => `<g transform="translate(820 938) rotate(76)">${tochaMao(t + 99)(0, 0).replace(/<path d="M 0 -92[\s\S]*$/, '')}</g>` + panoC(1010, 930) + `<ellipse cx="1010" cy="960" rx="90" ry="12" fill="url(#dcSombra)"/>`, cam: [[960, 800, 1.9], [960, 740, 1.4]], ez: E.out }, '2 Reis 9:10');
// 86. "Ela usou o selo de um rei pra tirar a terra de um homem. E terminou sem túmulo, no chão da mesma cidade."
const T90B = pw(86, 'tirar') - 0.35, T90C = pw(86, 'terminou') - 0.4;
PlJ(at(86), T90B, { set: tampoJ, fim: FMESA, at: (t) => { const k = kf(t, [[at(86), 0.25], [pw(86, 'selo') - 0.2, 0.4], [pw(86, 'selo') + 0.05, 1]]); return cartaMesa(960, 520, 1.0, { selo: k, feito: t > pw(86, 'selo') + 0.05 }); }, cam: [[800, 620, 1.7], [740, 680, 2.2]] }, '1 Reis 21:8');
PlJ(T90B, T90C, { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', sol: [1500, 420] }), fim: TARDE, at: (t, p, u) => { const A = anda(u, 1000, 1, 0.96, 0.5); return naboteC({ ...A, y: 936, pose: { ...A.pose, cab: 10 }, rosto: { giro: 0.7, sobr: [-0.7, 0.2], boca: 'triste' } }); }, cam: [[1000, 610, 1.45], [960, 600, 1.15]] }, '1 Reis 21:16');
PlJ(T90C, at(87), { set: (t) => JZN(t), noite: true, fim: { ...LUA_J, vig: 1.4 }, at: () => '', cam: [[1230, 40, 1.9], [980, 640, 1.05]], ez: E.inOut }, '2 Reis 9:37');
// 87. "Por mais de dez anos, pareceu que ninguém tinha visto."
PlJ(at(87), at(88), { set: (t) => palacioJ(t, { trono: 960 }), fim: { ...INTERIOR, vig: 1.4 }, at: (t) => NO_TRONO(t, { x: 970, propN: tacaJ, rosto: { giro: 0.4, olhar: [0.4, 0], sobr: [0.4, 0.1], curva: 0.6, piscar: piscar(t, 4) } }), cam: [[965, 590, 1.9], [965, 570, 1.2]] }, null);
// 88. "Mas a sentença que Jeú lembrou começava assim: 'Ontem, vi o sangue de Nabote.'"
const T92B = pw(88, 'ontem') - 0.4;
PlJ(at(88), T92B, { set: (t) => vinhaC(t, { ceu: 'dcCeuTarde', foco: 'perto', sol: [1500, 420] }), fim: TARDE, at: (t) => BIDCAR(t, { p: { brN: { ang: [46, 96] } }, r: { abre: 0.2 + 0.2 * Math.abs(Math.sin(t * 8)), sobr: [0.5, 0.1] } }), cam: CR('ju', 60, 60, 1.7, 1.9) }, '2 Reis 9:26');
PlJ(T92B, at(89), { set: (t) => vinhaC(t, { sol: [1100, 200] }), fim: { sol: [1100, 200, 1000, 0.6] }, at: () => parreira(900, 950, 1.5, 7) + `<g transform="translate(620 942) rotate(80)">` + cajadoC({ emb: 150, cima: 180 })(0, 0) + '</g>', cam: [[840, 790, 1.5], [1000, 330, 1.2]], ez: E.inOut }, '2 Reis 9:26');
// 89. "Se fizeram uma injustiça com você, e parece que ninguém viu, Deus viu." o homem do começo, e a luz
const T93B = pw(89, 'parece') - 0.35, T93C = pw(89, 'deus') - 0.3;
const SENTADO = (t, k = 0) => `<rect x="850" y="800" width="230" height="130" rx="22" fill="#B8A88E" ${stk(6)}/>` + pobreJ({ x: 960, y: 930, s: 1.02, pose: { quadril: [-10, 78], tronco: lerp(14, 0, k), cab: lerp(20, -12, k), peN: [50, 0, 0], peT: [78, 0, 0], brN: { ang: [34, 70] }, brT: { ang: [40, 74] } }, rosto: { giro: 0.5, olhar: [0.3, lerp(0.8, -0.7, k)], sobr: [-0.7, 0.3 + 0.2 * k], boca: k > 0.6 ? 'reta' : 'triste', curva: 0.4 * k, piscar: k < 0.3 ? 0.35 : 0 } });
const LUZ_CIMA = (k) => `<g style="mix-blend-mode:screen" opacity="${r3(k * 0.7)}"><path d="M 760 -900 L 1180 -900 L 1330 940 L 620 940 Z" fill="url(#dcRaio)" filter="url(#dcBlur22)"/><circle cx="960" cy="560" r="420" fill="url(#jnQuente)" opacity="0.22"/></g>`;
PlJ(at(89), T93B, { set: (t) => casaC(t, {}), fim: { tom: '#6A7AA8', tomOp: 0.4, vig: 1.3 }, at: (t) => SENTADO(t), cam: [[960, 640, 1.3], [970, 640, 1.5]] }, null);
PlJ(T93B, T93C, { set: (t) => casaC(t, {}), fim: { tom: '#6A7AA8', tomOp: 0.4, vig: 1.45 }, at: (t) => SENTADO(t), cam: [[970, 620, 2.0], [960, 600, 1.05]] }, null);
PlJ(T93C, at(90), { set: (t) => casaC(t, { foco: 'perto' }), fim: { tom: '#FFD27A', tomOp: 0.3, vig: 1.1 }, at: (t) => { const k = E.inOut(prog(t, T93C, T93C + 0.8)); return SENTADO(t, k) + LUZ_CIMA(k); }, cam: CR('pv0', 20, 40, 1.8, 2.3) }, null);


// ====================================================================== planos9.js
// Planos 9: a chamada de 2027 (frases 94 a 96). O celular com o plano do app (o de stories-2027-constancia, o mesmo
// do Belém e dos Magos) enquanto a voz fala de 2026 e 2027; em "Baixa", o cartão final do longo (endCard do lib.js),
// com os dois selos e as linhas de marca.
const UI_INK = '#37352F', UI_MUT = '#9B9A97', UI_SURF = '#F1F1EF', AZUL = C.b500;
const txt = (x, y, s, size, cor, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || 'Geist'}" font-weight="${o.w || 700}" font-size="${size}" fill="${cor}" text-anchor="${o.anchor || 'start'}">${s}</text>`;
function celularGrande(cx, cy, sc, tela, o = {}) {
  const id = 'dgTela' + (UID++);
  let g = `<rect x="14" y="26" width="560" height="1120" rx="70" fill="#000" opacity="0.18"/><rect x="0" y="0" width="560" height="1120" rx="70" fill="#1E1E24" ${stk(8)}/><rect x="20" y="20" width="520" height="1080" rx="52" fill="#FFFFFF"/>`;
  g += `<clipPath id="${id}"><rect x="20" y="20" width="520" height="1080" rx="52"/></clipPath><g clip-path="url(#${id})"><g transform="translate(20 20)">${tela}</g></g>`;
  g += `<rect x="210" y="34" width="140" height="34" rx="17" fill="#1E1E24"/><path d="M 60 40 Q 200 24 500 40" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.12"/>`;
  return `<g transform="translate(${f1(cx - 280 * sc)} ${f1(cy - 560 * sc)}) rotate(${f1(o.rot || 0)} ${f1(280 * sc)} ${f1(560 * sc)}) scale(${r3(sc)})">${g}</g>`;
}
const barraApp = (titulo) => `<rect x="0" y="0" width="520" height="150" fill="#FFFFFF"/><g transform="translate(34 86) scale(0.16)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + txt(104, 126, titulo, 42, UI_INK, { w: 800 }) + `<line x1="0" y1="150" x2="520" y2="150" stroke="#EDECE9" stroke-width="3"/>`;
const avatar = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r3(r / 100)})"><circle r="100" fill="#DCEBFA"/><circle cy="10" r="74" fill="#C68B59"/><path d="M -80 30 C -90 -60 -40 -84 0 -84 C 40 -84 90 -60 80 30 C 70 -20 40 -46 0 -46 C -40 -46 -70 -20 -80 30 Z" fill="#2A1E18"/><circle cx="-26" cy="12" r="8" fill="${C.d1}"/><circle cx="26" cy="12" r="8" fill="${C.d1}"/><path d="M -22 42 Q 0 60 22 42" fill="none" stroke="${C.d1}" stroke-width="7" stroke-linecap="round"/></g>`;
function telaPlano(t, t0, o = {}) {
  const abre = clamp(o.abre || 0), caps = o.caps || 0;
  let s = '';
  const dias = [['Dia 1', 'Gênesis 1 a 3'], ['Dia 2', 'Gênesis 4 a 6'], ['Dia 3', 'Gênesis 7 a 9'], ['Dia 4', 'Gênesis 10 a 12'], ['Dia 5', 'Gênesis 13 a 15']];
  dias.forEach(([d, l], i) => {
    const p = EZ.over(prog(t, t0 + 0.2 + i * 0.09, t0 + 0.6 + i * 0.09)), y = 330 + i * 150 + (i > 0 ? 96 * abre : 0), h = 130 + (i === 0 ? 96 * abre : 0);
    if (y > 1100 || p <= 0) return;
    let g = `<rect x="34" y="${f1(y)}" width="452" height="${f1(h)}" rx="18" fill="${i === 0 ? '#EAF3FD' : UI_SURF}" ${i === 0 ? `stroke="${AZUL}" stroke-width="${f1(4 + 3 * abre)}"` : ''}/>`;
    g += txt(64, y + 50, d, 32, i === 0 ? AZUL : UI_MUT, { w: 700 }) + txt(64, y + 104, l, 44, UI_INK, { w: 800 });
    if (i === 0) {
      g += `<g transform="translate(404 ${f1(y + 58)})"><rect x="-52" y="-22" width="104" height="44" rx="22" fill="${AZUL}"/>` + txt(0, 10, 'Hoje', 30, '#FFFFFF', { anchor: 'middle' }) + '</g>';
      for (let k = 0; k < 3; k++) { const q = EZ.over(clamp(caps - k)); if (q > 0) g += `<g transform="translate(${130 + k * 142} ${f1(y + 172)}) scale(${r3(q)})"><rect x="-64" y="-30" width="128" height="60" rx="30" fill="#FFFFFF" stroke="${AZUL}" stroke-width="4"/>` + txt(0, 11, `Cap. ${k + 1}`, 30, AZUL, { anchor: 'middle', w: 800 }) + '</g>'; }
    }
    s += `<g opacity="${r3(Math.min(1, p * 2))}" transform="translate(${f1((1 - p) * 90)} 0)">${g}</g>`;
  });
  s += `<rect x="0" y="0" width="520" height="312" fill="#FFFFFF"/>` + barraApp('Meu plano') + avatar(78, 226, 44) + txt(140, 216, 'Bíblia inteira em 2027', 31, UI_INK, { w: 800 }) + txt(140, 258, '365 dias · 15 min por dia', 28, UI_MUT, { w: 600 });
  s += `<rect x="34" y="290" width="452" height="12" rx="6" fill="${UI_SURF}"/><rect x="34" y="290" width="${f1(452 * 0.02 * E.out(prog(t, t0 + 1.0, t0 + 1.8)))}" height="12" rx="6" fill="${AZUL}"/>`;
  return s;
}
const T_CEL = at(90), T_BAIXA = pw(91, 'baixa') - 0.1;
P(T_CEL, T_BAIXA, (t) => {
  const abre = E.out(prog(t, pw(90, '2027') - 0.1, pw(90, '2027') + 0.5)), caps = prog(t, pw(90, '2027') + 0.3, pw(90, '2027') + 1.7) * 3;
  let s = `<rect x="-900" y="-900" width="3800" height="3200" fill="#EAF3FD"/><circle cx="960" cy="520" r="760" fill="url(#jzGlowW)" opacity="0.9"/>`;
  const rot = lerp(-7, -1.5, EZ.over(prog(t, T_CEL, T_CEL + 0.5))) + Math.sin(t * 1.3) * 0.5;
  s += celularGrande(960, 452, 0.64, telaPlano(t, T_CEL, { abre, caps }), { rot });
  const z = kf(t, [[T_CEL, 1.3], [T_CEL + 0.35, 0.98, EZ.snap], [T_BAIXA, 1.08]]);
  return out(cam(s, 960, 455, z * 0.62), { vig: 0.4 });
}, null);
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
  const svg = `<rect x="-20" y="-20" width="${W}" height="1200" fill="${C.paper}"/>`;
  return { svg, html: corpo };
}
const FIM = [{ a: T_BAIXA, b: DURATION + 1, f: (t) => cartaoPlano(t, T_BAIXA), ref: null, end: true, cut: true }];
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png', 'assets/icon.png'];


// ====================================================================== linha do tempo
function comLegenda(lista) { return lista.map((c) => ({ ...c, cut: true, dark: true, f: (t) => { AGORA = t; const r = c.f(t); return { svg: r.svg, html: (r.html || '') + REF_CSS }; } })); }
// corte seco entre os planos; o corte entre duas frases cai junto da primeira palavra (0,08 s antes dela)
const CORTE_NA_PALAVRA = 0.17, _ats = SEGS.map((_, i) => at(i));
const _cola = (x) => (_ats.some((v, i) => i > 0 && Math.abs(v - x) < 1e-6) ? x + CORTE_NA_PALAVRA : x);
SHOTS.forEach((c) => { c.a = _cola(c.a); c.b = _cola(c.b); });
SHOTS.sort((x, y) => x.a - y.a);
SHOTS[0].a = 0;
const SCENES = [...comLegenda(SHOTS), ...FIM];
const SOM = () => SONS.slice().sort((x, y) => x[0] - y[0]);
