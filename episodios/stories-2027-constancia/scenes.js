// Stories do PregaAI: "2027 não precisa ser igual" (o Mateus e o app). Vertical escrito do zero, boneco articulado do
// boneco-lib.js. Uma narração, duas saídas: o Reel inteiro e o mesmo vídeo cortado em 3 stories, um por parte.
// Roteiro v3 (2026-12-08): só o plano de leitura da Bíblia inteira; o gravador de culto vira um vídeo à parte.
// Animação v4 (2026-12-08, pedido do Giovanni: "retrabalhar ela, deixando MUITO MELHOR"): o Mateus aparece em quase
// todo plano e age (antecipação, reação, queda), a câmera se move em cada plano (aproxima, afasta, chicote), o quarto
// tem profundidade e muda de luz, as telas do app são digitadas e tocadas, e a meta vira uma caminhada do Gênesis ao
// Apocalipse, sem fala, entre as partes 2 e 3 (partes/pausas.json).
// As telas do app são redesenhadas no traço, com o texto e a estrutura reais do app (conferidos no repo pregaai em
// 2026-12-08: StreakAquariumCard.tsx e o plano de 365 dias da DemoScreen.tsx). Nenhum número de resultado na tela.

const _CHUNKS = buildChunks(SEGS);
const wtp = (i, word) => { for (const c of _CHUNKS) if (c.seg === i) for (const x of c.words) if (x.w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase() === word.toLowerCase()) return x.t; throw new Error(`palavra não achada: ${i} ${word}`); };

// ====================================================================== base
const MATEUS = { skin: '#C68B59', hair: '#2A1E18', hairType: 'short', robe: '#2E6B9E', costume: 'moderno', tee: '#F1E9DC', jeans: '#2E3A52', shoe: '#2A2A2A' };
const AZUL = C.b500, UI_INK = '#37352F', UI_MUT = '#9B9A97', UI_SURF = '#F1F1EF';
const hex2 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, p) => { const A = hex2(a), B = hex2(b), k = clamp(p); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const mixN = (cores, p) => { const n = cores.length - 1, x = clamp(p) * n, i = Math.min(n - 1, Math.floor(x)); return mix(cores[i], cores[i + 1], x - i); };
// câmera: o ponto (fx, fy) do mundo vai para (sx, sy) da tela, com zoom z e giro rot; sh = tremor
const cam2 = (inner, fx, fy, z, o = {}) => `<g transform="translate(${f1((o.sx ?? 540) + (o.sh ? o.sh[0] : 0))} ${f1((o.sy ?? 900) + (o.sh ? o.sh[1] : 0))}) rotate(${f1(o.rot || 0)}) scale(${z.toFixed(4)}) translate(${f1(-fx)} ${f1(-fy)})">${inner}</g>`;
const veu = (cor, op) => (op <= 0.004 ? '' : `<rect x="-20" y="-20" width="1120" height="1960" fill="${cor}" opacity="${r3(clamp(op))}"/>`);
const txt = (x, y, s, size, cor, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || 'Geist'}" font-weight="${o.w || 700}" font-size="${size}" fill="${cor}" text-anchor="${o.anchor || 'start'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.op != null ? ` opacity="${r3(o.op)}"` : ''}>${s}</text>`;
const pulso = (t, t0, d = 0.3) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * prog(t, t0, t0 + d)));
// estrela de 4 pontas (brilho)
const brilho = (x, y, r, op = 1, rot = 0, cor = '#FFFFFF') => (op <= 0.01 || r <= 0.5 ? '' : `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(r / 20)})" d="M 0 -20 Q 3 -3 20 0 Q 3 3 0 20 Q -3 3 -20 0 Q -3 -3 0 -20 Z" fill="${cor}" opacity="${r3(clamp(op))}"/>`);
const brilhos = (t, t0, pts, cor = '#FFFFFF') => pts.map(([x, y, r], i) => { const p = prog(t, t0 + i * 0.07, t0 + i * 0.07 + 0.25); return brilho(x, y, r * E.back(p) * (0.8 + 0.2 * Math.sin(t * 9 + i * 2)), p, t * 60 + i * 30, cor); }).join('');
// confete: sobe, abre e cai
function confete(t, t0, n, seed, o = {}) {
  const dt = t - t0; if (dt < 0 || dt > 3.4) return '';
  const r = rng(seed), cores = ['#F2A65A', '#6FB1FC', '#F07A6E', '#F9D779', '#76C382', '#FFFFFF'], k = (1 - Math.exp(-1.9 * dt)) / 1.9;
  let s = '';
  for (let i = 0; i < n; i++) {
    const x0 = (o.x ?? 540) + (r() - 0.5) * (o.w ?? 300), y0 = (o.y ?? 560) + (r() - 0.5) * 80, vx = (r() - 0.5) * (o.vx ?? 1300), vy = -(o.vy ?? 500) - r() * 900, rot = r() * 360, vr = (r() - 0.5) * 900, w = 14 + r() * 16;
    s += `<rect x="${f1(-w / 2)}" y="${f1(-w / 4)}" width="${f1(w)}" height="${f1(w / 2)}" rx="3" fill="${cores[i % 6]}" transform="translate(${f1(x0 + vx * k + Math.sin(dt * 5 + i) * 16)} ${f1(y0 + vy * k + 300 * dt * dt)}) rotate(${f1(rot + vr * dt)})" opacity="${r3(1 - prog(dt, 2.6, 3.4))}"/>`;
  }
  return s;
}

