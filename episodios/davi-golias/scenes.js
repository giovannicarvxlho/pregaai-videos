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

// ---------------------------------------------------------------------- planos (cada planos*.js acrescenta os seus)
const SHOTS = [], SONS = [];
const P = (a, b, f, ref = null) => SHOTS.push({ a, b, f, ref });
const som = (t, nome, vol, dur) => SONS.push(dur ? [t, nome, vol, dur] : [t, nome, vol]);

// ====================================================================== planos1.js
// Planos 1: o gancho e o gigante no vale de Elá (frases 0 a 26; 1 Samuel 17:1-11; 9:2; 10:23)
// boca de quem fala: abre no ritmo da narração entre a e b
const boca = (t, a, b) => falar(t, a, b);
// fala do personagem durante a frase i (ou um pedaço)
const falaDe = (t, i) => boca(t, seg(i), fim(i));

// ---------------------------------------------------------------- Golias visto de baixo (gancho e os gritos)
// horizonte bem baixo, o céu ocupando o quadro, Israel minúsculo ao longe; lança erguida na mão direita
function golBaixo(t, o = {}) {
  let s = ceu(t, { y: 70, sol: [330, 190], n: 5, id: o.ceu });
  s += `<path d="M -1400 935 C -600 905 400 925 1200 910 C 2000 895 2700 925 3300 915 L 3300 1600 L -1400 1600 Z" fill="${o.chao || '#B9A67E'}" ${stk(5)}/>`;
  for (let i = 0; i < 16; i++) s += soldadoIsr({ x: 90 + i * 30, y: 922 + (i % 2) * 6, s: 0.055, t, noShadow: true }, i);
  const abre = o.grita ? Math.max(0.35, o.grita) : 0;
  const ergue = o.ergue ?? 1;   // 0 = lança ao lado do corpo, 1 = erguida
  const mao = [lerp(150, 176, ergue), lerp(-150, -400, ergue)];
  s += golias({ x: 1010, y: 1032, s: 1.12, t, bob: resp(t), face: { open: abre, curve: -0.4, brow: [[1, 0], [1, 0]] },
    armR: { to: mao, bend: 1, prop: lanca({ grossa: true, ang: lerp(4, 8, ergue), emb: lerp(200, 230, ergue), cima: lerp(330, 330, ergue) }), propBack: true } });
  // pedras em primeiro plano (a câmera está no chão)
  s += `<ellipse cx="160" cy="1060" rx="230" ry="70" fill="#8E7E62" ${stk(6)}/><ellipse cx="1830" cy="1070" rx="260" ry="80" fill="#857558" ${stk(6)}/>`;
  return s;
}
// ---------------------------------------------------------------- vale com gente no meio
// figs: função (t) que devolve os bonecos no vale (desenhados depois das tropas)
function noVale(t, o, figs) { return vale(t, o) + (figs ? figs(t) : ''); }

// ================================================================ 0. "Mandem-me um homem para lutar sozinho comigo."
P(0, at(1), (t) => {
  const [cx, cy, z] = camPlano(t, 0, at(1), [1010, 620, 1.12], [1010, 540, 0.99]);
  return out(olhar(golBaixo(t, { grita: falaDe(t, 0) }), cx, cy, z, ...tremor(t, pw(0, 'homem'), 5, 0.4)));
}, '1 Samuel 17');
som(0.05, 'vento_deserto', 0.25, 3.2); som(pw(0, 'homem'), 'tambor', 0.35);

// ================================================================ 1. "O grito atravessa o vale inteiro." Davi e Golias frente a frente, os exércitos ao fundo
const DAV_V = { x: 690, y: 975, s: 0.5 }, GOL_V = { x: 1250, y: 985, s: 0.93 };
P(at(1), at(2), (t) => {
  const s = noVale(t, {}, (t) => davi({ ...DAV_V, t, bob: resp(t), atiradeira: 0, face: { look: [0.8, 0] } }) + golias({ ...GOL_V, t, bob: resp(t, 1), face: { open: 0.15, look: [-0.8, 0] } }));
  const [cx, cy, z] = camPlano(t, at(1), at(2), [960, 640, 0.9], [960, 690, 1.06]);
  return out(olhar(s, cx, cy, z));
});
som(at(1), 'vento_a', 0.25, 2.2);

// ================================================================ 2. "Quem grita é um gigante de quase três metros, coberto de bronze."
// Golias inteiro no vale; a câmera sobe dos pés ao capacete; um brilho corre pelo bronze em "bronze"
function golPe(t, o = {}) {
  let s = chaoVale(t, { hz: 700, sol: [1500, 160] });
  s += golias({ x: o.x || 960, y: o.y || 1045, s: o.s || 1.0, t, bob: resp(t), face: o.face || {}, ...(o.extra || {}) });
  if (o.brilho != null && o.brilho > 0 && o.brilho < 1) { const y = lerp(1000, 520, o.brilho); s += brilho((o.x || 960) + 40, y, 120, 0.6 * Math.sin(PI * o.brilho), 'jzGlowW'); }
  return s;
}
P(at(2), at(3), (t) => {
  const [cx, cy, z] = camPlano(t, at(2), at(3), [960, 820, 1.35], [960, 560, 0.98]);
  return out(olhar(golPe(t, { brilho: prog(t, pw(2, 'bronze') - 0.1, pw(2, 'bronze') + 0.7) }), cx, cy, z));
});
som(pw(2, 'gigante'), 'passos_terra', 0.4, 1.4);

// ================================================================ 3-4. o exército de Israel na colina, parado
// uma fileira de soldados de Israel de perto (plano médio), contra o céu
function linhaIsr(t, o = {}) {
  let s = ceu(t, { y: 90, sol: o.sol, id: o.ceu });
  s += `<path d="M -1400 760 C -400 720 800 750 1600 730 C 2400 710 2900 740 3300 750 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(6)}/>`;
  const n = o.n || 7, recua = o.recua || 0, grito = o.grito;
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) {
    const j = i + k * n, x = (k ? 270 : 130) + i * 270 - (k ? 0 : 0) - recua * (60 + (j % 3) * 20), y = 790 + (k ? 0 : 230);
    const sc = k ? 0.42 : 0.6, look = o.look ? o.look(t, j) : [0, 0];
    s += soldadoIsr({ x, y, s: sc, t, bob: resp(t, j), walk: o.anda ? t * 9 + j : null, medo: o.medo, grito, face: { look, ...(o.face ? o.face(t, j) : {}) }, ang: grito ? 22 : 4 }, j);
  }
  return s;
}
P(at(3), at(4), (t) => {
  const [cx, cy, z] = camPlano(t, at(3), at(4), [960, 560, 1.0], [960, 600, 1.1]);
  return out(olhar(linhaIsr(t, { look: () => [0.6, 0] }), cx, cy, z));
});
P(at(4), at(5), (t) => {
  // "Ninguém se mexe.": de perto, só os olhos andam
  const [cx, cy, z] = camPlano(t, at(4), at(5), [1060, 640, 1.55], [1060, 640, 1.75]);
  return out(olhar(linhaIsr(t, { look: (t, j) => [kf(t, [[seg(4), 0.6], [seg(4) + 0.4, -0.5], [fim(4), 0.6]]), 0], face: () => ({ wide: 0.4 }) }), cx, cy, z));
});
som(at(3), 'vento_a', 0.2, 3.5);

// ================================================================ 5. "Já faz quarenta dias." O céu passa depressa por cima do vale
P(at(5), at(6), (t) => {
  const p = prog(t, at(5), at(6)), sol = [lerp(-200, 2200, p), 260 - 200 * Math.sin(PI * p)];
  const s = vale(t * 18, { sol }) + golias({ x: 1250, y: 860, s: 0.45, t, face: { open: 0.4 } }) + escuro(0.25 * Math.sin(PI * ((p * 3) % 1)), '#1A1220');
  const [cx, cy, z] = camPlano(t, at(5), at(6), [960, 600, 1.05], [960, 600, 0.9]);
  return out(olhar(s, cx, cy, z));
});
som(at(5), 'trevas_vento', 0.22, 1.8);

// ================================================================ 6. "de manhã e de tarde, e grita a mesma coisa." de manhã (céu dourado) e de tarde (céu vermelho)
const T6M = pw(6, 'manhã') - 0.25, T6T = pw(6, 'tarde') - 0.25;
P(at(6), T6M, (t) => {
  const [cx, cy, z] = camPlano(t, at(6), T6M, [960, 620, 0.92], [1150, 640, 1.08]);
  return out(olhar(noVale(t, {}, (t) => golias({ x: 1250, y: 900, s: 0.6, t, walk: t * 5, face: {} })), cx, cy, z));
});
P(T6M, T6T, (t) => {
  const [cx, cy, z] = camPlano(t, T6M, T6T, [1010, 600, 1.12], [1010, 560, 1.0]);
  return out(olhar(golBaixo(t, { ceu: 'jzSkyGold', grita: boca(t, T6M, T6T) * 0.7 + 0.3 }), cx, cy, z), { vig: 1.1 });
});
P(T6T, at(7), (t) => {
  const [cx, cy, z] = camPlano(t, T6T, at(7), [1010, 560, 1.0], [1010, 600, 1.12]);
  return out(olhar(golBaixo(t, { ceu: 'jzSkyRed', chao: '#8A6A52', grita: boca(t, T6T, at(7)) * 0.7 + 0.3 }), cx, cy, z), { vig: 1.3 });
});
som(pw(6, 'grita'), 'clamor', 0.2);

// ================================================================ 7. "E, em quarenta dias, ninguém teve coragem de ir." de trás da linha de Israel, o vale vazio
P(at(7), at(8), (t) => {
  const s = vale(t) + golias({ x: 1320, y: 880, s: 0.42, t, face: {} });
  const [cx, cy, z] = camPlano(t, at(7), at(8), [300, 560, 1.4], [700, 620, 0.95]);
  return out(olhar(s, cx, cy, z));
});

// ================================================================ 8-10. as duas colinas e o vale (17:1-3)
P(at(8), at(9), (t) => { const [cx, cy, z] = camPlano(t, at(8), at(9), [2150, 520, 1.5], [2000, 540, 1.3]); return out(olhar(vale(t), cx, cy, z)); }, '1 Samuel 17:1-3');
P(at(9), at(10), (t) => { const [cx, cy, z] = camPlano(t, at(9), at(10), [-150, 520, 1.3], [-50, 540, 1.45]); return out(olhar(vale(t), cx, cy, z)); });
P(at(10), at(11), (t) => { const [cx, cy, z] = camPlano(t, at(10), at(11), [960, 700, 1.5], [960, 640, 0.72], EZ.snap); return out(olhar(vale(t), cx, cy, z)); });
som(at(8), 'vento_deserto', 0.2, 6);

