// Planos 4: a estrela, a casa, os sonhos, a fuga e a fúria de Herodes (frases 30 a 38; Mateus 2:9-16).
const T_PROCURA = W_(35, 'herodes'), T_BELEM = W_(38, 'em');
// 30. "A estrela vai adiante deles, até parar sobre o lugar onde estava o menino." os magos andam, a estrela vai à frente e para sobre a casa
PlV(at(30), at(31), { set: (t, p) => { const k = E.inOut(prog(t, at(30), wtp(30, 'parar') + 0.2)); return casaForaC(t, { casa: [1500, 1.35], luz: 1, estrela: [lerp(880, 1235, k), lerp(300, 215, k), 0.6, 0.85 + 0.15 * pop(t, wtp(30, 'parar'), 0.5)], estrelaK: 0.45 }); }, noite: true,
  at: (t, p, u) => magosAndam(Math.min(u, wtp(30, 'lugar') - at(30)), 420, { vel: 0.85, rosto: { olhar: [0.7, -0.7], boca: 'sorri' } }),
  luz: (t) => luzQ(1500, 800, 420, 0.45), cam: (t, p) => [lerp(900, 1320, E.inOut(p)), lerp(640, 610, p), lerp(1.3, 1.2, p)] }, 'Mateus 2:9-11');
// 31. "E eles se enchem de júbilo." os três de perto, olhando a estrela: braços para o alto em "júbilo"
PlV(at(31), at(32), { set: (t) => casaForaC(t, { casa: [1650, 1.3], luz: 1, estrela: [960, 120, 0.7, 1], estrelaK: 0.3 }), noite: true,
  at: (t) => { const k = EZ.over(prog(t, wtp(31, 'júbilo') - 0.12, wtp(31, 'júbilo') + 0.2)); return [0, 1, 2].map((i) => magoC(i, { x: 790 + i * 170, y: 930 + (i === 1 ? 8 : 0) - 14 * k * Math.abs(Math.sin(t * 7 + i)), dir: i === 2 ? -1 : 1, pose: { ...POSE.pe, cab: -10 * k, brN: { to: [lerp(40, 70, k), lerp(-150, -470 - i * 12, k)] }, brT: i === 1 ? { to: [lerp(-30, -70, k), lerp(-150, -460, k)], dobra: -1 } : undefined }, rosto: { giro: i === 1 ? 0.3 : 0.55, olhar: [0.3, -0.9], boca: 'sorri', abre: 0.5 * k, sobr: [-0.3, 0.7 * k] } })).join(''); },
  luz: (t) => luzQ(960, 380, 620, 0.45), cam: (t, p) => { const k = EZ.over(prog(t, wtp(31, 'júbilo') - 0.1, wtp(31, 'júbilo') + 0.25)); return [960, lerp(620, 570, k), lerp(1.7, 1.45, k)]; } });
// 32. "Prostram-se, adoram o menino e abrem os seus tesouros." dentro da casa: os três se prostram; depois os presentes abertos diante do menino
PlV(at(32), at(33), { set: (t) => casaIntC(t, { janX: 1300 }), fim: QUENTE,
  at: (t) => { const k = E.inOut(prog(t, wtp(32, 'prostramse') - 0.1, wtp(32, 'adoram'))), ab = E.out(prog(t, wtp(32, 'abrem') - 0.1, wtp(32, 'abrem') + 0.5));
    return mariaC({ x: 640, y: 930, pose: { ...SENTA, brN: { ang: [30, 70] } }, rosto: { giro: 0.6, olhar: [0.7, 0.3], boca: 'sorri' } }) + `<rect x="560" y="880" width="150" height="56" rx="12" fill="#8A6440" ${stk(6)}/>` + meninoC({ x: 790, y: 936, rosto: { giro: 0.5, olhar: [0.6, 0.2], boca: 'sorri', abre: 0.2 } }) +
      [2, 1, 0].map((i) => magoC(i, { x: 1120 + i * 150, y: 932 + i * 5, dir: -1, semCapa: true, pose: mixPose(AJOELHA, PROSTRA, k), rosto: { giro: 0.7, olhar: [0.6, 0.6], piscar: k } })).join('') +
      [0, 1, 2].map((i) => G(900 + i * 62, 946 + (i % 2) * 14, 0.9 * ab, i === 0 ? bau(0, 0, 0.7, ab) : pote(0, 0, 0.7, i === 1 ? '#CDBBA6' : '#8A5A6E', t, i === 1 ? ab : 0))).join(''); },
  luz: LAMP(820, 760, 600, 0.5), cam: (t) => { const k = E.inOut(prog(t, wtp(32, 'abrem') - 0.4, wtp(32, 'abrem') + 0.4)); return [lerp(980, 900, k), lerp(850, 880, k), lerp(1.08, 1.75, k)]; } });
