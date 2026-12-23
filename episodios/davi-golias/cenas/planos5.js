// Planos 5: frente a frente (frases 81 a 92; 1 Samuel 17:41-47).
const DX5 = 620, GX5 = 1380;                 // onde cada um está no vale durante a conversa
const davi5 = (t, o = {}) => daviC({ x: DX5, y: 930, s: 1.0, pose: { ...POSE.pe, brT: { to: [84, -190] } }, propT: cajadoD, propAtras: true, propN: atiradeiraC(8 + Math.sin(t * 2) * 4, false, 96), vento: 0.4 + Math.sin(t * 1.7) * 0.15, rosto: { giro: 0.65, olhar: [0.6, -0.5], sobr: [0.5, 0], piscar: piscar(t, 3) }, ...o });
const gol5 = (t, o = {}) => golC({ x: GX5, s: 1.0, rosto: { giro: 0.55, olhar: [0.5, 0.6], sobr: [0.9, 0], piscar: piscar(t, 5) }, ...o });

// 81. "Golias vem vindo, com o escudeiro na frente."
Pl(at(81), at(82), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = 0.2 + u * F_GOL, x = 1900 - (ph - 0.2) * porCiclo(108, 0.9, 0.58); return golC({ x, s: 0.9, pose: GOL_ANDA(ph), rosto: { giro: 0.6 } }) + escudeiroC({ x: x - 430, y: 950, s: 0.9, dir: -1, pose: { ...passo(u * 1.05, { S: 56 }), brN: { to: [70, -250] }, brT: { to: [84, -210] } }, rosto: { giro: 0.6 } }); },
  cam: (t, p) => [ULT.gl.cab[0] - 300, 640, lerp(1.2, 1.3, p)], pp: 5,
}, '1 Samuel 17:41');
// 82. "Olha pra Davi." os olhos descem
Pl(at(82), at(83), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => { const k = E.out(prog(t, at(82) + 0.1, at(82) + 0.5)); return gol5(t, { pose: { ...GOL_PE, cab: 8 * k }, rosto: { giro: 0.55, olhar: [0.5, k], sobr: [0.9, 0.1], piscar: 0 } }); },
  cam: (t, p) => { const c = noRosto('gl', -30, 30); return [c[0], c[1], lerp(2.5, 2.8, p)]; },
}, '1 Samuel 17:42');
// 83. "E vê só um rapaz, ruivo, de boa aparência." de cima: o rapaz pequeno no vale
Pl(at(83), at(84), {
  set: (t) => valeC(t, { foco: 'perto' }),
  at: (t) => davi5(t),
  cam: (t, p) => { const c = ULT.dv.peito; return [c[0] + 40, c[1] - 10, lerp(1.5, 1.95, E.inOut(p))]; },
}, '1 Samuel 17:42');
// 84. "E faz pouco caso dele." ri
Pl(at(84), at(85), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p, u) => { const k = E.out(prog(t, at(84), at(84) + 0.4)), r = Math.abs(Math.sin(u * 11)) * k; return gol5(t, { pose: { ...GOL_PE, tronco: -4 * k, cab: -10 * k + r * 3, quadril: [0, 4 - r * 5] }, rosto: { giro: 0.5, boca: 'dentes', abre: 0.45 * k + r * 0.3, piscar: k > 0.5 ? 1 : 0, sobr: [0.2, 0.4] } }); },
  cam: (t, p) => { const c = noRosto('gl', -30, 60); return [c[0], c[1], lerp(1.9, 2.1, p)]; },
}, '1 Samuel 17:42');
// 85. "'Por acaso sou um cão para que você venha contra mim com pedaços de pau?'"
const T85P = pw(85, 'pedaços') - 0.3;
Pl(at(85), T85P, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => gol5(t, { pose: { ...GOL_PE, tronco: 4, cab: 4, brN: { ang: [54 + Math.sin(t * 5) * 6, 74 + Math.sin(t * 5) * 8] } }, rosto: rostoG(t, 85, { r: { olhar: [0.5, 0.6] } }) }),
  cam: (t, p) => { const c = noRosto('gl', -90, 110); return [c[0], c[1], lerp(1.5, 1.65, p)]; },
}, '1 Samuel 17:43');
Pl(T85P, at(86), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => davi5(t),
  cam: (t, p) => { const m = ULT.dv.maoT; return [m[0] + 10, m[1] - lerp(40, 120, E.inOut(p)), 2.5]; },
}, '1 Samuel 17:43');
// 86. "E amaldiçoa Davi em nome dos deuses dele." os dois no vale: o tamanho de um e de outro
Pl(at(86), at(87), {
  set: (t) => valeC(t, {}),
  at: (t) => davi5(t) + gol5(t, { pose: { ...GRITA(t), brT: { to: [120 + Math.sin(t * 13) * 8, -330] } }, rosto: rostoG(t, 86, { a: at(86), b: at(87), r: { abre: 0.5 + Math.sin(t * 12) * 0.3 } }) }),
  cam: [[1000, 540, 1.12], [1040, 520, 1.22]],
}, '1 Samuel 17:43');
// 87. "'Venha aqui, e darei sua carne às aves do céu e aos animais do campo!'"
const T87A = pw(87, 'sua') - 0.3;
Pl(at(87), T87A, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = EZ.over(prog(t, at(87) + 0.1, at(87) + 0.45)); return gol5(t, { pose: { ...GOL_PE, tronco: 5, brN: { ang: [lerp(-4, 60, k), lerp(16, 150 - Math.sin(t * 9) * 16, k)] } }, rosto: rostoG(t, 87, { r: { olhar: [0.5, 0.6] } }) }); },
  cam: (t, p) => { const c = noRosto('gl', -60, 70); return [c[0], c[1], lerp(1.8, 2.0, p)]; },
}, '1 Samuel 17:44');
Pl(T87A, at(88), {
  set: (t) => valeC(t, {}),
  meio: (t) => '', 
  at: (t) => daviC({ x: 420, y: 1010, s: 1.25, pose: { ...POSE.pe, brT: { to: [84, -190] } }, propT: cajadoD, propAtras: true, vento: 0.5, rosto: { giro: 1, olhar: [0.6, -0.5] } }) + gol5(t, { x: 1300, s: 1.15, pose: { ...GOL_PE, tronco: 6, cab: 6, brT: { to: [140, -300] } }, propT: lancaC({ grossa: true, ang: -52, emb: 330, cima: 440 }), rosto: rostoG(t, 87, { r: { olhar: [0.5, 0.7] } }) }),
  cam: [[900, 470, 1.3], [940, 440, 1.42]],
}, '1 Samuel 17:44');
// 88. "Davi não para." anda para ele
Pl(at(88), at(89), {
  set: (t) => valeC(t, { foco: 'perto' }),
  at: (t, p, u) => { const ph = u * 0.9, x = 520 + ph * porCiclo(62, 1.1, 0.58); return daviC({ x, y: 930, s: 1.1, pose: { ...passo(ph), brT: { to: [84, -190] } }, propT: cajadoD, propAtras: true, propN: atiradeiraC(14, false, 96), vento: 0.7, rosto: { giro: 0.7, olhar: [0.6, -0.4], sobr: [0.8, -0.1] } }); },
  cam: (t, p) => { const c = noRosto('dv', 60, 50); return [c[0], c[1], lerp(2.0, 2.25, p)]; }, pp: 6,
}, '1 Samuel 17:45');
// 89. "'Você vem contra mim com espada, com lança e com dardo, mas eu vou contra você em nome do Senhor dos Exércitos, o Deus dos exércitos de Israel, a quem você desafiou.'"
const T89L = pw(89, 'lança') - 0.45, T89D = pw(89, 'dardo') - 0.45, T89M = pw(89, 'mas') - 0.25, T89I = pw(89, 'o') - 0.25, T89Q = pw(89, 'quem') - 0.45;
const GOLP = (t) => gol5(t, { pose: { ...GOL_PE, tronco: Math.sin(t * 1.5) * 0.8 } });
Pl(at(89), T89L, { set: (t) => valeC(t, { foco: 'perto', tropas: false }), at: (t) => gol5(t, { pose: { ...GOL_PE, brN: { ang: [44, 96] } } }), cam: (t, p) => { const c = ULT.gl.cint; return [c[0] + 70, c[1] + lerp(10, 60, p), 2.3]; } }, '1 Samuel 17:45');
Pl(T89L, T89D, { set: (t) => valeC(t, { foco: 'perto', tropas: false }), at: GOLP, cam: (t, p) => { const m = ULT.gl.maoT; return [m[0] - 10, m[1] - lerp(330, 480, E.inOut(p)), 2.6]; } }, '1 Samuel 17:45');
Pl(T89D, T89M, { set: (t) => valeC(t, { foco: 'perto', tropas: false }), at: GOLP, cam: (t, p) => { const c = ULT.gl.peito; return [c[0] + lerp(150, 180, p), c[1] - lerp(80, 140, p), 2.4]; } }, '1 Samuel 17:45');
Pl(T89M, T89I, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = E.inOut(prog(t, pw(89, 'nome') - 0.4, pw(89, 'senhor') + 0.1)); return davi5(t, { x: 900, s: 1.1, pose: { ...POSE.pe, tronco: -2 * k, cab: -4 * k, brT: { to: [84, -190] }, brN: { ang: [lerp(10, 150, k), lerp(30, 176, k)] } }, propN: null, rosto: { giro: 0.6, abre: voz(t, 89), olhar: [0.6, -0.5], sobr: [0.7, -0.1], piscar: piscar(t, 3) } }); },
  cam: (t, p) => { const c = noRosto('dv', 30, lerp(80, 20, E.inOut(p))); return [c[0], c[1], lerp(1.75, 1.6, E.inOut(p))]; },
}, '1 Samuel 17:45');
Pl(T89I, T89Q, { set: (t) => valeC(t, {}), cam: [[300, 520, 1.25], [100, 480, 1.5]] }, '1 Samuel 17:45');
Pl(T89Q, at(90), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = EZ.over(prog(t, T89Q + 0.1, T89Q + 0.4)); return davi5(t, { x: 900, s: 1.1, pose: { ...POSE.pe, tronco: 5 * k, brT: { to: [84, -190] }, brN: { ang: [lerp(10, 84, k), lerp(30, 90, k)] } }, propN: null, rosto: { giro: 0.7, abre: voz(t, 89), olhar: [0.7, -0.4], sobr: [0.9, -0.2] } }); },
  cam: (t, p) => { const c = noRosto('dv', 50, 40); return [c[0], c[1], lerp(2.1, 2.4, E.out(p))]; },
}, '1 Samuel 17:45');
// 90. "'Hoje mesmo o Senhor o entregará nas minhas mãos.'"
Pl(at(90), at(91), {
  set: (t) => valeC(t, { foco: 'perto' }),
  at: (t) => { const k = E.inOut(prog(t, pw(90, 'entregará') - 0.3, pw(90, 'mãos'))); return davi5(t, { x: 900, s: 1.1, pose: { ...POSE.pe, brT: { to: [84, -190] }, brN: { ang: [lerp(20, 50, k), lerp(60, 128, k)] } }, propN: null, rosto: { giro: 0.6, abre: voz(t, 90), olhar: [0.6, -0.4], sobr: [0.7, -0.1], piscar: piscar(t, 3) } }); },
  cam: (t, p) => { const c = noRosto('dv', 50, 90); return [c[0], c[1], lerp(1.6, 1.8, p)]; },
}, '1 Samuel 17:46');
// 91. "'E toda a terra saberá que há Deus em Israel.'" o vale inteiro, do alto
Pl(at(91), at(92), {
  set: (t) => valeC(t, {}),
  at: (t) => davi5(t, { s: 0.5 }) + gol5(t, { s: 0.5 }),
  cam: [[1000, 600, 1.2], [960, 520, 0.82]], ez: E.out,
}, '1 Samuel 17:46');
// 92. "'Todos que estão aqui saberão que não é por espada ou por lança que o Senhor concede vitória; pois a batalha é do Senhor.'"
const T92L = pw(92, 'ou') - 0.25, T92P = pw(92, 'pois') - 0.35;
Pl(at(92), T92L, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => fileiraIsr(t, ISR_F, { medo: 0.25, olhar: [0.8, 0] }),
  cam: [[760, 550, 1.4], [900, 550, 1.5]],
}, '1 Samuel 17:47');
Pl(T92L, T92P, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => gol5(t, { pose: { ...GOL_PE, cab: 5 }, rosto: { giro: 0.55, olhar: [0.5, 0.6], sobr: [1, -0.3 * p], boca: 'triste', piscar: piscar(t, 5) } }),
  cam: (t, p) => { const c = noRosto('gl', -60, lerp(-160, 30, E.inOut(p))); return [c[0], c[1], 2.1]; },
}, '1 Samuel 17:47');
Pl(T92P, at(93), {
  set: (t) => valeC(t, { foco: 'perto' }),
  at: (t) => davi5(t, { x: 900, s: 1.1, pose: { ...POSE.pe, brT: { to: [84, -190] }, brN: { ang: [10, 40] } }, rosto: { giro: 0.55, abre: voz(t, 92), olhar: [0.6, -0.4], sobr: [0.8, -0.1], piscar: 0 } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 30); return [c[0], c[1], lerp(2.2, 2.9, E.inOut(p))]; },
}, '1 Samuel 17:47');
