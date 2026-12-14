// ====================================================================== comum.js
// Peças comuns do longo "Como vai ser o céu? A cidade que João viu" (16:9, 1920×1080), carregadas antes dos blocos de
// cenas pelo montar.cjs. Base: o comum.js de pedro-negou-jesus (mesmo traço, mesmas peças de céu, mar, selos, legenda,
// pessoa de hoje, app e cruz no monte); as peças novas deste episódio (a cidade, a nuvem, a harpa, a régua, a porta de
// pérola, a rua de ouro com o rio e a árvore da vida, João velho em Patmos, o anjo, o jardim, os querubins com a espada,
// o Lugar Santíssimo, o livro da vida) estão no fim, na seção 13. O boneco (fig), out(), kf, kf2, EZ, falar, piscar,
// tremor, ciscos, muro estão no boneco-lib.js da raiz; cam, rect, shade, rng, prog, lerp, clamp, E, f1, cloud no lib.js.
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda (Anton, duas linhas) fica em y ~868 a ~1040: rosto e mão que importam
// ficam acima de y 840. Os cenários desenham de x -600 a 2520 e y -500 a 1500, para a câmera poder afastar e tremer.
// Regras do episódio: mãos sem dedos (o boneco já faz); braço sem quebrar; todo plano com movimento de câmera; Deus não
// aparece como figura (é luz); Jesus aparece só na cruz em silhueta; nada na tela que a Bíblia não diga; texto escrito só
// no gancho, nas medidas e nos selos numerados.
//
// ÍNDICE
//  1. limites e fala: LIMITES, seg/fim/at/sub (boneco-lib), wt(i, 'palavra', d), pw(i, 'palavra', d), bocaDe, falaEntre,
//     PI, mix, mix3, suave, tinta, olhar(svg, wx, wy, z, sx, sy), brilho(x, y, r, op, id)
//  2. personagens: PEDRO, JESUS, DISC(i), POVO(i), MALCO, CRIADA, PARENTE, GUARDA(i)
//  3. céu e mar (da tempestade): HORAS, ceu, vento, marGal, ondaFrente, respingo, montanhas, praia
//  4. barco (da tempestade): BARCO, balanco, barcoGal, barquinho
//  6. selos: medalha, seloN
//  7. memória, legenda e espera: memoria, PE_LEGENDA, comLegenda, telaFinal, aguarda, SONS
//  8. figurante e multidão: figP, multidao
// 10. deste episódio: PN_DEFS, costas(o) (o boneco de costas), sil(svg, o) (silhueta com contorno de luz), luaCheia,
//     cruzMonte, fogueira, fogoPatio, brasasPeixe, chamaTocha, tocha, guardaTocha, galo, espada, muroPatio, ganchoTxt
//
// SONS: lista som de cada bloco ([instante, 'nome', volume 0 a 1] ou [t, 'nome', vol, duração] para ambiente), da
// biblioteca assets/sons/ (ver SONS) ou feitos no som.py do episódio: nome (o impacto do nome), marca, fim, passo_agua.

// ---------------------------------------------------------------------- 1. limites e fala
// bloco k = parte k do roteiro (narracao.txt); na prévia do gancho, só o bloco 1
const LIMITES = [0, ...PARTS.slice(1).map((i) => SEGS[i][0] - 0.25), AUDIO_END + 0.2];
// abertura da boca de quem fala a frase i (ou um trecho dela), medida na narração
const bocaDe = (t, i) => falar(t, seg(i), fim(i));
const falaEntre = (t, a, b) => falar(t, a, b);
// palavra exata com folga para o gesto chegar junto. Lê o início de cada palavra direto do SEGS (5º item), e não do
// wordTime do lib.js, porque o CHUNKS que ele usa só nasce no index.html depois do scenes.js: assim o wt também
// funciona na hora em que o bloco carrega (na lista som, numa constante). Sem a palavra, devolve o início da frase.
function wt(i, w, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const n = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = n(w);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo) return ts[k] + d;
  return s[0] + d;
}
// instante da palavra w na frase i, 0,04 s antes do início medido (= wordTime do lib.js, como no Pilatos)
const pw = (i, w, d = 0) => wt(i, w, d - 0.04);
// câmera: o ponto (wx, wy) do cenário vai para o centro do quadro, com zoom z e tremor (sx, sy)
const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
const PI = Math.PI;
// mistura de duas cores hex (k de 0 a 1) e de três (k de 0 a 1 passando pela do meio)
const _hx = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a, b, k) => { k = clamp(k); const A = _hx(a), B = _hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const mix3 = (c, k) => (k < 0.5 ? mix(c[0], c[1], k * 2) : mix(c[1], c[2], (k - 0.5) * 2));
// curva suave passando pelos pontos ([[x, y], ...]); fechado: true fecha o desenho (Catmull-Rom em Bézier)
function suave(p, fechado = false) {
  const n = p.length, g = (i) => p[fechado ? (i + n) % n : clamp(i, 0, n - 1)];
  let d = `M ${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (fechado ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += ` C ${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return d + (fechado ? ' Z' : '');
}
// tinge a cena inteira (multiplica as cores): noite, tempestade, entardecer. Ex.: tinta('#3A4A70', 0.6)
const tinta = (cor, op) => (op <= 0.004 ? '' : `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}" style="mix-blend-mode:multiply"/>`);

// ---------------------------------------------------------------------- 2. personagens
// Jesus: túnica clara e manto vermelho-terra (o mesmo visual dos outros longos). Sem halo.
const JESUS = { skin: '#B97A4A', hair: '#2F2622', hairType: 'wild', beard: true, beardLen: 16, robe: '#EFE6D6', cloak: '#A8483A', sash: '#C9A45A', shoe: '#5A3A22' };
const PELE = ['#A86B3C', '#E0AC69', '#8D5524', '#C68B59', '#B98256', '#D7A577'];
// Os doze, pescadores da Galileia: roupas de trabalho em tons de terra, pano na cabeça ou cabelo curto, quase todos
// de barba; dois de braço de fora (mangas arregaçadas: bare). O 0 é o mais velho (barba grisalha), bom para o close do
// "pescador experiente" (frase 26). Os nomes não aparecem no vídeo: cada índice é sempre o mesmo homem.
const DISCIPULOS = [
  { skin: '#B98256', hair: '#9C958C', browCol: '#7A746C', hairType: 'cloth', cloth: '#D8C3A0', band: '#6E5A3A', beard: true, beardLen: 24, robe: '#7E5A3E', sash: '#C9A45A', shoe: '#4A3222' },
  { skin: '#A86B3C', hair: '#241A14', hairType: 'short', beard: true, beardLen: 14, robe: '#6E7444', sash: '#8A5A33', shoe: '#4A3222', bare: true },
  { skin: '#D7A577', hair: '#2A1D16', hairType: 'wild', robe: '#9A6A44', sash: '#5A4A3A', shoe: '#5A3A22' },
  { skin: '#C68B59', hair: '#3A2A22', hairType: 'cloth', cloth: '#C9C2B0', band: '#4E5A6A', beard: true, beardLen: 10, robe: '#5A6A7A', sash: '#9C8268', shoe: '#3A2A22' },
  { skin: '#8D5524', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 4, robe: '#9A4E36', sash: '#D8C3A0', shoe: '#3A2A22' },
  { skin: '#E0AC69', hair: '#5A4636', hairType: 'cloth', cloth: '#E8DFD3', band: '#9C8268', beard: true, beardLen: 8, robe: '#8A7A5A', sash: '#5A6A4A', shoe: '#5A3A22' },
  { skin: '#B98256', hair: '#3A2A22', hairType: 'wild', beard: true, beardLen: 26, robe: '#5E4A3A', sash: '#A2653F', shoe: '#3A2A22', bare: true },
  { skin: '#C08A5C', hair: '#2F2622', hairType: 'short', robe: '#6A7A5A', sash: '#C9A45A', shoe: '#4A3222' },
  { skin: '#A86B3C', hair: '#5A4636', hairType: 'cloth', cloth: '#CDBFA6', band: '#5A3A22', beard: true, beardLen: 12, robe: '#B08A5A', sash: '#6E5A3A', shoe: '#4A3222' },
  { skin: '#8D5524', hair: '#191919', hairType: 'short', beard: true, beardLen: 16, robe: '#4E5A4A', sash: '#B89A5A', shoe: '#2A2018' },
  { skin: '#D7A577', hair: '#3A2A22', hairType: 'cloth', cloth: '#D9CEC0', band: '#8A4A3A', robe: '#8E6A5E', sash: '#E8D9B0', shoe: '#5A3A22' },
  { skin: '#E0AC69', hair: '#6A3A22', hairType: 'short', beard: true, beardLen: 10, robe: '#7A6A52', sash: '#4E5A6A', shoe: '#4A3222' },
];
const DISC = (i) => DISCIPULOS[((i % 12) + 12) % 12];
// a multidão da praia (Marcos 4:1): passe um índice (cada um sai diferente, sempre igual para o mesmo índice)
const POVO = (i) => ({ skin: PELE[(i + 5) % 6], hair: ['#2A1D16', '#5A4636', '#3A2A22', '#9C958C'][i % 4], hairType: ['cloth', 'short', 'cloth', 'short'][i % 4], cloth: ['#E8DFD3', '#C9B48E', '#D8C3A0'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], beard: i % 3 === 0, robe: ['#A88A6A', '#7E8A6A', '#8A6A5A', '#B8A07E', '#6A7A8A'][i % 5], sash: ['#7B5A3A', '#5A6A4A', '#8A4A3A'][i % 3], shoe: '#5A3A22' });

// ---------------------------------------------------------------------- 3. céu e mar
// Paleta por hora do dia. mar: [perto do horizonte, meio, perto da câmera]; morro: [longe, perto]; luz: quanto o barco
// e os objetos escurecem (1 = cor cheia).
const HORAS = {
  dia: { ceu: 'dia', mar: ['#A6D2E8', '#4C8FB8', '#235A7C'], linha: '#EEF8FF', espuma: '#FFFFFF', reflexo: '#FFF6D8', morro: ['#AFC2A2', '#7F9A70'], areia: '#E8D2A6', luz: 1 },
  tarde: { ceu: 'tarde', mar: ['#F4D2A0', '#A39098', '#3E5878'], linha: '#FFEBC8', espuma: '#FFF6E6', reflexo: '#FFE0A0', morro: ['#C9A088', '#8C6A5C'], areia: '#E4BC8C', luz: 0.93 },
  noite: { ceu: 'noite', mar: ['#4A527C', '#232B4A', '#0D1124'], linha: '#A3B4D8', espuma: '#C8D2EA', reflexo: '#F3EBD2', morro: ['#302E48', '#1F1E32'], areia: '#4A4458', luz: 0.62 },
  tempestade: { ceu: null, mar: ['#4C5C60', '#26363C', '#0C161A'], linha: '#90A4A8', espuma: '#E6EEEE', reflexo: '#DDE6F0', morro: ['#27302F', '#171E1F'], areia: '#3E3E3A', luz: 0.55 },
  aurora: { ceu: 'aurora', mar: ['#F2C6A4', '#8C8EA8', '#34506C'], linha: '#FFE8CC', espuma: '#FFF4EA', reflexo: '#FFE0B0', morro: ['#8A7090', '#5C4C6A'], areia: '#D9B896', luz: 0.86 },
};

// céu: 'dia' | 'tarde' | 'sangue' | 'noite' | 'aurora' (o mesmo do me-afastei-de-deus). Para a tempestade, ceuTempestade.
function ceu(tipo, t = 0, o = {}) {
  if (tipo === 'aurora') {
    const id = 'jdAur' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3050"/><stop offset="0.55" stop-color="#C98A7A"/><stop offset="1" stop-color="#F6D3A0"/></linearGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
    if (o.sol !== false && o.solY != null) { const sx = o.solX ?? 960, sy = o.solY; s += `<circle cx="${sx}" cy="${sy}" r="320" fill="url(#jzGlowW)" opacity="0.55"/><circle cx="${sx}" cy="${sy}" r="64" fill="#FFF2CC"/>`; }
    return s;
  }
  const id = { dia: 'jzSkyDay', tarde: 'jzSkyGold', sangue: 'jzSkyRed', noite: 'jzSkyNight' }[tipo] || 'jzSkyDay';
  let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
  if (tipo === 'noite') {
    const r = rng(o.seed || 7);
    for (let i = 0; i < 110; i++) { const x = -400 + r() * 2720, y = -300 + r() * (o.yMax || 700), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.2 + r() * 2.2)}" fill="#F3EEDC" opacity="${r3((o.estrelas ?? 1) * (0.35 + 0.55 * k * r()))}"/>`; }
    if (o.lua !== false) { const lx = o.luaX ?? 1560, ly = o.luaY ?? 150; s += `<circle cx="${lx}" cy="${ly}" r="190" fill="url(#jzGlowW)" opacity="0.35"/><circle cx="${lx}" cy="${ly}" r="54" fill="#F3EBD2"/><circle cx="${lx + 22}" cy="${ly - 12}" r="48" fill="#22223A"/>`; }
  }
  if (tipo === 'dia' && o.nuvens !== false) s += cloud(((200 + t * 12) % 2700) - 400, 150, 1.1) + cloud(((1300 + t * 8) % 2700) - 400, 90, 0.8) + cloud(((2100 + t * 10) % 2700) - 400, 230, 0.6);
  if (tipo === 'dia' && o.solY != null) s += `<circle cx="${o.solX ?? 1500}" cy="${o.solY}" r="260" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="${o.solX ?? 1500}" cy="${o.solY}" r="60" fill="#FFF8DC"/>`;
  if (tipo === 'tarde' && o.sol !== false) { const sx = o.solX ?? 1500, sy = o.solY ?? 330; s += `<circle cx="${sx}" cy="${sy}" r="360" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="${sx}" cy="${sy}" r="70" fill="#FFF6D6"/>`; }
  if (tipo === 'sangue' && o.sol !== false) { const sx = o.solX ?? 1400, sy = o.solY ?? 560; s += `<circle cx="${sx}" cy="${sy}" r="420" fill="url(#jzGlow)" opacity="0.5"/><circle cx="${sx}" cy="${sy}" r="90" fill="#FFE2A0"/>`; }
  return s;
}

// Rajadas de vento: linhas curvas e finas que atravessam o quadro (o vento que se vê). o.ang: direção (graus, 0 = para a
// direita, positivo desce); o.n (8); o.sp (px/s, 1500); o.op (0.35); o.y0, o.y1 (faixa, 0 a 900); o.cor; o.seed.
function vento(t, o = {}) {
  const r = rng(o.seed || 13), n = o.n ?? 8, sp = o.sp ?? 1500, op = o.op ?? 0.35;
  if (op <= 0.004) return '';
  let s = '';
  for (let i = 0; i < n; i++) {
    const y = (o.y0 ?? 0) + r() * ((o.y1 ?? 900) - (o.y0 ?? 0)), w = 260 + r() * 420, a = 10 + r() * 22, v = sp * (0.7 + 0.6 * r());
    const x = ((((r() * 3600 + t * v) % 3600) + 3600) % 3600) - 900, ph = r() * 6, k = 0.5 + 0.5 * Math.sin(t * 3 + ph);
    s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w * 0.25)} ${f1(-a)} ${f1(w * 0.5)} 0 t ${f1(w * 0.5)} 0 q ${f1(-w * 0.12)} ${f1(-a * 1.6)} ${f1(-w * 0.04)} ${f1(-a * 2.2)}" fill="none" stroke="${o.cor || '#FFFFFF'}" stroke-width="${f1(4 + r() * 3)}" stroke-linecap="round" opacity="${r3(op * (0.5 + 0.5 * k))}"/>`;
  }
  return `<g transform="rotate(${f1(o.ang || 0)} 960 540)">${s}</g>`;
}

// Uma fileira de onda (interna: usada por marGal e ondaFrente; d de 0 no horizonte a 1 perto da câmera). É a onda de
// Gerstner: os pontos se juntam nas cristas, que ficam agudas e tombadas para a frente (+x) com o bravo, e os vales
// ficam largos (sem a linha dobrar sobre si mesma). A: altura da crista ao vale; lam: comprimento; pt(x0) dá o ponto
// [x, y]; cristas(x0, x1) lista as cristas [x0 da crista, número dela].
function _onda(t, yk, d, bv, ox, ph, amp = 1) {
  const lam = 170 + 1150 * d, A = (4 + 250 * d) * (0.04 + 0.96 * bv) * amp, om = 0.9 + 1.4 * bv, k = (2 * PI) / lam;
  const q = (0.08 + 0.67 * bv) / k, cl = (0.35 * bv) / k, ph2 = ph * 1.7, sh = ox * (0.25 + d);
  const th = (x0) => k * (x0 + sh) - om * t + ph;
  const pt = (x0) => { const a = th(x0), c = Math.cos(a); return [x0 - q * Math.sin(a) + cl * c, yk - A * 0.5 * (c + 0.22 * Math.cos(2.3 * a + ph2))]; };
  const cristas = (x0, x1) => { const L = []; for (let m = Math.ceil(th(x0) / (2 * PI)); m <= Math.floor(th(x1) / (2 * PI)); m++) L.push([(2 * PI * m - ph + om * t) / k - sh, m]); return L; };
  return { A, lam, k, pt, cristas, yk };
}
// desenha uma fileira: corpo cheio até o pé (mais claro na crista, mais escuro no vale), o contorno e, no mar bravo,
// a espuma das cristas (de longe, um risco branco; de perto, a crista branca com a barra em gomos) e o borrifo
function _fileira(t, w, P, cor, d, bv, x0, x1, fundo, k) {
  const step = clamp(w.lam / 24, 8, 40), P_ = [];
  for (let x = x0 - 200; x <= x1 + 200; x += step) P_.push(w.pt(x));
  const lin = P_.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y)}`).join(' ');
  const id = 'jdOn' + (UID++);
  let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(w.yk - w.A * 0.6)}" x2="0" y2="${f1(w.yk + w.A * 0.6 + 30)}"><stop offset="0" stop-color="${mix(cor, P.linha, 0.1 + 0.25 * bv)}"/><stop offset="1" stop-color="${shade(cor, 0.82)}"/></linearGradient>`;
  s += `<path d="${lin} L ${x1 + 200} ${fundo} L ${x0 - 200} ${fundo} Z" fill="url(#${id})" stroke="${shade(cor, 0.62)}" stroke-width="${f1(1.5 + 3.5 * d)}" stroke-linejoin="round"/>`;
  s += `<path d="${P_.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y + 3 + 3 * d)}`).join(' ')}" fill="none" stroke="${P.linha}" stroke-width="${f1(2 + 3 * d)}" stroke-linecap="round" opacity="${r3((0.14 + 0.3 * bv) * (0.35 + 0.65 * d))}"/>`;
  const fop = clamp((bv - 0.3) / 0.35) * (0.5 + 0.5 * d);
  if (fop > 0.02 && d > 0.04) {
    const kk = 1 / w.k, bd = shade(cor, 0.7);
    w.cristas(x0 - 300, x1 + 300).forEach(([xc, m]) => {
      const rr = rng(Math.abs(m * 31 + k * 7) + 1);
      let g = '';
      if (d < 0.3) {
        // de longe: um risco de espuma deitado na crista
        const p = []; for (let i = 0; i <= 6; i++) p.push(w.pt(xc + lerp(-0.9, 0.35, i / 6) * kk));
        g += `<path d="${p.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y + 1)}`).join(' ')}" fill="none" stroke="${P.espuma}" stroke-width="${f1(2 + 9 * d)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else {
        // de perto: a crista branca, com a barra de baixo em três gomos que pingam
        const n = 15, cima = [], baixo = [], fase = rr() * 2;
        for (let i = 0; i <= n; i++) {
          const u = i / n, [x, y] = w.pt(xc + lerp(-1.05, 0.62, u) * kk);
          const esp = (w.A * 0.26 + 5) * Math.pow(Math.sin(PI * u), 0.6) * (0.5 + 0.5 * Math.abs(Math.cos(u * PI * 3 + fase)));
          cima.push([x, y - 1.5]); baixo.push([x - 3, y + Math.max(2, esp)]);
        }
        baixo.reverse();
        let dd = cima.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y)}`).join(' ');
        for (let i = 0; i < baixo.length - 1; i++) { const [ax, ay] = baixo[i], [bx, by] = baixo[i + 1]; dd += ` Q ${f1(ax)} ${f1(ay)} ${f1((ax + bx) / 2)} ${f1((ay + by) / 2)}`; }
        g += `<path d="${dd} Z" fill="${P.espuma}" stroke="${bd}" stroke-width="${f1(1.5 + 2 * d)}" stroke-linejoin="round"/>`;
        const [cx, cy] = w.pt(xc);
        g += `<path d="M ${f1(cx - kk * 0.9)} ${f1(cy + w.A * 0.42)} q ${f1(kk * 0.3)} ${f1(w.A * 0.08)} ${f1(kk * 0.6)} 0 t ${f1(kk * 0.6)} 0" fill="none" stroke="${P.espuma}" stroke-width="${f1(2 + 2.5 * d)}" stroke-linecap="round" opacity="0.4"/>`;
        for (let j = 0; j < 4; j++) { const qq = (((t * 1.2 + j * 0.25 + m * 0.21 + k * 0.13) % 1) + 1) % 1; g += `<circle cx="${f1(cx + kk * 0.2 + qq * kk * 1.6)}" cy="${f1(cy - Math.sin(qq * PI) * w.A * 0.35 - 4)}" r="${f1((2.5 + 6 * d) * (1 - qq * 0.7))}" fill="${P.espuma}" opacity="${r3(1 - qq)}"/>`; }
      }
      s += OP(fop, g);
    });
  }
  return s;
}
// O mar da Galileia, do horizonte (o.y, padrão 560) até o pé do quadro, em fileiras de onda que vão de trás para a
// frente. o.bravo: 0 = liso como espelho, 0,3 = vento, 0,6 = ondas grandes, 1 = tempestade (cristas altas de espuma e
// borrifo). o.hora: 'dia' | 'tarde' | 'noite' | 'tempestade' | 'aurora'. o.ox: deslocamento lateral (a câmera andando
// pelo mar: as fileiras da frente andam mais). o.reflexo: x da lua ou do sol, faz o rastro de luz no mar calmo (some
// com o bravo). o.estrelas: n de estrelas refletidas (mar calmo à noite). o.linhas (14), o.seed, o.fundo (1500).
function marGal(t, o = {}) {
  const P = HORAS[o.hora || 'dia'], Y = o.y ?? 560, bv = clamp(o.bravo ?? 0), ox = o.ox || 0, fundo = o.fundo ?? 1500;
  const x0 = -620, x1 = 2540, N = o.linhas || 14, r = rng(o.seed || 41);
  const id = 'jdMar' + (UID++);
  let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${Y}" x2="0" y2="1200"><stop offset="0" stop-color="${P.mar[0]}"/><stop offset="0.45" stop-color="${P.mar[1]}"/><stop offset="1" stop-color="${P.mar[2]}"/></linearGradient>`;
  s += `<rect x="${x0}" y="${Y}" width="${x1 - x0}" height="${fundo - Y + 200}" fill="url(#${id})"/>`;
  // rastro de luz (lua ou sol) no mar calmo, por cima das fileiras (some quando o mar engrossa)
  const refl = (o.reflexoOp ?? 1) * (1 - clamp(bv * 1.6));
  const rastro = () => {
    let g = `<line x1="${o.reflexo - 160}" y1="${Y + 5}" x2="${o.reflexo + 160}" y2="${Y + 5}" stroke="${P.reflexo}" stroke-width="5" stroke-linecap="round" opacity="${r3(0.6 * refl)}"/>`;
    for (let j = 0; j < 30; j++) {
      const u = j / 30, yy = Y + 6 + (1120 - Y) * Math.pow(u, 1.25), hw = (18 + 230 * u) * (0.5 + 0.5 * Math.sin(t * 2.3 + j * 1.9)), xx = o.reflexo + Math.sin(t * 1.7 + j) * 10 * (1 + bv * 3);
      g += `<line x1="${f1(xx - hw)}" y1="${f1(yy)}" x2="${f1(xx + hw)}" y2="${f1(yy)}" stroke="${P.reflexo}" stroke-width="${f1(3 + 6 * u)}" stroke-linecap="round" opacity="${r3((0.85 - 0.4 * u) * refl)}"/>`;
    }
    return g;
  };
  for (let k = 0; k < N; k++) {
    const u = (k + 1) / N, d = Math.pow(u, 1.15), yk = Y + 8 + (1320 - Y) * Math.pow(u, 1.5);
    const w = _onda(t, yk, d, bv, ox, r() * 6.28);
    s += _fileira(t, w, P, mix3(P.mar, 0.08 + 0.92 * d), d, bv, x0, x1, fundo, k);
  }
  if (o.reflexo != null && refl > 0.02) s += rastro();
  // brilhos soltos e estrelas refletidas (mar calmo)
  const cal = clamp(1 - bv / 0.55);
  if (cal > 0.02) {
    for (let i = 0; i < 46; i++) { const u = r(), yy = Y + 10 + (1080 - Y) * Math.pow(u, 1.3), wdt = 14 + 70 * u, xx = ((((r() * 3160 + t * (10 + 16 * u)) % 3160) + 3160) % 3160) - 620; s += `<line x1="${f1(xx)}" y1="${f1(yy)}" x2="${f1(xx + wdt)}" y2="${f1(yy)}" stroke="${P.linha}" stroke-width="${f1(2 + 3 * u)}" stroke-linecap="round" opacity="${r3(cal * 0.45 * (0.3 + 0.7 * Math.abs(Math.sin(t * 1.3 + i))))}"/>`; }
    for (let i = 0; i < (o.estrelas || 0); i++) { const xx = -400 + r() * 2720, yy = Y + 20 + r() * (1060 - Y); s += `<circle cx="${f1(xx + Math.sin(t + i) * 3)}" cy="${f1(yy)}" r="${f1(1.5 + r() * 2.2)}" fill="#F3EEDC" opacity="${r3(cal * (0.3 + 0.45 * Math.abs(Math.sin(t * 1.4 + i * 2.3))))}"/>`; }
  }
  return s;
}
// Onda da frente: duas fileiras perto da câmera que passam por cima do fundo do casco (e dos pés de quem está na
// água). o.y: a linha d'água (do barco, na tela); o.bravo; o.hora; o.d (0 a 1, quão perto: padrão 0.8); o.ox;
// o.altura (multiplica a altura da onda, padrão 1); o.seed; o.fundo.
function ondaFrente(t, o = {}) {
  const P = HORAS[o.hora || 'dia'], bv = clamp(o.bravo ?? 0), d = o.d ?? 0.8, r = rng(o.seed || 77), fundo = o.fundo ?? 1500;
  let s = '';
  for (let k = 0; k < 2; k++) {
    const dd = d + k * 0.12, w = _onda(t, (o.y ?? 760) + 18 + k * (40 + 60 * bv), dd, bv, o.ox || 0, r() * 6.28, (o.altura ?? 1) * (0.75 + 0.15 * k));
    s += _fileira(t, w, P, mix3(P.mar, 0.55 + 0.4 * dd), dd, bv, -620, 2540, fundo, 20 + k);
  }
  return s;
}
// Respingo: a onda bate no costado e joga água para cima, de t0 a t0 + 1 s: uma coroa de línguas de espuma que sobem
// em leque e caem, e gotas. (x, y): onde bate; o.s (tamanho, 1); o.n (gotas, 18); o.dir (-1 a 1: para que lado
// espirra, 0 = para cima); o.altura (px, 340); o.cor; o.seed; o.dur. Som: 'agua' em t0.
function respingo(t, t0, x, y, o = {}) {
  const dt = t - t0, dur = o.dur ?? 1.0;
  if (dt < 0 || dt > dur) return '';
  const k = o.s ?? 1, r = rng(o.seed || Math.round(t0 * 37)), cor = o.cor || '#E8F0F2', bd = shade(cor, 0.62), dir = o.dir || 0, alt = (o.altura ?? 340) * k, p = dt / dur;
  let s = '';
  // línguas de espuma em leque: primeiro o contorno de todas (traço grosso), depois o recheio, para o traço ficar só
  // em volta da coroa inteira
  const lp = prog(dt, 0, dur * 0.7), sob = Math.sin(Math.min(1, lp * 1.25) * PI * 0.5) * (1 - Math.pow(lp, 3));
  let formas = '';
  for (let j = 0; j < 6; j++) {
    const a = -PI / 2 + (j - 2.5) * 0.3 + dir * 0.45 + (r() - 0.5) * 0.15, L = alt * (0.45 + 0.55 * r()) * sob, wd = (26 + r() * 18) * k * (1 - lp * 0.5);
    if (L < 6) continue;
    const bx = x + (j - 2.5) * 22 * k, ex = bx + Math.cos(a) * L, ey = y + Math.sin(a) * L, nx = -Math.sin(a), ny = Math.cos(a);
    formas += `<path d="M ${f1(bx - nx * wd)} ${f1(y - ny * wd * 0.3)} Q ${f1((bx + ex) / 2 - nx * wd * 0.9)} ${f1((y + ey) / 2 - ny * wd * 0.9)} ${f1(ex)} ${f1(ey)} Q ${f1((bx + ex) / 2 + nx * wd * 0.9)} ${f1((y + ey) / 2 + ny * wd * 0.9)} ${f1(bx + nx * wd)} ${f1(y + ny * wd * 0.3)} Z"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="${f1(wd * 0.7)}"/>`;
  }
  if (formas) s += OP(1 - lp * 0.6, `<g fill="${bd}" stroke="${bd}" stroke-width="${f1(7 * k)}" stroke-linejoin="round">${formas}</g><g fill="${cor}">${formas}</g>`);
  // gotas
  for (let i = 0; i < (o.n ?? 18); i++) {
    const a = -PI / 2 + (r() - 0.5) * 1.9 + dir * 0.5, v = (520 + r() * 650) * k * (alt / (340 * k)), g = 2200 * k;
    const px = x + (r() - 0.5) * 120 * k + Math.cos(a) * v * dt, py = y + Math.sin(a) * v * dt + 0.5 * g * dt * dt;
    s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1((5 + r() * 9) * k * (1 - p * 0.6))}" fill="${cor}" opacity="${r3(1 - p)}" stroke="${bd}" stroke-width="${f1(2 * k)}"/>`;
  }
  return s;
}

