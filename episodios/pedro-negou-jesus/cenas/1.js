// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 11), de LIMITES[0] = 0 a LIMITES[1].
// Pedro fica de costas ou em silhueta até a palavra "Pedro" (frase 7): a escada (o pátio com a cruz no monte, o
// juramento no caminho, a espada no jardim, "não conheço esse homem" com o galo, o mar, "Tu és o Cristo") vai subindo sem
// mostrar o rosto; em "Pedro" a fogueira se acende e o rosto aparece. Depois: o parente de Malco (com a memória do
// jardim), os sete selos e as duas fogueiras (o pátio à noite e a praia ao amanhecer).
// Fica fora de um IIFE só o que o tempos_som.cjs lê (T_PEDRO, T_MARCA, T_FIM).
const T_PEDRO = () => pw(7, 'Pedro');                                   // o rosto aparece aqui (e o impacto do som)
// os sete selos: um por palavra em "passou por sete momentos" e os três últimos na pausa antes de "Em cada um"
const T_MARCA = (n) => [pw(9, 'passou'), pw(9, 'por'), pw(9, 'sete'), pw(9, 'momentos'), pw(9, 'momentos') + 0.4, pw(9, 'momentos') + 0.7, pw(9, 'momentos') + 1.0][n - 1];
const T_FIM = () => fim(11) + 0.14;

