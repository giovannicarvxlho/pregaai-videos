// Planos 3: Jerusalém e Herodes (frases 20 a 29; Mateus 2:1-8).
const T_ONDE = W_(20, 'onde'), T_VIMOS = W_(20, 'vimos'), T_PERG_ONDE = W_(23, 'pergunta'), T_QUIS = W_(28, 'pergunta'), T_PARA = W_(29, 'para');
// 20a. "Os magos chegam a Jerusalém perguntando:" os magos chegam ao portão
PlV(at(20), T_ONDE, { set: (t) => portaoC(t, { x: 1250, s: 1.5 }), noite: true, at: (t, p, u) => magosAndam(u, 560, { vel: 0.85 }),
  luz: (t) => luzQ(1250, 700, 480, 0.5), cam: (t, p) => [ULT.mg1.cab[0] + 150, lerp(680, 700, p), lerp(1.2, 1.4, E.inOut(p))] }, 'Mateus 2:1-2');
// 20b. ""Onde está o recém-nascido rei dos judeus?" o primeiro mago pergunta, de braço aberto; os moradores se olham
PlV(T_ONDE, T_VIMOS, { set: (t) => portaoC(t, { x: 1000, s: 1.5 }), noite: true,
  at: (t) => { const k = EZ.over(prog(t, T_ONDE, T_ONDE + 0.35)), v = E.inOut(prog(t, wtp(20, 'rei') - 0.2, wtp(20, 'rei') + 0.3));
    return povoC(1, { x: 1260, y: 926, dir: -1, rosto: { giro: lerp(0.6, 0.2, v), olhar: [lerp(0.6, -0.6, v), 0], sobr: [-0.3, 0.5], boca: 'o', abre: 0.15 } }) + povoC(0, { x: 1110, y: 934, dir: -1, rosto: { giro: lerp(0.6, 0.85, v) * 1, olhar: [0.6, 0], sobr: [-0.3, 0.5 * v] } }) +
      magoC(0, { x: 800, y: 932, pose: { ...POSE.pe, tronco: 4, brN: { ang: [lerp(10, 62, k), lerp(20, 96, k) + Math.sin(t * 5) * 5] } }, rosto: { giro: 0.62, olhar: [0.7, 0], abre: voz(t, 20, T_ONDE), sobr: [-0.2, 0.4] } }); },
  luz: (t) => luzQ(1000, 700, 520, 0.5), cam: [enq(980, 430, 830), enq(1000, 440, 800)] });
// 20c. "Vimos a sua estrela no Oriente e viemos adorá-lo." o mago de perto, olhando para cima; em "estrela", a câmera sobe até ela
PlV(T_VIMOS, at(21), { set: (t) => portaoC(t, { x: 1000, s: 1.5, estrela: [900, -80, 0.7, 0.9], estrelaK: 1 }), noite: true,
  at: (t) => magoC(0, { x: 860, y: 932, pose: { ...POSE.pe, cab: -8, brN: { to: [100, -440] } }, rosto: { giro: 0.6, olhar: [0.5, -0.8], abre: voz(t, 20, T_VIMOS), boca: 'sorri', sobr: [-0.2, 0.5] } }),
  cam: (t) => { const k = E.inOut(prog(t, wtp(20, 'estrela') - 0.3, wtp(20, 'estrela') + 0.6)), d = E.inOut(prog(t, wtp(20, 'viemos') - 0.2, at(21))); return [lerp(900, 900, k), lerp(lerp(560, 120, k), 520, d), lerp(lerp(2.0, 1.25, k), 1.9, d)]; } });
// 21. "Herodes fica perturbado." no trono: em "perturbado", ele se inclina de olhos arregalados
PlV(at(21), at(22), { set: (t) => palacioC(t, { trono: 950 }), fim: PALACIO,
  at: (t) => { const k = EZ.over(prog(t, wtp(21, 'perturbado') - 0.1, wtp(21, 'perturbado') + 0.2)); return herTrono(t, { pose: { tronco: lerp(-3, 12, k), cab: lerp(0, -6, k) }, rosto: { arreg: 0.9 * k, sobr: [lerp(0.7, -0.4, k), 0.8 * k], olhar: [0.6, 0], boca: k > 0.5 ? 'o' : 'reta', abre: 0.2 * k } }); },
  cam: (t, p) => { const c = ULT.he.cab; return [c[0] + 10, c[1] + 40, lerp(2.0, 2.7, EZ.over(prog(t, wtp(21, 'perturbado') - 0.1, wtp(21, 'perturbado') + 0.25)))]; } }, 'Mateus 2:3');
