// Planos 2: quantos eram, os presentes, as coroas e o Oriente (frases 13 a 19; Mateus 2:1, 11).
const tresDePe = (t, o = {}) => [0, 1, 2].map((i) => magoC(i, { x: 790 + i * 170, y: 930 + (i === 1 ? 8 : 0), dir: i === 2 ? -1 : 1, rosto: { giro: i === 1 ? 0.3 : 0.55, olhar: [0.4, 0], piscar: piscar(t, i + 1) }, ...(o.cada ? o.cada(i) : {}) })).join('');
// 13. "Terceiro, a Bíblia não diz que eram três." os três lado a lado; em "três", viram silhuetas: o número não está no texto
PlV(at(13), at(14), { set: (t) => desertoC(t, { ceu: 'dcCeuTarde' }), at: (t) => tresDePe(t), atF: (t) => (t > wtp(13, 'três') - 0.04 ? 'dcSilhueta' : null),
  cam: (t, p) => { const k = EZ.over(prog(t, wtp(13, 'três') - 0.06, wtp(13, 'três') + 0.25)); return [960, lerp(lerp(640, 660, p), 700, k), lerp(lerp(1.75, 1.85, p), 1.25, k)]; } });
// 14. "Ela conta três presentes: ouro, incenso e mirra." os três presentes numa mesa, cada um na sua palavra; o incenso solta fumaça
PlV(at(14), at(15), { set: (t) => casaIntC(t, { semTapete: true, semJanela: true }), fim: QUENTE,
  at: (t) => { const pp = (w) => EZ.over(prog(t, wtp(14, w) - 0.1, wtp(14, w) + 0.16));
    return `<rect x="560" y="800" width="800" height="44" rx="12" fill="#8A6440" ${stk(7)}/><rect x="610" y="844" width="50" height="90" fill="#6B4A33" ${stk(6)}/><rect x="1260" y="844" width="50" height="90" fill="#6B4A33" ${stk(6)}/>` +
      G(740, 800, 1.5 * pp('ouro'), bau(0, 0, 1, pp('ouro') * 0.9)) + G(960, 800, 1.5 * pp('incenso'), pote(0, 0, 1, '#CDBBA6', t, pp('incenso'))) + G(1170, 800, 1.5 * pp('mirra'), pote(0, 0, 1, '#8A5A6E')); },
  luz: (t) => luzQ(960, 640, 560, 0.5), cam: [[960, 640, 1.2], [960, 680, 1.45]] }, 'Mateus 2:11');
// 15. "O número veio daí, mas Mateus não diz quantos eram." os presentes na frente; ao fundo, uma caravana no alto da duna some na poeira
PlV(at(15), at(16), { set: (t, p, u) => { const L = desertoC(t, { ceu: 'dcCeuTarde' }), some = prog(t, wtp(15, 'quantos') - 0.3, wtp(15, 'quantos') + 0.7); let c = '';
    for (let i = 0; i < 9; i++) c += longe(700 + i * 62 + u * 14, 628 + Math.sin(i * 1.7) * 5, 58 + (i % 3) * 5, '#3A2434', t * 5 + i);
    for (let i = 0; i < 9; i++) c += `<circle cx="${f1(680 + i * 66 + u * 14)}" cy="${f1(600 - some * 20)}" r="${f1(40 + some * 60)}" fill="url(#dcPo)" opacity="${r3(some * 0.95)}"/>`;
    L.splice(4, 0, camada(0.36, c)); return L; },
  at: (t) => bau(820, 950, 1.05, 0.5) + pote(980, 952, 1.05, '#CDBBA6', t, 0.6) + pote(1120, 952, 1.0, '#8A5A6E'),
  cam: [[960, 760, 1.7], [960, 690, 1.15]] });
// 16. "E também não chama eles de reis." os três de coroa; em "reis", as coroas saltam e caem
PlV(at(16), at(17), { set: (t) => desertoC(t, { ceu: 'dcCeuTarde' }),
  at: (t) => { const tR = wtp(16, 'reis'), u = t - tR; return tresDePe(t, { cada: (i) => { const v = Math.max(0, u - i * 0.07), sobe = v > 0 ? -260 * v + 620 * v * v : 0;
    return { coroa: v < 1.1, coroaDy: Math.min(sobe, 330) - 26, coroaRot: v > 0 ? v * 220 * (i === 1 ? -1 : 1) : 0, coroaOp: 1 - prog(v, 0.75, 1.05), rosto: { giro: i === 1 ? 0.3 : 0.55, olhar: [0.3, v > 0 ? -0.8 : 0], arreg: v > 0 ? 0.5 : 0, sobr: [-0.2, v > 0 ? 0.6 : 0], piscar: piscar(t, i + 1) } }; } }); },
  cam: (t) => { const k = EZ.snap(prog(t, wtp(16, 'reis') - 0.08, wtp(16, 'reis') + 0.12)); return [960, lerp(600, 580, k), lerp(1.6, 1.95, k)]; } });
