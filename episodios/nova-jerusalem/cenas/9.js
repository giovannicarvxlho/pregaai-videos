// Bloco 9: quem entra, o convite e a resposta (parte 9 do roteiro, frases 68 a 75), de LIMITES[8] a LIMITES[9].
// A porta de pérola aberta, com a luz e ninguém nela ("Quem entra?"); o livro da vida com os nomes sendo escritos; a
// Bíblia aberta que folheia até o último capítulo; o viajante cansado que chega ao rio de cristal, ajoelha e bebe com as
// mãos; o boneco do gancho na nuvem, a nuvem que se desfaz; a rua de ouro com o rio, as árvores e o povo perto da luz;
// a luz do trono que fala; o rosto que chora e a luz que passa pelos olhos; o grupo em paz, um passo de câmera por
// palavra; a pessoa de hoje no sofá, de noite, com a foto de alguém; a luz da janela que chega até ela.
const BLOCO_9 = (() => {
  const T0 = LIMITES[8], T1 = LIMITES[9];
  const T = {
    entra: pw(68, 'entra'), aqueles: pw(68, 'aqueles'), nomes: pw(68, 'nomes'), escritos: pw(68, 'escritos'), livro: pw(68, 'livro'), cordeiro: pw(68, 'cordeiro'),
    convite: pw(69, 'convite'), ultimo: pw(69, 'último'), biblia: pw(69, 'bíblia'), quem69: pw(69, 'quem'), sede: pw(69, 'sede'), venha: pw(69, 'venha'),
    quem2: pwn(69, 'quem', 2), quiser: pw(69, 'quiser'), beba: pw(69, 'beba'), graca: pw(69, 'graça'), agua: pw(69, 'água'),
    ceu70: pw(70, 'céu'), nao71: pw(71, 'não'), nuvem71: pw(71, 'nuvem'),
    deus72: pw(72, 'deus'), morando: pw(72, 'morando'), povo: pw(72, 'povo'),
    voz: pw(73, 'voz'), prometeu: pw(73, 'prometeu'), ele: pw(73, 'ele'), enxugara: pw(73, 'enxugará'), olhos: pw(73, 'olhos'), lagrima73: pw(73, 'lágrima'),
    nao73: pw(73, 'não'), morte: pw(73, 'morte'), tristeza: pw(73, 'tristeza'), choro: pw(73, 'choro'), dor: pw(73, 'dor'),
    chorando: pw(74, 'chorando'), alguem: pw(74, 'alguém'), guarda: pw(74, 'guarda'), frase: pw(74, 'frase'),
    dia: pw(75, 'dia'), enxugar: pw(75, 'enxugar'), lagrima75: pw(75, 'lágrima'), proprio: pw(75, 'próprio'), deus75: pw(75, 'deus'),
  };
  const C68 = T.nomes - 0.15, C69 = T.quem69 - 0.12, C73 = T.ele - 0.1, C73b = T.nao73 - 0.1;

  // ---------------------------------------------------------------- peças deste bloco
  // A Bíblia de hoje, aberta (capa escura, páginas finas); o.vira (0 a 1): as folhas passando da direita para a esquerda
  // (n folhas); o.fim (0 a 1): as últimas linhas da página da direita acendem. Centro em (x, y); s = 1: ~900 × 560.
  function bibliaAberta(x, y, s, t, o = {}) {
    let g = `<path d="M -470 -250 Q -240 -290 0 -250 Q 240 -290 470 -250 L 470 260 Q 240 220 0 270 Q -240 220 -470 260 Z" fill="#3A2622" ${stk(8)}/>`;
    // as bordas das páginas (o miolo grosso, muitas páginas à esquerda: estamos no fim do livro)
    for (let i = 0; i < 4; i++) g += `<path d="M ${-452 + i * 5} ${-236 + i * 4} Q -230 ${-276 + i * 4} -6 ${-234 + i * 4} L -6 ${248 - i * 3} Q -230 ${208 - i * 3} ${-452 + i * 5} ${246 - i * 3} Z" fill="${i % 2 ? '#EDE3CC' : '#F7F0DE'}" stroke="#C9BBA0" stroke-width="2"/>`;
    g += `<path d="M 452 -236 Q 230 -276 6 -234 L 6 248 Q 230 208 452 246 Z" fill="#F7F0DE" ${stk(5)}/>`;
    g += `<path d="M -440 -222 Q -230 -262 -6 -222 L -6 236 Q -230 196 -440 234 Z" fill="#FBF6E8" ${stk(5)}/>`;
    // o texto em duas colunas por página (só traços)
    const linhas = (x0, n, k0) => { let l = ''; for (let i = 0; i < n; i++) { const yy = -180 + i * 26, w = 150 + ((i * 37 + k0) % 40); l += `<line x1="${x0}" y1="${yy}" x2="${x0 + w}" y2="${yy}" stroke="#8A8072" stroke-width="5" stroke-linecap="round"/>`; } return l; };
    g += linhas(-410, 15, 3) + linhas(-215, 15, 11) + linhas(40, 15, 7) + linhas(235, 11, 19);
    const fm = o.fim || 0;
    if (fm > 0.01) {
      g += `<rect x="226" y="${-180 + 11 * 26 - 16}" width="200" height="${4 * 26 + 8}" rx="10" fill="#FFE9A0" opacity="${r3(0.85 * fm)}"/>`;
      for (let i = 11; i < 15; i++) { const yy = -180 + i * 26, w = 150 + ((i * 37 + 19) % 40); g += `<line x1="235" y1="${yy}" x2="${f1(235 + w * clamp(fm * 4 - (i - 11)))}" y2="${yy}" stroke="#5A3A1A" stroke-width="6" stroke-linecap="round"/>`; }
      g += `<circle cx="330" cy="${-180 + 13 * 26}" r="260" fill="url(#jzGlowW)" opacity="${r3(0.55 * fm)}"/>`;
    }
    g += `<line x1="0" y1="-246" x2="0" y2="262" stroke="${OL}" stroke-width="6"/>`;
    // as folhas que passam: cada uma gira em volta da lombada (escala x de 1 a -1)
    const n = o.n || 6, v = o.vira ?? 1;
    for (let i = 0; i < n; i++) {
      const k = clamp(v * n - i);
      if (k <= 0 || k >= 1) continue;
      const sx = Math.cos(PI * E.inOut(k)), lado = sx >= 0 ? '#F7F0DE' : '#EFE6D0';
      g += `<g transform="scale(${r3(sx)} 1)"><path d="M 6 -234 Q 230 -276 452 -236 L 452 246 Q 230 208 6 248 Z" fill="${lado}" ${stk(4)}/>${sx > 0 ? linhas(40, 15, 7 + i) : ''}</g>`;
    }
    return G(x, y, s, g);
  }
  // O viajante cansado (Ap 22:17): roupa de estrada, manto gasto, a bolsa de couro.
  const VIAJANTE = { ...POVO(4), robe: '#8A7A62', cloak: '#6A5A44', sash: '#5A4632', shoe: '#4A3222' };
  // O rio da água da vida (Ap 22:1-2), visto de lado: a margem de ouro do outro lado, o rio de cristal na frente correndo
  // da luz do trono (à direita) para a esquerda, e a árvore da vida na margem. A margem acaba em y 720; o rio vai de
  // 720 para baixo (a água aparece inteira acima da legenda).
  function margemRio(t) {
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`;
    s += luzTrono(1900, 260, 0.55, t, 0);
    s += `<path d="M -800 480 C -200 460 600 480 1200 468 C 1700 460 2200 472 2720 466 L 2720 720 L -800 720 Z" fill="#EBC86A" ${stk(6)}/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M ${-300 + i * 340} ${560 + (i % 3) * 40} q 60 -8 120 0" fill="none" stroke="#F8E3A0" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`;
    s += arvoreVida(1430, 615, 0.62, t, { seed: 3, folhas: 0.5, frutos: 1 });
    // o rio, claro como cristal, com o brilho correndo para a esquerda
    s += `<defs><linearGradient id="nj9Rio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8DEF8"/><stop offset="0.35" stop-color="#6CBDEB"/><stop offset="1" stop-color="#3E8FCC"/></linearGradient></defs>`;
    s += `<path d="M -800 720 L 2720 720 L 2720 1500 L -800 1500 Z" fill="url(#nj9Rio)"/><line x1="-800" y1="720" x2="2720" y2="720" ${stk(6)}/>`;
    for (let i = 0; i < 18; i++) { const k = ((i / 18) + t * 0.12) % 1, x = 2300 - k * 3000, y = 745 + (i % 6) * 24; s += `<path d="M ${f1(x)} ${f1(y)} q 40 -9 80 0 t 80 0" fill="none" stroke="#FFFFFF" stroke-width="${f1(3 + (i % 3) * 2)}" opacity="${r3(0.7 * Math.sin(PI * k))}"/>`; }
    s += `<g style="mix-blend-mode:screen"><rect x="-800" y="720" width="3520" height="18" fill="#FFFFFF" opacity="0.35"/></g>`;
    return s;
  }
  // A foto de alguém num porta-retratos (a pessoa de hoje chora por alguém): moldura de madeira, um retrato simples de
  // busto. Centro em (x, y); s = 1: 150 × 186.
  function retrato(x, y, s, rot = 0) {
    const g = `<rect x="-75" y="-93" width="150" height="186" rx="8" fill="#8A5A36" ${stk(6)}/><rect x="-58" y="-76" width="116" height="152" fill="#DCE6EE"/>` +
      `<path d="M -46 76 C -44 30 -20 16 0 16 C 20 16 44 30 46 76 Z" fill="#7A5A8A" ${stk(4)}/><circle cx="0" cy="-18" r="30" fill="#C99A72" ${stk(4)}/>` +
      `<path d="M -32 -24 C -34 -56 34 -56 32 -24 C 22 -38 -22 -38 -32 -24 Z" fill="#B8B0A6" ${stk(3.5)}/><path d="M -10 -6 q 10 6 20 0" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<circle cx="-10" cy="-20" r="3.5" fill="${OL}"/><circle cx="10" cy="-20" r="3.5" fill="${OL}"/>`;
    return G(x, y, s, g, rot);
  }
  const maoLuva = (x, y, s, c) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(26 * s)}" ry="${f1(22 * s)}" fill="${c.skin}" ${stk(5 * s)}/>`;

  // ---------------------------------------------------------------- 68. "Quem entra? Aqueles cujos..."
  // A porta de pérola aberta, com a luz da cidade passando e ninguém nela; a câmera vai até a passagem; empurrão em "entra".
  function scQuem(t) {
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njCeuDia)"/>`;
    s += portaPerola(960, 880, 1.12, t, { luz: 1 });
    s += `<rect x="-800" y="880" width="3520" height="700" fill="url(#njRua)"/><line x1="-800" y1="880" x2="2720" y2="880" ${stk(6)}/>`;
    s += `<g style="mix-blend-mode:screen"><path d="M ${960 - 230} 880 L ${960 + 230} 880 L 1500 1500 L 420 1500 Z" fill="#FFF4C8" opacity="0.4"/></g>`;
    const z = lerp(1.0, 1.22, E.inOut(prog(t, T0, C68))) + empurra(t, T.entra, 0.05);
    return NJ(olhar(s, 960, lerp(560, 520, prog(t, T0, C68)), z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 68. "...nomes estão escritos no livro da vida do Cordeiro."
  // O livro da vida sobe para o meio e abre na luz; os nomes vão sendo escritos de "nomes" até "Cordeiro".
  function scLivro(t) {
    const sobe = E.out(prog(t, C68, C68 + 0.4)), k = prog(t, T.nomes, T.cordeiro + 0.4);
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/><circle cx="960" cy="470" r="1000" fill="url(#njLuz)" opacity="0.8"/>`;
    s += raiosLuz(t, 960, -200, 0.5, 1.6, 11, 1500);
    s += OP(clamp(sobe * 3), livroVida(960, lerp(600, 480, sobe), lerp(0.88, 1.0, sobe), t, k));
    const z = 1.02 + 0.1 * E.inOut(prog(t, C68, at(69)));
    return NJ(olhar(s, 960, 500, z), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 69. "E o convite está no último capítulo da Bíblia:"
  // A Bíblia aberta folheia até o fim; em "último" as folhas param e as últimas linhas acendem; a câmera vai até elas.
  function scConvite(t) {
    const t0 = at(69), vira = E.out(prog(t, t0 + 0.1, T.ultimo + 0.1)), fm = prog(t, T.ultimo + 0.1, T.biblia + 0.4);
    let s = rect(-800, -900, 3520, 2900, '#5A4636') + brilho(960, 460, 900, 0.45, 'jzGlowW');
    s += `<ellipse cx="960" cy="${f1(470 + 300)}" rx="560" ry="50" fill="#000" opacity="0.25"/>`;
    s += bibliaAberta(960, 470, 1.0, t, { vira, n: 7, fim: fm });
    const p = E.inOut(prog(t, T.ultimo - 0.1, C69));
    return O_(olhar(s, lerp(960, 1230, p), lerp(480, 580, p), lerp(1.0, 1.5, p)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 69. "Quem tiver sede, venha; e quem quiser, beba de graça da água da vida."
  // O viajante cansado chega ao rio em "Quem tiver sede"; para na margem em "venha"; ajoelha em "quem quiser"; em "beba"
  // pega a água com as duas mãos e bebe; em "água da vida" o rosto se abre e a luz chega nele. A câmera vai do plano
  // aberto até o rosto.
  function scRio(t) {
    const anda = prog(t, C69, T.venha + 0.35), ajoelha = E.inOut(prog(t, T.quem2 - 0.15, T.quiser + 0.25));
    const pega = E.inOut(prog(t, T.beba - 0.35, T.beba)), bebe = E.inOut(prog(t, T.beba + 0.05, T.graca + 0.1)), vida = E.out(prog(t, T.agua - 0.1, T.agua + 0.6));
    let s = margemRio(t);
    const x = lerp(260, 820, E.out(anda)), andando = anda > 0 && anda < 0.97;
    const face = { faceDy: 12, look: L2([0.5, 0.6], [0.1, -0.5], vida), lid: lerp(0.2, 0, vida), blink: vida > 0.5 ? piscar(t, 3) : 0, brow: vida > 0.5 ? [[-0.1, 0], [-0.1, 0]] : [[-0.8, 0], [-0.8, 0]], curve: lerp(-0.3, 0.45, vida), mw: 18 };
    // os braços: soltos e cansados → descem até a água → sobem com a água em concha até a boca
    const solto = [[-80, -130], [80, -130]], agua_ = [[-36, -88], [36, -88]], boca = [[-20, -356], [20, -356]];
    const desce = E.inOut(prog(t, T.agua - 0.35, T.agua + 0.15)), fim_ = [[-64, -196], [64, -196]];
    const pos = (i) => (pega < 1 ? L2(solto[i], agua_[i], pega) : desce > 0 ? L2(boca[i], fim_[i], desce) : L2(agua_[i], boca[i], bebe));
    const concha = pega > 0.6 && bebe < 0.95 ? (hx, hy) => `<ellipse cx="${f1(hx - 18)}" cy="${f1(hy - 12)}" rx="30" ry="12" fill="#BFE6FF" ${stk(4)}/><ellipse cx="${f1(hx - 26)}" cy="${f1(hy - 15)}" rx="10" ry="4" fill="#FFFFFF"/>` : null;
    const o = { x, y: 687, s: 0.82, c: VIAJANTE, t, noShadow: true, lean: lerp(7, 0, vida), tilt: lerp(6, -4, vida), bob: resp(t) * 2, face,
      armL: { to: pos(0), hand: 'mitt', front: true }, armR: { to: pos(1), hand: 'mitt', front: true, prop: concha } };
    if (ajoelha <= 0) s += fig({ ...o, walk: andando ? (t - C69) * 7.5 : null }).tudo;
    else s += sentado({ ...o, k: ajoelha }).tudo;
    // a água que sobe da concha quando ele bebe (pingos)
    const base = 687 + 140 * 0.82 * ajoelha;
    if (bebe > 0.2 && bebe < 1) for (let i = 0; i < 3; i++) { const ph = ((t * 1.6 + i / 3) % 1); s += `<circle cx="${f1(x + (i - 1) * 14)}" cy="${f1(base - 285 + ph * 130)}" r="6" fill="#BFE6FF" ${stk(2.5)} opacity="${r3(1 - ph)}"/>`; }
    if (vida > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(x, base - 330, 320, 0.45 * vida, 'jzGlowW')}</g>`;
    const [cx, cy, z] = cmv(t, T.beba - 0.4, at(70), [900, 520, 1.0], [x + 10, 500, 1.42]);
    return NJ(olhar(s, cx, cy, z + 0.02 * prog(t, C69, T.beba)), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 70-71. "Então, como vai ser o céu? Não é ficar sentado numa nuvem."
  // A volta ao gancho: o mesmo boneco na mesma nuvem, com a harpa. Em "céu" ele olha para cima, pensando; em "Não" a
  // nuvem começa a se desfazer e ele some junto, até "nuvem"; a câmera sobe para a luz que fica no lugar.
  function scNuvem(t) {
    const d = E.inOut(prog(t, T.nao71, fim(71) + 0.1)), sobe = E.inOut(prog(t, T.nuvem71 - 0.2, at(72)));
    let s = ceuDia(t, { raios: 0.35 + 0.6 * sobe, rx: 1200, ry: -500 });
    const by = 690 + Math.sin(t * 1.1) * 8;
    s += nuvemG(960, by + 70, 0.86, t, { desfaz: d, seed: 4 });
    if (d < 0.98) {
      const pensa = E.inOut(prog(t, T.ceu70 - 0.3, T.ceu70 + 0.3));
      const B = sentado({ x: 880, y: by + 20, s: 0.7, c: HOJE, t, k: 1, bob: Math.sin(t * 2.2) * 3, tilt: -4 * pensa,
        face: { look: L2([0.5, -0.3], [0.3, -0.85], pensa), curve: lerp(0.4, 0, pensa), blink: piscar(t, 2), brow: pensa > 0.5 ? [[0.3, 0.4], [-0.1, 0.25]] : null },
        armR: { to: L2([190, -190], [150, -170], pensa), hand: 'mitt', front: true }, armL: { to: L2([-118, -150], [-30, -300], pensa), hand: 'mitt', front: true } });
      s += OP(1 - d, harpa(1150, by + 26, 0.7, 8) + B.tudo);
    }
    s += `<circle cx="1200" cy="-260" r="${f1(700 + 300 * sobe)}" fill="url(#njLuz)" opacity="${r3(0.6 * sobe)}"/>`;
    const z = lerp(1.06, 1.14, E.inOut(prog(t, at(70), T.nao71))) + empurra(t, T.nao71, 0.04), cy = lerp(600, 380, sobe);
    return NJ(olhar(s, 960, cy, z + 0.02 * Math.sin(t * 0.7)), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 72. "É Deus morando com o seu povo."
  // A rua de ouro com o rio e as árvores; a luz do trono no fundo; gente dos dois lados do rio, perto da luz, calma. A
  // câmera começa na luz e afasta até mostrar o povo; em "povo" a luz pulsa.
  function scMorando(t) {
    const t0 = at(72), bate = pulso(t, T.povo, 0.8);
    let s = ruaOuro(t, { portas: true, rio: 1 });
    s += luzTrono(960, 400, 0.55 + 0.1 * bate, t, falar(t, seg(72), fim(72)) * 0.2);
    s += multidao(t, { x0: -80, x1: 700, y0: 690, y1: 800, fileiras: 2, n: 5, s0: 0.42, s1: 0.6, seed: 72, c: (i) => (i % 2 ? POVO(i + 1) : MULHER(i + 2)), olhar: 0.6 });
    s += multidao(t, { x0: 1230, x1: 2000, y0: 690, y1: 800, fileiras: 2, n: 5, s0: 0.42, s1: 0.6, seed: 73, c: (i) => (i % 2 ? MULHER(i) : POVO(i + 5)), olhar: -0.6 });
    const [cx, cy, z] = cmv(t, t0, at(73) + 0.2, [960, 430, 1.5], [960, 520, 1.0], E.out);
    return NJ(olhar(s, cx, cy, z), { vig: 0.75 });
  }

  // ---------------------------------------------------------------- 73. "E a voz do trono prometeu:"
  // Só a luz do trono, grande, pulsando com a voz; a câmera empurra devagar.
  function scVoz(t) {
    const t0 = at(73), fala = falar(t, seg(73), C73) * 0.9, an = prog(t, T.voz, T.voz + 0.9);
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`;
    s += luzTrono(960, 440, 0.95, t, fala);
    if (an > 0 && an < 1) s += `<circle cx="960" cy="440" r="${f1(220 + 520 * an)}" fill="none" stroke="#FFF4C8" stroke-width="${f1(16 * (1 - an))}" opacity="${r3(0.8 * (1 - an))}"/>`;
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C73)));
    return NJ(olhar(s, 960, 470, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 73. "Ele enxugará dos seus olhos toda lágrima."
  // O rosto de perto, chorando; em "enxugará" uma luz passa pelos olhos, da direita para a esquerda, e as lágrimas param
  // até "lágrima"; o rosto se acalma e olha para a luz. A câmera empurra até os olhos.
  const ROSTO = { ...MULHER(1), hairType: 'jez', hair: '#2A1D16' };   // o cabelo à mostra: a testa e as sobrancelhas aparecem
  function rosto(t, calma, x = 960, y = 1330, s = 2.25) {
    const o = { x, y, s, c: ROSTO, t, noShadow: true, bob: resp(t) * 3, tilt: lerp(-5, 2, calma),
      face: { look: L2([0.05, 0.45], [0.35, -0.45], calma), lid: lerp(0.15, 0, calma), blink: calma > 0.6 ? piscar(t, 2.6) : 0, brow: calma > 0.5 ? [[-0.1, 0.35], [-0.1, 0.35]] : [[-1.0, 0.8], [-1.0, 0.8]], curve: lerp(-0.55, 0.35, calma), mw: 20 },
      armL: { to: [-110, -150] }, armR: { to: [110, -150] } };
    return { o, svg: fig(o).tudo };
  }
  function scLagrima(t) {
    const passa = E.inOut(prog(t, T.enxugara - 0.1, T.lagrima73 + 0.1)), calma = E.inOut(prog(t, T.olhos, T.lagrima73 + 0.5));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/><circle cx="1500" cy="200" r="900" fill="url(#njLuz)" opacity="${r3(0.45 + 0.4 * calma)}"/>`;
    s += raiosLuz(t, 1600, -200, 0.3 + 0.4 * calma, 1.2, 8, 1500);
    const R = rosto(t, calma);
    s += R.svg + lagrima(R.o, t, 1 - E.inOut(prog(t, T.enxugara + 0.1, T.lagrima73 + 0.2)));
    // a luz que passa pelos olhos (não é mão nem figura: só a luz)
    const yo = 1330 - 398 * 2.25 + 20;
    if (passa > 0.01 && passa < 0.99) { const lx = lerp(1450, 470, passa), lo = Math.sin(PI * passa); s += `<ellipse cx="${f1(lx)}" cy="${f1(yo)}" rx="330" ry="150" fill="url(#jzGlowW)" opacity="${r3(0.9 * lo)}"/><g style="mix-blend-mode:screen"><ellipse cx="${f1(lx)}" cy="${f1(yo)}" rx="170" ry="80" fill="url(#jzGlowW)" opacity="${r3(lo)}"/></g>`; }
    if (calma > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(1100, yo - 60, 520, 0.3 * calma, 'jzGlowW')}</g>`;
    const z = lerp(1.0, 1.18, E.inOut(prog(t, C73, C73b)));
    return NJ(olhar(s, 960, lerp(480, 440, prog(t, C73, C73b)), z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 73. "Não haverá mais morte, nem tristeza, nem choro, nem dor."
  // A mesma mulher, calma, com outras pessoas em volta, na luz da cidade; a câmera abre um passo em cada palavra
  // ("morte", "tristeza", "choro", "dor") até mostrar o grupo inteiro.
  function scSemDor(t) {
    const passos = [T.morte, T.tristeza, T.choro, T.dor];
    let k = 0; passos.forEach((tp) => (k += EZ.snap(prog(t, tp - 0.05, tp + 0.25))));
    let s = ruaOuro(t, { portas: true, vazio: 0.4 });
    s += luzTrono(960, 330, 0.45, t, 0);
    const gente = [[560, 980, 0.95, POVO(3), 0.5], [1360, 985, 0.95, MULHER(2), -0.4], [760, 1010, 1.05, POVO(8), 0.4], [1160, 1015, 1.05, POVO(6), -0.3]];
    gente.forEach(([x, y, sc, c, lk], i) => { s += fig({ x, y, s: sc, c, t, noShadow: true, bob: resp(t, i) * 2, face: { look: [lk, -0.3], blink: piscar(t, 2 + i), curve: 0.35 }, armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo; });
    const R = rosto(t, 1, 960, 1060, 1.25);
    s += R.svg + `<g style="mix-blend-mode:screen">${brilho(960, 1060 - 398 * 1.25, 420, 0.35, 'jzGlowW')}</g>`;
    const z = lerp(1.75, 1.0, k / 4), cy = lerp(560, 520, k / 4);
    return NJ(olhar(s, 960, lerp(1060 - 398 * 1.25 + 40, cy, k / 4), z + 0.015 * Math.sin(t * 0.9)), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 74-75. a pessoa de hoje, no sofá, de noite
  // "Se hoje você está chorando por alguém, guarda essa frase." Sentada no sofá, segurando a foto de alguém, chorando;
  // em "guarda" aperta a foto contra o peito e fecha os olhos.
  // "Um dia, quem vai enxugar essa lágrima é o próprio Deus." A luz entra pela janela e chega até ela; em "enxugar" as
  // lágrimas param; ela levanta os olhos para a luz; em "Deus" a luz chega ao máximo (Deus não aparece: só a luz).
  function sofa(t, o2) {
    const { aperta, luz, chora } = o2;
    let s = salaHoje(t, { noite: 1 - 0.45 * luz });
    // a luz que entra pela janela (1280-1700, 160-580) e chega até o sofá
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen"><path d="M 1280 160 L 1700 160 L 1240 1300 L 520 1300 Z" fill="#FFE2A8" opacity="${r3(0.3 * luz)}"/></g>`;
    const o = { x: 1000, y: 700, s: 1.0, c: HOJE, t, k: 1, bob: resp(t) * 2 + 3 * chora * Math.sin(t * 6), tilt: lerp(10, 2, Math.max(aperta * 0.4, luz)),
      face: { look: luz > 0.4 ? L2([0, 0.85], [0.6, -0.45], E.inOut(prog(luz, 0.4, 1))) : [0, 0.85], lid: lerp(0.3, 0, luz), blink: aperta > 0.5 && luz < 0.4 ? 1 : (luz > 0.6 ? piscar(t, 3) : 0), brow: [[-0.7 + 0.6 * luz, 0.6 - 0.3 * luz], [-0.7 + 0.6 * luz, 0.6 - 0.3 * luz]], curve: lerp(-0.45, 0.25, luz), mw: 18 },
      armL: { to: L2([-60, -200], [-48, -262], aperta), hand: 'mitt', front: true }, armR: { to: L2([60, -200], [48, -262], aperta), hand: 'mitt', front: true } };
    s += sentado(o).tudo;
    // a foto entre as mãos (o retrato virado para a câmera, inclinado para ela)
    const fy = 700 + 140 + lerp(-212, -262, aperta), fx = 1000;
    s += retrato(fx, fy, lerp(0.95, 0.85, aperta), lerp(-6, 4, aperta)) + maoLuva(fx - lerp(60, 48, aperta), fy + 10, 1, HOJE) + maoLuva(fx + lerp(60, 48, aperta), fy + 10, 1, HOJE);
    s += lagrima({ ...o, y: o.y + 140 * o.s * o.k }, t, chora);
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(1080, 460, 520, 0.4 * luz, 'jzGlowW')}</g>`;
    return s;
  }
  function scChorando(t) {
    const t0 = at(74), aperta = E.inOut(prog(t, T.guarda - 0.15, T.guarda + 0.45));
    const s = sofa(t, { aperta, luz: 0, chora: 1 });
    const [cx, cy, z] = cmv(t, t0, at(75), [1000, 560, 1.08], [1000, 500, 1.28]);
    return O_(olhar(s, cx, cy, z), { vig: 1.5 });
  }
  function scLuz(t) {
    const t0 = at(75), luz = E.inOut(prog(t, t0, T.proprio)) * 0.8 + 0.2 * E.out(prog(t, T.deus75 - 0.1, T.deus75 + 0.5));
    const chora = 1 - E.inOut(prog(t, T.enxugar, T.lagrima75 + 0.3));
    const s = sofa(t, { aperta: 1, luz, chora });
    const [cx, cy, z] = cmv(t, t0, T1, [1000, 500, 1.28], [1030, 470, 1.42]);
    return O_(olhar(s, cx, cy, z) + clarao(0.1 * pulso(t, T.deus75, 0.9), '#FFF2D0'), { vig: 1.5 - 0.5 * luz });
  }

  const cenas = [
    { a: T0, b: C68, f: scQuem, ref: [[seg(68), 'Apocalipse 21:27']], cut: true },
    { a: C68, b: at(69), f: scLivro, ref: null, cut: true },
    { a: at(69), b: C69, f: scConvite, ref: null, cut: true },
    { a: C69, b: at(70), f: scRio, ref: [[T.quem69, 'Apocalipse 22:17']], cut: true },
    { a: at(70), b: at(72), f: scNuvem, ref: null, cut: true },
    { a: at(72), b: at(73), f: scMorando, ref: [[seg(72), 'Apocalipse 21:3']], cut: true },
    { a: at(73), b: C73, f: scVoz, ref: [[seg(73), 'Apocalipse 21:3-4']], cut: true },
    { a: C73, b: C73b, f: scLagrima, ref: null, cut: true },
    { a: C73b, b: at(74), f: scSemDor, ref: null, cut: true },
    { a: at(74), b: at(75), f: scChorando, ref: null, cut: true },
    { a: at(75), b: T1, f: scLuz, ref: null, cut: true },
  ];
  const som = [
    // 68. a porta e o livro
    [T0 + 0.05, 'whoosh2', 0.3], [T0 + 0.1, 'brisa', 0.25, C68 - T0], [T.entra, 'toque', 0.35],
    [C68, 'whoosh2', 0.3], [C68 + 0.2, 'pergaminho', 0.4], [T.nomes - 0.1, 'escrita', 0.35, T.cordeiro + 0.4 - T.nomes], [T.cordeiro, 'sino_grave', 0.3],
    // 69. a Bíblia e o rio
    [at(69), 'pergaminho', 0.45], [at(69) + 0.4, 'pergaminho', 0.35], [T.ultimo + 0.1, 'toque', 0.4],
    [C69, 'agua', 0.35, at(70) - C69], ...[0, 1, 2, 3].map((i) => [C69 + 0.15 + i * 0.4, 'passos_terra', 0.28]), [T.quiser, 'pano', 0.35],
    [T.beba - 0.3, 'agua', 0.45], [T.beba + 0.25, 'gole', 0.5], [T.agua, 'ceu_abre', 0.3],
    // 70-71. a nuvem do gancho, que some
    [at(70) - 0.1, 'whoosh2', 0.3], [at(70), 'vento_a', 0.2, at(72) - at(70)], [T.nao71, 'sugada', 0.35], [T.nuvem71, 'ceu_abre', 0.4],
    // 72. Deus morando com o povo
    [at(72) - 0.1, 'whoosh2', 0.3], [at(72), 'multidao', 0.15, at(73) - at(72)], [T.povo, 'sino_grave', 0.35],
    // 73. a voz, a lágrima, a lista
    [at(73), 'riser', 0.3], [T.voz, 'sino_grave', 0.4], [T.enxugara, 'brisa', 0.35], [T.lagrima73, 'coracao', 0.35],
    [T.morte, 'toque', 0.32], [T.tristeza, 'toque', 0.32], [T.choro, 'toque', 0.32], [T.dor, 'toque', 0.38],
    // 74-75. o sofá, a foto, a luz
    [at(74) - 0.1, 'whoosh2', 0.25], [at(74), 'brisa', 0.15, at(75) - at(74)], [T.guarda - 0.1, 'pano', 0.4], [T.guarda + 0.2, 'coracao', 0.3],
    [at(75), 'brisa', 0.25, T1 - at(75)], [T.enxugar, 'ceu_abre', 0.3], [T.deus75, 'sino_grave', 0.45],
  ];
  return { cenas, som };
})();
