// Planos 1: o presépio de sempre e o que Lucas conta (frases 0 a 12; Lucas 2:7-16; Mateus 2:11).
const T_PRIMEIRO = wtp(3, 'primeiro') - 0.06, T_PORQUE = W_(4, 'porque'), T_NEM = W_(6, 'nem'), T_CAMPOS = W_(8, 'que'), T_VIRAM = W_(10, 'viram');
const LAMP = (x = 960, y = 720, r = 560, op = 0.7) => (t) => luzQ(x, y, r * (1 + 0.03 * Math.sin(t * 9)), op);

// 0. "Estrebaria, manjedoura, três reis magos." (gancho) o presépio de sempre, de noite; em "três", a câmera empurra até os reis.
// O texto do gancho ocupa y 290 a 570 da tela nos primeiros segundos: o telhado fica abaixo disso.
{
  const tT = wtp(0, 'três');
  PlV(0, at(1), { set: (t) => campoNoiteC(t, { estrela: [960, 350, 0.5, 0.6] }), noite: true,
    meio: (t) => G(960, 935, 0.78, presepioC(t)), luz: LAMP(960, 800, 540, 0.65),
    cam: (t) => { const k = EZ.over(prog(t, tT - 0.1, tT + 0.25)); return [lerp(960, 1150, k), lerp(735, 800, k), lerp(lerp(1.22, 1.28, prog(t, 0, tT)), 1.75, k)]; } });
}
// 1. "A Bíblia não conta essa cena desse jeito." a Bíblia aberta na mesa; em "desse", uma página vira
PlV(at(1), at(2), { set: (t) => [camada(0.9, `<rect x="-3000" y="-3000" width="8000" height="5000" fill="#3A3448"/>` + luzQ(960, 700, 780, 0.5)), camada(1, mesaBiblia(t, prog(t, wtp(1, 'desse') - 0.1, wtp(1, 'desse') + 0.5)))],
  cam: [[960, 770, 1.0], [960, 770, 1.22]], fim: QUENTE });
// 2. "Os magos nem estavam lá." (gancho) os três reis do presépio, de perto; em "nem", eles somem numa nuvem de pó e fica o lugar vazio
{
  const tN = wtp(2, 'nem');
  PlV(at(2), T_PRIMEIRO, { set: (t) => campoNoiteC(t, { estrela: [960, 350, 0.5, 0.6] }), noite: true,
    meio: (t) => { const k = prog(t, tN - 0.05, tN + 0.22), po = pop(t, tN - 0.05, 0.9); let g = G(960, 935, 0.78, presepioC(t, { reiOp: 1 - k }));
      [1086, 1166, 1244].forEach((x, i) => { g += `<circle cx="${x}" cy="${f1(820 - po * 40)}" r="${f1(50 + po * 90)}" fill="url(#dcPo)" opacity="${r3(Math.sin(Math.PI * clamp(po)) * 0.95)}"/>`; }); return g; },
    luz: LAMP(960, 800, 540, 0.65),
    cam: (t) => { const k = E.inOut(prog(t, tN + 0.15, T_PRIMEIRO)); return [lerp(1165, 1100, k), lerp(800, 790, k), lerp(1.9, 1.6, k)]; } });
}
// 3. "Primeiro, a Bíblia não fala em estrebaria." a estrebaria vazia, de noite; em "estrebaria", ela perde a cor
PlV(T_PRIMEIRO, at(4), { set: (t) => campoNoiteC(t, {}), noite: true, meio: (t) => G(960, 935, 0.95, presepioC(t, { vazio: true, cinza: t > wtp(3, 'estrebaria') - 0.05 })),
  luz: (t) => luzQ(960, 760, 520, 0.6 * (1 - prog(t, wtp(3, 'estrebaria') - 0.05, wtp(3, 'estrebaria') + 0.2))),
  cam: (t, p) => [960, lerp(690, 640, E.inOut(p)), lerp(1.45, 1.12, E.inOut(p))] });
