window.SIZE = [1280, 720];
const q = new URLSearchParams(location.search);
const EN = window.LANG === 'en'; // banner-arte-en.html: canal @pregaai_english
const FUNDO = '#1579EB';
let s = DEFS;
s += `<defs><filter id="sombra" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#04152B" flood-opacity="0.45"/></filter></defs>`;
s += `<image href="arte-banner.jpg" width="1920" height="1080" preserveAspectRatio="none"/>`;

// à esquerda, fora da faixa do celular, um hexágono com os peixes na rede (da 1ª arte do GPT), no mesmo
// acabamento dos da arte: equilibra a composição no computador e na TV, onde a faixa inteira aparece
const hex = (cx, cy, R, rot = 30) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 180 * (60 * i + rot); return `${f1(cx + R * Math.cos(a))},${f1(cy + R * Math.sin(a))}`; }).join(' ');
{
  const cx = 205, cy = 545, R = 132, sx = 330, sy = 830, k = 1.15;
  s += `<polygon points="${hex(cx + 10, cy + 8, R + 18, 22)}" fill="#0A2A55"/>`;
  s += `<clipPath id="vL"><polygon points="${hex(cx, cy, R)}"/></clipPath>`;
  s += `<g clip-path="url(#vL)"><image href="arte-fundo.jpg" x="${f1(cx - sx * k)}" y="${f1(cy - sy * k)}" width="${f1(1672 * k)}" height="${f1(941 * k)}"/></g>`;
  s += `<polygon points="${hex(cx, cy, R)}" fill="none" stroke="#7FD8FF" stroke-width="7"/>`;
}

// marca na horizontal (peixe à esquerda de PREGAAI, pedido do Giovanni) no espaço livre da esquerda
// (na faixa segura, x 381 até o hexágono, ~850), com o selo da Google Play embaixo do peixe
const CX = 620;
const FK = 0.27, fw = 400 * FK, GAP = 14, K = 0.45, ww = 651 * K, LW = fw + GAP + ww, LX = CX - LW / 2, LY = 470;
s += `<g filter="url(#sombra)"><g transform="translate(${f1(LX)} ${LY - 3}) scale(${FK})">${fishGlyph('#FFFFFF', FUNDO)}</g>`;
s += `<g transform="translate(${f1(LX + fw + GAP)} ${LY}) scale(${K})">${wordmark('#FFFFFF')}</g></g>`;
// selos embaixo da marca, alinhados à esquerda dela: App Store primeiro (regra da Apple) e Google Play
// com a mesma altura visível (desde 2026-12-11, com o app na App Store). Respiro entre eles acima de 1/4 da altura.
// Área visível dos PNG da Google Play (646×250): pt y 29–221; en x 41–605, y 41–209.
const SH = 60, SY = 552, SGAP = 18;
const AW = SH * 119.66407 / 40;
s += `<image href="../../assets/${EN ? 'app-store-badge-en.svg' : 'app-store-badge.svg'}" x="${f1(LX)}" y="${SY}" width="${f1(AW)}" height="${SH}" filter="url(#sombra)"/>`;
const GP = EN ? { f: 'google-play-badge-en.png', x0: 41, y0: 41, vh: 168 } : { f: 'google-play-badge.png', x0: 0, y0: 29, vh: 192 };
const GH = SH * 250 / GP.vh, GW = GH * 646 / 250, GX = LX + AW + SGAP - GP.x0 * GW / 646, GY = SY - GP.y0 * GH / 250;
s += `<image href="../../assets/${GP.f}" x="${f1(GX)}" y="${f1(GY)}" width="${f1(GW)}" height="${f1(GH)}" filter="url(#sombra)"/>`;

// a grade centrada no quadro azul-noite da arte (miolo medido: x 1259–1603, y 466–661)
const GCX = 1418; // um pouco à esquerda do centro (1431) para ter margem no corte do celular (x 1539)
s += `<text x="${GCX}" y="522" text-anchor="middle" font-family="Geist" font-weight="800" font-size="40" fill="#FFFFFF" letter-spacing="1">${EN ? 'VIDEOS:' : 'VÍDEOS:'}</text>`;
(EN ? ['TUESDAY', 'THURSDAY', 'SATURDAY'] : ['TERÇA', 'QUINTA', 'SÁBADO']).forEach((d, i) => {
  s += `<text x="${GCX}" y="${566 + i * 35}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="28" fill="#FFFFFF" letter-spacing="2">${d}</text>`;
});

if (q.get('guia')) s += `<rect x="381" y="377" width="1158" height="326" fill="none" stroke="#f0f" stroke-width="4" stroke-dasharray="16 10"/>`;
document.getElementById('art').innerHTML = s;
window.ready = document.fonts.ready;
