// Bethlehem: the small town, versão em inglês (BSB) do belem-decreto, mesmas cenas (Lucas 1 e 2; Mateus 1 e 2; Rute 1 e 4; 1 Samuel 16; Miquéias 5:2).
// Curto vertical (1080×1920) no estilo do traço: o boneco articulado do boneco-lib.js, como o salmo-22-novo, o
// reis-magos-dois-anos e o herodes-dois-anos. Uma ideia por plano, corte seco entre os planos, cada plano com zoom.
// Regras deste episódio (público evangélico):
//  - O anjo é uma figura de luz, sem rosto e sem asas (o anjo() do nomes-de-deus). Nada de auréola, querubim, coroa de
//    luz ou Maria em pose de devoção: Maria é uma moça comum, que fala, pergunta, anda e cuida do filho.
//  - O menino na manjedoura é só um bebê enrolado em panos, sem brilho em volta da cabeça.
//  - Texto na tela só nos cartões de versículo (NVI, idênticos à fala) e no gancho.
//  - Rosto e mão que importam acima de y 1250 (a legenda Anton fica em y 1290 a ~1450).
// Os tempos são da narração com os respiros (voz.py); toda cena começa em at(i) ou na palavra (wtp).

const _CHUNKS = buildChunks(SEGS);
const nz = (w) => w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
// instante da n-ésima vez da palavra na frase i (o mesmo relógio da legenda)
const wtp = (i, word, n = 1) => { for (const c of _CHUNKS) if (c.seg === i) for (const x of c.words) if (nz(x.w) === nz(word) && --n === 0) return x.t; throw new Error(`palavra não achada: ${i} ${word}`); };
const PI = Math.PI;
const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
// câmera: o ponto (wx, wy) do mundo vai a (540, 860) da tela, com zoom z (e tremor sx, sy)
const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => `<g transform="translate(${f1(540 + sx)} ${f1(860 + sy)}) scale(${z.toFixed(4)}) translate(${f1(-wx)} ${f1(-wy)})">${inner}</g>`;
// valor que vai de a a b entre t0 e t1 (curva suave)
const vai = (t, t0, t1, a, b, e = E.inOut) => lerp(a, b, e(prog(t, t0, t1)));
const cena = (s, wx, wy, z, o = {}) => out(BE_DEFS + olhar(s, wx, wy, z, o.sx || 0, o.sy || 0) + (o.por || ''), { vig: o.vig ?? 1 });

const BE_DEFS = `<defs>
  <radialGradient id="ndAnjo" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/><stop offset="0.55" stop-color="#FFF4D6" stop-opacity="0.92"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0.75"/></radialGradient>
  <linearGradient id="njRaio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DC" stop-opacity="0.95"/><stop offset="1" stop-color="#FFF6DC" stop-opacity="0"/></linearGradient>
  <linearGradient id="beSeco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3C98A"/><stop offset="1" stop-color="#F8E3B8"/></linearGradient>
  <linearGradient id="beRoma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9DCC8"/><stop offset="1" stop-color="#D8C6AA"/></linearGradient>
</defs>`;

// ====================================================================== personagens
const MARIA = { skin: '#C68B59', hair: '#3A2A20', hairType: 'cloth', cloth: '#4F7FAF', band: '#3D6690', robe: '#E9E1D8', sash: '#4F7FAF', shoe: '#5A3A22' };
const JOSE = { skin: '#B97A4A', hair: '#2F2622', hairType: 'cloth', cloth: '#C9BBAE', band: '#8A6A4D', beard: true, robe: '#8A6A4D', sash: '#5E4A36', shoe: '#4A3222' };
const ISABEL = { skin: '#B98256', hair: '#9C958C', hairType: 'cloth', cloth: '#B5484E', band: '#7A2E3A', robe: '#D9C8A8', sash: '#B5484E', shoe: '#5A3A22', blush: 0.2 };
// César Augusto: a roupa romana do Pilatos, com a toga de borda roxa e a coroa de louros (desenhada por cima da cabeça)
const CESAR = { skin: '#DDA869', hair: '#8A6A4A', hairType: 'short', robe: '#E9DFCC', costume: 'romano', toga: '#FBF7EE', listra: '#6B3A7A', trim: '#6B3A7A', shoe: '#7A4A2E', browCol: '#6A4A32', blush: 0.12 };
const ARAUTO = { skin: '#C98E5E', hair: '#2A1D16', hairType: null, helmet: true, faceDy: 10, robe: '#8C2F2F', costume: 'guerreiro', cloak: '#8C2F2F', sleeve: '#6E2424', trim: '#C9A45A', shoe: '#4A3222' };
const PASTOR = (i) => ({ skin: ['#A86B3C', '#C68B59', '#8D5524'][i % 3], hair: '#2F2622', hairType: 'cloth', cloth: ['#E2D8CF', '#C9BBAE', '#D8C3A0'][i % 3], band: '#7B7471', beard: i !== 1, beardLen: 12, robe: ['#8A7A62', '#6E5A44', '#7E8A6A'][i % 3], sash: '#5E4A36', shoe: '#4A3222' });
const MAGO = { skin: '#8D5524', hair: '#191919', hairType: 'cloth', cloth: '#E4B750', band: '#9C6B1E', beard: true, robe: '#2E6B5E', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' };
const MAGO2 = { skin: '#E0AC69', hair: '#5A3A28', hairType: 'cloth', cloth: '#F3EFE8', band: '#6B3A7A', beard: true, beardLen: 18, robe: '#6B3A7A', sash: '#E4B750', trim: '#E4B750', shoe: '#3A2A22' };
const HERODES = { skin: '#E0AC69', hair: '#2A1E18', hairType: 'short', beard: true, robe: '#7A2E3A', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#2383E2', '#BB515E'], shoe: '#3A2424' };
const SACERDOTE = (i) => ({ skin: ['#C08A5C', '#A86B3C'][i % 2], hair: '#D9D3C8', hairType: 'cloth', cloth: '#FFFFFF', band: '#2E5A9E', beard: true, beardLen: 22, robe: '#F1EADC', sash: '#2E5A9E', shoe: '#4A3222' });
const ESCRIBA = { skin: '#C68B59', hair: '#2A1D16', hairType: 'cloth', cloth: '#C9B48E', band: '#5A4A30', beard: true, beardLen: 10, robe: '#5B6E8A', sash: '#C9B48E', shoe: '#4A3222' };
const POVO = (i) => ({ skin: ['#A86B3C', '#E0AC69', '#8D5524', '#C68B59', '#B98256', '#D7A577'][i % 6], hair: ['#2A1D16', '#5A4636', '#3A2A22', '#9C958C'][i % 4], hairType: ['cloth', 'short', 'cloth', 'cloth'][i % 4], cloth: ['#E8DFD3', '#C9B48E', '#D8C3A0', '#B5484E'][i % 4], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], beard: i % 3 === 0, robe: ['#A88A6A', '#7E8A6A', '#8A6A5A', '#9A7A5A', '#6E7A8A', '#8E5A4A'][i % 6], sash: '#7B6A52', shoe: '#4A3222' });
const NOEMI = { skin: '#B98256', hair: '#3A2A22', hairType: 'cloth', cloth: '#7A6A8E', band: '#4A3A5A', robe: '#A08A6E', sash: '#7A6A8E', shoe: '#5A3A22', blush: 0.2 };
const ELIMELEQUE = { skin: '#A86B3C', hair: '#2A1D16', hairType: 'cloth', cloth: '#D8C3A0', band: '#6E5A3A', beard: true, beardLen: 14, robe: '#6E5A44', sash: '#C9A45A', shoe: '#4A3222' };
const FILHOS_N = [{ ...POVO(1), beard: false }, { ...POVO(4), hairType: 'short', beard: false }];
const RUTE = { skin: '#8D5524', hair: '#141010', hairType: 'cloth', cloth: '#C98A3A', band: '#8E4A2A', robe: '#D9C29A', sash: '#8E4A2A', shoe: '#5A3A22', earrings: true, blush: 0.22 };
const SAMUEL = { skin: '#B98256', hair: '#EDE8DE', browCol: '#BDB6AA', hairType: 'cloth', cloth: '#F1EADC', band: '#2E5A9E', beard: true, beardLen: 28, robe: '#4A5A7A', sash: '#C9A45A', shoe: '#4A3222' };
const JESSE = { skin: '#C08A5C', hair: '#D9D3C8', browCol: '#A8A096', hairType: 'cloth', cloth: '#E8DFD3', band: '#8E2F45', beard: true, beardLen: 24, robe: '#8A5A3A', sash: '#D8C3A0', shoe: '#4A3222' };
const IRMAO = (i) => ({ skin: ['#C68B59', '#B98256', '#A86B3C', '#C08A5C', '#D7A577', '#B37B50', '#C98E5E'][i % 7], hair: ['#2A1D16', '#3A2A22', '#5A3A28'][i % 3], hairType: 'short', beard: i < 4, beardLen: 10, robe: ['#7A3A3A', '#3A5A7A', '#6E7A4A', '#7A5A3A', '#5A4A7A', '#8A6A3A', '#4A6A6A'][i % 7], sash: '#C9A45A', shoe: '#4A3222' });
// Davi menino: ruivo, de belos olhos (1 Samuel 16:12)
const DAVI_M = { skin: '#E0AC69', hair: '#B5562E', hairType: 'short', robe: '#9C8F70', sash: '#6E5A3A', shoe: '#5A3A22', blush: 0.34 };
const DAVI_REI = { ...DAVI_M, robe: '#5B3F7A', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#2383E2', '#BB515E'], beard: true, beardLen: 10 };
const MIQUEIAS = { skin: '#A86B3C', hair: '#9C958C', browCol: '#7A746C', hairType: 'cloth', cloth: '#D8C3A0', band: '#5A4A30', beard: true, beardLen: 24, robe: '#7A5A3E', costume: 'profeta', sash: '#3A2618', shoe: '#4A3222' };
// alguém de hoje
const HOJE = { skin: '#D7A577', hair: '#2A1E18', hairType: 'jez', robe: '#B5484E', costume: 'moderno', tee: '#F1E9DC', jeans: '#2E3A52', shoe: '#3A2A22' };

// ====================================================================== peças
// O anjo: figura alta de luz, sem rosto e sem asas (do nomes-de-deus). Pés em (x, y); s = 1: ~520 px.
function anjo(x, y, s, t, o = {}) {
  const op = o.op ?? 1;
  if (op <= 0.004) return '';
  const fl = Math.sin(t * 1.4) * 8, fa = clamp(o.fala || 0), hTopo = -470, hCab = -530;
  let g = brilho(0, hTopo + 40, 520 + 140 * fa, 0.55 + 0.3 * fa, 'jzGlowW') + brilho(0, hTopo + 140, 320, 0.45, 'jzGlow');
  let r = '';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI + t * 0.15, L = 380 + 60 * Math.sin(t * 2 + i) + 120 * fa; r += `<path d="M 0 ${hTopo + 60} L ${f1(Math.cos(a - 0.03) * L)} ${f1(hTopo + 60 + Math.sin(a - 0.03) * L)} L ${f1(Math.cos(a + 0.03) * L)} ${f1(hTopo + 60 + Math.sin(a + 0.03) * L)} Z" fill="#FFF6DC" opacity="${r3(0.18 + 0.12 * fa)}"/>`; }
  g += `<g style="mix-blend-mode:screen">${r}</g>`;
  const lx = 150, robe = `M -70 ${hTopo + 40} Q -96 ${hTopo + 40} -104 ${hTopo + 90} L ${-lx} -10 Q ${-lx + 20} 10 0 12 Q ${lx - 20} 10 ${lx} -10 L 104 ${hTopo + 90} Q 96 ${hTopo + 40} 70 ${hTopo + 40} Z`;
  g += `<path d="${robe}" fill="url(#ndAnjo)" stroke="#FFE7A8" stroke-width="8" stroke-linejoin="round"/>`;
  g += `<path d="M -40 ${hTopo + 90} Q -60 ${hTopo / 2} -80 -20 M 40 ${hTopo + 90} Q 58 ${hTopo / 2} 76 -20" fill="none" stroke="#FFE2A0" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`;
  g += brilho(0, hCab, 170 + 40 * fa, 0.9, 'jzGlowW') + `<circle cx="0" cy="${hCab}" r="64" fill="#FFFDF4" stroke="#FFE7A8" stroke-width="7"/>`;
  return OP(op, G(x, y + fl * s * 0.3, s, `<g transform="translate(0 ${f1(fl)})">${g}</g>`));
}
function raiosLuz(t, x, y, op, abre = 1, n = 9, alt = 1700) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i - (n - 1) / 2) * 0.16 * abre, w = 46 + 26 * Math.sin(i * 2.3), k = 0.55 + 0.45 * Math.sin(t * 0.9 + i * 1.7);
    const x1 = x + Math.sin(a) * alt, y1 = y + Math.cos(a) * alt;
    s += `<path d="M ${f1(x - w * 0.3)} ${f1(y)} L ${f1(x + w * 0.3)} ${f1(y)} L ${f1(x1 + w * 2.4)} ${f1(y1)} L ${f1(x1 - w * 2.4)} ${f1(y1)} Z" fill="url(#njRaio)" opacity="${r3(op * 0.32 * k)}"/>`;
  }
  return `<g style="mix-blend-mode:screen">${s}</g>`;
}
// a voz de Deus (1 Samuel 16:1): luz que desce do alto, sem figura
const luzDoCeu = (t, x, op, y = 1100) => OP(op, brilho(x, -120, 760, 0.7, 'jzGlowW') + raiosLuz(t, x, -300, 1.2, 0.55, 9, y + 300));
function estrela(x, y, s, t, o = {}) {
  const tw = 1 + 0.08 * Math.sin(t * 6.3) + 0.05 * Math.sin(t * 11.1), r = 46 * s * tw, r2 = 18 * s * tw;
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(260 * s * (o.halo || 1))}" fill="url(#jzGlowW)" opacity="${r3(o.glow ?? 0.85)}"/>`;
  g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(120 * s)}" fill="url(#jzGlow)" opacity="0.7"/>`;
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = (i * PI) / 8 - PI / 2, rr = i % 4 === 0 ? r * 1.9 : i % 2 === 0 ? r * 1.05 : r2; pts.push(`${f1(x + rr * Math.cos(a))} ${f1(y + rr * Math.sin(a))}`); }
  return g + `<path d="M ${pts.join(' L ')} Z" fill="#FFF7DA" ${stk(4 * s)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(12 * s)}" fill="#FFFFFF"/>`;
}
// o menino enrolado em panos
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
// rolo de pergaminho aberto, de frente (centro em x, y); aberto de 0 a 1; linhas de escrita (sem texto legível)
function rolo(x, y, s, aberto = 1, o = {}) {
  const w = 40 + 520 * aberto, h = 340;
  let g = `<rect x="${f1(-w / 2)}" y="${-h / 2}" width="${f1(w)}" height="${h}" fill="#F3E6C4" ${stk(6)}/>`;
  const n = o.linhas ?? 7;
  for (let i = 0; i < n; i++) { const lw = (w - 90) * (i % 3 === 2 ? 0.6 : 0.9) * clamp((o.escrito ?? 1) * n - i); if (lw > 4) g += `<line x1="${f1(-w / 2 + 45)}" y1="${-h / 2 + 50 + i * 40}" x2="${f1(-w / 2 + 45 + lw)}" y2="${-h / 2 + 50 + i * 40}" stroke="#8A7458" stroke-width="7" stroke-linecap="round"/>`; }
  [-1, 1].forEach((d) => { g += `<rect x="${f1(d * w / 2 - 22)}" y="${-h / 2 - 34}" width="44" height="${h + 68}" rx="22" fill="#C9A26A" ${stk(6)}/><rect x="${f1(d * w / 2 - 12)}" y="${-h / 2 - 58}" width="24" height="${h + 116}" rx="12" fill="#6B4A33" ${stk(5)}/>`; });
  return G(x, y, s, g);
}
// rolo fechado na mão (prop)
const roloMao = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(-12)"><rect x="-70" y="-26" width="140" height="52" rx="22" fill="#F3E6C4" ${stk(5)}/><rect x="-86" y="-34" width="22" height="68" rx="10" fill="#6B4A33" ${stk(4)}/><rect x="64" y="-34" width="22" height="68" rx="10" fill="#6B4A33" ${stk(4)}/></g>`;
const cajado = (x, y) => `<path d="M ${f1(x)} ${f1(y + 260)} L ${f1(x)} ${f1(y - 200)} q 0 -50 40 -50 q 40 0 40 40" fill="none" ${stk(16)}/><path d="M ${f1(x)} ${f1(y + 260)} L ${f1(x)} ${f1(y - 200)} q 0 -50 40 -50 q 40 0 40 40" fill="none" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/>`;
const chifre = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(-20)"><path d="M -60 10 Q -20 -40 50 -20 L 56 -4 Q -10 -14 -52 26 Z" fill="#E8D8B0" ${stk(5)}/><ellipse cx="54" cy="-12" rx="10" ry="16" fill="#C9A45A" ${stk(4)}/></g>`;
const pena = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(30)"><path d="M 0 0 L 0 -120 Q 30 -90 8 -10 Z" fill="#F4EEE0" ${stk(4)}/><line x1="0" y1="0" x2="0" y2="-120" stroke="#8A7458" stroke-width="4"/></g>`;
const feixe = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})">` + [-24, -8, 8, 24].map((dx) => `<line x1="${dx * 0.4}" y1="30" x2="${dx}" y2="-90" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><line x1="${dx * 0.4}" y1="30" x2="${dx}" y2="-90" stroke="#E4C26A" stroke-width="7" stroke-linecap="round"/><ellipse cx="${dx}" cy="-96" rx="9" ry="20" fill="#E4C26A" ${stk(4)}/>`).join('') + `<rect x="-22" y="-14" width="44" height="14" rx="6" fill="#8E4A2A" ${stk(4)}/></g>`;
// coroa de louros por cima da cabeça do boneco (mesmo transform do fig: pés em x, y, escala s)
const louros = (x, y, s, tilt = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)}) translate(0 -398) rotate(${f1(tilt)} 0 92)">` +
  [-1, 1].map((d) => [0, 1, 2, 3, 4].map((k) => { const a = (-160 + k * 26) * PI / 180, xx = d * Math.cos(a) * 96, yy = Math.sin(a) * 70 - 46; return `<ellipse cx="${f1(xx)}" cy="${f1(yy)}" rx="22" ry="11" transform="rotate(${f1(d * (30 + k * 18))} ${f1(xx)} ${f1(yy)})" fill="#6E8A3A" ${stk(4)}/>`; }).join('')).join('') + '</g>';

