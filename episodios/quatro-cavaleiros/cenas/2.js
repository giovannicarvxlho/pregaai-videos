// Bloco 2: o livro e o Cordeiro (parte 2 do roteiro), de LIMITES[1] a LIMITES[2]. Base: Ap 1:9; 4:2; 5:1-10.
// João velho na praia de Patmos; a ilha pequena no mar; o céu se abre e o trono é só luz; o livro na mão direita, os
// sete selos de cera; o anjo poderoso grita; céu, terra e debaixo da terra vazios; o livro sozinho; João chora; o
// ancião: "Não chore!"; anunciam um leão (só a luz e o som, sem leão); João olha e vê o Cordeiro de pé, com a marca; o
// livro desce até ele; os anciãos se prostram com harpas e taças de incenso (as orações); a taça em close (laço com o
// último selo); o cântico e as nações; "é digno porque foi morto". Os seres viventes não são desenhados (luz e trovão).
const BLOCO_2 = (() => {
  const L = (j) => PARTS[1] + j;          // frase j desta parte (0 = 1ª frase da parte 2)
  const T = {
    joao: pw(L(0), 'joão'),
    ilha: pw(L(1), 'ilha'), patmos: pw(L(1), 'patmos'), palavra: pw(L(1), 'palavra'),
    trono: pw(L(2), 'trono'),
    direita: pw(L(3), 'direita'), nele: pw(L(3), 'nele'), livro3: pw(L(3), 'livro'), escrito: pw(L(3), 'escrito'), lados: pw(L(3), 'lados'),
    fechado: pw(L(3), 'fechado'), sete: pw(L(3), 'sete'), selos3: pw(L(3), 'selos'),
    anjo: pw(L(4), 'anjo'), pergunta: pw(L(4), 'pergunta'), alta: pw(L(4), 'alta'), quem: pw(L(4), 'quem'), digno4: pw(L(4), 'digno'), abrir4: pw(L(4), 'abrir'),
    nem1: pw(L(5), 'nem'), nem2: pwn(L(5), 'nem', 2), nem3: pwn(L(5), 'nem', 3),
    olhar6: pw(L(6), 'olhar'),
    chorava: pw(L(7), 'chorava'),
    anciaos: pw(L(8), 'anciãos'), diz: pw(L(8), 'diz'), nao: pw(L(8), 'não'), eis: pw(L(8), 'eis'), leao8: pw(L(8), 'leão'), venceu: pw(L(8), 'venceu'),
    leao9: pw(L(9), 'leão'),
    olha: pw(L(10), 'olha'), cordeiro10: pw(L(10), 'cordeiro'), morto10: pw(L(10), 'morto'), pe: pw(L(10), 'pé'),
    pega: pw(L(11), 'pega'), seres: pw(L(11), 'seres'), prostram: pw(L(11), 'prostram'),
    harpas: pw(L(12), 'harpas'), tacas: pw(L(12), 'taças'), joao12: pw(L(12), 'joão'), incenso12: pwn(L(12), 'incenso', 2), oracoes: pw(L(12), 'orações'),
    voltar: pw(L(13), 'voltar'), ultimo: pw(L(13), 'último'),
    tu: pw(L(14), 'tu'), livro14: pw(L(14), 'livro'), abrir14: pw(L(14), 'abrir'), selos14: pw(L(14), 'selos'), pois: pw(L(14), 'pois'),
    morto14: pw(L(14), 'morto'), deus: pw(L(14), 'deus'), homens: pw(L(14), 'homens'), toda: pw(L(14), 'toda'), nacao: pw(L(14), 'nação'),
    forte: pw(L(15), 'forte'), e2: pwn(L(15), 'é', 2), morto15: pw(L(15), 'morto'),
  };
  const C = [LIMITES[1], at(L(1)), at(L(2)), at(L(3)), T.livro3, T.fechado, at(L(4)), T.quem, at(L(5)), T.nem1, T.nem2, T.nem3,
    at(L(6)), at(L(7)), at(L(8)), T.nao, at(L(9)), at(L(10)), T.cordeiro10, at(L(11)), T.seres, at(L(12)), T.joao12, at(L(13)),
    at(L(14)), T.tu, T.pois, T.homens, at(L(15)), T.e2, LIMITES[2]];

  // ---------------------------------------------------------------- peças locais
  // luz do trono (círculo dourado em modo tela)
  const luzT = (x, y, r, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#qcTrono)" opacity="${r3(Math.min(1, op))}"/></g>` : '');
  // céu do trono: o escuro do Apocalipse com névoa quente
  const ceuT = (t, o = {}) => `<rect x="-2000" y="-2400" width="6000" height="6000" fill="#07060F"/>` + ceuApoc(t, { cor: '#6A4A3A', nevoa: 0.45, estrelas: 0.7, ...o });
  // chão do mar de vidro (Ap 4:6) bem largo, vazio
  const marVidro = (y, op = 1) => OP(op, `<ellipse cx="960" cy="${y}" rx="1700" ry="250" fill="#BFE6F6" opacity="0.1"/><ellipse cx="960" cy="${y}" rx="1300" ry="170" fill="none" stroke="#E8F8FF" stroke-width="4" opacity="0.25"/><ellipse cx="960" cy="${y}" rx="800" ry="100" fill="none" stroke="#E8F8FF" stroke-width="3" opacity="0.2"/>`);
  // ancião figurante (Ap 4:4; 5:8): veste branca, coroa de ouro; pés em (x, y). o.bow (0 a 1): prostra-se para o lado
  // dir (1 = para a direita); o.harpa, o.taca (com o.fumo); o.bracos; o.boca (0 a 1, cantando); o.olhar
  function anciaoP(x, y, s, i, t, o = {}) {
    const c = ANCIAO(i), bw = E.inOut(clamp(o.bow || 0)), dir = o.dir || 1, b = o.bracos ?? 0.25;
    let g = figP(0, 0, 1, c, t, { bracos: b, olhar: o.olhar ?? dir * 0.7, boca: o.boca || 0 });
    g += coroinha(0, -272, 1.15);
    const a = ((20 + b * 140) * PI) / 180, hx = 46 + Math.sin(a) * 60, hy = -172 + Math.cos(a) * 74;
    if (o.harpa) g += harpa(hx + 24, hy + 44, 0.48, 8);
    if (o.taca) g += tacaOuro(-hx, hy - 4, 0.62, t, o.fumo || 0);
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)}) rotate(${f1(dir * 38 * bw)}) scale(${r3(1 + 0.08 * bw)} ${r3(1 - 0.46 * bw)})">${g}</g>`;
  }
  // a roda de anciãos em volta do Cordeiro (vista larga): bow(i) 0 a 1, o: harpa, boca(i)
  const LUG = [[150, 830, 0.78], [330, 830, 0.78], [510, 830, 0.78], [250, 720, 0.6], [410, 720, 0.6], [560, 720, 0.6]];
  function roda(t, bow, o = {}) {
    let fundo = '', frente = '';
    [1, -1].forEach((sd) => LUG.forEach(([x, y, sc], k) => {
      const i = k + (sd < 0 ? 6 : 0), X = sd > 0 ? x : 1920 - x;
      const g = anciaoP(X, y, sc, i, t, { dir: sd, bow: bow(i), harpa: o.harpa, taca: o.taca, fumo: o.fumo, bracos: o.harpa ? 0.3 : 0.15, boca: o.boca ? o.boca(i) : 0 });
      if (k >= 3) fundo += g; else frente += g;
    }));
    return { fundo, frente };
  }
  // onda de voz em luz (o grito do anjo), do centro (x, y), começando em t0
  const onda = (x, y, t, t0) => { const p = prog(t, t0, t0 + 1.3); if (t < t0 || p >= 1) return ''; return `<circle cx="${x}" cy="${y}" r="${f1(90 + 1100 * E.out(p))}" fill="none" stroke="#FFE6A8" stroke-width="${f1(14 * (1 - p) + 2)}" opacity="${r3(0.55 * (1 - p))}"/>`; };
  // João de frente em close (choro e olhar)
  const joaoClose = (t, x, y, s, face, o = {}) => ({ x, y, s, c: JOAO_V, t, bob: o.bob || 0, cloakWind: 0.12, face, armL: { to: [-104, -128] }, armR: { to: [104, -128] } });

  // ---------------------------------------------------------------- 0. João na praia de Patmos
  // "Quem conta tudo isso é João." João velho na praia ao entardecer, o vento no manto; a câmera empurra até ele; em
  // "João" ele vira o rosto para a câmera.
  function scPraia(t) {
    const t0 = C[0], vira = E.inOut(prog(t, T.joao - 0.35, T.joao + 0.2));
    let s = patmos(t, { solX: 1560, solY: 500 }) + tinta('#3A3060', 0.14);
    const J = fig({ x: 820, y: 800, s: 0.92, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.45 + 0.15 * Math.sin(t * 1.3), lean: -2,
      face: { look: [lerp(0.85, 0.1, vira), lerp(-0.1, 0.2, vira)], blink: piscar(t, 4), lid: 0.2, curve: 0 },
      armL: { to: [-104, -130] }, armR: { to: [100, -132] } });
    s += J.tudo + vento(t, { n: 6, op: 0.22, y0: 200, y1: 700, ang: -4, sp: 900, cor: '#FFF2DC', seed: 17 });
    const [cx, cy, z] = cmv(t, t0, C[1], [960, 560, 1.0], [860, 480, 1.22]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 1. a ilha pequena no mar
  // "Ele estava numa ilha chamada Patmos, por causa da palavra de Deus." A câmera sai de perto do João e afasta: a ilha
  // de pedra, pequena, sozinha no mar, e o João minúsculo no alto dela.
  function ilha(t) {
    let g = `<path d="M 620 620 C 680 560 760 520 840 500 C 900 470 960 460 1010 480 C 1080 500 1150 540 1220 580 C 1270 600 1310 615 1340 630 Z" fill="#8A7058" ${stk(6)}/>`;
    g += `<path d="M 840 500 C 900 470 960 460 1010 480 C 980 520 930 560 880 600 L 760 620 C 790 570 810 530 840 500 Z" fill="#9C8268"/>`;
    g += `<path d="M 700 600 q 30 -30 60 -40 M 1100 560 q 40 10 70 40 M 930 500 q 10 40 -10 80" fill="none" stroke="#5A4634" stroke-width="5" stroke-linecap="round"/>`;
    g += `<path d="M 600 628 Q 980 650 1360 632" fill="none" stroke="#FFF2DC" stroke-width="6" opacity="${r3(0.5 + 0.3 * Math.sin(t * 2))}" stroke-linecap="round"/>`;
    g += fig({ x: 960, y: 474, s: 0.075, c: JOAO_V, t, cloakWind: 0.5, noShadow: true }).tudo;
    return g;
  }
  function scIlha(t) {
    const t0 = C[1], k = E.inOut(prog(t, t0, T.patmos));
    let s = ceu('tarde', t, { solX: 1500, solY: 380 });
    s += marGal(t, { hora: 'tarde', y: 470, bravo: 0.2, reflexo: 1500 });
    s += ilha(t) + passaros(t, 4, 200, 3, '#3A2F3A');
    const z = lerp(5.2, 1.0, k) + 0.06 * E.inOut(prog(t, T.palavra - 0.3, C[2])), cy = lerp(440, 520, k);
    return QC(olhar(s, 960, cy, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 2. um trono no céu
  // "Ali ele vê um trono no céu." João de costas no alto da rocha, de noite; a câmera sobe com o olhar dele e em
  // "trono" o céu se abre em luz: o trono é só luz (Deus não aparece como figura).
  function scTrono(t) {
    const t0 = C[2], ab = E.out(prog(t, T.trono - 0.45, T.trono + 0.6));
    let s = ceuT(t, { cor: '#3A3A7A', nevoa: 0.4, estrelas: 1 });
    s += OP(ab, raiosLuz(t, 1080, 260, 0.9, 1.3, 11, 1500));
    s += OP(0.12 + 0.88 * ab, tronoLuz(1080, 270, 0.5, t, { mar: 0, luz: 0.2 + 0.8 * ab }));
    s += `<path d="M -800 1600 L -800 900 C -300 860 200 840 560 860 C 800 875 1000 900 1300 960 C 1700 1040 2200 1060 2700 1050 L 2700 1600 Z" fill="#2A2436" ${stk(6)}/>`;
    s += costas({ x: 600, y: 872, s: 0.62, c: JOAO_V, t, cloakWind: 0.3, noShadow: true, luz: [0.6, 0.8 * ab], armR: { to: [100, -140] }, armL: { to: [-100, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, T.trono + 0.4, [700, 640, 1.35], [930, 470, 1.0]);
    const [sx, sy] = tremor(t, T.trono, 6, 0.4);
    return QC(olhar(s, cx, cy, z - 0.03 * prog(t, T.trono + 0.4, C[3]), sx, sy) + clarao(0.45 * pulso(t, T.trono - 0.1, 0.6), '#FFF6D8'), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 3a. o livro na mão direita de quem está no trono
  // Perto da luz do trono; em "direita" o livro aparece na luz, do lado direito de quem está sentado (à esquerda de quem
  // olha); a câmera vai até ele. Sem mão desenhada: o livro repousa na luz.
  function scTronoLivro(t) {
    const t0 = C[3], ap = E.out(prog(t, T.direita - 0.1, T.nele + 0.2));
    let s = ceuT(t) + tronoLuz(980, 470, 1.0, t, { mar: 0.7 });
    s += OP(ap, luzT(660, 560, 300, 0.9) + livroSelado(660, 560 + 24 * (1 - ap), 0.42, t, { brilho: 0.6 }));
    const cx = kf(t, [[t0, 980], [T.direita, 950], [C[4], 700]]), cy = kf(t, [[t0, 470], [T.direita, 480], [C[4], 550]]), z = kf(t, [[t0, 1.0], [T.direita, 1.06], [C[4], 1.6]]);
    return QC(olhar(s, cx, cy, z + empurra(t, t0, 0.04)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 3b. o rolo escrito dos dois lados
  // Close no livro em forma de rolo, na luz; em "escrito dos dois lados" o rolo gira e mostra o outro lado.
  function scLivro(t) {
    const t0 = C[4], vira = E.inOut(prog(t, T.escrito - 0.05, T.lados + 0.3)), sy0 = Math.cos(2 * PI * vira), sy = Math.abs(sy0) < 0.05 ? 0.05 : sy0;
    let s = ceuT(t, { estrelas: 0.5 }) + luzT(960, 470, 950, 0.75) + ciscos(t, 100, 100, 1720, 800, 14, 31, '#FFE6B0');
    s += `<g transform="translate(960 470) scale(1 ${r3(sy)})">${livroSelado(0, 0, 1.45, t, { brilho: 0.5 })}</g>`;
    const z = lerp(1.28, 1.06, E.inOut(prog(t, t0, C[5]))) + empurra(t, t0, 0.05);
    return QC(olhar(s, 960, 480, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3c. fechado com sete selos
  // A câmera corre pelos sete selos de cera, um a um, cada um acendendo quando ela passa.
  function scSelos(t) {
    const t0 = C[5], p = E.inOut(prog(t, t0 + 0.05, C[6] - 0.1)), sx = (i) => 960 + (-270 + 90 * i) * 1.6;
    const cx = lerp(sx(0), sx(6), p), ac = Math.round(p * 6);
    let s = ceuT(t, { estrelas: 0.4 }) + luzT(960, 500, 1100, 0.6);
    s += livroSelado(960, 500, 1.6, t, { brilho: 0.35, aceso: ac });
    return QC(olhar(s, cx, 500, 2.2 + 0.08 * p + empurra(t, t0, 0.06)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 4a. o anjo poderoso
  // O anjo aparece num clarão, grande, de pé na luz; em "pergunta" o braço sobe pelo lado até o alto, e em "alta voz" a
  // luz treme (trompa).
  function scAnjo(t) {
    const t0 = C[6], ap = E.out(prog(t, t0 - 0.05, T.anjo + 0.35)), sobe = E.inOut(prog(t, T.pergunta, T.alta + 0.1));
    const mao = kf2(t, [[t0, [104, -136]], [T.pergunta, [110, -150]], [T.pergunta + 0.35, [205, -255]], [T.alta + 0.1, [140, -455], EZ.snap]]);
    let s = ceuT(t, { cor: '#3A4A8A', nevoa: 0.5, luz: [1500, 120, 700, 0.45] });
    const A = fig({ x: 980, y: 930 + Math.sin(t * 1.5) * 8, s: 1.1, c: ANJO, t, bob: resp(t, 1) * 2,
      face: { look: [-0.1, -0.1 - 0.4 * sobe], blink: piscar(t, 7), brow: [[0.25, 0.3], [0.25, 0.3]], curve: 0 },
      armR: { to: mao, hand: 'mitt' }, armL: { to: [-110, -130] } });
    s += OP(ap, `<g style="mix-blend-mode:screen">${brilho(980, 560, 480, 0.85, 'jzGlowW')}</g>` + A.tudo);
    const [cx, cy, z] = cmv(t, t0, C[7], [980, 580, 0.95], [1000, 480, 1.15]);
    const [sx, sy] = tremor(t, T.alta, 10, 0.5);
    return QC(olhar(s, cx, cy, z, sx, sy) + clarao(0.7 * (1 - prog(t, t0, t0 + 0.5)), '#FFF8E8'), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 4b. "Quem é digno de romper os selos?"
  // Close no anjo gritando (a boca no ritmo da voz), o braço ainda erguido; a voz sai em ondas de luz.
  function scGrito(t) {
    const t0 = C[7], fala = t >= T.quem - 0.05 ? 1 : 0;
    let s = ceuT(t, { cor: '#3A4A8A', nevoa: 0.5, luz: [1500, 120, 700, 0.45] });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 520, 640, 0.8, 'jzGlowW')}</g>`;
    s += onda(960, 500, t, T.quem) + onda(960, 500, t, T.digno4) + onda(960, 500, t, T.abrir4);
    s += fig({ x: 960, y: 1040, s: 1.6, c: ANJO, t, bob: resp(t, 1) * 2,
      face: { look: [0, -0.05], blink: piscar(t, 7), brow: [[0.35, 0.4], [0.35, 0.4]], curve: 0, open: 0.75 * bocaDe(t, L(4)) * fala },
      armR: { to: [140, -455], hand: 'mitt' }, armL: { to: [-110, -130] } }).tudo;
    const [sx, sy] = tremor(t, T.quem, 12, 0.5);
    return QC(olhar(s, 960, 520, lerp(1.0, 1.12, E.inOut(prog(t, t0, C[8]))), sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 5a. e não aparece ninguém
  // A luz do trono longe, o livro nela, e o mar de vidro enorme e vazio na frente: ninguém. A câmera afasta devagar.
  function scNinguem(t) {
    const t0 = C[8];
    let s = ceuT(t, { cor: '#4A3A6A', nevoa: 0.35 }) + marVidro(760) + tronoLuz(960, 330, 0.5, t, { mar: 1 });
    s += luzT(810, 380, 110, 0.8) + livroSelado(810, 380, 0.2, t, { brilho: 0.4 });
    const [cx, cy, z] = cmv(t, t0, C[9], [880, 420, 1.45], [960, 520, 1.0]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // 5b. nem no céu: o céu escuro, vazio; a câmera desce
  function scCeuVazio(t) {
    const t0 = C[9];
    let s = ceuT(t, { cor: '#3A3A6A', nevoa: 0.6, estrelas: 1, seed: 33 });
    s += cloud(300 + t * 6, 520, 1.3, '#2E2A48', '#24203A') + cloud(1400 - t * 5, 660, 1.0, '#2E2A48', '#24203A');
    return QC(olhar(s, 960, lerp(300, 560, E.inOut(prog(t, t0, C[10]))), 1.05), { vig: 1.2 });
  }
  // 5c. nem na terra: a planície ao fim da tarde, sem ninguém; o vento; a câmera desce
  function scTerraVazia(t) {
    const t0 = C[10];
    let s = ceu('tarde', t, { solX: 1480, solY: 560 });
    s += `<path d="M -800 640 C -200 600 500 620 1000 600 C 1500 585 2100 620 2700 610 L 2700 1600 L -800 1600 Z" fill="#7A6450" ${stk(6)}/>`;
    s += `<path d="M -800 760 C 0 720 800 760 1400 730 C 1900 710 2300 740 2700 730 L 2700 1600 L -800 1600 Z" fill="#8A7058" ${stk(6)}/>`;
    s += pedra(1500, 760, 260, 110, '#6E5A48', 4) + vento(t, { n: 5, op: 0.2, y0: 300, y1: 800, ang: -3, sp: 900, cor: '#FFF2DC', seed: 9 });
    return QC(olhar(s, 960, lerp(420, 620, E.inOut(prog(t, t0, C[11]))), 1.05) + tinta('#2A2440', 0.12), { vig: 1.2 });
  }
  // 5d. nem debaixo da terra: o corte do chão, camadas de terra e pedra, cada vez mais escuro; a câmera desce
  function scDebaixo(t) {
    const t0 = C[11], k = E.inOut(prog(t, t0, C[12]));
    let s = ceu('tarde', t, { solX: 1480, solY: 300 });
    s += `<rect x="-800" y="0" width="3600" height="2400" fill="#4A3A2C"/><path d="M -800 0 L 2700 0" ${stk(8)}/>`;
    s += `<path d="M -800 -6 L 2700 -6" stroke="#6E8A4A" stroke-width="16"/>`;
    s += `<path d="M -800 300 C 0 280 900 330 1800 290 C 2200 280 2500 300 2700 296 L 2700 2400 L -800 2400 Z" fill="#3A2C22"/>`;
    s += `<path d="M -800 700 C 200 680 1000 730 1900 690 C 2300 680 2600 700 2700 696 L 2700 2400 L -800 2400 Z" fill="#241A14"/>`;
    s += `<path d="M 300 0 C 320 80 280 160 330 240 M 330 120 q 40 30 50 80 M 1500 0 C 1480 90 1530 150 1500 230 M 1500 120 q -40 20 -60 70" fill="none" stroke="#2A2018" stroke-width="7" stroke-linecap="round"/>`;
    s += pedra(600, 520, 220, 110, '#5A4A3C', 2) + pedra(1360, 470, 260, 120, '#56463A', 6) + pedra(960, 900, 300, 130, '#2E241C', 8);
    s += escurece(0.25 + 0.55 * k);
    return QC(olhar(s, 960, lerp(300, 720, k), 1.05), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 6. ninguém podia nem olhar pro livro
  // O livro sozinho, flutuando na luz; em volta só escuro e poeira de luz. A câmera aproxima devagar.
  function scSozinho(t) {
    const t0 = C[12];
    let s = ceuT(t, { cor: '#5A3A5A', nevoa: 0.4 }) + luzT(960, 460, 720, 0.6 + 0.08 * Math.sin(t * 1.4)) + marVidro(860, 0.7);
    s += livroSelado(960, 460 + Math.sin(t * 1.2) * 8, 0.9, t, { brilho: 0.7 + 0.2 * pulso(t, T.olhar6 - 0.1, 0.8) });
    s += ciscos(t, 300, 100, 1320, 800, 14, 31, '#FFE6B0');
    return QC(olhar(s, 960, 480, lerp(0.92, 1.14, E.inOut(prog(t, t0, C[13])))), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 7. João chorava muito
  // Close no rosto do João, as sobrancelhas caídas, as lágrimas descendo, os ombros tremendo; a câmera aproxima.
  function scChora(t) {
    const t0 = C[13], sol = 0.5 + 0.5 * Math.sin(t * 3.1);
    let s = ceuT(t, { cor: '#2A3A6A', nevoa: 0.4 }) + luzT(1560, 160, 520, 0.35) + tinta('#2A3A70', 0.18);
    const o = joaoClose(t, 960, 1110, 1.45, { look: [0.05, 0.4], blink: piscar(t, 4), lid: 0.45, brow: [[-0.7, 0.25], [-0.7, 0.25]], curve: -0.55, open: 0.14 * sol }, { bob: Math.sin(t * 19) * 2.5 * sol });
    s += fig(o).tudo + lagrima(o, t, E.out(prog(t, t0, T.chorava + 0.1)));
    const [cx, cy, z] = cmv(t, t0, C[14], [960, 560, 1.0], [960, 520, 1.16]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 8a. um dos anciãos diz
  // O ancião (coroa de ouro, veste branca) vem da luz até o João e se inclina para ele.
  function scAnciao(t) {
    const t0 = C[14], ax = kf(t, [[t0, 1600], [T.anciaos + 0.15, 1270]]), anda = t < T.anciaos + 0.15, inc = E.inOut(prog(t, T.anciaos + 0.1, T.diz + 0.2));
    let s = ceuT(t) + luzT(1400, 300, 700, 0.7) + marVidro(980, 0.8);
    const jo = joaoClose(t, 620, 960, 1.0, { look: [lerp(0.2, 0.8, inc), lerp(0.4, -0.05, inc)], blink: piscar(t, 4), lid: 0.4, brow: [[-0.7, 0.25], [-0.7, 0.25]], curve: -0.5 }, { bob: Math.sin(t * 19) * 2 });
    s += fig(jo).tudo + lagrima(jo, t, 0.8);
    s += fig({ x: ax, y: 960, s: 1.0, c: ANCIAO(0), t, walk: anda ? t * 9 : null, lean: -8 * inc, bob: resp(t, 2) * 2,
      face: { look: [-0.8, 0.15], blink: piscar(t, 6), curve: 0.25, brow: [[0, 0.2], [0, 0.2]] },
      armL: { to: kf2(t, [[t0, [-104, -130]], [T.diz - 0.2, [-104, -130]], [T.diz + 0.3, [-190, -220]]]), hand: 'mitt' }, armR: { to: [104, -132] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, C[15], [1020, 560, 1.0], [940, 540, 1.08]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 8b. "Não chore! Eis que o Leão da tribo de Judá venceu"
  // Mais perto dos dois; o ancião fala (a boca só na fala dele); em "Eis" o braço sobe pelo lado e aponta para o alto, para
  // a luz do trono; o João para de chorar e olha para onde ele aponta.
  function scLeao(t) {
    const t0 = C[15], fala = t >= T.nao - 0.05 ? 1 : 0, ap = E.inOut(prog(t, T.eis - 0.1, T.eis + 0.6)), seca = E.inOut(prog(t, t0, T.eis + 0.4));
    let s = ceuT(t) + luzT(1720, 80, 760, 0.55 + 0.3 * pulso(t, T.leao8, 0.8)) + marVidro(1060, 0.8);
    const jo = joaoClose(t, 700, 1040, 1.2, { look: [lerp(0.8, 0.7, ap), lerp(-0.1, -0.75, ap)], blink: piscar(t, 4), lid: lerp(0.4, 0, seca),
      brow: [[lerp(-0.7, -0.2, seca), lerp(0.25, 0.45, seca)], [lerp(-0.7, -0.2, seca), lerp(0.25, 0.45, seca)]], curve: lerp(-0.5, 0, seca), wide: 0.25 * ap });
    s += fig(jo).tudo + lagrima(jo, t, 0.8 * (1 - seca));
    const mao = kf2(t, [[t0, [104, -134]], [T.eis - 0.1, [104, -134]], [T.eis + 0.25, [210, -260]], [T.eis + 0.6, [175, -445], EZ.snap]]);
    s += fig({ x: 1240, y: 1040, s: 1.2, c: ANCIAO(0), t, lean: -5, bob: resp(t, 2) * 2,
      face: { look: [lerp(-0.8, -0.5, ap), lerp(0.1, -0.2, ap)], blink: piscar(t, 6), curve: 0.3, brow: [[0, 0.3], [0, 0.3]], open: 0.6 * bocaDe(t, L(8)) * fala },
      armR: { to: mao, hand: 'mitt' }, armL: { to: [-104, -130] } }).tudo;
    const cx = kf(t, [[t0, 980], [T.eis, 980], [T.eis + 0.7, 1060]]), cy = kf(t, [[t0, 560], [T.eis, 560], [T.eis + 0.7, 500]]);
    const z = kf(t, [[t0, 1.14], [T.eis, 1.1], [T.eis + 0.7, 1.04]]) + empurra(t, T.venceu, 0.05);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 9. Anunciaram um leão.
  // João de costas diante da luz; a luz cresce, à espera de quem vai aparecer; em "leão" ela pulsa e o quadro treme
  // (o som grave). Nenhum leão desenhado.
  function scAnuncio(t) {
    const t0 = C[16], cr = E.inOut(prog(t, t0, C[17])), pl = pulso(t, T.leao9, 0.7);
    let s = ceuT(t, { cor: '#5A3A3A' }) + marVidro(1000, 0.8);
    s += luzT(1260, 420, 360 + 340 * cr + 160 * pl, 0.6 + 0.3 * cr + 0.2 * pl) + raiosLuz(t, 1260, 420, 0.3 * cr + 0.4 * pl, 6.2, 12, 1100);
    s += costas({ x: 640, y: 1060, s: 1.05, c: JOAO_V, t, cloakWind: 0.2 + 0.3 * pl, noShadow: true, lean: 3 * cr, luz: [0.7, 0.5 + 0.4 * cr], armR: { to: [100, -140] }, armL: { to: [-100, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, C[17], [820, 580, 1.0], [980, 500, 1.16]);
    const [sx, sy] = tremor(t, T.leao9, 12, 0.5);
    return QC(olhar(s, cx, cy, z, sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 10a. Quando João olha
  // O rosto do João de perto, virado para a luz à direita; em "olha" os olhos se arregalam; a luz quente cresce no rosto
  // e a câmera empurra até os olhos.
  function scOlha(t) {
    const t0 = C[17], ar = E.out(prog(t, T.olha - 0.1, T.olha + 0.3)), lz = E.inOut(prog(t, t0, C[18]));
    let s = ceuT(t, { cor: '#5A3A3A' }) + luzT(1760, 460, 900, 0.35 + 0.55 * lz);
    const o = joaoClose(t, 860, 1140, 1.5, { look: [0.75, -0.3], blink: ar > 0.5 ? 0 : piscar(t, 4), wide: 0.55 * ar, brow: [[0.1, 0.2 + 0.5 * ar], [0.1, 0.2 + 0.5 * ar]], curve: 0, open: 0.18 * ar, mouth: ar > 0.5 ? 'o' : null });
    s += fig(o).tudo + lagrima(o, t, 0.4 * (1 - ar)) + calor(1200, 520, 700, 0.5 * lz);
    const [cx, cy, z] = cmv(t, t0, C[18], [920, 580, 1.0], [880, 530, 1.34]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 10b. é um Cordeiro, que parecia ter sido morto, de pé
  // O clarão e o Cordeiro de pé no meio da luz do trono, com a marca no pescoço (Ap 5:6). A câmera começa colada nele e
  // recua revelando; em "morto" aproxima da marca; em "de pé" ele levanta a cabeça e a câmera abre de baixo.
  function scCordeiro(t) {
    const t0 = C[18], ab = E.out(prog(t, t0, t0 + 1.0));
    let s = ceuT(t) + tronoLuz(960, 300, 0.85, t, { mar: 1 }) + marVidro(820, 0.7);
    s += cordeiro(960, 800, 1.25, t, { luz: 1, marca: lerp(0.6, 1, E.inOut(prog(t, T.morto10 - 0.2, T.morto10 + 0.4))), olha: kf(t, [[t0, 0.1], [T.pe - 0.1, 0.1], [T.pe + 0.4, -0.55]]) });
    s += ciscos(t, 400, 200, 1120, 700, 12, 41, '#FFE6B0');
    const cx = kf(t, [[t0, 1120], [t0 + 1.0, 960, E.out], [T.morto10 - 0.2, 970], [T.morto10 + 0.5, 1060], [T.pe - 0.1, 1060], [T.pe + 0.5, 980]]);
    const cy = kf(t, [[t0, 530], [t0 + 1.0, 520, E.out], [T.morto10 - 0.2, 520], [T.morto10 + 0.5, 590], [T.pe - 0.1, 590], [T.pe + 0.5, 600]]);
    const z = kf(t, [[t0, 2.4], [t0 + 1.0, 1.0, E.out], [T.morto10 - 0.2, 1.03], [T.morto10 + 0.5, 1.3], [T.pe - 0.1, 1.3], [T.pe + 0.5, 1.12]]);
    return QC(olhar(s, cx, cy, z) + clarao(0.85 * (1 - ab), '#FFFFFF'), { vig: 1.05 });
  }

  // ---------------------------------------------------------------- 11a. O Cordeiro pega o livro
  // O livro desce flutuando da luz do trono até a frente do Cordeiro (ele não tem mãos); o Cordeiro levanta a cabeça
  // para ele e, quando chega, baixa; a câmera acompanha a descida.
  function scPega(t) {
    const t0 = C[19], d = E.inOut(prog(t, t0, T.pega + 0.25)), ch = pulso(t, T.pega + 0.2, 0.6);
    let s = ceuT(t) + tronoLuz(960, 300, 0.85, t, { mar: 1 }) + marVidro(820, 0.7);
    s += cordeiro(960, 800, 1.25, t, { luz: 1, marca: 1, olha: kf(t, [[t0, -0.6], [T.pega, -0.4], [T.pega + 0.4, 0.15]]) });
    const bx = lerp(1000, 1330, d), by = lerp(160, 560, d) + Math.sin(t * 1.3) * 6 * d;
    s += luzT(bx, by, 220 + 120 * ch, 0.8) + livroSelado(bx, by, lerp(0.12, 0.3, d), t, { brilho: 0.5 + 0.5 * ch });
    const [cx, cy, z] = cmv(t, t0, T.pega + 0.4, [1040, 360, 1.05], [1130, 540, 1.28]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 11b. os seres viventes e os anciãos se prostram
  // Larga: o trono de luz, o Cordeiro com o livro, os anciãos dos dois lados. Os seres viventes não são desenhados: em
  // "seres viventes" a luz do trono pulsa e troveja; em "prostram" os anciãos se curvam até o chão, um depois do outro.
  function scProstram(t) {
    const t0 = C[20], pv = pulso(t, T.seres + 0.05, 0.9);
    let s = ceuT(t) + tronoLuz(960, 280, 0.6, t, { mar: 1 }) + luzT(960, 260, 700, 0.6 * pv) + marVidro(760, 0.8);
    const R = roda(t, (i) => prog(t, T.prostram - 0.35 + 0.07 * (i % 6), T.prostram + 0.45 + 0.07 * (i % 6)));
    s += R.fundo + cordeiro(960, 720, 0.62, t, { luz: 1, marca: 1 }) + luzT(1130, 590, 120, 0.8) + livroSelado(1130, 590, 0.2, t, { brilho: 0.6 }) + R.frente;
    const [cx, cy, z] = cmv(t, t0, T.prostram - 0.3, [960, 560, 1.12], [960, 540, 1.0]);
    const [sx, sy] = tremor(t, T.seres, 7, 0.45);
    return QC(olhar(s, cx, cy, z + empurra(t, T.prostram, 0.04), sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 12. harpas e taças de ouro cheias de incenso
  // Três anciãos de perto, olhando para a luz do alto; em "harpas" eles erguem as harpas, em "taças" erguem as taças de
  // ouro, e a fumaça do incenso começa a subir.
  const XA = [540, 960, 1380];
  function tres(t) {
    const h = E.inOut(prog(t, T.harpas - 0.2, T.harpas + 0.35)), c = E.inOut(prog(t, T.tacas - 0.2, T.tacas + 0.35)), fm = E.inOut(prog(t, T.tacas, T.tacas + 1.2));
    let s = '';
    XA.forEach((x, k) => {
      s += fig({ x, y: 920 + (k === 1 ? 20 : 0), s: 0.85, c: ANCIAO(k + 1), t, bob: resp(t, k) * 2, lean: (k - 1) * -2,
        face: { look: [(1 - k) * 0.2, -0.55], blink: piscar(t, k + 2), curve: 0.25, brow: [[0, 0.25], [0, 0.25]] },
        armR: { to: [lerp(110, 175, h), lerp(-128, -235, h)], hand: 'mitt', front: true, prop: (px, py) => harpa(px + 22, py + 66, 0.5, 6) },
        armL: { to: [lerp(-110, -170, c), lerp(-128, -235, c)], hand: 'mitt', front: true, prop: (px, py) => tacaOuro(px, py - 14, 0.9, t, fm) } }).tudo;
    });
    return s;
  }
  function scHarpas(t) {
    const t0 = C[21];
    let s = ceuT(t) + luzT(960, 40, 1000, 0.75) + tres(t);
    const cx = kf(t, [[t0, 1000], [T.tacas - 0.2, 980], [T.tacas + 0.6, 960]]), cy = kf(t, [[t0, 500], [T.tacas - 0.2, 510], [T.tacas + 0.6, 540]]);
    const z = kf(t, [[t0, 1.3], [T.tacas - 0.2, 1.22], [T.tacas + 0.6, 1.02]]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 12b. são as orações dos santos
  // A fumaça das taças sobe até a luz do trono, lá no alto, e a câmera sobe com ela; em "orações" a câmera desce até as
  // taças.
  function scOracoes(t) {
    const t0 = C[22];
    let s = ceuT(t) + luzT(960, -650, 1100, 0.85) + tronoLuz(960, -650, 0.6, t, { mar: 0 });
    XA.forEach((x) => { for (let j = 0; j < 4; j++) s += fumaca(x - 145, 640 - j * 430, t + j * 1.9, 2.4 - j * 0.3, 2.6); });
    s += tres(t);
    const cy = kf(t, [[t0, 540], [T.incenso12 + 0.3, -300], [T.oracoes - 0.1, -330], [T.oracoes + 0.8, 600]]);
    const cx = kf(t, [[t0, 960], [T.oracoes - 0.1, 960], [T.oracoes + 0.8, 860]]);
    const z = kf(t, [[t0, 1.02], [T.incenso12 + 0.3, 0.95], [T.oracoes - 0.1, 0.95], [T.oracoes + 0.8, 1.3]]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 13. Guarda essas taças.
  // Close grande numa taça de ouro fumegando, na luz quente; a câmera aproxima e, em "último selo", dá um empurrão.
  function scTaca(t) {
    const t0 = C[23], pl = pulso(t, T.ultimo, 0.9);
    let s = ceuT(t, { estrelas: 0.4 }) + `<g style="mix-blend-mode:screen"><circle cx="960" cy="520" r="${f1(620 + 80 * pl)}" fill="url(#qcVela)" opacity="${r3(0.55 + 0.25 * pl)}"/></g>`;
    s += tacaOuro(960, 690, 4.0, t, 1);
    s += ciscos(t, 400, 100, 1120, 700, 10, 53, '#FFE6B0');
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[24]))) + empurra(t, T.ultimo, 0.05);
    return QC(olhar(s, 960, lerp(560, 520, prog(t, t0, C[24])), z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 14a. E todos cantam
  // Larga: os anciãos de pé em volta do Cordeiro, com as harpas, cantando; a câmera passa de um lado ao outro.
  function scCantam(t) {
    const t0 = C[24];
    let s = ceuT(t) + tronoLuz(960, 280, 0.6, t, { mar: 1 }) + marVidro(760, 0.8);
    const R = roda(t, () => 0, { harpa: true, boca: (i) => 0.35 + 0.3 * Math.sin(t * 5 + i) });
    s += R.fundo + cordeiro(960, 720, 0.62, t, { luz: 1, marca: 1, olha: -0.2 }) + luzT(1130, 590, 120, 0.8) + livroSelado(1130, 590, 0.2, t, { brilho: 0.6 }) + R.frente;
    const [cx, cy, z] = cmv(t, t0, C[25], [840, 560, 1.12], [1080, 540, 1.08]);
    return QC(olhar(s, cx, cy, z + empurra(t, t0, 0.04)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 14b. "Tu és digno de receber o livro e de abrir os seus selos"
  // O Cordeiro com o livro na luz; em "livro" o livro brilha; em "abrir os seus selos" os selos acendem um a um; a câmera
  // vai até o livro.
  function scDigno(t) {
    const t0 = C[25], ac = t >= T.abrir14 ? Math.min(6, Math.floor(prog(t, T.abrir14, T.selos14 + 0.4) * 7)) : null;
    let s = ceuT(t) + luzT(960, 200, 1100, 0.65) + marVidro(880, 0.7);
    s += cordeiro(880, 840, 1.2, t, { luz: 1, marca: 1, olha: 0.05 });
    const by = 580 + Math.sin(t * 1.3) * 6, b = pulso(t, T.livro14, 0.9);
    s += luzT(1250, by, 240 + 80 * b, 0.8) + livroSelado(1250, by, 0.34, t, { brilho: 0.5 + 0.5 * b, aceso: ac });
    const [cx, cy, z] = cmv(t, T.livro14 - 0.3, T.selos14 + 0.2, [980, 540, 1.04], [1170, 560, 1.32]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 14c. "pois foste morto, e com teu sangue compraste para Deus"
  // Close no Cordeiro e na marca, luz suave; em "morto" a câmera aproxima da marca; em "Deus" a luz do alto cresce e a
  // câmera sobe um pouco.
  function scMorto(t) {
    const t0 = C[26], sb = E.inOut(prog(t, T.deus - 0.3, T.deus + 0.6));
    let s = ceuT(t) + luzT(1000, -100, 900, 0.35 + 0.5 * sb) + luzT(1050, 520, 700, 0.35);
    s += cordeiro(880, 960, 2.1, t, { luz: 0.6, marca: 1, olha: lerp(0.1, -0.35, sb) });
    const cx = kf(t, [[t0, 1120], [T.morto14 - 0.15, 1110], [T.morto14 + 0.6, 1080], [T.deus - 0.3, 1080], [T.deus + 0.6, 1060]]);
    const cy = kf(t, [[t0, 520], [T.morto14 - 0.15, 525], [T.morto14 + 0.6, 575], [T.deus - 0.3, 575], [T.deus + 0.6, 450]]);
    const z = kf(t, [[t0, 1.0], [T.morto14 - 0.15, 1.02], [T.morto14 + 0.6, 1.2], [T.deus - 0.3, 1.22], [T.deus + 0.6, 1.08]]);
    return QC(olhar(s, cx, cy, z), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 14d. homens de toda tribo, língua, povo e nação
  // Uma multidão de gente de todo jeito (cor de pele, roupa, pano na cabeça), na luz; a câmera começa perto e abre.
  const NACAO = (i) => {
    const r = rng(i * 7 + 3), q = () => Math.floor(r() * 997);
    return { skin: PELE[q() % 6], hair: ['#191919', '#2A1D16', '#5A4636', '#3A2A22', '#9C958C', '#B0602A'][q() % 6], hairType: ['cloth', 'short', 'wild', 'cloth', 'short'][q() % 5],
      cloth: ['#E8DFD3', '#C94A4A', '#2E6ACF', '#E8C55A', '#3E9A6A', '#F2F2F2', '#8A4ACF'][q() % 7], band: ['#7B5A3A', '#E8C55A', '#2E4C8E', '#8A2A2A'][q() % 4],
      beard: q() % 3 === 0, robe: ['#A84A3A', '#3A6A9A', '#C9A45A', '#5A8A4A', '#E8E0CC', '#7A4A8A', '#D9774A', '#4A5A6A'][q() % 8], sash: ['#E8C55A', '#5A3A22', '#F2F2F2', '#2E2A24'][q() % 4], shoe: '#4A3222' };
  };
  function scNacoes(t) {
    const t0 = C[27], ab = E.inOut(prog(t, T.toda - 0.2, T.nacao + 0.3));
    let s = ceuT(t, { estrelas: 0.5 }) + luzT(960, -120, 1300, 0.85) + raiosLuz(t, 960, -200, 0.5, 1.4, 11, 1500);
    s += multidao(t, { x0: -500, x1: 2420, y0: 560, y1: 980, fileiras: 5, n: 13, s0: 0.38, s1: 0.95, c: NACAO, seed: 61, bracos: (i, tt) => 0.15 + 0.35 * E.inOut(prog(tt, T.toda + (i % 7) * 0.08, T.toda + 0.8 + (i % 7) * 0.08)), olhar: 0 });
    const cx = 960, cy = lerp(620, 520, ab), z = lerp(1.75, 0.95, ab) + 0.03 * E.inOut(prog(t, t0, T.toda));
    return QC(olhar(s, cx, cy, z) + tinta('#FFD27A', 0.06), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 15a. Ele não é digno por ser o mais forte.
  // O Cordeiro pequeno diante da luz enorme do trono, os anciãos prostrados em volta: a câmera sai de perto dele e afasta
  // até ele ficar pequeno no meio de tudo.
  function scForte(t) {
    const t0 = C[28];
    let s = ceuT(t) + tronoLuz(960, 300, 0.95, t, { mar: 1 }) + marVidro(800, 0.8);
    const R = roda(t, () => 1);
    s += R.fundo + cordeiro(960, 760, 0.55, t, { luz: 1, marca: 1 }) + luzT(1100, 650, 80, 0.8) + livroSelado(1100, 650, 0.18, t, { brilho: 0.6 }) + R.frente;
    const [cx, cy, z] = cmv(t, t0, C[29], [1000, 680, 2.0], [960, 520, 0.98]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 15b. É digno porque foi morto.
  // Close no Cordeiro (virado para o outro lado), com a marca, na luz suave; a câmera aproxima devagar; em "morto" a luz
  // em volta dele pulsa de leve.
  function scPorque(t) {
    const t0 = C[29], pl = pulso(t, T.morto15, 1.0);
    let s = ceuT(t, { estrelas: 0.5 }) + luzT(900, 380, 900, 0.45 + 0.25 * pl);
    s += cordeiro(1040, 960, 2.0, t, { flip: true, luz: 0.7 + 0.3 * pl, marca: 1, olha: 0.05 });
    const [cx, cy, z] = cmv(t, t0, C[30], [900, 540, 1.0], [860, 570, 1.14]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scPraia, ref: null, cut: true },
    { a: C[1], b: C[2], f: scIlha, ref: [[seg(L(1)), 'Apocalipse 1:9']], cut: true },
    { a: C[2], b: C[3], f: scTrono, ref: [[seg(L(2)), 'Apocalipse 4:2']], cut: true },
    { a: C[3], b: C[4], f: scTronoLivro, ref: [[seg(L(3)), 'Apocalipse 5:1']], cut: true },
    { a: C[4], b: C[5], f: scLivro, ref: null, cut: true },
    { a: C[5], b: C[6], f: scSelos, ref: null, cut: true },
    { a: C[6], b: C[7], f: scAnjo, ref: [[seg(L(4)), 'Apocalipse 5:2']], cut: true },
    { a: C[7], b: C[8], f: scGrito, ref: null, cut: true },
    { a: C[8], b: C[9], f: scNinguem, ref: [[seg(L(5)), 'Apocalipse 5:3']], cut: true },
    { a: C[9], b: C[10], f: scCeuVazio, ref: null, cut: true },
    { a: C[10], b: C[11], f: scTerraVazia, ref: null, cut: true },
    { a: C[11], b: C[12], f: scDebaixo, ref: null, cut: true },
    { a: C[12], b: C[13], f: scSozinho, ref: null, cut: true },
    { a: C[13], b: C[14], f: scChora, ref: [[seg(L(7)), 'Apocalipse 5:4']], cut: true },
    { a: C[14], b: C[15], f: scAnciao, ref: [[seg(L(8)), 'Apocalipse 5:5']], cut: true },
    { a: C[15], b: C[16], f: scLeao, ref: null, cut: true },
    { a: C[16], b: C[17], f: scAnuncio, ref: null, cut: true },
    { a: C[17], b: C[18], f: scOlha, ref: [[seg(L(10)), 'Apocalipse 5:6']], cut: true },
    { a: C[18], b: C[19], f: scCordeiro, ref: null, cut: true },
    { a: C[19], b: C[20], f: scPega, ref: [[seg(L(11)), 'Apocalipse 5:7']], cut: true },
    { a: C[20], b: C[21], f: scProstram, ref: [[T.seres, 'Apocalipse 5:8']], cut: true },
    { a: C[21], b: C[22], f: scHarpas, ref: null, cut: true },
    { a: C[22], b: C[23], f: scOracoes, ref: null, cut: true },
    { a: C[23], b: C[24], f: scTaca, ref: null, cut: true },
    { a: C[24], b: C[25], f: scCantam, ref: [[seg(L(14)), 'Apocalipse 5:9']], cut: true },
    { a: C[25], b: C[26], f: scDigno, ref: null, cut: true },
    { a: C[26], b: C[27], f: scMorto, ref: null, cut: true },
    { a: C[27], b: C[28], f: scNacoes, ref: null, cut: true },
    { a: C[28], b: C[29], f: scForte, ref: null, cut: true },
    { a: C[29], b: C[30], f: scPorque, ref: null, cut: true },
  ];
  const som = [
    // 0-1. a praia e a ilha: vento e mar
    [C[0] - 0.1, 'whoosh2', 0.28], [C[0], 'vento_a', 0.28, C[2] - C[0]], [C[0], 'agua', 0.28, C[2] - C[0]],
    [C[1] - 0.1, 'whoosh2', 0.4], [C[1] + 0.5, 'passaros', 0.18],
    // 2. o céu se abre
    [T.trono - 0.7, 'riser', 0.3], [T.trono - 0.05, 'ceu_abre', 0.45],
    // 3. o livro aparece, o rolo gira, os selos
    [T.direita, 'brisa', 0.25], [C[4] - 0.05, 'pergaminho', 0.35], [T.escrito, 'pergaminho', 0.28], [T.sete, 'tinido_a', 0.3],
    // 4. o anjo
    [C[6] - 0.15, 'whoosh2', 0.35], [T.pergunta, 'pano', 0.25], [T.alta, 'trompa_a', 0.45], [T.quem - 0.02, 'trovao', 0.5],
    // 5. ninguém: quase silêncio; só o vento na terra vazia
    [C[9] - 0.08, 'whoosh2', 0.22], [C[10] - 0.08, 'whoosh2', 0.22], [C[10], 'vento_a', 0.16, C[11] - C[10]], [C[11] - 0.08, 'whoosh2', 0.22],
    // 8. o ancião
    [C[14] + 0.1, 'passos_b', 0.25], [T.eis, 'pano', 0.25], [T.venceu, 'tambor', 0.4],
    // 9. anunciaram um leão
    [T.leao9 - 0.7, 'riser', 0.3], [T.leao9, 'rosnado', 0.3],
    // 10. o Cordeiro
    [C[18] - 0.05, 'sino_grave', 0.5],
    // 11. pega o livro; os seres viventes (luz e trovão); a prostração
    [T.pega + 0.1, 'pergaminho', 0.32], [T.seres, 'trovao', 0.3], [T.prostram, 'pano', 0.35],
    // 12. harpas, taças, orações
    [T.harpas, 'tinido_a', 0.28], [T.tacas, 'taca', 0.35], [T.incenso12 - 0.6, 'brisa', 0.22], [T.oracoes - 0.05, 'whoosh2', 0.25],
    // 13. a taça
    [C[23], 'brasas', 0.2, C[24] - C[23]], [T.ultimo, 'sino_grave', 0.3],
    // 14. o cântico e as nações
    [C[24] - 0.1, 'whoosh2', 0.3], [C[24], 'multidao', 0.14, C[28] - C[24]], [T.abrir14, 'tinido_a', 0.25], [T.toda - 0.1, 'ceu_abre', 0.35],
    // 15. digno porque foi morto
    [C[28] - 0.1, 'whoosh2', 0.25], [T.morto15, 'coracao', 0.3],
  ];
  return { cenas, som };
})();
