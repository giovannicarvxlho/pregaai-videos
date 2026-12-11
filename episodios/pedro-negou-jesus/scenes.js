// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/pedro-negou-jesus/montar.cjs`.
// ====================================================================== comum.js
// Peças comuns do longo "Por que Pedro negou Jesus? Os 7 momentos daquela noite" (16:9, 1920×1080), carregadas antes
// dos blocos de cenas pelo montar.cjs. Mesmo padrão do comum.js de pilatos-lavou-as-maos e jesus-dormiu-na-tempestade:
// as peças de céu, mar, barco, discípulos, selos, memória e legenda vêm do comum.js da tempestade (mesmo traço); as
// peças novas deste episódio (Pedro de costas e em silhueta, fogueira, tocha, pátio, galo, cruz no monte, espada) estão
// no fim, na seção 10. O boneco (fig), out(), kf, kf2, EZ, falar, piscar, tremor, ciscos, muro estão no boneco-lib.js
// da raiz; cam, rect, shade, rng, prog, lerp, clamp, E, f1, olive, peixe, paes no lib.js.
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda (Anton, duas linhas) fica em y ~868 a ~1040: rosto e mão que importam
// ficam acima de y 840. Os cenários desenham de x -600 a 2520 e y -500 a 1500, para a câmera poder afastar e tremer.
// Regras do episódio: mãos sem dedos (o boneco já faz); braço sem quebrar (a mão não atravessa o ombro em linha reta);
// todo plano com movimento de câmera; Jesus sem halo, rosto calmo, nunca em close com expressão forte; nada de sangue;
// nada na tela que a Bíblia não diga; texto escrito só no gancho e nos selos numerados. Pedro fica de costas ou em
// silhueta até a palavra "Pedro" (frase 7); dali em diante, de frente.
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
function ganchoTxt(t, txt, pulso = pw(0, 'negando')) {
  const sai = prog(t, fim(0) + 0.05, fim(0) + 0.35), op = 1 - sai;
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


// ====================================================================== bloco 1
// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 11), de LIMITES[0] = 0 a LIMITES[1].
// Pedro fica de costas ou em silhueta até a palavra "Pedro" (frase 7): a escada (o pátio com a cruz no monte, o
// juramento no caminho, a espada no jardim, "não conheço esse homem" com o galo, o mar, "Tu és o Cristo") vai subindo sem
// mostrar o rosto; em "Pedro" a fogueira se acende e o rosto aparece. Depois: o parente de Malco (com a memória do
// jardim), os sete selos e as duas fogueiras (o pátio à noite e a praia ao amanhecer).
// Fica fora de um IIFE só o que o tempos_som.cjs lê (T_PEDRO, T_MARCA, T_FIM).
const T_PEDRO = () => pw(7, 'Pedro');                                   // o rosto aparece aqui (e o impacto do som)
// os sete selos: um por palavra em "passou por sete momentos" e os três últimos na pausa antes de "Em cada um"
const T_MARCA = (n) => [pw(9, 'passou'), pw(9, 'por'), pw(9, 'sete'), pw(9, 'momentos'), pw(9, 'momentos') + 0.4, pw(9, 'momentos') + 0.7, pw(9, 'momentos') + 1.0][n - 1];
const T_FIM = () => fim(11) + 0.14;

const BLOCO_1 = (() => {
  // ================================================================ utilidades
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escuro = (op, cor = '#05040A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const O = (svg, o = {}) => out(PN_DEFS + svg, o);
  const pp = (t, t0, d = 0.4) => Math.sin(PI * prog(t, t0, t0 + d));      // pulso: 0 a 1 a 0 em d s
  const soco = (t, t0, k, d = 0.9) => k * EZ.snap(prog(t, t0, t0 + 0.14)) * (1 - 0.6 * E.inOut(prog(t, t0 + 0.14, t0 + d)));   // empurrão de câmera
  const fagulhas = (t, x, y, w, h, n, seed) => ciscos(t, x, y, w, h, n, seed, '#FFC46A');
  const poeiraLua = (t, n, seed) => ciscos(t, -200, -100, 2300, 1200, n, seed, '#DDE4FF');
  // braço inteiro esticado na direção (graus) a partir do ombro direito (84, -292): a mão a 176 do ombro, sem dobrar
  const esticado = (ang, d = 176) => [84 + Math.cos((ang * PI) / 180) * d, -292 + Math.sin((ang * PI) / 180) * d];
  // mão do fig no mundo (pés em x, y; escala s; lean em graus): para o rastro da espada
  const mundo = (x, y, s, lean, p) => { const a = (lean * PI) / 180; return [x + (p[0] * Math.cos(a) - p[1] * Math.sin(a)) * s, y + (p[0] * Math.sin(a) + p[1] * Math.cos(a)) * s]; };

  // ================================================================ tempos
  const T = {
    negando: pw(0, 'negando'),
    jurado: pw(1, 'jurado'), mesmo: pw(1, 'mesmo'), nunca: pw(1, 'nunca'), negarei: pw(1, 'negarei'),
    saca: pw(2, 'jardim') - 0.05, golpe: pw(2, 'cortou'), defender: pw(2, 'defender'),
    galo: pw(3, 'galo'), cantar: pw(3, 'cantar'), disse: pw(3, 'disse'), nao: pw(3, 'não'), homem3: pw(3, 'homem'),
    disc: pw(4, 'discípulo'),
    saiu: pw(5, 'saiu'), andou: pw(5, 'andou'), agua: pw(5, 'água'),
    tu: pw(6, 'tu'), cristo: pw(6, 'cristo'), vivo: pw(6, 'vivo'),
    P: T_PEDRO(),
    detalhe: pw(8, 'detalhe'), reconh: pw(8, 'reconheceram'), parente: pw(8, 'parente'), homem8: pw(8, 'homem'), ferido: pw(8, 'ferido'),
    sete: pw(9, 'sete'), cada: pw(10, 'cada'), pista: pw(10, 'pista'), porque: pw(10, 'porquê'),
    nofim: pw(11, 'fim'), conta: pw(11, 'conta'), morrer: pw(11, 'morrer'),
  };
  T.galo2 = fim(3) - 0.45;                                               // o galo canta de novo no fim da frase
  const C = [0, at(1), at(2), at(3), at(4), at(5), at(6), at(7), at(8), at(9), at(11), LIMITES[1]]; // cortes

  // ================================================================ o pátio: fundo (céu, lua, monte, cruz) e frente (muro)
  const patioFundo = (t, o = {}) => noiteCruz(t, { cx: o.cx ?? 1480, cy: o.cy ?? 400, cs: o.cs ?? 0.62, lado: o.lado ?? -1, brilho: o.brilho || 0 });
  const patioMuro = (t, o = {}) => muroPatio(t, { y: o.y ?? 720, topo: o.topo ?? 580, fx: o.fx ?? 1100, porta: o.porta === undefined ? 260 : o.porta });

  // ================================================================ 0. o pátio à noite, a cruz no monte, um homem de costas
  // "Por que o homem que sacou a espada por Jesus acabou negando Jesus?" Texto do gancho por cima até o fim da frase.
  function scAbre(t) {
    const F = { x: 1150, y: 790 };
    const fundo = patioFundo(t, { cx: 1715, cy: 480, cs: 0.62, lado: 1 });
    let s = patioMuro(t, { fx: F.x }) + luzFogo(F.x, F.y - 40, 800, t, 0.95);
    s += guardaTocha(390, 730, 0.62, t, 1, { flip: true });
    s += fogoPatio(F.x, F.y, 0.95, t, { forca: 1 + 0.25 * pp(t, T.negando, 0.5) });
    // Pedro de costas, as duas mãos estendidas para o fogo, se aquecendo (João 18:18); respira e esfrega as mãos
    const r_ = resp(t), esf = Math.sin(t * 3.1) * 8;
    const P = costas({ x: 860, y: 1090, s: 1.18, c: PEDRO, t, bob: r_ * 3, squash: 0.012 * r_, tilt: 4 + Math.sin(t * 0.9) * 2, lean: 6, noShadow: true, luz: [1, 0.6],
      armR: { to: [258 + esf, -250 - esf * 0.5], hand: 'open' }, armL: { to: [214 - esf, -338 + esf * 0.5], hand: 'open', back: true, l1: 150, l2: 140 } });
    s += sil(P.tudo, { op: 0.55, rim: 'pnRimQ', dx: 7, dy: -4 }) + calor(1080, 760, 200, 0.5);
    s += fagulhas(t, 900, 300, 600, 500, 16, 3);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, 0, C[1]))) + soco(t, T.negando, 0.035, 1.1);
    const cx = lerp(960, 975, prog(t, 0, C[1])), cy = lerp(560, 590, prog(t, 0, C[1]));
    return O(V2(fundo, s, cx, cy, z, ...tremor(t, T.negando, 5, 0.3)) + ganchoTxt(t, 'POR QUE QUEM SACOU A ESPADA|POR JESUS O NEGOU?'), { vig: 1.45 });
  }

  // ================================================================ 1. o juramento no caminho do monte das Oliveiras
  function scCaminho(t) {
    const Y = 610;
    const fundo = ceu('noite', t, { lua: false, estrelas: 0.9, yMax: 520 }) + luaCheia(1500, 150, 54) + montanhas(t, { y: Y, hora: 'noite', alto: 0.55 });
    let s = `<path d="M -700 ${Y} L 2620 ${Y} L 2620 1600 L -700 1600 Z" fill="#1E1E2C"/><path d="M 420 1600 C 700 1000 1000 760 1180 ${Y + 6} L 1300 ${Y + 6} C 1260 760 1300 1000 1600 1600 Z" fill="#3A3A4C" ${stk(5, '#121018')}/>`;
    s += olive(1780, 760, 2.0, '#22301F', '#18241A', '#0A0C0A') + olive(1560, 650, 1.1, '#22301F', '#18241A', '#0A0C0A');
    [[1520, 760, 0.52, 1], [1630, 770, 0.5, 2], [980, 742, 0.46, 3]].forEach(([x, y, k, i]) => { s += figP(x, y, k, DISC(i), t, { sil: '#14121C', flip: i === 3 }); });
    // Jesus de frente, calmo, olhando para Pedro (sem halo); respira e pisca
    s += fig({ x: 1270, y: 900, s: 0.82, c: JESUS, t, bob: resp(t, 1) * 2, squash: 0.01 * resp(t, 1), noShadow: true, tilt: -3, face: { look: [-0.7, 0.15], blink: piscar(t, 2), brow: [[-0.25, 0.25], [-0.25, 0.25]], curve: -0.05, mw: 20 },
      armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += brilho(1500, 150, 900, 0.12, 'jzGlowW');
    // Pedro de costas, grande à esquerda: abre a mão em "jurado"; em "nunca te negarei" fecha a mão no peito e se inclina
    const abre = E.inOut(prog(t, T.jurado - 0.3, T.jurado + 0.2)) * (1 - E.inOut(prog(t, T.nunca - 0.2, T.nunca + 0.25)));
    const peito = E.inOut(prog(t, T.nunca - 0.2, T.nunca + 0.25));
    const enfase = pp(t, T.negarei - 0.05, 0.4);
    const maoR = kf2(t, [[C[1], [110, -140]], [T.jurado - 0.3, [110, -140]], [T.jurado + 0.2, [196, -300], EZ.over], [T.nunca - 0.2, [190, -290]], [T.nunca + 0.1, [150, -250]], [T.nunca + 0.3, [40, -232]]]);
    const P = costas({ x: 640, y: 1120, s: 1.28, c: PEDRO, t, noShadow: true, bob: resp(t) * 3 - 6 * enfase, squash: 0.012 * resp(t), lean: 2 * abre - 2 * enfase,
      tilt: lerp(4, -6, abre) + 6 * enfase, luz: [1, 0.35],
      armR: { to: [maoR[0], maoR[1] - 10 * enfase], hand: peito > 0.5 ? 'fist' : 'open', back: peito > 0.6 }, armL: { to: [-112, -140] } });
    s += sil(P.tudo, { op: 0.5, rim: 'pnRimF', dx: 5, dy: -4 });
    s += olive(230, 820, 2.4, '#1A2418', '#121A12', '#060806');                // folhagem perto da câmera (paralaxe maior)
    s += poeiraLua(t, 20, 4);
    const ap = E.inOut(prog(t, T.mesmo - 0.2, T.negarei + 0.4));
    const z = lerp(1.0, 1.16, ap) + 0.02 * prog(t, C[1], T.mesmo) + soco(t, T.negarei, 0.045);
    return O(V2(fundo, s, lerp(930, 960, ap) + 20 * prog(t, C[1], C[2]), lerp(560, 580, ap), z, 0, 0, 0.35), { vig: 1.5 });
  }

  // ================================================================ 2. a espada no jardim (João 18:10-11). Sem sangue.
  // Preparação (a espada sobe), arco com rastro, impacto na orelha (a ponta para na orelha, não atravessa a cabeça),
  // o servo recua com a mão na orelha, os guardas se assustam e Jesus ergue a mão para Pedro ("Guarde a espada!", 18:11).
  const jardimFundo = (t) => ceu('noite', t, { lua: false, estrelas: 0.6, yMax: 500 }) + luaCheia(1650, 120, 44, 0.9);
  function jardim(t, imp) {
    const Y = 640;
    let s = `<path d="M -700 ${Y} C 200 ${Y - 40} 1400 ${Y + 20} 2620 ${Y - 20} L 2620 1600 L -700 1600 Z" fill="#17201A" ${stk(5, '#0A0C0A')}/>`;
    s += olive(1960, 720, 2.6, '#22301F', '#18241A', '#0A0C0A') + olive(620, 660, 1.4, '#22301F', '#18241A', '#0A0C0A') + olive(1420, 650, 1.2, '#22301F', '#18241A', '#0A0C0A');
    const sus = -8 * pp(imp.t, imp.t0 + 0.05, 0.35);                    // os guardas dão um pulo para trás no golpe
    s += guardaTocha(860, 730 + sus, 0.66, t, 0) + guardaTocha(1800, 742 + sus, 0.7, t, 2, { flip: true }) + guardaTocha(1930, 760 + sus, 0.74, t, 4, { flip: true });
    // Jesus no fundo, entre as tochas: depois do golpe ergue a mão aberta para Pedro
    const ergue = E.out(prog(imp.t, imp.t0 + 0.35, imp.t0 + 0.75));
    s += fig({ x: 1640, y: 770, s: 0.6, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 2) * 2, lean: -3 * ergue,
      face: { look: [0.8, 0.1], blink: piscar(t, 7), brow: [[-0.2 * ergue, 0.2 + 0.2 * ergue], [-0.2 * ergue, 0.2 + 0.2 * ergue]], curve: -0.1, mw: 20 },
      armR: { to: L2([104, -140], esticado(-35), ergue), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += brilho(1250, 720, 760, 0.3, 'pnLuzQ');
    return s;
  }
  // o servo (Malco), de frente para Pedro; dor 0 a 1: a mão na orelha, recuando
  const servo = (t, x, y, s, dor) => fig({ x: x + 46 * dor, y, s, c: MALCO, t, flip: true, noShadow: true, lean: 10 * dor, bob: resp(t, 3) * 2,
    face: { look: [lerp(0.6, 0.2, dor), 0.05], blink: dor > 0.5 ? 0.35 : piscar(t, 5), wide: lerp(0.15, 0.6, dor), brow: [[-0.6 * dor, 0.3 + 0.3 * dor], [-0.6 * dor, 0.3 + 0.3 * dor]], curve: -0.5 * dor, mouth: dor > 0.5 ? 'o' : null, open: 0.3 * dor, mw: 22 },
    armR: { to: L2([112, -150], [96, -418], E.out(dor)), hand: dor > 0.5 ? 'open' : 'mitt' }, armL: { to: L2([-100, -150], [-160, -240], dor), hand: 'open' } }).tudo;
  // a espada: mão e ângulo no tempo (o mesmo desenho serve para o rastro)
  const PX = 700, PY = 1090, PS = 1.22;
  function golpeMao(t, tg) {
    const t0 = T.saca;
    const mao = kf2(t, [[t0 - 0.4, [70, -150]], [t0, [60, -160]], [t0 + 0.3, [150, -300], EZ.out], [tg - 0.34, [110, -476], E.inOut], [tg - 0.07, [100, -470]], [tg + 0.06, [180, -300], EZ.snap], [tg + 0.5, [150, -262]], [tg + 1.3, [120, -240]]]);
    const ang = kf(t, [[t0, 100], [t0 + 0.3, -40], [tg - 0.34, -104], [tg - 0.07, -112], [tg + 0.06, -42, EZ.snap], [tg + 0.5, 40], [tg + 1.3, 70]]);
    const lean = kf(t, [[tg - 0.34, -2], [tg - 0.07, -5], [tg + 0.06, 7, EZ.snap], [tg + 1.2, 3]]);
    return { mao, ang, lean };
  }
  const ponta = (m, k = 1) => { const h = mundo(PX, PY, PS, m.lean, m.mao), a = ((m.ang + m.lean) * PI) / 180; return [h[0] + Math.cos(a) * 250 * PS * k, h[1] + Math.sin(a) * 250 * PS * k]; };
  function golpeCena(t, tg) {
    const dor = E.out(prog(t, tg + 0.04, tg + 0.3));
    let s = jardim(t, { t, t0: tg });
    s += servo(t, 1240, 900, 0.98, dor);
    // o rastro do arco: a faixa entre a ponta e o meio da lâmina nos últimos 0,14 s
    if (t > tg - 0.12 && t < tg + 0.22) {
      const pts = [], meio = [];
      for (let i = 0; i <= 8; i++) { const ti = Math.min(t, tg + 0.06) - 0.12 * (1 - i / 8), m = golpeMao(ti, tg); pts.push(ponta(m)); meio.push(ponta(m, 0.8 + 0.15 * (1 - i / 8))); }
      const op = 0.55 * (1 - prog(t, tg + 0.06, tg + 0.22));
      s += `<path d="${M_(pts)} L ${meio.slice().reverse().map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L ')} Z" fill="#EAF0FF" opacity="${r3(op)}"/>`;
    }
    const m = golpeMao(t, tg), brilhoE = pp(t, T.saca + 0.25, 0.45);
    const P = costas({ x: PX, y: PY, s: PS, c: PEDRO, t, noShadow: true, lean: m.lean, tilt: kf(t, [[tg - 0.3, -4], [tg + 0.06, 8, EZ.snap], [tg + 1, 3]]), bob: resp(t) * 3 + 8 * pp(t, tg - 0.34, 0.3),
      armR: { to: m.mao, hand: 'fist', prop: espada(m.ang, brilhoE * 0.9) }, armL: { to: kf2(t, [[tg - 0.3, [-110, -150]], [tg + 0.06, [-150, -220], EZ.snap], [tg + 1.2, [-120, -160]]]) }, luz: [1, 0.4] });
    s += sil(P.tudo, { op: 0.42, rim: 'pnRimQ', dx: 5, dy: -3 });
    // o impacto: uma estrela de luz na ponta, na orelha
    const imp = pp(t, tg + 0.05, 0.22);
    if (imp > 0.01) { const [ix, iy] = ponta(golpeMao(tg + 0.06, tg)); s += brilho(ix, iy, 160, 0.9 * imp, 'jzGlowW') + `<path d="M ${f1(ix)} ${f1(iy - 70 * imp)} L ${f1(ix + 14)} ${f1(iy - 14)} L ${f1(ix + 70 * imp)} ${f1(iy)} L ${f1(ix + 14)} ${f1(iy + 14)} L ${f1(ix)} ${f1(iy + 70 * imp)} L ${f1(ix - 14)} ${f1(iy + 14)} L ${f1(ix - 70 * imp)} ${f1(iy)} L ${f1(ix - 14)} ${f1(iy - 14)} Z" fill="#FFFFFF" opacity="${r3(imp)}"/>`; }
    s += olive(-60, 760, 3.2, '#1A2418', '#121A12', '#060806');
    return s;
  }
  function scEspada(t) {
    const tg = T.golpe, s = golpeCena(t, tg);
    const flash = prog(t, tg + 0.05, tg + 0.08) * (1 - prog(t, tg + 0.08, tg + 0.35));
    const z = lerp(1.04, 1.1, E.inOut(prog(t, C[2], tg - 0.1))) + soco(t, tg + 0.02, 0.12) + 0.03 * prog(t, tg, C[3]);
    const [sx, sy] = tremor(t, tg + 0.06, 22, 0.45);
    return O(V2(jardimFundo(t), s, lerp(980, 1020, prog(t, C[2], C[3])), 560, z, sx, sy, 0.35) + (flash > 0 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(flash * 0.35)}"/>` : ''), { vig: 1.5 });
  }

  // ================================================================ 3. "antes de o galo cantar": o galo, a criada aponta, Pedro nega (Mateus 26:71-72)
  const GALO = { x: 1620, y: 492, s: 1.0 };                              // em cima do muro
  function scNega(t) {
    const F = { x: 1060, y: 810 };
    const fundo = patioFundo(t, { cx: 470, cy: 400, cs: 0.58, lado: 1 });
    let s = patioMuro(t, { fx: F.x, porta: null, topo: 510 });
    s += galo(GALO.x, GALO.y, GALO.s, t, { canta: t < T.galo2 - 0.6 ? T.galo : T.galo2 });
    s += luzFogo(F.x, F.y - 40, 780, t, 0.95);
    s += calor(1380, 560, 220, 0.45);
    s += fogoPatio(F.x, F.y, 0.85, t);
    // a criada aponta com o braço inteiro, inclinada para ele (em primeiro plano, baixa: no plano do galo a cabeça fica fora do quadro)
    const aponta = E.out(prog(t, T.disse - 0.35, T.disse + 0.05));
    s += fig({ x: 1520, y: 1165, s: 0.95, c: CRIADA, t, flip: true, noShadow: true, lean: -6 * aponta, bob: resp(t, 2) * 2, squash: 0.01 * resp(t, 2),
      face: { look: [0.9, 0.05], blink: piscar(t, 3), lid: 0.2 * aponta, brow: [[0.5 * aponta, 0.1], [0.5 * aponta, 0.1]], curve: -0.2, mw: 20, open: 0.25 * pp(t, T.disse, 0.5) },
      armR: { to: L2([108, -140], esticado(-12), aponta), hand: 'point' }, armL: { to: [-100, -140] } }).tudo;
    // Pedro, de costas: em "Não conheço esse homem" dá um passo para trás, ergue as mãos abertas e balança a cabeça
    const nega = E.out(prog(t, T.nao - 0.2, T.nao + 0.15)) * (1 - E.inOut(prog(t, fim(3) + 0.1, fim(3) + 0.6)));
    const passo = E.inOut(prog(t, T.nao - 0.25, T.nao + 0.25));
    const bal = nega * Math.sin((t - T.nao) * 9) * (1 - prog(t, T.homem3, fim(3) + 0.2));
    const P = costas({ x: 700 - 60 * passo, y: 1110 + 20 * passo, s: 1.2, c: PEDRO, t, noShadow: true, tilt: 2 + 7 * bal, hx: 6 * bal, lean: -4 * nega, bob: resp(t) * 3 - 14 * pp(t, T.nao - 0.25, 0.5), squash: 0.012 * resp(t),
      walk: passo > 0.02 && passo < 0.98 ? passo * PI : null,
      armL: { to: L2([-110, -140], [-196, -296], nega), hand: 'open' }, armR: { to: L2([110, -140], [196, -296], nega), hand: 'open' }, luz: [1, 0.5] });
    s += sil(P.tudo, { op: 0.6, rim: 'pnRimQ', dx: 6, dy: -4 });
    s += fagulhas(t, 860, 380, 420, 420, 12, 8);
    // câmera: começa no galo (que canta em "galo"); em "disse" corre até os dois; empurra na negação
    const vai = E.inOut(prog(t, T.disse - 0.3, T.disse + 0.3));
    const ap = E.inOut(prog(t, T.nao - 0.2, fim(3)));
    const cx = lerp(lerp(1610, 1640, prog(t, C[3], T.disse)), 1040, vai), cy = lerp(lerp(330, 320, prog(t, C[3], T.disse)), lerp(640, 625, ap), vai);
    const z = lerp(lerp(1.65, 1.78, prog(t, C[3], T.disse)) + soco(t, T.galo, 0.06), lerp(1.04, 1.16, ap) + soco(t, T.nao, 0.04), vai);
    return O(V2(fundo, s, cx, cy, z, ...tremor(t, T.nao, 6, 0.3)), { vig: 1.5 });
  }

  // ================================================================ 4. "E esse não era um discípulo qualquer": a câmera fecha na silhueta
  function scSilhueta(t) {
    const fundo = patioFundo(t, { cx: 1560, cy: 470, cs: 0.55 });
    let s = patioMuro(t, { fx: 1180 }) + luzFogo(1180, 640, 900, t, 1);
    s += fogoPatio(1180, 700, 0.9, t, { forca: 1.15 });
    const P = costas({ x: 900, y: 1330, s: 1.95, c: PEDRO, t, noShadow: true, bob: resp(t) * 4, squash: 0.012 * resp(t), tilt: 4 - 3 * E.inOut(prog(t, T.disc, T.disc + 0.6)),
      armR: { to: [150, -200], hand: 'open', back: true }, armL: { to: [-60, -200], back: true } });
    s += sil(P.tudo, { op: 1, rim: 'pnRimQ', dx: 7, dy: -6 });
    s += fagulhas(t, 1000, 250, 500, 600, 14, 9);
    const k = E.inOut(prog(t, C[4], C[5] + 0.2));
    return O(V2(fundo, s, lerp(940, 920, k), lerp(560, 520, k), lerp(1.0, 1.32, k), 0, 0, 0.3), { vig: 1.7 });
  }

  // ================================================================ 5. "Ele saiu do barco e andou sobre a água" (Mateus 14:29)
  function scAgua(t) {
    const Y = 560, t0 = C[5], LX = 1180;
    const fundo = ceu('noite', t, { lua: false, estrelas: 0.7, yMax: 480 }) + `<circle cx="${LX}" cy="150" r="300" fill="url(#jzGlowW)" opacity="0.2"/>` + luaCheia(LX, 150, 52) + montanhas(t, { y: Y, hora: 'noite', alto: 0.45 });
    let s = marGal(t, { y: Y, bravo: 0.32, hora: 'noite', reflexo: LX, reflexoOp: 1, seed: 52 });
    // o reflexo da lua no mar: faixas claras que tremem
    for (let i = 0; i < 9; i++) { const yy = Y + 30 + i * 34, w = 40 + i * 26 + Math.sin(t * 3 + i) * 12; s += `<rect x="${f1(LX - w / 2 + Math.sin(t * 2 + i * 1.7) * 14)}" y="${f1(yy)}" width="${f1(w)}" height="7" rx="3.5" fill="#F3EBD2" opacity="${r3(0.55 - i * 0.045)}"/>`; }
    // Jesus de pé sobre a água, ao longe, de frente, chamando
    s += fig({ x: 1500, y: 650, s: 0.34, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: { look: [-0.2, 0.2], blink: piscar(t, 4) }, armR: { to: esticado(-30), hand: 'open' }, armL: { to: [-104, -150] } }).tudo;
    // Pedro andando, de costas, do barco na direção de Jesus; um anel na água a cada passo
    const vel = 6.5, u = (tt) => E.inOut(prog(tt, t0, C[6] + 0.3)), pos = (tt) => [lerp(1000, 1140, u(tt)), lerp(900, 800, u(tt)), lerp(0.84, 0.7, u(tt))];
    for (let k = 0; ; k++) {
      const tk = t0 + 0.05 + (k * PI) / vel; if (tk > t) break; const p = (t - tk) / 1.6; if (p >= 1) continue;
      const [px, py, ps] = pos(tk), fx = px + (k % 2 ? 1 : -1) * 36 * ps;
      [0, 0.25].forEach((dd) => { const q = clamp(p - dd); if (q <= 0) return; s += `<ellipse cx="${f1(fx)}" cy="${f1(py)}" rx="${f1((24 + 230 * q) * ps)}" ry="${f1((7 + 56 * q) * ps)}" fill="none" stroke="#D6DEF2" stroke-width="${f1(6 * ps)}" opacity="${r3(0.8 * (1 - q))}"/>`; });
    }
    const [px, py, ps] = pos(t);
    const P = costas({ x: px, y: py, s: ps, c: PEDRO, t, noShadow: true, walk: (t - t0) * vel, armL: { to: [-150, -170], hand: 'open' }, armR: { to: [150, -175], hand: 'open' }, tilt: -3, luz: [-1, 0.4] });
    s += sil(P.tudo, { op: 0.55, rim: 'pnRimF', dx: -4, dy: -4 });
    // o barco à esquerda, perto da câmera, com os outros olhando
    const bl = balanco(t, 0.35, 0.8);
    const B = barcoGal(t, { x: 250, y: 840 + bl.dy, s: 0.5, rot: bl.rot, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.1 });
    const gente = [[-300, 4], [60, 2], [420, 6]].map(([x, i]) => fig({ x, y: BARCO.PISO, s: 1, c: DISC(i), t, flip: true, noShadow: true, face: { look: [0.9, -0.3], wide: 0.5, blink: piscar(t, i), brow: [[-0.3, 0.5], [-0.3, 0.5]] }, armR: { to: [110, -150] } }).tudo).join('');
    s += B.tudo(gente) + ondaFrente(t, { y: 860, bravo: 0.32, hora: 'noite', d: 0.85 });
    s += vento(t, { op: 0.18, n: 6, ang: 6, y0: 120, y1: 700 });
    const k = E.inOut(prog(t, t0, C[6]));
    return O(V2(fundo, s, lerp(900, 1060, k), lerp(600, 580, k), lerp(1.04, 1.16, k), 0, 0, 0.3), { vig: 1.5 });
  }

  // ================================================================ 6. "Tu és o Cristo, o Filho do Deus vivo" (Mateus 16:16)
  // Fim de tarde: céu em degradê, sol baixo à direita, sombras longas para a esquerda.
  const sombraLonga = (x, y, s, L = 420) => `<path d="M ${f1(x + 60 * s)} ${f1(y)} C ${f1(x - L * 0.3 * s)} ${f1(y - 10 * s)} ${f1(x - L * s)} ${f1(y - 8 * s)} ${f1(x - L * 1.05 * s)} ${f1(y + 8 * s)} C ${f1(x - L * s)} ${f1(y + 26 * s)} ${f1(x - L * 0.3 * s)} ${f1(y + 26 * s)} ${f1(x + 60 * s)} ${f1(y + 14 * s)} Z" fill="#4A2A1A" opacity="0.32"/>`;
  function scCristo(t) {
    const Y = 640, SX = 1640, SY = 560;
    const id = 'pnTarde' + (UID++);
    const fundo = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5C6CA8"/><stop offset="0.38" stop-color="#C98C8C"/><stop offset="0.7" stop-color="#F4B477"/><stop offset="1" stop-color="#FFE0A2"/></linearGradient><rect x="-600" y="-500" width="3120" height="1600" fill="url(#${id})"/>` +
      `<circle cx="${SX}" cy="${SY}" r="520" fill="url(#jzGlowW)" opacity="0.55"/><circle cx="${SX}" cy="${SY}" r="80" fill="#FFF4D2"/>` +
      `<path d="M -600 300 Q 300 250 900 290 Q 1500 320 2400 270" fill="none" stroke="#F8D8B8" stroke-width="22" stroke-linecap="round" opacity="0.4"/><path d="M -400 200 Q 500 170 1200 200" fill="none" stroke="#F0C8B0" stroke-width="14" stroke-linecap="round" opacity="0.35"/>` +
      montanhas(t, { y: Y, hora: 'tarde', alto: 0.7, seed: 64 });
    let s = (() => { const id2 = 'pnCt' + (UID++); return `<linearGradient id="${id2}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8A868"/><stop offset="1" stop-color="#8A6A42"/></linearGradient><path d="M -700 ${Y + 10} C 200 ${Y - 20} 1200 ${Y + 30} 2620 ${Y} L 2620 1600 L -700 1600 Z" fill="url(#${id2})" ${stk(5)}/>`; })();
    const R = rng(33); for (let i = 0; i < 30; i++) { const x = -600 + R() * 3000, yy = Y + 40 + R() * 600; s += `<path d="M ${f1(x)} ${f1(yy)} q 3 -18 -2 -30 M ${f1(x + 9)} ${f1(yy)} q 2 -20 8 -32" stroke="#7E7A3A" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; }
    // outros discípulos ao fundo, com as sombras longas
    [[300, 800, 0.62, 2], [450, 790, 0.6, 5], [1830, 800, 0.62, 7]].forEach(([x, y, k, i]) => { s += sombraLonga(x, y, k) + fig({ x, y, s: k, c: DISC(i), t, noShadow: true, flip: x > 960, bob: resp(t, i) * 2, face: { look: [x > 960 ? 0.6 : -0.6, 0], blink: piscar(t, i) } }).tudo; });
    // Jesus de frente, calmo, olhando Pedro; a luz dourada pega um lado
    s += sombraLonga(1240, 930, 1.02, 460);
    s += fig({ x: 1240, y: 930, s: 1.02, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2.5, squash: 0.01 * resp(t, 1), face: { look: [-0.75, 0.15], blink: piscar(t, 6), curve: 0.15, mw: 20 },
      armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += `<g style="mix-blend-mode:screen">${brilho(1360, 600, 330, 0.35, 'jzGlow')}</g>`;
    // Pedro de costas, em primeiro plano à esquerda; em "Tu és o Cristo" abre os dois braços para Jesus
    const ab = E.inOut(prog(t, T.tu - 0.35, T.tu + 0.2));
    s += sombraLonga(560, 1220, 1.58, 380);
    const P = costas({ x: 560, y: 1220, s: 1.58, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: lerp(3, -5, ab), lean: 2 * ab,
      armR: { to: L2([112, -140], [204, -300], ab), hand: 'open' }, armL: { to: L2([-112, -140], [-178, -250], ab), hand: 'open' }, luz: [1, 0.7] });
    s += P.tudo + ciscos(t, -100, 100, 2100, 900, 18, 12, '#FFF0C8');
    const k = E.inOut(prog(t, C[6], C[7]));
    return O(V2(fundo, s, lerp(930, 1010, k), lerp(560, 545, k), lerp(1.0, 1.12, k) + soco(t, T.cristo, 0.03), 0, 0, 0.35) + tinta('#2A1A3A', 0.12 * prog(t, T.vivo, C[7] + 0.2)), { vig: 1.3 });
  }

  // ================================================================ 7. "O nome dele era Pedro.": o rosto aparece em "Pedro"
  // Pedro de frente, em silhueta contra o muro (a fogueira à esquerda só contorna); em "Pedro" o fogo se aviva, a luz pega
  // o lado esquerdo do rosto, clarão quente e a câmera entra rápida e assenta. A cruz ao fundo ganha um leve brilho.
  const rostoPedro = (t, o = {}) => ({ look: [-0.3, 0.6], blink: piscar(t, 1.3), lid: 0.3, brow: [[-0.45, 0.25], [-0.45, 0.25]], curve: -0.35, mw: 20, ...o });
  function scNome(t) {
    const tP = T.P, rev = E.out(prog(t, tP - 0.02, tP + 0.16)), aviva = pp(t, tP - 0.05, 0.9);
    const fundo = patioFundo(t, { cx: 1480, cy: 450, cs: 0.55, brilho: 0.7 * rev });
    let s = patioMuro(t, { fx: 330, porta: 1500 });
    s += luzFogo(330, 860, 1100 + 300 * aviva, t, 0.55 + 0.55 * rev);
    const P = figPedro({ x: 980, y: 1215, s: 1.55, c: PEDRO, t, noShadow: true, bob: resp(t) * 4, squash: 0.012 * resp(t), tilt: -3 + 2 * Math.sin(t * 0.8),
      face: rostoPedro(t), armL: { to: [-100, -140] }, armR: { to: [104, -140] } });
    s += sil(P.tudo, { op: 1 - rev, rim: 'pnRimQ', dx: -7, dy: -4, rimOp: 1 });
    if (rev > 0.01) s += OP(rev, calor(760, 580, 420, 0.55 + 0.25 * aviva) + calor(900, 900, 380, 0.3));
    s += fogoPatio(330, 940, 1.05, t, { forca: 1 + 0.9 * aviva }) + fagulhas(t, 200, 300, 400, 600, 18, 21);
    // câmera: deriva devagar; em "Pedro" entra rápida (com sobra) e assenta no rosto
    const entra = EZ.over(prog(t, tP, tP + 0.3));
    const z = lerp(lerp(1.0, 1.05, prog(t, C[7], tP)), 1.3, entra) + 0.03 * prog(t, tP + 0.3, C[8]);
    const cx = lerp(950, 980, entra), cy = lerp(560, 615, entra);
    const [sx, sy] = tremor(t, tP, 12, 0.35);
    const flash = t < tP ? 0 : 0.42 * (1 - prog(t, tP, tP + 0.5));
    return O(V2(fundo, s, cx, cy, z, sx, sy, 0.4) + (flash > 0.004 ? `<rect width="${W}" height="${H}" fill="#FFE6B8" opacity="${r3(flash)}"/>` : ''), { vig: 1.6 - 0.3 * rev });
  }

  // ================================================================ 8. o parente de Malco (João 18:26), com a memória do jardim
  function scParente(t) {
    const F = { x: 1060, y: 830 }, ap = E.out(prog(t, T.reconh - 0.25, T.reconh + 0.2));
    const fundo = patioFundo(t, { cx: 520, cy: 440, cs: 0.55, lado: 1 });
    let s = patioMuro(t, { fx: F.x, porta: 1700 }) + luzFogo(F.x, F.y - 40, 820, t, 0.95);
    // o parente de Malco: em "reconheceram" dá um passo, se inclina para Pedro, aperta os olhos e aponta com o braço inteiro
    s += fig({ x: 1470 - 50 * ap, y: 1010, s: 1.08, c: PARENTE, t, flip: true, noShadow: true, lean: -9 * ap, bob: resp(t, 2) * 2, squash: 0.01 * resp(t, 2),
      face: { look: [0.95, 0.12], blink: piscar(t, 8), lid: 0.15 + 0.25 * ap, brow: [[0.75 * ap, 0.05], [0.75 * ap, 0.05]], curve: -0.3, mw: 20, open: 0.3 * pp(t, T.reconh + 0.1, 0.5) },
      armR: { to: L2([108, -140], esticado(-14), ap), hand: 'point' }, armL: { to: [-100, -140] } }).tudo;
    s += calor(1400, 560, 240, 0.4);
    s += fogoPatio(F.x, F.y, 0.8, t);
    // Pedro de frente, à esquerda, perto do fogo: quando é apontado, olha, assustado, e recua um pouco
    const susto = E.out(prog(t, T.reconh, T.reconh + 0.3));
    const P = figPedro({ x: 640 - 20 * susto, y: 1150, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: lerp(-2, 5, susto), lean: -3 * susto,
      face: rostoPedro(t, { look: L2([0.3, 0.55], [0.95, 0.05], susto), wide: 0.45 * susto, lid: 0.25 * (1 - susto), brow: [[-0.7, 0.5 + 0.2 * susto], [-0.7, 0.5 + 0.2 * susto]] }),
      armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [60, -210], susto), hand: 'fist' } });
    s += P.tudo + calor(860, 520, 360, 0.45);
    s += fagulhas(t, 900, 400, 340, 400, 10, 17);
    // câmera: "um detalhe": devagar para o parente; em "reconheceram" empurra; depois da memória, fecha em Pedro
    const m0 = T.homem8 - 0.1, m1 = T.ferido + 0.22, WH = 0.13;
    const vai = E.inOut(prog(t, T.detalhe, T.reconh)), volta = E.inOut(prog(t, m1, C[9]));
    const cx = lerp(lerp(900, 1120, vai), 760, volta), cy = lerp(560, 500, volta), z = lerp(1.0 + 0.1 * vai + soco(t, T.reconh, 0.05), 1.38, volta);
    // a memória do jardim (o golpe em câmera lenta, em sépia), com chicote de câmera e clarão na entrada e na saída
    if (t >= m0 && t < m1) {
      const tm = T.golpe - 0.12 + (t - m0) * 0.35;
      const mem = memoria(olhar(golpeCena(tm, T.golpe), 1160, 560, lerp(1.25, 1.4, prog(t, m0, m1))), t, m0, { semClarao: true });
      const ent = 1 - prog(t, m0, m0 + WH), sai = prog(t, m1 - WH, m1);
      const desl = (ent > 0 ? 700 * ent * ent : 0) - (sai > 0 ? 700 * sai * sai : 0);
      const fl = Math.max(ent, sai);
      return { svg: PN_DEFS + `<g ${Math.abs(desl) > 5 ? 'filter="url(#pnWhip)"' : ''} transform="translate(${f1(desl)} 0)">${mem.svg}</g>` + (fl > 0.01 ? `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.8 * fl)}"/>` : ''), html: '' };
    }
    // o chicote que leva até a memória (cena correndo para a esquerda, borrada)
    const pre = prog(t, m0 - WH, m0), pos_ = 1 - prog(t, m1, m1 + WH);
    const desl = -700 * pre * pre + (t >= m1 ? 700 * pos_ * pos_ : 0), blur = Math.abs(desl) > 5;
    const cena = V2(fundo, s, cx, cy, z, ...tremor(t, T.reconh, 6, 0.3));
    const fl = t < m0 ? pre : (t >= m1 ? pos_ : 0);
    return O(`<g ${blur ? 'filter="url(#pnWhip)"' : ''} transform="translate(${f1(desl)} 0)">${cena}</g>` + (fl > 0.01 ? `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.7 * fl)}"/>` : ''), { vig: 1.5 });
  }

  // ================================================================ 9-10. sete momentos: sete selos entram um por vez e pulsam na ordem
  function scSete(t) {
    const F = { x: 1300, y: 900 };
    const fundo = patioFundo(t, { cx: 400, cy: 600, cs: 0.36, lado: 1 });
    let s = patioMuro(t, { fx: F.x, porta: null, topo: 680, y: 800 }) + luzFogo(F.x, F.y - 40, 800, t, 0.9);
    s += escuro(0.25) + brilho(960, 250, 900, 0.16 + 0.1 * prog(t, T_MARCA(1), T_MARCA(7) + 0.3));
    const P = figPedro({ x: 860, y: 1170, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: 4,
      face: rostoPedro(t, { look: [0.4, 0.6], lid: 0.35 }), armL: { to: [-60, -170], hand: 'mitt' }, armR: { to: [70, -175], hand: 'mitt' } });
    s += P.tudo + calor(1060, 600, 420, 0.5);
    s += fogoPatio(F.x, F.y, 0.95, t) + fagulhas(t, 1150, 400, 300, 500, 12, 5);
    // os selos em arco: cada um entra com estalo (cresce, passa do tamanho e assenta), anel de luz e brilho;
    // em "cada um tem uma pista" pulsam na ordem
    let bate = 0, selos = '';
    for (let n = 1; n <= 7; n++) {
      const a = (n - 4) / 3, x = 960 + a * 690, y = 150 + a * a * 150, tn = T_MARCA(n);
      if (t < tn - 0.02) continue;
      bate += Math.max(0, 1 - (t - tn) / 0.22);
      const k = EZ.over(prog(t, tn - 0.02, tn + 0.26)), pu = pp(t, T.cada + (n - 1) * 0.2, 0.45), anel = prog(t, tn, tn + 0.5);
      if (anel < 1) selos += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(50 + 120 * anel)}" fill="none" stroke="#FFE08A" stroke-width="${f1(10 * (1 - anel))}" opacity="${r3(1 - anel)}"/>`;
      selos += brilho(x, y, 150 * (1 + pu), 0.45 * (1 - prog(t, tn, tn + 0.6)) + 0.25 + 0.5 * pu) + seloN(x, y, 0.54 * Math.max(0.01, k) * (1 + 0.2 * pu) * (n === 7 ? 1.08 : 1), n, clamp(prog(t, tn - 0.02, tn + 0.08)));
    }
    const z = lerp(1.06, 1.0, E.out(prog(t, C[9], T_MARCA(1)))) + 0.012 * bate + 0.05 * prog(t, T.cada, C[10]);
    return O(V2(fundo, s, 960, lerp(520, 500, prog(t, C[9], C[10])), z, ...tremor(t, T_MARCA(7), 8, 0.3)) + selos, { vig: 1.4 });
  }

  // ================================================================ 11. "E no fim, Jesus conta a Pedro como ele ia morrer." (João 21:18-19)
  // A promessa do fim, sem mostrar a morte: a praia ao amanhecer, as brasas com peixe na areia e, ao longe, Jesus e Pedro
  // andando pela beira d'água, de costas (João 21:20). Em "morrer" a luz esfria um pouco e a câmera para.
  function scPromessa(t) {
    const t0 = C[10], u = prog(t, t0, LIMITES[1]);
    const fundo = ceu('aurora', t, { solX: 1500, solY: 470 }) + marGal(t, { y: 560, bravo: 0.06, hora: 'aurora', reflexo: 1500, seed: 71 });
    let s = praia(t, { lado: 'baixo', y: 760, hora: 'aurora', seed: 85 });
    // as pegadas na areia molhada, atrás dos dois
    const anda = (t - t0) * 0.9, px = (k) => 1000 + 60 * k + 22 * anda;
    for (let i = 0; i < 9; i++) { const x = 720 + i * 34 + 18 * anda * (i / 9), y = 792 + (i % 2) * 8; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="9" ry="4" fill="#A88A6A" opacity="${r3(0.5 - i * 0.03)}"/>`; }
    const J = costas({ x: px(3), y: 790, s: 0.3, c: JESUS, t, noShadow: true, walk: anda * 6 });
    const P = costas({ x: px(0), y: 800, s: 0.31, c: PEDRO, t, noShadow: true, walk: anda * 6 + 1.3 });
    s += `<ellipse cx="${f1(px(3))}" cy="792" rx="40" ry="6" fill="#7A5A4A" opacity="0.3"/><ellipse cx="${f1(px(0))}" cy="802" rx="40" ry="6" fill="#7A5A4A" opacity="0.3"/>` + J.tudo + P.tudo;
    // as brasas com o peixe e o pão, perto da câmera (João 21:9)
    s += luzFogo(380, 800, 480, t, 0.75) + brasasPeixe(380, 830, 1.2, t) + ciscos(t, 150, 450, 500, 350, 10, 44, '#FFC46A');
    s += `<g style="mix-blend-mode:screen">${brilho(1500, 470, 900, 0.3, 'jzGlow')}</g>` + ciscos(t, 900, 300, 1100, 500, 12, 45, '#FFF0C8');
    const frio = E.inOut(prog(t, T.morrer - 0.2, T.morrer + 0.6));
    const z = lerp(1.02, 1.12, E.inOut(prog(t, t0, T.morrer + 0.3))) + empurra(t, T.morrer, 0.025, 1.2);
    const entra = 1 - prog(t, t0, t0 + 0.25);
    return O(V2(fundo, s, lerp(860, 980, E.inOut(prog(t, t0, T.morrer + 0.3))), lerp(600, 610, u), z, 0, 0, 0.35) + tinta('#3A4A7A', 0.28 * frio) + escuro(entra), { vig: 1.35 + 0.2 * frio });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: C[0], b: C[1], f: scAbre, ref: null, cut: true },
    { a: C[1], b: C[2], f: scCaminho, ref: [[seg(1), 'Marcos 14:31']], cut: true },
    { a: C[2], b: C[3], f: scEspada, ref: [[seg(2), 'João 18:10']], cut: true },
    { a: C[3], b: C[4], f: scNega, ref: [[seg(3), 'Mateus 26:72']], cut: true },
    { a: C[4], b: C[5], f: scSilhueta, ref: null, cut: true },
    { a: C[5], b: C[6], f: scAgua, ref: [[seg(5), 'Mateus 14:29']], cut: true },
    { a: C[6], b: C[7], f: scCristo, ref: [[seg(6), 'Mateus 16:16']], cut: true },
    { a: C[7], b: C[8], f: scNome, ref: null, cut: true },
    { a: C[8], b: C[9], f: scParente, ref: [[seg(8), 'João 18:26']], cut: true },
    { a: C[9], b: C[10], f: scSete, ref: null, cut: true },
    { a: C[10], b: C[11], f: scPromessa, ref: [[seg(11), 'João 21:18-19']], cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const m0 = T.homem8 - 0.1, m1 = T.ferido + 0.22;
  const som = [
    // 0. o pátio
    [0, 'sino_grave', 0.36], [0, 'fogo', 0.38, C[1] + 0.2], [T.negando, 'brasas', 0.4],
    // 1. o caminho: vento, o pano do gesto
    [C[1] - 0.15, 'whoosh2', 0.3], [C[1], 'vento_a', 0.26, C[2] - C[1]], [T.jurado - 0.25, 'pano', 0.32], [T.nunca - 0.15, 'pano', 0.3],
    // 2. a espada
    [C[2] - 0.15, 'whoosh2', 0.36], [C[2], 'tocha', 0.4, C[3] - C[2]], [T.saca + 0.05, 'espada', 0.62],
    [T.golpe - 0.12, 'whoosh2', 0.55], [T.golpe + 0.05, 'corte', 0.7], [T.golpe + 0.12, 'agarra', 0.45],
    // 3. o galo, a criada e a negação
    [C[3] - 0.15, 'whoosh2', 0.32], [C[3], 'fogo', 0.36, C[5] - C[3]], [T.disse - 0.3, 'whoosh2', 0.42], [T.nao - 0.25, 'passos_terra', 0.4], [T.nao - 0.1, 'pano', 0.4], [T.nao, 'baque', 0.4],
   
    // 4. a silhueta
    [C[4], 'coracao', 0.5], [C[4] + 1.0, 'coracao', 0.42],
    // 5. o mar: vento, ondas, os passos na água
    [C[5] - 0.15, 'whoosh2', 0.36], [C[5], 'vento_a', 0.42, C[6] - C[5] + 0.2], [C[5], 'ondas', 0.5, C[6] - C[5] + 0.2],
    ...[0, 1, 2, 3, 4, 5].map((i) => [C[5] + 0.05 + i * (PI / 6.5), 'passo_agua', 0.45]),
    // 6. a tarde: brisa
    [C[6] - 0.15, 'whoosh2', 0.3], [C[6], 'brisa', 0.36, C[7] - C[6]], [T.tu - 0.3, 'pano', 0.32],
    // 7. o nome: o riser até "Pedro", o impacto e o fogo que se aviva
    [C[7] - 0.15, 'whoosh2', 0.3], [C[7], 'fogo', 0.3, C[8] - C[7] + 0.5], [T.P - 1.5, 'voo', 0.55, 1.5], [T.P, 'nome', 1], [T.P - 0.02, 'fogo_sobe', 0.55],
    // 8. o parente: o fogo baixo; a memória entra e sai com chicote
    [C[8], 'fogo', 0.32, C[9] - C[8]], [T.reconh, 'baque', 0.3], [T.reconh - 0.2, 'passos_terra', 0.3],
    [m0 - 0.2, 'whoosh2', 0.5], [m0, 'projetor', 0.32, m1 - m0], [m0 + 0.1, 'espada', 0.28], [m1 - 0.12, 'whoosh2', 0.45],
    // 9-10. os sete selos
    [C[9] - 0.15, 'whoosh2', 0.3], [C[9], 'fogo', 0.3, C[10] - C[9]], ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_MARCA(n), 'marca', 0.44 + 0.04 * n]), [T_MARCA(7) + 0.02, 'tambor', 0.55],
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T.cada + (n - 1) * 0.2, 'tique', 0.3]),
    // 11. a praia ao amanhecer (a promessa)
    [C[10] - 0.15, 'whoosh2', 0.36], [C[10], 'ondas', 0.32, C[11] - C[10]], [C[10], 'brasas', 0.3, C[11] - C[10]], [C[10] + 0.3, 'passaros', 0.25], [T.morrer, 'sino_grave', 0.32], [T_FIM(), 'fim', 0.8],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 2
// Bloco 2: o 1º momento, "a pedra" (parte 2 do roteiro, frases 12 a 23), de LIMITES[1] a LIMITES[2].
// Mateus 16:18-25 no fim de tarde: "Você é Pedro" e o rochedo; o anúncio da cruz; Pedro chama Jesus à parte e o
// repreende; "Para trás de mim, Satanás!"; a pedra que vira pedra de tropeço (a luz esfria e um pé tropeça numa pedra do
// caminho); "negue-se a si mesmo, tome a sua cruz e siga-me" (a estrada que sobe até o monte com a cruz); a pista:
// NEGAR e SEGUIR. Pedro sempre de frente (figPedro). Jesus sem halo, rosto calmo; na repreensão, firme sem exagero.
const BLOCO_2 = (() => {
  const T0 = LIMITES[1], T1 = LIMITES[2];
  const T = {
    voce: pw(13, 'você'), pedro13: pw(13, 'pedro'), pedra13: pw(13, 'pedra'), edif: pw(13, 'edificarei'), igreja: pw(13, 'igreja'),
    mateus: pw(14, 'mateus'), depois: pw(14, 'depois'),
    sofrer: pw(15, 'sofrer'), morto: pw(15, 'morto'), ress: pw(15, 'ressuscitar'),
    chamou: pw(16, 'chamou'), parte: pw(16, 'parte'), repr: pw(16, 'repreendê-lo'), nunca: pw(16, 'nunca'), senhor: pw(16, 'senhor'), nunca17: pw(17, 'nunca'), acont: pw(17, 'acontecerá'),
    virou: pw(18, 'virou-se'), para: pw(18, 'para'), satanas: pw(18, 'satanás'),
    pedra19: pw(19, 'pedra'), tropeco19: pw(19, 'tropeço'),
    pedra20: pw(20, 'pedra'), virou20: pw(20, 'virou'), pedra20b: pwn(20, 'pedra', 2), tropeco20: pw(20, 'tropeço'),
    disse21: pw(21, 'disse'), alguem: pw(21, 'alguém'), negue: pw(21, 'negue-se'), tome: pw(21, 'tome'), cruz: pw(21, 'cruz'), siga: pw(21, 'siga-me'),
    salvar: pw(22, 'salvar'), vida22: pw(22, 'vida'), perdera: pw(22, 'perderá'),
    negar: pw(23, 'negar'), seguir: pw(23, 'seguir'),
  };
  const C = { pedra: T.pedra13 - 0.12, nunca: T.nunca - 0.15, cruz: T.cruz - 0.35 };
  const rostoP = (t, o = {}) => ({ look: [0.7, 0.05], blink: piscar(t, 2.2), brow: [[-0.2, 0.25], [-0.2, 0.25]], curve: 0.1, mw: 20, ...o });
  const rostoJ = (t, o = {}) => ({ look: [-0.7, 0.1], blink: piscar(t, 3.1), brow: [[-0.15, 0.2], [-0.15, 0.2]], curve: 0.05, mw: 20, ...o });

  // ---------------------------------------------------------------- 12. cartão do 1º momento
  const scCartao = (t) => momento(t, T0, 1, 'A PEDRA');

  // ---------------------------------------------------------------- 13. "Você é Pedro, e sobre esta pedra..." (Mateus 16:18)
  // Plano de dois: Jesus à direita estende a mão aberta para Pedro em "Você é Pedro"; Pedro, de frente, sorri.
  function scVoce(t) {
    const t0 = at(13), { fundo, chao } = campoTarde(t);
    let s = chao + rochedo(260, 760, 0.55, 1);
    [[420, 800, 0.6, 5], [1800, 790, 0.6, 7], [1660, 800, 0.62, 3]].forEach(([x, y, k, i]) => { s += sombraLonga(x, y, k) + fig({ x, y, s: k, c: DISC(i), t, noShadow: true, flip: x > 960, bob: resp(t, i) * 2, face: { look: [x > 960 ? -0.7 : 0.7, 0], blink: piscar(t, i) } }).tudo; });
    const ab = E.out(prog(t, T.voce - 0.3, T.voce + 0.15));
    s += sombraLonga(1260, 980, 1.0, 460) + fig({ x: 1260, y: 980, s: 1.0, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2.5, squash: 0.01 * resp(t, 1),
      face: rostoJ(t, { curve: 0.25, open: 0.25 * bocaDe(t, 13) * prog(t, T.voce - 0.2, T.voce) }), armR: { to: L2([104, -140], [196, -250], ab), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    const sorri = E.inOut(prog(t, T.pedro13, T.pedro13 + 0.6));
    s += sombraLonga(640, 1010, 1.1, 400);
    const P = figPedro({ x: 640, y: 1010, s: 1.1, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: lerp(0, -4, sorri),
      face: rostoP(t, { curve: lerp(0.1, 0.55, sorri), wide: 0.25 * sorri, brow: [[0.1 * sorri, 0.3], [0.1 * sorri, 0.3]] }), armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [70, -230], sorri), hand: 'mitt' } });
    s += P.tudo + `<g style="mix-blend-mode:screen">${brilho(1500, 560, 600, 0.3, 'jzGlow')}</g>` + ciscos(t, -100, 100, 2100, 800, 16, 12, '#FFF0C8');
    const [cx, cy, z] = cmv(t, t0, C.pedra, [1000, 560, 1.02], [900, 520, 1.14]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.pedro13, 0.03), 0, 0, 0.35), { vig: 1.3 });
  }
  // "sobre esta pedra edificarei a minha igreja": o rochedo dourado de perto; em "edificarei" a câmera abre e mostra os
  // dois pequenos ao pé dele, no sol baixo
  function scRocha(t) {
    const { fundo, chao } = campoTarde(t, { solX: 1500, solY: 470 });
    let s = chao + rochedo(980, 760, 1.15, 1) + brilho(1180, 400, 500, 0.35, 'jzGlowW');
    s += sombraLonga(1580, 740, 0.34, 300) + fig({ x: 1580, y: 740, s: 0.34, c: JESUS, t, flip: true, noShadow: true, face: rostoJ(t) }).tudo;
    s += sombraLonga(1470, 745, 0.35, 300) + figPedro({ x: 1470, y: 745, s: 0.35, c: PEDRO, t, noShadow: true, face: rostoP(t, { look: [0.6, -0.2] }) }).tudo;
    s += ciscos(t, 400, 100, 1400, 700, 18, 14, '#FFF0C8');
    const abre = E.inOut(prog(t, T.edif - 0.2, at(14) + 0.1));
    const cx = lerp(1060, 1100, abre), cy = lerp(420, 520, abre), z = lerp(1.75, 1.0, abre) + 0.04 * prog(t, C.pedra, T.edif);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 14. "Mas Mateus conta o que veio logo depois."
  // O mesmo campo: uma nuvem cobre o sol, a luz esfria; os discípulos sentados, Jesus de pé no meio.
  function grupo(t, fr, o = {}) {
    const { fundo, chao } = campoTarde(t, { frio: fr });
    let s = chao + rochedo(1700, 770, 0.6, 1 - fr);
    const sent = [[380, 880, 0.82, 4, 1], [620, 900, 0.85, 3, 1], [1360, 900, 0.85, 7, -1], [1600, 880, 0.82, 5, -1]];
    sent.forEach(([x, y, k, i, lk]) => { const preo = o.preo || 0; s += sentado({ x, y, s: k, c: DISC(i), t, flip: lk < 0, bob: resp(t, i) * 1.5, face: { look: [0.75, -0.2], blink: piscar(t, i + 2), brow: [[-0.5 * preo, 0.3 + 0.3 * preo], [-0.5 * preo, 0.3 + 0.3 * preo]], curve: -0.3 * preo, wide: 0.2 * preo }, armL: { to: [-60, -170] }, armR: { to: [60, -170] } }).tudo; });
    return { fundo, s };
  }
  function scDepois(t) {
    const fr = E.inOut(prog(t, at(14), T.depois + 0.3));
    const { fundo, s: s0 } = grupo(t, fr);
    let s = s0 + fig({ x: 990, y: 860, s: 0.8, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [0, 0.3], curve: -0.05 }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += figPedro({ x: 780, y: 1040, s: 0.98, c: PEDRO, t, noShadow: true, bob: resp(t) * 2, face: rostoP(t, { look: [0.6, -0.3] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, at(14), at(15), [960, 520, 1.12], [960, 560, 1.0]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 15. "Jesus começou a explicar que ia sofrer, ser morto e ressuscitar."
  // Jesus fala, as mãos abertas; os rostos se fecham em "sofrer" e "morto"; em "ressuscitar" Jesus ergue o rosto.
  function scExplica(t) {
    const preo = E.out(prog(t, T.sofrer, T.morto + 0.3));
    const { fundo, s: s0 } = grupo(t, 1, { preo });
    const fala = bocaDe(t, 15), ergue = E.inOut(prog(t, T.ress - 0.1, T.ress + 0.5));
    const maos = kf2(t, [[at(15), [104, -140]], [T.sofrer - 0.2, [170, -220]], [T.morto, [150, -170]], [T.ress - 0.1, [150, -170]], [T.ress + 0.4, [180, -260], EZ.over]]);
    let s = s0 + fig({ x: 990, y: 860, s: 0.8, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, tilt: lerp(4, -3, ergue),
      face: rostoJ(t, { look: [0, lerp(0.4, -0.2, ergue)], curve: -0.15 + 0.2 * ergue, open: 0.3 * fala, brow: [[-0.3, 0.35], [-0.3, 0.35]] }), armL: { to: [-maos[0], maos[1]], hand: 'open' }, armR: { to: maos, hand: 'open' } }).tudo;
    s += figPedro({ x: 780, y: 1040, s: 0.98, c: PEDRO, t, noShadow: true, bob: resp(t) * 2, tilt: 3 * preo,
      face: rostoP(t, { look: [0.6, -0.3], brow: [[-0.6 * preo, 0.3 + 0.35 * preo], [-0.6 * preo, 0.3 + 0.35 * preo]], curve: -0.4 * preo, wide: 0.3 * preo }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, at(15), at(16), [960, 560, 1.0], [960, 470, 1.32]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.morto, 0.03), 0, 0, 0.3) + tinta('#2A2A44', 0.15 * prog(t, T.morto, T.morto + 0.4) * (1 - 0.6 * ergue)), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 16. "E Pedro chamou Jesus à parte e começou a repreendê-lo"
  // Pedro pega Jesus pelo braço e os dois se afastam do grupo (andando para a direita); em "repreendê-lo" Pedro para e
  // vira o rosto para ele.
  function scAParte(t) {
    const t0 = at(16), { fundo, chao } = campoTarde(t, { frio: 1 });
    const anda = E.inOut(prog(t, T.chamou, T.repr)), andando = t > T.chamou && t < T.repr;
    let s = chao;
    [[200, 860, 0.7, 4], [400, 880, 0.72, 3], [-60, 870, 0.72, 7]].forEach(([x, y, k, i]) => { s += sentado({ x, y, s: k, c: DISC(i), t, face: { look: [0.8, -0.1], blink: piscar(t, i) } }).tudo; });
    const fala = E.out(prog(t, T.repr - 0.1, T.repr + 0.3));
    const xj = lerp(860, 1280, anda), xp = lerp(1080, 1500, anda) + 60 * fala, ph = (t - T.chamou) * 7;
    s += fig({ x: xj, y: 960, s: 0.95, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, walk: andando ? ph : null, face: rostoJ(t, { look: [0.8, 0.1] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    // a mão de Pedro segura o braço de Jesus (sem atravessar o peito dele); em "repreendê-lo" a mesma mão sobe, aberta, na direção do rosto
    const puxa = E.out(prog(t, T.chamou - 0.2, T.chamou + 0.2)) * (1 - E.inOut(prog(t, T.repr - 0.1, T.repr + 0.3)));
    s += figPedro({ x: xp, y: 990, s: 1.0, c: PEDRO, t, flip: true, noShadow: true, bob: resp(t) * 2, walk: andando ? ph + 1.5 : (fala > 0.02 && fala < 0.98 ? fala * PI : null), lean: -3 * puxa,
      face: rostoP(t, { look: [lerp(0.3, 0.9, fala), 0], brow: [[0.5 * fala, 0.1], [0.5 * fala, 0.1]], curve: -0.3 * fala, open: 0.35 * bocaDe(t, 16) * fala }),
      armR: { to: L2(L2([104, -140], [125, -232], puxa), [150, -292], fala), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, C.nunca, [900, 560, 1.0], [1360, 520, 1.25]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.35 });
  }
  // "Nunca, Senhor! Isso nunca te acontecerá!": Pedro de perto, balança a cabeça, as mãos espalmadas, a voz forte
  function scNunca(t) {
    const { fundo, chao } = campoTarde(t, { frio: 1, solX: 400 });
    let s = chao;
    s += fig({ x: 1520, y: 1080, s: 1.25, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.8, 0.1], curve: -0.1 }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    const bal = Math.sin((t - T.nunca) * 8) * (1 - prog(t, T.senhor + 0.3, T.senhor + 0.8)) + 0.8 * Math.sin((t - T.nunca17) * 8) * (t > T.nunca17 ? 1 - prog(t, T.acont, T.acont + 0.5) : 0);
    const maos = E.out(prog(t, T.nunca - 0.15, T.nunca + 0.1));
    const P = { x: 820, y: 1120, s: 1.35, c: PEDRO, t, noShadow: true, bob: resp(t) * 3 - 8 * pulso(t, T.nunca, 0.35) - 6 * pulso(t, T.nunca17, 0.35), tilt: 6 * bal * (t > T.nunca ? 1 : 0), hx: 5 * bal,
      face: rostoP(t, { look: [0.85, 0], brow: [[0.7, 0.15], [0.7, 0.15]], curve: -0.4, wide: 0.25, open: 0.45 * bocaDe(t, t < at(17) ? 16 : 17), mouth: bocaDe(t, t < at(17) ? 16 : 17) > 0.6 ? 'o' : null }),
      armL: { to: L2([-100, -140], [-200, -260], maos), hand: 'open' }, armR: { to: L2([104, -140], [210, -262], maos), hand: 'open' } };
    s += figPedro(P).tudo;
    const [cx, cy, z] = cmv(t, C.nunca, at(18), [980, 500, 1.12], [900, 470, 1.28]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.nunca, 0.04) + empurra(t, T.nunca17, 0.03), ...tremor(t, T.nunca, 4, 0.25), 0.3), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 18-19. "Para trás de mim, Satanás! Você é uma pedra de tropeço para mim."
  // Jesus está de costas e vira (de costas para de frente, com um giro rápido); em "Satanás", firme, estende o braço
  // para o lado (para trás de mim), sem expressão exagerada; Pedro recua, assustado. A câmera dá um empurrão seco.
  function scSatanas(t) {
    const { fundo, chao } = campoTarde(t, { frio: 1, solX: 400 });
    let s = chao;
    const gira = prog(t, T.virou - 0.05, T.virou + 0.25), frente = gira > 0.5, sx = Math.abs(1 - 2 * gira);
    const firme = E.out(prog(t, T.satanas - 0.25, T.satanas + 0.05));
    const recua = E.out(prog(t, T.satanas, T.satanas + 0.35));
    const P = figPedro({ x: 560 - 40 * recua, y: 1100, s: 1.25, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, lean: -5 * recua, tilt: 6 * recua,
      face: rostoP(t, { look: [0.8, -0.05], brow: [[lerp(0.6, -0.7, recua), 0.2 + 0.4 * recua], [lerp(0.6, -0.7, recua), 0.2 + 0.4 * recua]], curve: -0.35, wide: 0.55 * recua, open: 0.2 * recua }),
      armL: { to: [-100, -150] }, armR: { to: L2([196, -215], [110, -185], recua), hand: 'open' } });
    s += P.tudo;
    const oJ = { x: 1330, y: 1060, s: 1.2, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, squash: 0, lean: -2 * firme };
    // o giro: o corpo estreita até 70% e as costas viram frente numa fusão curta (antes encolhia até virar uma linha)
    const Jf = fig({ ...oJ, face: rostoJ(t, { look: [-0.85, 0.05], brow: [[0.45 * firme, 0.1], [0.45 * firme, 0.1]], curve: -0.2 * firme, open: 0.35 * bocaDe(t, 18) }),
      armR: { to: [104, -140], hand: 'open' }, armL: { to: L2([-100, -140], [-236, -250], firme), hand: 'open' } });
    const Jc = costas({ ...oJ, flip: false });
    const mf = E.inOut(prog(gira, 0.3, 0.7)), k = 0.7 + 0.3 * sx;
    const J = { tudo: (mf < 1 ? OP(1 - mf, Jc.tudo) : '') + (mf > 0 ? OP(mf, Jf.tudo) : '') };
    s += `<g transform="translate(${f1(1330 * (1 - k))} 0) scale(${r3(k)} 1)">${J.tudo}</g>`;
    const [cx, cy, z] = cmv(t, at(18), at(19), [980, 520, 1.12], [1020, 500, 1.2]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.satanas, 0.07), ...tremor(t, T.satanas, 7, 0.3), 0.3), { vig: 1.45 });
  }
  // "Você é uma pedra de tropeço para mim.": sobre o ombro de Jesus, Pedro de perto, atingido; a câmera entra em "tropeço"
  function scTropeco(t) {
    const { fundo, chao } = campoTarde(t, { frio: 1, solX: 400 });
    let s = chao;
    const cai = E.inOut(prog(t, T.tropeco19 - 0.2, T.tropeco19 + 0.6));
    s += figPedro({ x: 820, y: 1120, s: 1.35, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, tilt: lerp(6, 10, cai), lean: -2,
      face: rostoP(t, { look: [0.6, lerp(0, 0.5, cai)], brow: [[-0.7, 0.55], [-0.7, 0.55]], curve: -0.45, wide: lerp(0.5, 0.1, cai), lid: 0.3 * cai }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += costas({ x: 1450, y: 1260, s: 1.7, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2 }).tudo;
    const [cx, cy, z] = cmv(t, at(19), at(20), [1000, 500, 1.1], [900, 460, 1.3]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 20. "No mesmo capítulo, a pedra virou pedra de tropeço."
  // O rochedo dourado; em "virou" a luz esfria e a câmera desce até uma pedra no caminho, na sombra; em "tropeço" um pé
  // de sandália bate nela e levanta poeira.
  function scVirou(t) {
    const fr = E.inOut(prog(t, T.virou20 - 0.2, T.virou20 + 0.4)), { fundo, chao } = campoTarde(t, { frio: fr, solX: 1500, solY: 470 });
    let s = chao + rochedo(980, 760, 1.15, 1 - fr) + brilho(1180, 400, 500, 0.35 * (1 - fr), 'jzGlowW');
    // o caminho de terra, a pedra no meio
    s += `<path d="M 300 1600 C 600 1200 820 980 900 820 L 1060 820 C 1100 980 1300 1200 1600 1600 Z" fill="#7A6450" ${stk(5)}/>`;
    s += pedra(980, 1040, 120, 70, '#5A4E44', 3);
    const tb = T.tropeco20, pe = kf2(t, [[tb - 0.5, [600, 1040]], [tb - 0.04, [900, 1030], E.in], [tb + 0.1, [930, 1000], EZ.snap], [tb + 0.6, [1010, 1010]]]);
    const rot = kf(t, [[tb - 0.5, 0], [tb - 0.04, 6], [tb + 0.1, -14, EZ.snap], [tb + 0.6, -6]]);
    if (t > tb - 0.5) s += `<g transform="translate(${f1(pe[0])} ${f1(pe[1])}) rotate(${f1(rot)})"><rect x="-150" y="-400" width="70" height="390" rx="34" fill="${PEDRO.skin}" ${stk(6)}/><path d="M -205 -165 Q -128 -150 -48 -165 L -62 -760 L -192 -760 Z" fill="${PEDRO.robe}" ${stk(6)}/><ellipse cx="-80" cy="0" rx="90" ry="34" fill="${PEDRO.shoe}" ${stk(6)}/><path d="M -140 -10 L -40 -30" stroke="#6A4A2A" stroke-width="8"/></g>`;
    const po = prog(t, tb, tb + 0.9);
    if (po > 0 && po < 1) for (let i = 0; i < 7; i++) { const a = -PI * (0.15 + 0.7 * (i / 6)); s += `<circle cx="${f1(960 + Math.cos(a) * 160 * po)}" cy="${f1(1010 + Math.sin(a) * 90 * po)}" r="${f1(20 + 30 * po)}" fill="#B9A488" opacity="${r3(0.55 * (1 - po))}"/>`; }
    const desce = E.inOut(prog(t, T.virou20 - 0.1, T.pedra20b + 0.2));
    const cx = lerp(1060, 960, desce), cy = lerp(430, 900, desce), z = lerp(1.6, 1.7, desce) + 0.05 * prog(t, at(20), T.virou20);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, tb, 0.05), ...tremor(t, tb + 0.05, 9, 0.3), 0.3), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- 21. "Se alguém quiser acompanhar-me, negue-se a si mesmo, tome a sua cruz e siga-me."
  // Na estrada, no fim da tarde, Jesus fala aos discípulos (e à multidão, Marcos 8:34): a mão no peito em "negue-se";
  // depois a câmera sobe pela estrada até o monte com a cruz, ao longe; em "siga-me" Jesus, de costas, começa a subir.
  function estrada(t, fr = 1) {
    const { fundo, chao } = campoTarde(t, { frio: 0.5 * fr, solX: 1300, solY: 380, y: 600 });
    let f = fundo + cruzMonte(1300, 470, 0.32, { rim: 0.4, lado: -1, cor: '#6A4E52' });
    let s = chao + `<path d="M 300 1600 C 700 1100 1180 760 1290 600 L 1320 600 C 1360 760 1500 1100 1700 1600 Z" fill="#9A7A5A" ${stk(5)}/>`;
    return { fundo: f, s };
  }
  function scSiga(t) {
    const { fundo, s: s0 } = estrada(t);
    let s = s0;
    s += multidao(t, { x0: 120, x1: 760, y0: 800, y1: 880, fileiras: 2, n: 5, s0: 0.48, s1: 0.58, c: POVO, seed: 21, olhar: 0.6 });
    [[1500, 940, 0.82, 3], [1700, 960, 0.85, 4], [380, 960, 0.85, 6]].forEach(([x, y, k, i]) => { s += fig({ x, y, s: k, c: DISC(i), t, noShadow: true, flip: x > 960, bob: resp(t, i) * 2, face: { look: [x > 960 ? -0.7 : 0.7, 0], blink: piscar(t, i) } }).tudo; });
    const peito = E.out(prog(t, T.negue - 0.25, T.negue + 0.1)) * (1 - E.inOut(prog(t, T.tome - 0.2, T.tome + 0.2)));
    const fala = bocaDe(t, 21);
    s += fig({ x: 1060, y: 900, s: 0.9, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.3, 0.1], open: 0.3 * fala }),
      armR: { to: L2(L2([104, -140], [170, -230], prog(t, T.alguem - 0.3, T.alguem)), [30, -246], peito), hand: 'open', front: peito > 0.5 }, armL: { to: [-100, -140] } }).tudo;
    s += figPedro({ x: 740, y: 1060, s: 1.02, c: PEDRO, t, noShadow: true, bob: resp(t) * 2, face: rostoP(t, { look: [0.75, -0.2] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, at(21), C.cruz, [960, 560, 1.0], [1000, 520, 1.15]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.negue, 0.025), 0, 0, 0.35), { vig: 1.35 });
  }
  function scCruzLonge(t) {
    const { fundo, s: s0 } = estrada(t);
    const sobe = E.inOut(prog(t, C.cruz, T.cruz + 0.5)), anda = prog(t, T.siga - 0.1, at(22) + 0.3);
    let s = s0;
    s += costas({ x: lerp(1180, 1285, anda), y: lerp(900, 700, anda), s: lerp(0.5, 0.32, anda), c: JESUS, t, noShadow: true, walk: anda > 0 && anda < 1 ? (t - T.siga) * 7 : null }).tudo;
    s += costas({ x: 760, y: 1200, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 2 }).tudo;
    // a câmera sobe até a cruz sem perder Jesus: ele sobe a estrada acima da legenda (antes a cabeça dele ficava sob ela)
    const cx = lerp(1000, 1290, sobe), cy = lerp(560, 500, sobe), z = lerp(1.15, 1.5, sobe) - 0.15 * E.inOut(anda);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.55) + tinta('#3A2A4A', 0.12 * sobe), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 22. "Pois quem quiser salvar a sua vida, a perderá."
  function scPerdera(t) {
    const { fundo, s: s0 } = estrada(t);
    let s = s0 + `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#2A1A3A" opacity="0.12"/>`;
    const pensa = E.inOut(prog(t, T.vida22, T.perdera + 0.3));
    s += figPedro({ x: 900, y: 1200, s: 1.55, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: lerp(-2, 4, pensa),
      face: rostoP(t, { look: [lerp(0.4, 0.1, pensa), lerp(-0.2, 0.5, pensa)], brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.2, lid: 0.25 * pensa }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += vento(t, { op: 0.12, n: 5, ang: 4, y0: 100, y1: 600, cor: '#FFE8D0' });
    const [cx, cy, z] = cmv(t, at(22), T.negar, [960, 500, 1.05], [930, 470, 1.22]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.perdera, 0.02), 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 23. a pista: NEGAR e SEGUIR
  const scPista = (t) => pista(t, T.negar - 0.35, [['NEGAR', T.negar], ['SEGUIR', T.seguir]], { seed: 52 });

  const cenas = [
    { a: T0, b: at(13), f: scCartao, ref: null, cut: true, dark: true },
    { a: at(13), b: C.pedra, f: scVoce, ref: [[seg(13), 'Mateus 16:18']], cut: true },
    { a: C.pedra, b: at(14), f: scRocha, ref: null, cut: true },
    { a: at(14), b: at(15), f: scDepois, ref: null, cut: true },
    { a: at(15), b: at(16), f: scExplica, ref: [[seg(15), 'Mateus 16:21']], cut: true },
    { a: at(16), b: C.nunca, f: scAParte, ref: [[seg(16), 'Mateus 16:22']], cut: true },
    { a: C.nunca, b: at(18), f: scNunca, ref: null, cut: true },
    { a: at(18), b: at(19), f: scSatanas, ref: [[seg(18), 'Mateus 16:23']], cut: true },
    { a: at(19), b: at(20), f: scTropeco, ref: null, cut: true },
    { a: at(20), b: at(21), f: scVirou, ref: null, cut: true },
    { a: at(21), b: C.cruz, f: scSiga, ref: [[seg(21), 'Mateus 16:24']], cut: true },
    { a: C.cruz, b: at(22), f: scCruzLonge, ref: null, cut: true },
    { a: at(22), b: T.negar - 0.35, f: scPerdera, ref: [[seg(22), 'Mateus 16:25']], cut: true },
    { a: T.negar - 0.35, b: T1, f: scPista, ref: null, cut: true, dark: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.6], [T0 + 0.3, 'tambor', 0.5],
    [at(13) - 0.1, 'whoosh2', 0.35], [at(13), 'brisa', 0.34, at(15) - at(13)], [T.voce - 0.3, 'pano', 0.3],
    [C.pedra - 0.1, 'whoosh2', 0.3], [T.edif - 0.2, 'riser', 0.25], [T.igreja, 'sino_grave', 0.3],
    [at(14) - 0.1, 'whoosh2', 0.3], [at(14) + 0.3, 'vento_a', 0.25, at(16) - at(14)],
    [T.morto, 'baque', 0.3],
    [at(16) - 0.1, 'whoosh2', 0.32], [T.chamou, 'passos_terra', 0.32], [T.chamou - 0.1, 'pano', 0.3],
    [C.nunca - 0.05, 'whoosh2', 0.36], [T.nunca - 0.1, 'pano', 0.38],
    [at(18) - 0.1, 'whoosh2', 0.3], [T.virou - 0.05, 'pano', 0.4], [T.satanas, 'baque', 0.5], [T.satanas, 'sino_grave', 0.3],
    [at(19) - 0.1, 'whoosh2', 0.28], [T.tropeco19, 'coracao', 0.4],
    [at(20) - 0.1, 'whoosh2', 0.3], [T.virou20 - 0.2, 'whoosh2', 0.4], [T.tropeco20, 'pedras', 0.55], [T.tropeco20 + 0.02, 'baque', 0.4],
    [at(21) - 0.1, 'whoosh2', 0.3], [at(21), 'brisa', 0.3, at(23) - at(21)], [at(21), 'multidao', 0.12, C.cruz - at(21)], [T.negue - 0.2, 'pano', 0.3],
    [C.cruz - 0.1, 'whoosh2', 0.36], [T.cruz, 'sino_grave', 0.3], [T.siga, 'passos_terra', 0.25],
    [at(22) - 0.1, 'whoosh2', 0.28],
    [T.negar - 0.4, 'whoosh2', 0.3], [T.negar, 'tambor', 0.5], [T.seguir, 'tambor', 0.55],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 3
// Bloco 3: o 2º momento, "a promessa" (parte 3 do roteiro, frases 24 a 36), de LIMITES[2] a LIMITES[3].
// O jantar da Páscoa (João 13:36-38): "Senhor, para onde vais?", "Darei a minha vida por ti!", "Antes que o galo cante,
// você me negará três vezes!" (o galo dormindo no telhado, mudo); Lucas 22:31-32 ("peneirá-los como trigo": a peneira;
// "eu orei por você": a mão no ombro); o caminho para o monte das Oliveiras e "nunca te negarei" (Mateus 26:33-35);
// as pistas: o número 3 e DAR A VIDA. A sala do jantar é uma só (ceia), com a câmera indo de um rosto ao outro.
const BLOCO_3 = (() => {
  const T0 = LIMITES[2], T1 = LIMITES[3];
  const T = {
    durante: pw(24, 'durante'), perguntou: pw(24, 'perguntou'), vais: pw(24, 'vais'),
    para25: pw(25, 'para'), seguir25: pw(25, 'seguir'), seguirao: pw(25, 'seguirão'),
    aceitou: pw(26, 'aceitou'), senhor26: pw(26, 'senhor'), darei: pw(27, 'darei'), vida27: pw(27, 'vida'),
    devolveu: pw(28, 'devolveu'), voce28: pw(28, 'você'), vida28: pw(28, 'vida'),
    galo: pw(29, 'galo'), negara: pw(29, 'negará'), tres: pw(29, 'três'),
    lucas: pw(30, 'lucas'), simao: pw(30, 'simão'), simao2: pwn(30, 'simão', 2), satanas: pw(30, 'satanás'), peneira: pw(30, 'peneirá-los'), trigo: pw(30, 'trigo'),
    orei: pw(31, 'orei'), voce31: pw(31, 'você'),
    caminho: pw(32, 'caminho'), avisou: pw(32, 'avisou'), todos32: pw(32, 'todos'), aband: pw(32, 'abandoná-lo'),
    insistiu: pw(33, 'insistiu'), mesmo: pw(33, 'mesmo'), morra: pw(33, 'morra'), nunca: pw(33, 'nunca'), negarei: pw(33, 'negarei'),
    todos34: pw(34, 'todos'), disseram: pw(34, 'disseram'),
    tres35: pw(35, 'três'), dar: pw(36, 'dar'), vida36: pw(36, 'vida'),
  };
  const C = { ceia: T.durante - 0.1, tres: T.negara - 0.12, simao: T.simao - 0.12, peneira: T.satanas - 0.12 };
  const rostoP = (t, o = {}) => ({ look: [-0.75, 0.05], blink: piscar(t, 2.2), brow: [[-0.2, 0.25], [-0.2, 0.25]], curve: 0.05, mw: 20, ...o });
  const rostoJ = (t, o = {}) => ({ look: [0.75, 0.1], blink: piscar(t, 3.1), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: 0, mw: 20, ...o });

  // ---------------------------------------------------------------- a sala do jantar, com todos à mesa
  // o.j: opções do Jesus (face, armR, armL, lean, tilt); o.p: as do Pedro; o.preo: 0 a 1 (os outros preocupados)
  const MESA = [360, 1560, 780];
  function ceia(t, o = {}) {
    const { fundo, mesa } = salaCeia(t, { mesa: MESA });
    let s = fundo;
    const preo = o.preo || 0, lado = (i, x) => ({ look: [x < 960 ? 0.7 : -0.7, 0.1 + 0.2 * preo], blink: piscar(t, i + 1), brow: [[-0.5 * preo, 0.3 + 0.3 * preo], [-0.5 * preo, 0.3 + 0.3 * preo]], curve: -0.3 * preo, wide: 0.2 * preo });
    // os de trás (menores) e os da frente
    [[300, 7], [520, 3], [1600, 6], [1780, 9]].forEach(([x, i]) => { s += sentado({ x, y: 750, s: 0.7, c: DISC(i), t, flip: x > 960, bob: resp(t, i) * 1.5, face: lado(i, x), armL: { to: [-60, -170] }, armR: { to: [60, -170] } }).tudo; });
    [[640, 0], [790, 2], [1440, 4]].forEach(([x, i]) => { s += sentado({ x, y: 770, s: 0.78, c: DISC(i), t, flip: x > 960, bob: resp(t, i) * 1.5, face: lado(i, x), armL: { to: [-60, -170] }, armR: { to: [60, -170] } }).tudo; });
    const J = o.j || {};
    s += sentado({ x: 960, y: 780, s: 0.86, c: JESUS, t, bob: resp(t, 1) * 1.5, ...J, face: rostoJ(t, J.face || {}), armL: J.armL || { to: [-70, -170] }, armR: J.armR || { to: [70, -170] } }).tudo;
    const P = o.p || {};
    s += sentado({ x: 1190, y: 780, s: 0.86, c: PEDRO, pedro: true, flip: true, t, bob: resp(t) * 1.5, ...P, face: rostoP(t, P.face || {}), armL: P.armL || { to: [-70, -170] }, armR: P.armR || { to: [70, -170] } }).tudo;
    return s + mesa + ciscos(t, 200, 200, 1600, 600, 14, 24, '#FFD9A0');
  }
  const scCartao = (t) => momento(t, T0, 2, 'A PROMESSA');

  // ---------------------------------------------------------------- 24. "Na noite da Páscoa, durante o jantar, Pedro perguntou: Senhor, para onde vais?"
  function scJantar(t) {
    const pg = E.out(prog(t, T.perguntou - 0.3, T.perguntou + 0.1));
    const s = ceia(t, { p: { lean: 6 * pg, face: { open: 0.35 * bocaDe(t, 24) * pg, brow: [[-0.4 * pg, 0.4], [-0.4 * pg, 0.4]] }, armR: { to: L2([70, -170], [140, -236], pg), hand: 'open' } }, j: { face: { look: [lerp(0, 0.75, pg), 0.1] } } });
    const [cx, cy, z] = cmv(t, C.ceia, at(25), [960, 520, 1.0], [1070, 560, 1.4]);
    return O_(olhar(s, cx, cy, z), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 25. "Para onde vou, vocês não podem me seguir agora, mas me seguirão mais tarde."
  function scResponde(t) {
    const fala = bocaDe(t, 25), mao = E.out(prog(t, T.seguirao - 0.3, T.seguirao + 0.1));
    const s = ceia(t, { j: { face: { open: 0.3 * fala, curve: 0.1 }, armR: { to: L2([70, -170], [128, -214], mao), hand: 'open' } }, p: { face: { look: [-0.8, 0.1] } } });
    const [cx, cy, z] = cmv(t, at(25), at(26), [1060, 540, 1.75], [1000, 545, 1.9]);
    return O_(olhar(s, cx, cy, z), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 26-27. "Senhor, por que não posso seguir-te agora? Darei a minha vida por ti!"
  function scInsiste(t) {
    const ab = E.out(prog(t, T.senhor26 - 0.3, T.senhor26));
    const s = ceia(t, { p: { lean: 4, face: { open: 0.4 * bocaDe(t, 26), brow: [[-0.5, 0.45], [-0.5, 0.45]], curve: -0.2 }, armR: { to: L2([70, -170], [145, -235], ab), hand: 'open' }, armL: { to: L2([-70, -170], [-150, -230], ab), hand: 'open' } } });
    const [cx, cy, z] = cmv(t, at(26), at(27), [1180, 520, 2.0], [1190, 510, 2.15]);
    return O_(olhar(s, cx, cy, z), { vig: 1.45 });
  }
  function scDarei(t) {
    const pe = E.out(prog(t, T.darei - 0.25, T.darei + 0.1)), bate = pulso(t, T.vida27, 0.35);
    // ele se ergue um pouco (sai do assento) e bate a mão fechada no peito em "vida"
    const s = ceia(t, { p: { k: lerp(1, 0.55, pe), lean: 5, bob: -10 * bate, face: { open: 0.45 * bocaDe(t, 27), brow: [[0.6, 0.15], [0.6, 0.15]], curve: -0.2, wide: 0.2 }, armR: { to: kf2(t, [[at(27), [70, -170]], [T.darei, [120, -220]], [T.vida27 - 0.1, [40, -250], EZ.snap]]), hand: 'fist', front: true }, armL: { to: [-130, -190], hand: 'open' } } });
    const [cx, cy, z] = cmv(t, at(27), at(28), [1190, 500, 2.05], [1190, 480, 2.3]);
    return O_(olhar(s, cx, cy, z + empurra(t, T.vida27, 0.08), ...tremor(t, T.vida27, 5, 0.25)), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 28. "Você dará a vida por mim?"
  function scDevolve(t) {
    const s = ceia(t, { j: { tilt: 4, face: { open: 0.3 * bocaDe(t, 28), look: [0.85, 0.15], brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.15 } }, p: { face: { look: [-0.85, 0.05], wide: 0.2 } } });
    const [cx, cy, z] = cmv(t, at(28), at(29), [930, 520, 2.0], [950, 520, 2.2]);
    return O_(olhar(s, cx, cy, z), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 29. "Antes que o galo cante...": o galo dormindo no telhado, à noite (não canta)
  function scGaloDorme(t) {
    let f = ceu('noite', t, { lua: false, estrelas: 0.9, yMax: 700, seed: 29 }) + luaCheia(1500, 220, 50);
    let s = `<path d="M -700 760 L 600 760 L 600 600 L 1400 600 L 1400 700 L 2620 700 L 2620 1600 L -700 1600 Z" fill="#2A2632" ${stk(6, '#100E14')}/>`;
    s += `<rect x="600" y="586" width="800" height="22" fill="#3A3442" ${stk(5)}/>` + `<rect x="760" y="640" width="70" height="90" rx="30" fill="#E8B060" opacity="0.8"/><rect x="1110" y="640" width="70" height="90" rx="30" fill="#E8B060" opacity="0.8"/>` + brilho(980, 690, 400, 0.4, 'pnLuzQ');
    // o galo: a cabeça encolhida (dormindo), respirando devagar
    s += `<g transform="translate(0 ${f1(Math.sin(t * 1.4) * 2)})">${galo(1180, 590, 1.1, t, { flip: true })}</g>`;
    const [cx, cy, z] = cmv(t, at(29), C.tres, [1100, 520, 1.5], [1170, 500, 1.85]);
    return O_(V2(f, s, cx, cy, z, 0, 0, 0.3), { vig: 1.6 });
  }
  // "você me negará três vezes!": Pedro de perto, chocado; três pulsos de câmera em "três vezes"
  function scTres(t) {
    const ch = E.out(prog(t, T.negara - 0.05, T.negara + 0.25));
    const s = ceia(t, { p: { lean: -3 * ch, face: { look: [-0.8, 0], wide: 0.6 * ch, brow: [[-0.7 * ch, 0.6], [-0.7 * ch, 0.6]], curve: -0.4 * ch, open: 0.2 * ch, mouth: ch > 0.5 ? 'o' : null } } });
    const z = 2.2 + 0.06 * ch + [0, 0.18, 0.36].reduce((a, d) => a + empurra(t, T.tres + d, 0.035, 0.4), 0);
    return O_(olhar(s, 1190, 540, z), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 30-31. Lucas 22:31-32
  function scLucas(t) {
    const s = ceia(t, { j: { face: { look: [0.8, 0.05] } } });
    const [cx, cy, z] = cmv(t, at(30), C.simao, [960, 560, 1.0], [1050, 540, 1.3]);
    return O_(olhar(s, cx, cy, z) + tinta('#3A2A4A', 0.1), { vig: 1.4 });
  }
  function scSimao(t) {
    const mao = E.out(prog(t, T.simao - 0.25, T.simao + 0.1));
    const s = ceia(t, { j: { lean: 4 * mao, face: { open: 0.3 * bocaDe(t, 30), look: [0.85, 0.05], brow: [[-0.4, 0.45], [-0.4, 0.45]], curve: -0.05 }, armR: { to: L2([70, -170], [135, -220], mao), hand: 'open' } }, p: { face: { look: [-0.8, 0.05], wide: 0.15 } } });
    const [cx, cy, z] = cmv(t, C.simao, C.peneira, [960, 520, 2.0], [990, 520, 2.2]);
    return O_(olhar(s, cx, cy, z + empurra(t, T.simao2, 0.03)), { vig: 1.5 });
  }
  // a peneira com o trigo (a imagem da frase): a peneira sacode, os grãos pulam e a palha voa
  function scPeneira(t) {
    const t0 = C.peneira, T_ = t - t0, mex = Math.sin(T_ * 16) * 26 * clamp(prog(t, T.peneira - 0.2, T.peneira + 0.1)), inc = Math.sin(T_ * 16 + 1) * 4 * clamp(prog(t, T.peneira - 0.2, T.peneira));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#2A1E18"/>` + brilho(960, 460, 900, 0.35) + ciscos(t, -200, -200, 2300, 1400, 20, 7, '#F6D9A0');
    let g = `<ellipse cx="0" cy="40" rx="430" ry="90" fill="#000" opacity="0.25"/>`;
    g += `<path d="M -400 -10 L -360 70 Q 0 120 360 70 L 400 -10 Z" fill="#B88A5A" ${stk(7)}/><ellipse cx="0" cy="-10" rx="400" ry="70" fill="#C9A06A" ${stk(7)}/>`;
    g += `<ellipse cx="0" cy="-6" rx="350" ry="56" fill="#5A4430"/>`;
    for (let i = -6; i <= 6; i++) g += `<line x1="${i * 52}" y1="-58" x2="${i * 52}" y2="48" stroke="#3A2A1E" stroke-width="3" opacity="0.6"/>`;
    const r = rng(30);
    for (let i = 0; i < 60; i++) { const x = (r() - 0.5) * 620, y0 = (r() - 0.5) * 70 - 14, salto = Math.abs(Math.sin(T_ * 16 + r() * 6)) * 30 * clamp(prog(t, T.peneira - 0.2, T.peneira + 0.1)); g += `<ellipse cx="${f1(x)}" cy="${f1(y0 - salto)}" rx="9" ry="5.5" fill="#E8B850" stroke="#8A5A1A" stroke-width="2" transform="rotate(${f1(r() * 180)} ${f1(x)} ${f1(y0 - salto)})"/>`; }
    // a palha voando para fora, e grãos caindo por baixo
    for (let i = 0; i < 16; i++) { const q = (((T_ * 0.6 + r()) % 1) + 1) % 1, a = -PI * (0.1 + 0.8 * r()), d = 200 + 500 * q; g += `<path d="M 0 0 q 10 -6 22 0" transform="translate(${f1(Math.cos(a) * d)} ${f1(-30 + Math.sin(a) * d * 0.5 - 200 * q)}) rotate(${f1(q * 360 + i * 40)})" stroke="#E8D8A0" stroke-width="4" fill="none" stroke-linecap="round" opacity="${r3((1 - q) * clamp(prog(t, T.peneira, T.peneira + 0.3)))}"/>`; }
    for (let i = 0; i < 10; i++) { const q = (((T_ * 1.3 + r()) % 1) + 1) % 1, x = (r() - 0.5) * 500; g += `<ellipse cx="${f1(x)}" cy="${f1(80 + q * 500)}" rx="7" ry="4.5" fill="#E8B850" opacity="${r3((1 - q) * clamp(prog(t, T.peneira, T.peneira + 0.3)))}"/>`; }
    s += G(960 + mex, 470, 1, g, inc);
    const [cx, cy, z] = cmv(t, t0, at(31), [960, 480, 1.25], [960, 470, 1.05]);
    return O_(olhar(s, cx, cy, z, ...tremor(t, T.trigo, 4, 0.3)), { vig: 1.4 });
  }
  function scOrei(t) {
    const mao = E.inOut(prog(t, at(31), T.orei));
    const s = ceia(t, { j: { lean: 6 * mao, face: { open: 0.3 * bocaDe(t, 31), look: [0.85, 0.1], curve: 0.2, brow: [[-0.3, 0.35], [-0.3, 0.35]] }, armR: { to: L2([70, -170], [262, -268], mao), hand: 'mitt', front: true } }, p: { face: { look: [-0.85, 0.05], curve: 0.05, brow: [[-0.5, 0.45], [-0.5, 0.45]] } } });
    const [cx, cy, z] = cmv(t, at(31), at(32), [1070, 520, 2.0], [1070, 510, 2.15]);
    return O_(olhar(s, cx, cy, z) + `<g style="mix-blend-mode:screen">${brilho(1060, 470, 600, 0.25 * mao, 'pnLuzQ')}</g>`, { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 32-34. o caminho do monte das Oliveiras, à noite
  function caminho(t) {
    const Y = 610;
    const fundo = ceu('noite', t, { lua: false, estrelas: 0.9, yMax: 520 }) + luaCheia(1500, 150, 54) + montanhas(t, { y: Y, hora: 'noite', alto: 0.55 });
    let s = `<path d="M -700 ${Y} L 2620 ${Y} L 2620 1600 L -700 1600 Z" fill="#1E1E2C"/><path d="M -700 1000 C 200 900 900 760 1300 ${Y + 10} L 1500 ${Y + 10} C 1200 800 600 1100 300 1600 L -700 1600 Z" fill="#3A3A4C" ${stk(5, '#121018')}/>`;
    s += olive(1780, 760, 2.0, ..._OLV) + olive(1560, 650, 1.1, ..._OLV) + olive(-60, 800, 2.3, ..._OLV);
    return { fundo, s };
  }
  function scCaminho(t) {
    const { fundo, s: s0 } = caminho(t), t0 = at(32);
    let s = s0;
    const anda = (t - t0) * 6.5, dx = (t - t0) * 40, preo = E.out(prog(t, T.todos32, T.aband + 0.3));
    [[520, 850, 0.66, 3], [700, 880, 0.7, 5], [380, 820, 0.62, 7], [860, 900, 0.72, 2], [240, 800, 0.58, 4]].forEach(([x, y, k, i], j) => {
      s += fig({ x: x + dx, y, s: k, c: DISC(i), t, noShadow: true, walk: anda + j, face: { look: [0.8, 0.1], blink: piscar(t, i), brow: [[-0.4 * preo, 0.3 + 0.3 * preo], [-0.4 * preo, 0.3 + 0.3 * preo]], curve: -0.3 * preo } }).tudo;
    });
    const vira = E.inOut(prog(t, T.avisou - 0.3, T.avisou + 0.2));
    s += fig({ x: 1180 + dx, y: 900, s: 0.78, c: JESUS, t, noShadow: true, flip: vira > 0.5, walk: vira < 0.05 ? anda : null, face: rostoJ(t, { look: [vira > 0.5 ? 0.8 : 0.6, 0.1], open: 0.3 * bocaDe(t, 32), curve: -0.1 }), armR: { to: L2([104, -140], [180, -220], vira), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += figPedro({ x: 1000 + dx, y: 960, s: 0.84, c: PEDRO, t, noShadow: true, walk: anda + 2, face: rostoP(t, { look: [0.8, 0.05], brow: [[-0.4 * preo, 0.4], [-0.4 * preo, 0.4]] }) }).tudo;
    s += ciscos(t, -200, -100, 2300, 1200, 18, 4, '#DDE4FF');
    const [cx, cy, z] = cmv(t, t0, at(33), [900, 580, 1.0], [1150, 560, 1.2]);
    return O_(V2(fundo, s, cx + dx * 0.6, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  function scJura(t) {
    const { fundo, s: s0 } = caminho(t);
    let s = s0;
    s += fig({ x: 1420, y: 1000, s: 1.0, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.8, 0.1], curve: -0.15, brow: [[-0.4, 0.45], [-0.4, 0.45]] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    // gestos com entrada e saída suaves (antes saltavam em 0,15 s); a mão vai ao peito por baixo, sem passar rente ao ombro
    const peito = E.inOut(prog(t, T.nunca - 0.45, T.nunca + 0.05)), abre = E.inOut(prog(t, T.mesmo - 0.5, T.mesmo)) * (1 - peito);
    const aberta = L2([104, -140], [236, -258], abre), noPeito = peito < 0.5 ? L2(aberta, [130, -195], peito * 2) : L2([130, -195], [36, -240], peito * 2 - 1);
    const P = { x: 700, y: 1100, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 3 - 8 * pulso(t, T.negarei, 0.35), lean: 2 - 3 * pulso(t, T.negarei, 0.4),
      face: rostoP(t, { look: [0.8, 0], brow: [[0.55, 0.15], [0.55, 0.15]], curve: -0.15, open: 0.4 * bocaDe(t, 33), wide: 0.2 }),
      armR: { to: peito > 0 ? noPeito : aberta, hand: peito > 0.5 ? 'fist' : 'open', front: peito > 0.5 }, armL: { to: L2([-100, -140], [-236, -258], abre), hand: "open" } };
    s += sil(figPedro(P).tudo, { op: 0.25, rim: 'pnRimF', dx: 5, dy: -4 });
    s += ciscos(t, -200, -100, 2300, 1200, 18, 4, '#DDE4FF');
    const [cx, cy, z] = cmv(t, at(33), at(34), [980, 560, 1.05], [860, 520, 1.25]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.nunca, 0.04), ...tremor(t, T.negarei, 4, 0.3), 0.35), { vig: 1.5 });
  }
  function scTodos(t) {
    const { fundo, s: s0 } = caminho(t);
    let s = s0;
    [[300, 920, 0.86, 3], [560, 960, 0.9, 5], [1380, 960, 0.9, 2], [1640, 930, 0.86, 7], [1880, 900, 0.8, 4], [80, 900, 0.8, 6]].forEach(([x, y, k, i], j) => {
      const sobe = E.out(prog(t, T.disseram - 0.2 + j * 0.08, T.disseram + 0.2 + j * 0.08));
      s += fig({ x, y, s: k, c: DISC(i), t, noShadow: true, flip: x > 960, bob: resp(t, i) * 2 - 6 * pulso(t, T.disseram + j * 0.08, 0.4), tilt: 4 * Math.sin((t - T.disseram) * 7 + j) * sobe,
        face: { look: [x > 960 ? -0.6 : 0.6, 0], blink: piscar(t, i), brow: [[0.3, 0.2], [0.3, 0.2]], open: 0.3 * pulso(t, T.disseram + j * 0.08, 0.6) }, armR: { to: L2([104, -140], [60, -250], sobe), hand: 'fist', front: true } }).tudo;
    });
    s += fig({ x: 960, y: 880, s: 0.8, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [0, 0.2], curve: -0.15 }) }).tudo;
    const [cx, cy, z] = cmv(t, at(34), T.tres35, [960, 580, 1.15], [960, 560, 1.0]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 35-36. as pistas: o número 3 e DAR A VIDA
  const scTres35 = (t) => pista(t, T.tres35 - 0.3, [['3', T.tres35]], { tam: 380, seed: 53 });
  const scVida = (t) => pista(t, T.dar - 0.3, [['DAR A VIDA', T.dar]], { tam: 170, seed: 54 });

  const cenas = [
    { a: T0, b: C.ceia, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.ceia, b: at(25), f: scJantar, ref: [[seg(24), 'João 13:36']], cut: true },
    { a: at(25), b: at(26), f: scResponde, ref: null, cut: true },
    { a: at(26), b: at(27), f: scInsiste, ref: [[seg(26), 'João 13:37']], cut: true },
    { a: at(27), b: at(28), f: scDarei, ref: null, cut: true },
    { a: at(28), b: at(29), f: scDevolve, ref: [[seg(28), 'João 13:38']], cut: true },
    { a: at(29), b: C.tres, f: scGaloDorme, ref: null, cut: true },
    { a: C.tres, b: at(30), f: scTres, ref: null, cut: true },
    { a: at(30), b: C.simao, f: scLucas, ref: [[seg(30), 'Lucas 22:31-32']], cut: true },
    { a: C.simao, b: C.peneira, f: scSimao, ref: null, cut: true },
    { a: C.peneira, b: at(31), f: scPeneira, ref: null, cut: true },
    { a: at(31), b: at(32), f: scOrei, ref: null, cut: true },
    { a: at(32), b: at(33), f: scCaminho, ref: [[seg(32), 'Mateus 26:31']], cut: true },
    { a: at(33), b: at(34), f: scJura, ref: [[seg(33), 'Mateus 26:35']], cut: true },
    { a: at(34), b: T.tres35 - 0.3, f: scTodos, ref: null, cut: true },
    { a: T.tres35 - 0.3, b: T.dar - 0.3, f: scTres35, ref: null, cut: true, dark: true },
    { a: T.dar - 0.3, b: T1, f: scVida, ref: null, cut: true, dark: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.62], [T0 + 0.3, 'tambor', 0.5],
    [C.ceia - 0.1, 'whoosh2', 0.3], [C.ceia, 'fogo', 0.12, at(30) - C.ceia], [T.perguntou - 0.3, 'pano', 0.25],
    [at(25) - 0.05, 'whoosh2', 0.2],
    [at(26) - 0.05, 'whoosh2', 0.22], [T.senhor26 - 0.3, 'pano', 0.28],
    [T.darei - 0.25, 'pano', 0.35], [T.vida27 - 0.05, 'baque', 0.45],
    [at(28) - 0.05, 'whoosh2', 0.22],
    [at(29) - 0.1, 'whoosh2', 0.3], [at(29), 'vento_a', 0.2, C.tres - at(29) + 0.2],
    [C.tres - 0.05, 'whoosh2', 0.3], [T.negara, 'coracao', 0.45], [T.tres, 'baque', 0.3], [T.tres + 0.18, 'baque', 0.25], [T.tres + 0.36, 'baque', 0.3],
    [at(30) - 0.1, 'whoosh2', 0.25], [C.peneira - 0.1, 'whoosh2', 0.35], [T.peneira - 0.15, 'folhas', 0.4], [T.peneira, 'pedras', 0.18],
    [at(31) - 0.1, 'whoosh2', 0.25], [T.orei - 0.2, 'pano', 0.25],
    [at(32) - 0.1, 'whoosh2', 0.3], [at(32), 'vento_a', 0.22, at(35) - at(32)], [at(32), 'passos_terra', 0.28], [at(32) + 1.6, 'passos_terra', 0.24], [at(32) + 3.2, 'passos_terra', 0.24],
    [at(33) - 0.1, 'whoosh2', 0.3], [T.nunca - 0.2, 'pano', 0.35], [T.negarei, 'baque', 0.38],
    [at(34) - 0.1, 'whoosh2', 0.28], [T.disseram, 'pano', 0.32], [T.disseram, 'multidao', 0.16, 1.6],
    [T.tres35 - 0.35, 'whoosh2', 0.3], [T.tres35, 'tambor', 0.6],
    [T.dar - 0.35, 'whoosh2', 0.3], [T.dar, 'tambor', 0.6], [T.vida36, 'sino_grave', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 4
// Bloco 4: o 3º momento, "o jardim" (parte 4 do roteiro, frases 37 a 55), de LIMITES[3] a LIMITES[4].
// O Getsêmani à noite (Mateus 26:36-46): Jesus leva Pedro, Tiago e João, ora com o rosto em terra (em silhueta contra
// a lua), encontra os três dormindo, "o espírito está pronto, mas a carne é fraca", três vezes. A multidão com espadas,
// varas e tochas; Pedro fere o servo (de lado, sem sangue: a ponta para na orelha); Malco; "Guarde a espada!"; Jesus
// toca a orelha e cura (Lucas 22:51); todos fogem (Marcos 14:50); o jovem do lençol (Marcos 14:51-52), com recato: o
// lençol fica na mão do guarda e o vulto corre longe, escuro; Jesus sozinho entre as tochas.
const BLOCO_4 = (() => {
  const T0 = LIMITES[3], T1 = LIMITES[4];
  const T = {
    levou: pw(37, 'levou'), pediu: pw(37, 'pediu'), fiquem: pw(37, 'fiquem'), vigiem: pw(37, 'vigiem'),
    adiante: pw(38, 'adiante'), orou: pw(38, 'orou'), rosto: pw(38, 'rosto'), terra: pw(38, 'terra'),
    voltou: pw(39, 'voltou'), encontrou: pw(39, 'encontrou'), dormindo: pw(39, 'dormindo'),
    pergunta: pw(40, 'pergunta'), pedro40: pw(40, 'pedro'), vigiar: pw(40, 'vigiar'), hora: pw(40, 'hora'),
    orem: pw(41, 'orem'), tentacao: pw(41, 'tentação'), espirito: pw(42, 'espírito'), pronto: pw(42, 'pronto'), carne: pw(42, 'carne'), fraca: pw(42, 'fraca'),
    tres43: pw(43, 'três'), vezes43: pw(43, 'vezes'),
    chegou: pw(44, 'chegou'), multidao: pw(44, 'multidão'), espadas: pw(44, 'espadas'), varas: pw(44, 'varas'),
    sacou: pw(45, 'sacou'), feriu: pw(45, 'feriu'), servo: pw(45, 'servo'), decepou: pw(46, 'decepou'), orelha46: pw(46, 'orelha'),
    nome: pw(47, 'nome'), malco: pw(47, 'malco'), prometido: pw(48, 'prometido'),
    guarde: pw(49, 'guarde'), espada49: pw(49, 'espada'),
    tocou: pw(50, 'tocou'), orelha50: pw(50, 'orelha'), curou: pw(50, 'curou'),
    todos51: pw(51, 'todos'), abandonaram: pw(51, 'abandonaram'), fugiram51: pw(51, 'fugiram'),
    jovem: pw(52, 'jovem'), lencol52: pw(52, 'lençol'), seguia: pw(52, 'seguia'),
    tentaram: pw(53, 'tentaram'), prende: pw(53, 'prendê-lo'),
    fugiu: pw(54, 'fugiu'), deixando: pw(54, 'deixando'), lencol54: pw(54, 'lençol'),
    todos55: pw(55, 'todos'), fugiram55: pw(55, 'fugiram'),
  };
  const C = { levou: T.levou - 0.12 };
  const rostoP = (t, o = {}) => ({ look: [0.7, 0.05], blink: piscar(t, 2.2), brow: [[-0.2, 0.25], [-0.2, 0.25]], curve: 0, mw: 20, ...o });
  const rostoJ = (t, o = {}) => ({ look: [-0.7, 0.1], blink: piscar(t, 3.1), brow: [[-0.3, 0.35], [-0.3, 0.35]], curve: -0.05, mw: 20, ...o });
  const LUA = 'pnRimF';
  // a vara (porrete) na mão de um guarda: prop do braço
  const vara = (ang) => (x, y) => { const a = (ang * PI) / 180, x2 = x + Math.cos(a) * 230, y2 = y + Math.sin(a) * 230; return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#6A4A2E" stroke-width="16" stroke-linecap="round"/>`; };
  // o jovem do lençol de linho (Marcos 14:51): só o lençol branco enrolado, de longe
  const JOVEM = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#EEE8DA', sash: null, shoe: '#5A3A22' };

  const scCartao = (t) => momento(t, T0, 3, 'O JARDIM');

  // ---------------------------------------------------------------- 37. Jesus leva os três e pede: "Fiquem aqui e vigiem comigo."
  function scLevou(t) {
    const { fundo, chao } = getsemani(t);
    let s = chao;
    const para = prog(t, T.pediu - 0.6, T.pediu), anda = (t - C.levou) * 6.5, dx = 300 * E.out(clamp((t - C.levou) / (T.pediu - C.levou)));
    const vira = E.inOut(prog(t, T.pediu - 0.2, T.pediu + 0.3)), maos = E.out(prog(t, T.vigiem - 0.35, T.vigiem));
    const andando = para < 1;
    [[560, 900, 0.82, TIAGO, 1], [380, 880, 0.78, JOAO, 2]].forEach(([x, y, k, c, i]) => { s += fig({ x: x + dx, y, s: k, c, t, noShadow: true, walk: andando ? anda + i : null, face: { look: [0.8, 0.1], blink: piscar(t, i + 3) } }).tudo; });
    s += figPedro({ x: 760 + dx, y: 940, s: 0.88, c: PEDRO, t, noShadow: true, walk: andando ? anda + 2.4 : null, face: rostoP(t, { look: [0.85, 0.05] }) }).tudo;
    s += fig({ x: 1060 + dx, y: 900, s: 0.84, c: JESUS, t, noShadow: true, flip: vira > 0.5, walk: andando ? anda : null, face: rostoJ(t, { look: [vira > 0.5 ? 0.8 : 0.6, 0.1], open: 0.3 * bocaDe(t, 37) * vira }),
      armR: { to: L2([104, -140], [190, -230], maos), hand: 'open' }, armL: { to: L2([-100, -140], [-170, -220], maos), hand: 'open' } }).tudo;
    s += ciscos(t, -200, -100, 2300, 1200, 16, 37, '#DDE4FF');
    const [cx, cy, z] = cmv(t, C.levou, at(38), [900, 580, 1.0], [1180, 560, 1.22]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 38. "Foi um pouco adiante e orou com o rosto em terra."
  // Em silhueta contra a lua: Jesus ajoelhado ao lado de uma pedra se curva até o rosto tocar o chão.
  function scOra(t) {
    const { fundo, chao } = getsemani(t, { luaX: 1120, luaY: 330, arvores: [[-200, 760, 2.4], [2000, 760, 2.4], [420, 650, 1.0]] });
    let f = fundo.replace(/r="44"/, 'r="44"') + `<circle cx="1120" cy="330" r="260" fill="url(#jzGlowW)" opacity="0.35"/>`;
    let s = chao + pedra(1240, 720, 260, 120, '#2A3026', 5);
    const curva_ = kf(t, [[at(38), 8], [T.orou - 0.3, 14], [T.rosto, 40, E.inOut], [T.terra + 0.3, 62, E.inOut]]);
    const J = sentado({ x: 1040, y: 720, s: 0.72, c: JESUS, t, lean: curva_, tilt: 10 + curva_ * 0.25, bob: resp(t, 1) * 1.5, face: { blink: 1, look: [0, 0.5] },
      armR: { to: L2([110, -120], [200, -60], prog(t, T.rosto - 0.2, T.terra)), hand: 'mitt' }, armL: { to: L2([-60, -150], [150, -80], prog(t, T.rosto - 0.2, T.terra)), hand: 'mitt' } });
    s += sil(J.tudo, { op: 0.88, rim: LUA, dx: -4, dy: -5 });
    s += ciscos(t, 600, 200, 1000, 600, 14, 38, '#DDE4FF');
    const [cx, cy, z] = cmv(t, at(38), at(39), [1060, 520, 1.15], [1080, 560, 1.4]);
    return O_(V2(f, s, cx, cy, z, 0, 0, 0.25), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 39. "Quando voltou, encontrou os três dormindo."
  // os três deitados ao pé de uma oliveira (deita), de olhos fechados, respirando; Jesus chega pela direita e para
  function dormem(t, o = {}) {
    const acorda = o.acorda || 0;
    let s = '';
    const dorme = (i) => ({ blink: 1, look: [0, 0], curve: 0.1, brow: [[0, 0.1], [0, 0.1]] });
    s += deita({ c: JOAO, s: 0.62, t, face: dorme(2), tilt: 8, armL: { to: [-60, -170] }, armR: { to: [60, -150] } }, -90, 560, 800 + Math.sin(t * 1.3) * 2, 0.64 * (1 + 0.015 * Math.sin(t * 1.3)), 1.06).tudo;
    s += deita({ c: TIAGO, s: 0.62, t, face: dorme(1), tilt: -6, armL: { to: [-60, -170] }, armR: { to: [60, -150] } }, -95, 980, 815 + Math.sin(t * 1.2 + 1) * 2, 0.64 * (1 + 0.015 * Math.sin(t * 1.2 + 1)), 1.06).tudo;
    if (!o.semPedro) s += deita({ pedro: true, c: PEDRO, s: 0.66, t, face: { ...dorme(0), blink: 1 - acorda }, tilt: 10, armL: { to: [-60, -170] }, armR: { to: [60, -150] } }, -88, 1360, 830 + Math.sin(t * 1.4 + 2) * 2, 0.64 * (1 + 0.015 * Math.sin(t * 1.4 + 2)), 1.06).tudo;
    return s;
  }
  function scDormindo(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[300, 760, 2.0], [1960, 740, 2.4], [1200, 650, 1.0]] });
    let s = chao + dormem(t);
    const chega = E.out(prog(t, T.voltou - 0.4, T.encontrou + 0.2)), andando = chega > 0.01 && chega < 0.99;
    s += fig({ x: lerp(2050, 1700, chega), y: 860, s: 0.85, c: JESUS, t, flip: true, noShadow: true, walk: andando ? (t - T.voltou) * 6.5 : null, face: rostoJ(t, { look: [-0.6, 0.6], curve: -0.25 }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    s += `<g opacity="0.6">${ciscos(t, -200, -100, 2300, 1200, 14, 39, '#DDE4FF')}</g>`;
    const [cx, cy, z] = cmv(t, at(39), at(40), [1050, 640, 1.05], [1150, 680, 1.25]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 40. "Vocês não puderam vigiar comigo nem por uma hora?"
  // Pedro acorda e senta, tonto; Jesus de pé fala com ele
  function scAcorda(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[300, 760, 2.0], [1960, 740, 2.4]] });
    let s = chao + dormem(t, { semPedro: true });
    const k = E.inOut(prog(t, T.pergunta - 0.2, T.pedro40 + 0.4));
    s += sentado({ x: 1260, y: 900, s: 0.92, c: PEDRO, pedro: true, t, k, lean: lerp(30, 4, k), bob: resp(t) * 1.5,
      face: rostoP(t, { look: [0.75, -0.3], lid: lerp(0.9, 0.35, k), blink: t < T.pergunta ? 1 : piscar(t, 1.5), brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.2 }), armL: { to: [-90, -150] }, armR: { to: L2([90, -150], [70, -330], pulso(t, T.pedro40 + 0.2, 1.2)), hand: 'mitt' } }).tudo;
    s += fig({ x: 1640, y: 960, s: 1.0, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.75, 0.45], open: 0.3 * bocaDe(t, 40), brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.2 }), armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [180, -210], prog(t, T.vigiar - 0.3, T.vigiar)), hand: 'open' } }).tudo;
    const [cx, cy, z] = cmv(t, at(40), at(41), [1300, 600, 1.2], [1420, 560, 1.45]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 41. "Vigiem e orem para que não caiam em tentação."
  function scVigiem(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[300, 760, 2.0], [1960, 740, 2.4]] });
    let s = chao;
    s += fig({ x: 1100, y: 1180, s: 1.5, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2.5, squash: 0.01 * resp(t, 1), face: rostoJ(t, { look: [-0.6, 0.35], open: 0.3 * bocaDe(t, 41), brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.1 }),
      armL: { to: [-100, -140] }, armR: { to: L2([104, -140], [150, -236], E.inOut(prog(t, T.orem - 0.4, T.orem))), hand: 'open', bend: 'dentro' } }).tudo;
    const [cx, cy, z] = cmv(t, at(41), at(42), [1060, 520, 1.05], [1080, 500, 1.18]);
    return O_(V2(fundo, sil(s, { op: 0.12, rim: LUA, dx: 5, dy: -4 }), cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 42. "O espírito está pronto, mas a carne é fraca."
  // Pedro sentado, de perto: em "pronto" ergue o rosto, firme; em "carne é fraca" as pálpebras pesam e a cabeça tomba
  function scCarne(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[300, 760, 2.0], [1960, 740, 2.4]] });
    const firme = E.out(prog(t, T.pronto - 0.2, T.pronto + 0.2)) * (1 - E.inOut(prog(t, T.carne - 0.1, T.carne + 0.3)));
    const pesa = E.inOut(prog(t, T.carne, T.fraca + 0.5)), cochila = pesa * (0.5 + 0.5 * Math.sin((t - T.carne) * 3));
    let s = chao + sentado({ x: 900, y: 1000, s: 1.3, c: PEDRO, pedro: true, t, bob: resp(t) * 2 + 10 * cochila, lean: 3 + 6 * cochila, tilt: lerp(-2, 12, cochila) - 4 * firme,
      face: rostoP(t, { look: [0.2, lerp(0, 0.6, pesa)], lid: lerp(0.15, 0.85, pesa) - 0.1 * firme, blink: pesa > 0.9 ? 1 : piscar(t, 1.2), brow: [[0.3 * firme, 0.2], [0.3 * firme, 0.2]], curve: -0.1 }),
      armL: { to: [-90, -150] }, armR: { to: [90, -150] } }).tudo;
    const [cx, cy, z] = cmv(t, at(42), at(43), [930, 520, 1.12], [920, 540, 1.3]);
    return O_(V2(fundo, sil(s, { op: 0.1, rim: LUA, dx: 5, dy: -4 }), cx, cy, z, 0, 0, 0.3), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 43. "Isso aconteceu três vezes.": a lua anda depressa (o tempo passando) e Jesus
  // aparece três vezes de pé junto dos três, cada vez num clarão
  function scTresVezes(t) {
    const u = prog(t, at(43), at(44));
    const { fundo, chao } = getsemani(t, { luaX: lerp(700, 1700, u), luaY: lerp(260, 120, u) - 80 * Math.sin(PI * u), arvores: [[300, 760, 2.0], [1960, 740, 2.4], [1200, 650, 1.0]] });
    let s = chao + dormem(t);
    [T.tres43 - 0.3, T.tres43 + 0.25, T.vezes43 + 0.3].forEach((tk, i) => { const op = pulso(t, tk, 0.55); if (op > 0.02) s += OP(op, fig({ x: 1700 - 120 * i, y: 860, s: 0.85, c: JESUS, t, flip: true, noShadow: true, face: rostoJ(t, { look: [-0.6, 0.6], curve: -0.25 }) }).tudo); });
    const [cx, cy, z] = cmv(t, at(43), at(44), [1000, 560, 0.98], [1080, 600, 1.08]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }

  // ---------------------------------------------------------------- 44. "Então chegou a multidão, com espadas e varas."
  // as tochas aparecem entre as árvores e vêm chegando; os guardas com espadas e varas; Jesus de pé, de frente para eles
  function multidaoTochas(t, chega, x0 = -500) {
    let s = '';
    for (let i = 0; i < 9; i++) { const x = x0 + i * 120 + 420 * chega + Math.sin(i * 2.1) * 30, y = 800 + (i % 3) * 30; s += guardaTocha(x, y, 0.62 + (i % 3) * 0.04, t + i * 0.3, i, {}); }
    return s;
  }
  function scMultidao(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [1960, 740, 2.4], [700, 650, 1.1]] });
    const chega = E.out(prog(t, at(44), at(45)));
    let s = chao + brilho(200 + 400 * chega, 620, 900, 0.7 * clamp(chega * 2), 'pnLuzQ') + multidaoTochas(t, chega);
    // os da frente, maiores: espada e vara erguidas
    [[-40, 0, espada(-60)], [180, 2, vara(-70)], [360, 1, espada(-50)]].forEach(([x, i, pr], j) => {
      const ergue = E.out(prog(t, (j === 1 ? T.varas : T.espadas) - 0.2, (j === 1 ? T.varas : T.espadas) + 0.15));
      s += fig({ x: x + 360 * chega, y: 1000, s: 0.95, c: GUARDA(i), t, noShadow: true, walk: chega < 0.98 ? (t - at(44)) * 6 + j : null, face: { look: [0.8, 0], blink: piscar(t, i), brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.3 },
        armR: { to: L2([104, -140], [150, -300], ergue), hand: 'fist', prop: pr }, armL: { to: [-100, -140] } }).tudo;
    });
    s += fig({ x: 1360, y: 960, s: 0.95, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [-0.8, 0.05], curve: -0.1 }) }).tudo;
    s += figPedro({ x: 1640, y: 1000, s: 0.98, c: PEDRO, t, flip: true, noShadow: true, bob: resp(t) * 2, face: rostoP(t, { look: [-0.85, 0], wide: 0.4, brow: [[-0.3, 0.5], [-0.3, 0.5]] }) }).tudo;
    s += calor(1300, 600, 500, 0.35 * chega);
    const [cx, cy, z] = cmv(t, at(44), at(45), [900, 560, 1.12], [1000, 560, 1.0]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 45-46. o golpe, de lado. Sem sangue: a ponta para na orelha.
  // Pedro à esquerda (de frente, olhando para a direita) saca a espada em "sacou" e golpeia em "feriu"; Malco à direita
  // leva a mão à orelha e recua; os guardas se assustam.
  const PX = 700, PY = 1100, PS = 1.1;
  function golpe(t) {
    const tg = T.feriu + 0.05, t0 = T.sacou;
    const mao = kf2(t, [[t0 - 0.3, [70, -150]], [t0 + 0.25, [150, -300], EZ.out], [tg - 0.3, [120, -470], E.inOut], [tg - 0.06, [110, -468]], [tg + 0.06, [100, -330], EZ.snap], [tg + 0.6, [110, -300]], [tg + 1.6, [120, -260]]]);
    const ang = kf(t, [[t0, 100], [t0 + 0.25, -40], [tg - 0.3, -100], [tg - 0.06, -108], [tg + 0.06, -10, EZ.snap], [tg + 0.6, 10], [tg + 1.6, 40]]);
    const lean = kf(t, [[tg - 0.3, -3], [tg + 0.06, 6, EZ.snap], [tg + 1.2, 2]]);
    return { mao, ang, lean, tg };
  }
  function cenaGolpe(t, o = {}) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4], [1000, 650, 1.1]] });
    const m = golpe(t), tg = m.tg, dor = E.out(prog(t, tg + 0.04, tg + 0.3));
    let s = chao + brilho(1000, 600, 1100, 0.55, 'pnLuzQ') + multidaoTochas(t, 1, 600);
    const sus = -10 * pulso(t, tg + 0.05, 0.35);
    s += fig({ x: 1560, y: 1000 + sus, s: 0.95, c: GUARDA(0), t, flip: true, noShadow: true, face: { look: [-0.8, 0], wide: 0.5 * dor, brow: [[-0.4 * dor, 0.5], [-0.4 * dor, 0.5]], blink: piscar(t, 2) }, armR: { to: [150, -300], hand: 'fist', prop: espada(-60) } }).tudo;
    // Malco
    s += fig({ x: 1180 + 50 * dor, y: 1100, s: 1.05, c: MALCO, t, flip: true, noShadow: true, lean: 10 * dor, bob: resp(t, 3) * 2,
      face: { look: [lerp(0.8, 0.2, dor), 0.05], blink: dor > 0.5 ? 0.35 : piscar(t, 5), wide: lerp(0.2, 0.6, dor), brow: [[-0.6 * dor, 0.3 + 0.3 * dor], [-0.6 * dor, 0.3 + 0.3 * dor]], curve: -0.5 * dor, mouth: dor > 0.5 ? 'o' : null, open: 0.3 * dor, mw: 22 },
      armR: { to: L2([112, -150], [96, -418], E.out(dor)), hand: dor > 0.5 ? 'open' : 'mitt' }, armL: { to: L2([-100, -150], [-160, -240], dor), hand: 'open' } }).tudo;
    // Pedro, com a espada (o brilho da lâmina quando sai da bainha)
    const brilhoE = pulso(t, T.sacou + 0.2, 0.45);
    s += figPedro({ x: PX, y: PY, s: PS, c: PEDRO, t, noShadow: true, lean: m.lean, bob: resp(t) * 3 + 8 * pulso(t, tg - 0.3, 0.3), tilt: kf(t, [[tg - 0.3, -4], [tg + 0.06, 6, EZ.snap], [tg + 1, 2]]),
      face: rostoP(t, { look: [0.85, 0], brow: [[0.75, 0.1], [0.75, 0.1]], curve: -0.4, open: 0.25 * pulso(t, tg, 0.5), mw: 22 }),
      armR: { to: m.mao, hand: 'fist', prop: espada(m.ang, brilhoE * 0.9) }, armL: { to: kf2(t, [[tg - 0.3, [-110, -150]], [tg + 0.06, [-160, -220], EZ.snap], [tg + 1.2, [-120, -160]]]) } }).tudo;
    // o impacto: uma estrela de luz na orelha
    const imp = pulso(t, tg + 0.05, 0.22), ix = 1180 - 100 * 1.05 + 4, iy = 1100 - 398 * 1.05 + 4;
    if (imp > 0.01) s += brilho(ix, iy, 170, 0.9 * imp, 'jzGlowW') + `<path d="M ${f1(ix)} ${f1(iy - 70 * imp)} L ${f1(ix + 14)} ${f1(iy - 14)} L ${f1(ix + 70 * imp)} ${f1(iy)} L ${f1(ix + 14)} ${f1(iy + 14)} L ${f1(ix)} ${f1(iy + 70 * imp)} L ${f1(ix - 14)} ${f1(iy + 14)} L ${f1(ix - 70 * imp)} ${f1(iy)} L ${f1(ix - 14)} ${f1(iy - 14)} Z" fill="#FFFFFF" opacity="${r3(imp)}"/>`;
    s += calor(800, 520, 400, 0.4) + calor(1180, 560, 300, 0.35);
    return { fundo, s, tg };
  }
  function scGolpe(t) {
    const { fundo, s, tg } = cenaGolpe(t);
    const flash = prog(t, tg + 0.05, tg + 0.08) * (1 - prog(t, tg + 0.08, tg + 0.35));
    const [cx, cy, z] = cmv(t, at(45), tg - 0.1, [960, 560, 1.05], [940, 560, 1.15]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, tg + 0.02, 0.1), ...tremor(t, tg + 0.06, 20, 0.45), 0.3) + clarao(flash * 0.35), { vig: 1.5 });
  }
  function scOrelha(t) {
    const { fundo, s } = cenaGolpe(t);
    const [cx, cy, z] = cmv(t, at(46), at(47), [1100, 560, 1.25], [1160, 540, 1.38]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 47. "João guardou até o nome do homem: Malco."
  const rostoMalco = (t, o = {}) => ({ look: [-0.5, 0.1], blink: piscar(t, 4), wide: 0.35, brow: [[-0.6, 0.55], [-0.6, 0.55]], curve: -0.45, mw: 22, ...o });
  function scMalco(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4]] });
    let s = chao + brilho(500, 500, 900, 0.6, 'pnLuzQ') + guardaTocha(380, 860, 0.8, t, 3, {}) + guardaTocha(1600, 880, 0.8, t, 4, { flip: true });
    s += fig({ x: 980, y: 1250, s: 1.7, c: MALCO, t, flip: true, noShadow: true, bob: resp(t, 3) * 3, tilt: 6, face: rostoMalco(t), armR: { to: [96, -418], hand: 'open' }, armL: { to: [-100, -150] } }).tudo + calor(860, 520, 380, 0.45);
    const [cx, cy, z] = cmv(t, at(47), at(48), [970, 520, 1.05], [960, 500, 1.2]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.malco, 0.04), 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 48. "Pedro estava fazendo o que tinha prometido."
  // Pedro de baixo para cima, com a espada erguida, à luz das tochas
  function scPrometido(t) {
    const { fundo, chao } = getsemani(t, { y: 760, arvores: [[-200, 860, 2.4], [2000, 860, 2.4]] });
    let s = chao + brilho(1300, 400, 900, 0.6, 'pnLuzQ');
    const P = { x: 960, y: 1300, s: 1.6, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, lean: -2, tilt: -4,
      face: rostoP(t, { look: [0.4, -0.2], brow: [[0.7, 0.1], [0.7, 0.1]], curve: -0.3, mw: 22 }), armR: { to: [130, -470], hand: 'fist', prop: espada(-80, 0.6 + 0.4 * Math.sin(t * 3)) }, armL: { to: [-130, -200], hand: 'fist' } };
    s += sil(figPedro(P).tudo, { op: 0.15, rim: 'pnRimQ', dx: 6, dy: -4 }) + calor(1080, 560, 420, 0.5);
    const [cx, cy, z] = cmv(t, at(48), at(49), [960, 600, 1.0], [960, 540, 1.15]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.prometido, 0.04), 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 49. "Mas Jesus disse: Guarde a espada!"
  function scGuarde(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4], [1000, 650, 1.1]] });
    let s = chao + brilho(1000, 600, 1100, 0.5, 'pnLuzQ') + multidaoTochas(t, 1, 700);
    const ergue = E.out(prog(t, T.guarde - 0.3, T.guarde + 0.05)), baixa = E.inOut(prog(t, T.espada49, T.espada49 + 0.8));
    s += fig({ x: 1320, y: 1060, s: 1.1, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2, lean: -2 * ergue,
      face: rostoJ(t, { look: [-0.85, 0.05], open: 0.35 * bocaDe(t, 49), brow: [[0.3 * ergue, 0.2], [0.3 * ergue, 0.2]], curve: -0.15 }), armR: { to: L2([104, -140], [236, -250], ergue), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += figPedro({ x: 640, y: 1100, s: 1.15, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, tilt: 3 * baixa,
      face: rostoP(t, { look: [0.85, 0], brow: [[lerp(0.7, -0.4, ergue), 0.3], [lerp(0.7, -0.4, ergue), 0.3]], curve: -0.3, wide: 0.3 * ergue }),
      armR: { to: L2([130, -400], [70, -150], baixa), hand: 'fist', prop: espada(lerp(-80, 95, baixa)) }, armL: { to: [-110, -160] } }).tudo;
    const [cx, cy, z] = cmv(t, at(49), at(50), [1000, 540, 1.1], [960, 540, 1.18]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.guarde, 0.04), 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 50. "Jesus tocou na orelha do homem e o curou." (Lucas 22:51)
  function scCura(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4]] });
    let s = chao + brilho(600, 500, 900, 0.5, 'pnLuzQ') + guardaTocha(260, 860, 0.75, t, 5, {});
    const toca = E.inOut(prog(t, T.tocou - 0.5, T.tocou + 0.05)), cura = E.out(prog(t, T.curou - 0.1, T.curou + 0.5)), luz = pulso(t, T.tocou, 1.6);
    s += fig({ x: 840, y: 1100, s: 1.05, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJ(t, { look: [0.8, -0.1], curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]] }),
      armR: { to: L2([104, -140], [228, -396], toca), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    const rm = rostoMalco(t, { look: [lerp(-0.2, -0.8, cura), lerp(0.1, -0.05, cura)], wide: lerp(0.35, 0.7, cura), brow: [[lerp(-0.6, -0.1, cura), lerp(0.55, 0.75, cura)], [lerp(-0.6, -0.1, cura), lerp(0.55, 0.75, cura)]], curve: lerp(-0.45, 0.05, cura), mouth: cura > 0.5 ? 'o' : null, open: 0.2 * cura });
    s += fig({ x: 1200, y: 1100, s: 1.05, c: MALCO, t, flip: true, noShadow: true, bob: resp(t, 3) * 2, tilt: lerp(6, 0, cura), lean: lerp(4, -3, cura), face: rm,
      armR: { to: L2([96, -418], [130, -220], toca), hand: 'open' }, armL: { to: L2([-100, -150], [-140, -220], cura), hand: 'open' } }).tudo;
    const ox = 1200 - 100 * 1.05, oy = 1100 - 398 * 1.05;
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(ox, oy, 240, 0.7 * luz, 'jzGlowW')}</g>` + ciscos(t, ox - 120, oy - 160, 240, 260, 10, 50, '#FFF6D0');
    const [cx, cy, z] = cmv(t, at(50), at(51), [1000, 540, 1.15], [1060, 500, 1.4]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 51. "Então todos o abandonaram e fugiram." (Marcos 14:50)
  function scFogem(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 760, 2.4], [2000, 760, 2.4], [1000, 650, 1.1]] });
    let s = chao + brilho(1000, 600, 900, 0.55, 'pnLuzQ') + multidaoTochas(t, 1, 500);
    const corre = prog(t, T.fugiram51 - 0.9, at(52)), cr = (t - T.fugiram51 + 0.9) * 13;
    // Jesus no meio, os guardas o seguram pelos braços (a mão no braço dele, não cruzando a barriga)
    s += fig({ x: 980, y: 940, s: 0.85, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 1.5, face: rostoJ(t, { look: [0, 0.3], curve: -0.2 }), armL: { to: [-80, -120] }, armR: { to: [80, -120] } }).tudo;
    s += fig({ x: 800, y: 950, s: 0.85, c: GUARDA(1), t, noShadow: true, face: { look: [0.6, 0], brow: [[0.6, 0.1], [0.6, 0.1]] }, armR: { to: [128, -232], hand: 'fist' } }).tudo;
    s += fig({ x: 1160, y: 950, s: 0.85, c: GUARDA(2), t, flip: true, noShadow: true, face: { look: [-0.6, 0], brow: [[0.6, 0.1], [0.6, 0.1]] }, armR: { to: [128, -232], hand: 'fist' } }).tudo;
    // os discípulos correndo para longe (de costas), cada um para um lado
    [[560, 1060, -1, TIAGO, 0], [1400, 1060, 1, JOAO, 1], [300, 1120, -1, DISC(5), 2], [1700, 1120, 1, DISC(3), 3]].forEach(([x, y, sd, c, i]) => {
      if (corre <= 0) return;
      const k = E.in(corre), xx = x + sd * 900 * k, yy = y - 280 * k, sc = lerp(0.95, 0.5, k);
      s += costas({ x: xx, y: yy, s: sc, c, t, noShadow: true, walk: cr + i, lean: sd * 8, armL: { to: [-125, -165 - 45 * Math.sin(cr + i)] }, armR: { to: [125, -165 + 45 * Math.sin(cr + i)] } }).tudo;
    });
    const [cx, cy, z] = cmv(t, at(51), at(52), [980, 600, 1.15], [980, 580, 0.98]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 52-54. o jovem do lençol (Marcos 14:51-52), de longe e com recato
  function cortejo(t, x0) {
    let s = '';
    for (let i = 0; i < 6; i++) s += guardaTocha(x0 + i * 110, 760 + (i % 2) * 14, 0.42, t + i * 0.4, i, { flip: true });
    s += figP(x0 + 280, 770, 0.42, JESUS, t, { olhar: -0.5 });
    return s;
  }
  function scJovem(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 800, 2.4], [1500, 700, 1.4], [2050, 780, 2.2], [500, 660, 1.0]] });
    const anda = (t - at(52)) * 30;
    let s = chao + brilho(700 - anda, 640, 700, 0.5, 'pnLuzQ') + cortejo(t, 420 - anda);
    s += fig({ x: 1500 - anda * 1.1, y: 880, s: 0.62, c: JOVEM, t, flip: true, noShadow: true, walk: (t - at(52)) * 6, face: { look: [-0.8, 0], blink: piscar(t, 6) }, armL: { to: [-70, -190], hand: 'mitt' }, armR: { to: [60, -200], hand: 'mitt', front: true } }).tudo;
    const [cx, cy, z] = cmv(t, at(52), at(53), [1100, 620, 1.0], [1000, 620, 1.15]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.6 });
  }
  function scPrende(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 800, 2.4], [2050, 780, 2.2]] });
    let s = chao + brilho(700, 600, 700, 0.5, 'pnLuzQ');
    const agarra = E.out(prog(t, T.prende - 0.35, T.prende)), puxa = E.inOut(prog(t, T.prende, at(54)));
    s += fig({ x: 760, y: 1000, s: 1.0, c: GUARDA(4), t, noShadow: true, lean: 6 * agarra, face: { look: [0.8, 0], brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.3 }, armR: { to: L2([104, -140], [262, -250], agarra), hand: agarra > 0.8 ? 'fist' : 'open' }, armL: { to: [-110, -160] } }).tudo;
    s += guardaTocha(520, 960, 0.8, t, 2, {});
    s += fig({ x: 1180 + 40 * puxa, y: 1000, s: 0.95, c: JOVEM, t, flip: true, noShadow: true, lean: -8 * puxa, face: { look: [0.8, 0], wide: 0.6, brow: [[-0.5, 0.6], [-0.5, 0.6]], curve: -0.3, blink: piscar(t, 6) }, armL: { to: [-140, -200], hand: 'open' }, armR: { to: [70, -220], hand: 'mitt', front: true } }).tudo;
    const [cx, cy, z] = cmv(t, at(53), at(54), [980, 560, 1.15], [1000, 540, 1.3]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.prende, 0.04), 0, 0, 0.3), { vig: 1.55 });
  }
  // o guarda fica com o lençol vazio na mão; longe, no escuro, o vulto corre entre as árvores
  const lencol = (x, y) => `<path d="M ${f1(x - 20)} ${f1(y)} C ${f1(x - 70)} ${f1(y + 80)} ${f1(x - 60)} ${f1(y + 200)} ${f1(x - 90)} ${f1(y + 300)} L ${f1(x + 70)} ${f1(y + 310)} C ${f1(x + 50)} ${f1(y + 200)} ${f1(x + 40)} ${f1(y + 90)} ${f1(x + 20)} ${f1(y)} Z" fill="#EEE8DA" ${stk(5)}/><path d="M ${f1(x - 30)} ${f1(y + 60)} Q ${f1(x - 20)} ${f1(y + 180)} ${f1(x - 50)} ${f1(y + 290)} M ${f1(x + 15)} ${f1(y + 50)} Q ${f1(x + 25)} ${f1(y + 170)} ${f1(x + 20)} ${f1(y + 300)}" fill="none" stroke="#C9C0AC" stroke-width="5"/>`;
  function scLencol(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 800, 2.4], [1300, 680, 1.3], [1750, 700, 1.4], [2100, 780, 2.2]] });
    let s = chao + brilho(600, 600, 700, 0.5, 'pnLuzQ');
    const vai = prog(t, at(54), at(55) + 0.3);
    s += figP(lerp(1320, 1720, vai), 700 - 30 * vai, 0.26, JOVEM, t, { sil: '#0B0D0B', bob: -Math.abs(Math.sin(t * 13)) * 8 });
    s += fig({ x: 820, y: 1060, s: 1.1, c: GUARDA(4), t, noShadow: true, bob: resp(t, 4) * 2, face: { look: [0.7, -0.1], wide: 0.4, brow: [[-0.2, 0.5], [-0.2, 0.5]], curve: -0.2, blink: piscar(t, 2) },
      armR: { to: [230, -330], hand: 'fist', front: true, prop: (x, y) => lencol(x, y + 10) }, armL: { to: [-110, -160] } }).tudo;
    s += calor(800, 600, 360, 0.4);
    const [cx, cy, z] = cmv(t, at(54), at(55), [1000, 560, 1.2], [1100, 560, 1.05]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 55. "Todos fugiram.": Jesus sozinho entre as tochas, de longe
  function scSozinho(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[-200, 800, 2.4], [400, 700, 1.4], [1600, 690, 1.3], [2100, 800, 2.4]] });
    let s = chao + brilho(980, 680, 800, 0.6, 'pnLuzQ');
    for (let i = 0; i < 7; i++) { const a = (i / 7) * 2 * PI, x = 980 + Math.cos(a) * 300, y = 780 + Math.sin(a) * 60; s += guardaTocha(x, y, 0.5, t + i * 0.4, i, { flip: x > 980 }); }
    s += figP(980, 790, 0.52, JESUS, t, { olhar: 0 });
    const [cx, cy, z] = cmv(t, at(55), T1 + 0.5, [980, 640, 1.5], [980, 620, 1.0], E.out);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.7 });
  }

  const cenas = [
    { a: T0, b: C.levou, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.levou, b: at(38), f: scLevou, ref: [[seg(37), 'Mateus 26:37-38']], cut: true },
    { a: at(38), b: at(39), f: scOra, ref: [[seg(38), 'Mateus 26:39']], cut: true },
    { a: at(39), b: at(40), f: scDormindo, ref: [[seg(39), 'Mateus 26:40']], cut: true },
    { a: at(40), b: at(41), f: scAcorda, ref: null, cut: true },
    { a: at(41), b: at(42), f: scVigiem, ref: [[seg(41), 'Mateus 26:41']], cut: true },
    { a: at(42), b: at(43), f: scCarne, ref: null, cut: true },
    { a: at(43), b: at(44), f: scTresVezes, ref: [[seg(43), 'Mateus 26:44']], cut: true },
    { a: at(44), b: at(45), f: scMultidao, ref: [[seg(44), 'Mateus 26:47']], cut: true },
    { a: at(45), b: at(46), f: scGolpe, ref: [[seg(45), 'João 18:10']], cut: true },
    { a: at(46), b: at(47), f: scOrelha, ref: null },
    { a: at(47), b: at(48), f: scMalco, ref: null, cut: true },
    { a: at(48), b: at(49), f: scPrometido, ref: null, cut: true },
    { a: at(49), b: at(50), f: scGuarde, ref: [[seg(49), 'João 18:11']], cut: true },
    { a: at(50), b: at(51), f: scCura, ref: [[seg(50), 'Lucas 22:51']], cut: true },
    { a: at(51), b: at(52), f: scFogem, ref: [[seg(51), 'Marcos 14:50']], cut: true },
    { a: at(52), b: at(53), f: scJovem, ref: [[seg(52), 'Marcos 14:51-52']], cut: true },
    { a: at(53), b: at(54), f: scPrende, ref: null, cut: true },
    { a: at(54), b: at(55), f: scLencol, ref: null, cut: true },
    { a: at(55), b: T1, f: scSozinho, ref: null, cut: true },
  ];
  const tg = T.feriu + 0.05;
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5],
    [C.levou - 0.1, 'whoosh2', 0.3], [C.levou, 'vento_a', 0.2, at(44) - C.levou], [C.levou, 'folhas', 0.18, at(39) - C.levou], [C.levou + 0.2, 'passos_terra', 0.3], [T.pediu - 0.2, 'pano', 0.28],
    [at(38) - 0.1, 'whoosh2', 0.28], [T.rosto, 'pano', 0.25],
    [at(39) - 0.1, 'whoosh2', 0.28], [T.voltou - 0.3, 'passos_terra', 0.28],
    [at(40) - 0.05, 'whoosh2', 0.22], [T.pergunta, 'pano', 0.3],
    [at(41) - 0.05, 'whoosh2', 0.22], [at(42) - 0.05, 'whoosh2', 0.22], [T.carne, 'coracao', 0.3],
    [at(43) - 0.1, 'whoosh2', 0.3], [T.tres43 - 0.3, 'whoosh2', 0.3], [T.tres43 + 0.25, 'whoosh2', 0.3], [T.vezes43 + 0.3, 'whoosh2', 0.3],
    [at(44) - 0.1, 'whoosh2', 0.3], [at(44), 'tocha', 0.4, at(51) + 2 - at(44)], [at(44), 'passos_b', 0.4], [at(44), 'multidao', 0.22, at(45) - at(44)], [T.espadas - 0.1, 'espada', 0.45],
    [at(45) - 0.1, 'whoosh2', 0.3], [T.sacou + 0.05, 'espada', 0.62], [tg - 0.12, 'whoosh2', 0.55], [tg + 0.05, 'corte', 0.7], [tg + 0.12, 'agarra', 0.45],
    [at(47) - 0.1, 'whoosh2', 0.3], [T.malco, 'sino_grave', 0.28],
    [at(48) - 0.1, 'whoosh2', 0.3], [T.prometido, 'tinido_a', 0.3],
    [at(49) - 0.1, 'whoosh2', 0.3], [T.guarde, 'baque', 0.32], [T.espada49 + 0.5, 'espada', 0.35],
    [at(50) - 0.1, 'whoosh2', 0.28], [T.tocou, 'ceu_abre', 0.3],
    [at(51) - 0.1, 'whoosh2', 0.3], [T.fugiram51 - 0.9, 'corrida', 0.5],
    [at(52) - 0.1, 'whoosh2', 0.3], [at(52), 'passos_b', 0.25],
    [at(53) - 0.1, 'whoosh2', 0.3], [T.prende - 0.1, 'agarra', 0.45], [T.prende, 'pano', 0.45],
    [at(54) - 0.1, 'whoosh2', 0.3], [T.fugiu, 'corrida', 0.3], [T.deixando, 'pano', 0.35],
    [at(55) - 0.1, 'whoosh2', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 5
// Bloco 5: a pausa rápida, com a chamada do app (frases 56 a 60), de LIMITES[4] a LIMITES[5].
// Mesmo desenho da pausa do longo do Pilatos: a última cena do bloco 4 congela em sépia com o sinal de pausa; a pessoa
// de hoje, na sala, tira o celular do bolso; o celular de perto, com o app montando o plano; o símbolo de link; os sete
// selos numa fila: 1, 2 e 3 acesos, 4 a 7 tracejados pulsando em "quatro"; o 7º cresce e brilha em "último" e "tudo".
const BLOCO_5 = (() => {
  const T0 = LIMITES[4], T1 = LIMITES[5];
  const T57 = pw(57, 'aplicativo') - 0.2;
  const T = { quatro: pw(59, 'quatro'), ultimo: pw(60, 'último'), muda: pw(60, 'muda'), tudo: pw(60, 'tudo') };

  // ---------------------------------------------------------------- 56. "Mas antes, uma pausa rápida."
  function neutro(t) {
    const { fundo, chao } = getsemani(t);
    return O_(V2(fundo, chao, 960, 540, 1.05, 0, 0, 0.3), { vig: 1.4 });
  }
  function scPausa(t) {
    const congela = typeof BLOCO_4 === 'undefined' ? null : BLOCO_4.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    const z = 1 + 0.035 * E.inOut(prog(t, T0, at(57)));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- 57. "Se você quer ler a Bíblia todo dia..." e o app
  // Na sala, a pessoa olha a Bíblia fechada no sofá, coça a cabeça (não sabe por onde começar) e tira o celular.
  function biblia(x, y, s) {
    return G(x, y, s, `<rect x="-90" y="-26" width="180" height="52" rx="8" fill="#5A2E2A" ${stk(6)}/><rect x="-80" y="-18" width="160" height="10" fill="#EFE6D2"/><path d="M -10 -24 L -10 26 M 10 -24 L 10 26" stroke="#C9A45A" stroke-width="5"/>`);
  }
  function scSofa(t) {
    const tc = pw(57, 'começar'), ts = pw(57, 'sabe'), coca = E.inOut(prog(t, ts - 0.45, ts + 0.1)) * (1 - E.inOut(prog(t, tc - 0.3, tc + 0.1)));
    const tira = E.inOut(prog(t, tc + 0.05, tc + 0.55));
    // a mão sobe pelo lado da cabeça e coça em cima (antes subia em linha reta pela frente do rosto)
    let s = salaHoje(t) + biblia(1290, 652, 0.9);
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)];
    s += fig({ x: 1000, y: 880, s: 1.05, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: tira > 0.3 ? [lerp(0.6, 0.15, tira), lerp(0.4, 1, tira)] : [0.85, 0.55], lid: 0.2 * tira, curve: lerp(-0.25, 0.15, tira), brow: tira > 0.3 ? [[-0.2, 0.3], [-0.2, 0.3]] : [[0.4, 0.5], [-0.3, 0.2]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: tira > 0.05 ? (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) : null },
      armL: { to: coca < 0.5 ? L2([-70, -200], [-175, -330], coca * 2) : L2([-175, -330], [-112, -470], coca * 2 - 1), hand: 'mitt', front: true } }).tudo;
    return O_(cam(s, 1020, 560, 1.12 + 0.1 * prog(t, at(57), T57)), { vig: 0.9 });
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T57 + 0.1));
    return O_(cam(s, 960, 520, 1 + 0.05 * prog(t, T57, at(58))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 58. "O link tá na descrição."
  function scLink(t) {
    const t0 = at(58), vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.25, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.65, t0 + 0.9));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 640, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, T57 + 0.1));
    if (lk > 0.01) s += brilho(1370, 470, 380, 0.55 * clamp(lk)) + G(1370, 470, lk * pulsa, elos(clamp(lk * 2)));
    return O_(cam(s, 960, 520, 1.05 - 0.04 * E.out(prog(t, t0, at(59)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 59-60. "Agora faltam quatro momentos. E o último é o que muda tudo."
  // Os sete selos numa fila: 1, 2 e 3 entram acesos; 4 a 7 tracejados pulsam um atrás do outro em "quatro"; em
  // "último" a câmera vai até o 7º, que cresce; em "tudo" ele bate com um anel de luz.
  const MY = 470, mx = (n) => 960 + (n - 4) * 230;
  const tAcende = (n) => at(59) + 0.15 + (n - 1) * 0.16;
  function scSelos(t) {
    let s = _fundoCartao(t, t - at(59), 59);
    for (let n = 1; n <= 7; n++) {
      const x = mx(n);
      if (n <= 3) { const ta = tAcende(n); if (t >= ta) s += brilho(x, MY, 200, 0.35 * prog(t, ta, ta + 0.4)) + seloN(x, MY, 0.62 * lerp(1.5, 1, EZ.snap(prog(t, ta, ta + 0.16))), n); continue; }
      const tq = T.quatro + (n - 4) * 0.12, bate = Math.max(0, 1 - Math.abs(t - tq - 0.1) / 0.18), resp_ = 0.75 + 0.25 * Math.sin(t * 4 + n);
      let r = 72 * (1 + 0.16 * bate);
      if (n === 7) {
        const cresce = EZ.over(prog(t, T.ultimo - 0.1, T.ultimo + 0.35)), acende = prog(t, T.tudo - 0.05, T.tudo + 0.15);
        r *= 1 + 0.35 * cresce;
        if (cresce > 0) s += brilho(x, MY, 320, (0.3 + 0.4 * acende) * cresce * (0.85 + 0.15 * Math.sin(t * 6)));
        if (acende > 0) {
          const an = prog(t, T.tudo, T.tudo + 0.7);
          if (an < 1) s += `<circle cx="${x}" cy="${MY}" r="${f1(r + 200 * an)}" fill="none" stroke="#FFE08A" stroke-width="${f1(14 * (1 - an))}" opacity="${r3(1 - an)}"/>`;
          s += seloN(x, MY, 0.62 * 1.35 * lerp(1.4, 1, EZ.snap(prog(t, T.tudo - 0.05, T.tudo + 0.12))) * (1 + 0.03 * Math.sin(t * 5)), 7, clamp(acende * 2));
          if (acende >= 1) continue;
        }
      }
      s += `<circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="${f1(6 + 3 * bate)}" stroke-dasharray="14 11" opacity="${r3(Math.min(1, 0.5 * resp_ + 0.5 * bate))}"/>`;
      s += `<text x="${x}" y="${MY + 22}" text-anchor="middle" font-family="Gasoek One" font-size="64" fill="#E4B750" opacity="${r3(0.35 + 0.4 * bate)}">${n}</text>`;
    }
    const p = E.inOut(prog(t, T.ultimo - 0.2, T.ultimo + 0.8));
    const z = lerp(1.0, 1.45, p) + 0.02 * prog(t, at(59), T1), cx = lerp(960, mx(7) - 200, p), cy = lerp(480, 480, p);
    const [sx, sy] = tremor(t, T.tudo + 0.02, 7, 0.3);
    return O_(olhar(s, cx, cy, z, sx, sy), { vig: 1.35 });
  }

  const cenas = [
    { a: T0, b: at(57), f: scPausa, ref: null, cut: true },
    { a: at(57), b: T57, f: scSofa, ref: null, cut: true },
    { a: T57, b: at(58), f: scTela, ref: null, cut: true },
    { a: at(58), b: at(59), f: scLink, ref: null },
    { a: at(59), b: T1, f: scSelos, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [at(57) + 0.1, 'whoosh2', 0.25], [pw(57, 'sabe') - 0.3, 'pano', 0.3], [pw(57, 'começar') + 0.1, 'pano', 0.35], [pw(57, 'começar') + 0.5, 'toque', 0.4],
    [T57, 'whoosh2', 0.35], [T57 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T57 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(58) + 0.05, 'whoosh2', 0.3], [at(58) + 0.3, 'toque', 0.45],
    [at(59) + 0.05, 'whoosh2', 0.3], ...[1, 2, 3].map((n) => [tAcende(n), 'marca', 0.36 + 0.04 * n]),
    ...[4, 5, 6, 7].map((n) => [T.quatro + (n - 4) * 0.12 + 0.08, 'toque', 0.22]),
    [T.ultimo - 0.1, 'whoosh2', 0.35], [T.tudo, 'marca', 0.6], [T.tudo, 'tambor', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 6
// Bloco 6: o 4º momento, "a porta" (parte 6 do roteiro, frases 61 a 69), de LIMITES[5] a LIMITES[6].
// João 18:15-17: Pedro segue de longe até a casa do sumo sacerdote; o outro discípulo, conhecido do sumo sacerdote,
// entra com Jesus; Pedro fica do lado de fora da porta; o discípulo volta, fala com a moça da porta e Pedro entra; ela
// pergunta e ele responde "Não sou". O contraste: um soldado enorme (não foi ele) e a moça pequena com a lamparina.
const BLOCO_6 = (() => {
  const T0 = LIMITES[5], T1 = LIMITES[6];
  const T = {
    mas: pw(61, 'mas'), embora: pw(61, 'embora'),
    seguiu: pw(62, 'seguiu'), longe: pw(62, 'longe'), casa: pw(62, 'casa'),
    outro: pw(63, 'outro'), conhecido: pw(63, 'conhecido'), entrou: pw(63, 'entrou'), patio: pw(63, 'pátio'),
    ficou: pw(64, 'ficou'), fora: pw(64, 'fora'), porta64: pw(64, 'porta'),
    voltou: pw(65, 'voltou'), falou: pw(65, 'falou'), moca65: pw(65, 'moça'), fez: pw(65, 'fez'), entrar: pw(65, 'entrar'),
    perguntou: pw(66, 'perguntou'), voce: pw(66, 'você'), homem66: pw(66, 'homem'),
    nao67: pw(67, 'não'), sou: pw(67, 'sou'),
    primeira: pw(68, 'primeira'), nao68: pw(68, 'não'), soldado: pw(68, 'soldado'),
    moca69: pw(69, 'moça'), cuidava: pw(69, 'cuidava'), porta69: pw(69, 'porta'),
  };
  const C = { espia: T.mas - 0.1 };
  const PX = 960;                                                         // a porta
  const fio = (t) => ciscos(t, -200, -100, 2300, 1200, 14, 61, '#DDE4FF');
  // quem entra pela porta, de costas. Até t1 anda na frente do muro, de (x0, 1120) em escala k0 até a soleira (PX + dx,
  // 866) em 0,56 (o tamanho de quem está na porta); depois passa pelo vão (atrás do batente e da folha, recortado no vão)
  // e some lá dentro. Devolve { frente, dentro }: dentro vai entre o fundo e a frente da fachada.
  const VAO = `M ${PX - 100} 900 L ${PX - 100} 400 Q ${PX} 310 ${PX + 100} 400 L ${PX + 100} 900 Z`;
  function entra(t, t0, t1, x0, dx, k0, c, i) {
    const r = { frente: '', dentro: '' };
    if (t < t0 - 0.05 || t > t1 + 0.8) return r;
    const u = E.inOut(prog(t, t0, t1)), v = prog(t, t1, t1 + 0.8), some = 1 - prog(t, t1 + 0.35, t1 + 0.8);
    const x = v > 0 ? lerp(PX + dx, PX + dx * 0.4, v) : lerp(x0, PX + dx, u), y = v > 0 ? lerp(866, 846, v) : lerp(1120, 866, u), s = v > 0 ? lerp(0.56, 0.48, v) : lerp(k0, 0.56, u);
    const g = costas({ x, y, s, c, t, noShadow: true, walk: (t - t0) * 7 + i, armL: { to: [-100, -140] }, armR: { to: [100, -140] }, luz: [0, 0] }).tudo;
    r.y = y; if (v <= 0) r.frente = g;
    else { const id = 'pnVao' + (UID++); r.dentro = `<clipPath id="${id}"><path d="${VAO}"/></clipPath><g clip-path="url(#${id})">${OP(some, g)}</g>`; }
    return r;
  }
  // a moça da porta com a lamparina na mão direita (João 18:17)
  const comLamp = (t, k = 0.55) => (x, y) => lamparina(x - 8, y + 18, k, t);

  const scCartao = (t) => momento(t, T0, 4, 'A PORTA');

  // ---------------------------------------------------------------- 61. "...mas não foi embora."
  // No olival, atrás de um tronco: Pedro espia as tochas indo embora com Jesus, ao longe, e sai de trás da árvore.
  function scEspia(t) {
    const { fundo, chao } = getsemani(t, { arvores: [[1500, 650, 0.8], [1900, 640, 0.9]] });
    let s = chao;
    const anda = (t - C.espia) * 40;
    for (let i = 0; i < 6; i++) { const x = 1250 + i * 70 + anda; s += i === 3 ? fig({ x, y: 660, s: 0.24, c: JESUS, t, noShadow: true, walk: t * 7 }).tudo : guardaTocha(x, 662, 0.26, t, i); }
    const sai = E.inOut(prog(t, T.embora - 0.3, T.embora + 0.4));
    const P = figPedro({ x: lerp(560, 700, sai), y: 1120, s: 1.15, c: PEDRO, t, noShadow: true, lean: lerp(10, 2, sai), bob: resp(t) * 3,
      face: caraPedro(t, { look: [0.95, -0.05], lid: 0.15, brow: [[-0.6, 0.4], [-0.6, 0.4]] }), armL: { to: [-100, -150] }, armR: { to: L2([150, -300], [104, -140], sai), hand: 'mitt' } });
    s += sil(P.tudo, { op: 0.35, rim: 'pnRimF', dx: 5, dy: -3 });
    // o tronco da oliveira na frente
    s += `<path d="M 330 1300 C 360 1000 300 700 380 380 C 400 260 360 120 420 -100 L 600 -100 C 560 120 600 300 560 420 C 500 700 560 1000 520 1300 Z" fill="#2A221C" ${stk(7, '#0A0C0A')}/>` +
      `<path d="M 400 1200 C 420 900 380 640 440 420 M 500 300 C 470 200 520 100 500 -40" fill="none" stroke="#3E3228" stroke-width="10" stroke-linecap="round"/>`;
    s += fio(t);
    const [cx, cy, z] = cmv(t, C.espia, at(62), [900, 560, 1.18], [820, 600, 1.3]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.3), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 62. "Seguiu Jesus de longe até a casa do sumo sacerdote."
  // Plano geral: a cidade no alto à direita, as tochas subindo para a casa; Pedro, de costas, bem atrás, encolhido.
  function scSegue(t) {
    const { fundo, chao } = getsemani(t, { y: 700, luaX: 300, arvores: [[-150, 1000, 2.6]] });
    let f = sil(city(1560, 640, 1.15, t), { op: 0.82, rim: 'pnRimF', dx: -5, dy: -4 }) + [[1480, 520], [1600, 470], [1680, 540]].map(([x, y]) => `<rect x="${x}" y="${y}" width="20" height="26" rx="4" fill="#F2B460"/>`).join('');
    f += brilho(1560, 560, 300, 0.5, 'pnLuzQ');
    let s = chao + `<path d="M 300 1300 C 700 1000 1100 840 1500 700" fill="none" stroke="#2A3426" stroke-width="90" stroke-linecap="round" opacity="0.8"/>`;
    const u0 = prog(t, at(62), at(63) + 1);
    for (let i = 0; i < 5; i++) { const u = clamp(0.55 + u0 * 0.45 + i * 0.05), x = lerp(300, 1500, u), y = lerp(1300, 700, Math.pow(u, 0.7)), k = lerp(0.6, 0.18, u); s += i === 2 ? fig({ x, y, s: k * 0.92, c: JESUS, t, noShadow: true, walk: t * 7 }).tudo : guardaTocha(x, y, k, t, i); }
    const pu = prog(t, at(62), at(63)), anda = t * 5;
    const P = costas({ x: lerp(380, 560, pu), y: lerp(1260, 1180, pu), s: 1.05, c: PEDRO, t, noShadow: true, walk: anda, lean: 8, bob: -10, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [-1, 0.25] });
    s += sil(P.tudo, { op: 0.55, rim: 'pnRimF', dx: -5, dy: -3 });
    s += fio(t);
    const [cx, cy, z] = cmv(t, at(62) + 0.1, T.casa + 0.6, [760, 700, 1.25], [1180, 600, 1.08]);
    return O_(V2(fundo, f + s, cx, cy, z + 0.04 * prog(t, T.casa, at(63)), 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 63. o outro discípulo entra com Jesus no pátio
  function scEntram(t) {
    const { fundo, frente } = fachada(t, { px: PX, abre: 1 });
    // Jesus entre dois guardas, e o outro discípulo atrás
    const W = [entra(t, at(63) - 0.6, at(63) + 2.2, 1300, 20, 1.05, GUARDA(1), 0), entra(t, at(63) - 0.2, at(63) + 2.6, 1050, 0, 1.05, JESUS, 1),
      entra(t, at(63) + 0.1, at(63) + 3.0, 800, -20, 1.05, GUARDA(2), 2), entra(t, T.conhecido - 0.2, T.patio + 0.4, 1320, 0, 0.92, OUTRO, 3)];
    let s = fundo + W.map((w) => w.dentro).join('') + frente;
    // a moça que cuida da porta (João 18:16-17), com a lamparina, encostada no muro ao lado do vão: em "conhecido" acena
    // com a cabeça para o discípulo (é a mesma moça que depois deixa Pedro entrar e pergunta)
    const ac = pulso(t, T.conhecido + 0.2, 0.7);
    s += fig({ x: PX + 185, y: 868, s: 0.5, c: CRIADA, t, flip: true, noShadow: true, tilt: 8 * ac, bob: resp(t, 2) * 2,
      face: { look: [-0.6, 0.3], blink: piscar(t, 5), curve: 0.2 * ac }, armR: { to: [120, -200], hand: 'mitt', prop: comLamp(t, 0.6) }, armL: { to: [-100, -140] } }).tudo;
    // quem anda na frente do muro passa na frente dela
    s += W.slice().sort((a, b) => (a.y || 0) - (b.y || 0)).map((w) => w.frente).join('');
    // Pedro, longe, na quina do muro, em sombra
    const P = figPedro({ x: 360, y: 1010, s: 0.8, c: PEDRO, t, noShadow: true, lean: 6, face: caraPedro(t, { look: [0.95, 0] }), armL: { to: [-100, -150] }, armR: { to: [100, -150] } });
    s += sil(P.tudo, { op: 0.7, rim: 'pnRimQ', dx: 5, dy: -3 });
    const [cx, cy, z] = cmv(t, at(63), T.entrou, [960, 640, 1.2], [1030, 620, 1.25]);
    return O_(V2('', s, cx, cy, z, 0, 0, 0.3), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 64. "E Pedro ficou do lado de fora da porta."
  function scFora(t) {
    const fecha = 1 - E.inOut(prog(t, at(64) + 0.05, at(64) + 0.55));
    const { fundo, frente } = fachada(t, { px: PX, abre: fecha, luz: 0.6 });
    let s = fundo + frente;
    const frio = prog(t, T.fora - 0.3, T.porta64 + 0.6), arrep = Math.sin(t * 40) * pulso(t, T.fora, 0.5) * 3;
    const P = costas({ x: 900 + arrep, y: 1230, s: 1.35, c: PEDRO, t, noShadow: true, tilt: -3 + 6 * frio, bob: resp(t) * 3, squash: 0.015 * resp(t),
      armL: { to: L2([-100, -150], [40, -250], frio), hand: 'mitt', back: frio > 0.5 }, armR: { to: L2([100, -150], [-40, -240], frio), hand: 'mitt', back: frio > 0.5 }, luz: [0, 0] });
    s += sil(P.tudo, { op: 0.6, rim: 'pnRimQ', dx: 0, dy: -6 });
    // o bafo de frio
    const b = ((t - at(64)) * 0.6) % 1;
    s += `<ellipse cx="${f1(960 + 60 * b)}" cy="${f1(700 - 80 * b)}" rx="${f1(30 + 50 * b)}" ry="${f1(16 + 26 * b)}" fill="#DDE4FF" opacity="${r3(0.25 * (1 - b) * frio)}"/>`;
    s += fio(t) + escurece(0.18 * frio, '#0A1430');
    const [cx, cy, z] = cmv(t, at(64), at(65), [960, 640, 1.45], [960, 620, 1.05]);
    return O_(olhar(s, cx, cy, z), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 65. o discípulo volta, fala com a moça, Pedro entra
  function scVolta(t) {
    const abre = E.inOut(prog(t, T.voltou - 0.35, T.voltou + 0.15));
    const { fundo, frente } = fachada(t, { px: PX, abre, luz: 0.6 + 0.4 * abre });
    let s = fundo;
    const fala = prog(t, T.falou - 0.1, T.fez), chama = E.out(prog(t, T.fez - 0.2, T.entrar - 0.1));
    // o discípulo e a moça, no vão da porta
    if (abre > 0.3) {
      s += OP(clamp((abre - 0.3) * 3), fig({ x: PX - 40, y: 866, s: 0.56, c: OUTRO, t, flip: fala > 0 && chama < 0.5, noShadow: true,
        face: { look: chama > 0.5 ? [-0.3, 0.4] : [fala > 0 ? 0.8 : -0.3, 0.2], blink: piscar(t, 3), curve: 0.15, open: 0.3 * bocaDe(t, 65) },
        armR: { to: L2([104, -140], [180, -260], fala * (1 - chama)), hand: 'open' }, armL: { to: L2([-100, -140], [-200, -250], chama), hand: 'open' } }).tudo);
      s += OP(clamp((abre - 0.5) * 3), fig({ x: PX + 50, y: 870, s: 0.5, c: CRIADA, t, flip: true, noShadow: true, tilt: 6 * Math.sin((t - T.moca65) * 6) * pulso(t, T.moca65 + 0.4, 1.0),
        face: { look: [-0.5, 0.3], blink: piscar(t, 4), curve: 0 }, armR: { to: [120, -200], hand: 'mitt', prop: comLamp(t, 0.6) }, armL: { to: [-100, -140] } }).tudo);
    }
    s += frente;
    // Pedro de costas, na frente: em "entrar" anda até a porta
    const vai = prog(t, T.entrar - 0.1, T1 + 3);
    const P = costas({ x: lerp(600, 900, E.inOut(vai)), y: lerp(1250, 1060, vai), s: lerp(1.3, 1.0, vai), c: PEDRO, t, noShadow: true, walk: vai > 0 ? (t - T.entrar) * 7 : null, bob: resp(t) * 3, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [0.3, 0.4 * abre] });
    s += sil(P.tudo, { op: 0.5, rim: 'pnRimQ', dx: 0, dy: -6 });
    const [cx, cy, z] = cmv(t, at(65), T.falou, [880, 680, 1.15], [960, 640, 1.4]);
    return O_(olhar(s, cx, cy, z + 0.06 * prog(t, T.falou, at(66))), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 66. ela pergunta (por cima do ombro de Pedro)
  function scPergunta(t) {
    const { fundo, frente } = fachada(t, { px: PX, abre: 1 });
    let s = olhar(fundo + frente, PX, 640, 2.2);
    const olha = E.out(prog(t, T.perguntou - 0.3, T.perguntou + 0.2));
    const o = { x: 1150, y: 1090, s: 1.3, c: CRIADA, t, flip: true, noShadow: true, lean: -6 * olha, bob: resp(t, 2) * 2,
      face: { look: [-0.8, 0.05], blink: piscar(t, 4), lid: 0.35 * olha, brow: [[0.5 * olha, 0.15], [-0.2, 0.3]], curve: -0.15, mw: 20, open: 0.32 * bocaDe(t, 66) },
      armR: { to: L2([125, -165], [178, -195], olha), hand: 'mitt', prop: comLamp(t, 0.9) }, armL: { to: [-100, -150] } };
    s += fig(o).tudo + calor(1000, 560, 380, 0.5);
    // o ombro e a nuca de Pedro, cortados na borda esquerda
    s += sil(costas({ x: 350, y: 1560, s: 1.9, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.6] }).tudo, { op: 0.75, rim: 'pnRimQ', dx: 8, dy: -4 });
    const [cx, cy, z] = cmv(t, at(66), at(67), [960, 560, 1.0], [1020, 540, 1.12]);
    return O_(olhar(s, cx, cy, z + empurra(t, T.voce, 0.04)), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 67. "E Pedro respondeu: Não sou."
  function scNaoSou(t) {
    const { fundo, frente } = fachada(t, { px: PX, abre: 1 });
    let s = olhar(fundo + frente, PX - 300, 560, 2.6) + escurece(0.3);
    const nega = E.out(prog(t, T.nao67 - 0.2, T.nao67 + 0.15)), bal = nega * Math.sin((t - T.nao67) * 9) * (1 - prog(t, T.sou + 0.1, T.sou + 0.6));
    const o = { x: 920, y: 1200, s: 1.45, c: PEDRO, t, noShadow: true, tilt: -2 + 6 * bal, hx: 6 * bal, lean: -3 * nega, bob: resp(t) * 3,
      face: caraPedro(t, { look: [0.6, 0.2], wide: 0.3 * nega, brow: [[-0.7, 0.55], [-0.7, 0.55]], open: 0.35 * bocaDe(t, 67) }),
      armL: { to: L2([-100, -140], [-190, -290], nega), hand: 'open' }, armR: { to: L2([104, -140], [190, -290], nega), hand: 'open' } };
    s += figPedro(o).tudo + calor(1200, 520, 420, 0.5);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, at(67), at(68)))) + empurra(t, T.nao67, 0.05);
    return O_(olhar(s, 940, 540, z, ...tremor(t, T.nao67, 6, 0.3)), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 68. "A primeira negação não foi pra um soldado."
  // De baixo para cima: um soldado enorme, de lança. Em "não", ele vira silhueta e a câmera recua.
  function scSoldado(t) {
    const fundo = noiteCruz(t, { cx: 520, cy: 330, cs: 0.5, lado: 1 });
    let s = muroPatio(t, { y: 900, topo: 640, fx: 960, porta: null, luz: 0.6 });
    const apaga = E.inOut(prog(t, T.nao68 - 0.1, T.soldado + 0.3));
    const o = { x: 1180, y: 1420, s: 2.0, c: SOLDADO, t, noShadow: true, bob: resp(t, 1) * 2,
      face: { look: [-0.4, 0.5], blink: piscar(t, 6), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3, mw: 22 }, armR: { to: [130, -170], hand: 'fist', prop: (x, y) => lanca(x, y) }, armL: { to: [-100, -150] } };
    s += sil(fig(o).tudo, { op: 0.15 + 0.85 * apaga, rim: 'pnRimQ', dx: -7, dy: -4 }) + calor(1100, 500, 400, 0.4 * (1 - apaga));
    const [cx, cy, z] = cmv(t, at(68), T.nao68, [1120, 795, 1.25], [1080, 600, 1.0]);                   // o capacete inteiro no quadro
    return O_(V2(fundo, s, cx, cy, z - 0.06 * apaga, 0, 0, 0.3), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 69. "Foi pra uma moça que cuidava da porta."
  // A moça pequena, com a lamparina, na porta; a câmera recua e mostra Pedro, grande, ao lado dela.
  function scMoca(t) {
    const { fundo, frente } = fachada(t, { px: PX, abre: 1 });
    let s = fundo + frente;
    s += fig({ x: PX + 20, y: 880, s: 0.55, c: CRIADA, t, flip: true, noShadow: true, bob: resp(t, 2) * 2,
      face: { look: [-0.7, -0.2], blink: piscar(t, 4), lid: 0.2, curve: -0.1 }, armR: { to: [120, -200], hand: 'mitt', prop: comLamp(t, 0.6) }, armL: { to: [-100, -140] } }).tudo;
    s += sil(costas({ x: 620, y: 1290, s: 1.4, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.5] }).tudo, { op: 0.6, rim: 'pnRimQ', dx: 6, dy: -4 });
    const [cx, cy, z] = cmv(t, at(69), T.porta69 + 0.2, [PX + 20, 700, 2.1], [800, 640, 1.08]);
    return O_(olhar(s, cx, cy, z), { vig: 1.5 });
  }

  const cenas = [
    { a: T0, b: C.espia, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.espia, b: at(62), f: scEspia, ref: null, cut: true },
    { a: at(62), b: at(63), f: scSegue, ref: [[seg(62), 'Mateus 26:58']], cut: true },
    { a: at(63), b: at(64), f: scEntram, ref: [[seg(63), 'João 18:15']], cut: true },
    { a: at(64), b: at(65), f: scFora, ref: [[seg(64), 'João 18:16']], cut: true },
    { a: at(65), b: at(66), f: scVolta, ref: null, cut: true },
    { a: at(66), b: at(67), f: scPergunta, ref: [[seg(66), 'João 18:17']], cut: true },
    { a: at(67), b: at(68), f: scNaoSou, ref: null, cut: true },
    { a: at(68), b: at(69), f: scSoldado, ref: null, cut: true },
    { a: at(69), b: T1, f: scMoca, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5],
    [C.espia - 0.1, 'whoosh2', 0.3], [C.espia, 'folhas', 0.2, at(62) - C.espia], [C.espia, 'tocha', 0.12, at(63) - C.espia], [T.embora - 0.2, 'pano', 0.3],
    [at(62) - 0.1, 'whoosh2', 0.28], [at(62), 'vento_a', 0.18, at(63) - at(62)], [at(62) + 0.2, 'passos_terra', 0.25],
    [at(63) - 0.1, 'whoosh2', 0.28], [at(63), 'passos_b', 0.3], [at(63), 'tocha', 0.25, at(64) - at(63)], [T.conhecido + 0.2, 'pano', 0.22],
    [at(64) + 0.05, 'porta', 0.55], [at(64) + 0.55, 'baque', 0.4], [at(64), 'vento_a', 0.3, at(65) - at(64)], [T.fora, 'pano', 0.25],
    [T.voltou - 0.35, 'porta', 0.45], [T.falou, 'pano', 0.2], [T.entrar, 'passos_terra', 0.3],
    [at(66) - 0.1, 'whoosh2', 0.3], [at(66), 'fogo', 0.15, at(68) - at(66)],
    [at(67) - 0.1, 'whoosh2', 0.3], [T.nao67, 'baque', 0.42],
    [at(68) - 0.1, 'whoosh2', 0.3], [at(68) + 0.1, 'tambor', 0.4], [T.nao68, 'sugada', 0.3],
    [at(69) - 0.1, 'whoosh2', 0.35], [T.moca69, 'tique', 0.3], [at(69), 'brisa', 0.2, T1 - at(69)],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 7
// Bloco 7: o 5º momento, "a fogueira" (parte 7 do roteiro, frases 70 a 83), de LIMITES[6] a LIMITES[7].
// João 18:18-25 e Mateus 26:72: a fogueira no meio do pátio, Pedro se aquecendo com os guardas; João corta para dentro
// (a janela acesa da casa): o sumo sacerdote interroga Jesus e um guarda bate no rosto dele (a cabeça vira, sem sangue);
// volta ao pátio: "Você não é um dos discípulos dele?" "Não sou." A tela dividida: dentro, perguntam a Jesus sobre os
// discípulos; fora, um discípulo diz que não era. Pedro jura. "Guarda essa fogueira": a câmera entra no fogo.
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  const T = {
    servos: pw(71, 'servos'), guardas: pw(71, 'guardas'), fogueira: pw(71, 'fogueira'), meio: pw(71, 'meio'),
    pedro72: pw(72, 'pedro'), aquecendo: pw(72, 'aquecendo'),
    atencao: pw(73, 'atenção'), joao73: pw(73, 'joão'),
    corta: pw(74, 'corta'), dentro74: pw(74, 'dentro'), casa: pw(74, 'casa'),
    sumo: pw(75, 'sumo'), interrogava: pw(75, 'interrogava'), jesus75: pw(75, 'jesus'), discipulos75: pw(75, 'discípulos'),
    guarda: pw(76, 'guarda'), bateu: pw(76, 'bateu'), rosto: pw(76, 'rosto'),
    volta: pw(77, 'volta'), patio77: pw(77, 'pátio'),
    alguem: pw(78, 'alguém'), pergunta: pw(78, 'pergunta'), voce: pw(78, 'você'),
    novo: pw(79, 'novo'), nao79: pw(79, 'não'), sou: pw(79, 'sou'),
    perguntavam: pw(80, 'perguntavam'), jesus80: pw(80, 'jesus'),
    fora: pw(81, 'fora'), dizia: pw(81, 'dizia'), nao81: pw(81, 'não'),
    mateus: pw(82, 'mateus'), vez: pw(82, 'vez'), pedro82: pw(82, 'pedro'), jurou: pw(82, 'jurou'), nao82: pw(82, 'não'), homem82: pw(82, 'homem'),
    guardaF: pw(83, 'guarda'), fogueira83: pw(83, 'fogueira'),
  };
  const JAN = 1500, TOPO = 450;
  // as duas figuras na janela acesa (o sumo sacerdote e Jesus, em silhueta)
  const janFig = (t) => figP(JAN - 50, TOPO + 240, 0.42, SUMO, t, { bracos: 0.3 * (0.5 + 0.5 * Math.sin(t * 3)) }) + figP(JAN + 50, TOPO + 240, 0.42, JESUS, t, { flip: true });
  const P0 = (o = {}) => patioDentro(0, o);
  // quem está em volta do fogo (silhuetas atrás; guardas na frente, nas bordas)
  function roda(t, fx, fy, k = 1) {
    let s = '';
    [[-330, -40, 0.62, 0], [-170, -70, 0.56, 1], [180, -70, 0.56, 2], [340, -40, 0.62, 3]].forEach(([dx, dy, sc, i]) => { s += figP(fx + dx * k, fy + dy * k, sc * k, i % 2 ? GUARDA(i) : POVO(i + 3), t, { bracos: 0.15 + 0.1 * Math.sin(t * 2 + i), olhar: dx > 0 ? -0.8 : 0.8, flip: dx > 0, sil: '#1E1614' }); });
    return s;
  }
  const brilhoRosto = (x, y, r, t) => calor(x, y, r, 0.45 + 0.08 * Math.sin(t * 9));
  // o guarda que bate (João 18:22)
  const GUARDA_B = GUARDA(4);

  const scCartao = (t) => momento(t, T0, 5, 'A FOGUEIRA');

  // ---------------------------------------------------------------- 71. "Os servos e os guardas tinham feito uma fogueira no meio do pátio."
  // Começa perto do fogo, que cresce em "fogueira"; a câmera recua e mostra o pátio e quem está em volta.
  function scFogueira(t) {
    const forca = 0.7 + 0.5 * E.out(prog(t, T.fogueira - 0.2, T.fogueira + 0.5));
    const { fundo, chao, fogo } = patioDentro(t, { fx: 960, fy: 840, fs: 0.95, forca, jan: JAN, janFig: janFig(t) });
    let s = chao + roda(t, 960, 840);
    s += fogo;
    // dois guardas na frente, de costas, nas bordas
    s += sil(costas({ x: 300, y: 1260, s: 1.2, c: GUARDA(1), t, noShadow: true, bob: resp(t, 1) * 2, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.5] }).tudo, { op: 0.75, rim: 'pnRimQ', dx: 6, dy: -4 });
    s += sil(costas({ x: 1650, y: 1280, s: 1.25, c: GUARDA(3), t, noShadow: true, bob: resp(t, 2) * 2, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [-1, 0.5] }).tudo, { op: 0.75, rim: 'pnRimQ', dx: -6, dy: -4 });
    s += ciscos(t, 700, 300, 520, 500, 14, 71, '#FFC46A');
    const [cx, cy, z] = cmv(t, at(71), at(72), [960, 700, 2.0], [960, 600, 1.0], E.out);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 72. "E Pedro ficou ali com eles, se aquecendo."
  function scAquece(t) {
    const FX = 520, FY = 900;
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: FY, fs: 0.95, jan: 1700, janFig: '' });
    let s = chao;
    s += figP(1500, 840, 0.7, GUARDA(2), t, { bracos: 0.15, olhar: -0.8, flip: true, sil: '#2A1E18' }) + figP(1720, 860, 0.74, POVO(5), t, { bracos: 0.1, olhar: -0.8, flip: true, sil: '#2A1E18' });
    const maos = E.inOut(prog(t, T.aquecendo - 0.5, T.aquecendo + 0.1));
    const o = { x: 1030, y: 1210, s: 1.35, c: PEDRO, t, noShadow: true, lean: -4 * maos, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: -3,
      face: caraPedro(t, { look: [-0.85, 0.35], lid: 0.35, curve: -0.2, brow: [[-0.3, 0.3], [-0.3, 0.3]] }),
      armL: { to: L2([-100, -140], [-240, -262], maos), hand: 'open' }, armR: { to: L2([104, -140], [-36, -232], maos), hand: 'open', front: true } };   // as mãos na altura do peito (antes a de trás tapava a boca)
    s += figPedro(o).tudo + brilhoRosto(880, 560, 420, t) + calor(800, 800, 380, 0.35);
    s += fogo + ciscos(t, 300, 300, 500, 500, 12, 72, '#FFC46A');
    const [cx, cy, z] = cmv(t, at(72), at(73), [900, 600, 1.05], [930, 560, 1.18]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 73-74. "Agora presta atenção no que João faz. Ele corta pra dentro da casa."
  // Plano geral do pátio com a janela acesa; em "corta" a câmera voa até a janela e atravessa (clarão).
  function scJanela(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 760, fy: 900, fs: 0.75, jan: JAN, janFig: janFig(t) });
    let s = chao + roda(t, 760, 900, 0.8) + fogo;
    s += figPedro({ x: 960, y: 960, s: 0.6, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [-0.8, 0.3] }), armL: { to: [-200, -220], hand: 'open' }, armR: { to: [-40, -220], hand: 'open' } }).tudo;
    const voa = E.in(prog(t, T.corta - 0.05, at(75) - 0.05));
    const z = lerp(1.0 + 0.06 * prog(t, at(73), T.corta), 9, voa), cx = lerp(980, JAN, Math.min(1, voa * 1.6)), cy = lerp(600, TOPO + 165, Math.min(1, voa * 1.6));
    const fl = prog(t, at(75) - 0.35, at(75) - 0.05);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35) + clarao(0.9 * fl, '#FFE6B8'), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 75. o sumo sacerdote interroga Jesus (João 18:19)
  function salao(t, o = {}) {
    let s = salaoSumo(t, { cadeira: 330 });
    // o sumo sacerdote de pé diante da cadeira, apontando; Jesus amarrado, calmo; o guarda atrás de Jesus
    const ap = o.aponta ?? 0;
    s += fig({ x: 560, y: 960, s: 1.0, c: SUMO, t, noShadow: true, lean: 4 * ap, bob: resp(t, 3) * 2,
      face: { look: [0.85, 0.05], blink: piscar(t, 7), brow: [[0.6 * ap, 0.1], [0.6 * ap, 0.1]], curve: -0.35, mw: 22, open: o.boca || 0 },
      armR: { to: L2([104, -150], [236, -268], ap), hand: ap > 0.5 ? 'point' : 'mitt', bend: 'dentro' }, armL: { to: [-100, -150] } }).tudo;
    const gira = o.gira || 0;
    const corda = (x, y) => `<path d="M ${f1(x - 30)} ${f1(y - 6)} q 30 22 60 0 M ${f1(x - 30)} ${f1(y + 8)} q 30 22 60 0" fill="none" stroke="#8A6A3A" stroke-width="7" stroke-linecap="round"/>`;
    const J = { x: 1180 - 24 * gira, y: 960, s: 1.0, c: JESUS, t, flip: true, noShadow: true, tilt: 14 * gira, hx: -10 * gira, lean: -5 * gira, bob: resp(t, 1) * 2,
      face: { look: [lerp(0.8, -0.6, gira), lerp(0.1, 0.4, gira)], blink: gira > 0.3 ? 1 : piscar(t, 8), lid: 0.25, curve: 0, mw: 18, brow: [[-0.2, 0.3], [-0.2, 0.3]] },
      armL: { to: [-30, -210], hand: 'mitt', front: true }, armR: { to: [30, -210], hand: 'mitt', front: true, prop: (x, y) => corda(x - 30, y) } };
    s += fig(J).tudo;
    const ba = o.bate || 0;
    s += fig({ x: 1480, y: 960, s: 1.02, c: GUARDA_B, t, flip: true, noShadow: true, lean: -8 * pulso(ba, 0.3, 0.5),
      face: { look: [0.8, 0.1], blink: piscar(t, 9), brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.4, mw: 20 },
      armR: { to: ba < 0.3 ? L2([104, -150], [200, -380], ba / 0.3) : L2([200, -380], [-40, -330], E.out(clamp((ba - 0.3) / 0.12))), hand: 'open' }, armL: { to: [-100, -150] } }).tudo;
    return s;
  }
  function scSalao(t) {
    const ap = E.out(prog(t, T.interrogava - 0.3, T.interrogava + 0.1)) * (1 - 0.4 * E.inOut(prog(t, T.discipulos75, T.discipulos75 + 0.6)));
    const s = salao(t, { aponta: ap, boca: 0.3 * bocaDe(t, 75) * ap });
    const [cx, cy, z] = cmv(t, at(75), at(76), [880, 560, 1.25], [880, 580, 1.05]);
    return O_(olhar(s, cx, cy, z) + clarao(0.8 * (1 - prog(t, at(75) - 0.05, at(75) + 0.3)), '#FFE6B8'), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 76. "E um guarda bateu no rosto de Jesus." (João 18:22)
  function scTapa(t) {
    const ba = prog(t, T.bateu - 0.45, T.bateu + 0.55), gira = E.out(prog(t, T.bateu - 0.02, T.bateu + 0.12)) * (1 - 0.85 * E.inOut(prog(t, T.bateu + 0.35, T.bateu + 1.1)));
    const s = salao(t, { aponta: 0.2, bate: ba, gira });
    const z = lerp(1.35, 1.5, prog(t, at(76), at(77))) + empurra(t, T.bateu, 0.06);
    return O_(olhar(s, 1250, 520, z, ...tremor(t, T.bateu + 0.02, 12, 0.35)), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 77. "Aí João volta pro pátio."
  // Do salão, a câmera sai pela janela (o pátio de cima): o caminho inverso do 74.
  function scVolta(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 760, fy: 900, fs: 0.75, jan: JAN, janFig: janFig(t) });
    let s = chao + roda(t, 760, 900, 0.8) + fogo;
    s += figPedro({ x: 960, y: 960, s: 0.6, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [-0.8, 0.3] }), armL: { to: [-200, -220], hand: 'open' }, armR: { to: [-40, -220], hand: 'open' } }).tudo;
    const sai = E.out(prog(t, at(77), at(77) + 1.1));
    const z = lerp(9, 1.15, sai), k = Math.min(1, sai * 1.3), cx = lerp(JAN, 900, k), cy = lerp(TOPO + 165, 640, k);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35) + clarao(0.9 * (1 - prog(t, at(77), at(77) + 0.3)), '#FFE6B8'), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 78-79. "E alguém pergunta a Pedro..." "Não sou."
  function patioPergunta(t, nega, aponta, falaI) {
    const FX = 900, FY = 940;
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: FY, fs: 0.85, jan: 1720, janFig: '' });
    let s = chao + figP(1180, 860, 0.62, GUARDA(5), t, { bracos: 0.15, olhar: -0.5, flip: true, sil: '#2A1E18' });
    // quem pergunta (um servo), à direita, aponta com o braço inteiro
    s += fig({ x: 1460, y: 1080, s: 1.05, c: POVO(8), t, flip: true, noShadow: true, lean: -7 * aponta, bob: resp(t, 2) * 2,
      face: { look: [0.95, 0.1], blink: piscar(t, 6), lid: 0.2 * aponta, brow: [[0.5 * aponta, 0.1], [0.5 * aponta, 0.1]], curve: -0.15, mw: 20, open: falaI != null ? 0.3 * bocaDe(t, falaI) : 0 },
      armR: { to: L2([108, -140], [270, -250], aponta), hand: 'point' }, armL: { to: [-100, -140] } }).tudo + brilhoRosto(1400, 600, 240, t);
    s += fogo;
    const bal = nega * Math.sin((t - T.nao79) * 9) * (1 - prog(t, T.sou + 0.1, T.sou + 0.6));
    const o = { x: 560, y: 1190, s: 1.3, c: PEDRO, t, noShadow: true, tilt: 3 + 6 * bal, hx: 6 * bal, lean: -3 * nega, bob: resp(t) * 3,
      face: caraPedro(t, { look: L2([0.3, 0.5], [0.9, 0.1], clamp(aponta + nega)), wide: 0.3 * nega, brow: [[-0.7, 0.5], [-0.7, 0.5]], open: nega > 0.1 ? 0.35 * bocaDe(t, 79) : 0 }),
      armL: { to: L2([-100, -140], [-190, -290], nega), hand: 'open' }, armR: { to: L2([104, -140], [190, -290], nega), hand: 'open' } };
    s += figPedro(o).tudo + brilhoRosto(700, 560, 360, t);
    s += ciscos(t, 700, 300, 400, 500, 10, 78, '#FFC46A');
    return { fundo, s };
  }
  function scPergunta(t) {
    const ap = E.out(prog(t, T.pergunta - 0.3, T.pergunta + 0.1));
    const { fundo, s } = patioPergunta(t, 0, ap, 78);
    const [cx, cy, z] = cmv(t, at(78), at(79), [1000, 600, 1.0], [1000, 580, 1.12]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.voce, 0.03), 0, 0, 0.35), { vig: 1.5 });
  }
  function scNaoSou(t) {
    const nega = E.out(prog(t, T.nao79 - 0.2, T.nao79 + 0.15));
    const { fundo, s } = patioPergunta(t, nega, 1, null);
    const z = lerp(1.45, 1.6, prog(t, at(79), at(80))) + empurra(t, T.nao79, 0.06);
    return O_(V2(fundo, s, 640, 612, z, ...tremor(t, T.nao79, 7, 0.3), 0.35), { vig: 1.55 });   // mais baixa: as mãos erguidas ficam inteiras no quadro
  }
  // ---------------------------------------------------------------- 80-81. a tela dividida: dentro Jesus, fora Pedro
  // Uma diagonal dourada divide o quadro: à esquerda, o salão (perguntam a Jesus sobre os discípulos); à direita, o
  // pátio (Pedro diz que não era). Em 80 o lado de dentro está aceso e o de fora escuro; em 81, o contrário.
  function scDividida(t) {
    const fora = E.inOut(prog(t, at(81) - 0.2, at(81) + 0.3)), ent = E.out(prog(t, at(80), at(80) + 0.5));
    const ap = 0.6 + 0.4 * Math.sin(t * 2.2);
    const dentro = olhar(salao(t, { aponta: ap * (1 - fora * 0.6), boca: 0.3 * bocaDe(t, 80) }), 870, 540, 1.0);
    const nega = E.out(prog(t, T.nao81 - 0.25, T.nao81 + 0.1));
    const pf = patioPergunta(t, nega, 1, null);
    const fora_ = V2(pf.fundo, pf.s, 720, 560, 1.25, 0, 0, 0.35);
    const id = 'pnDiv' + (UID++), dx = lerp(-200, 0, ent);
    const L = `M -10 -10 L ${1060 + dx} -10 L ${860 + dx} 1090 L -10 1090 Z`, R = `M ${1060 + dx} -10 L 1930 -10 L 1930 1090 L ${860 + dx} 1090 Z`;
    let s = `<clipPath id="${id}a"><path d="${L}"/></clipPath><clipPath id="${id}b"><path d="${R}"/></clipPath>`;
    s += `<g clip-path="url(#${id}a)"><g transform="translate(-480 0)">${dentro}</g>${escurece(0.6 * fora)}</g>`;
    s += `<g clip-path="url(#${id}b)"><g transform="translate(560 0)">${fora_}</g>${escurece(0.62 * (1 - fora))}</g>`;
    s += `<path d="M ${1060 + dx} -10 L ${860 + dx} 1090" stroke="${OL}" stroke-width="22"/><path d="M ${1060 + dx} -10 L ${860 + dx} 1090" stroke="#E4B750" stroke-width="10"/>`;
    return O_(s, { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 82. "Mateus conta que, dessa vez, Pedro jurou: Não conheço esse homem!"
  // O círculo em volta do fogo olha para ele; em "jurou", Pedro ergue a mão; em "Não conheço", grita, e a câmera bate.
  function scJura(t) {
    const FX = 960, FY = 900;
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: FY, fs: 0.9, jan: JAN, janFig: janFig(t), forca: 1 + 0.4 * pulso(t, T.nao82, 0.8) });
    let s = chao + roda(t, FX, FY - 20, 0.95) + fogo;
    const jura = E.out(prog(t, T.jurou - 0.25, T.jurou + 0.1)), grita = E.out(prog(t, T.nao82 - 0.15, T.nao82 + 0.1));
    const o = { x: 960, y: 1280, s: 1.4, c: PEDRO, t, noShadow: true, lean: -2 * grita, bob: resp(t) * 3 - 6 * grita, tilt: -4 * grita,
      face: caraPedro(t, { look: L2([0.1, 0.6], [0, 0.2], jura), wide: 0.35 * grita, brow: grita > 0.3 ? [[0.7, 0.05], [0.7, 0.05]] : [[-0.6, 0.45], [-0.6, 0.45]], curve: -0.5, mw: 22, mouth: grita > 0.3 ? 'o' : null, open: grita > 0.1 ? 0.6 * bocaDe(t, 82) + 0.2 * grita : 0.25 * bocaDe(t, 82) }),
      armR: { to: L2([104, -140], [150, -470], jura), hand: 'open' }, armL: { to: L2([-100, -140], [-150, -250], grita), hand: 'fist' } };
    s += figPedro(o).tudo + calor(960, 560, 420, 0.55);
    s += ciscos(t, 700, 200, 520, 600, 16, 82, '#FFC46A');
    const [cx, cy, z] = cmv(t, at(82), T.jurou, [960, 600, 1.0], [960, 625, 1.22]);   // o rosto acima da legenda no grito
    return O_(V2(fundo, s, cx, cy, z + 0.06 * grita + empurra(t, T.nao82, 0.05), ...tremor(t, T.nao82, 9, 0.35), 0.35), { vig: 1.55 + 0.2 * grita });
  }
  // ---------------------------------------------------------------- 83. "Guarda essa fogueira."
  // A câmera entra no fogo; tudo em volta escurece; as centelhas sobem.
  function scGuardaFogo(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 960, fy: 820, fs: 1.0, forca: 1.2 });
    let s = chao + roda(t, 960, 800, 1.0) + fogo + ciscos(t, 600, 0, 720, 800, 24, 83, '#FFC46A');
    const z = lerp(1.6, 2.1, E.inOut(prog(t, at(83), T1)));
    return O_(V2(fundo, s, 960, 640, z, 0, 0, 0.35) + escurece(0.35 * prog(t, at(83), T1)), { vig: 1.9 });
  }

  const cenas = [
    { a: T0, b: at(71), f: scCartao, ref: null, cut: true, dark: true },
    { a: at(71), b: at(72), f: scFogueira, ref: [[seg(71), 'João 18:18']], cut: true },
    { a: at(72), b: at(73), f: scAquece, ref: null, cut: true },
    { a: at(73), b: at(75), f: scJanela, ref: null, cut: true },
    { a: at(75), b: at(76), f: scSalao, ref: [[seg(75), 'João 18:19']], cut: true },
    { a: at(76), b: at(77), f: scTapa, ref: [[seg(76), 'João 18:22']], cut: true },
    { a: at(77), b: at(78), f: scVolta, ref: null, cut: true },
    { a: at(78), b: at(79), f: scPergunta, ref: [[seg(78), 'João 18:25']], cut: true },
    { a: at(79), b: at(80), f: scNaoSou, ref: null, cut: true },
    { a: at(80), b: at(82), f: scDividida, ref: null, cut: true },
    { a: at(82), b: at(83), f: scJura, ref: [[seg(82), 'Mateus 26:72']], cut: true },
    { a: at(83), b: T1, f: scGuardaFogo, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5], [T0, 'vento_a', 0.25, at(71) - T0],
    [at(71) - 0.1, 'whoosh2', 0.3], [at(71), 'fogo', 0.35, at(73) - at(71)], [T.fogueira - 0.1, 'fogo_cai', 0.3], [at(71), 'brasas', 0.25, at(75) - at(71)],
    [at(72) - 0.1, 'whoosh2', 0.25], [T.aquecendo - 0.4, 'pano', 0.3],
    [at(73) - 0.1, 'whoosh2', 0.25], [at(73), 'fogo', 0.2, at(75) - at(73)], [T.corta - 0.05, 'riser', 0.35], [at(75) - 0.3, 'whoosh2', 0.5],
    [at(75), 'tocha', 0.25, at(77) - at(75)], [T.interrogava - 0.2, 'pano', 0.3],
    [at(76) - 0.1, 'whoosh2', 0.25], [T.bateu - 0.12, 'whoosh2', 0.45], [T.bateu, 'chicote_a', 0.55], [T.bateu + 0.02, 'baque', 0.5],
    [at(77), 'whoosh2', 0.5], [at(77), 'fogo', 0.3, at(80) - at(77)], [at(77), 'brasas', 0.2, T1 - at(77)],
    [T.pergunta - 0.2, 'pano', 0.3], [at(79) - 0.1, 'whoosh2', 0.3], [T.nao79, 'baque', 0.42],
    [at(80) - 0.05, 'whoosh2', 0.4], [at(80) + 0.2, 'toque', 0.3], [at(81) - 0.2, 'whoosh2', 0.4], [T.nao81, 'baque', 0.32],
    [at(82) - 0.1, 'whoosh2', 0.3], [at(82), 'fogo', 0.35, T1 - at(82)], [T.jurou - 0.2, 'pano', 0.35], [T.nao82, 'baque', 0.55], [T.nao82, 'tambor', 0.4],
    [at(83) - 0.1, 'whoosh2', 0.35], [T.fogueira83, 'fogo_cai', 0.35], [T.fogueira83, 'sino_grave', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 8
// Bloco 8: o 6º momento, "o sotaque" (parte 8 do roteiro, frases 84 a 93), de LIMITES[7] a LIMITES[8].
// Mateus 26:73-74 e João 18:26: os que estavam ali chegam perto; "o seu modo de falar o denuncia" (a memória do mar da
// Galileia, em sépia); o parente de Malco insiste (a memória da orelha e da cura); os olhos dele; Pedro se amaldiçoa
// e jura.
const BLOCO_8 = (() => {
  const T0 = LIMITES[7], T1 = LIMITES[8];
  const T = {
    os: pw(84, 'os'), chegaram: pw(84, 'chegaram'), perto: pw(84, 'perto'), pedro84: pw(84, 'pedro'),
    certamente: pw(85, 'certamente'), deles: pw(85, 'deles'),
    modo: pw(86, 'modo'), falar: pw(86, 'falar'), denuncia: pw(86, 'denuncia'),
    sotaque: pw(87, 'sotaque'), galileia: pw(87, 'galileia'), entregou: pw(87, 'entregou'),
    servo: pw(88, 'servo'), insistiu: pw(88, 'insistiu'),
    parente89: pw(89, 'parente'), orelha: pw(89, 'orelha'), decepado: pw(89, 'decepado'),
    perguntou: pw(90, 'perguntou'), vi: pw(90, 'vi'), olival: pw(90, 'olival'),
    lembra: pw(91, 'lembra'), malco: pw(91, 'malco'),
    curou: pw(92, 'curou'), parente92: pw(92, 'parente'), olhando: pw(92, 'olhando'), pedro92: pw(92, 'pedro'),
    comecou: pw(93, 'começou'), amaldicoar: pw(93, 'amaldiçoar'), jurar: pw(93, 'jurar'), nao93: pw(93, 'não'), homem93: pw(93, 'homem'),
  };
  const C = { cerca: T.os - 0.1 };
  const FX = 960, FY = 880;
  // a roda em volta de Pedro: cada um chega mais perto conforme k (0 a 1)
  const ACUS = [[-1, 330, 0.9, 9], [1, 300, 0.95, 10], [-1, 560, 0.75, 11], [1, 560, 0.78, 12]];
  function cerco(t, k, foco = -1) {
    let s = '';
    ACUS.forEach(([sd, d, sc, i], j) => {
      const x = 960 + sd * lerp(d + 380, d, k), y = lerp(1000, 1060, sc) + (j > 1 ? -60 : 0);
      const fala = j === foco;
      s += fig({ x, y, s: sc, c: POVO(i), t, flip: sd > 0, noShadow: true, walk: k > 0.02 && k < 0.98 ? t * 7 + j : null, lean: -sd * 5 * k,
        face: { look: [-sd * 0.9, 0.05], blink: piscar(t, i), lid: 0.2 + 0.2 * k, brow: [[0.4 * k, 0.15], [0.4 * k, 0.15]], curve: -0.25, mw: 20 }, armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    });
    return s;
  }
  function pedroMeio(t, o = {}) {
    const P = { x: 960, y: 1240, s: 1.3, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, squash: 0.012 * resp(t), tilt: o.tilt || 0,
      face: caraPedro(t, { look: o.look || [0, 0.4], wide: o.wide || 0, brow: [[-0.65, 0.5], [-0.65, 0.5]], ...(o.face || {}) }), armL: o.armL || { to: [-100, -140] }, armR: o.armR || { to: [104, -140] } };
    return figPedro(P).tudo + calor(960, 560, 380, 0.45) + (o.suor ? _cab(P, `<path d="M 70 -40 q -8 14 0 20 q 8 -6 0 -20 Z" fill="#CFE8F8" stroke="#24405E" stroke-width="2.5"/>`) : '');
  }
  // memórias: o mar da Galileia (de dia, o barco e os pescadores) e o jardim (do bloco 4, se existir)
  function memGalileia(t) {
    const Y = 560;
    let s = ceu('dia', t, { yMax: 520 }) + montanhas(t, { y: Y, hora: 'dia', alto: 0.5 }) + marGal(t, { y: Y, hora: 'dia', seed: 87 });
    const bl = balanco(t, 0.25, 0.7);
    const B = barcoGal(t, { x: 960, y: 820 + bl.dy, s: 0.62, rot: bl.rot, vela: 'enrolada', hora: 'dia', remos: false, agua: 0.1 });
    const gente = fig({ x: -300, y: BARCO.PISO, s: 1, c: DISC(1), t, noShadow: true, face: { look: [0.7, 0.1], blink: piscar(t, 2), curve: 0.4 }, armR: { to: [150, -260], hand: 'open' } }).tudo +
      figPedro({ x: 120, y: BARCO.PISO, s: 1.05, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [-0.6, 0.1], curve: 0.5, lid: 0, brow: [[0.2, 0.3], [0.2, 0.3]], open: 0.35 * (0.5 + 0.5 * Math.sin(t * 9)) }), armL: { to: [-200, -250], hand: 'open' }, armR: { to: [150, -150] } }).tudo;
    s += B.tudo(gente) + ondaFrente(t, { y: 860, hora: 'dia', d: 0.85 });
    return olhar(s, 960, 560, 1.12);
  }
  const doBloco4 = (i, tm, alt) => (typeof BLOCO_4 !== 'undefined' && BLOCO_4.cenas[i] ? BLOCO_4.cenas[i].f(tm).svg : alt);
  const jardimAlt = (t) => { const { fundo, chao } = getsemani(t); return fundo + chao + fig({ x: 960, y: 900, s: 1, c: MALCO, t, noShadow: true, face: { look: [0, 0.2], wide: 0.5 }, armR: { to: [60, -380], hand: 'mitt' } }).tudo; };

  const scCartao = (t) => momento(t, T0, 6, 'O SOTAQUE');

  // ---------------------------------------------------------------- 84. "...os que estavam por ali chegaram perto de Pedro."
  function scCerco(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: 760, fs: 0.7 });
    const k = E.inOut(prog(t, T.chegaram - 0.5, at(85)));
    let s = chao + fogo + cerco(t, k) + pedroMeio(t, { look: [Math.sin((t - C.cerca) * 1.6) * 0.8, 0.3] });
    const [cx, cy, z] = cmv(t, C.cerca, at(85), [960, 600, 1.0], [960, 560, 1.15]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 85. "Certamente você é um deles!"
  function scCertamente(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 400, fy: 820, fs: 0.75 });
    const ap = E.out(prog(t, T.certamente - 0.2, T.certamente + 0.15));
    let s = chao + fogo;
    s += fig({ x: 1180, y: 1250, s: 1.45, c: POVO(10), t, flip: true, noShadow: true, lean: -8 * ap, bob: resp(t, 2) * 2,
      face: { look: [0.95, 0.05], blink: piscar(t, 6), lid: 0.25, brow: [[0.7 * ap, 0.05], [0.7 * ap, 0.05]], curve: -0.35, mw: 22, open: 0.38 * bocaDe(t, 85) },
      armR: { to: L2([108, -140], [270, -300], ap), hand: 'point' }, armL: { to: [-100, -150] } }).tudo + calor(1100, 560, 360, 0.45);
    s += sil(costas({ x: 330, y: 1500, s: 1.8, c: PEDRO, t, noShadow: true, bob: resp(t) * 3, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.5] }).tudo, { op: 0.75, rim: 'pnRimQ', dx: 8, dy: -4 });
    const z = 1.0 + 0.08 * prog(t, at(85), at(86)) + empurra(t, T.certamente, 0.05);
    return O_(V2(fundo, s, 960, 540, z, ...tremor(t, T.certamente, 5, 0.25), 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 86. "O seu modo de falar o denuncia."
  // Outro, de lado, põe a mão atrás da orelha (ouvindo) e sorri torto.
  function scOuvido(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 1500, fy: 840, fs: 0.75 });
    const ou = E.out(prog(t, T.modo - 0.3, T.modo + 0.1));
    let s = chao + fogo;
    s += fig({ x: 760, y: 1220, s: 1.4, c: POVO(11), t, noShadow: true, tilt: -8 * ou, lean: 4 * ou, bob: resp(t, 3) * 2,
      face: { look: [0.6, 0.0], blink: piscar(t, 5), lid: 0.35 * ou, brow: [[0.5, 0.1], [-0.3, 0.4]], curve: 0.35 * ou, mw: 24, open: 0.3 * bocaDe(t, 86) },
      armL: { to: L2([-100, -150], [-150, -430], ou), hand: 'open' }, armR: { to: L2([104, -150], [172, -215], ou * (0.75 + 0.25 * Math.sin(t * 4))), hand: 'open', bend: 'dentro' } }).tudo + calor(900, 560, 360, 0.4);
    const z = lerp(1.05, 1.18, prog(t, at(86), at(87)));
    return O_(V2(fundo, s, 900, 540, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 87. "O sotaque da Galileia entregou Pedro."
  // Em "sotaque", a memória (sépia) de Pedro no barco, na Galileia, falando alto; volta para o rosto dele, pego.
  function scSotaque(t) {
    const m0 = T.sotaque - 0.05, m1 = T.entregou - 0.1;
    return comMem(t, m0, m1, () => {
      const { fundo, chao, fogo } = patioDentro(t, { fx: 400, fy: 820, fs: 0.75 });
      const pego = E.out(prog(t, m1, m1 + 0.4));
      const s = chao + fogo + pedroMeio(t, { look: [0.4, 0.2], wide: 0.4 * pego, tilt: 4 * pego, suor: pego > 0.5 });
      return O_(V2(fundo, s, 960, 560, 1.4 + 0.08 * pego, 0, 0, 0.35), { vig: 1.6 });
    }, memGalileia);
  }
  // ---------------------------------------------------------------- 88. "E aí um servo do sumo sacerdote insistiu."
  // O parente de Malco sai do meio da roda e entra na luz do fogo.
  function parente(t, o = {}) {
    const ap = o.aponta || 0;
    return fig({ x: o.x ?? 1300, y: o.y ?? 1160, s: o.s ?? 1.2, c: PARENTE, t, flip: true, noShadow: true, lean: -8 * ap, walk: o.walk, bob: resp(t, 2) * 2,
      face: { look: [0.95, 0.08], blink: o.olhos ? 0 : piscar(t, 8), lid: 0.2 + 0.25 * ap, brow: [[0.7 * ap, 0.05], [0.7 * ap, 0.05]], curve: -0.3, mw: 20, open: o.boca || 0 },
      armR: { to: L2([108, -140], [270, -260], ap), hand: 'point' }, armL: { to: [-100, -140] } }).tudo;
  }
  function scInsiste(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: 760, fs: 0.7 });
    const vem = E.inOut(prog(t, at(88), T.insistiu + 0.1));
    let s = chao + fogo + cerco(t, 1);
    s += parente(t, { x: lerp(1800, 1480, vem), y: lerp(1000, 1140, vem), s: lerp(0.9, 1.15, vem), walk: vem > 0.02 && vem < 0.98 ? t * 7 : null, aponta: E.out(prog(t, T.insistiu, T.insistiu + 0.3)) }) + calor(1300, 600, 300, 0.4 * vem);
    s += pedroMeio(t, { look: L2([0, 0.4], [0.9, 0.05], vem) });
    const [cx, cy, z] = cmv(t, at(88), at(89), [1000, 580, 1.08], [1140, 560, 1.22]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 89. "...parente do homem cuja orelha Pedro tinha decepado."
  // Close no parente; em "orelha", a memória do golpe no jardim (bloco 4) por um instante.
  function scParente(t) {
    const m0 = T.orelha - 0.08, m1 = Math.min(at(90) - 0.05, T.decepado + 0.65);
    return comMem(t, m0, m1, () => {
      const { fundo, chao, fogo } = patioDentro(t, { fx: 500, fy: 820, fs: 0.75 });
      const s = chao + fogo + parente(t, { x: 1120, y: 1240, s: 1.45, aponta: 0 }) + calor(1060, 560, 360, 0.45);
      const z = lerp(1.0, 1.12, prog(t, at(89), at(90)));
      return O_(V2(fundo, s, 1080, 540, z, 0, 0, 0.35), { vig: 1.5 });
    }, (tt) => doBloco4(10, lerp(seg(46) + 0.05, seg(46) + 1.2, prog(tt, m0, m1)), jardimAlt(tt)));
  }
  // ---------------------------------------------------------------- 90. "Eu não o vi com ele no olival?"
  function scOlival(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: 760, fs: 0.7 });
    const ap = E.out(prog(t, T.vi - 0.3, T.vi + 0.1));
    let s = chao + fogo + cerco(t, 1) + parente(t, { x: 1480, y: 1140, s: 1.15, aponta: ap, boca: 0.35 * bocaDe(t, 90) }) + calor(1300, 600, 300, 0.4);
    s += pedroMeio(t, { look: [0.9, 0.05], wide: 0.3 * ap, tilt: 3 * ap });
    const [cx, cy, z] = cmv(t, at(90), at(91), [1120, 560, 1.18], [1060, 560, 1.3]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.olival, 0.04), 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 91. "Lembra do Malco?" (a memória da cura, bloco 4)
  function scLembra(t) {
    const tm = lerp(pw(50, 'tocou') - 0.2, pw(50, 'curou') + 0.4, prog(t, at(91), at(92)));
    return memoria(olhar(doBloco4(14, tm, jardimAlt(t)), 1000, 560, 1.06 + 0.05 * prog(t, at(91), at(92))), t, at(91));
  }
  // ---------------------------------------------------------------- 92. "...tinha um parente ali, olhando pra Pedro."
  // Os olhos do parente, de muito perto; em "olhando", a câmera volta para Pedro, suando.
  function scOlhos(t) {
    const tv = T.olhando - 0.15;
    const { fundo, chao, fogo } = patioDentro(t, { fx: 500, fy: 820, fs: 0.75 });
    if (t < tv) {
      const s = chao + fogo + parente(t, { x: 1080, y: 1300, s: 1.45, olhos: true }) + calor(1020, 560, 360, 0.5);
      const z = lerp(2.2, 2.6, prog(t, at(92), tv));
      return O_(V2(fundo, s, 1040, 1300 - 398 * 1.45 - 10, z, 0, 0, 0.35), { vig: 1.7 });
    }
    const s = chao + fogo + pedroMeio(t, { look: [0.85, 0.0], wide: 0.35, tilt: 3, suor: true });
    const z = lerp(1.65, 1.8, prog(t, tv, at(93)));
    return O_(V2(fundo, s, 960, 1240 - 398 * 1.3 + 20, z, 0, 0, 0.35), { vig: 1.7 });
  }
  // ---------------------------------------------------------------- 93. "E Pedro começou a se amaldiçoar e a jurar: Não conheço esse homem!"
  function scAmaldicoa(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: FX, fy: 760, fs: 0.7, forca: 1 + 0.5 * pulso(t, T.nao93, 0.8) });
    const br = E.out(prog(t, T.amaldicoar - 0.2, T.amaldicoar + 0.1)), grita = E.out(prog(t, T.nao93 - 0.15, T.nao93 + 0.1));
    const sac = Math.sin(t * 11) * br * (1 - grita) * 0.5;
    let s = chao + fogo + cerco(t, 1 - 0.25 * grita);
    s += pedroMeio(t, { look: [0.1 * sac, 0.15], tilt: -4 * grita + 4 * sac, wide: 0.3 * grita,
      face: { brow: grita > 0.3 ? [[0.75, 0.05], [0.75, 0.05]] : [[0.4, 0.15], [0.4, 0.15]], curve: -0.55, mw: 22, mouth: grita > 0.3 ? 'o' : null, open: 0.45 * bocaDe(t, 93) + 0.2 * grita },
      armL: { to: L2([-100, -140], [-180, -300 + 60 * sac], br), hand: 'fist' }, armR: { to: L2([104, -140], [180, -300 - 60 * sac], br), hand: 'fist' } });
    const [cx, cy, z] = cmv(t, at(93), T.nao93, [960, 580, 1.05], [960, 560, 1.25]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.nao93, 0.06), ...tremor(t, T.nao93, 10, 0.4), 0.35), { vig: 1.55 + 0.2 * grita });
  }

  const cenas = [
    { a: T0, b: C.cerca, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.cerca, b: at(85), f: scCerco, ref: [[seg(84), 'Mateus 26:73']], cut: true },
    { a: at(85), b: at(86), f: scCertamente, ref: null, cut: true },
    { a: at(86), b: at(87), f: scOuvido, ref: null, cut: true },
    { a: at(87), b: at(88), f: scSotaque, ref: null, cut: true },
    { a: at(88), b: at(89), f: scInsiste, ref: [[seg(88), 'João 18:26']], cut: true },
    { a: at(89), b: at(90), f: scParente, ref: null, cut: true },
    { a: at(90), b: at(91), f: scOlival, ref: null, cut: true },
    { a: at(91), b: at(92), f: scLembra, ref: [[seg(91), 'Lucas 22:51']], cut: true },
    { a: at(92), b: at(93), f: scOlhos, ref: null, cut: true },
    { a: at(93), b: T1, f: scAmaldicoa, ref: [[seg(93), 'Mateus 26:74']], cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5],
    [C.cerca - 0.1, 'whoosh2', 0.3], [C.cerca, 'fogo', 0.3, T1 - C.cerca], [T.chegaram - 0.4, 'passos_terra', 0.35], [T.chegaram, 'multidao', 0.15, at(85) - T.chegaram + 1],
    [at(85) - 0.1, 'whoosh2', 0.3], [T.certamente, 'baque', 0.38],
    [at(86) - 0.1, 'whoosh2', 0.28], [T.modo - 0.2, 'pano', 0.25],
    [T.sotaque - 0.15, 'whoosh2', 0.45], [T.sotaque, 'projetor', 0.3, T.entregou - T.sotaque], [T.sotaque, 'ondas', 0.3], [T.entregou - 0.1, 'whoosh2', 0.45], [T.entregou, 'coracao', 0.35],
    [at(88) - 0.1, 'whoosh2', 0.28], [at(88) + 0.2, 'passos_terra', 0.3], [T.insistiu, 'pano', 0.3],
    [at(89) - 0.1, 'whoosh2', 0.25], [T.orelha - 0.2, 'whoosh2', 0.45], [T.orelha, 'corte', 0.45], [T.decepado + 0.55, 'whoosh2', 0.4],
    [at(90) - 0.1, 'whoosh2', 0.28], [T.vi, 'baque', 0.3],
    [at(91) - 0.05, 'whoosh2', 0.4], [at(91), 'projetor', 0.35, at(92) - at(91)], [at(91) + 0.2, 'ceu_abre', 0.25],
    [at(92) - 0.05, 'whoosh2', 0.3], [at(92), 'coracao', 0.35], [T.olhando - 0.15, 'whoosh2', 0.4], [T.olhando, 'coracao', 0.4],
    [at(93) - 0.1, 'whoosh2', 0.3], [T.amaldicoar, 'pano', 0.35], [T.nao93, 'baque', 0.6], [T.nao93, 'tambor', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 9
// Bloco 9: o 7º momento, "o galo" (parte 9 do roteiro, frases 94 a 105), de LIMITES[8] a LIMITES[9].
// Lucas 22:60-62, Marcos 14:72, Lucas 23:49, João 19:26: o galo canta (mudo: só a animação e os arcos), a segunda vez;
// Jesus se volta e olha para Pedro; Pedro se lembra, sai e chora. Horas depois, as três cruzes de longe; os conhecidos
// de longe; o discípulo amado perto da cruz (a cruz cortada no alto, sem nome); "E Pedro?": a fogueira apagada; os
// quatro evangelhos; a cruz ao longe e o lugar vazio.
const BLOCO_9 = (() => {
  const T0 = LIMITES[8], T1 = LIMITES[9];
  const T = {
    falando: pw(94, 'falando'), quando: pw(94, 'quando'), galo: pw(94, 'galo'), cantou: pw(94, 'cantou'),
    marcos: pw(95, 'marcos'), preciso: pw(95, 'preciso'), segunda: pw(95, 'segunda'), como: pw(95, 'como'), dito: pw(95, 'dito'),
    lucas96: pw(96, 'lucas'), nenhum: pw(96, 'nenhum'), senhor: pw(96, 'senhor'), voltou: pw(96, 'voltou-se'), olhou: pw(96, 'olhou'), pedro96: pw(96, 'pedro'),
    lembrou: pw(97, 'lembrou'), palavra: pw(97, 'palavra'),
    saiu: pw(98, 'saiu'), chorou: pw(99, 'chorou'), amargamente: pw(99, 'amargamente'),
    horas: pw(100, 'horas'), crucificado: pw(100, 'crucificado'),
    todos101: pw(101, 'todos'), conheciam: pw(101, 'conheciam'), longe: pw(101, 'longe'),
    discipulo: pw(102, 'discípulo'), aquele: pw(102, 'aquele'), amava: pw(102, 'amava'), perto: pw(102, 'perto'), cruz102: pw(102, 'cruz'),
    epedro: pw(103, 'pedro'),
    nenhum104: pw(104, 'nenhum'), quatro: pw(104, 'quatro'), evangelhos: pw(104, 'evangelhos'), pedro104: pw(104, 'pedro'), ali: pw(104, 'ali'),
    prometeu: pw(105, 'prometeu'), morrer: pw(105, 'morrer'), nao105: pw(105, 'não'), aparece: pw(105, 'aparece'), morte: pw(105, 'morte'),
  };
  const C = { galo: T.quando - 0.1 };
  const TOPO = 450, GX = 1560, GY = TOPO - 18;
  const doBloco3 = (i, tm, alt) => (typeof BLOCO_3 !== 'undefined' && BLOCO_3.cenas[i] ? BLOCO_3.cenas[i].f(tm).svg : alt);
  const ceiaAlt = (t) => { const { fundo, mesa } = salaCeia(t); return fundo + sentado({ x: 960, y: 780, s: 0.86, c: JESUS, t, face: { look: [0.6, 0.1], blink: piscar(t, 3), open: 0.3 * (0.5 + 0.5 * Math.sin(t * 9)) } }).tudo + mesa; };
  // o rosto calmo de Jesus (Lucas 22:61): olha direto, sem raiva
  const rostoJesus = (t, o = {}) => ({ look: [0, 0.15], blink: piscar(t, 5), lid: 0.25, brow: [[-0.35, 0.35], [-0.35, 0.35]], curve: -0.05, mw: 18, ...o });

  const scCartao = (t) => momento(t, T0, 7, 'O GALO');

  // ---------------------------------------------------------------- 94. "...quando o galo cantou."
  // Pedro ainda de boca aberta, de costas, perto do fogo; o galo no alto do muro; em "galo" a câmera corre até ele, e
  // ele canta, mudo (os arcos).
  function scGalo(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 700, fy: 900, fs: 0.8 });
    let s = chao + galo(GX, GY, 1.0, t, { canta: T.galo });
    s += figP(380, 860, 0.62, POVO(9), t, { olhar: 0.6, sil: '#2A1E18' }) + figP(1020, 860, 0.62, POVO(10), t, { olhar: -0.6, flip: true, sil: '#2A1E18' }) + fogo;
    const congela = E.out(prog(t, T.galo, T.galo + 0.3));
    s += sil(costas({ x: 760, y: 1250, s: 1.3, c: PEDRO, t, noShadow: true, tilt: lerp(-4, 6, congela), bob: resp(t) * 3 * (1 - congela),
      armL: { to: L2([-180, -300], [-120, -180], congela), hand: 'fist' }, armR: { to: L2([180, -300], [120, -180], congela), hand: 'fist' }, luz: [-1, 0.5] }).tudo, { op: 0.65, rim: 'pnRimQ', dx: -6, dy: -4 });
    const vai = E.inOut(prog(t, T.galo - 0.35, T.galo + 0.1));
    const cx = lerp(820, GX, vai), cy = lerp(620, GY - 80, vai), z = lerp(1.05, 2.3, vai) + empurra(t, T.galo + 0.05, 0.08);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 95. "Marcos é mais preciso: era a segunda vez, como Jesus tinha dito."
  // O galo de perto canta de novo em "segunda"; em "como Jesus tinha dito", a memória da ceia (bloco 3).
  function scSegunda(t) {
    const m0 = T.como - 0.05, m1 = at(96) - 0.05;
    return comMem(t, m0, m1, () => {
      const { fundo, chao } = patioDentro(t, { fx: 700, fy: 900, fs: 0.8 });
      const s = chao + galo(GX, GY, 1.0, t, { canta: T.segunda - 0.1 });
      const z = lerp(2.4, 2.7, prog(t, at(95), m0)) + empurra(t, T.segunda, 0.08);
      return O_(V2(fundo, s, GX - 20, GY - 90, z, 0, 0, 0.35), { vig: 1.6 });
    }, (tt) => olhar(doBloco3(5, lerp(pw(29, 'antes'), pw(29, 'vezes') + 0.3, prog(tt, m0, m1)), ceiaAlt(tt)), 1000, 540, 1.1));
  }
  // ---------------------------------------------------------------- 96. "...o Senhor voltou-se e olhou diretamente para Pedro."
  // Plano geral: Jesus levado pelos guardas, saindo pela porta do outro lado do pátio; em "voltou-se" ele para e vira a
  // cabeça; em "olhou", o rosto dele de perto, calmo; em "Pedro", o contraplano: Pedro, de frente, paralisado.
  function scOlhar(t) {
    const tc = T.olhou - 0.12, tp = T.pedro96 - 0.12;
    if (t < tc) {
      const { fundo, chao, fogo } = patioDentro(t, { fx: 520, fy: 960, fs: 0.8, porta: 1500 });
      let s = chao;
      const anda = prog(t, at(96), T.voltou), para = t > T.voltou;
      const vira = E.inOut(prog(t, T.voltou - 0.1, T.voltou + 0.4));
      const jx = lerp(1560, 1330, E.out(anda));
      s += figP(jx + 170, 772, 0.62, GUARDA(2), t, { flip: true, sil: '#2A1E18' }) + guardaTocha(jx - 160, 772, 0.62, t, 3, { flip: true });
      s += fig({ x: jx, y: 780, s: 0.6, c: JESUS, t, flip: vira < 0.5, noShadow: true, walk: para ? null : t * 6, face: rostoJesus(t, { look: [vira > 0.5 ? -0.85 : 0.85, 0.2] }),
        armL: { to: [-30, -210], hand: 'mitt', front: true }, armR: { to: [30, -210], hand: 'mitt', front: true } }).tudo;
      s += fogo + sil(figPedro({ x: 700, y: 1180, s: 1.05, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0.8, -0.1] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo, { op: 0.45, rim: 'pnRimQ', dx: 6, dy: -4 });
      const [cx, cy, z] = cmv(t, at(96), T.voltou + 0.3, [1000, 620, 1.0], [1150, 560, 1.22]);
      return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.55 });
    }
    if (t < tp) {
      // o rosto de Jesus, de perto, olhando para a câmera (para Pedro)
      const fundo = noiteCruz(t, { cx: 600, cy: 340, cs: 0.4, lado: 1 });
      let s = muroPatio(t, { y: 900, topo: 520, fx: 960, porta: null, luz: 0.5 });
      const o = { x: 960, y: 1420, s: 2.0, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJesus(t, { blink: 0 }), armL: { to: [-30, -210], hand: 'mitt', front: true }, armR: { to: [30, -210], hand: 'mitt', front: true } };
      s += fig(o).tudo + calor(700, 600, 520, 0.4);
      const z = lerp(1.0, 1.06, prog(t, tc, tp));
      return O_(V2(fundo, s, 960, 1420 - 398 * 2 + 40, z, 0, 0, 0.3), { vig: 1.7 });
    }
    // o contraplano: Pedro
    const { fundo, chao, fogo } = patioDentro(t, { fx: 400, fy: 900, fs: 0.8 });
    const s = chao + fogo + figPedro({ x: 960, y: 1300, s: 1.5, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0, 0.1], wide: 0.6, lid: 0, blink: 0, brow: [[-0.7, 0.7], [-0.7, 0.7]], curve: -0.2, open: 0.15 }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo + calor(800, 560, 420, 0.45);
    const z = lerp(1.05, 1.15, prog(t, tp, at(97)));
    return O_(V2(fundo, s, 960, 1300 - 398 * 1.5 + 30, z, 0, 0, 0.35), { vig: 1.65 });
  }
  // ---------------------------------------------------------------- 97. "Pedro se lembrou da palavra de Jesus."
  function scLembrou(t) {
    const m0 = T.lembrou - 0.05, m1 = at(98) - 0.1;
    return comMem(t, m0, m1, () => {
      const { fundo, chao, fogo } = patioDentro(t, { fx: 400, fy: 900, fs: 0.8 });
      const s = chao + fogo + figPedro({ x: 960, y: 1300, s: 1.5, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0, 0.3], wide: 0.4, brow: [[-0.8, 0.7], [-0.8, 0.7]] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
      return O_(V2(fundo, s, 960, 730, 1.2, 0, 0, 0.35), { vig: 1.7 });
    }, (tt) => olhar(doBloco3(5, lerp(pw(28, 'você'), pw(28, 'mim') + 0.3, prog(tt, m0, m1)), ceiaAlt(tt)), 1020, 520, 1.18));
  }
  // ---------------------------------------------------------------- 98. "Saiu dali."
  function scSaiu(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 500, fy: 900, fs: 0.8, porta: 1420 });
    const u = E.in(prog(t, at(98), at(99) + 0.2));
    const s = chao + fogo + costas({ x: lerp(900, 1400, u), y: lerp(1250, 760, u), s: lerp(1.25, 0.55, u), c: PEDRO, t, noShadow: true, walk: (t - at(98)) * 9, lean: 6, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [-1, 0.4] }).tudo;
    return O_(V2(fundo, s, 1100, 600, 1.05, 0, 0, 0.35), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 99. "E chorou amargamente."
  // Do lado de fora, de noite, encostado no muro: Pedro desce até o chão e chora (as lágrimas descem).
  function scChora(t) {
    const fundo = noiteCruz(t, { cx: 1450, cy: 300, cs: 0.5, lado: -1 });
    let s = muroPatio(t, { y: 860, topo: 420, fx: 960, porta: null, luz: 0.15 });
    const desce = E.inOut(prog(t, at(99) - 0.2, T.amargamente));
    const solu = Math.sin(t * 7) * prog(t, T.chorou, T.chorou + 0.4);
    const o = { x: 960, y: 1000, s: 1.3, c: PEDRO, t, k: desce, pedro: true, tilt: 8 * desce + 2 * solu, lean: 4 * desce, bob: 4 * solu,
      face: caraPedro(t, { look: [0, 0.8], lid: 0.6, blink: 0, brow: [[-0.9, 0.75], [-0.9, 0.75]], curve: -0.7, mw: 22, mouth: 'o', open: 0.25 + 0.1 * solu }),
      hy: 62 * desce, armL: { to: [-40, -300], hand: 'mitt' }, armR: { to: [40, -300], hand: 'mitt' } };   // a cabeça baixa até as mãos, antebraços em pé (antes os cotovelos abriam na altura do ombro)
    s += sentado(o).tudo + lagrima(o.k ? { ...o, y: o.y + 140 * o.s * o.k } : o, t, prog(t, T.chorou - 0.2, T.chorou + 0.3));
    s += escurece(0.2, '#0A1430');
    const z = lerp(1.05, 1.3, E.inOut(prog(t, at(99), T1)));
    return O_(V2(fundo, s, 960, 640, lerp(1.05, 1.28, prog(t, at(99), at(100))), 0, 0, 0.3), { vig: 1.75 });
  }
  // ---------------------------------------------------------------- 100-101. as três cruzes, de longe; os conhecidos de longe (Lucas 23:49)
  function golgota(t, o = {}) {
    const id = 'pnGol' + (UID++);
    let f = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2230"/><stop offset="0.6" stop-color="#5A3E3E"/><stop offset="1" stop-color="#8A5E4A"/></linearGradient><rect x="-600" y="-500" width="3120" height="1700" fill="url(#${id})"/>`;
    f += OP(0.5, cloud(400 + 20 * Math.sin(t * 0.2), 200, 2.2, '#3A2E36', '#2A2228') + cloud(1500, 160, 2.6, '#3A2E36', '#2A2228'));
    const cx = o.cx ?? 1300, cy = o.cy ?? 520, cs = o.cs ?? 0.42;
    f += G(cx - 250 * cs * 2, cy + 60 * cs, cs * 0.8, cruzMadeira(-1, 0.3)) + G(cx + 250 * cs * 2, cy + 60 * cs, cs * 0.8, cruzMadeira(-1, 0.3));
    f += cruzMonte(cx, cy, cs, { rim: 0.3, cor: '#241C24' });
    return f;
  }
  function scCruzes(t) {
    const f = golgota(t);
    const z = lerp(1.25, 1.1, E.out(prog(t, at(100), at(101))));
    return O_(olhar(f, 1260, 470, z + empurra(t, T.crucificado, 0.04)), { vig: 1.6 });
  }
  function scLonge(t) {
    const f = golgota(t, { cx: 1500, cy: 470, cs: 0.36 });
    let s = `<path d="M -700 860 C 0 820 900 880 2620 840 L 2620 1600 L -700 1600 Z" fill="#2A2026" ${stk(5)}/>`;
    // os conhecidos e as mulheres da Galileia, de pé, longe, olhando para as cruzes
    [[260, 0.95, MULHER(0)], [400, 1.0, POVO(2)], [540, 0.92, MULHER(1)], [680, 1.02, DISC(5)], [820, 0.9, MULHER(2)], [960, 0.98, DISC(8)]].forEach(([x, k, c], i) => {
      s += figP(x, 880 + (i % 2) * 14, k * 0.85, c, t, { olhar: 0.8, sil: '#1A1418' });
    });
    const [cx, cy, z] = cmv(t, at(101), at(102), [1300, 560, 1.15], [800, 620, 1.0]);
    return O_(V2(f, s, cx, cy, z, 0, 0, 0.5), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 102. o discípulo amado perto da cruz (João 19:26)
  // Ao pé da cruz do meio (cortada no alto): o discípulo, jovem, ao lado das mulheres, olha para cima.
  function scPerto(t) {
    const id = 'pnPt' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2A30"/><stop offset="1" stop-color="#7A4E40"/></linearGradient><rect x="-600" y="-500" width="3120" height="1700" fill="url(#${id})"/>`;
    s += `<path d="M -700 900 C 0 870 900 920 2620 880 L 2620 1600 L -700 1600 Z" fill="#3A2A2A" ${stk(5)}/>`;
    s += G(1180, 940, 2.6, `<path d="M -19 4 L -17 -428 L 17 -432 L 19 4 Z" fill="#2E2220" ${stk(5, '#0A080C')}/>`) + `<path d="M 1110 950 Q 1180 900 1250 950 Z" fill="#2A2026"/>`;
    const olha = E.out(prog(t, T.aquele - 0.3, T.amava));
    s += fig({ x: 860, y: 1080, s: 1.05, c: JOAO, t, noShadow: true, bob: resp(t, 1) * 2, face: { look: [0.5, lerp(0, -0.9, olha)], blink: piscar(t, 4), lid: 0.2, brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: -0.4, mw: 18 },
      armL: { to: [-100, -150] }, armR: { to: [60, -220], hand: 'mitt', front: true } }).tudo;
    s += fig({ x: 620, y: 1060, s: 0.98, c: MULHER(0), t, noShadow: true, face: { look: [0.6, -0.8], blink: piscar(t, 6), lid: 0.3, brow: [[-0.7, 0.6], [-0.7, 0.6]], curve: -0.5 }, armL: { to: [-40, -230], hand: 'mitt', front: true }, armR: { to: [40, -230], hand: 'mitt', front: true } }).tudo;
    const [cx, cy, z] = cmv(t, at(102), at(103), [880, 640, 1.15], [860, 580, 1.25]);
    return O_(olhar(s, cx, cy, z), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 103. "E Pedro?" A fogueira do pátio apagada, fumaça.
  function scApagada(t) {
    const { fundo, chao } = patioDentro(t, { fx: 960, fy: 880, fs: 0.9 });
    let s = chao.replace(/opacity="0\.9[0-9]*"/, 'opacity="0.2"') + escurece(0.45);
    s += `<ellipse cx="960" cy="880" rx="150" ry="36" fill="#1E1612" ${stk(5)}/>` + tora(810, 850, 950, 840, 30, t, 1) + tora(1110, 852, 970, 838, 30, t, 2);
    for (let k = 0; k < 7; k++) s += `<circle cx="${f1(900 + k * 20)}" cy="${f1(860 + Math.sin(k * 2) * 6)}" r="9" fill="#E2541E" opacity="${r3(0.35 + 0.25 * Math.sin(t * 3 + k))}"/>`;
    s += smoke(960, 840, t, 5, 103, 0.5, '#6E6862');
    return O_(V2(fundo, s, 960, 700, lerp(1.4, 1.5, prog(t, at(103), at(104))), 0, 0, 0.35), { vig: 1.8 });
  }
  // ---------------------------------------------------------------- 104. "Nenhum dos quatro evangelhos coloca Pedro ali."
  // Quatro rolos abertos lado a lado (cena inteira, como um cartão); em "Pedro ali", um contorno tracejado vazio.
  function scRolos(t) {
    let s = _fundoCartao(t, t - at(104), 104);
    ['MATEUS', 'MARCOS', 'LUCAS', 'JOÃO'].forEach((nm, i) => {
      const x = 960 + (i - 1.5) * 400, ab = EZ.over(prog(t, T.quatro - 0.2 + i * 0.12, T.quatro + 0.2 + i * 0.12));
      if (ab <= 0) return;
      const h = 380 * ab;
      let g = `<rect x="-140" y="${f1(-h / 2)}" width="280" height="${f1(h)}" fill="#EFE2C4" ${stk(6)}/>`;
      for (let l = 0; l < 7; l++) { const y = -h / 2 + 60 + l * 42; if (y < h / 2 - 30) g += `<rect x="-104" y="${f1(y)}" width="${170 + (l % 3) * 20}" height="9" rx="4.5" fill="#B9A882"/>`; }
      g += `<rect x="-160" y="${f1(-h / 2 - 30)}" width="320" height="38" rx="19" fill="#8A6A3A" ${stk(5)}/><rect x="-160" y="${f1(h / 2 - 8)}" width="320" height="38" rx="19" fill="#8A6A3A" ${stk(5)}/>`;
      g += `<text x="0" y="${f1(h / 2 + 100)}" text-anchor="middle" font-family="Gasoek One" font-size="46" fill="#E4B750" opacity="${r3(clamp(ab))}">${nm}</text>`;
      s += G(x, 400, 1, g);
    });
    const vz = E.out(prog(t, T.pedro104 - 0.1, T.ali + 0.2));
    if (vz > 0) s += OP(vz * (0.6 + 0.2 * Math.sin(t * 4)), `<g transform="translate(960 400)"><circle cx="0" cy="-120" r="60" fill="none" stroke="#FFF6E8" stroke-width="7" stroke-dasharray="16 12"/><path d="M -90 120 L -70 -40 Q 0 -70 70 -40 L 90 120 Z" fill="none" stroke="#FFF6E8" stroke-width="7" stroke-dasharray="16 12"/></g>`);
    const z = 1 + 0.04 * prog(t, at(104), at(105));
    return O_(cam(s, 960, 480, z), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 105. "O homem que prometeu morrer com Jesus não aparece na morte de Jesus."
  // A cruz ao longe; na frente, o contorno tracejado de Pedro, que some em "não aparece".
  function scVazio(t) {
    const f = golgota(t, { cx: 1300, cy: 520, cs: 0.4 });
    let s = `<path d="M -700 880 C 0 850 900 900 2620 860 L 2620 1600 L -700 1600 Z" fill="#2A2026" ${stk(5)}/>`;
    const some = 1 - E.inOut(prog(t, T.nao105 - 0.1, T.aparece + 0.4));
    if (some > 0.01) s += OP(some * (0.7 + 0.15 * Math.sin(t * 3)), `<g transform="translate(600 960) scale(1.1)"><circle cx="0" cy="-400" r="96" fill="none" stroke="#FFF6E8" stroke-width="8" stroke-dasharray="18 14"/><path d="M -110 0 L -96 -280 Q 0 -320 96 -280 L 110 0 Z" fill="none" stroke="#FFF6E8" stroke-width="8" stroke-dasharray="18 14"/></g>`);
    const [cx, cy, z] = cmv(t, at(105), T1, [800, 600, 1.15], [1100, 520, 1.0]);
    return O_(V2(f, s, cx, cy, z, 0, 0, 0.5), { vig: 1.6 });
  }

  const cenas = [
    { a: T0, b: C.galo, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.galo, b: at(95), f: scGalo, ref: [[seg(94), 'Lucas 22:60']], cut: true },
    { a: at(95), b: at(96), f: scSegunda, ref: [[seg(95), 'Marcos 14:72']], cut: true },
    { a: at(96), b: at(97), f: scOlhar, ref: [[seg(96), 'Lucas 22:61']], cut: true },
    { a: at(97), b: at(98), f: scLembrou, ref: null, cut: true },
    { a: at(98), b: at(99), f: scSaiu, ref: [[seg(98), 'Lucas 22:62']], cut: true },
    { a: at(99), b: at(100), f: scChora, ref: null, cut: true },
    { a: at(100), b: at(101), f: scCruzes, ref: null, cut: true },
    { a: at(101), b: at(102), f: scLonge, ref: [[seg(101), 'Lucas 23:49']], cut: true },
    { a: at(102), b: at(103), f: scPerto, ref: [[seg(102), 'João 19:26']], cut: true },
    { a: at(103), b: at(104), f: scApagada, ref: null, cut: true },
    { a: at(104), b: at(105), f: scRolos, ref: null, cut: true, dark: true },
    { a: at(105), b: T1, f: scVazio, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5],
    [C.galo - 0.1, 'whoosh2', 0.3], [C.galo, 'fogo', 0.25, at(96) - C.galo], [T.galo - 0.35, 'whoosh2', 0.5], [T.galo, 'sino_grave', 0.4],
    [at(95) - 0.05, 'whoosh2', 0.3], [T.segunda - 0.1, 'sino_grave', 0.35], [T.como - 0.15, 'whoosh2', 0.45], [T.como, 'projetor', 0.3, at(96) - T.como],
    [at(96) - 0.1, 'whoosh2', 0.35], [at(96), 'passos_b', 0.25], [T.voltou, 'pano', 0.3], [T.olhou - 0.12, 'whoosh2', 0.3], [T.olhou, 'coracao', 0.45], [T.pedro96 - 0.12, 'whoosh2', 0.3], [T.pedro96, 'coracao', 0.5],
    [T.lembrou - 0.15, 'whoosh2', 0.45], [T.lembrou, 'projetor', 0.3, at(98) - T.lembrou], [at(98) - 0.15, 'whoosh2', 0.45],
    [at(98), 'corrida', 0.4], [at(99) - 0.1, 'whoosh2', 0.3], [at(99), 'vento_a', 0.3, at(100) - at(99)], [T.chorou, 'pano', 0.25],
    [at(100) - 0.1, 'whoosh2', 0.35], [at(100), 'vento_a', 0.35, at(103) - at(100)], [T.crucificado + 0.1, 'baque', 0.45], [T.crucificado + 0.1, 'sino_grave', 0.4],
    [at(101) - 0.1, 'whoosh2', 0.25], [at(102) - 0.1, 'whoosh2', 0.25], [T.amava, 'coracao', 0.3],
    [at(103) - 0.1, 'whoosh2', 0.35], [at(103), 'brasas', 0.25, at(104) - at(103)],
    [at(104) - 0.05, 'whoosh2', 0.3], ...[0, 1, 2, 3].map((i) => [T.quatro + i * 0.12, 'pergaminho', 0.3]), [T.pedro104, 'sugada', 0.3],
    [at(105) - 0.1, 'whoosh2', 0.3], [at(105), 'vento_a', 0.3, T1 - at(105)], [T.aparece, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 10
// Bloco 10: o fechamento (parte 10 do roteiro, frases 106 a 157), de LIMITES[9] a LIMITES[10] (= AUDIO_END + 0,2).
// A volta para a pergunta do começo (rebobina até o gancho); a resposta (espírito pronto, carne fraca) com memórias dos
// blocos anteriores em sépia; "negar a si mesmo" x "negou Jesus"; o pátio ao amanhecer; o túmulo e o recado "e a Pedro";
// a pesca, a rede cheia, "É o Senhor!", o salto; as brasas com peixe; as duas fogueiras; as três perguntas; "cuide das
// minhas ovelhas"; jovem e velho (sem crucificação: os braços abertos e alguém que o leva); "darei a minha vida";
// "siga-me"; o jantar; "e quanto a ele?"; Pentecostes e os batismos; a pessoa de hoje; o envio; o app.
const BLOCO_10 = (() => {
  const T0 = LIMITES[9], T1 = LIMITES[10];
  const p = (i, w, n) => (n ? pwn(i, w, n) : pw(i, w));
  const T = {
    volta: p(106, 'volta'), negou107: p(107, 'negou'), o108: p(108, 'o'), pedro109: p(109, 'pedro'), jurou: p(110, 'jurou'), lutou: p(110, 'lutou'),
    vigiar: p(111, 'vigiar'), dormiu: p(111, 'dormiu'), carne112: p(112, 'carne'), diante: p(112, 'diante'),
    negar113: p(113, 'negar'), si: p(113, 'si'), negou114: p(114, 'negou'), jesus114: p(114, 'jesus'),
    termina: p(115, 'termina'), patio115: p(115, 'pátio'),
    tumulo: p(116, 'túmulo'), mulheres: p(116, 'mulheres'), recado: p(116, 'recado'), vao: p(116, 'vão'), pedro116: p(116, 'pedro'),
    pedro117: p(117, 'pedro'), nome: p(118, 'nome'),
    disse119: p(119, 'disse'), vou: p(119, 'vou'), pescar: p(119, 'pescar'), barco: p(120, 'barco'),
    amanhecer: p(121, 'amanhecer'), homem121: p(121, 'homem'), lancar: p(121, 'lançar'), direito: p(121, 'direito'),
    encheu: p(122, 'encheu'), alguem: p(123, 'alguém'), senhor123: p(123, 'senhor'), jogou: p(123, 'jogou'), mar: p(123, 'mar'),
    fogueira124: p(124, 'fogueira'), peixe: p(124, 'peixe'), pao: p(124, 'pão'),
    livro: p(125, 'livro'), palavra125: p(125, 'palavra'), fogueira125: p(125, 'fogueira'), duas125: p(125, 'duas'), vezes125: p(125, 'vezes'),
    noite126: p(126, 'noite'), negou126: p(126, 'negou'), praia127: p(127, 'praia'),
    fogo128: p(128, 'fogo'), perguntou128: p(128, 'perguntou'), simao: p(128, 'simão'), ama: p(128, 'ama'),
    magoado: p(132, 'magoado'), respondeu133: p(133, 'respondeu'), sabes: p(133, 'sabes'), amo: p(133, 'amo'),
    tres134: p(134, 'três'), tres135: p(135, 'três'),
    cuide: p(136, 'cuide'), ovelhas: p(136, 'ovelhas'),
    esperava: p(137, 'esperava'), jovem: p(137, 'jovem'), vestia: p(137, 'vestia-se'), queria: p(137, 'queria'),
    velho: p(138, 'velho'), estendera: p(138, 'estenderá'), maos: p(138, 'mãos'), outra: p(138, 'outra'), vestira: p(138, 'vestirá'), levara: p(138, 'levará'), deseja: p(138, 'deseja'),
    explica: p(139, 'explica'), morte139: p(139, 'morte'), glorificar: p(139, 'glorificar'),
    promessa: p(140, 'promessa'), darei: p(141, 'darei'), nao142: p(142, 'não'), cumpriu: p(142, 'cumpriu'), cumprir: p(143, 'cumprir'),
    siga144: p(144, 'siga-me'), jantar145: p(145, 'jantar'), seguirao: p(146, 'seguirão'),
    olhou147: p(147, 'olhou'), outro147: p(147, 'outro'), ele147: p(147, 'ele'),
    respondeu148: p(148, 'respondeu'), importa: p(148, 'importa'), siga149: p(149, 'siga-me'),
    levantou: p(150, 'levantou'), voz: p(150, 'voz'), multidao: p(150, 'multidão'), batizadas: p(151, 'batizadas'), mil: p(151, 'mil'),
    caiu152: p(152, 'caiu'), amava153: p(153, 'amava'), siga154: p(154, 'siga-me'),
    falhou: p(155, 'falhou'), nunca155: p(155, 'nunca'), palavra155: p(155, 'palavra'), siga155: p(155, 'siga-me'),
    manda: p(156, 'manda'), alguem156: p(156, 'alguém'), ouvir: p(156, 'ouvir'), pregaai: p(157, 'pregaai'),
  };

  // ================================================================ quadros dos blocos anteriores (memórias)
  const BLOCOS = () => [typeof BLOCO_1 !== 'undefined' ? BLOCO_1 : null, typeof BLOCO_2 !== 'undefined' ? BLOCO_2 : null, typeof BLOCO_3 !== 'undefined' ? BLOCO_3 : null,
    typeof BLOCO_4 !== 'undefined' ? BLOCO_4 : null, typeof BLOCO_5 !== 'undefined' ? BLOCO_5 : null, typeof BLOCO_6 !== 'undefined' ? BLOCO_6 : null,
    typeof BLOCO_7 !== 'undefined' ? BLOCO_7 : null, typeof BLOCO_8 !== 'undefined' ? BLOCO_8 : null, typeof BLOCO_9 !== 'undefined' ? BLOCO_9 : null];
  // o quadro do vídeo no instante tm (de qualquer bloco anterior); sem o bloco, um pátio à noite
  function quadro(tm) {
    tm = Math.min(tm, T0 - 0.05);
    for (const b of BLOCOS()) if (b) { const c = b.cenas.find((c) => c.a <= tm && c.b > tm); if (c) return c.f(tm).svg; }
    const { fundo, chao, fogo } = patioDentro(tm, { fx: 960, fy: 880 });
    return BONECO_DEFS + PN_DEFS + fundo + chao + fogo;
  }
  // montagem de memórias em sépia: lista de [t0, tm0, tm1] (cada trecho vai até o t0 do próximo; tm corre de tm0 a tm1)
  function montagem(t, lista, fimT, o = {}) {
    let k = 0;
    for (let i = 0; i < lista.length; i++) if (t >= lista[i][0]) k = i;
    const [a, tm0, tm1] = lista[k], b = k + 1 < lista.length ? lista[k + 1][0] : fimT;
    const tm = lerp(tm0, tm1, clamp((t - a) / Math.max(0.01, b - a)));
    const z = (o.z || 1.04) + 0.03 * prog(t, a, b);
    const M = memoria(cam(quadro(tm), 960, 540, z), t, lista[0][0], { semClarao: true });
    const fl = 0.8 * (1 - prog(t, a, a + 0.22));
    return { svg: M.svg + clarao(fl), html: '' };
  }
  // ================================================================ a praia (João 21)
  function praiaCena(t, hora = 'aurora', o = {}) {
    const fundo = ceu(hora, t, hora === 'noite' ? { lua: false, estrelas: 0.7, yMax: 520 } : { solX: o.solX ?? 1500, solY: o.solY ?? 470 }) + (hora === 'noite' ? luaCheia(1500, 160, 50) : '') +
      marGal(t, { y: 560, bravo: 0.06, hora, reflexo: o.solX ?? 1500, seed: 71 });
    const chao = praia(t, { lado: 'baixo', y: o.y ?? 760, hora, seed: 85 });
    return { fundo, chao };
  }
  // Jesus e Pedro sentados perto das brasas (João 21:9-15); o.j / o.p: rosto e braços
  function fogoPraia(t, o = {}) {
    const { fundo, chao } = praiaCena(t, 'aurora');
    let s = chao + luzFogo(960, 940, 560, t, 0.7);
    s += sentado({ x: 680, y: 980, s: 1.0, c: JESUS, t, face: { look: [0.85, 0.1], blink: piscar(t, 4), lid: 0.15, curve: 0.1, mw: 18, ...(o.j || {}) }, armL: { to: [-100, -140] }, armR: { to: o.jBraco || [104, -140], hand: 'open' } }).tudo;
    s += sentado({ x: 1260, y: 990, s: 1.02, c: PEDRO, t, pedro: true, flip: true, face: caraPedro(t, { look: [0.85, 0.1], lid: 0.2, curve: -0.1, ...(o.p || {}) }), armL: o.pBracoL || { to: [-100, -140] }, armR: o.pBracoR || { to: [104, -140] } }).tudo;
    if (o.lagrima) s += lagrima({ x: 1260, y: 990 + 140 * 1.02, s: 1.02, c: PEDRO, flip: true, face: { look: [0.85, 0.1] } }, t, o.lagrima);
    s += brasasPeixe(960, 1010, 0.9, t) + ciscos(t, 760, 600, 400, 300, 8, 128, '#FFC46A');
    s += `<g style="mix-blend-mode:screen">${brilho(1500, 470, 900, 0.25, 'jzGlow')}</g>`;
    return { fundo, s };
  }
  const ANJO = { skin: '#E0AC69', hair: '#3A2A22', hairType: 'short', robe: '#FFFFFF', sash: '#F2E6C8', shoe: '#E8E2D6' };
  const pt = (t, a, b) => prog(t, a, b);

  // ---------------------------------------------------------------- 106. "Agora volta pra pergunta do começo." (rebobina)
  function scRebobina(t) {
    const r = E.in(pt(t, at(106) + 0.05, at(106) + 1.5));
    if (r < 1) {
      const tr = lerp(T0 - 0.5, 1.6, r);
      const q = quadro(tr);
      let linhas = '';
      const R = rng(Math.floor(t * 30));
      for (let i = 0; i < 5; i++) linhas += `<rect x="0" y="${f1(R() * H)}" width="${W}" height="${f1(4 + R() * 10)}" fill="#FFFFFF" opacity="${r3(0.15 + R() * 0.2)}"/>`;
      return { svg: `<g filter="url(#jzSepia)"><g transform="translate(${f1((R() - 0.5) * 30)} 0)">${q}</g></g>` + linhas + clarao(0.3 * pulso(t, at(106), 0.3)), html: '' };
    }
    const q = quadro(1.6);
    return { svg: cam(q, 960, 540, 1 + 0.03 * pt(t, at(106) + 1.5, at(107))) + clarao(0.6 * (1 - pt(t, at(106) + 1.5, at(106) + 1.8))), html: '' };
  }
  // ---------------------------------------------------------------- 107. "Por que o homem da espada negou Jesus?"
  function scPergunta(t) {
    const tc = T.negou107 - 0.1;
    if (t < tc) return { svg: cam(quadro(lerp(pw(2, 'cortou') - 0.5, pw(2, 'cortou') + 0.5, pt(t, at(107), tc))), 960, 540, 1.04), html: '' };
    return { svg: cam(quadro(lerp(pw(3, 'não') - 0.15, pw(3, 'homem') + 0.2, pt(t, tc, at(108)))), 960, 540, 1.04) + clarao(0.5 * (1 - pt(t, tc, tc + 0.2))), html: '' };
  }
  // ---------------------------------------------------------------- 108. "Jesus tinha respondido no jardim: O espírito está pronto, mas a carne é fraca."
  const scJardim = (t) => montagem(t, [[at(108), seg(41) + 0.2, fim(41) - 0.2], [T.o108 - 0.05, seg(42), fim(42) + 0.2]], at(109));
  // ---------------------------------------------------------------- 109-112. espírito pronto, carne fraca: memórias
  const scResposta = (t) => montagem(t, [
    [at(109), pw(27, 'darei'), fim(27) + 0.2],
    [T.jurou - 0.1, pw(33, 'mesmo'), pw(33, 'negarei')],
    [T.lutou - 0.1, pw(45, 'feriu') - 0.35, pw(45, 'feriu') + 0.6],
    [at(111), pw(41, 'vigiem'), fim(41)],
    [T.dormiu - 0.15, pw(39, 'três'), fim(39) + 0.3],
    [at(112), pw(67, 'não') - 0.2, fim(67) + 0.2],
    [T.diante - 0.1, pw(69, 'moça') - 0.3, fim(69) + 0.2],
  ], at(113));
  // ---------------------------------------------------------------- 113-114. "negar a si mesmo" / "Pedro negou Jesus"
  const scNegar = (t) => pista(t, at(113), [['NEGAR', T.negar113], ['A SI MESMO', T.si], ['JESUS', T.jesus114, '#FF8A7A']], { coluna: true, tam: 120, risca: [1, T.negou114], seed: 113 });
  // ---------------------------------------------------------------- 115. "Mas a história de Pedro não termina no pátio." (amanhece)
  function scAmanhece(t) {
    const k = E.inOut(pt(t, at(115), T.patio115 + 0.5));
    const fundo = ceu('aurora', t, { solX: 1300, solY: lerp(760, 560, k) });
    let s = muroPatio(t, { y: 760, topo: 470, fx: 960, porta: 1500, luz: 0.2 });
    s += tinta('#FFB070', 0.12 * k) + `<ellipse cx="960" cy="880" rx="150" ry="36" fill="#1E1612" ${stk(5)}/>` + tora(810, 850, 950, 840, 30, t, 1) + tora(1110, 852, 970, 838, 30, t, 2) + smoke(960, 840, t, 4, 115, 0.5, '#8A8480');
    return O_(V2(fundo, s + escurece(0.35 * (1 - k)), 960, 600, lerp(1.15, 1.0, k), 0, 0, 0.3), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 116. o túmulo vazio e o recado (Marcos 16:7)
  function scTumulo(t) {
    const fundo = ceu('aurora', t, { solX: 1600, solY: 520 });
    let s = `<path d="M -700 800 C 0 770 900 820 2620 790 L 2620 1600 L -700 1600 Z" fill="#8A7A6A" ${stk(5)}/>`;
    s += sepulcro(1250, 820, 1.25, { rola: 1, luz: 0.9, tom: 'amanhecer', id: 'pnSep' });
    const fala = pt(t, T.vao - 0.2, T.vao + 0.1);
    s += brilho(1200, 650, 260, 0.6) + fig({ x: 1200, y: 830, s: 0.55, c: ANJO, t, flip: true, noShadow: true, face: { look: [-0.7, 0.2], blink: piscar(t, 5), curve: 0.2, open: 0.3 * bocaDe(t, 116) * fala }, armR: { to: L2([104, -140], [200, -250], fala), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    [[560, 0], [700, 1], [840, 2]].forEach(([x, i]) => { s += fig({ x, y: 960 - i * 10, s: 0.8, c: MULHER(i), t, noShadow: true, walk: t < T.mulheres ? t * 6 + i : null, face: { look: [0.8, 0], blink: piscar(t, i + 2), wide: 0.4 * fala, brow: [[-0.3, 0.5], [-0.3, 0.5]] }, armL: { to: [-40, -230], hand: 'mitt', front: true }, armR: { to: [40, -230], hand: 'mitt', front: true } }).tudo; });
    const [cx, cy, z] = cmv(t, at(116), T.pedro116, [960, 600, 1.0], [1000, 560, 1.15]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.pedro116, 0.05), 0, 0, 0.3), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 117-118. "E a Pedro. Pelo nome."
  // Pedro sentado no escuro, cabisbaixo; em "Pedro" a luz da manhã entra e ele levanta o rosto.
  function scNome(t) {
    const luz = E.out(pt(t, T.pedro117 - 0.15, T.pedro117 + 0.4));
    let s = rect(-600, -500, 3120, 2100, mix('#1A1622', '#5A4436', luz * 0.6));
    s += `<path d="M 1700 -200 L 1200 -200 L 600 1300 L 1500 1300 Z" fill="#FFE2A8" opacity="${r3(0.35 * luz)}"/>`;
    const o = { x: 960, y: 980, s: 1.45, c: PEDRO, t, pedro: true, tilt: lerp(12, 0, luz), bob: resp(t) * 2,
      face: caraPedro(t, { look: L2([0, 0.9], [0.35, -0.35], luz), lid: lerp(0.6, 0.05, luz), wide: 0.3 * luz, brow: [[-0.7, 0.7], [-0.7, 0.7]], curve: lerp(-0.6, 0, luz) }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } };
    s += sentado(o).tudo + calor(1150, 500, 500, 0.5 * luz);
    const z = lerp(1.1, 1.3, E.inOut(pt(t, at(117), at(119)))) + empurra(t, T.nome, 0.04);
    return O_(olhar(s, 960, 720, z), { vig: 1.7 - 0.3 * luz });
  }
  // ---------------------------------------------------------------- 119. "Vou pescar." (João 21:3)
  function scPescar(t) {
    const { fundo, chao } = praiaCena(t, 'noite', { y: 780 });
    let s = chao;
    const bl = balanco(t, 0.1, 0.5);
    s += barcoGal(t, { x: 1500, y: 790 + bl.dy, s: 0.42, rot: bl.rot, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.1 }).tudo('');
    [[380, 1], [560, 2], [1250, 5]].forEach(([x, i]) => { s += fig({ x, y: 1000, s: 0.85, c: DISC(i), t, noShadow: true, face: { look: [x < 900 ? 0.8 : -0.8, 0.1], blink: piscar(t, i) } }).tudo; });
    const fala = pt(t, T.vou - 0.3, T.vou);
    s += figPedro({ x: 860, y: 1060, s: 1.05, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0.7, -0.1], lid: 0.3, curve: -0.2, open: 0.35 * bocaDe(t, 119) }), armR: { to: L2([104, -140], [250, -240], fala), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    return O_(V2(fundo, s, 960, 620, 1.05 + 0.06 * pt(t, at(119), at(120)), 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 120. "E voltou pro barco." (a noite no mar, a lamparina)
  function scNoiteMar(t) {
    const fundo = ceu('noite', t, { lua: false, estrelas: 0.7, yMax: 520 }) + luaCheia(500, 160, 46) + marGal(t, { y: 560, bravo: 0.1, hora: 'noite', seed: 120 });
    const bl = balanco(t, 0.15, 1);
    const B = barcoGal(t, { x: 960, y: 800 + bl.dy, s: 0.55, rot: bl.rot, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.1 });
    const gente = [[-300, 1], [400, 2]].map(([x, i]) => fig({ x, y: BARCO.PISO, s: 1, c: DISC(i), t, noShadow: true, face: { look: [0, 0.6], lid: 0.4, blink: piscar(t, i) } }).tudo).join('') + figPedro({ x: 50, y: BARCO.PISO, s: 1.05, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0, 0.7], lid: 0.45 }) }).tudo;
    const s = B.tudo(gente) + ondaFrente(t, { y: 860, hora: 'noite', d: 0.85 });
    return O_(V2(fundo, s, 960, 600, lerp(1.2, 1.08, pt(t, at(120), at(121))), 0, 0, 0.35), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 121-122. o homem na praia, a rede do lado direito, a rede cheia
  function scRede(t) {
    const fundo = ceu('aurora', t, { solX: 300, solY: 480 }) + marGal(t, { y: 560, bravo: 0.05, hora: 'aurora', reflexo: 300, seed: 121 });
    let s = praia(t, { lado: 'esq', yh: 560, topo: 260, base: -200, hora: 'aurora', seed: 21 });
    s += fig({ x: 140, y: 640, s: 0.3, c: JESUS, t, noShadow: true, face: { look: [0.8, 0] }, armR: { to: L2([104, -140], [220, -230], pulso(t, T.lancar - 0.2, 1.4)), hand: 'open' } }).tudo;
    const cheia = E.out(pt(t, T.encheu - 0.3, T.encheu + 0.5)), lanca = E.out(pt(t, T.lancar, T.direito + 0.3));
    const bl = balanco(t, 0.06, 1.3), BX = 1050, BY = 790 + bl.dy + 12 * cheia;
    const B = barcoGal(t, { x: BX, y: BY, s: 0.5, rot: bl.rot + 4 * cheia, vela: 'enrolada', hora: 'aurora', remos: false, agua: 0.1 });
    const puxa = cheia > 0;
    const gente = [[-250, 1], [300, 2]].map(([x, i]) => fig({ x, y: BARCO.PISO, s: 1, c: DISC(i), t, noShadow: true, lean: puxa ? 10 : 0, face: { look: [0.8, 0.4], wide: 0.5 * cheia, blink: piscar(t, i) }, armR: { to: [200, -150 + 50 * cheia], hand: 'mitt' }, armL: { to: [-60, -180] } }).tudo).join('') +
      figPedro({ x: 650, y: BARCO.PISO, s: 1.05, c: PEDRO, t, noShadow: true, lean: puxa ? 14 : 0, face: caraPedro(t, { look: [0.8, 0.4], wide: 0.5 * cheia, curve: 0.3 * cheia }), armR: { to: [210, -120], hand: 'mitt' }, armL: { to: [120, -140], hand: 'mitt' } }).tudo;
    s += B.tudo(gente);
    if (lanca > 0) s += rede(BX + 300, BY - 60, BX + 300 + 420 * lanca, BY - 40, 60 + 160 * cheia, Math.round(26 * cheia), { t, seed: 122, id: 'pnRede' });
    s += ondaFrente(t, { y: 880, hora: 'aurora', d: 0.85 });
    const [cx, cy, z] = cmv(t, T.lancar + 0.2, T.encheu, [800, 620, 1.0], [1250, 640, 1.2]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.encheu, 0.05), 0, 0, 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 123. "É o Senhor!" e Pedro se joga no mar
  function scSalto(t) {
    const fundo = ceu('aurora', t, { solX: 300, solY: 480 }) + marGal(t, { y: 560, bravo: 0.05, hora: 'aurora', reflexo: 300, seed: 123 });
    const bl = balanco(t, 0.06, 1.3), BX = 1180, BY = 820 + bl.dy;
    const B = barcoGal(t, { x: BX, y: BY, s: 0.62, rot: bl.rot, vela: 'enrolada', hora: 'aurora', remos: false, agua: 0.1 });
    const ap = E.out(pt(t, T.senhor123 - 0.35, T.senhor123));
    const pul = pt(t, T.jogou - 0.15, T.mar);
    let gente = fig({ x: -100, y: BARCO.PISO, s: 1, c: JOAO, t, flip: true, noShadow: true, face: { look: [0.9, 0], wide: 0.5 * ap, curve: 0.4 * ap, open: 0.4 * bocaDe(t, 123) * (t < T.jogou ? 1 : 0) }, armR: { to: L2([104, -140], [280, -280], ap), hand: 'point' }, armL: { to: [-100, -140] } }).tudo;
    if (pul <= 0) gente += figPedro({ x: -500, y: BARCO.PISO, s: 1.05, c: PEDRO, t, flip: true, noShadow: true, face: caraPedro(t, { look: [0.9, 0], wide: 0.6 * ap, lid: 0, curve: 0.3 * ap }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    // o salto é desenhado dentro do barco (atrás do casco): enquanto está baixo, o casco cobre as pernas, como antes do salto
    if (pul > 0 && pul < 1) {
      const bq = E.out(clamp(pul / 0.22)), k = 0.62;
      const x = lerp(-500, -760 / k, pul), y = lerp(BARCO.PISO, 120 / k, pul) - (260 / k) * Math.sin(PI * pul);
      gente += figPedro({ x, y, s: 1.05, c: PEDRO, t, flip: true, noShadow: true, lean: -60 * pul, face: caraPedro(t, { look: [0.9, 0.3], wide: 0.6, curve: 0.4 }), armL: { to: L2([-100, -140], [-230, -400], bq), hand: 'open' }, armR: { to: L2([104, -140], [230, -400], bq), hand: 'open' } }).tudo;
    }
    let s = B.tudo(gente);
    s += respingo(t, T.mar, BX - 760, BY + 110, { s: 1.1 }) + ondaFrente(t, { y: 900, hora: 'aurora', d: 0.85 });
    const [cx, cy, z] = cmv(t, at(123), T.jogou, [1150, 600, 1.2], [880, 640, 1.05]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.mar, 0.05), ...tremor(t, T.mar, 6, 0.3), 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 124. as brasas, o peixe e o pão (João 21:9)
  function scBrasas(t) {
    const { fundo, chao } = praiaCena(t, 'aurora');
    let s = chao + luzFogo(960, 900, 600, t, 0.75);
    s += sentado({ x: 1350, y: 960, s: 0.95, c: JESUS, t, flip: true, face: { look: [0.8, 0.4], blink: piscar(t, 4), curve: 0.25 }, armR: { to: [150, -200], hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += brasasPeixe(960, 960, 1.4, t) + ciscos(t, 700, 500, 500, 400, 12, 124, '#FFC46A');
    const [cx, cy, z] = cmv(t, at(124), at(125), [960, 820, 1.5], [1080, 780, 1.1]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 125. a palavra "fogueira" aparece duas vezes em João (cena inteira)
  function scLivro(t) {
    let s = _fundoCartao(t, t - at(125), 125);
    const ab = EZ.over(pt(t, at(125), at(125) + 0.5));
    let g = `<rect x="-520" y="${f1(-330 * ab)}" width="1040" height="${f1(660 * ab)}" fill="#EFE2C4" ${stk(7)}/>`;
    g += `<rect x="-560" y="${f1(-330 * ab - 40)}" width="1120" height="48" rx="24" fill="#8A6A3A" ${stk(6)}/><rect x="-560" y="${f1(330 * ab - 8)}" width="1120" height="48" rx="24" fill="#8A6A3A" ${stk(6)}/>`;
    if (ab > 0.9) {
      for (let l = 0; l < 11; l++) { const y = -270 + l * 52; g += `<rect x="-460" y="${y}" width="${780 + (l % 4) * 40}" height="12" rx="6" fill="#C2B190"/>`; }
      [[T.fogueira125, -180, -166], [T.duas125, 170, 194]].forEach(([tw, x, y]) => { const k = pt(t, tw - 0.1, tw + 0.25); if (k <= 0) return;
        g += `<rect x="${x - 110}" y="${y - 36}" width="220" height="56" rx="12" fill="#FFB43C" opacity="${r3(0.85 * k)}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Gasoek One" font-size="36" fill="#3A2410" opacity="${r3(k)}">FOGUEIRA</text>` + brilho(x, y, 220, 0.4 * k * (1 - pt(t, tw, tw + 1))); });
    }
    g += `<text x="0" y="${f1(330 * ab + 110)}" text-anchor="middle" font-family="Gasoek One" font-size="54" fill="#E4B750" opacity="${r3(clamp(ab))}">JOÃO</text>`;
    s += G(960, 420, 0.9, g);
    return O_(cam(s, 960, 480, 1 + 0.04 * pt(t, at(125), at(126))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 126-127. as duas fogueiras, lado a lado
  function scDuas(t) {
    const dir = E.inOut(pt(t, at(127) - 0.2, at(127) + 0.3)), ent = E.out(pt(t, at(126), at(126) + 0.5));
    const esq = cam(quadro(seg(72) + 0.9 + (t - at(126)) * 0.3), 960, 540, 1.0);
    const fp = fogoPraia(t, {});
    const dirS = V2(fp.fundo, fp.s, 1100, 640, 1.15, 0, 0, 0.35);
    const id = 'pnDuas' + (UID++), dx = lerp(-200, 0, ent);
    const L = `M -10 -10 L ${1060 + dx} -10 L ${860 + dx} 1090 L -10 1090 Z`, R = `M ${1060 + dx} -10 L 1930 -10 L 1930 1090 L ${860 + dx} 1090 Z`;
    let s = `<clipPath id="${id}a"><path d="${L}"/></clipPath><clipPath id="${id}b"><path d="${R}"/></clipPath>`;
    s += `<g clip-path="url(#${id}a)"><g transform="translate(-260 0)">${esq}</g>${escurece(0.6 * dir)}</g>`;
    s += `<g clip-path="url(#${id}b)"><g transform="translate(420 0)">${dirS}</g>${escurece(0.6 * (1 - dir))}</g>`;
    s += `<path d="M ${1060 + dx} -10 L ${860 + dx} 1090" stroke="${OL}" stroke-width="22"/><path d="M ${1060 + dx} -10 L ${860 + dx} 1090" stroke="#E4B750" stroke-width="10"/>`;
    return O_(s, { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 128-131. "Simão, filho de João, você me ama?" Uma vez. Duas. Pela terceira vez.
  function scPerguntas(t) {
    const fala = t < at(129);
    const { fundo, s } = fogoPraia(t, { j: { open: fala ? 0.32 * bocaDe(t, 128) : 0.12 * pulso(t, at(129), 0.6) + 0.12 * pulso(t, at(130), 0.6) + 0.12 * pulso(t, at(131), 0.6) }, jBraco: [150, -220] });
    const passo = (a) => EZ.snap(pt(t, a - 0.05, a + 0.2));
    const k = passo(at(129)) + passo(at(130)) + passo(at(131));
    const [cx0, cy0, z0] = cmv(t, at(128), at(129), [960, 640, 1.0], [960, 620, 1.08]);
    const cx = lerp(cx0, 1290, k / 3), cy = lerp(cy0, 640, k / 3), z = z0 + 0.22 * k;
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.35 + 0.1 * k });
  }
  // ---------------------------------------------------------------- 132-133. "Pedro ficou magoado." "Senhor, tu sabes todas as coisas..."
  function scMagoado(t) {
    const fala = t >= at(133);
    const mao = E.out(pt(t, T.sabes - 0.3, T.sabes + 0.2));
    const { fundo, s } = fogoPraia(t, { p: { look: fala ? [0.8, 0.1] : [0.5, 0.8], lid: fala ? 0.25 : 0.55, brow: [[-0.8, 0.7], [-0.8, 0.7]], curve: -0.5, open: fala ? 0.35 * bocaDe(t, 133) : 0 },
      pBracoR: { to: L2([104, -140], [-20, -260], mao), hand: 'mitt', front: true }, lagrima: pt(t, T.magoado, T.magoado + 0.5) });
    const z = lerp(1.75, 1.9, pt(t, at(132), at(134)));
    return O_(V2(fundo, s, 1260, 990 + 140 - 398 * 1.02 + 40, z, 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 134-135. "Três negações. Três perguntas."
  const scTres = (t) => pista(t, at(134), [['3 NEGAÇÕES', T.tres134, '#FF8A7A'], ['3 PERGUNTAS', T.tres135]], { coluna: true, tam: 130, seed: 134 });
  // ---------------------------------------------------------------- 136. "Cuide das minhas ovelhas." (João 21:17)
  function scOvelhas(t) {
    if (t >= T.ovelhas - 0.05) {
      const fundo = ceu('dia', t, { yMax: 520 }) + montanhas(t, { y: 640, hora: 'dia', alto: 0.5 });
      let s = `<path d="M -700 650 C 200 620 1200 680 2620 640 L 2620 1600 L -700 1600 Z" fill="#9AB878" ${stk(5)}/>`;
      [[520, 820, 1.2], [760, 860, 1.4], [1050, 830, 1.25], [1320, 870, 1.5], [900, 760, 0.9], [1500, 780, 1.0]].forEach(([x, y, k], i) => { s += sheep(x + Math.sin(t + i) * 8, y, k, t, i % 2 ? 1 : -1); });
      return O_(V2(fundo, s, 960, 620, 1.05 + 0.05 * pt(t, T.ovelhas, at(137)), 0, 0, 0.35), { vig: 1.3 });
    }
    const { fundo, s } = fogoPraia(t, { j: { open: 0.32 * bocaDe(t, 136), curve: 0.15 }, jBraco: L2([104, -140], [250, -268], E.inOut(pt(t, T.cuide - 0.35, T.cuide))) });
    return O_(V2(fundo, s, 760, 640, 1.45, 0, 0, 0.35), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 137. "Quando você era mais jovem, vestia-se e ia para onde queria."
  function scJovem(t) {
    const { fundo, chao } = praiaCena(t, 'dia', { solX: 1600, solY: 300 });
    const cinto = E.inOut(pt(t, T.vestia - 0.2, T.vestia + 0.5)), anda = pt(t, T.vestia + 0.6, at(138) + 1);
    const vai = anda > 0;
    let s = chao + figPedro({ x: lerp(800, 1500, E.in(anda)), y: 1000, s: 1.0, c: PEDRO, t, noShadow: true, walk: vai ? (t - T.vestia) * 7 : null, flip: false,
      face: caraPedro(t, { look: vai ? [0.9, 0] : [0.2, 0.7], lid: 0.1, curve: 0.45, brow: [[0.2, 0.3], [0.2, 0.3]] }),
      armL: { to: vai ? [-100, -140] : L2([-100, -140], [20, -190], cinto), hand: 'mitt', front: !vai }, armR: { to: vai ? [104, -140] : L2([104, -140], [-20, -190], cinto), hand: 'mitt', front: !vai } }).tudo;
    return O_(memoria(V2(fundo, s, 1000, 600, 1.1, 0, 0, 0.35), t, at(137), { semClarao: false }).svg.replace(/filter="url\(#jzSepia\)"/, ''), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 138. "...estenderá as mãos, e outra pessoa o vestirá e o levará..."
  // De costas, ao amanhecer: Pedro velho abre os braços; um vulto chega, amarra o cinto dele e o leva pela mão.
  function scVelho(t) {
    const fundo = ceu('aurora', t, { solX: 960, solY: 620 });
    let s = `<path d="M -700 820 C 0 790 900 840 2620 810 L 2620 1600 L -700 1600 Z" fill="#5A4A4E" ${stk(5)}/>`;
    const abre = E.out(pt(t, T.estendera - 0.2, T.maos + 0.3)), chega = E.inOut(pt(t, T.outra - 0.3, T.vestira)), leva = pt(t, T.levara - 0.1, at(139) + 0.5);
    const lx = -260 * E.in(leva);
    // os braços abrem num arco a partir do ombro (sem passar pela pose de asa); ao ser levado, o direito vai para a mão do vulto
    const arco = (sd, k) => { const a = lerp(1.45, -0.05, k), r = lerp(168, 174, k); return [sd * (84 + r * Math.cos(a)), -292 + r * Math.sin(a)]; };
    const pega = E.inOut(clamp(leva / 0.35));
    s += sil(costas({ x: 960 + lx, y: 1150, s: 1.15, c: PEDRO_VELHO, t, noShadow: true, walk: leva > 0 ? (t - T.levara) * 5 : null, armL: { to: arco(-1, abre * (1 - pega)), hand: 'open' }, armR: { to: L2(arco(1, abre), [230, -205], pega), hand: 'open' }, luz: [0, 0.5] }).tudo, { op: 0.55, rim: 'pnRimQ', dx: 0, dy: -6 });
    const passo = (chega > 0 && chega < 1) || leva > 0 ? 10 * Math.abs(Math.sin(t * 9)) : 0;
    if (chega > 0) s += OP(clamp(chega * 2), figP(lerp(1560, 1180, chega) + lx, 1150, 1.75, POVO(4), t, { flip: true, sil: '#1A1418', bracos: 0.3, bob: -passo }));
    if (chega > 0.9) s += `<path d="M ${f1(870 + lx)} ${f1(1150 - 120 * 1.15)} q 90 ${f1(16)} 180 0" stroke="#3A2A22" stroke-width="16" fill="none" stroke-linecap="round" opacity="${r3((chega - 0.9) * 10)}"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(960, 620, 900, 0.35, 'jzGlow')}</g>`;
    return O_(V2(fundo, s, 960, 640, lerp(1.0, 1.1, pt(t, at(138), at(139))), 0, 0, 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 139. "...o tipo de morte com a qual Pedro iria glorificar a Deus."
  function scGlorifica(t) {
    const fundo = ceu('aurora', t, { solX: 1400, solY: 360 });
    let s = raios(t, 1400, 360, { n: 18, op: 0.12 * pt(t, T.glorificar - 0.4, T.glorificar + 0.6), c: '#FFF2CC', r0: 200 });
    const o = { x: 900, y: 1350, s: 1.6, c: PEDRO_VELHO, t, noShadow: true, bob: resp(t) * 2,
      face: caraPedro(t, { look: [0.6, -0.5], lid: 0.2, curve: 0.35, brow: [[0.1, 0.3], [0.1, 0.3]], blink: piscar(t, 6) }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } };
    s += figPedro({ ...o, c: { ...PEDRO_VELHO, beardLen: 12 } }).tudo + calor(1100, 500, 520, 0.55);
    const z = lerp(1.0, 1.12, E.inOut(pt(t, at(139), at(140))));
    return O_(V2(fundo, s, 960, 620, z, 0, 0, 0.3), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 140-143. a promessa: "Darei a minha vida por ti." não cumpriu / ainda ia cumprir
  function scPromessa(t) {
    if (t >= at(141) && t < at(142)) return montagem(t, [[at(141), pw(27, 'darei') - 0.05, fim(27) + 0.3]], at(142));
    const t0 = t < at(141) ? at(140) : at(142);
    if (t < at(141)) return pista(t, t0, [['DAR A VIDA', T.promessa]], { tam: 170, seed: 140 });
    const tira = E.inOut(pt(t, T.cumprir - 0.4, T.cumprir + 0.2));
    const r1 = pista(t, t0 - 0.6, [['DAR A VIDA', t0 - 0.6]], { tam: 170, seed: 140, risca: [0, T.cumpriu] });
    if (tira <= 0) return r1;
    const r2 = pista(t, t0 - 0.6, [['DAR A VIDA', t0 - 0.6, '#FFD866']], { tam: 170, seed: 140 });
    return { svg: r1.svg + OP(tira, r2.svg + brilho(960, 440, 700, 0.35 * tira)), html: '' };
  }
  // ---------------------------------------------------------------- 144. "E logo depois falou: Siga-me!"
  function scSigaMe(t) {
    const { fundo, chao } = praiaCena(t, 'aurora');
    const vira = E.out(pt(t, T.siga144 - 0.4, T.siga144));
    let s = chao + brasasPeixe(500, 980, 0.8, t);
    const chegou = E.out(pt(t, at(144), T.siga144 - 0.4));
    s += fig({ x: lerp(1330, 1150, chegou), y: 1000, s: 1.1, c: JESUS, t, flip: true, noShadow: true, walk: chegou < 1 ? t * 7 : null, face: { look: [0.85, 0.1], blink: piscar(t, 3), curve: 0.2, open: 0.3 * bocaDe(t, 144) * vira },
      armR: { to: L2([104, -140], [245, -290], vira), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += sil(costas({ x: 650, y: 1250, s: 1.3, c: PEDRO, t, noShadow: true, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.5] }).tudo, { op: 0.4, rim: 'pnRimQ', dx: 6, dy: -4 });
    return O_(V2(fundo, s, 960, 620, 1.05 + 0.06 * vira, 0, 0, 0.35), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 145-146. o jantar: "Vocês me seguirão mais tarde." (João 13:36)
  const scJantar = (t) => montagem(t, [[at(145), seg(24) + 0.3, fim(24)], [at(146), pw(25, 'seguirão') - (T.seguirao - at(146)), pw(25, 'seguirão') + (at(147) - T.seguirao)]], at(147));
  // ---------------------------------------------------------------- 147-149. "Senhor, e quanto a ele?" "...o que lhe importa? Siga-me você."
  function andando(t, o = {}) {
    const { fundo, chao } = praiaCena(t, 'aurora', { solX: 1700 });
    const andam = o.andam ?? 1, k = (t - at(147)) * 30 * andam;
    let s = chao;
    s += fig({ x: 320 + k * 0.5, y: 900, s: 0.7, c: JOAO, t, noShadow: true, walk: andam ? t * 6 : null, face: { look: [0.8, 0], blink: piscar(t, 5) } }).tudo;
    s += figPedro({ x: 860 + k * 0.5, y: 1000, s: 1.0, c: PEDRO, t, noShadow: true, flip: !!o.olhaTras, walk: andam ? t * 6 + 1 : null, face: caraPedro(t, { look: [0.85, 0], lid: 0.15, curve: 0, open: o.pBoca || 0 }), armR: o.pBraco || { to: [104, -140] }, armL: { to: [-100, -140] } }).tudo;
    s += fig({ x: 1180 + k * 0.5, y: 1000, s: 1.05, c: JESUS, t, flip: !!o.jVira, noShadow: true, walk: andam ? t * 6 + 2 : null, face: { look: [o.jVira ? 0.85 : 0.8, 0.05], blink: piscar(t, 3), curve: 0.05, open: o.jBoca || 0 }, armR: o.jBraco || { to: [104, -140] }, armL: { to: [-100, -140] } }).tudo;
    return { fundo, s, k };
  }
  function scQuantoAEle(t) {
    const olha = t > T.olhou147 - 0.2;
    const ap = E.out(pt(t, T.ele147 - 0.4, T.ele147));
    const { fundo, s, k } = andando(t, { olhaTras: olha, pBoca: 0.35 * bocaDe(t, 147) * (t > T.olhou147 + 1 ? 1 : 0), pBraco: { to: L2([104, -140], [250, -230], ap), hand: 'point' } });
    return O_(V2(fundo, s, 860 + k * 0.5, 620, 1.1, 0, 0, 0.35), { vig: 1.35 });
  }
  function scImporta(t) {
    const fala = t < at(149);
    const { fundo, s, k } = andando(t, { andam: 0, jVira: true, jBoca: 0.32 * bocaDe(t, fala ? 148 : 149), jBraco: fala ? { to: L2([104, -140], [240, -262], E.inOut(pt(t, at(148) + 0.2, at(148) + 0.7))), hand: 'open' } : { to: L2([240, -262], [245, -275], E.inOut(pt(t, T.siga149 - 0.3, T.siga149))), hand: 'point' } });
    const z = fala ? lerp(1.3, 1.4, pt(t, at(148), at(149))) : 1.85 + empurra(t, T.siga149, 0.06);
    return O_(V2(fundo, s, fala ? 1020 : 1180, fala ? 600 : 1000 - 398 * 1.05 + 40, z, 0, 0, 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 150. Pentecostes (Atos 2:14): Pedro fala em alta voz à multidão
  function scPentecostes(t) {
    const fundo = ceu('dia', t, { yMax: 560 }) + sil(city(960, 620, 1.6, t), { op: 0.25, rim: 'pnRimF', dx: 0, dy: 0 });
    let s = `<path d="M -700 620 L 2620 620 L 2620 1600 L -700 1600 Z" fill="#C9B08A" ${stk(5)}/>`;
    for (let i = 0; i < 4; i++) s += `<rect x="${760 - i * 60}" y="${620 + i * 40}" width="${400 + i * 120}" height="40" fill="${shade('#D8C3A0', 1 - i * 0.05)}" ${stk(5)}/>`;
    const fala = E.out(pt(t, T.levantou - 0.2, T.levantou + 0.3));
    s += figPedro({ x: 960, y: 640, s: 0.8, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0, 0.3], lid: 0, curve: 0.2, brow: [[0.4, 0.2], [0.4, 0.2]], open: 0.4 * bocaDe(t, 150) * fala }), armR: { to: L2([104, -140], [200, -380], fala), hand: 'open' }, armL: { to: L2([-100, -140], [-180, -260], fala), hand: 'open' } }).tudo;
    s += multidao(t, { x0: -300, x1: 2220, y0: 900, y1: 1220, fileiras: 3, n: 11, s0: 0.7, s1: 1.2, c: POVO, seed: 150, bracos: 0.15, olhar: 0 });
    const [cx, cy, z] = cmv(t, at(150), T.multidao, [960, 470, 1.6], [960, 640, 1.0]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 151. cerca de três mil batizados (Atos 2:41)
  function scBatismo(t) {
    const fundo = ceu('dia', t, { yMax: 560 }) + montanhas(t, { y: 600, hora: 'dia', alto: 0.4 });
    let s = `<path d="M -700 600 L 2620 600 L 2620 760 L -700 760 Z" fill="#B8A07A" ${stk(5)}/>`;
    s += multidao(t, { x0: -300, x1: 2220, y0: 660, y1: 740, fileiras: 2, n: 14, s0: 0.35, s1: 0.45, c: POVO, seed: 151, bracos: 0.3 });
    let gente = '';
    [[500, 3], [800, 6], [1100, 1], [1400, 7]].forEach(([x, i], j) => { const dip = pulso(t, at(151) + 0.4 + j * 0.8, 0.9); gente += fig({ x, y: 1120 + 160 * dip, s: 0.9, c: POVO(i), t, noShadow: true, face: { look: [0, 0.2], blink: piscar(t, i), curve: 0.4 }, armL: { to: [-60, -230], hand: 'mitt', front: true }, armR: { to: [60, -230], hand: 'mitt', front: true } }).tudo; });
    s += gente + `<rect x="-700" y="900" width="3320" height="700" fill="#4C8FB8" opacity="0.88"/><path d="M -700 900 Q 0 885 700 900 T 2100 900 T 2620 900" stroke="#EEF8FF" stroke-width="8" fill="none"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M ${-600 + i * 400 + ((t * 40) % 400)} ${960 + (i % 3) * 60} q 40 -10 80 0" stroke="#EEF8FF" stroke-width="5" fill="none" opacity="0.6"/>`;
    return O_(V2(fundo, s, 960, 640, lerp(1.0, 1.1, pt(t, at(151), at(152))), 0, 0, 0.35), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 152-153. "Jesus não perguntou por que Pedro caiu. Perguntou se Pedro o amava."
  function scNaoPerguntou(t) {
    const { fundo, s } = fogoPraia(t, { j: { open: t >= at(153) ? 0.25 * bocaDe(t, 153) : 0 }, p: { look: [0.85, 0.1], lid: 0.1, curve: 0.1 } });
    const [cx, cy, z] = t < at(153) ? cmv(t, at(152), at(153), [960, 640, 1.0], [960, 640, 1.06]) : cmv(t, at(153), at(154), [970, 980 + 140 - 398, 1.35], [970, 980 + 140 - 398, 1.42]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 154. "E depois disse: siga-me." Os dois andando pela praia ao sol
  function scCaminham(t) {
    const { fundo, chao } = praiaCena(t, 'aurora', { solX: 1300, solY: 440 });
    const anda = (t - at(154)) * 0.9, px = (k) => 900 + 70 * k + 30 * anda;
    let s = chao;
    for (let i = 0; i < 9; i++) { const x = 640 + i * 34 + 18 * anda * (i / 9), y = 842 + (i % 2) * 8; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="10" ry="4.5" fill="#A88A6A" opacity="${r3(0.5 - i * 0.03)}"/>`; }
    s += costas({ x: px(3), y: 840, s: 0.42, c: JESUS, t, noShadow: true, walk: anda * 6 }).tudo + costas({ x: px(0), y: 850, s: 0.43, c: PEDRO, t, noShadow: true, walk: anda * 6 + 1.3 }).tudo;
    s += `<g style="mix-blend-mode:screen">${brilho(1300, 440, 900, 0.35, 'jzGlow')}</g>`;
    return O_(V2(fundo, s, 1000, 600, lerp(1.15, 1.05, pt(t, at(154), at(155))), 0, 0, 0.35), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 155. a pessoa de hoje: "...essa ainda é a palavra dele pra você: siga-me."
  function scHoje(t) {
    const luz = E.out(pt(t, T.siga155 - 0.4, T.siga155 + 0.6)), ouve = E.inOut(pt(t, T.palavra155 - 0.3, T.siga155));
    let s = salaHoje(t, { noite: 1 - 0.5 * luz });
    s += `<path d="M 1280 160 L 1700 160 L 1300 1300 L 500 1300 Z" fill="#FFE2A8" opacity="${r3(0.35 * luz)}"/>`;
    s += fig({ x: 900, y: 900, s: 1.1, c: HOJE, t, noShadow: true, tilt: lerp(14, 0, ouve), lean: lerp(6, 0, ouve), bob: resp(t) * 2,
      face: { look: L2([0, 0.9], [0.5, -0.3], ouve), lid: lerp(0.55, 0.05, ouve), blink: piscar(t, 4), brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: lerp(-0.45, 0.1, luz), mw: 18 },
      armL: { to: [-40, -220], hand: 'mitt', front: true }, armR: { to: [40, -220], hand: 'mitt', front: true } }).tudo + calor(1100, 500, 520, 0.5 * luz);
    const [cx, cy, z] = cmv(t, at(155), T1, [960, 560, 1.05], [940, 520, 1.25]);
    return O_(olhar(s, cx, cy, z), { vig: 1.3 + 0.4 * (1 - luz) });
  }
  // ---------------------------------------------------------------- 156. "...manda pra alguém que precisa ouvir."
  function telaEnvia(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/><text x="-54" y="-100" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}">Enviar para</text>`;
    ['#E0AC69', '#8D5524', '#C68B59', '#D7A577'].forEach((cor, i) => { const y = -70 + i * 44, k = E.out(prog(lt, 0.1 + i * 0.12, 0.4 + i * 0.12)), sel = i === 1 && lt > 1.0;
      g += `<g opacity="${r3(k)}"><rect x="-56" y="${y}" width="112" height="36" rx="10" fill="${sel ? '#DCEBFF' : '#FFFFFF'}" stroke="#D9D3C8" stroke-width="2"/><circle cx="-38" cy="${y + 18}" r="11" fill="${cor}"/><rect x="-20" y="${y + 13}" width="${46 + (i % 2) * 10}" height="8" rx="4" fill="#B9B2A6"/>` +
        `<circle cx="40" cy="${y + 18}" r="9" fill="${sel ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/></g>`; });
    const env = E.out(prog(lt, 1.3, 1.6));
    g += `<g opacity="${r3(env)}"><rect x="-40" y="104" width="80" height="16" rx="8" fill="${C.b500}"/><path d="M -8 108 l 16 4 l -16 4 z" fill="#FFFFFF"/></g>`;
    return g;
  }
  function scEnvia(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaEnvia(t, T.manda - 0.6));
    const voa = pt(t, T.ouvir - 0.2, at(157));
    if (voa > 0 && voa < 1) s += G(lerp(1150, 1900, E.in(voa)), lerp(380, 60, E.in(voa)), 1.4, `<path d="M -40 0 L 40 -24 L 10 30 L 0 6 Z" fill="#FFFFFF" ${stk(5)}/><path d="M 0 6 L 40 -24" stroke="${OL}" stroke-width="4"/>`, -20);
    return O_(cam(s, 960, 520, 1 + 0.05 * pt(t, at(156), at(157))), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 157. o app: "...o PregaAI monta um plano de leitura sob medida pra você."
  function scApp(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T.pregaai - 0.1));
    return O_(cam(s, 960, 520, 1 + 0.06 * pt(t, at(157), T1)), { vig: 1.1 });
  }

  const cenas = [
    { a: T0, b: at(107), f: scRebobina, ref: null, cut: true },
    { a: at(107), b: at(108), f: scPergunta, ref: null, cut: true },
    { a: at(108), b: at(109), f: scJardim, ref: [[seg(108), 'Mateus 26:41']], cut: true },
    { a: at(109), b: at(113), f: scResposta, ref: null, cut: true },
    { a: at(113), b: at(115), f: scNegar, ref: [[seg(113), 'Mateus 16:24']], cut: true, dark: true },
    { a: at(115), b: at(116), f: scAmanhece, ref: null, cut: true },
    { a: at(116), b: at(117), f: scTumulo, ref: [[seg(116), 'Marcos 16:7']], cut: true },
    { a: at(117), b: at(119), f: scNome, ref: null, cut: true },
    { a: at(119), b: at(120), f: scPescar, ref: [[seg(119), 'João 21:3']], cut: true },
    { a: at(120), b: at(121), f: scNoiteMar, ref: null, cut: true },
    { a: at(121), b: at(123), f: scRede, ref: [[seg(121), 'João 21:4-6']], cut: true },
    { a: at(123), b: at(124), f: scSalto, ref: [[seg(123), 'João 21:7']], cut: true },
    { a: at(124), b: at(125), f: scBrasas, ref: [[seg(124), 'João 21:9']], cut: true },
    { a: at(125), b: at(126), f: scLivro, ref: [[seg(125), 'João 18:18; 21:9']], cut: true, dark: true },
    { a: at(126), b: at(128), f: scDuas, ref: null, cut: true },
    { a: at(128), b: at(132), f: scPerguntas, ref: [[seg(128), 'João 21:15-17']], cut: true },
    { a: at(132), b: at(134), f: scMagoado, ref: null, cut: true },
    { a: at(134), b: at(136), f: scTres, ref: null, cut: true, dark: true },
    { a: at(136), b: at(137), f: scOvelhas, ref: [[seg(136), 'João 21:17']], cut: true },
    { a: at(137), b: at(138), f: scJovem, ref: [[seg(137), 'João 21:18']], cut: true },
    { a: at(138), b: at(139), f: scVelho, ref: null, cut: true },
    { a: at(139), b: at(140), f: scGlorifica, ref: [[seg(139), 'João 21:19']], cut: true },
    { a: at(140), b: at(144), f: scPromessa, ref: null, cut: true, dark: true },
    { a: at(144), b: at(145), f: scSigaMe, ref: [[seg(144), 'João 21:19']], cut: true },
    { a: at(145), b: at(147), f: scJantar, ref: [[seg(145), 'João 13:36']], cut: true },
    { a: at(147), b: at(148), f: scQuantoAEle, ref: [[seg(147), 'João 21:21-22']], cut: true },
    { a: at(148), b: at(150), f: scImporta, ref: null, cut: true },
    { a: at(150), b: at(151), f: scPentecostes, ref: [[seg(150), 'Atos 2:14']], cut: true },
    { a: at(151), b: at(152), f: scBatismo, ref: [[seg(151), 'Atos 2:41']], cut: true },
    { a: at(152), b: at(154), f: scNaoPerguntou, ref: null, cut: true },
    { a: at(154), b: at(155), f: scCaminham, ref: null, cut: true },
    { a: at(155), b: at(156), f: scHoje, ref: null, cut: true },
    { a: at(156), b: at(157), f: scEnvia, ref: null, cut: true },
    { a: at(157), b: T1, f: scApp, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.05, 'sugada', 0.4], [T0 + 0.1, 'projetor', 0.35, 1.5], [at(106) + 1.5, 'toque', 0.4],
    [at(107) - 0.05, 'whoosh2', 0.3], [T.negou107 - 0.1, 'baque', 0.4],
    [at(108) - 0.05, 'whoosh2', 0.4], [at(108), 'projetor', 0.3, at(113) - at(108)], [T.o108, 'whoosh2', 0.3],
    [at(109), 'whoosh2', 0.35], [T.jurou - 0.1, 'whoosh2', 0.35], [T.lutou - 0.1, 'espada', 0.4], [at(111), 'whoosh2', 0.35], [T.dormiu - 0.15, 'whoosh2', 0.35], [at(112), 'whoosh2', 0.35], [T.diante - 0.1, 'whoosh2', 0.35],
    [at(113) - 0.05, 'whoosh2', 0.3], [T.negar113, 'marca', 0.45], [T.si, 'marca', 0.45], [T.negou114, 'corte', 0.45], [T.jesus114, 'tambor', 0.5],
    [at(115) - 0.1, 'whoosh2', 0.3], [at(115), 'passaros', 0.25], [at(115), 'brisa', 0.25, at(116) - at(115)],
    [at(116) - 0.1, 'whoosh2', 0.3], [at(116), 'brisa', 0.2, at(117) - at(116)], [T.vao, 'ceu_abre', 0.3], [T.pedro116, 'sino_grave', 0.35],
    [at(117) - 0.1, 'whoosh2', 0.3], [T.pedro117 - 0.1, 'ceu_abre', 0.4], [T.nome, 'coracao', 0.35],
    [at(119) - 0.1, 'whoosh2', 0.3], [at(119), 'ondas', 0.3, at(121) - at(119)],
    [at(120) - 0.1, 'whoosh2', 0.3], [at(120), 'agua', 0.2, at(121) - at(120)],
    [at(121) - 0.1, 'whoosh2', 0.3], [at(121), 'passaros', 0.25], [at(121), 'ondas', 0.25, at(124) - at(121)], [T.lancar, 'pano', 0.35], [T.direito, 'agua', 0.3], [T.encheu - 0.2, 'agua', 0.45], [T.encheu, 'baque', 0.3],
    [T.senhor123, 'toque', 0.35], [T.jogou - 0.15, 'whoosh2', 0.45], [T.mar, 'agua', 0.6],
    [at(124) - 0.1, 'whoosh2', 0.3], [at(124), 'brasas', 0.35, at(125) - at(124)], [at(124), 'fogo', 0.2, at(125) - at(124)],
    [at(125) - 0.05, 'pergaminho', 0.4], [T.fogueira125, 'marca', 0.45], [T.duas125, 'marca', 0.5],
    [at(126) - 0.05, 'whoosh2', 0.4], [at(126), 'fogo', 0.25, at(128) - at(126)], [at(127) - 0.2, 'whoosh2', 0.4],
    [at(128) - 0.1, 'whoosh2', 0.3], [at(128), 'ondas', 0.2, at(134) - at(128)], [at(128), 'brasas', 0.3, at(134) - at(128)],
    [at(129), 'marca', 0.45], [at(130), 'marca', 0.5], [at(131), 'marca', 0.55], [at(132) - 0.05, 'whoosh2', 0.3], [T.magoado, 'coracao', 0.35],
    [at(134) - 0.05, 'whoosh2', 0.3], [T.tres134, 'tambor', 0.45], [T.tres135, 'tambor', 0.45],
    [at(136) - 0.1, 'whoosh2', 0.3], [T.ovelhas - 0.05, 'whoosh2', 0.35], [T.ovelhas + 0.1, 'ovelha', 0.35],
    [at(137) - 0.05, 'whoosh2', 0.35], [at(137), 'passaros', 0.25], [T.vestia, 'pano', 0.35], [T.vestia + 0.6, 'passos_terra', 0.3],
    [at(138) - 0.1, 'whoosh2', 0.3], [at(138), 'vento_a', 0.25, at(140) - at(138)], [T.estendera, 'pano', 0.3], [T.vestira, 'pano', 0.35], [T.levara, 'passos_terra', 0.25],
    [at(139) - 0.1, 'whoosh2', 0.3], [T.glorificar, 'ceu_abre', 0.4],
    [at(140) - 0.05, 'whoosh2', 0.3], [T.promessa, 'marca', 0.5], [at(141) - 0.05, 'whoosh2', 0.4], [at(141), 'projetor', 0.3, at(142) - at(141)],
    [at(142) - 0.05, 'whoosh2', 0.3], [T.cumpriu, 'corte', 0.45], [T.cumprir - 0.1, 'ceu_abre', 0.45], [T.cumprir + 0.1, 'sino_grave', 0.35],
    [at(144) - 0.1, 'whoosh2', 0.3], [at(144), 'ondas', 0.2, at(145) - at(144)], [T.siga144, 'toque', 0.35],
    [at(145) - 0.05, 'whoosh2', 0.4], [at(145), 'projetor', 0.3, at(147) - at(145)],
    [at(147) - 0.05, 'whoosh2', 0.4], [at(147), 'ondas', 0.2, at(150) - at(147)], [at(147), 'passos_terra', 0.25], [T.siga149, 'toque', 0.4],
    [at(150) - 0.1, 'whoosh2', 0.35], [at(150), 'multidao', 0.3, at(151) - at(150)], [T.voz, 'riser', 0.3],
    [at(151) - 0.1, 'whoosh2', 0.3], [at(151), 'agua', 0.3], [at(151) + 1.2, 'agua', 0.25], [at(151), 'festa', 0.15, at(152) - at(151)],
    [at(152) - 0.1, 'whoosh2', 0.3], [at(152), 'brasas', 0.25, at(154) - at(152)], [at(153) - 0.05, 'whoosh2', 0.25],
    [at(154) - 0.1, 'whoosh2', 0.3], [at(154), 'passaros', 0.25], [at(154), 'ondas', 0.2, at(155) - at(154)],
    [at(155) - 0.1, 'whoosh2', 0.3], [T.siga155 - 0.3, 'ceu_abre', 0.45],
    [at(156) - 0.1, 'whoosh2', 0.3], [T.manda + 0.4, 'toque', 0.35], [T.ouvir - 0.2, 'whoosh2', 0.4], [T.ouvir, 'notificacao', 0.35],
    [at(157) - 0.05, 'whoosh2', 0.3], [T.pregaai, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T.pregaai + 1.1 + i * 0.35, 'toque', 0.28]),
  ];
  return { cenas, som };
})();


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas, ...BLOCO_10.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// ====================================================================== curtos: as aberturas próprias
// Frases 158 a 161, depois do fim do longo (partes/11 e 12; pausas.json põe a parte 11 a ~13 s do fim da fala do longo,
// depois do DURATION, então o longo não muda). Aprovadas pelo Giovanni em 2026-12-09:
//   curto 1: "Jesus contou a um homem como ele ia morrer. O mesmo homem que tinha jurado morrer por ele."
//   curto 2: "Jesus mandou quem quisesse segui-lo negar uma pessoa. Pedro negou a pessoa errada."
// Sem desenho novo: cada abertura passa trechos de cenas do próprio longo (a origem de cada trecho em ORIGEM), para o
// curto mostrar só o que o vídeo mostra. O som do curto (som_curtos.py) usa o fundo do longo nos mesmos trechos.
const CURTO_ORIGEM = [
  // [frase, início do trecho no longo, referência]
  [158, 461.8, 'João 21:15-19'],   // na praia, Jesus e Pedro junto ao fogo
  [159, 145.0, 'Mateus 26:35'],    // a caminho do monte das Oliveiras: "Mesmo que seja preciso que eu morra contigo"
  [160, 84.6, 'Mateus 16:24'],     // Jesus aos discípulos: "negue-se a si mesmo"
  [161, 16.6, 'Mateus 26:74'],     // no pátio, junto à fogueira: "Não conheço esse homem"
];
function curtoCenas(base) {
  const em = (t) => base.find((c) => t >= c.a && t < c.b) || base[base.length - 1];
  return CURTO_ORIGEM.map(([i, t0, ref], k) => {
    const a = SEGS[i][0] - 0.2, b = k + 1 < CURTO_ORIGEM.length && CURTO_ORIGEM[k + 1][0] === i + 1 ? SEGS[i + 1][0] - 0.2 : SEGS[i][1] + 0.8;
    return { a, b, ref, dark: true, cut: true, origem: t0, f: (t) => { const u = t0 + (t - a); return em(u).f(u); } };
  });
}

// as aberturas dos curtos, depois do fim do longo (cenas/curto.js)
SCENES.push(...curtoCenas(SCENES.slice()));
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume] (função, como o tempos_som.cjs espera)
const SOM = () => [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som, ...BLOCO_10.som];
