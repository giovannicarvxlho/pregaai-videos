// Planos 0: folha de teste do elenco e dos cenários (sai quando os planos de verdade entrarem)
const R0 = (g, x = {}) => ({ giro: g, piscar: 0, ...x });
PlJ(0, 4, { set: (t) => palacioJ(t, { jan: 960, trono: 330, cols: [-200, 620, 1300, 2100] }),
  at: (t) => acabeC({ x: 560, y: 930, s: 0.92, rosto: R0(0.5) }) + jezabelC({ x: 860, y: 930, s: 0.92, rosto: R0(0.5, { sobr: [0.6, 0] }), pose: { ...POSE.pe, brN: { ang: [30, 100] } }, propN: cartaC() }) + jeuC({ x: 1500, y: 930, s: 0.92, dir: -1, rosto: R0(0.5), pose: { ...POSE.firme, brN: { ang: [20, 70] } }, propN: arcoC() }) + servoC(0, { x: 1180, y: 930, s: 0.92, dir: -1, rosto: R0(0.5) }),
  cam: [[960, 560, 1.0], [960, 560, 1.0]], fim: INTERIOR });
PlJ(4, 8, { set: (t) => vinhaC(t, {}),
  at: (t) => naboteC({ x: 700, y: 930, s: 0.92, rosto: R0(0.5) }) + eliasC({ x: 1250, y: 930, s: 0.92, dir: -1, rosto: R0(0.5, { sobr: [0.8, 0] }), pose: { ...POSE.firme, brN: { ang: [60, 80] } } }),
  cam: [[960, 560, 1.0], [960, 560, 1.0]], pp: parreirasFrente(2) });
PlJ(8, 12, { set: (t) => jezreelC(t, { jan: jezabelC({ x: JAN_X - 10, y: JAN_Y + 480, s: 0.86, dir: -1, pintura: 1, rosto: R0(0.5, { sobr: [0.7, 0] }), sombra: false }) }),
  at: (t) => jeuC({ x: 620, y: 930, s: 0.8, rosto: R0(0.6, { olhar: [0.5, -0.8] }), pose: { ...POSE.firme, cab: -18 } }),
  cam: [[1000, 420, 0.82], [1000, 420, 0.82]], fim: TARDE });
PlJ(12, 16, { set: (t) => carmeloC(t, {}), meio: (t) => altarC(960, 800, 1.1, t, 1), meioF: null,
  at: (t) => eliasC({ x: 520, y: 930, s: 0.9, rosto: R0(0.55, { olhar: [0.4, -0.6] }), pose: { ...POSE.pe, cab: -12, brN: { ang: [40, 150] }, brT: { ang: [50, 150] } } }) + [0, 1, 2].map((i) => baalC(i, { x: 1380 + i * 190, y: 930, s: 0.88, dir: -1, rosto: R0(0.5, { arreg: 0.8, boca: 'o', abre: 0.6 }) })).join(''),
  cam: [[960, 540, 1.0], [960, 540, 1.0]] });
PlJ(16, 20, { set: (t) => desertoJ(t, {}), meio: (t) => giestaC(1180, 900, 1), meioF: null,
  at: (t) => eliasC({ x: 900, y: 930, s: 0.92, rosto: R0(0.55, { boca: 'triste', sobr: [-0.6, 0.2], olhar: [0.2, 0.6] }), pose: { ...SENTA_J, tronco: 14, cab: 16 } }),
  cam: [[980, 600, 1.15], [980, 600, 1.15]], fim: TARDE });
PlJ(20, 24, { set: (t) => palacioJ(t, { cols: [-200, 620, 1300, 2100], tochas: [420, 1500] }),
  at: (t) => jezabelC({ x: 960, y: 930, s: 1.1, pintura: 1, rosto: R0(0.35, { sobr: [0.3, 0], boca: 'sorri' }) }),
  cam: (t) => { const c = noRosto('jz', 0, 30); return [c[0], c[1], 2.3]; }, fim: INTERIOR });
const FIM = [], SOM = () => [];
