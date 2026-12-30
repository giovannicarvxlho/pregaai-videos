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