// Os montes em volta do lago, no horizonte: duas cadeias (a de longe clara e sem traço, a de perto com traço de tinta e
// riscos de encosta), com vales fundos em o.vales (x; padrão [460, 1460]) por onde o vento frio desce (ventoVale).
// o.y: horizonte (a linha d'água, padrão 560); o.hora; o.alto (altura, padrão 1: ~230 px); o.seed; o.nevoa (0 a 1).
function montanhas(t, o = {}) {
  const P = HORAS[o.hora || 'dia'], Y = o.y ?? 560, al = o.alto ?? 1, vales = o.vales || [460, 1460], r = rng(o.seed || 61);
  const ph = [r() * 6, r() * 6, r() * 6, r() * 6];
  const vf = (x) => vales.reduce((m, v) => Math.min(m, 0.14 + 0.86 * E.sine(clamp(Math.abs(x - v) / 190))), 1);
  const cadeia = (h, f, phk, comVale) => { let d = `M -640 ${Y + 30}`; for (let x = -640; x <= 2560; x += 20) { const n = 0.6 + 0.22 * Math.sin(x * f + ph[phk]) + 0.12 * Math.sin(x * f * 2.3 + ph[phk + 1]) + 0.06 * Math.sin(x * f * 5.1); d += ` L ${x} ${f1(Y + 4 - h * al * n * (comVale ? vf(x) : 1))}`; } return d + ` L 2560 ${Y + 30} Z`; };
  let s = `<path d="${cadeia(150, 0.0021, 0, false)}" fill="${P.morro[0]}" stroke="${shade(P.morro[0], 0.85)}" stroke-width="3"/>`;
  s += `<rect x="-640" y="${Y - 60}" width="3200" height="70" fill="${P.morro[0]}" opacity="${r3(0.35 * (o.nevoa ?? 0.5))}"/>`;
  s += `<path d="${cadeia(230, 0.0016, 2, true)}" fill="${P.morro[1]}" ${stk(5, shade(P.morro[1], 0.55))}/>`;
  // riscos de encosta (o traço de quem desenha o morro)
  for (let i = 0; i < 22; i++) { const x = -500 + r() * 2900, h = 30 + r() * 60; s += `<path d="M ${f1(x)} ${f1(Y - h * al)} q ${f1(14 + r() * 20)} ${f1(h * 0.5 * al)} ${f1(10 + r() * 30)} ${f1(h * al)}" fill="none" stroke="${shade(P.morro[1], 0.7)}" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`; }
  return s;
}
// Praia de areia. o.lado: 'baixo' (faixa de areia de o.y até o pé, a água atrás), 'esq' ou 'dir' (a areia de um lado,
// com a beira d'água na diagonal: de (o.topo, o.yh) no horizonte até (o.base, 1500) no pé). o.hora; o.seed.
// A espuma da beira vai e volta devagar. Pedrinhas e conchas; tufos de capim no fundo.
function praia(t, o = {}) {
  const P = HORAS[o.hora || 'dia'], ar = P.areia, lado = o.lado || 'baixo', r = rng(o.seed || 83), vai = Math.sin(t * 1.4) * 10;
  let corpo, beira;
  if (lado === 'baixo') {
    const Y = o.y ?? 800, by = (x) => Y + 10 * Math.sin(x * 0.004 + 1) + 6 * Math.sin(x * 0.011);
    let d = `M -640 ${f1(by(-640))}`; for (let x = -620; x <= 2560; x += 40) d += ` L ${x} ${f1(by(x))}`;
    corpo = `${d} L 2560 1600 L -640 1600 Z`;
    let b = `M -640 ${f1(by(-640) - 6 + vai)}`; for (let x = -620; x <= 2560; x += 40) b += ` L ${x} ${f1(by(x) - 6 + vai + 4 * Math.sin(x * 0.03 + t * 2))}`;
    beira = b;
  } else {
    const yh = o.yh ?? 560, sg = lado === 'esq' ? 1 : -1, top = o.topo ?? (lado === 'esq' ? 700 : 1220), bas = o.base ?? (lado === 'esq' ? 1500 : 420);
    const bx = (y) => lerp(top, bas, (y - yh) / (1500 - yh)) + 18 * Math.sin(y * 0.012);
    const fora = lado === 'esq' ? -640 : 2560;
    let d = `M ${fora} ${yh}`; for (let y = yh; y <= 1600; y += 30) d += ` L ${f1(bx(y))} ${y}`;
    corpo = `${d} L ${fora} 1600 Z`;
    let b = `M ${f1(bx(yh) + sg * vai * 0.5)} ${yh}`; for (let y = yh + 30; y <= 1600; y += 30) b += ` L ${f1(bx(y) + sg * (vai + 4 * Math.sin(y * 0.03 + t * 2)))} ${y}`;
    beira = b;
  }
  const id = 'jdAr' + (UID++);
  let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(ar, 1.04)}"/><stop offset="1" stop-color="${shade(ar, 0.86)}"/></linearGradient>`;
  s += `<path d="${corpo}" fill="url(#${id})" ${stk(6)}/>`;
  s += `<path d="${beira}" fill="none" stroke="${shade(ar, 0.78)}" stroke-width="26" stroke-linecap="round" opacity="0.55"/>`;
  s += `<path d="${beira}" fill="none" stroke="${P.espuma}" stroke-width="9" stroke-linecap="round" opacity="0.85"/>`;
  // pedrinhas, conchas e tufos (dentro da areia)
  const clip = 'jdArC' + (UID++);
  let pe = '';
  for (let i = 0; i < 40; i++) { const x = -600 + r() * 3100, y = 560 + r() * 940, q = r(); pe += q < 0.55 ? `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(7 + r() * 12)}" ry="${f1(4 + r() * 6)}" fill="${shade(ar, 0.8)}" stroke="${shade(ar, 0.55)}" stroke-width="3"/>` : q < 0.75 ? `<path d="M ${f1(x)} ${f1(y)} q 9 -14 18 0 Z" fill="${shade(ar, 1.12)}" stroke="${shade(ar, 0.6)}" stroke-width="2.5"/>` : `<path d="M ${f1(x)} ${f1(y)} q 3 -18 -2 -30 M ${f1(x + 9)} ${f1(y)} q 2 -20 8 -32" stroke="#7E8A4A" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; }
  s += `<clipPath id="${clip}"><path d="${corpo}"/></clipPath><g clip-path="url(#${clip})">${pe}</g>`;
  return s;
}

// ---------------------------------------------------------------------- 4. barco
// Pontos do barco, em coordenadas do barco (s = 1, sem girar): origem na linha d'água, no meio do casco; a proa
// fica em +x (para a direita; flip: true vira), a popa em -x. O casco vai de x -1200 a 1200 (~8 m).
//   PISO: y dos pés de quem está de pé dentro do barco · BANCO: y do assento dos remadores · BORDA: a borda do costado
//   no meio (o casco esconde o que está abaixo dela) · DECK: o convés elevado da popa (x -1150 a -470), onde Jesus dorme
//   TRAVESSEIRO: [x, y] do topo da almofada (onde a cabeça apoia; Jesus deitado vai de x -1050 a -530) · OMBRO: o ombro
//   de Jesus deitado (onde a mão de quem o acorda pega) · POPA: de pé no piso, junto dos pés de Jesus (quem o acorda
//   fica aqui, inclinado para a popa, desenhado depois de jesusNaPopa) ·
//   MASTRO: [x, y] do pé do mastro (de pé ao lado dele: x ± 120) · MEIO, PROA: lugares de pé · LAMP: a lamparina
//   pendurada na popa · TOPO: o alto do mastro.
const BARCO = { L: 1200, PISO: -95, BANCO: -150, BORDA: -205, DECK: -262, TRAVESSEIRO: [-960, -300], OMBRO: [-871, -342], POPA: [-600, -95], MASTRO: [140, -95], MEIO: [-250, -95], PROA: [860, -105], LAMP: [-1236, -428], TOPO: [140, -1180] };
// balanço do barco no mar: bravo 0 a 1; fase muda o ritmo (cada barco com a sua). Devolve { rot (graus), dy (px) }.
function balanco(t, bravo = 0, fase = 0) {
  const b = clamp(bravo);
  return { rot: (0.8 + 10 * b) * Math.sin(t * (0.9 + 0.6 * b) + fase) + 3.5 * b * Math.sin(t * 2.3 + fase * 1.7), dy: (4 + 34 * b) * Math.sin(t * (1.1 + 0.5 * b) + fase * 1.3) };
}
// a almofada da popa (Marcos 4:38), com o topo em (x, y); k escurece (a luz da hora)
function travesseiro(x, y, s = 1, k = 1) {
  const c = shade('#A85A40', k), d = shade('#A85A40', k * 0.75);
  return G(x, y, s, `<path d="M -96 40 C -106 18 -92 2 -70 0 C -30 -4 30 -4 74 0 C 98 4 106 22 94 42 C 60 52 -60 52 -96 40 Z" fill="${c}" ${stk(5)}/>` +
    `<path d="M -66 12 Q 0 4 66 12 M -70 30 Q 0 24 70 30" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/><path d="M -80 10 Q -60 2 -36 2" fill="none" stroke="${shade('#E6A88A', k)}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`);
}
// lamparina de barro pendurada por três correntinhas num gancho em (x, y); acesa: 0 a 1 (chama e luz quente).
// A luz vem antes (para ficar por baixo), a lamparina por cima.
function lamparinaPendurada(x, y, s, t, acesa = 1) {
  const fl = 1 + Math.sin(t * 17) * 0.08 + Math.sin(t * 7.3) * 0.06, k = clamp(acesa), sw = Math.sin(t * 1.7) * 4;
  let g = `<path d="M 0 0 L ${f1(-22 + sw)} 64 M 0 0 L ${f1(sw)} 62 M 0 0 L ${f1(22 + sw)} 64" stroke="${OL}" stroke-width="3"/><circle r="6" fill="url(#jzBronze)" ${stk(3)}/>`;
  g += `<g transform="translate(${f1(sw)} 64)"><path d="M -40 0 Q -40 26 0 28 Q 36 26 52 10 L 64 8 Q 70 0 62 -4 L 40 -2 Q 20 -8 0 -6 Q -30 -6 -40 0 Z" fill="#B8784A" ${stk(4.5)}/><ellipse cx="-4" cy="-2" rx="18" ry="5" fill="#6A3A22"/>`;
  if (k > 0.05) g += `<path d="M 60 2 C 50 ${f1(-26 * fl * k)} 70 ${f1(-46 * fl * k)} 66 ${f1(-64 * fl * k)} C 82 ${f1(-40 * fl * k)} 80 -14 68 2 Z" fill="#FFB43C" ${stk(3)}/><path d="M 63 -2 C 60 ${f1(-20 * k)} 66 ${f1(-30 * k)} 65 ${f1(-40 * k)} C 72 ${f1(-28 * k)} 71 -12 66 -2 Z" fill="#FFF0B3"/>`;
  g += `</g>`;
  return OP(0.8 * k, `<circle cx="${f1(x + 60 * s)}" cy="${f1(y + 40 * s)}" r="${f1(300 * s * fl)}" fill="url(#jzGlow)"/>`) + G(x, y, s, g);
}
// O barco de pesca da Galileia (Marcos 4:36), de lado e um pouco de cima (dá para ver dentro): casco de tábuas, um
// mastro com verga e vela quadrada, remos, convés elevado na popa com a almofada. Linha d'água em (o.x, o.y).
// o: x, y, s (1 = 2.400 px de comprimento), rot (graus, o balanço; positivo afunda a proa), flip (proa para a esquerda),
//    agua (0 a 1: a água dentro, sobe até a borda; fica nivelada mesmo com o barco inclinado), vela ('enrolada' | 'cheia' |
//    'batendo' | 'rasgada'; padrão 'cheia'), rasgo (0 a 1, na 'rasgada': o tamanho do rasgo), vento (-1 a 1, para onde a
//    vela enche; padrão 1), remos (padrão true), remo (ângulo, 30), remada (fase: os remos mexem), lamparina (0 a 1, a
//    lamparina pendurada na popa acesa; sem a chave, não tem lamparina), hora (escurece com HORAS[hora].luz), luz (0 a 1,
//    substitui), travesseiro (padrão true), cor (madeira), t (vela batendo, chama).
// Devolve { tras, casco, frente, dentro(svg), pos(lx, ly) → [x, y] na tela, tudo(pessoas), rot, s, x, y }.
function barcoGal(t, o = {}) {
  const L = BARCO.L, s = o.s ?? 1, rot = o.rot || 0, fx = o.flip ? -1 : 1, X = o.x ?? 960, Y = o.y ?? 760;
  const k = o.luz ?? HORAS[o.hora || 'dia'].luz, base = o.cor || '#9A6440';
  const mad = shade(base, k), madC = shade(base, k * 1.18), madE = shade(base, k * 0.68), dentroC = shade(base, k * 0.5), linhaM = shade(base, k * 0.6);
  const lona = shade('#EEE2C6', k), lonaE = shade('#C9B48E', k);
  const hs = (u) => 200 + 70 * Math.pow(Math.abs(u) / L, 3);
  const bw = (u) => 128 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u) / (L + 10), 2.4)));
  const yk = (u) => 70 - 125 * Math.pow(Math.abs(u) / L, 2.2);
  const poli = (fn, a, b, n = 36) => { const p = []; for (let i = 0; i <= n; i++) { const u = lerp(a, b, i / n); p.push([u, fn(u)]); } return p; };
  const M = (p) => p.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y)}`).join(' ');
  const Lp = (p) => p.map(([x, y]) => `L ${f1(x)} ${f1(y)}`).join(' ');
  const perto = poli((u) => -hs(u), -L, L), longe = poli((u) => -hs(u) - bw(u), -L, L), quilha = poli(yk, L, -L);
  // ---- tras: o lado de dentro (parede de longe), bancos, mastro, vela, convés da popa e almofada
  let tr = `<path d="${M(longe)} ${Lp(perto.slice().reverse())} Z" fill="${dentroC}" ${stk(5)}/>`;
  [0.35, 0.65].forEach((f) => { tr += `<path d="${M(poli((u) => -hs(u) - bw(u) * f, -L + 60, L - 60))}" fill="none" stroke="${shade(base, k * 0.38)}" stroke-width="5"/>`; });
  for (let u = -1000; u <= 1050; u += 150) tr += `<line x1="${u}" y1="${f1(-hs(u) - bw(u) + 6)}" x2="${f1(u + 6)}" y2="${f1(-hs(u) + 10)}" stroke="${shade(base, k * 0.4)}" stroke-width="9" stroke-linecap="round"/>`;
  tr += `<path d="${M(longe)}" fill="none" stroke="${madE}" stroke-width="12" stroke-linecap="round"/><path d="${M(longe)}" fill="none" ${stk(3.5)}/>`;
  [-380, 470, 860].forEach((u) => { tr += `<path d="M ${u - 36} ${f1(-hs(u) - bw(u) * 0.92)} L ${u + 36} ${f1(-hs(u) - bw(u) * 0.92)} L ${u + 40} ${f1(-hs(u) + 14)} L ${u - 40} ${f1(-hs(u) + 14)} Z" fill="${madC}" ${stk(4)}/>`; });
  // estais (cordas do alto do mastro à proa e à popa) e escotas
  const TP = BARCO.TOPO;
  tr += `<path d="M ${TP[0]} ${TP[1]} L ${L + 66} -396 M ${TP[0]} ${TP[1]} L ${-L - 40} -500" stroke="${shade('#5A4632', k)}" stroke-width="4" fill="none"/>`;
  // mastro e vela
  const vela = o.vela || 'cheia', vt = o.vento ?? 1, tt = o.t ?? t, rg = clamp(o.rasgo ?? (vela === 'rasgada' ? 1 : 0));
  const VX0 = -330, VX1 = 610, VY0 = -1080, VY1 = -470;
  if (vela === 'enrolada') {
    tr += `<rect x="${VX0 - 10}" y="${VY0 - 4}" width="${VX1 - VX0 + 20}" height="58" rx="29" fill="${lona}" ${stk(5)}/>` + [-220, 40, 300, 520].map((u) => `<path d="M ${u} ${VY0 - 6} L ${u + 8} ${VY0 + 56}" stroke="${shade('#5A4632', k)}" stroke-width="7"/>`).join('');
  } else {
    const bate = vela === 'batendo' || vela === 'rasgada', a = bate ? 1 : 0;
    const wv = (u, f, amp) => (bate ? Math.sin(tt * 13 + u * f) * amp + Math.sin(tt * 7.1 + u * f * 0.6) * amp * 0.6 : 0);
    const bojo = vela === 'cheia' ? 70 * vt : 20 * vt;
    // borda de baixo (ondula quando bate) e lado da frente
    const baixo = []; for (let i = 0; i <= 12; i++) { const u = i / 12, x = lerp(VX1 + bojo * 0.6, VX0, u); baixo.push([x + wv(u, 9, 14) * 0.5, VY1 + Math.sin(u * PI) * (bate ? 26 : 46) + wv(u, 11, 34 * a)]); }
    const frente = []; for (let i = 0; i <= 8; i++) { const u = i / 8; frente.push([VX1 + Math.sin(u * PI) * bojo + bojo * 0.6 * u + wv(u, 7, 22), lerp(VY0 + 4, VY1, u)]); }
    const tras2 = []; for (let i = 0; i <= 8; i++) { const u = i / 8; tras2.push([VX0 + Math.sin(u * PI) * bojo * 0.4 + wv(u + 2, 8, 18), lerp(VY1, VY0 + 4, u)]); }
    const contorno = `M ${VX0} ${VY0 + 4} L ${VX1} ${VY0 + 4} ${Lp(frente)} ${Lp(baixo)} ${Lp(tras2)} Z`;
    let buraco = '';
    if (rg > 0.01) {
      const hx = 140, hy = -760, R = 60 + 230 * rg, rr = rng(19); let p = [];
      for (let i = 0; i < 14; i++) { const an = (i / 14) * 2 * PI, q = (0.55 + 0.45 * rr()) * R; p.push([hx + Math.cos(an) * q * 1.25 + wv(i / 14, 9, 10), hy + Math.sin(an) * q * 0.8]); }
      buraco = M(p) + ' Z';
    }
    const idv = 'jdVl' + (UID++);
    tr += `<clipPath id="${idv}"><path d="${contorno} ${buraco}" clip-rule="evenodd"/></clipPath>`;
    tr += `<g clip-path="url(#${idv})"><rect x="${VX0 - 100}" y="${VY0 - 50}" width="${VX1 - VX0 + 300}" height="${VY1 - VY0 + 200}" fill="${lona}"/>`;
    for (let i = 1; i < 6; i++) { const x = lerp(VX0, VX1, i / 6); tr += `<path d="M ${f1(x)} ${VY0} Q ${f1(x + bojo * 0.9 + wv(i / 6, 5, 16))} ${f1((VY0 + VY1) / 2)} ${f1(x + bojo * 0.3)} ${VY1 + 50}" fill="none" stroke="${lonaE}" stroke-width="5"/>`; }
    tr += `<rect x="${VX0 - 100}" y="${VY0 - 50}" width="${(VX1 - VX0) * 0.45}" height="${VY1 - VY0 + 200}" fill="#000" opacity="0.08"/></g>`;
    tr += `<path d="${contorno}" fill="none" ${stk(6)}/>` + (buraco ? `<path d="${buraco}" fill="none" ${stk(5)}/>` : '');
    // tiras soltas do rasgo, batendo no vento
    if (rg > 0.2) for (let j = 0; j < 4; j++) { const sx = 40 + j * 70, sy = -760 + 60 + 120 * rg, lg = 90 + 60 * rg; tr += `<path d="M ${sx} ${f1(sy)} q ${f1(30 + Math.sin(tt * 14 + j) * 30)} ${f1(lg * 0.5)} ${f1(60 + Math.sin(tt * 11 + j * 2) * 40)} ${f1(lg)} l 16 -8 q ${f1(-14 + Math.sin(tt * 12 + j) * 20)} ${f1(-lg * 0.5)} ${f1(-50)} ${f1(-lg + 8)} Z" fill="${lona}" ${stk(4)}/>`; }
    // escotas: dos cantos de baixo da vela até a borda
    tr += `<path d="M ${f1(baixo[12][0])} ${f1(baixo[12][1])} L -560 ${f1(-hs(-560))} M ${f1(baixo[0][0])} ${f1(baixo[0][1])} L 920 ${f1(-hs(920))}" stroke="${shade('#5A4632', k)}" stroke-width="4"/>`;
  }
  tr += `<line x1="${TP[0]}" y1="-120" x2="${TP[0]}" y2="${TP[1]}" stroke="${OL}" stroke-width="40" stroke-linecap="round"/><line x1="${TP[0]}" y1="-120" x2="${TP[0]}" y2="${TP[1]}" stroke="${mad}" stroke-width="26" stroke-linecap="round"/><line x1="${TP[0] + 6}" y1="-130" x2="${TP[0] + 6}" y2="${TP[1] + 20}" stroke="${madE}" stroke-width="8"/>`;
  tr += `<line x1="${VX0 - 30}" y1="${VY0}" x2="${VX1 + 30}" y2="${VY0}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${VX0 - 30}" y1="${VY0}" x2="${VX1 + 30}" y2="${VY0}" stroke="${mad}" stroke-width="17" stroke-linecap="round"/>`;
  tr += `<rect x="${TP[0] - 22}" y="${TP[1] - 30}" width="44" height="44" rx="10" fill="${madE}" ${stk(5)}/>`;
  // convés elevado da popa (Jesus dorme aqui) e a almofada
  tr += `<path d="M -470 -255 L -1150 -255 L -1118 -300 L -498 -300 Z" fill="${madC}" ${stk(5)}/>`;
  [-270, -285].forEach((y) => { tr += `<line x1="-1135" y1="${y}" x2="-484" y2="${y}" stroke="${linhaM}" stroke-width="3.5" opacity="0.7"/>`; });
  [-900, -700].forEach((u) => { tr += `<line x1="${u}" y1="-300" x2="${u - 6}" y2="-255" stroke="${linhaM}" stroke-width="3.5" opacity="0.7"/>`; });
  tr += `<path d="M -470 -255 L -1150 -255 L -1150 -232 L -470 -232 Z" fill="${mad}" ${stk(5)}/>`;
  if (o.travesseiro !== false) tr += travesseiro(BARCO.TRAVESSEIRO[0], BARCO.TRAVESSEIRO[1], 1, k);
  // ---- casco: a água de dentro, o costado de perto (tábuas), a borda, a proa e a popa, os remos
  let ca = '';
  const ag = clamp(o.agua || 0);
  if (ag > 0.01) {
    const th = fx * Math.tan((rot * PI) / 180), yw = lerp(-140, -318, ag), id = 'jdAg' + (UID++);
    let sup = []; for (let u = -470; u <= L; u += 40) sup.push([u, yw - u * th + 7 * Math.sin(u / 80 + tt * 4) + 4 * Math.sin(u / 33 - tt * 6)]);
    ca += `<clipPath id="${id}"><path d="${M(longe)} ${Lp(quilha)} Z"/></clipPath><g clip-path="url(#${id})">`;
    ca += `<path d="${M(sup)} L ${L} 120 L -470 120 Z" fill="${shade('#3E6A80', k)}" opacity="0.88"/>`;
    ca += `<path d="${M(sup)}" fill="none" stroke="${shade('#BFD8E2', k)}" stroke-width="7" opacity="0.8"/>`;
    for (let i = 0; i < 6; i++) { const u = -500 + i * 290 + Math.sin(tt * 2 + i) * 30; ca += `<path d="M ${f1(u)} ${f1(yw - u * th + 22)} q 30 -10 60 0" fill="none" stroke="${shade('#BFD8E2', k)}" stroke-width="4" opacity="0.6"/>`; }
    ca += `</g>`;
  }
  const costado = `${M(perto)} L ${L + 4} ${f1(yk(L))} ${Lp(quilha)} Z`;
  ca += `<path d="${costado}" fill="${mad}" ${stk(7)}/>`;
  const idc = 'jdCs' + (UID++);
  ca += `<clipPath id="${idc}"><path d="${costado}"/></clipPath><g clip-path="url(#${idc})">`;
  [0.3, 0.55, 0.78].forEach((f) => { ca += `<path d="${M(poli((u) => lerp(-hs(u), yk(u), f), -L, L))}" fill="none" stroke="${linhaM}" stroke-width="5"/>`; });
  ca += `<rect x="${-L - 50}" y="-40" width="${2 * L + 100}" height="200" fill="#0E1A22" opacity="0.22"/><path d="${M(poli((u) => -hs(u) + 26, -L, L))}" fill="none" stroke="${madC}" stroke-width="10" opacity="0.5"/>`;
  for (let u = -1050; u <= 1050; u += 210) ca += `<circle cx="${u}" cy="${f1(-hs(u) + 40)}" r="5" fill="${linhaM}"/>`;
  ca += `</g>`;
  ca += `<path d="${M(perto)}" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="${M(perto)}" fill="none" stroke="${madE}" stroke-width="12" stroke-linecap="round"/>`;
  // proa (roda de proa) e popa (cadaste que sobe e enrola)
  const proa = `M ${L - 6} ${f1(yk(L) + 4)} C ${L + 40} -120 ${L + 70} -280 ${L + 66} -400`, popa = `M ${-L + 6} ${f1(yk(-L) + 4)} C ${-L - 50} -180 ${-L - 70} -380 ${-L - 40} -500 Q ${-L - 20} -548 ${-L + 16} -530`;
  [proa, popa].forEach((d) => { ca += `<path d="${d}" fill="none" stroke="${OL}" stroke-width="38" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${mad}" stroke-width="24" stroke-linecap="round"/>`; });
  if (o.remos !== false) {
    [[-150, 0], [480, 1.3]].forEach(([u, fz]) => {
      const a = ((o.remo ?? 30) + (o.remada != null ? 16 * Math.sin(o.remada + fz) : 0)) * PI / 180, py = -hs(u) + 4;
      const h = [u + Math.sin(a) * 170, py - Math.cos(a) * 170], p = [u - Math.sin(a) * 600, py + Math.cos(a) * 600];
      ca += `<line x1="${f1(h[0])}" y1="${f1(h[1])}" x2="${f1(p[0])}" y2="${f1(p[1])}" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><line x1="${f1(h[0])}" y1="${f1(h[1])}" x2="${f1(p[0])}" y2="${f1(p[1])}" stroke="${madC}" stroke-width="11" stroke-linecap="round"/>`;
      ca += `<ellipse cx="${f1(p[0] + Math.sin(a) * 60)}" cy="${f1(p[1] - Math.cos(a) * 60)}" rx="22" ry="80" transform="rotate(${f1((-a * 180) / PI)} ${f1(p[0] + Math.sin(a) * 60)} ${f1(p[1] - Math.cos(a) * 60)})" fill="${madC}" ${stk(5)}/>`;
      ca += `<circle cx="${u}" cy="${f1(py)}" r="12" fill="${madE}" ${stk(4)}/>`;
    });
  }
  // ---- frente: a lamparina pendurada na popa e a luz dela
  let fr = '';
  if (o.lamparina != null && o.lamparina !== false) fr += lamparinaPendurada(BARCO.LAMP[0], BARCO.LAMP[1] - 70, 1, tt, +o.lamparina);
  const tf = `translate(${f1(X)} ${f1(Y)}) rotate(${f1(rot)}) scale(${r3(s * fx)} ${r3(s)})`;
  const W_ = (x) => (x ? `<g transform="${tf}">${x}</g>` : '');
  const cr = Math.cos((rot * PI) / 180), sr = Math.sin((rot * PI) / 180);
  const pos = (lx, ly) => [X + s * fx * lx * cr - s * ly * sr, Y + s * fx * lx * sr + s * ly * cr];
  const R = { tras: W_(tr), casco: W_(ca), frente: W_(fr), dentro: W_, pos, rot, s, x: X, y: Y };
  R.tudo = (pessoas = '') => R.tras + W_(pessoas) + R.casco + R.frente;
  return R;
}
// Barco pequeno de longe (os outros barcos, Marcos 4:36): silhueta escura com mastro e vela, e uma lamparina acesa
// na popa. Linha d'água em (x, y); ~300 px de comprimento em s = 1. o.rot (graus) ou o.bravo (0 a 1: balança sozinho);
// o.vela ('cheia' | 'enrolada' | 'batendo'); o.lamp (0 a 1, padrão 1); o.cor (silhueta, padrão '#1A1C26'); o.flip;
// o.gente (cabecinhas a bordo, padrão 3).
function barquinho(x, y, s, t, o = {}) {
  const bv = o.bravo || 0, ph = x * 0.013, cor = o.cor || '#1A1C26', aro = o.aro || shade(cor, 1.9), lamp = o.lamp ?? 1;
  const rot = o.rot ?? (1 + 11 * bv) * Math.sin(t * (1.2 + 0.4 * bv) + ph), dy = (2 + 16 * bv) * Math.sin(t * 1.1 + ph * 1.7);
  let g = '';
  for (let i = 0; i < (o.gente ?? 3); i++) g += `<circle cx="${-70 + i * 55}" cy="-74" r="17" fill="${cor}"/><rect x="${-84 + i * 55}" y="-74" width="28" height="40" rx="8" fill="${cor}"/>`;
  g += `<line x1="20" y1="-40" x2="20" y2="-300" stroke="${cor}" stroke-width="9"/>`;
  const v = o.vela || 'cheia', bt = v === 'batendo' ? Math.sin(t * 12 + ph) * 14 : 0;
  if (v === 'enrolada') g += `<rect x="-70" y="-292" width="190" height="22" rx="11" fill="${cor}"/>`;
  else g += `<path d="M -70 -286 L 120 -286 Q ${f1(150 + bt)} -200 ${f1(126 + bt)} -120 Q 30 ${f1(-100 + bt)} -60 -120 Q -50 -200 -70 -286 Z" fill="${cor}" stroke="${aro}" stroke-width="3"/>`;
  g += `<path d="M -160 -40 L 150 -40 Q 176 -60 186 -96 L 196 -96 Q 186 -14 120 10 L -110 10 Q -160 -6 -176 -70 L -164 -72 Q -164 -50 -160 -40 Z" fill="${cor}" stroke="${aro}" stroke-width="3"/>`;
  let luz = '';
  if (lamp > 0.02) { const fl = 1 + 0.12 * Math.sin(t * 15 + ph * 9); luz = `<circle cx="-150" cy="-96" r="${f1(70 * fl)}" fill="url(#jzGlow)" opacity="${r3(lamp)}"/><circle cx="-150" cy="-96" r="9" fill="#FFE2A0" opacity="${r3(lamp)}"/><line x1="-150" y1="-120" x2="-150" y2="-104" stroke="${cor}" stroke-width="3"/>`; }
  return `<g transform="translate(${f1(x)} ${f1(y + dy * s)}) rotate(${f1(rot)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)})">${g}${luz}</g>`;
}
const M_ = (p) => p.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y)}`).join(' ');
// O desenho da medalha dourada (centro em (0, 0), raio ~118): borda recortada, aro pontilhado e o texto no meio.
// É a mesma do cartão de capítulo, para os selos do pergaminho e o selo do capítulo serem a mesma coisa.
function medalha(txt, fs = 112) {
  let g = '';
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI; g += `<circle cx="${f1(Math.cos(a) * 112)}" cy="${f1(Math.sin(a) * 112)}" r="22" fill="#E8B84A" ${stk(7)}/>`; }
  g += `<circle r="114" fill="url(#jzGold)"/><circle r="92" fill="none" stroke="#8A5A1A" stroke-width="5" stroke-dasharray="6 9"/>`;
  g += `<path d="M -70 -62 Q -40 -92 0 -96" fill="none" stroke="#FFF6CF" stroke-width="9" stroke-linecap="round" opacity="0.7"/>`;
  g += `<text x="0" y="${f1(fs * 0.34)}" text-anchor="middle" font-family="Gasoek One" font-size="${fs}" fill="#3A2410">${txt}</text>`;
  return g;
}
// Selo dourado com o número n (1 a 4: as quatro respostas), centro em (x, y); s = 1 tem ~270 px de largura.
function seloN(x, y, s, n, op = 1) {
  return OP(op, G(x, y, s, medalha(String(n), 128)));
}

// ---------------------------------------------------------------------- 7. memória, legenda e espera
// Película da memória: sépia, grão, riscos, luz tremendo, moldura escura e um clarão no começo.
// inner: o svg da cena (coordenadas do quadro); t0: início da memória. Devolve { svg, html } (já é a cena inteira).
function memoria(inner, t, t0, o = {}) {
  let risc = '';
  const r = rng(Math.floor(t * 12));
  for (let i = 0; i < 4; i++) if (r() < 0.6) { const x = r() * W; risc += `<line x1="${f1(x)}" y1="0" x2="${f1(x + r() * 10 - 5)}" y2="${H}" stroke="#2A1E14" stroke-width="${f1(1.5 + r() * 2)}" opacity="${r3(0.2 + r() * 0.3)}"/>`; }
  for (let i = 0; i < 34; i++) risc += `<circle cx="${f1(r() * W)}" cy="${f1(r() * H)}" r="${f1(1.5 + r() * 3.5)}" fill="#2A1E14" opacity="${r3(0.25 + r() * 0.35)}"/>`;
  const mold = `<path fill-rule="evenodd" d="M -20 -20 L ${W + 20} -20 L ${W + 20} ${H + 20} L -20 ${H + 20} Z M 70 60 Q 70 30 100 30 L ${W - 100} 30 Q ${W - 70} 30 ${W - 70} 60 L ${W - 70} ${H - 60} Q ${W - 70} ${H - 30} ${W - 100} ${H - 30} L 100 ${H - 30} Q 70 ${H - 30} 70 ${H - 60} Z" fill="#1E150E"/>`;
  const luz = `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.05 + 0.05 * Math.sin(t * 31) * Math.sin(t * 7.3))}"/>`;
  const clarao = o.semClarao ? '' : `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.85 * clamp(1 - prog(t, t0, t0 + 0.25)))}"/>`;
  return { svg: BONECO_DEFS + `<g filter="url(#jzSepia)"><g transform="translate(${f1(Math.sin(t * 40) * 1.2)} ${f1(Math.cos(t * 33) * 1.2)})">${inner}</g></g>` + risc + luz + vig(1.5) + mold + clarao, html: '' };
}
// Legenda legível em qualquer fundo: um degradê escuro discreto no pé do quadro (sem cartão) e a legenda clara em
// todas as cenas (dark), aplicados pelo montar.cjs a todos os blocos.
const PE_LEGENDA = `<defs><linearGradient id="jzPeLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.55" stop-color="#000" stop-opacity="0.32"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient></defs><rect x="0" y="790" width="${W}" height="${H - 790}" fill="url(#jzPeLeg)"/>`;
function comLegenda(cenas) {
  // a tela final (end) não tem legenda nem a sombra dela
  return cenas.map((c) => (c.end ? c : { ...c, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: r.html || '' }; } }));
}
// Tela final com os dois selos (regra de 2026-12-10, o app na App Store desde 2026-12-09): o logo do PregaAI uma vez só,
// "Faça seu plano sob medida", "Baixar na App Store" primeiro (regra da Apple) e o da Google Play ao lado, com a mesma
// altura visível (o PNG da Google tem margem: 1,307 vezes a altura do selo da Apple), e as linhas de marca das duas no
// pé. Mesma animação do cartaoPlano() de stories-2027-constancia (vertical), deitada no 16:9.
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png'];
function selosLojas(lt, h = 124) {
  const bd = pop(lt, 0, 0.45), gp = pop(lt, 0.2, 0.45);
  const sc = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:scale(${f1(p * 100) / 100})`;
  return `<div style="display:flex;align-items:center;justify-content:center;gap:26px">` +
    `<img src="assets/app-store-badge.svg" style="height:${h}px;width:auto;${sc(bd)}">` +
    `<img src="assets/google-play-badge.png" style="height:${f1(h * 1.307)}px;width:auto;${sc(gp)}"></div>`;
}
const LEGAL_LOJAS = 'Apple, o logotipo da Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play, o logotipo do Google Play e Android são marcas da Google LLC.';
function telaFinal(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // nos curtos (layout foco) o cartão sai em pé: os selos um embaixo do outro, como o cartaoPlano() de stories-2027-constancia
  const vert = typeof FOCO !== 'undefined' && FOCO;
  const selos = vert ? `<div style="display:flex;flex-direction:column;align-items:center;gap:22px">` +
    `<img src="assets/app-store-badge.svg" style="height:150px;width:auto;opacity:${f1(clamp(pop(lt - 1.2, 0, 0.45)) * 100) / 100};transform:scale(${f1(pop(lt - 1.2, 0, 0.45) * 100) / 100})">` +
    `<img src="assets/google-play-badge.png" style="height:${f1(150 * 1.307)}px;width:auto;opacity:${f1(clamp(pop(lt - 1.2, 0.2, 0.45)) * 100) / 100};transform:scale(${f1(pop(lt - 1.2, 0.2, 0.45) * 100) / 100})"></div>` : selosLojas(lt - 1.2, 124);
  const html = `<div class="end" style="left:0;right:0;width:auto;top:${vert ? 360 : 210}px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:56px;font-size:72px">Faça seu plano sob medida</div>
    <div style="margin-top:${vert ? 80 : 64}px">${selos}</div>
  </div>
  <div class="legal" style="left:0;right:0;width:auto;opacity:${lg}">${LEGAL_LOJAS}</div>`;
  return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html };
}
// Cartão de espera (para bloco ainda sem cenas): fundo escuro com o número do bloco.
function aguarda(t, k) {
  return out(`<rect width="${W}" height="${H}" fill="#1E1418"/>` + seloN(960, 440, 1.3, k) + `<text x="960" y="760" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#EADBB8">bloco ${k}</text>`);
}
// Sons de assets/sons/ para a lista som de cada bloco ([instante, 'nome', volume 0 a 1] ou [t, 'nome', vol, duração]).
// Para esta história: trovao, chuva, vento_a, agua, whoosh2, baque, tambor, carimbo, sino_grave, riser, ceu_abre,
// brisa, passaros, multidao, pano, passos_b, pergaminho, coracao, slam, sugada, tinido_a.
const SONS = ['abertura', 'agarra', 'agua', 'arco', 'baque', 'biga', 'brasas', 'brisa', 'bufo_a', 'carimbo', 'ceu_abre', 'chicote_a', 'chuva', 'clamor',
  'comer', 'coracao', 'corrida', 'corvos', 'escrita', 'espada', 'festa', 'flecha', 'fogo', 'fogo_cai', 'folhas', 'gole', 'grilos', 'lambida',
  'moeda_cai', 'moedas', 'multidao', 'notificacao', 'oleo', 'ovelha', 'pano', 'passaros', 'passos_b', 'passos_terra', 'pedras', 'pena',
  'pergaminho', 'pincel', 'porcos', 'porta', 'potinho_a', 'projetor', 'relincho', 'riser', 'rosnado', 'sino_grave', 'slam', 'sugada', 'taca',
  'tambor', 'tinido_a', 'tocha', 'toque', 'trompa_a', 'trovao', 'vassoura', 'vento_a', 'vidro', 'whoosh2'];

