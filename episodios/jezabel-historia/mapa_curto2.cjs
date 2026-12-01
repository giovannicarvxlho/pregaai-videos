// Grava out/jezabel-historia-curto-2-mapa.json (o mapa das cenas e a lista de efeitos do curto 2), que o som_curto2.py lê:
//   node episodios/jezabel-historia/mapa_curto2.cjs
const { abrir, url } = require('../../tools/navegador.cjs');
(async () => {
  const b = await abrir(); const p = await b.newPage();
  await p.goto(url(require('path').join(__dirname, '..', '..', 'index.html'), '?ep=jezabel-historia'));
  await p.evaluate(() => window.ready);
  const m = await p.evaluate(() => ({ mapaTempo: BLOCO_CURTO2.mapaTempo, som: BLOCO_CURTO2.som }));
  require('fs').writeFileSync(require('path').join(__dirname, '..', '..', 'out', 'jezabel-historia-curto-2-mapa.json'), JSON.stringify(m));
  console.log(m.som.length, 'efeitos');
  await b.close();
})();