// ====================================================================== peças
// Bíblia fechada, de lado (capa de couro), com a fita marcadora saindo das primeiras páginas
function biblia(x, y, s, o = {}) {
  let g = `<rect x="-200" y="-56" width="400" height="56" rx="10" fill="#F3ECDD" ${stk(6)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-186" y1="${-46 + i * 9}" x2="186" y2="${-46 + i * 9}" stroke="#D8CFBF" stroke-width="3"/>`;
  g += `<path d="M -214 -66 L 214 -66 Q 224 -66 224 -56 L 224 -50 L -214 -50 Z" fill="#5A2A2A" ${stk(6)}/><rect x="-214" y="0" width="438" height="16" rx="6" fill="#5A2A2A" ${stk(6)}/>`;
  if (o.aba) g += `<rect x="196" y="-52" width="${f1(70 * (o.aba === true ? 1 : o.aba))}" height="16" rx="4" fill="#E5484D" ${stk(5)}/>`;
  if (o.marcador) { const ty = o.fita ?? 1, sw = o.balanco || 0; g += `<path d="M -170 -6 L ${f1(-176 + sw)} ${f1(20 + 130 * ty)} L ${f1(-158 + sw)} ${f1(4 + 130 * ty)} L ${f1(-140 + sw)} ${f1(20 + 130 * ty)} L -146 -6 Z" fill="#B5484E" ${stk(5)}/>`; }
  if (o.poeira) { const r = rng(9), n = Math.round(46 * clamp(o.poeira)); for (let i = 0; i < n; i++) g += `<circle cx="${f1(-205 + r() * 430)}" cy="${f1(-70 - r() * 10)}" r="${f1(3 + r() * 5)}" fill="#C9C0B0" opacity="0.9"/>`; }
  return G(x, y, s, g, o.rot || 0, o.sy == null ? null : s * o.sy);
}
// Bíblia na mão: fechada (capa com cruz) ou aberta (páginas)
const bibliaMao = (aberta = 0, folha = 0) => (x, y) => {
  if (!aberta) return `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-62" y="-86" width="124" height="172" rx="10" fill="#5A2A2A" ${stk(5)}/><path d="M 0 -50 L 0 40 M -30 -18 L 30 -18" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/></g>`;
  let g = `<g transform="translate(${f1(x - 10)} ${f1(y - 50)})"><path d="M -150 -70 Q -76 -90 0 -66 Q 76 -90 150 -70 L 150 60 Q 76 40 0 64 Q -76 40 -150 60 Z" fill="#5A2A2A" ${stk(5)}/>`;
  g += `<path d="M -140 -64 Q -70 -82 0 -60 L 0 56 Q -70 34 -140 52 Z" fill="#FBF7EE" ${stk(4)}/><path d="M 140 -64 Q 70 -82 0 -60 L 0 56 Q 70 34 140 52 Z" fill="#FBF7EE" ${stk(4)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-120" y1="${-40 + i * 18}" x2="-20" y2="${-34 + i * 18}" stroke="#C9C2B6" stroke-width="4"/><line x1="20" y1="${-34 + i * 18}" x2="120" y2="${-40 + i * 18}" stroke="#C9C2B6" stroke-width="4"/>`;
  if (folha > 0 && folha < 1) { const k = Math.cos(folha * Math.PI); g += `<path d="M 0 -60 Q ${f1(70 * k)} ${f1(-80 + 10 * Math.abs(k) - 30 * (1 - Math.abs(k)))} ${f1(140 * k)} ${f1(-64 - 26 * (1 - Math.abs(k)))} L ${f1(140 * k)} ${f1(52 - 26 * (1 - Math.abs(k)))} Q ${f1(70 * k)} 34 0 56 Z" fill="#FFFFFF" ${stk(4)}/>`; }
  return g + '</g>';
};
// Bíblia aberta em cima da mesa (abre = 0 a 1)
const bibliaAberta = (x, y, s, abre = 1, folha = 0) => (abre <= 0.02 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s * clamp(abre, 0.05, 1.2))} ${r3(s)})">${bibliaMao(1, folha)(10, 50)}</g>`);
// celular pequeno na mão (tela clara com o peixe da marca)
const celMao = (luz = 0) => (x, y) => (luz > 0.02 ? `<circle cx="${f1(x)}" cy="${f1(y - 70)}" r="${f1(150 * luz)}" fill="#BFE0FF" opacity="${r3(0.2 * luz)}"/>` : '') + `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-58" y="-104" width="116" height="208" rx="20" fill="#1E1E24" ${stk(5)}/><rect x="-48" y="-92" width="96" height="184" rx="12" fill="#FFFFFF"/>` +
  `<g transform="translate(-34 -60) scale(0.17)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + [0, 1, 2].map((i) => `<rect x="-34" y="${-6 + i * 24}" width="${i === 1 ? 50 : 68}" height="10" rx="5" fill="#D9D8D4"/>`).join('') + '</g>';
const caneca = (x, y, t) => `<g transform="translate(${f1(x)} ${f1(y - 46)})">` + (t == null ? '' : [0, 1].map((i) => { const p = ((t * 0.6 + i * 0.5) % 1); return `<path d="M ${-10 + i * 20} ${f1(-56 - p * 70)} q ${f1(10 * Math.sin(t * 3 + i))} -18 0 -36" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="${r3(0.7 * (1 - p))}"/>`; }).join('')) + `<rect x="-38" y="-46" width="76" height="92" rx="12" fill="#FFFFFF" ${stk(5)}/><path d="M 36 -24 q 34 0 34 22 q 0 22 -34 22" fill="none" ${stk(14)}/><path d="M 36 -24 q 34 0 34 22 q 0 22 -34 22" fill="none" stroke="#FFFFFF" stroke-width="6"/><rect x="-30" y="-36" width="60" height="12" rx="6" fill="#7A4A2E"/></g>`;

// calendário de parede: faixa vermelha com o mês, número grande
function calendario(x, y, s, mes, num, o = {}) {
  let g = `<rect x="-150" y="-10" width="300" height="300" rx="16" fill="#FFFFFF" ${stk(6)}/><rect x="-150" y="-10" width="300" height="84" rx="16" fill="#E5484D" ${stk(6)}/><rect x="-147" y="50" width="294" height="22" fill="#E5484D"/>`;
  g += `<circle cx="-80" cy="-10" r="10" fill="${OL}"/><circle cx="80" cy="-10" r="10" fill="${OL}"/>`;
  g += txt(0, 50, mes, o.mesSize || 46, '#FFFFFF', { anchor: 'middle', w: 800 }) + txt(0, 232, num, o.numSize || 150, UI_INK, { anchor: 'middle', w: 800 });
  return G(x, y, s, g, o.rot || 0);
}
// folha arrancada: sai voando, gira e cai
function folhaVoa(x, y, s, mes, num, dt, dir = 1, o = {}) {
  if (dt <= 0 || dt > 0.95) return '';
  return OP(1 - prog(dt, 0.65, 0.95), G(x + dir * 460 * (o.vx || 1) * dt, y - 220 * dt + 1700 * dt * dt, s * (1 + 0.25 * dt), calendario(0, 0, 1, mes, num, o), dir * 260 * dt));
}
// fogos de artifício: estouros em laço
function fogos(t, cx, cy, k = 1, esc = 1) {
  let g = '';
  [[0, -80, -60, '#FFD27A'], [0.7, 90, -10, '#6FB1FC'], [1.4, -20, 60, '#F07A6E']].forEach(([fase, dx, dy, cor]) => {
    const p = ((t * 0.7 + fase) % 2.1) / 1.4; if (p > 1) return;
    const r = (30 + 110 * E.out(p)) * esc, op = (1 - p) * k;
    for (let j = 0; j < 12; j++) { const a = (j / 12) * Math.PI * 2; g += `<line x1="${f1(cx + dx * esc + Math.cos(a) * r * 0.55)}" y1="${f1(cy + dy * esc + Math.sin(a) * r * 0.55)}" x2="${f1(cx + dx * esc + Math.cos(a) * r)}" y2="${f1(cy + dy * esc + Math.sin(a) * r)}" stroke="${cor}" stroke-width="${f1(7 * Math.sqrt(esc))}" stroke-linecap="round" opacity="${r3(op)}"/>`; }
  });
  return g;
}
// clarão colorido dos fogos na cena
const clarao = (t, k = 1) => { const u = (t * 0.7) % 0.7 / 0.7, i = Math.floor(t * 0.7 / 0.7) % 3; return veu(['#FFD27A', '#6FB1FC', '#F07A6E'][i], 0.16 * k * (1 - u) * (1 - u)); };
const interrogacao = (x, y, s, p, rot = 0) => (p <= 0 ? '' : G(x, y, s * E.back(clamp(p)), `<text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="150" fill="${AZUL}" stroke="${OL}" stroke-width="8" paint-order="stroke">?</text>`, rot));
// balão de pensamento
function balao(x, y, s, inner, p = 1, lado = 1) {
  if (p <= 0) return '';
  let g = `<circle cx="-150" cy="190" r="16" fill="#FFFFFF" ${stk(5)}/><circle cx="-110" cy="140" r="26" fill="#FFFFFF" ${stk(5)}/>`;
  g += `<path d="M -150 40 C -230 40 -230 -80 -150 -80 C -140 -160 -20 -170 10 -110 C 60 -170 190 -150 180 -60 C 260 -40 240 90 160 80 C 130 140 -10 140 -30 90 C -80 130 -170 110 -150 40 Z" fill="#FFFFFF" ${stk(6)}/>`;
  const k = s * E.back(clamp(p));
  return G(x, y, k * lado, g, 0, k) + G(x, y, k, inner);
}

// ====================================================================== o quarto do Mateus
const MESA_Y = 1236, FIG_Y = 1560, FIG_S = 1.55;
const JAN = { x: 610, y: 360, w: 360, h: 440 };
// céu da janela: 0 = noite, 0.5 = amanhecer, 1 = dia
const corCeu = (c) => mixN(['#1E2240', '#3A3566', '#F2A65A', '#BFE0F7', '#9CCBF3'], c);
function quarto(t, o = {}) {
  const dia = o.dia ?? 0, ceu = o.ceu ?? dia, id = 'stJ' + (UID++), { x: jx, y: jy, w: jw, h: jh } = JAN;
  const parede = mix('#3A3850', '#EADCC6', dia), faixa = mix('#33314A', '#E2D2B8', dia), roda = mix('#2A2838', '#C9B291', dia);
  let s = `<rect x="-600" y="-600" width="2300" height="3200" fill="${parede}"/>`;
  for (let x = -560; x < 1700; x += 180) s += `<rect x="${x}" y="-600" width="60" height="2100" fill="${faixa}" opacity="0.55"/>`;
  s += `<rect x="-600" y="1440" width="2300" height="1200" fill="${mix('#4A3F52', '#B9946E', dia)}"/><rect x="-600" y="1400" width="2300" height="44" fill="${roda}" ${stk(6)}/>`;
  // janela
  s += `<rect x="${jx - 22}" y="${jy - 22}" width="${jw + 44}" height="${jh + 44}" rx="16" fill="${mix('#E9DFD0', '#FFFFFF', dia)}" ${stk(7)}/>`;
  s += `<clipPath id="${id}"><rect x="${jx}" y="${jy}" width="${jw}" height="${jh}" rx="6"/></clipPath><g clip-path="url(#${id})"><rect x="${jx}" y="${jy}" width="${jw}" height="${jh}" fill="${corCeu(ceu)}"/>`;
  if (ceu < 0.45) { const r = rng(3); for (let i = 0; i < 22; i++) { const px = jx + r() * jw, py = jy + r() * jh * 0.8; s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(2 + r() * 3)}" fill="#FFFFFF" opacity="${r3((0.5 + 0.5 * Math.sin(t * 3 + i)) * (1 - ceu / 0.45))}"/>`; } s += OP(1 - ceu / 0.45, `<circle cx="${jx + 270}" cy="${jy + 90}" r="34" fill="#F4EAD0"/><circle cx="${jx + 284}" cy="${jy + 80}" r="30" fill="${corCeu(ceu)}"/>`); }
  if (ceu > 0.3) { const sy = jy + jh - (ceu - 0.3) / 0.7 * 330; s += `<circle cx="${jx + 250}" cy="${f1(sy)}" r="150" fill="url(#jzGlow)" opacity="0.7"/><circle cx="${jx + 250}" cy="${f1(sy)}" r="52" fill="#FFE3A3"/>`; }
  if (ceu > 0.7) [0, 1].forEach((i) => { const cx = jx + ((t * 14 + i * 210) % (jw + 200)) - 100, cy = jy + 70 + i * 90; s += `<g opacity="${r3((ceu - 0.7) / 0.3)}"><ellipse cx="${f1(cx)}" cy="${cy}" rx="70" ry="24" fill="#FFFFFF"/><ellipse cx="${f1(cx + 40)}" cy="${cy - 18}" rx="44" ry="22" fill="#FFFFFF"/></g>`; });
  if (o.fogos) s += fogos(t, jx + 170, jy + 170, o.fogos, 0.9);
  // prédios
  const pr = rng(11), cp = mix('#12142A', '#7F9BB5', ceu);
  for (let i = 0, x = jx - 10; x < jx + jw; i++) { const w = 50 + pr() * 50, h = 60 + pr() * 130; s += `<rect x="${f1(x)}" y="${f1(jy + jh - h)}" width="${f1(w)}" height="${f1(h)}" fill="${cp}"/>`; if (ceu < 0.4) for (let k = 0; k < 4; k++) if (pr() < 0.6) s += `<rect x="${f1(x + 10 + (k % 2) * 22)}" y="${f1(jy + jh - h + 14 + Math.floor(k / 2) * 30)}" width="12" height="16" fill="#FFD27A" opacity="0.9"/>`; x += w + 4; }
  s += `</g><line x1="${jx + jw / 2}" y1="${jy}" x2="${jx + jw / 2}" y2="${jy + jh}" ${stk(7)}/><line x1="${jx}" y1="${jy + jh / 2}" x2="${jx + jw}" y2="${jy + jh / 2}" ${stk(7)}/><rect x="${jx - 40}" y="${jy + jh + 16}" width="${jw + 80}" height="26" rx="8" fill="${mix('#CFC3B0', '#FFFFFF', dia)}" ${stk(6)}/>`;
  if (dia > 0.5) s += `<path d="M ${jx} ${jy + jh} L ${jx + jw} ${jy + jh} L ${jx + jw - 240} 1400 L ${jx - 420} 1400 Z" fill="#FFF1CF" opacity="${r3(0.22 * (dia - 0.5) * 2)}"/>`;
  const cc = mix('#7E4B55', '#E08A6E', dia);
  s += cortina(jx - 70, jy - 50, 120, jh + 110, t, cc, 1) + cortina(jx + jw - 50, jy - 50, 120, jh + 110, t + 1, cc, -1) + `<rect x="${jx - 90}" y="${jy - 70}" width="${jw + 180}" height="24" rx="12" fill="#6B4A33" ${stk(6)}/>`;
  // prateleira com livros e planta
  s += `<rect x="770" y="1010" width="420" height="24" rx="6" fill="#8A6440" ${stk(6)}/>`;
  [['#B5484E', 46, 150], ['#2E6B9E', 38, 176], ['#E4B750', 50, 136], ['#76C382', 34, 160]].forEach(([c, w, h], i) => { s += `<rect x="${790 + i * 52}" y="${1010 - h}" width="${w}" height="${h}" rx="5" fill="${mix(shade(c, 0.6), c, 0.3 + 0.7 * dia)}" ${stk(5)}/>`; });
  const sw = Math.sin(t * 1.4) * 4;
  s += `<g transform="translate(1030 1010)">` + [[-50, -150], [-10, -190], [40, -160], [70, -110], [-70, -90]].map(([dx, dy], i) => `<path d="M 0 -56 Q ${f1(dx * 0.4 + sw)} ${f1(dy * 0.8)} ${f1(dx + sw * 1.5)} ${dy} Q ${f1(dx * 0.7)} ${f1(dy * 0.5)} 0 -50 Z" fill="${mix('#3E5B3A', i % 2 ? '#6FA35C' : '#588A4A', 0.3 + 0.7 * dia)}" ${stk(5)}/>`).join('') + `<path d="M -40 -60 L 40 -60 L 30 0 L -30 0 Z" fill="#D98A5F" ${stk(5.5)}/></g>`;
  return s;
}
// calendário na parede do quarto (com o prego)
const CAL_Y = 600;
const calParede = (mes, num, o = {}) => `<circle cx="200" cy="${CAL_Y - 22}" r="9" fill="${OL}"/>` + calendario(200, CAL_Y, 0.85, mes, num, o);
// abajur de mesa
function abajur(x, on = 1) {
  let g = on > 0.02 ? `<circle cx="${x + 40}" cy="${MESA_Y - 150}" r="${f1(330)}" fill="url(#jzGlow)" opacity="${r3(0.55 * on)}"/>` : '';
  g += `<ellipse cx="${x}" cy="${MESA_Y - 8}" rx="60" ry="14" fill="#3A3A44" ${stk(5.5)}/><path d="M ${x} ${MESA_Y - 14} L ${x - 30} ${MESA_Y - 150} L ${x + 30} ${MESA_Y - 250}" fill="none" ${stk(13)}/><path d="M ${x} ${MESA_Y - 14} L ${x - 30} ${MESA_Y - 150} L ${x + 30} ${MESA_Y - 250}" fill="none" stroke="#6B6B78" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  g += `<path d="M ${x - 14} ${MESA_Y - 268} L ${x + 74} ${MESA_Y - 300} L ${x + 132} ${MESA_Y - 196} L ${x - 4} ${MESA_Y - 176} Z" fill="#E5484D" ${stk(6)}/>` + (on > 0.02 ? `<path d="M ${x + 4} ${MESA_Y - 178} L ${x + 126} ${MESA_Y - 196} L ${x + 118} ${MESA_Y - 180} L ${x + 16} ${MESA_Y - 166} Z" fill="#FFE9A8" opacity="${r3(on)}"/>` : '');
  return g;
}
// mesa: tampo e frente (o Mateus fica sentado atrás dela)
function mesa(dia = 0) {
  const tp = mix('#8A6440', '#B98B5E', dia), fr = mix('#5E4230', '#8A6440', dia);
  let g = `<rect x="-600" y="${MESA_Y + 40}" width="2300" height="1400" fill="${fr}"/><rect x="-600" y="${MESA_Y}" width="2300" height="44" fill="${tp}" ${stk(7)}/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M ${-400 + i * 420} ${MESA_Y + 130 + (i % 2) * 180} q 140 -22 300 0" fill="none" stroke="${shade(fr, 0.85)}" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
  [[-40, 400], [680, 400]].forEach(([x, w]) => { g += `<rect x="${x}" y="${MESA_Y + 90}" width="${w}" height="250" rx="14" fill="${shade(fr, 1.08)}" ${stk(6)}/><rect x="${x + w / 2 - 50}" y="${MESA_Y + 190}" width="100" height="26" rx="13" fill="${shade(fr, 0.7)}" ${stk(5)}/>`; });
  return g;
}
// teia pendurada no abajur, com a aranha no fio
function teia(t, k, x0, y0) {
  if (k <= 0.02) return '';
  let g = [[0, 170], [80, 150], [140, 90], [170, 0]].map(([a, b]) => `<path d="M ${x0} ${y0} L ${x0 + a} ${y0 + b}" stroke="#FFFFFF" stroke-width="3" opacity="0.85"/>`).join('');
  [0.35, 0.65, 0.95].forEach((q) => { g += `<path d="M ${x0} ${f1(y0 + 170 * q)} Q ${f1(x0 + 56 * q)} ${f1(y0 + 124 * q)} ${f1(x0 + 80 * q)} ${f1(y0 + 150 * q)} Q ${f1(x0 + 122 * q)} ${f1(y0 + 100 * q)} ${f1(x0 + 140 * q)} ${f1(y0 + 90 * q)} Q ${f1(x0 + 160 * q)} ${f1(y0 + 34 * q)} ${f1(x0 + 170 * q)} ${y0}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.85"/>`; });
  const ax = x0 + 118, ay = y0 + 30 + 24 * Math.sin(t * 1.6);
  g += `<line x1="${ax}" y1="${y0 - 14}" x2="${ax}" y2="${f1(ay)}" stroke="#FFFFFF" stroke-width="2.5" opacity="0.85"/><circle cx="${ax}" cy="${f1(ay + 10)}" r="12" fill="#2A2A32"/>` + [-1, 1].map((sd) => [0, 1, 2].map((i) => `<path d="M ${ax + sd * 8} ${f1(ay + 6 + i * 5)} q ${sd * 14} ${-8 + i * 6} ${sd * 20} ${4 + i * 6}" fill="none" stroke="#2A2A32" stroke-width="3" stroke-linecap="round"/>`).join('')).join('');
  return OP(clamp(k), g);
}
// Mateus sentado atrás da mesa. entre = o que fica entre o corpo e os braços (a mesa e o que está nela);
// escondido = corpo todo atrás da mesa (para ele sumir e espiar por cima do tampo)
function sentado(o, entre = '', escondido = false) {
  const L = fig({ x: 540, y: FIG_Y, s: FIG_S, c: MATEUS, noShadow: true, ...o }), fr = (a) => !!(a && a.front);
  const br = (f) => (fr(o.armL) === f ? L.bracoL : '') + (fr(o.armR) === f ? L.bracoR : '');
  return escondido ? L.tras + L.corpo + br(false) + L.cabeca + br(true) + entre : L.tras + L.corpo + entre + br(false) + L.cabeca + br(true);
}
// algo preso à cabeça do boneco (chapéu de festa), com a mesma inclinação dela
const naCabeca = (o, inner) => `<g transform="translate(${f1(o.x ?? 540)} ${f1(o.y ?? FIG_Y)}) rotate(${f1(o.lean || 0)}) scale(${r3(o.s ?? FIG_S)})"><g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0) + (o.bob || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g></g>`;
const chapeu = (k = 1) => `<g transform="rotate(-16) translate(-8 ${f1(-84 - 0 * k)}) scale(${r3(k)})"><path d="M -44 0 L 44 0 L 4 -112 Z" fill="#F2A65A" ${stk(5.5)}/><path d="M -30 -34 L 28 -40 M -16 -70 L 16 -74" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/><circle cx="4" cy="-116" r="15" fill="#6FB1FC" ${stk(5)}/></g>`;
const pMao = (x, y) => [(x - 540) / FIG_S, (y - FIG_Y) / FIG_S];   // ponto da cena -> coordenada do boneco sentado

