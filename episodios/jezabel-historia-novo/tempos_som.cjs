// Grava em som.json os tempos das cenas de que a música precisa (som.py).
//   node episodios/jezabel-historia-novo/tempos_som.cjs
const fs = require('fs');
const path = require('path');
const { abrir, url } = require('../../tools/navegador.cjs');
const RAIZ = path.join(__dirname, '..', '..');
(async () => {
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => console.error('ERRO:', e.message));
  await page.goto(url(path.join(RAIZ, 'index.html'), '?ep=' + 'jezabel-historia-novo'));
  await page.evaluate(() => window.ready);
  const d = await page.evaluate(() => ({ SOLTA: T82B, FOGO: T20Q + 0.2, SEGS: SEGS.map((s) => [s[0], s[1], s[3] || [[s[0], s[1]]]]), AUDIO_END, DURATION, SPEED: typeof SPEED === 'undefined' ? 1 : SPEED }));
  await browser.close();
  fs.writeFileSync(path.join(__dirname, 'som.json'), JSON.stringify(d));
  console.log(`soltam Jezabel em ${d.SOLTA.toFixed(2)} s, o fogo cai em ${d.FOGO.toFixed(2)} s`);
})();
