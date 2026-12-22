// Planos 4: diante do rei, a armadura, o riacho (frases 61 a 80; 1 Samuel 17:31-40)
// Saul à esquerda, Davi à direita, na frente da tenda do rei
const SAU_R = { x: 700, y: 1010, s: 0.96 }, DAV_R = { x: 1200, y: 1010, s: 0.74 };
const reiDavi = (t, os = {}, od = {}, extra = '') => tendaSaul(t, { extra: (t) => abner({ x: 360, y: 990, s: 0.8, t, bob: resp(t, 3), face: { look: [0.6, 0] } }) + saul({ ...SAU_R, t, bob: resp(t), face: { look: [0.7, 0], ...(os.face || {}) }, ...os }) + davi({ ...DAV_R, t, bob: resp(t, 1), semCajado: true, face: { look: [-0.7, 0], ...(od.face || {}) }, ...od }) + extra });

P(at(61), at(62), (t) => {   // "Saul manda chamar o rapaz.": Davi entra pela direita
  const p = E.out(prog(t, at(61), at(62)));
  const s = reiDavi(t, { face: { open: falar(t, seg(61), pw(61, 'chamar') + 0.3) * 0.5 } }, { x: lerp(1700, DAV_R.x, p), walk: p < 0.98 ? t * 7 : null });
  const [cx, cy, z] = camPlano(t, at(61), at(62), [960, 620, 1.0], [960, 640, 1.08]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:32');
P(at(62), at(63), (t) => { const [cx, cy, z] = camPlano(t, at(62), at(63), [1000, 640, 1.15], [1100, 640, 1.35]); return out(olhar(reiDavi(t), cx, cy, z)); });
som(at(61), 'passos_terra', 0.3, 1.6);
// ================================================================ 63. "Ninguém deve ficar com o coração abatido... teu servo irá e lutará com ele."
const T63T = pw(63, 'teu') - 0.2;
P(at(63), T63T, (t) => { const [cx, cy, z] = camPlano(t, at(63), T63T, [1200, 620, 1.7], [1200, 630, 1.9]); return out(olhar(reiDavi(t, {}, { face: { open: falar(t, seg(63), T63T), look: [-0.7, 0] } }), cx, cy, z)); });
P(T63T, at(64), (t) => { const [cx, cy, z] = camPlano(t, T63T, at(64), [960, 640, 1.1], [1000, 620, 1.25]); return out(olhar(reiDavi(t, { face: { look: [0.7, 0], brow: [[-0.3, 0.4], [-0.3, 0.4]] } }, { face: { open: falar(t, T63T, fim(63)), look: [-0.7, 0], brow: [[0.4, 0], [0.4, 0]] } }), cx, cy, z)); });
// ================================================================ 64-65. Saul olha e responde (17:33)
P(at(64), at(65), (t) => { const [cx, cy, z] = camPlano(t, at(64), at(65), [700, 600, 1.6], [700, 590, 1.85]); return out(olhar(reiDavi(t, { face: { look: [0.8, 0.4] } }), cx, cy, z)); }, '1 Samuel 17:33');
const T65V = pw(65, 'você#2') - 0.2;
P(at(65), T65V, (t) => { const [cx, cy, z] = camPlano(t, at(65), T65V, [760, 620, 1.4], [760, 610, 1.6]); return out(olhar(reiDavi(t, { face: { open: falar(t, seg(65), T65V), look: [0.8, 0.3] } }), cx, cy, z)); });
P(T65V, at(66), (t) => {
  // "você é apenas um rapaz, e ele é um guerreiro": o rapaz contra a lembrança do gigante (Golias ao fundo, no vale)
  const s = tendaSaul(t, { extra: (t) => saul({ ...SAU_R, t, bob: resp(t), face: { open: falar(t, T65V, fim(65)), look: [0.8, 0.3] } }) + davi({ ...DAV_R, t, bob: resp(t, 1), semCajado: true, face: { look: [-0.7, 0] } }) });
  const [cx, cy, z] = camPlano(t, T65V, at(66), [960, 640, 1.0], [960, 640, 1.12]);
  return out(olhar(s, cx, cy, z));
});
P(at(66), at(67), (t) => { const [cx, cy, z] = camPlano(t, at(66), at(67), [1200, 620, 1.6], [1200, 610, 2.0], EZ.snap); return out(olhar(reiDavi(t, {}, { face: { look: [-0.8, 0], brow: [[0.5, 0], [0.5, 0]], curve: -0.2 } }), cx, cy, z)); });
// ================================================================ 67-69. o leão e o urso (17:34-37): a lembrança no campo, em tom de entardecer
// o leão e o urso de lado, no traço da boneco-lib (silhuetas simples, sem sangue)
function leao(x, y, s = 1, o = {}) {
  const c = o.cor || '#C9923E', jb = '#8A5A22';
  let g = `<path d="M -160 -90 C -170 -150 -60 -170 40 -160 C 110 -156 150 -120 150 -80 C 150 -40 100 -30 40 -34 C -40 -30 -150 -30 -160 -90 Z" fill="${c}" ${stk(6)}/>`;
  g += [-130, -70, 60, 110].map((lx, i) => `<rect x="${lx - 14}" y="-60" width="28" height="64" rx="12" fill="${i % 2 ? c : shade(c, 0.9)}" ${stk(5)}/>`).join('');
  g += `<path d="M -160 -100 C -210 -110 -230 -150 -220 -180" fill="none" ${stk(10)}/><circle cx="-222" cy="-186" r="12" fill="${jb}" ${stk(4)}/>`;
  g += `<circle cx="150" cy="-150" r="78" fill="${jb}" ${stk(6)}/><circle cx="172" cy="-140" r="48" fill="${c}" ${stk(5)}/><circle cx="182" cy="-150" r="6" fill="${C.d1}"/><path d="M 196 -122 Q 210 -116 220 -124" stroke="${C.d1}" stroke-width="5" fill="none"/>`;
  return G(x, y, s * (o.flip ? -1 : 1), g, 0, s);
}
function urso(x, y, s = 1, o = {}) {
  const c = '#6B4A33';
  let g = `<path d="M -170 -80 C -180 -190 -40 -210 60 -190 C 140 -176 170 -130 160 -80 C 150 -30 100 -24 40 -26 C -60 -22 -164 -20 -170 -80 Z" fill="${c}" ${stk(6)}/>`;
  g += [-130, -70, 60, 110].map((lx) => `<rect x="${lx - 18}" y="-56" width="36" height="60" rx="14" fill="${shade(c, 0.9)}" ${stk(5)}/>`).join('');
  g += `<circle cx="160" cy="-150" r="62" fill="${c}" ${stk(6)}/><circle cx="140" cy="-206" r="18" fill="${c}" ${stk(5)}/><ellipse cx="210" cy="-138" rx="30" ry="22" fill="#9C7350" ${stk(4)}/><circle cx="168" cy="-162" r="6" fill="${C.d1}"/><circle cx="234" cy="-142" r="7" fill="${C.d1}"/>`;
  return G(x, y, s * (o.flip ? -1 : 1), g, 0, s);
}
const lembra = (s) => `<g filter="url(#jzSepia)">${s}</g>` + `<rect x="-2000" y="-2000" width="6000" height="6000" fill="#3A2412" opacity="0.12"/>`;
const T67Q = pw(67, 'quando') - 0.2, T67E = pw(67, 'eu') - 0.2;
P(at(67), T67Q, (t) => { const [cx, cy, z] = camPlano(t, at(67), T67Q, [1200, 630, 1.9], [1180, 620, 1.6]); return out(olhar(reiDavi(t, {}, { face: { open: falar(t, seg(67), T67Q), look: [-0.7, 0] } }), cx, cy, z)); }, '1 Samuel 17:34');
P(T67Q, T67E, (t) => {   // o leão leva uma ovelha (o leão anda; a ovelha vai junto, sem sangue)
  const p = prog(t, T67Q, T67E);
  const s = lembra(campoBelem(t, { ceu: 'jzSkyGold' }) + ovelhas(t, [[300, 960, 0.7], [520, 1000, 0.75, -1], [180, 1020, 0.8]]) + leao(lerp(900, 1500, p), 990, 0.9) + sheep(lerp(1060, 1660, p), 960, 0.6, t, 1));
  const [cx, cy, z] = camPlano(t, T67Q, T67E, [900, 620, 1.0], [1150, 620, 1.1]);
  return out(olhar(s, cx, cy, z));
});
P(T67E, at(68), (t) => {   // "eu vou atrás dele": Davi corre com o cajado; a ovelha livre volta
  const p = prog(t, T67E, at(68));
  const s = lembra(campoBelem(t, { ceu: 'jzSkyGold' }) + leao(lerp(1500, 1900, p), 990, 0.9) + sheep(lerp(1500, 1200, p), 990, 0.6, t, -1) + davi({ x: lerp(300, 1000, p), y: 1010, s: 0.7, t, walk: t * 11, lean: 6, face: { look: [0.8, 0], brow: [[0.6, 0], [0.6, 0]] } }));
  const [cx, cy, z] = camPlano(t, T67E, at(68), [900, 620, 1.05], [1150, 620, 1.0]);
  return out(olhar(s, cx, cy, z));
});
P(at(68), at(69), (t) => {   // o urso: Davi de pé, firme, com o cajado em riste; o urso recua (sem mostrar golpe)
  const r = E.out(prog(t, pw(68, 'juba') - 0.2, fim(68)));
  const s = lembra(campoBelem(t, { ceu: 'jzSkyGold' }) + urso(lerp(1250, 1500, r), 1000, 0.95, { flip: true }) + davi({ x: 860, y: 1010, s: 0.74, t, bob: resp(t), armL: { to: [-150, -250], bend: -1, prop: cajado({ ang: 20, emb: 150, cima: 260 }), propBack: true }, face: { look: [0.8, 0], brow: [[0.8, 0], [0.8, 0]], open: 0.3 } }));
  const [cx, cy, z] = camPlano(t, at(68), at(69), [1050, 640, 1.2], [1050, 620, 1.0]);
  return out(olhar(s, cx, cy, z));
});
const T69M = pw(69, 'me#2') - 0.2;
P(at(69), T69M, (t) => { const [cx, cy, z] = camPlano(t, at(69), T69M, [1200, 620, 1.7], [1200, 620, 1.95]); return out(olhar(reiDavi(t, {}, { face: { open: falar(t, seg(69), T69M), look: [-0.7, -0.3] } }), cx, cy, z)); }, '1 Samuel 17:37');
P(T69M, at(70), (t) => { const [cx, cy, z] = camPlano(t, T69M, at(70), [960, 640, 1.25], [960, 640, 1.05]); return out(olhar(reiDavi(t, { face: { look: [0.7, 0], brow: [[-0.2, 0.3], [-0.2, 0.3]] } }, { face: { open: falar(t, T69M, fim(69)), look: [-0.7, 0] } }), cx, cy, z)); });
P(at(70), at(71), (t) => { const [cx, cy, z] = camPlano(t, at(70), at(71), [760, 620, 1.5], [760, 610, 1.3]); return out(olhar(reiDavi(t, { face: { open: falar(t, pw(70, 'vá') - 0.05, fim(70)), look: [0.7, 0], curve: 0.3 } }, { face: { curve: 0.4 } }), cx, cy, z)); });
som(T67Q, 'rosnado', 0.3); som(at(68), 'rosnado', 0.25); som(T67E, 'corrida', 0.3, 1.6);

// ================================================================ 71-76. a armadura de Saul (17:38-39)
// sem mão de ninguém vestindo Davi: cada peça aparece num corte, Davi parado; ao tentar andar, ele balança e para.
const T72C = pw(72, 'capacete') - 0.15;
P(at(71), at(72), (t) => {   // a túnica de Saul (azul, grande): Davi a olha
  const s = reiDavi(t, { face: { look: [0.7, 0.2], curve: 0.2 } }, { c: { robe: '#34507A', sash: '#E4B750' }, face: { look: [0, 0.6] } });
  const [cx, cy, z] = camPlano(t, at(71), at(72), [1050, 640, 1.25], [1150, 640, 1.45]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:38');
P(at(72), T72C, (t) => {
  const s = reiDavi(t, { face: { look: [0.7, 0.2] } }, { c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, face: { look: [-0.3, 0.6] } });
  const [cx, cy, z] = camPlano(t, at(72), T72C, [1200, 720, 1.9], [1200, 700, 1.7]);
  return out(olhar(s, cx, cy, z));
});
P(T72C, at(73), (t) => {   // o capacete grande desce sobre os olhos
  const cai = EZ.over(prog(t, T72C, T72C + 0.4));
  const s = reiDavi(t, { face: { look: [0.7, 0.2] } }, { c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, elmo: true, elmoDy: lerp(-40, 34, cai), face: { look: [-0.3, -0.4] } });
  const [cx, cy, z] = camPlano(t, T72C, at(73), [1200, 640, 1.7], [1200, 660, 1.9]);
  return out(olhar(s, cx, cy, z));
});
const T73T = pw(73, 'tenta') - 0.2;
P(at(73), T73T, (t) => {   // a espada presa por cima, no quadril
  const s = reiDavi(t, { face: { look: [0.7, 0.2] } }, { c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, espada: true, elmo: true, face: { look: [-0.3, 0.6] } });
  const [cx, cy, z] = camPlano(t, at(73), T73T, [1200, 800, 1.9], [1200, 760, 1.7]);
  return out(olhar(s, cx, cy, z));
});
P(T73T, at(75), (t) => {   // tenta andar: passos curtos, o corpo pende de um lado para o outro; em "Não consegue" ele para e pende
  const anda = t < pw(74, 'não') - 0.1, p = prog(t, T73T, pw(74, 'não'));
  const s = reiDavi(t, { face: { look: [0.7, 0.2], curve: -0.2 } }, { x: DAV_R.x + 90 * p, c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, espada: true, elmo: true, walk: anda ? t * 4 : null, lean: anda ? Math.sin(t * 4) * 6 : 5, face: { look: [0, 0.3], brow: [[-0.5, 0.4], [-0.5, 0.4]], sweat: !anda, t } });
  const [cx, cy, z] = camPlano(t, T73T, at(75), [1150, 640, 1.2], [1230, 650, 1.4]);
  return out(olhar(s, cx, cy, z));
});
P(at(75), at(76), (t) => {
  const s = reiDavi(t, { face: { look: [0.7, 0.2] } }, { x: DAV_R.x + 90, c: { robe: '#34507A', sash: '#E4B750' }, couraca: true, espada: true, elmo: true, face: { open: falar(t, seg(75), fim(75)), look: [-0.7, 0.2], brow: [[-0.4, 0.4], [-0.4, 0.4]] } });
  const [cx, cy, z] = camPlano(t, at(75), at(76), [1290, 640, 1.8], [1290, 640, 1.6]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:39');
P(at(76), at(77), (t) => {   // "E tira tudo.": a armadura já no chão, do lado dele; ele de túnica de novo
  const pilha = G(1480, 1012, 0.7, `<g transform="rotate(-80)">${couracaSaul().replace(/-330/g, '-330')}</g>`) + G(1600, 1005, 0.8, `<g transform="rotate(30)">${elmoBronze()}</g>`);
  const s = reiDavi(t, { face: { look: [0.7, 0.2], brow: [[0, 0.4], [0, 0.4]] } }, { face: { look: [0, 0], curve: 0.4 } }, pilha);
  const [cx, cy, z] = camPlano(t, at(76), at(77), [1250, 680, 1.5], [1250, 660, 1.25]);
  return out(olhar(s, cx, cy, z));
});
som(at(72), 'espada', 0.25); som(at(73), 'espada', 0.2); som(T73T, 'passos_pedra', 0.3, 1.8); som(at(76), 'baque', 0.3);

// ================================================================ 77-80. o cajado, o riacho, as pedras (17:40)
P(at(77), at(78), (t) => {   // pega o cajado: o cajado aparece encostado e, no corte de "cajado", já está na mão
  const tem = t > pw(77, 'cajado') - 0.1;
  const s = reiDavi(t, {}, tem ? { semCajado: false, armL: { to: [-118, -150], bend: -1, prop: cajado(), propBack: true }, face: { curve: 0.5, look: [0, 0] } } : { face: { look: [-0.4, 0.4] } }, tem ? '' : `<g transform="translate(1040 1012) rotate(-8)">${cajado()(0, -128)}</g>`);
  const [cx, cy, z] = camPlano(t, at(77), at(78), [1150, 700, 1.6], [1150, 640, 1.3]);
  return out(olhar(s, cx, cy, z));
});
// o riacho de perto: água correndo, pedras lisas no leito; a mão de Davi entra por cima e pega uma pedra
function riacho(t, o = {}) {
  let s = `<rect x="-600" y="-600" width="3200" height="2400" fill="#CDBB8E"/>`;
  s += `<path d="M -600 330 C 200 300 900 360 1600 320 C 2000 300 2300 330 2600 320 L 2600 860 C 2000 880 1200 840 400 880 C 0 900 -300 880 -600 890 Z" fill="#8FB3C9" ${stk(6)}/>`;
  for (let i = 0; i < 9; i++) { const y = 380 + i * 55, x = ((i * 377 + t * 160) % 2600) - 400; s += `<path d="M ${f1(x)} ${y} q 40 -14 80 0 q 40 14 80 0" fill="none" stroke="#DCEBF2" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`; }
  const r = rng(5);
  for (let i = 0; i < 16; i++) { const x = 100 + r() * 1800, y = 420 + r() * 400; if (o.pega && Math.abs(x - o.pega[0]) < 120 && Math.abs(y - o.pega[1]) < 90) continue; s += pedraLisa(x, y, 0.9 + r() * 0.8, r() * 60, ['#A8A49C', '#B9B3A8', '#9A968E'][i % 3]); }
  s += `<path d="M -600 860 C 0 900 1200 850 2600 870 L 2600 1800 L -600 1800 Z" fill="#B9A67E" ${stk(6)}/>`;
  return s;
}
const T78P = pw(78, 'escolhe') - 0.2;
P(at(78), T78P, (t) => {   // desce até o riacho (vale, de longe)
  const p = prog(t, at(78), T78P);
  const s = vale(t) + davi({ x: lerp(760, 900, p), y: lerp(880, 960, p), s: 0.36, t, walk: t * 7 });
  const [cx, cy, z] = camPlano(t, at(78), T78P, [880, 720, 1.6], [920, 800, 2.0]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:40');
P(T78P, at(79), (t) => {
  // o leito do riacho de perto: cinco pedras lisas acendem uma a uma (sem mão em cena)
  const C5 = [[620, 520], [860, 640], [1080, 500], [1300, 660], [1500, 540]], D = (at(79) - T78P - 0.4) / 5;
  let s = riacho(t);
  C5.forEach(([x, y], i) => { const q = E.out(prog(t, T78P + 0.2 + i * D, T78P + 0.5 + i * D)); s += pedraLisa(x, y, 1.25 + 0.15 * q, i * 30, '#C9C3B6') + brilho(x, y - 4, 70, 0.55 * q * (1 - 0.5 * prog(t, T78P + 0.5 + i * D, at(79))), 'jzGlowW'); });
  const [cx, cy, z] = camPlano(t, T78P, at(79), [1060, 580, 1.0], [1060, 580, 1.15]);
  return out(olhar(s, cx, cy, z));
});
P(at(79), at(80), (t) => {   // guarda as pedras na bolsa: a mão desce até a boca da bolsa (por trás da aba) e volta
  const ent = Math.sin(PI * prog(t, seg(79) + 0.1, fim(79) + 0.2));
  const s = chaoVale(t, { hz: 640 }) + davi({ x: 960, y: 1060, s: 1.05, t, bob: resp(t), armR: { to: [lerp(108, 112, ent), lerp(-150, -118, ent)], bend: 1 }, face: { look: [0.4, 0.7] } });
  const [cx, cy, z] = camPlano(t, at(79), at(80), [1060, 760, 1.7], [1060, 770, 1.9]);
  return out(olhar(s, cx, cy, z));
});
P(at(80), at(81), (t) => {   // com a atiradeira na mão, vai na direção do gigante
  const p = prog(t, at(80), at(81));
  const s = vale(t) + davi({ x: lerp(700, 860, p), y: 975, s: 0.5, t, walk: t * 6, atiradeira: Math.sin(t * 6) * 8 }) + golias({ x: 1330, y: 980, s: 0.93, t, bob: resp(t) });
  const [cx, cy, z] = camPlano(t, at(80), at(81), [760, 700, 1.6], [960, 680, 1.0]);
  return out(olhar(s, cx, cy, z));
});
som(T78P, 'agua', 0.3, 2.2);  som(at(79) + 0.4, 'pedras', 0.25); som(at(80), 'passos_terra', 0.3, 3);