// ====================================================================== o celular grande e as telas do app
// Tela em coordenadas próprias: 0..520 × 0..1080, fundo branco do app.
function celularGrande(cx, cy, sc, tela, o = {}) {
  const id = 'stTela' + (UID++);
  let g = `<rect x="14" y="26" width="560" height="1120" rx="70" fill="#000" opacity="0.18"/><rect x="0" y="0" width="560" height="1120" rx="70" fill="#1E1E24" ${stk(8)}/><rect x="20" y="20" width="520" height="1080" rx="52" fill="#FFFFFF"/>`;
  g += `<clipPath id="${id}"><rect x="20" y="20" width="520" height="1080" rx="52"/></clipPath><g clip-path="url(#${id})"><g transform="translate(20 20)">${tela}</g></g>`;
  g += `<rect x="210" y="34" width="140" height="34" rx="17" fill="#1E1E24"/><path d="M 60 40 Q 200 24 500 40" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.12"/>`;
  return `<g transform="translate(${f1(cx - 280 * sc)} ${f1(cy - 560 * sc)}) rotate(${f1(o.rot || 0)} ${f1(280 * sc)} ${f1(560 * sc)}) scale(${r3(sc)})">${g}</g>`;
}
// ponto da tela (0..520, 0..1080) -> ponto da cena, para o celular em (cx, cy) com escala sc
const naTela = (cx, cy, sc, x, y) => [cx - 280 * sc + (20 + x) * sc, cy - 560 * sc + (20 + y) * sc];
const barraApp = (titulo) => `<rect x="0" y="0" width="520" height="150" fill="#FFFFFF"/><g transform="translate(34 86) scale(0.16)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + txt(104, 126, titulo, 42, UI_INK, { w: 800 }) + `<line x1="0" y1="150" x2="520" y2="150" stroke="#EDECE9" stroke-width="3"/>`;
// bolha de conversa (app à esquerda, cinza; pessoa à direita, azul): nasce do campo de texto, com mola
function bolha(y, linhas, lado, p, fs = 44) {
  if (p <= 0) return '';
  const w = Math.min(460, 60 + Math.max(...linhas.map((l) => l.length)) * fs * 0.52), h = 36 + linhas.length * (fs + 12), x = lado === 'eu' ? 520 - 30 - w : 30, a = clamp(p), k = EZ.over(a);
  let g = `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="${h}" rx="26" fill="${lado === 'eu' ? AZUL : UI_SURF}"/>`;
  linhas.forEach((l, i) => { g += txt(x + 30, y + 22 + fs + i * (fs + 12), l, fs, lado === 'eu' ? '#FFFFFF' : UI_INK, { w: 600 }); });
  const ox = lado === 'eu' ? x + w : x, oy = y + h;
  return `<g opacity="${r3(Math.min(1, a * 3))}" transform="translate(${f1(ox)} ${f1(oy + (1 - k) * (lado === 'eu' ? 90 : 20))}) scale(${r3(0.6 + 0.4 * k)}) translate(${f1(-ox)} ${f1(-oy)})">${g}</g>`;
}
const digitando = (t, y) => `<rect x="30" y="${y}" width="120" height="64" rx="26" fill="${UI_SURF}"/>` + [0, 1, 2].map((i) => `<circle cx="${62 + i * 28}" cy="${f1(y + 32 - 7 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="9" fill="${UI_MUT}"/>`).join('');
// campo de texto com o que está sendo digitado, o cursor e o botão de enviar
function campo(t, texto, envia = 0) {
  let g = `<rect x="0" y="672" width="520" height="108" fill="#FFFFFF"/><line x1="0" y1="672" x2="520" y2="672" stroke="#EDECE9" stroke-width="3"/><rect x="24" y="690" width="384" height="72" rx="36" fill="${UI_SURF}"/>`;
  const visivel = texto.length > 18 ? '…' + texto.slice(-17) : texto;
  if (texto) g += txt(48, 740, visivel, 36, UI_INK, { w: 600 });
  if (texto && Math.sin(t * 14) > -0.2) g += `<rect x="${f1(52 + visivel.length * 18.6)}" y="706" width="5" height="42" rx="2" fill="${AZUL}"/>`;
  const k = 1 + 0.22 * envia;
  g += `<g transform="translate(462 726) scale(${r3(k)})"><circle r="36" fill="${texto || envia > 0 ? AZUL : '#C9D9EA'}"/><path d="M -12 4 L 0 -10 L 12 4 M 0 -8 L 0 14" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return g;
}
// teclado: a tecla da vez acende
function teclado(t, tecla = -1) {
  let g = `<rect x="0" y="780" width="520" height="300" fill="#E3E6EA"/>`, n = 0;
  [[10, 13], [9, 38], [7, 88]].forEach(([q, x0], r) => { for (let i = 0; i < q; i++, n++) { const on = n === tecla; g += `<rect x="${x0 + i * 50}" y="${f1(796 + r * 68 - (on ? 6 : 0))}" width="44" height="58" rx="9" fill="${on ? AZUL : '#FFFFFF'}"/>`; } });
  return g + `<rect x="120" y="1000" width="280" height="54" rx="10" fill="#FFFFFF"/><rect x="13" y="1000" width="94" height="54" rx="10" fill="#C9CED6"/><rect x="413" y="1000" width="94" height="54" rx="10" fill="${AZUL}"/>`;
}
// centro da tecla n na tela (para o polegar)
const posTecla = (n) => { const [q, x0, r] = n < 10 ? [0, 13, 0] : n < 19 ? [10, 38, 1] : [19, 88, 2]; return [x0 + (n - q) * 50 + 22, 825 + r * 68]; };
const MSG1 = '15 minutos por dia.', MSG2 = 'Quero ler a Bíblia inteira no ano.';
// conversa: T = { app, d1a, d1b, e1, d2a, d2b, e2 } (app pergunta, digita e envia a 1ª, digita e envia a 2ª)
function estadoConversa(t, T) {
  const n1 = Math.floor(clamp(prog(t, T.d1a, T.d1b)) * MSG1.length), n2 = Math.floor(clamp(prog(t, T.d2a, T.d2b)) * MSG2.length);
  const texto = t < T.e1 ? MSG1.slice(0, n1) : t < T.e2 ? MSG2.slice(0, n2) : '', dig = (t > T.d1a && t < T.d1b) || (t > T.d2a && t < T.d2b);
  const n = t < T.e1 ? n1 : n2, tecla = dig ? (n * 7 + 3) % 26 : -1;
  return { texto, tecla, dig, envia: Math.max(pulso(t, T.e1 - 0.05, 0.3), pulso(t, T.e2 - 0.05, 0.3)) };
}
function telaConversa(t, T) {
  const E_ = estadoConversa(t, T);
  let s = barraApp('PregaAI');
  s += bolha(176, ['Quanto tempo você', 'tem por dia?'], 'app', prog(t, T.app, T.app + 0.4));
  s += bolha(344, [MSG1], 'eu', prog(t, T.e1, T.e1 + 0.4), 40);
  s += bolha(452, ['Quero ler a Bíblia', 'inteira no ano.'], 'eu', prog(t, T.e2, T.e2 + 0.4), 40);
  if (t > T.e2 + 0.35) s += digitando(t, 606);
  return s + campo(t, E_.texto, E_.envia) + teclado(t, E_.tecla);
}
// carinha do Mateus (no plano dele)
const avatar = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r3(r / 100)})"><circle r="100" fill="#DCEBFA"/><circle cy="10" r="74" fill="${MATEUS.skin}"/><path d="M -76 4 C -80 -58 -40 -78 0 -78 C 40 -78 80 -58 76 4 C 62 -30 36 -42 0 -42 C -36 -42 -62 -30 -76 4 Z" fill="${MATEUS.hair}"/><circle cx="-26" cy="12" r="8" fill="${C.d1}"/><circle cx="26" cy="12" r="8" fill="${C.d1}"/><path d="M -22 42 Q 0 60 22 42" fill="none" stroke="${C.d1}" stroke-width="7" stroke-linecap="round"/></g>`;
// plano: lista de dias com o que ler, como no app (plano de 365 dias: pouco mais de 3 capítulos por dia).
// o: abre (0 a 1, o Dia 1 abre e mostra os 3 capítulos), caps (quantos capítulos já apareceram, com fração), rola (px)
function telaPlano(t, t0, o = {}) {
  const abre = clamp(o.abre || 0), caps = o.caps || 0, rola = o.rola || 0;
  let s = '';
  const dias = [['Dia 1', 'Gênesis 1 a 3'], ['Dia 2', 'Gênesis 4 a 6'], ['Dia 3', 'Gênesis 7 a 9'], ['Dia 4', 'Gênesis 10 a 12'], ['Dia 5', 'Gênesis 13 a 15'], ['Dia 6', 'Gênesis 16 a 18'], ['Dia 7', 'Gênesis 19 a 21']];
  dias.forEach(([d, l], i) => {
    const p = EZ.over(prog(t, t0 + 0.2 + i * 0.09, t0 + 0.6 + i * 0.09)), y = 330 + i * 150 + (i > 0 ? 96 * abre : 0) - rola, h = 130 + (i === 0 ? 96 * abre : 0);
    if (y > 1100 || p <= 0) return;
    let g = `<rect x="34" y="${f1(y)}" width="452" height="${f1(h)}" rx="18" fill="${i === 0 ? '#EAF3FD' : UI_SURF}" ${i === 0 ? `stroke="${AZUL}" stroke-width="${f1(4 + 3 * abre)}"` : ''}/>`;
    g += txt(64, y + 50, d, 32, i === 0 ? AZUL : UI_MUT, { w: 700 }) + txt(64, y + 104, l, 44, UI_INK, { w: 800 });
    if (i === 0) {
      g += `<g transform="translate(404 ${f1(y + 58)}) scale(${r3(1 + 0.14 * (o.hoje || 0))})"><rect x="-52" y="-22" width="104" height="44" rx="22" fill="${AZUL}"/>` + txt(0, 10, 'Hoje', 30, '#FFFFFF', { anchor: 'middle' }) + '</g>';
      for (let k = 0; k < 3; k++) { const q = EZ.over(clamp(caps - k)); if (q > 0) g += `<g transform="translate(${130 + k * 142} ${f1(y + 172)}) scale(${r3(q)})"><rect x="-64" y="-30" width="128" height="60" rx="30" fill="#FFFFFF" stroke="${AZUL}" stroke-width="4"/>` + txt(0, 11, `Cap. ${k + 1}`, 30, AZUL, { anchor: 'middle', w: 800 }) + '</g>'; }
    }
    s += `<g opacity="${r3(Math.min(1, p * 2))}" transform="translate(${f1((1 - p) * 90)} 0)">${g}</g>`;
  });
  // cabeçalho fixo, por cima da lista
  s += `<rect x="0" y="0" width="520" height="312" fill="#FFFFFF"/>` + barraApp('Meu plano') + avatar(78, 226, 44) + txt(140, 216, 'Bíblia inteira em um ano', 31, UI_INK, { w: 800 }) + txt(140, 258, '365 dias · 15 min por dia', 28, UI_MUT, { w: 600 });
  s += `<rect x="34" y="290" width="452" height="12" rx="6" fill="${UI_SURF}"/><rect x="34" y="290" width="${f1(452 * 0.02 * E.out(prog(t, t0 + 1.0, t0 + 1.8)))}" height="12" rx="6" fill="${AZUL}"/>`;
  return s;
}
// aquário da ofensiva: água com ondas, um peixe por dia (o da vez mergulha de cima), bolinhas da semana e a frase do app
function peixinho(x, y, s, cor, flip, t, i, rot = 0) {
  const w = Math.sin(t * 6 + i) * 8;
  return `<g transform="translate(${f1(x)} ${f1(y + Math.sin(t * 1.7 + i) * 6)}) rotate(${f1(rot)}) scale(${r3(flip ? -s : s)} ${r3(s)})"><path d="M -44 0 L -74 ${f1(-26 + w)} L -74 ${f1(26 + w)} Z" fill="${shade(cor, 0.85)}" ${stk(4)}/><ellipse cx="0" cy="0" rx="50" ry="30" fill="${cor}" ${stk(4)}/><path d="M -6 -28 Q 6 -48 22 -26" fill="${shade(cor, 0.85)}" ${stk(4)}/><circle cx="26" cy="-6" r="6" fill="${C.d1}"/></g>`;
}
const COR_PEIXE = ['#F2A65A', '#6FB1FC', '#F07A6E', '#F9D779', '#76C382', '#E3858F', '#AAD1FF'];
// tDia[i] = instante em que o peixe i entra
function aquario(t, tDia, o = {}) {
  const y0 = o.y0 ?? 200, AW = 452, AH = 560, wv = (k) => { let d = `M 0 ${110 + Math.sin(t * 2 + k) * 6}`; for (let x = 0; x <= AW; x += 26) d += ` L ${x} ${f1(110 + Math.sin(t * 2.4 + x / 40 + k) * 9)}`; return d + ` L ${AW} ${AH} L 0 ${AH} Z`; };
  const id = 'stAq' + (UID++);
  let g = `<clipPath id="${id}"><rect x="0" y="0" width="${AW}" height="${AH}" rx="26"/></clipPath><g clip-path="url(#${id})"><rect width="${AW}" height="${AH}" fill="#EAF3FD"/>`;
  g += `<path d="${wv(0)}" fill="#9CCBF3" opacity="0.6"/><path d="${wv(2)}" fill="#6FB1FC" opacity="0.55"/>`;
  // areia e plantas
  g += `<path d="M 0 ${AH - 46} Q 120 ${AH - 76} 240 ${AH - 50} T ${AW} ${AH - 56} L ${AW} ${AH} L 0 ${AH} Z" fill="#F3E2B8"/>`;
  [60, 110, 380].forEach((x, i) => { const sw = Math.sin(t * 1.6 + i) * 10; g += `<path d="M ${x} ${AH - 50} Q ${f1(x - 18 + sw)} ${AH - 120} ${f1(x + sw)} ${AH - 190 + i * 30}" fill="none" stroke="#5DAE7A" stroke-width="12" stroke-linecap="round"/>`; });
  const r = rng(4);
  tDia.forEach((td, i) => {
    const px = 50 + r() * 350, py = 220 + r() * 250, k = 0.42 + r() * 0.26, fl = r() < 0.5, cor = COR_PEIXE[i % 7], v = 14 + r() * 18, dt = t - td;
    if (dt < 0) return;
    const m = EZ.over(clamp(dt / 0.5)), x = (((t * v * (fl ? -1 : 1) + px) % AW) + AW) % AW;
    g += peixinho(x, lerp(-40, py, m), k * (1 + 0.35 * pulso(t, td + 0.3, 0.35)), cor, fl, t, i, (fl ? -1 : 1) * 70 * (1 - clamp(dt / 0.4)));
    if (dt < 0.7) { const q = dt / 0.7; g += [-1, 1].map((sd) => [0, 1, 2].map((j) => `<circle cx="${f1(x + sd * (20 + j * 22) * q * 2)}" cy="${f1(108 - Math.sin(q * Math.PI) * (70 - j * 16))}" r="${f1(9 - j * 2)}" fill="#FFFFFF" opacity="${r3(1 - q)}"/>`).join('')).join('') + `<ellipse cx="${f1(x)}" cy="112" rx="${f1(20 + 90 * q)}" ry="${f1(6 + 10 * q)}" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="${r3(1 - q)}"/>`; }
  });
  for (let i = 0; i < 8; i++) { const p = (t * 0.5 + i / 8) % 1, bx = 40 + ((i * 97) % 380); g += `<circle cx="${f1(bx + Math.sin(p * 9) * 8)}" cy="${f1(540 - p * 420)}" r="${f1(5 + (i % 3) * 3)}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${r3(1 - p)}"/>`; }
  g += `</g><rect x="0" y="0" width="${AW}" height="${AH}" rx="26" fill="none" stroke="#D9E8F7" stroke-width="4"/>`;
  return `<g transform="translate(34 ${y0})">${g}</g>`;
}
function telaAquario(t, tDia) {
  const dias = tDia.filter((x) => t >= x).length, ult = dias ? tDia[dias - 1] : -9;
  const frase = dias === 0 ? 'Conquiste seu primeiro peixe hoje' : dias >= 7 ? 'Uma semana no aquário' : 'Peixe diário conquistado';
  let s = barraApp('Ofensiva');
  s += `<g transform="translate(34 206) scale(${r3(1 + 0.25 * pulso(t, ult, 0.3))})">` + txt(0, 0, `${dias} ${dias === 1 ? 'dia' : 'dias'}`, 56, dias ? AZUL : UI_INK, { w: 800 }) + '</g>';
  s += aquario(t, tDia, { y0: 236 });
  s += txt(260, 870, frase, frase.length > 24 ? 30 : 38, UI_INK, { anchor: 'middle', w: 800 });
  ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].forEach((d, i) => {
    const on = i < dias, x = 64 + i * 66, k = on ? 1 + 0.3 * pulso(t, tDia[i], 0.3) : 1;
    s += `<g transform="translate(${x} 960) scale(${r3(k)})"><circle r="28" fill="${on ? AZUL : UI_SURF}"/>` + txt(0, 11, d, 28, on ? '#FFFFFF' : UI_MUT, { anchor: 'middle' }) + '</g>';
  });
  return s;
}
// fundo dos planos de celular: o quarto, fora de foco
const fundoCel = (t, o = {}) => `<g filter="url(#jzBlur16)"><g transform="translate(540 900) scale(${o.z || 1.7}) translate(${-(o.fx || 540)} ${-(o.fy || 900)})">${quarto(t, { dia: 1 })}${mesa(1)}</g></g><rect x="-20" y="-20" width="1120" height="1960" fill="#FFFFFF" opacity="${o.veu ?? 0.22}"/>`;
// a mão que segura o celular por baixo e o polegar que digita (px, py = ponta do polegar, na cena)
function maoCel(px, py, toque = 0) {
  const sk = MATEUS.skin, bx = 960, by = 1700;
  return `<path d="M ${bx} ${by} Q ${f1((bx + px) / 2 + 70)} ${f1((by + py) / 2 + 30)} ${f1(px)} ${f1(py + toque * 8)}" fill="none" ${stk(108)}/><path d="M ${bx} ${by} Q ${f1((bx + px) / 2 + 70)} ${f1((by + py) / 2 + 30)} ${f1(px)} ${f1(py + toque * 8)}" fill="none" stroke="${sk}" stroke-width="96" stroke-linecap="round"/>`;
}
const CEL = { cx: 540, cy: 770, sc: 1.15 };
const maoBase = () => { const sk = MATEUS.skin, y = CEL.cy + 560 * CEL.sc; return `<circle cx="210" cy="${y - 10}" r="80" fill="${sk}" ${stk(6)}/><circle cx="310" cy="${y + 24}" r="76" fill="${sk}" ${stk(6)}/><circle cx="880" cy="${y + 6}" r="80" fill="${sk}" ${stk(6)}/>`; };

