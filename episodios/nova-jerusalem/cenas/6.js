// Bloco 6: a pausa rápida, com a chamada do app (parte 6 do roteiro, frases 38 a 43), de LIMITES[5] a LIMITES[6].
// Mesmo desenho da pausa do Pedro: a última cena do bloco 5 congela em sépia com o sinal de pausa; a pessoa de hoje, na
// sala, olha a Bíblia, coça a cabeça e tira o celular; o celular de perto, com o app montando o plano; o celular vai
// para o lado e os dois selos das lojas entram (App Store primeiro), com as linhas de marca; o símbolo de link; os cinco
// selos numa fila: 1, 2 e 3 acesos, 4 e 5 tracejados pulsando em "duas"; o 5º cresce em "última" e bate em "templo".
const BLOCO_6 = (() => {
  const T0 = LIMITES[5], T1 = LIMITES[6];
  const T39 = pw(39, 'aplicativo') - 0.2;
  const T = {
    sabe: pw(39, 'sabe'), comecar: pw(39, 'começar'), pregaai: pw(39, 'pregaai'), plano: pw(39, 'plano'),
    iphone: pw(40, 'iphone'), android: pw(40, 'android'), link: pw(41, 'link'),
    duas: pw(42, 'duas'), ultima: pw(43, 'última'), joao: pw(43, 'joão'), templo: pw(43, 'templo'),
  };

  // ---------------------------------------------------------------- 38. "Mas antes, uma pausa rápida."
  // Sem o bloco 5 (revisão do bloco sozinho), congela uma cidade de dia no lugar.
  function neutro(t) {
    return NJ(olhar(ceuDia(t, { raios: 0.6 }) + cidade(960, 820, 480, t, {}), 960, 520, 1.0), { vig: 1.0 });
  }
  function scPausa(t) {
    const congela = typeof BLOCO_5 === 'undefined' ? null : BLOCO_5.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    const z = 1 + 0.035 * E.inOut(prog(t, T0, at(39)));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- 39. "Se você quer ler a Bíblia todo dia..." e o app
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
    return O_(cam(s, 1020, 560, 1.12 + 0.1 * prog(t, at(39), T39)), { vig: 0.9 });
  }
  // o celular de perto: o app monta o plano; empurrão curto em "plano"
  function scTela(t) {
    const bate = pulso(t, T.plano, 0.5);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T39 + 0.1));
    return O_(cam(s, 960, 470, 1 + 0.05 * prog(t, T39, at(40)) + 0.03 * bate), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 40. "Agora tem pra iPhone e pra Android."
  // O celular vai para a esquerda e os dois selos entram à direita (App Store em "iPhone", o da Google Play logo depois,
  // como o selosLojas faz), com as linhas de marca embaixo. A câmera afasta um pouco para dar lugar aos selos.
  const TS = () => at(40) + 0.25;
  function scLojas(t) {
    const t0 = at(40), vai = E.inOut(prog(t, t0, t0 + 0.45));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += brilho(1330, 470, 520, 0.4 * E.out(prog(t, TS(), TS() + 0.5)), 'jzGlowW');
    s += maoCelular(t, lerp(960, 600, vai), lerp(470, 500, vai), lerp(1, 0.76, vai), telaApp(t, T39 + 0.1));
    const r = O_(cam(s, 960, 520, 1.05 - 0.05 * E.out(prog(t, t0, at(41)))), { vig: 1.1 });
    r.html = selosNoVideo(t, TS(), 1330, 470, 124);
    return r;
  }

  // ---------------------------------------------------------------- 41. "O link tá na descrição."
  function scLink(t) {
    const t0 = at(41), lk = pop(t, t0 + 0.1, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.5, t0 + 0.75));
    const bate = pulso(t, T.link, 0.4);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 600, 500, 0.76, telaApp(t, T39 + 0.1));
    if (lk > 0.01) s += brilho(1330, 470, 380, 0.55 * clamp(lk)) + G(1330, 470, lk * pulsa * (1 + 0.08 * bate), elos(clamp(lk * 2)));
    return O_(cam(s, 960, 520, 1.0 + 0.04 * E.inOut(prog(t, t0, at(42)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 42-43. "Agora faltam duas coisas. E a última responde por que João não viu templo nessa cidade."
  // Os cinco selos numa fila: 1, 2 e 3 entram acesos; 4 e 5 tracejados pulsam um atrás do outro em "duas"; em "última"
  // a câmera vai até o 5º, que cresce; em "templo" ele bate com um anel de luz.
  const MY = 470, mx = (n) => 960 + (n - 3) * 260;
  const tAcende = (n) => at(42) + 0.15 + (n - 1) * 0.16;
  function scSelos(t) {
    let s = _fundoCartao(t, t - at(42), 42);
    for (let n = 1; n <= 5; n++) {
      const x = mx(n);
      if (n <= 3) { const ta = tAcende(n); if (t >= ta) s += brilho(x, MY, 200, 0.35 * prog(t, ta, ta + 0.4)) + seloN(x, MY, 0.66 * lerp(1.5, 1, EZ.snap(prog(t, ta, ta + 0.16))), n); continue; }
      const tq = T.duas + (n - 4) * 0.14, bate = Math.max(0, 1 - Math.abs(t - tq - 0.1) / 0.18), resp_ = 0.75 + 0.25 * Math.sin(t * 4 + n);
      let r = 76 * (1 + 0.16 * bate);
      if (n === 5) {
        const cresce = EZ.over(prog(t, T.ultima - 0.1, T.ultima + 0.35)), acende = prog(t, T.templo - 0.05, T.templo + 0.15);
        r *= 1 + 0.35 * cresce;
        if (cresce > 0) s += brilho(x, MY, 320, (0.3 + 0.4 * acende) * cresce * (0.85 + 0.15 * Math.sin(t * 6)));
        if (acende > 0) {
          const an = prog(t, T.templo, T.templo + 0.7);
          if (an < 1) s += `<circle cx="${x}" cy="${MY}" r="${f1(r + 200 * an)}" fill="none" stroke="#FFE08A" stroke-width="${f1(14 * (1 - an))}" opacity="${r3(1 - an)}"/>`;
          s += seloN(x, MY, 0.66 * 1.35 * lerp(1.4, 1, EZ.snap(prog(t, T.templo - 0.05, T.templo + 0.12))) * (1 + 0.03 * Math.sin(t * 5)), 5, clamp(acende * 2));
          if (acende >= 1) continue;
        }
      }
      s += `<circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="${f1(6 + 3 * bate)}" stroke-dasharray="14 11" opacity="${r3(Math.min(1, 0.5 * resp_ + 0.5 * bate))}"/>`;
      s += `<text x="${x}" y="${MY + 22}" text-anchor="middle" font-family="Gasoek One" font-size="64" fill="#E4B750" opacity="${r3(0.35 + 0.4 * bate)}">${n}</text>`;
    }
    const p = E.inOut(prog(t, T.ultima - 0.2, T.ultima + 0.8));
    const z = lerp(1.0, 1.45, p) + 0.02 * prog(t, at(42), T1), cx = lerp(960, mx(5) - 200, p);
    const [sx, sy] = tremor(t, T.templo + 0.02, 7, 0.3);
    return O_(olhar(s, cx, 480, z, sx, sy), { vig: 1.35 });
  }

  const cenas = [
    { a: T0, b: at(39), f: scPausa, ref: null, cut: true },
    { a: at(39), b: T39, f: scSofa, ref: null, cut: true },
    { a: T39, b: at(40), f: scTela, ref: null, cut: true },
    { a: at(40), b: at(41), f: scLojas, ref: null },
    { a: at(41), b: at(42), f: scLink, ref: null },
    { a: at(42), b: T1, f: scSelos, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [at(39) + 0.1, 'whoosh2', 0.25], [T.sabe - 0.3, 'pano', 0.3], [T.comecar + 0.1, 'pano', 0.35], [T.comecar + 0.5, 'toque', 0.4],
    [T39, 'whoosh2', 0.35], [T39 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T39 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(40) + 0.05, 'whoosh2', 0.3], [TS(), 'toque', 0.45], [TS() + 0.2, 'toque', 0.4],
    [at(41) + 0.1, 'toque', 0.45],
    [at(42) + 0.05, 'whoosh2', 0.3], ...[1, 2, 3].map((n) => [tAcende(n), 'marca', 0.36 + 0.04 * n]),
    ...[4, 5].map((n) => [T.duas + (n - 4) * 0.14 + 0.08, 'toque', 0.24]),
    [T.ultima - 0.1, 'whoosh2', 0.35], [T.templo, 'marca', 0.6], [T.templo, 'tambor', 0.45],
  ];
  return { cenas, som };
})();
