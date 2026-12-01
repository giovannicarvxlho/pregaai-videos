// Miniaturas do longo com arte de IA (2026-11-30): o molde das "opções de curiosidade" da Jezabel
// (episodios/jezabel-historia/capas.js), escolhido pelo Giovanni. A arte (miniatura-arte.jpg) foi gerada por ele no
// ChatGPT com o prompt de miniatura-arte.prompt.txt: Herodes em close, José e Maria fugindo de noite com o menino
// (Mateus 2:13-14), Belém com soldados ao fundo. A seta, as interrogações, o círculo, a moldura e o selo entram por código.
// As peças abaixo são cópia das da Jezabel, que ainda não estão na main.
function seta(x0, y0, cx, cy, x1, y1, o = {}) {
  const w = o.w || 26, L = o.ponta || 74, a = Math.atan2(y1 - cy, x1 - cx), ux = Math.cos(a), uy = Math.sin(a);
  const bx = x1 - ux * L * 0.8, by = y1 - uy * L * 0.8;                       // onde o corpo termina, dentro da ponta
  const p1 = [x1 - ux * L - uy * L * 0.62, y1 - uy * L + ux * L * 0.62], p2 = [x1 - ux * L + uy * L * 0.62, y1 - uy * L - ux * L * 0.62];
  const corpo = `M ${x0} ${y0} Q ${cx} ${cy} ${f1(bx)} ${f1(by)}`, ponta = `M ${x1} ${y1} L ${f1(p1[0])} ${f1(p1[1])} L ${f1(p2[0])} ${f1(p2[1])} Z`;
  return `<g filter="drop-shadow(0 6px 6px rgba(0,0,0,0.35))"><path d="${corpo}" fill="none" stroke="#FFFFFF" stroke-width="${w + 18}" stroke-linecap="round"/><path d="${ponta}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>` +
    `<path d="${corpo}" fill="none" stroke="#E5191E" stroke-width="${w}" stroke-linecap="round"/><path d="${ponta}" fill="#E5191E" stroke="#E5191E" stroke-width="4" stroke-linejoin="round"/></g>`;
}
function moldura(W = 1920, H = 1080) {
  const id = 'md' + (++_capaId), r = 40, m = 14;
  const rr = `M ${m + r} ${m} H ${W - m - r} A ${r} ${r} 0 0 1 ${W - m} ${m + r} V ${H - m - r} A ${r} ${r} 0 0 1 ${W - m - r} ${H - m} H ${m + r} A ${r} ${r} 0 0 1 ${m} ${H - m - r} V ${m + r} A ${r} ${r} 0 0 1 ${m + r} ${m} Z`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE600"/><stop offset="0.5" stop-color="#FF9A00"/><stop offset="1" stop-color="#FF3B00"/></linearGradient></defs>` +
    `<path d="M -50 -50 H ${W + 50} V ${H + 50} H -50 Z ${rr}" fill="#111111" fill-rule="evenodd"/><path d="${rr}" fill="none" stroke="url(#${id})" stroke-width="26"/>`;
}
function seloCanal(x, y) {
  return `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="300" height="70" rx="16" fill="#FFFFFF" stroke="${CAPA.ink}" stroke-width="6"/>` +
    `<g transform="translate(16 13) scale(0.22)">${fishGlyph('#2383E2', '#FFFFFF')}</g><g transform="translate(112 21) scale(0.27)">${wordmark('#14213D')}</g></g>`;
}
function interrogacaoBrilho(cx, cy, sz, rot = 0) {
  const id = 'ib' + (++_capaId), y = f1(cy + sz * 0.36), t = `x="${cx}" y="${y}" text-anchor="middle" font-family="'Gasoek One'" font-size="${sz}" transform="rotate(${rot} ${cx} ${cy})"`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.55" stop-color="#FFF27A"/><stop offset="1" stop-color="#FFC400"/></linearGradient><filter id="${id}f" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="${f1(sz * 0.11)}"/></filter></defs>` +
    `<text ${t} fill="#FFE600" stroke="#FFE600" stroke-width="${f1(sz * 0.34)}" stroke-linejoin="round" filter="url(#${id}f)" opacity="0.95">?</text>` +
    `<text ${t} fill="url(#${id})" stroke="${CAPA.ink}" stroke-width="${f1(sz * 0.1)}" stroke-linejoin="round" paint-order="stroke fill">?</text>`;
}
function circuloBorrado(cx, cy, r, o = {}) {
  const id = 'cb' + (++_capaId), b = o.blur || 34, m = b * 3 + 10;
  return `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><clipPath id="${id}g"><circle cx="${cx}" cy="${cy}" r="${r + m}"/></clipPath>` +
    `<filter id="${id}f" filterUnits="userSpaceOnUse" x="${cx - r - 2 * m}" y="${cy - r - 2 * m}" width="${2 * (r + 2 * m)}" height="${2 * (r + 2 * m)}"><feGaussianBlur stdDeviation="${b}"/></filter></defs>` +
    `<g clip-path="url(#${id})"><g filter="url(#${id}f)"><g clip-path="url(#${id}g)">${o.conteudo || arteBase()}</g></g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.veu || '#F3D9A8'}" opacity="${o.veuOp ?? 0.25}"/></g>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${CAPA.ink}" stroke-width="26"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFE600" stroke-width="16"/>`;
}

// A arte dentro da moldura (27 px de cada lado). Em pixels da arte (1672×941), o ponto (x, y) vai para
// (24 + x·K, 13.2 + y·K) no quadro de 1920×1080.
const ARTE = { f: 'miniatura-arte.jpg', w: 1672, h: 941, K: 1872 / 1672 };
const arteBase = () => `<image href="${ARTE.f}" x="24" y="14" width="1872" height="1052" preserveAspectRatio="xMidYMid slice"/>`;
const fecho = (s) => s + moldura() + seloCanal(46, 40);
// O menino no colo de Maria, no quadro.
const MENINO = { x: 488, y: 515 };

// 1. A cena inteira: a seta sai do olhar de Herodes e aponta o menino, com interrogações acesas.
function miniInterrogacao() {
  let s = arteBase() + capaLuz(MENINO.x, MENINO.y, 190, '#FFF6C8', 0.35);
  s += seta(1170, 300, 880, 70, 590, 470, { w: 36, ponta: 100 });
  s += interrogacaoBrilho(720, 190, 150, -12) + interrogacaoBrilho(1110, 500, 130, 10);
  return fecho(s);
}
// 3. O menino escondido num círculo desfocado com "?", e a seta saindo do olhar de Herodes (mistério).
function miniCirculo() {
  let s = arteBase() + circuloBorrado(MENINO.x, MENINO.y, 100, { blur: 30, conteudo: arteBase(), veu: '#CDEBFF' });
  s += interrogacaoBrilho(MENINO.x, MENINO.y, 165);
  s += seta(1170, 300, 880, 70, 605, 468, { w: 36, ponta: 100 });
  return fecho(s);
}
