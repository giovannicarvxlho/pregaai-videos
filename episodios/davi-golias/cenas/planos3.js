// Planos 3: a carga, o acampamento e os irmãos (frases 41 a 60; 1 Samuel 17:17-31).
const sacoC = ({ CH, HIP }) => `<path d="M ${f1(CH[0] - 30)} ${f1(CH[1] + 6)} C ${f1(CH[0] - 120)} ${f1(CH[1] - 10)} ${f1(CH[0] - 140)} ${f1(CH[1] + 130)} ${f1(CH[0] - 70)} ${f1(CH[1] + 150)} C ${f1(CH[0] - 20)} ${f1(CH[1] + 150)} ${f1(CH[0] - 10)} ${f1(CH[1] + 60)} ${f1(CH[0] - 30)} ${f1(CH[1] + 6)} Z" fill="#B89A6A" ${stk(6)}/><path d="M ${f1(CH[0] - 96)} ${f1(CH[1] + 40)} q 30 30 60 6" fill="none" stroke="#8A6E44" stroke-width="5" stroke-linecap="round"/>`;
const COM_SACO = { brN: { to: [10, -310] } };          // a mão segura a boca do saco no ombro
const daviSaco = (o) => daviC({ y: 930, extra: { costas: sacoC }, ...o, pose: { ...(o.pose || POSE.pe), ...COM_SACO } });
const MADRUG = { sol: [1650, 520, 900, 0.5], tom: '#5878B8', tomOp: 0.4, vig: 1 };
const jesseP = (t, o = {}) => jesseC({ x: 640, y: 936, s: 1.1, pose: { ...POSE.pe, brN: { to: [64, -190] } }, propN: bordaoS, rosto: { giro: 0.6, piscar: piscar(t, 6), olhar: [0.6, 0.2] }, ...o });
const daviOuve = (t, o = {}) => daviC({ x: 1080, y: 930, s: 1.08, dir: -1, rosto: { giro: 0.55, piscar: piscar(t, 3), olhar: [0.6, -0.3] }, ...o });

