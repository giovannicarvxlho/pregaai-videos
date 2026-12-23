// Planos 7: "de quem você é filho?" (frases 108 a 114; 1 Samuel 17:55-58).
const T108S = pw(108, 'saul') - 0.3, T108A = pw(108, 'abner') - 0.3;
const saul7 = (t, o = {}) => saulC({ x: 820, y: 930, s: 1.04, pose: SAUL_OUVE, rosto: { giro: 0.6, piscar: piscar(t, 7), olhar: [0.7, 0.1] }, ...o });
const abner7 = (t, o = {}) => abnerC({ x: 1180, y: 936, s: 1.04, dir: -1, pose: POSE.firme, rosto: { giro: 0.55, piscar: piscar(t, 4), olhar: [0.6, -0.1] }, ...o });
const trouxaC = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})"><path d="M -8 0 C -70 30 -74 120 0 130 C 74 120 70 30 8 0 Z" fill="#7A5A46" ${stk(6)}/><path d="M -30 40 Q 0 60 34 36 M -40 84 Q 0 100 40 80" fill="none" stroke="#5A4032" stroke-width="5" stroke-linecap="round"/><path d="M -16 2 L -30 -24 M 14 2 L 30 -22" ${stk(9)}/></g>`;
// 108. "Quando viu o rapaz avançar contra o gigante, Saul tinha perguntado ao comandante do exército: 'Abner, quem é o pai daquele rapaz?'"
Pl(at(108), T108S, {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * 0.95, x = 620 + ph * porCiclo(62, 0.6, 0.58); return golC({ x: 1900, s: 0.5, rosto: { giro: 0.6 } }) + daviC({ x, y: 930, s: 0.6, pose: passo(ph), propN: atiradeiraC(14, false, 96), rosto: { giro: 0.8 } }); },
  cam: [[1000, 620, 1.25], [1100, 600, 1.1]], fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:55');
Pl(T108S, T108A, {
  set: (t) => campoC(t, {}),
  at: (t) => saul7(t, { pose: { ...SAUL_OUVE, tronco: 3 }, rosto: { giro: 0.7, olhar: [0.8, 0.2], sobr: [-0.3, 0.5], piscar: piscar(t, 7) } }) + abner7(t, { dir: 1, x: 1120, rosto: { giro: 0.75, olhar: [0.8, 0.2], piscar: piscar(t, 4) } }),
  cam: [[980, 560, 1.35], [960, 550, 1.45]], fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:55');
Pl(T108A, at(109), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => saul7(t, { x: 900, pose: { ...SAUL_OUVE, tronco: 3, brN: { ang: [70, 84] } }, rosto: { giro: 0.6, abre: voz(t, 108, T108A), olhar: [0.7, 0], sobr: [-0.4, 0.6], piscar: piscar(t, 7) } }),
  cam: (t, p) => { const c = noRosto('sa', 50, 60); return [c[0], c[1], lerp(1.9, 2.15, p)]; }, fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:55');
// 109. "'Juro por tua vida, ó rei, que eu não sei.'" Abner abre as mãos
Pl(at(109), at(110), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = EZ.over(prog(t, pw(109, 'not') - 0.4, pw(109, 'not'))); return abner7(t, { x: 1000, pose: { ...POSE.firme, tronco: -2, brN: { ang: [lerp(-12, 40, k), lerp(10, 112, k)] }, brT: { ang: [lerp(14, 26, k), lerp(30, 104, k)] } }, rosto: { giro: 0.55, abre: voz(t, 109), olhar: [0.6, 0], sobr: [-0.4, 0.7 * k], piscar: piscar(t, 4) } }); },
  cam: (t, p) => { const c = noRosto('ab', -40, 80); return [c[0], c[1], lerp(1.8, 1.95, p)]; }, fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:55');
// 110. "'Descubra quem é o pai dele.'"
Pl(at(110), at(111), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => saul7(t, { x: 900, rosto: { giro: 0.55, abre: voz(t, 110), olhar: [0.7, 0], sobr: [0.5, 0], piscar: piscar(t, 7) } }),
  cam: (t, p) => { const c = noRosto('sa', 30, 40); return [c[0], c[1], lerp(2.2, 2.5, p)]; }, fim: { sol: SOLP, tom: '#C89A5A', tomOp: 0.3, vig: 1.3 },
}, '1 Samuel 17:56');
// 111. "Quando Davi volta, Abner leva ele até o rei." os dois andando para a tenda
const TARDE7 = { sol: [1560, 420, 900, 0.5], tom: '#F08A3C', tomOp: 0.3 };
Pl(at(111), at(112), {
  set: (t) => campoC(t, { rei: [1900, 1.25], ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t, p, u) => { const ph = u * 0.9, x = 420 + ph * porCiclo(62, 1.0, 0.58); return abnerC({ x: x + 300, y: 930, s: 1.02, pose: passo(ph + 0.3), rosto: { giro: 0.8 } }) + daviC({ x, y: 936, s: 1.0, pose: { ...passo(ph), brN: { ang: [6, 20] } }, propN: trouxaC, rosto: { giro: 0.8 } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 330, 610, lerp(1.2, 1.12, p)], fim: TARDE7, pp: 5,
}, '1 Samuel 17:57');
// 112. "Davi ainda está segurando a cabeça do gigante." só a trouxaC fechada na mão
const davi7 = (t, o = {}) => daviC({ x: 760, y: 934, s: 1.06, pose: { ...POSE.pe, brN: { ang: [6, 20] } }, propN: trouxaC, rosto: { giro: 0.6, olhar: [0.6, -0.5], piscar: piscar(t, 3) }, ...o });
Pl(at(112), at(113), {
  set: (t) => campoC(t, { foco: 'perto', ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t) => davi7(t, { x: 900 }),
  cam: (t, p) => { const m = ULT.dv.maoN, c = ULT.dv.cab; return [lerp(c[0], m[0], 0.4) + 20, lerp(c[1] + 60, m[1] - 60, E.inOut(p)), lerp(1.6, 2.0, E.inOut(p))]; }, fim: TARDE7,
}, '1 Samuel 17:57');
// 113. "E Saul pergunta: 'De quem você é filho, meu jovem?'"
Pl(at(113), at(114), {
  set: (t) => campoC(t, { rei: [1620, 1.25], ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t) => davi7(t) + saulT(t, { pose: { ...SAUL_OUVE, tronco: 6, cab: 6, brN: { ang: [30, 100 + Math.sin(t * 4) * 8] } }, rosto: { giro: 0.6, abre: voz(t, 113, pw(113, 'whose') - 0.1), olhar: [0.6, 0.6], sobr: [-0.4, 0.6], piscar: piscar(t, 7) } }),
  cam: [[980, 560, 1.35], [1020, 540, 1.55]], fim: TARDE7,
}, '1 Samuel 17:58');
// 114. "E o rapaz responde: 'Sou filho de teu servo Jessé, de Belém.'"
Pl(at(114), at(115), {
  set: (t) => campoC(t, { foco: 'perto', ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t) => davi7(t, { x: 900, s: 1.1, rosto: { giro: 0.5, abre: voz(t, 114, pw(114, 'i') - 0.1), olhar: [0.6, -0.5], boca: 'sorri', piscar: piscar(t, 3) } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 40); return [c[0], c[1], lerp(1.9, 2.6, E.inOut(p))]; }, fim: TARDE7,
}, '1 Samuel 17:58');
