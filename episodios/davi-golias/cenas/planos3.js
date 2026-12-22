// Planos 3: Davi chega ao acampamento (frases 41 a 60; 1 Samuel 17:17-31)
const JES_C = { x: 760, y: 1005, s: 0.86 };
const jesse = (o) => boneco({ ...JES_C, ...o, lean: -3, c: JESSE, face: { open: o.fala || 0, ...(o.face || {}) }, armL: { to: [-118, -150], bend: -1, prop: bordao(), propBack: true }, armR: o.armR || { to: [112, -140] } });

// ================================================================ 41. "Um dia, Jessé chama o filho mais novo." (17:17)
P(at(41), at(42), (t) => {
  // o braço de Jessé acena para o lado de fora (a mão não passa na frente do corpo)
  const ac = Math.sin(PI * prog(t, pw(41, 'chama') - 0.1, fim(41) + 0.2));
  const s = casaJesse(t) + jesse({ t, bob: resp(t), armR: { to: [lerp(112, 200, ac), lerp(-140, -260, ac)] }, face: { look: [0.6, 0] } }) + davi({ x: 1260, y: 1005, s: 0.76, t, bob: resp(t, 1), face: { look: [-0.7, 0] } });
  const [cx, cy, z] = camPlano(t, at(41), at(42), [1000, 640, 1.2], [1000, 620, 1.02]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:17');

// ================================================================ 42-43. as ordens de Jessé: o cesto com grãos, pães e queijos
// Jessé segura o cesto pela alça, do lado de fora do corpo; depois, o cesto já na mão de Davi (corte, sem passar de mão em mão)
const T42L = pw(42, 'leveos') - 0.2;
P(at(42), T42L, (t) => {
  const s = casaJesse(t) + jesse({ t, bob: resp(t), fala: falar(t, seg(42), T42L), armR: { to: [170, -170], prop: cesto() }, face: { look: [0.6, 0] } }) + davi({ x: 1260, y: 1005, s: 0.76, t, bob: resp(t, 1), face: { look: [-0.7, 0.3] } });
  const [cx, cy, z] = camPlano(t, at(42), T42L, [900, 620, 1.25], [900, 600, 1.45]);
  return out(olhar(s, cx, cy, z));
});
P(T42L, at(43), (t) => {
  const s = casaJesse(t) + jesse({ t, bob: resp(t), fala: falar(t, T42L, fim(42)), face: { look: [0.6, 0] } }) + davi({ x: 1260, y: 1005, s: 0.76, t, bob: resp(t, 1), armR: { to: [150, -160], prop: cesto() }, face: { look: [-0.7, 0] } });
  const [cx, cy, z] = camPlano(t, T42L, at(43), [1000, 640, 1.05], [1060, 620, 1.2]);
  return out(olhar(s, cx, cy, z));
});
const T43V = pw(43, 'veja') - 0.2;
P(at(43), T43V, (t) => {
  const s = casaJesse(t) + jesse({ t, bob: resp(t), fala: falar(t, seg(43), T43V), face: { look: [0.6, 0] } }) + davi({ x: 1260, y: 1005, s: 0.76, t, bob: resp(t, 1), armR: { to: [150, -160], prop: cesto() }, face: { look: [-0.7, 0] } });
  const [cx, cy, z] = camPlano(t, at(43), T43V, [1100, 640, 1.35], [1000, 620, 1.15]);
  return out(olhar(s, cx, cy, z));
});
P(T43V, at(44), (t) => {   // "Veja como estão seus irmãos.": Jessé de perto, preocupado
  const s = casaJesse(t) + jesse({ t, bob: resp(t), fala: falar(t, T43V, fim(43)), face: { look: [0.6, 0], brow: [[-0.5, 0.4], [-0.5, 0.4]] } });
  const [cx, cy, z] = camPlano(t, T43V, at(44), [760, 600, 1.9], [760, 590, 2.2]);
  return out(olhar(s, cx, cy, z));
});

// ================================================================ 44. "Davi levanta de madrugada, deixa o rebanho com outro pastor e parte." (17:20)
const T44D = pw(44, 'deixa') - 0.2, T44P = pw(44, 'parte') - 0.15;
P(at(44), T44D, (t) => {
  const s = campoBelem(t, { ceu: 'jzSkyGold', sol: [300, 640] }) + escuro(0.18, '#2A1830') + ovelhas(t, OV_CAMPO.slice(0, 5)) + davi({ ...DAV_C, t, bob: resp(t), armR: { to: [150, -160], prop: cesto() }, face: { look: [0.3, 0], lid: 0.3 } });
  const [cx, cy, z] = camPlano(t, at(44), T44D, [960, 560, 0.95], [960, 600, 1.1]);
  return out(olhar(s, cx, cy, z));
});
P(T44D, T44P, (t) => {
  const s = campoBelem(t, { ceu: 'jzSkyGold', sol: [300, 600] }) + escuro(0.12, '#2A1830') + ovelhas(t, OV_CAMPO.slice(0, 5)) +
    boneco({ x: 640, y: 1000, s: 0.78, t, bob: resp(t, 2), c: PASTOR2, armL: { to: [-118, -150], bend: -1, prop: cajado(), propBack: true }, face: { look: [0.7, 0], curve: 0.3 } }) +
    davi({ x: 1100, y: 1000, s: 0.76, t, bob: resp(t), armR: { to: [150, -160], prop: cesto() }, face: { look: [-0.7, 0], curve: 0.3 } });
  const [cx, cy, z] = camPlano(t, T44D, T44P, [870, 620, 1.2], [870, 620, 1.05]);
  return out(olhar(s, cx, cy, z));
});
P(T44P, at(45), (t) => {
  const p = prog(t, T44P, at(45));
  const s = campoBelem(t, { ceu: 'jzSkyGold', sol: [300, 560] }) + escuro(0.06, '#2A1830') + davi({ x: lerp(900, 1500, p), y: 980, s: 0.55, t, walk: t * 7, armR: { to: [150, -160], prop: cesto() }, face: { look: [0.6, 0] } });
  const [cx, cy, z] = camPlano(t, T44P, at(45), [1000, 600, 1.0], [1250, 600, 1.15]);
  return out(olhar(s, cx, cy, z));
});
som(at(44), 'passaros', 0.18, 2); som(T44P, 'passos_terra', 0.3, 2);

// ================================================================ 45. "Chega no acampamento bem na hora em que o exército sai pra linha de batalha, com grito de guerra." (17:20)
const T45G = pw(45, 'grito') - 0.25;
P(at(45), T45G, (t) => {
  const p = prog(t, at(45), T45G);
  let s = acampamento(t);
  for (let i = 0; i < 6; i++) s += soldadoIsr({ x: 1200 + i * 150 + 300 * p, y: 900 + (i % 2) * 30, s: 0.5, t, walk: t * 8 + i }, i);
  s += davi({ x: lerp(400, 640, p), y: 1010, s: 0.7, t, walk: t * 6, armR: { to: [150, -160], prop: cesto() }, face: { look: [0.6, 0] } });
  const [cx, cy, z] = camPlano(t, at(45), T45G, [800, 620, 1.1], [1000, 620, 0.98]);
  return out(olhar(s, cx, cy, z));
});
P(T45G, at(46), (t) => {
  const [cx, cy, z] = camPlano(t, T45G, at(46), [960, 620, 1.2], [960, 600, 1.0], EZ.snap);
  return out(olhar(linhaIsr(t, { grito: true, look: () => [0.6, 0] }), cx, cy, z, ...tremor(t, T45G + 0.1, 6, 0.5)));
});
som(T45G, 'clamor', 0.45); som(at(45), 'passos_terra', 0.3, 2.5);

// ================================================================ 46. "Israel de um lado. Os filisteus do outro." (17:21)
const T46F = pw(46, 'os') - 0.2;
P(at(46), T46F, (t) => { const [cx, cy, z] = camPlano(t, at(46), T46F, [-80, 520, 1.5], [0, 540, 1.35]); return out(olhar(vale(t), cx, cy, z)); }, '1 Samuel 17:21');
P(T46F, at(47), (t) => { const [cx, cy, z] = camPlano(t, T46F, at(47), [2000, 540, 1.35], [2080, 520, 1.5]); return out(olhar(vale(t), cx, cy, z)); });

// ================================================================ 47. "Davi deixa a carga com quem cuidava dos suprimentos e corre até a linha, procurando os irmãos." (17:22)
const T47C = pw(47, 'corre') - 0.2;
P(at(47), T47C, (t) => {
  // o cesto já está no chão, junto da carroça; o guarda dos suprimentos de pé ao lado
  const s = acampamento(t) + carroca(700, 1000, 0.9) + cesto()(930, 900) + boneco({ x: 520, y: 1010, s: 0.74, t, bob: resp(t, 3), c: IRMAO(5), face: { look: [0.6, 0] } }) +
    davi({ x: 1180, y: 1010, s: 0.72, t, bob: resp(t), face: { look: [0.6, 0] } });
  const [cx, cy, z] = camPlano(t, at(47), T47C, [900, 640, 1.1], [960, 620, 1.0]);
  return out(olhar(s, cx, cy, z));
});
P(T47C, at(48), (t) => {
  const p = prog(t, T47C, at(48));
  const s = acampamento(t) + davi({ x: lerp(500, 1500, p), y: 1010, s: 0.7, t, walk: t * 11, lean: 6, face: { look: [0.7, 0] } });
  const [cx, cy, z] = camPlano(t, T47C, at(48), [800, 620, 1.05], [1300, 620, 1.05]);
  return out(olhar(s, cx, cy, z));
});
som(T47C, 'corrida', 0.35, 2.6);

// ================================================================ 48-60. na linha de batalha: Davi, os irmãos e os soldados
// a fileira de Israel na crista de perto, com Davi no meio dela. o.dav: opções de Davi; o.eli: de Eliabe; o.sol: de um soldado
const DAV_L = { x: 960, y: 1015, s: 0.7 }, ELI_L = { x: 600, y: 1015, s: 0.9 }, SOL_L = { x: 1400, y: 1015, s: 0.86 };
function naLinha(t, o = {}) {
  let s = ceu(t, { y: 90 }) + `<path d="M -1400 760 C -400 720 800 750 1600 730 C 2400 710 2900 740 3300 750 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(6)}/>`;
  // soldados ao fundo (menores), parados ou fugindo
  for (let i = 0; i < 8; i++) {
    const foge = o.fogem ? E.inOut(prog(t, o.fogem + i * 0.05, o.fogem + 1.6)) : 0;
    const x = -200 + i * 290 - foge * 1100, emPe = foge > 0 && foge < 1;
    s += soldadoIsr({ x, y: 800, s: 0.4, t, walk: emPe ? t * 12 + i : null, flip: foge > 0, medo: o.fogem && t > o.fogem, face: { look: [o.fogem ? -0.6 : 0.5, 0] } }, i + 3);
  }
  if (o.eli !== false) s += soldadoIsr({ ...ELI_L, c: ELIABE, t, bob: resp(t, 1), ...(o.eli || {}) }, 0);
  if (o.sol !== false) s += soldadoIsr({ ...SOL_L, t, bob: resp(t, 2), ...(o.sol || {}) }, 2);
  s += davi({ ...DAV_L, t, bob: resp(t), semCajado: true, ...(o.dav || {}) });
  return s;
}
const T48G = pw(48, 'gigante') - 0.25;
P(at(48), T48G, (t) => {
  const s = naLinha(t, { dav: { face: { open: falar(t, seg(48), T48G) * 0.6, look: [-0.6, 0], curve: 0.4 } }, eli: { face: { look: [0.6, 0] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(48), T48G, [900, 640, 1.2], [900, 630, 1.35]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:23');
P(T48G, at(49), (t) => {
  const p = prog(t, T48G, at(49)), gx = lerp(1700, 1560, p);
  const s = vale(t) + golias({ x: gx, y: colinaD(gx) + 60, s: 0.34, t, walk: t * 5 });
  const [cx, cy, z] = camPlano(t, T48G, at(49), [1400, 560, 1.2], [1560, 560, 1.7]);
  return out(olhar(s, cx, cy, z));
});
P(at(49), at(50), (t) => { const [cx, cy, z] = camPlano(t, at(49), at(50), [960, 640, 1.0], [960, 600, 1.12]); return out(olhar(golFala(t, 49, pw(49, 'grita'), fim(49), { aponta: true }), cx, cy, z)); });
P(at(50), at(51), (t) => {   // "E Davi ouve.": Davi de perto, sério
  const s = naLinha(t, { dav: { face: { look: [0.8, -0.1], brow: [[0.3, 0], [0.3, 0]] } }, eli: { face: { look: [0.6, 0], wide: 0.5 } }, sol: { face: { look: [0.6, 0], wide: 0.5 } } });
  const [cx, cy, z] = camPlano(t, at(50), at(51), [960, 640, 1.9], [960, 650, 2.15]);
  return out(olhar(s, cx, cy, z));
});
som(T48G, 'passos_terra', 0.35, 2); som(pw(49, 'grita'), 'clamor', 0.2);
// ================================================================ 51. "os soldados em volta dele fogem com muito medo." (17:24)
P(at(51), at(52), (t) => {
  const tf = pw(51, 'fogem') - 0.3, foge = E.inOut(prog(t, tf, tf + 1.2));
  const s = naLinha(t, { fogem: tf, eli: { x: ELI_L.x - 700 * foge, walk: foge > 0 && foge < 1 ? t * 12 : null, flip: foge > 0, medo: t > tf }, sol: { x: SOL_L.x - 1300 * foge, walk: foge > 0 && foge < 1 ? t * 12 + 1 : null, flip: foge > 0, medo: t > tf }, dav: { face: { look: [-0.5, 0] } } });
  const [cx, cy, z] = camPlano(t, at(51), at(52), [960, 620, 1.15], [960, 620, 0.98]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:24');
som(pw(51, 'fogem'), 'corrida', 0.4, 2);
// ================================================================ 52. o que os soldados dizem (17:25)
const T52R = pw(52, 'rei') - 0.3;
P(at(52), T52R, (t) => {
  // um soldado aponta para o vale com o braço de fora (a mão vai por cima, longe do rosto)
  const ap = E.inOut(prog(t, seg(52), seg(52) + 0.5));
  const s = naLinha(t, { eli: false, sol: { face: { open: falar(t, seg(52), T52R), look: [-0.6, 0], wide: 0.4 }, armR: { to: [lerp(118, 240, ap), lerp(-150, -300, ap)], bend: 1 } }, dav: { face: { look: [0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(52), T52R, [1100, 640, 1.3], [1120, 620, 1.45]);
  return out(olhar(s, cx, cy, z));
});
P(T52R, at(53), (t) => {
  const s = naLinha(t, { eli: false, sol: { face: { open: falar(t, T52R, fim(52)), look: [-0.6, 0] } }, dav: { face: { look: [0.6, 0], brow: [[0, 0.5], [0, 0.5]] } } });
  const [cx, cy, z] = camPlano(t, T52R, at(53), [1100, 620, 1.45], [1060, 640, 1.2]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 53-54. Davi pergunta (17:26)
P(at(53), at(54), (t) => {
  const s = naLinha(t, { eli: false, dav: { face: { look: [0.6, 0] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(53), at(54), [1060, 640, 1.2], [1060, 620, 1.05]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:26');
const T54Q = pw(54, 'quem') - 0.2;
P(at(54), T54Q, (t) => {
  const s = naLinha(t, { eli: false, dav: { face: { open: falar(t, seg(54), T54Q), look: [0.6, 0] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(54), T54Q, [960, 620, 1.7], [960, 620, 1.9]);
  return out(olhar(s, cx, cy, z));
});
P(T54Q, at(55), (t) => {
  // Davi aponta para o vale (lado de fora do corpo); a mão sobe pela lateral, longe do rosto
  const ap = E.inOut(prog(t, T54Q, T54Q + 0.5));
  const s = naLinha(t, { eli: false, dav: { armR: { to: [lerp(108, 250, ap), lerp(-132, -300, ap)], bend: 1 }, face: { open: falar(t, T54Q, fim(54)), look: [0.8, 0], brow: [[0.5, 0], [0.5, 0]] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, T54Q, at(55), [1000, 640, 1.35], [1000, 620, 1.15]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 55-58. Eliabe (17:28-29)
P(at(55), at(56), (t) => {
  const vira = E.inOut(prog(t, pw(55, 'escuta') - 0.4, pw(55, 'escuta')));
  const s = naLinha(t, { sol: false, eli: { face: { look: [lerp(-0.3, 0.8, vira), 0] } }, dav: { face: { look: [0.6, 0], open: 0.2 } } });
  const [cx, cy, z] = camPlano(t, at(55), at(56), [800, 620, 1.2], [700, 600, 1.45]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:28');
P(at(56), at(57), (t) => {
  const s = naLinha(t, { sol: false, eli: { face: { look: [0.8, 0], brow: [[1, 0], [1, 0]], curve: -0.5 } } });
  const [cx, cy, z] = camPlano(t, at(56), at(57), [640, 600, 1.9], [640, 590, 2.2]);
  return out(olhar(s, cx, cy, z));
});
// Eliabe aponta para Davi: o braço esquerdo dele sai para o lado de Davi (direita da tela) pela frente do peito? Não:
// Eliabe usa o braço direito (o do lado de Davi), que sai pela lateral, sem cruzar o corpo; a lança passa para a outra mão.
const eliBravo = (t, a, b, aponta) => {
  const ap = aponta ? E.inOut(prog(t, a, a + 0.45)) : 0;
  return { face: { open: falar(t, a, b), look: [0.8, 0], brow: [[1, 0], [1, 0]] }, armL: { to: [-112, -170], prop: lanca({ ang: -4 }), propBack: true }, armR: { to: [lerp(112, 190, ap), lerp(-140, -230, ap)], bend: 1 } };
};
const T57C = pw(57, 'com') - 0.2, T57V = pw(57, 'você#2') - 0.2;
P(at(57), T57C, (t) => { const [cx, cy, z] = camPlano(t, at(57), T57C, [800, 620, 1.3], [780, 610, 1.45]); return out(olhar(naLinha(t, { sol: false, eli: eliBravo(t, seg(57), T57C, true), dav: { face: { look: [-0.7, 0] } } }), cx, cy, z)); });
P(T57C, T57V, (t) => { const [cx, cy, z] = camPlano(t, T57C, T57V, [960, 640, 1.6], [960, 640, 1.8]); return out(olhar(naLinha(t, { sol: false, eli: eliBravo(t, T57C - 1, T57V, true), dav: { face: { look: [-0.7, 0], brow: [[-0.4, 0.3], [-0.4, 0.3]] } } }), cx, cy, z)); });
P(T57V, at(58), (t) => { const [cx, cy, z] = camPlano(t, T57V, at(58), [700, 600, 1.7], [720, 610, 1.4]); return out(olhar(naLinha(t, { sol: false, eli: eliBravo(t, T57V - 1, fim(57), true), dav: { face: { look: [-0.7, 0] } } }), cx, cy, z)); });
P(at(58), at(59), (t) => {
  // "O que fiz agora?": Davi abre os braços para os lados, baixo (as mãos longe do corpo)
  const ab = Math.sin(PI * prog(t, seg(58), fim(58)));
  const s = naLinha(t, { sol: false, eli: { face: { look: [0.8, 0], brow: [[0.8, 0], [0.8, 0]] } }, dav: { armL: { to: [lerp(-110, -190, ab), lerp(-132, -170, ab)] }, armR: { to: [lerp(108, 190, ab), lerp(-132, -170, ab)] }, face: { open: falar(t, seg(58), fim(58)), look: [-0.7, 0], brow: [[-0.4, 0.4], [-0.4, 0.4]] } } });
  const [cx, cy, z] = camPlano(t, at(58), at(59), [900, 640, 1.5], [900, 630, 1.3]);
  return out(olhar(s, cx, cy, z));
});
P(at(59), at(60), (t) => {   // e vira para outro soldado
  const s = naLinha(t, { eli: { x: 520, face: { look: [0.6, 0], brow: [[0.7, 0], [0.7, 0]] } }, dav: { face: { open: falar(t, pw(59, 'pergunta'), fim(59)), look: [0.8, 0] } }, sol: { face: { look: [-0.6, 0] } } });
  const [cx, cy, z] = camPlano(t, at(59), at(60), [900, 640, 1.2], [1120, 640, 1.3]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 60. "Até que as palavras dele chegam aos ouvidos do rei." (17:31) um soldado corre até a tenda do rei
P(at(60), at(61), (t) => {
  const p = prog(t, at(60), at(61));
  const s = tendaSaul(t, { extra: (t) => saul({ ...SAUL_P, t, bob: resp(t), face: { look: [lerp(0, -0.8, E.inOut(prog(t, at(60) + 1.4, at(60) + 1.9))), 0] } }) + soldadoIsr({ x: lerp(200, 640, p), y: 1010, s: 0.74, t, walk: t * 11, face: { look: [0.7, 0] } }, 4) });
  const [cx, cy, z] = camPlano(t, at(60), at(61), [760, 640, 1.05], [880, 620, 1.2]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:31');
som(at(60), 'passos_terra', 0.35, 2);