// 33. "Em sonho, são avisados pra não voltar a Herodes." os magos dormem ao relento; em "sonho", uma luz desce sobre eles
const T_SONHO = W_(33, 'sonho');
PlV(at(33), at(34), { set: (t) => desertoNoiteC(t, { lua: [1300, 200] }), noite: true,
  at: (t) => [0, 1, 2].map((i) => dorme((m) => magoC(i, { ...m, semCapa: true }), 640 + i * 320, 940 + (i === 1 ? 60 : 0), 0.8, { cor: CAPA_MAGO[i] })).join(''),
  luz: (t) => luzSonho(960, 800, t, 0.7 * E.out(prog(t, T_SONHO - 0.3, T_SONHO + 0.5))), cam: [[960, 1000, 1.1], [960, 1000, 1.25]] }, 'Mateus 2:12');
// 34. "E voltam pra terra deles por outro caminho." amanhece: eles vão embora para o outro lado, ficando pequenos
PlV(at(34), at(35), { set: (t) => desertoC(t, { ceu: 'mgCeuAurora', sol: [600, 650] }),
  at: (t, p, u) => `<g transform="translate(${f1(960 - 960 * lerp(1, 0.72, p))} ${f1(930 - 930 * lerp(1, 0.72, p))}) scale(${r3(lerp(1, 0.72, p))})">` + magosAndam(u + 1, 1330, { dir: -1, vel: 0.8, vento: 0.5 }) + '</g>',
  cam: [[900, 690, 1.5], [860, 650, 1.15]] });
// 35a. "Depois que eles partem, um anjo aparece a José em sonho:" José dorme; uma luz desce e ele acorda sentado
PlV(at(35), T_PROCURA, { set: (t) => casaIntC(t, { semTapete: true, janX: 1180 }).map((l) => camada(l.k, l.svg, 'mgNoite')), fim: { ...NOITE, vig: 1.4 }, noite: true,
  at: (t) => { const s = E.inOut(prog(t, wtp(35, 'sonho') - 0.1, T_PROCURA + 0.3)); return dorme(joseC, 900, 950, 1, { senta: s * 0.75, olhos: 1 - prog(t, wtp(35, 'sonho'), wtp(35, 'sonho') + 0.2), cor: '#5E6B8A', rosto: { arreg: 0.6 * s, sobr: [-0.3, 0.6 * s], olhar: [0.3, -0.6] } }); },
  luz: (t) => luzSonho(940, 760, t, 0.7 * E.out(prog(t, wtp(35, 'anjo') - 0.3, wtp(35, 'anjo') + 0.5))), cam: [[900, 1010, 1.6], [930, 960, 1.8]] }, 'Mateus 2:13-14');
// 35b. ""Herodes vai procurar o menino para matá-lo."" soldados saem do palácio com tochas, luz vermelha; sem violência na tela
PlV(T_PROCURA, at(36), { set: (t) => portaoC(t, { x: 700, s: 1.5 }), noite: true, fim: { ...NOITE, verm: 0.3, vig: 1.5 },
  at: (t, p, u) => [0, 1, 2].map((i) => { const a = andar(620 + i * 190, 1, u + i * 0.4, 1.0); return soldadoH(i, { x: a.x, y: 930 + (i % 2) * 8, pose: { ...a.pose, brN: { ang: [60, 118] } }, propN: (x, y) => tocha(x, y - 40, t, i), rosto: { giro: 0.8, olhar: [0.8, 0], sobr: [0.7, 0] } }); }).join(''),
  luz: (t, p, u) => luzQ(960 + u * 60, 640, 620, 0.5, 'mgVerm'), cam: (t, p, u) => [900 + u * 62, lerp(660, 680, p), lerp(1.35, 1.5, p)] });
// 36. "E, durante a noite, José pega o menino e a mãe e foge pro Egito." os três na estrada, de noite, a casa ficando para trás
PlV(at(36), at(37), { set: (t) => casaForaC(t, { casa: [420, 1.2], luz: 0.3, lua: [1420, 180] }), noite: true,
  at: (t, p, u) => { const j = andar(800, 1, u, 0.95), m = andar(590, 1, u + 0.3, 0.95);
    return mariaC({ x: m.x, y: 936, pose: { ...m.pose, brN: { ang: [36, 100] }, brT: { ang: [40, 96] } }, propN: (x, y) => bebe(x + 6, y - 8, 0.5), rosto: { giro: 0.75, olhar: [0.7, 0.3], sobr: [-0.4, 0.5] } }) +
      joseC({ x: j.x, y: 930, pose: { ...j.pose, tronco: 8 }, propN: cajadoM, rosto: { giro: 0.8, olhar: [0.8, 0], sobr: [-0.3, 0.4] } }); },
  cam: (t, p, u) => [ULT.jo.cab[0] - 40, lerp(690, 670, p), lerp(1.55, 1.2, E.inOut(p))] }, 'Mateus 2:14');