// 17. "Chama de magos, vindos do Oriente." num terraço, no Oriente, eles veem a estrela nascer; a câmera sobe até ela
PlV(at(17), at(18), { set: (t) => { const s = E.out(prog(t, wtp(17, 'magos'), wtp(17, 'oriente') + 0.3)); return [...ceuNoiteC(t, { estrela: [1040, lerp(520, 140, s), 0.6, 0.3 + 0.6 * s], estrelaK: 1 }), camada(0.5, memo('mgCidOr', () => { let g = ''; [[420, 60], [620, 100], [820, 50], [1150, 90], [1380, 60], [1560, 110]].forEach(([x, h]) => { g += `<rect x="${x}" y="${800 - h}" width="150" height="${h + 300}" fill="#2A2850" ${stk(4)}/><path d="M ${x + 30} ${800 - h} a 45 45 0 0 1 90 0 Z" fill="#2A2850" ${stk(4)}/><rect x="${x + 60}" y="${830 - h}" width="24" height="34" rx="6" fill="#FFD27A"/>`; }); return g; })),
      camada(1, `<rect x="-3000" y="820" width="8000" height="120" fill="#5A4E72" ${stk(6)}/><rect x="-3000" y="800" width="8000" height="30" fill="#6E6288" ${stk(5)}/><rect x="-3000" y="930" width="8000" height="1700" fill="#3A3458"/>`)]; }, noite: true,
  at: (t) => { const s = E.out(prog(t, wtp(17, 'magos'), wtp(17, 'oriente'))); return [0, 1, 2].map((i) => magoC(i, { x: 760 + i * 170, y: 940, semCapa: i !== 1, pose: i === 1 ? { ...POSE.pe, cab: -12 * s, brN: { to: [lerp(40, 110, s), lerp(-150, -470, s)] } } : { ...POSE.pe, cab: -12 * s }, rosto: { giro: 0.6, olhar: [0.5, -0.9 * s], arreg: 0.5 * s, sobr: [-0.2, 0.6 * s], boca: s > 0.5 ? 'o' : 'reta', abre: 0.25 * s } })).join(''); },
  cam: (t) => { const s = E.inOut(prog(t, wtp(17, 'vindos') - 0.2, at(18))); return [lerp(940, 1000, s), lerp(690, 470, s), lerp(1.55, 1.12, s)]; } }, 'Mateus 2:1');
// 18. "O rei dessa história é outro: Herodes." o trono; em "Herodes", empurrão no rosto
const herTrono = (t, o = {}) => herodesC({ x: 960, y: 930, pose: { ...SENTA, ...(o.pose || {}) }, rosto: { giro: 0.45, olhar: [0.5, 0.1], sobr: [0.7, 0], piscar: piscar(t, 2), ...(o.rosto || {}) }, ...(o.mais || {}) });
PlV(at(18), at(19), { set: (t) => palacioC(t, { trono: 950 }), fim: PALACIO, at: (t) => herTrono(t),
  cam: (t, p) => { const k = EZ.snap(prog(t, wtp(18, 'herodes') - 0.08, wtp(18, 'herodes') + 0.14)), c = ULT.he.cab; return [lerp(960, c[0] + 10, k), lerp(640, c[1] + 30, k), lerp(lerp(1.3, 1.4, p), 2.7, k)]; } });
// 19. "E aqui começa a parte que o presépio não mostra." o presépio da sala, de noite; a luz apaga e a câmera passa por ele até o escuro
PlV(at(19), at(20), { set: (t) => salaC(t, { noite: 1, arvore: false }), meio: (t) => aparador(t, 960, 800, 0.8),
  por: (t) => escuro(0.92 * E.inOut(prog(t, wtp(19, 'presépio'), at(20))), '#07060F'),
  cam: (t, p) => [lerp(880, 1180, E.inOut(p)), lerp(640, 660, p), lerp(1.3, 2.1, E.inOut(p))], fim: NOITE });
