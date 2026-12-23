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

// ---------------------------------------------------------------------- planos (cada planos*.js acrescenta os seus)
const SHOTS = [], SONS = [];
const P = (a, b, f, ref = null) => SHOTS.push({ a, b, f, ref });
const som = (t, nome, vol, dur) => SONS.push(dur ? [t, nome, vol, dur] : [t, nome, vol]);

// ====================================================================== planos1.js
// Planos 1: o gigante no vale (frases 0 a 26; 1 Samuel 17:1-11), com o ator de corpo inteiro e o vale em camadas (cine.js).
// Mundo: Israel à esquerda, filisteus à direita. Golias olha para a esquerda. Chão dos atores em y = 930.
const GX1 = 1280;                       // onde o gigante para, no meio do vale
const GRITA = (t, k = 1) => ({ ...GOL_PE, tronco: -3 * k, cab: -7 * k + Math.sin(t * 9) * 0.8, brN: { ang: [18 * k, 96 * k + Math.sin(t * 7) * 5] } });
const rostoG = (t, i, o = {}) => ({ giro: 0.55, abre: voz(t, i, o.a, o.b), boca: 'dentes', sobr: [1, -0.1], olhar: [0.5, 0.1], piscar: piscar(t, 5), ...o.r });
const ISR_F = [[380, 1.18, 2, 0.6, 30], [690, 1.3, 0, 0.7, 44], [1040, 1.2, 1, 0.66, 34], [1370, 1.26, 3, 0.62, 40]];

// 0. "Mandem-me um homem para lutar sozinho comigo." o rosto do gigante, gritando
Pl(0, at(1), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: GX1, s: 1.1, pose: GRITA(t), rosto: rostoG(t, 0) }),
  cam: (t, p) => { const c = noRosto('gl', -40, 30); return [c[0], c[1], lerp(1.75, 2.2, E.out(p)), tremer(t, pw(0, 'sozinho'), 7, 0.5)]; },
}, '1 Samuel 17:8');
// 1. "O grito atravessa o vale inteiro." o vale aberto, o gigante pequeno no meio
Pl(at(1), at(2), {
  set: (t) => valeC(t, {}),
  at: (t) => golC({ x: GX1, s: 0.5, pose: GRITA(t, 0.6), rosto: { giro: 0.6 } }),
  cam: [[1150, 600, 1.12], [700, 560, 0.86]], ez: E.out,
});
// 2. "Quem grita é um gigante de quase três metros, coberto de bronze." dos pés ao capacete
Pl(at(2), at(3), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: GX1, s: 1.1, rosto: { giro: 0.55, sobr: [0.9, 0], piscar: piscar(t, 5) } }),
  cam: (t, p) => { const k = E.inOut(prog(t, at(2), pw(2, 'coberto') + 0.3)); return [GX1 - 70, lerp(840, 330, k), lerp(1.9, 1.55, k)]; }, pp: 4,
}, '1 Samuel 17:4');
// 3. "Do outro lado, um exército inteiro fica parado."
Pl(at(3), at(4), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => fileiraIsr(t, ISR_F, { medo: 0.45 }),
  cam: [[620, 560, 1.32], [1000, 560, 1.32]], ez: (x) => x,
});
// 4. "Ninguém se mexe." um rosto só: os olhos procuram, ele engole em seco
Pl(at(4), at(5), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => fileiraIsr(t, [ISR_F[1]], { medo: 0.7, olhar: [lerp(0.9, -0.5, E.inOut(prog(t, at(4) + 0.3, at(4) + 0.9))), 0.1], rosto: { piscar: 0 } }),
  cam: (t, p) => { const c = noRosto('si0', 30, 40); return [c[0], c[1], lerp(2.5, 2.7, p)]; },
});
// 5. "Já faz quarenta dias." o sol atravessa o céu duas vezes sobre o vale parado
Pl(at(5), at(6), {
  set: (t, p) => { const u = (p * 2) % 1; return valeC(t, { sol: [lerp(200, 1750, u), 330 - Math.sin(u * Math.PI) * 190], ceu: 'dcCeu' }); },
  at: (t) => golC({ x: GX1, s: 0.5, rosto: { giro: 0.6 } }),
  cam: [[960, 560, 0.9], [960, 560, 0.96]], ez: (x) => x,
  fim: (t, p) => { const u = (p * 2) % 1, h = Math.pow(Math.abs(u - 0.5) * 2, 2); return { tom: '#F08A3C', tomOp: 0.1 + h * 0.5, sol: [lerp(200, 1750, u), 330 - Math.sin(u * Math.PI) * 190, 900, 0.4] }; },
}, '1 Samuel 17:16');
// 6. "Quarenta dias que ele aparece, de manhã e de tarde, e grita a mesma coisa." o mesmo quadro, de manhã e de tarde
const T6T = pw(6, 'tarde') - 0.25;
Pl(at(6), T6T, {
  set: (t) => valeC(t, { sol: [420, 300] }),
  at: (t, p, u) => { const ph = u * F_GOL, x = 1700 - ph * porCiclo(108, 0.8, 0.58); return golC({ x, s: 0.8, pose: GOL_ANDA(ph), rosto: { giro: 0.6 } }); },
  cam: (t, p) => [ULT.gl.cab[0] - 200, 590, 1.2], fim: { sol: [420, 300, 900, 0.4] },
});
Pl(T6T, at(7), {
  set: (t) => valeC(t, { ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t) => golC({ x: 1320, s: 0.8, pose: GRITA(t), rosto: rostoG(t, 6, { a: pw(6, 'grita') - 0.1 }) }),
  cam: [[1180, 590, 1.2], [1140, 580, 1.3]], fim: { sol: [1560, 420, 900, 0.5], tom: '#F08A3C', tomOp: 0.34 },
});
// 7. "E, em quarenta dias, ninguém teve coragem de ir." os soldados baixam os olhos
Pl(at(7), at(8), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false, ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t, p) => { const k = E.inOut(prog(t, pw(7, 'ninguém') - 0.2, pw(7, 'coragem') + 0.3)); return fileiraIsr(t, ISR_F.slice(0, 3), { medo: 0.35, olhar: [lerp(0.6, 0.1, k), lerp(0, 0.9, k)], cab: k * 13, rosto: { boca: 'triste', arreg: 0 } }); },
  cam: [[640, 540, 1.5], [700, 560, 1.72]], fim: { sol: [1560, 420, 900, 0.5], tom: '#F08A3C', tomOp: 0.34 },
});
// 8. "Os filisteus estavam acampados numa colina."
Pl(at(8), at(9), { set: (t) => valeC(t, {}), cam: [[1800, 500, 1.25], [2150, 470, 1.42]], ez: E.out }, '1 Samuel 17:3');
// 9. "Israel, em outra."
Pl(at(9), at(10), { set: (t) => valeC(t, {}), cam: [[150, 500, 1.25], [-200, 470, 1.42]], ez: E.out });
// 10. "E, no meio, o vale de Elá." desce para o fundo do vale e abre
Pl(at(10), at(11), { set: (t) => valeC(t, {}), cam: [[960, 760, 1.5], [960, 560, 0.84]], ez: E.out, pp: 5 });
// 11. "Do acampamento filisteu sai um guerreiro chamado Golias, da cidade de Gate." ele desce a colina e vem
const F_GOL = 0.62;
Pl(at(11), at(12), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * F_GOL, x = 2050 - ph * porCiclo(108, 0.95, 0.58); return golC({ x, s: 0.95, pose: GOL_ANDA(ph), rosto: { giro: 0.6, sobr: [0.9, 0] } }); },
  cam: (t, p) => [ULT.gl.cab[0] - lerp(60, 200, p), lerp(640, 600, p), lerp(1.34, 1.12, E.inOut(p))], pp: 6,
}, '1 Samuel 17:4');
// 12. "Dois metros e noventa centímetros de altura." ao lado do escudeiro, que bate no peito dele
Pl(at(12), at(13), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55, piscar: piscar(t, 5) } }) + escudeiroC({ x: 800, y: 950, s: 1.0, dir: -1, rosto: { giro: 0.6, piscar: piscar(t, 2) } }),
  cam: (t, p) => { const k = E.inOut(prog(t, at(12) + 0.2, at(13) - 0.3)); return [1010, lerp(700, 480, k), lerp(1.5, 1.28, k)]; },
});
// 13. "Capacete de bronze."
Pl(at(13), at(14), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55, piscar: piscar(t, 5), olhar: [0.5, 0] } }),
  cam: (t, p) => { const c = noRosto('gl', -20, -40); return [c[0], c[1], lerp(2.9, 3.15, p)]; },
}, '1 Samuel 17:5');
// 14. "Uma couraça de escamas de bronze que pesava sessenta quilos."
Pl(at(14), at(15), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, pose: { ...GOL_PE, tronco: Math.sin(t * 1.6) * 0.8 }, rosto: { giro: 0.55 } }),
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] - 20, c[1] + lerp(-30, 40, p), lerp(2.7, 2.45, p)]; },
}, '1 Samuel 17:5');
// 15. "Caneleiras de bronze, e um dardo pendurado nas costas." das pernas ao dardo
const T15D = pw(15, 'dardo') - 0.35;
Pl(at(15), T15D, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55 } }),
  cam: [[1150, 820, 2.5], [1190, 800, 2.7]], pp: 4,
}, '1 Samuel 17:6');
Pl(T15D, at(16), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55 } }),
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] + lerp(130, 170, p), c[1] - lerp(60, 110, p), 2.3]; },
});
// 16. "A lança dele tinha uma ponta de ferro de sete quilos e duzentos gramas." sobe pelo cabo até a ponta
Pl(at(16), at(17), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55 } }),
  cam: (t, p) => { const m = ULT.gl.maoT, k = E.inOut(prog(t, at(16) + 0.1, pw(16, 'ferro') + 0.2)); return [m[0] - 10, lerp(m[1] + 60, m[1] - 490, k), lerp(2.3, 2.9, k)]; },
}, '1 Samuel 17:7');
// 17. "E, na frente dele, ia o escudeiro." os dois andando
Pl(at(17), at(18), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = 0.2 + u * F_GOL, x = 1700 - (ph - 0.2) * porCiclo(108, 0.9, 0.58), ph2 = u * 1.05; return golC({ x, s: 0.9, pose: GOL_ANDA(ph), rosto: { giro: 0.6 } }) + escudeiroC({ x: x - 430, y: 950, s: 0.9, dir: -1, pose: { ...passo(ph2, { S: 56 }), brN: { to: [70, -250] }, brT: { to: [84, -210] } }, rosto: { giro: 0.6 } }); },
  cam: (t, p) => [ULT.gl.cab[0] - 330, 640, 1.3], pp: 5,
}, '1 Samuel 17:7');
// 18. "Golias para diante das tropas de Israel e grita:" o vale aberto, ele para; Israel na colina
Pl(at(18), at(19), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const k = E.out(prog(t, at(18), pw(18, 'para') + 0.5)), ph = k * 1.0, x = 1560 - ph * porCiclo(108, 0.62, 0.58); return golC({ x, s: 0.62, pose: mixPose(GOL_ANDA(ph), GOL_PE, E.inOut(prog(t, pw(18, 'para') + 0.2, pw(18, 'para') + 0.7))), rosto: { giro: 0.6 } }); },
  cam: [[900, 590, 1.0], [760, 570, 0.9]],
}, '1 Samuel 17:8');
// 19. "Por que vocês estão se posicionando para a batalha? Escolham um homem para lutar comigo."
const T19E = pw(19, 'escolham') - 0.2;
Pl(at(19), T19E, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: GX1, s: 1.0, pose: { ...GOL_PE, tronco: -2, brN: { ang: [30 + Math.sin(t * 5) * 6, 70 + Math.sin(t * 5 + 1) * 10] } }, rosto: rostoG(t, 19) }),
  cam: (t, p) => { const c = noRosto('gl', -90, 110); return [c[0], c[1], lerp(1.5, 1.62, p)]; },
}, '1 Samuel 17:8');
Pl(T19E, at(20), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = E.out(prog(t, T19E, T19E + 0.35)); return golC({ x: GX1, s: 1.0, pose: { ...GOL_PE, tronco: lerp(-2, 4, k), brN: { ang: [lerp(30, 78, k), lerp(70, 84, k)] } }, rosto: rostoG(t, 19, { r: { giro: 0.62 } }) }); },
  cam: (t, p) => { const c = noRosto('gl', -40, 40); return [c[0], c[1], lerp(2.05, 2.3, E.out(p))]; },
});
// 20. "Se ele puder lutar e matar-me, nós seremos seus escravos; todavia, se eu o vencer e o matar, vocês serão nossos escravos e nos servirão."
const T20T = pw(20, 'todavia') - 0.25, T20V = pw(20, 'vocês') - 0.2;
Pl(at(20), T20T, {
  set: (t) => valeC(t, {}),
  at: (t) => golC({ x: GX1, s: 0.95, pose: { ...GOL_PE, tronco: -1, brN: { ang: [-20 + Math.sin(t * 4) * 5, 100 + Math.sin(t * 4) * 8] } }, rosto: rostoG(t, 20) }),
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] - 130, c[1] - 30, lerp(1.2, 1.3, p)]; }, pp: 6,
}, '1 Samuel 17:9');
Pl(T20T, T20V, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: GX1, s: 1.0, pose: { ...GOL_PE, tronco: 3, cab: 4 }, rosto: rostoG(t, 20, { r: { sobr: [1, -0.3], giro: 0.5 } }) }),
  cam: (t, p) => { const c = noRosto('gl', -30, 36); return [c[0], c[1], lerp(2.4, 2.75, p)]; },
});
Pl(T20V, at(21), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => fileiraIsr(t, ISR_F, { medo: 0.75, recuo: 0 }),
  cam: [[900, 560, 1.42], [820, 560, 1.55]],
});
// 21. "Eu desafio hoje as tropas de Israel!" levanta a lança
Pl(at(21), at(22), {
  set: (t) => valeC(t, {}),
  at: (t) => { const k = EZ.over(prog(t, pw(21, 'desafio') - 0.15, pw(21, 'desafio') + 0.25)); return golC({ x: GX1, s: 1.0, pose: { ...GOL_PE, tronco: -4 * k, cab: -6 * k, brT: { to: [lerp(120, 60, k), lerp(-330, -560, k)] }, brN: { ang: [lerp(-4, -30, k), lerp(16, 60, k)] } }, rosto: rostoG(t, 21) }); },
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] - 60, c[1] - 90, lerp(1.25, 1.12, E.out(p)), tremer(t, pw(21, 'desafio') + 0.2, 10, 0.5)]; }, pp: 4,
}, '1 Samuel 17:10');
// 22. "Do lado de Israel, o rei Saul ouve." na frente da tenda
const SAUL_OUVE = { ...POSE.firme, brN: { ang: [6, 20] }, brT: { ang: [-4, 12] } };
Pl(at(22), at(23), {
  set: (t) => campoC(t, { rei: [1500, 1.2] }),
  at: (t) => saulC({ x: 900, y: 930, s: 1.0, pose: SAUL_OUVE, rosto: { giro: 0.6, olhar: [0.7, 0], piscar: piscar(t, 7), sobr: [-0.2, 0.2] } }),
  cam: (t, p) => { const c = ULT.sa.peito; return [c[0] + 120, c[1] - 30, lerp(1.25, 1.4, E.out(p))]; },
}, '1 Samuel 17:11');
// 23 e 24. "O homem mais alto de todo o povo. Os mais altos de Israel batiam nos ombros dele." (1 Samuel 9:2)
const SAUL_E2 = (t, o = {}) => saulC({ x: 960, y: 930, s: 1.06, pose: SAUL_OUVE, rosto: { giro: 0.6, olhar: [0.7, 0], piscar: piscar(t, 7) } }) +
  soldadoIsrC({ x: 650, y: 940, s: 1.06, alt: 0.9, pose: POSE.firme, propT: lancaS, propAtras: true, rosto: { giro: 0.5, olhar: [0.6, -0.4 * (o.olha || 0)], piscar: piscar(t, 2) } }, 0) +
  soldadoIsrC({ x: 1290, y: 944, s: 1.06, alt: 0.92, dir: -1, pose: POSE.firme, propT: lancaS, propAtras: true, rosto: { giro: 0.5, olhar: [0.6, -0.4 * (o.olha || 0)], piscar: piscar(t, 4) } }, 1);
