// Planos 2: Belém e a unção (frases 27 a 40; 1 Samuel 16:1-13 e 17:12-15).
const SOLB = [420, 230, 900, 0.4];
const REB = [[300, 960, 0.62, 1], [520, 1000, 0.7, -1], [1380, 980, 0.66, -1], [1600, 940, 0.56, 1], [1150, 1010, 0.6, 1]];
const cajadoD = cajadoC({ ang: 4, emb: 150, cima: 190 });
const DAVI_CAJ = { ...POSE.pe, brN: { to: [70, -190] }, brT: { ang: [-6, 10] } };
const daviPastor = (t, o = {}) => daviC({ x: 900, y: 930, s: 1.1, pose: DAVI_CAJ, propN: cajadoD, vento: 0.3 + Math.sin(t * 1.4) * 0.15, rosto: { giro: 0.5, piscar: piscar(t, 3), boca: 'sorri', olhar: [0.4, 0] }, ...o });
const bordaoS = bordaoC(170, 170);
const SAM_PE = { ...POSE.pe, brN: { to: [66, -200] }, brT: { ang: [-4, 10] } };
const samuel = (t, o = {}) => samuelC({ x: 700, y: 930, s: 1.08, pose: SAM_PE, propN: bordaoS, rosto: { giro: 0.6, piscar: piscar(t, 6), olhar: [0.6, 0] }, ...o });
const eliabeCasa = (t, o = {}) => eliabeC({ x: 1180, y: 930, s: 1.1, dir: -1, tipo: 'tunica', extra: { cabeca: '' }, pose: { ...POSE.firme, tronco: -2 }, rosto: { giro: 0.55, piscar: piscar(t, 2), sobr: [0.3, 0], olhar: [0.5, 0] }, ...o });

