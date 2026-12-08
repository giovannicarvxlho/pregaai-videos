// Stories do PregaAI: "2027 não precisa ser igual" (o Mateus e o app). Vertical escrito do zero, boneco articulado do
// boneco-lib.js. Uma narração, duas saídas: o Reel inteiro e o mesmo vídeo cortado em 4 stories (corte.json/stories).
// As telas do app são redesenhadas no traço, com o texto e a estrutura reais do app (conferidos no repo pregaai em
// 2026-12-08: StreakAquariumCard.tsx, ListenerDetailScreen.tsx). Nenhum número de resultado na tela.

const _CHUNKS = buildChunks(SEGS);
const wtp = (i, word) => { for (const c of _CHUNKS) if (c.seg === i) for (const x of c.words) if (x.w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase() === word.toLowerCase()) return x.t; throw new Error(`palavra não achada: ${i} ${word}`); };

// ====================================================================== personagens
const MATEUS = { skin: '#C68B59', hair: '#2A1E18', hairType: 'short', robe: '#2E6B9E', costume: 'moderno', tee: '#F1E9DC', jeans: '#2E3A52', shoe: '#2A2A2A' };
const PASTOR = { skin: '#8D5524', hair: '#191919', hairType: 'short', beard: true, beardLen: 10, robe: '#3A3A48', costume: 'moderno', tee: '#FFFFFF', jeans: '#2A2A34', shoe: '#1E1E1E' };
const IRMA = (i) => ({ skin: ['#E0AC69', '#A86B3C', '#C68B59'][i % 3], hair: ['#5A3A28', '#191919', '#2A1E18'][i % 3], hairType: i % 2 ? 'short' : 'jez', robe: ['#B5484E', '#5E6B4C', '#6B3A7A'][i % 3], costume: 'moderno', tee: '#F1E9DC', jeans: '#2E3A52', shoe: '#2A2A2A' });

