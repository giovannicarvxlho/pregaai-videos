// Bloco 3: a primeira coisa, ela desce (parte 3 do roteiro, frases 17 a 22), de LIMITES[2] a LIMITES[3].
// O cartão 1; o mundo novo e claro (morros verdes, céu limpo, sem mar: Ap 21:1); a cidade descendo sobre a terra nova,
// com as pedras da muralha pegando a luz como enfeites de noiva; uma onda de luz passa pela terra seca e tudo fica novo;
// a luz do trono pulsando com a voz sobre gente de muitos povos; a memória do Éden (Adão e Eva escondidos atrás de um
// arbusto); de volta à cidade, as pessoas saem para a luz, sem se esconder.
const BLOCO_3 = (() => {
  const T = {
    ceu17: pw(17, 'céu'), terra17: pw(17, 'terra'),
    cidade18: pw(18, 'cidade'), descendo: pw(18, 'descendo'), preparada: pw(18, 'preparada'), noiva: pw(18, 'noiva'),
    fim19: pw(19, 'fim'), novas: pw(19, 'novas'), coisas: pw(19, 'coisas'),
    voz: pw(20, 'voz'), agora: pw(20, 'agora'), homens: pw(20, 'homens'),
    passos: pw(21, 'passos'), jardim: pw(21, 'jardim'), esconderam: pw(21, 'esconderam'),
    ninguem: pw(22, 'ninguém'), esconder: pw(22, 'esconder'), morar: pw(22, 'morar'), povo: pw(22, 'povo'),
  };
  const C = [LIMITES[2], T.ceu17 - 0.1, at(18), at(19), at(20), at(21), at(22), LIMITES[3]];

  // ---------------------------------------------------------------- peças do bloco
  // a terra nova: morros verdes em camadas, campo com capim e flores, céu limpo (sem mar). Chão a partir de y ~760.
  function terraNova(t, o = {}) {
    let s = ceuDia(t, { raios: o.raios ?? 0.6, rx: o.rx ?? 1300, ry: -500, nuvens: o.nuvens });
    s += `<path d="M -800 700 C -300 560 200 600 620 660 C 1000 710 1300 560 1700 590 C 2100 620 2400 660 2700 650 L 2700 1600 L -800 1600 Z" fill="#9CC48A" ${stk(5, '#6E9A60')}/>`;
    s += `<path d="M -800 800 C -200 720 400 760 900 790 C 1400 820 1900 740 2700 770 L 2700 1600 L -800 1600 Z" fill="#7FB25A" ${stk(6)}/>`;
    const r = rng(o.seed || 44);
    for (let i = 0; i < 40; i++) { const x = -600 + r() * 3100, y = 820 + r() * 600; s += `<path d="M ${f1(x)} ${f1(y)} q 3 -18 -2 -28 M ${f1(x + 8)} ${f1(y)} q 2 -20 8 -30" fill="none" stroke="#5E9244" stroke-width="4" stroke-linecap="round"/>`; }
    if (o.arvores) [[180, 760, 0.8, 1], [560, 700, 0.5, 2], [1500, 640, 0.45, 3], [1780, 770, 0.85, 4]].forEach(([x, y, k, sd]) => (s += arvoreRedonda(x, y, k, t, sd)));
    for (let i = 0; i < 26; i++) {
      const x = -600 + r() * 3100, y = 830 + r() * 560, rr = 10 + r() * 6, cor = ['#F6E27A', '#F4A6C0', '#FFFFFF', '#B9A6F2'][i % 4];
      s += `<g transform="translate(${f1(x)} ${f1(y)})">${[0, 1, 2, 3, 4].map((k) => `<circle cx="${f1(Math.cos(k * 1.257) * rr)}" cy="${f1(Math.sin(k * 1.257) * rr)}" r="${f1(rr * 0.62)}" fill="${cor}" ${stk(2.5)}/>`).join('')}<circle r="${f1(rr * 0.45)}" fill="#F2B23A" ${stk(2.5)}/></g>`;
    }
    return s;
  }
  // árvore comum de copa redonda (não é a árvore da vida), base em (x, y), s = 1: ~420 de altura
  function arvoreRedonda(x, y, s, t, seed = 1) {
    const bal = Math.sin(t * 1.1 + seed) * 3, copa = [[-80, -300, 100], [70, -310, 110], [0, -380, 120], [-20, -270, 90]];
    let g = `<path d="M -22 0 C -18 -90 -26 -170 -12 -240 L 14 -240 C 26 -170 18 -90 24 0 Z" fill="#8A5A36" ${stk(6)}/>`;
    copa.forEach(([cx, cy, r]) => (g += `<circle cx="${cx + bal}" cy="${cy}" r="${r + 7}" fill="${OL}"/>`));
    copa.forEach(([cx, cy, r], i) => (g += `<circle cx="${cx + bal}" cy="${cy}" r="${r}" fill="${i % 2 ? '#5FA048' : '#6DB052'}"/>`));
    g += `<circle cx="${-30 + bal}" cy="-400" r="46" fill="#9CD07A" opacity="0.7"/>`;
    return G(x, y, s, g);
  }
  // as pedras preciosas na muralha da cidade (Ap 21:18-20), brilhando como enfeites; mesmo (cx, base, L) da cidade()
  function joias(cx, base, L, t, op) {
    if (op <= 0.01) return '';
    const x0 = cx - L / 2, mh = L * 0.14, cores = ['#5AA0F0', '#4ABF7A', '#A06AE0', '#F2C24A', '#F07A8A', '#6AD0E0'];
    let g = '';
    for (let i = 0; i < 12; i++) {
      const x = x0 + (L * (i + 0.5)) / 12, y = base - mh * (0.3 + 0.4 * ((i * 7) % 3) / 2), k = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.9), r = L * 0.02;
      g += `<path d="M ${f1(x)} ${f1(y - r * 1.4)} L ${f1(x + r)} ${f1(y)} L ${f1(x)} ${f1(y + r * 1.4)} L ${f1(x - r)} ${f1(y)} Z" fill="${cores[i % 6]}" stroke="${OL}" stroke-width="${f1(Math.max(1.5, L * 0.003))}"/>`;
      g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 3.5)}" fill="url(#jzGlowW)" opacity="${r3(0.75 * k)}"/>`;
    }
    return OP(op, g);
  }
  // a terra seca e a árvore sem folhas (o mesmo lugar da terra nova, para a onda de luz trocar uma pela outra)
  function terraSeca(t) {
    const id = 'njSeca' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9AE9C"/><stop offset="1" stop-color="#E2D6C0"/></linearGradient><rect x="-800" y="-900" width="3520" height="2900" fill="url(#${id})"/>`;
    s += `<path d="M -800 700 C -300 560 200 600 620 660 C 1000 710 1300 560 1700 590 C 2100 620 2400 660 2700 650 L 2700 1600 L -800 1600 Z" fill="#B9A27E" ${stk(5, '#8E7A5A')}/>`;
    s += `<path d="M -800 800 C -200 720 400 760 900 790 C 1400 820 1900 740 2700 770 L 2700 1600 L -800 1600 Z" fill="#A8885E" ${stk(6)}/>`;
    const r = rng(52);
    for (let i = 0; i < 22; i++) { const x = -600 + r() * 3100, y = 830 + r() * 560; s += `<path d="M ${f1(x)} ${f1(y)} l ${f1(30 + r() * 30)} ${f1(8 + r() * 10)} l ${f1(20 + r() * 20)} ${f1(-14 + r() * 8)} l ${f1(30 + r() * 30)} ${f1(10)}" fill="none" stroke="#6E5438" stroke-width="4" stroke-linecap="round"/>`; }
    // a árvore seca
    s += G(1180, 800, 1, `<path d="M -26 0 C -22 -110 -36 -190 -14 -270 L 16 -270 C 34 -190 24 -110 30 0 Z" fill="#7A6450" ${stk(6)}/>` +
      `<path d="M -6 -250 C -50 -300 -110 -310 -150 -360 M 6 -260 C 50 -300 110 -320 150 -380 M -40 -300 C -60 -340 -50 -380 -70 -420 M 60 -310 C 70 -350 60 -390 90 -430" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="M -6 -250 C -50 -300 -110 -310 -150 -360 M 6 -260 C 50 -300 110 -320 150 -380 M -40 -300 C -60 -340 -50 -380 -70 -420 M 60 -310 C 70 -350 60 -390 90 -430" fill="none" stroke="#7A6450" stroke-width="12" stroke-linecap="round"/>`);
    return s;
  }

  // ---------------------------------------------------------------- 17. "A primeira: um novo céu e uma nova terra."
  const scCartao = (t) => coisa(t, C[0], 1, 'NOVO CÉU E NOVA TERRA');
  // a terra nova clara; a luz do dia se espalha (um clarão que abre) e a câmera afasta devagar
  function scNova(t) {
    const t0 = C[1], ab = E.out(prog(t, t0, T.terra17 + 0.4));
    let s = terraNova(t, { raios: 0.4 + 0.5 * ab, arvores: true });
    s += passaros(t, 5, 220, 7, '#3A3F4A');
    s += `<circle cx="1300" cy="-200" r="${f1(400 + 900 * ab)}" fill="url(#njLuz)" opacity="${r3(0.6 * ab)}"/>`;
    s += ciscos(t, -100, -100, 2100, 900, 10, 23, '#FFFFFF');
    s += clarao(0.7 * (1 - E.out(prog(t, t0, t0 + 0.45))));
    const z = lerp(1.14, 1.0, E.out(prog(t, t0, C[2])));
    return NJ(olhar(s, 960, lerp(560, 500, prog(t, t0, C[2])), z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 18. a cidade descendo, preparada como uma noiva
  function scDesce(t) {
    const t0 = C[2], k = E.inOut(prog(t, t0 - 0.2, C[3] + 0.4)), jo = E.out(prog(t, T.preparada - 0.2, T.noiva + 0.3));
    let s = terraNova(t, { raios: 0.9, rx: 960, nuvens: false });
    s += cloud(-100 + t * 9, 160, 1.0) + cloud(1700 - t * 7, 90, 0.8);
    const L = 520, base = lerp(260, 700, k);
    s += cidade(960, base, L, t, { brilho: 1, portas: 1, grade: 0.55 });
    s += joias(960, base, L, t, jo);
    s += `<rect x="-600" y="${f1(base - 30)}" width="3120" height="120" fill="#FFFFFF" opacity="0.22" filter="url(#njBlur)"/>`;
    s += OP(jo, ciscos(t, 960 - L * 0.7, base - L * 1.3, L * 1.4, L * 1.2, 14, 9, '#FFF2B0'));
    const z = lerp(1.0, 1.05, prog(t, t0, C[3])) + 0.05 * jo, cy = lerp(330, 470, k) + 20 * jo;
    return NJ(olhar(s, 960, cy, z), { vig: 0.75 });
  }

  // ---------------------------------------------------------------- 19. Deus faz novas todas as coisas
  // Uma onda de luz passa da esquerda para a direita pela terra seca: atrás dela, o chão fica verde, a árvore ganha
  // folhas e o céu fica claro.
  function scRenova(t) {
    const t0 = C[3], k = E.inOut(prog(t, T.fim19 - 0.1, T.coisas + 0.5)), wx = lerp(-700, 2700, k);
    const id = 'njOnda' + (UID++);
    let s = terraSeca(t);
    const nova = terraNova(t, { raios: 0.5, nuvens: false, seed: 44 }) + arvoreVida(1180, 800, 1, t, { seed: 3, frutos: 0 });
    s += `<clipPath id="${id}"><rect x="-900" y="-900" width="${f1(wx + 900)}" height="2900"/></clipPath><g clip-path="url(#${id})">${nova}</g>`;
    // a frente da onda: uma faixa de luz
    if (k > 0 && k < 1) s += `<g style="mix-blend-mode:screen"><ellipse cx="${f1(wx)}" cy="540" rx="160" ry="1100" fill="url(#njLuz)" opacity="0.9"/></g>`;
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[4]))), cx = lerp(820, 1120, E.inOut(prog(t, t0, C[4])));
    return NJ(olhar(s, cx, 520, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 20. a voz do trono
  // "E uma voz do trono disse: 'Agora o tabernáculo de Deus está com os homens.'" A luz do trono (sem figura), pulsando com
  // a voz, sobre gente de muitos povos, calma, olhando para ela.
  function scTrono(t) {
    const t0 = C[4], fala = t >= T.agora - 0.05 ? falar(t, seg(20), fim(20)) : 0;
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`;
    s += luzTrono(960, 200, 1.0, t, fala);
    s += `<path d="M -800 690 C 0 650 1900 650 2700 690 L 2700 1600 L -800 1600 Z" fill="#F3CF72" ${stk(6)}/>`;
    s += multidao(t, { x0: 200, x1: 1720, y0: 650, y1: 770, fileiras: 3, n: 9, s0: 0.5, s1: 0.78, c: (i) => POVO(i + 3), olhar: 0, seed: 31 });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 520, 900, 0.25 + 0.25 * fala, 'jzGlowW')}</g>`;
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[5]))), cy = lerp(540, 500, E.inOut(prog(t, t0, C[5])));
    return NJ(olhar(s, 960, cy, z), { vig: 0.75 });
  }

  // ---------------------------------------------------------------- 21. a memória do Éden
  // Película de memória (sépia): o jardim à tarde; Adão e Eva espiam assustados por cima de um arbusto; uma luz quente
  // passa por entre as árvores (os passos de Deus; nenhuma figura); em "esconderam" eles se abaixam.
  function eden(t) {
    const abaixa = E.inOut(prog(t, T.esconderam - 0.1, T.esconderam + 0.4)), lx = lerp(2000, 1350, E.inOut(prog(t, T.passos - 0.4, fim(21))));
    let s = jardim(t, { solX: 1700 });
    s += `<g style="mix-blend-mode:screen">${brilho(lx, 560, 380, 0.85, 'jzGlow')}</g>`;
    const tr = Math.sin(t * 22) * 2 * (1 - abaixa);
    const medo = (seed) => ({ look: [0.8, -0.1], wide: 0.6, brow: [[-0.45, 0.3], [-0.45, 0.3]], curve: -0.3, blink: piscar(t, seed) });
    s += fig({ x: 850 + tr, y: lerp(810, 900, abaixa), s: 0.72, c: ADAO, t, noShadow: true, face: medo(2), armL: { to: [-100, -150] }, armR: { to: [100, -150] } }).tudo;
    s += fig({ x: 1050 - tr, y: lerp(814, 904, abaixa), s: 0.68, c: EVA, t, noShadow: true, face: medo(5), armL: { to: [-100, -150] }, armR: { to: [100, -150] } }).tudo;
    s += arbusto(960, 900, 1.12, t, 6);
    const z = lerp(1.08, 1.18, prog(t, C[5], C[6]));
    return olhar(s, lerp(1000, 960, prog(t, C[5], C[6])), 600, z);
  }
  function scEden(t) {
    const M = memoria(eden(t), t, C[5]);
    return { svg: PN_DEFS + NJ_DEFS + M.svg, html: '' };
  }

  // ---------------------------------------------------------------- 22. ninguém precisa se esconder
  // De volta à cor, dentro da cidade: duas pessoas saem dos lados para o meio da rua, na luz, de rosto erguido e sorrindo;
  // em "povo" mais gente aparece ao fundo. A câmera afasta devagar.
  function scSaem(t) {
    const t0 = C[6], sai = E.inOut(prog(t, t0 + 0.1, T.esconder + 0.3)), mais = E.out(prog(t, T.morar - 0.2, T.povo + 0.4));
    let s = ruaOuro(t, { portas: true });
    s += OP(mais, multidao(t, { x0: 640, x1: 1280, y0: 600, y1: 660, fileiras: 2, n: 6, s0: 0.22, s1: 0.3, c: (i) => POVO(i + 11), olhar: 0, seed: 12 }));
    const rosto = (seed) => ({ look: [0, lerp(0.2, -0.55, sai)], blink: piscar(t, seed), curve: lerp(0, 0.45, sai) });
    const anda = (k) => (k < 0.97 ? t * 7 : null);
    s += fig({ x: lerp(-60, 640, sai), y: 820, s: 0.72, c: POVO(2), t, walk: anda(sai), face: rosto(3) }).tudo;
    s += fig({ x: lerp(1980, 1280, sai), y: 820, s: 0.7, c: POVO(7), t, walk: anda(sai), flip: true, face: rosto(6) }).tudo;
    s += clarao(0.6 * (1 - E.out(prog(t, t0, t0 + 0.35))), '#FFF4D8');
    const z = lerp(1.12, 1.0, E.out(prog(t, t0, C[7])));
    return NJ(olhar(s, 960, 520, z), { vig: 0.75 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scCartao, ref: null, cut: true },
    { a: C[1], b: C[2], f: scNova, ref: [[seg(17), 'Apocalipse 21:1']], cut: true },
    { a: C[2], b: C[3], f: scDesce, ref: [[seg(18), 'Apocalipse 21:2']], cut: true },
    { a: C[3], b: C[4], f: scRenova, ref: [[seg(19), 'Apocalipse 21:5']], cut: true },
    { a: C[4], b: C[5], f: scTrono, ref: [[seg(20), 'Apocalipse 21:3']], cut: true },
    { a: C[5], b: C[6], f: scEden, ref: [[seg(21), 'Gênesis 3:8']], cut: true },
    { a: C[6], b: C[7], f: scSaem, ref: [[seg(22), 'Apocalipse 21:3']], cut: true },
  ];
  const som = [
    // 17. o cartão e a terra nova
    [C[0] - 0.1, 'whoosh2', 0.35], [C[0] + 0.3, 'marca', 0.55], [C[0] + 0.3, 'tambor', 0.45],
    [C[1] - 0.05, 'ceu_abre', 0.45], [C[1], 'passaros', 0.22, C[2] - C[1]], [C[1], 'brisa', 0.3, C[2] - C[1]],
    // 18. a cidade descendo, as joias
    [C[2] - 0.1, 'whoosh2', 0.3], [C[2] + 0.1, 'riser', 0.3], [T.preparada, 'tinido_a', 0.35],
    // 19. a onda de luz
    [C[3] - 0.1, 'whoosh2', 0.3], [T.fim19 - 0.1, 'riser', 0.3], [T.novas, 'folhas', 0.4], [T.coisas, 'brisa', 0.35, 1.6],
    // 20. a voz do trono
    [C[4] - 0.1, 'ceu_abre', 0.4], [T.agora - 0.1, 'sino_grave', 0.35],
    // 21. o Éden: os passos e as folhas
    [C[5] - 0.05, 'projetor', 0.3, C[6] - C[5]], [T.passos - 0.2, 'passos_terra', 0.35], [T.passos + 0.35, 'passos_terra', 0.32], [T.jardim + 0.1, 'passos_terra', 0.3], [T.esconderam - 0.05, 'folhas', 0.45],
    // 22. as pessoas saem para a luz
    [C[6] - 0.1, 'whoosh2', 0.35], [C[6], 'ceu_abre', 0.3], ...[0, 1, 2, 3].map((i) => [C[6] + 0.3 + i * 0.4, 'passos_b', 0.25]),
  ];
  return { cenas, som };
})();
