// Bloco 7: o 5º momento, "a fogueira" (parte 7 do roteiro, frases 70 a 83), de LIMITES[6] a LIMITES[7].
// João 18:18-25 e Mateus 26:72: a fogueira no meio do pátio, Pedro se aquecendo com os guardas; João corta para dentro
// (a janela acesa da casa): o sumo sacerdote interroga Jesus e um guarda bate no rosto dele (a cabeça vira, sem sangue);
// volta ao pátio: "Você não é um dos discípulos dele?" "Não sou." A tela dividida: dentro, perguntam a Jesus sobre os
// discípulos; fora, um discípulo diz que não era. Pedro jura. "Guarda essa fogueira": a câmera entra no fogo.
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  const T = {
    servos: pw(71, 'servos'), guardas: pw(71, 'guardas'), fogueira: pw(71, 'fogueira'), meio: pw(71, 'meio'),
    pedro72: pw(72, 'pedro'), aquecendo: pw(72, 'aquecendo'),
    atencao: pw(73, 'atenção'), joao73: pw(73, 'joão'),
    corta: pw(74, 'corta'), dentro74: pw(74, 'dentro'), casa: pw(74, 'casa'),
    sumo: pw(75, 'sumo'), interrogava: pw(75, 'interrogava'), jesus75: pw(75, 'jesus'), discipulos75: pw(75, 'discípulos'),
    guarda: pw(76, 'guarda'), bateu: pw(76, 'bateu'), rosto: pw(76, 'rosto'),
    volta: pw(77, 'volta'), patio77: pw(77, 'pátio'),
    alguem: pw(78, 'alguém'), pergunta: pw(78, 'pergunta'), voce: pw(78, 'você'),
    novo: pw(79, 'novo'), nao79: pw(79, 'não'), sou: pw(79, 'sou'),
    perguntavam: pw(80, 'perguntavam'), jesus80: pw(80, 'jesus'),
    fora: pw(81, 'fora'), dizia: pw(81, 'dizia'), nao81: pw(81, 'não'),
    mateus: pw(82, 'mateus'), vez: pw(82, 'vez'), pedro82: pw(82, 'pedro'), jurou: pw(82, 'jurou'), nao82: pw(82, 'não'), homem82: pw(82, 'homem'),
    guardaF: pw(83, 'guarda'), fogueira83: pw(83, 'fogueira'),
  };
  const JAN = 1500, TOPO = 450;
  // as duas figuras na janela acesa (o sumo sacerdote e Jesus, em silhueta)
  const janFig = (t) => figP(JAN - 50, TOPO + 240, 0.42, SUMO, t, { bracos: 0.3 * (0.5 + 0.5 * Math.sin(t * 3)) }) + figP(JAN + 50, TOPO + 240, 0.42, JESUS, t, { flip: true });
  const P0 = (o = {}) => patioDentro(0, o);
  // quem está em volta do fogo (silhuetas atrás; guardas na frente, nas bordas)
  function roda(t, fx, fy, k = 1) {
    let s = '';
    [[-330, -40, 0.62, 0], [-170, -70, 0.56, 1], [180, -70, 0.56, 2], [340, -40, 0.62, 3]].forEach(([dx, dy, sc, i]) => { s += figP(fx + dx * k, fy + dy * k, sc * k, i % 2 ? GUARDA(i) : POVO(i + 3), t, { bracos: 0.15 + 0.1 * Math.sin(t * 2 + i), olhar: dx > 0 ? -0.8 : 0.8, flip: dx > 0, sil: '#1E1614' }); });
    return s;
  }
  const brilhoRosto = (x, y, r, t) => calor(x, y, r, 0.45 + 0.08 * Math.sin(t * 9));
  // o guarda que bate (João 18:22)
  const GUARDA_B = GUARDA(4);

  const scCartao = (t) => momento(t, T0, 5, 'A FOGUEIRA');

  // ---------------------------------------------------------------- 71. "Os servos e os guardas tinham feito uma fogueira no meio do pátio."
  // Começa perto do fogo, que cresce em "fogueira"; a câmera recua e mostra o pátio e quem está em volta.
  function scFogueira(t) {
    const forca = 0.7 + 0.5 * E.out(prog(t, T.fogueira - 0.2, T.fogueira + 0.5));
    const { fundo, chao, fogo } = patioDentro(t, { fx: 960, fy: 840, fs: 0.95, forca, jan: JAN, janFig: janFig(t) });
    let s = chao + roda(t, 960, 840);
    s += fogo;
    // dois guardas na frente, de costas, nas bordas
    s += sil(costas({ x: 300, y: 1260, s: 1.2, c: GUARDA(1), t, noShadow: true, bob: resp(t, 1) * 2, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.5] }).tudo, { op: 0.75, rim: 'pnRimQ', dx: 6, dy: -4 });
    s += sil(costas({ x: 1650, y: 1280, s: 1.25, c: GUARDA(3), t, noShadow: true, bob: resp(t, 2) * 2, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [-1, 0.5] }).tudo, { op: 0.75, rim: 'pnRimQ', dx: -6, dy: -4 });
    s += ciscos(t, 700, 300, 520, 500, 14, 71, '#FFC46A');
    const [cx, cy, z] = cmv(t, at(71), at(72), [960, 700, 2.0], [960, 600, 1.0], E.out);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 72. "E Pedro ficou ali com eles, se aquecendo."
  function scAquece(t) {
    const FX = 520, FY = 900;
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: FY, fs: 0.95, jan: 1700, janFig: '' });
    let s = chao;
    s += figP(1500, 840, 0.7, GUARDA(2), t, { bracos: 0.15, olhar: -0.8, flip: true, sil: '#2A1E18' }) + figP(1720, 860, 0.74, POVO(5), t, { bracos: 0.1, olhar: -0.8, flip: true, sil: '#2A1E18' });
    const maos = E.inOut(prog(t, T.aquecendo - 0.5, T.aquecendo + 0.1));
    const o = { x: 1030, y: 1210, s: 1.35, c: PEDRO, t, noShadow: true, lean: -4 * maos, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: -3,
      face: caraPedro(t, { look: [-0.85, 0.35], lid: 0.35, curve: -0.2, brow: [[-0.3, 0.3], [-0.3, 0.3]] }),
      armL: { to: L2([-100, -140], [-240, -262], maos), hand: 'open' }, armR: { to: L2([104, -140], [-36, -232], maos), hand: 'open', front: true } };   // as mãos na altura do peito (antes a de trás tapava a boca)
    s += figPedro(o).tudo + brilhoRosto(880, 560, 420, t) + calor(800, 800, 380, 0.35);
    s += fogo + ciscos(t, 300, 300, 500, 500, 12, 72, '#FFC46A');
    const [cx, cy, z] = cmv(t, at(72), at(73), [900, 600, 1.05], [930, 560, 1.18]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 73-74. "Agora presta atenção no que João faz. Ele corta pra dentro da casa."
  // Plano geral do pátio com a janela acesa; em "corta" a câmera voa até a janela e atravessa (clarão).
  function scJanela(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 760, fy: 900, fs: 0.75, jan: JAN, janFig: janFig(t) });
    let s = chao + roda(t, 760, 900, 0.8) + fogo;
    s += figPedro({ x: 960, y: 960, s: 0.6, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [-0.8, 0.3] }), armL: { to: [-200, -220], hand: 'open' }, armR: { to: [-40, -220], hand: 'open' } }).tudo;
    const voa = E.in(prog(t, T.corta - 0.05, at(75) - 0.05));
    const z = lerp(1.0 + 0.06 * prog(t, at(73), T.corta), 9, voa), cx = lerp(980, JAN, Math.min(1, voa * 1.6)), cy = lerp(600, TOPO + 165, Math.min(1, voa * 1.6));
    const fl = prog(t, at(75) - 0.35, at(75) - 0.05);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35) + clarao(0.9 * fl, '#FFE6B8'), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 75. o sumo sacerdote interroga Jesus (João 18:19)
  function salao(t, o = {}) {
    let s = salaoSumo(t, { cadeira: 330 });
    // o sumo sacerdote de pé diante da cadeira, apontando; Jesus amarrado, calmo; o guarda atrás de Jesus
    const ap = o.aponta ?? 0;
    s += fig({ x: 560, y: 960, s: 1.0, c: SUMO, t, noShadow: true, lean: 4 * ap, bob: resp(t, 3) * 2,
      face: { look: [0.85, 0.05], blink: piscar(t, 7), brow: [[0.6 * ap, 0.1], [0.6 * ap, 0.1]], curve: -0.35, mw: 22, open: o.boca || 0 },
      armR: { to: L2([104, -150], [236, -268], ap), hand: ap > 0.5 ? 'point' : 'mitt', bend: 'dentro' }, armL: { to: [-100, -150] } }).tudo;
    const gira = o.gira || 0;
    const corda = (x, y) => `<path d="M ${f1(x - 30)} ${f1(y - 6)} q 30 22 60 0 M ${f1(x - 30)} ${f1(y + 8)} q 30 22 60 0" fill="none" stroke="#8A6A3A" stroke-width="7" stroke-linecap="round"/>`;
    const J = { x: 1180 - 24 * gira, y: 960, s: 1.0, c: JESUS, t, flip: true, noShadow: true, tilt: 14 * gira, hx: -10 * gira, lean: -5 * gira, bob: resp(t, 1) * 2,
      face: { look: [lerp(0.8, -0.6, gira), lerp(0.1, 0.4, gira)], blink: gira > 0.3 ? 1 : piscar(t, 8), lid: 0.25, curve: 0, mw: 18, brow: [[-0.2, 0.3], [-0.2, 0.3]] },
      armL: { to: [-30, -210], hand: 'mitt', front: true }, armR: { to: [30, -210], hand: 'mitt', front: true, prop: (x, y) => corda(x - 30, y) } };
    s += fig(J).tudo;
    const ba = o.bate || 0;
    s += fig({ x: 1480, y: 960, s: 1.02, c: GUARDA_B, t, flip: true, noShadow: true, lean: -8 * pulso(ba, 0.3, 0.5),
      face: { look: [0.8, 0.1], blink: piscar(t, 9), brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.4, mw: 20 },
      armR: { to: ba < 0.3 ? L2([104, -150], [200, -380], ba / 0.3) : L2([200, -380], [-40, -330], E.out(clamp((ba - 0.3) / 0.12))), hand: 'open' }, armL: { to: [-100, -150] } }).tudo;
    return s;
  }
  function scSalao(t) {
    const ap = E.out(prog(t, T.interrogava - 0.3, T.interrogava + 0.1)) * (1 - 0.4 * E.inOut(prog(t, T.discipulos75, T.discipulos75 + 0.6)));
    const s = salao(t, { aponta: ap, boca: 0.3 * bocaDe(t, 75) * ap });
    const [cx, cy, z] = cmv(t, at(75), at(76), [880, 560, 1.25], [880, 580, 1.05]);
    return O_(olhar(s, cx, cy, z) + clarao(0.8 * (1 - prog(t, at(75) - 0.05, at(75) + 0.3)), '#FFE6B8'), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 76. "E um guarda bateu no rosto de Jesus." (João 18:22)
  function scTapa(t) {
    const ba = prog(t, T.bateu - 0.45, T.bateu + 0.55), gira = E.out(prog(t, T.bateu - 0.02, T.bateu + 0.12)) * (1 - 0.85 * E.inOut(prog(t, T.bateu + 0.35, T.bateu + 1.1)));
    const s = salao(t, { aponta: 0.2, bate: ba, gira });
    const z = lerp(1.35, 1.5, prog(t, at(76), at(77))) + empurra(t, T.bateu, 0.06);
    return O_(olhar(s, 1250, 520, z, ...tremor(t, T.bateu + 0.02, 12, 0.35)), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 77. "Aí João volta pro pátio."
  // Do salão, a câmera sai pela janela (o pátio de cima): o caminho inverso do 74.
  function scVolta(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 760, fy: 900, fs: 0.75, jan: JAN, janFig: janFig(t) });
    let s = chao + roda(t, 760, 900, 0.8) + fogo;
    s += figPedro({ x: 960, y: 960, s: 0.6, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [-0.8, 0.3] }), armL: { to: [-200, -220], hand: 'open' }, armR: { to: [-40, -220], hand: 'open' } }).tudo;
    const sai = E.out(prog(t, at(77), at(77) + 1.1));
    const z = lerp(9, 1.15, sai), k = Math.min(1, sai * 1.3), cx = lerp(JAN, 900, k), cy = lerp(TOPO + 165, 640, k);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35) + clarao(0.9 * (1 - prog(t, at(77), at(77) + 0.3)), '#FFE6B8'), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 78-79. "E alguém pergunta a Pedro..." "Não sou."
  function patioPergunta(t, nega, aponta, falaI) {
    const FX = 900, FY = 940;
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: FY, fs: 0.85, jan: 1720, janFig: '' });
    let s = chao + figP(1180, 860, 0.62, GUARDA(5), t, { bracos: 0.15, olhar: -0.5, flip: true, sil: '#2A1E18' });
    // quem pergunta (um servo), à direita, aponta com o braço inteiro
    s += fig({ x: 1460, y: 1080, s: 1.05, c: POVO(8), t, flip: true, noShadow: true, lean: -7 * aponta, bob: resp(t, 2) * 2,
      face: { look: [0.95, 0.1], blink: piscar(t, 6), lid: 0.2 * aponta, brow: [[0.5 * aponta, 0.1], [0.5 * aponta, 0.1]], curve: -0.15, mw: 20, open: falaI != null ? 0.3 * bocaDe(t, falaI) : 0 },
      armR: { to: L2([108, -140], [270, -250], aponta), hand: 'point' }, armL: { to: [-100, -140] } }).tudo + brilhoRosto(1400, 600, 240, t);
    s += fogo;
    const bal = nega * Math.sin((t - T.nao79) * 9) * (1 - prog(t, T.sou + 0.1, T.sou + 0.6));
    const o = { x: 560, y: 1190, s: 1.3, c: PEDRO, t, noShadow: true, tilt: 3 + 6 * bal, hx: 6 * bal, lean: -3 * nega, bob: resp(t) * 3,
      face: caraPedro(t, { look: L2([0.3, 0.5], [0.9, 0.1], clamp(aponta + nega)), wide: 0.3 * nega, brow: [[-0.7, 0.5], [-0.7, 0.5]], open: nega > 0.1 ? 0.35 * bocaDe(t, 79) : 0 }),
      armL: { to: L2([-100, -140], [-190, -290], nega), hand: 'open' }, armR: { to: L2([104, -140], [190, -290], nega), hand: 'open' } };
    s += figPedro(o).tudo + brilhoRosto(700, 560, 360, t);
    s += ciscos(t, 700, 300, 400, 500, 10, 78, '#FFC46A');
    return { fundo, s };
  }
  function scPergunta(t) {
    const ap = E.out(prog(t, T.pergunta - 0.3, T.pergunta + 0.1));
    const { fundo, s } = patioPergunta(t, 0, ap, 78);
    const [cx, cy, z] = cmv(t, at(78), at(79), [1000, 600, 1.0], [1000, 580, 1.12]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.voce, 0.03), 0, 0, 0.35), { vig: 1.5 });
  }
  function scNaoSou(t) {
    const nega = E.out(prog(t, T.nao79 - 0.2, T.nao79 + 0.15));
    const { fundo, s } = patioPergunta(t, nega, 1, null);
    const z = lerp(1.45, 1.6, prog(t, at(79), at(80))) + empurra(t, T.nao79, 0.06);
    return O_(V2(fundo, s, 640, 612, z, ...tremor(t, T.nao79, 7, 0.3), 0.35), { vig: 1.55 });   // mais baixa: as mãos erguidas ficam inteiras no quadro
  }
  // ---------------------------------------------------------------- 80-81. a tela dividida: dentro Jesus, fora Pedro
  // Uma diagonal dourada divide o quadro: à esquerda, o salão (perguntam a Jesus sobre os discípulos); à direita, o
  // pátio (Pedro diz que não era). Em 80 o lado de dentro está aceso e o de fora escuro; em 81, o contrário.
  function scDividida(t) {
    const fora = E.inOut(prog(t, at(81) - 0.2, at(81) + 0.3)), ent = E.out(prog(t, at(80), at(80) + 0.5));
    const ap = 0.6 + 0.4 * Math.sin(t * 2.2);
    const dentro = olhar(salao(t, { aponta: ap * (1 - fora * 0.6), boca: 0.3 * bocaDe(t, 80) }), 870, 540, 1.0);
    const nega = E.out(prog(t, T.nao81 - 0.25, T.nao81 + 0.1));
    const pf = patioPergunta(t, nega, 1, null);
    const fora_ = V2(pf.fundo, pf.s, 720, 560, 1.25, 0, 0, 0.35);
    const id = 'pnDiv' + (UID++), dx = lerp(-200, 0, ent);
    const L = `M -10 -10 L ${1060 + dx} -10 L ${860 + dx} 1090 L -10 1090 Z`, R = `M ${1060 + dx} -10 L 1930 -10 L 1930 1090 L ${860 + dx} 1090 Z`;
    let s = `<clipPath id="${id}a"><path d="${L}"/></clipPath><clipPath id="${id}b"><path d="${R}"/></clipPath>`;
    s += `<g clip-path="url(#${id}a)"><g transform="translate(-480 0)">${dentro}</g>${escurece(0.6 * fora)}</g>`;
    s += `<g clip-path="url(#${id}b)"><g transform="translate(560 0)">${fora_}</g>${escurece(0.62 * (1 - fora))}</g>`;
    s += `<path d="M ${1060 + dx} -10 L ${860 + dx} 1090" stroke="${OL}" stroke-width="22"/><path d="M ${1060 + dx} -10 L ${860 + dx} 1090" stroke="#E4B750" stroke-width="10"/>`;
    return O_(s, { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 82. "Mateus conta que, dessa vez, Pedro jurou: Não conheço esse homem!"
  // O círculo em volta do fogo olha para ele; em "jurou", Pedro ergue a mão; em "Não conheço", grita, e a câmera bate.
  function scJura(t) {
    const FX = 960, FY = 900;
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: FY, fs: 0.9, jan: JAN, janFig: janFig(t), forca: 1 + 0.4 * pulso(t, T.nao82, 0.8) });
    let s = chao + roda(t, FX, FY - 20, 0.95) + fogo;
    const jura = E.out(prog(t, T.jurou - 0.25, T.jurou + 0.1)), grita = E.out(prog(t, T.nao82 - 0.15, T.nao82 + 0.1));
    const o = { x: 960, y: 1280, s: 1.4, c: PEDRO, t, noShadow: true, lean: -2 * grita, bob: resp(t) * 3 - 6 * grita, tilt: -4 * grita,
      face: caraPedro(t, { look: L2([0.1, 0.6], [0, 0.2], jura), wide: 0.35 * grita, brow: grita > 0.3 ? [[0.7, 0.05], [0.7, 0.05]] : [[-0.6, 0.45], [-0.6, 0.45]], curve: -0.5, mw: 22, mouth: grita > 0.3 ? 'o' : null, open: grita > 0.1 ? 0.6 * bocaDe(t, 82) + 0.2 * grita : 0.25 * bocaDe(t, 82) }),
      armR: { to: L2([104, -140], [150, -470], jura), hand: 'open' }, armL: { to: L2([-100, -140], [-150, -250], grita), hand: 'fist' } };
    s += figPedro(o).tudo + calor(960, 560, 420, 0.55);
    s += ciscos(t, 700, 200, 520, 600, 16, 82, '#FFC46A');
    const [cx, cy, z] = cmv(t, at(82), T.jurou, [960, 600, 1.0], [960, 625, 1.22]);   // o rosto acima da legenda no grito
    return O_(V2(fundo, s, cx, cy, z + 0.06 * grita + empurra(t, T.nao82, 0.05), ...tremor(t, T.nao82, 9, 0.35), 0.35), { vig: 1.55 + 0.2 * grita });
  }
  // ---------------------------------------------------------------- 83. "Guarda essa fogueira."
  // A câmera entra no fogo; tudo em volta escurece; as centelhas sobem.
  function scGuardaFogo(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 960, fy: 820, fs: 1.0, forca: 1.2 });
    let s = chao + roda(t, 960, 800, 1.0) + fogo + ciscos(t, 600, 0, 720, 800, 24, 83, '#FFC46A');
    const z = lerp(1.6, 2.1, E.inOut(prog(t, at(83), T1)));
    return O_(V2(fundo, s, 960, 640, z, 0, 0, 0.35) + escurece(0.35 * prog(t, at(83), T1)), { vig: 1.9 });
  }

  const cenas = [
    { a: T0, b: at(71), f: scCartao, ref: null, cut: true, dark: true },
    { a: at(71), b: at(72), f: scFogueira, ref: [[seg(71), 'João 18:18']], cut: true },
    { a: at(72), b: at(73), f: scAquece, ref: null, cut: true },
    { a: at(73), b: at(75), f: scJanela, ref: null, cut: true },
    { a: at(75), b: at(76), f: scSalao, ref: [[seg(75), 'João 18:19']], cut: true },
    { a: at(76), b: at(77), f: scTapa, ref: [[seg(76), 'João 18:22']], cut: true },
    { a: at(77), b: at(78), f: scVolta, ref: null, cut: true },
    { a: at(78), b: at(79), f: scPergunta, ref: [[seg(78), 'João 18:25']], cut: true },
    { a: at(79), b: at(80), f: scNaoSou, ref: null, cut: true },
    { a: at(80), b: at(82), f: scDividida, ref: null, cut: true },
    { a: at(82), b: at(83), f: scJura, ref: [[seg(82), 'Mateus 26:72']], cut: true },
    { a: at(83), b: T1, f: scGuardaFogo, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5], [T0, 'vento_a', 0.25, at(71) - T0],
    [at(71) - 0.1, 'whoosh2', 0.3], [at(71), 'fogo', 0.35, at(73) - at(71)], [T.fogueira - 0.1, 'fogo_cai', 0.3], [at(71), 'brasas', 0.25, at(75) - at(71)],
    [at(72) - 0.1, 'whoosh2', 0.25], [T.aquecendo - 0.4, 'pano', 0.3],
    [at(73) - 0.1, 'whoosh2', 0.25], [at(73), 'fogo', 0.2, at(75) - at(73)], [T.corta - 0.05, 'riser', 0.35], [at(75) - 0.3, 'whoosh2', 0.5],
    [at(75), 'tocha', 0.25, at(77) - at(75)], [T.interrogava - 0.2, 'pano', 0.3],
    [at(76) - 0.1, 'whoosh2', 0.25], [T.bateu - 0.12, 'whoosh2', 0.45], [T.bateu, 'chicote_a', 0.55], [T.bateu + 0.02, 'baque', 0.5],
    [at(77), 'whoosh2', 0.5], [at(77), 'fogo', 0.3, at(80) - at(77)], [at(77), 'brasas', 0.2, T1 - at(77)],
    [T.pergunta - 0.2, 'pano', 0.3], [at(79) - 0.1, 'whoosh2', 0.3], [T.nao79, 'baque', 0.42],
    [at(80) - 0.05, 'whoosh2', 0.4], [at(80) + 0.2, 'toque', 0.3], [at(81) - 0.2, 'whoosh2', 0.4], [T.nao81, 'baque', 0.32],
    [at(82) - 0.1, 'whoosh2', 0.3], [at(82), 'fogo', 0.35, T1 - at(82)], [T.jurou - 0.2, 'pano', 0.35], [T.nao82, 'baque', 0.55], [T.nao82, 'tambor', 0.4],
    [at(83) - 0.1, 'whoosh2', 0.35], [T.fogueira83, 'fogo_cai', 0.35], [T.fogueira83, 'sino_grave', 0.3],
  ];
  return { cenas, som };
})();
