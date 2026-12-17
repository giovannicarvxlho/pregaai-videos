// Bloco 7: a 5ª e última frase, "acho que perdi a salvação" (frases 66 a 80). De LIMITES[6] (at(66)) a LIMITES[7] (at(81)).
// Planos: o cartão da 5ª e última; a pessoa de hoje de noite, com a Bíblia aberta (a pergunta séria, sem símbolo de
// nenhuma igreja); a página que vira e a luz; o filho diante do pai ("não sou mais digno"); o título que ele achava
// perdido; o pai que se vira para os servos e a frase dele num pergaminho ("este meu filho"); o pai que não discute;
// os dois filhos com o pai no meio; a mesma frase dita aos servos e ao mais velho (tela dividida); o caminho de volta
// (da sombra para a luz); a luz que procura; a mulher das dez moedas (Lucas 15:8-10); Jesus e a alegria (luz, sem
// anjos com asas); os três perdidos e procurados; e a porta aberta.
const BLOCO_7 = (() => {
  // ---------------------------------------------------------------- atalhos
  const ctr = (s, cx, cy, z, tx = 0, ty = 0) => cam(s, cx, cy, z, 960 - cx + tx, 540 - cy + ty);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const local = (o, wx, wy) => { const a = -(o.lean || 0) * PI / 180, dx = wx - o.x, dy = wy - o.y, rx = (dx * Math.cos(a) - dy * Math.sin(a)) / o.s, ry = (dx * Math.sin(a) + dy * Math.cos(a)) / o.s; return [o.flip ? -rx : rx, ry]; };
  const escurece = (op, cor = '#08040A') => (op > 0.004 ? `<rect x="-700" y="-600" width="3320" height="2300" fill="${cor}" opacity="${r3(op)}"/>` : '');
  const flash = (op) => (op > 0.004 ? `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#FFF8E8" opacity="${r3(op)}"/>` : '');
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  const CRUZA = { armL: { to: [52, -196], front: true, hand: 'fist' }, armR: { to: [-52, -206], front: true, hand: 'fist' } };
  // raios de luz do alto (a alegria, sem anjos)
  function raiosAlto(t, cx, op) {
    if (op < 0.01) return '';
    let g = '';
    for (let i = 0; i < 9; i++) { const a = (-50 + i * 12.5 + Math.sin(t * 0.6 + i) * 2) * PI / 180, L = 1500; g += `<path d="M ${cx} -200 L ${f1(cx + Math.sin(a - 0.05) * L)} ${f1(-200 + Math.cos(a - 0.05) * L)} L ${f1(cx + Math.sin(a + 0.05) * L)} ${f1(-200 + Math.cos(a + 0.05) * L)} Z" fill="#FFF2C8" opacity="${r3(op * (0.18 + 0.08 * Math.sin(t * 2 + i)))}"/>`; }
    return g + brilho(cx, -100, 900, 0.5 * op, 'jzGlowW');
  }

  // ---------------------------------------------------------------- cenários
  // quarto de hoje, de noite: parede azul-escura, janela com a lua, mesa e luminária
  function quartoHoje(t, luz = 0) {
    let s = rect(-500, -400, 2920, 1900, '#2C3048') + rect(-500, 700, 2920, 900, '#3A3040') + `<line x1="-500" y1="700" x2="2420" y2="700" ${stk(6)}/>`;
    s += `<rect x="1320" y="120" width="380" height="320" rx="12" fill="#1A1E34" ${stk(8)}/><line x1="1510" y1="120" x2="1510" y2="440" stroke="${OL}" stroke-width="6"/><circle cx="1600" cy="210" r="34" fill="#F3EBD2"/><circle cx="1614" cy="200" r="30" fill="#1A1E34"/>`;
    s += brilho(560, 560, 760, 0.55 + 0.35 * luz);
    s += escurece(0.25 * (1 - luz), '#080A18');
    return s;
  }
  function mesaHoje(x, y, s, aberta = 1, folha = 0) {
    let g = `<rect x="${f1(x - 420 * s)}" y="${f1(y)}" width="${f1(840 * s)}" height="${f1(40 * s)}" rx="${f1(8 * s)}" fill="#7A5236" ${stk(6 * s)}/><rect x="${f1(x - 400 * s)}" y="${f1(y + 40 * s)}" width="${f1(800 * s)}" height="${f1(500 * s)}" fill="#5A3A26" ${stk(6 * s)}/>`;
    // a Bíblia aberta
    const bx = x + 60 * s, by = y - 6 * s;
    g += `<path d="M ${f1(bx - 190 * s)} ${f1(by)} Q ${f1(bx - 100 * s)} ${f1(by - 40 * s)} ${f1(bx)} ${f1(by - 10 * s)} Q ${f1(bx + 100 * s)} ${f1(by - 40 * s)} ${f1(bx + 190 * s)} ${f1(by)} L ${f1(bx + 190 * s)} ${f1(by + 14 * s)} L ${f1(bx - 190 * s)} ${f1(by + 14 * s)} Z" fill="#F6EEDC" ${stk(5 * s)}/>`;
    for (let i = 0; i < 4; i++) g += `<line x1="${f1(bx - 160 * s)}" y1="${f1(by - (24 - i * 6) * s)}" x2="${f1(bx - 30 * s)}" y2="${f1(by - (14 - i * 6) * s)}" stroke="#B9A88A" stroke-width="${f1(3 * s)}"/><line x1="${f1(bx + 30 * s)}" y1="${f1(by - (14 - i * 6) * s)}" x2="${f1(bx + 160 * s)}" y2="${f1(by - (24 - i * 6) * s)}" stroke="#B9A88A" stroke-width="${f1(3 * s)}"/>`;
    // luminária de mesa
    const lx = x - 320 * s, ly = y;
    g += `<rect x="${f1(lx - 50 * s)}" y="${f1(ly - 16 * s)}" width="${f1(100 * s)}" height="${f1(16 * s)}" rx="${f1(6 * s)}" fill="#3A3A44" ${stk(4 * s)}/><line x1="${f1(lx)}" y1="${f1(ly - 16 * s)}" x2="${f1(lx + 40 * s)}" y2="${f1(ly - 200 * s)}" stroke="${OL}" stroke-width="${f1(14 * s)}" stroke-linecap="round"/>` +
      `<path d="M ${f1(lx)} ${f1(ly - 190 * s)} L ${f1(lx + 120 * s)} ${f1(ly - 240 * s)} L ${f1(lx + 150 * s)} ${f1(ly - 170 * s)} Z" fill="#C9A45A" ${stk(5 * s)}/>`;
    return g;
  }
  // a frente da casa do pai, de dia ou ao entardecer: muro claro, porta em arco
  function frenteCasa(t, o = {}) {
    let s = ceu(o.ceu || 'tarde', t, { solX: o.solX ?? 1700, solY: 330 });
    s += hills(600, 50, 0.003, 121, '#C8A47C', 0, -700, 2620);
    s += rect(-700, 300, 3320, 460, '#D9C2A0') + `<line x1="-700" y1="300" x2="2620" y2="300" ${stk(6)}/>`;
    const r = rng(123);
    for (let i = 0; i < 22; i++) s += `<rect x="${f1(-600 + r() * 3000)}" y="${f1(320 + r() * 400)}" width="80" height="36" rx="7" fill="#C8AE88" opacity="0.6"/>`;
    const px = o.portaX ?? 1500;
    s += `<path d="M ${px - 110} 760 L ${px - 110} 520 A 110 110 0 0 1 ${px + 110} 520 L ${px + 110} 760 Z" fill="#FFE3A0" ${stk(7)}/>` + brilho(px, 620, 380, 0.4);
    s += rect(-700, 760, 3320, 900, '#CDB38E') + `<line x1="-700" y1="760" x2="2620" y2="760" ${stk(6)}/>`;
    return s;
  }
  // a casa da mulher, por dentro (Lucas 15:8): parede de barro, prateleira com jarros, mesa baixa, chão de terra
  function casaMulher(t, luz) {
    let s = rect(-500, -400, 2920, 1900, '#6A5444');
    s += OP(luz, rect(-500, -400, 2920, 1900, '#D9C2A0'));
    s += rect(-500, 720, 2920, 900, '#4A3A30') + OP(luz, rect(-500, 720, 2920, 900, '#B89A74')) + `<line x1="-500" y1="720" x2="2420" y2="720" ${stk(6)}/>`;
    s += `<rect x="200" y="300" width="420" height="22" rx="6" fill="#7A5236" ${stk(5)}/>` + jar(290, 300, 0.7) + jar(400, 300, 0.55) + jar(520, 300, 0.65);
    s += `<rect x="1380" y="160" width="220" height="260" rx="14" fill="#2A2440" ${stk(7)}/>` + `<circle cx="1490" cy="250" r="22" fill="#F3EBD2" opacity="0.8"/>`;
    return s;
  }
  const mesaBaixa2 = (x, y, s) => `<rect x="${f1(x - 260 * s)}" y="${f1(y - 34 * s)}" width="${f1(520 * s)}" height="${f1(34 * s)}" rx="${f1(8 * s)}" fill="#8A5A33" ${stk(5 * s)}/><rect x="${f1(x - 230 * s)}" y="${f1(y)}" width="${f1(460 * s)}" height="${f1(120 * s)}" fill="#5A3A22" ${stk(5 * s)}/>`;
  // a estrada de volta (o filho de longe)
  function estrada(t, k) {
    const ceuT = k < 0.5 ? 'noite' : 'aurora';
    let s = ceu(ceuT, t, { lua: k < 0.5, luaX: 1600 });
    s += OP(clamp((k - 0.4) * 2), `<circle cx="1500" cy="560" r="520" fill="url(#jzGlow)" opacity="0.7"/><circle cx="1500" cy="560" r="80" fill="#FFF2C8"/>`);
    s += hills(620, 60, 0.003, 131, k < 0.5 ? '#3A3040' : '#B8906A', 0, -700, 2620) + rect(-700, 700, 3320, 900, k < 0.5 ? '#2E2620' : '#B89A6E');
    s += `<path d="M -700 1180 C 300 980 1000 800 1600 720" stroke="${k < 0.5 ? '#3E342C' : '#D6BA8C'}" stroke-width="150" fill="none"/>`;
    return s;
  }

  // ================================================================ 66. o cartão da 5ª e última
  const scCartao = (t) => capitulo(t, at(66), 5, 'Acho que perdi | a salvação', { ultima: true });

  // ================================================================ 67. a pergunta séria: de noite, com a Bíblia aberta
  function scPergunta(t) {
    const T0 = at(67), u = prog(t, T0, at(68));
    let s = quartoHoje(t, 0);
    const H0 = { x: 900, y: 1020, s: 1.1 };
    s += fig({ ...H0, c: HOJE, t, tilt: 6 + Math.sin(t * 0.8) * 2, face: { blink: piscar(t, 1), look: [0.3, 0.75], lid: 0.35, brow: [[-0.55, 0.45], [-0.55, 0.45]], curve: -0.3 },
      armL: { to: [-60, -150] }, armR: { to: [130, -170], hand: 'mitt' } }).tudo;
    s += mesaHoje(960, 820, 1.1);
    return out(ctr(s, lerp(960, 1000, u), lerp(560, 600, u), zl(E.inOut(u), 1.05, 1.2)), { vig: 1.35 });
  }
  // ================================================================ 68. a página vira e a luz chega
  function scPagina(t) {
    const T0 = at(68), vira = E.inOut(prog(t, T0 + 0.5, T0 + 1.5)), luz = E.inOut(prog(t, T0 + 1.2, at(69) - 0.1));
    let s = rect(-500, -400, 2920, 1900, '#3A2E2A') + brilho(960, 520, 900, 0.4 + 0.5 * luz);
    // o livro aberto de perto
    s += `<path d="M 260 760 Q 600 640 960 700 Q 1320 640 1660 760 L 1660 820 Q 1320 700 960 760 Q 600 700 260 820 Z" fill="#7A5236" ${stk(7)}/>`;
    s += `<path d="M 300 740 Q 620 620 960 680 L 960 300 Q 620 240 300 360 Z" fill="#F6EEDC" ${stk(6)}/><path d="M 1620 740 Q 1300 620 960 680 L 960 300 Q 1300 240 1620 360 Z" fill="#F6EEDC" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M 360 ${400 + i * 34} Q 640 ${340 + i * 34} 900 ${380 + i * 34}" stroke="#B9A88A" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="40 10 60 8 30 12"/><path d="M 1020 ${380 + i * 34} Q 1280 ${340 + i * 34} 1560 ${400 + i * 34}" stroke="#B9A88A" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="40 10 60 8 30 12"/>`;
    if (vira > 0 && vira < 1) { const k = Math.cos(vira * PI); s += `<g transform="translate(960 0) scale(${r3(k)} 1) translate(-960 0)"><path d="M 1620 740 Q 1300 620 960 680 L 960 300 Q 1300 240 1620 360 Z" fill="${k > 0 ? '#F6EEDC' : '#EADFC6'}" ${stk(6)}/></g>`; }
    s += escurece(0.3 * (1 - luz), '#0A0610') + flash(0.4 * clamp(prog(t, at(69) - 0.35, at(69))));
    return out(ctr(s, 960, 520, 1.05 + 0.08 * prog(t, T0, at(69))), { vig: 1.3 });
  }

  // ================================================================ 69 e 70. "Não sou mais digno de ser chamado teu filho"
  function scDigno(t) {
    const T0 = at(69), tQ = wt(69, 'Não'), fala = falaEntre(t, tQ, fim(69));
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 1650 });
    const F = { x: 760, y: 1000, s: 1.15 };
    s += fig({ x: 1260, y: 990, s: 1.1, c: PAI, t, flip: true, face: { blink: piscar(t, 11), look: [-0.7, 0.2], curve: 0.35, brow: [[-0.4, 0.4], [-0.4, 0.4]] }, armL: { to: [-150, -200], hand: 'open' } }).tudo;
    s += fig({ ...F, c: FILHO_TRAPO, t, tilt: 8, face: { blink: piscar(t, 12), look: [0.4, 0.8], lid: 0.45, open: fala, brow: [[-0.6, 0.45], [-0.6, 0.45]], curve: -0.35 },
      armL: { to: [-40, -170], front: true }, armR: { to: [40, -175], front: true } }).tudo;
    const u = prog(t, T0, at(70));
    return out(ctr(s, lerp(1000, 900, u), 580, zl(E.inOut(u), 1.04, 1.18)), { vig: 1.15 });
  }
  function scTitulo(t) {
    const T0 = at(70), tAc = wt(70, 'acabado') - 0.1, apaga = E.inOut(prog(t, tAc, tAc + 0.6));
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 1650 }) + escurece(0.15 + 0.3 * apaga, '#1A0E10');
    s += fig({ x: 960, y: 1380, s: 2.0, c: FILHO_TRAPO, t, tilt: 10, face: { blink: piscar(t, 13), look: [0.3, 0.9], lid: 0.55, brow: [[-0.7, 0.5], [-0.7, 0.5]], curve: -0.45 } }).tudo;
    return out(ctr(s, 960, 520, 1.0 + 0.05 * prog(t, T0, at(71))), { vig: 1.45 });
  }

  // ================================================================ 71. o pai se vira para os servos; a frase dele num pergaminho
  function scVoltaServos(t) {
    const T0 = at(71), vira = E.inOut(prog(t, T0 + 0.3, T0 + 1.0));
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 1650 });
    const sv = [[1500, 960, 0.9, 0], [1700, 980, 0.92, 1]];
    sv.forEach(([x, y, sc, i]) => { s += fig({ x, y, s: sc, c: SERVO(i), t, flip: true, face: { blink: piscar(t, 20 + i), look: [-0.6, 0], curve: 0.3 } }).tudo; });
    s += fig({ x: 600, y: 980, s: 1.0, c: FILHO_TRAPO, t, tilt: 6, face: { blink: piscar(t, 22), look: [0.6, 0.5], lid: 0.3, curve: -0.1 } }).tudo;
    s += fig({ x: 1000, y: 990, s: 1.05, c: PAI, t, flip: vira < 0.5, face: { blink: piscar(t, 23), look: [lerp(-0.6, 0.8, vira), 0], curve: 0.5 },
      armR: { to: L2([108, -128], [220, -300], vira), hand: 'open' }, armL: { to: [-110, -140] } }).tudo;
    return out(ctr(s, 1080, 580, 1.08), { vig: 1.05 });
  }
  // pergaminho com a frase, linha por linha; "meu filho" em dourado
  function pergaminhoFrase(t, linhas, tempos, o = {}) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#3A2A20"/>` + brilho(960, 500, 1000, 0.45);
    s += `<g transform="rotate(-1.5 960 500)"><rect x="300" y="110" width="1320" height="720" rx="10" fill="#EADBB8" ${stk(8)}/>` +
      `<rect x="270" y="90" width="50" height="760" rx="24" fill="#B88A56" ${stk(6)}/><rect x="1600" y="90" width="50" height="760" rx="24" fill="#B88A56" ${stk(6)}/></g>`;
    linhas.forEach((l, i) => {
      const op = clamp(prog(t, tempos[i] - 0.15, tempos[i] + 0.25)), y = 300 + i * 160 - 10 * (1 - op);
      const html = l.replace(/\[([^\]]+)\]/g, '<tspan fill="#B67700">$1</tspan>');
      s += `<text x="960" y="${f1(y)}" text-anchor="middle" font-family="Lora" font-weight="600" font-size="78" fill="#3A2410" opacity="${r3(op)}">${html}</text>`;
    });
    if (o.ref) s += `<text x="1540" y="790" text-anchor="end" font-family="Geist" font-weight="600" font-size="34" fill="#7A6A50">${o.ref}</text>`;
    return s;
  }
  function scFrasePai(t) {
    const T0 = wt(71, 'Pois') - 0.3;
    const s = pergaminhoFrase(t, ['Pois este [meu filho]', 'estava morto e voltou à vida;', 'estava perdido e foi achado.'], [wt(71, 'Pois'), wt(71, 'morto'), sub(71, 4)[0]], { ref: 'Lucas 15:24' });
    return out(ctr(s, 960, 470, 1.0 + 0.05 * prog(t, T0, at(72))), { vig: 1.2 });
  }

  // ================================================================ 72. o pai nem discutiu
  function scNemDiscutiu(t) {
    const T0 = at(72), tMe = sub(72, 1)[0], tDi = wt(72, 'discutiu') - 0.2, tCh = wt(72, 'chamando') - 0.1;
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 300 });
    const P = { x: 1120, y: 1010, s: 1.12, flip: true }, F = { x: 760, y: 1020, s: 1.1 };
    const protesta = E.inOut(prog(t, tMe, tMe + 0.3)) * (1 - E.inOut(prog(t, tDi, tDi + 0.3)));
    const fala = falaEntre(t, tMe, sub(72, 1)[1]) * 0.8;
    const roupa = t > tCh ? FILHO_FESTA : FILHO_TRAPO;
    const abraco = E.inOut(prog(t, tDi, tDi + 0.5));
    const ombroF = local(P, F.x + 84 * F.s, F.y - 292 * F.s + 10);
    s += fig({ ...F, c: roupa, t, tilt: lerp(6, 0, abraco), face: { blink: piscar(t, 30), look: [0.7, lerp(0.4, -0.1, abraco)], open: fala, brow: [[-0.5 + 0.5 * abraco, 0.4], [-0.5 + 0.5 * abraco, 0.4]], curve: lerp(-0.3, 0.3, abraco) },
      armR: protesta > 0.02 ? { to: L2([108, -128], [190, -260], protesta), hand: 'open' } : null }).tudo;
    s += fig({ ...P, c: PAI, t, tilt: Math.sin(t * 7) * 3 * protesta, face: { blink: piscar(t, 31), look: [-0.7, 0.1], curve: 0.45 + 0.2 * abraco, eyes: abraco > 0.6 ? 'feliz' : null },
      armR: { to: L2([108, -128], ombroF, abraco), hand: 'open', front: true } }).tudo;
    if (t > tCh) s += brilhoEstrela(F.x, F.y - 380, 1.2, Math.sin(clamp(prog(t, tCh, tCh + 0.6)) * PI)) + brilho(F.x, F.y - 300, 300, 0.3 * clamp(prog(t, tCh, tCh + 0.4)), 'jzGlowW');
    const u = prog(t, T0, at(73));
    return out(ctr(s, 940, 590, zl(E.inOut(u), 1.12, 1.2)), { vig: 1.1 });
  }

  // ================================================================ 73. os dois filhos com o pai no meio
  function scDois(t) {
    const T0 = at(73), tRe = wt(73, 'região') - 0.2, tFe = wt(73, 'entrar') - 0.2, tMf = sub(73, 4)[0] - 0.1;
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 1780 });
    const P = { x: 960, y: 1000, s: 1.08 }, A = { x: 560, y: 1010, s: 1.0 }, B = { x: 1360, y: 1010, s: 1.04 };
    const olha = t < tRe ? 0 : t < tFe ? -1 : t < tMf ? 1 : 0, maos = E.inOut(prog(t, tMf, tMf + 0.4));
    const oA = local(P, A.x + 84 * A.s, A.y - 292 * A.s + 10), oB = local(P, B.x - 84 * B.s, B.y - 292 * B.s + 10);
    s += fig({ ...A, c: FILHO_FESTA, t, face: { blink: piscar(t, 40), look: [0.6, 0], curve: 0.4 } }).tudo;
    s += fig({ ...B, c: IRMAO, t, flip: true, face: { blink: piscar(t, 41), look: [-0.6, 0], curve: lerp(-0.3, 0, maos), brow: [[0.3 * (1 - maos), 0.1], [0.3 * (1 - maos), 0.1]] } }).tudo;
    s += fig({ ...P, c: PAI, t, tilt: olha * -4, face: { blink: piscar(t, 42), look: [olha * 0.8, 0.1], curve: 0.5, open: falaEntre(t, sub(73, 4)[0], fim(73)) * 0.6 },
      armL: { to: L2([-110, -150], oA, maos), hand: 'open', front: true }, armR: { to: L2([110, -150], oB, maos), hand: 'open', front: true } }).tudo;
    return out(ctr(s, 960 + olha * 120 * (1 - maos), 600, lerp(1.15, 1.02, maos)), { vig: 1.05 });
  }

  // ================================================================ 74. a mesma frase aos servos e ao mais velho (tela dividida)
  function scRepete(t) {
    const T0 = at(74), tSv = sub(74, 1)[0] - 0.1, tVe = sub(74, 2)[0] - 0.1, tQ = sub(74, 3)[0];
    const fala = falaEntre(t, tQ, fim(74));
    const div = E.inOut(prog(t, tVe, tVe + 0.5)), xm = lerp(1920, 960, div);
    const esq = (() => {
      let s = frenteCasa(t, { ceu: 'dia', portaX: 1700 });
      [[1180, 990, 0], [1380, 1000, 1]].forEach(([x, y, i]) => { s += fig({ x, y, s: 0.95, c: SERVO(i), t, flip: true, face: { blink: piscar(t, 50 + i), look: [-0.6, 0], curve: 0.3 } }).tudo; });
      s += fig({ x: 760, y: 1000, s: 1.05, c: PAI, t, face: { blink: piscar(t, 52), look: [0.7, 0], curve: 0.5, open: fala }, armR: { to: [230, -280], hand: 'open' } }).tudo;
      return s;
    })();
    const dir = (() => {
      let s = ceu('noite', t, { luaX: 1600 }) + hills(620, 50, 0.003, 61, '#2A2330', 0, -700, 2620) + rect(-700, 700, 3320, 900, '#3A2E28');
      s += fig({ x: 1180, y: 1000, s: 1.0, c: IRMAO, t, flip: true, face: { blink: piscar(t, 53), look: [-0.6, 0.1], curve: -0.2 }, ...CRUZA }).tudo;
      s += fig({ x: 760, y: 1000, s: 1.05, c: PAI, t, face: { blink: piscar(t, 54), look: [0.7, 0], curve: 0.3, open: fala, brow: [[-0.35, 0.3], [-0.35, 0.3]] }, armR: { to: [200, -250], hand: 'open' } }).tudo;
      return s;
    })();
    const idA = 'b7rA' + (UID++), idB = 'b7rB' + (UID++);
    let s = `<clipPath id="${idA}"><rect x="-10" y="-10" width="${f1(xm + 10)}" height="1100"/></clipPath><clipPath id="${idB}"><rect x="${f1(xm)}" y="-10" width="1940" height="1100"/></clipPath>`;
    s += `<g clip-path="url(#${idA})"><g transform="translate(${f1(lerp(0, -440, div))} 0)">${ctr(esq, 960, 600, 1.0 + 0.04 * prog(t, tSv, at(75)))}</g></g>`;
    if (div > 0.01) s += `<g clip-path="url(#${idB})"><g transform="translate(${f1(lerp(960, 520, div))} 0)">${dir}</g></g>` + `<line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" stroke="#F6EEDC" stroke-width="14"/><line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" ${stk(4)}/>`;
    return out(s, { vig: 1.05 });
  }

  // ================================================================ 75. "estava morto... voltou à vida... voltar pra casa"
  function scCaminho(t) {
    const T0 = at(75), tVo = wt(75, 'voltou') - 0.2, tCa = wt(75, 'casa') - 0.3;
    const k = E.inOut(prog(t, tVo, tVo + 1.2)), ca = E.inOut(prog(t, tCa, tCa + 0.6));
    let s = estrada(t, k);
    s += OP(ca, `<g>${(() => { const x = 1560, b = 720, sc = 0.32; return `<rect x="${x - 200 * sc}" y="${b - 260 * sc}" width="${400 * sc}" height="${260 * sc}" fill="#C9B08A" ${stk(4)}/><path d="M ${x - 40 * sc} ${b} L ${x - 40 * sc} ${b - 110 * sc} A ${40 * sc} ${40 * sc} 0 0 1 ${x + 40 * sc} ${b - 110 * sc} L ${x + 40 * sc} ${b} Z" fill="#FFE3A0" ${stk(3)}/>` + brilho(x, b - 60 * sc, 160, 0.5); })()}</g>`);
    const anda = prog(t, T0, at(76)), x = lerp(300, 900, anda), y = lerp(1060, 880, anda), sc = lerp(1.0, 0.72, anda);
    s += fig({ x, y, s: sc, c: FILHO_TRAPO, t, walk: t * 6, lean: 3, face: { blink: piscar(t, 60), look: [0.8, lerp(0.5, -0.1, k)], lid: lerp(0.45, 0.1, k), curve: lerp(-0.35, 0.15, k) } }).tudo;
    s += escurece(0.35 * (1 - k), '#05030A');
    return out(ctr(s, lerp(760, 1000, anda), 560, 1.05), { vig: 1.3 - 0.2 * k });
  }

  // ================================================================ 76. "Perdido é o que alguém ainda procura": a luz que procura
  function scProcura(t) {
    const T0 = at(76), tPr = wt(76, 'procura') - 0.2, ac = E.inOut(prog(t, tPr, tPr + 0.5));
    let s = rect(-500, -400, 2920, 1900, '#120C10') + rect(-500, 700, 2920, 900, '#1E1612');
    const lx = lerp(200, 1180, E.inOut(prog(t, T0, tPr + 0.3))) + Math.sin(t * 2.3) * 30, ly = 760;
    s += brilho(lx, ly, 460, 0.75);
    s += candeia(lx - 100, ly - 40, 1.1, t, 1);
    s += moeda(1260, 850, 1.6, 0.6 * ac) + brilhoEstrela(1300, 810, 0.8, ac * (0.6 + 0.4 * Math.sin(t * 6)));
    return out(ctr(s, 900, 600, 1.05), { vig: 1.5 });
  }

  // ================================================================ 77. a mulher das dez moedas (Lucas 15:8)
  function scJesusConta(t) {
    let s = ceu('dia', t) + hills(560, 40, 0.003, 91, '#D8C49C', 0, -700, 2620) + rect(-700, 740, 3320, 900, '#CDB38E');
    [[400, 960, 0.85, 0], [1520, 960, 0.85, 1], [1720, 980, 0.9, 2]].forEach(([x, y, sc, i]) => { s += fig({ x, y, s: sc, c: PECADOR(i), t, flip: x > 960, face: { blink: piscar(t, 70 + i), look: [x < 960 ? 0.6 : -0.6, 0], curve: 0.3 } }).tudo; });
    s += fig({ x: 960, y: 980, s: 1.0, c: JESUS, t, face: { blink: piscar(t, 73), look: [0.3, 0.1], curve: 0.4, open: 0.2 + 0.2 * Math.abs(Math.sin(t * 9)) }, armR: { to: [210, -260], hand: 'open' } }).tudo;
    return out(ctr(s, 960, 600, 1.06), { vig: 1 });
  }
  function scMoeda(t) {
    const T0 = wt(77, 'Uma') - 0.3, tPe = wt(77, 'perde') - 0.1, tAc = wt(77, 'Acende') - 0.1, tVa = wt(77, 'varre') - 0.1, tPr = wt(77, 'procura') - 0.1, tEn = wt(77, 'encontrar') - 0.1;
    const luz = E.inOut(prog(t, tAc, tAc + 0.5)), cai = prog(t, tPe, tPe + 0.7);
    let s = casaMulher(t, luz);
    s += mesaBaixa2(620, 720, 1.0);
    // as dez moedas na mesa (uma rola e cai)
    for (let i = 0; i < 10; i++) {
      const x = 420 + i * 44, y = 676;
      if (i === 9 && cai > 0) { const xx = x + 160 * cai, yy = y + 200 * Math.min(1, cai * 1.4) * cai; if (cai < 1) s += moeda(xx, yy, 0.8); continue; }
      s += moeda(x, y, 0.8, 0);
    }
    s += candeia(840, 690, 1.0, t, luz);
    const varre = t > tVa, procura = E.inOut(prog(t, tPr, tPr + 0.4)), achou = E.inOut(prog(t, tEn, tEn + 0.4));
    const mx = varre ? lerp(1100, 1300, E.inOut(prog(t, tVa, tPr))) : 1000;
    const sw = varre && achou < 0.5 ? Math.sin(t * 7) : 0;
    const vas = (x, y, a) => vassoura(x, y - 40, 20 + sw * 18, 0.95);
    s += fig({ x: mx, y: 1000 + 60 * procura * (1 - achou), s: 1.05, c: MULHER, t, lean: 10 * procura * (1 - achou) + sw * 3,
      face: { blink: piscar(t, 80), look: [0.3 * sw, lerp(0.2, 0.9, procura * (1 - achou)) - 0.6 * achou], curve: lerp(-0.1, 0.6, achou), brow: [[-0.4 * (1 - achou), 0.4], [-0.4 * (1 - achou), 0.4]], eyes: achou > 0.6 ? 'feliz' : null },
      armR: achou > 0.05 ? { to: L2([110, -150], [120, -420], achou), hand: 'mitt', prop: (x, y) => moeda(x, y - 30, 1.3, 0.6) + brilhoEstrela(x + 30, y - 60, 0.7, 0.8) } : varre ? { to: [70, -120], prop: vas, front: true } : null,
      armL: varre && achou < 0.05 ? { to: [-30, -150], front: true } : null }).tudo;
    if (cai >= 1 && achou < 0.1) s += moeda(1300, 880, 0.8, 0.2 * procura) + (procura > 0.5 ? brilhoEstrela(1320, 860, 0.5, 0.6 + 0.4 * Math.sin(t * 8)) : '');
    if (varre && achou < 0.3) { const r = rng(Math.floor(t * 10)); for (let i = 0; i < 6; i++) s += `<circle cx="${f1(mx + 140 + r() * 120)}" cy="${f1(1000 - r() * 60)}" r="${f1(6 + r() * 10)}" fill="#C8A87C" opacity="${r3(0.5 * r())}"/>`; }
    return out(ctr(s, lerp(860, 1100, prog(t, tVa, tEn)), 600, 1.05), { vig: 1.2 - 0.15 * luz });
  }

  // ================================================================ 78. "há alegria na presença dos anjos de Deus" (luz, sem anjos)
  function scAlegria(t) {
    const T0 = at(78), tQ = wt(78, 'há'), luz = E.inOut(prog(t, tQ, tQ + 1.2));
    let s = ceu('dia', t) + raiosAlto(t, 960, luz) + hills(560, 40, 0.003, 91, '#D8C49C', 0, -700, 2620) + rect(-700, 740, 3320, 900, '#CDB38E');
    s += fig({ x: 960, y: 1000, s: 1.1, c: JESUS, t, face: { blink: piscar(t, 90), look: [0.2, -0.1], curve: 0.35, open: falaEntre(t, tQ, fim(78)) * 0.7 }, armL: { to: [-200, -300], hand: 'open' }, armR: { to: [200, -300], hand: 'open' } }).tudo;
    const r = rng(7);
    for (let i = 0; i < 26; i++) { const x = 200 + r() * 1520, y = 900 - ((t * 60 + r() * 900) % 900); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2 + r() * 4)}" fill="#FFF4DA" opacity="${r3(0.6 * luz)}"/>`; }
    return out(ctr(s, 960, 560, 1.04 + 0.05 * prog(t, T0, at(79))), { vig: 0.9 });
  }

  // ================================================================ 79. os três perdidos e procurados
  function scOvelha(t) {
    let s = ceu('tarde', t, { solX: 1600 }) + hills(600, 60, 0.003, 141, '#B4A06E', 0, -700, 2620) + rect(-700, 700, 3320, 900, '#9AA06A');
    const x = lerp(500, 1000, prog(t, at(79), sub(79, 2)[0]));
    const pastor = fig({ x, y: 990, s: 1.05, c: PASTOR, t, walk: t * 7, face: { blink: piscar(t, 100), look: [0.5, 0], curve: 0.6, eyes: 'feliz' },
      armL: { to: [-150, -330], front: true }, armR: { to: [150, -330], front: true } });
    s += pastor.sombra + pastor.tras + pastor.pes + pastor.corpo + pastor.ombros + sheep(x - 50, 990 - 300 * 1.05 + 70, 3.0, t) + pastor.cabeca + pastor.bracoL + pastor.bracoR;
    return out(ctr(s, x + 80, 560, 1.08), { vig: 1 });
  }
  function scMoedaAchada(t) {
    let s = casaMulher(t, 1) + candeia(500, 700, 1.0, t, 1) + mesaBaixa2(500, 720, 0.9);
    s += fig({ x: 1060, y: 1000, s: 1.1, c: MULHER, t, bob: -Math.abs(Math.sin(t * 5)) * 5, face: { blink: piscar(t, 101), look: [-0.2, -0.3], curve: 0.6, eyes: 'feliz' },
      armR: { to: [150, -430], prop: (x, y) => moeda(x, y - 30, 1.4, 0.7) + brilhoEstrela(x + 30, y - 60, 0.7, 0.6 + 0.4 * Math.sin(t * 8)) }, armL: { to: [-60, -140], front: true, prop: (x, y) => vassoura(x, y - 40, 15, 0.9) } }).tudo;
    return out(ctr(s, 960, 580, 1.05), { vig: 1.05 });
  }
  function scPaiCorre(t) {
    const t0 = wt(79, 'filho') - 0.2, k = prog(t, t0, at(80));
    let s = ceu('aurora', t) + hills(600, 50, 0.003, 151, '#B8906A', 0, -700, 2620) + rect(-700, 700, 3320, 900, '#B89A6E');
    s += `<path d="M -700 1100 C 300 950 900 800 2620 740" stroke="#D6BA8C" stroke-width="150" fill="none"/>`;
    const px = lerp(500, 1080, E.inOut(k)), enc = E.inOut(prog(t, wt(79, 'correu') - 0.1, wt(79, 'correu') + 0.4));
    s += fig({ x: 1380, y: 860, s: 0.85, c: FILHO_TRAPO, t, face: { blink: piscar(t, 102), look: [-0.6, 0.2], lid: 0.3, curve: lerp(-0.2, 0.3, enc), brow: [[-0.5, 0.5], [-0.5, 0.5]] } }).tudo;
    s += fig({ x: px, y: 900, s: 0.95, c: PAI, t, walk: t * 16, lean: 12, cloakWind: 0.6,
      face: { look: [0.8, 0], open: 0.3, curve: 0.3, brow: [[-0.4, 0.5], [-0.4, 0.5]] },
      armL: { to: [60, -260] }, armR: { to: [230, -300], hand: 'open', front: true } }).tudo;
    return out(ctr(s, lerp(900, 1150, k), 560, 1.05), { vig: 1 });
  }

  // ================================================================ 80. "E a porta dessa história ficou aberta."
  function scPorta(t) {
    const T0 = at(80), u = prog(t, T0, LIMITES[7]);
    let s = ceu('tarde', t, { solX: 300, solY: 420 }) + hills(600, 50, 0.003, 161, '#C8A47C', 0, -700, 2620);
    s += rect(560, 260, 800, 520, '#D9C2A0') + `<rect x="560" y="260" width="800" height="520" fill="none" ${stk(8)}/>` + rect(530, 230, 860, 50, '#B89A74') + `<rect x="530" y="230" width="860" height="50" fill="none" ${stk(7)}/>`;
    s += `<path d="M 860 780 L 860 470 A 100 100 0 0 1 1060 470 L 1060 780 Z" fill="#FFE3A0" ${stk(8)}/>` + brilho(960, 600, 520, 0.7, 'jzGlowW');
    s += `<path d="M 860 780 L 860 470 A 100 100 0 0 1 900 395 L 900 780 Z" fill="#6E4A2E" ${stk(6)}/>`;
    s += rect(-700, 780, 3320, 900, '#CDB38E') + `<line x1="-700" y1="780" x2="2620" y2="780" ${stk(6)}/>` + `<path d="M 860 780 L 1060 780 L 1460 1300 L 460 1300 Z" fill="#FFE8B0" opacity="0.45"/>`;
    s += `<path d="M 700 1300 C 820 1000 900 860 960 790" stroke="#D6BA8C" stroke-width="90" fill="none" opacity="0.7"/>`;
    return out(ctr(s, 960, lerp(600, 580, u), zl(E.inOut(u), 1.0, 1.35)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const T_FR = wt(71, 'Pois') - 0.3, T_MU = wt(77, 'Uma') - 0.3, T_MO = sub(79, 2)[0] - 0.12, T_FI = wt(79, 'filho') - 0.2;
  const cenas = [
    { a: LIMITES[6], b: at(67), f: scCartao, ref: null, cut: true, dark: true },
    { a: at(67), b: at(68), f: scPergunta, ref: null, cut: true, dark: true },
    { a: at(68), b: at(69), f: scPagina, ref: null, cut: true, dark: true },
    { a: at(69), b: at(70), f: scDigno, ref: 'Lucas 15:21', cut: true },
    { a: at(70), b: at(71), f: scTitulo, ref: null, cut: true, dark: true },
    { a: at(71), b: T_FR, f: scVoltaServos, ref: 'Lucas 15:22', cut: true },
    { a: T_FR, b: at(72), f: scFrasePai, ref: null, cut: true, dark: true },
    { a: at(72), b: at(73), f: scNemDiscutiu, ref: null, cut: true },
    { a: at(73), b: at(74), f: scDois, ref: 'Lucas 15:24, 31', cut: true },
    { a: at(74), b: at(75), f: scRepete, ref: 'Lucas 15:24, 32', cut: true },
    { a: at(75), b: at(76), f: scCaminho, ref: null, cut: true, dark: true },
    { a: at(76), b: at(77), f: scProcura, ref: null, cut: true, dark: true },
    { a: at(77), b: T_MU, f: scJesusConta, ref: 'Lucas 15:8', cut: true },
    { a: T_MU, b: at(78), f: scMoeda, ref: null, cut: true, dark: true },
    { a: at(78), b: at(79), f: scAlegria, ref: 'Lucas 15:10', cut: true },
    { a: at(79), b: T_MO, f: scOvelha, ref: 'Lucas 15:5', cut: true },
    { a: T_MO, b: T_FI, f: scMoedaAchada, ref: 'Lucas 15:9', cut: true },
    { a: T_FI, b: at(80), f: scPaiCorre, ref: 'Lucas 15:20', cut: true },
    { a: at(80), b: LIMITES[7], f: scPorta, ref: null, cut: true },
  ];
  const som = [
    [at(66) + 0.3, 'tambor', 0.55],                                          // o selo da 5ª e última
    [at(67), 'grilos', 0.25], [at(68) + 0.5, 'pergaminho', 0.35], [at(69) - 0.3, 'ceu_abre', 0.35],
    [at(69), 'brisa', 0.25], [wt(70, 'acabado'), 'coracao', 0.35],
    [at(71) + 0.3, 'pano', 0.3], [wt(71, 'Pois') - 0.25, 'pergaminho', 0.4], [wt(71, 'Pois'), 'whoosh2', 0.25],
    [wt(72, 'discutiu') - 0.2, 'pano', 0.35], [wt(72, 'chamando'), 'tinido_a', 0.3],
    [wt(73, 'meu') - 0.1, 'pano', 0.3],
    [sub(74, 2)[0] - 0.1, 'whoosh2', 0.4],
    [wt(75, 'voltou') - 0.2, 'ceu_abre', 0.4], [at(75), 'passos_terra', 0.3],
    [at(76), 'brasas', 0.25], [wt(76, 'procura'), 'moeda_cai', 0.3],
    [wt(77, 'perde'), 'moeda_cai', 0.5], [wt(77, 'Acende'), 'brasas', 0.35], [wt(77, 'varre'), 'vassoura', 0.45], [wt(77, 'encontrar'), 'moedas', 0.45],
    [wt(78, 'há'), 'ceu_abre', 0.45],
    [at(79), 'ovelha', 0.4], [sub(79, 2)[0] - 0.1, 'moedas', 0.35], [wt(79, 'filho') - 0.2, 'corrida', 0.45],
    [at(80), 'porta', 0.4], [at(80) + 0.2, 'brisa', 0.25],
  ];
  return { cenas, som };
})();
