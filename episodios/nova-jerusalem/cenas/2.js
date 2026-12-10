// Bloco 2: quem viu (parte 2 do roteiro, frases 11 a 16), de LIMITES[1] a LIMITES[2].
// João velho na praia de Patmos ao entardecer; a câmera afasta e mostra a ilha sozinha no mar; o anjo aparece na luz e
// diz "Venha" (João protege os olhos e depois olha); a cruz em silhueta no monte ao amanhecer ("o Cordeiro é Jesus"); o
// anjo levanta o braço para o céu; João, pequeno no alto de um monte, vê a cidade descer (Ap 21:10).
const BLOCO_2 = (() => {
  const T = {
    joao: pw(11, 'joão'),
    ilha: pw(12, 'ilha'), patmos: pw(12, 'patmos'), jesus12: pw(12, 'jesus'),
    anjo: pw(13, 'anjo'), venha: pw(13, 'venha'), noiva: pw(13, 'noiva'), cordeiro13: pw(13, 'cordeiro'),
    cordeiro14: pw(14, 'cordeiro'), jesus14: pw(14, 'jesus'),
    prometeu: pw(15, 'prometeu'), mostrar: pw(15, 'mostrar'), noiva15: pw(15, 'noiva'),
    mostrou: pw(16, 'mostrou'), cidade: pw(16, 'cidade'),
  };
  const C = [LIMITES[1], at(12), at(13), at(14), at(15), at(16), LIMITES[2]];

  // ---------------------------------------------------------------- 11. João na praia de Patmos
  // "Quem viu essa cidade foi um homem chamado João." João velho, de pé na praia, o vento no manto, olhando o mar; a
  // câmera empurra devagar até ele; em "João" ele vira o rosto para a câmera.
  function scPraia(t) {
    const t0 = C[0], vira = E.inOut(prog(t, T.joao - 0.35, T.joao + 0.2));
    let s = patmos(t, { solX: 1560, solY: 500 });
    s += tinta('#3A3060', 0.12);
    const J = fig({ x: 820, y: 800, s: 0.92, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.45 + 0.15 * Math.sin(t * 1.3), lean: -2,
      face: { look: [lerp(0.85, 0.1, vira), lerp(-0.1, 0.2, vira)], blink: piscar(t, 4), lid: 0.2, curve: 0 },
      armL: { to: [-104, -130] }, armR: { to: [100, -132] } });
    s += J.tudo;
    s += vento(t, { n: 6, op: 0.22, y0: 200, y1: 700, ang: -4, sp: 900, cor: '#FFF2DC', seed: 17 });
    const z = lerp(1.0, 1.16, E.inOut(prog(t, t0, C[1]))), cx = lerp(960, 880, E.inOut(prog(t, t0, C[1])));
    return NJ(olhar(s, cx, lerp(560, 500, prog(t, t0, C[1])), z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 12. a ilha sozinha no mar
  // "Ele estava numa ilha chamada Patmos, por causa do testemunho de Jesus." A câmera sai do João e afasta rápido: a
  // ilha de pedra, pequena, sozinha no mar ao entardecer, e o João minúsculo no alto dela.
  function ilha(t) {
    let g = `<path d="M 620 620 C 680 560 760 520 840 500 C 900 470 960 460 1010 480 C 1080 500 1150 540 1220 580 C 1270 600 1310 615 1340 630 Z" fill="#8A7058" ${stk(6)}/>`;
    g += `<path d="M 840 500 C 900 470 960 460 1010 480 C 980 520 930 560 880 600 L 760 620 C 790 570 810 530 840 500 Z" fill="#9C8268"/>`;
    g += `<path d="M 700 600 q 30 -30 60 -40 M 1100 560 q 40 10 70 40 M 930 500 q 10 40 -10 80" fill="none" stroke="#5A4634" stroke-width="5" stroke-linecap="round"/>`;
    g += `<path d="M 600 628 Q 980 650 1360 632" fill="none" stroke="#FFF2DC" stroke-width="6" opacity="${r3(0.5 + 0.3 * Math.sin(t * 2))}" stroke-linecap="round"/>`;
    // João minúsculo no alto da ilha
    g += fig({ x: 960, y: 474, s: 0.075, c: JOAO_V, t, cloakWind: 0.5, noShadow: true }).tudo;
    return g;
  }
  function scIlha(t) {
    const t0 = C[1], k = E.out(prog(t, t0, t0 + 0.9));
    let s = ceu('tarde', t, { solX: 1500, solY: 380 });
    s += marGal(t, { hora: 'tarde', y: 470, bravo: 0.2, reflexo: 1500 });
    s += ilha(t);
    s += passaros(t, 4, 200, 3, '#3A2F3A');
    const z = lerp(5.2, 1.0, k) - 0.04 * prog(t, t0 + 0.9, C[2]), cy = lerp(440, 520, k);
    return NJ(olhar(s, 960, cy, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 13. o anjo: "Venha, eu lhe mostrarei a noiva"
  // O anjo aparece num clarão na frente do João; João protege os olhos com a mão e depois baixa a mão e olha. O anjo
  // fala (a boca no ritmo da voz, só na fala dele) e chama com o braço em "Venha".
  function scAnjo(t) {
    const t0 = C[2], ap = E.out(prog(t, T.anjo - 0.25, T.anjo + 0.35)), baixa = E.inOut(prog(t, T.venha - 0.1, T.venha + 0.45));
    const fala = t >= T.venha - 0.05 ? 1 : 0;
    let s = patmos(t, { solX: 1600, solY: 520 }) + tinta('#2A2450', 0.55);
    s += `<circle cx="1300" cy="560" r="${f1(560 * ap)}" fill="url(#jzGlow)" opacity="${r3(0.55 * ap)}"/>`;
    s += raiosLuz(t, 1280, 420, 0.5 * ap, 6.2, 12, 900);
    // João à esquerda, virado para o anjo; a mão na testa, depois desce
    const mao = kf2(t, [[t0, [96, -132]], [T.anjo + 0.1, [70, -440], EZ.snap], [T.venha - 0.1, [70, -440]], [T.venha + 0.45, [104, -140]]]);
    const J = fig({ x: 600, y: 820, s: 0.86, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.25, lean: lerp(0, -5, ap) * (1 - baixa) + 3 * baixa,
      face: { look: [0.85, -0.05], blink: piscar(t, 4), lid: lerp(0.6, 0, baixa) * ap, brow: [[-0.3 * (1 - baixa), 0.2 + 0.3 * baixa], [-0.3 * (1 - baixa), 0.2 + 0.3 * baixa]], wide: 0.35 * baixa, curve: 0 },
      armR: { to: mao, hand: 'mitt', front: true }, armL: { to: [-104, -130] } });
    s += J.tudo;
    // o anjo, de pé na luz, um pouco acima do chão; o braço esquerdo chama em "Venha"
    if (ap > 0.01) {
      const ch = Math.sin(PI * prog(t, T.venha - 0.1, T.venha + 0.9)), acena = Math.sin(t * 9) * 16 * ch;
      const A = fig({ x: 1300, y: 800 - 16 + Math.sin(t * 1.5) * 8, s: 0.92, c: ANJO, t, bob: resp(t, 1) * 2,
        face: { look: [-0.8, 0.05], blink: piscar(t, 7), curve: 0.25, open: 0.32 * bocaDe(t, 13) * fala },
        armL: { to: [lerp(-100, -210, ch) + acena * 0.4, lerp(-130, -300, ch) + acena], hand: 'mitt' }, armR: { to: [104, -136] } });
      s += OP(ap, `<g style="mix-blend-mode:screen">${brilho(1300, 580, 300, 0.9, 'jzGlowW')}</g>` + A.tudo);
    }
    s += clarao(0.75 * Math.sin(PI * prog(t, T.anjo - 0.2, T.anjo + 0.4)), '#FFF8E8');
    const z = lerp(1.06, 1.14, E.inOut(prog(t, t0, C[3]))) + empurra(t, T.venha, 0.03);
    return NJ(olhar(s, 950, 520, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 14. o Cordeiro é Jesus: a cruz no monte
  // "O Cordeiro, no Apocalipse, é Jesus." A cruz em silhueta no alto do monte, ao amanhecer, com um brilho leve.
  function scCruz(t) {
    const t0 = C[3], br = E.inOut(prog(t, T.jesus14 - 0.4, T.jesus14 + 0.5));
    let s = ceu('aurora', t, { solX: 1060, solY: 470 });
    s += cruzMonte(960, 470, 0.78, { cor: '#2A2232', rim: 0.55, brilho: 0.3 + 0.7 * br, lado: 1 });
    s += ciscos(t, -100, 0, 2100, 900, 10, 21, '#FFE6C0');
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[4])));
    return NJ(olhar(s, 960, lerp(500, 420, prog(t, t0, C[4])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 15. o anjo prometeu mostrar a noiva
  // De volta ao anjo e ao João: o anjo levanta o braço para o céu; João olha para onde ele aponta, na expectativa.
  function scPromete(t) {
    const t0 = C[4], le = E.inOut(prog(t, T.prometeu - 0.2, T.mostrar + 0.2));
    let s = patmos(t, { solX: 1600, solY: 520 }) + tinta('#2A2450', 0.5);
    s += `<circle cx="1300" cy="560" r="560" fill="url(#jzGlow)" opacity="0.55"/>`;
    s += raiosLuz(t, 1700, -200, 0.4 * le, 2, 7, 1400);
    const J = fig({ x: 600, y: 820, s: 0.86, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.25,
      face: { look: [lerp(0.85, 0.55, le), lerp(-0.05, -0.85, le)], blink: piscar(t, 4), wide: 0.3, brow: [[-0.1, 0.45], [-0.1, 0.45]], curve: 0.1 },
      armR: { to: [104, -140] }, armL: { to: [-104, -130] } });
    // o braço do anjo sobe pelo lado, sem passar por cima do ombro
    const mao = kf2(t, [[t0, [104, -136]], [T.prometeu, [190, -230]], [T.mostrar + 0.2, [150, -450], EZ.snap]]);
    const A = fig({ x: 1300, y: 784 + Math.sin(t * 1.5) * 8, s: 0.92, c: ANJO, t, bob: resp(t, 1) * 2,
      face: { look: [lerp(-0.8, 0.4, le), lerp(0.05, -0.7, le)], blink: piscar(t, 7), curve: 0.3 },
      armR: { to: mao, hand: 'mitt' }, armL: { to: [-104, -132] } });
    s += J.tudo + `<g style="mix-blend-mode:screen">${brilho(1300, 580, 300, 0.9, 'jzGlowW')}</g>` + A.tudo;
    const z = lerp(1.1, 1.0, E.inOut(prog(t, t0, C[5]))), cy = lerp(540, 460, le);
    return NJ(olhar(s, 960, cy, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 16. E mostrou uma cidade
  // João pequeno, de costas, no alto de um monte grande e alto (Ap 21:10); na frente dele, a cidade enorme descendo do
  // céu. A câmera começa perto dele e afasta para revelar; em "cidade" a luz bate.
  function scCidade(t) {
    const t0 = C[5], k = E.out(prog(t, t0, T.cidade + 0.2)), bate = pulso(t, T.cidade, 0.7), desce = E.out(prog(t, t0 - 0.3, C[6] + 0.8));
    let s = ceuDia(t, { raios: 0.8, rx: 1250, ry: -500, nuvens: false });
    s += cloud(200 + t * 8, 640, 1.1, '#FFFFFF', '#E6EEF8') + cloud(1500 - t * 6, 700, 0.9, '#FFFFFF', '#E6EEF8');
    s += cidade(1250, lerp(560, 720, desce), 620, t, { brilho: 1 + 0.5 * bate, portas: 1, grade: 0.55 });
    // o monte alto, à esquerda, em primeiro plano
    s += `<path d="M -700 1500 L -700 900 C -400 860 -100 760 160 640 C 260 600 330 590 400 610 C 520 650 640 760 760 900 C 860 1000 980 1100 1100 1500 Z" fill="#5A5468" ${stk(7)}/>`;
    s += `<path d="M 160 640 C 260 600 330 590 400 610 C 360 680 300 760 220 840 L 80 900 C 110 800 130 720 160 640 Z" fill="#6E6880"/>`;
    const J = costas({ x: 330, y: 606, s: 0.26, c: JOAO_V, t, cloakWind: 0.4, noShadow: true, armR: { to: [96, -140] }, armL: { to: [-96, -140] } });
    s += J.tudo;
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen"><circle cx="1250" cy="380" r="${f1(500 + 300 * bate)}" fill="url(#njLuz)" opacity="${r3(0.6 * bate)}"/></g>`;
    const [cx, cy, z] = [lerp(330, 900, k), lerp(520, 470, k), lerp(2.6, 0.95, k) - 0.03 * prog(t, T.cidade, C[6])];
    const [sx, sy] = tremor(t, T.cidade, 6, 0.35);
    return NJ(olhar(s, cx, cy, z, sx, sy), { vig: 0.85 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scPraia, ref: null, cut: true },
    { a: C[1], b: C[2], f: scIlha, ref: [[seg(12), 'Apocalipse 1:9']], cut: true },
    { a: C[2], b: C[3], f: scAnjo, ref: [[seg(13), 'Apocalipse 21:9']], cut: true },
    { a: C[3], b: C[4], f: scCruz, ref: [[seg(14), 'Apocalipse 5:6']], cut: true },
    { a: C[4], b: C[5], f: scPromete, ref: [[seg(15), 'Apocalipse 21:9']], cut: true },
    { a: C[5], b: C[6], f: scCidade, ref: [[seg(16), 'Apocalipse 21:10']], cut: true },
  ];
  const som = [
    // 11. a praia: vento e o mar
    [C[0] - 0.1, 'whoosh2', 0.3], [C[0], 'vento_a', 0.3, C[2] - C[0]], [C[0], 'agua', 0.3, C[2] - C[0]],
    // 12. a ilha
    [C[1] - 0.1, 'whoosh2', 0.42], [C[1] + 0.3, 'passaros', 0.2],
    // 13. o anjo
    [T.anjo - 0.3, 'riser', 0.35], [T.anjo, 'ceu_abre', 0.45], [T.venha - 0.1, 'pano', 0.3],
    // 14. a cruz
    [C[3] - 0.1, 'whoosh2', 0.3], [T.jesus14, 'sino_grave', 0.4],
    // 15. o braço do anjo
    [C[4] - 0.1, 'whoosh2', 0.28], [T.prometeu, 'pano', 0.3], [T.mostrar, 'riser', 0.3],
    // 16. a cidade
    [C[5] - 0.12, 'whoosh2', 0.45], [T.cidade - 0.05, 'tambor', 0.5], [T.cidade, 'ceu_abre', 0.45],
  ];
  return { cenas, som };
})();
