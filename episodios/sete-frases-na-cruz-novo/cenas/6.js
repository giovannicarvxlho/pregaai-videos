// Bloco 6: a segunda frase (frases 60 a 70; Mateus 27:39-44; Marcos 15:32; Lucas 23:39-43).
// Planos: gente passando ao pé do monte, balançando a cabeça e zombando; um deles de perto, "come down from the cross!";
// os líderes de braços cruzados, rindo; um deles de perto, "He saved others"; os rolos de Mateus e Marcos; os dois
// criminosos insultando (a câmera passa de um ao outro); o rolo de Lucas acende; o da direita para e repreende o outro;
// campo e contracampo entre os dois (rostos de perto); "this man has done nothing wrong" (a câmera vai dele até a cruz
// do meio); ele vira o rosto para Jesus e pede, com a voz baixa; o cartão da 2ª frase; Jesus, em silhueta, vira a
// cabeça para ele e fala; a luz quente cresce no rosto dele; o rosto dele de perto; a câmera afasta devagar (o homem
// pregado, sem tempo); o último plano parado nele, a luz chegando em "today".
const BLOCO_6 = (() => {
  const K0 = LIMITES[5], K1 = LIMITES[6];
  // corte entre duas frases: at(i), ou o meio da pausa quando a frase anterior ainda está terminando em at(i)
  const corte = (i) => Math.max(at(i), (fim(i - 1) + seg(i)) / 2);
  // ---------------------------------------------------------------- tempos
  const T_SHOOK = pw(60, 'balançavam'), T_TAUNT = pw(60, 'provocavam'), T_IF = pw(60, 'desça') - 0.15, T_COME = pw(60, 'desça'), T_DOWN = pw(60, 'cruz');
  const T_MOCK = pw(61, 'debochavam'), T_HE = pw(61, 'salvou') - 0.15, T_CANNOT = pw(61, 'não');
  const T_MAT = pw(62, 'mateus'), T_MARK = pw(62, 'marcos'), T_TWO = pw(62, 'dois') - 0.12, T_INS = pw(62, 'insultavam');
  const T_LUKE = pw(63, 'lucas'), T_ONE = pw(63, 'um') - 0.15, T_REB = pw(63, 'repreendeu');
  const T_WE = pw(64, 'nós') - 0.15, T_FOR64 = pw(64, 'recebendo') - 0.12, T_BUT = pw(64, 'mas') - 0.15;
  const C65 = corte(65), T_J65 = pw(65, 'jesus') - 0.12, C66 = corte(66);
  const T_TODAY = pw(67, 'hoje') - 0.12, T_PAR = pw(67, 'paraíso');
  const C69 = corte(69), C70 = corte(70), T_HOJE = pw(70, 'hoje');

  // ---------------------------------------------------------------- peças
  const SOL = [1760, 150]; // o mesmo sol da manhã do bloco 5
  const gol = (t, o = {}) => golgota(t, { sol: SOL, ...o });
  const riso = (t, i, k = 1) => k * (0.3 + 0.3 * Math.abs(Math.sin(t * 9 + i * 1.7)));
  const grito = (t, i) => 0.35 + 0.45 * Math.abs(Math.sin(t * 6.5 + i * 2.1));
  // braços cruzados na frente do peito (como o Pilatos firme do bloco 5)
  const CRUZ_L = [52, -200], CRUZ_R = [-50, -212];
  // o fundo desfocado: o Gólgota visto de baixo (para os planos de perto de quem está no chão)
  const fundoMonte = (t, cx, cy, z) => `<g filter="url(#jzBlur7)">${olhar(gol(t).tudo, cx, cy, z)}</g><rect width="${W}" height="${H}" fill="#1A1210" opacity="0.12"/>`;
  // a cabeça dos criminosos no cenário (golgota: L[i] = {x, y, s}; o hx de cada um empurra um pouco para o meio)
  const CAB = [[GOL.L[0].x + 6 * GOL.L[0].s, GOL.L[0].y - 398 * GOL.L[0].s], [GOL.L[1].x - 6 * GOL.L[1].s, GOL.L[1].y - 398 * GOL.L[1].s]];
  const CABJ = [GOL.J.x + 8 * GOL.J.s, GOL.J.y - 384 * GOL.J.s];
  // a luz quente que cresce do lado de Jesus (67 a 70)
  const quente = (t) => clamp(0.55 * E.inOut(prog(t, T_TODAY, T_PAR + 0.5)) + 0.45 * E.inOut(prog(t, T_HOJE - 0.4, T_HOJE + 0.8)));
  const luzQuente = (t, k) => (k > 0.01 ? brilho(1270, 330, 760, 0.5 * k) + brilho(CABJ[0], CABJ[1], 300, 0.35 * k, 'jzGlowW') : '');

  // ---------------------------------------------------------------- 60. os que passavam (Mateus 27:39-40)
  const PASSAM = [[POVO(0), 0.86, 0], [MULHER_J(3), 0.84, 1], [POVO(1), 0.9, 2], [POVO(2), 0.88, 3]];
  function scPassam(t) {
    let s = gol(t).tudo;
    const T = t - K0;
    PASSAM.forEach(([c, k, i]) => {
      const x = -60 + i * 300 + T * 120, y = 1088 + (i % 2) * 14;
      const lado = x < CABJ[0] ? 1 : -1;
      const balanca = t > T_SHOOK ? Math.sin((t - T_SHOOK) * 8.5 + i * 1.3) * 9 * clamp(prog(t, T_SHOOK, T_SHOOK + 0.3)) : 0;
      const zomba = t > T_TAUNT - 0.1 ? grito(t, i) * (i % 2 ? 0.6 : 0.9) : 0;
      const punho = i === 2 ? kf2(t, [[T_TAUNT - 0.25, [108, -128]], [T_TAUNT + 0.15, [150, -300]], [T_TAUNT + 0.4, [140, -400], EZ.over]]) : null;
      s += fig({ x, y, s: k, c, t, walk: T * 8.5 + i, tilt: balanca, hx: balanca * 0.6,
        face: { look: [lado * 0.4, -0.75], blink: piscar(t, i * 0.8), open: zomba, curve: zomba > 0 ? 0.25 : -0.1, smirk: zomba > 0 ? 0.5 : 0, mw: 24, brow: [[0.35, 0.1], [0.35, 0.1]] },
        ...(punho ? { armR: { to: punho, hand: 'fist' } } : {}) }).tudo;
    });
    const p = prog(t, K0, T_IF);
    return out(PL_DEFS + olhar(s, lerp(780, 1100, p), 560, lerp(1.02, 1.08, p)), { vig: 1.1 });
  }
  // um dele de perto, de baixo: "If You are the Son of God, come down from the cross!"
  function scDesce(t) {
    let s = fundoMonte(t, 900, 340, 1.25);
    const voz = falaEntre(t, pw(60, 'desça'), fim(60));
    const mao = kf2(t, [[T_IF, [108, -128]], [T_IF + 0.45, [160, -420], EZ.over], [T_DOWN - 0.15, [150, -440]], [T_DOWN + 0.2, [190, -250], EZ.snap], [fim(60) - 0.3, [170, -230]], [fim(60) + 0.1, [176, -380]]]);
    const L = fig({ x: 1160, y: 1330, s: 1.75, c: POVO(1), t, flip: true, noShadow: true, bob: Math.sin(t * 2.2) * 3 - voz * 4, tilt: -4 + Math.sin(t * 5) * 1.5 * voz,
      face: { look: [0.55, -0.6], blink: piscar(t, 0.6), open: voz * 0.9, curve: 0.2, smirk: 0.55, mw: 25, brow: [[0.4, 0.15], [0.4, 0.15]] },
      armR: { to: mao, hand: 'point' } });
    s += L.tudo;
    const z = lerp(1.0, 1.1, E.inOut(prog(t, T_IF, T_COME))) + 0.07 * EZ.snap(prog(t, T_DOWN, T_DOWN + 0.2)) * (1 - prog(t, T_DOWN + 0.3, at(61)));
    return out(olhar(s, 1020, 700, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 61. os líderes zombam (Mateus 27:41-42)
  const LIDERES = [[560, 1085, 0.9, 1], [800, 1100, 0.86, 3], [1100, 1092, 0.9, 0], [1340, 1080, 0.86, 2]];
  function scLideres(t) {
    let s = gol(t).tudo;
    LIDERES.forEach(([x, y, k, i], j) => {
      const ri = t > T_MOCK - 0.1 && j % 2 === 0 ? riso(t, j, 0.8) : 0;
      s += fig({ x, y, s: k, c: SACERDOTE(i), t, flip: x > CABJ[0], tilt: (x < CABJ[0] ? -1 : 1) * 4 + Math.sin(t * 1.6 + j) * 1.5, bob: -ri * 4,
        face: { look: [(x < CABJ[0] ? 0.35 : -0.35) * (x > CABJ[0] ? -1 : 1), -0.75], blink: piscar(t, j * 0.9), eyes: ri > 0.05 ? 'feliz' : undefined, open: ri, curve: 0.35, smirk: 0.6, mw: 24, brow: [[0.2, 0.25], [0.2, 0.25]] },
        armL: { to: CRUZ_L, hand: 'fist' }, armR: { to: CRUZ_R, hand: 'fist', front: true } }).tudo;
    });
    const p = E.inOut(prog(t, at(61), T_HE));
    return out(PL_DEFS + olhar(s, lerp(1180, 820, p), 600, lerp(1.12, 1.2, p)), { vig: 1.1 });
  }
  function scZomba(t) {
    let s = fundoMonte(t, 1000, 330, 1.3);
    const voz = falaEntre(t, pw(61, 'salvou'), fim(61));
    // um outro atrás, rindo
    s += fig({ x: 1380, y: 1210, s: 1.35, c: SACERDOTE(3), t, flip: true, noShadow: true, bob: -Math.abs(Math.sin(t * 9)) * 5,
      face: { look: [0.6, -0.2], eyes: 'feliz', open: riso(t, 3, 0.9), curve: 0.5, mw: 24 }, armL: { to: CRUZ_L, hand: 'fist' }, armR: { to: CRUZ_R, hand: 'fist', front: true } }).tudo;
    const queixo = Math.sin(PI * prog(t, T_CANNOT - 0.1, T_CANNOT + 0.6)) * 5;
    s += fig({ x: 820, y: 1330, s: 1.75, c: SACERDOTE(1), t, noShadow: true, bob: Math.sin(t * 1.8) * 2, tilt: -3 - queixo,
      face: { look: [0.45, -0.55], lid: 0.3, blink: piscar(t, 0.3), open: voz * 0.8, curve: 0.3, smirk: 0.7, mw: 25, brow: [[0.25, 0.3], [-0.1, 0.45]] },
      armL: { to: CRUZ_L, hand: 'fist' }, armR: { to: CRUZ_R, hand: 'fist', front: true } }).tudo;
    const z = lerp(1.0, 1.06, prog(t, T_HE, T_CANNOT)) + 0.12 * EZ.snap(prog(t, T_CANNOT, T_CANNOT + 0.25));
    return out(olhar(s, 940, lerp(700, 660, prog(t, T_CANNOT, at(62))), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 62. os dois criminosos também (Mateus 27:44; Marcos 15:32)
  const RX = { mat: 760, mark: 1160, luke: 1560 };
  function mesaRolos(t, o = {}) {
    let s = fundoMesa(t, 0.85);
    s += rolo(RX.mat, 470, 0.92 * pp(t, T_MAT - 0.1), 'Mateus', '', { dim: o.dim || 0 });
    s += rolo(RX.mark, 470, 0.92 * pp(t, T_MARK - 0.1), 'Marcos', '', { dim: o.dim || 0 });
    if (o.luke) s += rolo(RX.luke, 470, 0.92 * pp(t, T_LUKE - 0.12), 'Lucas', '', { hl: 0.6 * E.out(prog(t, T_LUKE, T_LUKE + 0.5)) });
    return s;
  }
  function scMM(t) {
    const p = E.inOut(prog(t, at(62), T_TWO));
    return out(olhar(mesaRolos(t), lerp(940, 980, p), 480, lerp(1.22, 1.32, p)), { vig: 1.3 });
  }
  const insulto = (t, i, ini) => (t > ini ? grito(t, i) : 0);
  function scInsultam(t) {
    const tL = pw(62, 'criminosos'), tR = pw(62, 'com');
    const g = gol(t, { ladrao: [
      { face: { look: [0.7, -0.1], blink: piscar(t, 0.4), open: insulto(t, 0, tL - 0.2), curve: -0.4, mw: 26, brow: [[0.65, 0], [0.65, 0]] }, tilt: 9, hx: 14 },
      { face: { look: [-0.7, -0.1], blink: piscar(t, 1.7), open: insulto(t, 1, tR - 0.2), curve: -0.4, mw: 26, brow: [[0.6, 0], [0.6, 0]] }, tilt: -9, hx: -14 }] });
    const p = E.inOut(prog(t, T_TWO + 0.2, T_INS + 0.3));
    return out(PL_DEFS + olhar(g.tudo, lerp(420, 1500, p), 390, 1.85 + 0.08 * prog(t, T_TWO, at(63))), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 63. Lucas: um deles repreende o outro (Lucas 23:39-40)
  function scLucas(t) {
    const p = E.inOut(prog(t, at(63) + 0.1, T_LUKE + 0.4));
    return out(olhar(mesaRolos(t, { dim: E.inOut(prog(t, T_LUKE, T_LUKE + 0.5)), luke: true }), lerp(980, 1360, p), 480, lerp(1.32, 1.42, p) + 0.04 * prog(t, T_LUKE + 0.4, T_ONE)), { vig: 1.3 });
  }
  // o criminoso da direita (LADRAO(1)) de perto. o: look, brow, open, curve, lid, tilt, hx, wide
  function ladrao1(t, o = {}) {
    return { face: { look: o.look || [-0.85, 0], blink: o.blink ?? piscar(t, 1.7), open: o.open || 0, curve: o.curve ?? -0.3, mw: 24, lid: o.lid || 0, wide: o.wide || 0, brow: o.brow || [[0.3, 0.1], [0.3, 0.1]] }, tilt: o.tilt ?? -6, hx: o.hx ?? -12 };
  }
  function ladrao0(t, o = {}) {
    return { face: { look: o.look || [0.85, 0], blink: o.blink ?? piscar(t, 0.4), open: o.open || 0, curve: o.curve ?? -0.4, mw: 25, brow: o.brow || [[0.6, 0], [0.6, 0]] }, tilt: o.tilt ?? 7, hx: o.hx ?? 12 };
  }
  function scRepreende(t) {
    // ele ainda grita um instante, para, olha para Jesus e, em "rebuked", vira para o outro com a cara fechada
    const para = E.inOut(prog(t, T_ONE, T_ONE + 0.4)), vira = E.inOut(prog(t, T_REB - 0.2, T_REB + 0.2));
    const g = gol(t, { ladrao: [ladrao0(t, { open: grito(t, 0) }), ladrao1(t, { open: grito(t, 1) * (1 - para), look: [lerp(-0.6, -0.95, vira), lerp(0.1, -0.05, vira)], brow: [[lerp(0.6, 0.5, para), 0], [lerp(0.6, 0.5, para), 0]], curve: -0.4, tilt: lerp(-9, -4, para), hx: lerp(-14, -10, para) })] });
    const z = lerp(2.4, 2.5, prog(t, T_ONE, T_REB)) + 0.22 * EZ.snap(prog(t, T_REB, T_REB + 0.2));
    return out(PL_DEFS + olhar(g.tudo, lerp(1490, 1530, EZ.snap(prog(t, T_REB, T_REB + 0.2))), 380, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 64. campo e contracampo (Lucas 23:40-41)
  const fala64 = (t) => falaEntre(t, seg(64), fim(64));
  function scCampo(t) {
    const g = gol(t, { ladrao: [ladrao0(t), ladrao1(t, { open: fala64(t) * 0.85, look: [-0.95, -0.05], brow: [[0.5, 0], [0.5, 0]], curve: -0.4, tilt: -4 - Math.sin(PI * prog(t, pw(64, 'deus') - 0.1, pw(64, 'deus') + 0.4)) * 3 })] });
    const z = lerp(2.55, 2.8, E.inOut(prog(t, at(64), T_WE)));
    return out(PL_DEFS + olhar(g.tudo, 1470, lerp(385, 375, prog(t, at(64), T_WE)), z), { vig: 1.2 });
  }
  function scContra(t) {
    // o outro ouve: a boca fecha, a sobrancelha brava desmancha devagar
    const ce = E.inOut(prog(t, T_WE + 0.2, T_FOR64));
    const g = gol(t, { ladrao: [ladrao0(t, { look: [0.9, 0], brow: [[lerp(0.6, 0.05, ce), lerp(0, 0.25, ce)], [lerp(0.6, 0.05, ce), lerp(0, 0.25, ce)]], curve: -0.45, tilt: lerp(8, 3, ce) }), ladrao1(t)] });
    const z = lerp(2.6, 2.8, E.inOut(prog(t, T_WE, T_FOR64)));
    return out(PL_DEFS + olhar(g.tudo, 450, 382, z), { vig: 1.2 });
  }
  function scJusto(t) {
    // "for we are receiving what our actions deserve": a cabeça baixa, os olhos para baixo
    const baixa = E.inOut(prog(t, T_FOR64, T_FOR64 + 0.6));
    const g = gol(t, { ladrao: [ladrao0(t), ladrao1(t, { open: fala64(t) * 0.65, look: [lerp(-0.9, -0.35, baixa), lerp(0, 0.75, baixa)], lid: 0.35 * baixa, brow: [[-0.35 * baixa, 0.25], [-0.35 * baixa, 0.25]], curve: -0.35, tilt: lerp(-4, 6, baixa), hx: -8 })] });
    const z = lerp(2.85, 3.05, E.inOut(prog(t, T_FOR64, T_BUT)));
    return out(PL_DEFS + olhar(g.tudo, 1545, 390, z), { vig: 1.25 });
  }
  function scInocente(t) {
    // "But this man has done nothing wrong.": ele ergue a cabeça para Jesus e a câmera vai dele até a cruz do meio
    const ergue = E.inOut(prog(t, T_BUT, T_BUT + 0.5));
    const g = gol(t, { ladrao: [ladrao0(t, { brow: [[0.1, 0.2], [0.1, 0.2]], curve: -0.4, tilt: 3 }), ladrao1(t, { open: fala64(t) * 0.8, look: [-1, lerp(0.6, -0.15, ergue)], brow: [[-0.2, 0.3], [-0.2, 0.3]], curve: -0.3, tilt: lerp(4, -10, ergue), hx: -16 })] });
    const p = E.inOut(prog(t, T_BUT + 0.3, C65 - 0.2));
    return out(PL_DEFS + olhar(g.tudo, lerp(1490, 1240, p), lerp(380, 340, p), lerp(2.3, 1.75, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 65. "Jesus, remember me" (Lucas 23:42)
  const pede = (t) => falaEntre(t, pw(65, 'jesus'), fim(65)) * 0.5;
  function lad1Pede(t, k = 1) {
    return ladrao1(t, { open: pede(t), look: [-1, -0.12], blink: piscar(t, 2.3), brow: [[-0.55 * k, 0.45 * k], [-0.55 * k, 0.45 * k]], curve: -0.15, tilt: -11, hx: -16 });
  }
  function scPede1(t) {
    const vira = E.inOut(prog(t, C65, C65 + 0.6));
    const L1 = ladrao1(t, { look: [-1, lerp(-0.15, -0.12, vira)], brow: [[lerp(-0.2, -0.45, vira), lerp(0.3, 0.4, vira)], [lerp(-0.2, -0.45, vira), lerp(0.3, 0.4, vira)]], curve: -0.2, tilt: lerp(-10, -11, vira), hx: -16 });
    const g = gol(t, { ladrao: [ladrao0(t, { brow: [[0.1, 0.2], [0.1, 0.2]], tilt: 3 }), L1] });
    const p = E.inOut(prog(t, C65, T_J65 + 0.2));
    return out(PL_DEFS + olhar(g.tudo, lerp(1270, 1340, p), 345, lerp(1.72, 1.85, p)), { vig: 1.2 });
  }
  function scPede2(t) {
    const g = gol(t, { ladrao: [ladrao0(t), lad1Pede(t)] });
    const z = lerp(2.6, 2.95, E.inOut(prog(t, T_J65, C66)));
    const [sx, sy] = [Math.sin(t * 13) * 0.8, Math.cos(t * 11) * 0.6]; // a voz que treme, quase nada
    return out(PL_DEFS + olhar(g.tudo, 1505, 380, z, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 66 e 67. a 2ª frase (Lucas 23:43)
  const scCartao2 = (t) => capitulo(t, C66, 2, 'Hoje você estará | comigo no paraíso', { aspas: true });
  const olhaJ = (t) => E.inOut(prog(t, at(67), at(67) + 0.6)) * 0.85;
  const jesusFala = (t) => ({ cabeca: lerp(0.3, 0.05, E.inOut(prog(t, at(67), at(67) + 0.5))), olha: olhaJ(t), boca: bocaDe(t, 67) });
  function scHoje1(t) {
    const k = quente(t);
    const g = gol(t, { jesus: jesusFala(t), ladrao: [ladrao0(t), lad1Pede(t)] });
    const s = g.ceu + luzQuente(t, 0.4 + k) + g.chao + g.cruzes;
    const z = lerp(2.5, 2.75, E.inOut(prog(t, at(67), T_TODAY)));
    return out(PL_DEFS + olhar(s, lerp(1010, 1050, prog(t, at(67), T_TODAY)), 300, z), { vig: 1.2 });
  }
  // o rosto dele recebe a promessa: a sobrancelha aflita desmancha, a boca quase sorri; a luz quente cresce
  function rostoHoje(t, k) {
    const calma = E.inOut(prog(t, T_TODAY + 0.3, T_PAR + 0.6)), fecha = E.inOut(prog(t, T_HOJE - 0.1, T_HOJE + 0.9));
    return ladrao1(t, { look: [-1, lerp(-0.12, -0.05, calma)], blink: t > T_HOJE - 0.1 ? 0 : piscar(t, 2.3), lid: 0.55 * fecha, wide: 0.25 * (1 - calma) * prog(t, T_TODAY, T_TODAY + 0.3),
      brow: [[lerp(-0.55, -0.15, calma), lerp(0.45, 0.2, calma)], [lerp(-0.55, -0.15, calma), lerp(0.45, 0.2, calma)]], curve: lerp(-0.15, 0.12, calma) + 0.06 * fecha, tilt: lerp(-11, -7, calma), hx: -16 });
  }
  function scHoje2(t) {
    const k = quente(t);
    const g = gol(t, { jesus: jesusFala(t), ladrao: [ladrao0(t), rostoHoje(t, k)] });
    const s = g.ceu + luzQuente(t, 0.4 + k) + g.chao + g.cruzes + luzQuente(t, 0.35 * k);
    const p = E.inOut(prog(t, T_TODAY, at(68)));
    return out(PL_DEFS + olhar(s, lerp(1330, 1470, p), lerp(345, 370, p), lerp(1.85, 2.4, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 68 a 70. quem ouviu a promessa
  // Um plano mais longo, sem cortes nervosos: o rosto dele de perto; a câmera afasta devagar até ele inteiro na cruz;
  // o último plano parado nele, com a luz chegando em "today".
  function cenaHoje(t) {
    const k = quente(t);
    const g = gol(t, { jesus: { cabeca: 0.25, olha: 0.6 }, ladrao: [ladrao0(t, { brow: [[0.05, 0.25], [0.05, 0.25]], curve: -0.4, tilt: 4, look: [0.6, 0.2] }), rostoHoje(t, k)] });
    return g.ceu + luzQuente(t, 0.4 + k) + g.chao + g.cruzes + luzQuente(t, 0.35 * k);
  }
  function scPensa(t) {
    const z = lerp(3.15, 3.4, E.inOut(prog(t, at(68), C69)));
    return out(PL_DEFS + olhar(cenaHoje(t), 1560, 372, z), { vig: 1.3 });
  }
  function scAfasta(t) {
    const p = E.inOut(prog(t, C69 + 0.1, C70 - 0.1));
    return out(PL_DEFS + olhar(cenaHoje(t), lerp(1560, 1230, p), lerp(372, 470, p), lerp(3.4, 1.15, p)), { vig: 1.2 });
  }
  function scHojeFim(t) {
    const z = lerp(1.95, 2.2, E.inOut(prog(t, C70, K1)));
    return out(PL_DEFS + olhar(cenaHoje(t), lerp(1440, 1480, prog(t, C70, K1)), 385, z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_IF, f: scPassam, ref: 'Mateus 27:39-40', cut: true },
    { a: T_IF, b: at(61), f: scDesce, ref: null, cut: true },
    { a: at(61), b: T_HE, f: scLideres, ref: 'Mateus 27:41-42', cut: true },
    { a: T_HE, b: at(62), f: scZomba, ref: null, cut: true },
    { a: at(62), b: T_TWO, f: scMM, ref: null, cut: true },
    { a: T_TWO, b: at(63), f: scInsultam, ref: 'Mateus 27:44', cut: true },
    { a: at(63), b: T_ONE, f: scLucas, ref: null, cut: true },
    { a: T_ONE, b: at(64), f: scRepreende, ref: 'Lucas 23:39-40', cut: true },
    { a: at(64), b: T_WE, f: scCampo, ref: null, cut: true },
    { a: T_WE, b: T_FOR64, f: scContra, ref: null, cut: true },
    { a: T_FOR64, b: T_BUT, f: scJusto, ref: 'Lucas 23:41', cut: true },
    { a: T_BUT, b: C65, f: scInocente, ref: null, cut: true },
    { a: C65, b: T_J65, f: scPede1, ref: 'Lucas 23:42', cut: true },
    { a: T_J65, b: C66, f: scPede2, ref: null, cut: true },
    { a: C66, b: at(67), f: scCartao2, ref: null, cut: true },
    { a: at(67), b: T_TODAY, f: scHoje1, ref: 'Lucas 23:43', cut: true },
    { a: T_TODAY, b: at(68), f: scHoje2, ref: null, cut: true },
    { a: at(68), b: C69, f: scPensa, ref: null, cut: true },
    { a: C69, b: C70, f: scAfasta, ref: null, cut: true },
    { a: C70, b: K1, f: scHojeFim, ref: null, cut: true },
  ];

  // ---------------------------------------------------------------- sons, no quadro em que a coisa acontece
  const som = [
    [K0, 'passos_terra', 0.32], [K0 + 0.2, 'multidao', 0.2, at(62) - K0 - 0.2], [T_TAUNT + 0.15, 'pano', 0.22],
    [T_DOWN, 'whoosh2', 0.2],
    [T_MAT - 0.05, 'pergaminho', 0.3], [T_MARK - 0.05, 'pergaminho', 0.24],
    [T_TWO, 'vento_a', 0.16, C66 - T_TWO],
    [T_LUKE, 'pergaminho', 0.36], [T_REB, 'whoosh2', 0.16],
    [C66 + 0.3, 'tambor', 0.55],
    [at(67), 'vento_a', 0.12, K1 - at(67)], [T_TODAY + 0.2, 'ceu_abre', 0.24],
    [T_HOJE - 0.9, 'ceu_abre', 0.2],
  ];
  return { cenas, som };
})();
