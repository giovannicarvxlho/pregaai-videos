// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/quatro-cavaleiros/montar.cjs`.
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


// ====================================================================== bloco 1
// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 14), de LIMITES[0] = 0 a LIMITES[1].
// Padrão do Pilatos e do Pedro: a pergunta falada escrita na tela do quadro 0 até o fim da 1ª frase (ganchoTxt), a
// imagem fazendo o que a voz diz, e a música subindo até o fim da pergunta.
// 0: João chorando, em close, na luz dourada do céu (a coisa estranha no 1º segundo); em "quatro cavaleiros", corte para
//    os quatro em silhueta no monte, revelados pelos relâmpagos. 1: João de costas, o trono se abre em luz; em "chorava",
//    de volta ao rosto, chorando mais. 2: o livro aparece na luz do trono e a câmera corre pelos sete selos. 3: os quatro
//    primeiros selos racham um atrás do outro; em "saem", os quatro cavaleiros saem da luz a galope. 4: "Venha!" com
//    trovão. 5: um plano por cavalo, na palavra da cor. 6: o amarelo, a Morte e o Hades. 7: a sombra de um guerreiro
//    some; entra o Cordeiro. 8: o último selo rompe e tudo para (silêncio). 9: os quatro viram gravura antiga (memória).
//    10-12: Zacarias: as quatro carruagens entre os montes de bronze (Zc 6:1-5), a pergunta ao anjo, a luz de onde saem.
//    13: os quatro parados, esperando a ordem. 14: a fumaça dourada sobe no escuro até a luz (a promessa, sem entregar).
// Fica fora do IIFE só o que o tempos_som.cjs lê.
const T_CORDEIRO = () => pw(7, 'cordeiro');                         // o impacto da abertura (o Cordeiro, não um anjo)
const T_SILENCIO = () => pw(8, 'silêncio');                         // a música cai no silêncio do céu
const T_FIM1 = () => fim(14) + 0.14;

const BLOCO_1 = (() => {
  const T = {
    chorou: pw(0, 'chorou'), ceu0: pw(0, 'céu'), quatro0: pw(0, 'quatro'), cav0: pw(0, 'cavaleiros'),
    trono1: pw(1, 'trono'), deus1: pw(1, 'deus'), chorava: pw(1, 'chorava'), muito: pw(1, 'muito'),
    mao: pw(2, 'mão'), trono2: pw(2, 'trono'), livro2: pw(2, 'livro'), fechado: pw(2, 'fechado'), sete: pw(2, 'sete'), selos2: pw(2, 'selos'),
    selos3: pw(3, 'selos'), abrem: pw(3, 'abrem'), saem: pw(3, 'saem'), quatro3: pw(3, 'quatro'), cav3: pw(3, 'cavaleiros'),
    nenhum: pw(4, 'nenhum'), venha: pw(4, 'venha'),
    branco: pw(5, 'branco'), arco: pw(5, 'arco'), vermelho: pw(5, 'vermelho'), espada: pw(5, 'espada'), preto: pw(5, 'preto'), balanca: pw(5, 'balança'),
    amarelo: pw(6, 'amarelo'), morte: pw(6, 'morte'), hades: pw(6, 'hades'),
    anjo: pw(7, 'anjo'), guerra: pw(7, 'guerra'), cord4: T_CORDEIRO(),
    rompe5: pw(8, 'rompe'), ultimo: pw(8, 'último'), ceu5: pw(8, 'céu'), silencio: T_SILENCIO(),
    detalhe: pw(9, 'detalhe'), novidade: pw(9, 'novidade'),
    zac: pw(10, 'zacarias'), carr: pw(10, 'carruagens'), verm7: pw(10, 'vermelhos'), pret7: pw(10, 'pretos'), bran7: pw(10, 'brancos'), malh7: pw(10, 'malhados'),
    perg: pw(11, 'perguntou'), repr: pw(11, 'representavam'),
    sair: pw(12, 'sair'), soberano: pw(12, 'soberano'),
    propria: pw(13, 'própria'), contra: pw(13, 'conta'),
    subiu: pw(14, 'subiu'), deus: pw(14, 'deus'), silencio11: pw(14, 'silêncio'),
  };
  // N: cortes das cenas novas (frases 0 a 3); C: cortes das cenas de "Venha!" em diante (a numeração antiga das cenas)
  const N = [0, T.quatro0 - 0.08, at(1), T.chorava - 0.3, at(2), at(3), T.saem - 0.08, at(4)];
  const C = [0, 0, at(4), at(5), T.vermelho - 0.1, T.preto - 0.1, at(6), at(7), at(8), at(9), at(10), at(11), at(12), at(13), at(14), LIMITES[1]];
  const GANCHO = 'POR QUE JOÃO|CHOROU NO CÉU?';
  const txt = (t) => ganchoTxt(t, GANCHO, T.chorou, fim(0));
  const ZAC = { skin: '#B98256', hair: '#D8D2C8', browCol: '#A8A096', hairType: 'cloth', cloth: '#CDBFA6', band: '#7E6A4A', beard: true, beardLen: 30, robe: '#7E6A52', cloak: '#5E5446', sash: '#B49A6A', shoe: '#4A3222' };
  const CORES = ['branco', 'vermelho', 'preto', 'amarelo'];

  // relâmpago: picos curtos nos instantes dados (0 a 1)
  const raio = (t, ts) => ts.reduce((m, x) => Math.max(m, clamp(1 - Math.abs(t - x) / 0.07) * (t >= x - 0.07 ? 1 : 0), 0.55 * clamp(1 - Math.abs(t - x - 0.16) / 0.06)), 0);
  const clarão = (op) => (op > 0.01 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#DCD6FF" opacity="${r3(op)}" style="mix-blend-mode:screen"/>` : '');
  // monte escuro onde os cavaleiros ficam (topo em y)
  const monte = (y, cor = '#120E1A') => `<path d="M -700 1500 L -700 ${y + 60} C -300 ${y + 20} 100 ${y - 10} 500 ${y} C 900 ${y + 10} 1300 ${y - 14} 1700 ${y + 4} C 2100 ${y + 20} 2400 ${y + 50} 2600 ${y + 70} L 2600 1500 Z" fill="${cor}"/>`;
  // os quatro parados no alto do monte; rev (0 a 1): quanto a cor aparece (o resto é silhueta)
  function osQuatro(t, y, s, rev, o = {}) {
    let g = '';
    CORES.forEach((c, i) => {
      const x = (o.x0 ?? 450) + i * (o.dx ?? 340), inq = o.inquieto ? Math.sin(t * 5 + i * 1.7) * o.inquieto : 0;
      g += cavaleiro({ x, y, s, t, cor: c, item: ['arco', 'espada', 'balanca', null][i], coroa: i === 0 && o.coroa, sil: clamp(1 - rev), nod: inq * 6, empina: o.empina ? o.empina * (0.7 + 0.3 * Math.sin(i * 2.1)) : 0 });
    });
    return g;
  }
  // carruagem de Zacarias (Zc 6:1-3): carro sem condutor, puxado por um cavalo; roda no chão em (x, y)
  function carruagem(x, y, s, t, col, ph, malhado = false, flip = false) {
    const car = carro({ spin: ph * 1.4, fast: true });
    let h = horse({ gallop: ph, t, col });
    if (malhado) { const r = rng(7); let m = ''; for (let i = 0; i < 9; i++) m += `<ellipse cx="${f1(-100 + r() * 200)}" cy="${f1(-270 + r() * 110)}" rx="${f1(10 + r() * 12)}" ry="${f1(8 + r() * 8)}" fill="#6A5A4A" opacity="0.55"/>`; h += m; }
    const pole = `<line x1="104" y1="-116" x2="372" y2="-200" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="104" y1="-116" x2="372" y2="-200" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>`;
    const sombra = `<ellipse cx="180" cy="4" rx="300" ry="20" fill="#000" opacity="0.18"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(flip ? -s : s)} ${r3(s)})">${sombra + car.tras + pole + G(350, 0, 1, h) + car.frente}</g>`;
  }
  // os dois montes de bronze (Zc 6:1)
  function montesBronze(t, k = 1) {
    let g = `<rect x="-600" y="-500" width="3120" height="2100" fill="#3A2A2A"/>`;
    g += `<circle cx="960" cy="420" r="900" fill="url(#qcTrono)" opacity="${r3(0.55 * k)}"/>`;
    g += `<path d="M -700 1500 L -700 760 C -300 520 100 300 420 260 C 600 250 700 420 760 760 L 780 1500 Z" fill="#8A5A2E" ${stk(7)}/><path d="M 420 260 C 560 260 660 420 720 700 L 600 760 C 560 560 500 400 420 260 Z" fill="#B57A3A" opacity="0.8"/>`;
    g += `<path d="M 2620 1500 L 2620 760 C 2220 520 1820 300 1500 260 C 1320 250 1220 420 1160 760 L 1140 1500 Z" fill="#7A4E28" ${stk(7)}/><path d="M 1500 260 C 1380 260 1280 420 1220 700 L 1320 760 C 1360 560 1420 400 1500 260 Z" fill="#A86E34" opacity="0.8"/>`;
    g += `<path d="M -700 1500 L -700 820 C 200 800 1700 800 2620 820 L 2620 1500 Z" fill="#5A3A26"/>`;
    return g;
  }

  // ---------------------------------------------------------------- peças das cenas novas
  // luz do trono (círculo dourado em modo tela) e o céu do trono (o escuro do Apocalipse com névoa quente), como no bloco 2
  const luzT = (x, y, r, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#qcTrono)" opacity="${r3(Math.min(1, op))}"/></g>` : '');
  const ceuT = (t, o = {}) => `<rect x="-2000" y="-2400" width="6000" height="6000" fill="#07060F"/>` + ceuApoc(t, { cor: '#6A4A3A', nevoa: 0.45, estrelas: 0.7, ...o });
  // João de frente em close, chorando; k (0 a 1): quanto o choro já tomou o rosto
  function joaoChora(t, x, y, s, k) {
    const sol = 0.5 + 0.5 * Math.sin(t * 3.1);
    const o = { x, y, s, c: JOAO_V, t, bob: Math.sin(t * 19) * 2.5 * sol * k, cloakWind: 0.12,
      face: { look: [0.05, 0.4], blink: piscar(t, 4), lid: 0.35 + 0.15 * k, brow: [[-0.7 * k, 0.25], [-0.7 * k, 0.25]], curve: -0.55 * k, open: 0.14 * sol * k },
      armL: { to: [-104, -128] }, armR: { to: [104, -128] } };
    return fig(o).tudo + lagrima(o, t, k);
  }

  // ---------------------------------------------------------------- 0a. João chorando no céu
  // "Por que João chorou no céu..." Do 1º quadro: o velho João em close, as lágrimas descendo, na luz dourada que vem do
  // alto (o trono fora do quadro); a câmera empurra devagar e dá um empurrão em "chorou".
  function scJoao(t) {
    let s = ceuT(t, { cor: '#5A4A6A', nevoa: 0.4 }) + luzT(1500, 80, 900, 0.75) + raiosLuz(t, 1500, 0, 0.5, 0.9, 7, 1400);
    s += joaoChora(t, 960, 1110, 1.45, 0.55 + 0.45 * E.out(prog(t, 0, T.chorou + 0.3)));
    const z = lerp(0.92, 1.0, E.inOut(prog(t, 0, N[1]))) + empurra(t, T.chorou, 0.04);
    return QC(olhar(s, 960, 430, z) + txt(t), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 0b. os quatro no alto do monte, no escuro
  // "...antes dos quatro cavaleiros do Apocalipse?" Corte seco: escuro quase total; cada relâmpago revela os quatro por
  // um instante; a câmera dá um empurrão em "cavaleiros".
  function scMonte(t) {
    const fl = raio(t, [N[1] + 0.06, T.cav0 + 0.5]);
    let s = ceuApoc(t, { cor: '#3A2A6A', estrelas: 0.5, nevoa: 0.6, seed: 4, luz: [960, 180, 700, 0.12 + 0.35 * fl] });
    s += monte(760) + osQuatro(t, 764, 0.72, 0.15 + 0.75 * fl, { x0: 400, dx: 380 });
    s += `<rect x="-600" y="680" width="3120" height="200" fill="#0E0A14" opacity="0.6" filter="url(#njBlur)"/>`;
    s += clarão(0.35 * fl);
    const z = 1.06 + 0.06 * E.inOut(prog(t, N[1], N[2])) + empurra(t, T.cav0, 0.06);
    const [sx, sy] = tremor(t, N[1] + 0.04, 8, 0.4);
    return QC(olhar(s, 1000, 600, z, sx, sy) + txt(t), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1a. ele tinha acabado de ver o trono
  // "Ele tinha acabado de ver o trono de Deus." João de costas no alto da rocha, de noite; em "trono" o céu se abre em
  // luz: o trono é só luz (Deus não aparece como figura). A câmera sobe com o olhar dele.
  function scTrono(t) {
    const t0 = N[2], ab = E.out(prog(t, T.trono1 - 0.45, T.trono1 + 0.6));
    let s = ceuT(t, { cor: '#3A3A7A', nevoa: 0.4, estrelas: 1 });
    s += OP(ab, raiosLuz(t, 1080, 260, 0.9, 1.3, 11, 1500));
    s += OP(0.12 + 0.88 * ab, tronoLuz(1080, 270, 0.5, t, { mar: 0, luz: 0.2 + 0.8 * ab }));
    s += `<path d="M -800 1600 L -800 900 C -300 860 200 840 560 860 C 800 875 1000 900 1300 960 C 1700 1040 2200 1060 2700 1050 L 2700 1600 Z" fill="#2A2436" ${stk(6)}/>`;
    s += costas({ x: 600, y: 872, s: 0.62, c: JOAO_V, t, cloakWind: 0.3, noShadow: true, luz: [0.6, 0.8 * ab], armR: { to: [100, -140] }, armL: { to: [-100, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, T.trono1 + 0.4, [700, 640, 1.3], [930, 470, 1.0]);
    const [sx, sy] = tremor(t, T.trono1, 6, 0.4);
    return QC(olhar(s, cx, cy, z - 0.03 * prog(t, T.trono1 + 0.4, N[3]), sx, sy) + clarao(0.4 * pulso(t, T.trono1 - 0.1, 0.6), '#FFF6D8'), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 1b. e chorava muito
  // De volta ao rosto, mais perto e mais frio (a luz do trono ficou atrás): o choro tomou o rosto todo.
  function scChora(t) {
    const t0 = N[3];
    let s = ceuT(t, { cor: '#2A3A6A', nevoa: 0.4 }) + luzT(1560, 160, 520, 0.35) + tinta('#2A3A70', 0.18);
    s += joaoChora(t, 960, 1110, 1.45, 1);
    const [cx, cy, z] = cmv(t, t0, N[4], [960, 540, 1.12], [960, 500, 1.3]);
    return QC(olhar(s, cx, cy, z + empurra(t, T.muito, 0.03)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 2. o livro fechado com sete selos
  // "Na mão de quem estava no trono, havia um livro fechado com sete selos." A luz do trono; em "livro" o livro surge na
  // luz, à direita de quem está sentado (sem mão desenhada); a câmera vai até ele e, em "sete selos", corre pelos selos,
  // cada um acendendo quando ela passa.
  function scLivroTrono(t) {
    const t0 = N[4], ap = E.out(prog(t, T.livro2 - 0.15, T.livro2 + 0.35));
    const p = E.inOut(prog(t, T.sete - 0.05, N[5] - 0.1)), sxL = (i) => 660 + (-270 + 90 * i) * 0.42;
    let s = ceuT(t) + tronoLuz(980, 470, 1.0, t, { mar: 0.7 });
    s += OP(ap, luzT(660, 560, 300, 0.9) + livroSelado(660, 560 + 24 * (1 - ap), 0.42, t, { brilho: 0.6, aceso: t >= T.sete - 0.05 ? Math.round(p * 6) : -1 }));
    const cx = kf(t, [[t0, 980], [T.mao, 960], [T.livro2, 760], [T.fechado, 660], [T.sete - 0.05, sxL(0)], [N[5] - 0.1, sxL(6)]]);
    const cy = kf(t, [[t0, 470], [T.livro2, 520], [T.fechado, 560]]);
    const z = kf(t, [[t0, 1.0], [T.mao, 1.05], [T.livro2, 1.4], [T.fechado, 2.1], [T.sete - 0.05, 3.2], [N[5], 3.35]]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3a. quando esses selos se abrem
  // O livro grande na luz; em "abrem" os quatro primeiros selos racham um atrás do outro (só os quatro: são os dos
  // cavaleiros), e a luz vaza de cada um.
  function scAbrem(t) {
    const t0 = N[5], q = prog(t, T.abrem - 0.1, T.saem - 0.1) * 4, n = Math.min(4, Math.floor(q)), fr = q - n;
    let s = ceuT(t, { estrelas: 0.4 }) + luzT(960, 500, 1100, 0.5 + 0.12 * n);
    s += livroSelado(960, 500, 1.5, t, { brilho: 0.35 + 0.1 * n, rompidos: n, quebra: n < 4 && t >= T.abrem - 0.1 ? [n, clamp(fr * 1.4)] : null });
    for (let i = 0; i < n; i++) s += luzT(960 + (-270 + 90 * i) * 1.5, 500, 120 + 40 * pulso(t, T.abrem - 0.1 + (i + 1) * (T.saem - T.abrem) / 4, 0.4), 0.8);
    const cx = lerp(960, 960 + (-270 + 90 * 1.5) * 1.5 * 0.5, E.inOut(prog(t, t0, T.saem))), z = lerp(1.0, 1.18, E.inOut(prog(t, t0, T.saem)));
    const [sx, sy] = tremor(t, T.abrem, 6, 0.5);
    return QC(olhar(s, cx, 500, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3b. saem quatro cavaleiros
  // A luz do selo enche o quadro; os quatro saem dela a galope, de frente, crescendo e se abrindo para os lados.
  function scSaem(t) {
    const t0 = N[6], fl = raio(t, [t0 + 0.05, T.cav3]);
    let s = ceuApoc(t, { cor: '#5A3A6A', estrelas: 0.3, nevoa: 0.6, seed: 17, luz: [960, 420, 900, 0.5 + 0.3 * fl] });
    s += luzT(960, 520, 520, 0.9) + monte(800, '#140F1C');
    [['branco', 'arco', -1.5], ['vermelho', 'espada', -0.5], ['preto', 'balanca', 0.5], ['amarelo', null, 1.5]].forEach(([cor, item, k], i) => {
      const p = prog(t, t0 - 0.5 + i * 0.12, N[7] + 0.1), sc = lerp(0.35, 1.0, E.in(p));
      s += OP(clamp(p * 5), cavaleiro({ x: 960 + k * lerp(80, 470, E.in(p)) - 120 * sc, y: lerp(800, 900, p), s: sc, t, cor, item, galope: t * 9 + i, sil: 0.5 - 0.4 * p }));
    });
    s += clarão(0.6 * clamp(1 - prog(t, t0, t0 + 0.25)) + 0.3 * fl);
    const z = lerp(1.2, 1.02, E.out(prog(t, t0, N[7]))), [sx, sy] = tremor(t, t0, 12, 0.5);
    return QC(olhar(s, 960, 560, z, sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 1. os cavalos inquietos e o "Venha!"
  // "E nenhum deles sai antes de ouvir uma palavra: Venha!" Close no branco e no vermelho, parados, cabeças baixando,
  // patas inquietas; em "Venha!" o trovão: clarão, tremor, os cavalos empinam.
  function scVenha(t) {
    const fl = raio(t, [T.venha]), emp = 18 * Math.sin(PI * prog(t, T.venha, T.venha + 0.9));
    let s = ceuApoc(t, { cor: '#4A2A5A', estrelas: 0.4, nevoa: 0.6, seed: 12, luz: [1400, 120, 600, 0.2 + 0.5 * fl] });
    s += monte(760) + osQuatro(t, 764, 0.85, 0.55 + 0.4 * fl, { x0: 330, dx: 430, inquieto: 1, empina: emp });
    s += clarão(0.45 * fl);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, C[2], T.venha))) - 0.08 * E.out(prog(t, T.venha, T.venha + 0.5));
    const [sx, sy] = tremor(t, T.venha, 22, 0.6);
    return QC(olhar(s, lerp(900, 1060, prog(t, C[2], C[3])), 540, z, sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 2-3. um plano por cavalo, na palavra da cor
  // O cavalo atravessa o quadro a galope, da esquerda para a direita, com a câmera acompanhando; o objeto é o da fala.
  function planoCavalo(t, t0, t1, cor, item, o = {}) {
    const p = prog(t, t0, t1), x = lerp(o.x0 ?? 500, o.x1 ?? 1350, E.out(p)), ph = t * 9;
    let s = ceuApoc(t, { cor: o.nev || '#4A3A6A', estrelas: 0.3, nevoa: 0.7, seed: o.seed || 3, luz: o.luz });
    s += monte(780, o.chao || '#16121E');
    if (o.ciscos !== false) s += ciscos(t, -200, 600, 2400, 300, 18, o.seed || 3, '#C9B9A0');
    if (o.hades) s += o.hades;
    s += cavaleiro({ x, y: 790, s: 1.05, t, cor, item, galope: o.parado ? null : ph, sil: o.sil ?? 0, coroa: o.coroa });
    s += o.frente || '';
    const z = lerp(1.2, 1.08, E.out(p)) + empurra(t, o.bate ?? t0 + 0.6, 0.05);
    return QC(olhar(s, lerp(860, 1180, E.out(p)), 520, z), { vig: 1.15 });
  }
  const scBranco = (t) => planoCavalo(t, C[3], C[4], 'branco', 'arco', { nev: '#6A6A9A', seed: 5, bate: T.arco, luz: [1300, 200, 500, 0.3] });
  const scVermelho = (t) => planoCavalo(t, C[4], C[5], 'vermelho', 'espada', { nev: '#8A2A2A', seed: 6, bate: T.espada, luz: [1300, 300, 600, 0.15] });
  const scPreto = (t) => planoCavalo(t, C[5], C[6], 'preto', 'balanca', { nev: '#5A5A6A', seed: 7, bate: T.balanca, luz: [1200, 250, 700, 0.35] });

  // ---------------------------------------------------------------- 3. o amarelo, a Morte e o Hades atrás
  // "E um amarelo. O cavaleiro se chamava Morte, e o Hades vinha logo atrás." O cavalo amarelo anda devagar na névoa
  // esverdeada; em "Morte" a câmera empurra no capuz; em "Hades" uma massa de sombra cresce atrás dele.
  function scAmarelo(t) {
    const t0 = C[6], hd = E.inOut(prog(t, T.hades - 0.2, T.hades + 0.9));
    const sombra = `<g filter="url(#njBlur)" opacity="${r3(0.9 * hd)}"><ellipse cx="${f1(560 - 40 * hd)}" cy="560" rx="${f1(420 * hd + 40)}" ry="${f1(300 * hd + 30)}" fill="#05040A"/><ellipse cx="${f1(360 + Math.sin(t * 2) * 20)}" cy="430" rx="${f1(220 * hd + 20)}" ry="${f1(260 * hd + 20)}" fill="#0A0812"/></g>`;
    let s = ceuApoc(t, { cor: '#5A6A3A', estrelas: 0.2, nevoa: 0.9, seed: 8 });
    s += monte(780, '#14160E') + sombra;
    s += cavaleiro({ x: lerp(820, 1080, prog(t, t0, C[7])), y: 790, s: 1.05, t, cor: 'amarelo', galope: t * 3.2, sil: 0.25 });
    s += `<rect x="-600" y="700" width="3120" height="240" fill="#2A3020" opacity="0.5" filter="url(#njBlur)"/>`;
    const k = E.inOut(prog(t, T.morte - 0.25, T.morte + 0.3));
    const z = lerp(1.05, 1.45, k) - 0.25 * E.inOut(prog(t, T.hades - 0.1, C[7])), cx = lerp(960, 1040, k), cy = lerp(540, 400, k) + 60 * E.inOut(prog(t, T.hades - 0.1, C[7]));
    const [sx, sy] = tremor(t, T.morte, 10, 0.4);
    return QC(olhar(s, cx - 120 * E.inOut(prog(t, T.hades - 0.1, C[7])), cy, z, sx, sy), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 4. não é um anjo de guerra: é um Cordeiro
  // O livro selado na luz; a sombra enorme de um guerreiro com espada se ergue atrás dele em "anjo de guerra" e se
  // desfaz em "selos"; em "Cordeiro" o Cordeiro entra andando pela esquerda e para diante do livro. Impacto.
  function scNaoAnjo(t) {
    const t0 = C[7], sb = Math.sin(PI * clamp(prog(t, T.anjo - 0.2, T.guerra + 0.5))), ent = E.out(prog(t, T.cord4 - 0.5, T.cord4 + 0.5));
    let s = ceuApoc(t, { cor: '#6A4A2A', estrelas: 0.3, nevoa: 0.5, seed: 10, luz: [1150, 420, 800, 0.35 + 0.35 * ent] });
    if (sb > 0.01) {
      const W_ = fig({ x: 1180, y: 900, s: 1.3, c: { ...ANJO, robe: '#2A2230', sash: '#3A3040', trim: null }, t, noShadow: true, face: { look: [0, 0], blink: 0 },
        armR: { to: [120, -500], hand: 'fist', bend: 1, prop: espada(-80), front: true }, armL: { to: [-110, -220], hand: 'mitt' } });
      s += OP(0.9 * sb, sil(W_.tudo, { op: 1, rim: 'pnRimF' }));
    }
    s += livroSelado(1150, 700, 0.95, t, { brilho: 0.4 + 0.4 * ent });
    s += cordeiro(lerp(-200, 520, ent), 830, 0.95, t, { luz: ent, marca: 0.8, anda: ent < 0.98 ? t * 9 : null, olha: -0.2 });
    const z = lerp(1.0, 1.08, prog(t, t0, T.cord4)) + empurra(t, T.cord4, 0.08), cx = lerp(1100, 860, E.inOut(prog(t, T.cord4 - 0.3, C[8])));
    const [sx, sy] = tremor(t, T.cord4, 10, 0.4);
    return QC(olhar(s, cx, 600, z, sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 5. o último selo e o silêncio
  // "E quando esse Cordeiro rompe o último selo, o céu fica em silêncio." Close no sétimo selo (os
  // outros seis já rompidos), que racha em "rompe"; em "silêncio" a câmera afasta até o céu inteiro e tudo para.
  function scSilencio(t) {
    const t0 = C[8], q = prog(t, T.rompe5, T.rompe5 + 1.2), af = E.inOut(prog(t, T.ceu5 - 0.2, T.silencio + 0.8));
    const tt = t < T.silencio ? t : T.silencio + (t - T.silencio) * 0.05;          // no silêncio, até as estrelas param
    let s = ceuApoc(tt, { cor: '#3A2A5A', estrelas: 0.8, nevoa: 0.5, seed: 14, luz: [960, 380, 900, 0.3 + 0.2 * q] });
    s += livroSelado(960, 520, 0.9, tt, { rompidos: 6, quebra: [6, lerp(0, 0.7, q)], brilho: 0.3 });
    const sx7 = 960 + 270 * 0.9, z = lerp(2.2, 0.62, af), cx = lerp(sx7, 960, af), cy = lerp(520, 460, af);
    const [sx, sy] = tremor(t, T.rompe5 + 0.1, 12, 0.45);
    return QC(olhar(s, cx, cy, z, sx, sy), { vig: 1.2 + 0.3 * af });
  }

  // ---------------------------------------------------------------- 6. o detalhe: os cavalos não eram novidade
  // Os quatro de novo, parados no monte; a câmera afasta e, em "novidade", a imagem vira gravura antiga (memória).
  function scDetalhe(t) {
    const t0 = C[9], fl = raio(t, [t0 + 0.3]);
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.4, nevoa: 0.6, seed: 4, luz: [960, 200, 700, 0.3 + 0.3 * fl] });
    s += monte(720) + osQuatro(t, 724, 0.66, 0.85, { x0: 420, dx: 360 });
    const z = lerp(1.25, 1.0, E.inOut(prog(t, t0, C[10]))), inner = olhar(s, 960, 560, z);
    if (t >= T.novidade - 0.05) return memoria(QC_DEFS + PN_DEFS + NJ_DEFS + inner, t, T.novidade - 0.05);
    return QC(inner, { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 7. Zacarias: as quatro carruagens
  // "...o profeta Zacarias viu quatro carruagens puxadas por cavalos vermelhos, pretos, brancos e malhados." O velho
  // profeta de costas, pequeno, olhando o vale entre os dois montes de bronze; as carruagens saem do meio dos montes, uma
  // por palavra de cor, e passam pela câmera.
  function scZacarias(t) {
    const t0 = C[10];
    let s = montesBronze(t, 1);
    const cores = [['#B23A2E', T.verm7 - 0.2], ['#24202A', T.pret7 - 0.2], ['#ECE6DA', T.bran7 - 0.2], ['#D8CCB4', T.malh7 - 0.2, true]];
    cores.forEach(([col, ta, ml], i) => {
      const p = prog(t, ta, ta + 1.8); if (p <= 0 || p >= 1) return;
      const ld = i % 2 ? 1 : -1, sc = lerp(0.16, 0.85, E.in(p)), x = lerp(960, 960 + ld * 820, E.in(p)) - ld * 260 * sc, y = lerp(790, 860, E.in(p));
      s += OP(clamp(p * 4), carruagem(x, y, sc, t, col, t * 10 + i, ml, ld < 0));
    });
    const Z = costas({ x: lerp(560, 600, prog(t, t0, C[11])), y: 900, s: 0.62, c: ZAC, t, cloakWind: 0.3, noShadow: true });
    s += Z.tudo;
    const z = lerp(1.1, 1.0, E.inOut(prog(t, t0, T.carr))) + empurra(t, T.malh7, 0.04), cx = lerp(760, 960, E.inOut(prog(t, t0, T.carr)));
    return QC(olhar(s, cx, 560, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 8. a pergunta ao anjo
  // "Ele perguntou ao anjo o que aqueles cavalos representavam." Zacarias e o anjo frente a frente; Zacarias aponta para as
  // carruagens ao fundo (pequenas) e fala; a câmera vai de um para o outro.
  function scPergunta(t) {
    const t0 = C[11], fala = bocaDe(t, 11), ap = E.inOut(prog(t, T.repr - 0.4, T.repr + 0.2));
    let s = montesBronze(t, 0.8);
    s += carruagem(840, 700, 0.22, t, '#B23A2E', t * 6, false) + carruagem(1020, 712, 0.22, t, '#ECE6DA', t * 6 + 1, false);
    const Zf = fig({ x: 560, y: 1000, s: 1.05, c: ZAC, t, face: { look: [0.6, -0.1], blink: piscar(t, 2), mouth: fala, curve: 0 },
      armR: { to: [lerp(60, 160, ap), lerp(-160, -330, ap)], hand: 'mitt' }, armL: { to: [-70, -150], hand: 'mitt' } });
    const A = fig({ x: 1300, y: 1000, s: 1.1, c: ANJO, t, flip: true, face: { look: [0.6, 0], blink: piscar(t, 3), curve: 0.2 },
      armR: { to: [80, -170], hand: 'mitt' }, armL: { to: [-80, -170], hand: 'mitt' } });
    s += brilho(1300, 560, 380, 0.5, 'qcTrono') + A.tudo + Zf.tudo;
    const k = E.inOut(prog(t, t0, C[12])), z = lerp(1.22, 1.1, k), cx = lerp(680, 930, k);
    return QC(olhar(s, cx, 520, z), { vig: 1.05 });
  }

  // ---------------------------------------------------------------- 9. saíram da presença do Soberano
  // "E ouviu que eles acabavam de sair da presença do Soberano de toda a terra." A luz grande no meio dos montes; em
  // "sair" as quatro carruagens saem dela, de frente para a câmera, e se espalham; em "Soberano" a luz pulsa.
  function scPresenca(t) {
    const t0 = C[12], ps = pulso(t, T.soberano, 0.7);
    let s = montesBronze(t, 1.3 + 0.6 * ps);
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="620" r="${f1(420 + 120 * ps)}" fill="url(#qcTrono)" opacity="${r3(0.9)}"/></g>`;
    [['#B23A2E', -1], ['#24202A', 1], ['#ECE6DA', -1], ['#D8CCB4', 1, true]].forEach(([col, ld, ml], i) => {
      const p = prog(t, T.sair - 0.2 + i * 0.35, T.sair + 2.6 + i * 0.35); if (p <= 0) return;
      const sc = lerp(0.12, 0.5, E.in(p)), x = 960 + ld * lerp(40, 900, E.in(p)) - 260 * sc * ld, y = lerp(700, 980, E.in(p));
      s += OP(clamp(p * 3), carruagem(x, y, sc, t, col, t * 10 + i, ml, ld < 0));
    });
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[13]))) + 0.04 * ps;
    return QC(olhar(s, 960, 560, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 10. cavalos assim não andam por conta própria
  // De volta ao escuro: os quatro do Apocalipse parados, esperando; um fio de luz no alto. A câmera desce devagar do fio
  // de luz até eles.
  function scOrdem(t) {
    const t0 = C[13], k = E.inOut(prog(t, t0, C[14]));
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.5, nevoa: 0.6, seed: 4, luz: [960, 60, 520, 0.6] });
    s += `<rect x="955" y="-500" width="10" height="${f1(lerp(200, 640, k))}" fill="#FFF2C8" opacity="0.5" filter="url(#njBlur)"/>`;
    s += monte(720) + osQuatro(t, 724, 0.66, 0.85, { x0: 420, dx: 360 });
    const z = lerp(1.3, 1.05, k), cy = lerp(240, 560, k) + empurra(t, T.propria, 14);
    return QC(olhar(s, 960, cy, z), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 11. a promessa: o que subiu depois do silêncio
  // "E, no fim, você vai ver o que subiu diante de Deus logo depois daquele silêncio." No escuro, um fio de fumaça
  // dourada sobe; a câmera sobe com ele até uma luz que não se vê inteira. Não mostra de onde vem (é a promessa).
  function scPromessa(t) {
    const t0 = C[14], k = E.inOut(prog(t, t0, C[15])), luz = E.inOut(prog(t, T.deus - 0.4, C[15]));
    let s = ceuApoc(t, { cor: '#4A3A2A', estrelas: 0.6, nevoa: 0.4, seed: 22, luz: [960, -420, 900, 0.25 + 0.6 * luz] });
    s += `<g style="mix-blend-mode:screen">${fumaca(960, 980, t, 1, 2.6)}${fumaca(940, 900, t + 3, 0.8, 2.2)}</g>` + `<g style="mix-blend-mode:screen" opacity="0.5"><ellipse cx="960" cy="${f1(lerp(900, 200, prog(t, C[14], C[15])))}" rx="120" ry="420" fill="url(#qcVela)"/></g>`;
    s += brilho(960, 1000, 260, 0.35, 'qcVela');
    const cy = lerp(760, 60, k), z = lerp(1.2, 1.05, k) + empurra(t, T.silencio11, 0.04);
    return QC(olhar(s, 960, cy, z), { vig: 1.25 });
  }


  const cenas = [
    { a: N[0], b: N[1], f: scJoao, ref: null, cut: true },
    { a: N[1], b: N[2], f: scMonte, ref: null, cut: true },
    { a: N[2], b: N[3], f: scTrono, ref: [[seg(1), 'Apocalipse 4:2']], cut: true },
    { a: N[3], b: N[4], f: scChora, ref: [[N[3], 'Apocalipse 5:4']], cut: true },
    { a: N[4], b: N[5], f: scLivroTrono, ref: [[seg(2), 'Apocalipse 5:1']], cut: true },
    { a: N[5], b: N[6], f: scAbrem, ref: [[seg(3), 'Apocalipse 6:1']], cut: true },
    { a: N[6], b: N[7], f: scSaem, ref: null, cut: true },
    { a: C[2], b: C[3], f: scVenha, ref: null, cut: true },
    { a: C[3], b: C[4], f: scBranco, ref: [[seg(5), 'Apocalipse 6:2']], cut: true },
    { a: C[4], b: C[5], f: scVermelho, ref: [[T.vermelho, 'Apocalipse 6:4']], cut: true },
    { a: C[5], b: C[6], f: scPreto, ref: [[T.preto, 'Apocalipse 6:5']], cut: true },
    { a: C[6], b: C[7], f: scAmarelo, ref: [[seg(6), 'Apocalipse 6:8']], cut: true },
    { a: C[7], b: C[8], f: scNaoAnjo, ref: [[seg(7), 'Apocalipse 5:5']], cut: true },
    { a: C[8], b: C[9], f: scSilencio, ref: [[seg(8), 'Apocalipse 8:1']], cut: true },
    { a: C[9], b: C[10], f: scDetalhe, ref: null, cut: true },
    { a: C[10], b: C[11], f: scZacarias, ref: [[seg(10), 'Zacarias 6:1']], cut: true },
    { a: C[11], b: C[12], f: scPergunta, ref: [[seg(11), 'Zacarias 6:4']], cut: true },
    { a: C[12], b: C[13], f: scPresenca, ref: [[seg(12), 'Zacarias 6:5']], cut: true },
    { a: C[13], b: C[14], f: scOrdem, ref: null, cut: true },
    { a: C[14], b: C[15], f: scPromessa, ref: null, cut: true },
  ];
  const som = [
    // 0. o choro (um soluço abafado sob a luz); o corte para os quatro: trovão e relincho
    [0, 'vento_a', 0.2, N[1]], [T.chorou - 0.05, 'sino_grave', 0.3], [N[1] - 0.04, 'trovao', 0.5], [N[1] + 0.1, 'tambor', 0.45], [T.cav0 + 0.4, 'relincho', 0.25],
    // 1. o trono se abre; o choro
    [T.trono1 - 0.3, 'ceu_abre', 0.4], [N[3] - 0.05, 'whoosh2', 0.2],
    // 2. o livro surge; a câmera corre pelos selos
    [T.livro2 - 0.1, 'tinido_a', 0.3], [T.sete - 0.05, 'riser', 0.2],
    // 3. os quatro selos racham; saem a galope
    ...[0, 1, 2, 3].map((i) => [T.abrem - 0.1 + (i + 1) * (T.saem - T.abrem) / 4 - 0.15, 'carimbo', 0.35]), [T.abrem, 'vidro', 0.3],
    [N[6] - 0.05, 'trovao', 0.5], [N[6], 'corrida', 0.45, N[7] - N[6]], [T.cav3, 'relincho', 0.3],
    // 4. inquietos; "Venha!"
    [C[2], 'bufo_a', 0.35], [C[2] + 1.2, 'passos_terra', 0.25], [T.venha - 0.04, 'trovao', 0.6], [T.venha + 0.15, 'relincho', 0.45],
    // 5. um por cor
    [C[3] - 0.08, 'whoosh2', 0.35], [C[3], 'corrida', 0.4, C[6] - C[3]], [T.arco, 'arco', 0.35],
    [C[4] - 0.08, 'whoosh2', 0.35], [T.espada, 'espada', 0.4], [C[5] - 0.08, 'whoosh2', 0.35], [T.balanca, 'tinido_a', 0.3],
    // 6. o amarelo, a Morte, o Hades
    [C[6], 'vento_a', 0.3, C[7] - C[6]], [T.morte - 0.04, 'tambor', 0.5], [T.morte, 'sino_grave', 0.35], [T.hades - 0.1, 'sugada', 0.4],
    // 7. a sombra do guerreiro; o Cordeiro
    [T.anjo - 0.1, 'espada', 0.3], [T.guerra + 0.2, 'sugada', 0.3], [T.cord4 - 0.3, 'ovelha', 0.2], [T.cord4, 'sino_grave', 0.45],
    // 8. o último selo; depois nada (o silêncio)
    [T.rompe5 + 0.05, 'vidro', 0.4], [T.rompe5 + 0.1, 'carimbo', 0.45], [T.ceu5 - 0.2, 'riser', 0.25],
    // 9. vira gravura
    [T.novidade - 0.05, 'projetor', 0.35],
    // 10. as carruagens, uma por cor
    [C[10], 'brisa', 0.25, C[13] - C[10]], [T.verm7, 'biga', 0.35], [T.pret7, 'biga', 0.3], [T.bran7, 'biga', 0.3], [T.malh7, 'biga', 0.35],
    // 11. a pergunta
    [C[11] - 0.1, 'whoosh2', 0.25], [T.repr - 0.2, 'pano', 0.25],
    // 12. a luz de onde saem
    [C[12], 'ceu_abre', 0.4], [T.sair, 'corrida', 0.35, 2.2], [T.soberano, 'sino_grave', 0.3],
    // 13. parados, esperando
    [C[13] - 0.1, 'whoosh2', 0.25], [C[13] + 0.3, 'bufo_a', 0.25],
    // 14. a fumaça sobe
    [C[14], 'riser', 0.3], [T.silencio11 + 0.2, 'sino_grave', 0.25],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 2
// Bloco 2: o livro e o Cordeiro (parte 2 do roteiro), de LIMITES[1] a LIMITES[2]. Base: Ap 1:9; 4:2; 5:1-10.
// João velho na praia de Patmos; a ilha pequena no mar; o céu se abre e o trono é só luz; o livro na mão direita, os
// sete selos de cera; o anjo poderoso grita; céu, terra e debaixo da terra vazios; o livro sozinho; João chora; o
// ancião: "Não chore!"; anunciam um leão (só a luz e o som, sem leão); João olha e vê o Cordeiro de pé, com a marca; o
// livro desce até ele; os anciãos se prostram com harpas e taças de incenso (as orações); a taça em close (laço com o
// último selo); o cântico e as nações; "é digno porque foi morto". Os seres viventes não são desenhados (luz e trovão).
const BLOCO_2 = (() => {
  const L = (j) => PARTS[1] + j;          // frase j desta parte (0 = 1ª frase da parte 2)
  const T = {
    joao: pw(L(0), 'joão'),
    ilha: pw(L(1), 'ilha'), patmos: pw(L(1), 'patmos'), palavra: pw(L(1), 'palavra'),
    trono: pw(L(2), 'trono'),
    direita: pw(L(3), 'direita'), nele: pw(L(3), 'nele'), livro3: pw(L(3), 'livro'), escrito: pw(L(3), 'escrito'), lados: pw(L(3), 'lados'),
    fechado: pw(L(3), 'fechado'), sete: pw(L(3), 'sete'), selos3: pw(L(3), 'selos'),
    anjo: pw(L(4), 'anjo'), pergunta: pw(L(4), 'pergunta'), alta: pw(L(4), 'alta'), quem: pw(L(4), 'quem'), digno4: pw(L(4), 'digno'), abrir4: pw(L(4), 'abrir'),
    nem1: pw(L(5), 'nem'), nem2: pwn(L(5), 'nem', 2), nem3: pwn(L(5), 'nem', 3),
    olhar6: pw(L(6), 'olhar'),
    chorava: pw(L(7), 'chorava'),
    anciaos: pw(L(8), 'anciãos'), diz: pw(L(8), 'diz'), nao: pw(L(8), 'não'), eis: pw(L(8), 'eis'), leao8: pw(L(8), 'leão'), venceu: pw(L(8), 'venceu'),
    leao9: pw(L(9), 'leão'),
    olha: pw(L(10), 'olha'), cordeiro10: pw(L(10), 'cordeiro'), morto10: pw(L(10), 'morto'), pe: pw(L(10), 'pé'),
    pega: pw(L(11), 'pega'), seres: pw(L(11), 'seres'), prostram: pw(L(11), 'prostram'),
    harpas: pw(L(12), 'harpas'), tacas: pw(L(12), 'taças'), joao12: pw(L(12), 'joão'), incenso12: pwn(L(12), 'incenso', 2), oracoes: pw(L(12), 'orações'),
    voltar: pw(L(13), 'voltar'), ultimo: pw(L(13), 'último'),
    tu: pw(L(14), 'tu'), livro14: pw(L(14), 'livro'), abrir14: pw(L(14), 'abrir'), selos14: pw(L(14), 'selos'), pois: pw(L(14), 'pois'),
    morto14: pw(L(14), 'morto'), deus: pw(L(14), 'deus'), homens: pw(L(14), 'homens'), toda: pw(L(14), 'toda'), nacao: pw(L(14), 'nação'),
    forte: pw(L(15), 'forte'), e2: pwn(L(15), 'é', 2), morto15: pw(L(15), 'morto'),
  };
  const C = [LIMITES[1], at(L(1)), at(L(2)), at(L(3)), T.livro3, T.fechado, at(L(4)), T.quem, at(L(5)), T.nem1, T.nem2, T.nem3,
    at(L(6)), at(L(7)), at(L(8)), T.nao, at(L(9)), at(L(10)), T.cordeiro10, at(L(11)), T.seres, at(L(12)), T.joao12, at(L(13)),
    at(L(14)), T.tu, T.pois, T.homens, at(L(15)), T.e2, LIMITES[2]];

  // ---------------------------------------------------------------- peças locais
  // luz do trono (círculo dourado em modo tela)
  const luzT = (x, y, r, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#qcTrono)" opacity="${r3(Math.min(1, op))}"/></g>` : '');
  // céu do trono: o escuro do Apocalipse com névoa quente
  const ceuT = (t, o = {}) => `<rect x="-2000" y="-2400" width="6000" height="6000" fill="#07060F"/>` + ceuApoc(t, { cor: '#6A4A3A', nevoa: 0.45, estrelas: 0.7, ...o });
  // chão do mar de vidro (Ap 4:6) bem largo, vazio
  const marVidro = (y, op = 1) => OP(op, `<ellipse cx="960" cy="${y}" rx="1700" ry="250" fill="#BFE6F6" opacity="0.1"/><ellipse cx="960" cy="${y}" rx="1300" ry="170" fill="none" stroke="#E8F8FF" stroke-width="4" opacity="0.25"/><ellipse cx="960" cy="${y}" rx="800" ry="100" fill="none" stroke="#E8F8FF" stroke-width="3" opacity="0.2"/>`);
  // ancião figurante (Ap 4:4; 5:8): veste branca, coroa de ouro; pés em (x, y). o.bow (0 a 1): prostra-se para o lado
  // dir (1 = para a direita); o.harpa, o.taca (com o.fumo); o.bracos; o.boca (0 a 1, cantando); o.olhar
  function anciaoP(x, y, s, i, t, o = {}) {
    const c = ANCIAO(i), bw = E.inOut(clamp(o.bow || 0)), dir = o.dir || 1, b = o.bracos ?? 0.25;
    let g = figP(0, 0, 1, c, t, { bracos: b, olhar: o.olhar ?? dir * 0.7, boca: o.boca || 0 });
    g += coroinha(0, -272, 1.15);
    const a = ((20 + b * 140) * PI) / 180, hx = 46 + Math.sin(a) * 60, hy = -172 + Math.cos(a) * 74;
    if (o.harpa) g += harpa(hx + 24, hy + 44, 0.48, 8);
    if (o.taca) g += tacaOuro(-hx, hy - 4, 0.62, t, o.fumo || 0);
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)}) rotate(${f1(dir * 38 * bw)}) scale(${r3(1 + 0.08 * bw)} ${r3(1 - 0.46 * bw)})">${g}</g>`;
  }
  // a roda de anciãos em volta do Cordeiro (vista larga): bow(i) 0 a 1, o: harpa, boca(i)
  const LUG = [[150, 830, 0.78], [330, 830, 0.78], [510, 830, 0.78], [250, 720, 0.6], [410, 720, 0.6], [560, 720, 0.6]];
  function roda(t, bow, o = {}) {
    let fundo = '', frente = '';
    [1, -1].forEach((sd) => LUG.forEach(([x, y, sc], k) => {
      const i = k + (sd < 0 ? 6 : 0), X = sd > 0 ? x : 1920 - x;
      const g = anciaoP(X, y, sc, i, t, { dir: sd, bow: bow(i), harpa: o.harpa, taca: o.taca, fumo: o.fumo, bracos: o.harpa ? 0.3 : 0.15, boca: o.boca ? o.boca(i) : 0 });
      if (k >= 3) fundo += g; else frente += g;
    }));
    return { fundo, frente };
  }
  // onda de voz em luz (o grito do anjo), do centro (x, y), começando em t0
  const onda = (x, y, t, t0) => { const p = prog(t, t0, t0 + 1.3); if (t < t0 || p >= 1) return ''; return `<circle cx="${x}" cy="${y}" r="${f1(90 + 1100 * E.out(p))}" fill="none" stroke="#FFE6A8" stroke-width="${f1(14 * (1 - p) + 2)}" opacity="${r3(0.55 * (1 - p))}"/>`; };
  // João de frente em close (choro e olhar)
  const joaoClose = (t, x, y, s, face, o = {}) => ({ x, y, s, c: JOAO_V, t, bob: o.bob || 0, cloakWind: 0.12, face, armL: { to: [-104, -128] }, armR: { to: [104, -128] } });

  // ---------------------------------------------------------------- 0. João na praia de Patmos
  // "Quem conta tudo isso é João." João velho na praia ao entardecer, o vento no manto; a câmera empurra até ele; em
  // "João" ele vira o rosto para a câmera.
  function scPraia(t) {
    const t0 = C[0], vira = E.inOut(prog(t, T.joao - 0.35, T.joao + 0.2));
    let s = patmos(t, { solX: 1560, solY: 500 }) + tinta('#3A3060', 0.14);
    const J = fig({ x: 820, y: 800, s: 0.92, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.45 + 0.15 * Math.sin(t * 1.3), lean: -2,
      face: { look: [lerp(0.85, 0.1, vira), lerp(-0.1, 0.2, vira)], blink: piscar(t, 4), lid: 0.2, curve: 0 },
      armL: { to: [-104, -130] }, armR: { to: [100, -132] } });
    s += J.tudo + vento(t, { n: 6, op: 0.22, y0: 200, y1: 700, ang: -4, sp: 900, cor: '#FFF2DC', seed: 17 });
    const [cx, cy, z] = cmv(t, t0, C[1], [960, 560, 1.0], [860, 480, 1.22]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 1. a ilha pequena no mar
  // "Ele estava numa ilha chamada Patmos, por causa da palavra de Deus." A câmera sai de perto do João e afasta: a ilha
  // de pedra, pequena, sozinha no mar, e o João minúsculo no alto dela.
  function ilha(t) {
    let g = `<path d="M 620 620 C 680 560 760 520 840 500 C 900 470 960 460 1010 480 C 1080 500 1150 540 1220 580 C 1270 600 1310 615 1340 630 Z" fill="#8A7058" ${stk(6)}/>`;
    g += `<path d="M 840 500 C 900 470 960 460 1010 480 C 980 520 930 560 880 600 L 760 620 C 790 570 810 530 840 500 Z" fill="#9C8268"/>`;
    g += `<path d="M 700 600 q 30 -30 60 -40 M 1100 560 q 40 10 70 40 M 930 500 q 10 40 -10 80" fill="none" stroke="#5A4634" stroke-width="5" stroke-linecap="round"/>`;
    g += `<path d="M 600 628 Q 980 650 1360 632" fill="none" stroke="#FFF2DC" stroke-width="6" opacity="${r3(0.5 + 0.3 * Math.sin(t * 2))}" stroke-linecap="round"/>`;
    g += fig({ x: 960, y: 474, s: 0.075, c: JOAO_V, t, cloakWind: 0.5, noShadow: true }).tudo;
    return g;
  }
  function scIlha(t) {
    const t0 = C[1], k = E.inOut(prog(t, t0, T.patmos));
    let s = ceu('tarde', t, { solX: 1500, solY: 380 });
    s += marGal(t, { hora: 'tarde', y: 470, bravo: 0.2, reflexo: 1500 });
    s += ilha(t) + passaros(t, 4, 200, 3, '#3A2F3A');
    const z = lerp(5.2, 1.0, k) + 0.06 * E.inOut(prog(t, T.palavra - 0.3, C[2])), cy = lerp(440, 520, k);
    return QC(olhar(s, 960, cy, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 2. um trono no céu
  // "Ali ele vê um trono no céu." João de costas no alto da rocha, de noite; a câmera sobe com o olhar dele e em
  // "trono" o céu se abre em luz: o trono é só luz (Deus não aparece como figura).
  function scTrono(t) {
    const t0 = C[2], ab = E.out(prog(t, T.trono - 0.45, T.trono + 0.6));
    let s = ceuT(t, { cor: '#3A3A7A', nevoa: 0.4, estrelas: 1 });
    s += OP(ab, raiosLuz(t, 1080, 260, 0.9, 1.3, 11, 1500));
    s += OP(0.12 + 0.88 * ab, tronoLuz(1080, 270, 0.5, t, { mar: 0, luz: 0.2 + 0.8 * ab }));
    s += `<path d="M -800 1600 L -800 900 C -300 860 200 840 560 860 C 800 875 1000 900 1300 960 C 1700 1040 2200 1060 2700 1050 L 2700 1600 Z" fill="#2A2436" ${stk(6)}/>`;
    s += costas({ x: 600, y: 872, s: 0.62, c: JOAO_V, t, cloakWind: 0.3, noShadow: true, luz: [0.6, 0.8 * ab], armR: { to: [100, -140] }, armL: { to: [-100, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, T.trono + 0.4, [700, 640, 1.35], [930, 470, 1.0]);
    const [sx, sy] = tremor(t, T.trono, 6, 0.4);
    return QC(olhar(s, cx, cy, z - 0.03 * prog(t, T.trono + 0.4, C[3]), sx, sy) + clarao(0.45 * pulso(t, T.trono - 0.1, 0.6), '#FFF6D8'), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 3a. o livro na mão direita de quem está no trono
  // Perto da luz do trono; em "direita" o livro aparece na luz, do lado direito de quem está sentado (à esquerda de quem
  // olha); a câmera vai até ele. Sem mão desenhada: o livro repousa na luz.
  function scTronoLivro(t) {
    const t0 = C[3], ap = E.out(prog(t, T.direita - 0.1, T.nele + 0.2));
    let s = ceuT(t) + tronoLuz(980, 470, 1.0, t, { mar: 0.7 });
    s += OP(ap, luzT(660, 560, 300, 0.9) + livroSelado(660, 560 + 24 * (1 - ap), 0.42, t, { brilho: 0.6 }));
    const cx = kf(t, [[t0, 980], [T.direita, 950], [C[4], 700]]), cy = kf(t, [[t0, 470], [T.direita, 480], [C[4], 550]]), z = kf(t, [[t0, 1.0], [T.direita, 1.06], [C[4], 1.6]]);
    return QC(olhar(s, cx, cy, z + empurra(t, t0, 0.04)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 3b. o rolo escrito dos dois lados
  // Close no livro em forma de rolo, na luz; em "escrito dos dois lados" o rolo gira e mostra o outro lado.
  function scLivro(t) {
    const t0 = C[4], vira = E.inOut(prog(t, T.escrito - 0.05, T.lados + 0.3)), sy0 = Math.cos(2 * PI * vira), sy = Math.abs(sy0) < 0.05 ? 0.05 : sy0;
    let s = ceuT(t, { estrelas: 0.5 }) + luzT(960, 470, 950, 0.75) + ciscos(t, 100, 100, 1720, 800, 14, 31, '#FFE6B0');
    s += `<g transform="translate(960 470) scale(1 ${r3(sy)})">${livroSelado(0, 0, 1.45, t, { brilho: 0.5 })}</g>`;
    const z = lerp(1.28, 1.06, E.inOut(prog(t, t0, C[5]))) + empurra(t, t0, 0.05);
    return QC(olhar(s, 960, 480, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3c. fechado com sete selos
  // A câmera corre pelos sete selos de cera, um a um, cada um acendendo quando ela passa.
  function scSelos(t) {
    const t0 = C[5], p = E.inOut(prog(t, t0 + 0.05, C[6] - 0.1)), sx = (i) => 960 + (-270 + 90 * i) * 1.6;
    const cx = lerp(sx(0), sx(6), p), ac = Math.round(p * 6);
    let s = ceuT(t, { estrelas: 0.4 }) + luzT(960, 500, 1100, 0.6);
    s += livroSelado(960, 500, 1.6, t, { brilho: 0.35, aceso: ac });
    return QC(olhar(s, cx, 500, 2.2 + 0.08 * p + empurra(t, t0, 0.06)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 4a. o anjo poderoso
  // O anjo aparece num clarão, grande, de pé na luz; em "pergunta" o braço sobe pelo lado até o alto, e em "alta voz" a
  // luz treme (trompa).
  function scAnjo(t) {
    const t0 = C[6], ap = E.out(prog(t, t0 - 0.05, T.anjo + 0.35)), sobe = E.inOut(prog(t, T.pergunta, T.alta + 0.1));
    const mao = kf2(t, [[t0, [104, -136]], [T.pergunta, [110, -150]], [T.pergunta + 0.35, [205, -255]], [T.alta + 0.1, [140, -455], EZ.snap]]);
    let s = ceuT(t, { cor: '#3A4A8A', nevoa: 0.5, luz: [1500, 120, 700, 0.45] });
    const A = fig({ x: 980, y: 930 + Math.sin(t * 1.5) * 8, s: 1.1, c: ANJO, t, bob: resp(t, 1) * 2,
      face: { look: [-0.1, -0.1 - 0.4 * sobe], blink: piscar(t, 7), brow: [[0.25, 0.3], [0.25, 0.3]], curve: 0 },
      armR: { to: mao, hand: 'mitt' }, armL: { to: [-110, -130] } });
    s += OP(ap, `<g style="mix-blend-mode:screen">${brilho(980, 560, 480, 0.85, 'jzGlowW')}</g>` + A.tudo);
    const [cx, cy, z] = cmv(t, t0, C[7], [980, 580, 0.95], [1000, 480, 1.15]);
    const [sx, sy] = tremor(t, T.alta, 10, 0.5);
    return QC(olhar(s, cx, cy, z, sx, sy) + clarao(0.7 * (1 - prog(t, t0, t0 + 0.5)), '#FFF8E8'), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 4b. "Quem é digno de romper os selos?"
  // Close no anjo gritando (a boca no ritmo da voz), o braço ainda erguido; a voz sai em ondas de luz.
  function scGrito(t) {
    const t0 = C[7], fala = t >= T.quem - 0.05 ? 1 : 0;
    let s = ceuT(t, { cor: '#3A4A8A', nevoa: 0.5, luz: [1500, 120, 700, 0.45] });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 520, 640, 0.8, 'jzGlowW')}</g>`;
    s += onda(960, 500, t, T.quem) + onda(960, 500, t, T.digno4) + onda(960, 500, t, T.abrir4);
    s += fig({ x: 960, y: 1040, s: 1.6, c: ANJO, t, bob: resp(t, 1) * 2,
      face: { look: [0, -0.05], blink: piscar(t, 7), brow: [[0.35, 0.4], [0.35, 0.4]], curve: 0, open: 0.75 * bocaDe(t, L(4)) * fala },
      armR: { to: [140, -455], hand: 'mitt' }, armL: { to: [-110, -130] } }).tudo;
    const [sx, sy] = tremor(t, T.quem, 12, 0.5);
    return QC(olhar(s, 960, 520, lerp(1.0, 1.12, E.inOut(prog(t, t0, C[8]))), sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 5a. e não aparece ninguém
  // A luz do trono longe, o livro nela, e o mar de vidro enorme e vazio na frente: ninguém. A câmera afasta devagar.
  function scNinguem(t) {
    const t0 = C[8];
    let s = ceuT(t, { cor: '#4A3A6A', nevoa: 0.35 }) + marVidro(760) + tronoLuz(960, 330, 0.5, t, { mar: 1 });
    s += luzT(810, 380, 110, 0.8) + livroSelado(810, 380, 0.2, t, { brilho: 0.4 });
    const [cx, cy, z] = cmv(t, t0, C[9], [880, 420, 1.45], [960, 520, 1.0]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // 5b. nem no céu: o céu escuro, vazio; a câmera desce
  function scCeuVazio(t) {
    const t0 = C[9];
    let s = ceuT(t, { cor: '#3A3A6A', nevoa: 0.6, estrelas: 1, seed: 33 });
    return QC(olhar(s, 960, lerp(300, 560, E.inOut(prog(t, t0, C[10]))), 1.05), { vig: 1.2 });
  }
  // 5c. nem na terra: a planície ao fim da tarde, sem ninguém; o vento; a câmera desce
  function scTerraVazia(t) {
    const t0 = C[10];
    let s = ceu('tarde', t, { solX: 1480, solY: 560 });
    s += `<path d="M -800 640 C -200 600 500 620 1000 600 C 1500 585 2100 620 2700 610 L 2700 1600 L -800 1600 Z" fill="#7A6450" ${stk(6)}/>`;
    s += `<path d="M -800 760 C 0 720 800 760 1400 730 C 1900 710 2300 740 2700 730 L 2700 1600 L -800 1600 Z" fill="#8A7058" ${stk(6)}/>`;
    s += pedra(1500, 760, 260, 110, '#6E5A48', 4) + vento(t, { n: 5, op: 0.2, y0: 300, y1: 800, ang: -3, sp: 900, cor: '#FFF2DC', seed: 9 });
    return QC(olhar(s, 960, lerp(420, 620, E.inOut(prog(t, t0, C[11]))), 1.05) + tinta('#2A2440', 0.12), { vig: 1.2 });
  }
  // 5d. nem debaixo da terra: o corte do chão, camadas de terra e pedra, cada vez mais escuro; a câmera desce
  function scDebaixo(t) {
    const t0 = C[11], k = E.inOut(prog(t, t0, C[12]));
    let s = ceu('tarde', t, { solX: 1480, solY: 300 });
    s += `<rect x="-800" y="0" width="3600" height="2400" fill="#4A3A2C"/><path d="M -800 0 L 2700 0" ${stk(8)}/>`;
    s += `<path d="M -800 -6 L 2700 -6" stroke="#6E8A4A" stroke-width="16"/>`;
    s += `<path d="M -800 300 C 0 280 900 330 1800 290 C 2200 280 2500 300 2700 296 L 2700 2400 L -800 2400 Z" fill="#3A2C22"/>`;
    s += `<path d="M -800 700 C 200 680 1000 730 1900 690 C 2300 680 2600 700 2700 696 L 2700 2400 L -800 2400 Z" fill="#241A14"/>`;
    s += `<path d="M 300 0 C 320 80 280 160 330 240 M 330 120 q 40 30 50 80 M 1500 0 C 1480 90 1530 150 1500 230 M 1500 120 q -40 20 -60 70" fill="none" stroke="#2A2018" stroke-width="7" stroke-linecap="round"/>`;
    s += pedra(600, 520, 220, 110, '#5A4A3C', 2) + pedra(1360, 470, 260, 120, '#56463A', 6) + pedra(960, 900, 300, 130, '#2E241C', 8);
    s += escurece(0.25 + 0.55 * k);
    return QC(olhar(s, 960, lerp(300, 720, k), 1.05), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 6. ninguém podia nem olhar pro livro
  // O livro sozinho, flutuando na luz; em volta só escuro e poeira de luz. A câmera aproxima devagar.
  function scSozinho(t) {
    const t0 = C[12];
    let s = ceuT(t, { cor: '#5A3A5A', nevoa: 0.4 }) + luzT(960, 460, 720, 0.6 + 0.08 * Math.sin(t * 1.4)) + marVidro(860, 0.7);
    s += livroSelado(960, 460 + Math.sin(t * 1.2) * 8, 0.9, t, { brilho: 0.7 + 0.2 * pulso(t, T.olhar6 - 0.1, 0.8) });
    s += ciscos(t, 300, 100, 1320, 800, 14, 31, '#FFE6B0');
    return QC(olhar(s, 960, 480, lerp(0.92, 1.14, E.inOut(prog(t, t0, C[13])))), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 7. João chorava muito
  // Close no rosto do João, as sobrancelhas caídas, as lágrimas descendo, os ombros tremendo; a câmera aproxima.
  function scChora(t) {
    const t0 = C[13], sol = 0.5 + 0.5 * Math.sin(t * 3.1);
    let s = ceuT(t, { cor: '#2A3A6A', nevoa: 0.4 }) + luzT(1560, 160, 520, 0.35) + tinta('#2A3A70', 0.18);
    const o = joaoClose(t, 960, 1110, 1.45, { look: [0.05, 0.4], blink: piscar(t, 4), lid: 0.45, brow: [[-0.7, 0.25], [-0.7, 0.25]], curve: -0.55, open: 0.14 * sol }, { bob: Math.sin(t * 19) * 2.5 * sol });
    s += fig(o).tudo + lagrima(o, t, E.out(prog(t, t0, T.chorava + 0.1)));
    const [cx, cy, z] = cmv(t, t0, C[14], [960, 560, 1.0], [960, 520, 1.16]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 8a. um dos anciãos diz
  // O ancião (coroa de ouro, veste branca) vem da luz até o João e se inclina para ele.
  function scAnciao(t) {
    const t0 = C[14], ax = kf(t, [[t0, 1600], [T.anciaos + 0.15, 1270]]), anda = t < T.anciaos + 0.15, inc = E.inOut(prog(t, T.anciaos + 0.1, T.diz + 0.2));
    let s = ceuT(t) + luzT(1400, 300, 700, 0.7) + marVidro(980, 0.8);
    const jo = joaoClose(t, 620, 960, 1.0, { look: [lerp(0.2, 0.8, inc), lerp(0.4, -0.05, inc)], blink: piscar(t, 4), lid: 0.4, brow: [[-0.7, 0.25], [-0.7, 0.25]], curve: -0.5 }, { bob: Math.sin(t * 19) * 2 });
    s += fig(jo).tudo + lagrima(jo, t, 0.8);
    s += fig({ x: ax, y: 960, s: 1.0, c: ANCIAO(0), t, walk: anda ? t * 9 : null, lean: -8 * inc, bob: resp(t, 2) * 2,
      face: { look: [-0.8, 0.15], blink: piscar(t, 6), curve: 0.25, brow: [[0, 0.2], [0, 0.2]] },
      armL: { to: kf2(t, [[t0, [-104, -130]], [T.diz - 0.2, [-104, -130]], [T.diz + 0.3, [-190, -220]]]), hand: 'mitt' }, armR: { to: [104, -132] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, C[15], [1020, 560, 1.0], [940, 540, 1.08]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 8b. "Não chore! Eis que o Leão da tribo de Judá venceu"
  // Mais perto dos dois; o ancião fala (a boca só na fala dele); em "Eis" o braço sobe pelo lado e aponta para o alto, para
  // a luz do trono; o João para de chorar e olha para onde ele aponta.
  function scLeao(t) {
    const t0 = C[15], fala = t >= T.nao - 0.05 ? 1 : 0, ap = E.inOut(prog(t, T.eis - 0.1, T.eis + 0.6)), seca = E.inOut(prog(t, t0, T.eis + 0.4));
    let s = ceuT(t) + luzT(1720, 80, 760, 0.55 + 0.3 * pulso(t, T.leao8, 0.8)) + marVidro(1060, 0.8);
    const jo = joaoClose(t, 700, 1040, 1.2, { look: [lerp(0.8, 0.7, ap), lerp(-0.1, -0.75, ap)], blink: piscar(t, 4), lid: lerp(0.4, 0, seca),
      brow: [[lerp(-0.7, -0.2, seca), lerp(0.25, 0.45, seca)], [lerp(-0.7, -0.2, seca), lerp(0.25, 0.45, seca)]], curve: lerp(-0.5, 0, seca), wide: 0.25 * ap });
    s += fig(jo).tudo + lagrima(jo, t, 0.8 * (1 - seca));
    const mao = kf2(t, [[t0, [104, -134]], [T.eis - 0.1, [104, -134]], [T.eis + 0.25, [210, -260]], [T.eis + 0.6, [175, -445], EZ.snap]]);
    s += fig({ x: 1240, y: 1040, s: 1.2, c: ANCIAO(0), t, lean: -5, bob: resp(t, 2) * 2,
      face: { look: [lerp(-0.8, -0.5, ap), lerp(0.1, -0.2, ap)], blink: piscar(t, 6), curve: 0.3, brow: [[0, 0.3], [0, 0.3]], open: 0.6 * bocaDe(t, L(8)) * fala },
      armR: { to: mao, hand: 'mitt' }, armL: { to: [-104, -130] } }).tudo;
    const cx = kf(t, [[t0, 980], [T.eis, 980], [T.eis + 0.7, 1060]]), cy = kf(t, [[t0, 560], [T.eis, 560], [T.eis + 0.7, 500]]);
    const z = kf(t, [[t0, 1.14], [T.eis, 1.1], [T.eis + 0.7, 1.04]]) + empurra(t, T.venceu, 0.05);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 9. Anunciaram um leão.
  // João de costas diante da luz; a luz cresce, à espera de quem vai aparecer; em "leão" ela pulsa e o quadro treme
  // (o som grave). Nenhum leão desenhado.
  function scAnuncio(t) {
    const t0 = C[16], cr = E.inOut(prog(t, t0, C[17])), pl = pulso(t, T.leao9, 0.7);
    let s = ceuT(t, { cor: '#5A3A3A' }) + marVidro(1000, 0.8);
    s += luzT(1260, 420, 360 + 340 * cr + 160 * pl, 0.6 + 0.3 * cr + 0.2 * pl) + raiosLuz(t, 1260, 420, 0.3 * cr + 0.4 * pl, 6.2, 12, 1100);
    s += costas({ x: 640, y: 1060, s: 1.05, c: JOAO_V, t, cloakWind: 0.2 + 0.3 * pl, noShadow: true, lean: 3 * cr, luz: [0.7, 0.5 + 0.4 * cr], armR: { to: [100, -140] }, armL: { to: [-100, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, C[17], [820, 580, 1.0], [980, 500, 1.16]);
    const [sx, sy] = tremor(t, T.leao9, 12, 0.5);
    return QC(olhar(s, cx, cy, z, sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 10a. Quando João olha
  // O rosto do João de perto, virado para a luz à direita; em "olha" os olhos se arregalam; a luz quente cresce no rosto
  // e a câmera empurra até os olhos.
  function scOlha(t) {
    const t0 = C[17], ar = E.out(prog(t, T.olha - 0.1, T.olha + 0.3)), lz = E.inOut(prog(t, t0, C[18]));
    let s = ceuT(t, { cor: '#5A3A3A' }) + luzT(1760, 460, 900, 0.35 + 0.55 * lz);
    const o = joaoClose(t, 860, 1140, 1.5, { look: [0.75, -0.3], blink: ar > 0.5 ? 0 : piscar(t, 4), wide: 0.55 * ar, brow: [[0.1, 0.2 + 0.5 * ar], [0.1, 0.2 + 0.5 * ar]], curve: 0, open: 0.18 * ar, mouth: ar > 0.5 ? 'o' : null });
    s += fig(o).tudo + lagrima(o, t, 0.4 * (1 - ar)) + calor(1200, 520, 700, 0.5 * lz);
    const [cx, cy, z] = cmv(t, t0, C[18], [920, 580, 1.0], [880, 530, 1.34]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 10b. é um Cordeiro, que parecia ter sido morto, de pé
  // O clarão e o Cordeiro de pé no meio da luz do trono, com a marca no pescoço (Ap 5:6). A câmera começa colada nele e
  // recua revelando; em "morto" aproxima da marca; em "de pé" ele levanta a cabeça e a câmera abre de baixo.
  function scCordeiro(t) {
    const t0 = C[18], ab = E.out(prog(t, t0, t0 + 1.0));
    let s = ceuT(t) + tronoLuz(960, 300, 0.85, t, { mar: 1 }) + marVidro(820, 0.7);
    s += cordeiro(960, 800, 1.25, t, { luz: 1, marca: lerp(0.6, 1, E.inOut(prog(t, T.morto10 - 0.2, T.morto10 + 0.4))), olha: kf(t, [[t0, 0.1], [T.pe - 0.1, 0.1], [T.pe + 0.4, -0.55]]) });
    s += ciscos(t, 400, 200, 1120, 700, 12, 41, '#FFE6B0');
    const cx = kf(t, [[t0, 1120], [t0 + 1.0, 960, E.out], [T.morto10 - 0.2, 970], [T.morto10 + 0.5, 1060], [T.pe - 0.1, 1060], [T.pe + 0.5, 980]]);
    const cy = kf(t, [[t0, 530], [t0 + 1.0, 520, E.out], [T.morto10 - 0.2, 520], [T.morto10 + 0.5, 590], [T.pe - 0.1, 590], [T.pe + 0.5, 600]]);
    const z = kf(t, [[t0, 2.4], [t0 + 1.0, 1.0, E.out], [T.morto10 - 0.2, 1.03], [T.morto10 + 0.5, 1.3], [T.pe - 0.1, 1.3], [T.pe + 0.5, 1.12]]);
    return QC(olhar(s, cx, cy, z) + clarao(0.85 * (1 - ab), '#FFFFFF'), { vig: 1.05 });
  }

  // ---------------------------------------------------------------- 11a. O Cordeiro pega o livro
  // O livro desce flutuando da luz do trono até a frente do Cordeiro (ele não tem mãos); o Cordeiro levanta a cabeça
  // para ele e, quando chega, baixa; a câmera acompanha a descida.
  function scPega(t) {
    const t0 = C[19], d = E.inOut(prog(t, t0, T.pega + 0.25)), ch = pulso(t, T.pega + 0.2, 0.6);
    let s = ceuT(t) + tronoLuz(960, 300, 0.85, t, { mar: 1 }) + marVidro(820, 0.7);
    s += cordeiro(960, 800, 1.25, t, { luz: 1, marca: 1, olha: kf(t, [[t0, -0.6], [T.pega, -0.4], [T.pega + 0.4, 0.15]]) });
    const bx = lerp(1000, 1330, d), by = lerp(160, 560, d) + Math.sin(t * 1.3) * 6 * d;
    s += luzT(bx, by, 220 + 120 * ch, 0.8) + livroSelado(bx, by, lerp(0.12, 0.3, d), t, { brilho: 0.5 + 0.5 * ch });
    const [cx, cy, z] = cmv(t, t0, T.pega + 0.4, [1040, 360, 1.05], [1130, 540, 1.28]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 11b. os seres viventes e os anciãos se prostram
  // Larga: o trono de luz, o Cordeiro com o livro, os anciãos dos dois lados. Os seres viventes não são desenhados: em
  // "seres viventes" a luz do trono pulsa e troveja; em "prostram" os anciãos se curvam até o chão, um depois do outro.
  function scProstram(t) {
    const t0 = C[20], pv = pulso(t, T.seres + 0.05, 0.9);
    let s = ceuT(t) + tronoLuz(960, 280, 0.6, t, { mar: 1 }) + luzT(960, 260, 700, 0.6 * pv) + marVidro(760, 0.8);
    const R = roda(t, (i) => prog(t, T.prostram - 0.35 + 0.07 * (i % 6), T.prostram + 0.45 + 0.07 * (i % 6)));
    s += R.fundo + cordeiro(960, 720, 0.62, t, { luz: 1, marca: 1 }) + luzT(1130, 590, 120, 0.8) + livroSelado(1130, 590, 0.2, t, { brilho: 0.6 }) + R.frente;
    const [cx, cy, z] = cmv(t, t0, T.prostram - 0.3, [960, 560, 1.12], [960, 540, 1.0]);
    const [sx, sy] = tremor(t, T.seres, 7, 0.45);
    return QC(olhar(s, cx, cy, z + empurra(t, T.prostram, 0.04), sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 12. harpas e taças de ouro cheias de incenso
  // Três anciãos de perto, olhando para a luz do alto; em "harpas" eles erguem as harpas, em "taças" erguem as taças de
  // ouro, e a fumaça do incenso começa a subir.
  const XA = [540, 960, 1380];
  function tres(t) {
    const h = E.inOut(prog(t, T.harpas - 0.2, T.harpas + 0.35)), c = E.inOut(prog(t, T.tacas - 0.2, T.tacas + 0.35)), fm = E.inOut(prog(t, T.tacas, T.tacas + 1.2));
    let s = '';
    XA.forEach((x, k) => {
      s += fig({ x, y: 920 + (k === 1 ? 20 : 0), s: 0.85, c: ANCIAO(k + 1), t, bob: resp(t, k) * 2, lean: (k - 1) * -2,
        face: { look: [(1 - k) * 0.2, -0.55], blink: piscar(t, k + 2), curve: 0.25, brow: [[0, 0.25], [0, 0.25]] },
        armR: { to: [lerp(110, 175, h), lerp(-128, -235, h)], hand: 'mitt', front: true, prop: (px, py) => harpa(px + 22, py + 66, 0.5, 6) },
        armL: { to: [lerp(-110, -170, c), lerp(-128, -235, c)], hand: 'mitt', front: true, prop: (px, py) => tacaOuro(px, py - 14, 0.9, t, fm) } }).tudo;
    });
    return s;
  }
  function scHarpas(t) {
    const t0 = C[21];
    let s = ceuT(t) + luzT(960, 40, 1000, 0.75) + tres(t);
    const cx = kf(t, [[t0, 1000], [T.tacas - 0.2, 980], [T.tacas + 0.6, 960]]), cy = kf(t, [[t0, 500], [T.tacas - 0.2, 510], [T.tacas + 0.6, 540]]);
    const z = kf(t, [[t0, 1.3], [T.tacas - 0.2, 1.22], [T.tacas + 0.6, 1.02]]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 12b. são as orações dos santos
  // A fumaça das taças sobe até a luz do trono, lá no alto, e a câmera sobe com ela; em "orações" a câmera desce até as
  // taças.
  function scOracoes(t) {
    const t0 = C[22];
    let s = ceuT(t) + luzT(960, -650, 1100, 0.85) + tronoLuz(960, -650, 0.6, t, { mar: 0 });
    XA.forEach((x) => { for (let j = 0; j < 4; j++) s += fumaca(x - 145, 640 - j * 430, t + j * 1.9, 2.4 - j * 0.3, 2.6); });
    s += tres(t);
    const cy = kf(t, [[t0, 540], [T.incenso12 + 0.3, -300], [T.oracoes - 0.1, -330], [T.oracoes + 0.8, 600]]);
    const cx = kf(t, [[t0, 960], [T.oracoes - 0.1, 960], [T.oracoes + 0.8, 860]]);
    const z = kf(t, [[t0, 1.02], [T.incenso12 + 0.3, 0.95], [T.oracoes - 0.1, 0.95], [T.oracoes + 0.8, 1.3]]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 13. Guarda essas taças.
  // Close grande numa taça de ouro fumegando, na luz quente; a câmera aproxima e, em "último selo", dá um empurrão.
  function scTaca(t) {
    const t0 = C[23], pl = pulso(t, T.ultimo, 0.9);
    let s = ceuT(t, { estrelas: 0.4 }) + `<g style="mix-blend-mode:screen"><circle cx="960" cy="520" r="${f1(620 + 80 * pl)}" fill="url(#qcVela)" opacity="${r3(0.55 + 0.25 * pl)}"/></g>`;
    s += tacaOuro(960, 690, 4.0, t, 1);
    s += ciscos(t, 400, 100, 1120, 700, 10, 53, '#FFE6B0');
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[24]))) + empurra(t, T.ultimo, 0.05);
    return QC(olhar(s, 960, lerp(560, 520, prog(t, t0, C[24])), z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 14a. E todos cantam
  // Larga: os anciãos de pé em volta do Cordeiro, com as harpas, cantando; a câmera passa de um lado ao outro.
  function scCantam(t) {
    const t0 = C[24];
    let s = ceuT(t) + tronoLuz(960, 280, 0.6, t, { mar: 1 }) + marVidro(760, 0.8);
    const R = roda(t, () => 0, { harpa: true, boca: (i) => 0.35 + 0.3 * Math.sin(t * 5 + i) });
    s += R.fundo + cordeiro(960, 720, 0.62, t, { luz: 1, marca: 1, olha: -0.2 }) + luzT(1130, 590, 120, 0.8) + livroSelado(1130, 590, 0.2, t, { brilho: 0.6 }) + R.frente;
    const [cx, cy, z] = cmv(t, t0, C[25], [840, 560, 1.12], [1080, 540, 1.08]);
    return QC(olhar(s, cx, cy, z + empurra(t, t0, 0.04)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 14b. "Tu és digno de receber o livro e de abrir os seus selos"
  // O Cordeiro com o livro na luz; em "livro" o livro brilha; em "abrir os seus selos" os selos acendem um a um; a câmera
  // vai até o livro.
  function scDigno(t) {
    const t0 = C[25], ac = t >= T.abrir14 ? Math.min(6, Math.floor(prog(t, T.abrir14, T.selos14 + 0.4) * 7)) : null;
    let s = ceuT(t) + luzT(960, 200, 1100, 0.65) + marVidro(880, 0.7);
    s += cordeiro(880, 840, 1.2, t, { luz: 1, marca: 1, olha: 0.05 });
    const by = 580 + Math.sin(t * 1.3) * 6, b = pulso(t, T.livro14, 0.9);
    s += luzT(1250, by, 240 + 80 * b, 0.8) + livroSelado(1250, by, 0.34, t, { brilho: 0.5 + 0.5 * b, aceso: ac });
    const [cx, cy, z] = cmv(t, T.livro14 - 0.3, T.selos14 + 0.2, [980, 540, 1.04], [1170, 560, 1.32]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 14c. "pois foste morto, e com teu sangue compraste para Deus"
  // Close no Cordeiro e na marca, luz suave; em "morto" a câmera aproxima da marca; em "Deus" a luz do alto cresce e a
  // câmera sobe um pouco.
  function scMorto(t) {
    const t0 = C[26], sb = E.inOut(prog(t, T.deus - 0.3, T.deus + 0.6));
    let s = ceuT(t) + luzT(1000, -100, 900, 0.35 + 0.5 * sb) + luzT(1050, 520, 700, 0.35);
    s += cordeiro(880, 960, 2.1, t, { luz: 0.6, marca: 1, olha: lerp(0.1, -0.35, sb) });
    const cx = kf(t, [[t0, 1120], [T.morto14 - 0.15, 1110], [T.morto14 + 0.6, 1080], [T.deus - 0.3, 1080], [T.deus + 0.6, 1060]]);
    const cy = kf(t, [[t0, 520], [T.morto14 - 0.15, 525], [T.morto14 + 0.6, 575], [T.deus - 0.3, 575], [T.deus + 0.6, 450]]);
    const z = kf(t, [[t0, 1.0], [T.morto14 - 0.15, 1.02], [T.morto14 + 0.6, 1.2], [T.deus - 0.3, 1.22], [T.deus + 0.6, 1.08]]);
    return QC(olhar(s, cx, cy, z), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 14d. homens de toda tribo, língua, povo e nação
  // Uma multidão de gente de todo jeito (cor de pele, roupa, pano na cabeça), na luz; a câmera começa perto e abre.
  const NACAO = (i) => {
    const r = rng(i * 7 + 3), q = () => Math.floor(r() * 997);
    return { skin: PELE[q() % 6], hair: ['#191919', '#2A1D16', '#5A4636', '#3A2A22', '#9C958C', '#B0602A'][q() % 6], hairType: ['cloth', 'short', 'wild', 'cloth', 'short'][q() % 5],
      cloth: ['#E8DFD3', '#C94A4A', '#2E6ACF', '#E8C55A', '#3E9A6A', '#F2F2F2', '#8A4ACF'][q() % 7], band: ['#7B5A3A', '#E8C55A', '#2E4C8E', '#8A2A2A'][q() % 4],
      beard: q() % 3 === 0, robe: ['#A84A3A', '#3A6A9A', '#C9A45A', '#5A8A4A', '#E8E0CC', '#7A4A8A', '#D9774A', '#4A5A6A'][q() % 8], sash: ['#E8C55A', '#5A3A22', '#F2F2F2', '#2E2A24'][q() % 4], shoe: '#4A3222' };
  };
  function scNacoes(t) {
    const t0 = C[27], ab = E.inOut(prog(t, T.toda - 0.2, T.nacao + 0.3));
    let s = ceuT(t, { estrelas: 0.5 }) + luzT(960, -120, 1300, 0.85) + raiosLuz(t, 960, -200, 0.5, 1.4, 11, 1500);
    s += multidao(t, { x0: -500, x1: 2420, y0: 560, y1: 980, fileiras: 5, n: 13, s0: 0.38, s1: 0.95, c: NACAO, seed: 61, bracos: (i, tt) => 0.15 + 0.35 * E.inOut(prog(tt, T.toda + (i % 7) * 0.08, T.toda + 0.8 + (i % 7) * 0.08)), olhar: 0 });
    const cx = 960, cy = lerp(620, 520, ab), z = lerp(1.75, 0.95, ab) + 0.03 * E.inOut(prog(t, t0, T.toda));
    return QC(olhar(s, cx, cy, z) + tinta('#FFD27A', 0.06), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 15a. Ele não é digno por ser o mais forte.
  // O Cordeiro pequeno diante da luz enorme do trono, os anciãos prostrados em volta: a câmera sai de perto dele e afasta
  // até ele ficar pequeno no meio de tudo.
  function scForte(t) {
    const t0 = C[28];
    let s = ceuT(t) + tronoLuz(960, 300, 0.95, t, { mar: 1 }) + marVidro(800, 0.8);
    const R = roda(t, () => 1);
    s += R.fundo + cordeiro(960, 760, 0.55, t, { luz: 1, marca: 1 }) + luzT(1100, 650, 80, 0.8) + livroSelado(1100, 650, 0.18, t, { brilho: 0.6 }) + R.frente;
    const [cx, cy, z] = cmv(t, t0, C[29], [1000, 680, 2.0], [960, 520, 0.98]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 15b. É digno porque foi morto.
  // Close no Cordeiro (virado para o outro lado), com a marca, na luz suave; a câmera aproxima devagar; em "morto" a luz
  // em volta dele pulsa de leve.
  function scPorque(t) {
    const t0 = C[29], pl = pulso(t, T.morto15, 1.0);
    let s = ceuT(t, { estrelas: 0.5 }) + luzT(900, 380, 900, 0.45 + 0.25 * pl);
    s += cordeiro(1040, 960, 2.0, t, { flip: true, luz: 0.7 + 0.3 * pl, marca: 1, olha: 0.05 });
    const [cx, cy, z] = cmv(t, t0, C[30], [900, 540, 1.0], [860, 570, 1.14]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scPraia, ref: null, cut: true },
    { a: C[1], b: C[2], f: scIlha, ref: [[seg(L(1)), 'Apocalipse 1:9']], cut: true },
    { a: C[2], b: C[3], f: scTrono, ref: [[seg(L(2)), 'Apocalipse 4:2']], cut: true },
    { a: C[3], b: C[4], f: scTronoLivro, ref: [[seg(L(3)), 'Apocalipse 5:1']], cut: true },
    { a: C[4], b: C[5], f: scLivro, ref: null, cut: true },
    { a: C[5], b: C[6], f: scSelos, ref: null, cut: true },
    { a: C[6], b: C[7], f: scAnjo, ref: [[seg(L(4)), 'Apocalipse 5:2']], cut: true },
    { a: C[7], b: C[8], f: scGrito, ref: null, cut: true },
    { a: C[8], b: C[9], f: scNinguem, ref: [[seg(L(5)), 'Apocalipse 5:3']], cut: true },
    { a: C[9], b: C[10], f: scCeuVazio, ref: null, cut: true },
    { a: C[10], b: C[11], f: scTerraVazia, ref: null, cut: true },
    { a: C[11], b: C[12], f: scDebaixo, ref: null, cut: true },
    { a: C[12], b: C[13], f: scSozinho, ref: null, cut: true },
    { a: C[13], b: C[14], f: scChora, ref: [[seg(L(7)), 'Apocalipse 5:4']], cut: true },
    { a: C[14], b: C[15], f: scAnciao, ref: [[seg(L(8)), 'Apocalipse 5:5']], cut: true },
    { a: C[15], b: C[16], f: scLeao, ref: null, cut: true },
    { a: C[16], b: C[17], f: scAnuncio, ref: null, cut: true },
    { a: C[17], b: C[18], f: scOlha, ref: [[seg(L(10)), 'Apocalipse 5:6']], cut: true },
    { a: C[18], b: C[19], f: scCordeiro, ref: null, cut: true },
    { a: C[19], b: C[20], f: scPega, ref: [[seg(L(11)), 'Apocalipse 5:7']], cut: true },
    { a: C[20], b: C[21], f: scProstram, ref: [[T.seres, 'Apocalipse 5:8']], cut: true },
    { a: C[21], b: C[22], f: scHarpas, ref: null, cut: true },
    { a: C[22], b: C[23], f: scOracoes, ref: null, cut: true },
    { a: C[23], b: C[24], f: scTaca, ref: null, cut: true },
    { a: C[24], b: C[25], f: scCantam, ref: [[seg(L(14)), 'Apocalipse 5:9']], cut: true },
    { a: C[25], b: C[26], f: scDigno, ref: null, cut: true },
    { a: C[26], b: C[27], f: scMorto, ref: null, cut: true },
    { a: C[27], b: C[28], f: scNacoes, ref: null, cut: true },
    { a: C[28], b: C[29], f: scForte, ref: null, cut: true },
    { a: C[29], b: C[30], f: scPorque, ref: null, cut: true },
  ];
  const som = [
    // 0-1. a praia e a ilha: vento e mar
    [C[0] - 0.1, 'whoosh2', 0.28], [C[0], 'vento_a', 0.28, C[2] - C[0]], [C[0], 'agua', 0.28, C[2] - C[0]],
    [C[1] - 0.1, 'whoosh2', 0.4], [C[1] + 0.5, 'passaros', 0.18],
    // 2. o céu se abre
    [T.trono - 0.7, 'riser', 0.3], [T.trono - 0.05, 'ceu_abre', 0.45],
    // 3. o livro aparece, o rolo gira, os selos
    [T.direita, 'brisa', 0.25], [C[4] - 0.05, 'pergaminho', 0.35], [T.escrito, 'pergaminho', 0.28], [T.sete, 'tinido_a', 0.3],
    // 4. o anjo
    [C[6] - 0.15, 'whoosh2', 0.35], [T.pergunta, 'pano', 0.25], [T.alta, 'trompa_a', 0.45], [T.quem - 0.02, 'trovao', 0.5],
    // 5. ninguém: quase silêncio; só o vento na terra vazia
    [C[9] - 0.08, 'whoosh2', 0.22], [C[10] - 0.08, 'whoosh2', 0.22], [C[10], 'vento_a', 0.16, C[11] - C[10]], [C[11] - 0.08, 'whoosh2', 0.22],
    // 8. o ancião
    [C[14] + 0.1, 'passos_b', 0.25], [T.eis, 'pano', 0.25], [T.venceu, 'tambor', 0.4],
    // 9. anunciaram um leão
    [T.leao9 - 0.7, 'riser', 0.3], [T.leao9, 'rosnado', 0.3],
    // 10. o Cordeiro
    [C[18] - 0.05, 'sino_grave', 0.5],
    // 11. pega o livro; os seres viventes (luz e trovão); a prostração
    [T.pega + 0.1, 'pergaminho', 0.32], [T.seres, 'trovao', 0.3], [T.prostram, 'pano', 0.35],
    // 12. harpas, taças, orações
    [T.harpas, 'tinido_a', 0.28], [T.tacas, 'taca', 0.35], [T.incenso12 - 0.6, 'brisa', 0.22], [T.oracoes - 0.05, 'whoosh2', 0.25],
    // 13. a taça
    [C[23], 'brasas', 0.2, C[24] - C[23]], [T.ultimo, 'sino_grave', 0.3],
    // 14. o cântico e as nações
    [C[24] - 0.1, 'whoosh2', 0.3], [C[24], 'multidao', 0.14, C[28] - C[24]], [T.abrir14, 'tinido_a', 0.25], [T.toda - 0.1, 'ceu_abre', 0.35],
    // 15. digno porque foi morto
    [C[28] - 0.1, 'whoosh2', 0.25], [T.morto15, 'coracao', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 3
// Bloco 3: o 1º selo, o cavalo branco (parte 3 do roteiro, Ap 6:1-2; 19:11-15), de LIMITES[2] a LIMITES[3].
// O cartão do 1º selo; o céu escuro com a luz do trono e o relâmpago no "Venha!" (o ser vivente não aparece: é a voz);
// o cavalo branco sai da névoa em silhueta e ganha cor; o arco na mão; a coroa desce da luz e pousa na cabeça; o galope;
// o cavaleiro parado em silhueta ("o texto não diz"); o céu aberto de Ap 19:11 com um cavalo branco ao longe; a
// comparação dos objetos (cap. 19 contra cap. 6) e o laço "FOI DADA".
const BLOCO_3 = (() => {
  const K = 3;
  const L = (j) => PARTS[K - 1] + j;          // frase j desta parte
  const T = {
    rompe: pw(L(0), 'rompe'),
    com: pw(L(1), 'com'), trovao: pw(L(1), 'trovão'), venha: pw(L(1), 'venha'),
    aparece: pw(L(2), 'aparece'), cavalo: pw(L(2), 'cavalo'), branco: pw(L(2), 'branco'),
    empunha: pw(L(3), 'empunha'), arco: pw(L(3), 'arco'), foi: pw(L(3), 'foilhe'), dada: pw(L(3), 'dada'), coroa: pw(L(3), 'coroa'),
    e3: pw(L(3), 'e'), sai: pw(L(3), 'sai'), vencedor: pw(L(3), 'vencedor'), vencer: pw(L(3), 'vencer'),
    quem: pw(L(4), 'quem'), texto: pw(L(4), 'texto'), nao: pw(L(4), 'não'),
    jesus: pw(L(5), 'jesus'), capitulo: pw(L(5), 'capítulo'), o5: pw(L(5), 'o'), fiel: pw(L(5), 'fiel'), cavalo5: pw(L(5), 'cavalo'),
    la: pw(L(6), 'lá'), muitas: pw(L(6), 'muitas'), coroas: pw(L(6), 'coroas'), espada: pw(L(6), 'espada'),
    aqui: pw(L(6), 'aqui'), arco6: pw(L(6), 'arco'), coroa6: pw(L(6), 'coroa'), so: pw(L(6), 'só'),
    responde: pw(L(7), 'responde'), mas: pw(L(7), 'mas'), foi7: pw(L(7), 'foi'), dada7: pw(L(7), 'dada'),
  };
  T.pousa = T.coroa + 0.25;                       // a coroa chega na cabeça
  const C = [LIMITES[K - 1], at(L(1)), T.com - 0.1, at(L(2)), at(L(3)), T.foi - 0.12, T.e3 - 0.1, at(L(4)), at(L(5)), T.o5 - 0.1,
    at(L(6)), T.la - 0.1, T.aqui - 0.12, at(L(7)), T.mas - 0.12, LIMITES[K]];

  // ---------------------------------------------------------------- peças deste bloco
  const RS = 0.54;                                // escala do cavaleiro no lombo (a mesma do cavaleiro() do comum.js)
  // ponto P (coordenadas do boneco do cavaleiro) no quadro, para o cavaleiro o: [x, y, giro, escala]
  function ptCav(o, P) {
    const t = o.t || 0, run = o.galope != null, bob = run ? Math.sin(o.galope * 2) * 7 : Math.sin(t * 1.7) * 1.5, inc = run ? 8 : 0;
    let x = P[0] * RS, y = P[1] * RS;
    const a = (inc * PI) / 180, dx = x, dy = y + 150;
    x = dx * Math.cos(a) - dy * Math.sin(a); y = -150 + dx * Math.sin(a) + dy * Math.cos(a);
    x += 6; y += -286 + 150 * RS + bob;
    let rot = inc;
    if (o.empina) { const b = (-o.empina * PI) / 180, ex = x + 84, ey = y; x = -84 + ex * Math.cos(b) - ey * Math.sin(b); y = ex * Math.sin(b) + ey * Math.cos(b); rot -= o.empina; }
    const S = o.s || 1, fx = o.flip ? -1 : 1;
    return [o.x + x * S * fx, o.y + y * S, rot * fx, RS * S];
  }
  // o cavaleiro sem capuz e sem a coroa de silhueta (a coroa de ouro é desenhada à parte, por cima)
  const semCoroa = (svg) => svg.replace(/<g transform="translate\(0 -90\) rotate\(0\)">[\s\S]*?<\/g>/g, '');
  const cav = (o) => semCoroa(cavaleiro({ ...o, coroa: true }));
  // a coroa de ouro na cabeça do cavaleiro o; dy: quanto ela ainda está acima (px do quadro); glow: o brilho em volta
  function coroaOuro(o, dy = 0, glow = 0.4, op = 1) {
    const [x, y, rot, sc] = ptCav(o, [0, -488]);
    return OP(op, `<g style="mix-blend-mode:screen">${brilho(x, y - 44 * sc + dy, 230 * sc, glow, 'jzGlowW')}</g>` + G(x, y + dy, sc, crownSvg(), rot));
  }
  // relâmpago em zigue-zague de (x, y0) até y1, aceso com força k (0 a 1)
  function raio(x, y0, y1, k, seed) {
    if (k <= 0.01) return '';
    const r = rng(seed), p = [[x, y0]];
    let xx = x;
    for (let i = 1; i <= 9; i++) { xx += (r() - 0.5) * 150; p.push([xx, lerp(y0, y1, i / 9)]); }
    const b = p[4], c = p[6];
    const ramo = M_([b, [b[0] + 80, b[1] + 60], [b[0] + 70, b[1] + 150], [b[0] + 150, b[1] + 240]]) + ' ' + M_([c, [c[0] - 90, c[1] + 50], [c[0] - 110, c[1] + 140]]);
    return `<g style="mix-blend-mode:screen" opacity="${r3(k)}"><path d="${M_(p)}" fill="none" stroke="#9FB4FF" stroke-width="46" opacity="0.4" filter="url(#njBlur)"/>` +
      `<path d="${M_(p)} ${ramo}" fill="none" stroke="#DDE6FF" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="${M_(p)}" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/></g>`;
  }
  // acende, pisca e apaga em ~0,5 s
  const pisca = (t, t0) => { const u = t - t0; if (u < 0 || u > 0.55) return 0; return (u < 0.07 ? 1 : u < 0.12 ? 0.2 : 1) * (1 - u / 0.55); };
  // nuvens escuras de tempestade numa faixa em torno de y, com a barriga acesa pela luz de trás (luz 0 a 1)
  function nuvensEscuras(t, y, seed, o = {}) {
    const r = rng(seed), n = o.n || 13, lz = o.luz ?? 0.4, abre = o.abre || 0;
    let s = '';
    for (let i = 0; i < n; i++) {
      let x = -500 + (i + 0.5) * (2920 / n) + (r() - 0.5) * 160 + Math.sin(t * 0.25 + i) * 30;
      x += (x < 960 ? -1 : 1) * abre * (700 + r() * 300);
      const yy = y + (r() - 0.5) * (o.alt || 220), rx = 230 + r() * 240, ry = 80 + r() * 70;
      s += `<ellipse cx="${f1(x)}" cy="${f1(yy + 14)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#3A2E56" opacity="${r3(lz)}"/><ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${i % 2 ? '#15101F' : '#1D1629'}"/>`;
    }
    return `<g filter="url(#njBlur)">${s}</g>`;
  }
  // chão escuro da planície, com um morro longe; (y: a linha do chão)
  function planicie(t, y, o = {}) {
    let s = `<path d="M -800 ${y - 90} C -200 ${y - 170} 300 ${y - 120} 700 ${y - 150} C 1100 ${y - 180} 1600 ${y - 110} 2700 ${y - 160} L 2700 1600 L -800 1600 Z" fill="${o.longe || '#1E1828'}"/>`;
    s += `<rect x="-800" y="${y}" width="3500" height="900" fill="${o.cor || '#151019'}"/><path d="M -800 ${y} L 2700 ${y}" stroke="${o.linha || '#4A3E5E'}" stroke-width="4" opacity="0.7"/>`;
    const r = rng(o.seed || 4);
    for (let i = 0; i < 26; i++) { const x = -700 + r() * 3300, yy = y + 20 + r() * 200; s += `<path d="M ${f1(x)} ${f1(yy)} q 14 -24 22 0 q 10 -18 18 0" fill="none" stroke="#2C2438" stroke-width="5" stroke-linecap="round"/>`; }
    return s;
  }
  // névoa baixa que passa (op 0 a 1)
  function nevoa(t, y, op, seed = 3) {
    if (op <= 0.01) return '';
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < 9; i++) { const x = ((r() * 3200 + t * (30 + r() * 40)) % 3400) - 700; s += `<ellipse cx="${f1(x)}" cy="${f1(y + (r() - 0.5) * 160)}" rx="${f1(300 + r() * 260)}" ry="${f1(60 + r() * 50)}" fill="#B8B0CC" opacity="0.5"/>`; }
    return `<g filter="url(#qcBlur)" opacity="${r3(op)}">${s}</g>`;
  }

  // ---------------------------------------------------------------- 0. "O Cordeiro rompe o primeiro selo."
  // O cartão do 1º selo: o selo racha em "rompe" e o nome aparece.
  const scSelo = (t) => seloCartao(t, T.rompe - 0.3, 1, 'O CAVALO BRANCO');

  // ---------------------------------------------------------------- 1a. "Um dos seres viventes diz,"
  // O ser vivente não aparece: de longe, a luz do trono no escuro, com o mar de vidro, pulsando enquanto a voz fala.
  function scTrono(t) {
    const t0 = C[1];
    let s = ceuApoc(t, { cor: '#4A3A7A', estrelas: 0.8, nevoa: 0.55 });
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="420" r="${f1(700 + 40 * Math.sin(t * 4))}" fill="url(#qcTrono)" opacity="0.7"/></g>`;
    // só a luz (sem o desenho do trono): o clarão, o arco-íris cor de esmeralda em volta (Ap 4:3) e os raios
    const pl = 1 + 0.06 * Math.sin(t * 5) * prog(t, t0 + 0.2, t0 + 1);
    s += `<ellipse cx="960" cy="440" rx="${f1(470 * pl)}" ry="${f1(440 * pl)}" fill="url(#qcEsm)" opacity="0.75"/>` + raiosLuz(t, 960, 420, 0.5, 6.2, 14, 1100);
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="420" r="${f1(330 * pl)}" fill="url(#qcTrono)"/><circle cx="960" cy="420" r="${f1(120 * pl)}" fill="#FFFFFF" opacity="0.9"/></g>`;
    s += nuvensEscuras(t, 60, 7, { luz: 0.45 }) + nuvensEscuras(t, 860, 8, { luz: 0.4, n: 14, alt: 160 });
    const z = lerp(0.98, 1.18, E.inOut(prog(t, t0, C[2] + 0.3)));
    return QC(olhar(s, 960, lerp(520, 480, prog(t, t0, C[2])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1b. "com voz de trovão: Venha!"
  // Mais perto: a luz por trás das nuvens escuras; no "Venha!" o relâmpago rasga o céu, a tela fica branca e treme.
  function scVenha(t) {
    const t0 = C[2], fl = pisca(t, T.venha);
    let s = ceuApoc(t, { cor: '#3A2E66', estrelas: 0.4, nevoa: 0.4, luz: [960, 420, 640, 0.55 + 0.4 * fl] });
    s += nuvensEscuras(t, 300, 11, { luz: 0.45 + 0.5 * fl, n: 12, alt: 300 }) + nuvensEscuras(t, 760, 12, { luz: 0.3 + 0.5 * fl });
    s += raio(1180, -300, 900, fl, 5) + raio(620, -300, 700, pisca(t, T.venha + 0.12) * 0.7, 9);
    s += clarao(0.7 * fl, '#E8ECFF');
    const [sx, sy] = tremor(t, T.venha, 26, 0.7);
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, T.venha))) + empurra(t, T.venha, 0.12, 1.2);
    return QC(olhar(s, 960, 520, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2. "E aparece um cavalo branco."
  // O cavalo sai da névoa em silhueta, só com o contorno de luz; no "branco" a cor aparece. A câmera afasta devagar.
  function scBranco(t) {
    const t0 = C[3], vem = E.out(prog(t, t0, T.branco + 0.2)), cor = E.inOut(prog(t, T.cavalo, T.branco + 0.35));
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.6, nevoa: 0.6, luz: [1300, 380, 700, 0.55] });
    s += planicie(t, 800);
    s += nevoa(t, 640, 0.9 * (1 - 0.6 * vem), 2);
    const o = { x: lerp(700, 900, vem), y: 800, s: lerp(0.85, 1.0, vem), t, cor: 'branco', sil: 1 - cor * 0.92, rim: 'pnRimF' };
    s += OP(clamp(prog(t, t0 - 0.2, T.aparece + 0.25)), cav(o));
    s += nevoa(t + 7, 780, 0.8 * (1 - vem), 6);
    if (cor > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(o.x + 40, 560, 420, 0.25 * pulso(t, T.branco - 0.05, 0.9), 'jzGlowW')}</g>`;
    const z = lerp(1.22, 1.04, E.inOut(prog(t, t0, C[4])));
    return QC(olhar(s, lerp(860, 920, vem), lerp(560, 540, vem), z), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 3a. "O cavaleiro empunha um arco."
  // Perto: o braço do cavaleiro sobe e mostra o arco contra a luz.
  function scArco(t) {
    const t0 = C[4];
    const mao = kf2(t, [[t0, [70, -165]], [T.empunha - 0.1, [70, -165]], [T.empunha + 0.25, [140, -250]], [T.empunha + 0.55, [175, -385], EZ.snap]]);
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.5, nevoa: 0.5, luz: [1120, 380, 640, 0.75] });
    s += planicie(t, 800);
    const o = { x: 900, y: 800, s: 1.0, t, cor: 'branco', sil: 0.08, item: 'arco', braco: mao, rim: 'pnRimQ' };
    s += cav(o);
    // o arco em cor por cima da silhueta, para ler de perto
    const [hx, hy, hr, hs] = ptCav(o, mao);
    s += G(hx, hy, hs, arco(0, 0, 1), hr);
    const [fx, fy] = ptCav(o, [130, -300]);
    const z = lerp(1.6, 1.85, E.inOut(prog(t, t0, C[5]))) + empurra(t, T.arco, 0.07);
    return QC(olhar(s, fx, fy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3b. "Foi-lhe dada uma coroa."
  // A coroa desce de cima, de dentro da luz, e pousa na cabeça do cavaleiro. A câmera sobe com ela e afasta no fim.
  function scCoroa(t) {
    const t0 = C[5], desce = E.inOut(prog(t, T.dada - 0.1, T.pousa)), bate = pulso(t, T.pousa, 0.6);
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.5, nevoa: 0.5, luz: [960, -40, 600, 0.5 + 0.4 * prog(t, t0, T.dada)] });
    s += raiosLuz(t, 960, -200, 0.5 + 0.3 * prog(t, t0, T.dada), 1.4, 7, 1400);
    s += planicie(t, 800);
    const o = { x: 900, y: 800, s: 1.0, t, cor: 'branco', sil: 0.08, item: 'arco', rim: 'pnRimQ' };
    s += cav(o);
    s += coroaOuro(o, lerp(-640, 0, desce), 0.35 + 0.6 * bate);
    const [cx, cy] = ptCav(o, [0, -488]);
    const z = lerp(1.9, 1.55, E.inOut(prog(t, T.pousa, C[6] + 0.3))), yy = lerp(cy - 60, cy + 40, E.inOut(prog(t, T.dada, T.pousa + 0.3)));
    const [sx, sy] = tremor(t, T.pousa, 5, 0.3);
    return QC(olhar(s, cx + 40, yy, z, sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 3c. "E ele sai como vencedor, determinado a vencer."
  // O galope atravessa a planície; a câmera acompanha mais devagar do que o cavalo, que cruza o quadro.
  function scGalope(t) {
    const t0 = C[6], k = prog(t, t0, C[7]), arr = E.out(prog(t, t0, T.sai + 0.3));
    const hx = lerp(-100, 2050, k * 0.92 + 0.08 * arr * 0), ph = (t - t0) * 11;
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.5, nevoa: 0.5, luz: [1500, 360, 760, 0.55] });
    s += planicie(t, 800, { seed: 8 });
    s += rastro(hx - 170, 800, t, { dir: -1, c: '#3A3046', s: 0.9, len: 600, rate: 2.2 });
    const o = { x: hx, y: 800, s: 0.92, t, cor: 'branco', sil: 0.08, item: 'arco', galope: ph, rim: 'pnRimQ' };
    s += cav(o) + coroaOuro(o, 0, 0.3);
    s += riscos(t, { y0: 820, y1: 1100, n: 8, sp: 1500, c: '#8A7AA8', op: 0.35, seed: 6 });
    const cx = lerp(560, 1500, k), z = lerp(1.12, 1.0, E.inOut(k)) + empurra(t, T.vencedor, 0.05);
    return QC(olhar(s, cx, 540, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 4. "Quem é esse cavaleiro? O texto não diz."
  // Parado no alto do morro, de perfil, em silhueta contra a luz; a câmera chega perto do rosto escondido e a luz cai.
  function scQuem(t) {
    const t0 = C[7], apaga = E.inOut(prog(t, T.nao - 0.2, T.nao + 0.6));
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.6, nevoa: 0.5, luz: [1000, 420, 820, 0.85 * (1 - 0.5 * apaga)] });
    s += `<path d="M -800 1600 L -800 820 C -200 800 400 720 900 700 C 1300 690 1800 760 2700 820 L 2700 1600 Z" fill="#0E0B12"/>`;
    const o = { x: 860, y: 712, s: 0.95, t, cor: 'branco', sil: 1, coroa: true, item: 'arco', rim: 'pnRimF', olhar: [0.8, 0.1] };
    s += cavaleiro(o);
    s += escurece(0.4 * apaga);
    const [hx, hy] = ptCav(o, [0, -398]);
    const z = lerp(1.05, 1.9, E.inOut(prog(t, t0, C[8]))), cx = lerp(900, hx, E.inOut(prog(t, t0, C[8]))), cy = lerp(500, hy + 60, E.inOut(prog(t, t0, C[8])));
    return QC(olhar(s, cx, cy, z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 5a. "Tem quem leia que é Jesus, porque, no capítulo 19,"
  // O céu escuro se abre ao meio (Ap 19:11) e a luz desce; a câmera sobe.
  function scCeuAberto(t) {
    const t0 = C[8], abre = E.inOut(prog(t, T.jesus - 0.3, T.capitulo + 0.6));
    let s = ceuApoc(t, { cor: '#4A3A7A', estrelas: 0.4, nevoa: 0.4 });
    s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="420" rx="${f1(200 + 700 * abre)}" ry="${f1(300 + 200 * abre)}" fill="url(#qcTrono)" opacity="${r3(0.2 + 0.8 * abre)}"/></g>`;
    s += raiosLuz(t, 960, 120, 0.2 + 0.7 * abre, 1.5, 9, 1500);
    s += nuvensEscuras(t, 380, 21, { n: 16, alt: 520, luz: 0.3 + 0.5 * abre, abre });
    s += nuvensEscuras(t, 960, 22, { n: 12, alt: 200, luz: 0.25 });
    const z = lerp(1.2, 1.0, E.inOut(prog(t, t0, C[9]))), cy = lerp(620, 460, E.inOut(prog(t, t0, C[9])));
    return QC(olhar(s, 960, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 5b. "o cavaleiro chamado Fiel e Verdadeiro também vem num cavalo branco."
  // No céu aberto, longe, contra a luz: um cavalo branco e o cavaleiro sem rosto (é a leitura de alguns, não se afirma).
  function scFiel(t) {
    const t0 = C[9], k = prog(t, t0, C[10]), ve = E.out(prog(t, T.fiel - 0.4, T.fiel + 0.4));
    let s = ceuApoc(t, { cor: '#4A3A7A', estrelas: 0.3, nevoa: 0.3 });
    s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="430" rx="900" ry="520" fill="url(#qcTrono)" opacity="0.95"/></g>` + raiosLuz(t, 960, 120, 0.85, 1.5, 9, 1500);
    s += nuvensEscuras(t, 380, 21, { n: 16, alt: 520, luz: 0.8, abre: 1 });
    // o banco de nuvens claras onde o cavalo corre
    s += `<g filter="url(#njBlur)"><ellipse cx="960" cy="${f1(700)}" rx="1300" ry="110" fill="#E9DDF2" opacity="0.55"/><ellipse cx="${f1(700 - t * 40 % 400)}" cy="690" rx="500" ry="60" fill="#FFFFFF" opacity="0.4"/></g>`;
    const o = { x: lerp(820, 1000, k), y: 680, s: 0.42, t, cor: 'branco', galope: (t - t0) * 9, sil: 0.45, rim: 'pnRimQ' };
    s += OP(ve, cav(o));
    s += riscos(t, { y0: 560, y1: 760, n: 6, sp: 900, c: '#FFFFFF', op: 0.35, seed: 9 });
    const z = lerp(1.0, 1.45, E.inOut(k)) + empurra(t, T.cavalo5, 0.05);
    return QC(olhar(s, lerp(930, o.x, k), lerp(500, 560, k), z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 6. a comparação: cap. 19 contra cap. 6
  // Um cartão inteiro, só com objetos e dois rótulos: à esquerda (cap. 19) muitas coroas e uma espada, à direita (cap. 6)
  // um arco e uma coroa só. Nenhuma espada saindo de boca: a espada aparece sozinha, como objeto.
  function cartaoComp(t) {
    const T0 = t - C[10];
    let s = _fundoCartao(t, T0, 73);
    s += `<line x1="960" y1="170" x2="960" y2="760" stroke="#E4B750" stroke-width="4" opacity="0.35" stroke-dasharray="14 14"/>`;
    const rot = (txt, x, op) => `<text x="${x}" y="250" text-anchor="middle" font-family="Gasoek One" font-size="66" letter-spacing="6" fill="#E4B750" opacity="${r3(op)}">${txt}</text>`;
    s += rot('CAP. 19', 500, clamp(prog(t, C[10] + 0.1, C[10] + 0.5))) + rot('CAP. 6', 1420, clamp(prog(t, C[10] + 0.3, C[10] + 0.7)));
    const pop = (t0) => EZ.over(clamp(prog(t, t0, t0 + 0.35)));
    // à esquerda: muitas coroas em leque (uma a uma, entre "muitas" e "coroas") e a espada
    for (let i = 0; i < 7; i++) {
      const a = (i - 3) * 0.3, x = 500 + Math.sin(a) * 360, y = 480 - Math.cos(a) * 130 + 40, p = pop(lerp(T.muitas, T.coroas + 0.15, i / 6));
      if (p > 0.01) s += coroinha(x, y, 1.3 * p);
    }
    const pe = pop(T.espada);
    if (pe > 0.01) s += G(500, 640, 1.25 * pe, espada(0, 0.6 * pulso(t, T.espada + 0.2, 0.6))(-150, 0, 0));
    // à direita: uma coroa e o arco (deitado)
    const pc = pop(T.coroa6), pa = pop(T.arco6), so = pulso(t, T.so, 0.7);
    if (pc > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(1420, 430, 180, 0.3 + 0.5 * so)}</g>` + coroinha(1420, 470, 2.2 * pc * (1 + 0.15 * so));
    if (pa > 0.01) s += G(1420, 680, 1.5 * pa, arco(60, 0, 1), -90);
    return s;
  }
  function scComp(t) {
    const s = cartaoComp(t);
    let cx, cy, z;
    if (t < C[11]) [cx, cy, z] = cmv(t, C[10], C[11], [960, 470, 1.0], [960, 470, 1.05]);
    else if (t < C[12]) { [cx, cy, z] = cmv(t, C[11], T.espada + 0.4, [560, 480, 1.22], [520, 500, 1.3]); z += empurra(t, C[11], 0.05); }
    else { [cx, cy, z] = cmv(t, T.so - 0.1, T.so + 0.7, [1420, 500, 1.28], [960, 470, 1.0]); z += empurra(t, C[12], 0.05); }
    return QC(olhar(s, cx, cy, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 7a. "O Apocalipse não responde."
  // O rolo no escuro, com o primeiro selo já rompido; a luz em volta dele cai e a câmera afasta.
  function scRolo(t) {
    const t0 = C[13], cai = E.inOut(prog(t, T.responde - 0.2, C[14]));
    let s = ceuApoc(t, { cor: '#3A2E5A', estrelas: 0.5, nevoa: 0.45 });
    s += livroSelado(960, 470, 1.45, t, { rompidos: 1, brilho: 0.45 * (1 - 0.7 * cai) });
    s += escurece(0.35 * cai);
    const z = lerp(1.3, 1.05, E.inOut(prog(t, t0, C[14])));
    return QC(olhar(s, lerp(760, 900, prog(t, t0, C[14])), 470, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 7b. "Mas guarda duas palavras desse versículo: foi dada."
  // O laço: no escuro, a coroa desce da luz devagar; "FOI DADA" aparece em ouro, palavra por palavra, e pulsa no "dada".
  function scFoiDada(t) {
    const t0 = C[14], desce = E.out(prog(t, t0, T.foi7 + 0.2)), bate = pulso(t, T.dada7, 0.6);
    let s = ceuApoc(t, { cor: '#3A2E5A', estrelas: 0.5, nevoa: 0.4, luz: [960, -120, 700, 0.7] });
    s += raiosLuz(t, 960, -260, 0.45, 1.0, 7, 1300);
    const cy = lerp(-160, 330, desce);
    s += `<g style="mix-blend-mode:screen">${brilho(960, cy - 60, 260, 0.45 + 0.4 * bate, 'jzGlowW')}</g>` + G(960, cy, 2.2 * (1 + 0.06 * bate), crownSvg());
    const pf = EZ.over(clamp(prog(t, T.foi7 - 0.05, T.foi7 + 0.3))), pd = EZ.over(clamp(prog(t, T.dada7 - 0.05, T.dada7 + 0.3)));
    const pal = (txt, x, p) => (p > 0.01 ? `<g transform="translate(${x} 700) scale(${r3(p * (1 + 0.08 * bate))})" opacity="${r3(clamp(p))}"><text text-anchor="middle" font-family="Anton" font-size="230" stroke="#0B0B0B" stroke-width="22" stroke-linejoin="round" fill="none">${txt}</text><text text-anchor="middle" font-family="Anton" font-size="230" fill="url(#qcOuro)">${txt}</text></g>` : '');
    s += pal('FOI', 740, pf) + pal('DADA', 1190, pd);
    const z = lerp(1.0, 1.08, E.inOut(prog(t, t0, C[15]))) + empurra(t, T.dada7, 0.05);
    return QC(olhar(s, 960, 500, z), { vig: 1.35 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:1']], cut: true },
    { a: C[1], b: C[2], f: scTrono, ref: null, cut: true },
    { a: C[2], b: C[3], f: scVenha, ref: null, cut: true },
    { a: C[3], b: C[4], f: scBranco, ref: [[seg(L(2)), 'Apocalipse 6:2']], cut: true },
    { a: C[4], b: C[5], f: scArco, ref: null, cut: true },
    { a: C[5], b: C[6], f: scCoroa, ref: null, cut: true },
    { a: C[6], b: C[7], f: scGalope, ref: null, cut: true },
    { a: C[7], b: C[8], f: scQuem, ref: null, cut: true },
    { a: C[8], b: C[9], f: scCeuAberto, ref: [[T.capitulo, 'Apocalipse 19:11']], cut: true },
    { a: C[9], b: C[10], f: scFiel, ref: null, cut: true },
    { a: C[10], b: C[11], f: scComp, ref: null, cut: true },
    { a: C[11], b: C[12], f: scComp, ref: [[T.muitas, 'Apocalipse 19:12'], [T.espada, 'Apocalipse 19:15']], cut: true },
    { a: C[12], b: C[13], f: scComp, ref: [[T.aqui, 'Apocalipse 6:2']], cut: true },
    { a: C[13], b: C[14], f: scRolo, ref: null, cut: true },
    { a: C[14], b: C[15], f: scFoiDada, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha
    [T.rompe, 'vidro', 0.4], [T.rompe, 'tambor', 0.45],
    // 1. a voz: o trono ao longe, depois o trovão no "Venha!"
    [C[1] - 0.1, 'whoosh2', 0.28], [C[1], 'vento_a', 0.22, C[3] - C[1]], [T.venha, 'trovao', 0.55],
    // 2. o cavalo sai da névoa
    [C[3] - 0.1, 'whoosh2', 0.25], [T.aparece, 'bufo_a', 0.3], [T.branco, 'relincho', 0.45],
    // 3. o arco, a coroa, o galope
    [C[4] - 0.1, 'whoosh2', 0.3], [T.empunha + 0.1, 'arco', 0.4],
    [T.dada - 0.15, 'riser', 0.3], [T.pousa, 'tinido_a', 0.4],
    [C[6] - 0.1, 'whoosh2', 0.38], [C[6], 'corrida', 0.5, C[7] - C[6]],
    // 4. parado no escuro
    [C[7] - 0.1, 'whoosh2', 0.25], [C[7], 'vento_a', 0.25, C[8] - C[7]],
    // 5. o céu aberto e o cavalo branco ao longe
    [T.jesus - 0.2, 'ceu_abre', 0.45], [C[9] - 0.1, 'whoosh2', 0.3], [T.fiel - 0.3, 'corrida', 0.22, C[10] - T.fiel + 0.3],
    // 6. a comparação
    [C[10] - 0.1, 'whoosh2', 0.3], [C[11] - 0.1, 'whoosh2', 0.3], [T.coroas, 'tinido_a', 0.35], [T.espada, 'espada', 0.4],
    [C[12] - 0.1, 'whoosh2', 0.32], [T.arco6, 'arco', 0.35], [T.coroa6, 'tinido_a', 0.35], [T.so - 0.05, 'whoosh2', 0.25],
    // 7. o rolo e o laço "FOI DADA"
    [C[13] - 0.1, 'whoosh2', 0.25], [C[13], 'vento_a', 0.2, C[15] - C[13]], [T.mas - 0.1, 'riser', 0.28], [T.dada7, 'sino_grave', 0.5],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 4
// Bloco 4: o 2º selo, o cavalo vermelho (parte 4 do roteiro, Ap 6:3-4), de LIMITES[3] a LIMITES[4].
// O cartão do 2º selo e o relâmpago no "Venha!"; o cavalo vermelho sai do escuro e empina; uma aldeia em paz ao
// entardecer e a sombra vermelha do cavaleiro passando por cima dela; homens em silhueta, ao longe, se enfrentando com
// espadas (sem sangue); a espada grande desce da luz até a mão erguida; a espada brilha e as luzes da aldeia se apagam.
const BLOCO_4 = (() => {
  const K = 4;
  const L = (j) => PARTS[K - 1] + j;          // frase j desta parte
  const T = {
    rompe: pw(L(0), 'rompe'), venha: pw(L(0), 'venha'),
    sai: pw(L(1), 'sai'), cavalo: pw(L(1), 'cavalo'), vermelho: pw(L(1), 'vermelho'),
    recebeu: pw(L(2), 'recebeu'), tirar: pw(L(2), 'tirar'), paz: pw(L(2), 'paz'), e2: pw(L(2), 'e'),
    homens: pw(L(2), 'homens'), matassem: pw(L(2), 'matassem'), outros: pw(L(2), 'outros'),
    foi3: pw(L(3), 'foi'), dada3: pw(L(3), 'dada'), grande: pw(L(3), 'grande'), espada3: pw(L(3), 'espada'),
    dada4: pw(L(4), 'dada'), paz4: pw(L(4), 'paz'), tirada: pw(L(4), 'tirada'),
  };
  T.pega = T.espada3 + 0.1;                       // a espada chega na mão
  const C = [LIMITES[K - 1], T.venha - 0.12, at(L(1)), at(L(2)), T.e2 - 0.1, at(L(3)), at(L(4)), LIMITES[K]];

  // ---------------------------------------------------------------- peças deste bloco
  const RS = 0.54;                                // escala do cavaleiro no lombo (a mesma do cavaleiro() do comum.js)
  // ponto P (coordenadas do boneco do cavaleiro) no quadro, para o cavaleiro o: [x, y, giro, escala]
  function ptCav(o, P) {
    const t = o.t || 0, run = o.galope != null, bob = run ? Math.sin(o.galope * 2) * 7 : Math.sin(t * 1.7) * 1.5, inc = run ? 8 : 0;
    let x = P[0] * RS, y = P[1] * RS;
    const a = (inc * PI) / 180, dx = x, dy = y + 150;
    x = dx * Math.cos(a) - dy * Math.sin(a); y = -150 + dx * Math.sin(a) + dy * Math.cos(a);
    x += 6; y += -286 + 150 * RS + bob;
    let rot = inc;
    if (o.empina) { const b = (-o.empina * PI) / 180, ex = x + 84, ey = y; x = -84 + ex * Math.cos(b) - ey * Math.sin(b); y = ex * Math.sin(b) + ey * Math.cos(b); rot -= o.empina; }
    const S = o.s || 1, fx = o.flip ? -1 : 1;
    return [o.x + x * S * fx, o.y + y * S, rot * fx, RS * S];
  }
  // a espada grande, em cor, com o punho em (x, y), apontando para cima (giro rot), escala s; br: o brilho da lâmina
  const espadaG = (x, y, s, rot, br = 0) => (br > 0.01 ? `<g style="mix-blend-mode:screen">${brilho(x + Math.sin((rot * PI) / 180) * 170 * s, y - 170 * s, 300 * s * (0.6 + br), 0.25 + 0.6 * br, 'jzGlowW')}</g>` : '') +
    G(x, y, s * 1.35, espada(-90, br)(0, 0, 0), rot);
  // relâmpago em zigue-zague de (x, y0) até y1, aceso com força k (0 a 1)
  function raio(x, y0, y1, k, seed) {
    if (k <= 0.01) return '';
    const r = rng(seed), p = [[x, y0]];
    let xx = x;
    for (let i = 1; i <= 9; i++) { xx += (r() - 0.5) * 150; p.push([xx, lerp(y0, y1, i / 9)]); }
    const b = p[4], c = p[6];
    const ramo = M_([b, [b[0] + 80, b[1] + 60], [b[0] + 70, b[1] + 150], [b[0] + 150, b[1] + 240]]) + ' ' + M_([c, [c[0] - 90, c[1] + 50], [c[0] - 110, c[1] + 140]]);
    return `<g style="mix-blend-mode:screen" opacity="${r3(k)}"><path d="${M_(p)}" fill="none" stroke="#FFB4A0" stroke-width="46" opacity="0.4" filter="url(#njBlur)"/>` +
      `<path d="${M_(p)} ${ramo}" fill="none" stroke="#FFE6DD" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="${M_(p)}" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/></g>`;
  }
  const pisca = (t, t0) => { const u = t - t0; if (u < 0 || u > 0.55) return 0; return (u < 0.07 ? 1 : u < 0.12 ? 0.2 : 1) * (1 - u / 0.55); };
  // nuvens escuras numa faixa em torno de y, com a barriga acesa (luz 0 a 1, cor da luz)
  function nuvensEscuras(t, y, seed, o = {}) {
    const r = rng(seed), n = o.n || 13, lz = o.luz ?? 0.4;
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = -500 + (i + 0.5) * (2920 / n) + (r() - 0.5) * 160 + Math.sin(t * 0.25 + i) * 30;
      const yy = y + (r() - 0.5) * (o.alt || 220), rx = 230 + r() * 240, ry = 80 + r() * 70;
      s += `<ellipse cx="${f1(x)}" cy="${f1(yy + 14)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${o.borda || '#5A2A3A'}" opacity="${r3(lz)}"/><ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${i % 2 ? '#1A0F16' : '#22141C'}"/>`;
    }
    return `<g filter="url(#njBlur)">${s}</g>`;
  }
  // Uma aldeia simples, de casas de barro com teto plano e janelas acesas, centro em (x, y) (o chão), escala s.
  // luz (0 a 1): as janelas; cada janela apaga num instante diferente quando luz cai (apaga: 0 a 1); fumo: a fumaça.
  function aldeia(t, x, y, s, o = {}) {
    const lz = o.luz ?? 1, ap = o.apaga || 0, fm = o.fumo ?? 1;
    const casas = [[-560, 0.8, 150, 120], [-380, 1.0, 200, 150], [-160, 0.9, 170, 190], [60, 1.15, 230, 150], [300, 0.95, 180, 130], [500, 0.85, 160, 170], [-40, 0.7, 140, 100]];
    let g = '', fu = '';
    casas.forEach(([cx, k, w, h], i) => {
      const yy = i === 6 ? -60 : 0, ww = w * k, hh = h * k, x0 = cx - ww / 2;
      g += `<rect x="${f1(x0)}" y="${f1(yy - hh)}" width="${f1(ww)}" height="${f1(hh)}" fill="${i % 2 ? '#B98A5E' : '#A87B52'}" ${stk(5)}/>`;
      g += `<rect x="${f1(x0 - 8)}" y="${f1(yy - hh - 12)}" width="${f1(ww + 16)}" height="16" rx="4" fill="#8A6442" ${stk(4)}/>`;
      g += `<rect x="${f1(x0 + ww * 0.62)}" y="${f1(yy - hh * 0.55)}" width="${f1(ww * 0.2)}" height="${f1(hh * 0.55)}" fill="#3A2418" ${stk(3)}/>`;
      // a janela: acesa até a vez dela apagar
      const vez = (i * 0.37) % 1, ac = lz * (1 - clamp((ap - vez * 0.7) / 0.3));
      g += `<rect x="${f1(x0 + ww * 0.18)}" y="${f1(yy - hh * 0.72)}" width="${f1(ww * 0.24)}" height="${f1(hh * 0.24)}" fill="${mix('#2A1A14', '#FFC870', ac)}" ${stk(3)}/>`;
      if (ac > 0.02) g += `<g style="mix-blend-mode:screen">${brilho(x0 + ww * 0.3, yy - hh * 0.6, 70 * k, 0.55 * ac)}</g>`;
      if (i % 2 === 0 && fm > 0.02) fu += fumaca(x0 + ww * 0.8, yy - hh - 12, t + i * 0.7, fm, 0.5);
    });
    // chão com umas palmeiras baixas
    g = `<ellipse cx="0" cy="10" rx="820" ry="60" fill="#6A4A34" opacity="0.5"/>` + fu + g;
    for (const px of [-700, 680]) g += `<path d="M ${px} 0 C ${px + 6} -80 ${px - 4} -160 ${px + 12} -230" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M ${px} 0 C ${px + 6} -80 ${px - 4} -160 ${px + 12} -230" fill="none" stroke="#6A4A2A" stroke-width="8" stroke-linecap="round"/>` +
      [-1, -0.4, 0.4, 1].map((u) => `<path d="M ${px + 12} -230 q ${f1(u * 60)} -30 ${f1(u * 120)} ${f1(10 + Math.abs(u) * 30)}" fill="none" stroke="#4E6A3A" stroke-width="14" stroke-linecap="round"/>`).join('');
    return G(x, y, s, g);
  }
  // céu do entardecer com o sol baixo; vermelho (0 a 1) vira o céu de sangue
  function ceuTarde(t, vermelho = 0, sol = [1500, 560]) {
    return ceu('tarde', t, { solX: sol[0], solY: sol[1] }) + OP(vermelho, ceu('sangue', t, { solX: sol[0], solY: sol[1] }));
  }
  // morros do chão da aldeia (y: a base)
  const morros = (y, cor = '#8C6A54', cor2 = '#6E5242') => `<path d="M -800 ${y - 60} C -300 ${y - 160} 200 ${y - 90} 700 ${y - 130} C 1200 ${y - 170} 1700 ${y - 80} 2700 ${y - 140} L 2700 1600 L -800 1600 Z" fill="${cor}"/>` +
    `<path d="M -800 ${y} C 0 ${y - 40} 1000 ${y + 20} 2700 ${y - 30} L 2700 1600 L -800 1600 Z" fill="${cor2}"/>`;

  // ---------------------------------------------------------------- 0a. "O Cordeiro rompe o segundo selo."
  const scSelo = (t) => seloCartao(t, T.rompe - 0.3, 2, 'O CAVALO VERMELHO');

  // ---------------------------------------------------------------- 0b. "Venha!"
  // O céu escuro, já avermelhado; no "Venha!" o relâmpago, a tela clareia e treme.
  function scVenha(t) {
    const t0 = C[1], fl = pisca(t, T.venha);
    let s = ceuApoc(t, { cor: '#7A2A3A', estrelas: 0.3, nevoa: 0.5, luz: [960, 420, 640, 0.35 + 0.5 * fl] });
    s += nuvensEscuras(t, 280, 31, { luz: 0.4 + 0.5 * fl, n: 12, alt: 300 }) + nuvensEscuras(t, 780, 32, { luz: 0.3 + 0.5 * fl });
    s += raio(820, -300, 900, fl, 7) + raio(1360, -300, 650, pisca(t, T.venha + 0.1) * 0.7, 13);
    s += clarao(0.65 * fl, '#FFE6E0');
    const [sx, sy] = tremor(t, T.venha, 26, 0.7);
    const z = 1.06 + empurra(t, T.venha, 0.12, 1.0) - 0.04 * prog(t, t0, C[2]);
    return QC(olhar(s, 960, 520, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1. "Sai um cavalo vermelho."
  // Do escuro, com luz vermelha atrás: o cavalo sai em silhueta, ganha cor no "cavalo" e empina no "vermelho".
  function scVermelho(t) {
    const t0 = C[2], cor = E.inOut(prog(t, T.cavalo - 0.2, T.vermelho + 0.1));
    const emp = kf(t, [[T.vermelho - 0.15, 0], [T.vermelho + 0.3, 28, EZ.snap], [T.vermelho + 0.9, 24], [C[3] + 0.2, 6]]);
    let s = ceuApoc(t, { cor: '#8A2A2A', estrelas: 0.35, nevoa: 0.7, luz: [1100, 420, 760, 0.25 + 0.3 * cor] });
    s += `<g style="mix-blend-mode:screen"><circle cx="1050" cy="460" r="${f1(520 + 80 * cor)}" fill="#FF4A3A" opacity="${r3(0.18 + 0.22 * cor)}" filter="url(#qcBlur)"/></g>`;
    s += `<path d="M -800 1600 L -800 800 C 0 780 1000 790 2700 800 L 2700 1600 Z" fill="#1A0E12"/><path d="M -800 800 C 0 780 1000 790 2700 800" stroke="#7A2A2A" stroke-width="5" fill="none" opacity="0.7"/>`;
    const sai = E.out(prog(t, t0, T.cavalo + 0.2));
    const o = { x: lerp(620, 880, sai), y: 800, s: 0.98, t, cor: 'vermelho', sil: 1 - 0.85 * cor, empina: emp, rim: 'pnRimQ' };
    s += cavaleiro(o);
    const [sx, sy] = tremor(t, T.vermelho + 0.25, 8, 0.4);
    const z = lerp(1.15, 1.02, E.inOut(prog(t, t0, T.vermelho))) + empurra(t, T.vermelho, 0.08);
    return QC(olhar(s, lerp(820, 900, sai), 520, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2a. "O cavaleiro recebeu poder pra tirar a paz da terra"
  // Uma aldeia em paz ao entardecer, fumaça subindo; no "tirar a paz" a sombra vermelha do cavaleiro a galope passa por
  // cima dela e o céu fica vermelho.
  function scAldeia(t) {
    const t0 = C[3], sombra = prog(t, T.tirar - 0.45, T.paz + 0.6), vm = E.inOut(prog(t, T.tirar, T.paz + 0.8));
    let s = ceuTarde(t, vm);
    s += passaros(t, 3, 230, 5, '#5A3A3A');
    s += morros(760, mix('#B08868', '#7A4038', vm), mix('#8C6A54', '#5A2E2A', vm));
    s += aldeia(t, 960, 800, 0.95, { luz: 0.6 + 0.4 * (1 - vm), fumo: 1 });
    s += tinta('#C04030', 0.45 * vm);
    if (sombra > 0 && sombra < 1) {
      const o = { x: lerp(-900, 2900, sombra), y: 1100, s: 2.6, t, cor: 'vermelho', galope: t * 11, sil: 1 };
      s += `<g opacity="0.42" style="mix-blend-mode:multiply"><g filter="url(#njBlur)">${cavaleiro(o)}</g></g>`;
    }
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[4]))), cx = lerp(900, 1000, prog(t, t0, C[4]));
    const [sx, sy] = tremor(t, T.tirar, 5, 0.9);
    return QC(olhar(s, cx, 520, z, sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 2b. "e fazer que os homens se matassem uns aos outros."
  // Ao longe, no alto de um morro contra o céu vermelho: dois grupos de homens em silhueta vão um contra o outro com
  // espadas erguidas e se chocam no "matassem". Sem sangue: só as silhuetas e o tinir das espadas.
  function homem(x, y, s, t, i, fl, golpe) {
    const b = 0.55 + 0.3 * golpe, a = ((20 + b * 140) * PI) / 180, ex = 46 + Math.sin(a) * 60, ey = -172 + Math.cos(a) * 74;
    const hx = x + ex * s * fl, hy = y + ey * s, ang = (lerp(-70, 10, golpe) * PI) / 180;
    const p2 = [hx + Math.cos(ang) * 150 * s * fl, hy + Math.sin(ang) * 150 * s];
    let g = figP(x, y, s, POVO(i), t, { bracos: b, sil: '#140A0E', flip: fl < 0 });
    g += `<line x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(p2[0])}" y2="${f1(p2[1])}" stroke="#140A0E" stroke-width="${f1(12 * s)}" stroke-linecap="round"/>`;
    g += `<line x1="${f1(lerp(hx, p2[0], 0.3))}" y1="${f1(lerp(hy, p2[1], 0.3))}" x2="${f1(p2[0])}" y2="${f1(p2[1])}" stroke="#F0C8B8" stroke-width="${f1(3 * s)}" stroke-linecap="round" opacity="0.7"/>`;
    return g;
  }
  function scLuta(t) {
    const t0 = C[4], vai = E.inOut(prog(t, T.homens - 0.4, T.matassem + 0.1));
    let s = ceu('sangue', t, { solX: 960, solY: 650 });
    s += `<path d="M -800 1600 L -800 700 C -200 690 400 640 960 640 C 1500 640 2100 690 2700 700 L 2700 1600 Z" fill="#1E0E12"/>`;
    for (let i = 2; i >= 0; i--) {
      for (const fl of [1, -1]) {
        const x0 = 960 - fl * (330 + i * 120), x = lerp(x0, 960 - fl * (85 + i * 120), vai), ph = Math.sin(t * 7 + i * 1.3 + (fl > 0 ? 0 : 2));
        const golpe = vai > 0.85 ? 0.5 + 0.5 * ph : 0.15 * ph;
        s += homem(x, 652 + i * 3, 0.5 - i * 0.04, t, i + (fl > 0 ? 0 : 5), fl, golpe);
      }
    }
    const ch = pulso(t, T.matassem, 0.35);
    if (ch > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(960, 560, 90, 0.8 * ch, 'jzGlowW')}</g>`;
    const [sx, sy] = tremor(t, T.matassem, 7, 0.4);
    const z = lerp(1.5, 1.2, E.inOut(prog(t, t0, C[5]))) + empurra(t, T.matassem, 0.06);
    return QC(olhar(s, 960, 570, z, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 3. "E lhe foi dada uma grande espada."
  // O cavaleiro do cavalo vermelho levanta o braço; a espada grande desce da luz e para na mão dele.
  function scEspada(t) {
    const t0 = C[5], desce = E.inOut(prog(t, T.dada3 - 0.05, T.pega)), bate = pulso(t, T.pega, 0.6);
    let s = ceu('sangue', t, { sol: false }) + `<g style="mix-blend-mode:screen"><circle cx="1000" cy="-60" r="620" fill="url(#qcTrono)" opacity="${r3(0.45 + 0.35 * prog(t, t0, T.dada3))}"/></g>`;
    s += raiosLuz(t, 1000, -220, 0.4 + 0.3 * prog(t, t0, T.dada3), 1.2, 7, 1400);
    s += `<path d="M -800 1600 L -800 820 C 0 800 1000 790 2700 820 L 2700 1600 Z" fill="#2A1216"/>`;
    // o braço sobe por fora (uma chave no meio), sem passar por cima do ombro
    const mao = kf2(t, [[t0, [96, -210]], [T.foi3 - 0.1, [96, -210]], [T.foi3 + 0.25, [170, -320]], [T.dada3 + 0.35, [160, -440], EZ.snap]]);
    const o = { x: 860, y: 820, s: 1.0, t, cor: 'vermelho', sil: 0.15, braco: mao, rim: 'pnRimQ', olhar: [0.4, -0.8] };
    s += cavaleiro(o);
    const [hx, hy, hr, hs] = ptCav(o, mao);
    s += espadaG(hx, hy + lerp(-760, 0, desce), hs, hr, 0.3 + 0.7 * bate);
    const [sx, sy] = tremor(t, T.pega, 7, 0.35);
    const z = lerp(1.25, 1.45, E.inOut(prog(t, t0, C[6]))) + empurra(t, T.pega, 0.05);
    return QC(olhar(s, 900, lerp(380, 430, E.inOut(prog(t, t0, C[6]))), z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 4. "A espada foi dada. A paz foi tirada."
  // O cavaleiro no alto do morro com a espada erguida, a aldeia lá embaixo. Em "dada" a espada brilha; em "tirada" as
  // janelas se apagam uma a uma, a fumaça some e o céu escurece; a câmera afasta.
  function scTirada(t) {
    const t0 = C[6], ap = E.inOut(prog(t, T.tirada - 0.15, T.tirada + 0.9)), br = pulso(t, T.dada4, 0.7);
    let s = ceu('sangue', t, { solX: 1560, solY: 520 });
    s += morros(760, '#5A2E2A', '#3E1E1C');
    s += aldeia(t, 1360, 740, 0.72, { luz: 1, apaga: ap, fumo: 1 - ap });
    s += escurece(0.4 * ap, '#12060A');
    // o morro do cavaleiro, à esquerda, na frente
    s += `<path d="M -800 1600 L -800 720 C -400 680 100 660 560 680 C 760 700 860 760 940 860 C 1020 960 1040 1200 1040 1600 Z" fill="#1A0C10"/>`;
    const o = { x: 380, y: 684, s: 0.8, t, cor: 'vermelho', sil: 0.55, braco: [160, -440], rim: 'pnRimQ', olhar: [0.7, 0.3] };
    s += cavaleiro(o);
    const [hx, hy, hr, hs] = ptCav(o, [160, -440]);
    s += espadaG(hx, hy, hs, hr, 0.25 + 0.75 * br);
    const z = lerp(1.45, 1.0, E.inOut(prog(t, t0 + 0.4, C[7]))) + empurra(t, T.dada4, 0.04), cx = lerp(480, 960, E.inOut(prog(t, t0 + 0.4, C[7])));
    return QC(olhar(s, cx, lerp(400, 520, E.inOut(prog(t, t0 + 0.4, C[7]))), z), { vig: 1.25 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:3']], cut: true },
    { a: C[1], b: C[2], f: scVenha, ref: null, cut: true },
    { a: C[2], b: C[3], f: scVermelho, ref: [[seg(L(1)), 'Apocalipse 6:4']], cut: true },
    { a: C[3], b: C[4], f: scAldeia, ref: null, cut: true },
    { a: C[4], b: C[5], f: scLuta, ref: null, cut: true },
    { a: C[5], b: C[6], f: scEspada, ref: null, cut: true },
    { a: C[6], b: C[7], f: scTirada, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha; o trovão no "Venha!"
    [T.rompe, 'vidro', 0.4], [T.rompe, 'tambor', 0.45],
    [C[1] - 0.06, 'whoosh2', 0.3], [T.venha, 'trovao', 0.55],
    // 1. o cavalo vermelho empina
    [C[2] - 0.1, 'whoosh2', 0.28], [T.sai, 'bufo_a', 0.3], [T.vermelho, 'relincho', 0.5],
    // 2. a aldeia em paz; a sombra passa; os homens se enfrentam
    [C[3] - 0.1, 'whoosh2', 0.25], [C[3], 'passaros', 0.2, T.tirar - C[3]], [T.tirar - 0.4, 'corrida', 0.4, 1.4], [T.tirar - 0.1, 'whoosh2', 0.35],
    [C[4] - 0.1, 'whoosh2', 0.3], [T.homens - 0.3, 'clamor', 0.3, C[5] - T.homens + 0.3], [T.matassem, 'espada', 0.45],
    // 3. a espada desce até a mão
    [C[5] - 0.1, 'whoosh2', 0.3], [T.dada3 - 0.1, 'riser', 0.32], [T.pega, 'espada', 0.5],
    // 4. a espada brilha; as luzes se apagam
    [C[6] - 0.1, 'whoosh2', 0.28], [T.dada4, 'tinido_a', 0.35], [T.tirada, 'sino_grave', 0.42], [T.tirada, 'vento_a', 0.25, C[7] - T.tirada],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 5
// Bloco 5: o 3º selo, o cavalo preto e a balança (parte 5 do roteiro), de LIMITES[4] a LIMITES[5].
// Ap 6:5-6; Mt 20:2. O cartão do 3º selo racha em "selo"; em "preto", o cavalo preto sai do escuro (contorno de luz);
// close na mão erguida com a balança; a voz como luz e trovão; a banca de feira de dia (um saquinho de trigo contra uma
// moeda; três de cevada contra uma moeda); a vinha ao amanhecer (o dono combina um denário e paga na mão do trabalhador);
// o sol cruza o céu sobre o trabalhador colhendo, e no fim a moeda vira um saquinho pequeno de trigo; os dois jarros
// (azeite e vinho) com a luz por cima e o cavaleiro parando ao fundo; o cavaleiro parado baixa a balança.
const BLOCO_5 = (() => {
  const K = 5, L = (j) => PARTS[K - 1] + j;           // frase j desta parte
  const T = {
    selo: pw(L(0), 'selo'), preto: pw(L(0), 'preto'),
    arma: pw(L(1), 'arma'), aparece2: pwn(L(1), 'aparece', 2), balanca: pw(L(1), 'balança'),
    voz: pw(L(2), 'voz'), feira: pw(L(2), 'feira'), trigo: pw(L(2), 'trigo'), den1: pw(L(2), 'denário'),
    tres: pw(L(2), 'três'), quilos: pw(L(2), 'quilos'), cevada: pw(L(2), 'cevada'), den2: pwn(L(2), 'denário', 2),
    tabela: pw(L(3), 'tabela'), preco: pw(L(3), 'preço'),
    dono: pw(L(4), 'dono'), vinha: pw(L(4), 'vinha'), combina: pw(L(4), 'combina'), pagar: pw(L(4), 'pagar'),
    den4: pw(L(4), 'denário'), trabalho: pw(L(4), 'trabalho'),
    inteiro: pw(L(5), 'inteiro'), servico: pw(L(5), 'serviço'), pra5: pw(L(5), 'pra'), comprar: pw(L(5), 'comprar'),
    quilo5: pw(L(5), 'quilo'), trigo5: pw(L(5), 'trigo'),
    ordem: pw(L(6), 'ordem'), nao: pw(L(6), 'não'), danifique: pw(L(6), 'danifique'), azeite: pw(L(6), 'azeite'), vinho: pw(L(6), 'vinho'),
    fome7: pw(L(7), 'fome'), recebe: pw(L(7), 'recebe'), ordem7: pw(L(7), 'ordem'),
  };
  const C = [LIMITES[K - 1], T.preto, T.aparece2, at(L(2)), T.feira, T.tres, at(L(3)), at(L(4)), T.pagar, at(L(5)), T.pra5,
    at(L(6)), T.nao, at(L(7)), LIMITES[K]];

  // ---------------------------------------------------------------- peças do bloco
  // a mão do cavaleiro (coordenadas do boneco) no mundo, com as mesmas contas do cavaleiro() do comum.js
  function maoMundo(o, bx) {
    const s = o.s || 1, run = o.galope != null, t = o.t || 0, rs = 0.54;
    const bob = run ? Math.sin(o.galope * 2) * 7 : Math.sin(t * 1.7) * 1.5, inc = (run ? 8 : 0) * PI / 180;
    const S = [84, -292]; let dx = bx[0] - S[0], dy = bx[1] - S[1]; const d = Math.hypot(dx, dy); if (d > 179) { dx *= 179 / d; dy *= 179 / d; }
    const px = S[0] + dx, py = S[1] + dy + 150;
    const rx = px * Math.cos(inc) - py * Math.sin(inc), ry = px * Math.sin(inc) + py * Math.cos(inc) - 150;
    return [o.x + s * (6 + rs * rx), o.y + s * (-286 + 150 * rs + bob + rs * ry)];
  }
  // o cavaleiro do cavalo preto; a balança é desenhada por cima, em ouro (não vira silhueta). o.bal: false = sem balança
  function preto(o) {
    const bx = o.braco || [130, -200];
    let g = cavaleiro({ ...o, cor: 'preto', item: null, braco: bx, sil: o.sil ?? 0.45, rim: 'pnRimF' });
    if (o.bal !== false) { const [hx, hy] = maoMundo(o, bx); g += OP(o.balOp ?? 1, balanca(hx, hy, (o.s || 1) * 0.54 * 0.9 * (o.bs || 1), o.t)); }
    return g;
  }
  // chão escuro do Apocalipse, horizonte em Y
  const chaoApoc = (Y, cor = '#17131E') => `<path d="M -700 ${Y} C 200 ${Y - 24} 1300 ${Y + 18} 2620 ${Y - 10} L 2620 1600 L -700 1600 Z" fill="${cor}" ${stk(5, '#07050A')}/>`;
  // saquinho amarrado, fundo em (x, y); tipo 'trigo' (espigas douradas) ou 'cevada' (pano mais escuro, espiga com barba)
  function saco(x, y, s, tipo = 'trigo') {
    const pano = tipo === 'trigo' ? '#EFE0B8' : '#D9C48E';
    let g = `<path d="M -40 0 C -52 -20 -50 -52 -30 -66 L -16 -74 L 16 -74 L 30 -66 C 50 -52 52 -20 40 0 Z" fill="${pano}" ${stk(5)}/>`;
    g += `<path d="M -18 -74 C -20 -84 -10 -90 0 -86 C 10 -90 20 -84 18 -74" fill="${pano}" ${stk(4.5)}/><path d="M -20 -72 L 20 -72" stroke="#8A5A2E" stroke-width="7" stroke-linecap="round"/>`;
    g += `<path d="M -22 -40 q 8 -6 16 0" fill="none" stroke="${shade(pano, 0.8)}" stroke-width="4" stroke-linecap="round"/>`;
    // as espigas saindo da boca do saco
    for (const [a, l] of [[-18, 46], [4, 54], [22, 44]]) {
      const rad = (a - 90) * PI / 180, ex = Math.cos(rad) * l, ey = -84 + Math.sin(rad) * l;
      g += `<line x1="0" y1="-84" x2="${f1(ex)}" y2="${f1(ey)}" stroke="#A8782E" stroke-width="3.5"/>`;
      for (let k = 0; k < 4; k++) { const u = 0.55 + k * 0.13, gx = Math.cos(rad) * l * u, gy = -84 + Math.sin(rad) * l * u; g += `<ellipse cx="${f1(gx)}" cy="${f1(gy)}" rx="4.5" ry="7.5" fill="${tipo === 'trigo' ? '#E8B840' : '#C9A85A'}" ${stk(2)} transform="rotate(${a} ${f1(gx)} ${f1(gy)})"/>`; }
      if (tipo === 'cevada') g += `<line x1="${f1(ex)}" y1="${f1(ey)}" x2="${f1(ex * 1.5)}" y2="${f1(-84 + (ey + 84) * 1.5)}" stroke="#C9A85A" stroke-width="2.5"/>`;
    }
    return G(x, y, s, g);
  }
  // o denário: moeda de prata, centro em (x, y), raio r
  const moeda = (x, y, r = 22, rot = 0) => G(x, y, 1, `<ellipse cx="0" cy="0" rx="${r}" ry="${r}" fill="#D9DCE4" ${stk(Math.max(2.5, r * 0.18))}/><circle cx="0" cy="0" r="${f1(r * 0.66)}" fill="none" stroke="#9EA4B2" stroke-width="${f1(r * 0.1)}"/><path d="M ${f1(-r * 0.2)} ${f1(-r * 0.32)} C ${f1(r * 0.2)} ${f1(-r * 0.36)} ${f1(r * 0.28)} ${f1(r * 0.1)} ${f1(-r * 0.05)} ${f1(r * 0.34)}" fill="none" stroke="#8A90A0" stroke-width="${f1(r * 0.12)}" stroke-linecap="round"/><ellipse cx="${f1(-r * 0.35)}" cy="${f1(-r * 0.4)}" rx="${f1(r * 0.2)}" ry="${f1(r * 0.1)}" fill="#FFFFFF" opacity="0.7" transform="rotate(-35 ${f1(-r * 0.35)} ${f1(-r * 0.4)})"/>`, rot);
  // queda até o prato: deslocamento em y (de -h até 0) e opacidade, chegando em tc
  const cai = (t, tc, h = 360, d = 0.32) => { const p = prog(t, tc - d, tc); return [-h * (1 - p * p), t < tc - d ? 0 : 1]; };
  // balança grande da feira, pendurada em (x, y) (o gancho); itens: (lado, t) => svg no prato (prato em (0, 0)).
  // ang: inclinação do braço (graus, positivo = o prato esquerdo desce)
  function balFeira(x, y, s, t, ang, itemE, itemD) {
    const a = ang * PI / 180, Lb = 240, hP = 200;
    let g = `<line x1="0" y1="-40" x2="0" y2="30" stroke="${OL}" stroke-width="8"/><circle cx="0" cy="-44" r="10" fill="none" ${stk(6)}/>`;
    g += `<path d="M -16 30 L 16 30 L 0 70 Z" fill="#C9A45A" ${stk(5)}/>`;
    const ex = Math.cos(a) * Lb, ey = Math.sin(a) * Lb;
    g += `<line x1="${f1(-ex)}" y1="${f1(30 + ey)}" x2="${f1(ex)}" y2="${f1(30 - ey)}" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><line x1="${f1(-ex)}" y1="${f1(30 + ey)}" x2="${f1(ex)}" y2="${f1(30 - ey)}" stroke="#C9A45A" stroke-width="8" stroke-linecap="round"/>`;
    for (const sd of [-1, 1]) {
      const px = sd * ex, py = 30 - sd * ey, sw = Math.sin(t * 1.6 + sd) * 2;
      g += `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(sw)})"><path d="M 0 0 L -66 ${hP} M 0 0 L 66 ${hP}" stroke="${OL}" stroke-width="4"/>`;
      g += `<g transform="translate(0 ${hP})">${(sd < 0 ? itemE : itemD) || ''}<path d="M -86 0 L 86 0 C 76 34 -76 34 -86 0 Z" fill="#D9B45A" ${stk(6)}/></g></g>`;
    }
    return G(x, y, s, g);
  }
  // a banca de feira de dia: toldo listrado em duas estacas, mesa de madeira, dois sacos abertos de grão
  function banca(t) {
    let s = ceu('dia', t, { solX: 1640, solY: 150 });
    s += montanhas(t, { y: 600, hora: 'dia', alto: 0.45, seed: 55 });
    s += `<path d="M -700 600 C 300 586 1300 610 2620 596 L 2620 1600 L -700 1600 Z" fill="#DCC08E" ${stk(5)}/>`;
    // muro de casas ao fundo
    s += [[-300, 380], [260, 420], [1560, 400], [2060, 370]].map(([x, h], i) => `<rect x="${x}" y="${600 - h * 0.6}" width="${420 + i * 20}" height="${h * 0.6}" fill="${['#E8D2AC', '#DDC49A', '#E4CDA4', '#D8BE92'][i]}" ${stk(5)}/><rect x="${x + 150}" y="${600 - h * 0.6 + 50}" width="60" height="70" rx="6" fill="#8A6A4A" ${stk(4)}/>`).join('');
    // estacas e toldo
    for (const x of [400, 1520]) s += `<rect x="${x - 14}" y="230" width="28" height="600" fill="#8A5A33" ${stk(5)}/>`;
    let tol = `<path d="M 360 240 L 1560 240 L 1560 330 ` + Array.from({ length: 12 }, (_, i) => { const x0 = 1560 - i * 100; return `Q ${x0 - 50} ${f1(372 + Math.sin(t * 2 + i) * 3)} ${x0 - 100} 330`; }).join(' ') + ` Z" fill="#F2E4C4" ${stk(6)}/>`;
    for (let i = 0; i < 6; i++) tol += `<path d="M ${380 + i * 200} 242 L ${480 + i * 200} 242 L ${480 + i * 200} 330 L ${380 + i * 200} 330 Z" fill="#C9583A" opacity="0.92"/>`;
    s += tol + `<path d="M 360 240 L 1560 240" stroke="${OL}" stroke-width="7"/>`;
    // mesa
    s += `<rect x="330" y="690" width="1260" height="42" rx="6" fill="#A8743E" ${stk(6)}/><rect x="350" y="732" width="1220" height="110" fill="#8A5A33" ${stk(6)}/>` + [520, 900, 1280].map((x) => `<line x1="${x}" y1="740" x2="${x}" y2="836" stroke="#6A4224" stroke-width="5"/>`).join('');
    // sacos abertos com grão
    for (const [x, c] of [[520, '#E8B840'], [1400, '#C9A85A']]) s += `<path d="M ${x - 90} 692 C ${x - 100} 640 ${x - 80} 600 ${x - 70} 590 L ${x + 70} 590 C ${x + 80} 600 ${x + 100} 640 ${x + 90} 692 Z" fill="#E6D4A6" ${stk(5)}/><ellipse cx="${x}" cy="592" rx="72" ry="16" fill="${c}" ${stk(4)}/><path d="M ${x - 70} 590 q -16 -6 -10 -18 M ${x + 70} 590 q 16 -6 10 -18" fill="none" ${stk(5)}/>`;
    return s;
  }
  // fileira de parreiras (estacas, arame, folhas e cachos), na altura Y, escala k
  function parreiras(t, Y, k, seed, cachos = 1) {
    const r = rng(seed);
    let s = `<path d="M -700 ${f1(Y - 150 * k)} L 2620 ${f1(Y - 150 * k)}" stroke="#5A3A22" stroke-width="${f1(4 * k)}"/>`;
    for (let x = -640; x < 2600; x += 220 * k) s += `<rect x="${f1(x - 6 * k)}" y="${f1(Y - 190 * k)}" width="${f1(12 * k)}" height="${f1(190 * k)}" fill="#6A4426" ${stk(3 * k)}/>`;
    let fol = '';
    for (let x = -660; x < 2620; x += 70 * k) {
      const yy = Y - 150 * k + (r() - 0.5) * 50 * k, rr = (34 + r() * 20) * k, sw = Math.sin(t * 1.3 + x * 0.01) * 3 * k;
      fol += `<circle cx="${f1(x + sw)}" cy="${f1(yy)}" r="${f1(rr + 5 * k)}" fill="${OL}"/>`;
      s += `<circle cx="${f1(x + sw)}" cy="${f1(yy)}" r="${f1(rr)}" fill="${r() < 0.5 ? '#5E8A3E' : '#6E9A4A'}"/>`;
      if (cachos && r() < 0.4) s += [[0, 0], [-8, 10], [8, 10], [0, 20], [-5, 30], [5, 30], [0, 40]].map(([dx, dy]) => `<circle cx="${f1(x + sw + dx * k)}" cy="${f1(yy + rr * 0.5 + dy * k)}" r="${f1(8 * k)}" fill="#5A2E5E" ${stk(2.5 * k)}/>`).join('');
    }
    return fol + s;
  }
  const DONO = { skin: '#C08A5C', hair: '#4A3A30', hairType: 'cloth', cloth: '#F2EAD8', band: '#C9A45A', beard: true, beardLen: 18, robe: '#5A3A6E', cloak: '#8A2E3A', sash: '#C9A45A', trim: '#E4B750', shoe: '#3A2A1E' };
  const TRAB = { ...POVO(1), bare: true };
  // céu da vinha: k de 0 (amanhecer) a 1 (fim da tarde), passando pelo meio-dia; o sol cruza em arco
  function ceuDiaInteiro(t, k) {
    const id = 'qcDi' + (UID++), top = mix3(['#3A4A7A', '#7FB4EA', '#5C6CA8'], k), mid = mix3(['#C98A7A', '#BCDDF6', '#C98C8C'], k), bot = mix3(['#F6D3A0', '#F4EEDC', '#FFD08A'], k);
    const sx = lerp(-100, 2020, k), sy = 620 - Math.sin(k * PI) * 560;
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="0.55" stop-color="${mid}"/><stop offset="1" stop-color="${bot}"/></linearGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="330" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="62" fill="#FFF4D2"/>`;
  }
  const chaoVinha = (Y, cor = '#9A8A4E') => `<path d="M -700 ${Y} C 200 ${Y - 16} 1300 ${Y + 14} 2620 ${Y - 6} L 2620 1600 L -700 1600 Z" fill="${cor}" ${stk(5)}/>`;
  // jarro de barro (ânfora), fundo em (x, y); o.liq: cor do líquido no gargalo; o.lado: o enfeite (oliveira ou uva)
  function jarro(x, y, s, cor, liq, enfeite) {
    let g = `<path d="M -70 -40 C -110 -100 -110 -200 -60 -250 L -40 -290 L 40 -290 L 60 -250 C 110 -200 110 -100 70 -40 C 50 -10 -50 -10 -70 -40 Z" fill="${cor}" ${stk(7)}/>`;
    g += `<path d="M -50 -300 L 50 -300 L 46 -286 L -46 -286 Z" fill="${shade(cor, 0.85)}" ${stk(6)}/><ellipse cx="0" cy="-300" rx="50" ry="12" fill="${liq}" ${stk(5)}/>`;
    g += `<path d="M -46 -270 C -100 -280 -110 -220 -82 -196" fill="none" ${stk(14)}/><path d="M -46 -270 C -100 -280 -110 -220 -82 -196" fill="none" stroke="${cor}" stroke-width="6"/>`;
    g += `<path d="M 46 -270 C 100 -280 110 -220 82 -196" fill="none" ${stk(14)}/><path d="M 46 -270 C 100 -280 110 -220 82 -196" fill="none" stroke="${cor}" stroke-width="6"/>`;
    g += `<path d="M -84 -150 C -40 -130 40 -130 84 -150" fill="none" stroke="${shade(cor, 0.75)}" stroke-width="7"/><ellipse cx="-44" cy="-190" rx="14" ry="40" fill="#FFFFFF" opacity="0.2"/>`;
    g += `<path d="M 30 -298 C 36 -280 34 -262 40 -250" fill="none" stroke="${liq}" stroke-width="9" stroke-linecap="round"/>`;
    g += `<ellipse cx="0" cy="-12" rx="90" ry="14" fill="#000" opacity="0.25"/>`;
    return G(x, y, s, g + (enfeite || ''));
  }
  const ramoOliveira = `<path d="M 80 -20 C 110 -60 130 -110 150 -150" fill="none" stroke="#5A4A2E" stroke-width="7" stroke-linecap="round"/>` + [[100, -50, -30], [118, -86, 30], [130, -110, -40], [144, -138, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="26" fill="#7E9A5A" ${stk(3.5)} transform="rotate(${r} ${x} ${y})"/>`).join('') + [[112, -66], [136, -122]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="11" fill="#2E3A22" ${stk(3)}/>`).join('');
  const cacho = `<path d="M 110 -60 C 108 -80 112 -96 124 -104" fill="none" stroke="#5A4A2E" stroke-width="6" stroke-linecap="round"/>` + [[100, -40], [120, -40], [110, -22], [90, -22], [130, -22], [100, -4], [120, -4], [110, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y - 20}" r="13" fill="#5A2E5E" ${stk(3.5)}/>`).join('') + `<path d="M 124 -104 C 140 -116 156 -110 160 -96 C 146 -92 134 -96 124 -104 Z" fill="#6E9A4A" ${stk(3.5)}/>`;

  // ---------------------------------------------------------------- 0. o 3º selo (o selo racha em "selo")
  const scSelo = (t) => seloCartao(t, T.selo - 0.3, 3, 'O CAVALO PRETO');

  // ---------------------------------------------------------------- 1. o cavalo preto sai do escuro
  // "preto. Esse cavaleiro não carrega arma." O cavalo anda devagar para a direita, saindo do escuro: a luz atrás dele
  // acende e o contorno de luz desenha a silhueta. A câmera recua um pouco enquanto ele aparece.
  function scCavalo(t) {
    const t0 = C[1], k = E.out(prog(t, t0, t0 + 1.4)), x = lerp(640, 900, E.inOut(prog(t, t0, C[2] + 0.3)));
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.6, seed: 51, luz: [1060, 430, 820, 0.18 + 0.32 * k] });
    s += chaoApoc(800);
    s += preto({ x, y: 800, s: 1.0, t, galope: (t - t0) * 3.2, bal: false, braco: [130, -210] });
    s += escurece(0.92 * (1 - k));
    const z = lerp(1.32, 1.1, E.out(prog(t, t0, C[2]))) + empurra(t, t0, 0.04), cx = x + 60;
    return QC(olhar(s, cx, lerp(500, 470, k), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 2. close: a mão erguida com a balança
  // "Carrega uma balança." A mão sobe com a balança de ouro na frente do capuz; os pratos balançam; a câmera aproxima.
  function scMao(t) {
    const t0 = C[2], sb = E.out(prog(t, t0, T.balanca + 0.1));
    const bx = kf2(t, [[t0, [130, -210]], [t0 + 0.25, [190, -300]], [T.balanca + 0.1, [205, -390], EZ.over]]);
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.5, seed: 52, luz: [1080, 380, 700, 0.45] });
    s += chaoApoc(980);
    s += preto({ x: 880, y: 980, s: 1.25, t, braco: bx, bs: 1.5 });
    const [hx, hy] = maoMundo({ x: 880, y: 980, s: 1.25, t }, bx);
    const z = lerp(1.45, 1.95, E.inOut(prog(t, t0, C[3]))) + empurra(t, T.balanca, 0.05);
    return QC(olhar(s, lerp(930, hx - 10, sb), lerp(470, hy + 60, sb), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 3. a voz do meio dos seres viventes
  // Os seres viventes não são desenhados: a voz é luz e trovão. O cavaleiro pequeno no campo escuro; a câmera sobe
  // até a luz do trono, que pulsa em "voz" com um tremor.
  function scVoz(t) {
    const t0 = C[3], up = E.inOut(prog(t, t0, T.voz)), pv = pulso(t, T.voz - 0.05, 0.9);
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.8, seed: 53 });
    s += tronoLuz(960, 80, 0.36, t, { arco: 0.7, mar: 0, luz: 0.75 + 0.25 * pv });
    if (pv > 0.01) s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="80" r="${f1(380 + 360 * pv)}" fill="url(#qcTrono)" opacity="${r3(0.6 * pv)}"/></g>`;
    s += chaoApoc(820);
    s += preto({ x: 900, y: 820, s: 0.62, t, braco: [150, -300], bs: 1.2, olhar: [0.2, -0.8] });
    const [sx, sy] = tremor(t, T.voz, 12, 0.6);
    const z = lerp(1.15, 1.0, up) + 0.04 * prog(t, T.voz, C[4]);
    return QC(olhar(s, 960, lerp(600, 300, up), z, sx, sy) + clarao(0.25 * pv, '#FFF1D0'), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 4. a feira: um quilo de trigo por um denário
  // A banca de dia; a câmera empurra até a balança: o saquinho de trigo cai no prato da esquerda (o braço pende), a
  // moeda cai no da direita em "denário" e a balança volta ao nível.
  function anguloFeira(t, tE, tD, nE = 1) {
    const e = tE == null ? 0 : E.out(prog(t, tE, tE + 0.35)), d = tD == null ? 0 : E.out(prog(t, tD, tD + 0.45));
    const bal = tD == null ? 0 : Math.sin(prog(t, tD, tD + 1.2) * PI * 3) * 4 * (1 - prog(t, tD, tD + 1.2));
    return 11 * e * Math.min(1, nE) * (1 - d) + bal;
  }
  function scTrigo(t) {
    const t0 = C[4], tE = T.trigo + 0.05, tD = T.den1 + 0.05;
    const [ye, oe] = cai(t, tE), [yd, od] = cai(t, tD);
    const itE = OP(oe, saco(0, ye, 0.95, 'trigo')), itD = OP(od, moeda(0, yd - 22, 26));
    let s = banca(t) + balFeira(960, 330, 1.0, t, anguloFeira(t, tE, tD), itE, itD);
    const k = E.inOut(prog(t, t0, T.trigo + 0.1));
    const z = lerp(1.0, 1.55, k) + empurra(t, tD, 0.04), cx = lerp(960, 960, k), cy = lerp(530, 470, k);
    return QC(olhar(s, cx, cy, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 5. três quilos de cevada por um denário
  // Mais perto, a balança vazia: caem três saquinhos de cevada, um por palavra; a moeda cai em "denário". A câmera vai
  // do prato da esquerda para o da direita.
  function scCevada(t) {
    const t0 = C[5], tsC = [T.tres + 0.12, T.quilos + 0.05, T.cevada + 0.05], tD = T.den2 + 0.05;
    let itE = '';
    tsC.forEach((tc, i) => { const [yy, op] = cai(t, tc, 320, 0.28); itE += OP(op, saco([-40, 40, 0][i], yy - (i === 2 ? 60 : 0), 0.82, 'cevada')); });
    const nE = tsC.reduce((n, tc) => n + E.out(prog(t, tc, tc + 0.3)), 0) / 3;
    const [yd, od] = cai(t, tD), itD = OP(od, moeda(0, yd - 22, 26));
    const ang = 13 * nE * (1 - E.out(prog(t, tD, tD + 0.45))) + (Math.sin(prog(t, tD, tD + 1.2) * PI * 3) * 4 * (1 - prog(t, tD, tD + 1.2)));
    let s = banca(t) + balFeira(960, 330, 1.0, t, ang, itE, itD);
    const cx = kf(t, [[t0, 760], [T.cevada + 0.2, 760], [tD, 1150]]), z = 1.75 + 0.06 * prog(t, t0, C[6]) + empurra(t, t0, 0.05) + empurra(t, tD, 0.03);
    return QC(olhar(s, cx, 560, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 6. "Parece só uma tabela de preço."
  // A câmera recua devagar e mostra a banca inteira, comum, com a balança parada no nível.
  function scTabela(t) {
    const t0 = C[6];
    let itE = [-40, 40, 0].map((dx, i) => saco(dx, i === 2 ? -60 : 0, 0.82, 'cevada')).join(''), itD = moeda(0, -22, 26);
    let s = banca(t) + balFeira(960, 330, 1.0, t, 0, itE, itD);
    s += figP(1720, 660, 0.55, POVO(4), t, { olhar: -0.6 }) + figP(160, 650, 0.5, MULHER(1), t, { olhar: 0.5, flip: true });
    const z = lerp(1.5, 0.98, E.out(prog(t, t0, C[7] + 0.2)));
    return QC(olhar(s, 960, lerp(520, 540, prog(t, t0, C[7])), z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 7. a vinha ao amanhecer: o dono combina
  // "Mas numa parábola de Jesus, o dono da vinha combina..." O dono (roupa melhor, manto) e o trabalhador entre as
  // parreiras; em "vinha" o dono mostra a vinha com o braço; em "combina" os dois estendem a mão.
  function scVinha(t) {
    const t0 = C[7], mostra = Math.sin(PI * prog(t, T.vinha - 0.25, T.combina - 0.05)), comb = E.inOut(prog(t, T.combina - 0.1, T.combina + 0.35));
    let s = ceu('aurora', t, { solX: 380, solY: 520 });
    s += montanhas(t, { y: 560, hora: 'aurora', alto: 0.5, seed: 72 });
    s += chaoVinha(560, '#8A8A52');
    s += parreiras(t, 600, 0.55, 3) + parreiras(t, 690, 0.75, 4);
    s += chaoVinha(760, '#9A8A4E');
    const mE = kf2(t, [[t0, [-108, -128]], [T.vinha - 0.25, [-150, -200]], [T.vinha + 0.2, [-250, -330], EZ.over], [T.combina - 0.05, [-150, -200]], [T.combina + 0.3, [-108, -128]]]);
    const mDd = [lerp(108, 220, comb), lerp(-128, -230, comb)];
    const D = fig({ x: 780, y: 830, s: 0.86, c: DONO, t, bob: resp(t) * 2, cloakWind: 0.2, face: { look: [0.6 - 0.9 * mostra, 0.05], blink: piscar(t, 2), curve: 0.25 }, armL: { to: mE }, armR: { to: mDd } });
    const W_ = fig({ x: 1180, y: 830, s: 0.84, c: TRAB, t, bob: resp(t, 1) * 2, face: { look: [-0.7, 0.05], blink: piscar(t, 5), curve: 0.2 + 0.2 * comb }, armL: { to: [lerp(-108, -220, comb), lerp(-128, -230, comb)] }, armR: { to: [108, -128] } });
    s += D.tudo + W_.tudo;
    s += passaros(t, 3, 160, 7, '#3A2F3A');
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[8]))) + empurra(t, t0, 0.04);
    return QC(olhar(s, lerp(900, 980, prog(t, t0, C[8])), 520, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 8. close: um denário pelo dia de trabalho
  // As duas mãos: o dono põe a moeda na mão aberta do trabalhador em "denário"; ele fecha a mão e a leva ao peito.
  function scMoeda(t) {
    const t0 = C[8], tD = T.den4;
    let s = ceu('aurora', t, { solX: 380, solY: 520 }) + montanhas(t, { y: 560, hora: 'aurora', alto: 0.5, seed: 72 }) + chaoVinha(560, '#8A8A52') + parreiras(t, 690, 0.75, 4) + chaoVinha(760, '#9A8A4E');
    const xD = 780, xW = 1180, sc = 0.86;
    const mD = kf2(t, [[t0, [150, -200]], [tD - 0.25, [222, -236]], [tD + 0.35, [222, -236]], [tD + 0.8, [120, -150]]]);
    const mW = kf2(t, [[t0, [-160, -170]], [tD - 0.3, [-216, -226]], [tD + 0.35, [-216, -226]], [tD + 0.9, [-150, -262]]]);
    const D = fig({ x: xD, y: 830, s: sc, c: DONO, t, cloakWind: 0.2, face: { look: [0.6, 0.25], blink: piscar(t, 2), curve: 0.25 }, armR: { to: mD, hand: 'fist' }, armL: { to: [-108, -128] } });
    const W_ = fig({ x: xW, y: 830, s: sc, c: TRAB, t, face: { look: [-0.5 + 0.2 * prog(t, tD + 0.4, tD + 0.9), 0.35], blink: piscar(t, 5), curve: 0.15 + 0.3 * prog(t, tD, tD + 0.5) }, armL: { to: mW, hand: t < tD + 0.3 ? 'open' : 'fist', front: true }, armR: { to: [108, -128] } });
    s += D.tudo + W_.tudo;
    const pD = [xD + sc * mD[0], 830 + sc * mD[1]], pW = [xW + sc * mW[0], 830 + sc * mW[1]], k = E.inOut(prog(t, tD - 0.1, tD + 0.25));
    const cx_ = lerp(pD[0], pW[0], k), cy_ = lerp(pD[1] - 6, pW[1] - 12, k) - Math.sin(PI * k) * 26;
    if (t < tD + 0.5) s += moeda(cx_, cy_, 23) + brilho(cx_, cy_, 50, 0.4 * pulso(t, tD + 0.2, 0.5), 'jzGlowW');
    const z = lerp(1.6, 1.85, E.inOut(prog(t, t0, C[9]))) + empurra(t, tD + 0.2, 0.06);
    return QC(olhar(s, lerp(980, 1000, k), 560, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 9. um dia inteiro de serviço (o sol cruza o céu)
  // O trabalhador colhe uva o dia inteiro: o sol atravessa o céu rápido, a luz vai do amanhecer ao fim da tarde, a
  // sombra gira e o cesto enche. A câmera aproxima devagar.
  function scDia(t) {
    const t0 = C[9], k = E.inOut(prog(t, t0 + 0.2, C[10] + 0.1)), cyc = (t - t0) * 7;
    let s = ceuDiaInteiro(t, k) + montanhas(t, { y: 560, hora: 'dia', alto: 0.5, seed: 72 }) + chaoVinha(560, '#8A8A52');
    s += parreiras(t, 800, 1.05, 6);
    s += tinta(mix3(['#7A5A8A', '#FFFFFF', '#C9784A'], k), 0.18 * (1 - Math.sin(k * PI)));
    const sx = -lerp(-1, 1, k) * 160;
    s += `<ellipse cx="${f1(900 + sx)}" cy="840" rx="${f1(120 + Math.abs(sx) * 0.6)}" ry="16" fill="#3A2A1A" opacity="0.3"/>`;
    const sobe = 0.5 + 0.5 * Math.sin(cyc);
    const W_ = fig({ x: 900, y: 836, s: 0.86, c: TRAB, t, noShadow: true, bob: -4 * sobe, face: { look: [0.3 + 0.4 * sobe, -0.2], blink: piscar(t, 5), curve: 0, brow: [[0.1, 0.1], [0.1, 0.1]] }, armR: { to: [lerp(150, 215, sobe), lerp(-110, -250, sobe)], hand: 'fist' }, armL: { to: [lerp(-190, -150, sobe), lerp(-250, -200, sobe)], hand: 'fist' } });
    s += W_.tudo;
    // o cesto enchendo
    const ench = prog(t, t0, C[10]);
    s += `<path d="M 1060 760 L 1260 760 L 1236 840 L 1084 840 Z" fill="#B88A4A" ${stk(6)}/>` + Array.from({ length: Math.round(2 + ench * 9) }, (_, i) => `<circle cx="${1090 + (i % 5) * 34}" cy="${f1(756 - Math.floor(i / 5) * 18 - (i % 2) * 6)}" r="17" fill="#5A2E5E" ${stk(3)}/>`).join('') + `<path d="M 1060 760 L 1260 760" ${stk(8)}/>`;
    const z = lerp(1.02, 1.2, prog(t, t0, C[10])) + empurra(t, t0, 0.04);
    return QC(olhar(s, 980, 500, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 10. pra comprar um quilo de trigo
  // Fim da tarde: o trabalhador olha a moeda na mão; em "quilo" ela vira um saquinho pequeno de trigo. A câmera aproxima.
  function scSaquinho(t) {
    const t0 = C[10], tv = T.quilo5, v = E.out(prog(t, tv - 0.05, tv + 0.3)), mao = [120, -250];
    let s = ceuDiaInteiro(t, 1) + montanhas(t, { y: 560, hora: 'tarde', alto: 0.5, seed: 72 }) + chaoVinha(560, '#8A7A52') + parreiras(t, 760, 0.95, 6) + tinta('#C9784A', 0.22);
    const prop = (x, y) => (v < 0.5 ? moeda(x, y - 4, 22) : saco(x, y + 100, 0.85 * (0.6 + 0.4 * EZ.over(clamp((v - 0.5) * 2))), 'trigo'));
    const W_ = fig({ x: 900, y: 836, s: 0.86, c: TRAB, t, bob: resp(t) * 2, face: { look: [0.35, -0.2], blink: piscar(t, 5), curve: lerp(0.1, -0.25, v), brow: [[0.2 * v, 0.1], [0.2 * v, 0.1]] }, armR: { to: kf2(t, [[t0, [110, -170]], [T.comprar, mao, EZ.over]]), hand: 'fist', front: true, prop }, armL: { to: [-108, -128] } });
    s += W_.tudo;
    const hx = 900 + 0.86 * mao[0], hy = 836 + 0.86 * mao[1];
    s += `<g style="mix-blend-mode:screen">${brilho(hx, hy + 40, 120, 0.5 * pulso(t, tv, 0.6), 'jzGlowW')}</g>`;
    const z = lerp(1.25, 1.85, E.inOut(prog(t, t0, C[11]))) + empurra(t, tv, 0.06);
    return QC(olhar(s, lerp(930, hx, prog(t, t0, tv)), lerp(520, hy + 10, prog(t, t0, tv)), z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 11. "E a voz termina com uma ordem:"
  // O cavaleiro preto galopa pelo campo escuro com a balança; em "ordem" a luz do alto pisca e o trovão rola.
  function scGalope(t) {
    const t0 = C[11], x = lerp(380, 1320, prog(t, t0, C[12] + 0.3)), lz = pulso(t, T.ordem, 0.8);
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.6, seed: 54, luz: [960, -200, 900, 0.3 + 0.5 * lz] });
    s += chaoApoc(780);
    s += preto({ x, y: 780, s: 0.9, t, galope: (t - t0) * 9, braco: [170, -300] });
    s += `<g opacity="0.4">${[0, 1, 2].map((i) => `<ellipse cx="${f1(x - 220 - i * 90)}" cy="${770 - i * 8}" rx="${60 + i * 30}" ry="${18 + i * 6}" fill="#3A3040" opacity="${r3(0.6 - i * 0.15)}"/>`).join('')}</g>`;
    const [sx, sy] = tremor(t, T.ordem, 10, 0.5);
    const z = 1.12 - 0.08 * prog(t, t0, C[12]) + empurra(t, t0, 0.05);
    return QC(olhar(s, x + 120, 500, z, sx, sy) + clarao(0.2 * lz, '#FFF1D0'), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 12. "Não danifique o azeite e o vinho!"
  // Os dois jarros em primeiro plano; ao fundo, o cavaleiro preto vem e para em "Não" (o cavalo empina); em "danifique"
  // uma luz quente cobre os jarros. A câmera vai do azeite ao vinho conforme a voz fala.
  function scJarros(t) {
    const t0 = C[12], para = E.out(prog(t, t0 - 0.2, t0 + 0.5)), rx = lerp(1160, 1500, para), emp = 14 * Math.sin(PI * prog(t, t0 + 0.1, t0 + 0.9));
    const lz = E.out(prog(t, T.danifique - 0.05, T.danifique + 0.45));
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.6, seed: 55, luz: [1500, 380, 600, 0.3] });
    s += chaoApoc(640, '#1E1826');
    s += preto({ x: rx, y: 650, s: 0.42, t, galope: para < 0.98 ? (t - t0) * 9 * (1 - para) : null, empina: emp, braco: [170, -300] });
    s += chaoApoc(760, '#2A2230');
    if (lz > 0.01) s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="640" rx="${f1(420 + 30 * Math.sin(t * 2))}" ry="${f1(300 * lz)}" fill="url(#qcTrono)" opacity="${r3(0.55 * lz)}"/></g>`;
    s += jarro(760, 800, 0.95, '#C98A4A', '#C9B84A', ramoOliveira) + jarro(1160, 800, 0.95, '#A8603A', '#6A1E3A', cacho);
    if (lz > 0.01) s += `<g style="mix-blend-mode:screen">${raiosLuz(t, 960, 120, 0.9 * lz, 0.5, 7, 760)}<ellipse cx="960" cy="560" rx="460" ry="${f1(260 * lz)}" fill="url(#qcTrono)" opacity="${r3(0.35 * lz)}"/></g>`;
    const cx = kf(t, [[t0, 960], [T.azeite - 0.1, 820], [T.vinho - 0.1, 1100, EZ.snap]]);
    const z = kf(t, [[t0, 1.0], [T.azeite - 0.1, 1.25], [C[13], 1.32]]) + empurra(t, T.danifique, 0.04);
    return QC(olhar(s, cx, 580, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 13. "Até a fome recebe ordem."
  // O cavaleiro preto parado; a balança, erguida, desce devagar ao lado do corpo; a câmera recua.
  function scFome(t) {
    const t0 = C[13], bx = kf2(t, [[t0, [205, -390]], [T.fome7, [205, -390]], [T.ordem7 + 0.2, [190, -300]], [T.ordem7 + 0.8, [130, -200]]]);
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.7, seed: 56, luz: [960, 420, 760, 0.4] });
    s += chaoApoc(800);
    s += preto({ x: 900, y: 800, s: 1.05, t, braco: bx, bs: 1.3 });
    const z = lerp(1.5, 1.1, E.inOut(prog(t, t0, C[14]))), cy = lerp(420, 480, prog(t, t0, C[14]));
    return QC(olhar(s, 960, cy, z), { vig: 1.35 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:5']], cut: true },
    { a: C[1], b: C[2], f: scCavalo, ref: null, cut: true },
    { a: C[2], b: C[3], f: scMao, ref: null, cut: true },
    { a: C[3], b: C[4], f: scVoz, ref: [[seg(L(2)), 'Apocalipse 6:6']], cut: true },
    { a: C[4], b: C[5], f: scTrigo, ref: null, cut: true },
    { a: C[5], b: C[6], f: scCevada, ref: null, cut: true },
    { a: C[6], b: C[7], f: scTabela, ref: null, cut: true },
    { a: C[7], b: C[8], f: scVinha, ref: [[seg(L(4)), 'Mateus 20:2']], cut: true },
    { a: C[8], b: C[9], f: scMoeda, ref: null, cut: true },
    { a: C[9], b: C[10], f: scDia, ref: null, cut: true },
    { a: C[10], b: C[11], f: scSaquinho, ref: null, cut: true },
    { a: C[11], b: C[12], f: scGalope, ref: [[seg(L(6)), 'Apocalipse 6:6']], cut: true },
    { a: C[12], b: C[13], f: scJarros, ref: null, cut: true },
    { a: C[13], b: C[14], f: scFome, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha
    [T.selo, 'vidro', 0.4], [T.selo, 'tambor', 0.45],
    // 1. o cavalo sai do escuro
    [C[1] - 0.1, 'whoosh2', 0.3], [C[1] + 0.1, 'passos_terra', 0.3, C[2] - C[1]], [C[1] + 0.9, 'bufo_a', 0.35],
    // 2. a balança sobe
    [C[2] - 0.1, 'whoosh2', 0.28], [T.balanca + 0.1, 'tinido_a', 0.3],
    // 3. a voz
    [T.voz - 0.05, 'trovao', 0.45],
    // 4 e 5. a feira: o saco, a moeda
    [C[4] - 0.1, 'whoosh2', 0.3], [C[4], 'multidao', 0.12, C[7] - C[4]], [T.trigo + 0.05, 'baque', 0.25], [T.den1 + 0.05, 'moeda_cai', 0.4],
    [C[5] - 0.08, 'whoosh2', 0.25], [T.tres + 0.12, 'baque', 0.22], [T.den2 + 0.05, 'moeda_cai', 0.4],
    // 7 e 8. a vinha: o denário na mão
    [C[7] - 0.1, 'whoosh2', 0.3], [C[7], 'brisa', 0.22, C[11] - C[7]], [T.den4 + 0.2, 'moedas', 0.3],
    // 9 e 10. o dia passa; a moeda vira trigo
    [C[9] - 0.1, 'whoosh2', 0.35], [C[9] + 0.2, 'folhas', 0.25], [T.quilo5, 'pano', 0.3],
    // 11. o galope e a ordem
    [C[11] - 0.1, 'whoosh2', 0.3], [C[11], 'corrida', 0.3], [T.ordem, 'trovao', 0.4],
    // 12. o cavalo para; a luz sobre os jarros
    [C[12] + 0.1, 'relincho', 0.4], [T.danifique, 'ceu_abre', 0.35],
    // 13. a balança desce
    [T.ordem7, 'sino_grave', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 6
// Bloco 6: o 4º selo, o cavalo amarelo, a Morte e o Hades (parte 6 do roteiro), de LIMITES[5] a LIMITES[6].
// Ap 6:7-8; Ez 14:21. O cartão do 4º selo racha em "selo"; em "amarelo", o cavalo amarelo anda na névoa doente;
// close no cavaleiro de capuz em silhueta (sem caveira), com impacto em "Morte"; no "Hades", uma massa de sombra vem
// atrás dele; a terra vista de cima, com um quarto escurecendo; os quatro ícones (espada, fome, pragas, animais
// selvagens) aparecem cada um na sua palavra e se juntam numa linha; o rolo de Ezequiel 14:21, com "meus quatro
// terríveis juízos" escrito à mão e os quatro ícones na ordem da fala de Ezequiel (espada, fome, animais, peste).
const BLOCO_6 = (() => {
  const K = 6, L = (j) => PARTS[K - 1] + j;           // frase j desta parte
  const T = {
    selo: pw(L(0), 'selo'), amarelo: pw(L(0), 'amarelo'),
    com: pw(L(1), 'com'), morte: pw(L(1), 'Morte'), hades: pw(L(1), 'Hades'), mundo: pw(L(1), 'mundo'), vinha: pw(L(1), 'vinha'),
    quarto: pw(L(2), 'quarto'), terra: pw(L(2), 'terra'), pra: pw(L(2), 'pra'), espada: pw(L(2), 'espada'), fome: pw(L(2), 'fome'),
    pragas: pw(L(2), 'pragas'), animais: pw(L(2), 'animais'),
    nova: pw(L(3), 'nova'),
    ezequiel: pw(L(4), 'Ezequiel'), deus: pw(L(4), 'Deus'), quatro: pw(L(4), 'quatro'), meus: pw(L(4), 'meus'),
    terriveis: pw(L(4), 'terríveis'), juizos: pw(L(4), 'juízos'),
    espada4: pw(L(4), 'espada'), fome4: pw(L(4), 'fome'), animais4: pw(L(4), 'animais'), peste: pw(L(4), 'peste'),
  };
  const C = [LIMITES[K - 1], T.amarelo, T.com, T.hades, at(L(2)), T.pra, T.pragas, at(L(3)), at(L(4)), T.meus, T.espada4,
    T.animais4, LIMITES[K]];

  // ---------------------------------------------------------------- peças do bloco
  // a névoa doente: céu verde-oliva desbotado, uma luz pálida e o chão escuro em Y
  function nevoa(t, o = {}) {
    const id = 'qc6N' + (UID++), Y = o.y ?? 790;
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262A20"/><stop offset="0.5" stop-color="#5E6246"/><stop offset="0.8" stop-color="#A29C6C"/><stop offset="1" stop-color="#6A6848"/></linearGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
    s += `<circle cx="${o.sx ?? 1300}" cy="${o.sy ?? 320}" r="560" fill="url(#jzGlowW)" opacity="0.2"/><circle cx="${o.sx ?? 1300}" cy="${o.sy ?? 320}" r="54" fill="#E8E6C8" opacity="0.35"/>`;
    s += `<path d="M -700 ${Y} C 200 ${Y - 20} 1300 ${Y + 16} 2620 ${Y - 8} L 2620 1600 L -700 1600 Z" fill="#3A3A2A" ${stk(5, '#15150E')}/>`;
    return s;
  }
  // faixas de névoa que correm devagar (desfocadas), em torno da altura y
  function faixas(t, y, op, seed, sp = 1) {
    const r = rng(seed);
    let g = '';
    for (let i = 0; i < 7; i++) {
      const x = ((r() * 3200 + t * sp * (30 + r() * 40)) % 3400) - 700, yy = y + (r() - 0.5) * 120;
      g += `<ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(320 + r() * 260)}" ry="${f1(50 + r() * 40)}" fill="#DCD9B4" opacity="${r3(0.35 + r() * 0.3)}"/>`;
    }
    return OP(op, `<g filter="url(#qcBlur)">${g}</g>`);
  }
  // o cavaleiro do cavalo amarelo (capuz, silhueta; sem caveira, sem item)
  const amarelo = (o) => cavaleiro({ ...o, cor: 'amarelo', item: null, braco: o.braco || [120, -190], sil: o.sil ?? 0.18, rim: 'pnRimF' });
  // a massa de sombra do Hades: manchas escuras desfocadas e formas vagas por dentro; centro em (x, y), k (0 a 1) o tamanho
  function sombraHades(t, x, y, k) {
    if (k < 0.01) return '';
    let g = '';
    for (let i = 0; i < 10; i++) {
      const cx = x + ((i % 5) - 2) * 120 * k + Math.sin(t * 0.9 + i) * 30, cy = y - Math.floor(i / 5) * 200 * k - Math.sin(t * 1.1 + i * 2) * 25 + 60;
      g += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1((170 + ((i * 37) % 90)) * k)}" ry="${f1((140 + ((i * 53) % 80)) * k)}" fill="#08070B" opacity="0.92"/>`;
    }
    let s = `<g filter="url(#qcBlur)">${g}</g>`;
    // formas vagas (cabeças e ombros sem rosto), quase sumidas no escuro
    let f = '';
    [[-190, -80, 1], [10, -150, 1.15], [190, -60, 0.9], [-60, 60, 0.8]].forEach(([dx, dy, sc], i) => {
      const fx = x + dx * k + Math.sin(t * 0.8 + i * 2) * 14, fy = y + dy * k + Math.cos(t * 0.7 + i) * 12, z = sc * k;
      f += `<path d="M ${f1(fx - 70 * z)} ${f1(fy + 90 * z)} C ${f1(fx - 70 * z)} ${f1(fy + 20 * z)} ${f1(fx - 40 * z)} ${f1(fy)} ${f1(fx - 26 * z)} ${f1(fy - 6 * z)} C ${f1(fx - 44 * z)} ${f1(fy - 40 * z)} ${f1(fx - 30 * z)} ${f1(fy - 76 * z)} ${f1(fx)} ${f1(fy - 78 * z)} C ${f1(fx + 30 * z)} ${f1(fy - 76 * z)} ${f1(fx + 44 * z)} ${f1(fy - 40 * z)} ${f1(fx + 26 * z)} ${f1(fy - 6 * z)} C ${f1(fx + 40 * z)} ${f1(fy)} ${f1(fx + 70 * z)} ${f1(fy + 20 * z)} ${f1(fx + 70 * z)} ${f1(fy + 90 * z)} Z" fill="#2E2A36"/>`;
    });
    s += OP(0.4 * k, `<g filter="url(#njBlur)">${f}</g>`);
    return s;
  }
  // a terra vista de cima: disco com mar e terras, centro (x, y), raio R; q (0 a 1): o quarto de cima à direita escurecendo
  function terra(t, x, y, R, q, op = 1) {
    const cl = 'qc6T' + (UID++), ox = (t * 6) % 400;
    let g = `<clipPath id="${cl}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath>`;
    g += brilho(x, y, R * 1.35, 0.35, 'jzGlowW');
    let in_ = `<circle cx="${x}" cy="${y}" r="${R}" fill="#2E5A86"/>`;
    const terras = [[-0.55, -0.35, 0.4, 0.28, '#7A9A5A', 1], [0.2, -0.6, 0.34, 0.2, '#B8A06A', 2], [0.5, 0.05, 0.38, 0.34, '#6E8E50', 3], [-0.2, 0.5, 0.44, 0.24, '#A8946A', 4], [-0.95, 0.25, 0.28, 0.38, '#7A9A5A', 5], [0.95, -0.5, 0.3, 0.28, '#A8946A', 6], [0.15, -0.15, 0.12, 0.08, '#7A9A5A', 7]];
    for (const [a, b, rx, ry, c, sd] of terras) {
      const cx = x + a * R + ox * R / 1000, cy = y + b * R, r = rng(40 + sd), P = [];
      for (let i = 0; i < 11; i++) { const an = (i / 11) * 2 * PI, f = 0.65 + r() * 0.5; P.push([cx + Math.cos(an) * rx * R * f, cy + Math.sin(an) * ry * R * f]); }
      in_ += `<path d="${curva(P)}" fill="${c}" ${stk(4)}/>`;
    }
    in_ += `<g filter="url(#njBlur)" opacity="0.45">${[[-0.3, -0.1, 0.5], [0.35, 0.4, 0.4], [0.1, -0.75, 0.3]].map(([a, b, w]) => `<ellipse cx="${f1(x + a * R + ox * R / 700)}" cy="${f1(y + b * R)}" rx="${f1(w * R)}" ry="${f1(0.06 * R)}" fill="#FFFFFF"/>`).join('')}</g>`;
    // o quarto escuro: setor de -90° até -90° + 90° q (a partir do alto, no sentido do relógio)
    if (q > 0.005) {
      const a1 = -PI / 2 + (PI / 2) * q, ex = x + Math.cos(a1) * R * 1.1, ey = y + Math.sin(a1) * R * 1.1;
      in_ += `<path d="M ${x} ${y} L ${x} ${f1(y - R * 1.1)} A ${f1(R * 1.1)} ${f1(R * 1.1)} 0 0 1 ${f1(ex)} ${f1(ey)} Z" fill="#07060A" opacity="0.86"/>`;
      in_ += `<path d="M ${x} ${f1(y - R)} L ${x} ${y} L ${f1(x + Math.cos(a1) * R)} ${f1(y + Math.sin(a1) * R)}" fill="none" stroke="#0A080C" stroke-width="6" stroke-linejoin="round"/>`;
    }
    const gs = 'qc6G' + (UID++);
    in_ += `<radialGradient id="${gs}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.12"/><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.4"/></radialGradient><circle cx="${x}" cy="${y}" r="${R}" fill="url(#${gs})"/>`;
    g += `<g clip-path="url(#${cl})">${in_}</g><circle cx="${x}" cy="${y}" r="${R}" fill="none" ${stk(7)}/>`;
    return OP(op, g);
  }
  // os quatro ícones, num medalhão de pergaminho com aro de ouro (r = 80 em s = 1)
  const ICONE = {
    espada: () => G(0, 0, 0.46, espada(-55)(-64, 92, 0)),
    fome: () => `<path d="M -58 46 C -64 22 -50 6 -30 2 L -18 -12 L -4 -8 L -6 6 C 8 16 12 32 8 46 Z" fill="#D9C49A" ${stk(5)}/><path d="M -22 -10 L -6 -4" stroke="#8A5A2E" stroke-width="6" stroke-linecap="round"/><path d="M -40 30 q 10 -8 24 -2 M -46 14 q 8 -4 16 0" fill="none" stroke="#A8925E" stroke-width="3.5" stroke-linecap="round"/>`
      + `<path d="M 36 54 C 38 20 40 -10 30 -36 C 24 -50 10 -56 -2 -52" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M 36 54 C 38 20 40 -10 30 -36 C 24 -50 10 -56 -2 -52" fill="none" stroke="#9A7A44" stroke-width="4.5" stroke-linecap="round"/>`
      + [[26, -44, 30], [16, -52, 70], [6, -54, 90], [-4, -52, 110], [32, -30, 10]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="9" fill="#B39A62" ${stk(2.5)} transform="rotate(${r} ${x} ${y})"/>`).join('')
      + `<ellipse cx="-4" cy="58" rx="4" ry="6" fill="#B39A62" ${stk(2)} transform="rotate(70 -4 58)"/>`,
    peste: (t) => {
      let g = `<g filter="url(#njBlur)">${[[-20, 20, 40], [20, 10, 36], [0, -20, 34], [-28, -14, 24], [26, -26, 22]].map(([x, y, r], i) => `<circle cx="${f1(x + Math.sin(t * 1.3 + i) * 4)}" cy="${f1(y + Math.cos(t * 1.1 + i) * 4)}" r="${r}" fill="#9CC048" opacity="0.75"/>`).join('')}</g>`;
      for (let i = 0; i < 3; i++) {
        const x0 = -26 + i * 26, w = Math.sin(t * 2 + i) * 4;
        g += `<path d="M ${x0} 44 C ${f1(x0 - 14 + w)} 24 ${f1(x0 + 14 + w)} 8 ${x0} -10 C ${f1(x0 - 14 - w)} -26 ${f1(x0 + 10 - w)} -40 ${x0 + 2} -52" fill="none" stroke="#4E7A1E" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
      }
      return g;
    },
    fera: () => G(4, 6, 0.86, `<path d="M -66 10 C -64 -14 -44 -26 -12 -26 L 28 -28 C 38 -36 44 -48 48 -58 L 54 -78 L 62 -60 L 70 -60 L 74 -78 L 80 -56 C 84 -50 92 -46 102 -44 L 100 -34 C 90 -32 80 -32 72 -30 C 66 -16 60 0 56 12 L 58 46 L 46 46 L 42 16 L -30 16 L -34 46 L -46 46 L -48 16 C -64 24 -86 30 -100 22 C -86 16 -72 12 -66 10 Z" fill="#6A6A76" ${stk(5)}/><circle cx="72" cy="-48" r="3.5" fill="#F2E4C4"/>`),
  };
  function icone(tipo, x, y, k, t, s = 1) {
    if (k <= 0.005) return '';
    const g = `<circle cx="5" cy="9" r="84" fill="#000" opacity="0.3"/><circle r="80" fill="#F2E4C4" ${stk(6)}/><circle r="68" fill="none" stroke="#C9A45A" stroke-width="5"/>` + ICONE[tipo](t);
    return G(x, y, s * k, g);
  }
  const pop = (t, tw) => EZ.over(prog(t, tw, tw + 0.32));
  // o rolo aberto (centro 960, 480), k (0 a 1) abrindo; o papel ocupa x 510 a 1410, y 220 a 740 quando aberto
  function roloGrande(k) {
    const w = 900 * E.out(clamp(k)), h = 520;
    let g = `<rect x="${f1(960 - w / 2)}" y="${480 - h / 2}" width="${f1(w)}" height="${h}" fill="url(#qcPerg)" ${stk(7)}/>`;
    g += `<rect x="${f1(960 - w / 2)}" y="${480 - h / 2}" width="${f1(w)}" height="22" fill="#000" opacity="0.08"/>`;
    for (const sd of [-1, 1]) g += `<rect x="${f1(960 + sd * (w / 2 + 28) - 30)}" y="${480 - h / 2 - 30}" width="60" height="${h + 60}" rx="30" fill="#C9A46A" ${stk(7)}/><rect x="${f1(960 + sd * (w / 2 + 28) - 12)}" y="${480 - h / 2 - 22}" width="12" height="${h + 44}" rx="6" fill="#E8C88E" opacity="0.6"/>`;
    return g;
  }
  // texto escrito à mão no rolo, revelado da esquerda para a direita (k de 0 a 1)
  function escrito(txt, y, fs, k, x0, x1) {
    if (k <= 0.005) return '';
    const cl = 'qc6E' + (UID++);
    return `<clipPath id="${cl}"><rect x="${x0}" y="${y - fs * 1.2}" width="${f1((x1 - x0) * clamp(k))}" height="${f1(fs * 1.7)}"/></clipPath><text x="960" y="${y}" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="500" font-size="${fs}" fill="#4A2E1A" clip-path="url(#${cl})">${txt}</text>`;
  }
  const L_TIT = ['EZEQUIEL 14:21', 330, 78, 650, 1270], L_JUI = ['“meus quatro terríveis juízos”', 450, 56, 545, 1375];
  const EZ_ORD = ['espada', 'fome', 'fera', 'peste'], EZ_X = (i) => 960 + (i - 1.5) * 205, EZ_Y = 612;
  // os quatro lugares tracejados no rolo (aparecem em "quatro")
  const vagas = (t, op) => OP(op, [0, 1, 2, 3].map((i) => OP(clamp(prog(t, T.quatro + i * 0.08, T.quatro + i * 0.08 + 0.2)), `<circle cx="${EZ_X(i)}" cy="${EZ_Y}" r="74" fill="none" stroke="#8A6A3A" stroke-width="5" stroke-dasharray="14 10" opacity="0.7"/>`)).join(''));

  // ---------------------------------------------------------------- 0. o 4º selo (o selo racha em "selo")
  const scSelo = (t) => seloCartao(t, T.selo - 0.3, 4, 'O CAVALO AMARELO');

  // ---------------------------------------------------------------- 1. o cavalo amarelo na névoa
  // O cavalo amarelo anda devagar para a direita, saindo da névoa; a névoa da frente afina. A câmera aproxima devagar.
  function scCavalo(t) {
    const t0 = C[1], k = E.out(prog(t, t0, t0 + 1.2)), x = lerp(560, 820, E.inOut(prog(t, t0, C[2] + 0.4)));
    let s = nevoa(t, { y: 800 }) + faixas(t, 620, 0.8, 61, 1);
    s += amarelo({ x, y: 800, s: 1.0, t, galope: (t - t0) * 2.6 });
    s += faixas(t, 780, 0.95 - 0.35 * k, 62, 1.6) + escurece(0.55 * (1 - k), '#1A1C14');
    const z = lerp(1.05, 1.22, E.inOut(prog(t, t0, C[2]))) + empurra(t, t0, 0.04);
    return QC(olhar(s, x + 40, 500, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 2. close: o cavaleiro com nome, Morte
  // O cavaleiro de capuz, em silhueta, de perto. Em "Morte", o impacto: a câmera empurra, tudo treme e a névoa escurece.
  function scNome(t) {
    const t0 = C[2], im = E.out(prog(t, T.morte, T.morte + 0.5)), pv = pulso(t, T.morte, 0.6);
    let s = nevoa(t, { y: 1190, sx: 1240, sy: 300 }) + faixas(t, 760, 0.7, 63, 1);
    s += amarelo({ x: 840, y: 1190, s: 1.6, t, olhar: [lerp(0.6, 0.15, im), lerp(0, 0.15, im)], braco: [110, -180] });
    s += faixas(t, 1060, 0.85, 64, 1.4) + escurece(0.32 * im, '#0A0A08');
    const [sx, sy] = tremor(t, T.morte, 14, 0.6);
    const z = lerp(1.32, 1.44, prog(t, t0, C[3])) + 0.1 * im + empurra(t, T.morte, 0.07);
    return QC(olhar(s, 880, lerp(560, 530, im), z, sx, sy) + clarao(0.14 * pv, '#E8ECD8'), { vig: lerp(1.3, 1.6, im) });
  }

  // ---------------------------------------------------------------- 3. o Hades vinha logo atrás
  // Plano aberto: o cavaleiro anda para a direita; atrás dele (à esquerda) cresce uma massa de sombra com formas vagas,
  // que o segue. A câmera recua.
  function scHades(t) {
    const t0 = C[3], x = lerp(1060, 1230, prog(t, t0, C[4])), k = E.out(prog(t, t0 - 0.05, t0 + 1.0)) * (0.8 + 0.2 * E.inOut(prog(t, T.mundo, T.mundo + 1.2)));
    let s = nevoa(t, { y: 800, sx: 1500, sy: 300 }) + faixas(t, 600, 0.7, 65, 1);
    s += sombraHades(t, x - 560 - 60 * prog(t, T.vinha, C[4]), 560, k);
    s += amarelo({ x, y: 800, s: 0.78, t, galope: (t - t0) * 2.6 });
    s += faixas(t, 790, 0.8, 66, 1.4);
    const z = lerp(1.3, 1.0, E.inOut(prog(t, t0, C[4]))) + empurra(t, t0, 0.04), cx = lerp(1050, 900, E.inOut(prog(t, t0, C[4])));
    return QC(olhar(s, cx, 520, z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 4. um quarto da terra
  // A terra vista de cima, no escuro; em "quarto", um quarto dela escurece (o setor varre de cima para a direita).
  // A câmera aproxima, até o quarto escuro.
  function scTerra(t) {
    const t0 = C[4], q = E.inOut(prog(t, T.quarto - 0.05, T.quarto + 0.55)), a = E.inOut(prog(t, T.quarto, C[5]));
    let s = ceuApoc(t, { cor: '#3A4A3A', estrelas: 0.8, seed: 66 });
    s += terra(t, 960, 470, 330, q);
    const z = lerp(0.95, 1.12, prog(t, t0, T.quarto)) + 0.28 * a + empurra(t, T.quarto, 0.04);
    return QC(olhar(s, lerp(960, 1080, a), lerp(500, 380, a), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 5 e 6. espada, fome, pragas, animais selvagens
  // De perto, o quarto escuro da terra; cada ícone aparece na sua palavra, e a câmera vai até ele.
  const IC = { espada: [900, 330], fome: [1140, 370], peste: [880, 570], fera: [1130, 610] };
  const IC_T = () => ({ espada: T.espada, fome: T.fome, peste: T.pragas, fera: T.animais });
  function quadroIcones(t, extra = 0) {
    let s = ceuApoc(t, { cor: '#3A4A3A', estrelas: 0.8, seed: 67 }) + terra(t, 720, 720, 560, 1, 1 - 0.75 * extra);
    const tt = IC_T();
    for (const tipo of ['espada', 'fome', 'peste', 'fera']) {
      const k = pop(t, tt[tipo]), gl = pulso(t, tt[tipo], 0.6);
      s += brilho(IC[tipo][0], IC[tipo][1], 190, 0.35 * gl, 'jzGlowW') + icone(tipo, IC[tipo][0], IC[tipo][1], k, t);
    }
    return s;
  }
  function scIcones1(t) {
    const t0 = C[5];
    const cx = kf(t, [[t0, 1000], [T.espada, 930, EZ.snap], [T.fome, 1110, EZ.snap]]), cy = kf(t, [[t0, 470], [T.espada, 380, EZ.snap], [T.fome, 400, EZ.snap]]);
    const z = kf(t, [[t0, 1.15], [T.espada, 1.45, EZ.snap]]) + empurra(t, T.espada, 0.04) + empurra(t, T.fome, 0.04);
    return QC(olhar(quadroIcones(t), cx, cy, z), { vig: 1.2 });
  }
  function scIcones2(t) {
    const t0 = C[6];
    const cx = kf(t, [[t0, 900], [T.animais, 1110, EZ.snap], [T.animais + 0.5, 1110], [C[7], 1010]]), cy = kf(t, [[t0, 540], [T.animais, 580, EZ.snap], [T.animais + 0.5, 580], [C[7], 470]]);
    const z = kf(t, [[t0, 1.5], [T.animais + 0.5, 1.5], [C[7], 1.15]]) + empurra(t, t0, 0.04) + empurra(t, T.animais, 0.04);
    return QC(olhar(quadroIcones(t), cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 7. "E essa lista também não é nova."
  // Os quatro ícones saem de cima da terra e se juntam numa linha; a terra apaga; a câmera recua.
  function scLista(t) {
    const t0 = C[7], m = E.inOut(prog(t, t0 + 0.05, t0 + 1.0));
    let s = ceuApoc(t, { cor: '#3A4A3A', estrelas: 0.8, seed: 67 }) + terra(t, 720, 720, 560, 1, 1 - 0.75 * m);
    ['espada', 'fome', 'peste', 'fera'].forEach((tipo, i) => {
      const x = lerp(IC[tipo][0], 960 + (i - 1.5) * 230, m), y = lerp(IC[tipo][1], 480, m) + Math.sin(PI * m) * [-40, -90, 90, 40][i];
      s += icone(tipo, x, y, 1, t, 1 + 0.08 * pulso(t, T.nova, 0.4));
    });
    const z = lerp(1.15, 0.95, E.inOut(prog(t, t0, C[8]))), cx = lerp(1010, 960, m), cy = lerp(470, 500, m);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 8. o livro de Ezequiel
  // O rolo abre; em "Ezequiel" o nome e a referência são escritos à mão; em "Deus" a luz desce sobre o rolo;
  // em "quatro" aparecem quatro lugares vazios. A câmera aproxima devagar.
  function fundoRolo(t, luz) {
    let s = _fundoCartao(t, t - C[8], 77);
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen">${raiosLuz(t, 960, -120, 0.75 * luz, 0.6, 7, 900)}${brilho(960, 420, 620, 0.35 * luz, 'jzGlowW')}</g>`;
    return s;
  }
  function scRolo(t) {
    const t0 = C[8], ab = prog(t, t0, t0 + 0.5), luz = E.out(prog(t, T.deus - 0.05, T.deus + 0.6));
    let s = fundoRolo(t, luz) + roloGrande(ab);
    s += escrito(L_TIT[0], L_TIT[1], L_TIT[2], E.inOut(prog(t, T.ezequiel, T.ezequiel + 0.9)), L_TIT[3], L_TIT[4]);
    s += vagas(t, 1);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[9]))) + empurra(t, T.deus, 0.04);
    return QC(olhar(s, 960, lerp(480, 470, prog(t, t0, C[9])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 9. "meus quatro terríveis juízos"
  // De perto, a linha escrita à mão; a câmera acompanha a escrita; em "terríveis" o trovão e um tremor.
  function scMeus(t) {
    const t0 = C[9], w = E.inOut(prog(t, T.meus - 0.1, T.juizos + 0.45));
    let s = fundoRolo(t, 1) + roloGrande(1);
    s += escrito(L_TIT[0], L_TIT[1], L_TIT[2], 1, L_TIT[3], L_TIT[4]);
    s += escrito(L_JUI[0], L_JUI[1], L_JUI[2], w, L_JUI[3], L_JUI[4]);
    s += vagas(t, 1);
    const [sx, sy] = tremor(t, T.terriveis, 8, 0.5);
    const back = E.inOut(prog(t, T.juizos + 0.3, C[10]));
    const cx = lerp(lerp(900, 1020, w), 960, back), z = lerp(1.45, 1.3, back) + empurra(t, T.terriveis, 0.05);
    return QC(olhar(s, cx, lerp(470, 500, back), z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 10 e 11. a espada, a fome, os animais selvagens e a peste
  // O rolo inteiro; cada ícone entra no seu lugar na ordem da fala de Ezequiel. A câmera vai de um ao outro e, no fim, recua.
  function quadroEz(t) {
    let s = fundoRolo(t, 1) + roloGrande(1);
    s += escrito(L_TIT[0], L_TIT[1], L_TIT[2], 1, L_TIT[3], L_TIT[4]) + escrito(L_JUI[0], L_JUI[1], L_JUI[2], 1, L_JUI[3], L_JUI[4]);
    s += vagas(t, 1);
    const tw = [T.espada4, T.fome4, T.animais4, T.peste];
    EZ_ORD.forEach((tipo, i) => { s += brilho(EZ_X(i), EZ_Y, 170, 0.3 * pulso(t, tw[i], 0.6), 'jzGlowW') + icone(tipo, EZ_X(i), EZ_Y, pop(t, tw[i]), t, 0.9); });
    return s;
  }
  function scEz1(t) {
    const t0 = C[10];
    const cx = kf(t, [[t0, 900], [T.fome4, 940, EZ.snap]]), z = lerp(1.45, 1.4, prog(t, t0, C[11])) + empurra(t, T.fome4, 0.04);
    return QC(olhar(quadroEz(t), cx, 520, z), { vig: 1.2 });
  }
  function scEz2(t) {
    const t0 = C[11], back = E.inOut(prog(t, T.peste + 0.35, C[12]));
    const cx0 = kf(t, [[t0, 990], [T.peste, 1020, EZ.snap]]);
    const z = lerp(1.4, 1.0, back) + empurra(t, t0, 0.04) + empurra(t, T.peste, 0.04);
    return QC(olhar(quadroEz(t), lerp(cx0, 960, back), lerp(520, 490, back), z), { vig: 1.2 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:7']], cut: true },
    { a: C[1], b: C[2], f: scCavalo, ref: null, cut: true },
    { a: C[2], b: C[3], f: scNome, ref: [[seg(L(1)), 'Apocalipse 6:8']], cut: true },
    { a: C[3], b: C[4], f: scHades, ref: null, cut: true },
    { a: C[4], b: C[5], f: scTerra, ref: null, cut: true },
    { a: C[5], b: C[6], f: scIcones1, ref: null, cut: true },
    { a: C[6], b: C[7], f: scIcones2, ref: null, cut: true },
    { a: C[7], b: C[8], f: scLista, ref: null, cut: true },
    { a: C[8], b: C[9], f: scRolo, ref: [[seg(L(4)), 'Ezequiel 14:21']], cut: true },
    { a: C[9], b: C[10], f: scMeus, ref: null, cut: true },
    { a: C[10], b: C[11], f: scEz1, ref: null, cut: true },
    { a: C[11], b: C[12], f: scEz2, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha
    [T.selo, 'vidro', 0.4], [T.selo, 'tambor', 0.45],
    // 1. o cavalo na névoa (o vento corre até o Hades)
    [C[1] - 0.1, 'whoosh2', 0.3], [C[1], 'vento_a', 0.25, C[4] - C[1]], [C[1] + 0.1, 'passos_terra', 0.25, C[2] - C[1]], [C[1] + 0.8, 'bufo_a', 0.3],
    // 2. Morte
    [C[2] - 0.08, 'whoosh2', 0.25], [T.morte, 'tambor', 0.5], [T.morte, 'sino_grave', 0.45],
    // 3. o Hades
    [T.hades - 0.35, 'sugada', 0.4],
    // 4. um quarto da terra
    [C[4] - 0.1, 'whoosh2', 0.3], [T.quarto, 'slam', 0.3],
    // 5 e 6. os ícones
    [C[5] - 0.08, 'whoosh2', 0.25], [T.espada, 'espada', 0.35], [T.fome, 'pano', 0.3], [T.pragas, 'sugada', 0.25], [T.animais, 'rosnado', 0.35],
    // 7. a lista
    [C[7], 'whoosh2', 0.3],
    // 8 e 9. o rolo de Ezequiel
    [C[8], 'pergaminho', 0.4], [T.ezequiel, 'escrita', 0.3], [T.deus, 'ceu_abre', 0.3], [T.meus, 'escrita', 0.3], [T.terriveis, 'trovao', 0.3],
    // 10 e 11. os quatro juízos
    [T.espada4, 'espada', 0.3], [T.fome4, 'pano', 0.25], [T.animais4, 'rosnado', 0.3], [T.peste, 'sugada', 0.25],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 7
// Bloco 7: a volta nos quatro (parte 7 do roteiro, Ap 6:2-8 recapitulado), de LIMITES[6] a LIMITES[7].
// Os quatro cavaleiros parados lado a lado no horizonte escuro; a câmera passa de um para outro e em cada "dada" o
// objeto desce da luz (a coroa no branco, a espada no vermelho, a luz no amarelo com a sombra do Hades atrás); os quatro
// com o que receberam; parados e inquietos até o "Venha!"; o limite (a linha de luz, os jarros intocados, um quarto da
// terra); guerra, fome e morte passam pelo livro sem tocar nele; o Cordeiro diante do livro.
const BLOCO_7 = (() => {
  const L = (j) => PARTS[6] + j;
  const T = {
    quatro: pw(L(0), 'quatro'),
    dada1: pw(L(1), 'dada'), coroa: pw(L(1), 'coroa'), dada2: pwn(L(1), 'dada', 2), espada: pw(L(1), 'espada'),
    hades: pw(L(1), 'hades'), dado: pw(L(1), 'dado'), poder: pw(L(1), 'poder'),
    nenhum: pw(L(2), 'nenhum'), nada: pw(L(2), 'nada'), sozinho: pw(L(2), 'sozinho'),
    sai: pw(L(3), 'sai'), venha: pw(L(3), 'venha'),
    limite: pw(L(4), 'limite'), azeite: pw(L(4), 'azeite'), vinho: pw(L(4), 'vinho'), intocados: pw(L(4), 'intocados'),
    morte4: pw(L(4), 'morte'), quarto: pw(L(4), 'quarto'), nao: pw(L(4), 'não'), inteira: pw(L(4), 'inteira'),
    guerra: pw(L(5), 'guerra'), fome: pw(L(5), 'fome'), morte: pw(L(5), 'morte'), selo: pw(L(5), 'selo'), rompe5: pw(L(5), 'rompe'),
    rompe: pw(L(6), 'rompe'), cordeiro: pw(L(6), 'cordeiro'), morto: pw(L(6), 'morto'),
  };
  const C = [LIMITES[6], at(L(1)), pwn(L(1), 'ao', 2), pwn(L(1), 'ao', 3), at(L(2)), at(L(3)), at(L(4)), pw(L(4), 'o'), pw(L(4), 'a'),
    at(L(5)), pw(L(5), 'mas'), at(L(6)), LIMITES[7]];

  // ---------------------------------------------------------------- a fila dos quatro no horizonte
  const X = [330, 750, 1170, 1590], Y = 790, S = 0.62, COR = ['branco', 'vermelho', 'preto', 'amarelo'];
  const ITEM = ['arco', null, 'balanca', null];
  // onde fica a cabeça (para a coroa) e a mão do item (para a espada), no mundo, do cavaleiro i parado
  const cabeca = (i) => [X[i] + 6 * S, Y - 462 * S];
  const maoEsp = (i) => [X[i] + 71 * S, Y - 459 * S];
  function horizonte(t, o = {}) {
    let s = ceuApoc(t, { cor: o.cor || '#4A2A62', nevoa: 0.55, seed: 77, luz: o.luz });
    s += `<path d="M -700 ${Y - 26} C 200 ${Y - 52} 1500 ${Y - 48} 2600 ${Y - 22} L 2600 1600 L -700 1600 Z" fill="#120E18"/>`;
    s += `<path d="M -700 ${Y - 26} C 200 ${Y - 52} 1500 ${Y - 48} 2600 ${Y - 22}" fill="none" stroke="#6A5A8A" stroke-width="4" opacity="0.5"/>`;
    s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="${Y - 40}" rx="1500" ry="90" fill="url(#qcTrono)" opacity="0.18"/></g>`;
    return s;
  }
  // feixe de luz que desce do alto até (x, y)
  const feixe = (x, y, w, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen"><path d="M ${f1(x - w * 0.25)} -700 L ${f1(x + w * 0.25)} -700 L ${f1(x + w)} ${f1(y)} L ${f1(x - w)} ${f1(y)} Z" fill="url(#njRaio)" opacity="${r3(op)}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(w * 1.6)}" fill="url(#qcTrono)" opacity="${r3(0.55 * op)}"/></g>` : '');
  // a sombra do Hades: uma névoa escura, alta, atrás do cavaleiro (o texto não descreve o Hades)
  function hades(x, y, s, t, op) {
    if (op < 0.01) return '';
    let g = `<g filter="url(#qcBlur)"><ellipse cx="0" cy="-260" rx="230" ry="330" fill="#6A5A8E" opacity="0.32"/></g><g filter="url(#qcBlur)">`;
    for (let i = 0; i < 7; i++) {
      const ph = (t * 0.25 + i / 7) % 1, wx = Math.sin(t * 1.1 + i * 2.1) * 40, yy = -60 - i * 70 - ph * 40;
      g += `<ellipse cx="${f1(wx + (i % 2 ? 30 : -30))}" cy="${f1(yy)}" rx="${f1(120 - i * 9)}" ry="${f1(90 + (i % 3) * 20)}" fill="#05030A" opacity="${r3(0.55 - i * 0.03)}"/>`;
    }
    g += '</g>';
    // o vulto de capuz, sem rosto, bem apagado
    g += `<path d="M -70 -430 C -84 -540 70 -560 74 -450 C 80 -380 60 -330 90 -200 C 40 -170 -40 -170 -96 -200 C -66 -330 -76 -380 -70 -430 Z" fill="#07040C" opacity="0.55" filter="url(#njBlur)"/>`;
    return OP(op, G(x, y, s, g));
  }
  // um cavaleiro da fila; o: item, braco, coroa (desenhada à parte), galope, dx, nod
  function cav(i, t, o = {}) {
    return cavaleiro({ x: X[i] + (o.dx || 0), y: Y, s: S, t: t + i * 0.7, cor: COR[i], item: o.item === undefined ? ITEM[i] : o.item, braco: o.braco,
      galope: o.galope, nod: o.nod || 0, sil: 0.12 });
  }
  // ponto p do boneco do cavaleiro (coordenadas do fig) no mundo, para cavaleiro em (x, y, s), parado ou a galope (ph)
  function ptCav(x, y, s, p, ph = null) {
    const run = ph != null, bob = run ? Math.sin(ph * 2) * 7 : 0, inc = run ? (8 * PI) / 180 : 0;
    const qx = p[0] * 0.54, qy = p[1] * 0.54 + 150, c = Math.cos(inc), sn = Math.sin(inc);
    const rx = qx * c - qy * sn, ry = qx * sn + qy * c - 150;
    return [x + s * (6 + rx), y + s * (-286 + 81 + bob + ry), run ? 8 : 0];
  }
  // a espada do vermelho, desenhada por cima da silhueta (para ler como aço): na mão em [120, -470]
  const espadaNa = (x, y, s, ph = null, op = 1) => { const [wx, wy, rot] = ptCav(x, y, s, [120, -470], ph); return OP(op, G(wx, wy, 0.8 * s, espada(-80)(0, 0, 0), rot)); };
  const coroaNa = (i, dx = 0, dy = 0, k = 1) => coroinha(cabeca(i)[0] + dx, cabeca(i)[1] + dy, 0.95 * k);
  const espadaLivre = (x, y, op = 1) => OP(op, G(x, y, 0.8 * S, espada(-80)(0, 0, 0)));
  // a fila inteira, já com o que cada um recebeu (para j2 e j3)
  function fila(t, o = {}) {
    let s = '';
    const gal = o.galope, dx = o.dx || [0, 0, 0, 0];
    s += hades(X[3] - 250, Y, 0.75, t, 0.85);
    for (let i = 0; i < 4; i++) {
      const ph = gal == null ? null : gal + i * 0.9;
      s += cav(i, t, { braco: i === 1 ? [120, -470] : undefined, galope: ph, dx: dx[i], nod: o.nod ? o.nod(i) : 0 });
      if (i === 1) s += espadaNa(X[1] + dx[1], Y, S, ph);
      if (i === 0) { const [cx, cy, rot] = ptCav(X[0] + dx[0], Y, S, [0, -476], ph); s += G(cx, cy, 1, coroinha(0, 0, 0.95), rot); }
      if (i === 3) s += brilho(X[3] + dx[3] + 20, Y - 300 * S, 130, 0.35, 'jzGlowW');
    }
    return s;
  }

  // ---------------------------------------------------------------- j0. "Agora volta comigo nos quatro."
  // Os quatro parados lado a lado, de perfil, no horizonte; a câmera começa perto do branco e recua até mostrar os quatro.
  function scQuatro(t) {
    const t0 = C[0], k = E.inOut(prog(t, t0, T.quatro + 0.3));
    let s = horizonte(t);
    s += hades(X[3] - 250, Y, 0.75, t, 0.6);
    for (let i = 0; i < 4; i++) s += cav(i, t, { item: ITEM[i] });
    s += vento(t, { n: 5, op: 0.12, y0: 300, y1: 760, ang: -3, sp: 700, cor: '#C8C0E0', seed: 31 });
    const z = lerp(1.75, 1.0, k) - 0.02 * prog(t, T.quatro, C[1]), cx = lerp(X[0] + 120, 960, k), cy = lerp(Y - 150, 560, k);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j1. "Ao primeiro, foi dada uma coroa."
  // Câmera no branco; em "dada" a luz abre em cima dele e a coroa desce até a cabeça.
  function scCoroa(t) {
    const t0 = C[1], luz = E.out(prog(t, T.dada1 - 0.3, T.dada1 + 0.2)), desce = E.inOut(prog(t, T.dada1, T.coroa + 0.25));
    const [hx, hy] = cabeca(0);
    let s = horizonte(t, { luz: [hx, -260, 700, 0.7 * luz] });
    s += feixe(hx, hy, 120, 0.8 * luz);
    for (let i = 0; i < 3; i++) s += cav(i, t);
    s += coroinha(hx, lerp(hy - 560, hy, desce), 0.95 * (1 + 0.15 * (1 - desce)));
    const bate = pulso(t, T.coroa + 0.25, 0.5);
    s += brilho(hx, hy - 20, 160, 0.6 * bate, 'jzGlowW');
    const z = lerp(1.55, 1.9, E.inOut(prog(t, t0, C[2]))) + empurra(t, T.coroa + 0.2, 0.05);
    return QC(olhar(s, lerp(X[0] + 160, X[0] + 60, prog(t, t0, C[2])), lerp(Y - 150, Y - 170, desce), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j1. "Ao segundo, foi dada uma espada."
  // A câmera corre para o vermelho; em "dada" a espada desce da luz e ele ergue a mão para recebê-la.
  function scEspada(t) {
    const t0 = C[2], chega = T.espada + 0.2, desce = E.inOut(prog(t, T.dada2, chega)), luz = E.out(prog(t, T.dada2 - 0.3, T.dada2 + 0.2));
    const [mx, my] = maoEsp(1);
    let s = horizonte(t, { luz: [mx, -260, 700, 0.7 * luz], cor: '#5A2A44' });
    s += feixe(mx, my, 110, 0.8 * luz * (1 - 0.5 * prog(t, chega, chega + 0.6)));
    s += cav(0, t) + coroaNa(0);
    const ok = t >= chega;
    const braco = kf2(t, [[t0, [90, -230]], [chega - 0.45, [90, -230]], [chega, [120, -470], EZ.snap]]);
    s += cav(1, t, { braco: ok ? [120, -470] : braco });
    s += ok ? espadaNa(X[1], Y, S) : espadaLivre(mx, lerp(my - 620, my, desce));
    s += cav(2, t) + cav(3, t);
    const bate = pulso(t, chega, 0.45);
    s += brilho(mx + 20, my - 40, 150, 0.6 * bate, 'jzGlowW');
    const pan = E.out(prog(t, t0, t0 + 0.4));
    const z = 1.8 + 0.08 * E.inOut(prog(t, t0 + 0.4, C[3])) + empurra(t, chega, 0.05);
    const [sx, sy] = tremor(t, chega, 5, 0.3);
    return QC(olhar(s, lerp(X[0] + 60, X[1] + 60, pan), Y - 160, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j1. "Ao quarto, e ao Hades que vinha atrás, foi dado poder."
  // A câmera passa pelo preto e para no amarelo; em "Hades" a sombra cresce atrás dele; em "dado" a luz desce sobre ele.
  function scPoder(t) {
    const t0 = C[3], hd = E.inOut(prog(t, T.hades - 0.2, T.hades + 0.6)), luz = E.out(prog(t, T.dado - 0.2, T.poder + 0.2));
    const [hx, hy] = cabeca(3);
    let s = horizonte(t, { luz: [hx, -260, 800, 0.8 * luz], cor: '#4A4A2A' });
    s += feixe(hx + 20, Y - 120, 220, 0.85 * luz);
    s += hades(X[3] - 250, Y, 0.75 * lerp(0.7, 1, hd), t, hd);
    s += cav(0, t) + coroaNa(0) + cav(1, t, { braco: [120, -470] }) + espadaNa(X[1], Y, S) + cav(2, t) + cav(3, t);
    s += brilho(hx + 20, hy + 60, 260, 0.5 * luz * (0.85 + 0.15 * Math.sin(t * 5)), 'jzGlowW');
    const pan = E.inOut(prog(t, t0, T.hades + 0.2));
    const cx = lerp(X[1] + 60, X[3] - 60, pan), z = lerp(1.6, 1.45, pan) - lerp(0, 0.12, E.inOut(prog(t, T.dado - 0.3, C[4]))) + empurra(t, T.dado, 0.05);
    const [sx, sy] = tremor(t, T.dado, 6, 0.4);
    return QC(olhar(s, cx, Y - 185, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j2. "Nenhum deles pega nada sozinho."
  // Plano largo dos quatro com o que receberam; um fio de luz liga cada coisa ao alto: veio de cima. Câmera quase parada.
  function scNenhum(t) {
    const t0 = C[4], fio = E.out(prog(t, T.nada - 0.2, T.nada + 0.4));
    let s = horizonte(t, { luz: [960, -400, 1100, 0.35] });
    const alvo = [cabeca(0), maoEsp(1), [X[2] + 92 * S, Y - 300 * S], [X[3] + 20, Y - 300 * S]];
    alvo.forEach(([x, y], i) => { s += feixe(x, y - 20, 50, (0.35 + 0.2 * Math.sin(t * 2 + i)) * fio); });
    s += fila(t);
    const z = lerp(1.12, 1.03, E.inOut(prog(t, t0, C[5]))), cy = lerp(560, 540, prog(t, t0, C[5]));
    return QC(olhar(s, 960, cy, z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- j3. "Nenhum sai antes de ouvir 'Venha!'."
  // Os cavalos parados, inquietos (a cabeça sobe e desce); só no "Venha!" o trovão e eles saem a galope.
  function scVenha(t) {
    const t0 = C[5], tv = T.venha, sai = t >= tv;
    const nod = (i) => (sai ? 0 : (Math.sin(t * 4.5 + i * 1.9) > 0.6 ? -8 : 0) * Math.abs(Math.sin(t * 9 + i)));
    const corre = Math.max(0, t - tv), dx = [0, 1, 2, 3].map((i) => 900 * corre * corre * (1.1 + 0.15 * i) + 260 * corre);
    let s = horizonte(t, { luz: [960, -300, 900, 0.3 + 0.6 * pulso(t, tv, 0.6)] });
    s += fila(t, { galope: sai ? corre * 11 : null, dx, nod });
    s += clarao(0.55 * pulso(t, tv - 0.02, 0.35), '#E8E4FF');
    const [sx, sy] = tremor(t, tv, 14, 0.5);
    const z = lerp(1.15, 1.25, E.inOut(prog(t, t0, tv))) - 0.12 * E.out(prog(t, tv, C[6]));
    return QC(olhar(s, lerp(900, 1000, prog(t, t0, C[6])), 560, z, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- j4. "E todos têm limite."
  // Os quatro parados; em "limite" uma linha de luz risca o chão na frente deles, de ponta a ponta.
  function scLimite(t) {
    const t0 = C[6], k = E.inOut(prog(t, T.limite - 0.15, T.limite + 0.45));
    let s = horizonte(t, { luz: [960, -300, 900, 0.3] });
    s += fila(t);
    const xa = -200, xb = lerp(xa, 2200, k), yl = Y + 40;
    if (k > 0.01) s += `<g style="mix-blend-mode:screen"><path d="M ${xa} ${yl} L ${f1(xb)} ${yl}" stroke="#FFE08A" stroke-width="10" stroke-linecap="round" opacity="0.95"/><path d="M ${xa} ${yl} L ${f1(xb)} ${yl}" stroke="#FFF6DC" stroke-width="40" opacity="0.25" filter="url(#njBlur)"/>${brilho(xb, yl, 120, 0.8 * (1 - prog(t, T.limite + 0.4, T.limite + 0.7)), 'jzGlowW')}</g>`;
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[7]))) + empurra(t, T.limite + 0.3, 0.04);
    return QC(olhar(s, 960, lerp(560, 600, prog(t, t0, C[7])), z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- j4. "O azeite e o vinho ficam intocados."
  // Os dois jarros de barro (o azeite dourado, o vinho roxo), parados na luz; ninguém encosta. Câmera desce de um para o
  // outro e aproxima em "intocados".
  function jarro(x, y, s, liq, t) {
    let g = `<ellipse cx="0" cy="6" rx="120" ry="18" fill="#000" opacity="0.35"/>`;
    g += `<path d="M -54 -300 L 54 -300 L 46 -250 C 130 -220 140 -80 90 -20 C 60 10 -60 10 -90 -20 C -140 -80 -130 -220 -46 -250 Z" fill="#B2643A" ${stk(7)}/>`;
    g += `<path d="M -110 -150 C -60 -130 60 -130 110 -150" fill="none" stroke="#7A3E22" stroke-width="8" opacity="0.6"/><path d="M -100 -100 C -50 -84 50 -84 100 -100" fill="none" stroke="#7A3E22" stroke-width="6" opacity="0.45"/>`;
    g += `<path d="M -70 -220 C -100 -170 -100 -110 -80 -60" fill="none" stroke="#E8A070" stroke-width="10" stroke-linecap="round" opacity="0.5"/>`;
    g += `<ellipse cx="0" cy="-300" rx="58" ry="16" fill="${liq}" ${stk(6)}/><ellipse cx="${f1(-14 + Math.sin(t * 2) * 4)}" cy="-304" rx="18" ry="5" fill="#FFFFFF" opacity="0.45"/>`;
    return G(x, y, s, g);
  }
  function scJarros(t) {
    const t0 = C[7], k = E.inOut(prog(t, T.vinho - 0.3, T.vinho + 0.3));
    let s = ceuApoc(t, { cor: '#5A3A2A', nevoa: 0.4, seed: 12, estrelas: 0.5 });
    s += `<path d="M -700 700 L 2600 700 L 2600 1600 L -700 1600 Z" fill="#2A2026"/><path d="M -700 700 L 2600 700" stroke="#5A4A50" stroke-width="5"/>`;
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="460" r="620" fill="url(#qcTrono)" opacity="0.35"/></g>`;
    s += feixe(760, 690, 170, 0.45) + feixe(1170, 690, 170, 0.45 * (0.4 + 0.6 * k));
    s += jarro(760, 720, 1.05, '#D9A93A', t) + jarro(1170, 720, 1.05, '#5A1E3E', t);
    const bate = pulso(t, T.intocados, 0.6);
    s += brilho(760, 400, 220, 0.4 * bate, 'jzGlowW') + brilho(1170, 400, 220, 0.4 * bate, 'jzGlowW');
    const cx = lerp(760, 1170, k) * 0.7 + 965 * 0.3, z = lerp(1.35, 1.25, k) + 0.12 * E.inOut(prog(t, T.intocados - 0.2, C[8])) + empurra(t, T.intocados, 0.04);
    return QC(olhar(s, lerp(cx, 965, prog(t, T.intocados - 0.2, T.intocados + 0.5)), 525, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j4. "A Morte recebe um quarto da terra, não a terra inteira."
  // O disco da terra visto de cima; em "quarto" a sombra varre só um quarto; em "não a terra inteira" os outros três
  // quartos ficam claros e a câmera afasta.
  function scQuarto(t) {
    const t0 = C[8], cx = 960, cy = 420, R = 270;
    const varre = E.inOut(prog(t, T.quarto - 0.2, T.quarto + 0.5)), claro = E.out(prog(t, T.nao - 0.1, T.inteira + 0.3));
    let s = ceuApoc(t, { cor: '#2A3A6A', nevoa: 0.45, seed: 41 });
    s += `<g style="mix-blend-mode:screen"><circle cx="${cx}" cy="${cy}" r="${R * 1.9}" fill="url(#jzGlowW)" opacity="${r3(0.18 + 0.3 * claro)}"/></g>`;
    const cl = 'qc7terraClip';
    s += `<clipPath id="${cl}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>`;
    let terra = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#3A74A8"/>`;
    const r = rng(9);
    [[-150, -110, 120], [90, -150, 100], [140, 60, 130], [-120, 120, 110], [0, 10, 80], [-220, 10, 60], [230, -40, 60]].forEach(([dx, dy, rr], i) => {
      const pts = Array.from({ length: 9 }, (_, j) => { const a = (j / 9) * 2 * PI, q = rr * (0.7 + r() * 0.5); return [cx + dx + Math.cos(a) * q, cy + dy + Math.sin(a) * q * 0.8]; });
      terra += `<path d="${curva(pts)}" fill="${i % 2 ? '#7A9A5A' : '#9AA866'}" ${stk(4)}/>`;
    });
    terra += `<circle cx="${cx - 90}" cy="${cy - 110}" r="${R * 0.9}" fill="#FFFFFF" opacity="0.08"/>`;
    // a sombra varre de 12 h até 3 h (um quarto)
    const a1 = -PI / 2 + (PI / 2) * varre, big = R - 3;
    if (varre > 0.01) terra += `<path d="M ${cx} ${cy} L ${cx} ${cy - big} A ${big} ${big} 0 0 1 ${f1(cx + Math.cos(a1) * big)} ${f1(cy + Math.sin(a1) * big)} Z" fill="#140A1E" opacity="0.66"/>` +
      `<path d="M ${cx} ${cy} L ${f1(cx + Math.cos(a1) * R)} ${f1(cy + Math.sin(a1) * R)}" stroke="#C9B45E" stroke-width="6" opacity="0.7"/>`;
    s += `<g clip-path="url(#${cl})">${terra}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" ${stk(8)}/>`;
    // a borda do quarto escuro, em luz, para o quarto ler como fatia do círculo
    if (varre > 0.01) s += `<path d="M ${cx} ${cy} L ${cx} ${cy - R} A ${R} ${R} 0 0 1 ${f1(cx + Math.cos(a1) * R)} ${f1(cy + Math.sin(a1) * R)} Z" fill="none" stroke="#C9B45E" stroke-width="7" stroke-linejoin="round" opacity="${r3(0.85 * Math.min(1, varre * 3))}"/>`;
    // os outros três quartos acendem
    if (claro > 0.01) s += `<g style="mix-blend-mode:screen" clip-path="url(#${cl})"><path d="M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 1 1 ${cx} ${cy - R} Z" fill="#FFF1C0" opacity="${r3(0.28 * claro)}"/></g>`;
    const z = lerp(1.2, 1.35, E.inOut(prog(t, t0, T.quarto + 0.4))) - 0.3 * E.inOut(prog(t, T.nao - 0.1, C[9]));
    const fx = lerp(cx + 60, cx, prog(t, T.nao, C[9])), fy = lerp(cy + 50, cy + 60, prog(t, T.nao, C[9]));
    return QC(olhar(s, fx, fy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j5. "Guerra, fome e morte aparecem nesse capítulo."
  // O livro selado no alto, na luz; embaixo, o vermelho, o preto e o amarelo passam a galope, um em cada palavra, e
  // nenhum toca no livro.
  function scPassam(t) {
    const t0 = C[9];
    let s = ceuApoc(t, { cor: '#3A2A5A', nevoa: 0.5, seed: 52, luz: [960, 260, 700, 0.55] });
    s += `<path d="M -700 ${Y} L 2600 ${Y} L 2600 1600 L -700 1600 Z" fill="#120E18"/><path d="M -700 ${Y} L 2600 ${Y}" stroke="#4A3A5A" stroke-width="4"/>`;
    s += livroSelado(960, 270, 0.95, t, { rompidos: 4, brilho: 0.5 });
    const passa = (tc, cor, i, item) => {
      const u = (t - tc + 0.6) / 3.0;
      if (u < -0.05 || u > 1.05) return '';
      const x = lerp(-450, 2400, u);
      const ph = t * 11 + i;
      return cavaleiro({ x, y: Y, s: 0.6, t, cor, item: item === 'espada' ? null : item, galope: ph, sil: 0.2, braco: item === 'espada' ? [120, -470] : undefined }) + (item === 'espada' ? espadaNa(x, Y, 0.6, ph) : '') + (cor === 'amarelo' ? hades(x - 220, Y, 0.72, t, 0.8) : '');
    };
    s += passa(T.guerra, 'vermelho', 0, 'espada') + passa(T.fome, 'preto', 1, 'balanca') + passa(T.morte, 'amarelo', 2, null);
    s += ciscos(t, -200, 600, 2300, 260, 14, 33, '#8A7A9A');
    const z = lerp(1.0, 1.06, E.inOut(prog(t, t0, C[10])));
    return QC(olhar(s, 960, 525, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j5. "Mas nenhuma delas rompe um selo."
  // De perto, o livro: os três selos que faltam continuam inteiros; em "selo" eles pulsam com a luz e a câmera aproxima.
  function scSelosInteiros(t) {
    const t0 = C[10], ac = pulso(t, T.selo, 0.7);
    let s = ceuApoc(t, { cor: '#3A2A5A', nevoa: 0.5, seed: 52, luz: [960, 470, 800, 0.5] });
    s += livroSelado(960, 470, 1.5, t, { rompidos: 4, brilho: 0.35 + 0.4 * ac });
    for (let i = 4; i < 7; i++) s += brilho(960 + (-270 + i * 90) * 1.5, 470, 120, 0.25 + 0.45 * ac, 'jzGlowW');
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[11]))) + empurra(t, T.selo, 0.05), cx = lerp(960, 960 + 180 * 1.5, E.inOut(prog(t, T.rompe5 - 0.3, T.selo + 0.3)));
    return QC(olhar(s, cx, 470, z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- j6. "Quem rompe é o Cordeiro que foi morto."
  // O Cordeiro de pé diante do livro, na luz; em "rompe" um selo racha e abre; em "morto" a luz bate e mostra a marca.
  function scCordeiro(t) {
    const t0 = C[11], q = clamp(prog(t, T.rompe - 0.05, T.rompe + 0.8)), bate = pulso(t, T.morto, 0.8);
    let s = ceuApoc(t, { cor: '#4A3A6A', nevoa: 0.45, seed: 64, luz: [1180, 360, 800, 0.55 + 0.25 * bate] });
    s += `<path d="M -700 800 C 400 780 1500 780 2600 800 L 2600 1600 L -700 1600 Z" fill="#1A1424"/>`;
    s += livroSelado(1230, 420, 0.85, t, { rompidos: 3, quebra: [3, q], brilho: 0.4 + 0.4 * q });
    s += cordeiro(640, 800, 1.0, t, { luz: 0.6 + 0.4 * bate, marca: 1, olha: -0.3 });
    const z = lerp(1.05, 1.22, E.inOut(prog(t, t0, C[12]))) + empurra(t, T.rompe, 0.04);
    const cx = lerp(1000, 820, E.inOut(prog(t, T.cordeiro - 0.3, T.morto + 0.4)));
    return QC(olhar(s, cx, lerp(520, 560, prog(t, t0, C[12])), z), { vig: 1.2 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scQuatro, ref: [[seg(L(0)), 'Apocalipse 6']], cut: true },
    { a: C[1], b: C[2], f: scCoroa, ref: [[seg(L(1)), 'Apocalipse 6:2']], cut: true },
    { a: C[2], b: C[3], f: scEspada, ref: [[C[2] + 0.1, 'Apocalipse 6:4']], cut: true },
    { a: C[3], b: C[4], f: scPoder, ref: [[C[3] + 0.1, 'Apocalipse 6:8']], cut: true },
    { a: C[4], b: C[5], f: scNenhum, ref: null, cut: true },
    { a: C[5], b: C[6], f: scVenha, ref: null },
    { a: C[6], b: C[7], f: scLimite, ref: null, cut: true },
    { a: C[7], b: C[8], f: scJarros, ref: [[C[7] + 0.1, 'Apocalipse 6:6']], cut: true },
    { a: C[8], b: C[9], f: scQuarto, ref: [[C[8] + 0.1, 'Apocalipse 6:8']], cut: true },
    { a: C[9], b: C[10], f: scPassam, ref: null, cut: true },
    { a: C[10], b: C[11], f: scSelosInteiros, ref: null, cut: true },
    { a: C[11], b: C[12], f: scCordeiro, ref: [[seg(L(6)), 'Apocalipse 6:1']], cut: true },
  ];
  const som = [
    // j0: o horizonte, o vento e um bufo
    [C[0] - 0.1, 'whoosh2', 0.3], [C[0], 'vento_a', 0.22, C[4] - C[0]], [C[0] + 0.7, 'bufo_a', 0.3],
    // j1: a coroa, a espada, o Hades e a luz
    [T.dada1 - 0.2, 'ceu_abre', 0.32], [T.coroa + 0.25, 'tinido_a', 0.42],
    [C[2] - 0.05, 'whoosh2', 0.32], [T.dada2 - 0.2, 'ceu_abre', 0.3], [T.espada + 0.2, 'espada', 0.45],
    [C[3] - 0.05, 'whoosh2', 0.3], [T.hades - 0.1, 'sugada', 0.35], [T.dado - 0.1, 'riser', 0.3], [T.dado + 0.05, 'trovao', 0.3],
    // j2 e j3: parados, inquietos; o "Venha!" e o galope
    [C[4] - 0.05, 'whoosh2', 0.25], [T.sai - 0.2, 'bufo_a', 0.35], [T.sai + 0.6, 'passos_terra', 0.25],
    [T.venha, 'trovao', 0.52], [T.venha + 0.08, 'corrida', 0.45],
    // j4: a linha do limite, os jarros, a sombra num quarto da terra
    [T.limite + 0.05, 'toque', 0.4], [C[7] - 0.05, 'whoosh2', 0.28], [T.azeite, 'oleo', 0.3], [T.intocados, 'sino_grave', 0.3],
    [C[8] - 0.05, 'whoosh2', 0.3], [T.quarto - 0.15, 'sugada', 0.35], [T.inteira - 0.1, 'ceu_abre', 0.3],
    // j5: os três passam, o livro intacto
    [T.guerra - 0.3, 'corrida', 0.38], [T.morte - 0.1, 'relincho', 0.28], [C[10] - 0.05, 'whoosh2', 0.28], [T.selo, 'toque', 0.38],
    // j6: o Cordeiro: o selo racha; a marca
    [T.rompe + 0.05, 'vidro', 0.4], [T.morto, 'sino_grave', 0.42],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 8
// Bloco 8: a pausa rápida, com a chamada do app (parte 8 do roteiro), de LIMITES[7] a LIMITES[8].
// Mesmo desenho da pausa do Pedro e da Nova Jerusalém: a última cena do bloco 7 congela em sépia com o sinal de pausa; a
// pessoa de hoje, na sala, olha a Bíblia, coça a cabeça e tira o celular; o celular de perto, com o app montando o plano
// (sem teclado e sem dedo); o símbolo de link; de volta ao céu escuro, o livro com quatro selos rompidos e três inteiros:
// os três pulsam em "três"; em "último" o sétimo brilha e a câmera vai até ele.
const BLOCO_8 = (() => {
  const L = (j) => PARTS[7] + j;
  const T0 = LIMITES[7], T1 = LIMITES[8];
  const TAPP = pw(L(1), 'aplicativo') - 0.2;
  const T = {
    sabe: pw(L(1), 'sabe'), comecar: pw(L(1), 'começar'), plano: pw(L(1), 'plano'), link: pw(L(2), 'link'),
    tres: pw(L(3), 'três'), selos: pw(L(3), 'selos'), ultimo: pw(L(3), 'último'), estranho: pw(L(3), 'estranho'),
  };

  // ---------------------------------------------------------------- j0. "Mas antes, uma pausa rápida."
  // Sem o bloco 7 (revisão do bloco sozinho), congela o livro selado no céu escuro no lugar.
  function neutro(t) {
    return QC(olhar(ceuApoc(t, { luz: [960, 470, 700, 0.5] }) + livroSelado(960, 470, 1.1, t, { rompidos: 4, brilho: 0.4 }), 960, 500, 1.0), { vig: 1.2 });
  }
  function scPausa(t) {
    const congela = typeof BLOCO_7 === 'undefined' ? null : BLOCO_7.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    const z = 1 + 0.035 * E.inOut(prog(t, T0, at(L(1))));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- j1. "Se você quer ler a Bíblia todo dia..." e o app
  // Na sala, a pessoa olha a Bíblia fechada no sofá, coça a cabeça em "não sabe por onde começar" e tira o celular.
  function biblia(x, y, s) {
    return G(x, y, s, `<rect x="-90" y="-26" width="180" height="52" rx="8" fill="#5A2E2A" ${stk(6)}/><rect x="-80" y="-18" width="160" height="10" fill="#EFE6D2"/><path d="M -10 -24 L -10 26 M 10 -24 L 10 26" stroke="#C9A45A" stroke-width="5"/>`);
  }
  function scSofa(t) {
    const tc = T.comecar, ts = T.sabe, coca = E.inOut(prog(t, ts - 0.45, ts + 0.1)) * (1 - E.inOut(prog(t, tc - 0.3, tc + 0.1)));
    const tira = E.inOut(prog(t, tc + 0.05, tc + 0.55));
    let s = salaHoje(t) + biblia(1290, 652, 0.9);
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)];
    s += fig({ x: 1000, y: 880, s: 1.05, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: tira > 0.3 ? [lerp(0.6, 0.15, tira), lerp(0.4, 1, tira)] : [0.85, 0.55], lid: 0.2 * tira, curve: lerp(-0.25, 0.15, tira), brow: tira > 0.3 ? [[-0.2, 0.3], [-0.2, 0.3]] : [[0.4, 0.5], [-0.3, 0.2]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: tira > 0.05 ? (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) : null },
      armL: { to: coca < 0.5 ? L2([-70, -200], [-175, -330], coca * 2) : L2([-175, -330], [-112, -470], coca * 2 - 1), hand: 'mitt', front: true } }).tudo;
    return O_(cam(s, 1020, 560, 1.12 + 0.1 * prog(t, at(L(1)), TAPP)), { vig: 0.9 });
  }
  // o celular de perto: o app monta o plano; empurrão curto em "plano"
  function scTela(t) {
    const bate = pulso(t, T.plano, 0.5);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, TAPP + 0.1));
    return O_(cam(s, 960, 470, 1 + 0.05 * prog(t, TAPP, at(L(2))) + 0.03 * bate), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- j2. "O link tá na descrição."
  // O celular vai para a esquerda e o símbolo de link entra à direita, pulsando em "link".
  function scLink(t) {
    const t0 = at(L(2)), vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.2, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.6, t0 + 0.85));
    const bate = pulso(t, T.link, 0.4);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 640, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, TAPP + 0.1));
    if (lk > 0.01) s += brilho(1370, 470, 380, 0.55 * clamp(lk)) + G(1370, 470, lk * pulsa * (1 + 0.08 * bate), elos(clamp(lk * 2)));
    return O_(cam(s, 960, 520, 1.05 - 0.04 * E.out(prog(t, t0, at(L(3))))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- j3. "Agora faltam três selos. E o último é o mais estranho do livro."
  // De volta ao céu escuro: o livro com quatro selos rompidos e três inteiros. Em "três" os três inteiros pulsam um atrás
  // do outro; em "último" o sétimo acende (anel de luz) e a câmera vai até ele; em "estranho" um tremor leve.
  const BX = 960, BY = 470, BS = 1.55, sx_ = (i) => BX + (-270 + i * 90) * BS;
  function scFaltam(t) {
    const t0 = at(L(3));
    let s = ceuApoc(t, { cor: '#3A2A5A', nevoa: 0.55, seed: 88, luz: [BX, BY, 900, 0.45] });
    const ac = E.out(prog(t, T.ultimo - 0.1, T.ultimo + 0.3));
    s += livroSelado(BX, BY, BS, t, { rompidos: 4, brilho: 0.3, aceso: ac > 0.05 ? 6 : undefined });
    for (let i = 4; i < 7; i++) {
      const b = pulso(t, T.tres + (i - 4) * 0.14, 0.4);
      if (b > 0.01) s += brilho(sx_(i), BY, 130, 0.6 * b, 'jzGlowW');
    }
    if (ac > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(sx_(6), BY, 260, (0.45 + 0.15 * Math.sin(t * 6)) * ac, 'jzGlowW')}</g>`;
    const p = E.inOut(prog(t, T.ultimo - 0.2, T.ultimo + 0.7));
    const z = lerp(1.0, 1.9, p) + 0.04 * prog(t, t0, T.ultimo) + empurra(t, T.estranho, 0.05), cx = lerp(BX, sx_(6) - 40, p);
    const [tx, ty] = tremor(t, T.estranho + 0.02, 7, 0.35);
    return QC(olhar(s, cx, BY + 20, z, tx, ty), { vig: 1.35 });
  }

  const cenas = [
    { a: T0, b: at(L(1)), f: scPausa, ref: null, cut: true },
    { a: at(L(1)), b: TAPP, f: scSofa, ref: null, cut: true },
    { a: TAPP, b: at(L(2)), f: scTela, ref: null, cut: true },
    { a: at(L(2)), b: at(L(3)), f: scLink, ref: null },
    { a: at(L(3)), b: T1, f: scFaltam, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [at(L(1)) + 0.1, 'whoosh2', 0.25], [T.sabe - 0.3, 'pano', 0.3], [T.comecar + 0.1, 'pano', 0.35], [T.comecar + 0.5, 'toque', 0.4],
    [TAPP, 'whoosh2', 0.35], [TAPP + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [TAPP + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(L(2)) + 0.05, 'whoosh2', 0.3], [at(L(2)) + 0.25, 'toque', 0.45],
    [at(L(3)) + 0.05, 'whoosh2', 0.3], ...[4, 5, 6].map((i) => [T.tres + (i - 4) * 0.14, 'toque', 0.24]),
    [T.ultimo - 0.1, 'whoosh2', 0.35], [T.ultimo + 0.05, 'sino_grave', 0.4], [T.estranho, 'tambor', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 9
// Bloco 9: o quinto selo (parte 9 do roteiro, Ap 6:9-11), de LIMITES[8] a LIMITES[9].
// O cartão do 5º selo; o vazio (a névoa onde estaria um cavalo, e nada sai); o altar de ouro sobre um estrado e, debaixo
// dele, as almas, pálidas, na luz azulada, olhando para cima (sem ferida nenhuma); elas levantam os braços e a câmera
// sobe do grupo até a luz do trono; hoje, alguém sentado na beira da cama, de noite, de cabeça baixa; de volta ao altar,
// a luz calma desce sobre elas (sem gesto de bronca); as vestes ficam brancas uma a uma e elas se sentam para esperar;
// o altar de perto, com a luz.
const BLOCO_9 = (() => {
  const L = (j) => PARTS[8] + j;
  const T0 = LIMITES[8], T1 = LIMITES[9];
  const T = {
    cavalo: pw(L(0), 'cavalo'), nenhum: pw(L(0), 'nenhum'),
    debaixo: pw(L(1), 'debaixo'), altar: pw(L(1), 'altar'), almas: pw(L(1), 'almas'), mortos: pw(L(1), 'mortos'), deus: pw(L(1), 'deus'),
    clamam: pw(L(2), 'clamam'), ate: pw(L(2), 'até'), soberano: pw(L(2), 'soberano'), esperaras: pw(L(2), 'esperarás'),
    julgar: pw(L(2), 'julgar'), vingar: pw(L(2), 'vingar'),
    ate3: pw(L(3), 'até'), pergunta: pw(L(3), 'pergunta'), gente: pw(L(3), 'gente'),
    repreendido: pw(L(4), 'repreendido'),
    veste: pw(L(5), 'veste'), branca: pw(L(5), 'branca'), e5: pw(L(5), 'e'), esperar: pw(L(5), 'esperar'),
    guarda: pw(L(6), 'guarda'), quando6: pw(L(6), 'quando'),
  };
  const C = [T0, T.cavalo, at(L(1)), T.almas, at(L(2)), T.ate, T.esperaras, at(L(3)), at(L(4)), at(L(5)), T.e5, at(L(6)), T1];

  // ---------------------------------------------------------------- o lugar: o altar sobre o estrado, e debaixo dele
  const DY = 470, FL = 960; // topo do estrado (onde o altar assenta) e o chão
  function ceu(t, o = {}) {
    return ceuApoc(t, { cor: o.cor || '#3A4A7A', nevoa: 0.6, seed: 95, estrelas: 0.7, luz: o.luz || [960, 260, 820, 0.3] });
  }
  // o estrado de pedra dourada com o vão embaixo (onde estão as almas); a luz azulada lá dentro
  function estrado(t, azul = 1) {
    let s = `<rect x="470" y="${DY + 40}" width="980" height="${FL - DY}" fill="#161A2E"/>`;
    s += `<path d="M -700 ${FL - 120} L 2600 ${FL - 120} L 2600 1700 L -700 1700 Z" fill="#1E2034"/><path d="M -700 ${FL - 120} L 2600 ${FL - 120}" stroke="#4A4E70" stroke-width="4" opacity="0.6"/>`;
    if (azul > 0.01) s += `<g style="mix-blend-mode:screen" filter="url(#qcBlur)"><ellipse cx="960" cy="${f1(DY + 270 + 6 * Math.sin(t * 0.8))}" rx="520" ry="250" fill="#6F92E0" opacity="${r3(0.34 * azul)}"/><ellipse cx="960" cy="${DY + 140}" rx="380" ry="120" fill="#A8C2F4" opacity="${r3(0.2 * azul)}"/></g>`;
    return s;
  }
  // as colunas e a laje por cima (desenhadas depois das almas, que ficam no vão)
  function laje() {
    let s = [440, 1420].map((x) => `<rect x="${x}" y="${DY + 30}" width="60" height="${FL - DY - 30}" fill="#A88A4E" ${stk(6)}/><rect x="${x + 8}" y="${DY + 40}" width="12" height="${FL - DY - 50}" fill="#C9A45A" opacity="0.6"/>`).join('');
    s += `<path d="M 410 ${DY} L 1510 ${DY} L 1530 ${DY + 46} L 390 ${DY + 46} Z" fill="#C9A45A" ${stk(7)}/><path d="M 420 ${DY + 14} L 1500 ${DY + 14}" stroke="#E8C66A" stroke-width="5" opacity="0.7"/>`;
    return s;
  }

  // ---------------------------------------------------------------- as almas
  // pálidas e azuladas (vestes cinza-azuladas) e, depois de "veste branca", com a veste branca
  const BRANCO = '#F4F0E6';
  function alma(i, br) {
    const b = i % 2 ? MULHER(i) : POVO(i), robe = mix(b.robe, '#AEB8D2', 0.55);
    return { ...b, robe: mix(robe, BRANCO, br), cloth: mix(b.cloth, '#D4DAE8', 0.35), skin: mix(b.skin, '#D8DCEA', 0.22), sash: b.sash ? mix(mix(b.sash, '#AEB8D2', 0.5), '#E8E2D2', br) : null, blush: 0 };
  }
  const FX = [690, 870, 1050, 1230], FY = FL - 20, FS = 0.6; // a fileira da frente (fig)
  const BXs = [600, 780, 960, 1140, 1320], BY = FL - 150, BSc = 0.5; // a de trás (figP)
  const REST = [-108, -128], MID = [-222, -282], UP = [-196, -428];
  // o: up (i) => 0 a 1 (braços), branco (i) => 0 a 1, senta (i) => 0 a 1, olhar [x, y], sorriso
  function almas(t, o = {}) {
    const up = o.up || (() => 0), wb = o.branco || (() => 0), sn = o.senta || (() => 0);
    let s = '';
    BXs.forEach((x, j) => {
      const i = 10 + j, k = sn(i), ys = BY + 70 * BSc * k;
      const id = 'qc9c' + (UID++);
      const g = figP(x, ys, BSc, alma(i, wb(i)), t, { bracos: up(i) * (0.92 + 0.08 * Math.sin(t * 3 + j)), olhar: (j - 2) * -0.2, bob: Math.sin(t * 1.4 + j) * 2 });
      s += k > 0.01 ? `<clipPath id="${id}"><rect x="-500" y="-1500" width="3000" height="${f1(1500 + BY + 2)}"/></clipPath><g clip-path="url(#${id})">${g}</g>` : g;
    });
    FX.forEach((x, i) => {
      const u = up(i), k = sn(i);
      const pose = (a) => (u < 0.5 ? L2(a ? [-REST[0], REST[1]] : REST, a ? [-MID[0], MID[1]] : MID, u * 2) : L2(a ? [-MID[0], MID[1]] : MID, a ? [-UP[0], UP[1]] : UP, u * 2 - 1));
      const sway = Math.sin(t * 2.2 + i) * 8 * u;
      const lk = o.olhar || [0, -0.85];
      const fo = { x, y: FY, s: FS, c: alma(i, wb(i)), t, bob: Math.sin(t * 1.5 + i) * 2, flip: i % 2 === 1,
        face: { look: [lk[0] * (i % 2 ? -1 : 1), lk[1]], lid: 0.05, curve: o.sorriso ?? 0, blink: piscar(t, i + 2) },
        hy: -6 * u,
        armL: { to: [pose(0)[0] - sway, pose(0)[1]], hand: 'mitt', front: u > 0.3 },
        armR: { to: [pose(1)[0] + sway, pose(1)[1]], hand: 'mitt', front: u > 0.3 } };
      s += k > 0.01 ? sentado({ ...fo, y: FY, k }).tudo : fig(fo).tudo;
    });
    return s;
  }
  // tudo junto: céu, o trono (luz, bem no alto), o altar no estrado, as almas no vão; o.raios: a luz calma que desce
  function mundo(t, o = {}) {
    let s = estrado(t, o.azul ?? 1) + OP(o.almaOp ?? 1, almas(t, o)) + laje() + altarOuro(960, DY, 1.0, t, { brasa: o.brasa ?? 0.5 });
    if ((o.raios || 0) > 0.01) s += raiosLuz(t, 960, DY + 40, o.raios, 0.9, 9, 700);
    return s;
  }
  const subir = (t, ta, d = 0.7) => kf(t, [[ta, 0], [ta + d * 0.5, 0.5], [ta + d, 1]]);

  // ---------------------------------------------------------------- j0. "O quinto selo não traz cavalo nenhum."
  // O cartão do 5º selo (o selo racha logo no começo da frase).
  const scSelo = (t) => seloCartao(t, T0 - 0.1, 5, 'O ALTAR');
  // O vazio: o horizonte escuro, a névoa e, no meio dela, o vulto apagado de um cavalo que se desfaz; nada sai.
  function scVazio(t) {
    const t0 = C[1];
    let s = ceuApoc(t, { cor: '#4A3A62', nevoa: 0.6, seed: 77, luz: [960, 690, 520, 0.35] });
    s += `<path d="M -700 764 C 200 738 1500 742 2600 768 L 2600 1600 L -700 1600 Z" fill="#120E18"/>`;
    const some = E.inOut(prog(t, T.nenhum - 0.6, T.nenhum + 0.4));
    if (some < 0.99) s += OP(0.3 * (1 - some), `<g filter="url(#njBlur)">${cavaleiro({ x: 960, y: 790, s: 0.7, t, cor: 'branco', galope: null, sil: 1, cav: 0 })}</g>`);
    const r = rng(41);
    let nv = '';
    for (let i = 0; i < 10; i++) { const x = ((r() * 2600 + (t - t0) * (40 + r() * 50)) % 2800) - 400; nv += `<ellipse cx="${f1(x)}" cy="${f1(700 + (r() - 0.5) * 180)}" rx="${f1(260 + r() * 260)}" ry="${f1(50 + r() * 50)}" fill="#B8B0CC" opacity="0.42"/>`; }
    s += `<g filter="url(#qcBlur)" opacity="${r3(0.55 + 0.3 * some)}">${nv}</g>`;
    const z = 1.0 + 0.12 * E.inOut(prog(t, t0, C[2]));
    return QC(olhar(s, 960, 600, z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- j1. "João vê, debaixo do altar, as almas..."
  // Do altar (a brasa acesa) a câmera desce até o vão debaixo dele, onde estão as almas.
  function scAltar(t) {
    const t0 = C[2], p = E.inOut(prog(t, t0 + 0.1, T.debaixo + 0.25)), q = E.inOut(prog(t, T.debaixo + 0.25, C[3]));
    const s = ceu(t) + mundo(t, { brasa: 0.6, almaOp: E.inOut(prog(t, T.debaixo, T.altar + 0.2)), azul: 0.3 + 0.7 * p });
    return QC(olhar(s, 960, lerp(300, 590, p), lerp(1.3, 1.0, p) + 0.06 * q), { vig: 1.25 });
  }
  // As almas de perto, olhando para cima; a câmera empurra devagar.
  function scAlmas(t) {
    const t0 = C[3], p = E.inOut(prog(t, t0, C[4]));
    const s = ceu(t) + mundo(t, { brasa: 0.4 });
    return QC(olhar(s, lerp(930, 990, p), 675, lerp(1.32, 1.45, p)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- j2. Elas clamam: "Até quando, ó Soberano..."
  const UPT = (i) => T.clamam - 0.2 + (i < 10 ? i * 0.12 : 0.06 + (i - 10) * 0.1);
  const upClamam = (t) => (i) => subir(t, UPT(i), 0.75);
  function scClamam(t) {
    const t0 = C[4], [tx, ty] = tremor(t, T.clamam + 0.1, 4, 0.3);
    const s = ceu(t) + mundo(t, { up: upClamam(t), brasa: 0.5 });
    const z = lerp(1.18, 1.28, E.inOut(prog(t, t0, C[5])));
    return QC(olhar(s, 960, 640, z, tx, ty), { vig: 1.25 });
  }
  // A câmera sobe do grupo, passa pelo altar e chega à luz do trono (só luz). O céu fica atrás, com paralaxe.
  function scSobe(t) {
    const t0 = C[5], p = E.inOut(prog(t, t0 + 0.1, T.soberano + 0.9));
    const cy = lerp(640, -620, p), z = lerp(1.2, 0.95, p);
    let fore = mundo(t, { up: upClamam(t), brasa: 0.6 }) + tronoLuz(960, -700, 0.78, t, { mar: 0, luz: 0.4 + 0.6 * p });
    const fundo = `<g transform="translate(0 ${f1((640 - cy) * 0.12)})">${ceu(t, { luz: [960, 200, 900, 0.25 + 0.25 * p] })}</g>`;
    return QC(fundo + olhar(fore, 960, cy, z), { vig: 1.25 });
  }
  // As almas da frente de perto, de braços erguidos e a luz de cima no rosto; câmera lenta.
  function scVingar(t) {
    const t0 = C[6], p = E.inOut(prog(t, t0, C[7]));
    let s = ceu(t) + mundo(t, { up: upClamam(t), brasa: 0.5 });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 540, 520, 0.28 + 0.06 * Math.sin(t * 2), 'jzGlowW')}</g>`;
    return QC(olhar(s, lerp(900, 1000, p), 680, lerp(1.7, 1.82, p)), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- j3. "Até quando. A pergunta que muita gente ainda faz."
  // Hoje: alguém sentado na beira da cama, de noite, de cabeça baixa; a lua na janela; a câmera se aproxima.
  const SEAT = 780, CHAO = 970;
  function quarto(t) {
    let s = rect(-600, -500, 3120, 1500, '#232A44') + rect(-600, 900, 3120, 800, '#2A2434') + `<line x1="-600" y1="900" x2="2520" y2="900" ${stk(6)}/>`;
    s += `<rect x="1300" y="150" width="400" height="400" rx="10" fill="#121A36" ${stk(7)}/>` + luaCheia(1500, 280, 46) + `<line x1="1500" y1="150" x2="1500" y2="550" ${stk(6)}/><line x1="1300" y1="350" x2="1700" y2="350" ${stk(6)}/>`;
    s += `<path d="M 1300 550 L 1700 550 L 1500 900 L 1060 900 Z" fill="#9FB4E8" opacity="0.08"/>`;
    // a cama, de lado: cabeceira à esquerda, colchão, coberta
    s += `<rect x="300" y="560" width="70" height="380" rx="12" fill="#4A3A34" ${stk(6)}/><rect x="340" y="${SEAT - 70}" width="1000" height="100" rx="18" fill="#C8C2D4" ${stk(6)}/>`;
    s += `<path d="M 700 ${SEAT - 74} L 1340 ${SEAT - 74} Q 1352 ${SEAT - 20} 1340 ${SEAT + 36} L 700 ${SEAT + 36} Z" fill="#4A5A8A" ${stk(6)}/><rect x="380" y="${SEAT - 120}" width="220" height="70" rx="30" fill="#E2DCEA" ${stk(5)}/>`;
    s += `<rect x="340" y="${SEAT + 30}" width="1000" height="50" fill="#5A463C" ${stk(6)}/>` + [360, 1300].map((x) => rect(x, SEAT + 78, 26, CHAO - SEAT - 70, '#3A2A22', stk(4))).join('');
    return s + tinta('#2A3A7A', 0.25);
  }
  function sentadoCama(t, x, s) {
    const id = 'qc9h' + (UID++);
    const F = fig({ x, y: SEAT + 140 * s, s, c: HOJE, t, noShadow: true, bob: Math.sin(t * 1.1) * 1.5, hy: 28,
      face: { look: [0.05, 1], lid: 0.55, curve: -0.3, blink: piscar(t, 3) },
      armL: { to: [-34, -150], hand: 'mitt', front: true }, armR: { to: [34, -150], hand: 'mitt', front: true } });
    const clip = `<clipPath id="${id}"><rect x="-500" y="-1500" width="3000" height="${f1(1500 + SEAT + 4)}"/></clipPath>`;
    const pernas = [-1, 1].map((sd) => `<rect x="${f1(x + sd * 50 * s - 30 * s)}" y="${SEAT}" width="${f1(60 * s)}" height="${CHAO - SEAT - 10}" rx="${f1(18 * s)}" fill="#2E3E5E" ${stk(6)}/>` +
      `<ellipse cx="${f1(x + sd * 50 * s)}" cy="${SEAT + 6}" rx="${f1(44 * s)}" ry="${f1(30 * s)}" fill="#34466A" ${stk(6)}/><ellipse cx="${f1(x + sd * 56 * s)}" cy="${CHAO - 8}" rx="${f1(44 * s)}" ry="${f1(20 * s)}" fill="${HOJE.shoe}" ${stk(5)}/>`).join('');
    return clip + `<g clip-path="url(#${id})">${F.tras}${F.corpo}${F.ombros}</g>` + F.cabeca + pernas + F.bracoL + F.bracoR;
  }
  function scHoje(t) {
    const t0 = C[7], p = E.inOut(prog(t, t0, C[8]));
    const s = quarto(t) + sentadoCama(t, 900, 1.0);
    return QC(olhar(s, lerp(1020, 930, p), lerp(560, 600, p), lerp(1.0, 1.25, p)), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- j4. "Ninguém é repreendido por perguntar."
  // De volta ao altar: a luz calma desce sobre elas; os braços descem devagar; nenhum gesto de bronca.
  const desce = (t) => (i) => 1 - subir(t, T.repreendido - 0.1 + (i < 10 ? i * 0.1 : 0.05 + (i - 10) * 0.08), 1.1);
  function scLuz(t) {
    const t0 = C[8], rz = E.out(prog(t, t0 + 0.05, t0 + 1.1));
    const s = ceu(t, { luz: [960, 300, 900, 0.3 + 0.2 * rz] }) + mundo(t, { up: desce(t), raios: rz, olhar: [0, -0.7], sorriso: 0.15 * rz, brasa: 0.5 });
    return QC(olhar(s, 960, 610, lerp(1.32, 1.16, E.inOut(prog(t, t0, C[9])))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j5. "Cada um recebe uma veste branca. E ouve..."
  // As vestes ficam brancas uma a uma (da esquerda para a direita, a frente e a de trás alternando); a câmera empurra.
  const ORDEM = [0, 10, 1, 11, 12, 2, 13, 3, 14];
  const TB = (i) => T.veste - 0.05 + ORDEM.indexOf(i) * 0.1;
  const branco = (t) => (i) => E.inOut(prog(t, TB(i), TB(i) + 0.4));
  function scVestes(t) {
    const t0 = C[9];
    const s = ceu(t) + mundo(t, { branco: branco(t), raios: 0.85, olhar: [0, -0.4], sorriso: 0.2, brasa: 0.5 });
    return QC(olhar(s, 960, 660, lerp(1.25, 1.42, E.inOut(prog(t, t0, C[10])))), { vig: 1.2 });
  }
  // Mais aberto: de veste branca, elas se sentam para esperar; a câmera recua devagar.
  const senta = (t) => (i) => E.inOut(prog(t, T.esperar - 0.55 + (i < 10 ? i * 0.1 : 0.05 + (i - 10) * 0.08), T.esperar + 0.25 + (i < 10 ? i * 0.1 : 0.05 + (i - 10) * 0.08)));
  function scEsperam(t) {
    const t0 = C[10];
    const s = ceu(t) + mundo(t, { branco: () => 1, senta: senta(t), raios: 0.7, olhar: [0, -0.3], sorriso: 0.2, brasa: 0.5 });
    return QC(olhar(s, 960, lerp(640, 660, E.inOut(prog(t, t0, C[11]))), lerp(1.14, 1.04, E.inOut(prog(t, t0, C[11])))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j6. "Guarda esse 'até quando'."
  // O altar de perto, com a brasa acesa; a luz pulsa em "quando"; câmera lenta subindo.
  function scGuarda(t) {
    const t0 = C[11], p = E.inOut(prog(t, t0, C[12])), b = pulso(t, T.quando6, 0.9);
    let s = ceu(t, { luz: [960, 300, 900, 0.35] }) + mundo(t, { branco: () => 1, senta: () => 1, raios: 0.5, olhar: [0, -0.3], sorriso: 0.2, brasa: 0.7 + 0.3 * b });
    s += `<g style="mix-blend-mode:screen">${brilho(960, DY - 320, 340, 0.5 + 0.3 * b, 'jzGlowW')}</g>`;
    return QC(olhar(s, 960, lerp(340, 290, p), lerp(1.6, 1.75, p)), { vig: 1.4 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:9']], cut: true },
    { a: C[1], b: C[2], f: scVazio, ref: null, cut: true },
    { a: C[2], b: C[3], f: scAltar, ref: null, cut: true },
    { a: C[3], b: C[4], f: scAlmas, ref: null, cut: true },
    { a: C[4], b: C[5], f: scClamam, ref: [[seg(L(2)), 'Apocalipse 6:10']], cut: true },
    { a: C[5], b: C[6], f: scSobe, ref: null, cut: true },
    { a: C[6], b: C[7], f: scVingar, ref: null, cut: true },
    { a: C[7], b: C[8], f: scHoje, ref: null, cut: true },
    { a: C[8], b: C[9], f: scLuz, ref: [[seg(L(4)), 'Apocalipse 6:11']], cut: true },
    { a: C[9], b: C[10], f: scVestes, ref: null, cut: true },
    { a: C[10], b: C[11], f: scEsperam, ref: null, cut: true },
    { a: C[11], b: C[12], f: scGuarda, ref: null, cut: true },
  ];
  const som = [
    // j0: o cartão e o vazio
    [T0 + 0.2, 'carimbo', 0.45], [T0 + 0.55, 'tambor', 0.35],
    [C[1] - 0.05, 'whoosh2', 0.28], [C[1], 'vento_a', 0.25, C[2] - C[1] + 0.3], [T.nenhum - 0.5, 'sugada', 0.3],
    // j1: o altar e as almas
    [C[2] - 0.05, 'whoosh2', 0.28], [C[2], 'brasas', 0.22, C[4] - C[2]], [T.almas - 0.05, 'brisa', 0.25],
    // j2: o clamor (baixo), a subida até a luz, de perto
    [T.clamam - 0.1, 'clamor', 0.3], [C[5] - 0.1, 'riser', 0.28], [T.soberano + 0.3, 'ceu_abre', 0.32],
    [C[6] - 0.05, 'whoosh2', 0.22], [T.julgar, 'tambor', 0.25],
    // j3: o quarto de noite
    [C[7] - 0.05, 'whoosh2', 0.22], [C[7], 'grilos', 0.25, C[8] - C[7]],
    // j4 a j6: a luz calma, as vestes, a espera, o altar
    [C[8] + 0.05, 'brisa', 0.3], [T.veste - 0.05, 'pano', 0.3], [T.branca + 0.2, 'pano', 0.25],
    [T.esperar - 0.5, 'pano', 0.28], [C[11], 'brasas', 0.25, C[12] - C[11]], [T.guarda + 0.05, 'sino_grave', 0.38],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 10
// Bloco 10: o sexto selo (Ap 6:12-17) e a grande multidão (Ap 7:9-14), parte 10 do roteiro, de LIMITES[9] a LIMITES[10].
// O cartão do 6º selo; o terremoto na planície (a cidade pequena ao fundo, o chão rachando); o sol que vira um disco
// preto com o contorno de luz; a lua que fica vermelha; as estrelas riscando o céu e a figueira no vento forte; o céu
// que se enrola como um rolo; os montes e a ilha saindo do lugar; a gente correndo para as cavernas; a fila dos reis,
// príncipes, generais, ricos, poderosos, escravos e livres; dentro da caverna, os braços para a rocha e, lá fora, a
// luz do trono; o Cordeiro na luz e os poderosos encolhidos; o rei com medo ("Quem poderá suportar?"); depois a virada:
// João vê a multidão de branco, de todas as nações, de pé diante do trono e do Cordeiro; o ancião explica; e o fecho
// em dois tempos (os reis escondidos no escuro, a multidão de pé na luz).
const BLOCO_10 = (() => {
  const K = 10, L = (j) => PARTS[K - 1] + j;
  // a n-ésima vez que a palavra aparece na frase (o pw só acha a primeira)
  const nth = (i, w, n = 2, d = 0) => {
    const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
    const nn = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = nn(w);
    let c = 0;
    if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nn(ws[k]) === alvo && ++c === n) return ts[k] + d - 0.04;
    return pw(i, w, d);
  };
  const T = {
    selo: pw(L(0), 'selo'),
    grande: pw(L(1), 'grande'), terremoto: pw(L(1), 'terremoto'),
    sol: pw(L(2), 'sol'), escuro: pw(L(2), 'escuro'), crina: pw(L(2), 'crina'), negra: pw(L(2), 'negra'),
    lua: pw(L(3), 'lua'), inteira: pw(L(3), 'inteira'), vermelha: pw(L(3), 'vermelha'), sangue: pw(L(3), 'sangue'),
    estrelas: pw(L(4), 'estrelas'), caem: pw(L(4), 'caem'), terra4: pw(L(4), 'terra'), figos: pw(L(4), 'figos'), caem2: nth(L(4), 'caem', 2),
    figueira: pw(L(4), 'figueira'), vento: pw(L(4), 'vento'), forte: pw(L(4), 'forte'),
    ceu: pw(L(5), 'céu'), enrola: pw(L(5), 'enrola'), pergaminho: pw(L(5), 'pergaminho'), montanhas: pw(L(5), 'montanhas'),
    ilhas: pw(L(5), 'ilhas'), saem: pw(L(5), 'saem'), lugar: pw(L(5), 'lugar'),
    aparece: pw(L(6), 'aparece'), gente: pw(L(6), 'gente'),
    reis: pw(L(7), 'reis'), principes: pw(L(7), 'príncipes'), generais: pw(L(7), 'generais'), ricos: pw(L(7), 'ricos'),
    poderosos: pw(L(7), 'poderosos'), escravos: pw(L(7), 'escravos'), livres: pw(L(7), 'livres'),
    todos: pw(L(8), 'todos'), escondem: pw(L(8), 'escondem'), cavernas: pw(L(8), 'cavernas'), gritam: pw(L(8), 'gritam'),
    caiam: pw(L(8), 'caiam'), nos: pw(L(8), 'nós'), da8: pw(L(8), 'da'), face: pw(L(8), 'face'), trono8: pw(L(8), 'trono'),
    ira: pw(L(8), 'ira'), cordeiro8: pw(L(8), 'cordeiro'),
    cordeiro9: pw(L(9), 'cordeiro'), homens: pw(L(9), 'homens'), poderosos9: pw(L(9), 'poderosos'), pedindo: pw(L(9), 'pedindo'),
    montanha9: pw(L(9), 'montanha'), esconder: pw(L(9), 'esconder'),
    perguntam: pw(L(10), 'perguntam'), quem: pw(L(10), 'quem'), suportar: pw(L(10), 'suportar'),
    joao: pw(L(11), 'joão'), ve: pw(L(11), 'vê'), uma: pw(L(11), 'uma'), multidao: pw(L(11), 'multidão'), ninguem: pw(L(11), 'ninguém'),
    contar: pw(L(11), 'contar'), de11: pw(L(11), 'de'), nacoes: pw(L(11), 'nações'), tribos: pw(L(11), 'tribos'), povos: pw(L(11), 'povos'),
    linguas: pw(L(11), 'línguas'), de2: nth(L(11), 'de', 2), trono11: pw(L(11), 'trono'), cordeiro11: pw(L(11), 'cordeiro'),
    vestes11: pw(L(11), 'vestes'), brancas: pw(L(11), 'brancas'),
    anciao: pw(L(12), 'ancião'), explica: pw(L(12), 'explica'), quem12: pw(L(12), 'quem'), os12: pw(L(12), 'os'), lavaram: pw(L(12), 'lavaram'),
    vestes12: pw(L(12), 'vestes'), branquearam: pw(L(12), 'branquearam'), cordeiro12: pw(L(12), 'cordeiro'),
    reis13: pw(L(13), 'reis'), escondem13: pw(L(13), 'escondem'), cordeiro13: pw(L(13), 'cordeiro'), essa: pw(L(13), 'essa'),
    multidao13: pw(L(13), 'multidão'), pe13: pw(L(13), 'pé'), frente: pw(L(13), 'frente'),
  };
  const C = [LIMITES[K - 1], T.grande, at(L(2)), at(L(3)), at(L(4)), T.figos, at(L(5)), T.montanhas, at(L(6)), at(L(7)),
    T.ricos, T.escravos, at(L(8)), T.gritam, T.da8, at(L(9)), T.homens, T.pedindo, at(L(10)), at(L(11)), T.uma, T.de11, T.de2,
    at(L(12)), T.os12, T.branquearam, at(L(13)), T.essa, LIMITES[K]];

  // ---------------------------------------------------------------- peças deste bloco
  const D10 = `<defs>
    <radialGradient id="qc10Rubro" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FF5A3A" stop-opacity="0.75"/><stop offset="0.5" stop-color="#B0201A" stop-opacity="0.3"/><stop offset="1" stop-color="#6A0A0A" stop-opacity="0"/></radialGradient>
    <linearGradient id="qc10Vazio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05040A"/><stop offset="0.7" stop-color="#140E1E"/><stop offset="1" stop-color="#2A1624"/></linearGradient>
    <linearGradient id="qc10Rolo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1230"/><stop offset="0.35" stop-color="#3C4A88"/><stop offset="0.55" stop-color="#26305E"/><stop offset="1" stop-color="#080A1C"/></linearGradient>
    <linearGradient id="qc10Feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4D0" stop-opacity="0.75"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></linearGradient>
    <linearGradient id="qc10Gloria" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E6"/><stop offset="0.5" stop-color="#FFE9B6"/><stop offset="1" stop-color="#F6D08C"/></linearGradient>
    <path id="qc10Folha" d="${suave([[0, 0], [-16, -10], [-46, -22], [-30, -38], [-50, -66], [-20, -62], [0, -92], [20, -62], [50, -66], [30, -38], [46, -22], [16, -10]], true)}"/>
  </defs>`;
  const Q = (s, o = {}) => QC(D10 + s, o);
  const HZ = 640; // horizonte da planície

  // céu da planície: k = 0 fim de tarde quente, k = 1 frio e escuro
  function ceuTerra(k) {
    const id = 'qc10c' + (UID++);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#C9774A', '#06070E', k)}"/><stop offset="0.62" stop-color="${mix('#EBA868', '#151A2C', k)}"/><stop offset="1" stop-color="${mix('#F6D49C', '#2E3248', k)}"/></linearGradient><rect x="-1000" y="-900" width="4000" height="${HZ + 1000}" fill="url(#${id})"/>`;
  }
  // estrelas fixas piscando; op 0 a 1
  function estrelas(t, n, seed, op, y1 = HZ) {
    if (op < 0.01) return '';
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) { const x = -900 + r() * 3800, y = -700 + r() * (y1 + 700), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2.5) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.2 + r() * 2.4)}" fill="#F6F0DC" opacity="${r3(op * (0.3 + 0.6 * k * r()))}"/>`; }
    return s;
  }
  // o sol: k = 0 brilhante; k = 1 um disco preto com só o contorno de luz (Ap 6:12)
  function sol(x, y, r, k) {
    let s = OP(1 - k, `<circle cx="${x}" cy="${y}" r="${f1(r * 4.2)}" fill="url(#jzGlowW)" opacity="0.85"/>`);
    if (k > 0.04) s += `<g style="mix-blend-mode:screen" opacity="${r3(k)}"><circle cx="${x}" cy="${y}" r="${f1(r * 1.25)}" fill="none" stroke="#FFDDA0" stroke-width="${f1(r * 0.4)}" filter="url(#qcBlur)"/></g>`;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${mix('#FFF6D8', '#060508', k)}"/>`;
    if (k > 0.04) s += `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="none" stroke="#FFEBC0" stroke-width="5" opacity="${r3(k)}"/>`;
    return s;
  }
  // a lua cheia: k = 0 clara; k = 1 vermelha escura (Ap 6:12)
  function lua(x, y, r, k) {
    let s = OP(1 - k, `<circle cx="${x}" cy="${y}" r="${f1(r * 3.6)}" fill="url(#jzGlowW)" opacity="0.38"/>`);
    s += OP(k, `<circle cx="${x}" cy="${y}" r="${f1(r * 3.8)}" fill="url(#qc10Rubro)"/>`);
    const cor = mix('#F3EBD2', '#8E1C16', k), cr = mix('#E2D6B8', '#6A1210', k);
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}"/><circle cx="${f1(x - r * 0.32)}" cy="${f1(y - r * 0.2)}" r="${f1(r * 0.22)}" fill="${cr}" opacity="0.75"/><circle cx="${f1(x + r * 0.34)}" cy="${f1(y + r * 0.28)}" r="${f1(r * 0.16)}" fill="${cr}" opacity="0.7"/><circle cx="${f1(x + r * 0.1)}" cy="${f1(y - r * 0.48)}" r="${f1(r * 0.1)}" fill="${cr}" opacity="0.6"/>`;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${mix('#FFF8E8', '#FF7A5A', k)}" stroke-width="3" opacity="0.6"/>`;
    return s;
  }
  // a cordilheira do horizonte; dx: quanto ela saiu do lugar; rim: o contorno de luz em cima
  function montes(o = {}) {
    const dx = o.dx || 0, sk = o.sk || 0, P = [];
    for (let x = -1000; x <= 3000; x += 55) { const h = 150 + 90 * Math.sin(x * 0.004 + 1.3) + 60 * Math.sin(x * 0.011 + 0.4) + 26 * Math.sin(x * 0.031); P.push([x + dx + sk * (h / 300) * 60, HZ - Math.max(30, h)]); }
    const d = `M ${-1000 + dx} ${HZ + 60} ` + P.map(([x, y]) => `L ${f1(x)} ${f1(y)}`).join(' ') + ` L ${3000 + dx} ${HZ + 60} Z`;
    let s = `<path d="${d}" fill="${o.cor || '#6A5A6A'}" ${stk(5)}/>`;
    if ((o.rim || 0) > 0.01) s += `<path d="${P.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y + 4)}`).join(' ')}" fill="none" stroke="${o.rimCor || '#E8B8A0'}" stroke-width="4" opacity="${r3(o.rim)}"/>`;
    for (let i = 0; i < 26; i++) { const x = -900 + i * 150 + dx, h = 40 + (i % 4) * 18; s += `<path d="M ${x} ${HZ - h} q 18 ${f1(h * 0.5)} 10 ${h}" fill="none" stroke="${shade(o.cor || '#6A5A6A', 0.75)}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`; }
    return s;
  }
  // a cidade antiga, pequena, base em (x, y); tr: quanto ela treme
  function cidade(x, y, s, t, tr = 0) {
    const casas = [[-150, 70, 60], [-90, 90, 46], [-30, 110, 70], [50, 80, 56], [110, 120, 50], [170, 70, 64]];
    let g = `<path d="M -220 0 L -220 -40 L 240 -40 L 240 0 Z" fill="#B49A78" ${stk(5)}/>`;
    casas.forEach(([cx, h, w], i) => {
      const j = tr * Math.sin(t * 40 + i * 2.1) * 4, ro = tr * Math.sin(t * 27 + i) * 2;
      g += `<g transform="translate(${f1(cx + j)} -40) rotate(${f1(ro)})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${['#D8C09A', '#C9AE86', '#E2CCA6'][i % 3]}" ${stk(5)}/><rect x="-8" y="${f1(-h * 0.6)}" width="16" height="20" fill="#5A4636"/></g>`;
    });
    g += `<g transform="translate(${f1(tr * Math.sin(t * 33) * 5)} -40) rotate(${f1(tr * Math.sin(t * 21) * 3)})"><rect x="-10" y="-190" width="44" height="190" fill="#CDB48C" ${stk(5)}/><path d="M -14 -190 L 12 -222 L 38 -190 Z" fill="#9A6A4A" ${stk(5)}/></g>`;
    return G(x, y, s, g);
  }
  // a ilha no mar, base em (x, y)
  const ilha = (x, y, s, cor = '#5A5A4A') => G(x, y, s, `<path d="M -180 0 C -140 -40 -70 -86 -10 -82 C 50 -80 110 -40 190 0 Z" fill="${cor}" ${stk(5)}/><path d="M -60 -60 q 20 20 10 50 M 40 -60 q 10 20 30 40" fill="none" stroke="${shade(cor, 0.75)}" stroke-width="4" stroke-linecap="round"/><path d="M -200 4 Q 0 14 210 4" fill="none" stroke="#C8D4E8" stroke-width="4" opacity="0.5"/>`);
  // a planície com o mar à direita: chão, mar, ilha; o.racha (0 a 1): o chão abrindo; o.ilhaDx; o.cores
  function planicie(t, o = {}) {
    const ch = o.chao || '#9A8460', mar = o.mar || '#3A5070';
    let s = `<rect x="1100" y="${HZ - 2}" width="1900" height="320" fill="${mar}"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M ${1300 + i * 260 + Math.sin(t + i) * 20} ${HZ + 30 + (i % 3) * 30} l 90 0" stroke="#C8D4E8" stroke-width="3" opacity="0.4" stroke-linecap="round"/>`;
    s += ilha(2200 + (o.ilhaDx || 0), HZ + 70 + (o.ilhaDy || 0), 1, o.ilhaCor);
    s += `<path d="M -1000 ${HZ} L 1250 ${HZ} C 1400 ${HZ + 60} 1600 ${HZ + 140} 1900 ${HZ + 165} L 3000 ${HZ + 180} L 3000 1700 L -1000 1700 Z" fill="${ch}" ${stk(5)}/>`;
    s += `<path d="M -1000 ${HZ + 120} C -200 ${HZ + 90} 600 ${HZ + 140} 1500 ${HZ + 230}" fill="none" stroke="${shade(ch, 0.85)}" stroke-width="5" opacity="0.6"/>`;
    const r = rng(77);
    for (let i = 0; i < 18; i++) { const x = -800 + r() * 2600, y = HZ + 60 + r() * 600; s += `<path d="M ${f1(x)} ${f1(y)} l -8 -18 M ${f1(x + 8)} ${f1(y)} l 2 -22 M ${f1(x + 16)} ${f1(y)} l 10 -16" stroke="${shade(ch, 0.7)}" stroke-width="4" stroke-linecap="round"/>`; }
    s += pedra(-260, HZ + 420, 260, 110, shade(ch, 0.8), 4) + pedra(1500, HZ + 520, 300, 120, shade(ch, 0.78), 8);
    const k = o.racha || 0;
    if (k > 0.01) {
      const rr = rng(19), pts = [];
      for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([lerp(1150, 640, u) + (rr() - 0.5) * 70 * (1 - u * 0.6), lerp(1500, HZ + 30, Math.pow(u, 0.7))]); }
      const n = Math.max(2, Math.ceil(k * pts.length)), P = pts.slice(0, n), w = (i) => lerp(40, 4, i / 12) * clamp(k * 1.4);
      const esq = P.map(([x, y], i) => [x - w(i), y]), dir = P.map(([x, y], i) => [x + w(i), y]).reverse();
      s += `<path d="${M_(esq.concat(dir))} Z" fill="#150C10" ${stk(4)}/>`;
      s += `<path d="${M_(dir)}" fill="none" stroke="${shade(ch, 1.25)}" stroke-width="4" opacity="0.7"/>`;
    }
    return s;
  }
  // poeira subindo do chão (no tremor)
  function poeira(t, t0, op, seed = 3, y = HZ + 40, cr = 1) {
    if (op < 0.01) return '';
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < 12; i++) { const x = -600 + r() * 2900, dt = Math.max(0, t - t0 - r() * 0.4), rad = (40 + dt * 160 + r() * 40) * cr; s += puff(x, y + r() * 120 - dt * 60, rad, op * clamp(dt * 3) * (0.55 - 0.2 * clamp(dt / 2)), t, i, '#B49A80'); }
    return s;
  }

  // ---------------------------------------------------------------- 0. o cartão do 6º selo
  // "Aí vem o sexto selo." O selo racha em "selo"; o nome entra enquanto a voz diz "Um grande".
  function scCartao(t) { return seloCartao(t, T.selo - 0.3, 6, 'O GRANDE TERREMOTO'); }

  // ---------------------------------------------------------------- 1. o grande terremoto
  // A planície ao fim da tarde, os montes e a cidade pequena ao fundo; o chão começa a tremer em "grande" e em
  // "terremoto" a câmera sacode forte, a cidade balança, a poeira sobe e o chão racha na direção da cidade.
  function scTerremoto(t) {
    const t0 = C[1], tr = clamp(prog(t, t0, T.terremoto)) * 0.4 + (t > T.terremoto ? 1 : 0) * (1 - 0.5 * prog(t, T.terremoto, C[2] + 0.4));
    let s = ceuTerra(0.25) + sol(1500, 230, 62, 0) + montes({ cor: '#8A6A6A' }) + cidade(640, HZ + 18, 0.9, t, tr);
    s += planicie(t, { racha: E.out(prog(t, T.terremoto - 0.05, T.terremoto + 0.7)) });
    s += poeira(t, T.terremoto, 1, 3) + poeira(t, T.terremoto + 0.2, 0.8, 9, HZ + 300);
    const [ax, ay] = tremor(t, T.terremoto, 34, 0.9), lx = Math.sin(t * 61) * 4 * clamp(prog(t, t0, T.terremoto)), ly = Math.cos(t * 53) * 3 * clamp(prog(t, t0, T.terremoto));
    const z = lerp(1.0, 1.08, E.inOut(prog(t, t0, C[2]))) + empurra(t, T.terremoto, 0.06);
    return Q(olhar(s, 900, lerp(600, 640, prog(t, t0, C[2])), z, ax + lx, ay + ly), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 2. o sol escuro como tecido de crina negra
  // A câmera sobe da planície até o sol; em "escuro" o disco escurece até virar preto, com só o contorno de luz, e o
  // céu esfria; a câmera aproxima do disco.
  function scSol(t) {
    const t0 = C[2], k = E.inOut(prog(t, T.escuro - 0.15, T.negra + 0.35));
    let s = ceuTerra(0.25 + 0.75 * k) + estrelas(t, 70, 5, 0.6 * k) + sol(1300, 260, 90, k) + montes({ cor: mix('#8A6A6A', '#3A3444', k) }) + cidade(640, HZ + 18, 0.9, t, 0);
    s += planicie(t, { racha: 1, chao: mix('#9A8460', '#4A4450', k) });
    s += tinta('#2A3050', 0.5 * k);
    const [cx, cy, z] = cmv(t, t0, T.escuro + 0.3, [960, 520, 1.0], [1260, 330, 1.45]);
    return Q(olhar(s, cx, cy, z + 0.25 * E.inOut(prog(t, T.escuro + 0.3, C[3]))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3. a lua inteira fica vermelha
  // Noite fria: a lua cheia grande sobre os montes; em "vermelha" ela fica vermelha escura e a terra embaixo pega o
  // tom; empurrão na palavra.
  function scLua(t) {
    const t0 = C[3], k = E.inOut(prog(t, T.vermelha - 0.25, T.vermelha + 0.7));
    let s = ceuTerra(1) + estrelas(t, 120, 6, 0.8) + sol(-600, -600, 1, 1) + lua(820, 300, 120, k);
    s += `<g>${montes({ cor: '#3A3444', rim: 0.4, rimCor: mix('#C8D0E8', '#E05A40', k) })}${cidade(640, HZ + 18, 0.9, t, 0)}${planicie(t, { racha: 1, chao: '#4A4450' })}${tinta('#7A2A2A', 0.45 * k)}</g>`;
    const z = lerp(1.15, 1.35, E.inOut(prog(t, t0, C[4]))) + empurra(t, T.vermelha, 0.06);
    return Q(olhar(s, lerp(920, 860, prog(t, t0, C[4])), lerp(430, 360, prog(t, t0, C[4])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 4a. as estrelas caem sobre a terra
  // O céu estrelado com a lua vermelha; em "caem" as estrelas riscam o céu e descem até o horizonte; a câmera desce
  // junto com elas.
  const QUEDA = Array.from({ length: 18 }, (_, i) => { const r = rng(400 + i * 7); return { x: -100 + r() * 2300, y: -250 + r() * 520, t0: 0.1 + r() * 1.3 + (i % 3) * 0.25, v: 0.8 + r() * 0.6, a: -0.4 + r() * 0.3, r: 4 + r() * 4 }; });
  function scEstrelas(t) {
    const t0 = C[4], tc = T.caem - 0.15;
    let s = ceuTerra(1) + estrelas(t, 120, 7, 1 - 0.6 * prog(t, tc, C[5])) + lua(820, 250, 90, 1);
    let rs = '';
    QUEDA.forEach((q) => {
      const ts = tc + q.t0 - 0.1, dt = t - ts;
      if (dt <= 0) { rs += `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="${f1(q.r * 0.8)}" fill="#FFF8E0"/>${brilho(q.x, q.y, q.r * 5, 0.4, 'jzGlowW')}`; return; }
      const dist = 260 * dt * q.v + 900 * dt * dt * q.v, ux = Math.sin(q.a), uy = Math.cos(q.a);
      let x = q.x + ux * dist, y = q.y + uy * dist;
      const chega = (HZ - 10 - q.y) / uy;
      if (dist >= chega) { const tb = dt - (Math.sqrt(260 * 260 * q.v * q.v + 4 * 900 * q.v * chega) - 260 * q.v) / (2 * 900 * q.v), fl = 1 - clamp(tb / 0.5); x = q.x + ux * chega; y = HZ - 10; if (fl > 0) rs += brilho(x, y, 90 * fl + 20, 0.8 * fl, 'jzGlowW'); return; }
      const len = Math.min(dist, 60 + 420 * dt), x0 = x - ux * len, y0 = y - uy * len;
      rs += `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFE6B0" stroke-width="${f1(q.r * 2.6)}" stroke-linecap="round" opacity="0.25"/><line x1="${f1(x0 + ux * len * 0.4)}" y1="${f1(y0 + uy * len * 0.4)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFF8E8" stroke-width="${f1(q.r * 1.1)}" stroke-linecap="round" opacity="0.9"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(q.r * 1.3)}" fill="#FFFFFF"/>`;
    });
    s += `<g style="mix-blend-mode:screen">${rs}</g>`;
    s += montes({ cor: '#3A3444', rim: 0.35, rimCor: '#E05A40' }) + cidade(640, HZ + 18, 0.9, t, 0) + planicie(t, { racha: 1, chao: '#4A4450' }) + tinta('#7A2A2A', 0.3);
    const [cx, cy, z] = cmv(t, tc, tc + 2.2, [960, 300, 1.12], [960, 470, 1.0]);
    return Q(olhar(s, cx, cy, z - 0.04 * prog(t, t0, tc)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 4b. como figos verdes caem da figueira
  // Corte em "figos": uma figueira num morro, no vento forte; os galhos balançam, as folhas viram e os figos verdes se
  // soltam e caem; a câmera acompanha a queda e afasta com o tranco do vento em "vento forte".
  const FIGOS = Array.from({ length: 16 }, (_, i) => { const r = rng(900 + i * 5); const a = r() * 2 * PI, d = Math.sqrt(r()); return { x: Math.cos(a) * 250 * d, y: -380 + Math.sin(a) * 120 * d + 40, cai: i < 12 ? 0.05 + i * 0.17 + r() * 0.1 : 99, rot: r() * 6 }; });
  const FOLHAS = Array.from({ length: 38 }, (_, i) => { const r = rng(1300 + i * 3); const a = r() * 2 * PI, d = Math.sqrt(r()); return { x: Math.cos(a) * 290 * d, y: -390 + Math.sin(a) * 150 * d, s: 0.8 + r() * 0.5, rot: -60 + r() * 120, cor: ['#3E6E36', '#4E8040', '#355E2E', '#5A8E46'][i % 4], ph: r() * 6, voa: i % 5 === 0 }; });
  function figueira(t, x, y, s, vt) {
    const sw = vt * (3 + 2.5 * Math.sin(t * 5.3)) + Math.sin(t * 2) * 1.2;
    let g = `<path d="M -26 0 C -20 -80 -34 -160 -16 -250 L 14 -250 C 6 -170 24 -90 28 0 Z" fill="#6A4E3A" ${stk(6)}/>`;
    g += `<path d="M -6 -230 C -60 -280 -120 -300 -190 -330 M 4 -240 C 60 -300 130 -320 200 -340 M 0 -250 C -6 -320 10 -380 -10 -440" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M -6 -230 C -60 -280 -120 -300 -190 -330 M 4 -240 C 60 -300 130 -320 200 -340 M 0 -250 C -6 -320 10 -380 -10 -440" fill="none" stroke="#6A4E3A" stroke-width="12" stroke-linecap="round"/>`;
    let folhas = '';
    FOLHAS.forEach((f, i) => {
      let fx = f.x, fy = f.y, rot = f.rot + vt * 18 * Math.sin(t * 9 + f.ph), op = 1;
      if (f.voa && t > T.vento) { const d = t - T.vento; fx += 700 * d; fy += -120 * d + 300 * d * d; rot += 400 * d; op = 1 - clamp(d / 1.2); }
      folhas += OP(op, `<use href="#qc10Folha" transform="translate(${f1(fx)} ${f1(fy)}) rotate(${f1(rot)}) scale(${r3(f.s)})" fill="${f.cor}" ${stk(4)}/>`);
    });
    let presos = '';
    FIGOS.forEach((f) => { if (t < T.figos + f.cai) presos += `<ellipse cx="${f1(f.x + Math.sin(t * 8 + f.rot) * 4 * vt)}" cy="${f1(f.y)}" rx="14" ry="17" fill="#8DB24E" ${stk(4)}/>`; });
    return G(x, y, s, g + `<g transform="rotate(${f1(sw)} 0 -250)">${folhas}${presos}</g>`);
  }
  function figosCaindo(t, x, y, s, chao) {
    let g = '';
    FIGOS.forEach((f) => {
      const ts = T.figos + f.cai, d = t - ts;
      if (d <= 0) return;
      let fx = x + f.x * s + 220 * d, fy = y + f.y * s + 0.5 * 2600 * d * d, rot = f.rot * 50 + d * 500;
      if (fy > chao) { fy = chao; fx = x + f.x * s + 220 * Math.sqrt((2 * (chao - y - f.y * s)) / 2600) + 30; rot = f.rot * 50; }
      g += `<ellipse cx="${f1(fx)}" cy="${f1(fy - 14 * s)}" rx="${f1(14 * s)}" ry="${f1(17 * s)}" fill="#8DB24E" ${stk(4 * s)} transform="rotate(${f1(rot)} ${f1(fx)} ${f1(fy - 14 * s)})"/>`;
    });
    return g;
  }
  function scFigueira(t) {
    const t0 = C[5], vt = 0.6 + 0.8 * clamp(prog(t, T.vento - 0.2, T.forte + 0.2));
    let s = ceuTerra(0.92) + estrelas(t, 60, 8, 0.4) + `<rect x="-1000" y="${HZ - 2}" width="4000" height="600" fill="#2E3248"/>` + montes({ cor: '#34303E' });
    s += `<path d="M -1000 860 C -300 800 500 760 960 770 C 1400 780 2200 820 3000 860 L 3000 1700 L -1000 1700 Z" fill="#4E5A3E" ${stk(6)}/>`;
    s += figueira(t, 960, 790, 1.15, vt) + figosCaindo(t, 960, 790, 1.15, 800);
    s += vento(t, { n: 9, op: 0.18 + 0.25 * clamp(prog(t, T.vento - 0.2, T.forte)), y0: 0, y1: 900, ang: 8, sp: 1700, cor: '#E6EEF8', seed: 23 });
    s += tinta('#3A3A5A', 0.3);
    const [cx, cy, z] = cmv(t, t0, T.caem2 + 0.6, [960, 330, 1.45], [1060, 600, 1.3]);
    const [sx, sy] = tremor(t, T.forte, 10, 0.6);
    const zz = z - 0.28 * E.inOut(prog(t, T.vento - 0.1, C[6] + 0.3));
    return Q(olhar(s, lerp(cx, 1000, prog(t, T.vento, C[6])), lerp(cy, 520, E.inOut(prog(t, T.vento, C[6]))), zz, sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 5a. o céu se enrola como um pergaminho
  // O céu estrelado (com a lua vermelha) se enrola de cima para baixo: um rolo azul-escuro desce e atrás dele fica o
  // vazio; a câmera desce junto.
  function scRolo(t) {
    const t0 = C[6], k = E.inOut(prog(t, T.ceu + 0.1, T.pergaminho + 0.55)), ry = lerp(-480, HZ - 150, k), rr = lerp(34, 110, k);
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="url(#qc10Vazio)"/>`;
    const cl = 'qc10Cl' + (UID++);
    s += `<clipPath id="${cl}"><rect x="-1000" y="${f1(ry)}" width="4000" height="2000"/></clipPath><g clip-path="url(#${cl})">${ceuTerra(1)}${estrelas(t, 140, 9, 1)}${lua(820, 250, 90, 1)}</g>`;
    s += montes({ cor: '#3A3444', rim: 0.35, rimCor: '#E05A40' }) + cidade(640, HZ + 18, 0.9, t, 0) + planicie(t, { racha: 1, chao: '#4A4450' }) + tinta('#7A2A2A', 0.25);
    // o rolo
    let rolo = `<rect x="-1000" y="${f1(ry - rr)}" width="4000" height="${f1(rr * 2)}" rx="${f1(rr)}" fill="url(#qc10Rolo)" ${stk(7)}/>`;
    for (let i = 1; i < 4; i++) rolo += `<path d="M -1000 ${f1(ry - rr + (rr * 2 * i) / 4)} L 3000 ${f1(ry - rr + (rr * 2 * i) / 4)}" stroke="#6A78B8" stroke-width="3" opacity="0.35"/>`;
    const r = rng(31);
    for (let i = 0; i < 40; i++) { const x = -900 + r() * 3800, ph = r() * 6 + t * 7, yy = ry + Math.sin(ph) * rr * 0.85; if (Math.cos(ph) > 0) rolo += `<circle cx="${f1(x)}" cy="${f1(yy)}" r="${f1(1.5 + r() * 2)}" fill="#F6F0DC" opacity="${r3(0.7 * Math.cos(ph))}"/>`; }
    rolo += `<path d="M -1000 ${f1(ry + rr + 4)} L 3000 ${f1(ry + rr + 4)}" stroke="#000" stroke-width="16" opacity="0.35"/>`;
    s += k > 0.001 ? rolo : '';
    const cy = lerp(260, 470, E.inOut(prog(t, T.ceu, T.pergaminho + 0.6))), z = lerp(1.1, 0.98, prog(t, t0, C[7]));
    return Q(olhar(s, 960, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 5b. montanhas e ilhas saem do lugar
  // Sem céu, só o vazio. Em "montanhas" a cordilheira inteira escorrega de lado, com tremor e poeira; em "ilhas" a
  // câmera corre para o mar e a ilha desliza para longe.
  function scMontes(t) {
    const t0 = C[7], km = E.inOut(prog(t, T.montanhas, T.montanhas + 1.3)), ki = E.inOut(prog(t, T.ilhas, T.lugar + 0.3));
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="url(#qc10Vazio)"/>`;
    s += `<ellipse cx="960" cy="${HZ}" rx="2400" ry="220" fill="#5A2A3A" opacity="0.35" filter="url(#qcBlur)"/>`;
    s += montes({ cor: '#4A3E52', rim: 0.6, rimCor: '#E8A0A0', dx: -320 * km, sk: Math.sin(km * PI) * 0.6 });
    s += poeira(t, T.montanhas, 0.45, 5, HZ - 30, 0.4);
    s += cidade(640, HZ + 18, 0.9, t, 0.6 * (1 - km * 0.5)) + planicie(t, { racha: 1, chao: '#3E3846', ilhaDx: 520 * ki, ilhaDy: -10 * Math.sin(ki * PI), ilhaCor: '#4A4A42', mar: '#26304A' });
    const [ax, ay] = tremor(t, T.montanhas, 24, 1.0), [bx, by] = tremor(t, T.saem, 18, 0.8), lx = Math.sin(t * 57) * 3, ly = Math.cos(t * 49) * 3;
    const [cx, cy, z] = cmv(t, T.ilhas - 0.25, T.ilhas + 0.35, [700, 470, 1.22], [2150, 640, 1.38], EZ.snap);
    return Q(olhar(s, cx + 60 * ki, cy, z, ax + bx + lx, ay + by + ly), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 6. e aí aparece gente
  // No escuro, a encosta de pedra com as bocas das cavernas; em "gente" aparecem as silhuetas correndo para elas.
  const BOCAS = [[430, 560, 120, 140], [1010, 500, 140, 160], [1560, 590, 110, 130]];
  const CORRE = Array.from({ length: 8 }, (_, i) => { const r = rng(700 + i * 11), b = BOCAS[i % 3]; return { de: i % 2 ? 2400 + r() * 300 : -500 - r() * 300, para: b[0] + (r() - 0.5) * 60, by: b[1] + b[3] * 0.6, t0: -0.5 + i * 0.2 + r() * 0.15, s: 0.4 + r() * 0.06, c: POVO(i * 3 + 1) }; });
  function encosta(t) {
    let s = `<path d="M -1000 ${HZ + 140} C -400 300 200 140 900 120 C 1500 110 2200 240 3000 420 L 3000 1700 L -1000 1700 Z" fill="#3A3240" ${stk(7)}/>`;
    s += `<path d="M -400 500 q 80 -40 160 -20 M 700 260 q 70 -30 150 -10 M 1700 330 q 90 -10 170 30 M 200 720 q 60 -30 140 0" fill="none" stroke="#5A4E62" stroke-width="6" stroke-linecap="round"/>`;
    BOCAS.forEach(([x, y, rx, ry], i) => { s += `<path d="${suave([[x - rx, y + ry * 0.6], [x - rx * 0.95, y - ry * 0.2], [x - rx * 0.5, y - ry * 0.85], [x + rx * 0.1, y - ry], [x + rx * 0.7, y - ry * 0.7], [x + rx, y], [x + rx * 0.9, y + ry * 0.6]], true)}" fill="#07050A" ${stk(7)}/>`; });
    s += `<path d="M -1000 860 C -300 820 600 830 1300 850 C 1900 870 2400 860 3000 840 L 3000 1700 L -1000 1700 Z" fill="#2A2430" ${stk(6)}/>`;
    return s;
  }
  function scGente(t) {
    const t0 = C[8], ta = T.aparece;
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="url(#qc10Vazio)"/><ellipse cx="960" cy="200" rx="1600" ry="200" fill="#6A2A3A" opacity="0.3" filter="url(#qcBlur)"/>`;
    s += encosta(t);
    let g = '';
    CORRE.forEach((c, i) => {
      const ts = ta + c.t0, p = prog(t, ts, ts + 1.6);
      if (t < ts || p >= 1) return;
      const x = lerp(c.de, c.para, E.inOut(Math.min(1, p * 1.25))), sobe = clamp((p - 0.7) / 0.3), y = lerp(860, c.by, E.inOut(sobe)), sc = c.s * (1 - 0.35 * sobe);
      g += OP(1 - clamp((p - 0.85) / 0.15), fig({ x, y, s: sc, c: c.c, t, walk: t * 15 + i, flip: c.de > c.para, noShadow: true, face: { look: [c.de > c.para ? -0.6 : 0.6, -0.2], wide: 0.3 } }).tudo);
    });
    s += sil(g, { op: 1, rim: 'pnRimF', dx: 4, dy: -3 });
    s += tinta('#2A2440', 0.25);
    const z = lerp(1.0, 1.16, E.inOut(prog(t, t0, C[9]))) + empurra(t, T.gente, 0.04);
    return Q(olhar(s, lerp(960, 1000, prog(t, t0, C[9])), lerp(560, 600, prog(t, t0, C[9])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 7. a fila: reis, príncipes, generais, ricos, poderosos, escravos e livres
  // Uma fila de figuras andando para a esquerda, para as cavernas, no escuro; a câmera corre de lado e para em cada uma
  // na palavra dela. No fim, o escravo e o livre lado a lado, e a câmera afasta e mostra todos indo para o mesmo lugar.
  const REI = { skin: '#C08A5C', hair: '#3A2A22', hairType: 'short', beard: true, beardLen: 18, robe: '#7A2436', sash: '#E0B84A', trim: '#E0B84A', shoe: '#3A2A1E', costume: 'rei', crown: true };
  const PRINCIPE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'cloth', cloth: '#3A5AA0', band: '#E0B84A', robe: '#2E4C8E', sash: '#E0B84A', trim: '#E0B84A', shoe: '#3A2A1E', costume: 'rei' };
  const GENERAL = { skin: '#A86B3C', hair: '#241A14', hairType: 'short', beard: true, beardLen: 8, robe: '#6A3A2A', sash: '#3A2A1E', shoe: '#2A2018', costume: 'guerreiro', helmet: true };
  const RICO = { skin: '#E0AC69', hair: '#5A4636', hairType: 'cloth', cloth: '#F2E6C8', band: '#E0B84A', beard: true, beardLen: 12, robe: '#5A2E6A', sash: '#E0B84A', trim: '#E0B84A', shoe: '#3A2A1E', costume: 'rainha', earrings: true };
  const PODEROSO = { skin: '#B98256', hair: '#8A8278', browCol: '#6A645C', hairType: 'short', robe: '#E8E0CC', toga: '#F4EEE0', listra: '#8E2F45', shoe: '#3A2A1E', costume: 'romano' };
  const ESCRAVO = { skin: '#8D5524', hair: '#1E1612', hairType: 'short', robe: '#8A7A62', sash: '#5A4A3A', shoe: '#8D5524', bare: true };
  const LIVRE = { skin: '#C68B59', hair: '#3A2A22', hairType: 'cloth', cloth: '#D8C3A0', band: '#6E5A3A', beard: true, beardLen: 10, robe: '#6E7444', sash: '#8A5A33', shoe: '#4A3222' };
  const FILA = [['rei', REI, 1000], ['principe', PRINCIPE, 1550], ['general', GENERAL, 2100], ['rico', RICO, 2650], ['poderoso', PODEROSO, 3200], ['escravo', ESCRAVO, 3700], ['livre', LIVRE, 3960]];
  const XF = Object.fromEntries(FILA.map(([n, , x]) => [n, x]));
  function fundoFila(t) {
    let s = `<rect x="-2000" y="-1400" width="7600" height="3600" fill="url(#qc10Vazio)"/><ellipse cx="1800" cy="300" rx="3000" ry="260" fill="#5A2A3A" opacity="0.3" filter="url(#qcBlur)"/>`;
    s += `<path d="M -2000 720 L -1200 380 L -700 300 L -200 360 L 300 460 L 700 560 L 1300 600 C 2400 610 3600 600 5600 590 L 5600 1800 L -2000 1800 Z" fill="#2E2836" ${stk(6)}/>`;
    s += [[-900, 520, 110], [-380, 470, 100], [180, 560, 95]].map(([x, y, r]) => `<path d="${suave([[x - r, y + r * 0.6], [x - r, y - r * 0.3], [x - r * 0.3, y - r], [x + r * 0.5, y - r * 0.8], [x + r, y], [x + r * 0.9, y + r * 0.6]], true)}" fill="#050307" ${stk(6)}/>`).join('');
    s += `<path d="M -2000 900 C 0 880 2000 900 5600 890 L 5600 1800 L -2000 1800 Z" fill="#24202A"/>`;
    return s;
  }
  function fila(t, t0, so) {
    let s = '';
    FILA.forEach(([n, c, x0], i) => {
      if (so && !so.includes(n)) return;
      const x = x0 - 28 * (t - t0) - (n === 'livre' ? 0 : 0), medo = 0.3 + 0.2 * Math.sin(t * 2 + i);
      s += fig({ x, y: 940, s: 0.8, c, t, walk: t * 6.5 + i * 1.3, flip: true, bob: 0,
        face: { look: [-0.55, -0.35], wide: medo, brow: [[-0.5, 0.4], [-0.5, 0.4]], blink: piscar(t, i + 2), curve: -0.2 } }).tudo;
    });
    return s;
  }
  function luzFila(s) { return s + tinta('#5A5478', 0.32) + `<g style="mix-blend-mode:screen"><ellipse cx="2400" cy="560" rx="2600" ry="500" fill="#4A4A7A" opacity="0.15"/></g>`; }
  function scFila1(t) {
    const t0 = C[9];
    let s = luzFila(fundoFila(t) + fila(t, C[9]));
    const cx = kf(t, [[t0, XF.rei - 260], [T.reis + 0.1, XF.rei - 40, EZ.snap], [T.principes - 0.1, XF.rei - 10], [T.principes + 0.2, XF.principe - 40, EZ.snap], [T.generais - 0.1, XF.principe - 10], [T.generais + 0.2, XF.general - 40, EZ.snap], [C[10], XF.general - 20]]) - 28 * (t - C[9]);
    const z = 1.32 + empurra(t, T.reis, 0.04) + empurra(t, T.principes, 0.04) + empurra(t, T.generais, 0.04);
    return Q(olhar(s, cx, 600, z), { vig: 1.15 });
  }
  function scFila2(t) {
    const t0 = C[10];
    let s = luzFila(fundoFila(t) + fila(t, C[9]));
    const cx = kf(t, [[t0, XF.rico - 120], [T.ricos + 0.15, XF.rico - 40, EZ.snap], [T.poderosos - 0.1, XF.rico - 10], [T.poderosos + 0.2, XF.poderoso - 40, EZ.snap], [C[11], XF.poderoso - 20]]) - 28 * (t - C[9]);
    const z = 1.45 + empurra(t, T.ricos, 0.04) + empurra(t, T.poderosos, 0.04);
    return Q(olhar(s, cx, 640, z), { vig: 1.15 });
  }
  function scFila3(t) {
    const t0 = C[11], k = E.inOut(prog(t, T.livres - 0.1, C[12] + 0.2));
    let s = luzFila(fundoFila(t) + fila(t, C[9]));
    const meio = (XF.escravo + XF.livre) / 2 - 28 * (t - C[9]);
    const [cx, cy, z] = [lerp(meio, 2050, k), lerp(620, 520, k), lerp(1.45, 0.52, k)];
    return Q(olhar(s, cx, cy, z + empurra(t, T.escravos, 0.04)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 8. dentro da caverna
  // A boca da caverna recortada na rocha (fill evenodd); lá fora, o vazio escuro e uma luz (o.luz) em (o.lx, o.ly).
  // a boca em arco: o chão reto em fy = my + 0.72 ry, a abóbada irregular por cima
  function boca(mx, my, rx, ry, seed = 3) {
    const r = rng(seed), fy = my + ry * 0.72, P = [[mx - rx, fy]];
    for (let i = 1; i < 12; i++) { const a = PI + (i / 12) * PI; P.push([mx + Math.cos(a) * rx * (0.9 + 0.16 * r()), fy + Math.sin(a) * ry * 1.6 * (0.86 + 0.16 * r())]); }
    P.push([mx + rx, fy]);
    return suave(P, false) + ' Z';
  }
  function caverna(t, o) {
    const { mx, my, rx, ry } = o, lz = o.luz || 0, bd = boca(mx, my, rx, ry, o.seed || 3), id = 'qc10R' + (UID++);
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="#090A18"/>` + estrelas(t, 50, 41, 0.9, my + ry);
    s += `<ellipse cx="${mx}" cy="${my + ry * 0.4}" rx="${rx * 2}" ry="${ry * 0.5}" fill="#5A2030" opacity="0.45" filter="url(#qcBlur)"/>`;
    s += `<path d="M -1000 ${my + ry * 0.45} L ${mx - 500} ${my + ry * 0.1} L ${mx - 150} ${my + ry * 0.3} L ${mx + 250} ${my - ry * 0.05} L ${mx + 700} ${my + ry * 0.3} L 3000 ${my + ry * 0.2} L 3000 1700 L -1000 1700 Z" fill="#0E0A12" ${stk(5)}/>`;
    if (o.fora) s += o.fora;
    if (lz > 0.01) s += `<g style="mix-blend-mode:screen"><circle cx="${o.lx ?? mx}" cy="${o.ly ?? my - ry * 0.5}" r="${f1(ry * 2.2)}" fill="url(#qcTrono)" opacity="${r3(lz)}"/></g>`;
    s += `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${mx}" cy="${my}" r="${f1(rx * 2.6)}"><stop offset="0.3" stop-color="${mix('#3A3040', '#6A5A50', lz * 0.6)}"/><stop offset="1" stop-color="#0E0A10"/></radialGradient>`;
    s += `<path d="M -1000 -900 H 3000 V 1700 H -1000 Z ${bd}" fill-rule="evenodd" fill="url(#${id})" ${stk(9)}/>`;
    s += `<path d="${bd}" fill="none" stroke="#FFE0A0" stroke-width="8" opacity="${r3(0.15 + 0.6 * lz)}"/>`;
    const fy = my + ry * 0.72;
    s += `<path d="M ${mx - rx} ${fy} L ${mx + rx} ${fy} L ${mx + rx * 2.6} 1600 L ${mx - rx * 2.6} 1600 Z" fill="#2E2634" ${stk(5)}/>`;
    s += `<path d="M ${mx - rx * 0.4} ${fy + 60} l -60 30 M ${mx + rx * 0.5} ${fy + 140} l 90 20 M ${mx - rx * 1.1} ${fy + 300} l -80 10" stroke="#463C4E" stroke-width="6" stroke-linecap="round"/>`;
    const r = rng(o.seed || 3);
    for (let i = 0; i < 14; i++) { const a = r() * 2 * PI, d = 1.25 + r() * 0.9, x = mx + Math.cos(a) * rx * d, y = my + Math.sin(a) * ry * d; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(30 + r() * 40)} ${f1(-10 + r() * 30)} ${f1(70 + r() * 60)} ${f1(10 + r() * 20)}" fill="none" stroke="#4A3E4E" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`; }
    // chão iluminado na frente da boca
    if (lz > 0.01) s += `<g style="mix-blend-mode:screen"><path d="M ${mx - rx * 0.8} ${fy} L ${mx + rx * 0.8} ${fy} L ${mx + rx * 2.0} 1500 L ${mx - rx * 2.0} 1500 Z" fill="url(#qc10Feixe)" opacity="${r3(0.5 * lz)}"/></g>`;
    return s;
  }
  const medo = (t, i, o = {}) => ({ look: o.look || [0, -0.6], wide: o.wide ?? 0.5, brow: [[-0.6, 0.5], [-0.6, 0.5]], blink: piscar(t, i + 1), curve: -0.3, open: o.open || 0, mouth: o.mouth, sweat: o.sweat });
  // 8a. "Todos se escondem nas cavernas": vistos de dentro, eles entram correndo pela boca e se encolhem nas paredes
  const ENTRAM = [[REI, 560, 0.0], [RICO, 1360, 0.25], [GENERAL, 760, 0.5], [ESCRAVO, 1180, 0.7], [PODEROSO, 420, 0.9]];
  function scEntram(t) {
    const t0 = C[12];
    let s = caverna(t, { mx: 960, my: 430, rx: 420, ry: 300, luz: 0.08, lx: 960, ly: 260 });
    let g = '';
    ENTRAM.forEach(([c, xf, d], i) => {
      const ts = T.todos - 0.2 + d, p = E.in(prog(t, ts, ts + 1.0));
      if (t < ts) return;
      const x = lerp(960 + (xf - 960) * 0.15, xf, p), y = lerp(640, 980, p), sc = lerp(0.24, 0.74, p), ag = E.out(prog(t, ts + 1.0, ts + 1.4));
      g += fig({ x, y, s: sc, c, t, walk: p < 1 ? t * 13 + i : null, squash: 0.14 * ag, lean: (xf < 960 ? -6 : 6) * ag, noShadow: true,
        face: medo(t, i, { look: [xf < 960 ? 0.6 : -0.6, -0.3] }), armL: ag > 0 ? { to: [-90, -200] } : undefined, armR: ag > 0 ? { to: [90, -200] } : undefined }).tudo;
    });
    s += sil(g, { op: 0.55, rim: 'pnRimQ', dx: 0, dy: -5, rimOp: 0.8 });
    s += tinta('#2A2440', 0.25);
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[13]))) + empurra(t, T.cavernas, 0.03);
    return Q(olhar(s, 960, lerp(520, 580, prog(t, t0, C[13])), z), { vig: 1.25 });
  }
  // 8b. "e gritam pras montanhas: Caiam sobre nós e escondam-nos": debaixo da rocha baixa, os braços para cima,
  // as bocas abertas no grito
  const GRITAM = [[REI, 620, 0.88, 0], [RICO, 980, 0.82, 0.12], [GENERAL, 1330, 0.88, 0.22]];
  function scGritam(t) {
    const t0 = C[13];
    let s = caverna(t, { mx: 960, my: 400, rx: 300, ry: 190, luz: 0.1, seed: 5 });
    s += `<path d="M -1000 -900 L 3000 -900 L 3000 220 C 2400 300 1800 150 1300 210 C 900 260 500 130 0 220 C -400 290 -800 200 -1000 240 Z" fill="#251E2A" ${stk(9)}/>`;
    s += `<path d="M -200 200 q 80 30 160 10 M 600 190 q 90 40 180 0 M 1500 180 q 70 30 150 10" fill="none" stroke="#4A3E4E" stroke-width="6" stroke-linecap="round"/>`;
    let g = '';
    GRITAM.forEach(([c, x, sc, d], i) => {
      const ts = T.gritam + d, sh = Math.sin(t * 13 + i) * 6;
      const mL = kf2(t, [[t0, [-104, -130]], [ts + 0.2, [-210, -280]], [ts + 0.55, [-140 + sh, -468]]]), mR = kf2(t, [[t0, [104, -130]], [ts + 0.2, [210, -280]], [ts + 0.55, [140 - sh, -468]]]);
      const grito = t > T.caiam - 0.05 ? 0.3 + 0.55 * bocaDe(t, L(8)) : 0.35 * clamp(prog(t, ts, ts + 0.3));
      g += fig({ x, y: 990, s: sc, c, t, squash: 0.04, lean: Math.sin(t * 3 + i) * 2, noShadow: true,
        face: medo(t, i, { look: [0, -0.85], open: grito, wide: 0.6 }), armL: { to: mL, hand: 'mitt' }, armR: { to: mR, hand: 'mitt' } }).tudo;
    });
    s += sil(g, { op: 0.35, rim: 'pnRimQ', dx: 0, dy: -5, rimOp: 0.7 });
    s += tinta('#2A2440', 0.2);
    const [sx, sy] = tremor(t, T.caiam, 8, 0.5);
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, C[14]))) + empurra(t, T.caiam, 0.04);
    return Q(olhar(s, 960, lerp(560, 520, prog(t, t0, C[14])), z, sx, sy), { vig: 1.25 });
  }
  // 8c. "da face daquele que está assentado no trono e da ira do Cordeiro!": de dentro, olhando para fora por trás
  // deles: a luz do trono sobe no céu em "trono", entra pela boca e cai sobre eles; em "Cordeiro", o Cordeiro pequeno
  // na luz; eles se encolhem.
  function scFace(t) {
    const t0 = C[14], kt = E.inOut(prog(t, T.face - 0.2, T.trono8 + 0.4)), ki = pulso(t, T.ira, 0.9), kc = E.out(prog(t, T.cordeiro8 - 0.2, T.cordeiro8 + 0.4));
    const fora = tronoLuz(960, 150, 0.26, t, { luz: kt, arco: kt, mar: 0 }) + OP(kc, cordeiro(960, 450, 0.2, t, { luz: 0.9 }));
    let s = caverna(t, { mx: 960, my: 330, rx: 470, ry: 300, luz: 0.2 + 0.6 * kt + 0.3 * ki, lx: 960, ly: 150, fora, seed: 8 });
    let g = '';
    [[REI, 560, 0], [GENERAL, 1000, 1], [RICO, 1400, 2]].forEach(([c, x, i]) => {
      const enc = 0.1 + 0.12 * kt + 0.06 * ki;
      g += costas({ x, y: 1110, s: 0.95, c, t, squash: enc, lean: (x - 960) * 0.008, noShadow: true, armL: { to: [-150, -250] }, armR: { to: [150, -250] } }).tudo;
      if (c.crown) g += coroinha(x, 1110 - 0.95 * (1 - enc) * 398 - 82, 1.9);
      if (c.helmet) g += G(x, 1110 - 0.95 * (1 - enc) * 398, 0.95, `<path d="M -110 -46 C -112 -132 -62 -166 0 -166 C 62 -166 112 -132 110 -46 Z" fill="url(#jzBronze)" ${stk(6.5)}/>`);
    });
    s += sil(g, { op: 0.75, rim: 'pnRimQ', dx: 0, dy: -6 });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 900, 900, 0.25 * kt + 0.3 * ki, 'jzGlowW')}</g>`;
    const [sx, sy] = tremor(t, T.ira, 14, 0.7);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[15]))) + empurra(t, T.trono8, 0.03);
    return Q(olhar(s, 960, lerp(560, 470, E.inOut(prog(t, t0, C[15]))), z, sx, sy) + clarao(0.35 * ki, '#FFF4D8'), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 9. um Cordeiro, e os poderosos escondidos dele
  // O mesmo lugar em três planos: o Cordeiro na luz, à direita; a montanha escura à esquerda, com a caverna e os
  // poderosos encolhidos lá dentro. A câmera vai do Cordeiro para a caverna e depois afasta e mostra a montanha.
  function mundoCordeiro(t) {
    let s = `<rect x="-1400" y="-1400" width="4800" height="3400" fill="url(#qc10Vazio)"/>`;
    s += `<g style="mix-blend-mode:screen"><circle cx="1500" cy="640" r="${f1(760 + 30 * Math.sin(t * 1.3))}" fill="url(#qcTrono)" opacity="0.75"/></g>`;
    s += `<path d="M -1400 850 C 0 830 1000 840 3400 860 L 3400 2000 L -1400 2000 Z" fill="#3A3240" ${stk(6)}/>`;
    s += `<g style="mix-blend-mode:screen"><ellipse cx="1500" cy="860" rx="700" ry="80" fill="#FFE6A8" opacity="0.35" filter="url(#qcBlur)"/></g>`;
    s += cordeiro(1500, 850, 0.78, t, { luz: 1, marca: 0.6, olha: -0.2 });
    // a montanha e a caverna
    s += `<path d="M -1400 860 L -1400 300 L -700 -100 L -250 -320 L 150 -260 L 520 40 L 860 480 L 1060 860 Z" fill="#2A2232" ${stk(8)}/>`;
    s += `<path d="M -250 -320 L 150 -260 L 520 40 L 360 20 L 120 -180 Z" fill="#3E344A"/><path d="M -250 -320 L 150 -260 L 520 40 L 860 480" fill="none" stroke="#FFD99A" stroke-width="6" opacity="0.4"/>`;
    const bd = suave([[180, 860], [170, 700], [260, 580], [420, 550], [580, 600], [660, 720], [670, 860]], true);
    s += `<path d="${bd}" fill="#0A070C" ${stk(7)}/>`;
    let g = '';
    [[REI, 300, 0], [GENERAL, 430, 1], [RICO, 555, 2]].forEach(([c, x, i]) => {
      g += fig({ x, y: 858, s: 0.42, c, t, squash: 0.18, lean: 4, noShadow: true, face: medo(t, i, { look: [0.8, -0.1], wide: 0.55 }), armL: { to: [-60, -230] }, armR: { to: [60, -230] } }).tudo;
    });
    s += `<g>${g}${tinta('#1A1626', 0.55)}</g>`;
    s += `<g style="mix-blend-mode:screen"><ellipse cx="640" cy="720" rx="200" ry="150" fill="#FFD99A" opacity="0.18" filter="url(#qcBlur)"/></g>`;
    return s;
  }
  function scCordeiro(t) {
    const t0 = C[15];
    const z = lerp(1.55, 1.72, E.inOut(prog(t, t0, C[16]))) + empurra(t, T.cordeiro9, 0.05);
    return Q(olhar(mundoCordeiro(t), 1480, 680, z), { vig: 1.1 });
  }
  function scPoderosos(t) {
    const t0 = C[16], k = EZ.snap(prog(t, t0, t0 + 0.45));
    const cx = lerp(1480, 430, k), cy = lerp(680, 720, k), z = lerp(1.72, 1.6, k) + 0.12 * E.inOut(prog(t, t0 + 0.45, C[17])) + empurra(t, T.poderosos9, 0.04);
    return Q(olhar(mundoCordeiro(t), cx, cy, z), { vig: 1.15 });
  }
  function scMontanha(t) {
    const t0 = C[17];
    const [cx, cy, z] = cmv(t, t0, T.esconder + 0.3, [430, 720, 1.72], [700, 380, 0.62]);
    return Q(olhar(mundoCordeiro(t), cx, cy, z - 0.03 * prog(t, T.esconder + 0.3, C[18])), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 10. "Quem poderá suportar?"
  // Close no rei na caverna, a luz de fora batendo de lado; os olhos para cima, suando; a boca pergunta com a voz.
  function scRei(t) {
    const t0 = C[18];
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="#1A1420"/>`;
    s += `<path d="M -1000 -900 L 3000 -900 L 3000 1700 L -1000 1700 Z" fill="#2A2230"/><path d="M 200 -100 q 120 60 260 20 M 1300 100 q 100 80 230 40 M 300 800 q 140 -40 280 10" fill="none" stroke="#3E3446" stroke-width="10" stroke-linecap="round"/>`;
    s += `<g style="mix-blend-mode:screen"><circle cx="1900" cy="300" r="900" fill="url(#qcTrono)" opacity="0.45"/></g>`;
    const fala = t > T.quem - 0.05 ? 0.5 * bocaDe(t, L(10)) : 0;
    const R = fig({ x: 960, y: 1060, s: 1.55, c: REI, t, bob: resp(t) * 2, lean: -2 + Math.sin(t * 9) * 0.6, noShadow: true,
      face: { look: [0.35, -0.9], wide: 0.55, brow: [[-0.7, 0.6], [-0.7, 0.6]], blink: piscar(t, 3) * 0.6, curve: -0.35, open: fala, sweat: true },
      armL: { to: [-40, -215] }, armR: { to: [40, -215] } });
    s += R.tudo + calor(1160, 420, 380, 0.45);
    s += tinta('#2A2440', 0.18);
    const z = lerp(1.0, 1.16, E.inOut(prog(t, t0, C[19]))) + empurra(t, T.quem, 0.05);
    return Q(olhar(s, 960, lerp(470, 430, prog(t, t0, C[19])), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 11a. João vê
  // A virada para a luz: João no escuro, e uma luz branca cresce no rosto dele; em "vê" os olhos abrem.
  function scJoao(t) {
    const t0 = C[19], k = E.inOut(prog(t, T.joao - 0.4, T.ve + 0.5)), ab = E.out(prog(t, T.ve - 0.1, T.ve + 0.3));
    let s = ceuApoc(t, { cor: '#5A4A8A', estrelas: 1 - k, nevoa: 0.4 });
    s += `<g style="mix-blend-mode:screen"><circle cx="1700" cy="200" r="${f1(700 + 500 * k)}" fill="url(#qcTrono)" opacity="${r3(0.15 + 0.8 * k)}"/></g>`;
    s += `<rect x="-1000" y="-900" width="4000" height="2600" fill="url(#qc10Gloria)" opacity="${r3(0.55 * k)}"/>`;
    const J = fig({ x: 860, y: 1020, s: 1.2, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.2 + 0.25 * k, lean: -1 - 2 * ab, noShadow: true,
      face: { look: [0.6, -0.45], wide: 0.45 * ab, brow: [[0.1, 0.5 * ab], [0.1, 0.5 * ab]], blink: piscar(t, 4) * (1 - ab), lid: 0.35 * (1 - ab), curve: 0.15 * ab, open: 0.12 * ab },
      armL: { to: [-104, -130] }, armR: { to: [104, -130] } });
    s += J.tudo + `<g style="mix-blend-mode:screen">${brilho(1000, 500, 420, 0.25 + 0.4 * k, 'jzGlowW')}</g>`;
    s += tinta('#2A2850', 0.35 * (1 - k));
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, C[20]))) + empurra(t, T.ve, 0.04);
    return Q(olhar(s, lerp(960, 920, prog(t, t0, C[20])), lerp(540, 500, prog(t, t0, C[20])), z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 11b a 14. a grande multidão de branco
  // Fileiras em perspectiva: as da frente com o figurante (de frente) ou de costas, as do meio simples, e o fundo como
  // uma faixa de gente miúda (pattern). Todos de veste branca, peles diferentes, palmas na mão (Ap 7:9).
  const VESTE = ['#FBF8F0', '#F6F2E8', '#FFFFFF'];
  const PESSOA = (i) => { const p = POVO(i); return { ...p, robe: VESTE[i % 3], sash: '#EDE6D6', cloth: ['#FFFFFF', '#F2EDE2', '#EAE4D8'][i % 3], band: ['#D8CFC0', '#C9B48E', '#E0B84A'][i % 3], skin: PELE[(i * 7 + 3) % 6], hairType: ['cloth', 'short', 'wild', 'short', 'cloth'][i % 5] }; };
  const palma = (x, y, s, rot = 0) => {
    let fl = '';
    for (let k = 0; k < 7; k++) { const yy = -36 - k * 18, l = 30 - k * 3; fl += `M ${f1(2 - k * 0.8)} ${yy} l ${-l} ${-l * 0.55} M ${f1(2 - k * 0.8)} ${yy} l ${l} ${-l * 0.55} `; }
    return G(x, y, s, `<path d="M 0 0 C 6 -60 4 -120 -6 -170 ${fl}" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M 0 0 C 6 -60 4 -120 -6 -170 ${fl}" fill="none" stroke="#5E9A3E" stroke-width="6" stroke-linecap="round"/>`, rot);
  };
  // de costas: veste, cabeça (cabelo ou pano), braços levantados com b (0 a 1) e a palma na mão direita
  function pessoaC(x, y, s, c, b, palm, t, i) {
    const a = (20 + b * 140) * PI / 180, hx = 46 + Math.sin(a) * 60, hy = -172 + Math.cos(a) * 74;
    let g = `<path d="M -50 -186 Q -50 -200 -30 -200 L 30 -200 Q 50 -200 50 -186 L 64 -12 Q 64 0 52 0 L -52 0 Q -64 0 -64 -12 Z" fill="${c.robe}" ${stk(5)}/>`;
    for (const sd of [-1, 1]) g += `<line x1="${sd * 46}" y1="-170" x2="${f1(sd * hx)}" y2="${f1(hy)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${sd * 46}" y1="-170" x2="${f1(sd * hx)}" y2="${f1(hy)}" stroke="#ECE6DA" stroke-width="18" stroke-linecap="round"/><circle cx="${f1(sd * hx)}" cy="${f1(hy)}" r="13" fill="${c.skin}" ${stk(4)}/>`;
    const hc = c.hairType === 'cloth' ? c.cloth : c.hair;
    g += `<circle cx="0" cy="-238" r="46" fill="${hc}" ${stk(5)}/>`;
    if (c.hairType === 'cloth') g += `<path d="M -46 -226 C -20 -214 20 -214 46 -226" stroke="${c.band}" stroke-width="7" fill="none"/>`;
    if (palm) g += palma(hx, hy, 1, 8 + Math.sin(t * 1.5 + i) * 6);
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)})">${g}</g>`;
  }
  function pessoaF(x, y, s, c, b, palm, t, i) {
    let g = figP(x, y, s, c, t, { bracos: b, olhar: Math.sin(i * 1.7) * 0.6 });
    if (palm) { const a = (20 + b * 140) * PI / 180; g += palma(x + (46 + Math.sin(a) * 60) * s, y + (-172 + Math.cos(a) * 74) * s, s, 8 + Math.sin(t * 1.5 + i) * 6); }
    return g;
  }
  const padrao = (id, sc, costas) => `<pattern id="${id}" width="40" height="34" patternUnits="userSpaceOnUse" patternTransform="scale(${sc})"><path d="M 3 34 L 6 16 L 16 16 L 19 34 Z" fill="#FBF8F0"/><circle cx="11" cy="11" r="6" fill="${costas ? '#3A2A22' : '#B98256'}"/><path d="M 23 31 L 26 13 L 36 13 L 39 31 Z" fill="#F2EEE4"/><circle cx="31" cy="8" r="6" fill="${costas ? '#5A4636' : '#E0AC69'}"/><path d="M 31 13 l 4 -12" stroke="#5E9A3E" stroke-width="3"/></pattern>`;
  // o.costas, o.hz (onde termina a multidão), o.yf (fileira da frente), o.ver: [xmin, xmax], o.bracos (0 a 1),
  // o.dmin (pula as fileiras mais perto), o.brilho (veste brilhando, 0 a 1)
  function povo(t, o) {
    const hz = o.hz, yf = o.yf, [x0, x1] = o.ver, cos = !!o.costas, b = o.bracos ?? 0.45, dmin = o.dmin || 1;
    const yd = (d) => hz + (yf - hz) / d;
    const id1 = 'qc10P' + (UID++), id2 = 'qc10P' + (UID++);
    let s = padrao(id1, 0.55, cos) + padrao(id2, 0.9, cos);
    s += `<rect x="-3000" y="${f1(hz - 6)}" width="9000" height="${f1(yd(9) - hz + 30)}" fill="url(#${id1})"/>`;
    s += `<rect x="-3000" y="${f1(yd(9) - 14)}" width="9000" height="${f1(yd(6.5) - yd(9) + 30)}" fill="url(#${id2})"/>`;
    // fileiras do meio (simples) e da frente (detalhadas), de trás para a frente
    const fil = [6.5, 5.3, 4.3, 3.5, 2.85, 2.3, 1.9, 1.55, 1.27, 1.04].filter((d) => d >= dmin - 0.001);
    fil.forEach((d, fi) => {
      const y = yd(d), sc = 1 / d, sp = 150 * sc, off = (fi * 53) % sp, detalhe = d < 2.6;
      const k0 = Math.floor((x0 - 960 - off) / sp) - 1, k1 = Math.ceil((x1 - 960 - off) / sp) + 1;
      for (let k = k0; k <= k1; k++) {
        const i = Math.abs(k * 13 + fi * 7) + fi * 31, x = 960 + off + k * sp + Math.sin(i * 2.3) * sp * 0.2, yy = y + Math.sin(i * 1.3) * 6 * sc, c = PESSOA(i);
        const br = typeof b === 'function' ? b(i) : b * (0.7 + 0.3 * Math.sin(i * 0.9)), pm = i % 3 !== 1;
        if (detalhe) s += cos ? pessoaC(x, yy, sc, c, br, pm, t, i) : pessoaF(x, yy, sc, c, br, pm, t, i);
        else s += `<g transform="translate(${f1(x)} ${f1(yy)}) scale(${r3(sc)})"><path d="M -52 0 L -46 -190 L 46 -190 L 52 0 Z" fill="${c.robe}" ${stk(6)}/><circle cx="0" cy="-236" r="48" fill="${cos ? (c.hairType === 'cloth' ? c.cloth : c.hair) : c.skin}" ${stk(6)}/>${pm ? `<path d="M 60 -150 L 70 -330" stroke="#5E9A3E" stroke-width="14" stroke-linecap="round"/>` : ''}</g>`;
      }
      if ((o.brilho || 0) > 0.01 && d < 3) s += `<g style="mix-blend-mode:screen"><rect x="-3000" y="${f1(y - 200 * sc)}" width="9000" height="${f1(200 * sc)}" fill="#FFFFFF" opacity="${r3(0.18 * o.brilho)}"/></g>`;
    });
    return s;
  }
  const vista = (cx, z) => [cx - 960 / z - 150, cx + 960 / z + 150];
  // de frente: o céu de glória atrás deles (a luz do trono vem de onde está a câmera)
  function mundoFrente(t, cx, z, o = {}) {
    let s = `<rect x="-3000" y="-2000" width="9000" height="5000" fill="url(#qc10Gloria)"/>`;
    s += `<g style="mix-blend-mode:screen">${raiosLuz(t, 960, -900, 0.8, 1.4, 11, 2200)}</g>`;
    s += povo(t, { hz: 470, yf: 1150, ver: vista(cx, z), bracos: o.bracos, brilho: o.brilho, dmin: o.dmin });
    s += `<g style="mix-blend-mode:screen"><rect x="-3000" y="-2000" width="9000" height="5000" fill="#FFE9B0" opacity="0.08"/></g>`;
    return s;
  }
  // de costas: o trono de luz e o Cordeiro lá na frente, a multidão de pé diante deles
  function mundoTrono(t, cx, z, o = {}) {
    let s = `<rect x="-3000" y="-2000" width="9000" height="5000" fill="url(#qc10Gloria)"/>`;
    s += tronoLuz(960, 240, 0.6, t, { luz: 1, arco: 0.9, mar: 0.8 });
    s += cordeiro(960, 455, 0.4, t, { luz: 0.6 + 0.4 * (o.cord || 0), marca: 0.5 });
    s += povo(t, { hz: 540, yf: 1180, ver: vista(cx, z), costas: true, bracos: o.bracos, brilho: o.brilho });
    return s;
  }
  // 11b. "uma grande multidão que ninguém podia contar": a câmera começa perto de alguns e afasta muito
  function scMultidao(t) {
    const t0 = C[20], k = E.inOut(prog(t, t0 + 0.1, T.contar + 0.35));
    const cx = 960, cy = lerp(800, 560, k), z = Math.exp(lerp(Math.log(2.1), Math.log(0.5), k));
    return Q(olhar(mundoFrente(t, cx, z), cx, cy, z), { vig: 0.9 });
  }
  // 11c. "de todas as nações, tribos, povos e línguas": a câmera corre de lado pelos rostos da frente
  function scNacoes(t) {
    const t0 = C[21], k = E.inOut(prog(t, t0, C[22]));
    const cx = lerp(200, 1750, k), z = 1.65 + empurra(t, T.nacoes, 0.03) + empurra(t, T.tribos, 0.03) + empurra(t, T.povos, 0.03) + empurra(t, T.linguas, 0.03);
    return Q(olhar(mundoFrente(t, cx, z, { bracos: 0.5 }), cx, 850, z), { vig: 0.9 });
  }
  // 11d. "de pé diante do trono e do Cordeiro, com vestes brancas": por trás da multidão, a câmera sobe até o trono
  function scDiante(t) {
    const t0 = C[22], kc = pulso(t, T.cordeiro11, 0.9);
    const [cx, cy, z] = cmv(t, t0, T.trono11 + 0.3, [960, 880, 1.45], [960, 470, 1.0]);
    const zz = z + empurra(t, T.cordeiro11, 0.06) - 0.08 * E.inOut(prog(t, T.vestes11 - 0.2, C[23]));
    return Q(olhar(mundoTrono(t, cx, zz, { cord: kc, brilho: E.inOut(prog(t, T.vestes11 - 0.2, T.brancas + 0.4)) }), cx, cy, zz), { vig: 0.9 });
  }
  // 12a. "Um ancião explica quem são:": o ancião (veste branca e coroa de ouro) fala ao João, com a multidão atrás
  function scAnciao(t) {
    const t0 = C[23];
    const [cx, cy, z] = cmv(t, t0, T.quem12, [780, 600, 1.25], [990, 590, 1.08]);
    let s = mundoFrente(t, cx, z, { dmin: 2.3 });
    const fala = t > T.explica - 0.05 ? 0.4 * bocaDe(t, L(12)) : 0;
    const mao = kf2(t, [[t0, [104, -136]], [T.explica, [200, -220]], [T.quem12 + 0.3, [205, -300]], [C[24], [190, -280]]]);
    const A = fig({ x: 700, y: 960, s: 0.84, c: ANCIAO(0), t, bob: resp(t) * 2, lean: 1,
      face: { look: [0.8, 0], blink: piscar(t, 6), curve: 0.15, open: fala }, armR: { to: mao, hand: 'mitt' }, armL: { to: [-104, -130] } });
    const J = fig({ x: 1260, y: 960, s: 0.84, c: JOAO_V, t, bob: resp(t, 1) * 2, cloakWind: 0.15,
      face: { look: [-0.8, 0.05], blink: piscar(t, 2), wide: 0.15, curve: 0.05 }, armL: { to: [-104, -130] }, armR: { to: [104, -130] } });
    s += A.tudo + J.tudo;
    return Q(olhar(s, cx, cy, z + empurra(t, T.anciao, 0.03)), { vig: 0.95 });
  }
  // 12b. "os que lavaram as suas vestes": perto das vestes brancas da frente, que vão clareando
  function scVestes(t) {
    const t0 = C[24], k = E.inOut(prog(t, T.lavaram - 0.2, C[25] + 0.3));
    const cx = lerp(700, 1150, E.inOut(prog(t, t0, C[25]))), z = lerp(1.35, 1.5, prog(t, t0, C[25]));
    return Q(olhar(mundoFrente(t, cx, z, { bracos: 0.35, brilho: k }), cx, lerp(960, 920, prog(t, t0, C[25])), z), { vig: 0.9 });
  }
  // 12c. "e as branquearam no sangue do Cordeiro": por trás, as vestes brilham brancas e a câmera sobe até o Cordeiro
  function scBranquearam(t) {
    const t0 = C[25], kb = E.out(prog(t, T.branquearam - 0.1, T.branquearam + 0.6)), kc = pulso(t, T.cordeiro12, 1.0);
    const [cx, cy, z] = cmv(t, t0 + 0.3, T.cordeiro12 + 0.2, [960, 900, 1.4], [960, 370, 1.5]);
    return Q(olhar(mundoTrono(t, cx, z, { cord: kc, brilho: 1 + kb, bracos: 0.4 }), cx, cy, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 13. o fecho em dois tempos
  // 13a. "Os reis se escondem do Cordeiro.": no escuro da caverna, o rei e o príncipe cobrem o rosto; lá fora, a luz.
  function scEscondidos(t) {
    const t0 = C[26];
    let s = caverna(t, { mx: 960, my: 300, rx: 330, ry: 210, luz: 0.55, lx: 960, ly: 260, seed: 12, fora: cordeiro(960, 400, 0.2, t, { luz: 1 }) });
    let g = '';
    [[REI, 720, 0], [PRINCIPE, 1210, 1]].forEach(([c, x, i]) => {
      const ts = T.escondem13 - 0.3 + i * 0.15;
      const mL = kf2(t, [[t0, [-120, -200]], [ts, [-190, -260]], [ts + 0.5, [-34, -392]]]), mR = kf2(t, [[t0, [120, -200]], [ts, [190, -260]], [ts + 0.5, [34, -392]]]);
      g += fig({ x, y: 860, s: 0.82, c, t, squash: 0.12 + 0.05 * E.inOut(prog(t, ts, ts + 0.5)), lean: (x < 960 ? 3 : -3), noShadow: true,
        face: medo(t, i, { look: [0, 0.3], wide: 0.3 }), armL: { to: mL, hand: 'mitt', front: true }, armR: { to: mR, hand: 'mitt', front: true } }).tudo;
    });
    s += sil(g, { op: 0.6, rim: 'pnRimQ', dx: 0, dy: -5 });
    s += tinta('#1A1626', 0.35);
    const z = lerp(1.04, 1.16, E.inOut(prog(t, t0, C[27])));
    return Q(olhar(s, 960, lerp(560, 600, prog(t, t0, C[27])), z), { vig: 1.35 });
  }
  // 13b. "Essa multidão fica de pé na frente dele.": a multidão de pé na luz, as palmas sobem em "pé"; a câmera sobe
  // até o Cordeiro e o trono e abre.
  function scDePe(t) {
    const t0 = C[27], kp = E.out(prog(t, T.pe13 - 0.2, T.pe13 + 0.5));
    const [cx, cy, z] = cmv(t, t0, T.frente + 0.4, [960, 820, 1.35], [960, 470, 0.92]);
    const zz = z - 0.04 * prog(t, T.frente + 0.4, C[28]) + empurra(t, T.essa, 0.04);
    return Q(olhar(mundoTrono(t, cx, zz, { bracos: lerp(0.3, 0.75, kp), cord: pulso(t, T.frente, 1.0) }), cx, cy, zz), { vig: 0.85 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scCartao, ref: [[seg(L(0)), 'Apocalipse 6:12']], cut: true },
    { a: C[1], b: C[2], f: scTerremoto, ref: null, cut: true },
    { a: C[2], b: C[3], f: scSol, ref: null, cut: true },
    { a: C[3], b: C[4], f: scLua, ref: null, cut: true },
    { a: C[4], b: C[5], f: scEstrelas, ref: [[seg(L(4)), 'Apocalipse 6:13']], cut: true },
    { a: C[5], b: C[6], f: scFigueira, ref: null, cut: true },
    { a: C[6], b: C[7], f: scRolo, ref: [[seg(L(5)), 'Apocalipse 6:14']], cut: true },
    { a: C[7], b: C[8], f: scMontes, ref: null, cut: true },
    { a: C[8], b: C[9], f: scGente, ref: [[seg(L(6)), 'Apocalipse 6:15']], cut: true },
    { a: C[9], b: C[10], f: scFila1, ref: null, cut: true },
    { a: C[10], b: C[11], f: scFila2, ref: null, cut: true },
    { a: C[11], b: C[12], f: scFila3, ref: null, cut: true },
    { a: C[12], b: C[13], f: scEntram, ref: [[seg(L(8)), 'Apocalipse 6:16']], cut: true },
    { a: C[13], b: C[14], f: scGritam, ref: null, cut: true },
    { a: C[14], b: C[15], f: scFace, ref: null, cut: true },
    { a: C[15], b: C[16], f: scCordeiro, ref: null, cut: true },
    { a: C[16], b: C[17], f: scPoderosos, ref: null, cut: true },
    { a: C[17], b: C[18], f: scMontanha, ref: null, cut: true },
    { a: C[18], b: C[19], f: scRei, ref: [[seg(L(10)), 'Apocalipse 6:17']], cut: true },
    { a: C[19], b: C[20], f: scJoao, ref: [[seg(L(11)), 'Apocalipse 7:9']], cut: true },
    { a: C[20], b: C[21], f: scMultidao, ref: null, cut: true },
    { a: C[21], b: C[22], f: scNacoes, ref: null, cut: true },
    { a: C[22], b: C[23], f: scDiante, ref: null, cut: true },
    { a: C[23], b: C[24], f: scAnciao, ref: [[seg(L(12)), 'Apocalipse 7:14']], cut: true },
    { a: C[24], b: C[25], f: scVestes, ref: null, cut: true },
    { a: C[25], b: C[26], f: scBranquearam, ref: null, cut: true },
    { a: C[26], b: C[27], f: scEscondidos, ref: null, cut: true },
    { a: C[27], b: C[28], f: scDePe, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha
    [T.selo, 'carimbo', 0.45], [T.selo + 0.05, 'tambor', 0.45],
    // 1. o terremoto
    [C[1] - 0.05, 'trovao', 0.4], [T.terremoto, 'pedras', 0.55], [T.terremoto + 0.05, 'baque', 0.4],
    // 2. o sol escurece
    [T.escuro - 0.3, 'riser', 0.3], [T.negra, 'sino_grave', 0.38],
    // 3. a lua vermelha
    [T.vermelha, 'coracao', 0.4],
    // 4. as estrelas e a figueira
    [T.caem - 0.1, 'whoosh2', 0.35], [T.terra4, 'baque', 0.3],
    [C[5], 'vento_a', 0.4, C[6] - C[5]], [T.figos + 0.1, 'folhas', 0.4], [T.vento, 'whoosh2', 0.3],
    // 5. o céu se enrola; os montes e as ilhas
    [T.enrola - 0.15, 'pergaminho', 0.5], [T.montanhas, 'pedras', 0.5], [T.montanhas + 0.05, 'trovao', 0.35], [T.ilhas, 'agua', 0.35],
    // 6. a gente correndo
    [T.aparece, 'passos_terra', 0.4],
    // 7. a fila andando
    [C[9], 'passos_terra', 0.22, C[12] - C[9]], [C[9] - 0.1, 'whoosh2', 0.25], [T.livres, 'whoosh2', 0.28],
    // 8. a caverna: o grito, o trono, a ira
    [T.escondem, 'passos_b', 0.35], [T.gritam, 'clamor', 0.5], [T.trono8 - 0.2, 'ceu_abre', 0.4], [T.ira, 'trovao', 0.45],
    // 9. o Cordeiro e os poderosos
    [T.cordeiro9, 'sino_grave', 0.3], [C[16], 'whoosh2', 0.38], [T.montanha9, 'pedras', 0.25],
    // 10. "Quem poderá suportar?"
    [T.quem, 'coracao', 0.45],
    // 11. a virada para a luz e a multidão
    [T.joao - 0.3, 'riser', 0.3], [T.ve, 'ceu_abre', 0.45], [T.multidao, 'multidao', 0.38, C[23] - T.multidao], [T.trono11, 'sino_grave', 0.3],
    // 12. o ancião
    [T.explica, 'pano', 0.28], [T.branquearam, 'tinido_a', 0.35],
    // 13. os reis no escuro; a multidão de pé
    [C[26] - 0.1, 'whoosh2', 0.3], [T.escondem13, 'pano', 0.3], [T.essa - 0.1, 'ceu_abre', 0.45], [T.pe13, 'multidao', 0.35, C[28] - T.pe13],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 11
// Bloco 11: o sétimo selo (Ap 8:1-5), de LIMITES[10] a LIMITES[11]. O clímax: o último selo racha em close e a luz sai;
// montagem rápida do que veio antes (trovão, os quatro cavalos, o terremoto, as estrelas caindo) que desacelera até
// parar; o céu do trono parado, sem som; os anciãos com as harpas abaixadas; o cartão "silêncio no céu" (só em Ap 8:1);
// a luz do altar acende; o anjo com o incensário junto ao altar; o incenso; a fumaça sobe com as orações até a luz do
// trono; as taças de ouro (Ap 5:8) e o "até quando" debaixo do altar (Ap 6:10) em memória; a fumaça brilha na luz; o
// anjo enche o incensário com fogo do altar e lança sobre a terra: trovões, vozes, relâmpagos e um terremoto (Ap 8:5).
const BLOCO_11 = (() => {
  const K = 11;
  const L = (j) => PARTS[K - 1] + j;
  const T = {
    rompe: pw(L(0), 'rompe'), setimo: pw(L(0), 'sétimo'), selo: pw(L(0), 'selo'),
    trovao: pw(L(1), 'trovão'), quatro: pw(L(1), 'quatro'), terremoto1: pw(L(1), 'terremoto'), estrelas: pw(L(1), 'estrelas'),
    vem: pw(L(1), 'vem'), isto: pw(L(1), 'isto'),
    silencio2: pw(L(2), 'silêncio'), nada: pw(L(3), 'nada'),
    silencio4: pw(L(4), 'silêncio'), ceu4: pw(L(4), 'céu'), aqui: pw(L(4), 'aqui'),
    calou: pw(L(5), 'calou'),
    diz6: pw(L(6), 'diz'), acontece: pw(L(6), 'acontece'),
    anjo7: pw(L(7), 'anjo'), incensario7: pw(L(7), 'incensário'), pe: pw(L(7), 'pé'), altar7: pw(L(7), 'altar'), diante7: pw(L(7), 'diante'),
    recebe: pw(L(8), 'recebe'), incenso8: pw(L(8), 'incenso'), oracoes8: pw(L(8), 'orações'), santos8: pw(L(8), 'santos'),
    sobe: pw(L(9), 'sobe'), deus9: pw(L(9), 'deus'), fumaca9: pw(L(9), 'fumaça'), oracoes9: pw(L(9), 'orações'),
    tacas: pw(L(10), 'taças'), ate: pw(L(10), 'até'), debaixo: pw(L(10), 'debaixo'),
    sumido: pw(L(11), 'sumido'), estavam: pw(L(11), 'estavam'), trono11: pw(L(11), 'trono'),
    enche: pw(L(12), 'enche'), fogo: pw(L(12), 'fogo'), lanca: pw(L(12), 'lança'), terra: pw(L(12), 'terra'),
    trovoes: pw(L(12), 'trovões'), vozes: pw(L(12), 'vozes'), relampagos: pw(L(12), 'relâmpagos'), terremoto: pw(L(12), 'terremoto'),
  };
  const C = [LIMITES[K - 1], at(L(1)), T.quatro, T.terremoto1, T.estrelas, at(L(2)), at(L(3)), at(L(4)), at(L(5)), at(L(6)),
    at(L(7)), at(L(8)), at(L(9)), at(L(10)), pw(L(10), 'e', -0.15), at(L(11)), at(L(12)), pw(L(12), 'sobre'), T.trovoes,
    T.relampagos, T.terremoto, LIMITES[K]];

  // ---------------------------------------------------------------- peças locais
  // relâmpago em zigue-zague de (x0, y0) a (x1, y1); op: o clarão (0 a 1)
  function raio(x0, y0, x1, y1, seed, op, w = 1) {
    if (op <= 0.01) return '';
    const r = rng(seed), P = [], n = 9;
    for (let i = 0; i <= n; i++) { const u = i / n; P.push([lerp(x0, x1, u) + (i && i < n ? (r() - 0.5) * 140 : 0), lerp(y0, y1, u)]); }
    const br = [P[4], [P[4][0] + 120 + r() * 80, P[4][1] + 120], [P[4][0] + 170 + r() * 60, P[4][1] + 240]];
    const d = M_(P), d2 = M_(br);
    return OP(op, `<g style="mix-blend-mode:screen"><path d="${d}" fill="none" stroke="#9FB8FF" stroke-width="${f1(40 * w)}" opacity="0.35" filter="url(#njBlur)" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${f1(8 * w)}" stroke-linejoin="round"/><path d="${d2}" fill="none" stroke="#FFFFFF" stroke-width="${f1(4 * w)}" stroke-linejoin="round"/></g>`);
  }
  // chão escuro da terra com os morros; crack (0 a 1): a fenda do terremoto abrindo no meio
  function terraNoite(t, o = {}) {
    let s = ceuApoc(t, { cor: o.cor || '#5A2A3A', nevoa: 0.55, estrelas: o.estrelas ?? 0.5, seed: o.seed || 33 });
    s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="640" rx="1500" ry="170" fill="${o.cor || '#5A2A3A'}" opacity="0.55" filter="url(#qcBlur)"/></g>`;
    s += montanhas(t, { hora: 'noite', y: 640, alto: 1.1, seed: 71 });
    s += `<path d="M -700 640 C 0 620 900 660 2620 630 L 2620 1600 L -700 1600 Z" fill="#2A2430" ${stk(6)}/>`;
    const cr = o.crack || 0;
    if (cr > 0.01) {
      const P = [[260, 730], [480, 690], [680, 735], [860, 670], [1030, 720], [1210, 660], [1390, 710], [1640, 675]];
      const w = 26 * cr, n = Math.max(2, Math.ceil(cr * P.length)), p = P.slice(0, n);
      const top = p.map(([x, y]) => [x, y - w]), bot = p.map(([x, y]) => [x, y + w]).reverse();
      s += `<path d="${M_(top.concat(bot))} Z" fill="#0A0608" ${stk(5)}/>`;
      s += `<g style="mix-blend-mode:screen">${p.map(([x, y]) => brilho(x, y, 60 * cr, 0.25 * cr, 'pnLuzQ')).join('')}</g>`;
    }
    return s;
  }
  // as pedras que pulam no tremor
  function pedrinhas(t, t0, n, seed, x0, x1, y) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = lerp(x0, x1, r()), d = r() * 0.5, h = 40 + r() * 90, u = (t - t0 - d) * 2.2;
      const yy = u > 0 ? y - Math.abs(Math.sin(u * PI)) * h * Math.exp(-u * 0.8) : y;
      s += `<ellipse cx="${f1(x)}" cy="${f1(yy - 10)}" rx="${f1(12 + r() * 16)}" ry="${f1(8 + r() * 10)}" fill="#5A5060" ${stk(4)}/>`;
    }
    return s;
  }
  // coluna de fumaça (com as orações) de (x0, y0) até (x1, y1); k (0 a 1): até onde já subiu; ouro (0 a 1): o brilho dourado
  function coluna(t, x0, y0, x1, y1, k, ouro = 0) {
    if (k <= 0.01) return '';
    const P = [];
    for (let i = 0; i <= 8; i++) { const u = i / 8; P.push([lerp(x0, x1, u) + Math.sin(t * 1.1 + u * 7) * 26 * (0.4 + u), lerp(y0, y1, u)]); }
    const d = suave(P), cor = mix('#EDE6F2', '#FFE7A0', ouro);
    let g = `<path d="${d}" pathLength="1" stroke-dasharray="${r3(k)} 2" fill="none" stroke="${cor}" stroke-width="96" stroke-linecap="round" opacity="${r3(0.38 + 0.2 * ouro)}" filter="url(#qcBlur)"/>`;
    g += `<path d="${d}" pathLength="1" stroke-dasharray="${r3(k)} 2" fill="none" stroke="${cor}" stroke-width="30" stroke-linecap="round" opacity="${r3(0.6 + 0.3 * ouro)}" filter="url(#njBlur)"/>`;
    g += `<path d="${d}" pathLength="1" stroke-dasharray="${r3(k)} 2" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.35 + 0.4 * ouro)}"/>`;
    // pontos de luz subindo dentro da fumaça (as orações)
    for (let i = 0; i < 10; i++) {
      const u = ((t * 0.12 + i / 10) % 1) * k, x = lerp(x0, x1, u) + Math.sin(t * 1.1 + u * 7) * 26 * (0.4 + u), y = lerp(y0, y1, u);
      g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 + 3 * ouro)}" fill="#FFE9A8" opacity="${r3((0.25 + 0.6 * ouro) * Math.sin(PI * (u / Math.max(k, 0.01))))}"/>`;
    }
    return g;
  }
  // o céu do trono (a sala do trono, de longe): a luz no meio e os anciãos em volta, com as harpas apoiadas no chão.
  // tt: o tempo (no silêncio, parado); canta (0 a 1): harpas erguidas e bocas abertas
  function salaTrono(tt, o = {}) {
    let s = ceuApoc(tt, { cor: '#3A3A7A', nevoa: 0.4, estrelas: 0.8, seed: 41 });
    s += tronoLuz(960, 330, 0.78, tt, { mar: 0.9, arco: 0.8 });
    const r = rng(17);
    for (const lado of [-1, 1]) for (let f = 0; f < 2; f++) for (let j = 0; j < 6; j++) {
      const i = (lado > 0 ? 12 : 0) + f * 6 + j, sc = f ? 0.4 : 0.33, y = f ? 790 : 705;
      const x = 960 + lado * (440 + j * (f ? 92 : 80) + (f ? 20 : 0)) + (r() - 0.5) * 10;
      s += figP(x, y, sc, ANCIAO(i), tt, { olhar: -lado * 0.6, flip: lado > 0 }) + coroinha(x, y - 286 * sc, sc * 0.95);
      s += harpa(x + lado * 74 * sc, y, 0.48 * sc, lado * -8);
    }
    return s;
  }
  // a cena do altar: o céu, a luz do trono atrás, o altar de ouro e (o.anjo) o anjo com o incensário.
  // o: luz (do trono), brasa, anjo (0 a 1), mao ([x, y] da mão no boneco), ang (inclinação do incensário), fumo, fogo,
  // tt (tempo das peças), extra (svg por cima do altar e embaixo do anjo)
  const AX = 820, AY = 840, AS = 0.8, IS = 0.62;
  function cenaAltar(t, o = {}) {
    const tt = o.tt ?? t;
    let s = ceuApoc(tt, { cor: '#4A3A7A', nevoa: 0.45, estrelas: 0.8, seed: 51, luz: [1150, 250, 900, 0.3 * (o.luz ?? 1)] });
    s += tronoLuz(1150, 250, 0.55, tt, { mar: 0.6, arco: 0.7, luz: o.luz ?? 1 });
    s += altarOuro(1150, 860, 0.62, tt, { brasa: o.brasa || 0 });
    s += o.extra || '';
    if ((o.anjo ?? 0) > 0.01) {
      const mao = o.mao || [190, -240], ang = o.ang || 0;
      const prop = (x, y) => `<g transform="rotate(${f1(ang)} ${f1(x)} ${f1(y)})">${incensario(x, y, IS, tt, { balanco: o.balanco ?? 0.4, fumo: o.fumo || 0, fogo: o.fogo || 0 })}</g>`;
      const A = fig({ x: AX, y: AY + Math.sin(tt * 1.5) * 5, s: AS, c: ANJO, t: tt, bob: resp(tt, 1) * 2,
        face: { look: o.olhar || [0.75, 0.1], blink: piscar(tt, 7), curve: 0.2 },
        armR: { to: mao, hand: 'fist', front: true, prop }, armL: { to: [-104, -130] } });
      s += OP(o.anjo, `<g style="mix-blend-mode:screen">${brilho(AX, AY - 230, 330, 0.7, 'jzGlowW')}</g>` + A.tudo);
    }
    return s;
  }
  // onde fica a tigela do incensário no quadro (para a fumaça e o fogo)
  const tigela = (mao, ang = 0) => { const a = ang * PI / 180, d = 250 * IS; return [AX + (mao[0] - Math.sin(a) * d) * AS, AY + (mao[1] + Math.cos(a) * d) * AS]; };

  // ---------------------------------------------------------------- 0. o sétimo selo racha em close
  function scSelo(t) {
    const t0 = C[0], k = prog(t, T.rompe - 0.05, T.selo + 0.5), ab = E.in(clamp((k - 0.5) / 0.5));
    let s = ceuApoc(t, { cor: '#4A2A6A', nevoa: 0.5, seed: 61, luz: [960, 260, 700, 0.35] });
    s += tronoLuz(960, 260, 0.5, t, { mar: 0, arco: 0.5, luz: 0.45 });
    s += cordeiro(470, 860, 0.8, t, { luz: 0.5, marca: 1, olha: -0.5 });
    s += `<g style="mix-blend-mode:screen">${brilho(1150, 520, 520, 0.35, 'jzGlowW')}</g>`;
    s += livroSelado(1150, 520, 1.15, t, { rompidos: 6, quebra: [6, k] });
    s += clarao(0.75 * Math.sin(PI * prog(t, T.selo - 0.05, T.selo + 0.5)), '#FFF6D8');
    const sx = 1150 + 270 * 1.15, ap = EZ.snap(prog(t, T.rompe - 0.45, T.rompe + 0.15));
    const z = lerp(1.0, 2.9, ap) + 0.5 * E.out(prog(t, T.selo, C[1])) + 0.04 * prog(t, t0, T.rompe);
    const [tx, ty] = tremor(t, T.selo, 14, 0.4);
    return QC(olhar(s, lerp(880, sx, ap), lerp(600, 520, ap) - 40 * ab, z, tx, ty), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1. montagem: trovão
  function scTrovao(t) {
    const t0 = C[1], fl = pulso(t, T.trovao - 0.05, 0.5);
    let s = terraNoite(t, { cor: '#2A2A5A', estrelas: 0.2 });
    s += cloud(-300 + t * 30, 80, 3.2, '#2E2C40', '#1C1A28') + cloud(900 - t * 20, 30, 3.8, '#34324A', '#1C1A28');
    s += raio(1180, -200, 1060, 650, 7, fl * 1.2, 1.2);
    s += clarao(0.55 * fl, '#DDE6FF');
    const [tx, ty] = tremor(t, T.trovao, 18, 0.5);
    const z = 1.05 + 0.12 * E.in(prog(t, t0, C[2])) + empurra(t, T.trovao, 0.06);
    return QC(olhar(s, 1000, 420, z, tx, ty), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 2. montagem: os quatro cavalos passando
  function scCavalos(t) {
    const t0 = C[2], u = t - t0;
    let s = ceuApoc(t, { cor: '#7A3A3A', nevoa: 0.6, estrelas: 0.3, seed: 12, luz: [960, 760, 900, 0.35] });
    s += `<path d="M -700 760 C 200 740 1100 770 2620 750 L 2620 1600 L -700 1600 Z" fill="#241C24" ${stk(6)}/>`;
    const cav = [['branco', 'arco', true], ['vermelho', 'espada', false], ['preto', 'balanca', false], ['amarelo', null, false]];
    cav.forEach(([cor, item, coroa], i) => {
      const x = -420 + u * 1500 - i * 560;
      if (x < -500 || x > 2500) return;
      s += cavaleiro({ x, y: 760, s: 0.62, t, cor, galope: t * 13 + i, item, coroa, sil: 0.2, rim: 'pnRimQ' });
    });
    s += vento(t, { n: 7, op: 0.25, y0: 300, y1: 740, ang: 0, sp: -2400, cor: '#FFD8B0', seed: 5 });
    const z = 1.0 + 0.1 * E.in(prog(t, t0, C[3])) + empurra(t, t0, 0.05);
    return QC(olhar(s, 760 + u * 260, 520, z), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 3. montagem: o terremoto
  function scTerremotoA(t) {
    const t0 = C[3], cr = E.out(prog(t, t0 + 0.05, t0 + 0.7));
    let s = terraNoite(t, { cor: '#7A2A2A', crack: cr, estrelas: 0.2, seed: 8 });
    s += pedrinhas(t, t0, 9, 3, 200, 1700, 700);
    const [tx, ty] = tremor(t, t0, 34, 1.1);
    const z = 1.08 + 0.1 * E.in(prog(t, t0, C[4]));
    return QC(olhar(s, 960, 640, z, tx, ty), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 4. montagem: as estrelas caindo, e tudo para
  function scEstrelas(t) {
    const t0 = C[4], a = T.vem - 0.1, b = T.isto + 0.25, v0 = 1;
    // distância percorrida: velocidade constante até a, cai até zero em b (as estrelas param antes do silêncio)
    const p = prog(t, a, b), dist = t < a ? v0 * (t - t0) : v0 * (a - t0) + v0 * (b - a) * (p - p * p / 2);
    let s = ceuApoc(t0, { cor: '#3A2A5A', nevoa: 0.4, estrelas: 0.5, seed: 4 });
    const r = rng(29);
    for (let i = 0; i < 44; i++) {
      const x = -300 + r() * 2500, y0 = -900 + r() * 1300, sp = 700 + r() * 600, y = y0 + dist * sp, vel = (1 - p) * sp;
      const tail = 30 + vel * 0.28;
      s += `<line x1="${f1(x - tail * 0.25)}" y1="${f1(y - tail)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFF2C8" stroke-width="${f1(3 + r() * 3)}" stroke-linecap="round" opacity="0.7"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(6 + r() * 6)}" fill="#FFFBEA"/>` + brilho(x, y, 30, 0.5, 'jzGlowW');
    }
    s += `<path d="M -700 900 C 100 840 900 880 1400 850 C 1800 830 2200 860 2620 850 L 2620 1600 L -700 1600 Z" fill="#14101A"/>`;
    const z = 1.0 + 0.16 * E.out(prog(t, t0, a)) + empurra(t, t0, 0.05) - 0.02 * prog(t, a, b);
    return QC(olhar(s, 960, 480, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 5. silêncio no céu: tudo parado
  // O céu do trono inteiro, parado (as peças desenhadas num instante fixo); só uma partícula de luz desce devagar.
  function particula(t, t0) { const u = t - t0; return `<circle cx="${f1(760 + u * 14)}" cy="${f1(250 + u * 9)}" r="5" fill="#FFF4D8" opacity="0.75"/>` + brilho(760 + u * 14, 250 + u * 9, 26, 0.5, 'jzGlowW'); }
  function scSilencio(t) {
    const t0 = C[5];
    let s = salaTrono(t0) + particula(t, t0);
    const z = 1.0 + 0.04 * E.inOut(prog(t, t0, C[6]));
    return QC(olhar(s, 960, 470, z), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 6. "Nenhum Venha! Nenhum cântico. Nada."
  // Três anciãos de perto, parados, de olhos baixos, a harpa apoiada no chão. A câmera desliza devagar e para no "Nada".
  function scAnciaos(t) {
    const t0 = C[5];
    let s = ceuApoc(t0, { cor: '#3A3A7A', nevoa: 0.45, estrelas: 0.6, seed: 43, luz: [1500, 200, 900, 0.5] });
    [[560, 0.86, 1, 0.3], [960, 0.92, 4, 0], [1370, 0.86, 7, -0.3]].forEach(([x, sc, i, lk]) => {
      const F = fig({ x, y: 900, s: sc, c: ANCIAO(i), t: t0, face: { look: [lk, 0.6], lid: 0.55, curve: 0 }, armR: { to: [110, -112] }, armL: { to: [-104, -128] } });
      s += harpa(x + 128 * sc, 900, 0.5 * sc, -6) + F.tudo;
    });
    s += particula(t, C[5]);
    const k = E.out(prog(t, C[6], T.nada + 0.2));
    return QC(olhar(s, lerp(880, 1000, k), lerp(520, 540, k), lerp(1.12, 1.18, k)), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 7. cartão: "silêncio no céu" só em Apocalipse 8:1
  // Uma página aberta (cena inteira): "APOCALIPSE 8:1" no alto, linhas de texto apagadas e a expressão no meio, que o
  // sublinhado dourado risca em "silêncio no céu"; em "aqui" a luz bate nela.
  function scCartao(t) {
    const t0 = C[7], T_ = t - t0, ap = E.out(prog(t, t0, t0 + 0.5));
    let s = _fundoCartao(t0, 0, 88);
    let g = `<rect x="-560" y="-300" width="1120" height="600" rx="14" fill="url(#qcPerg)" ${stk(8)}/><path d="M 0 -290 L 0 290" stroke="#A88A5A" stroke-width="4" opacity="0.6"/>`;
    g += `<rect x="-560" y="-300" width="1120" height="600" rx="14" fill="none" stroke="#7A5A32" stroke-width="3" opacity="0.4" transform="translate(10 10)"/>`;
    for (let i = 0; i < 9; i++) for (const lado of [-1, 1]) {
      const y = -170 + i * 46; if (y > -30 && y < 60) continue;
      g += `<path d="M ${lado < 0 ? -500 : 40} ${y} l ${420 - (i * 37 % 90)} 0" stroke="#6A4A2A" stroke-width="7" stroke-dasharray="${18 + (i % 3) * 8} 10" stroke-linecap="round" opacity="0.3"/>`;
    }
    g += `<text x="0" y="-215" text-anchor="middle" font-family="Anton" font-size="54" letter-spacing="4" fill="#7A4E12">APOCALIPSE 8:1</text>`;
    const hl = pulso(t, T.aqui - 0.1, 0.9);
    g += `<g style="mix-blend-mode:multiply"><rect x="-460" y="-48" width="920" height="120" rx="20" fill="#FFE07A" opacity="${r3(0.25 + 0.35 * hl)}"/></g>`;
    g += `<text x="0" y="45" text-anchor="middle" font-family="Gasoek One" font-size="104" fill="#2A1A10">“silêncio no céu”</text>`;
    const sub = E.inOut(prog(t, T.silencio4 - 0.05, T.ceu4 + 0.4));
    if (sub > 0.01) g += `<path d="M -430 82 L ${f1(-430 + 860 * sub)} 82" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M -430 82 L ${f1(-430 + 860 * sub)} 82" stroke="#E4B750" stroke-width="13" stroke-linecap="round"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(960, 520, 520, 0.4 * hl, 'jzGlowW')}</g>`;
    s += OP(ap, G(960, 470 + 30 * (1 - ap), 1, g));
    const z = 1.0 + 0.06 * E.inOut(prog(T_, 0, C[8] - t0)) + empurra(t, T.aqui, 0.05);
    return QC(cam(s, 960, 470, z), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 8. "O texto não diz por que o céu calou." (recua)
  function scRecua(t) {
    const t0 = C[8];
    let s = salaTrono(C[5]) + particula(t, C[5] - 2);
    const z = lerp(1.32, 1.0, E.inOut(prog(t, t0, C[9] + 0.2)));
    return QC(olhar(s, 960, lerp(420, 480, prog(t, t0, C[9])), z), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 9. "Mas diz o que acontece logo depois." (o altar acende)
  function scAcende(t) {
    const t0 = C[9], tt = Math.max(t, T.diz6), br = E.out(prog(t, T.acontece - 0.1, T.acontece + 0.6));
    let s = cenaAltar(t, { tt, brasa: br, luz: 0.7 + 0.3 * br });
    s += ciscos(tt, 700, 300, 900, 500, 10, 7, '#FFE6B0');
    const z = 1.0 + 0.12 * E.inOut(prog(t, T.diz6, C[10] + 0.4));
    return QC(olhar(s, lerp(1060, 1120, prog(t, T.diz6, C[10])), lerp(470, 560, prog(t, T.diz6, C[10])), z), { vig: 1.15 });
  }
  // ---------------------------------------------------------------- 10. o anjo com o incensário junto ao altar
  // Aparece na luz em "anjo"; a câmera começa perto dele e do incensário e abre em "altar" e "diante do trono".
  function scAnjo(t) {
    const t0 = C[10], ap = E.out(prog(t, T.anjo7 - 0.2, T.anjo7 + 0.45));
    let s = cenaAltar(t, { brasa: 1, anjo: ap });
    s += clarao(0.35 * pulso(t, T.anjo7 - 0.15, 0.5), '#FFF6E0');
    const [cx, cy, z] = t < T.altar7 - 0.2 ? cmv(t, t0, T.incensario7 + 0.3, [860, 560, 1.55], [930, 620, 1.75])
      : cmv(t, T.altar7 - 0.2, T.diante7 + 0.6, [930, 620, 1.75], [1010, 470, 1.04]);
    return QC(olhar(s, cx, cy, z + 0.02 * prog(t, T.diante7, C[11])), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 11. o incenso no incensário
  // De perto: grãos de incenso caem da luz dentro da tigela em "incenso"; a fumaça cresce; em "orações" pontos de luz
  // sobem de baixo e entram na fumaça, e a câmera sobe com ela.
  function scIncenso(t) {
    const t0 = C[11], mao = [190, -240], [bx, by] = tigela(mao), gr = prog(t, T.incenso8 - 0.35, T.incenso8 + 0.8);
    const fumo = 0.25 + 0.75 * E.out(prog(t, T.incenso8, T.oracoes8 + 0.4)), or = E.out(prog(t, T.oracoes8 - 0.2, T.santos8 + 0.6));
    let ex = '';
    if (gr > 0 && gr < 1) { const r = rng(9); for (let i = 0; i < 12; i++) { const d = r() * 0.5, u = clamp((gr - d) / 0.5); if (u <= 0 || u >= 1) continue; ex += `<ellipse cx="${f1(bx - 30 + r() * 60)}" cy="${f1(lerp(by - 420, by - 10, E.in(u)))}" rx="6" ry="4" fill="#E8D2A0" ${stk(2)}/>`; } }
    let pts = '';
    if (or > 0.01) { const r = rng(14); for (let i = 0; i < 14; i++) { const ph = (t * 0.35 + r()) % 1, x = bx + (r() - 0.5) * 700 * (1 - ph), y = by + 260 - ph * 420; pts += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(4 + r() * 3)}" fill="#FFE9A8" opacity="${r3(or * Math.sin(PI * ph) * 0.9)}"/>`; } }
    let s = cenaAltar(t, { brasa: 1, anjo: 1, mao, fumo });
    s += ex + `<g style="mix-blend-mode:screen">${pts}${brilho(bx, by - 40, 200, 0.3 * or, 'jzGlowW')}</g>`;
    const cyA = by - 110, [cx, cy, z] = cmv(t, T.oracoes8 - 0.3, C[12], [bx + 40, cyA, 1.9], [bx + 60, cyA - 170, 1.75]);
    return QC(olhar(s, cx, cy, z + 0.05 * prog(t, t0, T.oracoes8) + empurra(t, T.incenso8, 0.06)), { vig: 1.15 });
  }
  // ---------------------------------------------------------------- 12. a fumaça sobe diante de Deus (a câmera sobe com ela)
  const colunaK = (t) => E.inOut(prog(t, T.sobe - 0.2, T.deus9 + 0.6));
  function scSobe(t) {
    const t0 = C[12], mao = [190, -240], [bx, by] = tigela(mao), k = colunaK(t), or = E.out(prog(t, T.oracoes9 - 0.3, T.oracoes9 + 0.6));
    let s = cenaAltar(t, { brasa: 1, anjo: 1, mao, fumo: 1 });
    s += `<g style="mix-blend-mode:screen">${coluna(t, bx, by - 60, 1150, 260, k, 0.35 * or)}</g>`;
    const [cx, cy, z] = t < T.deus9 + 0.4 ? cmv(t, t0, T.deus9 + 0.4, [bx + 40, by - 160, 1.6], [1110, 370, 1.35]) : cmv(t, T.deus9 + 0.4, C[13], [1110, 370, 1.35], [1040, 450, 1.0]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 13 e 14. memórias: as taças de ouro e o "até quando"
  function memTacas(t) {
    let s = ceuApoc(t, { cor: '#4A3A6A', nevoa: 0.4, seed: 52, luz: [960, 140, 700, 0.5] });
    [[520, 0.8, 2], [960, 0.88, 5], [1400, 0.8, 8]].forEach(([x, sc, i]) => {
      const prop = (hx, hy) => tacaOuro(hx, hy + 6, 0.95, t, 1);
      const F = fig({ x, y: 880, s: sc, c: ANCIAO(i), t, bob: resp(t, i) * 2, face: { look: [0, -0.3], blink: piscar(t, i), curve: 0.2 },
        armR: { to: [40, -236], hand: 'fist', front: true, prop }, armL: { to: [-104, -128] } });
      s += harpa(x - 150 * sc, 880, 0.55 * sc, 6) + F.tudo;
    });
    const z = 1.0 + 0.08 * E.inOut(prog(t, C[13], C[14]));
    return QC(olhar(s, 960, 500, z)).svg;
  }
  function memAte(t) {
    const cl = E.out(prog(t, T.ate - 0.15, T.ate + 0.4));
    let s = ceuApoc(t, { cor: '#4A3A6A', nevoa: 0.4, seed: 53, luz: [960, 200, 700, 0.4] });
    s += altarOuro(960, 520, 1.0, t, { brasa: 0.6 });
    const almas = multidao(t, { x0: 420, x1: 1500, y0: 660, y1: 760, fileiras: 2, n: 6, s0: 0.52, s1: 0.62, seed: 61, c: (i) => ({ ...POVO(i), robe: '#E8E2D6', sash: null }),
      bracos: (i) => cl * (0.7 + 0.3 * Math.sin(t * 4 + i)), olhar: 0, boca: (i, tt) => cl * (0.5 + 0.5 * Math.sin(tt * 9 + i)) });
    s += almas;
    const [cx, cy, z] = cmv(t, C[14], T.debaixo + 0.4, [960, 400, 1.02], [960, 540, 1.12]);
    return QC(olhar(s, cx, cy, z)).svg;
  }
  const scTacas = (t) => memoria(memTacas(t), t, C[13]);
  const scAte = (t) => memoria(memAte(t), t, C[14]);
  // ---------------------------------------------------------------- 15. as orações diante do trono (a fumaça brilha)
  function scTrono(t) {
    const t0 = C[15], [bx, by] = tigela([190, -240]), ouro = E.inOut(prog(t, T.estavam - 0.3, T.trono11 + 0.4));
    let s = cenaAltar(t, { brasa: 1, anjo: 1, fumo: 1, luz: 1 + 0.2 * ouro });
    s += `<g style="mix-blend-mode:screen">${coluna(t, bx, by - 60, 1150, 260, 1, ouro)}${brilho(1150, 260, 600, 0.5 * ouro, 'jzGlowW')}</g>`;
    const [cx, cy, z] = cmv(t, t0, C[16] + 0.3, [1110, 400, 1.35], [1150, 400, 1.6]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 16. o anjo enche o incensário com fogo do altar e lança
  function scLanca(t) {
    const t0 = C[16];
    const mao = kf2(t, [[t0, [190, -240]], [T.enche, [210, -250]], [T.lanca - 0.15, [170, -280]], [T.lanca + 0.2, [230, -150], EZ.snap]]);
    const ang = kf(t, [[t0, 0], [T.lanca - 0.15, 12], [T.lanca + 0.2, -75, EZ.snap], [C[17], -60]]);
    const fogo = E.out(prog(t, T.fogo - 0.2, T.fogo + 0.4)), [bx, by] = tigela(mao, ang);
    // brasas que saltam do altar para a tigela
    let ex = '';
    const ea = T.enche, eb = T.fogo + 0.3, r = rng(4);
    for (let i = 0; i < 9; i++) {
      const d = r() * 0.6, u = prog(t, ea + d, ea + d + 0.7); if (u <= 0 || u >= 1) continue;
      const x = lerp(1150 + (r() - 0.5) * 120, bx, u), y = lerp(620, by - 20, u) - Math.sin(PI * u) * 140;
      ex += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(7 + r() * 5)}" fill="#FFB040" stroke="#7A2A10" stroke-width="2"/>` + brilho(x, y, 30, 0.6, 'pnLuzQ');
    }
    // o fogo lançado: faíscas que saem da tigela para baixo e para a frente
    let fx = '';
    const lu = prog(t, T.lanca + 0.05, T.lanca + 0.6);
    if (lu > 0 && t < C[17]) { const r2 = rng(6); for (let i = 0; i < 16; i++) { const vx = 300 + r2() * 600, vy = 200 + r2() * 500, u = lu * (0.6 + r2() * 0.4); const x = bx + vx * u, y = by + vy * u + 900 * u * u; fx += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(9 + r2() * 8)}" fill="#FFD27A"/>` + brilho(x, y, 46, 0.7, 'pnLuzQ'); } }
    let s = cenaAltar(t, { brasa: 1, anjo: 1, mao, ang, fogo: fogo * (1 - 0.8 * lu), fumo: 0.6 * (1 - fogo), balanco: 0, extra: ex });
    s += `<g style="mix-blend-mode:screen">${fx}</g>`;
    const [cx, cy, z] = t < T.lanca ? cmv(t, t0, T.fogo, [1010, 520, 1.3], [1060, 640, 1.65]) : cmv(t, T.lanca, C[17], [1060, 640, 1.65], [1150, 820, 1.4], EZ.snap);
    const [tx, ty] = tremor(t, T.lanca + 0.1, 8, 0.3);
    return QC(olhar(s, cx, cy, z, tx, ty), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 17. o fogo cai sobre a terra
  function scFogoCai(t) {
    const t0 = C[17], u = E.in(prog(t, t0, T.trovoes - 0.25)), x = lerp(1500, 1020, u), y = lerp(-300, 740, u), hit = pulso(t, T.trovoes - 0.3, 0.6);
    let s = terraNoite(t, { cor: '#5A2A2A', estrelas: 0.3, seed: 19 });
    if (u < 1) s += `<g style="mix-blend-mode:screen"><line x1="${f1(x + 200)}" y1="${f1(y - 420)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFB040" stroke-width="46" stroke-linecap="round" opacity="0.35" filter="url(#njBlur)"/><line x1="${f1(x + 90)}" y1="${f1(y - 190)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFF2C8" stroke-width="16" stroke-linecap="round"/>${brilho(x, y, 140, 0.9, 'pnFogo')}</g>`;
    s += `<g style="mix-blend-mode:screen">${brilho(1020, 740, 500 * hit + 10, 0.8 * hit, 'pnFogo')}</g>`;
    const [tx, ty] = tremor(t, T.trovoes - 0.3, 16, 0.4);
    const z = 1.0 + 0.1 * E.in(prog(t, t0, T.trovoes)) + empurra(t, t0, 0.05);
    return QC(olhar(s, lerp(1160, 1040, u), lerp(420, 560, u), z, tx, ty), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 18. trovões e vozes: o céu ronca e acende em ondas
  function scTrovoes(t) {
    const t0 = C[18], f1_ = pulso(t, T.trovoes - 0.05, 0.45), onda = prog(t, T.vozes - 0.05, T.vozes + 0.8);
    let s = terraNoite(t, { cor: '#2A2A4A', estrelas: 0.1, seed: 23 });
    const nv = [[-200, 120, 3.2], [400, 40, 3.8], [1100, 100, 3.5], [1700, 30, 3.2]];
    nv.forEach(([x, y, sc], i) => {
      const lz = Math.max(f1_ * (i === 2 ? 1 : 0.5), Math.sin(PI * clamp(onda * 4 - i * 0.6)) * 0.9);
      s += cloud(x + Math.sin(t * 0.4 + i) * 20, y, sc, mix('#2E2C40', '#C8C4E8', lz), '#1C1A28');
    });
    s += clarao(0.3 * f1_, '#DDE6FF');
    const [tx, ty] = tremor(t, T.trovoes, 16, 0.5), [ux, uy] = tremor(t, T.vozes, 10, 0.7);
    const z = 1.0 + 0.08 * E.out(prog(t, t0, C[19])) + empurra(t, T.vozes, 0.04);
    return QC(olhar(s, 960, lerp(500, 420, prog(t, t0, C[19])), z, tx + ux, ty + uy), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 19. relâmpagos
  function scRelampagos(t) {
    const t0 = C[19];
    let s = terraNoite(t, { cor: '#2A2A5A', estrelas: 0.1, seed: 27 });
    s += cloud(-300, 40, 3.6, '#2A2838', '#16141E') + cloud(1000, 20, 4.0, '#2E2C40', '#16141E');
    let fl = 0;
    [[0, 520, 380, 3], [0.32, 1400, 1180, 11], [0.6, 900, 980, 5]].forEach(([d, x0, x1, sd]) => {
      const p = pulso(t, t0 + d, 0.35); fl = Math.max(fl, p);
      s += raio(x0, -150, x1, 660, sd, p * 1.2, 1.1);
    });
    s += clarao(0.35 * fl, '#DDE6FF');
    const [tx, ty] = tremor(t, t0, 12, 0.9);
    const z = 1.06 - 0.06 * E.out(prog(t, t0, C[20])) + empurra(t, t0, 0.05);
    return QC(olhar(s, 960, 460, z, tx, ty), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 20. e um terremoto
  function scTerremotoB(t) {
    const t0 = C[20], cr = E.out(prog(t, t0, t0 + 0.8));
    let s = terraNoite(t, { cor: '#4A2A3A', crack: cr, estrelas: 0.2, seed: 31 });
    s += pedrinhas(t, t0, 12, 8, 150, 1750, 705);
    const [tx, ty] = tremor(t, t0, 40, 1.4);
    const z = lerp(1.2, 1.0, E.out(prog(t, t0, C[21])));
    return QC(olhar(s, 960, 640, z, tx, ty), { vig: 1.3 });
  }

  const ap = (j, ref) => [[seg(L(j)), ref]];
  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: ap(0, 'Apocalipse 8:1'), cut: true },
    { a: C[1], b: C[2], f: scTrovao, ref: null, cut: true },
    { a: C[2], b: C[3], f: scCavalos, ref: null, cut: true },
    { a: C[3], b: C[4], f: scTerremotoA, ref: null, cut: true },
    { a: C[4], b: C[5], f: scEstrelas, ref: null, cut: true },
    { a: C[5], b: C[6], f: scSilencio, ref: ap(2, 'Apocalipse 8:1'), cut: true },
    { a: C[6], b: C[7], f: scAnciaos, ref: null, cut: true },
    { a: C[7], b: C[8], f: scCartao, ref: null, cut: true },
    { a: C[8], b: C[9], f: scRecua, ref: null, cut: true },
    { a: C[9], b: C[10], f: scAcende, ref: null, cut: true },
    { a: C[10], b: C[11], f: scAnjo, ref: ap(7, 'Apocalipse 8:3'), cut: true },
    { a: C[11], b: C[12], f: scIncenso, ref: null, cut: true },
    { a: C[12], b: C[13], f: scSobe, ref: ap(9, 'Apocalipse 8:4'), cut: true },
    { a: C[13], b: C[14], f: scTacas, ref: ap(10, 'Apocalipse 5:8'), cut: true },
    { a: C[14], b: C[15], f: scAte, ref: [[C[14] + 0.2, 'Apocalipse 6:10']], cut: true },
    { a: C[15], b: C[16], f: scTrono, ref: ap(11, 'Apocalipse 8:4'), cut: true },
    { a: C[16], b: C[17], f: scLanca, ref: ap(12, 'Apocalipse 8:5'), cut: true },
    { a: C[17], b: C[18], f: scFogoCai, ref: null, cut: true },
    { a: C[18], b: C[19], f: scTrovoes, ref: null, cut: true },
    { a: C[19], b: C[20], f: scRelampagos, ref: null, cut: true },
    { a: C[20], b: C[21], f: scTerremotoB, ref: null, cut: true },
  ];
  const som = [
    // 0. o sétimo selo: a luz cresce, a cera racha, as metades abrem
    [T.rompe - 0.7, 'riser', 0.3], [T.rompe + 0.1, 'carimbo', 0.4], [T.selo + 0.2, 'vidro', 0.35], [T.selo + 0.25, 'tambor', 0.5],
    // 1 a 4. montagem: trovão, galope, terremoto, estrelas (o vento para antes do silêncio)
    [T.trovao, 'trovao', 0.5], [C[2] - 0.05, 'corrida', 0.45], [C[2] + 0.25, 'relincho', 0.3], [C[3], 'pedras', 0.45], [C[3] + 0.05, 'baque', 0.4],
    [C[4] - 0.05, 'whoosh2', 0.3], [C[4], 'vento_a', 0.28, T.isto - C[4]],
    // 5 a 8. silêncio: só um sino muito baixo no começo, e nada até o altar acender
    [C[5] + 0.3, 'sino_grave', 0.16],
    // 9. o altar acende
    [T.acontece, 'brasas', 0.25],
    // 10. o anjo e o incensário
    [T.anjo7 - 0.2, 'ceu_abre', 0.3], [T.incensario7, 'tinido_a', 0.22],
    // 11. o incenso cai na tigela
    [T.incenso8, 'tinido_a', 0.2], [T.oracoes8, 'brisa', 0.2],
    // 12. a fumaça sobe
    [T.sobe - 0.2, 'riser', 0.22], [T.deus9, 'ceu_abre', 0.25],
    // 13 e 14. memórias
    [C[13] - 0.05, 'whoosh2', 0.3], [C[13], 'projetor', 0.22, C[15] - C[13]], [T.ate, 'clamor', 0.28],
    // 15. as orações diante do trono
    [C[15] - 0.08, 'whoosh2', 0.28], [T.estavam, 'sino_grave', 0.35],
    // 16. o fogo do altar e o lançamento
    [T.enche, 'brasas', 0.35], [T.fogo, 'fogo', 0.4], [T.lanca, 'fogo_cai', 0.5],
    // 17 a 20. sobre a terra: o impacto, trovões, vozes, relâmpagos e o terremoto
    [T.trovoes - 0.3, 'baque', 0.45], [T.trovoes, 'trovao', 0.55], [T.vozes, 'trovao', 0.3], [T.relampagos, 'trovao', 0.5],
    [T.terremoto, 'pedras', 0.5], [T.terremoto + 0.05, 'baque', 0.5],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 12
// Bloco 12: o fechamento, de LIMITES[11] a LIMITES[12] (= AUDIO_END + 0,2; o cartão final entra depois, pelo montar).
// Volta ao começo: os cavaleiros em silhueta andando para trás; o Cordeiro diante do livro rompe um selo; ninguém mais
// foi achado digno (o Cordeiro na luz); o céu canta (os anciãos com as harpas); ele foi morto (a marca, sem sangue); e
// comprou gente de toda tribo, língua, povo e nação (Ap 5:9: um grupo a cada palavra). Os cavaleiros recebem tudo; o
// Cordeiro é quem abre. Hoje: alguém orando de noite; o fio de luz sobe da janela até a luz do trono, e de outras
// janelas também (as orações de todos os santos). Fim: manda para alguém (a bolha aparece, sem digitar) e o app.
const BLOCO_12 = (() => {
  const K = 12;
  const L = (j) => PARTS[K - 1] + j;
  const T = {
    volta: pw(L(0), 'volta'), comeco: pw(L(0), 'começo'),
    cordeiro1: pw(L(1), 'cordeiro'), rompe: pw(L(1), 'rompe'), selos: pw(L(1), 'selos'),
    digno: pw(L(2), 'digno'), e2: pw(L(2), 'e'), ceu2: pw(L(2), 'céu'), canta: pw(L(2), 'canta'), ele: pw(L(2), 'ele'), morto: pw(L(2), 'morto'),
    sangue: pw(L(2), 'sangue'), comprou: pw(L(2), 'comprou'), tribo: pw(L(2), 'tribo'), lingua: pw(L(2), 'língua'), povo: pw(L(2), 'povo'), nacao: pw(L(2), 'nação'),
    cavaleiros: pw(L(3), 'cavaleiros'), recebem: pw(L(3), 'recebem'), tudo: pw(L(3), 'tudo'), cordeiro3: pw(L(3), 'cordeiro'), abre: pw(L(3), 'abre'),
    ora: pw(L(4), 'ora'), ninguem: pw(L(4), 'ninguém'), ouvindo: pw(L(4), 'ouvindo'), repara: pw(L(4), 'repara'),
    ceu5: pw(L(5), 'céu'), silencio: pw(L(5), 'silêncio'), sobe: pw(L(5), 'sobe'), deus: pw(L(5), 'deus'), oracoes: pw(L(5), 'orações'), santos: pw(L(5), 'santos'),
    manda: pw(L(6), 'manda'), ate: pw(L(6), 'até'), e6: pw(L(6), 'e'), biblia: pw(L(6), 'bíblia'), todo: pw(L(6), 'todo'), pregaai: pw(L(6), 'pregaai'), plano: pw(L(6), 'plano'),
  };
  const Q = [LIMITES[K - 1], at(L(1)), at(L(2)), T.e2 - 0.15, T.ele - 0.15, T.comprou - 0.15, at(L(3)), at(L(4)), at(L(5)), at(L(6)), T.e6 - 0.15, LIMITES[K]];

  // ---------------------------------------------------------------- peças locais
  // o horizonte do entardecer, com o chão escuro em y
  function horizonte(t, y = 760, cor = '#8A4A3A') {
    let s = ceuApoc(t, { cor, nevoa: 0.55, estrelas: 0.3, seed: 81, luz: [960, y, 1000, 0.45] });
    s += `<path d="M -700 ${y} C 200 ${y - 20} 1100 ${y + 10} 2620 ${y - 10} L 2620 1600 L -700 1600 Z" fill="#1E161E" ${stk(6)}/>`;
    return s;
  }
  // o fio de luz dourado que sobe de (x0, y0) até (x1, y1), revelado até k (0 a 1); g: o brilho extra
  function fio(t, x0, y0, x1, y1, k, g = 0, seed = 1) {
    if (k <= 0.001) return '';
    const mx = lerp(x0, x1, 0.35) - 120, my = lerp(y0, y1, 0.5) + 40 * Math.sin(t * 1.2 + seed);
    const d = `M ${f1(x0)} ${f1(y0)} Q ${f1(mx)} ${f1(my)} ${f1(x1)} ${f1(y1)}`, dash = `pathLength="1" stroke-dasharray="${r3(k)} 2"`;
    const P = (u) => [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1];
    const [hx, hy] = P(Math.min(k, 1));
    let s = `<path d="${d}" ${dash} fill="none" stroke="#FFC860" stroke-width="${f1(30 + 16 * g)}" stroke-linecap="round" opacity="${r3(0.3 + 0.2 * g)}" filter="url(#njBlur)"/>` +
      `<path d="${d}" ${dash} fill="none" stroke="#FFF0C0" stroke-width="${f1(6 + 3 * g)}" stroke-linecap="round" opacity="0.95"/>`;
    if (k < 1) s += brilho(hx, hy, 46, 0.9, 'jzGlowW');
    return `<g style="mix-blend-mode:screen">${s}</g>`;
  }
  // casinha de noite com a janela acesa; o centro da janela em (x, y)
  function casa(x, y, s, luz = 1) {
    const g = `<path d="M -150 -40 L 0 -170 L 150 -40 Z" fill="#2A2232" ${stk(6)}/><rect x="-120" y="-50" width="240" height="190" fill="#3A3040" ${stk(6)}/>` +
      `<rect x="-46" y="-36" width="92" height="76" rx="4" fill="${mix('#3A3444', '#FFD27A', luz)}" ${stk(5)}/><line x1="0" y1="-36" x2="0" y2="40" ${stk(4)}/><line x1="-46" y1="2" x2="46" y2="2" ${stk(4)}/>`;
    return G(x, y, s, g) + `<g style="mix-blend-mode:screen">${brilho(x, y, 90 * s, 0.45 * luz, 'pnLuzQ')}</g>`;
  }

  // ---------------------------------------------------------------- 0. "Agora volta pro começo."
  // Os quatro cavaleiros em silhueta no horizonte, andando para trás (rebobinando); a câmera se afasta.
  function scVolta(t) {
    const t0 = Q[0], rw = E.inOut(prog(t, T.volta - 0.2, T.volta + 0.5));
    let s = horizonte(t, 760, '#8A4A3A');
    const u = t - t0, back = rw * (t - T.volta + 0.2);
    const cav = [['branco', 'arco', true], ['vermelho', 'espada', false], ['preto', 'balanca', false], ['amarelo', null, false]];
    cav.forEach(([cor, item, coroa], i) => {
      const x = 1500 - i * 330 + u * 120 * (1 - rw) - Math.max(0, back) * 520;
      s += cavaleiro({ x, y: 760, s: 0.5, t, cor, galope: t * 6 * (1 - 2 * rw) + i, item, coroa, sil: 1, rim: 'pnRimQ' });
    });
    // riscos de rebobinar: linhas horizontais claras que passam rápido
    if (rw > 0.05) { const r = rng(3); for (let i = 0; i < 5; i++) { const y = ((r() * 1080 + t * 900 * (0.6 + r())) % 1180) - 50; s += `<rect x="-600" y="${f1(y)}" width="3120" height="${f1(3 + r() * 4)}" fill="#FFE8C8" opacity="${r3(0.12 * rw)}"/>`; } }
    const z = 1.25 - 0.22 * E.inOut(prog(t, t0, Q[1]));
    return QC(olhar(s, 1000, 560, z), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 1. "Por que é um Cordeiro que rompe os selos?"
  function scRompe(t) {
    const t0 = Q[1], lz = E.out(prog(t, T.cordeiro1 - 0.2, T.cordeiro1 + 0.5)), k = prog(t, T.rompe - 0.05, T.selos + 0.4);
    let s = ceuApoc(t, { cor: '#3A2A6A', nevoa: 0.45, estrelas: 0.6, seed: 91, luz: [960, 300, 800, 0.3] });
    s += `<g style="mix-blend-mode:screen">${brilho(1180, 420, 520, 0.3, 'jzGlowW')}</g>`;
    s += livroSelado(1180, 420, 0.95, t, { quebra: [0, k], brilho: 0.4 * lz });
    s += `<path d="M -700 860 C 200 840 1100 870 2620 850 L 2620 1600 L -700 1600 Z" fill="#241C2E" ${stk(6)}/>`;
    s += cordeiro(640, 860, 0.95, t, { luz: lz, marca: 1, olha: -0.4 });
    s += clarao(0.35 * pulso(t, T.rompe, 0.5), '#FFF6D8');
    const [cx, cy, z] = t < T.rompe - 0.2 ? cmv(t, t0, T.rompe - 0.2, [820, 620, 1.05], [880, 600, 1.15]) : cmv(t, T.rompe - 0.2, Q[2], [880, 600, 1.15], [960, 400, 1.7], EZ.snap);
    const [tx, ty] = tremor(t, T.rompe + 0.05, 8, 0.3);
    return QC(olhar(s, cx, cy, z, tx, ty), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 2a. "Porque ninguém mais foi achado digno."
  // O Cordeiro sozinho no meio, a luz cresce no "digno".
  function scDigno(t) {
    const t0 = Q[2], lz = 0.5 + 0.5 * E.out(prog(t, T.digno - 0.2, T.digno + 0.6));
    let s = ceuApoc(t, { cor: '#2A2A5A', nevoa: 0.5, estrelas: 0.7, seed: 92, luz: [960, 600, 700, 0.25 + 0.2 * lz] });
    s += `<path d="M -700 860 C 200 850 1100 870 2620 855 L 2620 1600 L -700 1600 Z" fill="#221A2C" ${stk(6)}/>`;
    s += cordeiro(960, 860, 1.15, t, { luz: lz, marca: 1, olha: 0 });
    const z = 1.0 + 0.12 * E.inOut(prog(t, t0, Q[3])) + empurra(t, T.digno, 0.04);
    return QC(olhar(s, 960, 600, z), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 2b. "E o céu canta o motivo:"
  // Os anciãos com as harpas, cantando (a boca abre e fecha), diante da luz do trono.
  function scCanta(t) {
    const t0 = Q[3], cn = E.out(prog(t, T.canta - 0.1, T.canta + 0.3));
    let s = ceuApoc(t, { cor: '#3A3A7A', nevoa: 0.4, estrelas: 0.8, seed: 41 });
    s += tronoLuz(960, 300, 0.7, t, { mar: 0.8, arco: 0.8 });
    const r = rng(23);
    for (let j = 0; j < 9; j++) {
      const x = 300 + j * 165 + (r() - 0.5) * 20, y = 800 + Math.abs(j - 4) * 6, sc = 0.62, lado = x < 960 ? -1 : 1;
      s += harpa(x + lado * 70 * sc, y, 0.5 * sc, lado * -10) + figP(x, y, sc, ANCIAO(j), t, { olhar: -lado * 0.5, flip: lado > 0, boca: cn * (0.45 + 0.45 * Math.sin(t * 7 + j)) }) + coroinha(x, y - 286 * sc, sc * 0.95);
    }
    const z = 1.05 + 0.1 * E.inOut(prog(t, t0, Q[4]));
    return QC(olhar(s, 960, lerp(560, 500, prog(t, t0, Q[4])), z), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 2c. "ele foi morto e, com o próprio sangue,"
  // O Cordeiro de perto, a marca no pescoço na luz (sem sangue na tela).
  function scMarca(t) {
    const t0 = Q[4];
    let s = ceuApoc(t, { cor: '#2A2A5A', nevoa: 0.5, estrelas: 0.6, seed: 93, luz: [960, 500, 700, 0.35] });
    s += `<path d="M -700 860 C 200 850 1100 870 2620 855 L 2620 1600 L -700 1600 Z" fill="#221A2C" ${stk(6)}/>`;
    s += cordeiro(900, 860, 1.15, t, { luz: 0.9, marca: 1, olha: 0.3 });
    const [cx, cy, z] = cmv(t, t0, Q[5], [940, 620, 1.35], [1000, 560, 1.7]);
    return QC(olhar(s, cx, cy, z + empurra(t, T.morto, 0.04)), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 2d. "comprou gente de toda tribo, língua, povo e nação."
  // O Cordeiro na luz, no alto do morro; um grupo diferente entra a cada palavra; a câmera abre.
  function scNacoes(t) {
    const t0 = Q[5];
    let s = ceuApoc(t, { cor: '#3A3A6A', nevoa: 0.45, estrelas: 0.6, seed: 94, luz: [960, 520, 900, 0.35] });
    s += `<path d="M -700 640 C 300 600 700 560 960 560 C 1220 560 1620 600 2620 640 L 2620 1600 L -700 1600 Z" fill="#2E2638" ${stk(6)}/>`;
    s += cordeiro(960, 572, 0.62, t, { luz: 1, marca: 1, olha: 0 });
    const grupos = [[T.tribo, 380, 0], [T.lingua, 1540, 1], [T.povo, 700, 2], [T.nacao, 1220, 3]];
    grupos.forEach(([tw, gx, g]) => {
      const k = E.out(prog(t, tw - 0.1, tw + 0.35));
      if (k <= 0.01) return;
      const PAL = [['#B8483A', '#E0B84A'], ['#3A6A8E', '#E8E2D6'], ['#5A8A4A', '#C9744A'], ['#8A4A8A', '#F0C870']][g];
      const r = rng(30 + g);
      let gs = '';
      for (let j = 0; j < 6; j++) {
        const f = j < 3 ? 0 : 1, x = gx + (j % 3 - 1) * 110 + (f ? 55 : 0) + (r() - 0.5) * 20, y = f ? 760 : 700, sc = f ? 0.62 : 0.52;
        const c = { ...POVO(g * 7 + j), skin: PELE[(g * 2 + j) % 6], robe: j % 2 ? mix(PAL[0], '#E8E2D6', 0.35) : PAL[0], sash: PAL[1] };
        gs += figP(x, y, sc, c, t, { olhar: (960 - x) / 800, bracos: 0.3 + 0.25 * Math.sin(t * 3 + j), flip: x > 960 });
      }
      s += OP(k, `<g transform="translate(0 ${f1((1 - k) * 40)})">${gs}</g>`);
    });
    const [cx, cy, z] = cmv(t, t0, T.nacao + 0.4, [960, 500, 1.45], [960, 470, 1.0]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 3. "Os cavaleiros recebem tudo o que têm. O Cordeiro é quem abre."
  // Os cavaleiros pequenos no fundo, parados; o que cada um tem brilha no "recebem"; a câmera vem para o Cordeiro na
  // frente, ao lado do livro, e um selo abre no "abre".
  function scAbre(t) {
    const t0 = Q[6], br = pulso(t, T.recebem, 1.0), k = prog(t, T.abre - 0.05, T.abre + 0.5);
    let s = horizonte(t, 640, '#6A3A4A');
    const cav = [['branco', 'arco', true], ['vermelho', 'espada', false], ['preto', 'balanca', false], ['amarelo', null, false]];
    cav.forEach(([cor, item, coroa], i) => {
      const x = 1000 + i * 230;
      s += cavaleiro({ x, y: 640, s: 0.34, t, cor, item, coroa, sil: 0.35, rim: 'pnRimQ' });
      s += `<g style="mix-blend-mode:screen">${brilho(x + 30, 640 - 230 * 0.34 * 2.3, 80, 0.7 * br * E.out(prog(t, T.recebem - 0.1 + i * 0.12, T.recebem + 0.2 + i * 0.12)), 'jzGlowW')}</g>`;
    });
    s += `<path d="M -700 820 C 200 800 900 820 2620 810 L 2620 1600 L -700 1600 Z" fill="#1A141E" ${stk(6)}/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(560, 520, 360, 0.3, 'jzGlowW')}</g>` + livroSelado(560, 520, 0.6, t, { rompidos: 1, quebra: [1, k], brilho: 0.4 });
    s += cordeiro(400, 822, 0.85, t, { luz: E.out(prog(t, T.cordeiro3 - 0.2, T.cordeiro3 + 0.4)), marca: 1, olha: -0.3 });
    s += clarao(0.3 * pulso(t, T.abre + 0.1, 0.5), '#FFF6D8');
    const [cx, cy, z] = t < T.cordeiro3 - 0.25 ? cmv(t, t0, T.tudo + 0.3, [1300, 520, 1.7], [1330, 500, 1.85]) : t < T.abre - 0.1 ? cmv(t, T.cordeiro3 - 0.25, T.cordeiro3 + 0.5, [1330, 500, 1.85], [800, 600, 1.2], EZ.snap) : cmv(t, T.abre - 0.1, T.abre + 0.4, [800, 600, 1.2], [640, 540, 1.6], EZ.snap);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 4. "Se você ora há muito tempo e acha que ninguém está ouvindo, repara nesse capítulo."
  // De noite, alguém sentado orando, de mãos juntas e olhos fechados; no "ninguém", a testa franze; no "repara", abre os
  // olhos e olha para a janela.
  function quarto(t, o) {
    let s = salaHoje(t, { noite: 1 });
    if (o.fio) s += o.fio;
    const rp = o.rp || 0, tr = o.triste || 0;
    const B = sentado({ x: 960, y: 700, s: 1.0, c: HOJE, t, k: 1, bob: resp(t) * 2, tilt: lerp(8, 0, rp),
      face: { look: L2([0, 0.8], [0.6, -0.5], rp), blink: rp > 0.4 ? piscar(t, 2) : 1, brow: [[-0.5 * tr, 0.5 * tr], [-0.5 * tr, 0.5 * tr]], curve: lerp(-0.1 - 0.2 * tr, 0.1, rp) },
      armL: { to: [-22, -262], hand: 'mitt', front: true }, armR: { to: [22, -262], hand: 'mitt', front: true } });
    return s + B.tudo;
  }
  function scOra(t) {
    const t0 = Q[7], tr = E.inOut(prog(t, T.ninguem - 0.1, T.ouvindo + 0.3)) * (1 - E.inOut(prog(t, T.repara - 0.1, T.repara + 0.5))), rp = E.inOut(prog(t, T.repara - 0.1, T.repara + 0.6));
    const s = quarto(t, { triste: tr, rp });
    const [cx, cy, z] = cmv(t, t0, T.repara, [1000, 560, 1.1], [980, 480, 1.6]);
    return QC(olhar(s, cx + 120 * rp, cy - 30 * rp, z), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 5. "O céu inteiro fica em silêncio. E o que sobe diante de Deus são as orações de todos os santos."
  // Por fora: a casa de noite com a janela acesa, tudo parado; no "sobe", um fio de luz dourado sai da janela e sobe até a
  // luz do trono no alto; nas "orações", brilha; em "todos os santos", outros fios sobem de outras janelas.
  function scFio(t) {
    const t0 = Q[8], k = E.inOut(prog(t, T.sobe - 0.1, T.deus + 0.3)), g = E.out(prog(t, T.oracoes - 0.1, T.oracoes + 0.5));
    let s = ceuApoc(t0, { cor: '#24245A', nevoa: 0.35, estrelas: 1, seed: 95 });
    s += tronoLuz(1380, 60, 0.42, t, { mar: 0, arco: 0.6, luz: 0.7 + 0.3 * g });
    s += montanhas(t0, { hora: 'noite', y: 760, alto: 0.8, seed: 23 });
    s += `<path d="M -700 780 C 200 760 1100 790 2620 770 L 2620 1600 L -700 1600 Z" fill="#1C1824" ${stk(6)}/>`;
    const outras = [[260, 760, 0.55], [1640, 770, 0.6], [1180, 750, 0.42], [1900, 760, 0.45], [-60, 770, 0.5]];
    outras.forEach(([x, y, sc], i) => { s += casa(x, y - 60 * sc, sc, 0.85); });
    s += casa(700, 700, 1.0, 1);
    s += fio(t, 700, 680, 1380, 60, k, g, 1);
    outras.forEach(([x, y, sc], i) => {
      const ki = E.inOut(prog(t, T.santos - 0.5 + i * 0.12, T.santos + 0.6 + i * 0.12));
      s += fio(t, x, y - 60 * sc, 1380, 60, ki, 0.5, i + 2);
    });
    const [cx, cy, z] = t < T.sobe ? cmv(t, t0, T.sobe, [760, 600, 1.45], [760, 590, 1.47]) : cmv(t, T.sobe, T.deus + 0.5, [760, 590, 1.47], [1060, 360, 1.15]);
    const z2 = z - 0.15 * E.inOut(prog(t, T.santos - 0.4, Q[9]));
    return QC(olhar(s, cx, cy + 60 * E.inOut(prog(t, T.santos - 0.4, Q[9])), Math.max(1, z2)), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 6a. "Se essa história falou com você, manda pra alguém que vive perguntando 'até quando'."
  // A pessoa no sofá, de noite, com o celular; no "manda", a bolha com o vídeo aparece (sem teclado, sem dedo digitando).
  function telaChat(t) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#EEF2F6"/><rect x="-64" y="-128" width="128" height="30" fill="#DDE5EE"/><circle cx="-46" cy="-113" r="9" fill="#9CB3C9"/><rect x="-32" y="-117" width="50" height="7" rx="3.5" fill="#7A8A9A"/>`;
    g += `<rect x="-56" y="-80" width="70" height="20" rx="8" fill="#FFFFFF"/><rect x="-50" y="-74" width="50" height="5" rx="2.5" fill="#C0C8D0"/>`;
    const k = E.out(prog(t, T.manda - 0.05, T.manda + 0.35));
    if (k > 0.01) {
      const y = lerp(60, -40, k);
      g += `<g opacity="${r3(k)}"><rect x="-10" y="${f1(y)}" width="66" height="76" rx="10" fill="${C.b500}"/><rect x="-4" y="${f1(y + 6)}" width="54" height="40" rx="5" fill="#2A2232"/>` +
        `<path d="M 16 ${f1(y + 16)} l 14 10 l -14 10 Z" fill="#FFFFFF"/><rect x="-4" y="${f1(y + 52)}" width="40" height="5" rx="2.5" fill="#FFFFFF" opacity="0.8"/><rect x="-4" y="${f1(y + 61)}" width="26" height="5" rx="2.5" fill="#FFFFFF" opacity="0.6"/></g>`;
      const v = prog(t, T.ate, T.ate + 0.2);
      g += `<path d="M 34 ${f1(y + 84)} l 4 4 l 7 -8 M 42 ${f1(y + 84)} l 4 4 l 7 -8" stroke="${v > 0.5 ? C.b500 : '#9AA4AE'}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="${r3(k)}"/>`;
    }
    return g;
  }
  function scManda(t) {
    const t0 = Q[9];
    let s = salaHoje(t, { noite: 1 });
    const B = sentado({ x: 960, y: 700, s: 1.0, c: HOJE, t, k: 1, bob: resp(t) * 2, tilt: 6,
      face: { look: [0, 0.7], blink: piscar(t, 4), curve: 0.15 },
      armL: { to: [-56, -176], hand: 'mitt', front: true }, armR: { to: [56, -176], hand: 'mitt', front: true } });
    s += B.tudo;
    const px = 960, py = 840 - 176 - 50, ps = 0.55;
    s += celular(px, py, ps, telaChat(t), -4);
    s += [-1, 1].map((sd) => `<ellipse cx="${f1(px + sd * 50)}" cy="${f1(py + 40)}" rx="24" ry="36" fill="${HOJE.skin}" ${stk(5)}/>`).join('');
    s += `<g style="mix-blend-mode:screen">${brilho(px, py, 240, 0.35, 'pnLuzQ')}</g>`;
    const [cx, cy, z] = t < T.manda - 0.3 ? cmv(t, t0, T.manda - 0.3, [980, 540, 1.1], [970, 540, 1.2]) : cmv(t, T.manda - 0.3, T.manda + 0.3, [970, 540, 1.2], [px, py - 60, 1.75], EZ.snap);
    return QC(olhar(s, cx, cy, z + 0.04 * prog(t, T.manda, Q[10])), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 6b. "E se você quer ler a Bíblia todo dia, o PregaAI monta um plano de leitura sob medida pra você."
  // As duas mãos com o celular de perto: primeiro a Bíblia aberta e os dias da semana acendendo no "todo dia"; no "PregaAI",
  // o app abre e o plano vai marcando.
  function telaBiblia(t) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    g += `<g transform="translate(0 -30)"><path d="M 0 -30 C -20 -40 -44 -40 -54 -34 L -54 30 C -44 24 -20 24 0 34 Z" fill="#FFFFFF" stroke="${C.ink}" stroke-width="3"/><path d="M 0 -30 C 20 -40 44 -40 54 -34 L 54 30 C 44 24 20 24 0 34 Z" fill="#FFFFFF" stroke="${C.ink}" stroke-width="3"/>` +
      [-18, -6, 6].map((yy) => `<path d="M -44 ${yy} L -10 ${yy + 3} M 10 ${yy + 3} L 44 ${yy}" stroke="#B9B2A6" stroke-width="2.5"/>`).join('') + `</g>`;
    for (let i = 0; i < 7; i++) {
      const on = prog(t, T.todo + i * 0.1, T.todo + i * 0.1 + 0.15);
      g += `<circle cx="${-48 + i * 16}" cy="50" r="6" fill="${on > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2"/>`;
    }
    return g;
  }
  function scApp(t) {
    const t0 = Q[10], a = E.inOut(prog(t, T.pregaai - 0.3, T.pregaai + 0.1));
    let s = salaHoje(t, { noite: 1 });
    const tela = a < 0.5 ? telaBiblia(t) : telaApp(t, T.pregaai - 0.1);
    s += maoCelular(t, 960, 470, 1, tela);
    s += `<g style="mix-blend-mode:screen">${brilho(960, 470, 420, 0.25 + 0.2 * pulso(t, T.pregaai, 0.6), 'pnLuzQ')}</g>`;
    const z = 1.0 + 0.06 * E.inOut(prog(t, t0, Q[11])) + empurra(t, T.pregaai, 0.04);
    return QC(olhar(s, 960, 480, z), { vig: 1.35 });
  }

  const cenas = [
    { a: Q[0], b: Q[1], f: scVolta, ref: null, cut: true },
    { a: Q[1], b: Q[2], f: scRompe, ref: null, cut: true },
    { a: Q[2], b: Q[3], f: scDigno, ref: [[seg(L(2)), 'Apocalipse 5:9']], cut: true },
    { a: Q[3], b: Q[4], f: scCanta, ref: null, cut: true },
    { a: Q[4], b: Q[5], f: scMarca, ref: null, cut: true },
    { a: Q[5], b: Q[6], f: scNacoes, ref: null, cut: true },
    { a: Q[6], b: Q[7], f: scAbre, ref: null, cut: true },
    { a: Q[7], b: Q[8], f: scOra, ref: null, cut: true },
    { a: Q[8], b: Q[9], f: scFio, ref: null, cut: true },
    { a: Q[9], b: Q[10], f: scManda, ref: null, cut: true },
    { a: Q[10], b: Q[11], f: scApp, ref: null, cut: true },
  ];
  const som = [
    // 0. rebobinar
    [T.volta - 0.2, 'whoosh2', 0.35], [T.volta, 'vento_a', 0.2, 1.2],
    // 1. o selo rompe
    [T.cordeiro1 - 0.2, 'ceu_abre', 0.25], [T.rompe, 'carimbo', 0.4], [T.rompe + 0.1, 'vidro', 0.25],
    // 2. digno, o céu canta, a marca, as nações
    [T.digno, 'sino_grave', 0.3], [Q[3] - 0.05, 'whoosh2', 0.25], [T.canta, 'ceu_abre', 0.3], [T.ele, 'sino_grave', 0.25],
    [T.tribo, 'multidao', 0.22, T.nacao + 1 - T.tribo], [T.tribo, 'tambor', 0.25], [T.lingua, 'tambor', 0.25], [T.povo, 'tambor', 0.25], [T.nacao, 'tambor', 0.35],
    // 3. os cavaleiros recebem; o Cordeiro abre
    [T.recebem, 'tinido_a', 0.25], [T.cordeiro3 - 0.25, 'whoosh2', 0.3], [T.abre, 'carimbo', 0.4], [T.abre + 0.1, 'ceu_abre', 0.25],
    // 4. o quarto de noite
    [Q[7], 'grilos', 0.12, Q[8] - Q[7]],
    // 5. o fio de luz sobe
    [T.sobe - 0.1, 'riser', 0.25], [T.deus, 'sino_grave', 0.3], [T.santos, 'ceu_abre', 0.3],
    // 6. a bolha e o app
    [T.manda, 'notificacao', 0.35], [T.pregaai, 'toque', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas, ...BLOCO_10.cenas, ...BLOCO_11.cenas, ...BLOCO_12.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume] (função, como o tempos_som.cjs espera)
const SOM = () => [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som, ...BLOCO_10.som, ...BLOCO_11.som, ...BLOCO_12.som];
