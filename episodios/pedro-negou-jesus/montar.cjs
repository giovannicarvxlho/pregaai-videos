// Monta o scenes.js deste episódio ("Por que Pedro negou Jesus? Os 7 momentos daquela noite") a partir das peças em cenas/:
//   cenas/comum.js   personagens, Pedro de costas e em silhueta, fogueira, pátio, mar, barco, selos, memória (todos os blocos)
//   cenas/1.js ... cenas/N.js   um bloco de cenas cada (bloco k = parte k do roteiro), no formato:
//       const BLOCO_3 = (() => { ...; return { cenas: [{ a, b, f, ref, dark, cut }, ...], som: [[t, 'nome', vol], ...] }; })();
//     O bloco k cobre de LIMITES[k - 1] a LIMITES[k] (comum.js). Bloco que ainda não existe vira um cartão de espera.
//   cenas/curto.js   as aberturas próprias dos curtos (frases depois do fim do longo), com trechos das cenas do longo
//   N = número de partes do data.js (PARTS); na prévia do gancho, 1. Com o data.js da prévia (DURATION menos de 2 s depois
//   da fala), o vídeo termina sem a tela final.
//
//   node episodios/pedro-negou-jesus/montar.cjs        grava episodios/pedro-negou-jesus/scenes.js (o vídeo inteiro)
//   node episodios/pedro-negou-jesus/montar.cjs 3      grava out/pn/b3/ (data.js + scenes.js só com o bloco 3), para revisar
//                                                      um bloco sem depender dos outros (ver.cjs)
const fs = require('fs');
const path = require('path');

const AQUI = __dirname;
const RAIZ = path.join(AQUI, '..', '..');
const data = fs.readFileSync(path.join(AQUI, 'data.js'), 'utf8');
const D = new Function(data.replace(/^const FORMAT.*$/m, '') + '; return { PARTS, DURATION, AUDIO_END };')();
const N = D.PARTS.length, PREVIA = D.DURATION < D.AUDIO_END + 2;
const ler = (f) => fs.readFileSync(path.join(AQUI, 'cenas', f), 'utf8');
const existe = (k) => fs.existsSync(path.join(AQUI, 'cenas', `${k}.js`));
const espera = (k) => `const BLOCO_${k} = { cenas: [{ a: LIMITES[${k - 1}], b: LIMITES[${k}], f: (t) => aguarda(t, ${k}), ref: null, dark: true }], som: [] };\n`;
const cab = '// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/pedro-negou-jesus/montar.cjs`.\n';

const arg = process.argv[2];
const k = arg == null ? null : /^\d+$/.test(arg) ? Number(arg) : arg;
if (k == null) {
  let s = cab + ler('comum.js') + '\n';
  for (let i = 1; i <= N; i++) s += `\n// ====================================================================== bloco ${i}\n` + (existe(i) ? ler(`${i}.js`) : espera(i)) + '\n';
  const blocos = Array.from({ length: N }, (_, i) => `...BLOCO_${i + 1}.cenas`).join(', ');
  s += `\n// ====================================================================== linha do tempo\n` + (PREVIA
    ? `// prévia do gancho: sem a tela final\nconst SCENES = comLegenda([${blocos}]);\n`
    : `const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);\nconst SCENES = [...comLegenda([${blocos}]),\n  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];\n` +
      (existe('curto') ? ler('curto.js') + `\n// as aberturas dos curtos, depois do fim do longo (cenas/curto.js)\nSCENES.push(...curtoCenas(SCENES.slice()));\n` : ''));
  s += `// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume] (função, como o tempos_som.cjs espera)\nconst SOM = () => [${Array.from({ length: N }, (_, i) => `...BLOCO_${i + 1}.som`).join(', ')}];\n`;
  fs.writeFileSync(path.join(AQUI, 'scenes.js'), s);
  console.log(`scenes.js: ${N} bloco(s)${PREVIA ? ' (prévia, sem tela final)' : ''}`);
} else {
  const d = path.join(RAIZ, 'out', 'pn', `b${k}`);
  fs.mkdirSync(d, { recursive: true });
  fs.copyFileSync(path.join(AQUI, 'data.js'), path.join(d, 'data.js'));
  const corpo = typeof k === 'number' ? (existe(k) ? ler(`${k}.js`) : espera(k)) : ler(`${k}.js`);
  fs.writeFileSync(path.join(d, 'scenes.js'), cab + ler('comum.js') + '\n' + corpo + `\nconst SCENES = comLegenda(BLOCO_${k}.cenas);\nconst SOM = () => BLOCO_${k}.som;\n`);
  console.log(`out/pn/b${k}/: bloco ${k}`);
}
