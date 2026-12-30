// Planos 1: o gancho e a apresentação (frases 0 a 8).
// 0. "Uns homens foram enterrar uma rainha e só acharam o crânio, os pés e as mãos." O que eles acharam nunca aparece.
const T0B = pw(0, 'all') - 0.3, T0C = pw(0, 'feet') - 0.35;
const coveiros = (t, u, o = {}) => {
  const A = anda(Math.min(u, o.para ?? 9), o.x ?? 1290, -1, 1.02, 0.72), par = u > (o.para ?? 9), k = o.susto || 0;
  const pA = par || o.parado ? { ...POSE.pe, tronco: 3 - 8 * k, cab: 14 - 6 * k } : A.pose;
  return servoC(1, { x: A.x + 260, y: 940, s: 1.0, dir: -1, pose: { ...(par || o.parado ? { ...POSE.pe, cab: 12, tronco: 2 - 8 * k } : passo(u * 0.72 + 0.3)), brN: { to: [78, -250] }, brT: { to: [92, -252] } }, propN: panoC, rosto: { giro: 0.6, olhar: [0.5, k ? 0.8 : 0.2], arreg: 0.9 * k, sobr: [-0.6 * k, 0.8 * k], boca: k > 0.3 ? 'o' : 'reta', abre: 0.3 * k } }) +
    servoC(0, { x: A.x, y: 950, s: 1.04, dir: -1, pose: { ...pA, brT: { to: [104, lerp(-330, -250, o.baixa || 0)] }, brN: { ang: [6 - 20 * k, 20 + 40 * k] } }, propT: tochaMao(t), rosto: { giro: 0.6, olhar: [0.5, k ? 0.9 : 0.2], arreg: k, sobr: [-0.7 * k, 0.8 * k], boca: k > 0.3 ? 'o' : 'reta', abre: 0.35 * k } });
};
const caesLonge = (t) => caoL(300 - t * 46, 772, 0.5, t, 0, { flip: true }) + caoL(430 - t * 42, 760, 0.44, t, 1.4, { flip: true }) + caoL(150 - t * 50, 768, 0.46, t, 2.2, { flip: true });
const luzTocha = () => (t, p, u, c) => luzTela(c, ULT.sv0.maoT[0], ULT.sv0.maoT[1] - 110, 260, 0.55);
const LT = () => [ULT.sv0.maoT[0] + 60, ULT.sv0.maoT[1] - 60, 520];
PlJ(0, T0B, {
  set: (t) => JZN(t), noite: true, luz: LT, fim: LUA_J, pp: 5,
  at: (t, p, u) => caesLonge(t) + coveiros(t, u),
  cam: (t, p) => [ULT.sv0.cab[0] - 90, lerp(620, 600, p), lerp(1.18, 1.42, p)], por: luzTocha(),
}, '2 Kings 9:35');
PlJ(T0B, T0C, {
  set: (t) => JZN(t), noite: true, luz: LT, fim: LUA_J,
  at: (t, p, u) => coveiros(t, 0, { x: 1000, parado: true, susto: EZ.snap(prog(t, pw(0, 'skull') - 0.15, pw(0, 'skull') + 0.3)), baixa: E.inOut(prog(t, T0B, T0B + 0.6)) }),
  cam: (t, p) => { const c = noRosto('sv0', 90, 60); return [c[0], c[1], lerp(1.75, 2.15, E.inOut(p))]; }, por: luzTocha(),
}, '2 Kings 9:35');
PlJ(T0C, at(1), {
  set: (t) => JZN(t), noite: true, luz: LT, fim: LUA_J, pp: camada(1.35, memo('jnTufoJ', () => { let s = ''; for (let i = 0; i < 26; i++) s += `<path d="M ${560 + i * 26} 1130 q ${-14 + (i % 5) * 7} -90 ${-34 + (i % 7) * 12} ${-150 - (i * 37) % 70}" fill="none" stroke="${i % 2 ? '#3E4A2E' : '#55613A'}" stroke-width="13" stroke-linecap="round"/>`; return s; }), 'dcBlur2'),
  at: (t, p, u) => coveiros(t, 0, { x: 1130 + E.out(prog(u, 0, 0.8)) * 60, parado: true, susto: 1, baixa: 0.9 }),
  cam: [[1080, 650, 1.55], [1090, 610, 1.3]], por: luzTocha(),
}, '2 Kings 9:35');
// 1. "E esse fim tinha sido anunciado mais de dez anos antes." Elias aponta, na vinha (1 Reis 21:23)
const T1B = pw(1, 'more') - 0.3;
const EL1 = (t, o = {}) => { const k = EZ.over(prog(t, at(1) + 0.25, at(1) + 0.7)); return eliasC({ x: 880, y: 930, s: 1.06, vento: 0.5 + Math.sin(t * 2) * 0.15, pose: { ...POSE.firme, tronco: 3, brT: { ang: [lerp(10, 92, k), lerp(20, 94, k)] } }, rosto: { giro: 0.62, abre: voz(t, 1), sobr: [0.8, -0.1], olhar: [0.6, 0] }, ...o }); };
PlJ(at(1), T1B, { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => EL1(t), cam: CR('el', 90, 70, 1.7, 1.95) }, '1 Kings 21:23');
PlJ(T1B, at(2), { set: (t) => vinhaC(t, {}), at: (t) => EL1(t, { x: 760 }) + acabeC({ x: 1230, y: 936, s: 1.0, dir: -1, pose: { ...POSE.pe, tronco: -4, cab: 5, brN: { ang: [18, 80] } }, rosto: { giro: 0.6, arreg: 0.6, sobr: [-0.5, 0.6] } }), cam: [[1000, 600, 1.45], [960, 590, 1.16]], ez: E.out, pp: 7 }, '1 Kings 21:23');
// 2. "Essa rainha fez um profeta pedir pra morrer. E mandou matar um homem que só disse não."
const T2B = pw(2, 'prophet') - 0.25, T2C = pw(2, 'she') - 0.3, T2D = pw(2, 'man') - 0.3, T2E = pw(2, 'simply') - 0.25;
const RAINHA = (t, o = {}) => jezabelC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.pe, tronco: 0, brN: { ang: [12, 84] }, brT: { ang: [16, 88] } }, rosto: { giro: 0.45, olhar: [0.5, 0], sobr: [0.5, 0.1], curva: 0.35, piscar: piscar(t, 4) }, ...o });
PlJ(at(2), T2B, { set: (t) => palacioJ(t, { trono: 960 }), fim: INTERIOR, at: (t) => RAINHA(t), cam: CR('jz', 10, 30, 1.9, 2.4) }, null);
PlJ(T2B, T2C, { set: (t) => desertoJ(t), fim: TARDE, meio: () => giestaC(1040, 900, 1.35), meioK: 1, meioF: null, at: (t) => eliasC({ x: 960, y: 945, s: 1.0, pose: { ...SENTA_J, tronco: 12, cab: 20 }, rosto: { giro: 0.5, olhar: [0.2, 0.9], sobr: [-0.7, 0.2], boca: 'triste', piscar: 0.35 } }), cam: CR('el', 20, 40, 1.3, 1.7) }, '1 Kings 19:4');
PlJ(T2C, T2D, { set: (t) => palacioJ(t, {}), fim: INTERIOR, at: (t) => { const k = EZ.over(prog(t, T2C + 0.05, T2C + 0.4)); return RAINHA(t, { pose: { ...POSE.pe, brN: { ang: [lerp(12, 66, k), lerp(84, 92, k)] } }, propN: cartaC(), rosto: { giro: 0.6, olhar: [0.6, 0], sobr: [0.7, 0] } }); }, cam: CP('jz', 'maoN', -50, -20, 2.2, 2.6) }, null);
const NAO = (t, o = {}) => naboteC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.pe, cab: 0, cabX: Math.sin((t - T2E) * 9) * 5 * (t > T2E ? 1 : 0), brN: { ang: [30, 138] } }, rosto: { giro: 0.5 + (t > T2E ? Math.sin((t - T2E) * 9) * 0.22 : 0), olhar: [0.5, 0], sobr: [0.2, 0.2], piscar: piscar(t, 2) }, ...o });
PlJ(T2D, T2E, { set: (t) => vinhaC(t, {}), at: (t) => NAO(t), cam: [[960, 610, 1.3], [970, 590, 1.45]], pp: parreirasFrente(2) }, null);
PlJ(T2E, at(3), { set: (t) => vinhaC(t, { foco: 'perto' }), at: (t) => NAO(t), cam: CR('nb', 10, 50, 2.1, 2.4) }, null);
// 3. "E, durante todo esse tempo, ela continuou no palácio." no trono, a câmera abre
const NO_TRONO = (t, o = {}) => jezabelC({ x: 965, y: 905, s: 0.98, pose: { quadril: [-10, 78], tronco: -3, peN: [52, 0, 0], peT: [80, 0, 0], brN: { ang: [20, 74] }, brT: { ang: [28, 80] } }, rosto: { giro: 0.4, olhar: [0.4, 0], sobr: [0.4, 0.1], curva: 0.3, piscar: piscar(t, 4) }, ...o });
PlJ(at(3), at(4), { set: (t) => palacioJ(t, { trono: 950 }), fim: INTERIOR, at: (t) => servoC(0, { x: 520, y: 930, s: 0.94, pose: { ...POSE.pe, cab: 8 }, rosto: { giro: 0.6, olhar: [0.6, 0.3] } }) + NO_TRONO(t) + servoC(2, { x: 1400, y: 930, s: 0.94, dir: -1, pose: { ...POSE.pe, cab: 8 }, rosto: { giro: 0.6, olhar: [0.6, 0.3] } }), cam: [[960, 560, 1.75], [960, 560, 1.08]], ez: E.inOut }, null);
// 4. "Você já viu alguém poderoso fazer uma injustiça e não pagar por isso?" um homem rico leva o cesto do pobre
const T4B = pw(4, 'unjust') - 0.35, T4C = pw(4, 'get') - 0.3;
const ricoJ = (o) => atorJ({ id: 'ri', tipo: 'longa', alt: 1.08, larg: 1.2, ...o, c: { skin: peleJ('#C68B59'), hair: '#2A1D16', hairType: 'cloth', cloth: '#7A2E4A', band: '#E4B750', beard: true, beardLen: 18, robe: '#5E3A6E', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A4A', rubor: false } });
const pobreJ = (o) => povoJ(0, { c: { robe: '#A0906E', hairType: 'short' }, ...o });
PlJ(at(4), T4B, { set: (t) => casaC(t, {}), at: (t) => { const k = E.inOut(prog(t, pw(4, 'someone') - 0.2, pw(4, 'powerful') + 0.3)), hx = lerp(960, 840, k); return pobreJ({ x: 1110, y: 930, s: 0.98, dir: -1, pose: { ...POSE.pe, tronco: 4 + 6 * k, brN: { to: [lerp(96, 120, k), -232] }, brT: { to: [lerp(110, 130, k), -236] } }, rosto: { giro: 0.6, arreg: 0.6 * k, sobr: [-0.6 * k, 0.6 * k] } }) + ricoJ({ x: 740, y: 930, s: 1.06, pose: { ...POSE.firme, tronco: 6 - 9 * k, brN: { to: [lerp(150, 92, k), -240] }, brT: { to: [lerp(160, 100, k), -246] } }, rosto: { giro: 0.6, sobr: [0.7, 0] } }) + cestoJ(hx, 706); }, cam: [[930, 600, 1.35], [900, 590, 1.55]] }, null);
PlJ(T4B, T4C, { set: (t) => casaC(t, { foco: 'perto' }), at: (t) => pobreJ({ x: 960, y: 930, s: 1.06, dir: -1, pose: { ...POSE.pe, tronco: 3, cab: 6, brN: { ang: [30, 70] }, brT: { ang: [34, 74] } }, rosto: { giro: 0.55, olhar: [0.7, 0.1], sobr: [-0.8, 0.3], boca: 'triste' } }), cam: CR('pv0', -10, 60, 1.9, 2.2) }, null);
PlJ(T4C, at(5), { set: (t) => casaC(t, {}), at: (t, p, u) => { const A = anda(u, 1010, 1, 1.12, 0.85); return pobreJ({ x: 560, y: 920, s: 0.9, pose: { ...POSE.pe, cab: 8, brN: { ang: [10, 24] } }, rosto: { giro: 0.6, olhar: [0.7, 0], sobr: [-0.7, 0.2], boca: 'triste' } }) + ricoJ({ ...A, y: 945, pose: { ...A.pose, brN: { to: [84, -238] }, brT: { to: [96, -242] } }, propN: cestoJ, rosto: { giro: 0.62, boca: 'sorri', olhar: [0.4, 0] } }); }, cam: [[880, 610, 1.3], [1010, 600, 1.42]] }, null);
// 5. "Essa é a história de Jezabel." ela vira o rosto para a câmera
PlJ(at(5), at(6), { set: (t) => palacioJ(t, { tochas: [420, 1500], cols: [200, 1720] }), fim: INTERIOR, at: (t) => { const k = E.inOut(prog(t, at(5) + 0.3, at(5) + 1.0)); return RAINHA(t, { rosto: { giro: lerp(0.8, 0.12, k), olhar: [lerp(0.7, 0, k), 0], sobr: [0.55, 0.1], curva: 0.4 * k, piscar: k > 0.3 && k < 0.6 ? 1 : 0 } }); }, cam: CR('jz', 0, 40, 1.7, 2.35) }, null);
// 6. "Ela era filha de um rei de fora de Israel. E se casou com o rei de Israel, Acabe." (1 Reis 16:31)
const T6B = pw(6, 'married') - 0.45, T6C = pw(6, 'ahab') - 0.35;
const paiJ = (o) => atorJ({ id: 'et', tipo: 'longa', alt: 1.04, larg: 1.15, ...o, c: { skin: peleJ('#C08A5C'), hair: '#6E665E', hairType: 'short', beard: true, beardLen: 30, robe: '#2F6E7A', sash: '#E4B750', trim: '#E4B750', shoe: '#2A3A42', rubor: false }, extra: { costas: capaC('#1F4A5E', 0.2), cabeca: coroaC() } });
PlJ(at(6), T6B, { set: (t) => carmeloC(t, {}), meio: (t) => palmeira(420, 860, 1.35, t) + palmeira(1560, 850, 1.1, t + 2), meioF: null, at: (t, p, u) => paiJ({ x: 780, y: 930, s: 1.04, pose: { ...POSE.pe, brN: { ang: [16, 60] } }, rosto: { giro: 0.5, olhar: [0.6, 0], curva: 0.3 } }) + jezabelC({ x: 1090, y: 930, s: 0.98, semCoroa: true, vento: 0.5 + 0.2 * Math.sin(t * 2), pintura: 0, pose: { ...POSE.pe, brN: { ang: [14, 60] } }, rosto: { giro: 0.5, olhar: [0.5, 0], curva: 0.2 } }), cam: [[940, 560, 1.18], [1010, 550, 1.55]] }, '1 Kings 16:31');
PlJ(T6B, T6C, { set: (t) => palacioJ(t, { jan: 960, cols: [430, 1490], tochas: [620, 1300] }), fim: INTERIOR, at: (t, p) => { const k = E.inOut(prog(t, T6B, T6B + 0.8)); return acabeC({ x: 780, y: 930, s: 1.04, pose: { ...POSE.pe, brN: { ang: [lerp(10, 42, k), lerp(20, 78, k)] } }, rosto: { giro: 0.6, olhar: [0.7, 0], boca: 'sorri' } }) + jezabelC({ x: 1140, y: 930, s: 1.0, dir: -1, pose: { ...POSE.pe, brN: { ang: [lerp(10, 40, k), lerp(20, 76, k)] } }, rosto: { giro: 0.55, olhar: [0.6, -0.1], curva: 0.5 } }); }, cam: [[960, 610, 1.25], [960, 600, 1.45]] }, '1 Kings 16:31');
PlJ(T6C, at(7), { set: (t) => palacioJ(t, { trono: 960, cols: [330, 1590] }), fim: INTERIOR, at: (t) => acabeC({ x: 960, y: 930, s: 1.06, pose: { ...POSE.firme, tronco: -2 }, rosto: { giro: 0.5, olhar: [0.4, 0], curva: 0.3 } }), cam: CR('ac', 10, 50, 1.8, 2.1) }, '1 Kings 16:31');
// 7. "E Acabe passou a adorar outro deus: Baal."
const T7B = pw(7, 'another') - 0.25;
const TEMPLO = (t, luz) => [...palacioJ(t, { cols: [240, 1760], tochas: [] }), camada(0.97, colunaBaalC(1180, 900, 0.95, luz) + braseiroJ(860, 900, t, 0.9) + braseiroJ(1500, 900, t + 2, 0.9))];
const ADORA = (t) => { const k = E.inOut(prog(t, pw(7, 'started') - 0.1, pw(7, 'worshiping') + 0.4)); return acabeC({ x: 700, y: 940, s: 1.0, pose: { ...AJOELHA, tronco: lerp(4, 34, k), cab: lerp(0, 16, k), brN: { ang: [lerp(40, 74, k), lerp(70, 40, k)] }, brT: { ang: [lerp(46, 80, k), lerp(76, 46, k)] } }, rosto: { giro: 0.65, olhar: [0.5, lerp(-0.4, 0.8, k)], piscar: k > 0.8 ? 1 : 0 } }); };
PlJ(at(7), T7B, { set: (t) => TEMPLO(t, 0), fim: INTERIOR, at: ADORA, cam: [[880, 640, 1.35], [850, 660, 1.6]] }, '1 Kings 16:31');
PlJ(T7B, at(8), { set: (t) => TEMPLO(t, E.out(prog(t, pw(7, 'baal') - 0.1, pw(7, 'baal') + 0.3))), fim: INTERIOR, at: ADORA, cam: [[1130, 520, 1.5], [1170, 200, 1.75]] }, '1 Kings 16:31');
// 8. "A Bíblia diz que ele se vendeu pra fazer o que o Senhor reprova, pressionado pela mulher." (1 Reis 21:25)
const T8B = pw(8, 'incited') - 0.3;
const COCHICHO = (t, o = {}) => acabeC({ x: 900, y: 905, s: 1.0, pose: { quadril: [-10, 78], tronco: 2, cab: 6, peN: [52, 0, 0], peT: [80, 0, 0], brN: { ang: [6, 62] }, brT: { ang: [12, 66] } }, rosto: { giro: 0.5, olhar: [o.ol ?? 0.2, 0.5], sobr: [-0.4, 0.1], curva: -0.3, piscar: piscar(t, 6) } }) + jezabelC({ x: 1150, y: 930, s: 0.98, dir: -1, pose: { ...POSE.pe, tronco: 13, cab: 6, brN: { ang: [4, 128] }, brT: { ang: [-4, 20] } }, rosto: { giro: 0.68, abre: voz(t, 8, T8B, fim(8)), olhar: [0.6, 0.2], sobr: [0.6, 0], curva: 0.3 } });
PlJ(at(8), T8B, { set: (t) => palacioJ(t, { trono: 890 }), fim: INTERIOR, at: (t) => COCHICHO(t, {}), cam: [[960, 610, 1.3], [940, 600, 1.7]] }, '1 Kings 21:25');
PlJ(T8B, at(9), { set: (t) => palacioJ(t, { trono: 890 }), fim: INTERIOR, at: (t) => COCHICHO(t, { ol: 0.7 }), cam: CR('jz', -90, 40, 2.2, 2.5) }, '1 Kings 21:25');
