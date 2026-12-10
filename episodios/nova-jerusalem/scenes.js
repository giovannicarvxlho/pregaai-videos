// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/nova-jerusalem/montar.cjs`.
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


// ====================================================================== bloco 1
// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 10), de LIMITES[0] = 0 a LIMITES[1].
// A imagem faz o que a voz diz, frase a frase (leitura 33): o boneco sentado numa nuvem com a harpa (a imagem que muita
// gente faz); a nuvem se desfaz; a cidade desce do céu; a câmera afasta e a régua sobe até 2.200 km; empurrão até uma
// porta de pérola; João velho escrevendo em Patmos; a rua de ouro com o centro vazio (o contorno de um templo aparece e
// some); as três medidas iguais na cidade; o véu de uma sala onde só um homem entra, uma vez por ano; a cidade ao longe.
// Texto do gancho (ganchoTxt) do quadro 0 até o fim da 2ª frase.
// Fica fora do IIFE só o que o tempos_som.cjs lê.
const T_PEROLA = () => pw(4, 'pérola');                              // o impacto da abertura
const T_SILENCIO = () => seg(5) + 2.2;                               // a música cai antes de "Não vi templo algum"
const T_FIM1 = () => fim(10) + 0.14;

const BLOCO_1 = (() => {
  const T = {
    ceu: pw(0, 'céu'), nao: pw(1, 'não'), nuvem: pw(1, 'nuvem'),
    cidade: pw(2, 'cidade'), descendo: pw(2, 'descendo'),
    dois: pw(3, 'dois'), altura: pw(3, 'altura'),
    porta: pw(4, 'porta'), perola: T_PEROLA(),
    homem: pw(5, 'homem'), escreveu: pw(5, 'escreveu'), naovi: pw(5, 'não'), templo5: pw(5, 'templo'),
    sem: pw(6, 'sem'), templo6: pw(6, 'templo'),
    detalhe: pw(7, 'detalhe'), medidas7: pw(7, 'medidas'),
    comp: pw(8, 'comprimento'), larg: pw(8, 'largura'), alt: pw(8, 'altura'), iguais: pw(8, 'iguais'), como: pw(8, 'como'), so: pw(8, 'só'), entrar: pw(8, 'entrar'),
    vez: pw(9, 'vez'), ano: pw(9, 'ano'),
    fim10: pw(10, 'fim'), entender: pw(10, 'entender'), templo10: pw(10, 'templo'),
  };
  const C = [0, at(2), at(3), at(4), at(5), at(6), at(7), at(8), T.como - 0.12, at(9), at(10), LIMITES[1]];

  // ---------------------------------------------------------------- 0-1. a nuvem com o boneco e a harpa, que se desfaz
  // "Como vai ser o céu? A Bíblia não promete eternidade numa nuvem." O boneco balança os pés, olha em volta, dedilha a
  // harpa; em "não" a nuvem começa a se desfazer e o boneco some junto, como névoa; a câmera sobe para o céu aberto.
  function scNuvem(t) {
    const d = E.inOut(prog(t, T.nao, fim(1) + 0.05)), sobe = E.inOut(prog(t, T.nuvem - 0.3, C[1]));
    let s = ceuDia(t, { raios: 0.35 + 0.5 * sobe, rx: 1200, ry: -500 });
    const by = 690 + Math.sin(t * 1.1) * 8;
    s += nuvemG(960, by + 70, 0.86, t, { desfaz: d, seed: 4 });
    // o boneco sentado na nuvem, balançando os pés, com a harpa do lado; dedilha em "céu"
    if (d < 0.98) {
      const ded = Math.sin(t * 9) * 10 * clamp(prog(t, T.ceu - 0.4, T.ceu) * (1 - prog(t, T.nao, T.nao + 0.4)));
      const B = sentado({ x: 880, y: by + 20, s: 0.7, c: HOJE, t, k: 1, bob: Math.sin(t * 2.2) * 3,
        face: { look: [lerp(0.5, -0.2, prog(t, 0.2, 0.9)), -0.3], curve: 0.4, blink: piscar(t, 2) },
        armR: { to: [190 + ded, -190], hand: 'mitt', front: true }, armL: { to: [-118, -150], hand: 'mitt' } });
      const pe = Math.sin(t * 4.2) * 10;
      s += OP(1 - d, harpa(1150, by + 26, 0.7, 8) + B.tudo);
    }
    s += ciscos(t, -100, -100, 2100, 900, 14, 5, '#FFFFFF');
    const z = lerp(1.18, 1.06, E.out(prog(t, 0, T.nao))), cy = lerp(600, 360, sobe);
    return NJ(olhar(s, 960, cy, z + 0.04 * Math.sin(t * 0.7)) + ganchoTxt(t, 'SE NÃO É NUMA NUVEM,|COMO VAI SER O CÉU?', T.ceu, fim(1)), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 2. a cidade descendo do céu
  // A luz abre as nuvens no alto e a cidade desce, dourada, devagar; a câmera acompanha a descida.
  function scDesce(t) {
    const t0 = C[1], k = E.inOut(prog(t, t0 - 0.1, C[2] + 0.6)), abre = E.out(prog(t, t0, T.cidade + 0.2));
    let s = ceuDia(t, { raios: 0.5 + 0.5 * abre, rx: 960, ry: -500, abre: 0.6 + 0.6 * abre });
    // as nuvens que abrem dos dois lados
    s += cloud(lerp(560, -200, abre), -60, 2.4) + cloud(lerp(1180, 1900, abre), -20, 2.2);
    s += `<circle cx="960" cy="-200" r="${f1(700 + 300 * abre)}" fill="url(#njLuz)" opacity="${r3(0.7 * abre)}"/>`;
    const cyC = lerp(-260, 820, k);
    s += cidade(960, cyC, 640, t, { brilho: 1, portas: 1, grade: 0.6 });
    // a parte de baixo da cidade sai de uma névoa clara
    s += `<rect x="-600" y="${f1(cyC - 20)}" width="3120" height="140" fill="#FFFFFF" opacity="0.25" filter="url(#njBlur)"/>`;
    s += ciscos(t, -100, -100, 2100, 1100, 22, 9, '#FFF2C0');
    const z = 0.9 + 0.06 * prog(t, t0, C[2]), cy = lerp(360, 560, k);
    return NJ(olhar(s, 960, cy, z), { vig: 0.75 });
  }

  // ---------------------------------------------------------------- 3. o tamanho: a câmera afasta e a régua sobe
  // "Com dois mil e duzentos quilômetros de altura." A cidade pousa sobre a linha do horizonte (os montes da terra, bem
  // pequenos embaixo); a câmera afasta rápido; uma régua fina sobe do chão até o topo; o rótulo aparece em "altura".
  function scAltura(t) {
    const t0 = C[2], af = E.out(prog(t, t0, t0 + 0.7)), rg = E.inOut(prog(t, T.dois, T.altura + 0.25));
    let s = ceuDia(t, { raios: 0.7, rx: 960, ry: -900, nuvens: false });
    s += cloud(-200 + t * 6, 300, 0.7) + cloud(1700 - t * 5, 520, 0.5);
    // a terra embaixo: montes pequenos
    s += montanhas(t, { y: 980, hora: 'dia', alto: 0.35, seed: 12 });
    s += cidade(960, 960, 860, t, { brilho: 1, portas: 1 });
    s += regua(300, 960, 100, rg, '2.200 KM', { fs: 96 });
    const z = lerp(1.6, 0.9, af) - 0.02 * prog(t, t0 + 0.7, C[3]), cy = lerp(780, 520, af);
    const [sx, sy] = tremor(t, T.altura + 0.2, 6, 0.3);
    return NJ(olhar(s, 960, cy, z, sx, sy), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 4. a porta de pérola
  // "Cada porta, uma pérola só." Empurrão rápido até uma porta; o nácar corre; em "pérola" o brilho bate.
  function scPorta(t) {
    const t0 = C[3], vai = E.inOut(prog(t, t0 - 0.05, t0 + 0.55)), bate = pulso(t, T.perola, 0.6);
    let s = portaPerola(960, 1020, 1.05, t, { luz: 1 + 0.4 * bate });
    s += ciscos(t, 200, 0, 1500, 1000, 18, 4, '#FFFFFF');
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="560" r="${f1(300 + 300 * bate)}" fill="url(#njLuz)" opacity="${r3(0.7 * bate)}"/></g>`;
    const z = lerp(0.55, 1.0, vai) + empurra(t, T.perola, 0.06), [sx, sy] = tremor(t, T.perola, 5, 0.3);
    return NJ(olhar(s, 960, lerp(400, 560, vai), z, sx, sy), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 5. João em Patmos, escrevendo
  // "E o homem que viu tudo escreveu uma frase estranha: 'Não vi templo algum na cidade.'" João velho, sentado numa
  // pedra na ilha, o mar atrás, escreve num rolo à luz de uma lamparina; em "Não vi templo" ele para e olha para cima.
  function scJoao(t) {
    const t0 = C[4], para = E.inOut(prog(t, T.naovi - 0.3, T.naovi + 0.3)), esc = (1 - para) * Math.sin(t * 7) * 8;
    let s = patmos(t, { solY: 520, solX: 1560 });
    s += tinta('#3A3060', 0.25);
    s += lamparina(1270, 760, 0.85, t);
    const J = sentado({ x: 900, y: 800, s: 0.95, c: JOAO_V, t, k: 1, bob: resp(t) * 2,
      face: { look: para > 0.5 ? [0.2, -0.85] : [0.55, 0.75], lid: 0.25 * (1 - para), brow: para > 0.5 ? [[-0.2, 0.4], [-0.2, 0.4]] : [[0, 0], [0, 0]], blink: piscar(t, 3), curve: 0 },
      armR: { to: [170 + esc, -130 + esc * 0.3], hand: 'mitt', front: true, prop: (x, y) => pena(x + 6, y - 6, 0.5, -20) },
      armL: { to: [70, -120], hand: 'mitt', front: true } });
    s += J.tudo + rolo(1040, 690, 0.62, clamp(prog(t, t0, T.naovi + 0.8)), 6);
    s += `<g style="mix-blend-mode:screen">${brilho(1150, 640, 320, 0.4 + 0.05 * Math.sin(t * 9), 'jzGlow')}</g>`;
    const z = lerp(1.05, 1.22, E.inOut(prog(t, t0, C[5]))), cx = lerp(1000, 960, prog(t, t0, C[5]));
    return NJ(olhar(s, cx, lerp(600, 520, E.inOut(prog(t, t0, C[5]))), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 6. a cidade sem templo
  // "Uma cidade de Deus sem templo." A rua de ouro de dentro; no centro, o contorno tracejado de um templo aparece em
  // "Deus" e se desfaz em "sem templo": no lugar dele, só a luz.
  function temploFantasma(x, y, s, op) {
    if (op <= 0.01) return '';
    let g = `<path d="M -260 0 L -260 -300 L 0 -440 L 260 -300 L 260 0 Z M -200 0 L -200 -290 M -100 0 L -100 -290 M 0 0 L 0 -290 M 100 0 L 100 -290 M 200 0 L 200 -290 M -290 -300 L 290 -300" fill="none" stroke="#7A5A20" stroke-width="10" stroke-dasharray="26 18" stroke-linecap="round" stroke-linejoin="round"/>`;
    return OP(op, G(x, y, s, g));
  }
  function scSemTemplo(t) {
    const t0 = C[5], ap = E.out(prog(t, t0 + 0.1, t0 + 0.6)), some = E.inOut(prog(t, T.sem, T.templo6 + 0.3));
    let s = ruaOuro(t, { vazio: some, portas: true });
    s += temploFantasma(960, 470, 0.75 + 0.15 * some, ap * (1 - some));
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, C[6])));
    return NJ(olhar(s, 960, 470, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 7-8a. as medidas iguais
  // "E tem um detalhe nas medidas dela que quase ninguém percebe." A cidade de perto, as bordas acendendo devagar.
  // "Ela tem comprimento, largura e altura iguais," uma seta por palavra, as três do mesmo tamanho.
  function bordas(cx, base, L, k) {
    if (k <= 0.01) return '';
    const x0 = cx - L / 2, x1 = cx + L / 2, y1 = base - L, dx = L * 0.34, dy = -L * 0.22;
    const d = `M ${x0} ${base} L ${x1} ${base} L ${x1 + dx} ${base + dy} L ${x1 + dx} ${y1 + dy} L ${x0 + dx} ${y1 + dy} L ${x0} ${y1} Z M ${x1} ${base} L ${x1} ${y1} L ${x0} ${y1} M ${x1} ${y1} L ${x1 + dx} ${y1 + dy}`;
    return `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${r3(1 - k)}" opacity="0.9"/>`;
  }
  function scMedidas(t) {
    const t0 = C[6];
    let s = ceuDia(t, { raios: 0.5, rx: 960, ry: -800, nuvens: false }) + cloud(-100 + t * 8, 200, 0.8) + cloud(1600 - t * 6, 120, 0.6);
    s += cidade(900, 790, 560, t, { brilho: 0.9, portas: 1, grade: 0.4 });
    s += bordas(900, 790, 560, E.inOut(prog(t, T.detalhe, T.medidas7 + 1.2)));
    // as três setas, uma por palavra (o rótulo "=" vem em "iguais")
    const L = 560, x0 = 900 - L / 2, x1 = 900 + L / 2, base = 790, y1 = base - L, dx = L * 0.34, dy = -L * 0.22, off = 40;
    const ig = pop(t, T.iguais, 0.35);
    s += medida([x0, base + off], [x1, base + off], prog(t, T.comp - 0.1, T.comp + 0.45), '', {});
    s += medida([x1 + dx + off, base + dy], [x1 + dx + off, y1 + dy], prog(t, T.alt - 0.1, T.alt + 0.45), '', {});
    s += medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], prog(t, T.larg - 0.1, T.larg + 0.45), '', {});
    // em "iguais" as três setas acendem juntas em ouro
    if (ig > 0.01) { const cor = '#FFD84A'; s += OP(clamp(ig), medida([x0, base + off], [x1, base + off], 1, '', { cor }) + medida([x1 + dx + off, base + dy], [x1 + dx + off, y1 + dy], 1, '', { cor }) + medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], 1, '', { cor })); }
    const z = lerp(0.98, 1.06, E.inOut(prog(t, t0, C[8]))), cx = lerp(940, 1000, prog(t, t0, C[8]));
    return NJ(olhar(s, cx, 520, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 8b-9. o lugar onde só um homem entrava
  // "como um lugar onde só um homem podia entrar. Uma vez por ano." Escuro; um véu grande, a luz atrás dele; um homem
  // de costas, sozinho, anda até o véu; em "uma vez" ele passa pela fresta e o véu fecha; a luz some.
  function scVeu(t) {
    const t0 = C[8], anda = E.inOut(prog(t, t0, T.entrar + 0.2)), entra = E.inOut(prog(t, T.vez - 0.2, T.ano + 0.1)), apaga = E.inOut(prog(t, T.ano + 0.1, C[10] + 0.3));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#140E0A"/><rect x="-800" y="880" width="3520" height="700" fill="#2A1E14"/>`;
    s += `<circle cx="960" cy="540" r="900" fill="url(#njLuz)" opacity="${r3(0.35 * (1 - apaga))}"/>`;
    s += OP(1, veil(0, 520, 1400, 90, 880, { id: 'njV1', querubins: 1, linho: true }));
    // a fresta de luz no meio do véu quando o homem passa
    const fr = Math.sin(PI * entra);
    if (fr > 0.01) s += `<rect x="${f1(960 - 30 * fr)}" y="90" width="${f1(60 * fr)}" height="790" fill="#FFF4C8" opacity="${r3(0.9 * fr)}"/><g style="mix-blend-mode:screen">${brilho(960, 520, 520 * fr, 0.7 * fr, 'jzGlowW')}</g>`;
    const H_ = costas({ x: lerp(1500, 980, anda), y: 860, s: 0.56, c: SUMO_SAC, t, walk: anda < 0.98 ? t * 7 : null, noShadow: true });
    s += OP(1 - entra, sil(H_.tudo, { op: 0.8, rim: 'pnRimQ', dx: -6, dy: -3 }));
    s += escurece(0.55 * apaga);
    const z = lerp(1.05, 1.15, E.inOut(prog(t, t0, C[10]))) + empurra(t, T.vez, 0.04);
    return NJ(olhar(s, 960, 540, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 10. a promessa
  // "No fim, você vai entender por que essa cidade não precisa de templo." A cidade ao longe, sobre a terra, com a luz;
  // a câmera afasta devagar; em "templo" a luz da cidade bate uma vez.
  function scPromessa(t) {
    const t0 = C[10], bate = pulso(t, T.templo10, 0.7);
    let s = ceu('tarde', t, { solX: 1600, solY: 560 }) + raiosLuz(t, 960, -400, 0.5, 1, 9, 1600);
    s += montanhas(t, { y: 900, hora: 'tarde', alto: 0.6, seed: 31 });
    s += cidade(960, 820, 520, t, { brilho: 1 + 0.4 * bate, portas: 1, grade: 0.5 });
    s += ciscos(t, -100, -100, 2100, 1000, 18, 12, '#FFE6A0');
    const z = lerp(1.25, 1.0, E.out(prog(t, t0, C[11])));
    return NJ(olhar(s, 960, 520, z), { vig: 0.9 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scNuvem, ref: null, cut: true },
    { a: C[1], b: C[2], f: scDesce, ref: [[seg(2), 'Apocalipse 21:2']], cut: true },
    { a: C[2], b: C[3], f: scAltura, ref: [[seg(3), 'Apocalipse 21:16']], cut: true },
    { a: C[3], b: C[4], f: scPorta, ref: [[seg(4), 'Apocalipse 21:21']], cut: true },
    { a: C[4], b: C[5], f: scJoao, ref: [[seg(5), 'Apocalipse 21:22']], cut: true },
    { a: C[5], b: C[6], f: scSemTemplo, ref: null, cut: true },
    { a: C[6], b: C[8], f: scMedidas, ref: [[seg(8), 'Apocalipse 21:16']], cut: true },
    { a: C[8], b: C[10], f: scVeu, ref: [[seg(9), 'Levítico 16:34']], cut: true },
    { a: C[10], b: C[11], f: scPromessa, ref: null, cut: true },
  ];
  const som = [
    // 0-1. a nuvem: brisa, a harpa (toque leve), a nuvem que se desfaz
    [0, 'brisa', 0.35, C[1] + 0.3], [T.ceu - 0.2, 'tinido_a', 0.3], [T.nao, 'sugada', 0.35], [T.nuvem, 'vento_a', 0.25, 1.4],
    // 2. a cidade descendo
    [C[1] - 0.1, 'ceu_abre', 0.5], [C[1] + 0.2, 'riser', 0.35],
    // 3. a régua e a altura
    [C[2] - 0.12, 'whoosh2', 0.45], [T.dois, 'riser', 0.3], [T.altura + 0.2, 'baque', 0.45],
    // 4. a porta de pérola (o impacto da abertura)
    [C[3] - 0.15, 'whoosh2', 0.5], [T.perola - 0.05, 'tambor', 0.6], [T.perola, 'sino_grave', 0.45], [T.perola + 0.05, 'tinido_a', 0.4],
    // 5. João escrevendo
    [C[4], 'brisa', 0.25, C[5] - C[4]], [C[4] + 0.3, 'pena', 0.35], [C[4] + 1.6, 'escrita', 0.3], [T.naovi - 0.3, 'pergaminho', 0.3],
    // 6. sem templo
    [C[5], 'whoosh2', 0.3], [T.sem, 'sugada', 0.35],
    // 7-8. as medidas
    [C[6] - 0.1, 'whoosh2', 0.35], [T.detalhe, 'riser', 0.25], [T.comp, 'toque', 0.45], [T.larg, 'toque', 0.45], [T.alt, 'toque', 0.45], [T.iguais, 'marca', 0.5],
    // 8b-9. o véu
    [C[8] - 0.1, 'whoosh2', 0.3], [C[8], 'tocha', 0.22, C[10] - C[8]], ...[0, 1, 2, 3, 4].map((i) => [C[8] + 0.2 + i * 0.45, 'passos_b', 0.28]), [T.vez - 0.1, 'pano', 0.4], [T.ano + 0.1, 'baque', 0.35],
    // 10. a promessa
    [C[10] - 0.1, 'ceu_abre', 0.35], [T.templo10, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 2
// Bloco 2: quem viu (parte 2 do roteiro, frases 11 a 16), de LIMITES[1] a LIMITES[2].
// João velho na praia de Patmos ao entardecer; a câmera afasta e mostra a ilha sozinha no mar; o anjo aparece na luz e
// diz "Venha" (João protege os olhos e depois olha); a cruz em silhueta no monte ao amanhecer ("o Cordeiro é Jesus"); o
// anjo levanta o braço para o céu; João, pequeno no alto de um monte, vê a cidade descer (Ap 21:10).
const BLOCO_2 = (() => {
  const T = {
    joao: pw(11, 'joão'),
    ilha: pw(12, 'ilha'), patmos: pw(12, 'patmos'), jesus12: pw(12, 'jesus'),
    anjo: pw(13, 'anjo'), venha: pw(13, 'venha'), noiva: pw(13, 'noiva'), cordeiro13: pw(13, 'cordeiro'),
    cordeiro14: pw(14, 'cordeiro'), jesus14: pw(14, 'jesus'),
    prometeu: pw(15, 'prometeu'), mostrar: pw(15, 'mostrar'), noiva15: pw(15, 'noiva'),
    mostrou: pw(16, 'mostrou'), cidade: pw(16, 'cidade'),
  };
  const C = [LIMITES[1], at(12), at(13), at(14), at(15), at(16), LIMITES[2]];

  // ---------------------------------------------------------------- 11. João na praia de Patmos
  // "Quem viu essa cidade foi um homem chamado João." João velho, de pé na praia, o vento no manto, olhando o mar; a
  // câmera empurra devagar até ele; em "João" ele vira o rosto para a câmera.
  function scPraia(t) {
    const t0 = C[0], vira = E.inOut(prog(t, T.joao - 0.35, T.joao + 0.2));
    let s = patmos(t, { solX: 1560, solY: 500 });
    s += tinta('#3A3060', 0.12);
    const J = fig({ x: 820, y: 800, s: 0.92, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.45 + 0.15 * Math.sin(t * 1.3), lean: -2,
      face: { look: [lerp(0.85, 0.1, vira), lerp(-0.1, 0.2, vira)], blink: piscar(t, 4), lid: 0.2, curve: 0 },
      armL: { to: [-104, -130] }, armR: { to: [100, -132] } });
    s += J.tudo;
    s += vento(t, { n: 6, op: 0.22, y0: 200, y1: 700, ang: -4, sp: 900, cor: '#FFF2DC', seed: 17 });
    const z = lerp(1.0, 1.16, E.inOut(prog(t, t0, C[1]))), cx = lerp(960, 880, E.inOut(prog(t, t0, C[1])));
    return NJ(olhar(s, cx, lerp(560, 500, prog(t, t0, C[1])), z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 12. a ilha sozinha no mar
  // "Ele estava numa ilha chamada Patmos, por causa do testemunho de Jesus." A câmera sai do João e afasta rápido: a
  // ilha de pedra, pequena, sozinha no mar ao entardecer, e o João minúsculo no alto dela.
  function ilha(t) {
    let g = `<path d="M 620 620 C 680 560 760 520 840 500 C 900 470 960 460 1010 480 C 1080 500 1150 540 1220 580 C 1270 600 1310 615 1340 630 Z" fill="#8A7058" ${stk(6)}/>`;
    g += `<path d="M 840 500 C 900 470 960 460 1010 480 C 980 520 930 560 880 600 L 760 620 C 790 570 810 530 840 500 Z" fill="#9C8268"/>`;
    g += `<path d="M 700 600 q 30 -30 60 -40 M 1100 560 q 40 10 70 40 M 930 500 q 10 40 -10 80" fill="none" stroke="#5A4634" stroke-width="5" stroke-linecap="round"/>`;
    g += `<path d="M 600 628 Q 980 650 1360 632" fill="none" stroke="#FFF2DC" stroke-width="6" opacity="${r3(0.5 + 0.3 * Math.sin(t * 2))}" stroke-linecap="round"/>`;
    // João minúsculo no alto da ilha
    g += fig({ x: 960, y: 474, s: 0.075, c: JOAO_V, t, cloakWind: 0.5, noShadow: true }).tudo;
    return g;
  }
  function scIlha(t) {
    const t0 = C[1], k = E.out(prog(t, t0, t0 + 0.9));
    let s = ceu('tarde', t, { solX: 1500, solY: 380 });
    s += marGal(t, { hora: 'tarde', y: 470, bravo: 0.2, reflexo: 1500 });
    s += ilha(t);
    s += passaros(t, 4, 200, 3, '#3A2F3A');
    const z = lerp(5.2, 1.0, k) - 0.04 * prog(t, t0 + 0.9, C[2]), cy = lerp(440, 520, k);
    return NJ(olhar(s, 960, cy, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 13. o anjo: "Venha, eu lhe mostrarei a noiva"
  // O anjo aparece num clarão na frente do João; João protege os olhos com a mão e depois baixa a mão e olha. O anjo
  // fala (a boca no ritmo da voz, só na fala dele) e chama com o braço em "Venha".
  function scAnjo(t) {
    const t0 = C[2], ap = E.out(prog(t, T.anjo - 0.25, T.anjo + 0.35)), baixa = E.inOut(prog(t, T.venha - 0.1, T.venha + 0.45));
    const fala = t >= T.venha - 0.05 ? 1 : 0;
    let s = patmos(t, { solX: 1600, solY: 520 }) + tinta('#2A2450', 0.55);
    s += `<circle cx="1300" cy="560" r="${f1(560 * ap)}" fill="url(#jzGlow)" opacity="${r3(0.55 * ap)}"/>`;
    s += raiosLuz(t, 1280, 420, 0.5 * ap, 6.2, 12, 900);
    // João à esquerda, virado para o anjo; a mão na testa, depois desce
    const mao = kf2(t, [[t0, [96, -132]], [T.anjo + 0.1, [70, -440], EZ.snap], [T.venha - 0.1, [70, -440]], [T.venha + 0.45, [104, -140]]]);
    const J = fig({ x: 600, y: 820, s: 0.86, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.25, lean: lerp(0, -5, ap) * (1 - baixa) + 3 * baixa,
      face: { look: [0.85, -0.05], blink: piscar(t, 4), lid: lerp(0.6, 0, baixa) * ap, brow: [[-0.3 * (1 - baixa), 0.2 + 0.3 * baixa], [-0.3 * (1 - baixa), 0.2 + 0.3 * baixa]], wide: 0.35 * baixa, curve: 0 },
      armR: { to: mao, hand: 'mitt', front: true }, armL: { to: [-104, -130] } });
    s += J.tudo;
    // o anjo, de pé na luz, um pouco acima do chão; o braço esquerdo chama em "Venha"
    if (ap > 0.01) {
      const ch = Math.sin(PI * prog(t, T.venha - 0.1, T.venha + 0.9)), acena = Math.sin(t * 9) * 16 * ch;
      const A = fig({ x: 1300, y: 800 - 16 + Math.sin(t * 1.5) * 8, s: 0.92, c: ANJO, t, bob: resp(t, 1) * 2,
        face: { look: [-0.8, 0.05], blink: piscar(t, 7), curve: 0.25, open: 0.32 * bocaDe(t, 13) * fala },
        armL: { to: [lerp(-100, -210, ch) + acena * 0.4, lerp(-130, -300, ch) + acena], hand: 'mitt' }, armR: { to: [104, -136] } });
      s += OP(ap, `<g style="mix-blend-mode:screen">${brilho(1300, 580, 300, 0.9, 'jzGlowW')}</g>` + A.tudo);
    }
    s += clarao(0.75 * Math.sin(PI * prog(t, T.anjo - 0.2, T.anjo + 0.4)), '#FFF8E8');
    const z = lerp(1.06, 1.14, E.inOut(prog(t, t0, C[3]))) + empurra(t, T.venha, 0.03);
    return NJ(olhar(s, 950, 520, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 14. o Cordeiro é Jesus: a cruz no monte
  // "O Cordeiro, no Apocalipse, é Jesus." A cruz em silhueta no alto do monte, ao amanhecer, com um brilho leve.
  function scCruz(t) {
    const t0 = C[3], br = E.inOut(prog(t, T.jesus14 - 0.4, T.jesus14 + 0.5));
    let s = ceu('aurora', t, { solX: 1060, solY: 470 });
    s += cruzMonte(960, 470, 0.78, { cor: '#2A2232', rim: 0.55, brilho: 0.3 + 0.7 * br, lado: 1 });
    s += ciscos(t, -100, 0, 2100, 900, 10, 21, '#FFE6C0');
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[4])));
    return NJ(olhar(s, 960, lerp(500, 420, prog(t, t0, C[4])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 15. o anjo prometeu mostrar a noiva
  // De volta ao anjo e ao João: o anjo levanta o braço para o céu; João olha para onde ele aponta, na expectativa.
  function scPromete(t) {
    const t0 = C[4], le = E.inOut(prog(t, T.prometeu - 0.2, T.mostrar + 0.2));
    let s = patmos(t, { solX: 1600, solY: 520 }) + tinta('#2A2450', 0.5);
    s += `<circle cx="1300" cy="560" r="560" fill="url(#jzGlow)" opacity="0.55"/>`;
    s += raiosLuz(t, 1700, -200, 0.4 * le, 2, 7, 1400);
    const J = fig({ x: 600, y: 820, s: 0.86, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.25,
      face: { look: [lerp(0.85, 0.55, le), lerp(-0.05, -0.85, le)], blink: piscar(t, 4), wide: 0.3, brow: [[-0.1, 0.45], [-0.1, 0.45]], curve: 0.1 },
      armR: { to: [104, -140] }, armL: { to: [-104, -130] } });
    // o braço do anjo sobe pelo lado, sem passar por cima do ombro
    const mao = kf2(t, [[t0, [104, -136]], [T.prometeu, [190, -230]], [T.mostrar + 0.2, [150, -450], EZ.snap]]);
    const A = fig({ x: 1300, y: 784 + Math.sin(t * 1.5) * 8, s: 0.92, c: ANJO, t, bob: resp(t, 1) * 2,
      face: { look: [lerp(-0.8, 0.4, le), lerp(0.05, -0.7, le)], blink: piscar(t, 7), curve: 0.3 },
      armR: { to: mao, hand: 'mitt' }, armL: { to: [-104, -132] } });
    s += J.tudo + `<g style="mix-blend-mode:screen">${brilho(1300, 580, 300, 0.9, 'jzGlowW')}</g>` + A.tudo;
    const z = lerp(1.1, 1.0, E.inOut(prog(t, t0, C[5]))), cy = lerp(540, 460, le);
    return NJ(olhar(s, 960, cy, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 16. E mostrou uma cidade
  // João pequeno, de costas, no alto de um monte grande e alto (Ap 21:10); na frente dele, a cidade enorme descendo do
  // céu. A câmera começa perto dele e afasta para revelar; em "cidade" a luz bate.
  function scCidade(t) {
    const t0 = C[5], k = E.out(prog(t, t0, T.cidade + 0.2)), bate = pulso(t, T.cidade, 0.7), desce = E.out(prog(t, t0 - 0.3, C[6] + 0.8));
    let s = ceuDia(t, { raios: 0.8, rx: 1250, ry: -500, nuvens: false });
    s += cloud(200 + t * 8, 640, 1.1, '#FFFFFF', '#E6EEF8') + cloud(1500 - t * 6, 700, 0.9, '#FFFFFF', '#E6EEF8');
    s += cidade(1250, lerp(560, 720, desce), 620, t, { brilho: 1 + 0.5 * bate, portas: 1, grade: 0.55 });
    // o monte alto, à esquerda, em primeiro plano
    s += `<path d="M -700 1500 L -700 900 C -400 860 -100 760 160 640 C 260 600 330 590 400 610 C 520 650 640 760 760 900 C 860 1000 980 1100 1100 1500 Z" fill="#5A5468" ${stk(7)}/>`;
    s += `<path d="M 160 640 C 260 600 330 590 400 610 C 360 680 300 760 220 840 L 80 900 C 110 800 130 720 160 640 Z" fill="#6E6880"/>`;
    const J = costas({ x: 330, y: 606, s: 0.26, c: JOAO_V, t, cloakWind: 0.4, noShadow: true, armR: { to: [96, -140] }, armL: { to: [-96, -140] } });
    s += J.tudo;
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen"><circle cx="1250" cy="380" r="${f1(500 + 300 * bate)}" fill="url(#njLuz)" opacity="${r3(0.6 * bate)}"/></g>`;
    const [cx, cy, z] = [lerp(330, 900, k), lerp(520, 470, k), lerp(2.6, 0.95, k) - 0.03 * prog(t, T.cidade, C[6])];
    const [sx, sy] = tremor(t, T.cidade, 6, 0.35);
    return NJ(olhar(s, cx, cy, z, sx, sy), { vig: 0.85 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scPraia, ref: null, cut: true },
    { a: C[1], b: C[2], f: scIlha, ref: [[seg(12), 'Apocalipse 1:9']], cut: true },
    { a: C[2], b: C[3], f: scAnjo, ref: [[seg(13), 'Apocalipse 21:9']], cut: true },
    { a: C[3], b: C[4], f: scCruz, ref: [[seg(14), 'Apocalipse 5:6']], cut: true },
    { a: C[4], b: C[5], f: scPromete, ref: [[seg(15), 'Apocalipse 21:9']], cut: true },
    { a: C[5], b: C[6], f: scCidade, ref: [[seg(16), 'Apocalipse 21:10']], cut: true },
  ];
  const som = [
    // 11. a praia: vento e o mar
    [C[0] - 0.1, 'whoosh2', 0.3], [C[0], 'vento_a', 0.3, C[2] - C[0]], [C[0], 'agua', 0.3, C[2] - C[0]],
    // 12. a ilha
    [C[1] - 0.1, 'whoosh2', 0.42], [C[1] + 0.3, 'passaros', 0.2],
    // 13. o anjo
    [T.anjo - 0.3, 'riser', 0.35], [T.anjo, 'ceu_abre', 0.45], [T.venha - 0.1, 'pano', 0.3],
    // 14. a cruz
    [C[3] - 0.1, 'whoosh2', 0.3], [T.jesus14, 'sino_grave', 0.4],
    // 15. o braço do anjo
    [C[4] - 0.1, 'whoosh2', 0.28], [T.prometeu, 'pano', 0.3], [T.mostrar, 'riser', 0.3],
    // 16. a cidade
    [C[5] - 0.12, 'whoosh2', 0.45], [T.cidade - 0.05, 'tambor', 0.5], [T.cidade, 'ceu_abre', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 3
// Bloco 3: a primeira coisa, ela desce (parte 3 do roteiro, frases 17 a 22), de LIMITES[2] a LIMITES[3].
// O cartão 1; o mundo novo e claro (morros verdes, céu limpo, sem mar: Ap 21:1); a cidade descendo sobre a terra nova,
// com as pedras da muralha pegando a luz como enfeites de noiva; uma onda de luz passa pela terra seca e tudo fica novo;
// a luz do trono pulsando com a voz sobre gente de muitos povos; a memória do Éden (Adão e Eva escondidos atrás de um
// arbusto); de volta à cidade, as pessoas saem para a luz, sem se esconder.
const BLOCO_3 = (() => {
  const T = {
    ceu17: pw(17, 'céu'), terra17: pw(17, 'terra'),
    cidade18: pw(18, 'cidade'), descendo: pw(18, 'descendo'), preparada: pw(18, 'preparada'), noiva: pw(18, 'noiva'),
    fim19: pw(19, 'fim'), novas: pw(19, 'novas'), coisas: pw(19, 'coisas'),
    voz: pw(20, 'voz'), agora: pw(20, 'agora'), homens: pw(20, 'homens'),
    passos: pw(21, 'passos'), jardim: pw(21, 'jardim'), esconderam: pw(21, 'esconderam'),
    ninguem: pw(22, 'ninguém'), esconder: pw(22, 'esconder'), morar: pw(22, 'morar'), povo: pw(22, 'povo'),
  };
  const C = [LIMITES[2], T.ceu17 - 0.1, at(18), at(19), at(20), at(21), at(22), LIMITES[3]];

  // ---------------------------------------------------------------- peças do bloco
  // a terra nova: morros verdes em camadas, campo com capim e flores, céu limpo (sem mar). Chão a partir de y ~760.
  function terraNova(t, o = {}) {
    let s = ceuDia(t, { raios: o.raios ?? 0.6, rx: o.rx ?? 1300, ry: -500, nuvens: o.nuvens });
    s += `<path d="M -800 700 C -300 560 200 600 620 660 C 1000 710 1300 560 1700 590 C 2100 620 2400 660 2700 650 L 2700 1600 L -800 1600 Z" fill="#9CC48A" ${stk(5, '#6E9A60')}/>`;
    s += `<path d="M -800 800 C -200 720 400 760 900 790 C 1400 820 1900 740 2700 770 L 2700 1600 L -800 1600 Z" fill="#7FB25A" ${stk(6)}/>`;
    const r = rng(o.seed || 44);
    for (let i = 0; i < 40; i++) { const x = -600 + r() * 3100, y = 820 + r() * 600; s += `<path d="M ${f1(x)} ${f1(y)} q 3 -18 -2 -28 M ${f1(x + 8)} ${f1(y)} q 2 -20 8 -30" fill="none" stroke="#5E9244" stroke-width="4" stroke-linecap="round"/>`; }
    if (o.arvores) [[180, 760, 0.8, 1], [560, 700, 0.5, 2], [1500, 640, 0.45, 3], [1780, 770, 0.85, 4]].forEach(([x, y, k, sd]) => (s += arvoreRedonda(x, y, k, t, sd)));
    for (let i = 0; i < 26; i++) {
      const x = -600 + r() * 3100, y = 830 + r() * 560, rr = 10 + r() * 6, cor = ['#F6E27A', '#F4A6C0', '#FFFFFF', '#B9A6F2'][i % 4];
      s += `<g transform="translate(${f1(x)} ${f1(y)})">${[0, 1, 2, 3, 4].map((k) => `<circle cx="${f1(Math.cos(k * 1.257) * rr)}" cy="${f1(Math.sin(k * 1.257) * rr)}" r="${f1(rr * 0.62)}" fill="${cor}" ${stk(2.5)}/>`).join('')}<circle r="${f1(rr * 0.45)}" fill="#F2B23A" ${stk(2.5)}/></g>`;
    }
    return s;
  }
  // árvore comum de copa redonda (não é a árvore da vida), base em (x, y), s = 1: ~420 de altura
  function arvoreRedonda(x, y, s, t, seed = 1) {
    const bal = Math.sin(t * 1.1 + seed) * 3, copa = [[-80, -300, 100], [70, -310, 110], [0, -380, 120], [-20, -270, 90]];
    let g = `<path d="M -22 0 C -18 -90 -26 -170 -12 -240 L 14 -240 C 26 -170 18 -90 24 0 Z" fill="#8A5A36" ${stk(6)}/>`;
    copa.forEach(([cx, cy, r]) => (g += `<circle cx="${cx + bal}" cy="${cy}" r="${r + 7}" fill="${OL}"/>`));
    copa.forEach(([cx, cy, r], i) => (g += `<circle cx="${cx + bal}" cy="${cy}" r="${r}" fill="${i % 2 ? '#5FA048' : '#6DB052'}"/>`));
    g += `<circle cx="${-30 + bal}" cy="-400" r="46" fill="#9CD07A" opacity="0.7"/>`;
    return G(x, y, s, g);
  }
  // as pedras preciosas na muralha da cidade (Ap 21:18-20), brilhando como enfeites; mesmo (cx, base, L) da cidade()
  function joias(cx, base, L, t, op) {
    if (op <= 0.01) return '';
    const x0 = cx - L / 2, mh = L * 0.14, cores = ['#5AA0F0', '#4ABF7A', '#A06AE0', '#F2C24A', '#F07A8A', '#6AD0E0'];
    let g = '';
    for (let i = 0; i < 12; i++) {
      const x = x0 + (L * (i + 0.5)) / 12, y = base - mh * (0.3 + 0.4 * ((i * 7) % 3) / 2), k = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.9), r = L * 0.02;
      g += `<path d="M ${f1(x)} ${f1(y - r * 1.4)} L ${f1(x + r)} ${f1(y)} L ${f1(x)} ${f1(y + r * 1.4)} L ${f1(x - r)} ${f1(y)} Z" fill="${cores[i % 6]}" stroke="${OL}" stroke-width="${f1(Math.max(1.5, L * 0.003))}"/>`;
      g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 3.5)}" fill="url(#jzGlowW)" opacity="${r3(0.75 * k)}"/>`;
    }
    return OP(op, g);
  }
  // a terra seca e a árvore sem folhas (o mesmo lugar da terra nova, para a onda de luz trocar uma pela outra)
  function terraSeca(t) {
    const id = 'njSeca' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9AE9C"/><stop offset="1" stop-color="#E2D6C0"/></linearGradient><rect x="-800" y="-900" width="3520" height="2900" fill="url(#${id})"/>`;
    s += `<path d="M -800 700 C -300 560 200 600 620 660 C 1000 710 1300 560 1700 590 C 2100 620 2400 660 2700 650 L 2700 1600 L -800 1600 Z" fill="#B9A27E" ${stk(5, '#8E7A5A')}/>`;
    s += `<path d="M -800 800 C -200 720 400 760 900 790 C 1400 820 1900 740 2700 770 L 2700 1600 L -800 1600 Z" fill="#A8885E" ${stk(6)}/>`;
    const r = rng(52);
    for (let i = 0; i < 22; i++) { const x = -600 + r() * 3100, y = 830 + r() * 560; s += `<path d="M ${f1(x)} ${f1(y)} l ${f1(30 + r() * 30)} ${f1(8 + r() * 10)} l ${f1(20 + r() * 20)} ${f1(-14 + r() * 8)} l ${f1(30 + r() * 30)} ${f1(10)}" fill="none" stroke="#6E5438" stroke-width="4" stroke-linecap="round"/>`; }
    // a árvore seca
    s += G(1180, 800, 1, `<path d="M -26 0 C -22 -110 -36 -190 -14 -270 L 16 -270 C 34 -190 24 -110 30 0 Z" fill="#7A6450" ${stk(6)}/>` +
      `<path d="M -6 -250 C -50 -300 -110 -310 -150 -360 M 6 -260 C 50 -300 110 -320 150 -380 M -40 -300 C -60 -340 -50 -380 -70 -420 M 60 -310 C 70 -350 60 -390 90 -430" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="M -6 -250 C -50 -300 -110 -310 -150 -360 M 6 -260 C 50 -300 110 -320 150 -380 M -40 -300 C -60 -340 -50 -380 -70 -420 M 60 -310 C 70 -350 60 -390 90 -430" fill="none" stroke="#7A6450" stroke-width="12" stroke-linecap="round"/>`);
    return s;
  }

  // ---------------------------------------------------------------- 17. "A primeira: um novo céu e uma nova terra."
  const scCartao = (t) => coisa(t, C[0], 1, 'NOVO CÉU E NOVA TERRA');
  // a terra nova clara; a luz do dia se espalha (um clarão que abre) e a câmera afasta devagar
  function scNova(t) {
    const t0 = C[1], ab = E.out(prog(t, t0, T.terra17 + 0.4));
    let s = terraNova(t, { raios: 0.4 + 0.5 * ab, arvores: true });
    s += passaros(t, 5, 220, 7, '#3A3F4A');
    s += `<circle cx="1300" cy="-200" r="${f1(400 + 900 * ab)}" fill="url(#njLuz)" opacity="${r3(0.6 * ab)}"/>`;
    s += ciscos(t, -100, -100, 2100, 900, 10, 23, '#FFFFFF');
    s += clarao(0.7 * (1 - E.out(prog(t, t0, t0 + 0.45))));
    const z = lerp(1.14, 1.0, E.out(prog(t, t0, C[2])));
    return NJ(olhar(s, 960, lerp(560, 500, prog(t, t0, C[2])), z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 18. a cidade descendo, preparada como uma noiva
  function scDesce(t) {
    const t0 = C[2], k = E.inOut(prog(t, t0 - 0.2, C[3] + 0.4)), jo = E.out(prog(t, T.preparada - 0.2, T.noiva + 0.3));
    let s = terraNova(t, { raios: 0.9, rx: 960, nuvens: false });
    s += cloud(-100 + t * 9, 160, 1.0) + cloud(1700 - t * 7, 90, 0.8);
    const L = 520, base = lerp(260, 700, k);
    s += cidade(960, base, L, t, { brilho: 1, portas: 1, grade: 0.55 });
    s += joias(960, base, L, t, jo);
    s += `<rect x="-600" y="${f1(base - 30)}" width="3120" height="120" fill="#FFFFFF" opacity="0.22" filter="url(#njBlur)"/>`;
    s += OP(jo, ciscos(t, 960 - L * 0.7, base - L * 1.3, L * 1.4, L * 1.2, 14, 9, '#FFF2B0'));
    const z = lerp(1.0, 1.05, prog(t, t0, C[3])) + 0.05 * jo, cy = lerp(330, 470, k) + 20 * jo;
    return NJ(olhar(s, 960, cy, z), { vig: 0.75 });
  }

  // ---------------------------------------------------------------- 19. Deus faz novas todas as coisas
  // Uma onda de luz passa da esquerda para a direita pela terra seca: atrás dela, o chão fica verde, a árvore ganha
  // folhas e o céu fica claro.
  function scRenova(t) {
    const t0 = C[3], k = E.inOut(prog(t, T.fim19 - 0.1, T.coisas + 0.5)), wx = lerp(-700, 2700, k);
    const id = 'njOnda' + (UID++);
    let s = terraSeca(t);
    const nova = terraNova(t, { raios: 0.5, nuvens: false, seed: 44 }) + arvoreVida(1180, 800, 1, t, { seed: 3, frutos: 0 });
    s += `<clipPath id="${id}"><rect x="-900" y="-900" width="${f1(wx + 900)}" height="2900"/></clipPath><g clip-path="url(#${id})">${nova}</g>`;
    // a frente da onda: uma faixa de luz
    if (k > 0 && k < 1) s += `<g style="mix-blend-mode:screen"><ellipse cx="${f1(wx)}" cy="540" rx="160" ry="1100" fill="url(#njLuz)" opacity="0.9"/></g>`;
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[4]))), cx = lerp(820, 1120, E.inOut(prog(t, t0, C[4])));
    return NJ(olhar(s, cx, 520, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 20. a voz do trono
  // "E uma voz do trono disse: 'Agora o tabernáculo de Deus está com os homens.'" A luz do trono (sem figura), pulsando com
  // a voz, sobre gente de muitos povos, calma, olhando para ela.
  function scTrono(t) {
    const t0 = C[4], fala = t >= T.agora - 0.05 ? falar(t, seg(20), fim(20)) : 0;
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`;
    s += luzTrono(960, 200, 1.0, t, fala);
    s += `<path d="M -800 690 C 0 650 1900 650 2700 690 L 2700 1600 L -800 1600 Z" fill="#F3CF72" ${stk(6)}/>`;
    s += multidao(t, { x0: 200, x1: 1720, y0: 650, y1: 770, fileiras: 3, n: 9, s0: 0.5, s1: 0.78, c: (i) => POVO(i + 3), olhar: 0, seed: 31 });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 520, 900, 0.25 + 0.25 * fala, 'jzGlowW')}</g>`;
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[5]))), cy = lerp(540, 500, E.inOut(prog(t, t0, C[5])));
    return NJ(olhar(s, 960, cy, z), { vig: 0.75 });
  }

  // ---------------------------------------------------------------- 21. a memória do Éden
  // Película de memória (sépia): o jardim à tarde; Adão e Eva espiam assustados por cima de um arbusto; uma luz quente
  // passa por entre as árvores (os passos de Deus; nenhuma figura); em "esconderam" eles se abaixam.
  function eden(t) {
    const abaixa = E.inOut(prog(t, T.esconderam - 0.1, T.esconderam + 0.4)), lx = lerp(2000, 1350, E.inOut(prog(t, T.passos - 0.4, fim(21))));
    let s = jardim(t, { solX: 1700 });
    s += `<g style="mix-blend-mode:screen">${brilho(lx, 560, 380, 0.85, 'jzGlow')}</g>`;
    const tr = Math.sin(t * 22) * 2 * (1 - abaixa);
    const medo = (seed) => ({ look: [0.8, -0.1], wide: 0.6, brow: [[-0.45, 0.3], [-0.45, 0.3]], curve: -0.3, blink: piscar(t, seed) });
    s += fig({ x: 850 + tr, y: lerp(810, 900, abaixa), s: 0.72, c: ADAO, t, noShadow: true, face: medo(2), armL: { to: [-100, -150] }, armR: { to: [100, -150] } }).tudo;
    s += fig({ x: 1050 - tr, y: lerp(814, 904, abaixa), s: 0.68, c: EVA, t, noShadow: true, face: medo(5), armL: { to: [-100, -150] }, armR: { to: [100, -150] } }).tudo;
    s += arbusto(960, 900, 1.12, t, 6);
    const z = lerp(1.08, 1.18, prog(t, C[5], C[6]));
    return olhar(s, lerp(1000, 960, prog(t, C[5], C[6])), 600, z);
  }
  function scEden(t) {
    const M = memoria(eden(t), t, C[5]);
    return { svg: PN_DEFS + NJ_DEFS + M.svg, html: '' };
  }

  // ---------------------------------------------------------------- 22. ninguém precisa se esconder
  // De volta à cor, dentro da cidade: duas pessoas saem dos lados para o meio da rua, na luz, de rosto erguido e sorrindo;
  // em "povo" mais gente aparece ao fundo. A câmera afasta devagar.
  function scSaem(t) {
    const t0 = C[6], sai = E.inOut(prog(t, t0 + 0.1, T.esconder + 0.3)), mais = E.out(prog(t, T.morar - 0.2, T.povo + 0.4));
    let s = ruaOuro(t, { portas: true });
    s += OP(mais, multidao(t, { x0: 640, x1: 1280, y0: 600, y1: 660, fileiras: 2, n: 6, s0: 0.22, s1: 0.3, c: (i) => POVO(i + 11), olhar: 0, seed: 12 }));
    const rosto = (seed) => ({ look: [0, lerp(0.2, -0.55, sai)], blink: piscar(t, seed), curve: lerp(0, 0.45, sai) });
    const anda = (k) => (k < 0.97 ? t * 7 : null);
    s += fig({ x: lerp(-60, 640, sai), y: 820, s: 0.72, c: POVO(2), t, walk: anda(sai), face: rosto(3) }).tudo;
    s += fig({ x: lerp(1980, 1280, sai), y: 820, s: 0.7, c: POVO(7), t, walk: anda(sai), flip: true, face: rosto(6) }).tudo;
    s += clarao(0.6 * (1 - E.out(prog(t, t0, t0 + 0.35))), '#FFF4D8');
    const z = lerp(1.12, 1.0, E.out(prog(t, t0, C[7])));
    return NJ(olhar(s, 960, 520, z), { vig: 0.75 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scCartao, ref: null, cut: true },
    { a: C[1], b: C[2], f: scNova, ref: [[seg(17), 'Apocalipse 21:1']], cut: true },
    { a: C[2], b: C[3], f: scDesce, ref: [[seg(18), 'Apocalipse 21:2']], cut: true },
    { a: C[3], b: C[4], f: scRenova, ref: [[seg(19), 'Apocalipse 21:5']], cut: true },
    { a: C[4], b: C[5], f: scTrono, ref: [[seg(20), 'Apocalipse 21:3']], cut: true },
    { a: C[5], b: C[6], f: scEden, ref: [[seg(21), 'Gênesis 3:8']], cut: true },
    { a: C[6], b: C[7], f: scSaem, ref: [[seg(22), 'Apocalipse 21:3']], cut: true },
  ];
  const som = [
    // 17. o cartão e a terra nova
    [C[0] - 0.1, 'whoosh2', 0.35], [C[0] + 0.3, 'marca', 0.55], [C[0] + 0.3, 'tambor', 0.45],
    [C[1] - 0.05, 'ceu_abre', 0.45], [C[1], 'passaros', 0.22, C[2] - C[1]], [C[1], 'brisa', 0.3, C[2] - C[1]],
    // 18. a cidade descendo, as joias
    [C[2] - 0.1, 'whoosh2', 0.3], [C[2] + 0.1, 'riser', 0.3], [T.preparada, 'tinido_a', 0.35],
    // 19. a onda de luz
    [C[3] - 0.1, 'whoosh2', 0.3], [T.fim19 - 0.1, 'riser', 0.3], [T.novas, 'folhas', 0.4], [T.coisas, 'brisa', 0.35, 1.6],
    // 20. a voz do trono
    [C[4] - 0.1, 'ceu_abre', 0.4], [T.agora - 0.1, 'sino_grave', 0.35],
    // 21. o Éden: os passos e as folhas
    [C[5] - 0.05, 'projetor', 0.3, C[6] - C[5]], [T.passos - 0.2, 'passos_terra', 0.35], [T.passos + 0.35, 'passos_terra', 0.32], [T.jardim + 0.1, 'passos_terra', 0.3], [T.esconderam - 0.05, 'folhas', 0.45],
    // 22. as pessoas saem para a luz
    [C[6] - 0.1, 'whoosh2', 0.35], [C[6], 'ceu_abre', 0.3], ...[0, 1, 2, 3].map((i) => [C[6] + 0.3 + i * 0.4, 'passos_b', 0.25]),
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 4
// Bloco 4: a segunda coisa, o tamanho (parte 4 do roteiro, frases 23 a 30), de LIMITES[3] a LIMITES[4].
// O cartão 2; o anjo encosta a vara de ouro na muralha e as marcas acendem de baixo para cima (Ap 21:15); a cidade e a
// seta do comprimento (2.200 km), depois a da largura e a da altura (Ap 21:16); a cidade ao lado da Terra, vista do
// espaço, com a órbita da Estação Espacial e quatro alturas dela empilhadas abaixo do alto da cidade; duas pessoas de
// hoje lendo a Bíblia (uma lê a medida, a outra lê o doze); o pergaminho com "12.000 estádios = 12 × 1.000"; a muralha
// em corte, com a espessura e uma pessoa minúscula em cima (Ap 21:17); as três medidas iguais acendendo juntas.
// A tela não escreve "cubo" (a NVI diz "quadrangular"; nota no roteiro).
const BLOCO_4 = (() => {
  // a n-ésima vez que a palavra w aparece na frase i (pw só acha a primeira)
  function pwN(i, w, n) {
    const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4], nm = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase();
    let c = 0;
    if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nm(ws[k]) === nm(w) && ++c === n) return ts[k] - 0.04;
    return pw(i, w);
  }
  const T = {
    mediu: pw(24, 'mediu'), vara: pw(24, 'vara'), ouro: pw(24, 'ouro'),
    dois: pw(25, 'dois'), km: pw(25, 'quilômetros'), comp25: pw(25, 'comprimento'),
    largura26: pw(26, 'largura'), altura26: pw(26, 'altura'), iguais26: pw(26, 'iguais'),
    altura27: pw(27, 'altura'), quatro: pw(27, 'quatro'), vezes27: pw(27, 'vezes'), orbita: pw(27, 'órbita'), estacao: pw(27, 'estação'),
    medidas28: pw(28, 'medidas'), letra: pw(28, 'letra'), e28: pw(28, 'e'), simbolo: pw(28, 'símbolo'), original: pw(28, 'original'),
    doze1: pw(28, 'doze'), doze2: pwN(28, 'doze', 2), estadios: pw(28, 'estádios'), vezes28: pw(28, 'vezes'),
    muralha: pw(29, 'muralha'), sessenta: pw(29, 'sessenta'), metros: pw(29, 'metros'), espessura: pw(29, 'espessura'),
    detalhe: pw(30, 'detalhe'), comp30: pw(30, 'comprimento'), largura30: pw(30, 'largura'), altura30: pw(30, 'altura'), iguais30: pw(30, 'iguais'),
  };
  const C = [LIMITES[3], at(24), at(25), at(26), at(27), at(28), T.original - 0.2, at(29), at(30), LIMITES[4]];

  // ---------------------------------------------------------------- peças do bloco
  const anton = (x, y, txt, fs, cor = '#FFD84A', anc = 'middle', sw = 14) =>
    `<text x="${f1(x)}" y="${f1(y)}" font-family="Anton" font-size="${fs}" text-anchor="${anc}" stroke="#0B0B0B" stroke-width="${sw}" stroke-linejoin="round" fill="none">${txt}</text>` +
    `<text x="${f1(x)}" y="${f1(y)}" font-family="Anton" font-size="${fs}" text-anchor="${anc}" fill="${cor}">${txt}</text>`;
  // a muralha de jaspe de perto, chão de ouro em y 830
  function muroJaspe() {
    let s = `<rect x="-800" y="-900" width="3520" height="1730" fill="url(#njJaspe)"/>`;
    for (let i = -6; i <= 14; i++) s += `<line x1="${i * 200}" y1="-900" x2="${i * 200}" y2="830" stroke="#FFFFFF" stroke-width="5" opacity="0.45"/>`;
    for (let j = 1; j < 8; j++) s += `<line x1="-800" y1="${830 - j * 150}" x2="2720" y2="${830 - j * 150}" stroke="#7FB89C" stroke-width="4" opacity="0.5"/>`;
    s += `<rect x="-800" y="830" width="3520" height="800" fill="url(#njOuro)" ${stk(6)}/>`;
    s += `<rect x="-800" y="830" width="3520" height="30" fill="#FFFFFF" opacity="0.35"/>`;
    return s;
  }
  // a vara de ouro de medir (Ap 21:15), de pé em (x, chão), altura h; k (0 a 1): as marcas acesas de baixo para cima
  function vara(x, chao, h, k, t) {
    let g = `<rect x="${x - 13}" y="${chao - h}" width="26" height="${h}" rx="10" fill="url(#jzGold)" ${stk(6)}/>`;
    g += `<rect x="${x - 5}" y="${chao - h + 12}" width="6" height="${h - 24}" fill="#FFF6CF" opacity="0.6"/>`;
    const n = 12;
    for (let i = 1; i < n; i++) {
      const y = chao - (h * i) / n, on = clamp((k * n - i + 1) * 2);
      g += `<line x1="${x - 13}" y1="${f1(y)}" x2="${x + 13}" y2="${f1(y)}" stroke="${OL}" stroke-width="4"/>`;
      if (on > 0) g += `<g style="mix-blend-mode:screen">${brilho(x, y, 60, 0.85 * on * (0.8 + 0.2 * Math.sin(t * 6 + i)), 'jzGlowW')}</g><line x1="${x - 32}" y1="${f1(y)}" x2="${x + 32}" y2="${f1(y)}" stroke="#FFF6CF" stroke-width="6" stroke-linecap="round" opacity="${r3(on)}"/>`;
    }
    return g;
  }
  // geometria da cidade (a mesma da cidade() do comum): pontos das três medidas
  function setasCidade(cx, base, L, kC, kL, kA, rotulo, o = {}) {
    const x0 = cx - L / 2, x1 = cx + L / 2, y1 = base - L, dx = L * 0.34, dy = -L * 0.22, off = L * 0.07, fs = o.fs || Math.max(40, L * 0.075);
    const cor = o.cor || '#FFFFFF';
    return {
      comp: medida([x0, base + off], [x1, base + off], kC, rotulo, { fs, dy: fs * 1.1, cor }),
      larg: medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], kL, rotulo, { fs, dx: -fs * 1.9, dy: -fs * 0.2, cor }),
      alt: medida([x1 + dx + off * 0.7, base + dy], [x1 + dx + off * 0.7, y1 + dy], kA, rotulo, { fs, dx: fs * 1.9, dy: fs * 0.35, cor }),
      mC: [(x0 + x1) / 2, base + off], mL: [x0 + dx / 2, y1 + dy / 2 - off], mA: [x1 + dx + off * 0.7, base + dy - L / 2],
    };
  }
  // a Estação Espacial (silhueta simples: a treliça, os painéis e o módulo do meio), centro em (x, y), s = 1: ~220 px
  function estacao(x, y, s, t) {
    let g = `<rect x="-110" y="-6" width="220" height="12" fill="#C9CED6" ${stk(4)}/>`;
    [-92, -58, 58, 92].forEach((px) => [-1, 1].forEach((sd) => {
      g += `<rect x="${px - 14}" y="${sd < 0 ? -78 : 10}" width="28" height="68" fill="#2C4A8A" ${stk(4)}/>`;
      g += `<line x1="${px}" y1="${sd < 0 ? -78 : 10}" x2="${px}" y2="${sd < 0 ? -10 : 78}" stroke="#7FA6E8" stroke-width="2"/>`;
    }));
    g += `<rect x="-34" y="-16" width="68" height="32" rx="12" fill="#E8ECF2" ${stk(4)}/><rect x="-10" y="-26" width="20" height="52" rx="8" fill="#D6DCE6" ${stk(4)}/>`;
    return G(x, y + Math.sin(t * 1.4) * 3, s, g, -4);
  }
  // espaço: o fundo escuro com estrelas e a curva da Terra (o horizonte em y = chao no meio da tela)
  function espaco(t, chao) {
    const id = 'njEsp' + (UID++), idT = 'njTerra' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05081A"/><stop offset="0.7" stop-color="#0E1838"/><stop offset="1" stop-color="#22407A"/></linearGradient>`;
    s += `<radialGradient id="${idT}" cx="0.5" cy="0" r="0.03"><stop offset="0" stop-color="#4C8FD8"/><stop offset="1" stop-color="#1F4E92"/></radialGradient>`;
    s += `<rect x="-2000" y="-1600" width="6000" height="${chao + 1700}" fill="url(#${id})"/>`;
    const r = rng(71);
    for (let i = 0; i < 160; i++) { const x = -1600 + r() * 5000, y = -1500 + r() * (chao + 1300), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.5 + r() * 2.5)}" fill="#FFFFFF" opacity="${r3(0.35 + 0.55 * k * r())}"/>`; }
    const R = 9000, cx = 1000, cy = chao + R;
    s += `<circle cx="${cx}" cy="${cy}" r="${R + 60}" fill="#7FC4FF" opacity="0.25" filter="url(#njBlur)"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R + 18}" fill="#A8DCFF" opacity="0.5"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${idT})" ${stk(6)}/>`;
    [[-300, 40, 260], [700, 30, 180], [1500, 60, 320], [2300, 40, 200]].forEach(([x, dy, w]) => (s += `<ellipse cx="${x}" cy="${chao + dy}" rx="${w}" ry="${f1(w * 0.12)}" fill="#3F8A5A" opacity="0.8"/>`));
    s += `<path d="M -2000 ${chao + 4} Q 1000 ${chao - 6} 4000 ${chao + 4}" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.5"/>`;
    return s;
  }
  // uma Bíblia aberta segurada com as duas mãos (desenhada entre o corpo e os braços)
  function leitor(o, livroOp = 1) {
    const F = fig({ ...o, armL: { to: [-74, -178], front: true }, armR: { to: [74, -178], front: true } });
    const livro = G(o.x, o.y, o.s, `<g transform="translate(0 -182)"><path d="M -96 -54 L 0 -40 L 96 -54 L 96 46 L 0 60 L -96 46 Z" fill="#7A3A2E" ${stk(6)}/>` +
      `<path d="M -86 -48 L -2 -36 L -2 52 L -86 40 Z" fill="#F6EEDC" ${stk(4)}/><path d="M 86 -48 L 2 -36 L 2 52 L 86 40 Z" fill="#F6EEDC" ${stk(4)}/>` +
      [0, 1, 2, 3].map((i) => `<path d="M -74 ${-28 + i * 18} L -16 ${-20 + i * 18} M 16 ${-20 + i * 18} L 74 ${-28 + i * 18}" stroke="#B8A890" stroke-width="4" stroke-linecap="round"/>`).join('') + `</g>`);
    return F.sombra + F.tras + F.pes + F.corpo + F.ombros + F.cabeca + OP(livroOp, livro) + F.bracoL + F.bracoR;
  }
  const LEITOR2 = { ...HOJE, skin: '#8D5A3B', hair: '#1A1210', robe: '#B8574A', shoe: '#2A2A2A' };
  // a cidade de linhas (só as arestas, de luz), girando devagar: comprimento, largura e altura iguais
  function cidadeLinhas(cx, cy, h, t, ks, cheia) {
    const a = 0.62 + 0.12 * Math.sin(t * 0.35), p = 0.42, P = (x, y, z) => {
      const X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a), Y = y * Math.cos(p) - Z * Math.sin(p), Zp = y * Math.sin(p) + Z * Math.cos(p), f = 1 / (1 + Zp * 0.12);
      return [cx + X * h * f, cy + Y * h * f];
    };
    const V = [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1], [-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]].map(([x, y, z]) => P(x, -y, z));
    const E_ = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    let s = '';
    if (cheia > 0.01) [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [0, 3, 7, 4], [3, 2, 6, 7]].forEach((fc) => (s += `<path d="M ${fc.map((i) => V[i].map(f1).join(' ')).join(' L ')} Z" fill="#FFD866" opacity="${r3(0.18 * cheia)}"/>`));
    E_.forEach(([i, j]) => (s += `<line x1="${f1(V[i][0])}" y1="${f1(V[i][1])}" x2="${f1(V[j][0])}" y2="${f1(V[j][1])}" stroke="#FFE7A0" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`));
    // as três arestas que saem do canto da frente de baixo: comprimento (x), largura (z), altura (y)
    const canto = V[4], arestas = [[4, 5], [4, 7], [4, 0]];
    let rot = '';
    arestas.forEach(([i, j], n) => {
      const k = ks[n];
      if (k <= 0.01) return;
      const A = V[i], B = L2(V[i], V[j], E.out(clamp(k * 1.6)));
      s += `<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="#6FB1FC" stroke-width="11" stroke-linecap="round"/>`;
      // o rótulo: para fora do centro, sem descer abaixo de cy + 310 (a legenda fica embaixo); o da altura, à esquerda
      const m = L2(V[i], V[j], 0.5), out = [m[0] - cx, m[1] - cy], d = Math.hypot(out[0], out[1]) || 1;
      const [lx, ly, anc] = n === 2 ? [m[0] - 36, m[1] + 22, 'end'] : [m[0] + (out[0] / d) * 130, Math.min(m[1] + (out[1] / d) * 130, cy + 310) + 22, 'middle'];
      rot += OP(clamp((k - 0.4) * 2.5), anton(lx, ly, '2.200 KM', 62, '#FFD84A', anc));
    });
    s += `<circle cx="${f1(canto[0])}" cy="${f1(canto[1])}" r="14" fill="#6FB1FC" ${stk(5)}/>`;
    return s + rot;
  }

  // ---------------------------------------------------------------- 23. "A segunda: o tamanho."
  const scCartao = (t) => coisa(t, C[0], 2, 'O TAMANHO');

  // ---------------------------------------------------------------- 24. o anjo e a vara de ouro
  // A vara de pé encostada na muralha de jaspe; o anjo a segura e olha para cima enquanto as marcas acendem.
  function scVara(t) {
    const t0 = C[1], k = E.inOut(prog(t, T.mediu - 0.1, T.ouro + 0.3)), ent = E.out(prog(t, t0, t0 + 0.5));
    let s = muroJaspe();
    s += vara(960, 830, 660, k, t);
    s += `<g style="mix-blend-mode:screen">${brilho(740, 520, 320, 0.7, 'jzGlowW')}</g>`;
    const A = fig({ x: lerp(700, 740, ent), y: 830, s: 0.95, c: ANJO, t, bob: resp(t) * 2, face: { look: [0.6, lerp(0.1, -0.7, k)], blink: piscar(t, 4), curve: 0.15 },
      armR: { to: [232, -330], front: true }, armL: { to: [-70, -150] } });
    s += A.tudo;
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[2]))), cy = lerp(580, 430, k);
    return NJ(olhar(s, 900, cy, z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 25 e 26. as medidas da cidade
  // A cidade sobre a terra nova; a seta do comprimento cresce com "dois mil e duzentos quilômetros"; depois a da largura
  // e a da altura, cada uma na sua palavra, com o mesmo rótulo; em "iguais", as três pulsam juntas.
  const CID = { cx: 900, base: 700, L: 480 };
  function cenaMedidas(t, kC, kL, kA, pul) {
    let s = ceuDia(t, { raios: 0.5, rx: 900, nuvens: true });
    s += `<path d="M -800 700 C 0 670 1900 670 2700 700 L 2700 1600 L -800 1600 Z" fill="#8CC06A" ${stk(6)}/>`;
    s += cidade(CID.cx, CID.base, CID.L, t, { brilho: 0.8, portas: 0.6, grade: 0.5 });
    const S = setasCidade(CID.cx, CID.base, CID.L, kC, kL, kA, '2.200 KM', { fs: 60 });
    if (pul > 0.01) [S.mC, S.mL, S.mA].forEach((m) => (s += `<g style="mix-blend-mode:screen">${brilho(m[0], m[1], 170, 0.9 * pul, 'jzGlowW')}</g>`));
    return s + S.comp + S.larg + S.alt;
  }
  function scComprimento(t) {
    const t0 = C[2], kC = prog(t, T.dois, T.km + 0.3);
    const z = lerp(1.3, 1.12, E.out(prog(t, t0, C[3]))), cx = lerp(820, 900, prog(t, t0, C[3]));
    return NJ(olhar(cenaMedidas(t, kC, 0, 0, 0), cx, lerp(640, 560, prog(t, t0, C[3])), z), { vig: 0.7 });
  }
  function scIguais(t) {
    const t0 = C[3], kL = prog(t, T.largura26 - 0.05, T.largura26 + 0.55), kA = prog(t, T.altura26 - 0.05, T.altura26 + 0.55), pul = pulso(t, T.iguais26, 0.8);
    const z = lerp(0.98, 1.06, E.inOut(prog(t, t0, C[4])));
    return NJ(olhar(cenaMedidas(t, 1, kL, kA, pul), 960, 500, z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 27. a altura e a órbita da Estação Espacial
  // Escala: 0,5 px por km. A Terra embaixo (horizonte em y 900), a Estação a ~420 km (dentro da faixa de 370 a 460 km da
  // NASA; a tela não escreve esse número), a régua de 2.200 km ao lado da cidade e quatro alturas da órbita empilhadas,
  // que param bem abaixo do alto. A câmera começa na Estação e abre até o alto da cidade.
  function scOrbita(t) {
    const t0 = C[4], KM = 0.5, CH = 900, yE = CH - 420 * KM, topo = CH - 2200 * KM;
    let s = espaco(t, CH);
    s += `<path d="M -1200 ${yE} Q 300 ${yE - 6} 690 ${yE}" fill="none" stroke="#9CC8FF" stroke-width="4" stroke-dasharray="16 14" opacity="0.7"/>`;
    s += cidade(1250, CH, 1100, t, { brilho: 0.7, portas: 0.6, grade: 0.55 });
    const kR = prog(t, T.altura27 - 0.05, T.quatro - 0.1);
    s += regua(600, CH, topo, kR, '2.200 KM', { fs: 84, ladoTexto: -44 });
    for (let i = 0; i < 4; i++) {
      const ki = E.out(prog(t, T.quatro + i * 0.22, T.quatro + i * 0.22 + 0.3));
      if (ki <= 0.01) continue;
      const ya = CH - 420 * KM * i, yb = CH - 420 * KM * (i + 1), yk = lerp(ya, yb, ki);
      s += `<path d="M 520 ${ya} L 548 ${ya} M 534 ${ya} L 534 ${f1(yk)} M 520 ${f1(yk)} L 548 ${f1(yk)}" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/>`;
      s += `<path d="M 520 ${ya} L 548 ${ya} M 534 ${ya} L 534 ${f1(yk)} M 520 ${f1(yk)} L 548 ${f1(yk)}" fill="none" stroke="#9CC8FF" stroke-width="6" stroke-linecap="round"/>`;
      s += OP(ki, anton(494, (ya + yb) / 2 + 22, String(i + 1), 64, '#9CC8FF', 'end', 12));
    }
    const pe = pulso(t, T.estacao, 0.9), lb = E.out(prog(t, T.orbita, T.estacao + 0.2));
    s += `<g style="mix-blend-mode:screen">${brilho(100, yE, 200, 0.35 + 0.6 * pe, 'jzGlowW')}</g>`;
    s += estacao(100, yE, 0.62 * (1 + 0.12 * pe), t);
    s += OP(lb, anton(-80, yE - 84, 'ESTAÇÃO ESPACIAL', 64, '#FFFFFF', 'start', 14));
    const k = E.inOut(prog(t, T.altura27 - 0.1, T.quatro + 0.1));
    const z = lerp(1.15, 0.7, k), cx = lerp(170, 1250, k), cy = lerp(620, 300, k);
    return NJ(olhar(s, cx, cy, z), { vig: 0.6 });
  }

  // ---------------------------------------------------------------- 28. ao pé da letra ou como símbolo
  // Duas pessoas de hoje lendo a Bíblia, em duas metades: a da esquerda acende com "ao pé da letra" (a seta de 2.200 km
  // em cima dela), a da direita com "como símbolo" (o doze aceso em cima dela). A câmera passa de uma para a outra.
  function scLeituras(t) {
    const t0 = C[5], vira = E.inOut(prog(t, T.e28 - 0.1, T.e28 + 0.5)), kE = prog(t, T.medidas28 - 0.1, T.letra + 0.3), kD = E.out(prog(t, T.simbolo - 0.15, T.simbolo + 0.5));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#2A2232"/>`;
    s += `<rect x="-800" y="-900" width="1760" height="2900" fill="#22324E" opacity="${r3(lerp(1, 0.45, vira))}"/>`;
    s += `<rect x="960" y="-900" width="1760" height="2900" fill="#4A3424" opacity="${r3(lerp(0.45, 1, vira))}"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(560, 520, 600, lerp(0.5, 0.15, vira), 'jzGlowW')}${brilho(1360, 520, 600, lerp(0.1, 0.5, vira), 'jzGlow')}</g>`;
    s += `<line x1="960" y1="-900" x2="960" y2="1600" stroke="#FFFFFF" stroke-width="4" opacity="0.25"/>`;
    // esquerda: a medida ao pé da letra
    s += OP(lerp(1, 0.4, vira), medida([340, 250], [780, 250], kE, '2.200 KM', { fs: 76, dy: -34 }));
    // direita: o doze, como símbolo
    if (kD > 0.01) s += OP(kD, `<g transform="translate(1360 300) scale(${r3(lerp(1.4, 1, EZ.snap(kD)) * (1 + 0.03 * Math.sin(t * 3)))})"><g style="mix-blend-mode:screen">${brilho(0, -40, 260, 0.8, 'jzGlow')}</g>` +
      `<text y="40" font-family="Gasoek One" font-size="230" text-anchor="middle" fill="url(#jzGold)" stroke="#1E1418" stroke-width="16" paint-order="stroke">12</text></g>`);
    const rosto = (seed, alvo) => ({ look: [0, lerp(0.45, -0.5, alvo)], blink: piscar(t, seed), curve: 0.15 });
    s += OP(lerp(1, 0.55, vira), leitor({ x: 560, y: 930, s: 0.82, c: HOJE, t, bob: resp(t) * 1.5, face: rosto(2, kE) }));
    s += OP(lerp(0.55, 1, vira), leitor({ x: 1360, y: 930, s: 0.82, c: LEITOR2, t, bob: resp(t, 1) * 1.5, flip: true, face: rosto(5, kD) }));
    const z = 1.12 + 0.04 * prog(t, t0, C[6]), cx = lerp(640, 1280, vira);
    return NJ(olhar(s, cx, 520, z), { vig: 0.9 });
  }
  // "no original, são doze mil estádios, doze vezes mil": o pergaminho com a medida como está no grego
  function scOriginal(t) {
    const t0 = C[6], ab = E.out(prog(t, t0, t0 + 0.6)), k1 = E.out(prog(t, T.doze1 - 0.05, T.estadios + 0.3)), k2 = E.out(prog(t, T.doze2 - 0.05, T.vezes28 + 0.4));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#1E1612"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(960, 460, 900, 0.45, 'jzGlow')}</g>`;
    s += rolo(960, 470, 3.6 * lerp(0.85, 1, ab), 0, 0);
    s += OP(k1, `<g transform="translate(960 420) scale(${r3(lerp(1.25, 1, EZ.snap(k1)))})">` +
      `<text y="0" font-family="Anton" font-size="132" text-anchor="middle" fill="#4A2E16">12.000 ESTÁDIOS</text></g>`);
    s += OP(k2, `<g transform="translate(960 610) scale(${r3(lerp(1.3, 1, EZ.snap(k2)) * (1 + 0.06 * pulso(t, T.vezes28 + 0.3, 0.6)))})">` + anton(0, 0, '12 × 1.000', 150, '#6FB1FC', 'middle', 18) + `</g>`);
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[7])));
    return NJ(olhar(s, 960, 500, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 29. a muralha de 65 metros
  // A muralha em corte (a ponta dela, de frente), indo para o fundo; a seta da espessura no alto; uma pessoa minúscula em
  // cima, para a escala (1,7 m contra 65 m). Em "espessura" a câmera chega perto da pessoa.
  function scMuralha(t) {
    const t0 = C[7], km = prog(t, T.sessenta - 0.05, T.metros + 0.3), ach = E.inOut(prog(t, T.espessura - 0.3, C[8] + 0.2));
    let s = ceuDia(t, { raios: 0.4, rx: 1400, nuvens: true });
    s += `<path d="M -800 860 C 0 840 1900 840 2700 860 L 2700 1600 L -800 1600 Z" fill="#8CC06A" ${stk(6)}/>`;
    const X0 = 560, X1 = 1280, Y0 = 360, DX = 560, DY = -190;
    // a muralha indo para o fundo (lado e topo), depois a face do corte
    s += `<path d="M ${X1} ${Y0} L ${X1 + DX} ${Y0 + DY} L ${X1 + DX} 860 L ${X1} 1100 Z" fill="#7FB89C" ${stk(6)}/>`;
    for (let j = 1; j < 6; j++) s += `<path d="M ${X1} ${Y0 + j * 130} L ${X1 + DX} ${Y0 + DY + j * 110}" stroke="#5E9A80" stroke-width="4" opacity="0.6"/>`;
    s += `<path d="M ${X0} ${Y0} L ${X1} ${Y0} L ${X1 + DX} ${Y0 + DY} L ${X0 + DX} ${Y0 + DY} Z" fill="#CDEBDC" ${stk(6)}/>`;
    s += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${1100 - Y0}" fill="url(#njJaspe)" ${stk(7)}/>`;
    for (let j = 1; j < 6; j++) s += `<line x1="${X0}" y1="${Y0 + j * 130}" x2="${X1}" y2="${Y0 + j * 130}" stroke="#7FB89C" stroke-width="4" opacity="0.55"/>`;
    for (let i = 1; i < 4; i++) s += `<line x1="${X0 + i * 180}" y1="${Y0}" x2="${X0 + i * 180}" y2="1100" stroke="#FFFFFF" stroke-width="4" opacity="0.4"/>`;
    // a pessoa em cima, perto da quina da frente (1,7 m em 65 m = 19 px em 720 px)
    const px = 930, py = Y0 + DY * 0.12;
    s += `<g style="mix-blend-mode:screen">${brilho(px, py - 12, 60, 0.5 + 0.4 * ach, 'jzGlowW')}</g>`;
    s += figP(px, py, 0.075, POVO(4), t, { olhar: 0 });
    if (ach > 0.05) s += `<circle cx="${px}" cy="${f1(py - 11)}" r="${f1(26 + 4 * Math.sin(t * 5))}" fill="none" stroke="#FFD84A" stroke-width="3" opacity="${r3(ach)}"/>`;
    s += medida([X0, Y0 - 70], [X1, Y0 - 70], km, '65 M', { fs: 96, dy: -40 });
    const z = lerp(1.0, 2.4, ach) + 0.04 * prog(t, t0, C[8]), cx = lerp(960, px, ach), cy = lerp(500, py + 20, ach);
    return NJ(olhar(s, cx, cy, z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 30. "Guarda esse detalhe"
  // A cidade só em linhas de luz, girando devagar no escuro; as três arestas do mesmo canto acendem, cada uma na sua
  // palavra, com o mesmo rótulo; em "iguais" as faces se enchem de luz.
  function scDetalhe(t) {
    const t0 = C[8], ks = [prog(t, T.comp30 - 0.05, T.comp30 + 0.5), prog(t, T.largura30 - 0.05, T.largura30 + 0.5), prog(t, T.altura30 - 0.05, T.altura30 + 0.5)];
    const cheia = E.out(prog(t, T.iguais30 - 0.05, T.iguais30 + 0.5));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#14101E"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(960, 400, 700, 0.35 + 0.2 * cheia, 'jzGlow')}</g>`;
    s += ciscos(t, 200, 0, 1520, 900, 18, 61, '#FFE7A0');
    s += cidadeLinhas(960, 380, 180, t, ks, cheia);
    const z = lerp(0.95, 1.1, E.inOut(prog(t, t0, C[9]))) + 0.03 * pulso(t, T.iguais30, 0.6);
    return NJ(olhar(s, 960, 440, z), { vig: 1.0 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scCartao, ref: null, cut: true },
    { a: C[1], b: C[2], f: scVara, ref: [[seg(24), 'Apocalipse 21:15']], cut: true },
    { a: C[2], b: C[3], f: scComprimento, ref: [[seg(25), 'Apocalipse 21:16']], cut: true },
    { a: C[3], b: C[4], f: scIguais, ref: null, cut: true },
    { a: C[4], b: C[5], f: scOrbita, ref: null, cut: true },
    { a: C[5], b: C[6], f: scLeituras, ref: null, cut: true },
    { a: C[6], b: C[7], f: scOriginal, ref: [[T.original, 'Apocalipse 21:16']], cut: true },
    { a: C[7], b: C[8], f: scMuralha, ref: [[seg(29), 'Apocalipse 21:17']], cut: true },
    { a: C[8], b: C[9], f: scDetalhe, ref: [[seg(30), 'Apocalipse 21:16']], cut: true },
  ];
  const som = [
    // 23. o cartão
    [C[0] - 0.1, 'whoosh2', 0.35], [C[0] + 0.3, 'marca', 0.55], [C[0] + 0.3, 'tambor', 0.45],
    // 24. a vara: as marcas acendem
    [C[1] - 0.1, 'whoosh2', 0.3], [T.mediu - 0.1, 'riser', 0.3], ...[0, 1, 2, 3, 4, 5].map((i) => [lerp(T.mediu, T.ouro + 0.2, i / 5), 'toque', 0.22]), [T.ouro, 'tinido_a', 0.35],
    // 25 e 26. as setas
    [C[2] - 0.1, 'whoosh2', 0.3], [T.dois, 'flecha', 0.35], [T.km, 'carimbo', 0.4],
    [T.largura26 - 0.05, 'flecha', 0.32], [T.altura26 - 0.05, 'flecha', 0.32], [T.iguais26, 'sino_grave', 0.35],
    // 27. o espaço
    [C[4] - 0.1, 'whoosh2', 0.3], [C[4], 'vento_a', 0.12, C[5] - C[4]], [T.altura27 - 0.1, 'riser', 0.4], ...[0, 1, 2, 3].map((i) => [T.quatro + i * 0.22, 'toque', 0.3]), [T.estacao, 'tinido_a', 0.35],
    // 28. as duas leituras e o original
    [C[5] - 0.1, 'whoosh2', 0.3], [C[5] + 0.1, 'pergaminho', 0.3], [T.letra, 'flecha', 0.3], [T.simbolo, 'tinido_a', 0.4],
    [C[6] - 0.1, 'pergaminho', 0.45], [T.doze1, 'carimbo', 0.45], [T.vezes28, 'tambor', 0.4],
    // 29. a muralha
    [C[7] - 0.1, 'whoosh2', 0.3], [C[7], 'pedras', 0.3], [T.sessenta, 'flecha', 0.35], [T.metros, 'carimbo', 0.4], [T.espessura, 'whoosh2', 0.25],
    // 30. guarda esse detalhe
    [C[8] - 0.1, 'ceu_abre', 0.3], [T.comp30, 'toque', 0.3], [T.largura30, 'toque', 0.3], [T.altura30, 'toque', 0.3], [T.iguais30, 'sino_grave', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 5
// Bloco 5: a terceira coisa, as portas (parte 5 do roteiro, frases 31 a 37), de LIMITES[4] a LIMITES[5].
// O cartão "AS PORTAS"; a cidade vista de cima, as doze portas acendendo três de cada lado; uma porta de perto com o
// nome gravado; o arco de uma pérola só com uma pessoa pequena embaixo (a câmera afasta para mostrar o tamanho); gente
// entrando e saindo pela porta aberta; o céu de fora escurece e a luz da cidade empurra a noite; o sol e a lua somem, a
// cidade brilha sozinha e, em "candeia", a chama de uma lamparina.
const BLOCO_5 = (() => {
  const T0 = LIMITES[4], T1 = LIMITES[5];
  const T = {
    doze: pw(32, 'doze'), portas32: pw(32, 'portas'), tres: pw(32, 'três'), lado: pw(32, 'lado'),
    nomes: pw(33, 'nomes'), tribos: pw(33, 'tribos'), israel: pw(33, 'israel'),
    unica: pw(34, 'única'), perola: pw(34, 'pérola'),
    nunca: pw(35, 'nunca'), fechar: pw(35, 'fechar'),
    nao36: pw(36, 'não'), noite: pw(36, 'noite'),
    sol: pw(37, 'sol'), lua: pw(37, 'lua'), gloria: pw(37, 'glória'), ilumina: pw(37, 'ilumina'), cordeiro: pw(37, 'cordeiro'), candeia: pw(37, 'candeia'),
  };
  const C = [T0, at(32), at(33), at(34), at(35), at(36), at(37), T.cordeiro - 0.35, T1];

  // ---------------------------------------------------------------- 31. o cartão
  const scCartao = (t) => coisa(t, at(31), 3, 'AS PORTAS');

  // ---------------------------------------------------------------- 32. a cidade de cima: três portas de cada lado
  // "Doze portas, três de cada lado." A planta quadrada: o ouro da cidade por dentro, a muralha de jaspe em volta, a terra
  // nova lá fora; as portas de pérola acendem três de cada vez, um lado depois do outro; a planta gira de leve.
  const LADO_T = () => [T.doze, T.portas32, T.tres, T.lado];
  function planta(t) {
    const Lp = 560, h = Lp / 2, cx = 960, cy = 440;
    let g = `<rect x="-800" y="-900" width="3520" height="2900" fill="#7FAE5E"/>`;
    const r = rng(41);
    for (let i = 0; i < 60; i++) { const x = -600 + r() * 3100, y = -500 + r() * 2000; g += `<path d="M ${f1(x)} ${f1(y)} q 6 -10 12 0" fill="none" stroke="#5E8A44" stroke-width="4" stroke-linecap="round"/>`; }
    g += `<circle cx="${cx}" cy="${cy}" r="900" fill="url(#njLuz)" opacity="0.75"/>`;
    // o ouro de dentro, com as ruas de luz
    g += `<rect x="${cx - h}" y="${cy - h}" width="${Lp}" height="${Lp}" fill="url(#njOuro)"/>`;
    for (let i = 1; i < 6; i++) g += `<line x1="${f1(cx - h + (Lp * i) / 6)}" y1="${cy - h}" x2="${f1(cx - h + (Lp * i) / 6)}" y2="${cy + h}" stroke="#FFF6D0" stroke-width="5" opacity="0.6"/><line x1="${cx - h}" y1="${f1(cy - h + (Lp * i) / 6)}" x2="${cx + h}" y2="${f1(cy - h + (Lp * i) / 6)}" stroke="#FFF6D0" stroke-width="5" opacity="0.6"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="220" fill="url(#njLuz)" opacity="${r3(0.8 + 0.1 * Math.sin(t * 2))}"/>`;
    // a muralha
    g += `<rect x="${cx - h}" y="${cy - h}" width="${Lp}" height="${Lp}" fill="none" stroke="${OL}" stroke-width="62"/><rect x="${cx - h}" y="${cy - h}" width="${Lp}" height="${Lp}" fill="none" stroke="#BFE2CC" stroke-width="48"/>`;
    g += `<rect x="${cx - h - 24}" y="${cy - h - 24}" width="${Lp + 48}" height="${Lp + 48}" fill="none" stroke="#8CC2A8" stroke-width="5"/>`;
    // as portas: lado k (0 cima, 1 direita, 2 baixo, 3 esquerda), três por lado
    LADO_T().forEach((tl, k) => {
      [0.25, 0.5, 0.75].forEach((u, j) => {
        const ta = tl + j * 0.09, ac = E.out(prog(t, ta, ta + 0.3)), bate = pulso(t, ta, 0.45);
        const along = -h + Lp * u;
        const [x, y] = [[cx + along, cy - h], [cx + h, cy + along], [cx - along, cy + h], [cx - h, cy - along]][k];
        const rot = [0, 90, 180, 270][k];
        if (ac > 0.01) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(70 + 40 * bate)}" fill="url(#njLuz)" opacity="${r3(0.9 * ac)}"/>`;
        g += G(x, y, 1 + 0.25 * bate, `<ellipse cx="0" cy="0" rx="38" ry="24" fill="url(#njPerola)" ${stk(5)}/><ellipse cx="0" cy="0" rx="20" ry="11" fill="${ac > 0.5 ? '#FFF8D8' : '#E8E2EC'}"/>`, rot);
      });
    });
    return g;
  }
  function scPlanta(t) {
    const t0 = C[1], rot = lerp(-10, 3, E.inOut(prog(t, t0, C[2]))), z = lerp(1.18, 0.98, E.out(prog(t, t0, C[2])));
    const s = `<g transform="rotate(${f1(rot)} 960 440)">${planta(t)}</g>`;
    return NJ(olhar(s, 960, 470, z), { vig: 0.9 });
  }

  // a muralha de jaspe continua para cima, atrás da porta (a portaPerola desenha 1000 * s acima do chão)
  const muroAlto = (py, ps) => `<rect x="-800" y="-900" width="3520" height="${f1(py - 1000 * ps + 905)}" fill="#E4F4EA"/>` + [1, 2, 3].map((j) => `<line x1="-800" y1="${f1(py - 1000 * ps - j * 200 * ps)}" x2="2720" y2="${f1(py - 1000 * ps - j * 200 * ps)}" stroke="#7FB89C" stroke-width="4" opacity="0.5"/>`).join('');

  // ---------------------------------------------------------------- 33. o nome gravado na porta
  // "Nelas, os nomes das doze tribos de Israel." Uma porta de perto; a faixa no alto ganha o nome gravado entre "nomes" e
  // "Israel"; a câmera sobe até a faixa.
  function scNome(t) {
    const t0 = C[2], nm = E.inOut(prog(t, T.nomes, T.israel + 0.3)), sobe = E.inOut(prog(t, t0, T.tribos));
    let s = muroAlto(1080, 0.92) + portaPerola(960, 1080, 0.92, t, { nome: nm });
    if (nm > 0.05) s += `<g style="mix-blend-mode:screen">${brilho(960, 418, 260, 0.35 * nm * (0.8 + 0.2 * Math.sin(t * 5)), 'jzGlowW')}</g>`;
    const z = lerp(0.98, 1.4, sobe) + 0.03 * prog(t, T.tribos, C[3]);
    return NJ(olhar(s, 960, lerp(600, 440, sobe), z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 34. uma pérola só: o tamanho
  // "E cada porta era feita de uma única pérola." Começa perto de uma pessoa pequena andando embaixo do arco; a câmera
  // afasta até o arco inteiro aparecer; em "pérola" o nácar corre e brilha.
  function scPerola(t) {
    const t0 = C[3], af = E.inOut(prog(t, t0 + 0.15, T.perola + 0.2)), bate = pulso(t, T.perola, 0.6);
    let s = muroAlto(800, 1.0);
    s += portaPerola(960, 800, 1.0, t, { luz: 1 + 0.35 * bate });
    s += `<rect x="-800" y="800" width="3520" height="800" fill="url(#njRua)"/><line x1="-800" y1="800" x2="2720" y2="800" ${stk(6)}/>`;
    s += `<path d="M 755 800 L 1165 800 L 1500 1500 L 420 1500 Z" fill="#FFF6D0" opacity="0.35"/>`;
    const px = lerp(870, 1050, prog(t, t0, C[4]));
    s += fig({ x: px, y: 800, s: 0.2, c: POVO(2), t, walk: t * 6.5, noShadow: true }).tudo;
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(960, 470, 520, 0.45 * bate, 'jzGlowW')}</g>`;
    const z = lerp(2.0, 0.84, af), cx = lerp(px, 960, af), cy = lerp(735, 520, af);
    return NJ(olhar(s, cx, cy, z), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 35. as portas nunca vão se fechar
  // "Essas portas nunca vão se fechar." A porta aberta, a luz de dentro; gente entrando (de costas, sumindo na luz) e
  // saindo (de frente, vindo para cá); em "nunca" a luz bate.
  function portaGente(t, t0, o = {}) {
    const px = o.x ?? 960, py = o.y ?? 790, ps = o.s ?? 0.85, bate = o.bate || 0;
    let s = muroAlto(py, ps);
    s += portaPerola(px, py, ps, t, { luz: 1 + 0.4 * bate });
    s += `<rect x="-800" y="${py}" width="3520" height="900" fill="url(#njRua)"/><line x1="-800" y1="${py}" x2="2720" y2="${py}" ${stk(6)}/>`;
    s += `<path d="M ${px - 175 * ps / 0.85} ${py} L ${px + 175 * ps / 0.85} ${py} L ${px + 640} 1500 L ${px - 640} 1500 Z" fill="#FFF6D0" opacity="0.4"/>`;
    const gente = [];
    for (let i = 0; i < 4; i++) {
      // entrando: da esquerda da frente até a passagem, de costas
      const pe = ((t - t0) * 0.2 + i / 4) % 1, xe = lerp(px - 760, px - 30 + i * 18, pe), ye = lerp(py + 100, py + 4, pe), se = lerp(0.34, 0.22, pe);
      const ope = clamp((1 - pe) * 6) * clamp(pe * 8);
      gente.push([ye, OP(ope, costas({ x: xe, y: ye, s: se, c: POVO(i * 2 + 1), t: t + i, walk: t * 7 + i, noShadow: true }).tudo)]);
      // saindo: da passagem para a direita da frente, de frente
      const ps_ = ((t - t0) * 0.2 + i / 4 + 0.12) % 1, xs = lerp(px + 30 - i * 18, px + 780, ps_), ys = lerp(py + 4, py + 100, ps_), ss = lerp(0.22, 0.34, ps_);
      const ops = clamp(ps_ * 6) * clamp((1 - ps_) * 8);
      gente.push([ys, OP(ops, fig({ x: xs, y: ys, s: ss, c: POVO(i * 2 + 4), t: t + i, walk: t * 7 + i + 1, noShadow: true, face: { curve: 0.4, look: [0.3, 0] } }).tudo)]);
    }
    gente.sort((a, b) => a[0] - b[0]).forEach(([, g]) => (s += g));
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(px, py - 300, 520, 0.4 * bate, 'jzGlowW')}</g>`;
    return s;
  }
  function scAberta(t) {
    const t0 = C[4], s = portaGente(t, t0 - 3, { bate: pulso(t, T.nunca, 0.7) });
    const z = lerp(0.9, 1.04, E.inOut(prog(t, t0, C[5])));
    return NJ(olhar(s, 960, 560, z), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 36. ali não vai ter noite
  // "Porque ali não vai ter noite." Fora da cidade o céu passa de dia a fim de tarde e a noite; a cidade continua
  // acesa e, em "noite", a luz dela empurra o escuro para longe.
  function scNoite(t) {
    const t0 = C[5], n = E.inOut(prog(t, t0, T.noite)), empurraLuz = E.out(prog(t, T.noite - 0.1, C[6] + 0.3));
    let s = ceu('dia', t, { nuvens: false });
    s += OP(clamp(n * 2) * (1 - clamp(n * 2 - 1)), ceu('tarde', t, { sol: false }));
    s += OP(clamp(n * 2 - 1), ceu('noite', t, { lua: false, estrelas: 1, yMax: 700 }));
    s += montanhas(t, { y: 880, hora: 'dia', alto: 0.5, seed: 23 });
    // o escuro da noite por cima de tudo (menos da cidade), aberto pela luz dela
    s += tinta('#1A2244', 0.75 * n);
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="560" r="${f1(lerp(520, 1500, empurraLuz))}" fill="url(#njLuz)" opacity="${r3(0.55 + 0.35 * n)}"/></g>`;
    s += cidade(960, 820, 480, t, { brilho: 1 + 0.3 * n, portas: 1, grade: 0.6 });
    s += ciscos(t, -100, -100, 2100, 1100, 16, 21, '#FFE6A0');
    const z = lerp(1.12, 0.96, E.inOut(prog(t, t0, C[6])));
    return NJ(olhar(s, 960, 540, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 37a. sem sol nem lua: a glória de Deus ilumina
  // "A cidade não precisa de sol nem de lua: a glória de Deus ilumina a cidade," O sol à esquerda e a lua à direita;
  // em "sol" o sol se apaga, em "lua" a lua se apaga; em "glória" a cidade acende sozinha e a luz enche o quadro.
  function scSolLua(t) {
    const t0 = C[6], sa = E.inOut(prog(t, T.sol - 0.05, T.sol + 0.45)), la = E.inOut(prog(t, T.lua - 0.05, T.lua + 0.45)), gl = E.inOut(prog(t, T.gloria - 0.1, T.ilumina + 0.4));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#2A2C4E"/>`;
    s += OP(1 - gl, `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#jzSkyGold)" opacity="0.35"/>`);
    s += OP(gl, `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`);
    s += montanhas(t, { y: 900, hora: gl > 0.5 ? 'dia' : 'tarde', alto: 0.45, seed: 37 });
    s += tinta('#2A2C4E', 0.45 * (1 - gl));
    // o sol e a lua apagando
    s += OP(1 - sa, `<circle cx="360" cy="260" r="230" fill="url(#jzGlowW)" opacity="0.7"/><circle cx="360" cy="260" r="${f1(84 * (1 - 0.4 * sa))}" fill="#FFE07A" ${stk(6)}/>`);
    s += OP(1 - la, luaCheia(1560, 250, 70 * (1 - 0.4 * la)));
    s += raiosLuz(t, 960, 380, 0.9 * gl, 5.5, 15, 1500);
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="560" r="${f1(600 + 700 * gl)}" fill="url(#njLuz)" opacity="${r3(0.5 + 0.45 * gl)}"/></g>`;
    s += cidade(960, 820, 480, t, { brilho: 0.8 + 0.6 * gl, portas: 1, grade: 0.5 + 0.4 * gl });
    const z = lerp(0.96, 1.08, E.inOut(prog(t, t0, C[7])));
    return NJ(olhar(s, 960, 540, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 37b. o Cordeiro é a sua candeia
  // "e o Cordeiro é a sua candeia." A luz da cidade de perto, quente; no meio, uma lamparina acesa; em "candeia" a chama
  // sobe e a luz dela se junta à da cidade.
  function scCandeia(t) {
    const t0 = C[7], ap = E.out(prog(t, t0, t0 + 0.5)), bate = pulso(t, T.candeia, 0.8);
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#C98A4A"/>`;
    s += raiosLuz(t, 1120, 420, 0.6, 6, 15, 1400);
    s += `<circle cx="1120" cy="520" r="${f1(820 + 200 * bate)}" fill="url(#njLuz)" opacity="0.85"/>`;
    s += `<rect x="-800" y="760" width="3520" height="800" fill="url(#njRua)"/><line x1="-800" y1="760" x2="2720" y2="760" ${stk(6)}/>`;
    s += OP(ap, lamparina(940, 750, 2.4 + 0.1 * bate, t));
    s += `<g style="mix-blend-mode:screen">${brilho(1110, 520, 300 + 260 * bate, 0.45 + 0.4 * bate, 'jzGlow')}</g>`;
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, T1))) + empurra(t, T.candeia, 0.04);
    return NJ(olhar(s, 1060, 560, z), { vig: 1.1 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scCartao, ref: null, cut: true },
    { a: C[1], b: C[2], f: scPlanta, ref: [[seg(32), 'Apocalipse 21:13']], cut: true },
    { a: C[2], b: C[3], f: scNome, ref: [[seg(33), 'Apocalipse 21:12']], cut: true },
    { a: C[3], b: C[4], f: scPerola, ref: [[seg(34), 'Apocalipse 21:21']], cut: true },
    { a: C[4], b: C[5], f: scAberta, ref: [[seg(35), 'Apocalipse 21:25']], cut: true },
    { a: C[5], b: C[6], f: scNoite, ref: null, cut: true },
    { a: C[6], b: C[7], f: scSolLua, ref: [[seg(37), 'Apocalipse 21:23']], cut: true },
    { a: C[7], b: C[8], f: scCandeia, ref: null, cut: true },
  ];
  const som = [
    // 31. o cartão
    [C[0] - 0.1, 'whoosh2', 0.35], [C[0] + 0.3, 'marca', 0.55], [C[0] + 0.3, 'tambor', 0.4],
    // 32. as portas acendendo, três de cada lado
    [C[1] - 0.1, 'whoosh2', 0.35], ...LADO_T().map((tl) => [tl, 'toque', 0.42]), [T.lado + 0.3, 'tinido_a', 0.3],
    // 33. o nome gravado
    [C[2] - 0.1, 'whoosh2', 0.3], [T.nomes, 'escrita', 0.4], [T.israel, 'carimbo', 0.3],
    // 34. a pérola
    [C[3] + 0.1, 'passos_b', 0.22], [C[3] + 0.6, 'passos_b', 0.22], [T.unica - 0.3, 'whoosh2', 0.3], [T.perola, 'tinido_a', 0.45], [T.perola + 0.05, 'sino_grave', 0.3],
    // 35. gente entrando e saindo
    [C[4], 'multidao', 0.16, C[5] - C[4]], [C[4] + 0.2, 'passos_b', 0.25], [C[4] + 0.9, 'passos_b', 0.25], [T.nunca, 'ceu_abre', 0.3],
    // 36. a noite que não vem
    [C[5], 'brisa', 0.2, C[6] - C[5]], [T.noite, 'ceu_abre', 0.45],
    // 37. sem sol nem lua; a glória; a candeia
    [T.sol, 'sugada', 0.3], [T.lua, 'sugada', 0.3], [T.gloria - 0.1, 'riser', 0.35], [T.ilumina, 'ceu_abre', 0.4],
    [C[7] - 0.1, 'whoosh2', 0.3], [C[7] + 0.1, 'tocha', 0.3, T1 - C[7]], [T.candeia, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 6
// Bloco 6: a pausa rápida, com a chamada do app (parte 6 do roteiro, frases 38 a 43), de LIMITES[5] a LIMITES[6].
// Mesmo desenho da pausa do Pedro: a última cena do bloco 5 congela em sépia com o sinal de pausa; a pessoa de hoje, na
// sala, olha a Bíblia, coça a cabeça e tira o celular; o celular de perto, com o app montando o plano; o celular vai
// para o lado e os dois selos das lojas entram (App Store primeiro), com as linhas de marca; o símbolo de link; os cinco
// selos numa fila: 1, 2 e 3 acesos, 4 e 5 tracejados pulsando em "duas"; o 5º cresce em "última" e bate em "templo".
const BLOCO_6 = (() => {
  const T0 = LIMITES[5], T1 = LIMITES[6];
  const T39 = pw(39, 'aplicativo') - 0.2;
  const T = {
    sabe: pw(39, 'sabe'), comecar: pw(39, 'começar'), pregaai: pw(39, 'pregaai'), plano: pw(39, 'plano'),
    iphone: pw(40, 'iphone'), android: pw(40, 'android'), link: pw(41, 'link'),
    duas: pw(42, 'duas'), ultima: pw(43, 'última'), joao: pw(43, 'joão'), templo: pw(43, 'templo'),
  };

  // ---------------------------------------------------------------- 38. "Mas antes, uma pausa rápida."
  // Sem o bloco 5 (revisão do bloco sozinho), congela uma cidade de dia no lugar.
  function neutro(t) {
    return NJ(olhar(ceuDia(t, { raios: 0.6 }) + cidade(960, 820, 480, t, {}), 960, 520, 1.0), { vig: 1.0 });
  }
  function scPausa(t) {
    const congela = typeof BLOCO_5 === 'undefined' ? null : BLOCO_5.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    const z = 1 + 0.035 * E.inOut(prog(t, T0, at(39)));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- 39. "Se você quer ler a Bíblia todo dia..." e o app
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
    return O_(cam(s, 1020, 560, 1.12 + 0.1 * prog(t, at(39), T39)), { vig: 0.9 });
  }
  // o celular de perto: o app monta o plano; empurrão curto em "plano"
  function scTela(t) {
    const bate = pulso(t, T.plano, 0.5);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T39 + 0.1));
    return O_(cam(s, 960, 470, 1 + 0.05 * prog(t, T39, at(40)) + 0.03 * bate), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 40. "Agora tem pra iPhone e pra Android."
  // O celular vai para a esquerda e os dois selos entram à direita (App Store em "iPhone", o da Google Play logo depois,
  // como o selosLojas faz), com as linhas de marca embaixo. A câmera afasta um pouco para dar lugar aos selos.
  const TS = () => at(40) + 0.25;
  function scLojas(t) {
    const t0 = at(40), vai = E.inOut(prog(t, t0, t0 + 0.45));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += brilho(1330, 470, 520, 0.4 * E.out(prog(t, TS(), TS() + 0.5)), 'jzGlowW');
    s += maoCelular(t, lerp(960, 600, vai), lerp(470, 500, vai), lerp(1, 0.76, vai), telaApp(t, T39 + 0.1));
    const r = O_(cam(s, 960, 520, 1.05 - 0.05 * E.out(prog(t, t0, at(41)))), { vig: 1.1 });
    r.html = selosNoVideo(t, TS(), 1330, 470, 124);
    return r;
  }

  // ---------------------------------------------------------------- 41. "O link tá na descrição."
  function scLink(t) {
    const t0 = at(41), lk = pop(t, t0 + 0.1, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.5, t0 + 0.75));
    const bate = pulso(t, T.link, 0.4);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 600, 500, 0.76, telaApp(t, T39 + 0.1));
    if (lk > 0.01) s += brilho(1330, 470, 380, 0.55 * clamp(lk)) + G(1330, 470, lk * pulsa * (1 + 0.08 * bate), elos(clamp(lk * 2)));
    return O_(cam(s, 960, 520, 1.0 + 0.04 * E.inOut(prog(t, t0, at(42)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 42-43. "Agora faltam duas coisas. E a última responde por que João não viu templo nessa cidade."
  // Os cinco selos numa fila: 1, 2 e 3 entram acesos; 4 e 5 tracejados pulsam um atrás do outro em "duas"; em "última"
  // a câmera vai até o 5º, que cresce; em "templo" ele bate com um anel de luz.
  const MY = 470, mx = (n) => 960 + (n - 3) * 260;
  const tAcende = (n) => at(42) + 0.15 + (n - 1) * 0.16;
  function scSelos(t) {
    let s = _fundoCartao(t, t - at(42), 42);
    for (let n = 1; n <= 5; n++) {
      const x = mx(n);
      if (n <= 3) { const ta = tAcende(n); if (t >= ta) s += brilho(x, MY, 200, 0.35 * prog(t, ta, ta + 0.4)) + seloN(x, MY, 0.66 * lerp(1.5, 1, EZ.snap(prog(t, ta, ta + 0.16))), n); continue; }
      const tq = T.duas + (n - 4) * 0.14, bate = Math.max(0, 1 - Math.abs(t - tq - 0.1) / 0.18), resp_ = 0.75 + 0.25 * Math.sin(t * 4 + n);
      let r = 76 * (1 + 0.16 * bate);
      if (n === 5) {
        const cresce = EZ.over(prog(t, T.ultima - 0.1, T.ultima + 0.35)), acende = prog(t, T.templo - 0.05, T.templo + 0.15);
        r *= 1 + 0.35 * cresce;
        if (cresce > 0) s += brilho(x, MY, 320, (0.3 + 0.4 * acende) * cresce * (0.85 + 0.15 * Math.sin(t * 6)));
        if (acende > 0) {
          const an = prog(t, T.templo, T.templo + 0.7);
          if (an < 1) s += `<circle cx="${x}" cy="${MY}" r="${f1(r + 200 * an)}" fill="none" stroke="#FFE08A" stroke-width="${f1(14 * (1 - an))}" opacity="${r3(1 - an)}"/>`;
          s += seloN(x, MY, 0.66 * 1.35 * lerp(1.4, 1, EZ.snap(prog(t, T.templo - 0.05, T.templo + 0.12))) * (1 + 0.03 * Math.sin(t * 5)), 5, clamp(acende * 2));
          if (acende >= 1) continue;
        }
      }
      s += `<circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="${f1(6 + 3 * bate)}" stroke-dasharray="14 11" opacity="${r3(Math.min(1, 0.5 * resp_ + 0.5 * bate))}"/>`;
      s += `<text x="${x}" y="${MY + 22}" text-anchor="middle" font-family="Gasoek One" font-size="64" fill="#E4B750" opacity="${r3(0.35 + 0.4 * bate)}">${n}</text>`;
    }
    const p = E.inOut(prog(t, T.ultima - 0.2, T.ultima + 0.8));
    const z = lerp(1.0, 1.45, p) + 0.02 * prog(t, at(42), T1), cx = lerp(960, mx(5) - 200, p);
    const [sx, sy] = tremor(t, T.templo + 0.02, 7, 0.3);
    return O_(olhar(s, cx, 480, z, sx, sy), { vig: 1.35 });
  }

  const cenas = [
    { a: T0, b: at(39), f: scPausa, ref: null, cut: true },
    { a: at(39), b: T39, f: scSofa, ref: null, cut: true },
    { a: T39, b: at(40), f: scTela, ref: null, cut: true },
    { a: at(40), b: at(41), f: scLojas, ref: null },
    { a: at(41), b: at(42), f: scLink, ref: null },
    { a: at(42), b: T1, f: scSelos, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [at(39) + 0.1, 'whoosh2', 0.25], [T.sabe - 0.3, 'pano', 0.3], [T.comecar + 0.1, 'pano', 0.35], [T.comecar + 0.5, 'toque', 0.4],
    [T39, 'whoosh2', 0.35], [T39 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T39 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(40) + 0.05, 'whoosh2', 0.3], [TS(), 'toque', 0.45], [TS() + 0.2, 'toque', 0.4],
    [at(41) + 0.1, 'toque', 0.45],
    [at(42) + 0.05, 'whoosh2', 0.3], ...[1, 2, 3].map((n) => [tAcende(n), 'marca', 0.36 + 0.04 * n]),
    ...[4, 5].map((n) => [T.duas + (n - 4) * 0.14 + 0.08, 'toque', 0.24]),
    [T.ultima - 0.1, 'whoosh2', 0.35], [T.templo, 'marca', 0.6], [T.templo, 'tambor', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 7
// Bloco 7: a quarta coisa, o rio (parte 7 do roteiro, frases 44 a 55), de LIMITES[6] a LIMITES[7].
// O cartão "O RIO"; a luz do trono no fundo da rua e o rio de cristal saindo dela; a câmera desliza baixa pela rua de
// ouro como vidro; as árvores crescem dos dois lados do rio; a árvore da vida de perto, com doze frutos, um por mês, as
// folhas acendendo e gente de muitos povos embaixo; empurrão na copa e, em "começo", a memória do Éden em sépia: Adão e
// Eva saem do jardim, os querubins e a espada de fogo guardando o caminho até a árvore; de volta à cor, a rua vista de
// cima com a árvore dos dois lados do rio; a porta de pérola aberta, a árvore lá dentro; João escrevendo "Já não haverá
// maldição nenhuma"; a Bíblia aberta em Gênesis 3 e os espinhos crescendo; as páginas correm até Apocalipse 22 e os
// espinhos secam e caem.
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  const T = {
    trono: pw(45, 'trono'), cordeiro: pw(45, 'cordeiro'), sai: pw(45, 'sai'), vida45: pw(45, 'vida'), cristal: pw(45, 'cristal'),
    rua46: pw(46, 'rua'), ouro: pw(46, 'ouro'), vidro: pw(46, 'vidro'), transp: pw(46, 'transparente'),
    lado47: pw(47, 'lado'), vida47: pw(47, 'vida'),
    fruto: pw(48, 'fruto'), meses: pw(48, 'meses'), folhas: pw(48, 'folhas'), cura: pw(48, 'cura'), nacoes: pw(48, 'nações'),
    comeco: pw(49, 'começo'),
    deus50: pw(50, 'deus'), mandou: pw(50, 'mandou'), embora: pw(50, 'embora'), pos: pw(50, 'pôs'), querubins: pw(50, 'querubins'), espada: pw(50, 'espada'), fogo: pw(50, 'fogo'), guardando: pw(50, 'guardando'),
    dois: pw(51, 'dois'), lados: pw(51, 'lados'), rio51: pw(51, 'rio'), rua51: pw(51, 'rua'),
    nunca: pw(52, 'nunca'),
    maldicao53: pw(53, 'maldição'), nenhuma: pw(53, 'nenhuma'),
    maldicao54: pw(54, 'maldição'), aparece: pw(54, 'aparece'), terceiro: pw(54, 'terceiro'),
    joao55: pw(55, 'joão'), nao55: pw(55, 'não'), existir: pw(55, 'existir'), mais: pw(55, 'mais'),
  };
  const TM = T.comeco - 0.15;                                          // o corte para a memória do Éden
  const K = [T0, at(45), at(46), at(47), at(48), at(49), TM, at(51), at(52), at(53), at(54), at(55), T1];

  // câmera por pontos: [[t, x, y, z], ...], com E.inOut entre um ponto e o seguinte
  function trilho(t, P) {
    if (t <= P[0][0]) return P[0].slice(1);
    for (let i = 1; i < P.length; i++) if (t < P[i][0]) { const p = E.inOut(prog(t, P[i - 1][0], P[i][0])); return [1, 2, 3].map((j) => lerp(P[i - 1][j], P[i][j], p)); }
    return P[P.length - 1].slice(1);
  }
  const COR_F = ['#E2574C', '#F2A23A', '#C94A8A', '#F4D04A', '#8A5ACF', '#E86A3A'];

  // ---------------------------------------------------------------- 44. o cartão
  const scCartao = (t) => coisa(t, at(44), 4, 'O RIO');

  // ---------------------------------------------------------------- 45. o rio sai do trono
  // "Do trono de Deus e do Cordeiro sai o rio da água da vida, claro como cristal." A câmera começa no alto, na luz do
  // trono (sem figura), que pulsa em "trono" e "Cordeiro"; em "sai" o rio desce da luz pelo meio da rua e a câmera desce
  // junto; em "cristal" um brilho corre pela água.
  function scRio(t) {
    const t0 = K[1], rio = E.inOut(prog(t, T.sai - 0.15, T.vida45 + 0.35));
    const fala = Math.max(pulso(t, T.trono, 0.6), pulso(t, T.cordeiro, 0.6));
    let s = ruaOuro(t, { rio, portas: true });
    s += luzTrono(960, 330, 0.5, t, fala);
    const cr = prog(t, T.cristal - 0.1, T.cristal + 0.8);
    if (cr > 0 && cr < 1) {
      const y = 430 + 1070 * Math.pow(cr, 1.6), w = lerp(10, 520, (y - 430) / 1070);
      s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="${f1(y)}" rx="${f1(w * 0.9)}" ry="${f1(10 + 30 * cr)}" fill="#FFFFFF" opacity="${r3(0.85 * Math.sin(cr * PI))}"/></g>`;
    }
    const p = E.inOut(prog(t, t0, T.vida45 + 0.4));
    return NJ(olhar(s, 960, lerp(360, 560, p), lerp(1.7, 1.0, p) + 0.04 * prog(t, T.vida45, K[2])), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 46. pelo meio da rua de ouro, como vidro
  // "Ele corre pelo meio da rua principal, de ouro puro, como vidro transparente." Vista de lado, a câmera acompanhando a
  // água: o rio corre no meio da rua, com ouro nas duas margens e os prédios atrás; em "ouro" a rua esquenta; em "vidro
  // transparente" os prédios aparecem refletidos no chão, como num vidro, e uma faixa de brilho atravessa a rua.
  function predios(t) {
    const r = rng(46);
    let g = '';
    for (let i = 0; i < 15; i++) {
      const x = -900 + i * 280, h = 300 + r() * 220;
      g += `<rect x="${x}" y="${f1(560 - h)}" width="240" height="${f1(h)}" fill="${i % 2 ? '#F6D27A' : '#F0C460'}" ${stk(6)}/>` +
        `<path d="M ${x + 80} 560 L ${x + 80} 470 A 40 40 0 0 1 ${x + 160} 470 L ${x + 160} 560 Z" fill="#FFF9E2" ${stk(5)}/>` +
        `<rect x="${x + 40}" y="${f1(560 - h + 40)}" width="160" height="${f1(Math.max(40, h - 200))}" rx="8" fill="#FFE7A0" opacity="0.6"/>`;
    }
    return g;
  }
  function scRua(t) {
    const t0 = K[2], ouro = pulso(t, T.ouro, 0.8), vid = E.inOut(prog(t, T.vidro - 0.15, T.transp + 0.3));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/><circle cx="1100" cy="150" r="1300" fill="url(#njLuz)" opacity="0.8"/>`;
    const pr = predios(t);
    s += pr + `<rect x="-800" y="560" width="3520" height="1000" fill="url(#njRua)"/>`;
    // o reflexo dos prédios no chão (como vidro)
    const id = 'njRefl' + (UID++);
    s += `<clipPath id="${id}"><rect x="-800" y="560" width="3520" height="140"/><rect x="-800" y="820" width="3520" height="700"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><g opacity="${r3(0.12 + 0.4 * vid)}" transform="translate(0 1120) scale(1 -1)">${pr}</g>`;
    if (ouro > 0.01) s += `<rect x="-800" y="560" width="3520" height="1000" fill="#FFE27A" opacity="${r3(0.4 * ouro)}" style="mix-blend-mode:screen"/>`;
    const sw = prog(t, T.transp - 0.1, T.transp + 0.9), xs = lerp(-200, 2800, sw);
    if (sw > 0 && sw < 1) s += `<path d="M ${f1(xs)} 560 L ${f1(xs + 140)} 560 L ${f1(xs - 320)} 1500 L ${f1(xs - 620)} 1500 Z" fill="#FFFFFF" opacity="0.4" style="mix-blend-mode:screen"/>`;
    s += `</g><line x1="-800" y1="560" x2="2720" y2="560" ${stk(6)}/>`;
    // o rio no meio da rua, correndo para a direita
    s += `<rect x="-800" y="700" width="3520" height="120" fill="url(#njRio)"/><line x1="-800" y1="700" x2="2720" y2="700" ${stk(5)}/><line x1="-800" y1="820" x2="2720" y2="820" ${stk(5)}/>`;
    for (let i = 0; i < 26; i++) { const x = -800 + (((i / 26) + t * 0.1) % 1) * 3520, y = 728 + (i % 3) * 32; s += `<path d="M ${f1(x)} ${y} q 22 -9 44 0 t 44 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`; }
    const p = E.inOut(prog(t, t0, K[3]));
    return NJ(olhar(s, lerp(700, 1300, p), 540, lerp(1.08, 1.16, p)), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 47. a árvore dos dois lados
  // "De cada lado do rio está a árvore da vida." As árvores crescem nas duas margens, de perto para longe, e a câmera
  // afasta para mostrar as duas fileiras.
  function scArvores(t) {
    const t0 = K[3], av = E.out(prog(t, T.lado47 - 0.25, T.vida47 + 0.3));
    const s = ruaOuro(t, { rio: 1, arvores: av, portas: true });
    const p = E.inOut(prog(t, t0, K[4]));
    return NJ(olhar(s, 960, lerp(600, 540, p), lerp(1.3, 1.0, p)), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 48. doze frutos, folhas que curam
  // "Ela dá fruto todos os meses, e as folhas servem para a cura das nações." A árvore da vida de perto, à margem do
  // rio; doze frutos aparecem um a um entre "fruto" e "meses" (doze vezes por ano, Ap 22:2); em "folhas" elas acendem;
  // em "cura das nações" a câmera afasta e gente de vários povos chega para debaixo da árvore, olhando para cima.
  const AX = 960, AY = 880, AS = 1.25, ASEED = 5;
  const FRUTOS = [[-190, -385], [-125, -305], [-60, -455], [0, -365], [55, -495], [115, -410], [190, -345], [135, -275], [-20, -285], [-150, -435], [65, -320], [-95, -375]];
  const tFruto = (i) => T.fruto - 0.1 + (i * (T.meses + 0.45 - T.fruto)) / 12;
  const NACOES = [[650, 0.6, 3, -1], [805, 0.55, 8, -1], [1115, 0.56, 13, 1], [1275, 0.6, 6, 1]];
  function nacoes(t, vem) {
    let s = '';
    NACOES.forEach(([x, sc, ci, sd], i) => {
      const k = clamp(vem * 1.3 - i * 0.1);
      if (k <= 0.01) return;
      const xx = lerp(x + sd * 420, x, E.out(k));
      s += OP(clamp(k * 3), fig({ x: xx, y: 1000, s: sc, c: POVO(ci), t: t + i, walk: k < 0.97 ? t * 7 + i : null, flip: sd > 0,
        face: { look: [-sd * 0.3, -0.7], curve: 0.45, blink: piscar(t, i + 2) } }).tudo);
    });
    return s;
  }
  function arvoreGrande(t, o = {}) {
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>` + raiosLuz(t, 960, 300, 0.5, 5, 13, 1500);
    s += `<circle cx="960" cy="420" r="1000" fill="url(#njLuz)" opacity="0.8"/>`;
    // a rua de ouro e o rio passando atrás da árvore
    s += `<rect x="-800" y="800" width="3520" height="900" fill="url(#njRua)"/><line x1="-800" y1="800" x2="2720" y2="800" ${stk(6)}/>`;
    s += `<path d="M -800 812 L 2720 812 L 2720 862 L -800 862 Z" fill="url(#njRio)" ${stk(4)}/>`;
    for (let i = 0; i < 12; i++) { const x = -800 + (((i / 12) + t * 0.05) % 1) * 3520; s += `<path d="M ${f1(x)} 836 q 30 -10 60 0 t 60 0" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.7"/>`; }
    s += arvoreVida(AX, AY, AS, t, { seed: ASEED, frutos: 0, folhas: o.folhas || 0 });
    // os doze frutos, no mesmo balanço da copa
    const bal = Math.sin(t * 0.9 + ASEED) * 3;
    let fr = '';
    FRUTOS.forEach(([fx, fy], i) => {
      const k = o.frutos == null ? pop(t, tFruto(i), 0.35) : o.frutos;
      if (k > 0.01) fr += `<circle cx="${fx}" cy="${fy}" r="${f1(19 * k)}" fill="${COR_F[i % 6]}" ${stk(4)}/><circle cx="${fx - 6}" cy="${fy - 6}" r="${f1(5 * k)}" fill="#FFFFFF" opacity="0.6"/>`;
    });
    s += G(AX, AY, AS, `<g transform="rotate(${f1(bal)} 0 -280)">${fr}</g>`);
    return s + nacoes(t, o.vem || 0);
  }
  function scFrutos(t) {
    const t0 = K[4], fo = E.inOut(prog(t, T.folhas - 0.1, T.folhas + 0.6)), vem = E.out(prog(t, T.cura - 0.3, T.nacoes + 0.7));
    const s = arvoreGrande(t, { folhas: fo, vem });
    const back = E.inOut(prog(t, T.cura - 0.4, T.nacoes + 0.5));
    const z = lerp(1.45 + 0.08 * prog(t, t0, T.cura), 1.0, back);
    return NJ(olhar(s, 960, lerp(430, 560, back), z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 49. "Essa árvore já tinha aparecido no começo da Bíblia."
  // A mesma árvore, com a gente embaixo; a câmera empurra para dentro da copa e, em "começo", clareia para a memória.
  function scVolta(t) {
    // empurrão rápido para a copa antes da fala (os rostos saem por baixo e não ficam sob a legenda), depois devagar
    const t0 = K[5], q = E.out(prog(t, t0, t0 + 0.38)), p = E.inOut(prog(t, t0 + 0.38, TM));
    const s = arvoreGrande(t, { folhas: 1, vem: 1, frutos: 1 });
    const cy = lerp(lerp(560, 380, q), 360, p), z = lerp(lerp(1.0, 1.78, q), 2.0, p);
    return NJ(olhar(s, 960, cy, z) + clarao(0.85 * E.in(prog(t, TM - 0.25, TM)), '#FFF8E8'), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 49-50. a memória do Éden
  // Película de memória (sépia). Primeiro a árvore da vida no jardim, com Adão e Eva perto dela, de costas; em "Deus" a
  // luz do jardim pulsa (nenhuma figura); em "mandou o homem embora" os dois saem andando para fora, a câmera vai com
  // eles; em "pôs querubins" a câmera volta para a entrada e os querubins se desenham dos dois lados do caminho; em
  // "espada de fogo" a espada entra entre eles, girando (a espada que se movia, Gn 3:24); em "guardando o caminho até
  // ela" a câmera avança pelo caminho, com a árvore lá atrás.
  const QX = [1400, 1980], SX = 1690, ARX = 1690;
  function eden(t) {
    let s = ceu('tarde', t, { solX: 1720, solY: 360 });
    s += montanhas(t, { y: 790, hora: 'tarde', alto: 0.3, seed: 71 });
    s += `<path d="M -900 790 C -200 760 600 782 1200 776 C 1800 768 2300 786 2900 796 L 2900 1700 L -900 1700 Z" fill="#6E9A4E" ${stk(6)}/>`;
    // o caminho até a árvore
    s += `<path d="M ${ARX - 26} 778 L ${ARX + 26} 778 L ${ARX + 250} 1100 L ${ARX + 420} 1700 L ${ARX - 420} 1700 L ${ARX - 250} 1100 Z" fill="#D8C49A" ${stk(5)}/>`;
    // o jardim: outra árvore e um arbusto ao fundo, a árvore da vida com a luz atrás
    s += arvoreVida(2330, 792, 0.7, t, { seed: 24, frutos: 0.6 }) + arbusto(2150, 830, 0.5, t, 3);
    const luzD = pulso(t, T.deus50, 0.9);
    s += `<g style="mix-blend-mode:screen">${brilho(ARX, 470, 520 + 120 * luzD, 0.55 + 0.35 * luzD, 'jzGlow')}</g>`;
    s += arvoreVida(ARX, 775, 0.85, t, { seed: 3, frutos: 1 });
    // os querubins e a espada de fogo na entrada
    const qp = E.inOut(prog(t, T.querubins - 0.1, T.querubins + 0.9));
    if (qp > 0.01) QX.forEach((x) => (s += `<g style="mix-blend-mode:screen">${brilho(x, 720, 300, 0.45 * qp, 'jzGlowW')}</g>` + querubim(x, 900, 1.6, { p: qp })));
    const ep = pop(t, T.espada - 0.05, 0.45);
    if (ep > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(SX, 700, 420, 0.75 * clamp(ep), 'pnLuzQ')}</g>` + espadaFogo(SX, 910, 1.05 * ep, t, 0);
    // Adão e Eva saindo, de costas, para a esquerda e para o fundo
    const wa = E.inOut(prog(t, T.mandou - 0.3, T.querubins + 0.3)), andando = t > T.mandou - 0.3 && wa < 0.98;
    s += costas({ x: lerp(1560, 520, wa), y: lerp(900, 828, wa), s: lerp(0.6, 0.42, wa), c: ADAO, t: t + 0.3, walk: andando ? t * 6.5 + 1.5 : null }).tudo;
    s += costas({ x: lerp(1440, 400, wa), y: lerp(905, 832, wa), s: lerp(0.58, 0.4, wa), c: EVA, t, walk: andando ? t * 6.5 : null }).tudo;
    const [cx, cy, z] = trilho(t, [
      [TM, ARX, 520, 1.25], [seg(50) + 0.1, ARX - 60, 540, 1.35], [T.mandou - 0.1, 1300, 600, 1.1], [T.pos, 900, 620, 1.05],
      [T.querubins + 0.5, SX, 600, 1.0], [T.guardando, SX, 600, 1.04], [K[7], ARX, 560, 1.4],
    ]);
    return olhar(s, cx, cy, z);
  }
  function scEden(t) {
    const M = memoria(eden(t), t, TM);
    return { svg: PN_DEFS + NJ_DEFS + M.svg, html: '' };
  }

  // ---------------------------------------------------------------- 51. dos dois lados do rio, na rua principal
  // De volta à cor, a rua principal vista de cima: o rio no meio, a árvore da vida numa fileira de cada lado; em "dois"
  // a fileira da esquerda pulsa, em "lados" a da direita; em "rio" a água brilha; em "rua" a borda da rua acende. A
  // câmera afasta, girando de leve.
  function planta(t, o) {
    let s = `<rect x="-900" y="-1000" width="3720" height="3100" fill="#E9BF5A"/>`;
    for (let j = -5; j <= 9; j++) [-1, 1].forEach((sd) => {
      for (let c = 0; c < 3; c++) {
        const x0 = sd < 0 ? 620 - (c + 1) * 300 : 1300 + c * 300, y0 = j * 280 - 120;
        s += `<rect x="${x0}" y="${y0}" width="240" height="220" rx="10" fill="#F6D27A" ${stk(5)}/><rect x="${x0 + 30}" y="${y0 + 30}" width="180" height="160" rx="6" fill="#FFE7A0" opacity="0.7"/>`;
      }
    });
    s += `<rect x="660" y="-1000" width="600" height="3100" fill="url(#njRua)" ${stk(7)}/>`;
    s += `<rect x="880" y="-1000" width="160" height="3100" fill="url(#njRio)" ${stk(5)}/>`;
    for (let i = 0; i < 18; i++) { const y = -1000 + (((i / 18) + t * 0.08) % 1) * 3100; s += `<path d="M 905 ${f1(y)} q 27 -14 55 0 t 55 0" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.7"/>`; }
    if (o.rio > 0.01) s += `<rect x="880" y="-1000" width="160" height="3100" fill="#FFFFFF" opacity="${r3(0.45 * o.rio)}"/>`;
    [-1, 1].forEach((sd) => {
      const bate = sd < 0 ? o.esq : o.dir;
      for (let j = -5; j <= 9; j++) {
        const x = 960 + sd * 170, y = j * 230 + 20, r = 78 * (1 + 0.14 * bate);
        if (bate > 0.01) s += brilho(x, y, 170, 0.6 * bate, 'jzGlowW');
        s += `<circle cx="${x + 10}" cy="${y + 14}" r="${f1(r)}" fill="#000" opacity="0.18"/><circle cx="${x}" cy="${y}" r="${f1(r + 5)}" fill="${OL}"/><circle cx="${x}" cy="${y}" r="${f1(r)}" fill="#5E9A4A"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.5)}" fill="#8CC86A" opacity="0.55"/>`;
        for (let q = 0; q < 5; q++) { const a = q * 1.26 + j, d = r * 0.55; s += `<circle cx="${f1(x + Math.cos(a) * d)}" cy="${f1(y + Math.sin(a) * d)}" r="11" fill="${COR_F[(q + j + 12) % 6]}" ${stk(3)}/>`; }
      }
    });
    if (o.rua > 0.01) s += `<rect x="660" y="-1000" width="600" height="3100" fill="none" stroke="#FFF6C8" stroke-width="${f1(16 * o.rua)}" opacity="${r3(o.rua)}"/>`;
    return s;
  }
  function scDoisLados(t) {
    const t0 = K[7], p = E.inOut(prog(t, t0, K[8]));
    const s = planta(t, { esq: pulso(t, T.dois - 0.05, 0.7), dir: pulso(t, T.lados - 0.05, 0.7), rio: pulso(t, T.rio51, 0.7), rua: pulso(t, T.rua51, 0.9) });
    const rot = lerp(-24, -12, p), z = lerp(1.7, 0.95, p);
    return NJ(olhar(`<g transform="rotate(${f1(rot)} 960 540)">${s}</g>`, 960, 540, z) + clarao(0.7 * (1 - E.out(prog(t, t0, t0 + 0.4))), '#FFF4D8'), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 52. "E as portas nunca fecham."
  // A porta de pérola aberta; pela passagem se vê a árvore da vida na luz; gente entra de costas; em "nunca" a luz da
  // passagem pulsa; a câmera atravessa devagar na direção da árvore.
  const muro = (py, ps) => `<rect x="-800" y="-900" width="3520" height="${f1(py - 1000 * ps + 905)}" fill="#E4F4EA"/>` + [1, 2, 3].map((j) => `<line x1="-800" y1="${f1(py - 1000 * ps - j * 200 * ps)}" x2="2720" y2="${f1(py - 1000 * ps - j * 200 * ps)}" stroke="#7FB89C" stroke-width="4" opacity="0.5"/>`).join('');
  function scPorta(t) {
    const t0 = K[8], px = 960, py = 860, ps = 0.95, bate = pulso(t, T.nunca, 0.7), Ri = 205 * ps;
    let s = muro(py, ps) + portaPerola(px, py, ps, t, { luz: 1 + 0.4 * bate });
    const id = 'njVao' + (UID++);
    s += `<clipPath id="${id}"><path d="M ${f1(px - Ri)} ${py} L ${f1(px - Ri)} ${f1(py - 330 * ps)} A ${f1(Ri)} ${f1(Ri)} 0 0 1 ${f1(px + Ri)} ${f1(py - 330 * ps)} L ${f1(px + Ri)} ${py} Z"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><path d="M ${px - 30} ${py - 70} L ${px + 30} ${py - 70} L ${f1(px + Ri)} ${py} L ${f1(px - Ri)} ${py} Z" fill="url(#njRua)"/>` +
      `<path d="M ${px - 4} ${py - 70} L ${px + 4} ${py - 70} L ${px + 60} ${py} L ${px - 60} ${py} Z" fill="url(#njRio)"/>` +
      arvoreVida(px - 120, py - 62, 0.36, t, { seed: 9 }) + arvoreVida(px + 120, py - 62, 0.36, t, { seed: 10 }) +
      `<rect x="${f1(px - Ri)}" y="${f1(py - 600)}" width="${f1(2 * Ri)}" height="600" fill="#FFF6DC" opacity="${r3(0.3 + 0.2 * bate)}"/></g>`;
    s += `<rect x="-800" y="${py}" width="3520" height="900" fill="url(#njRua)"/><line x1="-800" y1="${py}" x2="2720" y2="${py}" ${stk(6)}/>`;
    s += `<path d="M ${f1(px - Ri)} ${py} L ${f1(px + Ri)} ${py} L ${px + 640} 1500 L ${px - 640} 1500 Z" fill="#FFF6D0" opacity="0.4"/>`;
    const gente = [];
    for (let i = 0; i < 3; i++) {
      const pe = ((t - t0) * 0.3 + i / 3) % 1, xe = lerp(px + [-520, 420, -180][i], px + [-40, 30, 0][i], pe), ye = lerp(py + 170, py + 6, pe), se = lerp(0.48, 0.25, pe);
      gente.push([ye, OP(clamp((1 - pe) * 5) * clamp(pe * 8), costas({ x: xe, y: ye, s: se, c: POVO(i * 3 + 2), t: t + i, walk: t * 7 + i, noShadow: true }).tudo)]);
    }
    gente.sort((a, b) => a[0] - b[0]).forEach(([, g]) => (s += g));
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(px, py - 280, 520, 0.4 * bate, 'jzGlowW')}</g>`;
    const p = E.inOut(prog(t, t0, K[9]));
    return NJ(olhar(s, px, lerp(560, py - 250 * ps, p), lerp(1.0, 1.75, p)), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 53. "Já não haverá maldição nenhuma."
  // João em Patmos, como no começo do vídeo, escrevendo; a câmera desce do rosto para o rolo; a linha de "maldição
  // nenhuma" acende; em "nenhuma" ele para, ergue os olhos e sorri.
  function scEscreve(t) {
    const t0 = K[9], ergue = E.inOut(prog(t, T.nenhuma - 0.1, T.nenhuma + 0.5)), esc = (1 - ergue) * Math.sin(t * 7) * 8;
    let s = patmos(t, { solY: 520, solX: 1560 }) + tinta('#3A3060', 0.25) + lamparina(1270, 760, 0.85, t);
    const J = sentado({ x: 900, y: 800, s: 0.95, c: JOAO_V, t, k: 1, bob: resp(t) * 2,
      face: { look: ergue > 0.5 ? [0.35, -0.25] : [0.55, 0.75], lid: 0.25 * (1 - ergue), brow: [[0, 0], [0, 0]], blink: piscar(t, 3), curve: lerp(0, 0.4, ergue) },
      armR: { to: [170 + esc, -130 + esc * 0.3], hand: 'mitt', front: true, prop: (x, y) => pena(x + 6, y - 6, 0.5, -20) },
      armL: { to: [70, -120], hand: 'mitt', front: true } });
    s += J.tudo + rolo(1040, 690, 0.62, clamp(prog(t, t0, T.nenhuma + 0.4)), 6);
    const gl = E.out(prog(t, T.maldicao53 - 0.1, T.nenhuma + 0.3));
    s += `<g style="mix-blend-mode:screen">${brilho(1040, 690, 220 + 80 * gl, 0.3 + 0.4 * gl, 'jzGlow')}</g>`;
    const [cx, cy, z] = trilho(t, [[t0, 950, 520, 1.3], [T.maldicao53 - 0.2, 1010, 630, 1.6], [T.nenhuma + 0.1, 1010, 640, 1.65], [K[10], 970, 560, 1.4]]);
    return NJ(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 54-55. do capítulo 3 ao último
  // A Bíblia aberta em cima da mesa. Em 54, em Gênesis 3 (as páginas da esquerda finas): em "maldição" a luz cai e, em
  // "aparece", espinhos crescem por cima das páginas (Gn 3:17-18); em "terceiro capítulo" o 3 pulsa. Em 55, em "último",
  // as páginas correm até o fim (a pilha passa para a esquerda) e abre Apocalipse 22; em "não vai existir mais" os
  // espinhos secam, caem e somem, e a página acende.
  const PAG_E = 'M 960 190 C 800 160 600 160 460 175 L 460 765 C 600 750 800 750 960 785 Z';
  const PAG_D = 'M 960 190 C 1120 160 1320 160 1460 175 L 1460 765 C 1320 750 1120 750 960 785 Z';
  // um ramo de espinhos: base (bx, by), altura h, fase ph; g (0 a 1): quanto cresceu; seca (0 a 1): cor e queda
  function espinhos(bx, by, h, ph, g, seca, t) {
    const n = 24, pts = [];
    for (let i = 0; i <= Math.floor(n * g); i++) { const u = i / n; pts.push([bx + Math.sin(u * 5 + ph) * 46 * u + Math.sin(t * 1.3 + ph) * 3 * u, by - h * u]); }
    if (pts.length < 2) return '';
    const d = 'M ' + pts.map((q) => `${f1(q[0])} ${f1(q[1])}`).join(' L '), cor = mix('#4A3222', '#9A938A', clamp(seca * 2.5));
    let g_ = `<path d="${d}" fill="none" stroke="${OL}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${cor}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (let i = 2; i < pts.length - 1; i += 2) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], tx = x1 - x0, ty = y1 - y0, L = Math.hypot(tx, ty) || 1, ux = tx / L, uy = ty / L, sd = (i / 2) % 2 ? 1 : -1, len = 40 * (1 - (i / n) * 0.5);
      g_ += `<path d="M ${f1(x0 - ux * 10)} ${f1(y0 - uy * 10)} L ${f1(x0 - uy * sd * len + ux * 12)} ${f1(y0 + ux * sd * len + uy * 12)} L ${f1(x0 + ux * 10)} ${f1(y0 + uy * 10)} Z" fill="${cor}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
    }
    const cai = clamp((seca - 0.35) / 0.65);
    return cai > 0 ? OP(1 - Math.pow(cai, 1.4), `<g transform="translate(${f1(sd0(ph) * 60 * cai)} ${f1(520 * cai * cai)}) rotate(${f1(sd0(ph) * 14 * cai)} ${bx} ${by})">${g_}</g>`) : g_;
  }
  const sd0 = (ph) => (Math.sin(ph * 3.7) > 0 ? 1 : -1);
  const RAMOS = [[500, 300, 0.2], [690, 380, 1.4], [880, 260, 2.6], [1060, 340, 3.3], [1260, 400, 4.1], [1440, 290, 5.0]];
  // o livro: k (0 a 1) onde está aberto (a pilha da esquerda engrossa); vira (0 a 1): n páginas virando; o.livro, o.cap:
  // o nome e o número no alto da página da direita (o.txt: 0 a 1); o.cresce(i): quanto o ramo i cresceu; o.seca; o.bate:
  // o número pulsa; o.luz: a página acende
  function livro(t, o) {
    const k = o.k, tl = lerp(5, 40, k), tr = lerp(40, 5, k);
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#3A2A22"/>` + brilho(960, 470, 900, 0.5 * (1 - 0.6 * (o.escuro || 0)), 'jzGlowW');
    s += `<rect x="420" y="150" width="1080" height="660" rx="18" fill="#4A2420" ${stk(7)}/>`;
    const pilha = (d, th, sx) => [3, 2, 1].map((j) => `<path d="${d}" transform="translate(${f1(sx * th * 0.3 * j / 3)} ${f1(th * 0.55 * j / 3)})" fill="${j % 2 ? '#E3D7BC' : '#EFE6D2'}" stroke="#B9AA88" stroke-width="3"/>`).join('');
    s += pilha(PAG_E, tl, -1) + pilha(PAG_D, tr, 1);
    s += `<path d="${PAG_E}" fill="#F6EEDC" ${stk(6)}/><path d="${PAG_D}" fill="#F6EEDC" ${stk(6)}/>`;
    s += `<path d="M 960 192 L 960 783" stroke="#C9B48E" stroke-width="34" opacity="0.45"/><line x1="960" y1="190" x2="960" y2="785" ${stk(4)}/>`;
    for (let i = 0; i < 13; i++) s += `<line x1="510" y1="${240 + i * 40}" x2="${[905, 880, 900, 860][i % 4]}" y2="${240 + i * 40}" stroke="#B9AA88" stroke-width="7" stroke-linecap="round" stroke-dasharray="${[60, 14, 90, 14, 40, 14][i % 3]} 14"/>`;
    const tx = o.txt ?? 1;
    s += OP(tx, `<text x="1210" y="250" text-anchor="middle" font-family="Geist" font-weight="800" font-size="28" letter-spacing="5" fill="#8A6A4A">${o.livro}</text>` +
      `<text x="1210" y="${f1(392)}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(120 * (1 + 0.16 * (o.bate || 0)))}" fill="#5A2E2A">${o.cap}</text>`);
    for (let i = 0; i < 8; i++) s += `<line x1="1010" y1="${450 + i * 40}" x2="${[1410, 1390, 1420, 1370][i % 4]}" y2="${450 + i * 40}" stroke="#B9AA88" stroke-width="7" stroke-linecap="round" stroke-dasharray="${[70, 14, 50, 14, 90, 14][i % 3]} 14" opacity="${r3(0.4 + 0.6 * tx)}"/>`;
    // as páginas virando, da direita para a esquerda
    const vira = o.vira || 0, n = o.n || 8;
    for (let i = 0; i < n; i++) {
      const a = PI * E.inOut(clamp((vira * (n + 2) - i) / 3));
      if (a <= 0.01 || a >= PI - 0.01) continue;
      const xe = 960 + 500 * Math.cos(a), lift = 60 * Math.sin(a);
      s += `<path d="M 960 190 L ${f1(xe)} ${f1(175 - lift)} L ${f1(xe)} ${f1(765 - lift * 0.6)} L 960 785 Z" fill="${a < PI / 2 ? '#FBF5E8' : '#EFE6D2'}" ${stk(5)}/>`;
    }
    const luz = o.luz || 0;
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(1210, 470, 300 + 500 * luz, 0.75 * luz, 'jzGlowW')}</g>`;
    s += tinta('#2A2438', 0.4 * (o.escuro || 0));
    RAMOS.forEach(([bx, h, ph], i) => (s += espinhos(bx, 812, h, ph, o.cresce(i), o.seca || 0, t)));
    return s;
  }
  function scLivro3(t) {
    const t0 = K[10];
    const s = livro(t, {
      k: 0.03, vira: prog(t, t0, t0 + 0.55), n: 2, livro: 'GÊNESIS', cap: '3', bate: pulso(t, T.terceiro, 0.6),
      escuro: E.inOut(prog(t, T.maldicao54 - 0.1, T.maldicao54 + 0.5)), cresce: (i) => E.out(prog(t, T.aparece - 0.1 + i * 0.12, T.aparece + 1.1 + i * 0.12)),
    });
    const [cx, cy, z] = trilho(t, [[t0, 960, 490, 1.0], [T.aparece, 960, 500, 1.06], [T.terceiro - 0.1, 1150, 440, 1.32], [K[11], 1160, 450, 1.38]]);
    return NJ(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  function scLivro22(t) {
    const t0 = K[11], vira = prog(t, t0 + 0.05, T.joao55 - 0.1), fim_ = vira >= 1;
    const seca = E.inOut(prog(t, T.nao55 - 0.1, T.mais + 0.4)), luz = E.out(prog(t, T.existir, T.mais + 0.5));
    const s = livro(t, {
      k: lerp(0.03, 0.97, E.inOut(vira)), vira, n: 9, livro: fim_ ? 'APOCALIPSE' : 'GÊNESIS', cap: fim_ ? '22' : '3',
      txt: vira < 0.05 ? 1 : E.out(prog(t, T.joao55 - 0.1, T.joao55 + 0.3)),
      escuro: 1 - E.inOut(prog(t, T.nao55, T.mais + 0.3)), cresce: () => 1, seca, luz,
    });
    const [cx, cy, z] = trilho(t, [[t0, 1150, 450, 1.3], [T.joao55, 960, 490, 1.0], [T.nao55, 1000, 480, 1.05], [T1, 1130, 450, 1.3]]);
    return NJ(olhar(s, cx, cy, z) + clarao(0.25 * pulso(t, T.mais, 0.8), '#FFF8E8'), { vig: 1.2 });
  }

  const cenas = [
    { a: K[0], b: K[1], f: scCartao, ref: null, cut: true },
    { a: K[1], b: K[2], f: scRio, ref: [[seg(45), 'Apocalipse 22:1']], cut: true },
    { a: K[2], b: K[3], f: scRua, ref: [[seg(46), 'Apocalipse 21:21']], cut: true },
    { a: K[3], b: K[4], f: scArvores, ref: [[seg(47), 'Apocalipse 22:2']], cut: true },
    { a: K[4], b: K[5], f: scFrutos, ref: null, cut: true },
    { a: K[5], b: K[6], f: scVolta, ref: null },
    { a: K[6], b: K[7], f: scEden, ref: [[seg(50), 'Gênesis 3:24']], cut: true },
    { a: K[7], b: K[8], f: scDoisLados, ref: [[seg(51), 'Apocalipse 22:2']], cut: true },
    { a: K[8], b: K[9], f: scPorta, ref: [[seg(52), 'Apocalipse 21:25']], cut: true },
    { a: K[9], b: K[10], f: scEscreve, ref: [[seg(53), 'Apocalipse 22:3']], cut: true },
    { a: K[10], b: K[11], f: scLivro3, ref: [[seg(54), 'Gênesis 3:17']], cut: true },
    { a: K[11], b: K[12], f: scLivro22, ref: [[seg(55), 'Apocalipse 22:3']] },
  ];
  const som = [
    // 44. o cartão
    [K[0] - 0.1, 'whoosh2', 0.35], [K[0] + 0.3, 'marca', 0.55], [K[0] + 0.3, 'tambor', 0.4],
    // 45. o rio sai do trono
    [K[1], 'brisa', 0.2, K[2] - K[1]], [T.trono, 'sino_grave', 0.3], [T.sai - 0.1, 'agua', 0.4, K[3] - T.sai], [T.cristal, 'tinido_a', 0.4],
    // 46. a rua de ouro como vidro
    [K[2] - 0.05, 'whoosh2', 0.3], [T.ouro, 'tinido_a', 0.3], [T.transp - 0.05, 'vidro', 0.35],
    // 47. as árvores crescendo
    [T.lado47 - 0.2, 'folhas', 0.4], [T.vida47, 'passaros', 0.25, K[5] - T.vida47],
    // 48. os doze frutos, as folhas, os povos
    ...[0, 2, 4, 6, 8, 10].map((i) => [tFruto(i), 'toque', 0.2]), [T.folhas, 'folhas', 0.35], [T.cura - 0.2, 'passos_b', 0.25], [T.nacoes, 'passos_b', 0.22],
    // 49. de volta ao começo
    [TM - 0.6, 'riser', 0.35], [TM, 'projetor', 0.25, K[7] - TM],
    // 50. o Éden fechado
    [T.deus50, 'brisa', 0.3], [T.mandou, 'passos_terra', 0.3], [T.embora + 0.2, 'passos_terra', 0.25], [T.querubins - 0.05, 'sino_grave', 0.4],
    [T.espada - 0.05, 'espada', 0.45], [T.fogo, 'fogo', 0.35, K[7] - T.fogo],
    // 51. de volta à cor: os dois lados do rio
    [K[7], 'ceu_abre', 0.35], [K[7] + 0.1, 'agua', 0.3, K[8] - K[7]], [T.dois, 'toque', 0.35], [T.lados, 'toque', 0.35],
    // 52. as portas nunca fecham
    [K[8] + 0.1, 'passos_b', 0.22], [T.nunca, 'ceu_abre', 0.35],
    // 53. João escreve
    [K[9] + 0.1, 'escrita', 0.35, T.nenhuma - K[9]], [T.nenhuma, 'sino_grave', 0.3],
    // 54. Gênesis 3: os espinhos
    [K[10], 'pergaminho', 0.4], [T.maldicao54, 'tambor', 0.35], [T.aparece, 'folhas', 0.35],
    // 55. até o último capítulo: os espinhos caem
    [K[11] + 0.05, 'pergaminho', 0.45], [K[11] + 0.3, 'whoosh2', 0.3], [T.nao55, 'folhas', 0.35], [T.existir, 'ceu_abre', 0.45], [T.mais, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 8
// Bloco 8: a quinta coisa, o templo que não está lá (parte 8 do roteiro, frases 56 a 67), de LIMITES[7] a LIMITES[8].
// O cartão do 5º selo; a rua de ouro com o centro vazio e a luz do trono crescendo onde estaria um templo; a cidade com as
// três setas iguais (o laço do gancho); o templo de Salomão por fora e a câmera entrando até a sala de ouro; as três
// medidas de 9 m; o Lugar Santíssimo com a arca; o sumo sacerdote sozinho passando pelo véu (o laço do véu do gancho);
// Moisés na fenda da rocha com a luz passando; a sala pequena ao lado da cidade enorme; a sala que cresce e vira a
// cidade; as pessoas na luz, sem medo; de costas, olhando a luz do trono.
const BLOCO_8 = (() => {
  const T0 = LIMITES[7], T1 = LIMITES[8];
  const T = {
    naovi: pw(57, 'não'), senhor: pw(57, 'senhor'), cordeiro: pw(57, 'cordeiro'),
    lembra: pw(58, 'lembra'), medidas: pw(58, 'medidas'),
    salomao: pw(59, 'salomão'), sala: pw(59, 'sala'), comp: pw(59, 'comprimento'), larg: pw(59, 'largura'), alt: pw(59, 'altura'), iguais: pw(59, 'iguais'),
    nove: pw(60, 'nove'), metros: pw(60, 'metros'), lado: pw(60, 'lado'),
    lugar: pw(61, 'lugar'), santissimo: pw(61, 'santíssimo'),
    lei: pw(62, 'lei'), sumo: pw(62, 'sumo'), entrava: pw(62, 'entrava'), vez: pw(62, 'vez'), ano: pw(62, 'ano'),
    deus63: pw(63, 'deus'), ninguem: pw(63, 'ninguém'), verme: pw(63, 'ver-me'), vivo: pw(63, 'vivo'),
    cidade64: pw(64, 'cidade'), tres: pw(64, 'três'), iguais64: pw(64, 'iguais'), aquela64: pw(64, 'aquela'), sala64: pw(64, 'sala'),
    inteira: pw(65, 'inteira'), sala65: pw(65, 'sala'),
    morte: pw(66, 'morte'),
    mora: pw(67, 'mora'), verao: pw(67, 'verão'), face: pw(67, 'face'),
  };
  // o 'templo' do fim da frase 57 (a 2ª vez que a palavra aparece): o wt devolve a 1ª; busca a última na lista de tempos
  T.templo57 = (() => { const s = SEGS[57], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean); let r = fim(57) - 0.5; ws.forEach((w, k) => { if (w.replace(/[^\p{L}]/gu, '').toLowerCase() === 'templo') r = s[4][k] - 0.04; }); return r; })();

  // ---------------------------------------------------------------- peças deste bloco
  // A sala do Lugar Santíssimo vista de fora como um bloco de ouro (comprimento, largura e altura iguais), no mesmo
  // desenho de perspectiva da cidade (frente, lado e topo), para as duas poderem ficar lado a lado e uma virar a outra.
  // (cx, base): o meio do pé da frente; L: o lado. o.medidas (0 a 1): as três setas; o.rotulo.
  function caixaOuro(cx, base, L, t, o = {}) {
    const x0 = cx - L / 2, x1 = cx + L / 2, y1 = base - L, dx = L * 0.34, dy = -L * 0.22, w = Math.max(2.5, L * 0.012);
    let s = '';
    if ((o.brilho || 0) > 0.01) s += `<circle cx="${f1(cx + dx * 0.4)}" cy="${f1(base - L * 0.55)}" r="${f1(L * 1.3)}" fill="url(#njLuz)" opacity="${r3(0.6 * o.brilho)}"/>`;
    s += `<path d="M ${f1(x1)} ${f1(base)} L ${f1(x1 + dx)} ${f1(base + dy)} L ${f1(x1 + dx)} ${f1(y1 + dy)} L ${f1(x1)} ${f1(y1)} Z" fill="#B07A2C" ${stk(w)}/>`;
    s += `<path d="M ${f1(x0)} ${f1(y1)} L ${f1(x1)} ${f1(y1)} L ${f1(x1 + dx)} ${f1(y1 + dy)} L ${f1(x0 + dx)} ${f1(y1 + dy)} Z" fill="#F2C860" ${stk(w)}/>`;
    s += `<rect x="${f1(x0)}" y="${f1(y1)}" width="${f1(L)}" height="${f1(L)}" fill="#D9A23E" ${stk(w)}/>`;
    // os entalhes (1 Rs 6:29), só o traço
    s += `<rect x="${f1(x0 + L * 0.1)}" y="${f1(y1 + L * 0.1)}" width="${f1(L * 0.8)}" height="${f1(L * 0.8)}" fill="none" stroke="#F6D782" stroke-width="${f1(w * 0.6)}" opacity="0.8"/>`;
    s += querubim(cx, y1 + L * 0.72, L * 0.0016, { col: '#FFF0B8', sombra: '#8A5A1A' });
    const md = o.medidas || 0;
    if (md > 0.01) {
      const off = L * 0.08, fs = o.fs || Math.max(40, L * 0.2);
      s += medida([x0, base + off], [x1, base + off], prog(md, 0, 0.45), o.rotulo, { fs, dy: fs * 1.05 });
      s += medida([x1 + dx + off * 0.7, base + dy], [x1 + dx + off * 0.7, y1 + dy], prog(md, 0.25, 0.7), o.rotulo, { fs, dx: fs * 1.5, dy: fs * 0.3 });
      s += medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], prog(md, 0.5, 1), o.rotulo, { fs, dx: -fs * 0.7, dy: -fs * 0.45 });
    }
    return s;
  }
  // as três setas da cidade (comprimento, largura, altura), uma por instante [ta, tb, tc], sem rótulo ou com o.rotulo
  function setasCidade(cx, base, L, t, ts, o = {}) {
    const x0 = cx - L / 2, x1 = cx + L / 2, y1 = base - L, dx = L * 0.34, dy = -L * 0.22, off = L * 0.07, fs = o.fs || Math.max(40, L * 0.08), cor = o.cor;
    return medida([x0, base + off], [x1, base + off], prog(t, ts[0] - 0.1, ts[0] + 0.4), o.rotulo, { fs, dy: fs * 1.05, cor }) +
      medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], prog(t, ts[1] - 0.1, ts[1] + 0.4), o.rotulo, { fs, dx: -fs * 0.6, dy: -fs * 0.5, cor }) +
      medida([x1 + dx + off * 0.7, base + dy], [x1 + dx + off * 0.7, y1 + dy], prog(t, ts[2] - 0.1, ts[2] + 0.4), o.rotulo, { fs, dx: fs * 1.6, dy: 0, cor });
  }
  // O templo de Salomão por fora (1 Rs 6-7): o prédio de pedra clara, o pórtico na frente com as duas colunas de bronze
  // (1 Rs 7:15-21) e a porta escura no meio. Chão em y 860. (A câmera entra pela porta: centro da porta em (960, 700).)
  function temploFora(t) {
    let s = ceu('dia', t, { nuvens: true }) + `<rect x="-800" y="860" width="3520" height="700" fill="#C9B08A"/><line x1="-800" y1="860" x2="2720" y2="860" ${stk(6)}/>`;
    s += `<rect x="560" y="300" width="800" height="560" fill="#EADBC0" ${stk(8)}/>`;
    for (let j = 1; j < 7; j++) s += `<line x1="560" y1="${300 + j * 80}" x2="1360" y2="${300 + j * 80}" stroke="#C9B494" stroke-width="4"/>`;
    for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) if (i * 160 + (j % 2) * 80 > 0 && i * 160 + (j % 2) * 80 < 800) s += `<line x1="${560 + i * 160 + (j % 2) * 80}" y1="${300 + j * 80}" x2="${560 + i * 160 + (j % 2) * 80}" y2="${380 + j * 80}" stroke="#C9B494" stroke-width="3"/>`;
    s += `<rect x="520" y="270" width="880" height="40" fill="#D8C6A4" ${stk(7)}/>`;
    // o pórtico e a porta
    s += `<rect x="820" y="470" width="280" height="390" fill="#D8C6A4" ${stk(7)}/><path d="M 870 860 L 870 600 Q 960 520 1050 600 L 1050 860 Z" fill="#2A1A10" ${stk(7)}/>`;
    s += `<circle cx="960" cy="700" r="${f1(90 + 6 * Math.sin(t * 2))}" fill="url(#jzGlow)" opacity="0.45"/>`;
    // as duas colunas de bronze com os capitéis
    [740, 1180].forEach((x) => { s += `<rect x="${x - 26}" y="440" width="52" height="420" fill="url(#jzBronze)" ${stk(6)}/><ellipse cx="${x}" cy="430" rx="52" ry="34" fill="url(#jzBronze)" ${stk(6)}/><path d="M ${x - 40} 420 q 40 -26 80 0" fill="none" stroke="#7A5A2A" stroke-width="5"/>`; });
    // os degraus
    for (let k = 0; k < 3; k++) s += `<rect x="${780 - k * 40}" y="${860 + k * 22}" width="${360 + k * 80}" height="22" fill="#D8C6A4" ${stk(5)}/>`;
    return s;
  }
  // Moisés na fenda da rocha (Êx 33:21-23): a encosta de pedra com uma fenda funda; Moisés dentro dela, a cabeça baixa e
  // os olhos fechados; do lado de fora, uma luz forte passa da esquerda para a direita (k de 0 a 1).
  function fenda(t, k, sx = 0, sy = 0) {
    let s = ceu('tarde', t, { solX: 300, solY: -200, sol: false }) + tinta('#5A4A6A', 0.25);
    // a luz que passa por fora
    const lx = lerp(-500, 2400, E.inOut(k)), forte = Math.sin(PI * clamp(k));
    // a rocha: duas massas com a fenda no meio
    s += `<path d="M -800 1500 L -800 120 C -300 60 300 40 700 120 C 760 300 780 520 800 1500 Z" fill="#7A6450" ${stk(8)}/>`;
    s += `<path d="M 1120 1500 C 1140 520 1160 300 1220 110 C 1600 40 2200 80 2720 160 L 2720 1500 Z" fill="#86705A" ${stk(8)}/>`;
    s += `<path d="M 800 1500 C 780 520 760 300 700 120 C 900 100 1060 100 1220 110 C 1160 300 1140 520 1120 1500 Z" fill="#2E2420"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M ${-600 + i * 230} ${300 + (i % 2) * 120} q 60 40 40 140 M ${1300 + i * 220} ${260 + (i % 3) * 100} q -40 50 -20 150" fill="none" stroke="#5A4838" stroke-width="7" stroke-linecap="round"/>`;
    // Moisés na fenda (cabeça baixa, olhos fechados, mãos juntas no peito)
    const M = fig({ x: 960, y: 980, s: 0.86, c: MOISES, t, noShadow: true, bob: resp(t) * 2, tilt: 8, hy: 10,
      face: { look: [0, 1], blink: 1, curve: -0.1, brow: [[-0.25, 0.2], [-0.25, 0.2]] },
      armR: { to: [30, -250], hand: 'mitt', front: true }, armL: { to: [-30, -250], hand: 'mitt', front: true } });
    s += M.tudo + `<g style="mix-blend-mode:screen">${brilho(960, 560, 260, 0.25 + 0.5 * forte, 'jzGlowW')}</g>`;
    // a luz do lado de fora da fenda (nunca dentro): um clarão largo que atravessa o alto da encosta
    if (forte > 0.01) s += `<g style="mix-blend-mode:screen"><ellipse cx="${f1(lx)}" cy="240" rx="900" ry="520" fill="url(#njLuz)" opacity="${r3(0.95 * forte)}"/></g>` + raiosLuz(t, lx, -300, 0.7 * forte, 1.4, 9, 1400);
    return olhar(s, 960, 520, 1.0 + 0.08 * prog(t, at(63), at(64)), sx, sy);
  }

  // ---------------------------------------------------------------- 56. o cartão
  const scCartao = (t) => coisa(t, T0, 5, 'O TEMPLO');

  // ---------------------------------------------------------------- 57. "Não vi templo algum na cidade, pois..."
  // A rua de ouro com o centro vazio; em "Senhor" a luz do trono cresce no lugar onde estaria um templo e enche o centro.
  function scSemTemplo(t) {
    const t0 = at(57), k = E.inOut(prog(t, T.senhor - 0.2, T.cordeiro + 0.4)), fala = falar(t, seg(57), fim(57)) * 0.4;
    let s = ruaOuro(t, { vazio: 0.4 + 0.6 * k, portas: true });
    if (k > 0.01) s += `<g opacity="${r3(k)}">${luzTrono(960, 400, 0.35 + 0.55 * k, t, fala)}</g>`;
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, at(58)))) + empurra(t, T.templo57, 0.04);
    return NJ(olhar(s, 960, 470, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 58. "Agora lembra das medidas."
  // A cidade de novo, com as três setas iguais (o laço do gancho); empurrão rápido em "lembra".
  function scLembra(t) {
    const t0 = at(58);
    let s = ceuDia(t, { raios: 0.5, rx: 960, ry: -800, nuvens: false }) + cloud(-100 + t * 8, 200, 0.8) + cloud(1600 - t * 6, 120, 0.6);
    s += cidade(900, 790, 560, t, { brilho: 0.9, portas: 1, grade: 0.4 });
    s += setasCidade(900, 790, 560, t, [T.lembra, T.lembra + 0.25, T.lembra + 0.5], { cor: '#FFD84A' });
    const z = 1.0 + empurra(t, t0 + 0.05, 0.08) + 0.05 * E.inOut(prog(t, t0, at(59)));
    return NJ(olhar(s, 960, 500, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 59-61. o templo de Salomão e a sala de ouro
  // "No templo de Salomão, tinha uma sala com comprimento, largura e altura iguais." O templo por fora; a câmera entra pela
  // porta e, em "sala", estamos dentro: a sala de ouro com a arca. As três setas, uma por palavra.
  // "Nove metros de cada lado." O rótulo "9 M" em cada seta, um por batida.
  // "Era o Lugar Santíssimo." A arca acende e a câmera empurra devagar até ela.
  const SL = { cx: 960, cy: 450, L: 400, P: 2.2 };
  const salaG = (() => { const { cx, cy, L, P } = SL; return { b0: [cx - L / 2, cy - L / 2], b1: [cx + L / 2, cy + L / 2], f0: [cx - (L * P) / 2, cy - (L * P) / 2], f1: [cx + (L * P) / 2, cy + (L * P) / 2] }; })();
  function setasSala(t, ts, rotulos) {
    const { b0, b1, f0, f1: ff } = salaG, fs = 66;
    return medida([b0[0], b1[1] + 24], [b1[0], b1[1] + 24], prog(t, ts[0] - 0.1, ts[0] + 0.35), rotulos[0], { fs, dy: fs * 1.0 }) +
      medida([b0[0] - 20, b1[1] + 20], [f0[0] + (b0[0] - f0[0]) * 0.45 - 20, b1[1] + (ff[1] - b1[1]) * 0.45 + 20], prog(t, ts[1] - 0.1, ts[1] + 0.35), rotulos[1], { fs, dx: -fs * 1.1, dy: fs * 0.1 }) +
      medida([b1[0] + 26, b1[1]], [b1[0] + 26, b0[1]], prog(t, ts[2] - 0.1, ts[2] + 0.35), rotulos[2], { fs, dx: fs * 1.25, dy: fs * 0.35 });
  }
  function scSalomao(t) {
    const t0 = at(59), entra = E.in(prog(t, T.salomao + 0.3, T.sala - 0.05)), dentro = prog(t, T.sala - 0.2, T.sala + 0.15);
    if (dentro < 1) {
      const z = lerp(1.0, 7.5, entra) + 0.04 * prog(t, t0, T.salomao);
      const fora = NJ(olhar(temploFora(t), 960, lerp(560, 700, entra), z), { vig: 0.8 });
      if (dentro <= 0) return fora;
      return { svg: fora.svg + `<rect width="${W}" height="${H}" fill="#1A120A" opacity="${r3(dentro)}"/>`, html: '' };
    }
    let s = salaSantissima(t, { ...SL, luz: 0.6 });
    s += setasSala(t, [T.comp, T.larg, T.alt], ['', '', '']);
    const z = lerp(1.25, 1.0, E.out(prog(t, T.sala - 0.2, T.sala + 0.9))) + 0.02 * prog(t, T.sala, at(60));
    return NJ(olhar(s, 960, 520, z), { vig: 1.1 });
  }
  function scNove(t) {
    const t0 = at(60);
    let s = salaSantissima(t, { ...SL, luz: 0.6 });
    s += setasSala(t, [t0 - 5, t0 - 5, t0 - 5], ['', '', '']);
    // o rótulo de cada seta, um por batida: "Nove" "metros" "de cada lado"
    const { b0, b1, f0, f1: ff } = salaG, fs = 66;
    s += medida([b0[0], b1[1] + 24], [b1[0], b1[1] + 24], 0.6 + 0.4 * prog(t, T.nove - 0.05, T.nove + 0.3), '9 M', { fs, dy: fs * 1.0, cor: '#FFD84A' });
    s += medida([b0[0] - 20, b1[1] + 20], [f0[0] + (b0[0] - f0[0]) * 0.45 - 20, b1[1] + (ff[1] - b1[1]) * 0.45 + 20], 0.6 + 0.4 * prog(t, T.metros - 0.05, T.metros + 0.3), '9 M', { fs, dx: -fs * 1.1, dy: fs * 0.1, cor: '#FFD84A' });
    s += medida([b1[0] + 26, b1[1]], [b1[0] + 26, b0[1]], 0.6 + 0.4 * prog(t, T.lado - 0.05, T.lado + 0.3), '9 M', { fs, dx: fs * 1.25, dy: fs * 0.35, cor: '#FFD84A' });
    const z = 1.02 + 0.05 * E.inOut(prog(t, t0, at(61)));
    return NJ(olhar(s, 960, 520, z), { vig: 1.1 });
  }
  function scLugar(t) {
    const t0 = at(61), acende = E.inOut(prog(t, T.lugar - 0.1, T.santissimo + 0.5));
    let s = salaSantissima(t, { ...SL, luz: 0.6 + 0.5 * acende });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 600, 360 + 120 * acende, 0.35 + 0.4 * acende, 'jzGlowW')}</g>`;
    const z = lerp(1.05, 1.45, E.inOut(prog(t, t0, at(62) + 0.3)));
    return NJ(olhar(s, 960, lerp(540, 600, prog(t, t0, at(62))), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 62. o sumo sacerdote, sozinho, passando pelo véu
  // "Pela lei de Moisés, ali só o sumo sacerdote entrava, uma vez por ano." O véu fechado na frente da sala; o sumo
  // sacerdote (o peitoral das doze pedras) entra pela direita e para; em "entrava" vira de costas e passa pela fresta de
  // luz no meio do véu; em "ano" o véu fecha e a luz some (o mesmo véu do gancho).
  function scSumo(t) {
    const t0 = at(62), anda = E.inOut(prog(t, t0 + 0.1, T.sumo + 0.2)), vira = T.entrava - 0.15, entra = E.inOut(prog(t, vira + 0.1, T.ano - 0.1)), fecha = E.inOut(prog(t, T.ano - 0.1, at(63)));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#140E0A"/><rect x="-800" y="880" width="3520" height="700" fill="#2A1E14"/>`;
    s += `<circle cx="960" cy="540" r="900" fill="url(#njLuz)" opacity="${r3(0.3 * (1 - fecha))}"/>`;
    s += veil(0, 520, 1400, 90, 880, { id: 'njV8', querubins: 1, linho: true });
    const fr = Math.sin(PI * entra);
    if (fr > 0.01) s += `<rect x="${f1(960 - 32 * fr)}" y="90" width="${f1(64 * fr)}" height="790" fill="#FFF4C8" opacity="${r3(0.9 * fr)}"/><g style="mix-blend-mode:screen">${brilho(960, 520, 520 * fr, 0.7 * fr, 'jzGlowW')}</g>`;
    if (t < vira) {
      // de frente, andando da direita até perto do véu
      const x = lerp(1560, 1180, anda), o = { x, y: 860, s: 0.6, c: SUMO_SAC, t, walk: anda < 0.98 ? t * 7 : null, noShadow: true, flip: true,
        face: { look: [-0.6, 0.1], blink: piscar(t, 4), curve: 0 }, armL: { to: [-104, -150], hand: 'mitt' }, armR: { to: [104, -150], hand: 'mitt' } };
      s += fig(o).tudo + G(x, 860 + (o.walk == null ? 0 : -Math.abs(Math.sin(o.walk)) * 13 * 0.6), 0.6, peitoral());
    } else {
      const H_ = costas({ x: lerp(1180, 970, E.inOut(prog(t, vira, vira + 0.9))), y: 860, s: 0.6, c: SUMO_SAC, t, walk: entra < 0.9 ? t * 7 : null, noShadow: true });
      s += OP(1 - entra, H_.tudo);
    }
    s += escurece(0.5 * fecha);
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, at(63)))) + empurra(t, T.vez, 0.04);
    return NJ(olhar(s, 960, 520, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 63. Moisés na fenda da rocha
  // "E Deus tinha dito a Moisés: 'Ninguém poderá ver-me e continuar vivo.'" Moisés na fenda, cabeça baixa; a luz forte
  // passa por fora, da esquerda para a direita, entre "Ninguém" e "vivo"; a câmera treme de leve quando ela passa.
  function scMoises(t) {
    const k = prog(t, T.ninguem - 0.3, T.vivo + 0.6), [sx, sy] = tremor(t, T.verme, 6, 0.6);
    return NJ(fenda(t, k, sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 64. a sala pequena e a cidade enorme
  // "A cidade que João viu tem as três medidas iguais, como aquela sala." A cidade grande à direita; as três setas
  // iguais, uma por palavra ("três", "medidas", "iguais"); em "aquela sala" a sala de ouro pequena aparece à esquerda,
  // com as setas dela.
  const POS64 = { cx: 1180, base: 770, L: 560, sx: 400, sb: 770, sL: 230 };
  function scLadoALado(t) {
    const t0 = at(64), ap = E.out(prog(t, T.aquela64 - 0.1, T.aquela64 + 0.35));
    let s = ceuDia(t, { raios: 0.4, rx: 1180, ry: -800, nuvens: false }) + cloud(-100 + t * 8, 180, 0.7);
    s += cidade(POS64.cx, POS64.base, POS64.L, t, { brilho: 0.8, portas: 1, grade: 0.4 });
    s += setasCidade(POS64.cx, POS64.base, POS64.L, t, [T.tres, T.tres + 0.35, pw(64, 'medidas')], { cor: prog(t, T.iguais64, T.iguais64 + 0.2) > 0.5 ? '#FFD84A' : undefined });
    if (ap > 0.01) s += OP(ap, caixaOuro(POS64.sx, POS64.sb, POS64.sL * lerp(0.6, 1, EZ.over(ap)), t, { brilho: 0.6, medidas: prog(t, T.sala64 - 0.1, T.sala64 + 0.6), fs: 44 }));
    const z = lerp(1.06, 0.98, E.inOut(prog(t, t0, at(65)))), cx = lerp(1100, 900, E.inOut(prog(t, T.aquela64 - 0.4, T.aquela64 + 0.5)));
    return NJ(olhar(s, cx, 500, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 65. a sala que vira a cidade
  // "É como se a cidade inteira fosse aquela sala." A cidade some devagar; a sala pequena cresce, vai para o meio e, no
  // tamanho da cidade, ganha a muralha e as portas: vira a cidade. A câmera afasta junto.
  function scVira(t) {
    const t0 = at(65), cresce = E.inOut(prog(t, t0 + 0.1, T.sala65 + 0.2)), vira = E.inOut(prog(t, T.sala65 - 0.2, T.sala65 + 0.5));
    let s = ceuDia(t, { raios: 0.4 + 0.4 * vira, rx: lerp(1180, 960, cresce), ry: -800, nuvens: false }) + cloud(-100 + t * 8, 180, 0.7);
    // a cidade de antes sai
    const sai = E.inOut(prog(t, t0, t0 + 0.6));
    if (sai < 1) s += OP(1 - sai, cidade(POS64.cx, POS64.base, POS64.L, t, { brilho: 0.8, portas: 1, grade: 0.4 }) + setasCidade(POS64.cx, POS64.base, POS64.L, t, [t0 - 5, t0 - 5, t0 - 5], { cor: '#FFD84A' }));
    const cx = lerp(POS64.sx, 960, cresce), base = lerp(POS64.sb, 840, cresce), L = lerp(POS64.sL, 640, cresce);
    s += OP(1 - vira, caixaOuro(cx, base, L, t, { brilho: 0.6 + 0.4 * cresce, medidas: 1 - cresce }));
    if (vira > 0.01) s += OP(vira, cidade(cx, base, L, t, { brilho: 1, portas: 1, grade: 0.5 }));
    const [sx, sy] = tremor(t, T.sala65 + 0.1, 5, 0.3);
    // a câmera começa onde o plano anterior terminou (900, 500, 0.98) e afasta junto com a sala que cresce
    return NJ(olhar(s, lerp(900, 960, cresce), lerp(500, 520, cresce), lerp(0.98, 0.92, cresce), sx, sy), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 66. "E ali não tem mais morte."
  // Gente de muitos povos em pé na luz da cidade, calma: ninguém se esconde, ninguém cai. A câmera passa devagar.
  function scSemMorte(t) {
    const t0 = at(66);
    let s = ruaOuro(t, { portas: true, vazio: 0.5 });
    s += multidao(t, { x0: -60, x1: 1980, y0: 700, y1: 820, fileiras: 2, n: 9, s0: 0.42, s1: 0.62, seed: 81, c: (i) => (i % 3 ? POVO(i + 3) : MULHER(i)), olhar: 0, bracos: 0 });
    s += `<g style="mix-blend-mode:screen"><rect x="-800" y="-900" width="3520" height="2900" fill="#FFF2C8" opacity="0.12"/></g>`;
    const z = 1.04 + 0.05 * E.inOut(prog(t, t0, at(67))), cx = lerp(900, 1020, prog(t, t0, at(67)));
    return NJ(olhar(s, cx, 520, z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 67. "Eles verão a sua face."
  // Três pessoas de costas, olhando para a luz do trono no fundo da rua; a luz bate nelas; a câmera empurra até a luz;
  // em "face" um clarão suave.
  function scFace(t) {
    const t0 = at(67), k = E.inOut(prog(t, t0, T1)), bate = pulso(t, T.face, 0.9);
    let s = ruaOuro(t, { portas: true, rio: 0 });
    s += luzTrono(960, 380, 0.7 + 0.2 * k + 0.2 * bate, t, falar(t, seg(67), fim(67)) * 0.3);
    [[700, 900, 0.62, POVO(2)], [960, 930, 0.7, MULHER(1)], [1240, 905, 0.64, POVO(7)]].forEach(([x, y, sc, c], i) => {
      const P = costas({ x, y, s: sc, c, t, noShadow: true, bob: resp(t, i) * 2, tilt: (i - 1) * -3, armL: { to: [-100, -150] }, armR: { to: [100, -150] } });
      s += P.tudo + `<g style="mix-blend-mode:screen">${brilho(x, y - 400 * sc, 220 * sc, 0.4 + 0.3 * bate, 'jzGlowW')}</g>`;
    });
    s += clarao(0.35 * bate, '#FFF8E0');
    const z = lerp(1.0, 1.35, k);
    return NJ(olhar(s, 960, lerp(560, 430, k), z), { vig: 0.75 });
  }

  const cenas = [
    { a: T0, b: at(57), f: scCartao, ref: null, cut: true },
    { a: at(57), b: at(58), f: scSemTemplo, ref: [[seg(57), 'Apocalipse 21:22']], cut: true },
    { a: at(58), b: at(59), f: scLembra, ref: [[seg(58), 'Apocalipse 21:16']], cut: true },
    { a: at(59), b: at(60), f: scSalomao, ref: [[seg(59), '1 Reis 6:20']], cut: true },
    { a: at(60), b: at(61), f: scNove, ref: null },
    { a: at(61), b: at(62), f: scLugar, ref: null, cut: true },
    { a: at(62), b: at(63), f: scSumo, ref: [[seg(62), 'Levítico 16:34']], cut: true },
    { a: at(63), b: at(64), f: scMoises, ref: [[seg(63), 'Êxodo 33:20']], cut: true },
    { a: at(64), b: at(65), f: scLadoALado, ref: [[seg(64), 'Apocalipse 21:16']], cut: true },
    { a: at(65), b: at(66), f: scVira, ref: null, cut: true },
    { a: at(66), b: at(67), f: scSemMorte, ref: [[seg(66), 'Apocalipse 21:4']], cut: true },
    { a: at(67), b: T1, f: scFace, ref: [[seg(67), 'Apocalipse 22:4']], cut: true },
  ];
  const som = [
    // 56. o cartão
    [T0 + 0.05, 'whoosh2', 0.35], [T0 + 0.3, 'marca', 0.55], [T0 + 0.3, 'tambor', 0.45],
    // 57. sem templo: a luz do trono
    [at(57) - 0.1, 'whoosh2', 0.3], [T.senhor - 0.2, 'ceu_abre', 0.4], [T.cordeiro, 'sino_grave', 0.35],
    // 58. as medidas
    [at(58) - 0.1, 'whoosh2', 0.4], [T.lembra, 'toque', 0.45], [T.lembra + 0.25, 'toque', 0.45], [T.lembra + 0.5, 'toque', 0.45],
    // 59-61. o templo e a sala
    [at(59), 'brisa', 0.25, T.sala - at(59)], [T.salomao + 0.3, 'riser', 0.3], [T.sala - 0.15, 'porta', 0.4], [T.sala, 'whoosh2', 0.35],
    [T.comp, 'toque', 0.42], [T.larg, 'toque', 0.42], [T.alt, 'toque', 0.42],
    [T.nove, 'marca', 0.4], [T.metros, 'marca', 0.4], [T.lado, 'marca', 0.45],
    [T.lugar, 'sino_grave', 0.35], [T.lugar, 'tocha', 0.2, at(63) - T.lugar],
    // 62. o sumo sacerdote
    ...[0, 1, 2, 3].map((i) => [at(62) + 0.2 + i * 0.42, 'passos_b', 0.28]), [T.entrava - 0.1, 'pano', 0.4], [T.ano - 0.05, 'pano', 0.35], [T.ano + 0.15, 'baque', 0.3],
    // 63. Moisés: o vento e a luz que passa
    [at(63) - 0.1, 'whoosh2', 0.3], [at(63), 'vento_a', 0.3, at(64) - at(63)], [T.ninguem - 0.3, 'riser', 0.35], [T.verme, 'ceu_abre', 0.45],
    // 64-65. a sala e a cidade
    [at(64) - 0.1, 'whoosh2', 0.35], [T.tres, 'toque', 0.42], [T.tres + 0.35, 'toque', 0.42], [pw(64, 'medidas'), 'toque', 0.42], [T.aquela64, 'tinido_a', 0.35],
    [at(65), 'riser', 0.4], [T.sala65 + 0.1, 'tambor', 0.5], [T.sala65 + 0.1, 'sino_grave', 0.4],
    // 66-67. a luz
    [at(66) - 0.1, 'ceu_abre', 0.3], [at(66), 'brisa', 0.22, T1 - at(66)], [T.face, 'sino_grave', 0.4], [T.face, 'tinido_a', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 9
// Bloco 9: quem entra, o convite e a resposta (parte 9 do roteiro, frases 68 a 75), de LIMITES[8] a LIMITES[9].
// A porta de pérola aberta, com a luz e ninguém nela ("Quem entra?"); o livro da vida com os nomes sendo escritos; a
// Bíblia aberta que folheia até o último capítulo; o viajante cansado que chega ao rio de cristal, ajoelha e bebe com as
// mãos; o boneco do gancho na nuvem, a nuvem que se desfaz; a rua de ouro com o rio, as árvores e o povo perto da luz;
// a luz do trono que fala; o rosto que chora e a luz que passa pelos olhos; o grupo em paz, um passo de câmera por
// palavra; a pessoa de hoje no sofá, de noite, com a foto de alguém; a luz da janela que chega até ela.
const BLOCO_9 = (() => {
  const T0 = LIMITES[8], T1 = LIMITES[9];
  const T = {
    entra: pw(68, 'entra'), aqueles: pw(68, 'aqueles'), nomes: pw(68, 'nomes'), escritos: pw(68, 'escritos'), livro: pw(68, 'livro'), cordeiro: pw(68, 'cordeiro'),
    convite: pw(69, 'convite'), ultimo: pw(69, 'último'), biblia: pw(69, 'bíblia'), quem69: pw(69, 'quem'), sede: pw(69, 'sede'), venha: pw(69, 'venha'),
    quem2: pwn(69, 'quem', 2), quiser: pw(69, 'quiser'), beba: pw(69, 'beba'), graca: pw(69, 'graça'), agua: pw(69, 'água'),
    ceu70: pw(70, 'céu'), nao71: pw(71, 'não'), nuvem71: pw(71, 'nuvem'),
    deus72: pw(72, 'deus'), morando: pw(72, 'morando'), povo: pw(72, 'povo'),
    voz: pw(73, 'voz'), prometeu: pw(73, 'prometeu'), ele: pw(73, 'ele'), enxugara: pw(73, 'enxugará'), olhos: pw(73, 'olhos'), lagrima73: pw(73, 'lágrima'),
    nao73: pw(73, 'não'), morte: pw(73, 'morte'), tristeza: pw(73, 'tristeza'), choro: pw(73, 'choro'), dor: pw(73, 'dor'),
    chorando: pw(74, 'chorando'), alguem: pw(74, 'alguém'), guarda: pw(74, 'guarda'), frase: pw(74, 'frase'),
    dia: pw(75, 'dia'), enxugar: pw(75, 'enxugar'), lagrima75: pw(75, 'lágrima'), proprio: pw(75, 'próprio'), deus75: pw(75, 'deus'),
  };
  const C68 = T.nomes - 0.15, C69 = T.quem69 - 0.12, C73 = T.ele - 0.1, C73b = T.nao73 - 0.1;

  // ---------------------------------------------------------------- peças deste bloco
  // A Bíblia de hoje, aberta (capa escura, páginas finas); o.vira (0 a 1): as folhas passando da direita para a esquerda
  // (n folhas); o.fim (0 a 1): as últimas linhas da página da direita acendem. Centro em (x, y); s = 1: ~900 × 560.
  function bibliaAberta(x, y, s, t, o = {}) {
    let g = `<path d="M -470 -250 Q -240 -290 0 -250 Q 240 -290 470 -250 L 470 260 Q 240 220 0 270 Q -240 220 -470 260 Z" fill="#3A2622" ${stk(8)}/>`;
    // as bordas das páginas (o miolo grosso, muitas páginas à esquerda: estamos no fim do livro)
    for (let i = 0; i < 4; i++) g += `<path d="M ${-452 + i * 5} ${-236 + i * 4} Q -230 ${-276 + i * 4} -6 ${-234 + i * 4} L -6 ${248 - i * 3} Q -230 ${208 - i * 3} ${-452 + i * 5} ${246 - i * 3} Z" fill="${i % 2 ? '#EDE3CC' : '#F7F0DE'}" stroke="#C9BBA0" stroke-width="2"/>`;
    g += `<path d="M 452 -236 Q 230 -276 6 -234 L 6 248 Q 230 208 452 246 Z" fill="#F7F0DE" ${stk(5)}/>`;
    g += `<path d="M -440 -222 Q -230 -262 -6 -222 L -6 236 Q -230 196 -440 234 Z" fill="#FBF6E8" ${stk(5)}/>`;
    // o texto em duas colunas por página (só traços)
    const linhas = (x0, n, k0) => { let l = ''; for (let i = 0; i < n; i++) { const yy = -180 + i * 26, w = 150 + ((i * 37 + k0) % 40); l += `<line x1="${x0}" y1="${yy}" x2="${x0 + w}" y2="${yy}" stroke="#8A8072" stroke-width="5" stroke-linecap="round"/>`; } return l; };
    g += linhas(-410, 15, 3) + linhas(-215, 15, 11) + linhas(40, 15, 7) + linhas(235, 11, 19);
    const fm = o.fim || 0;
    if (fm > 0.01) {
      g += `<rect x="226" y="${-180 + 11 * 26 - 16}" width="200" height="${4 * 26 + 8}" rx="10" fill="#FFE9A0" opacity="${r3(0.85 * fm)}"/>`;
      for (let i = 11; i < 15; i++) { const yy = -180 + i * 26, w = 150 + ((i * 37 + 19) % 40); g += `<line x1="235" y1="${yy}" x2="${f1(235 + w * clamp(fm * 4 - (i - 11)))}" y2="${yy}" stroke="#5A3A1A" stroke-width="6" stroke-linecap="round"/>`; }
      g += `<circle cx="330" cy="${-180 + 13 * 26}" r="260" fill="url(#jzGlowW)" opacity="${r3(0.55 * fm)}"/>`;
    }
    g += `<line x1="0" y1="-246" x2="0" y2="262" stroke="${OL}" stroke-width="6"/>`;
    // as folhas que passam: cada uma gira em volta da lombada (escala x de 1 a -1)
    const n = o.n || 6, v = o.vira ?? 1;
    for (let i = 0; i < n; i++) {
      const k = clamp(v * n - i);
      if (k <= 0 || k >= 1) continue;
      const sx = Math.cos(PI * E.inOut(k)), lado = sx >= 0 ? '#F7F0DE' : '#EFE6D0';
      g += `<g transform="scale(${r3(sx)} 1)"><path d="M 6 -234 Q 230 -276 452 -236 L 452 246 Q 230 208 6 248 Z" fill="${lado}" ${stk(4)}/>${sx > 0 ? linhas(40, 15, 7 + i) : ''}</g>`;
    }
    return G(x, y, s, g);
  }
  // O viajante cansado (Ap 22:17): roupa de estrada, manto gasto, a bolsa de couro.
  const VIAJANTE = { ...POVO(4), robe: '#8A7A62', cloak: '#6A5A44', sash: '#5A4632', shoe: '#4A3222' };
  // O rio da água da vida (Ap 22:1-2), visto de lado: a margem de ouro do outro lado, o rio de cristal na frente correndo
  // da luz do trono (à direita) para a esquerda, e a árvore da vida na margem. A margem acaba em y 720; o rio vai de
  // 720 para baixo (a água aparece inteira acima da legenda).
  function margemRio(t) {
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`;
    s += luzTrono(1900, 260, 0.55, t, 0);
    s += `<path d="M -800 480 C -200 460 600 480 1200 468 C 1700 460 2200 472 2720 466 L 2720 720 L -800 720 Z" fill="#EBC86A" ${stk(6)}/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M ${-300 + i * 340} ${560 + (i % 3) * 40} q 60 -8 120 0" fill="none" stroke="#F8E3A0" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`;
    s += arvoreVida(1430, 615, 0.62, t, { seed: 3, folhas: 0.5, frutos: 1 });
    // o rio, claro como cristal, com o brilho correndo para a esquerda
    s += `<defs><linearGradient id="nj9Rio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8DEF8"/><stop offset="0.35" stop-color="#6CBDEB"/><stop offset="1" stop-color="#3E8FCC"/></linearGradient></defs>`;
    s += `<path d="M -800 720 L 2720 720 L 2720 1500 L -800 1500 Z" fill="url(#nj9Rio)"/><line x1="-800" y1="720" x2="2720" y2="720" ${stk(6)}/>`;
    for (let i = 0; i < 18; i++) { const k = ((i / 18) + t * 0.12) % 1, x = 2300 - k * 3000, y = 745 + (i % 6) * 24; s += `<path d="M ${f1(x)} ${f1(y)} q 40 -9 80 0 t 80 0" fill="none" stroke="#FFFFFF" stroke-width="${f1(3 + (i % 3) * 2)}" opacity="${r3(0.7 * Math.sin(PI * k))}"/>`; }
    s += `<g style="mix-blend-mode:screen"><rect x="-800" y="720" width="3520" height="18" fill="#FFFFFF" opacity="0.35"/></g>`;
    return s;
  }
  // A foto de alguém num porta-retratos (a pessoa de hoje chora por alguém): moldura de madeira, um retrato simples de
  // busto. Centro em (x, y); s = 1: 150 × 186.
  function retrato(x, y, s, rot = 0) {
    const g = `<rect x="-75" y="-93" width="150" height="186" rx="8" fill="#8A5A36" ${stk(6)}/><rect x="-58" y="-76" width="116" height="152" fill="#DCE6EE"/>` +
      `<path d="M -46 76 C -44 30 -20 16 0 16 C 20 16 44 30 46 76 Z" fill="#7A5A8A" ${stk(4)}/><circle cx="0" cy="-18" r="30" fill="#C99A72" ${stk(4)}/>` +
      `<path d="M -32 -24 C -34 -56 34 -56 32 -24 C 22 -38 -22 -38 -32 -24 Z" fill="#B8B0A6" ${stk(3.5)}/><path d="M -10 -6 q 10 6 20 0" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<circle cx="-10" cy="-20" r="3.5" fill="${OL}"/><circle cx="10" cy="-20" r="3.5" fill="${OL}"/>`;
    return G(x, y, s, g, rot);
  }
  const maoLuva = (x, y, s, c) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(26 * s)}" ry="${f1(22 * s)}" fill="${c.skin}" ${stk(5 * s)}/>`;

  // ---------------------------------------------------------------- 68. "Quem entra? Aqueles cujos..."
  // A porta de pérola aberta, com a luz da cidade passando e ninguém nela; a câmera vai até a passagem; empurrão em "entra".
  function scQuem(t) {
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njCeuDia)"/>`;
    s += portaPerola(960, 880, 1.12, t, { luz: 1 });
    s += `<rect x="-800" y="880" width="3520" height="700" fill="url(#njRua)"/><line x1="-800" y1="880" x2="2720" y2="880" ${stk(6)}/>`;
    s += `<g style="mix-blend-mode:screen"><path d="M ${960 - 230} 880 L ${960 + 230} 880 L 1500 1500 L 420 1500 Z" fill="#FFF4C8" opacity="0.4"/></g>`;
    const z = lerp(1.0, 1.22, E.inOut(prog(t, T0, C68))) + empurra(t, T.entra, 0.05);
    return NJ(olhar(s, 960, lerp(560, 520, prog(t, T0, C68)), z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 68. "...nomes estão escritos no livro da vida do Cordeiro."
  // O livro da vida sobe para o meio e abre na luz; os nomes vão sendo escritos de "nomes" até "Cordeiro".
  function scLivro(t) {
    const sobe = E.out(prog(t, C68, C68 + 0.4)), k = prog(t, T.nomes, T.cordeiro + 0.4);
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/><circle cx="960" cy="470" r="1000" fill="url(#njLuz)" opacity="0.8"/>`;
    s += raiosLuz(t, 960, -200, 0.5, 1.6, 11, 1500);
    s += OP(clamp(sobe * 3), livroVida(960, lerp(600, 480, sobe), lerp(0.88, 1.0, sobe), t, k));
    const z = 1.02 + 0.1 * E.inOut(prog(t, C68, at(69)));
    return NJ(olhar(s, 960, 500, z), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 69. "E o convite está no último capítulo da Bíblia:"
  // A Bíblia aberta folheia até o fim; em "último" as folhas param e as últimas linhas acendem; a câmera vai até elas.
  function scConvite(t) {
    const t0 = at(69), vira = E.out(prog(t, t0 + 0.1, T.ultimo + 0.1)), fm = prog(t, T.ultimo + 0.1, T.biblia + 0.4);
    let s = rect(-800, -900, 3520, 2900, '#5A4636') + brilho(960, 460, 900, 0.45, 'jzGlowW');
    s += `<ellipse cx="960" cy="${f1(470 + 300)}" rx="560" ry="50" fill="#000" opacity="0.25"/>`;
    s += bibliaAberta(960, 470, 1.0, t, { vira, n: 7, fim: fm });
    const p = E.inOut(prog(t, T.ultimo - 0.1, C69));
    return O_(olhar(s, lerp(960, 1230, p), lerp(480, 580, p), lerp(1.0, 1.5, p)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 69. "Quem tiver sede, venha; e quem quiser, beba de graça da água da vida."
  // O viajante cansado chega ao rio em "Quem tiver sede"; para na margem em "venha"; ajoelha em "quem quiser"; em "beba"
  // pega a água com as duas mãos e bebe; em "água da vida" o rosto se abre e a luz chega nele. A câmera vai do plano
  // aberto até o rosto.
  function scRio(t) {
    const anda = prog(t, C69, T.venha + 0.35), ajoelha = E.inOut(prog(t, T.quem2 - 0.15, T.quiser + 0.25));
    const pega = E.inOut(prog(t, T.beba - 0.35, T.beba)), bebe = E.inOut(prog(t, T.beba + 0.05, T.graca + 0.1)), vida = E.out(prog(t, T.agua - 0.1, T.agua + 0.6));
    let s = margemRio(t);
    const x = lerp(260, 820, E.out(anda)), andando = anda > 0 && anda < 0.97;
    const face = { faceDy: 12, look: L2([0.5, 0.6], [0.1, -0.5], vida), lid: lerp(0.2, 0, vida), blink: vida > 0.5 ? piscar(t, 3) : 0, brow: vida > 0.5 ? [[-0.1, 0], [-0.1, 0]] : [[-0.8, 0], [-0.8, 0]], curve: lerp(-0.3, 0.45, vida), mw: 18 };
    // os braços: soltos e cansados → descem até a água → sobem com a água em concha até a boca
    const solto = [[-80, -130], [80, -130]], agua_ = [[-36, -88], [36, -88]], boca = [[-20, -356], [20, -356]];
    const desce = E.inOut(prog(t, T.agua - 0.35, T.agua + 0.15)), fim_ = [[-64, -196], [64, -196]];
    const pos = (i) => (pega < 1 ? L2(solto[i], agua_[i], pega) : desce > 0 ? L2(boca[i], fim_[i], desce) : L2(agua_[i], boca[i], bebe));
    const concha = pega > 0.6 && bebe < 0.95 ? (hx, hy) => `<ellipse cx="${f1(hx - 18)}" cy="${f1(hy - 12)}" rx="30" ry="12" fill="#BFE6FF" ${stk(4)}/><ellipse cx="${f1(hx - 26)}" cy="${f1(hy - 15)}" rx="10" ry="4" fill="#FFFFFF"/>` : null;
    const o = { x, y: 687, s: 0.82, c: VIAJANTE, t, noShadow: true, lean: lerp(7, 0, vida), tilt: lerp(6, -4, vida), bob: resp(t) * 2, face,
      armL: { to: pos(0), hand: 'mitt', front: true }, armR: { to: pos(1), hand: 'mitt', front: true, prop: concha } };
    if (ajoelha <= 0) s += fig({ ...o, walk: andando ? (t - C69) * 7.5 : null }).tudo;
    else s += sentado({ ...o, k: ajoelha }).tudo;
    // a água que sobe da concha quando ele bebe (pingos)
    const base = 687 + 140 * 0.82 * ajoelha;
    if (bebe > 0.2 && bebe < 1) for (let i = 0; i < 3; i++) { const ph = ((t * 1.6 + i / 3) % 1); s += `<circle cx="${f1(x + (i - 1) * 14)}" cy="${f1(base - 285 + ph * 130)}" r="6" fill="#BFE6FF" ${stk(2.5)} opacity="${r3(1 - ph)}"/>`; }
    if (vida > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(x, base - 330, 320, 0.45 * vida, 'jzGlowW')}</g>`;
    const [cx, cy, z] = cmv(t, T.beba - 0.4, at(70), [900, 520, 1.0], [x + 10, 500, 1.42]);
    return NJ(olhar(s, cx, cy, z + 0.02 * prog(t, C69, T.beba)), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 70-71. "Então, como vai ser o céu? Não é ficar sentado numa nuvem."
  // A volta ao gancho: o mesmo boneco na mesma nuvem, com a harpa. Em "céu" ele olha para cima, pensando; em "Não" a
  // nuvem começa a se desfazer e ele some junto, até "nuvem"; a câmera sobe para a luz que fica no lugar.
  function scNuvem(t) {
    const d = E.inOut(prog(t, T.nao71, fim(71) + 0.1)), sobe = E.inOut(prog(t, T.nuvem71 - 0.2, at(72)));
    let s = ceuDia(t, { raios: 0.35 + 0.6 * sobe, rx: 1200, ry: -500 });
    const by = 690 + Math.sin(t * 1.1) * 8;
    s += nuvemG(960, by + 70, 0.86, t, { desfaz: d, seed: 4 });
    if (d < 0.98) {
      const pensa = E.inOut(prog(t, T.ceu70 - 0.3, T.ceu70 + 0.3));
      const B = sentado({ x: 880, y: by + 20, s: 0.7, c: HOJE, t, k: 1, bob: Math.sin(t * 2.2) * 3, tilt: -4 * pensa,
        face: { look: L2([0.5, -0.3], [0.3, -0.85], pensa), curve: lerp(0.4, 0, pensa), blink: piscar(t, 2), brow: pensa > 0.5 ? [[0.3, 0.4], [-0.1, 0.25]] : null },
        armR: { to: L2([190, -190], [150, -170], pensa), hand: 'mitt', front: true }, armL: { to: L2([-118, -150], [-30, -300], pensa), hand: 'mitt', front: true } });
      s += OP(1 - d, harpa(1150, by + 26, 0.7, 8) + B.tudo);
    }
    s += `<circle cx="1200" cy="-260" r="${f1(700 + 300 * sobe)}" fill="url(#njLuz)" opacity="${r3(0.6 * sobe)}"/>`;
    const z = lerp(1.06, 1.14, E.inOut(prog(t, at(70), T.nao71))) + empurra(t, T.nao71, 0.04), cy = lerp(600, 380, sobe);
    return NJ(olhar(s, 960, cy, z + 0.02 * Math.sin(t * 0.7)), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 72. "É Deus morando com o seu povo."
  // A rua de ouro com o rio e as árvores; a luz do trono no fundo; gente dos dois lados do rio, perto da luz, calma. A
  // câmera começa na luz e afasta até mostrar o povo; em "povo" a luz pulsa.
  function scMorando(t) {
    const t0 = at(72), bate = pulso(t, T.povo, 0.8);
    let s = ruaOuro(t, { portas: true, rio: 1 });
    s += luzTrono(960, 400, 0.55 + 0.1 * bate, t, falar(t, seg(72), fim(72)) * 0.2);
    s += multidao(t, { x0: -80, x1: 700, y0: 690, y1: 800, fileiras: 2, n: 5, s0: 0.42, s1: 0.6, seed: 72, c: (i) => (i % 2 ? POVO(i + 1) : MULHER(i + 2)), olhar: 0.6 });
    s += multidao(t, { x0: 1230, x1: 2000, y0: 690, y1: 800, fileiras: 2, n: 5, s0: 0.42, s1: 0.6, seed: 73, c: (i) => (i % 2 ? MULHER(i) : POVO(i + 5)), olhar: -0.6 });
    const [cx, cy, z] = cmv(t, t0, at(73) + 0.2, [960, 430, 1.5], [960, 520, 1.0], E.out);
    return NJ(olhar(s, cx, cy, z), { vig: 0.75 });
  }

  // ---------------------------------------------------------------- 73. "E a voz do trono prometeu:"
  // Só a luz do trono, grande, pulsando com a voz; a câmera empurra devagar.
  function scVoz(t) {
    const t0 = at(73), fala = falar(t, seg(73), C73) * 0.9, an = prog(t, T.voz, T.voz + 0.9);
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`;
    s += luzTrono(960, 440, 0.95, t, fala);
    if (an > 0 && an < 1) s += `<circle cx="960" cy="440" r="${f1(220 + 520 * an)}" fill="none" stroke="#FFF4C8" stroke-width="${f1(16 * (1 - an))}" opacity="${r3(0.8 * (1 - an))}"/>`;
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C73)));
    return NJ(olhar(s, 960, 470, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 73. "Ele enxugará dos seus olhos toda lágrima."
  // O rosto de perto, chorando; em "enxugará" uma luz passa pelos olhos, da direita para a esquerda, e as lágrimas param
  // até "lágrima"; o rosto se acalma e olha para a luz. A câmera empurra até os olhos.
  const ROSTO = { ...MULHER(1), hairType: 'jez', hair: '#2A1D16' };   // o cabelo à mostra: a testa e as sobrancelhas aparecem
  function rosto(t, calma, x = 960, y = 1330, s = 2.25) {
    const o = { x, y, s, c: ROSTO, t, noShadow: true, bob: resp(t) * 3, tilt: lerp(-5, 2, calma),
      face: { look: L2([0.05, 0.45], [0.35, -0.45], calma), lid: lerp(0.15, 0, calma), blink: calma > 0.6 ? piscar(t, 2.6) : 0, brow: calma > 0.5 ? [[-0.1, 0.35], [-0.1, 0.35]] : [[-1.0, 0.8], [-1.0, 0.8]], curve: lerp(-0.55, 0.35, calma), mw: 20 },
      armL: { to: [-110, -150] }, armR: { to: [110, -150] } };
    return { o, svg: fig(o).tudo };
  }
  function scLagrima(t) {
    const passa = E.inOut(prog(t, T.enxugara - 0.1, T.lagrima73 + 0.1)), calma = E.inOut(prog(t, T.olhos, T.lagrima73 + 0.5));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/><circle cx="1500" cy="200" r="900" fill="url(#njLuz)" opacity="${r3(0.45 + 0.4 * calma)}"/>`;
    s += raiosLuz(t, 1600, -200, 0.3 + 0.4 * calma, 1.2, 8, 1500);
    const R = rosto(t, calma);
    s += R.svg + lagrima(R.o, t, 1 - E.inOut(prog(t, T.enxugara + 0.1, T.lagrima73 + 0.2)));
    // a luz que passa pelos olhos (não é mão nem figura: só a luz)
    const yo = 1330 - 398 * 2.25 + 20;
    if (passa > 0.01 && passa < 0.99) { const lx = lerp(1450, 470, passa), lo = Math.sin(PI * passa); s += `<ellipse cx="${f1(lx)}" cy="${f1(yo)}" rx="330" ry="150" fill="url(#jzGlowW)" opacity="${r3(0.9 * lo)}"/><g style="mix-blend-mode:screen"><ellipse cx="${f1(lx)}" cy="${f1(yo)}" rx="170" ry="80" fill="url(#jzGlowW)" opacity="${r3(lo)}"/></g>`; }
    if (calma > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(1100, yo - 60, 520, 0.3 * calma, 'jzGlowW')}</g>`;
    const z = lerp(1.0, 1.18, E.inOut(prog(t, C73, C73b)));
    return NJ(olhar(s, 960, lerp(480, 440, prog(t, C73, C73b)), z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 73. "Não haverá mais morte, nem tristeza, nem choro, nem dor."
  // A mesma mulher, calma, com outras pessoas em volta, na luz da cidade; a câmera abre um passo em cada palavra
  // ("morte", "tristeza", "choro", "dor") até mostrar o grupo inteiro.
  function scSemDor(t) {
    const passos = [T.morte, T.tristeza, T.choro, T.dor];
    let k = 0; passos.forEach((tp) => (k += EZ.snap(prog(t, tp - 0.05, tp + 0.25))));
    let s = ruaOuro(t, { portas: true, vazio: 0.4 });
    s += luzTrono(960, 330, 0.45, t, 0);
    const gente = [[560, 980, 0.95, POVO(3), 0.5], [1360, 985, 0.95, MULHER(2), -0.4], [760, 1010, 1.05, POVO(8), 0.4], [1160, 1015, 1.05, POVO(6), -0.3]];
    gente.forEach(([x, y, sc, c, lk], i) => { s += fig({ x, y, s: sc, c, t, noShadow: true, bob: resp(t, i) * 2, face: { look: [lk, -0.3], blink: piscar(t, 2 + i), curve: 0.35 }, armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo; });
    const R = rosto(t, 1, 960, 1060, 1.25);
    s += R.svg + `<g style="mix-blend-mode:screen">${brilho(960, 1060 - 398 * 1.25, 420, 0.35, 'jzGlowW')}</g>`;
    const z = lerp(1.75, 1.0, k / 4), cy = lerp(560, 520, k / 4);
    return NJ(olhar(s, 960, lerp(1060 - 398 * 1.25 + 40, cy, k / 4), z + 0.015 * Math.sin(t * 0.9)), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 74-75. a pessoa de hoje, no sofá, de noite
  // "Se hoje você está chorando por alguém, guarda essa frase." Sentada no sofá, segurando a foto de alguém, chorando;
  // em "guarda" aperta a foto contra o peito e fecha os olhos.
  // "Um dia, quem vai enxugar essa lágrima é o próprio Deus." A luz entra pela janela e chega até ela; em "enxugar" as
  // lágrimas param; ela levanta os olhos para a luz; em "Deus" a luz chega ao máximo (Deus não aparece: só a luz).
  function sofa(t, o2) {
    const { aperta, luz, chora } = o2;
    let s = salaHoje(t, { noite: 1 - 0.45 * luz });
    // a luz que entra pela janela (1280-1700, 160-580) e chega até o sofá
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen"><path d="M 1280 160 L 1700 160 L 1240 1300 L 520 1300 Z" fill="#FFE2A8" opacity="${r3(0.3 * luz)}"/></g>`;
    const o = { x: 1000, y: 700, s: 1.0, c: HOJE, t, k: 1, bob: resp(t) * 2 + 3 * chora * Math.sin(t * 6), tilt: lerp(10, 2, Math.max(aperta * 0.4, luz)),
      face: { look: luz > 0.4 ? L2([0, 0.85], [0.6, -0.45], E.inOut(prog(luz, 0.4, 1))) : [0, 0.85], lid: lerp(0.3, 0, luz), blink: aperta > 0.5 && luz < 0.4 ? 1 : (luz > 0.6 ? piscar(t, 3) : 0), brow: [[-0.7 + 0.6 * luz, 0.6 - 0.3 * luz], [-0.7 + 0.6 * luz, 0.6 - 0.3 * luz]], curve: lerp(-0.45, 0.25, luz), mw: 18 },
      armL: { to: L2([-60, -200], [-48, -262], aperta), hand: 'mitt', front: true }, armR: { to: L2([60, -200], [48, -262], aperta), hand: 'mitt', front: true } };
    s += sentado(o).tudo;
    // a foto entre as mãos (o retrato virado para a câmera, inclinado para ela)
    const fy = 700 + 140 + lerp(-212, -262, aperta), fx = 1000;
    s += retrato(fx, fy, lerp(0.95, 0.85, aperta), lerp(-6, 4, aperta)) + maoLuva(fx - lerp(60, 48, aperta), fy + 10, 1, HOJE) + maoLuva(fx + lerp(60, 48, aperta), fy + 10, 1, HOJE);
    s += lagrima({ ...o, y: o.y + 140 * o.s * o.k }, t, chora);
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(1080, 460, 520, 0.4 * luz, 'jzGlowW')}</g>`;
    return s;
  }
  function scChorando(t) {
    const t0 = at(74), aperta = E.inOut(prog(t, T.guarda - 0.15, T.guarda + 0.45));
    const s = sofa(t, { aperta, luz: 0, chora: 1 });
    const [cx, cy, z] = cmv(t, t0, at(75), [1000, 560, 1.08], [1000, 500, 1.28]);
    return O_(olhar(s, cx, cy, z), { vig: 1.5 });
  }
  function scLuz(t) {
    const t0 = at(75), luz = E.inOut(prog(t, t0, T.proprio)) * 0.8 + 0.2 * E.out(prog(t, T.deus75 - 0.1, T.deus75 + 0.5));
    const chora = 1 - E.inOut(prog(t, T.enxugar, T.lagrima75 + 0.3));
    const s = sofa(t, { aperta: 1, luz, chora });
    const [cx, cy, z] = cmv(t, t0, T1, [1000, 500, 1.28], [1030, 470, 1.42]);
    return O_(olhar(s, cx, cy, z) + clarao(0.1 * pulso(t, T.deus75, 0.9), '#FFF2D0'), { vig: 1.5 - 0.5 * luz });
  }

  const cenas = [
    { a: T0, b: C68, f: scQuem, ref: [[seg(68), 'Apocalipse 21:27']], cut: true },
    { a: C68, b: at(69), f: scLivro, ref: null, cut: true },
    { a: at(69), b: C69, f: scConvite, ref: null, cut: true },
    { a: C69, b: at(70), f: scRio, ref: [[T.quem69, 'Apocalipse 22:17']], cut: true },
    { a: at(70), b: at(72), f: scNuvem, ref: null, cut: true },
    { a: at(72), b: at(73), f: scMorando, ref: [[seg(72), 'Apocalipse 21:3']], cut: true },
    { a: at(73), b: C73, f: scVoz, ref: [[seg(73), 'Apocalipse 21:3-4']], cut: true },
    { a: C73, b: C73b, f: scLagrima, ref: null, cut: true },
    { a: C73b, b: at(74), f: scSemDor, ref: null, cut: true },
    { a: at(74), b: at(75), f: scChorando, ref: null, cut: true },
    { a: at(75), b: T1, f: scLuz, ref: null, cut: true },
  ];
  const som = [
    // 68. a porta e o livro
    [T0 + 0.05, 'whoosh2', 0.3], [T0 + 0.1, 'brisa', 0.25, C68 - T0], [T.entra, 'toque', 0.35],
    [C68, 'whoosh2', 0.3], [C68 + 0.2, 'pergaminho', 0.4], [T.nomes - 0.1, 'escrita', 0.35, T.cordeiro + 0.4 - T.nomes], [T.cordeiro, 'sino_grave', 0.3],
    // 69. a Bíblia e o rio
    [at(69), 'pergaminho', 0.45], [at(69) + 0.4, 'pergaminho', 0.35], [T.ultimo + 0.1, 'toque', 0.4],
    [C69, 'agua', 0.35, at(70) - C69], ...[0, 1, 2, 3].map((i) => [C69 + 0.15 + i * 0.4, 'passos_terra', 0.28]), [T.quiser, 'pano', 0.35],
    [T.beba - 0.3, 'agua', 0.45], [T.beba + 0.25, 'gole', 0.5], [T.agua, 'ceu_abre', 0.3],
    // 70-71. a nuvem do gancho, que some
    [at(70) - 0.1, 'whoosh2', 0.3], [at(70), 'vento_a', 0.2, at(72) - at(70)], [T.nao71, 'sugada', 0.35], [T.nuvem71, 'ceu_abre', 0.4],
    // 72. Deus morando com o povo
    [at(72) - 0.1, 'whoosh2', 0.3], [at(72), 'multidao', 0.15, at(73) - at(72)], [T.povo, 'sino_grave', 0.35],
    // 73. a voz, a lágrima, a lista
    [at(73), 'riser', 0.3], [T.voz, 'sino_grave', 0.4], [T.enxugara, 'brisa', 0.35], [T.lagrima73, 'coracao', 0.35],
    [T.morte, 'toque', 0.32], [T.tristeza, 'toque', 0.32], [T.choro, 'toque', 0.32], [T.dor, 'toque', 0.38],
    // 74-75. o sofá, a foto, a luz
    [at(74) - 0.1, 'whoosh2', 0.25], [at(74), 'brisa', 0.15, at(75) - at(74)], [T.guarda - 0.1, 'pano', 0.4], [T.guarda + 0.2, 'coracao', 0.3],
    [at(75), 'brisa', 0.25, T1 - at(75)], [T.enxugar, 'ceu_abre', 0.3], [T.deus75, 'sino_grave', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 10
// Bloco 10: o envio e o app (parte 10 do roteiro, frases 76 a 78), de LIMITES[9] a LIMITES[10] (a tela final vem
// depois, no montar.cjs).
// A pessoa de hoje, no sofá, ainda na luz da janela, deixa a foto de lado e pega o celular; o celular de perto, numa
// conversa: a mensagem com a cidade sobe em "manda" e os dois tiques ficam azuis em "ouvir" (sem teclado e sem dedo); o
// app no celular, que vai para o lado: o selo da App Store em "iPhone" e o da Google Play em "Android", com as linhas de
// marca; o símbolo de link, que desce um pouco em "descrição".
const BLOCO_10 = (() => {
  const T0 = LIMITES[9], T1 = LIMITES[10];
  const T = {
    promessa: pw(76, 'promessa'), voce: pw(76, 'você'), manda: pw(76, 'manda'), alguem: pw(76, 'alguém'), ouvir: pw(76, 'ouvir'),
    pregaai: pw(77, 'pregaai'), iphone: pw(77, 'iphone'), android: pw(77, 'android'),
    link: pw(78, 'link'), descricao: pw(78, 'descrição'),
  };
  const C76 = T.manda - 0.15;

  // ---------------------------------------------------------------- peças deste bloco
  // a foto de alguém num porta-retratos (a mesma do bloco 9), centro em (x, y); s = 1: 150 × 186
  function retrato(x, y, s, rot = 0) {
    const g = `<rect x="-75" y="-93" width="150" height="186" rx="8" fill="#8A5A36" ${stk(6)}/><rect x="-58" y="-76" width="116" height="152" fill="#DCE6EE"/>` +
      `<path d="M -46 76 C -44 30 -20 16 0 16 C 20 16 44 30 46 76 Z" fill="#7A5A8A" ${stk(4)}/><circle cx="0" cy="-18" r="30" fill="#C99A72" ${stk(4)}/>` +
      `<path d="M -32 -24 C -34 -56 34 -56 32 -24 C 22 -38 -22 -38 -32 -24 Z" fill="#B8B0A6" ${stk(3.5)}/><path d="M -10 -6 q 10 6 20 0" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<circle cx="-10" cy="-20" r="3.5" fill="${OL}"/><circle cx="10" cy="-20" r="3.5" fill="${OL}"/>`;
    return G(x, y, s, g, rot);
  }
  // A tela de uma conversa (coordenadas da tela do celular: -64 a 64 por -128 a 128): o cabeçalho com o contato, uma
  // mensagem antiga dele, a barra de baixo com o botão de enviar. A mensagem nova (a cidade de ouro, com duas linhas)
  // sobe em tm; os dois tiques aparecem em tm + 0,5 e ficam azuis em ta. Sem teclado e sem dedo.
  function telaConversa(t, tm, ta) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#EFE9DF"/>`;
    g += `<rect x="-64" y="-128" width="128" height="34" fill="#FFFFFF"/><line x1="-64" y1="-94" x2="64" y2="-94" stroke="#D9D3C8" stroke-width="2"/>`;
    g += `<circle cx="-42" cy="-111" r="11" fill="#C99A72" stroke="#FFFFFF" stroke-width="2"/><rect x="-24" y="-116" width="52" height="8" rx="4" fill="#8A8278"/>`;
    // a mensagem antiga do contato (à esquerda)
    g += `<rect x="-56" y="-82" width="80" height="30" rx="9" fill="#FFFFFF" stroke="#E2DCD0" stroke-width="1.5"/><rect x="-48" y="-74" width="58" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-48" y="-64" width="38" height="5" rx="2.5" fill="#D0C9BD"/>`;
    // a barra de baixo, com o botão de enviar que pulsa quando a mensagem sai
    const bt = pulso(t, tm - 0.05, 0.35);
    g += `<rect x="-58" y="100" width="92" height="20" rx="10" fill="#FFFFFF" stroke="#E2DCD0" stroke-width="1.5"/><circle cx="48" cy="110" r="${f1(11 * (1 + 0.25 * bt))}" fill="${C.b500}"/><path d="M 43 104 L 55 110 L 43 116 L 45 110 Z" fill="#FFFFFF"/>`;
    // a mensagem nova (à direita): sobe da barra até o lugar
    const k = E.out(prog(t, tm, tm + 0.4));
    if (k > 0) {
      // a área das mensagens (entre o cabeçalho e a barra): a mensagem nova sobe dentro dela, sem passar por cima da barra
      const y0 = lerp(70, -40, k);
      g += `<clipPath id="nj10Msgs"><rect x="-64" y="-93" width="128" height="190"/></clipPath><g clip-path="url(#nj10Msgs)"><g opacity="${r3(clamp(k * 2.5))}" transform="translate(0 ${f1(y0 + 40)})">`;
      g += `<rect x="-38" y="-44" width="96" height="94" rx="10" fill="#DCEBFF" stroke="#C4D8F2" stroke-width="1.5"/>`;
      // a miniatura: a cidade de ouro (o cubo) no céu
      g += `<rect x="-32" y="-38" width="84" height="48" rx="6" fill="#BFE0F8"/><circle cx="10" cy="-28" r="20" fill="#FFF4C8" opacity="0.8"/>`;
      g += `<path d="M -4 2 L -4 -20 L 22 -20 L 22 2 Z" fill="#F2C860" stroke="${OL}" stroke-width="1.5"/><path d="M 22 2 L 30 -3 L 30 -25 L 22 -20 Z" fill="#B07A2C" stroke="${OL}" stroke-width="1.5"/><path d="M -4 -20 L 4 -25 L 30 -25 L 22 -20 Z" fill="#FFF0B8" stroke="${OL}" stroke-width="1.5"/>`;
      g += `<rect x="-30" y="16" width="70" height="6" rx="3" fill="#6A7A8E"/><rect x="-30" y="27" width="48" height="5" rx="2.5" fill="#9AA8B8"/>`;
      // os dois tiques: cinza quando chega, azul quando lida
      const tq = prog(t, tm + 0.5, tm + 0.7), azul = prog(t, ta - 0.05, ta + 0.2);
      if (tq > 0) g += `<path d="M 30 42 l 4 4 l 8 -9 M 37 42 l 4 4 l 8 -9" fill="none" stroke="${mix('#9AA0A8', C.b500, azul)}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(tq)}"/>`;
      g += `</g></g>`;
    }
    return g;
  }
  // Os dois selos das lojas, cada um na sua palavra (App Store em ta, Google Play em tg), com as linhas de marca; o mesmo
  // desenho do selosNoVideo do comum (mesma altura visível: o PNG da Google tem margem, 1,307 vezes a altura).
  function selosPorPalavra(t, ta, tg, x, y, h) {
    if (t < ta - 0.05) return '';
    const sc = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:scale(${f1(p * 100) / 100})`;
    const bd = pop(t, ta, 0.45), gp = pop(t, tg, 0.45), lg = E.out(prog(t, ta + 0.5, ta + 0.9));
    return `<div style="position:absolute;left:${f1(x - 600)}px;width:1200px;top:${f1(y - h * 0.65)}px;text-align:center">` +
      `<div style="display:flex;align-items:center;justify-content:center;gap:26px"><img src="assets/app-store-badge.svg" style="height:${h}px;width:auto;${sc(bd)}">` +
      `<img src="assets/google-play-badge.png" style="height:${f1(h * 1.307)}px;width:auto;${sc(gp)}"></div>` +
      `<div style="margin-top:14px;font:500 19px/1.35 Geist;color:#F4EEE2;text-shadow:0 1px 3px #000;opacity:${r3(lg)}">Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play, o logotipo do Google Play e Android são marcas da Google LLC.</div></div>`;
  }
  const fundoTela = () => rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');

  // ---------------------------------------------------------------- 76. "Se essa promessa falou com você,"
  // A mesma sala, ainda com a luz da janela: a foto fica no sofá, ao lado; a pessoa pega o celular e olha para ele, calma.
  function scPega(t) {
    const pega = E.inOut(prog(t, T0 + 0.1, T.voce));
    let s = salaHoje(t, { noite: 0.55 }) + `<g style="mix-blend-mode:screen"><path d="M 1280 160 L 1700 160 L 1240 1300 L 520 1300 Z" fill="#FFE2A8" opacity="0.3"/></g>`;
    s += retrato(1250, 712, 0.62, -12);
    const mao = L2([70, -180], [40, -232], pega);
    s += sentado({ x: 1000, y: 700, s: 1.0, c: HOJE, t, k: 1, bob: resp(t) * 2, tilt: lerp(2, 6, pega),
      face: { look: L2([0.6, -0.45], [0.2, 0.8], pega), blink: piscar(t, 2.4), brow: [[-0.15, 0.25], [-0.15, 0.25]], curve: 0.25, mw: 18 },
      armR: { to: mao, hand: 'mitt', front: true, prop: pega > 0.05 ? (x, y) => celular(x - 4, y - 46, 0.42, telaConversa(t, C76 + 9, C76 + 9), -8) : null },
      armL: { to: [-72, -186], hand: 'mitt', front: true } }).tudo;
    s += `<g style="mix-blend-mode:screen">${brilho(1080, 460, 520, 0.4, 'jzGlowW')}</g>`;
    const [cx, cy, z] = cmv(t, T0, C76, [1000, 540, 1.12], [1040, 500, 1.28]);
    return O_(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 76. "manda pra alguém que tá precisando ouvir."
  // O celular de perto, na conversa: em "manda" a mensagem com a cidade sobe; em "ouvir" os tiques ficam azuis.
  function scManda(t) {
    let s = fundoTela();
    s += maoCelular(t, 960, 470, 1, telaConversa(t, T.manda, T.ouvir));
    const z = 1 + 0.06 * E.inOut(prog(t, C76, at(77))) + 0.025 * pulso(t, T.manda, 0.4);
    return O_(cam(s, 960, 470, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 77. "E o PregaAI tá no iPhone e no Android."
  // O app abre no celular em "PregaAI"; o celular vai para a esquerda e os selos entram à direita: App Store em
  // "iPhone", Google Play em "Android", com as linhas de marca embaixo.
  function scLojas(t) {
    const t0 = at(77), vai = E.inOut(prog(t, T.iphone - 0.45, T.iphone));
    let s = fundoTela() + brilho(1330, 470, 520, 0.4 * E.out(prog(t, T.iphone, T.iphone + 0.5)), 'jzGlowW');
    s += maoCelular(t, lerp(960, 600, vai), lerp(470, 500, vai), lerp(1, 0.76, vai), telaApp(t, T.pregaai - 0.1));
    const r = O_(cam(s, 960, 520, 1.05 - 0.05 * E.out(prog(t, t0, at(78)))), { vig: 1.1 });
    r.html = selosPorPalavra(t, T.iphone, T.android, 1330, 470, 104);
    return r;
  }

  // ---------------------------------------------------------------- 78. "O link tá na descrição."
  // O símbolo de link no lugar dos selos; em "descrição" ele desce um pouco, para baixo do vídeo, onde fica a descrição.
  function scLink(t) {
    const t0 = at(78), lk = pop(t, t0 + 0.05, 0.4), bate = pulso(t, T.link, 0.4), desce = E.inOut(prog(t, T.descricao - 0.1, T.descricao + 0.4));
    let s = fundoTela();
    s += maoCelular(t, 600, 500, 0.76, telaApp(t, T.pregaai - 0.1));
    const y = 470 + 70 * desce;
    if (lk > 0.01) s += brilho(1330, y, 380, 0.55 * clamp(lk)) + G(1330, y, lk * (1 + 0.08 * bate), elos(clamp(lk * 2)));
    return O_(cam(s, 960, 520, 1.0 + 0.04 * E.inOut(prog(t, t0, T1))), { vig: 1.1 });
  }

  const cenas = [
    { a: T0, b: C76, f: scPega, ref: null, cut: true },
    { a: C76, b: at(77), f: scManda, ref: null, cut: true },
    { a: at(77), b: at(78), f: scLojas, ref: null, cut: true },
    { a: at(78), b: T1, f: scLink, ref: null },
  ];
  const som = [
    [T0 + 0.05, 'brisa', 0.2, C76 - T0], [T0 + 0.3, 'pano', 0.3], [T.voce - 0.2, 'toque', 0.3],
    [C76, 'whoosh2', 0.3], [T.manda, 'toque', 0.45], [T.manda + 0.15, 'whoosh2', 0.3], [T.manda + 0.5, 'toque', 0.25], [T.ouvir, 'notificacao', 0.4],
    [at(77) - 0.05, 'whoosh2', 0.25], [T.pregaai, 'toque', 0.35], [T.iphone, 'toque', 0.45], [T.android, 'toque', 0.45],
    [at(78) + 0.05, 'toque', 0.45], [T.descricao, 'whoosh2', 0.25],
  ];
  return { cenas, som };
})();


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas, ...BLOCO_10.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume] (função, como o tempos_som.cjs espera)
const SOM = () => [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som, ...BLOCO_10.som];