// ====================================================================== peças
const AZUL = C.b500, UI_INK = '#37352F', UI_MUT = '#9B9A97', UI_SURF = '#F1F1EF';
const txt = (x, y, s, size, cor, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || 'Geist'}" font-weight="${o.w || 700}" font-size="${size}" fill="${cor}" text-anchor="${o.anchor || 'start'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.op != null ? ` opacity="${r3(o.op)}"` : ''}>${s}</text>`;

// Bíblia fechada, de lado (capa de couro, cruz dourada), com a fita marcadora saindo das primeiras páginas
function biblia(x, y, s, o = {}) {
  let g = `<rect x="-200" y="-56" width="400" height="56" rx="10" fill="#F3ECDD" ${stk(6)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-186" y1="${-46 + i * 9}" x2="186" y2="${-46 + i * 9}" stroke="#D8CFBF" stroke-width="3"/>`;
  g += `<path d="M -214 -66 L 214 -66 Q 224 -66 224 -56 L 224 -50 L -214 -50 Z" fill="#5A2A2A" ${stk(6)}/><rect x="-214" y="0" width="438" height="16" rx="6" fill="#5A2A2A" ${stk(6)}/>`;
  if (o.marcador) {
    // fita perto da capa: o marcador está no começo do livro
    const ty = o.fita ?? 1;
    g += `<path d="M -170 -6 L -176 ${f1(20 + 130 * ty)} L -158 ${f1(4 + 130 * ty)} L -140 ${f1(20 + 130 * ty)} L -146 -6 Z" fill="#B5484E" ${stk(5)}/>`;
  }
  if (o.poeira) { const r = rng(9); for (let i = 0; i < 26; i++) g += `<circle cx="${f1(-200 + r() * 420)}" cy="${f1(-70 - r() * 8)}" r="${f1(3 + r() * 4)}" fill="#BFB6A6" opacity="${r3(0.7 * o.poeira)}"/>`; }
  return G(x, y, s, g);
}
// Bíblia na mão: fechada (capa com cruz) ou aberta (páginas)
const bibliaMao = (aberta = 0, folha = 0) => (x, y) => {
  if (!aberta) return `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-62" y="-86" width="124" height="172" rx="10" fill="#5A2A2A" ${stk(5)}/><path d="M 0 -50 L 0 40 M -30 -18 L 30 -18" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/></g>`;
  let g = `<g transform="translate(${f1(x - 10)} ${f1(y - 50)})"><path d="M -150 -70 Q -76 -90 0 -66 Q 76 -90 150 -70 L 150 60 Q 76 40 0 64 Q -76 40 -150 60 Z" fill="#5A2A2A" ${stk(5)}/>`;
  g += `<path d="M -140 -64 Q -70 -82 0 -60 L 0 56 Q -70 34 -140 52 Z" fill="#FBF7EE" ${stk(4)}/><path d="M 140 -64 Q 70 -82 0 -60 L 0 56 Q 70 34 140 52 Z" fill="#FBF7EE" ${stk(4)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-120" y1="${-40 + i * 18}" x2="-20" y2="${-34 + i * 18}" stroke="#C9C2B6" stroke-width="4"/><line x1="20" y1="${-34 + i * 18}" x2="120" y2="${-40 + i * 18}" stroke="#C9C2B6" stroke-width="4"/>`;
  if (folha > 0 && folha < 1) { const k = Math.cos(folha * Math.PI); g += `<path d="M 0 -60 Q ${f1(70 * k)} ${f1(-80 + 10 * Math.abs(k))} ${f1(140 * k)} -64 L ${f1(140 * k)} 52 Q ${f1(70 * k)} 34 0 56 Z" fill="#FFFFFF" ${stk(4)}/>`; }
  return g + '</g>';
};
// celular pequeno na mão (tela clara com o peixe da marca)
const celMao = (gravando = 0) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-58" y="-104" width="116" height="208" rx="20" fill="#1E1E24" ${stk(5)}/><rect x="-48" y="-92" width="96" height="184" rx="12" fill="#FFFFFF"/>` +
  (gravando ? `<circle cx="0" cy="10" r="${f1(26 + 4 * Math.sin(gravando * 9))}" fill="#E5484D"/>` : `<g transform="translate(-34 -60) scale(0.17)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + [0, 1, 2].map((i) => `<rect x="-34" y="${-6 + i * 24}" width="${i === 1 ? 50 : 68}" height="10" rx="5" fill="#D9D8D4"/>`).join('')) + '</g>';
const caneca = (x, y) => `<g transform="translate(${f1(x)} ${f1(y - 40)})"><rect x="-38" y="-46" width="76" height="92" rx="12" fill="#FFFFFF" ${stk(5)}/><path d="M 36 -24 q 34 0 34 22 q 0 22 -34 22" fill="none" ${stk(14)}/><path d="M 36 -24 q 34 0 34 22 q 0 22 -34 22" fill="none" stroke="#FFFFFF" stroke-width="6"/><rect x="-30" y="-36" width="60" height="12" rx="6" fill="#7A4A2E"/></g>`;

// calendário de parede: faixa vermelha com o mês, número grande; virar = a folha sobe e some
function calendario(x, y, s, mes, num, o = {}) {
  let g = `<rect x="-150" y="-10" width="300" height="300" rx="16" fill="#FFFFFF" ${stk(6)}/><rect x="-150" y="-10" width="300" height="84" rx="16" fill="#E5484D" ${stk(6)}/><rect x="-147" y="50" width="294" height="22" fill="#E5484D"/>`;
  g += `<circle cx="-80" cy="-10" r="10" fill="${OL}"/><circle cx="80" cy="-10" r="10" fill="${OL}"/>`;
  g += txt(0, 50, mes, 46, '#FFFFFF', { anchor: 'middle', w: 800 }) + txt(0, 232, num, o.numSize || 150, UI_INK, { anchor: 'middle', w: 800 });
  return G(x, y, s, g, o.rot || 0);
}
// folha que vira para cima
const folhaVira = (x, y, s, p, mes, num) => (p <= 0 || p >= 1 ? '' : G(x, y, s, `<g transform="scale(1 ${r3(Math.cos(p * Math.PI / 2))})" opacity="${r3(1 - p * 0.6)}">${calendario(0, 0, 1, mes, num)}</g>`));

// quarto à noite (janela com fogos) / de manhã
function quarto(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="${o.dia ? '#E9DCC6' : '#3B3A52'}"/>`;
  const jx = o.janX ?? 640, jy = o.janY ?? 300;
  s += `<rect x="${jx}" y="${jy}" width="340" height="420" rx="16" fill="${o.dia ? '#BFE0F7' : '#141526'}" ${stk(8)}/>`;
  s += `<clipPath id="stJan${o.id || ''}"><rect x="${jx}" y="${jy}" width="340" height="420" rx="16"/></clipPath><g clip-path="url(#stJan${o.id || ''})">`;
  if (o.dia) s += `<circle cx="${jx + 250}" cy="${jy + 330}" r="70" fill="#FFE3A3"/><circle cx="${jx + 250}" cy="${jy + 330}" r="160" fill="url(#jzGlow)" opacity="0.6"/>`;
  else { s += stars(t, 26, 3, jy + 420, 0.8); if (o.fogos) s += fogos(t, jx + 170, jy + 180, o.fogos); }
  s += `</g><line x1="${jx + 170}" y1="${jy}" x2="${jx + 170}" y2="${jy + 420}" ${stk(7)}/><line x1="${jx}" y1="${jy + 210}" x2="${jx + 340}" y2="${jy + 210}" ${stk(7)}/>`;
  s += `<rect x="-300" y="1180" width="1700" height="900" fill="${o.dia ? '#B9946E' : '#4A3F52'}"/><line x1="-300" y1="1180" x2="1400" y2="1180" ${stk(7)}/>`;
  return s;
}
// fogos de artifício: estouros em laço
function fogos(t, cx, cy, k = 1) {
  let g = '';
  [[0, -80, -60, '#FFD27A'], [0.7, 90, -10, '#6FB1FC'], [1.4, -20, 60, '#F07A6E']].forEach(([fase, dx, dy, cor], i) => {
    const p = ((t * 0.7 + fase) % 2.1) / 1.4; if (p > 1) return;
    const r = 30 + 110 * E.out(p), op = (1 - p) * k;
    for (let j = 0; j < 12; j++) { const a = (j / 12) * Math.PI * 2; g += `<line x1="${f1(cx + dx + Math.cos(a) * r * 0.55)}" y1="${f1(cy + dy + Math.sin(a) * r * 0.55)}" x2="${f1(cx + dx + Math.cos(a) * r)}" y2="${f1(cy + dy + Math.sin(a) * r)}" stroke="${cor}" stroke-width="7" stroke-linecap="round" opacity="${r3(op)}"/>`; }
  });
  return g;
}
const mesa = (x, y, w = 760) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="40" rx="10" fill="#8A6440" ${stk(7)}/><rect x="${x - w / 2 + 40}" y="${y + 40}" width="30" height="${1960 - y}" fill="#6B4A33" ${stk(6)}/><rect x="${x + w / 2 - 70}" y="${y + 40}" width="30" height="${1960 - y}" fill="#6B4A33" ${stk(6)}/>`;
// balão de pensamento
function balao(x, y, s, inner, p = 1) {
  if (p <= 0) return '';
  let g = `<circle cx="-150" cy="190" r="16" fill="#FFFFFF" ${stk(5)}/><circle cx="-110" cy="140" r="26" fill="#FFFFFF" ${stk(5)}/>`;
  g += `<path d="M -150 40 C -230 40 -230 -80 -150 -80 C -140 -160 -20 -170 10 -110 C 60 -170 190 -150 180 -60 C 260 -40 240 90 160 80 C 130 140 -10 140 -30 90 C -80 130 -170 110 -150 40 Z" fill="#FFFFFF" ${stk(6)}/>`;
  return G(x, y, s * E.back(clamp(p)), g + inner);
}
const interrogacao = (x, y, s, p) => (p <= 0 ? '' : G(x, y, s * E.back(clamp(p)), `<text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="150" fill="${AZUL}" stroke="${OL}" stroke-width="8" paint-order="stroke">?</text>`));
// selo numerado (A primeira / A segunda)
const selo = (x, y, n, p) => (p <= 0 ? '' : G(x, y, E.back(clamp(p)), `<circle r="78" fill="${AZUL}" ${stk(8)}/><text x="0" y="40" text-anchor="middle" font-family="Gasoek One" font-size="116" fill="#FFFFFF">${n}</text>`));

// igreja por dentro: parede quente, janela alta com a cruz de luz, púlpito e bancos
function igreja(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#E2CDB0"/>`;
  s += `<path d="M 420 1000 L 420 380 A 120 120 0 0 1 660 380 L 660 1000 Z" fill="#FFF1CF" ${stk(8)}/><path d="M 540 300 L 540 960 M 440 520 L 640 520" stroke="#E4B750" stroke-width="18"/>`;
  s += `<path d="M 420 1000 L 120 2000 L 960 2000 L 660 1000 Z" fill="url(#jzBeam)" opacity="0.5"/>`;
  s += `<rect x="-300" y="1060" width="1700" height="900" fill="#9C7A58"/><line x1="-300" y1="1060" x2="1400" y2="1060" ${stk(7)}/><rect x="-300" y="980" width="1700" height="80" fill="#B9946E" ${stk(6)}/>`;
  return s;
}
const pulpito = (x, y, s) => G(x, y, s, `<path d="M -110 0 L -90 -260 L 90 -260 L 110 0 Z" fill="#8A6440" ${stk(7)}/><rect x="-130" y="-290" width="260" height="40" rx="8" fill="#6B4A33" ${stk(6)}/><path d="M -10 -210 L -10 -90 M -50 -170 L 30 -170" stroke="#E4B750" stroke-width="12" stroke-linecap="round"/>`);
const banco = (y, x0 = -100, x1 = 1180, cor = '#7A5634') => `<rect x="${x0}" y="${y - 120}" width="${x1 - x0}" height="70" rx="12" fill="${cor}" ${stk(7)}/><rect x="${x0}" y="${y - 50}" width="${x1 - x0}" height="40" rx="10" fill="${shade(cor, 0.85)}" ${stk(6)}/>`;
// cozinha de manhã: azulejo, janela clara, bancada
function cozinha(t) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#F3EBDD"/>`;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) s += `<rect x="${c * 130 - 40}" y="${700 + r * 70}" width="126" height="66" fill="none" stroke="#E0D4C2" stroke-width="4"/>`;
  s += `<rect x="90" y="250" width="380" height="380" rx="16" fill="#BFE0F7" ${stk(8)}/><circle cx="360" cy="380" r="60" fill="#FFE3A3"/><line x1="280" y1="250" x2="280" y2="630" ${stk(7)}/><line x1="90" y1="440" x2="470" y2="440" ${stk(7)}/>`;
  s += calendario(800, 270, 0.82, 'SEGUNDA', '', { numSize: 1 }) + `<text x="800" y="470" text-anchor="middle" font-family="Geist" font-weight="800" font-size="90" fill="${UI_INK}">SEG</text>`;
  s += `<rect x="-300" y="1180" width="1700" height="900" fill="#CDB48E"/><line x1="-300" y1="1180" x2="1400" y2="1180" ${stk(7)}/>`;
  return s;
}

