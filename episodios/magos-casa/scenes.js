// GERADO pelo montar.cjs: edite as peças em cenas/ (e em ../davi-golias/cenas) e rode `node episodios/magos-casa/montar.cjs`.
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
  g += `<ellipse cx="0" cy="0" rx="${R - 4}" ry="${R}" fill="url(#dcLuzCab)"/>`;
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
  const wPerna = 30 * larg, wBraco = 25 * larg;
  const q = P.quadril || [0, 0], HIP = [q[0], -(COXA + CANELA) * 0.985 - 14 + q[1]];
  const resp = o.resp === false ? 0 : Math.sin(AGORA * 1.9 + (o.x || 0) * 0.013) * 1.8 * alt;
  const tr = (P.tronco || 0) + Math.sin(AGORA * 0.9 + sem) * 0.7 * vivo, up = rot2(0, -TRONCO, tr), CH = [HIP[0] + up[0], HIP[1] + up[1] + resp];           // base do pescoço
  const om = 34 * larg, OMB_N = [CH[0] - om * 0.75, CH[1] + 20], OMB_T = [CH[0] + om * 0.95, CH[1] + 18];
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
  const cintura = [HIP[0] + up[0] * 0.08, HIP[1] + up[1] * 0.08];
  const wq = 46 * larg, wo = 52 * larg;
  const barra = tipo === 'longa' ? COXA + CANELA * 0.7 : tipo === 'guerreiro' ? COXA * 0.72 : COXA * 0.92;
  // a barra acompanha as pernas: ponto da perna na altura da barra
  const naPerna = (L, d) => { const k = clamp(d / COXA); return d <= COXA ? [lerp(L.h[0], L.j[0], k), lerp(L.h[1], L.j[1], k)] : [lerp(L.j[0], L.t[0], (d - COXA) / CANELA), lerp(L.j[1], L.t[1], (d - COXA) / CANELA)]; };
  const bN = naPerna(LN, barra), bT = naPerna(LT, barra);
  const bxF = Math.max(bN[0], bT[0]) + wPerna * 0.9 + (tipo === 'longa' ? 14 : 6), bxB = Math.min(bN[0], bT[0]) - wPerna * 0.9 - (tipo === 'longa' ? 14 : 6);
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
  const hd = cabecaC(c, rosto), HC = [CH[0] + up[0] * 0.02 + (P.cabX || 0), CH[1] - 54 * kc];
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
// ====================================================================== pecas.js (magos-casa)
// Peças do curto "A visita dos magos não é como você imagina" (vertical, 1080×1920; Lucas 2:7-8; Mateus 2:1-16), no estilo do
// "Davi contra Golias": ator de corpo inteiro e cenário em camadas (episodios/davi-golias/cenas/cine.js e pecas.js, que o
// montar.cjs carrega antes deste arquivo). Aqui ficam os personagens, os objetos e os cenários deste episódio e a câmera em pé.
// Regras: uma ideia por plano, mãos sem dedos, braço que não atravessa nada, nada de auréola, de anjo com asas nem de violência na tela.

// O gancho padrão (Gasoek 92px) ocupa 8,7% da tela com esta frase; o pedido é no máximo 7%. Só neste episódio, 80px.
document.head.insertAdjacentHTML('beforeend', '<style>.gancho { font-size: 80px; }</style>');

// ---------------------------------------------------------------------- cores dos personagens
// ====================================================================== personagens
const HERODES = { skin: '#E0AC69', hair: '#2A1E18', hairType: 'short', beard: true, robe: '#7A2E3A', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#2383E2', '#BB515E'], shoe: '#3A2424' };
const MAGO = [
  { skin: '#8D5524', hair: '#191919', hairType: 'cloth', cloth: '#E4B750', band: '#9C6B1E', beard: true, robe: '#2E6B5E', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' },
  { skin: '#E0AC69', hair: '#5A3A28', hairType: 'cloth', cloth: '#F3EFE8', band: '#6B3A7A', beard: true, beardLen: 18, robe: '#6B3A7A', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' },
  { skin: '#A86B3C', hair: '#292726', hairType: 'cloth', cloth: '#2E6B5E', band: '#E4B750', beard: false, robe: '#A2653F', sash: '#2E6B5E', trim: '#E4B750', shoe: '#3A2A22' },
];
// a cena de Natal de sempre: os três "reis" de coroa (a tradição, não o texto)
const REI_TRAD = MAGO.map((m) => ({ ...m, hairType: 'short', crown: true, gems: ['#BB515E', '#2383E2'] }));
const MARIA = { skin: '#C68B59', hair: '#3A2A20', hairType: 'cloth', cloth: '#4F7FAF', band: '#3D6690', robe: '#E9E1D8', sash: '#4F7FAF', shoe: '#5A3A22' };
const JOSE = { skin: '#B97A4A', hair: '#2F2622', hairType: 'cloth', cloth: '#C9BBAE', band: '#8A6A4D', beard: true, robe: '#8A6A4D', sash: '#5E4A36', shoe: '#4A3222' };
const MENINO = { skin: '#D6A27A', hair: '#3A2A20', hairType: 'short', robe: '#F1E9DC', sash: '#B79B72', shoe: '#5A3A22' };
const PASTOR = (i) => ({ skin: ['#A86B3C', '#C68B59'][i % 2], hair: '#2F2622', hairType: 'cloth', cloth: ['#E2D8CF', '#C9BBAE'][i % 2], band: '#7B7471', beard: i === 0, robe: ['#8A7A62', '#6E5A44'][i % 2], sash: '#5E4A36', shoe: '#4A3222' });
const SOLDADO = (i) => ({ skin: ['#B37B50', '#C98E5E'][i % 2], hair: '#2A1D16', hairType: null, beard: i === 1, helmet: true, faceDy: 10, robe: '#5E6B4C', costume: 'guerreiro', cloak: '#8C2F2F', sleeve: '#4E5A40', trim: '#C9A45A', browW: 11, shoe: '#4A3222' });
// chefes dos sacerdotes (manto claro e faixa azul) e mestres da lei (manto escuro, com o rolo)
const SACERDOTE = (i) => ({ skin: ['#C98E5E', '#A86B3C'][i % 2], hair: '#D1C6BF', hairType: 'cloth', cloth: '#F3EFE8', band: '#3D6690', beard: true, beardLen: 22, robe: '#E9E1D8', sash: '#3D6690', trim: '#3D6690', shoe: '#4A3222' });
const ESCRIBA = (i) => ({ skin: ['#B97A4A', '#D6A27A', '#A86B3C'][i % 3], hair: '#2F2622', hairType: 'cloth', cloth: ['#5E4A6E', '#4A5E6E', '#6E5A44'][i % 3], band: '#2A2238', beard: i !== 1, robe: ['#3E3550', '#34485A', '#5A4632'][i % 3], sash: '#C9A45A', shoe: '#3A2A22' });
// hoje
const MAE = { skin: '#C68B59', hair: '#2A1E18', hairType: 'jez', robe: '#B5484E', costume: 'moderno', tee: '#F1E9DC', jeans: '#2E3A52', shoe: '#3A2A22' };
const FILHO = { skin: '#C68B59', hair: '#2A1E18', hairType: 'short', robe: '#2E6B9E', costume: 'moderno', tee: '#F3D36B', jeans: '#3A4660', shoe: '#2A2A2A' };

// ---------------------------------------------------------------------- objetos
function estrela(x, y, s, t, o = {}) {
  const tw = 1 + 0.08 * Math.sin(t * 6.3) + 0.05 * Math.sin(t * 11.1), r = 46 * s * tw, r2 = 18 * s * tw;
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(260 * s * (o.halo || 1))}" fill="url(#jzGlowW)" opacity="${r3(o.glow ?? 0.85)}"/>`;
  g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(120 * s)}" fill="url(#jzGlow)" opacity="0.7"/>`;
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8 - Math.PI / 2, rr = i % 4 === 0 ? r * 1.9 : i % 2 === 0 ? r * 1.05 : r2; pts.push(`${f1(x + rr * Math.cos(a))} ${f1(y + rr * Math.sin(a))}`); }
  return g + `<path d="M ${pts.join(' L ')} Z" fill="#FFF7DA" ${stk(4 * s)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(12 * s)}" fill="#FFFFFF"/>`;
}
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
function bau(x, y, s, abre = 0) {
  const tampa = abre > 0.01 ? `<g transform="translate(-64 -66) rotate(${f1(-70 * abre)})"><path d="M 0 0 Q 64 -54 128 0 Z" fill="url(#jzGold)" ${stk(5)}/></g>` : `<path d="M -64 -66 Q 0 -120 64 -66 Z" fill="url(#jzGold)" ${stk(5)}/>`;
  const brilho = abre > 0.01 ? `<circle cx="0" cy="-80" r="${f1(90 * abre)}" fill="url(#jzGlow)" opacity="${r3(0.8 * abre)}"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${-36 + i * 24}" cy="-72" r="13" fill="#FBE38E" ${stk(3)}/>`).join('') : '';
  return G(x, y, s, `<rect x="-60" y="-70" width="120" height="70" rx="8" fill="#8A5A2E" ${stk(5)}/>` + brilho + tampa + `<rect x="-10" y="-52" width="20" height="24" rx="4" fill="#FBE38E" ${stk(3)}/>`);
}
function pote(x, y, s, cor, t = 0, fumaca = 0) {
  let g = `<path d="M -34 0 C -50 -60 -30 -86 -18 -92 L 18 -92 C 30 -86 50 -60 34 0 Z" fill="${cor}" ${stk(5)}/><rect x="-22" y="-106" width="44" height="16" rx="6" fill="#E4B750" ${stk(4)}/>`;
  if (fumaca) for (let i = 0; i < 3; i++) { const p = (t * 0.4 + i / 3) % 1; g += `<circle cx="${f1(Math.sin(p * 7 + i) * 16)}" cy="${f1(-120 - p * 140)}" r="${f1(10 + p * 16)}" fill="#EDE8E1" opacity="${r3(fumaca * (1 - p) * 0.8)}"/>`; }
  return G(x, y, s, g);
}
const PRESENTE = [(x, y) => bau(x, y + 30, 0.62), (x, y) => pote(x, y + 34, 0.62, '#CDBBA6'), (x, y) => pote(x, y + 34, 0.6, '#8A5A6E')];
function tocha(x, y, t, i = 0) {
  const fl = 1 + 0.12 * Math.sin(t * 13 + i * 2) + 0.06 * Math.sin(t * 29 + i);
  return `<circle cx="${x}" cy="${y - 60}" r="${f1(260 * fl)}" fill="url(#jzGlow)" opacity="0.55"/><rect x="${x - 12}" y="${y - 30}" width="24" height="120" rx="8" fill="#5A3A22" ${stk(5)}/><path d="M ${x - 30} ${y - 30} L ${x + 30} ${y - 30} L ${x + 20} ${y - 6} L ${x - 20} ${y - 6} Z" fill="#8A6642" ${stk(5)}/>` +
    flame(x, y - 34, 24 * fl, 70 * fl, '#FFB24A') + flame(x, y - 36, 12 * fl, 40 * fl, '#FFF1B0');
}
// rolo de pergaminho na mão (aberto = 0 a 1)
const rolo = (abre = 0) => (x, y) => {
  const w = 30 + 190 * abre;
  return `<g transform="translate(${f1(x)} ${f1(y - 10)})"><rect x="${f1(-w / 2)}" y="-56" width="${f1(w)}" height="112" fill="#F1E3C2" ${stk(5)}/>` +
    (abre > 0.4 ? [0, 1, 2, 3].map((i) => `<line x1="${f1(-w / 2 + 22)}" y1="${-30 + i * 20}" x2="${f1(w / 2 - 22 - (i % 2) * 30)}" y2="${-30 + i * 20}" stroke="#A89878" stroke-width="5" stroke-linecap="round"/>`).join('') : '') +
    `<rect x="${f1(-w / 2 - 14)}" y="-70" width="28" height="140" rx="12" fill="#B98B5E" ${stk(5)}/><rect x="${f1(w / 2 - 14)}" y="-70" width="28" height="140" rx="12" fill="#B98B5E" ${stk(5)}/></g>`;
};
function casaFora(x, base, s, luz = 1, o = {}) {
  let g = `<circle cx="0" cy="-160" r="520" fill="url(#jzGlow)" opacity="${r3(0.45 * luz)}"/>`;
  g += `<rect x="-260" y="-300" width="520" height="300" fill="#C9AE8C" ${stk(7)}/><rect x="120" y="-297" width="137" height="294" fill="#A88E6E"/>`;
  g += `<rect x="-282" y="-322" width="564" height="32" rx="8" fill="#8A6A4D" ${stk(6)}/><rect x="-200" y="-372" width="120" height="50" fill="#C9AE8C" ${stk(6)}/>`;
  g += `<path d="M -60 0 L -60 -150 C -60 -200 60 -200 60 -150 L 60 0 Z" fill="${luz > 0.5 ? '#FFE3A3' : '#2A2018'}" ${stk(6)}/>`;
  if (o.dentro) g += `<clipPath id="mcPorta"><path d="M -54 -4 L -54 -150 C -54 -194 54 -194 54 -150 L 54 -4 Z"/></clipPath><g clip-path="url(#mcPorta)">${o.dentro}</g>`;
  g += [-200, 150].map((dx) => `<rect x="${dx}" y="-240" width="60" height="70" rx="8" fill="${luz > 0.5 ? '#FFD27A' : '#2A2018'}" ${stk(5)}/>`).join('');
  return G(x, base, s, g);
}
const kfe = (t, keys, e) => kf(t, keys.map((k, i) => (i ? [k[0], k[1], e] : k)));
const esteira = (x, y, w, cor = '#B79B72') => `<rect x="${f1(x - w / 2)}" y="${f1(y - 8)}" width="${f1(w)}" height="22" rx="10" fill="${cor}" ${stk(5)}/>`;
const coberta = (x, y, w, cor) => `<path d="M ${f1(x - w / 2)} ${f1(y)} Q ${f1(x - w / 2)} ${f1(y - 70)} ${f1(x)} ${f1(y - 74)} Q ${f1(x + w / 2)} ${f1(y - 70)} ${f1(x + w / 2)} ${f1(y)} Z" fill="${cor}" ${stk(5.5)}/>`;
// o aviso de Deus em sonho (Mateus 2:12-13): uma luz que desce do alto, sem figura de anjo
function luzSonho(x, y, t, op) {
  if (op <= 0.01) return '';
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(380 + 20 * Math.sin(t * 3))}" fill="url(#jzGlowW)" opacity="${r3(0.9 * op)}"/>`;
  g += `<path d="M ${f1(x - 70)} -100 L ${f1(x - 260)} ${f1(y + 260)} L ${f1(x + 260)} ${f1(y + 260)} L ${f1(x + 70)} -100 Z" fill="url(#jzBeam)" opacity="${r3(0.7 * op)}"/>`;
  return g + ciscos(t, x - 220, y - 300, 440, 520, 16, 7);
}
function jerusalem(x, base, s, t) {
  let g = muro(-520, -360, 520, 0, MURO_N, 4, 60);
  g += `<rect x="-520" y="-360" width="1040" height="360" fill="none" ${stk(7)}/>`;
  for (let i = 0; i < 13; i++) g += `<rect x="${-520 + i * 82}" y="-392" width="46" height="34" fill="#5A4A52" ${stk(5)}/>`;
  [[-330], [330]].forEach(([tx]) => {
    g += `<rect x="${tx - 90}" y="-560" width="180" height="560" fill="#4E4048" ${stk(7)}/>`;
    for (let i = 0; i < 4; i++) g += `<rect x="${tx - 90 + i * 50}" y="-592" width="30" height="34" fill="#4E4048" ${stk(5)}/>`;
    g += `<rect x="${tx - 18}" y="-470" width="36" height="56" rx="6" fill="#FFD27A" ${stk(4)}/>`;
  });
  g += `<path d="M -110 0 L -110 -200 A 110 110 0 0 1 110 -200 L 110 0 Z" fill="#1A1218" ${stk(7)}/>`;
  g += `<circle cx="0" cy="-160" r="${f1(150 + 8 * Math.sin(t * 9))}" fill="url(#jzGlow)" opacity="0.4"/>`;
  return G(x, base, s, g);
}
function trono(x, base, s) {
  return G(x, base, s, `<path d="M -170 0 L -170 -560 Q -170 -640 -90 -660 L 90 -660 Q 170 -640 170 -560 L 170 0 Z" fill="#8C2F3A" ${stk(8)}/><path d="M -120 -40 L -120 -520 Q -120 -590 -60 -600 L 60 -600 Q 120 -590 120 -520 L 120 -40 Z" fill="#B5484E" ${stk(5)}/>` +
    `<rect x="-210" y="-290" width="420" height="70" rx="14" fill="url(#jzGold)" ${stk(6)}/><circle cx="0" cy="-640" r="34" fill="url(#jzGold)" ${stk(5)}/>`);
}
const chao = (y, cor) => `<rect x="-300" y="${y}" width="1700" height="900" fill="${cor}"/><line x1="-300" y1="${y}" x2="1400" y2="${y}" ${stk(7)}/>`;
// coroa solta (cai da cabeça dos "reis" quando o texto diz que eram magos)
const coroaSolta = (x, y, s, rot, op) => OP(op, G(x, y, s, crownSvg(['#BB515E', '#2383E2'], 0), rot));
// bichos de lado, olhando para a direita (pés em y 0); come = a cabeça baixa até o cocho (0 a 1)
function bicho(x, base, s, tipo, t, o = {}) {
  const come = o.come || 0, mast = come * Math.sin(t * 7) * 4, fx = o.flip ? -1 : 1;
  const pata = (px, cor) => `<rect x="${px - 13}" y="-80" width="26" height="80" rx="10" fill="${cor}" ${stk(5)}/><rect x="${px - 15}" y="-14" width="30" height="16" rx="6" fill="#3A2A22" ${stk(4)}/>`;
  let g = '';
  if (tipo === 'ovelha') {
    g += [-60, -24, 24, 60].map((px) => pata(px, '#3A3330')).join('');
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; g += `<circle cx="${f1(Math.cos(a) * 70)}" cy="${f1(-110 + Math.sin(a) * 36)}" r="34" fill="#F3EFE8" ${stk(5)}/>`; }
    g += `<ellipse cx="0" cy="-110" rx="78" ry="44" fill="#F3EFE8"/>`;
    g += `<g transform="translate(80 ${f1(-140 + 70 * come)}) rotate(${f1(20 + 40 * come + mast)})"><ellipse cx="22" cy="0" rx="34" ry="26" fill="#3A3330" ${stk(5)}/><ellipse cx="0" cy="-16" rx="16" ry="9" fill="#3A3330" ${stk(4)} transform="rotate(-30)"/><circle cx="30" cy="-8" r="4" fill="#FFF"/></g>`;
  } else {
    const boi = tipo === 'boi', cor = boi ? '#8A5A3A' : '#8E8A86', dk = boi ? '#6B4430' : '#6E6A66';
    const L = boi ? 1.15 : 1;
    g += [-90 * L, -55 * L, 60 * L, 95 * L].map((px, i) => pata(px, i % 2 ? cor : dk)).join('');
    g += `<path d="M ${f1(-120 * L)} -170 Q ${f1(-140 * L)} -110 ${f1(-110 * L)} -70 L ${f1(115 * L)} -70 Q ${f1(140 * L)} -120 ${f1(120 * L)} -175 Q 0 ${boi ? -215 : -200} ${f1(-120 * L)} -170 Z" fill="${cor}" ${stk(6)}/>`;
    g += `<path d="M ${f1(-120 * L)} -150 q -40 20 -34 70" fill="none" ${stk(7)}/>`;
    if (boi) g += `<path d="M -30 -190 q 30 30 70 0" fill="none" stroke="#F3EFE8" stroke-width="16" stroke-linecap="round" opacity="0.7"/>`;
    if (!boi) g += `<path d="M 60 -186 L 130 -190" stroke="#3A3330" stroke-width="12" stroke-linecap="round"/>`;
    const hx = 118 * L, hy = -180 + 80 * come;
    g += `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(30 + 35 * come + mast)})">`;
    if (boi) g += `<path d="M -10 -40 q -30 -30 -16 -54 M 30 -40 q 20 -34 0 -58" fill="none" stroke="#F3EFE8" stroke-width="11" stroke-linecap="round"/><path d="M -10 -40 q -30 -30 -16 -54 M 30 -40 q 20 -34 0 -58" fill="none" ${stk(3)}/>`;
    else g += `<ellipse cx="-4" cy="-62" rx="12" ry="40" fill="${cor}" ${stk(5)} transform="rotate(-18)"/><ellipse cx="18" cy="-62" rx="12" ry="40" fill="${cor}" ${stk(5)} transform="rotate(8)"/>`;
    g += `<path d="M -26 -30 Q 10 -50 40 -20 L ${boi ? 66 : 74} 40 Q ${boi ? 50 : 56} 66 ${boi ? 22 : 30} 60 L -20 20 Z" fill="${cor}" ${stk(6)}/><ellipse cx="${boi ? 48 : 58}" cy="48" rx="${boi ? 24 : 20}" ry="18" fill="${boi ? '#D9A68A' : '#B9B4AE'}" ${stk(4)}/><circle cx="16" cy="-6" r="5" fill="${C.d1}"/></g>`;
  }
  return G(x, base, s, `<g transform="scale(${fx} 1)">${g}</g>`);
}
// estábulo de presépio: telhado de palha e duas traves (largura ~780, pés em y 0)
const estabulo = (cinza = 0) => `<path d="M -390 -510 L 0 -690 L 390 -510 L 360 -480 L 0 -640 L -360 -480 Z" fill="${cinza ? '#8F8A84' : '#B48A4E'}" ${stk(7)}/>` +
  [-310, 310].map((x) => `<line x1="${x}" y1="-500" x2="${x}" y2="0" ${stk(26)}/><line x1="${x}" y1="-500" x2="${x}" y2="0" stroke="${cinza ? '#6E6A66' : '#6B4A33'}" stroke-width="16"/>`).join('');
