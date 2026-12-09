// Bloco 8: o 6º momento, "o sotaque" (parte 8 do roteiro, frases 84 a 93), de LIMITES[7] a LIMITES[8].
// Mateus 26:73-74 e João 18:26: os que estavam ali chegam perto; "o seu modo de falar o denuncia" (a memória do mar da
// Galileia, em sépia); o parente de Malco insiste (a memória da orelha e da cura); os olhos dele; Pedro se amaldiçoa
// e jura.
const BLOCO_8 = (() => {
  const T0 = LIMITES[7], T1 = LIMITES[8];
  const T = {
    os: pw(84, 'os'), chegaram: pw(84, 'chegaram'), perto: pw(84, 'perto'), pedro84: pw(84, 'pedro'),
    certamente: pw(85, 'certamente'), deles: pw(85, 'deles'),
    modo: pw(86, 'modo'), falar: pw(86, 'falar'), denuncia: pw(86, 'denuncia'),
    sotaque: pw(87, 'sotaque'), galileia: pw(87, 'galileia'), entregou: pw(87, 'entregou'),
    servo: pw(88, 'servo'), insistiu: pw(88, 'insistiu'),
    parente89: pw(89, 'parente'), orelha: pw(89, 'orelha'), decepado: pw(89, 'decepado'),
    perguntou: pw(90, 'perguntou'), vi: pw(90, 'vi'), olival: pw(90, 'olival'),
    lembra: pw(91, 'lembra'), malco: pw(91, 'malco'),
    curou: pw(92, 'curou'), parente92: pw(92, 'parente'), olhando: pw(92, 'olhando'), pedro92: pw(92, 'pedro'),
    comecou: pw(93, 'começou'), amaldicoar: pw(93, 'amaldiçoar'), jurar: pw(93, 'jurar'), nao93: pw(93, 'não'), homem93: pw(93, 'homem'),
  };
  const C = { cerca: T.os - 0.1 };
  const FX = 960, FY = 880;
  // a roda em volta de Pedro: cada um chega mais perto conforme k (0 a 1)
  const ACUS = [[-1, 330, 0.9, 9], [1, 300, 0.95, 10], [-1, 560, 0.75, 11], [1, 560, 0.78, 12]];
  function cerco(t, k, foco = -1) {
    let s = '';
    ACUS.forEach(([sd, d, sc, i], j) => {
      const x = 960 + sd * lerp(d + 380, d, k), y = lerp(1000, 1060, sc) + (j > 1 ? -60 : 0);
      const fala = j === foco;
      s += fig({ x, y, s: sc, c: POVO(i), t, flip: sd > 0, noShadow: true, walk: k > 0.02 && k < 0.98 ? t * 7 + j : null, lean: -sd * 5 * k,
        face: { look: [-sd * 0.9, 0.05], blink: piscar(t, i), lid: 0.2 + 0.2 * k, brow: [[0.4 * k, 0.15], [0.4 * k, 0.15]], curve: -0.25, mw: 20 }, armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    });
    return s;
  }
  function pedroMeio(t, o = {}) {
    const P = { x: 960, y: 1240, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: o.tilt || 0,
      face: caraPedro(t, { look: o.look || [0, 0.4], wide: o.wide || 0, brow: [[-0.65, 0.5], [-0.65, 0.5]], ...(o.face || {}) }), armL: o.armL || { to: [-100, -140] }, armR: o.armR || { to: [104, -140] } };
    return figPedro(P).tudo + calor(960, 560, 380, 0.45) + (o.suor ? _cab(P, `<path d="M 70 -40 q -8 14 0 20 q 8 -6 0 -20 Z" fill="#CFE8F8" stroke="#24405E" stroke-width="2.5"/>`) : '');
  }
  // memórias: o mar da Galileia (de dia, o barco e os pescadores) e o jardim (do bloco 4, se existir)
  function memGalileia(t) {
    const Y = 560;
    let s = ceu('dia', t, { yMax: 520 }) + montanhas(t, { y: Y, hora: 'dia', alto: 0.5 }) + marGal(t, { y: Y, hora: 'dia', seed: 87 });
    const bl = balanco(t, 0.25, 0.7);
    const B = barcoGal(t, { x: 960, y: 820 + bl.dy, s: 0.62, rot: bl.rot, vela: 'enrolada', hora: 'dia', remos: false, agua: 0.1 });
    const gente = fig({ x: -300, y: BARCO.PISO, s: 1, c: DISC(1), t, noShadow: true, face: { look: [0.7, 0.1], blink: piscar(t, 2), curve: 0.4 }, armR: { to: [150, -260], hand: 'open' } }).tudo +
      figPedro({ x: 120, y: BARCO.PISO, s: 1.05, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [-0.6, 0.1], curve: 0.5, lid: 0, brow: [[0.2, 0.3], [0.2, 0.3]], open: 0.35 * (0.5 + 0.5 * Math.sin(t * 9)) }), armL: { to: [-200, -250], hand: 'open' }, armR: { to: [150, -150] } }).tudo;
    s += B.tudo(gente) + ondaFrente(t, { y: 860, hora: 'dia', d: 0.85 });
    return olhar(s, 960, 560, 1.12);
  }
  const doBloco4 = (i, tm, alt) => (typeof BLOCO_4 !== 'undefined' && BLOCO_4.cenas[i] ? BLOCO_4.cenas[i].f(tm).svg : alt);
  const jardimAlt = (t) => { const { fundo, chao } = getsemani(t); return fundo + chao + fig({ x: 960, y: 900, s: 1, c: MALCO, t, noShadow: true, face: { look: [0, 0.2], wide: 0.5 }, armR: { to: [60, -380], hand: 'mitt' } }).tudo; };

  const scCartao = (t) => momento(t, T0, 6, 'O SOTAQUE');

  // ---------------------------------------------------------------- 84. "...os que estavam por ali chegaram perto de Pedro."
  function scCerco(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: 760, fs: 0.7 });
    const k = E.inOut(prog(t, T.chegaram - 0.5, at(85)));
    let s = chao + fogo + cerco(t, k) + pedroMeio(t, { look: [Math.sin((t - C.cerca) * 1.6) * 0.8, 0.3] });
    const [cx, cy, z] = cmv(t, C.cerca, at(85), [960, 600, 1.0], [960, 560, 1.15]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 85. "Certamente você é um deles!"
  function scCertamente(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 400, fy: 820, fs: 0.75 });
    const ap = E.out(prog(t, T.certamente - 0.2, T.certamente + 0.15));
    let s = chao + fogo;
    s += fig({ x: 1180, y: 1250, s: 1.45, c: POVO(10), t, flip: true, noShadow: true, lean: -8 * ap, bob: resp(t, 2) * 2,
      face: { look: [0.95, 0.05], blink: piscar(t, 6), lid: 0.25, brow: [[0.7 * ap, 0.05], [0.7 * ap, 0.05]], curve: -0.35, mw: 22, open: 0.38 * bocaDe(t, 85) },
      armR: { to: L2([108, -140], [270, -300], ap), hand: 'point' }, armL: { to: [-100, -150] } }).tudo + calor(1100, 560, 360, 0.45);
    s += sil(costas({ x: 330, y: 1500, s: 1.8, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.5] }).tudo, { op: 0.75, rim: 'pnRimQ', dx: 8, dy: -4 });
    const z = 1.0 + 0.08 * prog(t, at(85), at(86)) + empurra(t, T.certamente, 0.05);
    return O_(V2(fundo, s, 960, 540, z, ...tremor(t, T.certamente, 5, 0.25), 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 86. "O seu modo de falar o denuncia."
  // Outro, de lado, põe a mão atrás da orelha (ouvindo) e sorri torto.
  function scOuvido(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 1500, fy: 840, fs: 0.75 });
    const ou = E.out(prog(t, T.modo - 0.3, T.modo + 0.1));
    let s = chao + fogo;
    s += fig({ x: 760, y: 1220, s: 1.4, c: POVO(11), t, noShadow: true, tilt: -8 * ou, lean: 4 * ou, bob: resp(t, 3) * 2,
      face: { look: [0.6, 0.0], blink: piscar(t, 5), lid: 0.35 * ou, brow: [[0.5, 0.1], [-0.3, 0.4]], curve: 0.35 * ou, mw: 24, open: 0.3 * bocaDe(t, 86) },
      armL: { to: L2([-100, -150], [-150, -430], ou), hand: 'open' }, armR: { to: L2([104, -150], [172, -215], ou * (0.75 + 0.25 * Math.sin(t * 4))), hand: 'open', bend: 'dentro' } }).tudo + calor(900, 560, 360, 0.4);
    const z = lerp(1.05, 1.18, prog(t, at(86), at(87)));
    return O_(V2(fundo, s, 900, 540, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 87. "O sotaque da Galileia entregou Pedro."
  // Em "sotaque", a memória (sépia) de Pedro no barco, na Galileia, falando alto; volta para o rosto dele, pego.
  function scSotaque(t) {
    const m0 = T.sotaque - 0.05, m1 = T.entregou - 0.1;
    return comMem(t, m0, m1, () => {
      const { fundo, chao, fogo } = patioDentro(t, { fx: 400, fy: 820, fs: 0.75 });
      const pego = E.out(prog(t, m1, m1 + 0.4));
      const s = chao + fogo + pedroMeio(t, { look: [0.4, 0.2], wide: 0.4 * pego, tilt: 4 * pego, suor: pego > 0.5 });
      return O_(V2(fundo, s, 960, 560, 1.4 + 0.08 * pego, 0, 0, 0.35), { vig: 1.6 });
    }, memGalileia);
  }
  // ---------------------------------------------------------------- 88. "E aí um servo do sumo sacerdote insistiu."
  // O parente de Malco sai do meio da roda e entra na luz do fogo.
  function parente(t, o = {}) {
    const ap = o.aponta || 0;
    return fig({ x: o.x ?? 1300, y: o.y ?? 1160, s: o.s ?? 1.2, c: PARENTE, t, flip: true, noShadow: true, lean: -8 * ap, walk: o.walk, bob: resp(t, 2) * 2,
      face: { look: [0.95, 0.08], blink: o.olhos ? 0 : piscar(t, 8), lid: 0.2 + 0.25 * ap, brow: [[0.7 * ap, 0.05], [0.7 * ap, 0.05]], curve: -0.3, mw: 20, open: o.boca || 0 },
      armR: { to: L2([108, -140], [270, -260], ap), hand: 'point' }, armL: { to: [-100, -140] } }).tudo;
  }
  function scInsiste(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: 760, fs: 0.7 });
    const vem = E.inOut(prog(t, at(88), T.insistiu + 0.1));
    let s = chao + fogo + cerco(t, 1);
    s += parente(t, { x: lerp(1800, 1480, vem), y: lerp(1000, 1140, vem), s: lerp(0.9, 1.15, vem), walk: vem > 0.02 && vem < 0.98 ? t * 7 : null, aponta: E.out(prog(t, T.insistiu, T.insistiu + 0.3)) }) + calor(1300, 600, 300, 0.4 * vem);
    s += pedroMeio(t, { look: L2([0, 0.4], [0.9, 0.05], vem) });
    const [cx, cy, z] = cmv(t, at(88), at(89), [1000, 580, 1.08], [1140, 560, 1.22]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 89. "...parente do homem cuja orelha Pedro tinha decepado."
  // Close no parente; em "orelha", a memória do golpe no jardim (bloco 4) por um instante.
  function scParente(t) {
    const m0 = T.orelha - 0.08, m1 = Math.min(at(90) - 0.05, T.decepado + 0.65);
    return comMem(t, m0, m1, () => {
      const { fundo, chao, fogo } = patioDentro(t, { fx: 500, fy: 820, fs: 0.75 });
      const s = chao + fogo + parente(t, { x: 1120, y: 1240, s: 1.45, aponta: 0 }) + calor(1060, 560, 360, 0.45);
      const z = lerp(1.0, 1.12, prog(t, at(89), at(90)));
      return O_(V2(fundo, s, 1080, 540, z, 0, 0, 0.35), { vig: 1.5 });
    }, (tt) => doBloco4(10, lerp(seg(46) + 0.05, seg(46) + 1.2, prog(tt, m0, m1)), jardimAlt(tt)));
  }
  // ---------------------------------------------------------------- 90. "Eu não o vi com ele no olival?"
  function scOlival(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: 760, fs: 0.7 });
    const ap = E.out(prog(t, T.vi - 0.3, T.vi + 0.1));
    let s = chao + fogo + cerco(t, 1) + parente(t, { x: 1480, y: 1140, s: 1.15, aponta: ap, boca: 0.35 * bocaDe(t, 90) }) + calor(1300, 600, 300, 0.4);
    s += pedroMeio(t, { look: [0.9, 0.05], wide: 0.3 * ap, tilt: 3 * ap });
    const [cx, cy, z] = cmv(t, at(90), at(91), [1120, 560, 1.18], [1060, 560, 1.3]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.olival, 0.04), 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 91. "Lembra do Malco?" (a memória da cura, bloco 4)
  function scLembra(t) {
    const tm = lerp(pw(50, 'tocou') - 0.2, pw(50, 'curou') + 0.4, prog(t, at(91), at(92)));
    return memoria(olhar(doBloco4(14, tm, jardimAlt(t)), 1000, 560, 1.06 + 0.05 * prog(t, at(91), at(92))), t, at(91));
  }
  // ---------------------------------------------------------------- 92. "...tinha um parente ali, olhando pra Pedro."
  // Os olhos do parente, de muito perto; em "olhando", a câmera volta para Pedro, suando.
  function scOlhos(t) {
    const tv = T.olhando - 0.15;
    const { fundo, chao, fogo } = patioDentro(t, { fx: 500, fy: 820, fs: 0.75 });
    if (t < tv) {
      const s = chao + fogo + parente(t, { x: 1080, y: 1300, s: 1.45, olhos: true }) + calor(1020, 560, 360, 0.5);
      const z = lerp(2.2, 2.6, prog(t, at(92), tv));
      return O_(V2(fundo, s, 1040, 1300 - 398 * 1.45 - 10, z, 0, 0, 0.35), { vig: 1.7 });
    }
    const s = chao + fogo + pedroMeio(t, { look: [0.85, 0.0], wide: 0.35, tilt: 3, suor: true });
    const z = lerp(1.65, 1.8, prog(t, tv, at(93)));
    return O_(V2(fundo, s, 960, 1240 - 398 * 1.3 + 20, z, 0, 0, 0.35), { vig: 1.7 });
  }
  // ---------------------------------------------------------------- 93. "E Pedro começou a se amaldiçoar e a jurar: Não conheço esse homem!"
  function scAmaldicoa(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: 760, fs: 0.7, forca: 1 + 0.5 * pulso(t, T.nao93, 0.8) });
    const br = E.out(prog(t, T.amaldicoar - 0.2, T.amaldicoar + 0.1)), grita = E.out(prog(t, T.nao93 - 0.15, T.nao93 + 0.1));
    const sac = Math.sin(t * 11) * br * (1 - grita) * 0.5;
    let s = chao + fogo + cerco(t, 1 - 0.25 * grita);
    s += pedroMeio(t, { look: [0.1 * sac, 0.15], tilt: -4 * grita + 4 * sac, wide: 0.3 * grita,
      face: { brow: grita > 0.3 ? [[0.75, 0.05], [0.75, 0.05]] : [[0.4, 0.15], [0.4, 0.15]], curve: -0.55, mw: 22, mouth: grita > 0.3 ? 'o' : null, open: 0.45 * bocaDe(t, 93) + 0.2 * grita },
      armL: { to: L2([-100, -140], [-180, -300 + 60 * sac], br), hand: 'fist' }, armR: { to: L2([104, -140], [180, -300 - 60 * sac], br), hand: 'fist' } });
    const [cx, cy, z] = cmv(t, at(93), T.nao93, [960, 580, 1.05], [960, 560, 1.25]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.nao93, 0.06), ...tremor(t, T.nao93, 10, 0.4), 0.35), { vig: 1.55 + 0.2 * grita });
  }

  const cenas = [
    { a: T0, b: C.cerca, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.cerca, b: at(85), f: scCerco, ref: [[seg(84), 'Mateus 26:73']], cut: true },
    { a: at(85), b: at(86), f: scCertamente, ref: null, cut: true },
    { a: at(86), b: at(87), f: scOuvido, ref: null, cut: true },
    { a: at(87), b: at(88), f: scSotaque, ref: null, cut: true },
    { a: at(88), b: at(89), f: scInsiste, ref: [[seg(88), 'João 18:26']], cut: true },
    { a: at(89), b: at(90), f: scParente, ref: null, cut: true },
    { a: at(90), b: at(91), f: scOlival, ref: null, cut: true },
    { a: at(91), b: at(92), f: scLembra, ref: [[seg(91), 'Lucas 22:51']], cut: true },
    { a: at(92), b: at(93), f: scOlhos, ref: null, cut: true },
    { a: at(93), b: T1, f: scAmaldicoa, ref: [[seg(93), 'Mateus 26:74']], cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5],
    [C.cerca - 0.1, 'whoosh2', 0.3], [C.cerca, 'fogo', 0.3, T1 - C.cerca], [T.chegaram - 0.4, 'passos_terra', 0.35], [T.chegaram, 'multidao', 0.15, at(85) - T.chegaram + 1],
    [at(85) - 0.1, 'whoosh2', 0.3], [T.certamente, 'baque', 0.38],
    [at(86) - 0.1, 'whoosh2', 0.28], [T.modo - 0.2, 'pano', 0.25],
    [T.sotaque - 0.15, 'whoosh2', 0.45], [T.sotaque, 'projetor', 0.3, T.entregou - T.sotaque], [T.sotaque, 'ondas', 0.3], [T.entregou - 0.1, 'whoosh2', 0.45], [T.entregou, 'coracao', 0.35],
    [at(88) - 0.1, 'whoosh2', 0.28], [at(88) + 0.2, 'passos_terra', 0.3], [T.insistiu, 'pano', 0.3],
    [at(89) - 0.1, 'whoosh2', 0.25], [T.orelha - 0.2, 'whoosh2', 0.45], [T.orelha, 'corte', 0.45], [T.decepado + 0.55, 'whoosh2', 0.4],
    [at(90) - 0.1, 'whoosh2', 0.28], [T.vi, 'baque', 0.3],
    [at(91) - 0.05, 'whoosh2', 0.4], [at(91), 'projetor', 0.35, at(92) - at(91)], [at(91) + 0.2, 'ceu_abre', 0.25],
    [at(92) - 0.05, 'whoosh2', 0.3], [at(92), 'coracao', 0.35], [T.olhando - 0.15, 'whoosh2', 0.4], [T.olhando, 'coracao', 0.4],
    [at(93) - 0.1, 'whoosh2', 0.3], [T.amaldicoar, 'pano', 0.35], [T.nao93, 'baque', 0.6], [T.nao93, 'tambor', 0.45],
  ];
  return { cenas, som };
})();
