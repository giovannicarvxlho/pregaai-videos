// ====================================================================== comum.js
// Peças comuns do longo "Por que Jesus dormiu na tempestade?" (Marcos 4:35-41; 16:9, 1920×1080), carregadas antes
// dos blocos de cenas pelo montar.cjs. Mesmo padrão do comum.js de me-afastei-de-deus (aprovado em 2026-12), com as
// peças novas do mar da Galileia. O boneco (fig, figGira), out(), kf, EZ, falar, piscar, tremor, riscos, raios,
// ciscos, passaros, lamparina estão no boneco-lib.js da raiz; cam, hills, cloud, rect, shade, rng, prog, lerp, clamp,
// E, f1, rede, peixe, endCard no lib.js. ATENÇÃO: mar() e barco() do lib.js são o mar e o barco simples de João 21;
// aqui use marGal() e barcoGal(), que são outros (mesmo traço, com tempestade, camadas e água dentro).
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda fica em y 920 a ~990: rosto e mão que importam ficam acima de
// y 880. Os cenários desenham de x -600 a 2520 e y -500 a 1500, para a câmera (cam) poder afastar e tremer.
// Toda cena devolve out(cam(svg, cx, cy, zoom, tx, ty)) (ou out(svg)); cada peça abaixo devolve um texto svg.
// Sem halo em Jesus, sem raio de luz "divino", sem texto escrito na cena (só os cartões de capítulo e de versículo).
//
// ÍNDICE (assinaturas; o = objeto de opções, tudo opcional salvo dito o contrário)
//  1. limites e fala
//     LIMITES[k]                    início do bloco k + 1 (bloco k vai de LIMITES[k - 1] a LIMITES[k])
//     bocaDe(t, i)                  abertura da boca (0 a 1) de quem fala a frase i inteira
//     falaEntre(t, a, b)            idem, só entre os instantes a e b (ex.: de wt(37, "Teacher") a fim(37))
//     wt(i, 'palavra', d = 0)       instante da palavra na frase i (do SEGS; funciona na hora em que o bloco carrega)
//     PI, mix(corA, corB, k), mix3([c0, c1, c2], k), suave(pontos, fechado), tinta(cor, op)
//  2. personagens: JESUS, DISC(i) (os 12 discípulos, i de 0 a 11), MOLHADO(c), HOJE, POVO(i), PELE
//  3. céu e mar
//     HORAS[hora]                   paleta por hora: 'dia' | 'tarde' | 'noite' | 'tempestade' | 'aurora'
//     ceu(tipo, t, o)               céu: 'dia' | 'tarde' | 'sangue' | 'noite' | 'aurora' (o.solX, o.solY, o.luaX, o.luaY, o.lua)
//     ceuTempestade(t, o)           nuvens escuras que rolam: o.forma (0 a 1: o céu fechando), o.y (horizonte), o.vento,
//                                   o.flash (0 a 1: a luz do relâmpago nas nuvens), o.seed
//     relampago(t, t0, o)           clarão + raio ramificado que morre em ~0,5 s: o.x, o.y0, o.y1, o.seed, o.flash, o.raio
//     luzRelampago(t, t0)           0 a 1, a luz do relâmpago (para clarear rostos e nuvens no mesmo instante)
//     chuva(t, o)                   chuva inclinada: o.n, o.ang, o.vel, o.len, o.op, o.cor, o.tempo, o.parada (0 a 1)
//     vento(t, o)                   rajadas curvas (linhas de vento): o.n, o.ang, o.sp, o.op, o.y0, o.y1, o.seed
//     marGal(t, o)                  o mar inteiro do horizonte para baixo: o.y (horizonte), o.bravo (0 espelho a 1
//                                   tempestade), o.hora, o.ox (andar de lado), o.reflexo (x da lua ou do sol), o.reflexoOp,
//                                   o.estrelas, o.linhas, o.seed, o.fundo
//     ondaFrente(t, o)              onda na frente (cobre o fundo do barco): o.y, o.bravo, o.hora, o.d, o.ox, o.altura,
//                                   o.seed, o.fundo. Com o mar calmo é opcional (ela escurece o pé do quadro)
//     respingo(t, t0, x, y, o)      onda batendo: gotas e espuma subindo e caindo em ~1 s (o.s, o.n, o.dir, o.altura)
//     montanhas(t, o)               os montes em volta do lago: o.y (horizonte), o.hora, o.alto, o.vales ([x, ...])
//     ventoVale(t, t0, xv, o)       o vento frio descendo pelo vale em xv até o lago (o.y, o.op, o.n)
//     praia(t, o)                   areia: o.lado ('baixo' | 'esq' | 'dir'), o.y, o.topo, o.base, o.hora
//  4. barco
//     BARCO                         pontos do barco: PISO, BANCO, BORDA, DECK, TRAVESSEIRO, OMBRO, POPA, MASTRO, MEIO,
//                                   PROA, LAMP, TOPO (em coordenadas do barco; ver a seção 4)
//     barcoGal(t, o)                o barco de pesca da Galileia: devolve { tras, casco, frente, dentro(svg), pos(lx, ly),
//                                   tudo(pessoas) }. o: x, y (linha d'água na tela), s, rot, flip, agua (0 a 1), vela
//                                   ('enrolada' | 'cheia' | 'batendo' | 'rasgada'), rasgo (0 a 1), vento, remos, remada,
//                                   lamparina (0 a 1; ausente = sem lamparina), hora, luz, travesseiro, cor
//     balanco(t, bravo, fase)       { rot, dy }: o balanço do barco para o mar daquele instante
//     travesseiro(x, y, s, k)       a almofada da popa (topo em (x, y))
//     lamparinaPendurada(x, y, s, t, acesa)   lamparina de barro pendurada (gancho em (x, y))
//     barquinho(x, y, s, t, o)      barco pequeno de longe (silhueta, lamparina acesa): o.rot, o.bravo, o.vela, o.lamp,
//                                   o.cor, o.flip
//  5. pessoas deitadas e sentadas, Jesus dormindo
//     deita(o, rot, px, py, kx, ky, extra)   boneco deitado de lado (como o da jezabel-historia)
//     sentado(o)                    boneco sentado no chão (o.y = chão; o.k de 0 em pé a 1 sentado)
//     jesusDormindo(t, o)           Jesus dormindo de lado, coberto com o manto: o.x, o.y (topo do travesseiro, onde a
//                                   cabeça apoia), o.s, o.rot, o.flip, o.travesseiro, o.respira, o.sacode (0 a 1), o.face,
//                                   o.tilt, o.armR, o.c
//     jesusNaPopa(t, B, o)          o mesmo, já deitado na popa do barco B (balança com ele)
//  6. mapa, pergaminho, selos, lupa e cartões
//     mapaGalileia(t, o)            mapa desenhado do lago: o.rota (0 a 1), o.tempestade (0 a 1), o.marca (0 a 1), o.fundo
//     rotaMapa(u)                   [x, y] do ponto u (0 a 1) da rota no quadro
//     pergaminhoMarcos(t, o)        Marcos 4 aberto (linhas sem letras): o.x, o.y, o.s, o.aberto, o.destaque (linha),
//                                   o.destaqueP, o.selos (0 a 4, fracionário: o próximo selo entrando), o.seloPos
//     linhaPergaminho(i, o)         [x, y, largura] da linha i do pergaminho no quadro (para a lupa)
//     seloN(x, y, s, n, op)         selo dourado com o número n (o motivo das "quatro respostas")
//     lupa(x, y, r, op, o)          círculo de luz que escurece o resto (o.escuro, o.cabo, o.aro)
//     cartaoVersiculo(t, t0, texto, ref, o)   cartão de versículo (cena inteira; palavras caindo, uma por uma)
//     capitulo(t, t0, n, pergunta, o)         cartão de capítulo "1ª RESPOSTA" (cena inteira)
//  7. memória, legenda, tela final e espera: memoria(inner, t, t0, o), PE_LEGENDA, comLegenda(cenas), telaFinal(t, t0),
//     aguarda(t, k), SONS
//  8. figurante e multidão: figP(x, y, s, c, t, o), multidao(t, o)
//  9. hoje: quartoHoje(t, o) (quarto à noite com chuva na janela), celular(x, y, s, tela, rot)
//
// COMO PÔR GENTE NO BARCO (coordenadas do barco, em s = 1 o barco tem 2.400 px, ~8 m, e o boneco ~510 px de altura):
//   const B = barcoGal(t, { x: 960, y: 760, s: 0.6, rot: bl.rot, hora: 'noite', vela: 'batendo', agua: 0.4 });
//   const gente = fig({ x: BARCO.MASTRO[0] + 120, y: BARCO.PISO, s: 1, c: DISC(0), t, ... }).tudo + jesusNaPopa(t, null);
//   s += B.tudo(gente) + ondaFrente(t, { y: 760 + 20, bravo: 1, hora: 'tempestade' });
//   Dentro de B.tudo/B.dentro o boneco usa as coordenadas do barco (s do boneco = 1 para o tamanho natural; o barco
//   escala, gira e espelha tudo junto). De pé no barco: pés em y = BARCO.PISO (-95); o casco esconde até os joelhos
//   (a borda fica em y ~ -205 no meio). Sentado no banco: fig com y = BARCO.PISO + 120 (o casco esconde as pernas).
//   Na popa, sobre o convés (x -1150 a -470): y = BARCO.DECK. Jesus dormindo: B.tudo(jesusNaPopa(t) + outros) ou, fora
//   do B.tudo, B.dentro(jesusDormindo(t, { x: BARCO.TRAVESSEIRO[0], y: BARCO.TRAVESSEIRO[1], travesseiro: false })); ele
//   ocupa x -1050 a -530 e y -470 a -255 do barco, com a cabeça na almofada em x -960 e o ombro em BARCO.OMBRO
//   ([-871, -342]). Quem o acorda fica de pé no piso, junto dos pés dele, em BARCO.POPA ([-600, -95]), inclinado para a
//   popa e desenhado DEPOIS de jesusNaPopa (mais perto de x -760 ele tapa o rosto de Jesus):
//     const [px, py] = BARCO.POPA, [ox, oy] = BARCO.OMBRO;
//     fig({ x: px, y: py, s: 1, c: DISC(0), t, lean: -14, armL: { to: [ox - px, oy - py] }, armR: { to: [ox - px + 90, oy - py + 40] } })
//   B.pos(lx, ly) dá o ponto do barco na tela já girado (para câmera, respingo, luz); B.rot é o ângulo.
//   Camadas: B.tras (vela, mastro, parede de dentro, convés, travesseiro) → gente → B.casco (água de dentro, costado,
//   remos) → B.frente (lamparina e a luz dela) → ondaFrente(...). B.tudo(gente) já faz essa ordem.