// ================================================================ 11. "Do acampamento filisteu sai um guerreiro chamado Golias, da cidade de Gate."
// Golias desce a colina dos filisteus, andando; a câmera vai atrás
P(at(11), at(12), (t) => {
  const p = prog(t, at(11), at(12)), gx = lerp(1980, 1500, p), gy = colinaD(gx) + 40;
  const s = vale(t) + golias({ x: gx, y: gy, s: 0.32, t, walk: t * 6, face: {} });
  const [cx, cy, z] = camPlano(t, at(11), at(12), [2000, 560, 1.7], [1560, 640, 1.5]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:4');
som(at(11), 'passos_terra', 0.35, 4.4);

// ================================================================ 12. "Dois metros e noventa centímetros de altura." ao lado do escudeiro, a câmera sobe
P(at(12), at(13), (t) => {
  const s = chaoVale(t, { hz: 700, sol: [1500, 160] }) + golias({ x: 1060, y: 1045, s: 1.0, t, bob: resp(t) }) + escudeiro({ x: 700, y: 1045, s: 0.55, t, bob: resp(t, 2), face: { look: [0.8, -0.5] } });
  const [cx, cy, z] = camPlano(t, at(12), at(13), [800, 800, 1.3], [960, 560, 0.98]);
  return out(olhar(s, cx, cy, z));
});

// ================================================================ 13-16. o equipamento, de perto (17:5-7)
const GOLD = { x: 960, y: 1045, s: 1.0 };
const pDe = (bx, by) => noMundo({ ...GOLD, larg: 1.1 }, bx, by);   // ponto do boneco -> quadro
P(at(13), at(14), (t) => {  // capacete
  const [hx, hy] = pDe(0, -440), [cx, cy, z] = camPlano(t, at(13), at(14), [hx, hy + 60, 2.2], [hx, hy, 2.6]);
  return out(olhar(golPe(t, { brilho: prog(t, at(13) + 0.2, at(14)) * 0.3 + 0.7 }), cx, cy, z));
});
P(at(14), at(15), (t) => {  // couraça de escamas
  const [hx, hy] = pDe(0, -250), [cx, cy, z] = camPlano(t, at(14), at(15), [hx, hy - 40, 2.4], [hx, hy + 10, 2.0]);
  return out(olhar(golPe(t), cx, cy, z));
});
const T15D = pw(15, 'dardo') - 0.3;
P(at(15), T15D, (t) => {  // caneleiras
  const [hx, hy] = pDe(0, -40), [cx, cy, z] = camPlano(t, at(15), T15D, [hx, hy - 60, 2.5], [hx, hy - 80, 2.8]);
  return out(olhar(golPe(t), cx, cy, z));
});
P(T15D, at(16), (t) => {  // o dardo nas costas, aparecendo atrás do ombro
  const [hx, hy] = pDe(130, -440), [cx, cy, z] = camPlano(t, T15D, at(16), [hx, hy + 80, 2.0], [hx, hy, 2.3]);
  return out(olhar(golPe(t), cx, cy, z));
});
P(at(16), at(17), (t) => {  // a lança: a câmera sobe pela haste até a ponta de ferro
  const [hx, hy] = pDe(150, -150), [px, py] = pDe(160, -560), p = prog(t, at(16), at(17));
  const [cx, cy, z] = camPlano(t, at(16), at(17), [hx, hy, 2.2], [px, py, 2.6]);
  let s = golPe(t);
  const tf = pw(16, 'ferro');
  if (t > tf) s += brilho(px + 8, py - 30, 90, 0.7 * Math.sin(PI * prog(t, tf, tf + 0.8)), 'jzGlowW');
  return out(olhar(s, cx, cy, z));
});
som(at(14), 'espada', 0.15);

// ================================================================ 17. "E, na frente dele, ia o escudeiro." os dois andando
P(at(17), at(18), (t) => {
  const p = prog(t, at(17), at(18)), dx = lerp(80, -80, p);
  const s = chaoVale(t, { hz: 680 }) + golias({ x: 1200 + dx, y: 1010, s: 0.82, t, walk: t * 5 }) + escudeiro({ x: 820 + dx, y: 1030, s: 0.5, t, walk: t * 6 + 1 });
  const [cx, cy, z] = camPlano(t, at(17), at(18), [1000, 640, 1.08], [960, 620, 0.96]);
  return out(olhar(s, cx, cy, z));
});
som(at(17), 'passos_terra', 0.35, 2.6);

// ================================================================ 18. "Golias para diante das tropas de Israel e grita:"
P(at(18), at(19), (t) => {
  const anda = t < pw(18, 'diante'), gx = anda ? lerp(1420, 1300, prog(t, at(18), pw(18, 'diante'))) : 1300;
  const s = noVale(t, {}, (t) => golias({ x: gx, y: 960, s: 0.72, t, walk: anda ? t * 5 : null, face: { open: t > pw(18, 'grita') ? 0.6 : 0, look: [-0.8, 0] } }));
  const [cx, cy, z] = camPlano(t, at(18), at(19), [900, 640, 0.9], [1150, 640, 1.08]);
  return out(olhar(s, cx, cy, z));
});

// ================================================================ 19-21. os gritos (17:8-10)
// Golias falando de perto (da cintura para cima), no vale
function golFala(t, i, a, b, o = {}) {
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ x: 960, y: 1200, s: 1.25, t, bob: resp(t), face: { open: boca(t, a, b), brow: [[1, 0], [1, 0]], look: o.look || [-0.4, 0] },
    armL: o.aponta ? { to: kf2(t, [[a, [-128, -130]], [a + 0.3, [-190, -230]], [a + 0.6, [-250, -330]]]), hand: 'fist' } : { to: [-128, -130], hand: 'fist' } });
  return s;
}
const T19E = pw(19, 'escolham') - 0.2;
P(at(19), T19E, (t) => { const [cx, cy, z] = camPlano(t, at(19), T19E, [960, 620, 1.0], [960, 600, 1.1]); return out(olhar(golFala(t, 19, seg(19), T19E), cx, cy, z)); }, '1 Samuel 17:8');
P(T19E, at(20), (t) => { const [cx, cy, z] = camPlano(t, T19E, at(20), [1010, 560, 1.0], [1010, 540, 0.96]); return out(olhar(golBaixo(t, { grita: boca(t, T19E, fim(19)) }), cx, cy, z)); });
const T20N = pw(20, 'nós') - 0.2, T20T = pw(20, 'todavia') - 0.2, T20V = pw(20, 'vocês') - 0.2;
P(at(20), T20N, (t) => { const [cx, cy, z] = camPlano(t, at(20), T20N, [960, 600, 1.05], [960, 580, 1.18]); return out(olhar(golFala(t, 20, seg(20), T20N, { look: [-0.8, 0] }), cx, cy, z)); });
P(T20N, T20T, (t) => { const [cx, cy, z] = camPlano(t, T20N, T20T, [800, 560, 1.2], [900, 580, 1.05]); return out(olhar(linhaIsr(t, { look: () => [0.6, 0], face: () => ({ wide: 0.5 }) }), cx, cy, z)); });
P(T20T, T20V, (t) => { const [cx, cy, z] = camPlano(t, T20T, T20V, [960, 560, 1.15], [960, 600, 1.0]); return out(olhar(golFala(t, 20, T20T, T20V, { aponta: true }), cx, cy, z)); });
P(T20V, at(21), (t) => { const [cx, cy, z] = camPlano(t, T20V, at(21), [1010, 600, 1.08], [1010, 560, 0.98]); return out(olhar(golBaixo(t, { grita: boca(t, T20V, fim(20)) }), cx, cy, z)); });
P(at(21), at(22), (t) => {
  const tf = pw(21, 'desafio'), [cx, cy, z] = camPlano(t, at(21), at(22), [1010, 640, 1.2], [1010, 540, 0.97], EZ.snap);
  return out(olhar(golBaixo(t, { grita: Math.max(0.5, falaDe(t, 21)) }), cx, cy, z, ...tremor(t, tf, 8, 0.5)), { vig: 1.2 });
});
som(pw(21, 'desafio'), 'tambor', 0.4); som(at(21), 'clamor', 0.18);

// ================================================================ 22-26. Saul ouve (17:11; 9:2; 10:23)
// a frente da tenda do rei, no alto da colina de Israel: Saul, Abner e soldados
function tendaSaul(t, o = {}) {
  let s = acampamento(t, o) + tendaRei(960, 700, 0.9);
  if (o.extra) s += o.extra(t);
  return s;
}
const SAUL_P = { x: 960, y: 1010, s: 0.95 };
P(at(22), at(23), (t) => {
  const vira = kf(t, [[at(22), 0], [pw(22, 'ouve'), 0], [pw(22, 'ouve') + 0.35, 1]]);
  const s = tendaSaul(t, { extra: (t) => abner({ x: 1330, y: 1000, s: 0.8, t, bob: resp(t, 3), face: { look: [-0.5, 0] } }) + saul({ ...SAUL_P, t, bob: resp(t), face: { look: [lerp(0, 0.9, vira), 0] }, tilt: 4 * vira }) });
  const [cx, cy, z] = camPlano(t, at(22), at(23), [960, 640, 0.95], [1000, 600, 1.12]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:11');
P(at(23), at(24), (t) => {   // o mais alto do povo, no meio dos soldados
  const s = tendaSaul(t, { extra: (t) => [[560, 0], [760, 1], [1170, 2], [1370, 3]].map(([x, i]) => soldadoIsr({ x, y: 1010, s: 0.62, t, bob: resp(t, i), face: { look: [x < 960 ? 0.6 : -0.6, -0.5] } }, i)).join('') + saul({ x: 965, y: 1015, s: 1.0, t, bob: resp(t) }) });
  const [cx, cy, z] = camPlano(t, at(23), at(24), [965, 760, 1.25], [965, 560, 0.98]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 9:2');
P(at(24), at(25), (t) => {   // os mais altos batiam nos ombros dele: dois soldados encostados nele, a cabeça na altura do ombro
  const sS = 1.0, sx = 0.6;
  const s = tendaSaul(t, { extra: (t) => soldadoIsr({ x: 700, y: 1015, s: sx, t, face: { look: [0.6, -0.6] } }, 1) + soldadoIsr({ x: 1230, y: 1015, s: sx, t, face: { look: [-0.6, -0.6] } }, 2) + saul({ x: 965, y: 1015, s: sS, t, bob: resp(t) }) });
  const [cx, cy, z] = camPlano(t, at(24), at(25), [965, 620, 1.18], [965, 640, 1.04]);
  return out(olhar(s, cx, cy, z));
});
const T25S = pw(25, 'saul') - 0.25;
P(at(25), T25S, (t) => {
  const [cx, cy, z] = camPlano(t, at(25), T25S, [1010, 600, 1.0], [1010, 580, 1.1]);
  return out(olhar(golBaixo(t, { grita: 0.6 + 0.3 * Math.sin(t * 9) }), cx, cy, z));
});
P(T25S, at(26), (t) => {   // Saul atônito e apavorado, de perto
  const m = E.out(prog(t, T25S, T25S + 0.4));
  const s = tendaSaul(t, { extra: (t) => saul({ ...SAUL_P, t, bob: resp(t), lean: -2 * m, face: { wide: 0.9 * m, brow: [[-0.7 * m, 0.6 * m], [-0.7 * m, 0.6 * m]], mouth: m > 0.5 ? 'o' : null, open: 0.2, sweat: m > 0.5, t } }) });
  const [cx, cy, z] = camPlano(t, T25S, at(26), [960, 640, 1.5], [960, 620, 1.9]);
  return out(olhar(s, cx, cy, z));
});
P(at(26), at(27), (t) => {   // e todo o exército com ele: a fileira recua
  const r = E.out(prog(t, at(26), at(26) + 0.8));
  const [cx, cy, z] = camPlano(t, at(26), at(27), [960, 600, 1.12], [960, 600, 0.98]);
  return out(olhar(linhaIsr(t, { medo: true, recua: r, anda: t < at(26) + 0.8 }), cx, cy, z));
});
som(T25S, 'coracao', 0.3); som(at(26), 'passos_terra', 0.25, 1.2);


// ====================================================================== planos2.js
// Planos 2: o caçula de Belém e a unção (frases 27 a 40; 1 Samuel 17:12-15; 16:1-13)
const OV_CAMPO = [[300, 900, 0.62], [520, 950, 0.7, -1], [1380, 930, 0.66], [1600, 980, 0.72, -1], [1180, 1010, 0.75], [760, 1020, 0.78, -1], [1800, 900, 0.6]];
const DAV_C = { x: 960, y: 1000, s: 0.78 };

// ================================================================ 27. "Longe dali, em Belém, um velho chamado Jessé tinha oito filhos."
const T27J = pw(27, 'velho') - 0.2;
P(at(27), T27J, (t) => { const [cx, cy, z] = camPlano(t, at(27), T27J, [1500, 480, 2.0], [1300, 560, 1.2]); return out(olhar(campoBelem(t) + ovelhas(t, OV_CAMPO.slice(0, 4)), cx, cy, z)); }, '1 Samuel 17:12');
P(T27J, at(28), (t) => {   // Jessé na porta de casa, com os oito filhos (os sete mais velhos e o caçula longe)
  let s = casaJesse(t) + boneco({ x: 960, y: 1000, s: 0.82, t, bob: resp(t), lean: -3, c: JESSE, armL: { to: [-118, -150], bend: -1, prop: bordao(), propBack: true } });
  const [cx, cy, z] = camPlano(t, T27J, at(28), [960, 640, 1.35], [960, 620, 1.1]);
  return out(olhar(s, cx, cy, z));
});
som(at(27), 'passaros', 0.2, 4.8); som(at(27) + 0.4, 'ovelha', 0.18);

// ================================================================ 28. "Os três mais velhos estavam no exército de Saul." os três de lança, saindo de casa
P(at(28), at(29), (t) => {
  const p = prog(t, at(28), at(29));
  let s = casaJesse(t);
  [0, 1, 2].forEach((i) => { s += soldadoIsr({ x: 620 + i * 300 - 160 * p, y: 990 + (i % 2) * 20, s: 0.7, t, walk: t * 6 + i, c: i === 0 ? ELIABE : IRMAO(i) }, i); });
  const [cx, cy, z] = camPlano(t, at(28), at(29), [960, 620, 1.05], [880, 640, 1.18]);
  return out(olhar(s, cx, cy, z));
});
som(at(28), 'passos_terra', 0.3, 2.6);

// ================================================================ 29-31. o caçula com as ovelhas
P(at(29), at(30), (t) => { const [cx, cy, z] = camPlano(t, at(29), at(30), [960, 560, 0.85], [960, 680, 1.05]); return out(olhar(campoBelem(t) + ovelhas(t, OV_CAMPO) + davi({ ...DAV_C, t, bob: resp(t), face: { look: [-0.4, 0.3] } }), cx, cy, z)); });
P(at(30), at(31), (t) => { const [cx, cy, z] = camPlano(t, at(30), at(31), [960, 680, 1.15], [960, 640, 1.45]); return out(olhar(campoBelem(t) + ovelhas(t, OV_CAMPO) + davi({ ...DAV_C, t, bob: resp(t), face: { look: [0, 0], curve: 0.4 } }), cx, cy, z)); });
P(at(31), at(32), (t) => {   // "ruivo, de belos olhos e boa aparência" (16:12): de perto, o sorriso
  const [cx, cy, z] = camPlano(t, at(31), at(32), [960, 640, 1.9], [960, 690, 2.3]);
  return out(olhar(campoBelem(t) + davi({ ...DAV_C, t, bob: resp(t), face: { curve: 0.7, eyes: t > pw(31, 'olhos') && t < pw(31, 'olhos') + 0.6 ? null : null, look: [0.2, 0] } }), cx, cy, z));
}, '1 Samuel 16:12');
som(at(29), 'ovelha', 0.25); som(at(31), 'brisa', 0.2, 3);

// ================================================================ 32-37. Samuel na casa de Jessé (16:4-11)
// Samuel à esquerda; Jessé ao lado; os filhos passam na frente dele, um por um
const SAM = { x: 520, y: 1005, s: 0.92 };
const samuel = (o) => boneco({ ...SAM, ...o, c: SAMUEL, armL: o.armL || { to: [-118, -150], bend: -1, prop: cajado({ cima: 230 }), propBack: true }, armR: o.armR || { to: [112, -140] } });
P(at(32), at(33), (t) => {   // Samuel chega andando
  const p = E.out(prog(t, at(32), at(33) - 0.4)), x = lerp(220, SAM.x, p);
  const s = casaJesse(t) + boneco({ x: 1500, y: 1000, s: 0.82, t, lean: -3, c: JESSE, face: { look: [-0.7, 0] }, armL: { to: [-118, -150], bend: -1, prop: bordao(), propBack: true } }) + samuel({ x, t, walk: p < 1 ? t * 6 : null });
  const [cx, cy, z] = camPlano(t, at(32), at(33), [900, 640, 0.95], [960, 620, 1.05]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 16:4');
P(at(33), at(34), (t) => {   // Eliabe, alto, na frente de Samuel; Samuel olha para cima
  const s = casaJesse(t) + boneco({ x: 1100, y: 1005, s: 0.98, t, bob: resp(t), c: ELIABE, face: { look: [-0.6, 0], curve: 0.3 } }) + samuel({ t, bob: resp(t, 2), face: { look: [0.7, -0.6] } });
  const [cx, cy, z] = camPlano(t, at(33), at(34), [800, 560, 1.15], [820, 580, 1.3]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 16:6');
P(at(34), at(35), (t) => {   // "O homem vê a aparência, mas o Senhor vê o coração." (16:7): Samuel para e baixa os olhos
  const s = casaJesse(t) + boneco({ x: 1100, y: 1005, s: 0.98, t, bob: resp(t), c: ELIABE, face: { look: [-0.6, 0] } }) + samuel({ t, bob: resp(t, 2), tilt: kf(t, [[pw(34, 'coração') - 0.4, 0], [pw(34, 'coração'), -6]]), face: { look: [0.4, kf(t, [[seg(34), -0.5], [pw(34, 'senhor'), 0.5]])], lid: 0.3 } });
  const [cx, cy, z] = camPlano(t, at(34), at(35), [660, 640, 1.6], [620, 600, 1.9]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 16:7');
P(at(35), at(37), (t) => {   // "Jessé foi trazendo os filhos, um por um. E nenhum deles era o escolhido.": sete passam na frente de Samuel
  let s = casaJesse(t) + samuel({ t, bob: resp(t, 2), face: { look: [0.6, 0] } });
  const T = at(35), D = (at(37) - T) / 7;
  for (let i = 0; i < 7; i++) {
    const p = prog(t, T + i * D - 0.3, T + i * D + D * 1.6);
    if (p <= 0 || p >= 1) continue;
    s += boneco({ x: lerp(1900, 700, p), y: 1005, s: 0.86 + (i === 0 ? 0.1 : 0), t, walk: t * 6 + i, c: i === 0 ? ELIABE : IRMAO(i), face: { look: [-0.6, 0] } });
  }
  const [cx, cy, z] = camPlano(t, at(35), at(37), [960, 620, 1.0], [880, 640, 1.12]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 16:10');
P(at(37), at(38), (t) => {   // mandam buscar o caçula no campo: Davi vem correndo, com o cajado
  const p = prog(t, at(37), at(38));
  const s = campoBelem(t) + ovelhas(t, OV_CAMPO.slice(2)) + davi({ x: lerp(1300, 900, p), y: 1000, s: 0.7, t, walk: t * 9, face: { look: [-0.6, 0] } });
  const [cx, cy, z] = camPlano(t, at(37), at(38), [1150, 640, 1.2], [960, 640, 1.0]);
  return out(olhar(s, cx, cy, z));
});
som(at(32), 'passos_terra', 0.3, 2); som(at(35), 'passos_terra', 0.25, 4); som(at(37), 'corrida', 0.3, 3.5);

// ================================================================ 38. "Samuel pegou o chifre cheio de óleo e ungiu Davi ali mesmo, na frente dos irmãos." (16:13)
// Samuel ergue o chifre por cima da cabeça de Davi (a mão fica acima e ao lado, longe das duas cabeças) e o óleo pinga
const DAV_U = { x: 1040, y: 1005, s: 0.76 }, SAM_U = { x: 760, y: 1005, s: 1.0 };
function uncao(t, o = {}) {
  let s = casaJesse(t);
  // os irmãos ao fundo, olhando
  [[1380, 0], [1560, 1], [1740, 2], [1250, 3]].forEach(([x, i]) => { s += boneco({ x, y: 940, s: 0.66, t, c: i === 0 ? ELIABE : IRMAO(i), face: { look: [-0.7, 0] }, noShadow: false }); });
  s += boneco({ x: 300, y: 960, s: 0.74, t, lean: -3, c: JESSE, face: { look: [0.7, 0] }, armL: { to: [-118, -150], bend: -1, prop: bordao(), propBack: true } });
  // a mão de Samuel: do lado (repouso) ao alto (acima e à esquerda da cabeça de Davi), por uma chave no meio
  const e = o.ergue || 0;
  const alvo = kf2(e, [[0, [112, -140]], [0.5, [175, -290]], [1, [190, -420]]]);
  const ang = lerp(0, 112, clamp((e - 0.6) / 0.4));
  s += davi({ ...DAV_U, t, bob: resp(t), semCajado: true, tilt: -4 * e, face: { look: [-0.3, -0.6 * e], lid: 0.4 * e } });
  s += samuel({ ...SAM_U, t, armL: { to: [-112, -150] }, armR: { to: alvo, bend: 1, prop: chifre(ang, o.pinga || 0, t) }, face: { look: [0.6, -0.2] } });
  return s;
}
const T38U = pw(38, 'ungiu');
P(at(38), at(39), (t) => {
  const e = E.inOut(prog(t, pw(38, 'chifre') - 0.2, T38U)), pinga = prog(t, T38U, T38U + 0.3) * (1 - prog(t, fim(38) - 0.2, fim(38) + 0.3));
  const [cx, cy, z] = camPlano(t, at(38), at(39), [900, 620, 1.05], [900, 560, 1.35]);
  return out(olhar(uncao(t, { ergue: e, pinga }), cx, cy, z));
}, '1 Samuel 16:13');
som(T38U, 'oleo', 0.4);

// ================================================================ 39. "E, a partir daquele dia, o Espírito do Senhor veio sobre ele." (16:13) uma luz que vem do céu sobre o campo (sem auréola)
P(at(39), at(40), (t) => {
  const p = prog(t, pw(39, 'espírito') - 0.2, fim(39));
  let s = campoBelem(t, { ceu: 'jzSkyGold', sol: [960, 120] }) + ovelhas(t, OV_CAMPO.slice(0, 3)) + davi({ ...DAV_C, t, bob: resp(t), face: { look: [0, -0.6], curve: 0.3 } });
  s = `<rect x="-800" y="-800" width="3600" height="2800" fill="#000" opacity="0"/>` + s + `<path d="M 760 -200 L 1160 -200 L 1260 1100 L 660 1100 Z" fill="url(#jzBeam)" opacity="${r3(0.55 * E.out(p))}"/>`;
  const [cx, cy, z] = camPlano(t, at(39), at(40), [960, 560, 1.25], [960, 600, 0.95]);
  return out(olhar(s, cx, cy, z));
});
som(pw(39, 'espírito'), 'luz_surge', 0.3);
// ================================================================ 40. "Mas Davi voltou pras ovelhas."
P(at(40), at(41), (t) => {
  const p = prog(t, at(40), at(41));
  const s = campoBelem(t) + ovelhas(t, OV_CAMPO) + davi({ x: lerp(800, 1000, p), y: 1000, s: 0.62, t, walk: t * 5, face: { look: [0.5, 0.4] } });
  const [cx, cy, z] = camPlano(t, at(40), at(41), [960, 660, 1.2], [960, 620, 0.9]);
  return out(olhar(s, cx, cy, z));
});
som(at(40), 'ovelha', 0.25);


// ====================================================================== planos3.js
// Planos 3: Davi chega ao acampamento (frases 41 a 60; 1 Samuel 17:17-31)
const JES_C = { x: 760, y: 1005, s: 0.86 };
const jesse = (o) => boneco({ ...JES_C, ...o, lean: -3, c: JESSE, face: { open: o.fala || 0, ...(o.face || {}) }, armL: { to: [-118, -150], bend: -1, prop: bordao(), propBack: true }, armR: o.armR || { to: [112, -140] } });

// ================================================================ 41. "Um dia, Jessé chama o filho mais novo." (17:17)
P(at(41), at(42), (t) => {
  // o braço de Jessé acena para o lado de fora (a mão não passa na frente do corpo)
  const ac = Math.sin(PI * prog(t, pw(41, 'chama') - 0.1, fim(41) + 0.2));
  const s = casaJesse(t) + jesse({ t, bob: resp(t), armR: { to: [lerp(112, 200, ac), lerp(-140, -260, ac)] }, face: { look: [0.6, 0] } }) + davi({ x: 1260, y: 1005, s: 0.76, t, bob: resp(t, 1), face: { look: [-0.7, 0] } });
  const [cx, cy, z] = camPlano(t, at(41), at(42), [1000, 640, 1.2], [1000, 620, 1.02]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:17');

// ================================================================ 42-43. as ordens de Jessé: o cesto com grãos, pães e queijos
// Jessé segura o cesto pela alça, do lado de fora do corpo; depois, o cesto já na mão de Davi (corte, sem passar de mão em mão)
const T42L = pw(42, 'leveos') - 0.2;
P(at(42), T42L, (t) => {
  const s = casaJesse(t) + jesse({ t, bob: resp(t), fala: falar(t, seg(42), T42L), armR: { to: [170, -170], prop: cesto() }, face: { look: [0.6, 0] } }) + davi({ x: 1260, y: 1005, s: 0.76, t, bob: resp(t, 1), face: { look: [-0.7, 0.3] } });
  const [cx, cy, z] = camPlano(t, at(42), T42L, [900, 620, 1.25], [900, 600, 1.45]);
  return out(olhar(s, cx, cy, z));
});
P(T42L, at(43), (t) => {
  const s = casaJesse(t) + jesse({ t, bob: resp(t), fala: falar(t, T42L, fim(42)), face: { look: [0.6, 0] } }) + davi({ x: 1260, y: 1005, s: 0.76, t, bob: resp(t, 1), armR: { to: [150, -160], prop: cesto() }, face: { look: [-0.7, 0] } });
  const [cx, cy, z] = camPlano(t, T42L, at(43), [1000, 640, 1.05], [1060, 620, 1.2]);
  return out(olhar(s, cx, cy, z));
});
const T43V = pw(43, 'veja') - 0.2;
P(at(43), T43V, (t) => {
  const s = casaJesse(t) + jesse({ t, bob: resp(t), fala: falar(t, seg(43), T43V), face: { look: [0.6, 0] } }) + davi({ x: 1260, y: 1005, s: 0.76, t, bob: resp(t, 1), armR: { to: [150, -160], prop: cesto() }, face: { look: [-0.7, 0] } });
  const [cx, cy, z] = camPlano(t, at(43), T43V, [1100, 640, 1.35], [1000, 620, 1.15]);
  return out(olhar(s, cx, cy, z));
});
P(T43V, at(44), (t) => {   // "Veja como estão seus irmãos.": Jessé de perto, preocupado
  const s = casaJesse(t) + jesse({ t, bob: resp(t), fala: falar(t, T43V, fim(43)), face: { look: [0.6, 0], brow: [[-0.5, 0.4], [-0.5, 0.4]] } });
  const [cx, cy, z] = camPlano(t, T43V, at(44), [760, 600, 1.9], [760, 590, 2.2]);
  return out(olhar(s, cx, cy, z));
});

// ================================================================ 44. "Davi levanta de madrugada, deixa o rebanho com outro pastor e parte." (17:20)
const T44D = pw(44, 'deixa') - 0.2, T44P = pw(44, 'parte') - 0.15;
P(at(44), T44D, (t) => {
  const s = campoBelem(t, { ceu: 'jzSkyGold', sol: [300, 640] }) + escuro(0.18, '#2A1830') + ovelhas(t, OV_CAMPO.slice(0, 5)) + davi({ ...DAV_C, t, bob: resp(t), armR: { to: [150, -160], prop: cesto() }, face: { look: [0.3, 0], lid: 0.3 } });
  const [cx, cy, z] = camPlano(t, at(44), T44D, [960, 560, 0.95], [960, 600, 1.1]);
  return out(olhar(s, cx, cy, z));
});
P(T44D, T44P, (t) => {
  const s = campoBelem(t, { ceu: 'jzSkyGold', sol: [300, 600] }) + escuro(0.12, '#2A1830') + ovelhas(t, OV_CAMPO.slice(0, 5)) +
    boneco({ x: 640, y: 1000, s: 0.78, t, bob: resp(t, 2), c: PASTOR2, armL: { to: [-118, -150], bend: -1, prop: cajado(), propBack: true }, face: { look: [0.7, 0], curve: 0.3 } }) +
    davi({ x: 1100, y: 1000, s: 0.76, t, bob: resp(t), armR: { to: [150, -160], prop: cesto() }, face: { look: [-0.7, 0], curve: 0.3 } });
  const [cx, cy, z] = camPlano(t, T44D, T44P, [870, 620, 1.2], [870, 620, 1.05]);
  return out(olhar(s, cx, cy, z));
});
P(T44P, at(45), (t) => {
  const p = prog(t, T44P, at(45));
  const s = campoBelem(t, { ceu: 'jzSkyGold', sol: [300, 560] }) + escuro(0.06, '#2A1830') + davi({ x: lerp(900, 1500, p), y: 980, s: 0.55, t, walk: t * 7, armR: { to: [150, -160], prop: cesto() }, face: { look: [0.6, 0] } });
  const [cx, cy, z] = camPlano(t, T44P, at(45), [1000, 600, 1.0], [1250, 600, 1.15]);
  return out(olhar(s, cx, cy, z));
});
som(at(44), 'passaros', 0.18, 2); som(T44P, 'passos_terra', 0.3, 2);

// ================================================================ 45. "Chega no acampamento bem na hora em que o exército sai pra linha de batalha, com grito de guerra." (17:20)
const T45G = pw(45, 'grito') - 0.25;
P(at(45), T45G, (t) => {
  const p = prog(t, at(45), T45G);
  let s = acampamento(t);
  for (let i = 0; i < 6; i++) s += soldadoIsr({ x: 1200 + i * 150 + 300 * p, y: 900 + (i % 2) * 30, s: 0.5, t, walk: t * 8 + i }, i);
  s += davi({ x: lerp(400, 640, p), y: 1010, s: 0.7, t, walk: t * 6, armR: { to: [150, -160], prop: cesto() }, face: { look: [0.6, 0] } });
  const [cx, cy, z] = camPlano(t, at(45), T45G, [800, 620, 1.1], [1000, 620, 0.98]);
  return out(olhar(s, cx, cy, z));
});
P(T45G, at(46), (t) => {
  const [cx, cy, z] = camPlano(t, T45G, at(46), [960, 620, 1.2], [960, 600, 1.0], EZ.snap);
  return out(olhar(linhaIsr(t, { grito: true, look: () => [0.6, 0] }), cx, cy, z, ...tremor(t, T45G + 0.1, 6, 0.5)));
});
som(T45G, 'clamor', 0.45); som(at(45), 'passos_terra', 0.3, 2.5);

// ================================================================ 46. "Israel de um lado. Os filisteus do outro." (17:21)
const T46F = pw(46, 'os') - 0.2;
P(at(46), T46F, (t) => { const [cx, cy, z] = camPlano(t, at(46), T46F, [-80, 520, 1.5], [0, 540, 1.35]); return out(olhar(vale(t), cx, cy, z)); }, '1 Samuel 17:21');
P(T46F, at(47), (t) => { const [cx, cy, z] = camPlano(t, T46F, at(47), [2000, 540, 1.35], [2080, 520, 1.5]); return out(olhar(vale(t), cx, cy, z)); });

// ================================================================ 47. "Davi deixa a carga com quem cuidava dos suprimentos e corre até a linha, procurando os irmãos." (17:22)
const T47C = pw(47, 'corre') - 0.2;
P(at(47), T47C, (t) => {
  // o cesto já está no chão, junto da carroça; o guarda dos suprimentos de pé ao lado
  const s = acampamento(t) + carroca(700, 1000, 0.9) + cesto()(930, 900) + boneco({ x: 520, y: 1010, s: 0.74, t, bob: resp(t, 3), c: IRMAO(5), face: { look: [0.6, 0] } }) +
    davi({ x: 1180, y: 1010, s: 0.72, t, bob: resp(t), face: { look: [0.6, 0] } });
  const [cx, cy, z] = camPlano(t, at(47), T47C, [900, 640, 1.1], [960, 620, 1.0]);
  return out(olhar(s, cx, cy, z));
});
P(T47C, at(48), (t) => {
  const p = prog(t, T47C, at(48));
  const s = acampamento(t) + davi({ x: lerp(500, 1500, p), y: 1010, s: 0.7, t, walk: t * 11, lean: 6, face: { look: [0.7, 0] } });
  const [cx, cy, z] = camPlano(t, T47C, at(48), [800, 620, 1.05], [1300, 620, 1.05]);
  return out(olhar(s, cx, cy, z));
});
som(T47C, 'corrida', 0.35, 2.6);

// ================================================================ 48-60. na linha de batalha: Davi, os irmãos e os soldados
// a fileira de Israel na crista de perto, com Davi no meio dela. o.dav: opções de Davi; o.eli: de Eliabe; o.sol: de um soldado
const DAV_L = { x: 960, y: 1015, s: 0.7 }, ELI_L = { x: 600, y: 1015, s: 0.9 }, SOL_L = { x: 1400, y: 1015, s: 0.86 };
function naLinha(t, o = {}) {
  let s = ceu(t, { y: 90 }) + `<path d="M -1400 760 C -400 720 800 750 1600 730 C 2400 710 2900 740 3300 750 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(6)}/>`;
  // soldados ao fundo (menores), parados ou fugindo
  for (let i = 0; i < 8; i++) {
    const foge = o.fogem ? E.inOut(prog(t, o.fogem + i * 0.05, o.fogem + 1.6)) : 0;
    const x = -200 + i * 290 - foge * 1100, emPe = foge > 0 && foge < 1;
    s += soldadoIsr({ x, y: 800, s: 0.4, t, walk: emPe ? t * 12 + i : null, flip: foge > 0, medo: o.fogem && t > o.fogem, face: { look: [o.fogem ? -0.6 : 0.5, 0] } }, i + 3);
  }
  if (o.eli !== false) s += soldadoIsr({ ...ELI_L, c: ELIABE, t, bob: resp(t, 1), ...(o.eli || {}) }, 0);
  if (o.sol !== false) s += soldadoIsr({ ...SOL_L, t, bob: resp(t, 2), ...(o.sol || {}) }, 2);
  s += davi({ ...DAV_L, t, bob: resp(t), semCajado: true, ...(o.dav || {}) });
  return s;
}
const T48G = pw(48, 'gigante') - 0.25;
P(at(48), T48G, (t) => {
  const s = naLinha(t, { dav: { face: { open: falar(t, seg(48), T48G) * 0.6, look: [-0.6, 0], curve: 0.4 } }, eli: { face: { look: [0.6, 0] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(48), T48G, [900, 640, 1.2], [900, 630, 1.35]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:23');
P(T48G, at(49), (t) => {
  const p = prog(t, T48G, at(49)), gx = lerp(1700, 1560, p);
  const s = vale(t) + golias({ x: gx, y: colinaD(gx) + 60, s: 0.34, t, walk: t * 5 });
  const [cx, cy, z] = camPlano(t, T48G, at(49), [1400, 560, 1.2], [1560, 560, 1.7]);
  return out(olhar(s, cx, cy, z));
});
P(at(49), at(50), (t) => { const [cx, cy, z] = camPlano(t, at(49), at(50), [960, 640, 1.0], [960, 600, 1.12]); return out(olhar(golFala(t, 49, pw(49, 'grita'), fim(49), { aponta: true }), cx, cy, z)); });
P(at(50), at(51), (t) => {   // "E Davi ouve.": Davi de perto, sério
  const s = naLinha(t, { dav: { face: { look: [0.8, -0.1], brow: [[0.3, 0], [0.3, 0]] } }, eli: { face: { look: [0.6, 0], wide: 0.5 } }, sol: { face: { look: [0.6, 0], wide: 0.5 } } });
  const [cx, cy, z] = camPlano(t, at(50), at(51), [960, 640, 1.9], [960, 650, 2.15]);
  return out(olhar(s, cx, cy, z));
});
som(T48G, 'passos_terra', 0.35, 2); som(pw(49, 'grita'), 'clamor', 0.2);
// ================================================================ 51. "os soldados em volta dele fogem com muito medo." (17:24)
P(at(51), at(52), (t) => {
  const tf = pw(51, 'fogem') - 0.3, foge = E.inOut(prog(t, tf, tf + 1.2));
  const s = naLinha(t, { fogem: tf, eli: { x: ELI_L.x - 700 * foge, walk: foge > 0 && foge < 1 ? t * 12 : null, flip: foge > 0, medo: t > tf }, sol: { x: SOL_L.x - 1300 * foge, walk: foge > 0 && foge < 1 ? t * 12 + 1 : null, flip: foge > 0, medo: t > tf }, dav: { face: { look: [-0.5, 0] } } });
  const [cx, cy, z] = camPlano(t, at(51), at(52), [960, 620, 1.15], [960, 620, 0.98]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:24');
som(pw(51, 'fogem'), 'corrida', 0.4, 2);
// ================================================================ 52. o que os soldados dizem (17:25)
const T52R = pw(52, 'rei') - 0.3;
P(at(52), T52R, (t) => {
  // um soldado aponta para o vale com o braço de fora (a mão vai por cima, longe do rosto)
  const ap = E.inOut(prog(t, seg(52), seg(52) + 0.5));
  const s = naLinha(t, { eli: false, sol: { face: { open: falar(t, seg(52), T52R), look: [-0.6, 0], wide: 0.4 }, armR: { to: [lerp(118, 240, ap), lerp(-150, -300, ap)], bend: 1 } }, dav: { face: { look: [0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(52), T52R, [1100, 640, 1.3], [1120, 620, 1.45]);
  return out(olhar(s, cx, cy, z));
});
P(T52R, at(53), (t) => {
  const s = naLinha(t, { eli: false, sol: { face: { open: falar(t, T52R, fim(52)), look: [-0.6, 0] } }, dav: { face: { look: [0.6, 0], brow: [[0, 0.5], [0, 0.5]] } } });
  const [cx, cy, z] = camPlano(t, T52R, at(53), [1100, 620, 1.45], [1060, 640, 1.2]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 53-54. Davi pergunta (17:26)
P(at(53), at(54), (t) => {
  const s = naLinha(t, { eli: false, dav: { face: { look: [0.6, 0] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(53), at(54), [1060, 640, 1.2], [1060, 620, 1.05]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:26');
const T54Q = pw(54, 'quem') - 0.2;
P(at(54), T54Q, (t) => {
  const s = naLinha(t, { eli: false, dav: { face: { open: falar(t, seg(54), T54Q), look: [0.6, 0] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(54), T54Q, [960, 620, 1.7], [960, 620, 1.9]);
  return out(olhar(s, cx, cy, z));
});
P(T54Q, at(55), (t) => {
  // Davi aponta para o vale (lado de fora do corpo); a mão sobe pela lateral, longe do rosto
  const ap = E.inOut(prog(t, T54Q, T54Q + 0.5));
  const s = naLinha(t, { eli: false, dav: { armR: { to: [lerp(108, 250, ap), lerp(-132, -300, ap)], bend: 1 }, face: { open: falar(t, T54Q, fim(54)), look: [0.8, 0], brow: [[0.5, 0], [0.5, 0]] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, T54Q, at(55), [1000, 640, 1.35], [1000, 620, 1.15]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 55-58. Eliabe (17:28-29)
P(at(55), at(56), (t) => {
  const vira = E.inOut(prog(t, pw(55, 'escuta') - 0.4, pw(55, 'escuta')));
  const s = naLinha(t, { sol: false, eli: { face: { look: [lerp(-0.3, 0.8, vira), 0] } }, dav: { face: { look: [0.6, 0], open: 0.2 } } });
  const [cx, cy, z] = camPlano(t, at(55), at(56), [800, 620, 1.2], [700, 600, 1.45]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:28');
P(at(56), at(57), (t) => {
  const s = naLinha(t, { sol: false, eli: { face: { look: [0.8, 0], brow: [[1, 0], [1, 0]], curve: -0.5 } } });
  const [cx, cy, z] = camPlano(t, at(56), at(57), [640, 600, 1.9], [640, 590, 2.2]);
  return out(olhar(s, cx, cy, z));
});
// Eliabe aponta para Davi: o braço esquerdo dele sai para o lado de Davi (direita da tela) pela frente do peito? Não:
// Eliabe usa o braço direito (o do lado de Davi), que sai pela lateral, sem cruzar o corpo; a lança passa para a outra mão.
const eliBravo = (t, a, b, aponta) => {
  const ap = aponta ? E.inOut(prog(t, a, a + 0.45)) : 0;
  return { face: { open: falar(t, a, b), look: [0.8, 0], brow: [[1, 0], [1, 0]] }, armL: { to: [-112, -170], prop: lanca({ ang: -4 }), propBack: true }, armR: { to: [lerp(112, 190, ap), lerp(-140, -230, ap)], bend: 1 } };
};
const T57C = pw(57, 'com') - 0.2, T57V = pw(57, 'você#2') - 0.2;
P(at(57), T57C, (t) => { const [cx, cy, z] = camPlano(t, at(57), T57C, [800, 620, 1.3], [780, 610, 1.45]); return out(olhar(naLinha(t, { sol: false, eli: eliBravo(t, seg(57), T57C, true), dav: { face: { look: [-0.7, 0] } } }), cx, cy, z)); });
P(T57C, T57V, (t) => { const [cx, cy, z] = camPlano(t, T57C, T57V, [960, 640, 1.6], [960, 640, 1.8]); return out(olhar(naLinha(t, { sol: false, eli: eliBravo(t, T57C - 1, T57V, true), dav: { face: { look: [-0.7, 0], brow: [[-0.4, 0.3], [-0.4, 0.3]] } } }), cx, cy, z)); });
P(T57V, at(58), (t) => { const [cx, cy, z] = camPlano(t, T57V, at(58), [700, 600, 1.7], [720, 610, 1.4]); return out(olhar(naLinha(t, { sol: false, eli: eliBravo(t, T57V - 1, fim(57), true), dav: { face: { look: [-0.7, 0] } } }), cx, cy, z)); });
P(at(58), at(59), (t) => {
  // "O que fiz agora?": Davi abre os braços para os lados, baixo (as mãos longe do corpo)
  const ab = Math.sin(PI * prog(t, seg(58), fim(58)));
  const s = naLinha(t, { sol: false, eli: { face: { look: [0.8, 0], brow: [[0.8, 0], [0.8, 0]] } }, dav: { armL: { to: [lerp(-110, -190, ab), lerp(-132, -170, ab)] }, armR: { to: [lerp(108, 190, ab), lerp(-132, -170, ab)] }, face: { open: falar(t, seg(58), fim(58)), look: [-0.7, 0], brow: [[-0.4, 0.4], [-0.4, 0.4]] } } });
  const [cx, cy, z] = camPlano(t, at(58), at(59), [900, 640, 1.5], [900, 630, 1.3]);
  return out(olhar(s, cx, cy, z));
});
P(at(59), at(60), (t) => {   // e vira para outro soldado
  const s = naLinha(t, { eli: { x: 520, face: { look: [0.6, 0], brow: [[0.7, 0], [0.7, 0]] } }, dav: { face: { open: falar(t, pw(59, 'pergunta'), fim(59)), look: [0.8, 0] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(59), at(60), [900, 640, 1.2], [1120, 640, 1.3]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 60. "Até que as palavras dele chegam aos ouvidos do rei." (17:31) um soldado corre até a tenda do rei
P(at(60), at(61), (t) => {
  const p = prog(t, at(60), at(61));
  const s = tendaSaul(t, { extra: (t) => saul({ ...SAUL_P, t, bob: resp(t), face: { look: [lerp(0, -0.8, E.inOut(prog(t, at(60) + 1.4, at(60) + 1.9))), 0] } }) + soldadoIsr({ x: lerp(200, 640, p), y: 1010, s: 0.74, t, walk: t * 11, face: { look: [0.7, 0] } }, 4) });
  const [cx, cy, z] = camPlano(t, at(60), at(61), [760, 640, 1.05], [880, 620, 1.2]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:31');
som(at(60), 'passos_terra', 0.35, 2);


// ====================================================================== planos4.js
// Planos 4: diante do rei, a armadura, o riacho (frases 61 a 80; 1 Samuel 17:31-40)
// Saul à esquerda, Davi à direita, na frente da tenda do rei
const SAU_R = { x: 700, y: 1010, s: 0.96 }, DAV_R = { x: 1200, y: 1010, s: 0.74 };
const reiDavi = (t, os = {}, od = {}, extra = '') => tendaSaul(t, { extra: (t) => abner({ x: 360, y: 990, s: 0.8, t, bob: resp(t, 3), face: { look: [0.6, 0] } }) + saul({ ...SAU_R, t, bob: resp(t), face: { look: [0.7, 0], ...(os.face || {}) }, ...os }) + davi({ ...DAV_R, t, bob: resp(t, 1), semCajado: true, face: { look: [-0.7, 0], ...(od.face || {}) }, ...od }) + extra });

P(at(61), at(62), (t) => {   // "Saul manda chamar o rapaz.": Davi entra pela direita
  const p = E.out(prog(t, at(61), at(62)));
  const s = reiDavi(t, { face: { open: falar(t, seg(61), pw(61, 'chamar') + 0.3) * 0.5 } }, { x: lerp(1700, DAV_R.x, p), walk: p < 0.98 ? t * 7 : null });
  const [cx, cy, z] = camPlano(t, at(61), at(62), [960, 620, 1.0], [960, 640, 1.08]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:32');
P(at(62), at(63), (t) => { const [cx, cy, z] = camPlano(t, at(62), at(63), [1000, 640, 1.15], [1100, 640, 1.35]); return out(olhar(reiDavi(t), cx, cy, z)); });
som(at(61), 'passos_terra', 0.3, 1.6);
// ================================================================ 63. "Ninguém deve ficar com o coração abatido... teu servo irá e lutará com ele."
const T63T = pw(63, 'teu') - 0.2;
P(at(63), T63T, (t) => { const [cx, cy, z] = camPlano(t, at(63), T63T, [1200, 620, 1.7], [1200, 630, 1.9]); return out(olhar(reiDavi(t, {}, { face: { open: falar(t, seg(63), T63T), look: [-0.7, 0] } }), cx, cy, z)); });
P(T63T, at(64), (t) => { const [cx, cy, z] = camPlano(t, T63T, at(64), [960, 640, 1.1], [1000, 620, 1.25]); return out(olhar(reiDavi(t, { face: { look: [0.7, 0], brow: [[-0.3, 0.4], [-0.3, 0.4]] } }, { face: { open: falar(t, T63T, fim(63)), look: [-0.7, 0], brow: [[0.4, 0], [0.4, 0]] } }), cx, cy, z)); });
// ================================================================ 64-65. Saul olha e responde (17:33)
P(at(64), at(65), (t) => { const [cx, cy, z] = camPlano(t, at(64), at(65), [700, 600, 1.6], [700, 590, 1.85]); return out(olhar(reiDavi(t, { face: { look: [0.8, 0.4] } }), cx, cy, z)); }, '1 Samuel 17:33');
const T65V = pw(65, 'você#2') - 0.2;
P(at(65), T65V, (t) => { const [cx, cy, z] = camPlano(t, at(65), T65V, [760, 620, 1.4], [760, 610, 1.6]); return out(olhar(reiDavi(t, { face: { open: falar(t, seg(65), T65V), look: [0.8, 0.3] } }), cx, cy, z)); });
P(T65V, at(66), (t) => {
  // "você é apenas um rapaz, e ele é um guerreiro": o rapaz contra a lembrança do gigante (Golias ao fundo, no vale)
  const s = tendaSaul(t, { extra: (t) => saul({ ...SAU_R, t, bob: resp(t), face: { open: falar(t, T65V, fim(65)), look: [0.8, 0.3] } }) + davi({ ...DAV_R, t, bob: resp(t, 1), semCajado: true, face: { look: [-0.7, 0] } }) });
  const [cx, cy, z] = camPlano(t, T65V, at(66), [960, 640, 1.0], [960, 640, 1.12]);
  return out(olhar(s, cx, cy, z));
});
P(at(66), at(67), (t) => { const [cx, cy, z] = camPlano(t, at(66), at(67), [1200, 620, 1.6], [1200, 610, 2.0], EZ.snap); return out(olhar(reiDavi(t, {}, { face: { look: [-0.8, 0], brow: [[0.5, 0], [0.5, 0]], curve: -0.2 } }), cx, cy, z)); });
// ================================================================ 67-69. o leão e o urso (17:34-37): a lembrança no campo, em tom de entardecer
// o leão e o urso de lado, no traço da boneco-lib (silhuetas simples, sem sangue)
function leao(x, y, s = 1, o = {}) {
  const c = o.cor || '#C9923E', jb = '#8A5A22';
  let g = `<path d="M -160 -90 C -170 -150 -60 -170 40 -160 C 110 -156 150 -120 150 -80 C 150 -40 100 -30 40 -34 C -40 -30 -150 -30 -160 -90 Z" fill="${c}" ${stk(6)}/>`;
  g += [-130, -70, 60, 110].map((lx, i) => `<rect x="${lx - 14}" y="-60" width="28" height="64" rx="12" fill="${i % 2 ? c : shade(c, 0.9)}" ${stk(5)}/>`).join('');
  g += `<path d="M -160 -100 C -210 -110 -230 -150 -220 -180" fill="none" ${stk(10)}/><circle cx="-222" cy="-186" r="12" fill="${jb}" ${stk(4)}/>`;
  g += `<circle cx="150" cy="-150" r="78" fill="${jb}" ${stk(6)}/><circle cx="172" cy="-140" r="48" fill="${c}" ${stk(5)}/><circle cx="182" cy="-150" r="6" fill="${C.d1}"/><path d="M 196 -122 Q 210 -116 220 -124" stroke="${C.d1}" stroke-width="5" fill="none"/>`;
  return G(x, y, s * (o.flip ? -1 : 1), g, 0, s);
}
function urso(x, y, s = 1, o = {}) {
  const c = '#6B4A33';
  let g = `<path d="M -170 -80 C -180 -190 -40 -210 60 -190 C 140 -176 170 -130 160 -80 C 150 -30 100 -24 40 -26 C -60 -22 -164 -20 -170 -80 Z" fill="${c}" ${stk(6)}/>`;
  g += [-130, -70, 60, 110].map((lx) => `<rect x="${lx - 18}" y="-56" width="36" height="60" rx="14" fill="${shade(c, 0.9)}" ${stk(5)}/>`).join('');
  g += `<circle cx="160" cy="-150" r="62" fill="${c}" ${stk(6)}/><circle cx="140" cy="-206" r="18" fill="${c}" ${stk(5)}/><ellipse cx="210" cy="-138" rx="30" ry="22" fill="#9C7350" ${stk(4)}/><circle cx="168" cy="-162" r="6" fill="${C.d1}"/><circle cx="234" cy="-142" r="7" fill="${C.d1}"/>`;
  return G(x, y, s * (o.flip ? -1 : 1), g, 0, s);
}
const lembra = (s) => `<g filter="url(#jzSepia)">${s}</g>` + `<rect x="-2000" y="-2000" width="6000" height="6000" fill="#3A2412" opacity="0.12"/>`;
const T67Q = pw(67, 'quando') - 0.2, T67E = pw(67, 'eu') - 0.2;
P(at(67), T67Q, (t) => { const [cx, cy, z] = camPlano(t, at(67), T67Q, [1200, 630, 1.9], [1180, 620, 1.6]); return out(olhar(reiDavi(t, {}, { face: { open: falar(t, seg(67), T67Q), look: [-0.7, 0] } }), cx, cy, z)); }, '1 Samuel 17:34');
P(T67Q, T67E, (t) => {   // o leão leva uma ovelha (o leão anda; a ovelha vai junto, sem sangue)
  const p = prog(t, T67Q, T67E);
  const s = lembra(campoBelem(t, { ceu: 'jzSkyGold' }) + ovelhas(t, [[300, 960, 0.7], [520, 1000, 0.75, -1], [180, 1020, 0.8]]) + leao(lerp(900, 1500, p), 990, 0.9) + sheep(lerp(1060, 1660, p), 960, 0.6, t, 1));
  const [cx, cy, z] = camPlano(t, T67Q, T67E, [900, 620, 1.0], [1150, 620, 1.1]);
  return out(olhar(s, cx, cy, z));
});
P(T67E, at(68), (t) => {   // "eu vou atrás dele": Davi corre com o cajado; a ovelha livre volta
  const p = prog(t, T67E, at(68));
  const s = lembra(campoBelem(t, { ceu: 'jzSkyGold' }) + leao(lerp(1500, 1900, p), 990, 0.9) + sheep(lerp(1500, 1200, p), 990, 0.6, t, -1) + davi({ x: lerp(300, 1000, p), y: 1010, s: 0.7, t, walk: t * 11, lean: 6, face: { look: [0.8, 0], brow: [[0.6, 0], [0.6, 0]] } }));
  const [cx, cy, z] = camPlano(t, T67E, at(68), [900, 620, 1.05], [1150, 620, 1.0]);
  return out(olhar(s, cx, cy, z));
});
P(at(68), at(69), (t) => {   // o urso: Davi de pé, firme, com o cajado em riste; o urso recua (sem mostrar golpe)
  const r = E.out(prog(t, pw(68, 'juba') - 0.2, fim(68)));
  const s = lembra(campoBelem(t, { ceu: 'jzSkyGold' }) + urso(lerp(1250, 1500, r), 1000, 0.95, { flip: true }) + davi({ x: 860, y: 1010, s: 0.74, t, bob: resp(t), armL: { to: [-150, -250], bend: -1, prop: cajado({ ang: 20, emb: 150, cima: 260 }), propBack: true }, face: { look: [0.8, 0], brow: [[0.8, 0], [0.8, 0]], open: 0.3 } }));
  const [cx, cy, z] = camPlano(t, at(68), at(69), [1050, 640, 1.2], [1050, 620, 1.0]);
  return out(olhar(s, cx, cy, z));
});
const T69M = pw(69, 'me#2') - 0.2;
P(at(69), T69M, (t) => { const [cx, cy, z] = camPlano(t, at(69), T69M, [1200, 620, 1.7], [1200, 620, 1.95]); return out(olhar(reiDavi(t, {}, { face: { open: falar(t, seg(69), T69M), look: [-0.7, -0.3] } }), cx, cy, z)); }, '1 Samuel 17:37');
P(T69M, at(70), (t) => { const [cx, cy, z] = camPlano(t, T69M, at(70), [960, 640, 1.25], [960, 640, 1.05]); return out(olhar(reiDavi(t, { face: { look: [0.7, 0], brow: [[-0.2, 0.3], [-0.2, 0.3]] } }, { face: { open: falar(t, T69M, fim(69)), look: [-0.7, 0] } }), cx, cy, z)); });
P(at(70), at(71), (t) => { const [cx, cy, z] = camPlano(t, at(70), at(71), [760, 620, 1.5], [760, 610, 1.3]); return out(olhar(reiDavi(t, { face: { open: falar(t, pw(70, 'vá') - 0.05, fim(70)), look: [0.7, 0], curve: 0.3 } }, { face: { curve: 0.4 } }), cx, cy, z)); });
som(T67Q, 'rosnado', 0.3); som(at(68), 'rosnado', 0.25); som(T67E, 'corrida', 0.3, 1.6);

// ================================================================ 71-76. a armadura de Saul (17:38-39)
// sem mão de ninguém vestindo Davi: cada peça aparece num corte, Davi parado; ao tentar andar, ele balança e para.
const T72C = pw(72, 'capacete') - 0.15;
P(at(71), at(72), (t) => {   // a túnica de Saul (azul, grande): Davi a olha
  const s = reiDavi(t, { face: { look: [0.7, 0.2], curve: 0.2 } }, { c: { robe: '#34507A', sash: '#E4B750' }, face: { look: [0, 0.6] } });
  const [cx, cy, z] = camPlano(t, at(71), at(72), [1050, 640, 1.25], [1150, 640, 1.45]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:38');
P(at(72), T72C, (t) => {
  const s = reiDavi(t, { face: { look: [0.7, 0.2] } }, { c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, face: { look: [-0.3, 0.6] } });
  const [cx, cy, z] = camPlano(t, at(72), T72C, [1200, 720, 1.9], [1200, 700, 1.7]);
  return out(olhar(s, cx, cy, z));
});
P(T72C, at(73), (t) => {   // o capacete grande desce sobre os olhos
  const cai = EZ.over(prog(t, T72C, T72C + 0.4));
  const s = reiDavi(t, { face: { look: [0.7, 0.2] } }, { c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, elmo: true, elmoDy: lerp(-40, 34, cai), face: { look: [-0.3, -0.4] } });
  const [cx, cy, z] = camPlano(t, T72C, at(73), [1200, 640, 1.7], [1200, 660, 1.9]);
  return out(olhar(s, cx, cy, z));
});
const T73T = pw(73, 'tenta') - 0.2;
P(at(73), T73T, (t) => {   // a espada presa por cima, no quadril
  const s = reiDavi(t, { face: { look: [0.7, 0.2] } }, { c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, espada: true, elmo: true, face: { look: [-0.3, 0.6] } });
  const [cx, cy, z] = camPlano(t, at(73), T73T, [1200, 800, 1.9], [1200, 760, 1.7]);
  return out(olhar(s, cx, cy, z));
});
P(T73T, at(75), (t) => {   // tenta andar: passos curtos, o corpo pende de um lado para o outro; em "Não consegue" ele para e pende
  const anda = t < pw(74, 'não') - 0.1, p = prog(t, T73T, pw(74, 'não'));
  const s = reiDavi(t, { face: { look: [0.7, 0.2], curve: -0.2 } }, { x: DAV_R.x + 90 * p, c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, espada: true, elmo: true, walk: anda ? t * 4 : null, lean: anda ? Math.sin(t * 4) * 6 : 5, face: { look: [0, 0.3], brow: [[-0.5, 0.4], [-0.5, 0.4]], sweat: !anda, t } });
  const [cx, cy, z] = camPlano(t, T73T, at(75), [1150, 640, 1.2], [1230, 650, 1.4]);
  return out(olhar(s, cx, cy, z));
});
P(at(75), at(76), (t) => {
  const s = reiDavi(t, { face: { look: [0.7, 0.2] } }, { x: DAV_R.x + 90, c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, espada: true, elmo: true, face: { open: falar(t, seg(75), fim(75)), look: [-0.7, 0.2], brow: [[-0.4, 0.4], [-0.4, 0.4]] } });
  const [cx, cy, z] = camPlano(t, at(75), at(76), [1290, 640, 1.8], [1290, 640, 1.6]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:39');
P(at(76), at(77), (t) => {   // "E tira tudo.": a armadura já no chão, do lado dele; ele de túnica de novo
  const pilha = G(1480, 1012, 0.7, `<g transform="rotate(-80)">${couracaSaul().replace(/-330/g, '-330')}</g>`) + G(1600, 1005, 0.8, `<g transform="rotate(30)">${elmoBronze()}</g>`);
  const s = reiDavi(t, { face: { look: [0.7, 0.2], brow: [[0, 0.4], [0, 0.4]] } }, { face: { look: [0, 0], curve: 0.4 } }, pilha);
  const [cx, cy, z] = camPlano(t, at(76), at(77), [1250, 680, 1.5], [1250, 660, 1.25]);
  return out(olhar(s, cx, cy, z));
});
som(at(72), 'espada', 0.25); som(at(73), 'espada', 0.2); som(T73T, 'passos_pedra', 0.3, 1.8); som(at(76), 'baque', 0.3);

// ================================================================ 77-80. o cajado, o riacho, as pedras (17:40)
P(at(77), at(78), (t) => {   // pega o cajado: o cajado aparece encostado e, no corte de "cajado", já está na mão
  const tem = t > pw(77, 'cajado') - 0.1;
  const s = reiDavi(t, {}, tem ? { semCajado: false, armL: { to: [-118, -150], bend: -1, prop: cajado(), propBack: true }, face: { curve: 0.5, look: [0, 0] } } : { face: { look: [-0.4, 0.4] } }, tem ? '' : `<g transform="translate(1040 1012) rotate(-8)">${cajado()(0, -128)}</g>`);
  const [cx, cy, z] = camPlano(t, at(77), at(78), [1150, 700, 1.6], [1150, 640, 1.3]);
  return out(olhar(s, cx, cy, z));
});
// o riacho de perto: água correndo, pedras lisas no leito; a mão de Davi entra por cima e pega uma pedra
function riacho(t, o = {}) {
  let s = `<rect x="-600" y="-600" width="3200" height="2400" fill="#CDBB8E"/>`;
  s += `<path d="M -600 330 C 200 300 900 360 1600 320 C 2000 300 2300 330 2600 320 L 2600 860 C 2000 880 1200 840 400 880 C 0 900 -300 880 -600 890 Z" fill="#8FB3C9" ${stk(6)}/>`;
  for (let i = 0; i < 9; i++) { const y = 380 + i * 55, x = ((i * 377 + t * 160) % 2600) - 400; s += `<path d="M ${f1(x)} ${y} q 40 -14 80 0 q 40 14 80 0" fill="none" stroke="#DCEBF2" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`; }
  const r = rng(5);
  for (let i = 0; i < 16; i++) { const x = 100 + r() * 1800, y = 420 + r() * 400; if (o.pega && Math.abs(x - o.pega[0]) < 120 && Math.abs(y - o.pega[1]) < 90) continue; s += pedraLisa(x, y, 0.9 + r() * 0.8, r() * 60, ['#A8A49C', '#B9B3A8', '#9A968E'][i % 3]); }
  s += `<path d="M -600 860 C 0 900 1200 850 2600 870 L 2600 1800 L -600 1800 Z" fill="#B9A67E" ${stk(6)}/>`;
  return s;
}
const T78P = pw(78, 'escolhe') - 0.2;
P(at(78), T78P, (t) => {   // desce até o riacho (vale, de longe)
  const p = prog(t, at(78), T78P);
  const s = vale(t) + davi({ x: lerp(760, 900, p), y: lerp(880, 960, p), s: 0.36, t, walk: t * 7 });
  const [cx, cy, z] = camPlano(t, at(78), T78P, [880, 720, 1.6], [920, 800, 2.0]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:40');
P(T78P, at(79), (t) => {
  // o leito do riacho de perto: cinco pedras lisas acendem uma a uma (sem mão em cena)
  const C5 = [[620, 520], [860, 640], [1080, 500], [1300, 660], [1500, 540]], D = (at(79) - T78P - 0.4) / 5;
  let s = riacho(t);
  C5.forEach(([x, y], i) => { const q = E.out(prog(t, T78P + 0.2 + i * D, T78P + 0.5 + i * D)); s += pedraLisa(x, y, 1.25 + 0.15 * q, i * 30, '#C9C3B6') + brilho(x, y - 4, 70, 0.55 * q * (1 - 0.5 * prog(t, T78P + 0.5 + i * D, at(79))), 'jzGlowW'); });
  const [cx, cy, z] = camPlano(t, T78P, at(79), [1060, 580, 1.0], [1060, 580, 1.15]);
  return out(olhar(s, cx, cy, z));
});
P(at(79), at(80), (t) => {   // guarda as pedras na bolsa: a mão desce até a boca da bolsa (por trás da aba) e volta
  const ent = Math.sin(PI * prog(t, seg(79) + 0.1, fim(79) + 0.2));
  const s = chaoVale(t, { hz: 640 }) + davi({ x: 960, y: 1060, s: 1.05, t, bob: resp(t), armR: { to: [lerp(108, 112, ent), lerp(-150, -118, ent)], bend: 1 }, face: { look: [0.4, 0.7] } });
  const [cx, cy, z] = camPlano(t, at(79), at(80), [1060, 760, 1.7], [1060, 770, 1.9]);
  return out(olhar(s, cx, cy, z));
});
P(at(80), at(81), (t) => {   // com a atiradeira na mão, vai na direção do gigante
  const p = prog(t, at(80), at(81));
  const s = vale(t) + davi({ x: lerp(700, 860, p), y: 975, s: 0.5, t, walk: t * 6, atiradeira: Math.sin(t * 6) * 8 }) + golias({ x: 1330, y: 980, s: 0.93, t, bob: resp(t) });
  const [cx, cy, z] = camPlano(t, at(80), at(81), [760, 700, 1.6], [960, 680, 1.0]);
  return out(olhar(s, cx, cy, z));
});
som(T78P, 'agua', 0.3, 2.2);  som(at(79) + 0.4, 'pedras', 0.25); som(at(80), 'passos_terra', 0.3, 3);


// ====================================================================== planos5.js
// Planos 5: frente a frente (frases 81 a 92; 1 Samuel 17:41-47)
// Davi à esquerda, Golias à direita, como no gancho
const aves = (t, cx, cy, n = 5, k = 1) => { let s = ''; for (let i = 0; i < n; i++) { const a = t * 0.6 + (i * 2 * PI) / n, x = cx + Math.cos(a) * 260 * k, y = cy + Math.sin(a) * 70 * k, b = Math.sin(t * 8 + i) * 8; s += `<path d="M ${f1(x - 26 * k)} ${f1(y)} Q ${f1(x - 12 * k)} ${f1(y - 12 * k - b)} ${f1(x)} ${f1(y)} Q ${f1(x + 12 * k)} ${f1(y - 12 * k - b)} ${f1(x + 26 * k)} ${f1(y)}" fill="none" stroke="${OL}" stroke-width="${f1(5 * k)}" stroke-linecap="round"/>`; } return s; };
// Davi de perto no vale, falando para Golias (olha para a direita); a atiradeira pendurada na direita, o cajado na esquerda
function daviFala(t, a, b, o = {}) {
  return chaoVale(t, { hz: 740, sol: [300, 150], seed: 41 }) + davi({ x: 960, y: 1300, s: 1.3, t, bob: resp(t), atiradeira: 0, face: { open: falar(t, a, b), look: [0.7, 0], brow: [[0.5, 0], [0.5, 0]], ...(o.face || {}) } });
}

// ================================================================ 81. "Golias vem vindo, com o escudeiro na frente."
P(at(81), at(82), (t) => {
  const p = prog(t, at(81), at(82)), dx = lerp(120, -60, p);
  const s = chaoVale(t, { hz: 680 }) + golias({ x: 1220 + dx, y: 1010, s: 0.82, t, walk: t * 5 }) + escudeiro({ x: 840 + dx, y: 1030, s: 0.5, t, walk: t * 6 + 1 });
  const [cx, cy, z] = camPlano(t, at(81), at(82), [1060, 640, 0.98], [960, 640, 1.1]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:41');
som(at(81), 'passos_terra', 0.35, 2.6);
// ================================================================ 82. "Olha pra Davi."
P(at(82), at(83), (t) => {
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ x: 960, y: 1200, s: 1.25, t, bob: resp(t), face: { look: [kf(t, [[at(82), 0], [at(82) + 0.35, -0.9]]), 0.5] } });
  const [cx, cy, z] = camPlano(t, at(82), at(83), [960, 560, 1.05], [960, 540, 1.2]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:42');
// ================================================================ 83. "E vê só um rapaz, ruivo, de boa aparência." Davi pequeno lá embaixo, do alto
P(at(83), at(84), (t) => {
  const s = chaoVale(t, { hz: 300, seed: 7 }) + davi({ x: 960, y: 860, s: 0.62, t, bob: resp(t), atiradeira: 0, face: { look: [0.3, -0.6] } });
  const [cx, cy, z] = camPlano(t, at(83), at(84), [960, 640, 0.95], [960, 640, 1.35]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 84. "E faz pouco caso dele." Golias ri de lado
P(at(84), at(85), (t) => {
  const r = Math.sin(t * 14) * 0.15;
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ x: 960, y: 1200, s: 1.25, t, bob: resp(t) + Math.abs(Math.sin(t * 12)) * 6, tilt: 6, face: { look: [-0.8, 0.5], curve: 0.6, open: 0.35 + r, brow: [[-0.2, 0], [0.8, 0]] } });
  const [cx, cy, z] = camPlano(t, at(84), at(85), [960, 560, 1.2], [960, 560, 1.35]);
  return out(olhar(s, cx, cy, z));
});
som(at(84), 'clamor', 0.12);
// ================================================================ 85. "Por acaso sou um cão, para que você venha contra mim com pedaços de pau?"
const T85P = pw(85, 'pedaços') - 0.2;
P(at(85), T85P, (t) => { const [cx, cy, z] = camPlano(t, at(85), T85P, [960, 600, 1.05], [960, 580, 1.15]); return out(olhar(golFala(t, 85, seg(85), T85P, { look: [-0.8, 0.4] }), cx, cy, z)); });
P(T85P, at(86), (t) => {   // o cajado de Davi, de perto
  const s = chaoVale(t, { hz: 740, sol: [300, 150], seed: 41 }) + davi({ x: 960, y: 1300, s: 1.3, t, bob: resp(t), atiradeira: 0, face: { look: [0.7, 0] } });
  const [cx, cy, z] = camPlano(t, T85P, at(86), [800, 700, 1.7], [820, 640, 1.45]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 86. "E amaldiçoa Davi em nome dos deuses dele." o céu fecha
P(at(86), at(87), (t) => {
  const p = prog(t, at(86), at(87));
  const [cx, cy, z] = camPlano(t, at(86), at(87), [1010, 600, 1.08], [1010, 560, 0.96]);
  return out(olhar(golBaixo(t, { ceu: 'jzSkyRed', chao: '#8A6A52', grita: falar(t, seg(86), fim(86)) * 0.6 + 0.3 }) + escuro(0.25 * p, '#1A0E14'), cx, cy, z), { vig: 1.3 });
});
som(at(86), 'trevas_vento', 0.25, 3);
// ================================================================ 87. "Venha aqui, e darei sua carne às aves do céu e aos animais do campo!"
const T87A = pw(87, 'aves') - 0.25;
P(at(87), T87A, (t) => { const [cx, cy, z] = camPlano(t, at(87), T87A, [960, 600, 1.1], [960, 600, 1.2]); return out(olhar(golFala(t, 87, seg(87), T87A, { aponta: true, look: [-0.8, 0.3] }), cx, cy, z)); });
P(T87A, at(88), (t) => {   // as aves rodando por cima do vale
  const s = vale(t, { sol: [1620, 150] }) + aves(t, 960, 260, 6, 1.1);
  const [cx, cy, z] = camPlano(t, T87A, at(88), [960, 380, 1.3], [960, 480, 1.05]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 88. "Davi não para." anda firme para a direita
P(at(88), at(89), (t) => {
  const p = prog(t, at(88), at(89));
  const s = chaoVale(t, { hz: 700, sol: [300, 150], seed: 9 }) + davi({ x: lerp(760, 1060, p), y: 1040, s: 0.92, t, walk: t * 7, atiradeira: Math.sin(t * 7) * 6, face: { look: [0.8, 0], brow: [[0.5, 0], [0.5, 0]] } });
  const [cx, cy, z] = camPlano(t, at(88), at(89), [860, 640, 1.15], [1000, 640, 1.05]);
  return out(olhar(s, cx, cy, z));
});
som(at(88), 'passos_terra', 0.3, 1.2);
// ================================================================ 89. a resposta de Davi (17:45)
const T89M = pw(89, 'mas') - 0.2, T89S = pw(89, 'senhor') - 0.35, T89A = pw(89, 'quem') - 0.3;
P(at(89), T89M, (t) => { const [cx, cy, z] = camPlano(t, at(89), T89M, [960, 600, 1.0], [960, 600, 1.15]); return out(olhar(daviFala(t, seg(89), T89M), cx, cy, z)); }, '1 Samuel 17:45');
P(T89M, T89S, (t) => {   // os dois no vale, de longe
  const s = vale(t) + davi({ ...DAV_V, t, bob: resp(t), atiradeira: 0, face: { look: [0.8, 0], open: falar(t, T89M, T89S) * 0.6 } }) + golias({ ...GOL_V, t, bob: resp(t, 1), face: { look: [-0.8, 0.3] } });
  const [cx, cy, z] = camPlano(t, T89M, T89S, [960, 660, 1.06], [880, 680, 1.2]);
  return out(olhar(s, cx, cy, z));
});
P(T89S, T89A, (t) => {   // de baixo, Davi contra o céu (sem luz em volta da cabeça)
  const s = ceu(t, { y: 80, sol: [1500, 160] }) + `<path d="M -1400 960 C -400 930 900 950 1600 935 C 2400 920 2900 950 3300 950 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(5)}/>` +
    davi({ x: 960, y: 1050, s: 1.12, t, bob: resp(t), atiradeira: 0, face: { open: falar(t, T89S, T89A), look: [0.6, -0.1], brow: [[0.5, 0], [0.5, 0]] } });
  const [cx, cy, z] = camPlano(t, T89S, T89A, [960, 640, 1.12], [960, 560, 0.98]);
  return out(olhar(s, cx, cy, z));
});
P(T89A, at(90), (t) => { const [cx, cy, z] = camPlano(t, T89A, at(90), [960, 600, 1.2], [960, 600, 1.05]); return out(olhar(golFala(t, 89, 0, 0, { look: [-0.8, 0.4] }), cx, cy, z)); });
// ================================================================ 90-92. "Hoje mesmo o Senhor o entregará nas minhas mãos..." (17:46-47)
P(at(90), at(91), (t) => { const [cx, cy, z] = camPlano(t, at(90), at(91), [960, 620, 1.25], [960, 600, 1.4]); return out(olhar(daviFala(t, seg(90), fim(90)), cx, cy, z)); }, '1 Samuel 17:46');
P(at(91), at(92), (t) => {   // a terra inteira: o vale todo, de longe
  const [cx, cy, z] = camPlano(t, at(91), at(92), [960, 600, 0.95], [960, 620, 0.74]);
  return out(olhar(vale(t), cx, cy, z));
});
const T92N = pw(92, 'não') - 0.2, T92P = pw(92, 'pois') - 0.2;
P(at(92), T92N, (t) => { const [cx, cy, z] = camPlano(t, at(92), T92N, [900, 600, 1.2], [960, 620, 1.05]); return out(olhar(linhaIsr(t, { look: () => [0.6, 0], face: () => ({ wide: 0.3 }) }), cx, cy, z)); }, '1 Samuel 17:47');
P(T92N, T92P, (t) => { const [cx, cy, z] = camPlano(t, T92N, T92P, [960, 620, 1.05], [960, 600, 1.2]); return out(olhar(daviFala(t, T92N, T92P), cx, cy, z)); });
P(T92P, at(93), (t) => {
  const s = ceu(t, { y: 80, sol: [1500, 160] }) + `<path d="M -1400 960 C -400 930 900 950 1600 935 C 2400 920 2900 950 3300 950 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(5)}/>` +
    davi({ x: 960, y: 1050, s: 1.12, t, bob: resp(t), atiradeira: 0, face: { open: falar(t, T92P, fim(92)), look: [0.6, -0.1], brow: [[0.5, 0], [0.5, 0]] } });
  const [cx, cy, z] = camPlano(t, T92P, at(93), [960, 560, 1.0], [960, 600, 1.25]);
  return out(olhar(s, cx, cy, z));
});


// ====================================================================== planos6.js
// Planos 6: a pedra (frases 93 a 107; 1 Samuel 17:48-53)
// Golias caindo: o boneco inteiro gira em torno dos pés, para a frente (para o lado de Davi), sem nada solto
const goliasCai = (o, rot) => `<g transform="rotate(${f1(rot)} ${f1(o.x)} ${f1(o.y)})">${golias({ ...o, noShadow: true })}</g>`;
// o gigante no chão, de longe (deitado de lado, rosto para baixo; da altura de Davi)
const GOL_CHAO = { x: 1380, y: 975, s: 0.93 };
const goliasDeitado = (t) => goliasCai({ ...GOL_CHAO, t, face: { lid: 1 } }, -88);

// ================================================================ 93. "O gigante começa a andar na direção dele."
P(at(93), at(94), (t) => {
  const p = prog(t, at(93), at(94));
  const s = vale(t) + davi({ ...DAV_V, t, bob: resp(t), atiradeira: 0, face: { look: [0.8, 0] } }) + golias({ ...GOL_V, x: lerp(GOL_V.x + 60, GOL_V.x - 40, p), t, walk: t * 4, face: { look: [-0.8, 0.3], brow: [[1, 0], [1, 0]] } });
  const [cx, cy, z] = camPlano(t, at(93), at(94), [1000, 660, 0.98], [1000, 680, 1.1]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:48');
som(at(93), 'passos_terra', 0.45, 2.5);
// ================================================================ 94-96. "E Davi corre. Não pra trás. Pra frente, na direção da linha de batalha."
P(at(94), at(95), (t) => {
  const p = prog(t, at(94), at(95));
  const s = chaoVale(t, { hz: 700, sol: [300, 150], seed: 9 }) + davi({ x: lerp(700, 1150, p), y: 1040, s: 0.92, t, walk: t * 12, lean: 7, atiradeira: Math.sin(t * 12) * 10, face: { look: [0.8, 0], brow: [[0.6, 0], [0.6, 0]] } });
  const [cx, cy, z] = camPlano(t, at(94), at(95), [800, 640, 1.2], [1100, 640, 1.1]);
  return out(olhar(s, cx, cy, z));
});
P(at(95), at(96), (t) => {   // "Não pra trás.": a linha de Israel, que tinha fugido, olha
  const [cx, cy, z] = camPlano(t, at(95), at(96), [960, 600, 1.35], [960, 600, 1.5]);
  return out(olhar(linhaIsr(t, { look: () => [0.7, 0], face: () => ({ wide: 0.7 }) }), cx, cy, z));
});
P(at(96), at(97), (t) => {   // de longe: Davi correndo no vale, Golias vindo
  const p = prog(t, at(96), at(97));
  const s = vale(t) + davi({ ...DAV_V, x: lerp(560, 860, p), t, walk: t * 12, lean: 7, atiradeira: Math.sin(t * 12) * 10 }) + golias({ ...GOL_V, x: GOL_V.x - 40 - 30 * p, t, walk: t * 4 });
  const [cx, cy, z] = camPlano(t, at(96), at(97), [900, 660, 1.0], [1020, 680, 1.12]);
  return out(olhar(s, cx, cy, z));
});
som(at(94), 'corrida', 0.4, 3.6);
// ================================================================ 97. "Enfia a mão na bolsa e tira uma pedra." (17:49)
// a mão desce pela lateral até a boca da bolsa e some atrás da aba; volta com a pedra presa entre os dedos
P(at(97), at(98), (t) => {
  const T = at(97), D = pw(97, 'tira') - 0.05;
  const desce = kf(t, [[T, 0], [T + 0.45, 1, E.inOut], [D, 1], [D + 0.5, 0, E.inOut]]), comPedra = t > D - 0.05;
  const to = [lerp(150, 112, desce), lerp(-200, -106, desce)];
  const s = chaoVale(t, { hz: 640, seed: 3 }) + davi({ x: 960, y: 1060, s: 1.05, t, bob: resp(t), armL: { to: [-118, -150], bend: -1, prop: cajado(), propBack: true }, armR: { to, bend: 1, prop: comPedra ? (x, y) => pedraLisa(x + 4, y + 6, 0.55) : null }, face: { look: [0.4, 0.7] } });
  const [cx, cy, z] = camPlano(t, at(97), at(98), [1060, 780, 1.85], [1060, 760, 2.0]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:49');
som(at(97) + 0.4, 'pano', 0.3); som(pw(97, 'tira'), 'pedras', 0.25);
// ================================================================ 98. "E arremessa com a atiradeira."
// a atiradeira gira ao lado da cabeça (a mão longe do rosto), e o braço solta para a frente
P(at(98), at(99), (t) => {
  const T = at(98), S = fim(98) - 0.15, gira = t < S;
  const ang = gira ? 180 + (t - T) * 1100 : 60, solta = E.out(prog(t, S, S + 0.2));
  const to = gira ? [200, -420] : [lerp(200, 250, solta), lerp(-420, -250, solta)];
  const s = chaoVale(t, { hz: 700, sol: [300, 150], seed: 9 }) + davi({ x: 900, y: 1060, s: 1.0, t, bob: resp(t), lean: gira ? -3 : 6 * solta, armR: { to, bend: 1, prop: atiradeira(ang, gira, 60) }, face: { look: [0.8, -0.2], brow: [[0.8, 0], [0.8, 0]], open: 0.2 } });
  const [cx, cy, z] = camPlano(t, at(98), at(99), [1000, 620, 1.25], [1000, 600, 1.4]);
  const vu = gira ? `<ellipse cx="${f1(900 + 200)}" cy="${f1(1060 - 420)}" rx="70" ry="66" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.35" stroke-dasharray="40 30" transform="rotate(${f1((t * 1100) % 360)} 1100 640)"/>` : '';
  return out(olhar(s + vu, cx, cy, z));
});
som(at(98), 'whoosh2', 0.35); som(at(98) + 0.4, 'whoosh2', 0.3); som(fim(98) - 0.15, 'whoosh2', 0.5);
// ================================================================ 99-100. "A pedra acerta o filisteu na testa. E fica encravada."
// a pedra entra pela esquerda e para na testa, logo abaixo da aba do capacete; um clarão, tudo treme; nada de sangue
const GOL_T = { x: 960, y: 1200, s: 1.25 };
const testa = () => { const [x, y] = noMundo({ ...GOL_T, larg: 1.1 }, 0, -398 - 34); return [x, y]; };
P(at(99), at(100), (t) => {
  const TA = pw(99, 'acerta') + 0.1, [tx, ty] = testa();
  const chegou = t >= TA, p = prog(t, at(99), TA);
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ ...GOL_T, t, bob: chegou ? 0 : resp(t), face: chegou ? { wide: 1, look: [0, -0.4], mouth: 'o', open: 0.4 } : { look: [-0.8, 0.2], brow: [[1, 0], [1, 0]] } });
  const pedra = chegou ? pedraLisa(tx, ty, 0.62, 20) : pedraLisa(lerp(-200, tx, p), lerp(ty + 60, ty, p), 0.7, t * 900);
  const flash = chegou ? brilho(tx, ty, 160, 0.9 * (1 - prog(t, TA, TA + 0.35)), 'jzGlowW') : '';
  const [cx, cy, z] = camPlano(t, at(99), at(100), [960, 640, 1.15], [960, 700, 1.45], EZ.snap);
  return out(olhar(s + pedra + flash, cx, cy, z, ...tremor(t, TA, 12, 0.5)));
}, null);
P(at(100), at(101), (t) => {
  const [tx, ty] = testa();
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ ...GOL_T, t, lean: -2 * prog(t, at(100), at(101)), face: { wide: 0.6, look: [0, -0.6], lid: 0.4 + 0.4 * prog(t, at(100), at(101)), mouth: 'o', open: 0.3 } }) + pedraLisa(tx, ty, 0.62, 20);
  const [cx, cy, z] = camPlano(t, at(100), at(101), [tx, ty + 40, 2.0], [tx, ty + 60, 2.25]);
  return out(olhar(s, cx, cy, z));
});
som(pw(99, 'acerta') + 0.1, 'slam', 0.5);
// ================================================================ 101. "O gigante cai com o rosto no chão." de longe, a poeira sobe
P(at(101), at(102), (t) => {
  const T = at(101) + 0.15, q = clamp((t - T) / 0.75), rot = -88 * q * q, chao = T + 0.75;
  let s = vale(t) + davi({ ...DAV_V, x: 600, t, bob: resp(t), atiradeira: 30, comPedra: false, face: { look: [0.8, 0], wide: 0.3 } }) + goliasCai({ ...GOL_CHAO, t, face: { lid: 1 } }, rot);
  if (t > chao) s += poeira(t, GOL_CHAO.x - 260, GOL_CHAO.y, chao, 0.8, 7);
  const [cx, cy, z] = camPlano(t, at(101), at(102), [1150, 700, 1.15], [1100, 720, 1.0]);
  return out(olhar(s, cx, cy, z, ...tremor(t, chao, 14, 0.6)));
});
som(at(101) + 0.9, 'baque', 0.6); som(at(101) + 0.9, 'terremoto_pedras', 0.25, 1.4);
// ================================================================ 102. "Sem espada na mão, com uma atiradeira e uma pedra, Davi derrubou o filisteu." (17:50)
const T102D = pw(102, 'davi') - 0.25;
P(at(102), T102D, (t) => {   // a atiradeira vazia na mão, de perto
  const s = chaoVale(t, { hz: 700, sol: [300, 150], seed: 9 }) + davi({ x: 900, y: 1060, s: 1.0, t, bob: resp(t), armR: { to: [130, -150], prop: atiradeira(0, false, 60) }, face: { look: [0.8, 0.1] } });
  const [cx, cy, z] = camPlano(t, at(102), T102D, [1020, 760, 1.9], [1020, 740, 1.65]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:50');
P(T102D, at(103), (t) => {
  const s = vale(t) + davi({ ...DAV_V, x: 600, t, bob: resp(t), atiradeira: 0, comPedra: false, face: { look: [0.8, 0.3] } }) + goliasDeitado(t);
  const [cx, cy, z] = camPlano(t, T102D, at(103), [1050, 720, 1.3], [1050, 680, 0.95]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 103. a espada (17:51): tudo em silhueta, de longe, contra o céu vermelho; corta antes do golpe
const silhueta = (inner) => `<g filter="url(#dgSilh)">${inner}</g>`;
const SILH_DEF = `<defs><filter id="dgSilh"><feColorMatrix type="matrix" values="0 0 0 0 0.10  0 0 0 0 0.06  0 0 0 0 0.08  0 0 0 1 0"/></filter></defs>`;
function campoSilh(t) {
  let s = ceu(t, { id: 'jzSkyRed', y: 90, sol: [1560, 700] }) + `<circle cx="1560" cy="780" r="150" fill="#F2B36B" opacity="0.8"/>`;
  s += `<path d="M -1400 820 C -400 800 900 830 1600 810 C 2400 795 2900 815 3300 820 L 3300 1600 L -1400 1600 Z" fill="#3A2028"/>`;
  return s;
}
const T103S = pw(103, 'sobe') - 0.2, T103T = pw(103, 'tira') - 0.2, T103A = pw(103, 'acaba') - 0.45;
P(at(103), T103S, (t) => {   // "Ele corre,"
  const p = prog(t, at(103), T103S);
  const s = vale(t) + davi({ ...DAV_V, x: lerp(600, 760, p), t, walk: t * 12, lean: 7, atiradeira: 0, comPedra: false }) + goliasDeitado(t);
  const [cx, cy, z] = camPlano(t, at(103), T103S, [1050, 700, 1.1], [1150, 700, 1.2]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:51');
// em cima do gigante: Davi de pé sobre o corpo deitado (silhuetas), de longe
const GD = { x: 760, y: 840, s: 0.55 };
const deitadoSilh = (t) => goliasCai({ x: 1100, y: 850, s: 0.55, t }, -88);
P(T103S, T103T, (t) => {
  const s = campoSilh(t) + silhueta(deitadoSilh(t) + davi({ x: 990, y: 806, s: 0.42, t, bob: resp(t), semCajado: true, bolsa: false, face: {} }));
  const [cx, cy, z] = camPlano(t, T103S, T103T, [980, 700, 1.4], [980, 680, 1.25]);
  return out(olhar(SILH_DEF + s, cx, cy, z));
});
P(T103T, T103A, (t) => {   // a espada já erguida (pose, sem o gesto de sacar)
  const s = campoSilh(t) + silhueta(deitadoSilh(t) + davi({ x: 990, y: 806, s: 0.42, t, bob: resp(t), semCajado: true, bolsa: false, armR: { to: [150, -440], bend: 1, prop: espada(8, 190) }, armL: { to: [-112, -150] } }));
  const [cx, cy, z] = camPlano(t, T103T, T103A, [990, 640, 1.25], [990, 620, 1.45]);
  return out(olhar(SILH_DEF + s, cx, cy, z));
});
P(T103A, at(104), (t) => {   // "e acaba com ele usando a arma dele.": o rosto dos soldados de Israel, não o golpe
  const [cx, cy, z] = camPlano(t, T103A, at(104), [960, 600, 1.25], [960, 600, 1.45]);
  return out(olhar(linhaIsr(t, { look: () => [0.7, 0.1], face: () => ({ wide: 0.6, mouth: 'o', open: 0.2 }) }), cx, cy, z));
});
som(at(103), 'corrida', 0.3, 1.2); som(T103T, 'espada', 0.4); som(T103A + 0.1, 'trompa_a', 0.12);
// ================================================================ 104. "Do outro lado do vale, os filisteus veem que o campeão deles está morto."
function linhaFil(t, o = {}) {
  let s = ceu(t, { y: 90, sol: [1700, 150] });
  s += `<path d="M -1400 760 C -400 720 800 750 1600 730 C 2400 710 2900 740 3300 750 L 3300 1600 L -1400 1600 Z" fill="#AE9A72" ${stk(6)}/>`;
  for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) {
    const j = i + k * 7, foge = o.foge ? E.inOut(prog(t, o.foge + j * 0.04, o.foge + 1.3)) : 0, x0 = (k ? 270 : 130) + i * 270;
    const x = x0 + foge * 1400, y = 790 + (k ? 0 : 230), sc = k ? 0.42 : 0.6;
    s += soldadoFil({ x, y, s: sc, t, bob: resp(t, j), walk: foge > 0 && foge < 1 ? t * 12 + j : null, flip: foge > 0, medo: o.medo, face: { look: [-0.6, 0.1] } }, j);
  }
  return s;
}
P(at(104), at(105), (t) => {
  const m = t > pw(104, 'morto') - 0.2;
  const [cx, cy, z] = camPlano(t, at(104), at(105), [960, 600, 1.0], [1000, 620, 1.2]);
  return out(olhar(linhaFil(t, { medo: m }), cx, cy, z));
}, '1 Samuel 17:51');
// ================================================================ 105. "E fogem."
P(at(105), at(106), (t) => { const [cx, cy, z] = camPlano(t, at(105), at(106), [1000, 620, 1.2], [1150, 620, 1.05]); return out(olhar(linhaFil(t, { medo: true, foge: at(105) - 0.05 }), cx, cy, z)); });
som(at(105), 'corrida', 0.45, 2);
// ================================================================ 106. "Os homens de Israel e de Judá dão o grito de guerra." (17:52)
P(at(106), at(107), (t) => {
  const g = t > pw(106, 'grito') - 0.3;
  const [cx, cy, z] = camPlano(t, at(106), at(107), [960, 640, 1.05], [960, 600, 1.2]);
  return out(olhar(linhaIsr(t, { grito: g, look: () => [0.6, 0] }), cx, cy, z, ...tremor(t, pw(106, 'grito') - 0.2, 6, 0.6)));
}, '1 Samuel 17:52');
som(pw(106, 'grito') - 0.3, 'clamor', 0.5);
// ================================================================ 107. a perseguição até Gate: o vale de longe, Israel desce e os filisteus somem do outro lado
const T107A = pw(107, 'atrás') - 0.2, T107G = pw(107, 'até') - 0.2;
P(at(107), T107A, (t) => {
  const [cx, cy, z] = camPlano(t, at(107), T107A, [400, 600, 1.2], [700, 640, 0.95]);
  return out(olhar(vale(t, { estado: 'grito', tt: at(107) - 0.3 }), cx, cy, z));
});
P(T107A, T107G, (t) => {
  const [cx, cy, z] = camPlano(t, T107A, T107G, [1600, 600, 1.1], [1900, 560, 1.3]);
  return out(olhar(vale(t, { estado: 'fogem', tt: T107A - 0.5, sol: [2200, 150] }), cx, cy, z));
});
P(T107G, at(108), (t) => {   // Gate ao longe: o muro e a porta da cidade, a poeira da corrida
  let s = ceu(t, { y: 90, sol: [1600, 150] }) + `<path d="M -1400 700 C -400 680 900 700 1600 690 C 2400 680 2900 700 3300 700 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(5)}/>`;
  s += `<rect x="780" y="430" width="1100" height="280" fill="#C9B48E" ${stk(6)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `<rect x="${780 + i * 100}" y="400" width="60" height="40" fill="#C9B48E" ${stk(5)}/>`).join('') + `<path d="M 1250 710 L 1250 560 Q 1330 480 1410 560 L 1410 710 Z" fill="#3A2A20" ${stk(6)}/>`;
  s += poeira(t, 900, 760, T107G, 1.2, 8);
  const [cx, cy, z] = camPlano(t, T107G, at(108), [1300, 600, 1.3], [1250, 600, 1.05]);
  return out(olhar(s, cx, cy, z));
});
som(at(107), 'corrida', 0.4, 5.5); som(at(107), 'clamor', 0.25);


// ====================================================================== planos7.js
// Planos 7: de quem é filho esse rapaz? (frases 108 a 114; 1 Samuel 17:55-58)
// Saul e Abner olhando o vale lá de cima (a lembrança de antes da luta)
const SAU_A = { x: 760, y: 1010, s: 0.96 }, ABN_A = { x: 1180, y: 1005, s: 0.86 };
const reiAbner = (t, os = {}, oa = {}, extra = '') => tendaSaul(t, { extra: (t) => saul({ ...SAU_A, t, bob: resp(t), face: { look: [0.7, 0], ...(os.face || {}) }, ...os }) + abner({ ...ABN_A, t, bob: resp(t, 2), face: { look: [-0.7, 0], ...(oa.face || {}) }, ...oa }) + extra });

// ================================================================ 108. "Quando viu o rapaz avançar contra o gigante, Saul tinha perguntado ao comandante do exército: 'Abner, quem é o pai daquele rapaz?'"
const T108P = pw(108, 'perguntado') - 0.3, T108A = pw(108, 'abner') - 0.2;
P(at(108), T108P, (t) => {   // do alto, Saul vê o vale; Davi pequeno indo na direção do gigante
  const p = prog(t, at(108), T108P);
  const s = vale(t) + davi({ ...DAV_V, x: lerp(560, 760, p), t, walk: t * 7, atiradeira: 0 }) + golias({ ...GOL_V, t, bob: resp(t) });
  const [cx, cy, z] = camPlano(t, at(108), T108P, [960, 640, 0.9], [900, 680, 1.1]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:55');
P(T108P, T108A, (t) => { const [cx, cy, z] = camPlano(t, T108P, T108A, [960, 640, 1.05], [960, 620, 1.18]); return out(olhar(reiAbner(t), cx, cy, z)); });
P(T108A, at(109), (t) => { const [cx, cy, z] = camPlano(t, T108A, at(109), [800, 620, 1.55], [800, 610, 1.75]); return out(olhar(reiAbner(t, { face: { open: falar(t, T108A, fim(108)), look: [0.7, 0] } }), cx, cy, z)); });
// ================================================================ 109. "Juro por tua vida, ó rei, que eu não sei."
P(at(109), at(110), (t) => { const [cx, cy, z] = camPlano(t, at(109), at(110), [1150, 620, 1.6], [1150, 610, 1.8]); return out(olhar(reiAbner(t, {}, { face: { open: falar(t, seg(109), fim(109)), look: [-0.7, 0], brow: [[-0.4, 0.4], [-0.4, 0.4]] } }), cx, cy, z)); }, '1 Samuel 17:55');
// ================================================================ 110. "Descubra quem é o pai dele."
P(at(110), at(111), (t) => { const [cx, cy, z] = camPlano(t, at(110), at(111), [960, 640, 1.15], [880, 620, 1.3]); return out(olhar(reiAbner(t, { face: { open: falar(t, seg(110), fim(110)), look: [0.7, 0], brow: [[0.4, 0], [0.4, 0]] } }), cx, cy, z)); }, '1 Samuel 17:56');
// ================================================================ 111. "Quando Davi volta, Abner leva ele até o rei." os dois chegam andando à tenda
P(at(111), at(112), (t) => {
  const p = E.out(prog(t, at(111), at(112) - 0.3)), anda = p < 0.99;
  const s = tendaSaul(t, { extra: (t) => saul({ x: 600, y: 1010, s: 0.96, t, bob: resp(t), face: { look: [0.7, 0] } }) +
    abner({ x: lerp(1800, 1420, p), y: 1005, s: 0.86, t, walk: anda ? t * 6 : null, face: { look: [-0.7, 0] } }) +
    davi({ x: lerp(1500, 1050, p), y: 1010, s: 0.74, t, walk: anda ? t * 6 + 1 : null, semCajado: true, armR: { to: [200, -230], prop: trouxa() }, face: { look: [-0.7, 0] } }) });
  const [cx, cy, z] = camPlano(t, at(111), at(112), [1100, 640, 1.0], [960, 640, 1.08]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:57');
som(at(111), 'passos_terra', 0.3, 2.4);
// ================================================================ 112. "Davi ainda está segurando a cabeça do gigante." (só a trouxa fechada, da cintura para cima)
P(at(112), at(113), (t) => {
  const s = tendaSaul(t, { extra: (t) => davi({ x: 1000, y: 1040, s: 0.9, t, bob: resp(t), semCajado: true, armR: { to: [200, -230], prop: trouxa() }, face: { look: [-0.6, 0], brow: [[0.3, 0], [0.3, 0]] } }) });
  const [cx, cy, z] = camPlano(t, at(112), at(113), [1000, 760, 1.0], [1000, 740, 1.12]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 113. "E Saul pergunta: 'De quem você é filho, meu jovem?'" (17:58)
const T113D = pw(113, 'de') - 0.15;
P(at(113), at(114), (t) => {
  const s = tendaSaul(t, { extra: (t) => saul({ x: 760, y: 1010, s: 0.96, t, bob: resp(t), face: { open: falar(t, T113D, fim(113)), look: [0.7, 0.2], curve: 0.2 } }) + davi({ x: 1200, y: 1010, s: 0.74, t, bob: resp(t, 1), semCajado: true, armR: { to: [200, -230], prop: trouxa() }, face: { look: [-0.7, -0.1] } }) });
  const [cx, cy, z] = camPlano(t, at(113), at(114), [980, 640, 1.08], [880, 620, 1.3]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:58');
// ================================================================ 114. "E o rapaz responde: 'Sou filho de teu servo Jessé, de Belém.'"
const T114S = pw(114, 'sou') - 0.15, T114J = pw(114, 'jessé') - 0.2;
P(at(114), T114J, (t) => {
  const s = tendaSaul(t, { extra: (t) => saul({ x: 760, y: 1010, s: 0.96, t, bob: resp(t), face: { look: [0.7, 0.2] } }) + davi({ x: 1200, y: 1010, s: 0.74, t, bob: resp(t, 1), semCajado: true, armR: { to: [200, -230], prop: trouxa() }, face: { open: falar(t, T114S, fim(114)), look: [-0.7, -0.1], curve: 0.3 } }) });
  const [cx, cy, z] = camPlano(t, at(114), T114J, [1180, 620, 1.5], [1200, 620, 1.7]);
  return out(olhar(s, cx, cy, z));
});
P(T114J, at(115), (t) => {   // "Jessé, de Belém.": Belém ao entardecer, as ovelhas
  const s = campoBelem(t, { ceu: 'jzSkyGold', sol: [1500, 520] }) + ovelhas(t, OV_CAMPO);
  const [cx, cy, z] = camPlano(t, T114J, at(115), [960, 600, 1.1], [960, 580, 0.95]);
  return out(olhar(s, cx, cy, z));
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
  s += celularGrande(960, 520, 0.74, telaPlano(t, T_CEL, { abre, caps }), { rot });
  const z = kf(t, [[T_CEL, 1.3], [T_CEL + 0.35, 0.98, EZ.snap], [T_BAIXA, 1.08]]);
  return out(cam(s, 960, 520, z), { vig: 0.4 });
}, null);
som(pw(115, '2027'), 'toque', 0.25);
const FIM = [{ a: T_BAIXA, b: DURATION + 1, f: (t) => endCard(t, T_BAIXA, ['1 Samuel 16', '1 Samuel 17'], { head: 'Leia essa história no app' }), ref: null, end: true, cut: true }];
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png', 'assets/icon.png'];


// ====================================================================== linha do tempo
// corte seco entre os planos; a legenda tem a sombra embaixo; o fim é o celular com o plano e o cartão final do longo
function comLegenda(lista) { return lista.map((c) => ({ ...c, cut: true, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: (r.html || '') + REF_CSS }; } })); }
SHOTS.sort((x, y) => x.a - y.a);
SHOTS[0].a = 0;
const SCENES = [...comLegenda(SHOTS), ...FIM];
const SOM = () => SONS.slice().sort((x, y) => x[0] - y[0]);