function arvore(x, base, s, t) {
  let g = `<rect x="-20" y="-60" width="40" height="70" fill="#6B4A33" ${stk(5)}/>`;
  [[-200, -60], [-160, -230], [-115, -390]].forEach(([w, y]) => { g += `<path d="M ${w} ${y} L 0 ${y - 260} L ${-w} ${y} Z" fill="#2E6B4E" ${stk(6)}/>`; });
  const cores = ['#FFD27A', '#F07A6E', '#6FB1FC', '#FFF1B0'];
  for (let i = 0; i < 18; i++) { const r = rng(i * 11 + 2), yy = -80 - r() * 520, ww = (yy + 650) * 0.32, xx = (r() * 2 - 1) * ww * 0.8, on = 0.55 + 0.45 * Math.sin(t * 4 + i * 1.7); g += `<circle cx="${f1(xx)}" cy="${f1(yy)}" r="11" fill="${cores[i % 4]}" opacity="${r3(on)}" ${stk(3)}/>`; }
  return G(x, base, s, g);
}
// telefone e tela do plano (do stories-2027-constancia)
const UI_INK = '#37352F', UI_MUT = '#9B9A97', UI_SURF = '#F1F1EF', AZUL = C.b500;
const txt = (x, y, s, size, cor, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || 'Geist'}" font-weight="${o.w || 700}" font-size="${size}" fill="${cor}" text-anchor="${o.anchor || 'start'}">${s}</text>`;
function celularGrande(cx, cy, sc, tela, o = {}) {
  const id = 'mcTela' + (UID++);
  let g = `<rect x="14" y="26" width="560" height="1120" rx="70" fill="#000" opacity="0.18"/><rect x="0" y="0" width="560" height="1120" rx="70" fill="#1E1E24" ${stk(8)}/><rect x="20" y="20" width="520" height="1080" rx="52" fill="#FFFFFF"/>`;
  g += `<clipPath id="${id}"><rect x="20" y="20" width="520" height="1080" rx="52"/></clipPath><g clip-path="url(#${id})"><g transform="translate(20 20)">${tela}</g></g>`;
  g += `<rect x="210" y="34" width="140" height="34" rx="17" fill="#1E1E24"/><path d="M 60 40 Q 200 24 500 40" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.12"/>`;
  return `<g transform="translate(${f1(cx - 280 * sc)} ${f1(cy - 560 * sc)}) rotate(${f1(o.rot || 0)} ${f1(280 * sc)} ${f1(560 * sc)}) scale(${r3(sc)})">${g}</g>`;
}
const barraApp = (titulo) => `<rect x="0" y="0" width="520" height="150" fill="#FFFFFF"/><g transform="translate(34 86) scale(0.16)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + txt(104, 126, titulo, 42, UI_INK, { w: 800 }) + `<line x1="0" y1="150" x2="520" y2="150" stroke="#EDECE9" stroke-width="3"/>`;
const avatar = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r3(r / 100)})"><circle r="100" fill="#DCEBFA"/><circle cy="10" r="74" fill="${MAE.skin}"/><path d="M -80 30 C -90 -60 -40 -84 0 -84 C 40 -84 90 -60 80 30 C 70 -20 40 -46 0 -46 C -40 -46 -70 -20 -80 30 Z" fill="${MAE.hair}"/><circle cx="-26" cy="12" r="8" fill="${C.d1}"/><circle cx="26" cy="12" r="8" fill="${C.d1}"/><path d="M -22 42 Q 0 60 22 42" fill="none" stroke="${C.d1}" stroke-width="7" stroke-linecap="round"/></g>`;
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
const bibliaMao = (aberta = 0, folha = 0) => (x, y) => {
  if (!aberta) return `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-62" y="-86" width="124" height="172" rx="10" fill="#5A2A2A" ${stk(5)}/><path d="M 0 -50 L 0 40 M -30 -18 L 30 -18" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/></g>`;
  let g = `<g transform="translate(${f1(x - 10)} ${f1(y - 50)})"><path d="M -150 -70 Q -76 -90 0 -66 Q 76 -90 150 -70 L 150 60 Q 76 40 0 64 Q -76 40 -150 60 Z" fill="#5A2A2A" ${stk(5)}/>`;
  g += `<path d="M -140 -64 Q -70 -82 0 -60 L 0 56 Q -70 34 -140 52 Z" fill="#FBF7EE" ${stk(4)}/><path d="M 140 -64 Q 70 -82 0 -60 L 0 56 Q 70 34 140 52 Z" fill="#FBF7EE" ${stk(4)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-120" y1="${-40 + i * 18}" x2="-20" y2="${-34 + i * 18}" stroke="#C9C2B6" stroke-width="4"/><line x1="20" y1="${-34 + i * 18}" x2="120" y2="${-40 + i * 18}" stroke="#C9C2B6" stroke-width="4"/>`;
  if (folha > 0 && folha < 1) { const k = Math.cos(folha * Math.PI); g += `<path d="M 0 -60 Q ${f1(70 * k)} ${f1(-80 + 10 * Math.abs(k) - 30 * (1 - Math.abs(k)))} ${f1(140 * k)} ${f1(-64 - 26 * (1 - Math.abs(k)))} L ${f1(140 * k)} ${f1(52 - 26 * (1 - Math.abs(k)))} Q ${f1(70 * k)} 34 0 56 Z" fill="#FFFFFF" ${stk(4)}/>`; }
  return g + '</g>';
};

// ====================================================================== estilo novo: câmera em pé, noite, personagens e cenários
const wtp = (i, w) => wt(i, w);                 // instante da palavra (o wt do pecas.js do davi-golias)
const W_ = (i, w) => wt(i, w) - 0.12;           // corte dentro da frase: um pouco antes da palavra
const MG_DEFS = `<defs>
  <linearGradient id="mgCeuN" gradientUnits="userSpaceOnUse" x1="0" y1="-420" x2="0" y2="760"><stop offset="0" stop-color="#0B1030"/><stop offset="0.5" stop-color="#1B2456"/><stop offset="0.82" stop-color="#3C3C78"/><stop offset="1" stop-color="#7A5A86"/></linearGradient>
  <linearGradient id="mgCeuAurora" gradientUnits="userSpaceOnUse" x1="0" y1="-420" x2="0" y2="760"><stop offset="0" stop-color="#3A4C8A"/><stop offset="0.5" stop-color="#C58A8E"/><stop offset="0.85" stop-color="#F6BE7C"/><stop offset="1" stop-color="#FFE4AE"/></linearGradient>
  <filter id="mgNoite" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.40 0.06 0.04 0 0.015  0.05 0.44 0.07 0 0.03  0.08 0.14 0.66 0 0.07  0 0 0 1 0"/></filter>
  <filter id="mgNoiteB" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.40 0.06 0.04 0 0.015  0.05 0.44 0.07 0 0.03  0.08 0.14 0.66 0 0.07  0 0 0 1 0"/><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="mgNoiteA" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.72 0.04 0.02 0 0.01  0.03 0.72 0.05 0 0.015  0.05 0.08 0.86 0 0.04  0 0 0 1 0"/></filter>
  <filter id="mgCinza" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0.06"/></filter>
  <radialGradient id="mgQuente" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD58A" stop-opacity="0.95"/><stop offset="0.45" stop-color="#FFB45A" stop-opacity="0.4"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient>
  <radialGradient id="mgVerm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FF5A3C" stop-opacity="0.7"/><stop offset="1" stop-color="#C0302A" stop-opacity="0"/></radialGradient>
  <linearGradient id="mgParede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9AE86"/><stop offset="1" stop-color="#E4CFA8"/></linearGradient>
  <linearGradient id="mgPisoCasa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B99468"/><stop offset="1" stop-color="#8E6C48"/></linearGradient>
  <linearGradient id="mgPeLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.5" stop-color="#000" stop-opacity="0.34"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient>
  <linearGradient id="mgAlto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
</defs>`;

// ---------------------------------------------------------------------- câmera em pé
// O mundo é o mesmo do cine.js (chão dos atores em y ~930, horizonte em ~700). O quadro é 1080×1920 e o ponto que a
// câmera olha cai em (540, 900): acima do meio, porque a legenda ocupa a faixa de baixo (y 1290 a 1450).
const SXV = 540, SYV = 900;
function filmarV(camadas, cx, cy, z, treme = [0, 0]) {
  let s = '';
  cx += (Math.sin(AGORA * 0.83) * 3.2 + Math.sin(AGORA * 2.1) * 1.1) / z; cy += (Math.cos(AGORA * 0.67) * 2.4 + Math.sin(AGORA * 1.7) * 0.9) / z; z *= 1 + Math.sin(AGORA * 0.5) * 0.004;
  for (const L of camadas) {
    if (!L || !L.svg) continue;
    const zk = 1 + (z - 1) * Math.min(1.25, L.k), px = 960 + (cx - 960) * L.k, py = 540 + (cy - 540) * L.k;
    s += `<g transform="translate(${f1(SXV + treme[0] * L.k)} ${f1(SYV + treme[1] * L.k)}) scale(${r3(zk)}) translate(${f1(-px)} ${f1(-py)})"${L.filtro ? ` filter="url(#${L.filtro})"` : ''}>${L.svg}</g>`;
  }
  return s;
}
// enquadra: o ponto x no meio, o y de cima em 400 da tela e o de baixo em 1230 (acima da legenda)
const enq = (x, yTopo, yBase, topo = 400) => { const z = (1230 - topo) / (yBase - yTopo); return [x, yTopo + (SYV - topo) / z, z]; };
// corpo inteiro de um ator de escala s com os pés em y 930; rosto: fecha na cabeça do ator (id)
const corpoV = (x, s = 1, folga = 40) => enq(x, 930 - 470 * s - folga, 930 + 20);
const rostoV = (id, z = 2.6, dx = 0, dy = 40) => [ULT[id].cab[0] + dx, ULT[id].cab[1] + dy, z];
// acabamento: cor funda, tom, vinheta e a sombra debaixo da legenda. o: tom, tomOp, vig, verm (0..1: luz vermelha), claro (cartão)
const acabarV = (svg, o = {}) => ({ svg: BONECO_DEFS + CINE_DEFS + MG_DEFS + `<g filter="url(#dcFunda)">${svg}</g>` +
  `<rect x="0" y="0" width="${W}" height="${H}" fill="${o.tom || '#F2B66A'}" opacity="${o.tomOp ?? 0.1}" style="mix-blend-mode:soft-light"/>` +
  (o.verm ? `<rect x="0" y="0" width="${W}" height="${H}" fill="#C0302A" opacity="${r3(o.verm * (0.16 + 0.04 * Math.sin(AGORA * 9)))}" style="mix-blend-mode:multiply"/>` : '') +
  `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="url(#dcVig)" opacity="${o.vig ?? 0.9}"/><rect x="0" y="0" width="${W}" height="520" fill="url(#mgAlto)" opacity="${o.alto ?? 0.5}"/><rect x="0" y="1130" width="${W}" height="${H - 1130}" fill="url(#mgPeLeg)"/>`, html: '' });
const NOITE = { tom: '#5A78D8', tomOp: 0.16, vig: 1.1 }, QUENTE = { tom: '#FFB45A', tomOp: 0.2, vig: 1.0 }, PALACIO = { tom: '#D8503A', tomOp: 0.16, vig: 1.25 }, DIA = { tom: '#F2B66A', tomOp: 0.12, vig: 0.9 };
// luz quente (lamparina, porta, fogo), para somar por cima da cena de noite
const luzQ = (x, y, r, op = 0.8, id = 'mgQuente') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}" style="mix-blend-mode:screen"/>` : '');

