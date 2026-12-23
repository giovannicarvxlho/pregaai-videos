// Planos 4: diante do rei, o leão e o urso, a armadura, o riacho (frases 61 a 80; 1 Samuel 17:31-40).
const TENDA = { rei: [1620, 1.25] };
const saulT = (t, o = {}) => saulC({ x: 1180, y: 930, s: 1.04, dir: -1, pose: SAUL_OUVE, rosto: { giro: 0.6, piscar: piscar(t, 7), olhar: [0.6, 0.4] }, ...o });
const daviT = (t, o = {}) => daviC({ x: 760, y: 934, s: 1.04, rosto: { giro: 0.6, piscar: piscar(t, 3), olhar: [0.6, -0.5] }, ...o });
const SEP = { sol: [420, 230, 900, 0.3], tom: '#C89A5A', tomOp: 0.3, vig: 1.3 };

// 61. "Saul manda chamar o rapaz."
Pl(at(61), at(62), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const k = EZ.over(prog(t, pw(61, 'chamar') - 0.25, pw(61, 'chamar') + 0.15)); return saulT(t, { pose: { ...SAUL_OUVE, brN: { ang: [lerp(6, 60, k), lerp(20, 130 + Math.sin(t * 8) * 12, k)] } }, rosto: { giro: 0.6, olhar: [0.6, 0], abre: 0.3 * k * (1 - prog(t, pw(61, 'chamar') + 0.3, pw(61, 'chamar') + 0.6)), piscar: piscar(t, 7) } }); },
  cam: (t, p) => { const c = ULT.sa.peito; return [c[0] - 60, c[1] - 40, lerp(1.35, 1.5, E.out(p))]; },
}, '1 Samuel 17:31');
// 62. "E Davi diz ao rei:" o rapaz pequeno diante do rei alto
Pl(at(62), at(63), {
  set: (t) => campoC(t, TENDA),
  at: (t, p, u) => { const k = E.out(prog(t, at(62), at(62) + 0.8)), x = lerp(420, 760, k); return daviT(t, { x, pose: k < 1 ? passo(k * 1.6) : POSE.pe }) + saulT(t); },
  cam: [[960, 570, 1.22], [960, 560, 1.32]],
}, '1 Samuel 17:32');
// 63. "'Ninguém deve ficar com o coração abatido por causa desse filisteu; teu servo irá e lutará com ele.'"
const T63T = pw(63, 'teu') - 0.3;
Pl(at(63), T63T, {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => daviT(t, { x: 900, s: 1.1, pose: DAVI_FALA(t, 0.7), rosto: { giro: 0.55, abre: voz(t, 63), olhar: [0.6, -0.5], sobr: [0.2, 0.1], piscar: piscar(t, 3) } }),
  cam: (t, p) => { const c = noRosto('dv', 40, 80); return [c[0], c[1], lerp(1.7, 1.85, p)]; },
}, '1 Samuel 17:32');
Pl(T63T, at(64), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = E.out(prog(t, T63T, T63T + 0.4)); return daviT(t, { x: 900, s: 1.1, pose: { ...POSE.pe, tronco: 2, brN: { to: [lerp(40, 22, k), lerp(-120, -262, k)], dobra: 1 } }, rosto: { giro: 0.5, abre: voz(t, 63), olhar: [0.6, -0.5], sobr: [0.6, -0.1] } }); },
  cam: (t, p) => { const c = noRosto('dv', 20, 40); return [c[0], c[1], lerp(2.2, 2.5, p)]; },
}, '1 Samuel 17:32');
// 64. "Saul olha pra ele." de cima para baixo
Pl(at(64), at(65), {
  set: (t) => campoC(t, { foco: 'perto', rei: [1620, 1.25] }),
  at: (t, p) => saulT(t, { x: 1000, pose: { ...SAUL_OUVE, cab: 8 * E.out(p) }, rosto: { giro: 0.55, olhar: [0.6, 0.8], sobr: [-0.4, 0.6 * E.out(p)], piscar: piscar(t, 7) } }),
  cam: (t, p) => { const c = noRosto('sa', -20, 40); return [c[0], c[1], lerp(2.1, 2.3, p)]; },
}, '1 Samuel 17:33');
// 65. "'Você não tem condições de lutar contra este filisteu; você é apenas um rapaz, e ele é um guerreiro desde a mocidade.'"
const T65R = pw(65, 'você#2') - 0.3, T65G = pw(65, 'ele') - 0.35;
Pl(at(65), T65R, {
  set: (t) => campoC(t, { foco: 'perto', rei: [1620, 1.25] }),
  at: (t) => saulT(t, { x: 1000, pose: { ...SAUL_OUVE, tronco: 3, brN: { ang: [26 + Math.sin(t * 3.6) * 8, 100 + Math.sin(t * 3.6 + 1) * 12] } }, rosto: { giro: 0.6, abre: voz(t, 65), olhar: [0.6, 0.6], sobr: [-0.3, 0.3], piscar: piscar(t, 7) } }),
  cam: (t, p) => { const c = noRosto('sa', -60, 90); return [c[0], c[1], lerp(1.6, 1.72, p)]; },
}, '1 Samuel 17:33');
Pl(T65R, T65G, {
  set: (t) => campoC(t, TENDA),
  at: (t) => daviT(t) + saulT(t, { pose: { ...SAUL_OUVE, tronco: 5, brN: { ang: [50, 70] } }, rosto: { giro: 0.6, abre: voz(t, 65), olhar: [0.6, 0.7] } }),
  cam: [[960, 560, 1.35], [940, 570, 1.45]],
}, '1 Samuel 17:33');
Pl(T65G, at(66), {
  set: (t) => valeC(t, {}),
  at: (t) => golC({ x: 1300, s: 0.9, pose: { ...GOL_PE, tronco: Math.sin(t * 1.4) }, rosto: { giro: 0.6, sobr: [1, 0] } }),
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] - 60, c[1] - lerp(0, 90, E.inOut(p)), lerp(1.5, 1.7, p)]; }, pp: 4,
}, '1 Samuel 17:33');
// 66. "Davi não recua."
Pl(at(66), at(67), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => daviT(t, { x: 900, s: 1.1, rosto: { giro: 0.5, olhar: [0.6, -0.5], sobr: [0.7, -0.1], piscar: 0 } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 30); return [c[0], c[1], lerp(2.4, 2.75, E.out(p))]; },
}, '1 Samuel 17:34');
// 67. "'Teu servo toma conta das ovelhas de seu pai. Quando aparece um leão ou um urso e leva uma ovelha do rebanho, eu vou atrás dele, atinjo-o com golpes e livro a ovelha de sua boca.'" (lembrança, em sépia)
const T67Q = pw(67, 'quando') - 0.3, T67V = pw(67, 'eu') - 0.3, T67A = pw(67, 'atinjo-o') - 0.25;
Pl(at(67), T67Q, {
  sepia: true, set: (t) => belemC(t, {}), at: (t) => rebanho(t, REB) + daviPastor(t, { s: 0.9 }),
  cam: [[900, 620, 1.2], [940, 610, 1.32]], fim: SEP,
}, '1 Samuel 17:34');
const LEVA = (t, x) => leaoC(x, 940, 0.95, { anda: t * 13 }) + `<g transform="translate(${f1(x + 236)} 830) rotate(20)">${sheep(0, 0, 0.5, t, 1)}</g>`;
Pl(T67Q, T67V, {
  sepia: true, set: (t) => belemC(t, {}),
  at: (t, p, u) => rebanho(t, [[200, 990, 0.62, -1], [460, 950, 0.56, -1]]) + LEVA(t, 700 + u * 330),
  cam: (t, p, u) => [820 + u * 330, 640, lerp(1.35, 1.25, p)], pp: 6, fim: SEP,
}, '1 Samuel 17:34');
Pl(T67V, T67A, {
  sepia: true, set: (t) => belemC(t, {}),
  at: (t, p, u) => { const ph = u * 2.5, x = 300 + ph * porCiclo(118, 0.95, 0.36) * 0.85; return daviC({ x, y: 930, s: 0.95, pose: { ...passo(ph, { corre: true }), brN: { to: [90, -230] } }, propN: cajadoD, vento: 1, rosto: { giro: 0.8, sobr: [0.8, -0.1], boca: 'dentes', abre: 0.3 } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 160, 610, 1.3], pp: 5, fim: SEP,
}, '1 Samuel 17:35');
const cajadoGolpe = (ang) => cajadoC({ ang, emb: 60, cima: 280 });
Pl(T67A, at(68), {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p, u) => { const tg = pw(67, 'golpes') - 0.1, k = E.inOut(prog(t, T67A, tg - 0.12)), g = E.out(prog(t, tg - 0.1, tg + 0.05)), solta = prog(t, tg, tg + 0.9);
    const lx = 1180 + g * 30 * (1 - solta) + solta * 260;
    return leaoC(lx, 940, 0.95, { ruge: g > 0.5 ? 0.9 : 0, anda: solta * 14, flip: solta > 0.15 }) + (solta > 0 ? ovelhaC(1420 - solta * 620, 950, 0.56, t * 2, -1) : `<g transform="translate(${f1(lx + 236)} 830) rotate(20)">${sheep(0, 0, 0.5, t, 1)}</g>`) +
      daviC({ x: 820, y: 930, s: 1.0, pose: { ...POSE.firme, tronco: lerp(-8, 16, g), brN: { to: [lerp(30, 170, g), lerp(-420, -250, g)] }, brT: { ang: [20, 60] } }, propN: cajadoGolpe(lerp(-30, 70, g)), vento: 0.6, rosto: { giro: 0.75, sobr: [0.9, -0.2], boca: 'dentes', abre: 0.3 } }) + poC(t, tg, 1120, 900, { n: 5, r: 40, seed: 3, op: 0.7 }); },
  cam: (t, p) => [1000, 600, lerp(1.3, 1.38, p), tremer(t, pw(67, 'golpes') - 0.1, 12, 0.4)], fim: SEP,
}, '1 Samuel 17:35');
// 68. "'Quando se vira contra mim, eu o pego pela juba, atinjo-o com golpes até matá-lo.'"
const T68J = pw(68, 'eu') - 0.3;
Pl(at(68), T68J, {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p) => leaoC(1250 - E.out(p) * 120, 940, 1.05, { flip: true, ruge: 0.6 + Math.sin(t * 16) * 0.3, anda: p * 3 }),
  cam: (t, p) => [1080, 720, lerp(1.7, 2.0, E.out(p))], fim: SEP,
}, '1 Samuel 17:35');
Pl(T68J, at(69), {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p) => { const tg = pw(68, 'golpes') - 0.1, g = E.out(prog(t, tg - 0.1, tg + 0.06)), sobe = E.inOut(prog(t, T68J + 0.2, tg - 0.15));
    return leaoC(1130, 940, 1.0, { flip: true, ruge: 0.8 * (1 - g) }) + daviC({ x: 780, y: 930, s: 1.0, pose: { ...POSE.firme, tronco: lerp(6, 14, g), brT: { to: [150, -235] }, brN: { to: [lerp(40, 120, g) , lerp(-200 - 230 * sobe, -260, g)] } }, propN: cajadoGolpe(lerp(-20 * sobe, 60, g)), vento: 0.5, rosto: { giro: 0.75, sobr: [0.9, -0.2], boca: 'dentes', abre: 0.3 } }) + poC(t, tg, 1000, 900, { n: 5, r: 40, seed: 5, op: 0.7 }); },
  cam: (t, p) => [960, 610, lerp(1.4, 1.5, p), tremer(t, pw(68, 'golpes') - 0.1, 12, 0.4)], fim: SEP,
}, '1 Samuel 17:35');
// 69. "'O Senhor que me livrou das garras do leão e das garras do urso me livrará das mãos desse filisteu.'"
const T69U = pw(69, 'e') - 0.2, T69M = pw(69, 'me#2') - 0.3;
Pl(at(69), T69U, {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p) => leaoC(1300, 940, 1.0, { flip: true, ruge: 0.5 }) + daviC({ x: 760, y: 930, s: 1.0, pose: { ...POSE.firme, brN: { to: [80, -200] } }, propN: cajadoD, vento: 0.5, rosto: { giro: 0.75, sobr: [0.7, 0] } }),
  cam: [[1000, 620, 1.3], [1020, 610, 1.4]], fim: SEP,
}, '1 Samuel 17:37');
Pl(T69U, T69M, {
  sepia: true, set: (t) => belemC(t, { foco: 'perto' }),
  at: (t, p) => ursoC(1240, 940, 1.15, { flip: true, empe: E.out(prog(t, T69U, T69U + 0.5)), ruge: 0.8 }) + daviC({ x: 720, y: 930, s: 1.0, pose: { ...POSE.firme, brN: { to: [80, -200] } }, propN: cajadoD, vento: 0.5, rosto: { giro: 0.75, sobr: [0.7, 0], olhar: [0.6, -0.6] } }),
  cam: [[980, 600, 1.25], [1000, 560, 1.35]], fim: SEP,
}, '1 Samuel 17:37');
Pl(T69M, at(70), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => daviT(t, { x: 900, s: 1.1, pose: DAVI_FALA(t, 0.5), rosto: { giro: 0.5, abre: voz(t, 69), olhar: [0.6, -0.5], sobr: [0.5, 0], piscar: piscar(t, 3) } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 40); return [c[0], c[1], lerp(2.0, 2.4, E.out(p))]; },
}, '1 Samuel 17:37');
// 70. "E o rei responde: 'Vá, e que o Senhor esteja com você.'" a mão no ombro do rapaz
Pl(at(70), at(71), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const k = E.inOut(prog(t, pw(70, 'vá') - 0.3, pw(70, 'vá') + 0.3)); const d = daviT(t, { x: 800 }); return d + saulT(t, { x: 1120, pose: { ...SAUL_OUVE, tronco: 6 * k, cab: 5 * k, brN: { to: [lerp(40, 250, k), lerp(-150, -292, k)], dobra: 1 } }, rosto: { giro: 0.6, abre: voz(t, 70, pw(70, 'vá') - 0.1), olhar: [0.6, 0.6], sobr: [-0.3, 0.3], piscar: piscar(t, 7) } }); },
  cam: [[960, 550, 1.4], [950, 540, 1.55]],
}, '1 Samuel 17:37');
// 71 a 76. a armadura do rei, grande demais
// grande demais, mas a aba nunca desce sobre os olhos (cortava o olho ao meio): só balança e entorta
const elmoGrande = (cai0) => { const cai = Math.max(-0.3, Math.min(0.12, cai0)), torto = Math.max(-0.3, Math.min(1.1, cai0)); return `<g transform="translate(0 ${f1(cai * 26 - 8)}) rotate(${f1(torto * 9)})"><path d="M -74 ${f1(-6)} C -84 -112 80 -116 72 -8 Q 0 -30 -74 -6 Z" fill="url(#dcBronze)" ${stk(6)}/><path d="M -78 -8 Q 0 -34 76 -10 L 78 6 Q 0 -18 -80 8 Z" fill="#9A6A2A" ${stk(5)}/><circle cx="0" cy="-104" r="9" fill="url(#dcBronze)" ${stk(4)}/></g>` };
const SAUL_C = { robe: '#34507A', sash: '#E4B750', trim: '#E4B750', sleeve: '#2C4468' };
const daviArm = (t, n, o = {}) => daviC({ x: 820, y: 934, s: 1.08, bolsa: false, ...(n >= 1 ? { c: SAUL_C, tipo: n >= 2 ? 'guerreiro' : 'longa', larg: n >= 2 ? 1.28 : 1.16, pernaCor: n >= 2 ? '#34507A' : null } : {}), ...o,
  extra: { cabeca: n >= 3 ? elmoGrande(o.cai ?? 0.5) : '', cintura: n >= 4 ? (cint) => `<g transform="translate(${f1(cint[0] - 20)} ${f1(cint[1] + 6)}) rotate(${f1(18 + (o.balanca || 0))})"><rect x="-11" y="0" width="22" height="170" rx="9" fill="#5A3A22" ${stk(4.5)}/><rect x="-24" y="-12" width="48" height="14" rx="6" fill="url(#dcBronze)" ${stk(4)}/><rect x="-6" y="-50" width="12" height="40" rx="5" fill="#4A2E1C" ${stk(4)}/></g>` : null } });
