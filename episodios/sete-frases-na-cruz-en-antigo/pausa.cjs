// Monta episodios/sete-frases-na-cruz-en-antigo-pausa/ (temporária, o juntar.sh apaga): a pausa do app do estilo novo
// (bloco 7 de sete-frases-na-cruz-en) congelando o último quadro da animação antiga (scHoje, o Gólgota de longe), e não
// o do bloco 6 novo, que nunca aparece neste vídeo.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const raiz = path.join(__dirname, '..', '..');
const A = 'sete-frases-na-cruz-en-antigo', B = 'sete-frases-na-cruz-en', P = A + '-pausa';
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('console', (m) => { if (m.type() === 'error') console.log('ERRO:', m.text()); });
  await page.goto(pathToFileURL(path.join(raiz, 'index.html')).href + '?ep=' + A);
  await page.evaluate(() => window.ready);
  const svg = await page.evaluate(() => {
    const t = at(L(6, 0)) - 0.05;
    return SCENES.find((s) => s.f === scHoje).f(t).svg;
  });
  await browser.close();
  const d = path.join(raiz, 'episodios', P);
  fs.mkdirSync(d, { recursive: true });
  fs.copyFileSync(path.join(raiz, 'episodios', B, 'data.js'), path.join(d, 'data.js'));
  const antes = 'BLOCO_6.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05)';
  let s = fs.readFileSync(path.join(raiz, 'episodios', B, 'scenes.js'), 'utf8');
  if (s.split(antes).length !== 2) throw new Error('não achei o congelamento do bloco 7 no scenes.js de ' + B);
  s = `const CONGELA_ANTIGO = [{ a: -1, b: 1e9, f: () => ({ svg: ${JSON.stringify(svg)} }) }];\n` +
    s.replace(antes, 'CONGELA_ANTIGO[0]');
  fs.writeFileSync(path.join(d, 'scenes.js'), s);
  console.log(`${P}: pausa congelando a animação antiga (${svg.length} caracteres de svg)`);
})();