// plano em pé: PlV(a, b, { set(t,p,u) → camadas, meio (atrás dos atores), at (atores), luz (por cima dos atores), frente (primeiro plano),
//   cam: [[cx,cy,z],[cx,cy,z]] | (t,p,u) → [cx,cy,z,treme], noite: true escurece os atores, fim: opções do acabarV, por: svg por cima }, ref)
function PlV(a, b, o, ref) {
  P(a, b, (t) => {
    const p = prog(t, a, b), u = t - a, L = o.set(t, p, u).slice();
    if (o.meio) L.push(camada(o.meioK || 0.9, o.meio(t, p, u), o.meioF !== undefined ? o.meioF : o.noite ? 'mgNoiteA' : null));
    L.push(camada(1, o.at ? o.at(t, p, u) : '', o.atF ? o.atF(t, p, u) : o.noite ? 'mgNoiteA' : null));
    if (o.luz) L.push(camada(1, o.luz(t, p, u)));
    if (o.frente) L.push(camada(o.frenteK || 1.4, o.frente(t, p, u), o.frenteF !== undefined ? o.frenteF : 'dcBlur5'));
    const c = typeof o.cam === 'function' ? o.cam(t, p, u) : mixPose(o.cam[0], o.cam[1], (o.ez || E.inOut)(p));
    const fo = typeof o.fim === 'function' ? o.fim(t, p, u) : o.fim || (o.noite ? NOITE : DIA);
    return acabarV(filmarV(L, c[0], c[1], c[2], c[3] || [0, 0]) + (o.por ? o.por(t, p, u) : ''), fo);
  }, ref || null);
}

// ---------------------------------------------------------------------- poses
const SENTA = { quadril: [-14, 96], tronco: -3, peN: [64, 0, 0], peT: [92, 0, 0], brN: { ang: [26, 78] }, brT: { ang: [30, 82] } };
const AJOELHA = { quadril: [-30, 96], tronco: 12, cab: 0, peN: [-120, 0, 60], peT: [40, 0, 0], brN: { ang: [20, 60] }, brT: { ang: [26, 66] } };
const PROSTRA = { quadril: [-50, 118], tronco: 66, cab: -22, peN: [-160, 0, 70], peT: [-130, 0, 70], brN: { to: [170, -34] }, brT: { to: [196, -34] } };
// anda sem escorregar: x de partida, escala, tempo desde o começo e passos por segundo
const andar = (x0, s, u, vel = 0.8, dir = 1) => { const ph = u * vel; return { ph, x: x0 + dir * ph * porCiclo(62, s, 0.58), pose: passo(ph) }; };

// ---------------------------------------------------------------------- personagens (ator do cine.js)
const peleF = (h) => mix(h, '#DDBFA4', 0.42);
const comPele = (c) => ({ ...c, skin: peleF(c.skin) });
const joia = (cor = '#E4B750') => `<circle cx="14" cy="-50" r="10" fill="${cor}" ${stk(4)}/><circle cx="14" cy="-50" r="4" fill="#FFF6DC"/>`;
const CAPA_MAGO = ['#7A3A2E', '#3D2A5E', '#1F4A42'];
// os magos (Mateus 2:1): de turbante, túnica comprida e capa de viagem; i = 0, 1, 2
function magoC(i, o = {}) {
  return ator({ id: 'mg' + i, tipo: 'longa', alt: [1.04, 1.0, 0.96][i], larg: [1.06, 1, 1][i], ...o, c: { ...comPele(MAGO[i]), rubor: false, beardLen: [12, 20, 0][i], ...(o.c || {}) },
    extra: { costas: o.semCapa ? null : capaC(CAPA_MAGO[i], o.vento || 0), cabeca: o.coroa ? `<g transform="translate(0 ${f1(o.coroaDy || 0)}) rotate(${f1(o.coroaRot || 0)})" opacity="${r3(o.coroaOp ?? 1)}">${coroaC()}</g>` : joia(), ...(o.extra || {}) } });
}
// o presente na mão da frente: baú de ouro, pote de incenso, pote de mirra
const presente = (i, abre = 0) => (x, y) => (i === 0 ? bau(x, y + 34, 0.6, abre) : pote(x, y + 36, 0.6, i === 1 ? '#CDBBA6' : '#8A5A6E'));
const LEVA = { brN: { ang: [34, 96] } };        // braço da frente dobrado, segurando o presente diante do corpo
const mariaC = (o = {}) => ator({ id: 'ma', tipo: 'longa', alt: 0.92, larg: 0.92, ...o, c: { ...comPele(MARIA), rubor: true, ...(o.c || {}) } });
const joseC = (o = {}) => ator({ id: 'jo', tipo: 'longa', alt: 1.02, ...o, c: { ...comPele(JOSE), rubor: false, beardLen: 10, ...(o.c || {}) } });
// o menino (Mateus 2:11: "o menino", já não é recém-nascido): pequeno, de túnica curta
const meninoC = (o = {}) => ator({ id: 'me', tipo: 'tunica', alt: 0.46, larg: 0.74, cab: 1.02, braco: 0.9, ...o, c: { ...comPele(MENINO), rubor: true, ...(o.c || {}) } });
function herodesC(o = {}) {
  return ator({ id: 'he', tipo: 'longa', alt: 1.04, larg: 1.14, ...o, c: { ...comPele(HERODES), rubor: false, beardLen: 14, sash: '#E4B750', browW: 9, ...(o.c || {}) },
    extra: { costas: capaC('#4A1E3A', 0), cabeca: `<g transform="rotate(${f1(o.coroaRot || 0)})">${coroaC()}</g>`, ...(o.extra || {}) } });
}
const pastorM = (i, o = {}) => ator({ id: 'pt' + i, tipo: 'longa', alt: [1.0, 0.94][i % 2], ...o, c: { ...comPele(PASTOR(i)), rubor: false, beardLen: 10, ...(o.c || {}) } });
const sacerdoteC = (i, o = {}) => ator({ id: 'sc' + i, tipo: 'longa', alt: 1.0, ...o, c: { ...comPele(SACERDOTE(i)), rubor: false, ...(o.c || {}) } });
const escribaC = (i, o = {}) => ator({ id: 'eb' + i, tipo: 'longa', alt: [1.0, 0.95, 1.03][i % 3], ...o, c: { ...comPele(ESCRIBA(i)), rubor: false, beardLen: 12, ...(o.c || {}) } });
const elmoH = () => `<path d="M -66 -18 C -74 -104 72 -108 64 -22 Q 0 -46 -66 -18 Z" fill="url(#dcBronze)" ${stk(6)}/><path d="M -64 -28 Q 0 -54 62 -32" fill="none" stroke="#7E5420" stroke-width="7" stroke-linecap="round"/><path d="M -30 -92 Q 0 -150 40 -96 Z" fill="#B23A3A" ${stk(5)}/>`;
const soldadoH = (i, o = {}) => ator({ id: 'sh' + i, tipo: 'guerreiro', alt: 1.04, larg: 1.06, pernaCor: peleF(SOLDADO(i).skin), ...o, c: { ...comPele(SOLDADO(i)), rubor: false, beardLen: 6, ...(o.c || {}) }, extra: { costas: capaC('#8C2F2F', 0), cabeca: elmoH(), ...(o.extra || {}) } });
const povoC = (i, o = {}) => ator({ id: 'pv' + i, tipo: 'longa', alt: [0.98, 0.92, 1.02, 0.95][i % 4], ...o, c: { ...comPele(IRMAO(i)), hairType: i % 2 ? 'cloth' : 'short', cloth: ['#C9BBAE', '#8A7356'][i % 2], band: '#5E4A36', rubor: false, ...(o.c || {}) } });
// hoje: a mãe (cabelo comprido, blusa vermelha e calça) e o filho
const cabeloLongo = (cor) => ({ CH }) => `<path d="M ${f1(CH[0] - 58)} ${f1(CH[1] - 80)} C ${f1(CH[0] - 84)} ${f1(CH[1] - 10)} ${f1(CH[0] - 70)} ${f1(CH[1] + 50)} ${f1(CH[0] - 44)} ${f1(CH[1] + 84)} L ${f1(CH[0] + 26)} ${f1(CH[1] + 70)} L ${f1(CH[0] + 30)} ${f1(CH[1] - 70)} Z" fill="${cor}" ${stk(6)}/>`;
const maeC = (o = {}) => ator({ id: 'mae', tipo: 'tunica', alt: 0.96, larg: 0.92, pernaCor: '#2E3A52', ...o, c: { skin: peleF(MAE.skin), hair: MAE.hair, hairType: 'short', robe: '#B5484E', sash: '#B5484E', trim: '#8E343A', shoe: '#3A2A22', rubor: true, ...(o.c || {}) }, extra: { costas: cabeloLongo(MAE.hair), ...(o.extra || {}) } });
const filhoC = (o = {}) => ator({ id: 'fi', tipo: 'tunica', alt: 0.62, larg: 0.8, cab: 1.02, pernaCor: '#3A4660', ...o, c: { skin: peleF(FILHO.skin), hair: FILHO.hair, hairType: 'short', robe: '#2E6B9E', sash: '#2E6B9E', trim: '#F3D36B', shoe: '#2A2A2A', rubor: true, ...(o.c || {}) } });
const cajadoM = cajadoC({ emb: 210, cima: 230 });
const lancaM = lancaC({ ang: 3, emb: 250, cima: 330 });

