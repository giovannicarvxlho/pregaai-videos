// Monta o scenes.js do longo da Jezabel no estilo novo, em inglês, a partir de cenas/, no estilo do "Davi contra Golias": o ator de corpo inteiro e o
// cenário em camadas vêm de episodios/davi-golias/cenas (pecas.js e cine.js); as peças e os planos deste episódio, de cenas/.
//   node episodios/jezabel-historia-novo-en/montar.cjs        grava episodios/jezabel-historia-novo/scenes.js
//   SO=0,3 node episodios/jezabel-historia-novo-en/montar.cjs  monta só esses planos (para testar uma parte)
const fs = require('fs');
const path = require('path');
const AQUI = __dirname, CEN = path.join(AQUI, 'cenas'), DAVI = path.join(AQUI, '..', 'davi-golias', 'cenas');
// pecas.js é o do português (episodios/jezabel-historia-novo/cenas); só os planos são daqui, com as palavras em inglês
const PT = path.join(AQUI, '..', 'jezabel-historia-novo', 'cenas');
const ler = (dir, f) => fs.readFileSync(path.join(dir, f), 'utf8');
const SO = process.env.SO ? process.env.SO.split(',') : null;
const planos = fs.readdirSync(CEN).filter((f) => /^planos\d+\.js$/.test(f)).filter((f) => !SO || SO.includes(String(parseInt(f.slice(6))))).sort((a, b) => parseInt(a.slice(6)) - parseInt(b.slice(6)));
let s = '// GERADO pelo montar.cjs: edite as peças em cenas/ (e em ../davi-golias/cenas) e rode `node episodios/jezabel-historia-novo-en/montar.cjs`.\n';
s += ler(DAVI, 'pecas.js') + ler(DAVI, 'cine.js') + ler(PT, 'pecas.js') + `
// ---------------------------------------------------------------------- planos (cada planos*.js acrescenta os seus)
const SHOTS = [], SONS = [];
const P = (a, b, f, ref = null) => SHOTS.push({ a, b, f, ref });
const som = (t, nome, vol, dur) => SONS.push(dur ? [t, nome, vol, dur] : [t, nome, vol]);
`;
if (SO && !SO.includes('9')) s += 'const FIM = [];\n';
for (const f of planos) s += `\n// ====================================================================== ${f}\n` + ler(CEN, f) + '\n';
s += `
// ====================================================================== linha do tempo
function comLegenda(lista) { return lista.map((c) => ({ ...c, cut: true, dark: true, f: (t) => { AGORA = t; const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: (r.html || '') + REF_CSS }; } })); }
// corte seco entre os planos; o corte entre duas frases cai junto da primeira palavra (0,08 s antes dela)
const CORTE_NA_PALAVRA = 0.17, _ats = SEGS.map((_, i) => at(i));
const _cola = (x) => (_ats.some((v, i) => i > 0 && Math.abs(v - x) < 1e-6) ? x + CORTE_NA_PALAVRA : x);
SHOTS.forEach((c) => { c.a = _cola(c.a); c.b = _cola(c.b); });
SHOTS.sort((x, y) => x.a - y.a);
SHOTS[0].a = 0;
const SCENES = [...comLegenda(SHOTS), ...FIM];
const SOM = () => SONS.slice().sort((x, y) => x[0] - y[0]);
`;
fs.writeFileSync(path.join(AQUI, 'scenes.js'), s);
console.log(`scenes.js: ${planos.join(', ')}`);