// 27. "Longe dali, em Belém, um velho chamado Jessé tinha oito filhos."
const T27J = pw(27, 'um') - 0.3;
Pl(at(27), T27J, { set: (t) => belemC(t, {}), at: (t) => rebanho(t, REB.slice(0, 3)), cam: [[700, 600, 1.0], [1250, 520, 1.5]], ez: E.inOut, fim: { sol: SOLB } }, '1 Samuel 17:12');
Pl(T27J, at(28), {
  set: (t) => casaC(t, {}),
  meio: (t) => { let s = ''; for (let i = 0; i < 7; i++) s += irmaoC({ x: 1040 + i * 150, y: 900, s: 0.82 - (i % 2) * 0.03, dir: -1, rosto: { giro: 0.5, piscar: piscar(t, i) } }, i); return s; }, meioF: null,
  at: (t) => jesseC({ x: 620, y: 940, s: 1.12, pose: { ...POSE.pe, brN: { to: [64, -190] } }, propN: bordaoS, rosto: { giro: 0.5, piscar: piscar(t, 6), boca: 'sorri' } }),
  cam: (t, p) => { const k = E.inOut(prog(t, pw(27, 'oito') - 0.5, pw(27, 'oito') + 0.4)); return [lerp(700, 1120, k), lerp(600, 580, k), lerp(1.55, 0.98, k)]; }, fim: { sol: SOLB },
}, '1 Samuel 17:12');
// 28. "Os três mais velhos estavam no exército de Saul."
Pl(at(28), at(29), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { let s = ''; [[0, 1.06], [1, 1.0], [2, 0.98]].forEach(([i, k], n) => { const ph = u * 0.95 + n * 0.33, x = 500 + n * 330 + u * 110; s += (n === 0 ? eliabeC : (o) => soldadoIsrC(o, i + 2))({ x, y: 930 + n * 8, s: k * 1.05, pose: { ...passo(ph), brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.7, piscar: piscar(t, n) } }); }); return s; },
  cam: (t, p, u) => [900 + u * 110, 590, 1.25],
}, '1 Samuel 17:13');
// 29. "O mais novo ficava com as ovelhas do pai."
Pl(at(29), at(30), { set: (t) => belemC(t, {}), at: (t) => rebanho(t, REB) + daviPastor(t, { s: 0.8 }), cam: [[960, 640, 1.05], [930, 640, 1.22]], fim: { sol: SOLB } }, '1 Samuel 17:15');
// 30. "O nome dele era Davi."
Pl(at(30), at(31), { set: (t) => belemC(t, { foco: 'perto' }), at: (t) => rebanho(t, REB.slice(0, 2)) + daviPastor(t), cam: (t, p) => { const c = ULT.dv.peito; return [c[0] + 40, c[1] - 40, lerp(1.5, 1.7, E.out(p))]; }, fim: { sol: SOLB } });
// 31. "Um rapaz ruivo, de belos olhos e boa aparência." o rosto
Pl(at(31), at(32), {
  set: (t) => belemC(t, { foco: 'perto' }),
  at: (t) => daviPastor(t, { rosto: { giro: lerp(0.5, 0.3, E.inOut(prog(t, at(31), pw(31, 'olhos')))), piscar: piscar(t, 3), boca: 'sorri', olhar: [0.3, 0] } }),
  cam: (t, p) => { const c = noRosto('dv', 10, 30); return [c[0], c[1], lerp(2.5, 2.9, p)]; }, fim: { sol: SOLB },
}, '1 Samuel 16:12');
// 32. "Um tempo antes, o profeta Samuel tinha ido até a casa de Jessé." (tom de lembrança: fim de tarde)
const TARDE = { sol: [380, 300, 900, 0.5], tom: '#F0A050', tomOp: 0.26 };
Pl(at(32), at(33), {
  set: (t) => casaC(t, { sol: [380, 300] }),
  at: (t, p, u) => { const ph = u * 0.8, x = 300 + ph * porCiclo(62, 1.0, 0.58); return samuel(t, { x, s: 1.0, pose: { ...passo(ph), brN: { to: [66, -200] } } }); },
  cam: (t, p) => [ULT.sm.cab[0] + 330, 600, lerp(1.22, 1.1, p)], fim: TARDE,
}, '1 Samuel 16:4');
// 33. "Viu o filho mais velho, Eliabe, e pensou que era ele o escolhido."
Pl(at(33), at(34), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  at: (t) => { const k = E.out(prog(t, pw(33, 'eliabe') - 0.2, pw(33, 'eliabe') + 0.4)); return samuel(t, { rosto: { giro: 0.6, olhar: [0.7, -0.5 * k], sobr: [-0.3 * k, 0.7 * k], boca: k > 0.5 ? 'sorri' : 'reta', piscar: piscar(t, 6) }, pose: { ...SAM_PE, cab: -6 * k } }) + eliabeCasa(t); },
  cam: (t, p) => { const k = E.inOut(prog(t, pw(33, 'eliabe') - 0.3, pw(33, 'eliabe') + 0.5)); return [lerp(820, 1040, k), lerp(560, 500, k), lerp(1.4, 1.6, k)]; }, fim: TARDE,
}, '1 Samuel 16:6');
// 34. "E Deus disse a Samuel: 'O homem vê a aparência, mas o Senhor vê o coração.'" Samuel olha para cima; a luz desce
Pl(at(34), at(35), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  at: (t) => { const k = E.inOut(prog(t, at(34), pw(34, 'samuel') + 0.3)); return samuel(t, { x: 900, rosto: { giro: 0.5, olhar: [0.3, -0.9 * k], sobr: [-0.3, 0.5 * k], piscar: piscar(t, 6) }, pose: { ...SAM_PE, cab: -12 * k } }); },
  cam: (t, p) => { const c = noRosto('sm', 0, 60); return [c[0], c[1], lerp(1.9, 2.3, E.inOut(p))]; },
  por: (t, p) => `<path d="M 700 -40 L 1220 -40 L 1500 1120 L 420 1120 Z" fill="#FFF3CC" opacity="${r3(0.3 * E.inOut(prog(t, pw(34, 'samuel'), pw(34, 'coração'))))}" filter="url(#dcBlur22)" style="mix-blend-mode:screen"/>`,
  fim: TARDE,
}, '1 Samuel 16:7');
// 35. "Jessé foi trazendo os filhos, um por um." passam diante de Samuel
Pl(at(35), at(36), {
  set: (t) => casaC(t, { sol: [380, 300] }),
  at: (t, p, u) => { let s = samuel(t, { x: 560, rosto: { giro: 0.6, olhar: [0.7, 0], piscar: piscar(t, 6) } }); for (let i = 0; i < 4; i++) { const ph = u * 0.9 + i * 0.4, x = 1900 + i * 300 - (u + 1.2) * 330; s += irmaoC({ x, y: 936, s: 1.04, dir: -1, pose: passo(ph), rosto: { giro: 0.7, piscar: piscar(t, i) } }, i + 1); } return s + jesseC({ x: 1560, y: 950, s: 1.06, dir: -1, pose: { ...POSE.pe, brN: { ang: [50, 80] } }, rosto: { giro: 0.6, piscar: piscar(t, 1) } }); },
  cam: [[1000, 590, 1.12], [960, 590, 1.2]], fim: TARDE,
}, '1 Samuel 16:10');
// 36. "E nenhum deles era o escolhido." Samuel balança a cabeça
Pl(at(36), at(37), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  at: (t, p, u) => samuel(t, { x: 900, rosto: { giro: clamp(0.55 + Math.sin(u * 7.5) * 0.3 * (1 - p * 0.4)), boca: 'triste', sobr: [-0.3, 0.2], olhar: [0.4, 0.3], piscar: piscar(t, 6) } }),
  cam: (t, p) => { const c = noRosto('sm', 0, 50); return [c[0], c[1], lerp(2.1, 2.25, p)]; }, fim: TARDE,
}, '1 Samuel 16:10');
// 37. "Até que mandaram buscar o caçula, que estava no campo com as ovelhas." Davi vem correndo do pasto
Pl(at(37), at(38), {
  set: (t) => belemC(t, { ceu: 'dcCeuTarde', sol: [380, 330] }),
  at: (t, p, u) => { const ph = u * 2.3, x = 200 + ph * porCiclo(118, 0.9, 0.36) * 0.8; return rebanho(t, [[-200, 980, 0.6, 1], [80, 1000, 0.66, 1], [-460, 950, 0.56, 1]].map(([a, b, c, d]) => [a + u * 20, b, c, d])) + daviC({ x, y: 930, s: 0.9, pose: { ...passo(ph, { corre: true }), brN: { to: [80, -200] } }, propN: cajadoD, vento: 1, rosto: { giro: 0.75, boca: 'sorri', abre: 0.2 } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 150, 620, 1.2], pp: 6, fim: TARDE,
}, '1 Samuel 16:11');
// 38. "Samuel pegou o chifre cheio de óleo e ungiu Davi ali mesmo, na frente dos irmãos."
const chifreC = (derrama) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(lerp(-20, 115, derrama))})"><path d="M -16 6 C -30 -40 -10 -90 34 -112 C 20 -76 22 -40 18 6 Z" fill="#E9DDBF" ${stk(5)}/><path d="M -17 4 L 19 4" stroke="#8A6440" stroke-width="9" stroke-linecap="round"/></g>`;
const T38U = pw(38, 'ungiu') - 0.3;
Pl(at(38), at(39), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  meio: (t) => { let s = ''; for (let i = 0; i < 5; i++) s += irmaoC({ x: 300 + i * 330, y: 900, s: 0.86, dir: i < 3 ? 1 : -1, rosto: { giro: 0.4, piscar: piscar(t, i), sobr: [-0.2, 0.5], olhar: [i < 3 ? 0.6 : 0.6, 0] } }, i); return s; },
  at: (t) => { const k = E.inOut(prog(t, at(38) + 0.2, T38U)), d = E.inOut(prog(t, T38U, T38U + 0.5)), ajo = E.inOut(prog(t, at(38), at(38) + 0.6));
    const oleo = d > 0.6 ? `<path d="M ${f1(ULT.sm ? ULT.sm.maoN[0] + 34 : 0)} ${f1(ULT.sm ? ULT.sm.maoN[1] + 20 : 0)} q 6 40 0 ${f1(70 * prog(t, T38U + 0.3, T38U + 0.6))}" fill="none" stroke="#F2C24A" stroke-width="8" stroke-linecap="round" opacity="${r3(1 - prog(t, T38U + 1.6, T38U + 2.2))}"/>` : '';
    const dv = daviC({ x: 1040, y: 930, s: 1.08, dir: -1, bolsa: false, pose: { ...POSE.pe, quadril: [0, 60 * ajo], tronco: 6 * ajo, cab: 8 * d, peN: [-70, 0, 0], peT: [50, 0, 0], brN: { ang: [10, 30] }, brT: { ang: [0, 20] } }, rosto: { giro: 0.6, piscar: Math.max(d, piscar(t, 3)), boca: 'reta' } });
    return dv + samuel(t, { x: 760, pose: { ...POSE.pe, tronco: 4 * k, brN: { to: [lerp(60, 150, k), lerp(-200, -420, k)] }, brT: { ang: [-4, 10] } }, propN: chifreC(d), rosto: { giro: 0.65, olhar: [0.6, 0.3], boca: 'sorri', piscar: piscar(t, 6) } }) + oleo; },
  cam: (t, p) => [900, lerp(600, 540, E.inOut(p)), lerp(1.35, 1.6, E.inOut(p))], fim: TARDE,
}, '1 Samuel 16:13');
// 39. "E, a partir daquele dia, o Espírito do Senhor veio sobre ele." o rosto de Davi, a luz de cima, o vento
Pl(at(39), at(40), {
  set: (t) => casaC(t, { foco: 'perto', sol: [380, 300] }),
  at: (t, p) => { const k = E.inOut(prog(t, pw(39, 'espírito') - 0.4, pw(39, 'veio') + 0.3)); return daviC({ x: 960, y: 930, s: 1.1, bolsa: false, vento: k * (0.8 + Math.sin(t * 5) * 0.2), pose: { ...POSE.pe, cab: -8 * k, tronco: 2 - 3 * k }, rosto: { giro: 0.35, piscar: k > 0.2 && k < 0.98 ? 1 : 0, olhar: [0.2, -0.6], boca: 'sorri' } }); },
  cam: (t, p) => { const c = noRosto('dv', 0, 40); return [c[0], c[1], lerp(2.0, 2.5, E.inOut(p))]; },
  por: (t, p) => `<path d="M 640 -40 L 1280 -40 L 1560 1120 L 360 1120 Z" fill="#FFF3CC" opacity="${r3(0.42 * E.inOut(prog(t, pw(39, 'espírito') - 0.4, pw(39, 'veio') + 0.3)))}" filter="url(#dcBlur22)" style="mix-blend-mode:screen"/>`,
  fim: TARDE,
}, '1 Samuel 16:13');
// 40. "Mas Davi voltou pras ovelhas." o pasto no fim da tarde; ele anda no meio do rebanho
Pl(at(40), at(41), {
  set: (t) => belemC(t, { ceu: 'dcCeuTarde', sol: [1500, 400] }),
  at: (t, p, u) => { const ph = u * 0.9, x = 600 + ph * porCiclo(62, 0.78, 0.58); return rebanho(t, REB) + daviC({ x, y: 930, s: 0.78, pose: { ...passo(ph), brN: { to: [70, -190] } }, propN: cajadoD, rosto: { giro: 0.8 } }); },
  cam: [[900, 620, 1.2], [1000, 600, 0.98]], ez: E.out, fim: { sol: [1500, 400, 900, 0.55], tom: '#F08A3C', tomOp: 0.36 },
}, '1 Samuel 17:15');
