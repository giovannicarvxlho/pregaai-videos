// Texto da BSB (Berean Standard Bible, domínio público), a mesma tradução do app em inglês.
// Uso: node tools/bsb.cjs 1rs 21 8-10   (siglas do app: gn, ex, 1rs, 2rs, mt, mc, lc, jo, sl...)
// A primeira execução monta assets/bible/bsb.json a partir dos .sql de C:\PregaAI\.trabalho\bible-import.
const fs = require('fs');
const path = require('path');
const ARQ = path.join(__dirname, '..', 'assets', 'bible', 'bsb.json');
const SQL = process.env.BSB_SQL || 'C:/PregaAI/.trabalho/bible-import';

function montar() {
  const b = {};
  const re = /\('([^']+)', (\d+), (\d+), '((?:[^']|'')*)', 'bsb'\)/g;
  for (const f of fs.readdirSync(SQL).filter((n) => /^bsb-\d+\.sql$/.test(n)).sort()) {
    const s = fs.readFileSync(path.join(SQL, f), 'utf8');
    let m;
    while ((m = re.exec(s))) ((b[m[1]] ||= {})[m[2]] ||= {})[m[3]] = m[4].replace(/''/g, "'");
  }
  fs.mkdirSync(path.dirname(ARQ), { recursive: true });
  fs.writeFileSync(ARQ, JSON.stringify(b));
  return b;
}

const bib = fs.existsSync(ARQ) ? JSON.parse(fs.readFileSync(ARQ, 'utf8')) : montar();
const [livro, cap, vv] = process.argv.slice(2);
if (!livro) { console.log(Object.keys(bib).join(' ')); process.exit(0); }
const c = bib[livro]?.[cap];
if (!c) { console.error('não achei', livro, cap); process.exit(1); }
const [a, z] = (vv || `1-${Object.keys(c).length}`).split('-').map(Number);
for (let v = a; v <= (z || a); v++) if (c[v]) console.log(`${cap}:${v} ${c[v]}`);