// ---------------------------------------------------------------------- 8. figurante e multidão
// Figurante leve: para multidão de fundo (dezenas na tela). Pés em (x, y); ~260 px de altura em s = 1.
// o: bracos (0 a 1, levantados: acenando), olhar (-1 a 1), bob, flip, sil (cor de silhueta), boca (0 a 1)
function figP(x, y, s, c, t = 0, o = {}) {
  const b = o.bracos || 0, bob = o.bob || 0, sil = o.sil, lk = (o.olhar || 0) * 6;
  const robe = sil || c.robe, skin = sil || c.skin, hc = sil || c.hair || '#2A1D16', cl = sil || c.cloth || hc;
  let g = '';
  const braco = (sd) => { const a = (20 + b * 140) * PI / 180, ex = sd * (46 + Math.sin(a) * 60), ey = -172 + Math.cos(a) * 74; // 0 = caídos, 1 = para cima
    return `<line x1="${sd * 46}" y1="-170" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${sd * 46}" y1="-170" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${shade(robe, 0.85)}" stroke-width="18" stroke-linecap="round"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="13" fill="${skin}" ${stk(4)}/>`; };
  g += `<path d="M -50 -186 Q -50 -200 -30 -200 L 30 -200 Q 50 -200 50 -186 L 64 -12 Q 64 0 52 0 L -52 0 Q -64 0 -64 -12 Z" fill="${robe}" ${stk(5)}/>`;
  if (!sil && c.sash) g += `<rect x="-60" y="-110" width="120" height="16" fill="${c.sash}" ${stk(3)}/>`;
  g += braco(-1) + braco(1);
  const hy = -238;
  if (c.hairType === 'cloth') g += `<path d="M -50 ${hy - 4} C -56 ${hy + 30} -58 ${hy + 50} -52 ${hy + 64} L 52 ${hy + 64} C 58 ${hy + 50} 56 ${hy + 30} 50 ${hy - 4} Z" fill="${cl}" ${stk(4)}/>`;
  g += `<circle cx="0" cy="${hy}" r="46" fill="${skin}" ${stk(5)}/>`;
  if (!sil) {
    g += `<circle cx="${f1(-16 + lk)}" cy="${hy - 2}" r="5" fill="${C.d1}"/><circle cx="${f1(16 + lk)}" cy="${hy - 2}" r="5" fill="${C.d1}"/>`;
    if (c.beard) g += `<path d="M -44 ${hy + 4} C -46 ${hy + 46} -20 ${hy + 64} 0 ${hy + 66} C 20 ${hy + 64} 46 ${hy + 46} 44 ${hy + 4} C 30 ${hy + 30} 16 ${hy + 32} 0 ${hy + 32} C -16 ${hy + 32} -30 ${hy + 30} -44 ${hy + 4} Z" fill="${hc}" ${stk(3.5)}/>`;
    if (o.boca > 0.1) g += `<ellipse cx="${f1(lk * 0.4)}" cy="${hy + (c.beard ? 26 : 22)}" rx="9" ry="${f1(4 + 9 * o.boca)}" fill="#4A1A20" ${stk(3)}/>`;
    else if (!c.beard) g += `<path d="M ${-10 + lk * 0.4} ${hy + 20} q 10 5 20 0" stroke="${C.d1}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  if (c.hairType === 'cloth') g += `<path d="M -50 ${hy - 6} C -52 ${hy - 50} -26 ${hy - 56} 0 ${hy - 56} C 26 ${hy - 56} 52 ${hy - 50} 50 ${hy - 6} C 30 ${hy - 22} -30 ${hy - 22} -50 ${hy - 6} Z" fill="${cl}" ${stk(4)}/>` + (sil ? '' : `<path d="M -48 ${hy - 16} C -30 ${hy - 30} 30 ${hy - 30} 48 ${hy - 16}" stroke="${c.band || '#7B7471'}" stroke-width="7" fill="none"/>`);
  else if (c.hairType === 'wild') g += [-1, -0.5, 0, 0.5, 1].map((u) => `<circle cx="${f1(u * 40)}" cy="${f1(hy - 36 + Math.abs(u) * 14)}" r="22" fill="${hc}" ${stk(3.5)}/>`).join('');
  else g += `<path d="M -48 ${hy - 4} C -50 ${hy - 50} 50 ${hy - 50} 48 ${hy - 4} C 36 ${hy - 26} -36 ${hy - 26} -48 ${hy - 4} Z" fill="${hc}" ${stk(4)}/>`;
  return `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)})">${g}</g>`;
}
// Multidão em fileiras, do fundo para a frente. o: x0, x1, y0 (fileira do fundo), y1 (da frente), fileiras, n (por
// fileira), s0, s1 (escala no fundo e na frente), c (i) => personagem (ex.: POVO), seed, bracos (0 a 1 ou função
// (i, t)), pula (amplitude), olhar, sil e silFileiras (cor de silhueta para as fileiras do fundo), boca ((i, t) => 0 a 1)
function multidao(t, o) {
  const r = rng(o.seed || 9), fil = o.fileiras || 3, n = o.n || 8;
  let s = '';
  for (let f = 0; f < fil; f++) {
    const u = fil === 1 ? 1 : f / (fil - 1), y = lerp(o.y0, o.y1, u), sc = lerp(o.s0 || 0.5, o.s1 || 0.9, u);
    for (let j = 0; j < n; j++) {
      const i = f * 100 + j, x = lerp(o.x0, o.x1, (j + 0.5 + (r() - 0.5) * 0.6) / n), ph = r() * 6;
      const br = typeof o.bracos === 'function' ? o.bracos(i, t) : (o.bracos || 0) * (0.6 + 0.4 * Math.sin(t * 5 + ph));
      const bob = -Math.abs(Math.sin(t * 6 + ph)) * (o.pula || 0) * sc;
      s += figP(x, y + (r() - 0.5) * 12, sc, o.c(i), t, { bracos: br, bob, olhar: o.olhar ?? (r() - 0.5), flip: r() < 0.5, sil: f < (o.silFileiras || 0) ? o.sil : null, boca: o.boca ? o.boca(i, t) : 0 });
    }
  }
  return s;
}

// ---------------------------------------------------------------------- 10. deste episódio
// Pedro: pescador da Galileia, barba curta escura, cabelo curto, túnica marrom-terra e faixa escura. Sempre o mesmo.
const PEDRO = { skin: '#C68B59', hair: '#2A1D16', hairType: null, mechas: true, beard: true, beardLen: 6, robe: '#8A5634', sash: '#4A3222', shoe: '#3A2A1E', browW: 11 };
// Malco, o servo do sumo sacerdote (João 18:10), e o parente dele (João 18:26): pano na cabeça, roupa de servo
const MALCO = { skin: '#B98256', hair: '#2A1D16', hairType: 'cloth', cloth: '#CFC2A8', band: '#6A5A44', robe: '#7A7466', sash: '#5A4A3A', shoe: '#4A3222' };
const PARENTE = { skin: '#B07648', hair: '#241A14', hairType: 'cloth', cloth: '#BFB094', band: '#5A4A3A', beard: true, beardLen: 6, robe: '#6E6A5C', sash: '#4A3E30', shoe: '#3A2A1E' };
// a criada (Mateus 26:71): cabelo coberto por um véu claro
const CRIADA = { skin: '#D7A577', hair: '#2A1D16', hairType: 'cloth', cloth: '#E6DCC8', band: '#B8A47E', robe: '#8E6A5E', sash: '#C9B48E', shoe: '#5A3A22', blush: 0.3 };
const GUARDA = (i) => ({ skin: PELE[(i + 2) % 6], hair: '#241A14', hairType: 'cloth', cloth: '#5A5246', band: '#3A342E', beard: i % 2 === 0, robe: ['#5A5248', '#4E4A42', '#625A4C'][i % 3], sash: '#2E2A24', shoe: '#2A2018' });

// filtros deste episódio: silhueta escura (pnSil), contorno de luz quente do fogo (pnRimQ) e frio da lua (pnRimF), e o
// degradê do calor da fogueira (pnFogo)
const PN_DEFS = `<defs>
  <filter id="pnWhip" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="46 0"/></filter>
  <filter id="pnSil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.06  0 0 0 0 0.04  0 0 0 0 0.05  0 0 0 1 0"/></filter>
  <filter id="pnRimQ" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.66  0 0 0 0 0.32  0 0 0 1 0"/></filter>
  <filter id="pnRimF" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.58  0 0 0 0 0.64  0 0 0 0 0.8  0 0 0 1 0"/></filter>
  <radialGradient id="pnFogo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4C8" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFB040" stop-opacity="0.6"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></radialGradient>
  <radialGradient id="pnLuzQ" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FF9A3C" stop-opacity="0.55"/><stop offset="1" stop-color="#FF7A20" stop-opacity="0"/></radialGradient>
</defs>`;

// Pedro (ou qualquer personagem) DE COSTAS: o mesmo fig, com a cabeça vista por trás (cabelo cobrindo, orelhas e um
// pouco da nuca; a barba aparece só nas bordas do queixo). Braço que vai para a frente dele (para o fogo, para o peito)
// fica atrás do corpo: passe back: true nesse braço. o: as opções do fig; o.luz: [-1 a 1, força] o lado da luz quente.
function costas(o) {
  const c = o.c, F = fig({ ...o, face: {}, c: { ...c, beard: false } });
  const s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
  const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), sq = o.squash || 0, lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
  const hc = c.hair || '#2A1D16', luz = o.luz || [0, 0];
  let h = `<ellipse cx="-100" cy="8" rx="17" ry="25" fill="${c.skin}" ${stk(5.5)}/><ellipse cx="100" cy="8" rx="17" ry="25" fill="${c.skin}" ${stk(5.5)}/>`;
  if (c.hairType === 'cloth') h += `<path d="M -104 -20 C -118 40 -128 96 -116 138 L 116 138 C 128 96 118 40 104 -20 Z" fill="${c.cloth}" ${stk(6)}/>`;
  if (c.mechas) h += `<circle r="100" fill="${shade(c.skin, 0.85)}" ${stk(6.5)}/>` + cabeloCostas(hc);
  else h += `<circle r="100" fill="${c.hairType === 'cloth' ? c.cloth : hc}" ${stk(6.5)}/>`;
  if (c.mechas) {} else if (c.hairType !== 'cloth') h += `<path d="M -54 70 Q 0 104 54 70 Q 40 96 0 99 Q -40 96 -54 70 Z" fill="${shade(c.skin, 0.8)}"/>` +
    `<path d="M -60 -60 Q -20 -40 -30 20 M 10 -80 Q 40 -40 26 30 M 56 -50 Q 70 -10 60 40" fill="none" stroke="${shade(hc, 1.6)}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`;
  else h += `<path d="M -102 -34 C -70 -60 70 -60 102 -34" fill="none" stroke="${c.band || '#7B7471'}" stroke-width="13" stroke-linecap="round"/>`;
  h += `<circle r="96.5" fill="url(#jzShHead)"/>`;
  if (luz[1] > 0.01) h += `<path d="M ${f1(luz[0] * 30)} -96 A 98 98 0 0 ${luz[0] > 0 ? 1 : 0} ${f1(luz[0] * 98)} 20" fill="none" stroke="#FFB866" stroke-width="9" stroke-linecap="round" opacity="${r3(luz[1])}"/>`;
  const nuca = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})"><g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${h}</g></g></g>`;
  const R = { ...F, cabeca: nuca };
  const bk = (a) => a && a.back, fr = (a) => a && a.front;
  R.tudo = F.sombra + F.tras + F.pes + (bk(o.armL) ? F.bracoL : '') + (bk(o.armR) ? F.bracoR : '') + F.corpo +
    (!bk(o.armL) && !fr(o.armL) ? F.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? F.bracoR : '') + F.ombros + nuca + (fr(o.armL) ? F.bracoL : '') + (fr(o.armR) ? F.bracoR : '');
  return R;
}
// Silhueta: o desenho todo numa cor escura só, com um contorno de luz deslocado (dx, dy) do lado da luz. o.op: quanto
// é silhueta (0 = o desenho normal; 1 = só a silhueta); o.rim: 'pnRimQ' (fogo) ou 'pnRimF' (lua); o.dx, o.dy; o.rimOp.
function sil(g, o = {}) {
  const k = clamp(o.op ?? 1), dx = o.dx ?? -5, dy = o.dy ?? -3, rk = (o.rimOp ?? 1) * k;
  let s = '';
  if (rk > 0.01) s += OP(rk, `<g transform="translate(${f1(dx)} ${f1(dy)})"><g filter="url(#${o.rim || 'pnRimQ'})">${g}</g></g>`);
  if (k < 0.995) s += g;
  if (k > 0.005) s += OP(k, `<g filter="url(#pnSil)">${g}</g>`);
  return s;
}
// lua cheia (a Páscoa caía na lua cheia; a cena não diz nada além de noite) com o halo
const luaCheia = (x, y, r = 58, op = 1) => OP(op, `<circle cx="${x}" cy="${y}" r="${f1(r * 4)}" fill="url(#jzGlowW)" opacity="0.32"/><circle cx="${x}" cy="${y}" r="${r}" fill="#F3EBD2"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.15}" r="${f1(r * 0.22)}" fill="#E2D6B8" opacity="0.7"/><circle cx="${x + r * 0.32}" cy="${y + r * 0.3}" r="${f1(r * 0.16)}" fill="#E2D6B8" opacity="0.6"/>`);
// línguas de fogo (da jezabel-historia): base em y, largura w, altura h
const _lingua = (x, y, w, h, lean, fill) => `<path d="M ${f1(x - w)} ${f1(y)} C ${f1(x - w)} ${f1(y - h * 0.45)} ${f1(x - w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + lean)} ${f1(y - h)} C ${f1(x + w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + w)} ${f1(y - h * 0.45)} ${f1(x + w)} ${f1(y)} Q ${f1(x)} ${f1(y + w * 0.3)} ${f1(x - w)} ${f1(y)} Z" fill="${fill}"/>`;
// centelhas que sobem da fogueira
const centelhas = (cx, base, t, n, seed, w, alt = 600, op = 1) => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const off = r(), sp = 0.35 + r() * 0.4, sx = (r() - 0.5) * w, ph = (t * sp + off) % 1; g += `<circle cx="${f1(cx + sx + Math.sin(t * 3 + i) * 22 + ph * 60 * (r() - 0.3))}" cy="${f1(base - ph * alt)}" r="${f1(2.5 + r() * 4)}" fill="${i % 3 ? '#FFC04A' : '#FFF0B3'}" opacity="${r3((1 - ph) * op)}"/>`; } return g; };
// Fogueira do pátio (João 18:18; Lucas 22:55 "no meio do pátio"): roda de pedras, lenha cruzada, o fogo e as centelhas.
// (x, y): o chão no meio da fogueira; s: escala (s = 1: ~300 px de largura); o.forca (0 a 2: o fogo maior ou menor);
// o.luz (0 a 1: o calor no chão em volta). Desenhe o calor (luzFogo) antes das pessoas e a fogueira depois delas, se
// ela estiver na frente.
function fogoPatio(x, y, s, t, o = {}) {
  const f = o.forca ?? 1;
  let g = `<ellipse cx="${x}" cy="${y}" rx="${f1(170 * s)}" ry="${f1(40 * s)}" fill="#1E1612" ${stk(5 * s)}/>`;
  const R = rng(5);
  for (let i = 0; i < 11; i++) { const a = (i / 11) * 2 * PI, px = x + Math.cos(a) * 160 * s, py = y + Math.sin(a) * 36 * s; if (Math.sin(a) < -0.2) g += `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1((26 + R() * 10) * s)}" ry="${f1(17 * s)}" fill="#5A524C" ${stk(4 * s)}/>`; }
  // lenha: duas toras de trás (antes do fogo) e duas da frente (depois), com a ponta acesa para dentro
  g += tora(x - 150 * s, y - 30 * s, x - 10 * s, y - 40 * s, 30 * s, t, 1) + tora(x + 150 * s, y - 28 * s, x + 10 * s, y - 42 * s, 30 * s, t, 2);
  g += `<ellipse cx="${x}" cy="${f1(y - 14 * s)}" rx="${f1(110 * s)}" ry="${f1(26 * s)}" fill="#FF7A2A" opacity="${r3(0.55 + 0.2 * Math.sin(t * 6))}"/>`;
  g += fogueira(x, y - 14 * s, 230 * s * (0.8 + 0.2 * f), 260 * s * f, t, o.seed || 7, { n: 6, halo: 1.1 * (0.7 + 0.3 * f) });
  g += tora(x - 140 * s, y + 10 * s, x - 20 * s, y - 16 * s, 34 * s, t, 3) + tora(x + 140 * s, y + 12 * s, x + 24 * s, y - 14 * s, 34 * s, t, 4);
  for (let i = 0; i < 11; i++) { const a = (i / 11) * 2 * PI, px = x + Math.cos(a) * 160 * s, py = y + Math.sin(a) * 36 * s; if (Math.sin(a) >= -0.2) g += `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1((28 + R() * 10) * s)}" ry="${f1(19 * s)}" fill="#6A625A" ${stk(4 * s)}/><path d="M ${f1(px - 14 * s)} ${f1(py - 10 * s)} q ${f1(14 * s)} ${f1(-8 * s)} ${f1(26 * s)} 0" fill="none" stroke="#FFB060" stroke-width="${f1(4 * s)}" stroke-linecap="round" opacity="0.6"/>`; }
  g += centelhas(x, y - 120 * s, t, 16, 31, 180 * s, 520 * s * f, Math.min(1, f));
  return g;
}
// o calor da fogueira no chão e nas paredes (desenhe antes das pessoas)
const luzFogo = (x, y, r, t, op = 1) => brilho(x, y, r * (1 + 0.04 * Math.sin(t * 11) + 0.03 * Math.sin(t * 17)), op * (0.9 + 0.1 * Math.sin(t * 13)), 'pnLuzQ');
// Brasas com peixe em cima e pão ao lado (João 21:9): fogo baixo, dois peixes sobre uma grelha de gravetos.
function brasasPeixe(x, y, s, t) {
  let g = brilho(x, y - 30 * s, 260 * s, 0.6, 'pnFogo') + `<ellipse cx="${x}" cy="${f1(y + 4 * s)}" rx="${f1(130 * s)}" ry="${f1(26 * s)}" fill="#3A2A20" ${stk(4 * s)}/>`;
  for (let k = 0; k < 9; k++) g += `<circle cx="${f1(x + (k - 4) * 26 * s)}" cy="${f1(y - 6 * s + Math.sin(k * 2.3) * 6 * s)}" r="${f1(15 * s)}" fill="${k % 3 ? '#E2541E' : '#FFB43C'}" opacity="${r3(0.75 + 0.25 * Math.sin(t * 6 + k))}"/>`;
  g += fogueira(x, y - 8 * s, 200 * s, 70 * s, t, 13, { n: 6, semHalo: true });
  g += `<path d="M ${f1(x - 140 * s)} ${f1(y - 56 * s)} L ${f1(x + 140 * s)} ${f1(y - 56 * s)} M ${f1(x - 128 * s)} ${f1(y - 40 * s)} L ${f1(x - 128 * s)} ${f1(y)} M ${f1(x + 128 * s)} ${f1(y - 40 * s)} L ${f1(x + 128 * s)} ${f1(y)}" stroke="#5A3A22" stroke-width="${f1(10 * s)}" stroke-linecap="round"/>`;
  g += peixe(x - 60 * s, y - 72 * s, 1.25 * s, 0, '#C9A27C') + peixe(x + 64 * s, y - 70 * s, 1.25 * s, 0, '#B98E66');
  g += paes(x + 230 * s, y - 4 * s, 0.9 * s, 3);
  return g;
}
// chama de tocha (em qualquer escala) e a tocha num cabo; (x, y): a ponta do cabo
const chamaTocha = (x, y, t, k = 1) => `<path d="M ${f1(x)} ${f1(y)} C ${f1(x - 30 * k)} ${f1(y - 34 * k)} ${f1(x - 4 * k)} ${f1(y - 70 * k)} ${f1(x + Math.sin(t * 9) * 6 * k)} ${f1(y - (110 + Math.sin(t * 15) * 10) * k)} C ${f1(x + 24 * k)} ${f1(y - 60 * k)} ${f1(x + 32 * k)} ${f1(y - 30 * k)} ${f1(x)} ${f1(y)} Z" fill="#FFB43C" ${stk(5 * k)}/><path d="M ${f1(x)} ${f1(y - 6 * k)} C ${f1(x - 12 * k)} ${f1(y - 26 * k)} ${f1(x)} ${f1(y - 46 * k)} ${f1(x + 2 * k)} ${f1(y - 64 * k)} C ${f1(x + 12 * k)} ${f1(y - 42 * k)} ${f1(x + 12 * k)} ${f1(y - 24 * k)} ${f1(x)} ${f1(y - 6 * k)} Z" fill="#FFF0B3"/>`;
const tocha = (x, y, t, k = 1, h = 150) => brilho(x, y - 50 * k, 240 * k, 0.75, 'pnFogo') + `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - 6 * k)}" y2="${f1(y + h * k)}" stroke="${OL}" stroke-width="${f1(16 * k)}" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - 6 * k)}" y2="${f1(y + h * k)}" stroke="#6B4426" stroke-width="${f1(8 * k)}" stroke-linecap="round"/>` + chamaTocha(x, y, t, k);
// guarda de longe, em silhueta, com a tocha erguida (figP, a mão em (x + 106·s, y - 172·s) com bracos = 0.5)
function guardaTocha(x, y, s, t, i, o = {}) {
  const sil_ = o.sil || '#120E12';
  return figP(x, y, s, GUARDA(i), t, { bracos: 0.5, sil: sil_, flip: !!o.flip }) + tocha(x + (o.flip ? -106 : 106) * s, y - 190 * s, t + i, s * 1.6, 70);
}
// a espada curta na mão (prop do braço: arm(..., { prop: espada(...) })): a lâmina segue o ângulo ang (graus) dado,
// ou o do antebraço (ang null). Sem sangue.
const espada = (ang = null, brilho_ = 0) => (x, y, fa) => {
  const a = ang == null ? fa : (ang * PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const p0 = [x - dx * 26, y - dy * 26], p1 = [x + dx * 36, y + dy * 36], p2 = [x + dx * 250, y + dy * 250];
  let g = `<path d="M ${f1(p1[0] + nx * 13)} ${f1(p1[1] + ny * 13)} L ${f1(p2[0] - dx * 20 + nx * 8)} ${f1(p2[1] - dy * 20 + ny * 8)} L ${f1(p2[0])} ${f1(p2[1])} L ${f1(p2[0] - dx * 20 - nx * 8)} ${f1(p2[1] - dy * 20 - ny * 8)} L ${f1(p1[0] - nx * 13)} ${f1(p1[1] - ny * 13)} Z" fill="#C9CCD2" ${stk(5)}/>`;
  g += `<line x1="${f1(p1[0] + dx * 10)}" y1="${f1(p1[1] + dy * 10)}" x2="${f1(p2[0] - dx * 30)}" y2="${f1(p2[1] - dy * 30)}" stroke="#F4F6FA" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`;
  g += `<line x1="${f1(p1[0] + nx * 30)}" y1="${f1(p1[1] + ny * 30)}" x2="${f1(p1[0] - nx * 30)}" y2="${f1(p1[1] - ny * 30)}" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><line x1="${f1(p1[0] + nx * 30)}" y1="${f1(p1[1] + ny * 30)}" x2="${f1(p1[0] - nx * 30)}" y2="${f1(p1[1] - ny * 30)}" stroke="#8A6A3A" stroke-width="8" stroke-linecap="round"/>`;
  g += `<line x1="${f1(p0[0])}" y1="${f1(p0[1])}" x2="${f1(p1[0])}" y2="${f1(p1[1])}" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><line x1="${f1(p0[0])}" y1="${f1(p0[1])}" x2="${f1(p1[0])}" y2="${f1(p1[1])}" stroke="#5A3A22" stroke-width="9" stroke-linecap="round"/>`;
  if (brilho_ > 0.02) g += `<path d="M ${f1(p2[0] - dx * 60)} ${f1(p2[1] - dy * 60 - 28)} l 7 22 l 22 7 l -22 7 l -7 22 l -7 -22 l -22 -7 l 22 -7 Z" fill="#FFFFFF" opacity="${r3(brilho_)}"/>`;
  return g;
};
// O pátio do sumo sacerdote à noite: o muro de pedra baixo (o céu, o monte e a cruz aparecem por cima), o chão de terra
// batida e uma porta escura. o.y: o pé do muro (padrão 640); o.topo: o alto do muro (padrão 430); o.luz (0 a 1: o fogo
// esquentando o muro); o.fx: x da fogueira (o calor no muro); o.porta: x da porta (null = sem porta).
function muroPatio(t, o = {}) {
  const y = o.y ?? 640, tp = o.topo ?? 430, fx = o.fx ?? 960, luz = o.luz ?? 1;
  let s = muro(-700, tp, 2620, y + 4, { base: '#2C2730', line: '#18141A' }, 17, 64);
  s += `<path d="M -700 ${tp} L 2620 ${tp}" ${stk(7, '#141016')}/><rect x="-700" y="${tp - 16}" width="3320" height="18" fill="#3A343C" ${stk(5, '#141016')}/>`;
  if (o.porta != null) s += `<path d="M ${o.porta - 90} ${y} L ${o.porta - 90} ${tp + 50} Q ${o.porta} ${tp - 10} ${o.porta + 90} ${tp + 50} L ${o.porta + 90} ${y} Z" fill="#0E0B0E" ${stk(6, '#141016')}/>`;
  s += brilho(fx, y - 120, 900, 0.5 * luz, 'pnLuzQ');
  const id = 'pnChao' + (UID++);
  s += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2E2A"/><stop offset="1" stop-color="#1C1614"/></linearGradient><rect x="-700" y="${y}" width="3320" height="1200" fill="url(#${id})"/><path d="M -700 ${y} L 2620 ${y}" ${stk(5, '#141016')}/>`;
  const R = rng(91);
  for (let i = 0; i < 30; i++) { const px = -600 + R() * 3000, py = y + 30 + R() * 700; s += `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(10 + R() * 18)}" ry="${f1(4 + R() * 6)}" fill="#2A221E" opacity="0.8"/>`; }
  return s;
}
// Texto do gancho no 1º quadro, no padrão do Pilatos (aprovado: "ficou TOP"): duas linhas em Anton, a de cima branca e a
// de baixo maior e dourada, borda preta grossa, sombra dura e a faixa escura atrás; fica até o fim da 1ª frase e sobe ao
// sair. Pulsa quando a voz diz o verbo ('negando').
function ganchoTxt(t, txt, pulso = pw(0, 'céu'), ate = fim(1)) {
  // no curto recortado (layout foco) o texto do 1º quadro vem do corte.json; o do longo, deitado, sairia cortado
  if (typeof FOCO !== 'undefined' && FOCO) return '';
  const sai = prog(t, ate + 0.05, ate + 0.35), op = 1 - sai;
  if (op <= 0) return '';
  const [l1, l2] = txt.split('|');
  const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, pulso - 0.05, pulso + 0.3)));
  const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt_) =>
    `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt_}</text>`;
  return `<defs><linearGradient id="pnOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
    `<linearGradient id="pnTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
    `<rect width="${W}" height="430" fill="url(#pnTopo)" opacity="${r3(op)}"/>` +
    `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
    `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 86, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#pnOuro)', l2)}</g></g>`;
}