// céus e chão
const ceuNoite = (t, o = {}) => `<rect x="-1200" y="-1200" width="3500" height="4400" fill="url(#jzSkyNight)"/>` + stars(t, o.n || 70, o.seed || 11, o.yMax || 1100, 0.9);
const ceuDia = () => `<rect x="-1200" y="-1200" width="3500" height="4400" fill="url(#jzSkyDay)"/>`;
const ceuOuro = () => `<rect x="-1200" y="-1200" width="3500" height="4400" fill="url(#jzSkyGold)"/>`;
const ceuSeco = () => `<rect x="-1200" y="-1200" width="3500" height="4400" fill="url(#beSeco)"/>`;
const chao = (y, cor, linha = true) => `<rect x="-1200" y="${y}" width="3500" height="2400" fill="${cor}"/>` + (linha ? `<line x1="-1200" y1="${y}" x2="2300" y2="${y}" ${stk(7)}/>` : '');
// casinha de teto plano (Belém, Nazaré): base em (x, y)
function casinha(x, y, w, h, cor, luz = 0, seed = 1) {
  const r = rng(seed);
  let g = `<rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h)}" fill="${cor}" ${stk(5)}/><rect x="${f1(x - w / 2 - 8)}" y="${f1(y - h - 14)}" width="${f1(w + 16)}" height="16" rx="5" fill="${shade(cor, 0.8)}" ${stk(5)}/>`;
  const jw = Math.min(28, w * 0.18), jx = x + (r() - 0.5) * w * 0.4;
  g += `<rect x="${f1(jx - jw / 2)}" y="${f1(y - h * 0.68)}" width="${f1(jw)}" height="${f1(jw * 1.2)}" rx="4" fill="${luz > 0.5 ? '#FFD27A' : '#3A2E2A'}" ${stk(4)}/>`;
  if (w > 60) g += `<path d="M ${f1(x + w * 0.22)} ${f1(y)} L ${f1(x + w * 0.22)} ${f1(y - h * 0.45)} Q ${f1(x + w * 0.22 + 16)} ${f1(y - h * 0.58)} ${f1(x + w * 0.22 + 32)} ${f1(y - h * 0.45)} L ${f1(x + w * 0.22 + 32)} ${f1(y)} Z" fill="${luz > 0.5 ? '#FFE3A3' : '#2A2018'}" ${stk(4)}/>`;
  return g;
}
// uma cidade pequena no alto de um morro (Belém): centro em x, topo do morro em y; s escala; noite: cores escuras e janelas acesas
function vila(x, y, s, o = {}) {
  const noite = o.noite, cor = noite ? ['#6E6070', '#5E5262', '#7A6A72'] : ['#E2CBB0', '#D9BE9C', '#EAD7BE'];
  let g = `<path d="M -760 260 Q -420 10 0 0 Q 420 10 760 260 Z" fill="${noite ? '#3A3446' : '#C9B48E'}" ${stk(7)}/>`;
  const casas = [[-250, 40, 120, 100], [-130, 10, 140, 130], [10, 0, 160, 150], [150, 14, 120, 110], [260, 50, 110, 90], [-330, 90, 100, 80], [340, 100, 100, 80], [-60, 30, 90, 70], [80, 40, 90, 70]];
  casas.sort((a, b) => a[1] - b[1]).forEach(([cx, cy, w, h], i) => { g += casinha(cx, cy + 20, w, h, cor[i % 3], noite ? (i % 3 !== 1 ? 1 : 0) : 0, i + 3); });
  return G(x, y, s, g);
}
// Nazaré: a mesma vila, numa encosta com oliveiras (o lugar muda pelo verde)
const oliveira = (x, y, s) => G(x, y, s, `<path d="M -10 0 Q -16 -80 -4 -150 L 12 -150 Q 6 -80 14 0 Z" fill="#6B4A33" ${stk(5)}/><circle cx="-50" cy="-180" r="60" fill="#7E9A5A" ${stk(5)}/><circle cx="30" cy="-210" r="70" fill="#8AA868" ${stk(5)}/><circle cx="70" cy="-160" r="50" fill="#7E9A5A" ${stk(5)}/>`);
// interior de casa simples: parede de barro, janela (com céu de dia ou de noite), chão; lamparina opcional
function interior(t, o = {}) {
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="${o.parede || '#D9C2A0'}"/>`;
  for (let i = 0; i < 30; i++) { const r = rng(i * 7 + 3); s += `<path d="M ${f1(-200 + r() * 1500)} ${f1(80 + r() * 1000)} q 14 -6 28 0" fill="none" stroke="#B89A74" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`; }
  const jx = o.janX ?? 700, noite = o.noite;
  s += `<rect x="${jx}" y="380" width="230" height="270" rx="16" fill="${noite ? '#1E2034' : '#BFE0F7'}" ${stk(8)}/>`;
  if (noite) s += stars(t, 6, 5, 640, 0.8).replace(/<g/, `<g transform="translate(${jx} 380) scale(0.2)"`);
  s += `<rect x="${jx - 14}" y="642" width="258" height="26" rx="8" fill="#8A6A4D" ${stk(6)}/>`;
  s += chao(o.chao ?? 1240, o.cChao || '#B08C66');
  return s;
}

// ====================================================================== cartão de versículo (a cena inteira, como no salmo-22-novo)
// linhas: texto com *palavra* em azul; cada linha entra na palavra em que é dita (tLinhas); ref pequena embaixo.
function cartaoV(t, t0, linhas, ref, o = {}) {
  const tam = o.tam || 74, entra = E.out(prog(t, t0, t0 + 0.35));
  let s = `<rect x="-20" y="-20" width="1120" height="1960" fill="${C.paper}"/>` + brilho(540, 760, 900, 0.28);
  const tl = o.tLinhas || linhas.map((_, k) => t0 + 0.2 + k * 0.35), y0 = o.y0 ?? (820 - (linhas.length - 1) * tam * 0.62);
  let txt = '';
  linhas.forEach((l, k) => {
    const p = E.out(prog(t, tl[k] - 0.1, tl[k] + 0.25));
    if (p <= 0) return;
    const html = esc(l).replace(/\*(.+?)\*/g, `<tspan fill="${C.b500}">$1</tspan>`);
    txt += `<text x="540" y="${f1(y0 + k * tam * 1.24 + (1 - p) * 24)}" text-anchor="middle" font-family="Lora" font-weight="700" font-size="${tam}" fill="${C.inkDeep}" opacity="${r3(p)}">${html}</text>`;
  });
  if (ref) txt += `<text x="540" y="${f1(y0 + linhas.length * tam * 1.24 + 50)}" text-anchor="middle" font-family="Geist Mono" font-weight="600" font-size="34" letter-spacing="3" fill="${C.muted}" opacity="${r3(prog(t, tl[0] + 0.3, tl[0] + 0.7))}">${esc(ref)}</text>`;
  const z = lerp(1.06, 1, entra) + 0.03 * prog(t, t0, t0 + 6);
  return out(s + `<g transform="translate(540 860) scale(${z.toFixed(4)}) translate(-540 -860)">${txt}</g>`, { vig: 0.5 });
}

// ====================================================================== cenas: a abertura em trailer (frases 0 a 10, um corte por fala)
// 0. "Alegre-se, agraciada! O Senhor está com você!": o 1º quadro, Maria e o anjo de perto
// Abertura nova do inglês (2026-12-23), falada antes da saudação do anjo, dentro da frase 0:
// "Why was Jesus born in Bethlehem?" (Belém de dia, a câmera entra) "Mary didn't even live there." (os dois saindo de Nazaré)
const T_MARY = wtp(0, 'mary') - 0.12, T_ANJO = wtp(0, 'greetings') - 0.15;
function scAbreBelem(t) {
  let s = ceuDia() + `<circle cx="860" cy="420" r="80" fill="#FFF1C8" opacity="0.95"/>` + hills(1160, 70, 0.004, 23, '#B9C48E', 0, -1600, 2700);
  s += vila(540, 1010, 0.9) + chao(1260, '#C9B48E', false);
  return cena(s, 540, vai(t, 0, T_MARY, 940, 1000), vai(t, 0, T_MARY, 1.3, 2.0), { vig: 0.6 });
}
function scAbreMaria(t) {
  const u = prog(t, T_MARY, T_ANJO);
  let s = ceuDia() + `<path d="M -1200 1060 Q 0 860 2300 1000 L 2300 2400 L -1200 2400 Z" fill="#9CB27A" ${stk(6)}/>` + oliveira(940, 1100, 1.1) + casinha(200, 1180, 300, 260, '#E2CBB0', 0, 17);
  s += chao(1180, '#C9B48E') + `<path d="M -200 1300 Q 540 1250 1400 1320 L 1400 1420 Q 540 1340 -200 1420 Z" fill="#E3C89E"/>`;
  s += fig({ x: lerp(250, 410, u), y: 1500, s: 1.1, c: JOSE, t, walk: t * 9, face: { look: [1, 0], curve: 0.2, blink: piscar(t, 1) }, armR: { to: [108, -150], prop: cajado } }).tudo;
  s += fig({ x: lerp(600, 760, u), y: 1520, s: 1.1, c: MARIA, t, walk: t * 9 + 1.4, face: { look: [-0.5, 0], curve: 0.3, blink: piscar(t, 3) }, armL: maoBarriga }).tudo;
  return cena(s, vai(t, T_MARY, T_ANJO, 480, 640), 1000, vai(t, T_MARY, T_ANJO, 1.15, 1.4), { vig: 0.7 });
}
function scAnjoMaria(t) {
  const T0 = T_ANJO, tS = wtp(0, 'lord');
  let s = interior(t, { janX: 90 }) + brilho(820, 640, 900, 0.55, 'jzGlowW');
  s += anjo(860, 1380, 1.25, t, { fala: falar(t, T0, fim(0)) > 0 ? 0.4 + 0.4 * falar(t, T0, fim(0)) : 0.2 });
  const surpresa = 0.7 + 0.3 * E.out(prog(t, T0, T0 + 0.4));
  s += fig({ x: 420, y: 1560, s: 1.55, c: MARIA, t, lean: -4 * surpresa, tilt: -5 * surpresa,
    face: { look: [0.9, -0.3], wide: 0.6 * surpresa, brow: [[-0.4, 0.6], [-0.4, 0.6]], open: 0.2 * surpresa, mouth: t < tS ? 'o' : null, curve: t > tS + 0.2 ? 0.3 : 0, blink: t < T0 + 1.2 ? 0 : piscar(t, 2) },
    armR: { to: [lerp(100, 70, surpresa), lerp(-140, -230, surpresa)], hand: 'open', front: true }, armL: { to: [-108, -140] } }).tudo;
  return cena(s, vai(t, T0, at(1), 560, 600), vai(t, T0, at(1), 960, 920), vai(t, T0, at(1), 1.0, 1.12), { vig: 0.9 });
}
// 1. "Como acontecerá isso, se sou virgem?": Maria fala, de perto
function scPergunta(t) {
  const T0 = at(1);
  let s = interior(t, { janX: 720 }) + brilho(-60, 700, 800, 0.55, 'jzGlowW');
  s += fig({ x: 540, y: 1640, s: 1.85, c: MARIA, t, tilt: 4 * Math.sin(t * 1.6), bob: Math.sin(t * 2) * 2,
    face: { look: [-0.7, -0.2], brow: [[-0.5, 0.5], [-0.5, 0.5]], open: falar(t, seg(1), fim(1)) * 0.8, mw: 26, curve: -0.1, blink: piscar(t, 3) },
    armL: { to: [-30, -220], hand: 'open', front: true }, armR: { to: [108, -140] } }).tudo;
  return cena(s, 540, vai(t, T0, at(2), 900, 860), vai(t, T0, at(2), 1.0, 1.14), { vig: 1 });
}
// 2. "Bendita é você entre as mulheres!": Isabel, de braços abertos, recebe Maria (Lucas 1:41-42)
function scIsabel(t) {
  const T0 = at(2), abre = E.out(prog(t, T0, T0 + 0.6));
  let s = ceuDia() + `<path d="M -900 1150 Q 200 960 2000 1110 L 2000 2400 L -900 2400 Z" fill="#B9C48E" ${stk(6)}/>` + casinha(860, 1180, 300, 280, '#E2CBB0', 0, 7);
  s += chao(1240, '#D9BC94', false);
  s += fig({ x: 300, y: 1560, s: 1.35, c: MARIA, t, face: { look: [1, -0.2], curve: 0.7, eyes: 'feliz' }, armR: { to: [130, -230], hand: 'open' } }).tudo;
  s += fig({ x: 720, y: 1560, s: 1.4, c: ISABEL, t, lean: -5 * abre,
    face: { look: [-1, -0.2], wide: 0.4, curve: 0.8, open: falar(t, seg(2), fim(2)) * 0.9, mw: 30, blink: piscar(t, 1) },
    armL: { to: [lerp(-108, -230, abre), lerp(-140, -330, abre)], hand: 'open' }, armR: { to: [lerp(108, 200, abre), lerp(-140, -300, abre)], hand: 'open' } }).tudo;
  return cena(s, vai(t, T0, at(3), 540, 520), 880, vai(t, T0, at(3), 1.12, 1.0), { vig: 0.8 });
}
// 3. "José, filho de Davi, não tema...": José dorme; a luz do anjo sobre ele, em sonho (Mateus 1:20)
function deita(o, rot, px, py, kx = 1, ky = 1) {
  const s = o.s || 1, L = fig({ ...o, x: 0, y: 190 * s, noShadow: true });
  const fino = (x) => (x ? `<g transform="scale(${r3(kx)} ${r3(ky)})">${x}</g>` : '');
  const gira = (x) => (x ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${x}</g>` : '');
  return gira(fino(L.tras)) + gira(fino(L.pes)) + gira(fino(L.corpo)) + gira(fino(L.bracoL)) + gira(fino(L.bracoR)) + gira(fino(L.ombros)) + gira(L.cabeca);
}
const esteira = (x, y, w, cor = '#B79B72') => `<rect x="${f1(x - w / 2)}" y="${f1(y - 8)}" width="${f1(w)}" height="22" rx="10" fill="${cor}" ${stk(5)}/>`;
const coberta = (x, y, w, cor) => `<path d="M ${f1(x - w / 2)} ${f1(y)} Q ${f1(x - w / 2)} ${f1(y - 70)} ${f1(x)} ${f1(y - 74)} Q ${f1(x + w / 2)} ${f1(y - 70)} ${f1(x + w / 2)} ${f1(y)} Z" fill="${cor}" ${stk(5.5)}/>`;
function scSonhoJose(t) {
  const T0 = at(3), luz = E.out(prog(t, T0, T0 + 0.8));
  let s = interior(t, { noite: true, parede: '#4A3E4E', cChao: '#3A3040', janX: 120, chao: 1260 });
  s += `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#0E0B1A" opacity="0.35"/>`;
  s += esteira(560, 1250, 760) + deita({ s: 1.05, c: JOSE, t, face: { blink: 1, curve: 0.2 }, armL: { to: [-100, -110] }, armR: { to: [100, -110] } }, -90, 560, 1170);
  s += coberta(690, 1244, 470, '#6E5A44');
  s += OP(luz, brilho(720, 640, 520, 0.9, 'jzGlowW') + raiosLuz(t, 720, -200, 1.1, 0.5, 9, 1200)) + anjo(720, 960, 0.7, t, { op: luz * 0.95, fala: 0.3 + 0.4 * falar(t, seg(3), fim(3)) });
  return cena(s, 560, vai(t, T0, at(4), 1000, 960), vai(t, T0, at(4), 1.0, 1.1), { vig: 1.2 });
}
// 4. "Um imperador assina um decreto.": a mão de César e o selo (Lucas 2:1)
function palacio(t) {
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="url(#beRoma)"/>`;
  [-160, 240, 840, 1240].forEach((x) => { s += `<rect x="${x - 60}" y="150" width="120" height="1100" fill="#F4EEE2" ${stk(6)}/><rect x="${x - 80}" y="130" width="160" height="40" fill="#E9DFCC" ${stk(6)}/><rect x="${x - 80}" y="1230" width="160" height="40" fill="#E9DFCC" ${stk(6)}/>`; for (let k = -2; k <= 2; k++) s += `<line x1="${x + k * 20}" y1="190" x2="${x + k * 20}" y2="1220" stroke="#D9CDB8" stroke-width="5"/>`; });
  s += `<path d="M 300 120 Q 540 300 780 120 L 780 1200 L 300 1200 Z" fill="#6B3A7A" opacity="0.85" ${stk(6)}/>`;
  s += chao(1270, '#C9B79A');
  return s;
}
function scDecreto(t) {
  const T0 = at(4), tA = wtp(4, 'signs'), tD = wtp(4, 'decree'), selo = EZ.over(prog(t, tD - 0.1, tD + 0.15));
  let s = palacio(t);
  s += `<rect x="60" y="1080" width="960" height="70" rx="10" fill="#8A5A3A" ${stk(7)}/><rect x="90" y="1150" width="60" height="400" fill="#6B4A33" ${stk(6)}/><rect x="930" y="1150" width="60" height="400" fill="#6B4A33" ${stk(6)}/>`;
  s += fig({ x: 540, y: 1460, s: 1.3, c: CESAR, t, tilt: -6, face: { look: [0.3, 0.9], lid: 0.4, curve: -0.1, brow: [[0.3, 0], [0.3, 0]], blink: piscar(t, 2) },
    armR: { to: [lerp(110, 150, prog(t, tA - 0.2, tA + 0.2)), -260 + 30 * Math.sin(t * 9) * prog(t, tA - 0.1, tD - 0.2)], hand: 'mitt', front: true, prop: (x, y) => pena(x, y - 10) },
    armL: { to: [-120, lerp(-330, -280, selo)], hand: 'fist', front: true } }).tudo + louros(540, 1460, 1.3, -6);
  s += rolo(540, 1185, 0.5, 1, { linhas: 4, escrito: prog(t, tA - 0.1, tD) });
  if (selo > 0) s += `<circle cx="640" cy="1215" r="${f1(40 * selo)}" fill="#A8282E" ${stk(5)}/><circle cx="640" cy="1215" r="${f1(26 * selo)}" fill="none" stroke="#7A1A1E" stroke-width="5"/>`;
  const [tx, ty] = tremor(t, tD + 0.05, 10, 0.35);
  return cena(s, 540, vai(t, T0, at(5), 900, 1000), vai(t, T0, at(5), 1.0, 1.18), { sx: tx, sy: ty, vig: 0.9 });
}
// 5. "Uma moça grávida pega a estrada.": Maria e José, a pé, a estrada ao entardecer
function estrada(t, o = {}) {
  let s = o.noite ? ceuNoite(t, { n: 50, seed: 41 }) : ceuOuro();
  if (!o.noite) s += `<circle cx="${o.solX ?? 820}" cy="${o.solY ?? 820}" r="90" fill="#FFE3A3" opacity="0.95"/>`;
  s += hills(1000, 60, 0.004, 13, o.noite ? '#2A2436' : '#C99A7A', 0) + hills(1080, 50, 0.005, 5, o.noite ? '#332B40' : '#B88A66', 0);
  s += chao(1120, o.noite ? '#3A3040' : '#C9A27A');
  s += `<path d="M 300 2400 C 420 1600 520 1300 560 1120 L 620 1120 C 680 1300 900 1600 1100 2400 Z" fill="${o.noite ? '#4A4050' : '#E3C89E'}"/>`;
  return s;
}
// Maria grávida: a mão na barriga (o braço é o gesto)
const maoBarriga = { to: [8, -150], hand: 'open', front: true, bend: 1 };
function scEstrada(t) {
  const T0 = at(5), u = prog(t, T0, at(6));
  let s = estrada(t);
  s += fig({ x: lerp(330, 380, u), y: 1520, s: 1.2, c: JOSE, t, walk: t * 9, face: { look: [0.6, 0.1], curve: 0.3, blink: piscar(t, 4) }, armR: { to: [108, -150], prop: cajado } }).tudo;
  s += fig({ x: lerp(640, 690, u), y: 1540, s: 1.22, c: MARIA, t, walk: t * 9 + 1.6, face: { look: [-0.4, 0], curve: 0.4, blink: piscar(t, 1) }, armL: maoBarriga }).tudo;
  return cena(s, vai(t, T0, at(6), 560, 520), vai(t, T0, at(6), 940, 900), vai(t, T0, at(6), 1.15, 1.0), { vig: 0.9 });
}
// 6. "E não há lugar pra eles na hospedaria.": a hospedaria cheia, as janelas acesas, os dois do lado de fora
function scHospedaria(t) {
  const T0 = at(6), tN = wtp(6, 'no');
  let s = ceuNoite(t, { n: 60, seed: 61 });
  s += `<rect x="40" y="560" width="1000" height="640" fill="#B8A084" ${stk(8)}/><rect x="20" y="530" width="1040" height="40" rx="8" fill="#8A6A4D" ${stk(6)}/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${110 + i * 230}" y="640" width="120" height="140" rx="10" fill="#FFD27A" ${stk(6)}/>` + `<circle cx="${150 + i * 230}" cy="${f1(720 + Math.sin(t * 2 + i) * 6)}" r="22" fill="#3A2A22"/><circle cx="${195 + i * 230}" cy="${f1(722 + Math.cos(t * 2 + i) * 6)}" r="20" fill="#5A3A28"/>`;
  const fecha = E.inOut(prog(t, tN - 0.1, tN + 0.4));
  s += `<rect x="440" y="860" width="200" height="340" fill="#FFE3A3" ${stk(7)}/><rect x="${f1(440 + 0 * fecha)}" y="860" width="${f1(200 * fecha)}" height="340" fill="#6B4A33" ${stk(6)}/>`;
  s += chao(1200, '#3A3040');
  s += fig({ x: 300, y: 1520, s: 1.12, c: JOSE, t, face: { look: [0.6, -0.4], brow: [[-0.4, 0.5], [-0.4, 0.5]], curve: -0.3, blink: piscar(t, 4) }, armR: { to: [100, -150], prop: cajado } }).tudo;
  s += fig({ x: 800, y: 1530, s: 1.12, c: MARIA, t, face: { look: [-0.6, -0.3], brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.2, blink: piscar(t, 2) }, armL: maoBarriga }).tudo;
  return cena(s, 540, vai(t, T0, at(7), 900, 960), vai(t, T0, at(7), 1.0, 1.1), { vig: 1.2 });
}
// 7. "Hoje, na cidade de Davi, lhes nasceu o Salvador.": o anjo no céu e os pastores no campo (Lucas 2:9-11)
function campo(t, o = {}) {
  let s = ceuNoite(t, { n: 90, seed: 71 });
  s += hills(1050, 70, 0.004, 31, '#2A2436', 0);
  if (o.vila) s += vila(o.vila[0], o.vila[1], o.vila[2], { noite: true });
  s += chao(1180, '#2E3A2E');
  return s;
}
const ovelhas = (t, lista) => lista.map(([x, y, k, l]) => sheep(x, y, k, t, l || 1)).join('');
function fogueira(x, y, t, k = 1) { const fl = 1 + 0.12 * Math.sin(t * 13) + 0.06 * Math.sin(t * 29); return brilho(x, y - 60, 300 * k, 0.6, 'jzGlow') + `<path d="M ${x - 60 * k} ${y} L ${x + 60 * k} ${y - 20 * k} M ${x - 60 * k} ${y - 20 * k} L ${x + 60 * k} ${y}" ${stk(18 * k, '#6B4A33')}/>` + flame(x, y - 10, 40 * k * fl, 110 * k * fl, '#FFB24A') + flame(x, y - 12, 20 * k * fl, 64 * k * fl, '#FFF1B0'); }
function scPastoresAnjo(t) {
  const T0 = at(7), luz = E.out(prog(t, T0, T0 + 0.5));
  let s = campo(t);
  s += OP(luz, brilho(540, 500, 900, 0.8, 'jzGlowW') + raiosLuz(t, 540, 100, 1.2, 1.4, 11, 1400)) + anjo(540, 880, 0.8, t, { op: luz, fala: 0.4 + 0.4 * falar(t, seg(7), fim(7)) });
  s += ovelhas(t, [[160, 1300, 0.55], [880, 1290, 0.5, -1], [960, 1340, 0.55, -1]]);
  [[260, 1560, 1.15, 0], [560, 1590, 1.2, 1], [820, 1570, 1.12, 2]].forEach(([x, y, k, i]) => {
    const rec = E.out(prog(t, T0 + i * 0.1, T0 + 0.5 + i * 0.1));
    s += fig({ x, y, s: k, c: PASTOR(i), t, lean: lerp(0, i === 1 ? 0 : (i ? 7 : -7), rec), face: { look: [(540 - x) / 400, -0.9], wide: 0.7 * rec, brow: [[-0.4, 0.7], [-0.4, 0.7]], mouth: 'o', blink: 0 },
      armL: { to: [-150, lerp(-140, -300, rec)], hand: 'open' }, armR: { to: [150, lerp(-140, -300, rec)], hand: 'open', prop: i === 0 ? cajado : null } }).tudo;
  });
  return cena(s, 540, vai(t, T0, at(8), 1000, 920), vai(t, T0, at(8), 0.92, 1.04), { vig: 1.1 });
}
// 8. "Onde está o recém-nascido rei dos judeus?": os magos chegam a Jerusalém e perguntam (Mateus 2:1-2)
function muralha(t) {
  let s = ceuNoite(t, { n: 60, seed: 81 }) + estrela(820, 330, 0.55, t, { glow: 0.7 });
  s += muro(-600, 760, 1700, 1200, MURO_N, 4, 64) + `<rect x="-600" y="760" width="2300" height="440" fill="none" ${stk(7)}/>`;
  for (let i = 0; i < 22; i++) s += `<rect x="${-600 + i * 108}" y="722" width="60" height="40" fill="#5A4A52" ${stk(5)}/>`;
  s += `<path d="M 420 1200 L 420 960 A 120 120 0 0 1 660 960 L 660 1200 Z" fill="#1A141C" ${stk(7)}/>`;
  return s + chao(1200, '#3A3040');
}
function scMagos(t) {
  const T0 = at(8);
  let s = muralha(t);
  s += fig({ x: 280, y: 1540, s: 1.3, c: MAGO, t, face: { look: [1, -0.1], open: falar(t, seg(8), fim(8)) * 0.9, mw: 28, curve: 0.1, brow: [[-0.3, 0.5], [-0.3, 0.5]], blink: piscar(t, 3) },
    armR: { to: [lerp(110, 190, prog(t, T0, T0 + 0.4)), -300], hand: 'open', front: true } }).tudo;
  s += fig({ x: 760, y: 1500, s: 1.2, c: POVO(2), t, face: { look: [-1, -0.1], wide: 0.3, curve: -0.1, blink: piscar(t, 1) } }).tudo;
  s += fig({ x: 520, y: 1470, s: 1.05, c: MAGO2, t, face: { look: [0.6, -0.5], curve: 0.1, blink: piscar(t, 5) } }).tudo;
  return cena(s, vai(t, T0, at(9), 480, 400), vai(t, T0, at(9), 920, 880), vai(t, T0, at(9), 1.0, 1.15), { vig: 1.1 });
}
// 9. "Tudo isso passa por uma cidade pequena.": de longe, uma vila pequena no alto do morro, num campo enorme
function scCidadePequena(t) {
  const T0 = at(9);
  let s = ceuNoite(t, { n: 120, seed: 91, yMax: 1300 }) + estrela(540, 420, 0.45, t, { glow: 0.6 });
  s += hills(1120, 90, 0.003, 17, '#2A2436', -400, -1600, 2700) + hills(1200, 60, 0.004, 9, '#332B40', 0, -1600, 2700);
  s += vila(540, 1090, 0.22, { noite: true });
  s += chao(1260, '#2A2436', false);
  return cena(s, 540, vai(t, T0, at(10), 1000, 940), vai(t, T0, at(10), 1.25, 0.78, E.out), { vig: 1.2 });
}
// 10. "Belém.": a mesma vila, de perto (a câmera chega com um empurrão) e fica até o respiro
function scBelem(t) {
  const T0 = at(10);
  let s = ceuNoite(t, { n: 80, seed: 101 }) + estrela(540, 300, 0.7, t, { glow: 0.85 }) + `<path d="M 520 340 L 240 1000 L 840 1000 L 560 340 Z" fill="url(#jzBeam)" opacity="0.5"/>`;
  s += hills(1180, 60, 0.004, 21, '#2A2436', 0, -1600, 2700);
  s += vila(540, 1020, 0.85, { noite: true }) + chao(1260, '#2A2436', false);
  const z = kf(t, [[T0, 0.9], [seg(10) + 0.05, 1.05, EZ.over], [at(11), 1.12]]);
  return cena(s, 540, 960, z, { vig: 1.2 });
}

