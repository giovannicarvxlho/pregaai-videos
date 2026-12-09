// Bloco 4: o 3º momento, "o jardim" (parte 4 do roteiro, frases 37 a 55), de LIMITES[3] a LIMITES[4].
// O Getsêmani à noite (Mateus 26:36-46): Jesus leva Pedro, Tiago e João, ora com o rosto em terra (em silhueta contra
// a lua), encontra os três dormindo, "o espírito está pronto, mas a carne é fraca", três vezes. A multidão com espadas,
// varas e tochas; Pedro fere o servo (de lado, sem sangue: a ponta para na orelha); Malco; "Guarde a espada!"; Jesus
// toca a orelha e cura (Lucas 22:51); todos fogem (Marcos 14:50); o jovem do lençol (Marcos 14:51-52), com recato: o
// lençol fica na mão do guarda e o vulto corre longe, escuro; Jesus sozinho entre as tochas.
const BLOCO_4 = (() => {
  const T0 = LIMITES[3], T1 = LIMITES[4];
  const T = {
    levou: pw(37, 'levou'), pediu: pw(37, 'pediu'), fiquem: pw(37, 'fiquem'), vigiem: pw(37, 'vigiem'),
    adiante: pw(38, 'adiante'), orou: pw(38, 'orou'), rosto: pw(38, 'rosto'), terra: pw(38, 'terra'),
    voltou: pw(39, 'voltou'), encontrou: pw(39, 'encontrou'), dormindo: pw(39, 'dormindo'),
    pergunta: pw(40, 'pergunta'), pedro40: pw(40, 'pedro'), vigiar: pw(40, 'vigiar'), hora: pw(40, 'hora'),
    orem: pw(41, 'orem'), tentacao: pw(41, 'tentação'), espirito: pw(42, 'espírito'), pronto: pw(42, 'pronto'), carne: pw(42, 'carne'), fraca: pw(42, 'fraca'),
    tres43: pw(43, 'três'), vezes43: pw(43, 'vezes'),
    chegou: pw(44, 'chegou'), multidao: pw(44, 'multidão'), espadas: pw(44, 'espadas'), varas: pw(44, 'varas'),
    sacou: pw(45, 'sacou'), feriu: pw(45, 'feriu'), servo: pw(45, 'servo'), decepou: pw(46, 'decepou'), orelha46: pw(46, 'orelha'),
    nome: pw(47, 'nome'), malco: pw(47, 'malco'), prometido: pw(48, 'prometido'),
    guarde: pw(49, 'guarde'), espada49: pw(49, 'espada'),
    tocou: pw(50, 'tocou'), orelha50: pw(50, 'orelha'), curou: pw(50, 'curou'),
    todos51: pw(51, 'todos'), abandonaram: pw(51, 'abandonaram'), fugiram51: pw(51, 'fugiram'),
    jovem: pw(52, 'jovem'), lencol52: pw(52, 'lençol'), seguia: pw(52, 'seguia'),
    tentaram: pw(53, 'tentaram'), prende: pw(53, 'prendê-lo'),
    fugiu: pw(54, 'fugiu'), deixando: pw(54, 'deixando'), lencol54: pw(54, 'lençol'),
    todos55: pw(55, 'todos'), fugiram55: pw(55, 'fugiram'),
  };
  const C = { levou: T.levou - 0.12 };
  const rostoP = (t, o = {}) => ({ look: [0.7, 0.05], blink: piscar(t, 2.2), brow: [[-0.2, 0.25], [-0.2, 0.25]], curve: 0, mw: 20, ...o });
  const rostoJ = (t, o = {}) => ({ look: [-0.7, 0.1], blink: piscar(t, 3.1), brow: [[-0.3, 0.35], [-0.3, 0.35]], curve: -0.05, mw: 20, ...o });
  const LUA = 'pnRimF';
  // a vara (porrete) na mão de um guarda: prop do braço
  const vara = (ang) => (x, y) => { const a = (ang * PI) / 180, x2 = x + Math.cos(a) * 230, y2 = y + Math.sin(a) * 230; return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#6A4A2E" stroke-width="16" stroke-linecap="round"/>`; };
  // o jovem do lençol de linho (Marcos 14:51): só o lençol branco enrolado, de longe
  const JOVEM = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#EEE8DA', sash: null, shoe: '#5A3A22' };

  const scCartao = (t) => momento(t, T0, 3, 'O JARDIM');

  // ---------------------------------------------------------------- 37. Jesus leva os três e pede: "Fiquem aqui e vigiem comigo."
  function scLevou(t) {
    const { fundo, chao } = getsemani(t);
    let s = chao;
    const para = prog(t, T.pediu - 0.6, T.pediu), anda = (t - C.levou) * 6.5, dx = 300 * E.out(clamp((t - C.levou) / (T.pediu - C.levou)));
    const vira = E.inOut(prog(t, T.pediu - 0.2, T.pediu + 0.3)), maos = E.out(prog(t, T.vigiem - 0.35, T.vigiem));
    const andando = para < 1;
    [[560, 900, 0.82, TIAGO, 1], [380, 880, 0.78, JOAO, 2]].forEach(([x, y, k, c, i]) => { s += fig({ x: x + dx, y, s: k, c, t, noShadow: true, walk: andando ? anda + i : null, face: { look: [0.8, 0.1], blink: piscar(t, i + 3) } }).tudo; });
    s += figPedro({ x: 760 + dx, y: 940, s: 0.88, c: PEDRO, t, noShadow: true, walk: andando ? anda + 2.4 : null, face: rostoP(t, { look: [0.85, 0.05] }) }).tudo;
    s += fig({ x: 1060 + dx, y: 900, s: 0.84, c: JESUS, t, noShadow: true, flip: vira > 0.5, walk: andando ? anda : null, face: rostoJ(t, { look: [vira > 0.5 ? 0.8 : 0.6, 0.1], open: 0.3 * bocaDe(t, 37) * vira }),
      armR: { to: L2([104, -140], [190, -230], maos), hand: 'open' }, armL: { to: L2([-100, -140], [-170, -220], maos), hand: 'open' } }).tudo;
    s += ciscos(t, -200, -100, 2300, 1200, 16, 37, '#DDE4FF');
    const [cx, cy, z] = cmv(t, C.levou, at(38), [900, 580, 1.0], [1180, 560, 1.22]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 38. "Foi um pouco adiante e orou com o rosto em terra."
  // Em silhueta contra a lua: Jesus ajoelhado ao lado de uma pedra se curva até o rosto tocar o chão.
  function scOra(t) {
    const { fundo, chao } = getsemani(t, { luaX: 1120, luaY: 330, arvores: [[-200, 760, 2.4], [2000, 760, 2.4], [420, 650, 1.0]] });
    let f = fundo.replace(/r="44"/, 'r="44"') + `<circle cx="1120" cy="330" r="260" fill="url(#jzGlowW)" opacity="0.35"/>`;
    let s = chao + pedra(1240, 720, 260, 120, '#2A3026', 5);
    const curva_ = kf(t, [[at(38), 8], [T.orou - 0.3, 14], [T.rosto, 40, E.inOut], [T.terra + 0.3, 62, E.inOut]]);
    const J = sentado({ x: 1040, y: 720, s: 0.72, c: JESUS, t, lean: curva_, tilt: 10 + curva_ * 0.25, bob: resp(t, 1) * 1.5, face: { blink: 1, look: [0, 0.5] },
      armR: { to: L2([110, -120], [200, -60], prog(t, T.rosto - 0.2, T.terra)), hand: 'mitt' }, armL: { to: L2([-60, -150], [150, -80], prog(t, T.rosto - 0.2, T.terra)), hand: 'mitt' } });
    s += sil(J.tudo, { op: 0.88, rim: LUA, dx: -4, dy: -5 });
    s += ciscos(t, 600, 200, 1000, 600, 14, 38, '#DDE4FF');
    const [cx, cy, z] = cmv(t, at(38), at(39), [1060, 520, 1.15], [1080, 560, 1.4]);
    return O_(V2(f, s, cx, cy, z, 0, 0, 0.25), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 39. "Quando voltou, encontrou os três dormindo."
  // os três deitados ao pé de uma oliveira (deita), de olhos fechados, respirando; Jesus chega pela direita e para
  function dormem(t, o = {}) {
    const acorda = o.acorda || 0;
    let s = '';
    const dorme = (i) => ({ blink: 1, look: [0, 0], curve: 0.1, brow: [[0, 0.1], [0, 0.1]] });
    s += deita({ c: JOAO, s: 0.62, t, face: dorme(2), tilt: 8, armL: { to: [-60, -170] }, armR: { to: [60, -150] } }, -90, 560, 800 + Math.sin(t * 1.3) * 2, 0.64 * (1 + 0.015 * Math.sin(t * 1.3)), 1.06).tudo;
    s += deita({ c: TIAGO, s: 0.62, t, face: dorme(1), tilt: -6, armL: { to: [-60, -170] }, armR: { to: [60, -150] } }, -95, 980, 815 + Math.sin(t * 1.2 + 1) * 2, 0.64 * (1 + 0.015 * Math.sin(t * 1.2 + 1)), 1.06).tudo;
    if (!o.semPedro) s += deita({ pedro: true, c: PEDRO, s: 0.66, t, face: { ...dorme(0), blink: 1 - acorda }, tilt: 10, armL: { to: [-60, -170] }, armR: { to: [60, -150] } }, -88, 1360, 830 + Math.sin(t * 1.4 + 2) * 2, 0.64 * (1 + 0.015 * Math.sin(t * 1.4 + 2)), 1.06).tudo;
    return s;
  }
  function scDormindo(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[300, 760, 2.0], [1960, 740, 2.4], [1200, 650, 1.0]] });
    let s = chao + dormem(t);
    const chega = E.out(prog(t, T.voltou - 0.4, T.encontrou + 0.2)), andando = chega > 0.01 && chega < 0.99;
    s += fig({ x: lerp(2050, 1700, chega), y: 860, s: 0.85, c: JESUS, t, flip: true, noShadow: true, walk: andando ? (t - T.voltou) * 6.5 : null, face: rostoJ(t, { look: [-0.6, 0.6], curve: -0.25 }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += `<g opacity="0.6">${ciscos(t, -200, -100, 2300, 1200, 14, 39, '#DDE4FF')}</g>`;
    const [cx, cy, z] = cmv(t, at(39), at(40), [1050, 640, 1.05], [1150, 680, 1.25]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 40. "Vocês não puderam vigiar comigo nem por uma hora?"
  // Pedro acorda e senta, tonto; Jesus de pé fala com ele
  function scAcorda(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[300, 760, 2.0], [1960, 740, 2.4]] });
    let s = chao + dormem(t, { semPedro: true });
    const k = E.inOut(prog(t, T.pergunta - 0.2, T.pedro40 + 0.4));
    s += sentado({ x: 1260, y: 900, s: 0.92, c: PEDRO, pedro: true, t, k, lean: lerp(30, 4, k), bob: resp(t) * 1.5,
      face: rostoP(t, { look: [0.75, -0.3], lid: lerp(0.9, 0.35, k), blink: t < T.pergunta ? 1 : piscar(t, 1.5), brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.2 }), armL: { to: [-90, -150] }, armR: { to: L2([90, -150], [70, -330], pulso(t, T.pedro40 + 0.2, 1.2)), hand: 'mitt' } }).tudo;
    s += fig({ x: 1640, y: 960, s: 1.0, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.75, 0.45], open: 0.3 * bocaDe(t, 40), brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.2 }), armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [180, -210], prog(t, T.vigiar - 0.3, T.vigiar)), hand: 'open' } }).tudo;
    const [cx, cy, z] = cmv(t, at(40), at(41), [1300, 600, 1.2], [1420, 560, 1.45]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 41. "Vigiem e orem para que não caiam em tentação."
  function scVigiem(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[300, 760, 2.0], [1960, 740, 2.4]] });
    let s = chao;
    s += fig({ x: 1100, y: 1180, s: 1.5, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2.5, squash: 0.01 * resp(t, 1), face: rostoJ(t, { look: [-0.6, 0.35], open: 0.3 * bocaDe(t, 41), brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.1 }),
      armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [150, -236], E.inOut(prog(t, T.orem - 0.4, T.orem))), hand: 'open', bend: 'dentro' } }).tudo;
    const [cx, cy, z] = cmv(t, at(41), at(42), [1060, 520, 1.05], [1080, 500, 1.18]);
    return O_(V2(fundo, sil(s, { op: 0.12, rim: LUA, dx: 5, dy: -4 }), cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 42. "O espírito está pronto, mas a carne é fraca."
  // Pedro sentado, de perto: em "pronto" ergue o rosto, firme; em "carne é fraca" as pálpebras pesam e a cabeça tomba
  function scCarne(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[300, 760, 2.0], [1960, 740, 2.4]] });
    const firme = E.out(prog(t, T.pronto - 0.2, T.pronto + 0.2)) * (1 - E.inOut(prog(t, T.carne - 0.1, T.carne + 0.3)));
    const pesa = E.inOut(prog(t, T.carne, T.fraca + 0.5)), cochila = pesa * (0.5 + 0.5 * Math.sin((t - T.carne) * 3));
    let s = chao + sentado({ x: 900, y: 1000, s: 1.3, c: PEDRO, pedro: true, t, bob: resp(t) * 2 + 10 * cochila, lean: 3 + 6 * cochila, tilt: lerp(-2, 12, cochila) - 4 * firme,
      face: rostoP(t, { look: [0.2, lerp(0, 0.6, pesa)], lid: lerp(0.15, 0.85, pesa) - 0.1 * firme, blink: pesa > 0.9 ? 1 : piscar(t, 1.2), brow: [[0.3 * firme, 0.2], [0.3 * firme, 0.2]], curve: -0.1 }),
      armL: { to: [-90, -150] }, armR: { to: [90, -150] } }).tudo;
    const [cx, cy, z] = cmv(t, at(42), at(43), [930, 520, 1.12], [920, 540, 1.3]);
    return O_(V2(fundo, sil(s, { op: 0.1, rim: LUA, dx: 5, dy: -4 }), cx, cy, z, 0, 0, 0.3), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 43. "Isso aconteceu três vezes.": a lua anda depressa (o tempo passando) e Jesus
  // aparece três vezes de pé junto dos três, cada vez num clarão
  function scTresVezes(t) {
    const u = prog(t, at(43), at(44));
    const { fundo, chao } = getsemani(t, { luaX: lerp(700, 1700, u), luaY: lerp(260, 120, u) - 80 * Math.sin(PI * u), arvores: [[300, 760, 2.0], [1960, 740, 2.4], [1200, 650, 1.0]] });
    let s = chao + dormem(t);
    [T.tres43 - 0.3, T.tres43 + 0.25, T.vezes43 + 0.3].forEach((tk, i) => { const op = pulso(t, tk, 0.55); if (op > 0.02) s += OP(op, fig({ x: 1700 - 120 * i, y: 860, s: 0.85, c: JESUS, t, flip: true, noShadow: true, face: rostoJ(t, { look: [-0.6, 0.6], curve: -0.25 }) }).tudo); });
    const [cx, cy, z] = cmv(t, at(43), at(44), [1000, 560, 0.98], [1080, 600, 1.08]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }

  // ---------------------------------------------------------------- 44. "Então chegou a multidão, com espadas e varas."
  // as tochas aparecem entre as árvores e vêm chegando; os guardas com espadas e varas; Jesus de pé, de frente para eles
  function multidaoTochas(t, chega, x0 = -500) {
    let s = '';
    for (let i = 0; i < 9; i++) { const x = x0 + i * 120 + 420 * chega + Math.sin(i * 2.1) * 30, y = 800 + (i % 3) * 30; s += guardaTocha(x, y, 0.62 + (i % 3) * 0.04, t + i * 0.3, i, {}); }
    return s;
  }
  function scMultidao(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [1960, 740, 2.4], [700, 650, 1.1]] });
    const chega = E.out(prog(t, at(44), at(45)));
    let s = chao + brilho(200 + 400 * chega, 620, 900, 0.7 * clamp(chega * 2), 'pnLuzQ') + multidaoTochas(t, chega);
    // os da frente, maiores: espada e vara erguidas
    [[-40, 0, espada(-60)], [180, 2, vara(-70)], [360, 1, espada(-50)]].forEach(([x, i, pr], j) => {
      const ergue = E.out(prog(t, (j === 1 ? T.varas : T.espadas) - 0.2, (j === 1 ? T.varas : T.espadas) + 0.15));
      s += fig({ x: x + 360 * chega, y: 1000, s: 0.95, c: GUARDA(i), t, noShadow: true, walk: chega < 0.98 ? (t - at(44)) * 6 + j : null, face: { look: [0.8, 0], blink: piscar(t, i), brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.3 },
        armR: { to: L2([104, -140], [150, -300], ergue), hand: 'fist', prop: pr }, armL: { to: [-100, -140] } }).tudo;
    });
    s += fig({ x: 1360, y: 960, s: 0.95, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.8, 0.05], curve: -0.1 }) }).tudo;
    s += figPedro({ x: 1640, y: 1000, s: 0.98, c: PEDRO, t, flip: true, noShadow: true, bob: resp(t) * 2, face: rostoP(t, { look: [-0.85, 0], wide: 0.4, brow: [[-0.3, 0.5], [-0.3, 0.5]] }) }).tudo;
    s += calor(1300, 600, 500, 0.35 * chega);
    const [cx, cy, z] = cmv(t, at(44), at(45), [900, 560, 1.12], [1000, 560, 1.0]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 45-46. o golpe, de lado. Sem sangue: a ponta para na orelha.
  // Pedro à esquerda (de frente, olhando para a direita) saca a espada em "sacou" e golpeia em "feriu"; Malco à direita
  // leva a mão à orelha e recua; os guardas se assustam.
  const PX = 700, PY = 1100, PS = 1.1;
  function golpe(t) {
    const tg = T.feriu + 0.05, t0 = T.sacou;
    const mao = kf2(t, [[t0 - 0.3, [70, -150]], [t0 + 0.25, [150, -300], EZ.out], [tg - 0.3, [120, -470], E.inOut], [tg - 0.06, [110, -468]], [tg + 0.06, [100, -330], EZ.snap], [tg + 0.6, [110, -300]], [tg + 1.6, [120, -260]]]);
    const ang = kf(t, [[t0, 100], [t0 + 0.25, -40], [tg - 0.3, -100], [tg - 0.06, -108], [tg + 0.06, -10, EZ.snap], [tg + 0.6, 10], [tg + 1.6, 40]]);
    const lean = kf(t, [[tg - 0.3, -3], [tg + 0.06, 6, EZ.snap], [tg + 1.2, 2]]);
    return { mao, ang, lean, tg };
  }
  function cenaGolpe(t, o = {}) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4], [1000, 650, 1.1]] });
    const m = golpe(t), tg = m.tg, dor = E.out(prog(t, tg + 0.04, tg + 0.3));
    let s = chao + brilho(1000, 600, 1100, 0.55, 'pnLuzQ') + multidaoTochas(t, 1, 600);
    const sus = -10 * pulso(t, tg + 0.05, 0.35);
    s += fig({ x: 1560, y: 1000 + sus, s: 0.95, c: GUARDA(0), t, flip: true, noShadow: true, face: { look: [-0.8, 0], wide: 0.5 * dor, brow: [[-0.4 * dor, 0.5], [-0.4 * dor, 0.5]], blink: piscar(t, 2) }, armR: { to: [150, -300], hand: 'fist', prop: espada(-60) } }).tudo;
    // Malco
    s += fig({ x: 1180 + 50 * dor, y: 1100, s: 1.05, c: MALCO, t, flip: true, noShadow: true, lean: 10 * dor, bob: resp(t, 3) * 2,
      face: { look: [lerp(0.8, 0.2, dor), 0.05], blink: dor > 0.5 ? 0.35 : piscar(t, 5), wide: lerp(0.2, 0.6, dor), brow: [[-0.6 * dor, 0.3 + 0.3 * dor], [-0.6 * dor, 0.3 + 0.3 * dor]], curve: -0.5 * dor, mouth: dor > 0.5 ? 'o' : null, open: 0.3 * dor, mw: 22 },
      armR: { to: L2([112, -150], [96, -418], E.out(dor)), hand: dor > 0.5 ? 'open' : 'mitt' }, armL: { to: L2([-100, -150], [-160, -240], dor), hand: 'open' } }).tudo;
    // Pedro, com a espada (o brilho da lâmina quando sai da bainha)
    const brilhoE = pulso(t, T.sacou + 0.2, 0.45);
    s += figPedro({ x: PX, y: PY, s: PS, c: PEDRO, t, noShadow: true, lean: m.lean, bob: resp(t) * 3 + 8 * pulso(t, tg - 0.3, 0.3), tilt: kf(t, [[tg - 0.3, -4], [tg + 0.06, 6, EZ.snap], [tg + 1, 2]]),
      face: rostoP(t, { look: [0.85, 0], brow: [[0.75, 0.1], [0.75, 0.1]], curve: -0.4, open: 0.25 * pulso(t, tg, 0.5), mw: 22 }),
      armR: { to: m.mao, hand: 'fist', prop: espada(m.ang, brilhoE * 0.9) }, armL: { to: kf2(t, [[tg - 0.3, [-110, -150]], [tg + 0.06, [-160, -220], EZ.snap], [tg + 1.2, [-120, -160]]]) } }).tudo;
    // o impacto: uma estrela de luz na orelha
    const imp = pulso(t, tg + 0.05, 0.22), ix = 1180 - 100 * 1.05 + 4, iy = 1100 - 398 * 1.05 + 4;
    if (imp > 0.01) s += brilho(ix, iy, 170, 0.9 * imp, 'jzGlowW') + `<path d="M ${f1(ix)} ${f1(iy - 70 * imp)} L ${f1(ix + 14)} ${f1(iy - 14)} L ${f1(ix + 70 * imp)} ${f1(iy)} L ${f1(ix + 14)} ${f1(iy + 14)} L ${f1(ix)} ${f1(iy + 70 * imp)} L ${f1(ix - 14)} ${f1(iy + 14)} L ${f1(ix - 70 * imp)} ${f1(iy)} L ${f1(ix - 14)} ${f1(iy - 14)} Z" fill="#FFFFFF" opacity="${r3(imp)}"/>`;
    s += calor(800, 520, 400, 0.4) + calor(1180, 560, 300, 0.35);
    return { fundo, s, tg };
  }
  function scGolpe(t) {
    const { fundo, s, tg } = cenaGolpe(t);
    const flash = prog(t, tg + 0.05, tg + 0.08) * (1 - prog(t, tg + 0.08, tg + 0.35));
    const [cx, cy, z] = cmv(t, at(45), tg - 0.1, [960, 560, 1.05], [940, 560, 1.15]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, tg + 0.02, 0.1), ...tremor(t, tg + 0.06, 20, 0.45), 0.3) + clarao(flash * 0.35), { vig: 1.5 });
  }
  function scOrelha(t) {
    const { fundo, s } = cenaGolpe(t);
    const [cx, cy, z] = cmv(t, at(46), at(47), [1100, 560, 1.25], [1160, 540, 1.38]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 47. "João guardou até o nome do homem: Malco."
  const rostoMalco = (t, o = {}) => ({ look: [-0.5, 0.1], blink: piscar(t, 4), wide: 0.35, brow: [[-0.6, 0.55], [-0.6, 0.55]], curve: -0.45, mw: 22, ...o });
  function scMalco(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4]] });
    let s = chao + brilho(500, 500, 900, 0.6, 'pnLuzQ') + guardaTocha(380, 860, 0.8, t, 3, {}) + guardaTocha(1600, 880, 0.8, t, 4, { flip: true });
    s += fig({ x: 980, y: 1250, s: 1.7, c: MALCO, t, flip: true, noShadow: true, bob: resp(t, 3) * 3, tilt: 6, face: rostoMalco(t), armR: { to: [96, -418], hand: 'open' }, armL: { to: [-100, -150] } }).tudo + calor(860, 520, 380, 0.45);
    const [cx, cy, z] = cmv(t, at(47), at(48), [970, 520, 1.05], [960, 500, 1.2]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.malco, 0.04), 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 48. "Pedro estava fazendo o que tinha prometido."
  // Pedro de baixo para cima, com a espada erguida, à luz das tochas
  function scPrometido(t) {
    const { fundo, chao } = getsemani(t, { y: 760, arvores: [[-200, 860, 2.4], [2000, 860, 2.4]] });
    let s = chao + brilho(1300, 400, 900, 0.6, 'pnLuzQ');
    const P = { x: 960, y: 1300, s: 1.6, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, lean: -2, tilt: -4,
      face: rostoP(t, { look: [0.4, -0.2], brow: [[0.7, 0.1], [0.7, 0.1]], curve: -0.3, mw: 22 }), armR: { to: [130, -470], hand: 'fist', prop: espada(-80, 0.6 + 0.4 * Math.sin(t * 3)) }, armL: { to: [-130, -200], hand: 'fist' } };
    s += sil(figPedro(P).tudo, { op: 0.15, rim: 'pnRimQ', dx: 6, dy: -4 }) + calor(1080, 560, 420, 0.5);
    const [cx, cy, z] = cmv(t, at(48), at(49), [960, 600, 1.0], [960, 540, 1.15]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.prometido, 0.04), 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 49. "Mas Jesus disse: Guarde a espada!"
  function scGuarde(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4], [1000, 650, 1.1]] });
    let s = chao + brilho(1000, 600, 1100, 0.5, 'pnLuzQ') + multidaoTochas(t, 1, 700);
    const ergue = E.out(prog(t, T.guarde - 0.3, T.guarde + 0.05)), baixa = E.inOut(prog(t, T.espada49, T.espada49 + 0.8));
    s += fig({ x: 1320, y: 1060, s: 1.1, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, lean: -2 * ergue,
      face: rostoJ(t, { look: [-0.85, 0.05], open: 0.35 * bocaDe(t, 49), brow: [[0.3 * ergue, 0.2], [0.3 * ergue, 0.2]], curve: -0.15 }), armR: { to: L2([104, -140], [236, -250], ergue), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += figPedro({ x: 640, y: 1100, s: 1.15, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, tilt: 3 * baixa,
      face: rostoP(t, { look: [0.85, 0], brow: [[lerp(0.7, -0.4, ergue), 0.3], [lerp(0.7, -0.4, ergue), 0.3]], curve: -0.3, wide: 0.3 * ergue }),
      armR: { to: L2([130, -400], [70, -150], baixa), hand: 'fist', prop: espada(lerp(-80, 95, baixa)) }, armL: { to: [-110, -160] } }).tudo;
    const [cx, cy, z] = cmv(t, at(49), at(50), [1000, 540, 1.1], [960, 540, 1.18]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.guarde, 0.04), 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 50. "Jesus tocou na orelha do homem e o curou." (Lucas 22:51)
  function scCura(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4]] });
    let s = chao + brilho(600, 500, 900, 0.5, 'pnLuzQ') + guardaTocha(260, 860, 0.75, t, 5, {});
    const toca = E.inOut(prog(t, T.tocou - 0.5, T.tocou + 0.05)), cura = E.out(prog(t, T.curou - 0.1, T.curou + 0.5)), luz = pulso(t, T.tocou, 1.6);
    s += fig({ x: 840, y: 1100, s: 1.05, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [0.8, -0.1], curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]] }),
      armR: { to: L2([104, -140], [228, -396], toca), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    const rm = rostoMalco(t, { look: [lerp(-0.2, -0.8, cura), lerp(0.1, -0.05, cura)], wide: lerp(0.35, 0.7, cura), brow: [[lerp(-0.6, -0.1, cura), lerp(0.55, 0.75, cura)], [lerp(-0.6, -0.1, cura), lerp(0.55, 0.75, cura)]], curve: lerp(-0.45, 0.05, cura), mouth: cura > 0.5 ? 'o' : null, open: 0.2 * cura });
    s += fig({ x: 1200, y: 1100, s: 1.05, c: MALCO, t, flip: true, noShadow: true, bob: resp(t, 3) * 2, tilt: lerp(6, 0, cura), lean: lerp(4, -3, cura), face: rm,
      armR: { to: L2([96, -418], [130, -220], toca), hand: 'open' }, armL: { to: L2([-100, -150], [-140, -220], cura), hand: 'open' } }).tudo;
    const ox = 1200 - 100 * 1.05, oy = 1100 - 398 * 1.05;
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(ox, oy, 240, 0.7 * luz, 'jzGlowW')}</g>` + ciscos(t, ox - 120, oy - 160, 240, 260, 10, 50, '#FFF6D0');
    const [cx, cy, z] = cmv(t, at(50), at(51), [1000, 540, 1.15], [1060, 500, 1.4]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 51. "Então todos o abandonaram e fugiram." (Marcos 14:50)
  function scFogem(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4], [1000, 650, 1.1]] });
    let s = chao + brilho(1000, 600, 900, 0.55, 'pnLuzQ') + multidaoTochas(t, 1, 500);
    const corre = prog(t, T.fugiram51 - 0.9, at(52)), cr = (t - T.fugiram51 + 0.9) * 13;
    // Jesus no meio, os guardas o seguram pelos braços (a mão no braço dele, não cruzando a barriga)
    s += fig({ x: 980, y: 940, s: 0.85, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 1.5, face: rostoJ(t, { look: [0, 0.3], curve: -0.2 }), armL: { to: [-80, -120] }, armR: { to: [80, -120] } }).tudo;
    s += fig({ x: 800, y: 950, s: 0.85, c: GUARDA(1), t, noShadow: true, face: { look: [0.6, 0], brow: [[0.6, 0.1], [0.6, 0.1]] }, armR: { to: [128, -232], hand: 'fist' } }).tudo;
    s += fig({ x: 1160, y: 950, s: 0.85, c: GUARDA(2), t, flip: true, noShadow: true, face: { look: [-0.6, 0], brow: [[0.6, 0.1], [0.6, 0.1]] }, armR: { to: [128, -232], hand: 'fist' } }).tudo;
    // os discípulos correndo para longe (de costas), cada um para um lado
    [[560, 1060, -1, TIAGO, 0], [1400, 1060, 1, JOAO, 1], [300, 1120, -1, DISC(5), 2], [1700, 1120, 1, DISC(3), 3]].forEach(([x, y, sd, c, i]) => {
      if (corre <= 0) return;
      const k = E.in(corre), xx = x + sd * 900 * k, yy = y - 280 * k, sc = lerp(0.95, 0.5, k);
      s += costas({ x: xx, y: yy, s: sc, c, t, noShadow: true, walk: cr + i, lean: sd * 8, armL: { to: [-125, -165 - 45 * Math.sin(cr + i)] }, armR: { to: [125, -165 + 45 * Math.sin(cr + i)] } }).tudo;
    });
    const [cx, cy, z] = cmv(t, at(51), at(52), [980, 600, 1.15], [980, 580, 0.98]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 52-54. o jovem do lençol (Marcos 14:51-52), de longe e com recato
  function cortejo(t, x0) {
    let s = '';
    for (let i = 0; i < 6; i++) s += guardaTocha(x0 + i * 110, 760 + (i % 2) * 14, 0.42, t + i * 0.4, i, { flip: true });
    s += figP(x0 + 280, 770, 0.42, JESUS, t, { olhar: -0.5 });
    return s;
  }
  function scJovem(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 800, 2.4], [1500, 700, 1.4], [2050, 780, 2.2], [500, 660, 1.0]] });
    const anda = (t - at(52)) * 30;
    let s = chao + brilho(700 - anda, 640, 700, 0.5, 'pnLuzQ') + cortejo(t, 420 - anda);
    s += fig({ x: 1500 - anda * 1.1, y: 880, s: 0.62, c: JOVEM, t, flip: true, noShadow: true, walk: (t - at(52)) * 6, face: { look: [-0.8, 0], blink: piscar(t, 6) }, armL: { to: [-70, -190], hand: 'mitt' }, armR: { to: [60, -200], hand: 'mitt', front: true } }).tudo;
    const [cx, cy, z] = cmv(t, at(52), at(53), [1100, 620, 1.0], [1000, 620, 1.15]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.6 });
  }
  function scPrende(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 800, 2.4], [2050, 780, 2.2]] });
    let s = chao + brilho(700, 600, 700, 0.5, 'pnLuzQ');
    const agarra = E.out(prog(t, T.prende - 0.35, T.prende)), puxa = E.inOut(prog(t, T.prende, at(54)));
    s += fig({ x: 760, y: 1000, s: 1.0, c: GUARDA(4), t, noShadow: true, lean: 6 * agarra, face: { look: [0.8, 0], brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.3 }, armR: { to: L2([104, -140], [262, -250], agarra), hand: agarra > 0.8 ? 'fist' : 'open' }, armL: { to: [-110, -160] } }).tudo;
    s += guardaTocha(520, 960, 0.8, t, 2, {});
    s += fig({ x: 1180 + 40 * puxa, y: 1000, s: 0.95, c: JOVEM, t, flip: true, noShadow: true, lean: -8 * puxa, face: { look: [0.8, 0], wide: 0.6, brow: [[-0.5, 0.6], [-0.5, 0.6]], curve: -0.3, blink: piscar(t, 6) }, armL: { to: [-140, -200], hand: 'open' }, armR: { to: [70, -220], hand: 'mitt', front: true } }).tudo;
    const [cx, cy, z] = cmv(t, at(53), at(54), [980, 560, 1.15], [1000, 540, 1.3]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.prende, 0.04), 0, 0, 0.3), { vig: 1.55 });
  }
  // o guarda fica com o lençol vazio na mão; longe, no escuro, o vulto corre entre as árvores
  const lencol = (x, y) => `<path d="M ${f1(x - 20)} ${f1(y)} C ${f1(x - 70)} ${f1(y + 80)} ${f1(x - 60)} ${f1(y + 200)} ${f1(x - 90)} ${f1(y + 300)} L ${f1(x + 70)} ${f1(y + 310)} C ${f1(x + 50)} ${f1(y + 200)} ${f1(x + 40)} ${f1(y + 90)} ${f1(x + 20)} ${f1(y)} Z" fill="#EEE8DA" ${stk(5)}/><path d="M ${f1(x - 30)} ${f1(y + 60)} Q ${f1(x - 20)} ${f1(y + 180)} ${f1(x - 50)} ${f1(y + 290)} M ${f1(x + 15)} ${f1(y + 50)} Q ${f1(x + 25)} ${f1(y + 170)} ${f1(x + 20)} ${f1(y + 300)}" fill="none" stroke="#C9C0AC" stroke-width="5"/>`;
  function scLencol(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 800, 2.4], [1300, 680, 1.3], [1750, 700, 1.4], [2100, 780, 2.2]] });
    let s = chao + brilho(600, 600, 700, 0.5, 'pnLuzQ');
    const vai = prog(t, at(54), at(55) + 0.3);
    s += figP(lerp(1320, 1720, vai), 700 - 30 * vai, 0.26, JOVEM, t, { sil: '#0B0D0B', bob: -Math.abs(Math.sin(t * 13)) * 8 });
    s += fig({ x: 820, y: 1060, s: 1.1, c: GUARDA(4), t, noShadow: true, bob: resp(t, 4) * 2, face: { look: [0.7, -0.1], wide: 0.4, brow: [[-0.2, 0.5], [-0.2, 0.5]], curve: -0.2, blink: piscar(t, 2) },
      armR: { to: [230, -330], hand: 'fist', front: true, prop: (x, y) => lencol(x, y + 10) }, armL: { to: [-110, -160] } }).tudo;
    s += calor(800, 600, 360, 0.4);
    const [cx, cy, z] = cmv(t, at(54), at(55), [1000, 560, 1.2], [1100, 560, 1.05]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 55. "Todos fugiram.": Jesus sozinho entre as tochas, de longe
  function scSozinho(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 800, 2.4], [400, 700, 1.4], [1600, 690, 1.3], [2100, 800, 2.4]] });
    let s = chao + brilho(980, 680, 800, 0.6, 'pnLuzQ');
    for (let i = 0; i < 7; i++) { const a = (i / 7) * 2 * PI, x = 980 + Math.cos(a) * 300, y = 780 + Math.sin(a) * 60; s += guardaTocha(x, y, 0.5, t + i * 0.4, i, { flip: x > 980 }); }
    s += figP(980, 790, 0.52, JESUS, t, { olhar: 0 });
    const [cx, cy, z] = cmv(t, at(55), T1 + 0.5, [980, 640, 1.5], [980, 620, 1.0], E.out);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.7 });
  }

  const cenas = [
    { a: T0, b: C.levou, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.levou, b: at(38), f: scLevou, ref: [[seg(37), 'Mateus 26:37-38']], cut: true },
    { a: at(38), b: at(39), f: scOra, ref: [[seg(38), 'Mateus 26:39']], cut: true },
    { a: at(39), b: at(40), f: scDormindo, ref: [[seg(39), 'Mateus 26:40']], cut: true },
    { a: at(40), b: at(41), f: scAcorda, ref: null, cut: true },
    { a: at(41), b: at(42), f: scVigiem, ref: [[seg(41), 'Mateus 26:41']], cut: true },
    { a: at(42), b: at(43), f: scCarne, ref: null, cut: true },
    { a: at(43), b: at(44), f: scTresVezes, ref: [[seg(43), 'Mateus 26:44']], cut: true },
    { a: at(44), b: at(45), f: scMultidao, ref: [[seg(44), 'Mateus 26:47']], cut: true },
    { a: at(45), b: at(46), f: scGolpe, ref: [[seg(45), 'João 18:10']], cut: true },
    { a: at(46), b: at(47), f: scOrelha, ref: null },
    { a: at(47), b: at(48), f: scMalco, ref: null, cut: true },
    { a: at(48), b: at(49), f: scPrometido, ref: null, cut: true },
    { a: at(49), b: at(50), f: scGuarde, ref: [[seg(49), 'João 18:11']], cut: true },
    { a: at(50), b: at(51), f: scCura, ref: [[seg(50), 'Lucas 22:51']], cut: true },
    { a: at(51), b: at(52), f: scFogem, ref: [[seg(51), 'Marcos 14:50']], cut: true },
    { a: at(52), b: at(53), f: scJovem, ref: [[seg(52), 'Marcos 14:51-52']], cut: true },
    { a: at(53), b: at(54), f: scPrende, ref: null, cut: true },
    { a: at(54), b: at(55), f: scLencol, ref: null, cut: true },
    { a: at(55), b: T1, f: scSozinho, ref: null, cut: true },
  ];
  const tg = T.feriu + 0.05;
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5],
    [C.levou - 0.1, 'whoosh2', 0.3], [C.levou, 'vento_a', 0.2, at(44) - C.levou], [C.levou, 'folhas', 0.18, at(39) - C.levou], [C.levou + 0.2, 'passos_terra', 0.3], [T.pediu - 0.2, 'pano', 0.28],
    [at(38) - 0.1, 'whoosh2', 0.28], [T.rosto, 'pano', 0.25],
    [at(39) - 0.1, 'whoosh2', 0.28], [T.voltou - 0.3, 'passos_terra', 0.28],
    [at(40) - 0.05, 'whoosh2', 0.22], [T.pergunta, 'pano', 0.3],
    [at(41) - 0.05, 'whoosh2', 0.22], [at(42) - 0.05, 'whoosh2', 0.22], [T.carne, 'coracao', 0.3],
    [at(43) - 0.1, 'whoosh2', 0.3], [T.tres43 - 0.3, 'whoosh2', 0.3], [T.tres43 + 0.25, 'whoosh2', 0.3], [T.vezes43 + 0.3, 'whoosh2', 0.3],
    [at(44) - 0.1, 'whoosh2', 0.3], [at(44), 'tocha', 0.4, at(51) + 2 - at(44)], [at(44), 'passos_b', 0.4], [at(44), 'multidao', 0.22, at(45) - at(44)], [T.espadas - 0.1, 'espada', 0.45],
    [at(45) - 0.1, 'whoosh2', 0.3], [T.sacou + 0.05, 'espada', 0.62], [tg - 0.12, 'whoosh2', 0.55], [tg + 0.05, 'corte', 0.7], [tg + 0.12, 'agarra', 0.45],
    [at(47) - 0.1, 'whoosh2', 0.3], [T.malco, 'sino_grave', 0.28],
    [at(48) - 0.1, 'whoosh2', 0.3], [T.prometido, 'tinido_a', 0.3],
    [at(49) - 0.1, 'whoosh2', 0.3], [T.guarde, 'baque', 0.32], [T.espada49 + 0.5, 'espada', 0.35],
    [at(50) - 0.1, 'whoosh2', 0.28], [T.tocou, 'ceu_abre', 0.3],
    [at(51) - 0.1, 'whoosh2', 0.3], [T.fugiram51 - 0.9, 'corrida', 0.5],
    [at(52) - 0.1, 'whoosh2', 0.3], [at(52), 'passos_b', 0.25],
    [at(53) - 0.1, 'whoosh2', 0.3], [T.prende - 0.1, 'agarra', 0.45], [T.prende, 'pano', 0.45],
    [at(54) - 0.1, 'whoosh2', 0.3], [T.fugiu, 'corrida', 0.3], [T.deixando, 'pano', 0.35],
    [at(55) - 0.1, 'whoosh2', 0.3],
  ];
  return { cenas, som };
})();