Pl(at(23), at(24), {
  set: (t) => campoC(t, { foco: 'perto' }), at: (t) => SAUL_E2(t),
  cam: (t, p) => { const k = E.inOut(p); return [960, lerp(760, 520, k), lerp(1.5, 1.3, k)]; },
}, '1 Samuel 9:2');
Pl(at(24), at(25), {
  set: (t) => campoC(t, { foco: 'perto' }), at: (t, p) => SAUL_E2(t, { olha: E.out(prog(t, at(24), at(24) + 0.5)) }),
  cam: [[960, 470, 1.75], [960, 450, 1.95]],
}, '1 Samuel 9:2');
// 25. "Mas, quando ouve as palavras do filisteu, Saul fica atônito e apavorado." o rosto do rei
Pl(at(25), at(26), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = E.inOut(prog(t, pw(25, 'saul') - 0.3, pw(25, 'atônito') + 0.3)), tre = k * Math.sin(t * 34) * 1.6; return saulC({ x: 960 + tre, y: 930, s: 1.06, pose: { ...SAUL_OUVE, tronco: -4 * k, cab: 3 * k, brN: { ang: [6 - k * 16, 20 + k * 60] } }, rosto: { giro: 0.55, olhar: [0.7, 0], arreg: k * 0.95, sobr: [-0.6 * k, 0.8 * k], boca: k > 0.4 ? 'o' : 'reta', abre: k * 0.22, piscar: k < 0.3 ? piscar(t, 7) : 0 } }); },
  cam: (t, p) => { const c = noRosto('sa', 20, 30); return [c[0], c[1], lerp(2.0, 2.6, E.inOut(p))]; },
}, '1 Samuel 17:11');
// 26. "E todo o exército com ele." a fileira dá um passo para trás
Pl(at(26), at(27), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => fileiraIsr(t, ISR_F, { medo: 0.9, recuo: E.out(prog(t, at(26) + 0.2, at(26) + 0.9)) }),
  cam: [[860, 560, 1.36], [800, 570, 1.24]],
}, '1 Samuel 17:11');


// ====================================================================== planos2.js
// Planos 2: Belém e a unção (frases 27 a 40; 1 Samuel 16:1-13 e 17:12-15).
const SOLB = [420, 230, 900, 0.4];
const REB = [[300, 960, 0.62, 1], [520, 1000, 0.7, -1], [1380, 980, 0.66, -1], [1600, 940, 0.56, 1], [1150, 1010, 0.6, 1]];
const cajadoD = cajadoC({ ang: 4, emb: 150, cima: 190 });
const DAVI_CAJ = { ...POSE.pe, brN: { to: [70, -190] }, brT: { ang: [-6, 10] } };
const daviPastor = (t, o = {}) => daviC({ x: 900, y: 930, s: 1.1, pose: DAVI_CAJ, propN: cajadoD, vento: 0.3 + Math.sin(t * 1.4) * 0.15, rosto: { giro: 0.5, piscar: piscar(t, 3), boca: 'sorri', olhar: [0.4, 0] }, ...o });
const bordaoS = bordaoC(170, 170);
const SAM_PE = { ...POSE.pe, brN: { to: [66, -200] }, brT: { ang: [-4, 10] } };
const samuel = (t, o = {}) => samuelC({ x: 700, y: 930, s: 1.08, pose: SAM_PE, propN: bordaoS, rosto: { giro: 0.6, piscar: piscar(t, 6), olhar: [0.6, 0] }, ...o });
const eliabeCasa = (t, o = {}) => eliabeC({ x: 1180, y: 930, s: 1.1, dir: -1, tipo: 'tunica', extra: { cabeca: '' }, pose: { ...POSE.firme, tronco: -2 }, rosto: { giro: 0.55, piscar: piscar(t, 2), sobr: [0.3, 0], olhar: [0.5, 0] }, ...o });

// 27. "Longe dali, em Belém, um velho chamado Jessé tinha oito filhos."
const T27J = pw(27, 'um') - 0.3;
Pl(at(27), T27J, { set: (t) => belemC(t, {}), at: (t) => rebanho(t, REB.slice(0, 3)), cam: [[700, 600, 1.0], [1250, 520, 1.5]], ez: E.inOut, fim: { sol: SOLB } }, '1 Samuel 17:12');
Pl(T27J, at(28), {
  set: (t) => casaC(t, {}),
  meio: (t) => { let s = ''; for (let i = 0; i < 7; i++) s += irmaoC({ x: 1040 + i * 150, y: 900, s: 0.82 - (i % 2) * 0.03, dir: -1, rosto: { giro: 0.5, piscar: piscar(t, i) } }, i); return s; }, meioF: null,
  at: (t) => jesseC({ x: 620, y: 940, s: 1.12, pose: { ...POSE.pe, brN: { to: [64, -190] } }, propN: bordaoS, rosto: { giro: 0.5, piscar: piscar(t, 6), boca: 'sorri' } }),
  cam: (t, p) => { const k = E.inOut(prog(t, pw(27, 'oito') - 0.5, pw(27, 'oito') + 0.4)); return [lerp(700, 1120, k), lerp(600, 580, k), lerp(1.55, 0.98, k)]; }, fim: { sol: SOLB },
}, '1 Samuel 17:12');
// 28. "Os três mais velhos estavam no exército de Saul."
Pl(at(28), at(29), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { let s = ''; [[0, 1.06], [1, 1.0], [2, 0.98]].forEach(([i, k], n) => { const ph = u * 0.95 + n * 0.33, x = 500 + n * 330 + u * 110; s += (n === 0 ? eliabeC : (o) => soldadoIsrC(o, i + 2))({ x, y: 930 + n * 8, s: k * 1.05, pose: { ...passo(ph), brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.7, piscar: piscar(t, n) } }); }); return s; },
  cam: (t, p, u) => [900 + u * 110, 590, 1.25],
}, '1 Samuel 17:13');
// 29. "O mais novo ficava com as ovelhas do pai."
Pl(at(29), at(30), { set: (t) => belemC(t, {}), at: (t) => rebanho(t, REB) + daviPastor(t, { s: 0.8 }), cam: [[960, 640, 1.05], [930, 640, 1.22]], fim: { sol: SOLB } }, '1 Samuel 17:15');
// 30. "O nome dele era Davi."
Pl(at(30), at(31), { set: (t) => belemC(t, { foco: 'perto' }), at: (t) => rebanho(t, REB.slice(0, 2)) + daviPastor(t), cam: (t, p) => { const c = ULT.dv.peito; return [c[0] + 40, c[1] - 40, lerp(1.5, 1.7, E.out(p))]; }, fim: { sol: SOLB } });
// 31. "Um rapaz ruivo, de belos olhos e boa aparência." o rosto
Pl(at(31), at(32), {
  set: (t) => belemC(t, { foco: 'perto' }),
  at: (t) => daviPastor(t, { rosto: { giro: lerp(0.5, 0.3, E.inOut(prog(t, at(31), pw(31, 'olhos')))), piscar: piscar(t, 3), boca: 'sorri', olhar: [0.3, 0] } }),
  cam: (t, p) => { const c = noRosto('dv', 10, 30); return [c[0], c[1], lerp(2.5, 2.9, p)]; }, fim: { sol: SOLB },
}, '1 Samuel 16:12');
// 32. "Um tempo antes, o profeta Samuel tinha ido até a casa de Jessé." (tom de lembrança: fim de tarde)
const TARDE = { sol: [380, 300, 900, 0.5], tom: '#F0A050', tomOp: 0.26 };
Pl(at(32), at(33), {
  set: (t) => casaC(t, { sol: [380, 300] }),
  at: (t, p, u) => { const ph = u * 0.8, x = 300 + ph * porCiclo(62, 1.0, 0.58); return samuel(t, { x, s: 1.0, pose: { ...passo(ph), brN: { to: [66, -200] } } }); },
  cam: (t, p) => [ULT.sm.cab[0] + 330, 600, lerp(1.22, 1.1, p)], fim: TARDE,
}, '1 Samuel 16:4');
// 33. "Viu o filho mais velho, Eliabe, e pensou que era ele o escolhido."
Pl(at(33), at(34), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  at: (t) => { const k = E.out(prog(t, pw(33, 'eliabe') - 0.2, pw(33, 'eliabe') + 0.4)); return samuel(t, { rosto: { giro: 0.6, olhar: [0.7, -0.5 * k], sobr: [-0.3 * k, 0.7 * k], boca: k > 0.5 ? 'sorri' : 'reta', piscar: piscar(t, 6) }, pose: { ...SAM_PE, cab: -6 * k } }) + eliabeCasa(t); },
  cam: (t, p) => { const k = E.inOut(prog(t, pw(33, 'eliabe') - 0.3, pw(33, 'eliabe') + 0.5)); return [lerp(820, 1040, k), lerp(560, 500, k), lerp(1.4, 1.6, k)]; }, fim: TARDE,
}, '1 Samuel 16:6');
// 34. "E Deus disse a Samuel: 'O homem vê a aparência, mas o Senhor vê o coração.'" Samuel olha para cima; a luz desce
Pl(at(34), at(35), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  at: (t) => { const k = E.inOut(prog(t, at(34), pw(34, 'samuel') + 0.3)); return samuel(t, { x: 900, rosto: { giro: 0.5, olhar: [0.3, -0.9 * k], sobr: [-0.3, 0.5 * k], piscar: piscar(t, 6) }, pose: { ...SAM_PE, cab: -12 * k } }); },
  cam: (t, p) => { const c = noRosto('sm', 0, 60); return [c[0], c[1], lerp(1.9, 2.3, E.inOut(p))]; },
  por: (t, p) => `<path d="M 700 -40 L 1220 -40 L 1500 1120 L 420 1120 Z" fill="#FFF3CC" opacity="${r3(0.3 * E.inOut(prog(t, pw(34, 'samuel'), pw(34, 'coração'))))}" filter="url(#dcBlur22)" style="mix-blend-mode:screen"/>`,
  fim: TARDE,
}, '1 Samuel 16:7');
// 35. "Jessé foi trazendo os filhos, um por um." passam diante de Samuel
Pl(at(35), at(36), {
  set: (t) => casaC(t, { sol: [380, 300] }),
  at: (t, p, u) => { let s = samuel(t, { x: 560, rosto: { giro: 0.6, olhar: [0.7, 0], piscar: piscar(t, 6) } }); for (let i = 0; i < 4; i++) { const ph = u * 0.9 + i * 0.4, x = 1900 + i * 300 - (u + 1.2) * 330; s += irmaoC({ x, y: 936, s: 1.04, dir: -1, pose: passo(ph), rosto: { giro: 0.7, piscar: piscar(t, i) } }, i + 1); } return s + jesseC({ x: 1560, y: 950, s: 1.06, dir: -1, pose: { ...POSE.pe, brN: { ang: [50, 80] } }, rosto: { giro: 0.6, piscar: piscar(t, 1) } }); },
  cam: [[1000, 590, 1.12], [960, 590, 1.2]], fim: TARDE,
}, '1 Samuel 16:10');
// 36. "E nenhum deles era o escolhido." Samuel balança a cabeça
Pl(at(36), at(37), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  at: (t, p, u) => samuel(t, { x: 900, rosto: { giro: clamp(0.55 + Math.sin(u * 7.5) * 0.3 * (1 - p * 0.4)), boca: 'triste', sobr: [-0.3, 0.2], olhar: [0.4, 0.3], piscar: piscar(t, 6) } }),
  cam: (t, p) => { const c = noRosto('sm', 0, 50); return [c[0], c[1], lerp(2.1, 2.25, p)]; }, fim: TARDE,
}, '1 Samuel 16:10');
// 37. "Até que mandaram buscar o caçula, que estava no campo com as ovelhas." Davi vem correndo do pasto
Pl(at(37), at(38), {
  set: (t) => belemC(t, { ceu: 'dcCeuTarde', sol: [380, 330] }),
  at: (t, p, u) => { const ph = u * 2.3, x = 200 + ph * porCiclo(118, 0.9, 0.36) * 0.8; return rebanho(t, [[-200, 980, 0.6, 1], [80, 1000, 0.66, 1], [-460, 950, 0.56, 1]].map(([a, b, c, d]) => [a + u * 20, b, c, d])) + daviC({ x, y: 930, s: 0.9, pose: { ...passo(ph, { corre: true }), brN: { to: [80, -200] } }, propN: cajadoD, vento: 1, rosto: { giro: 0.75, boca: 'sorri', abre: 0.2 } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 150, 620, 1.2], pp: 6, fim: TARDE,
}, '1 Samuel 16:11');
// 38. "Samuel pegou o chifre cheio de óleo e ungiu Davi ali mesmo, na frente dos irmãos."
const chifreC = (derrama) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(lerp(-20, 115, derrama))})"><path d="M -16 6 C -30 -40 -10 -90 34 -112 C 20 -76 22 -40 18 6 Z" fill="#E9DDBF" ${stk(5)}/><path d="M -17 4 L 19 4" stroke="#8A6440" stroke-width="9" stroke-linecap="round"/></g>`;
const T38U = pw(38, 'ungiu') - 0.3;
Pl(at(38), at(39), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  meio: (t) => { let s = ''; for (let i = 0; i < 5; i++) s += irmaoC({ x: 300 + i * 330, y: 900, s: 0.86, dir: i < 3 ? 1 : -1, rosto: { giro: 0.4, piscar: piscar(t, i), sobr: [-0.2, 0.5], olhar: [i < 3 ? 0.6 : 0.6, 0] } }, i); return s; },
  at: (t) => { const k = E.inOut(prog(t, at(38) + 0.2, T38U)), d = E.inOut(prog(t, T38U, T38U + 0.5)), ajo = E.inOut(prog(t, at(38), at(38) + 0.6));
    const oleo = d > 0.6 ? `<path d="M ${f1(ULT.sm ? ULT.sm.maoN[0] + 34 : 0)} ${f1(ULT.sm ? ULT.sm.maoN[1] + 20 : 0)} q 6 40 0 ${f1(70 * prog(t, T38U + 0.3, T38U + 0.6))}" fill="none" stroke="#F2C24A" stroke-width="8" stroke-linecap="round" opacity="${r3(1 - prog(t, T38U + 1.6, T38U + 2.2))}"/>` : '';
    const dv = daviC({ x: 1040, y: 930, s: 1.08, dir: -1, bolsa: false, pose: { ...POSE.pe, quadril: [0, 60 * ajo], tronco: 6 * ajo, cab: 8 * d, peN: [-70, 0, 0], peT: [50, 0, 0], brN: { ang: [10, 30] }, brT: { ang: [0, 20] } }, rosto: { giro: 0.6, piscar: Math.max(d, piscar(t, 3)), boca: 'reta' } });
    return dv + samuel(t, { x: 760, pose: { ...POSE.pe, tronco: 4 * k, brN: { to: [lerp(60, 150, k), lerp(-200, -420, k)] }, brT: { ang: [-4, 10] } }, propN: chifreC(d), rosto: { giro: 0.65, olhar: [0.6, 0.3], boca: 'sorri', piscar: piscar(t, 6) } }) + oleo; },
  cam: (t, p) => [900, lerp(600, 540, E.inOut(p)), lerp(1.35, 1.6, E.inOut(p))], fim: TARDE,
}, '1 Samuel 16:13');
// 39. "E, a partir daquele dia, o Espírito do Senhor veio sobre ele." o rosto de Davi, a luz de cima, o vento
Pl(at(39), at(40), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  at: (t, p) => { const k = E.inOut(prog(t, pw(39, 'espírito') - 0.4, pw(39, 'veio') + 0.3)); return daviC({ x: 960, y: 930, s: 1.1, bolsa: false, vento: k * (0.8 + Math.sin(t * 5) * 0.2), pose: { ...POSE.pe, cab: -8 * k, tronco: 2 - 3 * k }, rosto: { giro: 0.35, piscar: k > 0.2 && k < 0.98 ? 1 : 0, olhar: [0.2, -0.6], boca: 'sorri' } }); },
  cam: (t, p) => { const c = noRosto('dv', 0, 40); return [c[0], c[1], lerp(2.0, 2.5, E.inOut(p))]; },
  por: (t, p) => `<path d="M 640 -40 L 1280 -40 L 1560 1120 L 360 1120 Z" fill="#FFF3CC" opacity="${r3(0.42 * E.inOut(prog(t, pw(39, 'espírito') - 0.4, pw(39, 'veio') + 0.3)))}" filter="url(#dcBlur22)" style="mix-blend-mode:screen"/>`,
  fim: TARDE,
}, '1 Samuel 16:13');
// 40. "Mas Davi voltou pras ovelhas." o pasto no fim da tarde; ele anda no meio do rebanho
Pl(at(40), at(41), {
  set: (t) => belemC(t, { ceu: 'dcCeuTarde', sol: [1500, 400] }),
  at: (t, p, u) => { const ph = u * 0.9, x = 600 + ph * porCiclo(62, 0.78, 0.58); return rebanho(t, REB) + daviC({ x, y: 930, s: 0.78, pose: { ...passo(ph), brN: { to: [70, -190] } }, propN: cajadoD, rosto: { giro: 0.8 } }); },
  cam: [[900, 620, 1.2], [1000, 600, 0.98]], ez: E.out, fim: { sol: [1500, 400, 900, 0.55], tom: '#F08A3C', tomOp: 0.36 },
}, '1 Samuel 17:15');


