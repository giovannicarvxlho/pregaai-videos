// Lê, das cenas montadas (scenes.js), a lista de efeitos (SOM: [t, 'nome', volume, duração], no tempo da narração) e os
// tempos de que a mixagem precisa, e grava som.json para o som.py. Molde: magos-casa/tempos_som.cjs.
//   node episodios/davi-golias-en/tempos_som.cjs
const fs = require('fs');
const path = require('path');
const { abrir, url } = require('../../tools/navegador.cjs');
const RAIZ = path.join(__dirname, '..', '..');
(async () => {
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => console.error('ERRO:', e.message));
  await page.goto(url(path.join(RAIZ, 'index.html'), '?ep=' + 'davi-golias-en'));
  await page.evaluate(() => window.ready);
  const d = await page.evaluate(() => ({ SOM: SOM(), SEGS: SEGS.map((s) => [s[0], s[1], s[3] || [[s[0], s[1]]]]), AUDIO_END, DURATION, SPEED: typeof SPEED === 'undefined' ? 1 : SPEED }));
  await browser.close();
  d.SOM.sort((a, b) => a[0] - b[0]);
  fs.writeFileSync(path.join(__dirname, 'som.json'), JSON.stringify(d));
  const nomes = {};
  for (const c of d.SOM) nomes[c[1]] = (nomes[c[1]] || 0) + 1;
  const falta = Object.keys(nomes).filter((n) => !fs.existsSync(path.join(RAIZ, 'assets', 'sons', n + '.mp3')));
  console.log(`${d.SOM.length} efeitos: ` + Object.entries(nomes).map(([k, v]) => `${k} ${v}`).join(', '));
  if (falta.length) console.log('FALTAM em assets/sons: ' + falta.join(', '));
})();