// ---------------------------------------------------------------------- cenários em camadas
const estrelasN = () => memo('mgEstrelas', () => { const r = rng(17); let s = ''; for (let i = 0; i < 170; i++) { const x = 250 + r() * 1420, y = -420 + r() * 1080, k = r(); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.4 + k * k * 3.2)}" fill="#FFF6DC" opacity="${f1(0.35 + r() * 0.6)}"/>`; } return s; });
// céu de noite. o.estrela: [x, y, escala, brilho] (no céu: o meio do quadro é x 960, y 540); o.lua: [x, y]; o.ceu: id do gradiente
function ceuNoiteC(t, o = {}) {
  const L = [camada(0, `<rect x="-4000" y="-4000" width="10000" height="9000" fill="url(#${o.ceu || 'mgCeuN'})"/>`), camada(0.02, `<g opacity="${r3((o.estrelasOp ?? 1) * (0.86 + 0.14 * Math.sin(t * 2.3)))}">${estrelasN()}</g>` + (o.lua ? `<circle cx="${o.lua[0]}" cy="${o.lua[1]}" r="230" fill="url(#jzGlowW)" opacity="0.4"/><circle cx="${o.lua[0]}" cy="${o.lua[1]}" r="56" fill="#F3EFE8" ${stk(4)}/>` : ''))];
  if (o.estrela) L.push(camada(o.estrelaK ?? 0.05, estrela(o.estrela[0], o.estrela[1], o.estrela[2] || 0.6, t, { glow: o.estrela[3] ?? 0.8 })));
  return L;
}
const deNoite = (L, n = 2) => L.slice(n).map((l) => camada(l.k, l.svg, l.filtro ? 'mgNoiteB' : 'mgNoite'));
// campo de Belém de noite (Lucas 2:8) e de dia
const campoNoiteC = (t, o = {}) => [...ceuNoiteC(t, o), ...deNoite(belemC(t, { foco: o.foco }))];
// deserto: dunas e serras; o.ceu: 'dcCeuTarde' | 'dcCeu' | 'mgCeuAurora'; de noite com desertoNoiteC
function desertoC(t, o = {}) {
  const L = o.ceu === 'mgCeuAurora' ? [camada(0, `<rect x="-4000" y="-4000" width="10000" height="9000" fill="url(#mgCeuAurora)"/>`), camada(0.04, `<circle cx="${(o.sol || [700, 640])[0]}" cy="${(o.sol || [700, 640])[1]}" r="520" fill="url(#dcSol)"/><circle cx="${(o.sol || [700, 640])[0]}" cy="${(o.sol || [700, 640])[1]}" r="60" fill="#FFF3CC"/>`)]
    : ceuC({ ceu: o.ceu || 'dcCeuTarde', sol: o.sol || [1220, 400], nuvem: '#FBE3C2', nuvem2: '#FFF0D8' });
  L.push(camada(0.1, memo('dserra', () => serras(41, 560, 120, '#B99AA6') + serras(42, 610, 80, '#CFA892'))));
  L.push(camada(0.35, memo('dduna1', () => `<path d="M -3000 670 C -2000 580 -1200 660 -400 610 C 300 570 900 660 1700 610 C 2500 560 3300 650 5000 610 L 5000 1500 L -3000 1500 Z" fill="#E2BD8A" ${stk(4)}/><rect x="-3000" y="600" width="8000" height="140" fill="url(#dcNevoa)" opacity="0.45"/>`)));
  L.push(camada(0.65, memo('dduna2', () => `<path d="M -3000 720 C -1900 650 -900 730 0 680 C 800 640 1500 720 2300 670 C 3100 630 4000 700 5000 680 L 5000 1500 L -3000 1500 Z" fill="#D6AC74" ${stk(4)}/>`)));
  L.push(camada(1, memo('dchao', () => terreno(91, 715, { pedras: 12, tufos: 8 }))));
  return L;
}
const desertoNoiteC = (t, o = {}) => [...ceuNoiteC(t, o), ...deNoite(desertoC(t, {}))];
// a casa de Belém por fora, de noite (Mateus 2:11). o.casa: [x, escala]; o.luz: 0..1 (janelas acesas); o.dentro: svg visto pela porta
function casaForaC(t, o = {}) {
  const [cx, ck] = o.casa || [960, 1.5];
  return [...ceuNoiteC(t, o), ...deNoite(belemC(t, {})).slice(0, 2), camada(1, memo('pastoN', () => pasto(51, 700)), 'mgNoite'), camada(1, casaFora(cx, 912, ck, o.luz ?? 1, { dentro: o.dentro }) + (o.porta ? `<g transform="translate(${cx} 912) scale(${ck})"><path d="M -60 0 L -60 -150 C -60 -200 60 -200 60 -150 L 60 0 Z" fill="#6B4A33" ${stk(6)} opacity="${r3(o.porta)}"/></g>` : ''), 'mgNoiteA')];
}
// dentro da casa: parede de reboco, janela com a estrela, piso e tapete. o.janX: x da janela; o.semTapete
function casaIntC(t, o = {}) {
  const jx = o.janX ?? 1210, id = 'mgJan' + (UID++);
  const parede = memo('mgParede', () => { const r = rng(9); let s = `<rect x="-3000" y="-2600" width="8000" height="3490" fill="url(#mgParede)"/>`; for (let i = 0; i < 46; i++) s += `<path d="M ${f1(200 + r() * 1500)} ${f1(-100 + r() * 900)} q 14 -6 28 0" fill="none" stroke="#B89A74" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`; return s + `<rect x="-3000" y="820" width="8000" height="70" fill="#B39468"/>`; });
  const jan = `<rect x="${jx}" y="330" width="210" height="250" rx="16" fill="#141A3A" ${stk(8)}/><clipPath id="${id}"><rect x="${jx}" y="330" width="210" height="250" rx="16"/></clipPath><g clip-path="url(#${id})">${estrela(jx + 105, 430, 0.4, t, { glow: 0.55 })}</g><rect x="${jx - 14}" y="574" width="238" height="26" rx="8" fill="#8A6A4D" ${stk(6)}/>`;
  const piso = memo('mgPiso' + (o.semTapete ? 0 : 1), () => `<rect x="-3000" y="886" width="8000" height="1700" fill="url(#mgPisoCasa)"/><path d="M -3000 886 L 5000 886" ${stk(6)}/>` + (o.semTapete ? '' : `<path d="M 520 900 L 1400 900 L 1560 1140 L 360 1140 Z" fill="#8E3A3A" ${stk(6)}/><path d="M 570 920 L 1350 920 L 1470 1110 L 450 1110 Z" fill="none" stroke="#E4B750" stroke-width="7"/>`));
  return [camada(0.94, parede + (o.semJanela ? '' : jan)), camada(1, piso)];
}
// o palácio de Herodes: parede vinho, colunas, tochas, piso escuro e tapete. o.trono: x; o.jan: x da janela em arco (com a estrela)
function palacioC(t, o = {}) {
  const parede = memo('mgPal', () => { let s = `<rect x="-3000" y="-2600" width="8000" height="3490" fill="#431F28"/>`; for (let r = 0; r < 9; r++) for (let c = 0; c < 16; c++) { const x = c * 150 - (r % 2) * 75 - 200, y = 60 + r * 96; s += `<path d="M ${x} ${y - 20} l 20 20 l -20 20 l -20 -20 Z" fill="#54262F" opacity="0.85"/>`; } return s + `<rect x="-3000" y="-2600" width="8000" height="2560" fill="#2A121A"/><rect x="-3000" y="-44" width="8000" height="26" fill="url(#jzGold)" ${stk(4.5)}/>`; });
  const col = (x) => `<rect x="${x - 60}" y="-18" width="120" height="906" fill="#7A4242" ${stk(7)}/><rect x="${x + 14}" y="-15" width="43" height="900" fill="#000" opacity="0.22"/><rect x="${x - 76}" y="840" width="152" height="48" rx="8" fill="#5A2E30" ${stk(6)}/>`;
  let s = parede + (o.cols || [330, 1590]).map(col).join('');
  if (o.jan != null) { const jx = o.jan, id = 'mgJanP' + (UID++), d = `M ${jx - 120} 700 L ${jx - 120} 380 A 120 120 0 0 1 ${jx + 120} 380 L ${jx + 120} 700 Z`; s += `<path d="${d}" fill="#141A3A" ${stk(8)}/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${estrela(jx, 440, 0.48, t, { glow: o.janGlow ?? 0.7 })}</g>`; }
  (o.tochas || [560, 1360]).forEach((x, i) => { s += tocha(x, 420, t, i); });
  if (o.trono != null) s += trono(o.trono, 900, 0.74);
  const piso = memo('mgPisoPal', () => { let p = `<rect x="-3000" y="886" width="8000" height="1700" fill="url(#jzPiso)"/><path d="M -3000 886 L 5000 886" ${stk(6)}/>`; for (let i = -8; i <= 20; i++) p += `<line x1="${960 + (i - 6) * 150}" y1="886" x2="${960 + (i - 6) * 520}" y2="1700" stroke="#1A0D12" stroke-width="4" opacity="0.55"/>`; return p + `<path d="M 780 892 L 1140 892 L 1420 1700 L 500 1700 Z" fill="#7A2E3A" ${stk(6)}/>`; });
  return [camada(0.94, s), camada(1, piso)];
}
// o portão de Jerusalém, de noite (Mateus 2:1)
const chaoNoite = (seed = 95) => camada(1, memo('mgChaoN' + seed, () => { const r = rng(seed); let g = `<rect x="-3000" y="886" width="8000" height="1700" fill="#34304E"/><path d="M -3000 886 L 5000 886" ${stk(5)}/>`; for (let i = 0; i < 30; i++) { const y = 900 + Math.pow(r(), 1.4) * 420, k = (y - 890) / 420, x = 200 + r() * 1600, w = 8 + k * 22; g += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(w * 0.5)}" fill="#48446A" stroke="${OL}" stroke-width="${f1(1.5 + k * 2)}"/>`; } return g; }));
const portaoC = (t, o = {}) => [...ceuNoiteC(t, o), camada(0.9, jerusalem(o.x ?? 960, 900, o.s ?? 1.5, t)), chaoNoite(95)];
// uma rua de Jerusalém, de noite: casas com janelas acesas
const ruaC = (t, o = {}) => [...ceuNoiteC(t, o), camada(0.6, [[300, 0.9], [760, 1.05], [1240, 0.95], [1700, 1.1]].map(([x, k]) => casaFora(x, 880, k, 1)).join(''), 'mgNoiteA'), camada(0.9, casaFora(520, 905, 1.45, 1) + casaFora(1500, 905, 1.55, 1)), chaoNoite(97)];
// a sala de hoje: parede, janela de noite, luzinhas, árvore e piso de madeira. o.noite: luz apagada
function salaC(t, o = {}) {
  const noite = o.noite || 0, id = 'mgJanS' + (UID++), jx = o.janX ?? 1130;
  let s = `<rect x="-3000" y="-2600" width="8000" height="3490" fill="${noite ? '#3E3852' : '#E9DCC6'}"/>`;
  s += `<rect x="${jx}" y="200" width="340" height="430" rx="14" fill="#141A3A" ${stk(8)}/><clipPath id="${id}"><rect x="${jx}" y="200" width="340" height="430" rx="14"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${jx - 700} 300) scale(0.9)">${estrelasN()}</g>${o.estrela != null ? estrela(jx + 210, 330, 0.5, t, { glow: o.estrela }) : ''}</g><line x1="${jx + 170}" y1="200" x2="${jx + 170}" y2="630" ${stk(7)}/><line x1="${jx}" y1="415" x2="${jx + 340}" y2="415" ${stk(7)}/><rect x="${jx - 20}" y="626" width="380" height="28" rx="8" fill="#8A7260" ${stk(6)}/>`;
  s += `<path d="M 300 60 Q 640 190 960 90 Q 1280 190 1620 60" fill="none" stroke="#3A3330" stroke-width="5"/>` + [...Array(14)].map((_, i) => { const x = 330 + i * 98, k = (i % 7) / 6.5, y = 74 + 62 * Math.sin(k * Math.PI); return `<circle cx="${x}" cy="${f1(y + (i % 2) * 8)}" r="13" fill="${['#FFD27A', '#F07A6E', '#6FB1FC'][i % 3]}" opacity="${r3(0.6 + 0.4 * Math.sin(t * 5 + i))}" ${stk(3)}/>`; }).join('');
  if (o.arvore !== false) s += arvore(o.arvore ?? 560, 900, 0.86, t);
  return [camada(0.94, s), camada(1, `<rect x="-3000" y="886" width="8000" height="1700" fill="${noite ? '#5A4636' : '#B9946E'}"/><path d="M -3000 886 L 5000 886" ${stk(6)}/>` + memo('mgTacos', () => { let p = ''; for (let i = 0; i < 9; i++) p += `<line x1="-3000" y1="${930 + i * i * 9 + i * 30}" x2="5000" y2="${930 + i * i * 9 + i * 30}" stroke="#000" stroke-width="3" opacity="0.12"/>`; return p; }))];
}

// ---------------------------------------------------------------------- conjuntos que se repetem
// o presépio de sempre (a tradição, não o texto): estábulo, José, Maria, manjedoura, boi, burrinho e três reis de coroa.
// Tudo em volta de (0, 0) = o chão no meio; use dentro de G(x, y, s, ...). o.cinza: o estábulo sem cor; o.vazio: só o estábulo
function presepioC(t, o = {}) {
  let g = `<g${o.cinza ? ' filter="url(#mgCinza)"' : ''}>` + estabulo(0) + (o.vazio ? '' : bicho(-215, -40, 0.5, 'boi', t) + bicho(-20, -60, 0.46, 'burro', t, { flip: true }));
  for (let i = 0; i < 30; i++) { const r = rng(i * 5 + 1), x = -380 + r() * 760, y = -4 + r() * 30; g += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + 16)}" y2="${f1(y - 10)}" stroke="#C9A45A" stroke-width="4" stroke-linecap="round"/>`; }
  g += '</g>';
  if (o.vazio) return g;
  g += joseC({ id: 'pj', x: -262, y: 6, s: 0.62, rosto: { giro: 0.6, olhar: [0.6, 0.5], boca: 'sorri' } }) + mariaC({ id: 'pm', x: -150, y: 14, s: 0.62, pose: { ...POSE.pe, tronco: 8, brN: { ang: [30, 70] } }, rosto: { giro: 0.6, olhar: [0.6, 0.7], boca: 'sorri' } });
  g += manjedoura(20, 14, 0.52);
  g += `<g opacity="${r3(o.reiOp ?? 1)}">`;
  [[160, 4], [262, 12], [362, 20]].forEach(([x, y], i) => { g += magoC(i, { id: 'pr' + i, x, y, s: 0.62, dir: -1, coroa: true, semCapa: true, c: { hairType: 'short' }, pose: { ...POSE.pe, ...LEVA }, propN: presente(i), rosto: { giro: 0.6, olhar: [0.6, 0.4], boca: 'sorri', ...(o.rostoRei || {}) }, ...(o.rei ? o.rei(i) : {}) }); });
  g += '</g>';
  return g;
}
// o aparador da sala com o presépio montado em cima (x, y = o tampo)
const aparador = (t, x, y, s, o = {}) => G(x, y, s, `<rect x="-470" y="0" width="940" height="40" rx="10" fill="#8A6440" ${stk(7)}/><rect x="-430" y="40" width="860" height="700" fill="#6B4A33" ${stk(7)}/><rect x="-420" y="-26" width="840" height="30" rx="8" fill="#5E7A4A" ${stk(5)}/>` + G(0, -24, 1, estrela(0, -770, 0.6, t, { glow: 0.5 }) + presepioC(t, o)));
// a Bíblia aberta em cima da mesa (mundo: a mesa em y 900)
const mesaBiblia = (t, folha = 0, o = {}) => `<rect x="-3000" y="900" width="8000" height="1700" fill="#8A6440"/><path d="M -3000 900 L 5000 900" ${stk(7)}/>` + [0, 1, 2, 3].map((i) => `<path d="M ${300 + i * 380} ${1010 + (i % 2) * 110} q 140 -22 300 0" fill="none" stroke="#6B4A33" stroke-width="6" stroke-linecap="round"/>`).join('') +
  `<g transform="translate(960 ${o.y || 760}) scale(${o.s || 3})">${bibliaMao(1, folha)(10, 50)}${o.linha ? `<line x1="30" y1="${-20 + 2 * 18}" x2="${f1(30 + 100 * o.linha)}" y2="${-26 + 2 * 18}" stroke="#2383E2" stroke-width="7" stroke-linecap="round"/>` : ''}</g>`;
// quem dorme: o ator deitado de costas numa esteira, com a cabeça para a esquerda (x, y = o meio da esteira)
const dorme = (fn, x, y, s, o = {}) => esteira(x, y, 470 * s) + fn({ x: x + 215 * s, y: y - 34 * s, s, rot: -90 + (o.senta || 0) * 70, pose: { ...POSE.pe, brN: { ang: [4, 8] }, brT: { ang: [2, 6] }, peN: [-14, 0, 0], peT: [14, 0, 0], ...(o.pose || {}) }, sombra: false, vivo: false, resp: false, rosto: { giro: 0.5, piscar: o.olhos ?? 1, ...(o.rosto || {}) } }) + (o.coberta === false ? '' : coberta(x + 60 * s, y - 20 * s, 300 * s, o.cor || '#7A5A6E'));
// gente pequena ao longe (silhuetas que andam), para a caravana e o horizonte
const longe = (x, y, h, cor, ph = 0) => `<g transform="translate(${f1(x)} ${f1(y - Math.abs(Math.sin(ph)) * h * 0.04)})"><path d="M ${-h * 0.2} 0 L ${-h * 0.16} ${f1(-h * 0.62)} Q 0 ${f1(-h * 0.78)} ${h * 0.16} ${f1(-h * 0.62)} L ${h * 0.2} 0 Z" fill="${cor}" stroke="#1A1420" stroke-width="2.5"/><circle cx="0" cy="${f1(-h * 0.84)}" r="${f1(h * 0.2)}" fill="${cor}" stroke="#1A1420" stroke-width="2.5"/></g>`;
// fogueira dos pastores
const fogueira = (x, y, t, k = 1) => { const fl = 1 + 0.12 * Math.sin(t * 13) + 0.06 * Math.sin(t * 29); return `<path d="M ${x - 60 * k} ${y} L ${x + 60 * k} ${y - 16 * k} M ${x - 60 * k} ${y - 16 * k} L ${x + 60 * k} ${y}" ${stk(20 * k)}/><path d="M ${x - 60 * k} ${y} L ${x + 60 * k} ${y - 16 * k} M ${x - 60 * k} ${y - 16 * k} L ${x + 60 * k} ${y}" stroke="#6B4A33" stroke-width="${10 * k}" stroke-linecap="round"/>` + flame(x, y - 14 * k, 40 * k * fl, 120 * k * fl, '#FFB24A') + flame(x, y - 16 * k, 20 * k * fl, 70 * k * fl, '#FFF1B0'); };

// os magos andando em fila: o da frente é o 0. o: s, dir, gap, vel, y, presente (leva o presente), vento, rosto
function magosAndam(u, x0, o = {}) {
  const s = o.s || 1, dir = o.dir || 1, gap = (o.gap || 170) * s; let g = '';
  [0, 1, 2].forEach((i) => { const a = andar(x0 - dir * i * gap, s, u + i * 0.37, o.vel || 0.8, dir);
    g += magoC(i, { x: a.x - dir * i * 0.37 * (o.vel || 0.8) * porCiclo(62, s, 0.58), y: (o.y || 930) + i * 7 * s, s, dir, vento: o.vento ?? 0.3, pose: o.presente ? { ...a.pose, ...LEVA } : a.pose, propN: o.presente ? presente(i) : null, rosto: { giro: 0.8, olhar: [0.7, -0.3], ...(o.rosto || {}) } }); });
  return g;
}
// a mesma Bíblia aberta, pequena, na mão de quem lê
const bibliaNaMao = (folha = 0) => (x, y) => G(x, y, 0.5, bibliaMao(1, folha)(10, 110));

// ---------------------------------------------------------------------- planos (cada planos*.js acrescenta os seus)
const SHOTS = [], SONS = [];
const P = (a, b, f, ref = null) => SHOTS.push({ a, b, f, ref });

// ====================================================================== planos1.js
// Planos 1: o presépio de sempre e o que Lucas conta (frases 0 a 12; Lucas 2:7-16; Mateus 2:11).
const T_PRIMEIRO = wtp(3, 'primeiro') - 0.06, T_PORQUE = W_(4, 'porque'), T_NEM = W_(6, 'nem'), T_CAMPOS = W_(8, 'que'), T_VIRAM = W_(10, 'viram');
const LAMP = (x = 960, y = 720, r = 560, op = 0.7) => (t) => luzQ(x, y, r * (1 + 0.03 * Math.sin(t * 9)), op);

// 0. "Estrebaria, manjedoura, três reis magos." (gancho) o presépio de sempre, de noite; em "três", a câmera empurra até os reis.
// O texto do gancho ocupa y 290 a 570 da tela nos primeiros segundos: o telhado fica abaixo disso.
{
  const tT = wtp(0, 'três');
  PlV(0, at(1), { set: (t) => campoNoiteC(t, { estrela: [960, 350, 0.5, 0.6] }), noite: true,
    meio: (t) => G(960, 935, 0.78, presepioC(t)), luz: LAMP(960, 800, 540, 0.65),
    cam: (t) => { const k = EZ.over(prog(t, tT - 0.1, tT + 0.25)); return [lerp(960, 1150, k), lerp(735, 800, k), lerp(lerp(1.22, 1.28, prog(t, 0, tT)), 1.75, k)]; } });
}
// 1. "A Bíblia não conta essa cena desse jeito." a Bíblia aberta na mesa; em "desse", uma página vira
PlV(at(1), at(2), { set: (t) => [camada(0.9, `<rect x="-3000" y="-3000" width="8000" height="5000" fill="#3A3448"/>` + luzQ(960, 700, 780, 0.5)), camada(1, mesaBiblia(t, prog(t, wtp(1, 'desse') - 0.1, wtp(1, 'desse') + 0.5)))],
  cam: [[960, 770, 1.0], [960, 770, 1.22]], fim: QUENTE });
// 2. "Os magos nem estavam lá." (gancho) os três reis do presépio, de perto; em "nem", eles somem numa nuvem de pó e fica o lugar vazio
{
  const tN = wtp(2, 'nem');
  PlV(at(2), T_PRIMEIRO, { set: (t) => campoNoiteC(t, { estrela: [960, 350, 0.5, 0.6] }), noite: true,
    meio: (t) => { const k = prog(t, tN - 0.05, tN + 0.22), po = pop(t, tN - 0.05, 0.9); let g = G(960, 935, 0.78, presepioC(t, { reiOp: 1 - k }));
      [1086, 1166, 1244].forEach((x, i) => { g += `<circle cx="${x}" cy="${f1(820 - po * 40)}" r="${f1(50 + po * 90)}" fill="url(#dcPo)" opacity="${r3(Math.sin(Math.PI * clamp(po)) * 0.95)}"/>`; }); return g; },
    luz: LAMP(960, 800, 540, 0.65),
    cam: (t) => { const k = E.inOut(prog(t, tN + 0.15, T_PRIMEIRO)); return [lerp(1165, 1100, k), lerp(800, 790, k), lerp(1.9, 1.6, k)]; } });
}
// 3. "Primeiro, a Bíblia não fala em estrebaria." a estrebaria vazia, de noite; em "estrebaria", ela perde a cor
PlV(T_PRIMEIRO, at(4), { set: (t) => campoNoiteC(t, {}), noite: true, meio: (t) => G(960, 935, 0.95, presepioC(t, { vazio: true, cinza: t > wtp(3, 'estrebaria') - 0.05 })),
  luz: (t) => luzQ(960, 760, 520, 0.6 * (1 - prog(t, wtp(3, 'estrebaria') - 0.05, wtp(3, 'estrebaria') + 0.2))),
  cam: (t, p) => [960, lerp(690, 640, E.inOut(p)), lerp(1.45, 1.12, E.inOut(p))] });
// 4a. "Lucas diz que Maria colocou o bebê numa manjedoura," um cômodo simples, à luz da lamparina: Maria deita o bebê; José ao lado
PlV(at(4), T_PORQUE, { set: (t) => casaIntC(t, { semTapete: true, semJanela: true }), fim: QUENTE,
  at: (t) => { const k = E.inOut(prog(t, wtp(4, 'colocou') - 0.5, wtp(4, 'manjedoura')));
    let s = joseC({ x: 1215, y: 930, dir: -1, pose: { ...POSE.pe, tronco: 4, cab: 6 }, rosto: { giro: 0.65, olhar: [0.6, 0.7], boca: 'sorri' } }) + manjedoura(1020, 935, 0.6, false);
    s += mariaC({ x: 850, y: 934, pose: { ...POSE.pe, tronco: lerp(3, 22, k), cab: lerp(4, 10, k), brN: { to: [lerp(70, 150, k), lerp(-236, -150, k)] }, brT: { to: [lerp(84, 170, k), lerp(-230, -146, k)] } }, rosto: { giro: 0.7, olhar: [0.5, 0.8], boca: 'sorri' } });
    const m = ULT.ma.maoN; return s + bebe(m[0] + 22, m[1] - 14, 0.62, lerp(-14, 0, k)); },
  luz: LAMP(1000, 700, 560, 0.75), cam: [[960, 730, 1.5], [1010, 760, 1.95]] }, 'Lucas 2:7');
// 4b. "porque não havia lugar pra eles na hospedaria." de noite, a hospedaria: o dono abre os braços e a porta fecha; José e Maria do lado de fora
PlV(T_PORQUE, at(5), { set: (t) => casaForaC(t, { casa: [1090, 1.9], porta: prog(t, wtp(4, 'lugar') + 0.25, wtp(4, 'lugar') + 0.55) }), noite: true,
  at: (t) => { const n = EZ.over(prog(t, wtp(4, 'não') - 0.15, wtp(4, 'não') + 0.2)), some = prog(t, wtp(4, 'lugar') + 0.2, wtp(4, 'lugar') + 0.4);
    return (some < 1 ? OP(1 - some, povoC(1, { x: 1090, y: 925, s: 0.95, dir: -1, pose: { ...POSE.pe, brN: { ang: [lerp(10, 46, n), lerp(20, 112, n)] }, brT: { ang: [lerp(10, 40, n), lerp(20, 104, n)] } }, rosto: { giro: 0.6, sobr: [-0.3, 0.5], boca: 'triste' } })) : '') +
      mariaC({ x: 640, y: 940, rosto: { giro: 0.75, olhar: [0.8, 0], boca: 'triste' } }) + joseC({ x: 790, y: 936, pose: { ...POSE.pe, tronco: lerp(4, 0, some), cab: lerp(0, 9, some), brN: { ang: [lerp(40, 8, some), lerp(100, 18, some)] } }, rosto: { giro: 0.75, olhar: [0.8, lerp(0, 0.6, some)], boca: 'triste', sobr: [-0.3, 0.4] } }); },
  luz: (t) => luzQ(1090, 780, 400, 0.6 * (1 - prog(t, wtp(4, 'lugar') + 0.25, wtp(4, 'lugar') + 0.55))),
  cam: [[940, 700, 1.5], [900, 690, 1.25]] });
// 5. "Manjedoura é o cocho onde os animais comem." o cocho de perto, sem o bebê: a ovelha e o burrinho comem
PlV(at(5), at(6), { set: (t) => campoNoiteC(t, {}), noite: true,
  meio: (t) => bicho(1230, 938, 0.78, 'burro', t, { flip: true, come: 1 }) + manjedoura(960, 938, 0.9, false) + bicho(690, 942, 0.8, 'ovelha', t, { come: 1 }), meioK: 1,
  luz: LAMP(960, 800, 520, 0.55), cam: [[960, 770, 1.15], [960, 790, 1.5]] });
// 6a. "Mas o texto não descreve o lugar," a Bíblia aberta: uma linha acende em azul
PlV(at(6), T_NEM, { set: (t) => [camada(0.9, `<rect x="-3000" y="-3000" width="8000" height="5000" fill="#3A3448"/>` + luzQ(960, 700, 780, 0.5)), camada(1, mesaBiblia(t, 0, { s: 4.6, y: 640, linha: E.out(prog(t, wtp(6, 'texto') - 0.1, wtp(6, 'descreve'))) }))],
  cam: [[900, 700, 1.0], [1260, 730, 1.3]], fim: QUENTE }, 'Lucas 2:7');
// 6b. "nem fala de boi ou de burrinho." a manjedoura com o boi e o burrinho: em "boi", o boi some; em "burrinho", o burrinho
PlV(T_NEM, at(7), { set: (t) => campoNoiteC(t, {}), noite: true, meioK: 1,
  meio: (t) => { const a = prog(t, wtp(6, 'boi') - 0.05, wtp(6, 'boi') + 0.25), b = prog(t, wtp(6, 'burrinho') - 0.05, wtp(6, 'burrinho') + 0.25);
    return OP(1 - a, bicho(690, 936, 0.82, 'boi', t)) + (a > 0 && a < 1 ? puff(690, 820, 150 * a, 1 - a, t, 1) : '') + OP(1 - b, bicho(1240, 936, 0.8, 'burro', t, { flip: true })) + (b > 0 && b < 1 ? puff(1240, 820, 150 * b, 1 - b, t, 2) : '') + manjedoura(960, 938, 0.8, true); },
  luz: LAMP(960, 780, 520, 0.6), cam: [[960, 760, 1.25], [960, 770, 1.42]] });
// 7. "Segundo, os magos não estavam lá naquela noite." a noite do nascimento; a câmera sai deles e acha os magos bem longe, debaixo da estrela
PlV(at(7), at(8), { set: (t) => { const L = campoNoiteC(t, { estrela: [1300, 250, 0.5, 0.85] }); L.splice(L.length - 1, 0, camada(0.6, [0, 1, 2].map((i) => longe(1300 + i * 56, 672, 84, '#8C86C0', t * 5 + i)).join(''))); return L; }, noite: true,
  at: (t) => joseC({ x: 600, y: 930, rosto: { giro: 0.65, olhar: [0.6, 0.6], boca: 'sorri' } }) + manjedoura(830, 936, 0.62, true) + mariaC({ x: 720, y: 946, pose: { ...AJOELHA, brN: { ang: [30, 80] } }, rosto: { giro: 0.7, olhar: [0.6, 0.6], boca: 'sorri' } }),
  luz: LAMP(800, 800, 420, 0.6),
  cam: (t) => { const k = E.inOut(prog(t, wtp(7, 'magos') - 0.4, wtp(7, 'lá') + 0.4)); return [lerp(740, 1340, k), lerp(760, 620, k), lerp(1.6, 1.7, k)]; } });
// 8a. "Quem aparece na noite do nascimento são os pastores," os pastores chegam à manjedoura (Lucas 2:16)
PlV(at(8), T_CAMPOS, { set: (t) => campoNoiteC(t, {}), noite: true,
  at: (t, p, u) => { const pr = (i, x1) => { const a = andar(x1 + 420, 1, u + i * 0.4, 0.9, -1), chegou = a.x - i * 0 <= x1, k = prog(a.x, x1 + 60, x1); return pastorM(i, { x: Math.max(x1, a.x), y: 930 + i * 8, dir: -1, pose: chegou ? { ...POSE.pe, tronco: 6, cab: 6, brT: { to: [70, -230] } } : { ...a.pose, brT: { to: [70, -230] } }, propT: cajadoM, propAtras: true, rosto: { giro: 0.7, olhar: [0.6, 0.6], arreg: 0.4 * k, boca: chegou ? 'sorri' : 'reta' } }); };
    return joseC({ x: 560, y: 930, rosto: { giro: 0.6, olhar: [0.7, 0.1], boca: 'sorri' } }) + manjedoura(800, 936, 0.62, true) + mariaC({ x: 690, y: 946, pose: { ...AJOELHA, brN: { ang: [30, 80] } }, rosto: { giro: 0.7, olhar: [0.6, 0.6], boca: 'sorri' } }) + pr(1, 1150) + pr(0, 1010); },
  luz: LAMP(800, 800, 440, 0.65), cam: (t, p) => [lerp(960, 880, E.inOut(p)), lerp(720, 750, E.inOut(p)), lerp(1.2, 1.4, E.inOut(p))] }, 'Lucas 2:8-16');
// 8b. "que cuidavam dos rebanhos nos campos." o campo de noite: o rebanho e dois pastores junto ao fogo (Lucas 2:8)
PlV(T_CAMPOS, at(9), { set: (t) => campoNoiteC(t, {}), noite: true,
  at: (t) => rebanho(t, [[640, 900, 0.42], [1330, 905, 0.46, -1]]) + pastorM(0, { x: 770, y: 936, pose: { ...AJOELHA, brN: { ang: [50, 96] }, brT: { ang: [44, 90] } }, rosto: { giro: 0.7, olhar: [0.6, 0.5] } }) + fogueira(960, 944, t) + pastorM(1, { x: 1170, y: 932, dir: -1, propT: cajadoM, propAtras: true, pose: { ...POSE.pe, brT: { to: [70, -230] } }, rosto: { giro: 0.7, olhar: [0.5, 0.5] } }) + rebanho(t, [[560, 1010, 0.6], [1250, 1030, 0.64, -1], [900, 1090, 0.7]]),
  luz: (t) => luzQ(960, 870, 470 * (1 + 0.04 * Math.sin(t * 11)), 0.75), cam: [[960, 770, 1.6], [960, 720, 1.18]] });
// 9. "Mateus conta que os magos chegaram depois que Jesus nasceu." os magos atravessam o deserto; o dia vira noite e a estrela aparece
PlV(at(9), at(10), { set: (t) => desertoC(t, { ceu: 'dcCeuTarde' }),
  at: (t, p, u) => magosAndam(u, 760, { vento: 0.4 }),
  luz: (t, p) => `<rect x="-3000" y="-3000" width="8000" height="6000" fill="#161C4A" opacity="${r3(0.62 * E.inOut(p))}" style="mix-blend-mode:multiply"/>`,
  por: (t, p) => OP(E.inOut(prog(p, 0.3, 0.9)), estrela(820, 470, 0.5, t, { glow: 0.8 })),
  cam: (t, p) => [ULT.mg1.cab[0] + 70, lerp(730, 690, p), lerp(1.5, 1.2, E.inOut(p))], fim: (t, p) => ({ tom: p > 0.5 ? '#5A78D8' : '#F2B66A', tomOp: 0.14 }) }, 'Mateus 2:1');
// 10a. "E, quando chegam, o texto diz: "Ao entrarem na casa," a estrela sobre a casa de Belém; em "casa", a câmera empurra até a porta
PlV(at(10), T_VIRAM, { set: (t) => casaForaC(t, { casa: [1180, 1.7], estrela: [1050, 250, 0.55, 0.9] }), noite: true,
  at: (t, p, u) => { const x = Math.min(760 + u * 0 , 760); return magosAndam(Math.min(u, 2.6), 480, { presente: true, gap: 150, s: 0.95 }); },
  luz: (t) => luzQ(1180, 790, 420, 0.65),
  cam: (t) => { const tC = wtp(10, 'casa'), k = EZ.over(prog(t, tC - 0.1, tC + 0.25)), v = E.inOut(prog(t, at(10), tC - 0.1)); return [lerp(lerp(840, 960, v), 1150, k), lerp(700, 760, k), lerp(lerp(1.25, 1.35, v), 1.9, k)]; } }, 'Mateus 2:11');
// 10b. "viram o menino com Maria, sua mãe." dentro da casa: Maria e o menino, já em pé, de mãos dadas; os magos param, espantados
const mariaMenino = (t, o = {}) => mariaC({ x: 700, y: 930, pose: { ...POSE.pe, brN: { to: [84, -150] } }, rosto: { giro: 0.6, olhar: [0.7, 0.1], boca: 'sorri' }, ...(o.maria || {}) }) + meninoC({ x: 812, y: 936, pose: { ...POSE.pe, brT: { to: [-20, -150], dobra: -1 }, brN: { ang: [10, 20] } }, rosto: { giro: 0.45, olhar: [0.6, -0.3], boca: 'sorri' }, ...(o.menino || {}) });
PlV(T_VIRAM, at(11), { set: (t) => casaIntC(t, {}), fim: QUENTE,
  at: (t) => mariaMenino(t) + [2, 1, 0].map((i) => magoC(i, { x: 1090 + i * 130, y: 930 + i * 6, dir: -1, pose: { ...POSE.pe, ...LEVA }, propN: presente(i), rosto: { giro: 0.65, olhar: [0.7, 0.5], arreg: 0.6, sobr: [-0.3, 0.6], boca: 'o', abre: 0.2 } })).join(''),
  luz: LAMP(820, 700, 620, 0.5), cam: (t, p) => { const m = ULT.me.cab; return [lerp(940, m[0] + 20, E.inOut(p)), lerp(720, m[1] + 30, E.inOut(p)), lerp(1.3, 2.3, E.inOut(p))]; } });
// 11-12. "Casa." "E menino." a casa de fora, com empurrão em "Casa"; em "menino", o menino de perto
{
  const tM = wtp(12, 'menino') - 0.14;
  PlV(at(11), tM, { set: (t) => casaForaC(t, { casa: [960, 1.8], estrela: [960, 190, 0.55, 0.9] }), noite: true, luz: (t) => luzQ(960, 780, 430, 0.65),
    cam: (t) => { const k = EZ.over(prog(t, wtp(11, 'casa') - 0.08, wtp(11, 'casa') + 0.2)); return [960, lerp(640, 690, k), lerp(1.05, 1.5, k)]; } });
  PlV(tM, at(13), { set: (t) => casaIntC(t, {}), fim: QUENTE, at: (t) => mariaMenino(t, { menino: { rosto: { giro: 0.4, olhar: [0.4, -0.2], boca: 'sorri', abre: 0.25 } } }),
    luz: LAMP(820, 700, 620, 0.5), cam: (t) => { const m = ULT.me.cab, k = EZ.over(prog(t, tM, tM + 0.3)); return [m[0] + 10, m[1] + 20, lerp(2.0, 3.0, k) + prog(t, tM + 0.3, at(13)) * 0.15]; } });
}


// ====================================================================== planos2.js
// Planos 2: quantos eram, os presentes, as coroas e o Oriente (frases 13 a 19; Mateus 2:1, 11).
const tresDePe = (t, o = {}) => [0, 1, 2].map((i) => magoC(i, { x: 790 + i * 170, y: 930 + (i === 1 ? 8 : 0), dir: i === 2 ? -1 : 1, rosto: { giro: i === 1 ? 0.3 : 0.55, olhar: [0.4, 0], piscar: piscar(t, i + 1) }, ...(o.cada ? o.cada(i) : {}) })).join('');
// 13. "Terceiro, a Bíblia não diz que eram três." os três lado a lado; em "três", viram silhuetas: o número não está no texto
PlV(at(13), at(14), { set: (t) => desertoC(t, { ceu: 'dcCeuTarde' }), at: (t) => tresDePe(t), atF: (t) => (t > wtp(13, 'três') - 0.04 ? 'dcSilhueta' : null),
  cam: (t, p) => { const k = EZ.over(prog(t, wtp(13, 'três') - 0.06, wtp(13, 'três') + 0.25)); return [960, lerp(lerp(640, 660, p), 700, k), lerp(lerp(1.75, 1.85, p), 1.25, k)]; } });
// 14. "Ela conta três presentes: ouro, incenso e mirra." os três presentes numa mesa, cada um na sua palavra; o incenso solta fumaça
PlV(at(14), at(15), { set: (t) => casaIntC(t, { semTapete: true, semJanela: true }), fim: QUENTE,
  at: (t) => { const pp = (w) => EZ.over(prog(t, wtp(14, w) - 0.1, wtp(14, w) + 0.16));
    return `<rect x="560" y="800" width="800" height="44" rx="12" fill="#8A6440" ${stk(7)}/><rect x="610" y="844" width="50" height="90" fill="#6B4A33" ${stk(6)}/><rect x="1260" y="844" width="50" height="90" fill="#6B4A33" ${stk(6)}/>` +
      G(740, 800, 1.5 * pp('ouro'), bau(0, 0, 1, pp('ouro') * 0.9)) + G(960, 800, 1.5 * pp('incenso'), pote(0, 0, 1, '#CDBBA6', t, pp('incenso'))) + G(1170, 800, 1.5 * pp('mirra'), pote(0, 0, 1, '#8A5A6E')); },
  luz: (t) => luzQ(960, 640, 560, 0.5), cam: [[960, 640, 1.2], [960, 680, 1.45]] }, 'Mateus 2:11');
// 15. "O número veio daí, mas Mateus não diz quantos eram." os presentes na frente; ao fundo, uma caravana no alto da duna some na poeira
PlV(at(15), at(16), { set: (t, p, u) => { const L = desertoC(t, { ceu: 'dcCeuTarde' }), some = prog(t, wtp(15, 'quantos') - 0.3, wtp(15, 'quantos') + 0.7); let c = '';
    for (let i = 0; i < 9; i++) c += longe(700 + i * 62 + u * 14, 628 + Math.sin(i * 1.7) * 5, 58 + (i % 3) * 5, '#3A2434', t * 5 + i);
    for (let i = 0; i < 9; i++) c += `<circle cx="${f1(680 + i * 66 + u * 14)}" cy="${f1(600 - some * 20)}" r="${f1(40 + some * 60)}" fill="url(#dcPo)" opacity="${r3(some * 0.95)}"/>`;
    L.splice(4, 0, camada(0.36, c)); return L; },
  at: (t) => bau(820, 950, 1.05, 0.5) + pote(980, 952, 1.05, '#CDBBA6', t, 0.6) + pote(1120, 952, 1.0, '#8A5A6E'),
  cam: [[960, 760, 1.7], [960, 690, 1.15]] });
// 16. "E também não chama eles de reis." os três de coroa; em "reis", as coroas saltam e caem
PlV(at(16), at(17), { set: (t) => desertoC(t, { ceu: 'dcCeuTarde' }),
  at: (t) => { const tR = wtp(16, 'reis'), u = t - tR; return tresDePe(t, { cada: (i) => { const v = Math.max(0, u - i * 0.07), sobe = v > 0 ? -260 * v + 620 * v * v : 0;
    return { coroa: v < 1.1, coroaDy: Math.min(sobe, 330) - 26, coroaRot: v > 0 ? v * 220 * (i === 1 ? -1 : 1) : 0, coroaOp: 1 - prog(v, 0.75, 1.05), rosto: { giro: i === 1 ? 0.3 : 0.55, olhar: [0.3, v > 0 ? -0.8 : 0], arreg: v > 0 ? 0.5 : 0, sobr: [-0.2, v > 0 ? 0.6 : 0], piscar: piscar(t, i + 1) } }; } }); },
  cam: (t) => { const k = EZ.snap(prog(t, wtp(16, 'reis') - 0.08, wtp(16, 'reis') + 0.12)); return [960, lerp(600, 580, k), lerp(1.6, 1.95, k)]; } });
// 17. "Chama de magos, vindos do Oriente." num terraço, no Oriente, eles veem a estrela nascer; a câmera sobe até ela
PlV(at(17), at(18), { set: (t) => { const s = E.out(prog(t, wtp(17, 'magos'), wtp(17, 'oriente') + 0.3)); return [...ceuNoiteC(t, { estrela: [1040, lerp(520, 140, s), 0.6, 0.3 + 0.6 * s], estrelaK: 1 }), camada(0.5, memo('mgCidOr', () => { let g = ''; [[420, 60], [620, 100], [820, 50], [1150, 90], [1380, 60], [1560, 110]].forEach(([x, h]) => { g += `<rect x="${x}" y="${800 - h}" width="150" height="${h + 300}" fill="#2A2850" ${stk(4)}/><path d="M ${x + 30} ${800 - h} a 45 45 0 0 1 90 0 Z" fill="#2A2850" ${stk(4)}/><rect x="${x + 60}" y="${830 - h}" width="24" height="34" rx="6" fill="#FFD27A"/>`; }); return g; })),
      camada(1, `<rect x="-3000" y="820" width="8000" height="120" fill="#5A4E72" ${stk(6)}/><rect x="-3000" y="800" width="8000" height="30" fill="#6E6288" ${stk(5)}/><rect x="-3000" y="930" width="8000" height="1700" fill="#3A3458"/>`)]; }, noite: true,
  at: (t) => { const s = E.out(prog(t, wtp(17, 'magos'), wtp(17, 'oriente'))); return [0, 1, 2].map((i) => magoC(i, { x: 760 + i * 170, y: 940, semCapa: i !== 1, pose: i === 1 ? { ...POSE.pe, cab: -12 * s, brN: { to: [lerp(40, 110, s), lerp(-150, -470, s)] } } : { ...POSE.pe, cab: -12 * s }, rosto: { giro: 0.6, olhar: [0.5, -0.9 * s], arreg: 0.5 * s, sobr: [-0.2, 0.6 * s], boca: s > 0.5 ? 'o' : 'reta', abre: 0.25 * s } })).join(''); },
  cam: (t) => { const s = E.inOut(prog(t, wtp(17, 'vindos') - 0.2, at(18))); return [lerp(940, 1000, s), lerp(690, 470, s), lerp(1.55, 1.12, s)]; } }, 'Mateus 2:1');
// 18. "O rei dessa história é outro: Herodes." o trono; em "Herodes", empurrão no rosto
const herTrono = (t, o = {}) => herodesC({ x: 960, y: 930, pose: { ...SENTA, ...(o.pose || {}) }, rosto: { giro: 0.45, olhar: [0.5, 0.1], sobr: [0.7, 0], piscar: piscar(t, 2), ...(o.rosto || {}) }, ...(o.mais || {}) });
PlV(at(18), at(19), { set: (t) => palacioC(t, { trono: 950 }), fim: PALACIO, at: (t) => herTrono(t),
  cam: (t, p) => { const k = EZ.snap(prog(t, wtp(18, 'herodes') - 0.08, wtp(18, 'herodes') + 0.14)), c = ULT.he.cab; return [lerp(960, c[0] + 10, k), lerp(640, c[1] + 30, k), lerp(lerp(1.3, 1.4, p), 2.7, k)]; } });
// 19. "E aqui começa a parte que o presépio não mostra." o presépio da sala, de noite; a luz apaga e a câmera passa por ele até o escuro
PlV(at(19), at(20), { set: (t) => salaC(t, { noite: 1, arvore: false }), meio: (t) => aparador(t, 960, 800, 0.8),
  por: (t) => escuro(0.92 * E.inOut(prog(t, wtp(19, 'presépio'), at(20))), '#07060F'),
  cam: (t, p) => [lerp(880, 1180, E.inOut(p)), lerp(640, 660, p), lerp(1.3, 2.1, E.inOut(p))], fim: NOITE });


// ====================================================================== planos3.js
// Planos 3: Jerusalém e Herodes (frases 20 a 29; Mateus 2:1-8).
const T_ONDE = W_(20, 'onde'), T_VIMOS = W_(20, 'vimos'), T_PERG_ONDE = W_(23, 'pergunta'), T_QUIS = W_(28, 'pergunta'), T_PARA = W_(29, 'para');
// 20a. "Os magos chegam a Jerusalém perguntando:" os magos chegam ao portão
PlV(at(20), T_ONDE, { set: (t) => portaoC(t, { x: 1250, s: 1.5 }), noite: true, at: (t, p, u) => magosAndam(u, 560, { vel: 0.85 }),
  luz: (t) => luzQ(1250, 700, 480, 0.5), cam: (t, p) => [ULT.mg1.cab[0] + 150, lerp(680, 700, p), lerp(1.2, 1.4, E.inOut(p))] }, 'Mateus 2:1-2');
// 20b. ""Onde está o recém-nascido rei dos judeus?" o primeiro mago pergunta, de braço aberto; os moradores se olham
PlV(T_ONDE, T_VIMOS, { set: (t) => portaoC(t, { x: 1000, s: 1.5 }), noite: true,
  at: (t) => { const k = EZ.over(prog(t, T_ONDE, T_ONDE + 0.35)), v = E.inOut(prog(t, wtp(20, 'rei') - 0.2, wtp(20, 'rei') + 0.3));
    return povoC(1, { x: 1260, y: 926, dir: -1, rosto: { giro: lerp(0.6, 0.2, v), olhar: [lerp(0.6, -0.6, v), 0], sobr: [-0.3, 0.5], boca: 'o', abre: 0.15 } }) + povoC(0, { x: 1110, y: 934, dir: -1, rosto: { giro: lerp(0.6, 0.85, v) * 1, olhar: [0.6, 0], sobr: [-0.3, 0.5 * v] } }) +
      magoC(0, { x: 800, y: 932, pose: { ...POSE.pe, tronco: 4, brN: { ang: [lerp(10, 62, k), lerp(20, 96, k) + Math.sin(t * 5) * 5] } }, rosto: { giro: 0.62, olhar: [0.7, 0], abre: voz(t, 20, T_ONDE), sobr: [-0.2, 0.4] } }); },
  luz: (t) => luzQ(1000, 700, 520, 0.5), cam: [enq(980, 430, 830), enq(1000, 440, 800)] });
// 20c. "Vimos a sua estrela no Oriente e viemos adorá-lo." o mago de perto, olhando para cima; em "estrela", a câmera sobe até ela
PlV(T_VIMOS, at(21), { set: (t) => portaoC(t, { x: 1000, s: 1.5, estrela: [900, -80, 0.7, 0.9], estrelaK: 1 }), noite: true,
  at: (t) => magoC(0, { x: 860, y: 932, pose: { ...POSE.pe, cab: -8, brN: { to: [100, -440] } }, rosto: { giro: 0.6, olhar: [0.5, -0.8], abre: voz(t, 20, T_VIMOS), boca: 'sorri', sobr: [-0.2, 0.5] } }),
  cam: (t) => { const k = E.inOut(prog(t, wtp(20, 'estrela') - 0.3, wtp(20, 'estrela') + 0.6)), d = E.inOut(prog(t, wtp(20, 'viemos') - 0.2, at(21))); return [lerp(900, 900, k), lerp(lerp(560, 120, k), 520, d), lerp(lerp(2.0, 1.25, k), 1.9, d)]; } });
// 21. "Herodes fica perturbado." no trono: em "perturbado", ele se inclina de olhos arregalados
PlV(at(21), at(22), { set: (t) => palacioC(t, { trono: 950 }), fim: PALACIO,
  at: (t) => { const k = EZ.over(prog(t, wtp(21, 'perturbado') - 0.1, wtp(21, 'perturbado') + 0.2)); return herTrono(t, { pose: { tronco: lerp(-3, 12, k), cab: lerp(0, -6, k) }, rosto: { arreg: 0.9 * k, sobr: [lerp(0.7, -0.4, k), 0.8 * k], olhar: [0.6, 0], boca: k > 0.5 ? 'o' : 'reta', abre: 0.2 * k } }); },
  cam: (t, p) => { const c = ULT.he.cab; return [c[0] + 10, c[1] + 40, lerp(2.0, 2.7, EZ.over(prog(t, wtp(21, 'perturbado') - 0.1, wtp(21, 'perturbado') + 0.25)))]; } }, 'Mateus 2:3');
// 22. "E, com ele, toda a Jerusalém." uma rua de Jerusalém, de noite: os moradores cochicham, preocupados
PlV(at(22), at(23), { set: (t) => ruaC(t, {}), noite: true,
  at: (t) => [[700, 0, 1, 0.3], [860, 1, -1, 0.6], [1080, 2, 1, 0.9], [1230, 3, -1, 0.2]].map(([x, i, d, f]) => povoC(i, { id: 'rv' + i, x, y: 930 + (i % 2) * 8, dir: d, pose: { ...POSE.pe, tronco: 5, brN: { ang: [30, 80 + Math.sin(t * 4 + i) * 10] } }, rosto: { giro: 0.75, olhar: [0.7, 0], sobr: [-0.4, 0.6], abre: 0.25 * (0.5 + 0.5 * Math.sin(t * 9 + i * 2)), boca: 'o' } })).join(''),
  luz: (t) => luzQ(960, 760, 520, 0.4), cam: [[960, 650, 1.75], [960, 690, 1.25]] });
// 23a. "Ele reúne os chefes dos sacerdotes e os mestres da lei" os sacerdotes e os mestres da lei entram e param diante dele
const conselho = (t, k = 1, o = {}) => [[1050, (x, m) => sacerdoteC(0, m)], [1180, (x, m) => escribaC(0, m)], [1310, (x, m) => sacerdoteC(1, m)], [1430, (x, m) => escribaC(2, m)]].map(([x1, f], i) => { const kk = E.out(clamp(k * 1.5 - i * 0.12)), x = lerp(x1 + 620, x1, kk), anda = kk < 1;
  return f(x, { x, y: 930 + (i % 2) * 8, dir: -1, pose: anda ? passo(t * 0.9 + i * 0.3) : { ...POSE.pe, tronco: 4 }, propN: i % 2 ? rolo(0) : null, rosto: { giro: 0.7, olhar: [0.7, 0], piscar: piscar(t, i) }, ...(o.cada ? o.cada(i) : {}) }); }).join('');
PlV(at(23), T_PERG_ONDE, { set: (t) => palacioC(t, { cols: [330, 1700] }), fim: PALACIO,
  at: (t, p) => herodesC({ x: 760, y: 930, pose: { ...POSE.firme }, rosto: { giro: 0.7, olhar: [0.8, 0], sobr: [0.7, 0] } }) + conselho(t, prog(t, at(23), wtp(23, 'mestres') + 0.5)),
  cam: [[960, 690, 1.25], [1000, 680, 1.4]] }, 'Mateus 2:4-5');
// 23b. "e pergunta onde o Cristo devia nascer." Herodes de perto, inclinado para eles, de mão aberta
PlV(T_PERG_ONDE, at(24), { set: (t) => palacioC(t, { cols: [330, 1700] }), fim: PALACIO,
  at: (t) => { const k = EZ.over(prog(t, T_PERG_ONDE, T_PERG_ONDE + 0.3)); return herodesC({ x: 900, y: 930, pose: { ...POSE.firme, tronco: lerp(0, 9, k), brN: { ang: [lerp(-10, 56, k), lerp(10, 100, k) + Math.sin(t * 5) * 5] } }, rosto: { giro: 0.65, olhar: [0.8, 0], sobr: [0.5, 0.2], abre: voz(t, 23, T_PERG_ONDE) } }); },
  cam: (t, p) => { const c = ULT.he.cab; return [c[0] + 60, c[1] + 70, lerp(1.9, 2.3, E.inOut(p))]; } });
// 24. "Eles respondem na hora: "Em Belém da Judeia."" um mestre da lei abre o rolo e lê; a câmera vai do rolo ao rosto
PlV(at(24), at(25), { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [640, 1300] }), fim: PALACIO,
  at: (t) => { const k = E.out(prog(t, at(24) + 0.1, at(24) + 0.7)); return escribaC(0, { x: 960, y: 930, dir: -1, s: 1.1, pose: { ...POSE.pe, cab: 6, brN: { ang: [30, 92] }, brT: { ang: [34, 88] } }, propN: rolo(k), rosto: { giro: 0.6, olhar: [0.5, lerp(0.9, 0.2, prog(t, wtp(24, 'judeia'), fim(24)))], abre: voz(t, 24, wtp(24, 'em') - 0.1) } }); },
  cam: (t, p) => { const c = ULT.eb0.cab, m = ULT.eb0.maoN, k = E.inOut(prog(t, at(24) + 0.5, wtp(24, 'em') + 0.4)); return [lerp(m[0], c[0] - 10, k), lerp(m[1], c[1] + 50, k), lerp(2.6, 2.3, k)]; } });
// 25-26. "Repara nisso. Os mestres sabiam o endereço." os mestres, parados, com os rolos fechados; empurrão em "endereço"
PlV(at(25), at(27), { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [640, 1300] }), fim: PALACIO,
  at: (t) => [0, 1, 2].map((i) => escribaC(i, { x: 800 + i * 165, y: 930 + (i === 1 ? 8 : 0), dir: i === 2 ? -1 : 1, pose: { ...POSE.pe, brN: { ang: [30, 92] } }, propN: rolo(0), rosto: { giro: i === 1 ? 0.3 : 0.6, olhar: [0.3, 0.1], piscar: piscar(t, i + 2) } })).join(''),
  cam: (t, p) => { const k = EZ.snap(prog(t, wtp(26, 'endereço') - 0.08, wtp(26, 'endereço') + 0.14)); return [960, lerp(640, 620, k), lerp(lerp(1.35, 1.55, p), 2.0, k)]; } });