// ====================================================================== planos3.js
// Planos 3: a carga, o acampamento e os irmãos (frases 41 a 60; 1 Samuel 17:17-31).
const sacoC = ({ CH, HIP }) => `<path d="M ${f1(CH[0] - 30)} ${f1(CH[1] + 6)} C ${f1(CH[0] - 120)} ${f1(CH[1] - 10)} ${f1(CH[0] - 140)} ${f1(CH[1] + 130)} ${f1(CH[0] - 70)} ${f1(CH[1] + 150)} C ${f1(CH[0] - 20)} ${f1(CH[1] + 150)} ${f1(CH[0] - 10)} ${f1(CH[1] + 60)} ${f1(CH[0] - 30)} ${f1(CH[1] + 6)} Z" fill="#B89A6A" ${stk(6)}/><path d="M ${f1(CH[0] - 96)} ${f1(CH[1] + 40)} q 30 30 60 6" fill="none" stroke="#8A6E44" stroke-width="5" stroke-linecap="round"/>`;
const COM_SACO = { brN: { to: [10, -310] } };          // a mão segura a boca do saco no ombro
const daviSaco = (o) => daviC({ y: 930, extra: { costas: sacoC }, ...o, pose: { ...(o.pose || POSE.pe), ...COM_SACO } });
const MADRUG = { sol: [1650, 520, 900, 0.5], tom: '#5878B8', tomOp: 0.4, vig: 1 };
const jesseP = (t, o = {}) => jesseC({ x: 640, y: 936, s: 1.1, pose: { ...POSE.pe, brN: { to: [64, -190] } }, propN: bordaoS, rosto: { giro: 0.6, piscar: piscar(t, 6), olhar: [0.6, 0.2] }, ...o });
const daviOuve = (t, o = {}) => daviC({ x: 1080, y: 930, s: 1.08, dir: -1, rosto: { giro: 0.55, piscar: piscar(t, 3), olhar: [0.6, -0.3] }, ...o });

// 41. "Um dia, Jessé chama o filho mais novo."
Pl(at(41), at(42), {
  set: (t) => casaC(t, {}),
  at: (t, p, u) => { const k = E.out(prog(t, at(41) + 0.2, at(41) + 0.7)), ph = u * 1.0, x = Math.max(1080, 1750 - ph * porCiclo(62, 1.08, 0.58)), chegou = x <= 1081; return jesseP(t, { pose: { ...POSE.pe, brN: { to: [64, -190] }, brT: { ang: [60 * k + Math.sin(t * 6) * 8 * k, 120 * k] } }, rosto: { giro: 0.6, abre: 0.3 * k * (1 - prog(t, at(41) + 1.2, at(41) + 1.5)), piscar: piscar(t, 6) } }) + daviOuve(t, { x, pose: chegou ? POSE.pe : passo(ph) }); },
  cam: [[900, 590, 1.15], [860, 580, 1.25]], fim: { sol: SOLB },
}, '1 Samuel 17:17');
// 42. "Pegue uma arroba de grãos tostados e dez pães e leve-os rapidamente para seus irmãos no acampamento."
Pl(at(42), at(43), {
  set: (t) => casaC(t, { foco: 'perto' }),
  at: (t) => jesseP(t, { pose: { ...POSE.pe, tronco: 3, brN: { to: [64, -190] }, brT: { ang: [50 + Math.sin(t * 3.2) * 10, 95 + Math.sin(t * 3.2 + 1) * 14] } }, rosto: { giro: 0.6, abre: voz(t, 42), olhar: [0.6, 0.2], piscar: piscar(t, 6) } }) + daviOuve(t),
  cam: (t, p) => { const c = noRosto('je', 150, 70); return [c[0], c[1], lerp(1.5, 1.62, p)]; }, fim: { sol: SOLB },
}, '1 Samuel 17:17');
// 43. "Leve também estes dez queijos ao comandante da unidade deles. Veja como estão seus irmãos." o rosto do pai
Pl(at(43), at(44), {
  set: (t) => casaC(t, { foco: 'perto' }),
  at: (t) => { const k = E.inOut(prog(t, pw(43, 'veja') - 0.3, pw(43, 'veja') + 0.3)); return jesseP(t, { rosto: { giro: 0.5, abre: voz(t, 43), olhar: [0.5, 0.2], sobr: [-0.5 * k, 0.5 * k], piscar: piscar(t, 6) } }); },
  cam: (t, p) => { const c = noRosto('je', 30, 50); return [c[0], c[1], lerp(2.2, 2.5, p)]; }, fim: { sol: SOLB },
}, '1 Samuel 17:18');
// 44. "Davi levanta de madrugada, deixa o rebanho com outro pastor e parte."
Pl(at(44), at(45), {
  set: (t) => belemC(t, { ceu: 'dcCeuTarde', sol: [1650, 520] }),
  at: (t, p, u) => { const ph = u * 0.95, x = 760 + ph * porCiclo(62, 0.92, 0.58); return rebanho(t, [[200, 990, 0.62, 1], [420, 950, 0.56, 1], [20, 950, 0.58, -1]]) + pastorC({ x: 560, y: 936, s: 0.95, pose: { ...POSE.pe, brN: { to: [66, -200] }, brT: { ang: [140 + Math.sin(t * 5) * 14, 170] } }, propN: bordaoS, rosto: { giro: 0.7, boca: 'sorri' } }) + daviSaco({ x, s: 0.92, pose: passo(ph), rosto: { giro: 0.8 } }); },
  cam: (t, p) => [lerp(900, 1100, p), 610, lerp(1.2, 1.05, p)], fim: MADRUG, pp: 6,
}, '1 Samuel 17:20');
// 45. "Chega no acampamento bem na hora em que o exército sai pra linha de batalha, com grito de guerra."
Pl(at(45), at(46), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { let s = ''; for (let i = 0; i < 5; i++) { const ph = u * 2.2 + i * 0.37, x = 300 + i * 260 + u * 400; s += soldadoIsrC({ x, y: 925 + (i % 2) * 14, s: 1.0, pose: { ...passo(ph, { corre: true }), brT: { to: [100, -290] } }, propT: lancaC({ ang: 14, emb: 250, cima: 330 }), propAtras: true, rosto: { giro: 0.8, abre: 0.5 + Math.sin(t * 9 + i) * 0.2, boca: 'dentes', sobr: [0.7, 0] } }, i); }
    const ph = u * 0.9; return daviSaco({ x: 80 + ph * porCiclo(62, 1.0, 0.58), y: 960, s: 1.0, pose: passo(ph), rosto: { giro: 0.75, arreg: 0.4, sobr: [-0.2, 0.5] } }) + s; },
  cam: (t, p, u) => [760 + u * 120, 600, lerp(1.08, 1.0, p)], pp: 5,
}, '1 Samuel 17:20');
// 46. "Israel de um lado. Os filisteus do outro."
const T46F = pw(46, 'os') - 0.25;
Pl(at(46), T46F, { set: (t) => valeC(t, {}), cam: [[250, 500, 1.3], [120, 490, 1.4]] }, '1 Samuel 17:21');
Pl(T46F, at(47), { set: (t) => valeC(t, {}), cam: [[1680, 500, 1.3], [1820, 490, 1.4]] }, '1 Samuel 17:21');
// 47. "Davi deixa a carga com quem cuidava dos suprimentos e corre até a linha, procurando os irmãos."
const T47C = pw(47, 'corre') - 0.2;
Pl(at(47), T47C, {
  set: (t) => campoC(t, { carroca: 1450 }),
  at: (t) => { const k = E.inOut(prog(t, at(47) + 0.3, pw(47, 'carga') + 0.5)); return soldadoIsrC({ x: 1150, y: 936, s: 1.05, dir: -1, lanca: false, pose: { ...POSE.pe, brN: { ang: [50 * k, 80 * k] }, brT: { ang: [40 * k, 70 * k] } }, rosto: { giro: 0.6, boca: 'sorri', piscar: piscar(t, 2) } }, 3) + (k < 0.9 ? daviSaco({ x: 820, s: 1.05, rosto: { giro: 0.6, piscar: piscar(t, 3) } }) : daviC({ x: 820, y: 930, s: 1.05, pose: { ...POSE.pe, brN: { ang: [40, 70] } }, rosto: { giro: 0.6, piscar: piscar(t, 3) } }) + `<g transform="translate(1010 940)"><path d="M -60 0 C -80 -90 -30 -140 0 -140 C 40 -140 80 -80 60 0 Z" fill="#B89A6A" ${stk(6)}/><path d="M -20 -134 q 20 -22 40 0" fill="none" ${stk(6)}/></g>`); },
  cam: [[1000, 600, 1.25], [1020, 590, 1.35]],
}, '1 Samuel 17:22');
Pl(T47C, at(48), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { const ph = u * 2.4, x = 500 + ph * porCiclo(118, 1.0, 0.36) * 0.8; return daviC({ x, y: 930, s: 1.0, pose: passo(ph, { corre: true }), vento: 1, rosto: { giro: 0.8, olhar: [0.7, 0], sobr: [-0.2, 0.4] } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 120, 600, 1.3], pp: 4,
}, '1 Samuel 17:22');
// 48. "E, enquanto conversa com eles, o gigante aparece."
const T48G = pw(48, 'gigante') - 0.3;
const IRM3 = (t, o = {}) => eliabeC({ x: 1130, y: 930, s: 1.08, dir: -1, pose: { ...POSE.firme, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.55, piscar: piscar(t, 2), olhar: [0.5, 0.2], ...(o.r || {}) } }) +
  soldadoIsrC({ x: 1420, y: 940, s: 1.04, dir: -1, pose: { ...POSE.firme, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.5, piscar: piscar(t, 4), boca: 'sorri', ...(o.r || {}) } }, 2);
Pl(at(48), T48G, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => daviC({ x: 760, y: 930, s: 1.06, pose: { ...POSE.pe, brN: { ang: [40 + Math.sin(t * 4) * 8, 90 + Math.sin(t * 4) * 10] } }, rosto: { giro: 0.6, abre: 0.25 + Math.sin(t * 11) * 0.2, boca: 'sorri', piscar: piscar(t, 3) } }) + IRM3(t),
  cam: [[1000, 580, 1.35], [1040, 570, 1.45]],
}, '1 Samuel 17:23');
Pl(T48G, at(49), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * F_GOL, x = 1900 - ph * porCiclo(108, 0.6, 0.58); return golC({ x, s: 0.6, pose: GOL_ANDA(ph), rosto: { giro: 0.6 } }) + escudeiroC({ x: x - 290, y: 944, s: 0.6, dir: -1, pose: { ...passo(u * 1.05, { S: 56 }), brN: { to: [70, -250] }, brT: { to: [84, -210] } }, rosto: { giro: 0.6 } }); },
  cam: [[1250, 600, 0.95], [1350, 610, 1.15]],
}, '1 Samuel 17:23');
// 49. "Golias avança e grita o desafio de sempre."
Pl(at(49), at(50), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = E.out(prog(t, pw(49, 'grita') - 0.2, pw(49, 'grita') + 0.2)); return golC({ x: GX1, s: 1.0, pose: GRITA(t, k), rosto: rostoG(t, 49, { a: pw(49, 'grita') - 0.1 }) }); },
  cam: (t, p) => { const c = noRosto('gl', -60, 60); return [c[0], c[1], lerp(1.7, 2.0, E.out(p))]; },
}, '1 Samuel 17:23');
// 50. "E Davi ouve."
Pl(at(50), at(51), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => daviC({ x: 900, y: 930, s: 1.1, rosto: { giro: lerp(0.3, 0.7, E.inOut(prog(t, at(50), at(50) + 0.5))), olhar: [0.7, 0], sobr: [0.6 * p, -0.1], piscar: 0 } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 30); return [c[0], c[1], lerp(2.3, 2.6, p)]; },
}, '1 Samuel 17:23');
// 51. "Na mesma hora, os soldados em volta dele fogem com muito medo." eles correm para trás; Davi fica
Pl(at(51), at(52), {
  set: (t) => valeC(t, { tropas: false }),
  at: (t, p, u) => { const k = Math.max(0, t - (pw(51, 'soldados') - 0.2)); let tras = '', fr = ''; [[1300, 0], [1080, 1], [620, 2], [1500, 3]].forEach(([x0, i], n) => { const ph = k * 2.3 + n * 0.3, x = x0 - (k > 0 ? ph * porCiclo(118, 1.0, 0.36) * 0.8 - n * 0.3 * 0 : 0); const a = soldadoIsrC({ x, y: 920 + n * 12, s: 1.0, dir: -1, pose: k > 0 ? passo(ph, { corre: true }) : POSE.firme, rosto: { giro: 0.8, arreg: 0.9, boca: 'o', abre: 0.5, sobr: [-0.5, 0.8] } }, i); if (n % 2) fr += a; else tras += a; });
    return tras + daviC({ x: 900, y: 932, s: 1.0, rosto: { giro: 0.7, olhar: [0.7, 0], sobr: [0.5, 0] } }) + fr; },
  cam: [[900, 600, 1.15], [860, 600, 1.05]], pp: 6,
}, '1 Samuel 17:24');
// 52. "'Vocês viram aquele homem?', eles dizem. 'O rei dará grandes riquezas a quem o matar. Também lhe dará sua filha em casamento.'"
const T52R = pw(52, 'rei') - 0.3;
const DOIS52 = (t, a, b) => soldadoIsrC({ x: 780, y: 936, s: 1.1, lanca: false, pose: { ...POSE.pe, quadril: [0, 6], tronco: 5, brN: { ang: [62 + Math.sin(t * 5) * 5, 96 + Math.sin(t * 5 + 0.6) * 8] }, brT: { ang: [-6, 18] } }, rosto: { giro: 0.6, arreg: 0.6, abre: a, boca: 'o', sobr: [-0.4, 0.6], olhar: [0.7, 0] } }, 1) +
  soldadoIsrC({ x: 1150, y: 940, s: 1.1, dir: -1, lanca: false, pose: { ...POSE.pe, quadril: [0, 6], tronco: 4, brN: { ang: [14, 58] }, brT: { ang: [-4, 16] } }, rosto: { giro: 0.55, arreg: 0.5, abre: b, sobr: [-0.3, 0.5], olhar: [0.5, 0], piscar: piscar(t, 2) } }, 3);
