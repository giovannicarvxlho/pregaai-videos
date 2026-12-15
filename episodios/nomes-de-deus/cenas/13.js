// Bloco 13: o fim (parte 12 do roteiro, frases 109 a 113). De LIMITES[12] a LIMITES[13]; a tela final não entra aqui
// (o montar.cjs a acrescenta).
// Planos: a volta para o gancho (o deserto à noite, a fonte acesa e Hagar sentada); as sete marcas, seis acesas e a
// sétima tracejada; em película, a sarça com Moisés de costas ("não foi quem falou com a sarça") e Abraão subindo o
// monte ("nem quem subiu o monte"); Hagar sentada junto da fonte, a luz quente chegando no rosto; a sétima marca acende
// em "o Deus que me vê"; a pessoa de hoje sozinha na sala à noite, sentada no chão (aberto e depois de perto); Hagar na
// mesma posição, no escuro do deserto; a luz quente entra pela janela e a pessoa levanta a cabeça; ela pega o celular;
// o celular de perto: a mensagem enviada com o vídeo e os três pontinhos da resposta (sem teclado e sem dedo); a tela
// muda para o app do PregaAI, com a conversa e o plano montando.
const BLOCO_13 = (() => {
  const A0 = LIMITES[12], A1 = LIMITES[13];
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];

  // ------------------------------------------------------------------ tempos
  const T = {
    volta: pw(109, 'volta'), nao: pw(110, 'não'), sarca: pw(110, 'sarça'), nem: pw(110, 'nem'), monte: pw(110, 'monte'),
    via: pw(111, 'via'), e111: pw(111, 'e'), o2: wtn(111, 'o', 2, -0.04), ve: pw(111, 'vê'),
    se3: wtn(112, 'se', 3, -0.04), ela: pw(112, 'ela'), e112: pw(112, 'e'), deus112: pw(112, 'deus'), via112: pw(112, 'via'),
    manda: pw(113, 'manda'), alguem: pw(113, 'alguém'), invis: pw(113, 'invisível'), e113: pw(113, 'e'), quer: pw(113, 'quer'),
    dia: pw(113, 'dia'), plano: pw(113, 'plano'), medida: pw(113, 'medida'),
  };

  // ------------------------------------------------------------------ o deserto à noite com a luz (o mesmo do gancho, 1.js)
  const LUZ = { x: 1240, y: 760 };
  function noiteLuz(t, o = {}) {
    let s = deserto(t, { hora: 'noite', y: 640, seed: 5, lua: false, tufos: true });
    s += estrelasN(t, { n: 160, yMax: 560, op: 0.9 });
    const pul = o.pulso || 0, ac = o.acesa ?? 1;
    if (ac > 0.01) {
      s += brilho(LUZ.x, LUZ.y - 30, 380 + 80 * pul, (0.75 + 0.2 * pul) * ac, 'jzGlowW') + brilho(LUZ.x, LUZ.y - 30, 160, 0.9 * ac, 'jzGlow');
      s += raiosLuz(t, LUZ.x, -60, (0.55 + 0.3 * pul) * ac, 0.55, 7, 900);
    }
    s += fonte(LUZ.x, LUZ.y, 0.32, t, { brilho: (0.7 + 0.3 * pul) * ac });
    return s;
  }
  // Hagar sentada no chão, de frente, olhando para a luz (à direita)
  function hagarSentada(t, x, y, s, face, o = {}) {
    return sentado({ x, y, s, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: o.tilt || 0, lean: o.lean || 0, face,
      armL: o.armL || { to: [-60, -240], hand: 'mitt', front: true }, armR: o.armR || { to: [64, -240], hand: 'mitt', front: true } }).tudo;
  }

  // ------------------------------------------------------------------ 109. "Agora volta pra pergunta do começo."
  // A imagem do gancho de novo: começa perto da luz e a câmera se afasta até o deserto inteiro, com Hagar de costas.
  function scVolta(t) {
    const p = E.inOut(prog(t, A0, at(110)));
    let s = noiteLuz(t, { pulso: Math.sin(PI * prog(t, T.volta - 0.1, T.volta + 0.8)) });
    const h = costas({ x: LUZ.x - 120, y: LUZ.y + 20, s: 0.2, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, luz: [1, 0.8] });
    s += sil(h.tudo, { op: 0.75, rim: 'pnRimQ', dx: 4, dy: -2 });
    const esc = 1 - prog(t, A0, A0 + 0.3);
    return quadro(olhar(s, lerp(LUZ.x - 40, 1100, p), lerp(680, 600, p), lerp(1.7, 1.08, p)) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.8 * esc)}"/>`, { vig: 1.5 });
  }

  // ------------------------------------------------------------------ 110. "Quem deu um nome a Deus?" / a sarça / o monte
  // As sete marcas: seis acesas, a sétima tracejada, pulsando; a câmera desliza até ela.
  const MK = 1.15, mx = (n) => 960 + (n - 4) * 190 * MK, MY = 470;
  const fundoMarcas = (t) => rect(-600, -500, 3120, 2100, '#14101A') + brilho(960, 470, 1000, 0.22, 'jzGlowW') + estrelasN(t, { n: 90, yMax: 1100, op: 0.5, seed: 77 });
  function aneisTracejados(t, n, k) {
    const gira = t * 18;
    return `<g transform="translate(${f1(mx(n))} ${MY}) rotate(${f1(gira)})"><circle r="${f1(62 * MK)}" fill="none" stroke="#FFE7A8" stroke-width="5" stroke-dasharray="14 12" opacity="${r3(0.35 + 0.5 * k)}"/></g>`;
  }
  function scPergunta(t) {
    const t0 = at(110), pul = 0.5 + 0.5 * Math.sin((t - t0) * 5);
    let s = fundoMarcas(t) + filaNomes(960, MY, MK, 6, { k: clamp(prog(t, t0, t0 + 0.8) * 1.1) });
    s += brilho(mx(7), MY, 200, 0.25 + 0.25 * pul, 'jzGlowW') + aneisTracejados(t, 7, pul);
    const p = E.inOut(prog(t, t0 + 0.3, T.nao));
    return quadro(olhar(s, lerp(960, 1180, p), lerp(500, 480, p), lerp(1.0, 1.25, p)), { vig: 1.4 });
  }
  // película: a sarça acesa e Moisés de costas, com a vara (como no gancho, 1.js)
  function scSarcaMem(t) {
    const t0 = T.nao;
    let s = deserto(t, { hora: 'tarde', y: 560, seed: 9, solX: 500, solY: 300 });
    s += sarca(1240, 790, 0.95, t, { fogo: 1, fala: 0.3 });
    s += costas({ x: 620, y: 1010, s: 0.92, c: MOISES, t, bob: Math.sin(t * 1.4) * 2, luz: [1, 0.8],
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-80, -150] } }).tudo;
    const z = lerp(1.05, 1.2, E.inOut(prog(t, t0, T.nem)));
    return memoria(ND_DEFS + olhar(s, lerp(900, 1000, prog(t, t0, T.nem)), 520, z), t, t0);
  }
  // película: Abraão subindo o monte em silhueta, com a lenha (Gn 22:6)
  function scMonteMem(t) {
    const t0 = T.nem, p = prog(t, t0, at(111));
    let s = ceu('aurora', t, { solX: 1500, solY: 520 }) + montanhas(t, { hora: 'aurora', y: 640, alto: 0.6, seed: 12 });
    s += `<path d="M -600 1200 L -600 900 Q 400 760 1300 520 Q 1600 450 2600 420 L 2600 1200 Z" fill="#6E5A64" ${stk(7)}/>`;
    const x = lerp(700, 860, p), y = 828 - (x - 520) * 0.42;
    const a = fig({ x, y, s: 0.8, c: ABRAAO, t, walk: t * 5.2, lean: -6, armR: { to: [96, -150], hand: 'mitt', front: true }, armL: { to: [-70, -190], prop: naMao(lenhaFeixe(), 0, 0.7), back: true } });
    s += sil(a.tudo, { op: 0.6, rim: 'pnRimQ', dx: 5, dy: -3 });
    return memoria(ND_DEFS + olhar(s, x + 120, y - 230, lerp(1.2, 1.32, p)), t, t0, { semClarao: true });
  }

  // ------------------------------------------------------------------ 111. "Foi a mulher que ninguém via." / "o Deus que me vê"
  // Hagar sentada no deserto à noite, junto da fonte; a câmera chega nela devagar e a luz quente cresce no rosto; ela
  // levanta os olhos para a luz. Depois, as marcas de novo: a sétima acende em "vê".
  const HG = { x: 900, y: 880, s: 0.9 };
  function scHagar(t) {
    const t0 = at(111), ergue = E.inOut(prog(t, T.via - 0.2, T.via + 0.5)), luz = E.inOut(prog(t, t0, T.o2));
    let s = noiteLuz(t, { pulso: 0.4 * luz, acesa: 0.5 + 0.5 * luz });
    s += hagarSentada(t, HG.x, HG.y, HG.s, { blink: piscar(t, 1.3), look: L2([0.2, 0.7], [0.75, -0.35], ergue), brow: [[-0.5, 0.4], [-0.5, 0.4]], lid: 0.25 * (1 - ergue), curve: lerp(-0.3, 0.05, ergue), mw: 22 }, { tilt: lerp(8, -2, ergue) });
    s += brilho(HG.x + 60, HG.y - 160, 320, 0.15 + 0.3 * luz, 'jzGlow');
    // cabeça em y ~ 880 + 126 - 358 = 648
    const z = kf(t, [[t0, 1.15], [T.e111, 1.45], [T.o2, 1.85]]);
    return quadro(olhar(s, lerp(1000, HG.x + 40, E.inOut(prog(t, t0, T.o2))), lerp(620, 690, prog(t, t0, T.o2)), z), { vig: 1.4 });
  }
  function scSetimo(t) {
    const t0 = T.o2, acende = prog(t, T.ve - 0.1, T.ve + 0.5);
    let s = fundoMarcas(t) + filaNomes(960, MY, MK, 6);
    if (acende > 0) s += G(mx(7), MY, EZ.over(clamp(acende * 1.6)), marca(0, 0, 7, MK, clamp(acende)));
    else s += aneisTracejados(t, 7, 0.5 + 0.5 * Math.sin(t * 6)) + `<circle cx="${f1(mx(7))}" cy="${MY}" r="${f1(54 * MK)}" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.6"/>`;
    s += brilho(mx(7), MY, 420, 0.15 + 0.5 * E.out(acende), 'jzGlowW');
    const z = kf(t, [[t0, 1.55], [T.ve - 0.1, 1.7], [T.ve + 0.15, 1.82, E.out], [at(112), 1.86]]);
    return quadro(olhar(s, mx(7) - 120, MY + 40, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 112. a pessoa de hoje, sozinha, à noite
  // A sala à noite (chão a partir de y 820): parede azul-escura, a janela com a noite e a lua, o sofá. luz (0 a 1): a luz
  // quente entra pela janela, num facho que desce até o chão onde a pessoa está.
  function salaNoite(t, luz = 0) {
    let s = rect(-600, -500, 3120, 1400, '#2C3346') + rect(-600, 820, 3120, 800, '#3E322E') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#2E2420" stroke-width="4" opacity="0.6"/>`;
    // a janela: céu noturno, estrelas e a lua; com a luz, o vidro esquenta
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="${mix('#18203A', '#F6C77A', 0.85 * luz)}" ${stk(7)}/>`;
    const r = rng(13);
    for (let i = 0; i < 14; i++) s += `<circle cx="${f1(1300 + r() * 380)}" cy="${f1(180 + r() * 380)}" r="${f1(1.5 + r() * 2)}" fill="#F3EEDC" opacity="${r3((0.4 + 0.4 * Math.sin(t * 2 + i)) * (1 - luz))}"/>`;
    s += `<circle cx="1600" cy="260" r="34" fill="#F3EBD2" opacity="${r3(1 - 0.6 * luz)}"/>`;
    s += `<line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>`;
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#5A3A3A" ${stk(5)}/>`;
    // o sofá (escuro)
    s += `<rect x="360" y="560" width="900" height="200" rx="40" fill="#34485A" ${stk(7)}/><rect x="320" y="660" width="980" height="180" rx="36" fill="#3E5468" ${stk(7)}/>` +
      `<rect x="300" y="600" width="120" height="250" rx="40" fill="#34485A" ${stk(7)}/><rect x="1200" y="600" width="120" height="250" rx="40" fill="#34485A" ${stk(7)}/>`;
    // o facho de luz quente
    if (luz > 0.01) {
      s += `<defs><linearGradient id="nd13Raio" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE2A0" stop-opacity="0.75"/><stop offset="1" stop-color="#FFC970" stop-opacity="0"/></linearGradient></defs>`;
      s += `<path d="M 1280 170 L 1700 580 L 1240 1250 L 560 1250 Z" fill="url(#nd13Raio)" opacity="${r3(luz)}" style="mix-blend-mode:screen"/>`;
      s += brilho(1490, 370, 520, 0.5 * luz, 'jzGlowW') + brilho(860, 900, 520, 0.35 * luz, 'jzGlowW');
    }
    return s;
  }
  // a pessoa sentada no chão, encostada no sofá, abraçando os joelhos. Cabeça em y ~ 940 + 140·s - 398·s.
  const PS = { x: 840, y: 940, s: 0.95 };
  const PCAB = PS.y + (140 - 398) * PS.s;
  function pessoa(t, face, o = {}) {
    return sentado({ x: PS.x, y: PS.y, s: PS.s, c: HOJE, t, k: 1, bob: Math.sin(t * 1.4) * 2, tilt: o.tilt ?? 6, lean: o.lean ?? 4, face,
      armL: o.armL || { to: [-58, -250], hand: 'mitt', front: true }, armR: o.armR || { to: [62, -250], hand: 'mitt', front: true } }).tudo;
  }
  const tristeP = (t, o = {}) => ({ blink: piscar(t, 0.9), look: [0.1, 0.8], brow: [[-0.55, 0.35], [-0.55, 0.35]], lid: 0.35, curve: -0.35, mw: 22, ...o });
  // o celular apagado no chão, ao lado
  const celChao = (op = 1) => OP(op, celular(1080, 930, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#20242C"/>`, 80));
  function scSozinha(t) {
    const t0 = at(112);
    let s = salaNoite(t) + celChao() + pessoa(t, tristeP(t));
    s += tinta('#3A4A70', 0.25);
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, T.se3)));
    return quadro(olhar(s, lerp(1000, 900, prog(t, t0, T.se3)), 560, z), { vig: 1.5 });
  }
  function scNinguem(t) {
    const t0 = T.se3;
    let s = salaNoite(t) + celChao() + pessoa(t, tristeP(t, { look: [lerp(0.1, -0.5, E.inOut(prog(t, t0 + 0.6, t0 + 1.2))), 0.6] }));
    s += tinta('#3A4A70', 0.25);
    const z = lerp(1.9, 2.05, prog(t, t0, T.ela));
    return quadro(olhar(s, PS.x + 10, PCAB + 90 / z + 40, z), { vig: 1.5 });
  }
  // Hagar na mesma posição, no deserto escuro, sem a luz ainda: a câmera se afasta e ela fica pequena
  function scDeserto(t) {
    const t0 = T.ela;
    let s = noiteLuz(t, { acesa: 0 }) + tinta('#2A3050', 0.3);
    s += hagarSentada(t, HG.x, HG.y, HG.s, { blink: piscar(t, 1.3), look: [0.1, 0.8], brow: [[-0.55, 0.35], [-0.55, 0.35]], lid: 0.35, curve: -0.35, mw: 22 }, { tilt: 6, lean: 4, armL: { to: [-58, -240], hand: 'mitt', front: true }, armR: { to: [62, -240], hand: 'mitt', front: true } });
    const p = E.inOut(prog(t, t0, T.e112));
    return quadro(olhar(s, lerp(HG.x + 20, 1000, p), lerp(700, 600, p), lerp(1.7, 1.05, p)), { vig: 1.6 });
  }
  // a luz quente entra pela janela e a pessoa levanta a cabeça para ela
  function scLuzJanela(t) {
    const t0 = T.e112, luz = E.inOut(prog(t, T.e112 + 0.1, T.deus112 + 0.2)), ergue = E.inOut(prog(t, T.deus112 - 0.2, T.via112 + 0.4));
    let s = salaNoite(t, luz) + celChao();
    s += pessoa(t, { blink: piscar(t, 0.9), look: L2([0.1, 0.8], [0.8, -0.6], ergue), brow: [[lerp(-0.55, -0.3, ergue), lerp(0.35, 0.6, ergue)], [lerp(-0.55, -0.3, ergue), lerp(0.35, 0.6, ergue)]], lid: lerp(0.35, 0, ergue), curve: lerp(-0.35, 0.1, ergue), mw: 22, wide: 0.15 * ergue },
      { tilt: lerp(6, -6, ergue), lean: lerp(4, -2, ergue) });
    s += tinta('#3A4A70', 0.25 * (1 - luz));
    const z = kf(t, [[t0, 1.75], [T.deus112, 1.35, E.inOut], [at(113), 1.25]]);
    return quadro(olhar(s, lerp(PS.x + 20, PS.x + 240, E.inOut(prog(t, t0, T.deus112))), lerp(PCAB + 90, PCAB + 60, prog(t, t0, at(113))), z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 113. manda pra alguém / o app
  // Na luz quente, a pessoa sorri de leve e pega o celular do chão.
  const celMao = (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`, -8);
  function scPega(t) {
    const t0 = at(113), pega = E.inOut(prog(t, t0 + 0.3, t0 + 1.0)), olha = E.inOut(prog(t, t0 + 0.9, t0 + 1.3));
    let s = salaNoite(t, 1);
    if (pega < 0.5) s += celChao();
    s += pessoa(t, { blink: piscar(t, 0.4), look: L2([0.8, -0.6], [0.35, 0.75], Math.max(olha, 1 - E.inOut(prog(t, t0, t0 + 0.3)) * 0)), brow: [[-0.25, 0.4], [-0.25, 0.4]], curve: 0.4, mw: 22, lid: 0.1 },
      { tilt: -2, lean: 2, armR: { to: pega < 0.5 ? L2([62, -250], [190, -130], pega * 2) : L2([190, -130], [80, -190], pega * 2 - 1), hand: 'mitt', front: true, prop: pega >= 0.5 ? celMao : null } });
    const z = lerp(1.3, 1.5, E.inOut(prog(t, t0, T.manda)));
    return quadro(olhar(s, lerp(PS.x + 140, PS.x + 60, prog(t, t0, T.manda)), PCAB + 120, z), { vig: 1.2 });
  }
  // O celular de perto, nas duas mãos (como no bloco 7): primeiro a conversa com alguém (a mensagem com o vídeo é
  // enviada e aparecem os três pontinhos da resposta), depois a tela passa para o app do PregaAI.
  const AZ = C.b500, CINZA = '#ECE8E0', TINTA = C.ink;
  function maoCelular(t, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return g;
  }
  function pontinhos(t, x, y, lado) {
    const cor = lado === 'eu' ? '#DCEBFA' : CINZA, pt = lado === 'eu' ? AZ : '#9A948A';
    return `<rect x="${x}" y="${y}" width="34" height="18" rx="9" fill="${cor}"/>` + [0, 1, 2].map((i) => `<circle cx="${x + 9 + i * 8}" cy="${f1(y + 9 - 2.5 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="2.6" fill="${pt}"/>`).join('');
  }
  function bolhaApp(y, linhas, lado, p) {
    if (p <= 0) return '';
    const fs = 8.6, w = Math.min(100, 14 + Math.max(...linhas.map((l) => l.length)) * fs * 0.53), h = 10 + linhas.length * (fs + 3), x = lado === 'eu' ? 58 - w : -58, k = EZ.over(clamp(p));
    let g = `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="${lado === 'eu' ? AZ : CINZA}"/>`;
    linhas.forEach((l, i) => { g += `<text x="${f1(x + 7)}" y="${f1(y + 4 + fs + i * (fs + 3))}" font-family="Geist" font-weight="600" font-size="${fs}" fill="${lado === 'eu' ? '#FFFFFF' : TINTA}">${l}</text>`; });
    const ox = lado === 'eu' ? x + w : x, oy = y + h;
    return `<g opacity="${r3(Math.min(1, p * 3))}" transform="translate(${f1(ox)} ${f1(oy + (1 - k) * 8)}) scale(${r3(0.6 + 0.4 * k)}) translate(${f1(-ox)} ${f1(-oy)})">${g}</g>`;
  }
  // a conversa com alguém: o cabeçalho com o contato (um círculo e duas linhas, sem nome), o vídeo enviado (a miniatura
  // do deserto à noite com a luz, e o sinal de play), a frase e os três pontinhos de quem vai responder
  const TC = { envia: pw(113, 'alguém') - 0.1, frase: pw(113, 'anda'), resp: pw(113, 'invisível') - 0.1 };
  function telaConversa(t) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    g += `<circle cx="-46" cy="-110" r="9" fill="#C9A06A"/><circle cx="-46" cy="-113" r="3.5" fill="#F8F6F1"/><path d="M -52 -104 q 6 -6 12 0" fill="#F8F6F1"/>`;
    g += `<rect x="-32" y="-116" width="40" height="5" rx="2.5" fill="#3A3A44"/><rect x="-32" y="-107" width="24" height="4" rx="2" fill="#B9B2A6"/>`;
    g += `<line x1="-64" y1="-96" x2="64" y2="-96" stroke="#E2DDD4" stroke-width="1.5"/>`;
    // o vídeo enviado
    const pv = prog(t, TC.envia, TC.envia + 0.35);
    if (pv > 0) {
      const k = EZ.over(clamp(pv)), x = 2, y = -84, w = 56, h = 76;
      let v = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${AZ}"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="5" fill="#1C2238"/>`;
      v += `<circle cx="${x + w / 2 + 6}" cy="${y + h - 24}" r="12" fill="#FFE2A0" opacity="0.55"/><circle cx="${x + w / 2 + 6}" cy="${y + h - 24}" r="4.5" fill="#FFF6D6"/>`;
      v += `<path d="M ${x + 3} ${y + h - 15} Q ${x + w / 2} ${y + h - 22} ${x + w - 3} ${y + h - 14} L ${x + w - 3} ${y + h - 8} Q ${x + w - 3} ${y + h - 3} ${x + w - 8} ${y + h - 3} L ${x + 8} ${y + h - 3} Q ${x + 3} ${y + h - 3} ${x + 3} ${y + h - 8} Z" fill="#3A2E3A"/>`;
      v += `<circle cx="${x + w / 2}" cy="${y + 28}" r="11" fill="#FFFFFF" opacity="0.9"/><path d="M ${x + w / 2 - 3.5} ${y + 22} L ${x + w / 2 + 6} ${y + 28} L ${x + w / 2 - 3.5} ${y + 34} Z" fill="${AZ}"/>`;
      const ox = x + w, oy = y + h;
      g += `<g opacity="${r3(Math.min(1, pv * 3))}" transform="translate(${ox} ${f1(oy + (1 - k) * 8)}) scale(${r3(0.6 + 0.4 * k)}) translate(${-ox} ${-oy})">${v}</g>`;
    }
    if (t > TC.frase - 0.5 && t < TC.frase) g += pontinhos(t, 24, -2, 'eu');
    g += bolhaApp(-2, ['Lembrei de você.'], 'eu', prog(t, TC.frase, TC.frase + 0.35));
    const ck = prog(t, TC.frase + 0.4, TC.frase + 0.6);
    if (ck > 0) g += `<path d="M 40 24 l 3 3 l 6 -7 M 46 24 l 3 3 l 6 -7" stroke="${AZ}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="${r3(ck)}"/>`;
    if (t > TC.resp) g += pontinhos(t, -58, 34, 'app');
    return g;
  }
  // a tela do app (a mesma do bloco 7): o peixe e o nome; a pergunta do app, a resposta e o plano montando
  const TA = { app: T.quer, eu: T.dia + 0.1, plano: T.plano };
  function telaApp(t) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    g += `<svg x="-54" y="-120" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(AZ, C.paper)}</svg><svg x="-16" y="-117" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(TINTA)}</svg>`;
    g += `<line x1="-64" y1="-98" x2="64" y2="-98" stroke="#E2DDD4" stroke-width="1.5"/>`;
    if (t > TA.app - 0.6 && t < TA.app) g += pontinhos(t, -58, -90, 'app');
    g += bolhaApp(-90, ['Quanto tempo você', 'tem por dia?'], 'app', prog(t, TA.app, TA.app + 0.35));
    if (t > TA.eu - 0.6 && t < TA.eu) g += pontinhos(t, 24, -58, 'eu');
    g += bolhaApp(-58, ['15 minutos.'], 'eu', prog(t, TA.eu, TA.eu + 0.35));
    const tp = prog(t, TA.plano, TA.plano + 0.4);
    if (tp > 0) {
      g += `<g opacity="${r3(E.out(tp))}"><text x="-56" y="-24" font-family="Geist" font-weight="800" font-size="12" fill="${TINTA}">Seu plano</text></g>`;
      for (let i = 0; i < 4; i++) {
        const k = E.out(prog(t, TA.plano + 0.25 + i * 0.3, TA.plano + 0.55 + i * 0.3)), y = -14 + i * 33, ok = prog(t, TA.plano + 0.75 + i * 0.3, TA.plano + 0.9 + i * 0.3);
        if (k <= 0) continue;
        g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="27" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
          `<circle cx="-41" cy="${y + 13.5}" r="8" fill="${ok > 0.5 ? AZ : '#FFFFFF'}" stroke="${AZ}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -45 ${y + 13.5} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
          `<text x="-27" y="${y + 12}" font-family="Geist" font-weight="700" font-size="8" fill="${AZ}">Dia ${i + 1}</text><rect x="-27" y="${y + 16}" width="${44 + (i % 3) * 12}" height="4.5" rx="2.2" fill="#B9B2A6"/></g>`;
      }
    }
    return g;
  }
  // a troca de tela: a conversa desliza para a esquerda e o app entra pela direita (recortado na tela)
  function telaTroca(t) {
    const p = E.inOut(prog(t, T.e113 - 0.05, T.e113 + 0.35));
    if (p <= 0) return telaConversa(t);
    if (p >= 1) return telaApp(t);
    const id = 'nd13Tl' + (UID++);
    return `<clipPath id="${id}"><rect x="-64" y="-128" width="128" height="256" rx="10"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${f1(-128 * p)} 0)">${telaConversa(t)}</g><g transform="translate(${f1(128 * (1 - p))} 0)">${telaApp(t)}</g></g>`;
  }
  const fundoQuente = () => rect(-600, -500, 3120, 2100, '#3A2E2A') + brilho(1500, 200, 1100, 0.45, 'jzGlowW') + brilho(960, 520, 900, 0.25, 'jzGlowW');
  function scCelular(t) {
    const t0 = T.manda, bate = Math.max(0, 1 - Math.abs(t - T.plano - 0.1) / 0.25), troca = Math.sin(PI * prog(t, T.e113 - 0.1, T.e113 + 0.4));
    const s = fundoQuente() + maoCelular(t, telaTroca(t));
    const z = kf(t, [[t0, 1.08], [T.e113, 1.0], [T.plano, 1.05], [A1, 1.09]]) + 0.025 * bate - 0.02 * troca;
    return quadro(olhar(s, 960, 480, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ sons
  const som = [
    [A0, 'whoosh2', 0.35], [A0 + 0.1, 'vento_a', 0.3, at(110) - A0],
    [at(110), 'sino_grave', 0.3], [T.nao, 'projetor', 0.3, at(111) - T.nao], [T.nao + 0.1, 'fogo', 0.25, T.nem - T.nao], [T.nem, 'passos_terra', 0.2, at(111) - T.nem],
    [at(111), 'vento_a', 0.25, T.o2 - at(111)], [T.via, 'agua', 0.2, T.o2 - T.via],
    [T.ve - 0.6, 'riser', 0.3], [T.ve + 0.05, 'carimbo', 0.45], [T.ve + 0.05, 'ceu_abre', 0.4],
    [at(112), 'grilos', 0.25, T.ela - at(112)], [T.ela, 'vento_a', 0.3, T.e112 - T.ela],
    [T.e112, 'grilos', 0.2, at(113) - T.e112], [T.e112 + 0.1, 'ceu_abre', 0.45], [T.deus112, 'sino_grave', 0.25],
    [at(113), 'brisa', 0.2, T.manda - at(113)], [at(113) + 0.6, 'pano', 0.2],
    [TC.envia, 'whoosh2', 0.25], [TC.frase, 'toque', 0.3], [TC.resp, 'notificacao', 0.35],
    [T.e113, 'whoosh2', 0.25], [TA.app, 'toque', 0.3], [TA.eu, 'toque', 0.3], [TA.plano, 'notificacao', 0.35],
    ...[0, 1, 2, 3].map((i) => [TA.plano + 0.8 + i * 0.3, 'toque', 0.2]),
  ];

  return { som, cenas: [
    { a: A0, b: at(110), f: scVolta, ref: [[A0, 'Gênesis 16:13']], cut: true, dark: true },
    { a: at(110), b: T.nao, f: scPergunta, ref: null, cut: true, dark: true },
    { a: T.nao, b: T.nem, f: scSarcaMem, ref: [[T.nao, 'Êxodo 3:2']], cut: true, dark: true },
    { a: T.nem, b: at(111), f: scMonteMem, ref: [[T.nem, 'Gênesis 22:6']], cut: true, dark: true },
    { a: at(111), b: T.o2, f: scHagar, ref: [[at(111), 'Gênesis 16:13']], cut: true, dark: true },
    { a: T.o2, b: at(112), f: scSetimo, ref: null, cut: true, dark: true },
    { a: at(112), b: T.se3, f: scSozinha, ref: null, cut: true, dark: true },
    { a: T.se3, b: T.ela, f: scNinguem, ref: null, cut: true, dark: true },
    { a: T.ela, b: T.e112, f: scDeserto, ref: null, cut: true, dark: true },
    { a: T.e112, b: at(113), f: scLuzJanela, ref: null, cut: true, dark: true },
    { a: at(113), b: T.manda, f: scPega, ref: null, cut: true, dark: true },
    { a: T.manda, b: A1, f: scCelular, ref: null, cut: true, dark: true },
  ] };
})();
