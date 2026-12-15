// Bloco 9: as trevas e o grito (frases 81 a 89; Marcos 15:33-35; Lucas 23:44-45; Salmo 22:1, 18). De LIMITES[8]
// (at(81)) a LIMITES[9] (at(90)).
// Planos: o sol atrás da cruz perdendo a luz; o Gólgota inteiro escurecendo, a câmera abre e mostra a gente olhando para
// o céu; de perto, os rostos olhando para cima e a câmera sobe até o sol, que se apaga em "darkened"; no escuro, a
// cabeça da silhueta pende e, em "cried", se ergue de uma vez (tremor, vento); o cartão da 4ª frase; a silhueta de baixo
// gritando "Eloi"; a câmera se afasta devagar até a cruz ficar sozinha no escuro, e a cabeça baixa; o rolo do Salmo 22
// se abre e a primeira linha acende; o cartão do Salmo 22:1; o mesmo rolo, a câmera desce e a linha do verso 18 acende;
// no escuro, ao pé da cruz, um cochicha no ouvido do outro, que aponta para o céu em "Elijah".
const BLOCO_9 = (() => {
  const K0 = LIMITES[8], K1 = LIMITES[9];
  // ---------------------------------------------------------------- tempos
  const T_TREVAS = pw(81, 'trevas') - 0.04;
  const T_SOL = pw(82, 'sol'), T_APAGA = pw(82, 'deixou');
  const T_GRITO = pw(83, 'bradou'), T_VOZ = pw(83, 'voz'), T_FRASE = pw(83, 'quarta') - 0.04;
  const T_ELOI2 = pw(84, 'eloí#2') - 0.04, T_PALAVRAS = [pw(84, 'eloí#2'), pw(84, 'lamá'), pw(84, 'sabactâni')];
  const T_ME = pw(85, 'abandonaste');
  const T_SALMO = pw(86, 'salmo');
  const T_ROUPA = pw(88, 'roupas') - 0.08;
  const T_ELIAS = pw(89, 'elias');
  // vento: riscos finos passando, no quadro (por cima da câmera)
  const vento = (t, k) => (k > 0.02 ? riscos(t, { n: 16, y0: -40, y1: 1100, c: '#8C96B0', op: 0.22 * k, sp: 2600, seed: 9 }) : '');
  // ---------------------------------------------------------------- quem olha para o céu
  // gente ao pé da cruz (pés de y 1040 a 1250), olhando para um ponto do cenário (alvo); escurecida junto com o céu
  function olhando(t, lista, alvo, d) {
    const g = lista.map((p, i) => {
      const dx = alvo[0] - p.x, dy = alvo[1] - (p.y - 398 * p.s), n = Math.hypot(dx, dy);
      return fig({ x: p.x, y: p.y, s: p.s, c: p.c, t, bob: Math.sin(t * 1.5 + i) * 2, flip: p.flip,
        face: { look: [(p.flip ? -1 : 1) * 0.95 * dx / n, 0.95 * dy / n], blink: piscar(t, 1 + i * 1.3), wide: p.wide || 0.25, brow: [[-0.4, 0.55], [-0.4, 0.55]], curve: -0.2, mw: 20 },
        armL: p.armL || { to: [-112, -130], hand: 'mitt' }, armR: p.armR || { to: [112, -130], hand: 'mitt' } }).tudo;
    }).join('');
    return escurece(g, 0.5 * d);
  }

  // ---------------------------------------------------------------- 81. "From noon until three in the afternoon, darkness came over all the land."
  // O sol perdendo a luz; a câmera recua devagar e mostra a cruz ao lado dele. Em "darkness", o geral: o Gólgota inteiro
  // escurece e a câmera abre, com a gente ao pé das cruzes olhando para o céu.
  function scSol(t) {
    const p = prog(t, K0, T_TREVAS), d = lerp(0.2, 0.55, E.inOut(p));
    const g = golgota(t, { d, vento: 0.2, jesus: { cabeca: 0.6 } });
    return out(PL_DEFS + olhar(g.tudo, lerp(1300, 1090, E.inOut(p)), lerp(195, 320, E.inOut(p)), lerp(2.1, 1.3, E.inOut(p))), { vig: 1.2 });
  }
  const GENTE81 = [
    { x: 380, y: 1060, s: 0.9, c: POVO(0) }, { x: 560, y: 1095, s: 0.95, c: MULHER_J(3) }, { x: 1380, y: 1070, s: 0.92, c: SOLDADO(0), flip: true },
    { x: 1560, y: 1100, s: 0.96, c: POVO(1), flip: true },
  ];
  function scTerra(t) {
    const p = prog(t, T_TREVAS, at(82)), d = lerp(0.55, 0.88, E.inOut(p));
    const g = golgota(t, { d, vento: 0.35, jesus: { cabeca: 0.62 } });
    const s = PL_DEFS + g.ceu + g.chao + g.cruzes + olhando(t, GENTE81, [1100, 60], d);
    return out(olhar(s, 960, lerp(600, 560, E.out(p)), lerp(1.02, 0.84, E.out(p))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 82. "Luke simply says: the sun was darkened."
  // Os rostos olhando para cima; a câmera sobe até o sol, que perde a luz em "darkened" (o disco fica escuro, sem
  // eclipse e sem nada que o texto não diga).
  const SOL = [1310, 170];
  const GENTE82 = [{ x: 520, y: 1215, s: 1.12, c: POVO(1) }, { x: 760, y: 1245, s: 1.18, c: MULHER_J(3) }, { x: 1010, y: 1230, s: 1.12, c: SOLDADO(0) }];
  function scOlhamCeu(t) {
    const d = 0.84, ap = lerp(0.3, 1, E.inOut(prog(t, T_APAGA - 0.1, T_APAGA + 0.7)));
    const g = golgota(t, { d, sol: false, vento: 0.35, jesus: { cabeca: 0.62 } });
    let sol = brilho(SOL[0], SOL[1], 380, 0.55 * (1 - ap), 'jzGlowW') + `<circle cx="${SOL[0]}" cy="${SOL[1]}" r="66" fill="${mix('#F4E6C8', '#262836', ap)}"/>`;
    if (ap > 0.02) sol += `<circle cx="${SOL[0]}" cy="${SOL[1]}" r="68" fill="none" stroke="#8790A8" stroke-width="${f1(5 * ap)}" opacity="${r3(0.6 * ap)}"/>`;
    const s = PL_DEFS + g.ceu + sol + g.chao + g.cruzes + olhando(t, GENTE82, SOL, d);
    const sobe = E.inOut(prog(t, at(82) + 0.95, T_SOL - 0.1));
    const z = lerp(1.55, 1.3, sobe) + 0.06 * EZ.snap(prog(t, T_APAGA, T_APAGA + 0.3));
    return out(olhar(s, lerp(760, 1180, sobe), lerp(860, 300, sobe), z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 83. "Around three o'clock, Jesus cried out in a loud voice the fourth sentence:"
  // No escuro, a cabeça pende; em "cried" ela se ergue de uma vez, o queixo desce (o grito), a câmera dá um empurrão e
  // treme, e o vento passa.
  function scGrito(t) {
    const d = lerp(0.9, 1, prog(t, at(83), T_GRITO)), vt = lerp(0.3, 1, EZ.snap(prog(t, T_GRITO, T_GRITO + 0.4)));
    const cab = kf(t, [[at(83), 0.82], [T_GRITO - 0.05, 0.9], [T_GRITO + 0.22, 0, EZ.snap]]);
    const boca = kf(t, [[T_GRITO, 0], [T_GRITO + 0.15, 0.85, EZ.snap], [T_VOZ + 0.3, 0.7], [T_VOZ + 0.65, 0.1]]);
    const g = golgota(t, { d, vento: vt, jesus: { cabeca: cab, boca } });
    const ent = EZ.snap(prog(t, T_GRITO, T_GRITO + 0.35));
    const z = lerp(1.12, 1.2, prog(t, at(83), T_GRITO)) + 0.3 * ent + 0.05 * prog(t, T_GRITO, T_FRASE);
    const [sx, sy] = tremor(t, T_GRITO + 0.05, 24, 0.8);
    return { svg: out(PL_DEFS + olhar(g.tudo, 960, lerp(410, 380, ent), z, sx, sy), { vig: 1.45 }).svg + vento(t, vt), html: '' };
  }
  // o cartão da 4ª frase, que fica até o primeiro "Eloi"
  const scCartao4 = (t) => capitulo(t, T_FRASE, 4, 'Meu Deus! Meu Deus! | Por que me abandonaste?', { aspas: true });

  // ---------------------------------------------------------------- 84. ""Eloi, Eloi, lema sabachthani?""
  // A silhueta de baixo, a cabeça erguida, o queixo no ritmo da voz; um tremor curto em cada palavra e o vento.
  function scEloi(t) {
    const g = golgota(t, { d: 1, vento: 1, jesus: { cabeca: 0, boca: clamp(bocaDe(t, 84) * 1.3) } });
    const [sx, sy] = T_PALAVRAS.reduce((a, tp) => { const v = tremor(t, tp, 9, 0.3); return [a[0] + v[0], a[1] + v[1]]; }, [0, 0]);
    const z = lerp(1.45, 1.6, E.inOut(prog(t, T_ELOI2, at(85))));
    return { svg: out(PL_DEFS + olhar(g.tudo, 960, lerp(385, 365, E.inOut(prog(t, T_ELOI2, at(85)))), z, sx, sy), { vig: 1.45 }).svg + vento(t, 0.9), html: '' };
  }
  // ---------------------------------------------------------------- 85. "Which means, "My God, My God, why have You forsaken Me?""
  // A câmera se afasta devagar até a cruz ficar pequena e sozinha no escuro; depois de "Me?", a cabeça baixa.
  function scSozinho(t) {
    const cab = kf(t, [[T_ME + 0.5, 0.02], [at(86), 0.42]]);
    const g = golgota(t, { d: 1, vento: lerp(0.8, 0.3, prog(t, at(85), at(86))), jesus: { cabeca: cab } });
    const p = E.inOut(prog(t, at(85), at(86) + 0.3));
    return { svg: out(PL_DEFS + olhar(g.tudo, 960, lerp(365, 520, p), lerp(1.6, 0.8, p)), { vig: 1.5 }).svg + vento(t, lerp(0.7, 0.2, p)), html: '' };
  }

  // ---------------------------------------------------------------- 86 a 88. o rolo do Salmo 22
  // O mesmo rolo do bloco 5 (rolo() do comum, 'Salmo 22'), com o texto de dois versos escrito nele (BSB, exatos): o 1º no
  // alto e o 18 mais abaixo; entre eles, as linhas de escrita. L1, L18: cada um aceso em dourado (0 a 1).
  const RC = [960, 470], RK = 1.3;
  const V1 = ['Meu Deus! Meu Deus!', 'Por que me abandonaste?'];
  const V18 = ['Dividiram as minhas roupas', 'entre si, e tiraram sortes', 'pelas minhas vestes.'];
  function salmo(L1, L18) {
    const bloco = (linhas, y0, L) => {
      let b = '';
      if (L > 0.01) b += `<rect x="-136" y="${y0 - 21}" width="272" height="${linhas.length * 23 + 12}" rx="9" fill="#FFD86A" opacity="${r3(0.6 * L)}"/>`;
      linhas.forEach((l, i) => { b += `<text x="-126" y="${y0 + i * 23}" font-family="Geist" font-weight="700" font-size="16" fill="${mix('#7A6A52', '#2B1B10', L)}">${l}</text>`; });
      return b;
    };
    let g = bloco(V1, -74, L1);
    for (let i = 0; i < 5; i++) g += `<path d="M -124 ${4 + i * 23} l ${226 - (i % 3) * 44} 0" stroke="#B8A27A" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    return g + bloco(V18, 140, L18);
  }
  const roloSalmo = (abre, L1, L18, hl = 0) => rolo(RC[0], RC[1], RK, 'Salmo 22', salmo(L1, L18), { abre, cheio: 1, hl });
  // 86. "Remember Psalm 22?": o rolo se abre de novo; em "Psalm" ele brilha; no fim da pergunta, a 1ª linha acende
  function scSalmo(t) {
    const abre = kf(t, [[at(86) + 0.05, 0.1], [at(86) + 0.6, 1, E.out]]), hl = Math.max(0, 1 - Math.abs(t - T_SALMO - 0.15) / 0.45);
    const L1 = E.out(prog(t, fim(86) - 0.15, fim(86) + 0.3));
    const s = fundoMesa(t, 0.75) + roloSalmo(abre, L1, 0, hl);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, at(86), at(87)))), cy = lerp(480, 440, E.inOut(prog(t, fim(86) - 0.3, at(87))));
    return out(olhar(s, 960, cy, z), { vig: 1.3 });
  }
  // 87. "That's its very first line.": o cartão do Salmo 22:1 (BSB; "my" e "me" minúsculos no Salmo)
  const scVerso1 = (t) => cartaoVersiculo(t, at(87), 'Meu Deus! Meu Deus! | Por que me abandonaste?', 'SALMO 22:1 · NVI', { passo: 0.14 });
  // 88. "The same psalm about the garments and the casting of lots.": o rolo de perto, a 1ª linha acesa; a câmera desce
  // pelo rolo e, em "garments", a linha do verso 18 acende
  const yRolo = (y) => RC[1] + RK * y;
  function scVerso18(t) {
    const L18 = E.out(prog(t, T_ROUPA, T_ROUPA + 0.35));
    const s = fundoMesa(t, 0.75) + roloSalmo(1, 1, L18);
    const desce = E.inOut(prog(t, T_ROUPA - 0.75, T_ROUPA + 0.05));
    const z = lerp(1.82, 1.88, prog(t, at(88), at(89))) + 0.04 * EZ.snap(prog(t, T_ROUPA, T_ROUPA + 0.3));
    return out(olhar(s, 960, lerp(yRolo(-75), yRolo(190), desce), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 89. "Some of those standing there heard it and thought he was calling Elijah."
  // No escuro, ao pé da cruz: um cochicha no ouvido do outro (a mão do lado da boca); o outro escuta e, em "Elijah",
  // aponta para o céu (o braço sobe por fora, com uma chave no meio); a mulher ao lado olha para cima.
  const A = { x: 760, y: 1100, s: 0.92 }, B = { x: 975, y: 1080, s: 0.9 }, Cm = { x: 1300, y: 1050, s: 0.82 };
  function scElias(t) {
    const g = golgota(t, { d: 1, vento: 0.3, jesus: { cabeca: 0.42 } });
    const sobe = E.inOut(prog(t, T_ELIAS - 0.25, T_ELIAS + 0.3));
    const cochicha = 1 - E.inOut(prog(t, T_ELIAS - 0.1, T_ELIAS + 0.3));
    // a mulher, atrás, à direita, olhando para a cruz
    let gente = fig({ ...Cm, c: MULHER_J(1), t, bob: Math.sin(t * 1.4 + 1) * 2, flip: true,
      face: { look: [0.45, -0.9], blink: piscar(t, 3.3), wide: 0.3, brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.3, mw: 18 },
      armL: { to: [-30, -200], hand: 'mitt' }, armR: { to: [30, -196], hand: 'mitt' } }).tudo;
    // quem escuta e aponta para o céu (o braço direito, do lado de fora, sobe com uma chave no meio)
    gente += fig({ ...B, c: POVO(2), t, bob: Math.sin(t * 1.5 + 2) * 2, hx: -6 * cochicha,
      face: { look: [lerp(-0.85, 0.3, sobe), lerp(0.05, -0.95, sobe)], blink: piscar(t, 2.4), wide: 0.25 + 0.35 * sobe, brow: [[-0.3, 0.4 + 0.3 * sobe], [-0.3, 0.4 + 0.3 * sobe]], curve: -0.2, open: 0.35 * sobe, mw: 18 },
      armL: { to: [-108, -128], hand: 'mitt' },
      armR: { to: kf2(t, [[T_ELIAS - 0.3, [108, -128]], [T_ELIAS - 0.05, [175, -215]], [T_ELIAS + 0.25, [230, -480], EZ.over]]), hand: 'point' } }).tudo;
    // quem cochicha, na frente: inclinado para o outro, a mão do lado da boca
    gente += fig({ ...A, c: POVO(0), t, lean: 6 * cochicha, hx: 14 * cochicha, tilt: 6 * cochicha, bob: Math.sin(t * 1.5) * 2,
      face: { look: [lerp(0.85, 0.4, sobe), lerp(0.05, -0.85, sobe)], blink: piscar(t, 1.1), brow: [[-0.2, 0.3], [-0.2, 0.3]], open: 0.3 * falaEntre(t, seg(89), T_ELIAS - 0.15), mw: 16, wide: 0.2 * sobe },
      armL: { to: [-108, -128], hand: 'mitt' },
      armR: { to: kf2(t, [[at(89), [108, -128]], [at(89) + 0.35, [150, -228]], [at(89) + 0.65, [100, -322]], [T_ELIAS - 0.2, [100, -322]], [T_ELIAS + 0.25, [150, -228]], [T_ELIAS + 0.6, [108, -128]]]), hand: 'mitt' } }).tudo;
    const s = PL_DEFS + g.ceu + g.chao + g.cruzes + escurece(gente, 0.5);
    // de perto nos dois; em "Elijah", a câmera abre e sobe junto com o braço, até a cruz no escuro
    const cs = E.inOut(prog(t, T_ELIAS - 0.1, T_ELIAS + 0.9));
    const z = lerp(1.45, 1.52, prog(t, at(89), T_ELIAS)) - 0.5 * cs + 0.03 * prog(t, T_ELIAS + 0.9, K1);
    return out(olhar(s, lerp(900, 960, cs), lerp(830, 500, cs), z), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_TREVAS, f: scSol, ref: 'Marcos 15:33', cut: true },
    { a: T_TREVAS, b: at(82), f: scTerra, ref: 'Marcos 15:33' },
    { a: at(82), b: at(83), f: scOlhamCeu, ref: 'Lucas 23:44-45', cut: true },
    { a: at(83), b: T_FRASE, f: scGrito, ref: 'Marcos 15:34', cut: true },
    { a: T_FRASE, b: T_ELOI2, f: scCartao4, ref: null, cut: true },
    { a: T_ELOI2, b: at(85), f: scEloi, ref: 'Marcos 15:34', cut: true },
    { a: at(85), b: at(86), f: scSozinho, ref: 'Marcos 15:34' },
    { a: at(86), b: at(87), f: scSalmo, ref: 'Salmo 22:1', cut: true },
    { a: at(87), b: at(88), f: scVerso1, ref: null, cut: true },
    { a: at(88), b: at(89), f: scVerso18, ref: 'Salmo 22:18', cut: true },
    { a: at(89), b: K1, f: scElias, ref: 'Marcos 15:35', cut: true },
  ];
  const som = [
    [K0, 'brisa', 0.2, T_TREVAS - K0], [T_TREVAS - 0.2, 'sugada', 0.35], [T_TREVAS, 'vento_a', 0.25, at(83) - T_TREVAS],
    [T_APAGA, 'sino_grave', 0.3],
    [T_GRITO, 'baque', 0.3], [T_GRITO + 0.02, 'rajada', 0.5, 1.8],
    [T_FRASE + 0.3, 'tambor', 0.45],
    [T_ELOI2, 'rajada', 0.45, at(85) - T_ELOI2],
    [at(85), 'vento_a', 0.2, at(86) - at(85)],
    [at(86) + 0.05, 'pergaminho', 0.45],
    [at(87) + 0.35, 'tambor', 0.35],
    [at(88), 'pergaminho', 0.25], [T_ROUPA, 'marca', 0.35],
    [at(89), 'multidao', 0.12, K1 - at(89)], [T_ELIAS - 0.05, 'pano', 0.25],
  ];
  return { cenas, som };
})();