Pl(at(52), T52R, {
  set: (t) => campoC(t, { foco: 'perto' }), at: (t) => DOIS52(t, voz(t, 52), 0),
  cam: [[960, 600, 1.4], [940, 590, 1.5]],
}, '1 Samuel 17:25');
Pl(T52R, at(53), {
  set: (t) => campoC(t, { foco: 'perto' }), at: (t) => DOIS52(t, 0, voz(t, 52)),
  cam: (t, p) => { const c = noRosto('si3', -60, 50); return [c[0], c[1], lerp(1.9, 2.15, p)]; },
}, '1 Samuel 17:25');
// 53. "Davi pergunta aos soldados que estão do lado dele:"
Pl(at(53), at(54), {
  set: (t) => campoC(t, {}),
  at: (t, p) => { const k = E.inOut(prog(t, at(53), at(53) + 0.6)); return DOIS52(t, 0, 0) + daviC({ x: lerp(1700, 1480, k), y: 934, s: 1.08, dir: -1, pose: k < 1 ? passo(k * 1.2) : POSE.pe, rosto: { giro: 0.6, sobr: [0.4, 0], olhar: [0.6, 0] } }); },
  cam: [[1100, 600, 1.2], [1140, 590, 1.3]],
}, '1 Samuel 17:26');
// 54. "'O que receberá o homem que matar esse filisteu? Quem é esse filisteu incircunciso para desafiar os exércitos do Deus vivo?'"
const T54Q = pw(54, 'quem') - 0.3, T54D = pw(54, 'desafiar') - 0.2;
const DAVI_FALA = (t, k = 1) => ({ ...POSE.pe, tronco: 4, brN: { ang: [36 + Math.sin(t * 4.2) * 8 * k, 96 + Math.sin(t * 4.2 + 1) * 12 * k] }, brT: { ang: [10, 50] } });
Pl(at(54), T54Q, {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => daviC({ x: 960, y: 930, s: 1.1, dir: -1, pose: DAVI_FALA(t), rosto: { giro: 0.55, abre: voz(t, 54), sobr: [0.4, 0], olhar: [0.6, 0], piscar: piscar(t, 3) } }),
  cam: (t, p) => { const c = noRosto('dv', -50, 90); return [c[0], c[1], lerp(1.6, 1.72, p)]; },
}, '1 Samuel 17:26');
Pl(T54Q, T54D, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => daviC({ x: 900, y: 930, s: 1.1, pose: { ...POSE.pe, tronco: 3, brN: { ang: [84, 88] }, brT: { ang: [-6, 20] } }, rosto: { giro: 0.7, abre: voz(t, 54), sobr: [0.8, -0.2], olhar: [0.7, 0] } }),
  cam: (t, p) => { const c = noRosto('dv', 40, 40); return [c[0], c[1], lerp(2.1, 2.4, p)]; },
}, '1 Samuel 17:26');
Pl(T54D, at(55), {
  set: (t) => valeC(t, {}),
  at: (t) => daviC({ x: 760, y: 930, s: 0.95, pose: { ...POSE.pe, tronco: 3, brN: { ang: [84, 88] }, brT: { ang: [-6, 20] } }, rosto: { giro: 0.75, abre: voz(t, 54), sobr: [0.8, -0.2] } }) + golC({ x: 1760, s: 0.52, rosto: { giro: 0.6 } }),
  cam: [[1100, 590, 1.15], [1160, 580, 1.0]], ez: E.out,
}, '1 Samuel 17:26');
// 55. "Eliabe, o irmão mais velho, escuta."
const eliabeS = (t, o = {}) => eliabeC({ x: 1160, y: 930, s: 1.12, dir: -1, pose: { ...POSE.firme, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.55, piscar: piscar(t, 2), olhar: [0.6, 0.1] }, ...o });
Pl(at(55), at(56), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t, p) => eliabeS(t, { rosto: { giro: lerp(0.95, 0.5, E.inOut(prog(t, pw(55, 'escuta') - 0.5, pw(55, 'escuta') + 0.1))), olhar: [0.6, 0.1], sobr: [0.3, 0] } }),
  cam: (t, p) => { const c = noRosto('el', -40, 70); return [c[0], c[1], lerp(1.7, 1.9, p)]; },
}, '1 Samuel 17:28');
// 56. "E fica muito irritado."
Pl(at(56), at(57), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t, p) => { const k = E.out(prog(t, at(56), pw(56, 'irritado'))); return eliabeS(t, { rosto: { giro: 0.5, olhar: [0.6, 0.2], sobr: [k, -0.3 * k], boca: 'triste', piscar: 0 } }); },
  cam: (t, p) => { const c = noRosto('el', -10, 30); return [c[0], c[1], lerp(2.4, 2.8, E.out(p))]; },
}, '1 Samuel 17:28');
// 57. "'Por que você veio até aqui? Com quem deixou aquelas poucas ovelhas no deserto? Você veio só para ver a batalha.'"
const T57C = pw(57, 'com') - 0.3, T57V = pw(57, 'você#2') - 0.25;
const BRONCA = (t) => eliabeS(t, { x: 1120, pose: { ...POSE.firme, tronco: 8, cab: 6, brT: { to: [86, -250] }, brN: { ang: [62 + Math.sin(t * 7) * 6, 58 + Math.sin(t * 7) * 8] } }, rosto: { giro: 0.6, abre: voz(t, 57), boca: 'dentes', sobr: [1, -0.3], olhar: [0.6, 0.5] } });
const DAVI57 = (t) => daviC({ x: 760, y: 934, s: 1.08, pose: { ...POSE.pe, tronco: -3, cab: -6 }, rosto: { giro: 0.6, olhar: [0.6, -0.6], sobr: [-0.3, 0.3], piscar: piscar(t, 3) } });
Pl(at(57), T57C, { set: (t) => campoC(t, {}), at: (t) => DAVI57(t) + BRONCA(t), cam: [[940, 570, 1.35], [950, 560, 1.45]] }, '1 Samuel 17:28');
Pl(T57C, T57V, { set: (t) => campoC(t, { foco: 'perto' }), at: (t) => BRONCA(t), cam: (t, p) => { const c = noRosto('el', -30, 40); return [c[0], c[1], lerp(2.2, 2.45, p)]; } }, '1 Samuel 17:28');
Pl(T57V, at(58), { set: (t) => campoC(t, {}), at: (t) => DAVI57(t) + BRONCA(t), cam: [[900, 560, 1.6], [880, 560, 1.7]] }, '1 Samuel 17:28');
// 58. "'O que fiz agora?', Davi responde. 'Será que não posso nem mesmo conversar?'" abre os braços
Pl(at(58), at(59), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = EZ.over(prog(t, at(58) + 0.1, at(58) + 0.45)); return daviC({ x: 900, y: 930, s: 1.1, pose: { ...POSE.pe, tronco: -2, brN: { ang: [lerp(8, 44, k), lerp(18, 110, k)] }, brT: { ang: [lerp(-6, 30, k), lerp(8, 100, k)] } }, rosto: { giro: 0.55, abre: voz(t, 58), sobr: [-0.4, 0.7], olhar: [0.6, -0.4], piscar: piscar(t, 3) } }); },
  cam: (t, p) => { const c = noRosto('dv', 30, 80); return [c[0], c[1], lerp(1.7, 1.85, p)]; },
}, '1 Samuel 17:29');
// 59. "E vira pra outro soldado, e pergunta de novo."
Pl(at(59), at(60), {
  set: (t) => campoC(t, {}),
  at: (t) => { const v = t >= pw(59, 'vira') + 0.15; return soldadoIsrC({ x: 520, y: 936, s: 1.08, pose: { ...POSE.firme, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.55, piscar: piscar(t, 2), sobr: [-0.2, 0.4] } }, 4) + daviC({ x: 900, y: 930, s: 1.08, dir: v ? -1 : 1, pose: v ? DAVI_FALA(t) : POSE.pe, rosto: { giro: v ? 0.6 : 0.4, abre: v ? voz(t, 59, pw(59, 'pergunta') - 0.2, fim(59) + 0.5) * 0.8 : 0, sobr: [0.3, 0] } }) + eliabeS(t, { x: 1300, rosto: { giro: 0.55, sobr: [0.9, -0.2], boca: 'triste' } }); },
  cam: [[920, 580, 1.3], [760, 580, 1.42]],
}, '1 Samuel 17:30');
// 60. "Até que as palavras dele chegam aos ouvidos do rei." um soldado corre até a tenda do rei
Pl(at(60), at(61), {
  set: (t) => campoC(t, { rei: [1560, 1.2] }),
  at: (t, p, u) => { const ph = u * 2.3, x = Math.min(800, 200 + ph * porCiclo(118, 1.0, 0.36) * 0.8), ch = x >= 799; return saulC({ x: 1160, y: 930, s: 1.02, dir: -1, pose: SAUL_OUVE, rosto: { giro: 0.6, piscar: piscar(t, 7), sobr: [ch ? -0.3 : 0, ch ? 0.5 : 0] } }) + soldadoIsrC({ x, y: 936, s: 1.0, lanca: false, pose: ch ? { ...POSE.pe, tronco: 10, brN: { ang: [60, 110] } } : passo(ph, { corre: true }), rosto: { giro: 0.7, abre: ch ? 0.3 + Math.sin(t * 12) * 0.2 : 0 } }, 2); },
  cam: [[820, 600, 1.1], [1020, 570, 1.4]],
}, '1 Samuel 17:31');


// ====================================================================== planos4.js
// Planos 4: diante do rei, o leão e o urso, a armadura, o riacho (frases 61 a 80; 1 Samuel 17:31-40).
const TENDA = { rei: [1620, 1.25] };
const saulT = (t, o = {}) => saulC({ x: 1180, y: 930, s: 1.04, dir: -1, pose: SAUL_OUVE, rosto: { giro: 0.6, piscar: piscar(t, 7), olhar: [0.6, 0.4] }, ...o });
const daviT = (t, o = {}) => daviC({ x: 760, y: 934, s: 1.04, rosto: { giro: 0.6, piscar: piscar(t, 3), olhar: [0.6, -0.5] }, ...o });
const SEP = { sol: [420, 230, 900, 0.3], tom: '#C89A5A', tomOp: 0.3, vig: 1.3 };

