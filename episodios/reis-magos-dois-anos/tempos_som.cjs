// Lê, das cenas montadas (scenes.js), a lista de efeitos sonoros de cada bloco (SOM: [t, 'nome', volume, duração])
// e os tempos que a música precisa, e grava som.json para o som.py.
//   node episodios/reis-magos-dois-anos/tempos_som.cjs [reis-magos-dois-anos/shorts]   (a versão do Shorts grava em shorts/som.json)
const fs = require('fs');
const path = require('path');
const { abrir, url } = require('../../tools/navegador.cjs');
const RAIZ = path.join(__dirname, '..', '..');
(async () => {
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', (e) => console.error('ERRO:', e.message));
  await page.goto(url(path.join(RAIZ, 'index.html'), '?ep=' + (process.argv[2] || 'reis-magos-dois-anos')));
  await page.evaluate(() => window.ready);
  const d = await page.evaluate(() => ({ SOM, SEGS: SEGS.map((s) => [s[0], s[1]]), AUDIO_END, DURATION, SPEED: typeof SPEED === 'undefined' ? 1 : SPEED, T_APP, T_CASA, T_SEGREDO, T_ORDEM }));
  await browser.close();
  d.SOM.sort((a, b) => a[0] - b[0]);
  fs.writeFileSync(path.join(__dirname, process.argv[2] ? 'shorts/som.json' : 'som.json'), JSON.stringify(d));
  const nomes = {};
  for (const c of d.SOM) nomes[c[1]] = (nomes[c[1]] || 0) + 1;
  console.log(`${d.SOM.length} efeitos: ` + Object.entries(nomes).map(([k, v]) => `${k} ${v}`).join(', '));
})();