// 27. "Mas quem pegou a estrada foram os estrangeiros que vieram seguindo uma estrela." os magos na estrada, de noite, atrás da estrela
PlV(at(27), at(28), { set: (t) => desertoNoiteC(t, { estrela: [1230, 250, 0.6, 0.9] }), noite: true, at: (t, p, u) => magosAndam(u, 620, { vento: 0.4, rosto: { olhar: [0.7, -0.6], boca: 'sorri' } }),
  cam: (t, p) => [ULT.mg1.cab[0] + 110, lerp(700, 660, p), lerp(1.6, 1.15, E.inOut(p))] });
// 28a. "Herodes chama os magos em segredo" no palácio escuro, ele chama com a mão; os magos entram
PlV(at(28), T_QUIS, { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [1300] }), fim: { ...PALACIO, vig: 1.5 },
  at: (t, p, u) => herodesC({ x: 760, y: 930, pose: { ...POSE.firme, tronco: 6, brN: { ang: [50, 120 + Math.sin(t * 7) * 22] } }, rosto: { giro: 0.7, olhar: [0.8, 0], sobr: [0.5, 0] } }) + magosAndam(Math.min(u, 1.9), 1640, { dir: -1, gap: 150, vel: 0.9, vento: 0 }),
  cam: [[980, 690, 1.3], [960, 680, 1.45]] }, 'Mateus 2:7-8');
