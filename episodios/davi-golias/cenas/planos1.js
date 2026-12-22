// Planos 1: o gancho e o gigante no vale de Elá (frases 0 a 26; 1 Samuel 17:1-11; 9:2; 10:23)
// boca de quem fala: abre no ritmo da narração entre a e b
const boca = (t, a, b) => falar(t, a, b);
// fala do personagem durante a frase i (ou um pedaço)
const falaDe = (t, i) => boca(t, seg(i), fim(i));

// ---------------------------------------------------------------- Golias visto de baixo (gancho e os gritos)
// horizonte bem baixo, o céu ocupando o quadro, Israel minúsculo ao longe; lança erguida na mão direita
function golBaixo(t, o = {}) {
  let s = ceu(t, { y: 70, sol: [330, 190], n: 5, id: o.ceu });
  s += `<path d="M -1400 935 C -600 905 400 925 1200 910 C 2000 895 2700 925 3300 915 L 3300 1600 L -1400 1600 Z" fill="${o.chao || '#B9A67E'}" ${stk(5)}/>`;
  for (let i = 0; i < 16; i++) s += soldadoIsr({ x: 90 + i * 30, y: 922 + (i % 2) * 6, s: 0.055, t, noShadow: true }, i);
  const abre = o.grita ? Math.max(0.35, o.grita) : 0;
  const ergue = o.ergue ?? 1;   // 0 = lança ao lado do corpo, 1 = erguida
  const mao = [lerp(150, 176, ergue), lerp(-150, -400, ergue)];
  s += golias({ x: 1010, y: 1032, s: 1.12, t, bob: resp(t), face: { open: abre, curve: -0.4, brow: [[1, 0], [1, 0]] },
    armR: { to: mao, bend: 1, prop: lanca({ grossa: true, ang: lerp(4, 8, ergue), emb: lerp(200, 230, ergue), cima: lerp(330, 330, ergue) }), propBack: true } });
  // pedras em primeiro plano (a câmera está no chão)
  s += `<ellipse cx="160" cy="1060" rx="230" ry="70" fill="#8E7E62" ${stk(6)}/><ellipse cx="1830" cy="1070" rx="260" ry="80" fill="#857558" ${stk(6)}/>`;
  return s;
}
// ---------------------------------------------------------------- vale com gente no meio
// figs: função (t) que devolve os bonecos no vale (desenhados depois das tropas)
function noVale(t, o, figs) { return vale(t, o) + (figs ? figs(t) : ''); }

// ================================================================ 0. "Mandem-me um homem para lutar sozinho comigo."
P(0, at(1), (t) => {
  const [cx, cy, z] = camPlano(t, 0, at(1), [1010, 620, 1.12], [1010, 540, 0.99]);
  return out(olhar(golBaixo(t, { grita: falaDe(t, 0) }), cx, cy, z, ...tremor(t, pw(0, 'homem'), 5, 0.4)));
}, '1 Samuel 17');
som(0.05, 'vento_deserto', 0.25, 3.2); som(pw(0, 'homem'), 'tambor', 0.35);

// ================================================================ 1. "O grito atravessa o vale inteiro." Davi e Golias frente a frente, os exércitos ao fundo
const DAV_V = { x: 690, y: 975, s: 0.5 }, GOL_V = { x: 1250, y: 985, s: 0.93 };
P(at(1), at(2), (t) => {
  const s = noVale(t, {}, (t) => davi({ ...DAV_V, t, bob: resp(t), atiradeira: 0, face: { look: [0.8, 0] } }) + golias({ ...GOL_V, t, bob: resp(t, 1), face: { open: 0.15, look: [-0.8, 0] } }));
  const [cx, cy, z] = camPlano(t, at(1), at(2), [960, 640, 0.9], [960, 690, 1.06]);
  return out(olhar(s, cx, cy, z));
});
som(at(1), 'vento_a', 0.25, 2.2);

// ================================================================ 2. "Quem grita é um gigante de quase três metros, coberto de bronze."
// Golias inteiro no vale; a câmera sobe dos pés ao capacete; um brilho corre pelo bronze em "bronze"
function golPe(t, o = {}) {
  let s = chaoVale(t, { hz: 700, sol: [1500, 160] });
  s += golias({ x: o.x || 960, y: o.y || 1045, s: o.s || 1.0, t, bob: resp(t), face: o.face || {}, ...(o.extra || {}) });
  if (o.brilho != null && o.brilho > 0 && o.brilho < 1) { const y = lerp(1000, 520, o.brilho); s += brilho((o.x || 960) + 40, y, 120, 0.6 * Math.sin(PI * o.brilho), 'jzGlowW'); }
  return s;
}
P(at(2), at(3), (t) => {
  const [cx, cy, z] = camPlano(t, at(2), at(3), [960, 820, 1.35], [960, 560, 0.98]);
  return out(olhar(golPe(t, { brilho: prog(t, pw(2, 'bronze') - 0.1, pw(2, 'bronze') + 0.7) }), cx, cy, z));
});
som(pw(2, 'gigante'), 'passos_terra', 0.4, 1.4);

