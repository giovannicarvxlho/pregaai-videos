// Planos 2: o caçula de Belém e a unção (frases 27 a 40; 1 Samuel 17:12-15; 16:1-13)
const OV_CAMPO = [[300, 900, 0.62], [520, 950, 0.7, -1], [1380, 930, 0.66], [1600, 980, 0.72, -1], [1180, 1010, 0.75], [760, 1020, 0.78, -1], [1800, 900, 0.6]];
const DAV_C = { x: 960, y: 1000, s: 0.78 };

// ================================================================ 27. "Longe dali, em Belém, um velho chamado Jessé tinha oito filhos."
const T27J = pw(27, 'velho') - 0.2;
P(at(27), T27J, (t) => { const [cx, cy, z] = camPlano(t, at(27), T27J, [1500, 480, 2.0], [1300, 560, 1.2]); return out(olhar(campoBelem(t) + ovelhas(t, OV_CAMPO.slice(0, 4)), cx, cy, z)); }, '1 Samuel 17:12');
P(T27J, at(28), (t) => {   // Jessé na porta de casa, com os oito filhos (os sete mais velhos e o caçula longe)
  let s = casaJesse(t) + boneco({ x: 960, y: 1000, s: 0.82, t, bob: resp(t), lean: -3, c: JESSE, armL: { to: [-118, -150], bend: -1, prop: bordao(), propBack: true } });
  const [cx, cy, z] = camPlano(t, T27J, at(28), [960, 640, 1.35], [960, 620, 1.1]);
  return out(olhar(s, cx, cy, z));
});
som(at(27), 'passaros', 0.2, 4.8); som(at(27) + 0.4, 'ovelha', 0.18);

// ================================================================ 28. "Os três mais velhos estavam no exército de Saul." os três de lança, saindo de casa
P(at(28), at(29), (t) => {
  const p = prog(t, at(28), at(29));
  let s = casaJesse(t);
  [0, 1, 2].forEach((i) => { s += soldadoIsr({ x: 620 + i * 300 - 160 * p, y: 990 + (i % 2) * 20, s: 0.7, t, walk: t * 6 + i, c: i === 0 ? ELIABE : IRMAO(i) }, i); });
  const [cx, cy, z] = camPlano(t, at(28), at(29), [960, 620, 1.05], [880, 640, 1.18]);
  return out(olhar(s, cx, cy, z));
});
som(at(28), 'passos_terra', 0.3, 2.6);

// ================================================================ 29-31. o caçula com as ovelhas
P(at(29), at(30), (t) => { const [cx, cy, z] = camPlano(t, at(29), at(30), [960, 560, 0.85], [960, 680, 1.05]); return out(olhar(campoBelem(t) + ovelhas(t, OV_CAMPO) + davi({ ...DAV_C, t, bob: resp(t), face: { look: [-0.4, 0.3] } }), cx, cy, z)); });
P(at(30), at(31), (t) => { const [cx, cy, z] = camPlano(t, at(30), at(31), [960, 680, 1.15], [960, 640, 1.45]); return out(olhar(campoBelem(t) + ovelhas(t, OV_CAMPO) + davi({ ...DAV_C, t, bob: resp(t), face: { look: [0, 0], curve: 0.4 } }), cx, cy, z)); });
P(at(31), at(32), (t) => {   // "ruivo, de belos olhos e boa aparência" (16:12): de perto, o sorriso
  const [cx, cy, z] = camPlano(t, at(31), at(32), [960, 640, 1.9], [960, 690, 2.3]);
  return out(olhar(campoBelem(t) + davi({ ...DAV_C, t, bob: resp(t), face: { curve: 0.7, eyes: t > pw(31, 'olhos') && t < pw(31, 'olhos') + 0.6 ? null : null, look: [0.2, 0] } }), cx, cy, z));
}, '1 Samuel 16:12');
som(at(29), 'ovelha', 0.25); som(at(31), 'brisa', 0.2, 3);

