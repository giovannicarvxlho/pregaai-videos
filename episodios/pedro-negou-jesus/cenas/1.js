// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 11), de LIMITES[0] = 0 a LIMITES[1].
// Pedro fica de costas ou em silhueta até a palavra "Pedro" (frase 7): a escada (o pátio com a cruz no monte, o
// juramento no caminho, a espada no jardim, "não conheço esse homem", o mar, "Tu és o Cristo") vai subindo sem mostrar o
// rosto; em "Pedro" a fogueira se acende e o rosto aparece. Depois: o parente de Malco (com a memória do jardim), os sete
// selos e as duas fogueiras (o pátio à noite e a praia ao amanhecer).
// Fica fora de um IIFE só o que o tempos_som.cjs lê (T_PEDRO, T_MARCA, T_FIM).
const T_PEDRO = () => pw(7, 'Pedro');                                   // o rosto aparece aqui (e o impacto do som)
const T_MARCA = (n) => lerp(pw(9, 'passou') - 0.1, pw(9, 'momentos') + 0.35, (n - 1) / 6);
const T_FIM = () => fim(11) + 0.14;

const BLOCO_1 = (() => {
  // ================================================================ utilidades
  const V = olhar;
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escuro = (op, cor = '#05040A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const O = (svg, o = {}) => out(PN_DEFS + svg, o);
  // chão de terra e grama da tarde (Cesareia de Filipe)
  const chaoTarde = (y) => { const id = 'pnCt' + (UID++), R = rng(33); let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A26A"/><stop offset="1" stop-color="#8A6A42"/></linearGradient><path d="M -700 ${y} C 200 ${y - 30} 1200 ${y + 20} 2620 ${y - 10} L 2620 1600 L -700 1600 Z" fill="url(#${id})" ${stk(5)}/>`; for (let i = 0; i < 34; i++) { const x = -600 + R() * 3000, yy = y + 30 + R() * 600; s += `<path d="M ${f1(x)} ${f1(yy)} q 3 -18 -2 -30 M ${f1(x + 9)} ${f1(yy)} q 2 -20 8 -32" stroke="#7E7A3A" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; } return s; };
  // oliveira escura da noite
  const oliveiraNoite = (x, y, s) => olive(x, y, s, '#22301F', '#18241A', '#0A0C0A');
  // as ondas que o pé faz na água (anéis que se abrem)
  const aneis = (x, y, t, s, n = 3) => { let g = ''; for (let i = 0; i < n; i++) { const p = ((t * 0.9 + i / n) % 1); g += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1((40 + 170 * p) * s)}" ry="${f1((10 + 40 * p) * s)}" fill="none" stroke="#C8D2EA" stroke-width="${f1(5 * s)}" opacity="${r3(0.7 * (1 - p))}"/>`; } return g; };
  // riscos de movimento do golpe (em leque, saindo do arco da espada)
  const golpeRiscos = (cx, cy, r, a0, a1, p) => { if (p <= 0 || p >= 1) return ''; let g = ''; for (let i = 0; i < 5; i++) { const rr = r + i * 22, aa = lerp(a0, a1, clamp(p * 1.3 - i * 0.05)); g += `<path d="M ${f1(cx + Math.cos(a0) * rr)} ${f1(cy + Math.sin(a0) * rr)} A ${f1(rr)} ${f1(rr)} 0 0 1 ${f1(cx + Math.cos(aa) * rr)} ${f1(cy + Math.sin(aa) * rr)}" fill="none" stroke="#F2F5FF" stroke-width="${f1(10 - i * 1.5)}" stroke-linecap="round" opacity="${r3((1 - p) * 0.8)}"/>`; } return g; };

  // ================================================================ tempos
  const T = {
    negando: pw(0, 'negando'),
    jurado: pw(1, 'jurado'), mesmo: pw(1, 'mesmo'), nunca: pw(1, 'nunca'), negarei: pw(1, 'negarei'),
    saca: pw(2, 'jardim') - 0.05, golpe: pw(2, 'cortou'), defender: pw(2, 'defender'),
    galo: pw(3, 'galo'), cantar: pw(3, 'cantar'), nao: pw(3, 'não'), homem3: pw(3, 'homem'),
    disc: pw(4, 'discípulo'),
    saiu: pw(5, 'saiu'), andou: pw(5, 'andou'), agua: pw(5, 'água'),
    tu: pw(6, 'tu'), cristo: pw(6, 'cristo'), vivo: pw(6, 'vivo'),
    P: T_PEDRO(),
    detalhe: pw(8, 'detalhe'), reconh: pw(8, 'reconheceram'), parente: pw(8, 'parente'), ferido: pw(8, 'ferido'),
    sete: pw(9, 'sete'), cada: pw(10, 'cada'), pista: pw(10, 'pista'), porque: pw(10, 'porquê'),
    livro: pw(11, 'livro'), joao: pw(11, 'joão'), duas: pw(11, 'duas'), fogueiras: pw(11, 'fogueiras'),
  };
  const C = [0, at(1), at(2), at(3), at(4), at(5), at(6), at(7), at(8), at(9), at(11), Math.max(LIMITES[1], DURATION)]; // cortes (na prévia a última vai até o fim do vídeo)

  // ================================================================ 0. o pátio à noite, a cruz no monte, um homem de costas
  // "Por que o homem que sacou a espada por Jesus acabou negando Jesus?" Texto do gancho por cima até o fim da frase.
  function patio(t, o = {}) {
    return noiteCruz(t, { cx: o.cx ?? 1730, cy: o.cy ?? 470, cs: o.cs ?? 0.5, luaX: o.luaX ?? 190, luaY: o.luaY ?? 150 }) +
      muroPatio(t, { y: o.y ?? 700, topo: o.topo ?? 520, fx: o.fx ?? 1100, porta: o.porta ?? 260 });
  }
  function scAbre(t) {
    const F = { x: 1130, y: 760 };
    let s = patio(t) + luzFogo(F.x, F.y - 40, 760, t, 0.9);
    // um guarda de longe, junto da porta, com a tocha
    s += guardaTocha(390, 712, 0.62, t, 1, { flip: true });
    s += fogoPatio(F.x, F.y, 0.95, t, { forca: 1 + 0.25 * pp(t, T.negando, 0.5) });
    // Pedro de costas, aquecendo as mãos no fogo (João 18:18): a mão direita estendida para o fogo, a outra junto do corpo
    const bob = Math.sin(t * 1.6) * 3;
    const P = costas({ x: 880, y: 1080, s: 1.18, c: PEDRO, t, bob, tilt: 3 + Math.sin(t * 0.9) * 2, noShadow: true,
      armR: { to: [182 + Math.sin(t * 2.2) * 6, -236], hand: 'open' }, armL: { to: [-40, -190], hand: 'mitt', back: true } });
    s += sil(P.tudo, { op: 0.82, rim: 'pnRimQ', dx: 6, dy: -4 });
    // câmera: pousa e empurra devagar para ele; um soco leve em "negando"
    const z = lerp(1.0, 1.13, E.inOut(prog(t, 0, C[1]))) + 0.03 * EZ.snap(prog(t, T.negando, T.negando + 0.2)) * (1 - prog(t, T.negando + 0.2, T.negando + 1.2));
    return O(V(s, lerp(960, 990, prog(t, 0, C[1])), lerp(540, 580, prog(t, 0, C[1])), z, ...tremor(t, T.negando, 5, 0.3)) +
      ganchoTxt(t, 'POR QUE QUEM SACOU A ESPADA|POR JESUS O NEGOU?'), { vig: 1.45 });
  }
  // pulso que entra em t0 e some em d s (0 a 1 a 0)
  const pp = (t, t0, d = 0.4) => Math.sin(PI * prog(t, t0, t0 + d));

  // ================================================================ 1. o juramento no caminho do monte das Oliveiras
  function scCaminho(t) {
    const Y = 610;
    let s = ceu('noite', t, { lua: false, estrelas: 0.9, yMax: 520 }) + luaCheia(1500, 150, 54) + montanhas(t, { y: Y, hora: 'noite', alto: 0.55 });
    // o caminho de terra clara sob a lua, subindo para o monte
    s += `<path d="M -700 ${Y} L 2620 ${Y} L 2620 1600 L -700 1600 Z" fill="#1E1E2C"/><path d="M 420 1600 C 700 1000 1000 760 1180 ${Y + 6} L 1300 ${Y + 6} C 1260 760 1300 1000 1600 1600 Z" fill="#3A3A4C" ${stk(5, '#121018')}/>`;
    s += oliveiraNoite(230, 820, 2.4) + oliveiraNoite(1780, 760, 2.0) + oliveiraNoite(1560, 650, 1.1);
    // os outros discípulos, atrás, em silhueta
    [[1520, 760, 0.52, 1], [1630, 770, 0.5, 2], [980, 742, 0.46, 3]].forEach(([x, y, k, i]) => { s += figP(x, y, k, DISC(i), t, { sil: '#14121C', flip: i === 3 }); });
    // Jesus de frente, calmo, olhando para Pedro (sem halo)
    const jb = Math.sin(t * 1.3) * 2;
    s += fig({ x: 1270, y: 900, s: 0.82, c: JESUS, t, bob: jb, noShadow: true, tilt: -3, face: { look: [-0.7, 0.15], blink: piscar(t, 2), brow: [[-0.25, 0.25], [-0.25, 0.25]], curve: -0.05, mw: 20 },
      armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += brilho(1500, 150, 900, 0.12, 'jzGlowW');
    // Pedro de costas, grande à esquerda: abre a mão para Jesus em "jurado"; em "nunca te negarei" fecha a mão no peito
    const abre = E.inOut(prog(t, T.jurado - 0.3, T.jurado + 0.2)) * (1 - E.inOut(prog(t, T.nunca - 0.2, T.nunca + 0.25)));
    const peito = E.inOut(prog(t, T.nunca - 0.2, T.nunca + 0.25));
    const enfase = Math.sin(PI * prog(t, T.negarei - 0.05, T.negarei + 0.35));
    const maoR = kf2(t, [[C[1], [110, -140]], [T.jurado - 0.3, [110, -140]], [T.jurado + 0.2, [196, -300], EZ.over], [T.nunca - 0.2, [190, -290]], [T.nunca + 0.1, [150, -250]], [T.nunca + 0.3, [40, -232]]]);
    const P = costas({ x: 640, y: 1120, s: 1.28, c: PEDRO, t, noShadow: true, bob: Math.sin(t * 1.4) * 3 - 6 * enfase, lean: 2 * abre - 2 * enfase,
      tilt: lerp(4, -6, abre) + 6 * enfase, luz: [1, 0.35],
      armR: { to: [maoR[0], maoR[1] - 10 * enfase], hand: peito > 0.5 ? 'fist' : 'open', back: peito > 0.6 }, armL: { to: [-112, -140] } });
    s += sil(P.tudo, { op: 0.5, rim: 'pnRimF', dx: 5, dy: -4 });
    // câmera: aberta, aproxima do par durante o juramento e dá um empurrão em "negarei"
    const ap = E.inOut(prog(t, T.mesmo - 0.2, T.negarei + 0.4)), soco = 0.04 * EZ.snap(prog(t, T.negarei, T.negarei + 0.15)) * (1 - prog(t, T.negarei + 0.15, C[2]));
    const z = lerp(1.0, 1.16, ap) + 0.02 * prog(t, C[1], T.mesmo) + soco;
    return O(V(s, lerp(930, 960, ap), lerp(560, 580, ap), z), { vig: 1.5 });
  }

  // ================================================================ 2. a espada no jardim (João 18:10). Sem sangue.
  // Pedro (de costas, à esquerda) saca a espada, ergue e golpeia; o servo recua com a mão na orelha.
  function jardim(t, o = {}) {
    const Y = 640;
    let s = ceu('noite', t, { lua: false, estrelas: 0.6, yMax: 500 }) + luaCheia(1650, 120, 44, 0.9);
    s += `<path d="M -700 ${Y} C 200 ${Y - 40} 1400 ${Y + 20} 2620 ${Y - 20} L 2620 1600 L -700 1600 Z" fill="#17201A" ${stk(5, '#0A0C0A')}/>`;
    s += oliveiraNoite(-60, 760, 3.2) + oliveiraNoite(1960, 720, 2.6) + oliveiraNoite(620, 660, 1.4) + oliveiraNoite(1420, 650, 1.2);
    // os que vieram prender Jesus, com tochas, ao fundo (João 18:3)
    s += guardaTocha(860, 730, 0.66, t, 0) + guardaTocha(1560, 742, 0.7, t, 2, { flip: true }) + guardaTocha(1760, 760, 0.74, t, 4, { flip: true });
    s += brilho(1200, 720, 700, 0.3, 'pnLuzQ');
    return s;
  }
  // o servo, de frente (olhando para Pedro, à esquerda); dor: 0 a 1 (a mão na orelha, recuando)
  const servo = (t, x, y, s, dor, o = {}) => fig({ x, y, s, c: MALCO, t, flip: true, noShadow: true, lean: 9 * dor + (o.lean || 0), bob: Math.sin(t * 1.5) * 2,
    face: { look: [lerp(0.6, 0.2, dor), 0.05], blink: dor > 0.5 ? 0.35 : piscar(t, 5), wide: lerp(0.15, 0.55, dor), brow: [[-0.6 * dor, 0.3 + 0.3 * dor], [-0.6 * dor, 0.3 + 0.3 * dor]], curve: -0.5 * dor, mouth: dor > 0.5 ? 'o' : null, open: 0.3 * dor, mw: 22 },
    armR: { to: L2([112, -150], [96, -418], E.out(dor)), hand: dor > 0.5 ? 'open' : 'mitt' }, armL: { to: L2([-100, -150], [-150, -250], dor) } }).tudo;
  // o golpe congelado (usado também na memória da frase 8)
  function golpeCena(t, tGolpe, o = {}) {
    const dor = E.out(prog(t, tGolpe + 0.04, tGolpe + 0.3));
    let s = jardim(t);
    s += servo(t, 1240, 900, 0.98, dor);
    // Pedro: mão na cintura (a espada embainhada), saca, ergue e corta da direita para a esquerda do servo
    const t0 = T.saca;
    const mao = kf2(t, [[t0 - 0.4, [70, -150]], [t0, [60, -160]], [t0 + 0.35, [150, -300], EZ.out], [tGolpe - 0.32, [130, -470], E.inOut], [tGolpe - 0.06, [130, -470]], [tGolpe + 0.08, [236, -330], EZ.snap], [tGolpe + 0.9, [210, -300]], [tGolpe + 1.6, [170, -250]]]);
    const ang = kf(t, [[t0, 100], [t0 + 0.35, -40], [tGolpe - 0.32, -100], [tGolpe - 0.06, -104], [tGolpe + 0.08, -30, EZ.snap], [tGolpe + 1.6, 20]]);
    const brilhoE = Math.sin(PI * prog(t, t0 + 0.3, t0 + 0.7));
    const P = costas({ x: 700, y: 1090, s: 1.22, c: PEDRO, t, noShadow: true, lean: kf(t, [[tGolpe - 0.3, -3], [tGolpe + 0.08, 7, EZ.snap], [tGolpe + 1.2, 3]]), tilt: kf(t, [[tGolpe - 0.3, -4], [tGolpe + 0.08, 8, EZ.snap]]),
      armR: { to: mao, hand: 'fist', prop: espada(ang, brilhoE * 0.9) }, armL: { to: kf2(t, [[tGolpe - 0.3, [-110, -150]], [tGolpe + 0.08, [-150, -220], EZ.snap]]) }, luz: [1, 0.4] });
    s += sil(P.tudo, { op: 0.42, rim: 'pnRimQ', dx: 5, dy: -3 });
    // o risco do golpe
    const pw_ = prog(t, tGolpe - 0.06, tGolpe + 0.22);
    s += golpeRiscos(700 + 84 * 1.22, 1090 - 292 * 1.22, 260, -1.95, -0.35, pw_);
    return s;
  }
  function scEspada(t) {
    const tg = T.golpe;
    let s = golpeCena(t, tg);
    const flash = prog(t, tg + 0.05, tg + 0.08) * (1 - prog(t, tg + 0.08, tg + 0.35));
    const soco = 0.12 * EZ.snap(prog(t, tg + 0.02, tg + 0.14)) * (1 - 0.6 * E.inOut(prog(t, tg + 0.14, tg + 0.9)));
    const z = lerp(1.06, 1.12, prog(t, C[2], tg)) + soco + 0.03 * prog(t, tg, C[3]);
    const [sx, sy] = tremor(t, tg + 0.06, 22, 0.45);
    return O(V(s, lerp(980, 1010, prog(t, C[2], C[3])), 560, z, sx, sy) + (flash > 0 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(flash * 0.35)}"/>` : ''), { vig: 1.5 });
  }

  // ================================================================ 3. "antes de o galo cantar": a criada aponta; Pedro nega (Mateus 26:71-72)
  function scNega(t) {
    const F = { x: 1080, y: 790 };
    let s = patio(t, { cx: 520, cy: 470, cs: 0.46, luaX: 1260, luaY: 130 }) + galo(1640, 520, 1.15, '#0A080C');
    s += luzFogo(F.x, F.y - 40, 760, t, 0.9);
    // a criada aponta para ele
    const aponta = E.out(prog(t, T.galo - 0.1, T.cantar));
    s += fig({ x: 1440, y: 930, s: 0.95, c: CRIADA, t, flip: true, noShadow: true, lean: -3 * aponta, bob: Math.sin(t * 1.7) * 2,
      face: { look: [0.85, 0.05], blink: piscar(t, 3), brow: [[0.45 * aponta, 0.1], [0.45 * aponta, 0.1]], curve: -0.15, mw: 20 },
      armR: { to: L2([108, -140], [232, -318], aponta), hand: aponta > 0.5 ? 'point' : 'mitt' }, armL: { to: [-100, -140] } }).tudo;
    s += fogoPatio(F.x, F.y, 0.85, t);
    // Pedro, de costas: em "Não conheço esse homem" ergue as mãos abertas dos lados e balança a cabeça
    const nega = E.out(prog(t, T.nao - 0.2, T.nao + 0.15)) * (1 - E.inOut(prog(t, fim(3) + 0.1, fim(3) + 0.6)));
    const bal = nega * Math.sin((t - T.nao) * 9) * (1 - prog(t, T.homem3, fim(3) + 0.2));
    const P = costas({ x: 700, y: 1100, s: 1.2, c: PEDRO, t, noShadow: true, tilt: 2 + 7 * bal, hx: 6 * bal, lean: -2 * nega, bob: Math.sin(t * 1.4) * 3,
      armL: { to: L2([-110, -140], [-196, -296], nega), hand: 'open' }, armR: { to: L2([110, -140], [196, -296], nega), hand: 'open' }, luz: [1, 0.45] });
    s += sil(P.tudo, { op: 0.6, rim: 'pnRimQ', dx: 6, dy: -4 });
    // câmera: começa no galo do muro; em "cantar" corre até os dois; empurra na negação
    const vai = E.inOut(prog(t, T.cantar - 0.05, T.cantar + 0.55));
    const ap = E.inOut(prog(t, T.nao - 0.2, fim(3)));
    const cx = lerp(1600, 1030, vai), cy = lerp(430, lerp(570, 560, ap), vai), z = lerp(lerp(1.7, 1.8, prog(t, C[3], T.cantar)), lerp(1.04, 1.16, ap), vai);
    return O(V(s, cx, cy, z, ...tremor(t, T.nao, 6, 0.3)), { vig: 1.5 });
  }

  // ================================================================ 4. "E esse não era um discípulo qualquer": a câmera fecha na silhueta
  function scSilhueta(t) {
    let s = patio(t, { cx: 1600, cy: 520, cs: 0.4, luaX: 260 }) + luzFogo(1180, 640, 900, t, 1);
    s += fogoPatio(1180, 680, 0.9, t, { forca: 1.15 });
    const P = costas({ x: 900, y: 1330, s: 1.95, c: PEDRO, t, noShadow: true, bob: Math.sin(t * 1.2) * 3, tilt: 4,
      armR: { to: [150, -200], hand: 'open', back: true }, armL: { to: [-60, -200], back: true } });
    s += sil(P.tudo, { op: 1, rim: 'pnRimQ', dx: 7, dy: -6 });
    const k = E.inOut(prog(t, C[4], C[5] + 0.2));
    return O(V(s, lerp(940, 920, k), lerp(560, 520, k), lerp(1.0, 1.32, k)), { vig: 1.7 });
  }

  // ================================================================ 5. "Ele saiu do barco e andou sobre a água" (Mateus 14:29)
  function scAgua(t) {
    const Y = 560, t0 = C[5];
    let s = ceu('noite', t, { lua: false, estrelas: 0.7, yMax: 480 }) + luaCheia(1180, 150, 50) + montanhas(t, { y: Y, hora: 'noite', alto: 0.45 });
    s += marGal(t, { y: Y, bravo: 0.32, hora: 'noite', reflexo: 1180, reflexoOp: 0.9, seed: 52 });
    // Jesus de pé sobre a água, ao longe, de frente
    s += aneis(1500, 650, t, 0.35) + fig({ x: 1500, y: 650, s: 0.34, c: JESUS, t, noShadow: true, face: { look: [-0.2, 0.2], blink: piscar(t, 4) }, armR: { to: [150, -260], hand: 'open' }, armL: { to: [-104, -150] } }).tudo;
    // Pedro andando, de costas, saindo de perto do barco na direção de Jesus
    const u = E.inOut(prog(t, t0, C[6] + 0.3)), px = lerp(1000, 1140, u), py = lerp(900, 800, u), ps = lerp(0.84, 0.7, u);
    s += aneis(px, py, t * 1.3, ps * 1.2, 2);
    const wk = (t - t0) * 6.5;
    const P = costas({ x: px, y: py, s: ps, c: PEDRO, t, noShadow: true, walk: wk, armL: { to: [-150, -170] }, armR: { to: [150, -175] }, tilt: -3 });
    s += sil(P.tudo, { op: 0.55, rim: 'pnRimF', dx: 4, dy: -4 });
    // o barco à esquerda, perto da câmera, com os outros olhando
    const bl = balanco(t, 0.35, 0.8);
    const B = barcoGal(t, { x: 250, y: 840 + bl.dy, s: 0.5, rot: bl.rot, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.1 });
    const gente = [[-300, 4], [60, 2], [420, 6]].map(([x, i]) => fig({ x, y: BARCO.PISO, s: 1, c: DISC(i), t, flip: true, noShadow: true, face: { look: [0.9, -0.3], wide: 0.5, blink: piscar(t, i), brow: [[-0.3, 0.5], [-0.3, 0.5]] }, armR: { to: [110, -150] } }).tudo).join('');
    s += B.tudo(gente) + ondaFrente(t, { y: 860, bravo: 0.32, hora: 'noite', d: 0.85 });
    s += vento(t, { op: 0.18, n: 6, ang: 6, y0: 120, y1: 700 });
    const k = E.inOut(prog(t, t0, C[6]));
    return O(V(s, lerp(900, 1060, k), lerp(600, 580, k), lerp(1.04, 1.14, k)), { vig: 1.5 });
  }

  // ================================================================ 6. "Tu és o Cristo, o Filho do Deus vivo" (Mateus 16:16)
  function scCristo(t) {
    const Y = 640;
    let s = ceu('tarde', t, { solX: 1560, solY: 330 }) + montanhas(t, { y: Y, hora: 'tarde', alto: 0.7, seed: 64 }) + chaoTarde(Y + 10);
    // outros discípulos ao fundo
    [[300, 800, 0.62, 2], [450, 790, 0.6, 5], [1640, 800, 0.62, 7]].forEach(([x, y, k, i]) => { s += fig({ x, y, s: k, c: DISC(i), t, noShadow: false, flip: x > 960, face: { look: [x > 960 ? 0.6 : -0.6, 0], blink: piscar(t, i) } }).tudo; });
    // Jesus de frente, calmo, olhando Pedro
    s += fig({ x: 1240, y: 930, s: 1.02, c: JESUS, t, bob: Math.sin(t * 1.3) * 2, face: { look: [-0.75, 0.15], blink: piscar(t, 6), curve: 0.12, mw: 20 },
      armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += brilho(1560, 330, 700, 0.18, 'jzGlowW');
    // Pedro de costas, em primeiro plano à esquerda; em "Tu és o Cristo" estende a mão aberta para Jesus
    const ab = E.inOut(prog(t, T.tu - 0.3, T.tu + 0.2));
    const P = costas({ x: 560, y: 1220, s: 1.58, c: PEDRO, t, noShadow: true, bob: Math.sin(t * 1.4) * 3, tilt: lerp(3, -5, ab), lean: 2 * ab,
      armR: { to: L2([112, -140], [204, -300], ab), hand: 'open' }, armL: { to: [-112, -140] }, luz: [1, 0.25] });
    s += P.tudo;
    const k = E.inOut(prog(t, C[6], C[7]));
    return O(V(s, lerp(930, 1010, k), lerp(560, 545, k), lerp(1.0, 1.13, k)) + tinta('#2A1A3A', 0.12 * prog(t, T.vivo, C[7] + 0.2)), { vig: 1.3 });
  }

  // ================================================================ 7. "O nome dele era Pedro.": o rosto aparece em "Pedro"
  // Pedro de frente, em silhueta contra o muro (a fogueira à esquerda, fora do quadro, só contorna); em "Pedro" o fogo
  // se aviva, a luz pega o rosto, clarão quente, empurrão de câmera.
  const rostoPedro = (t, o = {}) => ({ look: [-0.45, 0.25], blink: piscar(t, 1.3), brow: [[-0.55, 0.45], [-0.55, 0.45]], curve: -0.3, mw: 22, lid: 0.1, ...o });
  function scNome(t) {
    const tP = T.P, rev = E.out(prog(t, tP - 0.02, tP + 0.16)), aviva = pp(t, tP - 0.05, 0.9);
    let s = patio(t, { cx: 1500, cy: 470, cs: 0.42, luaX: 300, luaY: 140, fx: 300, porta: 1500 });
    s += luzFogo(330, 860, 1100 + 300 * aviva, t, 0.55 + 0.55 * rev);
    const P = fig({ x: 980, y: 1215, s: 1.55, c: PEDRO, t, noShadow: true, bob: Math.sin(t * 1.3) * 3, tilt: -3 + 2 * Math.sin(t * 0.8),
      face: rostoPedro(t), armL: { to: [-100, -140] }, armR: { to: [104, -140] } });
    s += sil(P.tudo, { op: 1 - rev, rim: 'pnRimQ', dx: -7, dy: -4, rimOp: 1 });
    // a luz do fogo no lado esquerdo dele (depois de revelado)
    if (rev > 0.01) s += OP(rev, `<g style="mix-blend-mode:screen">${brilho(700, 560, 520, 0.42 + 0.2 * aviva, 'pnLuzQ')}</g>`);
    s += fogoPatio(330, 940, 1.05, t, { forca: 1 + 0.9 * aviva });
    const pre = E.inOut(prog(t, C[7], tP)), soco = 0.1 * EZ.snap(prog(t, tP, tP + 0.12)) * (1 - 0.5 * E.inOut(prog(t, tP + 0.12, tP + 0.8)));
    const z = lerp(1.0, 1.1, pre) + soco + 0.03 * prog(t, tP, C[8]);
    const [sx, sy] = tremor(t, tP, 14, 0.4);
    const flash = t < tP ? 0 : 0.42 * (1 - prog(t, tP, tP + 0.5));
    return O(V(s, lerp(930, 960, pre), lerp(560, 520, pre), z, sx, sy) + (flash > 0.004 ? `<rect width="${W}" height="${H}" fill="#FFE6B8" opacity="${r3(flash)}"/>` : ''), { vig: 1.6 - 0.3 * rev });
  }

  // ================================================================ 8. o parente de Malco (João 18:26), com a memória do jardim
  function scParente(t) {
    const F = { x: 1060, y: 820 }, ap = E.out(prog(t, T.reconh - 0.2, T.reconh + 0.25));
    let s = patio(t, { cx: 560, cy: 470, cs: 0.44, luaX: 1300, luaY: 130, fx: F.x, porta: 1700 }) + luzFogo(F.x, F.y - 40, 800, t, 0.95);
    // o parente de Malco, à direita, olhando Pedro; em "reconheceram" aponta
    s += fig({ x: 1460, y: 1010, s: 1.08, c: PARENTE, t, flip: true, noShadow: true, lean: -3 * ap, bob: Math.sin(t * 1.5) * 2,
      face: { look: [0.85, 0.1], blink: piscar(t, 8), lid: 0.25 * (1 - ap), brow: [[0.5 * ap, 0.05], [0.5 * ap, 0.05]], curve: -0.2, mw: 20 },
      armR: { to: L2([108, -140], [236, -312], ap), hand: ap > 0.5 ? 'point' : 'mitt' }, armL: { to: [-100, -140] } }).tudo;
    s += fogoPatio(F.x, F.y, 0.8, t);
    // Pedro de frente, à esquerda, perto do fogo: quando é apontado, olha para ele, assustado
    const susto = E.out(prog(t, T.reconh, T.reconh + 0.3));
    const P = fig({ x: 640, y: 1150, s: 1.3, c: PEDRO, t, noShadow: true, bob: Math.sin(t * 1.3) * 3, tilt: lerp(-2, 5, susto), lean: -2 * susto,
      face: rostoPedro(t, { look: L2([0.3, 0.45], [0.95, 0.05], susto), wide: 0.45 * susto, lid: 0.12 * (1 - susto), brow: [[-0.7, 0.5 + 0.2 * susto], [-0.7, 0.5 + 0.2 * susto]] }),
      armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [60, -210], susto), hand: 'fist' } });
    s += P.tudo + OP(0.6, brilho(860, 500, 360, 0.4, 'pnLuzQ'));
    // câmera: "um detalhe": devagar para o parente; no ponto, empurra; depois da memória, fecha em Pedro
    const vai = E.inOut(prog(t, T.detalhe, T.reconh)), volta = E.inOut(prog(t, T.ferido - 0.2, C[9]));
    const cx = lerp(lerp(900, 1120, vai), 760, volta), cy = lerp(560, 500, volta), z = lerp(1.0 + 0.1 * vai + 0.05 * EZ.snap(prog(t, T.reconh, T.reconh + 0.2)), 1.38, volta);
    let cena = V(s, cx, cy, z, ...tremor(t, T.reconh, 6, 0.3));
    // a memória: o golpe no jardim, em sépia, de "parente" até "ferido"
    const m0 = T.parente - 0.05, m1 = T.ferido + 0.05;
    if (t >= m0 && t < m1) {
      const tm = T.golpe + 0.55 + (t - m0) * 0.25;                       // o instante logo depois do golpe, quase parado
      const mem = memoria(olhar(golpeCena(tm, T.golpe), 1160, 560, lerp(1.25, 1.42, prog(t, m0, m1))), t, m0);
      return { svg: PN_DEFS + mem.svg, html: '' };
    }
    const volta2 = 1 - prog(t, m1, m1 + 0.22);
    return O(cena + (t >= m1 && volta2 > 0 ? `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.6 * volta2)}"/>` : ''), { vig: 1.5 });
  }

  // ================================================================ 9-10. sete momentos: sete selos acendem sobre ele
  function scSete(t) {
    const F = { x: 1300, y: 900 };
    let s = patio(t, { cx: 260, cy: 520, cs: 0.4, luaX: 1700, luaY: 120, fx: F.x, porta: null, topo: 600, y: 780 }) + luzFogo(F.x, F.y - 40, 800, t, 0.9);
    s += escuro(0.28) + brilho(960, 250, 900, 0.16 + 0.1 * prog(t, T_MARCA(1), T_MARCA(7) + 0.3));
    const P = fig({ x: 860, y: 1170, s: 1.3, c: PEDRO, t, noShadow: true, bob: Math.sin(t * 1.2) * 3, tilt: 4,
      face: rostoPedro(t, { look: [0.4, 0.6], lid: 0.3 }), armL: { to: [-60, -170], hand: 'mitt' }, armR: { to: [70, -175], hand: 'mitt' } });
    s += P.tudo + OP(0.7, brilho(1100, 600, 420, 0.5, 'pnLuzQ'));
    s += fogoPatio(F.x, F.y, 0.95, t);
    // os sete selos em arco, por cima: cada um bate e assenta; em "cada um tem uma pista" pulsam na ordem
    const bate = [1, 2, 3, 4, 5, 6, 7].reduce((a, n) => a + (t >= T_MARCA(n) ? Math.max(0, 1 - (t - T_MARCA(n)) / 0.22) : 0), 0);
    for (let n = 1; n <= 7; n++) {
      const a = (n - 4) / 3, x = 960 + a * 690, y = 150 + a * a * 150, tn = T_MARCA(n);
      if (t < tn - 0.12) continue;
      const k = EZ.snap(prog(t, tn - 0.12, tn + 0.1)), pu = Math.sin(PI * prog(t, T.cada + (n - 1) * 0.2, T.cada + (n - 1) * 0.2 + 0.45));
      s += brilho(x, y, 150 * (1 + pu), 0.35 * (1 - prog(t, tn, tn + 0.5)) + 0.55 * pu) + seloN(x, y, 0.52 * lerp(1.8, 1, k) * (1 + 0.18 * pu) * (n === 7 ? 1.08 : 1), n, clamp(prog(t, tn - 0.12, tn)));
    }
    const z = lerp(1.06, 1.0, E.out(prog(t, C[9], T_MARCA(1)))) + 0.012 * bate + 0.05 * prog(t, T.cada, C[10]);
    return O(V(s, 960, lerp(520, 500, prog(t, C[9], C[10])), z, ...tremor(t, T_MARCA(7), 8, 0.3)), { vig: 1.4 });
  }

  // ================================================================ 11. as duas fogueiras: o pátio à noite e a praia ao amanhecer (João 18:18; 21:9)
  function scDuas(t) {
    const aviva = pp(t, T.fogueiras - 0.05, 1.0);
    // à esquerda, o pátio à noite
    let A = patio(t, { cx: 260, cy: 470, cs: 0.4, luaX: 700, luaY: 140, fx: 480, porta: null }) + luzFogo(480, 760, 800, t, 1);
    A += fogoPatio(480, 780, 1.0, t, { forca: 1 + 0.6 * aviva });
    // à direita, a praia ao amanhecer: o mar, a areia, as brasas com peixe e o pão
    let B = ceu('aurora', t, { solX: 1650, solY: 470 }) + marGal(t, { y: 560, bravo: 0.08, hora: 'aurora', reflexo: 1650, seed: 71 }) + praia(t, { lado: 'baixo', y: 720, hora: 'aurora' });
    B += brasasPeixe(1420, 780, 1.3, t + 0.5) + OP(aviva, brilho(1420, 740, 320, 0.5 * aviva, 'pnFogo'));
    const id = 'pnDv' + (UID++);
    const mask = `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="860" y1="0" x2="1060" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${id}" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="8000" height="8000"><rect x="-3000" y="-3000" width="8000" height="8000" fill="url(#${id}g)"/></mask>`;
    const s = A + mask + `<g mask="url(#${id})">${B}</g>`;
    // câmera: perto da fogueira do pátio; em "João" corre para a da praia; em "duas" abre e para entre as duas
    const vai = E.inOut(prog(t, T.joao - 0.15, T.joao + 0.55)), abre = E.inOut(prog(t, T.duas - 0.25, T.fogueiras + 0.5));
    const cx = lerp(lerp(500, 1420, vai), 960, abre), cy = lerp(660, 560, abre), z = lerp(lerp(1.55, 1.62, prog(t, C[10], T.joao)), 1.02, abre);
    const fade = E.inOut(prog(t, T_FIM() + 0.2, DURATION - 0.05)), entra = 1 - prog(t, C[10], C[10] + 0.25);
    return O(V(s, cx, cy, z) + escuro(Math.max(fade, entra)), { vig: 1.35 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: C[0], b: C[1], f: scAbre, ref: null, cut: true },
    { a: C[1], b: C[2], f: scCaminho, ref: [[seg(1), 'Marcos 14:31']], cut: true },
    { a: C[2], b: C[3], f: scEspada, ref: [[seg(2), 'João 18:10']], cut: true },
    { a: C[3], b: C[4], f: scNega, ref: [[seg(3), 'Mateus 26:72']], cut: true },
    { a: C[4], b: C[5], f: scSilhueta, ref: null, cut: true },
    { a: C[5], b: C[6], f: scAgua, ref: [[seg(5), 'Mateus 14:29']], cut: true },
    { a: C[6], b: C[7], f: scCristo, ref: [[seg(6), 'Mateus 16:16']], cut: true },
    { a: C[7], b: C[8], f: scNome, ref: null, cut: true },
    { a: C[8], b: C[9], f: scParente, ref: [[seg(8), 'João 18:26']], cut: true },
    { a: C[9], b: C[10], f: scSete, ref: null, cut: true },
    { a: C[10], b: C[11], f: scDuas, ref: [[seg(11), 'João 18:18; 21:9']], cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    // 0. o pátio
    [0, 'sino_grave', 0.36], [0, 'fogo', 0.36, C[1] + 0.2], [0, 'grilos', 0.4, C[1] + 0.2], [T.negando, 'brasas', 0.4],
    // 1. o caminho: grilos, o pano do gesto
    [C[1] - 0.15, 'whoosh2', 0.3], [C[1], 'grilos', 0.42, C[2] - C[1]], [C[1], 'vento_a', 0.26, C[2] - C[1]], [T.jurado - 0.25, 'pano', 0.32], [T.nunca - 0.15, 'pano', 0.3],
    // 2. a espada
    [C[2] - 0.15, 'whoosh2', 0.36], [C[2], 'tocha', 0.4, C[3] - C[2]], [C[2], 'grilos', 0.3, C[3] - C[2]], [T.saca + 0.05, 'espada', 0.62],
    [T.golpe - 0.12, 'whoosh2', 0.55], [T.golpe + 0.05, 'corte', 0.7], [T.golpe + 0.12, 'agarra', 0.45],
    // 3. a criada e a negação
    [C[3] - 0.15, 'whoosh2', 0.32], [C[3], 'fogo', 0.36, C[5] - C[3]], [T.cantar, 'whoosh2', 0.42], [T.nao - 0.1, 'pano', 0.4], [T.nao, 'baque', 0.4],
    // 4. a silhueta
    [C[4], 'coracao', 0.5], [C[4] + 1.0, 'coracao', 0.42],
    // 5. o mar: vento, os passos na água
    [C[5] - 0.15, 'whoosh2', 0.36], [C[5], 'vento_a', 0.42, C[6] - C[5] + 0.2], [C[5], 'ondas', 0.5, C[6] - C[5] + 0.2],
    ...[0, 1, 2, 3, 4, 5].map((i) => [C[5] + 0.2 + i * (PI / 6.5), 'passo_agua', 0.45]),
    // 6. a tarde: brisa
    [C[6] - 0.15, 'whoosh2', 0.3], [C[6], 'brisa', 0.36, C[7] - C[6]], [T.tu - 0.25, 'pano', 0.3],
    // 7. o nome: o riser até "Pedro", o impacto e o fogo que se aviva
    [C[7] - 0.15, 'whoosh2', 0.3], [C[7], 'fogo', 0.3, C[8] - C[7] + 0.5], [T.P - 1.5, 'voo', 0.55, 1.5], [T.P, 'nome', 1], [T.P - 0.02, 'fogo_sobe', 0.55],
    // 8. o parente: o fogo baixo, a memória
    [C[8], 'fogo', 0.32, C[9] - C[8]], [C[8], 'grilos', 0.3, C[9] - C[8]], [T.reconh, 'baque', 0.3], [T.parente - 0.4, 'sugada', 0.45],
    [T.parente - 0.02, 'projetor', 0.32, T.ferido - T.parente + 0.1], [T.parente + 0.1, 'espada', 0.28], [T.ferido + 0.05, 'whoosh2', 0.45],
    // 9-10. os sete selos
    [C[9] - 0.15, 'whoosh2', 0.3], [C[9], 'fogo', 0.3, C[10] - C[9]], ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_MARCA(n), 'marca', 0.44 + 0.04 * n]), [T_MARCA(7) + 0.02, 'tambor', 0.55],
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T.cada + (n - 1) * 0.2, 'tique', 0.3]),
    // 11. as duas fogueiras
    [C[10], 'fogo', 0.36, T.joao - C[10] + 0.4], [T.joao - 0.15, 'whoosh2', 0.45], [T.joao + 0.1, 'brasas', 0.45, DURATION - T.joao], [T.joao + 0.1, 'ondas', 0.3, DURATION - T.joao],
    [T.duas - 0.25, 'whoosh2', 0.35], [T.fogueiras, 'fogo_sobe', 0.5], [T_FIM(), 'fim', 1],
  ];
  return { cenas, som };
})();