// ====================================================================== a história (frases 11 a 18)
// 11. "O imperador era César Augusto.": César no palácio, de perto
function scCesar(t) {
  const T0 = at(11);
  let s = palacio(t);
  s += fig({ x: 540, y: 1700, s: 1.8, c: CESAR, t, tilt: 2 * Math.sin(t * 1.2), face: { look: [0.2, 0.1], lid: 0.35, smirk: 0.4, curve: 0.1, brow: [[0.3, 0.2], [0.3, 0.2]], blink: piscar(t, 4) },
    armL: { to: [-110, -150] }, armR: { to: [110, -150] } }).tudo + louros(540, 1700, 1.8, 2 * Math.sin(t * 1.2));
  return cena(s, 540, 940, vai(t, T0, at(12), 0.96, 1.08), { vig: 0.9 });
}
// 12a. "Ele mandou fazer o recenseamento de todo o império romano,": o arauto lê o decreto na praça
function scArauto(t) {
  const T0 = at(12);
  let s = ceuDia() + `<rect x="-1200" y="560" width="3500" height="700" fill="#E2CBB0"/>`;
  [[-200, 900, 260, 380], [140, 900, 220, 300], [960, 900, 260, 360], [1260, 900, 240, 300]].forEach(([x, y, w, h], i) => (s += casinha(x, y + 260, w, h, ['#EAD7BE', '#D9BE9C'][i % 2], 0, i + 9)));
  s += chao(1200, '#D9BC94');
  s += fig({ x: 540, y: 1480, s: 1.25, c: ARAUTO, t, face: { look: [0, -0.1], open: falar(t, seg(12), fim(12)) * 0.7, mw: 30, brow: [[0.3, 0.3], [0.3, 0.3]], blink: piscar(t, 1) },
    armR: { to: [60, -300], hand: 'mitt', front: true }, armL: { to: [-60, -300], hand: 'mitt', front: true } }).tudo;
  s += rolo(540, 1120, 0.55, 1, { linhas: 6 });
  [[140, 1600, 0.95, 0], [900, 1610, 0.95, 3], [330, 1680, 1.0, 5]].forEach(([x, y, k, i]) => (s += fig({ x, y, s: k, c: POVO(i), t, face: { look: [(540 - x) / 500, -0.6], curve: 0, blink: piscar(t, i) } }).tudo));
  return cena(s, 540, vai(t, T0, wtp(12, 'and'), 1000, 960), vai(t, T0, wtp(12, 'and'), 1.08, 0.94), { vig: 0.8 });
}
// 12b. "e cada um tinha que ir pra sua cidade natal.": famílias a pé, cada uma para um lado, em estradas
function scCadaUm(t) {
  const T0 = wtp(12, 'and') - 0.2;
  let s = ceuOuro() + hills(1000, 70, 0.004, 3, '#C99A7A', 0, -1600, 2700) + chao(1080, '#D2B488');
  s += `<path d="M 540 1080 L -600 2400 L -300 2400 L 560 1080 Z M 540 1080 L 1700 2400 L 1400 2400 L 520 1080 Z M 530 1080 L 480 2400 L 620 2400 L 550 1080 Z" fill="#EAD3AE"/>`;
  [[-1, 0], [1, 1], [0, 2]].forEach(([d, i]) => {
    const u = prog(t, T0 - 0.5, at(13) + 0.3), p = 0.2 + 0.6 * u, x = 540 + d * lerp(40, 700, p) - (d === 0 ? 30 : 0), y = lerp(1100, 1900, p), k = lerp(0.3, 1.05, p);
    s += fig({ x, y, s: k, c: POVO(i * 2 + 1), t, walk: t * 9 + i, flip: d < 0, face: { look: [d, 0], curve: 0.1 }, armR: { to: [108, -150], prop: i === 1 ? roloMao : null } }).tudo;
    s += fig({ x: x + (d === 0 ? 120 : -d * 130), y: y - 12, s: k * 0.92, c: POVO(i * 2 + 2), t, walk: t * 9 + i + 1.5, flip: d < 0, face: { look: [d, 0], curve: 0.1 } }).tudo;
  });
  return cena(s, 540, 1000, vai(t, T0, at(13), 1.1, 0.95), { vig: 0.8 });
}
// 13. "José morava em Nazaré, na Galileia.": José na porta da casa, na vila com oliveiras
function scNazare(t) {
  const T0 = at(13);
  let s = ceuDia() + `<path d="M -1200 1060 Q 0 820 2300 1020 L 2300 2400 L -1200 2400 Z" fill="#9CB27A" ${stk(6)}/>`;
  s += oliveira(-40, 1140, 1.4) + oliveira(1080, 1120, 1.2) + casinha(740, 1240, 420, 380, '#E2CBB0', 0, 13);
  s += chao(1240, '#C9B48E');
  s += `<rect x="160" y="1280" width="260" height="60" rx="8" fill="#B08C66" ${stk(5)}/>`;
  const bate = Math.max(0, Math.sin(t * 7));
  s += fig({ x: 360, y: 1560, s: 1.3, c: JOSE, t, tilt: -4, face: { look: [-0.6, 0.7], lid: 0.3, curve: 0.3, blink: piscar(t, 2) },
    armR: { to: [lerp(60, 40, bate), lerp(-220, -150, bate)], hand: 'fist', front: true }, armL: { to: [-108, -140] } }).tudo;
  return cena(s, vai(t, T0, at(14), 460, 560), 900, vai(t, T0, at(14), 1.12, 1.0), { vig: 0.8 });
}
// 14. "Mas era da casa e da linhagem de Davi.": atrás de José, a fila dos antepassados em sombra, até o rei Davi
function scLinhagem(t) {
  const T0 = at(14), tD = wtp(14, 'david');
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#EFE4D0"/>` + brilho(760, 760, 900, 0.5);
  const sombra = (k) => `<g filter="url(#jzSil)" opacity="${r3(0.25 + 0.12 * k)}">`;
  for (let k = 0; k < 5; k++) { const p = E.out(prog(t, T0 + 0.25 + k * 0.18, T0 + 0.6 + k * 0.18)); if (p > 0) s += OP(p, sombra(k) + fig({ x: 1060 - k * 130, y: 1230 - k * 10, s: 0.7, c: k === 0 ? DAVI_REI : IRMAO(k), t, face: { look: [-1, 0] } }).tudo + '</g>'); }
  const rei = E.out(prog(t, tD - 0.15, tD + 0.3));
  if (rei > 0) s += OP(rei, brilho(1060, 830, 260, 0.8, 'jzGlow')) ;
  s += chao(1240, '#D9C8A8', false);
  s += fig({ x: 300, y: 1580, s: 1.45, c: JOSE, t, face: { look: [0.8, -0.2], curve: 0.2, blink: piscar(t, 3) } }).tudo;
  return cena(s, vai(t, T0, at(15), 420, 640), 900, vai(t, T0, at(15), 1.08, 0.96), { vig: 0.7 });
}
// 15. "E a cidade de Davi era Belém.": Belém de dia, no alto do morro
function scBelemDia(t) {
  const T0 = at(15);
  let s = ceuDia() + `<circle cx="860" cy="420" r="80" fill="#FFF1C8" opacity="0.95"/>` + hills(1160, 70, 0.004, 23, '#B9C48E', 0, -1600, 2700);
  s += vila(540, 1010, 0.9) + chao(1260, '#C9B48E', false);
  return cena(s, 540, 980, vai(t, T0, at(16), 0.94, 1.1), { vig: 0.6 });
}
// 16a. "Então ele foi, com Maria,": os dois saem de Nazaré pela estrada
function scSaem(t) {
  const T0 = at(16), u = prog(t, T0, wtp(16, 'who'));
  let s = ceuDia() + `<path d="M -1200 1060 Q 0 860 2300 1000 L 2300 2400 L -1200 2400 Z" fill="#9CB27A" ${stk(6)}/>` + oliveira(940, 1100, 1.1) + casinha(200, 1180, 300, 260, '#E2CBB0', 0, 17);
  s += chao(1180, '#C9B48E') + `<path d="M -200 1300 Q 540 1250 1400 1320 L 1400 1420 Q 540 1340 -200 1420 Z" fill="#E3C89E"/>`;
  s += fig({ x: lerp(380, 560, u), y: 1500, s: 1.1, c: JOSE, t, walk: t * 9, face: { look: [1, 0], curve: 0.2, blink: piscar(t, 1) }, armR: { to: [108, -150], prop: cajado } }).tudo;
  s += fig({ x: lerp(560, 740, u), y: 1520, s: 1.1, c: MARIA, t, walk: t * 9 + 1.4, face: { look: [-0.5, 0], curve: 0.3, blink: piscar(t, 3) }, armL: maoBarriga }).tudo;
  return cena(s, vai(t, T0, wtp(16, 'who'), 480, 620), 900, vai(t, T0, wtp(16, 'who'), 1.0, 1.1), { vig: 0.7 });
}
// 16b. "que estava prometida a ele em casamento e esperava um filho.": Maria de perto, a mão na barriga; José olha para ela
function scEsperava(t) {
  const T0 = wtp(16, 'who') - 0.1, tF = wtp(16, 'child');
  let s = estrada(t, { solX: 200, solY: 760 });
  s += fig({ x: 860, y: 1640, s: 1.6, c: JOSE, t, face: { look: [-1, 0.1], curve: 0.5, blink: piscar(t, 2) }, armL: { to: [-150, -240], hand: 'open' } }).tudo;
  s += fig({ x: 420, y: 1680, s: 1.75, c: MARIA, t, tilt: vai(t, tF - 0.4, tF + 0.2, 0, -8), face: { look: [vai(t, T0, tF, 0.5, 0.2), vai(t, T0, tF, -0.2, 0.9)], curve: vai(t, tF - 0.4, tF, 0.3, 0.8), eyes: t > tF ? 'feliz' : null, blink: piscar(t, 5) }, armL: { to: [10, -160], hand: 'open', front: true, bend: 1 }, armR: { to: [60, -150], hand: 'open', front: true } }).tudo;
  return cena(s, 560, vai(t, T0, at(17), 960, 900), vai(t, T0, at(17), 1.02, 1.14), { vig: 0.9 });
}
// 17. "Lá, chegou o tempo de nascer o bebê.": à noite, num canto simples com os animais, Maria sentada, José com a lamparina
function sentado(o) {
  const s = o.s || 1, c = o.c, D = 140;
  const L = fig({ ...o, y: o.y + D * s, noShadow: true });
  const id = 'beSt' + (UID++);
  const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + o.y + 2)}"/></clipPath>`;
  const ky = -112, kx = 50, rob = shade(c.robe, 0.94);
  const perna = (sd) => `<path d="M ${sd * kx - 50} 2 L ${sd * kx - 56} ${ky + 34} Q ${sd * kx} ${ky - 34} ${sd * kx + 56} ${ky + 34} L ${sd * kx + 50} 2 Z" fill="${rob}" ${stk(6)}/>`;
  const pes = [-1, 1].map((sd) => `<ellipse cx="${sd * (kx + 16)}" cy="-8" rx="34" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/>`).join('');
  const sombra = `<ellipse cx="${f1(o.x)}" cy="${f1(o.y + 4 * s)}" rx="${f1(160 * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
  const joelhos = G(o.x, o.y, s, pes + perna(-1) + perna(1));
  return sombra + `${clip}<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>` + L.cabeca + joelhos + L.bracoL + L.bracoR;
}
function estabulo(t, o = {}) {
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#3A2E2A"/>` + brilho(o.luzX ?? 420, 900, 900, 0.65);
  for (let i = 0; i < 9; i++) s += `<line x1="${-200 + i * 170}" y1="0" x2="${-200 + i * 170}" y2="1250" stroke="#2E2420" stroke-width="22"/>`;
  s += `<path d="M -600 560 L 1700 380" ${stk(40, '#2A201C')}/><path d="M -600 560 L 1700 380" stroke="#6B4A33" stroke-width="26"/>`;
  s += chao(1250, '#5A4636');
  for (let i = 0; i < 40; i++) { const r = rng(i * 5 + 1), x = -200 + r() * 1500, y = 1260 + r() * 90; s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + 16)}" y2="${f1(y - 10)}" stroke="#C9A45A" stroke-width="4" stroke-linecap="round"/>`; }
  return s;
}
function scChegouTempo(t) {
  const T0 = at(17);
  let s = estabulo(t) + sheep(960, 1240, 0.6, t, -1);
  s += sentado({ x: 440, y: 1520, s: 1.3, c: MARIA, t, face: { look: [0.7, -0.2], lid: 0.2, curve: 0.2, brow: [[-0.3, 0.3], [-0.3, 0.3]], blink: piscar(t, 3) }, armL: maoBarriga, armR: { to: [100, -130] } });
  s += fig({ x: 800, y: 1500, s: 1.2, c: JOSE, t, lean: -4, face: { look: [-1, 0.2], curve: 0.2, brow: [[-0.3, 0.4], [-0.3, 0.4]], blink: piscar(t, 1) }, armL: { to: [-170, -250], hand: 'mitt', front: true, prop: (x, y) => lamparina(x, y + 40, 0.9, t) } }).tudo;
  return cena(s, 600, vai(t, T0, at(18), 1000, 940), vai(t, T0, at(18), 1.1, 0.98), { vig: 1.2 });
}
// 18. "E o menino foi colocado numa manjedoura.": a manjedoura de perto, Maria pondo o menino; fica no respiro
function scManjedoura(t) {
  const T0 = at(18), tM = wtp(18, 'child'), poe = E.inOut(prog(t, tM - 0.1, tM + 0.9));
  let s = estabulo(t, { luzX: 540 }) + brilho(540, 1050, 520, 0.5, 'jzGlowW');
  s += manjedoura(540, 1420, 1.25, false);
  s += fig({ x: 300, y: 1640, s: 1.5, c: MARIA, t, lean: lerp(0, 10, poe), tilt: 8, face: { look: [0.8, 0.8], curve: 0.6, blink: piscar(t, 3) },
    armR: { to: [lerp(140, 230, poe), lerp(-260, -150, poe)], hand: 'open', front: true }, armL: { to: [lerp(40, 170, poe), lerp(-250, -160, poe)], hand: 'open', front: true } }).tudo;
  s += bebe(lerp(520, 545, poe), lerp(1080, 1170, poe), 1.3, lerp(-14, 0, poe));
  s += fig({ x: 840, y: 1620, s: 1.4, c: JOSE, t, face: { look: [-0.8, 0.8], curve: 0.6, eyes: t > tM + 1.2 ? 'feliz' : null, blink: piscar(t, 6) } }).tudo;
  return cena(s, 540, vai(t, T0, at(19), 1020, 1080), vai(t, T0, at(19), 1.0, 1.22), { vig: 1.1 });
}

