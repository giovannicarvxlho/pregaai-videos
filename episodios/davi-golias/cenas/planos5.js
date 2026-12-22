// Planos 5: frente a frente (frases 81 a 92; 1 Samuel 17:41-47)
// Davi à esquerda, Golias à direita, como no gancho
const aves = (t, cx, cy, n = 5, k = 1) => { let s = ''; for (let i = 0; i < n; i++) { const a = t * 0.6 + (i * 2 * PI) / n, x = cx + Math.cos(a) * 260 * k, y = cy + Math.sin(a) * 70 * k, b = Math.sin(t * 8 + i) * 8; s += `<path d="M ${f1(x - 26 * k)} ${f1(y)} Q ${f1(x - 12 * k)} ${f1(y - 12 * k - b)} ${f1(x)} ${f1(y)} Q ${f1(x + 12 * k)} ${f1(y - 12 * k - b)} ${f1(x + 26 * k)} ${f1(y)}" fill="none" stroke="${OL}" stroke-width="${f1(5 * k)}" stroke-linecap="round"/>`; } return s; };
// Davi de perto no vale, falando para Golias (olha para a direita); a atiradeira pendurada na direita, o cajado na esquerda
function daviFala(t, a, b, o = {}) {
  return chaoVale(t, { hz: 740, sol: [300, 150], seed: 41 }) + davi({ x: 960, y: 1300, s: 1.3, t, bob: resp(t), atiradeira: 0, face: { open: falar(t, a, b), look: [0.7, 0], brow: [[0.5, 0], [0.5, 0]], ...(o.face || {}) } });
}