// 22. "E, com ele, toda a Jerusalém." uma rua de Jerusalém, de noite: os moradores cochicham, preocupados
PlV(at(22), at(23), { set: (t) => ruaC(t, {}), noite: true,
  at: (t) => [[700, 0, 1, 0.3], [860, 1, -1, 0.6], [1080, 2, 1, 0.9], [1230, 3, -1, 0.2]].map(([x, i, d, f]) => povoC(i, { id: 'rv' + i, x, y: 930 + (i % 2) * 8, dir: d, pose: { ...POSE.pe, tronco: 5, brN: { ang: [30, 80 + Math.sin(t * 4 + i) * 10] } }, rosto: { giro: 0.75, olhar: [0.7, 0], sobr: [-0.4, 0.6], abre: 0.25 * (0.5 + 0.5 * Math.sin(t * 9 + i * 2)), boca: 'o' } })).join(''),
  luz: (t) => luzQ(960, 760, 520, 0.4), cam: [[960, 650, 1.75], [960, 690, 1.25]] });
// 23a. "Ele reúne os chefes dos sacerdotes e os mestres da lei" os sacerdotes e os mestres da lei entram e param diante dele
const conselho = (t, k = 1, o = {}) => [[1050, (x, m) => sacerdoteC(0, m)], [1180, (x, m) => escribaC(0, m)], [1310, (x, m) => sacerdoteC(1, m)], [1430, (x, m) => escribaC(2, m)]].map(([x1, f], i) => { const kk = E.out(clamp(k * 1.5 - i * 0.12)), x = lerp(x1 + 620, x1, kk), anda = kk < 1;
  return f(x, { x, y: 930 + (i % 2) * 8, dir: -1, pose: anda ? passo(t * 0.9 + i * 0.3) : { ...POSE.pe, tronco: 4 }, propN: i % 2 ? rolo(0) : null, rosto: { giro: 0.7, olhar: [0.7, 0], piscar: piscar(t, i) }, ...(o.cada ? o.cada(i) : {}) }); }).join('');
PlV(at(23), T_PERG_ONDE, { set: (t) => palacioC(t, { cols: [330, 1700] }), fim: PALACIO,
  at: (t, p) => herodesC({ x: 760, y: 930, pose: { ...POSE.firme }, rosto: { giro: 0.7, olhar: [0.8, 0], sobr: [0.7, 0] } }) + conselho(t, prog(t, at(23), wtp(23, 'mestres') + 0.5)),
  cam: [[960, 690, 1.25], [1000, 680, 1.4]] }, 'Mateus 2:4-5');
// 23b. "e pergunta onde o Cristo devia nascer." Herodes de perto, inclinado para eles, de mão aberta
PlV(T_PERG_ONDE, at(24), { set: (t) => palacioC(t, { cols: [330, 1700] }), fim: PALACIO,
  at: (t) => { const k = EZ.over(prog(t, T_PERG_ONDE, T_PERG_ONDE + 0.3)); return herodesC({ x: 900, y: 930, pose: { ...POSE.firme, tronco: lerp(0, 9, k), brN: { ang: [lerp(-10, 56, k), lerp(10, 100, k) + Math.sin(t * 5) * 5] } }, rosto: { giro: 0.65, olhar: [0.8, 0], sobr: [0.5, 0.2], abre: voz(t, 23, T_PERG_ONDE) } }); },
  cam: (t, p) => { const c = ULT.he.cab; return [c[0] + 60, c[1] + 70, lerp(1.9, 2.3, E.inOut(p))]; } });
// 24. "Eles respondem na hora: "Em Belém da Judeia."" um mestre da lei abre o rolo e lê; a câmera vai do rolo ao rosto
PlV(at(24), at(25), { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [640, 1300] }), fim: PALACIO,
  at: (t) => { const k = E.out(prog(t, at(24) + 0.1, at(24) + 0.7)); return escribaC(0, { x: 960, y: 930, dir: -1, s: 1.1, pose: { ...POSE.pe, cab: 6, brN: { ang: [30, 92] }, brT: { ang: [34, 88] } }, propN: rolo(k), rosto: { giro: 0.6, olhar: [0.5, lerp(0.9, 0.2, prog(t, wtp(24, 'judeia'), fim(24)))], abre: voz(t, 24, wtp(24, 'em') - 0.1) } }); },
  cam: (t, p) => { const c = ULT.eb0.cab, m = ULT.eb0.maoN, k = E.inOut(prog(t, at(24) + 0.5, wtp(24, 'em') + 0.4)); return [lerp(m[0], c[0] - 10, k), lerp(m[1], c[1] + 50, k), lerp(2.6, 2.3, k)]; } });
// 25-26. "Repara nisso. Os mestres sabiam o endereço." os mestres, parados, com os rolos fechados; empurrão em "endereço"
PlV(at(25), at(27), { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [640, 1300] }), fim: PALACIO,
  at: (t) => [0, 1, 2].map((i) => escribaC(i, { x: 800 + i * 165, y: 930 + (i === 1 ? 8 : 0), dir: i === 2 ? -1 : 1, pose: { ...POSE.pe, brN: { ang: [30, 92] } }, propN: rolo(0), rosto: { giro: i === 1 ? 0.3 : 0.6, olhar: [0.3, 0.1], piscar: piscar(t, i + 2) } })).join(''),
  cam: (t, p) => { const k = EZ.snap(prog(t, wtp(26, 'endereço') - 0.08, wtp(26, 'endereço') + 0.14)); return [960, lerp(640, 620, k), lerp(lerp(1.35, 1.55, p), 2.0, k)]; } });