// 4a. "Lucas diz que Maria colocou o bebê numa manjedoura," um cômodo simples, à luz da lamparina: Maria deita o bebê; José ao lado
PlV(at(4), T_PORQUE, { set: (t) => casaIntC(t, { semTapete: true, semJanela: true }), fim: QUENTE,
  at: (t) => { const k = E.inOut(prog(t, wtp(4, 'colocou') - 0.5, wtp(4, 'manjedoura')));
    let s = joseC({ x: 1215, y: 930, dir: -1, pose: { ...POSE.pe, tronco: 4, cab: 6 }, rosto: { giro: 0.65, olhar: [0.6, 0.7], boca: 'sorri' } }) + manjedoura(1020, 935, 0.6, false);
    s += mariaC({ x: 850, y: 934, pose: { ...POSE.pe, tronco: lerp(3, 22, k), cab: lerp(4, 10, k), brN: { to: [lerp(70, 150, k), lerp(-236, -150, k)] }, brT: { to: [lerp(84, 170, k), lerp(-230, -146, k)] } }, rosto: { giro: 0.7, olhar: [0.5, 0.8], boca: 'sorri' } });
    const m = ULT.ma.maoN; return s + bebe(m[0] + 22, m[1] - 14, 0.62, lerp(-14, 0, k)); },
  luz: LAMP(1000, 700, 560, 0.75), cam: [[960, 730, 1.5], [1010, 760, 1.95]] }, 'Lucas 2:7');
// 4b. "porque não havia lugar pra eles na hospedaria." de noite, a hospedaria: o dono abre os braços e a porta fecha; José e Maria do lado de fora
PlV(T_PORQUE, at(5), { set: (t) => casaForaC(t, { casa: [1090, 1.9], porta: prog(t, wtp(4, 'lugar') + 0.25, wtp(4, 'lugar') + 0.55) }), noite: true,
  at: (t) => { const n = EZ.over(prog(t, wtp(4, 'não') - 0.15, wtp(4, 'não') + 0.2)), some = prog(t, wtp(4, 'lugar') + 0.2, wtp(4, 'lugar') + 0.4);
    return (some < 1 ? OP(1 - some, povoC(1, { x: 1090, y: 925, s: 0.95, dir: -1, pose: { ...POSE.pe, brN: { ang: [lerp(10, 46, n), lerp(20, 112, n)] }, brT: { ang: [lerp(10, 40, n), lerp(20, 104, n)] } }, rosto: { giro: 0.6, sobr: [-0.3, 0.5], boca: 'triste' } })) : '') +
      mariaC({ x: 640, y: 940, rosto: { giro: 0.75, olhar: [0.8, 0], boca: 'triste' } }) + joseC({ x: 790, y: 936, pose: { ...POSE.pe, tronco: lerp(4, 0, some), cab: lerp(0, 9, some), brN: { ang: [lerp(40, 8, some), lerp(100, 18, some)] } }, rosto: { giro: 0.75, olhar: [0.8, lerp(0, 0.6, some)], boca: 'triste', sobr: [-0.3, 0.4] } }); },
  luz: (t) => luzQ(1090, 780, 400, 0.6 * (1 - prog(t, wtp(4, 'lugar') + 0.25, wtp(4, 'lugar') + 0.55))),
  cam: [[940, 700, 1.5], [900, 690, 1.25]] });
// 5. "Manjedoura é o cocho onde os animais comem." o cocho de perto, sem o bebê: a ovelha e o burrinho comem
PlV(at(5), at(6), { set: (t) => campoNoiteC(t, {}), noite: true,
  meio: (t) => bicho(1230, 938, 0.78, 'burro', t, { flip: true, come: 1 }) + manjedoura(960, 938, 0.9, false) + bicho(690, 942, 0.8, 'ovelha', t, { come: 1 }), meioK: 1,
  luz: LAMP(960, 800, 520, 0.55), cam: [[960, 770, 1.15], [960, 790, 1.5]] });
// 6a. "Mas o texto não descreve o lugar," a Bíblia aberta: uma linha acende em azul
PlV(at(6), T_NEM, { set: (t) => [camada(0.9, `<rect x="-3000" y="-3000" width="8000" height="5000" fill="#3A3448"/>` + luzQ(960, 700, 780, 0.5)), camada(1, mesaBiblia(t, 0, { s: 4.6, y: 640, linha: E.out(prog(t, wtp(6, 'texto') - 0.1, wtp(6, 'descreve'))) }))],
  cam: [[900, 700, 1.0], [1260, 730, 1.3]], fim: QUENTE }, 'Lucas 2:7');
// 6b. "nem fala de boi ou de burrinho." a manjedoura com o boi e o burrinho: em "boi", o boi some; em "burrinho", o burrinho
PlV(T_NEM, at(7), { set: (t) => campoNoiteC(t, {}), noite: true, meioK: 1,
  meio: (t) => { const a = prog(t, wtp(6, 'boi') - 0.05, wtp(6, 'boi') + 0.25), b = prog(t, wtp(6, 'burrinho') - 0.05, wtp(6, 'burrinho') + 0.25);
    return OP(1 - a, bicho(690, 936, 0.82, 'boi', t)) + (a > 0 && a < 1 ? puff(690, 820, 150 * a, 1 - a, t, 1) : '') + OP(1 - b, bicho(1240, 936, 0.8, 'burro', t, { flip: true })) + (b > 0 && b < 1 ? puff(1240, 820, 150 * b, 1 - b, t, 2) : '') + manjedoura(960, 938, 0.8, true); },
  luz: LAMP(960, 780, 520, 0.6), cam: [[960, 760, 1.25], [960, 770, 1.42]] });