// 28b. "e pergunta o tempo exato em que a estrela tinha aparecido." ele se inclina para o mago; em "estrela", a câmera vai até a janela
PlV(T_QUIS, at(29), { set: (t) => palacioC(t, { cols: [330], tochas: [560], jan: 1330, janGlow: 0.4 + 0.5 * pop(t, wtp(28, 'estrela') - 0.1, 0.5) }), fim: PALACIO,
  at: (t) => herodesC({ x: 800, y: 930, pose: { ...POSE.firme, tronco: 10, brN: { ang: [40, 100 + Math.sin(t * 5) * 6] } }, rosto: { giro: 0.7, olhar: [0.8, 0], sobr: [0.4, 0.2], abre: voz(t, 28, T_QUIS) * 0.7 } }) + magoC(0, { x: 1060, y: 930, dir: -1, rosto: { giro: 0.7, olhar: [0.7, 0], sobr: [-0.2, 0.3] } }),
  cam: (t) => { const k = E.inOut(prog(t, wtp(28, 'estrela') - 0.4, wtp(28, 'estrela') + 0.5)); return [lerp(930, 1330, k), lerp(600, 470, k), lerp(1.75, 2.2, k)]; } });
// 29a. "E diz: "Logo que o encontrarem, avisem-me," Herodes de perto, sorriso falso, fala baixo
PlV(at(29), T_PARA, { set: (t) => palacioC(t, { cols: [330], tochas: [560] }), fim: PALACIO,
  at: (t) => herodesC({ x: 920, y: 930, pose: { ...POSE.firme, tronco: 8, cab: 6, brN: { ang: [30, 110] } }, rosto: { giro: 0.6, olhar: [0.7, 0.2], sobr: [-0.5, 0.4], boca: 'sorri', abre: voz(t, 29, wtp(29, 'logo') - 0.1) * 0.8 } }),
  cam: (t, p) => { const c = ULT.he.cab; return [c[0] + 20, c[1] + 40, lerp(2.4, 2.9, E.inOut(p))]; } });