// ================================================================ 3-4. o exército de Israel na colina, parado
// uma fileira de soldados de Israel de perto (plano médio), contra o céu
function linhaIsr(t, o = {}) {
  let s = ceu(t, { y: 90, sol: o.sol, id: o.ceu });
  s += `<path d="M -1400 760 C -400 720 800 750 1600 730 C 2400 710 2900 740 3300 750 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(6)}/>`;
  const n = o.n || 7, recua = o.recua || 0, grito = o.grito;
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) {
    const j = i + k * n, x = (k ? 270 : 130) + i * 270 - (k ? 0 : 0) - recua * (60 + (j % 3) * 20), y = 790 + (k ? 0 : 230);
    const sc = k ? 0.42 : 0.6, look = o.look ? o.look(t, j) : [0, 0];
    s += soldadoIsr({ x, y, s: sc, t, bob: resp(t, j), walk: o.anda ? t * 9 + j : null, medo: o.medo, grito, face: { look, ...(o.face ? o.face(t, j) : {}) }, ang: grito ? 22 : 4 }, j);
  }
  return s;
}
P(at(3), at(4), (t) => {
  const [cx, cy, z] = camPlano(t, at(3), at(4), [960, 560, 1.0], [960, 600, 1.1]);
  return out(olhar(linhaIsr(t, { look: () => [0.6, 0] }), cx, cy, z));
});
P(at(4), at(5), (t) => {
  // "Ninguém se mexe.": de perto, só os olhos andam
  const [cx, cy, z] = camPlano(t, at(4), at(5), [1060, 640, 1.55], [1060, 640, 1.75]);
  return out(olhar(linhaIsr(t, { look: (t, j) => [kf(t, [[seg(4), 0.6], [seg(4) + 0.4, -0.5], [fim(4), 0.6]]), 0], face: () => ({ wide: 0.4 }) }), cx, cy, z));
});
som(at(3), 'vento_a', 0.2, 3.5);

// ================================================================ 5. "Já faz quarenta dias." O céu passa depressa por cima do vale
P(at(5), at(6), (t) => {
  const p = prog(t, at(5), at(6)), sol = [lerp(-200, 2200, p), 260 - 200 * Math.sin(PI * p)];
  const s = vale(t * 18, { sol }) + golias({ x: 1250, y: 860, s: 0.45, t, face: { open: 0.4 } }) + escuro(0.25 * Math.sin(PI * ((p * 3) % 1)), '#1A1220');
  const [cx, cy, z] = camPlano(t, at(5), at(6), [960, 600, 1.05], [960, 600, 0.9]);
  return out(olhar(s, cx, cy, z));
});
som(at(5), 'trevas_vento', 0.22, 1.8);

// ================================================================ 6. "de manhã e de tarde, e grita a mesma coisa." de manhã (céu dourado) e de tarde (céu vermelho)
const T6M = pw(6, 'manhã') - 0.25, T6T = pw(6, 'tarde') - 0.25;
P(at(6), T6M, (t) => {
  const [cx, cy, z] = camPlano(t, at(6), T6M, [960, 620, 0.92], [1150, 640, 1.08]);
  return out(olhar(noVale(t, {}, (t) => golias({ x: 1250, y: 900, s: 0.6, t, walk: t * 5, face: {} })), cx, cy, z));
});
P(T6M, T6T, (t) => {
  const [cx, cy, z] = camPlano(t, T6M, T6T, [1010, 600, 1.12], [1010, 560, 1.0]);
  return out(olhar(golBaixo(t, { ceu: 'jzSkyGold', grita: boca(t, T6M, T6T) * 0.7 + 0.3 }), cx, cy, z), { vig: 1.1 });
});
P(T6T, at(7), (t) => {
  const [cx, cy, z] = camPlano(t, T6T, at(7), [1010, 560, 1.0], [1010, 600, 1.12]);
  return out(olhar(golBaixo(t, { ceu: 'jzSkyRed', chao: '#8A6A52', grita: boca(t, T6T, at(7)) * 0.7 + 0.3 }), cx, cy, z), { vig: 1.3 });
});
som(pw(6, 'grita'), 'clamor', 0.2);