const saulVeste = (t, k) => saulT(t, { x: 1150, extra: { costas: null, cabeca: coroaC() }, pose: { ...SAUL_OUVE, tronco: 5, brN: { to: [lerp(60, 250, k), lerp(-160, -330, k)], dobra: 1 }, brT: { to: [lerp(60, 230, k), lerp(-150, -250, k)], dobra: 1 } }, rosto: { giro: 0.6, olhar: [0.6, 0.6], piscar: piscar(t, 7) } });
Pl(at(71), at(72), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const tv = pw(71, 'veste') + 0.25, k = E.inOut(prog(t, at(71) + 0.1, tv)) * (1 - E.inOut(prog(t, tv + 0.5, tv + 1.0)) * 0.6); return daviArm(t, t >= tv ? 1 : 0, { rosto: { giro: 0.55, olhar: [0.5, -0.3], sobr: [-0.2, 0.5], piscar: piscar(t, 3) } }) + saulVeste(t, k); },
  cam: [[980, 560, 1.4], [960, 560, 1.5]],
}, '1 Samuel 17:38');
Pl(at(72), at(73), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const ta = pw(72, 'armadura') + 0.2, tc = pw(72, 'capacete') + 0.25, k = Math.max(E.inOut(prog(t, at(72), ta)) * (1 - prog(t, ta + 0.2, ta + 0.5)), E.inOut(prog(t, tc - 0.5, tc)) * (1 - prog(t, tc + 0.3, tc + 0.7) * 0.7));
    return daviArm(t, t >= tc ? 3 : t >= ta ? 2 : 1, { cai: 0.2 + E.out(prog(t, tc, tc + 0.3)) * 0.5, pose: { ...POSE.pe, quadril: [0, t >= ta ? 8 : 0], brN: { ang: [18, 40] }, brT: { ang: [-14, 20] } }, rosto: { giro: 0.55, olhar: [0.5, -0.3], sobr: [-0.3, 0.6], boca: 'triste', piscar: piscar(t, 3) } }) + saulVeste(t, k); },
  cam: [[960, 560, 1.5], [940, 540, 1.68]],
}, '1 Samuel 17:38');
// 73. "Davi prende a espada por cima e tenta andar."  74. "Não consegue."
Pl(at(73), at(74), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { const ta = pw(73, 'tenta') - 0.1, k = Math.max(0, t - ta), ph = k * 0.55, bal = Math.sin(k * 5) * 6 * Math.min(1, k);
    return daviArm(t, t >= pw(73, 'espada') ? 4 : 3, { x: 760 + ph * 150, cai: 0.6 + Math.abs(bal) * 0.03, balanca: bal * 2, pose: k > 0 ? { ...passo(ph, { S: 34, alto: 12 }), tronco: 6 + bal, quadril: [0, 12], brN: { ang: [30 + bal * 2, 70] }, brT: { ang: [-30 - bal * 2, 30] } } : { ...POSE.pe, quadril: [0, 8], brN: { to: [10, -170], dobra: 1 } }, rosto: { giro: 0.7, boca: 'triste', sobr: [-0.3, 0.5] } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 60, 600, lerp(1.35, 1.45, p)],
}, '1 Samuel 17:39');
Pl(at(74), at(75), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t, p, u) => { const k = E.out(prog(t, at(74), at(74) + 0.45)); return daviArm(t, 4, { x: 900, cai: 0.6 + k * 0.5, pose: { ...POSE.pe, quadril: [0, 12 + k * 40], tronco: 10 + k * 14, cab: 10 * k, peN: [-60, 0, 0], peT: [50, 0, 0], brN: { ang: [50, 60] }, brT: { ang: [20, 50] } }, rosto: { giro: 0.6, boca: 'o', abre: 0.3 * k, sobr: [-0.4, 0.6] } }); },
  cam: (t, p) => { const c = ULT.dv.peito; return [c[0] + 20, c[1] - 60, lerp(1.7, 1.85, p), tremer(t, at(74) + 0.4, 6, 0.3)]; },
}, '1 Samuel 17:39');
// 75. "'Não consigo andar com isto, pois não estou acostumado.'" levanta o capacete para falar
Pl(at(75), at(76), {
  set: (t) => campoC(t, TENDA),
  at: (t) => { const k = E.out(prog(t, at(75), at(75) + 0.4)); return daviArm(t, 4, { x: 800, cai: lerp(1.0, -0.2, k), pose: { ...POSE.pe, quadril: [0, 8], brN: { to: [lerp(40, 104, k), lerp(-200, -384, k)], dobra: 1 }, brT: { ang: [10, 80 + Math.sin(t * 5) * 10] } }, rosto: { giro: 0.55, abre: voz(t, 75), olhar: [0.6, -0.5], sobr: [-0.4, 0.6], piscar: piscar(t, 3) } }) + saulT(t, { x: 1180, rosto: { giro: 0.6, olhar: [0.6, 0.6], sobr: [-0.3, 0.4], piscar: piscar(t, 7) } }); },
  cam: [[940, 560, 1.45], [900, 550, 1.6]],
}, '1 Samuel 17:39');
// 76. "E tira tudo." as peças no chão; ele de túnica outra vez
Pl(at(76), at(77), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { const k = E.out(prog(t, at(76) + 0.1, at(76) + 0.5)); const rola = 500 + k * 130;
    return `<g transform="translate(${f1(rola)} 912) rotate(${f1(k * 200)})"><g transform="translate(0 40)">${elmoGrande(0)}</g></g><g transform="translate(1180 925)"><path d="M -90 0 C -80 -70 60 -80 90 0 Z" fill="url(#dcEscamas)" ${stk(6)}/><path d="M 40 -6 C 90 -40 160 -30 200 0 Z" fill="#34507A" ${stk(6)}/></g>` +
      daviC({ x: 860, y: 934, s: 1.08, pose: { ...POSE.pe, brN: { ang: [lerp(60, 8, k), lerp(110, 18, k)] }, brT: { ang: [lerp(-50, -6, k), lerp(60, 8, k)] } }, rosto: { giro: 0.5, boca: 'sorri', piscar: piscar(t, 3) } }); },
  cam: [[860, 620, 1.3], [860, 610, 1.4]],
}, '1 Samuel 17:39');
// 77. "Pega o cajado de pastor." a mão fecha no cajado
Pl(at(77), at(78), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = E.inOut(prog(t, at(77), pw(77, 'cajado'))); return `<g transform="translate(1010 ${f1(934 - 198 * 1.1)})">${cajadoC({ ang: 6, emb: 198 * 1.1 + 6, cima: 260 })(0, 0)}</g>` + daviC({ x: 860, y: 934, s: 1.1, pose: { ...POSE.pe, tronco: 4 * k, brN: { to: [lerp(40, 136, k), lerp(-130, -200, k)] } }, rosto: { giro: 0.7, olhar: [0.6, 0.3] } }); },
  cam: (t, p) => { const m = ULT.dv.maoN; return [lerp(m[0] + 60, 1000, E.inOut(p)), lerp(640, 660, p), lerp(2.0, 2.3, E.inOut(p))]; },
}, '1 Samuel 17:40');
// 78. "Desce até o riacho e escolhe cinco pedras lisas." ajoelhado na beira d'água; a mão tira as pedras uma a uma
const T78E = pw(78, 'escolhe') - 0.3;
const aguaC = (t) => `<path d="M 900 880 C 1300 862 2000 866 3600 872 L 3600 1010 C 2400 1030 1400 1020 820 1000 C 800 950 850 900 900 880 Z" fill="#7FB6D8" ${stk(5)}/><path d="M 900 880 C 1300 862 2000 866 3600 872 L 3600 900 C 2400 892 1400 890 880 906 Z" fill="#A9D2EA"/>` +
  [0, 1, 2, 3, 4, 5].map((i) => { const x = 1000 + i * 190 + ((t * 40 + i * 70) % 190); return `<path d="M ${f1(x)} ${940 + (i % 3) * 22} q 30 -8 60 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`; }).join('');
