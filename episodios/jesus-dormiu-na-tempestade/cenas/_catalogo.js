// Catálogo das peças comuns (só para revisar: node episodios/jesus-dormiu-na-tempestade/ver.cjs _catalogo)
// Cada cena dura 1 s (a cena i vai de i a i + 1); o ver.cjs fotografa o meio (i + 0,5).
const BLOCO__catalogo = (() => {
  // o elenco: Jesus, os doze e a pessoa de hoje
  const elenco = (t) => {
    let s = ceu('dia', t) + marGal(t, { y: 430, bravo: 0.15 }) + praia(t, { lado: 'baixo', y: 600 });
    for (let i = 0; i < 7; i++) s += fig({ x: 240 + i * 240, y: 650, s: 0.42, c: DISC(i), t, face: { blink: piscar(t, i) } }).tudo;
    s += fig({ x: 200, y: 960, s: 0.5, c: JESUS, t }).tudo;
    for (let i = 7; i < 12; i++) s += fig({ x: 470 + (i - 7) * 260, y: 960, s: 0.5, c: DISC(i), t, face: { blink: piscar(t, i) } }).tudo;
    s += fig({ x: 1780, y: 960, s: 0.5, c: HOJE, t }).tudo;
    return out(s);
  };
  // o barco no mar calmo de dia, com os discípulos dentro e Jesus sentado
  const calmo = (t) => {
    const bl = balanco(t, 0.1), y = 790 + bl.dy;
    const B = barcoGal(t, { x: 960, y, s: 0.62, rot: bl.rot, vela: 'cheia', remada: t * 3 });
    const gente = fig({ x: -500, y: BARCO.PISO + 120, s: 1, c: JESUS, t, face: { look: [0.5, 0] } }).tudo +
      fig({ x: 420, y: BARCO.PISO, s: 1, c: DISC(1), t, flip: true }).tudo + fig({ x: -150, y: BARCO.PISO, s: 1, c: DISC(4), t }).tudo + fig({ x: 820, y: BARCO.PISO, s: 1, c: DISC(2), t, flip: true }).tudo;
    let s = ceu('dia', t) + montanhas(t, { y: 560 }) + marGal(t, { y: 560, bravo: 0.1, reflexo: 1500 }) + B.tudo(gente) + ondaFrente(t, { y, bravo: 0.1 });
    return out(s);
  };
  // a tempestade: noite, ondas enormes, chuva, relâmpago, água dentro, Jesus dormindo na popa
  const tempestade = (t) => {
    const bl = balanco(t, 1), y = 800 + bl.dy;
    const B = barcoGal(t, { x: 1000, y, s: 0.55, rot: bl.rot, vela: 'batendo', agua: 0.45, hora: 'tempestade', remos: false, lamparina: 1 });
    const gente = jesusNaPopa(t) + fig({ x: 200, y: BARCO.PISO, s: 1, c: DISC(0), t, lean: -8, face: { wide: 0.8, open: 0.6, brow: [[-0.7, 0.5], [-0.7, 0.5]] }, armL: { to: [-150, -420] }, armR: { to: [130, -430] } }).tudo +
      fig({ x: 700, y: BARCO.PISO, s: 1, c: DISC(1), t, flip: true, face: { wide: 0.6, brow: [[-0.6, 0.4], [-0.6, 0.4]] } }).tudo;
    const tr = 2.4 + 0.03, luz = luzRelampago(t, tr);
    let s = ceuTempestade(t, { flash: luz, y: 600 }) + marGal(t, { y: 600, bravo: 1, hora: 'tempestade' }) + B.tudo(gente) + ondaFrente(t, { y, bravo: 1, hora: 'tempestade' });
    s += respingo(t, 2.2, ...B.pos(700, 0), { s: 0.8, dir: -0.4 }) + chuva(t, { n: 220 }) + relampago(t, tr, { x: 400 });
    return out(s, { vig: 1.4 });
  };
  // close na popa: Jesus dormindo com a lamparina acesa, a tempestade atrás
  const popa = (t) => {
    const bl = balanco(t, 0.8, 1), y = 1240 + bl.dy * 0.4;
    const B = barcoGal(t, { x: 2300, y, s: 1.5, rot: bl.rot * 0.5, vela: 'batendo', agua: 0.3, hora: 'tempestade', lamparina: 1, remos: false });
    let s = ceuTempestade(t, { y: 520 }) + marGal(t, { y: 520, bravo: 0.9, hora: 'tempestade' }) + B.tudo(jesusNaPopa(t)) + ondaFrente(t, { y: y + 30, bravo: 0.9, hora: 'tempestade', d: 0.95 }) + chuva(t, { n: 160, op: 0.45 });
    return out(s, { vig: 1.4 });
  };
  // Jesus dormindo sozinho, grande (o close de rosto)
  const dorme = (t) => out(rect(-600, -500, 3120, 2100, '#2A2A36') + `<circle cx="760" cy="460" r="600" fill="url(#jzGlow)" opacity="0.35"/>` + rect(-600, 628, 3120, 900, '#6B4A33') + jesusDormindo(t, { x: 640, y: 560, s: 1.6 }));
  // os outros barcos no fim da tarde, com as lamparinas
  const barcos = (t) => {
    let s = ceu('tarde', t, { solX: 1500, solY: 420 }) + montanhas(t, { y: 520, hora: 'tarde', alto: 0.7 }) + marGal(t, { y: 520, bravo: 0.25, hora: 'tarde', reflexo: 1500 });
    [[300, 600, 0.45], [760, 640, 0.6], [1250, 590, 0.4], [1650, 680, 0.75], [520, 760, 0.9]].forEach(([x, y, k], i) => { s += barquinho(x, y, k, t, { bravo: 0.3, lamp: 1, flip: i % 2 === 1 }); });
    return out(s);
  };
  // a praia com a multidão e Jesus ensinando sentado no barco (Marcos 4:1)
  const praiaCena = (t) => {
    const B = barcoGal(t, { x: 1500, y: 830, s: 0.42, rot: balanco(t, 0.05).rot, vela: 'enrolada', hora: 'tarde' });
    // ordem: o mar, o barco e a onda da frente; depois a areia por cima (cobre a onda na esquerda) e o povo
    let s = ceu('tarde', t, { solX: 1700, solY: 300 }) + montanhas(t, { y: 540, hora: 'tarde' }) + marGal(t, { y: 540, bravo: 0.08, hora: 'tarde', reflexo: 1700 });
    s += B.tudo(fig({ x: -300, y: BARCO.PISO + 120, s: 1, c: JESUS, t, flip: true, armR: { to: [150, -330], hand: 'open' } }).tudo) + ondaFrente(t, { y: 830, bravo: 0.08, hora: 'tarde', d: 0.6 });
    s += praia(t, { lado: 'esq', yh: 540, topo: 780, base: 1250, hora: 'tarde' }) + multidao(t, { x0: -100, x1: 900, y0: 650, y1: 900, fileiras: 3, n: 7, s0: 0.3, s1: 0.5, c: POVO, olhar: 1 });
    return out(s);
  };
  // o mapa com a rota e a tempestade
  const mapa = (t) => out(mapaGalileia(t, { rota: 0.62, tempestade: 1, marca: 1 }));
  // o pergaminho de Marcos 4 com os quatro selos e a lupa num versículo
  const perg = (t) => { const [lx, ly] = linhaPergaminho(17); return out(pergaminhoMarcos(t, { selos: 4, destaque: 17, destaqueP: 1 }) + lupa(lx, ly, 150, 1, { cabo: true })); };
  const verso = (t) => cartaoVersiculo(t, 8 - 2.6, 'Mestre, não te importas | que morramos?', 'Marcos 4:38');
  const cap = (t) => capitulo(t, 9 - 1.5, 1, 'Por que outros | barcos?');
  // a pessoa de hoje no quarto, à noite, com chuva na janela
  const hoje = (t) => {
    const Q = quartoHoje(t, { flash: luzRelampago(t, 10.47) });
    return out(Q.fundo + sentado({ x: 700, y: 690, s: 0.9, c: HOJE, t, face: { look: [0.4, -0.8], brow: [[-0.5, 0.4], [-0.5, 0.4]], curve: -0.3 } }).tudo + Q.frente);
  };
  // a vela rasgada e o barco cheio de água (plano médio)
  const rasgo = (t) => {
    const bl = balanco(t, 0.9, 2), y = 900 + bl.dy;
    const B = barcoGal(t, { x: 980, y, s: 0.5, rot: bl.rot, vela: 'rasgada', rasgo: 0.8, agua: 0.9, hora: 'noite', remos: false, flip: true });
    let s = ceu('noite', t, { lua: false }) + ceuTempestade(t, { forma: 0.8, y: 640 }) + marGal(t, { y: 640, bravo: 0.85, hora: 'noite' }) + B.tudo(fig({ x: 300, y: BARCO.PISO, s: 1, c: DISC(3), t, armL: { to: [-130, -40], hand: 'fist' }, armR: { to: [130, -40], hand: 'fist' }, face: { wide: 1, open: 0.8 } }).tudo) + ondaFrente(t, { y, bravo: 0.85, hora: 'noite' }) + vento(t, { op: 0.4 }) + chuva(t, { n: 120, ang: 24 });
    return out(s, { vig: 1.4 });
  };
  // o mar liso como espelho à noite, com a lua refletida, e a chuva parada no ar
  const espelho = (t) => {
    const B = barcoGal(t, { x: 760, y: 780, s: 0.45, vela: 'enrolada', hora: 'noite', remos: false });
    return out(ceu('noite', t, { luaX: 1620, luaY: 200 }) + montanhas(t, { y: 600, hora: 'noite', alto: 0.6 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1620, estrelas: 30 }) + B.tudo(fig({ x: 900, y: BARCO.PISO, s: 1, c: JESUS, t, flip: true }).tudo) + ondaFrente(t, { y: 780, bravo: 0, hora: 'noite' }) + chuva(t, { tempo: 12.0, parada: 1, n: 90, op: 0.5 }));
  };
  // um discípulo encharcado acorda Jesus: de pé no piso, na frente do convés (BARCO.POPA), desenhado depois dele
  const acorda = (t) => {
    const bl = balanco(t, 0.8, 1), y = 1010 + bl.dy * 0.4;
    const B = barcoGal(t, { x: 1500, y, s: 1.0, rot: bl.rot * 0.4, vela: 'batendo', agua: 0.4, hora: 'tempestade', lamparina: 1, remos: false });
    const [px, py] = BARCO.POPA, ombro = BARCO.OMBRO;
    const d = fig({ x: px, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: -14, face: { wide: 0.8, open: 0.7, brow: [[-0.7, 0.5], [-0.7, 0.5]], look: [-0.7, 0.3] },
      armL: { to: [ombro[0] - px, ombro[1] - py], hand: 'open' }, armR: { to: [ombro[0] - px + 90, ombro[1] - py + 40], hand: 'open' } }).tudo;
    let s = ceuTempestade(t, { y: 520 }) + marGal(t, { y: 520, bravo: 0.9, hora: 'tempestade' }) + B.tudo(jesusNaPopa(t, null, { sacode: 1, face: { blink: 0.5 } }) + d);
    s += ondaFrente(t, { y: y + 30, bravo: 0.9, hora: 'tempestade', d: 0.95 }) + chuva(t, { n: 160, op: 0.45 });
    return out(s, { vig: 1.4 });
  };
  const espera = (t) => aguarda(t, 3);
  const L = [elenco, calmo, tempestade, popa, dorme, barcos, praiaCena, mapa, perg, verso, cap, hoje, rasgo, espelho, acorda, espera];
  return { cenas: L.map((f, i) => ({ a: i, b: i + 1, f, ref: null })), som: [] };
})();
