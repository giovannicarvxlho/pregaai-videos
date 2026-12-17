// Monta o scenes.js deste episódio a partir das peças em cenas/:
//   cenas/comum.js   personagens, cenários, objetos, selo dos capítulos, memória (vale para todos os blocos)
//   cenas/curto.js   as cenas das frases 100 a 102, que só o curto 1 usa (depois do fim do longo)
//   cenas/curto2.js  as cenas das frases 103 a 126, do curto 2 (trechos do longo no tempo das frases novas)
//   cenas/curto3.js  o gancho e a chamada do curto 3 (frases 130 e 131)
//   cenas/1.js ... cenas/7.js   um bloco de cenas cada, no formato:
//       const BLOCO_3 = (() => { ...funções...; return { cenas: [{ a, b, f, ref, dark, cut }, ...], som: [[t, 'nome', vol], ...] }; })();
//     O bloco k cobre de LIMITES[k - 1] a LIMITES[k] (comum.js). Bloco que ainda não existe vira um cartão de espera.
//
//   node episodios/me-afastei-de-deus-v2-ig/montar.cjs        grava episodios/me-afastei-de-deus-v2-ig/scenes.js (o vídeo inteiro)
//   node episodios/me-afastei-de-deus-v2-ig/montar.cjs 3      grava out/ma/b3/ (data.js + scenes.js só com o bloco 3), para
//                                                     revisar um bloco sem depender dos outros (ver.cjs)
const fs = require('fs');
const path = require('path');

const AQUI = __dirname;
const RAIZ = path.join(AQUI, '..', '..');
const N = 9;
const ler = (f) => fs.readFileSync(path.join(AQUI, 'cenas', f), 'utf8');
const existe = (k) => fs.existsSync(path.join(AQUI, 'cenas', `${k}.js`));
const espera = (k) => `const BLOCO_${k} = { cenas: [{ a: LIMITES[${k - 1}], b: LIMITES[${k}], f: (t) => aguarda(t, ${k}), ref: null, dark: true }], som: [] };\n`;
const cab = '// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/me-afastei-de-deus-v2-ig/montar.cjs`.\n';

const arg = process.argv[2];
const k = arg == null ? null : /^\d+$/.test(arg) ? Number(arg) : arg; // um nome (ex.: _catalogo) monta cenas/<nome>.js, que define o próprio BLOCO_<nome>
if (k == null) {
  let s = cab + ler('comum.js') + '\n';
  for (let i = 1; i <= N; i++) s += `\n// ====================================================================== bloco ${i}\n` + (existe(i) ? ler(`${i}.js`) : espera(i)) + '\n';
  if (existe('curto')) s += '\n' + ler('curto.js') + '\n';   // as frases do curto 1, depois do fim do longo
  if (existe('vertical2')) s += '\n' + ler('vertical2.js') + '\n'; // as cenas verticais do curto 2
  if (existe('curto2')) s += '\n' + ler('curto2.js') + '\n'; // as frases do curto 2, depois do curto 1
  if (existe('curto3')) s += '\n' + ler('curto3.js') + '\n'; // o gancho e a chamada do curto 3
  s += `\n// ====================================================================== linha do tempo
const scFim = (t) => endCard(t, AUDIO_END + 0.2, ['Lucas 15']);
const SCENES = [...comLegenda([${Array.from({ length: N }, (_, i) => `...BLOCO_${i + 1}.cenas`).join(', ')}]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }${existe('curto') ? ',\n  ...comLegenda(BLOCO_CURTO.cenas), ...(BLOCO_CURTO.fim ? [BLOCO_CURTO.fim] : [])' : ''}${existe('curto2') ? ',\n  ...comLegenda(BLOCO_CURTO2.cenas), ...(BLOCO_CURTO2.fim ? [BLOCO_CURTO2.fim] : []), ...comLegenda(BLOCO_CURTO2.plano || [])' : ''}${existe('curto3') ? ',\n  ...comLegenda(BLOCO_CURTO3.cenas), ...comLegenda(BLOCO_CURTO3.plano), ...comLegenda(BLOCO_CURTO3.virada)' : ''}];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
const SOM = [${Array.from({ length: N }, (_, i) => `...BLOCO_${i + 1}.som`).join(', ')}];
`;
  fs.writeFileSync(path.join(AQUI, 'scenes.js'), s);
  console.log(`scenes.js: ${N} blocos (${Array.from({ length: N }, (_, i) => (existe(i + 1) ? i + 1 : `${i + 1}*`)).join(' ')}; * = cartão de espera)`);
} else {
  const d = path.join(RAIZ, 'out', 'ma', `b${k}`);
  fs.mkdirSync(d, { recursive: true });
  fs.copyFileSync(path.join(AQUI, 'data.js'), path.join(d, 'data.js'));
  const corpo = typeof k === 'number' ? (existe(k) ? ler(`${k}.js`) : espera(k)) : ler(`${k}.js`);
  const s = cab + ler('comum.js') + '\n' + corpo + `\nconst SCENES = comLegenda(BLOCO_${k}.cenas);\nconst SOM = BLOCO_${k}.som;\n`;
  fs.writeFileSync(path.join(d, 'scenes.js'), s);
  console.log(`out/ma/b${k}/: bloco ${k}`);
}
