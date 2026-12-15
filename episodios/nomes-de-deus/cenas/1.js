// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 9).
// Abre no deserto à noite, com uma luz lá longe (a fonte de Hagar, que o vídeo só explica no fim); três cenas rápidas
// (a sarça, o monte, a rocha) mostram quem NÃO deu nome a Deus; as placas mostram que alguns nomes são de um lugar ou de
// um altar; a fila de sete marcas deixa a sétima apagada; e volta para a luz no deserto.
const BLOCO_1 = (() => {
  // ------------------------------------------------------------------ a luz no deserto (frase 0 e frase 9)
  // a fonte brilhando longe, com uma mulher sentada ao lado (pequena, de costas para a câmera, sem rosto)
  const LUZ = { x: 1240, y: 760 };
  function noiteLuz(t, o = {}) {
    let s = deserto(t, { hora: 'noite', y: 640, seed: 5, lua: false, tufos: true });
    s += estrelasN(t, { n: 160, yMax: 560, op: 0.9 });
    const pul = o.pulso || 0;
    s += brilho(LUZ.x, LUZ.y - 30, 380 + 80 * pul, 0.75 + 0.2 * pul, 'jzGlowW') + brilho(LUZ.x, LUZ.y - 30, 160, 0.9, 'jzGlow');
    s += raiosLuz(t, LUZ.x, -60, 0.55 + 0.3 * pul, 0.55, 7, 900);
    s += fonte(LUZ.x, LUZ.y, 0.32, t, { brilho: 0.7 + 0.3 * pul });
    const h = costas({ x: LUZ.x - 120, y: LUZ.y + 20, s: 0.2, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, luz: [1, 0.8] });
    s += sil(h.tudo, { op: 0.75, rim: 'pnRimQ', dx: 4, dy: -2 });
    return s;
  }
  function scLuz(t) {
    const tN = pw(0, 'nome'), z = lerp(1.0, 1.32, E.inOut(prog(t, 0, fim(0) + 0.3))) + 0.04 * EZ.snap(prog(t, tN - 0.1, tN + 0.2));
    const s = noiteLuz(t, { pulso: Math.sin(PI * prog(t, tN - 0.1, tN + 0.7)) });
    const r = quadro(olhar(s, lerp(1100, LUZ.x - 60, E.inOut(prog(t, 0, 3.2))), 560, z), { vig: 1.5 });
    return { svg: r.svg + ganchoTxt(t, 'QUEM DEU UM NOME|A DEUS?', tN, fim(0)), html: '' };
  }
  function scVolta(t) {
    // frase 9: a câmera volta para a luz e se afasta devagar; em "ninguém esperava" a luz pulsa; no fim o quadro escurece
    const t0 = at(9), tE = pw(9, 'ninguém'), z = lerp(1.45, 1.08, E.inOut(prog(t, t0, LIMITES[1])));
    const s = noiteLuz(t, { pulso: Math.sin(PI * prog(t, tE - 0.1, tE + 1.2)) });
    const escuro = prog(t, LIMITES[1] - 0.45, LIMITES[1]);
    return quadro(olhar(s, LUZ.x - 80, 620, z) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(Math.max(1 - prog(t, t0, t0 + 0.35), escuro) * 0.9)}"/>`, { vig: 1.5 });
  }

  // ------------------------------------------------------------------ "Não foi um rei. Nem um profeta." (frase 1)
  // fundo escuro e quente; a coroa entra em "rei" e apaga em "Nem"; o rolo entra em "profeta" e apaga no fim da frase
  const coroa = () => `<path d="M -150 40 L -170 -90 L -80 -20 L 0 -130 L 80 -20 L 170 -90 L 150 40 Z" fill="url(#jzGold)" ${stk(8)}/>` +
    `<rect x="-160" y="30" width="320" height="56" rx="14" fill="url(#jzGold)" ${stk(8)}/>` +
    [[-170, -96], [0, -138], [170, -96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#FFF3C8" ${stk(6)}/>`).join('') +
    `<circle cx="0" cy="58" r="16" fill="#8E2F45" ${stk(5)}/><circle cx="-90" cy="58" r="11" fill="#2F7A86" ${stk(4)}/><circle cx="90" cy="58" r="11" fill="#2F7A86" ${stk(4)}/>`;
  const rolo = () => `<rect x="-140" y="-120" width="280" height="240" fill="#F1E2C0" ${stk(7)}/>` +
    [-70, -30, 10, 50].map((y) => `<path d="M -100 ${y} L ${y % 20 ? 80 : 100} ${y}" stroke="#9A8460" stroke-width="7" stroke-linecap="round"/>`).join('') +
    [-1, 1].map((sd) => `<rect x="${sd * 150 - 26}" y="-150" width="52" height="300" rx="26" fill="#C9A06A" ${stk(7)}/><rect x="${sd * 150 - 12}" y="-176" width="24" height="352" rx="12" fill="#6B4A33" ${stk(6)}/>`).join('');
  function scRei(t) {
    const tR = pw(1, 'rei'), tN = pw(1, 'nem'), tP = pw(1, 'profeta'), tF = fim(1) + 0.15;
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 460, 900, 0.28 + 0.05 * Math.sin(t * 2));
    const obj = (x, inner, tin, tout) => {
      const k = EZ.over(prog(t, tin - 0.15, tin + 0.2)), apaga = E.inOut(prog(t, tout, tout + 0.35));
      if (k <= 0.01) return '';
      return G(x, 470 + 30 * apaga, 1.05 * k * (1 - 0.12 * apaga), OP(1 - 0.72 * apaga, `<g filter="${apaga > 0.5 ? 'url(#jzSepia)' : ''}">${brilho(0, 0, 330, 0.7 * (1 - apaga))}${inner}</g>`));
    };
    s += obj(640, coroa(), tR, tN) + obj(1280, rolo(), tP, tF);
    const z = lerp(1.02, 1.12, prog(t, at(1), seg(2)));
    return quadro(olhar(s, lerp(860, 1060, E.inOut(prog(t, at(1), seg(2)))), 520, z), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ a sarça e Moisés de costas (frase 2, Êx 3:2-4)
  function scSarca(t) {
    const t0 = at(2) + 0.05, tV = pw(2, 'voz'), fala = Math.max(Math.sin(PI * prog(t, tV - 0.05, tV + 0.55)), 0.35 * Math.sin(PI * prog(t, pw(2, 'meio'), fim(2))));
    let s = deserto(t, { hora: 'tarde', y: 560, seed: 9, solX: 500, solY: 300 });
    s += sarca(1240, 790, 0.95, t, { fogo: EZ.over(prog(t, t0, t0 + 0.45)), fala });
    const m = costas({ x: 620, y: 1010, s: 0.92, c: MOISES, t, bob: Math.sin(t * 1.4) * 2, lean: -2 + 3 * fala, luz: [1, 0.7 + 0.3 * fala],
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-80, -150] } });
    s += m.tudo;
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, fim(2) + 0.3))) + 0.04 * EZ.snap(prog(t, tV - 0.1, tV + 0.15));
    return quadro(olhar(s, lerp(860, 1020, prog(t, t0, fim(2))), 520, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ Abraão subindo o monte com a faca (frase 3, Gn 22:6)
  function scMonte(t) {
    const t0 = at(3), tF = pw(3, 'faca'), p = prog(t, t0, fim(3) + 0.3);
    let s = ceu('aurora', t, { solX: 1500, solY: 520 }) + montanhas(t, { hora: 'aurora', y: 640, alto: 0.6, seed: 12 });
    // a encosta: sobe da esquerda para a direita
    s += `<path d="M -600 1200 L -600 900 Q 400 760 1300 520 Q 1600 450 2600 420 L 2600 1200 Z" fill="#6E5A64" ${stk(7)}/>`;
    s += `<path d="M -600 940 Q 400 800 1300 560 Q 1600 490 2600 460" fill="none" stroke="#9A8090" stroke-width="10" opacity="0.6"/>`;
    const x = lerp(520, 980, p), y = 828 - (x - 520) * 0.42, ergue = EZ.over(prog(t, tF - 0.25, tF + 0.2));
    const a = fig({ x, y, s: 0.8, c: ABRAAO, t, walk: t * 5.2, lean: -6, flip: false,
      armR: { to: lerp2([96, -150], [130, -200], ergue), hand: 'fist', prop: naMao(faca(), -100 + 40 * ergue, 1.3), front: true }, armL: { to: [-70, -190], prop: naMao(lenhaFeixe(), 0, 0.7), back: true } });
    s += sil(a.tudo, { op: 0.6, rim: 'pnRimQ', dx: 5, dy: -3 });
    const z = lerp(1.15, 1.32, prog(t, t0, fim(3) + 0.3));
    return quadro(olhar(s, x + 120, y - 230, z), { vig: 1.4 });
  }
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

  // ------------------------------------------------------------------ o fogo sai da rocha e Gideão cai para trás (frase 4, Jz 6:21-22)
  function scRocha(t) {
    const t0 = at(4), tF = pw(4, 'fogo'), tM = pw(4, 'morrer'), fogo = EZ.over(prog(t, tF - 0.05, tF + 0.35)) * (1 - 0.3 * prog(t, tM + 0.6, fim(4) + 0.5));
    const cai = EZ.over(prog(t, tF + 0.1, tF + 0.55)), [tx, ty] = tremor(t, tF, 14, 0.4);
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 31, solX: 300, solY: 360, mont: true });
    s += arvore(1640, 760, 0.9, t);
    s += rochedo(1080, 900, 0.62, fogo);
    if (fogo > 0.01) s += fogueira(1080, 620, 330 * fogo, 420 * fogo, t, 21, { halo: 1.4 }) + centelhas(1080, 520, t, 16, 4, 260, 420, fogo);
    const g = fig({ x: 560 - 40 * cai, y: 960, s: 0.88, c: GIDEAO, t, lean: -14 * cai, tilt: -8 * cai, squash: 0.06 * cai,
      face: { look: [0.9, -0.3], wide: 0.6 * cai, mouth: 'o', open: 0.35 + 0.3 * cai, brow: [[0.4, 0.6], [0.4, 0.6]], blink: 0, sweat: cai },
      armR: { to: lerp2([84, -150], [160, -400], cai), hand: 'open' }, armL: { to: lerp2([-84, -150], [-160, -380], cai), hand: 'open', back: true } });
    s += g.tudo;
    const z = lerp(1.18, 1.0, E.out(prog(t, tF - 0.05, tF + 0.6)));
    return quadro(olhar(s, 860, 600, z, tx, ty) + (fogo > 0 ? `<rect width="${W}" height="${H}" fill="#FFE2A0" opacity="${r3(0.35 * (1 - prog(t, tF, tF + 0.3)) * (t > tF ? 1 : 0))}"/>` : ''), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ "E nenhum deles deu um nome a Deus." (frase 5)
  // os três em silhueta, lado a lado, contra a luz quente; apagam da esquerda para a direita
  function scNenhum(t) {
    const t0 = at(5), tN = pw(5, 'nenhum');
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 520, 1000, 0.45);
    s += `<rect x="-600" y="880" width="3120" height="400" fill="#140E12"/>`;
    const quem = [[560, MOISES, { to: [86, -170], prop: naMao(vara(), -90, 0.8), hand: 'fist' }], [960, ABRAAO, { to: [80, -170], prop: naMao(faca(), -60, 0.9), hand: 'fist' }], [1360, GIDEAO, { to: [84, -150] }]];
    quem.forEach(([x, c, braco], i) => {
      const ent = EZ.over(prog(t, t0 + i * 0.12, t0 + 0.35 + i * 0.12)), apaga = E.inOut(prog(t, tN + 0.25 + i * 0.3, tN + 0.6 + i * 0.3));
      const f = fig({ x, y: 890 + 40 * (1 - ent), s: 0.82, c, t, bob: Math.sin(t * 1.5 + i) * 2, armR: braco });
      s += OP(ent * (1 - 0.6 * apaga), sil(f.tudo, { op: 1, rim: 'pnRimQ', dx: 0, dy: -4, rimOp: 1 - apaga }));
    });
    const z = lerp(1.06, 1.0, E.out(prog(t, t0, fim(5) + 0.3)));
    return quadro(olhar(s, 960, 560, z), { vig: 1.5 });
  }

  // ------------------------------------------------------------------ um lugar e um altar (frases 6 e 7)
  // dia no deserto; a câmera vai do monte (o lugar, com a placa "LUGAR") ao altar de pedras (placa "ALTAR")
  function scPlacas(t) {
    const t0 = at(6), tL = pw(7, 'lugar'), tA = pw(7, 'altar'), tD = pw(6, 'detalhe');
    let s = deserto(t, { hora: 'dia', y: 560, seed: 44, solX: 1500, solY: 200 });
    s += `<path d="M 160 760 C 300 700 420 560 600 548 C 760 540 860 660 1060 760 Z" fill="#B98E5E" ${stk(7)}/><path d="M 470 600 C 540 570 610 560 660 566" fill="none" stroke="#D9B488" stroke-width="9" stroke-linecap="round" opacity="0.7"/>`;
    s += placa(600, 560, 'LUGAR', EZ.over(prog(t, tL - 0.1, tL + 0.35)), { s: 1.1 });
    s += altar(1760, 930, 1.05, t, { k: prog(t, tA - 0.6, tA + 0.25), lenha: false });
    s += placa(2020, 900, 'ALTAR', EZ.over(prog(t, tA - 0.05, tA + 0.35)), { s: 1.1 });
    // a câmera: começa perto do chão (o detalhe), vai ao monte em "lugar" e ao altar em "altar"
    const cx = kf(t, [[t0, 1100], [tD, 1100], [tL - 0.5, 640], [tA - 0.55, 640], [tA, 1820]]), cy = kf(t, [[t0, 640], [tL - 0.5, 560], [tA - 0.55, 560], [tA, 640]]);
    const z = kf(t, [[t0, 1.0], [tD + 0.3, 1.12], [tL - 0.5, 1.25], [tA - 0.55, 1.3], [tA, 1.35], [LIMITES[1], 1.4]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ "E só um foi dado ao próprio Deus, por uma pessoa." (frase 8)
  // as sete marcas: seis entram apagadas; a sétima fica tracejada e brilha em "pessoa"
  function scSete(t) {
    const t0 = at(8), tP = pw(8, 'pessoa'), [tx, ty] = tremor(t, tP, 8, 0.3);
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1C1620"/>` + brilho(960, 480, 900, 0.22);
    const k = prog(t, t0, t0 + 1.1);
    for (let i = 1; i <= 6; i++) { const p = EZ.over(prog(k, (i - 1) / 7, i / 7 + 0.1)); if (p > 0.01) s += OP(0.55, G(960 + (i - 4) * 210, 470, p * 1.15, marca(0, 0, i, 1))); }
    const b = prog(t, tP - 0.1, tP + 0.5), x7 = 960 + 3 * 210;
    s += brilho(x7, 470, 260 + 120 * b, 0.3 + 0.6 * b, 'jzGlowW');
    s += `<circle cx="${x7}" cy="470" r="${f1(62 * (1 + 0.15 * EZ.over(b)))}" fill="none" stroke="#FFE7A8" stroke-width="7" stroke-dasharray="14 11" transform="rotate(${f1(t * 20)} ${x7} 470)"/>`;
    const z = lerp(1.0, 1.08, prog(t, t0, fim(8))) + 0.05 * EZ.snap(b);
    return quadro(olhar(s, lerp(960, 1100, E.inOut(prog(t, tP - 0.4, tP + 0.4))), 500, z, tx, ty), { vig: 1.4 });
  }

  const som = [
    [0, 'sino_grave', 0.4], [0, 'vento_a', 0.3, at(1)], [pw(0, 'nome'), 'riser', 0.25],
    [pw(1, 'rei') - 0.1, 'whoosh2', 0.35], [pw(1, 'nem'), 'tinido_a', 0.3], [pw(1, 'profeta') - 0.1, 'pergaminho', 0.4],
    [at(2) + 0.05, 'fogo', 0.5, fim(2) - at(2)],
    [at(3), 'passos_terra', 0.35, fim(3) - at(3)], [pw(3, 'faca'), 'espada', 0.3],
    [pw(4, 'fogo'), 'fogo_cai', 0.7], [pw(4, 'fogo') + 0.05, 'baque', 0.5],
    [pw(5, 'nenhum') + 0.25, 'tambor', 0.35],
    [pw(7, 'lugar'), 'pedras', 0.35], [pw(7, 'altar') - 0.5, 'pedras', 0.45],
    [at(8) + 0.2, 'carimbo', 0.3], [pw(8, 'pessoa'), 'ceu_abre', 0.45],
    [at(9), 'vento_a', 0.3, LIMITES[1] - at(9)],
  ];

  return { som, cenas: [
    { a: 0, b: at(1), f: scLuz, ref: null, dark: true },
    { a: at(1), b: at(2), f: scRei, ref: null, cut: true, dark: true },
    { a: at(2), b: at(3), f: scSarca, ref: [[at(2), 'Êxodo 3:2']], cut: true },
    { a: at(3), b: at(4), f: scMonte, ref: [[at(3), 'Gênesis 22:6']], cut: true },
    { a: at(4), b: at(5), f: scRocha, ref: [[at(4), 'Juízes 6:21']], cut: true },
    { a: at(5), b: at(6), f: scNenhum, ref: null, cut: true, dark: true },
    { a: at(6), b: at(8), f: scPlacas, ref: null, cut: true },
    { a: at(8), b: at(9), f: scSete, ref: null, cut: true, dark: true },
    { a: at(9), b: LIMITES[1], f: scVolta, ref: null, cut: true, dark: true },
  ] };
})();