// 41. "Um dia, Jessé chama o filho mais novo."
Pl(at(41), at(42), {
  set: (t) => casaC(t, {}),
  at: (t, p, u) => { const k = E.out(prog(t, at(41) + 0.2, at(41) + 0.7)), ph = u * 1.0, x = Math.max(1080, 1750 - ph * porCiclo(62, 1.08, 0.58)), chegou = x <= 1081; return jesseP(t, { pose: { ...POSE.pe, brN: { to: [64, -190] }, brT: { ang: [60 * k + Math.sin(t * 6) * 8 * k, 120 * k] } }, rosto: { giro: 0.6, abre: 0.3 * k * (1 - prog(t, at(41) + 1.2, at(41) + 1.5)), piscar: piscar(t, 6) } }) + daviOuve(t, { x, pose: chegou ? POSE.pe : passo(ph) }); },
  cam: [[900, 590, 1.15], [860, 580, 1.25]], fim: { sol: SOLB },
}, '1 Samuel 17:17');
// 42. "Pegue uma arroba de grãos tostados e dez pães e leve-os rapidamente para seus irmãos no acampamento."
Pl(at(42), at(43), {
  set: (t) => casaC(t, { foco: 'perto' }),
  at: (t) => jesseP(t, { pose: { ...POSE.pe, tronco: 3, brN: { to: [64, -190] }, brT: { ang: [50 + Math.sin(t * 3.2) * 10, 95 + Math.sin(t * 3.2 + 1) * 14] } }, rosto: { giro: 0.6, abre: voz(t, 42), olhar: [0.6, 0.2], piscar: piscar(t, 6) } }) + daviOuve(t),
  cam: (t, p) => { const c = noRosto('je', 150, 70); return [c[0], c[1], lerp(1.5, 1.62, p)]; }, fim: { sol: SOLB },
}, '1 Samuel 17:17');
// 43. "Leve também estes dez queijos ao comandante da unidade deles. Veja como estão seus irmãos." o rosto do pai
Pl(at(43), at(44), {
  set: (t) => casaC(t, { foco: 'perto' }),
  at: (t) => { const k = E.inOut(prog(t, pw(43, 'veja') - 0.3, pw(43, 'veja') + 0.3)); return jesseP(t, { rosto: { giro: 0.5, abre: voz(t, 43), olhar: [0.5, 0.2], sobr: [-0.5 * k, 0.5 * k], piscar: piscar(t, 6) } }); },
  cam: (t, p) => { const c = noRosto('je', 30, 50); return [c[0], c[1], lerp(2.2, 2.5, p)]; }, fim: { sol: SOLB },
}, '1 Samuel 17:18');
// 44. "Davi levanta de madrugada, deixa o rebanho com outro pastor e parte."
Pl(at(44), at(45), {
  set: (t) => belemC(t, { ceu: 'dcCeuTarde', sol: [1650, 520] }),
  at: (t, p, u) => { const ph = u * 0.95, x = 760 + ph * porCiclo(62, 0.92, 0.58); return rebanho(t, [[200, 990, 0.62, 1], [420, 950, 0.56, 1], [20, 950, 0.58, -1]]) + pastorC({ x: 560, y: 936, s: 0.95, pose: { ...POSE.pe, brN: { to: [66, -200] }, brT: { ang: [140 + Math.sin(t * 5) * 14, 170] } }, propN: bordaoS, rosto: { giro: 0.7, boca: 'sorri' } }) + daviSaco({ x, s: 0.92, pose: passo(ph), rosto: { giro: 0.8 } }); },
  cam: (t, p) => [lerp(900, 1100, p), 610, lerp(1.2, 1.05, p)], fim: MADRUG, pp: 6,
}, '1 Samuel 17:20');
// 45. "Chega no acampamento bem na hora em que o exército sai pra linha de batalha, com grito de guerra."
Pl(at(45), at(46), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { let s = ''; for (let i = 0; i < 5; i++) { const ph = u * 2.2 + i * 0.37, x = 300 + i * 260 + u * 400; s += soldadoIsrC({ x, y: 925 + (i % 2) * 14, s: 1.0, pose: { ...passo(ph, { corre: true }), brT: { to: [100, -290] } }, propT: lancaC({ ang: 14, emb: 250, cima: 330 }), propAtras: true, rosto: { giro: 0.8, abre: 0.5 + Math.sin(t * 9 + i) * 0.2, boca: 'dentes', sobr: [0.7, 0] } }, i); }
    const ph = u * 0.9; return daviSaco({ x: 80 + ph * porCiclo(62, 1.0, 0.58), y: 960, s: 1.0, pose: passo(ph), rosto: { giro: 0.75, arreg: 0.4, sobr: [-0.2, 0.5] } }) + s; },
  cam: (t, p, u) => [760 + u * 120, 600, lerp(1.08, 1.0, p)], pp: 5,
}, '1 Samuel 17:20');
// 46. "Israel de um lado. Os filisteus do outro."
const T46F = pw(46, 'os') - 0.25;
Pl(at(46), T46F, { set: (t) => valeC(t, {}), cam: [[250, 500, 1.3], [120, 490, 1.4]] }, '1 Samuel 17:21');
Pl(T46F, at(47), { set: (t) => valeC(t, {}), cam: [[1680, 500, 1.3], [1820, 490, 1.4]] }, '1 Samuel 17:21');
// 47. "Davi deixa a carga com quem cuidava dos suprimentos e corre até a linha, procurando os irmãos."
const T47C = pw(47, 'corre') - 0.2;
Pl(at(47), T47C, {
  set: (t) => campoC(t, { carroca: 1450 }),
  at: (t) => { const k = E.inOut(prog(t, at(47) + 0.3, pw(47, 'carga') + 0.5)); return soldadoIsrC({ x: 1150, y: 936, s: 1.05, dir: -1, lanca: false, pose: { ...POSE.pe, brN: { ang: [50 * k, 80 * k] }, brT: { ang: [40 * k, 70 * k] } }, rosto: { giro: 0.6, boca: 'sorri', piscar: piscar(t, 2) } }, 3) + (k < 0.9 ? daviSaco({ x: 820, s: 1.05, rosto: { giro: 0.6, piscar: piscar(t, 3) } }) : daviC({ x: 820, y: 930, s: 1.05, pose: { ...POSE.pe, brN: { ang: [40, 70] } }, rosto: { giro: 0.6, piscar: piscar(t, 3) } }) + `<g transform="translate(1010 940)"><path d="M -60 0 C -80 -90 -30 -140 0 -140 C 40 -140 80 -80 60 0 Z" fill="#B89A6A" ${stk(6)}/><path d="M -20 -134 q 20 -22 40 0" fill="none" ${stk(6)}/></g>`); },
  cam: [[1000, 600, 1.25], [1020, 590, 1.35]],
}, '1 Samuel 17:22');
Pl(T47C, at(48), {
  set: (t) => campoC(t, {}),
  at: (t, p, u) => { const ph = u * 2.4, x = 500 + ph * porCiclo(118, 1.0, 0.36) * 0.8; return daviC({ x, y: 930, s: 1.0, pose: passo(ph, { corre: true }), vento: 1, rosto: { giro: 0.8, olhar: [0.7, 0], sobr: [-0.2, 0.4] } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 120, 600, 1.3], pp: 4,
}, '1 Samuel 17:22');
// 48. "E, enquanto conversa com eles, o gigante aparece."
const T48G = pw(48, 'gigante') - 0.3;
const IRM3 = (t, o = {}) => eliabeC({ x: 1130, y: 930, s: 1.08, dir: -1, pose: { ...POSE.firme, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.55, piscar: piscar(t, 2), olhar: [0.5, 0.2], ...(o.r || {}) } }) +
  soldadoIsrC({ x: 1420, y: 940, s: 1.04, dir: -1, pose: { ...POSE.firme, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.5, piscar: piscar(t, 4), boca: 'sorri', ...(o.r || {}) } }, 2);
Pl(at(48), T48G, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => daviC({ x: 760, y: 930, s: 1.06, pose: { ...POSE.pe, brN: { ang: [40 + Math.sin(t * 4) * 8, 90 + Math.sin(t * 4) * 10] } }, rosto: { giro: 0.6, abre: 0.25 + Math.sin(t * 11) * 0.2, boca: 'sorri', piscar: piscar(t, 3) } }) + IRM3(t),
  cam: [[1000, 580, 1.35], [1040, 570, 1.45]],
}, '1 Samuel 17:23');
Pl(T48G, at(49), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * F_GOL, x = 1900 - ph * porCiclo(108, 0.6, 0.58); return golC({ x, s: 0.6, pose: GOL_ANDA(ph), rosto: { giro: 0.6 } }) + escudeiroC({ x: x - 290, y: 944, s: 0.6, dir: -1, pose: { ...passo(u * 1.05, { S: 56 }), brN: { to: [70, -250] }, brT: { to: [84, -210] } }, rosto: { giro: 0.6 } }); },
  cam: [[1250, 600, 0.95], [1350, 610, 1.15]],
}, '1 Samuel 17:23');
// 49. "Golias avança e grita o desafio de sempre."
Pl(at(49), at(50), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = E.out(prog(t, pw(49, 'grita') - 0.2, pw(49, 'grita') + 0.2)); return golC({ x: GX1, s: 1.0, pose: GRITA(t, k), rosto: rostoG(t, 49, { a: pw(49, 'grita') - 0.1 }) }); },
  cam: (t, p) => { const c = noRosto('gl', -60, 60); return [c[0], c[1], lerp(1.7, 2.0, E.out(p))]; },
}, '1 Samuel 17:23');
// 50. "E Davi ouve."
Pl(at(50), at(51), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => daviC({ x: 900, y: 930, s: 1.1, rosto: { giro: lerp(0.3, 0.7, E.inOut(prog(t, at(50), at(50) + 0.5))), olhar: [0.7, 0], sobr: [0.6 * p, -0.1], piscar: 0 } }),
  cam: (t, p) => { const c = noRosto('dv', 20, 30); return [c[0], c[1], lerp(2.3, 2.6, p)]; },
}, '1 Samuel 17:23');
// 51. "Na mesma hora, os soldados em volta dele fogem com muito medo." eles correm para trás; Davi fica
Pl(at(51), at(52), {
  set: (t) => valeC(t, { tropas: false }),
  at: (t, p, u) => { const k = Math.max(0, t - (pw(51, 'soldados') - 0.2)); let tras = '', fr = ''; [[1300, 0], [1080, 1], [620, 2], [1500, 3]].forEach(([x0, i], n) => { const ph = k * 2.3 + n * 0.3, x = x0 - (k > 0 ? ph * porCiclo(118, 1.0, 0.36) * 0.8 - n * 0.3 * 0 : 0); const a = soldadoIsrC({ x, y: 920 + n * 12, s: 1.0, dir: -1, pose: k > 0 ? passo(ph, { corre: true }) : POSE.firme, rosto: { giro: 0.8, arreg: 0.9, boca: 'o', abre: 0.5, sobr: [-0.5, 0.8] } }, i); if (n % 2) fr += a; else tras += a; });
    return tras + daviC({ x: 900, y: 932, s: 1.0, rosto: { giro: 0.7, olhar: [0.7, 0], sobr: [0.5, 0] } }) + fr; },
  cam: [[900, 600, 1.15], [860, 600, 1.05]], pp: 6,
}, '1 Samuel 17:24');
// 52. "'Vocês viram aquele homem?', eles dizem. 'O rei dará grandes riquezas a quem o matar. Também lhe dará sua filha em casamento.'"
const T52R = pw(52, 'rei') - 0.3;
const DOIS52 = (t, a, b) => soldadoIsrC({ x: 780, y: 936, s: 1.1, lanca: false, pose: { ...POSE.pe, quadril: [0, 30], tronco: 8, brN: { ang: [24, 124 + Math.sin(t * 6) * 5] }, brT: { ang: [10, 110] }, peN: [-50, 0, 0], peT: [40, 0, 0] }, rosto: { giro: 0.6, arreg: 0.6, abre: a, boca: 'o', sobr: [-0.4, 0.6], olhar: [0.7, 0] } }, 1) +
  soldadoIsrC({ x: 1150, y: 940, s: 1.1, dir: -1, lanca: false, pose: { ...POSE.pe, quadril: [0, 30], tronco: 6, peN: [-50, 0, 0], peT: [40, 0, 0], brN: { ang: [20, 70] } }, rosto: { giro: 0.55, arreg: 0.5, abre: b, sobr: [-0.3, 0.5], olhar: [0.5, 0], piscar: piscar(t, 2) } }, 3);
