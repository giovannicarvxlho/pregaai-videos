// Bloco 3: a manhã (frases 19 a 22; João 18:28, com João 18:12 e Mateus 27:2 para "amarraram"). Planos: o Pretório
// no amanhecer, a câmera desce do céu; os pulsos de Jesus amarrados, o soldado puxa a corda; os soldados levam Jesus
// pela praça e a câmera revela o palácio; Jesus sobe a escada e os líderes param embaixo; os pés dos sacerdotes param
// na beira do primeiro degrau; um sacerdote recua; visto de cima, a linha do degrau separa quem fica fora da porta
// escura, e a câmera sobe.
const BLOCO_3 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), lid: 0.22, curve: 0.02, ...o });
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  // ponto do mundo -> espaço do boneco (x, y, s, flip)
  const noBoneco = (P, fl, H) => [((H[0] - P.x) / P.s) * (fl ? -1 : 1), (H[1] - P.y) / P.s];
  // escala pela profundidade na praça do Pretório: no estrado (y 620) 0,55; na praça (y 1000) 0,72
  const prof = (y) => lerp(0.55, 0.72, (y - 620) / 380);

  // ================================================================ tempos
  const T = {
    manha: LIMITES[2], amarra: pw(19, 'quando', -0.2), leva: pw(19, 'levaram', -0.3), pret: pw(19, 'pretório', -0.1),
    fora: at(20), pes: at(21), recua: pw(21, 'porque', -0.25), linha: at(22), fim: LIMITES[3],
  };

  // ================================================================ 19. "Era de manhã bem cedo"
  // O Pretório vazio no amanhecer dourado; a câmera desce do céu para a praça.
  function scManha(t) {
    let s = pretorioFora(t, { hora: 'manha', soldados: true }) + passaros(t, 5, 40, 7, '#5A3A30');
    const k = E.inOut(prog(t, T.manha, T.amarra + 0.2));
    return out(olhar(s, lerp(1150, 980, k), lerp(160, 470, k), zl(k, 1.45, 1.08)), { vig: 1.1 });
  }

  // ================================================================ 19. "quando amarraram Jesus"
  // Num pátio, de madrugada: Jesus com os pulsos amarrados, calmo, olhando para baixo; o soldado dá o puxão na corda.
  function scAmarra(t) {
    const tA = pw(19, 'amarraram', -0.05);
    let s = `<rect x="-600" y="-500" width="3120" height="900" fill="url(#jzSkyGold)"/>` + muro(-600, 160, 2520, 1500, { base: '#C9AA88', line: '#9A7C5E' }, 41, 92);
    s += `<rect x="-600" y="-500" width="3120" height="2000" fill="#3A2018" opacity="0.18"/>` + brilho(1500, 200, 700, 0.5, 'jzGlowW');
    s += `<rect x="-600" y="1000" width="3120" height="600" fill="#A88A6A"/><line x1="-600" y1="1000" x2="2520" y2="1000" ${stk(5)}/>`;
    const J = { x: 960, y: 1000, s: 1.0 }, S = { x: 1290, y: 1010, s: 1.02 };
    const puxa = t < tA ? 0 : Math.exp(-(t - tA) * 5) * Math.sin((t - tA) * 11), aperta = E.inOut(prog(t, tA - 0.1, tA + 0.35));
    const H = [1150 + 26 * puxa + 30 * aperta, 830 - 6 * puxa];
    s += fig({ ...S, c: SOLDADO(0), t, flip: true, lean: 3 * puxa, face: { look: [0.6, 0.5], blink: piscar(t, 0.5), brow: [[0.45, 0], [0.45, 0]], curve: -0.25 },
      armR: { to: noBoneco(S, true, H), hand: 'fist' }, armL: { to: [118, -180], hand: 'fist' } }).tudo;
    s += jesusPreso({ ...J, t, lean: -2 * puxa, face: calmo(t, 0.9, { look: [0.1, 0.9] }), ponta: noBoneco(J, false, H) }).tudo;
    const k = E.inOut(prog(t, T.amarra, T.leva));
    const [tx, ty] = tremor(t, tA, 6, 0.3);
    return out(olhar(s, lerp(1020, 1060, k), lerp(640, 660, k), zl(k, 1.32, 1.45), tx, ty), { vig: 1.3 });
  }

  // ================================================================ 19. "e levaram ele até o Pretório"
  // A praça do Pretório: um soldado na frente segurando a corda, Jesus, outro soldado atrás e, mais atrás, os líderes.
  // A câmera vai junto e, em "Pretório", afasta e mostra o palácio.
  const VY = 1040;
  function cortejo(t, xJ, y, s, anda, ph) {
    const fs = 0.92; let g = '';
    const S1 = { x: xJ + 250 * s / 0.8, y, s }, J = { x: xJ, y, s }, S2 = { x: xJ - 250 * s / 0.8, y, s };
    const H = [S1.x - 150 * s, y - 175 * s];
    const w = (d) => (anda ? ph + d : null);
    g += fig({ ...S2, c: SOLDADO(1), t, walk: w(1.6), face: { look: [0.7, 0], blink: piscar(t, 1.3), brow: [[0.4, 0], [0.4, 0]] }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(S2.x, S2.y - (anda ? Math.abs(Math.sin(ph + 1.6)) * 13 * s : 0), s * fs, false);
    g += jesusPreso({ ...J, t, walk: w(0.8), face: calmo(t, 0.4, { look: [0.3, 0.55] }), ponta: noBoneco(J, false, H) }).tudo;
    g += fig({ ...S1, c: SOLDADO(0), t, walk: w(0), face: { look: [0.8, 0], blink: piscar(t, 0.2), brow: [[0.4, 0], [0.4, 0]] }, armL: { to: noBoneco(S1, false, H), hand: 'fist' }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(S1.x, S1.y - (anda ? Math.abs(Math.sin(ph)) * 13 * s : 0), s * fs, false);
    return g;
  }
  function lideresAtras(t, x0, y, s, anda, ph, o = {}) {
    let g = '';
    [[0, 0], [1, -190], [2, -380], [3, -560]].forEach(([i, dx], j) => {
      g += fig({ x: x0 + dx * s / 0.72, y: y + (j % 2) * 16, s, c: SACERDOTE(i), t, walk: anda ? ph + j * 1.1 : null, face: { look: o.look || [0.8, -0.1], blink: piscar(t, j + 0.7), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3 } }).tudo;
    });
    return g;
  }
  const xLeva = (t) => lerp(-420, 520, E.inOut(prog(t, T.leva - 0.2, T.fora + 0.3)) * 0.5 + prog(t, T.leva - 0.2, T.fora + 0.3) * 0.5);
  function scLeva(t) {
    const x = xLeva(t), ph = (x + 420) / 34;
    let s = pretorioFora(t, { hora: 'manha', soldados: true });
    s += lideresAtras(t, x - 560, VY + 20, 0.7, true, ph * 0.95);
    s += cortejo(t, x, VY, 0.78, true, ph);
    const k = E.inOut(prog(t, T.pret - 0.2, T.pret + 1.4));
    return out(olhar(s, lerp(x + 120, 760, k), lerp(720, 600, k), zl(k, 1.5, 1.08)), { vig: 1.1 });
  }

  // ================================================================ 20. "Os líderes ficaram do lado de fora"
  // Jesus sobe a escadaria com os soldados até a porta; os líderes param no pé da escada.
  function scFora(t) {
    let s = pretorioFora(t, { hora: 'manha', soldados: true });
    // a subida: do pé da escada (y 900) ao estrado (y 622), indo para a porta
    const sobe = (d, dx) => { const u = prog(t, T.fora - 1.0 + d, T.pes + 0.2 + d); return [lerp(470, 980, u) + dx, lerp(905, 622, E.inOut(u) * 0.3 + u * 0.7), u]; };
    const P = [sobe(0, 90), sobe(0.75, 0), sobe(1.5, -150)];   // soldado da frente, Jesus, soldado de trás
    const fig3 = [];
    const [x1, y1, u1] = P[0], [xj, yj, uj] = P[1], [x2, y2, u2] = P[2];
    const s1 = prof(y1), sj = prof(yj), s2 = prof(y2);
    const H = [x1 - 150 * s1, y1 - 175 * s1], J = { x: xj, y: yj, s: sj };
    fig3.push([y1, fig({ x: x1, y: y1, s: s1, c: SOLDADO(0), t, walk: u1 < 1 ? u1 * 22 : null, face: { look: [0.6, -0.3], blink: piscar(t, 0.2) }, armL: { to: noBoneco({ x: x1, y: y1, s: s1 }, false, H), hand: 'fist' }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(x1, y1, s1 * 0.92, false)]);
    fig3.push([yj, jesusPreso({ ...J, t, walk: uj < 1 ? uj * 22 + 0.8 : null, face: calmo(t, 0.4, { look: [0.4, 0.2] }), ponta: noBoneco(J, false, H) }).tudo]);
    fig3.push([y2, fig({ x: x2, y: y2, s: s2, c: SOLDADO(1), t, walk: u2 < 1 ? u2 * 22 + 1.6 : null, face: { look: [0.6, -0.3], blink: piscar(t, 1.3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(x2, y2, s2 * 0.92, false)]);
    // os líderes chegam ao pé da escada e param
    const uL = prog(t, T.fora - 0.25, T.fora + 1.0), xL = lerp(170, 330, E.out(uL));
    const lid = lideresAtras(t, xL, 1000, 0.72, uL < 1, uL * 14, { look: [0.75, -0.75] });
    fig3.sort((a, b) => a[0] - b[0]).forEach((f) => { s += f[1]; });
    s += lid;
    const k = E.inOut(prog(t, T.fora, T.pes));
    return out(olhar(s, lerp(700, 800, k), lerp(700, 620, k), zl(k, 1.32, 1.12)), { vig: 1.15 });
  }

  // ================================================================ 21. "Não podiam entrar, pra não ficarem impuros"
  // (a) os pés: as sandálias dos sacerdotes param na beira do primeiro degrau; um pé chega a erguer e volta
  function scPes(t) {
    let s = pretorioFora(t, { hora: 'manha' });
    const para = pw(21, 'entrar', -0.1), tI = pw(21, 'impuros', -0.35);
    const ergue = Math.sin(PI * prog(t, tI, tI + 0.9));
    [[640, 1, 0.2], [930, 0, 0], [1220, 2, 0.35]].forEach(([x, i, d]) => {
      const u = prog(t, T.pes - 0.2 + d, para + d), y = lerp(960, 902, E.out(u));
      const wk = u < 1 ? u * 12 : i === 0 ? ergue * PI / 2 : null;
      s += fig({ x, y, s: 0.72, c: SACERDOTE(i), t, walk: wk, armL: { to: [-108, -140], hand: 'mitt' }, armR: { to: [108, -140], hand: 'mitt' } }).tudo;
    });
    // uma faixa de luz na beira do degrau
    s += `<rect x="-600" y="872" width="3120" height="8" fill="#FFF1CF" opacity="${r3(0.35 + 0.3 * ergue)}"/>`;
    const k = E.inOut(prog(t, T.pes, T.recua));
    return out(olhar(s, lerp(880, 930, k), lerp(810, 820, k), zl(k, 2.6, 2.95)), { vig: 1.3 });
  }
  // (b) o rosto: o sacerdote recua com a mão aberta na frente do peito e olha para a porta com desprezo
  function scRecua(t) {
    let s = desfoca(olhar(pretorioFora(t, { hora: 'manha' }), 960, 470, 1.5), 'jzBlur7');
    const r = E.inOut(prog(t, T.recua + 0.05, T.recua + 0.6));
    const P = { x: 900, y: 1400, s: 2.05 };
    s += fig({ ...P, c: SACERDOTE(0), t, noShadow: true, lean: -5 * r, hx: -6 * r, tilt: -6 * r,
      face: { look: [0.35, -0.6], blink: piscar(t, 1.4), brow: [[0.15, 0.6 * r], [0.55, 0.1]], lid: 0.38, curve: -0.35, smirk: 0.3 * r, mw: 24 },
      armL: { to: [-118, -172], hand: 'mitt' }, armR: { to: kf2(t, [[T.recua, [110, -180]], [T.recua + 0.25, [160, -250]], [T.recua + 0.55, [150, -340], EZ.over]]), hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.recua, T.linha));
    return out(olhar(s, lerp(930, 900, k), lerp(540, 500, k), zl(k, 1.0, 1.14)), { vig: 1.3 });
  }

  // ================================================================ 22. "Iam pedir a morte de um homem, mas não podiam pisar naquele chão."
  // Visto de cima: a praça, a linha do primeiro degrau, a escadaria e a porta escura. Os sacerdotes, embaixo da linha,
  // com as sombras longas da manhã; acima dela, os soldados levam Jesus para dentro do escuro. A câmera sobe.
  function deCima(t) {
    let s = `<rect x="-800" y="-800" width="3520" height="3000" fill="#D9BE98"/>`;
    // lajes da praça
    for (let x = -800; x < 2720; x += 170) s += `<line x1="${x}" y1="560" x2="${x}" y2="1700" stroke="#BFA27C" stroke-width="5"/>`;
    for (let y = 640; y < 1700; y += 150) s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#BFA27C" stroke-width="5"/>`;
    // escadaria (de cima, faixas) e o estrado
    for (let k = 0; k < 6; k++) { const y = 560 - (k + 1) * 44; s += `<rect x="-800" y="${y}" width="3520" height="44" fill="${shade('#E6CDAA', 1 - k * 0.02)}" ${stk(4)}/><rect x="-800" y="${y + 36}" width="3520" height="8" fill="#000" opacity="0.1"/>`; }
    s += `<rect x="-800" y="-800" width="3520" height="1096" fill="#EAD5B6" ${stk(5)}/>`;
    // as colunas (de cima: círculos) e a porta escura
    PRET.COLUNAS.forEach((x) => { s += `<circle cx="${x}" cy="120" r="60" fill="#F1E2C8" ${stk(6)}/><circle cx="${x}" cy="120" r="44" fill="none" stroke="#C2A988" stroke-width="5" stroke-dasharray="10 9"/><circle cx="${x + 14}" cy="134" r="60" fill="#000" opacity="0.12"/>`; });
    s += `<rect x="790" y="-800" width="340" height="1010" fill="#1E1412" ${stk(6)}/><rect x="790" y="150" width="340" height="60" fill="#3A2820" opacity="0.6"/><path d="M 790 210 L 790 -200 L 840 -200 Q 830 0 812 210 Z M 1130 210 L 1130 -200 L 1080 -200 Q 1090 0 1108 210 Z" fill="#6E1F2A" ${stk(5)}/>`;
    return s;
  }
  // gente vista de cima: ombros e cabeça (turbante, capacete ou cabelo), com a sombra longa da manhã
  function deCimaGente(x, y, c, tipo, rot = 0, sombra = 1) {
    let g = `<ellipse cx="-70" cy="90" rx="58" ry="150" fill="#000" opacity="${r3(0.18 * sombra)}" transform="rotate(35 -70 90)"/>`;
    g += `<ellipse cx="0" cy="10" rx="94" ry="52" fill="${c.robe}" ${stk(5.5)}/><ellipse cx="0" cy="10" rx="94" ry="52" fill="url(#jzShBody)"/>` + [-1, 1].map((sd) => `<circle cx="${sd * 84}" cy="30" r="22" fill="${c.skin}" ${stk(4.5)}/>`).join('');
    if (tipo === 'sac') g += `<circle cx="0" cy="0" r="48" fill="${c.cloth}" ${stk(5)}/><path d="M -40 26 A 48 48 0 0 0 40 26" fill="none" stroke="${c.band}" stroke-width="11"/><path d="M -30 -18 Q 0 -36 30 -18 M -36 4 Q 0 -14 36 4" fill="none" stroke="${shade(c.cloth, 0.82)}" stroke-width="5" stroke-linecap="round"/>`;
    if (tipo === 'sold') g += `<circle cx="0" cy="0" r="42" fill="url(#jzBronze)" ${stk(5)}/><path d="M 0 -40 L 0 40" stroke="#B23A3A" stroke-width="16" stroke-linecap="round"/><path d="M 0 -40 L 0 40" ${stk(3)}/>`;
    if (tipo === 'jesus') g += `<circle cx="0" cy="0" r="42" fill="${c.hair}" ${stk(5)}/>` + [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${f1(Math.cos(i) * 26)}" cy="${f1(Math.sin(i) * 26)}" r="16" fill="${c.hair}"/>`).join('');
    return G(x, y, 1, g, rot);
  }
  function scLinha(t) {
    const tP = pw(22, 'pisar', -0.1), tM = pw(22, 'morte', -0.1);
    let s = deCima(t);
    // os sacerdotes embaixo da linha; o do meio se inclina até a linha e volta
    const inc = Math.sin(PI * prog(t, tM, tM + 1.2));
    [[560, 0], [790, 1], [1040, 2], [1280, 3]].forEach(([x, i], j) => { s += deCimaGente(x, 650 + (j % 2) * 14 - (j === 1 ? 26 * inc : 0), SACERDOTE(i), 'sac', -4 + j * 3); });
    // acima da linha, o cortejo sobe para a porta e entra no escuro
    const sobe = (d) => lerp(470, -60, E.inOut(prog(t, T.linha - 0.8 + d, T.fim - 0.9 + d)));
    const yS = sobe(0), yJ = sobe(0.75), y2 = sobe(1.5), some = (y) => clamp((y - 120) / 120);
    const fio = `<path d="M 950 ${f1(yJ - 40)} Q 965 ${f1((yJ + yS) / 2 + 10)} 980 ${f1(yS + 40)}" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M 950 ${f1(yJ - 40)} Q 965 ${f1((yJ + yS) / 2 + 10)} 980 ${f1(yS + 40)}" fill="none" stroke="#B08A5A" stroke-width="5" stroke-linecap="round"/>`;
    s += OP(some(y2), deCimaGente(900, y2, SOLDADO(1), 'sold', 0, 0.6)) + OP(some(yJ), fio + deCimaGente(950, yJ, JESUS, 'jesus', 0, 0.6)) + OP(some(yS), deCimaGente(990, yS, SOLDADO(0), 'sold', 0, 0.6));
    // a linha do degrau acende em "pisar naquele chão"
    const ac = E.out(prog(t, tP, tP + 0.3)) * (1 - 0.4 * prog(t, tP + 0.6, T.fim));
    s += `<line x1="-800" y1="560" x2="2720" y2="560" ${stk(7)}/>`;
    if (ac > 0.01) s += `<rect x="-800" y="548" width="3520" height="24" fill="url(#jzGlow)" opacity="${r3(ac)}"/><line x1="-800" y1="560" x2="2720" y2="560" stroke="#FFD86A" stroke-width="${f1(13 * ac)}" opacity="${r3(ac)}"/>`;
    const k = E.inOut(prog(t, T.linha, T.fim));
    const g = `<g transform="rotate(${f1(lerp(-4, 2, k))} 960 540)">${olhar(s, 960, lerp(560, 470, k), zl(k, 1.7, 1.05))}</g>`;
    return out(g, { vig: 1.4 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.manha, b: T.amarra, f: scManha, ref: [[seg(19), 'João 18:28']], cut: true },
    { a: T.amarra, b: T.leva, f: scAmarra, ref: null, cut: true },
    { a: T.leva, b: T.fora, f: scLeva, ref: null, cut: true },
    { a: T.fora, b: T.pes, f: scFora, ref: null, cut: true },
    { a: T.pes, b: T.recua, f: scPes, ref: null, cut: true },
    { a: T.recua, b: T.linha, f: scRecua, ref: null, cut: true },
    { a: T.linha, b: T.fim, f: scLinha, ref: null, cut: true },
  ];
  const som = [
    [T.manha, 'passaros', 0.35, T.amarra - T.manha], [T.manha, 'brisa', 0.3, T.leva - T.manha], [T.manha + 0.1, 'sino_grave', 0.3],
    [T.amarra, 'whoosh2', 0.25], [pw(19, 'amarraram', -0.05), 'agarra', 0.45], [pw(19, 'amarraram', 0.05), 'pano', 0.3],
    [T.leva, 'passos_b', 0.45, T.fora - T.leva], [T.pret, 'whoosh2', 0.3], [T.leva, 'multidao', 0.12, T.pes - T.leva],
    [T.fora, 'passos_b', 0.4, T.pes - T.fora],
    [T.pes, 'passos_terra', 0.45, pw(21, 'entrar') - T.pes], [pw(21, 'impuros', -0.35), 'pano', 0.3],
    [T.recua, 'whoosh2', 0.3], [T.recua + 0.1, 'pano', 0.35],
    [T.linha, 'riser', 0.3], [pw(22, 'morte', -0.1), 'coracao', 0.4], [T.linha + 1.5, 'passos_b', 0.25, 2.2],
    [pw(22, 'pisar', -0.1), 'marca', 0.45], [pw(22, 'pisar', -0.1), 'baque', 0.4],
  ];
  return { cenas, som };
})();