// ====================================================================== cenas
const LAMP_X = 150, BIB_X = 750, BIB_S = 0.8, BIB_Y = MESA_Y - 16 * BIB_S;
const camK = (t, keys) => { const k = (i) => kf(t, keys.map((q) => [q[0], q[i], q[5]])); return { fx: k(1), fy: k(2), z: k(3), sy: k(4) }; };
const giro = (t, t0, t1, amp) => (t < t0 || t > t1 ? 0 : amp * Math.sin(Math.PI * prog(t, t0, t1)));

// ------------------------------------------------------------------ 0 e 1. "O Mateus prometeu ler a Bíblia inteira em 2026."
// "Então por que, em março, ele ainda tava em Gênesis três?"
// Um plano só, com a câmera andando: o rosto dele no réveillon; a Bíblia erguida com confete; a Bíblia batida na mesa;
// chicote até o calendário (JAN 2026). As folhas voam (FEV, MAR), os dias passam na janela, a poeira e a teia chegam;
// a câmera abre, ele reaparece atrás da mesa, sem graça, e o plano fecha na aba marcadora: GÊNESIS 3.
function scAno2026(t) {
  const tP = wtp(0, 'prometeu'), tI = wtp(0, 'inteira'), tA = wtp(0, '2026'), tBate = tI + 0.14;
  const T1 = at(1), tEnt = wtp(1, 'então'), tQue = wtp(1, 'que'), tMar = wtp(1, 'março'), tEle = wtp(1, 'ele'), tGen = wtp(1, 'gênesis'), tTres = wtp(1, 'três');
  const tJ = tEnt + 0.02, tF = tQue - 0.08, L0 = T1 + 0.1, L1 = tMar + 0.15;
  const lapso = prog(t, L0, L1), ceu = t < L0 ? 0 : t < L1 ? 0.45 - 0.45 * Math.cos(lapso * Math.PI * 5) : 0.9, dia = t < L0 ? 0 : t < L1 ? ceu * 0.8 : 0.72;
  let s = quarto(t, { dia, ceu, fogos: t < L0 ? 1 : 0 });
  // calendário
  const mes = t < tJ ? 'JAN' : t < tF ? 'FEV' : 'MAR', num = t < L0 ? '1' : t < L1 ? String(1 + (Math.floor(t * 24) % 28)) : '15';
  s += `<circle cx="200" cy="${CAL_Y - 22}" r="9" fill="${OL}"/>` + G(200, CAL_Y + 120, 1 + 0.12 * pulso(t, tMar - 0.05, 0.3), calendario(0, -120, 0.85, `${mes} 2026`, num));
  s += folhaVoa(200, CAL_Y, 0.85, 'JAN 2026', '31', t - tJ, 1) + folhaVoa(200, CAL_Y, 0.85, 'FEV 2026', '28', t - tF, -1);
  // Mateus
  const some = E.in(prog(t, T1 + 0.02, T1 + 0.3)), volta = t >= tEle - 0.04;
  const figY = !volta ? FIG_Y + 900 * some : kf(t, [[tEle - 0.04, FIG_Y + 430], [tEle + 0.12, FIG_Y + 268, EZ.over], [tEle + 0.32, FIG_Y + 268], [tEle + 0.56, FIG_Y, EZ.over]]);
  const naMesa = t >= tBate, ag = prog(t, tP - 0.13, tP) * (1 - prog(t, tP, tP + 0.1));
  let armR, armL = { to: pMao(385, MESA_Y - 22) }, face, tilt = 0, hy = 0, bob = Math.sin(t * 2.4) * 2, squash = 0.05 * ag;
  const sobe = prog(t, tP, tP + 0.22), ergue = t >= tP && t < tI - 0.06;
  if (!volta) {
    const to = t < tI - 0.06
      ? kf2(t, [[0, pMao(700, MESA_Y - 60)], [tP - 0.13, pMao(700, MESA_Y - 60)], [tP, pMao(704, MESA_Y - 46), E.in], [tP + 0.09, [205, -290], EZ.lin], [tP + 0.24, [150, -455], EZ.over]])
      : kf2(t, [[tI - 0.06, [150, -455]], [tI + 0.04, [208, -320], E.in], [tBate, [140, -232], EZ.lin], [tBate + 0.22, [140, -232]], [tBate + 0.32, [140, -272], E.out], [tBate + 0.42, [140, -232], E.in], [tBate + 0.52, [140, -268], E.out], [tBate + 0.62, [140, -232], E.in]]);
    if (ergue && sobe >= 1) { to[0] += Math.sin(t * 16) * 7; to[1] += Math.cos(t * 16) * 4; }
    armR = { to, front: true, prop: naMesa || t < tP ? null : bibliaMao(0) };
    const feliz = t > tP + 0.05 && t < tI - 0.05;
    face = { look: naMesa ? kf2(t, [[tBate, [0.5, 0.8]], [tBate + 0.65, [0.5, 0.8]], [tBate + 0.85, [0, 0]]]) : [0, feliz ? -0.4 : 0], blink: piscar(t, 1), eyes: feliz ? 'feliz' : null, open: feliz ? 0.55 : 0, curve: 0.8, mw: feliz ? 34 : 30,
      brow: naMesa ? [[0.45, 0.1], [0.45, 0.1]] : [[0.1, 0.5 + 0.3 * sobe], [0.1, 0.5 + 0.3 * sobe]], smirk: naMesa ? 0.5 : 0 };
    tilt = feliz ? -5 : naMesa ? 4 * Math.sin(prog(t, tBate + 0.2, tBate + 0.7) * Math.PI * 2) : 0; hy = -14 * sobe * (ergue ? 1 : 0) + (naMesa ? 8 * pulso(t, tBate, 0.25) : 0);
  } else {
    const sobeu = prog(t, tEle + 0.32, tEle + 0.56), coca = prog(t, tEle + 0.6, tEle + 0.85);
    armR = { to: pMao(690, MESA_Y - 22) };
    armL = { to: kf2(t, [[tEle + 0.6, pMao(385, MESA_Y - 22)], [tEle + 0.74, [-200, -300]], [tEle + 0.88, [-118, -372], E.out]]).map((v, i) => v + (i === 0 ? Math.sin(t * 13) * 7 * coca : 0)), front: true };
    face = { look: kf2(t, [[tEle, [0.9, 0.2]], [tEle + 0.25, [-0.9, 0.2]], [tEle + 0.5, [0.8, 0.9]], [tGen, [0.8, 0.9]]]), blink: piscar(t, 2), wide: 0.25 * (1 - sobeu), brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.35, mw: 22, sweat: t > tGen - 0.2, blush: 0.4 };
    tilt = 6 * sobeu; hy = 6 * sobeu;
  }
  const o = { y: figY, t, bob, squash, tilt, hy, face, armR, armL };
  // em cima da mesa
  let cima = abajur(LAMP_X, t < L0 ? 1 : 0) + teia(t, prog(t, L0 + 0.5, L1), LAMP_X + 10, MESA_Y - 172) + caneca(330, MESA_Y - 30 * pulso(t, tBate, 0.28));
  if (naMesa || t < tP) cima += biblia(BIB_X, BIB_Y - 22 * pulso(t, tBate + 0.02, 0.22), BIB_S, { aba: t > L0 + 0.4 ? prog(t, L0 + 0.4, L0 + 0.6) : 0, poeira: t < L0 ? 0 : lapso });
  const visivel = figY < FIG_Y + 880;
  s += visivel ? sentado(o, mesa(dia) + cima, figY > FIG_Y + 30) : mesa(dia) + cima;
  if (!volta && visivel) s += naCabeca({ ...o, bob }, chapeu(0.8));
  // impacto da Bíblia na mesa
  const bt = t - tBate;
  if (bt >= 0 && bt < 0.4) { const q = bt / 0.4; s += [0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI * (1.05 + i * 0.18); return `<line x1="${f1(BIB_X + Math.cos(a) * (190 + 60 * q))}" y1="${f1(BIB_Y - 30 + Math.sin(a) * (60 + 60 * q))}" x2="${f1(BIB_X + Math.cos(a) * (250 + 120 * q))}" y2="${f1(BIB_Y - 30 + Math.sin(a) * (90 + 110 * q))}" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="${r3(1 - q)}"/>`; }).join(''); }
  s += confete(t, tP + 0.1, 46, 5, { x: 560, y: 760, w: 360 });
  // GÊNESIS 3: a etiqueta aponta a aba, logo abaixo da capa
  const pe = pop(t, tGen - 0.1, 0.45);
  if (pe > 0) { const ax = BIB_X + 262 * BIB_S, ay = BIB_Y - 44 * BIB_S, tr = tremor(t, tGen - 0.05, 10, 0.4);
    s += `<path d="M ${f1(ax - 6)} ${f1(ay - 14)} L ${f1(ax - 44)} ${f1(ay - 100)} L ${f1(ax + 14)} ${f1(ay - 100)} Z" fill="#FFFFFF" ${stk(6)} opacity="${r3(clamp(pe))}"/>` +
      G(ax - 70 + tr[0], ay - 150 + tr[1], 0.9 * pe * (1 + 0.12 * pulso(t, tTres, 0.3)), `<rect x="-210" y="-64" width="420" height="124" rx="24" fill="#FFFFFF" ${stk(8)}/><text x="0" y="24" text-anchor="middle" font-family="Gasoek One" font-size="70" fill="#E5484D">GÊNESIS 3</text>`, -3); }
  // luz
  if (t < L0) s += clarao(t, 0.8);
  const c = camK(t, [[0, 540, 950, 1.42, 1040], [tP - 0.02, 540, 950, 1.47, 1040], [tP + 0.26, 540, 960, 1.06, 985, EZ.snap], [tI - 0.1, 540, 960, 1.1, 985], [tBate, 570, 1010, 1.17, 1010, E.in], [tA - 0.22, 570, 1010, 1.19, 1010],
    [tA + 0.06, 200, CAL_Y + 125, 2.3, 985, EZ.snap], [tMar - 0.15, 200, CAL_Y + 125, 2.44, 985], [tEle - 0.14, 540, 960, 1.06, 985], [tGen - 0.16, 540, 960, 1.09, 985], [tGen + 0.08, 740, 1120, 1.5, 1000, EZ.snap], [at(2), 750, 1124, 1.58, 1000]]);
  const sh = tremor(t, tBate, 14, 0.35), rot = giro(t, tA - 0.22, tA + 0.06, -5) + giro(t, tGen - 0.16, tGen + 0.08, 3);
  return out(cam2(s, c.fx, c.fy, c.z, { sy: c.sy, sh, rot }) + veu('#FFFFFF', 0.35 * pulso(t, tP + 0.02, 0.3)), { vig: 0.9 });
}

