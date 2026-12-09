// Bloco 6: o 4º momento, "a porta" (parte 6 do roteiro, frases 61 a 69), de LIMITES[5] a LIMITES[6].
// João 18:15-17: Pedro segue de longe até a casa do sumo sacerdote; o outro discípulo, conhecido do sumo sacerdote,
// entra com Jesus; Pedro fica do lado de fora da porta; o discípulo volta, fala com a moça da porta e Pedro entra; ela
// pergunta e ele responde "Não sou". O contraste: um soldado enorme (não foi ele) e a moça pequena com a lamparina.
const BLOCO_6 = (() => {
  const T0 = LIMITES[5], T1 = LIMITES[6];
  const T = {
    mas: pw(61, 'mas'), embora: pw(61, 'embora'),
    seguiu: pw(62, 'seguiu'), longe: pw(62, 'longe'), casa: pw(62, 'casa'),
    outro: pw(63, 'outro'), conhecido: pw(63, 'conhecido'), entrou: pw(63, 'entrou'), patio: pw(63, 'pátio'),
    ficou: pw(64, 'ficou'), fora: pw(64, 'fora'), porta64: pw(64, 'porta'),
    voltou: pw(65, 'voltou'), falou: pw(65, 'falou'), moca65: pw(65, 'moça'), fez: pw(65, 'fez'), entrar: pw(65, 'entrar'),
    perguntou: pw(66, 'perguntou'), voce: pw(66, 'você'), homem66: pw(66, 'homem'),
    nao67: pw(67, 'não'), sou: pw(67, 'sou'),
    primeira: pw(68, 'primeira'), nao68: pw(68, 'não'), soldado: pw(68, 'soldado'),
    moca69: pw(69, 'moça'), cuidava: pw(69, 'cuidava'), porta69: pw(69, 'porta'),
  };
  const C = { espia: T.mas - 0.1 };
  const PX = 960;                                                         // a porta
  const fio = (t) => ciscos(t, -200, -100, 2300, 1200, 14, 61, '#DDE4FF');
  // quem entra pela porta, de costas. Até t1 anda na frente do muro, de (x0, 1120) em escala k0 até a soleira (PX + dx,
  // 866) em 0,56 (o tamanho de quem está na porta); depois passa pelo vão (atrás do batente e da folha, recortado no vão)
  // e some lá dentro. Devolve { frente, dentro }: dentro vai entre o fundo e a frente da fachada.
  const VAO = `M ${PX - 100} 900 L ${PX - 100} 400 Q ${PX} 310 ${PX + 100} 400 L ${PX + 100} 900 Z`;
  function entra(t, t0, t1, x0, dx, k0, c, i) {
    const r = { frente: '', dentro: '' };
    if (t < t0 - 0.05 || t > t1 + 0.8) return r;
    const u = E.inOut(prog(t, t0, t1)), v = prog(t, t1, t1 + 0.8), some = 1 - prog(t, t1 + 0.35, t1 + 0.8);
    const x = v > 0 ? lerp(PX + dx, PX + dx * 0.4, v) : lerp(x0, PX + dx, u), y = v > 0 ? lerp(866, 846, v) : lerp(1120, 866, u), s = v > 0 ? lerp(0.56, 0.48, v) : lerp(k0, 0.56, u);
    const g = costas({ x, y, s, c, t, noShadow: true, walk: (t - t0) * 7 + i, armL: { to: [-100, -140] }, armR: { to: [100, -140] }, luz: [0, 0] }).tudo;
    r.y = y; if (v <= 0) r.frente = g;
    else { const id = 'pnVao' + (UID++); r.dentro = `<clipPath id="${id}"><path d="${VAO}"/></clipPath><g clip-path="url(#${id})">${OP(some, g)}</g>`; }
    return r;
  }
  // a moça da porta com a lamparina na mão direita (João 18:17)
  const comLamp = (t, k = 0.55) => (x, y) => lamparina(x - 8, y + 18, k, t);

  const scCartao = (t) => momento(t, T0, 4, 'A PORTA');

  // ---------------------------------------------------------------- 61. "...mas não foi embora."
  // No olival, atrás de um tronco: Pedro espia as tochas indo embora com Jesus, ao longe, e sai de trás da árvore.
  function scEspia(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[1500, 650, 0.8], [1900, 640, 0.9]] });
    let s = chao;
    const anda = (t - C.espia) * 40;
    for (let i = 0; i < 6; i++) { const x = 1250 + i * 70 + anda; s += i === 3 ? fig({ x, y: 660, s: 0.24, c: JESUS, t, noShadow: true, walk: t * 7 }).tudo : guardaTocha(x, 662, 0.26, t, i); }
    const sai = E.inOut(prog(t, T.embora - 0.3, T.embora + 0.4));
    const P = figPedro({ x: lerp(560, 700, sai), y: 1120, s: 1.15, c: PEDRO, t, noShadow: true, lean: lerp(10, 2, sai), bob: resp(t) * 3,
      face: caraPedro(t, { look: [0.95, -0.05], lid: 0.15, brow: [[-0.6, 0.4], [-0.6, 0.4]] }), armL: { to: [-100, -150] }, armR: { to: L2([150, -300], [104, -140], sai), hand: 'mitt' } });
    s += sil(P.tudo, { op: 0.35, rim: 'pnRimF', dx: 5, dy: -3 });
    // o tronco da oliveira na frente
    s += `<path d="M 330 1300 C 360 1000 300 700 380 380 C 400 260 360 120 420 -100 L 600 -100 C 560 120 600 300 560 420 C 500 700 560 1000 520 1300 Z" fill="#2A221C" ${stk(7, '#0A0C0A')}/>` +
      `<path d="M 400 1200 C 420 900 380 640 440 420 M 500 300 C 470 200 520 100 500 -40" fill="none" stroke="#3E3228" stroke-width="10" stroke-linecap="round"/>`;
    s += fio(t);
    const [cx, cy, z] = cmv(t, C.espia, at(62), [900, 560, 1.18], [820, 600, 1.3]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 62. "Seguiu Jesus de longe até a casa do sumo sacerdote."
  // Plano geral: a cidade no alto à direita, as tochas subindo para a casa; Pedro, de costas, bem atrás, encolhido.
  function scSegue(t) {
    const { fundo, chao } = getsemani(t, { y: 700, luaX: 300, arvores: [[-150, 1000, 2.6]] });
    let f = sil(city(1560, 640, 1.15, t), { op: 0.82, rim: 'pnRimF', dx: -5, dy: -4 }) + [[1480, 520], [1600, 470], [1680, 540]].map(([x, y]) => `<rect x="${x}" y="${y}" width="20" height="26" rx="4" fill="#F2B460"/>`).join('');
    f += brilho(1560, 560, 300, 0.5, 'pnLuzQ');
    let s = chao + `<path d="M 300 1300 C 700 1000 1100 840 1500 700" fill="none" stroke="#2A3426" stroke-width="90" stroke-linecap="round" opacity="0.8"/>`;
    const u0 = prog(t, at(62), at(63) + 1);
    for (let i = 0; i < 5; i++) { const u = clamp(0.55 + u0 * 0.45 + i * 0.05), x = lerp(300, 1500, u), y = lerp(1300, 700, Math.pow(u, 0.7)), k = lerp(0.6, 0.18, u); s += i === 2 ? fig({ x, y, s: k * 0.92, c: JESUS, t, noShadow: true, walk: t * 7 }).tudo : guardaTocha(x, y, k, t, i); }
    const pu = prog(t, at(62), at(63)), anda = t * 5;
    const P = costas({ x: lerp(380, 560, pu), y: lerp(1260, 1180, pu), s: 1.05, c: PEDRO, t, noShadow: true, walk: anda, lean: 8, bob: -10, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [-1, 0.25] });
    s += sil(P.tudo, { op: 0.55, rim: 'pnRimF', dx: -5, dy: -3 });
    s += fio(t);
    const [cx, cy, z] = cmv(t, at(62) + 0.1, T.casa + 0.6, [760, 700, 1.25], [1180, 600, 1.08]);
    return O_(V2(fundo, f + s, cx, cy, z + 0.04 * prog(t, T.casa, at(63)), 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 63. o outro discípulo entra com Jesus no pátio
  function scEntram(t) {
    const { fundo, frente } = fachada(t, { px: PX, abre: 1 });
    // Jesus entre dois guardas, e o outro discípulo atrás
    const W = [entra(t, at(63) - 0.6, at(63) + 2.2, 1300, 20, 1.05, GUARDA(1), 0), entra(t, at(63) - 0.2, at(63) + 2.6, 1050, 0, 1.05, JESUS, 1),
      entra(t, at(63) + 0.1, at(63) + 3.0, 800, -20, 1.05, GUARDA(2), 2), entra(t, T.conhecido - 0.2, T.patio + 0.4, 1320, 0, 0.92, OUTRO, 3)];
    let s = fundo + W.map((w) => w.dentro).join('') + frente;
    // a moça que cuida da porta (João 18:16-17), com a lamparina, encostada no muro ao lado do vão: em "conhecido" acena
    // com a cabeça para o discípulo (é a mesma moça que depois deixa Pedro entrar e pergunta)
    const ac = pulso(t, T.conhecido + 0.2, 0.7);
    s += fig({ x: PX + 185, y: 868, s: 0.5, c: CRIADA, t, flip: true, noShadow: true, tilt: 8 * ac, bob: resp(t, 2) * 2,
      face: { look: [-0.6, 0.3], blink: piscar(t, 5), curve: 0.2 * ac }, armR: { to: [120, -200], hand: 'mitt', prop: comLamp(t, 0.6) }, armL: { to: [-100, -140] } }).tudo;
    // quem anda na frente do muro passa na frente dela
    s += W.slice().sort((a, b) => (a.y || 0) - (b.y || 0)).map((w) => w.frente).join('');
    // Pedro, longe, na quina do muro, em sombra
    const P = figPedro({ x: 360, y: 1010, s: 0.8, c: PEDRO, t, noShadow: true, lean: 6, face: caraPedro(t, { look: [0.95, 0] }), armL: { to: [-100, -150] }, armR: { to: [100, -150] } });
    s += sil(P.tudo, { op: 0.7, rim: 'pnRimQ', dx: 5, dy: -3 });
    const [cx, cy, z] = cmv(t, at(63), T.entrou, [960, 640, 1.2], [1030, 620, 1.25]);
    return O_(V2('', s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 64. "E Pedro ficou do lado de fora da porta."
  function scFora(t) {
    const fecha = 1 - E.inOut(prog(t, at(64) + 0.05, at(64) + 0.55));
    const { fundo, frente } = fachada(t, { px: PX, abre: fecha, luz: 0.6 });
    let s = fundo + frente;
    const frio = prog(t, T.fora - 0.3, T.porta64 + 0.6), arrep = Math.sin(t * 40) * pulso(t, T.fora, 0.5) * 3;
    const P = costas({ x: 900 + arrep, y: 1230, s: 1.35, c: PEDRO, t, noShadow: true, tilt: -3 + 6 * frio, bob: resp(t) * 3, squash: 0.015 * resp(t),
      armL: { to: L2([-100, -150], [40, -250], frio), hand: 'mitt', back: frio > 0.5 }, armR: { to: L2([100, -150], [-40, -240], frio), hand: 'mitt', back: frio > 0.5 }, luz: [0, 0] });
    s += sil(P.tudo, { op: 0.6, rim: 'pnRimQ', dx: 0, dy: -6 });
    // o bafo de frio
    const b = ((t - at(64)) * 0.6) % 1;
    s += `<ellipse cx="${f1(960 + 60 * b)}" cy="${f1(700 - 80 * b)}" rx="${f1(30 + 50 * b)}" ry="${f1(16 + 26 * b)}" fill="#DDE4FF" opacity="${r3(0.25 * (1 - b) * frio)}"/>`;
    s += fio(t) + escurece(0.18 * frio, '#0A1430');
    const [cx, cy, z] = cmv(t, at(64), at(65), [960, 640, 1.45], [960, 620, 1.05]);
    return O_(olhar(s, cx, cy, z), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 65. o discípulo volta, fala com a moça, Pedro entra
  function scVolta(t) {
    const abre = E.inOut(prog(t, T.voltou - 0.35, T.voltou + 0.15));
    const { fundo, frente } = fachada(t, { px: PX, abre, luz: 0.6 + 0.4 * abre });
    let s = fundo;
    const fala = prog(t, T.falou - 0.1, T.fez), chama = E.out(prog(t, T.fez - 0.2, T.entrar - 0.1));
    // o discípulo e a moça, no vão da porta
    if (abre > 0.3) {
      s += OP(clamp((abre - 0.3) * 3), fig({ x: PX - 40, y: 866, s: 0.56, c: OUTRO, t, flip: fala > 0 && chama < 0.5, noShadow: true,
        face: { look: chama > 0.5 ? [-0.3, 0.4] : [fala > 0 ? 0.8 : -0.3, 0.2], blink: piscar(t, 3), curve: 0.15, open: 0.3 * bocaDe(t, 65) },
        armR: { to: L2([104, -140], [180, -260], fala * (1 - chama)), hand: 'open' }, armL: { to: L2([-100, -140], [-200, -250], chama), hand: 'open' } }).tudo);
      s += OP(clamp((abre - 0.5) * 3), fig({ x: PX + 50, y: 870, s: 0.5, c: CRIADA, t, flip: true, noShadow: true, tilt: 6 * Math.sin((t - T.moca65) * 6) * pulso(t, T.moca65 + 0.4, 1.0),
        face: { look: [-0.5, 0.3], blink: piscar(t, 4), curve: 0 }, armR: { to: [120, -200], hand: 'mitt', prop: comLamp(t, 0.6) }, armL: { to: [-100, -140] } }).tudo);
    }
    s += frente;
    // Pedro de costas, na frente: em "entrar" anda até a porta
    const vai = prog(t, T.entrar - 0.1, T1 + 3);
    const P = costas({ x: lerp(600, 900, E.inOut(vai)), y: lerp(1250, 1060, vai), s: lerp(1.3, 1.0, vai), c: PEDRO, t, noShadow: true, walk: vai > 0 ? (t - T.entrar) * 7 : null, bob: resp(t) * 3, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [0.3, 0.4 * abre] });
    s += sil(P.tudo, { op: 0.5, rim: 'pnRimQ', dx: 0, dy: -6 });
    const [cx, cy, z] = cmv(t, at(65), T.falou, [880, 680, 1.15], [960, 640, 1.4]);
    return O_(olhar(s, cx, cy, z + 0.06 * prog(t, T.falou, at(66))), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 66. ela pergunta (por cima do ombro de Pedro)
  function scPergunta(t) {
    const { fundo, frente } = fachada(t, { px: PX, abre: 1 });
    let s = olhar(fundo + frente, PX, 640, 2.2);
    const olha = E.out(prog(t, T.perguntou - 0.3, T.perguntou + 0.2));
    const o = { x: 1150, y: 1090, s: 1.3, c: CRIADA, t, flip: true, noShadow: true, lean: -6 * olha, bob: resp(t, 2) * 2,
      face: { look: [-0.8, 0.05], blink: piscar(t, 4), lid: 0.35 * olha, brow: [[0.5 * olha, 0.15], [-0.2, 0.3]], curve: -0.15, mw: 20, open: 0.32 * bocaDe(t, 66) },
      armR: { to: L2([125, -165], [178, -195], olha), hand: 'mitt', prop: comLamp(t, 0.9) }, armL: { to: [-100, -150] } };
    s += fig(o).tudo + calor(1000, 560, 380, 0.5);
    // o ombro e a nuca de Pedro, cortados na borda esquerda
    s += sil(costas({ x: 350, y: 1560, s: 1.9, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.6] }).tudo, { op: 0.75, rim: 'pnRimQ', dx: 8, dy: -4 });
    const [cx, cy, z] = cmv(t, at(66), at(67), [960, 560, 1.0], [1020, 540, 1.12]);
    return O_(olhar(s, cx, cy, z + empurra(t, T.voce, 0.04)), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 67. "E Pedro respondeu: Não sou."
  function scNaoSou(t) {
    const { fundo, frente } = fachada(t, { px: PX, abre: 1 });
    let s = olhar(fundo + frente, PX - 300, 560, 2.6) + escurece(0.3);
    const nega = E.out(prog(t, T.nao67 - 0.2, T.nao67 + 0.15)), bal = nega * Math.sin((t - T.nao67) * 9) * (1 - prog(t, T.sou + 0.1, T.sou + 0.6));
    const o = { x: 920, y: 1200, s: 1.45, c: PEDRO, t, noShadow: true, tilt: -2 + 6 * bal, hx: 6 * bal, lean: -3 * nega, bob: resp(t) * 3,
      face: caraPedro(t, { look: [0.6, 0.2], wide: 0.3 * nega, brow: [[-0.7, 0.55], [-0.7, 0.55]], open: 0.35 * bocaDe(t, 67) }),
      armL: { to: L2([-100, -140], [-190, -290], nega), hand: 'open' }, armR: { to: L2([104, -140], [190, -290], nega), hand: 'open' } };
    s += figPedro(o).tudo + calor(1200, 520, 420, 0.5);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, at(67), at(68)))) + empurra(t, T.nao67, 0.05);
    return O_(olhar(s, 940, 540, z, ...tremor(t, T.nao67, 6, 0.3)), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 68. "A primeira negação não foi pra um soldado."
  // De baixo para cima: um soldado enorme, de lança. Em "não", ele vira silhueta e a câmera recua.
  function scSoldado(t) {
    const fundo = noiteCruz(t, { cx: 520, cy: 330, cs: 0.5, lado: 1 });
    let s = muroPatio(t, { y: 900, topo: 640, fx: 960, porta: null, luz: 0.6 });
    const apaga = E.inOut(prog(t, T.nao68 - 0.1, T.soldado + 0.3));
    const o = { x: 1180, y: 1420, s: 2.0, c: SOLDADO, t, noShadow: true, bob: resp(t, 1) * 2,
      face: { look: [-0.4, 0.5], blink: piscar(t, 6), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3, mw: 22 }, armR: { to: [130, -170], hand: 'fist', prop: (x, y) => lanca(x, y) }, armL: { to: [-100, -150] } };
    s += sil(fig(o).tudo, { op: 0.15 + 0.85 * apaga, rim: 'pnRimQ', dx: -7, dy: -4 }) + calor(1100, 500, 400, 0.4 * (1 - apaga));
    const [cx, cy, z] = cmv(t, at(68), T.nao68, [1120, 795, 1.25], [1080, 600, 1.0]);                   // o capacete inteiro no quadro
    return O_(V2(fundo, s, cx, cy, z - 0.06 * apaga, 0, 0, 0.3), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 69. "Foi pra uma moça que cuidava da porta."
  // A moça pequena, com a lamparina, na porta; a câmera recua e mostra Pedro, grande, ao lado dela.
  function scMoca(t) {
    const { fundo, frente } = fachada(t, { px: PX, abre: 1 });
    let s = fundo + frente;
    s += fig({ x: PX + 20, y: 880, s: 0.55, c: CRIADA, t, flip: true, noShadow: true, bob: resp(t, 2) * 2,
      face: { look: [-0.7, -0.2], blink: piscar(t, 4), lid: 0.2, curve: -0.1 }, armR: { to: [120, -200], hand: 'mitt', prop: comLamp(t, 0.6) }, armL: { to: [-100, -140] } }).tudo;
    s += sil(costas({ x: 620, y: 1290, s: 1.4, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.5] }).tudo, { op: 0.6, rim: 'pnRimQ', dx: 6, dy: -4 });
    const [cx, cy, z] = cmv(t, at(69), T.porta69 + 0.2, [PX + 20, 700, 2.1], [800, 640, 1.08]);
    return O_(olhar(s, cx, cy, z), { vig: 1.5 });
  }

  const cenas = [
    { a: T0, b: C.espia, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.espia, b: at(62), f: scEspia, ref: null, cut: true },
    { a: at(62), b: at(63), f: scSegue, ref: [[seg(62), 'Mateus 26:58']], cut: true },
    { a: at(63), b: at(64), f: scEntram, ref: [[seg(63), 'João 18:15']], cut: true },
    { a: at(64), b: at(65), f: scFora, ref: [[seg(64), 'João 18:16']], cut: true },
    { a: at(65), b: at(66), f: scVolta, ref: null, cut: true },
    { a: at(66), b: at(67), f: scPergunta, ref: [[seg(66), 'João 18:17']], cut: true },
    { a: at(67), b: at(68), f: scNaoSou, ref: null, cut: true },
    { a: at(68), b: at(69), f: scSoldado, ref: null, cut: true },
    { a: at(69), b: T1, f: scMoca, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5],
    [C.espia - 0.1, 'whoosh2', 0.3], [C.espia, 'folhas', 0.2, at(62) - C.espia], [C.espia, 'tocha', 0.12, at(63) - C.espia], [T.embora - 0.2, 'pano', 0.3],
    [at(62) - 0.1, 'whoosh2', 0.28], [at(62), 'vento_a', 0.18, at(63) - at(62)], [at(62) + 0.2, 'passos_terra', 0.25],
    [at(63) - 0.1, 'whoosh2', 0.28], [at(63), 'passos_b', 0.3], [at(63), 'tocha', 0.25, at(64) - at(63)], [T.conhecido + 0.2, 'pano', 0.22],
    [at(64) + 0.05, 'porta', 0.55], [at(64) + 0.55, 'baque', 0.4], [at(64), 'vento_a', 0.3, at(65) - at(64)], [T.fora, 'pano', 0.25],
    [T.voltou - 0.35, 'porta', 0.45], [T.falou, 'pano', 0.2], [T.entrar, 'passos_terra', 0.3],
    [at(66) - 0.1, 'whoosh2', 0.3], [at(66), 'fogo', 0.15, at(68) - at(66)],
    [at(67) - 0.1, 'whoosh2', 0.3], [T.nao67, 'baque', 0.42],
    [at(68) - 0.1, 'whoosh2', 0.3], [at(68) + 0.1, 'tambor', 0.4], [T.nao68, 'sugada', 0.3],
    [at(69) - 0.1, 'whoosh2', 0.35], [T.moca69, 'tique', 0.3], [at(69), 'brisa', 0.2, T1 - at(69)],
  ];
  return { cenas, som };
})();
