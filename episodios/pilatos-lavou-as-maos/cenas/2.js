// Bloco 2: quem era Pilatos (frases 11 a 18; Lucas 3:1, Lucas 13:1, João 18:31). Planos: Pilatos sai do escuro e
// entra na luz da janela, e olha para a câmera; Pilatos no estrado com os soldados; o mapa com a Judeia acendendo e
// Jerusalém; o close duro; contaram a Jesus (gente em volta dele na estrada); a memória do altar com as sombras dos
// soldados chegando (sem sangue); Pilatos aponta e a câmera revela a cruz vazia ao longe; os líderes na praça; o chefe
// dos sacerdotes diz "Nós não temos o direito"; a câmera afasta e só Pilatos fica na luz; congela, a cor sai e o anel
// dourado marca o detalhe (o laço que se paga no bloco 11).
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const sil = (svg, id = 'plSil') => `<g filter="url(#${id})">${svg}</g>`;
  // rostos
  const duro = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.55 * k, 0.05], [0.55 * k, 0.05]], lid: 0.3 * k, curve: -0.25 * k, mw: 24, ...o });
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), lid: 0.2, curve: 0.05, ...o });
  // o chão de pedra da sala de dentro (a salaJulgamento não tem piso): lajes em perspectiva a partir de y0
  function pisoSala(y0) {
    let s = `<rect x="-800" y="${y0}" width="3520" height="1200" fill="#8A6E58"/><rect x="-800" y="${y0}" width="3520" height="14" fill="#B49A80"/>`;
    for (let i = -10; i <= 10; i++) s += `<line x1="${960 + i * 170}" y1="${y0}" x2="${960 + i * 430}" y2="${y0 + 700}" stroke="#6E5644" stroke-width="4"/>`;
    [y0 + 60, y0 + 150, y0 + 290].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#6E5644" stroke-width="4"/>`; });
    return s + `<line x1="-800" y1="${y0}" x2="2720" y2="${y0}" ${stk(5)}/>`;
  }
  // a lança em pé na mão do soldado (no espaço do boneco)
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  const soldado = (x, y, s, i, t, fl = false, o = {}) => fig({ x, y, s, c: SOLDADO(i), t, flip: fl, armR: { to: [128, -200], hand: 'fist' }, face: { blink: piscar(t, i + 0.3), brow: [[0.3, 0], [0.3, 0]], ...(o.face || {}) }, ...o }).tudo + lanca(x, y, s, fl);
  // cruz vazia (só as traves), em silhueta
  const cruzVazia = (x, base, s, cor) => G(x, base, s, `<rect x="-17" y="-560" width="34" height="566" rx="4" fill="${cor}"/><rect x="-178" y="-464" width="356" height="32" rx="4" fill="${cor}"/>`);

  // ================================================================ tempos
  const T = {
    quem: LIMITES[1], olha: pw(11, 'quem', -0.1), gov: at(12), mapa: pw(12, 'governador', -0.14), duro: at(13), cont: at(14),
    mem: pw(14, 'pilatos', -0.2), cruz: at(15), lid: at(16), nos: pw(16, 'nós', -0.22), so: at(17), guarda: at(18), fim: LIMITES[2],
  };

  // ================================================================ 11. "Primeiro, entenda quem era Pilatos"
  // A sala de dentro, no escuro. Pilatos atravessa a sala em silhueta, entra na faixa de luz da janela, a cor chega nele
  // e, em "quem era Pilatos", ele olha para a câmera. A câmera vai junto e aproxima.
  const QX0 = 760, QX1 = 1300, QY = 1130, QS = 1.28;
  function scQuem(t) {
    const u = prog(t, T.quem, T.quem + 1.35), x = lerp(QX0, QX1, E.out(u) * 0.35 + u * 0.65), anda = u < 1;
    const luz = E.inOut(prog(t, T.quem + 0.75, T.quem + 1.55));
    let s = salaJulgamento(t) + pisoSala(980);
    s += escuro(0.62 - 0.22 * luz);
    // a faixa de luz da janela por cima do escuro
    s += `<path d="M 1384 220 L 1676 220 L 1300 1500 L 620 1500 Z" fill="url(#jzBeam)" opacity="${r3(0.55 + 0.25 * luz)}"/>` + brilho(1360, 600, 520, 0.28 + 0.3 * luz);
    const vira = E.inOut(prog(t, T.olha - 0.25, T.olha + 0.2));
    const face = { look: [lerp(0.9, 0, vira), lerp(0.1, 0, vira)], blink: vira > 0.1 && vira < 0.9 ? 0 : piscar(t, 0.5), brow: [[0.25 * vira, 0.05], [0.25 * vira, 0.05]], lid: 0.18 * vira, curve: -0.15, mw: 24 };
    const o = { x, y: QY, s: QS, c: PILATOS, t, walk: anda ? PI * 4 * u : null, face, tilt: lerp(-3, 2, vira), hx: lerp(6, 0, vira) };
    const L = fig(o);
    s += OP(luz, L.tudo) + OP(1 - luz, sil(L.tudo));
    s += ciscos(t, 1080, 280, 520, 700, 14, 21);
    const k = E.inOut(prog(t, T.quem, T.gov));
    return out(PL_DEFS + olhar(s, lerp(1040, 1290, k), lerp(610, 640, k), zl(k, 1.0, 1.42)), { vig: 1.4 });
  }

  // ================================================================ 12. "Pôncio Pilatos era o governador romano da Judeia"
  // (a) no estrado do Pretório, com as bandeiras e os soldados de guarda; a câmera desce e aproxima
  function scEstrado(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    s += soldado(640, 622, 0.52, 2, t) + soldado(1280, 622, 0.52, 3, t, true);
    s += fig({ x: 960, y: 622, s: 0.6, c: PILATOS, t, face: duro(t, 0.2, 0.7, { look: [0, 0.1] }), armL: { to: [-118, -176], hand: 'fist' }, armR: { to: [118, -176], hand: 'fist' } }).tudo;
    const k = E.inOut(prog(t, T.gov, T.mapa + 0.3));
    return out(olhar(s, 960, lerp(380, 450, k), zl(k, 1.45, 1.75)), { vig: 1.1 });
  }
  // (b) o mapa: a Judeia acende e o pino cai em Jerusalém
  function scMapa(t) {
    const tj = pw(12, 'judeia', -0.25);
    let s = fundoMesa(t, 0.9) + mapaTerra(t, { nomes: false, destaque: 'judeia', dk: E.inOut(prog(t, tj, tj + 0.45)), pino: prog(t, pw(12, 'romano', -0.1), pw(12, 'romano', 0.35)) });
    s += brilho(930, 690, 420, 0.3 * prog(t, tj, tj + 0.5));
    // os nomes (os do mapaTerra põem JUDEIA em cima de Jerusalém): GALILEIA no meio da região, JUDEIA mais abaixo
    const kJ = E.inOut(prog(t, tj, tj + 0.45)), nome = (x, y, fs, txt) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(fs)}" fill="#4A3018" stroke="#EEDDB8" stroke-width="8" paint-order="stroke">${txt}</text>`;
    s += nome(960, 250, 46, 'GALILEIA') + nome(900, 800, 46 + 12 * kJ, 'JUDEIA');
    const k = E.inOut(prog(t, T.mapa, T.duro));
    const [tx, ty] = tremor(t, pw(12, 'romano', 0.25), 6, 0.3);
    return out(olhar(s, lerp(960, 940, k), lerp(480, 565, k), zl(k, 0.98, 1.26), tx, ty), { vig: 1.2 });
  }

  // ================================================================ 13. "E não era um homem mole": o close duro
  function scDuro(t) {
    const tm = pw(13, 'mole', -0.05);
    let s = desfoca(salaJulgamento(t) + escuro(0.35), 'jzBlur7');
    const fecha = E.inOut(prog(t, T.duro + 0.1, T.duro + 0.7));
    const face = { look: [0, 0.05], blink: piscar(t, 1.1), brow: [[0.2 + 0.5 * fecha, 0.1], [0.2 + 0.5 * fecha, 0.1]], lid: 0.12 + 0.28 * fecha, curve: -0.1 - 0.25 * fecha, mw: 23 };
    s += brilho(1150, 420, 560, 0.25) + fig({ x: 960, y: 1390, s: 2.2, c: PILATOS, t, noShadow: true, face, tilt: -2 * fecha, bob: Math.sin(t * 2) * 2,
      armL: { to: [-122, -168], hand: 'fist' }, armR: { to: [122, -168], hand: 'fist' } }).tudo;
    const entra = 1 - EZ.snap(prog(t, T.duro, T.duro + 0.32));
    const soco = t < tm ? 0 : 0.06 * EZ.snap(prog(t, tm, tm + 0.12)) * (1 - 0.4 * prog(t, tm + 0.12, tm + 0.6));
    const [tx, ty] = tremor(t, tm, 7, 0.3);
    return out(olhar(s, 960, 520, 1.0 - 0.1 * entra + 0.04 * prog(t, T.duro, T.cont) + soco, tx, ty), { vig: 1.35 });
  }

  // ================================================================ 14. "contaram a Jesus" (Lucas 13:1)
  // Na estrada, de dia: Jesus de pé, calmo, ouvindo; um homem conta, com as mãos; outros dois em volta.
  function estrada(t) {
    let s = `<rect x="-600" y="-500" width="3120" height="1300" fill="url(#jzSkyDay)"/>` + cloud(((420 + t * 8) % 2900) - 400, 150, 0.85, '#FFFFFF', '#E3E7EE');
    s += hills(560, 70, 0.004, 7, '#B9C2A2', 0, -600, 2520) + hills(640, 50, 0.006, 9, '#A7B08A', 0, -600, 2520);
    s += `<rect x="-600" y="700" width="3120" height="900" fill="#D9C4A0"/><path d="M -600 700 L 2520 700" ${stk(4)}/>`;
    s += `<path d="M 700 700 L 1220 700 L 1900 1500 L 20 1500 Z" fill="#E6D4B2"/>`;
    [[-160, 700, 0.9], [2080, 700, 1.0]].forEach(([x, y, k]) => { s += palmeira(x, y, k, t); });
    return s;
  }
  function scContaram(t) {
    let s = estrada(t);
    const fala = bocaDe(t, 14), ges = Math.sin(t * 6.3) * 16;
    s += figP(300, 940, 0.75, POVO(2), t, { olhar: 0.8 });
    s += fig({ x: 640, y: 1040, s: 0.92, c: POVO(0), t, lean: -3, face: { look: [0.85, -0.1], blink: piscar(t, 0.3), open: fala, brow: [[-0.35, 0.4], [-0.35, 0.4]], curve: -0.2 },
      armL: { to: [-118, -170], hand: 'mitt' }, armR: { to: [150 + ges * 0.5, -262 + ges], hand: 'open' } }).tudo;
    s += fig({ x: 1080, y: 1010, s: 0.9, c: JESUS, t, face: calmo(t, 0.9, { look: [-0.6, 0.15] }) }).tudo;
    s += fig({ x: 1470, y: 1050, s: 0.94, c: POVO(1), t, flip: true, face: { look: [0.7, 0], blink: piscar(t, 1.7), brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.2 } }).tudo;
    const k = E.inOut(prog(t, T.cont, T.mem));
    return out(olhar(s, lerp(930, 1010, k), lerp(600, 580, k), zl(k, 1.02, 1.16)), { vig: 1.1 });
  }

  // ================================================================ 14. a memória: o altar e as sombras dos soldados
  // Sépia. O altar com o fogo e a fumaça, dois galileus de mãos erguidas; a câmera vai para a esquerda e mostra as
  // silhuetas dos soldados romanos chegando com as lanças; os galileus viram a cabeça. Nada de sangue nem de corpos.
  function altar(t, x, y, k) {
    const fl = 1 + 0.1 * Math.sin(t * 17) + 0.07 * Math.sin(t * 7.3);
    let g = `<path d="M -170 0 L -150 -220 L 150 -220 L 170 0 Z" fill="#B8A07E" ${stk(7)}/><path d="M -150 -220 L 150 -220 L 150 -190 L -150 -190 Z" fill="#9C8466" ${stk(5)}/>`;
    [-1, 1].forEach((sd) => { g += `<path d="M ${sd * 150 - 22} -220 L ${sd * 150 - 8} -262 L ${sd * 150 + 8} -220 Z" fill="#B8A07E" ${stk(5)}/>`; });
    g += `<path d="M -120 -150 l 60 0 M 40 -110 l 80 0 M -90 -60 l 70 0" stroke="#8A7458" stroke-width="5" stroke-linecap="round"/>`;
    g += `<rect x="-90" y="-236" width="180" height="20" rx="6" fill="#5A3A22" ${stk(4)}/>`;
    // o fogo
    g += `<path d="M -80 -230 C -90 ${f1(-300 * fl * k)} -30 ${f1(-330 * fl * k)} 0 ${f1(-380 * fl * k)} C 30 ${f1(-320 * fl * k)} 96 ${f1(-300 * fl * k)} 80 -230 Z" fill="#FFB43C" ${stk(5)}/>`;
    g += `<path d="M -40 -232 C -40 ${f1(-280 * fl * k)} -10 ${f1(-290 * fl * k)} 0 ${f1(-320 * fl * k)} C 14 ${f1(-286 * fl * k)} 46 ${f1(-276 * fl * k)} 40 -232 Z" fill="#FFF0A8"/>`;
    let fum = '';
    for (let i = 0; i < 6; i++) { const ph = (t * 0.32 + i / 6) % 1; fum += puff(Math.sin(i * 1.7 + t * 0.6) * 40 + ph * 120, -380 - ph * 520, 40 + ph * 90, (1 - ph) * 0.8, t, i, '#DCD3C6'); }
    return G(x, y, 1, g) + G(x, y, 1, fum) + brilho(x, y - 300, 360, 0.5 * k);
  }
  function scMemoria(t) {
    const t0 = T.mem, tS = pw(14, 'sangue', -0.3), tSac = pw(14, 'sacrifícios', -0.1);
    const pan = E.inOut(prog(t, tS - 0.3, tS + 1.2)), vira = E.inOut(prog(t, tS + 0.4, tS + 0.9));
    let s = muro(-600, -300, 2520, 760, { base: '#D9C2A0', line: '#A98E6C' }, 33, 104) + `<rect x="-600" y="740" width="3120" height="800" fill="#CDB48E"/><line x1="-600" y1="740" x2="2520" y2="740" ${stk(5)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 180}" y1="740" x2="${960 + i * 400}" y2="1400" stroke="#B09670" stroke-width="4"/>`;
    s += altar(t, 1180, 820, 1 + 0.35 * EZ.over(prog(t, tSac, tSac + 0.4)) * (1 - prog(t, tSac + 0.4, tSac + 1.4)));
    // os galileus que ofereciam, de mãos erguidas; viram a cabeça para os soldados
    const g1 = { blink: vira > 0.5 ? 0 : piscar(t, 0.4), look: [lerp(0.6, -0.9, vira), lerp(-0.6, 0, vira)], wide: 0.6 * vira, brow: [[-0.6 * vira, 0.5 * vira], [-0.6 * vira, 0.5 * vira]], curve: -0.3 * vira };
    const desce = vira * 60;
    s += fig({ x: 860, y: 900, s: 0.78, c: POVO(0), t, face: g1, lean: 4 * vira, armL: { to: [-196, -392 + desce], hand: 'open' }, armR: { to: [196, -394 + desce], hand: 'open' } }).tudo;
    s += fig({ x: 1520, y: 910, s: 0.78, c: POVO(1), t, face: { ...g1, look: [lerp(-0.6, -0.9, vira), lerp(-0.6, 0, vira)] }, armL: { to: [-196, -392 + desce], hand: 'open' }, armR: { to: [196, -392 + desce], hand: 'open' } }).tudo;
    // as silhuetas dos soldados entrando pela esquerda, com as lanças
    let sold = '';
    [[0, 0.95, 960], [1, 1.05, 1010], [2, 0.9, 935]].forEach(([i, k, y], j) => {
      const u = prog(t, tS - 0.6 + j * 0.25, tS + 1.6 + j * 0.25), x = lerp(-360 - j * 220, 340 - j * 240, u);
      sold += soldado(x, y, k, i, t, false, { walk: u < 1 ? PI * 4 * u : null });
    });
    s += sil(sold) + `<path d="M -600 1000 L 700 1000 L 1100 1500 L -600 1500 Z" fill="#000" opacity="${r3(0.15 * pan)}"/>`;
    const inner = PL_DEFS + olhar(s, lerp(1180, 700, pan), lerp(560, 600, pan), zl(prog(t, t0, T.cruz), 1.12, 1.0) + 0.05 * pan);
    return memoria(inner, t, t0);
  }

  // ================================================================ 15. "E só ele podia mandar alguém pra cruz"
  // Pilatos de perto, à esquerda; ele estende o braço e a câmera vai até onde ele aponta: uma cruz vazia no monte, longe.
  function scCruz(t) {
    const tm = pw(15, 'mandar', -0.15), tc = pw(15, 'cruz', -0.1);
    let s = `<rect x="-600" y="-500" width="3120" height="1400" fill="url(#jzSkyRed)"/>` + brilho(1500, 520, 600, 0.45);
    s += hills(650, 60, 0.004, 13, '#5A3440', 0, -600, 2520);
    s += `<path d="M 1180 700 Q 1480 540 1780 700 Z" fill="#3A1F2A"/>` + cruzVazia(1480, 590, 0.3 * (0.85 + 0.15 * E.out(prog(t, tc - 0.3, tc + 0.3))), '#1C0E14');
    s += hills(760, 40, 0.005, 17, '#2E1820', 0, -600, 2520) + `<rect x="-600" y="780" width="3120" height="800" fill="#2E1820"/>`;
    const ap = E.inOut(prog(t, tm, tm + 0.45));
    const maoR = kf2(t, [[tm, [110, -170]], [tm + 0.22, [200, -270]], [tm + 0.45, [250, -390], EZ.over]]);
    s += brilho(520, 700, 520, 0.35) + fig({ x: 520, y: 1330, s: 1.85, c: PILATOS, t, noShadow: true, lean: -2 * ap,
      face: duro(t, 0.6, 0.8, { look: [lerp(0.3, 0.95, ap), lerp(0.1, -0.15, ap)] }), tilt: 3 * ap,
      armL: { to: [-118, -170], hand: 'fist' }, armR: { to: maoR, hand: 'point' } }).tudo;
    s += escuro(0.18, '#1A0A10');
    const k = E.inOut(prog(t, tm - 0.1, tc + 0.2));
    return out(olhar(s, lerp(600, 1150, k), lerp(580, 600, k), zl(k, 1.35, 1.12) + 0.04 * prog(t, tc, T.lid)), { vig: 1.4 });
  }

  // ================================================================ 16. os líderes: "Nós não temos o direito" (João 18:31)
  // (a) na praça, os chefes dos sacerdotes falam para cima, para Pilatos no estrado
  const PRIESTS = [[620, 0], [850, 1], [1080, 2], [1310, 3]];
  function scLideres(t) {
    let s = pretorioFora(t, { hora: 'manha' });
    s += fig({ x: 960, y: 622, s: 0.52, c: PILATOS, t, face: duro(t, 0.2, 0.5, { look: [0, 0.6] }), armL: { to: [-118, -176], hand: 'fist' }, armR: { to: [118, -176], hand: 'fist' } }).tudo;
    const ges = Math.sin(t * 5.5) * 12;
    PRIESTS.forEach(([x, i], j) => {
      const fala = j === 1 ? Math.max(0, Math.sin(t * 9)) * 0.5 * prog(t, seg(16), seg(16) + 0.3) : 0;
      s += fig({ x, y: 1090, s: 0.82, c: SACERDOTE(i), t, flip: j > 1, face: { look: [j > 1 ? -0.3 : 0.3, -0.85], blink: piscar(t, j + 0.6), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3, open: fala },
        armR: j === 1 ? { to: [140, -340 + ges], hand: 'point' } : { to: [110, -150], hand: 'mitt' }, armL: { to: [-110, -150], hand: 'mitt' } }).tudo;
    });
    const k = E.inOut(prog(t, T.lid, T.nos));
    return out(olhar(s, 960, lerp(640, 560, k), zl(k, 1.1, 1.0)), { vig: 1.15 });
  }
  // (b) o chefe dos sacerdotes, de perto, diz a frase; a praça desfocada atrás
  function scNos(t) {
    const a = pw(16, 'nós', -0.05), tD = pw(16, 'direito'), tN = pw(16, 'ninguém');
    let s = desfoca(olhar(pretorioFora(t, { hora: 'manha' }), 960, 760, 1.6), 'jzBlur7');
    s += desfoca(fig({ x: 1500, y: 1300, s: 1.5, c: SACERDOTE(2), t, flip: true, face: { look: [0.6, -0.3], blink: piscar(t, 2.2), brow: [[0.4, 0], [0.4, 0]], curve: -0.3 } }).tudo, 'jzBlur3');
    const bate = (tb) => (t < tb ? 0 : Math.exp(-(t - tb) * 6) * Math.sin((t - tb) * 14));
    const maoR = [170, -300 - 40 * prog(t, a, a + 0.3) + 34 * Math.abs(bate(tD)) + 34 * Math.abs(bate(tN))];
    s += fig({ x: 820, y: 1400, s: 2.0, c: SACERDOTE(1), t, noShadow: true, lean: 2,
      face: { look: [0.4, -0.55], blink: piscar(t, 0.8), open: falaEntre(t, a, fim(16)), brow: [[0.6, 0.15], [0.6, 0.15]], curve: -0.35, mw: 24 }, tilt: -3 + 2 * bate(tN),
      armL: { to: [-116, -176], hand: 'mitt' }, armR: { to: maoR, hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.nos, T.so));
    return out(olhar(s, lerp(880, 860, k), 520, zl(k, 1.0, 1.12)), { vig: 1.3 });
  }

  // ================================================================ 17. "aquele julgamento dependia de um homem só"
  // Começa perto de Pilatos no estrado; a câmera afasta e mostra a praça (os sacerdotes, os soldados), e tudo em volta
  // escurece até só ele ficar na luz.
  function soMundo(t) {
    let s = pretorioFora(t, { hora: 'manha', soldados: true, cadeira: true });
    s += fig({ x: 960, y: 622, s: 0.58, c: PILATOS, t, face: duro(t, 0.3, 0.6, { look: [0, 0.35] }), armL: { to: [-112, -180], hand: 'fist' }, armR: { to: [112, -180], hand: 'fist' } }).tudo;
    PRIESTS.forEach(([x, i], j) => { s += fig({ x: x - 40 + j * 30, y: 1010, s: 0.62, c: SACERDOTE(i), t, flip: j > 1, face: { look: [j > 1 ? -0.3 : 0.3, -0.8], blink: piscar(t, j + 1.4), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3 } }).tudo; });
    return s;
  }
  const SO_CAM = (t) => { const k = E.inOut(prog(t, T.so, T.so + 2.6)); return [960, lerp(470, 560, k), zl(k, 2.3, 1.0)]; };
  const soLuz = (t) => E.inOut(prog(t, T.so + 0.9, pw(17, 'só', 0.2)));
  function scSo(t) {
    const [cx, cy, z] = SO_CAM(t), d = soLuz(t);
    const s = soMundo(t) + lupa(960, 480, lerp(520, 230, d), d, { aro: false, escuro: 0.86 });
    return out(olhar(s, cx, cy, z), { vig: 1.2 + 0.5 * d });
  }

  // ================================================================ 18. "Guarda esse detalhe. Ele vai pesar no fim."
  // Congela a praça no instante em que só Pilatos está na luz; a cor sai (sépia) e um anel dourado se desenha em volta
  // dele; em "pesar" o anel bate e a câmera dá um empurrão.
  function scGuarda(t) {
    const tf = T.guarda - 0.02, [cx, cy, z0] = SO_CAM(tf), d = soLuz(tf);
    const base = soMundo(tf) + lupa(960, 480, lerp(520, 230, d), d, { aro: false, escuro: 0.86 });
    const sep = E.inOut(prog(t, T.guarda + 0.1, T.guarda + 0.8)), tD = pw(18, 'detalhe', -0.1), tP = pw(18, 'pesar', -0.05);
    let s = OP(1 - sep, base) + OP(sep, `<g filter="url(#jzSepia)">${base}</g>`);
    // o anel: desenha em "detalhe", bate em "pesar"
    const dr = E.inOut(prog(t, tD, tD + 0.6)), bt = t < tP ? 0 : EZ.snap(prog(t, tP, tP + 0.1)) * (1 - E.inOut(prog(t, tP + 0.1, tP + 0.7)));
    const R = 230 * (1 + 0.08 * bt) * (1 + 0.015 * Math.sin(t * 4));
    if (dr > 0.01) {
      s += brilho(960, 470, R * 1.6, 0.3 * dr + 0.25 * bt);
      s += `<circle cx="960" cy="470" r="${f1(R)}" fill="none" stroke="${OL}" stroke-width="20" pathLength="1" stroke-dasharray="${r3(dr)} 1" transform="rotate(-90 960 470)" opacity="0.7"/>`;
      s += `<circle cx="960" cy="470" r="${f1(R)}" fill="none" stroke="#FFD86A" stroke-width="11" pathLength="1" stroke-dasharray="${r3(dr)} 1" transform="rotate(-90 960 470)"/>`;
      if (bt > 0.01) s += `<circle cx="960" cy="470" r="${f1(R + 70 * E.out(prog(t, tP, tP + 0.6)))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(10 * (1 - prog(t, tP, tP + 0.6)))}" opacity="${r3(1 - prog(t, tP, tP + 0.6))}"/>`;
    }
    const k = E.inOut(prog(t, T.guarda, T.fim));
    const [tx, ty] = tremor(t, tP + 0.05, 9, 0.35);
    return out(olhar(s, cx, lerp(cy, 500, k), lerp(z0, 1.22, k) + 0.05 * bt, tx, ty), { vig: 1.7 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.quem, b: T.gov, f: scQuem, ref: null, cut: true },
    { a: T.gov, b: T.mapa, f: scEstrado, ref: null, cut: true },
    { a: T.mapa, b: T.duro, f: scMapa, ref: [[T.mapa, 'Lucas 3:1']], cut: true },
    { a: T.duro, b: T.cont, f: scDuro, ref: null, cut: true },
    { a: T.cont, b: T.mem, f: scContaram, ref: [[seg(14), 'Lucas 13:1']], cut: true },
    { a: T.mem, b: T.cruz, f: scMemoria, ref: null, cut: true },
    { a: T.cruz, b: T.lid, f: scCruz, ref: null, cut: true },
    { a: T.lid, b: T.nos, f: scLideres, ref: [[seg(16), 'João 18:31']], cut: true },
    { a: T.nos, b: T.so, f: scNos, ref: null, cut: true },
    { a: T.so, b: T.guarda, f: scSo, ref: null, cut: true },
    { a: T.guarda, b: T.fim, f: scGuarda, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const som = [
    [T.quem + 0.05, 'passos_b', 0.4, 1.35], [T.quem + 0.8, 'riser', 0.25], [T.olha, 'pano', 0.3],
    [T.gov - 0.05, 'whoosh2', 0.3], [T.gov, 'trompa_a', 0.28], [T.gov, 'brisa', 0.25, T.mapa - T.gov],
    [T.mapa, 'pergaminho', 0.45], [pw(12, 'romano', 0.25), 'carimbo', 0.4], [pw(12, 'judeia', -0.25), 'toque', 0.35],
    [T.duro, 'whoosh2', 0.35], [pw(13, 'mole', -0.05), 'baque', 0.5],
    [T.cont, 'brisa', 0.3, T.mem - T.cont], [T.cont, 'passaros', 0.22, T.mem - T.cont],
    [T.mem, 'projetor', 0.3], [T.mem, 'fogo', 0.35, T.cruz - T.mem], [pw(14, 'sangue', -0.4), 'passos_b', 0.4, 1.8], [pw(14, 'sangue', 0.3), 'coracao', 0.35],
    [pw(14, 'sacrifícios', -0.1), 'fogo_cai', 0.35],
    [T.cruz, 'vento_a', 0.35, T.lid - T.cruz], [pw(15, 'mandar', -0.15), 'pano', 0.4], [pw(15, 'cruz', -0.1), 'sino_grave', 0.45],
    [T.lid, 'multidao', 0.15, T.nos - T.lid],
    [T.nos, 'whoosh2', 0.3], [pw(16, 'direito'), 'baque', 0.3], [pw(16, 'ninguém'), 'baque', 0.4],
    [T.so, 'whoosh2', 0.35], [T.so + 0.9, 'riser', 0.3], [pw(17, 'só', 0.05), 'sino_grave', 0.5],
    [T.guarda + 0.1, 'sugada', 0.35], [pw(18, 'detalhe', -0.1), 'tinido_a', 0.4], [pw(18, 'pesar', -0.05), 'baque', 0.6], [pw(18, 'pesar', -0.05), 'marca', 0.4],
  ];
  return { cenas, som };
})();
