// Monta o scenes.js do "Deus abandonou Jesus na cruz? (Salmo 22)" no estilo novo (2026-12-19).
// A narração é a do salmo-22 (aprovada em 2026-11-13); a imagem sai das cenas do sete-frases-na-cruz-novo (o mesmo
// Gólgota, a mesma cruz, os mesmos soldados, o véu), tocadas no tempo desta narração, e dos cartões de versículo do
// mesmo comum.js para as citações do salmo, de Paulo, de Isaías e de Hebreus.
//   node episodios/salmo-22-novo/montar.cjs      grava episodios/salmo-22-novo/scenes.js
// As cenas do sete-frases-na-cruz-novo rodam num escopo próprio (SF), com o data.js dele: os tempos e as palavras de
// cada cena continuam os de lá. REMIX liga cada trecho desta narração a uma janela de tempo de lá.
const fs = require('fs');
const path = require('path');
const AQUI = __dirname;
const SF = path.join(AQUI, '..', 'sete-frases-na-cruz-novo');
const ler = (f) => fs.readFileSync(path.join(SF, f), 'utf8');

let sf = '';
sf += ler('data.js') + '\n';
// boneco-lib.js lê SEGS e BOCA globais: aqui dentro valem os do sete-frases; a boca fica fechada (a fala é do narrador)
sf += 'const at = (i) => SEGS[i][0] - 0.25, seg = (i) => SEGS[i][0], fim = (i) => SEGS[i][1], sub = (i, k) => SEGS[i][3][k];\n';
sf += 'const bocaAt = () => 0, falar = () => 0;\n';
sf += ler('cenas/comum.js') + '\n';
for (let k = 1; k <= 12; k++) sf += ler(`cenas/${k}.js`) + '\n';
sf += `const CENAS = [${Array.from({ length: 12 }, (_, i) => `...BLOCO_${i + 1}.cenas`).join(', ')}];
const SOM = [${Array.from({ length: 12 }, (_, i) => `...BLOCO_${i + 1}.som`).join(', ')}];
function quadro(tp) { const c = CENAS.find((x) => tp >= x.a && tp < x.b) || CENAS[CENAS.length - 1]; return c.f(tp); }
return { quadro, SOM, SEGS, cartaoVersiculo, capitulo, telaFinal, comLegenda, PE_LEGENDA, REF_CSS };
`;

const cab = `// GERADO pelo montar.cjs: edite o montar.cjs e rode \`node episodios/salmo-22-novo/montar.cjs\`.
const SF = (function () {
${sf}
})();
`;