// 61. "Saul manda chamar o rapaz."
Pl(at(61), at(62), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const k = EZ.over(prog(t, pw(61, 'chamar') - 0.25, pw(61, 'chamar') + 0.15)); return saulT(t, { pose: { ...SAUL_OUVE, brN: { ang: [lerp(6, 60, k), lerp(20, 130 + Math.sin(t * 8) * 12, k)] } }, rosto: { giro: 0.6, olhar: [0.6, 0], abre: 0.3 * k * (1 - prog(t, pw(61, 'chamar') + 0.3, pw(61, 'chamar') + 0.6)), piscar: piscar(t, 7) } }); },
  cam: (t, p) => { const c = ULT.sa.peito; return [c[0] - 60, c[1] - 40, lerp(1.35, 1.5, E.out(p))]; },
}, '1 Samuel 17:31');
// 62. "E Davi diz ao rei:" o rapaz pequeno diante do rei alto
Pl(at(62), at(63), {
  set: (t) => campoC(t, TENDA),
  at: (t, p, u) => { const k = E.out(prog(t, at(62), at(62) + 0.8)), x = lerp(420, 760, k); return daviT(t, { x, pose: k < 1 ? passo(k * 1.6) : POSE.pe }) + saulT(t); },
  cam: [[960, 570, 1.22], [960, 560, 1.32]],
}, '1 Samuel 17:32');
// 63. "'Ninguém deve ficar com o coração abatido por causa desse filisteu; teu servo irá e lutará com ele.'"
const T63T = pw(63, 'teu') - 0.3;
Pl(at(63), T63T, {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => daviT(t, { x: 900, s: 1.1, pose: DAVI_FALA(t, 0.7), rosto: { giro: 0.55, abre: voz(t, 63), olhar: [0.6, -0.5], sobr: [0.2, 0.1], piscar: piscar(t, 3) } }),
  cam: (t, p) => { const c = noRosto('dv', 40, 80); return [c[0], c[1], lerp(1.7, 1.85, p)]; },
}, '1 Samuel 17:32');
Pl(T63T, at(64), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = E.out(prog(t, T63T, T63T + 0.4)); return daviT(t, { x: 900, s: 1.1, pose: { ...POSE.pe, tronco: 2, brN: { to: [lerp(40, 22, k), lerp(-120, -262, k)], dobra: 1 } }, rosto: { giro: 0.5, abre: voz(t, 63), olhar: [0.6, -0.5], sobr: [0.6, -0.1] } }); },
  cam: (t, p) => { const c = noRosto('dv', 20, 40); return [c[0], c[1], lerp(2.2, 2.5, p)]; },
}, '1 Samuel 17:32');
// 64. "Saul olha pra ele." de cima para baixo
Pl(at(64), at(65), {
  set: (t) => campoC(t, { foco: 'perto', rei: [1620, 1.25] }),
  at: (t, p) => saulT(t, { x: 1000, pose: { ...SAUL_OUVE, cab: 8 * E.out(p) }, rosto: { giro: 0.55, olhar: [0.6, 0.8], sobr: [-0.4, 0.6 * E.out(p)], piscar: piscar(t, 7) } }),
  cam: (t, p) => { const c = noRosto('sa', -20, 40); return [c[0], c[1], lerp(2.1, 2.3, p)]; },
}, '1 Samuel 17:33');
// 65. "'Você não tem condições de lutar contra este filisteu; você é apenas um rapaz, e ele é um guerreiro desde a mocidade.'"
const T65R = pw(65, 'você#2') - 0.3, T65G = pw(65, 'ele') - 0.35;
Pl(at(65), T65R, {
  set: (t) => campoC(t, { foco: 'perto', rei: [1620, 1.25] }),
  at: (t) => saulT(t, { x: 1000, pose: { ...SAUL_OUVE, tronco: 3, brN: { ang: [26 + Math.sin(t * 3.6) * 8, 100 + Math.sin(t * 3.6 + 1) * 12] } }, rosto: { giro: 0.6, abre: voz(t, 65), olhar: [0.6, 0.6], sobr: [-0.3, 0.3], piscar: piscar(t, 7) } }),
  cam: (t, p) => { const c = noRosto('sa', -60, 90); return [c[0], c[1], lerp(1.6, 1.72, p)]; },
}, '1 Samuel 17:33');
Pl(T65R, T65G, {
  set: (t) => campoC(t, TENDA),
  at: (t) => daviT(t) + saulT(t, { pose: { ...SAUL_OUVE, tronco: 5, brN: { ang: [50, 70] } }, rosto: { giro: 0.6, abre: voz(t, 65), olhar: [0.6, 0.7] } }),
  cam: [[960, 560, 1.35], [940, 570, 1.45]],
}, '1 Samuel 17:33');
Pl(T65G, at(66), {
  set: (t) => valeC(t, {}),
  at: (t) => golC({ x: 1300, s: 0.9, pose: { ...GOL_PE, tronco: Math.sin(t * 1.4) }, rosto: { giro: 0.6, sobr: [1, 0] } }),
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] - 60, c[1] - lerp(0, 90, E.inOut(p)), lerp(1.5, 1.7, p)]; }, pp: 4,
}, '1 Samuel 17:33');
// 66. "Davi não recua."
Pl(at(66), at(67), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => daviT(t, { x: 900, s: 1.1, rosto: { giro: 0.5, olhar: [0.6, -0.5], sobr: [0.7, -0.1], piscar: 0 } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 30); return [c[0], c[1], lerp(2.4, 2.75, E.out(p))]; },
}, '1 Samuel 17:34');
// 67. "'Teu servo toma conta das ovelhas de seu pai. Quando aparece um leão ou um urso e leva uma ovelha do rebanho, eu vou atrás dele, atinjo-o com golpes e livro a ovelha de sua boca.'" (lembrança, em sépia)
const T67Q = pw(67, 'quando') - 0.3, T67V = pw(67, 'eu') - 0.3, T67A = pw(67, 'atinjo-o') - 0.25;
Pl(at(67), T67Q, {
  sepia: true, set: (t) => belemC(t, {}), at: (t) => rebanho(t, REB) + daviPastor(t, { s: 0.9 }),
  cam: [[900, 620, 1.2], [940, 610, 1.32]], fim: SEP,
}, '1 Samuel 17:34');
const LEVA = (t, x) => leaoC(x, 940, 0.95, { anda: t * 13 }) + `<g transform="translate(${f1(x + 236)} 830) rotate(20)">${sheep(0, 0, 0.5, t, 1)}</g>`;
Pl(T67Q, T67V, {
  sepia: true, set: (t) => belemC(t, {}),
  at: (t, p, u) => rebanho(t, [[200, 990, 0.62, -1], [460, 950, 0.56, -1]]) + LEVA(t, 700 + u * 330),
  cam: (t, p, u) => [820 + u * 330, 640, lerp(1.35, 1.25, p)], pp: 6, fim: SEP,
}, '1 Samuel 17:34');
Pl(T67V, T67A, {
  sepia: true, set: (t) => belemC(t, {}),
  at: (t, p, u) => { const ph = u * 2.5, x = 300 + ph * porCiclo(118, 0.95, 0.36) * 0.85; return daviC({ x, y: 930, s: 0.95, pose: { ...passo(ph, { corre: true }), brN: { to: [90, -230] } }, propN: cajadoD, vento: 1, rosto: { giro: 0.8, sobr: [0.8, -0.1], boca: 'dentes', abre: 0.3 } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 160, 610, 1.3], pp: 5, fim: SEP,
}, '1 Samuel 17:35');
const cajadoGolpe = (ang) => cajadoC({ ang, emb: 60, cima: 280 });
Pl(T67A, at(68), {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p, u) => { const tg = pw(67, 'golpes') - 0.1, k = E.inOut(prog(t, T67A, tg - 0.12)), g = E.out(prog(t, tg - 0.1, tg + 0.05)), solta = prog(t, tg, tg + 0.9);
    const lx = 1180 + g * 30 * (1 - solta) + solta * 260;
    return leaoC(lx, 940, 0.95, { ruge: g > 0.5 ? 0.9 : 0, anda: solta * 14, flip: solta > 0.15 }) + (solta > 0 ? ovelhaC(1420 - solta * 620, 950, 0.56, t * 2, -1) : `<g transform="translate(${f1(lx + 236)} 830) rotate(20)">${sheep(0, 0, 0.5, t, 1)}</g>`) +
      daviC({ x: 820, y: 930, s: 1.0, pose: { ...POSE.firme, tronco: lerp(-8, 16, g), brN: { to: [lerp(30, 170, g), lerp(-420, -250, g)] }, brT: { ang: [20, 60] } }, propN: cajadoGolpe(lerp(-30, 70, g)), vento: 0.6, rosto: { giro: 0.75, sobr: [0.9, -0.2], boca: 'dentes', abre: 0.3 } }) + poC(t, tg, 1120, 900, { n: 5, r: 40, seed: 3, op: 0.7 }); },
  cam: (t, p) => [1000, 600, lerp(1.3, 1.38, p), tremer(t, pw(67, 'golpes') - 0.1, 12, 0.4)], fim: SEP,
}, '1 Samuel 17:35');
// 68. "'Quando se vira contra mim, eu o pego pela juba, atinjo-o com golpes até matá-lo.'"
const T68J = pw(68, 'eu') - 0.3;
Pl(at(68), T68J, {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p) => leaoC(1250 - E.out(p) * 120, 940, 1.05, { flip: true, ruge: 0.6 + Math.sin(t * 16) * 0.3, anda: p * 3 }),
  cam: (t, p) => [1080, 720, lerp(1.7, 2.0, E.out(p))], fim: SEP,
}, '1 Samuel 17:35');
Pl(T68J, at(69), {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p) => { const tg = pw(68, 'golpes') - 0.1, g = E.out(prog(t, tg - 0.1, tg + 0.06)), sobe = E.inOut(prog(t, T68J + 0.2, tg - 0.15));
    return leaoC(1130, 940, 1.0, { flip: true, ruge: 0.8 * (1 - g) }) + daviC({ x: 780, y: 930, s: 1.0, pose: { ...POSE.firme, tronco: lerp(6, 14, g), brT: { to: [150, -235] }, brN: { to: [lerp(40, 120, g) , lerp(-200 - 230 * sobe, -260, g)] } }, propN: cajadoGolpe(lerp(-20 * sobe, 60, g)), vento: 0.5, rosto: { giro: 0.75, sobr: [0.9, -0.2], boca: 'dentes', abre: 0.3 } }) + poC(t, tg, 1000, 900, { n: 5, r: 40, seed: 5, op: 0.7 }); },
  cam: (t, p) => [960, 610, lerp(1.4, 1.5, p), tremer(t, pw(68, 'golpes') - 0.1, 12, 0.4)], fim: SEP,
}, '1 Samuel 17:35');
// 69. "'O Senhor que me livrou das garras do leão e das garras do urso me livrará das mãos desse filisteu.'"
const T69U = pw(69, 'e') - 0.2, T69M = pw(69, 'me#2') - 0.3;
Pl(at(69), T69U, {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p) => leaoC(1300, 940, 1.0, { flip: true, ruge: 0.5 }) + daviC({ x: 760, y: 930, s: 1.0, pose: { ...POSE.firme, brN: { to: [80, -200] } }, propN: cajadoD, vento: 0.5, rosto: { giro: 0.75, sobr: [0.7, 0] } }),
  cam: [[1000, 620, 1.3], [1020, 610, 1.4]], fim: SEP,
}, '1 Samuel 17:37');
Pl(T69U, T69M, {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p) => ursoC(1240, 940, 1.15, { flip: true, empe: E.out(prog(t, T69U, T69U + 0.5)), ruge: 0.8 }) + daviC({ x: 720, y: 930, s: 1.0, pose: { ...POSE.firme, brN: { to: [80, -200] } }, propN: cajadoD, vento: 0.5, rosto: { giro: 0.75, sobr: [0.7, 0], olhar: [0.6, -0.6] } }),
  cam: [[980, 600, 1.25], [1000, 560, 1.35]], fim: SEP,
}, '1 Samuel 17:37');
Pl(T69M, at(70), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => daviT(t, { x: 900, s: 1.1, pose: DAVI_FALA(t, 0.5), rosto: { giro: 0.5, abre: voz(t, 69), olhar: [0.6, -0.5], sobr: [0.5, 0], piscar: piscar(t, 3) } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 40); return [c[0], c[1], lerp(2.0, 2.4, E.out(p))]; },
}, '1 Samuel 17:37');
// 70. "E o rei responde: 'Vá, e que o Senhor esteja com você.'" a mão no ombro do rapaz
Pl(at(70), at(71), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const k = E.inOut(prog(t, pw(70, 'vá') - 0.3, pw(70, 'vá') + 0.3)); const d = daviT(t, { x: 800 }); return d + saulT(t, { x: 1120, pose: { ...SAUL_OUVE, tronco: 6 * k, cab: 5 * k, brN: { to: [lerp(40, 250, k), lerp(-150, -292, k)], dobra: 1 } }, rosto: { giro: 0.6, abre: voz(t, 70, pw(70, 'vá') - 0.1), olhar: [0.6, 0.6], sobr: [-0.3, 0.3], piscar: piscar(t, 7) } }); },
  cam: [[960, 550, 1.4], [950, 540, 1.55]],
}, '1 Samuel 17:37');
// 71 a 76. a armadura do rei, grande demais
// grande demais, mas a aba nunca desce sobre os olhos (cortava o olho ao meio): só balança e entorta
const elmoGrande = (cai0) => { const cai = Math.max(-0.3, Math.min(0.12, cai0)), torto = Math.max(-0.3, Math.min(1.1, cai0)); return `<g transform="translate(0 ${f1(cai * 26 - 8)}) rotate(${f1(torto * 9)})"><path d="M -74 ${f1(-6)} C -84 -112 80 -116 72 -8 Q 0 -30 -74 -6 Z" fill="url(#dcBronze)" ${stk(6)}/><path d="M -78 -8 Q 0 -34 76 -10 L 78 6 Q 0 -18 -80 8 Z" fill="#9A6A2A" ${stk(5)}/><circle cx="0" cy="-104" r="9" fill="url(#dcBronze)" ${stk(4)}/></g>` };
const SAUL_C = { robe: '#34507A', sash: '#E4B750', trim: '#E4B750', sleeve: '#2C4468' };
const daviArm = (t, n, o = {}) => daviC({ x: 820, y: 934, s: 1.08, bolsa: false, ...(n >= 1 ? { c: SAUL_C, tipo: n >= 2 ? 'guerreiro' : 'longa', larg: n >= 2 ? 1.28 : 1.16, pernaCor: n >= 2 ? '#34507A' : null } : {}), ...o,
  extra: { cabeca: n >= 3 ? elmoGrande(o.cai ?? 0.5) : '', cintura: n >= 4 ? (cint) => `<g transform="translate(${f1(cint[0] - 20)} ${f1(cint[1] + 6)}) rotate(${f1(18 + (o.balanca || 0))})"><rect x="-11" y="0" width="22" height="170" rx="9" fill="#5A3A22" ${stk(4.5)}/><rect x="-24" y="-12" width="48" height="14" rx="6" fill="url(#dcBronze)" ${stk(4)}/><rect x="-6" y="-50" width="12" height="40" rx="5" fill="#4A2E1C" ${stk(4)}/></g>` : null } });
const saulVeste = (t, k) => saulT(t, { x: 1150, extra: { costas: null, cabeca: coroaC() }, pose: { ...SAUL_OUVE, tronco: 5, brN: { to: [lerp(60, 250, k), lerp(-160, -330, k)], dobra: 1 }, brT: { to: [lerp(60, 230, k), lerp(-150, -250, k)], dobra: 1 } }, rosto: { giro: 0.6, olhar: [0.6, 0.6], piscar: piscar(t, 7) } });
Pl(at(71), at(72), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const tv = pw(71, 'veste') + 0.25, k = E.inOut(prog(t, at(71) + 0.1, tv)) * (1 - E.inOut(prog(t, tv + 0.5, tv + 1.0)) * 0.6); return daviArm(t, t >= tv ? 1 : 0, { rosto: { giro: 0.55, olhar: [0.5, -0.3], sobr: [-0.2, 0.5], piscar: piscar(t, 3) } }) + saulVeste(t, k); },
  cam: [[980, 560, 1.4], [960, 560, 1.5]],
}, '1 Samuel 17:38');
Pl(at(72), at(73), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const ta = pw(72, 'armadura') + 0.2, tc = pw(72, 'capacete') + 0.25, k = Math.max(E.inOut(prog(t, at(72), ta)) * (1 - prog(t, ta + 0.2, ta + 0.5)), E.inOut(prog(t, tc - 0.5, tc)) * (1 - prog(t, tc + 0.3, tc + 0.7) * 0.7));
    return daviArm(t, t >= tc ? 3 : t >= ta ? 2 : 1, { cai: 0.2 + E.out(prog(t, tc, tc + 0.3)) * 0.5, pose: { ...POSE.pe, quadril: [0, t >= ta ? 8 : 0], brN: { ang: [18, 40] }, brT: { ang: [-14, 20] } }, rosto: { giro: 0.55, olhar: [0.5, -0.3], sobr: [-0.3, 0.6], boca: 'triste', piscar: piscar(t, 3) } }) + saulVeste(t, k); },
  cam: [[960, 560, 1.5], [940, 540, 1.68]],
}, '1 Samuel 17:38');
// 73. "Davi prende a espada por cima e tenta andar."  74. "Não consegue."
Pl(at(73), at(74), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { const ta = pw(73, 'tenta') - 0.1, k = Math.max(0, t - ta), ph = k * 0.55, bal = Math.sin(k * 5) * 6 * Math.min(1, k);
    return daviArm(t, t >= pw(73, 'espada') ? 4 : 3, { x: 760 + ph * 150, cai: 0.6 + Math.abs(bal) * 0.03, balanca: bal * 2, pose: k > 0 ? { ...passo(ph, { S: 34, alto: 12 }), tronco: 6 + bal, quadril: [0, 12], brN: { ang: [30 + bal * 2, 70] }, brT: { ang: [-30 - bal * 2, 30] } } : { ...POSE.pe, quadril: [0, 8], brN: { to: [10, -170], dobra: 1 } }, rosto: { giro: 0.7, boca: 'triste', sobr: [-0.3, 0.5] } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 60, 600, lerp(1.35, 1.45, p)],
}, '1 Samuel 17:39');
Pl(at(74), at(75), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t, p, u) => { const k = E.out(prog(t, at(74), at(74) + 0.45)); return daviArm(t, 4, { x: 900, cai: 0.6 + k * 0.5, pose: { ...POSE.pe, quadril: [0, 12 + k * 40], tronco: 10 + k * 14, cab: 10 * k, peN: [-60, 0, 0], peT: [50, 0, 0], brN: { ang: [50, 60] }, brT: { ang: [20, 50] } }, rosto: { giro: 0.6, boca: 'o', abre: 0.3 * k, sobr: [-0.4, 0.6] } }); },
  cam: (t, p) => { const c = ULT.dv.peito; return [c[0] + 20, c[1] - 60, lerp(1.7, 1.85, p), tremer(t, at(74) + 0.4, 6, 0.3)]; },
}, '1 Samuel 17:39');
// 75. "'Não consigo andar com isto, pois não estou acostumado.'" levanta o capacete para falar
Pl(at(75), at(76), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const k = E.out(prog(t, at(75), at(75) + 0.4)); return daviArm(t, 4, { x: 800, cai: lerp(1.0, -0.2, k), pose: { ...POSE.pe, quadril: [0, 8], brN: { to: [lerp(40, 104, k), lerp(-200, -384, k)], dobra: 1 }, brT: { ang: [10, 80 + Math.sin(t * 5) * 10] } }, rosto: { giro: 0.55, abre: voz(t, 75), olhar: [0.6, -0.5], sobr: [-0.4, 0.6], piscar: piscar(t, 3) } }) + saulT(t, { x: 1180, rosto: { giro: 0.6, olhar: [0.6, 0.6], sobr: [-0.3, 0.4], piscar: piscar(t, 7) } }); },
  cam: [[940, 560, 1.45], [900, 550, 1.6]],
}, '1 Samuel 17:39');
// 76. "E tira tudo." as peças no chão; ele de túnica outra vez
Pl(at(76), at(77), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { const k = E.out(prog(t, at(76) + 0.1, at(76) + 0.5)); const rola = 500 + k * 130;
    return `<g transform="translate(${f1(rola)} 912) rotate(${f1(k * 200)})"><g transform="translate(0 40)">${elmoGrande(0)}</g></g><g transform="translate(1180 925)"><path d="M -90 0 C -80 -70 60 -80 90 0 Z" fill="url(#dcEscamas)" ${stk(6)}/><path d="M 40 -6 C 90 -40 160 -30 200 0 Z" fill="#34507A" ${stk(6)}/></g>` +
      daviC({ x: 860, y: 934, s: 1.08, pose: { ...POSE.pe, brN: { ang: [lerp(60, 8, k), lerp(110, 18, k)] }, brT: { ang: [lerp(-50, -6, k), lerp(60, 8, k)] } }, rosto: { giro: 0.5, boca: 'sorri', piscar: piscar(t, 3) } }); },
  cam: [[860, 620, 1.3], [860, 610, 1.4]],
}, '1 Samuel 17:39');
// 77. "Pega o cajado de pastor." a mão fecha no cajado
Pl(at(77), at(78), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = E.inOut(prog(t, at(77), pw(77, 'cajado'))); return `<g transform="translate(1010 ${f1(934 - 198 * 1.1)})">${cajadoC({ ang: 6, emb: 198 * 1.1 + 6, cima: 260 })(0, 0)}</g>` + daviC({ x: 860, y: 934, s: 1.1, pose: { ...POSE.pe, tronco: 4 * k, brN: { to: [lerp(40, 136, k), lerp(-130, -200, k)] } }, rosto: { giro: 0.7, olhar: [0.6, 0.3] } }); },
  cam: (t, p) => { const m = ULT.dv.maoN; return [lerp(m[0] + 60, 1000, E.inOut(p)), lerp(640, 660, p), lerp(2.0, 2.3, E.inOut(p))]; },
}, '1 Samuel 17:40');
// 78. "Desce até o riacho e escolhe cinco pedras lisas." ajoelhado na beira d'água; a mão tira as pedras uma a uma
const T78E = pw(78, 'escolhe') - 0.3;
const aguaC = (t) => `<path d="M 900 880 C 1300 862 2000 866 3600 872 L 3600 1010 C 2400 1030 1400 1020 820 1000 C 800 950 850 900 900 880 Z" fill="#7FB6D8" ${stk(5)}/><path d="M 900 880 C 1300 862 2000 866 3600 872 L 3600 900 C 2400 892 1400 890 880 906 Z" fill="#A9D2EA"/>` +
  [0, 1, 2, 3, 4, 5].map((i) => { const x = 1000 + i * 190 + ((t * 40 + i * 70) % 190); return `<path d="M ${f1(x)} ${940 + (i % 3) * 22} q 30 -8 60 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`; }).join('');
