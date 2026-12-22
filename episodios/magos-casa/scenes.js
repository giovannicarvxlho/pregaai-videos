// A visita dos magos não é como você imagina (Lucas 2:7-8; Mateus 2:1-16). Curto vertical de Natal, no padrão do
// boneco articulado (boneco-lib.js) dos curtos herodes-dois-anos e salmo-22-novo. Personagens e peças copiados do
// herodes-dois-anos (os magos de turbante, Herodes de coroa, a sala do palácio, a casa de Belém, a estrela) e do
// stories-2027-constancia (o celular com o plano e o cartão final). Peça nova só aqui: o presépio, os bichos, os
// sacerdotes e mestres da lei, a sala de hoje com o presépio montado.
// Regras: uma ideia por plano, mãos sem dedos, braço sem atravessar o ombro, câmera com zoom em todo plano, cenas de
// 1 a 4 s no vídeo (SPEED 1,25), nada de auréola, anjo com asas ou Maria em pose de devoção.

// O gancho padrão (Gasoek 92px) ocupa 8,7% da tela com esta frase; o pedido é no máximo 7%. Só neste episódio, 80px.
document.head.insertAdjacentHTML('beforeend', '<style>.gancho { font-size: 80px; }</style>');

const _CHUNKS = buildChunks(SEGS);
const wtp = (i, word) => { for (const c of _CHUNKS) if (c.seg === i) for (const x of c.words) if (x.w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase() === word.toLowerCase()) return x.t; throw new Error(`palavra não achada: ${i} ${word}`); };
const W_ = (i, w) => wtp(i, w) - 0.12;   // corte dentro da frase: um pouco antes da palavra

// ====================================================================== personagens
const HERODES = { skin: '#E0AC69', hair: '#2A1E18', hairType: 'short', beard: true, robe: '#7A2E3A', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#2383E2', '#BB515E'], shoe: '#3A2424' };
const MAGO = [
  { skin: '#8D5524', hair: '#191919', hairType: 'cloth', cloth: '#E4B750', band: '#9C6B1E', beard: true, robe: '#2E6B5E', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' },
  { skin: '#E0AC69', hair: '#5A3A28', hairType: 'cloth', cloth: '#F3EFE8', band: '#6B3A7A', beard: true, beardLen: 18, robe: '#6B3A7A', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' },
  { skin: '#A86B3C', hair: '#292726', hairType: 'cloth', cloth: '#2E6B5E', band: '#E4B750', beard: false, robe: '#A2653F', sash: '#2E6B5E', trim: '#E4B750', shoe: '#3A2A22' },
];
// a cena de Natal de sempre: os três "reis" de coroa (a tradição, não o texto)
const REI_TRAD = MAGO.map((m) => ({ ...m, hairType: 'short', crown: true, gems: ['#BB515E', '#2383E2'] }));
const MARIA = { skin: '#C68B59', hair: '#3A2A20', hairType: 'cloth', cloth: '#4F7FAF', band: '#3D6690', robe: '#E9E1D8', sash: '#4F7FAF', shoe: '#5A3A22' };
const JOSE = { skin: '#B97A4A', hair: '#2F2622', hairType: 'cloth', cloth: '#C9BBAE', band: '#8A6A4D', beard: true, robe: '#8A6A4D', sash: '#5E4A36', shoe: '#4A3222' };
const MENINO = { skin: '#D6A27A', hair: '#3A2A20', hairType: 'short', robe: '#F1E9DC', sash: '#B79B72', shoe: '#5A3A22' };
const PASTOR = (i) => ({ skin: ['#A86B3C', '#C68B59'][i % 2], hair: '#2F2622', hairType: 'cloth', cloth: ['#E2D8CF', '#C9BBAE'][i % 2], band: '#7B7471', beard: i === 0, robe: ['#8A7A62', '#6E5A44'][i % 2], sash: '#5E4A36', shoe: '#4A3222' });
const SOLDADO = (i) => ({ skin: ['#B37B50', '#C98E5E'][i % 2], hair: '#2A1D16', hairType: null, beard: i === 1, helmet: true, faceDy: 10, robe: '#5E6B4C', costume: 'guerreiro', cloak: '#8C2F2F', sleeve: '#4E5A40', trim: '#C9A45A', browW: 11, shoe: '#4A3222' });
// chefes dos sacerdotes (manto claro e faixa azul) e mestres da lei (manto escuro, com o rolo)
const SACERDOTE = (i) => ({ skin: ['#C98E5E', '#A86B3C'][i % 2], hair: '#D1C6BF', hairType: 'cloth', cloth: '#F3EFE8', band: '#3D6690', beard: true, beardLen: 22, robe: '#E9E1D8', sash: '#3D6690', trim: '#3D6690', shoe: '#4A3222' });
const ESCRIBA = (i) => ({ skin: ['#B97A4A', '#D6A27A', '#A86B3C'][i % 3], hair: '#2F2622', hairType: 'cloth', cloth: ['#5E4A6E', '#4A5E6E', '#6E5A44'][i % 3], band: '#2A2238', beard: i !== 1, robe: ['#3E3550', '#34485A', '#5A4632'][i % 3], sash: '#C9A45A', shoe: '#3A2A22' });
// hoje
const MAE = { skin: '#C68B59', hair: '#2A1E18', hairType: 'jez', robe: '#B5484E', costume: 'moderno', tee: '#F1E9DC', jeans: '#2E3A52', shoe: '#3A2A22' };
const FILHO = { skin: '#C68B59', hair: '#2A1E18', hairType: 'short', robe: '#2E6B9E', costume: 'moderno', tee: '#F3D36B', jeans: '#3A4660', shoe: '#2A2A2A' };

// ====================================================================== peças (do herodes-dois-anos)
function estrela(x, y, s, t, o = {}) {
  const tw = 1 + 0.08 * Math.sin(t * 6.3) + 0.05 * Math.sin(t * 11.1), r = 46 * s * tw, r2 = 18 * s * tw;
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(260 * s * (o.halo || 1))}" fill="url(#jzGlowW)" opacity="${r3(o.glow ?? 0.85)}"/>`;
  g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(120 * s)}" fill="url(#jzGlow)" opacity="0.7"/>`;
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8 - Math.PI / 2, rr = i % 4 === 0 ? r * 1.9 : i % 2 === 0 ? r * 1.05 : r2; pts.push(`${f1(x + rr * Math.cos(a))} ${f1(y + rr * Math.sin(a))}`); }
  return g + `<path d="M ${pts.join(' L ')} Z" fill="#FFF7DA" ${stk(4 * s)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(12 * s)}" fill="#FFFFFF"/>`;
}
function bebe(x, y, s = 1, rot = 0) {
  let g = `<ellipse cx="-8" cy="4" rx="58" ry="26" fill="#F6F1E8" ${stk(5)}/>`;
  for (let i = 0; i < 3; i++) g += `<path d="M ${-46 + i * 26} -18 Q ${-38 + i * 26} 4 ${-46 + i * 26} 26" fill="none" stroke="#C9C2B6" stroke-width="4"/>`;
  g += `<circle cx="52" cy="-2" r="22" fill="#D6A27A" ${stk(5)}/><path d="M 32 -16 Q 52 -36 72 -12" fill="#F6F1E8" ${stk(4)}/><circle cx="58" cy="-2" r="2.6" fill="${C.d1}"/>`;
  return G(x, y, s, g, rot);
}
function manjedoura(x, base, s = 1, comBebe = true) {
  const wood = '#8A6440', woodDk = '#6B4A33';
  let g = `<ellipse cx="0" cy="4" rx="190" ry="16" fill="#000" opacity="0.18"/>`;
  [[-130, -1], [130, 1]].forEach(([lx, d]) => {
    g += `<line x1="${lx - 40 * d}" y1="0" x2="${lx + 30 * d}" y2="-120" ${stk(26)}/><line x1="${lx - 40 * d}" y1="0" x2="${lx + 30 * d}" y2="-120" stroke="${woodDk}" stroke-width="15" stroke-linecap="round"/>`;
    g += `<line x1="${lx + 40 * d}" y1="0" x2="${lx - 30 * d}" y2="-120" ${stk(26)}/><line x1="${lx + 40 * d}" y1="0" x2="${lx - 30 * d}" y2="-120" stroke="${wood}" stroke-width="15" stroke-linecap="round"/>`;
  });
  g += `<path d="M -190 -190 L 190 -190 L 150 -100 L -150 -100 Z" fill="${wood}" ${stk(6)}/><line x1="-176" y1="-160" x2="176" y2="-160" stroke="${woodDk}" stroke-width="5"/><line x1="-162" y1="-130" x2="162" y2="-130" stroke="${woodDk}" stroke-width="5"/>`;
  const r = rng(77);
  for (let i = 0; i < 22; i++) { const px = -170 + i * 16 + r() * 8, a = -0.6 + r() * 1.2; g += `<line x1="${f1(px)}" y1="-188" x2="${f1(px + 30 * Math.sin(a))}" y2="${f1(-188 - 26 * Math.cos(a))}" stroke="#D9B45A" stroke-width="5" stroke-linecap="round"/>`; }
  g += `<path d="M -186 -190 Q 0 -214 186 -190 Z" fill="#E7C66E" ${stk(5)}/>`;
  if (comBebe) g += bebe(0, -212, 1.05);
  return G(x, base, s, g);
}
function bau(x, y, s, abre = 0) {
  const tampa = abre > 0.01 ? `<g transform="translate(-64 -66) rotate(${f1(-70 * abre)})"><path d="M 0 0 Q 64 -54 128 0 Z" fill="url(#jzGold)" ${stk(5)}/></g>` : `<path d="M -64 -66 Q 0 -120 64 -66 Z" fill="url(#jzGold)" ${stk(5)}/>`;
  const brilho = abre > 0.01 ? `<circle cx="0" cy="-80" r="${f1(90 * abre)}" fill="url(#jzGlow)" opacity="${r3(0.8 * abre)}"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${-36 + i * 24}" cy="-72" r="13" fill="#FBE38E" ${stk(3)}/>`).join('') : '';
  return G(x, y, s, `<rect x="-60" y="-70" width="120" height="70" rx="8" fill="#8A5A2E" ${stk(5)}/>` + brilho + tampa + `<rect x="-10" y="-52" width="20" height="24" rx="4" fill="#FBE38E" ${stk(3)}/>`);
}
function pote(x, y, s, cor, t = 0, fumaca = 0) {
  let g = `<path d="M -34 0 C -50 -60 -30 -86 -18 -92 L 18 -92 C 30 -86 50 -60 34 0 Z" fill="${cor}" ${stk(5)}/><rect x="-22" y="-106" width="44" height="16" rx="6" fill="#E4B750" ${stk(4)}/>`;
  if (fumaca) for (let i = 0; i < 3; i++) { const p = (t * 0.4 + i / 3) % 1; g += `<circle cx="${f1(Math.sin(p * 7 + i) * 16)}" cy="${f1(-120 - p * 140)}" r="${f1(10 + p * 16)}" fill="#EDE8E1" opacity="${r3(fumaca * (1 - p) * 0.8)}"/>`; }
  return G(x, y, s, g);
}
const PRESENTE = [(x, y) => bau(x, y + 30, 0.62), (x, y) => pote(x, y + 34, 0.62, '#CDBBA6'), (x, y) => pote(x, y + 34, 0.6, '#8A5A6E')];
function tocha(x, y, t, i = 0) {
  const fl = 1 + 0.12 * Math.sin(t * 13 + i * 2) + 0.06 * Math.sin(t * 29 + i);
  return `<circle cx="${x}" cy="${y - 60}" r="${f1(260 * fl)}" fill="url(#jzGlow)" opacity="0.55"/><rect x="${x - 12}" y="${y - 30}" width="24" height="120" rx="8" fill="#5A3A22" ${stk(5)}/><path d="M ${x - 30} ${y - 30} L ${x + 30} ${y - 30} L ${x + 20} ${y - 6} L ${x - 20} ${y - 6} Z" fill="#8A6642" ${stk(5)}/>` +
    flame(x, y - 34, 24 * fl, 70 * fl, '#FFB24A') + flame(x, y - 36, 12 * fl, 40 * fl, '#FFF1B0');
}
const lanca = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 150)}" x2="${f1(x)}" y2="${f1(y - 330)}" ${stk(16)}/><line x1="${f1(x)}" y1="${f1(y + 150)}" x2="${f1(x)}" y2="${f1(y - 330)}" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(x)} ${f1(y - 390)} L ${f1(x + 18)} ${f1(y - 330)} L ${f1(x - 18)} ${f1(y - 330)} Z" fill="#C9CCD3" ${stk(5)}/>`;
const cajado = (x, y) => `<path d="M ${f1(x)} ${f1(y + 200)} L ${f1(x)} ${f1(y - 220)} q 0 -50 40 -50 q 40 0 40 40" fill="none" ${stk(14)}/><path d="M ${f1(x)} ${f1(y + 200)} L ${f1(x)} ${f1(y - 220)} q 0 -50 40 -50 q 40 0 40 40" fill="none" stroke="#8A6642" stroke-width="7"/>`;
// rolo de pergaminho na mão (aberto = 0 a 1)
const rolo = (abre = 0) => (x, y) => {
  const w = 30 + 190 * abre;
  return `<g transform="translate(${f1(x)} ${f1(y - 10)})"><rect x="${f1(-w / 2)}" y="-56" width="${f1(w)}" height="112" fill="#F1E3C2" ${stk(5)}/>` +
    (abre > 0.4 ? [0, 1, 2, 3].map((i) => `<line x1="${f1(-w / 2 + 22)}" y1="${-30 + i * 20}" x2="${f1(w / 2 - 22 - (i % 2) * 30)}" y2="${-30 + i * 20}" stroke="#A89878" stroke-width="5" stroke-linecap="round"/>`).join('') : '') +
    `<rect x="${f1(-w / 2 - 14)}" y="-70" width="28" height="140" rx="12" fill="#B98B5E" ${stk(5)}/><rect x="${f1(w / 2 - 14)}" y="-70" width="28" height="140" rx="12" fill="#B98B5E" ${stk(5)}/></g>`;
};
function ceuNoite(t, o = {}) {
  return `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyNight)"/>` + stars(t, o.n || 70, o.seed || 11, o.yMax || 1100, 0.9);
}
function casaFora(x, base, s, luz = 1, o = {}) {
  let g = `<circle cx="0" cy="-160" r="520" fill="url(#jzGlow)" opacity="${r3(0.45 * luz)}"/>`;
  g += `<rect x="-260" y="-300" width="520" height="300" fill="#C9AE8C" ${stk(7)}/><rect x="120" y="-297" width="137" height="294" fill="#A88E6E"/>`;
  g += `<rect x="-282" y="-322" width="564" height="32" rx="8" fill="#8A6A4D" ${stk(6)}/><rect x="-200" y="-372" width="120" height="50" fill="#C9AE8C" ${stk(6)}/>`;
  g += `<path d="M -60 0 L -60 -150 C -60 -200 60 -200 60 -150 L 60 0 Z" fill="${luz > 0.5 ? '#FFE3A3' : '#2A2018'}" ${stk(6)}/>`;
  if (o.dentro) g += `<clipPath id="mcPorta"><path d="M -54 -4 L -54 -150 C -54 -194 54 -194 54 -150 L 54 -4 Z"/></clipPath><g clip-path="url(#mcPorta)">${o.dentro}</g>`;
  g += [-200, 150].map((dx) => `<rect x="${dx}" y="-240" width="60" height="70" rx="8" fill="${luz > 0.5 ? '#FFD27A' : '#2A2018'}" ${stk(5)}/>`).join('');
  return G(x, base, s, g);
}
function casaDentro(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#D9C2A0"/>`;
  for (let i = 0; i < 26; i++) { const r = rng(i * 7 + 3); s += `<path d="M ${f1(r() * 1100)} ${f1(80 + r() * 1000)} q 14 -6 28 0" fill="none" stroke="#B89A74" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`; }
  s += `<rect x="-300" y="1140" width="1700" height="900" fill="#B08C66"/><line x1="-300" y1="1140" x2="1400" y2="1140" ${stk(7)}/>`;
  s += `<path d="M 140 1180 L 940 1180 L 1040 1500 L 40 1500 Z" fill="#8E3A3A" ${stk(6)}/><path d="M 180 1210 L 900 1210 L 980 1460 L 100 1460 Z" fill="none" stroke="#E4B750" stroke-width="7"/>`;
  const jx = o.janX ?? 720, id = 'mcJan' + (UID++);
  s += `<rect x="${jx}" y="300" width="230" height="270" rx="16" fill="#1E2034" ${stk(8)}/>`;
  s += `<clipPath id="${id}"><rect x="${jx}" y="300" width="230" height="270" rx="16"/></clipPath><g clip-path="url(#${id})">${estrela(jx + 115, 400, 0.42, t, { glow: 0.5 })}</g>`;
  s += `<rect x="${jx - 14}" y="562" width="258" height="26" rx="8" fill="#8A6A4D" ${stk(6)}/>`;
  return s;
}
function salaHerodes(t) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#3A1B22"/>`;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 9; c++) { const x = c * 150 - (r % 2) * 75 - 40, y = 220 + r * 100; s += `<path d="M ${x} ${y - 20} l 20 20 l -20 20 l -20 -20 Z" fill="#4A2229" opacity="0.8"/>`; }
  s += `<rect x="-300" y="-200" width="1700" height="360" fill="#28111A"/><rect x="-300" y="150" width="1700" height="26" fill="url(#jzGold)" ${stk(4.5)}/>`;
  s += `<path d="M 840 1150 L 840 640 A 130 130 0 0 1 1100 640 L 1100 1150 Z" fill="#120A0E" ${stk(8)}/>`;
  [[60], [1020]].forEach(([x]) => { s += `<rect x="${x - 56}" y="176" width="112" height="980" fill="#6B3A3A" ${stk(7)}/><rect x="${x + 12}" y="179" width="41" height="974" fill="#000" opacity="0.22"/>`; });
  s += tocha(220, 560, t, 0) + tocha(780, 520, t, 1);
  s += `<rect x="-300" y="1150" width="1700" height="900" fill="url(#jzPiso)"/><line x1="-300" y1="1150" x2="1400" y2="1150" ${stk(7)}/>`;
  for (let i = -4; i <= 14; i++) s += `<line x1="${540 + (i - 5) * 150}" y1="1150" x2="${540 + (i - 5) * 520}" y2="2000" stroke="#1A0D12" stroke-width="4" opacity="0.6"/>`;
  s += `<path d="M 380 1176 L 700 1176 L 980 2000 L 100 2000 Z" fill="#7A2E3A" ${stk(6)}/>`;
  return s;
}
const vermelho = (t, op = 1) => `<rect x="-20" y="-20" width="1120" height="1960" fill="#C0302A" opacity="${r3(op * (0.10 + 0.04 * Math.sin(t * 9)))}" style="mix-blend-mode:multiply"/>`;
function deita(o, rot, px, py, kx = 1, ky = 1) {
  const s = o.s || 1, L = fig({ ...o, x: 0, y: 190 * s, noShadow: true });
  const fino = (x) => (x ? `<g transform="scale(${r3(kx)} ${r3(ky)})">${x}</g>` : '');
  const gira = (x) => (x ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${x}</g>` : '');
  return gira(fino(L.tras)) + gira(fino(L.pes)) + gira(fino(L.corpo)) + gira(fino(L.bracoL)) + gira(fino(L.bracoR)) + gira(fino(L.ombros)) + gira(L.cabeca);
}
const kfe = (t, keys, e) => kf(t, keys.map((k, i) => (i ? [k[0], k[1], e] : k)));
const esteira = (x, y, w, cor = '#B79B72') => `<rect x="${f1(x - w / 2)}" y="${f1(y - 8)}" width="${f1(w)}" height="22" rx="10" fill="${cor}" ${stk(5)}/>`;
const coberta = (x, y, w, cor) => `<path d="M ${f1(x - w / 2)} ${f1(y)} Q ${f1(x - w / 2)} ${f1(y - 70)} ${f1(x)} ${f1(y - 74)} Q ${f1(x + w / 2)} ${f1(y - 70)} ${f1(x + w / 2)} ${f1(y)} Z" fill="${cor}" ${stk(5.5)}/>`;
// o aviso de Deus em sonho (Mateus 2:12-13): uma luz que desce do alto, sem figura de anjo
function luzSonho(x, y, t, op) {
  if (op <= 0.01) return '';
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(380 + 20 * Math.sin(t * 3))}" fill="url(#jzGlowW)" opacity="${r3(0.9 * op)}"/>`;
  g += `<path d="M ${f1(x - 70)} -100 L ${f1(x - 260)} ${f1(y + 260)} L ${f1(x + 260)} ${f1(y + 260)} L ${f1(x + 70)} -100 Z" fill="url(#jzBeam)" opacity="${r3(0.7 * op)}"/>`;
  return g + ciscos(t, x - 220, y - 300, 440, 520, 16, 7);
}
function jerusalem(x, base, s, t) {
  let g = muro(-520, -360, 520, 0, MURO_N, 4, 60);
  g += `<rect x="-520" y="-360" width="1040" height="360" fill="none" ${stk(7)}/>`;
  for (let i = 0; i < 13; i++) g += `<rect x="${-520 + i * 82}" y="-392" width="46" height="34" fill="#5A4A52" ${stk(5)}/>`;
  [[-330], [330]].forEach(([tx]) => {
    g += `<rect x="${tx - 90}" y="-560" width="180" height="560" fill="#4E4048" ${stk(7)}/>`;
    for (let i = 0; i < 4; i++) g += `<rect x="${tx - 90 + i * 50}" y="-592" width="30" height="34" fill="#4E4048" ${stk(5)}/>`;
    g += `<rect x="${tx - 18}" y="-470" width="36" height="56" rx="6" fill="#FFD27A" ${stk(4)}/>`;
  });
  g += `<path d="M -110 0 L -110 -200 A 110 110 0 0 1 110 -200 L 110 0 Z" fill="#1A1218" ${stk(7)}/>`;
  g += `<circle cx="0" cy="-160" r="${f1(150 + 8 * Math.sin(t * 9))}" fill="url(#jzGlow)" opacity="0.4"/>`;
  return G(x, base, s, g);
}
function trono(x, base, s) {
  return G(x, base, s, `<path d="M -170 0 L -170 -560 Q -170 -640 -90 -660 L 90 -660 Q 170 -640 170 -560 L 170 0 Z" fill="#8C2F3A" ${stk(8)}/><path d="M -120 -40 L -120 -520 Q -120 -590 -60 -600 L 60 -600 Q 120 -590 120 -520 L 120 -40 Z" fill="#B5484E" ${stk(5)}/>` +
    `<rect x="-210" y="-290" width="420" height="70" rx="14" fill="url(#jzGold)" ${stk(6)}/><circle cx="0" cy="-640" r="34" fill="url(#jzGold)" ${stk(5)}/>`);
}
const chao = (y, cor) => `<rect x="-300" y="${y}" width="1700" height="900" fill="${cor}"/><line x1="-300" y1="${y}" x2="1400" y2="${y}" ${stk(7)}/>`;
// coroa solta (cai da cabeça dos "reis" quando o texto diz que eram magos)
const coroaSolta = (x, y, s, rot, op) => OP(op, G(x, y, s, crownSvg(['#BB515E', '#2383E2'], 0), rot));

// ====================================================================== peças novas
// bichos de lado, olhando para a direita (pés em y 0); come = a cabeça baixa até o cocho (0 a 1)
function bicho(x, base, s, tipo, t, o = {}) {
  const come = o.come || 0, mast = come * Math.sin(t * 7) * 4, fx = o.flip ? -1 : 1;
  const pata = (px, cor) => `<rect x="${px - 13}" y="-80" width="26" height="80" rx="10" fill="${cor}" ${stk(5)}/><rect x="${px - 15}" y="-14" width="30" height="16" rx="6" fill="#3A2A22" ${stk(4)}/>`;
  let g = '';
  if (tipo === 'ovelha') {
    g += [-60, -24, 24, 60].map((px) => pata(px, '#3A3330')).join('');
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; g += `<circle cx="${f1(Math.cos(a) * 70)}" cy="${f1(-110 + Math.sin(a) * 36)}" r="34" fill="#F3EFE8" ${stk(5)}/>`; }
    g += `<ellipse cx="0" cy="-110" rx="78" ry="44" fill="#F3EFE8"/>`;
    g += `<g transform="translate(80 ${f1(-140 + 70 * come)}) rotate(${f1(20 + 40 * come + mast)})"><ellipse cx="22" cy="0" rx="34" ry="26" fill="#3A3330" ${stk(5)}/><ellipse cx="0" cy="-16" rx="16" ry="9" fill="#3A3330" ${stk(4)} transform="rotate(-30)"/><circle cx="30" cy="-8" r="4" fill="#FFF"/></g>`;
  } else {
    const boi = tipo === 'boi', cor = boi ? '#8A5A3A' : '#8E8A86', dk = boi ? '#6B4430' : '#6E6A66';
    const L = boi ? 1.15 : 1;
    g += [-90 * L, -55 * L, 60 * L, 95 * L].map((px, i) => pata(px, i % 2 ? cor : dk)).join('');
    g += `<path d="M ${f1(-120 * L)} -170 Q ${f1(-140 * L)} -110 ${f1(-110 * L)} -70 L ${f1(115 * L)} -70 Q ${f1(140 * L)} -120 ${f1(120 * L)} -175 Q 0 ${boi ? -215 : -200} ${f1(-120 * L)} -170 Z" fill="${cor}" ${stk(6)}/>`;
    g += `<path d="M ${f1(-120 * L)} -150 q -40 20 -34 70" fill="none" ${stk(7)}/>`;
    if (boi) g += `<path d="M -30 -190 q 30 30 70 0" fill="none" stroke="#F3EFE8" stroke-width="16" stroke-linecap="round" opacity="0.7"/>`;
    if (!boi) g += `<path d="M 60 -186 L 130 -190" stroke="#3A3330" stroke-width="12" stroke-linecap="round"/>`;
    const hx = 118 * L, hy = -180 + 80 * come;
    g += `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(30 + 35 * come + mast)})">`;
    if (boi) g += `<path d="M -10 -40 q -30 -30 -16 -54 M 30 -40 q 20 -34 0 -58" fill="none" stroke="#F3EFE8" stroke-width="11" stroke-linecap="round"/><path d="M -10 -40 q -30 -30 -16 -54 M 30 -40 q 20 -34 0 -58" fill="none" ${stk(3)}/>`;
    else g += `<ellipse cx="-4" cy="-62" rx="12" ry="40" fill="${cor}" ${stk(5)} transform="rotate(-18)"/><ellipse cx="18" cy="-62" rx="12" ry="40" fill="${cor}" ${stk(5)} transform="rotate(8)"/>`;
    g += `<path d="M -26 -30 Q 10 -50 40 -20 L ${boi ? 66 : 74} 40 Q ${boi ? 50 : 56} 66 ${boi ? 22 : 30} 60 L -20 20 Z" fill="${cor}" ${stk(6)}/><ellipse cx="${boi ? 48 : 58}" cy="48" rx="${boi ? 24 : 20}" ry="18" fill="${boi ? '#D9A68A' : '#B9B4AE'}" ${stk(4)}/><circle cx="16" cy="-6" r="5" fill="${C.d1}"/></g>`;
  }
  return G(x, base, s, `<g transform="scale(${fx} 1)">${g}</g>`);
}
// estábulo de presépio: telhado de palha e duas traves (largura ~780, pés em y 0)
const estabulo = (cinza = 0) => `<path d="M -390 -510 L 0 -690 L 390 -510 L 360 -480 L 0 -640 L -360 -480 Z" fill="${cinza ? '#8F8A84' : '#B48A4E'}" ${stk(7)}/>` +
  [-310, 310].map((x) => `<line x1="${x}" y1="-500" x2="${x}" y2="0" ${stk(26)}/><line x1="${x}" y1="-500" x2="${x}" y2="0" stroke="${cinza ? '#6E6A66' : '#6B4A33'}" stroke-width="16"/>`).join('');