const corpo = String.raw`
// ---------------------------------------------------------------------- tempos desta narração
const wtS = (i, w) => {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), n = (x) => x.replace(/[^\p{L}\d]/gu, '').toLowerCase();
  const [pal, nth] = w.split('#'); let vez = Number(nth || 1);
  for (let k = 0; k < ws.length; k++) if (n(ws[k]) === n(pal) && --vez === 0) return s[4][k] - 0.25;
  console.error('ERRO: palavra "' + w + '" não está na frase ' + i); return s[0];
};
const A = (i) => SEGS[i][0] - 0.25;                 // início da cena da frase i
const sfA = (i) => SF.SEGS[i][0] - 0.25, sfF = (i) => SF.SEGS[i][1] + 0.3;
// cena do sete-frases: a janela [sa, sb] de lá toca em [a, b] daqui, na velocidade 1 ou mais devagar se faltar imagem
const toca = (sa, sb) => Object.assign((a, b) => (t) => SF.quadro(sa + (t - a) * Math.min(1, (sb - sa) / (b - a))), { src: [sa, sb] });
const cartao = (texto, ref, o) => Object.assign((a) => (t) => SF.cartaoVersiculo(t, a, texto, ref, o), { cartao: texto });
const cap = (n, txt, rot) => Object.assign((a) => (t) => SF.capitulo(t, a, n, txt, { rotulo: rot }), { cap: true });
const Cn = (a, b, mk, ref = null) => ({ a, b, f: mk(a, b), ref, mk });

const ESTRUTURA = () => [
  // 0. a pergunta, a primeira linha do salmo, as quatro cenas
  Cn(0, A(1), toca(sfA(84) + 1.2, sfF(85)), 'Mateus 27:46'),
  Cn(A(1), A(2), toca(sfA(85), sfF(85))),
  Cn(A(2), A(3), toca(sfA(59), sfF(59))),
  Cn(A(3), A(4), cartao('Meu Deus! Meu Deus! | Por que me | abandonaste?', 'SALMO 22:1')),
  Cn(A(4), A(5), toca(sfA(88), sfF(89))),
  Cn(A(5), wtS(5, 'O'), toca(sfA(60), sfF(60)), 'Mateus 27:39'),
  Cn(wtS(5, 'O'), wtS(5, 'As'), toca(sfA(61), sfF(61)), 'Mateus 27:41'),
  Cn(wtS(5, 'As'), wtS(5, 'E#2'), toca(sfA(50), sfF(51))),
  Cn(wtS(5, 'E#2'), A(6), toca(sfA(56), sfF(56)), 'João 19:24'),
  Cn(A(6), A(7), toca(sfA(121), sfF(123))),
  Cn(A(7), A(8), toca(sfA(59), sfF(59))),
  // 1. os insultos
  Cn(A(8), A(9), toca(sfA(49), sfF(50)), 'Marcos 15:25, 27'),
  Cn(A(9), wtS(9, 'balançando'), cap(1, 'Os insultos', 'A PRIMEIRA CENA')),
  Cn(wtS(9, 'balançando'), A(10), cartao('balançando a cabeça, | lançam insultos | contra mim', 'SALMO 22:7')),
  Cn(A(10), A(12), toca(sfA(60), sfF(60)), 'Mateus 27:39-40'),
  // 2. a frase dos líderes
  Cn(A(12), A(13), cap(2, 'Uma frase', 'A SEGUNDA CENA')),
  Cn(A(13), A(14), cartao('Recorra ao Senhor! | Que o Senhor | o liberte!', 'SALMO 22:8')),
  Cn(A(14), wtS(14, 'Ele'), toca(sfA(61), sfF(62)), 'Mateus 27:41-43'),
  Cn(wtS(14, 'Ele'), A(15), cartao('Ele confiou em Deus. | Que Deus o salve | agora', 'MATEUS 27:43')),
  Cn(A(15), A(17), toca(sfA(61) + 1.5, sfF(61)), 'Mateus 27:41'),
  // 3. as mãos e os pés
  Cn(A(17), wtS(17, 'Perfuraram'), cap(3, 'As mãos e os pés', 'A TERCEIRA CENA')),
  Cn(wtS(17, 'Perfuraram'), A(18), cartao('Perfuraram | minhas mãos | e meus pés', 'SALMO 22:16')),
  Cn(A(18), A(19), toca(sfA(49), sfF(51))),
  Cn(A(19), A(20), cartao('as marcas dos pregos | nas suas mãos', 'JOÃO 20:25')),
  Cn(A(20), A(21), cartao('Vejam as minhas mãos | e os meus pés. | Sou eu mesmo!', 'LUCAS 24:39')),
  // 4. as roupas sorteadas e o véu
  Cn(A(21), A(22), cap(4, 'As roupas', 'A QUARTA CENA')),
  Cn(A(22), A(27), toca(sfA(56), sfF(56)), 'João 19:23-24'),
  Cn(A(27), wtS(27, 'Dividiram'), toca(sfA(57), sfF(57))),
  Cn(wtS(27, 'Dividiram'), A(28), cartao('Dividiram as minhas | roupas entre si, e tiraram | sortes pelas minhas vestes', 'SALMO 22:18', { tam: 84, passo: 0.2 })),
  Cn(A(28), A(29), toca(sfA(56) + 2, sfF(56))),
  Cn(A(29), A(30), toca(sfA(101), sfF(101)), 'Mateus 27:51'),
  // 5. o grito e a pergunta
  Cn(A(30), A(31), toca(sfA(83), sfF(83)), 'Mateus 27:46'),
  Cn(A(31), A(32), toca(sfA(85), sfF(85))),
  Cn(A(32), A(33), toca(sfA(21), sfF(22)), 'Mateus 16:21'),
  Cn(A(33), A(34), toca(sfA(85) + 1, sfF(85))),
  Cn(A(34), A(35), toca(sfA(42), sfF(43))),
  Cn(A(35), A(37), cartao('Deus tornou pecado | por nós aquele que | não tinha pecado', '2 CORÍNTIOS 5:21')),
  Cn(A(37), A(38), cartao('o Senhor fez cair | sobre ele a iniquidade | de todos nós', 'ISAÍAS 53:6')),
  Cn(A(38), wtS(38, 'não#2'), toca(sfA(81), sfF(82))),
  Cn(wtS(38, 'não#2'), A(39), cartao('não poupou a seu | próprio Filho, mas o | entregou por todos nós', 'ROMANOS 8:32')),
  // 6. a palavra pequena
  Cn(A(39), A(40), cartao('Meu', null, { tam: 220 })),
  Cn(A(40), A(41), cartao('Meu Deus! | Meu Deus!', 'MATEUS 27:46')),
  Cn(A(41), A(42), cartao('desde o ventre | materno és | o meu Deus', 'SALMO 22:10')),
  // 7. o fim do salmo
  Cn(A(42), A(44), toca(sfA(81), sfF(82))),
  Cn(A(44), A(45), cartao('E tu me | respondeste', 'SALMO 22:21')),
  Cn(A(45), A(46), cartao('não escondeu dele o rosto, | mas ouviu o seu | grito de socorro', 'SALMO 22:24')),
  Cn(A(46), A(47), cartao('Proclamarei | o teu nome | a meus irmãos', 'HEBREUS 2:12')),
  Cn(A(47), wtS(47, 'E#3'), toca(sfA(82), sfF(82)), 'Hebreus 5:7'),
  Cn(wtS(47, 'E#3'), A(48), cartao('E foi ouvido', 'HEBREUS 5:7', { tam: 130 })),
  Cn(A(48), A(49), cartao('ele agiu | poderosamente', 'SALMO 22:31', { tam: 120 })),
  Cn(A(49), wtS(49, 'O#2'), cartao('Por que me | abandonaste?', null)),
  Cn(wtS(49, 'O#2'), A(50), cartao('ele agiu', null, { tam: 160 })),
  Cn(A(50), A(51), toca(sfA(121), sfF(123)), 'Lucas 24:1-3'),
  // 8. a resposta
  Cn(A(51), A(52), toca(sfA(85), sfF(85))),
  Cn(A(52), A(53), toca(sfA(110), sfF(112))),
  Cn(A(53), A(54), cartao('para que nele | nos tornássemos | justiça de Deus', '2 CORÍNTIOS 5:21')),
  Cn(A(54), AUDIO_END + 0.2, toca(sfA(121), sfF(123))),
];

// efeitos: os da cena de lá, no instante equivalente daqui; nos cartões, o baque de cada palavra; no capítulo, o carimbo
const SOM = () => {
  const L = [];
  for (const c of ESTRUTURA()) {
    if (c.mk.src) {
      const [sa, sb] = c.mk.src, k = Math.min(1, (sb - sa) / (c.b - c.a)), fimSrc = sa + (c.b - c.a) * k;
      for (const e of SF.SOM) if (e[0] >= sa && e[0] < fimSrc - 0.05) L.push([c.a + (e[0] - sa) / k, ...e.slice(1)]);
    } else if (c.mk.cartao) {
      const n = c.mk.cartao.replace(/\|/g, ' ').split(/\s+/).filter(Boolean).length;
      L.push([c.a + 0.35, 'tambor', 0.35]);
      for (let i = 1; i < n; i++) L.push([c.a + 0.35 + i * 0.24, 'baque', 0.12]);
    } else if (c.mk.cap) L.push([c.a + 0.3, 'carimbo', 0.4]);
  }
  return L.sort((x, y) => x[0] - y[0]);
};
const SCENES = [...SF.comLegenda(ESTRUTURA()),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: (t) => SF.telaFinal(t, AUDIO_END + 0.2), ref: null, end: true, cut: true }];
`;

fs.writeFileSync(path.join(AQUI, 'scenes.js'), cab + corpo);
console.log('scenes.js gravado');
