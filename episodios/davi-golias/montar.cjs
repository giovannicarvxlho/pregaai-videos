// Monta o scenes.js do "Davi contra Golias" a partir de cenas/: pecas.js (personagens, objetos, cenários) e
// planos1.js, planos2.js... (os planos de cada trecho, em ordem). Cada planos*.js chama P(a, b, f, ref) e som(t, nome, vol).
//   node episodios/davi-golias/montar.cjs        grava episodios/davi-golias/scenes.js
const fs = require('fs');
const path = require('path');
const AQUI = __dirname, CEN = path.join(AQUI, 'cenas');
const ler = (f) => fs.readFileSync(path.join(CEN, f), 'utf8');
// SO=0,7 monta só esses planos (para testar uma parte)
const SO = process.env.SO ? process.env.SO.split(',') : null;
const planos = fs.readdirSync(CEN).filter((f) => /^planos\d+\.js$/.test(f)).filter((f) => !SO || SO.includes(String(parseInt(f.slice(6))))).sort((a, b) => parseInt(a.slice(6)) - parseInt(b.slice(6)));
let s = '// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/davi-golias/montar.cjs`.\n';
s += ler('pecas.js') + ler('cine.js') + `
// ---------------------------------------------------------------------- planos (cada planos*.js acrescenta os seus)
const SHOTS = [], SONS = [];
const P = (a, b, f, ref = null) => SHOTS.push({ a, b, f, ref });
const som = (t, nome, vol, dur) => SONS.push(dur ? [t, nome, vol, dur] : [t, nome, vol]);
`;
if (SO && !SO.includes('9')) s += 'const FIM = [];\n';
for (const f of planos) s += `\n// ====================================================================== ${f}\n` + ler(f) + '\n';
s += `
// ====================================================================== linha do tempo
// corte seco entre os planos; a legenda tem a sombra embaixo; o fim é o celular com o plano e o cartão final do longo
function comLegenda(lista) { return lista.map((c) => ({ ...c, cut: true, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: (r.html || '') + REF_CSS }; } })); }
SHOTS.sort((x, y) => x.a - y.a);
SHOTS[0].a = 0;
const SCENES = [...comLegenda(SHOTS), ...FIM];
const SOM = () => SONS.slice().sort((x, y) => x[0] - y[0]);
`;
fs.writeFileSync(path.join(AQUI, 'scenes.js'), s);
console.log(`scenes.js: ${planos.join(', ')}`);