// ====================================================================== 11. peças da 2ª rodada (cruz, galo, fogo, Pedro)
// curva suave (Catmull-Rom em Bézier) por uma lista de pontos; fechada ou aberta
function curva(P, fechada = true) {
  const n = P.length, g = (i) => P[fechada ? (i + n) % n : clamp(i, 0, n - 1)];
  let d = `M ${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 0; i < (fechada ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C ${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (fechada ? ' Z' : '');
}
// câmera com paralaxe: o fundo (céu, lua, monte, cruz) anda e aproxima menos que a frente (d = quanto o fundo acompanha)
function V2(fundo, frente, cx, cy, z, sx = 0, sy = 0, d = 0.45) {
  return olhar(fundo, 960 + (cx - 960) * d, 540 + (cy - 540) * d, 1 + (z - 1) * d, sx * d, sy * d) + olhar(frente, cx, cy, z, sx, sy);
}
// o calor do fogo num rosto ou num corpo (desenhe depois do personagem)
const calor = (x, y, r, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen">${brilho(x, y, r, op, 'pnLuzQ')}</g>` : '');
// respiração: o peito sobe e desce (use em squash e bob)
const resp = (t, ph = 0, k = 1) => Math.sin(t * 1.7 + ph) * k;

// ---------------------------------------------------------------- a cruz
// A cruz de madeira (com volume: o lado da lua mais claro, veios, as bordas em tinta), pé em (0, 0), 430 de altura.
// lado: de onde vem a luz fria (-1 esquerda, 1 direita).
function cruzMadeira(lado = -1, rim = 0.8) {
  const post = `M -19 4 L -17 -428 L 17 -432 L 19 4 Z`, trave = `M -150 -312 L 150 -318 L 151 -284 L -149 -280 Z`;
  let g = '';
  // contorno de luz fria (rim), do lado da lua
  if (rim > 0.01) g += `<g transform="translate(${f1(lado * 6)} -5)" opacity="${r3(rim)}"><path d="${post}" fill="#C8D4F2"/><path d="${trave}" fill="#C8D4F2"/></g>`;
  g += `<path d="${post}" fill="#2E2220" ${stk(6, '#0A080C')}/><path d="${trave}" fill="#2E2220" ${stk(6, '#0A080C')}/>`;
  // o lado claro (luar na madeira) e a sombra embaixo da trave
  g += `<path d="M ${lado * 17} -428 L ${lado * 8} -428 L ${lado * 9} 2 L ${lado * 18} 2 Z" fill="#6A5A66" opacity="0.75"/>`;
  g += `<path d="M -149 -312 L 150 -318 L 150 -306 L -149 -300 Z" fill="#6A5A66" opacity="0.7"/><path d="M -17 -282 L 17 -284 L 17 -262 L -17 -260 Z" fill="#0A080C" opacity="0.55"/>`;
  // veios e o encaixe
  g += `<path d="M -4 -410 q 3 60 -1 120 M 5 -250 q -3 90 2 200 M -120 -297 q 50 -4 100 -3 M 40 -300 q 50 -3 96 -6" fill="none" stroke="#4A3A3A" stroke-width="3.5" stroke-linecap="round"/>`;
  return g;
}
// O monte com a cruz no alto. x, y: o pé da cruz no topo; s: escala (s = 1: cruz com 430 px); o.rim (0 a 1): luz fria
// da lua; o.brilho (0 a 1): um leve brilho em volta da cruz (revelação e fim); o.lado da lua.
function cruzMonte(x, y, s, o = {}) {
  const cor = o.cor || '#1D1B2C', rim = o.rim ?? 0.8, lado = o.lado ?? -1;
  const topo = `M ${f1(x - 1500 * s)} ${f1(y + 460 * s)} C ${f1(x - 900 * s)} ${f1(y + 120 * s)} ${f1(x - 300 * s)} ${f1(y + 4 * s)} ${f1(x)} ${f1(y)} C ${f1(x + 320 * s)} ${f1(y + 6 * s)} ${f1(x + 900 * s)} ${f1(y + 150 * s)} ${f1(x + 1500 * s)} ${f1(y + 460 * s)}`;
  let g = '';
  if ((o.brilho || 0) > 0.01) g += brilho(x, y - 230 * s, 420 * s, 0.28 * o.brilho, 'jzGlowW');
  g += G(x, y + 4 * s, s, cruzMadeira(lado, rim));
  g += `<path d="${topo} L ${f1(x + 1500 * s)} ${f1(y + 1400)} L ${f1(x - 1500 * s)} ${f1(y + 1400)} Z" fill="${cor}"/>`;
  g += `<path d="${topo}" fill="none" stroke="#5E6890" stroke-width="${f1(Math.max(3, 7 * s))}" stroke-linecap="round" opacity="${r3(0.85 * rim)}"/>`;
  // a pedra e a terra no pé da cruz
  g += `<path d="M ${f1(x - 60 * s)} ${f1(y + 8 * s)} Q ${f1(x)} ${f1(y - 22 * s)} ${f1(x + 64 * s)} ${f1(y + 10 * s)} Z" fill="#221E2C"/>`;
  return g;
}
// Céu da noite com a lua logo atrás da cruz (não é halo: é a lua no céu, e a trave corta o disco), o monte e a cruz.
// o.cx, o.cy: o pé da cruz; o.cs: escala; o.brilho; o.luaR.
function noiteCruz(t, o = {}) {
  const cx = o.cx ?? 620, cy = o.cy ?? 300, cs = o.cs ?? 0.42, lado = o.lado ?? -1;
  let s = ceu('noite', t, { lua: false, estrelas: 0.8, yMax: 520 });
  const lx = cx + lado * 70 * cs, ly = cy - 350 * cs, lr = o.luaR ?? 125 * cs;
  s += `<circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(lr * 5.5)}" fill="url(#jzGlowW)" opacity="0.22"/>` + luaCheia(lx, ly, lr);
  s += cruzMonte(cx, cy, cs, { rim: o.rim ?? 0.85, brilho: o.brilho || 0, lado });
  return s;
}

// ---------------------------------------------------------------- o galo
// Galo de lado, olhando para a direita, no traço de tinta: crista e barbela vermelhas, cauda escura com brilho
// verde-azulado, peito cor de ferrugem, pescoço dourado, bico e pernas amarelas. Pés em (x, y); s = 1: ~190 px de altura.
// o.canta: o instante em que ele canta (estica o pescoço, abre o bico, 3 arcos de som); o.flip; o.t0 fase.
function galo(x, y, s, t = 0, o = {}) {
  const fl = o.flip ? -1 : 1, tc = o.canta, ph = o.ph || 0;
  // o canto: prepara (0 a 0,22 s), estica e canta (até 1,25 s), volta (até 1,6 s); quatro sílabas no bico
  let est = 0, bico = 0, prep = 0, cant = 0;
  if (tc != null) {
    prep = Math.sin(PI * prog(t, tc - 0.3, tc + 0.02));
    est = E.out(prog(t, tc - 0.05, tc + 0.2)) * (1 - E.inOut(prog(t, tc + 1.25, tc + 1.6)));
    cant = prog(t, tc + 0.05, tc + 1.25) > 0 && prog(t, tc + 0.05, tc + 1.25) < 1 ? 1 : 0;
    const u = prog(t, tc + 0.05, tc + 1.25);
    const sil_ = u < 0.55 ? Math.abs(Math.sin(u / 0.55 * 3 * PI)) : 1 - 0.3 * Math.abs(Math.sin((u - 0.55) * 9));
    bico = cant ? 0.35 + 0.65 * sil_ : 0;
  }
  const bicada = tc == null || t < tc - 0.5 || t > tc + 1.8 ? Math.max(0, Math.sin(t * 1.3 + ph) - 0.85) * 6 : 0;   // de vez em quando abaixa a cabeça
  const pisc = piscar(t, 3 + ph);
  // cabeça (centro) e o ângulo dela
  const hx = 70 + 22 * est - 10 * prep, hy = -160 - 52 * est + 16 * prep + bicada * 6, ang = -26 * est + 6 * prep + bicada * 4;
  const corpoRot = -9 * est + 4 * prep;
  // cauda
  const sw = Math.sin(t * 2.3 + ph) * 4 + 7 * est;
  let cauda = '';
  [[-0.9, 1.0], [-0.55, 0.92], [-0.2, 0.84], [0.15, 0.72], [0.45, 0.6]].forEach(([a, k], i) => {
    const r0 = 120 * k, ex = -40 - Math.cos(a + 1.2) * r0, ey = -100 - Math.sin(a + 1.2) * r0 * 1.1;
    const d = `M -30 -100 C ${f1(-50 - 20 * k)} ${f1(-150 - 50 * k)} ${f1(ex - 30)} ${f1(ey - 40)} ${f1(ex)} ${f1(ey + 10)} C ${f1(ex + 6)} ${f1(ey - 22)} ${f1(-44 - 6 * k)} ${f1(-150 - 30 * k)} -16 -100 Z`;
    cauda += `<g transform="rotate(${f1(sw * (0.6 + i * 0.12))} -30 -100)"><path d="${d}" fill="${i % 2 ? '#1A1E2C' : '#222436'}" ${stk(5)}/><path d="M -30 -104 C ${f1(-48 - 18 * k)} ${f1(-146 - 46 * k)} ${f1(ex - 22)} ${f1(ey - 30)} ${f1(ex + 2)} ${f1(ey + 4)}" fill="none" stroke="#2E8C8E" stroke-width="5" stroke-linecap="round" opacity="0.75"/></g>`;
  });
  // pernas
  const pernas = [[-4, 0], [22, 2]].map(([px]) => `<path d="M ${px} -52 L ${px + 2} -6 M ${px + 2} -4 l 20 4 M ${px + 2} -4 l -14 4 M ${px + 2} -4 l 6 6" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M ${px} -52 L ${px + 2} -6 M ${px + 2} -4 l 20 4 M ${px + 2} -4 l -14 4 M ${px + 2} -4 l 6 6" fill="none" stroke="#E8B030" stroke-width="6" stroke-linecap="round"/>`).join('');
  // corpo, peito e asa
  const corpo = `<path d="M -40 -96 C -46 -140 0 -150 40 -136 C 76 -124 90 -92 72 -66 C 54 -40 -10 -40 -32 -60 C -42 -70 -42 -84 -40 -96 Z" fill="#8A3A1E" ${stk(6)}/>` +
    `<path d="M 40 -136 C 76 -124 90 -92 72 -66 C 60 -50 40 -46 28 -50 C 46 -70 50 -104 40 -136 Z" fill="#B85A2A"/>` +
    `<path d="M -26 -112 C 0 -124 34 -116 44 -96 C 36 -76 4 -70 -20 -78 C -34 -86 -36 -104 -26 -112 Z" fill="#5E2A18" ${stk(4.5)}/>` +
    `<path d="M -16 -100 q 14 -4 28 0 M -12 -88 q 14 -4 30 0" fill="none" stroke="#2E7A7A" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`;
  // pescoço (penas douradas) até a cabeça
  const pesc = `<path d="M 26 -128 C 34 -144 ${f1(hx - 30)} ${f1(hy + 2)} ${f1(hx - 10)} ${f1(hy - 10)} L ${f1(hx + 14)} ${f1(hy + 8)} C ${f1(hx + 4)} ${f1(hy + 40)} 74 -112 70 -84 C 54 -96 36 -108 26 -128 Z" fill="#E08A2E" ${stk(5.5)}/>` +
    `<path d="M ${f1(hx - 14)} ${f1(hy + 14)} q -6 18 -2 34 M ${f1(hx - 2)} ${f1(hy + 18)} q -4 22 0 40 M ${f1(hx + 8)} ${f1(hy + 20)} q -2 20 4 36" fill="none" stroke="#B0601E" stroke-width="4" stroke-linecap="round"/>`;
  // a cabeça: crista, barbela, bico (abre), olho (pisca)
  const ab = 14 * bico;
  const cab = `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(ang)})">` +
    `<path d="M -16 -16 C -14 -34 -6 -38 0 -28 C 2 -44 12 -46 16 -32 C 20 -46 32 -44 30 -28 C 40 -36 46 -26 36 -16 Z" fill="#D8322A" ${stk(5)}/>` +
    `<path d="M 22 ${f1(4 + ab * 0.5)} C 18 ${f1(22 + ab * 0.5)} 30 ${f1(34 + ab * 0.5)} 34 ${f1(18 + ab * 0.5)} C 34 ${f1(10 + ab * 0.5)} 28 ${f1(4 + ab * 0.5)} 22 ${f1(4 + ab * 0.5)} Z" fill="#C82A24" ${stk(4.5)}/>` +
    `<path d="M 30 -6 L ${f1(58)} ${f1(-2 - ab * 0.5)} L 30 4 Z" fill="#F2B530" ${stk(4)}/><path d="M 30 4 L ${f1(54)} ${f1(6 + ab)} L 28 10 Z" fill="#E0A020" ${stk(4)}/>` +
    `<circle r="24" fill="#E8942E" ${stk(5.5)}/><path d="M 6 -14 C 26 -16 34 -2 30 12 C 20 18 8 14 4 4 Z" fill="#D8463A"/>` +
    `<ellipse cx="16" cy="-4" rx="5.5" ry="${f1(Math.max(1, 5.5 * (1 - pisc)))}" fill="#FFB020" ${stk(2.5)}/>` + (pisc < 0.5 ? `<circle cx="17" cy="-4" r="2.6" fill="${C.d1}"/>` : '') + `</g>`;
  // os arcos de som
  let arcos = '';
  if (cant) for (let k = 0; k < 3; k++) {
    const u = ((t - tc) * 2.2 + k / 3) % 1, r = 30 + 70 * u, a0 = ((ang - 18) * PI) / 180, bx = hx + Math.cos(a0) * 60, by = hy + Math.sin(a0) * 60;
    arcos += `<path d="M ${f1(bx + Math.cos(a0 - 0.6) * r)} ${f1(by + Math.sin(a0 - 0.6) * r)} A ${f1(r)} ${f1(r)} 0 0 1 ${f1(bx + Math.cos(a0 + 0.6) * r)} ${f1(by + Math.sin(a0 + 0.6) * r)}" fill="none" stroke="#FFF4DA" stroke-width="7" stroke-linecap="round" opacity="${r3(0.9 * (1 - u))}"/>`;
  }
  const g = `<ellipse cx="10" cy="2" rx="56" ry="9" fill="#000" opacity="0.25"/>` + pernas +
    `<g transform="rotate(${f1(corpoRot)} 10 -60)">${cauda}${corpo}${pesc}${cab}</g>` + arcos;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s * fl)} ${r3(s)})">${g}</g>`;
}

// ---------------------------------------------------------------- o fogo
// Uma língua de fogo orgânica: base em (x, y), largura w, altura h; a borda ondula no tempo e a ponta balança.
function _chama(x, y, w, h, t, ph, sp, vento = 0) {
  const sway = (v) => (Math.sin(t * sp * 0.55 - v * 3.2 + ph) * 0.16 + Math.sin(t * sp * 1.3 - v * 5 + ph * 2) * 0.05) * w * Math.pow(v, 1.3) + vento * v * v * h * 0.25;
  const hw = (v) => (w / 2) * Math.pow(1 - Math.pow(v, 1.5), 0.9) * (1 + 0.28 * Math.sin(PI * Math.min(1, v * 1.6)));
  const wob = (v, k) => w * 0.07 * Math.sin(t * sp * 1.7 + v * 9 + ph + k) * Math.sin(PI * v);
  const L = [], R = [];
  [0, 0.18, 0.36, 0.54, 0.7, 0.84].forEach((v) => { const yy = y - v * h; L.push([x + sway(v) - hw(v) - wob(v, 0), yy]); R.unshift([x + sway(v) + hw(v) + wob(v, 2), yy]); });
  const tip = [x + sway(1), y - h];
  return curva([...L, tip, ...R, [x + w * 0.42, y + w * 0.1], [x, y + w * 0.16], [x - w * 0.42, y + w * 0.1]]);
}
// Fogueira de 3 camadas (vermelho-laranja fora, laranja, amarelo-branco no miolo), línguas que se soltam e sobem.
// Mesma assinatura da antiga: base em (x, y), largura w, altura h; o.n línguas; o.halo; o.semHalo; o.vento; o.op.
function fogueira(x, y, w, h, t, seed, o = {}) {
  const r = rng(seed), n = o.n || 5, vento = o.vento || 0;
  const L = [];
  for (let k = 0; k < n; k++) {
    const u = n === 1 ? 0.5 : k / (n - 1), mid = 1 - Math.abs(u - 0.5) * 2;
    L.push({ x: x + (u - 0.5) * w * 0.62, w: w * (0.42 + 0.2 * mid), h: h * (0.5 + 0.5 * mid) * (0.88 + 0.08 * Math.sin(t * (7 + k) + k * 2.1) + 0.05 * Math.sin(t * 17 + k)), ph: r() * 6.28, sp: 6 + r() * 4 });
  }
  const camada = (kw, kh, fill, extra = '') => L.map((c) => `<path d="${_chama(c.x, y, c.w * kw, c.h * kh, t, c.ph, c.sp, vento)}" fill="${fill}" ${extra}/>`).join('');
  let g = o.semHalo ? '' : brilho(x, y - h * 0.35, Math.max(w, h) * 1.0 * (o.halo || 1), Math.min(0.95, 0.6 * (o.halo || 1)) * (o.op ?? 1), 'pnFogo');
  g += camada(1, 1, '#A8280E', `stroke="#7A1A0A" stroke-width="${f1(Math.max(3, w * 0.03))}" stroke-linejoin="round"`) + camada(1, 1, '#E8481C');
  // línguas soltas que sobem e somem
  for (let k = 0; k < 4; k++) { const p = (t * (1.3 + k * 0.17) + k * 0.31) % 1, c = L[(k * 2 + 1) % n], sz = (1 - p) * 0.3 + 0.1; g += `<path d="${_chama(c.x + Math.sin(t * 3 + k) * w * 0.05, y - c.h * (0.62 + 0.45 * p), c.w * sz, c.h * sz * 0.8, t, c.ph + k, c.sp)}" fill="${p < 0.5 ? '#FF8A2A' : '#E8481C'}" opacity="${r3(1 - p)}"/>`; }
  g += camada(0.72, 0.74, '#FF8E2A') + camada(0.46, 0.5, '#FFC94A') + camada(0.24, 0.3, '#FFF3C8');
  return OP(o.op ?? 1, g);
}
// lenha: tora com casca, ponta clara e a brasa acesa na ponta de dentro. De (x0, y0) a (x1, y1), espessura e.
function tora(x0, y0, x1, y1, e, t, k = 0) {
  const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * e / 2, ny = Math.cos(a) * e / 2, b = 0.6 + 0.4 * Math.sin(t * 5 + k * 1.7);
  return `<path d="M ${f1(x0 + nx)} ${f1(y0 + ny)} L ${f1(x1 + nx)} ${f1(y1 + ny)} L ${f1(x1 - nx)} ${f1(y1 - ny)} L ${f1(x0 - nx)} ${f1(y0 - ny)} Z" fill="#5A3820" ${stk(Math.max(3, e * 0.16))}/>` +
    `<path d="M ${f1(x0 + nx * 0.4)} ${f1(y0 + ny * 0.4)} L ${f1(x1 + nx * 0.4)} ${f1(y1 + ny * 0.4)}" stroke="#7A5232" stroke-width="${f1(e * 0.18)}" stroke-linecap="round"/>` +
    `<ellipse cx="${f1(x0)}" cy="${f1(y0)}" rx="${f1(e * 0.32)}" ry="${f1(e * 0.5)}" transform="rotate(${f1((a * 180) / PI)} ${f1(x0)} ${f1(y0)})" fill="#C89058" ${stk(Math.max(2.5, e * 0.12))}/>` +
    `<circle cx="${f1(x1)}" cy="${f1(y1)}" r="${f1(e * 0.55)}" fill="#FF6A1E" opacity="${r3(0.7 * b)}"/>`;
}

// ---------------------------------------------------------------- Pedro: cabelo com volume e mechas, barba definida
const _cab = (o, inner) => { const s = o.s || 1, fx = o.flip ? -1 : 1, sq = o.squash || 0, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
  const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
  return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})"><g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g></g></g>`; };
// cabelo de frente: a massa por cima com as bordas em mechas e a franja em três pontas que caem na testa
function cabeloFrente(hc) {
  const P = [];
  for (let i = 0; i <= 14; i++) { const a = PI * (0.93 + i * 0.0814), r = 112 + (i % 2 ? 9 : -2); P.push([Math.cos(a) * r, Math.sin(a) * r - 4]); }
  P.push([98, -10], [88, -40], [66, -60], [50, -50], [32, -72], [12, -60], [-6, -76], [-28, -62], [-50, -72], [-68, -58], [-88, -38], [-99, -8]);
  const d = curva(P);
  return `<path d="${d}" fill="${hc}" ${stk(6)}/>` +
    `<path d="M -70 -84 Q -40 -104 -10 -100 M 10 -104 Q 46 -104 70 -82 M -84 -56 Q -60 -82 -34 -88 M 40 -88 Q 66 -82 82 -58 M -20 -84 q 8 -8 20 -6" fill="none" stroke="${shade(hc, 1.9)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
}
// textura da barba curta (cachos nas laterais e no queixo, longe da boca)
function barbaTex(hc, bL = 6) {
  return `<path d="M -88 20 q -6 12 2 22 M -80 52 q -8 12 0 22 M -60 86 q -6 12 4 20 M 88 20 q 6 12 -2 22 M 80 52 q 8 12 0 22 M 60 86 q 6 12 -4 20 M -24 ${118 + bL} q 6 10 16 8 M 24 ${118 + bL} q -6 10 -16 8" fill="none" stroke="${shade(hc, 2.1)}" stroke-width="4.5" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M -96 -4 C -104 70 -62 ${136 + bL} 0 ${140 + bL} C 62 ${136 + bL} 104 70 96 -4" fill="none" stroke="#0A0808" stroke-width="3" opacity="0.4"/>`;
}
// cabelo de costas: a cabeça toda de cabelo, com a borda em mechas e as pontas caindo na nuca
function cabeloCostas(hc) {
  const P = [];
  for (let i = 0; i <= 12; i++) { const a = PI * (0.86 + i * 0.1067), r = 104 + (i % 2 ? 5 : 0); P.push([Math.cos(a) * r, Math.sin(a) * r]); }
  P.push([96, 44], [70, 72], [52, 62], [34, 84], [14, 70], [-6, 86], [-26, 70], [-46, 84], [-62, 66], [-84, 70], [-98, 40]);
  return `<path d="${curva(P)}" fill="${hc}" ${stk(6.5)}/>` +
    `<path d="M -60 -70 Q -20 -50 -34 10 M 0 -96 Q 30 -50 16 20 M 50 -76 Q 74 -30 58 30 M -80 -20 Q -66 10 -74 46 M 80 -10 Q 70 20 78 50" fill="none" stroke="${shade(hc, 1.9)}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`;
}
// Pedro de frente: o fig com o cabelo novo por cima (o fig desenha sem cabelo; a barba fica dele, com a textura)
function figPedro(o) {
  const c = o.c || PEDRO, F = fig({ ...o, c: { ...c, hairType: null } });
  const extra = _cab(o, barbaTex(c.hair, c.beardLen) + cabeloFrente(c.hair));
  const cab = F.cabeca + extra;
  F.tudo = F.tudo.replace(F.cabeca, cab); F.cabeca = cab;
  return F;
}