// 29b. "para que eu também vá adorá-lo."" por trás dos magos: ele põe a mão no peito, fazendo que vai adorar
PlV(T_PARA, at(30), { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [560, 1380] }), fim: PALACIO,
  at: (t) => { const k = EZ.over(prog(t, wtp(29, 'também') - 0.2, wtp(29, 'também') + 0.2)); return herodesC({ x: 940, y: 930, dir: 1, pose: { ...POSE.firme, tronco: lerp(4, 10, k), cab: lerp(0, 10, k), brN: { to: [lerp(60, 34, k), lerp(-150, -262, k)] } }, rosto: { giro: 0.35, olhar: [0.3, 0.3], sobr: [-0.5, 0.5], boca: 'sorri', abre: voz(t, 29, T_PARA) * 0.7, piscar: k > 0.9 ? 0.7 : 0 } }); },
  frente: (t) => `<g filter="url(#dcSilhueta)">` + magoC(0, { x: 610, y: 1260, s: 1.75, sombra: false, rosto: { giro: 0.84 } }) + magoC(1, { x: 1330, y: 1280, s: 1.8, dir: -1, sombra: false, rosto: { giro: 0.84 } }) + '</g>', frenteK: 1.2,
  cam: [[960, 640, 1.55], [960, 660, 1.25]] });


// ====================================================================== planos4.js
// Planos 4: a estrela, a casa, os sonhos, a fuga e a fúria de Herodes (frases 30 a 38; Mateus 2:9-16).
const T_PROCURA = W_(35, 'herodes'), T_BELEM = W_(38, 'em');
// 30. "A estrela vai adiante deles, até parar sobre o lugar onde estava o menino." os magos andam, a estrela vai à frente e para sobre a casa
PlV(at(30), at(31), { set: (t, p) => { const k = E.inOut(prog(t, at(30), wtp(30, 'parar') + 0.2)); return casaForaC(t, { casa: [1500, 1.35], luz: 1, estrela: [lerp(880, 1235, k), lerp(300, 215, k), 0.6, 0.85 + 0.15 * pop(t, wtp(30, 'parar'), 0.5)], estrelaK: 0.45 }); }, noite: true,
  at: (t, p, u) => magosAndam(Math.min(u, wtp(30, 'lugar') - at(30)), 420, { vel: 0.85, rosto: { olhar: [0.7, -0.7], boca: 'sorri' } }),
  luz: (t) => luzQ(1500, 800, 420, 0.45), cam: (t, p) => [lerp(900, 1320, E.inOut(p)), lerp(640, 610, p), lerp(1.3, 1.2, p)] }, 'Mateus 2:9-11');
// 31. "E eles se enchem de júbilo." os três de perto, olhando a estrela: braços para o alto em "júbilo"
PlV(at(31), at(32), { set: (t) => casaForaC(t, { casa: [1650, 1.3], luz: 1, estrela: [960, 120, 0.7, 1], estrelaK: 0.3 }), noite: true,
  at: (t) => { const k = EZ.over(prog(t, wtp(31, 'júbilo') - 0.12, wtp(31, 'júbilo') + 0.2)); return [0, 1, 2].map((i) => magoC(i, { x: 790 + i * 170, y: 930 + (i === 1 ? 8 : 0) - 14 * k * Math.abs(Math.sin(t * 7 + i)), dir: i === 2 ? -1 : 1, pose: { ...POSE.pe, cab: -10 * k, brN: { to: [lerp(40, 70, k), lerp(-150, -470 - i * 12, k)] }, brT: i === 1 ? { to: [lerp(-30, -70, k), lerp(-150, -460, k)], dobra: -1 } : undefined }, rosto: { giro: i === 1 ? 0.3 : 0.55, olhar: [0.3, -0.9], boca: 'sorri', abre: 0.5 * k, sobr: [-0.3, 0.7 * k] } })).join(''); },
  luz: (t) => luzQ(960, 380, 620, 0.45), cam: (t, p) => { const k = EZ.over(prog(t, wtp(31, 'júbilo') - 0.1, wtp(31, 'júbilo') + 0.25)); return [960, lerp(620, 570, k), lerp(1.7, 1.45, k)]; } });
// 32. "Prostram-se, adoram o menino e abrem os seus tesouros." dentro da casa: os três se prostram; depois os presentes abertos diante do menino
PlV(at(32), at(33), { set: (t) => casaIntC(t, { janX: 1300 }), fim: QUENTE,
  at: (t) => { const k = E.inOut(prog(t, wtp(32, 'prostramse') - 0.1, wtp(32, 'adoram'))), ab = E.out(prog(t, wtp(32, 'abrem') - 0.1, wtp(32, 'abrem') + 0.5));
    return mariaC({ x: 640, y: 930, pose: { ...SENTA, brN: { ang: [30, 70] } }, rosto: { giro: 0.6, olhar: [0.7, 0.3], boca: 'sorri' } }) + `<rect x="560" y="880" width="150" height="56" rx="12" fill="#8A6440" ${stk(6)}/>` + meninoC({ x: 790, y: 936, rosto: { giro: 0.5, olhar: [0.6, 0.2], boca: 'sorri', abre: 0.2 } }) +
      [2, 1, 0].map((i) => magoC(i, { x: 1120 + i * 150, y: 932 + i * 5, dir: -1, semCapa: true, pose: mixPose(AJOELHA, PROSTRA, k), rosto: { giro: 0.7, olhar: [0.6, 0.6], piscar: k } })).join('') +
      [0, 1, 2].map((i) => G(900 + i * 62, 946 + (i % 2) * 14, 0.9 * ab, i === 0 ? bau(0, 0, 0.7, ab) : pote(0, 0, 0.7, i === 1 ? '#CDBBA6' : '#8A5A6E', t, i === 1 ? ab : 0))).join(''); },
  luz: LAMP(820, 760, 600, 0.5), cam: (t) => { const k = E.inOut(prog(t, wtp(32, 'abrem') - 0.4, wtp(32, 'abrem') + 0.4)); return [lerp(980, 900, k), lerp(850, 880, k), lerp(1.08, 1.75, k)]; } });
// 33. "Em sonho, são avisados pra não voltar a Herodes." os magos dormem ao relento; em "sonho", uma luz desce sobre eles
const T_SONHO = W_(33, 'sonho');
PlV(at(33), at(34), { set: (t) => desertoNoiteC(t, { lua: [1300, 200] }), noite: true,
  at: (t) => [0, 1, 2].map((i) => dorme((m) => magoC(i, { ...m, semCapa: true }), 640 + i * 320, 940 + (i === 1 ? 60 : 0), 0.8, { cor: CAPA_MAGO[i] })).join(''),
  luz: (t) => luzSonho(960, 800, t, 0.7 * E.out(prog(t, T_SONHO - 0.3, T_SONHO + 0.5))), cam: [[960, 1000, 1.1], [960, 1000, 1.25]] }, 'Mateus 2:12');
// 34. "E voltam pra terra deles por outro caminho." amanhece: eles vão embora para o outro lado, ficando pequenos
PlV(at(34), at(35), { set: (t) => desertoC(t, { ceu: 'mgCeuAurora', sol: [600, 650] }),
  at: (t, p, u) => `<g transform="translate(${f1(960 - 960 * lerp(1, 0.72, p))} ${f1(930 - 930 * lerp(1, 0.72, p))}) scale(${r3(lerp(1, 0.72, p))})">` + magosAndam(u + 1, 1330, { dir: -1, vel: 0.8, vento: 0.5 }) + '</g>',
  cam: [[900, 690, 1.5], [860, 650, 1.15]] });
// 35a. "Depois que eles partem, um anjo aparece a José em sonho:" José dorme; uma luz desce e ele acorda sentado
PlV(at(35), T_PROCURA, { set: (t) => casaIntC(t, { semTapete: true, janX: 1180 }).map((l) => camada(l.k, l.svg, 'mgNoite')), fim: { ...NOITE, vig: 1.4 }, noite: true,
  at: (t) => { const s = E.inOut(prog(t, wtp(35, 'sonho') - 0.1, T_PROCURA + 0.3)); return dorme(joseC, 900, 950, 1, { senta: s * 0.75, olhos: 1 - prog(t, wtp(35, 'sonho'), wtp(35, 'sonho') + 0.2), cor: '#5E6B8A', rosto: { arreg: 0.6 * s, sobr: [-0.3, 0.6 * s], olhar: [0.3, -0.6] } }); },
  luz: (t) => luzSonho(940, 760, t, 0.7 * E.out(prog(t, wtp(35, 'anjo') - 0.3, wtp(35, 'anjo') + 0.5))), cam: [[900, 1010, 1.6], [930, 960, 1.8]] }, 'Mateus 2:13-14');
// 35b. ""Herodes vai procurar o menino para matá-lo."" soldados saem do palácio com tochas, luz vermelha; sem violência na tela
PlV(T_PROCURA, at(36), { set: (t) => portaoC(t, { x: 700, s: 1.5 }), noite: true, fim: { ...NOITE, verm: 0.3, vig: 1.5 },
  at: (t, p, u) => [0, 1, 2].map((i) => { const a = andar(620 + i * 190, 1, u + i * 0.4, 1.0); return soldadoH(i, { x: a.x, y: 930 + (i % 2) * 8, pose: { ...a.pose, brN: { ang: [60, 118] } }, propN: (x, y) => tocha(x, y - 40, t, i), rosto: { giro: 0.8, olhar: [0.8, 0], sobr: [0.7, 0] } }); }).join(''),
  luz: (t, p, u) => luzQ(960 + u * 60, 640, 620, 0.5, 'mgVerm'), cam: (t, p, u) => [900 + u * 62, lerp(660, 680, p), lerp(1.35, 1.5, p)] });
// 36. "E, durante a noite, José pega o menino e a mãe e foge pro Egito." os três na estrada, de noite, a casa ficando para trás
PlV(at(36), at(37), { set: (t) => casaForaC(t, { casa: [420, 1.2], luz: 0.3, lua: [1420, 180] }), noite: true,
  at: (t, p, u) => { const j = andar(800, 1, u, 0.95), m = andar(590, 1, u + 0.3, 0.95);
    return mariaC({ x: m.x, y: 936, pose: { ...m.pose, brN: { ang: [36, 100] }, brT: { ang: [40, 96] } }, propN: (x, y) => bebe(x + 6, y - 8, 0.5), rosto: { giro: 0.75, olhar: [0.7, 0.3], sobr: [-0.4, 0.5] } }) +
      joseC({ x: j.x, y: 930, pose: { ...j.pose, tronco: 8 }, propN: cajadoM, rosto: { giro: 0.8, olhar: [0.8, 0], sobr: [-0.3, 0.4] } }); },
  cam: (t, p, u) => [ULT.jo.cab[0] - 40, lerp(690, 670, p), lerp(1.55, 1.2, E.inOut(p))] }, 'Mateus 2:14');
// 37. "Quando Herodes percebe que foi enganado, fica furioso." Herodes olha a porta vazia; em "furioso", soco na mesa
PlV(at(37), at(38), { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [520, 1420] }), fim: (t) => ({ ...PALACIO, verm: 0.35 * pop(t, wtp(37, 'furioso') - 0.05, 1.2) }),
  at: (t) => { const k = EZ.snap(prog(t, wtp(37, 'furioso') - 0.1, wtp(37, 'furioso') + 0.06)), sobe = E.inOut(prog(t, wtp(37, 'enganado'), wtp(37, 'furioso') - 0.1)) * (1 - k);
    return herodesC({ x: 900, y: 930, pose: { ...POSE.firme, tronco: lerp(2, 16, k), cab: 4 * k, brN: { to: [lerp(60, 150, Math.max(k, sobe)), lerp(lerp(-150, -420, sobe), -196, k)] } }, rosto: { giro: 0.6, olhar: [0.7, 0.2], sobr: [1, 0], boca: k > 0.5 ? 'grita' : 'reta', abre: 0.7 * k, arreg: 0.4 * k } }) +
      `<rect x="960" y="730" width="330" height="40" rx="10" fill="#6B4A33" ${stk(7)}/><rect x="1000" y="770" width="46" height="164" fill="#5A3A22" ${stk(6)}/><rect x="1210" y="770" width="46" height="164" fill="#5A3A22" ${stk(6)}/>` +
      G(1180, 730 - 26 * pop(t, wtp(37, 'furioso') + 0.04, 0.35), 0.8, pote(0, 0, 0.8, '#C9A45A')); },
  cam: (t, p) => { const k = EZ.snap(prog(t, wtp(37, 'furioso') - 0.08, wtp(37, 'furioso') + 0.1)), tr = pop(t, wtp(37, 'furioso') + 0.04, 0.4); return [lerp(980, 1010, k), lerp(600, 620, k), lerp(lerp(1.45, 1.6, p), 1.95, k), [Math.sin(t * 70) * 8 * tr, Math.cos(t * 61) * 8 * tr]]; } }, 'Mateus 2:16');
// 38a. "E manda matar todos os meninos de dois anos para baixo," ele aponta; os soldados passam em primeiro plano, só as sombras
PlV(at(38), T_BELEM, { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [520, 1420] }), fim: { ...PALACIO, verm: 0.3, vig: 1.5 },
  at: (t) => { const k = EZ.snap(prog(t, wtp(38, 'manda') - 0.1, wtp(38, 'manda') + 0.1)); return herodesC({ x: 880, y: 930, pose: { ...POSE.firme, tronco: 6, brN: { ang: [lerp(10, 84, k), lerp(20, 92, k)] } }, rosto: { giro: 0.65, olhar: [0.8, 0], sobr: [1, 0], boca: 'grita', abre: voz(t, 38, wtp(38, 'manda') - 0.1) * 0.6 } }); },
  frente: (t, p, u) => `<g filter="url(#dcSilhueta)">` + [0, 1, 2].map((i) => { const a = andar(-200 + i * 330, 1.7, Math.max(0, t - wtp(38, 'manda')) + i * 0.3, 1.0); return soldadoH(i, { x: a.x, y: 1300, s: 1.7, pose: a.pose, propN: lancaM, sombra: false, rosto: { giro: 0.85 } }); }).join('') + '</g>', frenteK: 1.25, frenteF: null,
  cam: [[960, 640, 1.5], [980, 650, 1.7]] });
// 38b. "em Belém e nas proximidades." Belém ao longe, de noite: as luzes das casas vão se apagando
PlV(T_BELEM, at(39), { set: (t) => { const ap = prog(t, T_BELEM + 0.2, at(39) - 0.2); return [...ceuNoiteC(t, { estrelasOp: 0.6 }), ...deNoite(belemC(t, {})).slice(0, 2), camada(0.6, [[360, 0.8], [640, 1.0], [930, 0.85], [1210, 1.05], [1500, 0.9]].map(([x, k], i) => casaFora(x, 880, k, clamp(1 - (ap * 6 - i)))).join(''), 'mgNoiteA'), camada(1, memo('pastoN', () => pasto(51, 700)), 'mgNoite')]; }, noite: true, fim: { ...NOITE, vig: 1.6 },
  cam: [[940, 640, 1.5], [960, 600, 1.2]] });


// ====================================================================== planos5.js
// Planos 5: os dois anos, o que o presépio não mostra e o fim (frases 39 a 45).
const T_GENTE = W_(42, 'gente');
// 39. "Dois anos, de acordo com o que tinha ouvido dos magos." o menino de pé, já grande; duas batidas em "Dois"; depois a estrela na janela
PlV(at(39), at(40), { set: (t) => casaIntC(t, { janX: 1160 }), fim: QUENTE,
  at: (t) => meninoC({ x: 900, y: 936, rosto: { giro: 0.3, olhar: [0.2, 0], boca: 'sorri', piscar: piscar(t, 3) } }),
  luz: LAMP(900, 760, 520, 0.45),
  cam: (t) => { const a = wtp(39, 'dois'), b1 = pop(t, a - 0.06, 0.3), b2 = pop(t, a + 0.28, 0.3), k = E.inOut(prog(t, wtp(39, 'ouvido') - 0.3, wtp(39, 'magos') + 0.2)); return [lerp(900, 1265, k), lerp(800, 455, k), lerp(2.2 + 0.18 * b1 + 0.18 * b2, 2.6, k)]; } }, 'Mateus 2:16');
