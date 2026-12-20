// Bloco 5: o 3º nome, "o Senhor que os cura" (parte 5 do roteiro, frases 35 a 42; Êxodo 15:22-26).
// A vasilha vazia na areia quente; o povo saindo do mar Vermelho; o deserto de Sur (a placa); três dias andando e a
// vasilha que não tem mais nada; Mara: um homem ajoelha, bebe e cospe a água amarga; o povo reclama com Moisés ("Que
// beberemos?"); Moisés clama com os braços para o céu; a luz mostra um arbusto; ele joga o arbusto na água, a água
// muda de cor e fica boa; o cartão do 3º nome; e a água boa de perto, com um homem bebendo.
const BLOCO_5 = (() => {
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // ajoelhado e curvado para a frente, girando no quadril (ang 0 = ajoelhado de pé; positivo curva para a direita)
  function ajoelhado(o, chao, ang) {
    const s = o.s, x = o.x, q = clamp(Math.abs(ang) / 80, 0, 1), px = x + 6 * s, py = chao - 52 * s - 24 * s * q;
    const L = fig({ ...o, y: chao + 118 * s, noShadow: true }), id = 'b5aj' + (UID++);
    const clip = `<clipPath id="${id}"><rect x="-6000" y="-6000" width="14000" height="${f1(6000 + py + 22 * s)}"/></clipPath>`;
    const rot = (inner) => `<g transform="rotate(${f1(ang)} ${f1(px)} ${f1(py)})">${inner}</g>`;
    const corpo = rot(`<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`);
    const hp = 40 * s + 85 * s * q, xb = x - 175 * s, xp = px - 25 * s * q, xf = px + (60 + 40 * q) * s;
    const barra = `<path d="M ${f1(xb)} ${f1(chao + 4 * s)} C ${f1(xb)} ${f1(chao - hp * 0.7)} ${f1(xp - 110 * s)} ${f1(chao - hp)} ${f1(xp)} ${f1(chao - hp)} C ${f1(xp + 50 * s)} ${f1(chao - hp)} ${f1(xf - 20 * s)} ${f1(chao - hp * 0.75)} ${f1(xf)} ${f1(chao - hp * 0.45 * (1 - q) - 30 * s * q)} L ${f1(xf)} ${f1(chao + 4 * s)} Z" fill="${shade(o.c.robe, 0.94)}" ${stk(6.5 * s)}/>`;
    const sombra = `<ellipse cx="${f1(x + 60 * s * q)}" cy="${f1(chao + 4 * s)}" rx="${f1((180 + 120 * q) * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
    // ponto do corpo (coordenadas do boneco) no mundo, já girado: para a cusparada sair da boca
    const ponto = (lx, ly) => { const X = x + lx * s - px, Y = chao + 118 * s + ly * s - py, a = (ang * PI) / 180; return [px + X * Math.cos(a) - Y * Math.sin(a), py + X * Math.sin(a) + Y * Math.cos(a)]; };
    return { tudo: clip + sombra + corpo + barra + rot(L.cabeca + L.bracoL + L.bracoR), ponto };
  }
  // vasilha de couro na mão (prop): ângulo fixo em relação ao corpo, não ao antebraço
  const vasMao = (rot, o = {}) => (x, y) => vasilha(x + 6, y - 20, o.s || 0.62, rot, o);
  // arbusto na mão, preso pela raiz
  const arbMao = (t) => (x, y) => arbusto(x, y + 30, 0.3, t, 4);
  // a água de Mara: amarga (verde, parada) que vira boa (azul, com brilho). k: 0 amarga, 1 boa
  const agua = (x, y, s, t, k, bri = 0) => fonte(x, y, s, t, { amarga: true }) + (k > 0.01 ? OP(k, fonte(x, y, s, t, { brilho: bri })) : '');
  const caras = {
    cansado: (t, o = {}) => ({ blink: piscar(t, 3), lid: 0.5, sweat: 1, curve: -0.25, brow: [[-0.3, 0.2], [-0.3, 0.2]], ...o }),
    nojo: (o = {}) => ({ blink: 0.85, curve: -0.9, open: 0.25, mw: 30, brow: [[0.8, -0.3], [0.8, -0.3]], ...o }),
    feliz: (o = {}) => ({ blink: 0, eyes: 'feliz', curve: 0.8, open: 0.3, ...o }),
  };
  // gente andando para a direita (figurantes leves): fileiras do fundo para a frente
  function caminhada(t, t0, o) {
    let s = '';
    o.fileiras.forEach(([y, sc, x0, n, dx], f) => {
      for (let j = 0; j < n; j++) {
        const i = f * 10 + j + (o.seed || 0), ph = i * 1.7, x = x0 + j * dx + (o.v || 60) * (t - t0) + Math.sin(i * 3.1) * 20;
        s += figP(x, y, sc, POVO(i), t, { bob: -Math.abs(Math.sin(t * (o.passo || 6) + ph)) * 7 * sc, olhar: 0.7, sil: o.sil });
      }
    });
    return s;
  }

  // ------------------------------------------------------------------ frase 35: "O terceiro nome nasce com sede."
  function scSede(t) {
    const t0 = LIMITES[4], p = E.inOut(prog(t, t0, at(36) + 0.2));
    let s = deserto(t, { hora: 'dia', y: 560, seed: 35, solX: 1180, solY: 140, pedras: false, tufos: false });
    s += brilho(1180, 140, 560 + 40 * Math.sin(t * 3), 0.55, 'jzGlowW');
    // a areia rachada de sol
    [[700, 880, 790, 900, 860, 870, 930, 895], [1010, 920, 1100, 950, 1190, 930, 1260, 960], [820, 980, 900, 1010, 990, 990]].forEach((P) => {
      let d = `M ${P[0]} ${P[1]}`; for (let i = 2; i < P.length; i += 2) d += ` L ${P[i]} ${P[i + 1]}`;
      s += `<path d="${d}" fill="none" stroke="#A88458" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    s += `<ellipse cx="975" cy="878" rx="120" ry="16" fill="#000" opacity="0.18"/>` + vasilha(960, 830, 1.1, 78, { vazia: true });
    return quadro(olhar(s, 960, lerp(560, 760, p), lerp(1.0, 1.5, p)), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 36: do mar Vermelho ao deserto de Sur (Êx 15:22)
  function scSaida(t) {
    const t0 = at(36), t1 = pw(36, 'walked'), p = E.inOut(prog(t, t0, t1 + 0.2));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 36, pedras: false, tufos: false });
    // o mar ficou para trás, à esquerda
    const id = 'b5mar' + (UID++);
    s += `<clipPath id="${id}"><path d="M -700 590 L 560 590 C 660 700 560 820 420 1300 L -700 1300 Z"/></clipPath><g clip-path="url(#${id})">${mar(t, 590, 'day')}</g>`;
    s += `<path d="M 560 590 C 660 700 560 820 420 1300" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.7"/>`;
    s += caminhada(t, t0, { seed: 3, v: 70, fileiras: [[700, 0.42, 520, 7, 95], [780, 0.52, 470, 6, 120], [870, 0.62, 430, 5, 150]] });
    const mx = 1240 + 70 * (t - t0);
    s += fig({ x: mx, y: 950, s: 0.74, c: MOISES, t, walk: t * 4.2, face: { blink: piscar(t, 4), look: [0.7, -0.1], lid: 0.15 },
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-84, -150] } }).tudo;
    return quadro(olhar(s, lerp(780, 1260, p), lerp(640, 660, p), lerp(1.18, 1.05, p)), { vig: 1.1 });
  }
  function scSur(t) {
    const t0 = pw(36, 'walked'), tG = pw(36, 'remember'), tS = pw(36, 'shur'), tF = at(37);
    let s = deserto(t, { hora: 'dia', y: 560, seed: 37, solX: 1500, solY: 160, pedras: false });
    s += caminhada(t, t0, { seed: 20, v: 14, passo: 5, fileiras: [[640, 0.2, 640, 9, 34], [660, 0.24, 610, 8, 40]] });
    s += placa(1380, 960, 'SHUR', prog(t, tS - 0.45, tS + 0.05), { s: 1.2 });
    const z = kf(t, [[t0, 1.0], [tG, 1.06], [tF, 1.38]]), cx = kf(t, [[t0, 900], [tG, 940], [tF, 1290]]), cy = kf(t, [[t0, 600], [tG, 610], [tF, 700]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 37: "Três dias andando, e nada de água."
  function scTres(t) {
    const t0 = at(37), tN = pw(37, 'no'), tA = pw(37, 'water'), tF = at(38), p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 38, solX: 1500, solY: 130, pedras: false });
    s += brilho(1500, 130, 600, 0.5, 'jzGlowW');
    s += caminhada(t, t0, { seed: 40, v: 30, passo: 4, fileiras: [[700, 0.36, 300, 6, 120]] });
    const anda = t < tN - 0.5, ergue = E.inOut(prog(t, tN - 0.5, tN + 0.1)), vira = E.inOut(prog(t, tN - 0.1, tN + 0.4));
    const sacode = t > tA ? Math.sin((t - tA) * 26) * 14 * (1 - prog(t, tA + 0.5, tA + 0.8)) : 0;
    const R = kf2(ergue, [[0, [96, -150]], [0.5, [190, -280]], [1, [72, -372]]]);
    s += fig({ x: 960 + (anda ? 30 * (t - t0) : 30 * (tN - 0.5 - t0)), y: 950, s: 0.9, c: POVO(4), t, walk: anda ? t * 3.2 : null, tilt: -12 * ergue,
      face: caras.cansado(t, { look: L2([0.5, 0.1], [0.2, -0.8], ergue), blink: ergue > 0.6 ? 0.6 : piscar(t, 3), open: 0.3 * ergue, mouth: ergue > 0.6 ? 'o' : undefined }),
      armR: { to: R, hand: 'mitt', front: true, prop: vasMao(lerp(0, 145, vira) + sacode, { vazia: true }) }, armL: { to: [-92, -150] } }).tudo;
    return quadro(olhar(s, 960, lerp(640, 570, p), lerp(1.0, 1.45, p)), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 38: em Mara, a água era amarga (Êx 15:23)
  function scMara(t) {
    const t0 = at(38), tM = pw(38, 'marah'), tA = pw(38, 'water'), tX = pw(38, 'bitter'), tF = at(39);
    let s = deserto(t, { hora: 'dia', y: 600, seed: 39, pedras: false });
    s += multidao(t, { x0: 140, x1: 560, y0: 760, y1: 800, fileiras: 2, n: 3, s0: 0.42, s1: 0.5, c: POVO, seed: 12, olhar: 0.8 });
    s += placa(1560, 900, 'MARAH', prog(t, tM - 0.35, tM + 0.15), { s: 0.95 });
    s += agua(1180, 900, 0.95, t, 0);
    const bebe = E.inOut(prog(t, t0 + 0.2, tA)), cospe = E.out(prog(t, tX - 0.05, tX + 0.2));
    const ang = 36 * bebe * (1 - cospe) - 10 * cospe;
    const A = ajoelhado({ x: 800, s: 0.85, c: POVO(1), t,
      face: cospe > 0.3 ? caras.nojo({ look: [0.7, 0.1] }) : { blink: bebe > 0.8 ? 1 : piscar(t, 2), look: [0.7, 0.3], lid: 0.3 },
      armR: { to: kf2(bebe * (1 - cospe), [[0, [96, -150]], [0.5, [170, -250]], [1, [70, -350]]]), hand: 'mitt', front: true }, armL: { to: [-92, -160], hand: 'mitt' } }, 910, ang);
    s += A.tudo;
    // a cusparada: umas gotas saindo da boca para a frente
    const pc = prog(t, tX + 0.02, tX + 0.55);
    if (pc > 0 && pc < 1) { const [bx, by] = A.ponto(30, -335); for (let i = 0; i < 5; i++) { const u = pc * (0.8 + i * 0.08); s += `<circle cx="${f1(bx + 30 + u * (150 + i * 30))}" cy="${f1(by + u * (i * 12 - 20) + u * u * 160)}" r="${f1(13 - i)}" fill="#8E9A64" ${stk(3)} opacity="${r3(1 - pc)}"/>`; } }
    const [tx, ty] = tremor(t, tX, 6, 0.25);
    const z = kf(t, [[t0, 1.0], [tM + 0.3, 1.05], [tX - 0.2, 1.3], [tF, 1.5]]), cx = kf(t, [[t0, 1060], [tM + 0.3, 1100], [tX - 0.2, 900], [tF, 880]]), cy = kf(t, [[t0, 660], [tX - 0.2, 660], [tF, 650]]);
    return quadro(olhar(s, cx, cy, z, tx, ty), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 39: o povo reclama: "Que beberemos?" (Êx 15:24)
  function scReclama(t) {
    const t0 = at(39), tR = pw(39, 'complained'), tQ = pw(39, 'what'), tF = at(40);
    const rk = prog(t, tR - 0.3, tR + 0.2);
    let s = deserto(t, { hora: 'dia', y: 600, seed: 40, pedras: false });
    s += multidao(t, { x0: 60, x1: 1120, y0: 770, y1: 960, fileiras: 3, n: 6, s0: 0.5, s1: 0.78, c: POVO, seed: 21, olhar: 0.8,
      bracos: (i, tt) => rk * (0.45 + 0.45 * Math.sin(tt * 6 + i * 1.3)), boca: (i, tt) => rk * Math.abs(Math.sin(tt * 9 + i * 1.7)) });
    const w = E.inOut(prog(t, tQ - 0.2, tQ + 0.3));
    s += fig({ x: 1460, y: 950, s: 0.86, c: MOISES, t, tilt: 4 * w, lean: -3 * w,
      face: { blink: piscar(t, 7), look: [-0.75, 0.05], wide: 0.25 + 0.35 * w, brow: [[-0.5, 0.4 + 0.3 * w], [-0.5, 0.4 + 0.3 * w]], curve: -0.4 },
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: L2([-92, -150], [-150, -230], w), hand: 'mitt' } }).tudo;
    const z = kf(t, [[t0, 1.12], [tQ - 0.2, 1.18], [tQ + 0.3, 1.55, EZ.snap], [tF, 1.6]]), cx = kf(t, [[t0, 640], [tQ - 0.2, 700], [tQ + 0.3, 1400, EZ.snap], [tF, 1410]]), cy = kf(t, [[t0, 660], [tQ - 0.2, 660], [tQ + 0.3, 610, EZ.snap], [tF, 610]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 40: Moisés clama; Deus mostra um arbusto; a água fica boa (Êx 15:25)
  function scClama(t) {
    const t0 = at(40), tF = pw(40, 'god'), up = E.inOut(prog(t, t0 + 0.05, t0 + 0.6));
    let s = deserto(t, { hora: 'dia', y: 780, seed: 41, pedras: false, tufos: false });
    s += luzDoCeu(t, 1100, { op: 0.35 * prog(t, t0 + 0.6, tF), y: 900 });
    const grita = up > 0.5 ? 0.35 + 0.35 * Math.abs(Math.sin(t * 7)) : 0;
    s += fig({ x: 960, y: 1010, s: 0.95, c: MOISES, t, tilt: -8 * up,
      face: { blink: 0, look: [0.1, -0.9], open: grita, curve: -0.2, brow: [[-0.5, 0.5], [-0.5, 0.5]] },
      armR: { to: kf2(up, [[0, [96, -150]], [0.5, [190, -300]], [1, [160, -440]]]), hand: 'open' }, armL: { to: kf2(up, [[0, [-96, -150]], [0.5, [-190, -300]], [1, [-160, -440]]]), hand: 'open' } }).tudo;
    const p = E.inOut(prog(t, t0, tF + 0.2));
    return quadro(olhar(s, 960, lerp(660, 520, p), lerp(1.3, 1.02, p)), { vig: 1.2 });
  }
  function scArbusto(t) {
    const t0 = pw(40, 'god'), tM = pw(40, 'showed'), tF = wtn(40, 'moses', 2, -0.04), p = E.inOut(prog(t, tM - 0.1, tF));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 39, pedras: false });
    s += agua(1020, 960, 0.9, t, 0);
    s += luzDoCeu(t, 1360, { op: prog(t, tM - 0.3, tM + 0.3), y: 880, fala: 0.3 });
    s += arbusto(1360, 880, 0.45, t, 7);
    const vira = E.inOut(prog(t, tM, tM + 0.5));
    s += fig({ x: 640, y: 940, s: 0.82, c: MOISES, t, face: { blink: piscar(t, 3), look: L2([0, -0.6], [0.8, 0.1], vira), wide: 0.3 * vira },
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-92, -150] } }).tudo;
    return quadro(olhar(s, lerp(760, 1180, p), lerp(640, 680, p), lerp(1.3, 1.35, p)), { vig: 1.1 });
  }
  function scJoga(t) {
    const t0 = wtn(40, 'moses', 2, -0.04), tJ = pw(40, 'threw'), tN = pw(40, 'into'), tA = wtn(40, 'water', 2), tB = pw(40, 'sweet'), tF = pw(41, 'god');
    const PX = 1120, PY = 920;
    const tSolta = tJ + 0.12, tCai = tN + 0.1;
    let s = deserto(t, { hora: 'dia', y: 600, seed: 39, pedras: false });
    const kb = E.inOut(prog(t, tA - 0.1, tB + 0.1)), bri = 0.7 * prog(t, tB - 0.1, tB + 0.3) * (1 - 0.4 * prog(t, tB + 0.5, tF));
    s += agua(PX, PY, 1.0, t, kb, bri);
    // o arbusto: na mão até soltar; depois um arco até a água; depois afunda
    if (t >= tSolta) {
      const u = clamp(prog(t, tSolta, tCai)), x = lerp(790, PX, u), y = lerp(560, PY - 20, u) - 300 * 4 * u * (1 - u) * 0.6;
      const op = 1 - prog(t, tCai + 0.2, tCai + 1.2);
      if (op > 0.01) s += OP(op, `<g transform="rotate(${f1(u * 200 + (t > tCai ? 200 : 0))} ${f1(x)} ${f1(y - 50)})">${arbusto(x, y, 0.3 * (1 - 0.3 * prog(t, tCai, tCai + 1.2)), t, 4)}</g>`);
    }
    // o respingo
    const pr = prog(t, tCai, tCai + 0.8);
    if (pr > 0 && pr < 1) {
      for (let i = 0; i < 2; i++) { const k = clamp(pr * 1.3 - i * 0.3); if (k > 0) s += `<ellipse cx="${PX}" cy="${PY}" rx="${f1(40 + 190 * k)}" ry="${f1(10 + 40 * k)}" fill="none" stroke="#E6F6FF" stroke-width="6" opacity="${r3(1 - k)}"/>`; }
      for (let i = 0; i < 7; i++) { const a = -PI / 2 + (i - 3) * 0.32, v = 260 + (i % 3) * 60; s += `<circle cx="${f1(PX + Math.cos(a) * v * pr)}" cy="${f1(PY - 20 + Math.sin(a) * v * pr + 520 * pr * pr)}" r="${f1(11 - (i % 3) * 2)}" fill="#C9E4EE" ${stk(3)} opacity="${r3(1 - pr)}"/>`; }
    }
    // Moisés: o arbusto no alto, o arremesso, o braço desce; sorri quando a água fica boa
    const R = kf2(t, [[t0, [130, -330]], [tJ - 0.25, [130, -440]], [tSolta, [200, -270]], [tSolta + 0.5, [170, -230]], [tF, [100, -160]]]);
    const ri = prog(t, tB - 0.1, tB + 0.3);
    s += fig({ x: 640, y: 930, s: 0.86, c: MOISES, t, lean: kf(t, [[t0, 0], [tJ - 0.25, -4], [tSolta, 6], [tSolta + 0.5, 2]]),
      face: ri > 0.3 ? caras.feliz({ look: [0.7, 0.4], open: 0.2 }) : { blink: piscar(t, 5), look: [0.7, 0.3], wide: 0.4 * prog(t, tA - 0.2, tA + 0.2) },
      armR: { to: R, hand: 'fist', front: true, prop: t < tSolta ? arbMao(t) : undefined }, armL: { to: [-92, -150], hand: 'fist', prop: naMao(vara(), -90, 0.8) } }).tudo;
    const z = kf(t, [[t0, 1.3], [tSolta, 1.25], [tCai + 0.2, 1.28], [tB - 0.1, 1.3], [tF, 1.02]]);
    const cx = kf(t, [[t0, 760], [tSolta, 820], [tCai + 0.2, 1000], [tB - 0.1, 1010], [tF, 960]]), cy = kf(t, [[t0, 640], [tCai + 0.2, 720], [tB - 0.1, 730], [tF, 650]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 42: o que ele curou foi uma água amarga
  function scAgua(t) {
    const t0 = at(42), tF = LIMITES[5], p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'dia', y: 560, seed: 42, pedras: false });
    s += agua(1020, 860, 1.5, t, 1, 0.35);
    s += vasilha(1440, 860, 0.7, -8);
    const gole = (t - t0) % 1.4 < 0.7 ? 1 : 0.7;
    s += ajoelhado({ x: 560, s: 0.78, c: POVO(2), t, face: caras.feliz({ look: [0.6, 0.3], blink: 1, eyes: undefined, open: 0.15 }),
      armR: { to: L2([150, -250], [70, -350], gole), hand: 'mitt', front: true }, armL: { to: [-92, -160], hand: 'mitt' } }, 880, 18).tudo;
    return quadro(olhar(s, lerp(860, 1020, p), lerp(660, 820, p), lerp(1.1, 1.65, p)), { vig: 1.1 });
  }

  const som = [
    [LIMITES[4], 'vento_a', 0.3, at(36) - LIMITES[4]],
    [at(36), 'passos_terra', 0.3, pw(36, 'walked') - at(36)], [at(36), 'agua', 0.2],
    [pw(36, 'walked'), 'vento_a', 0.25, at(37) - pw(36, 'walked')], [pw(36, 'shur') - 0.3, 'baque', 0.3],
    [at(37), 'passos_terra', 0.25, pw(37, 'no') - at(37)], [pw(37, 'water'), 'tinido_a', 0.2],
    [at(38), 'brisa', 0.2, at(39) - at(38)], [pw(38, 'marah') - 0.2, 'baque', 0.25], [pw(38, 'bitter'), 'bufo_a', 0.35],
    [at(39), 'multidao', 0.4, at(40) - at(39)], [pw(39, 'what') - 0.1, 'whoosh2', 0.3],
    [at(40) + 0.1, 'riser', 0.3], [pw(40, 'showed') - 0.3, 'ceu_abre', 0.4],
    [pw(40, 'threw'), 'whoosh2', 0.35], [pw(40, 'into') + 0.1, 'agua', 0.5], [pw(40, 'sweet') - 0.1, 'sino_grave', 0.3],
    [pw(41, 'god') + 0.3, 'carimbo', 0.45], [pw(41, 'god') + 0.3, 'sino_grave', 0.3],
    [at(42), 'gole', 0.35], [at(42), 'passaros', 0.2, LIMITES[5] - at(42)],
  ];
  return { som, cenas: [
    { a: LIMITES[4], b: at(36), f: scSede, ref: null, cut: true },
    { a: at(36), b: pw(36, 'walked'), f: scSaida, ref: [[at(36), 'Exodus 15:22']], cut: true },
    { a: pw(36, 'walked'), b: at(37), f: scSur, ref: null, cut: true },
    { a: at(37), b: at(38), f: scTres, ref: null, cut: true },
    { a: at(38), b: at(39), f: scMara, ref: [[at(38), 'Exodus 15:23']], cut: true },
    { a: at(39), b: at(40), f: scReclama, ref: [[at(39), 'Exodus 15:24']], cut: true },
    { a: at(40), b: pw(40, 'god'), f: scClama, ref: [[at(40), 'Exodus 15:25']], cut: true },
    { a: pw(40, 'god'), b: wtn(40, 'moses', 2, -0.04), f: scArbusto, ref: null, cut: true },
    { a: wtn(40, 'moses', 2, -0.04), b: pw(41, 'god'), f: scJoga, ref: null, cut: true },
    { a: pw(41, 'god'), b: at(42), f: (t) => nomeCard(t, pw(41, 'god'), 3, { heb: pw(41, 'jehovah'), tempos: [pw(41, 'the'), pw(41, 'lord'), pw(41, 'who'), pw(41, 'heals'), pw(41, 'you')] }), ref: null, dark: true, cut: true },
    { a: at(42), b: LIMITES[5], f: scAgua, ref: null, cut: true },
  ] };
})();
