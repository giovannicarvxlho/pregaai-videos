// ====================================================================== pecas.js (magos-casa)
// Peças do curto "A visita dos magos não é como você imagina" (vertical, 1080×1920; Lucas 2:7-8; Mateus 2:1-16), no estilo do
// "Davi contra Golias": ator de corpo inteiro e cenário em camadas (episodios/davi-golias/cenas/cine.js e pecas.js, que o
// montar.cjs carrega antes deste arquivo). Aqui ficam os personagens, os objetos e os cenários deste episódio e a câmera em pé.
// Regras: uma ideia por plano, mãos sem dedos, braço que não atravessa nada, nada de auréola, de anjo com asas nem de violência na tela.

// O gancho padrão (Gasoek 92px) ocupa 8,7% da tela com esta frase; o pedido é no máximo 7%. Só neste episódio, 80px.
document.head.insertAdjacentHTML('beforeend', '<style>.gancho { font-size: 80px; }</style>');

// ---------------------------------------------------------------------- cores dos personagens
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

// ---------------------------------------------------------------------- objetos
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
// rolo de pergaminho na mão (aberto = 0 a 1)
const rolo = (abre = 0) => (x, y) => {
  const w = 30 + 190 * abre;
  return `<g transform="translate(${f1(x)} ${f1(y - 10)})"><rect x="${f1(-w / 2)}" y="-56" width="${f1(w)}" height="112" fill="#F1E3C2" ${stk(5)}/>` +
    (abre > 0.4 ? [0, 1, 2, 3].map((i) => `<line x1="${f1(-w / 2 + 22)}" y1="${-30 + i * 20}" x2="${f1(w / 2 - 22 - (i % 2) * 30)}" y2="${-30 + i * 20}" stroke="#A89878" stroke-width="5" stroke-linecap="round"/>`).join('') : '') +
    `<rect x="${f1(-w / 2 - 14)}" y="-70" width="28" height="140" rx="12" fill="#B98B5E" ${stk(5)}/><rect x="${f1(w / 2 - 14)}" y="-70" width="28" height="140" rx="12" fill="#B98B5E" ${stk(5)}/></g>`;
};
function casaFora(x, base, s, luz = 1, o = {}) {
  let g = `<circle cx="0" cy="-160" r="520" fill="url(#jzGlow)" opacity="${r3(0.45 * luz)}"/>`;
  g += `<rect x="-260" y="-300" width="520" height="300" fill="#C9AE8C" ${stk(7)}/><rect x="120" y="-297" width="137" height="294" fill="#A88E6E"/>`;
  g += `<rect x="-282" y="-322" width="564" height="32" rx="8" fill="#8A6A4D" ${stk(6)}/><rect x="-200" y="-372" width="120" height="50" fill="#C9AE8C" ${stk(6)}/>`;
  g += `<path d="M -60 0 L -60 -150 C -60 -200 60 -200 60 -150 L 60 0 Z" fill="${luz > 0.5 ? '#FFE3A3' : '#2A2018'}" ${stk(6)}/>`;
  if (o.dentro) g += `<clipPath id="mcPorta"><path d="M -54 -4 L -54 -150 C -54 -194 54 -194 54 -150 L 54 -4 Z"/></clipPath><g clip-path="url(#mcPorta)">${o.dentro}</g>`;
  g += [-200, 150].map((dx) => `<rect x="${dx}" y="-240" width="60" height="70" rx="8" fill="${luz > 0.5 ? '#FFD27A' : '#2A2018'}" ${stk(5)}/>`).join('');
  return G(x, base, s, g);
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
function arvore(x, base, s, t) {
  let g = `<rect x="-20" y="-60" width="40" height="70" fill="#6B4A33" ${stk(5)}/>`;
  [[-200, -60], [-160, -230], [-115, -390]].forEach(([w, y]) => { g += `<path d="M ${w} ${y} L 0 ${y - 260} L ${-w} ${y} Z" fill="#2E6B4E" ${stk(6)}/>`; });
  const cores = ['#FFD27A', '#F07A6E', '#6FB1FC', '#FFF1B0'];
  for (let i = 0; i < 18; i++) { const r = rng(i * 11 + 2), yy = -80 - r() * 520, ww = (yy + 650) * 0.32, xx = (r() * 2 - 1) * ww * 0.8, on = 0.55 + 0.45 * Math.sin(t * 4 + i * 1.7); g += `<circle cx="${f1(xx)}" cy="${f1(yy)}" r="11" fill="${cores[i % 4]}" opacity="${r3(on)}" ${stk(3)}/>`; }
  return G(x, base, s, g);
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
const bibliaMao = (aberta = 0, folha = 0) => (x, y) => {
  if (!aberta) return `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-62" y="-86" width="124" height="172" rx="10" fill="#5A2A2A" ${stk(5)}/><path d="M 0 -50 L 0 40 M -30 -18 L 30 -18" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/></g>`;
  let g = `<g transform="translate(${f1(x - 10)} ${f1(y - 50)})"><path d="M -150 -70 Q -76 -90 0 -66 Q 76 -90 150 -70 L 150 60 Q 76 40 0 64 Q -76 40 -150 60 Z" fill="#5A2A2A" ${stk(5)}/>`;
  g += `<path d="M -140 -64 Q -70 -82 0 -60 L 0 56 Q -70 34 -140 52 Z" fill="#FBF7EE" ${stk(4)}/><path d="M 140 -64 Q 70 -82 0 -60 L 0 56 Q 70 34 140 52 Z" fill="#FBF7EE" ${stk(4)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-120" y1="${-40 + i * 18}" x2="-20" y2="${-34 + i * 18}" stroke="#C9C2B6" stroke-width="4"/><line x1="20" y1="${-34 + i * 18}" x2="120" y2="${-40 + i * 18}" stroke="#C9C2B6" stroke-width="4"/>`;
  if (folha > 0 && folha < 1) { const k = Math.cos(folha * Math.PI); g += `<path d="M 0 -60 Q ${f1(70 * k)} ${f1(-80 + 10 * Math.abs(k) - 30 * (1 - Math.abs(k)))} ${f1(140 * k)} ${f1(-64 - 26 * (1 - Math.abs(k)))} L ${f1(140 * k)} ${f1(52 - 26 * (1 - Math.abs(k)))} Q ${f1(70 * k)} 34 0 56 Z" fill="#FFFFFF" ${stk(4)}/>`; }
  return g + '</g>';
};

// ====================================================================== estilo novo: câmera em pé, noite, personagens e cenários
const wtp = (i, w) => wt(i, w);                 // instante da palavra (o wt do pecas.js do davi-golias)
const W_ = (i, w) => wt(i, w) - 0.12;           // corte dentro da frase: um pouco antes da palavra
const MG_DEFS = `<defs>
  <linearGradient id="mgCeuN" gradientUnits="userSpaceOnUse" x1="0" y1="-420" x2="0" y2="760"><stop offset="0" stop-color="#0B1030"/><stop offset="0.5" stop-color="#1B2456"/><stop offset="0.82" stop-color="#3C3C78"/><stop offset="1" stop-color="#7A5A86"/></linearGradient>
  <linearGradient id="mgCeuAurora" gradientUnits="userSpaceOnUse" x1="0" y1="-420" x2="0" y2="760"><stop offset="0" stop-color="#3A4C8A"/><stop offset="0.5" stop-color="#C58A8E"/><stop offset="0.85" stop-color="#F6BE7C"/><stop offset="1" stop-color="#FFE4AE"/></linearGradient>
  <filter id="mgNoite" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.40 0.06 0.04 0 0.015  0.05 0.44 0.07 0 0.03  0.08 0.14 0.66 0 0.07  0 0 0 1 0"/></filter>
  <filter id="mgNoiteB" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.40 0.06 0.04 0 0.015  0.05 0.44 0.07 0 0.03  0.08 0.14 0.66 0 0.07  0 0 0 1 0"/><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="mgNoiteA" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.72 0.04 0.02 0 0.01  0.03 0.72 0.05 0 0.015  0.05 0.08 0.86 0 0.04  0 0 0 1 0"/></filter>
  <filter id="mgCinza" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0.06"/></filter>
  <radialGradient id="mgQuente" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD58A" stop-opacity="0.95"/><stop offset="0.45" stop-color="#FFB45A" stop-opacity="0.4"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient>
  <radialGradient id="mgVerm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FF5A3C" stop-opacity="0.7"/><stop offset="1" stop-color="#C0302A" stop-opacity="0"/></radialGradient>
  <linearGradient id="mgParede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9AE86"/><stop offset="1" stop-color="#E4CFA8"/></linearGradient>
  <linearGradient id="mgPisoCasa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B99468"/><stop offset="1" stop-color="#8E6C48"/></linearGradient>
  <linearGradient id="mgPeLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.5" stop-color="#000" stop-opacity="0.34"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient>
  <linearGradient id="mgAlto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.42"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
</defs>`;

// ---------------------------------------------------------------------- câmera em pé
// O mundo é o mesmo do cine.js (chão dos atores em y ~930, horizonte em ~700). O quadro é 1080×1920 e o ponto que a
// câmera olha cai em (540, 900): acima do meio, porque a legenda ocupa a faixa de baixo (y 1290 a 1450).
const SXV = 540, SYV = 900;
function filmarV(camadas, cx, cy, z, treme = [0, 0]) {
  let s = '';
  cx += (Math.sin(AGORA * 0.83) * 3.2 + Math.sin(AGORA * 2.1) * 1.1) / z; cy += (Math.cos(AGORA * 0.67) * 2.4 + Math.sin(AGORA * 1.7) * 0.9) / z; z *= 1 + Math.sin(AGORA * 0.5) * 0.004;
  for (const L of camadas) {
    if (!L || !L.svg) continue;
    const zk = 1 + (z - 1) * Math.min(1.25, L.k), px = 960 + (cx - 960) * L.k, py = 540 + (cy - 540) * L.k;
    s += `<g transform="translate(${f1(SXV + treme[0] * L.k)} ${f1(SYV + treme[1] * L.k)}) scale(${r3(zk)}) translate(${f1(-px)} ${f1(-py)})"${L.filtro ? ` filter="url(#${L.filtro})"` : ''}>${L.svg}</g>`;
  }
  return s;
}
// enquadra: o ponto x no meio, o y de cima em 400 da tela e o de baixo em 1230 (acima da legenda)
const enq = (x, yTopo, yBase, topo = 400) => { const z = (1230 - topo) / (yBase - yTopo); return [x, yTopo + (SYV - topo) / z, z]; };
// corpo inteiro de um ator de escala s com os pés em y 930; rosto: fecha na cabeça do ator (id)
const corpoV = (x, s = 1, folga = 40) => enq(x, 930 - 470 * s - folga, 930 + 20);
const rostoV = (id, z = 2.6, dx = 0, dy = 40) => [ULT[id].cab[0] + dx, ULT[id].cab[1] + dy, z];
// acabamento: cor funda, tom, vinheta e a sombra debaixo da legenda. o: tom, tomOp, vig, verm (0..1: luz vermelha), claro (cartão)
const acabarV = (svg, o = {}) => ({ svg: BONECO_DEFS + CINE_DEFS + MG_DEFS + `<g filter="url(#dcFunda)">${svg}</g>` +
  `<rect x="0" y="0" width="${W}" height="${H}" fill="${o.tom || '#F2B66A'}" opacity="${o.tomOp ?? 0.1}" style="mix-blend-mode:soft-light"/>` +
  (o.verm ? `<rect x="0" y="0" width="${W}" height="${H}" fill="#C0302A" opacity="${r3(o.verm * (0.16 + 0.04 * Math.sin(AGORA * 9)))}" style="mix-blend-mode:multiply"/>` : '') +
  `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="url(#dcVig)" opacity="${o.vig ?? 0.9}"/><rect x="0" y="0" width="${W}" height="520" fill="url(#mgAlto)" opacity="${o.alto ?? 0.5}"/><rect x="0" y="1130" width="${W}" height="${H - 1130}" fill="url(#mgPeLeg)"/>`, html: '' });
const NOITE = { tom: '#5A78D8', tomOp: 0.16, vig: 1.1 }, QUENTE = { tom: '#FFB45A', tomOp: 0.2, vig: 1.0 }, PALACIO = { tom: '#D8503A', tomOp: 0.16, vig: 1.25 }, DIA = { tom: '#F2B66A', tomOp: 0.12, vig: 0.9 };
// luz quente (lamparina, porta, fogo), para somar por cima da cena de noite
const luzQ = (x, y, r, op = 0.8, id = 'mgQuente') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}" style="mix-blend-mode:screen"/>` : '');

// plano em pé: PlV(a, b, { set(t,p,u) → camadas, meio (atrás dos atores), at (atores), luz (por cima dos atores), frente (primeiro plano),
//   cam: [[cx,cy,z],[cx,cy,z]] | (t,p,u) → [cx,cy,z,treme], noite: true escurece os atores, fim: opções do acabarV, por: svg por cima }, ref)
function PlV(a, b, o, ref) {
  P(a, b, (t) => {
    const p = prog(t, a, b), u = t - a, L = o.set(t, p, u).slice();
    if (o.meio) L.push(camada(o.meioK || 0.9, o.meio(t, p, u), o.meioF !== undefined ? o.meioF : o.noite ? 'mgNoiteA' : null));
    L.push(camada(1, o.at ? o.at(t, p, u) : '', o.atF ? o.atF(t, p, u) : o.noite ? 'mgNoiteA' : null));
    if (o.luz) L.push(camada(1, o.luz(t, p, u)));
    if (o.frente) L.push(camada(o.frenteK || 1.4, o.frente(t, p, u), o.frenteF !== undefined ? o.frenteF : 'dcBlur5'));
    const c = typeof o.cam === 'function' ? o.cam(t, p, u) : mixPose(o.cam[0], o.cam[1], (o.ez || E.inOut)(p));
    const fo = typeof o.fim === 'function' ? o.fim(t, p, u) : o.fim || (o.noite ? NOITE : DIA);
    return acabarV(filmarV(L, c[0], c[1], c[2], c[3] || [0, 0]) + (o.por ? o.por(t, p, u) : ''), fo);
  }, ref || null);
}

// ---------------------------------------------------------------------- poses
const SENTA = { quadril: [-14, 96], tronco: -3, peN: [64, 0, 0], peT: [92, 0, 0], brN: { ang: [26, 78] }, brT: { ang: [30, 82] } };
const AJOELHA = { quadril: [-30, 96], tronco: 12, cab: 0, peN: [-120, 0, 60], peT: [40, 0, 0], brN: { ang: [20, 60] }, brT: { ang: [26, 66] } };
const PROSTRA = { quadril: [-50, 118], tronco: 66, cab: -22, peN: [-160, 0, 70], peT: [-130, 0, 70], brN: { to: [170, -34] }, brT: { to: [196, -34] } };
// anda sem escorregar: x de partida, escala, tempo desde o começo e passos por segundo
const andar = (x0, s, u, vel = 0.8, dir = 1) => { const ph = u * vel; return { ph, x: x0 + dir * ph * porCiclo(62, s, 0.58), pose: passo(ph) }; };

// ---------------------------------------------------------------------- personagens (ator do cine.js)
const peleF = (h) => mix(h, '#DDBFA4', 0.42);
const comPele = (c) => ({ ...c, skin: peleF(c.skin) });
const joia = (cor = '#E4B750') => `<circle cx="14" cy="-50" r="10" fill="${cor}" ${stk(4)}/><circle cx="14" cy="-50" r="4" fill="#FFF6DC"/>`;
const CAPA_MAGO = ['#7A3A2E', '#3D2A5E', '#1F4A42'];
// os magos (Mateus 2:1): de turbante, túnica comprida e capa de viagem; i = 0, 1, 2
function magoC(i, o = {}) {
  return ator({ id: 'mg' + i, tipo: 'longa', alt: [1.04, 1.0, 0.96][i], larg: [1.06, 1, 1][i], ...o, c: { ...comPele(MAGO[i]), rubor: false, beardLen: [12, 20, 0][i], ...(o.c || {}) },
    extra: { costas: o.semCapa ? null : capaC(CAPA_MAGO[i], o.vento || 0), cabeca: o.coroa ? `<g transform="translate(0 ${f1(o.coroaDy || 0)}) rotate(${f1(o.coroaRot || 0)})" opacity="${r3(o.coroaOp ?? 1)}">${coroaC()}</g>` : joia(), ...(o.extra || {}) } });
}
// o presente na mão da frente: baú de ouro, pote de incenso, pote de mirra
const presente = (i, abre = 0) => (x, y) => (i === 0 ? bau(x, y + 34, 0.6, abre) : pote(x, y + 36, 0.6, i === 1 ? '#CDBBA6' : '#8A5A6E'));
const LEVA = { brN: { ang: [34, 96] } };        // braço da frente dobrado, segurando o presente diante do corpo
const mariaC = (o = {}) => ator({ id: 'ma', tipo: 'longa', alt: 0.92, larg: 0.92, ...o, c: { ...comPele(MARIA), rubor: true, ...(o.c || {}) } });
const joseC = (o = {}) => ator({ id: 'jo', tipo: 'longa', alt: 1.02, ...o, c: { ...comPele(JOSE), rubor: false, beardLen: 10, ...(o.c || {}) } });
// o menino (Mateus 2:11: "o menino", já não é recém-nascido): pequeno, de túnica curta
const meninoC = (o = {}) => ator({ id: 'me', tipo: 'tunica', alt: 0.46, larg: 0.74, cab: 1.02, braco: 0.9, ...o, c: { ...comPele(MENINO), rubor: true, ...(o.c || {}) } });
function herodesC(o = {}) {
  return ator({ id: 'he', tipo: 'longa', alt: 1.04, larg: 1.14, ...o, c: { ...comPele(HERODES), rubor: false, beardLen: 14, sash: '#E4B750', browW: 9, ...(o.c || {}) },
    extra: { costas: capaC('#4A1E3A', 0), cabeca: `<g transform="rotate(${f1(o.coroaRot || 0)})">${coroaC()}</g>`, ...(o.extra || {}) } });
}
const pastorM = (i, o = {}) => ator({ id: 'pt' + i, tipo: 'longa', alt: [1.0, 0.94][i % 2], ...o, c: { ...comPele(PASTOR(i)), rubor: false, beardLen: 10, ...(o.c || {}) } });
const sacerdoteC = (i, o = {}) => ator({ id: 'sc' + i, tipo: 'longa', alt: 1.0, ...o, c: { ...comPele(SACERDOTE(i)), rubor: false, ...(o.c || {}) } });
const escribaC = (i, o = {}) => ator({ id: 'eb' + i, tipo: 'longa', alt: [1.0, 0.95, 1.03][i % 3], ...o, c: { ...comPele(ESCRIBA(i)), rubor: false, beardLen: 12, ...(o.c || {}) } });
const elmoH = () => `<path d="M -66 -18 C -74 -104 72 -108 64 -22 Q 0 -46 -66 -18 Z" fill="url(#dcBronze)" ${stk(6)}/><path d="M -64 -28 Q 0 -54 62 -32" fill="none" stroke="#7E5420" stroke-width="7" stroke-linecap="round"/><path d="M -30 -92 Q 0 -150 40 -96 Z" fill="#B23A3A" ${stk(5)}/>`;
const soldadoH = (i, o = {}) => ator({ id: 'sh' + i, tipo: 'guerreiro', alt: 1.04, larg: 1.06, pernaCor: peleF(SOLDADO(i).skin), ...o, c: { ...comPele(SOLDADO(i)), rubor: false, beardLen: 6, ...(o.c || {}) }, extra: { costas: capaC('#8C2F2F', 0), cabeca: elmoH(), ...(o.extra || {}) } });
const povoC = (i, o = {}) => ator({ id: 'pv' + i, tipo: 'longa', alt: [0.98, 0.92, 1.02, 0.95][i % 4], ...o, c: { ...comPele(IRMAO(i)), hairType: i % 2 ? 'cloth' : 'short', cloth: ['#C9BBAE', '#8A7356'][i % 2], band: '#5E4A36', rubor: false, ...(o.c || {}) } });
// hoje: a mãe (cabelo comprido, blusa vermelha e calça) e o filho
const cabeloLongo = (cor) => ({ CH }) => `<path d="M ${f1(CH[0] - 58)} ${f1(CH[1] - 80)} C ${f1(CH[0] - 84)} ${f1(CH[1] - 10)} ${f1(CH[0] - 70)} ${f1(CH[1] + 50)} ${f1(CH[0] - 44)} ${f1(CH[1] + 84)} L ${f1(CH[0] + 26)} ${f1(CH[1] + 70)} L ${f1(CH[0] + 30)} ${f1(CH[1] - 70)} Z" fill="${cor}" ${stk(6)}/>`;
const maeC = (o = {}) => ator({ id: 'mae', tipo: 'tunica', alt: 0.96, larg: 0.92, pernaCor: '#2E3A52', ...o, c: { skin: peleF(MAE.skin), hair: MAE.hair, hairType: 'short', robe: '#B5484E', sash: '#B5484E', trim: '#8E343A', shoe: '#3A2A22', rubor: true, ...(o.c || {}) }, extra: { costas: cabeloLongo(MAE.hair), ...(o.extra || {}) } });
const filhoC = (o = {}) => ator({ id: 'fi', tipo: 'tunica', alt: 0.62, larg: 0.8, cab: 1.02, pernaCor: '#3A4660', ...o, c: { skin: peleF(FILHO.skin), hair: FILHO.hair, hairType: 'short', robe: '#2E6B9E', sash: '#2E6B9E', trim: '#F3D36B', shoe: '#2A2A2A', rubor: true, ...(o.c || {}) } });
const cajadoM = cajadoC({ emb: 210, cima: 230 });
const lancaM = lancaC({ ang: 3, emb: 250, cima: 330 });

// ---------------------------------------------------------------------- cenários em camadas
const estrelasN = () => memo('mgEstrelas', () => { const r = rng(17); let s = ''; for (let i = 0; i < 170; i++) { const x = 250 + r() * 1420, y = -420 + r() * 1080, k = r(); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.4 + k * k * 3.2)}" fill="#FFF6DC" opacity="${f1(0.35 + r() * 0.6)}"/>`; } return s; });
// céu de noite. o.estrela: [x, y, escala, brilho] (no céu: o meio do quadro é x 960, y 540); o.lua: [x, y]; o.ceu: id do gradiente
function ceuNoiteC(t, o = {}) {
  const L = [camada(0, `<rect x="-4000" y="-4000" width="10000" height="9000" fill="url(#${o.ceu || 'mgCeuN'})"/>`), camada(0.02, `<g opacity="${r3((o.estrelasOp ?? 1) * (0.86 + 0.14 * Math.sin(t * 2.3)))}">${estrelasN()}</g>` + (o.lua ? `<circle cx="${o.lua[0]}" cy="${o.lua[1]}" r="230" fill="url(#jzGlowW)" opacity="0.4"/><circle cx="${o.lua[0]}" cy="${o.lua[1]}" r="56" fill="#F3EFE8" ${stk(4)}/>` : ''))];
  if (o.estrela) L.push(camada(o.estrelaK ?? 0.05, estrela(o.estrela[0], o.estrela[1], o.estrela[2] || 0.6, t, { glow: o.estrela[3] ?? 0.8 })));
  return L;
}
const deNoite = (L, n = 2) => L.slice(n).map((l) => camada(l.k, l.svg, l.filtro ? 'mgNoiteB' : 'mgNoite'));
// campo de Belém de noite (Lucas 2:8) e de dia
const campoNoiteC = (t, o = {}) => [...ceuNoiteC(t, o), ...deNoite(belemC(t, { foco: o.foco }))];
// deserto: dunas e serras; o.ceu: 'dcCeuTarde' | 'dcCeu' | 'mgCeuAurora'; de noite com desertoNoiteC
function desertoC(t, o = {}) {
  const L = o.ceu === 'mgCeuAurora' ? [camada(0, `<rect x="-4000" y="-4000" width="10000" height="9000" fill="url(#mgCeuAurora)"/>`), camada(0.04, `<circle cx="${(o.sol || [700, 640])[0]}" cy="${(o.sol || [700, 640])[1]}" r="520" fill="url(#dcSol)"/><circle cx="${(o.sol || [700, 640])[0]}" cy="${(o.sol || [700, 640])[1]}" r="60" fill="#FFF3CC"/>`)]
    : ceuC({ ceu: o.ceu || 'dcCeuTarde', sol: o.sol || [1220, 400], nuvem: '#FBE3C2', nuvem2: '#FFF0D8' });
  L.push(camada(0.1, memo('dserra', () => serras(41, 560, 120, '#B99AA6') + serras(42, 610, 80, '#CFA892'))));
  L.push(camada(0.35, memo('dduna1', () => `<path d="M -3000 670 C -2000 580 -1200 660 -400 610 C 300 570 900 660 1700 610 C 2500 560 3300 650 5000 610 L 5000 1500 L -3000 1500 Z" fill="#E2BD8A" ${stk(4)}/><rect x="-3000" y="600" width="8000" height="140" fill="url(#dcNevoa)" opacity="0.45"/>`)));
  L.push(camada(0.65, memo('dduna2', () => `<path d="M -3000 720 C -1900 650 -900 730 0 680 C 800 640 1500 720 2300 670 C 3100 630 4000 700 5000 680 L 5000 1500 L -3000 1500 Z" fill="#D6AC74" ${stk(4)}/>`)));
  L.push(camada(1, memo('dchao', () => terreno(91, 715, { pedras: 12, tufos: 8 }))));
  return L;
}
const desertoNoiteC = (t, o = {}) => [...ceuNoiteC(t, o), ...deNoite(desertoC(t, {}))];
// a casa de Belém por fora, de noite (Mateus 2:11). o.casa: [x, escala]; o.luz: 0..1 (janelas acesas); o.dentro: svg visto pela porta
function casaForaC(t, o = {}) {
  const [cx, ck] = o.casa || [960, 1.5];
  return [...ceuNoiteC(t, o), ...deNoite(belemC(t, {})).slice(0, 2), camada(1, memo('pastoN', () => pasto(51, 700)), 'mgNoite'), camada(1, casaFora(cx, 912, ck, o.luz ?? 1, { dentro: o.dentro }) + (o.porta ? `<g transform="translate(${cx} 912) scale(${ck})"><path d="M -60 0 L -60 -150 C -60 -200 60 -200 60 -150 L 60 0 Z" fill="#6B4A33" ${stk(6)} opacity="${r3(o.porta)}"/></g>` : ''), 'mgNoiteA')];
}
// dentro da casa: parede de reboco, janela com a estrela, piso e tapete. o.janX: x da janela; o.semTapete
function casaIntC(t, o = {}) {
  const jx = o.janX ?? 1210, id = 'mgJan' + (UID++);
  const parede = memo('mgParede', () => { const r = rng(9); let s = `<rect x="-3000" y="-2600" width="8000" height="3490" fill="url(#mgParede)"/>`; for (let i = 0; i < 46; i++) s += `<path d="M ${f1(200 + r() * 1500)} ${f1(-100 + r() * 900)} q 14 -6 28 0" fill="none" stroke="#B89A74" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`; return s + `<rect x="-3000" y="820" width="8000" height="70" fill="#B39468"/>`; });
  const jan = `<rect x="${jx}" y="330" width="210" height="250" rx="16" fill="#141A3A" ${stk(8)}/><clipPath id="${id}"><rect x="${jx}" y="330" width="210" height="250" rx="16"/></clipPath><g clip-path="url(#${id})">${estrela(jx + 105, 430, 0.4, t, { glow: 0.55 })}</g><rect x="${jx - 14}" y="574" width="238" height="26" rx="8" fill="#8A6A4D" ${stk(6)}/>`;
  const piso = memo('mgPiso' + (o.semTapete ? 0 : 1), () => `<rect x="-3000" y="886" width="8000" height="1700" fill="url(#mgPisoCasa)"/><path d="M -3000 886 L 5000 886" ${stk(6)}/>` + (o.semTapete ? '' : `<path d="M 520 900 L 1400 900 L 1560 1140 L 360 1140 Z" fill="#8E3A3A" ${stk(6)}/><path d="M 570 920 L 1350 920 L 1470 1110 L 450 1110 Z" fill="none" stroke="#E4B750" stroke-width="7"/>`));
  return [camada(0.94, parede + (o.semJanela ? '' : jan)), camada(1, piso)];
}
// o palácio de Herodes: parede vinho, colunas, tochas, piso escuro e tapete. o.trono: x; o.jan: x da janela em arco (com a estrela)
function palacioC(t, o = {}) {
  const parede = memo('mgPal', () => { let s = `<rect x="-3000" y="-2600" width="8000" height="3490" fill="#431F28"/>`; for (let r = 0; r < 9; r++) for (let c = 0; c < 16; c++) { const x = c * 150 - (r % 2) * 75 - 200, y = 60 + r * 96; s += `<path d="M ${x} ${y - 20} l 20 20 l -20 20 l -20 -20 Z" fill="#54262F" opacity="0.85"/>`; } return s + `<rect x="-3000" y="-2600" width="8000" height="2560" fill="#2A121A"/><rect x="-3000" y="-44" width="8000" height="26" fill="url(#jzGold)" ${stk(4.5)}/>`; });
  const col = (x) => `<rect x="${x - 60}" y="-18" width="120" height="906" fill="#7A4242" ${stk(7)}/><rect x="${x + 14}" y="-15" width="43" height="900" fill="#000" opacity="0.22"/><rect x="${x - 76}" y="840" width="152" height="48" rx="8" fill="#5A2E30" ${stk(6)}/>`;
  let s = parede + (o.cols || [330, 1590]).map(col).join('');
  if (o.jan != null) { const jx = o.jan, id = 'mgJanP' + (UID++), d = `M ${jx - 120} 700 L ${jx - 120} 380 A 120 120 0 0 1 ${jx + 120} 380 L ${jx + 120} 700 Z`; s += `<path d="${d}" fill="#141A3A" ${stk(8)}/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${estrela(jx, 440, 0.48, t, { glow: o.janGlow ?? 0.7 })}</g>`; }
  (o.tochas || [560, 1360]).forEach((x, i) => { s += tocha(x, 420, t, i); });
  if (o.trono != null) s += trono(o.trono, 900, 0.74);
  const piso = memo('mgPisoPal', () => { let p = `<rect x="-3000" y="886" width="8000" height="1700" fill="url(#jzPiso)"/><path d="M -3000 886 L 5000 886" ${stk(6)}/>`; for (let i = -8; i <= 20; i++) p += `<line x1="${960 + (i - 6) * 150}" y1="886" x2="${960 + (i - 6) * 520}" y2="1700" stroke="#1A0D12" stroke-width="4" opacity="0.55"/>`; return p + `<path d="M 780 892 L 1140 892 L 1420 1700 L 500 1700 Z" fill="#7A2E3A" ${stk(6)}/>`; });
  return [camada(0.94, s), camada(1, piso)];
}
// o portão de Jerusalém, de noite (Mateus 2:1)
const chaoNoite = (seed = 95) => camada(1, memo('mgChaoN' + seed, () => { const r = rng(seed); let g = `<rect x="-3000" y="886" width="8000" height="1700" fill="#34304E"/><path d="M -3000 886 L 5000 886" ${stk(5)}/>`; for (let i = 0; i < 30; i++) { const y = 900 + Math.pow(r(), 1.4) * 420, k = (y - 890) / 420, x = 200 + r() * 1600, w = 8 + k * 22; g += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(w * 0.5)}" fill="#48446A" stroke="${OL}" stroke-width="${f1(1.5 + k * 2)}"/>`; } return g; }));
const portaoC = (t, o = {}) => [...ceuNoiteC(t, o), camada(0.9, jerusalem(o.x ?? 960, 900, o.s ?? 1.5, t)), chaoNoite(95)];
// uma rua de Jerusalém, de noite: casas com janelas acesas
const ruaC = (t, o = {}) => [...ceuNoiteC(t, o), camada(0.6, [[300, 0.9], [760, 1.05], [1240, 0.95], [1700, 1.1]].map(([x, k]) => casaFora(x, 880, k, 1)).join(''), 'mgNoiteA'), camada(0.9, casaFora(520, 905, 1.45, 1) + casaFora(1500, 905, 1.55, 1)), chaoNoite(97)];
// a sala de hoje: parede, janela de noite, luzinhas, árvore e piso de madeira. o.noite: luz apagada
function salaC(t, o = {}) {
  const noite = o.noite || 0, id = 'mgJanS' + (UID++), jx = o.janX ?? 1130;
  let s = `<rect x="-3000" y="-2600" width="8000" height="3490" fill="${noite ? '#3E3852' : '#E9DCC6'}"/>`;
  s += `<rect x="${jx}" y="200" width="340" height="430" rx="14" fill="#141A3A" ${stk(8)}/><clipPath id="${id}"><rect x="${jx}" y="200" width="340" height="430" rx="14"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${jx - 700} 300) scale(0.9)">${estrelasN()}</g>${o.estrela != null ? estrela(jx + 210, 330, 0.5, t, { glow: o.estrela }) : ''}</g><line x1="${jx + 170}" y1="200" x2="${jx + 170}" y2="630" ${stk(7)}/><line x1="${jx}" y1="415" x2="${jx + 340}" y2="415" ${stk(7)}/><rect x="${jx - 20}" y="626" width="380" height="28" rx="8" fill="#8A7260" ${stk(6)}/>`;
  s += `<path d="M 300 60 Q 640 190 960 90 Q 1280 190 1620 60" fill="none" stroke="#3A3330" stroke-width="5"/>` + [...Array(14)].map((_, i) => { const x = 330 + i * 98, k = (i % 7) / 6.5, y = 74 + 62 * Math.sin(k * Math.PI); return `<circle cx="${x}" cy="${f1(y + (i % 2) * 8)}" r="13" fill="${['#FFD27A', '#F07A6E', '#6FB1FC'][i % 3]}" opacity="${r3(0.6 + 0.4 * Math.sin(t * 5 + i))}" ${stk(3)}/>`; }).join('');
  if (o.arvore !== false) s += arvore(o.arvore ?? 560, 900, 0.86, t);
  return [camada(0.94, s), camada(1, `<rect x="-3000" y="886" width="8000" height="1700" fill="${noite ? '#5A4636' : '#B9946E'}"/><path d="M -3000 886 L 5000 886" ${stk(6)}/>` + memo('mgTacos', () => { let p = ''; for (let i = 0; i < 9; i++) p += `<line x1="-3000" y1="${930 + i * i * 9 + i * 30}" x2="5000" y2="${930 + i * i * 9 + i * 30}" stroke="#000" stroke-width="3" opacity="0.12"/>`; return p; }))];
}

// ---------------------------------------------------------------------- conjuntos que se repetem
// o presépio de sempre (a tradição, não o texto): estábulo, José, Maria, manjedoura, boi, burrinho e três reis de coroa.
// Tudo em volta de (0, 0) = o chão no meio; use dentro de G(x, y, s, ...). o.cinza: o estábulo sem cor; o.vazio: só o estábulo
function presepioC(t, o = {}) {
  let g = `<g${o.cinza ? ' filter="url(#mgCinza)"' : ''}>` + estabulo(0) + (o.vazio ? '' : bicho(-215, -40, 0.5, 'boi', t) + bicho(-20, -60, 0.46, 'burro', t, { flip: true }));
  for (let i = 0; i < 30; i++) { const r = rng(i * 5 + 1), x = -380 + r() * 760, y = -4 + r() * 30; g += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + 16)}" y2="${f1(y - 10)}" stroke="#C9A45A" stroke-width="4" stroke-linecap="round"/>`; }
  g += '</g>';
  if (o.vazio) return g;
  g += joseC({ id: 'pj', x: -262, y: 6, s: 0.62, rosto: { giro: 0.6, olhar: [0.6, 0.5], boca: 'sorri' } }) + mariaC({ id: 'pm', x: -150, y: 14, s: 0.62, pose: { ...POSE.pe, tronco: 8, brN: { ang: [30, 70] } }, rosto: { giro: 0.6, olhar: [0.6, 0.7], boca: 'sorri' } });
  g += manjedoura(20, 14, 0.52);
  g += `<g opacity="${r3(o.reiOp ?? 1)}">`;
  [[160, 4], [262, 12], [362, 20]].forEach(([x, y], i) => { g += magoC(i, { id: 'pr' + i, x, y, s: 0.62, dir: -1, coroa: true, semCapa: true, c: { hairType: 'short' }, pose: { ...POSE.pe, ...LEVA }, propN: presente(i), rosto: { giro: 0.6, olhar: [0.6, 0.4], boca: 'sorri', ...(o.rostoRei || {}) }, ...(o.rei ? o.rei(i) : {}) }); });
  g += '</g>';
  return g;
}
// o aparador da sala com o presépio montado em cima (x, y = o tampo)
const aparador = (t, x, y, s, o = {}) => G(x, y, s, `<rect x="-470" y="0" width="940" height="40" rx="10" fill="#8A6440" ${stk(7)}/><rect x="-430" y="40" width="860" height="700" fill="#6B4A33" ${stk(7)}/><rect x="-420" y="-26" width="840" height="30" rx="8" fill="#5E7A4A" ${stk(5)}/>` + G(0, -24, 1, estrela(0, -770, 0.6, t, { glow: 0.5 }) + presepioC(t, o)));
// a Bíblia aberta em cima da mesa (mundo: a mesa em y 900)
const mesaBiblia = (t, folha = 0, o = {}) => `<rect x="-3000" y="900" width="8000" height="1700" fill="#8A6440"/><path d="M -3000 900 L 5000 900" ${stk(7)}/>` + [0, 1, 2, 3].map((i) => `<path d="M ${300 + i * 380} ${1010 + (i % 2) * 110} q 140 -22 300 0" fill="none" stroke="#6B4A33" stroke-width="6" stroke-linecap="round"/>`).join('') +
  `<g transform="translate(960 ${o.y || 760}) scale(${o.s || 3})">${bibliaMao(1, folha)(10, 50)}${o.linha ? `<line x1="30" y1="${-20 + 2 * 18}" x2="${f1(30 + 100 * o.linha)}" y2="${-26 + 2 * 18}" stroke="#2383E2" stroke-width="7" stroke-linecap="round"/>` : ''}</g>`;
// quem dorme: o ator deitado de costas numa esteira, com a cabeça para a esquerda (x, y = o meio da esteira)
const dorme = (fn, x, y, s, o = {}) => esteira(x, y, 470 * s) + fn({ x: x + 215 * s, y: y - 34 * s, s, rot: -90 + (o.senta || 0) * 70, pose: { ...POSE.pe, brN: { ang: [4, 8] }, brT: { ang: [2, 6] }, peN: [-14, 0, 0], peT: [14, 0, 0], ...(o.pose || {}) }, sombra: false, vivo: false, resp: false, rosto: { giro: 0.5, piscar: o.olhos ?? 1, ...(o.rosto || {}) } }) + (o.coberta === false ? '' : coberta(x + 60 * s, y - 20 * s, 300 * s, o.cor || '#7A5A6E'));
// gente pequena ao longe (silhuetas que andam), para a caravana e o horizonte
const longe = (x, y, h, cor, ph = 0) => `<g transform="translate(${f1(x)} ${f1(y - Math.abs(Math.sin(ph)) * h * 0.04)})"><path d="M ${-h * 0.2} 0 L ${-h * 0.16} ${f1(-h * 0.62)} Q 0 ${f1(-h * 0.78)} ${h * 0.16} ${f1(-h * 0.62)} L ${h * 0.2} 0 Z" fill="${cor}" stroke="#1A1420" stroke-width="2.5"/><circle cx="0" cy="${f1(-h * 0.84)}" r="${f1(h * 0.2)}" fill="${cor}" stroke="#1A1420" stroke-width="2.5"/></g>`;
// fogueira dos pastores
const fogueira = (x, y, t, k = 1) => { const fl = 1 + 0.12 * Math.sin(t * 13) + 0.06 * Math.sin(t * 29); return `<path d="M ${x - 60 * k} ${y} L ${x + 60 * k} ${y - 16 * k} M ${x - 60 * k} ${y - 16 * k} L ${x + 60 * k} ${y}" ${stk(20 * k)}/><path d="M ${x - 60 * k} ${y} L ${x + 60 * k} ${y - 16 * k} M ${x - 60 * k} ${y - 16 * k} L ${x + 60 * k} ${y}" stroke="#6B4A33" stroke-width="${10 * k}" stroke-linecap="round"/>` + flame(x, y - 14 * k, 40 * k * fl, 120 * k * fl, '#FFB24A') + flame(x, y - 16 * k, 20 * k * fl, 70 * k * fl, '#FFF1B0'); };

// os magos andando em fila: o da frente é o 0. o: s, dir, gap, vel, y, presente (leva o presente), vento, rosto
function magosAndam(u, x0, o = {}) {
  const s = o.s || 1, dir = o.dir || 1, gap = (o.gap || 170) * s; let g = '';
  [0, 1, 2].forEach((i) => { const a = andar(x0 - dir * i * gap, s, u + i * 0.37, o.vel || 0.8, dir);
    g += magoC(i, { x: a.x - dir * i * 0.37 * (o.vel || 0.8) * porCiclo(62, s, 0.58), y: (o.y || 930) + i * 7 * s, s, dir, vento: o.vento ?? 0.3, pose: o.presente ? { ...a.pose, ...LEVA } : a.pose, propN: o.presente ? presente(i) : null, rosto: { giro: 0.8, olhar: [0.7, -0.3], ...(o.rosto || {}) } }); });
  return g;
}
// a mesma Bíblia aberta, pequena, na mão de quem lê
const bibliaNaMao = (folha = 0) => (x, y) => G(x, y, 0.5, bibliaMao(1, folha)(10, 110));
