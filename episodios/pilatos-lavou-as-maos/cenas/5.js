// Bloco 5: a 2ª tentativa, "outro juiz" (frases 32 a 41; Lucas 23:5-12). Planos: os acusadores insistindo na praça;
// o sacerdote que fala, de perto; Pilatos ouvindo no estrado; "Galileia." (empurrão no rosto, os olhos se abrem); o meio
// sorriso de quem viu uma saída; o mapa (a Galileia acende, o selo de Herodes nela, que desce até Jerusalém); o cartão
// da 2ª tentativa; os soldados levando Jesus pela rua; o salão de Herodes (alegre, inclinado no trono, esperando um
// milagre); as perguntas e o silêncio (campo e contracampo, cada vez mais perto); a zombaria e o manto esplêndido; Jesus
// mandado de volta; o rolo de Lucas e os dois inimigos que viram amigos; Jesus voltando pela praça e o rosto de Pilatos.
const BLOCO_5 = (() => {
  // ================================================================ utilidades
  const V = olhar;
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const escurece = (op, cor = '#000') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const F = (o) => fig(o).tudo;
  // rostos
  const calmoJ = (t, seed, o = {}) => ({ blink: piscar(t, seed), curve: 0.05, lid: 0.22, look: [0, 0.35], mw: 22, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.7 * k, 0.15], [0.7 * k, 0.15]], curve: -0.45 * k, lid: 0.15, ...o });
  const riso = (t, seed, abre = 0.6, o = {}) => ({ blink: 0, eyes: 'feliz', curve: 0.8, open: abre, mw: 30, brow: [[-0.2, 0.5], [-0.2, 0.5]], ...o });
  // ciclo de passo para quem anda (fase)
  const passo = (t, v = 7.5, f0 = 0) => t * v + f0;

  // ================================================================ tempos
  const T = {
    a0: LIMITES[4], fala: pw(32, 'Ele', -0.12), ouve: pw(32, 'Começou', -0.2), gal: at(33), saida: at(34), mapa: at(35),
    t2: at(36), rua: pw(36, 'mandar', -0.22), salao: at(37), perto: pw(37, 'Fazia', -0.1), perg: at(38),
    j1: pw(38, 'atrás', -0.08), h2: pw(38, 'de', 0.12), j2: pw(38, 'Jesus', -0.18), zomba: at(39), manto: pw(39, 'vestiram', -0.2),
    volta: pw(39, 'mandaram', -0.2), lucas: at(40), bustos: pw(40, 'Herodes', -0.22), praca: at(41), cai: pw(41, 'pras', -0.12), fim: LIMITES[5],
  };
  const tGal = pw(33, 'Galileia'), tSai = pw(34, 'saída'), tViu = pw(34, 'viu');
  const tMG = pw(35, 'Galileia'), tMH = pw(35, 'Herodes'), tMEst = pw(35, 'estava'), tMJ = pw(35, 'Jerusalém');
  const tMil = pw(37, 'milagre'), tInim = pw(40, 'inimigos'), tVir = pw(40, 'viraram'), tAmi = pw(40, 'amigos');
  const tLanca = pw(39, 'Jesus') + 0.1, tPousa = pw(39, 'esplêndido') + 0.1; // o manto voa e pousa nos ombros
  const tMaos = pw(41, 'mãos');

  // ================================================================ peças deste bloco
  // o Pretório com Pilatos no estrado (e o que mais estiver lá); o: hora, pil (opções do fig de Pilatos)
  const PIL = { x: 960, y: PRET.ESTRADO, s: 0.5 };
  const pilEstrado = (t, o = {}) => F({ ...PIL, c: PILATOS, t, ...o, face: { blink: piscar(t, 0.3), ...(o.face || {}) } });
  // um selo redondo com o rosto do personagem (o dourado do canal em volta). face, crown, flip
  function selo(c, x, y, r, t, o = {}) {
    const id = 'pl5Se' + (UID++), s = (0.56 * r) / 100;
    const L = fig({ x: 0, y: 0.1 * r + 398 * s, s, c, t, noShadow: true, crown: o.crown, flip: o.flip, face: o.face || {} });
    return G(x, y, o.k ?? 1, `<circle r="${f1(r + 12)}" fill="#000" opacity="0.28" transform="translate(6 10)"/><circle r="${f1(r + 10)}" fill="url(#jzGold)" ${stk(6)}/>` +
      `<clipPath id="${id}"><circle r="${f1(r)}"/></clipPath><circle r="${f1(r)}" fill="${o.fundo || '#5B3F7A'}"/><g clip-path="url(#${id})">${L.tudo}</g><circle r="${f1(r)}" fill="none" ${stk(6)}/>`);
  }
  // rua estreita de Jerusalém: casas de pedra com portas e janelas, chão de terra batida (pés em y 900)
  function rua(t) {
    const id = 'pl5Ru' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CCBF3"/><stop offset="1" stop-color="#F2EEE4"/></linearGradient><rect x="-800" y="-600" width="4200" height="1200" fill="url(#${id})"/>`;
    s += cloud(((200 + t * 9) % 3200) - 400, 60, 0.7, '#FFFFFF', '#E3E7EE');
    const R = rng(55);
    for (let x = -700; x < 3400;) {
      const w = 260 + R() * 220, h = 380 + R() * 220, top = 900 - h, cor = ['#E6D3B4', '#DCC5A2', '#EAD9BF'][Math.floor(R() * 3)];
      s += `<rect x="${f1(x)}" y="${f1(top)}" width="${f1(w)}" height="${f1(h + 10)}" fill="${cor}" ${stk(6)}/><rect x="${f1(x - 8)}" y="${f1(top - 16)}" width="${f1(w + 16)}" height="22" rx="4" fill="${shade(cor, 0.9)}" ${stk(5)}/>`;
      s += `<rect x="${f1(x + w - 40)}" y="${f1(top + 4)}" width="34" height="${f1(h)}" fill="#000" opacity="0.08"/>`;
      if (R() < 0.7) { const dx = x + w * (0.25 + R() * 0.3); s += `<path d="M ${f1(dx)} 900 L ${f1(dx)} 740 Q ${f1(dx + 50)} 690 ${f1(dx + 100)} 740 L ${f1(dx + 100)} 900 Z" fill="#4A3426" ${stk(5)}/>`; }
      if (h > 460) s += `<rect x="${f1(x + w * 0.6)}" y="${f1(top + 70)}" width="46" height="56" rx="8" fill="#5A4030" ${stk(4.5)}/>`;
      x += w + 6;
    }
    s += `<rect x="-800" y="896" width="4200" height="700" fill="#D2B488"/><line x1="-800" y1="898" x2="3400" y2="898" ${stk(5)}/>`;
    for (let i = 0; i < 26; i++) s += `<path d="M ${-700 + i * 160} ${960 + (i % 3) * 70} q 40 -8 80 0" fill="none" stroke="#B8986C" stroke-width="5" stroke-linecap="round"/>`;
    return s;
  }
  // o salão de Herodes: parede roxa com faixas douradas, colunas, cortinas, lamparinas em pé e o trono (o assento em
  // TR.y; o rei senta com sentado({ x: TR.x, y: TR.y, s: TR.s }))
  const TR = { x: 1240, y: 760, s: 0.74 };
  function salao(t) {
    const id = 'pl5Sa' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E1C40"/><stop offset="1" stop-color="#4A2F66"/></linearGradient><rect x="-800" y="-600" width="3600" height="1600" fill="url(#${id})"/>`;
    s += `<g opacity="0.45">${muro(-800, -600, 2800, 900, { base: '#4A2F66', line: '#2A1A3A' }, 8, 110)}</g>`;
    s += `<rect x="-800" y="120" width="3600" height="26" fill="url(#jzGold)" ${stk(5)}/><rect x="-800" y="660" width="3600" height="20" fill="url(#jzGold)" ${stk(5)}/>`;
    for (let i = 0; i < 18; i++) s += `<circle cx="${-760 + i * 200}" cy="133" r="7" fill="#8E2F45"/>`;
    s += brilho(TR.x, 420, 760, 0.5);
    // cortinas e colunas
    s += cortinaV(-140, 150, 260, 620, t, '#7A2A44', 1) + cortinaV(2040, 150, 260, 620, t + 0.8, '#7A2A44', -1);
    [180, 2120].forEach((x) => { s += `<rect x="${x - 60}" y="-300" width="120" height="1200" fill="#6A4A86" ${stk(6)}/><rect x="${x + 22}" y="-296" width="34" height="1192" fill="#000" opacity="0.18"/><rect x="${x - 76}" y="840" width="152" height="40" rx="6" fill="url(#jzGold)" ${stk(5)}/>`; });
    // lamparinas em pé
    [[330, 640], [1960, 640]].forEach(([x, y]) => { s += `<path d="M ${x} ${y} L ${x} 890 M ${x - 46} 890 L ${x} 850 L ${x + 46} 890" fill="none" ${stk(14)}/><path d="M ${x} ${y} L ${x} 890 M ${x - 46} 890 L ${x} 850 L ${x + 46} 890" fill="none" stroke="#C99A3A" stroke-width="7" stroke-linecap="round"/>` + lamparina(x - 30, y, 0.8, t + x); });
    // o trono: encosto alto dourado com almofada vinho, degrau
    const x = TR.x;
    s += `<rect x="${x - 230}" y="880" width="460" height="44" rx="8" fill="#6A4A86" ${stk(6)}/>`;
    s += `<path d="M ${x - 170} 860 L ${x - 170} 330 Q ${x - 170} 250 ${x} 230 Q ${x + 170} 250 ${x + 170} 330 L ${x + 170} 860 Z" fill="url(#jzGold)" ${stk(7)}/>`;
    s += `<path d="M ${x - 130} 760 L ${x - 130} 350 Q ${x - 130} 290 ${x} 276 Q ${x + 130} 290 ${x + 130} 350 L ${x + 130} 760 Z" fill="#8E2F45" ${stk(6)}/><path d="M ${x - 104} 360 Q ${x} 300 ${x + 104} 360" fill="none" stroke="#C0566A" stroke-width="8" stroke-linecap="round" opacity="0.7"/>`;
    s += `<circle cx="${x}" cy="226" r="22" fill="#BB515E" ${stk(5)}/><rect x="${x - 196}" y="${TR.y - 6}" width="392" height="48" rx="14" fill="#C99A3A" ${stk(6)}/><rect x="${x - 200}" y="${TR.y + 36}" width="46" height="${878 - TR.y - 36}" fill="#C99A3A" ${stk(6)}/><rect x="${x + 154}" y="${TR.y + 36}" width="46" height="${878 - TR.y - 36}" fill="#C99A3A" ${stk(6)}/>`;
    // piso de mármore escuro com linhas douradas
    s += `<rect x="-800" y="920" width="3600" height="700" fill="#3A2448"/><line x1="-800" y1="920" x2="2800" y2="920" ${stk(5)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${1040 + i * 180}" y1="920" x2="${1040 + i * 460}" y2="1600" stroke="#C99A3A" stroke-width="3" opacity="0.45"/>`;
    [990, 1090, 1240].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2800" y2="${y}" stroke="#C99A3A" stroke-width="3" opacity="0.45"/>`; });
    s += ciscos(t, 300, 100, 1800, 700, 14, 21);
    return s;
  }
  // Herodes no trono. o: face, lean, armL, armR (to), k (sentado)
  function herodesTrono(t, o = {}) {
    const L = sentado({ x: TR.x, y: TR.y, s: TR.s, c: HERODES, t, crown: true, lean: o.lean || 0, tilt: o.tilt || 0, hx: o.hx || 0, bob: o.bob || 0,
      face: o.face || {}, armL: o.armL || { to: [-118, -150], hand: 'mitt' }, armR: o.armR || { to: [118, -150], hand: 'mitt' } });
    return L.tudo;
  }
  // o manto esplêndido (o mesmo desenho do cloak do fig) no espaço do boneco, voando: k 0 (na mão de quem joga) a 1
  // (pousado nos ombros); a partir de 1, o JESUS_MANTO desenha o manto
  function mantoVoando(k, t, de) {
    // de: onde está a ponta de cima do manto (o meio da gola) no começo, no espaço do boneco; no fim, a gola em (0, -320)
    const p = E.inOut(clamp(k)), x = lerp(de[0], 0, p), y = lerp(de[1], -320, p) - 160 * Math.sin(PI * p), rot = lerp(-50, 0, p), sc = lerp(0.5, 1, p);
    const fl = Math.sin(t * 22) * 18 * (1 - p);
    const d = `M -96 -320 C -150 -260 ${f1(-176 + fl)} -160 ${f1(-156 + fl * 1.5)} -66 L ${f1(150 + fl * 1.5)} -66 C ${f1(172 + fl)} -160 150 -260 96 -320 Z`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(sc)}) translate(0 320)"><path d="${d}" fill="${JESUS_MANTO.cloak}" ${stk(6.5)}/><path d="M -60 -300 C -90 -220 -100 -150 -90 -72" fill="none" stroke="${shade(JESUS_MANTO.cloak, 0.78)}" stroke-width="6" stroke-linecap="round"/><path d="M ${f1(-156 + fl * 1.5)} -72 L ${f1(150 + fl * 1.5)} -72" stroke="#E4B750" stroke-width="12" stroke-linecap="round"/></g>`;
  }
  // Jesus com o manto esplêndido (Lucas 23:11): o JESUS_MANTO, com uma barra dourada no manto (o manto do comum é
  // quase da cor da túnica e some no quadro). o: as do jesusPreso. Devolve o svg inteiro.
  const BARRA = 'M -150 -214 C -168 -150 -162 -96 -156 -66 L 150 -66 C 160 -110 162 -160 146 -214';
  function jesusManto(o) {
    const L = jesusPreso({ ...o, c: JESUS_MANTO }), s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    const barra = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx)} ${r3(s)}) translate(0 ${f1(bob)})"><path d="${BARRA}" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${BARRA}" fill="none" stroke="#E4B750" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return L.sombra + L.tras + barra + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL + L.bracoR;
  }
  // os dois rostos (Lucas 23:12): grandes, de frente um para o outro, no escuro quente
  function fundoQuente(t) {
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>`;
    const r = rng(77);
    for (let i = 0; i < 36; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - (t * 10 * r()) % 200)}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.22 * k)}"/>`; }
    return s;
  }

  // ================================================================ cenas
  // 1. os acusadores insistem (Lucas 23:5): a praça, quatro sacerdotes apontando para o estrado, Pilatos lá em cima
  const SAC = [[300, 1030, 0.66, 0], [560, 1080, 0.7, 1], [1420, 1070, 0.68, 2], [1660, 1030, 0.64, 3]];
  function sacerdotesPraca(t, aponta = 1, fala = -1) {
    let s = '';
    SAC.forEach(([x, y, k, i], j) => {
      const dir = x < 960 ? 1 : -1, ph = t * 6.5 + j * 1.7, sobe = aponta * (0.5 + 0.5 * Math.sin(ph));
      const open = j === fala ? falaEntre(t, seg(32), fim(32)) : 0;
      s += F({ x, y, s: k, c: SACERDOTE(i), t, flip: dir < 0, lean: -3 * dir * 0, bob: -6 * sobe,
        face: bravo(t, j + 1, 1, { look: [0.7, -0.75], open, mw: 24 }),
        armR: { to: [lerp(150, 196, sobe), lerp(-330, -440, sobe)], hand: 'point' }, armL: { to: [-112, -150 - 30 * sobe], hand: 'fist' } });
    });
    return s;
  }
  function scAcusam(t) {
    const t0 = T.a0, p = prog(t, t0, T.fala);
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += pilEstrado(t, { face: { look: [-0.2, 0.75], lid: 0.35, curve: -0.25, brow: [[0.15, 0], [0.15, 0]] }, armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    w += sacerdotesPraca(t, 1, -1);
    const z = lerp(1.0, 1.1, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.35)));
    return out(V(w, 960, lerp(640, 610, p), z), { vig: 1 });
  }
  // 2. o sacerdote que fala, de perto, de baixo para cima; outros dois atrás concordando
  function scSacerdote(t) {
    const t0 = T.fala, p = prog(t, t0, T.ouve);
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 960, 420, 1.5));
    let w = '';
    w += F({ x: 1360, y: 1080, s: 0.95, c: SACERDOTE(2), t, flip: true, bob: Math.sin(t * 5) * 4, tilt: Math.sin(t * 5.5) * 3, face: bravo(t, 2, 0.8, { look: [0.6, -0.3] }) });
    w += F({ x: 1680, y: 1110, s: 0.95, c: SACERDOTE(3), t, flip: true, bob: Math.sin(t * 5 + 1) * 4, tilt: Math.sin(t * 6 + 1) * 3, face: bravo(t, 3, 0.8, { look: [0.6, -0.4] }) });
    const v = falaEntre(t, pw(32, 'Ele'), fim(32)), g = Math.sin(t * 6.2);
    w += F({ x: 820, y: 1320, s: 1.5, c: SACERDOTE(0), t, lean: 2 + 2 * g, tilt: -4 + 3 * g, bob: Math.sin(t * 6) * 4,
      face: bravo(t, 0, 1.1, { look: [0.75, -0.55], open: v, mw: 26, blink: 0 }),
      armR: { to: [lerp(170, 205, 0.5 + 0.5 * g), lerp(-350, -420, 0.5 + 0.5 * g)], hand: 'point' }, armL: { to: [-30, -236 + 14 * g], hand: 'fist', front: true } });
    const z = lerp(1.0, 1.12, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(bg + V(w, 980, lerp(560, 600, p), z), { vig: 1.2 });
  }
  // 3. Pilatos ouvindo, de baixo: enfadado; em "Galileia", os olhos correm para os sacerdotes
  function scOuve(t) {
    const t0 = T.ouve, p = prog(t, t0, T.gal), tg = pw(32, 'Galileia');
    const pega = E.inOut(prog(t, tg - 0.05, tg + 0.35));
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += pilEstrado(t, { tilt: lerp(-4, 2, pega), face: { look: [lerp(0.5, -0.35, pega), lerp(-0.2, 0.7, pega)], lid: lerp(0.45, 0.1, pega), curve: -0.25, mw: 22, brow: [[lerp(0.2, -0.1, pega), lerp(0, 0.35, pega)], [0.2, 0]] },
      armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    const z = lerp(2.0, 2.3, E.inOut(p));
    return out(V(w, 960, lerp(470, 450, p), z), { vig: 1.1 });
  }
  // 4. "Galileia.": empurrão rápido no rosto; os olhos se abrem e ficam
  function pilatosPerto(t, P, face, o = {}) {
    return F({ ...P, c: PILATOS, t, noShadow: true, tilt: o.tilt || 0, hx: o.hx || 0, bob: o.bob || 0, flip: o.flip, face, armL: { to: [-110, -160], hand: 'mitt' }, armR: { to: [110, -160], hand: 'mitt' } });
  }
  function scGalileia(t) {
    const t0 = T.gal, ab = EZ.snap(prog(t, tGal - 0.04, tGal + 0.16));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 960, 380, 2.2), 'jzBlur16') + escurece(0.15);
    const face = { look: [lerp(-0.4, 0, ab), lerp(0.6, 0, ab)], wide: 0.75 * ab, lid: 0.35 * (1 - ab), curve: -0.2, mw: 20, blink: 0, brow: [[-0.2 * ab, 0.8 * ab], [-0.2 * ab, 0.8 * ab]] };
    const w = pilatosPerto(t, { x: 960, y: 1520, s: 2.3 }, face, { tilt: -2 });
    const z = 1.0 + 0.28 * EZ.snap(prog(t, tGal - 0.1, tGal + 0.18)) + 0.03 * prog(t, tGal + 0.2, T.saida);
    const [sx, sy] = tremor(t, tGal + 0.04, 7, 0.25);
    return out(bg + V(w, 960, 560, z, sx, sy), { vig: 1.3 });
  }
  // 5. a saída: de três quartos, uma luz quente passa pelo rosto e nasce o meio sorriso
  function scSaida(t) {
    const t0 = T.saida, p = prog(t, t0, T.mapa), luz = E.inOut(prog(t, tViu - 0.2, tSai + 0.3)), sm = E.inOut(prog(t, tSai - 0.25, tSai + 0.35));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 700, 380, 2.0), 'jzBlur16') + escurece(0.3 - 0.12 * luz, '#1A1020');
    const face = { look: [lerp(-0.2, -0.75, luz), lerp(0.2, -0.1, luz)], wide: 0.2 * (1 - sm), lid: 0.32 * sm, smirk: 0.85 * sm, curve: 0.15 + 0.2 * sm, mw: 22, blink: piscar(t, 0.9),
      brow: [[-0.1, 0.2 + 0.3 * sm], [0.45 * sm, 0.1]] };
    let w = pilatosPerto(t, { x: 1150, y: 1500, s: 2.05 }, face, { tilt: lerp(0, -6, sm), hx: -10 * sm });
    // a luz que passa: um brilho quente que atravessa da esquerda para o rosto e fica
    const lx = lerp(600, 1060, luz);
    w += brilho(lx, 640, 520, 0.55 * luz) + `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#FFC870" opacity="${r3(0.12 * luz)}" style="mix-blend-mode:soft-light"/>`;
    const z = lerp(1.04, 1.16, E.inOut(p));
    return out(bg + V(w, lerp(1080, 1120, p), 560, z), { vig: 1.4 });
  }
  // 6. o mapa (Lucas 23:6-7): a Galileia acende, o selo de Herodes aparece nela e desce até Jerusalém
  function scMapa(t) {
    const t0 = T.mapa, dk = EZ.over(prog(t, tMG - 0.05, tMG + 0.4)), ks = pp(t, tMH - 0.05, 0.4), anda = E.inOut(prog(t, tMEst - 0.1, tMJ + 0.35)), pino = prog(t, tMJ - 0.1, tMJ + 0.3);
    let w = fundoMesa(t, 0.8) + mapaTerra(t, { destaque: 'galileia', dk, pino });
    const [sx0, sy0] = [1172, 146], [sx1, sy1] = [1040, 500];
    const sp = [lerp(sx0, sx1, anda * anda), lerp(sy0, sy1, anda)]; // desce primeiro pela direita, para não passar sobre o nome GALILEIA
    if (ks > 0.01) w += selo(HERODES, sp[0], sp[1] - 26 * Math.sin(PI * anda), 62, t, { k: ks, crown: true, face: { look: [0.2, 0.3], smirk: 0.5, lid: 0.25, curve: 0.2, blink: piscar(t, 0.5) } });
    // câmera: de perto na Galileia; acompanha o selo até Jerusalém e afasta para ver os dois
    const c0 = [1060, 230], c1 = [1030, 520], cc = L2(c0, c1, anda), af = E.inOut(prog(t, tMJ + 0.2, T.t2));
    const z = lerp(1.6 + 0.08 * prog(t, t0, tMEst), 1.4, anda) * (1 - af) + 1.04 * af;
    const cx = lerp(cc[0], 960, af), cy = lerp(cc[1], 470, af);
    return out(V(w, cx, cy, z + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)))), { vig: 1.2 });
  }
  // 7. o cartão da 2ª tentativa
  const scTent = (t) => tentativa(t, T.t2, 2, 'OUTRO JUIZ');
  // 8. os soldados levando Jesus pela rua até Herodes: a câmera acompanha
  function scRua(t) {
    const t0 = T.rua, xj = 700 + (t - t0) * 230, wk = passo(t, 8);
    let w = rua(t);
    const S1 = { x: xj + 270, y: 900, s: 0.86 }, S0 = { x: xj - 250, y: 900, s: 0.86 };
    // o soldado da frente puxa a corda com a mão de trás
    const mao = [-120, -176];
    const ponta = [(S1.x + mao[0] * S1.s - xj) / 0.84, mao[1] * S1.s / 0.84];
    w += F({ ...S0, c: SOLDADO(1), t, walk: wk + 1.2, face: { blink: piscar(t, 2), look: [0.8, 0], curve: -0.2 }, armR: { to: [130, -200], hand: 'fist' } });
    w += G(S0.x, S0.y, S0.s, `<line x1="130" y1="0" x2="130" y2="-560" ${stk(12)}/><line x1="130" y1="0" x2="130" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 113 -560 L 130 -630 L 147 -560 Z" fill="#B8BCC4" ${stk(4)}/>`);
    w += jesusPreso({ x: xj, y: 900, s: 0.84, t, walk: wk, face: calmoJ(t, 1, { look: [0.35, 0.4] }), ponta }).tudo;
    w += F({ ...S1, c: SOLDADO(0), t, walk: wk + 2.4, face: { blink: piscar(t, 3), look: [0.9, 0], curve: -0.3 }, armL: { to: mao, hand: 'fist' } });
    const cx = xj + 40, z = 1.12 - 0.06 * E.inOut(prog(t, t0, T.salao));
    return out(V(w, cx, 610, z), { vig: 1 });
  }
  // 9. o salão: Herodes muito alegre, inclinado para a frente no trono; Jesus entra com o soldado (Lucas 23:8)
  const JS = { x: 600, y: 930, s: 0.76 };
  function scSalao(t) {
    const t0 = T.salao, p = prog(t, t0, T.perto), al = E.inOut(prog(t, seg(37), pw(37, 'alegre') + 0.2));
    let w = salao(t);
    const chega = E.out(prog(t, t0, t0 + 1.4)), xj = lerp(380, JS.x, chega), wk = chega < 0.98 ? passo(t, 8) : null;
    w += F({ x: xj - 220, y: 935, s: 0.76, c: SOLDADO(1), t, walk: wk, face: { blink: piscar(t, 2), look: [0.8, 0], curve: -0.2 }, armR: { to: [126, -196], hand: 'fist' } });
    w += jesusPreso({ x: xj, y: JS.y, s: JS.s, t, walk: wk, face: calmoJ(t, 1, { look: [0.4, 0.3] }) }).tudo;
    w += herodesTrono(t, { lean: lerp(0, -9, al), hx: -12 * al, bob: -Math.abs(Math.sin(t * 7)) * 5 * al,
      face: { look: [-0.8, 0.15], blink: piscar(t, 0.6), eyes: al > 0.6 ? 'feliz' : undefined, curve: lerp(0.2, 0.95, al), open: 0.45 * al, mw: lerp(24, 32, al), brow: [[-0.3 * al, 0.2 + 0.5 * al], [-0.3 * al, 0.2 + 0.5 * al]] },
      armL: { to: [lerp(-118, -150, al), lerp(-150, -240, al)], hand: 'open' }, armR: { to: [lerp(118, 150, al), lerp(-150, -240, al)], hand: 'open' } });
    const z = lerp(1.0, 1.1, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, lerp(940, 980, p), 560, z), { vig: 1.1 });
  }
  // 10. de perto: "fazia tempo que queria ver Jesus"; esfrega as mãos e, em "milagre", abre as mãos esperando
  function scEspera(t) {
    const t0 = T.perto, p = prog(t, t0, T.perg), mi = E.inOut(prog(t, tMil - 0.2, tMil + 0.3)), esf = Math.sin(t * 11) * 10 * (1 - mi);
    let w = salao(t);
    w += jesusPreso({ ...JS, t, face: calmoJ(t, 1, { look: [0.4, 0.3] }) }).tudo;
    w += herodesTrono(t, { lean: -10, hx: -14, bob: Math.sin(t * 3) * 3,
      face: { look: [-0.85, 0.1], blink: piscar(t, 0.6), wide: 0.4 * mi, curve: lerp(0.85, 0.6, mi), open: lerp(0.25, 0.5, mi), mw: 30, smirk: 0.2 * (1 - mi), brow: [[-0.35, 0.6 + 0.4 * mi], [-0.35, 0.6 + 0.4 * mi]] },
      armL: { to: L2([-26 + esf, -226], [-176, -300], mi), hand: 'mitt', front: mi < 0.5 }, armR: { to: L2([26 - esf, -230], [176, -300], mi), hand: 'mitt', front: mi < 0.5 } });
    w += OP(0.5 * mi, brilho(TR.x - 80, 470, 380, 1));
    const z = lerp(1.85, 2.15, E.inOut(p));
    return out(V(w, lerp(1150, 1170, p), lerp(560, 540, p), z), { vig: 1.2 });
  }
  // 11. as perguntas e o silêncio (Lucas 23:9): Herodes pergunta e gesticula; Jesus calado; de novo, mais perto
  function cenaHerodesPergunta(z0, z1, gesto) {
    return (t) => {
      const a = gesto === 1 ? T.perg : T.h2, b = gesto === 1 ? T.j1 : T.j2, p = prog(t, a, b), g = Math.sin(t * 7.5);
      let w = salao(t);
      const v = falaEntre(t, a + 0.1, b);
      const arm = gesto === 1 ? { armL: { to: [-180 - 16 * g, -300 - 26 * g], hand: 'open' }, armR: { to: [118, -150], hand: 'mitt' } }
        : { armL: { to: [-40, -232], hand: 'fist', front: true }, armR: { to: [182 + 14 * g, -320 - 22 * g], hand: 'open' } };
      w += herodesTrono(t, { lean: -8 - 3 * g, hx: -10, tilt: 4 * g,
        face: { look: [-0.85, 0.05], blink: 0, open: Math.max(v, 0.15), mw: 26, curve: gesto === 1 ? 0.25 : -0.25, brow: gesto === 1 ? [[-0.4, 0.7], [-0.4, 0.7]] : [[0.45, 0.3], [0.45, 0.3]] }, ...arm });
      const z = lerp(z0, z1, E.inOut(p)) + 0.08 * (1 - EZ.snap(prog(t, a, a + 0.22)));
      return out(V(w, TR.x - 40, 520, z), { vig: 1.2 });
    };
  }
  function cenaJesusCalado(z0, z1, tA, tB) {
    return (t) => {
      const p = prog(t, tA, tB);
      let w = desfoca(salao(t), 'jzBlur3');
      w += jesusPreso({ ...JS, t, bob: Math.sin(t * 1.6) * 1.5, face: calmoJ(t, 1.3, { look: [0.15, 0.45], lid: 0.28 }) }).tudo;
      const z = lerp(z0, z1, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, tA, tA + 0.22)));
      return out(V(w, JS.x + 10, 650, z), { vig: 1.3 });
    };
  }
  // 12. a zombaria (Lucas 23:11): soldados rindo em volta, Herodes rindo e apontando do trono
  function soldadosRindo(t, o = {}) {
    let s = '';
    const R = [[330, 940, 0.78, 0, false], [870, 950, 0.8, 2, true]];
    R.forEach(([x, y, k, i, fl], j) => {
      const h = Math.abs(Math.sin(t * 9 + j * 1.3));
      s += F({ x: x + (o.dx || 0) * (j ? 1 : -1), y, s: k, c: SOLDADO(i), t, flip: fl, bob: -8 * h, tilt: 5 * Math.sin(t * 9 + j),
        face: riso(t, j, 0.4 + 0.5 * h, { look: [0.7, 0.2] }), armR: { to: [lerp(170, 196, h), lerp(-300, -360, h)], hand: 'point' }, armL: { to: [-40, -170 + 10 * h], hand: 'fist', front: true } });
    });
    return s;
  }
  function scZomba(t) {
    const t0 = T.zomba, p = prog(t, t0, T.manto), h = Math.abs(Math.sin(t * 8));
    let w = salao(t);
    w += herodesTrono(t, { lean: -6, hx: -8, bob: -6 * h, tilt: 5 * Math.sin(t * 8),
      face: riso(t, 0, 0.5 + 0.4 * h, { look: [-0.8, 0.2] }), armL: { to: [-188, -306 + 14 * h], hand: 'point' }, armR: { to: [40, -196], hand: 'fist', front: true } });
    w += jesusPreso({ ...JS, t, face: calmoJ(t, 1, { look: [0.1, 0.45] }) }).tudo;
    w += soldadosRindo(t);
    const z = lerp(1.18, 1.05, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, lerp(820, 920, E.inOut(p)), 580, z), { vig: 1.1 });
  }
  // 13. o manto esplêndido: um soldado joga o manto claro, que pousa nos ombros de Jesus
  function scManto(t) {
    const t0 = T.manto, p = prog(t, t0, T.volta), k = prog(t, tLanca, tPousa), pousou = t >= tPousa;
    let w = desfoca(salao(t), 'jzBlur3');
    // o soldado da direita segura o manto do lado de Jesus, ergue a mão para o lado (por fora do ombro) e joga
    const maoS = kf2(t, [[t0, [150, -190]], [tLanca - 0.5, [150, -190]], [tLanca, [214, -330], EZ.snap], [tLanca + 0.45, [130, -180]]]);
    const SR_ = { x: JS.x + 420, y: 940, s: 0.8 };
    const naMao = [(SR_.x - maoS[0] * SR_.s - JS.x) / JS.s, (SR_.y + maoS[1] * SR_.s - JS.y) / JS.s]; // a mão, no espaço de Jesus
    const solta = [(SR_.x - 214 * SR_.s - JS.x) / JS.s, (SR_.y - 330 * SR_.s - JS.y) / JS.s];
    const h = Math.abs(Math.sin(t * 9));
    w += F({ ...SR_, c: SOLDADO(2), t, flip: true, bob: -5 * h, face: riso(t, 2, 0.35 + 0.4 * h, { look: [0.7, 0.1] }), armR: { to: maoS, hand: 'fist' }, armL: { to: [-40, -170], hand: 'fist', front: true } });
    if (!pousou) w += G(JS.x, JS.y, JS.s, mantoVoando(t < tLanca ? 0 : k, t, t < tLanca ? naMao : solta));
    w += (pousou ? jesusManto({ ...JS, t, bob: -6 * (1 - prog(t, tPousa, tPousa + 0.25)), face: calmoJ(t, 1, { look: [0.05, 0.45] }) })
      : jesusPreso({ ...JS, t, face: calmoJ(t, 1, { look: [0.05, 0.45] }) }).tudo);
    const z = lerp(1.38, 1.52, E.inOut(p)) + (pousou ? 0.06 * (1 - EZ.snap(prog(t, tPousa, tPousa + 0.3))) : 0);
    const [sx, sy] = tremor(t, tPousa, 5, 0.25);
    return out(V(w, JS.x + 200, 640, z, sx, sy), { vig: 1.2 });
  }
  // 14. de volta para Pilatos: Herodes rindo dispensa com a mão; os soldados levam Jesus, já de manto, para fora
  function scDevolve(t) {
    const t0 = T.volta, p = prog(t, t0, T.lucas), sai = E.inOut(prog(t, t0 + 0.2, T.lucas + 0.3)), xj = lerp(JS.x, JS.x - 520, sai), wk = passo(t, 8);
    let w = salao(t);
    const h = Math.abs(Math.sin(t * 8)), ds = E.inOut(prog(t, t0 + 0.1, t0 + 0.5)) * (1 - E.inOut(prog(t, t0 + 1.1, t0 + 1.6)));
    w += herodesTrono(t, { lean: -4, hx: -6, bob: -5 * h, face: riso(t, 0, 0.35 + 0.35 * h, { look: [-0.7, 0.2] }),
      armL: { to: L2([-118, -150], [-196, -270 + 30 * Math.sin(t * 14)], ds), hand: 'open' }, armR: { to: [40, -196], hand: 'fist', front: true } });
    w += F({ x: xj - 230, y: 935, s: 0.76, c: SOLDADO(1), t, walk: wk, flip: true, face: { blink: piscar(t, 2), look: [0.8, 0], curve: -0.2 } });
    w += jesusManto({ ...JS, x: xj, t, walk: wk, flip: true, face: calmoJ(t, 1, { look: [0.2, 0.4] }) });
    w += F({ x: xj + 240, y: 945, s: 0.78, c: SOLDADO(2), t, walk: wk + 2, flip: true, face: riso(t, 3, 0.3, { look: [0.6, 0] }) });
    const z = lerp(1.3, 1.0, E.inOut(p));
    return out(V(w, lerp(880, 940, p), lerp(600, 560, p), z), { vig: 1.1 });
  }
  // 15. o rolo de Lucas, que guarda o detalhe estranho: dentro, os dois selos de costas um para o outro
  function scLucas(t) {
    const t0 = T.lucas, p = prog(t, t0, T.bustos), k = pp(t, t0 + 0.05, 0.3), abre = EZ.over(prog(t, t0 + 0.12, t0 + 0.6)), hl = E.inOut(prog(t, pw(40, 'Lucas'), pw(40, 'Lucas') + 0.4));
    const kk = pp(t, pw(40, 'estranho', -0.2), 0.35);
    const dentro = kk > 0.01 ? selo(HERODES, -70, 30, 60, t, { k: kk, crown: true, face: { look: [-0.7, 0], brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.4 } }) +
      selo(PILATOS, 70, 30, 60, t, { k: kk, flip: true, fundo: '#8E2F45', face: { look: [-0.7, 0], brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.4 } }) : '';
    let w = fundoMesa(t, 1) + rolo(960, ROLO.y, k, 'Lucas', dentro, { abre, hl, cheio: kk });
    const z = lerp(1.15, 1.5, E.in(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, 960, lerp(470, 500, p), z), { vig: 1.3 });
  }
  // 16. os inimigos que viram amigos (Lucas 23:12): os dois de cara fechada, uma rachadura entre eles; em "amigos", o
  // sorriso e a luz
  function scAmigos(t) {
    const t0 = T.bustos, p = prog(t, t0, T.praca), ra = EZ.snap(prog(t, tInim - 0.05, tInim + 0.2)), am = E.inOut(prog(t, tVir - 0.1, tAmi + 0.25)), ri = E.inOut(prog(t, tAmi - 0.15, tAmi + 0.3));
    let w = fundoQuente(t) + brilho(960, 500, 900, 0.25 + 0.4 * am);
    const fH = { look: [lerp(0.55, 0.8, am), lerp(0.1, 0, am)], blink: piscar(t, 0.4), lid: 0.25 * (1 - ri), curve: lerp(-0.5, 0.85, ri), smirk: 0.25 * ri, open: 0.25 * ri, mw: lerp(22, 28, ri),
      eyes: ri > 0.7 ? 'feliz' : undefined, brow: [[lerp(0.75, -0.25, am), lerp(0.1, 0.45, am)], [lerp(0.75, -0.25, am), lerp(0.1, 0.45, am)]] };
    const fP = { ...fH, blink: piscar(t, 1.4) };
    const ap = 30 * am; // chegam um pouco mais perto
    w += F({ x: 560 + ap, y: 1110, s: 1.7, c: HERODES, t, crown: true, noShadow: true, tilt: lerp(-3, 4, am), hx: lerp(-4, 8, am), face: fH, armL: { to: [-112, -150], hand: 'mitt' }, armR: { to: [112, -150], hand: 'mitt' } });
    w += F({ x: 1360 - ap, y: 1110, s: 1.7, c: PILATOS, t, flip: true, noShadow: true, tilt: lerp(-3, 4, am), hx: lerp(-4, 8, am), face: fP, armL: { to: [-112, -150], hand: 'mitt' }, armR: { to: [112, -150], hand: 'mitt' } });
    // a rachadura no meio (inimigos), que se fecha com um brilho (amigos)
    const rk = ra * (1 - E.inOut(prog(t, tVir, tAmi + 0.1)));
    if (rk > 0.01) {
      const R = rng(5); let d = 'M 960 -40'; let y = -40;
      while (y < 1120) { y += 70 + R() * 50; d += ` L ${f1(960 + (R() - 0.5) * 70)} ${f1(y)}`; }
      w += `<path d="${d}" fill="none" stroke="#000" stroke-width="${f1(26 * rk)}" stroke-linejoin="round" opacity="0.6"/><path d="${d}" fill="none" stroke="#E2563E" stroke-width="${f1(9 * rk)}" stroke-linejoin="round"/>`;
    }
    w += OP(0.8 * ri * (1 - prog(t, tAmi + 0.3, tAmi + 1.2)), brilho(960, 460, 340, 1, 'jzGlowW'));
    const [sx, sy] = tremor(t, tInim, 10, 0.3);
    const z = lerp(1.0, 1.08, E.inOut(prog(t, t0, tVir))) - 0.04 * ri + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, 960, 520, z, sx, sy), { vig: 1.3 });
  }
  // 17. Jesus volta pela praça, de manto claro, com os soldados; Pilatos lá no estrado
  function scVoltaPraca(t) {
    const t0 = T.praca, p = prog(t, t0, T.cai), xj = lerp(1720, 1380, prog(t, t0 - 0.4, T.cai + 0.6)), wk = passo(t, 8);
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += pilEstrado(t, { face: { look: [0.8, 0.6], curve: 0, lid: 0.2 }, armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    w += F({ x: xj + 230, y: 1000, s: 0.72, c: SOLDADO(1), t, walk: wk + 1, flip: true, face: { blink: piscar(t, 2), look: [0.8, -0.2] } });
    w += jesusManto({ x: xj, y: 1010, s: 0.72, t, walk: wk, flip: true, face: calmoJ(t, 1, { look: [0.3, -0.1] }) });
    w += F({ x: xj - 230, y: 1020, s: 0.74, c: SOLDADO(0), t, walk: wk + 2, flip: true, face: { blink: piscar(t, 3), look: [0.8, -0.2] } });
    const z = lerp(1.05, 1.15, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, lerp(1240, 1160, p), 620, z), { vig: 1 });
  }
  // 18. o rosto de Pilatos cai: o caso voltou para as mãos dele
  function scCai(t) {
    const t0 = T.cai, p = prog(t, t0, T.fim), c = E.inOut(prog(t, tMaos - 0.15, tMaos + 0.45));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 1100, 380, 2.0), 'jzBlur16') + escurece(0.12 + 0.18 * c, '#101828');
    const face = { look: [lerp(0.6, 0.7, c), lerp(0.2, 0.5, c)], blink: c > 0.3 && c < 0.9 ? 0 : piscar(t, 0.4), wide: 0.3 * c, lid: 0.2 * (1 - c), curve: lerp(0.2, -0.7, c), smirk: 0.4 * (1 - c), mw: lerp(22, 20, c), open: 0.12 * c,
      brow: [[lerp(0, -0.7, c), lerp(0.2, 0.55, c)], [lerp(0.3, -0.7, c), lerp(0.1, 0.55, c)]] };
    const w = pilatosPerto(t, { x: 900, y: 1500, s: 2.15 }, face, { tilt: lerp(-3, 5, c), bob: 8 * c });
    const z = lerp(1.0, 1.13, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.25)));
    return out(bg + V(w, 940, 560, z), { vig: 1.3 + 0.4 * c });
  }

  const cenas = [
    { a: T.a0, b: T.fala, f: scAcusam, ref: [[seg(32), 'Lucas 23:5']], cut: true },
    { a: T.fala, b: T.ouve, f: scSacerdote, ref: null, cut: true },
    { a: T.ouve, b: T.gal, f: scOuve, ref: null, cut: true },
    { a: T.gal, b: T.saida, f: scGalileia, ref: null, cut: true },
    { a: T.saida, b: T.mapa, f: scSaida, ref: null, cut: true },
    { a: T.mapa, b: T.t2, f: scMapa, ref: [[seg(35), 'Lucas 23:6-7']], cut: true },
    { a: T.t2, b: T.rua, f: scTent, ref: null, cut: true },
    { a: T.rua, b: T.salao, f: scRua, ref: null, cut: true },
    { a: T.salao, b: T.perto, f: scSalao, ref: [[seg(37), 'Lucas 23:8']], cut: true },
    { a: T.perto, b: T.perg, f: scEspera, ref: null, cut: true },
    { a: T.perg, b: T.j1, f: cenaHerodesPergunta(1.55, 1.7, 1), ref: [[seg(38), 'Lucas 23:9']], cut: true },
    { a: T.j1, b: T.h2, f: cenaJesusCalado(1.5, 1.6, T.j1, T.h2), ref: null, cut: true },
    { a: T.h2, b: T.j2, f: cenaHerodesPergunta(2.1, 2.3, 2), ref: null, cut: true },
    { a: T.j2, b: T.zomba, f: cenaJesusCalado(1.9, 2.15, T.j2, T.zomba), ref: null, cut: true },
    { a: T.zomba, b: T.manto, f: scZomba, ref: [[seg(39), 'Lucas 23:11']], cut: true },
    { a: T.manto, b: T.volta, f: scManto, ref: null, cut: true },
    { a: T.volta, b: T.lucas, f: scDevolve, ref: null, cut: true },
    { a: T.lucas, b: T.bustos, f: scLucas, ref: [[seg(40), 'Lucas 23:12']], cut: true },
    { a: T.bustos, b: T.praca, f: scAmigos, ref: null, cut: true },
    { a: T.praca, b: T.cai, f: scVoltaPraca, ref: null, cut: true },
    { a: T.cai, b: T.fim, f: scCai, ref: null, cut: true },
  ];

  // ================================================================ sons (o instante vem da animação)
  const som = [
    [T.a0, 'multidao', 0.32, T.gal - T.a0],                    // a praça murmurando enquanto acusam
    [T.fala - 0.05, 'whoosh2', 0.3],
    [tGal - 0.12, 'whoosh2', 0.5], [tGal + 0.02, 'sino_grave', 0.34], // "Galileia.": o empurrão
    [tViu - 0.15, 'ceu_abre', 0.3],                              // a luz no rosto: a saída
    [T.mapa + 0.05, 'pergaminho', 0.45], [tMH, 'carimbo', 0.4], [tMEst, 'whoosh2', 0.3], [tMJ, 'baque', 0.3],
    [T.t2 + 0.3, 'marca', 0.5], [T.t2 + 0.3, 'tambor', 0.4],
    [T.rua, 'passos_terra', 0.42, T.salao - T.rua],
    [T.salao, 'tocha', 0.22, T.zomba - T.salao + 3.5],           // as lamparinas do salão
    [T.salao + 0.1, 'passos_b', 0.35, 1.4],
    [T.j1, 'whoosh2', 0.2], [T.j2, 'whoosh2', 0.22],
    [T.zomba, 'festa', 0.2, T.lucas - T.zomba],                  // a zombaria: risadas e palmas ao fundo
    [tLanca - 0.05, 'whoosh2', 0.4], [tPousa, 'pano', 0.6],
    [T.volta + 0.3, 'passos_b', 0.32, 1.8],
    [T.lucas + 0.1, 'pergaminho', 0.5], [pw(40, 'estranho', -0.2), 'pena', 0.32],
    [tInim, 'slam', 0.42], [tAmi - 0.1, 'junta', 0.5],
    [T.praca, 'passos_terra', 0.36, T.cai - T.praca + 0.3], [T.praca, 'multidao', 0.22, T.fim - T.praca],
    [tMaos, 'coracao', 0.45],
  ];
  return { cenas, som };
})();
