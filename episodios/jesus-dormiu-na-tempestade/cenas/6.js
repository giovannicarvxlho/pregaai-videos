// Bloco 6: a 4ª resposta, a pergunta (frases 48 a 52; de LIMITES[5] = at(48) a LIMITES[6] = at(53)). Marcos 4:40 e 4:35.
// O cartão "4ª RESPOSTA"; o mar em paz e os discípulos encharcados; Jesus se vira para eles e pergunta com calma (boca
// a partir de "Por que"); a memória em sépia da praia ao anoitecer e o "Vamos atravessar" (boca nas palavras dele); o
// mapa: a rota até a outra margem, o barco no meio da tempestade e a chegada; o barco real enchendo de água; e as duas
// luzes: a lamparina perto de Jesus que continua acesa no vento e a lamparina na mão de um discípulo que o vento apaga.
const BLOCO_6 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // a n-ésima vez que a palavra aparece na frase i (o wt do comum.js devolve a primeira)
  function wtN(i, w, n, d = 0) {
    const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4], nm = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase();
    let c = 0;
    if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nm(ws[k]) === nm(w) && ++c === n) return ts[k] + d;
    return wt(i, w, d);
  }

  // ================================================================ tempos
  const T = {
    cap: LIMITES[5],
    paz: at(49), vira: wt(49, 'olhou') - 0.1, olha: wt(49, 'Jesus') - 0.25, fala: wt(49, 'Por') - 0.3, ainda: wt(49, 'Ainda') - 0.3, fe: wt(49, 'fé'),
    mem: at(50), vamos: wt(50, 'Vamos') - 0.35,
    mapa: at(51), chegar: wt(51, 'chegar'), lado: wt(51, 'lado'), balanca: sub(51, 2)[0] - 0.25, enche: sub(51, 3)[0] - 0.25, mas: wt(51, 'mas') - 0.25, deus: wt(51, 'Deus'),
    luz: at(52), apaga0: wt(52, 'mas') - 0.25, apagou: wtN(52, 'apagou', 2), duas: wt(52, 'palavra') - 0.3,
    fim: LIMITES[6],
  };
  const RAIO = { balanca: T.balanca + 0.35, enche: T.enche + 0.5, luz: T.luz + 0.9, duas: T.duas + 1.2 };
  const luzDe = (t, lista) => lista.reduce((m, x) => Math.max(m, luzRelampago(t, x)), 0);

  // ================================================================ peças deste bloco
  // o reflexo do barco no mar liso (o desenho espelhado na linha d'água, recortado abaixo dela)
  function reflexo(svg, yw, op = 0.32, o = {}) {
    const id = 'b6rf' + (UID++), r = rng(o.seed || 3);
    let s = `<clipPath id="${id}"><rect x="-3000" y="${f1(yw + 2)}" width="8000" height="4000"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><g opacity="${r3(op)}" transform="translate(0 ${f1(2 * yw)}) scale(1 -1)">${svg}</g>`;
    for (let i = 0; i < 14; i++) { const y = yw + 8 + i * 22, x = (o.x0 ?? 300) + r() * (o.w ?? 1300), wd = 80 + r() * 220; s += `<line x1="${f1(x + Math.sin((o.t || 0) * 1.5 + i) * 8)}" y1="${f1(y)}" x2="${f1(x + wd)}" y2="${f1(y)}" stroke="#9AA8C8" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`; }
    return s + '</g>';
  }
  // pingos caindo de quem está encharcado (coordenadas do barco): a cada per segundos uma gota cai de (x, y)
  function pingos(t, x, y, seed, per = 0.9) {
    let s = '';
    for (let k = 0; k < 2; k++) { const q = ((((t + seed * 0.37 + k * per * 0.5) / per) % 1) + 1) % 1; s += `<ellipse cx="${f1(x + k * 26)}" cy="${f1(y + q * q * 90)}" rx="6" ry="9" fill="#C9D8EA" stroke="#2E3A4A" stroke-width="3" opacity="${r3(1 - q * 0.6)}"/>`; }
    return s;
  }
  // rosto do discípulo depois da tempestade: ainda assustado, envergonhado diante da pergunta
  const susto = (t, seed, o = {}) => ({ blink: piscar(t, seed), wide: 0.55, brow: [[-0.5, 0.55], [-0.5, 0.55]], curve: -0.18, mw: 18, ...o });
  // o barco parado no mar calmo, com os discípulos encharcados sentados nos bancos e Jesus de pé.
  // o.j: { x, flip, look, boca, armR, walk, face } (Jesus); o.d: (i) => opções do rosto de cada discípulo
  const SENTADOS = [{ i: 3, x: -700 }, { i: 0, x: -400 }, { i: 2, x: -100 }, { i: 1, x: 200 }];
  function barcoCalmo(t, o) {
    const B = barcoGal(o.tb ?? t, { x: o.x, y: o.y, s: o.s, vela: 'cheia', vento: 0.05, agua: 0.45, hora: 'noite', lamparina: 1, remos: false });
    let gente = '';
    SENTADOS.forEach((d, k) => {
      const yb = BARCO.PISO + 120;
      gente += fig({ x: d.x, y: yb, s: 1, c: MOLHADO(DISC(d.i)), t, face: susto(t, d.i + 2, o.d ? o.d(k) : {}), armL: { to: [-60, -150], hand: 'mitt' }, armR: { to: [70, -150], hand: 'mitt' } }).tudo;
      gente += pingos(t, d.x + 10, yb - 280, k);
    });
    const j = o.j || {};
    gente += fig({ x: j.x ?? BARCO.PROA[0] - 60, y: BARCO.PROA[1], s: 1, c: MOLHADO(JESUS), t, flip: j.flip, walk: j.walk, cloakWind: 0,
      face: { blink: j.semPiscar ? 0 : piscar(t, 5), look: j.look || [0.9, -0.05], brow: [[-0.12, 0.08], [-0.12, 0.08]], curve: 0.06, lid: 0.12, mw: 22, open: j.boca || 0, ...(j.face || {}) },
      armL: j.armL || { to: [-90, -140], hand: 'mitt' }, armR: j.armR || { to: [90, -140], hand: 'mitt' } }).tudo;
    return { B, barco: B.tudo(gente) };
  }
  // a noite calma: céu com lua e estrelas, os montes e o mar como espelho
  const noiteCalma = (t, o = {}) => ceu('noite', t, { luaX: o.luaX ?? 1500, luaY: o.luaY ?? 170 }) + montanhas(t, { y: o.y ?? 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: o.y ?? 600, bravo: 0, hora: 'noite', reflexo: o.luaX ?? 1500, estrelas: 50 });

  // ================================================================ 48. o cartão da 4ª resposta
  const scCartao = (t) => capitulo(t, at(48), 4, 'A pergunta');

  // ================================================================ 49. só depois que tudo ficou em paz, Jesus pergunta
  // (a) "Só depois que tudo ficou em paz": o barco parado no espelho, os pingos caindo da vela e das roupas
  function scPaz(t) {
    const u = prog(t, T.paz, T.olha), yw = 800;
    const { B, barco } = barcoCalmo(t, { x: 900, y: yw, s: 0.6, d: () => ({ look: [0.3, 0.6] }) });
    // gotas pingando da borda da vela no mar, com anéis
    let gotas = '';
    [[-120, 0.0], [260, 0.7], [520, 1.3]].forEach(([lx, f]) => {
      const per = 1.8, q = ((((t + f) / per) % 1) + 1) % 1, [gx, gy] = B.pos(lx, -520), yy = lerp(gy, yw + 40, Math.min(1, q * 2.2) ** 2);
      if (q < 0.45) gotas += `<ellipse cx="${f1(gx)}" cy="${f1(yy)}" rx="6" ry="9" fill="#DDE8F4" ${stk(3)}/>`;
      const p = prog(q, 0.45, 1); if (p > 0 && p < 1) gotas += `<ellipse cx="${f1(gx)}" cy="${yw + 40}" rx="${f1(14 + 120 * p)}" ry="${f1(4 + 14 * p)}" fill="none" stroke="#C9D4EA" stroke-width="4" opacity="${r3(0.7 * (1 - p))}"/>`;
    });
    const s = noiteCalma(t) + reflexo(barco, yw, 0.33, { x0: 300, w: 1300, t }) + barco + gotas;
    return out(V(s, lerp(880, 940, E.inOut(u)), lerp(520, 560, u), lerp(1.0, 1.12, E.inOut(u))), { vig: 1.35 });
  }
  // o barco dos planos de perto (b, c, d): o mesmo lugar, Jesus se vira na proa e dá dois passos até eles
  const PERTO = { x: 760, y: 930, s: 0.85 };
  const passo = (t) => E.inOut(prog(t, T.vira + 0.35, T.vira + 1.25));
  const jesusPerto = (t, o = {}) => {
    const virado = t >= T.vira, p = passo(t);
    return { x: lerp(800, 560, p), flip: virado, walk: p > 0.02 && p < 0.98 ? t * 6.5 : null, look: virado ? [0.85, 0.3] : [0.9, -0.05], ...o };
  };
  // (b) "é que Jesus olhou para os discípulos e perguntou": ele se vira da proa para eles; eles levantam os olhos
  function scVira(t) {
    const olham = E.out(prog(t, T.vira + 0.1, T.vira + 0.5));
    const { barco } = barcoCalmo(t, { ...PERTO, j: jesusPerto(t), d: (k) => ({ look: L2([0.3, 0.6], [0.85, -0.45 - 0.1 * k], olham), wide: lerp(0.4, 0.75, olham) }) });
    const s = noiteCalma(t, { y: 560, luaX: 300, luaY: 170 }) + barco;
    return out(V(s, lerp(1020, 990, prog(t, T.olha, T.fala)), 560, lerp(1.02, 1.08, prog(t, T.olha, T.fala))), { vig: 1.35 });
  }
  // (c) "Por que vocês estão com tanto medo?": de perto, ele pergunta com calma (sem bronca); a mão aberta para eles
  function scPergunta(t) {
    const boca = falaEntre(t, wt(49, 'Por'), fim(49));
    const { B, barco } = barcoCalmo(t, { ...PERTO, j: jesusPerto(t, { boca, armR: { to: [120, -210], hand: 'open' }, look: [0.85, 0.35], face: { brow: [[-0.22, 0.2], [-0.22, 0.2]], curve: 0.04 } }), d: () => ({ look: [0.85, -0.5] }) });
    const s = noiteCalma(t, { y: 560, luaX: 300, luaY: 170 }) + barco;
    const [hx, hy] = B.pos(560, BARCO.PROA[1] - 398);
    return out(V(s, hx - 60, hy + 120, lerp(1.95, 2.05, prog(t, T.fala, T.ainda))), { vig: 1.5 });
  }
  // (d) "Ainda não têm fé?": os dois juntos; ele ainda fala, e eles baixam os olhos no "fé"
  function scAinda(t) {
    const boca = falaEntre(t, wt(49, 'Por'), fim(49)), baixa = E.inOut(prog(t, T.fe - 0.3, T.fe + 0.3));
    const { barco } = barcoCalmo(t, { ...PERTO, j: jesusPerto(t, { boca, armR: { to: [110, -180], hand: 'open' }, look: [0.85, 0.35], face: { brow: [[-0.22, 0.2], [-0.22, 0.2]], curve: 0.04 } }),
      d: (k) => ({ look: L2([0.85, -0.5], [0.4, 0.8], baixa), lid: 0.45 * baixa, wide: lerp(0.6, 0.2, baixa), brow: [[-0.6, 0.5], [-0.6, 0.5]] }) });
    const s = noiteCalma(t, { y: 560, luaX: 300, luaY: 170 }) + barco;
    return out(V(s, lerp(930, 910, prog(t, T.ainda, T.mem)), 590, lerp(1.38, 1.46, prog(t, T.ainda, T.mem))), { vig: 1.45 });
  }

  // ================================================================ 50. a memória: a praia ao anoitecer e o "Vamos atravessar"
  // (a) "Eles tinham acabado de ouvir Jesus dizer": a praia, a multidão, Jesus de pé no barco perto da margem
  function scPraia(t) {
    const u = prog(t, T.mem, T.vamos);
    const B = barcoGal(t, { x: 1380, y: 820, s: 0.46, rot: balanco(t, 0.05).rot, vela: 'enrolada', hora: 'tarde' });
    const gente = fig({ x: 200, y: BARCO.PISO, s: 1, c: JESUS, t, face: { blink: piscar(t, 5), look: [0.6, 0], curve: 0.15 }, armR: { to: [120, -170], hand: 'open' } }).tudo +
      fig({ x: -420, y: BARCO.PISO, s: 1, c: DISC(1), t, flip: false, face: { blink: piscar(t, 2), look: [0.8, -0.1] } }).tudo +
      fig({ x: 720, y: BARCO.PISO, s: 1, c: DISC(4), t, flip: true, face: { blink: piscar(t, 4), look: [0.8, -0.1] } }).tudo;
    let s = ceu('tarde', t, { solX: 1650, solY: 330 }) + montanhas(t, { y: 540, hora: 'tarde', alto: 0.6 }) + marGal(t, { y: 540, bravo: 0.08, hora: 'tarde', reflexo: 1650 });
    s += B.tudo(gente) + ondaFrente(t, { y: 820, bravo: 0.08, hora: 'tarde', d: 0.6 });
    s += praia(t, { lado: 'esq', yh: 540, topo: 760, base: 1180, hora: 'tarde' }) + multidao(t, { x0: -200, x1: 820, y0: 640, y1: 900, fileiras: 3, n: 7, s0: 0.3, s1: 0.52, c: POVO, olhar: 1, bracos: (i, tt) => (i % 5 === 1 ? 0.15 + 0.1 * Math.sin(tt * 3 + i) : 0) });
    return memoria(V(s, lerp(1000, 1150, E.inOut(u)), lerp(520, 560, u), lerp(1.0, 1.16, E.inOut(u))), t, T.mem);
  }
  // (b) "Vamos atravessar para o outro lado": de perto, ele aponta o outro lado do mar (boca nas palavras dele)
  function scVamos(t) {
    const u = prog(t, T.vamos, T.mapa), aponta = EZ.over(prog(t, T.vamos + 0.2, T.vamos + 0.55)), boca = falaEntre(t, wt(50, 'Vamos'), fim(50));
    const B = barcoGal(t, { x: 820, y: 960, s: 0.9, rot: balanco(t, 0.05).rot * 0.5, vela: 'enrolada', hora: 'tarde', remos: false });
    const J = fig({ x: 300, y: BARCO.PISO, s: 1, c: JESUS, t, face: { blink: piscar(t, 5), look: [0.9, -0.1], curve: 0.18, open: boca },
      armR: { to: L2([110, -150], [300, -400], aponta), hand: aponta > 0.5 ? 'point' : 'mitt' }, armL: { to: [-100, -150], hand: 'mitt' } }).tudo;
    const d1 = fig({ x: -260, y: BARCO.PISO, s: 1, c: DISC(1), t, face: { blink: piscar(t, 2), look: L2([0.9, 0], [0.9, -0.5], aponta), wide: 0.3 * aponta } }).tudo;
    let s = ceu('tarde', t, { solX: 1700, solY: 380 }) + montanhas(t, { y: 600, hora: 'tarde', alto: 0.45 }) + marGal(t, { y: 600, bravo: 0.08, hora: 'tarde', reflexo: 1700 });
    s += B.tudo(d1 + J) + ondaFrente(t, { y: 980, bravo: 0.08, hora: 'tarde', d: 0.6 });
    const [hx, hy] = B.pos(300, BARCO.PISO - 398);
    return memoria(V(s, lerp(hx + 90, hx + 150, u), hy + 150, lerp(1.3, 1.26, u)), t, T.vamos, { semClarao: true });
  }

  // ================================================================ 51. o mapa: a rota, a tempestade no meio, a chegada
  // o barquinho do mapa (o mesmo desenho do mapaGalileia), na rota em u, com balanço bal (graus)
  function barcoMapa(u, bal = 0, s = 1) {
    const [bx, by] = rotaMapa(u), [nx, ny] = rotaMapa(Math.min(1, u + 0.02)), [qx, qy] = rotaMapa(Math.max(0, u - 0.02));
    const ang = (Math.atan2(ny - qy, nx - qx) * 180) / PI;
    return G(bx, by - 6, s, `<path d="M -34 0 L 34 0 Q 30 14 18 18 L -20 18 Q -30 12 -34 0 Z" fill="#7A5236" ${stk(4)}/><line x1="0" y1="0" x2="0" y2="-46" ${stk(4)}/><path d="M 2 -44 Q 26 -26 2 -6 Z" fill="#F4EAD2" ${stk(3.5)}/>`, ang * 0.3 + bal);
  }
  // o pé do quadro mais escuro nos planos do mapa (a legenda branca sobre o pergaminho claro)
  const PE_MAPA = `<defs><linearGradient id="b6pe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E140E" stop-opacity="0"/><stop offset="0.6" stop-color="#1E140E" stop-opacity="0.45"/><stop offset="1" stop-color="#1E140E" stop-opacity="0.6"/></linearGradient></defs><rect x="0" y="760" width="1920" height="320" fill="url(#b6pe)"/>`;
  // o anel dourado que acende no destino quando o barco chega
  const chegada = (t, t0) => { const p = prog(t, t0, t0 + 0.9), [ex, ey] = rotaMapa(1); return p > 0 && p < 1 ? `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="${f1(40 + 160 * E.out(p))}" fill="none" stroke="#E8B84A" stroke-width="${f1(12 * (1 - p) + 2)}" opacity="${r3(1 - p)}"/>` + brilho(ex, ey, 220, 0.6 * (1 - p)) : ''; };
  // (a) "Se Jesus disse que eles iam chegar do outro lado": a rota pontilhada corre até a outra margem, que ganha a marca
  function scRota(t) {
    const ro = E.inOut(prog(t, T.mapa + 0.25, T.chegar + 0.1)), mk = E.out(prog(t, T.chegar, T.chegar + 0.4));
    const s = mapaGalileia(t, { rota: ro, barco: false, marca: mk }) + barcoMapa(0.02) + chegada(t, T.lado - 0.1);
    return out(V(s, 960, lerp(548, 538, prog(t, T.mapa, T.balanca)), lerp(1.0, 1.04, prog(t, T.mapa, T.balanca))) + PE_MAPA, { vig: 1.3 });
  }
  // (b) "o barco podia balançar": perto do barquinho, debaixo da nuvem da tempestade, jogado de um lado para o outro
  const MEIO_ROTA = 0.47;
  function scBalanca(t) {
    const tp = E.out(prog(t, T.balanca - 0.1, T.balanca + 0.3)), bal = 22 * Math.sin(t * 7) * tp, fl = luzDe(t, [RAIO.balanca]);
    let s = mapaGalileia(t, { rota: 1, barco: false, marca: 1, tempestade: tp }) + barcoMapa(lerp(0.4, MEIO_ROTA, prog(t, T.balanca, T.enche)), bal, 1.1);
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="#E8F0FF" opacity="${r3(0.35 * fl)}"/>`;
    const [mx, my] = rotaMapa(MEIO_ROTA), ab = E.out(prog(t, T.balanca, T.balanca + 0.45));
    return out(V(s, lerp(960, mx, ab), lerp(538, my - 40, ab), lerp(1.04, 2.3, ab), tremor(t, RAIO.balanca, 8, 0.3)) + PE_MAPA, { vig: 1.4 });
  }
  // (c) "podia encher de água": o barco de verdade na tormenta, a água subindo dentro, Jesus dormindo na popa
  function scEnche(t) {
    const bl = balanco(t, 1, 2), u = prog(t, T.enche, T.mas), fl = luzDe(t, [RAIO.enche]);
    const B = barcoGal(t, { x: 1000, y: 840 + bl.dy * 0.6, s: 0.62, rot: bl.rot * 0.7, vela: 'batendo', agua: lerp(0.45, 0.85, E.inOut(u)), hora: 'tempestade', lamparina: 1, remos: false });
    const d = (i, x, seed) => fig({ x, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(i)), t, lean: 8 * Math.sin(t * 3 + seed), face: { blink: piscar(t, seed), wide: 0.8, brow: [[-0.7, 0.5], [-0.7, 0.5]], curve: -0.35, look: [0.2, 0.7] }, armL: { to: [-110, -120], hand: 'fist' }, armR: { to: [120, -130], hand: 'fist' } }).tudo;
    const gente = jesusNaPopa(t) + d(2, -100, 1) + d(6, 380, 3) + d(1, 760, 5);
    let s = ceuTempestade(t, { y: 560, flash: fl }) + marGal(t, { y: 560, bravo: 1, hora: 'tempestade' }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.9 });
    s += respingo(t, T.enche + 0.15, ...B.pos(700, -60), { s: 1.0, dir: -0.6, altura: 380 }) + respingo(t, T.enche + 0.95, ...B.pos(-200, -60), { s: 0.9, dir: -0.5, altura: 340, seed: 9 });
    s += vento(t, { ang: 186, n: 10, op: 0.35, sp: 1900 }) + chuva(t, { n: 220, op: 0.55, ang: -20 }) + relampago(t, RAIO.enche, { x: 1600, y1: 560 });
    return out(V(s, 960, lerp(520, 540, u), lerp(1.08, 1.16, u), tremor(t, T.enche + 0.15, 10, 0.4)), { vig: 1.45 });
  }
  // (d) "mas não ia afundar com o Filho de Deus dentro": o barquinho atravessa a nuvem e chega à outra margem
  function scChega(t) {
    const u = E.inOut(prog(t, T.mas + 0.15, T.deus)), tp = 1 - E.inOut(prog(t, T.mas + 0.9, T.deus - 0.1)), bal = 16 * Math.sin(t * 7) * tp;
    let s = mapaGalileia(t, { rota: 1, barco: false, marca: 1, tempestade: tp }) + barcoMapa(lerp(MEIO_ROTA, 1, u), bal, 1.1) + chegada(t, T.deus);
    const [mx, my] = rotaMapa(MEIO_ROTA), ab = E.inOut(prog(t, T.mas, T.mas + 1.1));
    return out(V(s, lerp(mx, 960, ab), lerp(my - 40, 540, ab), lerp(2.3, 1.04, ab) + 0.04 * prog(t, T.deus, T.luz)) + PE_MAPA, { vig: 1.35 });
  }

  // ================================================================ 52. as duas luzes
  // a lamparina de barro na mão, com a chama que o vento deita (dobra 0 a 1) e apaga (k 1 acesa, 0 apagada)
  function lampMao(x, y, s, t, k, dobra) {
    const fl = 1 + Math.sin(t * 23) * 0.12 + Math.sin(t * 9.1) * 0.1, h = 100 * fl * k, bx = 92, by = -24, dx = -dobra * h * 0.75, dy = -h * (1 - 0.4 * dobra);
    let g = `<path d="M -60 0 Q -60 -36 0 -36 Q 70 -36 92 -22 L 60 -10 Q 50 0 30 0 Z" fill="url(#jzBronze)" ${stk(5)}/><ellipse cx="0" cy="-36" rx="34" ry="9" fill="#8F6226" ${stk(4)}/>`;
    if (k > 0.03) {
      g += `<circle cx="${f1(bx + dx * 0.5)}" cy="${f1(by + dy * 0.5)}" r="${f1(h * 0.9)}" fill="url(#jzGlow)" opacity="0.8"/>`;
      g += `<path d="M ${bx - 14} ${by} C ${f1(bx - 20 + dx * 0.3)} ${f1(by + dy * 0.5)} ${f1(bx + dx * 0.8 - 8)} ${f1(by + dy * 0.8)} ${f1(bx + dx)} ${f1(by + dy)} C ${f1(bx + dx * 0.6 + 18)} ${f1(by + dy * 0.6)} ${f1(bx + 22)} ${f1(by + dy * 0.3)} ${bx + 14} ${by} Z" fill="#FFB43C" ${stk(4)}/>`;
      g += `<path d="M ${bx - 4} ${by - 4} C ${f1(bx - 6 + dx * 0.25)} ${f1(by + dy * 0.4)} ${f1(bx + dx * 0.5)} ${f1(by + dy * 0.55)} ${f1(bx + dx * 0.55)} ${f1(by + dy * 0.6)} C ${f1(bx + dx * 0.4 + 8)} ${f1(by + dy * 0.4)} ${bx + 8} ${f1(by + dy * 0.2)} ${bx + 4} ${by - 4} Z" fill="#FFF0B3"/>`;
    } else g += `<circle cx="${bx}" cy="${by}" r="5" fill="#3A2A22"/>`;
    return G(x, y, s, g);
  }
  // a fumaça que sobe do pavio apagado (coordenadas da tela), torcendo e indo com o vento
  function fumaca(t, t0, x, y, s = 1) {
    const p = prog(t, t0, t0 + 2.2);
    if (p <= 0 || p >= 1) return '';
    let d = `M ${f1(x)} ${f1(y)}`;
    for (let k = 1; k <= 10; k++) { const q = (k / 10) * Math.min(1, p * 2.2), yy = y - q * 260 * s, xx = x + q * 170 * s + Math.sin(q * 9 + t * 5) * 22 * s * q; d += ` L ${f1(xx)} ${f1(yy)}`; }
    return `<path d="${d}" fill="none" stroke="#B8BCC8" stroke-width="${f1(12 * s)}" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(0.6 * (1 - p))}"/>`;
  }
  // (a) "O medo não apagou o poder de Jesus": a lamparina da popa, junto de Jesus dormindo, segue acesa na tempestade
  function scLuzPopa(t) {
    const bl = balanco(t, 0.8, 1), u = prog(t, T.luz, T.apaga0), fl = luzDe(t, [RAIO.luz]);
    const B = barcoGal(t, { x: 2250, y: 1160 + bl.dy * 0.4, s: 1.5, rot: bl.rot * 0.4, vela: 'batendo', agua: 0.4, hora: 'tempestade', lamparina: 1, remos: false });
    let s = ceuTempestade(t, { y: 500, flash: fl }) + marGal(t, { y: 500, bravo: 0.9, hora: 'tempestade' }) + B.tudo(jesusNaPopa(t)) + ondaFrente(t, { y: B.y + 30, bravo: 0.9, hora: 'tempestade', d: 0.95 });
    s += vento(t, { ang: 186, n: 10, op: 0.32, sp: 1800 }) + chuva(t, { n: 200, op: 0.5, ang: -18 }) + relampago(t, RAIO.luz, { x: 1500, y1: 500, raio: false });
    const [lx, ly] = B.pos(BARCO.LAMP[0] + 60, BARCO.LAMP[1] + 60), [jx, jy] = B.pos(-900, -360);
    return out(V(s, lerp(lx * 0.5 + jx * 0.5 + 120, lx * 0.6 + jx * 0.4 + 60, E.inOut(u)), lerp(ly * 0.5 + jy * 0.5 + 60, ly * 0.55 + jy * 0.45 + 40, u), lerp(1.0, 1.14, E.inOut(u))), { vig: 1.45 });
  }
  // o discípulo com a lamparina na mão, no meio do barco (coordenadas do barco); k e dobra da chama
  const LAMP_D = { i: 3, x: 300, mao: [130, -205], s: 1.5 };
  // a chama na tela, para o barco B (y: o chão onde ele pisa): a boca da lamparina na mão
  const chamaD = (B, y = BARCO.PISO) => B.pos(LAMP_D.x + LAMP_D.mao[0] - 40 + 92 * LAMP_D.s, y + LAMP_D.mao[1] + 30 - 24 * LAMP_D.s);
  function discLamp(t, k, o = {}) {
    return fig({ x: LAMP_D.x, y: o.y ?? BARCO.PISO, s: 1, c: MOLHADO(DISC(LAMP_D.i)), t, lean: o.lean || 0,
      face: { blink: piscar(t, 3), wide: o.wide ?? 0.7, brow: [[-0.65, 0.5], [-0.65, 0.5]], curve: -0.3, mw: 18, look: o.look || [0.4, 0.5] },
      armR: { to: LAMP_D.mao, hand: 'mitt', prop: (x, y) => lampMao(x - 40, y + 30, LAMP_D.s, t, k, o.dobra || 0) }, armL: { to: [LAMP_D.mao[0] - 60, LAMP_D.mao[1] + 30], hand: 'mitt', front: true } }).tudo;
  }
  // (b) "mas apagou a confiança deles": o vento deita a chama na mão do discípulo e apaga no segundo "apagou"
  function scApaga(t) {
    const bl = balanco(t, 0.8, 3);
    const k = t < T.apagou - 0.1 ? 1 : 1 - prog(t, T.apagou - 0.1, T.apagou + 0.04), dobra = lerp(0.2, 0.85, prog(t, T.apaga0, T.apagou)) + 0.15 * Math.sin(t * 31);
    const B = barcoGal(t, { x: 1250, y: 1180 + bl.dy * 0.3, s: 1.0, rot: bl.rot * 0.3, vela: 'batendo', agua: 0.5, hora: 'tempestade', remos: false });
    const apagado = prog(t, T.apagou, T.apagou + 0.5);
    // de pé no banco (mais alto que a borda), para a lamparina ficar acima do costado
    const yD = BARCO.PISO - 110, D = discLamp(t, k, { y: yD, dobra, wide: lerp(0.7, 1, apagado), look: L2([0.75, 0.45], [0.8, 0.2], apagado) });
    let s = ceuTempestade(t, { y: 520 }) + marGal(t, { y: 520, bravo: 0.9, hora: 'tempestade' }) + B.tudo(D) + ondaFrente(t, { y: B.y + 30, bravo: 0.9, hora: 'tempestade', d: 0.95 });
    // a chama na tela (para a luz quente no rosto e a fumaça)
    const [cx, cy] = chamaD(B, yD);
    s += OP(0.55 * k, `<circle cx="${f1(cx - 60)}" cy="${f1(cy - 60)}" r="380" fill="url(#jzGlow)" style="mix-blend-mode:screen"/>`);
    s += tinta('#25304A', 0.4 * apagado) + fumaca(t, T.apagou, cx, cy - 6, 1.1);
    s += vento(t, { ang: 186, n: 12, op: 0.4, sp: 2100, seed: 8 }) + chuva(t, { n: 220, op: 0.55, ang: -20 });
    return out(V(s, cx - 150, cy - 110, lerp(1.5, 1.58, prog(t, T.apaga0, T.duas)), tremor(t, T.apagou - 0.05, 5, 0.3)), { vig: 1.5 });
  }
  // (c) "a confiança deles na palavra que ele já tinha dado": as duas luzes no mesmo barco: o discípulo no escuro, com a
  // fumaça ainda subindo, e a lamparina acesa junto de Jesus na popa. A câmera vai do escuro para a luz.
  function scDuas(t) {
    const bl = balanco(t, 0.85, 4), u = prog(t, T.duas, T.fim), fl = luzDe(t, [RAIO.duas]);
    const B = barcoGal(t, { x: 960, y: 830 + bl.dy * 0.5, s: 0.6, rot: bl.rot * 0.5, vela: 'batendo', agua: 0.55, hora: 'tempestade', lamparina: 1, remos: false });
    const outros = fig({ x: -160, y: BARCO.PISO + 60, s: 1, c: MOLHADO(DISC(0)), t, face: { blink: piscar(t, 1), wide: 0.7, brow: [[-0.65, 0.5], [-0.65, 0.5]], curve: -0.3, look: [0.6, 0.4] }, armL: { to: [-100, -170], hand: 'fist' }, armR: { to: [110, -180], hand: 'fist' } }).tudo +
      fig({ x: 760, y: BARCO.PISO + 40, s: 1, c: MOLHADO(DISC(1)), t, flip: true, face: { blink: piscar(t, 2), wide: 0.7, brow: [[-0.65, 0.5], [-0.65, 0.5]], curve: -0.3, look: [0.6, 0.4] }, armL: { to: [-100, -170], hand: 'fist' }, armR: { to: [110, -180], hand: 'fist' } }).tudo;
    const gente = jesusNaPopa(t) + outros + discLamp(t, 0, { wide: 0.9, look: [0.5, 0.6] });
    let s = ceuTempestade(t, { y: 560, flash: fl }) + marGal(t, { y: 560, bravo: 0.9, hora: 'tempestade' }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 0.9, hora: 'tempestade', d: 0.9 });
    s += vento(t, { ang: 186, n: 10, op: 0.32, sp: 1900 }) + chuva(t, { n: 200, op: 0.5, ang: -18 }) + relampago(t, RAIO.duas, { x: 1700, y1: 560, raio: false });
    // o escuro em volta e a poça de luz da lamparina da popa (que alcança Jesus)
    const [lx, ly] = B.pos(BARCO.LAMP[0] + 80, BARCO.LAMP[1] + 80), [cx, cy] = chamaD(B), id = 'b6lz' + (UID++);
    s += `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(lx + 150)}" cy="${f1(ly + 60)}" r="560"><stop offset="0.3" stop-color="#05070C" stop-opacity="0"/><stop offset="1" stop-color="#05070C" stop-opacity="0.7"/></radialGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
    s += `<circle cx="${f1(lx + 120)}" cy="${f1(ly + 60)}" r="360" fill="url(#jzGlow)" opacity="0.4" style="mix-blend-mode:screen"/>`;
    s += fumaca(t, T.apagou, cx, cy, 0.6);
    const p = E.inOut(prog(t, T.duas + 0.2, T.fim - 0.4));
    return out(V(s, lerp(cx - 40, lx + 260, p), lerp(cy - 60, ly + 80, p), lerp(1.25, 1.5, p)), { vig: 1.5 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.paz, f: scCartao, ref: null, cut: true },
    { a: T.paz, b: T.olha, f: scPaz, ref: 'Marcos 4:40', cut: true },
    { a: T.olha, b: T.fala, f: scVira, ref: null, cut: true },
    { a: T.fala, b: T.ainda, f: scPergunta, ref: null, cut: true },
    { a: T.ainda, b: T.mem, f: scAinda, ref: null, cut: true },
    { a: T.mem, b: T.vamos, f: scPraia, ref: 'Marcos 4:35', cut: true },
    { a: T.vamos, b: T.mapa, f: scVamos, ref: null, cut: true },
    { a: T.mapa, b: T.balanca, f: scRota, ref: null, cut: true },
    { a: T.balanca, b: T.enche, f: scBalanca, ref: null, cut: true },
    { a: T.enche, b: T.mas, f: scEnche, ref: null, cut: true },
    { a: T.mas, b: T.luz, f: scChega, ref: null, cut: true },
    { a: T.luz, b: T.apaga0, f: scLuzPopa, ref: null, cut: true },
    { a: T.apaga0, b: T.duas, f: scApaga, ref: null, cut: true },
    { a: T.duas, b: T.fim, f: scDuas, ref: null },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [T.cap + 0.3, 'tambor', 0.55],                                                    // o selo da 4ª resposta
    [T.vira, 'pano', 0.35], [T.vira + 0.4, 'passos_b', 0.25],                         // ele se vira e dá dois passos
    [T.mem, 'projetor', 0.3], [T.mem + 0.1, 'multidao', 0.2],                         // a memória da praia
    [T.vamos + 0.2, 'pano', 0.3],                                                     // o braço apontando
    [T.mapa, 'pergaminho', 0.4], [T.mapa + 0.25, 'escrita', 0.35], [T.chegar, 'carimbo', 0.35], [T.lado - 0.1, 'ceu_abre', 0.2],
    [T.balanca, 'whoosh2', 0.4], [T.balanca, 'vento_a', 0.35, T.enche - T.balanca], [RAIO.balanca, 'trovao', 0.45],
    [T.enche, 'chuva', 0.45, T.mas - T.enche], [T.enche, 'vento_a', 0.4, T.mas - T.enche], [T.enche + 0.15, 'agua', 0.45], [T.enche + 0.95, 'agua', 0.4], [RAIO.enche, 'trovao', 0.5],
    [T.mas, 'whoosh2', 0.4], [T.deus, 'ceu_abre', 0.35],                              // a câmera abre; o barco chega
    [T.luz, 'chuva', 0.4, T.fim - T.luz], [T.luz, 'vento_a', 0.35, T.fim - T.luz], [T.luz, 'tocha', 0.25, T.apaga0 - T.luz], [RAIO.luz, 'trovao', 0.45],
    [T.apaga0, 'tocha', 0.4, T.apagou - T.apaga0 + 0.05], [T.apagou - 0.12, 'whoosh2', 0.5], // a rajada apaga a chama
    [T.duas + 0.3, 'coracao', 0.3], [RAIO.duas, 'trovao', 0.35],
  ];
  return { cenas, som };
})();
