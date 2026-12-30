// Miniatura do longo: a Jezabel do vídeo (cabecaF, coroaJ, JEZ_N, tochaJ e o palácio de pecas.js) desenhada de perto.
// Composição escolhida pelo Giovanni em 30/12/2026: a rainha grande, de braços cruzados, tochas e o nome em ouro.
// Unidades do retrato: as da cabeça do vídeo (centro da cabeça em 0,0; o rosto tem ~108 de largura).
const RT = { ink: '#1A0F14', cab: '#2A1A22', cabHi: '#6B3F55', robe: '#A5203F', robeE: '#6E1730', robeC: '#CF3355', ouro: 'url(#rtOuro)', pele: '#E0A477', peleS: '#A9654A' };
const rs = (w) => `stroke="${RT.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const RT_DEFS = `<defs>
<linearGradient id="rtOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0A0"/><stop offset="0.45" stop-color="#F7BE2E"/><stop offset="1" stop-color="#B8720F"/></linearGradient>
<linearGradient id="rtPele" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B4704F"/><stop offset="0.42" stop-color="#DB9D70"/><stop offset="1" stop-color="#F3BE8E"/></linearGradient>
<linearGradient id="rtRobe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E1730"/><stop offset="0.55" stop-color="#A5203F"/><stop offset="1" stop-color="#CF3355"/></linearGradient>
<linearGradient id="rtTit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3A8"/><stop offset="0.5" stop-color="#FFC92E"/><stop offset="1" stop-color="#E8890C"/></linearGradient></defs>`;
function olhoRt(ex, q, l) {                              // olho do vídeo com a pálpebra baixa: desprezo
  const X = (d) => f1(ex + l * d * q), ey = -3;
  return `<path d="M ${X(-14)} ${ey - 5} Q ${X(-4)} ${ey - 25} ${X(22)} ${ey - 16} Q ${X(15)} ${ey - 3} ${X(12)} ${ey - 2} Z" fill="#7A2F5E"/>` +
    `<path d="M ${X(-12)} ${ey - 4} L ${X(13)} ${ey - 4} Q ${X(13)} ${ey + 14} ${X(0)} ${ey + 15} Q ${X(-11)} ${ey + 13} ${X(-12)} ${ey - 4} Z" fill="#FFF8EC"/>` +
    `<path d="M ${f1(ex - 8.6 * q)} ${ey - 5} L ${f1(ex + 9.4 * q)} ${ey - 5} Q ${f1(ex + 10 * q)} ${ey + 13} ${f1(ex + 0.4)} ${ey + 14} Q ${f1(ex - 9.2 * q)} ${ey + 13} ${f1(ex - 8.6 * q)} ${ey - 5} Z" fill="#1F1614"/><circle cx="${f1(ex + 3.4 * q)}" cy="${ey + 1.5}" r="${f1(3.2 * q)}" fill="#fff"/><circle cx="${f1(ex - 3 * q)}" cy="${ey + 8}" r="${f1(1.6 * q)}" fill="#fff" opacity="0.75"/>` +
    `<path d="M ${X(-14)} ${ey - 2} Q ${X(-6)} ${ey - 10} ${X(10)} ${ey - 9} Q ${X(18)} ${ey - 10} ${X(27)} ${ey - 19} Q ${X(22)} ${ey - 2} ${X(12)} ${ey - 2} Q ${X(0)} ${ey - 4} ${X(-14)} ${ey - 2} Z" fill="#17101A"/>`;
}
function retratoJezabel(x, y, k) {
  const cx = 9;
  let g = '';
  // cabelo de trás, comprido, caindo nas costas
  g += `<path d="M -66 -40 C -84 -112 -20 -118 10 -108 C 66 -112 88 -62 80 -16 C 92 22 78 44 92 84 C 100 116 92 150 104 200 L -112 200 C -104 160 -126 140 -112 100 C -128 66 -92 44 -102 8 C -104 -12 -78 -20 -66 -40 Z" fill="${RT.cab}" ${rs(5)}/>`;
  // pescoço e túnica
  g += `<path d="M -20 44 L -22 92 L 34 92 L 32 44 Z" fill="${RT.peleS}" ${rs(4)}/>`;
  g += `<path d="M -24 78 C -58 84 -88 92 -98 122 L -110 210 L 122 210 L 110 122 C 100 92 70 84 38 78 Q 8 112 -24 78 Z" fill="url(#rtRobe)" ${rs(5)}/>`;
  g += `<path d="M -30 77 Q 8 122 44 77 L 56 82 Q 8 142 -42 82 Z" fill="${RT.ouro}" ${rs(4)}/>` + [[-23, 92], [-9, 103], [8, 108], [25, 103], [38, 92]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${i === 2 ? 5.5 : 4}" fill="${i % 2 ? '#2FA7B8' : '#C2314E'}" ${rs(2)}/>`).join('');
  // braços cruzados, mãos sem dedos: o de trás, o da frente por cima, e a mão que some atrás do braço
  g += `<path d="M 108 122 C 126 150 118 168 92 172 L -40 178 L -42 150 L 66 142 L 80 118 Z" fill="${RT.robe}" ${rs(5)}/>`;
  g += `<path d="M -98 122 C -120 150 -112 172 -84 176 L 40 170 L 38 141 L -58 146 L -70 118 Z" fill="${RT.robeE}" ${rs(5)}/><path d="M 28 139 L 44 138 L 46 172 L 30 173 Z" fill="${RT.ouro}" ${rs(4)}/><circle cx="60" cy="155" r="17" fill="url(#rtPele)" ${rs(4.5)}/>`;
  // rosto
  g += `<path d="M -52 -12 C -54 -70 58 -70 57 -12 C 57 26 36 58 10 66 C -22 60 -51 30 -52 -12 Z" fill="url(#rtPele)" ${rs(5)}/>`;
  g += `<path d="M -50 -10 C -50 24 -26 54 10 63 C -10 50 -26 30 -28 -8 C -30 -30 -24 -44 -18 -52 C -40 -48 -50 -30 -50 -10 Z" fill="#7A3A3A" opacity="0.28"/>`;
  g += `<ellipse cx="-22" cy="24" rx="12" ry="7" fill="#E0485E" opacity="0.32"/><ellipse cx="42" cy="22" rx="10" ry="7" fill="#E0485E" opacity="0.32"/>`;
  g += olhoRt(cx - 23, 1, -1) + olhoRt(cx + 24, 0.92, 1);
  // sobrancelhas: a de perto baixa, a outra levantada
  g += `<path d="M -1 -21 Q -16 -36 -41 -30 Q -17 -43 2 -28 Z" fill="${RT.ink}" ${rs(3)}/><path d="M 20 -30 Q 34 -50 58 -35 Q 36 -40 22 -23 Z" fill="${RT.ink}" ${rs(3)}/>`;
  // boca fechada e reta, um canto só puxado: desprezo, não sorriso (sorriso na capa de uma morte lê como comédia)
  g += `<path d="M -5 41 Q 4 33 11 36 Q 19 32 30 39 Q 22 50 12 50 Q 1 49 -5 41 Z" fill="#C0203A" stroke="#4E0F1A" stroke-width="2.4" stroke-linejoin="round"/><path d="M -6 42 Q 3 40 12 41 Q 22 41 33 37" fill="none" stroke="#4E0F1A" stroke-width="3" stroke-linecap="round"/><path d="M 6 46.5 Q 12 48 18 46" stroke="#F58A98" stroke-width="2.2" stroke-linecap="round" fill="none"/>`;
  // cabelo da frente
  g += `<path d="M 12 -62 C 30 -58 48 -44 53 -8 C 55 16 50 40 66 66 C 78 84 70 108 88 122 C 104 98 88 78 92 54 C 98 28 74 8 78 -20 C 84 -66 50 -104 12 -100 Z" fill="${RT.cab}" ${rs(5)}/>`;
  g += `<path d="M 12 -62 C -14 -56 -32 -44 -38 -6 C -42 24 -28 46 -46 74 C -58 96 -48 112 -66 132 C -98 124 -90 92 -98 70 C -110 44 -76 24 -80 -4 C -90 -60 -30 -106 12 -100 Z" fill="${RT.cab}" ${rs(5)}/>`;
  g += `<path d="M 0 -84 C -34 -78 -58 -52 -60 -14 C -62 18 -82 34 -76 62 C -72 84 -78 98 -74 112 M -6 -72 C -34 -62 -48 -40 -50 -8 C -52 24 -56 44 -64 60 M 26 -84 C 56 -74 66 -46 66 -16 C 66 14 80 30 80 52 M 78 72 C 76 86 84 94 86 104" fill="none" stroke="${RT.cabHi}" stroke-width="3.6" stroke-linecap="round"/>`;
  // brincos
  g += [[-43, 32], [60, 30]].map(([a, b]) => `<path d="M ${a} ${b} v 8" ${rs(4)}/><path d="M ${a} ${b + 7} q -13 18 0 28 q 13 -10 0 -28 Z" fill="${RT.ouro}" ${rs(3.4)}/>`).join('');
  // coroa: a tiara do vídeo, maior
  g += `<path d="M -48 -66 L -52 -98 Q -36 -92 -28 -84 Q -18 -96 -16 -112 Q -2 -100 2 -92 Q 10 -110 13 -132 Q 18 -110 26 -92 Q 32 -100 44 -110 Q 46 -94 54 -84 Q 64 -90 78 -94 L 70 -62 Q 12 -92 -48 -66 Z" fill="${RT.ouro}" ${rs(5)}/><path d="M -44 -72 Q 12 -98 67 -69" fill="none" stroke="#FFF6C8" stroke-width="2.6" opacity="0.9"/>` +
    [[13, -96, 7, '#D8203F'], [-14, -90, 4.6, '#2FA7B8'], [41, -89, 4.6, '#2FA7B8'], [-36, -82, 4, '#D8203F'], [62, -80, 4, '#D8203F']].map(([a, b, r, c]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c}" ${rs(2.6)}/><circle cx="${a - r * 0.3}" cy="${b - r * 0.35}" r="${r * 0.28}" fill="#fff"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
}
function salaoRt() {
  let g = `<rect width="1920" height="1080" fill="#3A0A18"/>`;
  for (let i = 0; i < 12; i++) for (let j = 0; j < 7; j++) g += `<path d="M ${i * 180 + (j % 2) * 90} ${j * 170 - 26} l 26 26 l -26 26 l -26 -26 Z" fill="#5A1428" opacity="0.7"/>`;
  g += capaLuz(1010, 190, 620, '#FF8A2A', 0.75) + capaLuz(1800, 190, 520, '#FF8A2A', 0.6) + capaLuz(470, 420, 760, '#D8203F', 0.5);
  return g;
}
const tochaRt = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M 0 -150 C 34 -96 50 -70 34 -30 Q 0 -8 -34 -30 C -50 -70 -14 -92 0 -150 Z" fill="#FF7A18" ${rs(6)}/><path d="M 2 -100 C 18 -70 24 -52 14 -32 Q 0 -24 -14 -32 C -22 -54 -6 -70 2 -100 Z" fill="#FFE27A"/><path d="M -42 -28 L 42 -28 L 28 8 L -28 8 Z" fill="#9A6A36" ${rs(6)}/><rect x="-13" y="8" width="26" height="130" rx="8" fill="#5A3218" ${rs(6)}/></g>`;
function tituloRt(x, y, w) {
  const sz = (w / measure('JEZABEL', "100px 'Gasoek One'")) * 100, b = `x="${x}" text-anchor="middle" font-family="'Gasoek One'" font-size="${f1(sz)}"`;
  const sf = (w * 0.8 / measure('A SENTENÇA FINAL', "100px 'Gasoek One'")) * 100, yf = y + sf * 1.62;
  return `<g filter="drop-shadow(0 16px 18px rgba(0,0,0,0.6))"><text ${b} y="${y + 14}" fill="${RT.ink}" stroke="${RT.ink}" stroke-width="36" stroke-linejoin="round">JEZABEL</text><text ${b} y="${y}" fill="url(#rtTit)" stroke="${RT.ink}" stroke-width="32" stroke-linejoin="round" paint-order="stroke fill">JEZABEL</text>` +
    `<path d="M ${x - w * 0.48} ${f1(yf - sf * 1.02)} L ${x + w * 0.48} ${f1(yf - sf * 1.1)} L ${x + w * 0.465} ${f1(yf + sf * 0.36)} L ${x - w * 0.465} ${f1(yf + sf * 0.42)} Z" fill="#C2182F" ${rs(9)}/><text x="${x}" y="${f1(yf)}" text-anchor="middle" font-family="'Gasoek One'" font-size="${f1(sf)}" fill="#fff">A SENTENÇA FINAL</text></g>`;
}
// cão no escuro, de frente: só a silhueta, os olhos acesos e os dentes (1 Reis 21:23)
const caoRt = (x, y, k, esp = 1) => `<g transform="translate(${x} ${y}) scale(${k * esp} ${k})"><path d="M -190 330 C -180 230 -150 150 -112 96 L -134 82 L -108 62 L -124 38 L -96 22 C -98 0 -96 -18 -90 -34 C -104 -66 -112 -100 -98 -122 C -74 -114 -50 -92 -38 -72 Q 0 -86 38 -72 C 50 -92 78 -118 104 -112 C 114 -92 104 -62 90 -34 C 96 -18 98 0 96 22 L 124 38 L 108 62 L 134 82 L 112 96 C 150 150 180 230 190 330 Z" fill="#140A10" stroke="#A8402A" stroke-width="6" stroke-linejoin="round"/>` +
  `<path d="M -86 -92 Q -66 -84 -54 -66 L -78 -50 Q -90 -72 -86 -92 Z M 88 -88 Q 66 -84 54 -66 L 78 -50 Q 92 -70 88 -88 Z" fill="#3A1820"/><path d="M -30 -10 Q 0 -22 30 -10 L 52 62 Q 56 96 34 98 L -34 98 Q -56 96 -52 62 Z" fill="#34202A"/><path d="M -34 84 L 34 84 L 26 132 Q 0 148 -26 132 Z" fill="#7A1420"/><path d="M -20 138 Q 0 108 20 138 Q 0 150 -20 138 Z" fill="#D8485E"/>` +
  `<path d="M -50 74 Q -30 92 0 74 Q 30 92 50 74 L 46 88 L 38 114 L 28 88 L 18 100 L 9 86 L 0 96 L -9 86 L -18 100 L -28 88 L -38 114 L -46 88 Z" fill="#FFF6E4"/><path d="M -30 130 l 7 -20 l 8 18 Z M 30 130 l -7 -20 l -8 18 Z" fill="#FFF6E4"/><path d="M -28 34 Q 0 20 28 34 Q 24 56 0 62 Q -24 56 -28 34 Z" fill="#050204"/><path d="M -14 36 Q -4 30 6 33" stroke="#8A7A86" stroke-width="5" stroke-linecap="round" fill="none"/>` +
  `<path d="M -80 -34 Q -46 -34 -26 -4 Q -60 6 -80 -34 Z M 80 -34 Q 46 -34 26 -4 Q 60 6 80 -34 Z" fill="#FFD23A"/><circle cx="-48" cy="-16" r="6" fill="#3A0A08"/><circle cx="48" cy="-16" r="6" fill="#3A0A08"/></g>`;
const caesRt = () => capaLuz(1330, 1000, 520, '#FF5A1A', 0.55, 1.3, 0.7) + caoRt(1125, 905, 1.12) + caoRt(1470, 935, 1.0, -1);
const miniaturaJ = (caes = true) => RT_DEFS + salaoRt() + tochaRt(1010, caes ? 170 : 200, caes ? 0.9 : 1.05) + tochaRt(1800, caes ? 170 : 200, caes ? 0.9 : 1.05) + capaVinheta(0.55, '45%', '45%', '78%') + (caes ? caesRt() : '') + retratoJezabel(480, 490, 3.5) + tituloRt(1395, caes ? 530 : 640, 950);
