// Bloco 6: a 4ª frase, "o que o pessoal da igreja vai dizer?" (frases 51 a 65). De LIMITES[5] (at(51)) a LIMITES[6] (at(66)).
// Planos: o cartão da 4ª frase; a igreja de hoje (a pessoa de hoje senta no banco e a fileira da frente cochicha);
// Jesus comendo com publicanos e "pecadores" e os religiosos reclamando (Lucas 15:1-2); o religioso de braços cruzados
// e, num giro de câmera, o filho mais velho igual; ele volta do campo ao entardecer e ouve a festa; pergunta a um servo;
// a raiva e o "não quis entrar"; o pai sai pela porta, a memória da corrida e a saída devagar até o mais velho;
// a reclamação ("como um escravo"); a tela dividida (os dois filhos e o trabalho); "esse seu filho"; a resposta do pai;
// "este seu irmão"; a história sem fim (a porta acesa, ele do lado de fora); a igreja de novo e, por último, o pai
// com a mão no ombro do mais velho.
const BLOCO_6 = (() => {
  // ---------------------------------------------------------------- atalhos
  const ctr = (s, cx, cy, z, tx = 0, ty = 0) => cam(s, cx, cy, z, 960 - cx + tx, 540 - cy + ty);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  // ponto do quadro -> coordenadas do boneco (para mirar a mão)
  const local = (o, wx, wy) => { const a = -(o.lean || 0) * PI / 180, dx = wx - o.x, dy = wy - o.y, rx = (dx * Math.cos(a) - dy * Math.sin(a)) / o.s, ry = (dx * Math.sin(a) + dy * Math.cos(a)) / o.s; return [o.flip ? -rx : rx, ry]; };
  const escurece = (op, cor = '#08040A') => (op > 0.004 ? `<rect x="-700" y="-600" width="3320" height="2300" fill="${cor}" opacity="${r3(op)}"/>` : '');
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // os braços cruzados no peito (coordenadas do boneco)
  const CRUZA = { armL: { to: [52, -196], front: true, hand: 'fist' }, armR: { to: [-52, -206], front: true, hand: 'fist' } };
  // face de quem reclama
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.55 * k, 0], [0.55 * k, 0]], curve: -0.35 * k, ...o });

  // ---------------------------------------------------------------- gente da igreja de hoje (roupa comum)
  const IGREJA = (i) => ({ skin: PELE[(i + 2) % 6], hair: ['#2A1D16', '#5A4636', '#9C958C', '#1E1612'][i % 4], hairType: ['short', 'jez', 'short', 'jez'][i % 4],
    earrings: i % 2 === 1, beard: i === 2, beardLen: 4, robe: ['#6E7A8A', '#A0526A', '#5E6B4C', '#8A6A9A'][i % 4], sleeve: ['#5E6878', '#8A465A', '#4E5A40', '#765A84'][i % 4], shoe: '#2A2A2A' });

  // ---------------------------------------------------------------- cenários
  // A igreja de hoje, vista do altar para os bancos: parede clara, janelas altas com luz, uma cruz simples de madeira.
  function igreja(t) {
    let s = rect(-500, -400, 2920, 1900, '#EDE3D2');
    s += rect(-500, -400, 2920, 260, '#D9CBB2') + `<line x1="-500" y1="-140" x2="2420" y2="-140" ${stk(6)}/>`;
    [140, 560, 1360, 1780].forEach((x) => {
      s += `<path d="M ${x - 80} 470 L ${x - 80} 40 A 80 80 0 0 1 ${x + 80} 40 L ${x + 80} 470 Z" fill="#CFE4F2" ${stk(7)}/><line x1="${x}" y1="-40" x2="${x}" y2="470" stroke="${OL}" stroke-width="5"/><line x1="${x - 80}" y1="230" x2="${x + 80}" y2="230" stroke="${OL}" stroke-width="5"/>`;
      s += `<path d="M ${x - 76} 60 L ${x + 76} 60 L ${x + 230} 1300 L ${x - 330} 1300 Z" fill="url(#jzBeam)" opacity="0.35"/>`;
    });
    // a cruz simples na parede do fundo
    s += `<rect x="938" y="40" width="44" height="300" rx="6" fill="#8A5A33" ${stk(6)}/><rect x="870" y="110" width="180" height="40" rx="6" fill="#8A5A33" ${stk(6)}/>`;
    s += rect(-500, 520, 2920, 1000, '#C9B08A') + `<line x1="-500" y1="520" x2="2420" y2="520" ${stk(6)}/>`;
    return s;
  }
  // banco de madeira: o encosto cobre quem está sentado atrás dele. topo: y do alto do encosto.
  function banco(x0, x1, topo, alto = 1100) {
    return `<rect x="${x0}" y="${topo}" width="${x1 - x0}" height="${alto}" rx="10" fill="#8A5A33" ${stk(7)}/><rect x="${x0 + 14}" y="${topo + 10}" width="${x1 - x0 - 28}" height="14" rx="6" fill="#A8743F"/>` +
      `<line x1="${x0}" y1="${topo + 70}" x2="${x1}" y2="${topo + 70}" stroke="#6B4426" stroke-width="5"/>`;
  }
  // Casa do pai à noite, com o pé em (x, base): paredes de pedra clara, teto plano, porta em arco e duas janelas.
  // o: porta (0 a 1: a luz que sai), festa (0 a 1: sombras dançando nas janelas), notas (0 a 1)
  function casaPai(t, x, base, s, o = {}) {
    const P = (dx, dy) => `${f1(x + dx * s)} ${f1(base + dy * s)}`;
    const luz = o.porta ?? 1, festa = o.festa ?? 1;
    let g = brilho(x, base - 220 * s, 900 * s, 0.35 * luz + 0.15 * festa);
    g += `<path d="M ${P(-420, 0)} L ${P(-420, -420)} L ${P(420, -420)} L ${P(420, 0)} Z" fill="#8E7A66" ${stk(8 * s)}/>`;
    g += `<path d="M ${P(-450, -420)} L ${P(450, -420)} L ${P(450, -380)} L ${P(-450, -380)} Z" fill="#6E5A48" ${stk(7 * s)}/>`;
    const r = rng(17);
    for (let i = 0; i < 18; i++) { const bx = -390 + r() * 760, by = -380 + r() * 340; g += `<rect x="${f1(x + bx * s)}" y="${f1(base + by * s)}" width="${f1(70 * s)}" height="${f1(34 * s)}" rx="${f1(6 * s)}" fill="#7E6A56" opacity="0.6"/>`; }
    // as janelas: luz quente e sombras de gente dançando
    [-250, 250].forEach((dx, k) => {
      const jx = x + dx * s, jy = base - 270 * s, id = 'b6j' + (UID++);
      g += `<clipPath id="${id}"><rect x="${f1(jx - 75 * s)}" y="${f1(jy - 70 * s)}" width="${f1(150 * s)}" height="${f1(140 * s)}" rx="${f1(10 * s)}"/></clipPath>`;
      g += `<rect x="${f1(jx - 75 * s)}" y="${f1(jy - 70 * s)}" width="${f1(150 * s)}" height="${f1(140 * s)}" rx="${f1(10 * s)}" fill="#FFD98A"/>`;
      g += `<g clip-path="url(#${id})">`;
      for (let d = 0; d < 3; d++) {
        const ph = t * 6 + d * 2.1 + k, bx = jx + (-50 + d * 50 + Math.sin(ph * 0.5) * 16) * s, by = jy + (40 - Math.abs(Math.sin(ph)) * 18 * festa) * s;
        g += `<circle cx="${f1(bx)}" cy="${f1(by - 70 * s)}" r="${f1(16 * s)}" fill="#6A3A22" opacity="${r3(0.55 * festa)}"/><rect x="${f1(bx - 18 * s)}" y="${f1(by - 54 * s)}" width="${f1(36 * s)}" height="${f1(90 * s)}" rx="${f1(14 * s)}" fill="#6A3A22" opacity="${r3(0.55 * festa)}"/>`;
        g += `<line x1="${f1(bx - 16 * s)}" y1="${f1(by - 40 * s)}" x2="${f1(bx - (34 + 14 * Math.sin(ph)) * s)}" y2="${f1(by - (80 + 20 * Math.sin(ph)) * s)}" stroke="#6A3A22" stroke-width="${f1(10 * s)}" stroke-linecap="round" opacity="${r3(0.55 * festa)}"/>`;
      }
      g += `</g><rect x="${f1(jx - 75 * s)}" y="${f1(jy - 70 * s)}" width="${f1(150 * s)}" height="${f1(140 * s)}" rx="${f1(10 * s)}" fill="none" ${stk(7 * s)}/>`;
    });
    // a porta em arco, aberta, com a luz da festa
    const pd = `M ${P(-90, 0)} L ${P(-90, -190)} A ${f1(90 * s)} ${f1(90 * s)} 0 0 1 ${P(90, -190)} L ${P(90, 0)} Z`;
    g += `<path d="${pd}" fill="#2A1A14" ${stk(7 * s)}/><path d="${pd}" fill="#FFE3A0" opacity="${r3(luz)}"/>`;
    if (luz > 0.05) g += `<path d="M ${P(-90, 0)} L ${P(90, 0)} L ${P(330, 260)} L ${P(-330, 260)} Z" fill="#FFD98A" opacity="${r3(0.35 * luz)}"/>`;
    if ((o.notas ?? 1) > 0) g += notas(x + 260 * s, base - 380 * s, t, o.notas ?? 1, 5) + notas(x - 280 * s, base - 380 * s, t + 1.3, (o.notas ?? 1) * 0.8, 4);
    return g;
  }
  // a noite do lado de fora da casa (céu, morros, chão)
  function noiteFora(t, o = {}) {
    let s = ceu('noite', t, { luaX: o.luaX ?? 300, luaY: 170, yMax: 520 });
    s += hills(620, 50, 0.003, 61, '#2A2330', 0, -700, 2620) + hills(680, 30, 0.005, 63, '#241E2A', 0, -700, 2620);
    s += rect(-700, 700, 3320, 900, '#3A2E28') + `<line x1="-700" y1="700" x2="2620" y2="700" ${stk(6)}/>`;
    return s;
  }
  // o campo ao entardecer (o mais velho volta do trabalho)
  function campoTarde(t, o = {}) {
    let s = ceu('tarde', t, { solX: o.solX ?? 1650, solY: 360 });
    s += hills(600, 60, 0.0028, 71, '#C8A47C', 0, -700, 2620) + hills(650, 40, 0.004, 73, '#B48E66', 0, -700, 2620);
    s += rect(-700, 680, 3320, 900, '#A88A5A') + `<line x1="-700" y1="680" x2="2620" y2="680" ${stk(6)}/>`;
    const r = rng(77);
    for (let i = 0; i < 9; i++) { const y = 720 + i * 46; s += `<path d="M -700 ${y} Q 960 ${y - 20} 2620 ${y}" stroke="#8E7048" stroke-width="${f1(4 + i)}" fill="none" opacity="0.5"/>`; }
    for (let i = 0; i < 26; i++) { const x = -600 + r() * 3100, y = 700 + r() * 420; s += `<path d="M ${f1(x)} ${f1(y)} q 4 -22 0 -36 M ${f1(x + 8)} ${f1(y)} q 6 -18 12 -30" stroke="#6E5A34" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // enxada na mão (prop do braço): cabo comprido e lâmina
  const enxada = (ang = 0) => (x, y, a) => {
    const b = a + ang, cx = Math.cos(b), sy = Math.sin(b), x1 = x + cx * 150, y1 = y + sy * 150, x0 = x - cx * 90, y0 = y - sy * 90;
    return `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="#9A6A3A" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M ${f1(x1)} ${f1(y1)} l ${f1(-sy * 50 + cx * 8)} ${f1(cx * 50 + sy * 8)} l ${f1(cx * 34)} ${f1(sy * 34)} Z" fill="#8A8A90" ${stk(5)}/>`;
  };

  // ================================================================ 51. o cartão da 4ª frase
  const scCartao = (t) => capitulo(t, at(51), 4, 'O que o pessoal da | igreja vai dizer?');

  // ================================================================ 52 e 65. a igreja de hoje
  // a fileira do fundo (A, topo do banco em y 600) e a da frente (B, topo em y 800)
  const RA = 600, SA = 0.6, RB = 800, SB = 0.82;
  function cenaIgreja(t, o) {
    let s = igreja(t);
    // fileira A: dois desconhecidos e a pessoa de hoje
    s += fig({ x: 380, y: RA + 240 * SA, s: SA, c: IGREJA(3), t, face: { blink: piscar(t, 3), look: [0.2, 0] } }).tudo;
    s += fig({ x: 640, y: RA + 240 * SA, s: SA, c: IGREJA(2), t, face: { blink: piscar(t, 4), look: [0.1, 0] } }).tudo;
    const hx = o.hx, hy = RA + lerp(110, 240, o.senta) * SA;
    const hoje = fig({ x: hx, y: hy, s: SA, c: HOJE, t, walk: o.andando ? t * 9 : null, flip: o.andando, lean: o.andando ? 3 : 0,
      face: { blink: piscar(t, 1), look: o.hojeLook || [-0.2, 0.3], brow: [[-0.4, 0.3], [-0.4, 0.3]], curve: -0.25, lid: 0.15 } });
    s += hoje.tudo;
    s += banco(-300, 2220, RA);
    // fileira B: três pessoas da igreja, que se viram para olhar e cochicham
    const v = o.vira, c = o.cochicha;
    const P1 = { x: 620, y: RB + 240 * SB, s: SB }, P2 = { x: 940, y: RB + 240 * SB, s: SB }, P3 = { x: 1290, y: RB + 240 * SB, s: SB };
    const a1 = fig({ ...P1, c: IGREJA(1), t, lean: 8 * c, hx: 10 * c, tilt: lerp(0, 9, c) + lerp(0, -6, v),
      face: { blink: piscar(t, 6), look: L2([0, 0], [0.85, -0.55], Math.max(v, c * 0.3)), brow: [[0.25 * v, 0.1], [-0.2 * v, 0.5 * v]], smirk: 0.6 * c, open: c > 0.3 ? 0.25 + 0.2 * Math.abs(Math.sin(t * 16)) : 0 },
      armR: c > 0.02 ? { to: L2([108, -128], [52, -360], c), front: true, hand: 'open' } : null });
    const a2 = fig({ ...P2, c: IGREJA(0), t, tilt: lerp(0, -7, c), hx: -6 * c,
      face: { blink: piscar(t, 7), look: L2([0, 0], [0.75, -0.6], v), brow: [[-0.1, 0.4 * v], [0.3 * v, 0.2]], curve: lerp(0, -0.2, v) } });
    const a3 = fig({ ...P3, c: IGREJA(2), t, tilt: lerp(0, 6, v),
      face: { blink: piscar(t, 8), look: L2([0, 0], [-0.1, -0.85], v), brow: [[0.4 * v, 0], [0.4 * v, 0]], curve: -0.3 * v, lid: 0.25 * v },
      ...(v > 0.5 ? CRUZA : {}) });
    s += a1.tudo + a2.tudo + a3.tudo;
    s += banco(-300, 2220, RB);
    return s;
  }
  function scIgreja(t) {
    const T0 = at(52), tOl = wt(52, 'olhares') - 0.1, tCo = wt(52, 'cochichar') - 0.1, tSe = wt(52, 'sentar') - 0.15;
    const anda = E.inOut(prog(t, T0, tSe)), senta = E.inOut(prog(t, tSe, tSe + 0.6));
    const hx = lerp(-200, 1480, anda);
    const s = cenaIgreja(t, { hx, senta, andando: anda > 0.01 && anda < 0.99, vira: E.inOut(prog(t, tOl, tOl + 0.45)), cochicha: E.inOut(prog(t, tCo, tCo + 0.4)), hojeLook: [lerp(0.6, -0.3, senta), lerp(0, 0.4, senta)] });
    const u = prog(t, T0, at(53));
    return out(ctr(s, lerp(960, 1060, E.inOut(u)), lerp(520, 600, E.inOut(u)), zl(E.inOut(u), 1.0, 1.18)), { vig: 1.05 });
  }
  function scIgrejaFim(t) {
    const T0 = at(65), tTo = wt(65, 'torto') - 0.1;
    const v = 1, c = E.inOut(prog(t, tTo, tTo + 0.4));
    const s = cenaIgreja(t, { hx: 1480, senta: 1, andando: false, vira: v, cochicha: c, hojeLook: [-0.1, 0.55] });
    const u = prog(t, T0, sub(65, 1)[0]);
    return out(ctr(s, lerp(1150, 1300, u), lerp(520, 470, u), zl(E.inOut(u), 1.35, 1.6)), { vig: 1.15 });
  }

  // ================================================================ 53. Jesus come com eles; os religiosos reclamam (Lucas 15:1-2)
  function patio(t) {
    let s = ceu('dia', t, { nuvens: true });
    s += hills(560, 40, 0.003, 91, '#D8C49C', 0, -700, 2620);
    // muro de casa e uma figueira
    s += rect(-700, 360, 3320, 380, '#D9C2A0') + `<line x1="-700" y1="360" x2="2620" y2="360" ${stk(6)}/>`;
    const r = rng(93);
    for (let i = 0; i < 24; i++) s += `<rect x="${f1(-600 + r() * 3000)}" y="${f1(380 + r() * 320)}" width="80" height="36" rx="7" fill="#C8AE88" opacity="0.6"/>`;
    s += rect(-700, 740, 3320, 900, '#CDB38E') + `<line x1="-700" y1="740" x2="2620" y2="740" ${stk(6)}/>`;
    return s;
  }
  const mesa = (x, y, s) => `<rect x="${f1(x - 300 * s)}" y="${f1(y - 40 * s)}" width="${f1(600 * s)}" height="${f1(40 * s)}" rx="${f1(10 * s)}" fill="#8A5A33" ${stk(6 * s)}/>` +
    `<rect x="${f1(x - 270 * s)}" y="${f1(y)}" width="${f1(540 * s)}" height="${f1(70 * s)}" fill="#5A3A22" ${stk(6 * s)}/>` + paes(x - 120 * s, y - 40 * s, 0.9 * s, 3) + jar(x + 150 * s, y - 40 * s, 0.7 * s) + tacaSvg(x + 40 * s, y - 40 * s, 0.8 * s);
  function scComem(t) {
    const T0 = at(53), tRe = wt(53, 'religiosos') - 0.15;
    let s = patio(t);
    const ri = E.inOut(prog(t, T0 + 0.2, T0 + 1.2));
    // Jesus no meio, de pé, com o pão na mão; publicanos e "pecadores" em volta, rindo e comendo
    const J = { x: 760, y: 900, s: 0.95 };
    const pao = EZ.over(prog(t, T0 + 0.3, T0 + 0.8));
    const jesus = fig({ ...J, c: JESUS, t, bob: Math.sin(t * 1.8) * 2,
      face: { blink: piscar(t, 2), look: [lerp(-0.4, 0.3, ri), 0.1], curve: 0.45, eyes: Math.sin(t * 0.9) > 0.6 ? 'feliz' : null },
      armR: { to: L2([108, -128], [150, -250], pao), hand: 'mitt', prop: (x, y) => paoSvg(x + 10, y - 18, 0.55) }, armL: { to: [-112, -150] } });
    const P = [[330, 860, 0.8, 0], [520, 920, 0.88, 1], [1010, 920, 0.88, 2], [1200, 870, 0.78, 3]];
    let gente = '';
    P.forEach(([x, y, sc, i]) => {
      const rindo = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
      gente += fig({ x, y, s: sc, c: PECADOR(i), t, flip: x > J.x, bob: -Math.abs(Math.sin(t * 4 + i)) * 4 * rindo,
        face: { blink: piscar(t, 10 + i), look: [x < J.x ? 0.6 : -0.6, 0.1], curve: 0.5, open: 0.25 * rindo, eyes: rindo > 0.85 ? 'feliz' : null },
        armR: i % 2 ? { to: [70, -330], front: true, prop: (hx, hy) => paoSvg(hx, hy - 14, 0.45) } : null }).tudo;
    });
    s += gente + jesus.tudo + mesa(760, 1010, 0.95);
    // os religiosos à direita, de braços cruzados, cochichando entre si
    const rl = E.inOut(prog(t, tRe, tRe + 0.4));
    [[1460, 880, 0.8, 0], [1630, 900, 0.84, 1]].forEach(([x, y, sc, i]) => {
      s += fig({ x, y, s: sc, c: RELIGIOSO(i), t, flip: true, tilt: i ? -6 * rl : 6 * rl,
        face: bravo(t, 20 + i, 0.4 + 0.6 * rl, { look: [i ? 0.5 : 0.9, 0.1] }), ...CRUZA }).tudo;
    });
    const u = prog(t, T0, tRe + 0.6);
    return out(ctr(s, lerp(860, 1180, E.inOut(prog(t, tRe - 0.4, tRe + 0.8))), 600, zl(E.inOut(u), 1.08, 1.12)), { vig: 1 });
  }
  function scReclamam(t) {
    const T0 = wt(53, 'Este') - 0.3, tQ = wt(53, 'Este'), tPe = wt(53, 'pecadores');
    let s = patio(t) + escurece(0.08, '#3A2010');
    // de perto: o que fala aponta para o lado de Jesus (fora do quadro, à esquerda); o outro concorda
    const A = { x: 820, y: 1080, s: 1.25 }, B = { x: 1260, y: 1110, s: 1.15 };
    const ap = EZ.over(prog(t, tPe - 0.25, tPe + 0.1));
    const fala = falaEntre(t, tQ, fim(53));
    s += fig({ ...B, c: RELIGIOSO(1), t, flip: true, tilt: -5, face: bravo(t, 31, 0.8, { look: [-0.7, 0.1], lid: 0.3 }), ...CRUZA }).tudo;
    s += fig({ ...A, c: RELIGIOSO(0), t, tilt: 4, lean: -3 * ap,
      face: bravo(t, 30, 1, { look: [-0.85, 0], open: fala, lid: 0.2 }),
      armR: { to: [100, -200] }, armL: { to: L2([-110, -140], [-240, -300], ap), hand: ap > 0.3 ? 'point' : 'mitt' } }).tudo;
    return out(ctr(s, 1000, 600, 1.0 + 0.05 * prog(t, T0, at(54))), { vig: 1.2 });
  }

  // ================================================================ 54. parecido com eles: o religioso de braços cruzados e o mais velho
  function scParecido(t) {
    const T0 = at(54), tGi = sub(54, 2)[0] - 0.35, giro = E.inOut(prog(t, tGi, tGi + 0.4)), vel = Math.sin(giro * PI);
    // à esquerda do "mundo", o religioso no pátio; à direita (x + 2000), o mais velho no campo, na mesma pose
    let esq = patio(t) + fig({ x: 960, y: 960, s: 1.15, c: RELIGIOSO(0), t, face: bravo(t, 40, 0.8, { look: [0.3, 0.05] }), ...CRUZA }).tudo;
    let dir = campoTarde(t, { solX: 1500 }) + fig({ x: 960, y: 960, s: 1.15, c: IRMAO, t, face: bravo(t, 41, 0.7, { look: [-0.3, 0.05] }), ...CRUZA }).tudo;
    const dx = -2200 * giro, idC = 'b6c' + (UID++);
    const clip = `<clipPath id="${idC}"><rect x="-20" y="-20" width="1960" height="1120"/></clipPath>`;
    let s = clip + `<g transform="translate(${f1(dx)} 0)"><g clip-path="url(#${idC})">${esq}</g></g><g transform="translate(${f1(dx + 2200)} 0)"><g clip-path="url(#${idC})">${dir}</g></g>`;
    if (vel > 0.05) s = `<g filter="url(#jzBlurH)" opacity="${r3(1)}">${s}</g>`;
    return out(ctr(s, 960, 560, 1.0 + 0.04 * prog(t, T0, at(55))), { vig: 1 });
  }

  // ================================================================ 55. ele volta do campo e ouve a música
  function scVolta(t) {
    const T0 = at(55), tOu = wt(55, 'ouviu') - 0.1, para = E.inOut(prog(t, tOu - 0.2, tOu + 0.2));
    let s = campoTarde(t, { solX: 1700 });
    s += `<g opacity="0.95">${casaPai(t, 420, 700, 0.62, { porta: 0.6, festa: 1, notas: clamp(prog(t, tOu - 0.6, tOu)) })}</g>`;
    const anda = prog(t, T0, tOu), x = lerp(1500, 1080, anda);
    const ir = fig({ x, y: 900, s: 0.9, c: IRMAO, t, walk: para < 0.98 ? t * 8 : null, flip: true, tilt: lerp(0, -8, para),
      face: { blink: piscar(t, 42), look: [lerp(-0.2, -0.9, para), lerp(0.1, -0.2, para)], brow: [[-0.2 * para, 0.4 * para], [-0.2 * para, 0.4 * para]], open: 0 },
      armR: { to: [60, -330], hand: 'mitt', prop: enxada(1.6) } });
    s += ir.tudo;
    return out(ctr(s, lerp(1150, 900, prog(t, T0, at(56))), 560, zl(prog(t, T0, at(56)), 1.0, 1.08)), { vig: 1.05 });
  }

  // ================================================================ 56. pergunta a um servo
  function scServo(t) {
    const T0 = at(56), tE = sub(56, 1)[0], tFe = wt(56, 'festa');
    let s = noiteFora(t, { luaX: 1650 });
    s += casaPai(t, 960, 700, 0.75, { porta: 0.8, festa: 1 });
    const fSv = falaEntre(t, tE, fim(56)), fIr = falaEntre(t, seg(56), sub(56, 0)[1]);
    const sv = fig({ x: 1300, y: 940, s: 0.95, c: SERVO(1), t, flip: true, bob: -Math.abs(Math.sin(t * 5)) * 3,
      face: { blink: piscar(t, 50), look: [-0.7, 0], curve: 0.55, open: fSv },
      armL: { to: [-230, -330], hand: 'open', front: true } });
    const zang = E.inOut(prog(t, tFe - 0.2, tFe + 0.4));
    const ir = fig({ x: 640, y: 950, s: 1.0, c: IRMAO, t,
      face: { blink: piscar(t, 51), look: [0.7, lerp(0, 0.15, zang)], open: fIr, brow: [[0.6 * zang, 0], [0.6 * zang, 0]], curve: lerp(0, -0.45, zang), lid: 0.2 * zang },
      armR: { to: [96, -150], prop: enxada(1.5) } });
    s += sv.tudo + ir.tudo;
    return out(ctr(s, 970, 610, 1.15 + 0.06 * prog(t, T0, at(57))), { vig: 1.2 });
  }

  // ================================================================ 57. "não quis entrar"
  function scRaiva(t) {
    const T0 = at(57), tNa = wt(57, 'não') - 0.05, vira = E.inOut(prog(t, tNa, tNa + 0.45));
    let s = noiteFora(t, { luaX: 1700 });
    s += casaPai(t, 400, 760, 0.85, { porta: 1, festa: 1 });
    s += escurece(0.25, '#0A0612');
    const ir = fig({ x: 1180, y: 1180, s: 1.5, c: IRMAO, t, flip: vira > 0.5, tilt: lerp(-4, 3, vira),
      face: { blink: piscar(t, 60), look: [lerp(-0.6, 0.3, vira), 0.1], brow: [[0.8, 0], [0.8, 0]], curve: -0.55, lid: 0.25 },
      ...(vira > 0.5 ? CRUZA : { armL: { to: [-100, -110], hand: 'fist' }, armR: { to: [100, -110], hand: 'fist' } }) });
    s += ir.tudo;
    const [tx, ty] = tremor(t, tNa + 0.1, 6, 0.3);
    return out(ctr(s, 1080, 560, 1.0 + 0.05 * prog(t, T0, at(58)), tx, ty), { vig: 1.4 });
  }

  // ================================================================ 58. o pai sai pela segunda vez
  function scPaiSai(t) {
    const T0 = at(58), sai = E.inOut(prog(t, T0 + 0.2, T0 + 1.6));
    let s = noiteFora(t, { luaX: 1600 });
    s += casaPai(t, 960, 760, 1.0, { porta: 1, festa: 1, notas: 0.7 });
    const pai = fig({ x: 960, y: lerp(740, 900, sai), s: lerp(0.78, 0.95, sai), c: PAI, t, walk: sai < 0.98 ? t * 7 : null,
      face: { blink: piscar(t, 70), look: [0.5, 0.1], brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: 0.05 } });
    s += pai.tudo;
    return out(ctr(s, 960, 560, 1.12), { vig: 1.2 });
  }
  function scMemoriaCorre(t) {
    const t0 = wt(58, 'Saiu') - 0.2, k = prog(t, t0, wt(58, 'Agora') - 0.2);
    let s = ceu('dia', t) + hills(600, 50, 0.003, 101, '#CDB98E', 0, -700, 2620) + rect(-700, 700, 3320, 900, '#D9BE90');
    s += `<path d="M -700 1000 C 300 900 900 780 2620 720" stroke="#C6A574" stroke-width="140" fill="none"/>`;
    const px = lerp(300, 1050, E.inOut(k));
    s += fig({ x: px, y: 880, s: 0.85, c: PAI, t, walk: t * 16, lean: 12, cloakWind: 0.6,
      face: { look: [0.8, 0], open: 0.35, brow: [[-0.4, 0.5], [-0.4, 0.5]] },
      armL: { to: [60, -260] }, armR: { to: [210, -300], hand: 'open', front: true } }).tudo;
    s += fig({ x: 1560, y: 820, s: 0.62, c: FILHO_TRAPO, t, face: { look: [-0.6, 0.1], lid: 0.3, curve: -0.2 } }).tudo;
    return memoria(ctr(s, 960, 560, 1.05), t, t0);
  }
  function scPaiVai(t) {
    const T0 = wt(58, 'Agora') - 0.2, anda = E.inOut(prog(t, T0, at(59) - 0.1));
    let s = noiteFora(t, { luaX: 1700 });
    s += casaPai(t, 1500, 760, 0.8, { porta: 1, festa: 1, notas: 0.6 });
    const pai = fig({ x: lerp(1380, 900, anda), y: 920, s: 0.95, c: PAI, t, flip: true, walk: anda < 0.98 ? t * 5 : null,
      face: { blink: piscar(t, 71), look: [-0.7, 0.1], brow: [[-0.35, 0.35], [-0.35, 0.35]], curve: 0 } });
    const ir = fig({ x: 420, y: 930, s: 0.98, c: IRMAO, t, face: { blink: piscar(t, 72), look: [-0.3, 0.1], brow: [[0.6, 0], [0.6, 0]], curve: -0.4 }, ...CRUZA });
    s += escurece(0.15, '#0A0612') + ir.tudo + pai.tudo;
    return out(ctr(s, lerp(1000, 760, anda), 570, 1.08), { vig: 1.25 });
  }

  // ================================================================ 59. "como um escravo"
  function scReclama(t) {
    const T0 = at(59), tQ = wt(59, 'todos'), tEs = wt(59, 'escravo'), tNu = wt(59, 'nunca');
    let s = noiteFora(t, { luaX: 1750 }) + casaPai(t, 1650, 740, 0.7, { porta: 1, festa: 1, notas: 0.5 });
    const fala = falaEntre(t, tQ, fim(59)), bate = EZ.over(prog(t, tEs - 0.15, tEs + 0.15)), conta = E.inOut(prog(t, tNu - 0.1, tNu + 0.3));
    const ir = fig({ x: 760, y: 1050, s: 1.25, c: IRMAO, t, tilt: 3 - 6 * bate,
      face: { blink: piscar(t, 80), look: [0.6, 0], open: fala, brow: [[0.7, 0.1], [0.7, 0.1]], curve: -0.4 },
      armL: { to: L2([-110, -140], [-20, -230], bate), hand: 'fist', front: bate > 0.5 },
      armR: { to: L2([110, -150], [210, -330], conta), hand: conta > 0.4 ? 'point' : 'mitt' } });
    const pai = fig({ x: 1380, y: 1030, s: 1.1, c: PAI, t, flip: true,
      face: { blink: piscar(t, 81), look: [-0.7, 0.1], brow: [[-0.4, 0.3], [-0.4, 0.3]], curve: -0.05, lid: 0.15 } });
    s += escurece(0.12) + pai.tudo + ir.tudo;
    return out(ctr(s, lerp(900, 1000, prog(t, T0, at(60))), 600, 1.12), { vig: 1.25 });
  }

  // ================================================================ 60. os dois filhos: trabalho e pagamento (tela dividida)
  function painelIrmao(t) {
    let s = ceu('dia', t, { nuvens: false }) + `<circle cx="1500" cy="160" r="90" fill="#FFF3C4"/>` + rect(-700, 640, 3320, 900, '#A88A5A');
    const sw = Math.sin(t * 4), golpe = Math.max(0, sw);
    s += fig({ x: 960, y: 940, s: 1.05, c: IRMAO, t, lean: 6 * golpe, bob: 6 * golpe,
      face: { blink: piscar(t, 90), look: [0.2, 0.6], brow: [[0.3, 0], [0.3, 0]], curve: -0.3, sweat: true, t },
      armR: { to: L2([120, -330], [150, -90], golpe), prop: enxada(lerp(-1.3, 0.6, golpe)) }, armL: { to: L2([40, -300], [60, -120], golpe), front: true } }).tudo;
    return s;
  }
  function painelNovo(t, tEm) {
    let s = ceu('tarde', t, { solX: 1500 }) + hills(600, 50, 0.003, 111, '#C8A47C', 0, -700, 2620) + rect(-700, 680, 3320, 900, '#B49A6E');
    const fala = falaEntre(t, tEm - 0.4, tEm + 0.6);
    s += fig({ x: 960, y: 940, s: 1.05, c: FILHO_TRAPO, t, walk: t * 5, lean: 5,
      face: { blink: piscar(t, 91), look: [0.1, 0.65], lid: 0.35, curve: -0.3, open: fala, brow: [[-0.5, 0.4], [-0.5, 0.4]] },
      armL: { to: [-80, -150] }, armR: { to: [80, -150] } }).tudo;
    return s;
  }
  function scDivide(t) {
    const T0 = at(60), tSp = sub(60, 1)[0] - 0.1, tEm = wt(60, 'empregado'), tPa = wt(60, 'Parece') - 0.1, tPg = wt(60, 'pagamento') - 0.1;
    const div = E.inOut(prog(t, tSp, tSp + 0.5));
    const xm = lerp(1920, 960, div);
    const idA = 'b6dA' + (UID++), idB = 'b6dB' + (UID++);
    let s = `<clipPath id="${idA}"><rect x="-10" y="-10" width="${f1(xm + 10)}" height="1100"/></clipPath><clipPath id="${idB}"><rect x="${f1(xm)}" y="-10" width="1940" height="1100"/></clipPath>`;
    s += `<g clip-path="url(#${idA})"><g transform="translate(${f1(lerp(0, -480, div))} 0)">${painelIrmao(t)}</g></g>`;
    if (div > 0.01) s += `<g clip-path="url(#${idB})"><g transform="translate(${f1(lerp(960, 480, div))} 0)">${painelNovo(t, tEm)}</g></g>`;
    if (div > 0.01) s += `<line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" stroke="#F6EEDC" stroke-width="14"/><line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" ${stk(4)}/>`;
    // "trabalho e pagamento": uma moeda cai na linha do meio
    const pg = prog(t, tPg, tPg + 0.5), apaga = E.inOut(prog(t, tPa, tPa + 0.4));
    s += escurece(0.18 * apaga, '#1A1008');
    if (pg > 0) s += moeda(xm, lerp(-80, 470, EZ.over(pg)), 3.2, 0.5 * pg) + brilhoEstrela(xm + 60, 410, 1.1, Math.sin(pg * PI));
    return out(s, { vig: 1.1 });
  }

  // ================================================================ 61. "esse seu filho"
  function scEsseFilho(t) {
    const T0 = at(61), tQ = wt(61, 'esse'), tIr = sub(61, 2)[0] - 0.1, close = tIr;
    if (t < close) {
      let s = noiteFora(t, { luaX: 300 }) + casaPai(t, 1500, 740, 0.85, { porta: 1, festa: 1 });
      // na porta acesa, o mais novo de roupa nova (pequeno, de longe)
      s += fig({ x: 1500, y: 735, s: 0.4, c: FILHO_FESTA, t, bob: -Math.abs(Math.sin(t * 5)) * 4, face: { curve: 0.5, eyes: 'feliz' } }).tudo;
      const ap = EZ.over(prog(t, tQ - 0.25, tQ + 0.1)), fala = falaEntre(t, tQ, sub(61, 1)[1]);
      s += fig({ x: 760, y: 1040, s: 1.2, c: IRMAO, t, face: { blink: piscar(t, 100), look: [0.8, -0.1], open: fala, brow: [[0.75, 0], [0.75, 0]], curve: -0.5 },
        armR: { to: L2([110, -140], [250, -310], ap), hand: ap > 0.3 ? 'point' : 'mitt' }, armL: { to: [-104, -140], hand: 'fist' } }).tudo;
      s += fig({ x: 300, y: 1030, s: 1.05, c: PAI, t, face: { blink: piscar(t, 101), look: [0.8, 0], brow: [[-0.35, 0.3], [-0.35, 0.3]] } }).tudo;
      return out(ctr(s, 980, 580, 1.05), { vig: 1.2 });
    }
    // de perto: ele vira o rosto, a boca apertada
    let s = noiteFora(t, { luaX: 1700 }) + escurece(0.2);
    const vira = E.inOut(prog(t, close, close + 0.4));
    s += fig({ x: 960, y: 1300, s: 1.9, c: IRMAO, t, tilt: lerp(0, -9, vira),
      face: { blink: piscar(t, 102), look: [lerp(0.5, -0.9, vira), 0.2], brow: [[0.8, 0], [0.8, 0]], curve: -0.6, lid: 0.35 } }).tudo;
    return out(ctr(s, 960, 560, 1.0 + 0.04 * prog(t, close, at(62))), { vig: 1.4 });
  }

  // ================================================================ 62. "Meu filho, você está sempre comigo, e tudo o que tenho é seu"
  function scTudoSeu(t) {
    const T0 = at(62), tQ = wt(62, 'Meu'), tTu = wt(62, 'tudo') - 0.15, abre = E.inOut(prog(t, tTu, tTu + 0.5));
    let s = noiteFora(t, { luaX: 1500 });
    s += casaPai(t, 360, 720, 0.6, { porta: 1, festa: 1, notas: 0.5 });
    const P = { x: 820, y: 1060, s: 1.25 }, I = { x: 1420, y: 1080, s: 1.22 };
    const ombro = local(P, I.x - 84 * I.s, I.y - 292 * I.s + 10);
    const fala = falaEntre(t, tQ, fim(62));
    const pai = fig({ ...P, c: PAI, t, tilt: -4,
      face: { blink: piscar(t, 110), look: [0.6, 0], open: fala, curve: 0.35, brow: [[-0.35, 0.3], [-0.35, 0.3]] },
      armR: { to: ombro, hand: 'open', front: true }, armL: { to: L2([-104, -140], [-250, -300], abre), hand: abre > 0.3 ? 'open' : 'mitt' } });
    const ir = fig({ ...I, c: IRMAO, t, flip: true, face: { blink: piscar(t, 111), look: [-0.4, 0.3], brow: [[0.4 - 0.4 * abre, 0.2 * abre], [0.4 - 0.4 * abre, 0.2 * abre]], curve: lerp(-0.45, -0.15, abre) }, ...CRUZA });
    s += escurece(0.1) + ir.tudo + pai.tudo;
    return out(ctr(s, lerp(1020, 900, abre), 580, lerp(1.12, 1.02, abre)), { vig: 1.2 });
  }

  // ================================================================ 63. "este seu irmão estava morto e voltou à vida"
  function scSeuIrmao(t) {
    const T0 = at(63), tQ = wt(63, 'este'), tVo = wt(63, 'voltou') - 0.1, ap = EZ.over(prog(t, tQ - 0.2, tQ + 0.15));
    let s = noiteFora(t, { luaX: 300 }) + casaPai(t, 1450, 740, 0.85, { porta: 1, festa: 1 });
    const luz = clamp(prog(t, tVo, tVo + 0.6));
    s += brilho(1450, 640, 300, 0.4 * luz, 'jzGlowW');
    s += fig({ x: 1450, y: 735, s: 0.4, c: FILHO_FESTA, t, bob: -Math.abs(Math.sin(t * 5)) * 4, face: { curve: 0.5, eyes: 'feliz' } }).tudo;
    const fala = falaEntre(t, tQ, fim(63));
    s += fig({ x: 820, y: 1040, s: 1.15, c: PAI, t, face: { blink: piscar(t, 120), look: [0.8, -0.1], open: fala, curve: 0.3 },
      armR: { to: L2([110, -140], [250, -320], ap), hand: ap > 0.3 ? 'open' : 'mitt' } }).tudo;
    s += fig({ x: 420, y: 1060, s: 1.12, c: IRMAO, t, face: { blink: piscar(t, 121), look: [0.9, -0.15], brow: [[0.3, 0.1], [0.3, 0.1]], curve: -0.3 }, ...CRUZA }).tudo;
    return out(ctr(s, 960, 570, 1.04 + 0.04 * prog(t, T0, at(64))), { vig: 1.2 });
  }

  // ================================================================ 64. a história não termina: a porta acesa e ele do lado de fora
  function scSemFim(t) {
    const T0 = at(64), tNt = wt(64, 'Não') - 0.1, u = prog(t, T0, at(65));
    let s = noiteFora(t, { luaX: 1700 }) + casaPai(t, 1200, 720, 1.0, { porta: 1, festa: 1, notas: 1 });
    const para = E.inOut(prog(t, tNt, tNt + 0.6));
    s += fig({ x: 560, y: 880, s: 0.72, c: IRMAO, t, face: { blink: piscar(t, 130), look: [0.7, -0.2], curve: -0.25, brow: [[0.2, 0.2], [0.2, 0.2]] }, ...CRUZA }).tudo;
    s += fig({ x: 790, y: 875, s: 0.72, c: PAI, t, flip: true, face: { blink: piscar(t, 131), look: [-0.7, 0], curve: 0.05, brow: [[-0.35, 0.3], [-0.35, 0.3]] },
      armL: { to: [-200, -210], hand: 'open' } }).tudo;
    s += escurece(0.25 * para, '#06030A');
    return out(ctr(s, lerp(860, 900, u), lerp(560, 520, u), zl(E.inOut(u), 1.35, 1.0)), { vig: 1.3 });
  }

  // ================================================================ 65. "E até pra ele o pai saiu e insistiu."
  function scInsistiu(t) {
    const T0 = sub(65, 1)[0] - 0.15, tFo = wt(65, 'fora') - 0.1, tIn = wt(65, 'insistiu') - 0.2;
    let s = noiteFora(t, { luaX: 1650 }) + casaPai(t, 1450, 740, 0.85, { porta: 1, festa: 1, notas: 0.7 });
    const chega = E.inOut(prog(t, wt(65, 'pai') - 0.4, tIn));
    const I = { x: 760, y: 1040, s: 1.15 }, P = { x: lerp(1300, 1060, chega), y: 1030, s: 1.12, flip: true };
    const ombro = local(P, I.x + 84 * I.s, I.y - 292 * I.s + 12);
    const mao = EZ.over(prog(t, tIn, tIn + 0.35)), fala = falaEntre(t, tIn + 0.2, tIn + 1.4);
    s += fig({ ...I, c: IRMAO, t, tilt: lerp(0, 4, mao), face: { blink: piscar(t, 140), look: [lerp(-0.3, 0.6, mao), 0.2], brow: [[0.5 - 0.3 * mao, 0.1], [0.5 - 0.3 * mao, 0.1]], curve: -0.35 }, ...CRUZA }).tudo;
    s += fig({ ...P, c: PAI, t, walk: chega > 0.02 && chega < 0.98 ? t * 6 : null, tilt: -3 * mao,
      face: { blink: piscar(t, 141), look: [-0.7, 0.1], open: fala * 0.6, curve: 0.25, brow: [[-0.4, 0.35], [-0.4, 0.35]] },
      armR: mao > 0.01 ? { to: L2([108, -128], ombro, mao), hand: 'open', front: true } : null, armL: { to: [-110, -150] } }).tudo;
    const fora = E.inOut(prog(t, tFo, tFo + 0.6));
    return out(ctr(s, lerp(900, 980, chega), 580, lerp(1.2, 1.1, fora)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const T_RC = wt(53, 'Este') - 0.3, T_ME = wt(58, 'Saiu') - 0.2, T_PV = wt(58, 'Agora') - 0.2, T_IF = sub(65, 1)[0] - 0.15;
  const cenas = [
    { a: LIMITES[5], b: at(52), f: scCartao, ref: null, cut: true, dark: true },
    { a: at(52), b: at(53), f: scIgreja, ref: null, cut: true },
    { a: at(53), b: T_RC, f: scComem, ref: 'Lucas 15:1-2', cut: true },
    { a: T_RC, b: at(54), f: scReclamam, ref: null, cut: true },
    { a: at(54), b: at(55), f: scParecido, ref: 'Lucas 15:25', cut: true },
    { a: at(55), b: at(56), f: scVolta, ref: null, cut: true },
    { a: at(56), b: at(57), f: scServo, ref: 'Lucas 15:26-27', cut: true, dark: true },
    { a: at(57), b: at(58), f: scRaiva, ref: 'Lucas 15:28', cut: true, dark: true },
    { a: at(58), b: T_ME, f: scPaiSai, ref: null, cut: true, dark: true },
    { a: T_ME, b: T_PV, f: scMemoriaCorre, ref: 'Lucas 15:20', cut: true, dark: true },
    { a: T_PV, b: at(59), f: scPaiVai, ref: 'Lucas 15:28', cut: true, dark: true },
    { a: at(59), b: at(60), f: scReclama, ref: 'Lucas 15:29', cut: true, dark: true },
    { a: at(60), b: at(61), f: scDivide, ref: null, cut: true },
    { a: at(61), b: at(62), f: scEsseFilho, ref: 'Lucas 15:30', cut: true, dark: true },
    { a: at(62), b: at(63), f: scTudoSeu, ref: 'Lucas 15:31', cut: true, dark: true },
    { a: at(63), b: at(64), f: scSeuIrmao, ref: 'Lucas 15:32', cut: true, dark: true },
    { a: at(64), b: at(65), f: scSemFim, ref: null, cut: true, dark: true },
    { a: at(65), b: T_IF, f: scIgrejaFim, ref: null, cut: true },
    { a: T_IF, b: LIMITES[6], f: scInsistiu, ref: null, cut: true, dark: true },
  ];
  // efeitos no instante da animação: [t, nome, volume]
  const som = [
    [at(51) + 0.3, 'tambor', 0.45],                                         // o selo da 4ª frase
    [at(52) + 0.1, 'passos_b', 0.35], [wt(52, 'olhares') - 0.05, 'pano', 0.3], [wt(52, 'cochichar'), 'multidao', 0.25],
    [wt(52, 'sentar') - 0.1, 'pano', 0.35],
    [at(53), 'multidao', 0.3], [wt(53, 'Este') - 0.2, 'whoosh2', 0.3],
    [sub(54, 2)[0] - 0.35, 'whoosh2', 0.45],                                // o giro para o mais velho
    [at(55), 'passos_terra', 0.35], [wt(55, 'ouviu') - 0.2, 'festa', 0.4],
    [at(56), 'festa', 0.3], [at(57), 'festa', 0.2], [wt(57, 'não'), 'coracao', 0.45],
    [at(58) + 0.15, 'porta', 0.45], [wt(58, 'Saiu') - 0.2, 'projetor', 0.3], [wt(58, 'Saiu'), 'corrida', 0.4],
    [wt(58, 'Agora') - 0.15, 'passos_terra', 0.35], [wt(58, 'Agora') - 0.15, 'grilos', 0.3],
    [wt(59, 'escravo') - 0.1, 'pano', 0.35],
    [at(60) + 0.2, 'passos_terra', 0.25], [sub(60, 1)[0] - 0.1, 'whoosh2', 0.4], [wt(60, 'pagamento'), 'moeda_cai', 0.5],
    [sub(61, 2)[0] - 0.1, 'whoosh2', 0.3],
    [wt(62, 'tudo') - 0.1, 'pano', 0.3],
    [wt(63, 'voltou') - 0.1, 'ceu_abre', 0.3],
    [at(64), 'festa', 0.3], [wt(64, 'Não'), 'sino_grave', 0.35],
    [at(65) + 0.1, 'multidao', 0.2], [sub(65, 1)[0] - 0.1, 'grilos', 0.3], [wt(65, 'insistiu') - 0.1, 'pano', 0.35],
  ];
  return { cenas, som };
})();
