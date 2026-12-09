// Bloco 3: o 2º momento, "a promessa" (parte 3 do roteiro, frases 24 a 36), de LIMITES[2] a LIMITES[3].
// O jantar da Páscoa (João 13:36-38): "Senhor, para onde vais?", "Darei a minha vida por ti!", "Antes que o galo cante,
// você me negará três vezes!" (o galo dormindo no telhado, mudo); Lucas 22:31-32 ("peneirá-los como trigo": a peneira;
// "eu orei por você": a mão no ombro); o caminho para o monte das Oliveiras e "nunca te negarei" (Mateus 26:33-35);
// as pistas: o número 3 e DAR A VIDA. A sala do jantar é uma só (ceia), com a câmera indo de um rosto ao outro.
const BLOCO_3 = (() => {
  const T0 = LIMITES[2], T1 = LIMITES[3];
  const T = {
    durante: pw(24, 'durante'), perguntou: pw(24, 'perguntou'), vais: pw(24, 'vais'),
    para25: pw(25, 'para'), seguir25: pw(25, 'seguir'), seguirao: pw(25, 'seguirão'),
    aceitou: pw(26, 'aceitou'), senhor26: pw(26, 'senhor'), darei: pw(27, 'darei'), vida27: pw(27, 'vida'),
    devolveu: pw(28, 'devolveu'), voce28: pw(28, 'você'), vida28: pw(28, 'vida'),
    galo: pw(29, 'galo'), negara: pw(29, 'negará'), tres: pw(29, 'três'),
    lucas: pw(30, 'lucas'), simao: pw(30, 'simão'), simao2: pwn(30, 'simão', 2), satanas: pw(30, 'satanás'), peneira: pw(30, 'peneirá-los'), trigo: pw(30, 'trigo'),
    orei: pw(31, 'orei'), voce31: pw(31, 'você'),
    caminho: pw(32, 'caminho'), avisou: pw(32, 'avisou'), todos32: pw(32, 'todos'), aband: pw(32, 'abandoná-lo'),
    insistiu: pw(33, 'insistiu'), mesmo: pw(33, 'mesmo'), morra: pw(33, 'morra'), nunca: pw(33, 'nunca'), negarei: pw(33, 'negarei'),
    todos34: pw(34, 'todos'), disseram: pw(34, 'disseram'),
    tres35: pw(35, 'três'), dar: pw(36, 'dar'), vida36: pw(36, 'vida'),
  };
  const C = { ceia: T.durante - 0.1, tres: T.negara - 0.12, simao: T.simao - 0.12, peneira: T.satanas - 0.12 };
  const rostoP = (t, o = {}) => ({ look: [-0.75, 0.05], blink: piscar(t, 2.2), brow: [[-0.2, 0.25], [-0.2, 0.25]], curve: 0.05, mw: 20, ...o });
  const rostoJ = (t, o = {}) => ({ look: [0.75, 0.1], blink: piscar(t, 3.1), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: 0, mw: 20, ...o });

  // ---------------------------------------------------------------- a sala do jantar, com todos à mesa
  // o.j: opções do Jesus (face, armR, armL, lean, tilt); o.p: as do Pedro; o.preo: 0 a 1 (os outros preocupados)
  const MESA = [360, 1560, 780];
  function ceia(t, o = {}) {
    const { fundo, mesa } = salaCeia(t, { mesa: MESA });
    let s = fundo;
    const preo = o.preo || 0, lado = (i, x) => ({ look: [x < 960 ? 0.7 : -0.7, 0.1 + 0.2 * preo], blink: piscar(t, i + 1), brow: [[-0.5 * preo, 0.3 + 0.3 * preo], [-0.5 * preo, 0.3 + 0.3 * preo]], curve: -0.3 * preo, wide: 0.2 * preo });
    // os de trás (menores) e os da frente
    [[300, 7], [520, 3], [1600, 6], [1780, 9]].forEach(([x, i]) => { s += sentado({ x, y: 750, s: 0.7, c: DISC(i), t, flip: x > 960, bob: resp(t, i) * 1.5, face: lado(i, x), armL: { to: [-60, -170] }, armR: { to: [60, -170] } }).tudo; });
    [[640, 0], [790, 2], [1440, 4]].forEach(([x, i]) => { s += sentado({ x, y: 770, s: 0.78, c: DISC(i), t, flip: x > 960, bob: resp(t, i) * 1.5, face: lado(i, x), armL: { to: [-60, -170] }, armR: { to: [60, -170] } }).tudo; });
    const J = o.j || {};
    s += sentado({ x: 960, y: 780, s: 0.86, c: JESUS, t, bob: resp(t, 1) * 1.5, ...J, face: rostoJ(t, J.face || {}), armL: J.armL || { to: [-70, -170] }, armR: J.armR || { to: [70, -170] } }).tudo;
    const P = o.p || {};
    s += sentado({ x: 1190, y: 780, s: 0.86, c: PEDRO, pedro: true, flip: true, t, bob: resp(t) * 1.5, ...P, face: rostoP(t, P.face || {}), armL: P.armL || { to: [-70, -170] }, armR: P.armR || { to: [70, -170] } }).tudo;
    return s + mesa + ciscos(t, 200, 200, 1600, 600, 14, 24, '#FFD9A0');
  }
  const scCartao = (t) => momento(t, T0, 2, 'A PROMESSA');

  // ---------------------------------------------------------------- 24. "Na noite da Páscoa, durante o jantar, Pedro perguntou: Senhor, para onde vais?"
  function scJantar(t) {
    const pg = E.out(prog(t, T.perguntou - 0.3, T.perguntou + 0.1));
    const s = ceia(t, { p: { lean: 6 * pg, face: { open: 0.35 * bocaDe(t, 24) * pg, brow: [[-0.4 * pg, 0.4], [-0.4 * pg, 0.4]] }, armR: { to: L2([70, -170], [140, -236], pg), hand: 'open' } }, j: { face: { look: [lerp(0, 0.75, pg), 0.1] } } });
    const [cx, cy, z] = cmv(t, C.ceia, at(25), [960, 520, 1.0], [1070, 560, 1.4]);
    return O_(olhar(s, cx, cy, z), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 25. "Para onde vou, vocês não podem me seguir agora, mas me seguirão mais tarde."
  function scResponde(t) {
    const fala = bocaDe(t, 25), mao = E.out(prog(t, T.seguirao - 0.3, T.seguirao + 0.1));
    const s = ceia(t, { j: { face: { open: 0.3 * fala, curve: 0.1 }, armR: { to: L2([70, -170], [128, -214], mao), hand: 'open' } }, p: { face: { look: [-0.8, 0.1] } } });
    const [cx, cy, z] = cmv(t, at(25), at(26), [1060, 540, 1.75], [1000, 545, 1.9]);
    return O_(olhar(s, cx, cy, z), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 26-27. "Senhor, por que não posso seguir-te agora? Darei a minha vida por ti!"
  function scInsiste(t) {
    const ab = E.out(prog(t, T.senhor26 - 0.3, T.senhor26));
    const s = ceia(t, { p: { lean: 4, face: { open: 0.4 * bocaDe(t, 26), brow: [[-0.5, 0.45], [-0.5, 0.45]], curve: -0.2 }, armR: { to: L2([70, -170], [145, -235], ab), hand: 'open' }, armL: { to: L2([-70, -170], [-150, -230], ab), hand: 'open' } } });
    const [cx, cy, z] = cmv(t, at(26), at(27), [1180, 520, 2.0], [1190, 510, 2.15]);
    return O_(olhar(s, cx, cy, z), { vig: 1.45 });
  }
  function scDarei(t) {
    const pe = E.out(prog(t, T.darei - 0.25, T.darei + 0.1)), bate = pulso(t, T.vida27, 0.35);
    // ele se ergue um pouco (sai do assento) e bate a mão fechada no peito em "vida"
    const s = ceia(t, { p: { k: lerp(1, 0.55, pe), lean: 5, bob: -10 * bate, face: { open: 0.45 * bocaDe(t, 27), brow: [[0.6, 0.15], [0.6, 0.15]], curve: -0.2, wide: 0.2 }, armR: { to: kf2(t, [[at(27), [70, -170]], [T.darei, [120, -220]], [T.vida27 - 0.1, [40, -250], EZ.snap]]), hand: 'fist', front: true }, armL: { to: [-130, -190], hand: 'open' } } });
    const [cx, cy, z] = cmv(t, at(27), at(28), [1190, 500, 2.05], [1190, 480, 2.3]);
    return O_(olhar(s, cx, cy, z + empurra(t, T.vida27, 0.08), ...tremor(t, T.vida27, 5, 0.25)), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 28. "Você dará a vida por mim?"
  function scDevolve(t) {
    const s = ceia(t, { j: { tilt: 4, face: { open: 0.3 * bocaDe(t, 28), look: [0.85, 0.15], brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.15 } }, p: { face: { look: [-0.85, 0.05], wide: 0.2 } } });
    const [cx, cy, z] = cmv(t, at(28), at(29), [930, 520, 2.0], [950, 520, 2.2]);
    return O_(olhar(s, cx, cy, z), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 29. "Antes que o galo cante...": o galo dormindo no telhado, à noite (não canta)
  function scGaloDorme(t) {
    let f = ceu('noite', t, { lua: false, estrelas: 0.9, yMax: 700, seed: 29 }) + luaCheia(1500, 220, 50);
    let s = `<path d="M -700 760 L 600 760 L 600 600 L 1400 600 L 1400 700 L 2620 700 L 2620 1600 L -700 1600 Z" fill="#2A2632" ${stk(6, '#100E14')}/>`;
    s += `<rect x="600" y="586" width="800" height="22" fill="#3A3442" ${stk(5)}/>` + `<rect x="760" y="640" width="70" height="90" rx="30" fill="#E8B060" opacity="0.8"/><rect x="1110" y="640" width="70" height="90" rx="30" fill="#E8B060" opacity="0.8"/>` + brilho(980, 690, 400, 0.4, 'pnLuzQ');
    // o galo: a cabeça encolhida (dormindo), respirando devagar
    s += `<g transform="translate(0 ${f1(Math.sin(t * 1.4) * 2)})">${galo(1180, 590, 1.1, t, { flip: true })}</g>`;
    const [cx, cy, z] = cmv(t, at(29), C.tres, [1100, 520, 1.5], [1170, 500, 1.85]);
    return O_(V2(f, s, cx, cy, z, 0, 0, 0.3), { vig: 1.6 });
  }
  // "você me negará três vezes!": Pedro de perto, chocado; três pulsos de câmera em "três vezes"
  function scTres(t) {
    const ch = E.out(prog(t, T.negara - 0.05, T.negara + 0.25));
    const s = ceia(t, { p: { lean: -3 * ch, face: { look: [-0.8, 0], wide: 0.6 * ch, brow: [[-0.7 * ch, 0.6], [-0.7 * ch, 0.6]], curve: -0.4 * ch, open: 0.2 * ch, mouth: ch > 0.5 ? 'o' : null } } });
    const z = 2.2 + 0.06 * ch + [0, 0.18, 0.36].reduce((a, d) => a + empurra(t, T.tres + d, 0.035, 0.4), 0);
    return O_(olhar(s, 1190, 540, z), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 30-31. Lucas 22:31-32
  function scLucas(t) {
    const s = ceia(t, { j: { face: { look: [0.8, 0.05] } } });
    const [cx, cy, z] = cmv(t, at(30), C.simao, [960, 560, 1.0], [1050, 540, 1.3]);
    return O_(olhar(s, cx, cy, z) + tinta('#3A2A4A', 0.1), { vig: 1.4 });
  }
  function scSimao(t) {
    const mao = E.out(prog(t, T.simao - 0.25, T.simao + 0.1));
    const s = ceia(t, { j: { lean: 4 * mao, face: { open: 0.3 * bocaDe(t, 30), look: [0.85, 0.05], brow: [[-0.4, 0.45], [-0.4, 0.45]], curve: -0.05 }, armR: { to: L2([70, -170], [135, -220], mao), hand: 'open' } }, p: { face: { look: [-0.8, 0.05], wide: 0.15 } } });
    const [cx, cy, z] = cmv(t, C.simao, C.peneira, [960, 520, 2.0], [990, 520, 2.2]);
    return O_(olhar(s, cx, cy, z + empurra(t, T.simao2, 0.03)), { vig: 1.5 });
  }
  // a peneira com o trigo (a imagem da frase): a peneira sacode, os grãos pulam e a palha voa
  function scPeneira(t) {
    const t0 = C.peneira, T_ = t - t0, mex = Math.sin(T_ * 16) * 26 * clamp(prog(t, T.peneira - 0.2, T.peneira + 0.1)), inc = Math.sin(T_ * 16 + 1) * 4 * clamp(prog(t, T.peneira - 0.2, T.peneira));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#2A1E18"/>` + brilho(960, 460, 900, 0.35) + ciscos(t, -200, -200, 2300, 1400, 20, 7, '#F6D9A0');
    let g = `<ellipse cx="0" cy="40" rx="430" ry="90" fill="#000" opacity="0.25"/>`;
    g += `<path d="M -400 -10 L -360 70 Q 0 120 360 70 L 400 -10 Z" fill="#B88A5A" ${stk(7)}/><ellipse cx="0" cy="-10" rx="400" ry="70" fill="#C9A06A" ${stk(7)}/>`;
    g += `<ellipse cx="0" cy="-6" rx="350" ry="56" fill="#5A4430"/>`;
    for (let i = -6; i <= 6; i++) g += `<line x1="${i * 52}" y1="-58" x2="${i * 52}" y2="48" stroke="#3A2A1E" stroke-width="3" opacity="0.6"/>`;
    const r = rng(30);
    for (let i = 0; i < 60; i++) { const x = (r() - 0.5) * 620, y0 = (r() - 0.5) * 70 - 14, salto = Math.abs(Math.sin(T_ * 16 + r() * 6)) * 30 * clamp(prog(t, T.peneira - 0.2, T.peneira + 0.1)); g += `<ellipse cx="${f1(x)}" cy="${f1(y0 - salto)}" rx="9" ry="5.5" fill="#E8B850" stroke="#8A5A1A" stroke-width="2" transform="rotate(${f1(r() * 180)} ${f1(x)} ${f1(y0 - salto)})"/>`; }
    // a palha voando para fora, e grãos caindo por baixo
    for (let i = 0; i < 16; i++) { const q = (((T_ * 0.6 + r()) % 1) + 1) % 1, a = -PI * (0.1 + 0.8 * r()), d = 200 + 500 * q; g += `<path d="M 0 0 q 10 -6 22 0" transform="translate(${f1(Math.cos(a) * d)} ${f1(-30 + Math.sin(a) * d * 0.5 - 200 * q)}) rotate(${f1(q * 360 + i * 40)})" stroke="#E8D8A0" stroke-width="4" fill="none" stroke-linecap="round" opacity="${r3((1 - q) * clamp(prog(t, T.peneira, T.peneira + 0.3)))}"/>`; }
    for (let i = 0; i < 10; i++) { const q = (((T_ * 1.3 + r()) % 1) + 1) % 1, x = (r() - 0.5) * 500; g += `<ellipse cx="${f1(x)}" cy="${f1(80 + q * 500)}" rx="7" ry="4.5" fill="#E8B850" opacity="${r3((1 - q) * clamp(prog(t, T.peneira, T.peneira + 0.3)))}"/>`; }
    s += G(960 + mex, 470, 1, g, inc);
    const [cx, cy, z] = cmv(t, t0, at(31), [960, 480, 1.25], [960, 470, 1.05]);
    return O_(olhar(s, cx, cy, z, ...tremor(t, T.trigo, 4, 0.3)), { vig: 1.4 });
  }
  function scOrei(t) {
    const mao = E.inOut(prog(t, at(31), T.orei));
    const s = ceia(t, { j: { lean: 6 * mao, face: { open: 0.3 * bocaDe(t, 31), look: [0.85, 0.1], curve: 0.2, brow: [[-0.3, 0.35], [-0.3, 0.35]] }, armR: { to: L2([70, -170], [262, -268], mao), hand: 'mitt', front: true } }, p: { face: { look: [-0.85, 0.05], curve: 0.05, brow: [[-0.5, 0.45], [-0.5, 0.45]] } } });
    const [cx, cy, z] = cmv(t, at(31), at(32), [1070, 520, 2.0], [1070, 510, 2.15]);
    return O_(olhar(s, cx, cy, z) + `<g style="mix-blend-mode:screen">${brilho(1060, 470, 600, 0.25 * mao, 'pnLuzQ')}</g>`, { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 32-34. o caminho do monte das Oliveiras, à noite
  function caminho(t) {
    const Y = 610;
    const fundo = ceu('noite', t, { lua: false, estrelas: 0.9, yMax: 520 }) + luaCheia(1500, 150, 54) + montanhas(t, { y: Y, hora: 'noite', alto: 0.55 });
    let s = `<path d="M -700 ${Y} L 2620 ${Y} L 2620 1600 L -700 1600 Z" fill="#1E1E2C"/><path d="M -700 1000 C 200 900 900 760 1300 ${Y + 10} L 1500 ${Y + 10} C 1200 800 600 1100 300 1600 L -700 1600 Z" fill="#3A3A4C" ${stk(5, '#121018')}/>`;
    s += olive(1780, 760, 2.0, ..._OLV) + olive(1560, 650, 1.1, ..._OLV) + olive(-60, 800, 2.3, ..._OLV);
    return { fundo, s };
  }
  function scCaminho(t) {
    const { fundo, s: s0 } = caminho(t), t0 = at(32);
    let s = s0;
    const anda = (t - t0) * 6.5, dx = (t - t0) * 40, preo = E.out(prog(t, T.todos32, T.aband + 0.3));
    [[520, 850, 0.66, 3], [700, 880, 0.7, 5], [380, 820, 0.62, 7], [860, 900, 0.72, 2], [240, 800, 0.58, 4]].forEach(([x, y, k, i], j) => {
      s += fig({ x: x + dx, y, s: k, c: DISC(i), t, noShadow: true, walk: anda + j, face: { look: [0.8, 0.1], blink: piscar(t, i), brow: [[-0.4 * preo, 0.3 + 0.3 * preo], [-0.4 * preo, 0.3 + 0.3 * preo]], curve: -0.3 * preo } }).tudo;
    });
    const vira = E.inOut(prog(t, T.avisou - 0.3, T.avisou + 0.2));
    s += fig({ x: 1180 + dx, y: 900, s: 0.78, c: JESUS, t, noShadow: true, flip: vira > 0.5, walk: vira < 0.05 ? anda : null, face: rostoJ(t, { look: [vira > 0.5 ? 0.8 : 0.6, 0.1], open: 0.3 * bocaDe(t, 32), curve: -0.1 }), armR: { to: L2([104, -140], [180, -220], vira), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += figPedro({ x: 1000 + dx, y: 960, s: 0.84, c: PEDRO, t, noShadow: true, walk: anda + 2, face: rostoP(t, { look: [0.8, 0.05], brow: [[-0.4 * preo, 0.4], [-0.4 * preo, 0.4]] }) }).tudo;
    s += ciscos(t, -200, -100, 2300, 1200, 18, 4, '#DDE4FF');
    const [cx, cy, z] = cmv(t, t0, at(33), [900, 580, 1.0], [1150, 560, 1.2]);
    return O_(V2(fundo, s, cx + dx * 0.6, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  function scJura(t) {
    const { fundo, s: s0 } = caminho(t);
    let s = s0;
    s += fig({ x: 1420, y: 1000, s: 1.0, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.8, 0.1], curve: -0.15, brow: [[-0.4, 0.45], [-0.4, 0.45]] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    // gestos com entrada e saída suaves (antes saltavam em 0,15 s); a mão vai ao peito por baixo, sem passar rente ao ombro
    const peito = E.inOut(prog(t, T.nunca - 0.45, T.nunca + 0.05)), abre = E.inOut(prog(t, T.mesmo - 0.5, T.mesmo)) * (1 - peito);
    const aberta = L2([104, -140], [236, -258], abre), noPeito = peito < 0.5 ? L2(aberta, [130, -195], peito * 2) : L2([130, -195], [36, -240], peito * 2 - 1);
    const P = { x: 700, y: 1100, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 3 - 8 * pulso(t, T.negarei, 0.35), lean: 2 - 3 * pulso(t, T.negarei, 0.4),
      face: rostoP(t, { look: [0.8, 0], brow: [[0.55, 0.15], [0.55, 0.15]], curve: -0.15, open: 0.4 * bocaDe(t, 33), wide: 0.2 }),
      armR: { to: peito > 0 ? noPeito : aberta, hand: peito > 0.5 ? 'fist' : 'open', front: peito > 0.5 }, armL: { to: L2([-100, -140], [-236, -258], abre), hand: "open" } };
    s += sil(figPedro(P).tudo, { op: 0.25, rim: 'pnRimF', dx: 5, dy: -4 });
    s += ciscos(t, -200, -100, 2300, 1200, 18, 4, '#DDE4FF');
    const [cx, cy, z] = cmv(t, at(33), at(34), [980, 560, 1.05], [860, 520, 1.25]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.nunca, 0.04), ...tremor(t, T.negarei, 4, 0.3), 0.35), { vig: 1.5 });
  }
  function scTodos(t) {
    const { fundo, s: s0 } = caminho(t);
    let s = s0;
    [[300, 920, 0.86, 3], [560, 960, 0.9, 5], [1380, 960, 0.9, 2], [1640, 930, 0.86, 7], [1880, 900, 0.8, 4], [80, 900, 0.8, 6]].forEach(([x, y, k, i], j) => {
      const sobe = E.out(prog(t, T.disseram - 0.2 + j * 0.08, T.disseram + 0.2 + j * 0.08));
      s += fig({ x, y, s: k, c: DISC(i), t, noShadow: true, flip: x > 960, bob: resp(t, i) * 2 - 6 * pulso(t, T.disseram + j * 0.08, 0.4), tilt: 4 * Math.sin((t - T.disseram) * 7 + j) * sobe,
        face: { look: [x > 960 ? -0.6 : 0.6, 0], blink: piscar(t, i), brow: [[0.3, 0.2], [0.3, 0.2]], open: 0.3 * pulso(t, T.disseram + j * 0.08, 0.6) }, armR: { to: L2([104, -140], [60, -250], sobe), hand: 'fist', front: true } }).tudo;
    });
    s += fig({ x: 960, y: 880, s: 0.8, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [0, 0.2], curve: -0.15 }) }).tudo;
    const [cx, cy, z] = cmv(t, at(34), T.tres35, [960, 580, 1.15], [960, 560, 1.0]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 35-36. as pistas: o número 3 e DAR A VIDA
  const scTres35 = (t) => pista(t, T.tres35 - 0.3, [['3', T.tres35]], { tam: 380, seed: 53 });
  const scVida = (t) => pista(t, T.dar - 0.3, [['DAR A VIDA', T.dar]], { tam: 170, seed: 54 });

  const cenas = [
    { a: T0, b: C.ceia, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.ceia, b: at(25), f: scJantar, ref: [[seg(24), 'João 13:36']], cut: true },
    { a: at(25), b: at(26), f: scResponde, ref: null, cut: true },
    { a: at(26), b: at(27), f: scInsiste, ref: [[seg(26), 'João 13:37']], cut: true },
    { a: at(27), b: at(28), f: scDarei, ref: null, cut: true },
    { a: at(28), b: at(29), f: scDevolve, ref: [[seg(28), 'João 13:38']], cut: true },
    { a: at(29), b: C.tres, f: scGaloDorme, ref: null, cut: true },
    { a: C.tres, b: at(30), f: scTres, ref: null, cut: true },
    { a: at(30), b: C.simao, f: scLucas, ref: [[seg(30), 'Lucas 22:31-32']], cut: true },
    { a: C.simao, b: C.peneira, f: scSimao, ref: null, cut: true },
    { a: C.peneira, b: at(31), f: scPeneira, ref: null, cut: true },
    { a: at(31), b: at(32), f: scOrei, ref: null, cut: true },
    { a: at(32), b: at(33), f: scCaminho, ref: [[seg(32), 'Mateus 26:31']], cut: true },
    { a: at(33), b: at(34), f: scJura, ref: [[seg(33), 'Mateus 26:35']], cut: true },
    { a: at(34), b: T.tres35 - 0.3, f: scTodos, ref: null, cut: true },
    { a: T.tres35 - 0.3, b: T.dar - 0.3, f: scTres35, ref: null, cut: true, dark: true },
    { a: T.dar - 0.3, b: T1, f: scVida, ref: null, cut: true, dark: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.62], [T0 + 0.3, 'tambor', 0.5],
    [C.ceia - 0.1, 'whoosh2', 0.3], [C.ceia, 'fogo', 0.12, at(30) - C.ceia], [T.perguntou - 0.3, 'pano', 0.25],
    [at(25) - 0.05, 'whoosh2', 0.2],
    [at(26) - 0.05, 'whoosh2', 0.22], [T.senhor26 - 0.3, 'pano', 0.28],
    [T.darei - 0.25, 'pano', 0.35], [T.vida27 - 0.05, 'baque', 0.45],
    [at(28) - 0.05, 'whoosh2', 0.22],
    [at(29) - 0.1, 'whoosh2', 0.3], [at(29), 'vento_a', 0.2, C.tres - at(29) + 0.2],
    [C.tres - 0.05, 'whoosh2', 0.3], [T.negara, 'coracao', 0.45], [T.tres, 'baque', 0.3], [T.tres + 0.18, 'baque', 0.25], [T.tres + 0.36, 'baque', 0.3],
    [at(30) - 0.1, 'whoosh2', 0.25], [C.peneira - 0.1, 'whoosh2', 0.35], [T.peneira - 0.15, 'folhas', 0.4], [T.peneira, 'pedras', 0.18],
    [at(31) - 0.1, 'whoosh2', 0.25], [T.orei - 0.2, 'pano', 0.25],
    [at(32) - 0.1, 'whoosh2', 0.3], [at(32), 'vento_a', 0.22, at(35) - at(32)], [at(32), 'passos_terra', 0.28], [at(32) + 1.6, 'passos_terra', 0.24], [at(32) + 3.2, 'passos_terra', 0.24],
    [at(33) - 0.1, 'whoosh2', 0.3], [T.nunca - 0.2, 'pano', 0.35], [T.negarei, 'baque', 0.38],
    [at(34) - 0.1, 'whoosh2', 0.28], [T.disseram, 'pano', 0.32], [T.disseram, 'multidao', 0.16, 1.6],
    [T.tres35 - 0.35, 'whoosh2', 0.3], [T.tres35, 'tambor', 0.6],
    [T.dar - 0.35, 'whoosh2', 0.3], [T.dar, 'tambor', 0.6], [T.vida36, 'sino_grave', 0.3],
  ];
  return { cenas, som };
})();