// 7. "Segundo, os magos não estavam lá naquela noite." a noite do nascimento; a câmera sai deles e acha os magos bem longe, debaixo da estrela
PlV(at(7), at(8), { set: (t) => { const L = campoNoiteC(t, { estrela: [1300, 250, 0.5, 0.85] }); L.splice(L.length - 1, 0, camada(0.6, [0, 1, 2].map((i) => longe(1300 + i * 56, 672, 84, '#8C86C0', t * 5 + i)).join(''))); return L; }, noite: true,
  at: (t) => joseC({ x: 600, y: 930, rosto: { giro: 0.65, olhar: [0.6, 0.6], boca: 'sorri' } }) + manjedoura(830, 936, 0.62, true) + mariaC({ x: 720, y: 946, pose: { ...AJOELHA, brN: { ang: [30, 80] } }, rosto: { giro: 0.7, olhar: [0.6, 0.6], boca: 'sorri' } }),
  luz: LAMP(800, 800, 420, 0.6),
  cam: (t) => { const k = E.inOut(prog(t, wtp(7, 'magos') - 0.4, wtp(7, 'lá') + 0.4)); return [lerp(740, 1340, k), lerp(760, 620, k), lerp(1.6, 1.7, k)]; } });
// 8a. "Quem aparece na noite do nascimento são os pastores," os pastores chegam à manjedoura (Lucas 2:16)
PlV(at(8), T_CAMPOS, { set: (t) => campoNoiteC(t, {}), noite: true,
  at: (t, p, u) => { const pr = (i, x1) => { const a = andar(x1 + 420, 1, u + i * 0.4, 0.9, -1), chegou = a.x - i * 0 <= x1, k = prog(a.x, x1 + 60, x1); return pastorM(i, { x: Math.max(x1, a.x), y: 930 + i * 8, dir: -1, pose: chegou ? { ...POSE.pe, tronco: 6, cab: 6, brT: { to: [70, -230] } } : { ...a.pose, brT: { to: [70, -230] } }, propT: cajadoM, propAtras: true, rosto: { giro: 0.7, olhar: [0.6, 0.6], arreg: 0.4 * k, boca: chegou ? 'sorri' : 'reta' } }); };
    return joseC({ x: 560, y: 930, rosto: { giro: 0.6, olhar: [0.7, 0.1], boca: 'sorri' } }) + manjedoura(800, 936, 0.62, true) + mariaC({ x: 690, y: 946, pose: { ...AJOELHA, brN: { ang: [30, 80] } }, rosto: { giro: 0.7, olhar: [0.6, 0.6], boca: 'sorri' } }) + pr(1, 1150) + pr(0, 1010); },
  luz: LAMP(800, 800, 440, 0.65), cam: (t, p) => [lerp(960, 880, E.inOut(p)), lerp(720, 750, E.inOut(p)), lerp(1.2, 1.4, E.inOut(p))] }, 'Lucas 2:8-16');
// 8b. "que cuidavam dos rebanhos nos campos." o campo de noite: o rebanho e dois pastores junto ao fogo (Lucas 2:8)
PlV(T_CAMPOS, at(9), { set: (t) => campoNoiteC(t, {}), noite: true,
  at: (t) => rebanho(t, [[640, 900, 0.42], [1330, 905, 0.46, -1]]) + pastorM(0, { x: 770, y: 936, pose: { ...AJOELHA, brN: { ang: [50, 96] }, brT: { ang: [44, 90] } }, rosto: { giro: 0.7, olhar: [0.6, 0.5] } }) + fogueira(960, 944, t) + pastorM(1, { x: 1170, y: 932, dir: -1, propT: cajadoM, propAtras: true, pose: { ...POSE.pe, brT: { to: [70, -230] } }, rosto: { giro: 0.7, olhar: [0.5, 0.5] } }) + rebanho(t, [[560, 1010, 0.6], [1250, 1030, 0.64, -1], [900, 1090, 0.7]]),
  luz: (t) => luzQ(960, 870, 470 * (1 + 0.04 * Math.sin(t * 11)), 0.75), cam: [[960, 770, 1.6], [960, 720, 1.18]] });