const PEDRAS78 = [[975, 946], [1035, 962], [1092, 944], [1146, 964], [1200, 948]];
Pl(at(78), T78E, {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * 1.0, x = 500 + ph * porCiclo(62, 0.8, 0.58); return daviC({ x, y: 930, s: 0.8, pose: { ...passo(ph), brN: { to: [70, -190] } }, propN: cajadoD, rosto: { giro: 0.8 } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 200, 700, lerp(1.2, 1.35, p)], pp: 5,
}, '1 Samuel 17:40');
const AJOELHA = { quadril: [-30, 96], tronco: 34, cab: -4, peN: [-120, 0, 60], peT: [40, 0, 0], brT: { ang: [10, 60] } };
Pl(T78E, at(79), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false, semRiacho: true }),
  at: (t, p) => { const n = 5, q = clamp(prog(t, T78E + 0.3, at(79) - 0.2)) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, alvo = PEDRAS78[i], vai = Math.sin(Math.PI * clamp(f * 1.25));
    const mx = (alvo[0] - 760) / 1.1, my = (alvo[1] - 930) / 1.1 - 14;
    let s = aguaC(t); PEDRAS78.forEach(([x, y], j) => { if (j > i || (j === i && f < 0.4)) s += pedraC(x, y, 0.8, j * 40); });
    return s + daviC({ x: 760, y: 930, s: 1.1, pose: { ...AJOELHA, brN: { to: [lerp(110, mx, vai), lerp(-90, my, vai)], dobra: 1 } }, rosto: { giro: 0.75, olhar: [0.5, 0.8], piscar: piscar(t, 3) } }) + (f >= 0.4 && f < 0.95 ? pedraC(ULT.dv.maoN[0] + 4, ULT.dv.maoN[1] + 14, 0.8, i * 40) : ''); },
  cam: [[980, 740, 1.75], [1020, 760, 1.95]],
}, '1 Samuel 17:40');
// 79. "Guarda as pedras na bolsa de pastor."
Pl(at(79), at(80), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => { const k = E.inOut(prog(t, at(79) + 0.1, pw(79, 'bolsa') - 0.1)), d = E.inOut(prog(t, pw(79, 'bolsa'), pw(79, 'bolsa') + 0.4));
    const dv = daviC({ x: 900, y: 930, s: 1.15, bolsaAbre: k, pose: { ...POSE.pe, tronco: 4, cab: 8, brN: { to: [lerp(60, 34, k), lerp(-250, -140 - d * 0, k) + d * 26], dobra: 1 } }, rosto: { giro: 0.6, olhar: [0.3, 0.9], piscar: piscar(t, 3) } });
    return dv + (d < 0.5 ? pedraC(ULT.dv.maoN[0], ULT.dv.maoN[1] - 4, 0.7, 30) : ''); },
  cam: (t, p) => { const c = ULT.dv.cint; return [c[0] + 30, c[1] + 40, lerp(2.5, 2.8, E.inOut(p))]; },
}, '1 Samuel 17:40');
// 80. "E, com a atiradeira na mão, vai na direção do gigante." ele anda; o gigante ao longe
Pl(at(80), at(81), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * 0.95, x = 420 + ph * porCiclo(62, 0.9, 0.58); return golC({ x: 2100, s: 0.56, rosto: { giro: 0.6 } }) + daviC({ x, y: 930, s: 0.9, pose: passo(ph), propN: atiradeiraC(14 + Math.sin(ph * 6.28) * 10, false, 96), vento: 0.5, rosto: { giro: 0.8, sobr: [0.6, 0] } }); },
  cam: (t, p) => [lerp(760, 1250, E.inOut(p)), lerp(690, 620, p), lerp(1.3, 0.95, E.inOut(p))], pp: 6,
}, '1 Samuel 17:40');
