// Lê, das cenas montadas (scenes.js), a lista de efeitos sonoros (SOM: [t, 'nome', volume, duração]) e os tempos que a
// música precisa, e grava som.json para o som.py.
//   node episodios/quatro-cavaleiros/tempos_som.cjs
const fs = require('fs');
const path = require('path');
const { abrir, url } = require('../../tools/navegador.cjs');
const RAIZ = path.join(__dirname, '..', '..');
(async () => {
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => console.error('ERRO:', e.message));
  await page.goto(url(path.join(RAIZ, 'index.html'), '?ep=quatro-cavaleiros'));
  await page.evaluate(() => window.ready);
  const d = await page.evaluate(() => ({ SOM: SOM(), SEGS: SEGS.map((s) => [s[0], s[1]]), AUDIO_END, DURATION, SPEED: typeof SPEED === 'undefined' ? 1 : SPEED, T_CORDEIRO: T_CORDEIRO(), T_SILENCIO: T_SILENCIO(), T_FIM1: T_FIM1(), LIMITES,
    PW: { venha1: pw(1, 'Venha'), cordeiro4: pw(4, 'Cordeiro'), cordeiro22: pw(22, 'Cordeiro'), venha29: pw(29, 'Venha'), venha36: pw(36, 'Venha'), morte50: pw(50, 'Morte'), silencio88: pw(88, 'silêncio'), oracoes104: pw(104, 'orações') } }));));
  await browser.close();
  d.SOM.sort((a, b) => a[0] - b[0]);
  fs.writeFileSync(path.join(__dirname, 'som.json'), JSON.stringify(d));
  const nomes = {};
  for (const c of d.SOM) nomes[c[1]] = (nomes[c[1]] || 0) + 1;
  console.log(`${d.SOM.length} efeitos: ` + Object.entries(nomes).map(([k, v]) => `${k} ${v}`).join(', '));
})();