const PEDRAS78 = [[975, 946], [1035, 962], [1092, 944], [1146, 964], [1200, 948]];
Pl(at(78), T78E, {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * 1.0, x = 500 + ph * porCiclo(62, 0.8, 0.58); return daviC({ x, y: 930, s: 0.8, pose: { ...passo(ph), brN: { to: [70, -190] } }, propN: cajadoD, rosto: { giro: 0.8 } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 200, 700, lerp(1.2, 1.35, p)], pp: 5,
}, '1 Samuel 17:40');
const AJOELHA = { quadril: [-30, 96], tronco: 34, cab: -4, peN: [-120, 0, 60], peT: [40, 0, 0], brT: { ang: [10, 60] } };
Pl(T78E, at(79), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false, semRiacho: true }),
  at: (t, p) => { const n = 5, q = clamp(prog(t, T78E + 0.3, at(79) - 0.2)) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, alvo = PEDRAS78[i], vai = Math.sin(Math.PI * clamp(f * 1.25));
    const mx = (alvo[0] - 760) / 1.1, my = (alvo[1] - 930) / 1.1 - 14;
    let s = aguaC(t); PEDRAS78.forEach(([x, y], j) => { if (j > i || (j === i && f < 0.4)) s += pedraC(x, y, 0.8, j * 40); });
    return s + daviC({ x: 760, y: 930, s: 1.1, pose: { ...AJOELHA, brN: { to: [lerp(110, mx, vai), lerp(-90, my, vai)], dobra: 1 } }, rosto: { giro: 0.75, olhar: [0.5, 0.8], piscar: piscar(t, 3) } }) + (f >= 0.4 && f < 0.95 ? pedraC(ULT.dv.maoN[0] + 4, ULT.dv.maoN[1] + 14, 0.8, i * 40) : ''); },
  cam: [[980, 740, 1.75], [1020, 760, 1.95]],
}, '1 Samuel 17:40');
// 79. "Guarda as pedras na bolsa de pastor."
Pl(at(79), at(80), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => { const k = E.inOut(prog(t, at(79) + 0.1, pw(79, 'bolsa') - 0.1)), d = E.inOut(prog(t, pw(79, 'bolsa'), pw(79, 'bolsa') + 0.4));
    const dv = daviC({ x: 900, y: 930, s: 1.15, bolsaAbre: k, pose: { ...POSE.pe, tronco: 4, cab: 8, brN: { to: [lerp(60, 34, k), lerp(-250, -140 - d * 0, k) + d * 26], dobra: 1 } }, rosto: { giro: 0.6, olhar: [0.3, 0.9], piscar: piscar(t, 3) } });
    return dv + (d < 0.5 ? pedraC(ULT.dv.maoN[0], ULT.dv.maoN[1] - 4, 0.7, 30) : ''); },
  cam: (t, p) => { const c = ULT.dv.cint; return [c[0] + 30, c[1] + 40, lerp(2.5, 2.8, E.inOut(p))]; },
}, '1 Samuel 17:40');
// 80. "E, com a atiradeira na mão, vai na direção do gigante." ele anda; o gigante ao longe
Pl(at(80), at(81), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * 0.95, x = 420 + ph * porCiclo(62, 0.9, 0.58); return golC({ x: 2100, s: 0.56, rosto: { giro: 0.6 } }) + daviC({ x, y: 930, s: 0.9, pose: passo(ph), propN: atiradeiraC(14 + Math.sin(ph * 6.28) * 10, false, 96), vento: 0.5, rosto: { giro: 0.8, sobr: [0.6, 0] } }); },
  cam: (t, p) => [lerp(760, 1250, E.inOut(p)), lerp(690, 620, p), lerp(1.3, 0.95, E.inOut(p))], pp: 6,
}, '1 Samuel 17:40');


// ====================================================================== planos5.js
// Planos 5: frente a frente (frases 81 a 92; 1 Samuel 17:41-47).
const DX5 = 620, GX5 = 1380;                 // onde cada um está no vale durante a conversa
const davi5 = (t, o = {}) => daviC({ x: DX5, y: 930, s: 1.0, pose: { ...POSE.pe, brT: { to: [84, -190] } }, propT: cajadoD, propAtras: true, propN: atiradeiraC(8 + Math.sin(t * 2) * 4, false, 96), vento: 0.4 + Math.sin(t * 1.7) * 0.15, rosto: { giro: 0.65, olhar: [0.6, -0.5], sobr: [0.5, 0], piscar: piscar(t, 3) }, ...o });
const gol5 = (t, o = {}) => golC({ x: GX5, s: 1.0, rosto: { giro: 0.55, olhar: [0.5, 0.6], sobr: [0.9, 0], piscar: piscar(t, 5) }, ...o });

// 81. "Golias vem vindo, com o escudeiro na frente."
Pl(at(81), at(82), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = 0.2 + u * F_GOL, x = 1900 - (ph - 0.2) * porCiclo(108, 0.9, 0.58); return golC({ x, s: 0.9, pose: GOL_ANDA(ph), rosto: { giro: 0.6 } }) + escudeiroC({ x: x - 430, y: 950, s: 0.9, dir: -1, pose: { ...passo(u * 1.05, { S: 56 }), brN: { to: [70, -250] }, brT: { to: [84, -210] } }, rosto: { giro: 0.6 } }); },
  cam: (t, p) => [ULT.gl.cab[0] - 300, 640, lerp(1.2, 1.3, p)], pp: 5,
}, '1 Samuel 17:41');
// 82. "Olha pra Davi." os olhos descem
Pl(at(82), at(83), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => { const k = E.out(prog(t, at(82) + 0.1, at(82) + 0.5)); return gol5(t, { pose: { ...GOL_PE, cab: 8 * k }, rosto: { giro: 0.55, olhar: [0.5, k], sobr: [0.9, 0.1], piscar: 0 } }); },
  cam: (t, p) => { const c = noRosto('gl', -30, 30); return [c[0], c[1], lerp(2.5, 2.8, p)]; },
}, '1 Samuel 17:42');
// 83. "E vê só um rapaz, ruivo, de boa aparência." de cima: o rapaz pequeno no vale
Pl(at(83), at(84), {
  set: (t) => valeC(t, { foco: 'perto' }),
  at: (t) => davi5(t),
  cam: (t, p) => { const c = ULT.dv.peito; return [c[0] + 40, c[1] - 10, lerp(1.5, 1.95, E.inOut(p))]; },
}, '1 Samuel 17:42');
// 84. "E faz pouco caso dele." ri
Pl(at(84), at(85), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p, u) => { const k = E.out(prog(t, at(84), at(84) + 0.4)), r = Math.abs(Math.sin(u * 11)) * k; return gol5(t, { pose: { ...GOL_PE, tronco: -4 * k, cab: -10 * k + r * 3, quadril: [0, 4 - r * 5] }, rosto: { giro: 0.5, boca: 'dentes', abre: 0.45 * k + r * 0.3, piscar: k > 0.5 ? 1 : 0, sobr: [0.2, 0.4] } }); },
  cam: (t, p) => { const c = noRosto('gl', -30, 60); return [c[0], c[1], lerp(1.9, 2.1, p)]; },
}, '1 Samuel 17:42');
// 85. "'Por acaso sou um cão para que você venha contra mim com pedaços de pau?'"
const T85P = pw(85, 'pedaços') - 0.3;
Pl(at(85), T85P, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => gol5(t, { pose: { ...GOL_PE, tronco: 4, cab: 4, brN: { ang: [54 + Math.sin(t * 5) * 6, 74 + Math.sin(t * 5) * 8] } }, rosto: rostoG(t, 85, { r: { olhar: [0.5, 0.6] } }) }),
  cam: (t, p) => { const c = noRosto('gl', -90, 110); return [c[0], c[1], lerp(1.5, 1.65, p)]; },
}, '1 Samuel 17:43');
Pl(T85P, at(86), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => davi5(t),
  cam: (t, p) => { const m = ULT.dv.maoT; return [m[0] + 10, m[1] - lerp(40, 120, E.inOut(p)), 2.5]; },
}, '1 Samuel 17:43');
// 86. "E amaldiçoa Davi em nome dos deuses dele." os dois no vale: o tamanho de um e de outro
Pl(at(86), at(87), {
  set: (t) => valeC(t, {}),
  at: (t) => davi5(t) + gol5(t, { pose: { ...GRITA(t), brT: { to: [120 + Math.sin(t * 13) * 8, -330] } }, rosto: rostoG(t, 86, { a: at(86), b: at(87), r: { abre: 0.5 + Math.sin(t * 12) * 0.3 } }) }),
  cam: [[1000, 540, 1.12], [1040, 520, 1.22]],
}, '1 Samuel 17:43');
// 87. "'Venha aqui, e darei sua carne às aves do céu e aos animais do campo!'"
const T87A = pw(87, 'sua') - 0.3;
Pl(at(87), T87A, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = EZ.over(prog(t, at(87) + 0.1, at(87) + 0.45)); return gol5(t, { pose: { ...GOL_PE, tronco: 5, brN: { ang: [lerp(-4, 60, k), lerp(16, 150 - Math.sin(t * 9) * 16, k)] } }, rosto: rostoG(t, 87, { r: { olhar: [0.5, 0.6] } }) }); },
  cam: (t, p) => { const c = noRosto('gl', -60, 70); return [c[0], c[1], lerp(1.8, 2.0, p)]; },
}, '1 Samuel 17:44');
Pl(T87A, at(88), {
  set: (t) => valeC(t, {}),
  meio: (t) => '', 
  at: (t) => daviC({ x: 420, y: 1010, s: 1.25, pose: { ...POSE.pe, brT: { to: [84, -190] } }, propT: cajadoD, propAtras: true, vento: 0.5, rosto: { giro: 1, olhar: [0.6, -0.5] } }) + gol5(t, { x: 1300, s: 1.15, pose: { ...GOL_PE, tronco: 6, cab: 6, brT: { to: [140, -300] } }, propT: lancaC({ grossa: true, ang: -52, emb: 330, cima: 440 }), rosto: rostoG(t, 87, { r: { olhar: [0.5, 0.7] } }) }),
  cam: [[900, 470, 1.3], [940, 440, 1.42]],
}, '1 Samuel 17:44');
// 88. "Davi não para." anda para ele
Pl(at(88), at(89), {
  set: (t) => valeC(t, { foco: 'perto' }),
  at: (t, p, u) => { const ph = u * 0.9, x = 520 + ph * porCiclo(62, 1.1, 0.58); return daviC({ x, y: 930, s: 1.1, pose: { ...passo(ph), brT: { to: [84, -190] } }, propT: cajadoD, propAtras: true, propN: atiradeiraC(14, false, 96), vento: 0.7, rosto: { giro: 0.7, olhar: [0.6, -0.4], sobr: [0.8, -0.1] } }); },
  cam: (t, p) => { const c = noRosto('dv', 60, 50); return [c[0], c[1], lerp(2.0, 2.25, p)]; }, pp: 6,
}, '1 Samuel 17:45');
// 89. "'Você vem contra mim com espada, com lança e com dardo, mas eu vou contra você em nome do Senhor dos Exércitos, o Deus dos exércitos de Israel, a quem você desafiou.'"
const T89L = pw(89, 'lança') - 0.45, T89D = pw(89, 'dardo') - 0.45, T89M = pw(89, 'mas') - 0.25, T89I = pw(89, 'o') - 0.25, T89Q = pw(89, 'quem') - 0.45;
const GOLP = (t) => gol5(t, { pose: { ...GOL_PE, tronco: Math.sin(t * 1.5) * 0.8 } });
Pl(at(89), T89L, { set: (t) => valeC(t, { foco: 'perto', tropas: false }), at: (t) => gol5(t, { pose: { ...GOL_PE, brN: { ang: [44, 96] } } }), cam: (t, p) => { const c = ULT.gl.cint; return [c[0] + 70, c[1] + lerp(10, 60, p), 2.3]; } }, '1 Samuel 17:45');
Pl(T89L, T89D, { set: (t) => valeC(t, { foco: 'perto', tropas: false }), at: GOLP, cam: (t, p) => { const m = ULT.gl.maoT; return [m[0] - 10, m[1] - lerp(330, 480, E.inOut(p)), 2.6]; } }, '1 Samuel 17:45');
Pl(T89D, T89M, { set: (t) => valeC(t, { foco: 'perto', tropas: false }), at: GOLP, cam: (t, p) => { const c = ULT.gl.peito; return [c[0] + lerp(150, 180, p), c[1] - lerp(80, 140, p), 2.4]; } }, '1 Samuel 17:45');
Pl(T89M, T89I, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = E.inOut(prog(t, pw(89, 'nome') - 0.4, pw(89, 'senhor') + 0.1)); return davi5(t, { x: 900, s: 1.1, pose: { ...POSE.pe, tronco: -2 * k, cab: -4 * k, brT: { to: [84, -190] }, brN: { ang: [lerp(10, 150, k), lerp(30, 176, k)] } }, propN: null, rosto: { giro: 0.6, abre: voz(t, 89), olhar: [0.6, -0.5], sobr: [0.7, -0.1], piscar: piscar(t, 3) } }); },
  cam: (t, p) => { const c = noRosto('dv', 30, lerp(80, 20, E.inOut(p))); return [c[0], c[1], lerp(1.75, 1.6, E.inOut(p))]; },
}, '1 Samuel 17:45');
Pl(T89I, T89Q, { set: (t) => valeC(t, {}), cam: [[300, 520, 1.25], [100, 480, 1.5]] }, '1 Samuel 17:45');
Pl(T89Q, at(90), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = EZ.over(prog(t, T89Q + 0.1, T89Q + 0.4)); return davi5(t, { x: 900, s: 1.1, pose: { ...POSE.pe, tronco: 5 * k, brT: { to: [84, -190] }, brN: { ang: [lerp(10, 84, k), lerp(30, 90, k)] } }, propN: null, rosto: { giro: 0.7, abre: voz(t, 89), olhar: [0.7, -0.4], sobr: [0.9, -0.2] } }); },
  cam: (t, p) => { const c = noRosto('dv', 50, 40); return [c[0], c[1], lerp(2.1, 2.4, E.out(p))]; },
}, '1 Samuel 17:45');
// 90. "'Hoje mesmo o Senhor o entregará nas minhas mãos.'"
Pl(at(90), at(91), {
  set: (t) => valeC(t, { foco: 'perto' }),
  at: (t) => { const k = E.inOut(prog(t, pw(90, 'entregará') - 0.3, pw(90, 'mãos'))); return davi5(t, { x: 900, s: 1.1, pose: { ...POSE.pe, brT: { to: [84, -190] }, brN: { ang: [lerp(20, 50, k), lerp(60, 128, k)] } }, propN: null, rosto: { giro: 0.6, abre: voz(t, 90), olhar: [0.6, -0.4], sobr: [0.7, -0.1], piscar: piscar(t, 3) } }); },
  cam: (t, p) => { const c = noRosto('dv', 50, 90); return [c[0], c[1], lerp(1.6, 1.8, p)]; },
}, '1 Samuel 17:46');
// 91. "'E toda a terra saberá que há Deus em Israel.'" o vale inteiro, do alto
Pl(at(91), at(92), {
  set: (t) => valeC(t, {}),
  at: (t) => davi5(t, { s: 0.5 }) + gol5(t, { s: 0.5 }),
  cam: [[1000, 600, 1.2], [960, 520, 0.82]], ez: E.out,
}, '1 Samuel 17:46');
// 92. "'Todos que estão aqui saberão que não é por espada ou por lança que o Senhor concede vitória; pois a batalha é do Senhor.'"
const T92L = pw(92, 'ou') - 0.25, T92P = pw(92, 'pois') - 0.35;
Pl(at(92), T92L, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => fileiraIsr(t, ISR_F, { medo: 0.25, olhar: [0.8, 0] }),
  cam: [[760, 550, 1.4], [900, 550, 1.5]],
}, '1 Samuel 17:47');
Pl(T92L, T92P, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => gol5(t, { pose: { ...GOL_PE, cab: 5 }, rosto: { giro: 0.55, olhar: [0.5, 0.6], sobr: [1, -0.3 * p], boca: 'triste', piscar: piscar(t, 5) } }),
  cam: (t, p) => { const c = noRosto('gl', -60, lerp(-160, 30, E.inOut(p))); return [c[0], c[1], 2.1]; },
}, '1 Samuel 17:47');
Pl(T92P, at(93), {
  set: (t) => valeC(t, { foco: 'perto' }),
  at: (t) => davi5(t, { x: 900, s: 1.1, pose: { ...POSE.pe, brT: { to: [84, -190] }, brN: { ang: [10, 40] } }, rosto: { giro: 0.55, abre: voz(t, 92), olhar: [0.6, -0.4], sobr: [0.8, -0.1], piscar: 0 } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 30); return [c[0], c[1], lerp(2.2, 2.9, E.inOut(p))]; },
}, '1 Samuel 17:47');