// ====================================================================== Belém antes do Natal (frases 19 a 34)
// 19. "Parece só uma viagem por causa de uma contagem de gente.": o escriba anota nomes; a fila
function scContagem(t) {
  const T0 = at(19);
  let s = ceuDia() + `<rect x="-1200" y="560" width="3500" height="700" fill="#E2CBB0"/>` + chao(1200, '#D9BC94');
  s += `<rect x="580" y="1180" width="420" height="40" rx="8" fill="#8A5A3A" ${stk(6)}/><rect x="600" y="1220" width="40" height="260" fill="#6B4A33" ${stk(5)}/><rect x="940" y="1220" width="40" height="260" fill="#6B4A33" ${stk(5)}/>`;
  s += fig({ x: 820, y: 1480, s: 1.1, c: ESCRIBA, t, face: { look: [-0.2, 0.9], lid: 0.4, curve: 0, blink: piscar(t, 2) }, armR: { to: [-20, -250 + 14 * Math.sin(t * 12)], hand: 'mitt', front: true, prop: pena }, armL: { to: [-108, -150] } }).tudo;
  s += rolo(760, 1150, 0.5, 1, { linhas: 7, escrito: prog(t, T0, at(20)) });
  for (let i = 0; i < 5; i++) s += fig({ x: 420 - i * 150, y: 1520 - i * 8, s: 1.05 - i * 0.05, c: POVO(i + 6), t, bob: Math.sin(t * 2 + i) * 2, face: { look: [1, 0], curve: 0, lid: 0.3, blink: piscar(t, i) } }).tudo;
  return cena(s, vai(t, T0, at(20), 540, 420), 960, vai(t, T0, at(20), 1.0, 0.92), { vig: 0.7 });
}
// 20. "Mas Belém aparece na Bíblia muito antes do Natal.": um rolo antigo se abre à luz de uma lamparina
function scRoloAntigo(t) {
  const T0 = at(20), ab = E.inOut(prog(t, T0 + 0.1, T0 + 1.2));
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#2E2420"/>` + brilho(540, 900, 900, 0.55);
  s += `<rect x="-200" y="1080" width="1500" height="900" fill="#6B4A33" ${stk(7)}/>`;
  s += rolo(540, 960, 1.4, ab, { linhas: 6 }) + lamparina(900, 1100, 1.1, t);
  return cena(s, 540, 940, vai(t, T0, at(21), 1.12, 0.98), { vig: 1.3 });
}
// 21a. "Séculos antes, numa época de fome,": o campo seco, o sol forte
function scFome(t) {
  const T0 = at(21);
  let s = ceuSeco() + `<circle cx="540" cy="420" r="${f1(120 + 6 * Math.sin(t * 2))}" fill="#FFF1C8"/>` + brilho(540, 420, 500, 0.6);
  s += hills(1050, 60, 0.004, 29, '#D9B07A', 0, -1600, 2700) + chao(1150, '#D9BC94');
  for (let i = 0; i < 18; i++) { const r = rng(i * 3 + 2), x = -100 + i * 72 + r() * 30, y = 1200 + r() * 400, h = 60 + r() * 60; s += `<path d="M ${f1(x)} ${f1(y)} q 6 ${f1(-h * 0.6)} ${f1(-20 + r() * 40)} ${f1(-h)} M ${f1(x)} ${f1(y)} q 14 ${f1(-h * 0.4)} 34 ${f1(-h * 0.7)}" fill="none" stroke="#A88A5A" stroke-width="6" stroke-linecap="round"/>`; }
  for (let i = 0; i < 6; i++) s += `<path d="M ${-100 + i * 230} ${1300 + (i % 2) * 140} l 60 30 l -20 40 l 50 20" fill="none" stroke="#B89A6A" stroke-width="5"/>`;
  return cena(s, 540, vai(t, T0, wtp(21, 'a', 2), 900, 980), vai(t, T0, wtp(21, 'a', 2), 1.0, 1.12), { vig: 0.7 });
}
// 21b. "uma família saiu de Belém pra morar em Moabe.": a família de Noemi deixa Belém, de costas para a vila
function scSaida(t) {
  const T0 = wtp(21, 'a', 2) - 0.2, u = prog(t, T0, at(22));
  let s = ceuSeco() + hills(1050, 60, 0.004, 29, '#D9B07A', 0, -1600, 2700) + vila(200, 980, 0.45) + chao(1150, '#D9BC94');
  const fam = [[ELIMELEQUE, 0, 1.15], [NOEMI, 150, 1.1], [FILHOS_N[0], 290, 0.85], [FILHOS_N[1], 400, 0.8]];
  fam.forEach(([c, dx, k], i) => (s += fig({ x: lerp(380, 620, u) + dx, y: 1520 + i * 6, s: k, c, t, walk: t * 9 + i * 1.2, face: { look: [1, 0], curve: -0.1, blink: piscar(t, i) }, armR: i === 0 ? { to: [108, -150], prop: cajado } : undefined }).tudo));
  return cena(s, vai(t, T0, at(22), 520, 700), 940, vai(t, T0, at(22), 1.0, 1.06), { vig: 0.7 });
}
// 22. "A mulher se chamava Noemi.": Noemi de perto, olha para trás
function scNoemi(t) {
  const T0 = at(22);
  let s = ceuSeco() + hills(1050, 60, 0.004, 29, '#D9B07A', 0, -1600, 2700) + vila(180, 1000, 0.35) + chao(1150, '#D9BC94');
  s += fig({ x: 600, y: 1680, s: 1.8, c: NOEMI, t, tilt: vai(t, T0, T0 + 1, 0, -6), face: { look: [vai(t, T0, T0 + 0.8, 0.6, -0.9), -0.2], brow: [[-0.4, 0.5], [-0.4, 0.5]], curve: -0.3, blink: piscar(t, 2) } }).tudo;
  return cena(s, 560, 900, vai(t, T0, at(23), 1.1, 1.0), { vig: 0.8 });
}
// 23. "É dessa história que vem Rute, a bisavó de Davi.": Rute no campo de cevada, com o feixe (Rute 2; 4:17)
function scRute(t) {
  const T0 = at(23);
  let s = ceuDia() + hills(1060, 50, 0.004, 41, '#C9B48E', 0, -1600, 2700) + chao(1150, '#E4C26A');
  for (let i = 0; i < 60; i++) { const r = rng(i * 9 + 4), x = -300 + r() * 1700, y = 1160 + r() * 700; s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + 6 * Math.sin(t + i))}" y2="${f1(y - 90)}" stroke="#B8902A" stroke-width="7" stroke-linecap="round"/><ellipse cx="${f1(x + 6 * Math.sin(t + i))}" cy="${f1(y - 98)}" rx="8" ry="18" fill="#E4C26A" ${stk(3.5)}/>`; }
  s += fig({ x: 540, y: 1640, s: 1.55, c: RUTE, t, tilt: 3 * Math.sin(t * 1.3), face: { look: [0.5, -0.1], curve: 0.6, blink: piscar(t, 4) }, armR: { to: [100, -260], hand: 'mitt', front: true, prop: feixe }, armL: { to: [-108, -150] } }).tudo;
  return cena(s, 540, vai(t, T0, at(24), 920, 880), vai(t, T0, at(24), 0.96, 1.1), { vig: 0.7 });
}
// 24. "Depois, Deus manda o profeta Samuel a Belém, na casa de Jessé.": Samuel caminha com o chifre de óleo
function scSamuel(t) {
  const T0 = at(24), tB = wtp(24, 'bethlehem'), u = prog(t, T0, at(25));
  let s = ceuDia() + hills(1060, 60, 0.004, 51, '#B9C48E', 0, -1600, 2700);
  s += OP(E.out(prog(t, tB - 0.2, tB + 0.4)), vila(900, 990, 0.5)) + chao(1160, '#C9B48E');
  s += OP(1 - prog(t, T0 + 0.6, T0 + 1.4), luzDoCeu(t, 380, 0.8));
  s += fig({ x: lerp(300, 520, u), y: 1580, s: 1.35, c: SAMUEL, t, walk: t * 8, face: { look: [1, -0.2], curve: 0.1, blink: piscar(t, 2) }, armR: { to: [120, -260], hand: 'mitt', front: true, prop: chifre }, armL: { to: [-108, -150], prop: cajado } }).tudo;
  return cena(s, vai(t, T0, at(25), 460, 640), 920, vai(t, T0, at(25), 1.05, 0.95), { vig: 0.7 });
}
// 25. "Escolhi um de seus filhos para ser rei.": a voz de Deus, luz que desce sobre Samuel (1 Samuel 16:1)
function scVoz(t) {
  const T0 = at(25);
  let s = ceuDia() + `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#F3E9D6" opacity="0.5"/>` + hills(1060, 60, 0.004, 51, '#B9C48E', 0, -1600, 2700) + chao(1160, '#C9B48E');
  s += luzDoCeu(t, 540, 0.6 + 0.4 * falar(t, seg(25), fim(25)));
  s += fig({ x: 540, y: 1660, s: 1.7, c: SAMUEL, t, tilt: -6, face: { look: [0, -1], wide: 0.4, curve: 0.2, brow: [[-0.3, 0.6], [-0.3, 0.6]], blink: piscar(t, 1) }, armR: { to: [110, -150], prop: chifre } }).tudo;
  return cena(s, 540, vai(t, T0, at(26), 860, 920), vai(t, T0, at(26), 1.0, 1.12), { vig: 0.7 });
}
// a casa de Jessé por fora: o pátio
function patio(t) { return ceuDia() + `<rect x="-1200" y="500" width="3500" height="760" fill="#E2CBB0"/>` + casinha(240, 1200, 520, 520, '#EAD7BE', 0, 23) + oliveira(980, 1200, 1.3) + chao(1200, '#D9BC94'); }
// 26. "Os filhos passam na frente de Samuel, um por um.": os irmãos, altos, passam; Samuel olha
function scFilhos(t) {
  const T0 = at(26), N = 7;
  let s = patio(t);
  for (let k = N - 1; k >= 0; k--) { const tk = T0 + 0.05 + k * 0.5, u = prog(t, tk, tk + 1.2); if (u <= 0 || u >= 1) continue; s += fig({ x: lerp(1300, -250, u), y: 1520, s: 1.25, c: IRMAO(k), t, walk: t * 8 + k, flip: true, face: { look: [-1, -0.1], curve: 0.3, blink: piscar(t, k) } }).tudo; }
  s += fig({ x: 540, y: 1720, s: 1.5, c: SAMUEL, t, face: { look: [vai(t, T0, at(27), 0.8, -0.8, (p) => p), 0], lid: 0.3, curve: 0, blink: piscar(t, 4) }, armR: { to: [110, -150], prop: chifre } }).tudo;
  return cena(s, 540, 960, vai(t, T0, at(27), 0.95, 1.05), { vig: 0.7 });
}
// 27. "Nenhum é o escolhido.": a fila dos sete diante de Samuel, que balança a cabeça; fica no respiro
function scNenhum(t) {
  const T0 = at(27), tN = seg(27);
  let s = patio(t);
  for (let k = 0; k < 7; k++) s += fig({ x: 140 + k * 135, y: 1300 + (k % 2) * 10, s: 0.78, c: IRMAO(k), t, face: { look: [0, 0.3], curve: 0.2, blink: piscar(t, k) } }).tudo;
  const nao = prog(t, tN, tN + 1.1);
  s += fig({ x: 540, y: 1760, s: 1.45, c: SAMUEL, t, tilt: nao > 0 && nao < 1 ? Math.sin(nao * PI * 4) * 8 : 0, face: { look: [nao > 0 && nao < 1 ? Math.sin(nao * PI * 4) : 0, -0.4], brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.3, blink: piscar(t, 4) }, armR: { to: [110, -150], prop: chifre } }).tudo;
  return cena(s, 540, vai(t, T0, at(28), 1000, 1040), vai(t, T0, at(28), 0.9, 1.02), { vig: 0.7 });
}
// 28a. "Até que Jessé lembra: 'Ainda tenho o caçula,": Jessé, de perto, lembra
function scJesse(t) {
  const T0 = at(28), tA = wtp(28, 'there'), lembra = EZ.over(prog(t, tA - 0.3, tA));
  let s = patio(t);
  s += fig({ x: 540, y: 1690, s: 1.75, c: JESSE, t, tilt: lerp(-4, 4, lembra), face: { look: [lerp(-0.4, 0.8, lembra), lerp(-0.6, -0.1, lembra)], wide: 0.4 * lembra, open: falar(t, tA - 0.05, wtp(28, 'but')) * 0.8, mw: 28, curve: 0.3, blink: piscar(t, 2) },
    armR: { to: [lerp(110, 210, lembra), lerp(-150, -330, lembra)], hand: lembra > 0.5 ? 'point' : 'mitt', front: true }, armL: { to: [-108, -150] } }).tudo;
  return cena(s, 540, 900, vai(t, T0, wtp(28, 'but'), 1.0, 1.1), { vig: 0.8 });
}
// 28b. "mas ele está cuidando das ovelhas.": o campo, as ovelhas, um menino ao longe
function scOvelhas(t) {
  const T0 = wtp(28, 'but') - 0.12;
  let s = ceuDia() + hills(1000, 70, 0.004, 61, '#9CB27A', 0, -1600, 2700) + chao(1100, '#A8BE7E', false);
  s += ovelhas(t, [[120, 1250, 0.6], [330, 1300, 0.65], [700, 1270, 0.6, -1], [900, 1330, 0.7, -1], [240, 1420, 0.75], [820, 1460, 0.8, -1]]);
  s += fig({ x: 540, y: 1260, s: 0.6, c: DAVI_M, t, face: { look: [0.4, 0.2], curve: 0.5, blink: piscar(t, 1) }, armR: { to: [108, -150], prop: cajado } }).tudo;
  return cena(s, 540, vai(t, T0, at(29), 1100, 1000), vai(t, T0, at(29), 0.95, 1.25), { vig: 0.6 });
}
// 29. "Era Davi.": Davi de perto, o menino ruivo com o cajado; fica no respiro
function scDavi(t) {
  const T0 = at(29);
  let s = ceuDia() + hills(1000, 70, 0.004, 61, '#9CB27A', 0, -1600, 2700) + chao(1100, '#A8BE7E', false) + ovelhas(t, [[160, 1230, 0.55], [930, 1240, 0.55, -1]]);
  s += fig({ x: 540, y: 1680, s: 1.85, c: DAVI_M, t, tilt: 3 * Math.sin(t * 1.4), face: { look: [0, -0.1], curve: 0.6, blink: piscar(t, 3) }, armR: { to: [110, -170], prop: cajado } }).tudo;
  const z = kf(t, [[T0, 1.0], [seg(29) + 0.05, 1.1, EZ.over], [at(30), 1.16]]);
  return cena(s, 540, 860, z, { vig: 0.7 });
}
// 30. "E Samuel ungiu ele ali mesmo, na presença dos irmãos.": o óleo do chifre sobre a cabeça de Davi (1 Samuel 16:13)
function scUncao(t) {
  const T0 = at(30), tU = wtp(30, 'anointed'), v = E.inOut(prog(t, tU - 0.2, tU + 0.5));
  let s = patio(t);
  for (let k = 0; k < 4; k++) s += fig({ x: 760 + k * 120, y: 1320, s: 0.75, c: IRMAO(k), t, face: { look: [-1, 0.2], wide: 0.3, curve: 0, blink: piscar(t, k) } }).tudo;
  s += fig({ x: 300, y: 1620, s: 1.45, c: SAMUEL, t, lean: 6 * v, face: { look: [1, 0.5], curve: 0.3, blink: piscar(t, 2) }, armR: { to: [lerp(110, 250, v), lerp(-200, -420, v)], hand: 'mitt', front: true, prop: (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(lerp(0, 70, v))})">${chifre(0, 0)}</g>` } }).tudo;
  const gota = prog(t, tU + 0.3, tU + 1.4);
  s += fig({ x: 600, y: 1640, s: 1.3, c: DAVI_M, t, tilt: -4, face: { look: [-0.2, -0.3], lid: 0.5 * v, curve: 0.4, blink: piscar(t, 5) }, armL: { to: [-108, -150] }, armR: { to: [108, -150], prop: cajado } }).tudo;
  if (gota > 0 && gota < 1) for (let i = 0; i < 3; i++) { const g = (gota * 2 + i / 3) % 1; s += `<ellipse cx="${f1(600 + (i - 1) * 24)}" cy="${f1(1040 + g * 120)}" rx="9" ry="14" fill="#E8C35A" opacity="${r3(1 - g)}" ${stk(3)}/>`; }
  return cena(s, 460, vai(t, T0, at(31), 960, 900), vai(t, T0, at(31), 0.98, 1.12), { vig: 0.8 });
}
// 31. "Um pastor de Belém virou rei de Israel.": o mesmo Davi, de pastor a rei (o cajado e a túnica trocam), e fica
function scVirouRei(t) {
  const T0 = at(31), tR = wtp(31, 'king'), tr = E.inOut(prog(t, tR - 0.25, tR + 0.25));
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#F3E9D6"/>` + brilho(540, 820, 900, 0.3 + 0.4 * tr);
  s += chao(1300, '#D9C8A8', false);
  const c = tr < 0.5 ? DAVI_M : DAVI_REI, sq = Math.sin(tr * PI) * 0.18;
  s += fig({ x: 540, y: 1660, s: lerp(1.6, 1.7, tr), c, t, squash: sq, face: { look: [0, -0.1], curve: 0.6, blink: piscar(t, 3) }, armR: { to: [110, -170], prop: tr < 0.5 ? cajado : null } }).tudo;
  return cena(s, 540, 860, vai(t, T0, at(32), 1.0, 1.1), { vig: 0.6 });
}
// 32a. "Séculos depois, o profeta Miquéias escreve:": Miquéias escreve num rolo
function scMiqueias(t) {
  const T0 = at(32), tE = wtp(32, 'writes');
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#3A2E2A"/>` + brilho(560, 900, 900, 0.6) + lamparina(920, 1180, 1.1, t);
  s += `<rect x="-200" y="1200" width="1500" height="800" fill="#6B4A33" ${stk(7)}/>`;
  s += fig({ x: 460, y: 1560, s: 1.4, c: MIQUEIAS, t, tilt: 6, face: { look: [0.3, 0.9], lid: 0.4, curve: 0, blink: piscar(t, 2) }, armR: { to: [130, -280 + 10 * Math.sin(t * 11) * prog(t, tE - 0.2, tE)], hand: 'mitt', front: true, prop: pena }, armL: { to: [-108, -150] } }).tudo;
  s += rolo(560, 1240, 0.6, 1, { linhas: 6, escrito: prog(t, T0, wtp(32, 'but')) });
  return cena(s, 540, 1000, vai(t, T0, wtp(32, 'but'), 1.12, 1.0), { vig: 1.2 });
}
// 32b. "Mas tu, Belém-Efrata, embora sejas pequena entre os clãs de Judá,": o cartão de Miquéias 5:2
const scMq = (t) => cartaoV(t, wtp(32, 'but') - 0.15, ['But you,', 'Bethlehem Ephrathah,', 'who are *small* among', 'the clans of Judah'], 'MICAH 5:2 · BSB', { tam: 76, tLinhas: [wtp(32, 'but'), wtp(32, 'bethlehem'), wtp(32, 'who'), wtp(32, 'clans')] });
// 32c. "de ti virá aquele que será o governante sobre Israel.": a vila pequena no morro, e a estrela acende sobre ela
function scDeTi(t) {
  const T0 = wtp(32, 'out') - 0.15, tG = wtp(32, 'ruler'), acende = E.out(prog(t, tG - 0.3, tG + 0.5));
  let s = ceuNoite(t, { n: 110, seed: 111, yMax: 1300 }) + hills(1150, 80, 0.003, 17, '#2A2436', 0, -1600, 2700);
  s += OP(acende, estrela(540, 520, 0.6, t, { glow: 0.9 }) + `<path d="M 520 560 L 380 1050 L 700 1050 L 560 560 Z" fill="url(#jzBeam)" opacity="0.55"/>`);
  s += vila(540, 1060, 0.3, { noite: true }) + chao(1250, '#2A2436', false);
  return cena(s, 540, vai(t, T0, at(33), 1020, 900), vai(t, T0, at(33), 1.3, 0.95, E.out), { vig: 1.2 });
}
// 33. "Pequena.": a palavra sozinha, grande; fica no respiro
const scPequena = (t) => cartaoV(t, at(33), ['*small*'], 'MICAH 5:2 · BSB', { tam: 200, tLinhas: [seg(33) - 0.05] });
// 34. "É assim que o profeta chama a cidade.": a vila, minúscula, num campo enorme; a câmera afasta
function scChama(t) {
  const T0 = at(34);
  let s = ceuDia() + hills(1100, 90, 0.003, 71, '#C9B48E', 0, -2600, 3700) + hills(1180, 60, 0.004, 73, '#B9A47E', 0, -2600, 3700);
  s += vila(540, 1120, 0.25) + chao(1300, '#B9A47E', false);
  return cena(s, 540, 1080, vai(t, T0, at(35), 1.5, 0.75, E.out), { vig: 0.6 });
}

// ====================================================================== os pastores e o profeta citado (frases 35 a 41)
// 35a. "Na noite em que Jesus nasce, quem recebe o anúncio": a noite sobre Belém, a estrela
function scNoite(t) {
  const T0 = at(35);
  let s = ceuNoite(t, { n: 110, seed: 121, yMax: 1300 }) + estrela(760, 420, 0.5, t, { glow: 0.7 });
  s += hills(1120, 70, 0.004, 21, '#2A2436', 0, -1600, 2700) + vila(380, 1080, 0.55, { noite: true }) + chao(1260, '#2A2436', false);
  return cena(s, vai(t, T0, wtp(35, 'arent'), 460, 600), 960, vai(t, T0, wtp(35, 'arent'), 1.0, 1.08), { vig: 1.1 });
}
// 35b. "não é rei nem sacerdote.": o rei e o sacerdote dormem; ninguém os acorda
function scReiSacerdote(t) {
  const T0 = wtp(35, 'arent') - 0.15;
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#1E1A2A"/>` + brilho(540, 900, 900, 0.18, 'jzGlowW');
  s += `<line x1="540" y1="300" x2="540" y2="1500" stroke="#0E0B14" stroke-width="12"/>`;
  s += esteira(270, 1260, 440, '#5B3F7A') + deita({ s: 0.75, c: HERODES, t, face: { blink: 1, curve: 0 } }, -90, 300, 1200) + coberta(350, 1254, 300, '#7A2E3A');
  s += esteira(810, 1260, 440, '#D8D0C0') + deita({ s: 0.75, c: SACERDOTE(0), t, face: { blink: 1, curve: 0 } }, -90, 840, 1200) + coberta(890, 1254, 300, '#2E5A9E');
  return cena(s, 540, 1100, vai(t, T0, at(36), 0.9, 0.98), { vig: 1.3 });
}
// 36. "São pastores, cuidando dos rebanhos nos campos ali perto.": os pastores com a fogueira e as ovelhas
function scPastores(t) {
  const T0 = at(36);
  let s = campo(t, { vila: [900, 1060, 0.25] }) + fogueira(540, 1420, t, 1.1);
  s += ovelhas(t, [[100, 1300, 0.6], [960, 1330, 0.6, -1], [180, 1480, 0.7], [880, 1500, 0.72, -1]]);
  [[320, 1580, 1.2, 0, 0.6], [760, 1590, 1.2, 1, -0.6], [560, 1300, 0.85, 2, 0]].forEach(([x, y, k, i, lk]) => (s += fig({ x, y, s: k, c: PASTOR(i), t, face: { look: [lk, 0.4], curve: 0.2, blink: piscar(t, i) }, armR: i === 2 ? { to: [108, -150], prop: cajado } : undefined }).tudo));
  return cena(s, 540, vai(t, T0, at(37), 1000, 1060), vai(t, T0, at(37), 1.08, 0.96), { vig: 1.1 });
}
// 37. "De novo, pastores em Belém.": o pastor de antes (Davi, em sombra) e os pastores de agora no mesmo morro
function scDeNovo(t) {
  const T0 = at(37), tP = wtp(37, 'shepherds'), ap = E.out(prog(t, tP - 0.3, tP + 0.4));
  let s = campo(t, { vila: [540, 1080, 0.35] });
  s += fig({ x: 280, y: 1520, s: 1.1, c: DAVI_M, t, face: { look: [0.8, -0.1], curve: 0.4, blink: piscar(t, 3) }, armR: { to: [108, -150], prop: cajado } }).tudo + sheep(120, 1480, 0.6, t, 1);
  s += OP(ap, fig({ x: 760, y: 1540, s: 1.15, c: PASTOR(0), t, face: { look: [-1, 0], curve: 0.3, blink: piscar(t, 1) }, armR: { to: [108, -150], prop: cajado } }).tudo + sheep(560, 1520, 0.7, t, 1));
  return cena(s, 540, 1040, vai(t, T0, at(38), 1.0, 1.1), { vig: 1.1 });
}
// 38a. "E, quando Herodes pergunta onde o Cristo ia nascer,": Herodes no trono pergunta (Mateus 2:4)
function salaHerodes(t) {
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#3A1B22"/>`;
  for (let r = 0; r < 12; r++) for (let c = 0; c < 12; c++) { const x = c * 150 - (r % 2) * 75 - 240, y = 120 + r * 100; s += `<path d="M ${x} ${y - 20} l 20 20 l -20 20 l -20 -20 Z" fill="#4A2229" opacity="0.8"/>`; }
  s += `<rect x="-1200" y="1150" width="3500" height="1200" fill="url(#jzPiso)"/><line x1="-1200" y1="1150" x2="2300" y2="1150" ${stk(7)}/>`;
  return s;
}
function scHerodes(t) {
  const T0 = at(38), tP = wtp(38, 'asks');
  let s = salaHerodes(t);
  s += fig({ x: 540, y: 1660, s: 1.7, c: HERODES, t, tilt: 4 * Math.sin(t * 1.5), face: { look: [0.6, 0], brow: [[0.9, 0.1], [0.9, 0.1]], lid: 0.3, open: t > tP - 0.1 ? falar(t, tP, wtp(38, 'the', 2)) * 0.8 : 0, mw: 28, curve: -0.4, blink: piscar(t, 1) },
    armR: { to: [lerp(110, 260, prog(t, tP - 0.2, tP + 0.2)), lerp(-150, -300, prog(t, tP - 0.2, tP + 0.2))], hand: 'open', front: true }, armL: { to: [-110, -150], hand: 'fist' } }).tudo;
  return cena(s, 540, 900, vai(t, T0, wtp(38, 'the', 2), 1.0, 1.12), { vig: 1.2 });
}
// 38b. "os sacerdotes respondem: 'Em Belém da Judeia.'": os sacerdotes com o rolo aberto respondem
function scSacerdotes(t) {
  const T0 = wtp(38, 'the', 2) - 0.15, tE = wtp(38, 'in');
  let s = salaHerodes(t);
  s += fig({ x: 320, y: 1600, s: 1.4, c: SACERDOTE(0), t, face: { look: [0.6, 0.6], open: t > tE - 0.1 ? falar(t, tE, fim(38)) * 0.8 : 0, mw: 26, curve: 0.1, blink: piscar(t, 2) }, armR: { to: [170, -240], hand: 'mitt', front: true }, armL: { to: [-108, -150] } }).tudo;
  s += fig({ x: 760, y: 1580, s: 1.35, c: SACERDOTE(1), t, face: { look: [-0.6, 0.6], curve: 0, blink: piscar(t, 5) }, armL: { to: [-170, -240], hand: 'mitt', front: true } }).tudo;
  s += rolo(540, 1180, 0.6, 1, { linhas: 6 });
  return cena(s, 540, vai(t, T0, at(39), 980, 1040), vai(t, T0, at(39), 1.0, 1.1), { vig: 1.2 });
}
// 39a. "E citam o profeta, mas a frase mudou:": o rolo de perto; a mão do sacerdote aponta a linha
function scCitam(t) {
  const T0 = at(39), tM = wtp(39, 'changed');
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#3A1B22"/>` + brilho(540, 900, 700, 0.4);
  s += rolo(540, 980, 1.55, 1, { linhas: 6 });
  const linha = E.inOut(prog(t, tM - 0.4, tM + 0.1));
  s += `<rect x="190" y="${f1(lerp(800, 920, linha))}" width="700" height="40" rx="10" fill="${C.b500}" opacity="0.28"/>`;
  return cena(s, 540, 980, vai(t, T0, wtp(39, 'but', 2), 1.0, 1.15), { vig: 1.0 });
}
// 39b. "'Mas tu, Belém, de forma alguma és a menor entre as principais cidades de Judá.'": o cartão de Mateus 2:6
const scMt = (t) => cartaoV(t, wtp(39, 'but', 2) - 0.15, ['But you, Bethlehem,', 'in the land of Judah,', 'are by no means', '*least* among', 'the rulers of Judah'], 'MATTHEW 2:6 · BSB',
  { tam: 70, tLinhas: [wtp(39, 'but', 2), wtp(39, 'in'), wtp(39, 'are'), wtp(39, 'least'), wtp(39, 'rulers')] });
// 40 e 41. "Miquéias tinha dito 'pequena'." / "Mateus registra 'de forma alguma a menor'.": as duas frases, uma sobre a outra
function scCompara(t) {
  const t1 = at(40), t2 = at(41);
  let s = `<rect x="-20" y="-20" width="1120" height="1960" fill="${C.paper}"/>` + brilho(540, 760, 900, 0.25);
  const bloco = (y, ref, txt, p, dest) => OP(p, `<g transform="translate(0 ${f1((1 - p) * 30)})"><text x="540" y="${y}" text-anchor="middle" font-family="Geist Mono" font-weight="600" font-size="36" letter-spacing="3" fill="${C.muted}">${ref}</text>` +
    `<text x="540" y="${y + 120}" text-anchor="middle" font-family="Lora" font-weight="700" font-size="${dest ? 92 : 80}" fill="${dest ? C.b500 : C.inkDeep}">${txt}</text></g>`);
  const p1 = E.out(prog(t, wtp(40, 'small') - 0.15, wtp(40, 'small') + 0.25)), p2 = E.out(prog(t, wtp(41, 'by') - 0.15, wtp(41, 'by') + 0.25));
  s += bloco(470, 'MICAH 5:2 · BSB', '“small”', Math.max(p1, 0.35 * E.out(prog(t, t1, t1 + 0.3))), false);
  s += `<line x1="300" y1="700" x2="780" y2="700" stroke="${C.border}" stroke-width="4" opacity="${r3(p2)}"/>`;
  s += bloco(830, 'MATTHEW 2:6 · BSB', '“by no means', p2, true) + OP(p2, `<text x="540" y="${f1(1060 + (1 - p2) * 30)}" text-anchor="middle" font-family="Lora" font-weight="700" font-size="92" fill="${C.b500}">least”</text>`);
  const z = vai(t, t1, at(42), 1.04, 0.98);
  return out(`<g transform="translate(540 860) scale(${z.toFixed(4)}) translate(-540 -860)">${s}</g>`, { vig: 0.5 });
}

// ====================================================================== o decreto e o profeta (frases 42 a 48)
// 42. "Lucas não diz que o imperador sabia de nada disso.": César, distraído, sela mais um papel
function scCesarDistraido(t) {
  const T0 = at(42), carimba = Math.max(0, Math.sin(PI * prog(t, wtp(42, 'any') - 0.3, wtp(42, 'any') + 0.1)));
  let s = palacio(t);
  s += `<rect x="60" y="1180" width="960" height="70" rx="10" fill="#8A5A3A" ${stk(7)}/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${640 + (i % 2) * 8}" y="${1170 - i * 14}" width="240" height="16" rx="4" fill="#F3E6C4" ${stk(3)}/>`;
  s += fig({ x: 460, y: 1560, s: 1.4, c: CESAR, t, tilt: -3, face: { look: [-0.6, 0.2], lid: 0.55, curve: 0.1, smirk: 0.3, blink: piscar(t, 6) },
    armR: { to: [210, lerp(-300, -360, carimba)], hand: 'fist', front: true }, armL: { to: [-110, -150] } }).tudo + louros(460, 1560, 1.4, -3);
  return cena(s, vai(t, T0, at(43), 560, 480), 960, vai(t, T0, at(43), 1.08, 0.96), { vig: 0.9 });
}
// 43a. "Mas o decreto dele levou o menino exatamente": José e Maria na estrada, ao entardecer, a caminho
function scLevou(t) {
  const T0 = at(43), u = prog(t, T0, wtp(43, 'to'));
  let s = estrada(t, { solX: 540, solY: 900 });
  s += fig({ x: lerp(380, 420, u), y: 1440, s: 0.95, c: JOSE, t, walk: t * 9, face: { look: [0.5, 0], curve: 0.2 }, armR: { to: [108, -150], prop: cajado } }).tudo;
  s += fig({ x: lerp(640, 680, u), y: 1450, s: 0.95, c: MARIA, t, walk: t * 9 + 1.5, face: { look: [-0.4, 0], curve: 0.3 }, armL: maoBarriga }).tudo;
  return cena(s, 540, vai(t, T0, wtp(43, 'to'), 1000, 940), vai(t, T0, wtp(43, 'to'), 0.95, 1.08), { vig: 0.8 });
}
// 43b. "pra cidade que o profeta tinha dito.": os dois chegam diante de Belém, de costas; fica no respiro
function costas(o) {
  // o boneco de costas, simplificado: o fig com a cabeça coberta pelo pano (sem rosto)
  const c = o.c, L = fig({ ...o, face: { blink: 1 }, c: { ...c, beard: false } });
  const s = o.s || 1, nuca = G(o.x, o.y - 398 * s, s, (c.hairType === 'cloth' ? `<circle r="104" fill="${c.cloth}" ${stk(6.5)}/><path d="M -102 -34 C -70 -60 70 -60 102 -34" fill="none" stroke="${c.band || '#7B7471'}" stroke-width="13" stroke-linecap="round"/>` : `<circle r="102" fill="${c.hair}" ${stk(6.5)}/>`) + `<path d="M -110 30 Q -120 130 -96 150 L 96 150 Q 120 130 110 30" fill="${c.hairType === 'cloth' ? c.cloth : 'none'}" ${c.hairType === 'cloth' ? stk(6) : ''}/>`);
  return L.sombra + L.tras + L.pes + L.corpo + L.bracoL + L.bracoR + L.ombros + nuca;
}
function scChegam(t) {
  const T0 = wtp(43, 'to') - 0.15;
  let s = ceuNoite(t, { n: 80, seed: 131 }) + estrela(540, 360, 0.55, t, { glow: 0.7 }) + hills(1080, 60, 0.004, 21, '#2A2436', 0, -1600, 2700);
  s += vila(540, 1000, 0.7, { noite: true }) + chao(1240, '#3A3040');
  s += costas({ x: 380, y: 1760, s: 1.25, c: JOSE, t, armR: { to: [108, -150], prop: cajado } }) + costas({ x: 700, y: 1770, s: 1.25, c: MARIA, t });
  return cena(s, 540, vai(t, T0, at(44), 1000, 940), vai(t, T0, at(44), 1.0, 1.1), { vig: 1.1 });
}
// 44. "A cidade pequena.": Belém, pequena, no alto do morro, à noite
function scA1(t) {
  const T0 = at(44);
  let s = ceuNoite(t, { n: 100, seed: 141, yMax: 1300 }) + hills(1150, 80, 0.003, 17, '#2A2436', 0, -1600, 2700) + vila(540, 1080, 0.28, { noite: true }) + chao(1260, '#2A2436', false);
  return cena(s, 540, 1040, vai(t, T0, at(45), 1.3, 1.05), { vig: 1.1 });
}
// 45. "A cidade dos pastores.": os pastores no morro em frente, com as ovelhas
function scA2(t) {
  const T0 = at(45);
  let s = campo(t, { vila: [900, 1080, 0.3] }) + ovelhas(t, [[120, 1320, 0.6], [420, 1350, 0.62], [700, 1330, 0.6, -1]]);
  [[300, 1560, 1.1, 0], [640, 1570, 1.05, 2]].forEach(([x, y, k, i]) => (s += fig({ x, y, s: k, c: PASTOR(i), t, face: { look: [0.6, -0.3], curve: 0.3, blink: piscar(t, i) }, armR: i === 0 ? { to: [108, -150], prop: cajado } : undefined }).tudo));
  return cena(s, 540, 1000, vai(t, T0, at(46), 1.0, 1.1), { vig: 1.1 });
}
// 46. "A cidade de Davi.": Davi menino no morro, de frente para Belém ao amanhecer; fica no respiro
function scA3(t) {
  const T0 = at(46);
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="url(#jzSkyGold)"/>` + `<circle cx="820" cy="1000" r="100" fill="#FFE3A3" opacity="0.95"/>` + hills(1100, 70, 0.004, 23, '#C99A7A', 0, -1600, 2700);
  s += vila(760, 1060, 0.4) + chao(1220, '#B88A66', false);
  s += fig({ x: 320, y: 1620, s: 1.5, c: DAVI_M, t, face: { look: [0.8, -0.2], curve: 0.5, blink: piscar(t, 2) }, armR: { to: [108, -170], prop: cajado } }).tudo;
  return cena(s, vai(t, T0, at(47), 400, 560), 920, vai(t, T0, at(47), 1.1, 0.98), { vig: 0.8 });
}

// ====================================================================== o fim (frases 47 e 48)
// 47a. "Se a sua vida anda sendo mexida por decisões que você não controla,": alguém de hoje, na mesa, com os papéis
function scHoje(t) {
  const T0 = at(47), tM = wtp(47, 'pushed');
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#E9DCC6"/>` + `<rect x="640" y="300" width="330" height="420" rx="14" fill="#1E2240" ${stk(8)}/><line x1="805" y1="300" x2="805" y2="720" ${stk(7)}/><line x1="640" y1="510" x2="970" y2="510" ${stk(7)}/>`;
  s += chao(1260, '#B9946E');
  s += fig({ x: 520, y: 1600, s: 1.55, c: HOJE, t, tilt: vai(t, tM - 0.3, tM + 0.3, 0, -8), face: { look: [0, 0.9], brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.4, lid: 0.3, blink: piscar(t, 3) },
    armL: { to: [-60, -230], hand: 'mitt', front: true }, armR: { to: [60, -230], hand: 'mitt', front: true } }).tudo;
  s += `<rect x="40" y="1220" width="1000" height="60" rx="10" fill="#8A6A4D" ${stk(7)}/>`;
  for (let i = 0; i < 5; i++) { const r = rng(i * 5 + 3), sai = prog(t, tM - 0.2 + i * 0.12, tM + 0.5 + i * 0.12); s += `<g transform="translate(${f1(200 + i * 170 + sai * (i % 2 ? 60 : -60))} ${f1(1210 - sai * 40)}) rotate(${f1((r() - 0.5) * 30 + sai * (i % 2 ? 20 : -20))})"><rect x="-70" y="-14" width="140" height="18" rx="3" fill="#FFFFFF" ${stk(3)}/></g>`; }
  return cena(s, 540, vai(t, T0, wtp(47, 'remember'), 900, 960), vai(t, T0, wtp(47, 'remember'), 1.0, 1.12), { vig: 0.8 });
}
// 47b. "lembra de Maria na estrada pra Belém.": Maria na estrada, de perto, caminhando firme
function scMariaEstrada(t) {
  const T0 = wtp(47, 'remember') - 0.15;
  let s = estrada(t, { solX: 880, solY: 760 });
  s += fig({ x: 540, y: 1700, s: 1.7, c: MARIA, t, walk: t * 6, face: { look: [0.4, -0.2], curve: 0.5, blink: piscar(t, 4) }, armL: maoBarriga }).tudo;
  return cena(s, 540, 900, vai(t, T0, at(48), 1.08, 0.98), { vig: 0.9 });
}
// 48. "Deus não perdeu o seu endereço.": a noite sobre Belém; a câmera sobe da vila até a estrela
function scEndereco(t) {
  const T0 = at(48);
  let s = ceuNoite(t, { n: 120, seed: 151, yMax: 1300 }) + estrela(540, 260, 0.75, t, { glow: 0.9 }) + `<path d="M 520 300 L 300 1040 L 780 1040 L 560 300 Z" fill="url(#jzBeam)" opacity="0.55"/>`;
  s += hills(1140, 60, 0.004, 21, '#2A2436', 0, -1600, 2700) + vila(540, 1040, 0.7, { noite: true }) + chao(1260, '#2A2436', false);
  return cena(s, 540, vai(t, T0, AUDIO_END + 0.2, 1040, 760), vai(t, T0, AUDIO_END + 0.2, 1.15, 0.95), { vig: 1.1 });
}

// ====================================================================== a chamada falada e o cartão final
// Durante "Comece 2027 com um plano bíblico feito sob medida pra você": o celular com a tela "Meu plano" do app (as peças
// do stories-2027-constancia); em "Baixe", o cartão final (o cartaoPlano dele) abre em círculo por cima.
const AZUL = C.b500, UI_INK = '#37352F', UI_MUT = '#9B9A97', UI_SURF = '#F1F1EF';
const txt = (x, y, s, size, cor, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || 'Geist'}" font-weight="${o.w || 700}" font-size="${size}" fill="${cor}" text-anchor="${o.anchor || 'start'}"${o.op != null ? ` opacity="${r3(o.op)}"` : ''}>${esc(s)}</text>`;
function celularGrande(cx, cy, sc, tela, o = {}) {
  const id = 'beTela' + (UID++);
  let g = `<rect x="14" y="26" width="560" height="1120" rx="70" fill="#000" opacity="0.18"/><rect x="0" y="0" width="560" height="1120" rx="70" fill="#1E1E24" ${stk(8)}/><rect x="20" y="20" width="520" height="1080" rx="52" fill="#FFFFFF"/>`;
  g += `<clipPath id="${id}"><rect x="20" y="20" width="520" height="1080" rx="52"/></clipPath><g clip-path="url(#${id})"><g transform="translate(20 20)">${tela}</g></g>`;
  g += `<rect x="210" y="34" width="140" height="34" rx="17" fill="#1E1E24"/><path d="M 60 40 Q 200 24 500 40" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.12"/>`;
  return `<g transform="translate(${f1(cx - 280 * sc)} ${f1(cy - 560 * sc)}) rotate(${f1(o.rot || 0)} ${f1(280 * sc)} ${f1(560 * sc)}) scale(${r3(sc)})">${g}</g>`;
}
const barraApp = (titulo) => `<rect x="0" y="0" width="520" height="150" fill="#FFFFFF"/><g transform="translate(34 86) scale(0.16)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + txt(104, 126, titulo, 42, UI_INK, { w: 800 }) + `<line x1="0" y1="150" x2="520" y2="150" stroke="#EDECE9" stroke-width="3"/>`;
const avatar = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r3(r / 100)})"><circle r="100" fill="#DCEBFA"/><circle cy="10" r="74" fill="${HOJE.skin}"/><path d="M -76 4 C -80 -58 -40 -78 0 -78 C 40 -78 80 -58 76 4 C 62 -30 36 -42 0 -42 C -36 -42 -62 -30 -76 4 Z" fill="${HOJE.hair}"/><circle cx="-26" cy="12" r="8" fill="${C.d1}"/><circle cx="26" cy="12" r="8" fill="${C.d1}"/><path d="M -22 42 Q 0 60 22 42" fill="none" stroke="${C.d1}" stroke-width="7" stroke-linecap="round"/></g>`;
// a tela "Meu plano" (do stories-2027-constancia): o plano de 2027, dia a dia
function telaPlano(t, t0) {
  let s = '';
  const dias = [['Day 1', 'Genesis 1-3'], ['Day 2', 'Genesis 4-6'], ['Day 3', 'Genesis 7-9'], ['Day 4', 'Genesis 10-12'], ['Day 5', 'Genesis 13-15'], ['Day 6', 'Genesis 16-18']];
  dias.forEach(([d, l], i) => {
    const p = EZ.over(prog(t, t0 + 0.25 + i * 0.1, t0 + 0.65 + i * 0.1)), y = 330 + i * 150;
    if (p <= 0) return;
    let g = `<rect x="34" y="${y}" width="452" height="130" rx="18" fill="${i === 0 ? '#EAF3FD' : UI_SURF}" ${i === 0 ? `stroke="${AZUL}" stroke-width="5"` : ''}/>`;
    g += txt(64, y + 50, d, 32, i === 0 ? AZUL : UI_MUT, { w: 700 }) + txt(64, y + 104, l, 44, UI_INK, { w: 800 });
    if (i === 0) g += `<g transform="translate(404 ${y + 58})"><rect x="-52" y="-22" width="104" height="44" rx="22" fill="${AZUL}"/>` + txt(0, 10, 'Today', 28, '#FFFFFF', { anchor: 'middle' }) + '</g>';
    s += `<g opacity="${r3(Math.min(1, p * 2))}" transform="translate(${f1((1 - p) * 90)} 0)">${g}</g>`;
  });
  s += `<rect x="0" y="0" width="520" height="312" fill="#FFFFFF"/>` + barraApp('My plan') + avatar(78, 226, 44) + txt(140, 216, 'The whole Bible in 2027', 31, UI_INK, { w: 800 }) + txt(140, 258, '365 days · 15 min a day', 28, UI_MUT, { w: 600 });
  s += `<rect x="34" y="290" width="452" height="12" rx="6" fill="${UI_SURF}"/><rect x="34" y="290" width="${f1(452 * 0.02 * E.out(prog(t, t0 + 1.0, t0 + 1.8)))}" height="12" rx="6" fill="${AZUL}"/>`;
  return s;
}
function scCelular(t) {
  const T0 = AUDIO_END + 0.2, sobe = E.out(prog(t, T0, T0 + 0.7));
  let s = `<rect x="-1200" y="-1200" width="3500" height="4400" fill="#E9DCC6"/>` + brilho(540, 760, 900, 0.5);
  s += celularGrande(540, lerp(1200, 760, sobe), 1.0, telaPlano(t, T0 + 0.3), { rot: lerp(8, -3, sobe) });
  return cena(s, 540, 820, vai(t, T0, CTA_SEARCH, 0.98, 1.08), { vig: 0.5 });
}
// cartão final dos curtos (cartaoPlano do stories-2027-constancia): logo, "Faça seu plano sob medida", os dois selos
// oficiais (App Store primeiro, com a mesma altura visível do da Google Play) e as linhas de marca no rodapé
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
    <div class="end-head" style="${up(hd)};margin-top:70px;font-size:58px">Start 2027 with a Bible plan<br>made just for you</div>
    <img class="play" src="assets/app-store-badge-en.svg" style="margin-top:70px;width:auto;height:166px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <img class="play" src="assets/google-play-badge-en.png" style="margin-top:17px;width:560px;opacity:${f1(clamp(gp) * 100) / 100};transform:scale(${f1(gp * 100) / 100})">
  </div>
  <div class="legal" style="opacity:${lg}">Apple, the Apple logo, and App Store are trademarks of Apple Inc.,<br>registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.</div></div>`;
  const abre = E.out(prog(lt, 0, 0.42));
  const svg = abre >= 1 ? `<rect width="${W}" height="${H}" fill="${C.paper}"/>` : scCelular(t0 - 0.01).svg + `<circle cx="540" cy="900" r="${f1(1250 * abre)}" fill="${C.paper}"/>`;
  return { svg, html: corpo };
}
const T_APP = CTA_SEARCH - 0.12;
const scApp = (t) => cartaoPlano(t, T_APP);
const PRELOAD = ['assets/app-store-badge-en.svg', 'assets/google-play-badge-en.png'];

// ====================================================================== linha do tempo (corte seco entre os planos)
const W12 = wtp(12, 'and') - 0.2, W16 = wtp(16, 'who') - 0.1, W21 = wtp(21, 'a', 2) - 0.2, W28 = wtp(28, 'but') - 0.12;
const W32a = wtp(32, 'but') - 0.15, W32b = wtp(32, 'out') - 0.15, W35 = wtp(35, 'arent') - 0.15, W38 = wtp(38, 'the', 2) - 0.15;
const W39 = wtp(39, 'but', 2) - 0.15, W43 = wtp(43, 'to') - 0.15, W47 = wtp(47, 'remember') - 0.15;
const S = (a, b, f, ref = null, dark = true) => ({ a, b, f, ref, cut: true, dark });
const SCENES = [
  { a: 0, b: T_MARY, f: scAbreBelem, ref: null, dark: false },
  S(T_MARY, T_ANJO, scAbreMaria, null, false),
  S(T_ANJO, at(1), scAnjoMaria, 'Luke 1:28', false),
  S(at(1), at(2), scPergunta, 'Luke 1:34', false),
  S(at(2), at(3), scIsabel, 'Luke 1:42', false),
  S(at(3), at(4), scSonhoJose, 'Matthew 1:20'),
  S(at(4), at(5), scDecreto, 'Luke 2:1', false),
  S(at(5), at(6), scEstrada, 'Luke 2:5'),
  S(at(6), at(7), scHospedaria, 'Luke 2:7'),
  S(at(7), at(8), scPastoresAnjo, 'Luke 2:11'),
  S(at(8), at(9), scMagos, 'Matthew 2:2'),
  S(at(9), at(10), scCidadePequena),
  S(at(10), at(11), scBelem),
  S(at(11), at(12), scCesar, 'Luke 2:1', false),
  S(at(12), W12, scArauto, null, false),
  S(W12, at(13), scCadaUm, 'Luke 2:3', false),
  S(at(13), at(14), scNazare, 'Luke 2:4', false),
  S(at(14), at(15), scLinhagem, null, false),
  S(at(15), at(16), scBelemDia, null, false),
  S(at(16), W16, scSaem, 'Luke 2:5', false),
  S(W16, at(17), scEsperava),
  S(at(17), at(18), scChegouTempo, 'Luke 2:6'),
  S(at(18), at(19), scManjedoura, 'Luke 2:7'),
  S(at(19), at(20), scContagem, null, false),
  S(at(20), at(21), scRoloAntigo),
  S(at(21), W21, scFome, 'Ruth 1:1', false),
  S(W21, at(22), scSaida, null, false),
  S(at(22), at(23), scNoemi, 'Ruth 1:2', false),
  S(at(23), at(24), scRute, 'Ruth 4:17', false),
  S(at(24), at(25), scSamuel, '1 Samuel 16:1', false),
  S(at(25), at(26), scVoz, null, false),
  S(at(26), at(27), scFilhos, '1 Samuel 16:10', false),
  S(at(27), at(28), scNenhum, null, false),
  S(at(28), W28, scJesse, '1 Samuel 16:11', false),
  S(W28, at(29), scOvelhas, null, false),
  S(at(29), at(30), scDavi, null, false),
  S(at(30), at(31), scUncao, '1 Samuel 16:13', false),
  S(at(31), at(32), scVirouRei, null, false),
  S(at(32), W32a, scMiqueias, 'Micah 5:2'),
  S(W32a, W32b, scMq, null, false),
  S(W32b, at(33), scDeTi),
  S(at(33), at(34), scPequena, null, false),
  S(at(34), at(35), scChama, null, false),
  S(at(35), W35, scNoite, 'Luke 2:8'),
  S(W35, at(36), scReiSacerdote),
  S(at(36), at(37), scPastores),
  S(at(37), at(38), scDeNovo),
  S(at(38), W38, scHerodes, 'Matthew 2:4'),
  S(W38, at(39), scSacerdotes, 'Matthew 2:5'),
  S(at(39), W39, scCitam),
  S(W39, at(40), scMt, null, false),
  S(at(40), at(42), scCompara, null, false),
  S(at(42), at(43), scCesarDistraido, null, false),
  S(at(43), W43, scLevou, 'Luke 2:4'),
  S(W43, at(44), scChegam),
  S(at(44), at(45), scA1),
  S(at(45), at(46), scA2),
  S(at(46), at(47), scA3, null, false),
  S(at(47), W47, scHoje, null, false),
  S(W47, at(48), scMariaEstrada),
  S(at(48), AUDIO_END + 0.2, scEndereco),
  { a: AUDIO_END + 0.2, b: T_APP, f: scCelular, ref: null, cut: true, dark: false, semCta: true },
  { a: T_APP, b: DURATION + 1, f: scApp, ref: null, end: true, cut: true },
];

// ====================================================================== efeitos sonoros: [t (narração), 'nome' de assets/sons, volume, duração se for ambiente]
// O instante vem da própria cena (a palavra ou a ação). O lado (pan) e a altura variam no som.py.
const SOM = [
  [0.05, 'luz_surge', 0.45], [at(2), 'brisa', 0.25, at(3) - at(2)], [at(3), 'grilos', 0.25, at(4) - at(3)], [at(3) + 0.1, 'luz_surge', 0.35],
  [wtp(4, 'signs') - 0.1, 'escrita', 0.4], [wtp(4, 'decree') - 0.05, 'carimbo', 0.55],
  [at(5), 'areia_passos', 0.35, at(6) - at(5)], [wtp(6, 'no') - 0.05, 'porta', 0.45], [at(7), 'ceu_abre', 0.4], [at(7), 'ovelha', 0.2],
  [at(8), 'cidade_manha', 0.18, at(9) - at(8)], [at(9), 'jardim_noite', 0.25, at(11) - at(9)],
  [at(12), 'pergaminho', 0.45], [at(12) + 0.2, 'multidao', 0.15, W12 - at(12)], [W12, 'caminhada_povo', 0.25, at(13) - W12],
  [at(13), 'malhar_trigo', 0.2, at(14) - at(13)], [at(14) + 0.3, 'pano', 0.25], [at(15), 'passaros', 0.25, at(16) - at(15)],
  [at(16), 'areia_passos', 0.3, at(17) - at(16)], [at(17), 'grilos', 0.25, at(19) - at(17)], [wtp(18, 'child'), 'pano', 0.35],
  [at(19), 'escrita', 0.35, 2.2], [at(20) + 0.1, 'pergaminho', 0.5], [at(21), 'vento_deserto', 0.25, at(22) - at(21)], [W21, 'areia_passos', 0.3, at(23) - W21],
  [at(23), 'folhas', 0.25, at(24) - at(23)], [at(24), 'passos_terra', 0.3, at(25) - at(24)], [at(25), 'luz_surge', 0.4],
  [at(26), 'passos_terra', 0.35, at(27) - at(26)], [at(28), 'passaros', 0.2, at(30) - at(28)], [W28, 'ovelha', 0.3],
  [wtp(30, 'anointed') + 0.2, 'oleo', 0.45], [wtp(31, 'king') - 0.2, 'luz_surge', 0.35],
  [at(32), 'pena', 0.4, 2.0], [W32a + 0.1, 'pergaminho', 0.3], [W32b, 'jardim_noite', 0.2, at(33) - W32b], [wtp(32, 'ruler') - 0.3, 'ceu_abre', 0.35], [seg(33), 'toque', 0.3],
  [at(35), 'grilos', 0.22, at(38) - at(35)], [at(36), 'fogo', 0.25, at(37) - at(36)], [at(36) + 0.4, 'ovelha', 0.25],
  [at(38), 'tocha', 0.2, at(39) - at(38)], [at(39) + 0.1, 'pergaminho', 0.45], [W39 + 0.1, 'pergaminho', 0.25], [wtp(41, 'by') - 0.1, 'toque', 0.3],
  [wtp(42, 'any') - 0.1, 'carimbo', 0.45], [at(43), 'areia_passos', 0.3, W43 - at(43)], [W43, 'grilos', 0.22, at(46) - W43], [at(45) + 0.2, 'ovelha', 0.22],
  [at(46), 'passaros', 0.22, at(47) - at(46)], [at(47) + 0.4, 'pano', 0.3], [W47, 'areia_passos', 0.25, at(48) - W47], [at(48), 'jardim_noite', 0.22, AUDIO_END - at(48)],
  [AUDIO_END + 0.7, 'notificacao', 0.3], [T_APP, 'toque', 0.35],
];