// ------------------------------------------------------------------ 2. "Ele abria numa página qualquer e não sabia por onde seguir."
// Perto dele: sopra a poeira, abre, as páginas passam depressa, os olhos correm; em "não sabia", para e as dúvidas
// aparecem; em "seguir", ele desaba.
function scQualquer(t) {
  const T0 = at(2), tAb = wtp(2, 'abria'), tNao = wtp(2, 'não'), tSeg = wtp(2, 'seguir');
  let s = quarto(t, { dia: 0.72, ceu: 0.9 }) + calParede('MAR 2026', '15');
  const aberta = t >= tAb, abre = EZ.over(prog(t, tAb, tAb + 0.3)), virando = t > tAb + 0.25 && t < tNao - 0.05, folha = virando ? ((t - tAb) * 3.2) % 1 : 0;
  const cai = E.in(prog(t, tSeg - 0.05, tSeg + 0.18)), quica = pulso(t, tSeg + 0.18, 0.25), duv = t >= tNao;
  const sopra = t > T0 + 0.15 && t < tAb - 0.1;
  const prop = aberta ? (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(clamp(abre, 0.05, 1.2))} 1) translate(${f1(-x)} ${f1(-y)})">${bibliaMao(1, folha)(x, y)}</g>` : bibliaMao(0);
  const hR = aberta ? [lerp(50, 40, cai), lerp(-178, -150, cai)] : kf2(t, [[T0, [80, -190]], [T0 + 0.2, [80, -214], E.out], [tAb - 0.1, [80, -210]], [tAb, [50, -178]]]);
  const face = { blink: cai > 0.5 ? 1 : duv ? 0 : piscar(t, 2), look: duv ? kf2(t, [[tNao, [0, 0.7]], [tNao + 0.2, [-0.7, -0.6]], [tNao + 0.55, [0.7, -0.6]], [tSeg - 0.1, [0, 0.2]]]) : virando ? [Math.sin(t * 9) * 0.9, 0.75] : [sopra ? 0.6 : 0.2, 0.7],
    brow: duv ? [[-0.65, 0.5], [-0.65, 0.5]] : sopra ? [[0.3, 0], [0.3, 0]] : [[0, 0.1 + 0.2 * Math.abs(Math.sin(t * 4.5)) * (virando ? 1 : 0)], [0, 0.1]], mouth: sopra ? 'o' : null, open: sopra ? 0.2 : duv && cai < 0.5 ? 0.18 : 0, curve: duv ? -0.5 : 0.1, mw: duv ? 20 : 26, wide: duv && cai < 0.3 ? 0.3 : 0, sweat: duv && cai < 0.8 };
  const o = { t, bob: Math.sin(t * 2) * 2, tilt: lerp(virando ? Math.sin(t * 4.5) * 3 : 0, 9, cai), hy: 64 * cai - 12 * quica, lean: 2.5 * cai, face,
    armR: { to: hR, front: true, prop }, armL: { to: aberta ? [lerp(-80, -70, cai), lerp(-178, -150, cai)] : pMao(385, MESA_Y - 22), front: aberta } };
  s += sentado(o, mesa(0.72) + abajur(LAMP_X, 0) + teia(t, 1, LAMP_X + 10, MESA_Y - 172) + caneca(330, MESA_Y));
  // poeira soprada
  if (t > T0 + 0.2 && t < tAb + 0.5) for (let i = 0; i < 7; i++) { const q = prog(t, T0 + 0.22 + i * 0.07, T0 + 0.9 + i * 0.07); if (q > 0 && q < 1) s += puff(700 + q * (260 + i * 30), 1150 - q * (60 + i * 22) + Math.sin(i * 3) * 30, 24 + q * 50, 0.8 * (1 - q), t, i, '#D8CFBF'); }
  // dúvidas
  [[300, 760, 1.0, -14, 0], [800, 700, 0.85, 12, 0.22], [600, 560, 0.7, -4, 0.44]].forEach(([x, y, k, r, d]) => { const p = prog(t, tNao + d, tNao + d + 0.3), q = prog(t, tSeg, tSeg + 0.5); s += OP(1 - q, interrogacao(x + Math.sin(t * 3 + d * 9) * 8, y + Math.cos(t * 2.4 + d * 7) * 8 + 240 * q * q, k * (1 + 0.1 * Math.sin(t * 6 + d * 20)), p, r + 30 * q)); });
  // suspiro
  { const q = prog(t, tSeg + 0.25, tSeg + 0.75); if (q > 0 && q < 1) s += puff(430 - 90 * q, 1010 - 60 * q, 16 + 26 * q, 0.7 * (1 - q), t, 1, '#FFFFFF'); }
  const c = camK(t, [[T0, 560, 1010, 1.24, 930], [tAb, 560, 1010, 1.28, 930], [tNao - 0.1, 560, 1020, 1.36, 930], [tNao + 0.08, 550, 960, 1.26, 930, EZ.snap], [tSeg - 0.05, 550, 960, 1.3, 930], [tSeg + 0.2, 550, 1040, 1.36, 930, E.in], [at(3), 550, 1044, 1.4, 930]]);
  return out(cam2(s, c.fx, c.fy, c.z, { sy: c.sy, sh: tremor(t, tSeg + 0.18, 8, 0.3), rot: -2 * cai }), { vig: 1.0 });
}

// ------------------------------------------------------------------ 3. "Em 2027, ele vai fazer diferente."
// O calendário grande: a folha de DEZEMBRO 2026 treme, é arrancada e aparece JANEIRO 2027, com clarão, fogos e confete.
function scVirada(t) {
  const T0 = at(3), tR = wtp(3, 'em') - 0.04, t27 = wtp(3, '2027');
  let s = `<rect x="-600" y="-600" width="2300" height="3200" fill="#1E2240"/><rect x="-600" y="900" width="2300" height="1700" fill="#2B2752"/>` + stars(t, 60, 8, 1900, 0.9);
  const pr = rng(21); for (let x = -80; x < 1160;) { const w = 80 + pr() * 90, h = 120 + pr() * 260; s += `<rect x="${f1(x)}" y="${f1(1640 - h)}" width="${f1(w)}" height="${f1(h + 400)}" fill="#12142A"/>`; for (let k = 0; k < 6; k++) if (pr() < 0.55) s += `<rect x="${f1(x + 14 + (k % 2) * 34)}" y="${f1(1640 - h + 18 + Math.floor(k / 2) * 40)}" width="18" height="22" fill="#FFD27A" opacity="0.85"/>`; x += w + 6; }
  const depois = t >= tR, k27 = depois ? 1 + 0.16 * (1 - EZ.elastic(prog(t, tR, tR + 0.7))) + 0.06 * pulso(t, t27, 0.3) : 1;
  if (depois) s += fogos(t * 1.3, 540, 420, 1, 1.5) + fogos(t * 1.3 + 0.8, 200, 1180, 0.9, 1.2) + fogos(t * 1.3 + 1.6, 880, 1160, 0.9, 1.2) + raios(t, 540, 780, { n: 14, r0: 520, op: 0.1 });
  s += `<circle cx="540" cy="780" r="620" fill="url(#jzGlow)" opacity="${r3(depois ? 0.5 : 0.18)}"/>`;
  const tre = depois ? [0, 0] : [Math.sin(t * 60) * 7 * prog(t, T0, tR), Math.cos(t * 47) * 5 * prog(t, T0, tR)];
  s += `<g transform="translate(540 780) scale(${r3(k27)})">` + calendario(0, -322, 2.3, 'JANEIRO', '2027', { numSize: 104 }) + '</g>';
  if (!depois) s += G(540 + tre[0], 458 + tre[1], 2.3, calendario(0, 0, 1, 'DEZEMBRO', '2026', { numSize: 104 }), Math.sin(t * 38) * 1.5 * prog(t, T0, tR));
  s += folhaVoa(540, 458, 2.3, 'DEZEMBRO', '2026', (t - tR) * 1.25, 1, { numSize: 104, vx: 2.4 });
  s += confete(t, tR + 0.05, 60, 9, { x: 540, y: 700, w: 700, vy: 700 }) + (depois ? brilhos(t, tR + 0.1, [[180, 520, 44], [900, 600, 36], [840, 1060, 30], [230, 1040, 26]]) : '');
  const c = camK(t, [[T0, 540, 800, 1.06, 900], [tR, 540, 800, 0.98, 900], [tR + 0.14, 540, 790, 1.1, 900, EZ.snap], [at(4), 540, 780, 1.2, 900]]);
  return out(cam2(s, c.fx, c.fy, c.z, { sy: c.sy, sh: tremor(t, tR, 16, 0.4), rot: giro(t, tR, tR + 0.5, 2) }) + veu('#FFFFFF', 0.7 * (1 - prog(t, tR, tR + 0.35)) * (depois ? 1 : 0)) + (depois ? clarao(t * 1.3, 0.6) : ''), { vig: 1.0 });
}
// "... ele vai fazer diferente.": no quarto, na noite da virada, ele pega o celular; em "diferente", olha decidido.
function scDecide(t) {
  const T0 = wtp(3, 'ele') - 0.14, tD = wtp(3, 'diferente');
  let s = quarto(t, { dia: 0, fogos: 1 }) + calParede('JAN 2027', '1');
  const pega = prog(t, T0 + 0.1, T0 + 0.45), dec = prog(t, tD - 0.05, tD + 0.2);
  const o = { t, bob: Math.sin(t * 2.4) * 2, tilt: lerp(4, -3, dec), hy: 10 * pulso(t, tD, 0.35),
    face: { blink: piscar(t, 3), look: dec > 0.5 ? [0, 0] : kf2(t, [[T0, [0.5, 0.8]], [T0 + 0.25, [0.5, 0.8]], [T0 + 0.5, [0.6, 0.1]]]), brow: dec > 0.5 ? [[0.5, 0.25], [0.5, 0.25]] : [[0, 0.3], [0, 0.3]], curve: lerp(0.2, 0.85, dec), smirk: 0.4 * dec, mw: 28 },
    armR: { to: kf2(t, [[T0 + 0.1, pMao(700, MESA_Y - 24)], [T0 + 0.45, [176, -330], EZ.over]]), front: true, prop: pega > 0.25 ? celMao(0) : null }, armL: { to: pMao(385, MESA_Y - 22) } };
  let cima = abajur(LAMP_X, 1) + caneca(330, MESA_Y) + biblia(BIB_X + 60, BIB_Y, BIB_S, {});
  if (pega <= 0.25) cima += `<g transform="translate(700 ${MESA_Y - 8})"><rect x="-70" y="-10" width="140" height="18" rx="8" fill="#1E1E24" ${stk(5)}/></g>`;
  if (pega > 0.25) s += `<circle cx="815" cy="950" r="${f1(300 * pega)}" fill="#BFE0FF" opacity="${r3(0.16 * pega)}"/><circle cx="815" cy="950" r="${f1(170 * pega)}" fill="#BFE0FF" opacity="${r3(0.16 * pega)}"/>`;
  s += sentado(o, mesa(0) + cima) + naCabeca(o, chapeu(0.8));
  s += brilhos(t, tD, [[880, 930, 34], [690, 900, 24], [900, 1130, 22]], '#BFE0FF') + clarao(t, 0.7);
  const c = camK(t, [[T0, 560, 1000, 1.12, 940], [tD - 0.08, 570, 1000, 1.18, 940], [tD + 0.1, 590, 990, 1.34, 940, EZ.snap], [at(4) + 1, 590, 990, 1.42, 940]]);
  return out(cam2(s, c.fx, c.fy, c.z, { sy: c.sy }), { vig: 1.0 });
}

// ------------------------------------------------------------------ 4. "Ele contou pro aplicativo PregaAI que tinha quinze minutos por dia e queria ler a Bíblia inteira no ano."
const CORTE0 = (fim(3) + seg(4)) / 2;
const T_TELA = wtp(4, 'que') - 0.2, T_PLANO = wtp(5, 'ganhou') - 0.15, T_SO = wtp(5, 'só') - 0.1, T_UNS = wtp(5, 'uns') - 0.12;
// selo do app: o ícone (peixe) e o nome
const seloApp = (x, y, k) => (k <= 0 ? '' : G(x, y, k, `<rect x="-150" y="-150" width="300" height="300" rx="66" fill="#000" opacity="0.16" transform="translate(8 12)"/><rect x="-150" y="-150" width="300" height="300" rx="66" fill="#FFFFFF" ${stk(8)}/><g transform="translate(-110 -90) scale(0.55)">${fishGlyph(AZUL, '#FFFFFF')}</g><g transform="translate(-112 60) scale(0.344)">${wordmark(C.ink)}</g>`));
// celular na mão com o plano na tela (carinha dele, o título e os dias)
const celPlano = (luz = 0) => (x, y) => (luz > 0.02 ? `<circle cx="${f1(x)}" cy="${f1(y - 80)}" r="${f1(190 * luz)}" fill="#BFE0FF" opacity="${r3(0.4 * luz)}"/>` : '') + `<g transform="translate(${f1(x)} ${f1(y - 86)}) rotate(5)"><rect x="-72" y="-128" width="144" height="256" rx="24" fill="#1E1E24" ${stk(5)}/><rect x="-60" y="-114" width="120" height="228" rx="14" fill="#FFFFFF"/>` +
  avatar(-34, -80, 17) + `<rect x="-8" y="-90" width="56" height="9" rx="4" fill="${UI_INK}"/><rect x="-8" y="-74" width="40" height="7" rx="3" fill="#C9C8C4"/>` + [0, 1, 2, 3].map((i) => `<rect x="-50" y="${-46 + i * 38}" width="100" height="30" rx="8" fill="${i === 0 ? '#EAF3FD' : UI_SURF}" ${i === 0 ? `stroke="${AZUL}" stroke-width="3"` : ''}/>`).join('') + '</g>';