// ================================================================ 32-37. Samuel na casa de Jessé (16:4-11)
// Samuel à esquerda; Jessé ao lado; os filhos passam na frente dele, um por um
const SAM = { x: 520, y: 1005, s: 0.92 };
const samuel = (o) => boneco({ ...SAM, ...o, c: SAMUEL, armL: o.armL || { to: [-118, -150], bend: -1, prop: cajado({ cima: 230 }), propBack: true }, armR: o.armR || { to: [112, -140] } });
P(at(32), at(33), (t) => {   // Samuel chega andando
  const p = E.out(prog(t, at(32), at(33) - 0.4)), x = lerp(220, SAM.x, p);
  const s = casaJesse(t) + boneco({ x: 1500, y: 1000, s: 0.82, t, lean: -3, c: JESSE, face: { look: [-0.7, 0] }, armL: { to: [-118, -150], bend: -1, prop: bordao(), propBack: true } }) + samuel({ x, t, walk: p < 1 ? t * 6 : null });
  const [cx, cy, z] = camPlano(t, at(32), at(33), [900, 640, 0.95], [960, 620, 1.05]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 16:4');
P(at(33), at(34), (t) => {   // Eliabe, alto, na frente de Samuel; Samuel olha para cima
  const s = casaJesse(t) + boneco({ x: 1100, y: 1005, s: 0.98, t, bob: resp(t), c: ELIABE, face: { look: [-0.6, 0], curve: 0.3 } }) + samuel({ t, bob: resp(t, 2), face: { look: [0.7, -0.6] } });
  const [cx, cy, z] = camPlano(t, at(33), at(34), [800, 560, 1.15], [820, 580, 1.3]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 16:6');
P(at(34), at(35), (t) => {   // "O homem vê a aparência, mas o Senhor vê o coração." (16:7): Samuel para e baixa os olhos
  const s = casaJesse(t) + boneco({ x: 1100, y: 1005, s: 0.98, t, bob: resp(t), c: ELIABE, face: { look: [-0.6, 0] } }) + samuel({ t, bob: resp(t, 2), tilt: kf(t, [[pw(34, 'coração') - 0.4, 0], [pw(34, 'coração'), -6]]), face: { look: [0.4, kf(t, [[seg(34), -0.5], [pw(34, 'senhor'), 0.5]])], lid: 0.3 } });
  const [cx, cy, z] = camPlano(t, at(34), at(35), [660, 640, 1.6], [620, 600, 1.9]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 16:7');
P(at(35), at(37), (t) => {   // "Jessé foi trazendo os filhos, um por um. E nenhum deles era o escolhido.": sete passam na frente de Samuel
  let s = casaJesse(t) + samuel({ t, bob: resp(t, 2), face: { look: [0.6, 0] } });
  const T = at(35), D = (at(37) - T) / 7;
  for (let i = 0; i < 7; i++) {
    const p = prog(t, T + i * D - 0.3, T + i * D + D * 1.6);
    if (p <= 0 || p >= 1) continue;
    s += boneco({ x: lerp(1900, 700, p), y: 1005, s: 0.86 + (i === 0 ? 0.1 : 0), t, walk: t * 6 + i, c: i === 0 ? ELIABE : IRMAO(i), face: { look: [-0.6, 0] } });
  }
  const [cx, cy, z] = camPlano(t, at(35), at(37), [960, 620, 1.0], [880, 640, 1.12]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 16:10');
P(at(37), at(38), (t) => {   // mandam buscar o caçula no campo: Davi vem correndo, com o cajado
  const p = prog(t, at(37), at(38));
  const s = campoBelem(t) + ovelhas(t, OV_CAMPO.slice(2)) + davi({ x: lerp(1300, 900, p), y: 1000, s: 0.7, t, walk: t * 9, face: { look: [-0.6, 0] } });
  const [cx, cy, z] = camPlano(t, at(37), at(38), [1150, 640, 1.2], [960, 640, 1.0]);
  return out(olhar(s, cx, cy, z));
});
som(at(32), 'passos_terra', 0.3, 2); som(at(35), 'passos_terra', 0.25, 4); som(at(37), 'corrida', 0.3, 3.5);

// ================================================================ 38. "Samuel pegou o chifre cheio de óleo e ungiu Davi ali mesmo, na frente dos irmãos." (16:13)
// Samuel ergue o chifre por cima da cabeça de Davi (a mão fica acima e ao lado, longe das duas cabeças) e o óleo pinga
const DAV_U = { x: 1040, y: 1005, s: 0.76 }, SAM_U = { x: 760, y: 1005, s: 1.0 };
function uncao(t, o = {}) {
  let s = casaJesse(t);
  // os irmãos ao fundo, olhando
  [[1380, 0], [1560, 1], [1740, 2], [1250, 3]].forEach(([x, i]) => { s += boneco({ x, y: 940, s: 0.66, t, c: i === 0 ? ELIABE : IRMAO(i), face: { look: [-0.7, 0] }, noShadow: false }); });
  s += boneco({ x: 300, y: 960, s: 0.74, t, lean: -3, c: JESSE, face: { look: [0.7, 0] }, armL: { to: [-118, -150], bend: -1, prop: bordao(), propBack: true } });
  // a mão de Samuel: do lado (repouso) ao alto (acima e à esquerda da cabeça de Davi), por uma chave no meio
  const e = o.ergue || 0;
  const alvo = kf2(e, [[0, [112, -140]], [0.5, [175, -290]], [1, [190, -420]]]);
  const ang = lerp(0, 112, clamp((e - 0.6) / 0.4));
  s += davi({ ...DAV_U, t, bob: resp(t), semCajado: true, tilt: -4 * e, face: { look: [-0.3, -0.6 * e], lid: 0.4 * e } });
  s += samuel({ ...SAM_U, t, armL: { to: [-112, -150] }, armR: { to: alvo, bend: 1, prop: chifre(ang, o.pinga || 0, t) }, face: { look: [0.6, -0.2] } });
  return s;
}
const T38U = pw(38, 'ungiu');
P(at(38), at(39), (t) => {
  const e = E.inOut(prog(t, pw(38, 'chifre') - 0.2, T38U)), pinga = prog(t, T38U, T38U + 0.3) * (1 - prog(t, fim(38) - 0.2, fim(38) + 0.3));
  const [cx, cy, z] = camPlano(t, at(38), at(39), [900, 620, 1.05], [900, 560, 1.35]);
  return out(olhar(uncao(t, { ergue: e, pinga }), cx, cy, z));
}, '1 Samuel 16:13');
som(T38U, 'oleo', 0.4);

// ================================================================ 39. "E, a partir daquele dia, o Espírito do Senhor veio sobre ele." (16:13) uma luz que vem do céu sobre o campo (sem auréola)
P(at(39), at(40), (t) => {
  const p = prog(t, pw(39, 'espírito') - 0.2, fim(39));
  let s = campoBelem(t, { ceu: 'jzSkyGold', sol: [960, 120] }) + ovelhas(t, OV_CAMPO.slice(0, 3)) + davi({ ...DAV_C, t, bob: resp(t), face: { look: [0, -0.6], curve: 0.3 } });
  s = `<rect x="-800" y="-800" width="3600" height="2800" fill="#000" opacity="0"/>` + s + `<path d="M 760 -200 L 1160 -200 L 1260 1100 L 660 1100 Z" fill="url(#jzBeam)" opacity="${r3(0.55 * E.out(p))}"/>`;
  const [cx, cy, z] = camPlano(t, at(39), at(40), [960, 560, 1.25], [960, 600, 0.95]);
  return out(olhar(s, cx, cy, z));
});
som(pw(39, 'espírito'), 'luz_surge', 0.3);
// ================================================================ 40. "Mas Davi voltou pras ovelhas."
P(at(40), at(41), (t) => {
  const p = prog(t, at(40), at(41));
  const s = campoBelem(t) + ovelhas(t, OV_CAMPO) + davi({ x: lerp(800, 1000, p), y: 1000, s: 0.62, t, walk: t * 5, face: { look: [0.5, 0.4] } });
  const [cx, cy, z] = camPlano(t, at(40), at(41), [960, 660, 1.2], [960, 620, 0.9]);
  return out(olhar(s, cx, cy, z));
});
som(at(40), 'ovelha', 0.25);
