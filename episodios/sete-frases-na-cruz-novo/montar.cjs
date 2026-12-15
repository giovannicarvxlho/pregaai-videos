// Monta o scenes.js deste episódio ("As 7 frases de Jesus na cruz", português no estilo novo) a partir das peças em cenas/
//   cenas/comum.js   personagens, o Gólgota, a cruz, o véu, Pilatos, rolos, cartões e memória (vale para todos os blocos)
//   cenas/1.js ... cenas/12.js   um bloco de cenas cada, no formato:
//       const BLOCO_3 = (() => { ...funções...; return { cenas: [{ a, b, f, ref, dark, cut }, ...], som: [[t, 'nome', vol], ...] }; })();
//     O bloco k cobre de LIMITES[k - 1] a LIMITES[k] (comum.js). Bloco que ainda não existe vira um cartão de espera.
//   cenas/_catalogo.js   o catálogo das peças comuns (só para revisar: node .../ver.cjs _catalogo)
//
//   node episodios/sete-frases-na-cruz-novo/montar.cjs        grava episodios/sete-frases-na-cruz-novo/scenes.js (o vídeo inteiro)
//   node episodios/sete-frases-na-cruz-novo/montar.cjs 3      grava out/sf-pt/b3/ (data.js + scenes.js só com o bloco 3), para
//                                                               revisar um bloco sem depender dos outros (ver.cjs)
//   node episodios/sete-frases-na-cruz-novo/montar.cjs _catalogo   grava out/sf-pt/b_catalogo/ com o catálogo
const fs = require('fs');
const path = require('path');

const AQUI = __dirname;
const RAIZ = path.join(AQUI, '..', '..');
const N = 12;
const ler = (f) => fs.readFileSync(path.join(AQUI, 'cenas', f), 'utf8');
const existe = (k) => fs.existsSync(path.join(AQUI, 'cenas', `${k}.js`));
const espera = (k) => `const BLOCO_${k} = { cenas: [{ a: LIMITES[${k - 1}], b: LIMITES[${k}], f: (t) => aguarda(t, ${k}), ref: null, dark: true }], som: [] };\n`;
const cab = '// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/sete-frases-na-cruz-novo/montar.cjs`.\n';

const arg = process.argv[2];
const k = arg == null ? null : /^\d+$/.test(arg) ? Number(arg) : arg; // um nome (ex.: _catalogo) monta cenas/<nome>.js, que define o próprio BLOCO_<nome>
if (k == null) {
  let s = cab + ler('comum.js') + '\n';
  for (let i = 1; i <= N; i++) s += `\n// ====================================================================== bloco ${i}\n` + (existe(i) ? ler(`${i}.js`) : espera(i)) + '\n';
  s += `\n// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([${Array.from({ length: N }, (_, i) => `...BLOCO_${i + 1}.cenas`).join(', ')}]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
// (função, como o tempos_som.cjs espera)
const SOM = () => [${Array.from({ length: N }, (_, i) => `...BLOCO_${i + 1}.som`).join(', ')}];
`;
  fs.writeFileSync(path.join(AQUI, 'scenes.js'), s);
  console.log(`scenes.js: ${N} blocos (${Array.from({ length: N }, (_, i) => (existe(i + 1) ? i + 1 : `${i + 1}*`)).join(' ')}; * = cartão de espera)`);
} else {
  const d = path.join(RAIZ, 'out', 'sf-pt', `b${k}`);
  fs.mkdirSync(d, { recursive: true });
  fs.copyFileSync(path.join(AQUI, 'data.js'), path.join(d, 'data.js'));
    const corpo = (typeof k === 'number' ? (existe(k) ? ler(`${k}.js`) : espera(k)) : ler(`${k}.js`));
  const s = cab + ler('comum.js') + '\n' + corpo + `\nconst SCENES = comLegenda(BLOCO_${k}.cenas);\nconst SOM = () => BLOCO_${k}.som;\n`;
  fs.writeFileSync(path.join(d, 'scenes.js'), s);
  console.log(`out/sf-pt/b${k}/: bloco ${k}`);
}
