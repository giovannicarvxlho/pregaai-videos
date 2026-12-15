// Grava o som.json deste episódio: os efeitos da animação antiga (som-cenas.js) fora da pausa do app e do fim, e os do
// estilo novo (som.json do sete-frases-na-cruz-en, gerado pelo tempos_som.cjs de lá) dentro deles; a música usa os mesmos
// LIMITES, CARTOES e PW do estilo novo (a narração é a mesma).
//   node episodios/sete-frases-na-cruz-en-antigo/tempos_som.cjs
const fs = require('fs');
const path = require('path');
const { abrir, url } = require('../../tools/navegador.cjs');
const RAIZ = path.join(__dirname, '..', '..');
(async () => {
  const novo = JSON.parse(fs.readFileSync(path.join(RAIZ, 'episodios', 'sete-frases-na-cruz-en', 'som.json'), 'utf8'));
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  let erros = 0;
  page.on('pageerror', (e) => { erros++; console.error('ERRO:', e.message); });
  page.on('console', (m) => { if (/ERRO/.test(m.text())) { erros++; console.error(m.text()); } });
  await page.goto(url(path.join(RAIZ, 'index.html'), '?ep=sete-frases-na-cruz-en-antigo'));
  await page.evaluate(() => window.ready);
  await page.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'som-cenas.js'), 'utf8').replace(/^const /gm, 'window.') });
  const d = await page.evaluate(() => ({ SOM: SOM_ANTIGO(), CTA: LIMITES_CTA, SEGS: SEGS.map((s) => [s[0], s[1]]), AUDIO_END, DURATION, SPEED: typeof SPEED === 'undefined' ? 1 : SPEED }));
  await browser.close();
  const [[p0, p1], [f0]] = d.CTA;
  const cta = novo.SOM.filter((c) => (c[0] >= p0 && c[0] < p1) || c[0] >= f0);
  const som = [...d.SOM, ...cta].sort((a, b) => a[0] - b[0]);
  if (som.some((c) => c.some((x) => typeof x === 'number' && !Number.isFinite(x)))) { console.error('ERRO: tempo inválido no SOM'); process.exit(1); }
  fs.writeFileSync(path.join(__dirname, 'som.json'), JSON.stringify({ ...novo, SOM: som, SEGS: d.SEGS, AUDIO_END: d.AUDIO_END, DURATION: d.DURATION, SPEED: d.SPEED }));
  console.log(`${d.SOM.length} efeitos da animação antiga + ${cta.length} do estilo novo (pausa do app e fim)` + (erros ? ` | ${erros} erro(s)` : ''));
})();
