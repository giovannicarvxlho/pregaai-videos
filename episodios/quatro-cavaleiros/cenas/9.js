// Bloco 9: o quinto selo (parte 9 do roteiro, Ap 6:9-11), de LIMITES[8] a LIMITES[9].
// O cartão do 5º selo; o vazio (a névoa onde estaria um cavalo, e nada sai); o altar de ouro sobre um estrado e, debaixo
// dele, as almas, pálidas, na luz azulada, olhando para cima (sem ferida nenhuma); elas levantam os braços e a câmera
// sobe do grupo até a luz do trono; hoje, alguém sentado na beira da cama, de noite, de cabeça baixa; de volta ao altar,
// a luz calma desce sobre elas (sem gesto de bronca); as vestes ficam brancas uma a uma e elas se sentam para esperar;
// o altar de perto, com a luz.
const BLOCO_9 = (() => {
  const L = (j) => PARTS[8] + j;
  const T0 = LIMITES[8], T1 = LIMITES[9];
  const T = {
    cavalo: pw(L(0), 'cavalo'), nenhum: pw(L(0), 'nenhum'),
    debaixo: pw(L(1), 'debaixo'), altar: pw(L(1), 'altar'), almas: pw(L(1), 'almas'), mortos: pw(L(1), 'mortos'), deus: pw(L(1), 'deus'),
    clamam: pw(L(2), 'clamam'), ate: pw(L(2), 'até'), soberano: pw(L(2), 'soberano'), esperaras: pw(L(2), 'esperarás'),
    julgar: pw(L(2), 'julgar'), vingar: pw(L(2), 'vingar'),
    ate3: pw(L(3), 'até'), pergunta: pw(L(3), 'pergunta'), gente: pw(L(3), 'gente'),
    repreendido: pw(L(4), 'repreendido'),
    veste: pw(L(5), 'veste'), branca: pw(L(5), 'branca'), e5: pw(L(5), 'e'), esperar: pw(L(5), 'esperar'),
    guarda: pw(L(6), 'guarda'), quando6: pw(L(6), 'quando'),
  };
  const C = [T0, T.cavalo, at(L(1)), T.almas, at(L(2)), T.ate, T.esperaras, at(L(3)), at(L(4)), at(L(5)), T.e5, at(L(6)), T1];

  // ---------------------------------------------------------------- o lugar: o altar sobre o estrado, e debaixo dele
  const DY = 470, FL = 960; // topo do estrado (onde o altar assenta) e o chão
  function ceu(t, o = {}) {
    return ceuApoc(t, { cor: o.cor || '#3A4A7A', nevoa: 0.6, seed: 95, estrelas: 0.7, luz: o.luz || [960, 260, 820, 0.3] });
  }
  // o estrado de pedra dourada com o vão embaixo (onde estão as almas); a luz azulada lá dentro
  function estrado(t, azul = 1) {
    let s = `<rect x="470" y="${DY + 40}" width="980" height="${FL - DY}" fill="#161A2E"/>`;
    s += `<path d="M -700 ${FL - 120} L 2600 ${FL - 120} L 2600 1700 L -700 1700 Z" fill="#1E2034"/><path d="M -700 ${FL - 120} L 2600 ${FL - 120}" stroke="#4A4E70" stroke-width="4" opacity="0.6"/>`;
    if (azul > 0.01) s += `<g style="mix-blend-mode:screen" filter="url(#qcBlur)"><ellipse cx="960" cy="${f1(DY + 270 + 6 * Math.sin(t * 0.8))}" rx="520" ry="250" fill="#6F92E0" opacity="${r3(0.34 * azul)}"/><ellipse cx="960" cy="${DY + 140}" rx="380" ry="120" fill="#A8C2F4" opacity="${r3(0.2 * azul)}"/></g>`;
    return s;
  }
  // as colunas e a laje por cima (desenhadas depois das almas, que ficam no vão)
  function laje() {
    let s = [440, 1420].map((x) => `<rect x="${x}" y="${DY + 30}" width="60" height="${FL - DY - 30}" fill="#A88A4E" ${stk(6)}/><rect x="${x + 8}" y="${DY + 40}" width="12" height="${FL - DY - 50}" fill="#C9A45A" opacity="0.6"/>`).join('');
    s += `<path d="M 410 ${DY} L 1510 ${DY} L 1530 ${DY + 46} L 390 ${DY + 46} Z" fill="#C9A45A" ${stk(7)}/><path d="M 420 ${DY + 14} L 1500 ${DY + 14}" stroke="#E8C66A" stroke-width="5" opacity="0.7"/>`;
    return s;
  }

  // ---------------------------------------------------------------- as almas
  // pálidas e azuladas (vestes cinza-azuladas) e, depois de "veste branca", com a veste branca
  const BRANCO = '#F4F0E6';
  function alma(i, br) {
    const b = i % 2 ? MULHER(i) : POVO(i), robe = mix(b.robe, '#AEB8D2', 0.55);
    return { ...b, robe: mix(robe, BRANCO, br), cloth: mix(b.cloth, '#D4DAE8', 0.35), skin: mix(b.skin, '#D8DCEA', 0.22), sash: b.sash ? mix(mix(b.sash, '#AEB8D2', 0.5), '#E8E2D2', br) : null, blush: 0 };
  }
  const FX = [690, 870, 1050, 1230], FY = FL - 20, FS = 0.6; // a fileira da frente (fig)
  const BXs = [600, 780, 960, 1140, 1320], BY = FL - 150, BSc = 0.5; // a de trás (figP)
  const REST = [-108, -128], MID = [-222, -282], UP = [-196, -428];
  // o: up (i) => 0 a 1 (braços), branco (i) => 0 a 1, senta (i) => 0 a 1, olhar [x, y], sorriso
  function almas(t, o = {}) {
    const up = o.up || (() => 0), wb = o.branco || (() => 0), sn = o.senta || (() => 0);
    let s = '';
    BXs.forEach((x, j) => {
      const i = 10 + j, k = sn(i), ys = BY + 70 * BSc * k;
      const id = 'qc9c' + (UID++);
      const g = figP(x, ys, BSc, alma(i, wb(i)), t, { bracos: up(i) * (0.92 + 0.08 * Math.sin(t * 3 + j)), olhar: (j - 2) * -0.2, bob: Math.sin(t * 1.4 + j) * 2 });
      s += k > 0.01 ? `<clipPath id="${id}"><rect x="-500" y="-1500" width="3000" height="${f1(1500 + BY + 2)}"/></clipPath><g clip-path="url(#${id})">${g}</g>` : g;
    });
    FX.forEach((x, i) => {
      const u = up(i), k = sn(i);
      const pose = (a) => (u < 0.5 ? L2(a ? [-REST[0], REST[1]] : REST, a ? [-MID[0], MID[1]] : MID, u * 2) : L2(a ? [-MID[0], MID[1]] : MID, a ? [-UP[0], UP[1]] : UP, u * 2 - 1));
      const sway = Math.sin(t * 2.2 + i) * 8 * u;
      const lk = o.olhar || [0, -0.85];
      const fo = { x, y: FY, s: FS, c: alma(i, wb(i)), t, bob: Math.sin(t * 1.5 + i) * 2, flip: i % 2 === 1,
        face: { look: [lk[0] * (i % 2 ? -1 : 1), lk[1]], lid: 0.05, curve: o.sorriso ?? 0, blink: piscar(t, i + 2) },
        hy: -6 * u,
        armL: { to: [pose(0)[0] - sway, pose(0)[1]], hand: 'mitt', front: u > 0.3 },
        armR: { to: [pose(1)[0] + sway, pose(1)[1]], hand: 'mitt', front: u > 0.3 } };
      s += k > 0.01 ? sentado({ ...fo, y: FY, k }).tudo : fig(fo).tudo;
    });
    return s;
  }
  // tudo junto: céu, o trono (luz, bem no alto), o altar no estrado, as almas no vão; o.raios: a luz calma que desce
  function mundo(t, o = {}) {
    let s = estrado(t, o.azul ?? 1) + OP(o.almaOp ?? 1, almas(t, o)) + laje() + altarOuro(960, DY, 1.0, t, { brasa: o.brasa ?? 0.5 });
    if ((o.raios || 0) > 0.01) s += raiosLuz(t, 960, DY + 40, o.raios, 0.9, 9, 700);
    return s;
  }
  const subir = (t, ta, d = 0.7) => kf(t, [[ta, 0], [ta + d * 0.5, 0.5], [ta + d, 1]]);

  // ---------------------------------------------------------------- j0. "O quinto selo não traz cavalo nenhum."
  // O cartão do 5º selo (o selo racha logo no começo da frase).
  const scSelo = (t) => seloCartao(t, T0 - 0.1, 5, 'O ALTAR');
  // O vazio: o horizonte escuro, a névoa e, no meio dela, o vulto apagado de um cavalo que se desfaz; nada sai.
  function scVazio(t) {
    const t0 = C[1];
    let s = ceuApoc(t, { cor: '#4A3A62', nevoa: 0.6, seed: 77, luz: [960, 690, 520, 0.35] });
    s += `<path d="M -700 764 C 200 738 1500 742 2600 768 L 2600 1600 L -700 1600 Z" fill="#120E18"/>`;
    const some = E.inOut(prog(t, T.nenhum - 0.6, T.nenhum + 0.4));
    if (some < 0.99) s += OP(0.3 * (1 - some), `<g filter="url(#njBlur)">${cavaleiro({ x: 960, y: 790, s: 0.7, t, cor: 'branco', galope: null, sil: 1, cav: 0 })}</g>`);
    const r = rng(41);
    let nv = '';
    for (let i = 0; i < 10; i++) { const x = ((r() * 2600 + (t - t0) * (40 + r() * 50)) % 2800) - 400; nv += `<ellipse cx="${f1(x)}" cy="${f1(700 + (r() - 0.5) * 180)}" rx="${f1(260 + r() * 260)}" ry="${f1(50 + r() * 50)}" fill="#B8B0CC" opacity="0.42"/>`; }
    s += `<g filter="url(#qcBlur)" opacity="${r3(0.55 + 0.3 * some)}">${nv}</g>`;
    const z = 1.0 + 0.12 * E.inOut(prog(t, t0, C[2]));
    return QC(olhar(s, 960, 600, z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- j1. "João vê, debaixo do altar, as almas..."
  // Do altar (a brasa acesa) a câmera desce até o vão debaixo dele, onde estão as almas.
  function scAltar(t) {
    const t0 = C[2], p = E.inOut(prog(t, t0 + 0.1, T.debaixo + 0.25)), q = E.inOut(prog(t, T.debaixo + 0.25, C[3]));
    const s = ceu(t) + mundo(t, { brasa: 0.6, almaOp: E.inOut(prog(t, T.debaixo, T.altar + 0.2)), azul: 0.3 + 0.7 * p });
    return QC(olhar(s, 960, lerp(300, 590, p), lerp(1.3, 1.0, p) + 0.06 * q), { vig: 1.25 });
  }
  // As almas de perto, olhando para cima; a câmera empurra devagar.
  function scAlmas(t) {
    const t0 = C[3], p = E.inOut(prog(t, t0, C[4]));
    const s = ceu(t) + mundo(t, { brasa: 0.4 });
    return QC(olhar(s, lerp(930, 990, p), 675, lerp(1.32, 1.45, p)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- j2. Elas clamam: "Até quando, ó Soberano..."
  const UPT = (i) => T.clamam - 0.2 + (i < 10 ? i * 0.12 : 0.06 + (i - 10) * 0.1);
  const upClamam = (t) => (i) => subir(t, UPT(i), 0.75);
  function scClamam(t) {
    const t0 = C[4], [tx, ty] = tremor(t, T.clamam + 0.1, 4, 0.3);
    const s = ceu(t) + mundo(t, { up: upClamam(t), brasa: 0.5 });
    const z = lerp(1.18, 1.28, E.inOut(prog(t, t0, C[5])));
    return QC(olhar(s, 960, 640, z, tx, ty), { vig: 1.25 });
  }
  // A câmera sobe do grupo, passa pelo altar e chega à luz do trono (só luz). O céu fica atrás, com paralaxe.
  function scSobe(t) {
    const t0 = C[5], p = E.inOut(prog(t, t0 + 0.1, T.soberano + 0.9));
    const cy = lerp(640, -620, p), z = lerp(1.2, 0.95, p);
    let fore = mundo(t, { up: upClamam(t), brasa: 0.6 }) + tronoLuz(960, -700, 0.78, t, { mar: 0, luz: 0.4 + 0.6 * p });
    const fundo = `<g transform="translate(0 ${f1((640 - cy) * 0.12)})">${ceu(t, { luz: [960, 200, 900, 0.25 + 0.25 * p] })}</g>`;
    return QC(fundo + olhar(fore, 960, cy, z), { vig: 1.25 });
  }
  // As almas da frente de perto, de braços erguidos e a luz de cima no rosto; câmera lenta.
  function scVingar(t) {
    const t0 = C[6], p = E.inOut(prog(t, t0, C[7]));
    let s = ceu(t) + mundo(t, { up: upClamam(t), brasa: 0.5 });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 540, 520, 0.28 + 0.06 * Math.sin(t * 2), 'jzGlowW')}</g>`;
    return QC(olhar(s, lerp(900, 1000, p), 680, lerp(1.7, 1.82, p)), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- j3. "Até quando. A pergunta que muita gente ainda faz."
  // Hoje: alguém sentado na beira da cama, de noite, de cabeça baixa; a lua na janela; a câmera se aproxima.
  const SEAT = 780, CHAO = 970;
  function quarto(t) {
    let s = rect(-600, -500, 3120, 1500, '#232A44') + rect(-600, 900, 3120, 800, '#2A2434') + `<line x1="-600" y1="900" x2="2520" y2="900" ${stk(6)}/>`;
    s += `<rect x="1300" y="150" width="400" height="400" rx="10" fill="#121A36" ${stk(7)}/>` + luaCheia(1500, 280, 46) + `<line x1="1500" y1="150" x2="1500" y2="550" ${stk(6)}/><line x1="1300" y1="350" x2="1700" y2="350" ${stk(6)}/>`;
    s += `<path d="M 1300 550 L 1700 550 L 1500 900 L 1060 900 Z" fill="#9FB4E8" opacity="0.08"/>`;
    // a cama, de lado: cabeceira à esquerda, colchão, coberta
    s += `<rect x="300" y="560" width="70" height="380" rx="12" fill="#4A3A34" ${stk(6)}/><rect x="340" y="${SEAT - 70}" width="1000" height="100" rx="18" fill="#C8C2D4" ${stk(6)}/>`;
    s += `<path d="M 700 ${SEAT - 74} L 1340 ${SEAT - 74} Q 1352 ${SEAT - 20} 1340 ${SEAT + 36} L 700 ${SEAT + 36} Z" fill="#4A5A8A" ${stk(6)}/><rect x="380" y="${SEAT - 120}" width="220" height="70" rx="30" fill="#E2DCEA" ${stk(5)}/>`;
    s += `<rect x="340" y="${SEAT + 30}" width="1000" height="50" fill="#5A463C" ${stk(6)}/>` + [360, 1300].map((x) => rect(x, SEAT + 78, 26, CHAO - SEAT - 70, '#3A2A22', stk(4))).join('');
    return s + tinta('#2A3A7A', 0.25);
  }
  function sentadoCama(t, x, s) {
    const id = 'qc9h' + (UID++);
    const F = fig({ x, y: SEAT + 140 * s, s, c: HOJE, t, noShadow: true, bob: Math.sin(t * 1.1) * 1.5, hy: 28,
      face: { look: [0.05, 1], lid: 0.55, curve: -0.3, blink: piscar(t, 3) },
      armL: { to: [-34, -150], hand: 'mitt', front: true }, armR: { to: [34, -150], hand: 'mitt', front: true } });
    const clip = `<clipPath id="${id}"><rect x="-500" y="-1500" width="3000" height="${f1(1500 + SEAT + 4)}"/></clipPath>`;
    const pernas = [-1, 1].map((sd) => `<rect x="${f1(x + sd * 50 * s - 30 * s)}" y="${SEAT}" width="${f1(60 * s)}" height="${CHAO - SEAT - 10}" rx="${f1(18 * s)}" fill="#2E3E5E" ${stk(6)}/>` +
      `<ellipse cx="${f1(x + sd * 50 * s)}" cy="${SEAT + 6}" rx="${f1(44 * s)}" ry="${f1(30 * s)}" fill="#34466A" ${stk(6)}/><ellipse cx="${f1(x + sd * 56 * s)}" cy="${CHAO - 8}" rx="${f1(44 * s)}" ry="${f1(20 * s)}" fill="${HOJE.shoe}" ${stk(5)}/>`).join('');
    return clip + `<g clip-path="url(#${id})">${F.tras}${F.corpo}${F.ombros}</g>` + F.cabeca + pernas + F.bracoL + F.bracoR;
  }
  function scHoje(t) {
    const t0 = C[7], p = E.inOut(prog(t, t0, C[8]));
    const s = quarto(t) + sentadoCama(t, 900, 1.0);
    return QC(olhar(s, lerp(1020, 930, p), lerp(560, 600, p), lerp(1.0, 1.25, p)), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- j4. "Ninguém é repreendido por perguntar."
  // De volta ao altar: a luz calma desce sobre elas; os braços descem devagar; nenhum gesto de bronca.
  const desce = (t) => (i) => 1 - subir(t, T.repreendido - 0.1 + (i < 10 ? i * 0.1 : 0.05 + (i - 10) * 0.08), 1.1);
  function scLuz(t) {
    const t0 = C[8], rz = E.out(prog(t, t0 + 0.05, t0 + 1.1));
    const s = ceu(t, { luz: [960, 300, 900, 0.3 + 0.2 * rz] }) + mundo(t, { up: desce(t), raios: rz, olhar: [0, -0.7], sorriso: 0.15 * rz, brasa: 0.5 });
    return QC(olhar(s, 960, 610, lerp(1.32, 1.16, E.inOut(prog(t, t0, C[9])))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j5. "Cada um recebe uma veste branca. E ouve..."
  // As vestes ficam brancas uma a uma (da esquerda para a direita, a frente e a de trás alternando); a câmera empurra.
  const ORDEM = [0, 10, 1, 11, 12, 2, 13, 3, 14];
  const TB = (i) => T.veste - 0.05 + ORDEM.indexOf(i) * 0.1;
  const branco = (t) => (i) => E.inOut(prog(t, TB(i), TB(i) + 0.4));
  function scVestes(t) {
    const t0 = C[9];
    const s = ceu(t) + mundo(t, { branco: branco(t), raios: 0.85, olhar: [0, -0.4], sorriso: 0.2, brasa: 0.5 });
    return QC(olhar(s, 960, 660, lerp(1.25, 1.42, E.inOut(prog(t, t0, C[10])))), { vig: 1.2 });
  }
  // Mais aberto: de veste branca, elas se sentam para esperar; a câmera recua devagar.
  const senta = (t) => (i) => E.inOut(prog(t, T.esperar - 0.55 + (i < 10 ? i * 0.1 : 0.05 + (i - 10) * 0.08), T.esperar + 0.25 + (i < 10 ? i * 0.1 : 0.05 + (i - 10) * 0.08)));
  function scEsperam(t) {
    const t0 = C[10];
    const s = ceu(t) + mundo(t, { branco: () => 1, senta: senta(t), raios: 0.7, olhar: [0, -0.3], sorriso: 0.2, brasa: 0.5 });
    return QC(olhar(s, 960, lerp(640, 660, E.inOut(prog(t, t0, C[11]))), lerp(1.14, 1.04, E.inOut(prog(t, t0, C[11])))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j6. "Guarda esse 'até quando'."
  // O altar de perto, com a brasa acesa; a luz pulsa em "quando"; câmera lenta subindo.
  function scGuarda(t) {
    const t0 = C[11], p = E.inOut(prog(t, t0, C[12])), b = pulso(t, T.quando6, 0.9);
    let s = ceu(t, { luz: [960, 300, 900, 0.35] }) + mundo(t, { branco: () => 1, senta: () => 1, raios: 0.5, olhar: [0, -0.3], sorriso: 0.2, brasa: 0.7 + 0.3 * b });
    s += `<g style="mix-blend-mode:screen">${brilho(960, DY - 320, 340, 0.5 + 0.3 * b, 'jzGlowW')}</g>`;
    return QC(olhar(s, 960, lerp(340, 290, p), lerp(1.6, 1.75, p)), { vig: 1.4 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:9']], cut: true },
    { a: C[1], b: C[2], f: scVazio, ref: null, cut: true },
    { a: C[2], b: C[3], f: scAltar, ref: null, cut: true },
    { a: C[3], b: C[4], f: scAlmas, ref: null, cut: true },
    { a: C[4], b: C[5], f: scClamam, ref: [[seg(L(2)), 'Apocalipse 6:10']], cut: true },
    { a: C[5], b: C[6], f: scSobe, ref: null, cut: true },
    { a: C[6], b: C[7], f: scVingar, ref: null, cut: true },
    { a: C[7], b: C[8], f: scHoje, ref: null, cut: true },
    { a: C[8], b: C[9], f: scLuz, ref: [[seg(L(4)), 'Apocalipse 6:11']], cut: true },
    { a: C[9], b: C[10], f: scVestes, ref: null, cut: true },
    { a: C[10], b: C[11], f: scEsperam, ref: null, cut: true },
    { a: C[11], b: C[12], f: scGuarda, ref: null, cut: true },
  ];
  const som = [
    // j0: o cartão e o vazio
    [T0 + 0.2, 'carimbo', 0.45], [T0 + 0.55, 'tambor', 0.35],
    [C[1] - 0.05, 'whoosh2', 0.28], [C[1], 'vento_a', 0.25, C[2] - C[1] + 0.3], [T.nenhum - 0.5, 'sugada', 0.3],
    // j1: o altar e as almas
    [C[2] - 0.05, 'whoosh2', 0.28], [C[2], 'brasas', 0.22, C[4] - C[2]], [T.almas - 0.05, 'brisa', 0.25],
    // j2: o clamor (baixo), a subida até a luz, de perto
    [T.clamam - 0.1, 'clamor', 0.3], [C[5] - 0.1, 'riser', 0.28], [T.soberano + 0.3, 'ceu_abre', 0.32],
    [C[6] - 0.05, 'whoosh2', 0.22], [T.julgar, 'tambor', 0.25],
    // j3: o quarto de noite
    [C[7] - 0.05, 'whoosh2', 0.22], [C[7], 'grilos', 0.25, C[8] - C[7]],
    // j4 a j6: a luz calma, as vestes, a espera, o altar
    [C[8] + 0.05, 'brisa', 0.3], [T.veste - 0.05, 'pano', 0.3], [T.branca + 0.2, 'pano', 0.25],
    [T.esperar - 0.5, 'pano', 0.28], [C[11], 'brasas', 0.25, C[12] - C[11]], [T.guarda + 0.05, 'sino_grave', 0.38],
  ];
  return { cenas, som };
})();
