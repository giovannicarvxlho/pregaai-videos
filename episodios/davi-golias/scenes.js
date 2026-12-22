// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/davi-golias/montar.cjs`.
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
  <filter id="dcSilhueta"><feColorMatrix type="matrix" values="0 0 0 0 0.13  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 1 0"/></filter>
</defs>`;

// ---------------------------------------------------------------------- contas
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
// ciclo de andar e de correr: ph em voltas (1 = um ciclo, dois passos); devolve a pose
function passo(ph, o = {}) {
  const corre = o.corre ? 1 : 0, S = o.S ?? (corre ? 118 : 62), alto = o.alto ?? (corre ? 78 : 30), apoio = corre ? 0.36 : 0.58;
  const pe = (u) => {
    u = ((u % 1) + 1) % 1;
    if (u < apoio) { const k = u / apoio; return [lerp(S * 0.9, -S, k), 0, corre ? lerp(-12, 18, k) : lerp(-10, 14, k)]; }
    const k = (u - apoio) / (1 - apoio), e = E.sine(k);
    const y = -alto * Math.sin(Math.PI * Math.pow(k, 0.8)) - (corre ? 34 * Math.sin(Math.PI * Math.min(1, k * 1.7)) : 0);
    return [lerp(-S, S * 0.9, e), y, lerp(corre ? 55 : 30, -12, k)];
  };
  const s = Math.sin(ph * 2 * Math.PI), c2 = Math.cos(ph * 4 * Math.PI);
  const bal = corre ? 46 : 22;
  return {
    quadril: [0, (corre ? -10 : -3) + c2 * (corre ? 12 : 5) + (corre ? 26 : 6)], tronco: corre ? 17 + c2 * 2 : 4, cab: corre ? -8 : -1,
    brN: { ang: corre ? [-s * bal - 6, -s * bal + 78] : [-s * bal, -s * bal + 16] }, brT: { ang: corre ? [s * bal - 6, s * bal + 78] : [s * bal, s * bal + 16] },
    peN: pe(ph), peT: pe(ph + 0.5),
  };
}

// ---------------------------------------------------------------------- cabeça (centro (0,0), raio ~60; olhando para +x)
// f: giro (0 = de frente, 1 = perfil), olhar [x, y], piscar, abre (boca 0..1), sobr [inclinação, altura], arreg (olho arregalado),
//    boca: 'reta' | 'sorri' | 'triste' | 'o' | 'dentes', rubor
function cabecaC(c, f = {}) {
  const giro = clamp(f.giro ?? 0.55), cx = giro * 27, R = 60;
  const skin = c.skin, esc = shade(skin, 0.78);
  let tras = '', g = '';
  // orelha de trás e nariz (saem do contorno; ficam por baixo do rosto)
  const narizX = cx + 22 + giro * 19;
  if (giro > 0.25) tras += `<ellipse cx="${f1(narizX)}" cy="14" rx="${f1(6 + giro * 5)}" ry="8.5" fill="${skin}" ${stk(5.5)}/>`;
  // cabelo de trás
  if (c.hairType === 'short') tras += `<path d="M ${f1(-58)} 6 C -76 -64 -30 -84 8 -80 C 40 -82 62 -62 60 -24 L -40 -20 Z" fill="${c.hair}" ${stk(6)}/>`;
  if (c.hairType === 'cloth') tras += `<path d="M -66 -10 C -74 -84 70 -92 64 -22 C 52 10 30 44 -30 78 C -70 70 -80 30 -66 -10 Z" fill="${c.cloth}" ${stk(6)}/>`;
  // rosto
  g += `<ellipse cx="0" cy="0" rx="${R - 2}" ry="${R + 2}" fill="${skin}" ${stk(6)}/>`;
  if (giro > 0.25) g += `<ellipse cx="${f1(narizX - 3)}" cy="14" rx="${f1(4.5 + giro * 4.5)}" ry="6.5" fill="${skin}"/>`;
  // orelha
  const ox = -(52 - giro * 26);
  if (!c.semOrelha) g += `<ellipse cx="${f1(ox)}" cy="6" rx="${f1(11 + giro * 3)}" ry="15" fill="${skin}" ${stk(5)}/><path d="M ${f1(ox - 3)} 2 q 5 4 1 10" fill="none" stroke="${esc}" stroke-width="3.5" stroke-linecap="round"/>`;
  // barba (por baixo dos olhos e da boca)
  if (c.beard) {
    const L = c.beardLen || 10, bc = c.beardCol || c.hair;
    g += `<path d="M ${f1(ox + 4)} 2 C ${f1(ox)} 40 ${f1(-30 + cx * 0.4)} ${f1(66 + L)} ${f1(cx * 0.7 + 4)} ${f1(70 + L * 1.5)} C ${f1(40 + cx * 0.6)} ${f1(66 + L)} ${f1(58)} 40 ${f1(Math.min(56, cx + 44))} 6 C ${f1(cx + 34)} 22 ${f1(cx + 22)} 22 ${f1(cx + 4)} 20 C ${f1(cx - 16)} 22 ${f1(ox + 30)} 26 ${f1(ox + 4)} 2 Z" fill="${bc}" ${stk(5.5)}/>`;
  }
  // rubor
  if (c.rubor !== false && !c.beard) g += `<ellipse cx="${f1(cx - 30 * (1 - giro * 0.3))}" cy="24" rx="12" ry="8" fill="#E8866A" opacity="0.4"/>` + (giro < 0.8 ? `<ellipse cx="${f1(cx + 30 * (1 - giro * 0.75))}" cy="24" rx="${f1(11 * (1 - giro * 0.6))}" ry="8" fill="#E8866A" opacity="0.4"/>` : '');
  // olhos
  const lk = f.olhar || [0, 0], pisc = f.piscar || 0, arreg = f.arreg || 0;
  const olho = (lado) => {
    const perto = lado < 0, k = perto ? 1 - giro * 0.12 : 1 - giro * 0.62;
    if (!perto && giro > 0.92) return '';
    const ex = cx + lado * 22 * (perto ? 1 - giro * 0.1 : 1 - giro * 0.55), ey = -6;
    const rx = 6.4 * k, ry = 9 * (1 - pisc * 0.9);
    let s = '';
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
  if (ab > 0.06) g += `<ellipse cx="${f1(mx)}" cy="${f1(myb + ab * 5)}" rx="${f1(mw * (0.75 + ab * 0.35))}" ry="${f1(4 + ab * 15)}" fill="#3A1418" ${stk(4)}/>` + (ab > 0.4 ? `<ellipse cx="${f1(mx)}" cy="${f1(myb + ab * 13)}" rx="${f1(mw * 0.5)}" ry="${f1(ab * 6)}" fill="#C4525A"/>` : '') + (tipo === 'dentes' ? `<rect x="${f1(mx - mw * 0.7)}" y="${f1(myb - 2)}" width="${f1(mw * 1.4)}" height="${f1(4 + ab * 4)}" rx="2" fill="#FDFBF5"/>` : '');
  else { const cv = tipo === 'sorri' ? 8 : tipo === 'triste' ? -7 : (f.curva || 0) * 8; g += `<path d="M ${f1(mx - mw)} ${f1(myb)} Q ${f1(mx)} ${f1(myb + cv)} ${f1(mx + mw)} ${f1(myb)}" fill="none" stroke="${c.beard ? shade(c.beardCol || c.hair, 2.2) : OL}" stroke-width="5" stroke-linecap="round"/>`; }
  // cabelo da frente
  if (c.hairType === 'short') {
    const fx = cx * 0.9, hi = shade(c.hair, 1.3);
    g += `<path d="M -62 2 C -74 -40 -60 -74 -30 -80 C -22 -92 4 -92 12 -82 C 36 -88 62 -66 60 -30 C 60 -22 58 -16 56 -12 C 52 -34 ${f1(fx + 40)} -46 ${f1(fx + 26)} -42 C ${f1(fx + 22)} -30 ${f1(fx + 6)} -30 ${f1(fx - 2)} -42 C ${f1(fx - 10)} -30 ${f1(fx - 28)} -30 ${f1(fx - 36)} -42 C ${f1(ox + 26)} -38 ${f1(ox + 10)} -26 ${f1(ox + 4)} -8 C ${f1(ox - 2)} -4 -58 0 -62 2 Z" fill="${c.hair}" ${stk(6)}/>` +
      `<path d="M -42 -56 Q -14 -76 22 -66 M -50 -34 Q -44 -50 -30 -56" fill="none" stroke="${hi}" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`;
  }
  if (c.hairType === 'cloth') g += `<path d="M -62 -4 C -72 -78 68 -86 60 -24 C 30 -44 -20 -46 ${f1(ox + 8)} -22 C ${f1(ox)} -8 -56 -2 -62 -4 Z" fill="${c.cloth}" ${stk(6)}/><path d="M -62 -22 C -30 -50 30 -52 60 -30" fill="none" stroke="${c.band}" stroke-width="9" stroke-linecap="round"/>`;
  // luz
  g += `<ellipse cx="0" cy="0" rx="${R - 4}" ry="${R}" fill="url(#dcLuzCab)"/>`;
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
  const c = o.c, s = o.s || 1, dir = o.dir || 1, P = o.pose || POSE.pe, rosto = o.rosto || {};
  const alt = o.alt || 1, larg = o.larg || 1, kc = o.cab || 1, tipo = o.tipo || 'tunica';
  const COXA = 104 * alt, CANELA = 104 * alt, TRONCO = 150 * alt, BR1 = 78 * alt * (o.braco || 1), BR2 = 76 * alt * (o.braco || 1);
  const wPerna = 30 * larg, wBraco = 25 * larg;
  const q = P.quadril || [0, 0], HIP = [q[0], -(COXA + CANELA) + 6 + q[1]];
  const tr = P.tronco || 0, up = rot2(0, -TRONCO, tr), CH = [HIP[0] + up[0], HIP[1] + up[1]];           // base do pescoço
  const om = 34 * larg, OMB_N = [CH[0] - om * 0.75, CH[1] + 20], OMB_T = [CH[0] + om * 0.95, CH[1] + 18];
  const robe = c.robe, sombraRobe = shade(robe, 0.78);
  // pernas
  const perna = (pe, hx) => { const alvo = [pe[0], -14 + pe[1]]; const r = ik2(hx, HIP[1], alvo[0], alvo[1], COXA, CANELA, 1); return { j: r.j, t: r.t, ang: pe[2] || 0, h: [hx, HIP[1]] }; };
  const LN = perna(P.peN || [-22, 0, 0], HIP[0] - 12 * larg), LT = perna(P.peT || [26, 0, 0], HIP[0] + 14 * larg);
  const pele = c.skin, calca = o.pernaCor || pele;
  const sapato = (L) => `<g transform="translate(${f1(L.t[0])} ${f1(L.t[1])}) rotate(${f1(L.ang)})"><path d="M -22 -12 Q -26 12 -8 14 L 36 14 Q 50 12 44 0 Q 30 -14 6 -14 Z" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/></g>`;
  const desPerna = (L, tras) => membro([L.h, L.j, L.t], wPerna, tras ? shade(calca, 0.82) : calca) + (o.caneleira ? `<g transform="translate(${f1(L.t[0])} ${f1(L.t[1])}) rotate(${f1((Math.atan2(L.j[1] - L.t[1], L.j[0] - L.t[0]) * 180) / Math.PI + 90)})"><path d="M ${f1(-wPerna * 0.62)} -8 L ${f1(-wPerna * 0.55)} ${f1(-CANELA * 0.78)} Q 0 ${f1(-CANELA * 0.9)} ${f1(wPerna * 0.62)} ${f1(-CANELA * 0.78)} L ${f1(wPerna * 0.66)} -8 Z" fill="url(#dcBronze)" ${stk(5)}/><path d="M 4 -16 L 4 ${f1(-CANELA * 0.7)}" stroke="#FFF0C8" stroke-width="4" stroke-linecap="round" opacity="0.6"/></g>` : '') + sapato(L);
  // braços
  const braco = (B, S, ladoDobra) => {
    let J, T;
    if (B && B.to) { const r = ik2(S[0], S[1], B.to[0], B.to[1], BR1, BR2, B.dobra ?? ladoDobra); J = r.j; T = r.t; }
    else { const a = (B && B.ang) || [0, 10]; const u = rot2(0, BR1, -a[0]), v = rot2(0, BR2, -a[1]); J = [S[0] + u[0], S[1] + u[1]]; T = [J[0] + v[0], J[1] + v[1]]; }
    return { S, J, T, ang: (Math.atan2(T[1] - J[1], T[0] - J[0]) * 180) / Math.PI };
  };
  const AN = braco(P.brN, OMB_N, -1), AT = braco(P.brT, OMB_T, -1);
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
  const cintura = [HIP[0] + up[0] * 0.08, HIP[1] + up[1] * 0.08];
  const wq = 46 * larg, wo = 52 * larg;
  const barra = tipo === 'longa' ? COXA + CANELA * 0.7 : tipo === 'guerreiro' ? COXA * 0.72 : COXA * 0.92;
  // a barra acompanha as pernas: ponto da perna na altura da barra
  const naPerna = (L, d) => { const k = clamp(d / COXA); return d <= COXA ? [lerp(L.h[0], L.j[0], k), lerp(L.h[1], L.j[1], k)] : [lerp(L.j[0], L.t[0], (d - COXA) / CANELA), lerp(L.j[1], L.t[1], (d - COXA) / CANELA)]; };
  const bN = naPerna(LN, barra), bT = naPerna(LT, barra);
  const bxF = Math.max(bN[0], bT[0]) + wPerna * 0.9 + (tipo === 'longa' ? 14 : 6), bxB = Math.min(bN[0], bT[0]) - wPerna * 0.9 - (tipo === 'longa' ? 14 : 6);
  const by = Math.max(bN[1], bT[1], HIP[1] + barra * 0.8) + 6, vento = (o.vento || 0) * 16;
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
  const hd = cabecaC(c, rosto), HC = [CH[0] + up[0] * 0.02 + (P.cabX || 0), CH[1] - 54 * kc];
  const hg = (inner) => `<g transform="translate(${f1(HC[0])} ${f1(HC[1])}) rotate(${f1((P.cab || 0) + tr * 0.5)} 0 ${f1(50 * kc)}) scale(${r3(kc)})">${inner}</g>`;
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
  return som + `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3(s * dir)} ${r3(s)})${giro}">${g}</g>`;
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
  return ator({ id: 'dv', tipo: 'tunica', alt: 0.86, cab: 1.12, larg: 0.92, ...o, c: { ...DAVI_C, rubor: true, ...(o.c || {}) }, extra: { cintura: o.bolsa === false ? null : bolsaC(o.bolsaAbre || 0), ...(o.extra || {}) } });
}
// Golias: muito mais alto, ombros largos, cabeça pequena para o corpo; capacete, couraça de escamas, caneleiras, espada na bainha
function goliasC(o) {
  const giro = (o.rosto && o.rosto.giro) ?? 0.5;
  const bainhaC = (cint) => (o.semBainha ? '' : `<g transform="translate(${f1(cint[0] - 30)} ${f1(cint[1] + 6)}) rotate(24)"><rect x="-11" y="0" width="22" height="150" rx="9" fill="#5A3A22" ${stk(4.5)}/><rect x="-11" y="118" width="22" height="32" rx="9" fill="url(#dcBronze)" ${stk(3.5)}/>` + (o.semEspada ? '' : `<rect x="-24" y="-12" width="48" height="14" rx="6" fill="url(#dcBronze)" ${stk(4)}/><rect x="-6" y="-52" width="12" height="42" rx="5" fill="#4A2E1C" ${stk(4)}/><circle cx="0" cy="-56" r="9" fill="url(#dcBronze)" ${stk(3.5)}/>`) + `</g>`);
  const dardo = ({ CH, HIP }) => `<g transform="translate(${f1(CH[0] - 30)} ${f1(CH[1] + 60)}) rotate(-32)"><line x1="0" y1="150" x2="0" y2="-230" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="0" y1="150" x2="0" y2="-230" stroke="#B8843A" stroke-width="8" stroke-linecap="round"/><path d="M -11 -224 L 0 -280 L 11 -224 Z" fill="url(#dcBronze)" ${stk(4.5)}/></g>`;
  return ator({ id: 'gl', tipo: 'guerreiro', alt: 1.5, larg: 1.62, cab: 1.5, braco: 0.92, caneleira: true, braceira: true, pernaCor: '#B37B50', sombraK: 1.5, ...o, c: { ...GOLIAS, skin: '#C08A5C', beardLen: 14, ...(o.c || {}) },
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
// monta as camadas para a câmera olhando o ponto (cx, cy) do mundo com zoom z; treme = [dx, dy]
function filmar(camadas, cx, cy, z, treme = [0, 0]) {
  let s = '';
  for (const L of camadas) {
    if (!L || !L.svg) continue;
    const zk = 1 + (z - 1) * Math.min(1.25, L.k), px = 960 + (cx - 960) * L.k, py = 540 + (cy - 540) * L.k;
    s += `<g transform="translate(${f1(960 + treme[0] * L.k)} ${f1(540 + treme[1] * L.k)}) scale(${r3(zk)}) translate(${f1(-px)} ${f1(-py)})"${L.filtro ? ` filter="url(#${L.filtro})"` : ''}>${L.svg}</g>`;
  }
  return s;
}
// acabamento: vinheta, luz quente do sol e a sombra debaixo da legenda
const acabar = (svg, o = {}) => ({ svg: BONECO_DEFS + CINE_DEFS + svg + (o.sol ? `<circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="${o.sol[2] || 900}" fill="url(#dcSol)" opacity="${o.sol[3] ?? 0.5}" style="mix-blend-mode:screen"/>` : '') +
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
  const r = rng(seed); let s = `<rect x="-3000" y="${hz}" width="8000" height="1600" fill="url(#dcChao)"/>`;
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

// ---------------------------------------------------------------------- planos (cada planos*.js acrescenta os seus)
const SHOTS = [], SONS = [];
const P = (a, b, f, ref = null) => SHOTS.push({ a, b, f, ref });
const som = (t, nome, vol, dur) => SONS.push(dur ? [t, nome, vol, dur] : [t, nome, vol]);
const FIM = [];

// ====================================================================== planos6.js
// Planos 6: a pedra (frases 93 a 101; 1 Samuel 17:48-49), com o ator de corpo inteiro e o vale em camadas (cine.js).
// Mundo: Israel à esquerda, filisteus à direita. Davi olha para a direita; Golias, para a esquerda. Chão dos atores em y = 930.
const CH6 = 930;
const SOL6 = [1480, 250, 900, 0.42];
// quanto o ator anda por ciclo do passo (para o pé não escorregar)
const porCiclo = (S, s, apoio) => (1.9 * S * s) / apoio;
const lancaG = lancaC({ grossa: true, ang: -3, emb: 330, cima: 440 });
const GOL_ANDA = (ph) => { const p = passo(ph, { S: 74, alto: 26 }); return { ...p, tronco: 5, brT: { to: [120, -330] }, brN: { ang: [p.brN.ang[0] * 0.7 - 6, p.brN.ang[1] * 0.7 + 12] } }; };

// ================================================================ 93. "O gigante começa a andar na direção dele."
// (a) de perto, as caneleiras de bronze pisando o chão; (b) o gigante inteiro vindo
const T93B = pw(93, 'andar') - 0.1;
const F93 = 0.62;   // passos por segundo / 2
P(at(93), T93B, (t) => {
  const ph = 0.02 + (t - at(93)) * F93, s = 1.25, x = 1500 - (ph - 0.02) * porCiclo(74, s, 0.58);
  const L = valeC(t, { foco: 'perto', tropas: false });
  // batida de cada pé no chão: quando o ciclo passa por 0 e por 0,5
  let po = '', tr = [0, 0];
  for (let k = 0; k < 4; k++) { const tb = at(93) + (k * 0.5 - 0.02) / F93; if (tb > at(93) - 0.3) { const xb = 1500 - (k * 0.5) * porCiclo(74, s, 0.58) - 80; po += poC(t, tb, xb, CH6 + 4, { n: 5, r: 46, seed: k + 2, abre: 2.2, op: 0.7 }); const q = tremer(t, tb, 9, 0.4); tr = [tr[0] + q[0], tr[1] + q[1]]; } }
  L.push(camada(1, goliasC({ x, y: CH6, s, dir: -1, pose: GOL_ANDA(ph), propT: lancaG, propAtras: true, rosto: { giro: 0.6 } }) + po));
  L.push(primeiroPlano(4));
  const p = prog(t, at(93), T93B);
  return acabar(filmar(L, x - 60 + p * 30, 800, 2.35, tr), { sol: SOL6 });
}, '1 Samuel 17:48');
P(T93B, at(94), (t) => {
  const ph = 0.02 + (t - at(93)) * F93, s = 1.05, x = 1560 - (ph - 0.02) * porCiclo(74, s, 0.58) * 0.9;
  const L = valeC(t, {});
  L.push(camada(1, goliasC({ x, y: CH6, s, dir: -1, pose: GOL_ANDA(ph), propT: lancaG, propAtras: true, rosto: { giro: 0.6, sobr: [0.9, -0.1] } })));
  L.push(primeiroPlano(5));
  const p = E.out(prog(t, T93B, at(94)));
  return acabar(filmar(L, x - 180, lerp(610, 580, p), lerp(1.16, 1.02, p)), { sol: SOL6 });
});

// ================================================================ 94. "E Davi corre." o rosto decidido; ele se abaixa e dispara
const T94C = pw(94, 'corre') - 0.12;
const DAVI_PRONTO = { quadril: [0, 0], tronco: 3, cab: 0, brN: { ang: [6, 30] }, brT: { ang: [-8, 14] }, peN: [-26, 0, 0], peT: [30, 0, 0] };
const DAVI_AGACHA = { quadril: [-18, 34], tronco: 26, cab: -10, brN: { ang: [-40, 50] }, brT: { ang: [44, 110] }, peN: [-70, 0, 14], peT: [44, 0, 0] };
const fundaMao = (ang = 18) => atiradeiraC(ang, false, 96);
P(at(94), at(95), (t) => {
  const L = valeC(t, { foco: 'perto' });
  const corre = t >= T94C + 0.22, ph = 0.3 + (t - (T94C + 0.22)) * 2.6;
  const x = 700 + (corre ? (ph - 0.3) * porCiclo(118, 1.2, 0.36) * 0.86 : 0);
  const pose = corre ? mixPose(DAVI_AGACHA, passo(ph, { corre: true }), E.out(prog(t, T94C + 0.22, T94C + 0.4))) : poseKf(t, [[T94C - 0.12, DAVI_PRONTO], [T94C + 0.2, DAVI_AGACHA, E.inOut]]);
  L.push(camada(1, daviC({ x, y: CH6, s: 1.2, pose, vento: corre ? 1 : 0, propN: fundaMao(corre ? 26 : 10), rosto: { giro: 0.78, sobr: [0.75, -0.2], olhar: [0.5, 0], piscar: piscar(t, 3), boca: 'reta' } }) +
    (corre ? poC(t, T94C + 0.24, 660, CH6, { n: 5, r: 40, seed: 9, vx: -80, op: 0.75 }) : '')));
  L.push(primeiroPlano(6));
  const p = prog(t, at(94), at(95));
  // fecha no rosto; quando ele dispara, a câmera fica para trás por um instante e depois vai atrás
  const cx = corre ? lerp(740, x - 80, E.inOut(prog(t, T94C + 0.22, at(95)))) : lerp(760, 740, p);
  return acabar(filmar(L, cx, lerp(590, 620, E.inOut(prog(t, T94C, at(95)))), lerp(2.3, 1.45, E.inOut(prog(t, T94C - 0.1, at(95))))), { sol: SOL6 });
}, '1 Samuel 17:48');

// ================================================================ 95. "Não pra trás." os soldados de Israel acompanham com os olhos
P(at(95), at(96), (t) => {
  const L = valeC(t, { foco: 'perto', tropas: false });
  const k = E.out(prog(t, at(95), at(95) + 0.5)), olho = [lerp(0.2, 0.9, k), 0];
  let a = '';
  [[560, 1.02, 2, 0.6], [900, 1.12, 0, 0.72], [1270, 1.0, 1, 0.66]].forEach(([x, s, i, g], n) => {
    a += soldadoIsrC({ x, y: CH6 + 40 + n * 6, s: s * 1.25, pose: { ...POSE.firme, cab: -3 * k, tronco: 2 + k * 3, brT: { to: [86, -250] }, brN: { ang: [4, 24] } }, propT: lancaC({ ang: 3, emb: 250, cima: 330 }), propAtras: true,
      rosto: { giro: g, arreg: 0.75 * k, olhar: olho, abre: n === 1 ? 0.35 * k : 0.12 * k, boca: 'o', sobr: [-0.5, 0.7 * k], piscar: n === 2 ? piscar(t, 1) : 0 } }, i);
  });
  L.push(camada(1, a));
  const p = prog(t, at(95), at(96));
  return acabar(filmar(L, lerp(900, 960, p), 560, lerp(1.5, 1.62, p)), { sol: SOL6 });
});

// ================================================================ 96. "Pra frente, na direção da linha de batalha." o vale aberto: Davi corre e o gigante vem
const D96 = { s: 0.62, f: 2.3 }, G96 = { s: 0.66 };
const daviX96 = (t) => 300 + (t - at(96)) * 380;
P(at(96), at(97), (t) => {
  const L = valeC(t, {});
  const ph = (t - at(96)) * D96.f, x = daviX96(t);
  const gph = 0.1 + (t - at(96)) * F93, gx = 2250 - (gph - 0.1) * porCiclo(74, G96.s, 0.58);
  let po = '';
  for (let k = 0; k < 16; k++) { const tb = at(96) + (k * 0.5) / D96.f; po += poC(t, tb, daviX96(tb) - 30, CH6 - 30, { n: 3, r: 22, seed: k, vx: -40, dur: 0.9, op: 0.6 }); }
  L.push(camada(1, po + daviC({ x, y: CH6 - 34, s: D96.s, pose: passo(ph, { corre: true }), vento: 1, propN: fundaMao(28), rosto: { giro: 0.9, sobr: [0.7, -0.2] } }) +
    goliasC({ x: gx, y: CH6 - 30, s: G96.s, dir: -1, pose: GOL_ANDA(gph), propT: lancaG, propAtras: true, rosto: { giro: 0.7 } })));
  L.push(primeiroPlano(7, { k: 1.7 }));
  const p = prog(t, at(96), at(97));
  return acabar(filmar(L, lerp(700, 1560, E.inOut(p)), 600, lerp(1.0, 1.08, p)), { sol: SOL6 });
}, '1 Samuel 17:48');

// ================================================================ 97. "Enfia a mão na bolsa e tira uma pedra." de perto, correndo: a mão entra na bolsa e sai com a pedra
const T97M = pw(97, 'mão') - 0.1, T97T = pw(97, 'tira') - 0.05, T97P = pw(97, 'pedra');
P(at(97), at(98), (t) => {
  const L = valeC(t, { foco: 'perto', tropas: false });
  const ph = (t - at(97)) * 2.5, base = passo(ph, { corre: true, S: 100 });
  // a mão da frente: balanço da corrida -> dentro da bolsa -> levantada com a pedra
  const naBolsa = { to: [34, -150 + (base.quadril[1] || 0)] }, mostra = { to: [128, -214] };
  const kIn = E.inOut(prog(t, T97M - 0.2, T97M + 0.12)), kOut = E.out(prog(t, T97T, T97T + 0.32));
  let brN = mixPose({ to: [40 - base.brN.ang[0] * 1.0, -190] }, naBolsa, kIn);
  if (t >= T97T) brN = mixPose(naBolsa, mostra, kOut);
  const temPedra = t >= T97T + 0.02, x = 900;
  const dv = daviC({ x, y: CH6, s: 1.5, pose: { ...base, brN, tronco: base.tronco - 5 }, vento: 1, bolsaAbre: kIn * (1 - kOut), propN: temPedra ? (hx, hy) => pedraC(hx + 4, hy - 16, 0.6, 12) : null,
    rosto: { giro: 0.85, sobr: [0.7, -0.2], olhar: [0.5, t > T97T ? -0.1 : 0.5] } });
  L.push(camada(1, dv));
  L.push(primeiroPlano(8, { k: 1.9 }));
  const corre = (t - at(97)) * 520, ia = L.length - 2, A = ULT.dv;
  const kc = E.inOut(prog(t, T97T - 0.15, T97P + 0.25));
  return acabar(filmar(L.map((c, i) => (i !== ia && c.k > 0 ? { ...c, svg: `<g transform="translate(${f1(-corre * c.k)} 0)">${c.svg}</g>` } : c)), x + 60, lerp(A.cint[1] - 70, A.cint[1] - 150, kc), lerp(1.75, 1.55, kc)), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 98. "E arremessa com a atiradeira." ele firma o pé, gira a atiradeira por cima da cabeça e solta
// O braço que gira é o de trás (passa por trás da cabeça, nunca na frente do rosto); o da frente aponta para o alvo.
const T98S = pw(98, 'atiradeira') + 0.38;   // a pedra sai
const GIRA = { quadril: [-12, 14], tronco: -9, cab: 5, brN: { ang: [62, 78] }, peN: [-78, 0, 0], peT: [72, 0, 0] };
const SOLTA = { quadril: [30, 22], tronco: 26, cab: -8, brT: { to: [176, -238] }, brN: { ang: [-46, -14] }, peN: [-100, 0, 28], peT: [88, 0, 0] };
const voltas98 = (t) => { const p = prog(t, at(98), T98S); return 80 + 360 * 3.25 * (0.35 * p + 0.65 * p * p); };
P(at(98), T98S + 0.16, (t) => {
  const L = valeC(t, { foco: 'perto' });
  const x = 760, s = 1.15, solto = t >= T98S, RX = 150, RY = 46;
  const ar = radC(voltas98(Math.min(t, T98S)));
  const mao = [-46 + Math.sin(ar) * 20, -424 - Math.cos(ar) * 9];
  const chega = E.out(prog(t, at(98), at(98) + 0.25));
  let pose = mixPose(passo(0.2, { corre: true }), { ...GIRA, brT: { to: mao, dobra: 1 } }, chega);
  if (solto) pose = mixPose({ ...GIRA, brT: { to: mao, dobra: 1 } }, SOLTA, E.out(prog(t, T98S, T98S + 0.13)));
  const cordas = (hx, hy, ex, ey) => `<path d="M ${f1(hx)} ${f1(hy)} L ${f1(ex)} ${f1(ey - 5)} M ${f1(hx)} ${f1(hy)} L ${f1(ex)} ${f1(ey + 5)}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M ${f1(hx)} ${f1(hy)} L ${f1(ex)} ${f1(ey - 5)} M ${f1(hx)} ${f1(hy)} L ${f1(ex)} ${f1(ey + 5)}" stroke="#8A6440" stroke-width="2.8" stroke-linecap="round"/>`;
  // a atiradeira gira deitada, por cima da cabeça; o rastro do couro some atrás dela
  const funda = (hx, hy) => {
    if (solto) return atiradeiraC(60, false, 120)(hx, hy);
    let g = '';
    for (let k = 7; k >= 1; k--) { const a2 = radC(voltas98(t - k * 0.011)); g += `<ellipse cx="${f1(hx + Math.sin(a2) * RX)}" cy="${f1(hy + Math.cos(a2) * RY)}" rx="15" ry="8" fill="#8A6440" opacity="${r3(0.3 * (1 - k / 8))}"/>`; }
    const ex = hx + Math.sin(ar) * RX, ey = hy + Math.cos(ar) * RY;
    return g + cordas(hx, hy, ex, ey) + `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="17" ry="10" fill="#8A6440" ${stk(4)}/>` + pedraC(ex, ey - 3, 0.5);
  };
  const dvo = { x, y: CH6, s, pose };
  let pedra = '';
  if (solto) { const q = (t - T98S) / 0.16, p0 = doAtor(dvo, 190, -300); pedra = `<path d="M ${f1(p0[0] + q * 640)} ${f1(p0[1] - q * 30)} L ${f1(p0[0] + q * 900)} ${f1(p0[1] - q * 46)}" stroke="#A9A49A" stroke-width="12" stroke-linecap="round" opacity="0.5"/>` + pedraC(p0[0] + q * 900, p0[1] - q * 46, 0.6, q * 60); }
  L.push(camada(1, poC(t, at(98) + 0.05, x + 60, CH6, { n: 6, r: 44, seed: 4, vx: 120, op: 0.8 }) + daviC({ ...dvo, braco: 1.16, vento: 1 - chega, propT: funda, rosto: { giro: 0.8, sobr: [0.9, -0.3], olhar: [0.6, -0.1], abre: solto ? 0.5 : 0.14, boca: 'dentes' } }) + pedra));
  L.push(primeiroPlano(9));
  const p = prog(t, at(98), T98S + 0.16);
  return acabar(filmar(L, lerp(790, 860, p), lerp(590, 570, p), lerp(1.35, 1.6, E.in(p)), solto ? tremer(t, T98S, 8, 0.2) : [0, 0]), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ a pedra no ar: a câmera vai com ela e o vale passa borrado
const T99H = pw(99, 'acerta') + 0.1;   // a pedra acerta
const T99C = T99H - 0.55;              // corte para o rosto do gigante
P(T98S + 0.16, T99C, (t) => {
  const p = prog(t, T98S + 0.16, T99C), xw = lerp(900, 2300, p);
  const L = valeC(t, { tropas: false }).map((c) => (c.k > 0.05 ? { ...c, filtro: 'dcBlurX' } : c));
  L.push(camada(1, `<path d="M ${f1(xw - 330)} 596 Q ${f1(xw - 150)} 590 ${f1(xw - 10)} 600" stroke="#F4EBDD" stroke-width="16" stroke-linecap="round" fill="none" opacity="0.55"/><path d="M ${f1(xw - 200)} 604 L ${f1(xw - 20)} 604" stroke="#A9A49A" stroke-width="22" stroke-linecap="round" opacity="0.4"/>` + pedraC(xw, 600, 1.5, 8 + Math.sin(t * 40) * 6)));
  return acabar(filmar(L, xw - 80, 600, lerp(1.5, 1.9, p)), { sol: SOL6 });
});

// ================================================================ 99. "A pedra acerta o filisteu na testa." o rosto do gigante de perto; a pedra entra e a cabeça vai para trás
// a pedra presa na testa (coordenadas da cabeça): na pele, logo abaixo da aba do capacete
const naTesta = (giro) => { const cx = giro * 27; return `<ellipse cx="${f1(cx + 1)}" cy="-33" rx="15" ry="10" fill="#6A3E2A" opacity="0.55"/>` + pedraC(cx + 1, -34, 0.46, -8) + `<path d="M ${f1(cx - 15)} -28 l -8 5 M ${f1(cx + 17)} -28 l 8 4" stroke="#6A3E2A" stroke-width="3" stroke-linecap="round"/>`; };
const GX99 = 1180, GS99 = 1.35, GIRO99 = 0.5;
P(T99C, at(100), (t) => {
  const L = valeC(t, { foco: 'perto' });
  const hit = t >= T99H, k = hit ? E.out(prog(t, T99H, T99H + 0.14)) : 0, volta = hit ? E.inOut(prog(t, T99H + 0.18, T99H + 1.4)) : 0, rec = k * (1 - volta * 0.5);
  const pose = { ...POSE.firme, tronco: 4 - rec * 15, cab: -rec * 28, quadril: [-rec * 24, 0], brT: { to: [120 - rec * 20, -330] }, brN: { ang: [-10 - rec * 30, 14 - rec * 20] } };
  const desdem = t < T99H - 0.1;
  const gol = goliasC({ x: GX99, y: CH6 + 260, s: GS99, dir: -1, pose, propT: lancaG, propAtras: true, naTesta: hit ? naTesta : null,
    rosto: { giro: GIRO99, sobr: hit ? [-0.6, 0.9] : [0.95, -0.1], arreg: hit ? 1 : desdem ? 0 : 0.5, olhar: hit ? [0, -0.6 * volta] : [0.6, 0.1], abre: hit ? 0.6 - volta * 0.2 : 0.3, boca: hit ? 'o' : 'dentes' } });
  const C = ULT.gl.cab, alvo = [C[0] - (GIRO99 * 27 + 1) * 1.5 * GS99, C[1] - 34 * 1.5 * GS99];
  let pedra = '';
  if (!hit && t > T99C + 0.3) { const q = prog(t, T99C + 0.3, T99H), xx = lerp(alvo[0] - 760, alvo[0], q), yy = lerp(alvo[1] - 26, alvo[1], q); pedra = `<path d="M ${f1(xx - 230)} ${f1(yy - 8)} L ${f1(xx)} ${f1(yy)}" stroke="#A9A49A" stroke-width="15" stroke-linecap="round" opacity="0.45"/>` + pedraC(xx, yy, 0.8, 6); }
  L.push(camada(1, gol + pedra));
  const tr = tremer(t, T99H, 26, 0.5), kk = E.out(prog(t, T99H, T99H + 0.5)), p = prog(t, T99C, at(100));
  // a câmera fica presa no lugar onde a cabeça estava (para a cabeça ir para trás dentro do quadro)
  return acabar(filmar(L, 1000 + p * 24 + kk * 34, 350 - p * 10, lerp(1.42, 1.54, p) + kk * 0.1, tr), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 100. "E fica encravada." bem de perto: a pedra na testa, os olhos fechando
P(at(100), at(101), (t) => {
  const L = valeC(t, { foco: 'perto', tropas: false });
  const fecha = E.inOut(prog(t, seg(100) + 0.45, fim(100) + 0.4));
  const pose = { ...POSE.firme, tronco: -4 + fecha * 6, cab: -12 + fecha * 14, quadril: [-10 + fecha * 14, fecha * 10], brT: { to: [110, -330 + fecha * 40] }, brN: { ang: [-20, 0] } };
  L.push(camada(1, goliasC({ x: GX99, y: CH6 + 260, s: GS99, dir: -1, pose, naTesta,
    rosto: { giro: GIRO99, sobr: [-0.7, 0.8 - fecha * 0.6], arreg: 1 - fecha, olhar: [0, -0.8], piscar: fecha, abre: 0.5 - fecha * 0.25, boca: 'o' } })));
  const C = ULT.gl.cab, p = prog(t, at(100), at(101));
  return acabar(filmar(L, C[0] - 16, C[1] + 26, lerp(2.5, 3.1, E.out(p))), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 101. "O gigante cai com o rosto no chão." o vale aberto: ele balança, os joelhos cedem e ele tomba para a frente
const T101Q = pw(101, 'cai') - 0.25, T101B = pw(101, 'chão') - 0.02;   // começa a tombar; bate no chão
P(at(101), at(102), (t) => {
  const L = valeC(t, {});
  const gx = 1330, gs = 0.92;
  const bal = Math.sin((t - at(101)) * 7) * 2.2 * (1 - prog(t, T101Q - 0.1, T101Q + 0.1));
  const q = prog(t, T101Q, T101B), cai = q * q * (0.35 + 0.65 * q), caido = t >= T101B;
  const quica = caido ? Math.sin(prog(t, T101B, T101B + 0.3) * Math.PI) * -3 * (1 - prog(t, T101B, T101B + 0.3)) : 0;
  const pose = mixPose({ ...POSE.firme, tronco: -2, cab: 8, brT: { ang: [10, 30] }, brN: { ang: [-12, 4] } }, { quadril: [0, 8], tronco: 6, cab: 14, brT: { ang: [60, 80] }, brN: { ang: [50, 70] }, peN: [-30, 0, 30], peT: [20, 0, 30] }, E.out(q));
  const gol = goliasC({ x: gx, y: CH6 - 20, s: gs, dir: -1, pose, rot: bal + cai * 88 + quica, naTesta, semDardo: false, sombra: !caido, sombraK: 1.5 + cai * 1.5, sombraDx: -cai * 300,
    rosto: { giro: 0.7, piscar: 1, sobr: [-0.4, 0.2], abre: 0.25, boca: 'o' } });
  // a lança escapa da mão e cai para o outro lado
  const lq = prog(t, T101Q - 0.25, T101B + 0.1), lang = -3 + 96 * lq * lq;
  const lan = `<g transform="translate(${f1(gx + 60)} ${f1(CH6 - 20)}) rotate(${f1(lang)}) scale(${gs * 1.1})">${lancaC({ grossa: true, emb: 0, cima: 760 })(0, 0)}</g>`;
  const dx = 560;
  const dav = daviC({ x: dx, y: CH6 - 20, s: 0.7, pose: mixPose(SOLTA, { ...POSE.pe, brT: { ang: [10, 30] }, tronco: 3 }, E.inOut(prog(t, at(101), at(101) + 0.9))), propT: atiradeiraC(6, false, 110), rosto: { giro: 0.8, sobr: [0.3, 0.1], olhar: [0.5, caido ? 0.5 : 0] } });
  const po = poC(t, T101B, gx - 520, CH6 - 10, { n: 16, r: 110, seed: 3, abre: 2.6, sobe: 60, dur: 2.2, op: 0.9 }) + poC(t, T101B + 0.05, gx - 250, CH6 - 10, { n: 10, r: 90, seed: 5, abre: 2.2, dur: 1.8, op: 0.8 });
  L.push(camada(1, lan + dav + gol + po));
  L.push(primeiroPlano(10));
  const tr = tremer(t, T101B, 38, 0.9), p = prog(t, at(101), at(102));
  return acabar(filmar(L, lerp(1000, 940, E.inOut(p)), lerp(600, 620, p), lerp(1.12, 1.0, E.out(p)), tr), { sol: SOL6 });
}, '1 Samuel 17:49');


// ====================================================================== linha do tempo
// corte seco entre os planos; a legenda tem a sombra embaixo; o fim é o celular com o plano e o cartão final do longo
function comLegenda(lista) { return lista.map((c) => ({ ...c, cut: true, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: (r.html || '') + REF_CSS }; } })); }
SHOTS.sort((x, y) => x.a - y.a);
SHOTS[0].a = 0;
const SCENES = [...comLegenda(SHOTS), ...FIM];
const SOM = () => SONS.slice().sort((x, y) => x[0] - y[0]);