// ====================================================================== 12. peças do longo (blocos 2 a 10)
// cena com os filtros do episódio; utilidades de tempo e de câmera
const O_ = (svg, o = {}) => out(PN_DEFS + svg, o);
const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
const pulso = (t, t0, d = 0.4) => Math.sin(PI * prog(t, t0, t0 + d));                 // 0 a 1 a 0 em d s
const empurra = (t, t0, k, d = 0.9) => k * EZ.snap(prog(t, t0, t0 + 0.14)) * (1 - 0.6 * E.inOut(prog(t, t0 + 0.14, t0 + d)));
const escurece = (op, cor = '#05040A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
const clarao = (op, cor = '#FFF8E8') => (op > 0.004 ? `<rect width="${W}" height="${H}" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
// câmera que vai de A a B ([cx, cy, z]) entre os instantes a e b
const cmv = (t, a, b, A, B, ease = E.inOut) => { const k = ease(prog(t, a, b)); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]; };
// lágrimas descendo do olho de um boneco de frente (passe as mesmas opções o do fig/figPedro)
const lagrima = (o, t, op = 1) => (op < 0.02 ? '' : _cab(o, [-1, 1].map((sd, i) => {
  const lk = (o.face && o.face.look) || [0, 0], ph = (t * 0.6 + i * 0.47) % 1, x = sd * 37 + lk[0] * 13, y = 16 + lk[1] * 9 + ph * 78;
  return `<path d="M ${f1(x)} ${f1(y)} q -8 13 0 19 q 8 -6 0 -19 Z" fill="#A9D6F7" stroke="#24405E" stroke-width="2.5" opacity="${r3(op * (1 - ph * 0.7))}"/>`;
}).join('')));
// pedra solta e rochedo (traço de tinta): base em (x, y), largura w, altura h
function pedra(x, y, w, h, cor = '#6E6458', seed = 1) {
  const r = rng(seed), P = [];
  for (let i = 0; i <= 10; i++) { const a = PI + (i / 10) * PI; P.push([x + Math.cos(a) * w * (0.5 + 0.08 * r()), y + Math.sin(a) * h * (0.85 + 0.25 * r())]); }
  return `<path d="${suave(P)} L ${f1(x + w * 0.5)} ${f1(y)} Z" fill="${cor}" ${stk(5)}/><path d="M ${f1(x - w * 0.25)} ${f1(y - h * 0.7)} q ${f1(w * 0.15)} ${f1(-h * 0.2)} ${f1(w * 0.3)} ${f1(-h * 0.1)}" fill="none" stroke="${shade(cor, 1.25)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
}

// ---------------------------------------------------------------- personagens do longo
const PEDRO_VELHO = { ...PEDRO, hair: '#BDB6AC', browCol: '#8E877E' };
const JOAO = DISC(2), TIAGO = DISC(1);                      // João: o mais novo, sem barba
// o sumo sacerdote (João 18:19): turbante claro, manto escuro, faixa dourada
const SUMO = { skin: '#C08A5C', hair: '#7A6A5A', browCol: '#6A5A4A', hairType: 'cloth', cloth: '#ECE4D0', band: '#C9A45A', beard: true, beardLen: 24, robe: '#33416E', cloak: '#5A3A62', sash: '#C9A45A', shoe: '#3A2A1E' };
// as mulheres do túmulo (Marcos 16:1)
const MULHER = (i) => ({ skin: PELE[(i + 1) % 6], hair: '#2A1D16', hairType: 'cloth', cloth: ['#E6DCC8', '#C9B48E', '#D9CCD8'][i % 3], band: ['#8A6A5A', '#5A6A7A', '#9C8268'][i % 3], robe: ['#8E5A5E', '#5E6A8A', '#7A6A4A'][i % 3], sash: '#C9B48E', shoe: '#5A3A22', blush: 0.2 });
// a pessoa de hoje (a mesma da tempestade e do Pilatos)
const HOJE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };

// ---------------------------------------------------------------- deitado e sentado (da tempestade)
function deita(o, rot, px, py, kx = 1, ky = 1, extra = '') {
  const s = o.s || 1, L = (o.pedro ? figPedro : fig)({ ...o, x: 0, y: 190 * s, noShadow: true });
  const fino = (x) => (x ? `<g transform="scale(${r3(kx)} ${r3(ky)})">${x}</g>` : '');
  const gira = (x) => (x ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${x}</g>` : '');
  const ex = extra ? fino(`<g transform="translate(0 ${f1(190 * s)}) scale(${r3(s)})">${extra}</g>`) : '';
  const R = { tras: gira(fino(L.tras)), pes: gira(fino(L.pes)), corpo: gira(fino(L.corpo)), ombros: gira(fino(L.ombros)), bracoL: gira(fino(L.bracoL)), bracoR: gira(fino(L.bracoR)), cabeca: gira(L.cabeca), extra: gira(ex) };
  const bk = (a) => a && a.back, fr = (a) => a && a.front;
  R.tudo = R.tras + (bk(o.armL) ? R.bracoL : '') + (bk(o.armR) ? R.bracoR : '') + R.pes + R.corpo + (!bk(o.armL) && !fr(o.armL) ? R.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? R.bracoR : '') + R.ombros + R.cabeca + R.extra + (fr(o.armL) ? R.bracoL : '') + (fr(o.armR) ? R.bracoR : '');
  return R;
}
// sentado no chão: o.y = chão; os joelhos dobrados cobrem a barriga. o.k: 0 de pé, 1 sentado. o.pedro: usa o figPedro.
function sentado(o) {
  const s = o.s || 1, c = o.c, D = 140, k = o.k ?? 1;
  const L = (o.pedro ? figPedro : fig)({ ...o, y: o.y + D * s * k, noShadow: true });
  const id = 'pnSt' + (UID++);
  const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + o.y + 2)}"/></clipPath>`;
  const ky = -112, kx = 50, rob = shade(c.robe, 0.94);
  const perna = (sd) => `<path d="M ${sd * kx - 50} 2 L ${sd * kx - 56} ${ky + 34} Q ${sd * kx} ${ky - 34} ${sd * kx + 56} ${ky + 34} L ${sd * kx + 50} 2 Z" fill="${rob}" ${stk(6)}/><path d="M ${sd * kx - 36} ${ky + 20} Q ${sd * kx} ${ky - 6} ${sd * kx + 36} ${ky + 20}" fill="none" stroke="${shade(rob, 0.8)}" stroke-width="5" stroke-linecap="round"/>`;
  const pes = [-1, 1].map((sd) => `<ellipse cx="${sd * (kx + 16)}" cy="-8" rx="34" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/>`).join('');
  const sombra = `<ellipse cx="${f1(o.x)}" cy="${f1(o.y + 4 * s)}" rx="${f1(160 * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
  const joelhos = G(o.x, o.y, s * (o.flip ? -1 : 1), `<g transform="scale(1 ${r3(Math.max(0.02, k))})">${pes + perna(-1) + perna(1)}</g>`);
  const corpo = `${clip}<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`;
  const bk = (a) => a && a.back;
  return { ...L, sombra, corpo, joelhos, tudo: sombra + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + corpo + L.cabeca + joelhos + (bk(o.armL) ? '' : L.bracoL) + (bk(o.armR) ? '' : L.bracoR) };
}

// ---------------------------------------------------------------- a pessoa de hoje e o app (da tempestade e do Pilatos)
function celular(x, y, s, tela = '', rot = 0) {
  const g = `<rect x="-76" y="-148" width="152" height="296" rx="24" fill="#1E1E24" ${stk(6)}/>` +
    `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#F4F1EA"/>` + `<g>${tela}</g>` + `<rect x="-20" y="-140" width="40" height="7" rx="3.5" fill="#3A3A44"/>`;
  return G(x, y, s, g, rot);
}
// a sala de dia (chão a partir de y 820); o.noite: 0 a 1 (escurece e acende o abajur)
function salaHoje(t, o = {}) {
  const nt = clamp(o.noite || 0);
  let s = rect(-600, -500, 3120, 1400, mix('#E8DCCB', '#3A3444', nt)) + rect(-600, 820, 3120, 800, mix('#B98A62', '#4A3A30', nt)) + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
  for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="${mix('#9A6E4A', '#3A2A22', nt)}" stroke-width="4" opacity="0.6"/>`;
  s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="${mix('#BFE0F8', '#1A2240', nt)}" ${stk(7)}/>` + (nt < 0.5 ? cloud(1390 + Math.sin(t * 0.3) * 20, 260, 0.5) : `<circle cx="1600" cy="250" r="30" fill="#F3EBD2" opacity="${r3(nt)}"/>`) + `<line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>`;
  s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="${mix('#C9744A', '#5A3A2A', nt)}" ${stk(5)}/>` + brilho(1490, 370, 420, 0.25 * (1 - nt), 'jzGlowW');
  s += `<path d="M 240 820 L 270 690 L 350 690 L 380 820 Z" fill="#C46A3A" ${stk(5)}/>` + [[-30, -120], [10, -150], [40, -110], [-50, -90], [60, -80]].map(([dx, dy], i) => `<ellipse cx="${310 + dx}" cy="${680 + dy * 0.6}" rx="26" ry="60" fill="${i % 2 ? '#6E8A4E' : '#7E9A5A'}" ${stk(4)} transform="rotate(${dx * 0.6} ${310 + dx} ${680 + dy * 0.6})"/>`).join('');
  s += `<rect x="560" y="560" width="900" height="200" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="520" y="660" width="980" height="180" rx="36" fill="#6A8A9E" ${stk(7)}/>` +
    `<rect x="500" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="1400" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/>` + rect(560, 840, 30, 50, '#3A2A22', stk(4)) + rect(1430, 840, 30, 50, '#3A2A22', stk(4));
  if (nt > 0.01) s += tinta('#4A4A7A', 0.35 * nt) + `<rect x="1580" y="460" width="16" height="300" fill="#3A3A40" ${stk(4)}/><path d="M 1520 470 L 1656 470 L 1630 380 L 1546 380 Z" fill="#F2D9A0" ${stk(5)}/>` + brilho(1588, 470, 520, 0.55 * nt, 'pnLuzQ');
  return s;
}
// a tela do app: o peixe e o nome, "Seu plano" e os dias do plano marcando, um a um, a partir de t0
function telaApp(t, t0) {
  const lt = t - t0;
  let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
  const lg = E.out(prog(lt, 0, 0.4));
  g += `<g opacity="${r3(lg)}"><svg x="-54" y="-118" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg><svg x="-16" y="-115" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(C.ink)}</svg></g>`;
  g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Seu plano</text>`;
  for (let i = 0; i < 5; i++) {
    const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
    if (k <= 0) continue;
    g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
      `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
      `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
  }
  return g;
}
// as duas mãos segurando o celular de perto (a tela em 960, 470, escala 2,55)
function maoCelular(t, x, y, s, tela) {
  let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
  g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
  g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
  g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
  return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
}
// o símbolo de link (dois elos), centro em (0, 0)
function elos(op) {
  const elo = `<rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${OL}" stroke-width="58"/><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${C.b500}" stroke-width="34"/>`;
  return OP(op, `<g transform="rotate(-35)"><g transform="translate(-50 0)">${elo}</g><g transform="translate(50 0) rotate(180)">${elo}</g></g>`);
}

// ---------------------------------------------------------------- cartões (cena inteira)
const _fundoCartao = (t, T, seed) => {
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/><circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.2 + 0.05 * Math.sin(t * 2))}"/>`;
  const r = rng(seed);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 12 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.12 + 0.25 * k)}"/>`; }
  return s;
};
// Cartão de cada momento, como o da tentativa no Pilatos: os sete selos numa fila (os de antes acesos, o de agora
// batendo com um anel, os que faltam tracejados), "3º MOMENTO" em dourado e o nome dele, palavra por palavra.
// O selo bate em t0 + 0,3 s (som 'marca' + 'tambor'); o nome aparece até t0 + 1,1 s.
function momento(t, t0, n, titulo) {
  const T = t - t0, [tx, ty] = tremor(t, t0 + 0.3, 9, 0.3);
  let s = _fundoCartao(t, T, 31 + n);
  for (let i = 1; i <= 7; i++) {
    const x = 960 + (i - 4) * 190, y = 240;
    if (i < n) s += seloN(x, y, 0.46, i);
    else if (i === n) {
      const tn = t0 + 0.3;
      if (t >= tn - 0.12) { const an = prog(t, tn, tn + 0.55); if (an < 1) s += `<circle cx="${x}" cy="${y}" r="${f1(60 + 110 * an)}" fill="none" stroke="#FFE08A" stroke-width="${f1(10 * (1 - an))}" opacity="${r3(1 - an)}"/>`; s += brilho(x, y, 170, 0.5) + seloN(x, y, 0.46 * lerp(2.2, 1.12, EZ.snap(prog(t, tn - 0.12, tn + 0.06))) * (1 + 0.04 * Math.sin(T * 4)), i); }
      else s += `<circle cx="${x}" cy="${y}" r="58" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.6"/>`;
    } else s += `<circle cx="${x}" cy="${y}" r="58" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${y}" r="58" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.45"/>`;
  }
  const op = clamp(prog(T, 0.2, 0.45));
  s += `<text x="960" y="490" text-anchor="middle" font-family="Gasoek One" font-size="58" letter-spacing="7" fill="#E4B750" opacity="${r3(op)}">${n}º MOMENTO</text>`;
  const ws = titulo.split(' ');
  let txt = '';
  ws.forEach((w, k) => { const a = clamp(prog(T, 0.45 + (k / ws.length) * 0.6, 0.6 + (k / ws.length) * 0.6)); txt += `<tspan opacity="${r3(a)}">${w} </tspan>`; });
  s += `<text x="960" y="680" text-anchor="middle" font-family="Gasoek One" font-size="130" fill="#FFF6E8" stroke="#1E1418" stroke-width="12" paint-order="stroke">${txt}</text>`;
  const z = 1 + 0.045 * prog(T, 0, 3) + 0.03 * (1 - EZ.snap(prog(T, 0.2, 0.4)));
  return O_(cam(s, 960, 540, z, tx, ty), { vig: 1.3 });
}
// Cartão de pista ("Guarda essas duas palavras"): fundo escuro e quente, as palavras em Gasoek One, cada uma batendo
// no seu instante (cresce, passa do tamanho e assenta, com um traço dourado embaixo). itens: [[texto, instante, cor?],
// ...] lado a lado (ou o.coluna: um embaixo do outro). o.tam (150); o.risca: [índice, instante] risca o item.
function pista(t, t0, itens, o = {}) {
  const T = t - t0, tam = o.tam ?? 150, fonte = `${tam}px "Gasoek One"`, esp = o.esp ?? 120;
  let s = _fundoCartao(t, T, o.seed || 51), sh = [0, 0];
  const larg = itens.map(([w]) => measure(w, fonte)), tot = larg.reduce((a, b) => a + b, 0) + esp * (itens.length - 1);
  let x = 960 - tot / 2;
  itens.forEach(([w, tb, cor], i) => {
    const cx = o.coluna ? 960 : x + larg[i] / 2, cy = o.coluna ? 470 + (i - (itens.length - 1) / 2) * tam * 1.25 : 500;
    x += larg[i] + esp;
    if (t < tb - 0.1) return;
    const k = EZ.over(prog(t, tb - 0.1, tb + 0.2)), sc = lerp(1.7, 1, k), [a, b] = tremor(t, tb + 0.05, 8, 0.3); sh = [sh[0] + a, sh[1] + b];
    s += brilho(cx, cy - tam * 0.3, tam * 2.2, 0.35 * (1 - prog(t, tb, tb + 0.8)) + 0.15);
    s += `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${r3(sc)})" opacity="${r3(clamp(k * 2))}"><text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="${tam}" fill="${cor || '#FFF6E8'}" stroke="#1E1418" stroke-width="14" paint-order="stroke">${w}</text></g>`;
    const u = E.out(prog(t, tb + 0.1, tb + 0.45));
    if (u > 0) s += `<line x1="${f1(cx - larg[i] / 2 * u)}" y1="${f1(cy + 40)}" x2="${f1(cx + larg[i] / 2 * u)}" y2="${f1(cy + 40)}" stroke="#E4B750" stroke-width="10" stroke-linecap="round"/>`;
    if (o.risca && o.risca[0] === i) { const rr = E.out(prog(t, o.risca[1], o.risca[1] + 0.3)); if (rr > 0) s += `<line x1="${f1(cx - larg[i] / 2 - 20)}" y1="${f1(cy - tam * 0.3)}" x2="${f1(cx - larg[i] / 2 - 20 + (larg[i] + 40) * rr)}" y2="${f1(cy - tam * 0.36)}" stroke="#D2463A" stroke-width="18" stroke-linecap="round"/>`; }
  });
  const z = 1 + 0.04 * prog(T, 0, 4);
  return O_(cam(s, 960, 520, z, sh[0], sh[1]), { vig: 1.3 });
}