// ====================================================================== planos6.js
// Planos 6: a pedra (frases 93 a 101; 1 Samuel 17:48-49), com o ator de corpo inteiro e o vale em camadas (cine.js).
// Mundo: Israel à esquerda, filisteus à direita. Davi olha para a direita; Golias, para a esquerda. Chão dos atores em y = 930.
const CH6 = 930;
const SOL6 = [1480, 250, 900, 0.42];
// quanto o ator anda por ciclo do passo (para o pé não escorregar)

// ================================================================ 93. "O gigante começa a andar na direção dele."
// (a) de perto, as caneleiras de bronze pisando o chão; (b) o gigante inteiro vindo
const T93B = pw(93, 'andar') - 0.1;
const F93 = F_GOL;
P(at(93), T93B, (t) => {
  const ph = 0.02 + (t - at(93)) * F93, s = 1.25, x = 1500 - (ph - 0.02) * porCiclo(108, s, 0.58);
  const L = valeC(t, { foco: 'perto', tropas: false });
  // batida de cada pé no chão: quando o ciclo passa por 0 e por 0,5
  let po = '', tr = [0, 0];
  for (let k = 0; k < 4; k++) { const tb = at(93) + (k * 0.5 - 0.02) / F93; if (tb > at(93) - 0.3) { const xb = 1500 - (k * 0.5) * porCiclo(108, s, 0.58) - 80; po += poC(t, tb, xb, CH6 + 4, { n: 5, r: 46, seed: k + 2, abre: 2.2, op: 0.7 }); const q = tremer(t, tb, 9, 0.4); tr = [tr[0] + q[0], tr[1] + q[1]]; } }
  L.push(atores(goliasC({ x, y: CH6, s, dir: -1, pose: GOL_ANDA(ph), propT: lancaG, propAtras: true, rosto: { giro: 0.6 } }) + po));
  L.push(primeiroPlano(4));
  const p = prog(t, at(93), T93B);
  return acabar(filmar(L, x - 60 + p * 30, 800, 2.35, tr), { sol: SOL6 });
}, '1 Samuel 17:48');
P(T93B, at(94), (t) => {
  const ph = 0.02 + (t - at(93)) * F93, s = 1.05, x = 1560 - (ph - 0.02) * porCiclo(108, s, 0.58) * 0.9;
  const L = valeC(t, {});
  L.push(atores(goliasC({ x, y: CH6, s, dir: -1, pose: GOL_ANDA(ph), propT: lancaG, propAtras: true, rosto: { giro: 0.6, sobr: [0.9, -0.1] } })));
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
  L.push(atores(daviC({ x, y: CH6, s: 1.2, pose, vento: corre ? 1 : 0, propN: fundaMao(corre ? 26 : 10), rosto: { giro: 0.78, sobr: [0.75, -0.2], olhar: [0.5, 0], piscar: piscar(t, 3), boca: 'reta' } }) +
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
  L.push(atores(a));
  const p = prog(t, at(95), at(96));
  return acabar(filmar(L, lerp(900, 960, p), 560, lerp(1.5, 1.62, p)), { sol: SOL6 });
});

// ================================================================ 96. "Pra frente, na direção da linha de batalha." o vale aberto: Davi corre e o gigante vem
const D96 = { s: 0.62, f: 2.3 }, G96 = { s: 0.66 };
const daviX96 = (t) => 300 + (t - at(96)) * 380;
P(at(96), at(97), (t) => {
  const L = valeC(t, {});
  const ph = (t - at(96)) * D96.f, x = daviX96(t);
  const gph = 0.1 + (t - at(96)) * F93, gx = 2250 - (gph - 0.1) * porCiclo(108, G96.s, 0.58);
  let po = '';
  for (let k = 0; k < 16; k++) { const tb = at(96) + (k * 0.5) / D96.f; po += poC(t, tb, daviX96(tb) - 30, CH6 - 30, { n: 3, r: 22, seed: k, vx: -40, dur: 0.9, op: 0.6 }); }
  L.push(atores(po + daviC({ x, y: CH6 - 34, s: D96.s, pose: passo(ph, { corre: true }), vento: 1, propN: fundaMao(28), rosto: { giro: 0.9, sobr: [0.7, -0.2] } }) +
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
  L.push(atores(dv));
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
  L.push(atores(poC(t, at(98) + 0.05, x + 60, CH6, { n: 6, r: 44, seed: 4, vx: 120, op: 0.8 }) + daviC({ ...dvo, braco: 1.16, vento: 1 - chega, propT: funda, rosto: { giro: 0.8, sobr: [0.9, -0.3], olhar: [0.6, -0.1], abre: solto ? 0.5 : 0.14, boca: 'dentes' } }) + pedra));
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
  L.push(atores(`<path d="M ${f1(xw - 330)} 596 Q ${f1(xw - 150)} 590 ${f1(xw - 10)} 600" stroke="#F4EBDD" stroke-width="16" stroke-linecap="round" fill="none" opacity="0.55"/><path d="M ${f1(xw - 200)} 604 L ${f1(xw - 20)} 604" stroke="#A9A49A" stroke-width="22" stroke-linecap="round" opacity="0.4"/>` + pedraC(xw, 600, 1.5, 8 + Math.sin(t * 40) * 6)));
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
  L.push(atores(gol + pedra));
  const tr = tremer(t, T99H, 26, 0.5), kk = E.out(prog(t, T99H, T99H + 0.5)), p = prog(t, T99C, at(100));
  // a câmera fica presa no lugar onde a cabeça estava (para a cabeça ir para trás dentro do quadro)
  return acabar(filmar(L, 1000 + p * 24 + kk * 34, 350 - p * 10, lerp(1.42, 1.54, p) + kk * 0.1, tr), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 100. "E fica encravada." bem de perto: a pedra na testa, os olhos fechando
P(at(100), at(101), (t) => {
  const L = valeC(t, { foco: 'perto', tropas: false });
  const fecha = E.inOut(prog(t, seg(100) + 0.45, fim(100) + 0.4));
  const pose = { ...POSE.firme, tronco: -4 + fecha * 6, cab: -12 + fecha * 14, quadril: [-10 + fecha * 14, fecha * 10], brT: { to: [110, -330 + fecha * 40] }, brN: { ang: [-20, 0] } };
  L.push(atores(goliasC({ x: GX99, y: CH6 + 260, s: GS99, dir: -1, pose, naTesta,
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
  L.push(atores(lan + dav + gol + po));
  L.push(primeiroPlano(10));
  const tr = tremer(t, T101B, 38, 0.9), p = prog(t, at(101), at(102));
  return acabar(filmar(L, lerp(1000, 940, E.inOut(p)), lerp(600, 620, p), lerp(1.12, 1.0, E.out(p)), tr), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 102 a 107: depois da pedra (1 Samuel 17:50-52)
const GXC = 1330, GSC = 0.92;
const CAIDO = { quadril: [0, 8], tronco: 6, cab: 14, brT: { ang: [60, 80] }, brN: { ang: [50, 70] }, peN: [-30, 0, 30], peT: [20, 0, 30] };
const golCaido = (o = {}) => goliasC({ x: GXC, y: CH6 - 20, s: GSC, dir: -1, pose: CAIDO, rot: 88, naTesta, sombra: false, rosto: { giro: 0.7, piscar: 1, boca: 'reta' }, ...o });
const lancaChao = `<g transform="translate(${GXC + 60} ${CH6 - 20}) rotate(93) scale(${GSC * 1.1})">${lancaC({ grossa: true, emb: 0, cima: 760 })(0, 0)}</g>`;
// 102. "Sem espada na mão, com uma atiradeira e uma pedra, Davi derrubou o filisteu."
Pl(at(102), at(103), {
  set: (t) => valeC(t, {}),
  at: (t) => lancaChao + daviC({ x: 560, y: CH6 - 20, s: 0.7, pose: { ...POSE.pe, tronco: 3 + Math.sin(t * 3) * 1.2, brT: { ang: [10, 30] } }, propT: atiradeiraC(6 + Math.sin(t * 2) * 5, false, 110), vento: 0.4, rosto: { giro: 0.8, olhar: [0.5, 0.5], sobr: [0.3, 0.1] } }) + golCaido() + poC(t, at(102) - 1.6, GXC - 420, CH6 - 10, { n: 10, r: 110, seed: 3, abre: 2.6, sobe: 60, dur: 3.4, op: 0.5 }),
  cam: (t, p) => { const k = E.inOut(prog(t, at(102), pw(102, 'atiradeira'))); return [lerp(940, 640, k), lerp(620, 700, k), lerp(1.0, 1.9, k)]; }, pp: 10,
}, '1 Samuel 17:50');
// 103. "Ele corre, sobe em cima do gigante, tira a espada da bainha do próprio Golias, e acaba com ele usando a arma dele."
const T103S = pw(103, 'sobe') - 0.3, T103T = pw(103, 'tira') - 0.3, T103A = pw(103, 'acaba') - 0.45;
Pl(at(103), T103S, {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * 2.5, x = Math.min(400, 0 + ph * porCiclo(118, 0.8, 0.36) * 0.8); return lancaChao + golCaido() + daviC({ x, y: CH6 - 10, s: 0.8, pose: passo(ph, { corre: true }), vento: 1, rosto: { giro: 0.8, sobr: [0.8, -0.1] } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 200, 720, 1.25], pp: 9,
}, '1 Samuel 17:51');
// a subida: agacha (antecipação), salta em arco com as pernas recolhidas, pousa amortecendo em cima das costas do gigante e se ergue
// ele corre pela frente do gigante caído e sobe com um passo: os pés pisam DENTRO da silhueta das costas, com sombra de contato
const SOBE_X0 = 730, SOBE_Y0 = CH6 + 36, EM_CIMA = [880, CH6 - 78];
const sombraPe = (op) => `<ellipse cx="${EM_CIMA[0] + 4}" cy="${EM_CIMA[1] + 6}" rx="74" ry="13" fill="#201018" opacity="${r3(0.3 * op)}"/>`;
const S_AGACHA = { quadril: [0, 44], tronco: 24, cab: -6, brN: { ang: [-46, 10] }, brT: { ang: [-36, 20] }, peN: [-26, 0, 0], peT: [30, 0, 0] };
const S_AR = { quadril: [0, 30], tronco: 14, cab: -4, brN: { ang: [70, 120] }, brT: { ang: [50, 100] }, peN: [34, -8, 10], peT: [-30, -4, 40] };
const S_POUSO = { quadril: [0, 46], tronco: 20, cab: 4, brN: { ang: [40, 80] }, brT: { ang: [-30, 30] }, peN: [-22, 0, 0], peT: [30, 0, 0] };
const S_EMPE = { ...POSE.firme, brN: { ang: [8, 26] }, brT: { ang: [-8, 14] } };
Pl(T103S, T103T, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => {
    const a = T103S, sai = a + 0.18, cai = a + 0.5, k = prog(t, sai, cai), arco = Math.sin(k * Math.PI) * 52;
    const pose = poseKf(t, [[a, passo(0.2, { corre: true })], [sai, S_AGACHA, E.out], [lerp(sai, cai, 0.45), S_AR, E.inOut], [cai, S_AR], [cai + 0.12, S_POUSO, E.out], [cai + 0.5, S_EMPE, E.inOut]]);
    return lancaChao + golCaido() + sombraPe(k) + daviC({ x: lerp(SOBE_X0, EM_CIMA[0], E.sine(k)), y: lerp(SOBE_Y0, EM_CIMA[1], E.out(k)) - arco, s: 0.8, sombra: false, vento: 0.6 * Math.sin(k * Math.PI), pose, rosto: { giro: 0.75, olhar: [0.5, 0.7], sobr: [0.8, -0.1] } });
  },
  cam: [[820, 740, 1.36], [880, 730, 1.46]],
}, '1 Samuel 17:51');
const espadaG = (ang) => espadaC(ang, 250);
Pl(T103T, T103A, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => { const desce = E.inOut(prog(t, T103T, T103T + 0.4)), k = E.inOut(prog(t, T103T + 0.5, pw(103, 'bainha') + 0.25)), d = desce * (1 - k);
    return lancaChao + golCaido({ semEspada: true }) + sombraPe(1) + daviC({ x: EM_CIMA[0], y: EM_CIMA[1], s: 0.8, sombra: false, pose: { ...POSE.firme, quadril: [0, d * 26], tronco: lerp(2, 34, d) - k * 4, cab: d * 8, brN: { to: [lerp(60, 118, Math.max(d, k)), lerp(-150, -60, d) - k * 250], dobra: 1 }, brT: { ang: [lerp(-8, 40, d) - k * 30, lerp(14, 70, d) - k * 30] } }, propN: desce > 0.9 ? espadaG(lerp(150, 6, k)) : null, rosto: { giro: 0.75, olhar: [0.5, lerp(0.8, -0.3, k)], sobr: [0.8, -0.1], boca: 'dentes', abre: 0.2 * k } }); },
  cam: [[880, 730, 1.46], [900, 690, 1.55]],
}, '1 Samuel 17:51');
// em silhueta contra o sol; a câmera sobe para o céu antes do golpe (sem sangue, sem mostrar)
P(T103A, at(104), (t) => {
  const p = prog(t, T103A, at(104)), k = E.inOut(prog(t, T103A, pw(103, 'acaba') + 0.1)), desce = E.inOut(prog(t, pw(103, 'arma') - 0.5, pw(103, 'arma') - 0.2));
  const L = valeC(t, { ceu: 'dcCeuTarde', sol: [1060, 330], tropas: false });
  const a = golCaido({ semEspada: true }) + daviC({ x: EM_CIMA[0], y: EM_CIMA[1], s: 0.8, sombra: false, pose: { ...POSE.firme, tronco: lerp(-2, -8, k) + desce * 20, brN: { to: [lerp(124, 60, k) + desce * 60, lerp(-300, -420, k) + desce * 120], dobra: 1 }, brT: { to: [lerp(140, 80, k) + desce * 60, lerp(-276, -400, k) + desce * 120], dobra: 1 } }, propN: espadaG(lerp(8, -14, k) + desce * 50), rosto: { giro: 0.75 } });
  L.push(camada(1, a, 'dcSilhueta'));
  const sobe = E.inOut(prog(t, pw(103, 'usando') - 0.3, pw(103, 'arma') - 0.25));
  return acabar(filmar(L, EM_CIMA[0], lerp(640, 40, sobe), lerp(1.25, 1.4, p)), { sol: [960, lerp(380, 700, sobe), 900, 0.6], tom: '#F08A3C', tomOp: 0.4 });
}, '1 Samuel 17:51');
// 104. "Do outro lado do vale, os filisteus veem que o campeão deles está morto."
const FIL_F = [[560, 1.2, 0, 0.62, 30], [900, 1.3, 1, 0.7, 44], [1240, 1.2, 2, 0.66, 34], [1560, 1.26, 3, 0.62, 40]];
Pl(at(104), at(105), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => fileiraFil(t, FIL_F, { medo: E.out(prog(t, pw(104, 'veem') - 0.2, pw(104, 'veem') + 0.4)) }),
  cam: [[1000, 560, 1.36], [1060, 550, 1.6]],
}, '1 Samuel 17:51');
// 105. "E fogem."
Pl(at(105), at(106), {
  set: (t, p, u) => valeC(t, { fuga: Math.min(1, u * 0.6) }),
  at: (t, p, u) => { let s = ''; FIL_F.forEach(([x, k, i], n) => { const ph = u * 2.5 + n * 0.3; s += soldadoFilC({ x: x + ph * porCiclo(118, 0.8, 0.36) * 0.8 - n * 80, y: 930 + n * 8, s: 0.8, pose: passo(ph, { corre: true }), rosto: { giro: 0.8, arreg: 0.9, boca: 'o', abre: 0.5, sobr: [-0.5, 0.8] } }, i); }); return s; },
  cam: (t, p, u) => [1100 + u * 160, 590, 1.05], pp: 5,
}, '1 Samuel 17:51');
// 106. "Os homens de Israel e de Judá dão o grito de guerra." lanças para o alto
Pl(at(106), at(107), {
  set: (t, p) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => { const k = EZ.over(prog(t, pw(106, 'grito') - 0.3, pw(106, 'grito'))); return fileiraIsr(t, ISR_F, { olhar: [0.8, 0], abre: (n) => k * (0.55 + Math.sin(t * 10 + n) * 0.25), rosto: { boca: 'dentes', sobr: [0.8, 0] }, pose: { tronco: 4, brT: { to: [70, -250 - k * 150] }, brN: { ang: [k * 24, 24 + k * 100] } } }); },
  cam: (t, p) => [900, 540, lerp(1.3, 1.42, p), tremer(t, pw(106, 'grito') - 0.05, 8, 0.5)],
}, '1 Samuel 17:52');
// 107. "O mesmo exército que fugia de medo agora corre atrás dos filisteus, até a entrada de Gate."
const T107G = pw(107, 'até') - 0.3;
Pl(at(107), T107G, {
  set: (t, p, u) => valeC(t, { grito: Math.min(1, u * 0.35), fuga: 1 }),
  at: (t, p, u) => { let s = ''; for (let i = 0; i < 6; i++) { const ph = u * 1.9 + i * 0.37, x = -900 + i * 230 + u * 1.9 * porCiclo(118, 0.9, 0.36) * 0.8; s += soldadoIsrC({ x, y: 920 + (i % 3) * 12, s: 0.9, pose: { ...passo(ph, { corre: true }), brT: { to: [100, -290] } }, propT: lancaC({ ang: 16, emb: 250, cima: 330 }), propAtras: true, rosto: { giro: 0.8, abre: 0.5, boca: 'dentes', sobr: [0.8, 0] } }, i); } return s; },
  cam: (t, p, u) => [-250 + u * 1.9 * porCiclo(118, 0.9, 0.36) * 0.8, 600, lerp(1.15, 1.05, p)],
}, '1 Samuel 17:52');
const gateC = (t, u) => { const L = ceuC({ ceu: 'dcCeuTarde', sol: [1500, 420] });
  L.push(camada(0.1, memo('serra1', () => serras(11, 520, 110, '#B9B7C6') + serras(12, 570, 80, '#C9C1BE'))));
  L.push(camada(0.5, memo('gate', () => `<clipPath id="dcClipGate"><rect x="900" y="360" width="1800" height="340"/></clipPath><g clip-path="url(#dcClipGate)">` + muro(900, 360, 2700, 700, MURO, 13, 60) + `</g>` + `<rect x="900" y="360" width="1800" height="340" fill="none" ${stk(6)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<rect x="${900 + i * 150}" y="320" width="90" height="46" fill="#E2CBB0" ${stk(5)}/>`).join('') + `<rect x="1560" y="250" width="480" height="450" fill="#D9C2A6" ${stk(6)}/><path d="M 1680 700 L 1680 500 Q 1800 400 1920 500 L 1920 700 Z" fill="#2A1D18" ${stk(6)}/>` + [0, 1, 2, 3].map((i) => `<rect x="${1560 + i * 130}" y="206" width="90" height="48" fill="#D9C2A6" ${stk(5)}/>`).join('') + `<rect x="-3000" y="560" width="8000" height="160" fill="url(#dcNevoa)" opacity="0.5"/>`)));
  L.push(camada(0.8, tropaLonge(1250 + u * 60, 1800, () => 742, 26, 7, 1, { h: 40, pulo: t * 11, dx: (i) => u * (30 + i * 4) }) + tropaLonge(-200 + u * 170, 900 + u * 170, () => 760, 30, 5, 0, { h: 44, pulo: t * 10, inclina: 18 })));
  L.push(atores(memo('terrenoG', () => terreno(33, 700, {}))));
  return L; };
P(T107G, at(108), (t) => { const p = prog(t, T107G, at(108)); return acabar(filmar(gateC(t, t - T107G), lerp(1150, 1500, E.out(p)), lerp(560, 520, p), lerp(0.95, 1.2, E.out(p))), { sol: [1500, 420, 900, 0.5], tom: '#F08A3C', tomOp: 0.3 }); }, '1 Samuel 17:52');


// ====================================================================== planos7.js
// Planos 7: "de quem você é filho?" (frases 108 a 114; 1 Samuel 17:55-58).
const T108S = pw(108, 'saul') - 0.3, T108A = pw(108, 'abner') - 0.3;
const saul7 = (t, o = {}) => saulC({ x: 820, y: 930, s: 1.04, pose: SAUL_OUVE, rosto: { giro: 0.6, piscar: piscar(t, 7), olhar: [0.7, 0.1] }, ...o });
const abner7 = (t, o = {}) => abnerC({ x: 1180, y: 936, s: 1.04, dir: -1, pose: POSE.firme, rosto: { giro: 0.55, piscar: piscar(t, 4), olhar: [0.6, -0.1] }, ...o });
const trouxaC = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})"><path d="M -8 0 C -70 30 -74 120 0 130 C 74 120 70 30 8 0 Z" fill="#7A5A46" ${stk(6)}/><path d="M -30 40 Q 0 60 34 36 M -40 84 Q 0 100 40 80" fill="none" stroke="#5A4032" stroke-width="5" stroke-linecap="round"/><path d="M -16 2 L -30 -24 M 14 2 L 30 -22" ${stk(9)}/></g>`;
// 108. "Quando viu o rapaz avançar contra o gigante, Saul tinha perguntado ao comandante do exército: 'Abner, quem é o pai daquele rapaz?'"
Pl(at(108), T108S, {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * 0.95, x = 620 + ph * porCiclo(62, 0.6, 0.58); return golC({ x: 1900, s: 0.5, rosto: { giro: 0.6 } }) + daviC({ x, y: 930, s: 0.6, pose: passo(ph), propN: atiradeiraC(14, false, 96), rosto: { giro: 0.8 } }); },
  cam: [[1000, 620, 1.25], [1100, 600, 1.1]], fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:55');
Pl(T108S, T108A, {
  set: (t) => campoC(t, {}),
  at: (t) => saul7(t, { pose: { ...SAUL_OUVE, tronco: 3 }, rosto: { giro: 0.7, olhar: [0.8, 0.2], sobr: [-0.3, 0.5], piscar: piscar(t, 7) } }) + abner7(t, { dir: 1, x: 1120, rosto: { giro: 0.75, olhar: [0.8, 0.2], piscar: piscar(t, 4) } }),
  cam: [[980, 560, 1.35], [960, 550, 1.45]], fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:55');
Pl(T108A, at(109), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => saul7(t, { x: 900, pose: { ...SAUL_OUVE, tronco: 3, brN: { ang: [70, 84] } }, rosto: { giro: 0.6, abre: voz(t, 108, T108A), olhar: [0.7, 0], sobr: [-0.4, 0.6], piscar: piscar(t, 7) } }),
  cam: (t, p) => { const c = noRosto('sa', 50, 60); return [c[0], c[1], lerp(1.9, 2.15, p)]; }, fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:55');
// 109. "'Juro por tua vida, ó rei, que eu não sei.'" Abner abre as mãos
Pl(at(109), at(110), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = EZ.over(prog(t, pw(109, 'não') - 0.4, pw(109, 'não'))); return abner7(t, { x: 1000, pose: { ...POSE.firme, tronco: -2, brN: { ang: [lerp(-12, 40, k), lerp(10, 112, k)] }, brT: { ang: [lerp(14, 26, k), lerp(30, 104, k)] } }, rosto: { giro: 0.55, abre: voz(t, 109), olhar: [0.6, 0], sobr: [-0.4, 0.7 * k], piscar: piscar(t, 4) } }); },
  cam: (t, p) => { const c = noRosto('ab', -40, 80); return [c[0], c[1], lerp(1.8, 1.95, p)]; }, fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:55');
// 110. "'Descubra quem é o pai dele.'"
Pl(at(110), at(111), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => saul7(t, { x: 900, rosto: { giro: 0.55, abre: voz(t, 110), olhar: [0.7, 0], sobr: [0.5, 0], piscar: piscar(t, 7) } }),
  cam: (t, p) => { const c = noRosto('sa', 30, 40); return [c[0], c[1], lerp(2.2, 2.5, p)]; }, fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:56');
// 111. "Quando Davi volta, Abner leva ele até o rei." os dois andando para a tenda
const TARDE7 = { sol: [1560, 420, 900, 0.5], tom: '#F08A3C', tomOp: 0.3 };
Pl(at(111), at(112), {
  set: (t) => campoC(t, { rei: [1900, 1.25], ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t, p, u) => { const ph = u * 0.9, x = 420 + ph * porCiclo(62, 1.0, 0.58); return abnerC({ x: x + 300, y: 930, s: 1.02, pose: passo(ph + 0.3), rosto: { giro: 0.8 } }) + daviC({ x, y: 936, s: 1.0, pose: { ...passo(ph), brN: { ang: [6, 20] } }, propN: trouxaC, rosto: { giro: 0.8 } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 330, 610, lerp(1.2, 1.12, p)], fim: TARDE7, pp: 5,
}, '1 Samuel 17:57');
// 112. "Davi ainda está segurando a cabeça do gigante." só a trouxaC fechada na mão
const davi7 = (t, o = {}) => daviC({ x: 760, y: 934, s: 1.06, pose: { ...POSE.pe, brN: { ang: [6, 20] } }, propN: trouxaC, rosto: { giro: 0.6, olhar: [0.6, -0.5], piscar: piscar(t, 3) }, ...o });
Pl(at(112), at(113), {
  set: (t) => campoC(t, { foco: 'perto', ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t) => davi7(t, { x: 900 }),
  cam: (t, p) => { const m = ULT.dv.maoN, c = ULT.dv.cab; return [lerp(c[0], m[0], 0.4) + 20, lerp(c[1] + 60, m[1] - 60, E.inOut(p)), lerp(1.6, 2.0, E.inOut(p))]; }, fim: TARDE7,
}, '1 Samuel 17:57');
// 113. "E Saul pergunta: 'De quem você é filho, meu jovem?'"
Pl(at(113), at(114), {
  set: (t) => campoC(t, { rei: [1620, 1.25], ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t) => davi7(t) + saulT(t, { pose: { ...SAUL_OUVE, tronco: 6, cab: 6, brN: { ang: [30, 100 + Math.sin(t * 4) * 8] } }, rosto: { giro: 0.6, abre: voz(t, 113, pw(113, 'de') - 0.1), olhar: [0.6, 0.6], sobr: [-0.4, 0.6], piscar: piscar(t, 7) } }),
  cam: [[980, 560, 1.35], [1020, 540, 1.55]], fim: TARDE7,
}, '1 Samuel 17:58');
// 114. "E o rapaz responde: 'Sou filho de teu servo Jessé, de Belém.'"
Pl(at(114), at(115), {
  set: (t) => campoC(t, { foco: 'perto', ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t) => davi7(t, { x: 900, s: 1.1, rosto: { giro: 0.5, abre: voz(t, 114, pw(114, 'sou') - 0.1), olhar: [0.6, -0.5], boca: 'sorri', piscar: piscar(t, 3) } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 40); return [c[0], c[1], lerp(1.9, 2.6, E.inOut(p))]; }, fim: TARDE7,
}, '1 Samuel 17:58');


// ====================================================================== planos9.js
// Planos 9: a chamada de 2027 (frases 115 a 117). O celular com o plano do app (o de stories-2027-constancia, o mesmo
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
const T_CEL = at(115), T_BAIXA = pw(116, 'baixa') - 0.1;
P(T_CEL, T_BAIXA, (t) => {
  const abre = E.out(prog(t, pw(115, '2027') - 0.1, pw(115, '2027') + 0.5)), caps = prog(t, pw(115, '2027') + 0.3, pw(115, '2027') + 1.7) * 3;
  let s = `<rect x="-300" y="-300" width="2520" height="1700" fill="#EAF3FD"/><circle cx="960" cy="520" r="760" fill="url(#jzGlowW)" opacity="0.9"/>`;
  const rot = lerp(-7, -1.5, EZ.over(prog(t, T_CEL, T_CEL + 0.5))) + Math.sin(t * 1.3) * 0.5;
  s += celularGrande(960, 452, 0.64, telaPlano(t, T_CEL, { abre, caps }), { rot });
  const z = kf(t, [[T_CEL, 1.3], [T_CEL + 0.35, 0.98, EZ.snap], [T_BAIXA, 1.08]]);
  return out(cam(s, 960, 520, z), { vig: 0.4 });
}, null);
som(pw(115, '2027'), 'toque', 0.25);
const FIM = [{ a: T_BAIXA, b: DURATION + 1, f: (t) => endCard(t, T_BAIXA, ['1 Samuel 16', '1 Samuel 17'], { soApp: true }), ref: null, end: true, cut: true }];
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png', 'assets/icon.png'];


// ====================================================================== linha do tempo
// corte seco entre os planos; a legenda tem a sombra embaixo; o fim é o celular com o plano e o cartão final do longo
function comLegenda(lista) { return lista.map((c) => ({ ...c, cut: true, dark: true, f: (t) => { AGORA = t; const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: (r.html || '') + REF_CSS }; } })); }
// o corte entre duas frases cai junto da primeira palavra (0,08 s antes dela), não 0,25 s antes: os planos são
// escritos com at(i) (0,25 s antes da frase) e o corte é levado para perto da palavra aqui
const CORTE_NA_PALAVRA = 0.17, _ats = SEGS.map((_, i) => at(i));
const _cola = (x) => (_ats.some((v, i) => i > 0 && Math.abs(v - x) < 1e-6) ? x + CORTE_NA_PALAVRA : x);
SHOTS.forEach((c) => { c.a = _cola(c.a); c.b = _cola(c.b); });
SHOTS.sort((x, y) => x.a - y.a);
SHOTS[0].a = 0;
const SCENES = [...comLegenda(SHOTS), ...FIM];
const SOM = () => SONS.slice().sort((x, y) => x[0] - y[0]);