// 9. "Mateus conta que os magos chegaram depois que Jesus nasceu." os magos atravessam o deserto; o dia vira noite e a estrela aparece
PlV(at(9), at(10), { set: (t) => desertoC(t, { ceu: 'dcCeuTarde' }),
  at: (t, p, u) => magosAndam(u, 760, { vento: 0.4 }),
  luz: (t, p) => `<rect x="-3000" y="-3000" width="8000" height="6000" fill="#161C4A" opacity="${r3(0.62 * E.inOut(p))}" style="mix-blend-mode:multiply"/>`,
  por: (t, p) => OP(E.inOut(prog(p, 0.3, 0.9)), estrela(820, 470, 0.5, t, { glow: 0.8 })),
  cam: (t, p) => [ULT.mg1.cab[0] + 70, lerp(730, 690, p), lerp(1.5, 1.2, E.inOut(p))], fim: (t, p) => ({ tom: p > 0.5 ? '#5A78D8' : '#F2B66A', tomOp: 0.14 }) }, 'Mateus 2:1');
// 10a. "E, quando chegam, o texto diz: "Ao entrarem na casa," a estrela sobre a casa de Belém; em "casa", a câmera empurra até a porta
PlV(at(10), T_VIRAM, { set: (t) => casaForaC(t, { casa: [1180, 1.7], estrela: [1050, 250, 0.55, 0.9] }), noite: true,
  at: (t, p, u) => { const x = Math.min(760 + u * 0 , 760); return magosAndam(Math.min(u, 2.6), 480, { presente: true, gap: 150, s: 0.95 }); },
  luz: (t) => luzQ(1180, 790, 420, 0.65),
  cam: (t) => { const tC = wtp(10, 'casa'), k = EZ.over(prog(t, tC - 0.1, tC + 0.25)), v = E.inOut(prog(t, at(10), tC - 0.1)); return [lerp(lerp(840, 960, v), 1150, k), lerp(700, 760, k), lerp(lerp(1.25, 1.35, v), 1.9, k)]; } }, 'Mateus 2:11');
// 10b. "viram o menino com Maria, sua mãe." dentro da casa: Maria e o menino, já em pé, de mãos dadas; os magos param, espantados
const mariaMenino = (t, o = {}) => mariaC({ x: 700, y: 930, pose: { ...POSE.pe, brN: { to: [84, -150] } }, rosto: { giro: 0.6, olhar: [0.7, 0.1], boca: 'sorri' }, ...(o.maria || {}) }) + meninoC({ x: 812, y: 936, pose: { ...POSE.pe, brT: { to: [-20, -150], dobra: -1 }, brN: { ang: [10, 20] } }, rosto: { giro: 0.45, olhar: [0.6, -0.3], boca: 'sorri' }, ...(o.menino || {}) });
PlV(T_VIRAM, at(11), { set: (t) => casaIntC(t, {}), fim: QUENTE,
  at: (t) => mariaMenino(t) + [2, 1, 0].map((i) => magoC(i, { x: 1090 + i * 130, y: 930 + i * 6, dir: -1, pose: { ...POSE.pe, ...LEVA }, propN: presente(i), rosto: { giro: 0.65, olhar: [0.7, 0.5], arreg: 0.6, sobr: [-0.3, 0.6], boca: 'o', abre: 0.2 } })).join(''),
  luz: LAMP(820, 700, 620, 0.5), cam: (t, p) => { const m = ULT.me.cab; return [lerp(940, m[0] + 20, E.inOut(p)), lerp(720, m[1] + 30, E.inOut(p)), lerp(1.3, 2.3, E.inOut(p))]; } });
// 11-12. "Casa." "E menino." a casa de fora, com empurrão em "Casa"; em "menino", o menino de perto
{
  const tM = wtp(12, 'menino') - 0.14;
  PlV(at(11), tM, { set: (t) => casaForaC(t, { casa: [960, 1.8], estrela: [960, 190, 0.55, 0.9] }), noite: true, luz: (t) => luzQ(960, 780, 430, 0.65),
    cam: (t) => { const k = EZ.over(prog(t, wtp(11, 'casa') - 0.08, wtp(11, 'casa') + 0.2)); return [960, lerp(640, 690, k), lerp(1.05, 1.5, k)]; } });
  PlV(tM, at(13), { set: (t) => casaIntC(t, {}), fim: QUENTE, at: (t) => mariaMenino(t, { menino: { rosto: { giro: 0.4, olhar: [0.4, -0.2], boca: 'sorri', abre: 0.25 } } }),
    luz: LAMP(820, 700, 620, 0.5), cam: (t) => { const m = ULT.me.cab, k = EZ.over(prog(t, tM, tM + 0.3)); return [m[0] + 10, m[1] + 20, lerp(2.0, 3.0, k) + prog(t, tM + 0.3, at(13)) * 0.15]; } });
}