// Manhã do dia 1: café numa mão, celular na outra; ele digita, o selo do app aparece e a câmera entra na tela.
function scConta(t) {
  const T0 = CORTE0, tC = wtp(4, 'contou'), tApp = wtp(4, 'PregaAI');
  let s = quarto(t, { dia: 1, ceu: 0.62 }) + calParede('JAN 2027', '1');
  const gole = 1 - E.inOut(prog(t, T0 + 0.25, T0 + 0.6)), dig = t > tC - 0.1;
  const o = { t, bob: Math.sin(t * 2.2) * 2, tilt: lerp(-3, 5, 1 - gole), face: { blink: gole > 0.5 ? 1 : piscar(t, 1), look: [0.5, 0.85], curve: 0.6, brow: [[0, 0.25], [0, 0.25]], mw: 26 },
    armL: { to: [lerp(-170, -76, gole), lerp(-232, -340, gole)], front: true, prop: (x, y) => caneca(x - 6, y + 40, t) },
    armR: { to: [112 + (dig ? Math.sin(t * 19) * 3 : 0), -204 + (dig ? Math.abs(Math.sin(t * 19)) * -5 : 0)], front: true, prop: celMao(0) } };
  s += sentado(o, mesa(1) + abajur(LAMP_X, 0) + biblia(BIB_X + 80, BIB_Y, BIB_S, {}));
  const k = pop(t, tApp - 0.08, 0.5);
  s += seloApp(850, 800, 0.9 * k) + (k > 0 ? brilhos(t, tApp, [[700, 660, 30], [1000, 690, 24], [990, 950, 26]]) : '');
  const zin = E.in(prog(t, T_TELA - 0.3, T_TELA));
  const c = camK(t, [[T0, 540, 960, 1.1, 985], [tC, 560, 980, 1.14, 985], [tApp - 0.1, 600, 980, 1.18, 985], [T_TELA - 0.3, 640, 960, 1.22, 985]]);
  return out(cam2(s, lerp(c.fx, 712, zin), lerp(c.fy, 1136, zin), c.z + 3.4 * zin, { sy: lerp(c.sy, 900, zin), rot: -6 * zin }) + veu('#FFFFFF', zin * 0.9), { vig: 0.8 });
}
// A conversa (digitada e enviada) e, em "ganhou", o plano entra deslizando na mesma tela.
const T_CONV = (() => { const tQ = wtp(4, 'quinze'), tQr = wtp(4, 'queria'), tAno = wtp(4, 'ano'); return { app: T_TELA + 0.15, d1a: tQ - 0.35, d1b: tQr - 0.5, e1: tQr - 0.38, d2a: tQr - 0.12, d2b: tAno + 0.12, e2: tAno + 0.3 }; })();
function scCelular(t) {
  const T = T_CONV, sl = EZ.snap(prog(t, T_PLANO, T_PLANO + 0.4)), { cx, cy, sc } = CEL;
  const tela = (sl < 1 ? `<g transform="translate(${f1(-520 * sl)} 0)">${telaConversa(t, T)}</g>` : '') + (sl > 0 ? `<g transform="translate(${f1(520 * (1 - sl))} 0)">${telaPlano(t, T_PLANO - 0.12)}</g>` : '');
  const rot = lerp(-7, -1.5, EZ.over(prog(t, T_TELA, T_TELA + 0.5))) + Math.sin(t * 1.3) * 0.5;
  const E_ = estadoConversa(t, T), perto = (e) => t > e - 0.14 && t < e + 0.16;
  let alvo = [440, 1040], toque = 0;
  if (perto(T.e1) || perto(T.e2)) { alvo = [462, 740]; toque = 1; } else if (E_.dig) { const k = posTecla(E_.tecla); alvo = [lerp(270, k[0], 0.5), lerp(900, k[1], 0.6)]; toque = Math.floor(t * 30) % 2; }
  const [px, py] = naTela(cx, cy, sc, alvo[0] + 40, alvo[1] + 60);
  let s = fundoCel(t) + maoBase() + celularGrande(cx, cy, sc, tela, { rot }) + (sl < 0.5 ? maoCel(px, py, toque) : '');
  if (sl > 0) s += brilhos(t, T_PLANO + 0.25, [[190, 330, 40], [900, 420, 34], [880, 1180, 30], [170, 1090, 26]]) + confete(t, T_PLANO + 0.2, 34, 13, { x: 540, y: 900, w: 600, vy: 400 });
  const c = camK(t, [[T_TELA, 540, 800, 1.4, 800], [T_TELA + 0.32, 540, 770, 0.98, 770, EZ.snap], [T.d1a, 540, 770, 1.0, 770], [T.d1a + 0.35, 540, 1000, 1.13, 900], [T.e1, 540, 1000, 1.13, 900], [T.e1 + 0.3, 540, 800, 1.02, 790],
    [T.d2a + 0.3, 540, 1000, 1.13, 900], [T.e2, 540, 1000, 1.13, 900], [T.e2 + 0.3, 540, 770, 1.0, 770], [T_PLANO, 540, 770, 1.0, 770], [T_PLANO + 0.3, 540, 760, 1.05, 770, EZ.snap], [T_SO, 540, 750, 1.09, 770]]);
  return out(cam2(s, c.fx, c.fy, c.z, { sy: c.sy }) + veu('#FFFFFF', 0.9 * (1 - prog(t, T_TELA, T_TELA + 0.25))), { vig: 0.5 });
}
// "... só pra ele": a reação dele, com o plano na mão.
function scReacao(t) {
  const T0 = T_SO, tEle = wtp(5, 'ele'), v = prog(t, tEle - 0.1, tEle + 0.12);
  let s = quarto(t, { dia: 1, ceu: 0.7 }) + calParede('JAN 2027', '1');
  const o = { t, bob: Math.sin(t * 2.4) * 2 - 10 * pulso(t, tEle - 0.05, 0.35), tilt: lerp(6, -5, v), squash: 0.04 * pulso(t, tEle - 0.2, 0.2),
    face: { blink: piscar(t, 4), look: v > 0.5 ? [0, 0] : [0.7, 0.2], wide: 0.35 * (1 - v), eyes: v > 0.5 ? 'feliz' : null, open: 0.55, curve: 0.9, mw: 34, brow: [[0, 0.7], [0, 0.7]] },
    armR: { to: [182, -342 - 8 * Math.sin(t * 6)], front: true, prop: celPlano(0) },
    armL: { to: kf2(t, [[tEle - 0.12, pMao(385, MESA_Y - 22)], [tEle - 0.02, [-206, -300], EZ.lin], [tEle + 0.14, [-176, -440], EZ.over]]), front: true, hand: 'fist' } };
  s += sentado(o, mesa(1) + abajur(LAMP_X, 0) + caneca(330, MESA_Y, t) + biblia(BIB_X + 80, BIB_Y, BIB_S, {}));
  s += brilhos(t, T0 + 0.05, [[980, 880, 36], [700, 820, 26], [960, 1130, 24]]) + brilhos(t, tEle, [[180, 900, 40], [320, 760, 26]]);
  const c = camK(t, [[T0, 590, 990, 1.24, 940], [tEle - 0.1, 590, 990, 1.3, 940], [tEle + 0.1, 560, 980, 1.42, 940, EZ.snap], [T_UNS, 560, 980, 1.46, 940]]);
  return out(cam2(s, c.fx, c.fy, c.z, { sy: c.sy, rot: giro(t, tEle - 0.1, tEle + 0.3, -1.5) }), { vig: 0.8 });
}
// "... uns três capítulos por dia": o Dia 1 abre e os três capítulos entram um a um; em "por dia", a lista rola.
function scCapitulos(t) {
  const T0 = T_UNS, t3 = wtp(5, 'três'), tCp = wtp(5, 'capítulos'), tPor = wtp(5, 'por'), { cx, cy, sc } = CEL;
  const caps = clamp(prog(t, t3 - 0.06, t3 + 0.16)) + clamp(prog(t, tCp - 0.04, tCp + 0.18)) + clamp(prog(t, tCp + 0.22, tCp + 0.44)), rola = 170 * E.inOut(prog(t, tPor + 0.05, tPor + 0.75));
  const tela = telaPlano(t, T0 - 3, { abre: EZ.over(prog(t, T0 + 0.08, T0 + 0.4)), caps, rola, hoje: pulso(t, tPor - 0.05, 0.35) });
  const dedo = prog(t, tPor, tPor + 0.75), [px, py] = naTela(cx, cy, sc, 470, lerp(900, 640, E.inOut(dedo)) + 60);
  let s = fundoCel(t) + maoBase() + celularGrande(cx, cy, sc, tela, { rot: -1.5 + Math.sin(t * 1.3) * 0.5 }) + (t > tPor - 0.25 ? maoCel(px, py, 1) : maoCel(...naTela(cx, cy, sc, 480, 1100), 0));
  [[t3 - 0.06, 0], [tCp - 0.04, 1], [tCp + 0.22, 2]].forEach(([tt, k]) => { const [bx, by] = naTela(cx, cy, sc, 130 + k * 142, 502); s += brilhos(t, tt + 0.08, [[bx + 50, by - 44, 22]]); });
  const c = camK(t, [[T0, 540, 770, 1.0, 770], [t3 - 0.1, 540, 660, 1.24, 860], [tPor, 540, 670, 1.28, 860], [tPor + 0.5, 540, 760, 1.14, 840], [at(6), 540, 770, 1.16, 840]]);
  return out(cam2(s, c.fx, c.fy, c.z, { sy: c.sy }), { vig: 0.5 });
}

// ------------------------------------------------------------------ 6. "Cada dia lido, a ofensiva cresce e aparece um peixe novo no aquário."
const T_AQ = wtp(6, 'ofensiva') - 0.2, T_PEIXES = [0, 1, 2, 3, 4, 5, 6].map((k) => wtp(6, 'ofensiva') + k * (wtp(6, 'aquário') - wtp(6, 'ofensiva')) / 6);
const selinho = (x, y, k) => (k <= 0 ? '' : G(x, y, k, `<circle r="74" fill="${AZUL}" ${stk(8)}/><path d="M -32 2 L -8 26 L 34 -22" fill="none" stroke="#FFFFFF" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`));
// Ele lê de manhã, a Bíblia aberta na mesa; em "lido", o visto.
function scLendo(t) {
  const T0 = at(6), tL = wtp(6, 'lido'), v = prog(t, tL - 0.05, tL + 0.15);
  let s = quarto(t, { dia: 1, ceu: 0.72 }) + calParede('JAN 2027', '2');
  const o = { t, bob: Math.sin(t * 2) * 2, tilt: lerp(7, -2, v), hy: lerp(14, 0, v),
    face: { blink: piscar(t, 5), look: v > 0.5 ? [0.2, -0.1] : [Math.sin(t * 5) * 0.7, 0.9], curve: lerp(0.3, 0.85, v), brow: [[0, 0.2 + 0.4 * v], [0, 0.2 + 0.4 * v]], eyes: v > 0.9 ? 'feliz' : null, mw: 28 },
    armL: { to: [-80, -178], front: true }, armR: { to: [50, -178], front: true, prop: bibliaMao(1, t < tL - 0.3 ? ((t - T0) * 1.1) % 1 : 0) } };
  s += sentado(o, mesa(1) + abajur(LAMP_X, 0) + caneca(300, MESA_Y, t));
  const k = pop(t, tL - 0.05, 0.45);
  s += selinho(850, 800, k) + (k > 0 ? brilhos(t, tL + 0.05, [[740, 720, 26], [960, 760, 22], [930, 930, 24]]) : '');
  const c = camK(t, [[T0, 540, 1000, 1.2, 960], [tL - 0.1, 550, 1000, 1.27, 960], [tL + 0.1, 590, 980, 1.36, 960, EZ.snap], [T_AQ, 590, 980, 1.4, 960]]);
  return out(cam2(s, c.fx, c.fy, c.z, { sy: c.sy }), { vig: 0.8 });
}
// O aquário: um peixe por dia mergulha, o número sobe e as bolinhas da semana enchem; no fim, a câmera entra na água.
function scAquario(t) {
  const { cx, cy, sc } = CEL, fimT = at(7), mergulho = E.in(prog(t, fimT - 0.4, fimT));
  let s = fundoCel(t) + maoBase() + celularGrande(cx, cy, sc, telaAquario(t, T_PEIXES), { rot: lerp(-6, -1.5, EZ.over(prog(t, T_AQ, T_AQ + 0.45))) + Math.sin(t * 1.3) * 0.5 });
  const bate = T_PEIXES.reduce((a, td) => a + pulso(t, td + 0.3, 0.3), 0);
  T_PEIXES.forEach((td, i) => { if (i === 6) s += confete(t, td + 0.3, 40, 17, { x: 540, y: 760, w: 520, vy: 420 }); });
  const c = camK(t, [[T_AQ, 540, 780, 1.4, 800], [T_AQ + 0.3, 540, 770, 0.98, 770, EZ.snap], [T_PEIXES[0] + 0.2, 540, 760, 1.14, 790], [T_PEIXES[6], 540, 750, 1.2, 790], [fimT - 0.4, 540, 750, 1.22, 790]]);
  return out(cam2(s, c.fx, lerp(c.fy, 800, mergulho), c.z + 0.025 * bate + 3.2 * mergulho, { sy: lerp(c.sy, 900, mergulho) }) + veu('#8CC4F5', mergulho), { vig: 0.5 });
}

// ------------------------------------------------------------------ 7. "A meta é chegar em dezembro tendo lido do Gênesis ao Apocalipse."
// A bandeira da meta no alto do morro (com o peixe da marca) e o calendário de dezembro de 2027.
const bandeiraMeta = (x, y, k, t, alt = 340) => (k <= 0 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(k)})"><line x1="0" y1="0" x2="0" y2="${-alt}" ${stk(14)}/><line x1="0" y1="0" x2="0" y2="${-alt}" stroke="#F3ECDD" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="${-alt - 8}" r="13" fill="#E4B750" ${stk(5)}/>` +
  (() => { const w = (q) => Math.sin(t * 5 + q) * 10; return `<path d="M 4 ${-alt + 6} Q 90 ${f1(-alt - 14 + w(0))} 180 ${f1(-alt + 16 + w(1))} Q 230 ${f1(-alt + 40 + w(2))} 250 ${f1(-alt + 26 + w(2))} L 250 ${f1(-alt + 146 + w(2))} Q 180 ${f1(-alt + 160 + w(1))} 90 ${f1(-alt + 126 + w(0))} Q 40 ${-alt + 120} 4 ${-alt + 136} Z" fill="${AZUL}" ${stk(6)}/><g transform="translate(62 ${f1(-alt + 40 + w(1) * 0.6)}) scale(0.3)">${fishGlyph('#FFFFFF', AZUL)}</g>`; })() + '</g>');
