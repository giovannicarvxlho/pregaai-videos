// Planos 1: o gigante no vale (frases 0 a 26; 1 Samuel 17:1-11), com o ator de corpo inteiro e o vale em camadas (cine.js).
// Mundo: Israel à esquerda, filisteus à direita. Golias olha para a esquerda. Chão dos atores em y = 930.
const GX1 = 1280;                       // onde o gigante para, no meio do vale
const GRITA = (t, k = 1) => ({ ...GOL_PE, tronco: -3 * k, cab: -7 * k + Math.sin(t * 9) * 0.8, brN: { ang: [18 * k, 96 * k + Math.sin(t * 7) * 5] } });
const rostoG = (t, i, o = {}) => ({ giro: 0.55, abre: voz(t, i, o.a, o.b), boca: 'dentes', sobr: [1, -0.1], olhar: [0.5, 0.1], piscar: piscar(t, 5), ...o.r });
const ISR_F = [[380, 1.18, 2, 0.6, 30], [690, 1.3, 0, 0.7, 44], [1040, 1.2, 1, 0.66, 34], [1370, 1.26, 3, 0.62, 40]];

// 0. "Mandem-me um homem para lutar sozinho comigo." o rosto do gigante, gritando
Pl(0, at(1), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: GX1, s: 1.1, pose: GRITA(t), rosto: rostoG(t, 0) }),
  cam: (t, p) => { const c = noRosto('gl', -40, 30); return [c[0], c[1], lerp(1.75, 2.2, E.out(p)), tremer(t, pw(0, 'sozinho'), 7, 0.5)]; },
}, '1 Samuel 17:8');
// 1. "O grito atravessa o vale inteiro." o vale aberto, o gigante pequeno no meio
Pl(at(1), at(2), {
  set: (t) => valeC(t, {}),
  at: (t) => golC({ x: GX1, s: 0.5, pose: GRITA(t, 0.6), rosto: { giro: 0.6 } }),
  cam: [[1150, 600, 1.12], [700, 560, 0.86]], ez: E.out,
});
// 2. "Quem grita é um gigante de quase três metros, coberto de bronze." dos pés ao capacete
Pl(at(2), at(3), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: GX1, s: 1.1, rosto: { giro: 0.55, sobr: [0.9, 0], piscar: piscar(t, 5) } }),
  cam: (t, p) => { const k = E.inOut(prog(t, at(2), pw(2, 'coberto') + 0.3)); return [GX1 - 70, lerp(840, 330, k), lerp(1.9, 1.55, k)]; }, pp: 4,
}, '1 Samuel 17:4');
// 3. "Do outro lado, um exército inteiro fica parado."
Pl(at(3), at(4), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => fileiraIsr(t, ISR_F, { medo: 0.45 }),
  cam: [[620, 560, 1.32], [1000, 560, 1.32]], ez: (x) => x,
});
// 4. "Ninguém se mexe." um rosto só: os olhos procuram, ele engole em seco
Pl(at(4), at(5), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => fileiraIsr(t, [ISR_F[1]], { medo: 0.7, olhar: [lerp(0.9, -0.5, E.inOut(prog(t, at(4) + 0.3, at(4) + 0.9))), 0.1], rosto: { piscar: 0 } }),
  cam: (t, p) => { const c = noRosto('si0', 30, 40); return [c[0], c[1], lerp(2.5, 2.7, p)]; },
});
// 5. "Já faz quarenta dias." o sol atravessa o céu duas vezes sobre o vale parado
Pl(at(5), at(6), {
  set: (t, p) => { const u = (p * 2) % 1; return valeC(t, { sol: [lerp(200, 1750, u), 330 - Math.sin(u * Math.PI) * 190], ceu: 'dcCeu' }); },
  at: (t) => golC({ x: GX1, s: 0.5, rosto: { giro: 0.6 } }),
  cam: [[960, 560, 0.9], [960, 560, 0.96]], ez: (x) => x,
  fim: (t, p) => { const u = (p * 2) % 1, h = Math.pow(Math.abs(u - 0.5) * 2, 2); return { tom: '#F08A3C', tomOp: 0.1 + h * 0.5, sol: [lerp(200, 1750, u), 330 - Math.sin(u * Math.PI) * 190, 900, 0.4] }; },
}, '1 Samuel 17:16');
// 6. "Quarenta dias que ele aparece, de manhã e de tarde, e grita a mesma coisa." o mesmo quadro, de manhã e de tarde
const T6T = pw(6, 'tarde') - 0.25;
Pl(at(6), T6T, {
  set: (t) => valeC(t, { sol: [420, 300] }),
  at: (t, p, u) => { const ph = u * F_GOL, x = 1700 - ph * porCiclo(108, 0.8, 0.58); return golC({ x, s: 0.8, pose: GOL_ANDA(ph), rosto: { giro: 0.6 } }); },
  cam: (t, p) => [ULT.gl.cab[0] - 200, 590, 1.2], fim: { sol: [420, 300, 900, 0.4] },
});
Pl(T6T, at(7), {
  set: (t) => valeC(t, { ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t) => golC({ x: 1320, s: 0.8, pose: GRITA(t), rosto: rostoG(t, 6, { a: pw(6, 'grita') - 0.1 }) }),
  cam: [[1180, 590, 1.2], [1140, 580, 1.3]], fim: { sol: [1560, 420, 900, 0.5], tom: '#F08A3C', tomOp: 0.34 },
});
// 7. "E, em quarenta dias, ninguém teve coragem de ir." os soldados baixam os olhos
Pl(at(7), at(8), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false, ceu: 'dcCeuTarde', sol: [1560, 420] }),
  at: (t, p) => { const k = E.inOut(prog(t, pw(7, 'ninguém') - 0.2, pw(7, 'coragem') + 0.3)); return fileiraIsr(t, ISR_F.slice(0, 3), { medo: 0.35, olhar: [lerp(0.6, 0.1, k), lerp(0, 0.9, k)], cab: k * 13, rosto: { boca: 'triste', arreg: 0 } }); },
  cam: [[640, 540, 1.5], [700, 560, 1.72]], fim: { sol: [1560, 420, 900, 0.5], tom: '#F08A3C', tomOp: 0.34 },
});
// 8. "Os filisteus estavam acampados numa colina."
Pl(at(8), at(9), { set: (t) => valeC(t, {}), cam: [[1800, 500, 1.25], [2150, 470, 1.42]], ez: E.out }, '1 Samuel 17:3');
// 9. "Israel, em outra."
Pl(at(9), at(10), { set: (t) => valeC(t, {}), cam: [[150, 500, 1.25], [-200, 470, 1.42]], ez: E.out });
// 10. "E, no meio, o vale de Elá." desce para o fundo do vale e abre
Pl(at(10), at(11), { set: (t) => valeC(t, {}), cam: [[960, 760, 1.5], [960, 560, 0.84]], ez: E.out, pp: 5 });
// 11. "Do acampamento filisteu sai um guerreiro chamado Golias, da cidade de Gate." ele desce a colina e vem
const F_GOL = 0.62;
Pl(at(11), at(12), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * F_GOL, x = 2050 - ph * porCiclo(108, 0.95, 0.58); return golC({ x, s: 0.95, pose: GOL_ANDA(ph), rosto: { giro: 0.6, sobr: [0.9, 0] } }); },
  cam: (t, p) => [ULT.gl.cab[0] - lerp(60, 200, p), lerp(640, 600, p), lerp(1.34, 1.12, E.inOut(p))], pp: 6,
}, '1 Samuel 17:4');
// 12. "Dois metros e noventa centímetros de altura." ao lado do escudeiro, que bate no peito dele
Pl(at(12), at(13), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55, piscar: piscar(t, 5) } }) + escudeiroC({ x: 800, y: 950, s: 1.0, dir: -1, rosto: { giro: 0.6, piscar: piscar(t, 2) } }),
  cam: (t, p) => { const k = E.inOut(prog(t, at(12) + 0.2, at(13) - 0.3)); return [1010, lerp(700, 480, k), lerp(1.5, 1.28, k)]; },
});
// 13. "Capacete de bronze."
Pl(at(13), at(14), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55, piscar: piscar(t, 5), olhar: [0.5, 0] } }),
  cam: (t, p) => { const c = noRosto('gl', -20, -40); return [c[0], c[1], lerp(2.9, 3.15, p)]; },
}, '1 Samuel 17:5');
// 14. "Uma couraça de escamas de bronze que pesava sessenta quilos."
Pl(at(14), at(15), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, pose: { ...GOL_PE, tronco: Math.sin(t * 1.6) * 0.8 }, rosto: { giro: 0.55 } }),
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] - 20, c[1] + lerp(-30, 40, p), lerp(2.7, 2.45, p)]; },
}, '1 Samuel 17:5');
// 15. "Caneleiras de bronze, e um dardo pendurado nas costas." das pernas ao dardo
const T15D = pw(15, 'dardo') - 0.35;
Pl(at(15), T15D, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55 } }),
  cam: [[1150, 820, 2.5], [1190, 800, 2.7]], pp: 4,
}, '1 Samuel 17:6');
Pl(T15D, at(16), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55 } }),
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] + lerp(130, 170, p), c[1] - lerp(60, 110, p), 2.3]; },
});
// 16. "A lança dele tinha uma ponta de ferro de sete quilos e duzentos gramas." sobe pelo cabo até a ponta
Pl(at(16), at(17), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: 1180, s: 1.0, rosto: { giro: 0.55 } }),
  cam: (t, p) => { const m = ULT.gl.maoT, k = E.inOut(prog(t, at(16) + 0.1, pw(16, 'ferro') + 0.2)); return [m[0] - 10, lerp(m[1] + 60, m[1] - 490, k), lerp(2.3, 2.9, k)]; },
}, '1 Samuel 17:7');
// 17. "E, na frente dele, ia o escudeiro." os dois andando
Pl(at(17), at(18), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = 0.2 + u * F_GOL, x = 1700 - (ph - 0.2) * porCiclo(108, 0.9, 0.58), ph2 = u * 1.05; return golC({ x, s: 0.9, pose: GOL_ANDA(ph), rosto: { giro: 0.6 } }) + escudeiroC({ x: x - 430, y: 950, s: 0.9, dir: -1, pose: { ...passo(ph2, { S: 56 }), brN: { to: [70, -250] }, brT: { to: [84, -210] } }, rosto: { giro: 0.6 } }); },
  cam: (t, p) => [ULT.gl.cab[0] - 330, 640, 1.3], pp: 5,
}, '1 Samuel 17:7');
// 18. "Golias para diante das tropas de Israel e grita:" o vale aberto, ele para; Israel na colina
Pl(at(18), at(19), {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const k = E.out(prog(t, at(18), pw(18, 'para') + 0.5)), ph = k * 1.0, x = 1560 - ph * porCiclo(108, 0.62, 0.58); return golC({ x, s: 0.62, pose: mixPose(GOL_ANDA(ph), GOL_PE, E.inOut(prog(t, pw(18, 'para') + 0.2, pw(18, 'para') + 0.7))), rosto: { giro: 0.6 } }); },
  cam: [[900, 590, 1.0], [760, 570, 0.9]],
}, '1 Samuel 17:8');
// 19. "Por que vocês estão se posicionando para a batalha? Escolham um homem para lutar comigo."
const T19E = pw(19, 'escolham') - 0.2;
Pl(at(19), T19E, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: GX1, s: 1.0, pose: { ...GOL_PE, tronco: -2, brN: { ang: [30 + Math.sin(t * 5) * 6, 70 + Math.sin(t * 5 + 1) * 10] } }, rosto: rostoG(t, 19) }),
  cam: (t, p) => { const c = noRosto('gl', -90, 110); return [c[0], c[1], lerp(1.5, 1.62, p)]; },
}, '1 Samuel 17:8');
Pl(T19E, at(20), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => { const k = E.out(prog(t, T19E, T19E + 0.35)); return golC({ x: GX1, s: 1.0, pose: { ...GOL_PE, tronco: lerp(-2, 4, k), brN: { ang: [lerp(30, 78, k), lerp(70, 84, k)] } }, rosto: rostoG(t, 19, { r: { giro: 0.62 } }) }); },
  cam: (t, p) => { const c = noRosto('gl', -40, 40); return [c[0], c[1], lerp(2.05, 2.3, E.out(p))]; },
});
// 20. "Se ele puder lutar e matar-me, nós seremos seus escravos; todavia, se eu o vencer e o matar, vocês serão nossos escravos e nos servirão."
const T20T = pw(20, 'todavia') - 0.25, T20V = pw(20, 'vocês') - 0.2;
Pl(at(20), T20T, {
  set: (t) => valeC(t, {}),
  at: (t) => golC({ x: GX1, s: 0.95, pose: { ...GOL_PE, tronco: -1, brN: { ang: [-20 + Math.sin(t * 4) * 5, 100 + Math.sin(t * 4) * 8] } }, rosto: rostoG(t, 20) }),
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] - 130, c[1] - 30, lerp(1.2, 1.3, p)]; }, pp: 6,
}, '1 Samuel 17:9');
Pl(T20T, T20V, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => golC({ x: GX1, s: 1.0, pose: { ...GOL_PE, tronco: 3, cab: 4 }, rosto: rostoG(t, 20, { r: { sobr: [1, -0.3], giro: 0.5 } }) }),
  cam: (t, p) => { const c = noRosto('gl', -30, 36); return [c[0], c[1], lerp(2.4, 2.75, p)]; },
});
Pl(T20V, at(21), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t) => fileiraIsr(t, ISR_F, { medo: 0.75, recuo: 0 }),
  cam: [[900, 560, 1.42], [820, 560, 1.55]],
});
// 21. "Eu desafio hoje as tropas de Israel!" levanta a lança
Pl(at(21), at(22), {
  set: (t) => valeC(t, {}),
  at: (t) => { const k = EZ.over(prog(t, pw(21, 'desafio') - 0.15, pw(21, 'desafio') + 0.25)); return golC({ x: GX1, s: 1.0, pose: { ...GOL_PE, tronco: -4 * k, cab: -6 * k, brT: { to: [lerp(120, 60, k), lerp(-330, -560, k)] }, brN: { ang: [lerp(-4, -30, k), lerp(16, 60, k)] } }, rosto: rostoG(t, 21) }); },
  cam: (t, p) => { const c = ULT.gl.peito; return [c[0] - 60, c[1] - 90, lerp(1.25, 1.12, E.out(p)), tremer(t, pw(21, 'desafio') + 0.2, 10, 0.5)]; }, pp: 4,
}, '1 Samuel 17:10');
// 22. "Do lado de Israel, o rei Saul ouve." na frente da tenda
const SAUL_OUVE = { ...POSE.firme, brN: { ang: [6, 20] }, brT: { ang: [-4, 12] } };
Pl(at(22), at(23), {
  set: (t) => campoC(t, { rei: [1500, 1.2] }),
  at: (t) => saulC({ x: 900, y: 930, s: 1.0, pose: SAUL_OUVE, rosto: { giro: 0.6, olhar: [0.7, 0], piscar: piscar(t, 7), sobr: [-0.2, 0.2] } }),
  cam: (t, p) => { const c = ULT.sa.peito; return [c[0] + 120, c[1] - 30, lerp(1.25, 1.4, E.out(p))]; },
}, '1 Samuel 17:11');
// 23 e 24. "O homem mais alto de todo o povo. Os mais altos de Israel batiam nos ombros dele." (1 Samuel 9:2)
const SAUL_E2 = (t, o = {}) => saulC({ x: 960, y: 930, s: 1.06, pose: SAUL_OUVE, rosto: { giro: 0.6, olhar: [0.7, 0], piscar: piscar(t, 7) } }) +
  soldadoIsrC({ x: 650, y: 940, s: 1.06, alt: 0.9, pose: POSE.firme, propT: lancaS, propAtras: true, rosto: { giro: 0.5, olhar: [0.6, -0.4 * (o.olha || 0)], piscar: piscar(t, 2) } }, 0) +
  soldadoIsrC({ x: 1290, y: 944, s: 1.06, alt: 0.92, dir: -1, pose: POSE.firme, propT: lancaS, propAtras: true, rosto: { giro: 0.5, olhar: [0.6, -0.4 * (o.olha || 0)], piscar: piscar(t, 4) } }, 1);
