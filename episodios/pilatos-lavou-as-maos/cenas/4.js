// Bloco 4: a 1ª tentativa, devolver o caso (frases 23 a 31; João 18:29-38). Planos: o cartão da 1ª tentativa; Pilatos
// sai pela porta para o estrado; de baixo, ele diz "Levem-no e julguem-no" com o braço apontando para a praça; os
// sacerdotes de baixo para cima ("Queriam a morte"); Pilatos entra pela porta escura; na sala, Jesus é trazido e o
// soldado sai; o diálogo a sós, campo e contracampo com a câmera chegando perto aos poucos ("Você é o rei dos judeus?",
// "O meu Reino não é deste mundo", "testemunhar da verdade", "Que é a verdade?"); Pilatos sai e Jesus fica sozinho na
// luz da janela; lá fora, Pilatos abre as mãos ("Não acho nele motivo algum de acusação") e os sacerdotes reagem.
const BLOCO_4 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), lid: 0.22, curve: 0.04, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.6 * k, 0.1], [0.6 * k, 0.1]], lid: 0.25 * k, curve: -0.4 * k, mw: 24, ...o });
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  // o chão de pedra da sala de dentro (a salaJulgamento não tem piso)
  function pisoSala(y0) {
    let s = `<rect x="-800" y="${y0}" width="3520" height="1200" fill="#8A6E58"/><rect x="-800" y="${y0}" width="3520" height="14" fill="#B49A80"/>`;
    for (let i = -10; i <= 10; i++) s += `<line x1="${960 + i * 170}" y1="${y0}" x2="${960 + i * 430}" y2="${y0 + 700}" stroke="#6E5644" stroke-width="4"/>`;
    [y0 + 60, y0 + 150, y0 + 290].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#6E5644" stroke-width="4"/>`; });
    return s + `<line x1="-800" y1="${y0}" x2="2720" y2="${y0}" ${stk(5)}/>`;
  }
  // a sala com o piso e a faixa de luz da janela por cima (Jesus fica nela)
  const sala = (t, luz = 1) => salaJulgamento(t) + pisoSala(980) + escuro(0.25) + `<path d="M 1384 220 L 1676 220 L 1300 1500 L 620 1500 Z" fill="url(#jzBeam)" opacity="${r3(0.6 * luz)}"/>` + brilho(1250, 760, 520, 0.3 * luz);
  const PRIESTS = [[0, 0], [1, 1], [2, 2], [3, 3]];
  // os sacerdotes na praça, de frente para o estrado (olhando para cima)
  function lideresPraca(t, y, s, x0, dx, o = {}) {
    let g = '';
    PRIESTS.forEach(([i], j) => { g += fig({ x: x0 + j * dx, y: y + (j % 2) * 14, s, c: SACERDOTE(i), t, flip: j > 1, face: bravo(t, j + 0.5, o.k ?? 0.8, { look: [j > 1 ? -0.3 : 0.3, -0.85] }) }).tudo; });
    return g;
  }

  // ================================================================ tempos
  const T = {
    card: LIMITES[3], sai: pw(23, 'devolver', -0.3), levem: pw(23, 'levemno', -0.25), morte: at(24), entra: at(25), chama: pw(25, 'e', -0.1),
    rei: at(26), reino: at(27), verd: at(28), que: at(29), saiu: at(30), fora: at(31), reage: pw(31, 'algum', -0.2), fim: LIMITES[4],
  };

  // ================================================================ 23. o cartão da 1ª tentativa
  const scCartao = (t) => tentativa(t, T.card, 1, 'DEVOLVER|O CASO');

  // ================================================================ 23. Pilatos sai para o estrado; os líderes na praça
  function scSai(t) {
    let s = pretorioFora(t, { hora: 'manha', soldados: true });
    const u = prog(t, T.sai - 0.1, T.sai + 1.1), y = lerp(560, 640, E.out(u));
    const P = { x: 960, y: Math.min(y, 640), s: lerp(0.5, 0.6, E.out(u)) };
    s += OP(clamp(u * 3), fig({ ...P, c: PILATOS, t, walk: u < 1 ? u * 12 : null, face: { look: [0, 0.7], blink: piscar(t, 0.4), brow: [[0.2, 0.1], [0.2, 0.1]], curve: -0.2 } }).tudo);
    s += lideresPraca(t, 1040, 0.7, 560, 270);
    const k = E.inOut(prog(t, T.sai, T.levem));
    return out(olhar(s, 960, lerp(640, 600, k), zl(k, 1.05, 1.2)), { vig: 1.15 });
  }
  // ================================================================ 23. "Levem-no e julguem-no conforme a lei de vocês" (João 18:31)
  // De baixo: Pilatos no estrado, o braço aponta para a praça (para fora do corpo), a mão abre em "conforme a lei"
  function scLevem(t) {
    const a = pw(23, 'levemno', -0.05), tC = pw(23, 'conforme', -0.1);
    let s = desfoca(olhar(pretorioFora(t, { hora: 'manha' }), 960, 330, 1.7), 'jzBlur7');
    const maoR = kf2(t, [[a - 0.25, [112, -176]], [a + 0.05, [170, -250]], [a + 0.35, [240, -270], EZ.over], [tC, [240, -262]], [tC + 0.3, [214, -320], EZ.over]]);
    s += fig({ x: 880, y: 1420, s: 2.05, c: PILATOS, t, noShadow: true, lean: 2,
      face: { look: [0.75, 0.55], blink: piscar(t, 0.9), open: falaEntre(t, a, fim(23)), brow: [[0.35, 0.25], [0.35, 0.25]], lid: 0.2, curve: -0.25, mw: 24 }, tilt: 4,
      armL: { to: [-116, -178], hand: 'fist' }, armR: { to: maoR, hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.levem, T.morte));
    return out(olhar(s, lerp(1000, 960, k), lerp(560, 520, k), zl(k, 1.0, 1.12)), { vig: 1.25 });
  }

  // ================================================================ 24. "Mas eles não queriam só um julgamento. Queriam a morte."
  // Os sacerdotes de baixo para cima, contra o céu; em "Queriam a morte", empurrão e tremor
  function scMorte(t) {
    const tQ = pw(24, 'morte', -0.5), tM = pw(24, 'morte', -0.05);
    let s = `<rect x="-600" y="-500" width="3120" height="1600" fill="url(#jzSkyGold)"/>` + desfoca(olhar(pretorioFora(t, { hora: 'manha' }), 960, 300, 1.5), 'jzBlur7');
    s += escuro(0.12, '#3A1A10');
    const duro = E.inOut(prog(t, tQ, tQ + 0.3));
    [[430, 1], [790, 0], [1150, 2], [1510, 3]].forEach(([x, i], j) => {
      s += fig({ x, y: 1180 + (j % 2) * 20, s: 1.42, c: SACERDOTE(i), t, flip: j > 1, noShadow: true,
        face: bravo(t, j + 0.2, 0.7 + 0.4 * duro, { look: [j > 1 ? -0.25 : 0.25, -0.35], curve: -0.35 - 0.3 * duro }), tilt: (j > 1 ? 3 : -3) * duro,
        armL: { to: [-112, -160], hand: 'fist' }, armR: { to: [112, -160], hand: 'fist' } }).tudo;
    });
    const soco = t < tM ? 0 : 0.1 * EZ.snap(prog(t, tM, tM + 0.12)) * (1 - 0.5 * prog(t, tM + 0.12, T.entra));
    const [tx, ty] = tremor(t, tM, 14, 0.4);
    return out(olhar(s, 960, lerp(520, 500, prog(t, T.morte, T.entra)), lerp(1.0, 1.06, E.inOut(prog(t, T.morte, tQ))) + 0.06 * E.inOut(prog(t, tQ, tQ + 0.4)) + soco, tx, ty), { vig: 1.3 + 0.3 * duro });
  }

  // ================================================================ 25. "Então Pilatos entrou e chamou Jesus a sós." (João 18:33)
  // (a) na porta: Pilatos atravessa o estrado e o escuro da porta engole ele
  function scEntra(t) {
    let s = pretorioFora(t, { hora: 'manha' });
    const u = prog(t, T.entra, T.chama - 0.1), x = lerp(1250, 960, E.inOut(u)), y = lerp(640, 600, E.inOut(u));
    const some = prog(t, T.chama - 0.75, T.chama - 0.15);
    s += OP(1 - some, fig({ x, y, s: lerp(0.62, 0.55, u), c: PILATOS, t, walk: u < 1 ? u * 14 : null, face: { look: [-0.6, 0], blink: piscar(t, 0.3), brow: [[0.2, 0.2], [0.2, 0.2]], curve: -0.2 } }).tudo);
    s += `<path d="M 810 620 L 810 330 Q 810 250 960 250 Q 1110 250 1110 330 L 1110 620 Z" fill="#1E1412" opacity="${r3(0.6 * some)}"/>`;
    const k = E.inOut(prog(t, T.entra, T.chama));
    return out(olhar(s, lerp(1100, 960, k), 450, zl(k, 1.6, 2.0)), { vig: 1.3 });
  }
  // (b) dentro: o soldado traz Jesus até a luz e sai; ficam os dois
  function scChama(t) {
    let s = sala(t);
    const uJ = prog(t, T.chama - 0.1, T.rei - 0.6), xJ = lerp(1720, 1280, E.out(uJ));
    const sai = prog(t, T.rei - 1.25, T.rei + 0.3), xS = xJ + 280 + 500 * E.in(sai);
    s += fig({ x: 560, y: 1070, s: 1.0, c: PILATOS, t, face: { look: [0.8, 0], blink: piscar(t, 0.7), brow: [[0.1, 0.3], [0.1, 0.3]], curve: -0.15 },
      armL: { to: [-112, -176], hand: 'fist' }, armR: { to: [112, -176], hand: 'fist' } }).tudo;
    s += fig({ x: xS, y: 1080, s: 1.0, c: SOLDADO(1), t, walk: uJ < 1 || sai > 0 ? (xS - 1000) / 26 : null, face: { look: [sai > 0 ? 0.8 : -0.7, 0], blink: piscar(t, 1.1) }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(xS, 1080, 0.92, false);
    s += jesusPreso({ x: xJ, y: 1070, s: 1.0, t, walk: uJ < 1 ? uJ * 14 : null, face: calmo(t, 0.5, { look: [-0.5, 0.2] }) }).tudo;
    const k = E.inOut(prog(t, T.chama, T.rei));
    return out(olhar(s, lerp(1100, 960, k), 640, zl(k, 1.12, 1.0)), { vig: 1.3 });
  }

  // ================================================================ 26. "Você é o rei dos judeus?"
  function scRei(t) {
    let s = desfoca(sala(t), 'jzBlur7');
    const a = seg(26), mao = kf2(t, [[a - 0.1, [112, -176]], [a + 0.25, [158, -236]], [a + 0.55, [204, -282], EZ.over]]);
    s += fig({ x: 760, y: 1400, s: 2.1, c: PILATOS, t, noShadow: true, tilt: 4,
      face: { look: [0.7, 0], blink: piscar(t, 0.2), open: bocaDe(t, 26), brow: [[-0.1, 0.55], [0.4, 0.15]], lid: 0.15, curve: -0.15, mw: 24 },
      armL: { to: [-116, -178], hand: 'fist' }, armR: { to: mao, hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.rei, T.reino));
    return out(olhar(s, lerp(820, 860, k), 520, zl(k, 1.0, 1.1)), { vig: 1.35 });
  }
  // ================================================================ 27. "O meu Reino não é deste mundo." (João 18:36)
  // Jesus em plano médio, na luz da janela, calmo; a boca mexe na frase dele
  function scReino(t) {
    let s = desfoca(sala(t), 'jzBlur3');
    s += brilho(1180, 560, 560, 0.35) + jesusPreso({ x: 1180, y: 1290, s: 1.45, t, noShadow: true, face: calmo(t, 0.6, { look: [-0.45, 0.1], open: 0.6 * falaEntre(t, pw(27, 'o'), fim(27)) }) }).tudo;
    const k = E.inOut(prog(t, T.reino, T.verd));
    return out(olhar(s, lerp(1150, 1170, k), lerp(560, 540, k), zl(k, 1.0, 1.07)), { vig: 1.3 });
  }
  // ================================================================ 28. "E disse que veio ao mundo pra testemunhar da verdade." (João 18:37)
  // Os dois na sala: Pilatos ouve, de braços para trás; Jesus fala, na luz. A câmera passa de um para o outro.
  function scVerdade(t) {
    let s = sala(t);
    s += fig({ x: 640, y: 1060, s: 1.05, c: PILATOS, t, face: { look: [0.85, -0.05], blink: piscar(t, 0.8), brow: [[-0.2, 0.4], [-0.2, 0.4]], curve: -0.2 }, tilt: 2,
      armL: { to: [-96, -150], hand: 'fist', back: true }, armR: { to: [96, -150], hand: 'fist', back: true } }).tudo;
    s += jesusPreso({ x: 1300, y: 1060, s: 1.05, t, face: calmo(t, 0.4, { look: [-0.6, 0], open: 0.6 * bocaDe(t, 28) }) }).tudo;
    const k = E.inOut(prog(t, T.verd, T.que));
    return out(olhar(s, lerp(820, 1120, k), lerp(600, 620, k), zl(k, 1.32, 1.42)), { vig: 1.3 });
  }
  // ================================================================ 29. "Que é a verdade?" (João 18:38)
  // Pilatos de lado, inquieto; vira o rosto e solta a pergunta abrindo as mãos na frente do peito
  function scQueE(t) {
    let s = desfoca(sala(t, 0.5), 'jzBlur7') + escuro(0.15);
    const tq = pw(29, 'que', -0.1), vira = E.inOut(prog(t, tq - 0.5, tq + 0.1));
    const maoL = kf2(t, [[tq - 0.1, [-112, -176]], [tq + 0.15, [-168, -260]], [tq + 0.4, [-196, -330], EZ.over]]), maoR = kf2(t, [[tq - 0.05, [112, -176]], [tq + 0.2, [168, -260]], [tq + 0.45, [196, -330], EZ.over]]);
    s += fig({ x: 960, y: 1420, s: 2.15, c: PILATOS, t, noShadow: true, tilt: lerp(3, -7, vira), hx: lerp(0, -8, vira),
      face: { look: [lerp(0.7, -0.85, vira), lerp(0.2, -0.2, vira)], blink: piscar(t, 1.4), open: falaEntre(t, tq + 0.08, fim(29)), brow: [[lerp(-0.4, 0.1, vira), lerp(0.5, 0.45, vira)], [lerp(-0.4, -0.3, vira), 0.6]], lid: 0.28 * vira, curve: -0.3, smirk: 0.35 * vira, mw: 24 },
      armL: { to: maoL, hand: 'open' }, armR: { to: maoR, hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.que, T.saiu));
    return out(olhar(s, lerp(1000, 950, k), lerp(560, 500, k), zl(k, 1.0, 1.16)), { vig: 1.4 });
  }
  // ================================================================ 30. "E saiu logo em seguida."
  // Pilatos vira e sai pela esquerda; a câmera fica em Jesus, sozinho na luz da janela, e se afasta
  function scSaiu(t) {
    let s = sala(t);
    const u = prog(t, T.saiu, T.fora - 0.1), xP = lerp(720, -260, E.in(u) * 0.4 + u * 0.6);
    s += fig({ x: xP, y: 1060, s: 1.0, c: PILATOS, t, flip: true, walk: u < 1 ? u * 18 : null, face: { look: [0.8, 0], blink: piscar(t, 0.3), brow: [[0.3, 0.2], [0.3, 0.2]], curve: -0.3 } }).tudo;
    s += jesusPreso({ x: 1300, y: 1060, s: 1.0, t, face: calmo(t, 0.9, { look: [-0.7, 0.2] }) }).tudo;
    const k = E.inOut(prog(t, T.saiu, T.fora));
    return out(olhar(s, lerp(1000, 1210, k), lerp(620, 580, k), zl(k, 1.2, 0.98)), { vig: 1.3 + 0.3 * k });
  }

  // ================================================================ 31. "Lá fora, ele disse: 'Não acho nele motivo algum de acusação.'" (João 18:38)
  // (a) no estrado, as mãos abertas para a praça; os turbantes dos sacerdotes embaixo, de costas para a câmera
  function scLaFora(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const a = pw(31, 'não', -0.05), abre = E.inOut(prog(t, a - 0.3, a + 0.25));
    const maoL = [lerp(-112, -186, abre), lerp(-176, -262, abre)], maoR = [lerp(112, 186, abre), lerp(-176, -262, abre)];
    s += fig({ x: 960, y: 622, s: 0.62, c: PILATOS, t, face: { look: [0, 0.7], blink: piscar(t, 0.6), open: falaEntre(t, a, fim(31)), brow: [[-0.2, 0.4], [-0.2, 0.4]], curve: -0.15, mw: 24 },
      armL: { to: maoL, hand: 'open' }, armR: { to: maoR, hand: 'open' } }).tudo;
    [[360, 0, false], [600, 1, false], [1320, 2, true], [1560, 3, true]].forEach(([x, i, fl], j) => { s += fig({ x, y: 1000 + (j % 2) * 14, s: 0.7, c: SACERDOTE(i), t, flip: fl, face: bravo(t, j + 0.5, 0.8, { look: [0.5, -0.8] }) }).tudo; });
    const k = E.inOut(prog(t, T.fora, T.reage));
    return out(olhar(s, 960, lerp(560, 500, k), zl(k, 1.08, 1.4)), { vig: 1.15 });
  }
  // (b) os sacerdotes reagem: o rosto fecha, um balança a cabeça
  function scReage(t) {
    let s = desfoca(olhar(pretorioFora(t, { hora: 'dia' }), 960, 420, 1.5), 'jzBlur7');
    const nega = Math.sin((t - T.reage) * 9) * 7 * prog(t, T.reage + 0.2, T.reage + 0.5);
    [[560, 2, 1.7, false], [1100, 0, 1.9, true], [1580, 3, 1.6, true]].forEach(([x, i, k, fl], j) => {
      s += fig({ x, y: 1330 + j * 20, s: k, c: SACERDOTE(i), t, flip: fl, noShadow: true, tilt: j === 1 ? nega : 0,
        face: bravo(t, j + 0.9, 1.1, { look: [fl ? 0.4 : 0.4, -0.5], curve: -0.5 }), armL: { to: [-112, -160], hand: 'fist' }, armR: { to: [112, -160], hand: 'fist' } }).tudo;
    });
    const k = E.inOut(prog(t, T.reage, T.fim));
    return out(olhar(s, 1080, lerp(540, 520, k), zl(k, 1.02, 1.14)), { vig: 1.35 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.card, b: T.sai, f: scCartao, ref: null, cut: true },
    { a: T.sai, b: T.levem, f: scSai, ref: [[T.sai, 'João 18:29']], cut: true },
    { a: T.levem, b: T.morte, f: scLevem, ref: [[T.levem, 'João 18:31']], cut: true },
    { a: T.morte, b: T.entra, f: scMorte, ref: null, cut: true },
    { a: T.entra, b: T.chama, f: scEntra, ref: [[seg(25), 'João 18:33']], cut: true },
    { a: T.chama, b: T.rei, f: scChama, ref: null, cut: true },
    { a: T.rei, b: T.reino, f: scRei, ref: null, cut: true },
    { a: T.reino, b: T.verd, f: scReino, ref: [[seg(27), 'João 18:36']], cut: true },
    { a: T.verd, b: T.que, f: scVerdade, ref: [[seg(28), 'João 18:37']], cut: true },
    { a: T.que, b: T.saiu, f: scQueE, ref: [[seg(29), 'João 18:38']], cut: true },
    { a: T.saiu, b: T.fora, f: scSaiu, ref: null, cut: true },
    { a: T.fora, b: T.reage, f: scLaFora, ref: null, cut: true },
    { a: T.reage, b: T.fim, f: scReage, ref: null, cut: true },
  ];
  const som = [
    [T.card + 0.3, 'marca', 0.5], [T.card + 0.3, 'tambor', 0.45],
    [T.sai, 'whoosh2', 0.3], [T.sai, 'passos_b', 0.35, 1.1], [T.sai, 'multidao', 0.15, T.levem - T.sai],
    [pw(23, 'levemno', -0.05), 'pano', 0.35], [pw(23, 'conforme', -0.1), 'pano', 0.25],
    [T.morte, 'whoosh2', 0.3], [pw(24, 'morte', -0.5), 'coracao', 0.35], [pw(24, 'morte', -0.05), 'baque', 0.55],
    [T.entra, 'passos_b', 0.4, T.chama - T.entra - 0.2], [T.chama - 0.4, 'porta', 0.4],
    [T.chama, 'passos_b', 0.35, T.rei - T.chama],
    [T.rei, 'whoosh2', 0.25], [T.reino + 0.2, 'sino_grave', 0.25],
    [T.que, 'whoosh2', 0.25], [pw(29, 'que', -0.1), 'pano', 0.3],
    [T.saiu, 'passos_b', 0.4, T.fora - T.saiu - 0.1], [T.fora - 0.25, 'porta', 0.35],
    [T.fora, 'multidao', 0.2, T.fim - T.fora], [pw(31, 'não', -0.3), 'pano', 0.3],
    [T.reage, 'whoosh2', 0.3], [T.reage + 0.2, 'clamor', 0.25, T.fim - T.reage - 0.2],
  ];
  return { cenas, som };
})();
