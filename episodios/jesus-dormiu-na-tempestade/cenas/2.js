// Bloco 2: a 1ª resposta, "Por que outros barcos?" (frases 8 a 19; de LIMITES[1] = at(8) a LIMITES[2] = at(20)).
// O cartão do capítulo; a praia num dia inteiro de pregação, Jesus sentado no barco ensinando a multidão (Marcos 4:1),
// com o sol atravessando o céu; o anoitecer, Jesus se vira para os discípulos e se levanta; "Vamos atravessar para o
// outro lado" (ele fala e aponta da proa); o barco deixa a multidão acenando na praia e sai remando com Jesus; a lupa
// acha o detalhe no pergaminho (Marcos 4:36); os outros barcos com as lamparinas, no fim da tarde; duas lamparinas
// acendem (as duas coisas); a tempestade pega todos os barcos; outro barco luta no mesmo vento, ao lado do nosso; a
// memória da ordem (a obediência: eles pegam os remos); o mapa com a rota até o outro lado.
// A geografia é a mesma em todas as cenas: a praia e o sol se pondo à esquerda (oeste), o outro lado à direita.
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escurece = (op, cor = '#05070C') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})" opacity="${r3(Math.min(1, op))}"/>` : '');
  // espelha na horizontal em volta de x com a largura k (1 normal, 0 de perfil): o boneco virando
  const giraX = (x, k, inner) => `<g transform="translate(${f1(x)} 0) scale(${r3(Math.max(0.04, k))} 1) translate(${f1(-x)} 0)">${inner}</g>`;

  // ================================================================ tempos
  const T = {
    cap: LIMITES[1],
    dia: at(9),
    anoit: at(10), olhou: wt(10, 'olhou') - 0.15, deu: wt(10, 'deu') - 0.1,
    vamos: at(11), atrav: wt(11, 'atravessar'),
    deixa: at(12), levaram: wt(12, 'levaram') - 0.15, jeito: wt(12, 'jeito') - 0.1,
    marcos: at(13), detalhe: wt(13, 'detalhe') - 0.1, quase: wt(13, 'quase') - 0.05, nota: wt(13, 'nota'),
    outros: at(14), barcos: wt(14, 'barcos'),
    duas: at(15), l1: wt(15, 'duas') - 0.05, l2: wt(15, 'coisas') + 0.12,
    prim: at(16), temp: wt(16, 'tempestade'), nao: wt(16, 'não'), discip: wt(16, 'discípulos'),
    out17: at(17), mesmo: wt(17, 'mesmo'), lugar: wt(17, 'lugar') - 0.1,
    seg18: at(18), acid: wt(18, 'acidente'), obed: wt(18, 'obediência') - 0.1,
    mapa: at(19), estavam: wt(19, 'estavam'), mar: wt(19, 'mar'), lado: wt(19, 'outro') - 0.05, fim: LIMITES[2],
  };

  // ================================================================ peças deste bloco
  const hsB = (u) => 200 + 70 * Math.pow(Math.abs(u) / BARCO.L, 3); // a altura da borda do barco em u
  const REMO = 60; // ângulo de descanso dos remos (mais deitado: os cabos ficam na altura do peito de quem rema)
  // o cabo do remo u (o mesmo cálculo do barcoGal), em coordenadas do barco
  function cabo(u, fz, remada) {
    const a = ((REMO + 16 * Math.sin(remada + fz)) * PI) / 180, py = -hsB(u) + 4;
    return [u + Math.sin(a) * 170, py - Math.cos(a) * 170];
  }
  // Remador sentado no banco atrás do remo u (fz: a fase do remo no barcoGal, 0 para u = -150 e 1.3 para u = 480), de
  // frente para a popa (à esquerda), com as duas mãos no cabo, na frente do peito; o corpo vai e volta com a remada.
  // Senta um pouco mais alto que os outros (y PISO + 60): o banco do remador, e o peito fica acima da borda.
  function remador(t, c, u, fz, remada, i, o = {}) {
    const x = u + (o.dx ?? 150), y = BARCO.PISO + 60, [hx, hy] = cabo(u, fz, remada);
    const lean = -7 * Math.cos(remada + fz), ln = (lean * PI) / 180;
    const loc = (dx, dy) => [dx * Math.cos(ln) + dy * Math.sin(ln), -dx * Math.sin(ln) + dy * Math.cos(ln)];
    return fig({ x, y, s: 1, c, t, lean, face: { blink: piscar(t, i), look: [-0.7, 0.05], ...(o.face || {}) },
      armL: { to: loc(hx - x - 24, hy - y + 4), hand: 'fist' }, armR: { to: loc(hx - x + 24, hy - y), hand: 'fist' } }).tudo;
  }
  // rosto de medo (boca fechada: só quem fala uma frase citada mexe a boca)
  const medo = (t, i, o = {}) => ({ blink: piscar(t, i), wide: 0.75, brow: [[-0.7, 0.55], [-0.7, 0.55]], curve: -0.5, mw: 20, ...o });
  // agarrado ao mastro (coordenadas do barco): de pé à esquerda do mastro, as duas mãos nele
  const noMastro = (t, c, i, o = {}) => fig({ x: BARCO.MASTRO[0] - 175, y: BARCO.PISO, s: 1, c, t, lean: 2 * Math.sin(t * 2.3 + i), face: medo(t, i, { look: [-0.6, -0.4] }),
    armL: { to: [-120, -200], hand: 'open' }, armR: { to: [192, -420], hand: 'fist' }, ...o }).tudo;
  // balde de madeira pendurado pela alça na mão (a mão em (0, 0)); inc gira em volta da mão
  const balde = (x, y, inc = 0, cheio = 1) => G(x, y, 1, `<path d="M -40 34 Q 0 -6 40 34" fill="none" stroke="#5A3A22" stroke-width="7"/><path d="M -46 34 L -36 108 Q 0 118 36 108 L 46 34 Z" fill="#8A5A36" ${stk(5.5)}/>` +
    `<path d="M -42 60 L 42 60 M -39 86 L 39 86" stroke="#5A3A22" stroke-width="6"/><ellipse cx="0" cy="34" rx="46" ry="13" fill="${cheio > 0.3 ? '#5E8EA0' : '#3A2416'}" ${stk(5)}/>`, inc);
  // pescador tirando água com o balde (o mesmo do bloco 1): enche embaixo, ergue para o lado e despeja para fora
  function tiraAgua(t, c, x, i, fase = 0, o = {}) {
    const ph = (((t * (o.ritmo || 0.95) + fase) % 1) + 1) % 1, fx = o.flip ? -1 : 1;
    const hx = kf(ph, [[0, 70], [0.3, 70], [0.58, 185, E.out], [0.82, 185], [1, 70, E.inOut]]);
    const hy = kf(ph, [[0, -170], [0.3, -170], [0.58, -370, E.out], [0.82, -370], [1, -170, E.inOut]]);
    const inc = kf(ph, [[0.55, 0], [0.7, -125, E.out], [0.84, -125], [1, 0]]);
    const lean = fx * kf(ph, [[0, 12], [0.3, 12], [0.6, -5], [0.85, -5], [1, 12]]);
    const F = fig({ x, y: BARCO.PISO, s: 1, c, t, lean, flip: o.flip, face: medo(t, i, { look: [0.7, -0.2], sweat: true }),
      armL: { to: [-150, -175], hand: 'open' }, armR: { to: [hx, hy], hand: 'fist' } });
    const ln = (lean * PI) / 180, lx = fx * hx, px = x + lx * Math.cos(ln) - hy * Math.sin(ln), py = BARCO.PISO + lx * Math.sin(ln) + hy * Math.cos(ln);
    const bal = balde(px, py, lean - fx * inc, ph < 0.68 ? 1 : 0);
    let ag = '';
    const q = prog(ph, 0.64, 0.98);
    if (q > 0 && q < 1) {
      for (let k = 0; k < 9; k++) { const u = clamp(q * 1.4 - k * 0.06); if (u <= 0 || u >= 1) continue; const ax = px + fx * (70 + u * 240), ay = py + 20 - 90 * u + 420 * u * u; ag += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="${f1(22 - k * 1.5)}" fill="#BFD8E2" stroke="#3E6A80" stroke-width="4" opacity="${r3(1 - u * 0.6)}"/>`; }
    }
    return { fig: F.tras + F.pes + F.bracoL + F.corpo + F.ombros + F.cabeca + bal + F.bracoR, agua: ag };
  }
  // Jesus sentado no barco ensinando (Marcos 4:1), virado para a praia (à esquerda): a mão aberta vai e volta devagar.
  // Boca fechada: a narração conta, ele não fala uma frase citada aqui.
  const jesusEnsina = (t, x) => fig({ x, y: BARCO.PISO + 120, s: 1, c: JESUS, t, flip: true,
    face: { blink: piscar(t, 40), look: [-0.8, 0.05], curve: 0.35, brow: [[-0.15, 0.3], [-0.15, 0.3]] },
    armR: { to: [235 + 20 * Math.sin(t * 2.1), -300 + 30 * Math.sin(t * 1.6 + 1)], hand: 'open' } }).tudo;
  // mesa de madeira escura (o pergaminho e as lamparinas ficam nela)
  function mesa(t, luz = 0.32) {
    let s = rect(-600, -500, 3120, 2100, '#2E1F16');
    for (let i = 0; i < 12; i++) s += `<path d="M -600 ${i * 160 - 300} C 300 ${i * 160 - 340} 1500 ${i * 160 - 260} 2520 ${i * 160 - 310}" stroke="#23170F" stroke-width="7" fill="none" opacity="0.7"/>`;
    return s + brilho(960, 470, 1100, luz + 0.03 * Math.sin(t * 3)) + ciscos(t, -200, -200, 2300, 1400, 24, 3, '#F6D9A0');
  }
  // o sol (disco e brilho) em (x, y)
  const sol = (x, y, cor = '#FFF8DC', r = 62, op = 0.6) => brilho(x, y, r * 5, op, 'jzGlowW') + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${cor}"/>`;
  // o mar da tempestade (céu e mar), como no bloco 1
  const marTempestade = (t, o = {}) => ceuTempestade(t, { y: o.Y ?? 560, flash: o.fl || 0, seed: o.seed || 23, vento: 90 }) +
    marGal(t, { y: o.Y ?? 560, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed || 41 });

  // ================================================================ 8. o cartão do capítulo
  const scCap = (t) => capitulo(t, T.cap, 1, 'Por que outros | barcos?');

  // ================================================================ 9. um dia inteiro de pregação (Marcos 4:1)
  // A praia à esquerda com a multidão; Jesus sentado no barco, perto da margem, ensinando. O dia passa: o sol atravessa
  // o céu do lago (leste) para o lado da praia (oeste), as nuvens correm e a luz esquenta.
  const BX = 1500, BS = 0.62, PRAIA = { lado: 'esq', yh: 540, topo: 640, base: 1000 };
  const POVO_PRAIA = { x0: -120, x1: 700, y0: 630, y1: 880, fileiras: 3, n: 7, s0: 0.32, s1: 0.58, c: POVO, olhar: 1, seed: 12 };
  function scDia(t) {
    const k = prog(t, T.dia, T.anoit), ke = E.inOut(k), u = lerp(0.12, 0.8, k);
    const sx = lerp(1780, 140, u), sy = 600 - 520 * Math.sin(PI * u);
    const kc = E.in(k);
    let s = ceu('dia', t * 7) + OP(kc * 0.95, ceu('tarde', t, { sol: false })) + sol(sx, sy, mix('#FFF8DC', '#FFE6A8', ke));
    s += montanhas(t, { y: 540 }) + OP(ke, montanhas(t, { y: 540, hora: 'tarde' }));
    s += marGal(t, { y: 540, bravo: 0.08, reflexo: sx }) + OP(ke, marGal(t, { y: 540, bravo: 0.08, hora: 'tarde', reflexo: sx }));
    const B = barcoGal(t, { x: BX, y: 840, s: BS, rot: balanco(t, 0.05).rot, vela: 'enrolada', remos: false, luz: lerp(1, 0.93, ke) });
    const gente = jesusEnsina(t, -420) +
      fig({ x: 200, y: BARCO.PISO + 120, s: 1, c: DISC(1), t, face: { blink: piscar(t, 1), look: [-0.8, 0] } }).tudo +
      fig({ x: 480, y: BARCO.PISO + 120, s: 1, c: DISC(2), t, face: { blink: piscar(t, 2), look: [-0.8, 0.1] } }).tudo;
    s += B.tudo(gente) + ondaFrente(t, { y: 850, bravo: 0.08, d: 0.6 });
    s += praia(t, PRAIA) + OP(ke, praia(t, { ...PRAIA, hora: 'tarde' }));
    s += multidao(t, POVO_PRAIA);
    s += tinta('#F2B07A', 0.16 * ke);
    return out(V(s, lerp(940, 1010, ke), 540, lerp(1.0, 1.08, ke)));
  }

  // ================================================================ 10. ao anoitecer, Jesus olhou para os discípulos
  // O mesmo lugar no pôr do sol (o sol desce atrás dos morros da praia). A câmera entra no barco; em "olhou" Jesus vira
  // da multidão para os discípulos; em "deu uma ordem" ele se levanta.
  function scAnoitece(t) {
    const k = prog(t, T.anoit, T.vamos), ch = E.inOut(prog(t, T.anoit + 0.15, T.olhou + 0.05));
    let s = ceu('sangue', t, { solX: 330, solY: lerp(380, 450, k) }) + montanhas(t, { y: 540, hora: 'tarde' });
    s += marGal(t, { y: 540, bravo: 0.08, hora: 'tarde', reflexo: 330 });
    const B = barcoGal(t, { x: BX, y: 840, s: BS, rot: balanco(t, 0.05).rot, vela: 'enrolada', remos: false, hora: 'tarde', luz: 0.86 });
    // Jesus: vira (espelha passando pelo perfil) e depois se levanta
    const gi = prog(t, T.olhou, T.olhou + 0.3), up = E.out(prog(t, T.deu - 0.15, T.deu + 0.3)), jx = -420;
    const J = fig({ x: jx, y: lerp(BARCO.PISO + 120, BARCO.PISO, up), s: 1, c: JESUS, t, flip: gi < 0.5,
      face: { blink: piscar(t, 41), look: gi < 0.5 ? [-0.8, 0.05] : [0.85, lerp(0.05, 0.2, up)], curve: lerp(0.3, 0, gi), brow: [[0.15 * up, 0.25], [0.15 * up, 0.25]] },
      armR: gi < 0.5 ? { to: [235, -300 + 20 * Math.sin(t * 1.6)], hand: 'open' } : { to: [110, -150], hand: 'mitt' }, armL: { to: [-100, -150], hand: 'mitt' } }).tudo;
    const olha = E.inOut(prog(t, T.olhou + 0.1, T.olhou + 0.45));
    const gente = giraX(jx, Math.abs(Math.cos(PI * gi)), J) +
      fig({ x: 200, y: BARCO.PISO + 120, s: 1, c: DISC(1), t, face: { blink: piscar(t, 1), look: [-0.8, lerp(0, -0.3, up)], wide: 0.3 * olha } }).tudo +
      fig({ x: 480, y: BARCO.PISO + 120, s: 1, c: DISC(2), t, face: { blink: piscar(t, 2), look: [-0.85, lerp(0.1, -0.25, up)], wide: 0.3 * olha } }).tudo;
    s += B.tudo(gente) + ondaFrente(t, { y: 850, bravo: 0.08, hora: 'tarde', d: 0.6 });
    s += praia(t, { ...PRAIA, hora: 'tarde' }) + multidao(t, POVO_PRAIA);
    s += tinta('#E0806A', 0.2);
    const [cx, cy] = L2([1100, 540], [1450, 620], ch);
    return out(V(s, cx, cy, lerp(1.2, 1.75, ch) + 0.04 * prog(t, T.olhou, T.vamos)), { vig: 1.2 });
  }

  // ================================================================ 11. "Vamos atravessar para o outro lado."
  // Jesus de pé na proa, contra o pôr do sol, fala (boca no ritmo da voz) e aponta o outro lado; a câmera segue o braço
  // até a outra margem, lá longe.
  function scFala(t) {
    const pk = E.out(prog(t, T.atrav - 0.25, T.atrav + 0.2)), pan = E.inOut(prog(t, T.atrav - 0.05, T.atrav + 0.95));
    let s = ceu('sangue', t, { solX: 160, solY: 520 }) + montanhas(t, { y: 650, hora: 'tarde', alto: 0.45, seed: 77 });
    s += marGal(t, { y: 650, bravo: 0.12, hora: 'tarde', reflexo: 160 });
    const B = barcoGal(t, { x: 0, y: 1000, s: 1, rot: balanco(t, 0.08).rot * 0.6, vela: 'enrolada', remos: false, hora: 'tarde', luz: 0.86 });
    const J = fig({ x: 700, y: BARCO.PISO, s: 1, c: JESUS, t, lean: 3 * pk,
      face: { blink: piscar(t, 42), look: [0.9, lerp(0.1, -0.1, pk)], open: bocaDe(t, 11), brow: [[0.1, 0.35], [0.1, 0.35]] },
      armR: { to: L2([70, -160], [250, -380], pk), hand: pk > 0.4 ? 'point' : 'mitt' }, armL: { to: [-90, -160], hand: 'mitt' } }).tudo;
    const gente = fig({ x: 260, y: BARCO.PISO + 120, s: 1, c: DISC(1), t, face: { blink: piscar(t, 1), look: [0.8, -0.3] } }).tudo + J;
    s += B.tudo(gente) + ondaFrente(t, { y: 1010, bravo: 0.1, hora: 'tarde', d: 0.6 });
    // a luz do pôr do sol por trás (contorno quente do lado esquerdo)
    s += brilho(160, 520, 900, 0.25, 'jzGlow') + tinta('#E0806A', 0.18);
    const [cx, cy] = L2([700, 560], [1120, 600], pan);
    return out(V(s, cx, cy, lerp(1.32, 1.05, pan)), { vig: 1.2 });
  }

  // ================================================================ 12a. eles deixaram a multidão para trás
  // Do mar, olhando para a praia: a multidão acena e vai ficando pequena (a margem se afasta), o barco passa remando
  // na frente, com Jesus sentado na popa, olhando para trás.
  function scDeixa(t) {
    const k = prog(t, T.deixa, T.levaram), ke = E.inOut(prog(t, T.deixa, T.levaram + 0.6)), sc = lerp(1.35, 0.85, ke);
    let s = ceu('sangue', t, { solX: 760, solY: 430 }) + marGal(t, { y: 560, bravo: 0.1, hora: 'tarde', reflexo: 760 });
    // a margem: os morros, a faixa de areia e o povo acenando (tudo se afasta junto, em volta do ponto (900, 600))
    let m = montanhas(t, { y: 560, hora: 'tarde', alto: 0.8, seed: 63 });
    const ar = HORAS.tarde.areia, beira = (x) => 606 + 6 * Math.sin(x * 0.006) + 3 * Math.sin(x * 0.017 + t);
    let d = 'M -800 546'; for (let x = -800; x <= 2700; x += 50) d += ` L ${x} ${f1(beira(x))}`; d += ' L 2700 546 Z';
    m += `<path d="${d}" fill="${ar}" ${stk(5)}/>`;
    let b = `M -800 ${f1(beira(-800))}`; for (let x = -750; x <= 2700; x += 50) b += ` L ${x} ${f1(beira(x))}`;
    m += `<path d="${b}" fill="none" stroke="${HORAS.tarde.espuma}" stroke-width="7" stroke-linecap="round" opacity="0.85"/>`;
    m += multidao(t, { x0: 260, x1: 1560, y0: 584, y1: 600, fileiras: 2, n: 13, s0: 0.2, s1: 0.24, c: POVO, seed: 5, bracos: (i, tt) => 0.55 + 0.45 * Math.sin(tt * 6 + i * 1.7) });
    s += `<g transform="translate(900 600) scale(${r3(sc)}) translate(-900 -600)">${m}</g>`;
    // o barco na frente, remando para a direita
    const rem = t * 3.4, B = barcoGal(t, { x: lerp(980, 1380, ke), y: 880, s: 0.46, rot: balanco(t, 0.1).rot, vela: 'enrolada', hora: 'tarde', luz: 0.86, remo: REMO, remada: rem });
    const gente = fig({ x: -700, y: BARCO.PISO + 120, s: 1, c: JESUS, t, flip: true, face: { blink: piscar(t, 43), look: [-0.9, 0], curve: 0.3 } }).tudo +
      remador(t, DISC(0), -150, 0, rem, 0) + remador(t, DISC(2), 480, 1.3, rem, 2);
    s += B.tudo(gente) + ondaFrente(t, { y: 900, bravo: 0.1, hora: 'tarde', d: 0.6 }) + tinta('#E0806A', 0.16);
    return out(V(s, 960, 560, 1.0 + 0.03 * k), { vig: 1.2 });
  }

  // ================================================================ 12b. e levaram Jesus no barco, do jeito que ele estava
  // Perto do barco: os discípulos remando, Jesus sentado na popa como estava; a praia fica pequena lá atrás e a luz cai.
  function scLevam(t) {
    const k = prog(t, T.levaram, T.marcos), rem = t * 3.4;
    let s = ceu('sangue', t, { solX: 300, solY: lerp(500, 560, k) }) + montanhas(t, { y: 600, hora: 'tarde', alto: 0.5, seed: 63 });
    // a praia lá atrás, com o povo bem pequeno (à esquerda)
    s += `<path d="M -700 592 L ${f1(lerp(560, 470, k))} 590 Q ${f1(lerp(600, 510, k))} 604 ${f1(lerp(560, 470, k))} 612 L -700 614 Z" fill="${HORAS.tarde.areia}" ${stk(4)}/>`;
    s += multidao(t, { x0: -120, x1: lerp(520, 430, k), y0: 600, y1: 604, fileiras: 1, n: 9, s0: 0.1, s1: 0.1, c: POVO, seed: 8, bracos: 0.6 });
    s += marGal(t, { y: 614, bravo: 0.12, hora: 'tarde', reflexo: 300, ox: -t * 40 });
    const B = barcoGal(t, { x: 1080, y: 960, s: 0.74, rot: balanco(t, 0.12).rot, vela: 'enrolada', hora: 'tarde', luz: lerp(0.86, 0.74, k), remo: REMO, remada: rem });
    const senta = E.inOut(prog(t, T.jeito - 0.2, T.jeito + 0.5));
    const gente = fig({ x: -760, y: BARCO.PISO + 120 + 8 * senta, s: 1, c: JESUS, t, lean: -4 * senta,
        face: { blink: piscar(t, 44), look: L2([0.6, 0.1], [0.2, 0.25], senta), curve: 0.3, brow: [[0.05, 0.15], [0.05, 0.15]] }, armR: { to: [120, -150], hand: 'mitt' }, armL: { to: [-110, -150], hand: 'mitt' } }).tudo +
      remador(t, DISC(0), -150, 0, rem, 0) + remador(t, DISC(2), 480, 1.3, rem, 2);
    s += B.tudo(gente) + ondaFrente(t, { y: 980, bravo: 0.12, hora: 'tarde', d: 0.6 }) + tinta('#C0708A', lerp(0.16, 0.26, k));
    return out(V(s, lerp(940, 990, k), 600, 1.04), { vig: 1.3 });
  }

  // ================================================================ 13. Marcos registra um detalhe (Marcos 4:36)
  // O pergaminho de Marcos 4 abre; a lupa (que aumenta de verdade o que está embaixo) corre até um versículo perto do
  // fim do capítulo e o marca-texto passa nele em "quase ninguém nota".
  function scDetalhe(t) {
    const PY = 470, LN = 22, [lx, ly, lw] = linhaPergaminho(LN, { y: PY });
    const ab = E.out(prog(t, T.marcos, T.marcos + 0.55)), hl = E.inOut(prog(t, T.quase, T.nota + 0.3));
    const perg = (tt) => pergaminhoMarcos(tt, { y: PY, aberto: lerp(0.15, 1, ab), destaque: LN, destaqueP: hl });
    let s = mesa(t) + perg(t);
    // a lupa: entra pelo alto, vai até a linha em "detalhe" e corre com o marca-texto
    const vem = E.inOut(prog(t, T.marcos + 0.45, T.detalhe + 0.1)), corre = E.inOut(prog(t, T.quase, T.nota + 0.3));
    const alvo = [lx - lw / 2 + 110 + (lw - 220) * corre, ly], [x, y] = L2([620, 260], alvo, vem), R = 150, op = clamp(prog(t, T.marcos + 0.4, T.marcos + 0.6));
    if (op > 0) {
      const id = 'b2Lp' + (UID++);
      s += lupa(x, y, R, op * 0.85, { aro: false, escuro: 0.6 });
      s += OP(op, `<clipPath id="${id}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${R}"/></clipPath><g clip-path="url(#${id})">${rect(-600, -500, 3120, 2100, '#EBDCB8')}${cam(perg(t), x, y, 1.7)}</g>`);
      const a = PI / 4, x0 = x + Math.cos(a) * R, y0 = y + Math.sin(a) * R, x1 = x + Math.cos(a) * (R + 190), y1 = y + Math.sin(a) * (R + 190);
      s += OP(op, `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="44" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="#6B4A33" stroke-width="30" stroke-linecap="round"/>` +
        `<circle cx="${f1(x)}" cy="${f1(y)}" r="${R}" fill="none" stroke="${OL}" stroke-width="18"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${R}" fill="none" stroke="#E9C46A" stroke-width="9"/>` +
        `<path d="M ${f1(x - R * 0.62)} ${f1(y - R * 0.5)} A ${f1(R * 0.8)} ${f1(R * 0.8)} 0 0 1 ${f1(x - R * 0.1)} ${f1(y - R * 0.8)}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`);
    }
    const ir = E.inOut(prog(t, T.detalhe - 0.3, T.detalhe + 0.6)), z = lerp(1.0, 1.28, ir) + 0.04 * prog(t, T.detalhe + 0.6, T.outros);
    const [cx, cy] = L2([960, 500], [lerp(960, lx, 0.55), ly - 30], ir);
    return out(V(s, cx, cy, z), { vig: 1.4 });
  }

  // ================================================================ 14. outros barcos também acompanhavam a travessia
  // Fim da tarde: o nosso barco com a lamparina acesa; a câmera abre e mostra os outros barcos seguindo, cada um com
  // a sua lamparina.
  const FROTA = [[880, 618, 0.22], [1560, 624, 0.28], [1220, 640, 0.36], [1830, 668, 0.44], [1420, 712, 0.56], [1760, 790, 0.72]];
  function scOutros(t) {
    const k = prog(t, T.outros, T.duas), rev = E.inOut(prog(t, T.outros + 0.1, T.barcos + 0.6));
    let s = ceu('sangue', t, { solX: 200, solY: 600 }) + montanhas(t, { y: 600, hora: 'tarde', alto: 0.55, seed: 63 });
    s += marGal(t, { y: 600, bravo: 0.2, hora: 'tarde', reflexo: 200, ox: -t * 30 });
    FROTA.forEach(([x, y, sc], i) => { s += barquinho(x + (t - T.outros) * 14 * sc, y, sc, t, { bravo: 0.2, vela: 'cheia', cor: '#2A2230', lamp: 1, gente: 2 + (i % 2) }); });
    const B = barcoGal(t, { x: 560, y: 840, s: 0.42, rot: balanco(t, 0.15).rot, vela: 'cheia', hora: 'tarde', luz: 0.78, lamparina: 1, remos: false });
    const gente = fig({ x: -680, y: BARCO.PISO + 120, s: 1, c: JESUS, t, face: { blink: piscar(t, 45), look: [0.6, 0.1], curve: 0.2 } }).tudo +
      fig({ x: 300, y: BARCO.PISO, s: 1, c: DISC(3), t, face: { blink: piscar(t, 3), look: [0.9, -0.1] }, armR: { to: [150, -260], hand: 'open' } }).tudo +
      fig({ x: 760, y: BARCO.PISO + 120, s: 1, c: DISC(1), t, face: { blink: piscar(t, 1), look: [0.9, 0] } }).tudo;
    s += B.tudo(gente) + ondaFrente(t, { y: 860, bravo: 0.2, hora: 'tarde', d: 0.7 }) + tinta('#7A6A9A', 0.2 + 0.08 * k);
    const [cx, cy] = L2([560, 640], [1060, 580], rev), dr = prog(t, T.barcos + 0.6, T.duas);
    return out(V(s, cx + 50 * dr, cy, lerp(1.6, 1.0, rev) + 0.05 * dr), { vig: 1.3 });
  }

  // ================================================================ 15. isso mostra duas coisas
  // Duas lamparinas de barro na mesa escura: acendem uma depois da outra, em "duas" e em "coisas".
  function scDuas(t) {
    const k = prog(t, T.duas, T.prim);
    let s = mesa(t, 0.12) + rect(-600, 700, 3120, 900, '#3A281C') + `<line x1="-600" y1="700" x2="2520" y2="700" ${stk(6)}/>`;
    [[760, T.l1], [1160, T.l2]].forEach(([x, tl], i) => {
      const p = prog(t, tl - 0.04, tl + 0.18), ap = 1 - E.out(p), fl = Math.sin(PI * prog(t, tl, tl + 0.45));
      s += brilho(x, 600, 420 * (1 + 0.5 * fl), 0.35 * (1 - ap) + 0.45 * fl) + `<ellipse cx="${x}" cy="702" rx="130" ry="14" fill="#000" opacity="0.35"/>` + lamparina(x, 700, 1.7, t + i, ap);
    });
    return out(V(s, 960, 620, lerp(1.45, 1.55, k)), { vig: 1.5 });
  }

  // ================================================================ 16. a tempestade não pegou só os discípulos
  // Noite e tempestade: o nosso barco jogado, os discípulos com medo; o raio em "tempestade"; a câmera abre em "não
  // pegou só" e mostra os outros barcos jogados pelas mesmas ondas.
  const FROTA2 = [[1160, 600, 0.3], [1560, 590, 0.26], [1780, 660, 0.46], [1340, 690, 0.56], [-60, 640, 0.4], [1680, 800, 0.74]];
  function scTodos(t) {
    const fl = luzRelampago(t, T.temp), rev = E.inOut(prog(t, T.nao - 0.25, T.discip + 0.3)), Y = 560;
    const bl = balanco(t, 1), by = 820 + bl.dy;
    let s = marTempestade(t, { Y, fl }) + relampago(t, T.temp, { x: 1020, y1: Y, seed: 5, flash: 0 });
    FROTA2.forEach(([x, y, sc], i) => { s += barquinho(x, y, sc, t, { bravo: 1, vela: 'batendo', cor: '#10141A', aro: '#5A6670', lamp: 1, gente: 2 + (i % 2) }); });
    const B = barcoGal(t, { x: 640, y: by, s: 0.48, rot: bl.rot, vela: 'batendo', agua: 0.3, hora: 'tempestade', lamparina: 1, remos: false });
    const tira = tiraAgua(t, MOLHADO(DISC(1)), 640, 1, 0.3);
    s += B.tudo(jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3) + tira.fig) + B.dentro(tira.agua) + ondaFrente(t, { y: by + 14, bravo: 1, hora: 'tempestade' });
    s += respingo(t, T.temp + 0.2, ...B.pos(1000, -120), { s: 0.8, dir: 0.4, seed: 4 }) + respingo(t, T.discip - 0.2, 1340, 700, { s: 0.5, dir: -0.3, seed: 9 });
    const [cx, cy] = L2([560, 610], [960, 540], rev);
    return out(V(s, cx, cy, lerp(1.6, 1.0, rev), tremor(t, T.temp, 16, 0.4)) + chuva(t, { n: 220, op: 0.55, ang: 18 }) +
      vento(t, { n: 6, op: 0.35, seed: 3 }) + OP(0.35 * fl, rect(0, 0, 1920, 1080, '#E6EEFF')), { vig: 1.4 });
  }

  // ================================================================ 17. outros barcos enfrentaram o mesmo vento no mesmo lugar
  // Perto de outro barco (madeira mais cinza): outros pescadores, um agarrado ao mastro e um tirando água; em "o mesmo
  // vento" a câmera abre e mostra o nosso barco ali perto, as mesmas rajadas passando pelos dois.
  function scVizinho(t) {
    const fl = luzRelampago(t, T.lugar), rev = E.inOut(prog(t, T.mesmo - 0.45, T.mesmo + 0.6)), Y = 540;
    const b1 = balanco(t, 1, 2), b0 = balanco(t, 1);
    let s = marTempestade(t, { Y, fl, seed: 31 }) + relampago(t, T.lugar, { x: 760, y1: Y, seed: 8, flash: 0 });
    // o nosso barco, um pouco mais longe, à esquerda
    const B0 = barcoGal(t, { x: 330, y: 700 + b0.dy * 0.6, s: 0.27, rot: b0.rot, vela: 'batendo', agua: 0.3, hora: 'tempestade', lamparina: 1, remos: false });
    s += B0.tudo(jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3)) + ondaFrente(t, { y: 712, bravo: 1, hora: 'tempestade', d: 0.4, seed: 7 });
    // o outro barco, perto, com a proa para a esquerda
    const B = barcoGal(t, { x: 1320, y: 860 + b1.dy, s: 0.6, rot: b1.rot, flip: true, vela: 'batendo', agua: 0.4, hora: 'tempestade', cor: '#7A7064', lamparina: 1, remos: false });
    const tira = tiraAgua(t, MOLHADO(POVO(4)), 620, 21, 0.55, { ritmo: 1.05 });
    // o da popa puxa a corda da vela (do canto da verga até a mão dele e até o cunho na borda)
    const pu = Math.sin(t * 3), mao = [-560 - 190 + 10 * pu, BARCO.PISO - 250 + 10 * pu];
    const corda = `<path d="M -330 -1080 L ${f1(mao[0])} ${f1(mao[1])} L -880 -215" fill="none" stroke="#4A3A2A" stroke-width="8" stroke-linecap="round"/>`;
    const gente = noMastro(t, MOLHADO(POVO(1)), 22) + fig({ x: -560, y: BARCO.PISO, s: 1, c: MOLHADO(POVO(6)), t, lean: -10 + 3 * pu,
      face: medo(t, 23, { look: [-0.5, -0.6] }), armL: { to: [-190 + 10 * pu, -250 + 10 * pu], hand: 'fist' }, armR: { to: [-110 + 10 * pu, -235 + 10 * pu], hand: 'fist' } }).tudo + corda + tira.fig;
    s += B.tudo(gente) + B.dentro(tira.agua) + ondaFrente(t, { y: 880 + b1.dy * 0.5, bravo: 1, hora: 'tempestade', seed: 19 });
    s += respingo(t, T.out17 + 0.5, ...B.pos(-900, -120), { s: 0.8, dir: 0.5, seed: 6 }) + respingo(t, T.lugar + 0.1, ...B0.pos(800, -100), { s: 0.5, dir: -0.4, seed: 2 });
    const [cx, cy] = L2([1300, 600], [880, 560], rev);
    return out(V(s, cx, cy, lerp(1.5, 1.0, rev)) + vento(t, { n: 9, op: 0.55, seed: 11 }) + chuva(t, { n: 200, op: 0.5, ang: 20 }) + OP(0.3 * fl, rect(0, 0, 1920, 1080, '#E6EEFF')), { vig: 1.4 });
  }

  // ================================================================ 18. a travessia não foi acidente, foi obediência
  // Memória (película sépia): Jesus de pé na proa aponta o outro lado (boca fechada); a câmera abre em "acidente" e,
  // em "obediência", os discípulos começam a remar e o barco anda.
  function scMemoria(t) {
    const t0 = T.seg18, vai = E.inOut(prog(t, T.obed - 0.1, T.mapa)), rema = prog(t, T.obed - 0.1, T.obed + 0.3);
    const rem = (T.obed - 0.1) * 3.4 + Math.max(0, t - (T.obed - 0.1)) * 3.4 * rema;
    let s = ceu('sangue', t, { solX: 200, solY: 520 }) + montanhas(t, { y: 640, hora: 'tarde', alto: 0.45, seed: 77 });
    s += marGal(t, { y: 640, bravo: 0.1, hora: 'tarde', reflexo: 200, ox: -vai * 120 });
    const B = barcoGal(t, { x: lerp(820, 980, vai), y: 920, s: 0.66, rot: balanco(t, 0.08).rot * 0.6, vela: 'enrolada', hora: 'tarde', luz: 0.86, remo: REMO, remada: rem });
    const J = fig({ x: 960, y: BARCO.PISO, s: 1, c: JESUS, t, lean: 3, face: { blink: piscar(t, 46), look: [0.9, -0.1], curve: 0.2, brow: [[0.05, 0.15], [0.05, 0.15]] },
      armR: { to: [250, -380], hand: 'point' }, armL: { to: [-90, -160], hand: 'mitt' } }).tudo;
    const gente = remador(t, DISC(0), -150, 0, rem, 0, { face: { look: [0.6, -0.1] } }) + remador(t, DISC(2), 480, 1.3, rem, 2, { face: { look: [0.7, -0.2] } }) + J;
    s += B.tudo(gente) + ondaFrente(t, { y: 940, bravo: 0.1, hora: 'tarde', d: 0.6 });
    // a câmera começa no rosto e no braço dele e abre em "acidente", a tempo de ver os remos entrando na água
    const ab = E.inOut(prog(t, T.acid - 0.2, T.obed + 0.3)), [cx, cy] = L2([1480, 560], [1080, 560], ab);
    return memoria(V(s, cx, cy, lerp(1.45, 1.05, ab) + 0.03 * prog(t, t0, T.acid)), t, t0);
  }

  // ================================================================ 19. só estavam naquele mar porque Jesus mandou
  // O mapa do mar da Galileia: a rota pontilhada vai de uma margem à outra com o barquinho; a nuvem de tempestade
  // aparece no meio do lago em "naquele mar"; o anel marca o destino em "outro lado".
  function scMapa(t) {
    const ro = E.inOut(prog(t, T.estavam - 0.1, T.lado + 0.2)), tp = E.out(prog(t, T.mar - 0.1, T.mar + 0.4)), mk = E.out(prog(t, T.lado, T.lado + 0.35));
    const s = mapaGalileia(t, { rota: ro, tempestade: tp, marca: mk });
    const z = lerp(1.0, 1.12, E.inOut(prog(t, T.mapa, T.fim)));
    // pé escuro: o pergaminho é claro e a legenda branca precisa de fundo
    const pe = `<defs><linearGradient id="b2pe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E140E" stop-opacity="0"/><stop offset="0.6" stop-color="#1E140E" stop-opacity="0.45"/><stop offset="1" stop-color="#1E140E" stop-opacity="0.6"/></linearGradient></defs><rect x="0" y="760" width="1920" height="320" fill="url(#b2pe)"/>`;
    return out(V(s, 960, 470, z) + pe, { vig: 1.3 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: LIMITES[1], b: T.dia, f: scCap, ref: null, cut: true },
    { a: T.dia, b: T.anoit, f: scDia, ref: 'Marcos 4:1', cut: true },
    { a: T.anoit, b: T.vamos, f: scAnoitece, ref: 'Marcos 4:35-36' },
    { a: T.vamos, b: T.deixa, f: scFala, ref: null, cut: true },
    { a: T.deixa, b: T.levaram, f: scDeixa, ref: null, cut: true },
    { a: T.levaram, b: T.marcos, f: scLevam, ref: null, cut: true },
    { a: T.marcos, b: T.outros, f: scDetalhe, ref: 'Marcos 4:36', cut: true },
    { a: T.outros, b: T.duas, f: scOutros, ref: null, cut: true },
    { a: T.duas, b: T.prim, f: scDuas, ref: null, cut: true },
    { a: T.prim, b: T.out17, f: scTodos, ref: null, cut: true },
    { a: T.out17, b: T.seg18, f: scVizinho, ref: null, cut: true },
    { a: T.seg18, b: T.mapa, f: scMemoria, ref: null, cut: true },
    { a: T.mapa, b: T.fim, f: scMapa, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [T.cap + 0.3, 'tambor', 0.6],
    [T.dia, 'multidao', 0.3, T.anoit - T.dia + 1.6], [T.dia + 0.2, 'passaros', 0.35],
    [T.anoit, 'brisa', 0.3, T.vamos - T.anoit], [T.olhou, 'pano', 0.35], [T.deu - 0.1, 'pano', 0.4],
    [T.atrav - 0.2, 'pano', 0.45], [T.atrav + 0.1, 'whoosh2', 0.25],
    [T.deixa, 'multidao', 0.28, T.levaram - T.deixa], [T.deixa + 0.3, 'agua', 0.3], [T.levaram + 0.4, 'agua', 0.3], [T.levaram + 1.6, 'agua', 0.25],
    [T.marcos + 0.05, 'pergaminho', 0.5], [T.marcos + 0.5, 'whoosh2', 0.3], [T.quase, 'escrita', 0.35],
    [T.outros, 'brisa', 0.3, T.duas - T.outros], [T.outros + 0.15, 'whoosh2', 0.25],
    [T.l1, 'tocha', 0.4], [T.l2, 'tocha', 0.4],
    [T.prim, 'chuva', 0.5, T.seg18 - T.prim], [T.prim, 'vento_a', 0.45, T.seg18 - T.prim], [T.temp, 'trovao', 0.85], [T.temp + 0.2, 'agua', 0.45], [T.nao - 0.2, 'whoosh2', 0.3],
    [T.out17 + 0.5, 'agua', 0.45], [T.mesmo - 0.4, 'whoosh2', 0.3], [T.lugar, 'trovao', 0.55],
    [T.seg18, 'projetor', 0.4], [T.obed, 'agua', 0.3],
    [T.mapa, 'pergaminho', 0.4], [T.estavam, 'escrita', 0.35], [T.mar, 'trovao', 0.25], [T.lado + 0.1, 'tinido_a', 0.3],
  ];
  return { cenas, som };
})();