// ---------------------------------------------------------------- cenários do longo
// O pátio (o mesmo do gancho): o céu com a cruz no monte (fundo) e o muro (frente)
const pFundo = (t, o = {}) => noiteCruz(t, { cx: o.cx ?? 1480, cy: o.cy ?? 400, cs: o.cs ?? 0.62, lado: o.lado ?? -1, brilho: o.brilho || 0 });
const pMuro = (t, o = {}) => muroPatio(t, { y: o.y ?? 720, topo: o.topo ?? 580, fx: o.fx ?? 1100, porta: o.porta === undefined ? 260 : o.porta });
// O Getsêmani à noite (Mateus 26:36): o céu com a lua (fundo); o chão, as oliveiras e as pedras (frente). o.y: o chão;
// o.luaX; o.arvores: [[x, base, s], ...]
const _OLV = ['#22301F', '#18241A', '#0A0C0A'];
function getsemani(t, o = {}) {
  const Y = o.y ?? 640;
  const fundo = ceu('noite', t, { lua: false, estrelas: 0.65, yMax: Y - 120, seed: o.seed || 9 }) + luaCheia(o.luaX ?? 1600, o.luaY ?? 130, 44, 0.95) + montanhas(t, { y: Y, hora: 'noite', alto: 0.35, seed: 91 });
  let s = `<path d="M -700 ${Y} C 200 ${Y - 30} 1400 ${Y + 20} 2620 ${Y - 16} L 2620 1600 L -700 1600 Z" fill="#17201A" ${stk(5, '#0A0C0A')}/>`;
  const R = rng(o.seed || 9);
  for (let i = 0; i < 26; i++) { const x = -600 + R() * 3100, yy = Y + 30 + R() * 700; s += `<path d="M ${f1(x)} ${f1(yy)} q 3 -16 -2 -26 M ${f1(x + 8)} ${f1(yy)} q 2 -18 7 -28" stroke="#2C3A26" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
  (o.arvores || [[-120, 760, 2.2], [1960, 740, 2.4], [700, Y + 20, 1.1], [1350, Y + 10, 1.0]]).forEach(([x, b, k]) => { s += olive(x, b, k, ..._OLV); });
  return { fundo, chao: s };
}
// A sala do jantar à noite (Marcos 14:15, "uma sala ampla, mobiliada"): parede de pedra clara, janela com a noite, duas
// lamparinas, almofadas; a mesa baixa (frente) com o pão e o cálice. o.mesa: [x0, x1, y] (padrão [380, 1540, 860]).
function salaCeia(t, o = {}) {
  let f = rect(-600, -500, 3120, 2100, '#5E4A3A');
  for (let r = 0; r < 12; r++) for (let c = 0; c < 14; c++) { const x = -600 + c * 240 + (r % 2) * 120, y = -460 + r * 110; f += `<rect x="${x}" y="${y}" width="232" height="102" rx="10" fill="${['#66503E', '#5A4636', '#6E5844'][(r * 7 + c * 3) % 3]}" stroke="#3E2E22" stroke-width="5"/>`; }
  f += `<rect x="1300" y="120" width="300" height="360" rx="150" fill="#0E1426" ${stk(7)}/>` + `<circle cx="1490" cy="250" r="30" fill="#F3EBD2"/>` + `<rect x="1300" y="120" width="300" height="360" rx="150" fill="none" stroke="#4A3828" stroke-width="22"/>`;
  f += rect(-600, 760, 3120, 840, '#3E2E24') + `<line x1="-600" y1="760" x2="2520" y2="760" ${stk(6)}/>`;
  f += lamparina(330, 360, 0.9, t) + lamparina(1780, 380, 0.9, t + 1) + brilho(400, 340, 700, 0.75, 'pnLuzQ') + brilho(1850, 360, 700, 0.7, 'pnLuzQ');
  f += `<rect x="290" y="364" width="120" height="20" rx="6" fill="#4A3828" ${stk(4)}/><rect x="1740" y="384" width="120" height="20" rx="6" fill="#4A3828" ${stk(4)}/>`;
  const [x0, x1, y] = o.mesa || [380, 1540, 860];
  let m = `<rect x="${x0}" y="${y - 40}" width="${x1 - x0}" height="40" rx="10" fill="#7A5634" ${stk(6)}/><rect x="${x0 + 20}" y="${y}" width="${x1 - x0 - 40}" height="${o.pe ?? 120}" fill="#5A3E26" ${stk(6)}/>`;
  m += `<path d="M ${x0 + 40} ${y - 42} Q ${(x0 + x1) / 2} ${y - 58} ${x1 - 40} ${y - 42}" fill="none" stroke="#E8DCC0" stroke-width="10" stroke-linecap="round" opacity="0.5"/>`;
  const mx = (x0 + x1) / 2;
  m += paes(mx - 170, y - 40, 0.6) + `<path d="M ${mx + 120} ${y - 40} l 14 -50 l 36 0 l 14 50 Z M ${mx + 134} ${y - 90} q 22 -30 44 0" fill="#C9A45A" ${stk(4)}/>` + `<ellipse cx="${mx - 420}" cy="${y - 44}" rx="60" ry="14" fill="#B8784A" ${stk(4)}/><ellipse cx="${mx + 400}" cy="${y - 44}" rx="50" ry="12" fill="#B8784A" ${stk(4)}/>`;
  return { fundo: f, mesa: m };
}
// O salão do sumo sacerdote (João 18:19-22): paredes de pedra escura, colunas, tochas na parede; a cadeira do sumo
// sacerdote à esquerda (o.cadeira: x). Chão a partir de y 800.
function salaoSumo(t, o = {}) {
  let f = rect(-600, -500, 3120, 2100, '#3A302C');
  for (let r = 0; r < 12; r++) for (let c = 0; c < 12; c++) { const x = -600 + c * 280 + (r % 2) * 140, y = -460 + r * 120; f += `<rect x="${x}" y="${y}" width="272" height="112" rx="8" fill="${['#433733', '#3C312D', '#4A3D38'][(r * 5 + c * 2) % 3]}" stroke="#241C1A" stroke-width="5"/>`; }
  [200, 1000, 1800].forEach((x) => { f += `<rect x="${x - 60}" y="-500" width="120" height="1300" fill="#57483F" ${stk(6)}/><rect x="${x - 80}" y="760" width="160" height="40" fill="#4A3D35" ${stk(5)}/><rect x="${x - 30}" y="-500" width="20" height="1260" fill="#6A5A4E" opacity="0.6"/>`; });
  f += rect(-600, 800, 3120, 800, '#2A2220') + `<line x1="-600" y1="800" x2="2520" y2="800" ${stk(6)}/>`;
  for (let i = 0; i < 8; i++) f += `<line x1="${-600 + i * 420}" y1="800" x2="${-1000 + i * 520}" y2="1500" stroke="#1E1816" stroke-width="5"/>`;
  [600, 1400].forEach((x, i) => { f += brilho(x, 300, 520, 0.8, 'pnLuzQ') + `<rect x="${x - 10}" y="340" width="20" height="60" fill="#3A2A22" ${stk(4)}/>` + chamaTocha(x, 340, t + i, 0.9); });
  if (o.cadeira != null) f += throne(o.cadeira, 800, 1.05, '#6A4A2A');
  return f;
}
// a n-ésima vez (1, 2...) que a palavra w aparece na frase i (pw só acha a primeira)
function pwn(i, w, n = 2, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const nn = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = nn(w);
  let c = 0;
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nn(ws[k]) === alvo && ++c === n) return ts[k] + d - 0.04;
  return pw(i, w, d);
}
// fim de tarde no campo (o mesmo de "Tu és o Cristo"): céu em degradê, sol baixo à direita, montes; o chão com capim.
// Devolve { fundo, chao }. o.solX, o.solY, o.y (horizonte), o.frio (0 a 1: nuvem cobre o sol e a luz esfria)
function campoTarde(t, o = {}) {
  const Y = o.y ?? 640, SX = o.solX ?? 1640, SY = o.solY ?? 560, fr = clamp(o.frio || 0), id = 'pnTd' + (UID++);
  let fundo = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#5C6CA8', '#3A4466', fr)}"/><stop offset="0.38" stop-color="${mix('#C98C8C', '#7A6A7A', fr)}"/><stop offset="0.7" stop-color="${mix('#F4B477', '#A88A7A', fr)}"/><stop offset="1" stop-color="${mix('#FFE0A2', '#C8B09A', fr)}"/></linearGradient><rect x="-600" y="-500" width="3120" height="1600" fill="url(#${id})"/>`;
  fundo += `<circle cx="${SX}" cy="${SY}" r="520" fill="url(#jzGlowW)" opacity="${r3(0.55 * (1 - fr))}"/><circle cx="${SX}" cy="${SY}" r="80" fill="#FFF4D2" opacity="${r3(1 - 0.7 * fr)}"/>`;
  fundo += `<path d="M -600 300 Q 300 250 900 290 Q 1500 320 2400 270" fill="none" stroke="#F8D8B8" stroke-width="22" stroke-linecap="round" opacity="0.4"/>`;
  if (fr > 0.01) fundo += OP(0.5 * fr, cloud(SX - 140 + 60 * Math.sin(t * 0.2), SY - 60, 1.6) + cloud(SX + 160, SY + 10, 1.2));
  fundo += montanhas(t, { y: Y, hora: 'tarde', alto: 0.7, seed: 64 });
  const id2 = 'pnCt' + (UID++);
  let chao = `<linearGradient id="${id2}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#D8A868', '#8A7A6A', fr)}"/><stop offset="1" stop-color="${mix('#8A6A42', '#4A4038', fr)}"/></linearGradient><path d="M -700 ${Y + 10} C 200 ${Y - 20} 1200 ${Y + 30} 2620 ${Y} L 2620 1600 L -700 1600 Z" fill="url(#${id2})" ${stk(5)}/>`;
  const R = rng(33); for (let i = 0; i < 30; i++) { const x = -600 + R() * 3000, yy = Y + 40 + R() * 600; chao += `<path d="M ${f1(x)} ${f1(yy)} q 3 -18 -2 -30 M ${f1(x + 9)} ${f1(yy)} q 2 -20 8 -32" stroke="#7E7A3A" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; }
  return { fundo, chao };
}
const sombraLonga = (x, y, s, L = 420) => `<path d="M ${f1(x + 60 * s)} ${f1(y)} C ${f1(x - L * 0.3 * s)} ${f1(y - 10 * s)} ${f1(x - L * s)} ${f1(y - 8 * s)} ${f1(x - L * 1.05 * s)} ${f1(y + 8 * s)} C ${f1(x - L * s)} ${f1(y + 26 * s)} ${f1(x - L * 0.3 * s)} ${f1(y + 26 * s)} ${f1(x + 60 * s)} ${f1(y + 14 * s)} Z" fill="#4A2A1A" opacity="0.32"/>`;
// o rochedo (Mateus 16:18, "sobre esta pedra"): pé em (x, y), s = 1 com ~880 de largura; luz: 0 a 1 (o lado do sol dourado)
function rochedo(x, y, s, luz = 1) {
  let g = `<path d="M -440 0 C -450 -110 -400 -250 -320 -320 C -250 -410 -130 -470 -20 -462 C 110 -470 240 -410 320 -310 C 400 -220 440 -110 450 0 Z" fill="#8A6E54" ${stk(7)}/>`;
  g += `<path d="M 40 -460 C 160 -440 270 -380 330 -300 C 400 -210 436 -110 446 -4 L 200 -4 C 230 -140 190 -330 40 -460 Z" fill="${mix('#8A6E54', '#F2C58A', luz * 0.7)}"/>`;
  g += `<path d="M -330 -300 C -250 -260 -200 -200 -180 -120 M -60 -440 C -40 -380 -70 -300 -40 -240 M 140 -360 C 170 -300 160 -240 190 -180 M -250 -90 C -200 -70 -160 -76 -120 -60" fill="none" stroke="#5A4634" stroke-width="7" stroke-linecap="round"/>`;
  g += `<path d="M -440 0 C -380 -14 -300 -10 -220 0 Z" fill="#6E5440"/>` + `<path d="M -300 -330 C -220 -400 -120 -440 -40 -440" fill="none" stroke="#C9A884" stroke-width="9" stroke-linecap="round" opacity="0.6"/>`;
  return G(x, y, s, g);
}

// ====================================================================== 13. peças dos blocos 6 a 10
// rosto de Pedro de frente, aflito (o mesmo do gancho)
const caraPedro = (t, o = {}) => ({ look: [-0.3, 0.6], blink: piscar(t, 1.3), lid: 0.3, brow: [[-0.45, 0.25], [-0.45, 0.25]], curve: -0.35, mw: 20, ...o });
// A frente da casa do sumo sacerdote à noite (João 18:15-16): muro alto de pedra com a porta em arco no meio (o.px), duas
// tochas na parede, o pátio aceso lá dentro. Devolve { fundo, frente }: o fundo (céu, muro, o vão da porta com a luz do
// pátio) vai antes das pessoas que entram; a frente (o arco e a folha da porta) depois delas. o.abre: 0 (fechada) a 1;
// o.y: o chão (padrão 860); o.luz (0 a 1: a luz do pátio pelo vão).
function fachada(t, o = {}) {
  const px = o.px ?? 960, Y = o.y ?? 860, tp = 150, ab = clamp(o.abre ?? 0), luz = o.luz ?? 1, PW = 200, PT = 330;
  let fundo = noiteCruz(t, { cx: o.cruzX ?? 1650, cy: 120, cs: 0.36, lado: -1 });
  fundo = `<g transform="translate(0 -60)">${fundo}</g>`;
  let fr = muro(-700, tp, 2620, Y + 4, { base: '#3A3238', line: '#1C171C' }, 23, 70);
  fr += `<rect x="-700" y="${tp - 22}" width="3320" height="24" fill="#4A4248" ${stk(5, '#141016')}/>`;
  const vao = `M ${px - PW / 2} ${Y} L ${px - PW / 2} ${PT + 70} Q ${px} ${PT - 20} ${px + PW / 2} ${PT + 70} L ${px + PW / 2} ${Y} Z`;
  fr += `<path d="${vao}" fill="#2A1A12"/>` + OP(luz * (0.35 + 0.65 * ab), `<path d="${vao}" fill="#C8783A"/>` + brilho(px, Y - 120, 260, 0.8, 'pnFogo'));
  fr += brilho(px, Y - 60, 700, 0.35 * luz * ab, 'pnLuzQ');
  [px - 330, px + 330].forEach((x, i) => { fr += brilho(x, 400, 420, 0.75, 'pnLuzQ') + `<rect x="${x - 14}" y="440" width="28" height="60" rx="6" fill="#2A2020" ${stk(4)}/>` + chamaTocha(x, 440, t + i * 1.7, 1.1); });
  const id = 'pnCalc' + (UID++);
  fr += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3034"/><stop offset="1" stop-color="#1A1416"/></linearGradient><rect x="-700" y="${Y}" width="3320" height="900" fill="url(#${id})"/><path d="M -700 ${Y} L 2620 ${Y}" ${stk(5, '#141016')}/>`;
  fr += `<path d="M ${px - PW / 2 - 40} ${Y + 4} L ${px - 300} ${Y + 700} L ${px + 300} ${Y + 700} L ${px + PW / 2 + 40} ${Y + 4} Z" fill="#C8783A" opacity="${r3(0.14 * luz * ab)}"/>`;
  // o arco de pedra e a folha da porta (de madeira, abre para dentro: encolhe na largura)
  let fe = `<path d="M ${px - PW / 2 - 36} ${Y} L ${px - PW / 2 - 36} ${PT + 64} Q ${px} ${PT - 64} ${px + PW / 2 + 36} ${PT + 64} L ${px + PW / 2 + 36} ${Y} L ${px + PW / 2} ${Y} L ${px + PW / 2} ${PT + 70} Q ${px} ${PT - 20} ${px - PW / 2} ${PT + 70} L ${px - PW / 2} ${Y} Z" fill="#5A4E50" ${stk(6, '#141016')}/>`;
  const fw = PW * (1 - 0.85 * ab);
  if (fw > 2) {
    const x0 = px - PW / 2;
    fe += `<path d="M ${x0} ${Y} L ${x0} ${PT + 70} Q ${f1(x0 + fw * 0.5)} ${f1(PT + 10 - 30 * (fw / PW))} ${f1(x0 + fw)} ${f1(PT + 70 - 50 * (fw / PW))} L ${f1(x0 + fw)} ${Y} Z" fill="${mix('#6A4A2E', '#3A2A1E', ab)}" ${stk(6)}/>`;
    for (let k = 1; k < 4; k++) fe += `<line x1="${f1(x0 + (fw * k) / 4)}" y1="${PT + 70}" x2="${f1(x0 + (fw * k) / 4)}" y2="${Y - 6}" stroke="#3A2618" stroke-width="5"/>`;
    fe += `<circle cx="${f1(x0 + fw * 0.82)}" cy="${Y - 230}" r="9" fill="#C9A45A" ${stk(3)}/>`;
  }
  return { fundo: fundo + fr, frente: fe };
}
// Corta da cena para uma memória (em sépia) e volta, com chicote de câmera e clarão (o mesmo do gancho).
// normal: () => { svg, html } (a cena de agora, já pronta); mem: (t) => svg da memória (coordenadas do quadro).
function comMem(t, m0, m1, normal, mem, WH = 0.13) {
  if (t >= m0 && t < m1) {
    const M = memoria(mem(t), t, m0, { semClarao: true });
    const ent = 1 - prog(t, m0, m0 + WH), sai = prog(t, m1 - WH, m1);
    const desl = (ent > 0 ? 700 * ent * ent : 0) - (sai > 0 ? 700 * sai * sai : 0), fl = Math.max(ent, sai);
    return { svg: PN_DEFS + `<g ${Math.abs(desl) > 5 ? 'filter="url(#pnWhip)"' : ''} transform="translate(${f1(desl)} 0)">${M.svg}</g>` + clarao(0.8 * fl), html: '' };
  }
  const pre = prog(t, m0 - WH, m0), pos_ = 1 - prog(t, m1, m1 + WH);
  const desl = (t < m0 ? -700 * pre * pre : 0) + (t >= m1 ? 700 * pos_ * pos_ : 0), fl = t < m0 ? pre : (t >= m1 ? pos_ : 0);
  const r = normal();
  if (Math.abs(desl) < 1 && fl < 0.01) return r;
  return { svg: `<g ${Math.abs(desl) > 5 ? 'filter="url(#pnWhip)"' : ''} transform="translate(${f1(desl)} 0)">${r.svg}</g>` + clarao(0.7 * fl), html: r.html || '' };
}
// a lança do soldado (prop do braço, em pé): ponta para cima
const lanca = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 200)}" x2="${f1(x)}" y2="${f1(y - 420)}" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y + 200)}" x2="${f1(x)}" y2="${f1(y - 420)}" stroke="#6A4A2E" stroke-width="12" stroke-linecap="round"/><path d="M ${f1(x)} ${f1(y - 520)} L ${f1(x + 26)} ${f1(y - 430)} L ${f1(x)} ${f1(y - 410)} L ${f1(x - 26)} ${f1(y - 430)} Z" fill="#C9CCD2" ${stk(5)}/>`;
// o soldado (Mateus 26:58: "os guardas"): capacete de bronze e manto vermelho
const SOLDADO = { skin: '#B98256', hair: '#2A1D16', hairType: 'cloth', cloth: '#9A7A3A', band: '#C9A45A', beard: true, beardLen: 8, robe: '#7A2E26', cloak: '#5A2420', sash: '#3A2A1E', shoe: '#2A1E16' };
// o outro discípulo (João 18:15), sem nome no vídeo: jovem, sem barba, manto azul-acinzentado
const OUTRO = { skin: '#D7A577', hair: '#3A2A22', hairType: 'short', robe: '#5A6A8A', sash: '#C9B48E', shoe: '#4A3222' };
// O pátio por dentro (João 18:18): o muro com a janela acesa da casa (o.jan: x; o salão do interrogatório) e a fogueira
// no meio (o.fx, o.fy, o.fs). Devolve { fundo, chao, fogo } (o fogo vai depois de quem está atrás dele).
function patioDentro(t, o = {}) {
  const fx = o.fx ?? 960, fy = o.fy ?? 820, fs = o.fs ?? 0.9, jan = o.jan, Y = o.y ?? 740, tp = o.topo ?? 450;
  const fundo = noiteCruz(t, { cx: o.cruzX ?? 1500, cy: o.cruzY ?? 360, cs: o.cs ?? 0.55, lado: -1 });
  let chao = muroPatio(t, { y: Y, topo: tp, fx, porta: o.porta ?? null, luz: 1 });
  if (jan != null) {
    const jl = o.janLuz ?? 1;
    chao += `<rect x="${jan - 110}" y="${tp + 80}" width="220" height="170" rx="12" fill="#1A1210" ${stk(6, '#141016')}/>` + OP(jl, `<rect x="${jan - 100}" y="${tp + 90}" width="200" height="150" rx="8" fill="#E8A050"/>` + brilho(jan, tp + 165, 340, 0.6, 'pnFogo'));
    chao += `<line x1="${jan}" y1="${tp + 90}" x2="${jan}" y2="${tp + 240}" ${stk(6, '#141016')}/><line x1="${jan - 100}" y1="${tp + 165}" x2="${jan + 100}" y2="${tp + 165}" ${stk(6, '#141016')}/>`;
    if (o.janFig) chao += OP(jl, `<g filter="url(#pnSil)">${o.janFig}</g>`);
  }
  chao += luzFogo(fx, fy - 40, 900 * fs, t, 0.95);
  return { fundo, chao, fogo: fogoPatio(fx, fy, fs, t, { forca: o.forca ?? 1 }) };
}


// ====================================================================== 13. Nova Jerusalém (peças deste episódio)
// Gradientes: o ouro da cidade (njOuro), o jaspe claro da muralha (njJaspe, Ap 21:11, 18), o nácar da pérola (njPerola),
// o céu de dia com a luz que vem de cima (njCeuDia), o céu de glória dentro da cidade (njGloria), a água de cristal
// (njRio) e o ouro como vidro da rua (njRua, Ap 21:21).
const NJ_DEFS = `<defs>
  <linearGradient id="njOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6CF"/><stop offset="0.45" stop-color="#FFD866"/><stop offset="1" stop-color="#E9A93A"/></linearGradient>
  <linearGradient id="njOuroLado" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E2A23A"/><stop offset="1" stop-color="#B9792A"/></linearGradient>
  <linearGradient id="njOuroTopo" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FFE9A0"/><stop offset="1" stop-color="#FFFBE8"/></linearGradient>
  <linearGradient id="njJaspe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2FBF5"/><stop offset="0.5" stop-color="#C9E8D6"/><stop offset="1" stop-color="#8CC2A8"/></linearGradient>
  <radialGradient id="njPerola" cx="42%" cy="35%" r="75%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.35" stop-color="#F7EEF2"/><stop offset="0.65" stop-color="#E4E6F4"/><stop offset="0.85" stop-color="#F3E2D8"/><stop offset="1" stop-color="#D8D0DE"/></radialGradient>
  <linearGradient id="njCeuDia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB4EA"/><stop offset="0.55" stop-color="#BCDDF6"/><stop offset="1" stop-color="#F4EEDC"/></linearGradient>
  <linearGradient id="njGloria" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C8"/><stop offset="0.6" stop-color="#FFE7A6"/><stop offset="1" stop-color="#FFD27E"/></linearGradient>
  <linearGradient id="njRio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.4" stop-color="#D6F1FF"/><stop offset="1" stop-color="#8FD0F4"/></linearGradient>
  <linearGradient id="njRua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4C2"/><stop offset="0.5" stop-color="#F7CE62"/><stop offset="1" stop-color="#E0A23C"/></linearGradient>
  <radialGradient id="njLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFFDF2" stop-opacity="1"/><stop offset="0.4" stop-color="#FFF1BE" stop-opacity="0.7"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient>
  <linearGradient id="njRaio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8DC" stop-opacity="0.85"/><stop offset="1" stop-color="#FFF8DC" stop-opacity="0"/></linearGradient>
  <filter id="njBlur"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`;
const NJ = (svg, o = {}) => out(PN_DEFS + NJ_DEFS + svg, o);

// ---------------------------------------------------------------- céu, nuvem, luz
// céu claro de dia (o gancho e a cidade descendo), com raios de luz que descem do alto (o.raios 0 a 1, o.rx o centro)
function ceuDia(t, o = {}) {
  let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njCeuDia)"/>`;
  if (o.nuvens !== false) s += cloud(((300 + t * 10) % 2900) - 500, 120, 1.2) + cloud(((1500 + t * 7) % 2900) - 500, 60, 0.9) + cloud(((2300 + t * 9) % 2900) - 500, 260, 0.7);
  if ((o.raios || 0) > 0.01) s += raiosLuz(t, o.rx ?? 960, o.ry ?? -300, o.raios, o.abre ?? 1);
  return s;
}
// raios de luz em leque a partir de (x, y), descendo; op 0 a 1; abre: a abertura do leque (0 a 1)
function raiosLuz(t, x, y, op, abre = 1, n = 9, alt = 1700) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i - (n - 1) / 2) * 0.16 * abre, w = 46 + 26 * Math.sin(i * 2.3), k = 0.55 + 0.45 * Math.sin(t * 0.9 + i * 1.7);
    const x1 = x + Math.sin(a) * alt, y1 = y + Math.cos(a) * alt;
    s += `<path d="M ${f1(x - w * 0.3)} ${f1(y)} L ${f1(x + w * 0.3)} ${f1(y)} L ${f1(x1 + w * 2.4)} ${f1(y1)} L ${f1(x1 - w * 2.4)} ${f1(y1)} Z" fill="url(#njRaio)" opacity="${r3(op * 0.32 * k)}"/>`;
  }
  return `<g style="mix-blend-mode:screen">${s}</g>`;
}
// Nuvem grande e fofa com o traço de tinta (o gancho: o boneco sentado nela). (x, y): o topo plano onde se senta;
// s: escala (s = 1: ~760 px de largura). o.desfaz (0 a 1): a nuvem se desfaz em fiapos e some.
function nuvemG(x, y, s, t, o = {}) {
  const d = clamp(o.desfaz || 0), r = rng(o.seed || 5);
  const bolas = [[-300, 40, 110], [-190, -10, 140], [-40, -40, 165], [120, -20, 150], [260, 30, 120], [-120, 90, 120], [90, 95, 130], [330, 90, 85], [-330, 110, 80]];
  let fundo = '', frente = '', fio = '';
  bolas.forEach(([bx, by, br], i) => {
    const dx = bx * (1 + d * (0.6 + r() * 0.8)), dy = by - d * (60 + r() * 120) + Math.sin(t * 0.8 + i) * 4, rr = br * (1 - 0.75 * d);
    if (rr < 4) return;
    fundo += `<circle cx="${f1(dx)}" cy="${f1(dy + 14)}" r="${f1(rr + 7)}" fill="${OL}"/>`;
    frente += `<circle cx="${f1(dx)}" cy="${f1(dy)}" r="${f1(rr)}" fill="#FFFFFF"/><circle cx="${f1(dx + rr * 0.18)}" cy="${f1(dy + rr * 0.35)}" r="${f1(rr * 0.72)}" fill="#DCE8F6" opacity="0.7"/>`;
  });
  if (d > 0.05) for (let i = 0; i < 14; i++) {
    const a = r() * PI * 2, L = 120 + r() * 260, x0 = (r() - 0.5) * 600, y0 = (r() - 0.5) * 160;
    fio += `<path d="M ${f1(x0)} ${f1(y0)} q ${f1(Math.cos(a) * L * 0.5)} ${f1(-40 - r() * 60)} ${f1(Math.cos(a) * L * d * 1.6)} ${f1(-L * d)}" fill="none" stroke="#FFFFFF" stroke-width="${f1(10 + r() * 14)}" stroke-linecap="round" opacity="${r3(0.6 * (1 - d))}"/>`;
  }
  return G(x, y, s, `<g opacity="${r3(1 - d * 0.85)}">${fundo}${frente}</g>${fio}`);
}
// harpa (Ap 5:8; 14:2; 15:2), base em (x, y), ~260 px de altura em s = 1
function harpa(x, y, s, rot = 0) {
  let g = `<path d="M -60 0 C -90 -120 -70 -220 10 -250 C 70 -270 110 -230 100 -190 C 70 -170 40 -150 30 -100 L 20 0 Z" fill="none" stroke="${OL}" stroke-width="30" stroke-linejoin="round"/>`;
  g += `<path d="M -60 0 C -90 -120 -70 -220 10 -250 C 70 -270 110 -230 100 -190 C 70 -170 40 -150 30 -100 L 20 0 Z" fill="none" stroke="url(#jzGold)" stroke-width="18" stroke-linejoin="round"/>`;
  // cordas escuras e um fundo claro por trás delas, para lerem contra o céu (brancas sumiam no azul)
  g = `<path d="M -60 0 C -90 -120 -70 -220 10 -250 C 70 -270 110 -230 100 -190 C 70 -170 40 -150 30 -100 L 20 0 Z" fill="#FFF3D2" opacity="0.55"/>` + g;
  for (let i = 0; i < 6; i++) { const x0 = -50 + i * 13; g += `<line x1="${x0}" y1="${-30 - i * 4}" x2="${x0 + 12}" y2="${-215 + i * 14}" stroke="#7A4E12" stroke-width="5" stroke-linecap="round"/>`; }
  return G(x, y, s, g, rot);
}
// régua de altura: de (x, y0) a (x, y1), subindo até k (0 a 1), com o rótulo no alto quando chega
function regua(x, y0, y1, k, rotulo, o = {}) {
  if (k <= 0.004) return '';
  const yt = lerp(y0, y1, E.out(k)), cor = o.cor || '#FFFFFF';
  let g = `<line x1="${x}" y1="${y0}" x2="${x}" y2="${f1(yt)}" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><line x1="${x}" y1="${y0}" x2="${x}" y2="${f1(yt)}" stroke="${cor}" stroke-width="7" stroke-linecap="round"/>`;
  const n = 20;
  for (let i = 0; i <= n; i++) { const y = lerp(y0, y1, i / n); if ((y - yt) * (y1 - y0) > 0) break; const w = i % 5 ? 14 : 28; g += `<line x1="${x}" y1="${f1(y)}" x2="${f1(x + w)}" y2="${f1(y)}" stroke="${cor}" stroke-width="${i % 5 ? 3 : 5}"/>`; }
  g += `<path d="M ${x - 22} ${f1(yt + 30)} L ${x} ${f1(yt)} L ${x + 22} ${f1(yt + 30)}" fill="none" stroke="${cor}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lk = prog(k, 0.85, 1);
  if (lk > 0 && rotulo) g += OP(lk, `<g transform="translate(${x + (o.ladoTexto ?? 40)} ${f1(yt + 30)}) scale(${r3(lerp(1.3, 1, EZ.snap(lk)))})"><text font-family="Anton" font-size="${o.fs || 92}" text-anchor="${(o.ladoTexto ?? 40) < 0 ? 'end' : 'start'}" stroke="#0B0B0B" stroke-width="16" stroke-linejoin="round" fill="none">${rotulo}</text><text font-family="Anton" font-size="${o.fs || 92}" text-anchor="${(o.ladoTexto ?? 40) < 0 ? 'end' : 'start'}" fill="${o.corTexto || '#FFD84A'}">${rotulo}</text></g>`);
  return g;
}
// medida horizontal ou em qualquer direção: seta dupla de A a B com rótulo no meio (o lado do rótulo em o.dx, o.dy)
function medida(A, B, k, rotulo, o = {}) {
  if (k <= 0.004) return '';
  const p = E.out(k), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], a = L2(m, A, p), b = L2(m, B, p), cor = o.cor || '#FFFFFF';
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), ponta = (P, sd) => { const c = Math.cos(ang) * sd, s_ = Math.sin(ang) * sd; return `M ${f1(P[0] - c * 26 - s_ * 16)} ${f1(P[1] - s_ * 26 + c * 16)} L ${f1(P[0])} ${f1(P[1])} L ${f1(P[0] - c * 26 + s_ * 16)} ${f1(P[1] - s_ * 26 - c * 16)}`; };
  let g = `<path d="M ${f1(a[0])} ${f1(a[1])} L ${f1(b[0])} ${f1(b[1])}" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M ${f1(a[0])} ${f1(a[1])} L ${f1(b[0])} ${f1(b[1])}" stroke="${cor}" stroke-width="6" stroke-linecap="round"/>`;
  g += `<path d="${ponta(b, 1)} ${ponta(a, -1)}" fill="none" stroke="${cor}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lk = prog(k, 0.6, 1);
  if (lk > 0 && rotulo) g += OP(lk, `<g transform="translate(${f1(m[0] + (o.dx || 0))} ${f1(m[1] + (o.dy ?? -26))})"><text font-family="Anton" font-size="${o.fs || 64}" text-anchor="middle" stroke="#0B0B0B" stroke-width="13" stroke-linejoin="round" fill="none">${rotulo}</text><text font-family="Anton" font-size="${o.fs || 64}" text-anchor="middle" fill="${o.corTexto || '#FFD84A'}">${rotulo}</text></g>`);
  return g;
}

// ---------------------------------------------------------------- a cidade de fora
// A cidade vista de longe (Ap 21:10-21): um bloco de luz dourada com comprimento, largura e altura iguais (a frente, o lado
// e o topo, em perspectiva leve), a muralha de jaspe no pé com três portas de pérola na frente (três de cada lado, Ap
// 21:13), as portas abertas com a luz saindo (Ap 21:25). (cx, base): o meio do pé da frente; L: o lado da frente em px.
// o.brilho (0 a 1): a aura; o.portas (0 a 1): a luz das portas; o.grade (0 a 1): as linhas de luz na face (estrutura).
// o.medidas (0 a 1): as três setas iguais (comprimento, largura, altura) com o rótulo o.rotulo.
function cidade(cx, base, L, t, o = {}) {
  const x0 = cx - L / 2, x1 = cx + L / 2, y1 = base - L, dx = L * 0.34, dy = -L * 0.22, br = o.brilho ?? 1;
  let s = '';
  if (br > 0.01) s += `<circle cx="${f1(cx + dx * 0.4)}" cy="${f1(base - L * 0.6)}" r="${f1(L * 1.25)}" fill="url(#njLuz)" opacity="${r3(0.8 * br * (0.9 + 0.1 * Math.sin(t * 1.3)))}"/>`;
  // lado direito e topo
  s += `<path d="M ${f1(x1)} ${f1(base)} L ${f1(x1 + dx)} ${f1(base + dy)} L ${f1(x1 + dx)} ${f1(y1 + dy)} L ${f1(x1)} ${f1(y1)} Z" fill="url(#njOuroLado)" ${stk(Math.max(3, L * 0.008))}/>`;
  s += `<path d="M ${f1(x0)} ${f1(y1)} L ${f1(x1)} ${f1(y1)} L ${f1(x1 + dx)} ${f1(y1 + dy)} L ${f1(x0 + dx)} ${f1(y1 + dy)} Z" fill="url(#njOuroTopo)" ${stk(Math.max(3, L * 0.008))}/>`;
  // frente
  s += `<rect x="${f1(x0)}" y="${f1(y1)}" width="${f1(L)}" height="${f1(L)}" fill="url(#njOuro)" ${stk(Math.max(3, L * 0.009))}/>`;
  const gr = o.grade ?? 0.6;
  if (gr > 0.01) {
    let g = '';
    for (let i = 1; i < 6; i++) g += `<line x1="${f1(x0 + (L * i) / 6)}" y1="${f1(y1 + L * 0.02)}" x2="${f1(x0 + (L * i) / 6)}" y2="${f1(base - L * 0.14)}" stroke="#FFFBEA" stroke-width="${f1(L * 0.006)}"/>`;
    for (let i = 1; i < 6; i++) g += `<line x1="${f1(x0 + L * 0.02)}" y1="${f1(y1 + (L * i) / 6)}" x2="${f1(x1 - L * 0.02)}" y2="${f1(y1 + (L * i) / 6)}" stroke="#FFFBEA" stroke-width="${f1(L * 0.004)}"/>`;
    for (let i = 1; i < 4; i++) g += `<line x1="${f1(x1 + (dx * i) / 4)}" y1="${f1(base + (dy * i) / 4 - L * 0.14)}" x2="${f1(x1 + (dx * i) / 4)}" y2="${f1(y1 + (dy * i) / 4)}" stroke="#FFE7A0" stroke-width="${f1(L * 0.004)}"/>`;
    s += OP(gr * (0.55 + 0.15 * Math.sin(t * 1.7)), g);
  }
  // brilho que corre na face
  const sh = ((t * 0.12) % 1.6) - 0.3;
  s += `<path d="M ${f1(x0 + L * sh)} ${f1(y1)} L ${f1(x0 + L * (sh + 0.12))} ${f1(y1)} L ${f1(x0 + L * (sh - 0.1))} ${f1(base)} L ${f1(x0 + L * (sh - 0.22))} ${f1(base)} Z" fill="#FFFFFF" opacity="0.18" clip-path="none"/>`;
  // a muralha de jaspe no pé, com as três portas de pérola
  const mh = L * 0.14, my = base - mh;
  s += `<rect x="${f1(x0 - L * 0.02)}" y="${f1(my)}" width="${f1(L * 1.04)}" height="${f1(mh)}" fill="url(#njJaspe)" ${stk(Math.max(3, L * 0.008))}/>`;
  s += `<path d="M ${f1(x1 + L * 0.02)} ${f1(my)} L ${f1(x1 + dx)} ${f1(my + dy)} L ${f1(x1 + dx)} ${f1(base + dy)} L ${f1(x1 + L * 0.02)} ${f1(base)} Z" fill="#9CCDB4" ${stk(Math.max(3, L * 0.008))}/>`;
  for (let k = 0; k < 9; k++) s += `<line x1="${f1(x0 + (L * (k + 0.5)) / 9)}" y1="${f1(my + mh * 0.1)}" x2="${f1(x0 + (L * (k + 0.5)) / 9)}" y2="${f1(base - mh * 0.1)}" stroke="#FFFFFF" stroke-width="${f1(L * 0.003)}" opacity="0.6"/>`;
  const po = o.portas ?? 1;
  [0.22, 0.5, 0.78].forEach((u) => {
    const px = x0 + L * u, pw_ = L * 0.075, ph = mh * 0.82;
    s += `<path d="M ${f1(px - pw_ * 0.75)} ${f1(base)} L ${f1(px - pw_ * 0.75)} ${f1(base - ph * 0.6)} A ${f1(pw_ * 0.75)} ${f1(pw_ * 0.75)} 0 0 1 ${f1(px + pw_ * 0.75)} ${f1(base - ph * 0.6)} L ${f1(px + pw_ * 0.75)} ${f1(base)} Z" fill="url(#njPerola)" ${stk(Math.max(2, L * 0.006))}/>`;
    s += `<path d="M ${f1(px - pw_ * 0.42)} ${f1(base)} L ${f1(px - pw_ * 0.42)} ${f1(base - ph * 0.55)} A ${f1(pw_ * 0.42)} ${f1(pw_ * 0.42)} 0 0 1 ${f1(px + pw_ * 0.42)} ${f1(base - ph * 0.55)} L ${f1(px + pw_ * 0.42)} ${f1(base)} Z" fill="#FFF8D8"/>`;
    if (po > 0.01) s += `<circle cx="${f1(px)}" cy="${f1(base - ph * 0.3)}" r="${f1(pw_ * 2.2)}" fill="url(#njLuz)" opacity="${r3(0.7 * po)}"/>`;
  });
  const md = o.medidas || 0;
  if (md > 0.01) {
    const off = L * 0.07, fs = Math.max(40, L * 0.07);
    s += medida([x0, base + off], [x1, base + off], prog(md, 0, 0.5), o.rotulo, { fs, dy: fs * 1.1 });
    s += medida([x1 + dx + off * 0.7, base + dy], [x1 + dx + off * 0.7, y1 + dy], prog(md, 0.25, 0.75), o.rotulo, { fs, dx: fs * 1.6, dy: 0 });
    s += medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], prog(md, 0.5, 1), o.rotulo, { fs, dx: -fs * 0.6, dy: -fs * 0.5 });
  }
  return s;
}

// ---------------------------------------------------------------- a porta de pérola de perto
// Uma porta da cidade de perto (Ap 21:21; 21:12; 21:25): o arco inteiro de uma pérola só, com o nácar mudando de cor,
// na muralha de jaspe; a passagem aberta, com a luz de dentro. Em cima, uma faixa com o nome gravado (o.nome: 0 a 1;
// traço sem letra legível: a Bíblia diz que os nomes estão lá, não como eram escritos). (x, y): o chão no meio da
// passagem; s = 1: arco de ~700 px de altura.
function portaPerola(x, y, s, t, o = {}) {
  let g = `<rect x="-1800" y="-1000" width="3600" height="1100" fill="url(#njJaspe)"/>`;
  for (let i = -8; i <= 8; i++) g += `<line x1="${i * 220}" y1="-1000" x2="${i * 220}" y2="0" stroke="#FFFFFF" stroke-width="5" opacity="0.5"/>`;
  for (let j = 1; j < 5; j++) g += `<line x1="-1800" y1="${-j * 200}" x2="1800" y2="${-j * 200}" stroke="#7FB89C" stroke-width="4" opacity="0.5"/>`;
  const R = 330, Ri = 205;
  // a luz da passagem (as portas nunca fecham)
  g += `<path d="M ${-Ri} 0 L ${-Ri} -330 A ${Ri} ${Ri} 0 0 1 ${Ri} -330 L ${Ri} 0 Z" fill="url(#njGloria)"/>`;
  g += `<circle cx="0" cy="-260" r="420" fill="url(#njLuz)" opacity="${r3(0.85 * (o.luz ?? 1) * (0.9 + 0.1 * Math.sin(t * 2)))}"/>`;
  // o arco de pérola
  const arco = `M ${-R} 0 L ${-R} -330 A ${R} ${R} 0 0 1 ${R} -330 L ${R} 0 L ${Ri} 0 L ${Ri} -330 A ${Ri} ${Ri} 0 0 0 ${-Ri} -330 L ${-Ri} 0 Z`;
  g += `<path d="${arco}" fill="url(#njPerola)" ${stk(9)}/>`;
  const fl = (t * 0.35) % 1;
  g += `<path d="${arco}" fill="none" stroke="#C8E4FF" stroke-width="22" opacity="0.35" stroke-dasharray="120 900" stroke-dashoffset="${f1(-fl * 1020)}"/>`;
  g += `<path d="${arco}" fill="none" stroke="#FFD9E8" stroke-width="16" opacity="0.35" stroke-dasharray="80 940" stroke-dashoffset="${f1(-fl * 1020 - 400)}"/>`;
  g += `<path d="M ${-R + 40} -60 L ${-R + 40} -330 A ${R - 40} ${R - 40} 0 0 1 -60 ${-R - 290}" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="0.8"/>`;
  const nm = o.nome || 0;
  if (nm > 0.01) {
    g += OP(nm, `<rect x="-190" y="-760" width="380" height="80" rx="16" fill="#E8D49A" ${stk(7)}/>` + `<path d="M -150 -722 q 20 -18 40 0 t 40 0 M -50 -712 l 10 -26 l 10 26 M -10 -738 q 30 24 60 0 M 70 -738 l 0 26 q 20 -10 40 0" fill="none" stroke="#7A5A2A" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${r3(1 - nm)}"/>`);
  }
  return G(x, y, s, g);
}