// 40. "O presépio mostra uma noite calma." o presépio da sala, quieto, com a luz da vela
PlV(at(40), at(41), { set: (t) => salaC(t, { noite: 1, arvore: false }), meio: (t) => aparador(t, 960, 800, 0.8), meioF: null, luz: LAMP(960, 720, 480, 0.6), fim: QUENTE,
  cam: [[960, 660, 1.5], [960, 650, 1.3]] });
// 41. "Mateus mostra um rei com medo de uma criança." Herodes sozinho no trono, encolhido, olhando para os lados; o salão grande em volta
PlV(at(41), at(42), { set: (t) => palacioC(t, { trono: 950 }), fim: { ...PALACIO, vig: 1.6 },
  at: (t) => { const m = E.inOut(prog(t, wtp(41, 'medo') - 0.2, wtp(41, 'medo') + 0.2)); return herTrono(t, { pose: { tronco: lerp(-3, -10, m), cab: 8 * m, brN: { to: [lerp(60, 30, m), lerp(-150, -250, m)] } }, rosto: { olhar: [Math.sin(t * 3.4) * 0.9, 0.1], arreg: 0.7 * m, sobr: [lerp(0.7, -0.6, m), 0.8 * m], boca: 'triste' } }); },
  cam: (t, p) => { const c = ULT.he.cab; return [c[0] + 10, lerp(c[1] + 40, 640, E.inOut(p)), lerp(2.5, 1.25, E.inOut(p))]; } });
// 42a. "E mostra quem procurou Jesus de verdade:" os magos longe, no deserto, ao amanhecer
PlV(at(42), T_GENTE, { set: (t) => desertoC(t, { ceu: 'mgCeuAurora', sol: [1250, 650] }),
  at: (t, p, u) => magosAndam(u + 2, 500, { vel: 0.8, vento: 0.5, presente: true }), cam: (t, p) => [ULT.mg1.cab[0] + 60, lerp(660, 680, p), lerp(1.05, 1.3, E.inOut(p))] });
// 42b. "gente que veio de longe e foi até encontrar." eles chegam à porta acesa da casa
PlV(T_GENTE, at(43), { set: (t) => casaForaC(t, { casa: [1380, 1.5], luz: 1, porta: 1, estrela: [1230, 150, 0.6, 0.9], estrelaK: 0.4 }), noite: true,
  at: (t, p, u) => magosAndam(Math.min(u, wtp(42, 'encontrar') + 0.2 - T_GENTE), 520, { vel: 0.85, presente: true, rosto: { olhar: [0.8, 0], boca: 'sorri' } }),
  luz: (t) => luzQ(1380, 800, 520, 0.4 + 0.3 * pop(t, wtp(42, 'encontrar') - 0.1, 0.8)), cam: (t, p) => [lerp(900, 1150, E.inOut(p)), lerp(660, 680, p), lerp(1.25, 1.5, E.inOut(p))] });
// 43. "Se você se sente longe de Deus neste Natal, lembra dos magos." a mãe na janela, de noite; em "lembra", a estrela acende lá fora
PlV(at(43), at(44), { set: (t) => salaC(t, { noite: 1, arvore: 400, janX: 1010, estrela: pop(t, wtp(43, 'lembra') - 0.2, 0.6) }),
  at: (t) => { const k = E.inOut(prog(t, wtp(43, 'lembra') - 0.2, wtp(43, 'lembra') + 0.4)); return maeC({ x: 860, y: 930, pose: { ...POSE.pe, cab: lerp(10, -8, k), brN: { to: [70, -260] } }, rosto: { giro: 0.7, olhar: [0.7, lerp(0.5, -0.7, k)], boca: k > 0.6 ? 'sorri' : 'triste', sobr: [-0.5, 0.5] } }); },
  luz: (t) => luzQ(880, 560, 420, 0.3) + luzQ(1200, 420, 520, 0.5 * pop(t, wtp(43, 'lembra') - 0.2, 0.6)), fim: NOITE, noite: true,
  cam: (t) => { const k = E.inOut(prog(t, wtp(43, 'lembra') - 0.3, at(44))); return [lerp(900, 1010, k), lerp(600, 540, k), lerp(1.9, 1.55, k)]; } });
// 44. "Eles também vieram de longe." os três andando sob a estrela, pequenos no deserto imenso
PlV(at(44), at(45), { set: (t) => desertoNoiteC(t, { estrela: [1180, 60, 0.7, 1] }), noite: true,
  at: (t, p, u) => magosAndam(u + 3, 560, { vel: 0.8, vento: 0.5, rosto: { olhar: [0.7, -0.6], boca: 'sorri' } }), cam: (t, p) => [ULT.mg1.cab[0] + 80, lerp(560, 640, p), lerp(0.95, 1.2, E.inOut(p))] });
// 45. "E encontraram." dentro da casa: os três ajoelhados diante do menino, que estende a mão; segura até a chamada
PlV(at(45), AUDIO_END + 0.2, { set: (t) => casaIntC(t, { janX: 1300 }), fim: QUENTE,
  at: (t) => mariaMenino(t, { menino: { pose: { ...POSE.pe, brN: { to: [70, -170] } }, rosto: { giro: 0.55, olhar: [0.7, 0], boca: 'sorri', abre: 0.3 } } }) + [2, 1, 0].map((i) => magoC(i, { x: 1080 + i * 150, y: 932 + i * 5, dir: -1, semCapa: true, pose: { ...AJOELHA, cab: -6 }, rosto: { giro: 0.65, olhar: [0.7, -0.1], boca: 'sorri', sobr: [-0.3, 0.5] } })).join(''),
  luz: LAMP(840, 720, 640, 0.6), cam: (t, p) => { const m = ULT.me.cab; return [m[0] + 215, lerp(760, 740, E.out(p)), lerp(1.12, 1.3, E.out(p))]; } });


// ====================================================================== planos9.js
// Planos 9: a chamada do app, o cartão final e a lista de efeitos.
// A chamada já gravada (episodios/_epoca/cta-voz) entra no som.py em T_CTA (tempo da narração), tocada a 1,25x como
// a narração. Até "Baixe", o celular com o plano do app (o de stories-2027-constancia); em "Baixe", o cartão abre
// em círculo por cima: logo, "Faça seu plano sob medida", os dois selos oficiais e as linhas de marca.
const T_CTA = AUDIO_END + 0.64;
const CTA_BAIXE = 5.12;                    // "Baixe" no tempos.json da chamada
const T_BAIXE = T_CTA + CTA_BAIXE - 0.12;
function scCelular(t) {
  const T0 = AUDIO_END + 0.2, abre = E.out(prog(t, T_CTA + 2.0, T_CTA + 2.6)), caps = prog(t, T_CTA + 2.4, T_CTA + 3.8) * 3;
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#EAF3FD"/><circle cx="540" cy="800" r="760" fill="url(#jzGlowW)" opacity="0.9"/>`;
  const rot = lerp(-7, -1.5, EZ.over(prog(t, T0, T0 + 0.5))) + Math.sin(t * 1.3) * 0.5;
  s += celularGrande(540, 780, 1.12, telaPlano(t, T0, { abre, caps }), { rot });
  const z = kfe(t, [[T0, 1.4], [T0 + 0.35, 0.98], [T_BAIXE, 1.08]], EZ.snap);
  return out(cam(s, 540, 780, z), { vig: 0.4 });
}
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
  const svg = abre >= 1 ? `<rect width="${W}" height="${H}" fill="${C.paper}"/>` : scCelular(t0 - 0.01).svg + `<circle cx="540" cy="900" r="${f1(1250 * abre)}" fill="${C.paper}"/>`;
  return { svg, html: corpo };
}
const scApp = (t) => cartaoPlano(t, T_BAIXE);
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png'];

const FIM = [{ a: AUDIO_END + 0.2, b: T_BAIXE, f: scCelular, cut: true, dark: false, semCta: true }, { a: T_BAIXE, b: DURATION + 1, f: scApp, end: true, cut: true }];
// ------------------------------------------------------------------ efeitos: [t (narração), 'nome' de assets/sons, volume 0 a 1, duração se for ambiente]
// O instante vem das próprias cenas; o tempos_som.cjs grava a lista em som.json para o som.py.
const SOM = (() => {
  const w = wtp, d = (a, b) => b - a;
  return [
    // o presépio, a Bíblia, a sala
    [0.0, 'grilos', 0.3, at(1)], [w(0, 'três') + 0.05, 'whoosh2', 0.3], [w(0, 'três') + 0.15, 'toque', 0.35],
    [at(1) + 0.1, 'pergaminho', 0.35], [w(1, 'desse') - 0.05, 'pergaminho', 0.5],
    [at(2), 'grilos', 0.4, d(at(2), at(4))], [w(2, 'nem') - 0.05, 'whoosh2', 0.4], [w(2, 'nem') + 0.1, 'toque', 0.3],
    [w(3, 'estrebaria') - 0.05, 'baque', 0.35],
    [at(4), 'lenha', 0.25, d(at(4), T_PORQUE)], [w(4, 'colocou'), 'pano', 0.35],
    [T_PORQUE, 'cidade_manha', 0.25, d(T_PORQUE, at(5))], [w(4, 'lugar'), 'porta', 0.4],
    [at(5), 'comer', 0.35, d(at(5), at(6))], [w(5, 'animais'), 'ovelha', 0.35],
    [at(6), 'pergaminho', 0.35], [w(6, 'texto'), 'toque', 0.3], [w(6, 'boi') + 0.05, 'whoosh2', 0.3], [w(6, 'burrinho') + 0.05, 'whoosh2', 0.3],
    // os magos longe, os pastores, a viagem
    [at(7), 'grilos', 0.35, d(at(7), at(8))], [at(8) + 0.1, 'passos_terra', 0.35],
    [T_CAMPOS, 'grilos', 0.35, d(T_CAMPOS, at(9))], [T_CAMPOS + 0.1, 'brasas', 0.3, d(T_CAMPOS, at(9))], [T_CAMPOS + 0.4, 'ovelha', 0.3],
    [at(9), 'vento_deserto', 0.3, d(at(9), at(10))], [at(9) + 0.2, 'areia_passos', 0.35],
    [at(10), 'grilos', 0.3, d(at(10), T_VIRAM)], [w(10, 'casa') - 0.1, 'whoosh2', 0.35], [T_VIRAM, 'porta', 0.35], [T_VIRAM + 0.1, 'brasas', 0.2, d(T_VIRAM, at(11))],
    [w(11, 'casa') - 0.05, 'toque', 0.4], [w(12, 'menino') - 0.1, 'whoosh2', 0.4], [w(12, 'menino') + 0.2, 'luz_surge', 0.3],
    // quantos, os presentes, as coroas, o Oriente
    [w(13, 'três') - 0.05, 'whoosh2', 0.3], [w(14, 'ouro') - 0.05, 'moeda_cai', 0.45], [w(14, 'incenso') - 0.05, 'toque', 0.4], [w(14, 'mirra') - 0.05, 'potinho_a', 0.4],
    [at(15), 'vento_deserto', 0.3, d(at(15), at(16))], [at(15) + 0.3, 'caminhada_povo', 0.25, d(at(15), at(16))],
    [w(16, 'reis') - 0.05, 'whoosh2', 0.4], [w(16, 'reis') + 0.5, 'moeda_cai', 0.35],
    [at(17), 'grilos', 0.3, d(at(17), at(18))], [w(17, 'oriente') - 0.1, 'luz_surge', 0.4],
    // Herodes
    [at(18), 'tocha', 0.35, d(at(18), at(19))], [w(18, 'herodes') - 0.05, 'tambor', 0.55],
    [w(19, 'mostra') - 0.2, 'trevas_vento', 0.3, d(w(19, 'mostra') - 0.2, at(20))],
    [at(20), 'grilos', 0.3, d(at(20), T_ONDE)], [at(20) + 0.2, 'passos_terra', 0.4],
    [T_ONDE, 'tocha', 0.3, d(T_ONDE, at(21))], [w(20, 'rei') - 0.1, 'luz_surge', 0.3], [w(20, 'estrela') - 0.2, 'whoosh2', 0.3],
    [at(21), 'tocha', 0.3, d(at(21), at(22))], [w(21, 'perturbado') - 0.05, 'tambor', 0.5],
    [at(22), 'multidao', 0.25, d(at(22), at(23))],
    [at(23), 'tocha', 0.3, d(at(23), at(25))], [w(23, 'sacerdotes') - 0.3, 'passos_pedra', 0.35], [w(23, 'mestres') - 0.3, 'passos_pedra', 0.35],
    [at(24), 'pergaminho', 0.5], [w(26, 'endereço') - 0.05, 'baque', 0.4],
    [at(25), 'tocha', 0.3, d(at(25), at(27))],
    [at(27), 'grilos', 0.35, d(at(27), at(28))], [at(27) + 0.1, 'passos_terra', 0.4],
    [at(28), 'brasas', 0.3, d(at(28), T_QUIS)], [at(28) + 0.2, 'pano', 0.35],
    [T_QUIS, 'tocha', 0.3, d(T_QUIS, at(30))], [w(28, 'estrela') - 0.25, 'whoosh2', 0.3], [w(28, 'estrela') - 0.1, 'luz_surge', 0.35],
    // a estrela, a casa, o sonho
    [at(30), 'grilos', 0.35, d(at(30), at(31))], [at(30), 'passos_terra', 0.4], [w(30, 'parar') - 0.1, 'luz_surge', 0.4],
    [w(31, 'júbilo') - 0.05, 'ceu_abre', 0.4],
    [at(32), 'brasas', 0.25, d(at(32), at(33))], [w(32, 'prostramse') - 0.05, 'pano', 0.4], [w(32, 'abrem') - 0.05, 'moedas', 0.4],
    [at(33), 'grilos', 0.35, d(at(33), at(34))], [w(33, 'sonho') - 0.3, 'ceu_abre', 0.45],
    [at(34), 'passaros', 0.3, d(at(34), at(35))], [at(34), 'passos_terra', 0.35],
    [at(35), 'grilos', 0.3, d(at(35), T_PROCURA)], [w(35, 'anjo') - 0.3, 'ceu_abre', 0.45],
    [T_PROCURA, 'tochas_multidao', 0.3, d(T_PROCURA, at(36))], [T_PROCURA + 0.2, 'passos_b', 0.4],
    [at(36), 'grilos', 0.35, d(at(36), at(37))], [at(36), 'passos_terra', 0.4],
    // a fúria
    [at(37), 'trovao', 0.4], [w(37, 'furioso') + 0.1, 'baque', 0.6], [w(37, 'furioso') + 0.1, 'tambor', 0.5],
    [at(38), 'tocha', 0.35, d(at(38), T_BELEM)], [w(38, 'manda') - 0.05, 'slam', 0.55], [w(38, 'manda') + 0.3, 'passos_b', 0.4],
    [T_BELEM, 'vento_a', 0.35, d(T_BELEM, at(39))],
    [w(39, 'dois') - 0.06, 'baque', 0.5], [w(39, 'dois') + 0.28, 'baque', 0.5], [w(39, 'magos') - 0.3, 'whoosh2', 0.3],
    // o fim
    [at(40), 'lenha', 0.2, d(at(40), at(41))],
    [at(41), 'tocha', 0.3, d(at(41), at(42))], [w(41, 'medo') - 0.1, 'coracao', 0.5],
    [at(42), 'vento_deserto', 0.3, d(at(42), T_GENTE)], [T_GENTE, 'grilos', 0.3, d(T_GENTE, at(43))], [w(42, 'encontrar') - 0.1, 'luz_surge', 0.4],
    [at(43), 'lenha', 0.2, d(at(43), at(44))], [w(43, 'lembra') - 0.2, 'luz_surge', 0.35],
    [at(44), 'vento_deserto', 0.3, d(at(44), at(45))], [at(45), 'brasas', 0.25, d(at(45), AUDIO_END + 0.2)],
    // a chamada e o cartão
    [AUDIO_END + 0.2, 'whoosh2', 0.4], [T_CTA + 2.0, 'notificacao', 0.35], [T_BAIXE, 'whoosh2', 0.45], [T_BAIXE + 1.25, 'toque', 0.4], [T_BAIXE + 1.45, 'toque', 0.3],
  ].filter((c) => c[2] > 0.001);
})();


// ====================================================================== linha do tempo
// corte seco entre os planos; o corte entre duas frases cai junto da primeira palavra (0,08 s antes dela)
const CORTE_NA_PALAVRA = 0.17, _ats = SEGS.map((_, i) => at(i));
const _cola = (x) => (_ats.some((v, i) => i > 0 && Math.abs(v - x) < 1e-6) ? x + CORTE_NA_PALAVRA : x);
SHOTS.forEach((c) => { c.a = _cola(c.a); c.b = _cola(c.b); });
SHOTS.sort((x, y) => x.a - y.a);
SHOTS[0].a = 0;
const SCENES = [...SHOTS.map((c) => ({ ...c, cut: true, dark: true, f: (t) => { AGORA = t; return c.f(t); } })), ...FIM];