// ================================================================ 7. "E, em quarenta dias, ninguém teve coragem de ir." de trás da linha de Israel, o vale vazio
P(at(7), at(8), (t) => {
  const s = vale(t) + golias({ x: 1320, y: 880, s: 0.42, t, face: {} });
  const [cx, cy, z] = camPlano(t, at(7), at(8), [300, 560, 1.4], [700, 620, 0.95]);
  return out(olhar(s, cx, cy, z));
});

// ================================================================ 8-10. as duas colinas e o vale (17:1-3)
P(at(8), at(9), (t) => { const [cx, cy, z] = camPlano(t, at(8), at(9), [2150, 520, 1.5], [2000, 540, 1.3]); return out(olhar(vale(t), cx, cy, z)); }, '1 Samuel 17:1-3');
P(at(9), at(10), (t) => { const [cx, cy, z] = camPlano(t, at(9), at(10), [-150, 520, 1.3], [-50, 540, 1.45]); return out(olhar(vale(t), cx, cy, z)); });
P(at(10), at(11), (t) => { const [cx, cy, z] = camPlano(t, at(10), at(11), [960, 700, 1.5], [960, 640, 0.72], EZ.snap); return out(olhar(vale(t), cx, cy, z)); });
som(at(8), 'vento_deserto', 0.2, 6);

