// Lê do próprio episódio (index.html + data.js + scenes.js) os tempos em que as ações acontecem,
// para o som.py pôr cada efeito no quadro certo. Uso: node episodios/jezabel-detalhe/tempos_som.cjs
const { abrir, url } = require('../../tools/navegador.cjs');
const path = require('path'), fs = require('fs');
(async () => {
  const br = await abrir(), page = await br.newPage();
  await page.goto(url(path.join(__dirname, '..', '..', 'index.html'), '?ep=jezabel-detalhe'));
  await page.evaluate(() => window.ready);
  const T = await page.evaluate(() => {
    const p2 = sub(1, 1), p3 = sub(1, 2), t1 = wordTime(7, 'Dois') - 0.06;
    return { SPEED, DURATION, AUDIO_END, pan: wordTime(0, 'quando') - 0.16, espelho: at(1), olho1: 4.24, olho2: 4.70, cabelo: p2[0] + 0.1, coroa: p2[0] + 0.88, sai: p3[0] + 0.45,
      jorao: at(2), rei: sub(2, 1)[0], portao: at(3), freia: 13.3, parou: 13.42, sobe: sub(3, 1)[0] - 0.2, provoca: seg(4), jeu: at(5), grita: seg(6) - 0.08,
      pop1: t1, pop2: t1 + 0.3, pop3: wordTime(7, 'três') + 0.1, ordem: seg(8) - 0.12, baixo: wordTime(8, 'lá') - 0.06, pega: QD.pega, solta: QD.solta, corte: QD.corte, baque: QD.baque, tinido: QD.coroa,
      noite: at(10), acharam: sub(10, 1)[0], caes: seg(11), panCaes: at(11) - 0.15, elias: at(12), final: at(13), tCoroa: wordTime(13, 'coroa'), tMaq: wordTime(13, 'maquiagem'), apaga: seg(14) + 0.5, rolo: wordTime(14, 'nunca') - 0.3 };
  });
  fs.writeFileSync(path.join(__dirname, 'tempos_som.json'), JSON.stringify(T, null, 1));
  console.log(JSON.stringify(T));
  await br.close();
})();