Pl(at(52), T52R, {
  set: (t) => campoC(t, { foco: 'perto' }), at: (t) => DOIS52(t, voz(t, 52), 0),
  cam: [[960, 600, 1.4], [940, 590, 1.5]],
}, '1 Samuel 17:25');
Pl(T52R, at(53), {
  set: (t) => campoC(t, { foco: 'perto' }), at: (t) => DOIS52(t, 0, voz(t, 52)),
  cam: (t, p) => { const c = noRosto('si3', -60, 50); return [c[0], c[1], lerp(1.9, 2.15, p)]; },
}, '1 Samuel 17:25');
// 53. "Davi pergunta aos soldados que estão do lado dele:"
Pl(at(53), at(54), {
  set: (t) => campoC(t, {}),
  at: (t, p) => { const k = E.inOut(prog(t, at(53), at(53) + 0.6)); return DOIS52(t, 0, 0) + daviC({ x: lerp(1700, 1480, k), y: 934, s: 1.08, dir: -1, pose: k < 1 ? passo(k * 1.2) : POSE.pe, rosto: { giro: 0.6, sobr: [0.4, 0], olhar: [0.6, 0] } }); },
  cam: [[1100, 600, 1.2], [1140, 590, 1.3]],
}, '1 Samuel 17:26');
// 54. "'O que receberá o homem que matar esse filisteu? Quem é esse filisteu incircunciso para desafiar os exércitos do Deus vivo?'"
const T54Q = pw(54, 'quem') - 0.3, T54D = pw(54, 'desafiar') - 0.2;
const DAVI_FALA = (t, k = 1) => ({ ...POSE.pe, tronco: 4, brN: { ang: [36 + Math.sin(t * 4.2) * 8 * k, 96 + Math.sin(t * 4.2 + 1) * 12 * k] }, brT: { ang: [10, 50] } });
Pl(at(54), T54Q, {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => daviC({ x: 960, y: 930, s: 1.1, dir: -1, pose: DAVI_FALA(t), rosto: { giro: 0.55, abre: voz(t, 54), sobr: [0.4, 0], olhar: [0.6, 0], piscar: piscar(t, 3) } }),
  cam: (t, p) => { const c = noRosto('dv', -50, 90); return [c[0], c[1], lerp(1.6, 1.72, p)]; },
}, '1 Samuel 17:26');
Pl(T54Q, T54D, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => daviC({ x: 900, y: 930, s: 1.1, pose: { ...POSE.pe, tronco: 3, brN: { ang: [84, 88] }, brT: { ang: [-6, 20] } }, rosto: { giro: 0.7, abre: voz(t, 54), sobr: [0.8, -0.2], olhar: [0.7, 0] } }),
  cam: (t, p) => { const c = noRosto('dv', 40, 40); return [c[0], c[1], lerp(2.1, 2.4, p)]; },
}, '1 Samuel 17:26');
Pl(T54D, at(55), {
  set: (t) => valeC(t, {}),
  at: (t) => daviC({ x: 760, y: 930, s: 0.95, pose: { ...POSE.pe, tronco: 3, brN: { ang: [84, 88] }, brT: { ang: [-6, 20] } }, rosto: { giro: 0.75, abre: voz(t, 54), sobr: [0.8, -0.2] } }) + golC({ x: 1760, s: 0.52, rosto: { giro: 0.6 } }),
  cam: [[1100, 590, 1.15], [1160, 580, 1.0]], ez: E.out,
}, '1 Samuel 17:26');
// 55. "Eliabe, o irmão mais velho, escuta."
const eliabeS = (t, o = {}) => eliabeC({ x: 1160, y: 930, s: 1.12, dir: -1, pose: { ...POSE.firme, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.55, piscar: piscar(t, 2), olhar: [0.6, 0.1] }, ...o });
Pl(at(55), at(56), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t, p) => eliabeS(t, { rosto: { giro: lerp(0.95, 0.5, E.inOut(prog(t, pw(55, 'escuta') - 0.5, pw(55, 'escuta') + 0.1))), olhar: [0.6, 0.1], sobr: [0.3, 0] } }),
  cam: (t, p) => { const c = noRosto('el', -40, 70); return [c[0], c[1], lerp(1.7, 1.9, p)]; },
}, '1 Samuel 17:28');
// 56. "E fica muito irritado."
Pl(at(56), at(57), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t, p) => { const k = E.out(prog(t, at(56), pw(56, 'irritado'))); return eliabeS(t, { rosto: { giro: 0.5, olhar: [0.6, 0.2], sobr: [k, -0.3 * k], boca: 'triste', piscar: 0 } }); },
  cam: (t, p) => { const c = noRosto('el', -10, 30); return [c[0], c[1], lerp(2.4, 2.8, E.out(p))]; },
}, '1 Samuel 17:28');
// 57. "'Por que você veio até aqui? Com quem deixou aquelas poucas ovelhas no deserto? Você veio só para ver a batalha.'"
const T57C = pw(57, 'com') - 0.3, T57V = pw(57, 'você#2') - 0.25;
const BRONCA = (t) => eliabeS(t, { x: 1120, pose: { ...POSE.firme, tronco: 8, cab: 6, brT: { to: [86, -250] }, brN: { ang: [62 + Math.sin(t * 7) * 6, 58 + Math.sin(t * 7) * 8] } }, rosto: { giro: 0.6, abre: voz(t, 57), boca: 'dentes', sobr: [1, -0.3], olhar: [0.6, 0.5] } });
const DAVI57 = (t) => daviC({ x: 760, y: 934, s: 1.08, pose: { ...POSE.pe, tronco: -3, cab: -6 }, rosto: { giro: 0.6, olhar: [0.6, -0.6], sobr: [-0.3, 0.3], piscar: piscar(t, 3) } });
Pl(at(57), T57C, { set: (t) => campoC(t, {}), at: (t) => DAVI57(t) + BRONCA(t), cam: [[940, 570, 1.35], [950, 560, 1.45]] }, '1 Samuel 17:28');
Pl(T57C, T57V, { set: (t) => campoC(t, { foco: 'perto' }), at: (t) => BRONCA(t), cam: (t, p) => { const c = noRosto('el', -30, 40); return [c[0], c[1], lerp(2.2, 2.45, p)]; } }, '1 Samuel 17:28');
Pl(T57V, at(58), { set: (t) => campoC(t, {}), at: (t) => DAVI57(t) + BRONCA(t), cam: [[900, 560, 1.6], [880, 560, 1.7]] }, '1 Samuel 17:28');
// 58. "'O que fiz agora?', Davi responde. 'Será que não posso nem mesmo conversar?'" abre os braços
Pl(at(58), at(59), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = EZ.over(prog(t, at(58) + 0.1, at(58) + 0.45)); return daviC({ x: 900, y: 930, s: 1.1, pose: { ...POSE.pe, tronco: -2, brN: { ang: [lerp(8, 44, k), lerp(18, 110, k)] }, brT: { ang: [lerp(-6, 30, k), lerp(8, 100, k)] } }, rosto: { giro: 0.55, abre: voz(t, 58), sobr: [-0.4, 0.7], olhar: [0.6, -0.4], piscar: piscar(t, 3) } }); },
  cam: (t, p) => { const c = noRosto('dv', 30, 80); return [c[0], c[1], lerp(1.7, 1.85, p)]; },
}, '1 Samuel 17:29');
// 59. "E vira pra outro soldado, e pergunta de novo."
Pl(at(59), at(60), {
  set: (t) => campoC(t, {}),
  at: (t) => { const v = t >= pw(59, 'vira') + 0.15; return soldadoIsrC({ x: 520, y: 936, s: 1.08, pose: { ...POSE.firme, brT: { to: [86, -250] } }, propT: lancaS, propAtras: true, rosto: { giro: 0.55, piscar: piscar(t, 2), sobr: [-0.2, 0.4] } }, 4) + daviC({ x: 900, y: 930, s: 1.08, dir: v ? -1 : 1, pose: v ? DAVI_FALA(t) : POSE.pe, rosto: { giro: v ? 0.6 : 0.4, abre: v ? voz(t, 59, pw(59, 'pergunta') - 0.2, fim(59) + 0.5) * 0.8 : 0, sobr: [0.3, 0] } }) + eliabeS(t, { x: 1300, rosto: { giro: 0.55, sobr: [0.9, -0.2], boca: 'triste' } }); },
  cam: [[920, 580, 1.3], [760, 580, 1.42]],
}, '1 Samuel 17:30');
// 60. "Até que as palavras dele chegam aos ouvidos do rei." um soldado corre até a tenda do rei
Pl(at(60), at(61), {
  set: (t) => campoC(t, { rei: [1560, 1.2] }),
  at: (t, p, u) => { const ph = u * 2.3, x = Math.min(800, 200 + ph * porCiclo(118, 1.0, 0.36) * 0.8), ch = x >= 799; return saulC({ x: 1160, y: 930, s: 1.02, dir: -1, pose: SAUL_OUVE, rosto: { giro: 0.6, piscar: piscar(t, 7), sobr: [ch ? -0.3 : 0, ch ? 0.5 : 0] } }) + soldadoIsrC({ x, y: 936, s: 1.0, lanca: false, pose: ch ? { ...POSE.pe, tronco: 10, brN: { ang: [60, 110] } } : passo(ph, { corre: true }), rosto: { giro: 0.7, abre: ch ? 0.3 + Math.sin(t * 12) * 0.2 : 0 } }, 2); },
  cam: [[820, 600, 1.1], [1020, 570, 1.4]],
}, '1 Samuel 17:31');
