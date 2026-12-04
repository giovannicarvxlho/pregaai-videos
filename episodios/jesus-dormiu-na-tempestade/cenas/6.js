// Bloco 6: o mar se cala (frases 44 a 51; de LIMITES[5] = at(44) a LIMITES[6] = at(52)). Marcos 4:39.
// Jesus se levanta na popa, passa pelos discípulos que tiram água com baldes, vai até a proa, olha a tempestade,
// estende o braço e diz "Aquiete-se! Acalme-se!" (boca nas palavras dele). No golpe final da música (at(47) - 0,3) o
// corte seco: a chuva para no ar e cai, o manto desce, a vela murcha, a onda some. Depois a bonança: o céu abre, o mar
// fica como espelho sob as estrelas; uma onda que achata de uma vez; o barco imóvel com o reflexo; e a tela dividida
// que varre do caos ao silêncio. Sem halo e sem raio saindo da mão: o poder aparece só na tempestade obedecendo.
const BLOCO_6 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const tela = (op, c = '#05070C') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${c}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // respingos que se repetem: um a cada per segundos, a partir de fase
  const respRep = (t, per, fase, x, y, o = {}) => { const k = Math.floor((t - fase) / per); return respingo(t, fase + k * per, x, y, { seed: 7 + k * 13, ...o }); };

  // ================================================================ tempos
  const T = {
    ini: LIMITES[5], olhaCima: wt(44, 'Jesus') - 0.1, sobe: wt(44, 'levantou') - 0.25,
    passa: at(45), baldes: sub(45, 2)[0] - 0.2,
    olha: at(46), repr: wt(46, 'repreendeu') - 0.2, braco: wt(46, 'repreendeu'), aq: wt(46, 'Aquiete-se') - 0.25,
    tc: at(47) - 0.3, // o golpe final da música: o vento para (corte seco)
    cai: wt(47, 'Na'), parou: wt(47, 'parou'),
    bon: at(48), onda: at(49), snap: wt(49, 'aos') - 0.05, imovel: at(50), divide: at(51), varre: wt(51, 'no') - 0.15, silencio: wt(51, 'silêncio') - 0.1,
    fim: LIMITES[6],
  };
  // os relâmpagos (cada um com o trovão no mesmo instante)
  const RAIO = { sobe: T.sobe + 0.55, passa: T.passa + 1.3, olhou: wt(46, 'olhou') + 0.15, vento: wt(46, 'vento'), aq: wt(46, 'Aquiete-se'), ac: wt(46, 'Acalme-se'), pausa: fim(46) + 0.3, caos: wt(51, 'caos') - 0.1 };

  // ================================================================ peças deste bloco
  // Jesus de pé (sem halo): rosto sereno, olhando para a frente; o manto batendo no vento (vento 0 a 1)
  function jesusPe(t, o) {
    return fig({ x: o.x, y: o.y ?? BARCO.PISO, s: o.s ?? 1, c: JESUS, t, flip: o.flip, walk: o.walk, lean: o.lean || 0, tilt: o.tilt || 0, hx: o.hx || 0, cloakWind: o.vento ?? 0.9,
      face: { blink: o.semPiscar ? 0 : piscar(t, 5), look: o.look || [0.85, -0.05], brow: o.brow || [[0.04, 0], [0.04, 0]], curve: o.curve ?? 0.12, lid: 0.1, mw: 22, open: o.boca || 0, ...(o.face || {}) },
      armL: o.armL, armR: o.armR });
  }
  // rosto de medo (boca fechada: só quem diz a frase entre aspas mexe a boca)
  const medo = (t, seed, o = {}) => ({ blink: piscar(t, seed), wide: 0.75, brow: [[-0.65, 0.45], [-0.65, 0.45]], curve: -0.35, mw: 20, ...o });
  // balde de madeira na mão (prop do braço): pendurado pela alça; incl: quanto ele tomba (0 a 1) para jogar a água
  const balde = (incl = 0) => (x, y) => {
    const r = incl * 120;
    return G(x, y + 6, 1.35, `<path d="M -34 0 Q 0 -40 34 0" fill="none" ${stk(6)}/><path d="M -40 6 L 40 6 L 30 92 L -30 92 Z" fill="#8A5A33" ${stk(6)}/>` +
      `<path d="M -38 28 L 38 28 M -34 62 L 34 62" stroke="#5A3A22" stroke-width="6"/><ellipse cx="0" cy="8" rx="38" ry="9" fill="#3E6A80" ${stk(4)}/>`, r);
  };
  // um discípulo tirando água do barco: ciclo de per segundos (enche lá embaixo, sobe, joga por cima da borda)
  function tiraAgua(t, o) {
    const p = ((((t - (o.fase || 0)) / o.per) % 1) + 1) % 1;
    const mao = kf2(p, [[0, [70, -150]], [0.35, [60, -60]], [0.6, [130, -360]], [0.72, [210, -430]], [1, [70, -150]]]);
    const incl = kf(p, [[0.55, 0], [0.7, 1], [0.9, 0]]), lean = kf(p, [[0, 10], [0.35, 18], [0.65, -4], [1, 10]]);
    return fig({ x: o.x, y: o.y ?? BARCO.PISO, s: 1, c: MOLHADO(DISC(o.i)), t, flip: o.flip, lean: o.flip ? -lean : lean,
      face: medo(t, o.i, { look: o.look || [0.6, 0.4] }), armR: { to: mao, hand: 'fist', prop: balde(incl) }, armL: { to: [-70 + mao[0] * 0.4, -170 + (mao[1] + 150) * 0.5], hand: 'fist' } });
  }
  // a água jogada por cima da borda (em coordenadas da tela, depois do casco): um jorro de gotas grandes em arco,
  // saindo da boca do balde no alto do movimento
  function aguaJogada(t, o, B) {
    const p = ((((t - (o.fase || 0)) / o.per) % 1) + 1) % 1, q = prog(p, 0.62, 1.0);
    if (q <= 0 || q >= 1) return '';
    const sd = o.flip ? -1 : 1, bx0 = o.x + sd * 230, by0 = (o.y ?? BARCO.PISO) - 400, r = rng(o.i * 17 + 3);
    let s = '';
    for (let i = 0; i < 12; i++) {
      const dt = (q - i * 0.035) * 0.75 * o.per;
      if (dt <= 0) continue;
      const [x, y] = B.pos(bx0 + sd * (420 + 80 * r()) * dt, by0 - (380 + 120 * r()) * dt + 0.5 * 2600 * dt * dt);
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1((26 - i * 1.2) * B.s)}" fill="#C8DCE6" stroke="#3E5A6A" stroke-width="${f1(4 * B.s)}" opacity="${r3(1 - q * 0.5)}"/>`;
    }
    return s;
  }
  // a onda gigante: uma parede de água que cresce e enrola para a esquerda (para o barco), com espuma na crista.
  // (x, y): o pé da crista na linha d'água; h: a altura; t para a espuma e o borrifo.
  function ondaGigante(t, x, y, h, o = {}) {
    if (h < 8) return '';
    const w = h * 1.1, bal = Math.sin(t * 1.7) * h * 0.02, r = rng(o.seed || 9), esp = '#EEF4F4', bd = '#22363C';
    const P = (dx, dy) => `${f1(x + dx * w)} ${f1(y + dy * h + (dy < -0.5 ? bal : 0))}`;
    // o corpo: frente côncava e íngreme (à esquerda, para onde ela anda), crista no alto, costas compridas à direita
    const corpo = `M ${P(-1.7, 0.12)} C ${P(-1.0, 0.1)} ${P(-0.52, -0.08)} ${P(-0.44, -0.58)} C ${P(-0.4, -0.92)} ${P(-0.12, -1.0)} ${P(0.06, -1.0)} C ${P(0.4, -1.0)} ${P(0.85, -0.5)} ${P(1.9, 0.06)} L ${P(1.9, 0.9)} L ${P(-1.7, 0.9)} Z`;
    const id = 'b5og' + (UID++);
    let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(y - h)}" x2="0" y2="${f1(y + 60)}"><stop offset="0" stop-color="${o.c0 || '#6E8E92'}"/><stop offset="0.45" stop-color="${o.c1 || '#34525A'}"/><stop offset="1" stop-color="${o.c2 || '#13232C'}"/></linearGradient>`;
    s += `<path d="${corpo}" fill="url(#${id})" ${stk(7, bd)}/>`;
    // o "tubo" escuro debaixo do lábio e as listras de espuma escorrendo pela frente
    s += `<path d="M ${P(-0.46, -0.5)} C ${P(-0.44, -0.75)} ${P(-0.3, -0.84)} ${P(-0.12, -0.86)} C ${P(-0.28, -0.7)} ${P(-0.36, -0.52)} ${P(-0.38, -0.3)} Z" fill="#0E1C22" opacity="0.55"/>`;
    for (let i = 0; i < 5; i++) { const k = i / 4, x0 = lerp(-0.4, 0.5, k), y0 = lerp(-0.55, -0.75, k); s += `<path d="M ${P(x0, y0)} Q ${P(x0 - 0.06, y0 + 0.25)} ${P(x0 - 0.18 - 0.1 * k, y0 + 0.55)}" fill="none" stroke="${esp}" stroke-width="${f1(4 + h * 0.008)}" stroke-linecap="round" opacity="${r3(0.35 - 0.04 * i)}"/>`; }
    // o lábio branco que enrola por cima da frente, com a ponta pingando
    const labio = `M ${P(0.32, -0.92)} C ${P(0.1, -1.1)} ${P(-0.38, -1.08)} ${P(-0.6, -0.86)} C ${P(-0.72, -0.74)} ${P(-0.7, -0.6)} ${P(-0.62, -0.52)} C ${P(-0.6, -0.62)} ${P(-0.52, -0.76)} ${P(-0.3, -0.85)} C ${P(-0.1, -0.9)} ${P(0.1, -0.86)} ${P(0.32, -0.92)} Z`;
    s += `<path d="${labio}" fill="${esp}" ${stk(7, bd)}/><path d="M ${P(0.18, -0.96)} C ${P(-0.05, -1.02)} ${P(-0.35, -1.0)} ${P(-0.52, -0.86)}" fill="none" stroke="#C9DADC" stroke-width="${f1(6 + h * 0.01)}" stroke-linecap="round"/>`;
    // gotas que caem da ponta do lábio e o borrifo que o vento arranca da crista
    for (let i = 0; i < 7; i++) { const q = (((t * (1.1 + r() * 0.6) + r()) % 1) + 1) % 1, gx = lerp(-0.66, -0.5, r()), gy = -0.55 + q * 0.4; s += `<ellipse cx="${f1(x + gx * w)}" cy="${f1(y + gy * h)}" rx="${f1(5 + h * 0.008)}" ry="${f1(8 + h * 0.012)}" fill="${esp}" stroke="${bd}" stroke-width="3" opacity="${r3(1 - q)}"/>`; }
    for (let i = 0; i < 18; i++) { const q = (((t * (0.8 + r()) + r()) % 1) + 1) % 1, gx = lerp(0.3, -0.6, r()) - q * 0.5, gy = -1.02 - 0.12 * r() - Math.sin(q * PI) * 0.15 + q * 0.12; s += `<circle cx="${f1(x + gx * w)}" cy="${f1(y + gy * h)}" r="${f1((3 + 6 * r()) * (1 - q * 0.7) * (h / 500 + 0.4))}" fill="${esp}" opacity="${r3(0.9 * (1 - q))}"/>`; }
    return s;
  }
  // o reflexo do barco (e de quem está nele) no mar liso: o desenho espelhado na linha d'água, recortado abaixo dela
  function reflexo(svg, yw, op = 0.32, o = {}) {
    const id = 'b5rf' + (UID++);
    let s = `<clipPath id="${id}"><rect x="-3000" y="${f1(yw + 2)}" width="8000" height="4000"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><g opacity="${r3(op)}" transform="translate(0 ${f1(2 * yw)}) scale(1 -1)">${svg}</g>`;
    // listras da água por cima do reflexo (ele "treme" de leve)
    const r = rng(o.seed || 3);
    for (let i = 0; i < 14; i++) { const y = yw + 8 + i * 22, x = (o.x0 ?? 300) + r() * (o.w ?? 1300), wd = 80 + r() * 220; s += `<line x1="${f1(x + Math.sin((o.t || 0) * 1.5 + i) * 8)}" y1="${f1(y)}" x2="${f1(x + wd)}" y2="${f1(y)}" stroke="${o.cor || '#9AA8C8'}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`; }
    return s + '</g>';
  }
  // a chuva parada no ar no instante tc; a partir de tq as gotas caem retas (sem vento) e somem no mar
  function chuvaParada(t, tc, tq, o = {}) {
    const dt = Math.max(0, t - tq), dy = 0.5 * 2600 * dt * dt, op = (o.op ?? 0.55) * (1 - prog(t, tq + 0.2, tq + 0.75));
    if (op <= 0.004) return '';
    return `<g transform="translate(0 ${f1(dy)})">${chuva(t, { tempo: tc, parada: 1, n: o.n ?? 200, op, ang: o.ang ?? 18, seed: o.seed })}</g>`;
  }
  // o céu e o mar da tempestade (fundo), para os planos de dentro da tormenta
  const fundoTormenta = (t, o = {}) => ceuTempestade(t, { y: o.y ?? 540, flash: o.flash || 0, vento: o.vento ?? 90, seed: o.seed }) + (o.montes ? montanhas(t, { y: o.y ?? 540, hora: 'tempestade', alto: 0.5 }) : '') + marGal(t, { y: o.y ?? 540, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed });
  // a luz do relâmpago mais forte entre os da cena
  const luzDe = (t, lista) => lista.reduce((m, x) => Math.max(m, luzRelampago(t, x)), 0);

  // ================================================================ 40. Jesus se levanta na popa
  function scLevanta(t) {
    const bl = balanco(t, 0.85, 1), sobe = E.inOut(prog(t, T.sobe, T.sobe + 0.6)), cima = E.out(prog(t, T.olhaCima, T.olhaCima + 0.4));
    const B = barcoGal(t, { x: 1380, y: 960 + bl.dy * 0.4, s: 1.0, rot: bl.rot * 0.35, vela: 'batendo', agua: 0.45, hora: 'tempestade', lamparina: 1, remos: false });
    const fl = luzDe(t, [RAIO.sobe]);
    // Jesus sentado no convés da popa, acordado; no "levantou" fica de pé (sentado: k de 1 a 0)
    const jx = -820, jy = BARCO.DECK - 8, k = 1 - sobe;
    const face = { blink: piscar(t, 5), look: L2([0.2, 0.5], [0.85, -0.2], cima), brow: [[0.04, 0], [0.04, 0]], curve: 0.12, lid: 0.1, mw: 22 };
    const braco = { armL: { to: [-110, -150 + 60 * k], hand: 'open' }, armR: { to: [110, -150 + 60 * k], hand: 'open' } };
    const J = k > 0.03 ? sentado({ x: jx, y: jy, s: 1, k, c: JESUS, t, cloakWind: 0.3 + 0.3 * sobe, face, ...braco }).tudo
      : jesusPe(t, { x: jx, y: jy, face, vento: 0.6, ...braco }).tudo;
    // o discípulo que o acordou, encharcado, recua um passo quando ele se levanta
    const [px, py] = BARCO.POPA;
    const d0 = fig({ x: px + 230 + 110 * sobe, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: lerp(-12, 4, sobe), face: medo(t, 1, { look: L2([-0.8, 0.2], [-0.7, -0.6], sobe) }),
      armL: { to: L2([-200, -260], [-120, -330], sobe), hand: 'open' }, armR: { to: L2([-110, -230], [40, -320], sobe), hand: 'open' } }).tudo;
    const d4 = tiraAgua(t, { x: 380, i: 4, per: 1.15, fase: 0.3, look: [0.5, 0.5] }).tudo;
    let s = fundoTormenta(t, { y: 470, flash: fl, bravo: 0.95 }) + B.tudo(d4 + J + d0) + ondaFrente(t, { y: B.y + 30, bravo: 0.95, hora: 'tempestade', d: 0.95 });
    s += respRep(t, 1.6, T.ini + 0.5, ...B.pos(-1100, 0), { s: 0.9, dir: -0.5 }) + vento(t, { ang: 186, n: 9, op: 0.35, sp: 1700, y0: 0, y1: 800 }) + chuva(t, { n: 200, op: 0.5, ang: -18 }) + relampago(t, RAIO.sobe, { x: 1500, y1: 470 });
    const [hx, hy] = B.pos(jx, jy - lerp(258, 398, sobe));
    const sh = tremor(t, RAIO.sobe, 8, 0.35);
    return out(V(s, hx + 330, lerp(hy + 170, hy + 250, sobe), lerp(1.12, 1.04, sobe), sh), { vig: 1.5 });
  }

  // ================================================================ 41. passa pelos discípulos sem discutir
  // (a) anda da popa para o meio; dois discípulos olham para ele e não dizem nada (ele não para)
  function scPassa(t) {
    const bl = balanco(t, 0.85, 2), u = prog(t, T.passa, T.baldes);
    const B = barcoGal(t, { x: 960, y: 900 + bl.dy * 0.5, s: 0.8, rot: bl.rot * 0.4, vela: 'batendo', agua: 0.5, hora: 'tempestade', lamparina: 1, remos: false });
    const fl = luzDe(t, [RAIO.passa]);
    const jx = lerp(-760, 120, u);
    const olhar = (x) => [clamp((jx - x) / 260, -1, 1), 0.1];
    const d0 = fig({ x: -330, y: BARCO.PISO - 40, s: 1, c: MOLHADO(DISC(0)), t, face: medo(t, 1, { look: olhar(-330) }), armL: { to: [-130, -250], hand: 'open' }, armR: { to: [120, -260], hand: 'open' } }).tudo;
    const d3 = fig({ x: 420, y: BARCO.PISO - 40, s: 1, c: MOLHADO(DISC(3)), t, face: medo(t, 3, { look: olhar(420) }), armL: { to: [-150, -300], hand: 'open' }, armR: { to: [60, -380], hand: 'fist' } }).tudo;
    const J = jesusPe(t, { x: jx, y: BARCO.PISO + 10, walk: t * 6.5, look: [0.9, -0.05], vento: 0.55 }).tudo;
    let s = fundoTormenta(t, { y: 430, flash: fl, bravo: 0.95, ox: -400 * u }) + B.tudo(d0 + d3 + J) + ondaFrente(t, { y: B.y + 30, bravo: 0.95, hora: 'tempestade', d: 0.92 });
    s += respRep(t, 1.4, T.passa + 0.2, ...B.pos(900, 0), { s: 0.8, dir: -0.3 }) + vento(t, { ang: 186, n: 9, op: 0.3, sp: 1700 }) + chuva(t, { n: 190, op: 0.5, ang: -18 }) + relampago(t, RAIO.passa, { x: 300, y1: 430 });
    const [hx, hy] = B.pos(jx, BARCO.PISO - 300);
    return out(V(s, hx + 80, hy, 1.15), { vig: 1.45 });
  }
  // (b) os outros tirando água com baldes; Jesus passa por eles até a proa e não pega balde nenhum
  const BALDES = [{ x: -470, i: 1, per: 1.25, fase: 0.1, y: BARCO.PISO + 35, flip: true }, { x: 470, i: 6, per: 1.15, fase: 0.6, y: BARCO.PISO + 35 }];
  function scBaldes(t) {
    const bl = balanco(t, 0.9, 3), u = prog(t, T.baldes, T.olha);
    const B = barcoGal(t, { x: 960, y: 900 + bl.dy * 0.5, s: 0.78, rot: bl.rot * 0.45, vela: 'batendo', agua: 0.6, hora: 'tempestade', lamparina: 1, remos: false });
    // Jesus passa do lado de lá (atrás deles), da popa para a proa, sem pegar balde
    const jx = lerp(-980, 900, E.inOut(u));
    const J = jesusPe(t, { x: jx, y: BARCO.PISO - 85, walk: u < 0.97 ? t * 6.5 : null, look: [0.9, -0.05], vento: 0.55 }).tudo;
    const gente = J + BALDES.map((o) => tiraAgua(t, { ...o, look: [0.4, 0.7] }).tudo).join('');
    let s = fundoTormenta(t, { y: 470, bravo: 1, ox: -300 * u }) + B.tudo(gente) + BALDES.map((o) => aguaJogada(t, o, B)).join('');
    s += ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.9 }) + respRep(t, 1.3, T.baldes + 0.4, ...B.pos(1100, 0), { s: 0.8, dir: -0.4 });
    s += vento(t, { ang: 186, n: 10, op: 0.3, sp: 1800 }) + chuva(t, { n: 220, op: 0.5, ang: -18 });
    const [hx] = B.pos(jx, 0);
    return out(V(s, lerp(880, 1060, E.inOut(u)) * 0.7 + hx * 0.3, 520, 1.1), { vig: 1.45 });
  }

  // ================================================================ 42. olha a tempestade, repreende o vento e diz ao mar
  // a cena da proa (o mesmo barco nos três planos): Jesus na proa, o braço; a onda gigante à frente
  const PROA = { x: 760, y: 900, s: 0.9 };
  function cenaProa(t, o) {
    const bv = o.bravo ?? 1, bl = o.parado ? { rot: 0, dy: 0 } : balanco(t, 0.9 * bv, 4);
    const B = barcoGal(o.tv ?? t, { x: o.x ?? PROA.x, y: (o.y ?? PROA.y) + bl.dy * 0.5, s: o.s ?? PROA.s, rot: bl.rot * 0.45, vela: o.vela || 'batendo', vento: o.velaVento ?? 1, agua: 0.55, hora: 'tempestade', lamparina: 1, remos: false, t: o.tv });
    const [px, py] = BARCO.PROA;
    const J = jesusPe(t, { x: px - 60, y: py, look: o.look || [0.95, -0.15], vento: o.manto ?? o.vento ?? 0.8, armR: o.armR, armL: o.armL || { to: [-100, -140], hand: 'mitt' }, boca: o.boca || 0, face: o.face, lean: o.lean || 0, semPiscar: o.semPiscar }).tudo;
    // atrás dele, os discípulos agarrados no mastro e no banco
    const [mx] = BARCO.MASTRO, olh = o.olhar ?? [0.9, -0.3];
    const d1 = fig({ x: mx - 130, y: BARCO.PISO - 30, s: 1, c: MOLHADO(DISC(1)), t, lean: 6, face: medo(t, 2, { look: olh, ...(o.faceD || {}) }), armL: { to: [210, -350], hand: 'fist' }, armR: { to: [200, -250], hand: 'fist' } }).tudo;
    const d2 = fig({ x: mx - 470, y: BARCO.PISO + 60, s: 1, c: MOLHADO(DISC(2)), t, lean: 10, face: medo(t, 6, { look: olh, ...(o.faceD || {}) }), armL: { to: [-90, -180], hand: 'fist' }, armR: { to: [150, -260], hand: 'open' } }).tudo;
    const d0 = fig({ x: mx - 800, y: BARCO.PISO - 20, s: 1, c: MOLHADO(DISC(0)), t, face: medo(t, 1, { look: olh, ...(o.faceD || {}) }), armL: { to: [-120, -220], hand: 'fist' }, armR: { to: [130, -230], hand: 'fist' } }).tudo;
    return { B, gente: d0 + d2 + d1 + J };
  }
  // (a) ele olha a tempestade: close do rosto, calmo; o relâmpago acende o rosto
  function scOlha(t) {
    const fl = luzDe(t, [RAIO.olhou]);
    const { B, gente } = cenaProa(t, { look: L2([0.3, 0.1], [0.95, -0.3], E.out(prog(t, T.olha + 0.3, T.olha + 0.8))), vento: 0.5 });
    let s = fundoTormenta(t, { y: 560, flash: fl, bravo: 1 }) + ondaGigante(t, 1960, 660, 330, { seed: 3 }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.9 });
    s += vento(t, { ang: 186, n: 10, op: 0.32, sp: 1800 }) + chuva(t, { n: 220, op: 0.55, ang: -18 }) + relampago(t, RAIO.olhou, { x: 2080, y1: 560 });
    const [hx, hy] = B.pos(BARCO.PROA[0] - 60, BARCO.PROA[1] - 398);
    return out(V(s, hx + 190, hy + 90, lerp(1.7, 1.82, prog(t, T.olha, T.repr)), tremor(t, RAIO.olhou, 6, 0.3)), { vig: 1.5 });
  }
  // (b) "repreendeu o vento": plano aberto; o braço sobe na direção da tempestade, o vento vem contra ele
  function scRepreende(t) {
    const fl = luzDe(t, [RAIO.vento]), ab = EZ.over(prog(t, T.braco - 0.05, T.braco + 0.45));
    const armR = { to: L2([90, -140], [255, -410], ab), hand: ab > 0.4 ? 'open' : 'mitt' };
    const { B, gente } = cenaProa(t, { x: 640, y: 860, s: 0.55, armR });
    const h = lerp(360, 470, prog(t, T.repr, T.aq));
    let s = fundoTormenta(t, { y: 600, flash: fl, bravo: 1 }) + ondaGigante(t, 1500, 640, h, { seed: 4 }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.85 });
    s += respRep(t, 1.1, T.repr + 0.3, ...B.pos(1150, 0), { s: 0.9, dir: -0.5, altura: 420 });
    s += vento(t, { ang: 186, n: 14, op: 0.42, sp: 2100, seed: 5 }) + chuva(t, { n: 240, op: 0.55, ang: -20 }) + relampago(t, RAIO.vento, { x: 1700, y1: 600 });
    return out(V(s, 1000, 520, lerp(1.0, 1.06, prog(t, T.repr, T.aq)), tremor(t, RAIO.vento, 10, 0.4)), { vig: 1.45 });
  }
  // (c) "Aquiete-se! Acalme-se!": mais perto, o braço estendido, a boca nas palavras dele; a onda no alto, a tormenta no auge
  const BRACO = { to: [255, -410], hand: 'open' };
  // o rosto de quem manda no vento: firme e sereno, sem raiva e sem medo
  const FIRME = { brow: [[0.18, 0.15], [0.18, 0.15]], curve: 0, lid: 0.1 };
  const ENQ_AQ = (t) => ({ wx: 1330, wy: 440, z: lerp(1.08, 1.2, E.inOut(prog(t, T.aq, T.tc))) });
  function scAquiete(t) {
    const fl = luzDe(t, [RAIO.aq, RAIO.ac, RAIO.pausa]), boca = falaEntre(t, wt(46, 'Aquiete-se'), fim(46));
    const { B, gente } = cenaProa(t, { armR: BRACO, boca, look: [0.9, -0.45], vento: 0.75, face: FIRME, semPiscar: true });
    const h = lerp(430, 560, E.inOut(prog(t, T.aq, T.tc)));
    let s = fundoTormenta(t, { y: 560, flash: fl, bravo: 1 }) + ondaGigante(t, 1980, 640, h, { seed: 5 }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.9 });
    s += respRep(t, 0.9, T.aq + 0.15, ...B.pos(1180, 0), { s: 1.0, dir: -0.5, altura: 460 });
    s += vento(t, { ang: 186, n: 16, op: 0.45, sp: 2300, seed: 6 }) + chuva(t, { n: 260, op: 0.58, ang: -20 });
    s += relampago(t, RAIO.aq, { x: 1750, y1: 560 }) + relampago(t, RAIO.ac, { x: 1350, y1: 560, seed: 41 }) + relampago(t, RAIO.pausa, { x: 1800, y1: 560, seed: 77, raio: false });
    const e = ENQ_AQ(t), sh = L2(tremor(t, RAIO.aq, 9, 0.4), tremor(t, RAIO.ac, 9, 0.4), 0.5);
    const crescendo = prog(t, fim(46), T.tc), sh2 = [Math.sin(t * 71) * 5 * crescendo, Math.cos(t * 59) * 4 * crescendo];
    return out(V(s, e.wx, e.wy, e.z, [sh[0] * 2 + sh2[0], sh[1] * 2 + sh2[1]]), { vig: 1.5 });
  }

  // ================================================================ 43. na mesma hora, o vento parou (corte seco)
  // o mesmo enquadramento, tudo parado: a chuva para no ar e cai, o manto desce, a vela murcha; a câmera abre
  function scParou(t) {
    const manto = 0.75 * (1 - E.out(prog(t, T.tc + 0.05, T.tc + 1.1))), vela = 1 - E.inOut(prog(t, T.cai, T.parou + 0.3)), desce = E.inOut(prog(t, T.parou - 0.3, T.parou + 0.6));
    const armR = { to: L2(BRACO.to, [110, -150], desce), hand: desce > 0.6 ? 'mitt' : 'open' };
    const { B, gente } = cenaProa(t, { bravo: 0, parado: true, tv: T.tc, vela: 'cheia', velaVento: 0.6 * vela, manto, armR, look: L2([0.9, -0.45], [0.8, 0], desce), face: { ...FIRME, brow: [[0.18 * (1 - desce), 0.15], [0.18 * (1 - desce), 0.15]] }, semPiscar: t < T.parou, faceD: { look: [0.95, -0.3], wide: 0.9, brow: [[-0.4, 0.8], [-0.4, 0.8]], curve: -0.05 } });
    let s = ceuTempestade(T.tc, { y: 560, vento: 0 }) + marGal(t, { y: 560, bravo: 0, hora: 'tempestade' }) + B.tudo(gente);
    s += chuvaParada(t, T.tc, T.cai + 0.05, { n: 260, op: 0.6, ang: -20 });
    const e = ENQ_AQ(T.tc), ab = E.inOut(prog(t, T.cai + 0.4, T.bon));
    return out(V(s, lerp(e.wx, 960, ab), lerp(e.wy, 470, ab), lerp(e.z, 0.72, ab)), { vig: 1.4 });
  }

  // ================================================================ 44. completa bonança: o céu abre, o mar vira espelho
  function scBonanca(t) {
    const u = prog(t, T.bon, T.onda), abre = E.inOut(prog(t, T.bon, T.bon + 2.4));
    const B = barcoGal(T.tc, { x: 700, y: 720, s: 0.3, vela: 'cheia', vento: 0, agua: 0.5, hora: 'noite', lamparina: 1, remos: false });
    const [mx] = BARCO.MASTRO, [px, py] = BARCO.PROA;
    const gente = fig({ x: mx - 130, y: BARCO.PISO - 30, s: 1, c: MOLHADO(DISC(1)), t }).tudo + fig({ x: mx - 600, y: BARCO.PISO - 20, s: 1, c: MOLHADO(DISC(0)), t }).tudo + jesusPe(t, { x: px - 60, y: py, vento: 0 }).tudo;
    const barco = B.tudo(gente);
    let s = ceu('noite', t, { luaX: 1450, luaY: 190, estrelas: lerp(0.2, 1, abre) }) + ceuTempestade(t, { y: lerp(560, 300, abre), forma: 1 - abre, vento: 25 });
    s += montanhas(t, { y: 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1450, reflexoOp: abre, estrelas: Math.round(50 * abre) });
    s += reflexo(barco, 720, 0.3, { x0: 400, w: 600, t }) + barco;
    return out(V(s, 960, 520, lerp(1.0, 1.06, u)), { vig: 1.3 });
  }

  // ================================================================ 45. não foi aos poucos: a onda achata de uma vez
  function scOnda(t) {
    const k = t < T.snap ? 1 : 1 - E.out(prog(t, T.snap, T.snap + 0.14)), calmo = t >= T.snap;
    const h = lerp(0, lerp(520, 600, prog(t, T.onda, T.snap)), k);
    let s = ceuTempestade(calmo ? T.snap : t, { y: 640, vento: calmo ? 0 : 90 }) + marGal(t, { y: 640, bravo: calmo ? 0 : 0.95, hora: 'tempestade' });
    s += ondaGigante(t, 1080, 760, h, { seed: 8 });
    if (calmo) { const p = prog(t, T.snap, T.snap + 0.9); s += OP(1 - p, `<ellipse cx="1000" cy="770" rx="${f1(500 + 700 * p)}" ry="${f1(26 + 30 * p)}" fill="none" stroke="#DDE8EA" stroke-width="8"/>`); }
    s += calmo ? chuvaParada(t, T.snap, T.snap + 0.25, { n: 220, op: 0.55, ang: -20 }) : chuva(t, { n: 220, op: 0.55, ang: -20 }) + vento(t, { ang: 186, n: 10, op: 0.35, sp: 2000 });
    return out(V(s, 960, 540, lerp(1.0, 1.03, prog(t, T.onda, T.imovel)), tremor(t, T.snap, 10, 0.3)), { vig: 1.4 });
  }

  // ================================================================ 46. o barco imóvel, a água parada, o reflexo perfeito
  function scImovel(t) {
    const u = prog(t, T.imovel, T.divide), yw = 760, tg = T.imovel + 0.9;
    const B = barcoGal(T.tc, { x: 960, y: yw, s: 0.5, vela: 'cheia', vento: 0, agua: 0.5, hora: 'noite', lamparina: 1, remos: false });
    const [mx] = BARCO.MASTRO, [px, py] = BARCO.PROA;
    const quieto = (i, x, y, seed) => fig({ x, y, s: 1, c: MOLHADO(DISC(i)), t, face: { blink: piscar(t, seed), wide: 0.6, look: [0.9, -0.2], brow: [[-0.4, 0.7], [-0.4, 0.7]] } }).tudo;
    const gente = quieto(0, mx - 800, BARCO.PISO - 20, 1) + quieto(2, mx - 470, BARCO.PISO + 20, 6) + quieto(1, mx - 130, BARCO.PISO - 30, 2) + jesusPe(t, { x: px - 60, y: py, vento: 0, look: [0.9, 0.15] }).tudo;
    const barco = B.tudo(gente);
    // uma gota cai da verga na água: a única coisa que se mexe, em anéis
    const [gx, gy] = B.pos(560, -1080), gq = prog(t, tg, tg + 0.55), gyy = lerp(gy, yw + 40, gq * gq);
    let gota = '';
    if (gq > 0 && gq < 1) gota = `<ellipse cx="${f1(gx)}" cy="${f1(gyy)}" rx="7" ry="10" fill="#DDE8F4" ${stk(3)}/>`;
    for (let i = 0; i < 3; i++) { const p = prog(t, tg + 0.55 + i * 0.25, tg + 2.2 + i * 0.25); if (p > 0 && p < 1) gota += `<ellipse cx="${f1(gx)}" cy="${yw + 40}" rx="${f1(20 + 260 * p)}" ry="${f1(5 + 34 * p)}" fill="none" stroke="#C9D4EA" stroke-width="5" opacity="${r3(0.8 * (1 - p))}"/>`; }
    let s = ceu('noite', t, { luaX: 1500, luaY: 170 }) + montanhas(t, { y: 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1500, estrelas: 50 });
    s += reflexo(barco, yw, 0.35, { x0: 300, w: 1300, t }) + barco + gota;
    return out(V(s, lerp(900, 1020, E.inOut(u)), 540, 1.0 + 0.04 * u), { vig: 1.3 });
  }

  // ================================================================ 47. num segundo era caos, no outro silêncio: a tela dividida varre
  function scDivide(t) {
    const bl = balanco(t, 1, 5), yw = 800;
    const gente = (o) => { const [mx] = BARCO.MASTRO, [px, py] = BARCO.PROA; return fig({ x: mx - 130, y: BARCO.PISO - 30, s: 1, c: MOLHADO(DISC(1)), t, lean: o.caos ? 6 : 0, face: o.caos ? medo(t, 2, { look: [0.9, -0.3] }) : { blink: piscar(t, 2), wide: 0.5, look: [0.9, -0.2] }, armL: o.caos ? { to: [210, -350], hand: 'fist' } : null, armR: o.caos ? { to: [200, -250], hand: 'fist' } : null }).tudo +
      fig({ x: mx - 700, y: BARCO.PISO - 20, s: 1, c: MOLHADO(DISC(0)), t, face: o.caos ? medo(t, 1, { look: [0.9, -0.3] }) : { blink: piscar(t, 1), wide: 0.5, look: [0.9, -0.2] }, armL: o.caos ? { to: [-120, -220], hand: 'fist' } : null, armR: o.caos ? { to: [130, -230], hand: 'fist' } : null }).tudo +
      jesusPe(t, { x: px - 60, y: py, vento: o.caos ? 1 : 0, armR: o.caos ? BRACO : null }).tudo; };
    const caos = () => {
      const B = barcoGal(t, { x: 960, y: yw + bl.dy * 0.6, s: 0.5, rot: bl.rot * 0.6, vela: 'batendo', agua: 0.55, hora: 'tempestade', lamparina: 1, remos: false });
      const fl = luzDe(t, [RAIO.caos]);
      return fundoTormenta(t, { y: 600, flash: fl, bravo: 1 }) + B.tudo(gente({ caos: true })) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.85 }) +
        respRep(t, 1.2, T.divide + 0.3, ...B.pos(1100, 0), { s: 0.8, dir: -0.4 }) + vento(t, { ang: 186, n: 12, op: 0.4, sp: 2000 }) + chuva(t, { n: 240, op: 0.55, ang: -20 }) + relampago(t, RAIO.caos, { x: 1500, y1: 600 });
    };
    const calma = () => {
      const B = barcoGal(T.tc, { x: 960, y: yw, s: 0.5, vela: 'cheia', vento: 0, agua: 0.5, hora: 'noite', lamparina: 1, remos: false });
      const barco = B.tudo(gente({ caos: false }));
      return ceu('noite', t, { luaX: 1550, luaY: 170 }) + montanhas(t, { y: 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1550, estrelas: 50 }) + reflexo(barco, yw, 0.35, { x0: 300, w: 1300, t }) + barco;
    };
    // a linha que varre: da direita até o meio no "no outro", e do meio até a esquerda no "silêncio"
    const xm = kf(t, [[T.varre, 1940], [T.varre + 0.55, 960, E.out], [T.silencio, 960], [T.silencio + 0.7, -20, E.inOut]]);
    const idA = 'b5dA' + (UID++), idB = 'b5dB' + (UID++), z = 1.0 + 0.04 * prog(t, T.divide, T.fim);
    let s = '';
    if (xm > -10) s += `<clipPath id="${idA}"><rect x="-10" y="-10" width="${f1(xm + 10)}" height="1100"/></clipPath><g clip-path="url(#${idA})">${V(caos(), 960, 540, z)}</g>`;
    if (xm < 1930) s += `<clipPath id="${idB}"><rect x="${f1(xm)}" y="-10" width="1960" height="1100"/></clipPath><g clip-path="url(#${idB})">${V(calma(), 960, 540, z)}</g>`;
    if (xm > -10 && xm < 1930) s += `<line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" stroke="#F6EEDC" stroke-width="14"/><line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" ${stk(4)}/>`;
    return out(s, { vig: 1.3 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.ini, b: T.passa, f: scLevanta, ref: 'Marcos 4:39', cut: true },
    { a: T.passa, b: T.baldes, f: scPassa, ref: null, cut: true },
    { a: T.baldes, b: T.olha, f: scBaldes, ref: null, cut: true },
    { a: T.olha, b: T.repr, f: scOlha, ref: null, cut: true },
    { a: T.repr, b: T.aq, f: scRepreende, ref: null, cut: true },
    { a: T.aq, b: T.tc, f: scAquiete, ref: null, cut: true },
    { a: T.tc, b: T.bon, f: scParou, ref: null, cut: true },
    { a: T.bon, b: T.onda, f: scBonanca, ref: null },
    { a: T.onda, b: T.imovel, f: scOnda, ref: null, cut: true },
    { a: T.imovel, b: T.divide, f: scImovel, ref: null, cut: true },
    { a: T.divide, b: T.fim, f: scDivide, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [T.ini, 'chuva', 0.55, T.tc - T.ini], [T.ini, 'vento_a', 0.5, T.tc - T.ini],
    ...Object.entries(RAIO).filter(([k]) => k !== 'caos').map(([, x]) => [x, 'trovao', 0.6]),
    [T.sobe + 0.1, 'pano', 0.45],
    [T.passa + 0.2, 'pano', 0.3], [T.passa + 0.9, 'agua', 0.3],
    // a água jogada: o ciclo do balde corre no tempo absoluto (fase + per * (n + 0,66) é o instante em que a água sai)
    ...BALDES.flatMap((o) => [0, 1, 2, 3, 4].map((k) => o.fase + o.per * (Math.ceil((T.baldes - o.fase) / o.per) + k + 0.66))).filter((x) => x < T.olha - 0.2).map((x) => [x, 'agua', 0.35]),
    [T.braco - 0.05, 'whoosh2', 0.45], [T.aq + 0.2, 'agua', 0.4],
    [T.tc - 2.4, 'riser', 0.4],
    [T.tc, 'sino_grave', 0.6],
    [T.tc + 0.1, 'pano', 0.25],
    [T.bon + 0.2, 'ceu_abre', 0.45],
    [T.onda, 'vento_a', 0.45, T.snap - T.onda], [T.onda, 'chuva', 0.45, T.snap - T.onda], [T.snap, 'baque', 0.55],
    [T.divide, 'chuva', 0.5, T.silencio - T.divide + 0.3], [T.divide, 'vento_a', 0.45, T.silencio - T.divide + 0.3], [RAIO.caos, 'trovao', 0.6],
    [T.varre, 'whoosh2', 0.45], [T.silencio, 'whoosh2', 0.4],
  ];
  return { cenas, som };
})();
