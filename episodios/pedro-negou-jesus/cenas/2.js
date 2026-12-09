// Bloco 2: o 1º momento, "a pedra" (parte 2 do roteiro, frases 12 a 23), de LIMITES[1] a LIMITES[2].
// Mateus 16:18-25 no fim de tarde: "Você é Pedro" e o rochedo; o anúncio da cruz; Pedro chama Jesus à parte e o
// repreende; "Para trás de mim, Satanás!"; a pedra que vira pedra de tropeço (a luz esfria e um pé tropeça numa pedra do
// caminho); "negue-se a si mesmo, tome a sua cruz e siga-me" (a estrada que sobe até o monte com a cruz); a pista:
// NEGAR e SEGUIR. Pedro sempre de frente (figPedro). Jesus sem halo, rosto calmo; na repreensão, firme sem exagero.
const BLOCO_2 = (() => {
  const T0 = LIMITES[1], T1 = LIMITES[2];
  const T = {
    voce: pw(13, 'você'), pedro13: pw(13, 'pedro'), pedra13: pw(13, 'pedra'), edif: pw(13, 'edificarei'), igreja: pw(13, 'igreja'),
    mateus: pw(14, 'mateus'), depois: pw(14, 'depois'),
    sofrer: pw(15, 'sofrer'), morto: pw(15, 'morto'), ress: pw(15, 'ressuscitar'),
    chamou: pw(16, 'chamou'), parte: pw(16, 'parte'), repr: pw(16, 'repreendê-lo'), nunca: pw(16, 'nunca'), senhor: pw(16, 'senhor'), nunca17: pw(17, 'nunca'), acont: pw(17, 'acontecerá'),
    virou: pw(18, 'virou-se'), para: pw(18, 'para'), satanas: pw(18, 'satanás'),
    pedra19: pw(19, 'pedra'), tropeco19: pw(19, 'tropeço'),
    pedra20: pw(20, 'pedra'), virou20: pw(20, 'virou'), pedra20b: pwn(20, 'pedra', 2), tropeco20: pw(20, 'tropeço'),
    disse21: pw(21, 'disse'), alguem: pw(21, 'alguém'), negue: pw(21, 'negue-se'), tome: pw(21, 'tome'), cruz: pw(21, 'cruz'), siga: pw(21, 'siga-me'),
    salvar: pw(22, 'salvar'), vida22: pw(22, 'vida'), perdera: pw(22, 'perderá'),
    negar: pw(23, 'negar'), seguir: pw(23, 'seguir'),
  };
  const C = { pedra: T.pedra13 - 0.12, nunca: T.nunca - 0.15, cruz: T.cruz - 0.35 };
  const rostoP = (t, o = {}) => ({ look: [0.7, 0.05], blink: piscar(t, 2.2), brow: [[-0.2, 0.25], [-0.2, 0.25]], curve: 0.1, mw: 20, ...o });
  const rostoJ = (t, o = {}) => ({ look: [-0.7, 0.1], blink: piscar(t, 3.1), brow: [[-0.15, 0.2], [-0.15, 0.2]], curve: 0.05, mw: 20, ...o });

  // ---------------------------------------------------------------- 12. cartão do 1º momento
  const scCartao = (t) => momento(t, T0, 1, 'A PEDRA');

  // ---------------------------------------------------------------- 13. "Você é Pedro, e sobre esta pedra..." (Mateus 16:18)
  // Plano de dois: Jesus à direita estende a mão aberta para Pedro em "Você é Pedro"; Pedro, de frente, sorri.
  function scVoce(t) {
    const t0 = at(13), { fundo, chao } = campoTarde(t);
    let s = chao + rochedo(260, 760, 0.55, 1);
    [[420, 800, 0.6, 5], [1800, 790, 0.6, 7], [1660, 800, 0.62, 3]].forEach(([x, y, k, i]) => { s += sombraLonga(x, y, k) + fig({ x, y, s: k, c: DISC(i), t, noShadow: true, flip: x > 960, bob: resp(t, i) * 2, face: { look: [x > 960 ? -0.7 : 0.7, 0], blink: piscar(t, i) } }).tudo; });
    const ab = E.out(prog(t, T.voce - 0.3, T.voce + 0.15));
    s += sombraLonga(1260, 980, 1.0, 460) + fig({ x: 1260, y: 980, s: 1.0, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2.5, squash: 0.01 * resp(t, 1),
      face: rostoJ(t, { curve: 0.25, open: 0.25 * bocaDe(t, 13) * prog(t, T.voce - 0.2, T.voce) }), armR: { to: L2([104, -140], [196, -250], ab), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    const sorri = E.inOut(prog(t, T.pedro13, T.pedro13 + 0.6));
    s += sombraLonga(640, 1010, 1.1, 400);
    const P = figPedro({ x: 640, y: 1010, s: 1.1, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: lerp(0, -4, sorri),
      face: rostoP(t, { curve: lerp(0.1, 0.55, sorri), wide: 0.25 * sorri, brow: [[0.1 * sorri, 0.3], [0.1 * sorri, 0.3]] }), armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [70, -230], sorri), hand: 'mitt' } });
    s += P.tudo + `<g style="mix-blend-mode:screen">${brilho(1500, 560, 600, 0.3, 'jzGlow')}</g>` + ciscos(t, -100, 100, 2100, 800, 16, 12, '#FFF0C8');
    const [cx, cy, z] = cmv(t, t0, C.pedra, [1000, 560, 1.02], [900, 520, 1.14]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.pedro13, 0.03), 0, 0, 0.35), { vig: 1.3 });
  }
  // "sobre esta pedra edificarei a minha igreja": o rochedo dourado de perto; em "edificarei" a câmera abre e mostra os
  // dois pequenos ao pé dele, no sol baixo
  function scRocha(t) {
    const { fundo, chao } = campoTarde(t, { solX: 1500, solY: 470 });
    let s = chao + rochedo(980, 760, 1.15, 1) + brilho(1180, 400, 500, 0.35, 'jzGlowW');
    s += sombraLonga(1580, 740, 0.34, 300) + fig({ x: 1580, y: 740, s: 0.34, c: JESUS, t, flip: true, noShadow: true, face: rostoJ(t) }).tudo;
    s += sombraLonga(1470, 745, 0.35, 300) + figPedro({ x: 1470, y: 745, s: 0.35, c: PEDRO, t, noShadow: true, face: rostoP(t, { look: [0.6, -0.2] }) }).tudo;
    s += ciscos(t, 400, 100, 1400, 700, 18, 14, '#FFF0C8');
    const abre = E.inOut(prog(t, T.edif - 0.2, at(14) + 0.1));
    const cx = lerp(1060, 1100, abre), cy = lerp(420, 520, abre), z = lerp(1.75, 1.0, abre) + 0.04 * prog(t, C.pedra, T.edif);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 14. "Mas Mateus conta o que veio logo depois."
  // O mesmo campo: uma nuvem cobre o sol, a luz esfria; os discípulos sentados, Jesus de pé no meio.
  function grupo(t, fr, o = {}) {
    const { fundo, chao } = campoTarde(t, { frio: fr });
    let s = chao + rochedo(1700, 770, 0.6, 1 - fr);
    const sent = [[380, 880, 0.82, 4, 1], [620, 900, 0.85, 3, 1], [1360, 900, 0.85, 7, -1], [1600, 880, 0.82, 5, -1]];
    sent.forEach(([x, y, k, i, lk]) => { const preo = o.preo || 0; s += sentado({ x, y, s: k, c: DISC(i), t, flip: lk < 0, bob: resp(t, i) * 1.5, face: { look: [0.75, -0.2], blink: piscar(t, i + 2), brow: [[-0.5 * preo, 0.3 + 0.3 * preo], [-0.5 * preo, 0.3 + 0.3 * preo]], curve: -0.3 * preo, wide: 0.2 * preo }, armL: { to: [-60, -170] }, armR: { to: [60, -170] } }).tudo; });
    return { fundo, s };
  }
  function scDepois(t) {
    const fr = E.inOut(prog(t, at(14), T.depois + 0.3));
    const { fundo, s: s0 } = grupo(t, fr);
    let s = s0 + fig({ x: 990, y: 860, s: 0.8, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [0, 0.3], curve: -0.05 }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += figPedro({ x: 780, y: 1040, s: 0.98, c: PEDRO, t, noShadow: true, bob: resp(t) * 2, face: rostoP(t, { look: [0.6, -0.3] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, at(14), at(15), [960, 520, 1.12], [960, 560, 1.0]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 15. "Jesus começou a explicar que ia sofrer, ser morto e ressuscitar."
  // Jesus fala, as mãos abertas; os rostos se fecham em "sofrer" e "morto"; em "ressuscitar" Jesus ergue o rosto.
  function scExplica(t) {
    const preo = E.out(prog(t, T.sofrer, T.morto + 0.3));
    const { fundo, s: s0 } = grupo(t, 1, { preo });
    const fala = bocaDe(t, 15), ergue = E.inOut(prog(t, T.ress - 0.1, T.ress + 0.5));
    const maos = kf2(t, [[at(15), [104, -140]], [T.sofrer - 0.2, [170, -220]], [T.morto, [150, -170]], [T.ress - 0.1, [150, -170]], [T.ress + 0.4, [180, -260], EZ.over]]);
    let s = s0 + fig({ x: 990, y: 860, s: 0.8, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, tilt: lerp(4, -3, ergue),
      face: rostoJ(t, { look: [0, lerp(0.4, -0.2, ergue)], curve: -0.15 + 0.2 * ergue, open: 0.3 * fala, brow: [[-0.3, 0.35], [-0.3, 0.35]] }), armL: { to: [-maos[0], maos[1]], hand: 'open' }, armR: { to: maos, hand: 'open' } }).tudo;
    s += figPedro({ x: 780, y: 1040, s: 0.98, c: PEDRO, t, noShadow: true, bob: resp(t) * 2, tilt: 3 * preo,
      face: rostoP(t, { look: [0.6, -0.3], brow: [[-0.6 * preo, 0.3 + 0.35 * preo], [-0.6 * preo, 0.3 + 0.35 * preo]], curve: -0.4 * preo, wide: 0.3 * preo }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, at(15), at(16), [960, 560, 1.0], [960, 470, 1.32]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.morto, 0.03), 0, 0, 0.3) + tinta('#2A2A44', 0.15 * prog(t, T.morto, T.morto + 0.4) * (1 - 0.6 * ergue)), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 16. "E Pedro chamou Jesus à parte e começou a repreendê-lo"
  // Pedro pega Jesus pelo braço e os dois se afastam do grupo (andando para a direita); em "repreendê-lo" Pedro para e
  // vira o rosto para ele.
  function scAParte(t) {
    const t0 = at(16), { fundo, chao } = campoTarde(t, { frio: 1 });
    const anda = E.inOut(prog(t, T.chamou, T.repr)), andando = t > T.chamou && t < T.repr;
    let s = chao;
    [[200, 860, 0.7, 4], [400, 880, 0.72, 3], [-60, 870, 0.72, 7]].forEach(([x, y, k, i]) => { s += sentado({ x, y, s: k, c: DISC(i), t, face: { look: [0.8, -0.1], blink: piscar(t, i) } }).tudo; });
    const fala = E.out(prog(t, T.repr - 0.1, T.repr + 0.3));
    const xj = lerp(860, 1280, anda), xp = lerp(1080, 1500, anda) + 60 * fala, ph = (t - T.chamou) * 7;
    s += fig({ x: xj, y: 960, s: 0.95, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, walk: andando ? ph : null, face: rostoJ(t, { look: [0.8, 0.1] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    // a mão de Pedro segura o braço de Jesus (sem atravessar o peito dele); em "repreendê-lo" a mesma mão sobe, aberta, na direção do rosto
    const puxa = E.out(prog(t, T.chamou - 0.2, T.chamou + 0.2)) * (1 - E.inOut(prog(t, T.repr - 0.1, T.repr + 0.3)));
    s += figPedro({ x: xp, y: 990, s: 1.0, c: PEDRO, t, flip: true, noShadow: true, bob: resp(t) * 2, walk: andando ? ph + 1.5 : (fala > 0.02 && fala < 0.98 ? fala * PI : null), lean: -3 * puxa,
      face: rostoP(t, { look: [lerp(0.3, 0.9, fala), 0], brow: [[0.5 * fala, 0.1], [0.5 * fala, 0.1]], curve: -0.3 * fala, open: 0.35 * bocaDe(t, 16) * fala }),
      armR: { to: L2(L2([104, -140], [125, -232], puxa), [150, -292], fala), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, C.nunca, [900, 560, 1.0], [1360, 520, 1.25]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.35 });
  }
  // "Nunca, Senhor! Isso nunca te acontecerá!": Pedro de perto, balança a cabeça, as mãos espalmadas, a voz forte
  function scNunca(t) {
    const { fundo, chao } = campoTarde(t, { frio: 1, solX: 400 });
    let s = chao;
    s += fig({ x: 1520, y: 1080, s: 1.25, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.8, 0.1], curve: -0.1 }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    const bal = Math.sin((t - T.nunca) * 8) * (1 - prog(t, T.senhor + 0.3, T.senhor + 0.8)) + 0.8 * Math.sin((t - T.nunca17) * 8) * (t > T.nunca17 ? 1 - prog(t, T.acont, T.acont + 0.5) : 0);
    const maos = E.out(prog(t, T.nunca - 0.15, T.nunca + 0.1));
    const P = { x: 820, y: 1120, s: 1.35, c: PEDRO, t, noShadow: true, bob: resp(t) * 3 - 8 * pulso(t, T.nunca, 0.35) - 6 * pulso(t, T.nunca17, 0.35), tilt: 6 * bal * (t > T.nunca ? 1 : 0), hx: 5 * bal,
      face: rostoP(t, { look: [0.85, 0], brow: [[0.7, 0.15], [0.7, 0.15]], curve: -0.4, wide: 0.25, open: 0.45 * bocaDe(t, t < at(17) ? 16 : 17), mouth: bocaDe(t, t < at(17) ? 16 : 17) > 0.6 ? 'o' : null }),
      armL: { to: L2([-100, -140], [-200, -260], maos), hand: 'open' }, armR: { to: L2([104, -140], [210, -262], maos), hand: 'open' } };
    s += figPedro(P).tudo;
    const [cx, cy, z] = cmv(t, C.nunca, at(18), [980, 500, 1.12], [900, 470, 1.28]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.nunca, 0.04) + empurra(t, T.nunca17, 0.03), ...tremor(t, T.nunca, 4, 0.25), 0.3), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 18-19. "Para trás de mim, Satanás! Você é uma pedra de tropeço para mim."
  // Jesus está de costas e vira (de costas para de frente, com um giro rápido); em "Satanás", firme, estende o braço
  // para o lado (para trás de mim), sem expressão exagerada; Pedro recua, assustado. A câmera dá um empurrão seco.
  function scSatanas(t) {
    const { fundo, chao } = campoTarde(t, { frio: 1, solX: 400 });
    let s = chao;
    const gira = prog(t, T.virou - 0.05, T.virou + 0.25), frente = gira > 0.5, sx = Math.abs(1 - 2 * gira);
    const firme = E.out(prog(t, T.satanas - 0.25, T.satanas + 0.05));
    const recua = E.out(prog(t, T.satanas, T.satanas + 0.35));
    const P = figPedro({ x: 560 - 40 * recua, y: 1100, s: 1.25, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, lean: -5 * recua, tilt: 6 * recua,
      face: rostoP(t, { look: [0.8, -0.05], brow: [[lerp(0.6, -0.7, recua), 0.2 + 0.4 * recua], [lerp(0.6, -0.7, recua), 0.2 + 0.4 * recua]], curve: -0.35, wide: 0.55 * recua, open: 0.2 * recua }),
      armL: { to: [-100, -150] }, armR: { to: L2([196, -215], [110, -185], recua), hand: 'open' } });
    s += P.tudo;
    const oJ = { x: 1330, y: 1060, s: 1.2, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, squash: 0, lean: -2 * firme };
    // o giro: o corpo estreita até 70% e as costas viram frente numa fusão curta (antes encolhia até virar uma linha)
    const Jf = fig({ ...oJ, face: rostoJ(t, { look: [-0.85, 0.05], brow: [[0.45 * firme, 0.1], [0.45 * firme, 0.1]], curve: -0.2 * firme, open: 0.35 * bocaDe(t, 18) }),
      armR: { to: [104, -140], hand: 'open' }, armL: { to: L2([-100, -140], [-236, -250], firme), hand: 'open' } });
    const Jc = costas({ ...oJ, flip: false });
    const mf = E.inOut(prog(gira, 0.3, 0.7)), k = 0.7 + 0.3 * sx;
    const J = { tudo: (mf < 1 ? OP(1 - mf, Jc.tudo) : '') + (mf > 0 ? OP(mf, Jf.tudo) : '') };
    s += `<g transform="translate(${f1(1330 * (1 - k))} 0) scale(${r3(k)} 1)">${J.tudo}</g>`;
    const [cx, cy, z] = cmv(t, at(18), at(19), [980, 520, 1.12], [1020, 500, 1.2]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.satanas, 0.07), ...tremor(t, T.satanas, 7, 0.3), 0.3), { vig: 1.45 });
  }
  // "Você é uma pedra de tropeço para mim.": sobre o ombro de Jesus, Pedro de perto, atingido; a câmera entra em "tropeço"
  function scTropeco(t) {
    const { fundo, chao } = campoTarde(t, { frio: 1, solX: 400 });
    let s = chao;
    const cai = E.inOut(prog(t, T.tropeco19 - 0.2, T.tropeco19 + 0.6));
    s += figPedro({ x: 820, y: 1120, s: 1.35, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, tilt: lerp(6, 10, cai), lean: -2,
      face: rostoP(t, { look: [0.6, lerp(0, 0.5, cai)], brow: [[-0.7, 0.55], [-0.7, 0.55]], curve: -0.45, wide: lerp(0.5, 0.1, cai), lid: 0.3 * cai }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += costas({ x: 1450, y: 1260, s: 1.7, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2 }).tudo;
    const [cx, cy, z] = cmv(t, at(19), at(20), [1000, 500, 1.1], [900, 460, 1.3]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 20. "No mesmo capítulo, a pedra virou pedra de tropeço."
  // O rochedo dourado; em "virou" a luz esfria e a câmera desce até uma pedra no caminho, na sombra; em "tropeço" um pé
  // de sandália bate nela e levanta poeira.
  function scVirou(t) {
    const fr = E.inOut(prog(t, T.virou20 - 0.2, T.virou20 + 0.4)), { fundo, chao } = campoTarde(t, { frio: fr, solX: 1500, solY: 470 });
    let s = chao + rochedo(980, 760, 1.15, 1 - fr) + brilho(1180, 400, 500, 0.35 * (1 - fr), 'jzGlowW');
    // o caminho de terra, a pedra no meio
    s += `<path d="M 300 1600 C 600 1200 820 980 900 820 L 1060 820 C 1100 980 1300 1200 1600 1600 Z" fill="#7A6450" ${stk(5)}/>`;
    s += pedra(980, 1040, 120, 70, '#5A4E44', 3);
    const tb = T.tropeco20, pe = kf2(t, [[tb - 0.5, [600, 1040]], [tb - 0.04, [900, 1030], E.in], [tb + 0.1, [930, 1000], EZ.snap], [tb + 0.6, [1010, 1010]]]);
    const rot = kf(t, [[tb - 0.5, 0], [tb - 0.04, 6], [tb + 0.1, -14, EZ.snap], [tb + 0.6, -6]]);
    if (t > tb - 0.5) s += `<g transform="translate(${f1(pe[0])} ${f1(pe[1])}) rotate(${f1(rot)})"><rect x="-150" y="-400" width="70" height="390" rx="34" fill="${PEDRO.skin}" ${stk(6)}/><path d="M -205 -165 Q -128 -150 -48 -165 L -62 -760 L -192 -760 Z" fill="${PEDRO.robe}" ${stk(6)}/><ellipse cx="-80" cy="0" rx="90" ry="34" fill="${PEDRO.shoe}" ${stk(6)}/><path d="M -140 -10 L -40 -30" stroke="#6A4A2A" stroke-width="8"/></g>`;
    const po = prog(t, tb, tb + 0.9);
    if (po > 0 && po < 1) for (let i = 0; i < 7; i++) { const a = -PI * (0.15 + 0.7 * (i / 6)); s += `<circle cx="${f1(960 + Math.cos(a) * 160 * po)}" cy="${f1(1010 + Math.sin(a) * 90 * po)}" r="${f1(20 + 30 * po)}" fill="#B9A488" opacity="${r3(0.55 * (1 - po))}"/>`; }
    const desce = E.inOut(prog(t, T.virou20 - 0.1, T.pedra20b + 0.2));
    const cx = lerp(1060, 960, desce), cy = lerp(430, 900, desce), z = lerp(1.6, 1.7, desce) + 0.05 * prog(t, at(20), T.virou20);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, tb, 0.05), ...tremor(t, tb + 0.05, 9, 0.3), 0.3), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- 21. "Se alguém quiser acompanhar-me, negue-se a si mesmo, tome a sua cruz e siga-me."
  // Na estrada, no fim da tarde, Jesus fala aos discípulos (e à multidão, Marcos 8:34): a mão no peito em "negue-se";
  // depois a câmera sobe pela estrada até o monte com a cruz, ao longe; em "siga-me" Jesus, de costas, começa a subir.
  function estrada(t, fr = 1) {
    const { fundo, chao } = campoTarde(t, { frio: 0.5 * fr, solX: 1300, solY: 380, y: 600 });
    let f = fundo + cruzMonte(1300, 470, 0.32, { rim: 0.4, lado: -1, cor: '#6A4E52' });
    let s = chao + `<path d="M 300 1600 C 700 1100 1180 760 1290 600 L 1320 600 C 1360 760 1500 1100 1700 1600 Z" fill="#9A7A5A" ${stk(5)}/>`;
    return { fundo: f, s };
  }
  function scSiga(t) {
    const { fundo, s: s0 } = estrada(t);
    let s = s0;
    s += multidao(t, { x0: 120, x1: 760, y0: 800, y1: 880, fileiras: 2, n: 5, s0: 0.48, s1: 0.58, c: POVO, seed: 21, olhar: 0.6 });
    [[1500, 940, 0.82, 3], [1700, 960, 0.85, 4], [380, 960, 0.85, 6]].forEach(([x, y, k, i]) => { s += fig({ x, y, s: k, c: DISC(i), t, noShadow: true, flip: x > 960, bob: resp(t, i) * 2, face: { look: [x > 960 ? -0.7 : 0.7, 0], blink: piscar(t, i) } }).tudo; });
    const peito = E.out(prog(t, T.negue - 0.25, T.negue + 0.1)) * (1 - E.inOut(prog(t, T.tome - 0.2, T.tome + 0.2)));
    const fala = bocaDe(t, 21);
    s += fig({ x: 1060, y: 900, s: 0.9, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.3, 0.1], open: 0.3 * fala }),
      armR: { to: L2(L2([104, -140], [170, -230], prog(t, T.alguem - 0.3, T.alguem)), [30, -246], peito), hand: 'open', front: peito > 0.5 }, armL: { to: [-100, -140] } }).tudo;
    s += figPedro({ x: 740, y: 1060, s: 1.02, c: PEDRO, t, noShadow: true, bob: resp(t) * 2, face: rostoP(t, { look: [0.75, -0.2] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, at(21), C.cruz, [960, 560, 1.0], [1000, 520, 1.15]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.negue, 0.025), 0, 0, 0.35), { vig: 1.35 });
  }
  function scCruzLonge(t) {
    const { fundo, s: s0 } = estrada(t);
    const sobe = E.inOut(prog(t, C.cruz, T.cruz + 0.5)), anda = prog(t, T.siga - 0.1, at(22) + 0.3);
    let s = s0;
    s += costas({ x: lerp(1180, 1285, anda), y: lerp(900, 700, anda), s: lerp(0.5, 0.32, anda), c: JESUS, t, noShadow: true, walk: anda > 0 && anda < 1 ? (t - T.siga) * 7 : null }).tudo;
    s += costas({ x: 760, y: 1200, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 2 }).tudo;
    // a câmera sobe até a cruz sem perder Jesus: ele sobe a estrada acima da legenda (antes a cabeça dele ficava sob ela)
    const cx = lerp(1000, 1290, sobe), cy = lerp(560, 500, sobe), z = lerp(1.15, 1.5, sobe) - 0.15 * E.inOut(anda);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.55) + tinta('#3A2A4A', 0.12 * sobe), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 22. "Pois quem quiser salvar a sua vida, a perderá."
  function scPerdera(t) {
    const { fundo, s: s0 } = estrada(t);
    let s = s0 + `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#2A1A3A" opacity="0.12"/>`;
    const pensa = E.inOut(prog(t, T.vida22, T.perdera + 0.3));
    s += figPedro({ x: 900, y: 1200, s: 1.55, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: lerp(-2, 4, pensa),
      face: rostoP(t, { look: [lerp(0.4, 0.1, pensa), lerp(-0.2, 0.5, pensa)], brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.2, lid: 0.25 * pensa }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += vento(t, { op: 0.12, n: 5, ang: 4, y0: 100, y1: 600, cor: '#FFE8D0' });
    const [cx, cy, z] = cmv(t, at(22), T.negar, [960, 500, 1.05], [930, 470, 1.22]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.perdera, 0.02), 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 23. a pista: NEGAR e SEGUIR
  const scPista = (t) => pista(t, T.negar - 0.35, [['NEGAR', T.negar], ['SEGUIR', T.seguir]], { seed: 52 });

  const cenas = [
    { a: T0, b: at(13), f: scCartao, ref: null, cut: true, dark: true },
    { a: at(13), b: C.pedra, f: scVoce, ref: [[seg(13), 'Mateus 16:18']], cut: true },
    { a: C.pedra, b: at(14), f: scRocha, ref: null, cut: true },
    { a: at(14), b: at(15), f: scDepois, ref: null, cut: true },
    { a: at(15), b: at(16), f: scExplica, ref: [[seg(15), 'Mateus 16:21']], cut: true },
    { a: at(16), b: C.nunca, f: scAParte, ref: [[seg(16), 'Mateus 16:22']], cut: true },
    { a: C.nunca, b: at(18), f: scNunca, ref: null, cut: true },
    { a: at(18), b: at(19), f: scSatanas, ref: [[seg(18), 'Mateus 16:23']], cut: true },
    { a: at(19), b: at(20), f: scTropeco, ref: null, cut: true },
    { a: at(20), b: at(21), f: scVirou, ref: null, cut: true },
    { a: at(21), b: C.cruz, f: scSiga, ref: [[seg(21), 'Mateus 16:24']], cut: true },
    { a: C.cruz, b: at(22), f: scCruzLonge, ref: null, cut: true },
    { a: at(22), b: T.negar - 0.35, f: scPerdera, ref: [[seg(22), 'Mateus 16:25']], cut: true },
    { a: T.negar - 0.35, b: T1, f: scPista, ref: null, cut: true, dark: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.6], [T0 + 0.3, 'tambor', 0.5],
    [at(13) - 0.1, 'whoosh2', 0.35], [at(13), 'brisa', 0.34, at(15) - at(13)], [T.voce - 0.3, 'pano', 0.3],
    [C.pedra - 0.1, 'whoosh2', 0.3], [T.edif - 0.2, 'riser', 0.25], [T.igreja, 'sino_grave', 0.3],
    [at(14) - 0.1, 'whoosh2', 0.3], [at(14) + 0.3, 'vento_a', 0.25, at(16) - at(14)],
    [T.morto, 'baque', 0.3],
    [at(16) - 0.1, 'whoosh2', 0.32], [T.chamou, 'passos_terra', 0.32], [T.chamou - 0.1, 'pano', 0.3],
    [C.nunca - 0.05, 'whoosh2', 0.36], [T.nunca - 0.1, 'pano', 0.38],
    [at(18) - 0.1, 'whoosh2', 0.3], [T.virou - 0.05, 'pano', 0.4], [T.satanas, 'baque', 0.5], [T.satanas, 'sino_grave', 0.3],
    [at(19) - 0.1, 'whoosh2', 0.28], [T.tropeco19, 'coracao', 0.4],
    [at(20) - 0.1, 'whoosh2', 0.3], [T.virou20 - 0.2, 'whoosh2', 0.4], [T.tropeco20, 'pedras', 0.55], [T.tropeco20 + 0.02, 'baque', 0.4],
    [at(21) - 0.1, 'whoosh2', 0.3], [at(21), 'brisa', 0.3, at(23) - at(21)], [at(21), 'multidao', 0.12, C.cruz - at(21)], [T.negue - 0.2, 'pano', 0.3],
    [C.cruz - 0.1, 'whoosh2', 0.36], [T.cruz, 'sino_grave', 0.3], [T.siga, 'passos_terra', 0.25],
    [at(22) - 0.1, 'whoosh2', 0.28],
    [T.negar - 0.4, 'whoosh2', 0.3], [T.negar, 'tambor', 0.5], [T.seguir, 'tambor', 0.55],
  ];
  return { cenas, som };
})();
