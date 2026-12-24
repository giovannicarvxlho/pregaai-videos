// Planos 5: os dois anos, o que o presépio não mostra e o fim (frases 39 a 45).
const T_GENTE = W_(42, 'gente');
// 39. "Dois anos, de acordo com o que tinha ouvido dos magos." o menino de pé, já grande; duas batidas em "Dois"; depois a estrela na janela
PlV(at(39), at(40), { set: (t) => casaIntC(t, { janX: 1160 }), fim: QUENTE,
  at: (t) => meninoC({ x: 900, y: 936, rosto: { giro: 0.3, olhar: [0.2, 0], boca: 'sorri', piscar: piscar(t, 3) } }),
  luz: LAMP(900, 760, 520, 0.45),
  cam: (t) => { const a = wtp(39, 'dois'), b1 = pop(t, a - 0.06, 0.3), b2 = pop(t, a + 0.28, 0.3), k = E.inOut(prog(t, wtp(39, 'ouvido') - 0.3, wtp(39, 'magos') + 0.2)); return [lerp(900, 1265, k), lerp(800, 455, k), lerp(2.2 + 0.18 * b1 + 0.18 * b2, 2.6, k)]; } }, 'Mateus 2:16');
// 40. "O presépio mostra uma noite calma." o presépio da sala, quieto, com a luz da vela
PlV(at(40), at(41), { set: (t) => salaC(t, { noite: 1, arvore: false }), meio: (t) => aparador(t, 960, 800, 0.8), meioF: null, luz: LAMP(960, 720, 480, 0.6), fim: QUENTE,
  cam: [[960, 660, 1.5], [960, 650, 1.3]] });
// 41. "Mateus mostra um rei com medo de uma criança." Herodes sozinho no trono, encolhido, olhando para os lados; o salão grande em volta
PlV(at(41), at(42), { set: (t) => palacioC(t, { trono: 950 }), fim: { ...PALACIO, vig: 1.6 },
  at: (t) => { const m = E.inOut(prog(t, wtp(41, 'medo') - 0.2, wtp(41, 'medo') + 0.2)); return herTrono(t, { pose: { tronco: lerp(-3, -10, m), cab: 8 * m, brN: { to: [lerp(60, 30, m), lerp(-150, -250, m)] } }, rosto: { olhar: [Math.sin(t * 3.4) * 0.9, 0.1], arreg: 0.7 * m, sobr: [lerp(0.7, -0.6, m), 0.8 * m], boca: 'triste' } }); },
  cam: (t, p) => { const c = ULT.he.cab; return [c[0] + 10, lerp(c[1] + 40, 640, E.inOut(p)), lerp(2.5, 1.25, E.inOut(p))]; } });
// 42a. "E mostra quem procurou Jesus de verdade:" os magos longe, no deserto, ao amanhecer
PlV(at(42), T_GENTE, { set: (t) => desertoC(t, { ceu: 'mgCeuAurora', sol: [1250, 650] }),
  at: (t, p, u) => magosAndam(u + 2, 500, { vel: 0.8, vento: 0.5, presente: true }), cam: (t, p) => [ULT.mg1.cab[0] + 60, lerp(660, 680, p), lerp(1.05, 1.3, E.inOut(p))] });
// 42b. "gente que veio de longe e foi até encontrar." eles chegam à porta acesa da casa
PlV(T_GENTE, at(43), { set: (t) => casaForaC(t, { casa: [1380, 1.5], luz: 1, porta: 1, estrela: [1230, 150, 0.6, 0.9], estrelaK: 0.4 }), noite: true,
  at: (t, p, u) => magosAndam(Math.min(u, wtp(42, 'encontrar') + 0.2 - T_GENTE), 520, { vel: 0.85, presente: true, rosto: { olhar: [0.8, 0], boca: 'sorri' } }),
  luz: (t) => luzQ(1380, 800, 520, 0.4 + 0.3 * pop(t, wtp(42, 'encontrar') - 0.1, 0.8)), cam: (t, p) => [lerp(900, 1150, E.inOut(p)), lerp(660, 680, p), lerp(1.25, 1.5, E.inOut(p))] });
// 43. "Se você se sente longe de Deus neste Natal, lembra dos magos." a mãe na janela, de noite; em "lembra", a estrela acende lá fora
PlV(at(43), at(44), { set: (t) => salaC(t, { noite: 1, arvore: 400, janX: 1010, estrela: pop(t, wtp(43, 'lembra') - 0.2, 0.6) }),
  at: (t) => { const k = E.inOut(prog(t, wtp(43, 'lembra') - 0.2, wtp(43, 'lembra') + 0.4)); return maeC({ x: 860, y: 930, pose: { ...POSE.pe, cab: lerp(10, -8, k), brN: { to: [70, -260] } }, rosto: { giro: 0.7, olhar: [0.7, lerp(0.5, -0.7, k)], boca: k > 0.6 ? 'sorri' : 'triste', sobr: [-0.5, 0.5] } }); },
  luz: (t) => luzQ(880, 560, 420, 0.3) + luzQ(1200, 420, 520, 0.5 * pop(t, wtp(43, 'lembra') - 0.2, 0.6)), fim: NOITE, noite: true,
  cam: (t) => { const k = E.inOut(prog(t, wtp(43, 'lembra') - 0.3, at(44))); return [lerp(900, 1010, k), lerp(600, 540, k), lerp(1.9, 1.55, k)]; } });
// 44. "Eles também vieram de longe." os três andando sob a estrela, pequenos no deserto imenso
PlV(at(44), at(45), { set: (t) => desertoNoiteC(t, { estrela: [1180, 60, 0.7, 1] }), noite: true,
  at: (t, p, u) => magosAndam(u + 3, 560, { vel: 0.8, vento: 0.5, rosto: { olhar: [0.7, -0.6], boca: 'sorri' } }), cam: (t, p) => [ULT.mg1.cab[0] + 80, lerp(560, 640, p), lerp(0.95, 1.2, E.inOut(p))] });
// 45. "E encontraram." dentro da casa: os três ajoelhados diante do menino, que estende a mão; segura até a chamada
PlV(at(45), AUDIO_END + 0.2, { set: (t) => casaIntC(t, { janX: 1300 }), fim: QUENTE,
  at: (t) => mariaMenino(t, { menino: { pose: { ...POSE.pe, brN: { to: [70, -170] } }, rosto: { giro: 0.55, olhar: [0.7, 0], boca: 'sorri', abre: 0.3 } } }) + [2, 1, 0].map((i) => magoC(i, { x: 1080 + i * 150, y: 932 + i * 5, dir: -1, semCapa: true, pose: { ...AJOELHA, cab: -6 }, rosto: { giro: 0.65, olhar: [0.7, -0.1], boca: 'sorri', sobr: [-0.3, 0.5] } })).join(''),
  luz: LAMP(840, 720, 640, 0.6), cam: (t, p) => { const m = ULT.me.cab; return [m[0] + 215, lerp(760, 740, E.out(p)), lerp(1.12, 1.3, E.out(p))]; } });