// ====================================================================== o celular grande e as telas do app
// Tela em coordenadas próprias: 0..520 × 0..1080, fundo branco do app.
function celularGrande(cx, cy, sc, tela, o = {}) {
  const id = 'stTela' + (UID++);
  let g = `<rect x="0" y="0" width="560" height="1120" rx="70" fill="#1E1E24" ${stk(8)}/><rect x="20" y="20" width="520" height="1080" rx="52" fill="#FFFFFF"/>`;
  g += `<clipPath id="${id}"><rect x="20" y="20" width="520" height="1080" rx="52"/></clipPath><g clip-path="url(#${id})"><g transform="translate(20 20)">${tela}</g></g>`;
  g += `<rect x="210" y="34" width="140" height="34" rx="17" fill="#1E1E24"/>`;
  return `<g transform="translate(${f1(cx - 280 * sc)} ${f1(cy - 560 * sc)}) rotate(${f1(o.rot || 0)} 280 560) scale(${r3(sc)})">${g}</g>`;
}
const barraApp = (titulo) => `<rect x="0" y="0" width="520" height="150" fill="#FFFFFF"/><g transform="translate(34 86) scale(0.16)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + txt(104, 126, titulo, 42, UI_INK, { w: 800 }) + `<line x1="0" y1="150" x2="520" y2="150" stroke="#EDECE9" stroke-width="3"/>`;
// bolha de conversa (app à esquerda, cinza; pessoa à direita, azul)
function bolha(y, linhas, lado, p) {
  if (p <= 0) return '';
  const w = 440, h = 36 + linhas.length * 56, x = lado === 'eu' ? 520 - 30 - w : 30, a = E.out(clamp(p));
  let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${lado === 'eu' ? AZUL : UI_SURF}"/>`;
  linhas.forEach((l, i) => { g += txt(x + 30, y + 66 + i * 56, l, 42, lado === 'eu' ? '#FFFFFF' : UI_INK, { w: 600 }); });
  return `<g opacity="${r3(a)}" transform="translate(0 ${f1((1 - a) * 30)})">${g}</g>`;
}
const digitando = (t, y) => `<rect x="30" y="${y}" width="120" height="64" rx="26" fill="${UI_SURF}"/>` + [0, 1, 2].map((i) => `<circle cx="${62 + i * 28}" cy="${y + 32}" r="9" fill="${UI_MUT}" opacity="${r3(0.4 + 0.6 * Math.max(0, Math.sin(t * 9 - i)))}"/>`).join('');
function telaConversa(t, t0, tEu, tPlano) {
  let s = barraApp('PregaAI');
  s += bolha(200, ['Quanto tempo você', 'tem por dia?'], 'app', prog(t, t0, t0 + 0.35));
  s += bolha(400, ['15 minutos,', 'de manhã'], 'eu', prog(t, tEu, tEu + 0.35));
  if (t > tEu + 0.4 && t < tPlano - 0.1) s += digitando(t, 600);
  return s;
}
// plano: lista de dias com o que ler e os componentes (Leitura, Meditação, Oração), como no app
function telaPlano(t, t0) {
  let s = barraApp('Meu plano');
  s += txt(34, 214, '15 min · de manhã', 36, UI_MUT, { w: 600 });
  s += `<rect x="34" y="240" width="452" height="14" rx="7" fill="${UI_SURF}"/><rect x="34" y="240" width="${f1(452 * 0.04 * E.out(prog(t, t0 + 1.2, t0 + 2)))}" height="14" rx="7" fill="${AZUL}"/>`;
  const dias = [['Dia 1', 'João 1', 'hoje'], ['Dia 2', 'João 2', ''], ['Dia 3', 'João 3', ''], ['Dia 4', 'João 4', ''], ['Dia 5', 'João 5', '']];
  dias.forEach(([d, l, st], i) => {
    const p = E.out(prog(t, t0 + 0.15 + i * 0.12, t0 + 0.5 + i * 0.12)), y = 290 + i * 150;
    let g = `<rect x="34" y="${y}" width="452" height="130" rx="18" fill="${i === 0 ? '#EAF3FD' : UI_SURF}" ${i === 0 ? `stroke="${AZUL}" stroke-width="4"` : ''}/>`;
    g += txt(64, y + 50, d, 32, i === 0 ? AZUL : UI_MUT, { w: 700 }) + txt(64, y + 104, l, 46, UI_INK, { w: 800 });
    if (st) g += `<rect x="352" y="${y + 36}" width="104" height="44" rx="22" fill="${AZUL}"/>` + txt(404, y + 68, 'Hoje', 30, '#FFFFFF', { anchor: 'middle' });
    else g += ['L', 'M', 'O'].map((k, j) => `<circle cx="${380 + j * 38}" cy="${y + 66}" r="15" fill="#FFFFFF" stroke="#D9D8D4" stroke-width="3"/>`).join('');
    s += `<g opacity="${r3(p)}" transform="translate(${f1((1 - p) * 60)} 0)">${g}</g>`;
  });
  s += txt(260, 1048, 'Leitura · Meditação · Oração', 30, UI_MUT, { anchor: 'middle', w: 600 });
  return s;
}
// aquário da ofensiva: água com ondas, peixes que aparecem um a um, bolinhas da semana e a frase do app
function peixe(x, y, s, cor, flip, t, i) {
  const w = Math.sin(t * 6 + i) * 8;
  return G(x, y + Math.sin(t * 1.7 + i) * 6, s, `<path d="M -44 0 L -74 ${f1(-26 + w)} L -74 ${f1(26 + w)} Z" fill="${shade(cor, 0.85)}" ${stk(4)}/><ellipse cx="0" cy="0" rx="50" ry="30" fill="${cor}" ${stk(4)}/><circle cx="26" cy="-6" r="6" fill="${C.d1}"/>`, 0, flip ? -s : null) ;
}
const COR_PEIXE = ['#F2A65A', '#6FB1FC', '#F07A6E', '#F9D779', '#76C382', '#E3858F', '#AAD1FF'];
function aquario(t, n, o = {}) {
  // card 452 × 560, em (34, y0)
  const y0 = o.y0 ?? 200, wv = (k) => { let d = `M 0 ${110 + Math.sin(t * 2 + k) * 6}`; for (let x = 0; x <= 452; x += 26) d += ` L ${x} ${f1(110 + Math.sin(t * 2.4 + x / 40 + k) * 9)}`; return d + ' L 452 560 L 0 560 Z'; };
  const id = 'stAq' + (UID++);
  let g = `<clipPath id="${id}"><rect x="0" y="0" width="452" height="560" rx="26"/></clipPath><g clip-path="url(#${id})"><rect width="452" height="560" fill="#EAF3FD"/>`;
  g += `<path d="${wv(0)}" fill="#9CCBF3" opacity="0.6"/><path d="${wv(2)}" fill="#6FB1FC" opacity="0.55"/>`;
  const r = rng(4);
  for (let i = 0; i < 40; i++) {
    const px = 50 + r() * 350, py = 200 + r() * 300, k = 0.38 + r() * 0.3, fl = r() < 0.5, cor = COR_PEIXE[i % 7];
    if (i >= Math.floor(n)) break;
    const sp = (t * (14 + r() * 18) * (fl ? -1 : 1) + px) % 452, x = ((sp % 452) + 452) % 452;
    const nasce = o.nasce && i === Math.floor(n) - 1 ? o.nasce : 1;
    g += G(0, 0, 1, peixe(x, py, k * E.back(clamp(nasce)), cor, fl, t, i));
    if (o.nasce && i === Math.floor(n) - 1 && nasce < 1) g += `<circle cx="${f1(x)}" cy="${f1(py)}" r="${f1(90 * nasce)}" fill="#FFFFFF" opacity="${r3(0.6 * (1 - nasce))}"/>`;
  }
  for (let i = 0; i < 8; i++) { const p = (t * 0.5 + i / 8) % 1, bx = 40 + ((i * 97) % 380); g += `<circle cx="${f1(bx + Math.sin(p * 9) * 8)}" cy="${f1(540 - p * 420)}" r="${f1(5 + (i % 3) * 3)}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${r3(1 - p)}"/>`; }
  g += `</g><rect x="0" y="0" width="452" height="560" rx="26" fill="none" stroke="#D9E8F7" stroke-width="4"/>`;
  return `<g transform="translate(34 ${y0})">${g}</g>`;
}
function telaAquario(t, n, frase, o = {}) {
  let s = barraApp('Ofensiva');
  s += txt(34, 206, `${o.dias ?? Math.floor(n)} ${(o.dias ?? Math.floor(n)) === 1 ? 'dia' : 'dias'}`, 56, UI_INK, { w: 800 });
  s += aquario(t, n, { y0: 236, nasce: o.nasce });
  s += txt(260, 870, frase, frase.length > 20 ? 34 : 42, UI_INK, { anchor: 'middle', w: 800, op: o.fraseOp ?? 1 });
  const sem = o.semana ?? 0;
  ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].forEach((d, i) => {
    const on = i < sem, x = 64 + i * 66;
    s += `<circle cx="${x}" cy="960" r="28" fill="${on ? AZUL : UI_SURF}"/>` + txt(x, 971, d, 28, on ? '#FFFFFF' : UI_MUT, { anchor: 'middle' });
  });
  return s;
}
// gravação do culto: botão vermelho, onda e tempo
function telaGravar(t, tG) {
  let s = barraApp('Gravar culto');
  const on = t >= tG, p = pop(t, tG, 0.3), dt = Math.max(0, t - tG);
  s += txt(260, 330, on ? `00:0${Math.min(9, Math.floor(dt))}` : '00:00', 72, UI_INK, { anchor: 'middle', w: 800, font: 'Geist Mono' });
  for (let i = 0; i < 24; i++) { const a = on ? 20 + 70 * Math.abs(Math.sin(t * 7 + i * 0.9) * Math.sin(t * 2.3 + i * 0.4)) : 6; s += `<rect x="${f1(56 + i * 17)}" y="${f1(520 - a / 2)}" width="9" height="${f1(a)}" rx="4" fill="${on ? '#E5484D' : '#D9D8D4'}"/>`; }
  const r = 96 * (on ? 1 - 0.12 * p + 0.04 * Math.sin(t * 6) : 1);
  s += `<circle cx="260" cy="800" r="${f1(130 + (on ? 20 * Math.sin(t * 6) : 0))}" fill="#E5484D" opacity="${on ? 0.15 : 0}"/><circle cx="260" cy="800" r="${f1(r)}" fill="#E5484D"/>`;
  s += on ? `<rect x="226" y="766" width="68" height="68" rx="12" fill="#FFFFFF"/>` : `<circle cx="260" cy="800" r="34" fill="#FFFFFF"/>`;
  s += txt(260, 1000, on ? 'Gravando' : 'Toque para gravar', 40, UI_MUT, { anchor: 'middle', w: 600 });
  return s;
}
// resumo do culto (abas Resumo e Transcrição; texto base, pontos principais e aplicação, como no app)
function telaResumo(t, tT, tP, tA) {
  let s = barraApp('Culto de domingo');
  s += `<rect x="34" y="180" width="452" height="64" rx="32" fill="${UI_SURF}"/><rect x="40" y="186" width="220" height="52" rx="26" fill="#FFFFFF"/>` + txt(150, 224, 'Resumo', 32, UI_INK, { anchor: 'middle' }) + txt(372, 224, 'Transcrição', 32, UI_MUT, { anchor: 'middle', w: 600 });
  const bloco = (y, h, t0, titulo, corpo) => { const p = E.out(prog(t, t0, t0 + 0.4)); if (p <= 0) return ''; return `<g opacity="${r3(p)}" transform="translate(0 ${f1((1 - p) * 40)})"><rect x="34" y="${y}" width="452" height="${h}" rx="20" fill="${UI_SURF}"/>` + txt(60, y + 52, titulo, 32, AZUL, { w: 800, ls: 1 }) + corpo + '</g>'; };
  s += bloco(276, 130, tT, 'TEXTO BASE', txt(60, y0(276) + 110, 'Salmos 119:105', 48, UI_INK, { w: 800 }));
  let pts = '';
  for (let i = 0; i < 3; i++) { const yy = 438 + 92 + i * 62; pts += `<circle cx="74" cy="${yy - 10}" r="9" fill="${AZUL}"/><rect x="100" y="${yy - 22}" width="${[330, 280, 310][i]}" height="22" rx="11" fill="#D9D8D4"/>`; }
  s += bloco(438, 290, tP, 'PONTOS PRINCIPAIS', pts);
  s += bloco(760, 210, tA, 'COMO APLICAR', `<rect x="60" y="836" width="390" height="22" rx="11" fill="#D9D8D4"/><rect x="60" y="878" width="330" height="22" rx="11" fill="#D9D8D4"/><rect x="60" y="920" width="250" height="22" rx="11" fill="#D9D8D4"/>`);
  return s;
}
const y0 = (y) => y;
// fundo atrás do celular grande: azul claro da marca, com luz
const fundoApp = (t, cor = '#DCEBFA') => `<rect x="-300" y="-200" width="1700" height="2400" fill="${cor}"/><circle cx="540" cy="760" r="${f1(640 + 20 * Math.sin(t * 1.5))}" fill="#FFFFFF" opacity="0.55"/>`;

