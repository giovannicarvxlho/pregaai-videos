// Bloco 12: "E Deus continuou vendo." (parte 12 do roteiro, frases 104 a 108; Gênesis 21:14-19).
// O amanhecer; Hagar mandada embora com o menino e a vasilha; a água acaba; o menino debaixo do arbusto, ela longe,
// sentada, chorando; a luz do céu sobre o menino; "O que a aflige, Hagar?"; Deus lhe abre os olhos e ela vê a fonte.
// As peças de Hagar (lágrimas, barriga, figH, sitH) são as mesmas do bloco 11, repetidas aqui porque cada bloco é fechado.
const BLOCO_12 = (() => {
  // ================================================================ utilidades
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const F = (o) => fig(o).tudo;
  // câmera por chaves: [[t, cx, cy, z, curva], ...] -> [cx, cy, z]
  const cmv = (t, K) => [1, 2, 3].map((j) => kf(t, K.map((k) => [k[0], k[j], k[4]])));
  // o mesmo transform que o fig usa para o corpo (pés em (0, 0)) e para a cabeça (centro em (0, 0))
  function noCorpo(o, inner) {
    const s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), sq = o.squash || 0, lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})">${inner}</g></g>`;
  }
  const naCabeca = (o, inner) => noCorpo(o, `<g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g>`);
  // lágrimas (o boneco não tem): o olho molhado e um fio que escorre pela bochecha, com uma gota descendo. k: 0 a 1
  function lagrimas(o, k, t) {
    if (k <= 0.01) return '';
    const f = o.face || {}, lk = f.look || [0, 0], lx = lk[0] * 13, ly = lk[1] * 9, ey = -4 + (f.faceDy || 0) + ly;
    let g = '';
    [-1, 1].forEach((sx, i) => {
      const ex = sx * 37 + lx, Lc = 34 + 46 * k;
      g += `<path d="M ${f1(ex - 13)} ${f1(ey + 13)} Q ${f1(ex)} ${f1(ey + 20)} ${f1(ex + 13)} ${f1(ey + 13)}" fill="none" stroke="#DDF2FF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.85 * k)}"/>`;
      g += `<path d="M ${f1(ex + sx * 6)} ${f1(ey + 16)} q ${sx * 7} ${f1(Lc * 0.5)} ${sx * 3} ${f1(Lc)}" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round" opacity="${r3(0.35 * k)}"/>` +
        `<path d="M ${f1(ex + sx * 6)} ${f1(ey + 16)} q ${sx * 7} ${f1(Lc * 0.5)} ${sx * 3} ${f1(Lc)}" fill="none" stroke="#BFE6FF" stroke-width="6" stroke-linecap="round" opacity="${r3(0.9 * k)}"/>`;
      const p = (t * 0.75 + i * 0.47) % 1, gx = ex + sx * (6 + 6 * p), gy = ey + 18 + p * (Lc + 16);
      g += `<path d="M ${f1(gx)} ${f1(gy - 13)} C ${f1(gx - 9)} ${f1(gy - 1)} ${f1(gx - 9)} ${f1(gy + 8)} ${f1(gx)} ${f1(gy + 8)} C ${f1(gx + 9)} ${f1(gy + 8)} ${f1(gx + 9)} ${f1(gy - 1)} ${f1(gx)} ${f1(gy - 13)} Z" fill="#BFE6FF" ${stk(3)} opacity="${r3(k * (1 - 0.7 * p))}"/>`;
    });
    return naCabeca(o, g);
  }
  // a barriga de grávida (Gn 16:4), no espaço do corpo: a túnica mais redonda embaixo da faixa
  function barriga(c, k) {
    if (k <= 0.01) return '';
    const rx = lerp(98, 126, k), ry = lerp(62, 86, k);
    return `<ellipse cx="0" cy="-124" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c.robe}" ${stk(6)}/>` +
      `<path d="M -70 -150 Q -30 -${f1(170 + 12 * k)} 34 -176" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.22"/>` +
      `<path d="M -118 -204 Q 0 -218 118 -204 L 116 -182 Q 0 -196 -116 -182 Z" fill="${c.sash}" ${stk(4)}/>`;
  }
  // o bebê enrolado no pano (Gn 16:15), no espaço do corpo (centro em (0, 0))
  const bebe = () => `<g transform="rotate(-12)"><ellipse cx="6" cy="0" rx="80" ry="40" fill="#EFE6D6" ${stk(6)}/>` +
    `<path d="M -20 -32 Q 10 -6 -2 34 M 30 -34 Q 50 0 40 36" fill="none" stroke="#C9BCA4" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-56" cy="-16" r="31" fill="${ISMAEL.skin}" ${stk(5)}/><path d="M -70 -18 q 5 -4 10 0 M -52 -18 q 5 -4 10 0" stroke="${C.d1}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
  // Hagar de pé, com as peças a mais: ex.barriga (0 a 1), ex.lagrimas (0 a 1), ex.colo (svg no espaço do corpo, entre o
  // corpo e os braços da frente)
  function figH(o, ex = {}) {
    const L = fig(o), bk = (a) => a && a.back, fr = (a) => a && a.front;
    return L.sombra + L.tras + L.pes + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + L.corpo + (ex.barriga ? noCorpo(o, barriga(o.c, ex.barriga)) : '') +
      (!bk(o.armL) && !fr(o.armL) ? L.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? L.bracoR : '') + L.ombros + L.cabeca +
      (ex.lagrimas ? lagrimas(o, ex.lagrimas, o.t || 0) : '') + (ex.colo ? noCorpo(o, ex.colo) : '') + (fr(o.armL) ? L.bracoL : '') + (fr(o.armR) ? L.bracoR : '');
  }
  // sentada no chão (sentado do comum), com lágrimas
  function sitH(o, ex = {}) {
    const S = sentado(o), oF = { ...o, y: o.y + 140 * (o.s || 1) * (o.k ?? 1) };
    return S.sombra + S.corpo + S.cabeca + (ex.lagrimas ? lagrimas(oF, ex.lagrimas, o.t || 0) : '') + S.joelhos + S.bracoL + S.bracoR;
  }
  // rostos de Hagar
  const triste = (t, seed, o = {}) => ({ blink: piscar(t, seed), brow: [[-0.55, 0.35], [-0.55, 0.35]], curve: -0.35, lid: 0.3, look: [0.2, 0.65], mw: 22, ...o });
  const calma = (t, seed, o = {}) => ({ blink: piscar(t, seed), brow: [[-0.15, 0.2], [-0.15, 0.2]], curve: 0.25, mw: 22, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.8 * k, 0.1], [0.8 * k, 0.1]], curve: -0.5 * k, lid: 0.12, ...o });
  // cenário do tempo de Abrão: o deserto à tarde, com a tenda
  const tarde = (t, o = {}) => deserto(t, { hora: 'tarde', y: o.y ?? 600, seed: o.seed ?? 71, solX: o.solX ?? 1700, solY: o.solY ?? 330, tufos: o.tufos ?? true, pedras: o.pedras ?? true });

  // ================================================================ tempos
  const tMenino105 = pw(105, 'boy'), tA105 = pw(105, 'water'), tAcabou = pw(105, 'ran');
  const tPorque106 = pw(106, 'because'), tNao106 = pw(106, 'cannot'), tMorrer = pw(106, 'die'), tComecou = pw(106, 'began'), tChorar = pw(106, 'cry');
  const tChoro107 = pw(107, 'voice'), tE107 = pw(107, 'and'), tAnjo107 = pw(107, 'angel'), tAflige = pw(107, 'wrong'), tHag107 = pw(107, 'hagar'), tMedo = pw(107, 'afraid');
  const tAbriu = pw(108, 'opened'), tE108 = pw(108, 'and'), tViu = pw(108, 'saw'), tFonte = pw(108, 'well');
  const tAcaba0 = tA105 - 0.3; // a cena da vasilha começa um pouco antes de "A água acabou"
  const quente = (t, o = {}) => deserto(t, { hora: 'dia', y: o.y ?? 600, seed: o.seed ?? 121, mont: false, solX: o.solX ?? 1500, solY: o.solY ?? 150, tufos: true, pedras: true });
  // rosto de choro: k de 0 a 1
  const choro = (t, k, o = {}) => ({ blink: lerp(piscar(t, 3), 0.85, k), brow: [[-0.6 - 0.35 * k, 0.4 + 0.25 * k], [-0.6 - 0.35 * k, 0.4 + 0.25 * k]], curve: lerp(-0.35, -0.75, k),
    open: k * (0.18 + 0.12 * Math.abs(Math.sin(t * 5))), lid: 0.25, mw: 24, ...o });

  // ================================================================ 104: "E Deus continuou vendo."
  // o amanhecer no deserto, a luz que desce do céu; a câmera desce até a tenda pequena lá embaixo
  function scVendo(t) {
    const t0 = LIMITES[11];
    let s = deserto(t, { hora: 'aurora', y: 640, seed: 131, solX: 1380, solY: 560 });
    s += raiosLuz(t, 960, -400, 0.7, 0.7, 9, 1500) + brilho(960, -150, 800, 0.5, 'jzGlowW');
    s += tenda(1040, 830, 0.42, t, { luz: 0.35 });
    s += sil(F({ x: 1240, y: 840, s: 0.26, c: HAGAR, t, face: {} }), { op: 0.9 }) + sil(F({ x: 1290, y: 842, s: 0.18, c: ISMAEL, t, face: {} }), { op: 0.9 });
    const [cx, cy, z] = cmv(t, [[t0, 960, 180, 1.2], [t0 + 0.4, 960, 200, 1.2], [at(105), 1080, 640, 1.0]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ 105: "Anos depois, Hagar foi mandada embora com o menino." (Gn 21:14)
  // Abraão fica na tenda; Hagar vai com a vasilha no ombro e o menino ao lado; a câmera acompanha e se afasta
  function scMandada(t) {
    const t0 = at(105), p = prog(t, t0, tAcaba0);
    let s = tarde(t, { seed: 76, solX: 1650, solY: 300 }) + tenda(1600, 800, 0.85, t, { luz: 0.2 });
    s += F({ x: 1520, y: 980, s: 0.95, c: ABRAAO, t, bob: Math.sin(t * 1.3) * 2, face: { blink: piscar(t, 4), look: [-0.85, 0.2], brow: [[-0.55, 0.3], [-0.55, 0.3]], curve: -0.4, lid: 0.2 },
      armL: { to: kf2(t, [[t0, [-96, -150]], [t0 + 0.6, [-150, -200]], [t0 + 1.2, [-196, -244]]]), hand: 'open' }, armR: { to: [92, -150] } });
    const hx = lerp(1150, 520, p), sc = 0.92, anda = t * 6.4;
    const oH = { x: hx, y: 990, s: sc, c: HAGAR, t, flip: true, walk: anda,
      face: triste(t, 2, { look: [-0.8, 0.1], lid: 0.2, curve: -0.4, brow: [[-0.7, 0.45], [-0.7, 0.45]] }),
      armL: { to: [-100, -160] }, armR: { to: [118, -264], front: true } };
    s += figH(oH, { colo: vasilha(96, -350, 0.62, 18) });
    s += F({ x: hx + 190, y: 1000, s: 0.64, c: ISMAEL, t, flip: true, walk: anda + 1.3, face: { blink: piscar(t, 5), look: [0.2, -0.3], brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.2 },
      armL: { to: [-90, -150] }, armR: { to: [90, -150] } });
    const [cx, cy, z] = cmv(t, [[t0, 1260, 640, 1.18], [t0 + 1.4, 1100, 630, 1.06], [tAcaba0, 800, 600, 0.92]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ "A água acabou." (Gn 21:15): ela vira a vasilha, cai uma gota
  function scAcabou(t) {
    const t0 = tAcaba0, vira = E.inOut(prog(t, t0, t0 + 0.5)), sacode = vira * Math.sin(t * 16) * 6 * (1 - prog(t, tAcabou + 0.3, tAcabou + 0.6));
    let s = quente(t, { seed: 122 });
    const o = { x: 860, y: 1260, s: 1.5, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2,
      face: { blink: piscar(t, 2), look: [0.7, -0.75], brow: [[-0.75, 0.55], [-0.75, 0.55]], curve: -0.45, open: 0.12 * prog(t, tAcabou, tAcabou + 0.3), mw: 22, sweat: 0.7 },
      armL: { to: [-40, -230], front: true }, armR: { to: [150, -372] } };
    s += figH(o);
    const vx = 1080 + sacode, vy = 640, rot = lerp(20, 168, vira);
    s += vasilha(vx, vy, 1.15, rot, { vazia: t >= tAcabou });
    // uma gota cai do gargalo
    const pg = prog(t, tAcabou - 0.25, tAcabou + 0.45);
    if (pg > 0 && pg < 1) { const gy = vy + 150 + pg * pg * 340; s += `<path d="M ${vx + 14} ${f1(gy - 16)} C ${vx + 2} ${f1(gy)} ${vx + 4} ${f1(gy + 10)} ${vx + 14} ${f1(gy + 10)} C ${vx + 24} ${f1(gy + 10)} ${vx + 26} ${f1(gy)} ${vx + 14} ${f1(gy - 16)} Z" fill="#BFE6FF" ${stk(3)}/>`; }
    const [cx, cy, z] = cmv(t, [[t0, 960, 640, 1.08], [tAcabou, 980, 640, 1.2], [at(106), 1000, 640, 1.3]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ 106: "Ela se afastou dele" (Gn 21:15-16): o menino debaixo do arbusto, ela
  // vai longe e se senta
  const MN = { x: 430, y: 905, s: 0.62 }; // o menino sentado debaixo do arbusto
  function menino(t, o = {}) {
    const ch = o.chora || 0;
    return sitH({ ...MN, ...o.pos, c: ISMAEL, t, k: 1, tilt: 10 - 14 * ch, lean: 6, bob: ch * Math.sin(t * 9) * 2,
      face: { blink: ch > 0.2 ? lerp(0.5, 0.85, ch) : 0.9, brow: [[-0.5 - 0.4 * ch, 0.4], [-0.5 - 0.4 * ch, 0.4]], curve: lerp(-0.3, -0.7, ch), open: ch * (0.2 + 0.15 * Math.abs(Math.sin(t * 6))), look: [0.2, 0.6], mw: 20 },
      armL: { to: [-60, -150], front: true }, armR: { to: [64, -150], front: true } }, { lagrimas: ch });
  }
  function scAfasta(t) {
    const t0 = at(106), p = prog(t, t0, tPorque106), senta = E.inOut(prog(t, tPorque106, tPorque106 + 0.55));
    let s = quente(t);
    s += arbusto(MN.x, MN.y - 8, 0.62, t, 3) + menino(t);
    const hx = lerp(820, 1520, E.out(p)), y = 910, sc = 0.6;
    if (senta <= 0.001) {
      s += figH({ x: hx, y, s: sc, c: HAGAR, t, walk: t * 6, lean: 3, face: triste(t, 2, { look: [0.5, 0.6], lid: 0.3, curve: -0.45 }), armL: { to: [-100, -150] }, armR: { to: [96, -150] } });
    } else {
      s += sitH({ x: 1520, y, s: sc, c: HAGAR, t, k: senta, tilt: 8, face: triste(t, 2, { look: [0.6, 0.6], lid: 0.35, curve: -0.5 }),
        armL: { to: [-70, -150], front: true }, armR: { to: [74, -150], front: true } });
    }
    const [cx, cy, z] = cmv(t, [[t0, 900, 640, 1.0], [tPorque106 + 0.6, 980, 620, 0.88], [tNao106, 980, 615, 0.85]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // "Não posso ver o menino morrer." E começou a chorar.
  const HC = { x: 960, y: 1000, s: 1.35 };
  function scChora(t) {
    const t0 = tNao106, k = E.inOut(prog(t, tComecou - 0.2, tChorar + 0.3)), vira = E.inOut(prog(t, t0, t0 + 0.6));
    let s = quente(t, { seed: 123, solX: 300 });
    const o = { ...HC, c: HAGAR, t, k: 1, tilt: lerp(8, 12, k), lean: -3 * k, bob: k * Math.sin(t * 9) * 3,
      face: choro(t, k, { look: L2([-0.2, 0.4], [0.75, 0.5], vira), blink: k > 0.3 ? 0.85 : piscar(t, 3) }),
      armL: { to: L2([-70, -170], [-44, -250], k), front: true }, armR: { to: L2([72, -172], [48, -246], k), front: true } };
    s += sitH(o, { lagrimas: k });
    const hy = HC.y + 140 * HC.s - 398 * HC.s;
    const [cx, cy, z] = cmv(t, [[t0, 960, hy + 40, 1.3], [tMorrer, 960, hy + 20, 1.42], [tComecou, 960, hy + 10, 1.5], [at(107), 960, hy, 1.72]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.25 });
  }

  // ================================================================ 107: "Deus ouviu o choro do menino." (Gn 21:17): a luz desce sobre o menino
  function scMenino(t) {
    const t0 = at(107), luz = E.inOut(prog(t, t0 + 0.2, tChoro107 + 0.8));
    let s = quente(t, { seed: 124 });
    s += arbusto(900, 1000, 1.15, t, 3) + luzDoCeu(t, 900, { op: luz, y: 1000 });
    s += menino(t, { chora: 1, pos: { x: 900, y: 1010, s: 1.05 } });
    const [cx, cy, z] = cmv(t, [[t0, 900, 640, 1.08], [tE107, 900, 680, 1.35]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // "E o anjo chamou de novo pelo nome: 'O que a aflige, Hagar? Não tenha medo.'"
  function scChama(t) {
    const t0 = tE107, luz = E.inOut(prog(t, t0, t0 + 0.8)), ergue = E.inOut(prog(t, tHag107 - 0.15, tHag107 + 0.5));
    const fala = falaEntre(t, tAflige - 0.4, fim(107));
    let s = quente(t, { seed: 123, solX: 300 }) + luzDoCeu(t, 1060, { op: luz, fala, y: 1100 });
    const k = 1 - 0.5 * ergue;
    const o = { ...HC, c: HAGAR, t, k: 1, tilt: lerp(12, -2, ergue), lean: lerp(-3, 2, ergue), bob: k * Math.sin(t * 9) * 2 * (1 - ergue),
      face: choro(t, k, { look: L2([0.75, 0.5], [0.3, -0.9], ergue), blink: ergue > 0.4 ? piscar(t, 3.3) * 0.5 : 0.85, wide: 0.35 * ergue,
        brow: [[lerp(-0.95, -0.4, ergue), lerp(0.6, 0.9, ergue)], [lerp(-0.95, -0.4, ergue), lerp(0.6, 0.9, ergue)]], open: lerp(0.25, 0.12, ergue) }),
      armL: { to: [-44, -250], front: true }, armR: { to: [48, -246], front: true } };
    s += sitH(o, { lagrimas: 1 });
    s += brilho(1000, 600, 460, 0.25 * luz + 0.2 * fala, 'jzGlowW');
    const hy = HC.y + 140 * HC.s - 398 * HC.s;
    const [cx, cy, z] = cmv(t, [[t0, 980, 470, 1.0], [tAflige - 0.4, 970, 560, 1.18], [tHag107 - 0.1, 965, 640, 1.34], [tHag107 + 0.35, 960, hy - 10, 1.66, EZ.snap], [at(108), 960, hy - 15, 1.74]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ 108: "Então Deus lhe abriu os olhos. E ela viu uma fonte." (Gn 21:19)
  const HA = { x: 760, y: 1040, s: 1.3 };
  function scAbriu(t) {
    const t0 = at(108), abre = E.out(prog(t, tAbriu - 0.1, tAbriu + 0.35)), surge = prog(t, tE108, tFonte + 0.4), ve = E.inOut(prog(t, tViu - 0.1, tViu + 0.4)), sorri = E.inOut(prog(t, tFonte + 0.2, tFonte + 0.9));
    let s = quente(t, { seed: 125, solX: 1700, solY: 140 }) + brilho(1400, 300, 900, 0.3 + 0.3 * surge, 'jzGlowW');
    s += fonte(1400, 960, 0.95, t, { k: E.out(surge), brilho: 0.6 * surge });
    const o = { ...HA, c: HAGAR, t, k: 1, tilt: lerp(-4, 3, ve), lean: 3 * ve,
      face: { blink: abre < 0.5 ? 1 - abre : piscar(t, 4.4) * (1 - ve), look: L2([0.2, -0.6], [0.95, 0.15], ve), wide: 0.5 * abre * (1 - 0.5 * sorri),
        brow: [[lerp(-0.6, -0.3, abre), lerp(0.5, 0.95, abre)], [lerp(-0.6, -0.3, abre), lerp(0.5, 0.95, abre)]],
        mouth: ve > 0.3 && sorri < 0.5 ? 'o' : null, open: 0.2 * ve * (1 - sorri), curve: lerp(-0.3, 0.6, sorri), mw: 24 },
      armL: { to: [-44, -250], front: true }, armR: { to: L2([48, -246], [170, -270], ve), hand: 'open' } };
    s += sitH(o, { lagrimas: lerp(0.9, 0.5, sorri) });
    const hy = HA.y + 140 * HA.s - 398 * HA.s;
    const [cx, cy, z] = cmv(t, [[t0, HA.x + 30, hy, 1.74], [tAbriu - 0.05, HA.x + 30, hy, 1.78], [tAbriu + 0.3, HA.x + 30, hy, 1.92, EZ.snap], [tE108, HA.x + 40, hy, 1.9], [tFonte + 0.4, 1080, 730, 1.0], [LIMITES[12], 1090, 740, 0.96]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ som
  const som = [
    [LIMITES[11], 'brisa', 0.3, at(105) - LIMITES[11]], [LIMITES[11] + 0.3, 'ceu_abre', 0.25],
    [at(105) + 0.2, 'passos_terra', 0.25, tAcaba0 - at(105)], [tAcabou - 0.2, 'agua', 0.2], [tAcabou, 'pano', 0.3],
    [at(106), 'vento_a', 0.35, tE107 - at(106)], [at(106), 'passos_terra', 0.22, tPorque106 - at(106)], [tPorque106 + 0.3, 'baque', 0.2],
    [tComecou, 'coracao', 0.3], [at(107) + 0.3, 'riser', 0.25], [tE107, 'ceu_abre', 0.4], [tHag107, 'sino_grave', 0.35],
    [tAbriu, 'tinido_a', 0.3], [tE108, 'agua', 0.4, LIMITES[12] - tE108], [tFonte, 'ceu_abre', 0.45],
  ];

  return { som, cenas: [
    { a: LIMITES[11], b: at(105), f: scVendo, ref: null, cut: true },
    { a: at(105), b: tAcaba0, f: scMandada, ref: [[at(105), 'Genesis 21:14']], cut: true },
    { a: tAcaba0, b: at(106), f: scAcabou, ref: [[tAcaba0, 'Genesis 21:15']], cut: true },
    { a: at(106), b: tNao106, f: scAfasta, ref: null, cut: true },
    { a: tNao106, b: at(107), f: scChora, ref: [[tNao106, 'Genesis 21:16']], cut: true },
    { a: at(107), b: tE107, f: scMenino, ref: [[at(107), 'Genesis 21:17']], cut: true },
    { a: tE107, b: at(108), f: scChama, ref: null, cut: true },
    { a: at(108), b: LIMITES[12], f: scAbriu, ref: [[at(108), 'Genesis 21:19']], cut: true },
  ] };
})();