const nuvem = (x, y, k, op = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})" opacity="${r3(op)}"><ellipse cx="0" cy="0" rx="120" ry="40" fill="#FFFFFF"/><ellipse cx="50" cy="-30" rx="70" ry="38" fill="#FFFFFF"/><ellipse cx="-50" cy="-18" rx="56" ry="30" fill="#FFFFFF"/></g>`;
const T_CAMINHO = wtp(7, 'do') - 0.12;
const grad = (p, ks) => { for (let i = 1; i < ks.length; i++) if (p <= ks[i][0]) return mix(ks[i - 1][1], ks[i][1], prog(p, ks[i - 1][0], ks[i][0])); return ks[ks.length - 1][1]; };
const bibliaLado = (x, y) => `<g transform="translate(${f1(x + 4)} ${f1(y + 62)}) rotate(8) scale(0.84)"><rect x="-62" y="-86" width="124" height="172" rx="10" fill="#5A2A2A" ${stk(5)}/><rect x="46" y="-80" width="12" height="160" rx="4" fill="#F3ECDD"/><path d="M -6 -50 L -6 40 M -36 -18 L 24 -18" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/></g>`;
function scMeta(t) {
  const T0 = at(7), tM = wtp(7, 'meta'), tD = wtp(7, 'dezembro');
  let s = `<rect x="-600" y="-600" width="2300" height="3200" fill="url(#jzSkyDay)"/><circle cx="820" cy="430" r="330" fill="url(#jzGlowW)" opacity="0.8"/><circle cx="820" cy="430" r="80" fill="#FFF1B8"/>`;
  s += nuvem(((t * 26) % 1700) - 300, 520, 1.3, 0.9) + nuvem(((t * 16 + 900) % 1700) - 300, 760, 0.9, 0.8) + passaros(t, 4, 380, 3);
  s += `<path d="M -600 1300 Q -200 1040 200 1240 T 900 1180 T 1700 1240 L 1700 2600 L -600 2600 Z" fill="#A9D8A0"/>`;
  s += `<ellipse cx="540" cy="1900" rx="1100" ry="760" fill="#6FBF73" ${stk(8)}/><path d="M 300 1960 C 760 1700 260 1500 560 1330 S 640 1200 548 1150" fill="none" stroke="#F3E2B8" stroke-width="70" stroke-linecap="round"/><path d="M 300 1960 C 760 1700 260 1500 560 1330 S 640 1200 548 1150" fill="none" stroke="#E2CB96" stroke-width="8" stroke-dasharray="6 40" stroke-linecap="round"/>`;
  [[180, 1330, 1], [900, 1350, 0.8], [760, 1480, 1.1], [300, 1560, 0.9]].forEach(([x, y, k], i) => { s += G(x, y, k, `<path d="M -30 0 Q -34 -40 -16 -58 M 0 0 Q 0 -50 6 -74 M 26 0 Q 34 -36 22 -56" fill="none" stroke="#3F8F4A" stroke-width="9" stroke-linecap="round" transform="skewX(${f1(Math.sin(t * 2 + i) * 6)})"/>`); });
  const finca = EZ.over(prog(t, tM - 0.12, tM + 0.2));
  s += raios(t * 0.3, 545, 800, { n: 12, r0: 420, op: 0.1 * Math.min(1, finca) }) + bandeiraMeta(545, 1146 - 600 * (1 - Math.min(1, finca)), 1.6 * (0.6 + 0.4 * Math.min(1.2, finca)), t) + (t > tM + 0.02 && t < tM + 0.6 ? [0, 1, 2, 3].map((i) => puff(545 + (i - 1.5) * 70 * prog(t, tM, tM + 0.6), 1150 - 20 * i % 3, 20 + 30 * prog(t, tM, tM + 0.6), 0.8 * (1 - prog(t, tM, tM + 0.6)), t, i, '#F3E2B8')).join('') : '');
  if (t < tM - 0.12) s += '';
  const c2 = pop(t, tD - 0.1, 0.45);
  if (c2 > 0) s += G(250, 560, c2, calendario(0, 0, 1.0, 'DEZEMBRO', '2027', { numSize: 104 }), -5) + brilhos(t, tD, [[90, 520, 30], [420, 590, 24], [270, 900, 22]]);
  const sai = E.in(prog(t, T_CAMINHO - 0.22, T_CAMINHO));
  const c = camK(t, [[T0, 540, 1000, 1.12, 960], [tM, 540, 980, 1.0, 960], [tM + 0.15, 540, 980, 1.06, 960, EZ.snap], [tD, 500, 940, 1.1, 960], [T_CAMINHO - 0.22, 480, 930, 1.14, 960]]);
  return out(cam2(s, c.fx + 900 * sai, c.fy + 200 * sai, c.z, { sy: c.sy, sh: tremor(t, tM + 0.05, 12, 0.35), rot: -5 * sai }) + veu('#8CC4F5', 1 - prog(t, T0, T0 + 0.3)), { vig: 0.5 });
}
// A caminhada: do GÊNESIS (a placa ao lado dele) até a bandeira lá longe (APOCALIPSE). Enquanto anda, o dia vira
// noite, chove, as folhas caem, os meses passam, as placas dos livros ficam para trás e o cardume da ofensiva cresce.
// É a meta, não o resultado: ele não chega.
const GY = 1240, T_ANDA = fim(7) + 0.05, V_ANDA = 600, T_FIM_J = at(8);
const LIVROS = [['ÊXODO', 640], ['SALMOS', 1240], ['ISAÍAS', 1840], ['MATEUS', 2440], ['ROMANOS', 3040]];
const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const placa = (x, nome, k = 1, cor = '#FFFFFF') => `<g transform="translate(${f1(x)} ${GY})"><rect x="-11" y="-330" width="22" height="336" rx="6" fill="#8A6440" ${stk(6)}/><g transform="translate(0 -300) scale(${r3(k)})"><path d="M -170 -56 L 150 -56 L 196 0 L 150 56 L -170 56 Z" fill="${cor}" ${stk(7)}/><text x="-6" y="20" text-anchor="middle" font-family="Gasoek One" font-size="${nome.length > 6 ? 50 : 56}" fill="${AZUL}">${nome}</text></g></g>`;
function scCaminho(t) {
  const T0 = T_CAMINHO, tG = wtp(7, 'gênesis'), tAp = wtp(7, 'apocalipse');
  const anda = Math.max(0, t - T_ANDA), mx = V_ANDA * (anda < 0.4 ? anda * anda / 0.8 : anda - 0.2), p = clamp((t - T_ANDA) / (T_FIM_J - T_ANDA)), andando = anda > 0;
  // câmera
  const chega = EZ.snap(prog(t, T0, T0 + 0.26));
  const c = camK(t, [[T0, -120, 1010, 1.3, 960], [tAp - 0.16, -110, 1010, 1.36, 960], [tAp + 0.2, 230, 960, 0.92, 960], [T_ANDA, 240, 960, 0.94, 960], [T_ANDA + 1.0, 50, 990, 1.42, 1110], [T_ANDA + 2.3, 90, 990, 1.24, 1110], [T_ANDA + 3.4, 40, 1000, 1.5, 1120], [T_FIM_J - 0.9, 80, 990, 1.3, 1110], [T_FIM_J, 250, 960, 1.04, 1060]]);
  const camx = mx + c.fx - 900 * (1 - chega), hy = c.sy + (GY - c.fy) * c.z;
  // céu
  const noite = clamp(1 - Math.abs(p - 0.8) / 0.14), chuva = clamp(1 - Math.abs(p - 0.42) / 0.11) , outono = clamp(1 - Math.abs(p - 0.63) / 0.12);
  const ceu = grad(p, [[0, '#9CCBF3'], [0.24, '#BFE0F7'], [0.34, '#93A7B8'], [0.5, '#93A7B8'], [0.6, '#F2A65A'], [0.68, '#F07A6E'], [0.75, '#1E2240'], [0.86, '#1E2240'], [0.94, '#F7C59F'], [1, '#FFE3A3']]), esc = (cor, q = 0.6) => mix(cor, '#1A1F3A', q * noite + 0.25 * chuva);
  let s = `<rect x="-20" y="-20" width="1120" height="1960" fill="${ceu}"/>`;
  if (noite > 0.05) s += OP(noite, stars(t, 50, 7, hy - 60, 0.9) + `<circle cx="760" cy="${f1(hy - 640)}" r="56" fill="#F4EAD0"/><circle cx="784" cy="${f1(hy - 654)}" r="50" fill="${ceu}"/>`);
  const sol = p < 0.72 ? p / 0.72 : (p - 0.9) / 0.1, sx = p < 0.72 ? lerp(260, 900, sol) : 820, sy = p < 0.72 ? hy - 180 - 520 * Math.sin(sol * Math.PI) : hy + 60 - 300 * clamp(sol);
  if (p < 0.7 || p > 0.88) s += OP(1 - chuva * 0.8, `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="300" fill="url(#jzGlowW)" opacity="0.8"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="70" fill="#FFF1B8"/>`);
  for (let i = 0; i < 4; i++) { const cx = ((((i * 430 - camx * 0.08 - t * 12) % 1700) + 1700) % 1700) - 300; s += nuvem(cx, hy - 520 + (i % 2) * 150 - i * 30, 1 + (i % 3) * 0.25, 0.85 - 0.5 * noite); }
  // morros (paralaxe)
  const morros = (par, alt, larg, cor, seed) => { const off = (((camx * par) % larg) + larg) % larg; let d = `M ${-larg - off} ${hy + 40}`; for (let x = -larg - off, i = 0; x < 1080 + larg; x += larg / 2, i++) d += ` Q ${f1(x + larg / 4)} ${f1(hy - alt * (0.6 + 0.4 * Math.sin(Math.floor((x + off + camx * par) / (larg / 2)) * 1.7 + seed)))} ${f1(x + larg / 2)} ${hy + 40}`; return `<path d="${d} L 1400 2000 L -400 2000 Z" fill="${cor}"/>`; };
  s += morros(0.06, 330, 900, esc(mix('#A9D8A0', ceu, 0.45)), 1);
  // a meta, lá longe: chega mais perto a cada mês
  const ap = pop(t, tAp - 0.1, 0.5), mk = lerp(0.42, 1.0, E.in(p)), mX = lerp(840, 800, p), mY = hy - lerp(170, 60, p);
  s += `<ellipse cx="${f1(mX)}" cy="${f1(mY + 330 * mk)}" rx="${f1(520 * mk)}" ry="${f1(340 * mk)}" fill="${esc(mix('#7FC784', ceu, 0.25))}"/>` + bandeiraMeta(mX, mY + 2, mk * 0.9, t, 300);
  const apv = ap * Math.max(1 - prog(t, T_ANDA + 0.3, T_ANDA + 0.7), prog(t, T_FIM_J - 1.1, T_FIM_J - 0.7));
  if (apv > 0) s += G(mX - 10, mY - 330 * mk - 60, apv * (1 + 0.1 * pulso(t, tAp + 0.3, 0.3)) * lerp(1, 1.15, p), `<text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="58" fill="${AZUL}" stroke="#FFFFFF" stroke-width="12" paint-order="stroke">APOCALIPSE</text>`);
  s += morros(0.3, 150, 700, esc(mix('#7FC784', ceu, 0.2)), 4);
  // o mundo (chão, placas, Mateus, cardume)
  let w = `<rect x="${f1(camx - 2400)}" y="${GY - 6}" width="4800" height="1600" fill="${esc('#8FCB7A')}"/><rect x="${f1(camx - 2400)}" y="${GY + 14}" width="4800" height="150" fill="${esc('#F3E2B8', 0.5)}"/><line x1="${f1(camx - 2400)}" y1="${GY + 14}" x2="${f1(camx + 2400)}" y2="${GY + 14}" stroke="${esc('#D9C48E', 0.5)}" stroke-width="8"/>`;
  for (let x = Math.floor((camx - 1500) / 190) * 190; x < camx + 1500; x += 190) w += `<rect x="${x}" y="${GY + 80}" width="80" height="12" rx="6" fill="${esc('#D9C48E', 0.5)}"/>`;
  for (let x = Math.floor((camx - 1500) / 330) * 330; x < camx + 1500; x += 330) { const r = rng(Math.abs(x) + 3), dx = r() * 200; w += G(x + dx, GY - 4, 0.8 + r() * 0.5, `<path d="M -26 0 Q -30 -34 -14 -50 M 0 0 Q 0 -42 6 -64 M 24 0 Q 30 -30 20 -48" fill="none" stroke="${esc('#3F8F4A')}" stroke-width="9" stroke-linecap="round" transform="skewX(${f1(Math.sin(t * 2 + x) * 7)})"/>` + (r() < 0.5 ? `<circle cx="34" cy="-22" r="10" fill="${['#F9D779', '#F07A6E', '#FFFFFF'][Math.floor(r() * 3)]}" ${stk(4)}/>` : '')); }
  w += placa(-330, 'GÊNESIS', 1 + 0.14 * pulso(t, tG - 0.05, 0.35));
  LIVROS.forEach(([nome, x]) => { if (Math.abs(x - camx) < 1500) w += placa(x + 150, nome, 1 + 0.12 * pulso(t, T_ANDA + 0.2 + (x - 40) / V_ANDA, 0.3)); });
  // cardume da ofensiva, atrás dele
  const nf = andando ? 1 + Math.floor(p * 11.99) : 0;
  for (let i = 0; i < nf; i++) { const nasc = T_ANDA + (i / 12) * (T_FIM_J - T_ANDA), k = EZ.over(prog(t, nasc, nasc + 0.35)); w += peixinho(mx - 210 - (i % 4) * 78 - Math.floor(i / 4) * 30 + Math.sin(t * 3 + i) * 14, GY - 250 - (i % 3) * 86 - Math.floor(i / 4) * 30 + Math.cos(t * 2.4 + i * 2) * 16, 0.62 * k, COR_PEIXE[i % 7], false, t * 1.6, i); }
  const aponta = E.out(prog(t, tAp - 0.12, tAp + 0.12)) * (1 - prog(t, T_ANDA - 0.25, T_ANDA));
  const o = { x: mx, y: GY, s: 1, c: MATEUS, t, walk: andando ? anda * 9.5 : null, lean: andando ? 3 : 0, bob: andando ? 0 : Math.sin(t * 2.4) * 2, tilt: -4 * aponta,
    face: { blink: piscar(t, 6), look: [0.85, aponta > 0.2 ? -0.5 : chuva > 0.3 ? 0.2 : 0], curve: chuva > 0.4 ? 0.3 : 0.8, brow: chuva > 0.4 ? [[0.5, 0], [0.5, 0]] : [[0.1, 0.3], [0.1, 0.3]], eyes: p > 0.9 ? 'feliz' : null, open: aponta > 0.5 ? 0.4 : 0, mw: 30, sweat: chuva > 0.5 },
    armL: { to: [-124, -150], prop: bibliaLado, propBack: true }, armR: aponta > 0.02 ? { to: [lerp(108, 262, aponta), lerp(-128, -372, aponta)], hand: 'point' } : null };
  if (!o.armR) delete o.armR;
  w += fig(o).tudo;
  // primeiro plano
  for (let x = Math.floor((camx * 1.5 - 1600) / 520) * 520; x < camx * 1.5 + 1600; x += 520) w += G(x - camx * 0.5, GY + 250, 1.6, `<path d="M -60 0 Q -70 -70 -30 -110 M -10 0 Q -6 -90 14 -140 M 40 0 Q 60 -60 44 -100" fill="none" stroke="${esc('#2F7A3E')}" stroke-width="16" stroke-linecap="round"/>`);
  s += cam2(w, camx, c.fy, c.z, { sy: c.sy, rot: 4 * (1 - chega) });
  // tempo: chuva, folhas, noite
  if (chuva > 0.02) { const r = rng(31); let g = ''; for (let i = 0; i < 70; i++) { const x = ((r() * 1400 - t * 500) % 1400 + 1400) % 1400 - 160, y = ((r() * 2100 + t * 2300 * (0.8 + r() * 0.4)) % 2100) - 100; g += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - 22)}" y2="${f1(y + 70)}" stroke="#DCEBFA" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`; } s += OP(chuva, g); }
  if (outono > 0.02) { const r = rng(41); let g = ''; for (let i = 0; i < 26; i++) { const x = ((r() * 1500 - t * (320 + r() * 260)) % 1500 + 1500) % 1500 - 200, y = ((r() * 1700 + t * (150 + r() * 120)) % 1700) + 100 + Math.sin(t * 3 + i) * 30; g += `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(t * 200 * (r() - 0.5) + i * 40)})" d="M -22 0 Q 0 -18 22 0 Q 0 18 -22 0 Z" fill="${['#F2A65A', '#E5484D', '#F9D779'][i % 3]}" ${stk(3)}/>`; } s += OP(outono, g); }
  s += veu('#1E2240', 0.22 * noite);
  // o mês que passa
  if (andando) { const m = Math.min(11, Math.floor(p * 12)), tm = T_ANDA + (m / 12) * (T_FIM_J - T_ANDA); s += G(190, 420, 1 + 0.16 * pulso(t, tm, 0.25), calendario(0, -130, 0.92, '2027', MESES[m], { numSize: 104 }), -4); }
  return out(s, { vig: 0.6 });
}