Pl(at(23), at(24), {
  set: (t) => campoC(t, { foco: 'perto' }), at: (t) => SAUL_E2(t),
  cam: (t, p) => { const k = E.inOut(p); return [960, lerp(760, 520, k), lerp(1.5, 1.3, k)]; },
}, '1 Samuel 9:2');
Pl(at(24), at(25), {
  set: (t) => campoC(t, { foco: 'perto' }), at: (t, p) => SAUL_E2(t, { olha: E.out(prog(t, at(24), at(24) + 0.5)) }),
  cam: [[960, 470, 1.75], [960, 450, 1.95]],
}, '1 Samuel 9:2');
// 25. "Mas, quando ouve as palavras do filisteu, Saul fica atônito e apavorado." o rosto do rei
Pl(at(25), at(26), {
  set: (t) => campoC(t, { foco: 'perto' }),
  at: (t) => { const k = E.inOut(prog(t, pw(25, 'saul') - 0.3, pw(25, 'atônito') + 0.3)), tre = k * Math.sin(t * 34) * 1.6; return saulC({ x: 960 + tre, y: 930, s: 1.06, pose: { ...SAUL_OUVE, tronco: -4 * k, cab: 3 * k, brN: { ang: [6 - k * 16, 20 + k * 60] } }, rosto: { giro: 0.55, olhar: [0.7, 0], arreg: k * 0.95, sobr: [-0.6 * k, 0.8 * k], boca: k > 0.4 ? 'o' : 'reta', abre: k * 0.22, piscar: k < 0.3 ? piscar(t, 7) : 0 } }); },
  cam: (t, p) => { const c = noRosto('sa', 20, 30); return [c[0], c[1], lerp(2.0, 2.6, E.inOut(p))]; },
}, '1 Samuel 17:11');
// 26. "E todo o exército com ele." a fileira dá um passo para trás
Pl(at(26), at(27), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => fileiraIsr(t, ISR_F, { medo: 0.9, recuo: E.out(prog(t, at(26) + 0.2, at(26) + 0.9)) }),
  cam: [[860, 560, 1.36], [800, 570, 1.24]],
}, '1 Samuel 17:11');