// ================================================================ 81. "Golias vem vindo, com o escudeiro na frente."
P(at(81), at(82), (t) => {
  const p = prog(t, at(81), at(82)), dx = lerp(120, -60, p);
  const s = chaoVale(t, { hz: 680 }) + golias({ x: 1220 + dx, y: 1010, s: 0.82, t, walk: t * 5 }) + escudeiro({ x: 840 + dx, y: 1030, s: 0.5, t, walk: t * 6 + 1 });
  const [cx, cy, z] = camPlano(t, at(81), at(82), [1060, 640, 0.98], [960, 640, 1.1]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:41');
som(at(81), 'passos_terra', 0.35, 2.6);
// ================================================================ 82. "Olha pra Davi."
P(at(82), at(83), (t) => {
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ x: 960, y: 1200, s: 1.25, t, bob: resp(t), face: { look: [kf(t, [[at(82), 0], [at(82) + 0.35, -0.9]]), 0.5] } });
  const [cx, cy, z] = camPlano(t, at(82), at(83), [960, 560, 1.05], [960, 540, 1.2]);
  return out(olhar(s, cx, cy, z));
}, '1 Samuel 17:42');
// ================================================================ 83. "E vê só um rapaz, ruivo, de boa aparência." Davi pequeno lá embaixo, do alto
P(at(83), at(84), (t) => {
  const s = chaoVale(t, { hz: 300, seed: 7 }) + davi({ x: 960, y: 860, s: 0.62, t, bob: resp(t), atiradeira: 0, face: { look: [0.3, -0.6] } });
  const [cx, cy, z] = camPlano(t, at(83), at(84), [960, 640, 0.95], [960, 640, 1.35]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 84. "E faz pouco caso dele." Golias ri de lado
P(at(84), at(85), (t) => {
  const r = Math.sin(t * 14) * 0.15;
  const s = chaoVale(t, { hz: 760, sol: [1600, 140] }) + golias({ x: 960, y: 1200, s: 1.25, t, bob: resp(t) + Math.abs(Math.sin(t * 12)) * 6, tilt: 6, face: { look: [-0.8, 0.5], curve: 0.6, open: 0.35 + r, brow: [[-0.2, 0], [0.8, 0]] } });
  const [cx, cy, z] = camPlano(t, at(84), at(85), [960, 560, 1.2], [960, 560, 1.35]);
  return out(olhar(s, cx, cy, z));
});
som(at(84), 'clamor', 0.12);
// ================================================================ 85. "Por acaso sou um cão, para que você venha contra mim com pedaços de pau?"
const T85P = pw(85, 'pedaços') - 0.2;
P(at(85), T85P, (t) => { const [cx, cy, z] = camPlano(t, at(85), T85P, [960, 600, 1.05], [960, 580, 1.15]); return out(olhar(golFala(t, 85, seg(85), T85P, { look: [-0.8, 0.4] }), cx, cy, z)); });
P(T85P, at(86), (t) => {   // o cajado de Davi, de perto
  const s = chaoVale(t, { hz: 740, sol: [300, 150], seed: 41 }) + davi({ x: 960, y: 1300, s: 1.3, t, bob: resp(t), atiradeira: 0, face: { look: [0.7, 0] } });
  const [cx, cy, z] = camPlano(t, T85P, at(86), [800, 700, 1.7], [820, 640, 1.45]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 86. "E amaldiçoa Davi em nome dos deuses dele." o céu fecha
P(at(86), at(87), (t) => {
  const p = prog(t, at(86), at(87));
  const [cx, cy, z] = camPlano(t, at(86), at(87), [1010, 600, 1.08], [1010, 560, 0.96]);
  return out(olhar(golBaixo(t, { ceu: 'jzSkyRed', chao: '#8A6A52', grita: falar(t, seg(86), fim(86)) * 0.6 + 0.3 }) + escuro(0.25 * p, '#1A0E14'), cx, cy, z), { vig: 1.3 });
});
som(at(86), 'trevas_vento', 0.25, 3);
// ================================================================ 87. "Venha aqui, e darei sua carne às aves do céu e aos animais do campo!"
const T87A = pw(87, 'aves') - 0.25;
P(at(87), T87A, (t) => { const [cx, cy, z] = camPlano(t, at(87), T87A, [960, 600, 1.1], [960, 600, 1.2]); return out(olhar(golFala(t, 87, seg(87), T87A, { aponta: true, look: [-0.8, 0.3] }), cx, cy, z)); });
P(T87A, at(88), (t) => {   // as aves rodando por cima do vale
  const s = vale(t, { sol: [1620, 150] }) + aves(t, 960, 260, 6, 1.1);
  const [cx, cy, z] = camPlano(t, T87A, at(88), [960, 380, 1.3], [960, 480, 1.05]);
  return out(olhar(s, cx, cy, z));
});
// ================================================================ 88. "Davi não para." anda firme para a direita
P(at(88), at(89), (t) => {
  const p = prog(t, at(88), at(89));
  const s = chaoVale(t, { hz: 700, sol: [300, 150], seed: 9 }) + davi({ x: lerp(760, 1060, p), y: 1040, s: 0.92, t, walk: t * 7, atiradeira: Math.sin(t * 7) * 6, face: { look: [0.8, 0], brow: [[0.5, 0], [0.5, 0]] } });
  const [cx, cy, z] = camPlano(t, at(88), at(89), [860, 640, 1.15], [1000, 640, 1.05]);
  return out(olhar(s, cx, cy, z));
});
som(at(88), 'passos_terra', 0.3, 1.2);
// ================================================================ 89. a resposta de Davi (17:45)
const T89M = pw(89, 'mas') - 0.2, T89S = pw(89, 'senhor') - 0.35, T89A = pw(89, 'quem') - 0.3;
P(at(89), T89M, (t) => { const [cx, cy, z] = camPlano(t, at(89), T89M, [960, 600, 1.0], [960, 600, 1.15]); return out(olhar(daviFala(t, seg(89), T89M), cx, cy, z)); }, '1 Samuel 17:45');
P(T89M, T89S, (t) => {   // os dois no vale, de longe
  const s = vale(t) + davi({ ...DAV_V, t, bob: resp(t), atiradeira: 0, face: { look: [0.8, 0], open: falar(t, T89M, T89S) * 0.6 } }) + golias({ ...GOL_V, t, bob: resp(t, 1), face: { look: [-0.8, 0.3] } });
  const [cx, cy, z] = camPlano(t, T89M, T89S, [960, 660, 1.06], [880, 680, 1.2]);
  return out(olhar(s, cx, cy, z));
});
P(T89S, T89A, (t) => {   // de baixo, Davi contra o céu (sem luz em volta da cabeça)
  const s = ceu(t, { y: 80, sol: [1500, 160] }) + `<path d="M -1400 960 C -400 930 900 950 1600 935 C 2400 920 2900 950 3300 950 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(5)}/>` +
    davi({ x: 960, y: 1050, s: 1.12, t, bob: resp(t), atiradeira: 0, face: { open: falar(t, T89S, T89A), look: [0.6, -0.1], brow: [[0.5, 0], [0.5, 0]] } });
  const [cx, cy, z] = camPlano(t, T89S, T89A, [960, 640, 1.12], [960, 560, 0.98]);
  return out(olhar(s, cx, cy, z));
});
P(T89A, at(90), (t) => { const [cx, cy, z] = camPlano(t, T89A, at(90), [960, 600, 1.2], [960, 600, 1.05]); return out(olhar(golFala(t, 89, 0, 0, { look: [-0.8, 0.4] }), cx, cy, z)); });
// ================================================================ 90-92. "Hoje mesmo o Senhor o entregará nas minhas mãos..." (17:46-47)
P(at(90), at(91), (t) => { const [cx, cy, z] = camPlano(t, at(90), at(91), [960, 620, 1.25], [960, 600, 1.4]); return out(olhar(daviFala(t, seg(90), fim(90)), cx, cy, z)); }, '1 Samuel 17:46');
P(at(91), at(92), (t) => {   // a terra inteira: o vale todo, de longe
  const [cx, cy, z] = camPlano(t, at(91), at(92), [960, 600, 0.95], [960, 620, 0.74]);
  return out(olhar(vale(t), cx, cy, z));
});
const T92N = pw(92, 'não') - 0.2, T92P = pw(92, 'pois') - 0.2;
P(at(92), T92N, (t) => { const [cx, cy, z] = camPlano(t, at(92), T92N, [900, 600, 1.2], [960, 620, 1.05]); return out(olhar(linhaIsr(t, { look: () => [0.6, 0], face: () => ({ wide: 0.3 }) }), cx, cy, z)); }, '1 Samuel 17:47');
P(T92N, T92P, (t) => { const [cx, cy, z] = camPlano(t, T92N, T92P, [960, 620, 1.05], [960, 600, 1.2]); return out(olhar(daviFala(t, T92N, T92P), cx, cy, z)); });
P(T92P, at(93), (t) => {
  const s = ceu(t, { y: 80, sol: [1500, 160] }) + `<path d="M -1400 960 C -400 930 900 950 1600 935 C 2400 920 2900 950 3300 950 L 3300 1600 L -1400 1600 Z" fill="#B9A67E" ${stk(5)}/>` +
    davi({ x: 960, y: 1050, s: 1.12, t, bob: resp(t), atiradeira: 0, face: { open: falar(t, T92P, fim(92)), look: [0.6, -0.1], brow: [[0.5, 0], [0.5, 0]] } });
  const [cx, cy, z] = camPlano(t, T92P, at(93), [960, 560, 1.0], [960, 600, 1.25]);
  return out(olhar(s, cx, cy, z));
});
