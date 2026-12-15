// Lê, das cenas montadas (scenes.js), a lista de efeitos sonoros de cada bloco (SOM: [t, 'nome', volume, duração])
// e os tempos que a música precisa (a palavra de cada uma das 7 frases, para o golpe no cartão), e grava som.json.
//   node episodios/sete-frases-na-cruz-novo/tempos_som.cjs
const fs = require('fs');
const path = require('path');
const { abrir, url } = require('../../tools/navegador.cjs');
const RAIZ = path.join(__dirname, '..', '..');
(async () => {
  const browser = await abrir();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', (e) => console.error('ERRO:', e.message));
  await page.goto(url(path.join(RAIZ, 'index.html'), '?ep=' + 'sete-frases-na-cruz-novo'));
  await page.evaluate(() => window.ready);
  const d = await page.evaluate(() => ({ SOM: SOM(), SEGS: SEGS.map((s) => s.slice(0, 5)), AUDIO_END, DURATION, SPEED: typeof SPEED === 'undefined' ? 1 : SPEED, LIMITES, CARTOES: [[54, 'primeira'], [66, 'segunda'], [76, 'terceira'], [83, 'quarta'], [90, 'quinta'], [93, 'sexta'], [98, 'sétima']].map(([i, w]) => wt(i, w)), PW: Object.fromEntries([[2, 'rasgou']].map(([i, w]) => [`${i}:${w}`, wt(i, w)])) }));
  await browser.close();
  d.SOM.sort((a, b) => a[0] - b[0]);
  fs.writeFileSync(path.join(__dirname, 'som.json'), JSON.stringify(d));
  const nomes = {};
  for (const c of d.SOM) nomes[c[1]] = (nomes[c[1]] || 0) + 1;
  console.log(`${d.SOM.length} efeitos: ` + Object.entries(nomes).map(([k, v]) => `${k} ${v}`).join(', '));
})();
