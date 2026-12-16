// Abre o Chromium do Playwright e monta a URL de um arquivo local, iguais no Linux, Mac e Windows.
// No computador: `npm i` e `npx playwright install chromium` uma vez (o `npm run checar` confere).
// Na nuvem do Claude Code o navegador já vem em /opt/pw-browsers; se a versão do Playwright do
// projeto não for a dele, usa o executável de lá.
const { chromium } = require('playwright');
const fs = require('fs');
const { pathToFileURL } = require('url');

const NUVEM = '/opt/pw-browsers/chromium';

async function abrir() {
  try {
    return await chromium.launch();
  } catch (e) {
    if (fs.existsSync(NUVEM)) return chromium.launch({ executablePath: NUVEM });
    throw e;
  }
}

const url = (arquivo, query = '') => pathToFileURL(arquivo).href + query;

// Parâmetros da URL de um vídeo cortado (o mapa out/<nome>.corte.json do tools/corte.cjs), iguais no render e no preview.
const consultaCorte = (c) => !c ? '' : (c.layout ? '&layout=' + c.layout : '') + (c.titulo ? '&titulo=' + encodeURIComponent(c.titulo) : '') +
  (c.cta ? '&cta=1' : '') + (c.refs ? '&refs=' + encodeURIComponent(JSON.stringify(c.refs)) : '') + (c.frases ? '&frases=' + c.frases.join(',') : '') +
  (c.foco ? '&foco=' + encodeURIComponent(JSON.stringify(c.foco)) : '') + (c.gancho ? '&gancho=' + encodeURIComponent(c.gancho) : '') +
  (c.gancho_ate ? '&gancho_ate=' + c.gancho_ate : '') + (c.cinema ? '&cinema=1' : '') +
  (c.imagem && c.imagem.length ? '&imagem=' + encodeURIComponent(JSON.stringify(c.imagem)) : '');

module.exports = { abrir, url, consultaCorte };