// 27. "Mas quem pegou a estrada foram os estrangeiros que vieram seguindo uma estrela." os magos na estrada, de noite, atrás da estrela
PlV(at(27), at(28), { set: (t) => desertoNoiteC(t, { estrela: [1230, 250, 0.6, 0.9] }), noite: true, at: (t, p, u) => magosAndam(u, 620, { vento: 0.4, rosto: { olhar: [0.7, -0.6], boca: 'sorri' } }),
  cam: (t, p) => [ULT.mg1.cab[0] + 110, lerp(700, 660, p), lerp(1.6, 1.15, E.inOut(p))] });
// 28a. "Herodes chama os magos em segredo" no palácio escuro, ele chama com a mão; os magos entram
PlV(at(28), T_QUIS, { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [1300] }), fim: { ...PALACIO, vig: 1.5 },
  at: (t, p, u) => herodesC({ x: 760, y: 930, pose: { ...POSE.firme, tronco: 6, brN: { ang: [50, 120 + Math.sin(t * 7) * 22] } }, rosto: { giro: 0.7, olhar: [0.8, 0], sobr: [0.5, 0] } }) + magosAndam(Math.min(u, 1.9), 1640, { dir: -1, gap: 150, vel: 0.9, vento: 0 }),
  cam: [[980, 690, 1.3], [960, 680, 1.45]] }, 'Mateus 2:7-8');
// 28b. "e pergunta o tempo exato em que a estrela tinha aparecido." ele se inclina para o mago; em "estrela", a câmera vai até a janela
PlV(T_QUIS, at(29), { set: (t) => palacioC(t, { cols: [330], tochas: [560], jan: 1330, janGlow: 0.4 + 0.5 * pop(t, wtp(28, 'estrela') - 0.1, 0.5) }), fim: PALACIO,
  at: (t) => herodesC({ x: 800, y: 930, pose: { ...POSE.firme, tronco: 10, brN: { ang: [40, 100 + Math.sin(t * 5) * 6] } }, rosto: { giro: 0.7, olhar: [0.8, 0], sobr: [0.4, 0.2], abre: voz(t, 28, T_QUIS) * 0.7 } }) + magoC(0, { x: 1060, y: 930, dir: -1, rosto: { giro: 0.7, olhar: [0.7, 0], sobr: [-0.2, 0.3] } }),
  cam: (t) => { const k = E.inOut(prog(t, wtp(28, 'estrela') - 0.4, wtp(28, 'estrela') + 0.5)); return [lerp(930, 1330, k), lerp(600, 470, k), lerp(1.75, 2.2, k)]; } });
// 29a. "E diz: "Logo que o encontrarem, avisem-me," Herodes de perto, sorriso falso, fala baixo
PlV(at(29), T_PARA, { set: (t) => palacioC(t, { cols: [330], tochas: [560] }), fim: PALACIO,
  at: (t) => herodesC({ x: 920, y: 930, pose: { ...POSE.firme, tronco: 8, cab: 6, brN: { ang: [30, 110] } }, rosto: { giro: 0.6, olhar: [0.7, 0.2], sobr: [-0.5, 0.4], boca: 'sorri', abre: voz(t, 29, wtp(29, 'logo') - 0.1) * 0.8 } }),
  cam: (t, p) => { const c = ULT.he.cab; return [c[0] + 20, c[1] + 40, lerp(2.4, 2.9, E.inOut(p))]; } });
// 29b. "para que eu também vá adorá-lo."" por trás dos magos: ele põe a mão no peito, fazendo que vai adorar
PlV(T_PARA, at(30), { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [560, 1380] }), fim: PALACIO,
  at: (t) => { const k = EZ.over(prog(t, wtp(29, 'também') - 0.2, wtp(29, 'também') + 0.2)); return herodesC({ x: 940, y: 930, dir: 1, pose: { ...POSE.firme, tronco: lerp(4, 10, k), cab: lerp(0, 10, k), brN: { to: [lerp(60, 34, k), lerp(-150, -262, k)] } }, rosto: { giro: 0.35, olhar: [0.3, 0.3], sobr: [-0.5, 0.5], boca: 'sorri', abre: voz(t, 29, T_PARA) * 0.7, piscar: k > 0.9 ? 0.7 : 0 } }); },
  frente: (t) => `<g filter="url(#dcSilhueta)">` + magoC(0, { x: 610, y: 1260, s: 1.75, sombra: false, rosto: { giro: 0.84 } }) + magoC(1, { x: 1330, y: 1280, s: 1.8, dir: -1, sombra: false, rosto: { giro: 0.84 } }) + '</g>', frenteK: 1.2,
  cam: [[960, 640, 1.55], [960, 660, 1.25]] });
