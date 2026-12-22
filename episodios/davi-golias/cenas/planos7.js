// Planos 7: de quem é filho esse rapaz? (frases 108 a 114; 1 Samuel 17:55-58)
// Saul e Abner olhando o vale lá de cima (a lembrança de antes da luta)
const SAU_A = { x: 760, y: 1010, s: 0.96 }, ABN_A = { x: 1180, y: 1005, s: 0.86 };
const reiAbner = (t, os = {}, oa = {}, extra = '') => tendaSaul(t, { extra: (t) => saul({ ...SAU_A, t, bob: resp(t), face: { look: [0.7, 0], ...(os.face || {}) }, ...os }) + abner({ ...ABN_A, t, bob: resp(t, 2), face: { look: [-0.7, 0], ...(oa.face || {}) }, ...oa }) + extra });

// ================================================================ 108. "Quando viu o rapaz avançar contra o gigante, Saul tinha perguntado ao comandante do exército: 'Abner, quem é o pai daquele rapaz?'"
const T108P = pw(108, 'perguntado') - 0.3, T108A = pw(108, 'abner') - 0.2;
P(at(108), T108P, (t) => {   // do alto, Saul vê o vale; Davi pequeno indo na direção do gigante
  const p = prog(t, at(108), T108P);
  const s = vale(t) + davi({ ...DAV_V, x: lerp(560, 760, p), t, walk: t * 7, atiradeira: 0 }) + golias({ ...GOL_V, t, bob: resp(t) });
  const [cx, cy, z] = camPlano(t, at(108), T108P, [960, 640, 0.9], [900, 680, 1.1]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:55');
P(T108P, T108A, (t) => { const [cx, cy, z] = camPlano(t, T108P, T108A, [960, 640, 1.05], [960, 620, 1.18]); return out(olhar(reiAbner(t), cx, cy, z)); });
P(T108A, at(109), (t) => { const [cx, cy, z] = camPlano(t, T108A, at(109), [800, 620, 1.55], [800, 610, 1.75]); return out(olhar(reiAbner(t, { face: { open: falar(t, T108A, fim(108)), look: [0.7, 0] } }), cx, cy, z)); });
// ================================================================ 109. "Juro por tua vida, ó rei, que eu não sei."
P(at(109), at(110), (t) => { const [cx, cy, z] = camPlano(t, at(109), at(110), [1150, 620, 1.6], [1150, 610, 1.8]); return out(olhar(reiAbner(t, {}, { face: { open: falar(t, seg(109), fim(109)), look: [-0.7, 0], brow: [[-0.4, 0.4], [-0.4, 0.4]] } }), cx, cy, z)); }, '1 Samuel 17:55');
// ================================================================ 110. "Descubra quem é o pai dele."
P(at(110), at(111), (t) => { const [cx, cy, z] = camPlano(t, at(110), at(111), [960, 640, 1.15], [880, 620, 1.3]); return out(olhar(reiAbner(t, { face: { open: falar(t, seg(110), fim(110)), look: [0.7, 0], brow: [[0.4, 0], [0.4, 0]] } }), cx, cy, z)); }, '1 Samuel 17:56');
// ================================================================ 111. "Quando Davi volta, Abner leva ele até o rei." os dois chegam andando à tenda
P(at(111), at(112), (t) => {
  const p = E.out(prog(t, at(111), at(112) - 0.3)), anda = p < 0.99;
  const s = tendaSaul(t, { extra: (t) => saul({ x: 600, y: 1010, s: 0.96, t, bob: resp(t), face: { look: [0.7, 0] } }) +
    abner({ x: lerp(1800, 1420, p), y: 1005, s: 0.86, t, walk: anda ? t * 6 : null, face: { look: [-0.7, 0] } }) +
    davi({ x: lerp(1500, 1050, p), y: 1010, s: 0.74, t, walk: anda ? t * 6 + 1 : null, semCajado: true, armR: { to: [200, -230], prop: trouxa() }, face: { look: [-0.7, 0] } }) });
  const [cx, cy, z] = camPlano(t, at(111), at(112), [1100, 640, 1.0], [960, 640, 1.08]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:57');
som(at(111), 'passos_terra', 0.3, 2.4);
// ================================================================ 112. "Davi ainda está segurando a cabeça do gigante." (só a trouxa fechada, da cintura para cima)
P(at(112), at(113), (t) => {
  const s = tendaSaul(t, { extra: (t) => davi({ x: 1000, y: 1040, s: 0.9, t, bob: resp(t), semCajado: true, armR: { to: [200, -230], prop: trouxa() }, face: { look: [-0.6, 0], brow: [[0.3, 0], [0.3, 0]] } }) });
  const [cx, cy, z] = camPlano(t, at(112), at(113), [1000, 760, 1.0], [1000, 740, 1.12]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 113. "E Saul pergunta: 'De quem você é filho, meu jovem?'" (17:58)
const T113D = pw(113, 'de') - 0.15;
P(at(113), at(114), (t) => {
  const s = tendaSaul(t, { extra: (t) => saul({ x: 760, y: 1010, s: 0.96, t, bob: resp(t), face: { open: falar(t, T113D, fim(113)), look: [0.7, 0.2], curve: 0.2 } }) + davi({ x: 1200, y: 1010, s: 0.74, t, bob: resp(t, 1), semCajado: true, armR: { to: [200, -230], prop: trouxa() }, face: { look: [-0.7, -0.1] } }) });
  const [cx, cy, z] = camPlano(t, at(113), at(114), [980, 640, 1.08], [880, 620, 1.3]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:58');
// ================================================================ 114. "E o rapaz responde: 'Sou filho de teu servo Jessé, de Belém.'"
const T114S = pw(114, 'sou') - 0.15, T114J = pw(114, 'jessé') - 0.2;
P(at(114), T114J, (t) => {
  const s = tendaSaul(t, { extra: (t) => saul({ x: 760, y: 1010, s: 0.96, t, bob: resp(t), face: { look: [0.7, 0.2] } }) + davi({ x: 1200, y: 1010, s: 0.74, t, bob: resp(t, 1), semCajado: true, armR: { to: [200, -230], prop: trouxa() }, face: { open: falar(t, T114S, fim(114)), look: [-0.7, -0.1], curve: 0.3 } }) });
  const [cx, cy, z] = camPlano(t, at(114), T114J, [1180, 620, 1.5], [1200, 620, 1.7]);
  return out(olhar(s, cx, cy, z));
});
P(T114J, at(115), (t) => {   // "Jessé, de Belém.": Belém ao entardecer, as ovelhas
  const s = campoBelem(t, { ceu: 'jzSkyGold', sol: [1500, 520] }) + ovelhas(t, OV_CAMPO);
  const [cx, cy, z] = camPlano(t, T114J, at(115), [960, 600, 1.1], [960, 580, 0.95]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:58');
