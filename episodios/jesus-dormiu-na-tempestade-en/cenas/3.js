// Bloco 3: a 2ª resposta, "Por que Jesus dormia?" (frases 20 a 30; de LIMITES[2] a LIMITES[3]). Marcos 4:37-38.
// Planos: o cartão da 2ª resposta; o lago entre os montes ao entardecer; o vento frio descendo pelos vales; o céu
// fechando do nada; o vendaval (a vela estala; o relâmpago e o trovão caem na pausa depois da frase 23); as ondas
// batendo no costado, a água entrando por cima da borda e o barco enchendo; a memória (sépia) dos pescadores jogando a
// rede num dia de sol; o pescador experiente agarrado ao mastro; a câmera procurando Jesus pelo barco; a popa, Jesus
// dormindo com a cabeça no travesseiro; o relâmpago no rosto dele; o rosto sereno com a luz da lamparina e a onda que
// estoura sem acordá-lo.
const BLOCO_3 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(Math.min(1, op))}"/>` : '');
  const escurece = (op, cor = '#05080C') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  // o clarão do relâmpago por cima de tudo (o relampago() do comum fica atrás do mar, só no céu)
  const clarao = (I, k = 0.4) => (I > 0.01 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#E6EEFF" opacity="${r3(I * k)}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  // rostos
  const medo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), wide: 0.85 * k, brow: [[-0.75 * k, 0.55 * k], [-0.75 * k, 0.55 * k]], curve: -0.45 * k, mw: 22, ...o });
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), curve: 0.3, ...o });

  // ================================================================ tempos
  const T = {
    cap: LIMITES[2], lago: at(21), vale: at(22), nasce: wt(22, "a", -0.25), vend: at(23),
    bate: at(24), joga: wt(24, "and", -0.15), enche: wt(24, "filling", -0.2),
    mem: at(25), mem2: wt(25, "knew", -0.25), medo: at(26), onde: at(27),
    popa: at(28), dorme: wt(28, "sleeping", -0.25), ign: at(29), gov: at(30), ondas: wt(30, "doesn't", -0.25), fim: LIMITES[3],
  };
  const tRaio23 = fim(23) - 0.05;             // o relâmpago do vendaval cai na pausa de 0,6 s depois da frase 23
  const tRaio22 = wt(22, "violent");         // o primeiro, longe
  const tRaio26 = T.medo + 0.12, tRaio29 = wt(29, "danger", -0.05);
  const tCrista = lerp(wt(24, "boat") - 0.55, wt(24, "boat") + 1.3, 0.55); // a onda quebra dentro do barco

  // ================================================================ peças deste bloco
  // morro de perto num lado do lago (o lago cercado): a crista desce do alto do quadro até a água, e o pé do morro
  // segue a margem em diagonal para fora do quadro (o mar fica aberto na frente)
  function encosta(lado, cor, seed = 3) {
    const r = rng(seed), sg = lado === 'esq' ? 1 : -1, fx = (x) => (lado === 'esq' ? x : 1920 - x);
    const crista = [[-900, 40], [-520, 90], [-170, 230], [100, 420], [300, 580], [450, 676], [560, 712]];
    const margem = [[520, 750], [380, 820], [140, 930], [-200, 1080], [-900, 1300]];
    const pts = [...crista, ...margem];
    let s = `<path d="M ${fx(-900)} 1500 ` + pts.map(([x, y]) => `L ${f1(fx(x))} ${f1(y)}`).join(' ') + ` Z" fill="${cor}" ${stk(6)}/>`;
    s += `<path d="${margem.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(fx(x))} ${f1(y - 8)}`).join(' ')}" fill="none" stroke="#FFF1D8" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`;
    // riscos de encosta e arbustos escuros
    for (let i = 0; i < 9; i++) { const k = r(), x = lerp(-500, 400, k), y = lerp(150, 640, k) + 50 + r() * 90; s += `<path d="M ${f1(fx(x))} ${f1(y)} q ${f1(sg * (16 + r() * 20))} ${f1(30 + r() * 20)} ${f1(sg * (10 + r() * 24))} ${f1(60 + r() * 30)}" fill="none" stroke="${shade(cor, 0.7)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`; }
    for (let i = 0; i < 6; i++) { const k = r(), x = lerp(-600, 380, k), y = lerp(110, 600, k) + 20; s += `<circle cx="${f1(fx(x))}" cy="${f1(y)}" r="${f1(16 + r() * 16)}" fill="${shade(cor, 0.72)}" ${stk(4)}/>`; }
    return s;
  }
  // céu e mar da tempestade (de fundo), com o relâmpago de longe atrás do mar
  function fundoTempestade(t, o = {}) {
    const Y = o.y ?? 560, fl = o.tRaio != null ? luzRelampago(t, o.tRaio) : 0;
    let s = ceuTempestade(t, { y: Y, flash: fl, vento: o.vento ?? 110, seed: o.seed });
    if (o.tRaio != null) s += relampago(t, o.tRaio, { x: o.raioX ?? 520, y1: Y + 10, flash: 0.35, raio: o.raio });
    s += marGal(t, { y: Y, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed });
    return s;
  }
  // os discípulos do plano médio (coordenadas do barco): quem está em cada lugar
  // p: 0 a 1, o pânico (o rosto e os braços)
  function tripulacao(t, p, o = {}) {
    let g = '';
    const sob = Math.sin(t * 5);
    // 2: na popa do meio, segura a borda
    g += fig({ x: -230, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: 6 * p, face: medo(t, 2, p, { look: [0.6, -0.2] }),
      armL: { to: [-150, -150], hand: 'fist' }, armR: { to: [130, -170], hand: 'fist' } }).tudo;
    // 0: o mais velho, junto do mastro
    if (o.semVelho !== true) g += fig({ x: 300, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(0)), t, flip: true, face: medo(t, 0, p, { look: [-0.3, -0.5] }),
      armL: { to: [160, -420], hand: 'fist' }, armR: { to: [120, -250], hand: 'fist', front: true } }).tudo;
    // 1: puxa a escota da vela com força
    g += fig({ x: 560, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, lean: -8 - 4 * p * sob, face: medo(t, 1, p, { look: [-0.6, -0.6] }),
      armL: { to: [-170, -480 + 20 * sob], hand: 'fist' }, armR: { to: [-90, -400 + 20 * sob], hand: 'fist', front: true } }).tudo;
    // 3: na proa, o braço na frente do rosto
    g += fig({ x: 860, y: BARCO.PROA[1], s: 1, c: MOLHADO(DISC(3)), t, flip: true, tilt: -6 * p, face: medo(t, 3, p, { look: [0.6, 0] }),
      armL: { to: [60, -420], hand: 'open', front: true }, armR: { to: [130, -170], hand: 'fist' } }).tudo;
    return g;
  }
  // o barco no mar bravo: devolve { s, B }. o: x, y, s, bravo, rot (soma ao balanço), fase, vela, rasgo, agua, lamp,
  // gente (B) => svg nas coordenadas do barco, antes (svg dentro do barco desenhado antes das pessoas), onda (onda da frente)
  function barcoBravo(t, o) {
    const bl = balanco(t, o.bravo ?? 1, o.fase || 0), y = o.y + bl.dy * (o.dy ?? 1);
    const B = barcoGal(t, { x: o.x, y, s: o.s, rot: bl.rot * (o.rk ?? 1) + (o.rot || 0), vela: o.vela || 'batendo', rasgo: o.rasgo, vento: 1, agua: o.agua || 0,
      hora: 'tempestade', remos: false, lamparina: o.lamp, flip: o.flip });
    let s = (o.atras ? B.dentro(o.atras(B)) : '') + B.tras + (o.antes ? B.dentro(o.antes(B)) : '') + (o.gente ? B.dentro(o.gente(B)) : '') + B.casco + B.frente;
    if (o.depois) s += B.dentro(o.depois(B));
    if (o.frente) s += o.frente(B, y);
    if (o.onda !== false) s += ondaFrente(t, { y: y + 24, bravo: o.bravo ?? 1, hora: 'tempestade', d: o.d ?? 0.85, altura: o.altura ?? 1, seed: o.seedOnda });
    return { s, B, y };
  }
  // jarro de barro na mão (prop do braço), para tirar água
  const jarroMao = (cheio) => (x, y, a) => {
    let g = G(x + Math.cos(a) * 30, y + Math.sin(a) * 30, 1.2, `<path d="M -34 -40 Q -46 10 -22 40 L 22 40 Q 46 10 34 -40 Z" fill="#D39A62" ${stk(5)}/><ellipse cx="0" cy="-40" rx="36" ry="10" fill="#6A3A22" ${stk(4)}/>`, (a * 180) / PI - 90);
    return g;
  };
  // Uma onda só que cresce na frente do barco, passa da borda de perto e despenca dentro dele. É uma fileira do mar
  // do comum (_fileira: o mesmo corpo, o mesmo traço e a mesma crista de espuma) com uma lombada no lugar das ondas em
  // série. Coordenadas do quadro: xc, o centro; yb, a base (a linha d'água do barco); H, a altura da crista; sig, a
  // largura. Desenhe antes da onda da frente (o.frente do barcoBravo).
  function ondaSurge(t, xc, yb, H, sig) {
    if (H < 4) return '';
    const P = HORAS.tempestade, kk = sig * 0.7, g = (x) => Math.exp(-Math.pow((x - xc) / sig, 2));
    const w = { A: H * 1.6, lam: 2 * PI * kk, k: 1 / kk, yk: yb, pt: (x) => [x + 0.18 * H * g(x) * ((x - xc) / sig), yb - H * g(x)], cristas: () => [[xc, 7]] };
    return _fileira(t, w, P, mix3(P.mar, 0.72), 0.9, 1, xc - 2.6 * sig, xc + 2.6 * sig, 1500, 31);
  }
  // a tarrafa (rede de lançar) no ar, abrindo: centro em (x, y), raio r, abertura k (0 a 1), em perspectiva
  function tarrafa(x, y, r, k, hx, hy) {
    const id = 'b3tf' + (UID++), rx = r * lerp(0.25, 1, k), ry = r * lerp(0.2, 0.34, k);
    let m = '';
    for (let i = -10; i <= 10; i++) m += `M ${f1(x + i * 26 - 400)} ${f1(y - 400)} l 800 800 M ${f1(x + i * 26 + 400)} ${f1(y - 400)} l -800 800 `;
    let s = `<line x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(x)}" y2="${f1(y - ry * 0.2)}" stroke="#6A5A44" stroke-width="5"/>`;
    s += `<clipPath id="${id}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}"/></clipPath>`;
    s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#000" opacity="0.08"/><g clip-path="url(#${id})"><path d="${m}" stroke="#EDE6DC" stroke-width="4" fill="none" opacity="0.9"/></g>`;
    s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="none" ${stk(5)}/>`;
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI; s += `<circle cx="${f1(x + Math.cos(a) * rx)}" cy="${f1(y + Math.sin(a) * ry)}" r="8" fill="#8A8A90" ${stk(3)}/>`; }
    return s;
  }

  // ================================================================ 20. o cartão da 2ª resposta
  const scCartao = (t) => capitulo(t, at(20), 2, 'Why was Jesus | sleeping?');

  // ================================================================ 21. o mar da Galileia, cercado por montanhas
  function scLago(t) {
    const u = E.inOut(prog(t, T.lago, T.vale));
    let s = ceu('tarde', t, { solX: 1380, solY: 330 });
    s += montanhas(t, { y: 600, hora: 'tarde', alto: 1.25, vales: [430, 1500] });
    s += marGal(t, { y: 600, bravo: 0.12, hora: 'tarde', reflexo: 1380, seed: 21 });
    s += barquinho(400, 690, 0.3, t, { bravo: 0.15, lamp: 0.8 }) + barquinho(1540, 700, 0.34, t, { bravo: 0.15, lamp: 0.8, flip: true }) + barquinho(1260, 650, 0.2, t, { bravo: 0.15, lamp: 0.8 });
    const B = barcoGal(t, { x: 900, y: 780, s: 0.2, rot: balanco(t, 0.12).rot, vela: 'cheia', hora: 'tarde', remos: false });
    s += B.tudo(fig({ x: -200, y: BARCO.PISO, s: 1, c: DISC(2), t }).tudo + fig({ x: 400, y: BARCO.PISO, s: 1, c: DISC(1), t, flip: true }).tudo) + ondaFrente(t, { y: 780, bravo: 0.12, hora: 'tarde', d: 0.6 });
    s += encosta('esq', '#7C5E54', 3) + encosta('dir', '#6E5450', 5);
    return out(V(s, 960, lerp(600, 560, u), zl(u, 1.55, 1.0)), { vig: 1.1 });
  }

  // ================================================================ 22. o vento frio desce pelos vales; a tempestade nasce do nada
  // (a) de perto no vale: as linhas do vento descem o morro e se espalham na água; a câmera desce junto até o lago
  function scVale(t) {
    const u = E.inOut(prog(t, T.vale + 0.3, T.nasce)), frio = prog(t, T.vale, T.vend);
    let s = ceu('tarde', t, { solX: 1700, solY: 500 });
    s += montanhas(t, { y: 600, hora: 'tarde', alto: 1.25, vales: [430, 1500] });
    s += marGal(t, { y: 600, bravo: lerp(0.12, 0.35, u), hora: 'tarde', reflexo: 1700, seed: 21 });
    s += barquinho(820, 700, 0.3, t, { bravo: 0.3 * u, lamp: 0.8 });
    s += tinta('#6E7FA0', 0.35 * frio);
    s += ventoVale(t, T.vale - 0.1, 430, { y: 600, op: 1, n: 11 }) + ventoVale(t, T.vale + 0.4, 1500, { y: 600, op: 0.8, n: 9, lado: -1 });
    s += vento(t, { op: 0.35 * u, y0: 620, y1: 900, ang: 4, seed: 7 });
    return out(V(s, lerp(470, 820, u), lerp(420, 620, u), zl(u, 2.0, 1.3)), { vig: 1.2 });
  }
  // (b) o céu fecha de uma vez, o mar engrossa e o primeiro relâmpago cai longe
  function scNasce(t) {
    const fo = E.inOut(prog(t, T.nasce - 0.1, T.vend - 0.5)), bv = lerp(0.3, 0.75, E.in(prog(t, T.nasce, T.vend)));
    let s = ceu('tarde', t, { solX: 1700, solY: 520 }) + ceuTempestade(t, { y: 600, forma: fo, flash: luzRelampago(t, tRaio22) * 0.6, vento: 160 });
    s += relampago(t, tRaio22, { x: 1450, y0: -60, y1: 520, flash: 0.25 });
    s += montanhas(t, { y: 600, hora: 'tarde', alto: 1.25, vales: [430, 1500] }) + OP(fo, montanhas(t, { y: 600, hora: 'tempestade', alto: 1.25, vales: [430, 1500] }));
    s += marGal(t, { y: 600, bravo: bv, hora: 'tarde', seed: 21 }) + OP(fo, marGal(t, { y: 600, bravo: bv, hora: 'tempestade', seed: 21 }));
    s += barquinho(380, 700, 0.3, t, { bravo: bv, lamp: 1 }) + barquinho(1560, 710, 0.34, t, { bravo: bv, lamp: 1, flip: true, vela: 'batendo' });
    const B = barcoGal(t, { x: 960, y: 800, s: 0.24, rot: balanco(t, bv).rot, vela: fo > 0.6 ? 'batendo' : 'cheia', hora: fo > 0.5 ? 'tempestade' : 'tarde', remos: false });
    s += B.tudo('') + ondaFrente(t, { y: 800, bravo: bv, hora: fo > 0.5 ? 'tempestade' : 'tarde', d: 0.7 });
    s += vento(t, { op: 0.45, y0: 200, y1: 900, ang: 6, seed: 9 }) + chuva(t, { n: 120, op: 0.4 * prog(t, T.vend - 1.2, T.vend), ang: 20 });
    return out(V(s, 960, 560, zl(prog(t, T.nasce, T.vend), 1.0, 1.08)), { vig: 1.2 + 0.3 * fo });
  }

  // ================================================================ 23. "De repente, levantou-se um forte vendaval"
  // plano médio do barco: a rajada bate em "repente" (a vela estala e bate, a chuva vem de lado, o barco aderna);
  // na pausa depois da frase, o relâmpago, o trovão e o tremor
  function scVendaval(t) {
    const tr = wt(23, "Suddenly"), g = E.out(prog(t, tr - 0.1, tr + 0.4)), p = prog(t, tr, tr + 0.5);
    const I = luzRelampago(t, tRaio23), [tx, ty] = tremor(t, tRaio23, 18, 0.5), [gx, gy] = tremor(t, tr, 8, 0.3);
    let s = fundoTempestade(t, { y: 560, bravo: lerp(0.55, 1, g), tRaio: tRaio23, raioX: 1450 });
    const b = barcoBravo(t, { x: 1000, y: 840, s: 0.62, bravo: lerp(0.5, 1, g), rot: 7 * g, vela: g > 0.15 ? 'batendo' : 'cheia', gente: () => tripulacao(t, p), seedOnda: 3 });
    s += b.s;
    s += respingo(t, tr + 0.15, ...b.B.pos(980, -150), { s: 1.0, dir: 0.3, altura: 380 });
    s += vento(t, { op: 0.5 * g, ang: 10, seed: 3, sp: 2200 }) + chuva(t, { n: 220, ang: 24, op: 0.55 * g, vel: 2600 }) + clarao(I, 0.45);
    return out(V(s, 1130, 560, lerp(1.2, 1.28, prog(t, T.vend, T.bate)), [tx + gx, ty + gy]), { vig: 1.4 });
  }

  // ================================================================ 24. as ondas batem, a água entra, o barco enche
  // (a) de perto, rente à água: as ondas estouram no costado
  function scOndas(t) {
    const t1 = wt(24, "waves", 0.05), t2 = wt(24, "breaking", -0.05);
    const [tx, ty] = tremor(t, t1 + 0.05, 10, 0.3), [ux, uy] = tremor(t, t2 + 0.05, 12, 0.3);
    let s = fundoTempestade(t, { y: 430, bravo: 1, seed: 5 });
    const b = barcoBravo(t, { x: 820, y: 760, s: 1.0, bravo: 1, rk: 0.6, dy: 0.6, gente: () => tripulacao(t, 1), d: 0.92, altura: 1.5, seedOnda: 8 });
    s += b.s;
    s += respingo(t, t1, ...b.B.pos(-620, -170), { s: 1.3, dir: -0.3, altura: 360, n: 22 }) + respingo(t, t2, ...b.B.pos(1060, -160), { s: 1.4, dir: 0.3, altura: 380, n: 24, seed: 9 });
    s += chuva(t, { n: 220, ang: 24, op: 0.55, vel: 2600, seed: 8 });
    return out(V(s, 960, 470, 1.0 + 0.04 * prog(t, T.bate, T.joga), [tx + ux, ty + uy]), { vig: 1.4 });
  }
  // (b) a onda passa por cima da borda de longe e despeja água dentro do barco
  function scEntra(t) {
    const tj = wt(24, "boat"), k = prog(t, tj - 0.55, tj + 1.3), tc = tCrista;
    const H = 380 * E.out(prog(k, 0, 0.5)) * (1 - E.in(prog(k, 0.55, 0.85)));
    const ag = lerp(0.15, 0.45, E.inOut(prog(t, tc - 0.1, T.enche)));
    const [tx, ty] = tremor(t, tc, 12, 0.45);
    let s = fundoTempestade(t, { y: 470, bravo: 1, seed: 7 });
    const vira = (sd) => medo(t, sd, 1, { look: [0.2, 0.5] });
    const b = barcoBravo(t, { x: 960, y: 900, s: 0.78, bravo: 0.9, rk: 0.4, dy: 0.4, agua: ag, seedOnda: 4,
      frente: (B, y) => ondaSurge(t, B.pos(170, 0)[0], y + 30, H, 290),
      gente: () => fig({ x: -420, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: 10, face: vira(2), armL: { to: [-140, -380], hand: 'open', front: true }, armR: { to: [60, -440], hand: 'open', front: true } }).tudo +
        fig({ x: 660, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, flip: true, lean: -8, face: vira(1), armL: { to: [120, -470], hand: 'open', front: true }, armR: { to: [140, -200], hand: 'fist' } }).tudo });
    s += b.s;
    s += respingo(t, tc, ...b.B.pos(170, -300), { s: 1.5, dir: 0, altura: 420, n: 26, seed: 6 }) + respingo(t, tc + 0.1, ...b.B.pos(-250, -230), { s: 0.9, dir: -0.5, altura: 260, n: 12, seed: 8 });
    s += chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 9 });
    return out(V(s, 960, 500, lerp(1.1, 1.16, prog(t, T.joga, T.enche)), [tx, ty]), { vig: 1.4 });
  }
  // (c) a água sobe dentro do barco (os bancos somem), um tira água com o jarro e não adianta
  function scEnche(t) {
    const ag = lerp(0.38, 0.9, E.inOut(prog(t, T.enche, T.mem - 0.2)));
    const ph = (t - T.enche) * 4.2, sc = 0.5 + 0.5 * Math.sin(ph); // 0 = jarro na água, 1 = jarro jogando fora
    let s = fundoTempestade(t, { y: 470, bravo: 1, seed: 11 });
    const b = barcoBravo(t, { x: 920, y: 960, s: 0.85, bravo: 0.85, rk: 0.4, dy: 0.4, agua: ag, seedOnda: 6,
      gente: () => fig({ x: -300, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(4)), t, lean: lerp(24, 4, sc), face: medo(t, 4, 1, { look: [0.4, 0.6] }),
          armR: { to: L2([110, -110], [200, -430], sc), hand: 'fist', prop: jarroMao() }, armL: { to: L2([30, -120], [120, -380], sc), hand: 'fist', front: true } }).tudo +
        fig({ x: 300, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(0)), t, flip: true, face: medo(t, 0, 1, { look: [0.5, 0.6] }), armL: { to: [160, -420], hand: 'fist' }, armR: { to: [-60, -180], hand: 'open' } }).tudo +
        fig({ x: 700, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(3)), t, flip: true, lean: 14, face: medo(t, 3, 1, { look: [0.3, 0.8] }), armL: { to: [-60, -130], hand: 'open' }, armR: { to: [60, -120], hand: 'open', front: true } }).tudo });
    s += b.s;
    // a água que ele joga por cima da borda, no alto de cada braçada
    for (let n = 0; n < 4; n++) { const tt = T.enche + (PI / 2 + 2 * PI * n) / 4.2 - 0.08; s += respingo(t, tt, ...b.B.pos(-60, -580), { s: 0.7, dir: 0.8, altura: 200, n: 12, seed: 40 + n, dur: 0.8 }); }
    s += chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 10 });
    return out(V(s, 880, 540, lerp(1.15, 1.3, prog(t, T.enche, T.mem))), { vig: 1.4 });
  }

  // ================================================================ 25. memória: pescadores experientes, num dia de sol
  // (a) jogam a tarrafa com calma
  function scMemRede(t) {
    const tl = T.mem + 0.5, voo = E.out(prog(t, tl, tl + 1.3)), cai = prog(t, tl + 1.3, tl + 1.7);
    let s = ceu('dia', t, { solX: 1650, solY: 160 }) + montanhas(t, { y: 520, hora: 'dia', alto: 0.9 }) + marGal(t, { y: 520, bravo: 0.08, hora: 'dia', reflexo: 1650, seed: 31 });
    const B = barcoGal(t, { x: 820, y: 860, s: 0.6, rot: balanco(t, 0.08).rot, vela: 'enrolada', hora: 'dia', remos: true, remo: 40 });
    const ar = voo > 0.02 && voo < 0.98;
    const velho = fig({ x: 760, y: BARCO.PROA[1], s: 1, c: DISC(0), t, lean: lerp(-10, 12, E.out(prog(t, tl - 0.2, tl + 0.2))), face: calmo(t, 0, { look: [0.8, -0.1], curve: 0.4 }),
      armL: { to: L2([-150, -260], [190, -420], E.out(prog(t, tl - 0.2, tl + 0.2))), hand: 'open' }, armR: { to: L2([-120, -300], [200, -380], E.out(prog(t, tl - 0.2, tl + 0.2))), hand: 'open', front: true } });
    const outro = fig({ x: -320, y: BARCO.PISO + 120, s: 1, c: DISC(4), t, face: calmo(t, 4, { look: [0.8, -0.2], curve: 0.5 }), armR: { to: [130, -200], hand: 'fist' }, armL: { to: [100, -170], hand: 'fist', front: true } });
    s += B.tudo(outro.tudo + velho.tudo) + ondaFrente(t, { y: 860, bravo: 0.08, hora: 'dia', d: 0.6 });
    const [hx, hy] = B.pos(960, -470), alvo = [1520, 760];
    if (voo > 0.02) {
      const x = lerp(hx + 60, alvo[0], voo), y = lerp(hy - 40, alvo[1], voo) - Math.sin(voo * PI) * 260;
      s += cai < 0.99 ? OP(1 - cai, tarrafa(x, y + 40 * cai, 230, voo, hx, hy)) : '';
      if (cai > 0) s += `<ellipse cx="${alvo[0]}" cy="${alvo[1] + 30}" rx="${f1(240 + 120 * cai)}" ry="${f1(40 + 20 * cai)}" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="${r3(0.7 * (1 - cai * 0.6))}"/>`;
      if (ar || cai > 0) s += `<line x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(alvo[0])}" y2="${f1(alvo[1])}" stroke="#6A5A44" stroke-width="4" opacity="${r3(cai)}"/>`;
    }
    return memoria(V(s, 1050, 540, lerp(1.05, 1.12, prog(t, T.mem, T.mem2))), t, T.mem);
  }
  // (b) de perto: o mais velho puxa a rede cheia, tranquilo, olhando o mar que ele conhece
  function scMemPuxa(t) {
    const pu = 0.5 + 0.5 * Math.sin((t - T.mem2) * 3.2), sobe = E.inOut(prog(t, T.mem2, T.medo));
    let s = ceu('dia', t, { solX: 300, solY: 140 }) + montanhas(t, { y: 470, hora: 'dia', alto: 0.8 }) + marGal(t, { y: 470, bravo: 0.06, hora: 'dia', reflexo: 300, seed: 33 });
    const B = barcoGal(t, { x: 1250, y: 960, s: 1.0, rot: balanco(t, 0.06).rot * 0.5, vela: 'enrolada', hora: 'dia', remos: false });
    // as mãos dele na borda de perto, puxando a rede que sobe da água
    const mL = [-330, -250 - 40 * pu], mR = [-40, -250 - 40 * pu];
    const velho = fig({ x: -190, y: BARCO.PISO, s: 1, c: DISC(0), t, lean: 8 + 5 * pu, face: calmo(t, 0, { look: [0.1, 0.5], curve: 0.55, eyes: Math.sin(t * 1.3) > 0.6 ? 'feliz' : undefined }),
      armL: { to: [mL[0] + 190, mL[1] + 95], hand: 'fist', front: true }, armR: { to: [mR[0] + 190, mR[1] + 95], hand: 'fist', front: true } });
    const outro = fig({ x: 380, y: BARCO.PISO, s: 1, c: DISC(4), t, flip: true, face: calmo(t, 4, { look: [0.5, 0.3], curve: 0.5 }), armL: { to: [150, -250], hand: 'fist' }, armR: { to: [120, -200], hand: 'fist', front: true } });
    s += B.tras + B.dentro(outro.tudo + velho.tudo) + B.casco + B.frente;
    const [ax, ay] = B.pos(mL[0], mL[1]), [bx, by] = B.pos(mR[0], mR[1]);
    s += rede(ax, ay, bx, by, lerp(170, 120, sobe) + 20 * pu, 8, { id: 'b3rd' + (UID++), t, fs: 1.0, boias: true });
    s += ondaFrente(t, { y: 1000, bravo: 0.06, hora: 'dia', d: 0.75 });
    const [hx, hy] = B.pos(-200, -480);
    return memoria(V(s, hx + 80, hy + 170, lerp(1.25, 1.32, prog(t, T.mem2, T.medo))), t, T.mem2, { semClarao: true });
  }
  // ================================================================ 26. "Se eles acharam que iam morrer, não era exagero": o mais velho agarrado ao mastro
  function scMastro(t) {
    const tx0 = wt(26, "exaggerating", -0.1), I = luzRelampago(t, tRaio26), [tx, ty] = tremor(t, tRaio26, 14, 0.4), [ux, uy] = tremor(t, tx0 + 0.1, 12, 0.35);
    let s = fundoTempestade(t, { y: 520, bravo: 1, tRaio: tRaio26, raioX: 700, seed: 13 });
    const b = barcoBravo(t, { x: 900, y: 980, s: 0.9, bravo: 1, rk: 0.35, dy: 0.3, agua: 0.55, seedOnda: 12, d: 0.95,
      gente: () => fig({ x: 330, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(0)), t, flip: true, tilt: -5, lean: -4, face: medo(t, 0, 1, { look: [0.35, -0.35], wide: 1, sweat: true }),
        armL: { to: [190, -330], hand: 'fist', front: true }, armR: { to: [190, -250], hand: 'fist', front: true } }).tudo });
    s += b.s;
    const [mx, my] = b.B.pos(-300, -300);
    s += respingo(t, tx0, mx, my, { s: 2.0, dir: 0.3, altura: 620, n: 28, seed: 26 });
    s += chuva(t, { n: 240, ang: 24, op: 0.55, vel: 2700, seed: 26 }) + clarao(I, 0.5);
    const [hx, hy] = b.B.pos(300, -470);
    return out(V(s, hx - 60, hy + 60, lerp(1.45, 1.62, prog(t, T.medo, T.onde)), [tx + ux, ty + uy]), { vig: 1.45 });
  }
  // ================================================================ 27-30. a popa: onde Jesus estava
  // o barco visto de lado para a procura e a popa (proa à direita, popa à esquerda), com Jesus dormindo na popa
  function barcoPopa(t, o = {}) {
    return barcoBravo(t, { x: o.x ?? 1100, y: o.y ?? 900, s: o.s ?? 0.72, bravo: 0.95, rk: o.rk ?? 0.5, dy: o.dyk ?? 0.5, agua: o.agua ?? 0.6, lamp: 1, seedOnda: 14, d: o.d ?? 0.9,
      gente: () => jesusNaPopa(t, null, { face: o.face }) + (o.gente ? o.gente() : ''), depois: o.depois });
  }
  // 27. "E onde Jesus estava?": a câmera corre pelo barco, da proa à popa, através da chuva
  function scProcura(t) {
    const u = E.inOut(prog(t, T.onde + 0.15, T.popa + 0.05));
    let s = fundoTempestade(t, { y: 500, bravo: 1, seed: 15 });
    const gente = () => fig({ x: 820, y: BARCO.PROA[1], s: 1, c: MOLHADO(DISC(3)), t, flip: true, face: medo(t, 3, 1, { look: [0.5, 0] }), armL: { to: [60, -420], hand: 'open', front: true }, armR: { to: [130, -170], hand: 'fist' } }).tudo +
      fig({ x: 440, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, lean: -8, face: medo(t, 1, 1, { look: [-0.6, -0.6] }), armL: { to: [-170, -480], hand: 'fist' }, armR: { to: [-90, -400], hand: 'fist', front: true } }).tudo +
      fig({ x: -80, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(4)), t, lean: 20, face: medo(t, 4, 1, { look: [0.4, 0.6] }), armR: { to: [110, -110], hand: 'fist', prop: jarroMao() }, armL: { to: [30, -120], hand: 'fist', front: true } }).tudo;
    const b = barcoPopa(t, { x: 1100, y: 900, s: 0.72, gente });
    s += b.s + chuva(t, { n: 240, ang: 24, op: 0.55, vel: 2600, seed: 27 });
    const [ax, ay] = b.B.pos(760, -430), [bx, by] = b.B.pos(-700, -360);
    return out(V(s, lerp(ax, bx, u), lerp(ay, by, u), 1.9), { vig: 1.45 });
  }
  // 28. (a) "Na popa, a parte de trás do barco": a popa com a lamparina; Jesus deitado no convés
  function scPopa(t) {
    const u = prog(t, T.popa, T.dorme);
    let s = fundoTempestade(t, { y: 500, bravo: 1, seed: 15 });
    const b = barcoPopa(t, { x: 1100, y: 900, s: 0.72 });
    s += b.s + chuva(t, { n: 200, ang: 24, op: 0.5, vel: 2600, seed: 28 });
    const [bx, by] = b.B.pos(-700, -360);
    return out(V(s, lerp(bx, bx + 20, u), lerp(by, by + 10, u), zl(E.out(u), 1.9, 1.5)), { vig: 1.4 });
  }
  // (b) "dormindo com a cabeça apoiada num travesseiro": de perto, a cabeça na almofada
  function scTravesseiro(t) {
    const u = E.inOut(prog(t, T.dorme, T.ign));
    let s = fundoTempestade(t, { y: 420, bravo: 0.9, seed: 17 });
    const b = barcoPopa(t, { x: 1900, y: 1150, s: 1.5, rk: 0.3, dyk: 0.25, agua: 0.4, d: 0.95 });
    s += b.s + chuva(t, { n: 160, ang: 24, op: 0.4, vel: 2600, seed: 29 });
    const [ox, oy] = b.B.pos(-700, -330), [hx, hy] = b.B.pos(BARCO.TRAVESSEIRO[0], BARCO.TRAVESSEIRO[1] - 60);
    return out(V(s, lerp(ox, hx, u), lerp(oy, hy, u), zl(u, 1.0, 1.35)), { vig: 1.35 });
  }
  // 29. "Jesus não dormia porque ignorava o perigo": close, o relâmpago ilumina o rosto e ele não se mexe
  function scRelampago(t) {
    // o perigo em volta: o barco inteiro jogado, a água dentro, os discípulos lutando; ele dorme na popa
    const I = luzRelampago(t, tRaio29), [tx, ty] = tremor(t, tRaio29, 12, 0.4);
    let s = fundoTempestade(t, { y: 540, bravo: 1, tRaio: tRaio29, raioX: 1350, seed: 19 });
    const gente = () => fig({ x: 300, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(0)), t, flip: true, face: medo(t, 0, 1, { look: [-0.4, -0.4] }), armL: { to: [150, -300], hand: 'fist', front: true }, armR: { to: [150, -220], hand: 'fist', front: true } }).tudo +
      fig({ x: 620, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, lean: -8, face: medo(t, 1, 1, { look: [-0.6, -0.6] }), armL: { to: [-170, -480], hand: 'fist' }, armR: { to: [-90, -400], hand: 'fist', front: true } }).tudo +
      fig({ x: -230, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(4)), t, lean: 22, face: medo(t, 4, 1, { look: [0.4, 0.6] }), armR: { to: [110, -110], hand: 'fist', prop: jarroMao() }, armL: { to: [30, -120], hand: 'fist', front: true } }).tudo;
    const b = barcoPopa(t, { x: 1000, y: 860, s: 0.6, rk: 0.8, dyk: 0.8, agua: 0.65, gente });
    s += b.s + respingo(t, T.ign + 0.5, ...b.B.pos(900, -180), { s: 1.3, dir: 0.3, altura: 420, seed: 29 });
    s += chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 30 }) + clarao(I, 0.5);
    return out(V(s, lerp(900, 860, prog(t, T.ign, T.gov)), 560, lerp(1.0, 1.06, prog(t, T.ign, T.gov)), [tx, ty]), { vig: 1.4 });
  }
  // 30. (a) o rosto sereno: a tempestade atrás desfocada, a luz quente da lamparina, empurrão lento
  function scSereno(t) {
    const u = prog(t, T.gov, T.ondas);
    const b = barcoPopa(t, { x: 1900, y: 1150, s: 1.5, rk: 0.25, dyk: 0.2, agua: 0.4, d: 0.95 });
    const fundo = fundoTempestade(t, { y: 420, bravo: 0.9, seed: 19 }) + vento(t, { op: 0.4, ang: 8, seed: 30, y0: 0, y1: 700 });
    let s = desfoca(fundo, 'jzBlur16') + b.s;
    const [lx, ly] = b.B.pos(BARCO.LAMP[0] + 60, BARCO.LAMP[1]);
    s += brilho(lx + 260, ly + 140, 700, 0.25 + 0.04 * Math.sin(t * 9));
    s += desfoca(chuva(t, { n: 120, ang: 24, op: 0.35, vel: 2600, seed: 31 }), 'jzBlur3');
    const [hx, hy] = b.B.pos(-960, -390);
    return out(V(s, hx + 60, hy + 20, zl(u, 2.0, 2.2)), { vig: 1.5 });
  }
  // (b) "não perde o sono por causa das ondas": a onda estoura na popa, a água cai sobre ele, e ele dorme
  function scOnda(t) {
    const to = wt(30, "waves", -0.1), [tx, ty] = tremor(t, to + 0.1, 12, 0.4);
    let s = fundoTempestade(t, { y: 460, bravo: 1, seed: 21 });
    const b = barcoPopa(t, { x: 1500, y: 1000, s: 1.05, rk: 0.4, dyk: 0.35, agua: 0.5, d: 0.92 });
    s += b.s;
    s += respingo(t, to, ...b.B.pos(-1300, -230), { s: 2.0, dir: -0.25, altura: 560, n: 28, seed: 30 }) + respingo(t, to + 0.12, ...b.B.pos(-480, -210), { s: 1.2, dir: 0.45, altura: 380, n: 16, seed: 31 });
    s += chuva(t, { n: 200, ang: 24, op: 0.5, vel: 2600, seed: 32 });
    const [hx, hy] = b.B.pos(-780, -360);
    return out(V(s, hx + 80, hy - 20, lerp(1.35, 1.25, E.inOut(prog(t, T.ondas, T.fim))), [tx, ty]), { vig: 1.45 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.lago, f: scCartao, ref: null, cut: true },
    { a: T.lago, b: T.vale, f: scLago, ref: null, cut: true },
    { a: T.vale, b: T.nasce, f: scVale, ref: null, cut: true },
    { a: T.nasce, b: T.vend, f: scNasce, ref: null, cut: true },
    { a: T.vend, b: T.bate, f: scVendaval, ref: 'Mark 4:37', cut: true },
    { a: T.bate, b: T.joga, f: scOndas, ref: null, cut: true },
    { a: T.joga, b: T.enche, f: scEntra, ref: null, cut: true },
    { a: T.enche, b: T.mem, f: scEnche, ref: null, cut: true },
    { a: T.mem, b: T.mem2, f: scMemRede, ref: null, cut: true },
    { a: T.mem2, b: T.medo, f: scMemPuxa, ref: null, cut: true },
    { a: T.medo, b: T.onde, f: scMastro, ref: null, cut: true },
    { a: T.onde, b: T.popa, f: scProcura, ref: null, cut: true },
    { a: T.popa, b: T.dorme, f: scPopa, ref: 'Mark 4:38', cut: true },
    { a: T.dorme, b: T.ign, f: scTravesseiro, ref: null, cut: true },
    { a: T.ign, b: T.gov, f: scRelampago, ref: null, cut: true },
    { a: T.gov, b: T.ondas, f: scSereno, ref: null, cut: true },
    { a: T.ondas, b: T.fim, f: scOnda, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const som = [
    [at(20) + 0.3, 'tambor', 0.55],                                                        // o selo da 2ª resposta
    [T.lago, 'brisa', 0.3, T.vale - T.lago],
    [T.vale, 'vento_a', 0.45, T.vend - T.vale], [T.vale + 0.2, 'whoosh2', 0.3],
    [fim(22) - 2.3, 'riser', 0.35], [tRaio22, 'trovao', 0.35],
    // a tempestade: chuva e vento até a memória, e de novo depois dela
    [wt(23, "Suddenly"), 'chuva', 0.45, T.mem - wt(23, "Suddenly")], [wt(23, "Suddenly"), 'vento_a', 0.55, T.mem - wt(23, "Suddenly")],
    [wt(23, "Suddenly"), 'pano', 0.55], [wt(23, "Suddenly") + 0.15, 'agua', 0.35],
    [tRaio23, 'slam', 0.5], [tRaio23, 'trovao', 0.85],                                     // o raio na pausa
    [wt(24, "waves", 0.05), 'baque', 0.45], [wt(24, "waves", 0.05), 'agua', 0.45],
    [wt(24, "breaking", -0.05), 'baque', 0.5], [wt(24, "breaking", -0.05), 'agua', 0.5],
    [tCrista, 'agua', 0.6], [tCrista, 'baque', 0.4], [T.enche, 'agua', 0.3, T.mem - T.enche],
    [T.mem, 'projetor', 0.3], [T.mem, 'passaros', 0.3, T.medo - T.mem], [T.mem + 0.45, 'whoosh2', 0.3], [T.mem + 1.8, 'agua', 0.3],
    [T.medo, 'chuva', 0.45, T.fim - T.medo], [T.medo, 'vento_a', 0.5, T.fim - T.medo],
    [tRaio26, 'trovao', 0.7], [wt(26, "die"), 'coracao', 0.4], [wt(26, "exaggerating", -0.1), 'baque', 0.45], [wt(26, "exaggerating", -0.1), 'agua', 0.5],
    [T.onde + 0.1, 'whoosh2', 0.45],
    [T.popa + 0.1, 'sino_grave', 0.3],
    [tRaio29, 'trovao', 0.65], [T.ign + 0.6, 'agua', 0.35],
    [wt(30, "waves", -0.1), 'baque', 0.45], [wt(30, "waves", -0.1), 'agua', 0.55],
  ];
  return { cenas, som };
})();
