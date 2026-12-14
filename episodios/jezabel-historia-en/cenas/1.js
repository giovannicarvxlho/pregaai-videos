// Bloco 1: o gancho e o problema (frases 0 a 9). De LIMITES[0] (0 s) a LIMITES[1] (at(10)).
// Planos: o enterro à noite (largo e contraplano dos rostos), o salão com Jeú à mesa, a memória de Elias na vinha
// com o tempo correndo, Elias debaixo da giesta, Nabote dizendo não, Jezabel no trono com os dias passando, o
// mercado (o poderoso que não paga), o close dela, Sidom, o casamento, o altar e a coluna de Baal e o cochicho no ouvido de Acabe.
// Texto do gancho no 1º quadro (regra de 2026-12-05), no molde do pilatos-lavou-as-maos-en: some no fim da frase 0.
function ganchoTxt(t, txt) {
  const sai = prog(t, fim(0) + 0.05, fim(0) + 0.35), op = 1 - sai;
  if (op <= 0) return '';
  const [l1, l2] = txt.split('|');
  const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, wt(0, 'hands', -0.04) - 0.05, wt(0, 'hands', -0.04) + 0.3)));
  const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt_) =>
    `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt_}</text>`;
  return `<defs><linearGradient id="jzOuroG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
    `<linearGradient id="jzTopoG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
    `<rect width="${W}" height="430" fill="url(#jzTopoG)" opacity="${r3(op)}"/>` +
    `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
    `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 86, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#jzOuroG)', l2)}</g></g>`;
}

