// Revisão de um bloco de cenas, sem depender dos outros blocos (cada bloco tem sua pasta em out/jd-en/bK/):
//   node episodios/jesus-dormiu-na-tempestade-en/ver.cjs 3                         um quadro do meio de cada cena do bloco 3
//   node episodios/jesus-dormiu-na-tempestade-en/ver.cjs 3 101.2 101.5 ...         esses instantes
//   node episodios/jesus-dormiu-na-tempestade-en/ver.cjs 3 --de 94 --ate 104 --qps 4   o movimento: 4 quadros por segundo
//   node episodios/jesus-dormiu-na-tempestade-en/ver.cjs _catalogo                 o catálogo das peças comuns
// Grava os PNG em out/jd-en/bK/prev/ (o nome é o instante) e junta tudo em out/jd-en/bK/folha.png (4 colunas).
// Erros de JavaScript das cenas saem no terminal como "ERRO:". Com --todo, usa o scenes.js do vídeo inteiro.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { abrir, url } = require('../../tools/navegador.cjs');

const AQUI = __dirname, RAIZ = path.join(AQUI, '..', '..');
const args = process.argv.slice(2);
const todo = args.includes('--todo');
const k = todo ? 0 : args[0];
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? Number(args[i + 1]) : null; };
const de = opt('--de'), ate = opt('--ate'), qps = opt('--qps') || 4, cols = opt('--cols') || 4;
let times = args.slice(todo ? 0 : 1).filter((a, i, arr) => !a.startsWith('--') && !(i > 0 && arr[i - 1].startsWith('--'))).map(Number).filter((x) => !Number.isNaN(x));
(async () => {
  let ep, dir;
  if (todo) { execFileSync('node', [path.join(AQUI, 'montar.cjs')], { stdio: 'inherit' }); ep = 'jesus-dormiu-na-tempestade-en'; dir = path.join(RAIZ, 'out', 'jd-en', 'todo'); }
  else { execFileSync('node', [path.join(AQUI, 'montar.cjs'), String(k)], { stdio: 'inherit' }); ep = `../out/jd-en/b${k}`; dir = path.join(RAIZ, 'out', 'jd-en', `b${k}`); }
  const prev = path.join(dir, 'prev');
  fs.rmSync(prev, { recursive: true, force: true });
  fs.mkdirSync(prev, { recursive: true });
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  let erros = 0;
  page.on('pageerror', (e) => { erros++; console.error('ERRO:', e.message); });
  page.on('console', (m) => { if (m.type() === 'error') { erros++; console.error('console:', m.text()); } });
  await page.goto(url(path.join(RAIZ, 'index.html'), '?ep=' + ep));
  await page.evaluate(() => window.ready);
  if (de != null && ate != null) { times = []; for (let t = de; t <= ate + 1e-6; t += 1 / qps) times.push(Math.round(t * 1000) / 1000); }
  if (!times.length) times = await page.evaluate(() => SCENES.map((s) => (s.a + Math.min(s.b, DURATION)) / 2));
  for (const t of times) {
    try { await page.evaluate((t) => window.renderFrame(t, t), t); }
    catch (e) { erros++; console.error(`ERRO em t=${t}:`, e.message); continue; }
    await page.screenshot({ path: path.join(prev, `t_${t.toFixed(2).padStart(7, '0')}.png`) });
  }
  await browser.close();
  const pngs = fs.readdirSync(prev).filter((f) => f.endsWith('.png')).sort();
  if (pngs.length) {
    fs.writeFileSync(path.join(prev, 'lista.txt'), pngs.map((f) => `file '${f}'`).join('\n'));
    const rows = Math.ceil(pngs.length / cols);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(prev, 'lista.txt'), '-vf', `scale=480:-1,tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', path.join(dir, 'folha.png')]);
  }
  console.log(`${pngs.length} quadros em ${path.relative(RAIZ, prev)}/, folha em ${path.relative(RAIZ, path.join(dir, 'folha.png'))}${erros ? `; ${erros} erro(s)` : ''}`);
  process.exit(erros ? 1 : 0);
})();