// ---------------------------------------------------------------- dentro da cidade: a rua de ouro, o rio, a árvore
// Vista de dentro, em perspectiva central (o ponto de fuga em (960, VY)): a luz por toda parte, sem sol (Ap 21:23); a
// rua de ouro como vidro (Ap 21:21) com reflexos; o.rio (0 a 1): o rio de cristal que sai da luz no fundo pelo meio da
// rua (Ap 22:1-2); o.arvores (0 a 1): a árvore da vida dos dois lados do rio, uma fileira de cada lado, frutos e
// folhas; o.vazio (0 a 1): marca o centro vazio, sem templo (Ap 21:22: só a luz no lugar onde se esperaria um prédio).
// o.portas: as portas abertas ao longe, nos lados. Devolve o cenário (desenhe gente por cima).
function ruaOuro(t, o = {}) {
  const VY = o.vy ?? 430, X = 960;
  let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`;
  s += `<circle cx="${X}" cy="${VY - 60}" r="1100" fill="url(#njLuz)" opacity="${r3(0.95 * (0.92 + 0.08 * Math.sin(t * 1.1)))}"/>`;
  s += raiosLuz(t, X, VY - 80, 0.6, 3.2, 13, 1600);
  // os prédios dos lados, de ouro, sumindo no fundo
  [-1, 1].forEach((sd) => {
    for (let i = 0; i < 7; i++) {
      const k0 = i / 7, k1 = (i + 0.8) / 7, xa = X + sd * lerp(1300, 140, k0), xb = X + sd * lerp(1300, 140, k1);
      const ha = lerp(900, 120, k0), hb = lerp(900, 120, k1);
      s += `<path d="M ${f1(xa)} ${f1(VY + lerp(700, 0, k0))} L ${f1(xa)} ${f1(VY - ha)} L ${f1(xb)} ${f1(VY - hb)} L ${f1(xb)} ${f1(VY + lerp(700, 0, k1))} Z" fill="${i % 2 ? '#F6D27A' : '#F0C460'}" ${stk(lerp(6, 2, k0))} opacity="${r3(lerp(1, 0.55, k0))}"/>`;
      if (o.portas) { const xm = (xa + xb) / 2, ym = VY + lerp(700, 0, (k0 + k1) / 2), pw_ = Math.abs(xb - xa) * 0.28, ph = lerp(260, 40, k0); s += `<path d="M ${f1(xm - pw_)} ${f1(ym)} L ${f1(xm - pw_)} ${f1(ym - ph * 0.7)} A ${f1(pw_)} ${f1(pw_)} 0 0 1 ${f1(xm + pw_)} ${f1(ym - ph * 0.7)} L ${f1(xm + pw_)} ${f1(ym)} Z" fill="#FFF9E2" ${stk(lerp(5, 2, k0))}/>`; }
    }
  });
  // a rua de ouro
  s += `<path d="M ${X - 40} ${VY} L ${X + 40} ${VY} L ${X + 1700} 1500 L ${X - 1700} 1500 Z" fill="url(#njRua)"/>`;
  for (let i = 0; i < 9; i++) { const k = ((i / 9) + t * 0.04) % 1, y = VY + Math.pow(k, 2.2) * 1100; s += `<line x1="${f1(X - 40 - (y - VY) * 1.55)}" y1="${f1(y)}" x2="${f1(X + 40 + (y - VY) * 1.55)}" y2="${f1(y)}" stroke="#FFF6D0" stroke-width="${f1(2 + k * 8)}" opacity="0.55"/>`; }
  s += `<path d="M ${X - 40} ${VY} L ${X - 1700} 1500 M ${X + 40} ${VY} L ${X + 1700} 1500" stroke="${OL}" stroke-width="5"/>`;
  // reflexo (como vidro transparente)
  s += `<path d="M ${X - 20} ${VY + 10} L ${X + 20} ${VY + 10} L ${X + 260} 1500 L ${X - 260} 1500 Z" fill="#FFFFFF" opacity="0.22"/>`;
  const rio = o.rio || 0;
  if (rio > 0.01) {
    const yr = VY + (1500 - VY) * E.out(rio);
    const largura = (y) => lerp(10, 520, (y - VY) / (1500 - VY));
    s += `<path d="M ${X - 10} ${VY} L ${X + 10} ${VY} L ${f1(X + largura(yr))} ${f1(yr)} L ${f1(X - largura(yr))} ${f1(yr)} Z" fill="url(#njRio)" ${stk(4)}/>`;
    for (let i = 0; i < 10; i++) { const k = ((i / 10) + t * 0.18) % 1, y = VY + Math.pow(k, 1.8) * (yr - VY), w = largura(y) * 0.6; s += `<path d="M ${f1(X - w)} ${f1(y)} q ${f1(w * 0.5)} ${f1(-6 - k * 10)} ${f1(w)} 0 t ${f1(w)} 0" fill="none" stroke="#FFFFFF" stroke-width="${f1(2 + k * 6)}" opacity="${r3(0.75 * (1 - k * 0.4))}"/>`; }
  }
  const av = o.arvores || 0;
  if (av > 0.01) {
    const fil = [];
    for (let i = 5; i >= 0; i--) [-1, 1].forEach((sd) => fil.push([i, sd]));
    fil.forEach(([i, sd]) => {
      const k = i / 6, y = VY + 70 + Math.pow(1 - k, 2.1) * 760, sc = lerp(0.12, 1.15, Math.pow(1 - k, 2.1)), x = X + sd * (lerp(10, 520, (y - VY) / (1500 - VY)) + 120 * sc);
      const ap = clamp(av * 1.6 - k * 0.6);
      if (ap > 0.01) s += arvoreVida(x, y, sc * E.out(ap), t, { seed: i * 2 + (sd > 0 ? 1 : 0), folhas: o.folhas || 0, frutos: o.frutos ?? 1 });
    });
  }
  const vz = o.vazio || 0;
  if (vz > 0.01) s += `<g style="mix-blend-mode:screen"><ellipse cx="${X}" cy="${VY - 40}" rx="${f1(260 + 40 * Math.sin(t * 2))}" ry="320" fill="url(#njLuz)" opacity="${r3(vz)}"/></g>`;
  return s;
}
// A árvore da vida (Ap 22:2; Gn 2:9): tronco com o traço de tinta, copa redonda, frutos de cores diferentes (dá fruto
// todos os meses) e folhas; o.folhas (0 a 1): as folhas brilham (servem para a cura das nações). Pé em (x, y); s = 1:
// ~520 px de altura. o.fogo: (Éden) nada; o.seed muda o desenho.
function arvoreVida(x, y, s, t, o = {}) {
  const r = rng(30 + (o.seed || 0)), bal = Math.sin(t * 0.9 + (o.seed || 0)) * 3;
  let g = `<path d="M -34 0 C -30 -120 -46 -200 -20 -280 L 20 -280 C 42 -200 30 -120 36 0 Z" fill="#8A5A36" ${stk(7)}/>`;
  g += `<path d="M -8 -250 C -60 -300 -120 -300 -160 -340 M 10 -260 C 60 -300 120 -310 150 -350" fill="none" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><path d="M -8 -250 C -60 -300 -120 -300 -160 -340 M 10 -260 C 60 -300 120 -310 150 -350" fill="none" stroke="${OL}" stroke-width="30" stroke-linecap="round" opacity="0"/>`;
  const copa = [[-150, -360, 120], [0, -420, 150], [150, -360, 120], [-80, -300, 110], [90, -300, 110]];
  g += `<g transform="rotate(${f1(bal)} 0 -280)">`;
  copa.forEach(([cx, cy, cr]) => (g += `<circle cx="${cx}" cy="${cy + 10}" r="${cr + 6}" fill="${OL}"/>`));
  copa.forEach(([cx, cy, cr], i) => (g += `<circle cx="${cx}" cy="${cy}" r="${cr}" fill="${['#5E9A4A', '#6FAE54', '#5A9446', '#68A650', '#5E9E4C'][i]}"/>`));
  copa.forEach(([cx, cy, cr]) => (g += `<circle cx="${cx - cr * 0.25}" cy="${cy - cr * 0.3}" r="${cr * 0.5}" fill="#8CC86A" opacity="0.5"/>`));
  const fo = o.folhas || 0;
  for (let i = 0; i < 22; i++) {
    const a = r() * PI * 2, d = r() * 0.85, c = copa[i % 5], fx = c[0] + Math.cos(a) * c[2] * d, fy = c[1] + Math.sin(a) * c[2] * d;
    if (i % 2 === 0 && (o.frutos ?? 1) > 0.01) g += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="17" fill="${['#E2574C', '#F2A23A', '#C94A8A', '#F4D04A', '#8A5ACF', '#E86A3A'][i % 6]}" ${stk(4)}/>`;
    else if (fo > 0.01) g += `<path d="M ${f1(fx)} ${f1(fy)} q 14 -16 28 0 q -14 16 -28 0 Z" fill="#E9FFD0" opacity="${r3(fo * (0.6 + 0.4 * Math.sin(t * 3 + i)))}"/>`;
  }
  if (fo > 0.01) g += `<circle cx="0" cy="-360" r="300" fill="url(#jzGlowW)" opacity="${r3(0.35 * fo)}"/>`;
  g += `</g>`;
  return G(x, y, s, g);
}

// ---------------------------------------------------------------- personagens deste episódio
// João velho (Ap 1:9): cabelo e barba brancos, manto cinza-marrom
const JOAO_V = { skin: '#C9926A', hair: '#EDEAE4', browCol: '#C8C2B8', hairType: 'wild', beard: true, beardLen: 34, robe: '#7A6A5C', cloak: '#5A4C42', sash: '#B49A6A', shoe: '#4A3222' };
// o anjo (Ap 21:9): roupa branca, a luz em volta; sem asas (o texto não descreve este anjo)
const ANJO = { skin: '#E0AC69', hair: '#3A2A22', hairType: 'short', robe: '#FFFFFF', sash: '#F2D27A', trim: '#F2D27A', shoe: '#F2EBDC', blush: 0.15 };
// Adão e Eva depois de comer (Gn 3:7-8): a roupa de folhas de figueira vira uma túnica verde simples
const ADAO = { skin: '#B98256', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 10, robe: '#5E8A44', sash: '#4A6A34', shoe: '#B98256' };
const EVA = { skin: '#D7A577', hair: '#3A2418', hairType: 'jez', robe: '#6E9A4E', sash: '#4A6A34', shoe: '#D7A577', blush: 0.3 };
// o sumo sacerdote (Êx 28): manto azul, o turbante com a lâmina de ouro e o peitoral com doze pedras (desenhe por
// cima: peitoral(x, y, s))
const SUMO_SAC = { skin: '#C08A5C', hair: '#3A2A22', hairType: 'cloth', cloth: '#F4EEDC', band: '#E8C55A', beard: true, beardLen: 22, robe: '#2E4C8E', sash: '#C9A45A', trim: '#E8C55A', shoe: '#E8E0CC' };
// Moisés (Êx 33): velho, barba grisalha, cajado
const MOISES = { skin: '#B98256', hair: '#BDB6AC', browCol: '#9A928A', hairType: 'cloth', cloth: '#D8C9A8', band: '#7A6248', beard: true, beardLen: 30, robe: '#8A6A4A', cloak: '#6A4E36', sash: '#C9A45A', shoe: '#4A3222' };
// o peitoral do sumo sacerdote com as doze pedras (Êx 28:17-21), no peito do fig (coordenadas do fig: x 0, y -230)
function peitoral(op = 1) {
  const cores = ['#C94A4A', '#E8C55A', '#3E9A6A', '#E86A3A', '#2E6ACF', '#F2F2F2', '#E89A3A', '#9AA6B6', '#8A4ACF', '#E8D49A', '#3A3A3A', '#4ABFA6'];
  let g = `<rect x="-46" y="-268" width="92" height="118" rx="8" fill="#E8C55A" ${stk(5)}/>`;
  cores.forEach((c, i) => (g += `<circle cx="${-27 + (i % 3) * 27}" cy="${-249 + Math.floor(i / 3) * 27}" r="10" fill="${c}" ${stk(3)}/>`));
  return OP(op, g);
}
// rolo de pergaminho aberto, centro em (x, y), escala s (s = 1: 300 × 170); k (0 a 1): as linhas escritas até ali
function rolo(x, y, s, k = 1, rot = 0) {
  let g = `<rect x="-140" y="-80" width="280" height="160" fill="#F2E4C4" ${stk(5)}/>`;
  g += `<rect x="-164" y="-92" width="34" height="184" rx="17" fill="#C9A46A" ${stk(5)}/><rect x="130" y="-92" width="34" height="184" rx="17" fill="#C9A46A" ${stk(5)}/>`;
  for (let i = 0; i < 6; i++) { const w = 200 * clamp(k * 6 - i); if (w > 1) g += `<path d="M -110 ${-52 + i * 22} l ${f1(w)} 0" stroke="#6A4A2A" stroke-width="4" stroke-dasharray="14 6" stroke-linecap="round"/>`; }
  return G(x, y, s, g, rot);
}
// pena de escrever (cálamo), ponta em (0, 0)
const pena = (x, y, s, rot = -30) => G(x, y, s, `<path d="M 0 0 L 8 -40 C 30 -110 60 -150 70 -190 C 40 -160 20 -110 4 -42 Z" fill="#F2EEE4" ${stk(4)}/><line x1="0" y1="0" x2="40" y2="-150" stroke="#9A8A7A" stroke-width="3"/>`, rot);
// Patmos (Ap 1:9): a ilha de pedra no fim da tarde, o mar atrás. o.hora: 'tarde' (padrão) ou 'noite'. Chão em y 860.
function patmos(t, o = {}) {
  const hora = o.hora || 'tarde';
  let s = ceu(hora === 'noite' ? 'noite' : 'tarde', t, { solX: o.solX ?? 1520, solY: o.solY ?? 470, lua: false });
  s += marGal ? marGal(t, { hora, y: 560 }) : '';
  s += `<path d="M -800 860 C -200 760 300 700 900 720 C 1400 740 1900 780 2700 760 L 2700 1600 L -800 1600 Z" fill="${hora === 'noite' ? '#3E3A4C' : '#8A7058'}" ${stk(6)}/>`;
  s += pedra(1660, 790, 520, 240, hora === 'noite' ? '#4A4458' : '#9A8068', 7) + pedra(-120, 830, 600, 260, hora === 'noite' ? '#3E3A4C' : '#86705A', 9);
  return s;
}

// ---------------------------------------------------------------- Éden e querubins
// O jardim à tarde (Gn 3:8: "na brisa do dia"): árvores, arbustos, luz dourada baixa. Chão em y 820.
function jardim(t, o = {}) {
  let s = ceu('tarde', t, { solX: o.solX ?? 1600, solY: 380 });
  s += `<path d="M -800 820 C -200 780 600 800 1200 790 C 1700 780 2200 800 2700 810 L 2700 1600 L -800 1600 Z" fill="#6E9A4E" ${stk(6)}/>`;
  [[-260, 800, 0.9, 1], [180, 790, 0.7, 2], [1400, 790, 0.75, 3], [1880, 800, 1.0, 4], [2300, 810, 0.8, 5]].forEach(([x, y, k, sd]) => (s += arvoreVida(x, y, k, t, { seed: sd + 20, frutos: 0.6 })));
  return s;
}
// arbusto (para Adão e Eva se esconderem), base em (x, y), s = 1: ~520 de largura
function arbusto(x, y, s, t, seed = 1) {
  const r = rng(seed), bal = Math.sin(t * 1.2 + seed) * 4;
  const B = [[-200, -90, 120], [-70, -160, 150], [90, -150, 140], [210, -80, 110], [0, -60, 130]];
  let g = '';
  B.forEach(([bx, by, br]) => (g += `<circle cx="${bx}" cy="${by + 9}" r="${br + 6}" fill="${OL}"/>`));
  B.forEach(([bx, by, br], i) => (g += `<circle cx="${bx + (i % 2 ? bal : -bal)}" cy="${by}" r="${br}" fill="${['#4E7E3C', '#5A8C44', '#4A7638', '#568A42', '#5E9248'][i]}"/>`));
  for (let i = 0; i < 16; i++) g += `<path d="M ${f1((r() - 0.5) * 420)} ${f1(-40 - r() * 220)} q 12 -14 24 0" fill="none" stroke="#3A5E2C" stroke-width="4" stroke-linecap="round"/>`;
  return G(x, y, s, g);
}
// A espada flamejante que se movia (Gn 3:24): lâmina com fogo, girando devagar em volta do punho em (x, y)
function espadaFogo(x, y, s, t, rot = 0) {
  const a = rot + Math.sin(t * 1.6) * 14;
  let g = `<path d="M -10 0 L -10 -360 L 0 -400 L 10 -360 L 10 0 Z" fill="#E8EEF4" ${stk(5)}/><rect x="-46" y="-4" width="92" height="18" rx="8" fill="#C9A45A" ${stk(5)}/><rect x="-9" y="14" width="18" height="70" rx="7" fill="#6A4A2A" ${stk(5)}/>`;
  for (let i = 0; i < 7; i++) { const yy = -60 - i * 50, h = 70 + 20 * Math.sin(t * 9 + i * 1.3), lean = Math.sin(t * 7 + i) * 10; g += _lingua(i % 2 ? 14 : -14, yy, 22, h, lean, i % 3 ? '#FF9A2A' : '#FFD24A'); }
  g += `<circle cx="0" cy="-200" r="260" fill="url(#pnFogo)" opacity="0.45"/>`;
  return G(x, y, s, g, a);
}

// ---------------------------------------------------------------- o Lugar Santíssimo
// A sala de dentro do templo de Salomão (1 Rs 6:16-20): comprimento, largura e altura iguais (9 m), revestida de ouro, em
// perspectiva de um ponto, com a arca e os querubins (1 Rs 6:23-28; 8:6) e a luz baixa. o.medidas (0 a 1): as três setas
// "9 M"; o.veu (0 a 1): o véu na frente, fechado (Êx 26:33; 2 Cr 3:14). (cx, cy): o centro da parede do fundo; L: o lado
// da parede do fundo; P: a profundidade da perspectiva (quanto a frente abre).
function salaSantissima(t, o = {}) {
  const cx = o.cx ?? 960, cy = o.cy ?? 470, L = o.L ?? 380, P = o.P ?? 2.3;
  const b0 = [cx - L / 2, cy - L / 2], b1 = [cx + L / 2, cy + L / 2], f0 = [cx - (L * P) / 2, cy - (L * P) / 2], f1_ = [cx + (L * P) / 2, cy + (L * P) / 2];
  let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#1A120A"/>`;
  const quad = (a, b, c, d, fill) => `<path d="M ${f1(a[0])} ${f1(a[1])} L ${f1(b[0])} ${f1(b[1])} L ${f1(c[0])} ${f1(c[1])} L ${f1(d[0])} ${f1(d[1])} Z" fill="${fill}" ${stk(6)}/>`;
  s += quad([f0[0], f0[1]], [f1_[0], f0[1]], [b1[0], b0[1]], [b0[0], b0[1]], '#B98A3A');                    // teto
  s += quad([f0[0], f1_[1]], [f1_[0], f1_[1]], [b1[0], b1[1]], [b0[0], b1[1]], '#C9963E');                  // chão
  s += quad([f0[0], f0[1]], [b0[0], b0[1]], [b0[0], b1[1]], [f0[0], f1_[1]], '#D8A846');                    // parede esquerda
  s += quad([f1_[0], f0[1]], [b1[0], b0[1]], [b1[0], b1[1]], [f1_[0], f1_[1]], '#CE9E40');                  // parede direita
  s += `<rect x="${f1(b0[0])}" y="${f1(b0[1])}" width="${L}" height="${L}" fill="url(#njOuro)" ${stk(6)}/>`;  // fundo
  // entalhes de querubins, palmeiras e flores nas paredes (1 Rs 6:29), só o traço
  for (let i = 0; i < 3; i++) s += querubim(b0[0] + L * (0.2 + i * 0.3), b0[1] + L * 0.62, L * 0.0014, { col: '#FFF0B8', sombra: '#9A6A2A' });
  const luz = o.luz ?? 0.7;
  s += `<circle cx="${cx}" cy="${f1(cy + L * 0.25)}" r="${f1(L * 1.6)}" fill="url(#njLuz)" opacity="${r3(luz * (0.85 + 0.15 * Math.sin(t * 2)))}"/>`;
  // a arca com os dois querubins na tampa (Êx 25:10-22), no meio do chão
  const ax = cx, ay = cy + L * 0.42, as = L / 380;
  s += G(ax, ay, as * 0.9, `<rect x="-120" y="-90" width="240" height="90" fill="url(#jzGold)" ${stk(6)}/><rect x="-130" y="-104" width="260" height="20" fill="#F4D66A" ${stk(5)}/>` +
    `<path d="M -110 -104 C -120 -170 -60 -200 -20 -150 M 110 -104 C 120 -170 60 -200 20 -150" fill="none" stroke="#F4D66A" stroke-width="16" stroke-linecap="round"/><path d="M -110 -104 C -120 -170 -60 -200 -20 -150 M 110 -104 C 120 -170 60 -200 20 -150" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round" opacity="0.8"/>` +
    `<line x1="-180" y1="-40" x2="180" y2="-40" stroke="#8A6A3A" stroke-width="12" stroke-linecap="round"/>`);
  const md = o.medidas || 0;
  if (md > 0.01) {
    const rot = o.rotulo || '9 M', fs = Math.max(48, L * 0.17);
    s += medida([b0[0], b1[1] + 24], [b1[0], b1[1] + 24], prog(md, 0, 0.45), rot, { fs, dy: fs * 1.05 });
    s += medida([b1[0] + 26, b1[1]], [b1[0] + 26, b0[1]], prog(md, 0.25, 0.7), rot, { fs, dx: fs * 1.25, dy: fs * 0.35 });
    s += medida([b0[0] - 20, b1[1] + 20], [f0[0] + (b0[0] - f0[0]) * 0.45 - 20, b1[1] + (f1_[1] - b1[1]) * 0.45 + 20], prog(md, 0.5, 1), rot, { fs, dx: -fs * 1.1, dy: fs * 0.2 });
  }
  const vu = o.veu || 0;
  if (vu > 0.01) s += OP(vu, veil(0, f0[0] - 100, f1_[0] + 100, f0[1] - 60, f1_[1] + 60, { id: 'njVeu' + (UID++), querubins: 1, linho: true }));
  return s;
}

// ---------------------------------------------------------------- o livro da vida
// O livro aberto (Ap 21:27), com linhas de nomes (traços, sem letra legível) que acendem uma a uma até k; centro em (x, y)
function livroVida(x, y, s, t, k = 1) {
  let g = `<path d="M -420 -230 Q -210 -270 0 -220 Q 210 -270 420 -230 L 420 230 Q 210 190 0 240 Q -210 190 -420 230 Z" fill="#7A2E2A" ${stk(8)}/>`;
  g += `<path d="M -400 -214 Q -200 -250 -6 -206 L -6 222 Q -200 178 -400 214 Z" fill="#FBF3DE" ${stk(6)}/><path d="M 400 -214 Q 200 -250 6 -206 L 6 222 Q 200 178 400 214 Z" fill="#FBF3DE" ${stk(6)}/>`;
  const r = rng(17);
  for (let i = 0; i < 16; i++) {
    const sd = i < 8 ? -1 : 1, row = i % 8, yy = -170 + row * 46, w = 220 + r() * 100, kk = clamp(k * 16 - i);
    if (kk > 0) g += `<path d="M ${sd < 0 ? -360 : 50} ${yy} l ${f1(w * kk)} ${f1(-4 * kk)}" stroke="#3A2A1E" stroke-width="7" stroke-linecap="round"/>` + (kk < 1 ? `<circle cx="${f1((sd < 0 ? -360 : 50) + w * kk)}" cy="${yy}" r="22" fill="url(#jzGlowW)" opacity="0.9"/>` : '');
  }
  g += `<circle cx="0" cy="0" r="520" fill="url(#jzGlowW)" opacity="${r3(0.18 + 0.06 * Math.sin(t * 2))}"/>`;
  return G(x, y, s, g);
}

// ---------------------------------------------------------------- a luz do trono (Deus não aparece como figura)
// A luz do trono (Ap 21:3; 22:1): um clarão com raios e um anel suave; fala (0 a 1) faz a luz pulsar com a voz.
function luzTrono(x, y, s, t, fala = 0) {
  const k = 0.85 + 0.15 * Math.sin(t * 1.4) + 0.25 * fala;
  // sem disco de borda dura: luz que se espalha, com um brilho em cruz, para não ser lida como o sol (o vídeo diz que a
  // cidade "não precisa de sol nem de lua", Ap 21:23)
  return raiosLuz(t, x, y, 0.8 * k, 6.2, 16, 1500 * s) + `<circle cx="${x}" cy="${y}" r="${f1(620 * s * k)}" fill="url(#njLuz)"/>` +
    `<circle cx="${x}" cy="${y}" r="${f1(260 * s * k)}" fill="url(#njLuz)"/>` +
    `<g filter="url(#njBlur)" opacity="${r3(Math.min(1, 0.75 * k))}"><ellipse cx="${x}" cy="${y}" rx="${f1(760 * s * k)}" ry="${f1(9 * s + 3)}" fill="#FFFDF4"/>` +
    `<ellipse cx="${x}" cy="${y}" rx="${f1(9 * s + 3)}" ry="${f1(430 * s * k)}" fill="#FFFDF4"/><circle cx="${x}" cy="${y}" r="${f1(60 * s)}" fill="#FFFFFF"/></g>`;
}

// ---------------------------------------------------------------- cartão de cada uma das 5 coisas que João viu
// Como o momento() do Pedro, com cinco selos: os de antes acesos, o de agora batendo com um anel (em t0 + 0,3 s: som
// 'marca' + 'tambor'), os que faltam tracejados; embaixo, o nome da coisa, palavra por palavra (até t0 + 1,1 s).
function coisa(t, t0, n, titulo) {
  const T = t - t0, [tx, ty] = tremor(t, t0 + 0.3, 9, 0.3);
  let s = _fundoCartao(t, T, 51 + n);
  for (let i = 1; i <= 5; i++) {
    const x = 960 + (i - 3) * 220, y = 300;
    if (i < n) s += seloN(x, y, 0.5, i);
    else if (i === n) {
      const tn = t0 + 0.3;
      if (t >= tn - 0.12) { const an = prog(t, tn, tn + 0.55); if (an < 1) s += `<circle cx="${x}" cy="${y}" r="${f1(64 + 120 * an)}" fill="none" stroke="#FFE08A" stroke-width="${f1(10 * (1 - an))}" opacity="${r3(1 - an)}"/>`; s += brilho(x, y, 180, 0.5) + seloN(x, y, 0.5 * lerp(2.2, 1.12, EZ.snap(prog(t, tn - 0.12, tn + 0.06))) * (1 + 0.04 * Math.sin(T * 4)), i); }
      else s += `<circle cx="${x}" cy="${y}" r="62" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.6"/>`;
    } else s += `<circle cx="${x}" cy="${y}" r="62" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${y}" r="62" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.45"/>`;
  }
  const ws = titulo.split(' ');
  let txt = '';
  ws.forEach((w, k) => { const a = clamp(prog(T, 0.45 + (k / ws.length) * 0.6, 0.6 + (k / ws.length) * 0.6)); txt += `<tspan opacity="${r3(a)}">${w} </tspan>`; });
  s += `<text x="960" y="640" text-anchor="middle" font-family="Gasoek One" font-size="${titulo.length > 14 ? 104 : 130}" fill="#FFF6E8" stroke="#1E1418" stroke-width="12" paint-order="stroke">${txt}</text>`;
  const z = 1 + 0.045 * prog(T, 0, 3) + 0.03 * (1 - EZ.snap(prog(T, 0.2, 0.4)));
  return O_(cam(s, 960, 540, z, tx, ty), { vig: 1.3 });
}
// Os dois selos das lojas dentro do vídeo (pausa do app e chamada do fim), em HTML por cima da cena: "Baixar na App
// Store" primeiro, o da Google Play na mesma altura visível, e as linhas de marca embaixo (a legenda escreve "Android",
// e o Google pede a linha da marca). (x, y): o centro da fileira no quadro; t0: quando entram; h: a altura do selo da
// Apple. Devolve o html (some junto com a cena).
function selosNoVideo(t, t0, x = 960, y = 300, h = 110) {
  const lt = t - t0;
  if (lt < 0) return '';
  const lg = E.out(prog(lt, 0.5, 0.9));
  return `<div style="position:absolute;left:${f1(x - 600)}px;width:1200px;top:${f1(y - h * 0.65)}px;text-align:center">${selosLojas(lt, h)}` +
    `<div style="margin-top:14px;font:500 19px/1.35 Geist;color:#F4EEE2;text-shadow:0 1px 3px #000;opacity:${r3(lg)}">Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play, o logotipo do Google Play e Android são marcas da Google LLC.</div></div>`;
}

// ====================================================================== 14. quatro cavaleiros (Apocalipse 4 a 8)
// Peças deste episódio. Regras: Deus não aparece como figura (o trono é luz); os cavaleiros são silhuetas com contorno
// de luz (o texto não descreve o rosto de nenhum, só o cavalo, o que carregam e o nome do quarto); o Cordeiro é um
// cordeiro de verdade, de pé, com uma marca escura no pescoço ("parecia ter sido morto", Ap 5:6); nada na tela que o
// texto não diga.
const QC_DEFS = `<defs>
  <linearGradient id="qcCosmo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07060F"/><stop offset="0.55" stop-color="#171230"/><stop offset="1" stop-color="#2A1C3A"/></linearGradient>
  <radialGradient id="qcTrono" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/><stop offset="0.25" stop-color="#FFF6D2" stop-opacity="0.95"/><stop offset="0.6" stop-color="#FFD978" stop-opacity="0.45"/><stop offset="1" stop-color="#FFB84A" stop-opacity="0"/></radialGradient>
  <radialGradient id="qcEsm" cx="50%" cy="50%" r="50%"><stop offset="0.7" stop-color="#3FE0A0" stop-opacity="0"/><stop offset="0.86" stop-color="#3FE0A0" stop-opacity="0.55"/><stop offset="1" stop-color="#3FE0A0" stop-opacity="0"/></radialGradient>
  <radialGradient id="qcCera" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#E0505A"/><stop offset="0.6" stop-color="#9C1E2A"/><stop offset="1" stop-color="#5A0E16"/></radialGradient>
  <linearGradient id="qcPerg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3E3BE"/><stop offset="1" stop-color="#C9A877"/></linearGradient>
  <linearGradient id="qcOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE68A"/><stop offset="0.5" stop-color="#E0A93A"/><stop offset="1" stop-color="#A2701E"/></linearGradient>
  <filter id="qcBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
  <radialGradient id="qcVela" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE9B0" stop-opacity="0.9"/><stop offset="1" stop-color="#FF9A3A" stop-opacity="0"/></radialGradient>
</defs>`;
const QC = (svg, o = {}) => out(PN_DEFS + NJ_DEFS + QC_DEFS + svg, o);

// Cor de cada cavalo (Ap 6): branco, vermelho, preto, amarelo (o "pálido" das outras versões; a NVI diz amarelo).
const CAVALO = { branco: '#ECE6DA', vermelho: '#B23A2E', preto: '#24202A', amarelo: '#C9B45E' };
// O cavaleiro, em silhueta: túnica escura com capuz.
const RIDER = { skin: '#2A2230', hair: '#1A1420', hairType: 'short', robe: '#1E1826', sash: '#2E2636', shoe: '#120E16' };
// capuz e capa do cavaleiro (coordenadas do boneco: cabeça em (0, -398), ombros em y -292); vento: fase da capa
function capuz(cor, vento = 0, t = 0) {
  const w = Math.sin(t * 6 + vento) * 18, w2 = Math.sin(t * 6 + vento + 1.2) * 26;
  const capa = `<path d="M -40 -300 C -120 -290 -200 ${f1(-250 + w)} ${f1(-300 + w2 * 0.4)} ${f1(-190 + w2)} C -250 ${f1(-160 + w)} -170 -150 -70 -170 Z" fill="${cor}" ${stk(6)}/>`;
  const hood = `<path d="M -84 -360 C -96 -440 -40 -492 20 -484 C 70 -478 100 -440 96 -396 L 84 -380 C 70 -430 20 -452 -20 -440 C -50 -430 -66 -400 -60 -350 Z" fill="${cor}" ${stk(6)}/><path d="M -84 -360 C -110 -400 -150 ${f1(-420 + w * 0.5)} ${f1(-170 + w * 0.3)} ${f1(-400 + w)} C -130 -380 -100 -350 -70 -330 Z" fill="${cor}" ${stk(5)}/>`;
  return { capa, hood };
}