const BLOCO_1 = (() => {
  // ---------------------------------------------------------------- peças deste bloco
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);                 // = wordTime do lib.js (que tira 0,04 s), já na carga do bloco
  // desfoque com a região presa à área visível (o do boneco-lib mede a caixa do cenário inteiro, ~3000 px, e fica pesado)
  const DESF = `<defs>${[3, 7, 16].map((d) => `<filter id="b1q${d}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="2240" height="1400"><feGaussianBlur stdDeviation="${d}"/></filter>`).join('')}</defs>`;
  // câmera que põe o ponto (wx, wy) do cenário no centro do quadro (o cam do lib.js fixa o ponto onde ele está)
  const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
  // ponto do quadro (wx, wy) -> coordenadas do boneco (para mirar a mão num lugar do cenário)
  const local = (o, wx, wy) => { const a = -(o.lean || 0) * PI / 180, dx = (wx - o.x) / o.s, dy = (wy - o.y) / o.s - (o.bob || 0); return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; };
  // tocha na mão (prop do braço): cabo, chama e o miolo claro; rot inclina a tocha em volta da mão
  const tocha = (t, rot = 0) => (x, y) => G(x, y, 1, `<line x1="0" y1="60" x2="0" y2="-110" ${stk(17)}/><line x1="0" y1="60" x2="0" y2="-110" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/><path d="M -20 -100 L 20 -100 L 14 -130 L -14 -130 Z" fill="#3A2618" ${stk(5)}/>` +
    `<path d="M 0 -126 C -30 -160 -4 -196 ${f1(Math.sin(t * 9) * 6)} ${f1(-236 + Math.sin(t * 15) * 10)} C 24 -186 32 -156 0 -126 Z" fill="#FFB43C" ${stk(5)}/><path d="M 0 -132 C -12 -152 0 -172 2 -190 C 12 -168 12 -150 0 -132 Z" fill="#FFF0B3"/>`, rot);
  // ponta da chama da tocha no quadro, a partir da mão
  const chamaDe = (o, hand, rot = 0) => { const a = ((o.lean || 0)) * PI / 180, r = rot * PI / 180, hx = hand[0] + Math.sin(r) * 170, hy = hand[1] - Math.cos(r) * 170 + (o.bob || 0); return [o.x + (hx * Math.cos(a) - hy * Math.sin(a)) * o.s, o.y + (hx * Math.sin(a) + hy * Math.cos(a)) * o.s]; };
  // escuridão em volta de uma luz (gradiente radial no espaço do quadro)
  function escuro(x, y, r, op = 0.55, cor = '#0F1030') {
    const id = 'b1e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="0.25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${op}"/></radialGradient><rect x="-1600" y="-1400" width="5200" height="4000" fill="url(#${id})"/>`;
  }
  // tufo de mato em silhueta (primeiro plano): folhas curvas e finas, mais um morrote embaixo
  function mato(x0, x1, base, h, seed, cor = '#120E16', t = 0) {
    const r = rng(seed);
    let s = `<path d="M ${x0 - 40} ${base + 40} Q ${f1((x0 + x1) / 2)} ${f1(base - h * 0.3)} ${x1 + 40} ${base + 40} Z" fill="${cor}"/>`;
    for (let x = x0; x < x1; x += 9 + r() * 16) {
      const hh = h * (0.35 + r() * 0.75), dir = r() < 0.5 ? -1 : 1, cv = dir * (20 + r() * 70) + Math.sin(t * 1.7 + x * 0.01) * 6, w = 5 + r() * 6, xb = x, yb = base + r() * 20;
      s += `<path d="M ${f1(xb - w)} ${f1(yb)} Q ${f1(xb - w * 0.4 + cv * 0.3)} ${f1(yb - hh * 0.6)} ${f1(xb + cv)} ${f1(yb - hh)} Q ${f1(xb + w * 0.4 + cv * 0.35)} ${f1(yb - hh * 0.55)} ${f1(xb + w)} ${f1(yb)} Z" fill="${cor}"/>`;
    }
    return s;
  }
  // pano de enterro dobrado nos braços (coordenadas do boneco)
  const PANO = `<path d="M -92 -238 L 92 -238 L 100 -150 L -100 -150 Z" fill="#EFE6DA" ${stk(6)}/><path d="M -94 -208 L 96 -208 M -98 -180 L 98 -180" stroke="#C9BBAE" stroke-width="5"/>`;
  // pão (prop da mão): rot gira em volta da mão
  const paoMao = (rot = 0, mordido = 0) => (x, y) => G(x, y - 8, 1, `<ellipse cx="0" cy="0" rx="46" ry="24" fill="#D9A55A" ${stk(5)}/><path d="M -24 -10 q 8 -8 16 0 M 0 -12 q 8 -8 16 0" stroke="#A8743A" stroke-width="4" fill="none" stroke-linecap="round"/>` + (mordido ? `<circle cx="40" cy="-14" r="18" fill="#000" opacity="0"/>` : ''), rot);
  // sol (ou lua) que corre no céu num arco: p de 0 (nasce à esquerda) a 1 (se põe à direita)
  const arco = (p, x0, x1, yb, yt) => [lerp(x0, x1, p), yb - (yb - yt) * Math.sin(p * PI)];
  // folhas voando com o vento (lapso de tempo)
  function folhasVoando(t, n, seed, cor = '#7E8A4A', sp = 900) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) { const y0 = 120 + r() * 800, off = r() * 2600, v = sp * (0.7 + r() * 0.6), x = ((off + t * v) % 2600) - 400, y = y0 + Math.sin(t * 5 + i) * 40, a = t * 400 + i * 50; s += `<ellipse cx="0" cy="0" rx="13" ry="6" fill="${i % 3 ? cor : shade(cor, 0.8)}" ${stk(2.5)} transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"/>`; }
    return s;
  }

  // ---------------------------------------------------------------- 0. "Uns homens foram enterrar uma rainha..."
  // Plano largo: os dois funcionários chegam com a tocha e o pano; param e baixam a tocha. O que eles acharam
  // fica atrás do tufo de mato da frente (nunca aparece). Os cães, em silhueta, se afastam junto ao muro.
  const T01 = wt(0, 'her') - 0.1;                                   // corte para os rostos, antes de "o crânio"
  function scChegam(t) {
    const tPara = wordTime(0, 'all') - 0.05, tVe = wordTime(0, 'found') + 0.05;
    const chega = kf(t, [[0, 0], [tPara - 0.45, 0.84, EZ.lin], [tPara, 1, E.out]]), anda = t < tPara - 0.05;
    const baixa = E.inOut(prog(t, tPara - 0.1, tPara + 0.45)), ve = E.out(prog(t, tVe, tVe + 0.25));
    const S = 0.98, Y = 940;
    const A = { x: lerp(2260, 1180, chega), y: Y, s: S, lean: -7 * baixa, bob: 0 }, B = { x: lerp(2500, 1410, chega), y: Y, s: S };
    let s = campoMuro(t, { hora: 'noite', seed: 23, portao: -200 });
    // os cães, já longe, junto ao pé do muro (silhuetas com o contorno do luar)
    const vai = t * 70;
    s += cao({ x: 330 - vai, y: 782, s: 0.5, flip: true, walk: t * 11, t, wag: 0.6, rim: '#7C90CC', col: '#16121C' }) + cao({ x: 470 - vai * 0.9, y: 770, s: 0.42, flip: true, walk: t * 11 + 1.3, t, wag: 0.6, rim: '#7C90CC', col: '#16121C' });
    s += cao({ x: 90, y: 790, s: 0.52, t, wag: 0.2, rim: '#7C90CC', col: '#16121C', head: -6 + Math.sin(t * 2) * 4 });
    // o lugar (atrás do tufo): um morrote de terra escura
    s += `<ellipse cx="760" cy="955" rx="230" ry="36" fill="#1E1A22" opacity="0.9"/>`;
    const tm = [lerp(-150, -205, baixa), lerp(-392, -250, baixa) + Math.sin(t * 31) * 4 * ve];
    const [fx, fy] = chamaDe(A, tm);
    const fl = Math.sin(t * 16) * 0.08 + Math.sin(t * 7.1) * 0.06;
    s += `<circle cx="${f1(fx)}" cy="${f1(fy + 60)}" r="${f1(560 * (1 + fl))}" fill="url(#jzGlow)" opacity="0.62"/>`;
    s += `<ellipse cx="${f1(A.x + 120)}" cy="${Y + 6}" rx="230" ry="20" fill="#000" opacity="0.3"/><ellipse cx="${f1(B.x + 120)}" cy="${Y + 6}" rx="230" ry="20" fill="#000" opacity="0.3"/>`;
    const fA = fig({ ...A, c: SERVO(0), t, noShadow: true, walk: anda ? t * 9 : null, hy: 8 * baixa,
      face: { look: [lerp(-0.6, -0.9, baixa), lerp(0.1, 0.9, baixa)], wide: 0.7 * ve, curve: -0.4 * ve, brow: [[-0.6 * ve, 0.5 * ve], [-0.6 * ve, 0.5 * ve]], blink: piscar(t, 0.7) * (1 - ve) },
      armL: { to: tm, hand: 'fist', prop: tocha(t), front: true, l1: 104, l2: 100 } });
    const fB = fig({ ...B, c: SERVO(1), t, noShadow: true, walk: anda ? t * 9 + 1.6 : null, hy: 4 * ve,
      face: { look: [-0.8, lerp(0.1, 0.8, ve)], wide: 0.8 * ve, curve: -0.5 * ve, brow: [[-0.7 * ve, 0.6 * ve], [-0.7 * ve, 0.6 * ve]], blink: piscar(t, 1.9) * (1 - ve) },
      armL: { to: [-70, -196], front: true }, armR: { to: [70, -196], front: true } });
    s += fB.tras + fB.pes + fB.corpo + fB.ombros + fB.cabeca + G(B.x, B.y + (anda ? -Math.abs(Math.sin(t * 9 + 1.6)) * 13 * S : 4 * ve * S), S, PANO) + fB.bracoL + fB.bracoR;
    s += fA.tudo;
    // tufo de mato na frente, que esconde o chão onde eles olham
    s += mato(500, 1070, 1010, 190, 5, '#1A151E', t) + mato(560, 1010, 1030, 130, 9, '#0E0B12', t + 1);
    s += escuro(fx, fy + 80, 1000, 0.55);
    const z = 1.0 + 0.06 * prog(t, 0, T01);
    return out(olhar(s, lerp(1240, 1080, E.inOut(prog(t, 0, T01))), 560, z), { vig: 1.1 });
  }

  // Contraplano baixo, do chão: os dois rostos, iluminados por baixo pela tocha. Cada coisa achada, uma reação.
  function scRostos(t) {
    const tC = wordTime(0, 'skull'), tP = wordTime(0, 'feet'), tM = wordTime(0, 'hands');
    const susto = EZ.over(prog(t, tC - 0.06, tC + 0.18)), mao = EZ.over(prog(t, tP - 0.08, tP + 0.14)), vira = E.inOut(prog(t, tM - 0.05, tM + 0.3)), recua = E.out(prog(t, tM, tM + 0.4));
    let s = ceu('noite', t, { luaX: 330, luaY: 150, seed: 11, yMax: 360 });
    // o alto do muro atrás deles, visto de baixo
    s += muro(-500, 330, 2420, 1480, MURO_N, 64, 90) + `<path d="M -500 330 L 2420 330" ${stk(7)}/>`;
    for (let i = 0; i < 18; i++) s += rect(-470 + i * 170, 268, 100, 66, MURO_N.base, stk(6));
    const S = 1.55, Y = 1250;
    const A = { x: 1210, y: Y, s: S, lean: 4 * recua }, B = { x: 720, y: Y, s: S };
    const treme = Math.sin(t * 40) * 6 * susto;
    const tm = [-128 + treme, -124 + Math.abs(treme) * 0.5], rot = -18;
    const [fx, fy] = chamaDe(A, tm, rot);
    const fl = Math.sin(t * 16) * 0.08 + Math.sin(t * 7.1) * 0.06;
    s += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1(640 * (1 + fl))}" fill="url(#jzGlow)" opacity="0.7"/>`;
    // o da tocha (direita): arregala no "crânio", recua nas "mãos"
    const fA = fig({ ...A, c: SERVO(0), t, noShadow: true, hy: -16 * susto + 10, hx: -10 * recua, tilt: 4 * recua, bob: Math.sin(t * 3) * 2,
      face: { look: [lerp(-0.5, -0.2, susto), lerp(1, 0.75, susto)], wide: lerp(0.35, 1, susto), mouth: susto > 0.3 ? 'o' : null, open: 0.3 * susto, curve: -0.5, brow: [[lerp(-0.3, -0.8, susto), lerp(0.3, 1, susto)], [lerp(-0.3, -0.8, susto), lerp(0.3, 1, susto)]], blink: susto > 0.1 ? 0 : piscar(t, 0.4), sweat: susto > 0.5 },
      armL: { to: tm, hand: 'fist', prop: tocha(t, rot), front: true, l1: 104, l2: 100 }, armR: { to: [lerp(90, 130, susto), lerp(-150, -230, susto)], hand: 'open' } });
    // o do pano (esquerda): leva a mão à boca nos "pés", vira o rosto nas "mãos"; o pano escorrega
    const fB = fig({ ...B, c: SERVO(1), t, noShadow: true, hy: 6 - 8 * mao, hx: -18 * vira, tilt: -9 * vira, bob: Math.sin(t * 3 + 1) * 2,
      face: { look: vira > 0.5 ? [-1, -0.2] : [lerp(0.4, 0.5, mao), 0.9], wide: vira > 0.5 ? 0 : lerp(0.2, 0.9, mao), blink: vira > 0.5 ? 1 : piscar(t, 2.2) * (1 - mao), curve: -0.6, brow: [[-0.7, 0.6 + 0.3 * mao], [-0.7, 0.6 + 0.3 * mao]] },
      armL: mao > 0 ? { to: [lerp(-70, -24, mao), lerp(-196, -332, mao)], hand: 'mitt', front: true } : { to: [-70, -196], front: true },
      armR: { to: [70, lerp(-196, -170, mao)], front: true } });
    const cai = prog(t, tM + 0.05, tM + 0.6), dy = 900 * cai * cai;
    const pano = mao < 0.5 ? G(B.x, B.y, S, PANO) : G(B.x + 70 * S, B.y - 170 * S + dy, S, `<path d="M -40 -20 L 40 -20 L 70 160 Q 0 190 -60 160 Z" fill="#EFE6DA" ${stk(6)}/><path d="M -30 30 L 46 30 M -40 90 L 60 90" stroke="#C9BBAE" stroke-width="5"/>`, 10 * cai);
    s += fB.tras + fB.pes + fB.corpo + fB.ombros + fB.cabeca + pano + fB.bracoR + fB.bracoL;
    s += fA.tudo;
    s += mato(-400, 2400, 1200, 300, 17, '#16121A', t) + mato(-300, 2300, 1220, 220, 21, '#0E0B12', t + 2);
    s += escuro(fx, fy - 120, 1050, 0.6);
    const [tx, ty] = tremor(t, tC, 9, 0.35);
    return out(cam(s, 960, 600, 1.0 + 0.07 * prog(t, T01, at(1)), tx, ty), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 1 e 2. o salão: Jeú à mesa
  // Jeú come atrás de uma mesa comprida, na frente do trono. Os dois entram correndo pela esquerda.
  const JS = { x: 960, y: 905, s: 0.9 };
  function mesa(t) {
    let s = `<path d="M 600 706 L 1320 706 L 1372 760 L 548 760 Z" fill="#8A6642" ${stk(6)}/><path d="M 548 760 L 1372 760 L 1372 912 L 548 912 Z" fill="#6E2A3A" ${stk(6)}/><path d="M 548 870 L 1372 870" stroke="#E4B750" stroke-width="10"/>`;
    for (let i = 0; i < 18; i++) s += `<line x1="${560 + i * 46}" y1="884" x2="${560 + i * 46}" y2="910" stroke="#E4B750" stroke-width="5" stroke-linecap="round"/>`;
    s += `<ellipse cx="960" cy="742" rx="120" ry="20" fill="url(#jzBronze)" ${stk(5)}/>` + [[930, 730], [952, 722], [974, 730], [941, 714], [963, 714], [952, 704]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#6B4A7A" ${stk(3)}/>`).join('');
    s += paoSvg(760, 738, 0.9) + paoSvg(700, 742, 0.7) + tacaSvg(1176, 752, 0.75) + jarroSvg(1270, 752, 0.62);
    return s;
  }
  function salaoJantar(t, o = {}) {
    let s = salaoW(t, { noite: true });
    s += `<circle cx="960" cy="560" r="620" fill="url(#jzGlow)" opacity="0.18"/>`;
    // os dois funcionários (só no plano aberto)
    if (o.homens) {
      const tA = at(1), chega = kf(t, [[tA, 0], [tA + 0.95, 1, E.out]]), anda = chega < 0.98, fala = E.out(prog(t, tA + 0.8, tA + 1.1));
      const S = 0.88, Y = 930;
      const A = { x: lerp(-200, 470, chega), y: Y, s: S, lean: anda ? 6 : 0 }, B = { x: lerp(-420, 250, chega), y: Y, s: S, lean: anda ? 6 : 0 };
      const gesto = Math.sin(t * 7) * 18 * fala;
      const fB = fig({ ...B, c: SERVO(1), t, noShadow: true, walk: anda ? t * 14 + 1.5 : null, bob: anda ? 0 : Math.sin(t * 6) * 3,
        face: { look: [0.9, -0.1], wide: 0.5, mouth: 'o', curve: -0.4, brow: [[-0.6, 0.6], [-0.6, 0.6]], blink: piscar(t, 1.4) }, armL: { to: [-70, -196], front: true }, armR: { to: [70, -196], front: true } });
      const fA = fig({ ...A, c: SERVO(0), t, noShadow: true, walk: anda ? t * 14 : null, bob: anda ? 0 : Math.sin(t * 6 + 1) * 3, hy: fala * 4,
        face: { look: [0.95, -0.15], wide: 0.6, mouth: 'o', open: fala * (0.2 + 0.2 * Math.abs(Math.sin(t * 9))), curve: -0.4, brow: [[-0.6, 0.7], [-0.6, 0.7]], blink: piscar(t, 0.2) },
        armL: { to: [-150, -300], hand: 'fist', prop: tocha(t), l1: 104, l2: 100 }, armR: { to: [lerp(108, 170, fala), lerp(-128, -300, fala) + gesto], hand: fala > 0.5 ? 'open' : 'mitt', front: true } });
      s += fB.tras + fB.pes + fB.corpo + fB.ombros + fB.cabeca + G(B.x, B.y, S, PANO) + fB.bracoL + fB.bracoR + fA.tudo;
      const [fx, fy] = chamaDe(A, [-150, -300]);
      s += `<circle cx="${f1(fx)}" cy="${f1(fy + 40)}" r="300" fill="url(#jzGlow)" opacity="0.45"/>`;
    }
    // Jeú
    const tB = at(1) + 0.15, tO = wordTime(1, 'new') - 0.05, tPoe = seg(2) - 0.05, tLimpa = seg(2) + 0.45, tDedo = wordTime(2, 'already') - 0.1, tAnu = wordTime(2, 'announced');
    const morde = kf(t, [[tB, 0], [tB + 0.25, 1, EZ.snap], [tB + 0.6, 0, E.inOut]]);
    const masca = t > tB + 0.25 && t < tO + 0.1 ? 0.15 + 0.2 * Math.abs(Math.sin((t - tB) * 9)) : 0;
    const olha = EZ.snap(prog(t, tO, tO + 0.18));
    const poe = E.inOut(prog(t, tPoe, tPoe + 0.35)), limpa = Math.sin(prog(t, tLimpa, tLimpa + 0.42) * PI), dedo = EZ.over(prog(t, tDedo, tDedo + 0.3));
    const nod = Math.sin(prog(t, tAnu, tAnu + 0.5) * PI) * 10;
    const lookJ = t < tPoe ? [lerp(0.1, -0.9, olha), lerp(0.85, -0.1, olha)] : [lerp(-0.9, -0.3, poe), lerp(-0.1, 0.15, poe)];
    const braR = dedo > 0 ? { to: [lerp(110, 196, dedo), lerp(-170, -318, dedo)], hand: 'point', bend: 1, front: true, l1: 96, l2: 92 }
      : poe > 0 ? { to: [lerp(60, 110, poe), lerp(-200, -170, poe)], hand: poe > 0.9 ? 'mitt' : 'fist', prop: poe < 0.9 ? paoMao(-20) : null, front: true }
        : { to: [lerp(70, 22, morde), lerp(-205, -334, morde)], hand: 'fist', prop: paoMao(lerp(-10, -40, morde)), front: true };
    const fJ = fig({ ...JS, c: JEU, t, noShadow: true, bob: Math.sin(t * 2.2) * 2, hy: morde * 6 + nod - 6 * dedo, tilt: kf(t, [[tO, 0], [tO + 0.2, -4, EZ.snap], [tPoe + 0.4, 0]]) + 2 * dedo, cloakWind: 0.05,
      face: { look: lookJ, blink: t > tO - 0.05 && t < tO + 0.5 ? 0 : piscar(t, 0.9), lid: lerp(0.15, 0.38, poe), brow: olha > 0 && poe < 0.5 ? [[-0.2, 0.6 * olha], [-0.2, 0.6 * olha]] : [[0.45 * poe, 0.1], [0.45 * poe, 0.1]], open: masca, mw: 22, curve: -0.15, plume: Math.sin(t * 3) * 5 },
      armL: limpa > 0.02 ? { to: [lerp(-90, -40, limpa), lerp(-170, -296, limpa)], hand: 'fist', front: true } : { to: [-110, -170], hand: 'mitt', front: true }, armR: braR });
    s += fJ.tras + fJ.corpo + fJ.ombros + fJ.cabeca + mesa(t) + fJ.bracoL + fJ.bracoR;
    return s;
  }
  function scSalao(t) {
    const p = prog(t, at(1), at(2));
    return out(olhar(salaoJantar(t, { homens: true }), lerp(860, 920, E.inOut(p)), 560, 1.02 + 0.05 * p), { vig: 1.1 });
  }
  const T23 = wt(2, 'By') - 0.25;                                   // corte para a memória: "Por um profeta."
  function scJeuResponde(t) {
    const p = prog(t, at(2), T23);
    return out(cam(salaoJantar(t, {}), 960, 540, 1.82 + 0.1 * E.inOut(p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2. memória: Elias na vinha; mais de dez anos
  // Elias aponta o muro do palácio (a sentença de 1 Kings 21:23). Em "Mais de dez anos antes" ele sai depressa e
  // a película acelera: o sol cruza o céu várias vezes, as folhas voam, os dias piscam.
  function scProfeta(t) {
    const T0 = T23, tL = wt(2, 'More') - 0.12;
    const lapso = prog(t, tL, at(3)), tt = t < tL ? t : tL + (t - tL) * 7;
    let s = vinhaW(tt, { nuvens: false });
    // nuvens e sol do lapso de tempo (atrás do palácio e dos morros não dá para pôr: só no céu, à direita da torre)
    const id = 'b1c' + (UID++);
    let ceuL = '';
    if (lapso > 0) {
      const ciclos = (t - tL) / 0.75, p = ciclos % 1, dia = Math.floor(ciclos) % 2 === 0;
      const [sx, sy] = arco(p, 500, 2100, 520, 90);
      ceuL += dia ? `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="200" fill="url(#jzGlowW)" opacity="0.7"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="54" fill="#FFF6D6"/>` : `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="40" fill="#F3EBD2"/><circle cx="${f1(sx + 16)}" cy="${f1(sy - 9)}" r="36" fill="#8FA3BE"/>`;
      for (let i = 0; i < 4; i++) ceuL += cloud(((i * 700 + (t - tL) * 1900) % 2900) - 500, 80 + i * 70, 0.9 - i * 0.12);
    } else ceuL += cloud(((900 + t * 12) % 2700) - 400, 140, 1.0) + cloud(((1800 + t * 8) % 2700) - 400, 230, 0.7);
    s += `<clipPath id="${id}"><rect x="580" y="-500" width="2000" height="${lapso > 0 ? 990 : 960}"/></clipPath><g clip-path="url(#${id})">${ceuL}</g>`;
    // Elias aponta o muro; no lapso, sai rápido para a direita
    const aponta = EZ.over(prog(t, T0 + 0.12, T0 + 0.4)), sai = E.in(prog(t, tL, tL + 0.45));
    const E0 = { x: 1180 + sai * 1300, y: 1000, s: 1.12 };
    if (sai < 1) {
      s += fig({ ...E0, c: ELIAS, t, lean: -3 + sai * 8, walk: sai > 0 ? t * 22 : null, bob: Math.sin(t * 2.4) * 2, tilt: -3, hy: 4 * aponta,
        face: { look: [-1, -0.25], brow: [[1.1, 0], [1.1, 0]], curve: -0.35, lid: 0.15, blink: piscar(t, 3.1) },
        armL: sai > 0 ? null : { to: [lerp(-108, -250, aponta), lerp(-128, -330, aponta) + Math.sin(t * 9) * 4 * aponta], hand: 'point', front: true, l1: 104, l2: 100 },
        armR: { to: [104, -170], hand: 'fist', prop: (x, y) => `<line x1="${f1(x + 8)}" y1="${f1(y - 220)}" x2="${f1(x - 8)}" y2="${f1(y + 180)}" ${stk(15)}/><line x1="${f1(x + 8)}" y1="${f1(y - 220)}" x2="${f1(x - 8)}" y2="${f1(y + 180)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>`, propBack: true } }).tudo;
    }
    // no lapso: folhas voando, os dias piscando e a película batendo
    if (lapso > 0) {
      const ciclos = (t - tL) / 0.75, noite = Math.floor(ciclos) % 2 === 1 ? Math.sin((ciclos % 1) * PI) : 0;
      const pd = (ciclos % 1), sxd = lerp(500, 2100, pd), dx = (900 - sxd) * 0.9;
      if (Math.floor(ciclos) % 2 === 0) s += `<path d="M 380 860 L 560 860 L ${f1(560 + dx)} 1200 L ${f1(380 + dx * 0.85)} 1200 Z" fill="#1A1410" opacity="${r3(0.28 * Math.sin(pd * PI))}"/>`;
      s += folhasVoando(t, 22, 3, '#7E8A4A', 1500);
      s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#0E1430" opacity="${r3(0.55 * noite)}"/>`;
    }
    const z = 1.06 - 0.06 * E.inOut(prog(t, T0, at(3)));
    const m = memoria(cam(s, 1000, 560, z), t, T0);
    const bate = lapso > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.1 * Math.abs(Math.sin(t * 47)) * lapso)}"/>` : '';
    return { svg: m.svg + bate, html: '' };
  }

  // ---------------------------------------------------------------- 3. dois relances: Elias na giesta; Nabote diz não
  // giesta (pé de giesta, 1 Kings 19:4): arbusto de galhos finos que sobem do toco e se curvam por cima, em silhueta
  function giesta(x, base, s, t, cor) {
    let g = '';
    const r = rng(41);
    for (let i = 0; i < 17; i++) {
      const dir = i < 4 ? -1 : 1, alt = 380 + r() * 220, larg = (dir < 0 ? 160 + r() * 200 : 260 + r() * 420) * dir, sw = Math.sin(t * 1.3 + i * 0.8) * 8;
      const p0 = [r() * 30 - 15, 0], p1 = [larg * 0.3, -alt * 1.25], p2 = [larg + sw, -alt * (0.45 + r() * 0.3)];
      g += `<path d="M ${f1(p0[0])} 0 Q ${f1(p1[0])} ${f1(p1[1])} ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="${cor}" stroke-width="${f1(6 + r() * 5)}" stroke-linecap="round"/>`;
      for (let k = 1; k < 7; k++) { const u = 0.3 + k * 0.1, q = (1 - u) * (1 - u), m = 2 * u * (1 - u), w2 = u * u, lx = q * p0[0] + m * p1[0] + w2 * p2[0], ly = q * p0[1] + m * p1[1] + w2 * p2[1]; g += `<ellipse cx="${f1(lx)}" cy="${f1(ly + 12)}" rx="${f1(5 + r() * 4)}" ry="${f1(20 + r() * 12)}" fill="${cor}" transform="rotate(${f1(dir * (10 + r() * 30))} ${f1(lx)} ${f1(ly + 12)})"/>`; }
    }
    g += `<path d="M -30 0 L -14 -80 L 14 -80 L 30 0 Z" fill="${cor}"/>`;
    return G(x, base, s, g);
  }
  // Elias sentado de perfil (olhando para a direita), abraçado aos joelhos. ergue: levanta o rosto para o céu
  // (orando); afunda: o tronco e a cabeça caem para a frente. Quadril em (0, -30).
  function eliasSentado(x, base, s, t, ergue, afunda, cor) {
    const tr = -10 * ergue + 12 * afunda + Math.sin(t * 1.6) * 1.2 * (1 - afunda), cb = -34 * ergue + 22 * afunda;
    let g = `<path d="M -84 0 C -96 -34 -70 -64 -14 -70 L 112 -150 C 140 -166 162 -150 156 -126 L 182 -12 L 214 -4 Q 222 6 206 8 L -80 8 Z" fill="${cor}"/>`;
    let up = `<path d="M -86 -6 C -110 -96 -82 -190 -24 -222 C 14 -244 56 -240 74 -220 L 62 -160 C 44 -116 28 -62 36 -20 Z" fill="${cor}"/>`;
    up += `<path d="M 28 -206 C 78 -198 112 -176 130 -154 L 120 -128 C 92 -142 60 -160 18 -172 Z" fill="${cor}"/><circle cx="126" cy="-142" r="20" fill="${cor}"/>`;
    let hd = `<circle cx="84" cy="-244" r="46" fill="${cor}"/>`;
    for (let i = 0; i < 9; i++) { const a = PI * (0.75 + i * 0.16); hd += `<circle cx="${f1(84 + Math.cos(a) * 44)}" cy="${f1(-244 + Math.sin(a) * 44)}" r="${17 + (i % 3) * 3}" fill="${cor}"/>`; }
    hd += `<path d="M 104 -226 Q 132 -196 112 -170 Q 96 -184 86 -206 Z" fill="${cor}"/><path d="M 124 -252 L 136 -240 L 126 -236 Z" fill="${cor}"/>`;
    up += `<g transform="rotate(${f1(cb)} 54 -218)">${hd}</g>`;
    g += `<g transform="rotate(${f1(tr)} -30 -40)">${up}</g>`;
    return G(x, base, s, g);
  }
  function scGiesta(t) {
    const a = at(3), tM = wordTime(3, 'die'), tP = wordTime(3, 'beg');
    const cai = prog(t, tM - 0.05, tM + 0.4), ergue = Math.sin(prog(t, tP - 0.15, tM + 0.1) * PI * 0.5) * (1 - E.inOut(prog(t, tM, tM + 0.4))), afunda = E.inOut(prog(t, tM, tM + 0.5));
    const SIL = '#1E0F16';
    let s = ceu('sangue', t, { solX: 1420, solY: 640 });
    s += hills(700, 70, 0.0021, 52, '#9A4A38', t * 3) + hills(770, 50, 0.0034, 54, '#7A3A30', t * 5);
    s += ciscos(t, -200, 300, 2300, 560, 30, 13, '#FFD9A0');
    // o chão e tudo na frente em silhueta contra o céu
    s += `<path d="M -600 862 Q 300 800 960 834 Q 1600 866 2600 820 L 2600 1600 L -600 1600 Z" fill="${SIL}"/>`;
    s += giesta(640, 848, 1.0, t, SIL);
    // o cajado encostado no arbusto escorrega e cai no "morrer"
    s += G(1180, 850, 1, `<line x1="0" y1="0" x2="0" y2="-400" stroke="${SIL}" stroke-width="15" stroke-linecap="round"/>`, -16 - 72 * cai * cai);
    s += `<g transform="translate(6 -3)">${eliasSentado(900, 850, 1.05, t, ergue, afunda, '#7A3A34')}</g>` + eliasSentado(900, 850, 1.05, t, ergue, afunda, SIL);
    // areia levantada pelo vento, na frente
    for (let i = 0; i < 6; i++) { const x = ((i * 420 + t * 260) % 2600) - 400; s += `<ellipse cx="${f1(x)}" cy="${860 + (i % 3) * 14}" rx="${160 + i * 20}" ry="14" fill="#C9805A" opacity="0.16"/>`; }
    s += passaros(t * 0.6, 2, 260, 29, '#2A1418');
    const z = 1.12 + 0.14 * E.inOut(prog(t, a, T36));
    return out(cam(s, 960, 660, z), { vig: 1.2 });
  }
  // Acabe de costas em primeiro plano (por cima do ombro): x, y = base do pescoço; mao = ponto do quadro onde vai a mão
  function acabeCostas(x, y, s, t, mao, moedas) {
    let g = `<path d="M -300 420 C -300 120 -250 -30 -120 -50 L 120 -50 C 250 -30 300 120 300 420 Z" fill="${ACABE.robe}" ${stk(7)}/><path d="M -300 420 C -300 120 -250 -30 -120 -50 L 120 -50 C 250 -30 300 120 300 420 Z" fill="url(#jzShBody)"/>`;
    g += `<path d="M -120 -46 Q 0 10 120 -46" fill="none" stroke="#E4B750" stroke-width="16"/>`;
    g += `<circle cx="104" cy="-170" r="24" fill="${ACABE.skin}" ${stk(5)}/><circle cx="0" cy="-160" r="104" fill="${ACABE.hair}" ${stk(7)}/><path d="M -70 -110 Q 0 -80 70 -110" stroke="#4A3A32" stroke-width="6" fill="none" opacity="0.6"/>`;
    g += `<g transform="translate(0 -254)">${crownSvg(ACABE.gems, 0.2)}</g>`;
    const T = [(mao[0] - x) / s, (mao[1] - y) / s];
    g += arm([170, -10], T, ACABE, { l1: 150, l2: 150, w: 62, hand: 'fist', bend: 1, prop: (hx, hy) => bolsaMoedas(hx + 20, hy + 44, 1.0, t, moedas) });
    return G(x, y, s, g);
  }
  const T36 = wt(3, 'And') - 0.25;                                    // corte para Nabote: "E mandou matar um homem"
  function scNabote(t) {
    const a = T36, tQ = wordTime(3, 'simply') + 0.05, tN = wordTime(3, 'no');
    const oferece = E.out(prog(t, a + 0.35, a + 0.85)) * (1 - E.inOut(prog(t, tN + 0.1, tN + 0.5)));
    const peito = EZ.over(prog(t, tQ, tQ + 0.25)), nao = prog(t, tQ + 0.25, tN + 0.35);
    const balanca = Math.sin(nao * PI * 3) * (nao > 0 && nao < 1 ? 1 : 0);
    let s = vinhaW(t, {});
    const NO = { x: 1180, y: 1010, s: 1.18 };
    const fN = fig({ ...NO, c: NABOTE, t, bob: Math.sin(t * 2.1) * 2, hx: balanca * 12, tilt: balanca * 7 + 2, hy: 3 * peito,
      face: { look: oferece > 0.3 && peito < 0.5 ? [-0.8, 0.3] : [lerp(-0.2, 0, peito), lerp(0.1, 0, peito)], lid: lerp(0.25, 0.4, peito), curve: lerp(0.45, 0.2, peito), brow: [[0.1 * peito, 0.25], [0.1 * peito, 0.25]], blink: peito > 0.5 && nao > 0.2 ? 0.85 : piscar(t, 1.2), open: 0 },
      armL: peito > 0 ? { to: [lerp(-108, -22, peito), lerp(-128, -246, peito)], hand: 'open', front: true } : { to: [-108, -150] },
      armR: { to: [112, -210], hand: 'fist', prop: (x, y) => [[0, 0], [-10, 14], [10, 14], [-5, 28], [5, 28], [0, 40]].map(([dx, dy]) => `<circle cx="${f1(x + dx)}" cy="${f1(y + 18 + dy)}" r="10" fill="#6B4A7A" ${stk(3)}/>`).join('') } });
    s += fN.tudo;
    // Acabe de costas, à esquerda, estende a bolsa de moedas
    s += `<g filter="url(#jzBlur3)">${acabeCostas(330, 860, 1.5, t, [lerp(420, 760, oferece), lerp(820, 650, oferece)], oferece > 0.7 ? 0.7 : 0)}</g>`;
    // folhas da frente, desfocadas
    s += `<g filter="url(#jzBlur7)">${[[-40, 980], [80, 1060], [1880, 990], [1990, 1070]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${90 + i * 8}" fill="${i % 2 ? '#5F7F45' : '#6E8A4A'}"/>`).join('')}</g>`;
    const z = 1.04 + 0.05 * prog(t, a, at(4));
    return out(cam(s, 1000, 560, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 4. "E, durante todo esse tempo, ela continuou no palácio."
  // Jezabel no trono, de dia; pelas janelas o sol e a lua passam várias vezes; a câmera vai até o sorriso dela.
  function janelaLapso(jx, k, fase) {
    // fase: 0 a 1 é um dia (sol), 1 a 2 é uma noite (lua)
    const d = `M ${jx - 120} 640 L ${jx - 120} 260 A 120 120 0 0 1 ${jx + 120} 260 L ${jx + 120} 640 Z`, id = 'b1j' + (UID++);
    const f = fase % 2, dia = f < 1, p = f % 1, noite = dia ? 0 : Math.sin(p * PI);
    const [sx, sy] = arco(p, jx - 170, jx + 170, 600, 250);
    let g = `<rect x="${jx - 130}" y="120" width="260" height="530" fill="url(#jzSkyGold)"/><rect x="${jx - 130}" y="120" width="260" height="530" fill="#1A1C34" opacity="${r3(dia ? 0 : 0.85 + 0.15 * noite)}"/>`;
    g += dia ? `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="44" fill="#FFF3C4"/>` : `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="30" fill="#F3EBD2"/><circle cx="${f1(sx + 12)}" cy="${f1(sy - 7)}" r="27" fill="#1A1C34"/>` + [0, 1, 2].map((i) => `<circle cx="${jx - 70 + i * 60}" cy="${200 + (i % 2) * 70}" r="3" fill="#F3EEDC"/>`).join('');
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${g}</g><path d="${d}" fill="none" ${stk(8)}/>`;
  }
  function scTrono(t) {
    const a = at(4), b = at(5), tE = wordTime(4, 'she');
    const fase = kf(t, [[a + 0.2, 0.15], [tE + 0.6, 4.0, EZ.lin], [b, 4.3, E.out]]);
    const f = fase % 2, noite = f >= 1 ? Math.sin((f - 1) * PI) : 0;
    let s = salaoW(t, { janelas: 'tarde' });
    s += janelaLapso(300, 0, fase) + janelaLapso(1620, 1, fase + 0.12);
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#120C22" opacity="${r3(0.5 * noite)}"/>`;
    s += [470, 1450].map((x) => `<circle cx="${x}" cy="530" r="240" fill="url(#jzGlow)" opacity="${r3(0.7 * noite)}"/>`).join('');
    const sorri = E.out(prog(t, tE, tE + 0.6));
    s += fig({ x: 960, y: 880, s: 0.95, c: JEZ, t, crown: true, bob: Math.sin(t * 2) * 2, hy: Math.sin(t * 2) * 1.5, tilt: 3 - 4 * sorri,
      face: { liner: [1, 1], lid: lerp(0.3, 0.45, sorri), smirk: lerp(0.5, 1, sorri), curve: lerp(0.2, 0.45, sorri), look: [lerp(0.45, 0.05, sorri), lerp(0.15, 0, sorri)], blink: piscar(t, 0.6), brow: [[0.15, 0.1], [lerp(-0.1, -0.35, sorri), lerp(0.2, 0.6, sorri)]], glint: Math.sin(prog(t, tE + 0.3, tE + 0.9) * PI), ear: Math.sin(t * 1.7) * 4 },
      armL: { to: [-150, -176], hand: 'mitt' }, armR: { to: [150, -176], hand: 'mitt' } }).tudo;
    const p = E.inOut(prog(t, a + 0.3, b));
    return out(cam(s, 960, lerp(560, 512, p), lerp(1.0, 2.1, p)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 5. "Você já viu alguém poderoso fazer uma injustiça..."
  // Mercado de uma cidade antiga: o poderoso (manto caro, anéis, dois guardas) derruba a banca de um vendedor
  // pobre e segue rindo; ninguém faz nada. No plano seguinte, o pobre, de joelhos entre as frutas, olha para nós.
  const RICO = { skin: '#C68B59', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 8, robe: '#1F5E52', costume: 'rei', trim: '#E4B750', cloak: '#B8862E', shoe: '#3A2A22' };
  const POBRE = { skin: '#9A6A44', hair: '#3A2A22', hairType: 'cloth', cloth: '#C9B48E', band: '#7B7471', beard: true, beardLen: 4, robe: '#8A7A5E', sash: '#5A4A3A', shoe: '#4A3222' };
  const aneis = (x, y) => `<circle cx="${f1(x - 14)}" cy="${f1(y + 14)}" r="7" fill="url(#jzGold)" ${stk(3)}/><circle cx="${f1(x + 4)}" cy="${f1(y + 20)}" r="7" fill="#2383E2" ${stk(3)}/>`;
  const FRUTA = ['#E8913A', '#B8343A', '#8AA84A', '#E8913A', '#6B4A7A', '#E8B23A'];
  const BX = 1180, TK = pw(5, 'unjust', 0.08);              // a banca; o tapa na banca
  // as frutas: em cima da banca, voam no tapa, quicam e rolam; devolve [x, y, giro, amassada]
  const NF = 16;
  const frutaEm = (i, t) => {
    const r = rng(300 + i), col = i % 5, lin = Math.floor(i / 5), x0 = BX - 120 + col * 58 + lin * 28, y0 = 760 - lin * 40, raio = 26;
    if (t < TK) return [x0, y0, 0, 0];
    const vx = 260 + r() * 820, vy = -520 - r() * 520, g = 2600, yc = 905 + r() * 170, d = t - TK;
    const tl = (vy + Math.sqrt(vy * vy + 2 * g * (yc - raio - y0))) / g;           // instante em que toca o chão
    if (d < tl) return [x0 + vx * d, y0 + vy * d + g * d * d / 2, d * vx / raio * 57, 0];
    const vb = -(vy + g * tl) * 0.3, tb = 2 * vb / g, xl = x0 + vx * tl, d2 = d - tl;
    if (d2 < tb) return [xl + vx * 0.5 * d2, yc - raio - vb * d2 + g * d2 * d2 / 2, (tl * vx + vx * 0.5 * d2) / raio * 57, 0];
    const v2 = vx * 0.5, k = 3.2, d3 = d2 - tb, xr = xl + vx * 0.5 * tb + (v2 / k) * (1 - Math.exp(-k * d3));
    return [xr, yc - raio, ((xr - x0)) / raio * 57, 0];
  };
  const frutaSvg = (x, y, i, giro, amassa = 0) => amassa > 0 ? `<ellipse cx="${f1(x)}" cy="${f1(y + 20)}" rx="${f1(26 + 26 * amassa)}" ry="${f1(26 - 18 * amassa)}" fill="${FRUTA[i % 6]}" ${stk(4)}/><ellipse cx="${f1(x + 30)}" cy="${f1(y + 34)}" rx="${f1(30 * amassa)}" ry="${f1(7 * amassa)}" fill="${shade(FRUTA[i % 6], 0.8)}" opacity="0.7"/>`
    : `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(giro)})"><circle r="26" fill="${FRUTA[i % 6]}" ${stk(4)}/><path d="M -10 -14 Q -4 -20 4 -16" stroke="#FFFFFF" stroke-width="5" fill="none" opacity="0.5" stroke-linecap="round"/><path d="M 0 -26 l 4 -10" ${stk(4)}/></g>`;
  function mercadoFundo(t) {
    let s = ceu('dia', t);
    s += hills(560, 40, 0.003, 71, '#D8C29A');
    const r = rng(77);
    for (let i = 0; i < 13; i++) {
      const x = -560 + i * 248 + r() * 30, w = 210 + r() * 70, h = 250 + r() * 190, top = 772 - h, cor = ['#E2CBB0', '#D9BE90', '#E8D9BC', '#CDB38E'][i % 4];
      s += rect(x, top, w, h, cor, stk(6)) + rect(x + w * 0.68, top + 3, w * 0.32 - 3, h - 6, '#000', 'opacity="0.07"') + rect(x - 8, top - 20, w + 16, 24, shade(cor, 0.86), stk(5));
      const dx = x + w * (0.18 + r() * 0.3);
      s += `<path d="M ${f1(dx)} 772 L ${f1(dx)} 700 A 32 32 0 0 1 ${f1(dx + 64)} 700 L ${f1(dx + 64)} 772 Z" fill="#4A3428" ${stk(5)}/>`;
      if (h > 320) s += `<rect x="${f1(x + w * 0.62)}" y="${f1(top + 54)}" width="34" height="42" rx="8" fill="#4A3428" ${stk(4)}/>`;
      if (i % 3 === 1) { const ax = x + 20, aw = w - 40; s += `<path d="M ${f1(ax)} ${f1(top + h - 190)} L ${f1(ax + aw)} ${f1(top + h - 190)} L ${f1(ax + aw + 20)} ${f1(top + h - 140)} L ${f1(ax - 20)} ${f1(top + h - 140)} Z" fill="${['#B4472C', '#2F5E6E', '#8E2F45'][i % 3]}" ${stk(5)}/>`; }
    }
    s += palmeira(1760, 560, 0.55, t) + palmeira(-120, 580, 0.5, t + 1);
    s += rect(-560, 772, 3040, 760, '#D9BE90') + `<line x1="-560" y1="772" x2="2480" y2="772" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) { const y = 800 + i * i * 9 + i * 20; s += `<line x1="-560" y1="${y}" x2="2480" y2="${y}" stroke="#C4A878" stroke-width="3" opacity="0.6"/>`; }
    // gente parada no fundo, olhando (e ninguém faz nada)
    for (let i = 0; i < 15; i++) { const x = -380 + i * 190 + (i % 2) * 40, y = 830 + (i % 3) * 14; s += figP(x, y, 0.5 + (i % 3) * 0.04, POVO(i), t, { bracos: 1, olhar: x < 1000 ? 0.8 : -0.8, bob: Math.sin(t * 2 + i) * 2, flip: i % 4 === 0 }); }
    return s;
  }
  // a banca: dois paus, o toldo listrado e a mesa; tomba (0 a 1) gira a mesa sobre o pé da direita
  function banca(t, tomba) {
    let s = '';
    [BX - 200, BX + 200].forEach((x) => { s += `<line x1="${x}" y1="900" x2="${x}" y2="430" ${stk(16)}/><line x1="${x}" y1="900" x2="${x}" y2="430" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/>`; });
    let toldo = `<path d="M ${BX - 250} 430 L ${BX + 250} 430 L ${BX + 270} 510 ${Array.from({ length: 9 }, (_, k) => `Q ${BX + 270 - k * 60 - 30} 545 ${BX + 270 - (k + 1) * 60} 510`).join(' ')} Z" fill="#EFE6D8" ${stk(6)}/>`;
    for (let k = 0; k < 5; k++) toldo += `<path d="M ${BX - 230 + k * 100} 432 L ${BX - 190 + k * 100} 432 L ${BX - 176 + k * 100} 512 L ${BX - 222 + k * 100} 512 Z" fill="#B4472C"/>`;
    s += toldo;
    const mesaG = `<rect x="-190" y="-110" width="380" height="24" rx="6" fill="#8A6642" ${stk(6)}/><rect x="-180" y="-86" width="360" height="86" fill="#C9B48E" ${stk(6)}/><path d="M -180 -50 L 180 -50" stroke="#8A6A3A" stroke-width="7"/>`;
    s += G(BX + 180, 890, 1, `<g transform="translate(-180 0)">${mesaG}</g>`, 84 * tomba);
    return s;
  }
  function scMercado(t) {
    const a = at(5), tS = TK - 0.32;
    const anda = kf(t, [[a, 0], [tS - 0.3, 0.9, EZ.lin], [tS, 1, E.out]]), andando = t < tS - 0.08;
    const prep = E.inOut(prog(t, tS - 0.05, TK - 0.06)), tapa = EZ.over(prog(t, TK - 0.06, TK + 0.1)), ri = E.out(prog(t, TK + 0.25, TK + 0.5));
    const tomba = E.in(prog(t, TK, TK + 0.32));
    const R = { x: lerp(-260, 860, anda), y: 935, s: 0.98 };
    let s = mercadoFundo(t);
    // o vendedor atrás da banca: levanta as mãos e recua no tapa
    const susto = EZ.over(prog(t, TK + 0.02, TK + 0.2));
    const fP = fig({ x: BX + 40 + 30 * susto, y: 892, s: 0.84, c: POBRE, t, noShadow: true, lean: 6 * susto, hy: -6 * susto, bob: Math.sin(t * 2) * 2,
      face: { look: t < TK ? [lerp(0.2, -0.8, prog(t, a + 1.2, a + 1.6)), 0.1] : [-0.6, 0.3], wide: 0.9 * susto, mouth: susto > 0.3 ? 'o' : null, curve: -0.4 * susto, brow: [[-0.7 * susto, 0.8 * susto], [-0.7 * susto, 0.8 * susto]], blink: piscar(t, 1.1) * (1 - susto) },
      armL: { to: [lerp(-100, -150, susto), lerp(-140, -330, susto)], hand: susto > 0.3 ? 'open' : 'mitt' }, armR: { to: [lerp(100, 150, susto), lerp(-140, -330, susto)], hand: susto > 0.3 ? 'open' : 'mitt' } });
    s += fP.tudo;
    s += banca(t, tomba);
    for (let i = 0; i < NF; i++) { const [x, y, g] = frutaEm(i, t); s += frutaSvg(x, y, i, g); }
    if (t > TK) for (let i = 0; i < 5; i++) s += puff(BX + 220 + i * 70, 900 - (t - TK) * 60, 30 + (t - TK) * 80, 0.5 * (1 - prog(t, TK + 0.25, TK + 1.1)) * (t > TK + 0.25 ? 1 : 0), t, i);
    // os dois guardas atrás dele
    [[-250, 925, 0.92, 0], [-460, 915, 0.9, 2]].forEach(([dx, y, sc, k], j) => {
      s += fig({ x: R.x + dx, y, s: sc, c: SOLDADO(k), t, walk: andando ? t * 9 + j * 1.3 : null, bob: Math.sin(t * 2 + j) * 2,
        face: { look: [0.6, 0], brow: [[0.6, 0], [0.6, 0]], smirk: ri * 0.7, curve: 0.2 * ri, blink: piscar(t, j + 0.5) },
        armR: { to: [100, -250], hand: 'fist', prop: (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 140)}" x2="${f1(x)}" y2="${f1(y - 330)}" ${stk(13)}/><line x1="${f1(x)}" y1="${f1(y + 140)}" x2="${f1(x)}" y2="${f1(y - 330)}" stroke="#8A6642" stroke-width="6"/><path d="M ${f1(x - 14)} ${f1(y - 320)} L ${f1(x)} ${f1(y - 380)} L ${f1(x + 14)} ${f1(y - 320)} Z" fill="#C9CCD2" ${stk(4)}/>`, propBack: true } }).tudo;
    });
    // o poderoso: anda de queixo erguido, prepara e varre a banca com o braço; depois ri
    const braR = t < tS ? { to: [108, -150], hand: 'mitt', prop: aneis } : { to: [lerp(lerp(108, 150, prep), 262, tapa), lerp(lerp(-150, -420, prep), -190, tapa)], hand: 'open', prop: aneis, front: true, l1: 100, l2: 98 };
    s += fig({ ...R, c: RICO, t, walk: andando ? t * 9 : null, lean: -4 * prep + 8 * tapa * (1 - ri), cloakWind: 0.2 + 0.3 * tapa, hy: -8 * ri + Math.sin(t * 18) * 4 * ri, tilt: -6 * ri - 3 * (1 - ri),
      face: { look: t < tS ? [0.5, -0.2] : [0.9, 0.3 * (1 - ri)], lid: 0.35 * (1 - ri), smirk: 0.7, curve: 0.3 + 0.4 * ri, eyes: ri > 0.5 ? 'feliz' : null, mouth: null, open: ri > 0.3 ? 0.4 + 0.35 * Math.abs(Math.sin(t * 16)) : 0, mw: 30, brow: [[0.4, 0.2], [0.4, 0.2]], blink: piscar(t, 0.2) },
      armL: { to: [-110, -150], hand: 'mitt', prop: aneis }, armR: braR }).tudo;
    const [tx, ty] = tremor(t, TK, 10, 0.3);
    const p = E.inOut(prog(t, a, TK));
    return out(olhar(s, lerp(640, 1000, p), 560, 1.02 + 0.04 * prog(t, a, T56), tx, ty), { vig: 0.9 });
  }
  const T56 = wt(5, 'and') - 0.2;                                     // corte para o vendedor: "e não pagar por isso?"
  function scVendedor(t) {
    const a = T56, b = at(6), tI = wordTime(5, 'it') - 0.12;
    const olha = E.inOut(prog(t, tI, tI + 0.3));
    let s = DESF + `<g filter="url(#b1q3)">${mercadoFundo(t)}${banca(t, 1)}</g>`;
    // ao fundo, o poderoso segue rindo com os guardas e pisa numa fruta
    const rx = lerp(1020, 1720, prog(t, a, b + 0.3)), tPisa = a + 0.35, pisa = prog(t, tPisa - 0.04, tPisa + 0.08), SF = 0.72;
    s += G(1170, 858, SF, frutaSvg(0, 0, 3, 0, pisa));
    const guarda = (dx, k, j) => fig({ x: rx + dx, y: 852, s: 0.7, c: SOLDADO(k), t, walk: t * 9 + j * 1.3, face: { look: [0.6, 0], smirk: 0.7, curve: 0.2, blink: piscar(t, j) }, armR: { to: [100, -250], hand: 'fist' } }).tudo;
    s += guarda(-200, 0, 0);
    s += fig({ x: rx, y: 860, s: 0.72, c: RICO, t, walk: t * 9, hy: -10 + Math.sin(t * 18) * 4, tilt: -7, cloakWind: 0.25,
      face: { eyes: 'feliz', open: 0.4 + 0.35 * Math.abs(Math.sin(t * 16)), mw: 30, curve: 0.7, brow: [[0.3, 0.3], [0.3, 0.3]] },
      armL: { to: [-110, -150], prop: aneis }, armR: { to: [60, -250], hand: 'mitt', prop: aneis, front: true } }).tudo;
    s += guarda(230, 2, 1);
    // as frutas espalhadas no chão, perto da câmera
    const r = rng(88);
    for (let i = 0; i < 11; i++) { const x = 980 + r() * 900, y = 960 + r() * 110; s += G(x, y, 1.35, frutaSvg(0, 0, i, r() * 360, i === 4 ? 0.7 : 0)); }
    // o vendedor de joelhos, com a fruta amassada na mão; no "isso?" olha para a câmera
    const V = { x: 620, y: 1240, s: 1.5 };
    s += fig({ ...V, c: POBRE, t, noShadow: true, bob: Math.sin(t * 2) * 2, hy: 12 - 10 * olha, tilt: lerp(6, 0, olha),
      face: { look: [lerp(0.25, 0, olha), lerp(0.95, 0, olha)], lid: lerp(0.3, 0, olha), curve: -0.55, brow: [[-0.7, 0.6], [-0.7, 0.6]], blink: olha > 0.6 ? piscar(t, 1.7) : 0 },
      armL: { to: [-30, -214], hand: 'mitt', front: true }, armR: { to: [40, -220], hand: 'mitt', front: true, prop: (x, y) => frutaSvg(x - 36, y - 24, 1, 0, 0.6) } }).tudo;
    s += G(640, 1236, 1.4, `<path d="M -240 -60 L 240 -60 L 260 60 L -260 60 Z" fill="#8A6642" ${stk(6)}/><path d="M -220 -24 L 220 -24" stroke="#6B4A33" stroke-width="7"/>`) + G(300, 1030, 1.35, frutaSvg(0, 0, 0, 30)) + G(870, 1060, 1.35, frutaSvg(0, 0, 2, 80));
    return out(cam(s, 960, 540, 1.0 + 0.05 * prog(t, a, b)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 6. "Essa é a história de Jezabel."
  // Close dela, de lado e na sombra; vira o rosto para a câmera; a coroa brilha (o impacto da música).
  function scJezabel(t) {
    const a = at(6), b = at(7), tJ = wordTime(6, 'Jezebel'), tV = seg(6) + 0.1;
    const vira = E.inOut(prog(t, tV, tJ - 0.05)), bate = EZ.over(prog(t, tJ - 0.04, tJ + 0.2));
    const idf = 'b1f' + (UID++);
    let s = `<radialGradient id="${idf}o"><stop offset="0" stop-color="#E4B750" stop-opacity="0.55"/><stop offset="1" stop-color="#E4B750" stop-opacity="0"/></radialGradient><radialGradient id="${idf}c"><stop offset="0" stop-color="#C9A77E" stop-opacity="0.32"/><stop offset="1" stop-color="#C9A77E" stop-opacity="0"/></radialGradient>`;
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#3A1A22"/><rect x="-600" y="700" width="3200" height="900" fill="#24101A"/>`;
    s += `<ellipse cx="880" cy="300" rx="360" ry="520" fill="url(#${idf}o)"/>` + [180, 1580].map((x) => `<ellipse cx="${x}" cy="380" rx="150" ry="520" fill="url(#${idf}c)"/>`).join('');
    s += [[300, 380, 0.22], [1620, 380, 0.14]].map(([x, y, op]) => `<ellipse cx="${x}" cy="${y}" rx="190" ry="300" fill="url(#jzGlowW)" opacity="${op}"/>`).join('');
    s += [[470, 520], [1450, 520], [1180, 640]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${70 + i * 10}" fill="url(#jzGlow)" opacity="${r3(0.5 + 0.08 * Math.sin(t * 6 + i))}"/>`).join('');
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#120A12" opacity="0.3"/>`;
    s += `<circle cx="420" cy="420" r="900" fill="url(#jzGlow)" opacity="${r3(0.35 + 0.25 * vira)}"/>`;
    const S = 2.45;
    s += fig({ x: 880, y: 500 + 398 * S, s: S, c: JEZ, t, crown: true, noShadow: true, bob: Math.sin(t * 2) * 2, hx: lerp(-34, 0, vira), hy: lerp(6, 0, vira), tilt: lerp(-8, 2, vira),
      face: { liner: [1, 1], look: [lerp(-1, 0.04, vira), lerp(0.1, -0.02, vira)], lid: lerp(0.15, 0.42, vira), smirk: lerp(0, 1, vira), curve: lerp(-0.05, 0.4, vira), brow: [[lerp(0, 0.2, vira), 0.1], [lerp(0, -0.4, vira), lerp(0.1, 0.7, vira)]], blink: t > tJ - 0.3 ? 0 : piscar(t, 2.4), glint: Math.sin(prog(t, tJ - 0.05, tJ + 0.55) * PI), ear: Math.sin(t * 3) * 3 },
      armL: { to: [-110, -150] }, armR: { to: [110, -150] } }).tudo;
    // a sombra do lado direito do rosto, que sai quando ela vira
    const id = 'b1s' + (UID++);
    s += `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0.42" stop-color="#0A0408" stop-opacity="0"/><stop offset="0.62" stop-color="#0A0408" stop-opacity="0.78"/></linearGradient><rect x="-600" y="-500" width="3200" height="2200" fill="url(#${id})" opacity="${r3(lerp(1, 0.4, vira))}"/>`;
    if (bate > 0) s += `<circle cx="880" cy="${f1(500 - 176 * S)}" r="${f1(200 + 300 * prog(t, tJ, tJ + 0.6))}" fill="url(#jzGlowW)" opacity="${r3(0.6 * (1 - prog(t, tJ, tJ + 0.6)))}"/>`;
    const [tx, ty] = tremor(t, tJ, 8, 0.3);
    return out(cam(s, 900, 520, 1.0 + 0.03 * prog(t, a, b) + 0.025 * bate, tx, ty), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 7. Sidom à beira-mar; o casamento
  // Etbaal no trono, a jovem Jezabel ao lado; em "de fora de Israel" a câmera corre para o porto e os navios.
  function navio(x, y, s, t, cor = '#7A563B', vela = '#EFE6D8') {
    const bob = Math.sin(t * 1.7 + x) * 4, rock = Math.sin(t * 1.3 + x) * 1.6;
    const v = `<path d="M -200 -470 Q -40 -500 120 -470 Q 150 -320 110 -170 Q -40 -150 -190 -170 Q -230 -320 -200 -470 Z" fill="${vela}" ${stk(7)}/><path d="M -196 -380 Q -40 -400 128 -380 M -206 -270 Q -40 -290 128 -270" stroke="#B4472C" stroke-width="18" fill="none"/><path d="M -40 -520 L 40 -540 L -40 -560 Z" fill="#8E2F45" ${stk(5)}/>`;
    return barco(x, y, s, { mast: true, t, fill: cor }) + `<g transform="translate(${f1(x)} ${f1(y + bob)}) rotate(${f1(rock)}) scale(${r3(s)})">${v}</g>`;
  }
  function scSidom(t) {
    const a = at(7), b = T78, tF = wordTime(7, 'foreign') - 0.2;
    let s = ceu('dia', t) + `<path d="M 1500 612 Q 1800 540 2100 560 Q 2300 570 2500 612 Z" fill="#B9A27A" ${stk(5)}/>`;
    for (let i = 0; i < 6; i++) s += rect(1720 + i * 70, 560 - (i % 3) * 22, 52, 40 + (i % 3) * 22, '#E8D9BC', stk(4));
    s += mar(t, 610, 'day') + passaros(t, 5, 180, 17, '#5A5A60');
    s += navio(1350, 740, 0.42, t) + navio(1760, 690, 0.3, t + 2, '#6B4A33') + navio(980, 660, 0.2, t + 4);
    // o terraço: balaustrada, piso e duas colunas nas bordas
    s += rect(-560, 790, 3040, 26, '#E8DFD0', stk(5));
    for (let i = 0; i < 32; i++) s += `<path d="M ${-540 + i * 96} 816 Q ${-560 + i * 96} 840 ${-540 + i * 96} 868 L ${-500 + i * 96} 868 Q ${-480 + i * 96} 840 ${-500 + i * 96} 816 Z" fill="#E8DFD0" ${stk(4)}/>`;
    s += rect(-560, 868, 3040, 700, '#E2D6C2') + `<line x1="-560" y1="868" x2="2480" y2="868" ${stk(6)}/>`;
    for (let i = -8; i <= 10; i++) s += `<line x1="${960 + i * 200}" y1="868" x2="${960 + i * 520}" y2="1480" stroke="#C9BBA6" stroke-width="4"/>`;
    [40, 2200].forEach((x) => { s += `<rect x="${x - 70}" y="-500" width="140" height="1380" fill="#EFE6D8" ${stk(7)}/><rect x="${x + 20}" y="-496" width="46" height="1372" fill="#000" opacity="0.08"/><rect x="${x - 90}" y="850" width="180" height="40" rx="8" fill="#D9CDB8" ${stk(6)}/>`; });
    // o trono de Etbaal
    const TX = 560;
    s += `<path d="M ${TX - 190} 930 L ${TX + 190} 930 L ${TX + 170} 890 L ${TX - 170} 890 Z" fill="#8A6642" ${stk(6)}/>`;
    s += `<path d="M ${TX - 120} 890 L ${TX - 120} 420 C ${TX - 120} 330 ${TX + 120} 330 ${TX + 120} 420 L ${TX + 120} 890 Z" fill="url(#jzGold)" ${stk(7)}/><path d="M ${TX - 90} 890 L ${TX - 90} 440 C ${TX - 90} 370 ${TX + 90} 370 ${TX + 90} 440 L ${TX + 90} 890 Z" fill="#5A2E6B" ${stk(5)}/>`;
    s += [-1, 1].map((sd) => `<rect x="${TX + sd * 140 - 30}" y="730" width="60" height="160" rx="12" fill="url(#jzGold)" ${stk(6)}/><circle cx="${TX + sd * 140}" cy="730" r="32" fill="url(#jzGold)" ${stk(6)}/>`).join('');
    const olhaMar = E.inOut(prog(t, tF - 0.4, tF + 0.1));
    s += fig({ x: TX, y: 905, s: 0.92, c: ETBAAL, t, bob: Math.sin(t * 1.8) * 2, tilt: 3 * olhaMar,
      face: { look: [lerp(0.6, 0.9, olhaMar), lerp(0, -0.1, olhaMar)], lid: 0.3, curve: 0.25, blink: piscar(t, 0.3), brow: [[0.1, 0.1], [0.1, 0.1]] },
      armL: { to: [-150, -200], hand: 'fist', prop: (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 100)}" x2="${f1(x)}" y2="${f1(y - 260)}" ${stk(13)}/><line x1="${f1(x)}" y1="${f1(y + 100)}" x2="${f1(x)}" y2="${f1(y - 260)}" stroke="#E4B750" stroke-width="7"/><circle cx="${f1(x)}" cy="${f1(y - 270)}" r="20" fill="url(#jzGold)" ${stk(4)}/>`, propBack: true },
      armR: { to: [lerp(120, 200, olhaMar), lerp(-150, -300, olhaMar)], hand: olhaMar > 0.4 ? 'open' : 'mitt', front: true } }).tudo;
    s += fig({ x: 830, y: 915, s: 0.86, c: JEZ, t, crown: false, bob: Math.sin(t * 2.1) * 2, tilt: -3 + 5 * olhaMar,
      face: { look: [lerp(-0.6, 0.9, olhaMar), lerp(0, -0.1, olhaMar)], curve: 0.3, smirk: 0.4, lid: 0.15, blink: piscar(t, 1.5), liner: [0.7, 0.7], ear: Math.sin(t * 2) * 4 },
      armL: { to: [-100, -150] }, armR: { to: [100, -150] } }).tudo;
    const p = E.inOut(prog(t, wordTime(7, 'king') + 0.1, b));
    return out(olhar(s, lerp(720, 1360, p), lerp(600, 560, p), lerp(1.18, 1.04, p)), { vig: 0.8 });
  }
  const T78 = pw(7, 'And', -0.12);                                // corte para o casamento: "E se casou"
  function scCasamento(t) {
    const a = T78, b = at(8), tA = wordTime(7, 'Ahab') - 0.1;
    let s = ceu('dia', t);
    s += muro(-560, 250, 2480, 790, MURO, 33, 80) + `<path d="M -560 250 L 2480 250" ${stk(6)}/>`;
    for (let i = 0; i < 18; i++) s += rect(-540 + i * 170, 196, 96, 58, MURO.base, stk(6));
    s += bandeira(330, 300, 160, t, '#8E2F45') + bandeira(1560, 300, 160, t + 1, '#8E2F45') + palmeira(140, 800, 0.75, t) + palmeira(1800, 800, 0.8, t + 2);
    s += rect(-560, 790, 3040, 760, '#E2CBB0') + `<line x1="-560" y1="790" x2="2480" y2="790" ${stk(6)}/>`;
    // os convidados dos dois lados, jogando pétalas
    const joga = (i, tt) => 0.3 + 0.3 * Math.sin(tt * 4 + i * 1.3);        // bracos do figP: 0 = erguidos, 1 = baixos
    for (let i = 0; i < 7; i++) { const xl = 120 + i * 70, xr = 1800 - i * 70, y = 900 + (i % 2) * 26; s += figP(xl, y, 0.72, POVO(i), t, { bracos: joga(i, t), olhar: 0.9, bob: Math.sin(t * 5 + i) * 3 }) + figP(xr, y, 0.72, POVO(i + 7), t, { bracos: joga(i + 3, t), olhar: -0.9, bob: Math.sin(t * 5 + i + 1) * 3, flip: true }); }
    // o dossel
    const dos = `<path d="M 640 300 L 1280 300 L 1300 372 ${Array.from({ length: 8 }, (_, k) => `Q ${1300 - k * 82.5 - 41} 410 ${1300 - (k + 1) * 82.5} 372`).join(' ')} Z" fill="#4B3A6B" ${stk(6)}/><path d="M 620 300 L 1300 300" ${stk(10)}/>` + Array.from({ length: 9 }, (_, k) => `<circle cx="${620 + k * 85}" cy="${f1(392 + Math.sin(t * 3 + k) * 3)}" r="9" fill="url(#jzGold)" ${stk(3)}/>`).join('');
    const postes = [660, 1260].map((x) => `<line x1="${x}" y1="960" x2="${x}" y2="300" ${stk(17)}/><line x1="${x}" y1="960" x2="${x}" y2="300" stroke="#C9A77E" stroke-width="9" stroke-linecap="round"/>`).join('');
    s += postes + dos;
    // o casal de mãos dadas; em "Acabe" ele sorri bobo para nós, ela sorri de canto
    const vira = E.inOut(prog(t, tA, tA + 0.3)), olham = E.inOut(prog(t, a + 0.2, a + 0.6));
    const AK = { x: 850, y: 930, s: 0.95 }, JZ = { x: 1080, y: 930, s: 0.92 };
    const mao = [966, 760];
    s += fig({ ...AK, c: ACABE, t, bob: Math.sin(t * 2.4) * 2, tilt: lerp(lerp(0, 5, olham), -2, vira),
      face: { look: [lerp(lerp(0, 0.9, olham), 0, vira), lerp(0, 0.05, vira)], curve: lerp(0.4, 0.7, vira), eyes: vira > 0.6 ? 'feliz' : null, open: vira > 0.6 ? 0.3 : 0, mw: 30, blink: piscar(t, 0.8), brow: [[-0.2, 0.4], [-0.2, 0.4]] },
      armL: { to: [-110, -150] }, armR: { to: local(AK, mao[0], mao[1]), hand: 'mitt', front: true } }).tudo;
    s += fig({ ...JZ, c: JEZ, t, crown: true, bob: Math.sin(t * 2.2) * 2, tilt: lerp(-4, 2, vira),
      face: { liner: [1, 1], look: [lerp(lerp(0, -0.9, olham), 0.1, vira), 0], lid: lerp(0.2, 0.42, vira), smirk: lerp(0.3, 1, vira), curve: lerp(0.3, 0.4, vira), blink: piscar(t, 2.0), brow: [[0, 0.1], [lerp(0, -0.35, vira), lerp(0.1, 0.55, vira)]], ear: Math.sin(t * 2) * 5 },
      armL: { to: local(JZ, mao[0] + 10, mao[1] + 4), hand: 'mitt' }, armR: { to: [110, -150] } }).tudo;
    // as pétalas caindo
    const r = rng(61);
    for (let i = 0; i < 70; i++) { const x0 = 300 + r() * 1320, sp = 160 + r() * 120, ph = r(), y = ((ph * 1300 + t * sp) % 1300) - 200, x = x0 + Math.sin(t * 2 + i) * 40, a2 = t * 120 + i * 40; s += `<ellipse cx="0" cy="0" rx="11" ry="6" fill="${['#F2B8C6', '#FFFFFF', '#E4B750', '#F7CFD8'][i % 4]}" ${stk(2)} transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a2)})"/>`; }
    return out(cam(s, 960, 570, 1.04 + 0.06 * prog(t, a, b)), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 8. "E Acabe passou a adorar outro deus: Baal."
  // No templo de Baal (1 Kings 16:32), Acabe se ajoelha e se curva diante do altar com fumaça; em "outro deus" a câmera
  // sobe pela coluna sagrada de Baal (2 Kings 3:2), alta, sem rosto, e no "Baal" a luz do fogo acende o disco gravado no alto.
  // a coluna sagrada de Baal (2 Kings 3:2): pedra alta, sem rosto, com o disco e os chifres gravados no alto.
  // brilho (0 a 1): a luz do fogo acende a gravura no "Baal"
  function colunaBaal(x, base, s, t, brilho) {
    const P = '#8A7A6A', Pd = '#6E6052';
    let g = `<rect x="-210" y="-80" width="420" height="80" fill="${Pd}" ${stk(7)}/><rect x="-165" y="-150" width="330" height="74" fill="${P}" ${stk(7)}/>`;
    g += `<path d="M -112 -150 L -92 -880 Q 0 -1000 92 -880 L 112 -150 Z" fill="${P}" ${stk(8)}/><path d="M 30 -150 L 40 -900 Q 70 -880 92 -880 L 112 -150 Z" fill="#000" opacity="0.16"/>`;
    g += `<path d="M -112 -150 L -92 -880 Q 0 -1000 92 -880 L 112 -150 Z" fill="url(#jzShBody)"/>`;
    // faixas gravadas e marcas de fuligem do altar
    g += [-330, -360, -600, -630].map((y) => `<path d="M ${f1(-108 + (y + 150) * -0.027)} ${y} L ${f1(108 - (y + 150) * -0.027)} ${y}" stroke="${Pd}" stroke-width="6"/>`).join('');
    g += [-80, -40, 0, 40, 80].map((k) => `<path d="M ${k - 14} -480 l 14 -24 l 14 24" fill="none" stroke="${Pd}" stroke-width="5"/>`).join('');
    g += `<path d="M -90 -150 Q -60 -260 -86 -420 M 70 -150 Q 50 -230 80 -330" stroke="#3A2E28" stroke-width="22" fill="none" opacity="0.18" stroke-linecap="round"/>`;
    // o disco com os dois chifres, em relevo; a luz do fogo acende a gravura
    const k = clamp(brilho), cor = k > 0.05 ? '#FF9A4A' : Pd;
    if (k > 0.02) g += `<circle cx="0" cy="-790" r="${f1(150 + 60 * k)}" fill="url(#jzGlow)" opacity="${r3(0.85 * k)}"/>`;
    g += `<path d="M -66 -800 C -120 -830 -120 -900 -84 -930 C -96 -880 -80 -848 -40 -826 Z M 66 -800 C 120 -830 120 -900 84 -930 C 96 -880 80 -848 40 -826 Z" fill="#A89888" stroke="${cor}" stroke-width="5"/>`;
    g += `<circle cx="0" cy="-790" r="52" fill="#A89888" stroke="${cor}" stroke-width="6"/><circle cx="0" cy="-790" r="30" fill="none" stroke="${cor}" stroke-width="4"/>`;
    if (k > 0.05) g += `<circle cx="0" cy="-790" r="52" fill="#FFB86A" opacity="${r3(0.45 * k)}"/>`;
    return G(x, base, s, g);
  }
  function scBaal(t) {
    const a = at(8), b = at(9), tO = wordTime(8, 'another') - 0.1, tB = wordTime(8, 'Baal'), tAd = wordTime(8, 'worshiping') - 0.15;
    const TPL = { base: '#4A2C26', line: '#2E1A16' };
    let s = rect(-560, -500, 3040, 2200, '#3A2220') + muro(-560, -500, 2480, 800, TPL, 27, 96);
    [180, 1740].forEach((x) => { s += `<rect x="${x - 70}" y="-500" width="140" height="1320" fill="#6A4A3A" ${stk(7)}/><rect x="${x + 20}" y="-496" width="46" height="1310" fill="#000" opacity="0.2"/>`; });
    s += cortina(-120, -420, 220, 1240, t, '#7A2A2A') + cortina(1860, -420, 220, 1240, t + 1, '#7A2A2A', -1);
    s += rect(-560, 800, 3040, 760, '#2E1A18') + `<line x1="-560" y1="800" x2="2480" y2="800" ${stk(6)}/>`;
    for (let i = -6; i <= 8; i++) s += `<line x1="${1000 + i * 180}" y1="800" x2="${1000 + i * 520}" y2="1480" stroke="#1E100E" stroke-width="4" opacity="0.6"/>`;
    // braseiros dos dois lados da coluna
    [[760, 820], [1540, 820]].forEach(([x, y], k) => { s += `<path d="M ${x - 60} ${y - 120} L ${x + 60} ${y - 120} L ${x + 30} ${y - 60} L ${x - 30} ${y - 60} Z" fill="url(#jzBronze)" ${stk(5)}/><rect x="${x - 10}" y="${y - 62}" width="20" height="62" fill="url(#jzBronze)" ${stk(4)}/>` + flames(x, y - 120, 0.55, t, k + 3); });
    const olhos = E.out(prog(t, tB - 0.1, tB + 0.25));
    s += `<circle cx="1150" cy="300" r="900" fill="url(#jzGlow)" opacity="${r3(0.25 + 0.2 * olhos)}"/>`;
    s += colunaBaal(1150, 790, 0.86, t, olhos);
    s += `<ellipse cx="1150" cy="330" rx="330" ry="520" fill="url(#jzGlow)" opacity="${r3(0.22 + 0.25 * olhos)}"/>`;
    // o altar com fogo e fumaça
    s += `<rect x="1000" y="700" width="300" height="130" fill="#6E5E52" ${stk(7)}/><rect x="980" y="684" width="340" height="30" rx="6" fill="#7E6E60" ${stk(6)}/>` + `<g opacity="0.45">${smoke(1150, 680, t, 5, 5, 0.35, '#B8A8A0')}</g>` + flames(1150, 690, 1.0, t, 7);
    // Jezabel atrás, satisfeita, de braços cruzados
    const assente = Math.sin(prog(t, tAd, tAd + 0.7) * PI) * 8;
    s += fig({ x: 400, y: 900, s: 0.82, c: JEZ, t, crown: true, bob: Math.sin(t * 2) * 2, hy: assente, tilt: 3,
      face: { liner: [1, 1], lid: 0.42, smirk: 1, curve: 0.4, look: [0.9, -0.15], blink: piscar(t, 0.4), brow: [[0.2, 0.1], [-0.35, 0.55]] },
      armL: { to: [70, -196], front: true }, armR: { to: [-70, -206], front: true } }).tudo;
    // Acabe entra e se curva diante do altar, com as mãos abertas
    const anda = kf(t, [[a, 0], [tAd - 0.2, 1, E.out]]), ajoelha = E.inOut(prog(t, tAd - 0.15, tAd + 0.2)), curva = E.inOut(prog(t, tAd + 0.1, tAd + 0.55)), andando = anda < 0.97;
    const AK = { x: lerp(560, 850, anda), y: 905 + 92 * ajoelha, s: 0.86 };
    const fA = fig({ ...AK, c: ACABE, t, walk: andando ? t * 9 : null, lean: 26 * curva, tilt: 12 * curva, hy: 10 * curva, noShadow: true,
      face: { look: [0.8, lerp(0, 0.5, curva)], lid: 0.45 * curva, curve: 0.1, blink: piscar(t, 1.3), brow: [[-0.2, 0.3], [-0.2, 0.3]] },
      armL: { to: [lerp(-108, -40, curva), lerp(-150, -120, curva)], hand: curva > 0.5 ? 'open' : 'mitt' }, armR: { to: [lerp(108, 212, curva), lerp(-150, -404, curva)], hand: curva > 0.5 ? 'open' : 'mitt', front: true } });
    s += `<ellipse cx="${f1(AK.x + 30 * curva)}" cy="908" rx="140" ry="20" fill="#000" opacity="0.3"/>` + (ajoelha > 0.5 ? `<path d="M ${f1(AK.x - 120)} 912 Q ${f1(AK.x)} 860 ${f1(AK.x + 140)} 912 Z" fill="${ACABE.robe}" ${stk(6)}/>` : '');
    s += fA.tras + (ajoelha > 0.5 ? '' : fA.pes) + fA.corpo + fA.ombros + fA.cabeca + fA.bracoL + fA.bracoR;
    s += escuro(1150, 450, 1250, 0.5, '#100608');
    const sobe = E.inOut(prog(t, tO, tB + 0.2));
    const [tx, ty] = tremor(t, tB, 12, 0.4);
    return out(olhar(s, lerp(860, 1080, sobe), lerp(650, 390, sobe), lerp(1.38, 1.0, sobe), tx, ty), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 9. "...pressionado pela mulher."
  // Acabe no trono; Jezabel chega, cochicha no ouvido dele com a mão em concha; depois põe a mão no ombro dele e
  // empurra; ele afunda e assente como quem não tem escolha. A coroa entorta; ela endireita.
  const T9 = wt(9, 'evil') - 0.2;
  function cochicho(t) {
    const a = at(9), tV = wordTime(9, 'sold'), tR = wordTime(9, 'evil') - 0.3, tPr = wordTime(9, 'incited'), tMu = wordTime(9, 'wife');
    let s = salaoW(t, { janelas: 'tarde' });
    const chega = kf(t, [[a, 0], [a + 0.55, 1, E.out]]), inclina = E.inOut(prog(t, a + 0.4, a + 0.8));
    const empurra = E.inOut(prog(t, tR, tR + 0.35)), nod = prog(t, tPr - 0.05, tMu + 0.35), sim = Math.sin(nod * PI * 2) * (nod > 0 && nod < 1 ? 1 : 0);
    const arruma = 0, tap = t > tMu + 0.3 ? Math.max(0, Math.sin((t - tMu - 0.3) * 18)) * (1 - prog(t, tMu + 0.3, tMu + 0.95)) : 0;
    const AK = { x: 930, y: 880, s: 0.95, bob: Math.sin(t * 2) * 1.5 + 18 * empurra };
    const torta = lerp(0, -14, empurra) * (1 - arruma);
    const fA = fig({ ...AK, c: ACABE, t, squash: 0.03 * empurra, hy: 8 * empurra + 16 * sim, tilt: 2 + 6 * sim - 3 * inclina,
      face: { look: [lerp(0.1, 0.85, inclina), lerp(0, 0.1, inclina) + 0.25 * empurra + 0.3 * Math.max(0, sim)], wide: t > tV && t < tR ? 0.35 : 0, lid: 0.2 * empurra, curve: nod > 0 ? 0.3 : lerp(-0.1, -0.2, empurra), brow: [[-0.5, 0.6], [-0.5, 0.6]], blink: piscar(t, 0.3), sweat: t > tV, crownRot: torta, crownDy: -3 * empurra },
      armL: { to: [-150, -176], hand: 'mitt' }, armR: { to: [150, -176], hand: 'mitt' } });
    // Jezabel (à direita), inclinada até o ouvido dele
    const JZ = { x: lerp(1500, 1270, chega), y: 885, s: 0.93, lean: -15 * inclina, bob: Math.sin(t * 2.2) * 2 };
    const cochichando = t > a + 0.75 && t < tR;
    const ombro = [AK.x + 112 * AK.s, AK.y - 262 * AK.s + AK.bob];
    const mE = empurra > 0 || t > tR ? { to: local(JZ, ombro[0], ombro[1] - 14 * tap), hand: 'open', front: true, l1: 100, l2: 98 } : { to: [-100, -150] };
    const mD = cochichando ? { to: [62, -332], hand: 'open', front: true } : { to: [110, -150] };
    const fJ = fig({ ...JZ, c: JEZ, t, crown: true, walk: chega < 0.97 ? t * 9 : null, hx: -10 * inclina, hy: cochichando ? Math.abs(Math.sin(t * 9)) * 4 : 0, tilt: -8 * inclina,
      face: { liner: [1, 1], lid: 0.45, smirk: 1, curve: 0.35, look: [lerp(-0.4, -0.9, inclina), 0.2], blink: piscar(t, 2.6), brow: [[0.2, 0.1], [-0.35, 0.6]], mouth: cochichando ? 'o' : null, open: 0, ear: Math.sin(t * 3) * 4 },
      armL: mE, armR: mD });
    s += fA.tudo + fJ.tras + fJ.pes + fJ.corpo + fJ.ombros + fJ.cabeca + fJ.bracoR + fJ.bracoL;
    return s;
  }
  function scCochicho(t) { return out(cam(cochicho(t), 1060, 560, 1.18 + 0.06 * prog(t, at(9), T9)), { vig: 0.9 }); }
  function scEmpurra(t) { return out(cam(cochicho(t), 1050, 520, 1.75 + 0.08 * prog(t, T9, LIMITES[1])), { vig: 1.0 }); }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[0], b: T01, f: scChegam, ref: '2 Kings 9:35', cut: true, dark: true },
    { a: T01, b: at(1), f: scRostos, ref: null, cut: true, dark: true },
    { a: at(1), b: at(2), f: scSalao, ref: '2 Kings 9:36', cut: true, dark: true },
    { a: at(2), b: T23, f: scJeuResponde, ref: null, cut: true, dark: true },
    { a: T23, b: at(3), f: scProfeta, ref: '1 Kings 21:23', cut: true, dark: true },
    { a: at(3), b: T36, f: scGiesta, ref: '1 Kings 19:4', cut: true, dark: true },
    { a: T36, b: at(4), f: scNabote, ref: '1 Kings 21:3', cut: true, dark: true },
    { a: at(4), b: at(5), f: scTrono, ref: null, cut: true, dark: true },
    { a: at(5), b: T56, f: scMercado, ref: null, cut: true },
    { a: T56, b: at(6), f: scVendedor, ref: null, cut: true },
    { a: at(6), b: at(7), f: scJezabel, ref: null, cut: true, dark: true },
    { a: at(7), b: T78, f: scSidom, ref: '1 Kings 16:31', cut: true },
    { a: T78, b: at(8), f: scCasamento, ref: null, cut: true },
    { a: at(8), b: at(9), f: scBaal, ref: '1 Kings 16:32', cut: true, dark: true },
    { a: at(9), b: T9, f: scCochicho, ref: '1 Kings 21:25', cut: true, dark: true },
    { a: T9, b: LIMITES[1], f: scEmpurra, ref: null, cut: true, dark: true },
    // no curto recortado (layout foco) o gancho vem do corte.json, porque este, em 16:9, sai cortado na janela vertical
  ].map((c) => (c.a < fim(0) + 0.35 && !(typeof FOCO !== 'undefined' && FOCO) ? { ...c, f: (t) => { const r = c.f(t); return { svg: r.svg + ganchoTxt(t, 'WHY COULD NO ONE|BURY JEZEBEL?'), html: r.html || '' }; } } : c));
  // efeitos no instante da animação: [t, nome, volume, duração (ambiente)]
  const som = [
    [0, 'abertura', 0.7], [0, 'grilos', 0.45, 5.6], [0.1, 'tocha', 0.5, 5.4], [0.3, 'passos_terra', 0.55], [1.0, 'rosnado', 0.2],
    [pw(0, 'skull', -0.02), 'tambor', 0.55], [pw(0, 'hands', 0.12), 'pano', 0.45],
    [at(1) + 0.05, 'corrida', 0.5], [at(1) + 0.38, 'comer', 0.4],
    [T23, 'whoosh2', 0.5], [wt(2, 'More') - 0.12, 'vento_a', 0.45, 2.2], [wt(2, 'More'), 'folhas', 0.4],
    [at(3), 'vento_a', 0.4, 3.0], [pw(3, 'die', 0.33), 'baque', 0.18],
    [T36, 'passaros', 0.3, 2.9], [T36 + 0.6, 'moedas', 0.45],
    [at(4) + 0.15, 'sino_grave', 0.3],
    [at(5), 'multidao', 0.4, 5.0], [at(5) + 0.3, 'passos_b', 0.4], [TK, 'baque', 0.6],
    [pw(6, 'Jezebel', -1.42), 'sugada', 0.45], [pw(6, 'Jezebel', -0.02), 'slam', 0.75],
    [at(7), 'passaros', 0.35, 2.9], [at(7), 'brisa', 0.3, 2.9], [T78, 'multidao', 0.35, 2.8],
    [at(8), 'fogo', 0.45, 3.6], [pw(8, 'Baal', -0.02), 'tambor', 0.75],
    [at(9) + 0.05, 'passos_b', 0.35], [pw(9, 'evil', -0.3), 'pano', 0.45], [pw(9, 'wife', 0.35), 'pano', 0.25],
  ];
  return { cenas, som };
})();
