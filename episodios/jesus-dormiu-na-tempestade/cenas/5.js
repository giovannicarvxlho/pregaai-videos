// Bloco 5: a 3ª resposta, "O grito" (frases 35 a 43; de LIMITES[4] a LIMITES[5]). Marcos 4:37-38.
// Planos: o cartão da 3ª resposta; a montagem do pânico (os discípulos desesperados no barco, a água subindo até os
// joelhos, a vela rasgando, e o corte para Jesus dormindo); eles vão pela água até a popa, sacodem Jesus, e o mais velho
// grita "Mestre, não te importas que morramos?" (boca a partir de "Mestre"); o cartão do versículo; o close dele,
// ofegante; os discípulos em volta de Jesus; o dedo apontado para o peito de Jesus; o grito visto de baixo, do lugar de
// Jesus (boca a partir de "Você"); a pessoa de hoje no quarto, com o celular apagado, olhando para cima.
const BLOCO_5 = (() => {
  // ================================================================ utilidades (as mesmas do bloco 3)
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(Math.min(1, op))}"/>` : '');
  const clarao = (I, k = 0.4) => (I > 0.01 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#E6EEFF" opacity="${r3(I * k)}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  // rostos (boca sempre fechada; só quem fala a frase entre aspas abre)
  const medo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), wide: 0.85 * k, brow: [[-0.75 * k, 0.55 * k], [-0.75 * k, 0.55 * k]], curve: -0.45 * k, mw: 22, ...o });
  const revolta = (t, seed, o = {}) => ({ blink: piscar(t, seed), wide: 0.35, lid: 0.25, brow: [[1.1, -0.1], [1.1, -0.1]], curve: -0.6, mw: 24, ...o });
  // Jesus acordado, deitado: olhos abertos, rosto calmo
  const acordado = (t, o = {}) => ({ blink: piscar(t, 7), brow: [[-0.05, 0.1], [-0.05, 0.1]], curve: 0.12, ...o });

  // ================================================================ tempos
  const T = {
    cap: LIMITES[4], panico: at(36), agua: wt(36, 'água', -0.25), vela: wt(36, 'vento', -0.2), dorme: wt(36, 'e', -0.2),
    corre: at(37), sacode: wt(37, 'sacudiram', -0.2), grito: wt(37, 'Mestre', -0.3), verso: at(38), fecha: at(39),
    volta: at(40), dedo: at(41), voce: at(42), hoje: at(43), tela: wt(43, 'nossa', -0.4), olha: wt(43, 'silêncio', -0.3), fim: LIMITES[5],
  };
  const tRasga = wt(36, 'rasgando'), tSacode = wt(37, 'sacudiram'), tAcorda = wt(37, 'clamaram');
  const tRaio33 = wt(37, 'morramos', -0.05), tRaio38 = wt(42, 'morrer', -0.05);
  const tAponta = wt(41, 'acusaram'), tCoracao = wt(41, 'coração');
  const tLonge39 = wt(43, 'problema'), tRaio39 = wt(43, 'Deus', -0.15);

  // ================================================================ peças deste bloco
  // céu e mar da tempestade (de fundo), com o relâmpago atrás do mar
  function fundoTempestade(t, o = {}) {
    const Y = o.y ?? 560, fl = o.tRaio != null ? luzRelampago(t, o.tRaio) : 0;
    let s = ceuTempestade(t, { y: Y, flash: fl, vento: o.vento ?? 110, seed: o.seed });
    if (o.tRaio != null) s += relampago(t, o.tRaio, { x: o.raioX ?? 520, y1: Y + 10, flash: 0.35, raio: o.raio });
    s += marGal(t, { y: Y, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed });
    return s;
  }
  // o barco no mar bravo (como no bloco 3): devolve { s, B, y }
  function barcoBravo(t, o) {
    const bl = balanco(t, o.bravo ?? 1, o.fase || 0), y = o.y + bl.dy * (o.dy ?? 1);
    const B = barcoGal(t, { x: o.x, y, s: o.s, rot: bl.rot * (o.rk ?? 1) + (o.rot || 0), vela: o.vela || 'batendo', rasgo: o.rasgo, vento: 1, agua: o.agua || 0,
      hora: 'tempestade', remos: false, lamparina: o.lamp, flip: o.flip });
    let s = B.tras + (o.gente ? B.dentro(o.gente(B)) : '') + B.casco + B.frente;
    if (o.depois) s += B.dentro(o.depois(B));
    if (o.onda !== false) s += ondaFrente(t, { y: y + 24, bravo: o.bravo ?? 1, hora: 'tempestade', d: o.d ?? 0.85, altura: o.altura ?? 1, seed: o.seedOnda });
    return { s, B, y };
  }
  // o barco com a lamparina acesa e Jesus na popa (o.jesus: as opções do jesusNaPopa: face, sacode)
  function barcoPopa(t, o = {}) {
    return barcoBravo(t, { x: o.x ?? 1100, y: o.y ?? 900, s: o.s ?? 0.72, bravo: o.bravo ?? 0.95, rk: o.rk ?? 0.5, dy: o.dyk ?? 0.5, agua: o.agua ?? 0.7, lamp: 1, seedOnda: o.seedOnda ?? 14, d: o.d ?? 0.9,
      vela: o.vela, rasgo: o.rasgo, gente: () => jesusNaPopa(t, null, o.jesus || {}) + (o.gente ? o.gente() : ''), depois: o.depois });
  }
  // jarro de barro na mão (prop do braço) e o jarro boiando
  const jarroMao = () => (x, y, a) => G(x + Math.cos(a) * 30, y + Math.sin(a) * 30, 1.2, `<path d="M -34 -40 Q -46 10 -22 40 L 22 40 Q 46 10 34 -40 Z" fill="#D39A62" ${stk(5)}/><ellipse cx="0" cy="-40" rx="36" ry="10" fill="#6A3A22" ${stk(4)}/>`, (a * 180) / PI - 90);
  const jarroBoia = (x, y, rot) => G(x, y, 1.3, `<path d="M -34 -40 Q -46 10 -22 40 L 22 40 Q 46 10 34 -40 Z" fill="#B98456" ${stk(5)}/><ellipse cx="0" cy="-40" rx="36" ry="10" fill="#5A3020" ${stk(4)}/>`, rot);
  // o celular na mão (prop): tela apagada, ou acesa (lit 0 a 1) e vazia
  const telaCel = (lit) => (lit > 0.99 ? '' : `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#0E0E14" opacity="${r3(1 - lit)}"/>`);
  const celMao = (lit = 0) => (x, y) => celular(x - 6, y - 52, 0.34, telaCel(lit), 0);
  // o braço que acusa, sozinho, entrando de fora do quadro (coordenadas de quem chama): a manga de (ox, oy) ao punho
  // (wx, wy) e o dedo apontado para (fx, fy)
  function bracoAcusa(ox, oy, wx, wy, fx, fy, c) {
    const a = Math.atan2(fy - wy, fx - wx), dx = Math.cos(a), dy = Math.sin(a), hx = wx + dx * 40, hy = wy + dy * 40;
    let g = `<path d="M ${f1(ox)} ${f1(oy)} L ${f1(wx)} ${f1(wy)}" stroke="${OL}" stroke-width="96" stroke-linecap="round"/><path d="M ${f1(ox)} ${f1(oy)} L ${f1(wx)} ${f1(wy)}" stroke="${c.robe}" stroke-width="82" stroke-linecap="round"/>`;
    g += `<path d="M ${f1(ox + dx * 40)} ${f1(oy + dy * 40 - 18)} L ${f1(wx - dx * 60)} ${f1(wy - dy * 60 - 18)}" stroke="${shade(c.robe, 1.25)}" stroke-width="10" stroke-linecap="round" opacity="0.5"/>`;
    g += `<line x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(hx + dx * 100)}" y2="${f1(hy + dy * 100)}" stroke="${OL}" stroke-width="34" stroke-linecap="round"/>`;
    g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="42" fill="${c.skin}" ${stk(6)}/>`;
    g += `<line x1="${f1(hx + dx * 30)}" y1="${f1(hy + dy * 30)}" x2="${f1(hx + dx * 100)}" y2="${f1(hy + dy * 100)}" stroke="${c.skin}" stroke-width="22" stroke-linecap="round"/>`;
    g += `<path d="M ${f1(hx - dy * 22 - dx * 8)} ${f1(hy + dx * 22 - dy * 8)} q ${f1(dx * 14)} ${f1(dy * 14)} ${f1(dx * 26 - dy * 4)} ${f1(dy * 26 + dx * 4)}" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
    return g;
  }
  // o mastro e a vela rasgada vistos de baixo (o fundo do plano do grito, frase 42)
  function mastroDeBaixo(t) {
    const sw = Math.sin(t * 1.3) * 3;
    let g = `<g transform="rotate(${f1(sw)} 1500 1300)">`;
    g += `<path d="M 1470 1300 L 1440 -200 L 1500 -200 L 1540 1300 Z" fill="#4A3426" ${stk(6)}/><path d="M 1490 1300 L 1462 -200" stroke="#2E2018" stroke-width="8"/>`;
    g += `<path d="M 1460 40 C 1300 ${f1(120 + Math.sin(t * 9) * 30)} 1060 ${f1(60 + Math.sin(t * 7) * 40)} 900 ${f1(130 + Math.sin(t * 11) * 30)} L 980 ${f1(330 + Math.sin(t * 8) * 30)} C 1120 ${f1(300 + Math.sin(t * 10) * 30)} 1300 ${f1(340 + Math.sin(t * 6) * 20)} 1450 300 Z" fill="#7C7468" ${stk(6)}/>`;
    g += `</g>`;
    return g;
  }

  // ================================================================ 31. o cartão da 3ª resposta
  const scCartao = (t) => capitulo(t, at(35), 3, 'O grito');

  // ================================================================ 32. a montagem do pânico
  // (a) "O pânico tomou conta": o barco cheio de gente desesperada, a câmera inclinada e balançando
  function scPanico(t) {
    const [tx, ty] = tremor(t, T.panico + 0.75, 12, 0.4), inc = 3.5 * Math.sin(t * 1.6) - 2;
    const sob = Math.sin(t * 6), tira = 0.5 + 0.5 * Math.sin((t - T.panico) * 4.2);
    let s = fundoTempestade(t, { y: 500, bravo: 1, seed: 41 });
    const gente = () =>
      fig({ x: -470, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(4)), t, lean: lerp(24, 6, tira), face: medo(t, 4, 1, { look: [0.4, 0.6] }),
        armR: { to: L2([110, -110], [200, -430], tira), hand: 'fist', prop: jarroMao() }, armL: { to: L2([30, -120], [120, -380], tira), hand: 'fist', front: true } }).tudo +
      fig({ x: -90, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: 4 * sob, face: medo(t, 2, 1, { look: [0.2, -0.8] }),
        armL: { to: [-70, -470], hand: 'open', front: true }, armR: { to: [80, -480], hand: 'open', front: true } }).tudo +
      fig({ x: 380, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, lean: -10 - 4 * sob, face: medo(t, 1, 1, { look: [-0.6, -0.6] }),
        armL: { to: [-170, -480 + 20 * sob], hand: 'fist' }, armR: { to: [-90, -400 + 20 * sob], hand: 'fist', front: true } }).tudo +
      fig({ x: 760, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(3)), t, flip: true, lean: 12, face: medo(t, 3, 1, { look: [0.5, 0.7] }),
        armL: { to: [-150, -170], hand: 'fist' }, armR: { to: [130, -170], hand: 'fist', front: true } }).tudo;
    const b = barcoBravo(t, { x: 960, y: 960, s: 0.8, bravo: 1, rk: 0.7, agua: lerp(0.5, 0.62, prog(t, T.panico, T.agua)), gente, seedOnda: 41, vela: 'batendo' });
    s += b.s + respingo(t, T.panico + 0.75, ...b.B.pos(-1120, -170), { s: 1.3, dir: -0.6, altura: 380, n: 22, seed: 41 });
    s += vento(t, { op: 0.4, ang: 10, seed: 41, sp: 2200 }) + chuva(t, { n: 240, ang: 24, op: 0.55, vel: 2600, seed: 41 });
    const cena = V(s, 960, 520, 1.2, [tx, ty]);
    return out(`<g transform="rotate(${f1(inc)} 960 540)">${cena}</g>`, { vig: 1.45 });
  }
  // (b) "a água subindo": de perto, a água passa dos joelhos, cobre o banco e um jarro boia
  function scAgua(t) {
    const u = E.inOut(prog(t, T.agua - 0.1, T.vela + 0.15)), ag = lerp(0.42, 0.9, u), yw = lerp(-140, -318, ag);
    let s = fundoTempestade(t, { y: 330, bravo: 1, seed: 43 });
    const b = barcoBravo(t, { x: 1180, y: 1010, s: 1.5, bravo: 0.9, rk: 0.25, dy: 0.25, agua: ag, seedOnda: 43, d: 0.95,
      gente: () => fig({ x: -260, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: 5, face: medo(t, 2, 1, { look: [0.1, 0.9] }),
        armL: { to: [-170, -250], hand: 'open' }, armR: { to: [170, -260], hand: 'open' } }).tudo,
      depois: () => jarroBoia(160 + 40 * Math.sin(t * 1.1), yw - 6 + 7 * Math.sin(t * 3.1), 78 + 12 * Math.sin(t * 2.2)) });
    s += b.s + respingo(t, T.agua + 0.35, ...b.B.pos(420, -230), { s: 1.0, dir: -0.3, altura: 260, n: 16, seed: 43 });
    s += chuva(t, { n: 180, ang: 24, op: 0.5, vel: 2600, seed: 43 });
    const [cx, cy] = b.B.pos(-220, -330);
    return out(V(s, cx, cy, 1.0), { vig: 1.45 });
  }
  // (c) "o vento rasgando a vela": de baixo, a vela batendo se rasga no meio
  function scVela(t) {
    const rg = E.out(prog(t, tRasga - 0.05, tRasga + 0.45)), [tx, ty] = tremor(t, tRasga, 14, 0.4);
    let s = fundoTempestade(t, { y: 900, bravo: 1, seed: 45 });
    const b = barcoBravo(t, { x: 900, y: 1350, s: 0.8, bravo: 1, rk: 0.6, dy: 0.5, vela: 'rasgada', rasgo: rg, agua: 0.8, seedOnda: 45,
      gente: () => fig({ x: 330, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, flip: true, face: medo(t, 1, 1, { look: [-0.4, -0.9], wide: 1 }),
        armL: { to: [-60, -440], hand: 'open', front: true }, armR: { to: [110, -200], hand: 'fist' } }).tudo });
    s += b.s + vento(t, { op: 0.55, ang: 8, seed: 45, sp: 2400 }) + chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 45 });
    return out(V(s, 1010, 760, lerp(1.22, 1.3, prog(t, T.vela, T.dorme)), [tx, ty]), { vig: 1.4 });
  }
  // (d) "e Jesus dormindo": corte seco para a popa; ele dorme, a lamparina balança
  function scDorme(t) {
    const u = E.inOut(prog(t, T.dorme, T.corre));
    let s = fundoTempestade(t, { y: 420, bravo: 0.9, seed: 47 });
    const b = barcoPopa(t, { x: 1700, y: 1080, s: 1.25, rk: 0.3, dyk: 0.25, agua: 0.8, d: 0.95, seedOnda: 47 });
    const [lx, ly] = b.B.pos(BARCO.LAMP[0] + 60, BARCO.LAMP[1]);
    s += b.s + brilho(lx + 200, ly + 120, 560, 0.2 + 0.04 * Math.sin(t * 9));
    s += chuva(t, { n: 160, ang: 24, op: 0.45, vel: 2600, seed: 47 });
    const [hx, hy] = b.B.pos(-900, -380);
    return out(V(s, hx + 40, hy + 10, zl(u, 1.3, 1.45)), { vig: 1.5 });
  }

  // ================================================================ 33. eles vão até a popa, sacodem Jesus e gritam
  // (a) "Eles correram até a popa": três discípulos atravessam a água dentro do barco, rumo à popa; a câmera vai junto
  function scCorrem(t) {
    const u = E.inOut(prog(t, T.corre, T.sacode + 0.2)), w = (t - T.corre) * 8;
    let s = fundoTempestade(t, { y: 500, bravo: 1, seed: 49 });
    const anda = (c, x0, x1, sd, fase) => fig({ x: lerp(x0, x1, u), y: BARCO.PISO, s: 1, c: MOLHADO(DISC(c)), t, flip: true, walk: w + fase, lean: -10,
      face: medo(t, sd, 1, { look: [-0.7, 0] }), armL: { to: [-170 + 30 * Math.sin(w + fase), -300], hand: 'open', front: true }, armR: { to: [120, -230 + 30 * Math.sin(w + fase)], hand: 'open' } }).tudo;
    const b = barcoPopa(t, { x: 1150, y: 900, s: 0.72, agua: 0.72, seedOnda: 49, gente: () => anda(1, 820, 160, 1, 2.1) + anda(2, 560, -140, 2, 1.0) + anda(0, 330, -420, 0, 0) });
    s += b.s + chuva(t, { n: 240, ang: 24, op: 0.55, vel: 2600, seed: 49 });
    const [ax, ay] = b.B.pos(380, -400), [bx, by] = b.B.pos(-480, -390);
    return out(V(s, lerp(ax, bx, u), lerp(ay, by, u), 1.5), { vig: 1.45 });
  }
  // (b) "sacudiram Jesus": o mais velho, encharcado, sacode Jesus pelo ombro; outro puxa o manto; Jesus abre os olhos
  function scSacode(t) {
    const k = E.out(prog(t, tSacode - 0.1, tSacode + 0.15)), sx = Math.sin(t * 31) * 10 * k, sy = Math.cos(t * 27) * 6 * k;
    const abre = E.out(prog(t, tAcorda - 0.1, tAcorda + 0.3));
    const [px, py] = BARCO.POPA, om = BARCO.OMBRO;
    const velho = fig({ x: px, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: -14, face: medo(t, 0, 1, { look: [-0.7, 0.3], wide: 0.9 }),
      armL: { to: [om[0] - px + sx, om[1] - py + sy], hand: 'open' }, armR: { to: [om[0] - px + 90 + sx, om[1] - py + 40 + sy], hand: 'open' } }).tudo;
    const outro = fig({ x: -330, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: -18, face: medo(t, 2, 1, { look: [-0.8, 0.2] }),
      armL: { to: [-230 + sx, -220 + sy], hand: 'fist' }, armR: { to: [-170 + sx, -210 + sy], hand: 'fist', front: true } }).tudo;
    let s = fundoTempestade(t, { y: 520, bravo: 0.9, seed: 51 });
    const b = barcoPopa(t, { x: 1500, y: 1010, s: 1.0, rk: 0.4, dyk: 0.4, agua: 0.6, d: 0.95, seedOnda: 51,
      jesus: { sacode: k, face: abre > 0.02 ? acordado(t, { blink: 1 - abre, look: [0.5, 0.7] }) : undefined }, gente: () => outro + velho });
    s += b.s + chuva(t, { n: 180, ang: 24, op: 0.5, vel: 2600, seed: 51 });
    const [cx, cy] = b.B.pos(-760, -420);
    return out(V(s, cx, cy, lerp(1.35, 1.45, prog(t, T.sacode, T.grito))), { vig: 1.45 });
  }
  // (c) "Mestre, não te importas que morramos?": de perto, o mais velho grita para Jesus (a boca a partir de "Mestre");
  // o relâmpago em "morramos"
  function scGrito(t) {
    const boca = falaEntre(t, wt(37, 'Mestre'), fim(37)), I = luzRelampago(t, tRaio33), [tx, ty] = tremor(t, tRaio33, 10, 0.35);
    const [px, py] = BARCO.POPA, om = BARCO.OMBRO;
    const velho = fig({ x: px, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: -12 + 2 * Math.sin(t * 5), face: { blink: piscar(t, 0), wide: 0.9, brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: -0.3, mw: 30, open: boca, look: [-0.7, 0.35], sweat: true },
      armL: { to: [om[0] - px, om[1] - py], hand: 'open' }, armR: { to: [230, -400 + 30 * Math.sin(t * 4)], hand: 'open' } }).tudo;
    let s = fundoTempestade(t, { y: 560, bravo: 0.9, seed: 53, tRaio: tRaio33, raioX: 1300 });
    const b = barcoPopa(t, { x: 1500, y: 1060, s: 1.2, rk: 0.3, dyk: 0.3, agua: 0.6, d: 0.95, seedOnda: 53, jesus: { face: acordado(t, { look: [0.7, 0.6] }) }, gente: () => velho });
    s += b.s + chuva(t, { n: 200, ang: 24, op: 0.5, vel: 2600, seed: 53 }) + clarao(I, 0.45);
    const [cx, cy] = b.B.pos(-760, -440);
    return out(V(s, cx + 30, cy, lerp(1.6, 1.75, prog(t, T.grito, T.verso)), [tx, ty]), { vig: 1.5 });
  }

  // ================================================================ 34. "Repara no peso dessa frase": o versículo, palavra por palavra
  const scVerso = (t) => cartaoVersiculo(t, at(38), 'Mestre, não te importas | que morramos?', 'Marcos 4:38', { passo: 0.2 });

  // ================================================================ 35. "Eles não pediram o milagre": o close do que gritou, ofegante
  function scOfega(t) {
    const resp = Math.sin((t - T.fecha) * 8);
    let s = desfoca(fundoTempestade(t, { y: 760, bravo: 1, seed: 55 }), 'jzBlur7');
    s += fig({ x: 960, y: 1200 + 6 * resp, s: 1.9, c: MOLHADO(DISC(0)), t, lean: -3 + 1.5 * resp, tilt: -4,
      face: { blink: piscar(t, 0), wide: 0.6, brow: [[0.9, 0.05], [0.9, 0.05]], curve: -0.65, mw: 26, look: [-0.5, 0.15], sweat: true },
      armL: { to: [-140, -120], hand: 'fist' }, armR: { to: [140, -120], hand: 'fist' } }).tudo;
    s += chuva(t, { n: 160, ang: 24, op: 0.45, vel: 2600, seed: 55, len: 70 });
    return out(V(s, 960, 520, lerp(1.0, 1.06, prog(t, T.fecha, T.volta))), { vig: 1.5 });
  }

  // ================================================================ 36. "Eles não disseram: Senhor, salva a gente": os quatro em volta de Jesus,
  // os braços abertos, revoltados (bocas fechadas: a frase entre aspas é a que eles NÃO disseram)
  function scVolta(t) {
    const g = (c, x, sd, fase, o = {}) => {
      const a = Math.sin(t * 4.5 + fase);
      return fig({ x, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(c)), t, flip: true, lean: -8 + 3 * a, face: (o.face || revolta)(t, sd, { look: [-0.7, 0.25] }),
        armL: { to: [-150 + 20 * a, -420 - 30 * a], hand: 'open', front: true }, armR: { to: [130, -300 + 40 * a], hand: 'open' } }).tudo;
    };
    let s = fundoTempestade(t, { y: 520, bravo: 0.95, seed: 57 });
    const b = barcoPopa(t, { x: 1350, y: 960, s: 0.85, rk: 0.4, dyk: 0.4, agua: 0.6, seedOnda: 57,
      jesus: { face: acordado(t, { look: [0.3, 0.9] }) },
      gente: () => g(3, -60, 3, 2.4) + g(1, -230, 1, 1.2, { face: (t, sd, o) => medo(t, sd, 1, o) }) + g(2, -400, 2, 0.5) + g(0, -575, 0, 3.3) });
    s += b.s + chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 57 });
    const u = E.inOut(prog(t, T.volta, T.dedo)), [cx, cy] = b.B.pos(-560, -420);
    return out(V(s, cx + lerp(40, 0, u), cy, lerp(1.2, 1.32, u)), { vig: 1.45 });
  }

  // ================================================================ 37. "Eles acusaram o coração de Jesus": o dedo no peito dele; a câmera
  // empurra em "coração"
  function scDedo(t) {
    const ap = E.out(prog(t, tAponta - 0.35, tAponta)), tr = Math.sin(t * 9) * 4 * ap;
    const alvo = [-800, -360], w = L2([-260, -820], [-640 + tr, -470], ap);
    let s = desfoca(fundoTempestade(t, { y: 400, bravo: 0.9, seed: 59 }), 'jzBlur7');
    const b = barcoPopa(t, { x: 1750, y: 1150, s: 1.5, rk: 0.2, dyk: 0.2, agua: 0.55, d: 0.95, seedOnda: 59,
      jesus: { face: acordado(t, { look: [0.8, 0.5] }) }, depois: () => bracoAcusa(-60, -1000, w[0], w[1], alvo[0], alvo[1], MOLHADO(DISC(0))) });
    s += b.s + desfoca(chuva(t, { n: 140, ang: 24, op: 0.4, vel: 2600, seed: 59 }), 'jzBlur3');
    const pu = E.inOut(prog(t, tCoracao - 0.3, tCoracao + 0.5)), [cx, cy] = b.B.pos(lerp(-800, -770, pu), lerp(-430, -390, pu));
    return out(V(s, cx, cy, lerp(1.2, 1.5, pu)), { vig: 1.5 });
  }

  // ================================================================ 38. "Você não liga se a gente morrer aqui?": do lugar de Jesus, de baixo,
  // o mais velho debruçado, gritando (boca a partir de "Você"); o relâmpago em "morrer"
  function scVoce(t) {
    const boca = falaEntre(t, wt(42, 'Você'), fim(42)), I = luzRelampago(t, tRaio38), [tx, ty] = tremor(t, tRaio38, 12, 0.4);
    const ab = Math.sin(t * 3.2);
    let s = ceuTempestade(t, { y: 1300, flash: I, vento: 150, seed: 61 }) + relampago(t, tRaio38, { x: 420, y0: -60, y1: 1100, flash: 0.3 });
    s += mastroDeBaixo(t);
    s += fig({ x: 900, y: 1230, s: 2.0, c: MOLHADO(DISC(0)), t, lean: 4 + 2 * ab, tilt: 8,
      face: { blink: piscar(t, 0), wide: 0.9, brow: [[-0.4, 0.6], [-0.4, 0.6]], curve: -0.35, mw: 30, open: boca, look: [0.1, 0.75], sweat: true },
      armL: { to: [-300, -400 + 25 * ab], hand: 'open' }, armR: { to: [300, -410 - 25 * ab], hand: 'open' } }).tudo;
    s += chuva(t, { n: 200, ang: 14, op: 0.55, vel: 2800, seed: 61, len: 90 }) + clarao(I, 0.4);
    return out(V(s, 960, 540, lerp(1.0, 1.08, prog(t, T.voce, T.hoje)), [tx, ty]), { vig: 1.5 });
  }

  // ================================================================ 39. hoje: a pessoa no quarto, à noite, com o celular apagado
  // As duas mãos juntas na frente do peito, por dentro dos ombros (x ±84), para os cotovelos caírem para baixo (mão
  // fora do ombro abre o cotovelo para o lado); o celular fica abaixo do queixo.
  const pessoa = (t, o = {}) => sentado({ x: 700, y: 690, s: 0.9, c: HOJE, t, face: o.face,
    armR: { to: o.mao || [22, -196], hand: 'mitt', front: true, prop: celMao(o.lit || 0) }, armL: { to: o.maoL || [-30, -188], hand: 'mitt', front: true } }).tudo;
  // (a) de longe: sentado na beira da cama, olhando o celular apagado; um relâmpago longe na janela
  function scQuarto(t) {
    const Q = quartoHoje(t, { flash: luzRelampago(t, tLonge39) * 0.6, celular: false });
    const s = Q.fundo + pessoa(t, { face: { blink: piscar(t, 5), look: [0.15, 0.85], brow: [[-0.45, 0.35], [-0.45, 0.35]], curve: -0.3 } }) + Q.frente;
    return out(V(s, lerp(900, 840, E.inOut(prog(t, T.hoje, T.tela))), 560, lerp(1.0, 1.12, E.inOut(prog(t, T.hoje, T.tela)))), { vig: 1.3 });
  }
  // (b) de perto: o celular acende, a tela vazia, e apaga de novo
  function scTela(t) {
    const lit = E.out(prog(t, T.tela + 0.35, T.tela + 0.55)) * (1 - E.in(prog(t, T.olha - 0.9, T.olha - 0.45)));
    const Q = quartoHoje(t, { celular: false });
    let s = Q.fundo + pessoa(t, { lit, face: { blink: piscar(t, 5), look: [0.2, 0.8], brow: [[-0.5, 0.4], [-0.5, 0.4]], curve: -0.35 } }) + Q.frente;
    s += lit > 0.01 ? `<radialGradient id="b4Cel"><stop offset="0" stop-color="#CFE0FF" stop-opacity="0.55"/><stop offset="1" stop-color="#CFE0FF" stop-opacity="0"/></radialGradient><circle cx="712" cy="520" r="300" fill="url(#b4Cel)" opacity="${r3(0.6 * lit)}"/>` : '';
    // centro baixo o bastante para a mão e o celular ficarem acima da legenda (y 880 na tela)
    return out(V(s, 712, 500, lerp(2.0, 2.1, prog(t, T.tela, T.olha))), { vig: 1.45 });
  }
  // (c) o rosto para cima, para a janela: o relâmpago acende a janela em "Deus"; a câmera abre devagar até o quarto
  function scOlha(t) {
    const I = luzRelampago(t, tRaio39), Q = quartoHoje(t, { flash: I, celular: false });
    const sobe = E.inOut(prog(t, T.olha, T.olha + 0.6));
    const s = Q.fundo + pessoa(t, { mao: [26, -184], maoL: [-26, -178], face: { blink: piscar(t, 6), look: L2([0.2, 0.8], [0.85, -1], sobe), faceDy: lerp(6, -14, sobe), brow: [[-0.55, 0.45 + 0.3 * sobe], [-0.55, 0.45 + 0.3 * sobe]], curve: -0.3 } }) + Q.frente;
    const u = E.inOut(prog(t, wt(43, 'falta', -0.3), T.fim - 0.1));
    return out(V(s, lerp(1040, 960, u), lerp(455, 540, u), zl(u, 1.7, 1.0)), { vig: 1.35 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.panico, f: scCartao, ref: null, cut: true },
    { a: T.panico, b: T.agua, f: scPanico, ref: 'Marcos 4:37', cut: true },
    { a: T.agua, b: T.vela, f: scAgua, ref: null, cut: true },
    { a: T.vela, b: T.dorme, f: scVela, ref: null, cut: true },
    { a: T.dorme, b: T.corre, f: scDorme, ref: null, cut: true },
    { a: T.corre, b: T.sacode, f: scCorrem, ref: 'Marcos 4:38', cut: true },
    { a: T.sacode, b: T.grito, f: scSacode, ref: null, cut: true },
    { a: T.grito, b: T.verso, f: scGrito, ref: null, cut: true },
    { a: T.verso, b: T.fecha, f: scVerso, ref: null, cut: true },
    { a: T.fecha, b: T.volta, f: scOfega, ref: null, cut: true },
    { a: T.volta, b: T.dedo, f: scVolta, ref: null, cut: true },
    { a: T.dedo, b: T.voce, f: scDedo, ref: null, cut: true },
    { a: T.voce, b: T.hoje, f: scVoce, ref: null, cut: true },
    { a: T.hoje, b: T.tela, f: scQuarto, ref: null, cut: true },
    { a: T.tela, b: T.olha, f: scTela, ref: null, cut: true },
    { a: T.olha, b: T.fim, f: scOlha, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const som = [
    [at(35) + 0.3, 'tambor', 0.55],                                                        // o selo da 3ª resposta
    // a tempestade, do pânico ao grito, e de novo do close ao grito visto de baixo
    [T.panico, 'chuva', 0.45, T.verso - T.panico], [T.panico, 'vento_a', 0.5, T.verso - T.panico],
    [T.panico, 'coracao', 0.35], [T.panico + 0.75, 'baque', 0.4], [T.panico + 0.75, 'agua', 0.45],
    [T.agua, 'agua', 0.4, T.vela - T.agua], [T.agua + 0.35, 'agua', 0.4],
    [tRasga, 'pano', 0.7], [tRasga, 'chicote_a', 0.5],
    [T.corre + 0.3, 'agua', 0.4], [T.corre + 1.1, 'agua', 0.35],                            // a água nas pernas
    [tSacode, 'agarra', 0.5], [tSacode + 0.05, 'pano', 0.4],
    [tRaio33, 'trovao', 0.75],
    [T.verso + 0.35, 'tambor', 0.5], ...[1, 2, 3, 4, 5].map((k) => [T.verso + 0.35 + k * 0.2, 'baque', 0.2]), // as palavras caindo
    [T.fecha, 'chuva', 0.4, T.hoje - T.fecha], [T.fecha, 'vento_a', 0.45, T.hoje - T.fecha],
    [T.fecha + 0.1, 'coracao', 0.4],
    [tAponta - 0.3, 'whoosh2', 0.4], [tCoracao, 'coracao', 0.5],
    [tRaio38, 'trovao', 0.8],
    // o quarto: a chuva na janela, o trovão longe, o sino no silêncio
    [T.hoje, 'chuva', 0.3, T.fim - T.hoje], [tLonge39, 'trovao', 0.3], [wt(43, 'silêncio'), 'sino_grave', 0.35], [tRaio39, 'trovao', 0.4],
  ];
  return { cenas, som };
})();