// ====================================================================== cenas
// ------------------------------------------------------------------ 0. "O Mateus prometeu ler a Bíblia todo dia."
// Réveillon: fogos na janela, calendário em 1º de janeiro de 2026, Mateus levanta a Bíblia, decidido.
function scPromessa(t) {
  let s = quarto(t, { fogos: 1, id: 'a', janY: 620, janX: 690 });
  s += calendario(200, 650, 0.85, 'JAN 2026', '1');
  const lev = EZ.over(prog(t, wtp(0, 'prometeu') - 0.1, wtp(0, 'prometeu') + 0.3));
  s += mesa(540, 1260, 900);
  s += fig({ x: 540, y: 1620, s: 1.55, c: MATEUS, t, bob: Math.sin(t * 2.4) * 3, tilt: lerp(0, -4, lev),
    face: { look: [0.2, lerp(0, -0.6, lev)], curve: 0.7, brow: [[0.3, 0.3], [0.3, 0.3]], blink: piscar(t, 1) },
    armR: { to: [lerp(110, 150, lev), lerp(-140, -470, lev)], hand: 'mitt', front: true, prop: bibliaMao(0) }, armL: { to: [-110, -150] } }).tudo;
  s += `<rect x="-300" y="1260" width="1700" height="60" fill="#8A6440" ${stk(7)}/>`;
  return out(cam(s, 540, 820, 1.0 + 0.05 * prog(t, 0, at(1))), { vig: 0.9 });
}