// ---------------------------------------------------------------------- 1. limites e fala
// Início de cada bloco de cenas (montar.cjs): bloco k vai de LIMITES[k - 1] a LIMITES[k].
// 1 o gancho (frases 0-7) · 2 a 1ª resposta: a praia e os outros barcos (8-19) · 3 a 2ª: a tempestade e o sono (20-30)
// 4 a 3ª: o grito (31-39) · 5 o mar se cala (40-47) · 6 a 4ª: a pergunta (48-52) · 7 o fim (53-57; o cartão final vem depois)
const LIMITES = [0, at(8), at(20), at(31), at(35), at(44), at(52), at(57), at(62), AUDIO_END + 0.2]; // bloco 4: a pausa do app; bloco 9: a chamada do fim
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
// o mesmo personagem encharcado (depois da tempestade): roupa e pano mais escuros
const MOLHADO = (c) => ({ ...c, robe: shade(c.robe, 0.72), cloth: c.cloth ? shade(c.cloth, 0.8) : c.cloth, cloak: c.cloak ? shade(c.cloak, 0.75) : c.cloak, sash: c.sash ? shade(c.sash, 0.8) : c.sash });
// A pessoa de hoje: jaqueta azul por cima de camiseta, calça escura, tênis (roupa moderna do boneco-lib).
const HOJE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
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

// Céu da tempestade: fundo quase preto e três tetos de nuvem pesada, cada um com a borda de baixo em gomos que rolam com
// o vento (o de longe, claro e baixo, para um pouco acima do horizonte; o de perto, escuro e enorme, no alto do quadro). Os gomos têm
// a barriga mais clara (a luz de baixo) e acendem com o relâmpago. o.forma (0 a 1): o céu fechando (0 = sem nuvem: pinte
// antes o céu da tarde e suba forma; as nuvens descem do alto e o fundo escurece); o.flash (0 a 1, use luzRelampago);
// o.y: horizonte (padrão 560); o.vento: px/s (padrão 70); o.seed.
function ceuTempestade(t, o = {}) {
  const fo = clamp(o.forma ?? 1), fl = clamp(o.flash || 0), Y = o.y ?? 560, vt = o.vento ?? 70;
  if (fo <= 0.004) return '';
  const id = 'jdTmp' + (UID++);
  let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="-500" x2="0" y2="${Y + 60}"><stop offset="0" stop-color="${mix('#06090C', '#5A6A86', fl * 0.6)}"/><stop offset="0.6" stop-color="${mix('#151E24', '#7A88A4', fl * 0.6)}"/><stop offset="1" stop-color="${mix('#34444A', '#A2B0C8', fl * 0.6)}"/></linearGradient>`;
  s += `<rect x="-600" y="-500" width="3120" height="${Y + 900}" fill="url(#${id})" opacity="${r3(fo)}"/>`;
  // tetos: [borda de baixo, raio mínimo e máximo dos gomos, cor, velocidade, semente]
  const TETO = [[Y - 120, 50, 90, '#3E4C52', 0.35, 1], [Y - 250, 100, 160, '#2A353B', 0.7, 2], [110, 160, 250, '#1A2328', 1.2, 3]];
  const desce = E.out(fo);
  TETO.forEach(([yb0, r0, r1, cor, sp, sd], li) => {
    const r = rng((o.seed || 23) * 7 + sd), yb = lerp(-760, yb0, desce);
    const gomos = []; let per = 0;
    while (per < 3600) { const w = r0 + r() * (r1 - r0); gomos.push([w, (r() - 0.5) * r1 * 0.45, 0.6 + r() * 0.6]); per += 2 * w; }
    const off = (((t * vt * sp) % per) + per) % per;
    let x = -700 - per + off, i = 0, d = `M -700 -700 L -700 ${f1(yb)}`, luz = '';
    while (x < 2700) {
      const [w, dy, k] = gomos[i % gomos.length], xa = x, xb = x + 2 * w, yy = yb + dy + r1 * 0.3 * Math.sin((xa - off) * 0.0019 + sd * 2), h = w * k;
      if (xb > -700) {
        d += ` L ${f1(xa)} ${f1(yy)} C ${f1(xa)} ${f1(yy + h)} ${f1(xb)} ${f1(yy + h)} ${f1(xb)} ${f1(yy)}`;
        luz += `M ${f1(xa + w * 0.25)} ${f1(yy + h * 0.55)} Q ${f1(xa + w)} ${f1(yy + h * 0.86)} ${f1(xb - w * 0.25)} ${f1(yy + h * 0.55)} `;
      }
      x = xb; i++;
    }
    d += ` L 2700 -700 Z`;
    const c = mix(cor, '#8E9CB8', fl * (0.55 - li * 0.12));
    s += `<g opacity="${r3(fo)}"><path d="${d}" fill="${c}" stroke="${mix(shade(cor, 0.55), '#4A5A76', fl * 0.4)}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="${luz}" fill="none" stroke="${mix(shade(cor, 1.45), '#E4ECFA', fl * 0.8)}" stroke-width="${f1(7 + li * 3)}" stroke-linecap="round" opacity="${r3(0.25 + 0.6 * fl)}"/></g>`;
  });
  return s;
}

