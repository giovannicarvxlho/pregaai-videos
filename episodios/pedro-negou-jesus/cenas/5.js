// Bloco 5: a pausa rápida, com a chamada do app (frases 56 a 60), de LIMITES[4] a LIMITES[5].
// Mesmo desenho da pausa do longo do Pilatos: a última cena do bloco 4 congela em sépia com o sinal de pausa; a pessoa
// de hoje, na sala, tira o celular do bolso; o celular de perto, com o app montando o plano; o símbolo de link; os sete
// selos numa fila: 1, 2 e 3 acesos, 4 a 7 tracejados pulsando em "quatro"; o 7º cresce e brilha em "último" e "tudo".
const BLOCO_5 = (() => {
  const T0 = LIMITES[4], T1 = LIMITES[5];
  const T57 = pw(57, 'aplicativo') - 0.2;
  const T = { quatro: pw(59, 'quatro'), ultimo: pw(60, 'último'), muda: pw(60, 'muda'), tudo: pw(60, 'tudo') };

  // ---------------------------------------------------------------- 56. "Mas antes, uma pausa rápida."
  function neutro(t) {
    const { fundo, chao } = getsemani(t);
    return O_(V2(fundo, chao, 960, 540, 1.05, 0, 0, 0.3), { vig: 1.4 });
  }
  function scPausa(t) {
    const congela = typeof BLOCO_4 === 'undefined' ? null : BLOCO_4.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    const z = 1 + 0.035 * E.inOut(prog(t, T0, at(57)));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- 57. "Se você quer ler a Bíblia todo dia..." e o app
  // Na sala, a pessoa olha a Bíblia fechada no sofá, coça a cabeça (não sabe por onde começar) e tira o celular.
  function biblia(x, y, s) {
    return G(x, y, s, `<rect x="-90" y="-26" width="180" height="52" rx="8" fill="#5A2E2A" ${stk(6)}/><rect x="-80" y="-18" width="160" height="10" fill="#EFE6D2"/><path d="M -10 -24 L -10 26 M 10 -24 L 10 26" stroke="#C9A45A" stroke-width="5"/>`);
  }
  function scSofa(t) {
    const tc = pw(57, 'começar'), ts = pw(57, 'sabe'), coca = E.inOut(prog(t, ts - 0.45, ts + 0.1)) * (1 - E.inOut(prog(t, tc - 0.3, tc + 0.1)));
    const tira = E.inOut(prog(t, tc + 0.05, tc + 0.55));
    // a mão sobe pelo lado da cabeça e coça em cima (antes subia em linha reta pela frente do rosto)
    let s = salaHoje(t) + biblia(1290, 652, 0.9);
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)];
    s += fig({ x: 1000, y: 880, s: 1.05, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: tira > 0.3 ? [lerp(0.6, 0.15, tira), lerp(0.4, 1, tira)] : [0.85, 0.55], lid: 0.2 * tira, curve: lerp(-0.25, 0.15, tira), brow: tira > 0.3 ? [[-0.2, 0.3], [-0.2, 0.3]] : [[0.4, 0.5], [-0.3, 0.2]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: tira > 0.05 ? (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) : null },
      armL: { to: coca < 0.5 ? L2([-70, -200], [-175, -330], coca * 2) : L2([-175, -330], [-112, -470], coca * 2 - 1), hand: 'mitt', front: true } }).tudo;
    return O_(cam(s, 1020, 560, 1.12 + 0.1 * prog(t, at(57), T57)), { vig: 0.9 });
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T57 + 0.1));
    return O_(cam(s, 960, 520, 1 + 0.05 * prog(t, T57, at(58))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 58. "O link tá na descrição."
  function scLink(t) {
    const t0 = at(58), vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.25, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.65, t0 + 0.9));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 640, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, T57 + 0.1));
    if (lk > 0.01) s += brilho(1370, 470, 380, 0.55 * clamp(lk)) + G(1370, 470, lk * pulsa, elos(clamp(lk * 2)));
    return O_(cam(s, 960, 520, 1.05 - 0.04 * E.out(prog(t, t0, at(59)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 59-60. "Agora faltam quatro momentos. E o último é o que muda tudo."
  // Os sete selos numa fila: 1, 2 e 3 entram acesos; 4 a 7 tracejados pulsam um atrás do outro em "quatro"; em
  // "último" a câmera vai até o 7º, que cresce; em "tudo" ele bate com um anel de luz.
  const MY = 470, mx = (n) => 960 + (n - 4) * 230;
  const tAcende = (n) => at(59) + 0.15 + (n - 1) * 0.16;
  function scSelos(t) {
    let s = _fundoCartao(t, t - at(59), 59);
    for (let n = 1; n <= 7; n++) {
      const x = mx(n);
      if (n <= 3) { const ta = tAcende(n); if (t >= ta) s += brilho(x, MY, 200, 0.35 * prog(t, ta, ta + 0.4)) + seloN(x, MY, 0.62 * lerp(1.5, 1, EZ.snap(prog(t, ta, ta + 0.16))), n); continue; }
      const tq = T.quatro + (n - 4) * 0.12, bate = Math.max(0, 1 - Math.abs(t - tq - 0.1) / 0.18), resp_ = 0.75 + 0.25 * Math.sin(t * 4 + n);
      let r = 72 * (1 + 0.16 * bate);
      if (n === 7) {
        const cresce = EZ.over(prog(t, T.ultimo - 0.1, T.ultimo + 0.35)), acende = prog(t, T.tudo - 0.05, T.tudo + 0.15);
        r *= 1 + 0.35 * cresce;
        if (cresce > 0) s += brilho(x, MY, 320, (0.3 + 0.4 * acende) * cresce * (0.85 + 0.15 * Math.sin(t * 6)));
        if (acende > 0) {
          const an = prog(t, T.tudo, T.tudo + 0.7);
          if (an < 1) s += `<circle cx="${x}" cy="${MY}" r="${f1(r + 200 * an)}" fill="none" stroke="#FFE08A" stroke-width="${f1(14 * (1 - an))}" opacity="${r3(1 - an)}"/>`;
          s += seloN(x, MY, 0.62 * 1.35 * lerp(1.4, 1, EZ.snap(prog(t, T.tudo - 0.05, T.tudo + 0.12))) * (1 + 0.03 * Math.sin(t * 5)), 7, clamp(acende * 2));
          if (acende >= 1) continue;
        }
      }
      s += `<circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="${f1(6 + 3 * bate)}" stroke-dasharray="14 11" opacity="${r3(Math.min(1, 0.5 * resp_ + 0.5 * bate))}"/>`;
      s += `<text x="${x}" y="${MY + 22}" text-anchor="middle" font-family="Gasoek One" font-size="64" fill="#E4B750" opacity="${r3(0.35 + 0.4 * bate)}">${n}</text>`;
    }
    const p = E.inOut(prog(t, T.ultimo - 0.2, T.ultimo + 0.8));
    const z = lerp(1.0, 1.45, p) + 0.02 * prog(t, at(59), T1), cx = lerp(960, mx(7) - 200, p), cy = lerp(480, 480, p);
    const [sx, sy] = tremor(t, T.tudo + 0.02, 7, 0.3);
    return O_(olhar(s, cx, cy, z, sx, sy), { vig: 1.35 });
  }

  const cenas = [
    { a: T0, b: at(57), f: scPausa, ref: null, cut: true },
    { a: at(57), b: T57, f: scSofa, ref: null, cut: true },
    { a: T57, b: at(58), f: scTela, ref: null, cut: true },
    { a: at(58), b: at(59), f: scLink, ref: null },
    { a: at(59), b: T1, f: scSelos, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [at(57) + 0.1, 'whoosh2', 0.25], [pw(57, 'sabe') - 0.3, 'pano', 0.3], [pw(57, 'começar') + 0.1, 'pano', 0.35], [pw(57, 'começar') + 0.5, 'toque', 0.4],
    [T57, 'whoosh2', 0.35], [T57 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T57 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(58) + 0.05, 'whoosh2', 0.3], [at(58) + 0.3, 'toque', 0.45],
    [at(59) + 0.05, 'whoosh2', 0.3], ...[1, 2, 3].map((n) => [tAcende(n), 'marca', 0.36 + 0.04 * n]),
    ...[4, 5, 6, 7].map((n) => [T.quatro + (n - 4) * 0.12 + 0.08, 'toque', 0.22]),
    [T.ultimo - 0.1, 'whoosh2', 0.35], [T.tudo, 'marca', 0.6], [T.tudo, 'tambor', 0.45],
  ];
  return { cenas, som };
})();