// ------------------------------------------------------------------ 8. "Se 2026 foi assim pra você, 2027 não precisa ser."
// Ele fala com quem assiste: o balão de 2026 (a Bíblia com poeira), a mão para a câmera em "você", o balão de 2027
// (o aquário cheio); em "não", ele afasta o 2026 com a mão e o quarto clareia.
function scVoce(t) {
  const T0 = at(8), t26 = wtp(8, '2026'), tV = wtp(8, 'você'), t27 = wtp(8, '2027'), tN = wtp(8, 'não'), tS = wtp(8, 'ser');
  const luz = E.inOut(prog(t, t27, tS + 0.3));
  let s = quarto(t, { dia: 1, ceu: lerp(0.6, 1, luz) });
  const v = pulso(t, tV - 0.1, 0.9), nega = prog(t, tN - 0.08, tN + 0.5), fimF = prog(t, tS - 0.1, tS + 0.15);
  const o = { t, bob: Math.sin(t * 2.2) * 2, tilt: nega > 0 && nega < 1 ? Math.sin(nega * Math.PI * 3) * 7 : lerp(3, -3, fimF),
    face: { blink: piscar(t, 7), look: t < tV - 0.2 ? [-0.6, -0.5] : t > t27 - 0.05 && t < tN - 0.1 ? [0.6, -0.5] : [0, 0], curve: lerp(0.15, 0.9, Math.max(prog(t, tV - 0.15, tV), 0) * (t < t26 + 0.9 ? 0.4 : 1)), smirk: t < tV - 0.2 ? 0.5 : 0, brow: t < tV - 0.2 ? [[-0.3, 0.5], [0.2, 0.1]] : [[0.1, 0.4 + 0.3 * fimF], [0.1, 0.4 + 0.3 * fimF]], eyes: fimF > 0.5 ? 'feliz' : null, open: fimF > 0.5 ? 0.5 : 0, mw: 30 },
    armL: { to: nega > 0 ? kf2(t, [[tN - 0.08, [-190, -330]], [tN + 0.12, [-250, -400], E.out], [tN + 0.3, [-120, -300]], [tN + 0.6, [-108, -128]]]) : kf2(t, [[t26 - 0.12, [-108, -128]], [t26 + 0.02, [-210, -300], EZ.lin], [t26 + 0.16, [-190, -330], E.out]]), front: true },
    armR: { to: t < t27 - 0.15 ? kf2(t, [[tV - 0.18, [108, -128]], [tV - 0.06, [210, -290], EZ.lin], [tV + 0.08, [150, -330], EZ.over], [tV + 0.65, [150, -330]], [tV + 0.85, [108, -128]]]) : kf2(t, [[t27 - 0.15, [108, -128]], [t27 - 0.02, [210, -300], EZ.lin], [t27 + 0.12, [196, -350], E.out]]), front: true, hand: 'open' } };
  s += fig({ x: 540, y: FIG_Y, s: FIG_S, c: MATEUS, ...o }).tudo;
  const c = camK(t, [[T0, 540, 1000, 1.3, 1000], [tV - 0.12, 540, 1000, 1.36, 1000], [tV + 0.06, 540, 990, 1.5, 1000, EZ.snap], [t27 - 0.2, 540, 990, 1.46, 1000], [t27, 540, 1000, 1.34, 1000], [tS, 540, 1000, 1.4, 1000], [T_APP, 540, 1000, 1.44, 1000]]);
  let f = cam2(s, c.fx, c.fy, c.z, { sy: c.sy }) + veu('#FFF1CF', 0.16 * luz);
  // balões (na tela, fora da câmera)
  const b26 = pop(t, t26 - 0.08, 0.45), cai = E.in(prog(t, tN, tN + 0.45));
  if (b26 > 0 && cai < 1) f += OP(1 - prog(t, tN + 0.25, tN + 0.45), `<g transform="translate(${f1(-260 * cai)} ${f1(700 * cai * cai)}) rotate(${f1(-30 * cai)} 250 520)">` + balao(258, 470 + Math.sin(t * 2) * 6, 0.98, `<text x="0" y="-52" text-anchor="middle" font-family="Gasoek One" font-size="76" fill="${UI_MUT}">2026</text>` + biblia(0, 70, 0.66, { poeira: 1, aba: true }), b26, -1) + '</g>');
  const b27 = pop(t, t27 - 0.08, 0.45);
  if (b27 > 0) f += balao(822, 470 + Math.cos(t * 2) * 6, 0.98 * (1 + 0.08 * pulso(t, tS, 0.35)), `<text x="0" y="-52" text-anchor="middle" font-family="Gasoek One" font-size="76" fill="${AZUL}">2027</text>` + [0, 1, 2].map((i) => peixinho(-104 + i * 104 + Math.sin(t * 2 + i) * 10, 34 + (i % 2) * 40, 0.78, COR_PEIXE[i], i === 1, t, i)).join(''), b27, 1) + brilhos(t, t27 + 0.1, [[640, 300, 28], [1010, 350, 24], [1000, 610, 22]]);
  return out(f, { vig: 0.7 });
}

// ------------------------------------------------------------------ cartão final dos curtos (regra de 2026-11-30)
function cartaoPlano(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.15, 1.0)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.6, 1.1)), hd = E.out(prog(lt, 0.9, 1.3)), bd = pop(lt, 1.25, 0.45), ip = E.out(prog(lt, 1.65, 2.05)), lg = E.out(prog(lt, 1.85, 2.25));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div style="opacity:${f1(prog(lt, 0.1, 0.3) * 100) / 100}"><div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px">Faça seu plano sob medida</div>
    <img class="play" src="assets/google-play-badge.png" style="margin-top:70px;width:560px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <div class="end-web" style="${up(ip)};margin-top:44px">No iPhone: <b>app.pregaai.com</b></div>
  </div>
  <div class="legal" style="opacity:${lg}">Google Play e o logotipo do Google Play são marcas da Google LLC.</div></div>`;
  // a tela branca abre em círculo por cima do último plano
  const abre = E.out(prog(lt, 0, 0.42));
  const svg = abre >= 1 ? `<rect width="${W}" height="${H}" fill="${C.paper}"/>` : scVoce(t0 - 0.01).svg + `<circle cx="540" cy="900" r="${f1(1250 * abre)}" fill="${C.paper}"/>`;
  return { svg, html: corpo };
}
const T_APP = wtp(9, 'baixa') - 0.12;
const scApp = (t) => cartaoPlano(t, T_APP);
const PRELOAD = ['assets/google-play-badge.png'];

// ------------------------------------------------------------------ linha do tempo
// Os stories são cortados em CORTES: o 1º termina na virada (fim da parte 1) e o 2º, no fim da caminhada (a pausa sem
// fala de partes/pausas.json fica inteira nele). Nenhuma cena atravessa esses pontos.
const T_DEC = wtp(3, 'ele') - 0.14;
const CORTES = [CORTE0, at(8)];
const SCENES = [
  { a: 0, b: at(2), f: scAno2026, ref: null, dark: true },
  { a: at(2), b: at(3), f: scQualquer, ref: null, cut: true, dark: true },
  { a: at(3), b: T_DEC, f: scVirada, ref: null, cut: true, dark: true },
  { a: T_DEC, b: CORTE0, f: scDecide, ref: null, cut: true, dark: true },
  { a: CORTE0, b: T_TELA, f: scConta, ref: null, cut: true, dark: true },
  { a: T_TELA, b: T_SO, f: scCelular, ref: null, cut: true, dark: true },
  { a: T_SO, b: T_UNS, f: scReacao, ref: null, cut: true, dark: true },
  { a: T_UNS, b: at(6), f: scCapitulos, ref: null, cut: true, dark: true },
  { a: at(6), b: T_AQ, f: scLendo, ref: null, cut: true, dark: true },
  { a: T_AQ, b: at(7), f: scAquario, ref: null, cut: true, dark: true },
  { a: at(7), b: T_CAMINHO, f: scMeta, ref: null, cut: true, dark: true },
  { a: T_CAMINHO, b: at(8), f: scCaminho, ref: null, cut: true, dark: true },
  { a: at(8), b: T_APP, f: scVoce, ref: null, cut: true, dark: true },
  { a: T_APP, b: AUDIO_END + 0.2, f: scApp, ref: null, cut: true, dark: false, semCta: true },
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scApp, ref: null, end: true, cut: true },
];

// ------------------------------------------------------------------ efeitos sonoros: [t (narração), 'nome' de assets/sons, volume, duração se for ambiente]
const SOM = (() => {
  const w = wtp, C = T_CONV, tBate = w(0, 'inteira') + 0.14, tR = w(3, 'em') - 0.04, L = [
    // réveillon de 2026: a Bíblia erguida, a batida na mesa, o chicote até o calendário
    [0.0, 'abertura', 0.5], [0.15, 'festa', 0.35, at(1) - 0.2], [w(0, 'prometeu') - 0.05, 'whoosh2', 0.55], [tBate, 'baque', 0.7], [tBate + 0.32, 'toque', 0.3], [tBate + 0.52, 'toque', 0.3], [w(0, '2026') - 0.22, 'whoosh2', 0.5],
    // os meses passam
    [w(1, 'então'), 'pergaminho', 0.55], [w(1, 'que') - 0.08, 'pergaminho', 0.55], [w(1, 'março') - 0.05, 'toque', 0.5], [w(1, 'ele') - 0.04, 'whoosh2', 0.35], [w(1, 'gênesis') - 0.16, 'whoosh2', 0.45], [w(1, 'gênesis') - 0.08, 'carimbo', 0.6], [w(1, 'três'), 'toque', 0.4],
    // a página qualquer
    [at(2) + 0.2, 'pano', 0.35], [w(2, 'abria'), 'pergaminho', 0.5], [w(2, 'abria') + 0.45, 'pergaminho', 0.3], [w(2, 'abria') + 0.95, 'pergaminho', 0.3], [w(2, 'não'), 'toque', 0.5], [w(2, 'não') + 0.22, 'toque', 0.42], [w(2, 'não') + 0.44, 'toque', 0.36], [w(2, 'seguir') + 0.18, 'baque', 0.5],
    // a virada
    [at(3), 'riser', 0.4], [tR, 'pergaminho', 0.6], [tR + 0.05, 'festa', 0.45, CORTE0 - tR - 0.3], [tR + 0.1, 'ceu_abre', 0.35], [T_DEC + 0.12, 'agarra', 0.35], [w(3, 'diferente'), 'ceu_abre', 0.3],
    // a manhã e a conversa
    [CORTE0 + 0.05, 'passaros', 0.3, T_TELA - CORTE0 - 0.3], [CORTE0 + 0.3, 'gole', 0.35], [w(4, 'PregaAI') - 0.08, 'notificacao', 0.5], [T_TELA - 0.3, 'whoosh2', 0.5], [C.app, 'notificacao', 0.35],
    [C.e1, 'notificacao', 0.45], [C.e2, 'notificacao', 0.45], [T_PLANO, 'whoosh2', 0.45], [T_PLANO + 0.25, 'ceu_abre', 0.4],
    [T_SO, 'whoosh2', 0.3], [w(5, 'ele') - 0.05, 'toque', 0.5], [T_UNS, 'whoosh2', 0.3], [w(5, 'três') - 0.06, 'toque', 0.5], [w(5, 'capítulos') - 0.04, 'toque', 0.55], [w(5, 'capítulos') + 0.22, 'toque', 0.6], [w(5, 'por') + 0.05, 'pano', 0.3],
    // o dia lido e o aquário
    [at(6) + 0.1, 'pergaminho', 0.3], [w(6, 'lido') - 0.05, 'notificacao', 0.5], [T_AQ, 'whoosh2', 0.4], [T_AQ + 0.1, 'agua', 0.3, at(7) - T_AQ - 0.1], [T_PEIXES[6] + 0.3, 'ceu_abre', 0.35], [at(7) - 0.4, 'whoosh2', 0.5],
    // a meta e a caminhada
    [at(7), 'brisa', 0.4, T_CAMINHO - at(7)], [w(7, 'meta') + 0.05, 'baque', 0.55], [w(7, 'dezembro') - 0.1, 'toque', 0.5], [T_CAMINHO - 0.2, 'whoosh2', 0.5], [w(7, 'gênesis') - 0.05, 'toque', 0.45], [w(7, 'apocalipse') - 0.1, 'ceu_abre', 0.4],
    [T_ANDA, 'passos_terra', 0.5, T_FIM_J - T_ANDA], [T_ANDA, 'passaros', 0.35, 1.6], [T_ANDA + 1.6, 'chuva', 0.55, 1.5], [T_ANDA + 2.9, 'folhas', 0.5, 1.0], [T_ANDA + 3.7, 'grilos', 0.5, 0.9], [T_ANDA + 4.6, 'passaros', 0.4, T_FIM_J - T_ANDA - 4.6],
    // pra você
    [at(8), 'whoosh2', 0.4], [w(8, '2026') - 0.08, 'toque', 0.45], [w(8, 'você') - 0.1, 'whoosh2', 0.3], [w(8, '2027') - 0.08, 'notificacao', 0.45], [w(8, 'não'), 'whoosh2', 0.45], [w(8, 'não') + 0.4, 'baque', 0.35],
    [T_APP, 'whoosh2', 0.5], [T_APP + 0.15, 'notificacao', 0.5], [T_APP + 1.25, 'toque', 0.45],
  ];
  // digitação: um toque a cada 3 letras
  [[C.d1a, C.d1b, MSG1], [C.d2a, C.d2b, MSG2]].forEach(([a, b, m]) => { for (let i = 0; i < m.length; i += 3) L.push([a + (b - a) * i / m.length, 'toque', 0.22]); });
  T_PEIXES.forEach((td, i) => L.push([td + 0.28, 'toque', 0.36 + i * 0.03]));
  LIVROS.forEach(([, x]) => L.push([T_ANDA + 0.2 + (x - 40) / V_ANDA, 'toque', 0.3]));
  return L;
})();
