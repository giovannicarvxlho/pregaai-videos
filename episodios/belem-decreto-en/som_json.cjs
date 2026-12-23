// Grava episodios/belem-decreto-en/som.json (a lista SOM do scenes.js, já com os tempos resolvidos, e os tempos do data.js)
// para o som.py ler.   node episodios/belem-decreto-en/som_json.cjs
const { abrir, url } = require('../../tools/navegador.cjs');
const fs = require('fs');
const path = require('path');
(async () => {
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', (e) => console.error('ERRO:', e.message));
  await page.goto(url(path.join(__dirname, '..', '..', 'index.html'), '?ep=belem-decreto-en'));
  await page.evaluate(() => window.ready);
  const d = await page.evaluate(() => ({ SOM, SEGS, AUDIO_END, DURATION, SPEED, CTA_INICIO, CTA_FIM }));
  await browser.close();
  fs.writeFileSync(path.join(__dirname, 'som.json'), JSON.stringify(d) + '\n');
  console.log(`som.json: ${d.SOM.length} efeitos`);
})();
