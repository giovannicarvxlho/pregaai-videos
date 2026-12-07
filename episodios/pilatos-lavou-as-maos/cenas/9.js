// Bloco 9: a 5ª tentativa, "levem vocês" (frases 71 a 80; João 19:6-11).
// Planos: o cartão da 5ª tentativa; Pilatos no estrado dispensando o caso com as mãos ("Levem-no vocês"); de trás dos
// sacerdotes, ele pequeno negando com a cabeça; um sacerdote se adianta, solene; ele fala da lei e os outros concordam;
// em "Filho de Deus", corte para Pilatos; o rosto dele com medo (suor, o coração, o fundo escurecendo); a sala de
// dentro, mais escura, Pilatos entra e pergunta "De onde você vem?"; Jesus em silêncio na luz da janela; Pilatos chega
// perto e fala de cima ("Não sabe que eu tenho autoridade?"); Jesus responde calmo e, em "de cima", a câmera sobe até a
// janela e a luz; Pilatos de perto; "Não tinha.": plano bem aberto, Pilatos pequeno no meio da sala grande.
const BLOCO_9 = (() => {
  const T0 = LIMITES[8], T1 = LIMITES[9];
  const V = olhar;
  const JC = JESUS_PURPURA; // Jesus de coroa e capa
  const calmo = (t, seed, o = {}) => ({ look: [0, 0.45], lid: 0.25, curve: 0, blink: piscar(t, seed), brow: [[-0.15, 0.1], [-0.15, 0.1]], espinhos: true, ...o });
  const somaTremor = (...l) => l.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);

  // ---------------------------------------------------------------- 71. o cartão e "Levem-no vocês"
  const T71 = { levem: pw(71, 'levemno'), corte: pw(71, 'levemno') - 0.3, cruc: pw(71, 'crucifiquemno'), quanto: pw(71, 'quanto') - 0.2, nao: pw(71, 'não') };
  const scTentativa = (t) => tentativa(t, T0, 5, 'LEVEM VOCÊS');
  // Pilatos no estrado, de perto: junta as mãos na frente do peito e as joga para fora e para baixo, dispensando o caso
  function scLevem(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.12"/>`;
    const L = [-44, -232], R = [48, -230], fora = [[-232, -196], [236, -192]];
    const mL = kf2(t, [[T71.corte, [-100, -150]], [T71.levem - 0.05, L], [T71.levem + 0.25, fora[0], EZ.over], [T71.cruc, fora[0]], [T71.cruc + 0.3, [-220, -170]]]);
    const mR = kf2(t, [[T71.corte, [104, -150]], [T71.levem - 0.02, R], [T71.levem + 0.28, fora[1], EZ.over], [T71.cruc, fora[1]], [T71.cruc + 0.3, [224, -166]]]);
    const vai = EZ.over(prog(t, T71.levem - 0.05, T71.levem + 0.3));
    s += fig({ x: 960, y: PRET.ESTRADO, s: 0.7, c: PILATOS, t, lean: 0, tilt: -3 * vai + Math.sin(t * 3) * 1.2, hy: -4 * vai,
      face: { look: [0.1, 0.6], open: falaEntre(t, T71.levem, fim(71)), blink: piscar(t, 0.4), brow: [[0.55, 0.15], [0.55, 0.15]], curve: -0.4, mw: 22 },
      armL: { to: mL, hand: 'open' }, armR: { to: mR, hand: 'open' } }).tudo;
    const soco = t < T71.levem ? 0 : 0.1 * EZ.snap(prog(t, T71.levem, T71.levem + 0.12)) * (1 - 0.5 * prog(t, T71.levem + 0.12, T71.levem + 0.8));
    const z = 1.6 + soco + 0.05 * prog(t, T71.corte, T71.quanto);
    return out(V(s, 960, 430, z), { vig: 1.1 });
  }
  // de trás dos sacerdotes (as cabeças grandes e escuras na frente): Pilatos lá no estrado nega com a cabeça
  function scQuanto(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true });
    const nega = Math.sin((t - T71.quanto) * 7) * 7 * clamp(prog(t, T71.nao - 0.1, T71.nao + 0.2)) * (1 - prog(t, fim(71) - 0.2, fim(71) + 0.3));
    s += fig({ x: 960, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, tilt: nega, hx: nega * 0.8,
      face: { look: [0, 0.65], open: falaEntre(t, T71.quanto + 0.2, fim(71)), blink: piscar(t, 0.4), brow: [[-0.2, 0.35], [-0.2, 0.35]], curve: -0.35 },
      armL: { to: [-150, -150], hand: 'open' }, armR: { to: [154, -146], hand: 'open' } }).tudo;
    // os sacerdotes de costas para a câmera, grandes e escuros, nos dois lados
    s += figP(330, 1120, 2.3, SACERDOTE(0), t, { sil: '#2A1E22' }) + figP(1620, 1140, 2.4, SACERDOTE(2), t, { flip: true, sil: '#2A1E22' });
    const p = E.inOut(prog(t, T71.quanto, at(72)));
    return out(V(s, lerp(900, 1000, p), 520, lerp(1.3, 1.4, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 72-73. o sacerdote se adianta e fala da lei
  const T73 = { filho: pw(73, 'filho') - 0.15 };
  function fundoSacerdotes(t, blur = true) {
    const s = pretorioFora(t, { hora: 'meiodia' }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.2"/>`;
    return blur ? `<g filter="url(#jzBlur7)">${s}</g>` : s;
  }
  function scAdianta(t) {
    let s = fundoSacerdotes(t);
    const vem = E.inOut(prog(t, at(72) + 0.1, at(72) + 1.6));
    // os outros, atrás, parados
    [[620, 0], [1320, 2], [1540, 3]].forEach(([x, i]) => { s += fig({ x, y: 1180, s: 1.0, c: SACERDOTE(i), t, flip: x > 960, face: { look: [x > 960 ? 0.3 : -0.3, 0.2], blink: piscar(t, i), brow: [[0.4, 0.15], [0.4, 0.15]], curve: -0.3 }, armL: { to: [-18, -186], hand: 'fist', front: true }, armR: { to: [22, -192], hand: 'fist', front: true } }).tudo; });
    // ele vem para a frente, devagar e solene
    s += fig({ x: lerp(1060, 940, vem), y: lerp(1220, 1430, vem), s: lerp(1.1, 1.55, vem), c: SACERDOTE(1), t, walk: vem > 0.02 && vem < 0.97 ? t * 6 : null, lean: -1.5 * vem,
      face: { look: [0, 0.15], lid: 0.35, blink: piscar(t, 0.8), brow: [[0.45, 0.05], [0.45, 0.05]], curve: -0.25, mw: 22 },
      armL: { to: [-30, -196], hand: 'fist', front: true }, armR: { to: [34, -200], hand: 'fist', front: true } }).tudo;
    const z = 1.0 + 0.12 * E.inOut(prog(t, at(72), at(73)));
    return out(V(s, 960, 640, z), { vig: 1.25 });
  }
  function scLei(t) {
    let s = fundoSacerdotes(t);
    // os outros concordam com a cabeça
    [[560, 0], [1360, 2], [1600, 3]].forEach(([x, i]) => {
      const sim = Math.max(0, Math.sin((t - at(73)) * 5 + i)) * 5 * clamp(prog(t, pw(73, 'lei') - 0.2, pw(73, 'lei') + 0.3));
      s += fig({ x, y: 1240, s: 1.08, c: SACERDOTE(i), t, flip: x > 960, hy: sim, tilt: (x > 960 ? -1 : 1) * 2, face: { look: [x > 960 ? 0.5 : -0.5, 0.3], blink: piscar(t, i * 0.7), brow: [[0.45, 0.15], [0.45, 0.15]], curve: -0.35 }, armL: { to: [-18, -186], hand: 'fist', front: true }, armR: { to: [22, -192], hand: 'fist', front: true } }).tudo;
    });
    // ele fala, com a mão aberta para fora e para cima em "lei" (a lei de vocês) e o punho em "morrer"
    const mR = kf2(t, [[at(73), [34, -200]], [pw(73, 'lei') - 0.1, [150, -240], EZ.over], [pw(73, 'deve'), [150, -240]], [pw(73, 'morrer'), [130, -200], EZ.snap], [pw(73, 'porque'), [128, -206]]]);
    s += fig({ x: 940, y: 1440, s: 1.55, c: SACERDOTE(1), t, tilt: Math.sin(t * 2.4) * 1.5,
      face: { look: [0.05, 0.1], lid: 0.2, open: bocaDe(t, 73), blink: piscar(t, 0.8), brow: [[0.6, 0.05], [0.6, 0.05]], curve: -0.3, mw: 22 },
      armL: { to: [-30, -196], hand: 'fist', front: true }, armR: { to: mR, hand: mR[1] < -225 ? 'open' : 'fist' } }).tudo;
    const z = 1.12 + 0.12 * E.inOut(prog(t, at(73), T73.filho));
    return out(V(s, 960, 660, z), { vig: 1.25 });
  }
  // "Filho de Deus": corte para Pilatos no estrado; os olhos se arregalam
  function scOuviu(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.15"/>`;
    const k = E.out(prog(t, T73.filho + 0.25, T73.filho + 0.7));
    s += fig({ x: 960, y: PRET.ESTRADO, s: 0.7, c: PILATOS, t, hy: 3 * k,
      face: { look: [0, 0.55], wide: 0.5 * k, blink: k > 0.2 ? 0 : piscar(t, 0.4), brow: [[-0.6 * k, 0.3 + 0.5 * k], [-0.6 * k, 0.3 + 0.5 * k]], curve: -0.4, mw: lerp(24, 18, k) },
      armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    const z = 1.5 + 0.18 * EZ.snap(prog(t, T73.filho + 0.2, T73.filho + 0.4));
    return out(V(s, 960, 400, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 74. "Pilatos ficou ainda mais amedrontado."
  // O rosto dele de perto, olhos arregalados, suor; o coração bate (a câmera pulsa junto), o fundo escurece e a câmera
  // aproxima.
  const BATE = [at(74) + 0.15, at(74) + 1.25, at(74) + 2.3, at(74) + 3.25];
  function scMedo(t) {
    const esc = E.inOut(prog(t, at(74), at(75)));
    let s = `<g filter="url(#jzBlur7)">${pretorioFora(t, { hora: 'meiodia' })}</g><rect x="-800" y="-600" width="3520" height="2400" fill="#140C12" opacity="${r3(0.2 + 0.55 * esc)}"/>`;
    s += brilho(960, 520, 700, 0.18);
    const pulso = BATE.reduce((a, b) => a + (t >= b ? Math.max(0, 1 - (t - b) / 0.25) : 0), 0);
    s += fig({ x: 960, y: 1330, s: 1.85, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 2.5) * 2, tilt: Math.sin(t * 1.3) * 2,
      face: { look: [Math.sin(t * 1.7) * 0.5, 0.15], wide: 0.6, blink: 0, sweat: true, brow: [[-0.8, 0.7], [-0.8, 0.7]], curve: -0.6, mw: 20, open: 0.08 },
      armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    s += `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A0A10" opacity="${r3(0.12 * pulso)}"/>`;
    const z = lerp(1.0, 1.26, esc) + 0.025 * pulso;
    return out(V(s, 960, 560, z), { vig: 1.3 + 0.6 * esc });
  }

  // ---------------------------------------------------------------- 75-78. dentro da sala, mais escura
  // salaJulgamento com o piso de pedra e mais colunas (para o plano aberto do fim), mais escura que no bloco 4
  function sala(t, esc = 0.32) {
    let s = salaJulgamento(t);
    s += rect(-800, 1000, 3520, 1000, '#5A463A') + `<line x1="-800" y1="1000" x2="2720" y2="1000" ${stk(6)}/>`;
    for (let i = -9; i <= 9; i++) s += `<line x1="${960 + i * 200}" y1="1000" x2="${960 + i * 470}" y2="2000" stroke="#46362C" stroke-width="5"/>`;
    [1220, 1600].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#46362C" stroke-width="5"/>`; });
    // a luz da janela no chão
    s += `<path d="M 1300 1000 L 1640 1000 L 1460 1500 L 760 1500 Z" fill="#FFF1CF" opacity="0.14"/>`;
    s += `<rect x="1990" y="-700" width="150" height="1700" fill="#C9B090" ${stk(7)}/><rect x="2084" y="-696" width="52" height="1692" fill="#000" opacity="0.14"/>`;
    s += `<rect x="-560" y="-700" width="150" height="1700" fill="#C9B090" ${stk(7)}/><rect x="-466" y="-696" width="52" height="1692" fill="#000" opacity="0.14"/>`;
    return s + `<rect x="-800" y="-700" width="3520" height="2700" fill="#140C12" opacity="${r3(esc)}"/>` + brilho(1530, 420, 420, 0.32, 'jzGlowW');
  }
  const PJ = { x: 1300, y: 1130, s: 1.0 };
  const T75 = { vem: pw(75, 'de') - 0.05 };
  function scDentro(t) {
    let s = sala(t);
    s += ciscos(t, 1100, 200, 500, 900, 14, 5);
    s += fig({ ...PJ, c: JC, t, flip: true, face: calmo(t, 1.2, { look: [0.4, 0.4] }) }).tudo;
    const anda = E.inOut(prog(t, at(75), at(75) + 1.9));
    const fala = falaEntre(t, T75.vem, fim(75));
    const mR = kf2(t, [[T75.vem - 0.2, [104, -150]], [T75.vem + 0.2, [236, -224], EZ.over]]);
    s += fig({ x: lerp(260, 760, anda), y: 1130, s: 1.0, c: PILATOS, t, walk: anda > 0.02 && anda < 0.98 ? t * 9 : null,
      face: { look: [0.85, 0.1], open: fala, blink: piscar(t, 0.4), brow: [[-0.35, 0.45], [-0.35, 0.45]], curve: -0.4, wide: 0.15 },
      armR: { to: mR, hand: 'open' }, armL: { to: [-104, -150] } }).tudo;
    const p = E.inOut(prog(t, at(75), at(76)));
    return out(V(s, lerp(920, 1040, p), lerp(720, 700, p), lerp(1.0, 1.18, p)), { vig: 1.35 });
  }
  // 76. Jesus em silêncio, na luz da janela; só o vento e a poeira; a câmera quase parada
  function scSilencio(t) {
    let s = sala(t, 0.38);
    s += `<path d="M 1384 220 L 1676 220 L 1500 1500 L 900 1500 Z" fill="url(#jzBeam)" opacity="0.5"/>`;
    s += fig({ x: 1240, y: 1300, s: 1.35, c: JC, t, flip: true, bob: Math.sin(t * 1.6) * 1.5, face: calmo(t, 0.6, { look: [0.3, 0.5] }) }).tudo;
    s += ciscos(t, 1000, 150, 650, 1000, 26, 9);
    const r = 1 + 0.008 * Math.sin((t - at(76)) * 1.4) + 0.015 * prog(t, at(76), at(77));
    return out(V(s, 1170, 920, 1.16 * r), { vig: 1.4 });
  }
  // 77. Pilatos chega perto; depois, de baixo para cima, ele fala de cima, a mão aberta na frente do peito
  const T77 = { nao: pw(77, 'não') - 0.15, lib: pw(77, 'libertálo'), cruc: pw(77, 'crucificálo') };
  function scChega(t) {
    let s = sala(t);
    s += fig({ x: 1330, y: 1180, s: 1.05, c: JC, t, flip: true, face: calmo(t, 0.6, { look: [0.5, 0.45] }) }).tudo;
    const anda = E.inOut(prog(t, at(77), at(77) + 1.5));
    s += fig({ x: lerp(640, 1000, anda), y: lerp(1180, 1210, anda), s: lerp(1.05, 1.12, anda), c: PILATOS, t, walk: anda > 0.02 && anda < 0.97 ? t * 8 : null, lean: 3 * anda,
      face: { look: [0.9, 0.2], open: bocaDe(t, 77), blink: piscar(t, 0.4), brow: [[0.6, 0.2], [0.6, 0.2]], curve: -0.35 },
      armR: { to: kf2(t, [[at(77) + 0.5, [104, -150]], [at(77) + 1.0, [60, -236]]]), hand: 'open', front: true }, armL: { to: [-104, -150] } }).tudo;
    const p = E.inOut(prog(t, at(77), T77.nao));
    return out(V(s, lerp(950, 1120, p), 760, lerp(1.1, 1.3, p)), { vig: 1.35 });
  }
  function scDeCima(t) {
    let s = sala(t, 0.36);
    // a câmera baixa: o teto, o estandarte e a coluna em cima; Pilatos enorme, olhando para baixo
    const lib = EZ.over(prog(t, T77.lib - 0.1, T77.lib + 0.25)), cru = EZ.over(prog(t, T77.cruc - 0.1, T77.cruc + 0.25));
    const mR = kf2(t, [[T77.nao, [48, -236]], [T77.lib - 0.1, [48, -236]], [T77.lib + 0.25, [252, -212], EZ.over], [T77.cruc - 0.1, [250, -214]], [T77.cruc + 0.35, [214, -150]]]);
    const mL = kf2(t, [[T77.cruc - 0.15, [-104, -150]], [T77.cruc + 0.25, [-252, -210], EZ.over]]);
    s += fig({ x: 960, y: 1330, s: 2.1, c: PILATOS, t, noShadow: true, tilt: Math.sin(t * 2) * 1.5 - 3,
      face: { look: [0, 0.85], open: falaEntre(t, T77.nao + 0.15, fim(77)), blink: piscar(t, 0.4), brow: [[0.7, 0.15], [0.7, 0.15]], curve: -0.3, lid: 0.25, mw: 24 },
      armR: { to: mR, hand: 'open', front: true }, armL: { to: mL, hand: 'open' } }).tudo;
    const z = 1.0 + 0.06 * E.inOut(prog(t, T77.nao, at(78))) + 0.03 * (lib + cru) * 0.5;
    return out(`<g transform="rotate(-3 960 540)">${V(s, 960, 680, z)}</g>`, { vig: 1.4 });
  }
  // 78. Jesus responde, calmo; em "de cima", a câmera sobe até a janela alta e a luz que entra
  const T78 = { fala: pw(78, 'não'), sobe: pw(78, 'dada') - 0.25, cima: pw(78, 'cima') };
  function scResponde(t) {
    const sobe = E.inOut(prog(t, T78.sobe, T78.cima + 0.5)), luz = E.inOut(prog(t, T78.cima - 0.2, T78.cima + 0.6));
    let s = sala(t, 0.34 * (1 - 0.5 * luz));
    s += `<path d="M 1384 220 L 1676 220 L 1500 1500 L 900 1500 Z" fill="url(#jzBeam)" opacity="${r3(0.45 + 0.4 * luz)}"/>` + brilho(1530, 400, 520 + 200 * luz, 0.3 + 0.5 * luz, 'jzGlowW');
    s += fig({ x: 1140, y: 1320, s: 1.3, c: JC, t, flip: true, bob: Math.sin(t * 1.6) * 1.5, face: calmo(t, 0.7, { look: [lerp(0.6, 0.2, sobe), lerp(0.25, -0.4, sobe)], lid: 0.2, open: 0.45 * falaEntre(t, T78.fala, fim(78)) }) }).tudo;
    s += ciscos(t, 1050, 150, 650, 1000, 22, 11);
    const cx = lerp(1110, 1530, sobe), cy = lerp(960, 380, sobe), z = lerp(1.18, 1.3, sobe) + 0.03 * prog(t, at(78), T78.sobe);
    return out(V(s, cx, cy, z) + `<rect width="${W}" height="${H}" fill="#FFF6DC" opacity="${r3(0.12 * luz * (1 - 0.5 * prog(t, T78.cima + 0.6, at(79))))}"/>`, { vig: 1.35 - 0.3 * luz });
  }

  // ---------------------------------------------------------------- 79-80. "O juiz achava que tinha a última palavra. Não tinha."
  function scJuiz(t) {
    let s = `<g filter="url(#jzBlur7)">${sala(t, 0.4)}</g>`;
    s += fig({ x: 900, y: 1320, s: 1.8, c: PILATOS, t, noShadow: true, tilt: 2 + Math.sin(t * 1.5) * 1.2, hy: -4,
      face: { look: [0.6, 0.1], lid: 0.3, blink: piscar(t, 1.1), brow: [[0.35, 0.15], [-0.1, 0.35]], curve: -0.1, smirk: 0.15, mw: 24 },
      armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    // a luz da janela pega só um lado do rosto
    const idS = 'pl9Ld' + (UID++);
    s += `<linearGradient id="${idS}" x1="0" y1="0" x2="1" y2="0"><stop offset="0.2" stop-color="#0E080C" stop-opacity="0.4"/><stop offset="0.62" stop-color="#0E080C" stop-opacity="0"/></linearGradient><rect x="-800" y="-600" width="3520" height="2600" fill="url(#${idS})"/>`;
    const z = 1.0 + 0.08 * E.inOut(prog(t, at(79), at(80)));
    return out(V(s, 960, 560, z), { vig: 1.45 });
  }
  function scNaoTinha(t) {
    let s = sala(t, 0.4);
    s += `<path d="M 1384 220 L 1676 220 L 1500 1500 L 900 1500 Z" fill="url(#jzBeam)" opacity="0.3"/>`;
    s += fig({ x: 960, y: 1060, s: 0.42, c: PILATOS, t, face: { look: [0, 0.4], blink: piscar(t, 0.4), brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.3 } }).tudo;
    const p = E.out(prog(t, at(80), T1 + 0.2));
    return out(V(s, 960, lerp(860, 640, p), lerp(1.55, 0.78, p)), { vig: 1.6 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T0, b: T71.corte, f: scTentativa, ref: null, cut: true },
    { a: T71.corte, b: T71.quanto, f: scLevem, ref: [[T71.corte + 0.1, 'João 19:6']], cut: true },
    { a: T71.quanto, b: at(72), f: scQuanto, ref: null, cut: true },
    { a: at(72), b: at(73), f: scAdianta, ref: null, cut: true },
    { a: at(73), b: T73.filho, f: scLei, ref: [[seg(73), 'João 19:7']], cut: true },
    { a: T73.filho, b: at(74), f: scOuviu, ref: null, cut: true },
    { a: at(74), b: at(75), f: scMedo, ref: [[seg(74), 'João 19:8']], cut: true },
    { a: at(75), b: at(76), f: scDentro, ref: [[seg(75), 'João 19:9']], cut: true },
    { a: at(76), b: at(77), f: scSilencio, ref: null, cut: true },
    { a: at(77), b: T77.nao, f: scChega, ref: [[seg(77), 'João 19:10']], cut: true },
    { a: T77.nao, b: at(78), f: scDeCima, ref: null, cut: true },
    { a: at(78), b: at(79), f: scResponde, ref: [[seg(78), 'João 19:11']], cut: true },
    { a: at(79), b: at(80), f: scJuiz, ref: null, cut: true },
    { a: at(80), b: T1, f: scNaoTinha, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.5], [T0 + 0.3, 'tambor', 0.45],
    [T71.corte, 'whoosh2', 0.3], [T71.levem + 0.1, 'pano', 0.35], [T71.quanto, 'multidao', 0.2, at(72) - T71.quanto],
    [at(72) + 0.1, 'passos_b', 0.35],
    [T73.filho + 0.2, 'sino_grave', 0.4],
    ...BATE.map((b, i) => [b, 'coracao', 0.5 + 0.03 * i]),
    [at(75), 'porta', 0.3], [at(75) + 0.15, 'passos_b', 0.4],
    [at(76), 'vento_a', 0.28, at(77) - at(76)],
    [at(77), 'passos_b', 0.4], [T77.nao, 'whoosh2', 0.25],
    [T78.sobe, 'ceu_abre', 0.28],
    [at(79), 'whoosh2', 0.18],
    [at(80), 'sino_grave', 0.45], [at(80), 'whoosh2', 0.3],
  ];
  return { cenas, som };
})();
