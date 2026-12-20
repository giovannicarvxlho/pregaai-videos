// Bloco 10: a recapitulação (parte 10 do roteiro, frases 83 a 86). Tudo no escuro, como os cartões dos nomes.
// Planos: as seis marcas entram uma a uma e a sétima fica tracejada ("Seis nomes. Repara numa coisa."); três marcas
// sobem com o rótulo "DEUS DISSE", depois os dois grupos se afastam e as outras três ganham "ALTAR", "ALTAR" e "LUGAR";
// Moisés, Abraão e Gideão em silhueta, um a um, e se apagam em "deram"; a câmera vai à sétima marca, que brilha, e em
// "antes" ela passa para o primeiro lugar da fila (o nome dela não aparece: é o bloco 11 que conta).
const BLOCO_10 = (() => {
  const A0 = LIMITES[9], A1 = LIMITES[10];
  const ESP = 210, YF = 470; // a fila: espaço entre as marcas e a altura
  const xBase = (i) => 960 + (i - 4) * ESP;

  // fundo escuro e quente com poeira de luz subindo (o mesmo clima do nomeCard)
  function fundo(t, seed, glowX = 960, glowOp = 0.22) {
    let s = `<rect x="-1200" y="-900" width="4320" height="2900" fill="#1C1620"/>` + brilho(glowX, 470, 950, glowOp + 0.04 * Math.sin(t * 2));
    const r = rng(seed);
    for (let i = 0; i < 46; i++) {
      const x = -200 + r() * 2320, y0 = -100 + r() * 1300, v = 8 + 14 * r(), rr = 1.5 + r() * 3, ph = r() * 6;
      const y = md(y0 - t * v + 120, 1420) - 120, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + ph);
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.22 * k)}"/>`;
    }
    return s;
  }
  const md = (v, m) => ((v % m) + m) % m;
  // a marca tracejada (a que falta): gira devagar; b (0 a 1) acende o contorno e a luz atrás
  function tracejada(x, y, t, b = 0, k = 1) {
    let s = '';
    if (b > 0.01) s += brilho(x, y, 230 + 120 * b, 0.25 + 0.65 * b, 'jzGlowW') + brilho(x, y, 150, 0.5 * b);
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(54 * k)}" fill="#000" opacity="${r3(0.22 * (1 - b))}"/>`;
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(54 * k * (1 + 0.12 * b))}" fill="none" stroke="${mix('#E4B750', '#FFF1C8', b)}" stroke-width="${f1(5 + 3 * b)}" stroke-dasharray="12 10" opacity="${r3(0.45 + 0.55 * b)}" transform="rotate(${f1(t * (14 + 30 * b))} ${f1(x)} ${f1(y)})"/>`;
    return s;
  }
  // rótulo em dourado (Gasoek One) com entrada de baixo para cima
  function rotulo(x, y, txt, k, fs = 46, op = 1) {
    if (k <= 0.01) return '';
    const p = EZ.over(k);
    return `<text x="${f1(x)}" y="${f1(y + 22 * (1 - p))}" text-anchor="middle" font-family="Gasoek One" font-size="${fs}" letter-spacing="3" fill="#E4B750" stroke="#1C1620" stroke-width="8" paint-order="stroke" opacity="${r3(clamp(k * 2) * op)}">${txt}</text>`;
  }

  // ------------------------------------------------------------------ "Seis nomes. Repara numa coisa." (frase 83)
  function scSeis(t) {
    let s = fundo(t, 1001);
    for (let i = 1; i <= 6; i++) {
      const ti = A0 + 0.06 + (i - 1) * 0.15, p = prog(t, ti, ti + 0.32);
      if (p > 0.001) s += G(xBase(i), YF, EZ.over(p), marca(0, 0, i, 1, prog(t, ti + 0.1, ti + 0.6)));
      else s += `<circle cx="${xBase(i)}" cy="${YF}" r="54" fill="none" stroke="#E4B750" stroke-width="4" stroke-dasharray="12 10" opacity="0.25"/>`;
    }
    s += tracejada(xBase(7), YF, t, 0);
    const tR = pw(83, 'notice');
    const z = kf(t, [[A0, 1.12], [tR - 0.1, 1.17], [at(84), 1.3]]), cx = kf(t, [[A0, 860], [tR - 0.1, 870], [at(84), 940]]);
    return quadro(olhar(s, cx, 480, z), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ "Três, o próprio Deus disse de si mesmo. Os outros três..." (frase 84)
  function scGrupos(t) {
    const t0 = at(84), t1 = at(85);
    const tT = pw(84, 'three'), tD = pw(84, 'said'), tO = pw(84, 'other'), tAl = pw(84, 'altar'), tL = pw(84, 'place');
    const sobe = EZ.over(prog(t, tT - 0.1, tT + 0.3)), sep = E.inOut(prog(t, tO - 0.15, tO + 0.45));
    let s = fundo(t, 1002, lerp(560, 1300, sep), 0.2);
    // luz de cima sobre as três primeiras (o próprio Deus disse): só enquanto o foco está nelas
    s += brilho(540 - 150 * sep, 380, 420, 0.45 * sobe * (1 - sep), 'jzGlowW');
    for (let i = 1; i <= 6; i++) {
      const g1 = i <= 3;
      const dx = (g1 ? -150 : 150) * sep;
      const op = g1 ? 1 - 0.5 * sep : 1 - 0.6 * sobe * (1 - sep);
      const k = g1 ? 1 + 0.14 * sobe * (1 - sep) : 1 + 0.14 * sep;
      const dy = g1 ? -22 * sobe * (1 - sep) : -22 * sep;
      s += OP(op, marca(xBase(i) + dx, YF + dy, i, k));
    }
    s += tracejada(xBase(7) + 150 * sep, YF, t, 0);
    // "DEUS DISSE" embaixo das três primeiras, com uma chave
    const kD = prog(t, tD - 0.12, tD + 0.3), xg = 540 - 150 * sep, opD = 1 - 0.35 * sep;
    if (kD > 0.01) {
      const w = 260 * E.out(kD);
      s += `<path d="M ${f1(xg - w)} 556 Q ${f1(xg - w)} 576 ${f1(xg - w + 20)} 576 L ${f1(xg + w - 20)} 576 Q ${f1(xg + w)} 576 ${f1(xg + w)} 556" fill="none" stroke="#E4B750" stroke-width="5" stroke-linecap="round" opacity="${r3(0.8 * opD)}"/>`;
      s += rotulo(xg, 650, 'GOD SAID', kD, 58, opD);
    }
    // "ALTAR", "ALTAR" e "LUGAR" embaixo de cada uma das outras três
    const k4 = prog(t, tAl - 0.12, tAl + 0.28), k6 = prog(t, tL - 0.12, tL + 0.28);
    s += rotulo(xBase(4) + 150 * sep, 600, 'ALTAR', k4, 40) + rotulo(xBase(5) + 150 * sep, 600, 'ALTAR', prog(t, tAl - 0.02, tAl + 0.38), 40);
    s += rotulo(xBase(6) + 150 * sep, 600, 'PLACE', k6, 40);
    // a câmera: as três primeiras em "Três", as outras em "Os outros" (o primeiro grupo sai do quadro)
    const cx = kf(t, [[t0, 940], [tT - 0.1, 940], [tT + 0.5, 560], [tO - 0.2, 520], [tO + 0.5, 1310], [t1, 1320]]);
    const z = kf(t, [[t0, 1.3], [tT - 0.1, 1.28], [tT + 0.5, 1.38], [tO - 0.2, 1.44], [tO + 0.5, 1.56], [tL - 0.1, 1.6], [tL + 0.3, 1.66], [t1, 1.68]]);
    const cy = kf(t, [[t0, 480], [tT + 0.5, 520], [tO + 0.5, 510], [t1, 500]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ "Nem Moisés, nem Abraão, nem Gideão deram um nome a Deus." (frase 85)
  // os três em silhueta (como no começo do vídeo), entrando um a um; em "deram" se apagam
  function scNinguem(t) {
    const t0 = at(85), t1 = at(86);
    const ts = [pw(85, 'moses'), pw(85, 'abraham'), pw(85, 'gideon')], tN = pw(85, 'gave');
    let s = `<rect x="-1200" y="-900" width="4320" height="2900" fill="#1E1418"/>` + brilho(960, 520, 1000, 0.42);
    s += `<rect x="-1200" y="880" width="4320" height="600" fill="#140E12"/>`;
    const quem = [[560, MOISES, { to: [86, -170], prop: naMao(vara(), -90, 0.8), hand: 'fist' }], [960, ABRAAO, { to: [80, -170], prop: naMao(faca(), -60, 0.9), hand: 'fist' }], [1360, GIDEAO, { to: [84, -150] }]];
    quem.forEach(([x, c, braco], i) => {
      const ent = EZ.over(prog(t, ts[i] - 0.12, ts[i] + 0.3)), apaga = E.inOut(prog(t, tN + 0.05 + i * 0.18, tN + 0.5 + i * 0.18));
      if (ent <= 0.01) return;
      const f = fig({ x, y: 890 + 40 * (1 - ent), s: 0.82, c, t, bob: Math.sin(t * 1.5 + i) * 2, armR: braco, look: [0, 0.2 * apaga] });
      s += OP(ent * (1 - 0.65 * apaga), sil(f.tudo, { op: 1, rim: 'pnRimQ', dx: 0, dy: -4, rimOp: 1 - apaga }));
    });
    const cx = kf(t, [[t0, 600], [ts[0] + 0.2, 600], [ts[1] + 0.2, 900], [ts[2] + 0.2, 1180], [tN - 0.1, 1180], [tN + 0.7, 960], [t1, 960]]);
    const z = kf(t, [[t0, 1.3], [ts[2] + 0.2, 1.3], [tN - 0.1, 1.32], [tN + 0.7, 1.02], [t1, 0.98]]);
    const cy = kf(t, [[t0, 620], [tN - 0.1, 620], [tN + 0.7, 600]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.5 });
  }

  // ------------------------------------------------------------------ "O sétimo nome é diferente. E ele aconteceu antes de todos os outros." (frase 86)
  function scSetimo(t) {
    const t0 = at(86);
    const tS = pw(86, 'seventh'), tDf = pw(86, 'different'), tAn = pw(86, 'before'), tTo = pw(86, 'all');
    const b = clamp(prog(t, tDf - 0.15, tDf + 0.5) + 0.25 * prog(t, tS - 0.1, tS + 0.5)) * (1 + 0.08 * Math.sin(t * 5)) + 0.2 * EZ.snap(prog(t, tTo - 0.05, tTo + 0.25)) * (1 - prog(t, tTo + 0.25, tTo + 0.9));
    const m = E.inOut(prog(t, tAn - 0.1, tAn + 0.8)), mo = E.inOut(prog(t, tAn + 0.02, tAn + 0.75));
    let s = fundo(t, 1003, lerp(xBase(7), xBase(1), m), 0.18 + 0.1 * clamp(b));
    for (let i = 1; i <= 6; i++) s += OP(0.8 - 0.15 * clamp(b), marca(xBase(i) + ESP * mo, YF, i, 1));
    const x7 = lerp(xBase(7), xBase(1), m), y7 = YF - 230 * Math.sin(Math.PI * m);
    s += tracejada(x7, y7, t, clamp(b), 1 + 0.12 * clamp(b));
    const cx = kf(t, [[t0, 960], [tS - 0.05, 980], [tS + 0.7, 1520], [tAn - 0.1, 1570], [tAn + 0.45, 1100], [tAn + 0.9, 960]]);
    const z = kf(t, [[t0, 1.04], [tS - 0.05, 1.06], [tS + 0.7, 1.6], [tAn - 0.1, 1.72], [tAn + 0.9, 1.06], [A1, 1.14]]);
    const cy = kf(t, [[t0, 480], [tAn - 0.1, 470], [tAn + 0.4, 400], [tAn + 0.9, 470]]);
    const [tx, ty] = tremor(t, tDf, 6, 0.3);
    return quadro(olhar(s, cx, cy, z, tx, ty), { vig: 1.4 });
  }

  const som = [
    [A0 + 0.06, 'tambor', 0.4],
    [pw(84, 'three') - 0.05, 'tinido_a', 0.3], [pw(84, 'said') - 0.05, 'carimbo', 0.35],
    [pw(84, 'other') - 0.15, 'whoosh2', 0.35], [pw(84, 'altar') - 0.05, 'tinido_a', 0.3], [pw(84, 'place') - 0.05, 'tinido_a', 0.3],
    [pw(85, 'moses') - 0.1, 'tambor', 0.3], [pw(85, 'abraham') - 0.1, 'tambor', 0.3], [pw(85, 'gideon') - 0.1, 'tambor', 0.3],
    [pw(85, 'gave'), 'vento_a', 0.25],
    [pw(86, 'seventh') - 0.1, 'riser', 0.35], [pw(86, 'different') - 0.1, 'ceu_abre', 0.35],
    [pw(86, 'before') - 0.1, 'whoosh2', 0.4], [pw(86, 'all') - 0.05, 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: A0, b: at(84), f: scSeis, ref: null, cut: true, dark: true },
    { a: at(84), b: at(85), f: scGrupos, ref: null, dark: true },
    { a: at(85), b: at(86), f: scNinguem, ref: null, cut: true, dark: true },
    { a: at(86), b: A1, f: scSetimo, ref: null, cut: true, dark: true },
  ] };
})();
