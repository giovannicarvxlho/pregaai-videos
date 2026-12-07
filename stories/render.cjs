// Gera os quadros de uma semana de stories: node stories/render.cjs semana-1
// Lê stories/<semana>/stories.html e salva out/stories/<semana>/<id>.jpg (1080×1920).
const { abrir, url } = require('../tools/navegador.cjs');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
(async () => {
  const semana = process.argv[2] || 'semana-1';
  const html = path.join(__dirname, semana, 'stories.html');
  const dest = path.join(__dirname, '..', 'out', 'stories', semana);
  fs.mkdirSync(dest, { recursive: true });
  const br = await abrir();
  const page = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', (e) => { console.error('ERRO:', e.message); process.exit(1); });
  await page.goto(url(html, '?f=1-1'));
  const ids = await page.evaluate(() => window.QUADROS);
  for (const id of ids) {
    await page.goto(url(html, `?f=${id}`));
    await page.evaluate(() => window.ready);
    await page.waitForTimeout(150);
    const png = path.join(dest, `${id}.png`);
    await page.screenshot({ path: png });
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-q:v', '2', png.replace(/\.png$/, '.jpg')]);
    fs.unlinkSync(png);
    console.log(path.relative(process.cwd(), png.replace(/\.png$/, '.jpg')));
  }
  await br.close();
})();