// ================================================================ 11. "Do acampamento filisteu sai um guerreiro chamado Golias, da cidade de Gate."
// Golias desce a colina dos filisteus, andando; a câmera vai atrás
P(at(11), at(12), (t) => {
  const p = prog(t, at(11), at(12)), gx = lerp(1980, 1500, p), gy = colinaD(gx) + 40;
  const s = vale(t) + golias({ x: gx, y: gy, s: 0.32, t, walk: t * 6, face: {} });
  const [cx, cy, z] = camPlano(t, at(11), at(12), [2000, 560, 1.7], [1560, 640, 1.5]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:4');
som(at(11), 'passos_terra', 0.35, 4.4);

// ================================================================ 12. "Dois metros e noventa centímetros de altura." ao lado do escudeiro, a câmera sobe
P(at(12), at(13), (t) => {
  const s = chaoVale(t, { hz: 700, sol: [1500, 160] }) + golias({ x: 1060, y: 1045, s: 1.0, t, bob: resp(t) }) + escudeiro({ x: 700, y: 1045, s: 0.55, t, bob: resp(t, 2), face: { look: [0.8, -0.5] } });
  const [cx, cy, z] = camPlano(t, at(12), at(13), [800, 800, 1.3], [960, 560, 0.98]);
  return out(olhar(s, cx, cy, z));
});

// ================================================================ 13-16. o equipamento, de perto (17:5-7)
const GOLD = { x: 960, y: 1045, s: 1.0 };
const pDe = (bx, by) => noMundo({ ...GOLD, larg: 1.1 }, bx, by);   // ponto do boneco -> quadro
P(at(13), at(14), (t) => {  // capacete
  const [hx, hy] = pDe(0, -440), [cx, cy, z] = camPlano(t, at(13), at(14), [hx, hy + 60, 2.2], [hx, hy, 2.6]);
  return out(olhar(golPe(t, { brilho: prog(t, at(13) + 0.2, at(14)) * 0.3 + 0.7 }), cx, cy, z));
});
P(at(14), at(15), (t) => {  // couraça de escamas
  const [hx, hy] = pDe(0, -250), [cx, cy, z] = camPlano(t, at(14), at(15), [hx, hy - 40, 2.4], [hx, hy + 10, 2.0]);
  return out(olhar(golPe(t), cx, cy, z));
});
const T15D = pw(15, 'dardo') - 0.3;
P(at(15), T15D, (t) => {  // caneleiras
  const [hx, hy] = pDe(0, -40), [cx, cy, z] = camPlano(t, at(15), T15D, [hx, hy - 60, 2.5], [hx, hy - 80, 2.8]);
  return out(olhar(golPe(t), cx, cy, z));
});
P(T15D, at(16), (t) => {  // o dardo nas costas, aparecendo atrás do ombro
  const [hx, hy] = pDe(130, -440), [cx, cy, z] = camPlano(t, T15D, at(16), [hx, hy + 80, 2.0], [hx, hy, 2.3]);
  return out(olhar(golPe(t), cx, cy, z));
});
P(at(16), at(17), (t) => {  // a lança: a câmera sobe pela haste até a ponta de ferro
  const [hx, hy] = pDe(150, -150), [px, py] = pDe(160, -560), p = prog(t, at(16), at(17));
  const [cx, cy, z] = camPlano(t, at(16), at(17), [hx, hy, 2.2], [px, py, 2.6]);
  let s = golPe(t);
  const tf = pw(16, 'ferro');
  if (t > tf) s += brilho(px + 8, py - 30, 90, 0.7 * Math.sin(PI * prog(t, tf, tf + 0.8)), 'jzGlowW');
  return out(olhar(s, cx, cy, z));
});
som(at(14), 'espada', 0.15);

// ================================================================ 17. "E, na frente dele, ia o escudeiro." os dois andando
P(at(17), at(18), (t) => {
  const p = prog(t, at(17), at(18)), dx = lerp(80, -80, p);
  const s = chaoVale(t, { hz: 680 }) + golias({ x: 1200 + dx, y: 1010, s: 0.82, t, walk: t * 5 }) + escudeiro({ x: 820 + dx, y: 1030, s: 0.5, t, walk: t * 6 + 1 });
  const [cx, cy, z] = camPlano(t, at(17), at(18), [1000, 640, 1.08], [960, 620, 0.96]);
  return out(olhar(s, cx, cy, z));
});
som(at(17), 'passos_terra', 0.35, 2.6);

// ================================================================ 18. "Golias para diante das tropas de Israel e grita:"
P(at(18), at(19), (t) => {
  const anda = t < pw(18, 'diante'), gx = anda ? lerp(1420, 1300, prog(t, at(18), pw(18, 'diante'))) : 1300;
  const s = noVale(t, {}, (t) => golias({ x: gx, y: 960, s: 0.72, t, walk: anda ? t * 5 : null, face: { open: t > pw(18, 'grita') ? 0.6 : 0, look: [-0.8, 0] } }));
  const [cx, cy, z] = camPlano(t, at(18), at(19), [900, 640, 0.9], [1150, 640, 1.08]);
  return out(olhar(s, cx, cy, z));
});

// ================================================================ 19-21. os gritos (17:8-10)
// Golias falando de perto (da cintura para cima), no vale
function golFala(t, i, a, b, o = {}) {
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ x: 960, y: 1200, s: 1.25, t, bob: resp(t), face: { open: boca(t, a, b), brow: [[1, 0], [1, 0]], look: o.look || [-0.4, 0] },
    armL: o.aponta ? { to: kf2(t, [[a, [-128, -130]], [a + 0.3, [-190, -230]], [a + 0.6, [-250, -330]]]), hand: 'fist' } : { to: [-128, -130], hand: 'fist' } });
  return s;
}
const T19E = pw(19, 'escolham') - 0.2;
P(at(19), T19E, (t) => { const [cx, cy, z] = camPlano(t, at(19), T19E, [960, 620, 1.0], [960, 600, 1.1]); return out(olhar(golFala(t, 19, seg(19), T19E), cx, cy, z)); }, '1 Samuel 17:8');
P(T19E, at(20), (t) => { const [cx, cy, z] = camPlano(t, T19E, at(20), [1010, 560, 1.0], [1010, 540, 0.96]); return out(olhar(golBaixo(t, { grita: boca(t, T19E, fim(19)) }), cx, cy, z)); });
const T20N = pw(20, 'nós') - 0.2, T20T = pw(20, 'todavia') - 0.2, T20V = pw(20, 'vocês') - 0.2;
P(at(20), T20N, (t) => { const [cx, cy, z] = camPlano(t, at(20), T20N, [960, 600, 1.05], [960, 580, 1.18]); return out(olhar(golFala(t, 20, seg(20), T20N, { look: [-0.8, 0] }), cx, cy, z)); });
P(T20N, T20T, (t) => { const [cx, cy, z] = camPlano(t, T20N, T20T, [800, 560, 1.2], [900, 580, 1.05]); return out(olhar(linhaIsr(t, { look: () => [0.6, 0], face: () => ({ wide: 0.5 }) }), cx, cy, z)); });
P(T20T, T20V, (t) => { const [cx, cy, z] = camPlano(t, T20T, T20V, [960, 560, 1.15], [960, 600, 1.0]); return out(olhar(golFala(t, 20, T20T, T20V, { aponta: true }), cx, cy, z)); });
P(T20V, at(21), (t) => { const [cx, cy, z] = camPlano(t, T20V, at(21), [1010, 600, 1.08], [1010, 560, 0.98]); return out(olhar(golBaixo(t, { grita: boca(t, T20V, fim(20)) }), cx, cy, z)); });
P(at(21), at(22), (t) => {
  const tf = pw(21, 'desafio'), [cx, cy, z] = camPlano(t, at(21), at(22), [1010, 640, 1.2], [1010, 540, 0.97], EZ.snap);
  return out(olhar(golBaixo(t, { grita: Math.max(0.5, falaDe(t, 21)) }), cx, cy, z, ...tremor(t, tf, 8, 0.5)), { vig: 1.2 });
});
som(pw(21, 'desafio'), 'tambor', 0.4); som(at(21), 'clamor', 0.18);

// ================================================================ 22-26. Saul ouve (17:11; 9:2; 10:23)
// a frente da tenda do rei, no alto da colina de Israel: Saul, Abner e soldados
function tendaSaul(t, o = {}) {
  let s = acampamento(t, o) + tendaRei(960, 700, 0.9);
  if (o.extra) s += o.extra(t);
  return s;
}
const SAUL_P = { x: 960, y: 1010, s: 0.95 };
P(at(22), at(23), (t) => {
  const vira = kf(t, [[at(22), 0], [pw(22, 'ouve'), 0], [pw(22, 'ouve') + 0.35, 1]]);
  const s = tendaSaul(t, { extra: (t) => abner({ x: 1330, y: 1000, s: 0.8, t, bob: resp(t, 3), face: { look: [-0.5, 0] } }) + saul({ ...SAUL_P, t, bob: resp(t), face: { look: [lerp(0, 0.9, vira), 0] }, tilt: 4 * vira }) });
  const [cx, cy, z] = camPlano(t, at(22), at(23), [960, 640, 0.95], [1000, 600, 1.12]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:11');
P(at(23), at(24), (t) => {   // o mais alto do povo, no meio dos soldados
  const s = tendaSaul(t, { extra: (t) => [[560, 0], [760, 1], [1170, 2], [1370, 3]].map(([x, i]) => soldadoIsr({ x, y: 1010, s: 0.62, t, bob: resp(t, i), face: { look: [x < 960 ? 0.6 : -0.6, -0.5] } }, i)).join('') + saul({ x: 965, y: 1015, s: 1.0, t, bob: resp(t) }) });
  const [cx, cy, z] = camPlano(t, at(23), at(24), [965, 760, 1.25], [965, 560, 0.98]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 9:2');
P(at(24), at(25), (t) => {   // os mais altos batiam nos ombros dele: dois soldados encostados nele, a cabeça na altura do ombro
  const sS = 1.0, sx = 0.6;
  const s = tendaSaul(t, { extra: (t) => soldadoIsr({ x: 700, y: 1015, s: sx, t, face: { look: [0.6, -0.6] } }, 1) + soldadoIsr({ x: 1230, y: 1015, s: sx, t, face: { look: [-0.6, -0.6] } }, 2) + saul({ x: 965, y: 1015, s: sS, t, bob: resp(t) }) });
  const [cx, cy, z] = camPlano(t, at(24), at(25), [965, 620, 1.18], [965, 640, 1.04]);
  return out(olhar(s, cx, cy, z));
});
const T25S = pw(25, 'saul') - 0.25;
P(at(25), T25S, (t) => {
  const [cx, cy, z] = camPlano(t, at(25), T25S, [1010, 600, 1.0], [1010, 580, 1.1]);
  return out(olhar(golBaixo(t, { grita: 0.6 + 0.3 * Math.sin(t * 9) }), cx, cy, z));
});
P(T25S, at(26), (t) => {   // Saul atônito e apavorado, de perto
  const m = E.out(prog(t, T25S, T25S + 0.4));
  const s = tendaSaul(t, { extra: (t) => saul({ ...SAUL_P, t, bob: resp(t), lean: -2 * m, face: { wide: 0.9 * m, brow: [[-0.7 * m, 0.6 * m], [-0.7 * m, 0.6 * m]], mouth: m > 0.5 ? 'o' : null, open: 0.2, sweat: m > 0.5, t } }) });
  const [cx, cy, z] = camPlano(t, T25S, at(26), [960, 640, 1.5], [960, 620, 1.9]);
  return out(olhar(s, cx, cy, z));
});
P(at(26), at(27), (t) => {   // e todo o exército com ele: a fileira recua
  const r = E.out(prog(t, at(26), at(26) + 0.8));
  const [cx, cy, z] = camPlano(t, at(26), at(27), [960, 600, 1.12], [960, 600, 0.98]);
  return out(olhar(linhaIsr(t, { medo: true, recua: r, anda: t < at(26) + 0.8 }), cx, cy, z));
});
som(T25S, 'coracao', 0.3); som(at(26), 'passos_terra', 0.25, 1.2);
