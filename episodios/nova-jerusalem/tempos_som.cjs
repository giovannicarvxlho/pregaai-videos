// Lê, das cenas montadas (scenes.js), a lista de efeitos sonoros (SOM: [t, 'nome', volume, duração]) e os tempos que a
// música precisa, e grava som.json para o som.py.
//   node episodios/nova-jerusalem/tempos_som.cjs
const fs = require('fs');
const path = require('path');
const { abrir, url } = require('../../tools/navegador.cjs');
const RAIZ = path.join(__dirname, '..', '..');
(async () => {
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => console.error('ERRO:', e.message));
  await page.goto(url(path.join(RAIZ, 'index.html'), '?ep=nova-jerusalem'));
  await page.evaluate(() => window.ready);
  const d = await page.evaluate(() => ({ SOM: SOM(), SEGS: SEGS.map((s) => [s[0], s[1]]), AUDIO_END, DURATION, SPEED: typeof SPEED === 'undefined' ? 1 : SPEED, T_PEROLA: T_PEROLA(), T_SILENCIO: T_SILENCIO(), T_FIM1: T_FIM1(), LIMITES,
    PW: { face: pw(67, 'face'), gloria: pw(37, 'glória'), proprio: pw(75, 'próprio'), templo57: pw(57, 'templo'), faltam: pw(42, 'faltam'), sede: pw(69, 'sede'), enxugara: pw(73, 'enxugará'), lagrima75: pw(75, 'lágrima'), iguais8: pw(8, 'iguais'), sala65: pw(65, 'sala'), vida45: pw(45, 'vida'), maldicao55: pw(55, 'existir') } }));
  await browser.close();
  d.SOM.sort((a, b) => a[0] - b[0]);
  fs.writeFileSync(path.join(__dirname, 'som.json'), JSON.stringify(d));
  const nomes = {};
  for (const c of d.SOM) nomes[c[1]] = (nomes[c[1]] || 0) + 1;
  console.log(`${d.SOM.length} efeitos: ` + Object.entries(nomes).map(([k, v]) => `${k} ${v}`).join(', '));
})();