// céu do Apocalipse: escuro, com estrelas e uma névoa colorida. o.cor (névoa), o.estrelas (0 a 1), o.seed, o.luz: [x, y, r, op]
function ceuApoc(t, o = {}) {
  let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#qcCosmo)"/>`;
  const r = rng(o.seed || 21), est = o.estrelas ?? 1;
  if (est > 0.01) for (let i = 0; i < 160; i++) { const x = -500 + r() * 2920, y = -400 + r() * 1500, k = 0.45 + 0.55 * Math.sin(t * (0.8 + r() * 2.4) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1 + r() * 2.4)}" fill="#F3EEDC" opacity="${r3(est * k * (0.35 + r() * 0.65))}"/>`; }
  const nv = o.cor || '#5A3A8A';
  s += `<g filter="url(#njBlur)" opacity="${r3(o.nevoa ?? 0.5)}"><ellipse cx="${f1(400 + Math.sin(t * 0.1) * 60)}" cy="300" rx="900" ry="260" fill="${nv}" opacity="0.35"/><ellipse cx="${f1(1500 - Math.sin(t * 0.12) * 60)}" cy="700" rx="1000" ry="300" fill="${nv}" opacity="0.28"/></g>`;
  if (o.luz) { const [x, y, rr, op] = o.luz; s += `<circle cx="${x}" cy="${y}" r="${rr}" fill="url(#qcTrono)" opacity="${r3(op)}"/>`; }
  return s;
}

// Cavaleiro montado, de lado, olhando para a direita; cascos no chão em (x, y). o: s, t, cor (hex ou chave de CAVALO),
// galope (fase; null = parado), empina (graus), item: 'arco' | 'espada' | 'balanca' | null, coroa, flip,
// sil (0 a 1: quanto o cavalo também vira silhueta), rim (cor do contorno de luz do cavaleiro), cav (0 a 1: o cavaleiro
// aparece), braco: [x, y] da mão do item (coordenadas do boneco), olhar: [x, y] da cabeça.
function cavaleiro(o) {
  const t = o.t || 0, col = CAVALO[o.cor] || o.cor || CAVALO.branco, ph = o.galope, run = ph != null;
  const bob = run ? Math.sin(ph * 2) * 7 : Math.sin(t * 1.7) * 1.5, rs = 0.54, inc = run ? 8 : 0;
  let cav = horse({ gallop: ph, t, col, nod: o.nod || 0 });
  // o cavaleiro: o boneco cortado na cintura, sentado no lombo; a perna desce pelo lado do cavalo
  const item = o.item, bx = o.braco || { arco: [150, -330], espada: [120, -470], balanca: [170, -300] }[item] || [90, -230];
  const prop = item === 'arco' ? (x, y) => arco(x, y, 1)
    : item === 'espada' ? espada(-80)
    : item === 'balanca' ? (x, y) => balanca(x, y, 0.9, t) : undefined;
  const R = fig({ x: 0, y: 0, s: 1, c: o.c || RIDER, t, noShadow: true, crown: !!o.coroa,
    face: { look: o.olhar || [0.6, 0], blink: 0, curve: 0 },
    armR: { to: bx, hand: 'fist', front: true, prop, bend: 1 }, armL: { to: [130, -200], hand: 'mitt' } });
  const clip = 'qcCl' + (UID++);
  let rider = `<clipPath id="${clip}"><rect x="-400" y="-900" width="800" height="${900 - 150}"/></clipPath>`;
  const cp = capuz((o.c || RIDER).robe, o.x || 0, t);
  const perna = `<path d="M -10 -170 C 30 -150 70 -120 62 -50 L 30 -40 C 30 -100 0 -130 -40 -150 Z" fill="${(o.c || RIDER).robe}" ${stk(6)}/><path d="M 30 -46 L 66 -46 L 74 -20 L 26 -22 Z" fill="${(o.c || RIDER).shoe}" ${stk(5)}/>`;
  rider += cp.capa + `<g clip-path="url(#${clip})">${R.tras}${R.corpo}${R.bracoL}${R.ombros}${R.cabeca}${R.extra || ''}</g>${o.coroa ? '' : cp.hood}${perna}${R.bracoR}`;
  const silR = sil(rider, { op: 1, rim: o.rim || 'pnRimF', dx: -5, dy: -3 });
  cav += `<g transform="translate(6 ${f1(-286 + 150 * rs + bob)}) rotate(${inc} 0 -150) scale(${rs})">${OP(o.cav ?? 1, silR)}</g>`;
  if ((o.sil || 0) > 0.01) cav = sil(cav, { op: o.sil, rim: o.rim || 'pnRimF', dx: -5, dy: -3 });
  const sombra = `<ellipse cx="40" cy="4" rx="230" ry="22" fill="#000" opacity="0.22"/>`;
  return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3((o.s || 1) * (o.flip ? -1 : 1))} ${r3(o.s || 1)})">${sombra}${o.empina ? `<g transform="rotate(${f1(-o.empina)} -84 0)">${cav}</g>` : cav}</g>`;
}
// arco (de pé, a corda do lado esquerdo), pego pelo meio em (x, y)
function arco(x, y, s = 1) {
  const g = `<path d="M 30 -150 C 110 -80 110 80 30 150" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M 30 -150 C 110 -80 110 80 30 150" fill="none" stroke="#8A5A2E" stroke-width="11" stroke-linecap="round"/><line x1="30" y1="-150" x2="30" y2="150" stroke="#E8E0CC" stroke-width="3.5"/>`;
  return G(x - 60, y, s, g);
}
// balança de dois pratos pendurada da mão em (x, y); balança devagar
function balanca(x, y, s = 1, t = 0) {
  const a = Math.sin(t * 1.4) * 6;
  let g = `<line x1="0" y1="0" x2="0" y2="40" stroke="${OL}" stroke-width="7"/><g transform="translate(0 40) rotate(${f1(a)})"><line x1="-110" y1="0" x2="110" y2="0" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><line x1="-110" y1="0" x2="110" y2="0" stroke="#C9A45A" stroke-width="6" stroke-linecap="round"/>`;
  for (const sx of [-1, 1]) g += `<g transform="translate(${sx * 104} 0) rotate(${f1(-a)})"><path d="M 0 0 L -40 90 M 0 0 L 40 90" stroke="${OL}" stroke-width="3.5"/><path d="M -52 90 L 52 90 C 44 118 -44 118 -52 90 Z" fill="#C9A45A" ${stk(5)}/></g>`;
  return G(x, y, s, g + '</g>');
}

// O Cordeiro, de lado (olhando para a direita), cascos no chão em (x, y); s = 1: ~330 px de largura.
// o.luz (0 a 1): a luz atrás; o.marca (0 a 1): a marca no pescoço; o.olha: -1 a 1 (inclina a cabeça); o.anda: fase.
function cordeiro(x, y, s, t = 0, o = {}) {
  const lz = o.luz ?? 0, ph = o.anda, run = ph != null, bob = run ? Math.abs(Math.sin(ph)) * -6 : Math.sin(t * 1.6) * 1.5;
  const L = '#FBF7EE', L2 = '#E9E1D0';
  let g = '';
  if (lz > 0.01) g += `<g style="mix-blend-mode:screen"><circle cx="0" cy="-170" r="${f1(320 + 30 * Math.sin(t * 1.3))}" fill="url(#qcTrono)" opacity="${r3(0.85 * lz)}"/></g>`;
  const perna = (px, off, c) => { const a = run ? Math.sin(ph + off) * 22 : 0; return `<g transform="translate(${px} -96) rotate(${f1(a)})"><rect x="-11" y="0" width="22" height="100" rx="10" fill="${c}" ${stk(5)}/><rect x="-12" y="84" width="24" height="16" rx="5" fill="#3A302A" ${stk(4)}/></g>`; };
  g += perna(-86, PI, L2) + perna(60, 0, L2);
  const bl = [[-100, -150, 52], [-50, -176, 58], [10, -180, 58], [64, -160, 54], [-70, -110, 50], [0, -112, 54], [56, -112, 48]];
  g += `<g transform="translate(0 ${f1(bob)})">`;
  g += `<path d="M -150 -150 C -176 -150 -186 -128 -170 -114" fill="none" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M -150 -150 C -176 -150 -186 -128 -170 -114" fill="none" stroke="${L}" stroke-width="18" stroke-linecap="round"/>`;
  g += bl.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r + 6}" fill="${OL}"/>`).join('') + bl.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r}" fill="${L}"/>`).join('');
  g += bl.slice(0, 4).map(([bx, by, r]) => `<path d="M ${bx - r * 0.5} ${by - r * 0.55} q ${r * 0.4} ${-r * 0.3} ${r * 0.8} 0" fill="none" stroke="${L2}" stroke-width="6" stroke-linecap="round"/>`).join('');
  g += `</g>`;
  g += perna(-60, 0, L) + perna(84, PI, L);
  // cabeça (inclina com o.olha)
  const hd = (o.olha || 0) * 14 + Math.sin(t * 1.1) * 2;
  g += `<g transform="translate(0 ${f1(bob)}) rotate(${f1(hd)} 96 -190)">`;
  g += `<path d="M 80 -200 C 90 -250 150 -270 186 -240 C 214 -216 212 -176 186 -164 C 160 -152 120 -160 96 -170 Z" fill="${L2}" ${stk(6)}/>`;
  g += `<circle cx="104" cy="-236" r="34" fill="${OL}"/><circle cx="104" cy="-236" r="28" fill="${L}"/>`;
  g += `<path d="M 118 -244 C 96 -262 70 -258 58 -240 C 80 -238 100 -232 118 -226 Z" fill="${L2}" ${stk(5)}/><path d="M 108 -242 C 92 -252 78 -250 70 -242" fill="none" stroke="#E7B8B0" stroke-width="5" stroke-linecap="round"/>`;
  g += `<circle cx="158" cy="-216" r="7.5" fill="${C.d1}"/><circle cx="156" cy="-219" r="2.4" fill="#fff"/><path d="M 198 -184 C 194 -178 186 -176 180 -178" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;
  g += `</g>`;
  // a marca no pescoço (Ap 5:6)
  const mk = o.marca ?? 0;
  if (mk > 0.01) g += `<g transform="translate(0 ${f1(bob)})"><path d="M 76 -186 C 92 -176 98 -160 96 -146" fill="none" stroke="#7A2A2A" stroke-width="7" stroke-linecap="round" opacity="${r3(0.75 * mk)}"/></g>`;
  g += `<ellipse cx="0" cy="6" rx="190" ry="16" fill="#000" opacity="0.15"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)})">${g}</g>`;
}

// Selo de cera grande (close), centro em (x, y), raio r. k (0 a 1): 0 inteiro; 0,15 a 0,5 as rachaduras correm;
// 0,5 a 1 as duas metades se abrem e caem, com lascas. o.marca: o desenho no meio (padrão: um círculo com uma cruz de
// quatro pontos simples, sem letra).
function seloCera(x, y, r, k = 0, o = {}) {
  const rc = clamp((k - 0.12) / 0.38), ab = E.in(clamp((k - 0.5) / 0.5));
  const borda = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 2 * PI, rr = r * (1 + 0.07 * Math.sin(i * 2.7) + 0.04 * Math.cos(i * 5.1)); return [Math.cos(a) * rr, Math.sin(a) * rr]; });
  const corpo = `<path d="${curva(borda)}" fill="url(#qcCera)" ${stk(r * 0.05)}/><circle cx="0" cy="0" r="${f1(r * 0.62)}" fill="none" stroke="#5A0E16" stroke-width="${f1(r * 0.06)}" opacity="0.7"/><circle cx="0" cy="0" r="${f1(r * 0.62)}" fill="none" stroke="#E0707A" stroke-width="${f1(r * 0.02)}" opacity="0.6" transform="translate(${f1(-r * 0.02)} ${f1(-r * 0.02)})"/><path d="M 0 ${f1(-r * 0.4)} L ${f1(r * 0.1)} ${f1(-r * 0.1)} L ${f1(r * 0.4)} 0 L ${f1(r * 0.1)} ${f1(r * 0.1)} L 0 ${f1(r * 0.4)} L ${f1(-r * 0.1)} ${f1(r * 0.1)} L ${f1(-r * 0.4)} 0 L ${f1(-r * 0.1)} ${f1(-r * 0.1)} Z" fill="#7A121E" opacity="0.85"/><ellipse cx="${f1(-r * 0.35)}" cy="${f1(-r * 0.42)}" rx="${f1(r * 0.22)}" ry="${f1(r * 0.1)}" fill="#FFFFFF" opacity="0.25" transform="rotate(-30 ${f1(-r * 0.35)} ${f1(-r * 0.42)})"/>`;
  // a rachadura: um zigue-zague de cima para baixo, crescendo com rc
  const zz = [[0.05, -1.1], [-0.12, -0.6], [0.14, -0.2], [-0.08, 0.25], [0.1, 0.7], [-0.04, 1.1]].map(([a, b]) => [a * r, b * r]);
  const nP = Math.max(2, Math.ceil(rc * zz.length)), parte = zz.slice(0, nP);
  const linha = rc > 0.01 ? `<path d="${M_(parte)}" fill="none" stroke="#1A0408" stroke-width="${f1(r * 0.05)}" stroke-linejoin="round"/><path d="${M_(parte)}" fill="none" stroke="#FFD9A0" stroke-width="${f1(r * 0.016)}" opacity="${r3(0.8 * rc)}" stroke-linejoin="round"/>` : '';
  if (ab <= 0.001) return G(x, y, 1, corpo + linha + (rc > 0.2 ? `<path d="M ${f1(zz[2][0])} ${f1(zz[2][1])} L ${f1(r * 0.5)} ${f1(-r * 0.4)} M ${f1(zz[3][0])} ${f1(zz[3][1])} L ${f1(-r * 0.55)} ${f1(r * 0.2)}" stroke="#1A0408" stroke-width="${f1(r * 0.03)}" opacity="${r3(rc)}"/>` : ''));
  // abrindo: cada metade gira e cai para o seu lado; a luz sai da fenda
  const cl = 'qcSc' + (UID++), esq = `M ${f1(-r * 1.3)} ${f1(-r * 1.3)} L ${M_(zz).slice(2)} L ${f1(-r * 1.3)} ${f1(r * 1.3)} Z`, dir = `M ${f1(r * 1.3)} ${f1(-r * 1.3)} L ${M_(zz).slice(2)} L ${f1(r * 1.3)} ${f1(r * 1.3)} Z`;
  let g = `<clipPath id="${cl}L"><path d="${esq}"/></clipPath><clipPath id="${cl}R"><path d="${dir}"/></clipPath>`;
  g += `<g style="mix-blend-mode:screen"><circle cx="0" cy="0" r="${f1(r * (0.6 + 1.6 * ab))}" fill="url(#qcTrono)" opacity="${r3(Math.min(1, ab * 1.6))}"/></g>`;
  g += `<g transform="translate(${f1(-r * 0.9 * ab)} ${f1(r * 1.6 * ab * ab)}) rotate(${f1(-28 * ab)})" opacity="${r3(1 - ab * 0.6)}"><g clip-path="url(#${cl}L)">${corpo}</g></g>`;
  g += `<g transform="translate(${f1(r * 0.9 * ab)} ${f1(r * 1.8 * ab * ab)}) rotate(${f1(32 * ab)})" opacity="${r3(1 - ab * 0.6)}"><g clip-path="url(#${cl}R)">${corpo}</g></g>`;
  const rr = rng(o.seed || 5);
  for (let i = 0; i < 9; i++) { const a = rr() * 2 * PI, d = r * (0.3 + 1.6 * ab) * (0.6 + rr() * 0.6), sz = r * (0.05 + rr() * 0.07); g += `<rect x="${f1(Math.cos(a) * d)}" y="${f1(Math.sin(a) * d + r * ab * ab * 0.8)}" width="${f1(sz)}" height="${f1(sz * 0.8)}" fill="#9C1E2A" ${stk(2)} transform="rotate(${f1(i * 40 + ab * 200)} ${f1(Math.cos(a) * d)} ${f1(Math.sin(a) * d)})" opacity="${r3(1 - ab * 0.7)}"/>`; }
  return G(x, y, 1, g);
}

// O livro em forma de rolo, fechado com sete selos (Ap 5:1): o rolo deitado, centro em (x, y); s = 1: ~720 px.
// o.rompidos: quantos já foram rompidos (da esquerda para a direita); o.quebra: [i, k] o selo i (0 a 6) rompendo (k de
// seloCera); o.brilho (0 a 1): a luz que sai das bordas; o.aceso: índice do selo destacado (anel de luz).
function livroSelado(x, y, s, t = 0, o = {}) {
  const rp = o.rompidos || 0;
  let g = `<path d="M -340 -70 L 340 -70 L 340 70 L -340 70 Z" fill="url(#qcPerg)" ${stk(7)}/>`;
  g += `<path d="M -340 -70 L 340 -70" stroke="#A88A5A" stroke-width="5"/>` + [-40, -10, 20, 50].map((yy) => `<path d="M -300 ${yy} L 300 ${yy}" stroke="#8A6A42" stroke-width="3" stroke-dasharray="${8 + (yy % 3) * 4} 10" opacity="0.35"/>`).join('');
  for (const sx of [-1, 1]) g += `<g transform="translate(${sx * 340} 0)"><ellipse cx="0" cy="0" rx="34" ry="86" fill="#E9D6AE" ${stk(7)}/><ellipse cx="0" cy="0" rx="14" ry="40" fill="#B89466" ${stk(4)}/><rect x="-10" y="-112" width="20" height="26" rx="6" fill="#6A4A2A" ${stk(4)}/><rect x="-10" y="86" width="20" height="26" rx="6" fill="#6A4A2A" ${stk(4)}/></g>`;
  // a fita que passa por cima, com os selos
  g += `<path d="M -300 -70 L -300 70 M 300 -70 L 300 70" stroke="#7A2A22" stroke-width="10"/>`;
  for (let i = 0; i < 7; i++) {
    const sx = -270 + i * 90, quebra = o.quebra && o.quebra[0] === i ? o.quebra[1] : null;
    g += `<path d="M ${sx} -70 L ${sx} 70" stroke="#7A2A22" stroke-width="7" opacity="${i < rp ? 0.25 : 0.8}"/>`;
    if (quebra != null) g += seloCera(sx, 0, 34, quebra, { seed: i + 3 });
    else if (i < rp) g += `<path d="M ${sx - 18} 26 L ${sx - 6} 10 L ${sx + 4} 30 L ${sx + 16} 18" fill="none" stroke="#7A1A22" stroke-width="8" stroke-linecap="round" opacity="0.7"/>`;
    else g += seloCera(sx, 0, 34, 0);
    if (o.aceso === i) g += `<circle cx="${sx}" cy="0" r="${f1(50 + 6 * Math.sin(t * 6))}" fill="none" stroke="#FFE08A" stroke-width="6" opacity="0.9"/>`;
  }
  const b = o.brilho || 0;
  if (b > 0.01) g = `<g style="mix-blend-mode:screen"><ellipse cx="0" cy="0" rx="${f1(420 + 60 * b)}" ry="${f1(140 + 40 * b)}" fill="url(#qcTrono)" opacity="${r3(0.7 * b)}"/></g>` + g;
  return G(x, y, s, g, o.rot || 0);
}

// O trono (Ap 4): só luz. Degraus de luz, o encosto em contorno dourado e um clarão no lugar de quem está sentado; em
// volta, o arco-íris cor de esmeralda; na frente, o mar de vidro (Ap 4:6). Centro do clarão em (x, y); s = 1: ~900 px.
// o.luz (0 a 1, padrão 1), o.arco (0 a 1), o.mar (0 a 1), o.rolo: desenha a mão de luz com o livro (0 a 1).
function tronoLuz(x, y, s, t = 0, o = {}) {
  const lz = o.luz ?? 1, ar = o.arco ?? 1, mr = o.mar ?? 1, pul = 1 + 0.03 * Math.sin(t * 1.7);
  let g = '';
  if (ar > 0.01) g += `<ellipse cx="0" cy="40" rx="${f1(560 * pul)}" ry="${f1(520 * pul)}" fill="url(#qcEsm)" opacity="${r3(ar)}"/>`;
  if (mr > 0.01) {
    g += `<g opacity="${r3(mr)}"><ellipse cx="0" cy="430" rx="900" ry="120" fill="#BFE6F6" opacity="0.35"/><ellipse cx="0" cy="430" rx="900" ry="120" fill="none" stroke="#E8F8FF" stroke-width="4" opacity="0.6"/>`;
    for (let i = 0; i < 6; i++) { const xx = -700 + ((i * 260 + t * 30) % 1400); g += `<path d="M ${f1(xx)} 430 l 90 0" stroke="#FFFFFF" stroke-width="3" opacity="0.5" stroke-linecap="round"/>`; }
    g += `</g>`;
  }
  // os degraus e o encosto
  g += `<g opacity="${r3(0.35 + 0.65 * lz)}">` + [0, 1, 2].map((i) => `<rect x="${-300 + i * 60}" y="${290 - i * 50}" width="${600 - i * 120}" height="50" rx="10" fill="#FFF1C8" opacity="0.3" stroke="#FFE08A" stroke-width="5"/>`).join('');
  g += `<path d="M -190 190 L -190 -230 C -190 -330 190 -330 190 -230 L 190 190" fill="none" stroke="#FFE08A" stroke-width="16" stroke-linejoin="round" opacity="0.85"/><path d="M -250 190 L 250 190" stroke="#FFE08A" stroke-width="16" stroke-linecap="round" opacity="0.85"/></g>`;
  g += `<g style="mix-blend-mode:screen"><circle cx="0" cy="-20" r="${f1(420 * pul)}" fill="url(#qcTrono)" opacity="${r3(lz)}"/><circle cx="0" cy="-20" r="${f1(170 * pul)}" fill="#FFFFFF" opacity="${r3(0.9 * lz)}"/></g>`;
  if ((o.rolo || 0) > 0.01) g += OP(o.rolo, `<g style="mix-blend-mode:screen"><ellipse cx="250" cy="60" rx="120" ry="70" fill="url(#qcTrono)"/></g>` + livroSelado(250, 60, 0.3, t, o.livro || {}));
  return G(x, y, s, g);
}

// Ancião (Ap 4:4): veste branca e coroa de ouro; para o figP (figurante leve) ou o fig (close).
const ANCIAO = (i) => ({ skin: PELE[i % 6], hair: ['#E8E4DC', '#CFC8BC', '#B8B0A2'][i % 3], browCol: '#9C958C', hairType: 'short', beard: true, beardLen: 26 + (i % 3) * 6, robe: '#F4F0E6', sash: '#E0B84A', shoe: '#C9A45A', crown: true });
// coroa de ouro simples (figurante), base em (x, y)
const coroinha = (x, y, s) => G(x, y, s, `<path d="M -30 0 L -34 -30 L -16 -14 L 0 -36 L 16 -14 L 34 -30 L 30 0 Z" fill="url(#qcOuro)" ${stk(4)}/>`);
// taça de ouro com incenso (Ap 5:8), base em (x, y); o.fumo (0 a 1): a fumaça subindo
function tacaOuro(x, y, s, t = 0, fumo = 0) {
  let g = `<path d="M -52 -70 L 52 -70 C 48 -20 24 -8 0 -8 C -24 -8 -48 -20 -52 -70 Z" fill="url(#qcOuro)" ${stk(5)}/><rect x="-8" y="-10" width="16" height="22" fill="#C9A45A" ${stk(4)}/><path d="M -34 12 L 34 12 L 28 22 L -28 22 Z" fill="#C9A45A" ${stk(4)}/><ellipse cx="0" cy="-70" rx="52" ry="12" fill="#5A3A22" ${stk(4)}/>`;
  if (fumo > 0.01) g += fumaca(0, -80, t, fumo, 0.8);
  return G(x, y, s, g);
}
// fumaça de incenso subindo de (x, y): fios que se enrolam; k (0 a 1) a quantidade; s a escala
function fumaca(x, y, t, k = 1, s = 1) {
  let g = '';
  for (let i = 0; i < 5; i++) {
    const ph = ((t * 0.35 + i / 5) % 1), yy = -ph * 520, wv = Math.sin(t * 1.2 + i * 1.7 + ph * 5) * (30 + ph * 70);
    g += `<circle cx="${f1(wv)}" cy="${f1(yy)}" r="${f1(26 + ph * 90)}" fill="#EDE6F2" opacity="${r3(k * 0.13 * (1 - ph) * Math.min(1, ph * 6))}" filter="url(#qcBlur)"/>`;
  }
  g += `<path d="M 0 0 C ${f1(-30 + Math.sin(t * 1.5) * 20)} -80 ${f1(40 + Math.sin(t * 1.1) * 20)} -160 ${f1(Math.sin(t) * 30)} -260" fill="none" stroke="#F4EEF8" stroke-width="10" stroke-linecap="round" opacity="${r3(0.45 * k)}" filter="url(#njBlur)"/>`;
  return G(x, y, s, g);
}
// altar de ouro diante do trono (Ap 8:3), base em (x, y); s = 1: ~360 px de largura; o.brasa (0 a 1)
function altarOuro(x, y, s, t = 0, o = {}) {
  let g = `<path d="M -150 0 L 150 0 L 130 -260 L -130 -260 Z" fill="url(#qcOuro)" ${stk(7)}/><rect x="-176" y="-300" width="352" height="46" rx="8" fill="#E0A93A" ${stk(6)}/>`;
  g += [-176, 176].map((cx) => `<path d="M ${cx - 16} -300 L ${cx} -336 L ${cx + 16} -300 Z" fill="#E0A93A" ${stk(5)}/>`).join('');
  g += `<path d="M -110 -200 L 110 -200 M -110 -80 L 110 -80" stroke="#A2701E" stroke-width="6" opacity="0.6"/>`;
  const br = o.brasa || 0;
  if (br > 0.01) g += `<g style="mix-blend-mode:screen"><ellipse cx="0" cy="-310" rx="${f1(160 + 20 * Math.sin(t * 7))}" ry="60" fill="url(#qcVela)" opacity="${r3(br)}"/></g>`;
  return G(x, y, s, g);
}
// incensário de ouro (Ap 8:3) pendurado por correntes, alça em (x, y); balança com t; o.fumo, o.fogo (0 a 1)
function incensario(x, y, s, t = 0, o = {}) {
  const a = (o.balanco ?? 1) * Math.sin(t * 1.3) * 10;
  let g = `<line x1="-40" y1="0" x2="-60" y2="200" stroke="#C9A45A" stroke-width="5"/><line x1="40" y1="0" x2="60" y2="200" stroke="#C9A45A" stroke-width="5"/><line x1="0" y1="0" x2="0" y2="196" stroke="#C9A45A" stroke-width="5"/><circle cx="0" cy="0" r="14" fill="#E0A93A" ${stk(4)}/>`;
  g += `<path d="M -86 200 L 86 200 C 80 270 40 300 0 300 C -40 300 -80 270 -86 200 Z" fill="url(#qcOuro)" ${stk(6)}/><path d="M -60 230 L 60 230" stroke="#A2701E" stroke-width="5" opacity="0.6"/><rect x="-24" y="296" width="48" height="20" rx="6" fill="#C9A45A" ${stk(4)}/>`;
  if ((o.fogo || 0) > 0.01) g += `<g style="mix-blend-mode:screen"><circle cx="0" cy="196" r="${f1(90 + 10 * Math.sin(t * 9))}" fill="url(#qcVela)" opacity="${r3(o.fogo)}"/></g>`;
  let fm = (o.fumo || 0) > 0.01 ? fumaca(0, 190, t, o.fumo, 1) : '';
  return G(x, y, s, `<g transform="rotate(${f1(a)})">${g}${fm}</g>`);
}
// Cartão de cada selo (no lugar do "3º MOMENTO" do Pedro): os sete selos de cera numa fila (os rompidos já abertos, o
// de agora rachando e abrindo com luz em t0 + 0,3 s, os que faltam inteiros e apagados), "1º SELO" em dourado e o nome,
// palavra por palavra. Som: 'carimbo' ou 'vidro' em t0 + 0,3 e 'tambor'.
function seloCartao(t, t0, n, titulo) {
  const T = t - t0, tn = t0 + 0.3, [tx, ty] = tremor(t, tn + 0.15, 10, 0.35);
  let s = _fundoCartao(t, T, 61 + n);
  for (let i = 1; i <= 7; i++) {
    const x = 960 + (i - 4) * 190, y = 250;
    if (i < n) s += OP(0.55, seloCera(x, y, 56, 0.62, { seed: i }));
    else if (i === n) { const k = clamp(prog(t, tn - 0.2, tn + 0.9)); s += brilho(x, y, 200, 0.25 + 0.4 * k) + seloCera(x, y, 64 * (1 + 0.04 * Math.sin(T * 4)), k * 0.95, { seed: i }); }
    else s += OP(0.4, seloCera(x, y, 56, 0));
  }
  const op = clamp(prog(T, 0.35, 0.6));
  s += `<text x="960" y="490" text-anchor="middle" font-family="Gasoek One" font-size="58" letter-spacing="7" fill="#E4B750" opacity="${r3(op)}">${n}º SELO</text>`;
  const ws = titulo.split(' ');
  let txt = '';
  ws.forEach((w, k) => { const a = clamp(prog(T, 0.6 + (k / ws.length) * 0.6, 0.75 + (k / ws.length) * 0.6)); txt += `<tspan opacity="${r3(a)}">${w} </tspan>`; });
  s += `<text x="960" y="680" text-anchor="middle" font-family="Gasoek One" font-size="${titulo.length > 16 ? 108 : 130}" fill="#FFF6E8" stroke="#1E1418" stroke-width="12" paint-order="stroke">${txt}</text>`;
  const z = 1 + 0.045 * prog(T, 0, 3) + 0.03 * (1 - EZ.snap(prog(T, 0.2, 0.4)));
  return QC(cam(s, 960, 540, z, tx, ty), { vig: 1.3 });
}