const BLOCO_1 = (() => {
  // ================================================================ utilidades
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escuro = (op, cor = '#05040A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const O = (svg, o = {}) => out(PN_DEFS + svg, o);
  const pp = (t, t0, d = 0.4) => Math.sin(PI * prog(t, t0, t0 + d));      // pulso: 0 a 1 a 0 em d s
  const soco = (t, t0, k, d = 0.9) => k * EZ.snap(prog(t, t0, t0 + 0.14)) * (1 - 0.6 * E.inOut(prog(t, t0 + 0.14, t0 + d)));   // empurrão de câmera
  const fagulhas = (t, x, y, w, h, n, seed) => ciscos(t, x, y, w, h, n, seed, '#FFC46A');
  const poeiraLua = (t, n, seed) => ciscos(t, -200, -100, 2300, 1200, n, seed, '#DDE4FF');
  // braço inteiro esticado na direção (graus) a partir do ombro direito (84, -292): a mão a 176 do ombro, sem dobrar
  const esticado = (ang, d = 176) => [84 + Math.cos((ang * PI) / 180) * d, -292 + Math.sin((ang * PI) / 180) * d];
  // mão do fig no mundo (pés em x, y; escala s; lean em graus): para o rastro da espada
  const mundo = (x, y, s, lean, p) => { const a = (lean * PI) / 180; return [x + (p[0] * Math.cos(a) - p[1] * Math.sin(a)) * s, y + (p[0] * Math.sin(a) + p[1] * Math.cos(a)) * s]; };

  // ================================================================ tempos
  const T = {
    negando: pw(0, 'negando'),
    jurado: pw(1, 'jurado'), mesmo: pw(1, 'mesmo'), nunca: pw(1, 'nunca'), negarei: pw(1, 'negarei'),
    saca: pw(2, 'jardim') - 0.05, golpe: pw(2, 'cortou'), defender: pw(2, 'defender'),
    galo: pw(3, 'galo'), cantar: pw(3, 'cantar'), disse: pw(3, 'disse'), nao: pw(3, 'não'), homem3: pw(3, 'homem'),
    disc: pw(4, 'discípulo'),
    saiu: pw(5, 'saiu'), andou: pw(5, 'andou'), agua: pw(5, 'água'),
    tu: pw(6, 'tu'), cristo: pw(6, 'cristo'), vivo: pw(6, 'vivo'),
    P: T_PEDRO(),
    detalhe: pw(8, 'detalhe'), reconh: pw(8, 'reconheceram'), parente: pw(8, 'parente'), homem8: pw(8, 'homem'), ferido: pw(8, 'ferido'),
    sete: pw(9, 'sete'), cada: pw(10, 'cada'), pista: pw(10, 'pista'), porque: pw(10, 'porquê'),
    livro: pw(11, 'livro'), joao: pw(11, 'joão'), duas: pw(11, 'duas'), fogueiras: pw(11, 'fogueiras'),
  };
  T.galo2 = fim(3) - 0.45;                                               // o galo canta de novo no fim da frase
  const C = [0, at(1), at(2), at(3), at(4), at(5), at(6), at(7), at(8), at(9), at(11), Math.max(LIMITES[1], DURATION)]; // cortes (na prévia a última vai até o fim do vídeo)

  // ================================================================ o pátio: fundo (céu, lua, monte, cruz) e frente (muro)
  const patioFundo = (t, o = {}) => noiteCruz(t, { cx: o.cx ?? 1480, cy: o.cy ?? 400, cs: o.cs ?? 0.62, lado: o.lado ?? -1, brilho: o.brilho || 0 });
  const patioMuro = (t, o = {}) => muroPatio(t, { y: o.y ?? 720, topo: o.topo ?? 580, fx: o.fx ?? 1100, porta: o.porta === undefined ? 260 : o.porta });

  // ================================================================ 0. o pátio à noite, a cruz no monte, um homem de costas
  // "Por que o homem que sacou a espada por Jesus acabou negando Jesus?" Texto do gancho por cima até o fim da frase.
  function scAbre(t) {
    const F = { x: 1150, y: 790 };
    const fundo = patioFundo(t, { cx: 1715, cy: 480, cs: 0.62, lado: 1 });
    let s = patioMuro(t, { fx: F.x }) + luzFogo(F.x, F.y - 40, 800, t, 0.95);
    s += guardaTocha(390, 730, 0.62, t, 1, { flip: true });
    s += fogoPatio(F.x, F.y, 0.95, t, { forca: 1 + 0.25 * pp(t, T.negando, 0.5) });
    // Pedro de costas, as duas mãos estendidas para o fogo, se aquecendo (João 18:18); respira e esfrega as mãos
    const r_ = resp(t), esf = Math.sin(t * 3.1) * 8;
    const P = costas({ x: 860, y: 1090, s: 1.18, c: PEDRO, t, bob: r_ * 3, squash: 0.012 * r_, tilt: 4 + Math.sin(t * 0.9) * 2, lean: 6, noShadow: true, luz: [1, 0.6],
      armR: { to: [258 + esf, -250 - esf * 0.5], hand: 'open' }, armL: { to: [214 - esf, -338 + esf * 0.5], hand: 'open', back: true, l1: 150, l2: 140 } });
    s += sil(P.tudo, { op: 0.55, rim: 'pnRimQ', dx: 7, dy: -4 }) + calor(1080, 760, 200, 0.5);
    s += fagulhas(t, 900, 300, 600, 500, 16, 3);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, 0, C[1]))) + soco(t, T.negando, 0.035, 1.1);
    const cx = lerp(960, 975, prog(t, 0, C[1])), cy = lerp(560, 590, prog(t, 0, C[1]));
    return O(V2(fundo, s, cx, cy, z, ...tremor(t, T.negando, 5, 0.3)) + ganchoTxt(t, 'POR QUE QUEM SACOU A ESPADA|POR JESUS O NEGOU?'), { vig: 1.45 });
  }

  // ================================================================ 1. o juramento no caminho do monte das Oliveiras
  function scCaminho(t) {
    const Y = 610;
    const fundo = ceu('noite', t, { lua: false, estrelas: 0.9, yMax: 520 }) + luaCheia(1500, 150, 54) + montanhas(t, { y: Y, hora: 'noite', alto: 0.55 });
    let s = `<path d="M -700 ${Y} L 2620 ${Y} L 2620 1600 L -700 1600 Z" fill="#1E1E2C"/><path d="M 420 1600 C 700 1000 1000 760 1180 ${Y + 6} L 1300 ${Y + 6} C 1260 760 1300 1000 1600 1600 Z" fill="#3A3A4C" ${stk(5, '#121018')}/>`;
    s += olive(1780, 760, 2.0, '#22301F', '#18241A', '#0A0C0A') + olive(1560, 650, 1.1, '#22301F', '#18241A', '#0A0C0A');
    [[1520, 760, 0.52, 1], [1630, 770, 0.5, 2], [980, 742, 0.46, 3]].forEach(([x, y, k, i]) => { s += figP(x, y, k, DISC(i), t, { sil: '#14121C', flip: i === 3 }); });
    // Jesus de frente, calmo, olhando para Pedro (sem halo); respira e pisca
    s += fig({ x: 1270, y: 900, s: 0.82, c: JESUS, t, bob: resp(t, 1) * 2, squash: 0.01 * resp(t, 1), noShadow: true, tilt: -3, face: { look: [-0.7, 0.15], blink: piscar(t, 2), brow: [[-0.25, 0.25], [-0.25, 0.25]], curve: -0.05, mw: 20 },
      armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += brilho(1500, 150, 900, 0.12, 'jzGlowW');
    // Pedro de costas, grande à esquerda: abre a mão em "jurado"; em "nunca te negarei" fecha a mão no peito e se inclina
    const abre = E.inOut(prog(t, T.jurado - 0.3, T.jurado + 0.2)) * (1 - E.inOut(prog(t, T.nunca - 0.2, T.nunca + 0.25)));
    const peito = E.inOut(prog(t, T.nunca - 0.2, T.nunca + 0.25));
    const enfase = pp(t, T.negarei - 0.05, 0.4);
    const maoR = kf2(t, [[C[1], [110, -140]], [T.jurado - 0.3, [110, -140]], [T.jurado + 0.2, [196, -300], EZ.over], [T.nunca - 0.2, [190, -290]], [T.nunca + 0.1, [150, -250]], [T.nunca + 0.3, [40, -232]]]);
    const P = costas({ x: 640, y: 1120, s: 1.28, c: PEDRO, t, noShadow: true, bob: resp(t) * 3 - 6 * enfase, squash: 0.012 * resp(t), lean: 2 * abre - 2 * enfase,
      tilt: lerp(4, -6, abre) + 6 * enfase, luz: [1, 0.35],
      armR: { to: [maoR[0], maoR[1] - 10 * enfase], hand: peito > 0.5 ? 'fist' : 'open', back: peito > 0.6 }, armL: { to: [-112, -140] } });
    s += sil(P.tudo, { op: 0.5, rim: 'pnRimF', dx: 5, dy: -4 });
    s += olive(230, 820, 2.4, '#1A2418', '#121A12', '#060806');                // folhagem perto da câmera (paralaxe maior)
    s += poeiraLua(t, 20, 4);
    const ap = E.inOut(prog(t, T.mesmo - 0.2, T.negarei + 0.4));
    const z = lerp(1.0, 1.16, ap) + 0.02 * prog(t, C[1], T.mesmo) + soco(t, T.negarei, 0.045);
    return O(V2(fundo, s, lerp(930, 960, ap) + 20 * prog(t, C[1], C[2]), lerp(560, 580, ap), z, 0, 0, 0.35), { vig: 1.5 });
  }

  // ================================================================ 2. a espada no jardim (João 18:10-11). Sem sangue.
  // Preparação (a espada sobe), arco com rastro, impacto na orelha (a ponta para na orelha, não atravessa a cabeça),
  // o servo recua com a mão na orelha, os guardas se assustam e Jesus ergue a mão para Pedro ("Guarde a espada!", 18:11).
  const jardimFundo = (t) => ceu('noite', t, { lua: false, estrelas: 0.6, yMax: 500 }) + luaCheia(1650, 120, 44, 0.9);
  function jardim(t, imp) {
    const Y = 640;
    let s = `<path d="M -700 ${Y} C 200 ${Y - 40} 1400 ${Y + 20} 2620 ${Y - 20} L 2620 1600 L -700 1600 Z" fill="#17201A" ${stk(5, '#0A0C0A')}/>`;
    s += olive(1960, 720, 2.6, '#22301F', '#18241A', '#0A0C0A') + olive(620, 660, 1.4, '#22301F', '#18241A', '#0A0C0A') + olive(1420, 650, 1.2, '#22301F', '#18241A', '#0A0C0A');
    const sus = -8 * pp(imp.t, imp.t0 + 0.05, 0.35);                    // os guardas dão um pulo para trás no golpe
    s += guardaTocha(860, 730 + sus, 0.66, t, 0) + guardaTocha(1800, 742 + sus, 0.7, t, 2, { flip: true }) + guardaTocha(1930, 760 + sus, 0.74, t, 4, { flip: true });
    // Jesus no fundo, entre as tochas: depois do golpe ergue a mão aberta para Pedro
    const ergue = E.out(prog(imp.t, imp.t0 + 0.35, imp.t0 + 0.75));
    s += fig({ x: 1640, y: 770, s: 0.6, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 2) * 2, lean: -3 * ergue,
      face: { look: [0.8, 0.1], blink: piscar(t, 7), brow: [[-0.2 * ergue, 0.2 + 0.2 * ergue], [-0.2 * ergue, 0.2 + 0.2 * ergue]], curve: -0.1, mw: 20 },
      armR: { to: L2([104, -140], esticado(-35), ergue), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += brilho(1250, 720, 760, 0.3, 'pnLuzQ');
    return s;
  }
  // o servo (Malco), de frente para Pedro; dor 0 a 1: a mão na orelha, recuando
  const servo = (t, x, y, s, dor) => fig({ x: x + 46 * dor, y, s, c: MALCO, t, flip: true, noShadow: true, lean: 10 * dor, bob: resp(t, 3) * 2,
    face: { look: [lerp(0.6, 0.2, dor), 0.05], blink: dor > 0.5 ? 0.35 : piscar(t, 5), wide: lerp(0.15, 0.6, dor), brow: [[-0.6 * dor, 0.3 + 0.3 * dor], [-0.6 * dor, 0.3 + 0.3 * dor]], curve: -0.5 * dor, mouth: dor > 0.5 ? 'o' : null, open: 0.3 * dor, mw: 22 },
    armR: { to: L2([112, -150], [96, -418], E.out(dor)), hand: dor > 0.5 ? 'open' : 'mitt' }, armL: { to: L2([-100, -150], [-160, -240], dor), hand: 'open' } }).tudo;
  // a espada: mão e ângulo no tempo (o mesmo desenho serve para o rastro)
  const PX = 700, PY = 1090, PS = 1.22;
  function golpeMao(t, tg) {
    const t0 = T.saca;
    const mao = kf2(t, [[t0 - 0.4, [70, -150]], [t0, [60, -160]], [t0 + 0.3, [150, -300], EZ.out], [tg - 0.34, [110, -476], E.inOut], [tg - 0.07, [100, -470]], [tg + 0.06, [180, -300], EZ.snap], [tg + 0.5, [150, -262]], [tg + 1.3, [120, -240]]]);
    const ang = kf(t, [[t0, 100], [t0 + 0.3, -40], [tg - 0.34, -104], [tg - 0.07, -112], [tg + 0.06, -42, EZ.snap], [tg + 0.5, 40], [tg + 1.3, 70]]);
    const lean = kf(t, [[tg - 0.34, -2], [tg - 0.07, -5], [tg + 0.06, 7, EZ.snap], [tg + 1.2, 3]]);
    return { mao, ang, lean };
  }
  const ponta = (m, k = 1) => { const h = mundo(PX, PY, PS, m.lean, m.mao), a = ((m.ang + m.lean) * PI) / 180; return [h[0] + Math.cos(a) * 250 * PS * k, h[1] + Math.sin(a) * 250 * PS * k]; };
  function golpeCena(t, tg) {
    const dor = E.out(prog(t, tg + 0.04, tg + 0.3));
    let s = jardim(t, { t, t0: tg });
    s += servo(t, 1240, 900, 0.98, dor);
    // o rastro do arco: a faixa entre a ponta e o meio da lâmina nos últimos 0,14 s
    if (t > tg - 0.12 && t < tg + 0.22) {
      const pts = [], meio = [];
      for (let i = 0; i <= 8; i++) { const ti = Math.min(t, tg + 0.06) - 0.12 * (1 - i / 8), m = golpeMao(ti, tg); pts.push(ponta(m)); meio.push(ponta(m, 0.8 + 0.15 * (1 - i / 8))); }
      const op = 0.55 * (1 - prog(t, tg + 0.06, tg + 0.22));
      s += `<path d="${M_(pts)} L ${meio.slice().reverse().map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L ')} Z" fill="#EAF0FF" opacity="${r3(op)}"/>`;
    }
    const m = golpeMao(t, tg), brilhoE = pp(t, T.saca + 0.25, 0.45);
    const P = costas({ x: PX, y: PY, s: PS, c: PEDRO, t, noShadow: true, lean: m.lean, tilt: kf(t, [[tg - 0.3, -4], [tg + 0.06, 8, EZ.snap], [tg + 1, 3]]), bob: resp(t) * 3 + 8 * pp(t, tg - 0.34, 0.3),
      armR: { to: m.mao, hand: 'fist', prop: espada(m.ang, brilhoE * 0.9) }, armL: { to: kf2(t, [[tg - 0.3, [-110, -150]], [tg + 0.06, [-150, -220], EZ.snap], [tg + 1.2, [-120, -160]]]) }, luz: [1, 0.4] });
    s += sil(P.tudo, { op: 0.42, rim: 'pnRimQ', dx: 5, dy: -3 });
    // o impacto: uma estrela de luz na ponta, na orelha
    const imp = pp(t, tg + 0.05, 0.22);
    if (imp > 0.01) { const [ix, iy] = ponta(golpeMao(tg + 0.06, tg)); s += brilho(ix, iy, 160, 0.9 * imp, 'jzGlowW') + `<path d="M ${f1(ix)} ${f1(iy - 70 * imp)} L ${f1(ix + 14)} ${f1(iy - 14)} L ${f1(ix + 70 * imp)} ${f1(iy)} L ${f1(ix + 14)} ${f1(iy + 14)} L ${f1(ix)} ${f1(iy + 70 * imp)} L ${f1(ix - 14)} ${f1(iy + 14)} L ${f1(ix - 70 * imp)} ${f1(iy)} L ${f1(ix - 14)} ${f1(iy - 14)} Z" fill="#FFFFFF" opacity="${r3(imp)}"/>`; }
    s += olive(-60, 760, 3.2, '#1A2418', '#121A12', '#060806');
    return s;
  }
  function scEspada(t) {
    const tg = T.golpe, s = golpeCena(t, tg);
    const flash = prog(t, tg + 0.05, tg + 0.08) * (1 - prog(t, tg + 0.08, tg + 0.35));
    const z = lerp(1.04, 1.1, E.inOut(prog(t, C[2], tg - 0.1))) + soco(t, tg + 0.02, 0.12) + 0.03 * prog(t, tg, C[3]);
    const [sx, sy] = tremor(t, tg + 0.06, 22, 0.45);
    return O(V2(jardimFundo(t), s, lerp(980, 1020, prog(t, C[2], C[3])), 560, z, sx, sy, 0.35) + (flash > 0 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(flash * 0.35)}"/>` : ''), { vig: 1.5 });
  }

  // ================================================================ 3. "antes de o galo cantar": o galo, a criada aponta, Pedro nega (Mateus 26:71-72)
  const GALO = { x: 1620, y: 492, s: 1.0 };                              // em cima do muro
  function scNega(t) {
    const F = { x: 1060, y: 810 };
    const fundo = patioFundo(t, { cx: 470, cy: 400, cs: 0.58, lado: 1 });
    let s = patioMuro(t, { fx: F.x, porta: null, topo: 510 });
    s += galo(GALO.x, GALO.y, GALO.s, t, { canta: t < T.galo2 - 0.6 ? T.galo : T.galo2 });
    s += luzFogo(F.x, F.y - 40, 780, t, 0.95);
    // a criada aponta com o braço inteiro, inclinada para ele
    const aponta = E.out(prog(t, T.disse - 0.35, T.disse + 0.05));
    s += fig({ x: 1440, y: 950, s: 0.95, c: CRIADA, t, flip: true, noShadow: true, lean: -6 * aponta, bob: resp(t, 2) * 2, squash: 0.01 * resp(t, 2),
      face: { look: [0.9, 0.05], blink: piscar(t, 3), lid: 0.2 * aponta, brow: [[0.5 * aponta, 0.1], [0.5 * aponta, 0.1]], curve: -0.2, mw: 20, open: 0.25 * pp(t, T.disse, 0.5) },
      armR: { to: L2([108, -140], esticado(-12), aponta), hand: 'point' }, armL: { to: [-100, -140] } }).tudo;
    s += calor(1380, 560, 220, 0.45);
    s += fogoPatio(F.x, F.y, 0.85, t);
    // Pedro, de costas: em "Não conheço esse homem" dá um passo para trás, ergue as mãos abertas e balança a cabeça
    const nega = E.out(prog(t, T.nao - 0.2, T.nao + 0.15)) * (1 - E.inOut(prog(t, fim(3) + 0.1, fim(3) + 0.6)));
    const passo = E.inOut(prog(t, T.nao - 0.25, T.nao + 0.25));
    const bal = nega * Math.sin((t - T.nao) * 9) * (1 - prog(t, T.homem3, fim(3) + 0.2));
    const P = costas({ x: 700 - 60 * passo, y: 1110 + 20 * passo, s: 1.2, c: PEDRO, t, noShadow: true, tilt: 2 + 7 * bal, hx: 6 * bal, lean: -4 * nega, bob: resp(t) * 3 - 14 * pp(t, T.nao - 0.25, 0.5), squash: 0.012 * resp(t),
      walk: passo > 0.02 && passo < 0.98 ? passo * PI : null,
      armL: { to: L2([-110, -140], [-196, -296], nega), hand: 'open' }, armR: { to: L2([110, -140], [196, -296], nega), hand: 'open' }, luz: [1, 0.5] });
    s += sil(P.tudo, { op: 0.6, rim: 'pnRimQ', dx: 6, dy: -4 });
    s += fagulhas(t, 860, 380, 420, 420, 12, 8);
    // câmera: começa no galo (que canta em "galo"); em "disse" corre até os dois; empurra na negação
    const vai = E.inOut(prog(t, T.disse - 0.3, T.disse + 0.3));
    const ap = E.inOut(prog(t, T.nao - 0.2, fim(3)));
    const cx = lerp(lerp(1610, 1640, prog(t, C[3], T.disse)), 1040, vai), cy = lerp(lerp(330, 320, prog(t, C[3], T.disse)), lerp(580, 565, ap), vai);
    const z = lerp(lerp(1.65, 1.78, prog(t, C[3], T.disse)) + soco(t, T.galo, 0.06), lerp(1.04, 1.16, ap) + soco(t, T.nao, 0.04), vai);
    return O(V2(fundo, s, cx, cy, z, ...tremor(t, T.nao, 6, 0.3)), { vig: 1.5 });
  }

  // ================================================================ 4. "E esse não era um discípulo qualquer": a câmera fecha na silhueta
  function scSilhueta(t) {
    const fundo = patioFundo(t, { cx: 1560, cy: 470, cs: 0.55 });
    let s = patioMuro(t, { fx: 1180 }) + luzFogo(1180, 640, 900, t, 1);
    s += fogoPatio(1180, 700, 0.9, t, { forca: 1.15 });
    const P = costas({ x: 900, y: 1330, s: 1.95, c: PEDRO, t, noShadow: true, bob: resp(t) * 4, squash: 0.012 * resp(t), tilt: 4 - 3 * E.inOut(prog(t, T.disc, T.disc + 0.6)),
      armR: { to: [150, -200], hand: 'open', back: true }, armL: { to: [-60, -200], back: true } });
    s += sil(P.tudo, { op: 1, rim: 'pnRimQ', dx: 7, dy: -6 });
    s += fagulhas(t, 1000, 250, 500, 600, 14, 9);
    const k = E.inOut(prog(t, C[4], C[5] + 0.2));
    return O(V2(fundo, s, lerp(940, 920, k), lerp(560, 520, k), lerp(1.0, 1.32, k), 0, 0, 0.3), { vig: 1.7 });
  }

  // ================================================================ 5. "Ele saiu do barco e andou sobre a água" (Mateus 14:29)
  function scAgua(t) {
    const Y = 560, t0 = C[5], LX = 1180;
    const fundo = ceu('noite', t, { lua: false, estrelas: 0.7, yMax: 480 }) + `<circle cx="${LX}" cy="150" r="300" fill="url(#jzGlowW)" opacity="0.2"/>` + luaCheia(LX, 150, 52) + montanhas(t, { y: Y, hora: 'noite', alto: 0.45 });
    let s = marGal(t, { y: Y, bravo: 0.32, hora: 'noite', reflexo: LX, reflexoOp: 1, seed: 52 });
    // o reflexo da lua no mar: faixas claras que tremem
    for (let i = 0; i < 9; i++) { const yy = Y + 30 + i * 34, w = 40 + i * 26 + Math.sin(t * 3 + i) * 12; s += `<rect x="${f1(LX - w / 2 + Math.sin(t * 2 + i * 1.7) * 14)}" y="${f1(yy)}" width="${f1(w)}" height="7" rx="3.5" fill="#F3EBD2" opacity="${r3(0.55 - i * 0.045)}"/>`; }
    // Jesus de pé sobre a água, ao longe, de frente, chamando
    s += fig({ x: 1500, y: 650, s: 0.34, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: { look: [-0.2, 0.2], blink: piscar(t, 4) }, armR: { to: esticado(-30), hand: 'open' }, armL: { to: [-104, -150] } }).tudo;
    // Pedro andando, de costas, do barco na direção de Jesus; um anel na água a cada passo
    const vel = 6.5, u = (tt) => E.inOut(prog(tt, t0, C[6] + 0.3)), pos = (tt) => [lerp(1000, 1140, u(tt)), lerp(900, 800, u(tt)), lerp(0.84, 0.7, u(tt))];
    for (let k = 0; ; k++) {
      const tk = t0 + 0.05 + (k * PI) / vel; if (tk > t) break; const p = (t - tk) / 1.6; if (p >= 1) continue;
      const [px, py, ps] = pos(tk), fx = px + (k % 2 ? 1 : -1) * 36 * ps;
      [0, 0.25].forEach((dd) => { const q = clamp(p - dd); if (q <= 0) return; s += `<ellipse cx="${f1(fx)}" cy="${f1(py)}" rx="${f1((24 + 230 * q) * ps)}" ry="${f1((7 + 56 * q) * ps)}" fill="none" stroke="#D6DEF2" stroke-width="${f1(6 * ps)}" opacity="${r3(0.8 * (1 - q))}"/>`; });
    }
    const [px, py, ps] = pos(t);
    const P = costas({ x: px, y: py, s: ps, c: PEDRO, t, noShadow: true, walk: (t - t0) * vel, armL: { to: [-150, -170], hand: 'open' }, armR: { to: [150, -175], hand: 'open' }, tilt: -3, luz: [-1, 0.4] });
    s += sil(P.tudo, { op: 0.55, rim: 'pnRimF', dx: -4, dy: -4 });
    // o barco à esquerda, perto da câmera, com os outros olhando
    const bl = balanco(t, 0.35, 0.8);
    const B = barcoGal(t, { x: 250, y: 840 + bl.dy, s: 0.5, rot: bl.rot, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.1 });
    const gente = [[-300, 4], [60, 2], [420, 6]].map(([x, i]) => fig({ x, y: BARCO.PISO, s: 1, c: DISC(i), t, flip: true, noShadow: true, face: { look: [0.9, -0.3], wide: 0.5, blink: piscar(t, i), brow: [[-0.3, 0.5], [-0.3, 0.5]] }, armR: { to: [110, -150] } }).tudo).join('');
    s += B.tudo(gente) + ondaFrente(t, { y: 860, bravo: 0.32, hora: 'noite', d: 0.85 });
    s += vento(t, { op: 0.18, n: 6, ang: 6, y0: 120, y1: 700 });
    const k = E.inOut(prog(t, t0, C[6]));
    return O(V2(fundo, s, lerp(900, 1060, k), lerp(600, 580, k), lerp(1.04, 1.16, k), 0, 0, 0.3), { vig: 1.5 });
  }

  // ================================================================ 6. "Tu és o Cristo, o Filho do Deus vivo" (Mateus 16:16)
  // Fim de tarde: céu em degradê, sol baixo à direita, sombras longas para a esquerda.
  const sombraLonga = (x, y, s, L = 420) => `<path d="M ${f1(x + 60 * s)} ${f1(y)} C ${f1(x - L * 0.3 * s)} ${f1(y - 10 * s)} ${f1(x - L * s)} ${f1(y - 8 * s)} ${f1(x - L * 1.05 * s)} ${f1(y + 8 * s)} C ${f1(x - L * s)} ${f1(y + 26 * s)} ${f1(x - L * 0.3 * s)} ${f1(y + 26 * s)} ${f1(x + 60 * s)} ${f1(y + 14 * s)} Z" fill="#4A2A1A" opacity="0.32"/>`;
  function scCristo(t) {
    const Y = 640, SX = 1640, SY = 560;
    const id = 'pnTarde' + (UID++);
    const fundo = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5C6CA8"/><stop offset="0.38" stop-color="#C98C8C"/><stop offset="0.7" stop-color="#F4B477"/><stop offset="1" stop-color="#FFE0A2"/></linearGradient><rect x="-600" y="-500" width="3120" height="1600" fill="url(#${id})"/>` +
      `<circle cx="${SX}" cy="${SY}" r="520" fill="url(#jzGlowW)" opacity="0.55"/><circle cx="${SX}" cy="${SY}" r="80" fill="#FFF4D2"/>` +
      `<path d="M -600 300 Q 300 250 900 290 Q 1500 320 2400 270" fill="none" stroke="#F8D8B8" stroke-width="22" stroke-linecap="round" opacity="0.4"/><path d="M -400 200 Q 500 170 1200 200" fill="none" stroke="#F0C8B0" stroke-width="14" stroke-linecap="round" opacity="0.35"/>` +
      montanhas(t, { y: Y, hora: 'tarde', alto: 0.7, seed: 64 });
    let s = (() => { const id2 = 'pnCt' + (UID++); return `<linearGradient id="${id2}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8A868"/><stop offset="1" stop-color="#8A6A42"/></linearGradient><path d="M -700 ${Y + 10} C 200 ${Y - 20} 1200 ${Y + 30} 2620 ${Y} L 2620 1600 L -700 1600 Z" fill="url(#${id2})" ${stk(5)}/>`; })();
    const R = rng(33); for (let i = 0; i < 30; i++) { const x = -600 + R() * 3000, yy = Y + 40 + R() * 600; s += `<path d="M ${f1(x)} ${f1(yy)} q 3 -18 -2 -30 M ${f1(x + 9)} ${f1(yy)} q 2 -20 8 -32" stroke="#7E7A3A" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; }
    // outros discípulos ao fundo, com as sombras longas
    [[300, 800, 0.62, 2], [450, 790, 0.6, 5], [1830, 800, 0.62, 7]].forEach(([x, y, k, i]) => { s += sombraLonga(x, y, k) + fig({ x, y, s: k, c: DISC(i), t, noShadow: true, flip: x > 960, bob: resp(t, i) * 2, face: { look: [x > 960 ? 0.6 : -0.6, 0], blink: piscar(t, i) } }).tudo; });
    // Jesus de frente, calmo, olhando Pedro; a luz dourada pega um lado
    s += sombraLonga(1240, 930, 1.02, 460);
    s += fig({ x: 1240, y: 930, s: 1.02, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2.5, squash: 0.01 * resp(t, 1), face: { look: [-0.75, 0.15], blink: piscar(t, 6), curve: 0.15, mw: 20 },
      armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += `<g style="mix-blend-mode:screen">${brilho(1360, 600, 330, 0.35, 'jzGlow')}</g>`;
    // Pedro de costas, em primeiro plano à esquerda; em "Tu és o Cristo" abre os dois braços para Jesus
    const ab = E.inOut(prog(t, T.tu - 0.35, T.tu + 0.2));
    s += sombraLonga(560, 1220, 1.58, 380);
    const P = costas({ x: 560, y: 1220, s: 1.58, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: lerp(3, -5, ab), lean: 2 * ab,
      armR: { to: L2([112, -140], [204, -300], ab), hand: 'open' }, armL: { to: L2([-112, -140], [-178, -250], ab), hand: 'open' }, luz: [1, 0.7] });
    s += P.tudo + ciscos(t, -100, 100, 2100, 900, 18, 12, '#FFF0C8');
    const k = E.inOut(prog(t, C[6], C[7]));
    return O(V2(fundo, s, lerp(930, 1010, k), lerp(560, 545, k), lerp(1.0, 1.12, k) + soco(t, T.cristo, 0.03), 0, 0, 0.35) + tinta('#2A1A3A', 0.12 * prog(t, T.vivo, C[7] + 0.2)), { vig: 1.3 });
  }

  // ================================================================ 7. "O nome dele era Pedro.": o rosto aparece em "Pedro"
  // Pedro de frente, em silhueta contra o muro (a fogueira à esquerda só contorna); em "Pedro" o fogo se aviva, a luz pega
  // o lado esquerdo do rosto, clarão quente e a câmera entra rápida e assenta. A cruz ao fundo ganha um leve brilho.
  const rostoPedro = (t, o = {}) => ({ look: [-0.3, 0.6], blink: piscar(t, 1.3), lid: 0.3, brow: [[-0.45, 0.25], [-0.45, 0.25]], curve: -0.35, mw: 20, ...o });
  function scNome(t) {
    const tP = T.P, rev = E.out(prog(t, tP - 0.02, tP + 0.16)), aviva = pp(t, tP - 0.05, 0.9);
    const fundo = patioFundo(t, { cx: 1480, cy: 450, cs: 0.55, brilho: 0.7 * rev });
    let s = patioMuro(t, { fx: 330, porta: 1500 });
    s += luzFogo(330, 860, 1100 + 300 * aviva, t, 0.55 + 0.55 * rev);
    const P = figPedro({ x: 980, y: 1215, s: 1.55, c: PEDRO, t, noShadow: true, bob: resp(t) * 4, squash: 0.012 * resp(t), tilt: -3 + 2 * Math.sin(t * 0.8),
      face: rostoPedro(t), armL: { to: [-100, -140] }, armR: { to: [104, -140] } });
    s += sil(P.tudo, { op: 1 - rev, rim: 'pnRimQ', dx: -7, dy: -4, rimOp: 1 });
    if (rev > 0.01) s += OP(rev, calor(760, 580, 420, 0.55 + 0.25 * aviva) + calor(900, 900, 380, 0.3));
    s += fogoPatio(330, 940, 1.05, t, { forca: 1 + 0.9 * aviva }) + fagulhas(t, 200, 300, 400, 600, 18, 21);
    // câmera: deriva devagar; em "Pedro" entra rápida (com sobra) e assenta no rosto
    const entra = EZ.over(prog(t, tP, tP + 0.3));
    const z = lerp(lerp(1.0, 1.05, prog(t, C[7], tP)), 1.3, entra) + 0.03 * prog(t, tP + 0.3, C[8]);
    const cx = lerp(950, 980, entra), cy = lerp(560, 615, entra);
    const [sx, sy] = tremor(t, tP, 12, 0.35);
    const flash = t < tP ? 0 : 0.42 * (1 - prog(t, tP, tP + 0.5));
    return O(V2(fundo, s, cx, cy, z, sx, sy, 0.4) + (flash > 0.004 ? `<rect width="${W}" height="${H}" fill="#FFE6B8" opacity="${r3(flash)}"/>` : ''), { vig: 1.6 - 0.3 * rev });
  }

  // ================================================================ 8. o parente de Malco (João 18:26), com a memória do jardim
  function scParente(t) {
    const F = { x: 1060, y: 830 }, ap = E.out(prog(t, T.reconh - 0.25, T.reconh + 0.2));
    const fundo = patioFundo(t, { cx: 520, cy: 440, cs: 0.55, lado: 1 });
    let s = patioMuro(t, { fx: F.x, porta: 1700 }) + luzFogo(F.x, F.y - 40, 820, t, 0.95);
    // o parente de Malco: em "reconheceram" dá um passo, se inclina para Pedro, aperta os olhos e aponta com o braço inteiro
    s += fig({ x: 1470 - 50 * ap, y: 1010, s: 1.08, c: PARENTE, t, flip: true, noShadow: true, lean: -9 * ap, bob: resp(t, 2) * 2, squash: 0.01 * resp(t, 2),
      face: { look: [0.95, 0.12], blink: piscar(t, 8), lid: 0.15 + 0.25 * ap, brow: [[0.75 * ap, 0.05], [0.75 * ap, 0.05]], curve: -0.3, mw: 20, open: 0.3 * pp(t, T.reconh + 0.1, 0.5) },
      armR: { to: L2([108, -140], esticado(-14), ap), hand: 'point' }, armL: { to: [-100, -140] } }).tudo;
    s += calor(1400, 560, 240, 0.4);
    s += fogoPatio(F.x, F.y, 0.8, t);
    // Pedro de frente, à esquerda, perto do fogo: quando é apontado, olha, assustado, e recua um pouco
    const susto = E.out(prog(t, T.reconh, T.reconh + 0.3));
    const P = figPedro({ x: 640 - 20 * susto, y: 1150, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: lerp(-2, 5, susto), lean: -3 * susto,
      face: rostoPedro(t, { look: L2([0.3, 0.55], [0.95, 0.05], susto), wide: 0.45 * susto, lid: 0.25 * (1 - susto), brow: [[-0.7, 0.5 + 0.2 * susto], [-0.7, 0.5 + 0.2 * susto]] }),
      armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [60, -210], susto), hand: 'fist' } });
    s += P.tudo + calor(860, 520, 360, 0.45);
    s += fagulhas(t, 900, 400, 340, 400, 10, 17);
    // câmera: "um detalhe": devagar para o parente; em "reconheceram" empurra; depois da memória, fecha em Pedro
    const m0 = T.homem8 - 0.1, m1 = T.ferido + 0.22, WH = 0.13;
    const vai = E.inOut(prog(t, T.detalhe, T.reconh)), volta = E.inOut(prog(t, m1, C[9]));
    const cx = lerp(lerp(900, 1120, vai), 760, volta), cy = lerp(560, 500, volta), z = lerp(1.0 + 0.1 * vai + soco(t, T.reconh, 0.05), 1.38, volta);
    // a memória do jardim (o golpe em câmera lenta, em sépia), com chicote de câmera e clarão na entrada e na saída
    if (t >= m0 && t < m1) {
      const tm = T.golpe - 0.12 + (t - m0) * 0.35;
      const mem = memoria(olhar(golpeCena(tm, T.golpe), 1160, 560, lerp(1.25, 1.4, prog(t, m0, m1))), t, m0, { semClarao: true });
      const ent = 1 - prog(t, m0, m0 + WH), sai = prog(t, m1 - WH, m1);
      const desl = (ent > 0 ? 700 * ent * ent : 0) - (sai > 0 ? 700 * sai * sai : 0);
      const fl = Math.max(ent, sai);
      return { svg: PN_DEFS + `<g ${Math.abs(desl) > 5 ? 'filter="url(#pnWhip)"' : ''} transform="translate(${f1(desl)} 0)">${mem.svg}</g>` + (fl > 0.01 ? `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.8 * fl)}"/>` : ''), html: '' };
    }
    // o chicote que leva até a memória (cena correndo para a esquerda, borrada)
    const pre = prog(t, m0 - WH, m0), pos_ = 1 - prog(t, m1, m1 + WH);
    const desl = -700 * pre * pre + (t >= m1 ? 700 * pos_ * pos_ : 0), blur = Math.abs(desl) > 5;
    const cena = V2(fundo, s, cx, cy, z, ...tremor(t, T.reconh, 6, 0.3));
    const fl = t < m0 ? pre : (t >= m1 ? pos_ : 0);
    return O(`<g ${blur ? 'filter="url(#pnWhip)"' : ''} transform="translate(${f1(desl)} 0)">${cena}</g>` + (fl > 0.01 ? `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.7 * fl)}"/>` : ''), { vig: 1.5 });
  }

  // ================================================================ 9-10. sete momentos: sete selos entram um por vez e pulsam na ordem
  function scSete(t) {
    const F = { x: 1300, y: 900 };
    const fundo = patioFundo(t, { cx: 400, cy: 600, cs: 0.36, lado: 1 });
    let s = patioMuro(t, { fx: F.x, porta: null, topo: 680, y: 800 }) + luzFogo(F.x, F.y - 40, 800, t, 0.9);
    s += escuro(0.25) + brilho(960, 250, 900, 0.16 + 0.1 * prog(t, T_MARCA(1), T_MARCA(7) + 0.3));
    const P = figPedro({ x: 860, y: 1170, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: 4,
      face: rostoPedro(t, { look: [0.4, 0.6], lid: 0.35 }), armL: { to: [-60, -170], hand: 'mitt' }, armR: { to: [70, -175], hand: 'mitt' } });
    s += P.tudo + calor(1060, 600, 420, 0.5);
    s += fogoPatio(F.x, F.y, 0.95, t) + fagulhas(t, 1150, 400, 300, 500, 12, 5);
    // os selos em arco: cada um entra com estalo (cresce, passa do tamanho e assenta), anel de luz e brilho;
    // em "cada um tem uma pista" pulsam na ordem
    let bate = 0, selos = '';
    for (let n = 1; n <= 7; n++) {
      const a = (n - 4) / 3, x = 960 + a * 690, y = 150 + a * a * 150, tn = T_MARCA(n);
      if (t < tn - 0.02) continue;
      bate += Math.max(0, 1 - (t - tn) / 0.22);
      const k = EZ.over(prog(t, tn - 0.02, tn + 0.26)), pu = pp(t, T.cada + (n - 1) * 0.2, 0.45), anel = prog(t, tn, tn + 0.5);
      if (anel < 1) selos += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(50 + 120 * anel)}" fill="none" stroke="#FFE08A" stroke-width="${f1(10 * (1 - anel))}" opacity="${r3(1 - anel)}"/>`;
      selos += brilho(x, y, 150 * (1 + pu), 0.45 * (1 - prog(t, tn, tn + 0.6)) + 0.25 + 0.5 * pu) + seloN(x, y, 0.54 * Math.max(0.01, k) * (1 + 0.2 * pu) * (n === 7 ? 1.08 : 1), n, clamp(prog(t, tn - 0.02, tn + 0.08)));
    }
    const z = lerp(1.06, 1.0, E.out(prog(t, C[9], T_MARCA(1)))) + 0.012 * bate + 0.05 * prog(t, T.cada, C[10]);
    return O(V2(fundo, s, 960, lerp(520, 500, prog(t, C[9], C[10])), z, ...tremor(t, T_MARCA(7), 8, 0.3)) + selos, { vig: 1.4 });
  }

  // ================================================================ 11. as duas fogueiras: o pátio à noite e a praia ao amanhecer (João 18:18; 21:9)
  function scDuas(t) {
    const aviva = pp(t, T.fogueiras - 0.05, 1.0), rev = prog(t, T.duas - 0.2, T.fogueiras + 0.4);
    // à esquerda, o pátio à noite (luz azul da lua), com a cruz e o mesmo fogo
    let A = noiteCruz(t, { cx: 330, cy: 450, cs: 0.5, lado: 1, brilho: 0.6 * rev }) + muroPatio(t, { y: 720, topo: 600, fx: 480, porta: null }) + luzFogo(480, 760, 800, t, 1);
    A += fogoPatio(480, 780, 1.0, t, { forca: 1 + 0.6 * aviva }) + fagulhas(t, 330, 300, 300, 450, 12, 41);
    A += `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#3A5AA0" opacity="0.16" style="mix-blend-mode:multiply"/>`;
    // à direita, a praia ao amanhecer: o mar, a areia, as brasas com peixe e o pão (luz dourada)
    let B = ceu('aurora', t, { solX: 1650, solY: 470 }) + marGal(t, { y: 560, bravo: 0.08, hora: 'aurora', reflexo: 1650, seed: 71 }) + praia(t, { lado: 'baixo', y: 720, hora: 'aurora' });
    B += luzFogo(1420, 760, 500, t, 0.7) + brasasPeixe(1420, 780, 1.3, t + 0.5) + OP(aviva, brilho(1420, 740, 320, 0.5 * aviva, 'pnFogo'));
    B += `<g style="mix-blend-mode:screen">${brilho(1650, 470, 900, 0.3, 'jzGlow')}</g>` + ciscos(t, 1100, 300, 900, 500, 10, 44, '#FFF0C8');
    const id = 'pnDv' + (UID++);
    const mask = `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="820" y1="0" x2="1100" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${id}" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="8000" height="8000"><rect x="-3000" y="-3000" width="8000" height="8000" fill="url(#${id}g)"/></mask>`;
    const s = A + mask + `<g mask="url(#${id})">${B}</g>`;
    // câmera: perto da fogueira do pátio; em "João" corre para a da praia; em "duas" abre e para entre as duas
    const vai = E.inOut(prog(t, T.joao - 0.15, T.joao + 0.55)), abre = E.inOut(prog(t, T.duas - 0.25, T.fogueiras + 0.5));
    const cx = lerp(lerp(500, 1420, vai), 960, abre), cy = lerp(660, 560, abre), z = lerp(lerp(1.55, 1.62, prog(t, C[10], T.joao)), 1.02, abre) + 0.015 * prog(t, T.fogueiras + 0.5, DURATION);
    const fade = E.inOut(prog(t, T_FIM() + 0.2, DURATION - 0.05)), entra = 1 - prog(t, C[10], C[10] + 0.25);
    return O(olhar(s, cx, cy, z) + escuro(Math.max(fade, entra)), { vig: 1.35 });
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
  const m0 = T.homem8 - 0.1, m1 = T.ferido + 0.22;
  const som = [
    // 0. o pátio
    [0, 'sino_grave', 0.36], [0, 'fogo', 0.38, C[1] + 0.2], [0, 'grilos', 0.4, C[1] + 0.2], [T.negando, 'brasas', 0.4],
    // 1. o caminho: grilos, o pano do gesto
    [C[1] - 0.15, 'whoosh2', 0.3], [C[1], 'grilos', 0.42, C[2] - C[1]], [C[1], 'vento_a', 0.26, C[2] - C[1]], [T.jurado - 0.25, 'pano', 0.32], [T.nunca - 0.15, 'pano', 0.3],
    // 2. a espada
    [C[2] - 0.15, 'whoosh2', 0.36], [C[2], 'tocha', 0.4, C[3] - C[2]], [C[2], 'grilos', 0.3, C[3] - C[2]], [T.saca + 0.05, 'espada', 0.62],
    [T.golpe - 0.12, 'whoosh2', 0.55], [T.golpe + 0.05, 'corte', 0.7], [T.golpe + 0.12, 'agarra', 0.45],
    // 3. o galo, a criada e a negação
    [C[3] - 0.15, 'whoosh2', 0.32], [C[3], 'fogo', 0.36, C[5] - C[3]], [T.galo + 0.05, 'galo', 0.76], [T.disse - 0.3, 'whoosh2', 0.42], [T.nao - 0.25, 'passos_terra', 0.4], [T.nao - 0.1, 'pano', 0.4], [T.nao, 'baque', 0.4],
    [T.galo2 + 0.05, 'galo', 0.52],
    // 4. a silhueta
    [C[4], 'coracao', 0.5], [C[4] + 1.0, 'coracao', 0.42],
    // 5. o mar: vento, ondas, os passos na água
    [C[5] - 0.15, 'whoosh2', 0.36], [C[5], 'vento_a', 0.42, C[6] - C[5] + 0.2], [C[5], 'ondas', 0.5, C[6] - C[5] + 0.2],
    ...[0, 1, 2, 3, 4, 5].map((i) => [C[5] + 0.05 + i * (PI / 6.5), 'passo_agua', 0.45]),
    // 6. a tarde: brisa
    [C[6] - 0.15, 'whoosh2', 0.3], [C[6], 'brisa', 0.36, C[7] - C[6]], [T.tu - 0.3, 'pano', 0.32],
    // 7. o nome: o riser até "Pedro", o impacto e o fogo que se aviva
    [C[7] - 0.15, 'whoosh2', 0.3], [C[7], 'fogo', 0.3, C[8] - C[7] + 0.5], [T.P - 1.5, 'voo', 0.55, 1.5], [T.P, 'nome', 1], [T.P - 0.02, 'fogo_sobe', 0.55],
    // 8. o parente: o fogo baixo; a memória entra e sai com chicote
    [C[8], 'fogo', 0.32, C[9] - C[8]], [C[8], 'grilos', 0.3, C[9] - C[8]], [T.reconh, 'baque', 0.3], [T.reconh - 0.2, 'passos_terra', 0.3],
    [m0 - 0.2, 'whoosh2', 0.5], [m0, 'projetor', 0.32, m1 - m0], [m0 + 0.1, 'espada', 0.28], [m1 - 0.12, 'whoosh2', 0.45],
    // 9-10. os sete selos
    [C[9] - 0.15, 'whoosh2', 0.3], [C[9], 'fogo', 0.3, C[10] - C[9]], ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_MARCA(n), 'marca', 0.44 + 0.04 * n]), [T_MARCA(7) + 0.02, 'tambor', 0.55],
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T.cada + (n - 1) * 0.2, 'tique', 0.3]),
    // 11. as duas fogueiras
    [C[10], 'fogo', 0.36, T.joao - C[10] + 0.4], [T.joao - 0.15, 'whoosh2', 0.45], [T.joao + 0.1, 'brasas', 0.45, DURATION - T.joao], [T.joao + 0.1, 'ondas', 0.3, DURATION - T.joao],
    [T.duas - 0.25, 'whoosh2', 0.35], [T.fogueiras, 'fogo_sobe', 0.5], [T_FIM(), 'fim', 1],
  ];
  return { cenas, som };
})();