// 37. "Quando Herodes percebe que foi enganado, fica furioso." Herodes olha a porta vazia; em "furioso", soco na mesa
PlV(at(37), at(38), { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [520, 1420] }), fim: (t) => ({ ...PALACIO, verm: 0.35 * pop(t, wtp(37, 'furioso') - 0.05, 1.2) }),
  at: (t) => { const k = EZ.snap(prog(t, wtp(37, 'furioso') - 0.1, wtp(37, 'furioso') + 0.06)), sobe = E.inOut(prog(t, wtp(37, 'enganado'), wtp(37, 'furioso') - 0.1)) * (1 - k);
    return herodesC({ x: 900, y: 930, pose: { ...POSE.firme, tronco: lerp(2, 16, k), cab: 4 * k, brN: { to: [lerp(60, 150, Math.max(k, sobe)), lerp(lerp(-150, -420, sobe), -196, k)] } }, rosto: { giro: 0.6, olhar: [0.7, 0.2], sobr: [1, 0], boca: k > 0.5 ? 'grita' : 'reta', abre: 0.7 * k, arreg: 0.4 * k } }) +
      `<rect x="960" y="730" width="330" height="40" rx="10" fill="#6B4A33" ${stk(7)}/><rect x="1000" y="770" width="46" height="164" fill="#5A3A22" ${stk(6)}/><rect x="1210" y="770" width="46" height="164" fill="#5A3A22" ${stk(6)}/>` +
      G(1180, 730 - 26 * pop(t, wtp(37, 'furioso') + 0.04, 0.35), 0.8, pote(0, 0, 0.8, '#C9A45A')); },
  cam: (t, p) => { const k = EZ.snap(prog(t, wtp(37, 'furioso') - 0.08, wtp(37, 'furioso') + 0.1)), tr = pop(t, wtp(37, 'furioso') + 0.04, 0.4); return [lerp(980, 1010, k), lerp(600, 620, k), lerp(lerp(1.45, 1.6, p), 1.95, k), [Math.sin(t * 70) * 8 * tr, Math.cos(t * 61) * 8 * tr]]; } }, 'Mateus 2:16');
// 38a. "E manda matar todos os meninos de dois anos para baixo," ele aponta; os soldados passam em primeiro plano, só as sombras
PlV(at(38), T_BELEM, { set: (t) => palacioC(t, { cols: [330, 1700], tochas: [520, 1420] }), fim: { ...PALACIO, verm: 0.3, vig: 1.5 },
  at: (t) => { const k = EZ.snap(prog(t, wtp(38, 'manda') - 0.1, wtp(38, 'manda') + 0.1)); return herodesC({ x: 880, y: 930, pose: { ...POSE.firme, tronco: 6, brN: { ang: [lerp(10, 84, k), lerp(20, 92, k)] } }, rosto: { giro: 0.65, olhar: [0.8, 0], sobr: [1, 0], boca: 'grita', abre: voz(t, 38, wtp(38, 'manda') - 0.1) * 0.6 } }); },
  frente: (t, p, u) => `<g filter="url(#dcSilhueta)">` + [0, 1, 2].map((i) => { const a = andar(-200 + i * 330, 1.7, Math.max(0, t - wtp(38, 'manda')) + i * 0.3, 1.0); return soldadoH(i, { x: a.x, y: 1300, s: 1.7, pose: a.pose, propN: lancaM, sombra: false, rosto: { giro: 0.85 } }); }).join('') + '</g>', frenteK: 1.25, frenteF: null,
  cam: [[960, 640, 1.5], [980, 650, 1.7]] });
// 38b. "em Belém e nas proximidades." Belém ao longe, de noite: as luzes das casas vão se apagando
PlV(T_BELEM, at(39), { set: (t) => { const ap = prog(t, T_BELEM + 0.2, at(39) - 0.2); return [...ceuNoiteC(t, { estrelasOp: 0.6 }), ...deNoite(belemC(t, {})).slice(0, 2), camada(0.6, [[360, 0.8], [640, 1.0], [930, 0.85], [1210, 1.05], [1500, 0.9]].map(([x, k], i) => casaFora(x, 880, k, clamp(1 - (ap * 6 - i)))).join(''), 'mgNoiteA'), camada(1, memo('pastoN', () => pasto(51, 700)), 'mgNoite')]; }, noite: true, fim: { ...NOITE, vig: 1.6 },
  cam: [[940, 640, 1.5], [960, 600, 1.2]] });