// ------------------------------------------------------------------ 1. "Então por que, em março, o marcador ainda tava em Gênesis três?"
// A Bíblia na mesa, com poeira; o calendário vira JAN, FEV, MAR; em "Gênesis", a câmera desce até a fita marcadora.
function scMarco(t) {
  const T0 = at(1), tM = wtp(1, 'março'), tG = wtp(1, 'gênesis');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#3B3A52"/><rect x="-300" y="1100" width="1700" height="900" fill="#8A6440"/><line x1="-300" y1="1100" x2="1400" y2="1100" ${stk(7)}/>`;
  s += `<circle cx="540" cy="1000" r="700" fill="url(#jzGlow)" opacity="0.25"/>`;
  // calendário na parede
  const f1t = T0 + 0.3, f2t = tM - 0.45, f3t = tM - 0.05;
  const mes = t < f2t ? ['JAN 2026', '1'] : t < f3t ? ['FEV 2026', '1'] : ['MAR 2026', '1'];
  s += calendario(540, 300, 1.25, mes[0], mes[1]);
  if (t >= f2t && t < f2t + 0.35) s += folhaVira(540, 300, 1.25, prog(t, f2t, f2t + 0.35), 'JAN 2026', '1');
  if (t >= f3t && t < f3t + 0.35) s += folhaVira(540, 300, 1.25, prog(t, f3t, f3t + 0.35), 'FEV 2026', '1');
  s += biblia(540, 1100, 1.6, { marcador: true, poeira: 1 - 0.0 * f1t, fita: 1 });
  // etiqueta da fita: GÊNESIS 3
  const pe = pop(t, tG - 0.1, 0.45);
  if (pe > 0) s += `<path d="M 330 1000 Q 300 1080 270 1120" fill="none" ${stk(7)} opacity="${r3(clamp(pe))}"/>` + G(420, 900, pe, `<rect x="-210" y="-60" width="420" height="120" rx="22" fill="#FFFFFF" ${stk(7)}/><text x="0" y="26" text-anchor="middle" font-family="Gasoek One" font-size="70" fill="#B5484E">GÊNESIS 3</text>`, -4);
  const desce = E.inOut(prog(t, tG - 0.3, tG + 0.5));
  return out(cam(s, lerp(540, 470, desce), lerp(820, 1000, desce), lerp(1.0, 1.25, desce)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 2. "Ele abria numa página qualquer e não sabia por onde seguir."
function scQualquer(t) {
  const T0 = at(2), tA = wtp(2, 'abria'), tQ = wtp(2, 'qualquer'), tN = wtp(2, 'não');
  let s = quarto(t, { id: 'b' });
  s += mesa(540, 1300, 900);
  const folha = ((t - tA) * 2.2) % 1, vira = t > tA && t < tN ? folha : 0;
  s += fig({ x: 540, y: 1640, s: 1.6, c: MATEUS, t, tilt: Math.sin(t * 1.5) * 3,
    face: { look: [t > tN ? 0.6 : 0, t > tN ? -0.7 : 0.6], brow: t > tN ? [[-0.6, 0.4], [-0.6, 0.4]] : [[0, 0], [0, 0]], curve: t > tN ? -0.3 : 0, mouth: t > tN + 0.3 ? 'o' : null, open: t > tN + 0.3 ? 0.15 : 0, blink: piscar(t, 2) },
    armR: { to: [50, -150], hand: 'mitt', front: true, prop: bibliaMao(1, vira) }, armL: { to: [-70, -150], hand: 'mitt', front: true } }).tudo;
  s += `<rect x="-300" y="1300" width="1700" height="60" fill="#8A6440" ${stk(7)}/>`;
  s += interrogacao(300, 640, 1, prog(t, tN, tN + 0.35)) + interrogacao(790, 560, 0.8, prog(t, tN + 0.25, tN + 0.6)) + interrogacao(560, 500, 0.6, prog(t, tN + 0.5, tN + 0.85));
  return out(cam(s, 540, 900, 1.05 + 0.06 * prog(t, T0, at(3))), { vig: 0.9 });
}

// ------------------------------------------------------------------ 3. "No domingo, o pastor pregou uma mensagem que mexeu com ele."
function scDomingo(t) {
  const T0 = at(3), tMx = wtp(3, 'mexeu');
  let s = '';
  const g = Math.sin(t * 3.2);
  s = igreja(t) + fig({ x: 300, y: 1060, s: 0.85, c: PASTOR, t, bob: Math.sin(t * 2) * 2,
    face: { look: [0.6, 0.1], curve: 0.4, open: 0.15 + 0.15 * Math.max(0, Math.sin(t * 11)), mw: 22, blink: piscar(t, 3) },
    armR: { to: [lerp(130, 170, (g + 1) / 2), lerp(-260, -360, (g + 1) / 2)], hand: 'open', front: true }, armL: { to: [-110, -150] } }).tudo + pulpito(300, 1080, 0.9);
  // bancos e gente
  s += banco(1260, -100, 1180);
  [[120, 0], [930, 2]].forEach(([x, i]) => { s += fig({ x, y: 1330, s: 0.95, c: IRMA(i), t, face: { look: [-0.5, -0.2], curve: 0.3, blink: piscar(t, i + 4) } }).tudo; });
  const mx = E.out(prog(t, tMx - 0.1, tMx + 0.4));
  s += fig({ x: 560, y: 1600, s: 1.5, c: MATEUS, t, tilt: lerp(0, -5, mx),
    face: { look: [-0.6, -0.4], wide: 0.25 + 0.35 * mx, curve: lerp(0, 0.5, mx), brow: [[-0.3 * mx, 0.4], [-0.3 * mx, 0.4]], blink: piscar(t, 1) },
    armR: { to: [lerp(110, 10, mx), lerp(-140, -270, mx)], hand: 'mitt', front: true }, armL: { to: [-110, -150] } }).tudo;
  s += banco(1500, -100, 1180, '#6B4A33');
  return out(cam(s, 540, 960, 1.0 + 0.06 * prog(t, T0, at(4))), { vig: 0.8 });
}

// ------------------------------------------------------------------ 4. "Na segunda, ele não lembrava nem do versículo."
function scEsqueceu(t) {
  const T0 = at(4), tL = wtp(4, 'versículo');
  let s = cozinha(t);
  // balão com as linhas da pregação que se apagam
  const p = prog(t, T0 + 0.4, T0 + 0.8), some = prog(t, tL - 0.2, tL + 0.6);
  let linhas = '';
  for (let i = 0; i < 3; i++) linhas += `<rect x="${-120}" y="${-50 + i * 40}" width="${[250, 200, 230][i]}" height="18" rx="9" fill="#9B9A97" opacity="${r3(1 - clamp(some * 1.6 - i * 0.25))}"/>`;
  linhas += `<text x="30" y="60" text-anchor="middle" font-family="Gasoek One" font-size="110" fill="${AZUL}" opacity="${r3(some)}">?</text>`;
  s += balao(700, 620, 1.1, linhas, p);
  s += fig({ x: 420, y: 1640, s: 1.6, c: MATEUS, t, tilt: 5 + Math.sin(t * 2) * 2,
    face: { look: [0.6, -0.6], brow: [[-0.5, 0.3], [-0.5, 0.3]], curve: -0.25, lid: 0.15, blink: piscar(t, 2) },
    armR: { to: [lerp(110, 60, E.inOut(prog(t, T0 + 0.6, T0 + 1.2))), lerp(-140, -470, E.inOut(prog(t, T0 + 0.6, T0 + 1.2))) + Math.sin(t * 14) * 8 * prog(t, T0 + 1.2, T0 + 1.4)], hand: 'mitt' },
    armL: { to: [-40, -230], hand: 'mitt', front: true, prop: caneca } }).tudo;
  return out(cam(s, 520, 920, 1.04 + 0.05 * prog(t, T0, at(5))), { vig: 0.7 });
}

// ------------------------------------------------------------------ 5. "Em 2027, ele mudou duas coisas."
// A folha de 2026 cai do calendário grande e aparece 2027, com fogos; em "duas coisas", os selos 1 e 2.
function scVirada(t) {
  const T0 = at(5), tA = wtp(5, '2027'), tD = wtp(5, 'duas');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#1E2240"/>` + stars(t, 50, 8, 1900, 0.9) + fogos(t, 540, 380, 1) + fogos(t + 0.8, 260, 900, 0.8) + fogos(t + 1.6, 830, 860, 0.8);
  s += calendario(540, 430, 2.0, 'JANEIRO', '2027', { numSize: 104 });
  const cai = E.in(prog(t, tA - 0.2, tA + 0.5));
  if (cai < 1) s += G(540 + 120 * cai, 430 + 900 * cai, 2.0, calendario(0, 0, 1, 'DEZEMBRO', '2026', { numSize: 104 }), 25 * cai);
  s += selo(380, 1080, '1', prog(t, tD, tD + 0.35)) + selo(700, 1080, '2', prog(t, tD + 0.25, tD + 0.6));
  return out(cam(s, 540, 860, 1.0 + 0.05 * prog(t, T0, at(6))), { vig: 1.0 });
}

// ------------------------------------------------------------------ 6. "A primeira: contou pro PregaAI que tinha quinze minutos de manhã, e ganhou um plano só pra ele."
const T_TELA6 = () => wtp(6, 'contou') + 0.1;
function scPrimeira(t) {
  const T0 = at(6);
  let s = quarto(t, { dia: true, id: 'c' });
  s += mesa(540, 1300, 900) + caneca(240, 1300);
  s += fig({ x: 560, y: 1640, s: 1.6, c: MATEUS, t, bob: Math.sin(t * 2) * 2,
    face: { look: [0.3, 0.9], curve: 0.4, blink: piscar(t, 1) },
    armR: { to: [100, -150], hand: 'mitt', front: true, prop: celMao(0) }, armL: { to: [-110, -150] } }).tudo;
  s += `<rect x="-300" y="1300" width="1700" height="60" fill="#8A6440" ${stk(7)}/>`;
  s += selo(170, 460, '1', prog(t, T0 + 0.2, T0 + 0.55));
  const z = E.in(prog(t, T_TELA6() - 0.35, T_TELA6()));
  return out(cam(s, lerp(540, 600, z), lerp(900, 1100, z), 1.0 + 2.2 * z), { vig: 0.8 });
}
function scConversa(t) {
  const tEu = wtp(6, 'quinze') - 0.15, tPl = wtp(6, 'ganhou') - 0.1;
  const tela = t < tPl ? telaConversa(t, T_TELA6() + 0.1, tEu, tPl) : telaPlano(t, tPl);
  let s = fundoApp(t) + celularGrande(540, 760, 0.98, tela);
  return out(cam(s, 540, 760, 1.0 + 0.03 * prog(t, T_TELA6(), at(7))), { vig: 0.4 });
}

// ------------------------------------------------------------------ 7. "Cada dia que termina, aparece um peixe novo no aquário."
// Os peixes entram um a um no aquário (um por dia), e as bolinhas da semana enchem.
function scAquario(t) {
  const T0 = at(7), t1 = wtp(7, 'aparece'), dias = 1 + Math.floor(clamp(prog(t, t1, fim(7) + 0.2)) * 6.999);
  const nasce = prog(t, t1 + (dias - 1) * ((fim(7) + 0.2 - t1) / 7), t1 + (dias - 1) * ((fim(7) + 0.2 - t1) / 7) + 0.35);
  const frase = t < t1 ? 'Conquiste seu primeiro peixe hoje' : dias >= 7 ? 'Uma semana no aquário' : 'Peixe diário conquistado';
  let s = fundoApp(t) + celularGrande(540, 760, 0.98, telaAquario(t, t < t1 ? 0 : dias, frase, { semana: t < t1 ? 0 : dias, nasce, dias: t < t1 ? 0 : dias }));
  return out(cam(s, 540, 760, 1.03 + 0.03 * prog(t, T0, at(8))), { vig: 0.4 });
}

// ------------------------------------------------------------------ 8. "No fim de janeiro, a tela dizia: um mês com Deus."
function scUmMes(t) {
  const T0 = at(8), tM = wtp(8, 'mês') - 0.15, n = lerp(7, 30, E.inOut(prog(t, T0, tM)));
  const frase = t >= tM ? 'Um mês com Deus' : 'Uma semana no aquário';
  let s = fundoApp(t, '#D6E8F8') + celularGrande(540, 760, 0.98, telaAquario(t, n, frase, { semana: 7, dias: Math.floor(n), fraseOp: t >= tM ? E.out(prog(t, tM, tM + 0.3)) : 1 }));
  // brilho em volta do celular quando a frase aparece
  s = `<g>${s}</g>` + (t >= tM ? `<circle cx="540" cy="1000" r="${f1(300 + 300 * prog(t, tM, tM + 0.8))}" fill="none" stroke="#FFFFFF" stroke-width="12" opacity="${r3(0.7 * (1 - prog(t, tM, tM + 0.8)))}"/>` : '');
  return out(cam(s, 540, lerp(760, 900, E.inOut(prog(t, tM - 0.2, tM + 0.6))), lerp(1.03, 1.25, E.inOut(prog(t, tM - 0.2, tM + 0.6)))), { vig: 0.4 });
}

// ------------------------------------------------------------------ 9. "A segunda: no culto, ele aperta gravar."
function scGravar(t) {
  const T0 = at(9), tG = wtp(9, 'gravar') - 0.05, tC = wtp(9, 'culto');
  if (t < tC + 0.5) {
    // plano aberto: o culto, o pastor ao longe, Mateus no banco com o celular
    let s = igreja(t) + fig({ x: 540, y: 1060, s: 0.75, c: PASTOR, t, face: { look: [0, 0.2], curve: 0.3, open: 0.12 + 0.12 * Math.max(0, Math.sin(t * 11)), mw: 22, blink: piscar(t, 3) } }).tudo + pulpito(540, 1080, 0.8);
    s += banco(1260);
    s += fig({ x: 760, y: 1560, s: 1.35, c: MATEUS, t, face: { look: [-0.4, -0.3], curve: 0.3, blink: piscar(t, 1) }, armR: { to: [100, -150], hand: 'mitt', front: true, prop: celMao(0) }, armL: { to: [-110, -150] } }).tudo;
    s += banco(1520, -100, 1180, '#6B4A33') + selo(180, 460, '2', prog(t, T0 + 0.2, T0 + 0.55));
    return out(cam(s, 600, 960, 1.0 + 0.04 * prog(t, T0, tC + 0.5)), { vig: 0.8 });
  }
  let s = fundoApp(t, '#F3DCD6') + celularGrande(540, 760, 0.98, telaGravar(t, tG));
  return out(cam(s, 540, 780, 1.0 + 0.05 * prog(t, tC + 0.5, at(10))), { vig: 0.4 });
}

// ------------------------------------------------------------------ 10. "O PregaAI devolve o texto base, os pontos principais e como aplicar."
function scResumo(t) {
  const T0 = at(10), tT = wtp(10, 'texto') - 0.1, tP = wtp(10, 'pontos') - 0.1, tA = wtp(10, 'aplicar') - 0.15;
  let s = fundoApp(t) + celularGrande(540, 760, 0.98, telaResumo(t, tT, tP, tA));
  return out(cam(s, 540, kf(t, [[T0, 700], [tP, 760], [tA, 860]]), kf(t, [[T0, 1.05], [tP, 1.08], [tA, 1.1]])), { vig: 0.4 });
}

// ------------------------------------------------------------------ 11. "Na segunda-feira, ele lembra."
// A mesma cozinha da cena 4, agora com a lâmpada acesa no balão (Salmos 119:105) e o sorriso.
function scLembra(t) {
  const T0 = at(11), tL = wtp(11, 'lembra') - 0.1;
  let s = cozinha(t);
  const p = prog(t, T0 + 0.2, T0 + 0.6), acende = pop(t, tL, 0.4);
  const lamp = `<circle cx="20" cy="-10" r="${f1(70 + 40 * acende)}" fill="url(#jzGlow)" opacity="${r3(acende)}"/><path d="M -20 30 C -60 -10 -50 -90 20 -90 C 90 -90 100 -10 60 30 L 50 60 L -10 60 Z" fill="${acende > 0.3 ? '#FFE27A' : '#EDE8E1'}" ${stk(6)}/><rect x="-6" y="60" width="52" height="34" rx="8" fill="#9B9A97" ${stk(5)}/>`;
  s += balao(700, 620, 1.1, lamp, p);
  s += fig({ x: 420, y: 1640, s: 1.6, c: MATEUS, t, tilt: -3 + Math.sin(t * 2) * 2,
    face: { look: [0.5, -0.5], curve: lerp(0.3, 0.9, acende), eyes: acende > 0.6 ? 'feliz' : null, blink: piscar(t, 2) },
    armR: { to: [110, -150], hand: 'mitt', front: true, prop: celMao(0) }, armL: { to: [-60, -230], hand: 'mitt', front: true, prop: caneca } }).tudo;
  return out(cam(s, 520, 920, 1.04 + 0.05 * prog(t, T0, at(12))), { vig: 0.7 });
}

// ------------------------------------------------------------------ 12. "Se 2026 foi assim pra você, 2027 não precisa ser."
// Mateus de frente, perto; em "você", a mão aberta para quem assiste; atrás, o calendário de 2027.
function scVoce(t) {
  const T0 = at(12), tV = wtp(12, 'você') - 0.15;
  let s = quarto(t, { dia: true, id: 'd' });
  s += calendario(230, 330, 1.0, 'JAN 2027', '1');
  const m = E.out(prog(t, tV, tV + 0.4));
  s += fig({ x: 540, y: 1900, s: 2.15, c: MATEUS, t, bob: Math.sin(t * 2) * 3,
    face: { look: [0, 0.1], curve: 0.7, brow: [[0.1, 0.3], [0.1, 0.3]], blink: piscar(t, 1) },
    armR: { to: [lerp(110, 215, m), lerp(-140, -250, m)], hand: 'open', front: true }, armL: { to: [-110, -150] } }).tudo;
  return out(cam(s, 540, 960, 1.0 + 0.06 * prog(t, T0, AUDIO_END)), { vig: 0.7 });
}

// ------------------------------------------------------------------ cartão final dos curtos (regra de 2026-11-30)
function cartaoPlano(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), ip = E.out(prog(lt, 1.6, 2.0)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px">Faça seu plano sob medida</div>
    <img class="play" src="assets/google-play-badge.png" style="margin-top:70px;width:560px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <div class="end-web" style="${up(ip)};margin-top:44px">No iPhone: <b>app.pregaai.com</b></div>
  </div>
  <div class="legal" style="opacity:${lg}">Google Play e o logotipo do Google Play são marcas da Google LLC.</div>`;
  return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html: corpo };
}
const T_APP = wtp(13, 'baixa') - 0.12;
const scApp = (t) => cartaoPlano(t, T_APP);
const PRELOAD = ['assets/google-play-badge.png'];

// ------------------------------------------------------------------ linha do tempo (corte seco entre os planos)
// Os stories são cortados nos intervalos entre as partes (fim da frase 5, 8 e 11): nenhuma cena atravessa esses pontos.
const T_TELA = T_TELA6();
// pontos de corte dos stories (no meio da pausa entre as partes); a cena de cada parte já começa ali
const CORTES = [5, 8, 11].map((i) => (fim(i) + seg(i + 1)) / 2);
const SCENES = [
  { a: 0, b: at(1), f: scPromessa, ref: null, dark: true },
  { a: at(1), b: at(2), f: scMarco, ref: null, cut: true, dark: true },
  { a: at(2), b: at(3), f: scQualquer, ref: null, cut: true, dark: true },
  { a: at(3), b: at(4), f: scDomingo, ref: null, cut: true, dark: true },
  { a: at(4), b: at(5), f: scEsqueceu, ref: null, cut: true, dark: true },
  { a: at(5), b: CORTES[0], f: scVirada, ref: null, cut: true, dark: true },
  { a: CORTES[0], b: T_TELA, f: scPrimeira, ref: null, cut: true, dark: true },
  { a: T_TELA, b: at(7), f: scConversa, ref: null, cut: true, dark: true },
  { a: at(7), b: at(8), f: scAquario, ref: null, cut: true, dark: true },
  { a: at(8), b: CORTES[1], f: scUmMes, ref: null, cut: true, dark: true },
  { a: CORTES[1], b: at(10), f: scGravar, ref: null, cut: true, dark: true },
  { a: at(10), b: at(11), f: scResumo, ref: null, cut: true, dark: true },
  { a: at(11), b: CORTES[2], f: scLembra, ref: null, cut: true, dark: true },
  { a: CORTES[2], b: T_APP, f: scVoce, ref: null, cut: true, dark: true },
  { a: T_APP, b: AUDIO_END + 0.2, f: scApp, ref: null, cut: true, dark: false, semCta: true },
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scApp, ref: null, end: true, cut: true },
];

// ------------------------------------------------------------------ efeitos sonoros: [t (narração), 'nome' de assets/sons, volume, duração se for ambiente]
const SOM = [
  [0.0, 'abertura', 0.6], [0.2, 'festa', 0.35, at(1) - 0.2], [wtp(0, 'prometeu') - 0.1, 'whoosh2', 0.45],
  [at(1), 'whoosh2', 0.45], [wtp(1, 'março') - 0.5, 'pergaminho', 0.5], [wtp(1, 'março') - 0.1, 'pergaminho', 0.5], [wtp(1, 'gênesis') - 0.1, 'toque', 0.65],
  [at(2), 'pano', 0.4], [wtp(2, 'abria'), 'pergaminho', 0.45], [wtp(2, 'não'), 'toque', 0.5], [wtp(2, 'não') + 0.3, 'toque', 0.4],
  [at(3), 'multidao', 0.18, at(4) - at(3)], [wtp(3, 'mexeu') - 0.1, 'coracao', 0.6],
  [at(4), 'gole', 0.3], [wtp(4, 'versículo') - 0.1, 'sugada', 0.45],
  [at(5), 'riser', 0.45], [wtp(5, '2027') - 0.2, 'pergaminho', 0.55], [wtp(5, '2027'), 'festa', 0.4, 1.6], [wtp(5, 'duas'), 'toque', 0.6], [wtp(5, 'duas') + 0.25, 'toque', 0.55],
  [at(6) + 0.2, 'toque', 0.55], [T_TELA - 0.35, 'whoosh2', 0.5], [T_TELA + 0.1, 'notificacao', 0.45], [wtp(6, 'quinze') - 0.15, 'toque', 0.5], [wtp(6, 'ganhou') - 0.1, 'whoosh2', 0.4],
  [at(7), 'agua', 0.3, at(9) - at(7)], [wtp(7, 'aparece'), 'potinho_a', 0.45],
  [wtp(8, 'mês') - 0.15, 'ceu_abre', 0.4],
  [at(9), 'multidao', 0.15, wtp(9, 'culto') + 0.5 - at(9)], [at(9) + 0.2, 'toque', 0.55], [wtp(9, 'culto') + 0.5, 'whoosh2', 0.4], [wtp(9, 'gravar') - 0.05, 'toque', 0.7],
  [wtp(10, 'texto') - 0.1, 'toque', 0.45], [wtp(10, 'pontos') - 0.1, 'toque', 0.45], [wtp(10, 'aplicar') - 0.15, 'toque', 0.45],
  [at(11), 'gole', 0.28], [wtp(11, 'lembra') - 0.1, 'tinido_a', 0.55],
  [at(12), 'whoosh2', 0.4],
  [T_APP, 'notificacao', 0.5], [T_APP + 1.2, 'toque', 0.45],
];
