// Planos 6: a pedra (frases 93 a 107; 1 Samuel 17:48-53)
// Golias caindo: o boneco inteiro gira em torno dos pés, para a frente (para o lado de Davi), sem nada solto
const goliasCai = (o, rot) => `<g transform="rotate(${f1(rot)} ${f1(o.x)} ${f1(o.y)})">${golias({ ...o, noShadow: true })}</g>`;
// o gigante no chão, de longe (deitado de lado, rosto para baixo; da altura de Davi)
const GOL_CHAO = { x: 1380, y: 975, s: 0.93 };
const goliasDeitado = (t) => goliasCai({ ...GOL_CHAO, t, face: { lid: 1 } }, -88);

// ================================================================ 93. "O gigante começa a andar na direção dele."
P(at(93), at(94), (t) => {
  const p = prog(t, at(93), at(94));
  const s = vale(t) + davi({ ...DAV_V, t, bob: resp(t), atiradeira: 0, face: { look: [0.8, 0] } }) + golias({ ...GOL_V, x: lerp(GOL_V.x + 60, GOL_V.x - 40, p), t, walk: t * 4, face: { look: [-0.8, 0.3], brow: [[1, 0], [1, 0]] } });
  const [cx, cy, z] = camPlano(t, at(93), at(94), [1000, 660, 0.98], [1000, 680, 1.1]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:48');
som(at(93), 'passos_terra', 0.45, 2.5);
// ================================================================ 94-96. "E Davi corre. Não pra trás. Pra frente, na direção da linha de batalha."
P(at(94), at(95), (t) => {
  const p = prog(t, at(94), at(95));
  const s = chaoVale(t, { hz: 700, sol: [300, 150], seed: 9 }) + davi({ x: lerp(700, 1150, p), y: 1040, s: 0.92, t, walk: t * 12, lean: 7, atiradeira: Math.sin(t * 12) * 10, face: { look: [0.8, 0], brow: [[0.6, 0], [0.6, 0]] } });
  const [cx, cy, z] = camPlano(t, at(94), at(95), [800, 640, 1.2], [1100, 640, 1.1]);
  return out(olhar(s, cx, cy, z));
});
P(at(95), at(96), (t) => {   // "Não pra trás.": a linha de Israel, que tinha fugido, olha
  const [cx, cy, z] = camPlano(t, at(95), at(96), [960, 600, 1.35], [960, 600, 1.5]);
  return out(olhar(linhaIsr(t, { look: () => [0.7, 0], face: () => ({ wide: 0.7 }) }), cx, cy, z));
});
P(at(96), at(97), (t) => {   // de longe: Davi correndo no vale, Golias vindo
  const p = prog(t, at(96), at(97));
  const s = vale(t) + davi({ ...DAV_V, x: lerp(560, 860, p), t, walk: t * 12, lean: 7, atiradeira: Math.sin(t * 12) * 10 }) + golias({ ...GOL_V, x: GOL_V.x - 40 - 30 * p, t, walk: t * 4 });
  const [cx, cy, z] = camPlano(t, at(96), at(97), [900, 660, 1.0], [1020, 680, 1.12]);
  return out(olhar(s, cx, cy, z));
});
som(at(94), 'corrida', 0.4, 3.6);
// ================================================================ 97. "Enfia a mão na bolsa e tira uma pedra." (17:49)
// a mão desce pela lateral até a boca da bolsa e some atrás da aba; volta com a pedra presa entre os dedos
P(at(97), at(98), (t) => {
  const T = at(97), D = pw(97, 'tira') - 0.05;
  const desce = kf(t, [[T, 0], [T + 0.45, 1, E.inOut], [D, 1], [D + 0.5, 0, E.inOut]]), comPedra = t > D - 0.05;
  const to = [lerp(150, 112, desce), lerp(-200, -106, desce)];
  const s = chaoVale(t, { hz: 640, seed: 3 }) + davi({ x: 960, y: 1060, s: 1.05, t, bob: resp(t), armL: { to: [-118, -150], bend: -1, prop: cajado(), propBack: true }, armR: { to, bend: 1, prop: comPedra ? (x, y) => pedraLisa(x + 4, y + 6, 0.55) : null }, face: { look: [0.4, 0.7] } });
  const [cx, cy, z] = camPlano(t, at(97), at(98), [1060, 780, 1.85], [1060, 760, 2.0]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:49');
som(at(97) + 0.4, 'pano', 0.3); som(pw(97, 'tira'), 'pedras', 0.25);
// ================================================================ 98. "E arremessa com a atiradeira."
// a atiradeira gira ao lado da cabeça (a mão longe do rosto), e o braço solta para a frente
P(at(98), at(99), (t) => {
  const T = at(98), S = fim(98) - 0.15, gira = t < S;
  const ang = gira ? 180 + (t - T) * 1100 : 60, solta = E.out(prog(t, S, S + 0.2));
  const to = gira ? [200, -420] : [lerp(200, 250, solta), lerp(-420, -250, solta)];
  const s = chaoVale(t, { hz: 700, sol: [300, 150], seed: 9 }) + davi({ x: 900, y: 1060, s: 1.0, t, bob: resp(t), lean: gira ? -3 : 6 * solta, armR: { to, bend: 1, prop: atiradeira(ang, gira, 60) }, face: { look: [0.8, -0.2], brow: [[0.8, 0], [0.8, 0]], open: 0.2 } });
  const [cx, cy, z] = camPlano(t, at(98), at(99), [1000, 620, 1.25], [1000, 600, 1.4]);
  const vu = gira ? `<ellipse cx="${f1(900 + 200)}" cy="${f1(1060 - 420)}" rx="70" ry="66" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.35" stroke-dasharray="40 30" transform="rotate(${f1((t * 1100) % 360)} 1100 640)"/>` : '';
  return out(olhar(s + vu, cx, cy, z));
});
som(at(98), 'whoosh2', 0.35); som(at(98) + 0.4, 'whoosh2', 0.3); som(fim(98) - 0.15, 'whoosh2', 0.5);
// ================================================================ 99-100. "A pedra acerta o filisteu na testa. E fica encravada."
// a pedra entra pela esquerda e para na testa, logo abaixo da aba do capacete; um clarão, tudo treme; nada de sangue
const GOL_T = { x: 960, y: 1200, s: 1.25 };
const testa = () => { const [x, y] = noMundo({ ...GOL_T, larg: 1.1 }, 0, -398 - 34); return [x, y]; };
P(at(99), at(100), (t) => {
  const TA = pw(99, 'acerta') + 0.1, [tx, ty] = testa();
  const chegou = t >= TA, p = prog(t, at(99), TA);
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ ...GOL_T, t, bob: chegou ? 0 : resp(t), face: chegou ? { wide: 1, look: [0, -0.4], mouth: 'o', open: 0.4 } : { look: [-0.8, 0.2], brow: [[1, 0], [1, 0]] } });
  const pedra = chegou ? pedraLisa(tx, ty, 0.62, 20) : pedraLisa(lerp(-200, tx, p), lerp(ty + 60, ty, p), 0.7, t * 900);
  const flash = chegou ? brilho(tx, ty, 160, 0.9 * (1 - prog(t, TA, TA + 0.35)), 'jzGlowW') : '';
  const [cx, cy, z] = camPlano(t, at(99), at(100), [960, 640, 1.15], [960, 700, 1.45], EZ.snap);
  return out(olhar(s + pedra + flash, cx, cy, z, ...tremor(t, TA, 12, 0.5)));
}, null);
P(at(100), at(101), (t) => {
  const [tx, ty] = testa();
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ ...GOL_T, t, lean: -2 * prog(t, at(100), at(101)), face: { wide: 0.6, look: [0, -0.6], lid: 0.4 + 0.4 * prog(t, at(100), at(101)), mouth: 'o', open: 0.3 } }) + pedraLisa(tx, ty, 0.62, 20);
  const [cx, cy, z] = camPlano(t, at(100), at(101), [tx, ty + 40, 2.0], [tx, ty + 60, 2.25]);
  return out(olhar(s, cx, cy, z));
});
som(pw(99, 'acerta') + 0.1, 'slam', 0.5);
// ================================================================ 101. "O gigante cai com o rosto no chão." de longe, a poeira sobe
P(at(101), at(102), (t) => {
  const T = at(101) + 0.15, q = clamp((t - T) / 0.75), rot = -88 * q * q, chao = T + 0.75;
  let s = vale(t) + davi({ ...DAV_V, x: 600, t, bob: resp(t), atiradeira: 30, comPedra: false, face: { look: [0.8, 0], wide: 0.3 } }) + goliasCai({ ...GOL_CHAO, t, face: { lid: 1 } }, rot);
  if (t > chao) s += poeira(t, GOL_CHAO.x - 260, GOL_CHAO.y, chao, 0.8, 7);
  const [cx, cy, z] = camPlano(t, at(101), at(102), [1150, 700, 1.15], [1100, 720, 1.0]);
  return out(olhar(s, cx, cy, z, ...tremor(t, chao, 14, 0.6)));
});
som(at(101) + 0.9, 'baque', 0.6); som(at(101) + 0.9, 'terremoto_pedras', 0.25, 1.4);
// ================================================================ 102. "Sem espada na mão, com uma atiradeira e uma pedra, Davi derrubou o filisteu." (17:50)
const T102D = pw(102, 'davi') - 0.25;
P(at(102), T102D, (t) => {   // a atiradeira vazia na mão, de perto
  const s = chaoVale(t, { hz: 700, sol: [300, 150], seed: 9 }) + davi({ x: 900, y: 1060, s: 1.0, t, bob: resp(t), armR: { to: [130, -150], prop: atiradeira(0, false, 60) }, face: { look: [0.8, 0.1] } });
  const [cx, cy, z] = camPlano(t, at(102), T102D, [1020, 760, 1.9], [1020, 740, 1.65]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:50');
P(T102D, at(103), (t) => {
  const s = vale(t) + davi({ ...DAV_V, x: 600, t, bob: resp(t), atiradeira: 0, comPedra: false, face: { look: [0.8, 0.3] } }) + goliasDeitado(t);
  const [cx, cy, z] = camPlano(t, T102D, at(103), [1050, 720, 1.3], [1050, 680, 0.95]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 103. a espada (17:51): tudo em silhueta, de longe, contra o céu vermelho; corta antes do golpe
const silhueta = (inner) => `<g filter="url(#dgSilh)">${inner}</g>`;
const SILH_DEF = `<defs><filter id="dgSilh"><feColorMatrix type="matrix" values="0 0 0 0 0.10  0 0 0 0 0.06  0 0 0 0 0.08  0 0 0 1 0"/></filter></defs>`;
function campoSilh(t) {
  let s = ceu(t, { id: 'jzSkyRed', y: 90, sol: [1560, 700] }) + `<circle cx="1560" cy="780" r="150" fill="#F2B36B" opacity="0.8"/>`;
  s += `<path d="M -1400 820 C -400 800 900 830 1600 810 C 2400 795 2900 815 3300 820 L 3300 1600 L -1400 1600 Z" fill="#3A2028"/>`;
  return s;
}
const T103S = pw(103, 'sobe') - 0.2, T103T = pw(103, 'tira') - 0.2, T103A = pw(103, 'acaba') - 0.45;
P(at(103), T103S, (t) => {   // "Ele corre,"
  const p = prog(t, at(103), T103S);
  const s = vale(t) + davi({ ...DAV_V, x: lerp(600, 760, p), t, walk: t * 12, lean: 7, atiradeira: 0, comPedra: false }) + goliasDeitado(t);
  const [cx, cy, z] = camPlano(t, at(103), T103S, [1050, 700, 1.1], [1150, 700, 1.2]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:51');
// em cima do gigante: Davi de pé sobre o corpo deitado (silhuetas), de longe
const GD = { x: 760, y: 840, s: 0.55 };
const deitadoSilh = (t) => goliasCai({ x: 1100, y: 850, s: 0.55, t }, -88);
P(T103S, T103T, (t) => {
  const s = campoSilh(t) + silhueta(deitadoSilh(t) + davi({ x: 990, y: 806, s: 0.42, t, bob: resp(t), semCajado: true, bolsa: false, face: {} }));
  const [cx, cy, z] = camPlano(t, T103S, T103T, [980, 700, 1.4], [980, 680, 1.25]);
  return out(olhar(SILH_DEF + s, cx, cy, z));
});
P(T103T, T103A, (t) => {   // a espada já erguida (pose, sem o gesto de sacar)
  const s = campoSilh(t) + silhueta(deitadoSilh(t) + davi({ x: 990, y: 806, s: 0.42, t, bob: resp(t), semCajado: true, bolsa: false, armR: { to: [150, -440], bend: 1, prop: espada(8, 190) }, armL: { to: [-112, -150] } }));
  const [cx, cy, z] = camPlano(t, T103T, T103A, [990, 640, 1.25], [990, 620, 1.45]);
  return out(olhar(SILH_DEF + s, cx, cy, z));
});
P(T103A, at(104), (t) => {   // "e acaba com ele usando a arma dele.": o rosto dos soldados de Israel, não o golpe
  const [cx, cy, z] = camPlano(t, T103A, at(104), [960, 600, 1.25], [960, 600, 1.45]);
  return out(olhar(linhaIsr(t, { look: () => [0.7, 0.1], face: () => ({ wide: 0.6, mouth: 'o', open: 0.2 }) }), cx, cy, z));
});
som(at(103), 'corrida', 0.3, 1.2); som(T103T, 'espada', 0.4); som(T103A + 0.1, 'trompa_a', 0.12);
// ================================================================ 104. "Do outro lado do vale, os filisteus veem que o campeão deles está morto."
function linhaFil(t, o = {}) {
  let s = ceu(t, { y: 90, sol: [1700, 150] });
  s += `<path d="M -1400 760 C -400 720 800 750 1600 730 C 2400 710 2900 740 3300 750 L 3300 1600 L -1400 1600 Z" fill="#AE9A72" ${stk(6)}/>`;
  for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) {
    const j = i + k * 7, foge = o.foge ? E.inOut(prog(t, o.foge + j * 0.04, o.foge + 1.3)) : 0, x0 = (k ? 270 : 130) + i * 270;
    const x = x0 + foge * 1400, y = 790 + (k ? 0 : 230), sc = k ? 0.42 : 0.6;
    s += soldadoFil({ x, y, s: sc, t, bob: resp(t, j), walk: foge > 0 && foge < 1 ? t * 12 + j : null, flip: foge > 0, medo: o.medo, face: { look: [-0.6, 0.1] } }, j);
  }
  return s;
}
P(at(104), at(105), (t) => {
  const m = t > pw(104, 'morto') - 0.2;
  const [cx, cy, z] = camPlano(t, at(104), at(105), [960, 600, 1.0], [1000, 620, 1.2]);
  return out(olhar(linhaFil(t, { medo: m }), cx, cy, z));
}, '1 Samuel 17:51');
// ================================================================ 105. "E fogem."
P(at(105), at(106), (t) => { const [cx, cy, z] = camPlano(t, at(105), at(106), [1000, 620, 1.2], [1150, 620, 1.05]); return out(olhar(linhaFil(t, { medo: true, foge: at(105) - 0.05 }), cx, cy, z)); });
som(at(105), 'corrida', 0.45, 2);
// ================================================================ 106. "Os homens de Israel e de Judá dão o grito de guerra." (17:52)
P(at(106), at(107), (t) => {
  const g = t > pw(106, 'grito') - 0.3;
  const [cx, cy, z] = camPlano(t, at(106), at(107), [960, 640, 1.05], [960, 600, 1.2]);
  return out(olhar(linhaIsr(t, { grito: g, look: () => [0.6, 0] }), cx, cy, z, ...tremor(t, pw(106, 'grito') - 0.2, 6, 0.6)));
}, '1 Samuel 17:52');
som(pw(106, 'grito') - 0.3, 'clamor', 0.5);
// ================================================================ 107. a perseguição até Gate: o vale de longe, Israel desce e os filisteus somem do outro lado
const T107A = pw(107, 'atrás') - 0.2, T107G = pw(107, 'até') - 0.2;
P(at(107), T107A, (t) => {
  const [cx, cy, z] = camPlano(t, at(107), T107A, [400, 600, 1.2], [700, 640, 0.95]);
  return out(olhar(vale(t, { estado: 'grito', tt: at(107) - 0.3 }), cx, cy, z));
});
P(T107A, T107G, (t) => {
  const [cx, cy, z] = camPlano(t, T107A, T107G, [1600, 600, 1.1], [1900, 560, 1.3]);
  return out(olhar(vale(t, { estado: 'fogem', tt: T107A - 0.5, sol: [2200, 150] }), cx, cy, z));
});
P(T107G, at(108), (t) => {   // Gate ao longe: o muro e a porta da cidade, a poeira da corrida
  let s = ceu(t, { y: 90, sol: [1600, 150] }) + `<path d="M -1400 700 C -400 680 900 700 1600 690 C 2400 680 2900 700 3300 700 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(5)}/>`;
  s += `<rect x="780" y="430" width="1100" height="280" fill="#C9B48E" ${stk(6)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `<rect x="${780 + i * 100}" y="400" width="60" height="40" fill="#C9B48E" ${stk(5)}/>`).join('') + `<path d="M 1250 710 L 1250 560 Q 1330 480 1410 560 L 1410 710 Z" fill="#3A2A20" ${stk(6)}/>`;
  s += poeira(t, 900, 760, T107G, 1.2, 8);
  const [cx, cy, z] = camPlano(t, T107G, at(108), [1300, 600, 1.3], [1250, 600, 1.05]);
  return out(olhar(s, cx, cy, z));
});
som(at(107), 'corrida', 0.4, 5.5); som(at(107), 'clamor', 0.25);
