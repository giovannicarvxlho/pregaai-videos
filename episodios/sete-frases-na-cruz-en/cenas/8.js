// Bloco 8: Maria e João ao pé da cruz (frases 73 a 80; João 19:25-27). De LIMITES[7] (at(73)) a LIMITES[8] (at(81)).
// Planos: o Gólgota de cima a baixo, da cruz até as mulheres de pé; Maria olhando para cima, aflita e contida (as pernas
// da silhueta no alto); a câmera corre até João, ao lado dela; o cartão da 3ª frase; a silhueta vira a cabeça para
// Maria e diz "Woman"; Maria ouve e olha para João; o geral: a cabeça passa de Maria para João; João ouve e olha para
// Maria; os dois se olham, João chega perto e põe a mão no ombro dela; em sépia, como lembrança, os dois chegando à
// porta de uma casa simples ("took her into his home"); a cruz de baixo, os dois pequenos ao pé dela, e a câmera sobe
// até a cabeça de Jesus, virada para eles. Jesus na cruz sempre em silhueta.
const BLOCO_8 = (() => {
  const K0 = LIMITES[7], K1 = LIMITES[8];
  // ---------------------------------------------------------------- tempos
  const T_VE = pw(77, 'saw'), T_MULHER = pw(77, 'woman'), T_FILHO = pw(77, 'here') - 0.04, T_SEU = pw(77, 'your');
  const T_DISC = pw(78, 'disciple'), T_MAE = pw(78, 'here') - 0.04, T_MAE2 = pw(78, 'mother');
  const T_CASA = pw(79, 'disciple') - 0.1;
  const T_SOBE = at(80) + 0.7, T_CHEGA = pw(80, 'taking');
  // a luz: ainda é dia, um pouco antes das trevas do meio-dia (o bloco 9 começa em d 0,2)
  const D = (t) => lerp(0.12, 0.2, prog(t, K0, K1));
  // ---------------------------------------------------------------- quem está ao pé da cruz (João 19:25)
  // Maria à esquerda do poste da cruz, João à direita, as outras três mulheres mais para os lados. Pés de y 1030 a 1105.
  const PM = { x: 800, y: 1100, s: 1 }, PJ = { x: 1120, y: 1105, s: 1 };
  const MULH = [{ x: 420, y: 1030, s: 0.86, i: 0 }, { x: 1390, y: 1040, s: 0.88, i: 2 }, { x: 565, y: 1055, s: 0.9, i: 1 }];
  const CABECA = naCruz(GOL.J, 0, -398); // a cabeça de Jesus no cenário (960, 274)
  // olhar para a cabeça de Jesus, de quem está em P
  const praCruz = (P) => { const dx = CABECA[0] - P.x, dy = CABECA[1] - (P.y - 398 * P.s), n = Math.hypot(dx, dy); return [0.95 * dx / n, 0.95 * dy / n]; };
  const BROW_M = [[-0.6, 0.5], [-0.6, 0.5]], BROW_J = [[-0.4, 0.35], [-0.4, 0.35]];
  const caraMaria = (t, o = {}) => ({ look: praCruz(PM), blink: piscar(t, 1.2), brow: BROW_M, curve: -0.35, mw: 22, ...o });
  const caraJoao = (t, o = {}) => ({ look: praCruz(PJ), blink: piscar(t, 2.6), brow: BROW_J, curve: -0.25, mw: 22, ...o });
  // as mãos de Maria juntas no peito (contida)
  const MAOS_M = { armL: { to: [-22, -196], hand: 'mitt' }, armR: { to: [24, -192], hand: 'mitt' } };
  const maria = (t, o = {}) => fig({ ...PM, c: MARIA, t, bob: Math.sin(t * 1.6) * 2, ...MAOS_M, ...o, face: caraMaria(t, o.face) });
  const joao = (t, o = {}) => fig({ ...PJ, c: JOAO, t, bob: Math.sin(t * 1.5 + 1) * 2, armR: { to: [40, -190], hand: 'mitt' }, ...o, face: caraJoao(t, o.face) });
  function mulheres(t) {
    return MULH.map((m) => { const P = { x: m.x, y: m.y, s: m.s };
      return fig({ ...P, c: MULHER_J(m.i), t, bob: Math.sin(t * 1.4 + m.i) * 2, face: { look: praCruz(P), blink: piscar(t, 3 + m.i), brow: [[-0.45, 0.3], [-0.45, 0.3]], curve: -0.3, mw: 20 },
        armL: { to: [-30, -190], hand: 'mitt' }, armR: { to: m.i === 1 ? [108, -128] : [30, -186], hand: 'mitt' } }).tudo; }).join('');
  }
  // O perfil da silhueta: o crucificado() do comum só tira o nariz para fora da cabeça com olha = ±1, e pouco; aqui, por
  // cima dele, o nariz sai mais conforme a cabeça vira (mesma conta de posição da cabeça do crucificado), com o contorno
  // de luz só do lado de fora da cabeça. Assim dá para ler para quem ele olha (Maria ou João).
  function perfilJ(t, oj, d) {
    const ol = clamp(oj.olha ?? 0, -1, 1), a = Math.abs(ol);
    if (a < 0.25) return '';
    const P = GOL.J, k = clamp(oj.cabeca ?? 0.45), bo = clamp(oj.boca ?? 0), rs = Math.sin(t * 1.5) * 3;
    const hx = lerp(0, 16, k) + ol * 12, hy = lerp(-6, 34, k) - bo * 4 + rs * 0.4, tilt = lerp(-4, 24, k) + ol * 7;
    const sd = Math.sign(ol), e = clamp((a - 0.25) / 0.6);
    const nz = `M ${sd * 80} -42 L ${f1(sd * (100 + 30 * e))} ${f1(2 - 4 * e)} L ${sd * 82} 22 Z`, id = 'sf8n' + (UID++);
    const fora = `<clipPath id="${id}"><path d="M -300 -300 H 300 V 300 H -300 Z M 100 0 A 100 100 0 1 0 -100 0 A 100 100 0 1 0 100 0 Z" clip-rule="evenodd"/></clipPath>`;
    const cab = (inner) => `<g transform="translate(${f1(hx)} ${f1(-398 + hy)}) rotate(${f1(tilt)} 0 92)">${inner}</g>`;
    const col = mix('#1A1214', '#07070A', d), aro = mix('#FFF1CF', '#8790A8', d), na = cab(`<path d="${nz}" fill="${aro}" clip-path="url(#${id})"/>`);
    return fora + `<g transform="translate(${f1(P.x - 3.2)} ${f1(P.y - 2.6)}) scale(${r3(P.s)})">${na}</g><g transform="translate(${f1(P.x + 2.8)} ${f1(P.y - 2.2)}) scale(${r3(P.s)})">${na}</g>` +
      G(P.x, P.y, P.s, cab(`<path d="${nz}" fill="${col}"/>`));
  }
  // o Gólgota com quem está ao pé da cruz; jesus: opções da silhueta; gente: svg de quem está na frente
  function cena(t, jesus, gente) {
    const d = D(t), g = golgota(t, { d, jesus });
    return PL_DEFS + g.ceu + g.chao + g.cruzes + perfilJ(t, jesus, d) + escurece(gente, 0.5 * d);
  }
  // foco: quem fica nítido nos planos de perto ('M' Maria, 'J' João, 'MJ' os dois); os outros ficam desfocados
  const borra = (svg, sim) => (sim ? `<g filter="url(#jzBlur7)">${svg}</g>` : svg);
  const todos = (t, oM = {}, oJ = {}, foco = '') => borra(mulheres(t), foco) + borra(maria(t, oM).tudo, foco && !foco.includes('M')) + borra(joao(t, oJ).tudo, foco && !foco.includes('J'));

  // ---------------------------------------------------------------- 73. "Near the cross stood some women."
  // A câmera desce da cruz (a silhueta) até as mulheres de pé, ao pé dela.
  function scMulheres(t) {
    const p = E.inOut(prog(t, K0 + 0.1, at(74) - 0.05));
    const s = cena(t, { cabeca: 0.58 }, todos(t));
    return out(olhar(s, lerp(960, 930, p), lerp(380, 640, p), lerp(1.06, 0.98, p)), { vig: 1.15 });
  }
  // ---------------------------------------------------------------- 74. "Among them was Mary, the mother of Jesus."
  // Maria olhando para cima, para o filho (as pernas da silhueta no alto, à direita); a câmera aproxima devagar.
  function scMaria(t) {
    const p = E.inOut(prog(t, at(74), at(75)));
    const s = cena(t, { cabeca: 0.58 }, todos(t, {}, {}, 'M'));
    return out(olhar(s, 860, 640, lerp(1.62, 1.8, p)), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 75. "Next to her, the disciple whom Jesus loved."
  // A câmera corre de Maria até João, ao lado dela, do outro lado do poste.
  function scJoao(t) {
    const p = E.inOut(prog(t, at(75) + 0.1, at(75) + 1.4));
    const s = cena(t, { cabeca: 0.58 }, todos(t, {}, {}, 'MJ'));
    return out(olhar(s, lerp(860, 1060, p), 640, lerp(1.8, 1.72, prog(t, at(75), at(76)))), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 76. "The third sentence is in John."
  const scCartao = (t) => capitulo(t, at(76), 3, 'Woman, here is your son', { aspas: true });

  // ---------------------------------------------------------------- 77. a silhueta vira a cabeça para Maria e fala
  // A cabeça, que pendia, sobe um pouco e vira para baixo, à esquerda, onde Maria está ("Jesus saw his mother there");
  // o queixo desce em "Woman". A câmera aproxima devagar e dá um empurrão na fala.
  const cabMaria = (t) => ({ cabeca: kf(t, [[at(77) + 0.1, 0.6], [T_VE + 0.2, 0.3]]), olha: kf(t, [[at(77) + 0.3, 0], [T_VE + 0.3, -0.95]]) });
  function scOlha(t) {
    const s = cena(t, { ...cabMaria(t), boca: falaEntre(t, T_MULHER, T_FILHO - 0.08) }, todos(t));
    const z = lerp(1.65, 1.9, E.inOut(prog(t, at(77), T_FILHO))) + 0.07 * EZ.snap(prog(t, T_MULHER, T_MULHER + 0.3));
    return out(olhar(s, lerp(950, 925, prog(t, at(77), T_FILHO)), 370, z), { vig: 1.25 });
  }
  // Maria ouve ("here is your son") e, em "your", os olhos passam para João, à direita.
  function scMariaOuve(t) {
    const k = E.inOut(prog(t, T_SEU - 0.15, T_SEU + 0.3));
    const lk = praCruz(PM), face = { look: [lerp(lk[0], 0.85, k), lerp(lk[1], -0.05, k)], brow: [[lerp(-0.6, -0.35, k), 0.5], [lerp(-0.6, -0.35, k), 0.5]] };
    const s = cena(t, cabMaria(t), todos(t, { face, hx: 6 * k, tilt: 3 * k }, {}, 'M'));
    return out(olhar(s, 800, 690, lerp(2.25, 2.4, prog(t, T_FILHO, at(78)))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 78. "And to the disciple, "Here is your mother.""
  // O geral: a cabeça passa de Maria (esquerda) para João (direita); os dois olham para cima.
  function scVira(t) {
    const k = E.inOut(prog(t, T_DISC - 0.4, T_DISC + 0.35));
    const s = cena(t, { cabeca: 0.3, olha: lerp(-0.95, 0.95, k) }, todos(t));
    return out(olhar(s, 960, lerp(560, 535, prog(t, at(78), T_MAE)), lerp(1.0, 1.07, prog(t, at(78), T_MAE))), { vig: 1.2 });
  }
  // João ouve e, em "mother", os olhos passam para Maria, à esquerda.
  function scJoaoOuve(t) {
    const k = E.inOut(prog(t, T_MAE2 - 0.15, T_MAE2 + 0.25));
    const lk = praCruz(PJ), face = { look: [lerp(lk[0], -0.85, k), lerp(lk[1], -0.05, k)], brow: [[lerp(-0.4, -0.25, k), 0.35], [lerp(-0.4, -0.25, k), 0.35]] };
    const s = cena(t, { cabeca: 0.3, olha: 0.95 }, todos(t, {}, { face, hx: -6 * k, tilt: -3 * k }, 'J'));
    return out(olhar(s, 1120, 690, lerp(2.25, 2.4, prog(t, T_MAE, at(79)))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 79. "John says that from that hour, the disciple took her into his home."
  // Os dois se olham; João chega um passo mais perto e põe a mão no ombro dela (a mão sai de baixo e contorna por fora,
  // longe do ombro dele); Maria inclina a cabeça para ele.
  const T_PASSO = at(79) + 0.15, T_MAO = at(79) + 0.7, JX = 1085;
  const jx79 = (t) => lerp(PJ.x, JX, E.inOut(prog(t, T_PASSO, T_PASSO + 0.5)));
  // o ombro direito de Maria (do lado do João), no espaço do João
  const ombroM = (jx) => [(PM.x + 76 * PM.s - jx) / PJ.s, -298];
  function scJuntos(t) {
    const olham = E.inOut(prog(t, at(79), at(79) + 0.4)), jx = jx79(t), anda = t > T_PASSO && t < T_PASSO + 0.5;
    const mao = kf2(t, [[T_MAO, [-108, -128]], [T_MAO + 0.35, [-200, -196]], [T_MAO + 0.75, ombroM(JX), EZ.over]]);
    let g = borra(mulheres(t), true);
    g += maria(t, { hx: 8 * olham, tilt: 5 * E.inOut(prog(t, T_MAO + 0.45, T_MAO + 1.1)), face: { look: [lerp(0.3, 0.8, olham), lerp(-0.9, 0.05, olham)], curve: -0.2, brow: [[-0.5, 0.5], [-0.5, 0.5]] } }).tudo;
    g += fig({ x: jx, y: PJ.y, s: PJ.s, c: JOAO, t, walk: anda ? (t - T_PASSO) * 12 : null, bob: Math.sin(t * 1.5 + 1) * 2, hx: -8 * olham,
      face: { look: [lerp(-0.3, -0.8, olham), lerp(-0.9, 0.05, olham)], blink: piscar(t, 2.6), brow: [[-0.3, 0.35], [-0.3, 0.35]], curve: -0.1, mw: 22 },
      armL: { to: mao, hand: 'mitt', front: true }, armR: { to: [40, -190], hand: 'mitt' } }).tudo;
    const s = cena(t, { cabeca: 0.38, olha: -0.4 }, g);
    return out(olhar(s, 905, 690, lerp(1.6, 1.75, E.inOut(prog(t, at(79), T_CASA)))), { vig: 1.25 });
  }
  // Em sépia, como lembrança: uma casa simples de teto plano, a porta aberta com luz dentro; os dois chegam andando,
  // ela na frente e ele atrás com a mão no ombro dela. A câmera acompanha e aproxima.
  function casa(t) {
    let s = `<rect x="-600" y="-500" width="3120" height="1400" fill="url(#jzSkyDay)"/>` + cloud(240 + t * 6, 170, 0.9);
    s += `<rect x="-600" y="880" width="3120" height="800" fill="#D8C29C"/><line x1="-600" y1="880" x2="2520" y2="880" ${stk(5)}/>`;
    // a casa: paredes de pedra rebocada, teto plano com a mureta, as pontas das vigas, uma janelinha e a porta
    const X0 = 1000, X1 = 1820, Y0 = 330, Y1 = 880;
    const idc = 'sf8c' + (UID++);
    s += `<clipPath id="${idc}"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}"/></clipPath><g clip-path="url(#${idc})">${muro(X0, Y0, X1, Y1, { base: '#E6D2B4', line: '#C9AE8A' }, 4, 70)}</g>`;
    s += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="none" ${stk(7)}/>`;
    s += `<rect x="${X0 - 24}" y="${Y0 - 44}" width="${X1 - X0 + 48}" height="48" rx="4" fill="#D9C09A" ${stk(6)}/>`;
    for (let x = X0 + 40; x < X1; x += 110) s += `<circle cx="${x}" cy="${Y0 + 26}" r="12" fill="#8A6A48" ${stk(4)}/>`;
    s += `<rect x="1560" y="470" width="130" height="110" rx="6" fill="#3A2418" ${stk(6)}/><line x1="1625" y1="470" x2="1625" y2="580" stroke="#8A6A48" stroke-width="8"/>`;
    const porta = 'M 1170 880 L 1170 600 Q 1170 530 1250 530 Q 1330 530 1330 600 L 1330 880 Z';
    s += `<path d="${porta}" fill="#5A3A26" ${stk(7)}/>` + brilho(1250, 760, 220, 0.75) + `<path d="M 1186 880 L 1186 606 Q 1186 548 1250 548 Q 1314 548 1314 606 L 1314 880 Z" fill="#FFD994" opacity="0.55"/>`;
    s += `<path d="M 1170 880 L 1170 600 L 1112 586 L 1112 892 Z" fill="#7A5634" ${stk(6)}/><circle cx="1128" cy="740" r="7" fill="#3A2418"/>`;
    return s;
  }
  function scCasa(t) {
    const t0 = T_CASA - 1.1; // eles já vêm andando desde antes do corte
    const P = { y: 900, s: 0.62 }, v = 150, mx = 700 + v * (t - t0), jx = mx - 240 * P.s, w = (t - t0) * 7.5;
    // ele atrás (à esquerda), virado para a direita: a mão direita dele no ombro esquerdo dela
    const alvo = [(mx - 62 * P.s - jx) / P.s, -302];
    let g = fig({ x: mx, y: P.y, s: P.s, c: MARIA, t, walk: w, face: { look: [0.7, 0.15], blink: piscar(t, 1.2), brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.1, mw: 22 } }).tudo;
    g += fig({ x: jx, y: P.y + 4, s: P.s, c: JOAO, t, walk: w, face: { look: [0.7, 0.2], blink: piscar(t, 2.6), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: 0, mw: 22 },
      armR: { to: alvo, hand: 'mitt', front: true } }).tudo;
    const p = prog(t, T_CASA, at(80));
    const inner = olhar(casa(t) + g, lerp(860, 990, p), 610, lerp(1.22, 1.36, E.inOut(p)));
    return memoria(inner, t, T_CASA);
  }
  // ---------------------------------------------------------------- 80. "Nailed to the cross, Jesus is still taking care of the ones he's leaving behind."
  // A cruz de baixo: o pé da cruz, e os dois pequenos ao pé dela, juntos, a mão dele no ombro dela; a câmera sobe pelo
  // poste até a cabeça, que continua virada para baixo, para o lado deles.
  function scDeBaixo(t) {
    const d = D(t), sobe = E.inOut(prog(t, T_SOBE, T_CHEGA));
    const oj = { cabeca: lerp(0.4, 0.5, prog(t, at(80), K1)), olha: -0.85 }, g = golgota(t, { d, jesus: oj });
    const P = { y: 905, s: 0.55 }, mx = 690, jx = mx + 240 * P.s, lk = (x) => praCruz({ x, y: P.y, s: P.s });
    let dois = fig({ x: mx, y: P.y, s: P.s, c: MARIA, t, bob: Math.sin(t * 1.6) * 2, ...MAOS_M, tilt: 4, hx: 5, face: { look: lk(mx), blink: piscar(t, 1.2), brow: BROW_M, curve: -0.3, mw: 22 } }).tudo;
    dois += fig({ x: jx, y: P.y + 3, s: P.s, c: JOAO, t, bob: Math.sin(t * 1.5 + 1) * 2, face: { look: lk(jx), blink: piscar(t, 2.6), brow: BROW_J, curve: -0.2, mw: 22 },
      armL: { to: [(mx + 62 * P.s - jx) / P.s, -302], hand: 'mitt', front: true } }).tudo;
    const s = PL_DEFS + g.ceu + g.chao + g.cruzes + perfilJ(t, oj, d) + escurece(dois, 0.5 * d);
    const z = lerp(1.1, 1.95, sobe) + 0.12 * prog(t, T_CHEGA, K1);
    return out(olhar(s, lerp(870, 950, sobe), lerp(740, 320, sobe), z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: at(74), f: scMulheres, ref: 'John 19:25', cut: true },
    { a: at(74), b: at(75), f: scMaria, ref: 'John 19:25' },
    { a: at(75), b: at(76), f: scJoao, ref: 'John 19:26' },
    { a: at(76), b: at(77), f: scCartao, ref: null, cut: true },
    { a: at(77), b: T_FILHO, f: scOlha, ref: 'John 19:26', cut: true },
    { a: T_FILHO, b: at(78), f: scMariaOuve, ref: 'John 19:26', cut: true },
    { a: at(78), b: T_MAE, f: scVira, ref: 'John 19:27', cut: true },
    { a: T_MAE, b: at(79), f: scJoaoOuve, ref: 'John 19:27', cut: true },
    { a: at(79), b: T_CASA, f: scJuntos, ref: 'John 19:27', cut: true },
    { a: T_CASA, b: at(80), f: scCasa, ref: 'John 19:27', cut: true },
    { a: at(80), b: K1, f: scDeBaixo, ref: 'John 19:27', cut: true },
  ];
  const som = [
    [K0, 'brisa', 0.22, at(76) - K0],
    [at(76) + 0.3, 'tambor', 0.45],
    [at(77), 'brisa', 0.18, T_CASA - at(77)],
    [T_PASSO + 0.1, 'passos_terra', 0.25], [T_MAO + 0.65, 'pano', 0.3],
    [T_CASA, 'projetor', 0.25], [T_CASA + 0.1, 'passos_terra', 0.25],
    [at(80), 'brisa', 0.2, K1 - at(80)], [T_SOBE, 'whoosh2', 0.15],
  ];
  return { cenas, som };
})();
