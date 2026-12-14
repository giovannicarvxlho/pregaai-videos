// Bloco 8: a pausa rápida, com a chamada do app (parte 8 do roteiro), de LIMITES[7] a LIMITES[8].
// Mesmo desenho da pausa do Pedro e da Nova Jerusalém: a última cena do bloco 7 congela em sépia com o sinal de pausa; a
// pessoa de hoje, na sala, olha a Bíblia, coça a cabeça e tira o celular; o celular de perto, com o app montando o plano
// (sem teclado e sem dedo); o símbolo de link; de volta ao céu escuro, o livro com quatro selos rompidos e três inteiros:
// os três pulsam em "três"; em "último" o sétimo brilha e a câmera vai até ele.
const BLOCO_8 = (() => {
  const L = (j) => PARTS[7] + j;
  const T0 = LIMITES[7], T1 = LIMITES[8];
  const TAPP = pw(L(1), 'aplicativo') - 0.2;
  const T = {
    sabe: pw(L(1), 'sabe'), comecar: pw(L(1), 'começar'), plano: pw(L(1), 'plano'), link: pw(L(2), 'link'),
    tres: pw(L(3), 'três'), selos: pw(L(3), 'selos'), ultimo: pw(L(3), 'último'), estranho: pw(L(3), 'estranho'),
  };

  // ---------------------------------------------------------------- j0. "Mas antes, uma pausa rápida."
  // Sem o bloco 7 (revisão do bloco sozinho), congela o livro selado no céu escuro no lugar.
  function neutro(t) {
    return QC(olhar(ceuApoc(t, { luz: [960, 470, 700, 0.5] }) + livroSelado(960, 470, 1.1, t, { rompidos: 4, brilho: 0.4 }), 960, 500, 1.0), { vig: 1.2 });
  }
  function scPausa(t) {
    const congela = typeof BLOCO_7 === 'undefined' ? null : BLOCO_7.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    const z = 1 + 0.035 * E.inOut(prog(t, T0, at(L(1))));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- j1. "Se você quer ler a Bíblia todo dia..." e o app
  // Na sala, a pessoa olha a Bíblia fechada no sofá, coça a cabeça em "não sabe por onde começar" e tira o celular.
  function biblia(x, y, s) {
    return G(x, y, s, `<rect x="-90" y="-26" width="180" height="52" rx="8" fill="#5A2E2A" ${stk(6)}/><rect x="-80" y="-18" width="160" height="10" fill="#EFE6D2"/><path d="M -10 -24 L -10 26 M 10 -24 L 10 26" stroke="#C9A45A" stroke-width="5"/>`);
  }
  function scSofa(t) {
    const tc = T.comecar, ts = T.sabe, coca = E.inOut(prog(t, ts - 0.45, ts + 0.1)) * (1 - E.inOut(prog(t, tc - 0.3, tc + 0.1)));
    const tira = E.inOut(prog(t, tc + 0.05, tc + 0.55));
    let s = salaHoje(t) + biblia(1290, 652, 0.9);
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)];
    s += fig({ x: 1000, y: 880, s: 1.05, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: tira > 0.3 ? [lerp(0.6, 0.15, tira), lerp(0.4, 1, tira)] : [0.85, 0.55], lid: 0.2 * tira, curve: lerp(-0.25, 0.15, tira), brow: tira > 0.3 ? [[-0.2, 0.3], [-0.2, 0.3]] : [[0.4, 0.5], [-0.3, 0.2]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: tira > 0.05 ? (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) : null },
      armL: { to: coca < 0.5 ? L2([-70, -200], [-175, -330], coca * 2) : L2([-175, -330], [-112, -470], coca * 2 - 1), hand: 'mitt', front: true } }).tudo;
    return O_(cam(s, 1020, 560, 1.12 + 0.1 * prog(t, at(L(1)), TAPP)), { vig: 0.9 });
  }
  // o celular de perto: o app monta o plano; empurrão curto em "plano"
  function scTela(t) {
    const bate = pulso(t, T.plano, 0.5);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, TAPP + 0.1));
    return O_(cam(s, 960, 470, 1 + 0.05 * prog(t, TAPP, at(L(2))) + 0.03 * bate), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- j2. "O link tá na descrição."
  // O celular vai para a esquerda e o símbolo de link entra à direita, pulsando em "link".
  function scLink(t) {
    const t0 = at(L(2)), vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.2, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.6, t0 + 0.85));
    const bate = pulso(t, T.link, 0.4);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 640, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, TAPP + 0.1));
    if (lk > 0.01) s += brilho(1370, 470, 380, 0.55 * clamp(lk)) + G(1370, 470, lk * pulsa * (1 + 0.08 * bate), elos(clamp(lk * 2)));
    return O_(cam(s, 960, 520, 1.05 - 0.04 * E.out(prog(t, t0, at(L(3))))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- j3. "Agora faltam três selos. E o último é o mais estranho do livro."
  // De volta ao céu escuro: o livro com quatro selos rompidos e três inteiros. Em "três" os três inteiros pulsam um atrás
  // do outro; em "último" o sétimo acende (anel de luz) e a câmera vai até ele; em "estranho" um tremor leve.
  const BX = 960, BY = 470, BS = 1.55, sx_ = (i) => BX + (-270 + i * 90) * BS;
  function scFaltam(t) {
    const t0 = at(L(3));
    let s = ceuApoc(t, { cor: '#3A2A5A', nevoa: 0.55, seed: 88, luz: [BX, BY, 900, 0.45] });
    const ac = E.out(prog(t, T.ultimo - 0.1, T.ultimo + 0.3));
    s += livroSelado(BX, BY, BS, t, { rompidos: 4, brilho: 0.3, aceso: ac > 0.05 ? 6 : undefined });
    for (let i = 4; i < 7; i++) {
      const b = pulso(t, T.tres + (i - 4) * 0.14, 0.4);
      if (b > 0.01) s += brilho(sx_(i), BY, 130, 0.6 * b, 'jzGlowW');
    }
    if (ac > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(sx_(6), BY, 260, (0.45 + 0.15 * Math.sin(t * 6)) * ac, 'jzGlowW')}</g>`;
    const p = E.inOut(prog(t, T.ultimo - 0.2, T.ultimo + 0.7));
    const z = lerp(1.0, 1.9, p) + 0.04 * prog(t, t0, T.ultimo) + empurra(t, T.estranho, 0.05), cx = lerp(BX, sx_(6) - 40, p);
    const [tx, ty] = tremor(t, T.estranho + 0.02, 7, 0.35);
    return QC(olhar(s, cx, BY + 20, z, tx, ty), { vig: 1.35 });
  }

  const cenas = [
    { a: T0, b: at(L(1)), f: scPausa, ref: null, cut: true },
    { a: at(L(1)), b: TAPP, f: scSofa, ref: null, cut: true },
    { a: TAPP, b: at(L(2)), f: scTela, ref: null, cut: true },
    { a: at(L(2)), b: at(L(3)), f: scLink, ref: null },
    { a: at(L(3)), b: T1, f: scFaltam, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [at(L(1)) + 0.1, 'whoosh2', 0.25], [T.sabe - 0.3, 'pano', 0.3], [T.comecar + 0.1, 'pano', 0.35], [T.comecar + 0.5, 'toque', 0.4],
    [TAPP, 'whoosh2', 0.35], [TAPP + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [TAPP + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(L(2)) + 0.05, 'whoosh2', 0.3], [at(L(2)) + 0.25, 'toque', 0.45],
    [at(L(3)) + 0.05, 'whoosh2', 0.3], ...[4, 5, 6].map((i) => [T.tres + (i - 4) * 0.14, 'toque', 0.24]),
    [T.ultimo - 0.1, 'whoosh2', 0.35], [T.ultimo + 0.05, 'sino_grave', 0.4], [T.estranho, 'tambor', 0.4],
  ];
  return { cenas, som };
})();