// Relâmpago: clarão na tela inteira (pisca duas vezes e morre em ~0,5 s) e o raio ramificado do alto até o horizonte.
// Desenhe dentro da cam, por cima do céu e do mar (o clarão cobre tudo). t0: o instante do raio (som 'trovao' junto).
// o.x: onde o raio cai (padrão 1300); o.y0, o.y1: de onde a onde (padrão -150 a 560); o.seed; o.flash: força do clarão
// (padrão 0.55); o.raio: false para só o clarão (o raio fora do quadro).
function luzRelampago(t, t0) {
  const d = t - t0;
  if (d < 0 || d > 0.7) return 0;
  return d < 0.05 ? 1 : d < 0.09 ? 0.25 : d < 0.15 ? 0.9 : 0.9 * Math.exp(-(d - 0.15) * 8);
}
function relampago(t, t0, o = {}) {
  const I = luzRelampago(t, t0);
  if (I <= 0.01) return '';
  const r = rng(o.seed || Math.round(t0 * 100)), y0 = o.y0 ?? -150, y1 = o.y1 ?? 560;
  let s = '';
  if (o.raio !== false && t - t0 < 0.32) {
    const ramo = (x, y, yf, w, prof) => {
      let d = `M ${f1(x)} ${f1(y)}`, px = x, py = y;
      const pts = [];
      while (py < yf) { py += 34 + r() * 46; px += (r() - 0.5) * 70; d += ` L ${f1(px)} ${f1(Math.min(py, yf))}`; pts.push([px, py]); }
      let g = `<path d="${d}" fill="none" stroke="#B9D0FF" stroke-width="${f1(w * 4)}" stroke-linecap="round" stroke-linejoin="round" opacity="0.35" filter="url(#jzBlur7)"/>` +
        `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${f1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (prof < 2) for (let k = 0; k < 2; k++) { const p = pts[Math.floor(r() * pts.length * 0.7)]; if (p) g += ramo(p[0], p[1], p[1] + (yf - p[1]) * (0.3 + r() * 0.3), w * 0.55, prof + 1); }
      return g;
    };
    s += OP(Math.min(1, I * 1.3), ramo(o.x ?? 1300, y0, y1, 9, 0));
  }
  s += `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#E6EEFF" opacity="${r3(I * (o.flash ?? 0.55))}"/>`;
  return s;
}

// Chuva inclinada pelo vento (duas camadas: a de longe fina e lenta, a de perto grossa). Desenha de x -600 a 2520.
// o.n (gotas, padrão 160), o.ang (graus para a direita, padrão 16), o.vel (px/s, 2300), o.len (70), o.op (0.55),
// o.cor, o.seed, o.y0/o.y1 (faixa, padrão -500 a 1500).
// Para o tempo parar (a chuva congela no ar): o.tempo = o instante em que as gotas ficam (ex.: Math.min(t, tc)) e
// o.parada de 0 a 1 (os riscos viram gotas redondas). Ex.: chuva(t, { tempo: Math.min(t, tc), parada: prog(t, tc, tc + 0.15) })
function chuva(t, o = {}) {
  const n = o.n ?? 160, ang = (o.ang ?? 16) * PI / 180, vel = o.vel ?? 2300, len = o.len ?? 70, op = o.op ?? 0.55, cor = o.cor || '#C9D6E2';
  const tt = o.tempo ?? t, pa = clamp(o.parada || 0), x0 = -600, wd = 3120, y0 = o.y0 ?? -500, hh = (o.y1 ?? 1500) - y0;
  if (op <= 0.004 || n <= 0) return '';
  let s = '';
  [[0.6, 0.65, 3, 0.55], [0.4, 1.15, 5.5, 1]].forEach(([fr, sp, w, k], li) => {
    const r = rng((o.seed || 5) + li * 101), m = Math.round(n * fr);
    let d = '';
    for (let i = 0; i < m; i++) {
      const v = vel * sp * (0.85 + 0.3 * r()), bx = r() * wd, by = r() * hh;
      const y = y0 + ((((by + tt * v) % hh) + hh) % hh), x = x0 + ((((bx + tt * v * Math.tan(ang)) % wd) + wd) % wd);
      const L = lerp(len * sp, 3, pa), dx = Math.sin(ang) * L, dy = Math.cos(ang) * L;
      d += `M ${f1(x)} ${f1(y)} l ${f1(dx)} ${f1(dy)} `;
    }
    s += `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${f1(w + pa * (li ? 6 : 3))}" stroke-linecap="round" opacity="${r3(op * k)}"/>`;
  });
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
// O vento frio descendo pelo vale em xv até o lago e se espalhando na água: linhas brancas curvas que correm morro
// abaixo. t0: quando começa (as linhas entram aos poucos); o.y: horizonte (560); o.op (0.55); o.n (7); o.lado (1 = desce
// para a direita, -1 para a esquerda). Som: 'vento_a' em t0.
function ventoVale(t, t0, xv, o = {}) {
  const Y = o.y ?? 560, n = o.n ?? 7, lado = o.lado ?? 1, op = (o.op ?? 0.55) * clamp((t - t0) / 0.6);
  if (op <= 0.004) return '';
  const bz = (p, q) => { const a = 1 - q; return [a * a * a * p[0][0] + 3 * a * a * q * p[1][0] + 3 * a * q * q * p[2][0] + q * q * q * p[3][0], a * a * a * p[0][1] + 3 * a * a * q * p[1][1] + 3 * a * q * q * p[2][1] + q * q * q * p[3][1]]; };
  let s = '';
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 22, P4 = [[xv + off, Y - 300], [xv + off * 0.6 + lado * 30, Y - 120], [xv + lado * (260 + off * 2), Y + 30], [xv + lado * (720 + i * 60), Y + 110 + i * 26]];
    const q0 = (((t - t0) * 0.75 + i / n) % 1 + 1) % 1, q1 = Math.min(1, q0 + 0.22);
    let d = '';
    for (let k = 0; k <= 8; k++) { const [x, y] = bz(P4, lerp(q0, q1, k / 8)); d += `${k ? ' L' : 'M'} ${f1(x)} ${f1(y)}`; }
    s += `<path d="${d}" fill="none" stroke="#F4F8FF" stroke-width="${f1(5 + 3 * q0)}" stroke-linecap="round" opacity="${r3(op * Math.sin(q0 * PI))}"/>`;
  }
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

// ---------------------------------------------------------------------- 5. deitado, sentado e Jesus dormindo
// Deitado de lado (da jezabel-historia, bloco 3): como o figGira, mas o corpo fica mais fino na largura (kx) e um pouco
// mais comprido (ky), para não virar uma caixa (o tronco do boneco é tão largo quanto comprido); a cabeça não muda.
// O boneco é desenhado com os pés em (0, 190·s) e girado rot graus em torno de (0, 0), que vai para (px, py).
// Com rot = -90 a cabeça fica à esquerda e os pés à direita. extra: svg no sistema do boneco, por cima do corpo.
function deita(o, rot, px, py, kx = 1, ky = 1, extra = '') {
  const s = o.s || 1, L = fig({ ...o, x: 0, y: 190 * s, noShadow: true });
  const fino = (x) => (x ? `<g transform="scale(${r3(kx)} ${r3(ky)})">${x}</g>` : '');
  const gira = (x) => (x ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${x}</g>` : '');
  const ex = extra ? fino(`<g transform="translate(0 ${f1(190 * s)}) scale(${r3(s)})">${extra}</g>`) : '';
  const R = { tras: gira(fino(L.tras)), pes: gira(fino(L.pes)), corpo: gira(fino(L.corpo)), ombros: gira(fino(L.ombros)), bracoL: gira(fino(L.bracoL)), bracoR: gira(fino(L.bracoR)), cabeca: gira(L.cabeca), extra: gira(ex) };
  const bk = (a) => a && a.back, fr = (a) => a && a.front;
  R.tudo = R.tras + (bk(o.armL) ? R.bracoL : '') + (bk(o.armR) ? R.bracoR : '') + R.pes + R.corpo + (!bk(o.armL) && !fr(o.armL) ? R.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? R.bracoR : '') + R.ombros + R.cabeca + R.extra + (fr(o.armL) ? R.bracoL : '') + (fr(o.armR) ? R.bracoR : '');
  return R;
}
// Sentado no chão (da jezabel-historia): o.y = chão; os joelhos dobrados cobrem a barriga e os pés ficam na frente.
// o.k: 0 de pé, 1 sentado (para a transição). As outras opções são as do fig. Devolve as camadas + joelhos + tudo.
function sentado(o) {
  const s = o.s || 1, c = o.c, D = 140, k = o.k ?? 1;
  const L = fig({ ...o, y: o.y + D * s * k, noShadow: true });
  const id = 'jdSt' + (UID++);
  const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + o.y + 2)}"/></clipPath>`;
  const ky = -112, kx = 50, rob = shade(c.robe, 0.94);
  const perna = (sd) => `<path d="M ${sd * kx - 50} 2 L ${sd * kx - 56} ${ky + 34} Q ${sd * kx} ${ky - 34} ${sd * kx + 56} ${ky + 34} L ${sd * kx + 50} 2 Z" fill="${rob}" ${stk(6)}/><path d="M ${sd * kx - 36} ${ky + 20} Q ${sd * kx} ${ky - 6} ${sd * kx + 36} ${ky + 20}" fill="none" stroke="${shade(rob, 0.8)}" stroke-width="5" stroke-linecap="round"/>`;
  const pes = [-1, 1].map((sd) => `<ellipse cx="${sd * (kx + 16)}" cy="-8" rx="34" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/>`).join('');
  const sombra = `<ellipse cx="${f1(o.x)}" cy="${f1(o.y + 4 * s)}" rx="${f1(160 * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
  const joelhos = G(o.x, o.y, s, `<g transform="scale(1 ${r3(Math.max(0.02, k))})">${pes + perna(-1) + perna(1)}</g>`);
  const corpo = `${clip}<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`;
  return { ...L, sombra, corpo, joelhos, tudo: sombra + corpo + L.cabeca + joelhos + L.bracoL + L.bracoR };
}
// Jesus dormindo de lado na popa, com a cabeça no travesseiro (Marcos 4:38): olhos fechados, rosto calmo, coberto com o
// manto vermelho dos ombros aos pés (como o Elias da jezabel-historia), o braço de cima solto sobre o manto e a
// respiração lenta (o manto sobe e desce). Sem halo. A origem (o.x, o.y) é o topo do travesseiro, onde a cabeça apoia:
// a cabeça fica em x -92 a 92 e y -170 a 0; o corpo se estende para a direita até os pés em x ~430 e se apoia em
// y ~ +45 (no barco, é a beira do convés). Em s = 1 (o tamanho do boneco de pé, ~510 px).
// o: x, y, s, rot (graus), flip (cabeça à direita), travesseiro (desenha a almofada; padrão true; no barco use false,
//    porque o barcoGal já tem a dele, ou use jesusNaPopa), respira (0 a 1, padrão 1), sacode (0 a 1: os discípulos
//    sacudindo: o corpo treme), face (troca a expressão; ex.: { blink: 0.4 } acordando), tilt (a cabeça, padrão 8),
//    armR (o braço de cima; ex.: { to: [120, -330], hand: 'open', front: true } para levantar a mão), c.
function jesusDormindo(t, o = {}) {
  const c0 = o.c || JESUS, c = { ...c0, cloak: null }, cor = c0.cloak || '#A8483A';
  const br = Math.sin(t * 1.35) * (o.respira ?? 1), sc = o.sacode || 0, b = br * 5;
  const sx = sc ? Math.sin(t * 31) * 10 * sc : 0, sy = sc ? Math.cos(t * 27) * 6 * sc : 0;
  const face = { blink: 1, look: [0, 0], brow: [[-0.1, 0.1], [-0.1, 0.1]], curve: 0.15, mw: 20, ...(o.face || {}) };
  // o manto por cima, em coordenadas do boneco (pés em y 0): alto no ombro e no quadril, baixo na cintura e nas pernas
  const capa = `M -128 -300 Q 0 ${f1(-322 + b)} 118 ${f1(-300 + b)} C 142 ${f1(-260 + b)} 112 ${f1(-200 + b)} 98 ${f1(-170 + b)} C 88 ${f1(-140 + b)} 126 ${f1(-130 + b)} 120 ${f1(-100 + b)} C 114 -70 92 -60 90 -40 C 90 -20 86 0 74 8 C 20 16 -60 14 -108 12 Q -134 8 -132 -24 C -136 -100 -134 -200 -128 -300 Z`;
  const dobras = `M 60 ${f1(-286 + b)} Q 30 -230 50 -180 M 70 ${f1(-110 + b)} Q 20 -70 40 -10 M -60 -280 Q -40 -150 -70 -20`;
  const extra = `<path d="${capa}" fill="${cor}" ${stk(6.5)}/><path d="${dobras}" fill="none" stroke="${shade(cor, 0.76)}" stroke-width="6" stroke-linecap="round"/><path d="M -110 -292 Q 0 ${f1(-312 + b)} 104 ${f1(-292 + b)}" fill="none" stroke="${shade(cor, 1.25)}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`;
  const F = deita({ c, s: 1, t, face, hx: 40, hy: 4, tilt: o.tilt ?? 8, cloakWind: 0,
    armL: { to: [-40, -440], hand: 'mitt', back: true }, armR: { to: [80, -160], hand: 'mitt', front: true, ...(o.armR || {}) } }, -90, 208, -42, 0.64 * (1 + 0.012 * br), 1.08, extra);
  const g = (o.travesseiro !== false ? travesseiro(0, 0, 1) : '') + `<g transform="translate(${f1(sx)} ${f1(sy)})">${F.tudo}</g>`;
  return `<g transform="translate(${f1(o.x ?? 0)} ${f1(o.y ?? 0)}) rotate(${f1(o.rot || 0)}) scale(${r3((o.s ?? 1) * (o.flip ? -1 : 1))} ${r3(o.s ?? 1)})">${g}</g>`;
}
// Jesus dormindo já no lugar da popa do barco B (barcoGal), em coordenadas do barco. Use dentro de B.tudo(...):
//   s += B.tudo(jesusNaPopa(t) + discipulos)   (B = null)   ou, fora dele, s += B.dentro(jesusNaPopa(t))
function jesusNaPopa(t, B = null, o = {}) {
  const g = jesusDormindo(t, { x: BARCO.TRAVESSEIRO[0], y: BARCO.TRAVESSEIRO[1], s: 1, travesseiro: false, ...o });
  return B ? B.dentro(g) : g;
}

// ---------------------------------------------------------------------- 6. mapa, pergaminho, selos, lupa e cartões
// Mapa desenhado do mar da Galileia (em forma de harpa, norte para cima), num pergaminho sobre a mesa, sem nenhum nome
// escrito: o lago, o Jordão entrando no norte e saindo no sul, montinhos em volta. A rota da travessia vai da margem
// oeste à margem leste (pontilhada), com o barquinho na ponta. o.rota (0 a 1: até onde a rota foi desenhada; o barco
// vai junto), o.tempestade (0 a 1: a nuvem de tempestade sobre o meio do lago, com raio e chuva), o.marca (0 a 1: um
// anel na outra margem, o destino), o.barco (false tira o barquinho), o.fundo (false: sem a mesa de madeira). O lago
// fica no miolo do quadro (y 150 a 800), acima da legenda. rotaMapa(u) dá [x, y] da rota no quadro.
const MAPA = { cx: 960, cy: 472, ini: [-196, -44], ctl: [8, -6], fim: [206, 118] };
function rotaMapa(u) {
  const a = 1 - u, [p, c, e] = [MAPA.ini, MAPA.ctl, MAPA.fim];
  return [MAPA.cx + a * a * p[0] + 2 * a * u * c[0] + u * u * e[0], MAPA.cy + a * a * p[1] + 2 * a * u * c[1] + u * u * e[1]];
}
function mapaGalileia(t, o = {}) {
  const r = rng(o.seed || 29), cx = MAPA.cx, cy = MAPA.cy;
  let s = '';
  if (o.fundo !== false) {
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="#3E2A1E"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M -600 ${i * 200 - 300} C 300 ${i * 200 - 340} 1500 ${i * 200 - 260} 2520 ${i * 200 - 310}" stroke="#2E1E14" stroke-width="7" fill="none" opacity="0.6"/>`;
  }
  // o pergaminho (borda irregular, mais escuro nas bordas)
  const bd = []; const add = (x, y) => bd.push([x + (r() - 0.5) * 14, y + (r() - 0.5) * 14]);
  for (let x = 400; x <= 1520; x += 80) add(x, 60); for (let y = 60; y <= 900; y += 80) add(1530, y); for (let x = 1520; x >= 400; x -= 80) add(x, 905); for (let y = 900; y >= 60; y -= 80) add(390, y);
  const idp = 'jdPg' + (UID++);
  s += `<radialGradient id="${idp}" cx="50%" cy="45%" r="70%"><stop offset="0.55" stop-color="#EEDDB4"/><stop offset="1" stop-color="#C9A874"/></radialGradient>`;
  s += `<path d="${M_(bd)} Z" fill="#000" opacity="0.3" transform="translate(10 14)"/><path d="${M_(bd)} Z" fill="url(#${idp})" ${stk(6)}/>`;
  for (let i = 0; i < 6; i++) s += `<circle cx="${f1(450 + r() * 1020)}" cy="${f1(110 + r() * 760)}" r="${f1(20 + r() * 50)}" fill="#B8925A" opacity="0.12"/>`;
  // rosa dos ventos sem letras
  s += G(1400, 210, 1, `<path d="M 0 -70 L 12 -12 L 70 0 L 12 12 L 0 70 L -12 12 L -70 0 L -12 -12 Z" fill="#B8925A" ${stk(4, '#6A4A2A')}/><path d="M 0 -70 L 12 -12 L 0 0 Z M 70 0 L 12 12 L 0 0 Z M 0 70 L -12 12 L 0 0 Z M -70 0 L -12 -12 L 0 0 Z" fill="#6A4A2A"/><circle r="10" fill="#EEDDB4" ${stk(3, '#6A4A2A')}/>`);
  // montinhos em volta (mais do lado leste)
  const monte = (x, y, k) => `<path d="M ${f1(x - 34 * k)} ${f1(y)} Q ${f1(x - 10 * k)} ${f1(y - 50 * k)} ${f1(x)} ${f1(y - 52 * k)} Q ${f1(x + 12 * k)} ${f1(y - 48 * k)} ${f1(x + 34 * k)} ${f1(y)}" fill="#D9C08E" stroke="#6A4A2A" stroke-width="4" stroke-linecap="round"/><path d="M ${f1(x + 6 * k)} ${f1(y - 40 * k)} l ${f1(8 * k)} ${f1(14 * k)} M ${f1(x + 12 * k)} ${f1(y - 28 * k)} l ${f1(9 * k)} ${f1(14 * k)} M ${f1(x + 18 * k)} ${f1(y - 16 * k)} l ${f1(8 * k)} ${f1(12 * k)}" stroke="#6A4A2A" stroke-width="3" stroke-linecap="round"/>`;
  [[1270, 250, 1], [1330, 380, 1.2], [1280, 520, 1.1], [1350, 640, 0.9], [1250, 760, 1], [1400, 470, 0.8], [600, 300, 1], [540, 450, 1.1], [620, 610, 0.9], [560, 760, 1], [700, 180, 0.8], [1150, 150, 0.8]].forEach(([x, y, k]) => { s += monte(x, y, k); });
  // o Jordão: entra no norte, sai no sul
  s += `<path d="M ${cx + 10} ${cy - 318} C ${cx - 20} ${cy - 360} ${cx + 30} ${cy - 390} ${cx - 10} ${cy - 430}" fill="none" stroke="#4E7A88" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M ${cx + 20} ${cy + 322} C ${cx + 50} ${cy + 360} ${cx - 10} ${cy + 390} ${cx + 30} ${cy + 440}" fill="none" stroke="#4E7A88" stroke-width="7" stroke-linecap="round"/>`;
  // o lago (harpa: largo no norte, a curva de Genesaré no oeste, afinando para o sul)
  const lago = [[10, -320], [90, -310], [168, -268], [210, -180], [222, -60], [216, 60], [196, 170], [150, 262], [80, 312], [20, 326], [-42, 300], [-92, 232], [-124, 140], [-160, 40], [-214, -64], [-226, -160], [-190, -242], [-110, -296], [-40, -318]].map(([x, y]) => [cx + x, cy + y]);
  const dl = suave(lago, true);
  s += `<path d="${dl}" fill="#9DC2C8" ${stk(6, '#3E5A5E')}/>`;
  s += `<path d="${dl}" fill="none" stroke="#C9E0E2" stroke-width="5" opacity="0.8" transform="translate(${cx} ${cy}) scale(0.93) translate(${-cx} ${-cy})"/>`;
  for (let i = 0; i < 16; i++) { const x = cx - 150 + r() * 300, y = cy - 240 + r() * 480; s += `<path d="M ${f1(x)} ${f1(y)} q 10 -8 20 0 t 20 0" fill="none" stroke="#5E8A92" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>`; }
  // a rota pontilhada e o barquinho
  const ro = clamp(o.rota ?? 0);
  for (let u = 0; u <= ro + 1e-6; u += 0.045) { const [x, y] = rotaMapa(u); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="7.5" fill="#7A2E22"/>`; }
  const [ix, iy] = rotaMapa(0); s += `<circle cx="${f1(ix)}" cy="${f1(iy)}" r="13" fill="none" stroke="#7A2E22" stroke-width="5"/>`;
  if (o.marca) { const [ex, ey] = rotaMapa(1), mk = clamp(o.marca), pu = 1 + 0.15 * Math.sin(t * 5); s += `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="${f1(26 * pu)}" fill="none" stroke="#C98F2B" stroke-width="7" opacity="${r3(mk)}"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="${f1(46 * pu)}" fill="none" stroke="#C98F2B" stroke-width="4" opacity="${r3(mk * 0.5)}"/>`; }
  if (o.barco !== false) {
    const [bx, by] = rotaMapa(ro), [nx, ny] = rotaMapa(Math.min(1, ro + 0.02)), [qx, qy] = rotaMapa(Math.max(0, ro - 0.02));
    const ang = (Math.atan2(ny - qy, nx - qx) * 180) / PI, bal = (o.tempestade || 0) * 12 * Math.sin(t * 4);
    s += G(bx, by - 6, 1, `<path d="M -34 0 L 34 0 Q 30 14 18 18 L -20 18 Q -30 12 -34 0 Z" fill="#7A5236" ${stk(4)}/><line x1="0" y1="0" x2="0" y2="-46" ${stk(4)}/><path d="M 2 -44 Q 26 -26 2 -6 Z" fill="#F4EAD2" ${stk(3.5)}/>`, ang * 0.3 + bal);
  }
  // a tempestade sobre o meio do lago
  const tp = clamp(o.tempestade || 0);
  if (tp > 0.01) {
    const [mx, my] = rotaMapa(0.5), k = E.out(tp), wob = Math.sin(t * 3) * 3;
    let g = `<path d="M -110 10 C -130 -20 -100 -54 -70 -44 C -64 -84 -10 -96 14 -66 C 40 -96 100 -80 96 -40 C 130 -36 132 6 100 14 Z" fill="#5A5E6E" ${stk(5)}/>`;
    g += `<path d="M -10 16 L -28 56 L -8 54 L -24 92" fill="none" stroke="#F2C24E" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
    for (let i = 0; i < 6; i++) { const q = ((t * 1.6 + i / 6) % 1); g += `<line x1="${-80 + i * 30 + q * 10}" y1="${24 + q * 50}" x2="${-88 + i * 30 + q * 10}" y2="${42 + q * 50}" stroke="#4E7A88" stroke-width="4" stroke-linecap="round" opacity="${r3(1 - q)}"/>`; }
    s += OP(Math.min(1, tp * 1.5), G(mx + wob, my - 96, k, g));
  }
  return s;
}
const M_ = (p) => p.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y)}`).join(' ');

// Marcos 4 aberto: um pergaminho grande, em duas colunas de linhas de escrita sem letras (traços), com um enfeite no
// começo do capítulo. o: x, y (centro, padrão 960, 470), s, rot, aberto (0 enrolado a 1 aberto), destaque (índice da
// linha que ganha o marca-texto; 0 a 13 na 1ª coluna, 14 a 27 na 2ª), destaqueP (0 a 1, o marca-texto correndo),
// selos (0 a 4, fracionário: 2,5 = dois selos e o 3º entrando), seloPos ((i) => [x, y] no sistema do pergaminho; padrão
// uma fila embaixo, x -330 a 330, y 292), seloS (tamanho, 0.5). Som: 'pergaminho' ao abrir, 'tinido_a' ou 'carimbo' a cada selo.
const PERG = { w: 1240, h: 700, lin: 14, y0: -246, dy: 34, col: [[-560, -50], [50, 560]] };
function linhaPergaminho(i, o = {}) {
  const c = PERG.col[i >= PERG.lin ? 1 : 0], k = i % PERG.lin, s = o.s ?? 1;
  return [(o.x ?? 960) + ((c[0] + c[1]) / 2) * s, (o.y ?? 470) + (PERG.y0 + k * PERG.dy) * s, (c[1] - c[0]) * s];
}
function pergaminhoMarcos(t, o = {}) {
  const ab = clamp(o.aberto ?? 1), w = lerp(150, PERG.w, E.inOut(ab)), h = PERG.h, r = rng(4);
  let g = `<rect x="${f1(-w / 2 + 10)}" y="${-h / 2 + 16}" width="${f1(w)}" height="${h}" fill="#000" opacity="0.28"/>`;
  const idc = 'jdPm' + (UID++);
  g += `<clipPath id="${idc}"><rect x="${f1(-w / 2)}" y="${-h / 2}" width="${f1(w)}" height="${h}"/></clipPath><g clip-path="url(#${idc})">`;
  g += `<rect x="${-PERG.w / 2}" y="${-h / 2}" width="${PERG.w}" height="${h}" fill="#EBDCB8"/><rect x="${-PERG.w / 2}" y="${-h / 2}" width="${PERG.w}" height="${h}" fill="url(#jzShBody)" opacity="0.5"/>`;
  for (let i = 0; i < 5; i++) g += `<circle cx="${f1(-560 + r() * 1120)}" cy="${f1(-300 + r() * 600)}" r="${f1(30 + r() * 60)}" fill="#C9A874" opacity="0.13"/>`;
  // enfeite do começo do capítulo (sem letra) e as linhas de escrita
  g += `<rect x="-560" y="-300" width="64" height="64" rx="8" fill="#9E2A2E" ${stk(4)}/><path d="M -540 -282 q 12 18 24 0 q -12 32 -24 28 Z" fill="#E4B750"/><path d="M -488 -268 q 40 -30 80 0" fill="none" stroke="#9E2A2E" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 0; i < PERG.lin * 2; i++) {
    const c = PERG.col[i >= PERG.lin ? 1 : 0], k = i % PERG.lin, y = PERG.y0 + k * PERG.dy, rl = rng(100 + i);
    let xs = c[0] + (i === 0 || i === 1 ? 80 : 0); const xe = c[1] - (k === PERG.lin - 1 ? 180 : rl() * 40);
    if (o.destaque === i) { const p = clamp(o.destaqueP ?? 1); g += `<rect x="${c[0] - 10}" y="${y - 17}" width="${f1((c[1] - c[0] + 20) * p)}" height="34" rx="8" fill="#F6D86A" opacity="0.7"/>`; }
    let d = '';
    while (xs < xe - 20) { const wl = Math.min(xe - xs, 30 + rl() * 90); d += `M ${f1(xs)} ${y} l ${f1(wl)} 0 `; xs += wl + 16 + rl() * 8; }
    g += `<path d="${d}" stroke="${o.destaque === i ? '#3A2A18' : '#6A5A44'}" stroke-width="${o.destaque === i ? 10 : 8}" stroke-linecap="round" opacity="0.8"/>`;
  }
  g += `<line x1="0" y1="-300" x2="0" y2="250" stroke="#C9B48E" stroke-width="3" opacity="0.7"/></g>`;
  g += `<rect x="${f1(-w / 2)}" y="${-h / 2}" width="${f1(w)}" height="${h}" fill="none" ${stk(6)}/>`;
  // os rolos
  [-1, 1].forEach((sd) => { const x = sd * (w / 2 + 8); g += `<rect x="${f1(x - 22)}" y="${-h / 2 - 22}" width="44" height="${h + 44}" rx="20" fill="#D9C79E" ${stk(6)}/><rect x="${f1(x - 6)}" y="${-h / 2 - 14}" width="12" height="${h + 28}" rx="6" fill="#000" opacity="0.1"/><rect x="${f1(x - 14)}" y="${-h / 2 - 44}" width="28" height="24" rx="8" fill="#8A6642" ${stk(5)}/><rect x="${f1(x - 14)}" y="${h / 2 + 20}" width="28" height="24" rx="8" fill="#8A6642" ${stk(5)}/>`; });
  // os selos das quatro respostas
  const ns = clamp(o.selos || 0, 0, 4), pos = o.seloPos || ((i) => [-330 + i * 220, 292]), ss = o.seloS ?? 0.5;
  for (let i = 0; i < 4; i++) {
    const p = clamp(ns - i);
    if (p <= 0) continue;
    const [sx, sy] = pos(i), k = EZ.over(clamp(p * 1.4));
    g += `<circle cx="${sx}" cy="${sy}" r="${f1(150 * ss * k)}" fill="url(#jzGlow)" opacity="${r3(0.6 * (1 - clamp(p * 1.4 - 0.4)))}"/>` + seloN(sx, sy, ss * lerp(1.5, 1, k), i + 1, clamp(p * 3));
  }
  return G(o.x ?? 960, o.y ?? 470, o.s ?? 1, g, o.rot || 0);
}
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
// Lupa: um círculo de luz em (x, y) com raio r, e o resto do quadro escurecido (borda macia), com um aro fino.
// Desenhe por último, dentro da mesma cam da cena (ou fora, em coordenadas do quadro). o.escuro (0.72), o.aro (cor do
// aro, padrão dourado; false sem aro), o.cabo (true: o cabo da lupa, para baixo e à direita). Som: 'whoosh2' ao varrer.
function lupa(x, y, r, op = 1, o = {}) {
  if (op <= 0.004) return '';
  const id = 'jdLp' + (UID++), es = o.escuro ?? 0.72;
  let s = `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 1.3)}"><stop offset="0.74" stop-color="#05070C" stop-opacity="0"/><stop offset="0.86" stop-color="#05070C" stop-opacity="${r3(es)}"/><stop offset="1" stop-color="#05070C" stop-opacity="${r3(es)}"/></radialGradient><rect x="-3000" y="-3000" width="8000" height="8000" fill="url(#${id})"/>`;
  if (o.aro !== false) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="${OL}" stroke-width="16"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="${o.aro || '#E9C46A'}" stroke-width="8"/><path d="M ${f1(x - r * 0.62)} ${f1(y - r * 0.5)} A ${f1(r * 0.8)} ${f1(r * 0.8)} 0 0 1 ${f1(x - r * 0.1)} ${f1(y - r * 0.8)}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`;
  if (o.cabo) { const a = PI / 4, x0 = x + Math.cos(a) * r, y0 = y + Math.sin(a) * r, x1 = x + Math.cos(a) * (r + 200), y1 = y + Math.sin(a) * (r + 200); s += `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="44" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="#6B4A33" stroke-width="30" stroke-linecap="round"/>`; }
  return OP(op, s);
}
// Cartão de versículo (cena inteira, devolve out()): fundo escuro e quente, o texto em Gasoek One entre aspas, que
// entra palavra por palavra caindo pesado (cada palavra cai de cima e o cartão treme um pouco quando ela bate), e a
// referência pequena embaixo. texto: '|' quebra a linha (até ~24 letras por linha). t0: início da cena; a 1ª palavra
// bate em t0 + 0,35 s e as outras a cada o.passo (0,24 s). o.tam (tamanho da letra, 96), o.cor ('#FFF6E8'),
// o.zoom (true: empurra devagar). Som: 'baque' baixo a cada palavra, ou 'tambor' na primeira.
function cartaoVersiculo(t, t0, texto, ref, o = {}) {
  const T = t - t0, passo = o.passo ?? 0.24, tam = o.tam ?? 96;
  const linhas = texto.split('|').map((x) => x.trim()), palavras = linhas.map((l) => l.split(/\s+/));
  const total = palavras.flat().length, fonte = (px) => `${px}px "Gasoek One"`;
  const larg = Math.max(...linhas.map((l) => measure('“' + l + '”', fonte(tam))));
  const fs = Math.min(tam, (tam * 1560) / Math.max(1, larg)), esp = measure(' ', fonte(fs));
  let tx = 0, ty = 0;
  for (let k = 0; k < total; k++) { const [a, b] = tremor(t, t0 + 0.35 + k * passo, 7, 0.25); tx += a; ty += b; }
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/><circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.2 + 0.05 * Math.sin(t * 2))}"/>`;
  const r = rng(77);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 10 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.22 * k)}"/>`; }
  const alt = fs * 1.15, y0 = 470 - ((linhas.length - 1) * alt) / 2 + fs * 0.34;
  // cada palavra cai de no máximo meia linha (antes caía 130 px e a palavra da 2ª linha passava por cima da 1ª, "Meque");
  // as linhas são desenhadas de baixo para cima, para a de cima ficar sempre na frente
  let k = 0;
  const porLinha = [];
  linhas.forEach((l, li) => {
    let sl = '';
    const ws = palavras[li].map((w, wi) => (li === 0 && wi === 0 ? '“' : '') + w + (li === linhas.length - 1 && wi === palavras[li].length - 1 ? '”' : ''));
    const lw = ws.reduce((a, w) => a + measure(w, fonte(fs)), 0) + esp * (ws.length - 1);
    let x = 960 - lw / 2;
    ws.forEach((w) => {
      const tb = 0.35 + k * passo, p = prog(T, tb - 0.16, tb), dy = -(li === 0 ? Math.min(130, alt * 0.45) : alt * 0.14) * (1 - E.in(p)), sq = T > tb ? 1 + 0.12 * Math.exp(-(T - tb) * 14) : 1;
      if (p > 0) sl += `<text x="${f1(x)}" y="${f1(y0 + li * alt + dy)}" font-family="Gasoek One" font-size="${f1(fs)}" fill="${o.cor || '#FFF6E8'}" stroke="#1E1418" stroke-width="10" paint-order="stroke" opacity="${r3(clamp(p * 2))}" transform="translate(${f1(x)} ${f1(y0 + li * alt)}) scale(${r3(1 / sq * (2 - 1 / sq))} ${r3(1 / sq)}) translate(${f1(-x)} ${f1(-(y0 + li * alt))})">${w}</text>`;
      x += measure(w, fonte(fs)) + esp; k++;
    });
    porLinha.push(sl);
  });
  s += porLinha.reverse().join('');
  const rp = clamp(prog(T, 0.35 + total * passo, 0.75 + total * passo));
  if (ref) s += `<text x="960" y="${f1(y0 + (linhas.length - 1) * alt + fs * 0.62 + 70)}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="46" letter-spacing="5" fill="#E4B750" opacity="${r3(rp)}">${ref}</text>`;
  const z = o.zoom === false ? 1 : 1 + 0.035 * prog(T, 0, 4);
  return out(cam(s, 960, 520, z, tx, ty), { vig: 1.3 });
}
// Cartão de capítulo das quatro respostas (cena inteira, devolve out()): fundo escuro e quente, a medalha dourada com
// "1ª" que entra com um estalo, o rótulo "1ª RESPOSTA" e a pergunta embaixo, escrita palavra por palavra (Gasoek One,
// branca). t0: início da cena; a medalha bate em t0 + 0,3 s (som 'tambor' ou 'carimbo' em t0 + 0,3); a pergunta aparece
// até t0 + 1,4 s. n: 1 a 4; pergunta: até ~26 letras por linha, '|' quebra (ex.: 'Por que outros | barcos?').
// o.rotulo troca o rótulo; o.aspas: true põe a pergunta entre aspas.
function capitulo(t, t0, n, pergunta, o = {}) {
  const T = t - t0, bate = EZ.over(prog(T, 0.15, 0.45)), [tx, ty] = tremor(t, t0 + 0.3, 8, 0.3);
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/>` +
    `<circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.22 + 0.06 * Math.sin(t * 2))}"/>`;
  const r = rng(11 + n);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 12 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.12 + 0.25 * k)}"/>`; }
  const sc = lerp(1.6, 1, bate), op = clamp(prog(T, 0.1, 0.3));
  s += `<g transform="translate(960 270) scale(${r3(sc)})" opacity="${r3(op)}">${medalha(`${n}`, 104)}</g>`;
  s += `<text x="960" y="480" text-anchor="middle" font-family="Gasoek One" font-size="46" letter-spacing="6" fill="#E4B750" opacity="${r3(op)}">${o.rotulo || `ANSWER ${n}`}</text>`;
  const linhas = pergunta.split('|').map((x) => x.trim()), palavras = linhas.map((l) => l.split(' '));
  const total = palavras.flat().length; let k = 0;
  linhas.forEach((l, li) => {
    const y = 620 + li * 104, ws = palavras[li];
    let txt = '';
    ws.forEach((w, wi) => { const a = clamp(prog(T, 0.45 + (k / total) * 0.9, 0.6 + (k / total) * 0.9)); k++; txt += `<tspan opacity="${r3(a)}">${(o.aspas && li === 0 && wi === 0 ? '“' : '') + w + (o.aspas && li === linhas.length - 1 && wi === ws.length - 1 ? '”' : '')} </tspan>`; });
    s += `<text x="960" y="${y}" text-anchor="middle" font-family="Gasoek One" font-size="84" fill="#FFF6E8" stroke="#1E1418" stroke-width="10" paint-order="stroke">${txt}</text>`;
  });
  const z = 1 + 0.04 * prog(T, 0, 3);
  return out(cam(s, 960, 540, z, tx, ty), { vig: 1.3 });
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
// Tela final (a dos curtos desde 2026-11-30; neste longo, pedido do Giovanni em 2026-12-04): o logo do PregaAI uma vez
// só, "Faça seu plano sob medida", o selo oficial da Google Play e o endereço do iPhone, centralizados no 16:9, sem as
// referências e sem o cartão com o ícone. Mesma animação do cartaoPlano() de me-afastei-de-deus/cenas/curto.js.
function telaFinal(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), gp = pop(lt, 1.4, 0.45), ip = E.out(prog(lt, 1.7, 2.1)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // nos curtos recortados (layout foco) o cartão sai em pé: título centrado e os selos um embaixo do outro
  const vert = typeof FOCO !== 'undefined' && FOCO;
  const html = `<div class="end" style="left:0;right:0;width:auto;top:${vert ? 360 : 200}px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:48px;font-size:72px${vert ? ';text-align:center;padding:0 80px' : ''}">Your Bible reading plan, made for you</div>
    <div style="display:flex;${vert ? 'flex-direction:column;gap:22px;margin-top:80px' : 'gap:40px;margin-top:56px'};justify-content:center;align-items:center">
      <img src="assets/app-store-badge-en.svg" style="height:150px;width:auto;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
      <img src="assets/google-play-badge-en.png" style="height:225px;width:auto;margin:-37px;opacity:${f1(clamp(gp) * 100) / 100};transform:scale(${f1(gp * 100) / 100})">
    </div>
    <div class="end-web" style="${up(ip)};margin-top:36px">Search <b>PregaAI</b></div>
  </div>
  <div class="legal" style="left:0;right:0;width:auto;opacity:${lg}">Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.</div>`;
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

// ---------------------------------------------------------------------- 9. hoje
// Quarto de hoje, à noite (frases 6 e 39): parede escura, a janela com chuva escorrendo no vidro, a cama e o criado-mudo
// com o celular apagado. Devolve { fundo, frente }: a pessoa (HOJE) vai entre os dois (a cama inteira está no fundo; a
// frente é só o criado-mudo com o celular, em x 1110 a 1330). A cama ocupa x 260 a 1060, com o colchão em y ~690
// (sentado na cama: sentado({ x: 520 a 900, y: 690, ... }); de pé: fig com os pés em y 960); a janela fica em
// x o.janelaX ± 230, y 150 a 640. o: janelaX (1420), flash (0 a 1, use luzRelampago: a janela acende e a sala clareia),
// celular (true: o celular apagado no criado-mudo), tela (svg na tela do celular, se ele acender).
function quartoHoje(t, o = {}) {
  const jx = o.janelaX ?? 1420, fl = clamp(o.flash || 0), parede = mix('#262B3C', '#6A7290', fl * 0.5);
  let f = rect(-600, -500, 3120, 2100, parede);
  for (let i = 0; i < 18; i++) f += `<line x1="${-500 + i * 170}" y1="-500" x2="${-500 + i * 170}" y2="900" stroke="${shade(parede, 0.88)}" stroke-width="6"/>`;
  // a janela: o céu da noite, a chuva escorrendo, as gotas no vidro, o caixilho
  const idj = 'jdJn' + (UID++), x0 = jx - 230, x1 = jx + 230, y0 = 150, y1 = 640;
  f += `<clipPath id="${idj}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath><g clip-path="url(#${idj})">`;
  f += rect(x0, y0, x1 - x0, y1 - y0, mix('#0E1424', '#C8D6F0', fl * 0.9));
  f += `<path d="M ${x0} 560 L ${x0 + 90} 520 L ${x0 + 150} 540 L ${x0 + 240} 500 L ${x0 + 330} 530 L ${x1} 510 L ${x1} ${y1} L ${x0} ${y1} Z" fill="#070A12"/>`;
  f += chuva(t, { n: 70, ang: 10, len: 40, op: 0.5, cor: '#8FA2C2', seed: 31 });
  const r = rng(53);
  for (let i = 0; i < 16; i++) { const gx = x0 + 20 + r() * 420, sp = 30 + r() * 60, gy = y0 + ((((r() * 490 + t * sp) % 490) + 490) % 490); f += `<path d="M ${f1(gx)} ${f1(gy - 40)} L ${f1(gx)} ${f1(gy)}" stroke="#9FB2D2" stroke-width="3" opacity="0.35"/><ellipse cx="${f1(gx)}" cy="${f1(gy)}" rx="5" ry="7" fill="#B9C8E2" opacity="0.7"/>`; }
  f += `</g><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="#3A3A44" stroke-width="22"/><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" ${stk(6)}/><line x1="${jx}" y1="${y0}" x2="${jx}" y2="${y1}" stroke="#3A3A44" stroke-width="16"/><line x1="${x0}" y1="${(y0 + y1) / 2}" x2="${x1}" y2="${(y0 + y1) / 2}" stroke="#3A3A44" stroke-width="16"/>`;
  f += `<rect x="${x0 - 30}" y="${y1}" width="${x1 - x0 + 60}" height="26" rx="6" fill="#4A4A56" ${stk(5)}/>`;
  if (fl > 0.01) f += `<path d="M ${x0} ${y1 + 26} L ${x1} ${y1 + 26} L ${x1 + 300} 1500 L ${x0 - 500} 1500 Z" fill="#DCE6FF" opacity="${r3(0.18 * fl)}"/>`;
  // o chão e a cama (cabeceira atrás)
  f += rect(-600, 900, 3120, 700, mix('#1C1E28', '#4A5068', fl * 0.4)) + `<line x1="-600" y1="900" x2="2520" y2="900" ${stk(5)}/>`;
  f += `<rect x="220" y="440" width="70" height="480" rx="14" fill="#4A3A30" ${stk(6)}/><rect x="220" y="440" width="880" height="80" rx="20" fill="#5A4636" ${stk(6)}/>`;
  f += `<rect x="270" y="810" width="40" height="110" fill="#4A3A30" ${stk(5)}/><rect x="1030" y="810" width="40" height="110" fill="#4A3A30" ${stk(5)}/><rect x="250" y="750" width="840" height="60" rx="12" fill="#4A3A30" ${stk(6)}/>`;
  f += `<rect x="260" y="660" width="800" height="90" rx="24" fill="#D9D2C4" ${stk(6)}/><path d="M 290 640 Q 280 590 340 586 L 470 586 Q 520 590 510 642 Q 440 668 380 664 Q 310 668 290 640 Z" fill="#ECE6DA" ${stk(5)}/>`;
  f += `<path d="M 560 680 Q 800 668 1066 680 L 1080 790 Q 820 806 570 800 Z" fill="#3E5A7A" ${stk(6)}/><path d="M 700 690 Q 720 740 690 795 M 900 686 Q 930 740 910 798" fill="none" stroke="#2E4660" stroke-width="5" stroke-linecap="round"/>`;
  // a frente: o criado-mudo com o celular
  let fr = '';
  fr += `<rect x="1110" y="720" width="220" height="200" rx="12" fill="#5A4636" ${stk(6)}/><line x1="1130" y1="800" x2="1310" y2="800" ${stk(4)}/><circle cx="1220" cy="770" r="8" fill="#C9A45A"/>`;
  if (o.celular !== false) fr += celular(1220, 712, 0.42, o.tela == null ? `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#0E0E14"/>` : o.tela, 90);
  return { fundo: f, frente: fr };
}
// Celular na mão (ou na mesa). Centro em (x, y), s = 1: ~150 × 300. tela: svg desenhado dentro da tela (coordenadas
// de -64 a 64 em x e de -128 a 128 em y), ou nada (tela acesa vazia). rot em graus (90 = deitado).
function celular(x, y, s, tela = '', rot = 0) {
  const g = `<rect x="-76" y="-148" width="152" height="296" rx="24" fill="#1E1E24" ${stk(6)}/>` +
    `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#F4F1EA"/>` + `<g>${tela}</g>` +
    `<rect x="-20" y="-140" width="40" height="7" rx="3.5" fill="#3A3A44"/>`;
  return G(x, y, s, g, rot);
}