// o presépio clássico inteiro (estábulo, estrela, José, Maria, manjedoura, boi, burrinho e os três reis de coroa)
function presepio(t, o = {}) {
  let g = o.semEstrela ? '' : estrela(0, -770, 0.62, t, { glow: 0.6 });
  g += estabulo();
  g += bicho(-215, -40, 0.5, 'boi', t, { flip: false }) + bicho(-20, -60, 0.46, 'burro', t, { flip: true });
  for (let i = 0; i < 30; i++) { const r = rng(i * 5 + 1), x = -380 + r() * 760, y = -4 + r() * 30; g += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + 16)}" y2="${f1(y - 10)}" stroke="#C9A45A" stroke-width="4" stroke-linecap="round"/>`; }
  g += fig({ x: -250, y: 0, s: 0.74, c: JOSE, t, face: { look: [0.7, 0.3], curve: 0.6, eyes: 'feliz' }, armL: { to: [-100, -140] }, armR: { to: [100, -150] } }).tudo;
  g += fig({ x: -130, y: 10, s: 0.72, c: MARIA, t, face: { look: [0.8, 0.5], curve: 0.7, blink: piscar(t, 4) }, armR: { to: [100, -150], hand: 'open', front: true } }).tudo;
  g += manjedoura(30, 14, 0.56);
  [[150, -6, 0.7], [250, 6, 0.72], [355, 18, 0.74]].forEach(([x, y, k], i) => {
    g += fig({ x, y, s: k, c: REI_TRAD[i], t, face: { look: [-0.9, 0.35], curve: 0.6, blink: piscar(t, i + 2) }, armL: { to: [-130, -190], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return g;
}
// a sala de hoje: parede, janela de noite, varal de luzinhas, árvore e o chão de madeira
function arvore(x, base, s, t) {
  let g = `<rect x="-20" y="-60" width="40" height="70" fill="#6B4A33" ${stk(5)}/>`;
  [[-200, -60], [-160, -230], [-115, -390]].forEach(([w, y]) => { g += `<path d="M ${w} ${y} L 0 ${y - 260} L ${-w} ${y} Z" fill="#2E6B4E" ${stk(6)}/>`; });
  const cores = ['#FFD27A', '#F07A6E', '#6FB1FC', '#FFF1B0'];
  for (let i = 0; i < 18; i++) { const r = rng(i * 11 + 2), yy = -80 - r() * 520, ww = (yy + 650) * 0.32, xx = (r() * 2 - 1) * ww * 0.8, on = 0.55 + 0.45 * Math.sin(t * 4 + i * 1.7); g += `<circle cx="${f1(xx)}" cy="${f1(yy)}" r="11" fill="${cores[i % 4]}" opacity="${r3(on)}" ${stk(3)}/>`; }
  return G(x, base, s, g);
}
function sala(t, o = {}) {
  const noite = o.noite || 0;
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="${noite ? '#3A3448' : '#E9DCC6'}"/>`;
  s += `<rect x="620" y="260" width="330" height="420" rx="14" fill="#1E2240" ${stk(8)}/>` + `<g opacity="0.9">${stars(t, 12, 5, 660, 0.9).replace(/<g/, '<g')}</g>`.replace(/^/, '') + `<line x1="785" y1="260" x2="785" y2="680" ${stk(7)}/><line x1="620" y1="470" x2="950" y2="470" ${stk(7)}/>`;
  s += `<path d="M -20 180 Q 270 300 540 200 Q 810 300 1100 180" fill="none" stroke="#3A3330" stroke-width="5"/>` + [...Array(12)].map((_, i) => { const x = i * 95 + 20, y = 180 + 90 * Math.sin((i / 11) * Math.PI); return `<circle cx="${x}" cy="${f1(y + (i % 2) * 8)}" r="13" fill="${['#FFD27A', '#F07A6E', '#6FB1FC'][i % 3]}" opacity="${r3(0.6 + 0.4 * Math.sin(t * 5 + i))}" ${stk(3)}/>`; }).join('');
  if (!o.semArvore) s += arvore(150, 1180, 1.0, t);
  s += chao(1170, noite ? '#5A4636' : '#B9946E');
  return s;
}
// o presépio montado em cima de um aparador (miniatura); x, y = o tampo
function presepioMesa(t, x, y, s) {
  let g = `<rect x="-470" y="0" width="940" height="40" rx="10" fill="#8A6440" ${stk(7)}/><rect x="-430" y="40" width="860" height="400" fill="#6B4A33" ${stk(7)}/>`;
  g += `<rect x="-420" y="-26" width="840" height="30" rx="8" fill="#5E7A4A" ${stk(5)}/>`;
  g += G(0, -20, 1, presepio(t, { semEstrela: false }));
  return G(x, y, s, g);
}
// telefone e tela do plano (do stories-2027-constancia)
const UI_INK = '#37352F', UI_MUT = '#9B9A97', UI_SURF = '#F1F1EF', AZUL = C.b500;
const txt = (x, y, s, size, cor, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || 'Geist'}" font-weight="${o.w || 700}" font-size="${size}" fill="${cor}" text-anchor="${o.anchor || 'start'}">${s}</text>`;
function celularGrande(cx, cy, sc, tela, o = {}) {
  const id = 'mcTela' + (UID++);
  let g = `<rect x="14" y="26" width="560" height="1120" rx="70" fill="#000" opacity="0.18"/><rect x="0" y="0" width="560" height="1120" rx="70" fill="#1E1E24" ${stk(8)}/><rect x="20" y="20" width="520" height="1080" rx="52" fill="#FFFFFF"/>`;
  g += `<clipPath id="${id}"><rect x="20" y="20" width="520" height="1080" rx="52"/></clipPath><g clip-path="url(#${id})"><g transform="translate(20 20)">${tela}</g></g>`;
  g += `<rect x="210" y="34" width="140" height="34" rx="17" fill="#1E1E24"/><path d="M 60 40 Q 200 24 500 40" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.12"/>`;
  return `<g transform="translate(${f1(cx - 280 * sc)} ${f1(cy - 560 * sc)}) rotate(${f1(o.rot || 0)} ${f1(280 * sc)} ${f1(560 * sc)}) scale(${r3(sc)})">${g}</g>`;
}
const barraApp = (titulo) => `<rect x="0" y="0" width="520" height="150" fill="#FFFFFF"/><g transform="translate(34 86) scale(0.16)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + txt(104, 126, titulo, 42, UI_INK, { w: 800 }) + `<line x1="0" y1="150" x2="520" y2="150" stroke="#EDECE9" stroke-width="3"/>`;
const avatar = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r3(r / 100)})"><circle r="100" fill="#DCEBFA"/><circle cy="10" r="74" fill="${MAE.skin}"/><path d="M -80 30 C -90 -60 -40 -84 0 -84 C 40 -84 90 -60 80 30 C 70 -20 40 -46 0 -46 C -40 -46 -70 -20 -80 30 Z" fill="${MAE.hair}"/><circle cx="-26" cy="12" r="8" fill="${C.d1}"/><circle cx="26" cy="12" r="8" fill="${C.d1}"/><path d="M -22 42 Q 0 60 22 42" fill="none" stroke="${C.d1}" stroke-width="7" stroke-linecap="round"/></g>`;
function telaPlano(t, t0, o = {}) {
  const abre = clamp(o.abre || 0), caps = o.caps || 0;
  let s = '';
  const dias = [['Dia 1', 'Gênesis 1 a 3'], ['Dia 2', 'Gênesis 4 a 6'], ['Dia 3', 'Gênesis 7 a 9'], ['Dia 4', 'Gênesis 10 a 12'], ['Dia 5', 'Gênesis 13 a 15']];
  dias.forEach(([d, l], i) => {
    const p = EZ.over(prog(t, t0 + 0.2 + i * 0.09, t0 + 0.6 + i * 0.09)), y = 330 + i * 150 + (i > 0 ? 96 * abre : 0), h = 130 + (i === 0 ? 96 * abre : 0);
    if (y > 1100 || p <= 0) return;
    let g = `<rect x="34" y="${f1(y)}" width="452" height="${f1(h)}" rx="18" fill="${i === 0 ? '#EAF3FD' : UI_SURF}" ${i === 0 ? `stroke="${AZUL}" stroke-width="${f1(4 + 3 * abre)}"` : ''}/>`;
    g += txt(64, y + 50, d, 32, i === 0 ? AZUL : UI_MUT, { w: 700 }) + txt(64, y + 104, l, 44, UI_INK, { w: 800 });
    if (i === 0) {
      g += `<g transform="translate(404 ${f1(y + 58)})"><rect x="-52" y="-22" width="104" height="44" rx="22" fill="${AZUL}"/>` + txt(0, 10, 'Hoje', 30, '#FFFFFF', { anchor: 'middle' }) + '</g>';
      for (let k = 0; k < 3; k++) { const q = EZ.over(clamp(caps - k)); if (q > 0) g += `<g transform="translate(${130 + k * 142} ${f1(y + 172)}) scale(${r3(q)})"><rect x="-64" y="-30" width="128" height="60" rx="30" fill="#FFFFFF" stroke="${AZUL}" stroke-width="4"/>` + txt(0, 11, `Cap. ${k + 1}`, 30, AZUL, { anchor: 'middle', w: 800 }) + '</g>'; }
    }
    s += `<g opacity="${r3(Math.min(1, p * 2))}" transform="translate(${f1((1 - p) * 90)} 0)">${g}</g>`;
  });
  s += `<rect x="0" y="0" width="520" height="312" fill="#FFFFFF"/>` + barraApp('Meu plano') + avatar(78, 226, 44) + txt(140, 216, 'Bíblia inteira em 2027', 31, UI_INK, { w: 800 }) + txt(140, 258, '365 dias · 15 min por dia', 28, UI_MUT, { w: 600 });
  s += `<rect x="34" y="290" width="452" height="12" rx="6" fill="${UI_SURF}"/><rect x="34" y="290" width="${f1(452 * 0.02 * E.out(prog(t, t0 + 1.0, t0 + 1.8)))}" height="12" rx="6" fill="${AZUL}"/>`;
  return s;
}

// ====================================================================== cenas
// ------------------------------------------------------------------ 0. "Estrebaria, manjedoura, três reis magos." (gancho)
// O presépio clássico, grande, de noite; o texto do gancho fica no terço de cima (GANCHO, index.html). A câmera
// aproxima devagar e dá um empurrão nos três reis em "três".
function scPresepio(t) {
  const tT = wtp(0, 'três');
  let s = ceuNoite(t, { n: 60, seed: 5 }) + `<circle cx="540" cy="1000" r="${f1(620 + 30 * Math.sin(t * 2))}" fill="url(#jzGlow)" opacity="0.5"/>`;
  s += hills(1150, 40, 0.004, 3, '#2A2436', 0) + chao(1270, '#4A3828');
  s += G(540, 1290, 0.97, presepio(t, { semEstrela: true })) + estrela(540, 610, 0.45, t, { glow: 0.5 });   // a estrela fica abaixo do texto do gancho
  const z = kfe(t, [[0, 1.0], [tT - 0.1, 1.04], [tT + 0.2, 1.16], [at(1), 1.19]], EZ.over);
  return out(cam(s, kf(t, [[tT - 0.1, 540], [tT + 0.2, 700]]), 1000, z), { vig: 0.9 });
}

// ------------------------------------------------------------------ 1. "A Bíblia não conta essa cena desse jeito."
// A Bíblia aberta em cima da mesa, de perto; em "desse jeito", uma página vira. A câmera aproxima.
function scBiblia(t) {
  const T0 = at(1), tJ = wtp(1, 'desse');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#3A3448"/><circle cx="540" cy="760" r="760" fill="url(#jzGlow)" opacity="0.45"/>`;
  s += `<rect x="-300" y="1000" width="1700" height="1000" fill="#8A6440"/><line x1="-300" y1="1000" x2="1400" y2="1000" ${stk(7)}/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M ${-200 + i * 380} ${1120 + (i % 2) * 120} q 140 -22 300 0" fill="none" stroke="#6B4A33" stroke-width="6" stroke-linecap="round"/>`;
  const folha = prog(t, tJ - 0.1, tJ + 0.5);
  s += `<g transform="translate(540 820) scale(3.2)">${bibliaMao(1, folha)(10, 50)}</g>`;
  s += `<path d="M 420 640 L 420 1000" stroke="#B5484E" stroke-width="16" stroke-linecap="round"/>`;
  return out(cam(s, 540, 860, kf(t, [[T0, 1.0], [at(2), 1.22]], E.inOut)), { vig: 1.0 });
}
const bibliaMao = (aberta = 0, folha = 0) => (x, y) => {
  if (!aberta) return `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-62" y="-86" width="124" height="172" rx="10" fill="#5A2A2A" ${stk(5)}/><path d="M 0 -50 L 0 40 M -30 -18 L 30 -18" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/></g>`;
  let g = `<g transform="translate(${f1(x - 10)} ${f1(y - 50)})"><path d="M -150 -70 Q -76 -90 0 -66 Q 76 -90 150 -70 L 150 60 Q 76 40 0 64 Q -76 40 -150 60 Z" fill="#5A2A2A" ${stk(5)}/>`;
  g += `<path d="M -140 -64 Q -70 -82 0 -60 L 0 56 Q -70 34 -140 52 Z" fill="#FBF7EE" ${stk(4)}/><path d="M 140 -64 Q 70 -82 0 -60 L 0 56 Q 70 34 140 52 Z" fill="#FBF7EE" ${stk(4)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-120" y1="${-40 + i * 18}" x2="-20" y2="${-34 + i * 18}" stroke="#C9C2B6" stroke-width="4"/><line x1="20" y1="${-34 + i * 18}" x2="120" y2="${-40 + i * 18}" stroke="#C9C2B6" stroke-width="4"/>`;
  if (folha > 0 && folha < 1) { const k = Math.cos(folha * Math.PI); g += `<path d="M 0 -60 Q ${f1(70 * k)} ${f1(-80 + 10 * Math.abs(k) - 30 * (1 - Math.abs(k)))} ${f1(140 * k)} ${f1(-64 - 26 * (1 - Math.abs(k)))} L ${f1(140 * k)} ${f1(52 - 26 * (1 - Math.abs(k)))} Q ${f1(70 * k)} 34 0 56 Z" fill="#FFFFFF" ${stk(4)}/>`; }
  return g + '</g>';
};

// ------------------------------------------------------------------ 2. "Todo Natal a gente vê ela montada no presépio."
// A sala de hoje, com a árvore e o presépio montado no aparador; mãe e filho olham. A câmera vai até o presépio.
function scSala(t) {
  const T0 = at(2), T1 = at(3), tP = wtp(2, 'presépio');
  let s = sala(t);
  s += presepioMesa(t, 640, 1010, 0.42);
  s += fig({ x: 300, y: 1260, s: 0.95, c: MAE, t, face: { look: [0.9, 0.2], curve: 0.6, blink: piscar(t, 1) }, armR: { to: [110, -150] }, armL: { to: [-100, -150] } }).tudo;
  s += fig({ x: 440, y: 1270, s: 0.72, c: FILHO, t, face: { look: [0.9, 0.0], curve: 0.5, wide: 0.2, blink: piscar(t, 3) }, armR: { to: [lerp(110, 170, E.out(prog(t, tP - 0.3, tP + 0.2))), lerp(-150, -250, E.out(prog(t, tP - 0.3, tP + 0.2)))], hand: 'open', front: true } }).tudo;
  return out(cam(s, kf(t, [[T0, 540], [T1, 640]], E.inOut), kf(t, [[T0, 960], [T1, 900]], E.inOut), kf(t, [[T0, 1.0], [tP, 1.12], [T1, 1.3]], E.inOut)), { vig: 0.7 });
}

// ------------------------------------------------------------------ 3a. "Mas, se você ler Mateus devagar,"
// A mãe, na sala, lê a Bíblia aberta nas mãos; em "devagar", ela vira a página com calma. Aproxima no rosto.
const T_VISITA = W_(3, 'a');
function scLeitura(t) {
  const T0 = at(3), tD = wtp(3, 'devagar');
  let s = sala(t, { semArvore: true }) + arvore(900, 1180, 0.9, t);
  s += `<rect x="60" y="960" width="560" height="200" rx="40" fill="#5A7A8E" ${stk(8)}/><rect x="30" y="1080" width="620" height="190" rx="36" fill="#6E90A4" ${stk(8)}/>`;
  const folha = prog(t, tD, tD + 0.8);
  s += fig({ x: 340, y: 1300, s: 1.05, c: MAE, t, bob: Math.sin(t * 2) * 2, face: { look: [0.2, 0.9], lid: 0.3, curve: 0.3, blink: piscar(t, 2) },
    armR: { to: [40, -240], hand: 'open', front: true, prop: bibliaMao(1, folha) }, armL: { to: [-60, -230], hand: 'open', front: true } }).tudo;
  return out(cam(s, kf(t, [[T0, 420], [T_VISITA, 360]]), kf(t, [[T0, 980], [T_VISITA, 900]]), kf(t, [[T0, 1.0], [T_VISITA, 1.28]], E.inOut)), { vig: 0.8 });
}

// ------------------------------------------------------------------ 3b. "a visita dos magos não é como você imagina."
// O presépio da sala, de perto: a câmera passa pelos três reis de coroa e, em "imagina", afasta de uma vez.
const T_PRIMEIRO = wtp(4, 'primeiro') - 0.06;   // a cena nova entra no mesmo quadro em que a legenda "Primeiro" aparece (t0 do bloco)
function scPresepioPerto(t) {
  const T0 = T_VISITA, tI = wtp(3, 'imagina');
  let s = sala(t, { semArvore: true }) + arvore(80, 1180, 1.1, t);
  s += presepioMesa(t, 540, 1240, 0.95);
  const z = kfe(t, [[T0, 1.75], [tI - 0.2, 1.9], [tI + 0.25, 1.32], [T_PRIMEIRO, 1.3]], EZ.over);
  return out(cam(s, kf(t, [[T0, 680], [tI - 0.2, 780], [tI + 0.25, 600]]), kf(t, [[T0, 920], [tI + 0.25, 980]]), z), { vig: 1.0 });
}

// ------------------------------------------------------------------ 4. "Primeiro, a Bíblia não fala em estrebaria."
// A estrebaria vazia, de noite; em "estrebaria", ela perde a cor (o texto não diz isso). A câmera afasta.
function scEstrebaria(t) {
  const T0 = T_PRIMEIRO, T1 = at(5), tE = wtp(4, 'estrebaria'), tN = wtp(4, 'não');
  const cz = E.inOut(prog(t, tE - 0.1, tE + 0.5));
  let s = ceuNoite(t, { n: 50, seed: 7 }) + hills(1100, 40, 0.004, 9, '#2A2436', 0) + chao(1240, '#4A3828');
  let e = estabulo() + bicho(-150, -10, 0.55, 'boi', t) + bicho(160, 0, 0.5, 'burro', t, { flip: true }) + manjedoura(0, 20, 0.6, false);
  for (let i = 0; i < 30; i++) { const r = rng(i * 5 + 1), x = -380 + r() * 760, y = -4 + r() * 30; e += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + 16)}" y2="${f1(y - 10)}" stroke="#C9A45A" stroke-width="4" stroke-linecap="round"/>`; }
  s += G(540, 1250, 1.15, e);
  s += `<rect x="-20" y="-20" width="1120" height="1960" fill="#2A2832" opacity="${r3(0.55 * cz)}" style="mix-blend-mode:saturation"/><rect x="-20" y="-20" width="1120" height="1960" fill="#14131E" opacity="${r3(0.35 * cz)}"/>`;
  const z = kfe(t, [[T0, 1.25], [tN, 1.12], [tE + 0.3, 1.0], [T1, 0.98]], E.inOut);
  return out(cam(s, 540, 960, z, ...tremor(t, tN, 5, 0.25)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 5a. "Lucas diz que Maria colocou o bebê numa manjedoura,"
// Um cômodo simples à luz da lamparina: Maria se inclina e deita o bebê na manjedoura; José ao lado.
const T_PORQUE = W_(5, 'porque');
function scColocou(t) {
  const T0 = at(5), tC = wtp(5, 'colocou') - 0.2, desce = E.inOut(prog(t, tC, tC + 1.1));
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#4A3A2E"/><circle cx="540" cy="900" r="${f1(640 + 20 * Math.sin(t * 3))}" fill="url(#jzGlow)" opacity="0.55"/>`;
  s += chao(1180, '#5E4632') + lamparina(860, 1120, 1.1, t);
  s += fig({ x: 220, y: 1240, s: 1.02, c: JOSE, t, face: { look: [0.9, 0.5], curve: 0.6, blink: piscar(t, 1) }, armL: { to: [-100, -150] }, armR: { to: [100, -150] } }).tudo;
  s += manjedoura(600, 1250, 0.8, false);
  s += fig({ x: 420, y: 1240, s: 1.05, c: MARIA, t, lean: 10 * desce, tilt: 6 * desce, face: { look: [0.8, lerp(0.4, 0.9, desce)], curve: 0.7, blink: piscar(t, 4) },
    armR: { to: [lerp(80, 170, desce), lerp(-200, -110, desce)], hand: 'open', front: true }, armL: { to: [lerp(-20, 120, desce), lerp(-170, -110, desce)], front: true } }).tudo;
  s += bebe(lerp(450, 600, desce), lerp(1010, 1082, desce), lerp(1.1, 0.84, desce), lerp(-10, 0, desce));
  return out(cam(s, kf(t, [[T0, 460], [T_PORQUE, 560]]), kf(t, [[T0, 980], [T_PORQUE, 1000]]), kf(t, [[T0, 1.0], [T_PORQUE, 1.2]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 5b. "porque não havia lugar pra eles na hospedaria."
// De noite, a hospedaria cheia (as janelas com gente); José e Maria do lado de fora. A câmera afasta.
function scHospedaria(t) {
  const T0 = T_PORQUE, T1 = at(6), tL = wtp(5, 'lugar');
  let s = ceuNoite(t, { n: 60, seed: 19 }) + hills(1080, 40, 0.004, 4, '#2A2436', 0);
  let g = `<rect x="-330" y="-520" width="660" height="520" fill="#B89A74" ${stk(7)}/><rect x="-350" y="-544" width="700" height="34" rx="8" fill="#7A5A40" ${stk(6)}/>`;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const x = -250 + c * 190, y = -460 + r * 200;
    if (r === 1 && c === 1) continue;
    g += `<rect x="${x}" y="${y}" width="120" height="120" rx="10" fill="#FFD27A" ${stk(5)}/>`;
    for (let k = 0; k < 2; k++) g += `<circle cx="${x + 36 + k * 50}" cy="${y + 66 + (k % 2) * 6}" r="22" fill="#5A4030"/><rect x="${x + 16 + k * 50}" y="${y + 86}" width="40" height="40" rx="16" fill="#5A4030"/>`;
  }
  g += `<path d="M -60 0 L -60 -170 C -60 -220 60 -220 60 -170 L 60 0 Z" fill="#FFE3A3" ${stk(6)}/><circle cx="0" cy="-130" r="24" fill="#5A4030"/><rect x="-26" y="-108" width="52" height="108" rx="20" fill="#5A4030"/>`;
  s += `<circle cx="680" cy="900" r="520" fill="url(#jzGlow)" opacity="0.4"/>` + G(700, 1170, 1.0, g) + chao(1160, '#3A3040');
  const nega = t > tL - 0.1 ? Math.sin((t - tL) * 9) * 6 * (1 - prog(t, tL, tL + 0.9)) : 0;
  s += fig({ x: 190, y: 1300, s: 0.95, c: MARIA, t, face: { look: [0.9, -0.1], curve: -0.1, brow: [[0, 0.5], [0, 0.5]], blink: piscar(t, 2) }, armR: { to: [60, -170], front: true }, armL: { to: [-20, -170], front: true } }).tudo;
  s += fig({ x: 420, y: 1290, s: 1.0, c: JOSE, t, tilt: nega, face: { look: [-0.3, 0], curve: -0.3, brow: [[0, 0.6], [0, 0.6]], blink: piscar(t, 5) }, armR: { to: [130, -170], hand: 'open' }, armL: { to: [-130, -170], hand: 'open' } }).tudo;
  return out(cam(s, kf(t, [[T0, 470], [T1, 560]]), kf(t, [[T0, 1050], [T1, 980]]), kf(t, [[T0, 1.25], [T1, 1.0]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 6. "Manjedoura é o cocho onde os animais comem."
// O cocho de perto, sem o bebê: uma ovelha e o burrinho comem a palha. A câmera aproxima.
function scCocho(t) {
  const T0 = at(6), T1 = at(7), tA = wtp(6, 'animais');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#5A4636"/><circle cx="540" cy="880" r="640" fill="url(#jzGlow)" opacity="0.35"/>` + chao(1200, '#6E5640');
  const come = E.inOut(prog(t, tA - 0.4, tA + 0.2));
  s += bicho(860, 1215, 0.95, 'burro', t, { flip: true, come });
  s += manjedoura(540, 1230, 1.1, false);
  s += bicho(250, 1225, 0.95, 'ovelha', t, { come });
  return out(cam(s, 540, kf(t, [[T0, 1000], [T1, 1040]]), kf(t, [[T0, 1.0], [T1, 1.22]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 7a. "Mas o texto não descreve o lugar,"
// A Bíblia aberta, de cima: a câmera percorre as linhas e uma delas acende em azul (Lucas 2:7).
const T_NEM = W_(7, 'nem');
function scTexto(t) {
  const T0 = at(7), tT = wtp(7, 'texto');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#8A6440"/>`;
  s += `<g transform="translate(540 900) scale(4.6)">${bibliaMao(1, 0)(10, 50)}</g>`;
  const hl = E.out(prog(t, tT, tT + 0.4));
  s += `<rect x="180" y="${f1(780)}" width="${f1(300 * hl)}" height="34" rx="10" fill="${C.b500}" opacity="0.45"/>`;
  return out(cam(s, kf(t, [[T0, 380], [T_NEM, 640]], E.inOut), kf(t, [[T0, 760], [T_NEM, 900]], E.inOut), kf(t, [[T0, 1.6], [T_NEM, 1.25]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 7b. "nem fala de boi ou de burrinho."
// A manjedoura com o boi e o burrinho; em "boi", o boi some; em "burrinho", o burrinho some.
function scBoiBurro(t) {
  const T0 = T_NEM, T1 = at(8), tB = wtp(7, 'boi'), tU = wtp(7, 'burrinho');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#4A3A2E"/><circle cx="540" cy="900" r="620" fill="url(#jzGlow)" opacity="0.45"/>` + chao(1200, '#5E4632');
  const sb = 1 - 0.85 * E.inOut(prog(t, tB, tB + 0.35)), su = 1 - 0.85 * E.inOut(prog(t, tU, tU + 0.35));
  s += OP(sb, bicho(260, 1215, 0.95, 'boi', t));
  s += OP(su, bicho(820, 1215, 0.9, 'burro', t, { flip: true }));
  s += manjedoura(540, 1240, 0.95, true);
  return out(cam(s, 540, 1020, kfe(t, [[T0, 1.05], [tB, 1.1], [tU + 0.2, 1.22], [T1, 1.24]], EZ.over)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 8. "Segundo, os magos não estavam lá naquela noite."
// A noite do nascimento: Maria, José e o bebê na manjedoura. A câmera afasta e mostra os magos bem longe, no
// horizonte, debaixo da estrela.
function scSemMagos(t) {
  const T0 = at(8), T1 = at(9), tN = wtp(8, 'não');
  let s = ceuNoite(t, { n: 110, seed: 23, yMax: 1150 }) + estrela(930, 330, 0.5, t, { glow: 0.7 });
  s += hills(1060, 50, 0.004, 12, '#2A2436', 0);
  MAGO.forEach((c, i) => { s += fig({ x: 860 + i * 52, y: 1056, s: 0.16, c, t, walk: t * 8 + i, noShadow: true, face: { look: [1, 0] } }).tudo; });
  s += chao(1180, '#3A3040') + `<circle cx="300" cy="1060" r="380" fill="url(#jzGlow)" opacity="0.45"/>`;
  s += fig({ x: 130, y: 1220, s: 0.82, c: JOSE, t, face: { look: [0.9, 0.5], curve: 0.6, eyes: 'feliz' }, armL: { to: [-100, -150] }, armR: { to: [100, -150] } }).tudo;
  s += fig({ x: 260, y: 1230, s: 0.8, c: MARIA, t, face: { look: [0.8, 0.5], curve: 0.7, blink: piscar(t, 4) }, armR: { to: [100, -160], hand: 'open', front: true } }).tudo;
  s += manjedoura(420, 1240, 0.6);
  const z = kf(t, [[T0, 1.55], [tN, 1.5], [T1, 1.0]], E.inOut);
  return out(cam(s, kf(t, [[T0, 300], [T1, 540]], E.inOut), kf(t, [[T0, 1080], [T1, 960]], E.inOut), z), { vig: 1.1 });
}

// ------------------------------------------------------------------ 9a. "Quem aparece na noite do nascimento são os pastores,"
// Os pastores chegam à manjedoura (Lucas 2:16); aproxima no bebê quando eles param.
const T_CAMPOS = W_(9, 'que');
function scPastores(t) {
  const T0 = at(9), tP = wtp(9, 'pastores'), chega = E.out(prog(t, T0, tP + 0.2));
  let s = ceuNoite(t, { n: 30, seed: 41 }) + `<circle cx="480" cy="1000" r="560" fill="url(#jzGlow)" opacity="0.5"/>` + chao(1170, '#4A3828');
  s += fig({ x: 150, y: 1190, s: 0.95, c: MARIA, t, face: { look: [0.8, 0.5], curve: 0.6, blink: piscar(t, 1) }, armR: { to: [100, -160], hand: 'open', front: true } }).tudo;
  s += manjedoura(390, 1200, 0.78);
  [[700, 1185, 0.92], [880, 1175, 0.88]].forEach(([x, y, k], i) => {
    s += fig({ x: x + (1 - chega) * 300, y, s: k, c: PASTOR(i), t, walk: chega < 1 ? t * 9 + i : null, face: { look: [-1, 0.4], wide: 0.4 * chega, curve: 0.4, blink: piscar(t, i + 3) }, armL: { to: [-110, -150] }, armR: { to: [110, -150], prop: i === 0 ? cajado : null } }).tudo;
  });
  return out(cam(s, kf(t, [[T0, 600], [T_CAMPOS, 460]]), kf(t, [[T0, 940], [T_CAMPOS, 980]]), kf(t, [[T0, 1.0], [T_CAMPOS, 1.2]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 9b. "que cuidavam dos rebanhos nos campos."
// O campo de noite: o rebanho e dois pastores junto ao fogo (Lucas 2:8). A câmera abre.
function scCampo(t) {
  const T0 = T_CAMPOS, T1 = at(10);
  let s = ceuNoite(t, { n: 120, seed: 29, yMax: 1100 }) + hills(1040, 60, 0.004, 21, '#2A2436', 0) + hills(1100, 40, 0.006, 8, '#332C40', 0) + chao(1120, '#3A3346');
  s += `<circle cx="760" cy="1200" r="300" fill="url(#jzGlow)" opacity="0.5"/>` + flame(760, 1250, 30, 70 + 8 * Math.sin(t * 9), '#FFB24A') + flame(760, 1250, 14, 40, '#FFF1B0') + `<path d="M 700 1262 L 820 1262 M 710 1250 L 810 1270" ${stk(14)}/>`;
  [[120, 1180, 0.55], [260, 1210, 0.6], [380, 1170, 0.5], [190, 1250, 0.66], [470, 1240, 0.62]].forEach(([x, y, k], i) => { s += bicho(x, y, k, 'ovelha', t + i, { come: (i % 2) * (0.5 + 0.5 * Math.sin(t + i)), flip: i % 2 === 1 }); });
  s += fig({ x: 640, y: 1290, s: 0.9, c: PASTOR(0), t, face: { look: [0.6, 0.3], curve: 0.3, lid: 0.3, blink: piscar(t, 2) }, armR: { to: [110, -150], prop: cajado }, armL: { to: [-100, -150] } }).tudo;
  s += fig({ x: 900, y: 1280, s: 0.85, c: PASTOR(1), t, face: { look: [-0.6, 0.3], curve: 0.3, blink: piscar(t, 5) }, armL: { to: [-110, -170], hand: 'open', front: true } }).tudo;
  return out(cam(s, kf(t, [[T0, 700], [T1, 540]]), kf(t, [[T0, 1100], [T1, 980]]), kf(t, [[T0, 1.35], [T1, 1.0]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 10. "Mateus conta que os magos chegaram depois que Jesus nasceu."
// Os magos atravessam o deserto (dia virando noite: o tempo passa), seguindo a estrela. A câmera acompanha e abre.
function scViagem(t) {
  const T0 = at(10), T1 = at(11), p = prog(t, T0, T1);
  const ceu = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyRed)"/>`;
  let s = ceu + `<g opacity="${r3(E.inOut(clamp(p * 1.4)))}">${ceuNoite(t, { n: 90, seed: 31 })}</g>`;
  s += estrela(820, 360, 0.55, t, { glow: 0.4 + 0.5 * p });
  s += hills(1020, 70, 0.003, 17, '#6E4A52', 0) + hills(1090, 50, 0.005, 6, '#8A6A56', 0) + chao(1110, '#B88A66');
  MAGO.forEach((c, i) => {
    s += fig({ x: lerp(380, 700, p) - i * 150, y: 1260 + i * 20, s: 0.9 - i * 0.04, c, t, walk: t * 10 + i * 1.4, face: { look: [0.9, -0.5], curve: 0.2, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(cam(s, kf(t, [[T0, 300], [T1, 520]]), kf(t, [[T0, 1080], [T1, 960]]), kf(t, [[T0, 1.4], [T1, 1.02]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 11a. "E, quando chegam, o texto diz: "Ao entrarem na casa,"
// A estrela sobre a casa de Belém; os magos chegam à porta. Em "casa", a câmera empurra até a porta.
const T_VIRAM = W_(11, 'viram');
function scCasaFora(t) {
  const T0 = at(11), tC = wtp(11, 'casa');
  let s = ceuNoite(t, { n: 80, seed: 21 }) + hills(1060, 60, 0.004, 12, '#2A2436', 0) + casaFora(640, 1160, 0.9, 1);
  s += estrela(640, 600, 0.6, t, { glow: 0.9 }) + `<path d="M 620 640 L 500 1000 L 780 1000 L 660 640 Z" fill="url(#jzBeam)" opacity="0.6"/>`;
  s += chao(1150, '#3A3040');
  const u = E.out(prog(t, T0 - 0.2, tC));
  MAGO.forEach((c, i) => { s += fig({ x: lerp(80, 400, u) - i * 120, y: 1250 + i * 8, s: 0.82, c, t, walk: u < 1 ? t * 10 + i : null, face: { look: [1, -0.3], curve: 0.3, wide: 0.2, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo; });
  const z = kfe(t, [[T0, 1.0], [tC - 0.15, 1.05], [tC + 0.25, 1.5], [T_VIRAM, 1.56]], EZ.over);
  return out(cam(s, kf(t, [[tC - 0.15, 540], [tC + 0.25, 640]]), kf(t, [[tC - 0.15, 960], [tC + 0.25, 1020]]), z), { vig: 1.0 });
}

// ------------------------------------------------------------------ 11b. "viram o menino com Maria, sua mãe."
// Dentro da casa: Maria e o menino, já em pé, de mãos dadas; os magos param, espantados. Aproxima no menino.
function casaMaria(t, o = {}) {
  let s = casaDentro(t, { janX: o.janX ?? 780 });
  s += `<circle cx="380" cy="900" r="620" fill="url(#jzGlow)" opacity="${r3(o.luz ?? 0.5)}"/>` + lamparina(150, 1140, 1.05, t);
  s += fig({ x: 330, y: 1210, s: 1.1, c: MARIA, t, face: { look: [0.6, 0.5], curve: 0.7, blink: piscar(t, 4) }, armR: { to: [120, -120], hand: 'open', front: true }, armL: { to: [-100, -150] } }).tudo;
  s += fig({ x: 470, y: 1215, s: 0.52, c: MENINO, t, bob: Math.sin(t * 2.5) * 2, face: { look: [o.olhaMenino ?? 0.6, -0.2], curve: 0.6, blink: piscar(t, 8) }, armL: { to: [-110, -110] }, armR: { to: [100, -140] } }).tudo;
  return s;
}
function scViram(t) {
  const T0 = T_VIRAM, T1 = at(12), tM = wtp(11, 'menino');
  let s = casaMaria(t);
  const para = E.out(prog(t, T0, T0 + 0.6));
  [[700, 1225, 0.98], [850, 1210, 0.92], [985, 1195, 0.86]].forEach(([x, y, k], i) => {
    s += fig({ x: x + (1 - para) * 200, y, s: k, c: MAGO[i], t, face: { look: [-1, 0.3], wide: 0.7, curve: 0.3, blink: piscar(t, i + 6) }, armL: { to: [-120, -200], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(cam(s, kf(t, [[T0, 640], [tM, 440]]), kf(t, [[T0, 900], [tM, 960]]), kf(t, [[T0, 1.0], [tM + 0.2, 1.32], [T1, 1.36]], EZ.over)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 12-13. "Casa." "E menino."
// A casa de fora, com a porta aberta: em "Casa", empurrão na casa; em "menino", a câmera entra pela porta até o menino.
function scCasaMenino(t) {
  const T0 = at(12), T1 = at(14), tC = wtp(12, 'casa'), tM = wtp(13, 'menino');
  const dentro = `<rect x="-60" y="-200" width="120" height="200" fill="#E9CFA0"/><circle cx="0" cy="-90" r="80" fill="url(#jzGlow)" opacity="0.7"/>` +
    fig({ x: -20, y: -6, s: 0.3, c: MARIA, t, face: { look: [0.6, 0.4], curve: 0.7 }, armR: { to: [120, -120], hand: 'open', front: true } }).tudo +
    fig({ x: 22, y: -4, s: 0.16, c: MENINO, t, face: { look: [0, 0], curve: 0.6, blink: piscar(t, 8) } }).tudo;
  let s = ceuNoite(t, { n: 70, seed: 37 }) + estrela(820, 380, 0.5, t, { glow: 0.7 }) + hills(1080, 40, 0.004, 3, '#2A2436', 0);
  s += casaFora(540, 1200, 1.4, 1, { dentro }) + chao(1190, '#3A3040');
  const z = kfe(t, [[T0, 1.0], [tC - 0.1, 1.0], [tC + 0.15, 1.12], [tM - 0.15, 1.14], [tM + 0.3, 4.2], [T1, 4.3]], EZ.snap);
  const cy = kf(t, [[tM - 0.15, 980], [tM + 0.3, 1186]], EZ.snap), cx = kf(t, [[tM - 0.15, 540], [tM + 0.3, 569]], EZ.snap);
  return out(cam(s, cx, cy, z), { vig: 1.0 });
}

// ------------------------------------------------------------------ 14. "Terceiro, a Bíblia não diz que eram três."
// Os três magos lado a lado; em "três", eles viram silhuetas: o número não está no texto. A câmera afasta.
function scTres(t) {
  const T0 = at(14), T1 = at(15), tT = wtp(14, 'três');
  const sil = E.inOut(prog(t, tT - 0.05, tT + 0.4));
  let s = ceuNoite(t, { n: 70, seed: 43 }) + estrela(540, 360, 0.55, t, { glow: 0.6 }) + hills(1100, 40, 0.004, 5, '#2A2436', 0) + chao(1180, '#3A3040');
  [[300, 1240], [540, 1250], [780, 1240]].forEach(([x, y], i) => {
    const o = { x, y, s: 1.0, c: MAGO[i], t, face: { look: [0, 0.1], curve: 0.4, blink: piscar(t, i + 1) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } };
    s += OP(1 - sil, fig(o).tudo) + OP(sil, `<g filter="url(#mcSil)">${fig(o).tudo}</g>`);
  });
  s += `<defs><filter id="mcSil"><feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.08  0 0 0 0 0.12  0 0 0 1 0"/></filter></defs>`;
  return out(cam(s, 540, 980, kf(t, [[T0, 1.3], [T1, 1.02]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 15. "Ela conta três presentes: ouro, incenso e mirra."
// Os três presentes numa mesa, cada um aparece na sua palavra; o incenso solta fumaça. Aproxima.
function scPresentes(t) {
  const T0 = at(15), T1 = at(16), tO = wtp(15, 'ouro'), tI = wtp(15, 'incenso'), tM = wtp(15, 'mirra');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#2A2238"/><circle cx="540" cy="980" r="620" fill="url(#jzGlow)" opacity="0.45"/>`;
  s += `<rect x="-300" y="1160" width="1700" height="900" fill="#6B4A33"/><rect x="-300" y="1140" width="1700" height="40" fill="#8A6440" ${stk(7)}/>`;
  const pecas = [[tO, (k) => bau(270, 1150, 1.5 * k, 0.6)], [tI, (k) => pote(540, 1150, 1.6 * k, '#CDBBA6', t, 1)], [tM, (k) => pote(800, 1150, 1.5 * k, '#8A5A6E')]];
  s += `<defs><filter id="mcSilP"><feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.13  0 0 0 0 0.2  0 0 0 0.9 0"/></filter></defs>`;
  pecas.forEach(([tw, f]) => { const k = pop(t, tw - 0.1, 0.45), on = clamp((t - tw + 0.1) / 0.12); s += OP(1 - on, `<g filter="url(#mcSilP)">${f(1)}</g>`) + (on > 0 ? `<circle cx="${[270, 540, 800][pecas.findIndex((x) => x[0] === tw)]}" cy="1060" r="${f1(220 * k)}" fill="url(#jzGlow)" opacity="${r3(0.7 * on)}"/>` + f(Math.max(0.01, 0.85 + 0.15 * k)) : ''); });
  return out(cam(s, 540, 1000, kf(t, [[T0, 1.0], [T1, 1.18]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 16. "O número veio daí, mas Mateus não diz quantos eram."
// Os três presentes na frente; atrás, uma caravana no alto da duna, contra o entardecer. A câmera afasta e a
// caravana some na poeira: não dá para contar.
function scQuantos(t) {
  const T0 = at(16), T1 = at(17), tQ = wtp(16, 'quantos');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyRed)"/><circle cx="760" cy="900" r="110" fill="#FFE3A3" opacity="0.9"/>`;
  s += hills(1000, 80, 0.003, 13, '#7A4E4E', 0);
  const pz = prog(t, tQ - 0.3, T1);
  for (let i = 0; i < 9; i++) s += fig({ x: 120 + i * 110, y: 1000 + (i % 2) * 6, s: 0.22, c: MAGO[i % 3], t, walk: t * 8 + i, noShadow: true, face: { look: [1, 0] } }).tudo;
  s += `<rect x="-300" y="860" width="1700" height="200" fill="#E8B88A" opacity="${r3(0.85 * E.inOut(pz))}" filter="url(#jzBlur16)"/>`;
  s += chao(1060, '#C69A6E');
  s += bau(300, 1250, 1.1) + pote(540, 1250, 1.15, '#CDBBA6', t, 1) + pote(760, 1250, 1.1, '#8A5A6E');
  return out(cam(s, 540, 1050, kf(t, [[T0, 1.35], [T1, 1.0]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 17. "E também não chama eles de reis."
// Os três da cena de Natal, de coroa; em "reis", as coroas saltam e caem, e eles ficam de turbante. Empurrão.
function scCoroas(t) {
  const T0 = at(17), T1 = at(18), tR = wtp(17, 'reis');
  const tira = t > tR - 0.06;
  let s = ceuNoite(t, { n: 60, seed: 47 }) + `<circle cx="540" cy="1000" r="600" fill="url(#jzGlow)" opacity="0.4"/>` + chao(1200, '#4A3828');
  [[270, 1300, 0.95], [540, 1310, 1.0], [810, 1300, 0.95]].forEach(([x, y, k], i) => {
    s += fig({ x, y, s: k, c: tira ? MAGO[i] : REI_TRAD[i], t, face: { look: [0, 0.1], curve: tira ? 0.2 : 0.6, wide: tira ? 0.3 * (1 - prog(t, tR, tR + 0.8)) : 0, blink: piscar(t, i + 2) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo;
    if (tira) { const u = prog(t, tR - 0.06, tR + 0.8); s += coroaSolta(x + (i - 1) * 140 * u, y - 520 * k - 260 * Math.sin(Math.PI * Math.min(1, u * 1.2)) + 420 * u * u, 0.9 * k, (i - 1) * 200 * u, 1 - prog(u, 0.6, 1)); }
  });
  return out(cam(s, 540, 960, kfe(t, [[T0, 1.0], [tR - 0.08, 1.04], [tR + 0.2, 1.2], [T1, 1.24]], EZ.over), ...tremor(t, tR, 7, 0.3)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 18. "Chama de magos, vindos do Oriente."
// No terraço de uma casa no Oriente, os magos olham o céu e veem a estrela nascer. A câmera abre para o céu.
function scOriente(t) {
  const T0 = at(18), T1 = at(19), tO = wtp(18, 'oriente');
  const sobe = E.out(prog(t, T0, tO + 0.4));
  let s = ceuNoite(t, { n: 140, seed: 53, yMax: 1200 }) + estrela(780, lerp(820, 420, sobe), 0.6, t, { glow: 0.4 + 0.5 * sobe });
  s += hills(1120, 40, 0.004, 2, '#1E1A28', 0);
  s += `<rect x="-300" y="1160" width="1700" height="900" fill="#6E5A4A"/><rect x="-300" y="1130" width="1700" height="40" fill="#8A7260" ${stk(7)}/>`;
  [[250, 1250, 1.0], [430, 1265, 0.95], [600, 1250, 0.9]].forEach(([x, y, k], i) => {
    const up = E.out(prog(t, T0 + 0.2 + i * 0.15, tO + i * 0.1));
    s += fig({ x, y, s: k, c: MAGO[i], t, tilt: -6 * up, face: { look: [0.6, -0.9], wide: 0.3 * up, curve: 0.4, blink: piscar(t, i) }, armR: i === 0 ? { to: [lerp(110, 200, up), lerp(-150, -400, up)], hand: 'open', front: true } : { to: [110, -150] } }).tudo;
  });
  return out(cam(s, kf(t, [[T0, 420], [T1, 600]]), kf(t, [[T0, 1000], [T1, 820]]), kf(t, [[T0, 1.3], [T1, 1.0]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 19. "O rei dessa história é outro: Herodes."
// O trono: Herodes, de coroa; em "Herodes", empurrão rápido no rosto.
function scReiHerodes(t) {
  const T0 = at(19), T1 = at(20), tH = wtp(19, 'herodes');
  let s = salaHerodes(t) + trono(540, 1180, 1.05);
  s += fig({ x: 540, y: 1520, s: 1.55, c: HERODES, t, tilt: Math.sin(t * 1.8) * 1.2, bob: Math.sin(t * 2.6) * 2,
    face: { look: [0.05, 0.1], brow: [[0.7, 0], [0.7, 0]], lid: 0.35, smirk: 0.6, curve: 0.1, blink: piscar(t, 3) },
    armR: { to: [140, -120], hand: 'fist', front: true }, armL: { to: [-140, -120], hand: 'fist' } }).tudo;
  const z = kfe(t, [[T0, 0.95], [tH - 0.1, 1.04], [tH + 0.15, 1.32], [T1, 1.36]], EZ.over);
  return out(cam(s, 540, kf(t, [[tH - 0.1, 950], [tH + 0.15, 830]]), z, ...tremor(t, tH + 0.1, 6, 0.3)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 20. "E aqui começa a parte que o presépio não mostra."
// O presépio da sala, de noite; a luz da sala apaga e a câmera passa por ele até o escuro.
function scSombra(t) {
  const T0 = at(20), T1 = at(21), tN = wtp(20, 'mostra');
  const apaga = E.inOut(prog(t, T0 + 0.3, tN));
  let s = sala(t, { noite: 1, semArvore: true });
  s += presepioMesa(t, 540, 1240, 0.95);
  s += `<rect x="-20" y="-20" width="1120" height="1960" fill="#0E0A10" opacity="${r3(0.7 * apaga)}"/>` + `<rect x="-20" y="-20" width="1120" height="1960" fill="#C0302A" opacity="${r3(0.18 * apaga)}" style="mix-blend-mode:multiply"/>`;
  return out(cam(s, kf(t, [[T0, 540], [T1, 860]], E.inOut), kf(t, [[T0, 900], [T1, 980]], E.inOut), kf(t, [[T0, 1.35], [T1, 1.7]], E.inOut)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 21a. "Os magos chegam a Jerusalém perguntando:"
const T_ONDE = W_(21, 'onde'), T_VIMOS = W_(21, 'vimos');
function scChegada(t) {
  const T0 = at(21), T1 = T_ONDE;
  let s = ceuNoite(t, { n: 90, seed: 13 }) + estrela(860, 300, 0.55, t, { glow: 0.8 });
  s += hills(1120, 60, 0.004, 9, '#2A2436', 0) + jerusalem(640, 1180, 0.62, t);
  s += chao(1170, '#3A3040') + `<path d="M 640 1176 C 560 1400 300 1600 120 2000 L 520 2000 C 620 1600 700 1400 700 1176 Z" fill="#4A4052"/>`;
  const u = prog(t, T0 - 0.3, T1 + 0.3);
  MAGO.forEach((c, i) => {
    s += fig({ x: lerp(120, 380, u) - i * 150, y: 1380 + i * 30, s: 0.95 - i * 0.04, c, t, walk: t * 10 + i * 1.4,
      face: { look: [0.9, -0.5], curve: 0.2, wide: 0.15, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(cam(s, kfe(t, [[T0, 360], [T1, 540]]), kf(t, [[T0, 1200], [T1, 1000]]), kf(t, [[T0, 1.45], [T1, 1.0]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 21b. ""Onde está o recém-nascido rei dos judeus?"
// No portão da cidade, o primeiro mago pergunta, com o braço aberto; os moradores se olham.
function scPerguntaMago(t) {
  const T0 = T_ONDE, a = seg(21) + 0, tR = wtp(21, 'rei');
  let s = ceuNoite(t, { n: 50, seed: 17 }) + estrela(830, 260, 0.45, t, { glow: 0.6 + 0.4 * pop(t, tR - 0.1, 0.5) });
  s += muro(-300, 380, 1400, 1180, MURO_N, 9, 70) + tocha(140, 640, t, 0) + tocha(940, 640, t, 1) + chao(1170, '#3A3040');
  [[820, 1260, 0.92, 0], [960, 1240, 0.86, 1]].forEach(([x, y, k, i]) => {
    s += fig({ x, y, s: k, c: PASTOR(i), t, face: { look: [-1, 0.1], wide: 0.25 + 0.5 * prog(t, tR - 0.1, tR + 0.3), brow: [[0.2, 0.6], [0.2, 0.6]], curve: -0.1, blink: piscar(t, i + 4) } }).tudo;
  });
  MAGO.slice(1).forEach((c, i) => { s += fig({ x: 140 - i * 120, y: 1420, s: 1.1, c, t, face: { look: [1, -0.2], curve: 0.1, blink: piscar(t, i + 7) } }).tudo; });
  const ap = E.out(prog(t, T0, T0 + 0.45));
  s += fig({ x: 420, y: 1500, s: 1.45, c: MAGO[0], t, tilt: 2, bob: Math.sin(t * 2.4) * 2,
    face: { look: [0.8, -0.3], curve: 0.3, wide: 0.2, open: falar(t, wtp(21, 'onde'), fim(21)), mw: 24, blink: piscar(t, 2) },
    armR: { to: [lerp(110, 230, ap), lerp(-160, -330, ap)], hand: 'open', front: true, l1: 104, l2: 100 }, armL: { to: [-110, -150] } }).tudo;
  return out(cam(s, kf(t, [[T0, 560], [T_VIMOS, 500]]), kf(t, [[T0, 960], [T_VIMOS, 900]]), kf(t, [[T0, 1.0], [T_VIMOS, 1.2]])), { vig: 1.1 });
}

// ------------------------------------------------------------------ 21c. "Vimos a sua estrela no Oriente e viemos adorá-lo."
// O mago de perto, olhando para cima enquanto fala; em "estrela", a câmera sobe até ela.
function scVimos(t) {
  const T0 = T_VIMOS, T1 = at(22), tE = wtp(21, 'estrela');
  let s = ceuNoite(t, { n: 90, seed: 61 }) + estrela(700, 380, 0.7, t, { glow: 0.5 + 0.4 * pop(t, tE - 0.1, 0.5) });
  s += muro(-300, 900, 1400, 1180, MURO_N, 3, 70) + chao(1170, '#3A3040');
  s += fig({ x: 400, y: 1560, s: 1.6, c: MAGO[0], t, tilt: -5, face: { look: [0.5, -0.9], curve: 0.4, wide: 0.25, open: falar(t, wtp(21, 'vimos'), fim(21)), mw: 24, blink: piscar(t, 2) },
    armR: { to: [200, -360], hand: 'open', front: true, l1: 104, l2: 100 }, armL: { to: [-110, -150] } }).tudo;
  const vai = E.inOut(prog(t, tE - 0.3, tE + 0.6));
  return out(cam(s, lerp(460, 640, vai), lerp(900, 560, vai), kf(t, [[T0, 1.12], [tE - 0.3, 1.18], [tE + 0.6, 1.4], [T1, 1.44]])), { vig: 1.1 });
}

// ------------------------------------------------------------------ 22. "Herodes fica perturbado."
function scPerturbado(t) {
  const T0 = at(22), T1 = at(23), tP = wtp(22, 'perturbado');
  let s = salaHerodes(t) + trono(540, 1180, 1.05);
  const pert = E.out(prog(t, tP - 0.2, tP + 0.3));
  s += fig({ x: 540, y: 1520, s: 1.55, c: HERODES, t, tilt: Math.sin(t * 1.8) * 1.2 - 3 * pert, bob: Math.sin(t * 2.6) * 2,
    face: { look: [lerp(0.6, 0.05, pert), lerp(0.2, -0.1, pert)], brow: [[lerp(0.2, 1.0, pert), lerp(0, 0.5, pert)], [lerp(0.2, 1.0, pert), lerp(0, 0.5, pert)]], wide: 0.45 * pert, curve: lerp(0.3, -0.6, pert), lid: lerp(0.35, 0, pert), sweat: pert, blink: piscar(t, 3) },
    armR: { to: [lerp(140, 120, pert), lerp(-120, -200, pert)], hand: 'fist', front: true }, armL: { to: [-140, -120], hand: 'fist' } }).tudo;
  const z = kfe(t, [[T0, 1.25], [tP - 0.1, 1.28], [tP + 0.15, 1.5], [T1, 1.54]], EZ.over);
  return out(cam(s, 540, kf(t, [[T0, 900], [tP + 0.15, 840]]), z, ...tremor(t, tP + 0.1, 6, 0.3)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 23. "E, com ele, toda a Jerusalém."
// Uma rua de Jerusalém à noite: os moradores cochicham, preocupados. A câmera abre.
function scCidade(t) {
  const T0 = at(23), T1 = at(24);
  let s = ceuNoite(t, { n: 40, seed: 67 }) + jerusalem(540, 1060, 0.9, t) + tocha(120, 760, t, 2) + tocha(960, 760, t, 3) + chao(1060, '#3A3040');
  [[160, 1250, 0.9, 0, 0.8], [330, 1280, 0.95, 1, -0.8], [620, 1260, 0.9, 1, 0.8], [800, 1290, 0.95, 0, -0.8], [960, 1250, 0.85, 1, -0.9]].forEach(([x, y, k, i, lk], j) => {
    s += fig({ x, y, s: k, c: j === 2 ? MARIA : PASTOR(i), t, tilt: lk * 6, lean: lk * 4, face: { look: [lk, 0.1], wide: 0.35, brow: [[0, 0.7], [0, 0.7]], curve: -0.4, open: Math.max(0, Math.sin(t * 9 + j)) * 0.3, mw: 18, blink: piscar(t, j) } }).tudo;
  });
  return out(cam(s, 540, kf(t, [[T0, 1060], [T1, 980]]), kf(t, [[T0, 1.3], [T1, 1.02]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 24a. "Ele reúne os chefes dos sacerdotes e os mestres da lei"
const T_PERG_ONDE = W_(24, 'pergunta');
function scConselho(t) {
  const T0 = at(24), tS = wtp(24, 'sacerdotes'), tM = wtp(24, 'mestres');
  let s = salaHerodes(t) + trono(540, 1100, 0.8);
  s += fig({ x: 540, y: 1150, s: 0.95, c: HERODES, t, face: { look: [0, 0.4], lid: 0.3, brow: [[0.8, 0], [0.8, 0]], curve: -0.3, blink: piscar(t, 3) }, armR: { to: [140, -120], hand: 'fist' }, armL: { to: [-140, -120], hand: 'fist' } }).tudo;
  const a = E.out(prog(t, tS - 0.5, tS + 0.3)), b = E.out(prog(t, tM - 0.5, tM + 0.3));
  [[180, 1360], [330, 1390]].forEach(([x, y], i) => { s += fig({ x: x - (1 - a) * 400, y, s: 1.05, c: SACERDOTE(i), t, walk: a < 1 ? t * 9 + i : null, face: { look: [0.8, -0.4], curve: 0, blink: piscar(t, i + 1) } }).tudo; });
  [[760, 1390], [910, 1360]].forEach(([x, y], i) => { s += fig({ x: x + (1 - b) * 400, y, s: 1.05, c: ESCRIBA(i), t, walk: b < 1 ? t * 9 + i : null, flip: true, face: { look: [-0.8, -0.4], curve: 0, blink: piscar(t, i + 4) }, armR: { to: [100, -170], front: true, prop: rolo(0) } }).tudo; });
  return out(cam(s, 540, kf(t, [[T0, 900], [T_PERG_ONDE, 1000]]), kf(t, [[T0, 1.4], [T_PERG_ONDE, 0.98]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 24b. "e pergunta onde o Cristo devia nascer."
// Herodes de perto, inclinado para os mestres, com a mão aberta. Aproxima.
function scPerguntaOnde(t) {
  const T0 = T_PERG_ONDE, T1 = at(25), tO = wtp(24, 'onde');
  let s = salaHerodes(t);
  const inc = E.out(prog(t, T0, tO));
  s += fig({ x: 400, y: 1520, s: 1.5, c: HERODES, t, lean: 8 * inc, tilt: 6 * inc, face: { look: [1, 0.3], brow: [[0.9, 0.3], [0.9, 0.3]], lid: 0.25, curve: -0.2, blink: piscar(t, 1) },
    armR: { to: [lerp(110, 220, inc), lerp(-150, -250, inc)], hand: 'open', front: true }, armL: { to: [-120, -150], hand: 'fist' } }).tudo;
  s += fig({ x: 1000, y: 1600, s: 1.3, c: ESCRIBA(0), t, flip: true, face: { look: [-1, -0.3], wide: 0.3, blink: piscar(t, 6) } }).tudo;
  return out(cam(s, kf(t, [[T0, 520], [T1, 600]]), 900, kf(t, [[T0, 1.0], [T1, 1.2]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 25. "Eles respondem na hora: "Em Belém da Judeia.""
// Um mestre da lei abre o rolo e responde, lendo. A câmera vai do rolo ao rosto dele.
function scRolo(t) {
  const T0 = at(25), T1 = at(26), tE = wtp(25, 'em'), abre = E.out(prog(t, T0, T0 + 0.6));
  let s = salaHerodes(t);
  s += fig({ x: 250, y: 1500, s: 1.2, c: ESCRIBA(1), t, face: { look: [0.6, 0.6], curve: 0, blink: piscar(t, 3) } }).tudo;
  s += fig({ x: 560, y: 1560, s: 1.5, c: ESCRIBA(0), t, face: { look: [0.2, 0.7], lid: 0.2, curve: 0.1, open: falar(t, tE, fim(25)), mw: 22, blink: piscar(t, 1) },
    armR: { to: [lerp(60, 140, abre), -190], front: true, prop: rolo(abre) }, armL: { to: [lerp(-60, -140, abre), -190], front: true } }).tudo;
  return out(cam(s, 560, kf(t, [[T0, 1100], [tE, 900]], E.inOut), kf(t, [[T0, 1.45], [tE, 1.2], [T1, 1.26]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 26-27. "Repara nisso. Os mestres sabiam o endereço."
// Os três mestres da lei, parados no palácio, com os rolos fechados. A câmera aproxima devagar e dá um empurrão em
// "endereço".
function scMestres(t) {
  const T0 = at(26), T1 = at(28), tE = wtp(27, 'endereço');
  let s = salaHerodes(t);
  [[240, 1400, 1.1], [540, 1420, 1.2], [840, 1400, 1.1]].forEach(([x, y, k], i) => {
    s += fig({ x, y, s: k, c: ESCRIBA(i), t, face: { look: [0, 0.2], lid: 0.4, curve: -0.1, blink: piscar(t, i * 2) }, armR: { to: [60, -200], front: true, prop: rolo(0) } }).tudo;
  });
  return out(cam(s, 540, 960, kfe(t, [[T0, 1.0], [tE - 0.1, 1.12], [tE + 0.2, 1.3], [T1, 1.32]], EZ.over)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 28. "Mas quem pegou a estrada foram os estrangeiros que vieram seguindo uma estrela."
// Os magos na estrada, de noite, atrás da estrela. A câmera acompanha e abre.
function scEstrada(t) {
  const T0 = at(28), T1 = at(29);
  let s = ceuNoite(t, { n: 100, seed: 71 }) + hills(1040, 60, 0.004, 15, '#2A2436', 0) + chao(1110, '#3A3346');
  s += `<path d="M 300 2000 C 420 1600 560 1300 640 1112 L 690 1112 C 700 1300 820 1600 1000 2000 Z" fill="#4A4258"/>`;
  const u = E.inOut(prog(t, T0, T1));
  s += estrela(lerp(620, 760, u), 360, 0.6, t, { glow: 0.85 });
  MAGO.forEach((c, i) => { const k = lerp(1.05, 0.62, u) - i * 0.06; s += fig({ x: 600 + (i - 1) * 140 * k, y: lerp(1560, 1260, u) + i * 20, s: k, c, t, walk: t * 9 + i, flip: false, face: { look: [0.2, -0.8], curve: 0.3, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo; });
  return out(cam(s, 600, kf(t, [[T0, 1200], [T1, 980]]), kf(t, [[T0, 1.2], [T1, 1.0]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 29a. "Herodes chama os magos em segredo"
const T_QUIS = W_(29, 'pergunta');
function scSegredo(t) {
  const T0 = at(29), tSeg = wtp(29, 'segredo');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#22141A"/><circle cx="540" cy="820" r="700" fill="url(#jzGlow)" opacity="0.35"/>`;
  s += cortina(-40, 0, 260, 1400, t, '#6B2434', 1) + cortina(860, 0, 260, 1400, t, '#6B2434', -1) + `<rect x="-300" y="1160" width="1700" height="900" fill="#2E1A1E"/>`;
  s += lamparina(540, 1240, 1.3, t);
  const inc = E.out(prog(t, T0 + 0.2, T0 + 0.8));
  [[800, 1430, 1.45, 0], [1010, 1420, 1.3, 1]].forEach(([x, y, k, i]) => {
    s += fig({ x, y, s: k, c: MAGO[i], t, lean: -9 * inc, tilt: -6 * inc, face: { look: [-1, 0.1], wide: 0.25, curve: 0, blink: piscar(t, i + 5) }, armL: { to: [-100, -150] } }).tudo;
  });
  const ch = t > tSeg - 0.4 && t < tSeg + 0.6 ? 0.25 + 0.15 * Math.sin(t * 25) : 0.1;
  s += fig({ x: 300, y: 1440, s: 1.5, c: HERODES, t, lean: 8 * inc, tilt: 7 * inc,
    face: { look: [1, 0.15], lid: 0.45, smirk: 0.8, curve: 0.2, open: ch, mw: 22, brow: [[0.5, 0.2], [-0.2, 0.6]], blink: piscar(t, 2) },
    armR: { to: [lerp(110, 150, inc), lerp(-170, -400, inc)], hand: 'mitt', front: true, l1: 104, l2: 100 }, armL: { to: [-104, -140] } }).tudo;
  return out(cam(s, kf(t, [[T0, 600], [T_QUIS, 520]]), 880, kf(t, [[T0, 1.0], [T_QUIS, 1.22]])), { vig: 1.3 });
}

// ------------------------------------------------------------------ 29b. "e pergunta o tempo exato em que a estrela tinha aparecido."
function scPerguntaEstrela(t) {
  const T0 = T_QUIS, tQ = wtp(29, 'tempo'), tE = wtp(29, 'estrela');
  let s = salaHerodes(t);
  s += `<path d="M 120 760 L 120 420 A 130 130 0 0 1 380 420 L 380 760 Z" fill="#1A1C30" ${stk(8)}/>`;
  s += `<clipPath id="mcJanP"><path d="M 120 760 L 120 420 A 130 130 0 0 1 380 420 L 380 760 Z"/></clipPath><g clip-path="url(#mcJanP)">${estrela(250, 520, 0.5, t, { glow: 0.4 + 0.5 * pop(t, tE, 0.5) })}</g>`;
  s += `<rect x="100" y="752" width="300" height="28" rx="8" fill="#8A6642" ${stk(6)}/>`;
  const ergue = EZ.over(prog(t, tQ - 0.15, tQ + 0.2));
  s += fig({ x: 690, y: 1200, s: 1.12, c: HERODES, t, tilt: -3, bob: Math.sin(t * 2) * 2,
    face: { look: [-0.8, -0.1], brow: [[0.4, 0.4], [0.4, 0.4]], curve: 0.1, lid: 0.25, blink: piscar(t, 1) },
    armL: { to: [lerp(-110, -170, ergue), lerp(-150, -420, ergue)], hand: 'mitt', front: true, l1: 104, l2: 100 }, armR: { to: [110, -140] } }).tudo;
  [[170, 1330, 1.05], [330, 1360, 1.1], [500, 1390, 1.15]].forEach(([x, y, k], i) => {
    s += fig({ x, y, s: k, c: MAGO[i], t, face: { look: [1, -0.4], curve: 0, blink: piscar(t, i + 2) }, armL: { to: [-104, -140] } }).tudo;
  });
  const vai = E.inOut(prog(t, tE - 0.3, tE + 0.5));
  return out(cam(s, lerp(580, 270, vai), lerp(900, 600, vai), lerp(1.05, 1.75, vai)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 30a. "E diz: "Logo que o encontrarem, avisem-me,"
// Herodes de perto, sorriso falso, fala baixo.
const T_PARA = W_(30, 'para');
function scAvisem(t) {
  const T0 = at(30), tL = wtp(30, 'logo');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#22141A"/><circle cx="460" cy="760" r="700" fill="url(#jzGlow)" opacity="0.3"/>` + cortina(-40, 0, 260, 1400, t, '#6B2434', 1) + tocha(900, 640, t, 1);
  s += fig({ x: 470, y: 1640, s: 1.85, c: HERODES, t, tilt: 3 + Math.sin(t * 2) * 1.5, bob: Math.sin(t * 2.4) * 2,
    face: { look: [0.5, 0.1], lid: 0.4, smirk: 0.9, curve: 0.5, open: falar(t, tL, fim(30)), mw: 24, brow: [[0.3, 0.2], [-0.2, 0.5]], blink: piscar(t, 2) },
    armR: { to: [130, -200], hand: 'open', front: true }, armL: { to: [-120, -150] } }).tudo;
  return out(cam(s, 480, kf(t, [[T0, 900], [T_PARA, 840]]), kf(t, [[T0, 1.0], [T_PARA, 1.14]])), { vig: 1.3 });
}

// ------------------------------------------------------------------ 30b. "para que eu também vá adorá-lo.""
// Por trás dos magos: Herodes, com a mão no peito, faz que vai adorar. A câmera afasta.
function scAdorarFalso(t) {
  const T0 = T_PARA, T1 = at(31);
  let s = salaHerodes(t) + trono(700, 1150, 0.8);
  const peito = E.out(prog(t, T0, T0 + 0.5));
  s += fig({ x: 700, y: 1220, s: 1.0, c: HERODES, t, lean: -4 * peito, face: { look: [-0.6, 0.2], lid: 0.4, smirk: 0.9, curve: 0.5, open: falar(t, T0, fim(30)), mw: 22, blink: piscar(t, 2) },
    armR: { to: [lerp(110, 20, peito), lerp(-150, -230, peito)], hand: 'open', front: true }, armL: { to: [-130, -150], hand: 'open' } }).tudo;
  [[160, 1560, 1.4], [400, 1600, 1.45]].forEach(([x, y, k], i) => { s += fig({ x, y, s: k, c: MAGO[i], t, face: { look: [1, -0.3], curve: 0, blink: piscar(t, i + 4) } }).tudo; });
  return out(cam(s, 560, 980, kf(t, [[T0, 1.25], [T1, 1.02]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 31. "A estrela vai adiante deles, até parar sobre o lugar onde estava o menino."
function scCaminhoCasa(t) {
  const T0 = at(31), T1 = at(32), tP = wtp(31, 'parar');
  let s = ceuNoite(t, { n: 80, seed: 21 }) + hills(1060, 60, 0.004, 12, '#2A2436', 0) + casaFora(800, 1160, 0.8, 1);
  const u = E.inOut(prog(t, T0, tP + 0.3));
  s += estrela(lerp(200, 800, u), lerp(330, 640, u), 0.6, t, { glow: 0.9 });
  if (u > 0.9) s += `<path d="M 780 680 L 650 1000 L 950 1000 L 820 680 Z" fill="url(#jzBeam)" opacity="${r3(0.7 * prog(u, 0.9, 1))}"/>`;
  s += chao(1150, '#3A3040');
  MAGO.forEach((c, i) => {
    s += fig({ x: lerp(240, 560, prog(t, T0 - 0.3, T1 + 0.3)) - i * 140, y: 1240 + i * 6, s: 0.85, c, t, walk: t * 10 + i, face: { look: [1, -0.5], curve: 0.3, wide: 0.2, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo;
  });
  return out(cam(s, kfe(t, [[T0, 380], [T1, 600]]), kf(t, [[T0, 1000], [T1, 900]]), kf(t, [[T0, 1.25], [T1, 1.0]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 32. "E eles se enchem de júbilo."
// Os três, de perto, sorriem com os braços abertos debaixo da estrela parada. Empurrão em "júbilo".
function scJubilo(t) {
  const T0 = at(32), T1 = at(33), tJ = wtp(32, 'júbilo');
  let s = ceuNoite(t, { n: 90, seed: 73 }) + estrela(540, 380, 0.75, t, { glow: 0.6 + 0.4 * pop(t, tJ - 0.1, 0.6) }) + `<path d="M 520 420 L 300 1200 L 780 1200 L 560 420 Z" fill="url(#jzBeam)" opacity="0.5"/>` + chao(1180, '#3A3040');
  const abre = E.out(prog(t, tJ - 0.3, tJ + 0.3));
  [[260, 1380, 1.05], [540, 1400, 1.15], [820, 1380, 1.05]].forEach(([x, y, k], i) => {
    s += fig({ x, y, s: k, c: MAGO[i], t, tilt: (i - 1) * 4 * abre, bob: Math.sin(t * 5 + i) * 3 * abre, face: { look: [0, -0.7], curve: 1, eyes: abre > 0.4 ? 'feliz' : null, open: 0.35 * abre, mw: 26, blink: abre > 0.4 ? 0 : piscar(t, i) },
      armL: { to: [lerp(-110, -230, abre), lerp(-150, -380, abre)], hand: 'open' }, armR: { to: [lerp(110, 230, abre), lerp(-150, -380, abre)], hand: 'open' } }).tudo;
  });
  return out(cam(s, 540, kf(t, [[T0, 980], [tJ, 920]]), kfe(t, [[T0, 1.0], [tJ - 0.1, 1.04], [tJ + 0.2, 1.18], [T1, 1.2]], EZ.over)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 33. "Prostram-se, adoram o menino e abrem os seus tesouros."
function adoracao(t, curva, abreBau, o = {}) {
  let s = casaDentro(t, { janX: 780 });
  s += `<circle cx="340" cy="960" r="700" fill="url(#jzGlow)" opacity="${r3(0.45 + 0.25 * curva)}"/>`;
  s += fig({ x: 220, y: 1200, s: 1.08, c: MARIA, t, face: { look: [0.7, 0.4], curve: 0.7, blink: piscar(t, 4) }, armR: { to: [120, -120], hand: 'open', front: true }, armL: { to: [-100, -150] } }).tudo;
  s += fig({ x: 360, y: 1205, s: 0.52, c: MENINO, t, face: { look: [0.8, 0.2], curve: 0.7, blink: piscar(t, 8) }, armL: { to: [-110, -110] }, armR: { to: [100, -150] } }).tudo;
  s += bau(500, 1270, 0.9, abreBau) + pote(590, 1272, 0.8, '#CDBBA6', t, 1) + pote(670, 1274, 0.78, '#8A5A6E');
  [[700, 1230, 0.98], [850, 1215, 0.92], [985, 1200, 0.86]].forEach(([x, y, k], i) => {
    const c = clamp(curva * 1.2 - i * 0.1);
    s += fig({ x: x + c * 20, y: y + c * 120 * k, s: k, c: MAGO[i], t, lean: -38 * c, squash: 0.28 * c, tilt: -12 * c,
      face: { look: [-1, 0.6], lid: 0.5 * c, curve: 0.4, eyes: c > 0.6 ? 'feliz' : null, blink: c > 0.6 ? 0 : piscar(t, i + 6) },
      armL: { to: [lerp(-110, -200, c), lerp(-150, -40, c)], hand: 'open' }, armR: { to: [lerp(110, 30, c), lerp(-150, -40, c)], hand: 'open', front: true } }).tudo;
  });
  return s;
}
function scAdoram(t) {
  const T0 = at(33), T1 = at(34), tP = wtp(33, 'prostramse') - 0.1, tA = wtp(33, 'abrem');
  const s = adoracao(t, E.inOut(prog(t, tP, tP + 0.9)), E.out(prog(t, tA, tA + 0.6)));
  return out(cam(s, kf(t, [[T0, 620], [tA, 560], [T1, 500]]), kf(t, [[T0, 980], [tA, 1040], [T1, 1120]]), kf(t, [[T0, 1.12], [tA, 1.0], [T1, 1.3]])), { vig: 1.0 });
}

// ------------------------------------------------------------------ 34. "Em sonho, são avisados pra não voltar a Herodes."
function scSonhoMagos(t) {
  const T0 = at(34), T1 = at(35), tS = wtp(34, 'sonho');
  let s = ceuNoite(t, { n: 100, seed: 33, yMax: 1100 }) + hills(1080, 50, 0.004, 5, '#231E2E', 0) + chao(1100, '#2E2836');
  s += `<circle cx="540" cy="1360" r="230" fill="url(#jzGlow)" opacity="0.35"/>` + flame(540, 1380, 22, 46 + 6 * Math.sin(t * 9), '#FF8A3D') + `<path d="M 490 1392 L 590 1392" ${stk(14)}/>`;
  const luz = E.out(prog(t, tS - 0.3, tS + 0.4)), acorda = E.out(prog(t, tS + 0.1, tS + 0.5));
  s += luzSonho(260, 860, t, luz);
  [[230, 1170, 0], [560, 1190, 1], [890, 1170, 2]].forEach(([x, y, i]) => {
    s += esteira(x - 20, y + 18, 380) + deita({ s: 0.7, c: MAGO[i], t, face: { look: [0, -1], lid: i === 0 ? 1 - acorda : 1, wide: i === 0 ? 0.4 * acorda : 0, curve: 0.1, blink: 0 } }, -90, x, y, 0.85, 1.05);
    s += coberta(x + 60, y + 20, 200, MAGO[i].robe);
  });
  return out(cam(s, kf(t, [[T0, 540], [T1, 260]]), 1160, kf(t, [[T0, 1.0], [T1, 1.3]])), { vig: 1.2 });
}

// ------------------------------------------------------------------ 35. "E voltam pra terra deles por outro caminho."
function scOutroCaminho(t) {
  const T0 = at(35), T1 = at(36);
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyRed)"/><circle cx="820" cy="980" r="90" fill="#FFE3A3" opacity="0.9"/>`;
  s += hills(1000, 70, 0.003, 7, '#6E4A52', 0);
  s += G(170, 1010, 0.55, `<rect x="-160" y="-260" width="320" height="260" fill="#4A2A34" ${stk(8)}/><rect x="-60" y="-380" width="120" height="120" fill="#4A2A34" ${stk(8)}/>` + [0, 1, 2, 3, 4].map((i) => `<rect x="${-160 + i * 72}" y="-290" width="40" height="30" fill="#4A2A34" ${stk(6)}/>`).join('') + `<rect x="-20" y="-330" width="40" height="50" fill="#FFD27A"/>`);
  s += chao(1040, '#B88A66');
  s += `<path d="M 470 1960 C 470 1500 300 1200 200 1040 L 240 1040 C 360 1200 560 1500 600 1960 Z" fill="#D9BC94" opacity="0.7"/>`;
  s += `<path d="M 560 1960 C 620 1500 820 1200 1100 1080 L 1100 1140 C 860 1260 720 1520 720 1960 Z" fill="#EAD3AE"/>`;
  const u = prog(t, T0 - 0.3, T1 + 0.2);
  MAGO.forEach((c, i) => {
    const p = clamp(u * 1.1 - i * 0.08), x = lerp(560 + i * 70, 960 + i * 50, p), y = lerp(1250 + i * 18, 1110 + i * 8, p), k = lerp(0.95, 0.5, p);
    s += fig({ x, y, s: k, c, t, walk: t * 10 + i * 1.3, face: { look: [1, 0], curve: 0, blink: piscar(t, i) } }).tudo;
  });
  return out(cam(s, kfe(t, [[T0, 640], [T1, 540]]), kf(t, [[T0, 1200], [T1, 960]]), kf(t, [[T0, 1.4], [T1, 1.02]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 36a. "Depois que eles partem, um anjo aparece a José em sonho:"
// José dorme; a luz do aviso desce e ele acorda (Mateus 2:13). Sem figura de anjo: só a luz.
const T_PROCURA = W_(36, 'herodes');
function scAviso(t) {
  const T0 = at(36), tA = wtp(36, 'anjo'), tV = wtp(36, 'sonho');
  let s = casaDentro(t, { janX: 760 }) + `<rect x="-300" y="-200" width="1700" height="2400" fill="#0E1020" opacity="0.5"/>`;
  const luz = E.out(prog(t, tA - 0.3, tA + 0.3)), acorda = E.out(prog(t, tV, tV + 0.35));
  s += luzSonho(560, 1000, t, luz);
  s += esteira(610, 1232, 520) + deita({ s: 0.95, c: JOSE, t, face: { look: [0, -1], lid: 1 - acorda, wide: 0.5 * acorda, brow: [[0, 0.6 * acorda], [0, 0.6 * acorda]], blink: 0 } }, -90, 500, 1212, 0.85, 1.05);
  s += coberta(660, 1236, 300, '#8A6A4D');
  return out(cam(s, kfe(t, [[T0, 600], [T_PROCURA, 420]], E.inOut), kfe(t, [[T0, 1150], [T_PROCURA, 1180]], E.inOut), kfe(t, [[T0, 1.0], [T_PROCURA, 1.4]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 36b. ""Herodes vai procurar o menino para matá-lo.""
// Do palácio saem soldados com lanças e tochas, de noite; Herodes olha da janela, na luz vermelha. Sem violência.
function scProcura(t) {
  const T0 = T_PROCURA, T1 = at(37);
  let s = ceuNoite(t, { n: 40, seed: 79 }) + `<rect x="-300" y="-200" width="1700" height="2400" fill="#2A1218" opacity="0.35"/>`;
  s += G(540, 1050, 1.0, `<rect x="-420" y="-520" width="840" height="520" fill="#4A2A34" ${stk(8)}/>` + [...Array(10)].map((_, i) => `<rect x="${-420 + i * 88}" y="-556" width="50" height="40" fill="#4A2A34" ${stk(6)}/>`).join('') + `<path d="M -120 0 L -120 -220 A 120 120 0 0 1 120 -220 L 120 0 Z" fill="#120A0E" ${stk(7)}/><rect x="-330" y="-420" width="120" height="130" rx="10" fill="#FFB26A" ${stk(5)}/>`);
  s += chao(1050, '#3A2A30');
  for (let i = 0; i < 4; i++) {
    const u = prog(t, T0 - 0.2 + i * 0.3, T1 + 1.2 + i * 0.3), x = lerp(540, 1240, u) - i * 60, y = 1260 + (i % 2) * 40;
    if (u <= 0) continue;
    s += fig({ x, y, s: 0.8, c: SOLDADO(i), t, walk: t * 11 + i, face: { look: [1, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, i) }, armR: { to: [96, -150], front: true, prop: i % 2 ? lanca : (x2, y2) => tocha(x2, y2 + 40, t, i) }, armL: { to: [-104, -130] } }).tudo;
  }
  s += vermelho(t, 0.7);
  return out(cam(s, kf(t, [[T0, 420], [T1, 600]]), kf(t, [[T0, 900], [T1, 1000]]), kf(t, [[T0, 1.3], [T1, 1.05]], E.inOut)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 37. "E, durante a noite, José pega o menino e a mãe e foge pro Egito."
function scFuga(t) {
  const T0 = at(37), T1 = at(38);
  let s = ceuNoite(t, { n: 110, seed: 71, yMax: 1100 }) + `<circle cx="820" cy="300" r="70" fill="#F3EFE8" ${stk(5)}/><circle cx="820" cy="300" r="300" fill="url(#jzGlowW)" opacity="0.35"/>`;
  s += hills(1040, 60, 0.004, 15, '#2A2436', 0) + hills(1110, 40, 0.006, 4, '#332C40', 0);
  s += palmeira(150, 1120, 0.7, t) + palmeira(930, 1110, 0.55, t) + chao(1110, '#3A3346');
  s += `<path d="M 300 2000 C 400 1600 520 1300 560 1112 L 600 1112 C 640 1300 760 1600 900 2000 Z" fill="#4A4258"/>`;
  const u = prog(t, T0 - 0.2, T1 + 0.4), k = lerp(1.15, 0.55, u), y = lerp(1700, 1230, u);
  s += fig({ x: 560 + 90 * k, y, s: k, c: JOSE, t, walk: t * 9, face: { look: [-0.2, -0.8], curve: 0, blink: piscar(t, 1) }, armR: { to: [100, -150] }, armL: { to: [-100, -150] }, flip: true }).tudo;
  s += fig({ x: 560 - 90 * k, y: y + 30 * k, s: k * 0.95, c: MARIA, t, walk: t * 9 + 1.5, face: { look: [0.3, 0.4], curve: 0.2, blink: piscar(t, 4) }, armR: { to: [70, -200], hand: 'open', front: true }, armL: { to: [-30, -170], front: true, bend: 'dentro' } }).tudo;
  s += bebe(560 - 90 * k + 22 * k, y + 30 * k - 210 * k, 1.05 * k, -10);
  return out(cam(s, 560, kfe(t, [[T0, 1350], [T1, 1000]]), kf(t, [[T0, 1.3], [T1, 1.0]], E.inOut)), { vig: 1.2 });
}

// ------------------------------------------------------------------ 38. "Quando Herodes percebe que foi enganado, fica furioso."
function scFurioso(t) {
  const T0 = at(38), T1 = at(39), tF = wtp(38, 'furioso') + 0.15;
  let s = ceuNoite(t, { n: 30, seed: 51 }) + `<rect x="-300" y="-200" width="1700" height="2400" fill="#2A1218" opacity="0.4"/>`;
  s += `<path fill-rule="evenodd" d="M -300 -200 L 1400 -200 L 1400 2200 L -300 2200 Z M 140 1500 L 140 560 A 400 400 0 0 1 940 560 L 940 1500 Z" fill="#4A2229"/>`;
  s += `<path d="M 140 1500 L 140 560 A 400 400 0 0 1 940 560 L 940 1500 Z" fill="none" ${stk(10)}/>`;
  const soco = EZ.snap(prog(t, tF - 0.05, tF + 0.08)) * (1 - prog(t, tF + 0.3, tF + 0.7));
  const [tx, ty] = tremor(t, tF + 0.06, 14, 0.4);
  s += fig({ x: 540, y: 1560, s: 1.75, c: HERODES, t, bob: Math.sin(t * 3) * 3, tilt: Math.sin(t * 23) * 1.5,
    face: { look: [0.2, -0.1], brow: [[1.4, 0], [1.4, 0]], wide: 0.3 + 0.3 * soco, curve: -1, open: 0.35 + 0.3 * soco, mw: 30, blink: piscar(t, 3), crownRot: Math.sin(t * 19) * 2 + soco * 6 },
    armR: { to: [130, lerp(-180, -120, soco)], hand: 'fist', front: true }, armL: { to: [-130, lerp(-180, -120, soco)], hand: 'fist', front: true } }).tudo;
  s += `<rect x="60" y="1300" width="960" height="70" rx="14" fill="#6B3A3A" ${stk(9)}/>` + vermelho(t, 0.9);
  return out(cam(s, 540, kfe(t, [[T0, 940], [tF + 0.1, 860]]), kf(t, [[T0, 1.0], [tF + 0.1, 1.18], [T1, 1.2]], EZ.over), tx, ty), { vig: 1.3 });
}

// ------------------------------------------------------------------ 39a. "E manda matar todos os meninos de dois anos para baixo,"
const T_BELEM = W_(39, 'em');
function scOrdem(t) {
  const tm = wtp(39, 'manda');
  let s = salaHerodes(t);
  const ord = EZ.over(prog(t, tm - 0.12, tm + 0.2)), grito = t > tm - 0.05 && t < tm + 0.9 ? 0.55 + 0.25 * Math.sin(t * 22) : 0.15;
  [0, 1].forEach((i) => {
    const u = prog(t, tm + 0.15 + i * 0.25, tm + 2.4 + i * 0.25), x = lerp(-120 - i * 170, 1000, u);
    if (u <= 0 || u >= 1) return;
    s += fig({ x, y: 1150, s: 0.72, c: SOLDADO(i), t, walk: t * 11 + i * 2, face: { look: [1, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, i + 3) }, armR: { to: [96, -150], front: true, prop: lanca }, armL: { to: [-104, -130] } }).tudo;
  });
  const [tx, ty] = tremor(t, tm, 10, 0.5);
  s += fig({ x: 470 + Math.sin(t * 31) * 1.4, y: 1510, s: 1.62, c: HERODES, t, lean: lerp(0, 4, ord), tilt: lerp(-3, 2, ord) + Math.sin(t * 2.2) * 1.5, bob: Math.sin(t * 3) * 3,
    face: { look: [lerp(0.15, 0.9, ord), lerp(-0.05, 0.05, ord)], brow: [[1.3, 0], [1.3, 0]], wide: 0.25 * ord, open: grito, curve: -0.9, mw: 32, blink: t > tm - 0.3 ? 0 : piscar(t, 1), crownRot: Math.sin(t * 17) * 2 },
    armR: { to: [lerp(90, 300, ord), lerp(-170, -330, ord)], hand: 'fist', front: true, l1: 104, l2: 100 }, armL: { to: [-112, lerp(-150, -180, ord)], hand: 'fist' } }).tudo;
  s += vermelho(t, 1);
  const z = kfe(t, [[tm - 0.15, 1.02], [tm + 0.2, 1.22], [T_BELEM, 1.28]], EZ.over);
  return out(cam(s, 520, kf(t, [[tm - 0.15, 900], [tm + 0.2, 820]]), z, tx, ty), { vig: 1.2 });
}

// ------------------------------------------------------------------ 39b. "em Belém e nas proximidades."
// Belém de longe, de noite: as luzes das casas apagam uma a uma. Sem nada da violência na tela.
function scBelem(t) {
  const T0 = T_BELEM, T1 = at(40);
  let s = ceuNoite(t, { n: 90, seed: 83 }) + hills(1000, 70, 0.003, 9, '#2A2436', 0);
  const casas = [[160, 1060, 0.5], [330, 1030, 0.42], [500, 1070, 0.55], [690, 1040, 0.45], [860, 1065, 0.5], [250, 1130, 0.6], [600, 1140, 0.62], [930, 1120, 0.58]];
  casas.forEach(([x, y, k], i) => { const apaga = prog(t, T0 + 0.2 + i * 0.18, T0 + 0.35 + i * 0.18); s += casaFora(x, y, k, 1 - apaga); });
  s += chao(1140, '#2E2836');
  return out(cam(s, 540, 1000, kf(t, [[T0, 1.2], [T1, 1.0]], E.inOut)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 40. "Dois anos, de acordo com o que tinha ouvido dos magos."
// Herodes à mesa: em "Dois", duas batidas do punho; em "magos", a câmera vai até a estrela na janela.
function scConta(t) {
  const T0 = at(40), T1 = at(41), tD = wtp(40, 'dois'), tO = wtp(40, 'ouvido'), tE = wtp(40, 'magos');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#2A141C"/><circle cx="760" cy="520" r="520" fill="url(#jzGlow)" opacity="0.25"/>`;
  s += `<path d="M 620 860 L 620 460 A 150 150 0 0 1 920 460 L 920 860 Z" fill="#1A1C30" ${stk(8)}/>`;
  s += `<clipPath id="mcJanC"><path d="M 620 860 L 620 460 A 150 150 0 0 1 920 460 L 920 860 Z"/></clipPath><g clip-path="url(#mcJanC)">${estrela(770, 590, 0.6, t, { glow: 0.35 + 0.6 * pop(t, tE - 0.1, 0.5) })}</g>`;
  s += `<rect x="600" y="852" width="340" height="30" rx="8" fill="#8A6642" ${stk(6)}/>` + tocha(160, 620, t, 2);
  const bate = (t0) => EZ.snap(prog(t, t0 - 0.06, t0 + 0.04)) * (1 - prog(t, t0 + 0.1, t0 + 0.28));
  const b = Math.max(bate(tD), bate(tD + 0.34)), olha = E.inOut(prog(t, tE - 0.5, tE)), inc = E.inOut(prog(t, tO - 0.3, tO + 0.2)) * (1 - olha);
  s += fig({ x: 420, y: 1560, s: 1.7, c: HERODES, t, lean: 6 * inc, tilt: lerp(-4, 6, olha) + 4 * inc, bob: Math.sin(t * 2) * 2,
    face: { look: [lerp(0.6, 1, olha), lerp(0.4, -0.9, olha)], lid: lerp(0.35, 0.1, olha), smirk: 0.5 * inc, brow: [[0.9, 0.2], [0.9, 0.2]], curve: -0.4, blink: piscar(t, 1) },
    armR: { to: [150, lerp(-170, -110, b)], hand: 'fist', front: true }, armL: { to: [-120, -150], hand: 'fist' } }).tudo;
  s += `<rect x="20" y="1330" width="1040" height="80" rx="14" fill="#6B3A3A" ${stk(9)}/>`;
  const [tx, ty] = tremor(t, tD, 6, 0.25), [tx2, ty2] = tremor(t, tD + 0.34, 6, 0.25);
  const vai = E.inOut(prog(t, tE - 0.4, tE + 0.4));
  return out(cam(s, lerp(480, 770, vai), lerp(1000, 640, vai), kf(t, [[T0, 1.05], [tD + 0.4, 1.2], [tE - 0.4, 1.22], [tE + 0.4, 1.7], [T1, 1.74]]), tx + tx2, ty + ty2), { vig: 1.3 });
}

// ------------------------------------------------------------------ 41. "O presépio mostra uma noite calma."
// O presépio da sala, à noite, com a árvore acesa; tudo quieto. A câmera afasta devagar.
function scNoiteCalma(t) {
  const T0 = at(41), T1 = at(42);
  let s = sala(t, { noite: 1, semArvore: true }) + arvore(130, 1180, 1.0, t);
  s += presepioMesa(t, 620, 1180, 0.7);
  return out(cam(s, 600, 960, kf(t, [[T0, 1.45], [T1, 1.12]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 42. "Mateus mostra um rei com medo de uma criança."
// Herodes sozinho no trono, de olhos arregalados, olhando a estrela pela janela; a câmera aproxima no rosto.
function scMedo(t) {
  const T0 = at(42), T1 = at(43), tM = wtp(42, 'medo');
  let s = salaHerodes(t) + `<path d="M 700 760 L 700 440 A 120 120 0 0 1 940 440 L 940 760 Z" fill="#1A1C30" ${stk(8)}/>`;
  s += `<clipPath id="mcJanM"><path d="M 700 760 L 700 440 A 120 120 0 0 1 940 440 L 940 760 Z"/></clipPath><g clip-path="url(#mcJanM)">${estrela(820, 560, 0.5, t, { glow: 0.7 })}</g>`;
  const m = E.out(prog(t, tM - 0.3, tM + 0.3));
  s += trono(400, 1180, 1.0) + fig({ x: 400, y: 1520, s: 1.5, c: HERODES, t, tilt: -4 * m + Math.sin(t * 13) * 0.8 * m, lean: -3 * m,
    face: { look: [0.9, -0.5], wide: 0.6 * m, brow: [[0, 0.9 * m], [0, 0.9 * m]], curve: -0.6, sweat: m, blink: piscar(t, 2) },
    armR: { to: [140, -150], hand: 'fist', front: true }, armL: { to: [-130, -130], hand: 'fist' } }).tudo;
  return out(cam(s, kf(t, [[T0, 520], [T1, 440]]), kf(t, [[T0, 980], [T1, 870]]), kf(t, [[T0, 1.0], [tM, 1.2], [T1, 1.4]], E.inOut)), { vig: 1.3 });
}

// ------------------------------------------------------------------ 43a. "E mostra quem procurou Jesus de verdade:"
// Os magos de longe, no deserto imenso ao amanhecer, caminhando. A câmera afasta e eles ficam pequenos.
const T_GENTE = W_(43, 'gente');
function scProcuraram(t) {
  const T0 = at(43), T1 = T_GENTE;
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="url(#jzSkyRed)"/><circle cx="300" cy="960" r="120" fill="#FFE3A3" opacity="0.9"/><circle cx="300" cy="960" r="420" fill="url(#jzGlowW)" opacity="0.5"/>`;
  s += hills(1010, 90, 0.003, 11, '#8A5A56', 0) + hills(1070, 50, 0.005, 2, '#A87A62', 0) + chao(1100, '#C69A6E');
  MAGO.forEach((c, i) => { s += fig({ x: 520 + i * 70, y: 1180 + i * 6, s: 0.42, c, t, walk: t * 9 + i, flip: true, face: { look: [-1, 0] } }).tudo; });
  return out(cam(s, 580, 1100, kf(t, [[T0, 1.9], [T1, 1.1]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 43b. "gente que veio de longe e foi até encontrar."
// Os magos chegam à porta acesa da casa; a luz quente toma conta. Aproxima.
function scEncontrar(t) {
  const T0 = T_GENTE, T1 = at(44), tE = wtp(43, 'encontrar');
  let s = ceuNoite(t, { n: 80, seed: 89 }) + estrela(640, 420, 0.6, t, { glow: 0.8 }) + hills(1080, 50, 0.004, 3, '#2A2436', 0) + casaFora(640, 1160, 1.1, 1) + chao(1150, '#3A3040');
  const u = E.out(prog(t, T0, tE + 0.2));
  MAGO.forEach((c, i) => { s += fig({ x: lerp(100, 470, u) - i * 120, y: 1260 + i * 8, s: 0.85, c, t, walk: u < 1 ? t * 10 + i : null, face: { look: [1, -0.3], curve: 0.6, eyes: u > 0.95 ? 'feliz' : null, blink: piscar(t, i) }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo; });
  const luz = E.inOut(prog(t, tE, T1 + 0.2));
  s += `<circle cx="640" cy="1080" r="${f1(400 + 700 * luz)}" fill="url(#jzGlowW)" opacity="${r3(0.6 * luz)}"/>`;
  return out(cam(s, kf(t, [[T0, 460], [T1, 600]]), kf(t, [[T0, 1000], [T1, 1040]]), kf(t, [[T0, 1.0], [T1, 1.28]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ 44. "Se você se sente longe de Deus neste Natal, lembra dos magos."
// Hoje: a mãe sozinha na janela da sala à noite, olhando o céu; em "lembra", a estrela acende e a câmera aproxima.
function scVoceHoje(t) {
  const T0 = at(44), T1 = at(45), tL = wtp(44, 'lembra');
  const acende = E.out(prog(t, tL - 0.2, tL + 0.5));
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#2E2A3C"/>`;
  s += `<rect x="420" y="300" width="520" height="640" rx="16" fill="#1E2240" ${stk(8)}/><clipPath id="mcJanV"><rect x="420" y="300" width="520" height="640" rx="16"/></clipPath><g clip-path="url(#mcJanV)">${stars(t, 30, 97, 940, 0.9)}${estrela(760, 480, 0.55, t, { glow: 0.2 + 0.7 * acende })}</g><line x1="680" y1="300" x2="680" y2="940" ${stk(7)}/><line x1="420" y1="620" x2="940" y2="620" ${stk(7)}/>`;
  s += `<rect x="380" y="940" width="600" height="30" rx="8" fill="#8A7260" ${stk(6)}/>` + arvore(130, 1180, 0.95, t) + chao(1170, '#4A3E36');
  s += `<circle cx="720" cy="620" r="${f1(300 + 300 * acende)}" fill="url(#jzGlowW)" opacity="${r3(0.15 + 0.35 * acende)}"/>`;
  s += fig({ x: 470, y: 1320, s: 1.05, c: MAE, t, tilt: lerp(4, -6, acende), face: { look: [0.6, lerp(0.2, -0.8, acende)], lid: lerp(0.45, 0.1, acende), curve: lerp(-0.3, 0.4, acende), blink: piscar(t, 3) }, armL: { to: [-90, -150] }, armR: { to: [110, -150] } }).tudo;
  return out(cam(s, kf(t, [[T0, 560], [T1, 580]]), kf(t, [[T0, 1000], [T1, 860]]), kf(t, [[T0, 1.0], [tL, 1.08], [T1, 1.3]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 45. "Eles também vieram de longe."
function scVieram(t) {
  const T0 = at(45), T1 = at(46);
  let s = ceuNoite(t, { n: 130, seed: 101, yMax: 1100 }) + estrela(820, 380, 0.6, t, { glow: 0.85 }) + hills(1040, 70, 0.003, 19, '#2A2436', 0) + chao(1100, '#3A3346');
  MAGO.forEach((c, i) => { s += fig({ x: 380 + i * 110, y: 1170 + i * 6, s: 0.5, c, t, walk: t * 9 + i, face: { look: [1, -0.5] }, armL: { to: [-120, -190], front: true, prop: PRESENTE[i] } }).tudo; });
  return out(cam(s, 520, 1050, kf(t, [[T0, 1.35], [T1, 1.0]], E.inOut)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 46. "E encontraram."
// De novo na casa: os magos curvados diante do menino, a luz quente. A câmera aproxima e segura até o cartão.
function scEncontraram(t) {
  const T0 = at(46), T1 = AUDIO_END + 0.2;
  const s = adoracao(t, 1, 0.6) + `<circle cx="360" cy="900" r="900" fill="url(#jzGlowW)" opacity="${r3(0.25 * prog(t, T0, T1))}"/>`;
  return out(cam(s, kf(t, [[T0, 560], [T1, 520]]), kf(t, [[T0, 1100], [T1, 1180]]), kf(t, [[T0, 1.05], [T1, 1.3]], E.inOut)), { vig: 1.0 });
}

// ------------------------------------------------------------------ cartão final: a chamada falada de 2027
// A chamada já gravada (episodios/_epoca/cta-voz) entra no som.py em T_CTA (tempo da narração), tocada a 1,25x como
// a narração. Até "Baixe", o celular com o plano do app (o de stories-2027-constancia); em "Baixe", o cartão abre
// em círculo por cima: logo, "Faça seu plano sob medida", os dois selos oficiais e as linhas de marca.
const T_CTA = AUDIO_END + 0.64;
const CTA_BAIXE = 5.12;                    // "Baixe" no tempos.json da chamada
const T_BAIXE = T_CTA + CTA_BAIXE - 0.12;
function scCelular(t) {
  const T0 = AUDIO_END + 0.2, abre = E.out(prog(t, T_CTA + 2.0, T_CTA + 2.6)), caps = prog(t, T_CTA + 2.4, T_CTA + 3.8) * 3;
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#EAF3FD"/><circle cx="540" cy="800" r="760" fill="url(#jzGlowW)" opacity="0.9"/>`;
  const rot = lerp(-7, -1.5, EZ.over(prog(t, T0, T0 + 0.5))) + Math.sin(t * 1.3) * 0.5;
  s += celularGrande(540, 780, 1.12, telaPlano(t, T0, { abre, caps }), { rot });
  const z = kfe(t, [[T0, 1.4], [T0 + 0.35, 0.98], [T_BAIXE, 1.08]], EZ.snap);
  return out(cam(s, 540, 780, z), { vig: 0.4 });
}
function cartaoPlano(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.15, 1.0)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.6, 1.1)), hd = E.out(prog(lt, 0.9, 1.3)), bd = pop(lt, 1.25, 0.45), gp = pop(lt, 1.45, 0.45), lg = E.out(prog(lt, 1.85, 2.25));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div style="opacity:${f1(prog(lt, 0.1, 0.3) * 100) / 100}"><div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px">Faça seu plano sob medida</div>
    <img class="play" src="assets/app-store-badge.svg" style="margin-top:70px;width:auto;height:166px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <img class="play" src="assets/google-play-badge.png" style="margin-top:17px;width:560px;opacity:${f1(clamp(gp) * 100) / 100};transform:scale(${f1(gp * 100) / 100})">
  </div>
  <div class="legal" style="opacity:${lg}">Apple, o logotipo da Apple e App Store são marcas da Apple Inc.,<br>registradas nos EUA e em outros países.<br>Google Play e o logotipo do Google Play são marcas da Google LLC.</div></div>`;
  const abre = E.out(prog(lt, 0, 0.42));
  const svg = abre >= 1 ? `<rect width="${W}" height="${H}" fill="${C.paper}"/>` : scCelular(t0 - 0.01).svg + `<circle cx="540" cy="900" r="${f1(1250 * abre)}" fill="${C.paper}"/>`;
  return { svg, html: corpo };
}
const scApp = (t) => cartaoPlano(t, T_BAIXE);
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png'];

// ------------------------------------------------------------------ linha do tempo (corte seco entre os planos)
const SCENES = [
  { a: 0, b: at(1), f: scPresepio, ref: null, dark: true },
  { a: at(1), b: at(2), f: scBiblia, ref: null, cut: true, dark: true },
  { a: at(2), b: at(3), f: scSala, ref: null, cut: true },
  { a: at(3), b: T_VISITA, f: scLeitura, ref: null, cut: true },
  { a: T_VISITA, b: T_PRIMEIRO, f: scPresepioPerto, ref: null, cut: true },
  { a: T_PRIMEIRO, b: at(5), f: scEstrebaria, ref: null, cut: true, dark: true },
  { a: at(5), b: T_PORQUE, f: scColocou, ref: 'Lucas 2:7', cut: true, dark: true },
  { a: T_PORQUE, b: at(6), f: scHospedaria, ref: null, cut: true, dark: true },
  { a: at(6), b: at(7), f: scCocho, ref: null, cut: true, dark: true },
  { a: at(7), b: T_NEM, f: scTexto, ref: null, cut: true, dark: true },
  { a: T_NEM, b: at(8), f: scBoiBurro, ref: null, cut: true, dark: true },
  { a: at(8), b: at(9), f: scSemMagos, ref: null, cut: true, dark: true },
  { a: at(9), b: T_CAMPOS, f: scPastores, ref: 'Lucas 2:8-16', cut: true, dark: true },
  { a: T_CAMPOS, b: at(10), f: scCampo, ref: null, cut: true, dark: true },
  { a: at(10), b: at(11), f: scViagem, ref: 'Mateus 2:1', cut: true, dark: true },
  { a: at(11), b: T_VIRAM, f: scCasaFora, ref: 'Mateus 2:11', cut: true, dark: true },
  { a: T_VIRAM, b: at(12), f: scViram, ref: null, cut: true, dark: true },
  { a: at(12), b: at(14), f: scCasaMenino, ref: null, cut: true, dark: true },
  { a: at(14), b: at(15), f: scTres, ref: null, cut: true, dark: true },
  { a: at(15), b: at(16), f: scPresentes, ref: 'Mateus 2:11', cut: true, dark: true },
  { a: at(16), b: at(17), f: scQuantos, ref: null, cut: true, dark: true },
  { a: at(17), b: at(18), f: scCoroas, ref: null, cut: true, dark: true },
  { a: at(18), b: at(19), f: scOriente, ref: 'Mateus 2:1', cut: true, dark: true },
  { a: at(19), b: at(20), f: scReiHerodes, ref: null, cut: true, dark: true },
  { a: at(20), b: at(21), f: scSombra, ref: null, cut: true, dark: true },
  { a: at(21), b: T_ONDE, f: scChegada, ref: 'Mateus 2:1-2', cut: true, dark: true },
  { a: T_ONDE, b: T_VIMOS, f: scPerguntaMago, ref: null, cut: true, dark: true },
  { a: T_VIMOS, b: at(22), f: scVimos, ref: null, cut: true, dark: true },
  { a: at(22), b: at(23), f: scPerturbado, ref: 'Mateus 2:3', cut: true, dark: true },
  { a: at(23), b: at(24), f: scCidade, ref: null, cut: true, dark: true },
  { a: at(24), b: T_PERG_ONDE, f: scConselho, ref: 'Mateus 2:4-5', cut: true, dark: true },
  { a: T_PERG_ONDE, b: at(25), f: scPerguntaOnde, ref: null, cut: true, dark: true },
  { a: at(25), b: at(26), f: scRolo, ref: null, cut: true, dark: true },
  { a: at(26), b: at(28), f: scMestres, ref: null, cut: true, dark: true },
  { a: at(28), b: at(29), f: scEstrada, ref: null, cut: true, dark: true },
  { a: at(29), b: T_QUIS, f: scSegredo, ref: 'Mateus 2:7-8', cut: true, dark: true },
  { a: T_QUIS, b: at(30), f: scPerguntaEstrela, ref: null, cut: true, dark: true },
  { a: at(30), b: T_PARA, f: scAvisem, ref: null, cut: true, dark: true },
  { a: T_PARA, b: at(31), f: scAdorarFalso, ref: null, cut: true, dark: true },
  { a: at(31), b: at(32), f: scCaminhoCasa, ref: 'Mateus 2:9-11', cut: true, dark: true },
  { a: at(32), b: at(33), f: scJubilo, ref: null, cut: true, dark: true },
  { a: at(33), b: at(34), f: scAdoram, ref: null, cut: true, dark: true },
  { a: at(34), b: at(35), f: scSonhoMagos, ref: 'Mateus 2:12', cut: true, dark: true },
  { a: at(35), b: at(36), f: scOutroCaminho, ref: null, cut: true, dark: true },
  { a: at(36), b: T_PROCURA, f: scAviso, ref: 'Mateus 2:13-14', cut: true, dark: true },
  { a: T_PROCURA, b: at(37), f: scProcura, ref: null, cut: true, dark: true },
  { a: at(37), b: at(38), f: scFuga, ref: null, cut: true, dark: true },
  { a: at(38), b: at(39), f: scFurioso, ref: 'Mateus 2:16', cut: true, dark: true },
  { a: at(39), b: T_BELEM, f: scOrdem, ref: null, cut: true, dark: true },
  { a: T_BELEM, b: at(40), f: scBelem, ref: null, cut: true, dark: true },
  { a: at(40), b: at(41), f: scConta, ref: null, cut: true, dark: true },
  { a: at(41), b: at(42), f: scNoiteCalma, ref: null, cut: true, dark: true },
  { a: at(42), b: at(43), f: scMedo, ref: null, cut: true, dark: true },
  { a: at(43), b: T_GENTE, f: scProcuraram, ref: null, cut: true, dark: true },
  { a: T_GENTE, b: at(44), f: scEncontrar, ref: null, cut: true, dark: true },
  { a: at(44), b: at(45), f: scVoceHoje, ref: null, cut: true, dark: true },
  { a: at(45), b: at(46), f: scVieram, ref: null, cut: true, dark: true },
  { a: at(46), b: AUDIO_END + 0.2, f: scEncontraram, ref: null, cut: true, dark: true },
  { a: AUDIO_END + 0.2, b: T_BAIXE, f: scCelular, ref: null, cut: true, dark: false, semCta: true },
  { a: T_BAIXE, b: DURATION + 1, f: scApp, ref: null, end: true, cut: true },
];

// ------------------------------------------------------------------ efeitos: [t (narração), 'nome' de assets/sons, volume 0 a 1, duração se for ambiente]
// O instante vem das próprias cenas; o tempos_som.cjs grava a lista em som.json para o som.py.
const SOM = (() => {
  const w = wtp, d = (a, b) => b - a;
  return [
    // o presépio, a Bíblia, a sala
    [0.0, 'grilos', 0.3, at(1)], [w(0, 'três') + 0.05, 'whoosh2', 0.3], [w(0, 'três') + 0.15, 'toque', 0.35],
    [at(1) + 0.1, 'pergaminho', 0.35], [w(1, 'desse') - 0.05, 'pergaminho', 0.5],
    [at(2), 'lenha', 0.3, d(at(2), T_PRIMEIRO + 0.3)], [w(2, 'presépio') - 0.1, 'toque', 0.3],
    [w(3, 'devagar'), 'pergaminho', 0.45], [w(3, 'imagina') + 0.1, 'whoosh2', 0.35],
    // a estrebaria, Lucas, a hospedaria, o cocho
    [fim(3) - 0.2, 'grilos', 0.45, d(fim(3) - 0.2, at(5))]   /* os grilos da estrebaria já entram na respiração antes do corte */, [w(4, 'estrebaria') - 0.05, 'baque', 0.35],
    [at(5), 'lenha', 0.25, d(at(5), T_PORQUE)], [w(5, 'colocou'), 'pano', 0.35],
    [T_PORQUE, 'cidade_manha', 0.25, d(T_PORQUE, at(6))], [w(5, 'lugar'), 'porta', 0.4],
    [at(6), 'comer', 0.35, d(at(6), at(7))], [w(6, 'animais'), 'ovelha', 0.35],
    [at(7), 'pergaminho', 0.35], [w(7, 'texto'), 'toque', 0.3], [w(7, 'boi') + 0.05, 'whoosh2', 0.3], [w(7, 'burrinho') + 0.05, 'whoosh2', 0.3],
    // os magos longe, os pastores, a viagem
    [at(8), 'grilos', 0.35, d(at(8), at(9))], [at(9) + 0.1, 'passos_terra', 0.35],
    [T_CAMPOS, 'grilos', 0.35, d(T_CAMPOS, at(10))], [T_CAMPOS + 0.1, 'brasas', 0.3, d(T_CAMPOS, at(10))], [T_CAMPOS + 0.4, 'ovelha', 0.3],
    [at(10), 'vento_deserto', 0.3, d(at(10), at(11))], [at(10) + 0.2, 'areia_passos', 0.35],
    [at(11), 'grilos', 0.3, d(at(11), T_VIRAM)], [w(11, 'casa') - 0.1, 'whoosh2', 0.35], [T_VIRAM, 'porta', 0.35], [T_VIRAM + 0.1, 'brasas', 0.2, d(T_VIRAM, at(12))],
    [w(12, 'casa') - 0.05, 'toque', 0.4], [w(13, 'menino') - 0.1, 'whoosh2', 0.4], [w(13, 'menino') + 0.2, 'luz_surge', 0.3],
    // quantos, os presentes, as coroas, o Oriente
    [w(14, 'três') - 0.05, 'whoosh2', 0.3], [w(15, 'ouro') - 0.05, 'moeda_cai', 0.45], [w(15, 'incenso') - 0.05, 'toque', 0.4], [w(15, 'mirra') - 0.05, 'potinho_a', 0.4],
    [at(16), 'vento_deserto', 0.3, d(at(16), at(17))], [at(16) + 0.3, 'caminhada_povo', 0.25, d(at(16), at(17))],
    [w(17, 'reis') - 0.05, 'whoosh2', 0.4], [w(17, 'reis') + 0.5, 'moeda_cai', 0.35],
    [at(18), 'grilos', 0.3, d(at(18), at(19))], [w(18, 'oriente') - 0.1, 'luz_surge', 0.4],
    // Herodes
    [at(19), 'tocha', 0.35, d(at(19), at(20))], [w(19, 'herodes') - 0.05, 'tambor', 0.55],
    [w(20, 'mostra') - 0.2, 'trevas_vento', 0.3, d(w(20, 'mostra') - 0.2, at(21))],
    [at(21), 'grilos', 0.3, d(at(21), T_ONDE)], [at(21) + 0.2, 'passos_terra', 0.4],
    [T_ONDE, 'tocha', 0.3, d(T_ONDE, at(22))], [w(21, 'rei') - 0.1, 'luz_surge', 0.3], [w(21, 'estrela') - 0.2, 'whoosh2', 0.3],
    [at(22), 'tocha', 0.3, d(at(22), at(23))], [w(22, 'perturbado') - 0.05, 'tambor', 0.5],
    [at(23), 'multidao', 0.25, d(at(23), at(24))],
    [at(24), 'tocha', 0.3, d(at(24), at(26))], [w(24, 'sacerdotes') - 0.3, 'passos_pedra', 0.35], [w(24, 'mestres') - 0.3, 'passos_pedra', 0.35],
    [at(25), 'pergaminho', 0.5], [w(27, 'endereço') - 0.05, 'baque', 0.4],
    [at(26), 'tocha', 0.3, d(at(26), at(28))],
    [at(28), 'grilos', 0.35, d(at(28), at(29))], [at(28) + 0.1, 'passos_terra', 0.4],
    [at(29), 'brasas', 0.3, d(at(29), T_QUIS)], [at(29) + 0.2, 'pano', 0.35],
    [T_QUIS, 'tocha', 0.3, d(T_QUIS, at(31))], [w(29, 'estrela') - 0.25, 'whoosh2', 0.3], [w(29, 'estrela') - 0.1, 'luz_surge', 0.35],
    // a estrela, a casa, o sonho
    [at(31), 'grilos', 0.35, d(at(31), at(32))], [at(31), 'passos_terra', 0.4], [w(31, 'parar') - 0.1, 'luz_surge', 0.4],
    [w(32, 'júbilo') - 0.05, 'ceu_abre', 0.4],
    [at(33), 'brasas', 0.25, d(at(33), at(34))], [w(33, 'prostramse') - 0.05, 'pano', 0.4], [w(33, 'abrem') - 0.05, 'moedas', 0.4],
    [at(34), 'grilos', 0.35, d(at(34), at(35))], [w(34, 'sonho') - 0.3, 'ceu_abre', 0.45],
    [at(35), 'passaros', 0.3, d(at(35), at(36))], [at(35), 'passos_terra', 0.35],
    [at(36), 'grilos', 0.3, d(at(36), T_PROCURA)], [w(36, 'anjo') - 0.3, 'ceu_abre', 0.45],
    [T_PROCURA, 'tochas_multidao', 0.3, d(T_PROCURA, at(37))], [T_PROCURA + 0.2, 'passos_b', 0.4],
    [at(37), 'grilos', 0.35, d(at(37), at(38))], [at(37), 'passos_terra', 0.4],
    // a fúria
    [at(38), 'trovao', 0.4], [w(38, 'furioso') + 0.1, 'baque', 0.6], [w(38, 'furioso') + 0.1, 'tambor', 0.5],
    [at(39), 'tocha', 0.35, d(at(39), T_BELEM)], [w(39, 'manda') - 0.05, 'slam', 0.55], [w(39, 'manda') + 0.3, 'passos_b', 0.4],
    [T_BELEM, 'vento_a', 0.35, d(T_BELEM, at(40))],
    [w(40, 'dois') - 0.06, 'baque', 0.5], [w(40, 'dois') + 0.28, 'baque', 0.5], [w(40, 'magos') - 0.3, 'whoosh2', 0.3],
    // o fim
    [at(41), 'lenha', 0.2, d(at(41), at(42))],
    [at(42), 'tocha', 0.3, d(at(42), at(43))], [w(42, 'medo') - 0.1, 'coracao', 0.5],
    [at(43), 'vento_deserto', 0.3, d(at(43), T_GENTE)], [T_GENTE, 'grilos', 0.3, d(T_GENTE, at(44))], [w(43, 'encontrar') - 0.1, 'luz_surge', 0.4],
    [at(44), 'lenha', 0.2, d(at(44), at(45))], [w(44, 'lembra') - 0.2, 'luz_surge', 0.35],
    [at(45), 'vento_deserto', 0.3, d(at(45), at(46))], [at(46), 'brasas', 0.25, d(at(46), AUDIO_END + 0.2)],
    // a chamada e o cartão
    [AUDIO_END + 0.2, 'whoosh2', 0.4], [T_CTA + 2.0, 'notificacao', 0.35], [T_BAIXE, 'whoosh2', 0.45], [T_BAIXE + 1.25, 'toque', 0.4], [T_BAIXE + 1.45, 'toque', 0.3],
  ].filter((c) => c[2] > 0.001);
})();
