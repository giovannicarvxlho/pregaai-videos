// Bloco 5: o tempo passa, o app, Jeú e o filho dela (frases 59 a 76). De LIMITES[4] (at(59)) a LIMITES[5] (at(77)).
// Planos: as duas lamparinas (a de Acabe apaga); a chamada do app numa mesa de hoje; o carro vazio de Acabe; Jorão no
// trono com a mãe atrás; os doze anos na janela; o acampamento e o jovem profeta; a casa (a unção, a luz, a sentença e
// a fuga pela porta); a corrida de Jeú; Jorão sai de Jezreel; o encontro na vinha de Nabote; a pergunta e a resposta
// (campo e contracampo); a meia-volta, o arco, a flecha em câmera lenta e o carro sem condutor; a ordem a Bidcar; a
// memória de Elias com o jovem Jeú na comitiva; o carro tombado e a coroa; "Faltava a mãe": a janela dela ao longe.
const BLOCO_5 = (() => {
  // ---------------------------------------------------------------- atalhos
  const w = (i, k) => SEGS[i][4][k];                                  // início da palavra k da frase i
  // câmera que põe o ponto (cx, cy) do cenário no centro do quadro
  const ctr = (s, cx, cy, z, tx = 0, ty = 0) => cam(s, cx, cy, z, 960 - cx + tx, 540 - cy + ty);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));   // zoom que anda por igual
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const rotP = (p, c, deg) => { const r = deg * PI / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
  // ponto do quadro -> coordenadas do boneco (para mirar a mão), com lean, flip e bob
  const local = (o, wx, wy) => { const a = -(o.lean || 0) * PI / 180, dx = wx - o.x, dy = wy - o.y, rx = (dx * Math.cos(a) - dy * Math.sin(a)) / o.s, ry = (dx * Math.sin(a) + dy * Math.cos(a)) / o.s; return [o.flip ? -rx : rx, ry - (o.bob || 0)]; };
  // ponto da cabeça (coordenadas da cabeça, raio 100) -> quadro
  const pontoCab = (o, p) => {
    const th = (o.tilt || 0) * PI / 180, q = [p[0], p[1] - 92], r = [q[0] * Math.cos(th) - q[1] * Math.sin(th), q[0] * Math.sin(th) + q[1] * Math.cos(th) + 92];
    const X = (r[0] + (o.hx || 0)) * o.s * (o.flip ? -1 : 1), Y = (r[1] - 398 + (o.hy || 0) + (o.bob || 0)) * o.s, a = (o.lean || 0) * PI / 180;
    return [o.x + X * Math.cos(a) - Y * Math.sin(a), o.y + X * Math.sin(a) + Y * Math.cos(a)];
  };
  const escurece = (op, cor = '#08040A') => (op > 0.004 ? `<rect x="-700" y="-600" width="3320" height="2300" fill="${cor}" opacity="${r3(op)}"/>` : '');
  const flash = (op) => (op > 0.004 ? `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(op)}"/>` : '');

  // ---------------------------------------------------------------- personagens deste bloco
  const JORAO_V = { ...JORAO, beard: true, beardLen: -16 };                  // Jorão depois dos doze anos (2 Kings 3:1)
  const JEU_SEM = { ...JEU, helmet: false, hairType: 'short', faceDy: 0, bow: false };   // no acampamento e na casa, sem o elmo
  const JEU_ARCO = { ...JEU, bow: false };                                   // o arco está na mão
  const JEU_JOVEM = { ...JEU, beardLen: -34, bow: false };                   // anos antes, na comitiva de Acabe (2 Kings 9:25)
  const BIDCAR = SOLDADO(1);
  const COROA_J = JORAO.gems;

  // ---------------------------------------------------------------- objetos
  // o elmo de Jeú na mão ou no chão (centro em x, y)
  const elmo = (x, y, s, r = 0) => G(x, y, s, `<g transform="translate(0 100)"><path d="M -11 -150 C -18 -196 -30 -214 -6 -236 C 18 -214 19 -190 11 -150 Z" fill="#B23A3A" ${stk(5)}/><path d="M -110 -46 C -112 -132 -62 -166 0 -166 C 62 -166 112 -132 110 -46 Z" fill="url(#jzBronze)" ${stk(6.5)}/><path d="M -76 -108 Q -42 -150 8 -154" fill="none" stroke="#F8E2AE" stroke-width="9" stroke-linecap="round" opacity="0.75"/><path d="M -116 -63 L 116 -63 L 113 -40 L -113 -40 Z" fill="#8F6226" ${stk(5.5)}/></g>`, r);
  // o frasco de óleo (2 Kings 9:1): a boca fica em (0, -62)
  const frasco = (x, y, s, r = 0) => G(x, y, s, `<path d="M -22 30 Q -34 -6 -12 -26 L -9 -54 L 9 -54 L 12 -26 Q 34 -6 22 30 Q 0 40 -22 30 Z" fill="#D9B27A" ${stk(4.5)}/><path d="M -22 30 Q -34 -6 -12 -26 L -9 -54 L 9 -54 L 12 -26 Q 34 -6 22 30 Q 0 40 -22 30 Z" fill="url(#jzShBody)"/><rect x="-12" y="-64" width="24" height="12" rx="4" fill="#8A6642" ${stk(3.5)}/><path d="M -25 2 Q 0 10 25 2" stroke="#A8743A" stroke-width="4" fill="none"/>`, r);
  // tronco para sentar (cobre as pernas de quem senta atrás dele)
  const tronco = (x, y, wd, h = 110) => `<rect x="${f1(x - wd / 2)}" y="${f1(y)}" width="${f1(wd)}" height="${h}" rx="${h / 2}" fill="#7A5236" ${stk(6)}/><path d="M ${f1(x - wd / 2 + 40)} ${f1(y + 30)} L ${f1(x + wd / 2 - 60)} ${f1(y + 26)} M ${f1(x - wd / 2 + 70)} ${f1(y + 70)} L ${f1(x + wd / 2 - 30)} ${f1(y + 74)}" stroke="#5A3A22" stroke-width="5" stroke-linecap="round"/><ellipse cx="${f1(x + wd / 2 - h * 0.28)}" cy="${f1(y + h / 2)}" rx="${f1(h * 0.28)}" ry="${f1(h / 2 - 4)}" fill="#B88A5E" ${stk(5)}/><ellipse cx="${f1(x + wd / 2 - h * 0.28)}" cy="${f1(y + h / 2)}" rx="${f1(h * 0.14)}" ry="${f1(h / 4)}" fill="none" stroke="#8A6642" stroke-width="4"/>`;
  // tenda do acampamento
  const tenda = (x, y, s, cor) => G(x, y, s, `<line x1="0" y1="-150" x2="0" y2="-212" ${stk(13)}/><line x1="0" y1="-150" x2="0" y2="-212" stroke="#6B4A33" stroke-width="5" stroke-linecap="round"/><path d="M 0 -212 L 46 -199 L 0 -184 Z" fill="#8C2F2F" ${stk(4)}/><path d="M -150 0 C -110 -40 -40 -110 0 -150 C 40 -110 110 -40 150 0 Z" fill="${cor}" ${stk(6)}/><path d="M 2 -146 C 42 -106 108 -42 146 -3 L 2 -3 Z" fill="#000" opacity="0.14"/><path d="M -22 0 L 0 -84 L 22 0 Z" fill="#2A1D16" ${stk(5)}/>`);
  // lança fincada no chão
  const lanca = (x, y, s) => G(x, y, s, `<line x1="0" y1="0" x2="0" y2="-300" ${stk(11)}/><line x1="0" y1="0" x2="0" y2="-300" stroke="#8A6642" stroke-width="5"/><path d="M -12 -300 L 0 -350 L 12 -300 Z" fill="#B9BCC4" ${stk(4)}/>`);
  // fogueira com pedras, lenha, chama e brasas
  function fogueira(x, y, s, t) {
    let g = `<circle cx="0" cy="-60" r="260" fill="url(#jzGlow)" opacity="${r3(0.55 + 0.08 * Math.sin(t * 13))}"/>`;
    g += [-90, -50, 0, 50, 90].map((dx, i) => `<ellipse cx="${dx}" cy="${4 - (i % 2) * 6}" rx="30" ry="18" fill="#8A847A" ${stk(4)}/>`).join('');
    g += `<path d="M -80 -6 L 70 -40 M -70 -40 L 80 -6" ${stk(26)}/><path d="M -80 -6 L 70 -40 M -70 -40 L 80 -6" stroke="#6B4A33" stroke-width="16" stroke-linecap="round"/>`;
    for (let k = 0; k < 3; k++) {
      const ph = k * 2.1, h = 150 + 36 * Math.sin(t * 9 + ph) + 20 * Math.sin(t * 17 + ph * 2), dx = (k - 1) * 34 + Math.sin(t * 6 + ph) * 5;
      g += `<path d="M ${f1(dx - 40)} -20 C ${f1(dx - 44)} ${f1(-h * 0.5)} ${f1(dx - 6)} ${f1(-h * 0.7)} ${f1(dx + Math.sin(t * 8 + ph) * 8)} ${f1(-h)} C ${f1(dx + 10)} ${f1(-h * 0.66)} ${f1(dx + 44)} ${f1(-h * 0.5)} ${f1(dx + 40)} -20 Z" fill="#FF8A3C" ${stk(4.5)}/>`;
      g += `<path d="M ${f1(dx - 22)} -20 C ${f1(dx - 24)} ${f1(-h * 0.36)} ${f1(dx)} ${f1(-h * 0.5)} ${f1(dx + 2)} ${f1(-h * 0.66)} C ${f1(dx + 8)} ${f1(-h * 0.46)} ${f1(dx + 24)} ${f1(-h * 0.34)} ${f1(dx + 22)} -20 Z" fill="#FFD25A"/>`;
    }
    const r = rng(17);
    for (let i = 0; i < 8; i++) { const sp = 0.6 + r() * 0.5, ph = (t * sp + r()) % 1; g += `<circle cx="${f1((r() - 0.5) * 120 + Math.sin(t * 3 + i) * 14)}" cy="${f1(-40 - ph * 320)}" r="${f1(3 + r() * 3)}" fill="#FFD27A" opacity="${r3(1 - ph)}"/>`; }
    return G(x, y, s, g);
  }
  // fumaça que sobe de um pavio apagado
  const fumaca = (x, y, d, k = 1) => {
    let s = '';
    for (let i = 0; i < 3; i++) { const dd = d - i * 0.22; if (dd <= 0) continue; s += `<path d="M ${x} ${y} C ${f1(x - 20 + Math.sin(dd * 3 + i) * 34 * k)} ${f1(y - 70 - dd * 50 * k)} ${f1(x + 30 + Math.sin(dd * 2.4 + i) * 44 * k)} ${f1(y - 150 - dd * 90 * k)} ${f1(x - 10 + Math.sin(dd * 3.3 + i) * 34 * k)} ${f1(y - 250 - dd * 130 * k)}" fill="none" stroke="#B9B2BE" stroke-width="${f1((12 - i * 3) * k)}" stroke-linecap="round" opacity="${r3(0.6 * clamp(1 - dd / 2.4))}" filter="url(#jzBlur3)"/>`; }
    return s;
  };
  // a coroa de Jorão no chão, de lado
  const coroaChao = (x, y, s, rotc, gl) => `<ellipse cx="${f1(x)}" cy="${f1(y + 4)}" rx="${f1(80 * s)}" ry="${f1(12 * s)}" fill="#000" opacity="0.3"/>` + G(x, y - 30 * s, s, crownSvg(COROA_J, gl), rotc);

  // ---------------------------------------------------------------- carro (com ou sem condutor)
  // como a biga do boneco-lib, mas o condutor é opcional e escolhe a mão das rédeas (rider.redea: 'R' | 'L' | 'nenhuma');
  // o.extra entra atrás do condutor (estandarte), o.passageiro é outro boneco no carro (coordenadas do carro)
  function bigaW(o) {
    const ph = o.gallop, t = o.t || 0, run = ph != null, cb = run ? Math.sin(ph * 2 + 1) * 4 : 0;
    const car = carro({ spin: o.spin || 0, fast: run && o.fast !== false });
    const hb = run ? Math.sin(ph * 2) * 7 : Math.sin(t * 1.7) * 1.5, nod = (run ? Math.sin(ph * 2 + 0.6) * 5 : Math.sin(t * 1.3) * 1.5) + (o.nod || 0);
    let bit = rotP([256, -306], [96, -250], nod); bit = [bit[0] + 350, bit[1] + hb];
    if (o.rear) bit = rotP(bit, [266, 0], -o.rear);
    let rider = '', rein = '';
    if (o.rider) {
      const r = o.rider, RS = 0.62, fx = 16, fy = -98 + cb;
      const aR = { bend: 1, hand: 'fist', to: [150, -236], ...(r.armR || {}) };
      const rd = fig({ x: fx, y: fy, s: RS, noShadow: true, t, ...r, armR: aR });
      if (r.redea !== 'nenhuma') {
        const mao = r.redea === 'L' ? ((r.armL && r.armL.to) || [-108, -128]) : aR.to, a = (r.lean || 0) * PI / 180, X = mao[0] * RS, Y = (mao[1] + (r.bob || 0)) * RS;
        const hn = [fx + X * Math.cos(a) - Y * Math.sin(a), fy + X * Math.sin(a) + Y * Math.cos(a)];
        rein = `<path d="M ${f1(hn[0])} ${f1(hn[1])} Q ${f1((hn[0] + bit[0]) / 2)} ${f1((hn[1] + bit[1]) / 2 + (run ? 18 : 44))} ${f1(bit[0])} ${f1(bit[1])}" fill="none" ${stk(5)}/>`;
      }
      rider = rd.tudo;
    } else rein = `<path d="M 118 -236 Q ${f1((118 + bit[0]) / 2)} ${f1(-70 + hb)} ${f1(bit[0])} ${f1(bit[1])}" fill="none" ${stk(5)}/>`;
    const pole = `<line x1="104" y1="-116" x2="372" y2="-200" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="104" y1="-116" x2="372" y2="-200" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>`;
    const sombra = o.semSombra ? '' : `<ellipse cx="20" cy="4" rx="150" ry="18" fill="#000" opacity="0.16"/><ellipse cx="350" cy="4" rx="170" ry="18" fill="#000" opacity="0.16"/>`;
    const inner = sombra + `<g transform="translate(0 ${f1(cb)})">${car.tras}</g>` + pole + G(350, 0, 1, horse({ gallop: ph, t, rear: o.rear, col: o.col, nod: o.nod })) + rein + (o.extra || '') + (o.passageiro || '') + rider + `<g transform="translate(0 ${f1(cb)})">${car.frente}</g>`;
    return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3(o.s * (o.flip ? -1 : 1))} ${r3(o.s)})">${inner}</g>`;
  }
  // de perto, no carro (de frente): o boneco grande, a borda do carro embaixo, as rédeas descendo para fora do quadro
  function noCarro(t, o) {
    const S = o.s || 1.65, cab = o.cab || 440, x = o.x, F = o.fig || {};
    const fo = { x, y: cab + 398 * S + (o.dy || 0), s: S, c: o.c, noShadow: true, t, bob: Math.sin(t * 2.4 + x) * 2.5, cloakWind: 0.15, ...F };
    fo.armL = { to: [-76, -168], hand: 'fist', ...(F.armL || {}) };
    fo.armR = { to: [76, -168], hand: 'fist', ...(F.armR || {}) };
    const jf = fig(fo), Y0 = cab + 385;
    const fr = `M ${x - 500} 1300 L ${x - 500} ${Y0 + 60} Q ${x} ${Y0 - 50} ${x + 500} ${Y0 + 60} L ${x + 500} 1300 Z`;
    let rim = `<path d="${fr}" fill="#8A6642" ${stk(9)}/><path d="${fr}" fill="url(#jzShBody)"/><path d="M ${x - 500} ${Y0 + 60} Q ${x} ${Y0 - 50} ${x + 500} ${Y0 + 60}" fill="none" stroke="#E4B750" stroke-width="16" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, px = x - 500 + 1000 * u, py = Y0 + 60 - 220 * u * (1 - u) + 36; rim += `<circle cx="${f1(px)}" cy="${f1(py)}" r="8" fill="#E4B750" ${stk(3)}/>`; }
    let red = '';
    if (o.redeas !== false) [fo.armL, fo.armR].forEach((a, i) => { if (a.hand !== 'fist' || a.solta) return; const h = [x + a.to[0] * S * (fo.flip ? -1 : 1), fo.y + (a.to[1] + fo.bob) * S]; red += `<path d="M ${f1(h[0])} ${f1(h[1])} Q ${f1(h[0] + (i ? 40 : -40))} ${f1(h[1] + 220)} ${f1(h[0] + (i ? 70 : -70))} 1300" fill="none" ${stk(9)}/>`; });
    return (o.fundo || '') + (o.atras || '') + jf.tras + jf.corpo + jf.ombros + jf.cabeca + rim + red + jf.bracoL + jf.bracoR + (o.frente || '');
  }
  // a vinha de Nabote espelhada: o palácio fica à direita (é para lá que Jorão foge e que Jeú aponta)
  const vinhaF = (t, o = {}) => flipX(1100, vinhaW(t, o));
  const fundoVinha = (t, bx, by, bz, o = {}) => `<g filter="url(#jzBlur7)">${cam(vinhaF(t, { hora: 'tarde', seca: 0.8, ...o }), bx, by, bz, 960 - bx, 540 - by)}</g>`;

  // ================================================================ 59 e 60. as duas lamparinas
  const LA = { x: 600, y: 704, s: 2.3 }, LJ = { x: 1180, y: 704, s: 2.3 };
  const chamaJ = [LJ.x + 94 * LJ.s, LJ.y - 72 * LJ.s];
  function scLamparinas(t) {
    const tA = w(59, 2), tD = w(60, 1);                                      // "cumpriu", "demorou"
    const fl = t > tA - 0.4 && t < tA ? 0.45 * Math.abs(Math.sin(t * 37)) * prog(t, tA - 0.4, tA) : 0;
    const apaga = clamp(fl + E.in(prog(t, tA, tA + 0.12)));
    let s = rect(-700, -600, 3320, 2300, '#1E1218');
    for (let r = 0; r < 8; r++) for (let c = 0; c < 18; c++) { const x = c * 170 - (r % 2) * 85 - 400, y = -60 + r * 100; s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="#2B1A22" opacity="0.8"/>`; }
    s += `<g filter="url(#jzBlur7)">${rect(80, -600, 140, 1400, '#2E1E22')}${rect(1760, -600, 140, 1400, '#2E1E22')}<path d="M 820 600 L 820 200 A 140 140 0 0 1 1100 200 L 1100 600 Z" fill="#161428"/><circle cx="1000" cy="230" r="34" fill="#F3EBD2" opacity="0.45"/></g>`;
    s += rect(-700, 700, 3320, 1000, '#3E2A20') + rect(-700, 700, 3320, 18, '#5A3E2C') + `<line x1="-700" y1="700" x2="2620" y2="700" ${stk(6)}/>`;
    [770, 860, 980].forEach((y, i) => { s += `<path d="M -700 ${y} C 200 ${y - 14 + i * 6} 1200 ${y + 16} 2620 ${y - 6}" stroke="#33221A" stroke-width="5" fill="none" opacity="0.7"/>`; });
    // a coroa de Acabe na almofada, ao lado da lamparina dele
    const glA = 0.3 * (1 - apaga) + 0.2 * Math.sin(t * 3) * (1 - apaga);
    s += `<ellipse cx="330" cy="708" rx="140" ry="24" fill="#000" opacity="0.35"/><path d="M 200 702 C 200 650 460 650 460 702 C 460 730 200 730 200 702 Z" fill="#4B3A6B" ${stk(5)}/><path d="M 222 690 C 300 674 360 674 438 690" stroke="#E4B750" stroke-width="5" fill="none"/>` + G(330, 676, 1.1, crownSvg(ACABE.gems, Math.max(0, glA)), -8);
    s += lamparina(LA.x, LA.y, LA.s, t, apaga);
    if (t > tA) s += fumaca(LA.x + 90 * LA.s, LA.y - 32 * LA.s, t - tA, 1.3);
    // apagou: o lado dele escurece
    s += escurece(0.42 * E.out(prog(t, tA, tA + 0.5)));
    // o lado dela: o pote de kohl, o pincel e o véu dobrado
    s += `<ellipse cx="1560" cy="708" rx="70" ry="12" fill="#000" opacity="0.35"/>` + potinho(1560, 704, 1.5) + `<line x1="1620" y1="698" x2="1720" y2="686" ${stk(13)}/><line x1="1620" y1="698" x2="1718" y2="686" stroke="#2A2030" stroke-width="6" stroke-linecap="round"/>`;
    s += `<path d="M 1700 708 C 1720 664 1790 652 1850 664 C 1910 674 1950 690 1960 708 Z" fill="#8E2F45" ${stk(5)}/><path d="M 1724 694 C 1790 676 1880 680 1946 700" stroke="#E4B750" stroke-width="5" fill="none"/>`;
    const firme = 0.12 * E.out(prog(t, tD - 0.3, tD + 0.3));
    s += `<circle cx="${f1(chamaJ[0])}" cy="${f1(chamaJ[1])}" r="${f1(260 + 40 * Math.sin(t * 5))}" fill="url(#jzGlow)" opacity="${r3(0.18 + firme)}"/>` + lamparina(LJ.x, LJ.y, LJ.s, t + 0.7, 0);
    // câmera: as duas; empurra na de Acabe; vai para a dela; mergulha na chama
    const p1 = E.inOut(prog(t, LIMITES[4], tA - 0.1)), p2 = E.inOut(prog(t, seg(60) - 0.55, seg(60) + 0.35)), p3 = E.in(prog(t, tD - 0.15, at(61)));
    const cx = lerp(lerp(lerp(960, 760, p1), 1300, p2), chamaJ[0], p3), cy = lerp(lerp(540, 570, p1), 560, p2), cy2 = lerp(cy, chamaJ[1], p3);
    const z = zl(p3, lerp(lerp(1.1, 1.26, p1), 1.38, p2), 4.6);
    return out(ctr(s, cx, cy2, z), { vig: 1.3 });
  }

  // ================================================================ 61 e 62. a chamada do app, numa mesa de hoje
  // A câmera sai da chama de uma lamparina igual, que está numa mesa de hoje, ao lado de uma Bíblia aberta e de um
  // celular com o peixe e o nome do app (como no cartão final). Sem telas nem números inventados.
  const LH = { x: 520, y: 772, s: 1.3 }, chamaH = [LH.x + 94 * LH.s, LH.y - 72 * LH.s];
  const CEL = { x: 1540, y: 420, w: 250, h: 450 };
  function caneca(x, y, t) {
    let s = `<ellipse cx="${x}" cy="${y + 4}" rx="96" ry="16" fill="#000" opacity="0.18"/>`;
    s += `<path d="M ${x + 64} ${y - 140} Q ${x + 134} ${y - 130} ${x + 62} ${y - 46}" fill="none" ${stk(18)}/><path d="M ${x + 64} ${y - 140} Q ${x + 134} ${y - 130} ${x + 62} ${y - 46}" fill="none" stroke="#F8F7F4" stroke-width="8"/>`;
    s += `<path d="M ${x - 72} ${y - 172} L ${x + 72} ${y - 172} L ${x + 64} ${y - 8} Q ${x} ${y + 8} ${x - 64} ${y - 8} Z" fill="#F8F7F4" ${stk(6)}/><path d="M ${x - 70} ${y - 116} L ${x + 69} ${y - 116}" stroke="#2383E2" stroke-width="12"/><ellipse cx="${x}" cy="${y - 172}" rx="72" ry="14" fill="#6B4A33" ${stk(5)}/>`;
    for (let i = 0; i < 3; i++) { const ph = (t * 0.45 + i / 3) % 1; s += `<path d="M ${x - 30 + i * 30} ${y - 190} q ${f1(-20 + Math.sin(t * 2 + i) * 14)} -50 0 -100 q ${f1(20 + Math.sin(t * 2.6 + i) * 10)} -50 0 -100" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="${r3(0.5 * Math.sin(ph * PI))}" transform="translate(0 ${f1(-ph * 60)})" filter="url(#jzBlur3)"/>`; }
    return s;
  }
  function biblia(t, pg) {
    let s = `<ellipse cx="1000" cy="910" rx="340" ry="28" fill="#000" opacity="0.2"/>`;
    s += `<path d="M 690 712 L 1000 740 L 1310 712 L 1334 888 L 1000 912 L 666 888 Z" fill="#6A2E2E" ${stk(6)}/>`;
    s += `<path d="M 712 700 Q 860 688 1000 724 L 1000 892 Q 860 862 694 872 Z" fill="#F6EFDF" ${stk(5)}/><path d="M 1288 700 Q 1140 688 1000 724 L 1000 892 Q 1140 862 1306 872 Z" fill="#F6EFDF" ${stk(5)}/>`;
    s += `<path d="M 1000 724 L 1000 892" stroke="#C9B89A" stroke-width="6"/>`;
    for (let i = 0; i < 6; i++) {
      const y = 728 + i * 24, k = i / 5;
      s += `<path d="M ${f1(730 - k * 6)} ${f1(y - 6 + k * 4)} Q 860 ${f1(y - 12 + k * 6)} 980 ${f1(y + 14 + k * 4)}" fill="none" stroke="#8A7A60" stroke-width="5" stroke-dasharray="16 6 24 6 10 6" opacity="0.7"/>`;
      s += `<path d="M ${f1(1270 + k * 6)} ${f1(y - 6 + k * 4)} Q 1140 ${f1(y - 12 + k * 6)} 1020 ${f1(y + 14 + k * 4)}" fill="none" stroke="#8A7A60" stroke-width="5" stroke-dasharray="20 6 12 6 22 6" opacity="0.7"/>`;
    }
    s += `<path d="M 996 892 L 986 966 L 1000 954 L 1014 968 L 1008 892 Z" fill="#2383E2" ${stk(3.5)}/>`;
    if (pg > 0 && pg < 1) {
      const e = E.inOut(pg), xe = lerp(1290, 710, e), lift = Math.sin(e * PI) * 70, xm = (1000 + xe) / 2;
      s += `<path d="M 1000 724 Q ${f1(xm)} ${f1(700 - lift)} ${f1(xe)} ${f1(700 - lift * 0.5)} L ${f1(xe)} ${f1(872 - lift * 0.5)} Q ${f1(xm)} ${f1(870 - lift)} 1000 892 Z" fill="#FBF6EA" ${stk(4.5)}/>`;
    }
    return s;
  }
  function celular(t, liga, tLiga, pulso) {
    const { x: X, y: Y0, w: Wc, h: Hc } = CEL;
    let s = `<ellipse cx="${X}" cy="${Y0 + Hc + 16}" rx="170" ry="18" fill="#000" opacity="0.2"/>`;
    s += `<path d="M ${X - 96} ${Y0 + Hc + 14} L ${X + 96} ${Y0 + Hc + 14} L ${X + 64} ${Y0 + Hc - 30} L ${X - 64} ${Y0 + Hc - 30} Z" fill="#9A9CA3" ${stk(5)}/>`;
    s += `<rect x="${X - Wc / 2}" y="${Y0}" width="${Wc}" height="${Hc}" rx="38" fill="#1E1F22" ${stk(6)}/>`;
    const sx = X - Wc / 2 + 14, sy = Y0 + 16, sw = Wc - 28, sh = Hc - 32, id = 'b5cel' + (UID++);
    s += `<clipPath id="${id}"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="28"/></clipPath><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="28" fill="#2A2B2F"/>`;
    s += `<g clip-path="url(#${id})"><path d="M ${sx - 20} ${sy + 160} L ${sx + 140} ${sy - 20} L ${sx + 200} ${sy - 20} L ${sx - 20} ${sy + 230} Z" fill="#FFFFFF" opacity="0.06"/>`;
    if (liga > 0) {
      s += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="${C.paper}" opacity="${r3(liga)}"/>`;
      const nada = E.out(prog(t, tLiga, tLiga + 0.8)), fx = lerp(-300, 0, nada), wig = Math.sin((t - tLiga) * 9) * 7 * (1 - nada * 0.7), wm = E.out(prog(t, tLiga + 0.5, tLiga + 1.0));
      const k = 1 + 0.12 * Math.sin(prog(t, pulso, pulso + 0.42) * PI);
      s += `<g transform="translate(${X} ${Y0 + 210}) scale(${r3(k)}) translate(${-X} ${-(Y0 + 210)})">`;
      s += `<g transform="translate(${f1(X - 84 + fx)} ${Y0 + 120}) rotate(${f1(wig)} 84 42) scale(0.42)" opacity="${r3(liga)}">${fishGlyph(C.b500, C.paper)}</g>`;
      s += `<g transform="translate(${f1(X - 92 + (1 - wm) * 30)} ${Y0 + 248}) scale(0.283)" opacity="${r3(wm * liga)}">${wordmark(C.ink)}</g></g>`;
    }
    s += `</g><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="28" fill="none" stroke="#111" stroke-width="3"/><rect x="${X - 34}" y="${Y0 + 24}" width="68" height="14" rx="7" fill="#111"/>`;
    return s;
  }
  // mão de alguém de hoje: F é a ponta do dedo, d a direção do punho para o dedo
  function maoHoje(F, d, aperta = 0) {
    const [dx, dy] = d, nx = -dy, ny = dx, P = [F[0] - dx * 92, F[1] - dy * 92], Wr = [F[0] - dx * 150, F[1] - dy * 150], B = [Wr[0] - dx * 900, Wr[1] - dy * 900];
    const ln = (a, b, c, wd) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`;
    const sk = '#D7A577', sl = '#5C6B7E';
    let s = ln(B, Wr, OL, 112) + ln(B, Wr, sl, 98) + ln([Wr[0] - dx * 20, Wr[1] - dy * 20], [Wr[0] - dx * 34, Wr[1] - dy * 34], '#4A5868', 98);
    s += `<circle cx="${f1(P[0] - nx * 30)}" cy="${f1(P[1] - ny * 30)}" r="22" fill="${sk}" ${stk(5)}/>`;
    s += ln(P, [F[0] - dx * aperta * 6, F[1] - dy * aperta * 6], OL, 40) + ln(P, [F[0] - dx * aperta * 6, F[1] - dy * aperta * 6], sk, 28);
    s += `<circle cx="${f1(P[0])}" cy="${f1(P[1])}" r="54" fill="${sk}" ${stk(6)}/>` + [-1, 0, 1].map((k) => `<path d="M ${f1(P[0] + nx * k * 16 + dx * 20)} ${f1(P[1] + ny * k * 16 + dy * 20)} l ${f1(dx * 12)} ${f1(dy * 12)}" stroke="${OL}" stroke-width="4" opacity="0.45" stroke-linecap="round"/>`).join('');
    return s;
  }
  const setaBaixo = (x, y, k, op) => (op <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(k)})" opacity="${r3(op)}"><circle r="50" fill="${C.b500}" ${stk(5)}/><path d="M 0 -24 L 0 22 M -20 4 L 0 24 L 20 4" fill="none" stroke="${C.paper}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  function scApp(t) {
    const T0 = at(61), tLuz = T0 + 0.35, tPl = w(61, 16), tToque = tPl + 0.42, tPr = w(61, 21), tLink = seg(62), tDesc = w(62, 4);
    const luz = E.inOut(prog(t, tLuz, tLuz + 0.55));
    let s = rect(-700, -600, 3320, 2300, '#EDE4D6');
    for (let i = 0; i < 14; i++) s += `<line x1="${-300 + i * 190}" y1="-600" x2="${-300 + i * 190}" y2="640" stroke="#E2D8C8" stroke-width="6"/>`;
    // janela de dia
    s += `<rect x="40" y="20" width="480" height="520" rx="10" fill="#CFE6F8" ${stk(8)}/>` + cloud(((t * 16) % 640) - 60, 180, 0.9) + `<line x1="280" y1="20" x2="280" y2="540" ${stk(7)}/><line x1="40" y1="280" x2="520" y2="280" ${stk(7)}/>`;
    s += `<path d="M 60 540 L 500 540 L 760 1300 L -200 1300 Z" fill="url(#jzBeam)" opacity="0.4"/>`;
    // a mesa
    s += rect(-700, 640, 3320, 1000, '#C79A68') + rect(-700, 640, 3320, 16, '#D8AE7C') + `<line x1="-700" y1="640" x2="2620" y2="640" ${stk(6)}/>`;
    [700, 780, 880, 1010].forEach((y, i) => { s += `<path d="M -700 ${y} C 300 ${y - 10 + i * 4} 1300 ${y + 12} 2620 ${y - 4}" stroke="#B0855A" stroke-width="5" fill="none" opacity="0.7"/>`; });
    s += caneca(250, 790, t);
    s += `<g transform="translate(40 0)">` + biblia(t, prog(t, w(61, 13) - 0.1, w(61, 13) + 0.45)) + `</g>`;
    const liga = E.out(prog(t, tToque, tToque + 0.25));
    s += celular(t, liga, tToque, tPr);
    // a mão que acorda o celular
    const ent = E.out(prog(t, tPl - 0.2, tToque - 0.04)), sai = E.inOut(prog(t, tToque + 0.3, tToque + 0.85));
    if (ent > 0 && sai < 1) {
      const F0 = [CEL.x + 20, CEL.y + 250], d = [-0.72, -0.69], F = L2(L2([2350, 1250], F0, ent), [2400, 1300], sai), ap = Math.sin(prog(t, tToque - 0.05, tToque + 0.15) * PI);
      s += maoHoje([F[0] + 8 * ap, F[1] + 8 * ap], d, ap);
    }
    // "O link tá na descrição": uma seta azul discreta, ao lado do celular, apontando para baixo
    const sp = EZ.over(prog(t, tLink, tLink + 0.3)), quica = Math.abs(Math.sin((t - tLink) * 6.5)) * 18 * (t > tLink ? 1 : 0);
    s += setaBaixo(CEL.x + 250, CEL.y + 300 + quica, 0.9 * Math.max(0.01, sp), clamp(sp * 1.5));
    // escuro no começo (ainda dentro da história); a luz "acende" e a lamparina fica
    s += escurece(0.9 * (1 - luz), '#0E0A10');
    s += lamparina(LH.x, LH.y, LH.s, t + 0.7, 0);
    // câmera
    const p1 = E.inOut(prog(t, T0, T0 + 1.85)), p2 = E.inOut(prog(t, w(61, 7) - 0.1, w(61, 13) + 0.15)), p3 = E.inOut(prog(t, tPl - 0.1, w(61, 18) + 0.3)), p4 = E.out(prog(t, tPr - 0.05, tPr + 0.45)), p5 = prog(t, tLink, at(63));
    const c1 = L2(chamaH, [960, 560], p1), c2 = L2(c1, [1040, 690], p2), c3 = L2(c2, [1510, 640], p3);
    const z = zl(p1, LJ.s * 4.6 / LH.s, 1.0) * lerp(1, 1.28, p2) * lerp(1, 1.42 / 1.28, p3) * lerp(1, 1.1, p4) * lerp(1, 1.04, p5);
    return out(ctr(s, c3[0], c3[1], z), { vig: lerp(1.3, 0.7, luz) });
  }

  // ================================================================ 63. "Acabe morreu.": o carro dele volta vazio
  function scCarroVazio(t) {
    const T0 = at(63), T1 = wt(63, 'And') - 0.2, u = prog(t, T0, T1 + 0.4);
    let s = ceu('sangue', t, { solX: 1460, solY: 540 });
    s += hills(560, 80, 0.003, 71, '#7A3B33', 0, -700, 2620) + hills(640, 40, 0.005, 73, '#5F2E29', t * 4, -700, 2620);
    s += rect(-700, 700, 3320, 1000, '#6A3A30') + `<line x1="-700" y1="700" x2="2620" y2="700" ${stk(6)}/>` + `<path d="M -700 820 Q 960 790 2620 830 L 2620 900 Q 960 870 -700 900 Z" fill="#7E4A3A"/>`;
    s += passaros(t, 4, 120, 31, '#1E1014');
    const x = lerp(470, 690, u);
    s += rastro(x - 80, 868, t, { n: 5, len: 260, s: 0.55, rate: 0.7, c: '#8A5040' });
    // o estandarte roxo do rei, caído para trás
    const estandarte = `<line x1="-70" y1="-150" x2="-104" y2="-430" ${stk(11)}/><line x1="-70" y1="-150" x2="-104" y2="-430" stroke="#6B4A33" stroke-width="5"/><path d="M -104 -424 C ${f1(-150 + Math.sin(t * 2) * 6)} -420 ${f1(-190 + Math.sin(t * 2.4) * 8)} -390 ${f1(-206 + Math.sin(t * 2) * 6)} -340 L ${f1(-170 + Math.sin(t * 2.2) * 6)} -352 L ${f1(-160 + Math.sin(t * 1.8) * 6)} -300 C -140 -330 -116 -350 -100 -360 Z" fill="#4B3A6B" ${stk(5)}/><path d="M -110 -404 C -140 -398 -168 -380 -180 -356" stroke="#E4B750" stroke-width="6" fill="none"/>`;
    s += bigaW({ x, y: 880, s: 0.95, gallop: t * 4.4, spin: x / (72 * 0.95), t, col: '#5A4232', nod: 13, fast: false, extra: estandarte });
    s += `<g filter="url(#jzBlurH)" opacity="0.85">` + [0, 1, 2].map((i) => { const mx = (((i * 760 - t * 160) % 2280) + 2280) % 2280 - 300; return `<path d="M ${f1(mx)} 1100 q 30 -200 -30 -330 q 90 110 110 330 q 30 -180 100 -260 q -30 140 -10 260 Z" fill="#3E2220"/>`; }).join('') + `</g>`;
    return out(ctr(s, lerp(900, 980, u), 600, 1.04 + 0.05 * u), { vig: 1.3 });
  }

  // ================================================================ 63. "E ela continuou no palácio, agora como mãe do rei."
  // Jorão no trono; ela entra e põe a mão no ombro do filho.
  const JO = { x: 960, y: 880, s: 0.95 }, JZ_ = { x: 1240, y: 852, s: 0.93 };
  const ombroJorao = [JO.x + 84 * JO.s + 6, JO.y - 292 * JO.s + 14];
  function scMaeDoRei(t) {
    const T0 = wt(63, 'And') - 0.2, tE = wt(63, 'And'), tM = wt(63, 'now'), tMae = w(63, 12);
    let s = salaoW(t, { janelas: 'tarde', lampAcesa: true });
    const anda = E.inOut(prog(t, tE - 0.15, tE + 1.05)), xj = lerp(1760, JZ_.x, anda), andando = anda > 0.01 && anda < 0.99;
    const mao = EZ.over(prog(t, tM, tM + 0.32)), olha = E.inOut(prog(t, tM + 0.12, tM + 0.45)), cam2 = E.inOut(prog(t, tMae - 0.1, tMae + 0.5));
    const jo = fig({ ...JO, c: JORAO, t, bob: Math.sin(t * 2) * 2, tilt: lerp(0, -4, olha),
      face: { look: [lerp(0.15, 0.75, olha), lerp(0.1, -0.55, olha)], blink: piscar(t, 1.1), curve: lerp(-0.15, 0.1, olha), brow: [[-0.25, 0.3 + 0.2 * olha], [-0.25, 0.3 + 0.2 * olha]] },
      armL: { to: [-104, -140] }, armR: { to: [104, -140] } });
    const jzo = { x: xj, y: JZ_.y, s: JZ_.s, bob: andando ? 0 : Math.sin(t * 2.2) * 2 };
    const alvo = local(jzo, ombroJorao[0], ombroJorao[1]);
    const jz = fig({ ...jzo, c: JEZ, t, crown: true, walk: andando ? t * 10 : null, hx: -4 * mao, tilt: lerp(0, -5, mao) + 3 * cam2,
      face: { liner: [1, 1], lid: lerp(0.2, 0.42, mao), smirk: lerp(0.3, 1, mao), curve: lerp(0.15, 0.4, mao), look: [lerp(-0.85, 0.05, cam2), lerp(0.1, 0.25, cam2)], blink: piscar(t, 0.5), brow: [[0.15, 0.2], [-0.3, 0.3 + 0.4 * cam2]], ear: andando ? Math.sin(t * 10) * 9 : 0 },
      armL: mao > 0 ? { to: L2([-104, -132], alvo, mao), hand: 'open', front: true } : null, armR: { to: [108, -176] } });
    s += jz.sombra + jz.tras + jz.pes + jz.corpo + jz.ombros + jz.cabeca + jz.bracoR + jo.tudo + jz.bracoL;
    const u = prog(t, T0, at(64));
    return out(ctr(s, lerp(1010, 1100, u), lerp(610, 560, u), lerp(1.12, 1.26, E.inOut(u))), { vig: 1 });
  }

  // ================================================================ 64. "O filho dela reinou doze anos.": os dias passando na janela
  function janelaCeu(jx, dia, n) {
    const d = `M ${jx - 120} 640 L ${jx - 120} 260 A 120 120 0 0 1 ${jx + 120} 260 L ${jx + 120} 640 Z`, id = 'b5j' + (UID++);
    const ceuC = n > 0.5 ? '#1E2038' : '#BFE0F8';
    let g = `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><rect x="${jx - 130}" y="130" width="260" height="520" fill="#BFE0F8"/><rect x="${jx - 130}" y="130" width="260" height="520" fill="#1E2038" opacity="${r3(n)}"/>`;
    g += `<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2A35E" stop-opacity="0"/><stop offset="1" stop-color="#F2A35E" stop-opacity="0.9"/></linearGradient><rect x="${jx - 130}" y="300" width="260" height="350" fill="url(#${id}g)" opacity="${r3(Math.sin(n * PI))}"/>`;
    const a = ((dia + 0.25) % 1), sol = a < 0.5, q = (a % 0.5) / 0.5, bx = jx - 150 + 300 * q, by = 600 - 330 * Math.sin(q * PI);
    g += sol ? `<circle cx="${f1(bx)}" cy="${f1(by)}" r="60" fill="#FFF3C4" opacity="0.5"/><circle cx="${f1(bx)}" cy="${f1(by)}" r="34" fill="#FFF3C4"/>` : `<circle cx="${f1(bx)}" cy="${f1(by)}" r="28" fill="#F3EBD2"/><circle cx="${f1(bx + 12)}" cy="${f1(by - 8)}" r="25" fill="${ceuC}"/>`;
    if (n > 0.4) g += [0, 1, 2, 3, 4].map((i) => `<circle cx="${jx - 90 + i * 45}" cy="${200 + (i % 2) * 70}" r="2.5" fill="#F3EEDC" opacity="${r3((n - 0.4) / 0.6)}"/>`).join('');
    return g + `</g><path d="${d}" fill="none" ${stk(8)}/>`;
  }
  function scDozeAnos(t) {
    const T0 = at(64), t0 = seg(64), t1 = fim(64), P = 0.6;
    const u = Math.max(0, t - t0) / P, dia = u % 1, n = t < t0 ? 0 : 0.5 - 0.5 * Math.cos(dia * 2 * PI);
    const k = t < t0 ? -1 : Math.floor(u * 2), r = rng(k * 7 + 31);
    let s = salaoW(t, { janelas: 'dia', lampAcesa: true });
    const pj = k < 0 ? 0 : k % 4, pz = k < 0 ? 0 : (k * 3 + 1) % 4;
    const bl = t < t0 + P ? null : lerp(-70, -16, prog(t, t0 + P, t1));
    const jc = bl == null ? JORAO : { ...JORAO, beard: true, beardLen: bl };
    const jx = JO.x + (k < 0 ? 0 : (r() - 0.5) * 18);
    const jo = fig({ x: jx, y: JO.y, s: JO.s, c: jc, t, bob: 0,
      face: { look: [[0.15, 0.1], [-0.6, 0.2], [0.2, 0.7], [0.7, -0.5]][pj], blink: 0, curve: [-0.1, -0.3, 0, 0.1][pj], lid: [0, 0.4, 0.2, 0][pj] },
      armL: { to: [[-104, -140], [-104, -140], [-60, -220], [-104, -140]][pj], front: pj === 2 }, armR: { to: [[104, -140], [40, -330], [60, -220], [104, -140]][pj], front: pj === 1 || pj === 2, hand: pj === 1 ? 'fist' : 'mitt' } });
    const jzo = { x: JZ_.x + (k < 0 ? 0 : (r() - 0.5) * 30), y: JZ_.y, s: JZ_.s, bob: 0 };
    const alvo = local(jzo, jx + 84 * JO.s + 6, ombroJorao[1]);
    const jz = fig({ ...jzo, c: JEZ, t, crown: true, tilt: [0, 4, -8, 0][pz], hx: [0, 0, -14, 0][pz],
      face: { liner: [1, 1], lid: 0.4, smirk: 1, curve: 0.35, look: [[0.05, 0.2], [-0.9, -0.2], [-0.8, 0.4], [1, -0.3]][pz], blink: 0, brow: [[0.15, 0.2], [-0.3, 0.6]] },
      armL: pz === 1 ? { to: [70, -180], front: true } : { to: alvo, hand: 'open', front: true }, armR: pz === 1 ? { to: [-70, -184], front: true } : { to: [108, -176] } });
    s += jz.sombra + jz.tras + jz.pes + jz.corpo + jz.ombros + jz.cabeca + jz.bracoR + jo.tudo + jz.bracoL;
    s += escurece(0.5 * n, '#0E0A24');
    s += janelaCeu(300, dia, n) + janelaCeu(1620, dia, n);
    // o tremor de exposição de quem filma o tempo passar
    const r2 = rng(Math.floor(t * 24));
    if (t > t0) s += `<rect x="-700" y="-600" width="3320" height="2300" fill="#FFF6DC" opacity="${r3(0.05 * r2())}"/>`;
    return out(ctr(s, 960, 540, 1.0 + 0.05 * prog(t, T0, at(65))), { vig: 1.1 });
  }

  // ================================================================ 65. o acampamento: o jovem profeta procura Jeú (2 Kings 9:4-5)
  const sentado = (o) => { const f = fig({ ...o, noShadow: true }); return f.tras + f.corpo + f.ombros + f.cabeca + f.bracoL + f.bracoR; };
  function acampamento(t) {
    let s = ceu('tarde', t, { solX: 1720, solY: 340 });
    s += hills(560, 60, 0.0028, 81, '#C8B48C', 0, -700, 2620) + hills(612, 36, 0.004, 83, '#B9A27A', 0, -700, 2620);
    s += rect(-700, 640, 3320, 1000, '#CDB38E') + `<line x1="-700" y1="640" x2="2620" y2="640" ${stk(6)}/>`;
    s += tenda(-120, 690, 1.15, '#C9B48E') + tenda(360, 650, 0.72, '#B8A07E') + tenda(1660, 664, 1.05, '#C9B48E') + tenda(2060, 650, 0.8, '#B8A07E');
    s += lanca(600, 660, 0.6) + lanca(640, 664, 0.6) + lanca(1430, 662, 0.62);
    [[720, 668, 0], [1500, 672, 1], [240, 676, 2]].forEach(([x, y, i]) => { s += figP(x, y, 0.4, SOLDADO(i + 3), t, { olhar: i - 1, bob: Math.sin(t * 2 + i) * 2, bracos: 1 }); });   // no figP, bracos 1 = braços abaixados
    const r = rng(41);
    for (let i = 0; i < 30; i++) { const x = -500 + r() * 2900, y = 670 + r() * 600, k = 0.5 + (y - 640) / 600; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 * k)}" ry="${f1(7 * k)}" fill="#B8A07E" ${stk(2.5 * k)}/>`; }
    return s;
  }
  function scProcura(t) {
    const T0 = at(65), tJv = w(65, 2), tPr = w(65, 5), tCh = w(65, 10), tJe = w(65, 11);
    let s = acampamento(t);
    // os comandantes reunidos em volta do fogo; Jeú sem o elmo (o elmo no tronco, ao lado)
    const conversa = Math.sin(t * 2.6);
    const vira = E.inOut(prog(t, tPr + 0.1, tPr + 0.45)), eu = EZ.over(prog(t, tCh + 0.05, tCh + 0.35));
    s += sentado({ x: 1020, y: 900, s: 0.74, c: SOLDADO(0), t, bob: Math.sin(t * 2 + 1) * 2, face: { look: [lerp(0.6, -0.9, vira), lerp(0, 0.1, vira)], blink: piscar(t, 0.4), curve: lerp(0.4, 0, vira), wide: 0.3 * vira }, armL: { to: [-90, -190] }, armR: { to: [90, -190] } }) + tronco(1020, 800, 300, 100);
    s += fogueira(1030, 950, 0.95, t);
    s += sentado({ x: 700, y: 1010, s: 0.86, c: SOLDADO(2), t, bob: Math.sin(t * 2.2) * 2, face: { look: [lerp(0.8 * (0.5 + 0.5 * conversa), -1, vira), 0], blink: piscar(t, 1.7), curve: lerp(0.5, -0.1, vira), wide: 0.35 * vira }, armL: { to: [-96, -176] }, armR: { to: [lerp(120, 96, vira), lerp(-250 + conversa * 20, -176, vira)], hand: 'open' } }) + tronco(700, 880, 330);
    const jeo = { x: 1360, y: 1010, s: 0.86, c: JEU_SEM, t, bob: Math.sin(t * 2.4) * 2 };
    s += sentado({ ...jeo, tilt: lerp(4, -4, vira), face: { look: [lerp(-0.7, -1, vira), lerp(0.1, -0.05, vira)], blink: piscar(t, 2.6), curve: lerp(0.45, 0, vira), brow: [[0, 0.5 * eu], [0, 0.5 * eu]], wide: 0.4 * eu }, armL: { to: [-96, -176] }, armR: eu > 0 ? { to: L2([96, -176], [30, -236], eu), hand: 'open', front: true } : { to: [96, -176] } }) + tronco(1360, 880, 330) + elmo(1540, 850, 0.5, 18);
    // o jovem profeta chega correndo, com o frasco
    const chega = E.out(prog(t, T0 + 0.2, tPr + 0.05)), jx = lerp(-260, 440, chega), corre = chega > 0.01 && chega < 0.97;
    const aponta = EZ.over(prog(t, tCh - 0.1, tCh + 0.18)), ofega = Math.sin(t * 9) * 6 * (1 - aponta) * (chega >= 0.97 ? 1 : 0);
    const look0 = kf(t, [[tPr, 0.4], [tPr + 0.25, 1, EZ.snap], [tPr + 0.7, 1], [tPr + 0.9, -0.4, EZ.snap], [tPr + 1.3, -0.4], [tPr + 1.45, 1, EZ.snap]]);
    s += fig({ x: jx, y: 915, s: 0.86, c: JOVEM, t, walk: corre ? t * 16 : null, lean: corre ? 9 : -2 * aponta, bob: ofega, hy: ofega,
      face: { look: [corre ? 1 : look0, 0], blink: piscar(t, 0.9), open: 0, curve: -0.1, brow: [[0.3, 0.3], [0.3, 0.3]], mouth: corre || ofega > 1 ? 'o' : null },
      armL: { to: [-100, -170], prop: (x, y) => frasco(x, y - 34, 1.1) }, armR: aponta > 0 ? { to: L2([108, -128], [215, -270], aponta), hand: 'point', l1: 104, l2: 100 } : null }).tudo;
    const p = E.inOut(prog(t, T0, tPr)), q = E.inOut(prog(t, tPr + 0.3, tCh - 0.2)), v = E.inOut(prog(t, tCh, at(66)));
    return out(ctr(s, lerp(lerp(620, 960, q), 1160, v), lerp(620, 600, q), lerp(lerp(1.12, 1.04, q), 1.2, v)), { vig: 1 });
  }

  // ================================================================ 66 e 67. dentro da casa: a unção, a luz, a sentença e a fuga
  const BARRO = { base: '#C9A77E', line: '#A88A62' };
  const PORTA = { x0: 220, x1: 500, y0: 330, y1: 860 };
  function casa(t, o = {}) {
    let s = muro(-700, -600, 2620, 860, BARRO, 101, 84);
    s += rect(-700, -600, 3320, 140, '#5A3E2C') + [-400, 0, 400, 800, 1200, 1600, 2000].map((x) => `<rect x="${x}" y="-480" width="70" height="560" fill="#6B4A33" ${stk(6)}/>`).join('');
    s += `<rect x="-700" y="40" width="3320" height="46" fill="#6B4A33" ${stk(6)}/>`;
    // janela alta à direita (o raio de luz entra por ela)
    s += `<path d="M 1380 360 L 1380 230 A 80 80 0 0 1 1540 230 L 1540 360 Z" fill="#F7E3B8" ${stk(7)}/><line x1="1433" y1="160" x2="1433" y2="360" ${stk(6)}/><line x1="1487" y1="160" x2="1487" y2="360" ${stk(6)}/><rect x="1364" y="356" width="192" height="24" rx="6" fill="#A88A62" ${stk(5)}/>`;
    // a porta: o vão claro de fora e a folha de madeira que gira na dobradiça da esquerda
    const ab = o.porta || 0, th = ab * PI / 2 * 0.95, { x0, x1, y0, y1 } = PORTA, wd = x1 - x0;
    s += `<rect x="${x0 - 30}" y="${y0 - 34}" width="${wd + 60}" height="${y1 - y0 + 34}" fill="#A88A62" ${stk(7)}/><rect x="${x0}" y="${y0}" width="${wd}" height="${y1 - y0}" fill="#FBE7C0"/><rect x="${x0}" y="${y0 + 330}" width="${wd}" height="${y1 - y0 - 330}" fill="#E0C79A"/>`;
    s += `<path d="M ${x0} ${y0 + 336} Q ${x0 + 120} ${y0 + 300} ${x1} ${y0 + 322} L ${x1} ${y0 + 346} L ${x0} ${y0 + 346} Z" fill="#D6BC8C"/>`;
    // o chão
    s += rect(-700, 860, 3320, 800, '#6E5038') + `<line x1="-700" y1="860" x2="2620" y2="860" ${stk(7)}/>`;
    [910, 990, 1110].forEach((y) => { s += `<line x1="-700" y1="${y}" x2="2620" y2="${y}" stroke="#5A3E2C" stroke-width="4" opacity="0.6"/>`; });
    if (ab > 0.02) s += `<path d="M ${x0} 860 L ${x1} 860 L ${x1 + 520} 1500 L ${x0 + 60} 1500 Z" fill="#FFF1CF" opacity="${r3(0.32 * Math.sin(th))}"/><rect x="-700" y="-600" width="3320" height="2300" fill="#FFF1CF" opacity="${r3(0.06 * Math.sin(th))}"/>`;
    const xe = x0 + wd * Math.cos(th), dz = Math.sin(th);
    s += `<path d="M ${x0} ${y0} L ${f1(xe)} ${f1(y0 - 26 * dz)} L ${f1(xe)} ${f1(y1 + 34 * dz)} L ${x0} ${y1} Z" fill="#7A5236" ${stk(6)}/>`;
    if (Math.cos(th) > 0.15) s += [0.33, 0.66].map((k) => `<line x1="${f1(x0 + (xe - x0) * k)}" y1="${f1(y0 - 26 * dz * k + 6)}" x2="${f1(x0 + (xe - x0) * k)}" y2="${f1(y1 + 34 * dz * k - 6)}" stroke="#5A3A22" stroke-width="5"/>`).join('') + `<circle cx="${f1(x0 + (xe - x0) * 0.86)}" cy="${f1(600 + 6 * dz)}" r="9" fill="#3A3A3E"/>`;
    // jarro e banquinho no canto
    s += jarroSvg(1800, 868, 1.5) + `<rect x="1600" y="770" width="140" height="22" rx="6" fill="#7A5236" ${stk(5)}/><rect x="1612" y="790" width="18" height="76" fill="#6B4A33" ${stk(4)}/><rect x="1710" y="790" width="18" height="76" fill="#6B4A33" ${stk(4)}/>`;
    return s;
  }
  // raio de luz da janela até (x, y), com o pó brilhando dentro
  function raio(t, op, x, y) {
    if (op <= 0.01) return '';
    return `<path d="M 1390 250 L 1530 250 L ${x + 260} ${y} L ${x - 260} ${y} Z" fill="url(#jzBeam)" opacity="${r3(op)}"/><path d="M 1420 250 L 1500 250 L ${x + 120} ${y} L ${x - 120} ${y} Z" fill="#FFF6DC" opacity="${r3(0.22 * op)}"/>` + OP(op, ciscos(t, x - 120, 260, 520, y - 260, 24, 13));
  }
  // o óleo: o fio que cai do frasco e as gotas que escorrem pela cabeça e pelo rosto
  function oleo(o, d, t) {
    let s = '';
    const top = pontoCab(o, [0, -96]);
    if (d > 0) {
      // brilho no cabelo molhado
      const g = pontoCab(o, [-18, -78]);
      s += `<ellipse cx="${f1(g[0])}" cy="${f1(g[1])}" rx="${f1(40 * o.s)}" ry="${f1(14 * o.s)}" fill="#FFF3C4" opacity="${r3(0.55 * clamp(d * 2))}" transform="rotate(-18 ${f1(g[0])} ${f1(g[1])})"/>`;
      const r = rng(77);
      for (let i = 0; i < 7; i++) {
        const sx = (r() - 0.5) * 170, v = 60 + r() * 50, ph = ((d * v / 100 + r()) % 1), py = -80 + ph * 200;
        if (Math.abs(sx) > 96 && py < 0) continue;
        const p = pontoCab(o, [sx * (py < 20 ? 1 : 0.8), py]);
        s += `<path d="M ${f1(p[0])} ${f1(p[1] - 14 * o.s)} C ${f1(p[0] - 7 * o.s)} ${f1(p[1])} ${f1(p[0] - 7 * o.s)} ${f1(p[1] + 8 * o.s)} ${f1(p[0])} ${f1(p[1] + 9 * o.s)} C ${f1(p[0] + 7 * o.s)} ${f1(p[1] + 8 * o.s)} ${f1(p[0] + 7 * o.s)} ${f1(p[1])} ${f1(p[0])} ${f1(p[1] - 14 * o.s)} Z" fill="#F2C84E" ${stk(3 * o.s)} opacity="${r3(0.95 * (1 - ph * 0.4))}"/>`;
      }
    }
    return { s, top };
  }
  const JV = { x: 820, y: 880, s: 1.0 }, JE = { x: 1100, y: 880, s: 1.0 };
  function scChamou(t) {
    const T0 = at(66), T1 = w(66, 6) - 0.3, tF = T1 - 0.5;
    const fecha = E.in(prog(t, tF, tF + 0.22)), porta = 1 - fecha, [sx, sy] = tremor(t, tF + 0.22, 10, 0.3);
    let s = casa(t, { porta });
    // o rapaz segura a porta, olha para fora e fecha; Jeú entra, desconfiado, com o elmo na mão
    const vx = 640, aceno = Math.sin(t * 12) * (t < T0 + 0.7 ? 1 : 0), espia = kf(t, [[tF - 0.4, 0], [tF - 0.25, 1, EZ.snap], [tF + 0.3, 1], [tF + 0.45, 0.2, EZ.snap]]);
    const jvo = { x: vx, y: 860, s: 0.95, bob: Math.sin(t * 2.6) * 2 };
    const borda = [PORTA.x0 + (PORTA.x1 - PORTA.x0) * Math.cos(porta * PI / 2 * 0.95), 610];
    const empurra = prog(t, tF - 0.3, tF);
    s += fig({ ...jvo, c: JOVEM, t, lean: -4 * espia, face: { look: [lerp(-0.2, -1, espia) + (t < T0 + 0.7 ? 0.8 : 0) * (1 - espia), 0.1], blink: piscar(t, 2.2), curve: -0.1, brow: [[0.2, 0.5 * espia], [0.2, 0.5 * espia]] },
      armL: empurra > 0 ? { to: L2([-110, -150], local(jvo, borda[0] + 20, borda[1]), E.out(empurra)), hand: 'open', l1: 110, l2: 104 } : { to: [-110, -150] },
      armR: t < T0 + 0.8 ? { to: [160 + aceno * 14, -300 + aceno * 18], hand: 'open' } : { to: [100, -150], prop: (x, y) => frasco(x, y - 30, 1.1) } }).tudo;
    const ent = E.inOut(prog(t, T0 + 0.05, T1 - 0.25)), anda = ent > 0.01 && ent < 0.99;
    s += fig({ x: lerp(340, 1120, ent), y: 900, s: 1.0, c: JEU_SEM, t, walk: anda ? t * 9 : null, lean: anda ? 3 : 0,
      face: { look: [kf(t, [[T0, -0.5], [T0 + 0.5, -0.9], [T0 + 1.0, 0.6, EZ.snap], [T1, -0.8, EZ.snap]]), -0.1], blink: piscar(t, 1.2), brow: [[0.5, 0], [0.2, 0.4]], curve: -0.2 },
      armR: { to: [116, -150] }, armL: { to: [-112, -140] } }).tudo;
    return out(ctr(s, lerp(700, 800, prog(t, T0, T1)), 570, 1.12 + 0.04 * prog(t, T0, T1), sx, sy), { vig: 1.05 });
  }
  // a pose dos dois na unção (vale para os três planos de dentro da casa)
  const poseJeu = (t, curva) => ({ x: JE.x, y: JE.y, s: JE.s, hx: -26 * curva, hy: 58 * curva, tilt: -13 * curva, bob: Math.sin(t * 2.4) * 2 * (1 - curva) });
  function scUncao(t) {
    const T0 = w(66, 6) - 0.3, tD = w(66, 6), tO = w(66, 7), tDele = w(66, 10);
    let s = casa(t, { porta: 0 });
    const ergue = EZ.over(prog(t, T0 + 0.05, tD + 0.02)), inclina = E.inOut(prog(t, tD - 0.04, tD + 0.3)), volta = E.inOut(prog(t, tDele + 0.25, tDele + 0.6));
    const curva = E.inOut(prog(t, T0, tD - 0.05)) * (1 - 0.25 * volta);
    const jeo = poseJeu(t, curva), pour = inclina * (1 - volta), dO = Math.max(0, t - (tD + 0.12));
    const ol = oleo(jeo, dO, t);
    s += fig({ ...jeo, c: JEU_SEM, t, face: { blink: pour > 0.3 || volta > 0 ? 1 : piscar(t, 1.6), brow: [[-0.2, 0.3], [-0.2, 0.3]], curve: 0, look: [-0.4, 0.6] },
      armL: { to: [-104, -150] }, armR: { to: [110, -150] } }).tudo;
    s += ol.s;
    // o rapaz, na ponta dos pés, ergue o frasco sobre a cabeça de Jeú e inclina
    const ang = lerp(0, 125, inclina) * (1 - volta), spout = [ol.top[0] + 6, ol.top[1] - 46];
    const mao = [spout[0] - Math.sin(ang * PI / 180) * 62 * 1.15, spout[1] + Math.cos(ang * PI / 180) * 62 * 1.15];
    const jvo = { x: JV.x, y: JV.y, s: JV.s, bob: -26 * ergue };
    const alvo = L2([104, -150], local(jvo, mao[0], mao[1]), ergue);
    s += fig({ ...jvo, c: JOVEM, t, face: { look: [0.8, -0.6 * ergue], blink: piscar(t, 0.6), brow: [[0.4, 0.4], [0.4, 0.4]], curve: 0.1 }, armL: { to: [-104, -150] }, armR: { to: alvo, hand: 'fist', l1: 116, l2: 112 } }).tudo;
    const mw = [jvo.x + alvo[0] * jvo.s, jvo.y + (alvo[1] + jvo.bob) * jvo.s];
    s += frasco(mw[0], mw[1], 1.15, ang);
    if (pour > 0.55) {
      const sp = [mw[0] + Math.sin(ang * PI / 180) * 62 * 1.15, mw[1] - Math.cos(ang * PI / 180) * 62 * 1.15], wob = Math.sin(t * 30) * 3;
      s += `<path d="M ${f1(sp[0])} ${f1(sp[1])} Q ${f1(sp[0] + 4 + wob)} ${f1((sp[1] + ol.top[1]) / 2)} ${f1(ol.top[0] + wob)} ${f1(ol.top[1] + 4)}" fill="none" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M ${f1(sp[0])} ${f1(sp[1])} Q ${f1(sp[0] + 4 + wob)} ${f1((sp[1] + ol.top[1]) / 2)} ${f1(ol.top[0] + wob)} ${f1(ol.top[1] + 4)}" fill="none" stroke="#F2C84E" stroke-width="8" stroke-linecap="round"/>`;
    }
    return out(ctr(s, 990, 560, 1.28 + 0.06 * prog(t, T0, wt(66, 'and') + 0.6)), { vig: 1.05 });
  }
  function scRei(t) {
    const T0 = w(66, 12) - 0.12, tDeus = w(66, 13), tRei = w(66, 17);
    let s = casa(t, { porta: 0 });
    const jeo = poseJeu(t, 0.75 * (1 - E.inOut(prog(t, tDeus, tDeus + 0.6)))), luz = E.out(prog(t, tDeus - 0.1, tDeus + 0.5));
    const abre = E.inOut(prog(t, tDeus + 0.25, tDeus + 0.7)), arregala = EZ.over(prog(t, tRei - 0.1, tRei + 0.25));
    const ol = oleo(jeo, Math.max(0, t - (w(66, 6) + 0.12)), t);
    s += fig({ x: JV.x, y: JV.y, s: JV.s, c: JOVEM, t, bob: Math.sin(t * 2.6) * 2, face: { look: [0.9, -0.3], blink: piscar(t, 0.6), brow: [[0.5, 0.3], [0.5, 0.3]], curve: 0.05 }, armL: { to: [-104, -150] }, armR: { to: [112, -146], prop: (x, y) => frasco(x, y - 30, 1.15, 10) } }).tudo;
    s += fig({ ...jeo, c: JEU_SEM, t, face: { blink: 1 - abre, wide: 0.15 + 0.75 * arregala, brow: [[-0.3, 0.3 + 0.6 * arregala], [-0.3, 0.3 + 0.6 * arregala]], curve: -0.1, mouth: arregala > 0.4 ? 'o' : null, look: [lerp(-0.4, 0.5, abre), lerp(0.6, -0.8, abre)] },
      armL: { to: [-104, -150] }, armR: { to: [110, -150] } }).tudo;
    s += ol.s + raio(t, 0.75 * luz, 1110, 1100);
    const hd = pontoCab(jeo, [0, 0]), p = E.inOut(prog(t, T0, at(67)));
    return out(ctr(s, lerp(hd[0] - 60, hd[0] - 20, p), hd[1] + 30, zl(p, 1.75, 2.1)), { vig: 1.15 });
  }
  function scNinguem(t) {
    const T0 = at(67), tDet = w(67, 5), tNin = w(67, 9), tFim = fim(67), tSai = tFim - 0.28, tSlam = at(68) - 0.16;
    const abre = EZ.snap(prog(t, tSai + 0.08, tSai + 0.2)), bate = E.in(prog(t, tSlam - 0.1, tSlam)), porta = abre * (1 - bate);
    const [sx, sy] = tremor(t, tSlam, 14, 0.3);
    let s = casa(t, { porta });
    const jeo = poseJeu(t, 0.15);
    const ol = oleo(jeo, Math.max(0, t - (w(66, 6) + 0.12)), t);
    // Jeú parado, o óleo escorrendo
    const pisca = t > tSlam ? kf(t, [[tSlam + 0.02, 0], [tSlam + 0.06, 1], [tSlam + 0.12, 0]]) : piscar(t, 1.4);
    s += fig({ ...jeo, c: JEU_SEM, t, face: { wide: 0.75, brow: [[-0.4, 0.8], [-0.4, 0.8]], curve: -0.2, blink: pisca, look: [t < tSai ? -0.6 : kf(t, [[tSai, -0.6], [tSai + 0.15, -1, EZ.snap]]), 0], sweat: t > tNin },
      armL: { to: [-104, -150] }, armR: { to: [110, -150] } }).tudo;
    s += ol.s;
    // o rapaz repete a sentença: aponta a janela (Jezreel), ergue um dedo no "detalhe", fala a última parte e foge
    const sai = prog(t, tSai, tSai + 0.38), corre = sai > 0 && sai < 1, xv = lerp(JV.x, 300, E.in(sai));
    const inclina = E.inOut(prog(t, tNin - 0.3, tNin)), dedo = EZ.over(prog(t, tDet - 0.05, tDet + 0.22)), janela = EZ.over(prog(t, T0 + 0.25, T0 + 0.5)) * (1 - dedo);
    const boca = falaEntre(t, tNin, tFim), wag = Math.sin(t * 14) * 10 * prog(t, tNin, tNin + 0.2) * (1 - prog(t, tSai - 0.1, tSai));
    const jvo = { x: xv, y: JV.y, s: JV.s, bob: Math.sin(t * 2.6) * 2 };
    // a mão direita segura o ombro de Jeú; a esquerda ergue o dedo no "detalhe" e balança na fala
    const ombro = [JE.x - 84 * JE.s + 10, JE.y - 292 * JE.s + 30], segura = janela > 0 || dedo > 0 ? Math.max(janela, 1) : 0;
    const armR = corre ? null : { to: L2([104, -150], local(jvo, ombro[0], ombro[1]), E.out(prog(t, T0 + 0.25, T0 + 0.5))), hand: 'open', front: true, l1: 108, l2: 104 };
    const armL = corre ? null : dedo > 0 ? { to: [lerp(-104, -150, dedo) + wag, lerp(-150, -450, dedo)], hand: 'point', front: true, l1: 106, l2: 102 } : { to: [-104, -150], prop: (x, y) => frasco(x, y - 30, 1.15) };
    const op = 1 - prog(t, tSai + 0.26, tSai + 0.38);
    if (op > 0.01) s += OP(op, fig({ ...jvo, c: JOVEM, t, walk: corre ? t * 22 : null, lean: corre ? -10 : 3 * inclina, hx: 6 * inclina, hy: 6 * inclina + boca * 5, tilt: 4 * inclina,
      face: { look: corre ? [-1, 0] : [0.9, -0.3], blink: piscar(t, 0.6), brow: [[0.9, 0.2], [0.9, 0.2]], curve: -0.3, open: boca, mw: 26, wide: 0.3 * inclina },
      armL, armR }).tudo);
    if (corre) s += frasco(xv - 40, JV.y - 150, 1.0, -30);
    if (corre) s += riscos(t, { seed: 4, n: 6, y0: 420, y1: 820, sp: 2600, op: 0.35, c: '#FFF6DC' });
    const p = E.inOut(prog(t, T0, tSai)), q = E.inOut(prog(t, tSai, tSai + 0.3));
    return out(ctr(s, lerp(lerp(940, 960, p), 820, q), 560, lerp(1.2, 1.3, p) - 0.08 * q, sx, sy), { vig: 1.05 });
  }

  // ================================================================ 68. "Jeú foi pra Jezreel."
  function scCorrida(t) {
    const T0 = at(68), T1 = wt(68, 'And') - 0.2, u = prog(t, T0, T1), ph = t * 15;
    let s = `<rect x="-700" y="-600" width="3320" height="2300" fill="url(#jzSkyGold)"/><circle cx="1460" cy="300" r="330" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="1460" cy="300" r="74" fill="#FFF6D6"/>`;
    s += cloud(((300 - t * 40) % 2400 + 2400) % 2400 - 300, 200, 1.0, '#FFF4E4', '#EBCFB0') + cloud(((1500 - t * 28) % 2400 + 2400) % 2400 - 300, 120, 0.7, '#FFF4E4', '#EBCFB0');
    s += hills(600, 80, 0.0028, 41, '#DDB58C', t * 70, -700, 2620) + jezreel(lerp(1700, 1520, u), 640, lerp(0.42, 0.55, u), t) + hills(660, 50, 0.0042, 43, '#CFA273', t * 170, -700, 2620);
    s += passaros(t, 4, 160, 7);
    for (let i = 0; i < 4; i++) { const x = (((i * 700 + 300 - t * 760) % 2800) + 2800) % 2800 - 500; s += palmeira(x, 730, 0.62 + (i % 2) * 0.1, t + i); }
    s += rect(-700, 700, 3320, 1000, 'url(#jzAreia)') + rect(-700, 740, 3320, 110, '#F0E0C2') + `<line x1="-700" y1="700" x2="2620" y2="700" stroke="#B89870" stroke-width="5"/>`;
    s += riscos(t, { seed: 5, n: 14, y0: 750, y1: 840, sp: 2600, c: '#CDB088', op: 0.9 }) + riscos(t, { seed: 9, n: 10, y0: 880, y1: 1080, sp: 3300, c: '#C2A27A', op: 0.7 });
    const chic = Math.sin(t * 9), bx = 520 + Math.sin(t * 2.2) * 16, by = 880;
    s += rastro(bx - 70, by - 24, t, { n: 10, len: 640, s: 1.0, rate: 2.2 });
    s += bigaW({ x: bx, y: by, s: 0.95, gallop: ph, spin: t * 26, t,
      rider: { c: JEU, lean: 7, cloakWind: 0.9, face: { brow: [[1, 0], [1, 0]], open: 0, curve: -0.3, look: [0.8, 0], plume: -14 + Math.sin(t * 20) * 4 }, armR: { to: [150, -240] },
        armL: { to: [-150 + chic * 30, -470 + Math.abs(chic) * 30], hand: 'fist', back: true, l1: 104, l2: 100, prop: (x, y) => `<path d="M ${f1(x)} ${f1(y)} q ${f1(-40 + chic * 70)} -170 ${f1(-250 + chic * 80)} ${f1(-120 + chic * 110)}" fill="none" ${stk(6)}/>` } } });
    s += riscos(t, { seed: 13, n: 9, y0: 260, y1: 700, sp: 2100, op: 0.4 });
    let mato = '';
    for (let i = 0; i < 6; i++) { const x = (((i * 520 - t * 3600) % 3100) + 3100) % 3100 - 600; mato += `<path d="M ${f1(x)} 1130 q 30 -200 -30 -330 q 90 110 110 330 q 30 -180 100 -260 q -30 140 -10 260 Z" fill="#7E8A4A"/>`; }
    s += `<g filter="url(#jzBlurH)" opacity="0.9">${mato}</g>`;
    return out(ctr(s, 960, 560, 1.0 + 0.05 * u, 0, Math.sin(ph * 2) * 5), { vig: 0.9 });
  }
  // "E o rei, filho de Jezabel, saiu ao encontro dele." Jorão sai de Jezreel no carro dele; ao longe, a poeira de Jeú
  function scJoraoSai(t) {
    const T0 = wt(68, 'And') - 0.2, tRei = w(68, 6), tSaiu = w(68, 9), u = prog(t, T0, at(69));
    let s = ceu('tarde', t, { solX: 380, solY: 300 }) + hills(640, 50, 0.003, 51, '#D2B48C', 0, -700, 2620);
    s += jezreel(1460, 690, 1.65, t, { janela: 0.6 });
    s += rect(-700, 700, 3320, 1000, '#D9BE90') + `<line x1="-700" y1="700" x2="2620" y2="700" ${stk(6)}/>` + `<path d="M -700 760 Q 960 740 2620 780 L 2620 900 Q 960 860 -700 880 Z" fill="#E6CFA4"/>`;
    // a poeira de Jeú lá no horizonte, à esquerda
    const pv = prog(t, tSaiu - 0.6, at(69));
    if (pv > 0) s += rastro(lerp(-120, 60, pv), 690, t, { n: 7, len: 160, s: 0.32, rate: 1.4, dir: -1, c: '#E8D2AE' }) + `<g filter="url(#jzSil)">${bigaW({ x: lerp(-120, 60, pv), y: 694, s: 0.12, gallop: t * 15, spin: t * 26, t, rider: { c: JEU } })}</g>`;
    const ch = E.out(prog(t, tRei - 0.35, tSaiu + 0.4)), x = lerp(2360, 1180, ch), roda = ch < 0.995;
    s += rastro(x + 60, 860, t, { n: 7, len: 380, s: 0.8, rate: 1.8, dir: 1 });
    const ve = E.inOut(prog(t, tSaiu + 0.1, tSaiu + 0.5));
    s += bigaW({ x, y: 880, s: 0.85, flip: true, gallop: roda ? t * 12 : t * 5, spin: (2360 - x) / (72 * 0.85), t, col: '#8A6A52',
      rider: { c: JORAO_V, lean: 4, cloakWind: 0.5, face: { look: [0.9, lerp(0, -0.2, ve)], lid: 0.35 * ve, brow: [[0.2 + 0.4 * ve, 0.3], [0.2 + 0.4 * ve, 0.3]], curve: -0.25, blink: piscar(t, 0.8) } } });
    return out(ctr(s, lerp(1240, 900, E.inOut(u)), 580, 1.02 + 0.06 * u), { vig: 0.95 });
  }

  // ================================================================ 69 a 75. na vinha que foi de Nabote
  const XJ = 420, XR = 1500, YJ = 892, YR = 884, SC = 0.62;                // onde os carros param
  const riderJeu = (t, o = {}) => ({ c: JEU, cloakWind: 0.2, ...o, face: { brow: [[0.9, 0], [0.9, 0]], curve: -0.3, look: [1, 0], blink: piscar(t, 1.3), ...(o.face || {}) } });
  const riderJorao = (t, o = {}) => ({ c: JORAO_V, ...o, face: { look: [1, 0], brow: [[0.3, 0.3], [0.3, 0.3]], curve: -0.2, blink: piscar(t, 0.8), ...(o.face || {}) } });
  function scEncontro(t) {
    const T0 = at(69), pj = E.out(prog(t, T0, T0 + 1.2)), pr = E.out(prog(t, T0 + 0.15, T0 + 1.35));
    const xj = lerp(-560, XJ, pj), xr = lerp(2500, XR, pr), rj = pj < 0.995, rr = pr < 0.995;
    const rearJ = kf(t, [[T0 + 1.0, 0], [T0 + 1.25, 13, E.out], [T0 + 1.75, 0]]), rearR = kf(t, [[T0 + 1.15, 0], [T0 + 1.4, 11, E.out], [T0 + 1.9, 0]]);
    let s = vinhaF(t, { hora: 'tarde', seca: 0.8 });
    if (rj) s += rastro(xj - 60, YJ - 20, t, { n: 7, len: 420, s: 0.75, rate: 2 });
    if (rr) s += rastro(xr + 60, YR - 20, t, { n: 7, len: 420, s: 0.75, rate: 2, dir: 1 });
    [[XJ + 260, T0 + 1.15], [XR - 260, T0 + 1.3]].forEach(([px, t0]) => { if (t > t0 && t < t0 + 1.2) for (let i = 0; i < 5; i++) s += puff(px + (i - 2) * 70, YJ - 14 - (t - t0) * 40, 26 + (t - t0) * 50 + i * 4, 0.6 * (1 - prog(t, t0, t0 + 1.2)), t, i); });
    s += bigaW({ x: xj, y: YJ, s: SC, gallop: rj ? t * 14 : null, spin: (xj + 560) / (72 * SC), rear: rearJ, t, fast: pj < 0.7, rider: riderJeu(t, { cloakWind: rj ? 0.8 : 0.2, lean: rj ? 5 : kf(t, [[T0 + 1.2, -8], [T0 + 1.6, 0]]) }) });
    s += bigaW({ x: xr, y: YR, s: SC * 0.97, flip: true, gallop: rr ? t * 13 : null, spin: (2500 - xr) / (72 * SC), rear: rearR, t, fast: pr < 0.7, col: '#8A6A52', rider: riderJorao(t, { lean: rr ? 4 : 0, face: { look: [1, 0], lid: 0.2 } }) });
    return out(ctr(s, lerp(900, 960, pj), 700, lerp(1.14, 1.24, E.inOut(prog(t, T0, at(70))))), { vig: 1 });
  }
  // de perto: Jorão pergunta; Jeú responde; Jorão entende
  function scPaz(t) {
    const a = seg(70), b = fim(70), boca = bocaDe(t, 70), u = prog(t, at(70), at(71));
    const s = noCarro(t, { c: JORAO_V, x: 1150, fundo: fundoVinha(t, 820, 640, 1.7), fig: { hy: boca * 5, tilt: lerp(3, -2, u), face: { look: [-0.85, 0.05], lid: 0.3, brow: [[0.5, 0.1], [-0.2, 0.6]], curve: -0.15, open: boca, mw: 25, blink: piscar(t, 0.3) }, armR: { to: [76, -168] } } });
    return out(ctr(s, lerp(1110, 1140, u), 520, lerp(1.02, 1.08, u)), { vig: 1.1 });
  }
  function scResposta(t) {
    const T0 = at(71), boca = bocaDe(t, 71), tId = w(71, 8), u = prog(t, T0, wt(71, 'your') - 0.18);
    const punho = EZ.over(prog(t, T0 + 0.25, T0 + 0.5)), aponta = EZ.over(prog(t, tId - 0.15, tId + 0.12)), sac = Math.sin(t * 16) * 8 * punho * (1 - aponta);
    const [sx, sy] = tremor(t, tId - 0.02, 8, 0.3);
    const armR = aponta > 0 ? { to: L2([150 + sac, -430], [250, -470], aponta), hand: 'point', l1: 112, l2: 106 } : punho > 0 ? { to: [150 + sac, lerp(-168, -430, punho)], hand: 'fist', l1: 112, l2: 106, solta: true } : { to: [76, -168] };
    const s = noCarro(t, { c: JEU, x: 760, fundo: fundoVinha(t, 1380, 620, 1.55), atras: aponta > 0 ? raios(t, 760, 440, { op: 0.18, n: 14, r0: 520 }) : '',
      fig: { hy: boca * 6, hx: 6 * punho, tilt: -3 + 4 * aponta, cloakWind: 0.2 + 0.2 * punho, face: { look: [0.85 - 0.3 * aponta, -0.1 - 0.3 * aponta], brow: [[1.15, 0], [1.15, 0]], curve: -0.4, mw: 32, open: Math.max(boca, t > seg(71) && t < fim(71) ? 0.12 : 0), blink: piscar(t, 1.9) }, armR } });
    return out(ctr(s, lerp(800, 840, u), 520, lerp(1.04, 1.14, E.inOut(u)), sx, sy), { vig: 1.1 });
  }
  function scEntende(t) {
    const T0 = wt(71, 'your') - 0.18, tM = w(71, 14), u = prog(t, T0, at(72));
    const medo = E.out(prog(t, tM - 0.05, tM + 0.3)), olhaTras = kf(t, [[tM + 0.35, 0], [tM + 0.5, 1, EZ.snap], [tM + 0.85, 1], [tM + 1.0, 0, EZ.snap]]), puxa = E.inOut(prog(t, at(72) - 0.35, at(72)));
    const treme = Math.sin(t * 40) * 3 * medo;
    const s = noCarro(t, { c: JORAO_V, x: 1150, fundo: fundoVinha(t, 820, 640, 1.7), fig: { hx: treme, hy: 10 * medo, tilt: lerp(0, 6, medo) - 10 * olhaTras, face: { look: [lerp(-0.85, -0.6, medo) + 1.6 * olhaTras, lerp(0.05, -0.1, medo)], wide: 0.75 * medo, brow: [[-0.7 * medo, 0.6 * medo], [-0.7 * medo, 0.6 * medo]], curve: -0.5 * medo, mouth: medo > 0.5 ? 'o' : null, sweat: medo > 0.3, blink: medo > 0.2 ? 0 : piscar(t, 0.3) },
      armL: { to: [-76 + 30 * puxa, -168 - 40 * puxa] }, armR: { to: [76 + 30 * puxa, -168 - 40 * puxa] } } });
    return out(ctr(s, 1150, 500, lerp(1.1, 1.2, E.out(prog(t, tM - 0.05, tM + 0.4)))), { vig: 1.2 });
  }
  // 72. "O rei deu meia-volta e fugiu." A poeira esconde a volta; ele sai a galope para a cidade (à direita)
  function scMeiaVolta(t) {
    const T0 = at(72), tV = T0 + 0.55, foge = E.in(prog(t, tV + 0.1, w(72, 5) + 0.5));
    const rearR = kf(t, [[T0 + 0.1, 0], [T0 + 0.35, 16, E.out], [tV, 8], [tV + 0.25, 0]]);
    let s = vinhaF(t, { hora: 'tarde', seca: 0.8 });
    const virou = t >= tV, x = virou ? XR - 640 * SC + 1100 * foge : XR;
    if (virou) s += rastro(x - 60, YR - 20, t, { n: 8, len: 500, s: 0.9, rate: 2.2 });
    s += bigaW({ x: XJ, y: YJ, s: SC, gallop: null, rear: kf(t, [[T0 + 0.2, 0], [T0 + 0.45, 6, E.out], [T0 + 0.8, 0]]), t, rider: riderJeu(t, { face: { look: [1, kf(t, [[tV, 0], [tV + 0.3, -0.1]])], brow: [[1.1, 0], [1.1, 0]] } }) });
    s += bigaW({ x, y: YR, s: SC * 0.97, flip: !virou, gallop: virou ? t * 15 : null, spin: virou ? t * 22 : 0, rear: virou ? 0 : rearR, t, fast: virou, col: '#8A6A52',
      rider: riderJorao(t, { lean: virou ? 9 : -6, cloakWind: virou ? 0.8 : 0.2, face: { look: virou ? [-1, -0.1] : [1, 0], wide: 0.8, mouth: 'o', brow: [[-0.7, 0.7], [-0.7, 0.7]], sweat: true, blink: 0 } }) });
    // a poeira da volta
    const d = t - (T0 + 0.3);
    if (d > 0 && d < 1.4) for (let i = 0; i < 9; i++) { const k = i / 8; s += puff(XR - 520 * SC + (k - 0.5) * 420 * (1 + d), YR - 60 - (i % 3) * 60 - d * 50, 70 + d * 90 + (i % 2) * 20, 0.92 * Math.min(1, d * 5) * (1 - prog(t, tV + 0.4, T0 + 1.7)), t, i); }
    return out(ctr(s, lerp(960, 1100, E.inOut(prog(t, tV, at(72) + 2.4))), 640, 1.04), { vig: 1 });
  }
  // "Jeú atirou." Puxa o arco com toda a força e solta (2 Kings 9:24)
  function scAtira(t) {
    const T0 = w(72, 6) - 0.25, tA = w(72, 7), sobe = EZ.over(prog(t, T0 + 0.02, T0 + 0.26)), puxa = E.inOut(prog(t, T0 + 0.28, tA - 0.08)), solta = t >= tA;
    const [sx, sy] = tremor(t, tA, 12, 0.3), vib = solta ? Math.sin((t - tA) * 70) * 26 * Math.exp(-(t - tA) * 7) : 0;
    const S = 1.65, X = 700, cab = 430;
    const bowHand = L2([150, -120], [262, -312], sobe), corda = solta ? L2([22, -332], [-150, -244], EZ.snap(prog(t, tA, tA + 0.14))) : L2([200, -312], [22, -332], puxa);
    const bowTop = [bowHand[0] + 34, bowHand[1] - 205], bowBot = [bowHand[0] + 34, bowHand[1] + 205];
    const puxo = solta ? [bowHand[0] - 6 + vib * 0.3, bowHand[1]] : [lerp(bowHand[0] - 6, corda[0], puxa), corda[1]], maoL = solta ? corda : puxo;
    const arco = (x, y) => {
      let g = `<path d="M ${f1(bowTop[0])} ${f1(bowTop[1])} Q ${f1(bowHand[0] + 150 + 40 * puxa * (solta ? 0 : 1))} ${f1(bowHand[1])} ${f1(bowBot[0])} ${f1(bowBot[1])}" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M ${f1(bowTop[0])} ${f1(bowTop[1])} Q ${f1(bowHand[0] + 150 + 40 * puxa * (solta ? 0 : 1))} ${f1(bowHand[1])} ${f1(bowBot[0])} ${f1(bowBot[1])}" fill="none" stroke="#8A5A33" stroke-width="12" stroke-linecap="round"/>`;
      g += `<path d="M ${f1(bowTop[0])} ${f1(bowTop[1])} L ${f1(puxo[0])} ${f1(puxo[1])} L ${f1(bowBot[0])} ${f1(bowBot[1])}" fill="none" stroke="${OL}" stroke-width="4"/>`;
      if (!solta) g += `<line x1="${f1(puxo[0] - 10)}" y1="${f1(puxo[1])}" x2="${f1(bowHand[0] + 200)}" y2="${f1(bowHand[1] - 2)}" ${stk(10)}/><line x1="${f1(puxo[0] - 10)}" y1="${f1(puxo[1])}" x2="${f1(bowHand[0] + 200)}" y2="${f1(bowHand[1] - 2)}" stroke="#8A5A33" stroke-width="4" stroke-linecap="round"/><path d="M ${f1(bowHand[0] + 222)} ${f1(bowHand[1] - 2)} L ${f1(bowHand[0] + 196)} ${f1(bowHand[1] - 14)} L ${f1(bowHand[0] + 196)} ${f1(bowHand[1] + 10)} Z" fill="#B9BCC4" ${stk(3.5)}/><path d="M ${f1(puxo[0] - 10)} ${f1(puxo[1])} l -26 -14 l 12 14 l -12 14 Z" fill="#BB515E" ${stk(3)}/>`;
      return g;
    };
    let frente = '';
    if (solta) { const d = t - tA, fx = X + (bowHand[0] + 200) * S + d * 5200; if (d < 0.25) frente += `<line x1="${f1(Math.max(fx - 900, X + (bowHand[0] + 60) * S))}" y1="${f1(cab + 398 * S - 314 * S)}" x2="${f1(fx)}" y2="${f1(cab + 398 * S - 314 * S)}" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="${r3(0.7 * (1 - d / 0.25))}"/>`; }
    const s = noCarro(t, { c: JEU_ARCO, x: X, cab, s: S, redeas: false, fundo: fundoVinha(t, 1450, 620, 1.5),
      fig: { hy: -6 * puxa, tilt: -4 * puxa, hx: 8 * puxa, cloakWind: 0.25, face: { look: [1, -0.05], blink: [0.85 * puxa * (solta ? 0 : 1), 0], brow: [[1.2, 0], [1.2, 0]], curve: -0.35, lid: 0.25 * puxa, mw: 24 },
        armR: { to: bowHand, hand: 'fist', l1: 112, l2: 108, prop: arco, propBack: false }, armL: { to: maoL.map((v, i) => v + (i ? 0 : -14)), hand: 'fist', front: !solta, l1: 112, l2: 108, solta: true } }, frente });
    return out(ctr(s, lerp(860, 900, prog(t, T0, w(72, 10))), 500, lerp(1.04, 1.12, puxa) - 0.03 * (solta ? E.out(prog(t, tA, tA + 0.3)) : 0), sx, sy), { vig: 1.15 });
  }
  // "A flecha atravessou...": a flecha em câmera lenta; corta antes de acertar
  function scFlecha(t) {
    const T0 = w(72, 10) - 0.13, T1 = w(72, 13) - 0.05, u = prog(t, T0, T1);
    const bg = `<g filter="url(#jzBlurH)">${cam(vinhaF(t, { hora: 'tarde', seca: 0.8 }), 960, 560, 1.6, -u * 260, 40)}</g>`;
    const ax = lerp(560, 1240, u), ay = 470 + Math.sin(u * PI) * -10, rotA = -1.2 + Math.sin(t * 3) * 0.6;
    let s = bg + escurece(0.38, '#2A140E');
    for (let i = 0; i < 9; i++) { const r = rng(i * 13 + 2), y = ay + (r() - 0.5) * 260, len = 300 + r() * 400, x0 = ax - 520 - r() * 300 - (((t * 90 + i * 40) % 120)); s += `<line x1="${f1(x0 - len)}" y1="${f1(y)}" x2="${f1(x0)}" y2="${f1(y)}" stroke="#FFFFFF" stroke-width="${f1(3 + r() * 4)}" stroke-linecap="round" opacity="${r3(0.18 + 0.2 * r())}"/>`; }
    for (let i = 0; i < 3; i++) { const k = ((t * 1.2 + i / 3) % 1); s += `<path d="M ${f1(ax + 40 + k * 60)} ${f1(ay - 50 - k * 40)} Q ${f1(ax + 70 + k * 80)} ${f1(ay)} ${f1(ax + 40 + k * 60)} ${f1(ay + 50 + k * 40)}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.35 * (1 - k))}"/>`; }
    const pena = Math.sin(t * 9) * 6;
    const fl = `<line x1="-640" y1="0" x2="-20" y2="0" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><line x1="-640" y1="0" x2="-20" y2="0" stroke="#8A5A33" stroke-width="14" stroke-linecap="round"/><path d="M -660 -6 L -560 -6" stroke="#5A3A22" stroke-width="6"/>` +
      `<path d="M 40 0 L -40 -34 L -26 0 L -40 34 Z" fill="#B9BCC4" ${stk(6)}/><path d="M 40 0 L -30 -30 L -22 0 Z" fill="#E6E8EC"/>` +
      `<path d="M -560 -4 L -660 ${f1(-58 + pena)} L -700 ${f1(-58 + pena)} L -630 -4 Z" fill="#BB515E" ${stk(5)}/><path d="M -560 4 L -660 ${f1(58 - pena)} L -700 ${f1(58 - pena)} L -630 4 Z" fill="#E8DFD3" ${stk(5)}/>`;
    s += `<ellipse cx="${f1(ax - 300)}" cy="${f1(ay + 160)}" rx="300" ry="14" fill="#000" opacity="0.08"/>` + G(ax, ay, 1, fl, rotA);
    return out(ctr(s, 960, 540, lerp(1.0, 1.06, u)), { vig: 1.2 });
  }
  // "...o coração." Corte: o carro de Jorão segue sem condutor; a coroa cai na terra e para
  function scSemCondutor(t) {
    const T0 = w(72, 13) - 0.05, d = t - T0, [sx, sy] = tremor(t, T0, 14, 0.4);
    let s = vinhaF(t, { hora: 'tarde', seca: 0.8 });
    const solt = E.out(prog(t, T0, T0 + 1.4)), x = lerp(1240, 2050, E.out(prog(t, T0, T0 + 1.6)));
    s += bigaW({ x: XJ - 60, y: YJ, s: SC, gallop: null, t, rider: { c: JEU_ARCO, cloakWind: 0.2, face: { look: [1, 0], brow: [[0.9, 0], [0.9, 0]], curve: -0.4, blink: piscar(t, 1.3) }, armR: { to: [150, -236] }, armL: { to: [-60, -150], prop: (px, py) => `<path d="M ${f1(px + 10)} ${f1(py - 190)} Q ${f1(px + 120)} ${f1(py)} ${f1(px + 10)} ${f1(py + 190)}" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M ${f1(px + 10)} ${f1(py - 190)} Q ${f1(px + 120)} ${f1(py)} ${f1(px + 10)} ${f1(py + 190)}" fill="none" stroke="#8A5A33" stroke-width="10" stroke-linecap="round"/><line x1="${f1(px + 10)}" y1="${f1(py - 190)}" x2="${f1(px + 10)}" y2="${f1(py + 190)}" stroke="${OL}" stroke-width="4"/>` } } });
    s += rastro(x - 60, YR - 20, t, { n: 7, len: 460, s: 0.85, rate: 1.8 });
    s += bigaW({ x, y: YR, s: SC * 0.97, gallop: t * 14, spin: t * 20, t, col: '#8A6A52' });
    // a coroa: sai voando do carro, bate na terra, quica, rola e para
    const tb = T0 + 0.42, tb2 = T0 + 0.72;
    let cx, cy, rc;
    if (d < 0.42) { const k = d / 0.42; cx = lerp(1210, 1000, k); cy = 560 + (880 - 560) * k * k - 120 * Math.sin(k * PI) * 0.6; rc = -40 + d * 900; }
    else if (d < 0.72) { const k = (d - 0.42) / 0.3; cx = lerp(1000, 930, k); cy = 880 - 70 * Math.sin(k * PI); rc = -40 + 0.42 * 900 + (d - 0.42) * 600; }
    else { const k = E.out(prog(d, 0.72, 1.3)); cx = lerp(930, 880, k); cy = 880; rc = lerp(518, 702, k) + Math.sin(k * PI * 3) * 10 * (1 - k); }
    if (d > 0.04) s += coroaChao(cx, cy, 1.15, rc, d > 0.72 ? 0.3 + 0.6 * Math.sin(prog(d, 0.9, 1.4) * PI) : 0.5);
    [tb, tb2].forEach((tt, i) => { if (t > tt && t < tt + 0.8) for (let j = 0; j < 4; j++) s += puff((i ? 930 : 1000) + (j - 1.5) * 40, 870 - (t - tt) * 30, 16 + (t - tt) * 40, 0.55 * (1 - prog(t, tt, tt + 0.8)), t, j); });
    return out(ctr(s, lerp(1000, 920, solt), lerp(640, 700, solt), lerp(1.0, 1.12, solt), sx, sy), { vig: 1 });
  }
  // 73. "Jeú mandou jogar o corpo ali mesmo. E disse por quê." Jeú aponta o chão para o oficial, que sai de quadro
  function scOrdem(t) {
    const T0 = at(73), tJo = w(73, 4), tAli = w(73, 5), tDis = w(73, 7), u = prog(t, T0, at(74));
    const aponta = EZ.over(prog(t, tJo - 0.1, tJo + 0.18)) * (1 - E.inOut(prog(t, tDis - 0.2, tDis + 0.1))), dedo = EZ.over(prog(t, tDis + 0.05, tDis + 0.3));
    const BS = 1.12, BX = 300, BY = 880;
    const vai = E.inOut(prog(t, tAli + 0.2, at(74) - 0.05)), andando = vai > 0.01 && vai < 0.99, ok = Math.sin(prog(t, tAli - 0.2, tAli + 0.2) * PI);
    let s = vinhaF(t, { hora: 'tarde', seca: 0.8 });
    s += bigaW({ x: BX, y: BY, s: BS, gallop: null, t,
      rider: { c: JEU, redea: 'L', cloakWind: 0.2, face: { look: aponta > 0.5 ? [1, 0.6] : dedo > 0 ? [-0.4, -0.5] : [1, 0.1], brow: [[1, 0], [lerp(1, 0.2, dedo), 0.4 * dedo]], curve: -0.3, blink: piscar(t, 2.1), lid: 0.3 * dedo },
        armL: { to: [-40, -200], hand: 'fist' }, armR: aponta > 0 ? { to: L2([150, -236], [272, -250], aponta), hand: 'point', l1: 116, l2: 110 } : dedo > 0 ? { to: L2([120, -200], [110, -440], dedo), hand: 'point', l1: 106, l2: 102 } : { to: [120, -200] } } });
    // o oficial (Bidcar) escuta, assente e vai cumprir a ordem (sai de quadro pela direita)
    s += fig({ x: lerp(1260, 2300, vai), y: 900, s: 0.74, c: BIDCAR, t, walk: andando ? t * 9 : null, hy: 18 * ok, tilt: 6 * ok,
      face: { look: andando ? [1, 0] : [-1, -0.4], blink: piscar(t, 0.7), curve: -0.2, brow: [[0.2, 0.2], [0.2, 0.2]] }, armL: { to: [-110, -140] }, armR: { to: [110, -140] } }).tudo;
    return out(ctr(s, lerp(860, 640, E.inOut(prog(t, tAli, at(74)))), lerp(620, 560, u), lerp(1.04, 1.28, E.inOut(prog(t, tAli, at(74))))), { vig: 1 });
  }
  // 74. "Ele lembrava de uma sentença..." Jeú de perto, olhando longe; e a memória
  function scLembra(t) {
    const T0 = at(74), T1 = wt(74, 'spoken') - 0.2, u = prog(t, T0, T1), fl = E.in(prog(t, T1 - 0.3, T1));
    const s = noCarro(t, { c: JEU, x: 860, fundo: fundoVinha(t, 700, 600, 1.6), fig: { tilt: lerp(0, -5, u), face: { look: [lerp(0.6, -0.5, E.inOut(prog(t, T0 + 0.2, T0 + 0.7))), -0.45], lid: lerp(0.1, 0.45, u), brow: [[0.5, 0.2], [0.5, 0.2]], curve: -0.2, blink: piscar(t, 0.7) } } });
    return { svg: out(ctr(s, 860, 470, zl(E.inOut(u), 1.05, 1.4)), { vig: 1.2 }).svg + flash(0.8 * fl), html: '' };
  }
  // a memória: anos antes, na mesma vinha (verde), Elias fala com Acabe; atrás, na comitiva, o jovem Jeú no carro, com Bidcar
  function vinhaMemoria(t, o) {
    let s = vinhaF(t, { hora: 'dia' });
    const passageiro = fig({ x: -52, y: -98, s: 0.56, c: BIDCAR, noShadow: true, t, face: { look: [1, 0], blink: piscar(t, 2.4) } }).tudo;
    s += bigaW({ x: 1880, y: 896, s: 0.82, flip: true, gallop: null, t, passageiro, rider: { c: JEU_JOVEM, face: { look: [1, 0.1], brow: [[0.3, 0.2], [0.3, 0.2]], blink: piscar(t, 1.1), wide: o.jeuOlha || 0 } } });
    const recua = E.out(prog(t, o.tRecua, o.tRecua + 0.5)), treme = Math.sin(t * 34) * 2 * recua;
    s += fig({ x: lerp(990, 1040, recua) + treme, y: 900, s: 0.95, c: ACABE, t, lean: 6 * recua, hy: recua * 6, flip: true,
      face: { wide: 0.4 + 0.5 * recua, look: [1, -0.1], curve: -0.7, mw: 22, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: recua > 0.5, crownRot: 8 * recua },
      armL: { to: [lerp(-108, -150, recua), lerp(-128, -330, recua)], hand: 'open' }, armR: { to: [lerp(108, 70, recua), lerp(-128, -236, recua)], hand: 'open', front: true } }).tudo;
    const boca = o.boca || 0, ceu = o.ceu || 0, aponta = o.aponta || 0;
    s += fig({ x: 560, y: 900, s: 0.98, c: ELIAS, t, lean: 3 - 2 * ceu, hy: boca * 5, bob: Math.sin(t * 2.4) * 2, tilt: 4 - 6 * ceu,
      face: { look: [lerp(1, 0.4, ceu), lerp(0.1, -0.9, ceu)], brow: [[1.1, 0], [1.1, 0]], open: Math.max(boca, o.falando ? 0.1 : 0), curve: -0.4, mw: 30, blink: piscar(t, 0.4) },
      armR: ceu > 0 ? { to: L2([250, -290], [140, -520], ceu), hand: 'point', front: true, l1: 108, l2: 104 } : { to: L2([108, -128], [250, -290 + Math.sin(t * 12) * 6 * boca], aponta), hand: 'point', front: true, l1: 108, l2: 104 }, armL: { to: [-112, -150], hand: 'fist' } }).tudo;
    return s;
  }
  function scMemoria1(t) {
    const T0 = wt(74, 'spoken') - 0.2, tAn = w(74, 7), u = E.inOut(prog(t, tAn - 0.3, tAn + 0.5));
    const inner = vinhaMemoria(t, { tRecua: T0 + 0.3, aponta: EZ.over(prog(t, T0 + 0.1, T0 + 0.35)), jeuOlha: 0.3 * u });
    return memoria(ctr(inner, lerp(800, 1560, u), lerp(600, 620, u), lerp(1.12, 1.36, u)), t, T0);
  }
  function scMemoria2(t) {
    const T0 = wt(74, 'As') - 0.15, a = wt(74, 'As'), b = wt(74, 'declares'), tDec = wt(74, 'declares');
    const boca = falaEntre(t, a, b), ceu = EZ.over(prog(t, tDec - 0.1, tDec + 0.25));
    const [sx, sy] = tremor(t, tDec, 6, 0.4);
    const inner = vinhaMemoria(t, { tRecua: -10, boca, ceu, aponta: 1, falando: t < b, jeuOlha: 0.4 });
    return memoria(ctr(inner, 760, 560, 1.4 + 0.08 * prog(t, T0, at(75)), sx, sy), t, T0, { semClarao: true });
  }
  // 75. "E a conta ia ser cobrada naquele mesmo terreno." O carro tombado de Jorão, a coroa na terra
  function scTerreno(t) {
    const T0 = at(75), tTe = w(75, 13), u = prog(t, T0, at(76));
    let s = vinhaF(t, { hora: 'sangue', seca: 0.9 });
    s += passaros(t, 4, 140, 21, 'And');
    s += `<ellipse cx="1150" cy="900" rx="300" ry="26" fill="#000" opacity="0.3"/><g transform="translate(1250 896) rotate(-98) scale(1.12)">${(() => { const c = carro({ spin: -t * 1.4 }); return `<line x1="104" y1="-116" x2="372" y2="-200" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="104" y1="-116" x2="372" y2="-200" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>` + c.tras + c.frente; })()}</g>`;
    const gl = Math.sin(prog(t, tTe - 0.1, tTe + 0.6) * PI);
    s += coroaChao(860, 880, 1.15, 702 - 720, Math.max(0.2 + 0.15 * Math.sin(t * 3), gl));
    for (let i = 0; i < 5; i++) s += puff(1000 + i * 70, 880 - ((t - T0) * 12 + i * 9) % 50, 18 + i * 4, 0.22 * (1 - prog(t, T0, T0 + 3)), t, i, '#A0624A');
    return out(ctr(s, lerp(1060, 900, E.inOut(u)), lerp(640, 760, E.inOut(u)), zl(E.inOut(u), 1.04, 1.5)), { vig: 1.3 });
  }
  // 76. "Faltava a mãe." Jeú olha para o palácio; a janela dela acesa, ao longe, com um vulto
  function scFaltava(t) {
    const T0 = at(76), u = prog(t, T0, w(76, 1) - 0.15), vira = E.inOut(prog(t, T0 + 0.1, T0 + 0.45));
    const s = noCarro(t, { c: JEU, x: 760, fundo: fundoVinha(t, 1300, 600, 1.6, { hora: 'sangue', seca: 0.9 }), fig: { tilt: lerp(-3, 4, vira), hx: 6 * vira, face: { look: [lerp(-0.3, 1, vira), lerp(0.1, -0.35, vira)], lid: 0.35 * vira, brow: [[lerp(0.6, 1.2, vira), 0], [lerp(0.6, 1.2, vira), 0]], curve: -0.35, blink: piscar(t, 1.5) } } });
    return out(ctr(s, 800, 480, lerp(1.08, 1.16, u)), { vig: 1.25 });
  }
  function scJanelaDela(t) {
    const T0 = w(76, 1) - 0.15, tM = w(76, 2), u = prog(t, T0, LIMITES[5]), [sx, sy] = tremor(t, tM, 9, 0.5);
    let s = ceu('sangue', t, { solX: 360, solY: 520 }) + passaros(t, 3, 160, 9, '#1E1014');
    s += hills(700, 70, 0.0026, 91, '#7A3B33', 0, -700, 2620);
    const JX = 1040, JY = 760, JS = 2.1;
    s += jezreel(JX, JY, JS, t, { janela: 1, wall: '#C9A890', shade: '#A8846C', hill: '#6A3430' });
    // o vulto na janela acesa
    const vx = JX + 28 * JS, vy = JY - 202 * JS;
    s += `<path d="M ${f1(vx - 9 * JS)} ${f1(vy)} Q ${f1(vx - 9 * JS)} ${f1(vy - 14 * JS)} ${f1(vx)} ${f1(vy - 15 * JS)} Q ${f1(vx + 9 * JS)} ${f1(vy - 14 * JS)} ${f1(vx + 9 * JS)} ${f1(vy)} Z" fill="#2A1218"/><circle cx="${f1(vx)}" cy="${f1(vy - 19 * JS)}" r="${f1(5.2 * JS)}" fill="#2A1218"/>`;
    s += hills(920, 50, 0.004, 93, '#4A2420', t * 2, -700, 2620) + rect(-700, 960, 3320, 600, '#3A1C1A');
    return out(ctr(s, lerp(1000, vx, E.inOut(u)), lerp(560, vy + 40, E.inOut(u)), zl(E.in(u), 1.0, 1.9), sx, sy), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const T_CV = wt(63, 'And') - 0.2, T_UN = w(66, 6) - 0.3, T_REI = w(66, 12) - 0.12, T_JS = wt(68, 'And') - 0.2;
  const T_RE = wt(71, 'your') - 0.18, T_AT = w(72, 6) - 0.25, T_FL = w(72, 10) - 0.13, T_SC = w(72, 13) - 0.05;
  const T_ME = wt(74, 'spoken') - 0.2, T_M2 = wt(74, 'As') - 0.15, T_JA = w(76, 1) - 0.15;
  const cenas = [
    { a: LIMITES[4], b: at(61), f: scLamparinas, ref: '1 Kings 22:38', cut: true, dark: true },
    { a: at(61), b: at(63), f: scApp, ref: null, cut: true, dark: (t) => t < at(61) + 0.6 },
    { a: at(63), b: T_CV, f: scCarroVazio, ref: '1 Kings 22:37', cut: true, dark: true },
    { a: T_CV, b: at(64), f: scMaeDoRei, ref: null, cut: true, dark: true },
    { a: at(64), b: at(65), f: scDozeAnos, ref: '2 Kings 3:1', cut: true, dark: true },
    { a: at(65), b: at(66), f: scProcura, ref: '2 Kings 9:4', cut: true },
    { a: at(66), b: T_UN, f: scChamou, ref: '2 Kings 9:6', cut: true, dark: true },
    { a: T_UN, b: T_REI, f: scUncao, ref: null, cut: true, dark: true },
    { a: T_REI, b: at(67), f: scRei, ref: null, cut: true, dark: true },
    { a: at(67), b: at(68), f: scNinguem, ref: '2 Kings 9:10', cut: true, dark: true },
    { a: at(68), b: T_JS, f: scCorrida, ref: '2 Kings 9:16', cut: true },
    { a: T_JS, b: at(69), f: scJoraoSai, ref: '2 Kings 9:21', cut: true },
    { a: at(69), b: at(70), f: scEncontro, ref: null, cut: true },
    { a: at(70), b: at(71), f: scPaz, ref: '2 Kings 9:22', cut: true, dark: true },
    { a: at(71), b: T_RE, f: scResposta, ref: null, cut: true, dark: true },
    { a: T_RE, b: at(72), f: scEntende, ref: null, cut: true, dark: true },
    { a: at(72), b: T_AT, f: scMeiaVolta, ref: '2 Kings 9:23', cut: true },
    { a: T_AT, b: T_FL, f: scAtira, ref: '2 Kings 9:24', cut: true, dark: true },
    { a: T_FL, b: T_SC, f: scFlecha, ref: null, cut: true, dark: true },
    { a: T_SC, b: at(73), f: scSemCondutor, ref: null, cut: true },
    { a: at(73), b: at(74), f: scOrdem, ref: '2 Kings 9:25', cut: true },
    { a: at(74), b: T_ME, f: scLembra, ref: null, cut: true, dark: true },
    { a: T_ME, b: T_M2, f: scMemoria1, ref: '1 Kings 21:19', cut: true, dark: true },
    { a: T_M2, b: at(75), f: scMemoria2, ref: '2 Kings 9:26', cut: true, dark: true },
    { a: at(75), b: at(76), f: scTerreno, ref: null, cut: true, dark: true },
    { a: at(76), b: T_JA, f: scFaltava, ref: null, cut: true, dark: true },
    { a: T_JA, b: LIMITES[5], f: scJanelaDela, ref: null, cut: true, dark: true },
  ];
  // efeitos no instante da animação: [t, nome, volume, duração (ambiente)]
  const som = [
    [w(59, 2) + 0.02, 'whoosh2', 0.3],                                     // a lamparina de Acabe apaga
    [at(61) + 0.05, 'whoosh2', 0.35],                                      // a câmera sai da chama
    [w(61, 13) - 0.05, 'pergaminho', 0.3],                                 // a página da Bíblia vira
    [w(61, 16) + 0.42, 'potinho_a', 0.35],                                 // o dedo toca o celular
    [at(63), 'vento_a', 0.3, 1.6], [at(63) + 0.3, 'bufo_a', 0.35],          // o carro vazio ao entardecer
    [wt(63, 'And') - 0.1, 'passos_b', 0.35],                               // ela entra no salão
    [seg(64) - 0.05, 'riser', 0.3],                                        // os doze anos
    [at(65), 'fogo', 0.35, 4.4], [at(65) + 0.25, 'passos_terra', 0.45],     // o acampamento; o rapaz chega correndo
    [w(66, 6) - 0.8, 'porta', 0.55],                                       // a porta se fecha
    [w(66, 6) + 0.1, 'oleo', 0.6],                                         // o óleo na cabeça
    [w(66, 13) - 0.05, 'ceu_abre', 0.4],                                   // o raio de luz
    [fim(67) - 0.2, 'whoosh2', 0.35], [at(68) - 0.16, 'porta', 0.7],        // o rapaz sai correndo e bate a porta
    [at(68), 'biga', 0.6], [at(68) + 0.45, 'chicote_a', 0.45],              // Jeú a galope
    [wt(68, 'And'), 'biga', 0.35],                                         // Jorão sai de Jezreel
    [at(69), 'biga', 0.5], [at(69) + 1.25, 'relincho', 0.45], [at(69), 'vento_a', 0.25, 3.3],
    [at(72) + 0.3, 'relincho', 0.4], [at(72) + 0.6, 'biga', 0.45], [at(72) + 0.7, 'chicote_a', 0.35],
    [w(72, 6) + 0.05, 'arco', 0.55], [w(72, 7), 'flecha', 0.7],             // puxa e solta
    [w(72, 10) - 0.1, 'whoosh2', 0.4],                                      // a flecha em câmera lenta
    [w(72, 13) - 0.05, 'tambor', 0.55],                                    // o corte (sem mostrar o impacto)
    [w(72, 13) + 0.37, 'tinido_a', 0.4],                                   // a coroa bate na terra
    [w(73, 5) - 0.1, 'passos_terra', 0.35],                                // o oficial vai cumprir a ordem
    [wt(74, 'spoken') - 0.2, 'whoosh2', 0.35],                                // entra a memória
    [wt(74, 'declares'), 'trovao', 0.3],                                        // "declara o Senhor"
    [at(75), 'vento_a', 0.35, 3.4], [at(75) + 0.6, 'corvos', 0.3],
    [w(76, 2), 'tambor', 0.8],                                             // "Faltava a mãe."
  ];
  return { cenas, som };
})();
