// Bloco 2: "nome era história" (parte 2 do roteiro, frases 10 a 13; Gênesis 32:24-29).
// Planos: o rolo fechado com uma etiqueta em branco presa nele, que cai em "etiqueta"; o rolo se abre em "Era história"
// e mostra a luta pintada; Jacó e um homem lutando em silhueta, da noite até o amanhecer; de perto, Jacó pede o nome; a
// pergunta sem resposta, no rosto de Jacó esperando (o homem é só uma silhueta escura, sem rosto); Jacó sozinho no
// amanhecer; e alguém, muito tempo depois, andando de costas para um brilho ao longe (a ponte para o bloco 3).
// O texto não diz que Jacó mancava: não aparece. O texto diz "um homem": nada de asas nem luz forte nele.
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // ponto do boneco P ({x, y, s, lean, flip}) -> mundo, e mundo -> boneco
  const mundo = (P, L) => { const a = ((P.lean || 0) * PI) / 180, lx = L[0] * P.s * (P.flip ? -1 : 1), ly = L[1] * P.s; return [P.x + lx * Math.cos(a) - ly * Math.sin(a), P.y + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const local = (P, M) => { const a = (-(P.lean || 0) * PI) / 180, dx = M[0] - P.x, dy = M[1] - P.y; return [((dx * Math.cos(a) - dy * Math.sin(a)) / P.s) * (P.flip ? -1 : 1), (dx * Math.sin(a) + dy * Math.cos(a)) / P.s]; };

  // o homem que luta com Jacó (Gn 32:24): só uma silhueta escura, sem rosto
  const HOMEM = { skin: '#7A5A44', hair: '#2A1D16', hairType: 'cloth', cloth: '#4E423C', band: '#3A2E28', beard: true, beardLen: 12, robe: '#463A36', sash: '#2E2622', shoe: '#2A1E1A' };

  // ================================================================ o céu da luta: da noite (k = 0) ao amanhecer (k = 1)
  function fundo(t, k, o = {}) {
    const sy = o.solY ?? lerp(770, 650, k), sx = o.solX ?? 960;
    let s = ceu('noite', t, { lua: k < 0.6, luaX: 1580, luaY: 170, estrelas: 1 - k });
    if (k > 0.01) s += OP(k, ceu('aurora', t, { solX: sx, solY: sy }));
    s += montanhas(t, { hora: 'noite', y: 720, alto: 0.45, seed: 14, vales: [960] });
    if (k > 0.01) s += OP(k, montanhas(t, { hora: 'aurora', y: 720, alto: 0.45, seed: 14, vales: [960] }));
    const chao = mix('#1C1828', '#4A3640', k);
    s += `<path d="M -600 1500 L -600 900 Q 300 880 960 905 Q 1600 925 2520 885 L 2520 1500 Z" fill="${chao}" ${stk(6)}/>`;
    s += `<path d="M -500 960 q 60 -10 120 0 M 300 990 q 50 -8 100 0 M 1500 975 q 60 -10 120 0 M 2100 950 q 50 -8 100 0" fill="none" stroke="${shade(chao, 1.4)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
    return s;
  }
  // silhueta com o contorno de luz trocando: frio (a lua) na noite, quente (o sol) no amanhecer
  function silLuz(g, k, op, dx, dy) {
    let s = '';
    if (op * (1 - k) > 0.01) s += OP(op * (1 - k), `<g transform="translate(${f1(dx)} ${f1(dy)})"><g filter="url(#pnRimF)">${g}</g></g>`);
    if (op * k > 0.01) s += OP(op * k, `<g transform="translate(${f1(dx)} ${f1(dy)})"><g filter="url(#pnRimQ)">${g}</g></g>`);
    if (op < 0.995) s += g;
    return s + OP(op, `<g filter="url(#pnSil)">${g}</g>`);
  }

  // ================================================================ a luta: Jacó (esquerda, olhando para a direita) e o homem
  // o: x (centro do par), y (chão), s, forca (0 a 1: o balanço da luta), empurra (0 a 1: um tranco), passo (pés mexendo),
  // k (amanhecer: o contorno de luz), silJ (quanto Jacó é silhueta), faceJ, rimDx
  function luta(t, o) {
    const s = o.s, fo = o.forca ?? 1, em = o.empurra || 0;
    const dx = Math.sin(t * 1.7) * 22 * s * fo + em * 34 * s, osc = Math.sin(t * 2.3) * 4 * fo;
    const J = { x: o.x - 205 * s + dx, y: o.y, s, lean: 9 + osc + 5 * em };
    const Hm = { x: o.x + 205 * s + dx, y: o.y, s, flip: true, lean: -(9 - osc) + 4 * em };
    const pJ = o.passo ? t * 2.6 : null, pH = o.passo ? t * 2.6 + 1.4 : null;
    const fJ = fig({ ...J, c: JACO, t, walk: pJ, bob: Math.sin(t * 3.1) * 3, face: o.faceJ || { look: [0.8, -0.2], blink: piscar(t, 0.4), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3 },
      armR: { to: local(J, mundo(Hm, [30, -282])), hand: 'fist' }, armL: { to: local(J, mundo(Hm, [76, -190])), hand: 'fist', front: true } });
    const fH = fig({ ...Hm, c: HOMEM, t, walk: pH, bob: Math.sin(t * 3.1 + 1) * 3, face: {},
      armR: { to: local(Hm, mundo(J, [30, -282])), hand: 'fist' }, armL: { to: local(Hm, mundo(J, [76, -190])), hand: 'fist', front: true } });
    const corpoH = fH.sombra + fH.tras + fH.pes + fH.corpo + fH.ombros + fH.cabeca + fH.bracoL;
    const k = o.k ?? 1, rd = o.rimDx ?? 5;
    // o homem fica sempre em silhueta; o braço dele por cima de Jacó
    let g = silLuz(corpoH, k, 1, -rd, -4);
    g += silLuz(fJ.tudo, k, o.silJ ?? 0.88, rd, -4);
    g += silLuz(fH.bracoR, k, 1, -rd, -4);
    return { svg: g, J, Hm };
  }

  // ================================================================ 10. "na Bíblia, nome não era etiqueta"
  // o rolo fechado, com uma etiqueta em branco amarrada num barbante; em "etiqueta" o barbante solta e ela cai e apaga
  const ROLO = { x: 960, y: 470 };
  function rolo(k, pintura = '') {
    const half = lerp(34, 470, k), hh = 250;
    let g = '';
    if (k > 0.01) {
      const id = 'b2Rolo' + (UID++);
      g += `<rect x="${f1(-half)}" y="${-hh}" width="${f1(2 * half)}" height="${2 * hh}" fill="#F1E2C0" ${stk(7)}/>`;
      g += `<clipPath id="${id}"><rect x="${f1(-half + 30)}" y="${-hh + 30}" width="${f1(Math.max(0, 2 * half - 60))}" height="${2 * hh - 60}"/></clipPath>`;
      if (pintura) g += `<g clip-path="url(#${id})">${pintura}<rect x="-600" y="-400" width="1200" height="800" fill="#F1E2C0" opacity="0.18"/></g>`;
      g += `<rect x="${f1(-half + 30)}" y="${-hh + 30}" width="${f1(Math.max(0, 2 * half - 60))}" height="${2 * hh - 60}" fill="none" stroke="#9A8460" stroke-width="4"/>`;
    }
    [-1, 1].forEach((sd) => {
      const x = sd * half;
      const rw = lerp(46, 30, k), xc = x + sd * lerp(12, 0, k);
      g += `<rect x="${f1(xc - rw)}" y="${-hh - 20}" width="${f1(2 * rw)}" height="${2 * hh + 40}" rx="${f1(rw)}" fill="#C9A06A" ${stk(7)}/><path d="M ${f1(xc - rw * 0.35)} ${-hh} L ${f1(xc - rw * 0.35)} ${hh}" stroke="#E2C394" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`;
      g += `<rect x="${f1(xc - 13)}" y="${-hh - 56}" width="26" height="${2 * hh + 112}" rx="13" fill="#6B4A33" ${stk(6)}/>`;
    });
 if (k < 0.05) g += `<rect x="-92" y="-26" width="184" height="52" rx="10" fill="#8E2F45" ${stk(5)}/><path d="M -20 26 L -34 96 M 20 26 L 34 96" ${stk(14)}/><path d="M -20 26 L -34 96 M 20 26 L 34 96" stroke="#8E2F45" stroke-width="8" stroke-linecap="round"/>`;
    return g;
  }
  const etiqueta = () => `<path d="M -16 0 L 64 -54 L 230 -54 Q 244 -54 244 -40 L 244 40 Q 244 54 230 54 L 64 54 Z" fill="#F4E9D2" ${stk(6)}/><circle cx="38" cy="0" r="11" fill="#3A2A22" ${stk(3)}/>`;
  function scEtiqueta(t) {
    const t0 = at(10), tB = pw(10, 'bible'), tN = pw(10, 'name'), tE = pw(10, 'label');
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 470, 900, 0.3 + 0.12 * Math.sin(PI * prog(t, tB - 0.1, tB + 0.9)));
    s += G(ROLO.x, ROLO.y, 1, rolo(0));
    // a etiqueta: entra balançando em "nome"; em "etiqueta" o barbante solta e ela cai, girando e apagando
    const ent = EZ.over(prog(t, tN - 0.15, tN + 0.3)), cai = E.in(prog(t, tE + 0.25, tE + 1.0));
    if (ent > 0.01) {
      const A = [ROLO.x + 76, ROLO.y - 60], sw = Math.sin(t * 2.6) * 9 * (1 - cai);
      const P = [A[0] + 150 + 60 * cai, A[1] + 150 + 520 * cai];
      if (cai < 0.02) s += `<path d="M ${A[0]} ${A[1]} Q ${f1(A[0] + 70)} ${f1(A[1] + 110)} ${f1(P[0])} ${f1(P[1])}" fill="none" stroke="#E8DCC0" stroke-width="5" opacity="${r3(ent)}"/>`;
      s += OP(1 - 0.75 * cai, G(P[0], P[1], ent, `<g filter="${cai > 0.2 ? 'url(#jzSepia)' : ''}">${etiqueta()}</g>`, 40 + sw + 140 * cai));
    }
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, wtn(10, 'it', 1)))) + 0.04 * EZ.snap(prog(t, tN - 0.1, tN + 0.2));
    return quadro(olhar(s, lerp(900, 1020, E.inOut(prog(t, t0, tE + 0.6))), 520, z), { vig: 1.4 });
  }

  // ================================================================ 10. "Era história."
  // o rolo se abre e mostra a luta pintada no amanhecer; a câmera entra na pintura (o corte cai na luta de verdade)
  function scHistoria(t) {
    const t0 = wtn(10, 'it', 1, -0.04), tF = at(11), k = E.out(prog(t, t0, t0 + 0.75));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 470, 900, 0.3 + 0.2 * k);
    const pintura = `<g transform="scale(0.46) translate(-960 -640)">${fundo(t, 1, { solY: 640 })}${luta(t, { x: 960, y: 905, s: 0.78, forca: 1, k: 1, silJ: 1 }).svg}</g>`;
    s += G(ROLO.x, ROLO.y, 1, rolo(k, pintura));
    const z = zl(E.in(prog(t, t0 + 0.5, tF)), 1.0, 1.85);
    return quadro(olhar(s, 960, lerp(500, 450, prog(t, t0 + 0.5, tF)), z), { vig: 1.3 });
  }

  // ================================================================ 11. "Uma noite, Jacó lutou com um homem até o amanhecer."
  // as duas silhuetas lutando no alto do chão; em "lutou" um tranco (a câmera treme); em "até o amanhecer" o céu clareia
  // atrás deles, o sol aparece no meio e a câmera se afasta para mostrar
  function scLuta(t) {
    const t0 = at(11), tL = pw(11, 'wrestled'), tA = pw(11, 'until'), tAm = pw(11, 'daybreak');
    const k = E.inOut(prog(t, tA - 0.2, tAm + 0.9));
    const em = Math.sin(PI * prog(t, tL - 0.1, tL + 0.55)), [tx, ty] = tremor(t, tL + 0.05, 10, 0.4);
    let s = fundo(t, k) + luta(t, { x: 960, y: 905, s: 0.78, forca: 1, empurra: em, passo: true, k, silJ: 0.92 }).svg;
    const z = kf(t, [[t0, 1.55], [tA, 1.38], [tAm + 0.7, 1.0], [pw(11, 'and'), 0.98]]);
    const cy = kf(t, [[t0, 690], [tA, 680], [tAm + 0.7, 590]]);
    return quadro(olhar(s, 960, cy, z, tx, ty), { vig: 1.4 });
  }

  // ================================================================ 11. "E pediu: 'Peço-te que digas o teu nome.'"
  // de perto, no amanhecer: Jacó (com luz no rosto) segura o homem e pede o nome; a câmera vai entrando no rosto dele
  function scPede(t) {
    const t0 = pw(11, 'and'), tP = pw(11, 'please');
    const fala = falaEntre(t, tP, fim(11));
    const R = luta(t, { x: 980, y: 1140, s: 1.12, forca: 0.45, k: 1, silJ: 0.34, rimDx: 6,
      faceJ: { look: [0.85, -0.25], blink: piscar(t, 0.7), brow: [[-0.45, 0.55], [-0.45, 0.55]], open: fala * 0.7, mouth: fala > 0.08 ? 'o' : undefined, curve: -0.5, mw: 20 } });
    let s = fundo(t, 1, { solY: 600, solX: 1060 }) + R.svg;
    const hJ = mundo(R.J, [0, -398]);
    const z = zl(E.inOut(prog(t, t0, at(12))), 1.25, 1.62);
    const P = lerp2([1000, 640], [hJ[0] + 120, hJ[1] + 40], E.inOut(prog(t, t0, tP + 0.4)));
    return quadro(olhar(s, P[0], P[1], z), { vig: 1.35 });
  }

  // ================================================================ 12. "A resposta foi outra pergunta: 'Por que pergunta o meu nome?'"
  // por cima do ombro do homem (silhueta escura, desfocada, à direita): o rosto de Jacó esperando; na pergunta, as
  // sobrancelhas sobem. A câmera fecha devagar no rosto dele
  function scEspera(t) {
    const t0 = at(12), tPq = pw(12, 'why'), sobe = E.inOut(prog(t, tPq - 0.1, tPq + 0.5));
    let s = fundo(t, 1, { solX: 420, solY: 560 });
    const J = { x: 760, y: 1250, s: 1.25 };
    const fJ = fig({ ...J, c: JACO, t, bob: Math.sin(t * 1.6) * 3, lean: 3,
      face: { look: [0.85, -0.12], blink: piscar(t, 1.1), brow: [[lerp(-0.2, -0.45, sobe), lerp(0.3, 0.85, sobe)], [lerp(-0.2, -0.45, sobe), lerp(0.3, 0.85, sobe)]], wide: 0.25 * sobe, curve: -0.05 },
      armR: { to: [178, -238], hand: 'fist' }, armL: { to: [130, -200], hand: 'fist', front: true } });
    s += sil(fJ.tudo, { op: 0.18, rim: 'pnRimQ', dx: -6, dy: -3 });
    const Hm = { x: 1500, y: 1330, s: 1.45, flip: true, lean: -6 + 2 * Math.sin(PI * prog(t, tPq - 0.1, tPq + 0.8)) };
    const fH = fig({ ...Hm, c: HOMEM, t, bob: Math.sin(t * 1.6 + 1) * 3, face: {}, tilt: 4 * sobe, armR: { to: [120, -170], hand: 'fist' } });
    s += `<g filter="url(#jzBlur3)">${sil(fH.tudo, { op: 1, rim: 'pnRimQ', dx: 6, dy: -3 })}</g>`;
    const z = zl(E.inOut(prog(t, t0, at(13))), 1.18, 1.55);
    return quadro(olhar(s, lerp(900, 840, prog(t, t0, at(13))), 700, z), { vig: 1.5 });
  }

  // ================================================================ 13. "Guarda essa pergunta."
  // o sol já em cima do horizonte; Jacó sozinho, em silhueta, olhando para o lugar vazio; a câmera se afasta
  function scSozinho(t) {
    const t0 = at(13), tM = pw(13, 'later');
    let s = fundo(t, 1, { solX: 1180, solY: 600 });
    const f = fig({ x: 820, y: 905, s: 0.8, c: JACO, t, bob: Math.sin(t * 1.5) * 2, face: { look: [0.9, -0.1], blink: piscar(t, 2) },
      armL: { to: [-90, -140] }, armR: { to: [92, -146] } });
    s += sil(f.tudo, { op: 0.9, rim: 'pnRimQ', dx: 5, dy: -4 });
    const z = zl(E.out(prog(t, t0, tM + 0.2)), 1.28, 1.06);
    return quadro(olhar(s, lerp(900, 980, prog(t, t0, tM)), 640, z), { vig: 1.4 });
  }

  // ================================================================ 13. "Mais tarde, alguém vai fazer a mesma. E vai ouvir o nome."
  // muito tempo depois: alguém (de costas, em silhueta, com um cajado) anda pelo deserto na direção de um brilho ao pé
  // do monte; em "ouvir o nome" o brilho pulsa. A câmera segue e fecha
  function scAlguem(t) {
    const t0 = pw(13, 'later'), tO = pw(13, 'hear'), tNo = pw(13, 'name'), u = prog(t, t0, LIMITES[2]);
    let s = deserto(t, { hora: 'tarde', y: 640, seed: 61, solX: 1500, solY: 380 });
    const pul = Math.sin(PI * prog(t, tO - 0.1, tNo + 0.6));
    s += brilho(1180, 640, 210 + 90 * pul, 0.55 + 0.4 * pul, 'pnFogo') + brilho(1180, 650, 70 + 30 * pul, 0.7 + 0.3 * pul, 'jzGlowW');
    const x = lerp(760, 900, u), y = lerp(1080, 960, u), sc = lerp(0.82, 0.66, u);
    const m = costas({ x, y, s: sc, c: MOISES, t, walk: t * 4.2, luz: [1, 0.8], armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-84, -150] } });
    s += sil(m.tudo, { op: 0.86, rim: 'pnRimQ', dx: 5, dy: -3 });
    const z = lerp(1.06, 1.24, E.inOut(u)) + 0.05 * EZ.snap(prog(t, tNo - 0.1, tNo + 0.25));
    return quadro(olhar(s, lerp(930, 1060, u), lerp(660, 620, u), z), { vig: 1.3 });
  }

  const som = [
    [pw(10, 'name'), 'tinido_a', 0.3], [pw(10, 'label') + 0.25, 'whoosh2', 0.25],
    [wtn(10, 'it', 1, -0.04), 'pergaminho', 0.45],
    [at(11), 'vento_a', 0.3, pw(13, 'later') - at(11)],
    [at(11), 'passos_terra', 0.25, pw(11, 'and') - at(11)], [pw(11, 'wrestled'), 'agarra', 0.45], [pw(11, 'wrestled') + 0.08, 'baque', 0.35],
    [pw(11, 'daybreak'), 'brisa', 0.25, 3],
    [pw(11, 'and'), 'pano', 0.3],
    [pw(12, 'why'), 'coracao', 0.3],
    [pw(13, 'later'), 'whoosh2', 0.3], [pw(13, 'later'), 'passos_terra', 0.25, LIMITES[2] - pw(13, 'later')], [pw(13, 'hear'), 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: LIMITES[1], b: wtn(10, 'it', 1, -0.04), f: scEtiqueta, ref: null, cut: true, dark: true },
    { a: wtn(10, 'it', 1, -0.04), b: at(11), f: scHistoria, ref: null, cut: true, dark: true },
    { a: at(11), b: pw(11, 'and'), f: scLuta, ref: [[at(11), 'Genesis 32:24']], cut: true, dark: true },
    { a: pw(11, 'and'), b: at(12), f: scPede, ref: [[pw(11, 'and'), 'Genesis 32:29']], cut: true },
    { a: at(12), b: at(13), f: scEspera, ref: null, cut: true },
    { a: at(13), b: pw(13, 'later'), f: scSozinho, ref: null, cut: true },
    { a: pw(13, 'later'), b: LIMITES[2], f: scAlguem, ref: null, cut: true },
  ] };
})();
