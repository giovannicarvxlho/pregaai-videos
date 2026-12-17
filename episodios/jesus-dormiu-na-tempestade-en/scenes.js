// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/jesus-dormiu-na-tempestade-en/montar.cjs`.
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


// ====================================================================== bloco 1
// Bloco 1: o gancho (frases 0 a 7; de LIMITES[0] = 0 a LIMITES[1] = at(8)).
// Já no quadro 0: noite, mar bravo, o barco jogado pelas ondas, chuva; a câmera corre até a popa e mostra Jesus
// dormindo com a água espirrando em volta (a coisa estranha, clara antes dos 3 s); a onda enorme e o raio em
// "tempestade mortal". Depois o tempo congela e a lupa acha os outros barcos (Marcos 4:36); o pergaminho de Marcos 4
// esconde quatro selos; cada selo bate no escuro e abre como uma janela redonda para a sua pergunta (os outros barcos,
// o sono no meio do pânico, o grito que acusa, o mar que calou e a pessoa de hoje); por fim os quatro selos em fila,
// na ordem em que Marcos registrou.
const BLOCO_1 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escurece = (op, cor = '#05070C') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const clarao = (op, cor = '#E6EEFF') => escurece(op, cor);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  const DEFS1 = `<defs><filter id="b1Gelo" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0.3"/></filter></defs>`;
  const O = (svg, o = {}) => out(DEFS1 + svg, o);

  // ================================================================ tempos
  const T = {
    raio0: 0.1, perto: 1.2, borrifo: wt(0, "sinking") - 0.05, raio1: wt(0, "middle") - 0.3,
    onda: wt(0, "of") - 0.12, raio2: wt(0, "storm"), cai: wt(0, "deadly") - 0.1,
    para: at(1), gelo: wt(1, "detail") - 0.05, lupa: wt(1, "this") - 0.25, varre: wt(1, "that") - 0.25, acha: wt(1, "almost"),
    perg: at(2), selos: wt(2, "four") - 0.05, pula: wt(2, "usually") - 0.1,
    q1: at(3), s1: wt(3, "First"), a1: wt(3, "why") - 0.1, ra3: wt(3, "boats"),
    q2: at(4), s2: wt(4, "Second"), a2: wt(4, "why") - 0.1, pesc: wt(4, "fishermen") - 0.2, morrer: wt(4, "die") - 0.1,
    q3: at(5), s3: wt(5, "Third"), a3: wt(5, "why") - 0.1, acusa: wt(5, "accused") - 0.1,
    q4: at(6), s4: wt(6, "fourth"), a4: wt(6, "the") - 0.05, calou: wt(6, "quiet"), hoje: wt(6, "changes", -0.2), crise: wt(6, "crisis") - 0.05,
    ordem: at(7), cada: wt(7, "each") - 0.05, exata: wt(7, "order") - 0.1, marcos: wt(7, "Mark") - 0.15, fim: LIMITES[1],
  };

  // ================================================================ peças deste bloco
  // o mar da tempestade (céu e mar); o.Y: horizonte, o.fl: a luz do relâmpago nas nuvens
  const marTempestade = (t, o = {}) => ceuTempestade(t, { y: o.Y ?? 560, flash: o.fl || 0, seed: o.seed || 23, vento: 90 }) +
    marGal(t, { y: o.Y ?? 560, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed || 41 });
  // rosto de medo (boca fechada: quem não fala uma frase citada não mexe a boca)
  const medo = (t, i, o = {}) => ({ blink: piscar(t, i), wide: 0.75, brow: [[-0.7, 0.55], [-0.7, 0.55]], curve: -0.5, mw: 20, ...o });
  // agarrado ao mastro (coordenadas do barco): de pé à esquerda do mastro, as duas mãos nele
  const noMastro = (t, c, i, o = {}) => fig({ x: BARCO.MASTRO[0] - 175, y: BARCO.PISO, s: 1, c, t, lean: 2 * Math.sin(t * 2.3 + i), face: medo(t, i, { look: [-0.6, -0.4] }),
    armL: { to: [-120, -200], hand: 'open' }, armR: { to: [192, -420], hand: 'fist' }, ...o }).tudo;
  // balde de madeira pendurado pela alça de corda na mão (a mão em (0, 0), o balde embaixo); inc gira em volta da mão
  const balde = (x, y, inc = 0, cheio = 1) => G(x, y, 1, `<path d="M -40 34 Q 0 -6 40 34" fill="none" stroke="#5A3A22" stroke-width="7"/><path d="M -46 34 L -36 108 Q 0 118 36 108 L 46 34 Z" fill="#8A5A36" ${stk(5.5)}/>` +
    `<path d="M -42 60 L 42 60 M -39 86 L 39 86" stroke="#5A3A22" stroke-width="6"/><ellipse cx="0" cy="34" rx="46" ry="13" fill="${cheio > 0.3 ? '#5E8EA0' : '#3A2416'}" ${stk(5)}/>`, inc);
  // Pescador tirando água com o balde, de pé no piso (coordenadas do barco): enche lá embaixo, ergue para o lado e
  // despeja para fora; a outra mão firma na borda. fase: o ritmo de cada um; o.flip: despeja para a esquerda.
  // Devolve { fig, agua } (a água voando vai por cima do casco).
  function tiraAgua(t, c, x, i, fase = 0, o = {}) {
    const ph = (((t * (o.ritmo || 0.95) + fase) % 1) + 1) % 1, fx = o.flip ? -1 : 1;
    const hx = kf(ph, [[0, 70], [0.3, 70], [0.58, 185, E.out], [0.82, 185], [1, 70, E.inOut]]);
    const hy = kf(ph, [[0, -170], [0.3, -170], [0.58, -370, E.out], [0.82, -370], [1, -170, E.inOut]]);
    const inc = kf(ph, [[0.55, 0], [0.7, -125, E.out], [0.84, -125], [1, 0]]);
    const lean = fx * kf(ph, [[0, 12], [0.3, 12], [0.6, -5], [0.85, -5], [1, 12]]);
    const F = fig({ x, y: BARCO.PISO, s: 1, c, t, lean, flip: o.flip, face: medo(t, i, { look: [0.7, -0.2], sweat: true }),
      armL: { to: [-150, -175], hand: 'open' }, armR: { to: [hx, hy], hand: 'fist' } });
    const ln = (lean * PI) / 180, lx = fx * hx, px = x + lx * Math.cos(ln) - hy * Math.sin(ln), py = BARCO.PISO + lx * Math.sin(ln) + hy * Math.cos(ln);
    const bal = balde(px, py, lean - fx * inc, ph < 0.68 ? 1 : 0);
    // a água despejada: um jorro em arco para fora, por cima da borda
    let ag = '';
    const q = prog(ph, 0.64, 0.98);
    if (q > 0 && q < 1) {
      for (let k = 0; k < 9; k++) { const u = clamp(q * 1.4 - k * 0.06); if (u <= 0 || u >= 1) continue; const ax = px + fx * (70 + u * 240), ay = py + 20 - 90 * u + 420 * u * u; ag += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="${f1(22 - k * 1.5)}" fill="#BFD8E2" stroke="#3E6A80" stroke-width="4" opacity="${r3(1 - u * 0.6)}"/>`; }
    }
    return { fig: F.tras + F.pes + F.bracoL + F.corpo + F.ombros + F.cabeca + bal + F.bracoR, agua: ag };
  }
  // O selo n bate no meio do quadro escuro em tS (som 'carimbo') e, de tA a tA + 0,45 s, voa para cima de quem olha:
  // o miolo dele vira uma janela redonda que cresce até a tela inteira, mostrando a cena (cena: svg no quadro).
  function seloJanela(t, tS, tA, n, cenaF) {
    const k = E.in(prog(t, tA, tA + 0.45));
    if (k >= 1) return cenaF(t);
    const bate = EZ.over(prog(t, tS - 0.2, tS + 0.1)), [tx, ty] = tremor(t, tS, 12, 0.3), cx = 960 + tx, cy = 470 + ty;
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/>` + brilho(960, 470, 900, 0.24 + 0.05 * Math.sin(t * 2));
    s += ciscos(t, 0, 0, 1920, 1080, 30, 5 + n, '#F6D9A0');
    const sc = lerp(2.4, 1.3, bate), R0 = 92 * sc, R = R0 * Math.pow(1500 / R0, k);
    s += brilho(cx, cy, 260 * sc, 0.5 * (1 - k));
    if (k <= 0) return s + seloN(cx, cy, sc, n, clamp(prog(t, tS - 0.2, tS - 0.08)));
    // abrindo: a medalha cresce (o número some por baixo da janela) e se apaga
    s += OP(1 - k * k, G(cx, cy, R / 92, medalha(String(n), 128)));
    const id = 'b1Jn' + (UID++);
    s += `<clipPath id="${id}"><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}"/></clipPath><g clip-path="url(#${id})">${cam(cenaF(t), 960, 540, lerp(1.25, 1, E.out(k)))}</g>`;
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" fill="none" stroke="${OL}" stroke-width="${f1(14 * (1 - k) + 2)}" opacity="${r3(1 - k)}"/>`;
    return s;
  }
  // a mesa escura de madeira, com a luz quente no meio (fundo do pergaminho)
  function mesa(t) {
    let s = rect(-600, -500, 3120, 2100, '#2E1F16');
    for (let i = 0; i < 12; i++) s += `<path d="M -600 ${i * 160 - 300} C 300 ${i * 160 - 340} 1500 ${i * 160 - 260} 2520 ${i * 160 - 310}" stroke="#23170F" stroke-width="7" fill="none" opacity="0.7"/>`;
    return s + brilho(960, 470, 1100, 0.32 + 0.03 * Math.sin(t * 3)) + ciscos(t, -200, -200, 2300, 1400, 24, 3, '#F6D9A0');
  }

  // ================================================================ 0. Jesus dormia enquanto o barco afundava
  // (a) quadro 0: o barco jogado na tempestade; a câmera corre até a popa: Jesus dormindo, a água espirrando nele
  function scAbre(t) {
    const bl = balanco(t, 1, 0.4), Y = 600, by = 800 + bl.dy;
    const fl = Math.max(luzRelampago(t, T.raio0), 0.7 * luzRelampago(t, T.raio1));
    const B = barcoGal(t, { x: 1010, y: by, s: 0.56, rot: bl.rot, vela: 'batendo', agua: lerp(0.42, 0.62, prog(t, 0, T.onda)), hora: 'tempestade', remos: false, lamparina: 1 });
    const tira = tiraAgua(t, MOLHADO(DISC(1)), 660, 1, 0.45, { ritmo: 1.1 });
    const gente = jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3) + tira.fig;
    let s = marTempestade(t, { Y, fl }) + relampago(t, T.raio0, { x: 1560, y1: Y, seed: 3, flash: 0 });
    s += B.tudo(gente) + B.dentro(tira.agua) + ondaFrente(t, { y: by + 10, bravo: 1, hora: 'tempestade' });
    // a onda que já está batendo na proa no quadro 0, e a que espirra na popa, perto dele (sem cobrir o rosto)
    s += respingo(t, -0.35, ...B.pos(1150, -150), { s: 0.75, dir: 0.3, altura: 420, seed: 2 });
    s += respingo(t, T.borrifo, ...B.pos(-1230, -170), { s: 0.42, dir: -0.45, altura: 380, seed: 5 }) + respingo(t, T.raio1 - 0.1, ...B.pos(300, -200), { s: 0.55, dir: -0.3, seed: 9 });
    s += brilho(...B.pos(-900, -380), 260, 0.6 * fl, 'jzGlowW');
    // câmera: do plano aberto até o rosto dele, acompanhando um pouco o balanço
    const k = E.inOut(prog(t, 0.2, T.perto)), P = B.pos(-860, -360), P0 = [1010 - 0.56 * 860, 800 - 0.56 * 360];
    const alvo = L2([980, 560], L2(P0, P, 0.7), k), z = lerp(1.02, 2.5, k) + 0.12 * prog(t, T.perto, T.onda);
    const sh = tremor(t, T.raio0, 14, 0.4);
    s = V(s, alvo[0], alvo[1], z, sh);
    s += chuva(t, { n: 240, op: 0.55, ang: 18 }) + vento(t, { op: 0.22, n: 6 }) + clarao(0.5 * luzRelampago(t, T.raio0) + 0.25 * luzRelampago(t, T.raio1));
    return O(s, { vig: 1.45 });
  }
  // Uma vaga enorme (o morro de água em que o barco sobe): perfil em sino, mais íngreme na frente, de x -600 a 2520.
  // xc: x da crista; yc: altura da crista; Y: o pé dela (o mar em volta). Devolve { svg, y(x) }.
  function vaga(t, xc, yc, Y, o = {}) {
    const wl = o.wl ?? 560, wr = o.wr ?? 420, P = HORAS.tempestade;
    const y = (x) => { const w = x < xc ? wl : wr, u = (x - xc) / w; return Y - (Y - yc) * Math.exp(-u * u) + 9 * Math.sin(x * 0.02 + t * 3); };
    const pts = []; for (let x = -640; x <= 2560; x += 20) pts.push([x, y(x)]);
    const id = 'b1Vg' + (UID++);
    let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(yc)}" x2="0" y2="${f1(Y + 260)}"><stop offset="0" stop-color="#55686C"/><stop offset="0.5" stop-color="#2A3A40"/><stop offset="1" stop-color="#0C161A"/></linearGradient>`;
    s += `<path d="${M_(pts)} L 2560 1600 L -640 1600 Z" fill="url(#${id})" ${stk(6)}/>`;
    // riscos de espuma que correm pela face da vaga
    for (let k = 1; k <= 4; k++) {
      const off = k * 70 + 20 * Math.sin(t * 2 + k), q = []; for (let x = xc - wl * 1.3; x <= xc + wr * 1.3; x += 30) q.push([x + ((t * 60 * k) % 60), y(x) + off]);
      s += `<path d="${M_(q)}" fill="none" stroke="${P.linha}" stroke-width="${7 - k}" stroke-linecap="round" stroke-dasharray="${60 + k * 30} ${40 + k * 20}" opacity="${r3(0.45 - k * 0.07)}"/>`;
    }
    // a crista branca, com a barra de baixo em gomos, e o borrifo que o vento arranca
    const c1 = [], c2 = [];
    for (let x = xc - wl * 0.7; x <= xc + wr * 0.6; x += 24) { const k = Math.exp(-Math.pow((x - xc) / (wl * 0.5), 2)); c1.push([x, y(x) - 2]); c2.push([x, y(x) + 10 + 34 * k * (0.6 + 0.4 * Math.abs(Math.sin(x * 0.05 + t * 4)))]); }
    s += `<path d="${M_(c1)} ${c2.reverse().map(([x, yy]) => `L ${f1(x)} ${f1(yy)}`).join(' ')} Z" fill="${P.espuma}" ${stk(5, '#5A6A6E')}/>`;
    const r = rng(7);
    for (let i = 0; i < 22; i++) { const q = (((t * 0.9 + r()) % 1) + 1) % 1, x0 = xc - wl * 0.5 + r() * (wl * 0.5 + wr * 0.6); s += `<circle cx="${f1(x0 + q * 300)}" cy="${f1(y(x0) - 20 - q * 120 + q * q * 160)}" r="${f1((6 + r() * 8) * (1 - q * 0.6))}" fill="${P.espuma}" opacity="${r3(1 - q)}"/>`; }
    return { svg: s, y };
  }
  // (b) "de uma tempestade mortal": de baixo, o barco no alto de uma vaga enorme contra o céu, o raio cai atrás; em
  // "mortal" a vaga passa e o barco despenca pela frente dela
  function scOnda(t) {
    const t0 = T.onda, Y = 700, fl = luzRelampago(t, T.raio2);
    const cai = E.in(prog(t, T.cai, T.cai + 0.75)), sobe = E.out(prog(t, t0, T.raio2));
    const xc = lerp(1010, 520, cai), yc = lerp(lerp(500, 430, sobe), 560, cai);
    const V1 = vaga(t, xc, yc, Y + 120, { wl: 620, wr: 430 });
    const bx = 960, yb = V1.y(bx) + 26, inc = (Math.atan2(V1.y(bx + 70) - V1.y(bx - 70), 140) * 180) / PI;
    const bl = balanco(t, 0.6, 2.1);
    const B = barcoGal(t, { x: bx, y: yb + bl.dy * 0.3, s: 0.33, rot: inc * 0.85 + bl.rot * 0.4, vela: 'batendo', agua: 0.62, hora: 'tempestade', remos: false, lamparina: 1 });
    let s = marTempestade(t, { Y, fl, seed: 31 }) + relampago(t, T.raio2, { x: 1350, y0: -250, y1: Y + 30, seed: 11, flash: 0 });
    s += B.tras + B.dentro(jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3)) + B.casco + B.frente + V1.svg;
    s += ondaFrente(t, { y: 900, bravo: 1, hora: 'tempestade', d: 0.9, seed: 91 });
    s += respingo(t, T.cai + 0.5, ...B.pos(900, -40), { s: 0.9, dir: 0.5, altura: 420, seed: 13 });
    const sh = tremor(t, T.raio2, 22, 0.5), z = lerp(1.0, 1.08, prog(t, t0, T.para));
    s = V(s, 960, lerp(520, 560, cai), z, sh) + chuva(t, { n: 260, op: 0.6, ang: 20 }) + vento(t, { op: 0.25, n: 7, seed: 4 }) + clarao(0.55 * fl);
    return O(s, { vig: 1.5 });
  }

  // ================================================================ 1. o detalhe que quase ninguém percebe: o tempo para
  function scCongela(t) {
    const tc = T.gelo, tf = Math.min(t, tc), tr = tc - 0.17, Y = 560, gelo = t >= tc;
    const fl = luzRelampago(tf, tr);
    const bl = balanco(tf, 1, 1.2), by = 780 + bl.dy;
    const B = barcoGal(tf, { x: 560, y: by, s: 0.42, rot: bl.rot, vela: 'batendo', agua: 0.6, hora: 'tempestade', remos: false, lamparina: 1 });
    let s = marTempestade(tf, { Y, fl, seed: 23 }) + relampago(tf, tr, { x: 1560, y1: Y + 20, seed: 21, flash: 0 });
    // os outros barcos, à direita, com as lamparinas acesas
    const outros = [[1280, 588, 0.32, 0.2], [1880, 592, 0.3, 2.7], [1480, 625, 0.5, 1.4], [1740, 668, 0.64, 3.3]];
    outros.forEach(([x, y, k, ph]) => { s += barquinho(x, y, k, tf + ph, { bravo: 1, vela: 'batendo', cor: '#141A20', aro: mix('#5A6A74', '#E6EEFF', fl) }); });
    s += B.tudo(jesusNaPopa(tf) + noMastro(tf, MOLHADO(DISC(3)), 3)) + ondaFrente(tf, { y: by + 10, bravo: 1, hora: 'tempestade' });
    s += chuva(tf, { n: 220, op: 0.55, ang: 18, parada: prog(t, tc, tc + 0.15) });
    // câmera: parada no congelamento; depois que a lupa acha os barcos, empurra para eles
    const ir = E.inOut(prog(t, T.acha - 0.1, T.perg)), z = lerp(1, 1.18, ir), cx = lerp(960, 1250, ir);
    const cor = V(s, cx, 540, z, tremor(t, tr, 10, 0.3));
    let cena = gelo ? `<g filter="url(#b1Gelo)">${cor}</g>` : cor;
    // a lupa: aparece no barco deles e corre até os outros barcos; dentro dela, a cena aumentada
    const ap = E.out(prog(t, T.lupa, T.lupa + 0.3)), vai = E.inOut(prog(t, T.varre, T.acha));
    const sx = (x) => 960 + (x - cx) * z, sy = (y) => 540 + (y - 540) * z;
    const [wx, wy] = L2(B.pos(-120, -330), [1610, 600], vai), lx = sx(wx), ly = sy(wy);
    const lr = lerp(230, 280, vai) * z * lerp(0.6, 1, ap) * (1 + 0.025 * Math.sin(t * 6) * prog(t, T.acha, T.acha + 0.2));
    let lente = '';
    if (ap > 0) {
      const id = 'b1Lt' + (UID++);
      lente = lupa(lx, ly, lr, ap, { aro: false, escuro: 0.62 }) + OP(ap, `<clipPath id="${id}"><circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(lr)}"/></clipPath><g clip-path="url(#${id})">${cam(cor, lx, ly, 1.55)}</g>`) + lupa(lx, ly, lr, ap, { escuro: 0 });
    }
    cena += lente + clarao(0.5 * luzRelampago(t, tr) + 0.6 * (1 - prog(t, tc, tc + 0.12)) * (gelo ? 1 : 0), '#F4F8FF');
    return O(cena, { vig: 1.5 });
  }

  // ================================================================ 2. o pergaminho de Marcos 4 e os quatro selos escondidos
  function scPergaminho(t) {
    const t0 = T.perg, ab = prog(t, t0 + 0.05, t0 + 0.75), sel = clamp((t - T.selos) / 0.3, 0, 4);
    // "costuma pular na leitura": o marca-texto corre umas linhas e salta outras
    const pul = [2, 5, 9, 16, 20, 25], q = (t - T.pula) / 0.24, li = Math.floor(q);
    const dest = q >= 0 && li < pul.length ? pul[li] : null, dp = q - li;
    let s = mesa(t) + pergaminhoMarcos(t, { y: 450, aberto: ab, selos: sel, destaque: dest, destaqueP: E.out(clamp(dp * 1.6)), seloS: 0.55 });
    // câmera: chega de perto, abre; no fim empurra para o 1º selo (a próxima cena começa nele)
    const [x1, y1] = [960 - 330, 450 + 292];
    const fe = E.in(prog(t, fim(2) - 0.05, T.q1)), z = lerp(1.18, 1.0, E.out(prog(t, t0, t0 + 1.2))) + 0.03 * prog(t, t0, fim(2)) + 1.6 * fe;
    return O(V(s, lerp(960, x1, fe), lerp(480, y1, fe), z), { vig: 1.4 });
  }

  // ================================================================ 3. 1º selo: por que outros barcos entraram naquele mar?
  function janelaBarcos(t) {
    const Y = 520, fl = luzRelampago(t, T.ra3);
    let s = marTempestade(t, { Y, fl, bravo: 0.85, seed: 7, ox: (t - T.q1) * 40 });
    const frota = [[1520, 560, 0.3, 0.3], [1150, 575, 0.36, 1.1], [1790, 600, 0.5, 2.2], [1320, 655, 0.62, 2.9], [880, 565, 0.26, 3.7], [1700, 548, 0.2, 4.4]];
    frota.forEach(([x, y, k, ph]) => { s += barquinho(x, y, k, t + ph, { bravo: 0.9, vela: 'batendo', cor: '#141A20', aro: mix('#5A6A74', '#E6EEFF', fl) }); });
    const bl = balanco(t, 0.9, 0.7), by = 820 + bl.dy;
    const B = barcoGal(t, { x: 470, y: by, s: 0.36, rot: bl.rot, vela: 'batendo', agua: 0.4, hora: 'tempestade', remos: false, lamparina: 1 });
    s += B.tudo(jesusNaPopa(t)) + ondaFrente(t, { y: by + 10, bravo: 0.9, hora: 'tempestade', d: 0.85 });
    const p = E.inOut(prog(t, T.a1, T.q2));
    return V(s, lerp(860, 1150, p), 560, lerp(1.08, 1.0, p), tremor(t, T.ra3, 8, 0.3)) + chuva(t, { n: 200, op: 0.5, ang: 16 }) + clarao(0.4 * fl);
  }
  const scBarcos = (t) => O(seloJanela(t, T.s1, T.a1, 1, janelaBarcos), { vig: 1.45 });

  // ================================================================ 4. 2º selo: Jesus dormindo na popa; os pescadores tirando água
  function janelaSono(t) {
    const Y = 470, fl = luzRelampago(t, T.morrer + 0.1);
    const bl = balanco(t, 0.8, 1.6), by = 900 + bl.dy * 0.6;
    const B = barcoGal(t, { x: 1150, y: by, s: 0.8, rot: bl.rot * 0.55, vela: 'batendo', agua: lerp(0.5, 0.66, prog(t, T.q2, T.q3)), hora: 'tempestade', remos: false, lamparina: 1 });
    const pes = [tiraAgua(t, MOLHADO(DISC(1)), 250, 1, 0.1), tiraAgua(t, MOLHADO(DISC(6)), 600, 6, 0.55), tiraAgua(t, MOLHADO(DISC(4)), 950, 4, 0.8, { ritmo: 1.1 })];
    const gente = jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3) + pes.map((p) => p.fig).join('');
    let s = marTempestade(t, { Y, fl, seed: 17 }) + B.tudo(gente) + B.dentro(pes.map((p) => p.agua).join('')) + ondaFrente(t, { y: by + 20, bravo: 0.9, hora: 'tempestade', d: 0.85 });
    s += respingo(t, T.morrer, ...B.pos(820, -220), { s: 1.0, dir: -0.3, altura: 460, seed: 3 }) + respingo(t, T.pesc + 1.0, ...B.pos(-1150, -200), { s: 0.8, dir: 0.4, seed: 8 });
    s += brilho(...B.pos(-900, -380), 300, 0.5 * fl, 'jzGlowW');
    // câmera: em Jesus (empurra devagar); em "pescadores" corre para os que tiram água; em "morrer", abre os dois
    const J = B.pos(-760, -400), P = B.pos(560, -400);
    const vai = E.inOut(prog(t, T.pesc, T.pesc + 0.45)), abre = E.inOut(prog(t, T.morrer - 0.5, T.morrer + 0.3));
    const alvo = L2(L2([J[0] + 60, J[1] + 40], [P[0], P[1] + 60], vai), [1000, 560], abre);
    const z = lerp(lerp(1.5, 1.62, prog(t, T.a2, T.pesc)), 1.35, vai) * (1 - abre) + 1.0 * abre;
    return V(s, alvo[0], alvo[1], z, tremor(t, T.morrer, 14, 0.4)) + chuva(t, { n: 200, op: 0.5, ang: 18 }) + vento(t, { op: 0.2, n: 6 }) + clarao(0.45 * fl);
  }
  const scSono = (t) => O(seloJanela(t, T.s2, T.a2, 2, janelaSono), { vig: 1.45 });

  // ================================================================ 5. 3º selo: em vez de pedir socorro, sacodem Jesus e acusam
  function janelaAcusa(t) {
    const Y = 520, fl = luzRelampago(t, T.acusa + 0.05);
    const bl = balanco(t, 0.8, 1), by = 1010 + bl.dy * 0.4;
    const B = barcoGal(t, { x: 1500, y: by, s: 1.0, rot: bl.rot * 0.4, vela: 'batendo', agua: 0.5, hora: 'tempestade', lamparina: 1, remos: false });
    const [px0, py] = BARCO.POPA, px = px0 + 40, [ox, oy] = BARCO.OMBRO;
    const ac = E.out(prog(t, T.acusa, T.acusa + 0.3)), sac = 1 - ac;
    // sacudindo: as duas mãos no ombro dele; em "acusaram": recua e aponta com a mão esquerda (do lado da popa)
    const mao = (k) => [ox - px + k, oy - py + k * 0.4];
    const d = fig({ x: px, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: lerp(-9, -2, ac) + sac * 3 * Math.sin(t * 26),
      face: { blink: piscar(t, 7), wide: lerp(0.8, 0.45, ac), look: [-0.8, 0.25], brow: ac > 0.5 ? [[0.8, 0.1], [0.8, 0.1]] : [[-0.7, 0.5], [-0.7, 0.5]], curve: -0.55, mw: 22 },
      armL: { to: ac > 0.5 ? [-200, -330] : mao(0), hand: ac > 0.5 ? 'point' : 'open' },
      armR: { to: L2(mao(90), [110, -150], ac), hand: ac > 0.5 ? 'fist' : 'open', front: ac < 0.5 } }).tudo;
    const atras = noMastro(t, MOLHADO(DISC(2)), 2, { face: medo(t, 2, { look: [-0.9, 0] }) });
    let s = marTempestade(t, { Y, fl, seed: 29 }) + B.tudo(jesusNaPopa(t, null, { sacode: sac }) + atras + d) + ondaFrente(t, { y: by + 30, bravo: 0.9, hora: 'tempestade', d: 0.95 });
    s += brilho(...B.pos(-880, -380), 260, 0.4 * fl, 'jzGlowW');
    // em "acusaram": a câmera dá um soco para o dedo apontado
    const z = lerp(1.08, 1.12, prog(t, T.a3, T.acusa)) + 0.22 * E.out(prog(t, T.acusa, T.acusa + 0.25));
    const alvo = L2([760, 560], [700, 520], E.out(prog(t, T.acusa, T.acusa + 0.25)));
    return V(s, alvo[0], alvo[1], z, tremor(t, T.acusa, 10, 0.3)) + chuva(t, { n: 170, op: 0.45 }) + clarao(0.35 * fl);
  }
  const scAcusa = (t) => O(seloJanela(t, T.s3, T.a3, 3, janelaAcusa), { vig: 1.4 });

  // ================================================================ 6. 4º selo: o mar calou; Jesus de pé faz a pergunta
  function janelaCalma(t) {
    const Y = 600, B = barcoGal(t, { x: 900, y: 790, s: 0.5, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.25 });
    const sentado = (i, x, lk) => fig({ x, y: BARCO.PISO + 120, s: 1, c: MOLHADO(DISC(i)), t, face: { blink: piscar(t, i), look: lk, wide: 0.3, brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.2 } }).tudo;
    const gente = sentado(1, 80, [-0.8, -0.3]) + sentado(5, 380, [-0.9, -0.3]) + sentado(2, 700, [-0.9, -0.25]) +
      fig({ x: -380, y: BARCO.PISO, s: 1, c: MOLHADO(JESUS), t, face: { blink: piscar(t, 11), look: [0.8, 0.1], curve: 0.1 }, armR: { to: [170, -300], hand: 'open' } }).tudo;
    let s = ceu('noite', t, { luaX: 1560, luaY: 190 }) + montanhas(t, { y: Y, hora: 'noite', alto: 0.6 }) + marGal(t, { y: Y, bravo: 0, hora: 'noite', reflexo: 1560, estrelas: 30 });
    s += B.tudo(gente) + ondaFrente(t, { y: 790, bravo: 0, hora: 'noite' });
    const p = E.inOut(prog(t, T.a4, T.hoje));
    return V(s, lerp(800, 900, p), lerp(610, 580, p), lerp(1.75, 1.35, p));
  }
  const scCalma = (t) => O(seloJanela(t, T.s4, T.a4, 4, janelaCalma), { vig: 1.3 });
  // (b) "qualquer crise até hoje": a pessoa de hoje no quarto, a chuva na janela, o relâmpago em "crise"
  function scHoje(t) {
    const t0 = T.hoje, fl = luzRelampago(t, T.crise), Q = quartoHoje(t, { flash: fl });
    const olha = E.inOut(prog(t, T.crise + 0.1, T.crise + 0.5));
    const p = sentado({ x: 700, y: 690, s: 0.9, c: HOJE, t, face: { blink: piscar(t, 3), look: L2([0.1, 0.5], [0.9, -0.5], olha), brow: [[-0.5, 0.4], [-0.5, 0.4]], curve: -0.3, lid: 0.2 * (1 - olha), wide: 0.3 * olha },
      armL: { to: [-60, -170] }, armR: { to: [70, -170] } });
    const s = Q.fundo + p.tudo + Q.frente;
    return O(V(s, lerp(860, 900, prog(t, t0, T.ordem)), 520, lerp(1.05, 1.15, prog(t, t0, T.ordem)), tremor(t, T.crise, 6, 0.3)), { vig: 1.4 });
  }

  // ================================================================ 7. os quatro selos em fila, na ordem em que Marcos registrou
  function scOrdem(t) {
    const t0 = T.ordem, PY = 460, POS = (i) => [960 - 375 + i * 250, PY + 40], SS = 0.72;
    // o marca-texto corre uma linha em "Marcos registrou"
    let s = mesa(t) + pergaminhoMarcos(t, { y: PY, destaque: 3, destaqueP: E.inOut(prog(t, T.marcos, T.marcos + 1.1)) });
    // o fio dourado que liga 1, 2, 3, 4 em "na ordem exata" (por trás dos selos)
    const fio = E.inOut(prog(t, T.exata, T.exata + 0.9)), [xa, ya] = POS(0), xb = POS(3)[0];
    if (fio > 0) s += `<path d="M ${xa} ${ya} L ${f1(lerp(xa, xb, fio))} ${ya}" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><path d="M ${xa} ${ya} L ${f1(lerp(xa, xb, fio))} ${ya}" stroke="#E8B84A" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 26"/>`;
    // os quatro selos: um lugar vazio cada; batem um a um em "cada uma dessas quatro"; pulsam na ordem quando o fio passa
    for (let i = 0; i < 4; i++) {
      const [x, y] = POS(i), ta = T.cada + i * 0.37, p = prog(t, ta - 0.12, ta + 0.18), k = EZ.over(p);
      const pu = Math.sin(PI * prog(t, T.exata + i * 0.27, T.exata + i * 0.27 + 0.4));
      if (p < 0.6) s += `<circle cx="${x}" cy="${y}" r="${f1(118 * SS)}" fill="#C9A874" fill-opacity="0.25" stroke="#8A6A42" stroke-width="5" stroke-dasharray="14 12"/>`;
      if (p > 0) s += brilho(x, y, 170 * SS * (1 + pu) * k, 0.5 * (1 - p) + 0.7 * pu) + seloN(x, y, SS * lerp(1.6, 1, k) * (1 + 0.22 * pu), i + 1, clamp(p * 3));
    }
    const z = lerp(1.3, 1.0, E.inOut(prog(t, t0, T.cada + 0.6))) + 0.05 * prog(t, T.exata, T.fim);
    return O(V(s, 960, lerp(500, 470, prog(t, t0, T.fim)), z), { vig: 1.4 });
  }


  // Texto do gancho no 1º quadro, no padrão do longo de Pilatos (Giovanni, 2026-12-08: "quero que mude o gancho dessa
  // história do barco tempestade, para colocar o texto"): pergunta de "por que" sobre o contraste, branca em cima e a
  // linha principal em dourado, inclinada, sobre um degradê escuro no alto; fica até o fim da 1ª frase e sobe ao sair.
  // Soma à fala ("Jesus dormiu enquanto o barco afundava...") sem repeti-la.
  const GANCHO_TXT = 'WHY DID JESUS SLEEP|IN THE STORM?';
  function ganchoTxt(t) {
    const sai = prog(t, fim(0) + 0.05, fim(0) + 0.35), op = 1 - sai;
    if (op <= 0) return '';
    const [l1, l2] = GANCHO_TXT.split('|'), tT = wt(0, "storm");
    const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, tT - 0.05, tT + 0.3)));
    const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt) =>
      `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt}</text>` +
      `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt}</text>` +
      `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt}</text>`;
    return `<defs><linearGradient id="jdOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
      `<linearGradient id="jdTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
      `<rect width="${W}" height="430" fill="url(#jdTopo)" opacity="${r3(op)}"/>` +
      `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
      `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 86, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#jdOuro)', l2)}</g></g>`;
  }
  // as cenas que estão na tela durante a 1ª frase ganham o texto por cima
  const comGancho = (c) => (c.a < fim(0) + 0.35 ? { ...c, f: (t) => { const r = c.f(t); return { ...r, svg: r.svg + ganchoTxt(t) }; } } : c);

  // ================================================================ linha do tempo
  const cenas = [
    { a: LIMITES[0], b: T.onda, f: scAbre, ref: null, cut: true },
    { a: T.onda, b: T.para, f: scOnda, ref: null, cut: true },
    { a: T.para, b: T.perg, f: scCongela, ref: null, cut: true },
    { a: T.perg, b: T.q1, f: scPergaminho, ref: null, cut: true },
    { a: T.q1, b: T.q2, f: scBarcos, ref: null, cut: true },
    { a: T.q2, b: T.q3, f: scSono, ref: null, cut: true },
    { a: T.q3, b: T.q4, f: scAcusa, ref: null, cut: true },
    { a: T.q4, b: T.hoje, f: scCalma, ref: null, cut: true },
    { a: T.hoje, b: T.ordem, f: scHoje, ref: null, cut: true },
    { a: T.ordem, b: T.fim, f: scOrdem, ref: null, cut: true },
  ].map(comGancho);
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [0, 'abertura', 0.6], [T.raio0, 'trovao', 0.8], [0, 'chuva', 0.5, T.gelo], [0, 'vento_a', 0.45, T.gelo],
    [T.borrifo, 'agua', 0.55], [T.raio2, 'trovao', 0.9], [T.cai + 0.45, 'agua', 0.6], [T.cai + 0.3, 'whoosh2', 0.35],
    [T.gelo - 1.35, 'sugada', 0.5], [T.varre, 'whoosh2', 0.4],
    [T.perg + 0.05, 'pergaminho', 0.55], [T.selos, 'carimbo', 0.45], [T.selos + 0.3, 'carimbo', 0.4], [T.selos + 0.6, 'carimbo', 0.4], [T.selos + 0.9, 'carimbo', 0.45], [T.pula, 'whoosh2', 0.2],
    [T.s1, 'carimbo', 0.55], [T.a1, 'whoosh2', 0.4], [T.a1 + 0.3, 'chuva', 0.4, T.q2 - T.a1 - 0.3], [T.a1 + 0.3, 'vento_a', 0.35, T.q2 - T.a1 - 0.3], [T.ra3, 'trovao', 0.6],
    [T.s2, 'carimbo', 0.55], [T.a2, 'whoosh2', 0.4], [T.a2 + 0.3, 'chuva', 0.4, T.q3 - T.a2 - 0.3], [T.a2 + 0.3, 'vento_a', 0.35, T.q3 - T.a2 - 0.3],
    [T.pesc, 'whoosh2', 0.35], [T.pesc + 0.6, 'agua', 0.35], [T.pesc + 1.6, 'agua', 0.3], [T.morrer, 'agua', 0.6], [T.morrer + 0.1, 'trovao', 0.7],
    [T.s3, 'carimbo', 0.55], [T.a3, 'whoosh2', 0.4], [T.a3 + 0.3, 'chuva', 0.35, T.q4 - T.a3 - 0.3], [T.a3 + 0.3, 'agarra', 0.5], [T.a3 + 1.0, 'pano', 0.35],
    [T.acusa, 'whoosh2', 0.4], [T.acusa + 0.05, 'trovao', 0.45],
    [T.s4, 'carimbo', 0.55], [T.a4, 'whoosh2', 0.35], [T.a4 + 0.3, 'ceu_abre', 0.3],
    [T.hoje, 'chuva', 0.4, T.ordem - T.hoje], [T.crise, 'trovao', 0.5],
    [T.ordem, 'pergaminho', 0.35], [T.cada, 'carimbo', 0.4], [T.cada + 0.37, 'carimbo', 0.4], [T.cada + 0.74, 'carimbo', 0.4], [T.cada + 1.11, 'carimbo', 0.45],
    [T.exata, 'tinido_a', 0.3], [T.marcos, 'escrita', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 2
// Bloco 2: a 1ª resposta, "Por que outros barcos?" (frases 8 a 19; de LIMITES[1] = at(8) a LIMITES[2] = at(20)).
// O cartão do capítulo; a praia num dia inteiro de pregação, Jesus sentado no barco ensinando a multidão (Marcos 4:1),
// com o sol atravessando o céu; o anoitecer, Jesus se vira para os discípulos e se levanta; "Vamos atravessar para o
// outro lado" (ele fala e aponta da proa); o barco deixa a multidão acenando na praia e sai remando com Jesus; a lupa
// acha o detalhe no pergaminho (Marcos 4:36); os outros barcos com as lamparinas, no fim da tarde; duas lamparinas
// acendem (as duas coisas); a tempestade pega todos os barcos; outro barco luta no mesmo vento, ao lado do nosso; a
// memória da ordem (a obediência: eles pegam os remos); o mapa com a rota até o outro lado.
// A geografia é a mesma em todas as cenas: a praia e o sol se pondo à esquerda (oeste), o outro lado à direita.
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escurece = (op, cor = '#05070C') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})" opacity="${r3(Math.min(1, op))}"/>` : '');
  // espelha na horizontal em volta de x com a largura k (1 normal, 0 de perfil): o boneco virando
  const giraX = (x, k, inner) => `<g transform="translate(${f1(x)} 0) scale(${r3(Math.max(0.04, k))} 1) translate(${f1(-x)} 0)">${inner}</g>`;

  // ================================================================ tempos
  const T = {
    cap: LIMITES[1],
    dia: at(9),
    anoit: at(10), olhou: wt(10, "looked") - 0.15, deu: wt(10, "gave") - 0.1,
    vamos: at(11), atrav: wt(11, "cross"),
    deixa: at(12), levaram: wt(12, "took") - 0.15, jeito: wt(12, "already") - 0.1,
    marcos: at(13), detalhe: wt(13, "detail") - 0.1, quase: wt(13, "almost") - 0.05, nota: wt(13, "notices"),
    outros: at(14), barcos: wt(14, "boats"),
    duas: at(15), l1: wt(15, "two") - 0.05, l2: wt(15, "things") + 0.12,
    prim: at(16), temp: wt(16, "storm"), nao: wt(16, "didn't"), discip: wt(16, "disciples"),
    out17: at(17), mesmo: wt(17, "same"), lugar: wt(17, "place") - 0.1,
    seg18: at(18), acid: wt(18, "accident"), obed: wt(18, "obedience") - 0.1,
    mapa: at(19), estavam: wt(19, "were"), mar: wt(19, "sea"), lado: wt(19, "other") - 0.05, fim: LIMITES[2],
  };

  // ================================================================ peças deste bloco
  const hsB = (u) => 200 + 70 * Math.pow(Math.abs(u) / BARCO.L, 3); // a altura da borda do barco em u
  const REMO = 60; // ângulo de descanso dos remos (mais deitado: os cabos ficam na altura do peito de quem rema)
  // o cabo do remo u (o mesmo cálculo do barcoGal), em coordenadas do barco
  function cabo(u, fz, remada) {
    const a = ((REMO + 16 * Math.sin(remada + fz)) * PI) / 180, py = -hsB(u) + 4;
    return [u + Math.sin(a) * 170, py - Math.cos(a) * 170];
  }
  // Remador sentado no banco atrás do remo u (fz: a fase do remo no barcoGal, 0 para u = -150 e 1.3 para u = 480), de
  // frente para a popa (à esquerda), com as duas mãos no cabo, na frente do peito; o corpo vai e volta com a remada.
  // Senta um pouco mais alto que os outros (y PISO + 60): o banco do remador, e o peito fica acima da borda.
  function remador(t, c, u, fz, remada, i, o = {}) {
    const x = u + (o.dx ?? 150), y = BARCO.PISO + 60, [hx, hy] = cabo(u, fz, remada);
    const lean = -7 * Math.cos(remada + fz), ln = (lean * PI) / 180;
    const loc = (dx, dy) => [dx * Math.cos(ln) + dy * Math.sin(ln), -dx * Math.sin(ln) + dy * Math.cos(ln)];
    return fig({ x, y, s: 1, c, t, lean, face: { blink: piscar(t, i), look: [-0.7, 0.05], ...(o.face || {}) },
      armL: { to: loc(hx - x - 24, hy - y + 4), hand: 'fist' }, armR: { to: loc(hx - x + 24, hy - y), hand: 'fist' } }).tudo;
  }
  // rosto de medo (boca fechada: só quem fala uma frase citada mexe a boca)
  const medo = (t, i, o = {}) => ({ blink: piscar(t, i), wide: 0.75, brow: [[-0.7, 0.55], [-0.7, 0.55]], curve: -0.5, mw: 20, ...o });
  // agarrado ao mastro (coordenadas do barco): de pé à esquerda do mastro, as duas mãos nele
  const noMastro = (t, c, i, o = {}) => fig({ x: BARCO.MASTRO[0] - 175, y: BARCO.PISO, s: 1, c, t, lean: 2 * Math.sin(t * 2.3 + i), face: medo(t, i, { look: [-0.6, -0.4] }),
    armL: { to: [-120, -200], hand: 'open' }, armR: { to: [192, -420], hand: 'fist' }, ...o }).tudo;
  // balde de madeira pendurado pela alça na mão (a mão em (0, 0)); inc gira em volta da mão
  const balde = (x, y, inc = 0, cheio = 1) => G(x, y, 1, `<path d="M -40 34 Q 0 -6 40 34" fill="none" stroke="#5A3A22" stroke-width="7"/><path d="M -46 34 L -36 108 Q 0 118 36 108 L 46 34 Z" fill="#8A5A36" ${stk(5.5)}/>` +
    `<path d="M -42 60 L 42 60 M -39 86 L 39 86" stroke="#5A3A22" stroke-width="6"/><ellipse cx="0" cy="34" rx="46" ry="13" fill="${cheio > 0.3 ? '#5E8EA0' : '#3A2416'}" ${stk(5)}/>`, inc);
  // pescador tirando água com o balde (o mesmo do bloco 1): enche embaixo, ergue para o lado e despeja para fora
  function tiraAgua(t, c, x, i, fase = 0, o = {}) {
    const ph = (((t * (o.ritmo || 0.95) + fase) % 1) + 1) % 1, fx = o.flip ? -1 : 1;
    const hx = kf(ph, [[0, 70], [0.3, 70], [0.58, 185, E.out], [0.82, 185], [1, 70, E.inOut]]);
    const hy = kf(ph, [[0, -170], [0.3, -170], [0.58, -370, E.out], [0.82, -370], [1, -170, E.inOut]]);
    const inc = kf(ph, [[0.55, 0], [0.7, -125, E.out], [0.84, -125], [1, 0]]);
    const lean = fx * kf(ph, [[0, 12], [0.3, 12], [0.6, -5], [0.85, -5], [1, 12]]);
    const F = fig({ x, y: BARCO.PISO, s: 1, c, t, lean, flip: o.flip, face: medo(t, i, { look: [0.7, -0.2], sweat: true }),
      armL: { to: [-150, -175], hand: 'open' }, armR: { to: [hx, hy], hand: 'fist' } });
    const ln = (lean * PI) / 180, lx = fx * hx, px = x + lx * Math.cos(ln) - hy * Math.sin(ln), py = BARCO.PISO + lx * Math.sin(ln) + hy * Math.cos(ln);
    const bal = balde(px, py, lean - fx * inc, ph < 0.68 ? 1 : 0);
    let ag = '';
    const q = prog(ph, 0.64, 0.98);
    if (q > 0 && q < 1) {
      for (let k = 0; k < 9; k++) { const u = clamp(q * 1.4 - k * 0.06); if (u <= 0 || u >= 1) continue; const ax = px + fx * (70 + u * 240), ay = py + 20 - 90 * u + 420 * u * u; ag += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="${f1(22 - k * 1.5)}" fill="#BFD8E2" stroke="#3E6A80" stroke-width="4" opacity="${r3(1 - u * 0.6)}"/>`; }
    }
    return { fig: F.tras + F.pes + F.bracoL + F.corpo + F.ombros + F.cabeca + bal + F.bracoR, agua: ag };
  }
  // Jesus sentado no barco ensinando (Marcos 4:1), virado para a praia (à esquerda): a mão aberta vai e volta devagar.
  // Boca fechada: a narração conta, ele não fala uma frase citada aqui.
  const jesusEnsina = (t, x) => fig({ x, y: BARCO.PISO + 120, s: 1, c: JESUS, t, flip: true,
    face: { blink: piscar(t, 40), look: [-0.8, 0.05], curve: 0.35, brow: [[-0.15, 0.3], [-0.15, 0.3]] },
    armR: { to: [235 + 20 * Math.sin(t * 2.1), -300 + 30 * Math.sin(t * 1.6 + 1)], hand: 'open' } }).tudo;
  // mesa de madeira escura (o pergaminho e as lamparinas ficam nela)
  function mesa(t, luz = 0.32) {
    let s = rect(-600, -500, 3120, 2100, '#2E1F16');
    for (let i = 0; i < 12; i++) s += `<path d="M -600 ${i * 160 - 300} C 300 ${i * 160 - 340} 1500 ${i * 160 - 260} 2520 ${i * 160 - 310}" stroke="#23170F" stroke-width="7" fill="none" opacity="0.7"/>`;
    return s + brilho(960, 470, 1100, luz + 0.03 * Math.sin(t * 3)) + ciscos(t, -200, -200, 2300, 1400, 24, 3, '#F6D9A0');
  }
  // o sol (disco e brilho) em (x, y)
  const sol = (x, y, cor = '#FFF8DC', r = 62, op = 0.6) => brilho(x, y, r * 5, op, 'jzGlowW') + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${cor}"/>`;
  // o mar da tempestade (céu e mar), como no bloco 1
  const marTempestade = (t, o = {}) => ceuTempestade(t, { y: o.Y ?? 560, flash: o.fl || 0, seed: o.seed || 23, vento: 90 }) +
    marGal(t, { y: o.Y ?? 560, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed || 41 });

  // ================================================================ 8. o cartão do capítulo
  const scCap = (t) => capitulo(t, T.cap, 1, 'Why the other | boats?');

  // ================================================================ 9. um dia inteiro de pregação (Marcos 4:1)
  // A praia à esquerda com a multidão; Jesus sentado no barco, perto da margem, ensinando. O dia passa: o sol atravessa
  // o céu do lago (leste) para o lado da praia (oeste), as nuvens correm e a luz esquenta.
  const BX = 1500, BS = 0.62, PRAIA = { lado: 'esq', yh: 540, topo: 640, base: 1000 };
  const POVO_PRAIA = { x0: -120, x1: 700, y0: 630, y1: 880, fileiras: 3, n: 7, s0: 0.32, s1: 0.58, c: POVO, olhar: 1, seed: 12 };
  function scDia(t) {
    const k = prog(t, T.dia, T.anoit), ke = E.inOut(k), u = lerp(0.12, 0.8, k);
    const sx = lerp(1780, 140, u), sy = 600 - 520 * Math.sin(PI * u);
    const kc = E.in(k);
    let s = ceu('dia', t * 7) + OP(kc * 0.95, ceu('tarde', t, { sol: false })) + sol(sx, sy, mix('#FFF8DC', '#FFE6A8', ke));
    s += montanhas(t, { y: 540 }) + OP(ke, montanhas(t, { y: 540, hora: 'tarde' }));
    s += marGal(t, { y: 540, bravo: 0.08, reflexo: sx }) + OP(ke, marGal(t, { y: 540, bravo: 0.08, hora: 'tarde', reflexo: sx }));
    const B = barcoGal(t, { x: BX, y: 840, s: BS, rot: balanco(t, 0.05).rot, vela: 'enrolada', remos: false, luz: lerp(1, 0.93, ke) });
    const gente = jesusEnsina(t, -420) +
      fig({ x: 200, y: BARCO.PISO + 120, s: 1, c: DISC(1), t, face: { blink: piscar(t, 1), look: [-0.8, 0] } }).tudo +
      fig({ x: 480, y: BARCO.PISO + 120, s: 1, c: DISC(2), t, face: { blink: piscar(t, 2), look: [-0.8, 0.1] } }).tudo;
    s += B.tudo(gente) + ondaFrente(t, { y: 850, bravo: 0.08, d: 0.6 });
    s += praia(t, PRAIA) + OP(ke, praia(t, { ...PRAIA, hora: 'tarde' }));
    s += multidao(t, POVO_PRAIA);
    s += tinta('#F2B07A', 0.16 * ke);
    return out(V(s, lerp(940, 1010, ke), 540, lerp(1.0, 1.08, ke)));
  }

  // ================================================================ 10. ao anoitecer, Jesus olhou para os discípulos
  // O mesmo lugar no pôr do sol (o sol desce atrás dos morros da praia). A câmera entra no barco; em "olhou" Jesus vira
  // da multidão para os discípulos; em "deu uma ordem" ele se levanta.
  function scAnoitece(t) {
    const k = prog(t, T.anoit, T.vamos), ch = E.inOut(prog(t, T.anoit + 0.15, T.olhou + 0.05));
    let s = ceu('sangue', t, { solX: 330, solY: lerp(380, 450, k) }) + montanhas(t, { y: 540, hora: 'tarde' });
    s += marGal(t, { y: 540, bravo: 0.08, hora: 'tarde', reflexo: 330 });
    const B = barcoGal(t, { x: BX, y: 840, s: BS, rot: balanco(t, 0.05).rot, vela: 'enrolada', remos: false, hora: 'tarde', luz: 0.86 });
    // Jesus: vira (espelha passando pelo perfil) e depois se levanta
    const gi = prog(t, T.olhou, T.olhou + 0.3), up = E.out(prog(t, T.deu - 0.15, T.deu + 0.3)), jx = -420;
    const J = fig({ x: jx, y: lerp(BARCO.PISO + 120, BARCO.PISO, up), s: 1, c: JESUS, t, flip: gi < 0.5,
      face: { blink: piscar(t, 41), look: gi < 0.5 ? [-0.8, 0.05] : [0.85, lerp(0.05, 0.2, up)], curve: lerp(0.3, 0, gi), brow: [[0.15 * up, 0.25], [0.15 * up, 0.25]] },
      armR: gi < 0.5 ? { to: [235, -300 + 20 * Math.sin(t * 1.6)], hand: 'open' } : { to: [110, -150], hand: 'mitt' }, armL: { to: [-100, -150], hand: 'mitt' } }).tudo;
    const olha = E.inOut(prog(t, T.olhou + 0.1, T.olhou + 0.45));
    const gente = giraX(jx, Math.abs(Math.cos(PI * gi)), J) +
      fig({ x: 200, y: BARCO.PISO + 120, s: 1, c: DISC(1), t, face: { blink: piscar(t, 1), look: [-0.8, lerp(0, -0.3, up)], wide: 0.3 * olha } }).tudo +
      fig({ x: 480, y: BARCO.PISO + 120, s: 1, c: DISC(2), t, face: { blink: piscar(t, 2), look: [-0.85, lerp(0.1, -0.25, up)], wide: 0.3 * olha } }).tudo;
    s += B.tudo(gente) + ondaFrente(t, { y: 850, bravo: 0.08, hora: 'tarde', d: 0.6 });
    s += praia(t, { ...PRAIA, hora: 'tarde' }) + multidao(t, POVO_PRAIA);
    s += tinta('#E0806A', 0.2);
    const [cx, cy] = L2([1100, 540], [1450, 620], ch);
    return out(V(s, cx, cy, lerp(1.2, 1.75, ch) + 0.04 * prog(t, T.olhou, T.vamos)), { vig: 1.2 });
  }

  // ================================================================ 11. "Vamos atravessar para o outro lado."
  // Jesus de pé na proa, contra o pôr do sol, fala (boca no ritmo da voz) e aponta o outro lado; a câmera segue o braço
  // até a outra margem, lá longe.
  function scFala(t) {
    const pk = E.out(prog(t, T.atrav - 0.25, T.atrav + 0.2)), pan = E.inOut(prog(t, T.atrav - 0.05, T.atrav + 0.95));
    let s = ceu('sangue', t, { solX: 160, solY: 520 }) + montanhas(t, { y: 650, hora: 'tarde', alto: 0.45, seed: 77 });
    s += marGal(t, { y: 650, bravo: 0.12, hora: 'tarde', reflexo: 160 });
    const B = barcoGal(t, { x: 0, y: 1000, s: 1, rot: balanco(t, 0.08).rot * 0.6, vela: 'enrolada', remos: false, hora: 'tarde', luz: 0.86 });
    const J = fig({ x: 700, y: BARCO.PISO, s: 1, c: JESUS, t, lean: 3 * pk,
      face: { blink: piscar(t, 42), look: [0.9, lerp(0.1, -0.1, pk)], open: bocaDe(t, 11), brow: [[0.1, 0.35], [0.1, 0.35]] },
      armR: { to: L2([70, -160], [250, -380], pk), hand: pk > 0.4 ? 'point' : 'mitt' }, armL: { to: [-90, -160], hand: 'mitt' } }).tudo;
    const gente = fig({ x: 260, y: BARCO.PISO + 120, s: 1, c: DISC(1), t, face: { blink: piscar(t, 1), look: [0.8, -0.3] } }).tudo + J;
    s += B.tudo(gente) + ondaFrente(t, { y: 1010, bravo: 0.1, hora: 'tarde', d: 0.6 });
    // a luz do pôr do sol por trás (contorno quente do lado esquerdo)
    s += brilho(160, 520, 900, 0.25, 'jzGlow') + tinta('#E0806A', 0.18);
    const [cx, cy] = L2([700, 560], [1120, 600], pan);
    return out(V(s, cx, cy, lerp(1.32, 1.05, pan)), { vig: 1.2 });
  }

  // ================================================================ 12a. eles deixaram a multidão para trás
  // Do mar, olhando para a praia: a multidão acena e vai ficando pequena (a margem se afasta), o barco passa remando
  // na frente, com Jesus sentado na popa, olhando para trás.
  function scDeixa(t) {
    const k = prog(t, T.deixa, T.levaram), ke = E.inOut(prog(t, T.deixa, T.levaram + 0.6)), sc = lerp(1.35, 0.85, ke);
    let s = ceu('sangue', t, { solX: 760, solY: 430 }) + marGal(t, { y: 560, bravo: 0.1, hora: 'tarde', reflexo: 760 });
    // a margem: os morros, a faixa de areia e o povo acenando (tudo se afasta junto, em volta do ponto (900, 600))
    let m = montanhas(t, { y: 560, hora: 'tarde', alto: 0.8, seed: 63 });
    const ar = HORAS.tarde.areia, beira = (x) => 606 + 6 * Math.sin(x * 0.006) + 3 * Math.sin(x * 0.017 + t);
    let d = 'M -800 546'; for (let x = -800; x <= 2700; x += 50) d += ` L ${x} ${f1(beira(x))}`; d += ' L 2700 546 Z';
    m += `<path d="${d}" fill="${ar}" ${stk(5)}/>`;
    let b = `M -800 ${f1(beira(-800))}`; for (let x = -750; x <= 2700; x += 50) b += ` L ${x} ${f1(beira(x))}`;
    m += `<path d="${b}" fill="none" stroke="${HORAS.tarde.espuma}" stroke-width="7" stroke-linecap="round" opacity="0.85"/>`;
    m += multidao(t, { x0: 260, x1: 1560, y0: 584, y1: 600, fileiras: 2, n: 13, s0: 0.2, s1: 0.24, c: POVO, seed: 5, bracos: (i, tt) => 0.55 + 0.45 * Math.sin(tt * 6 + i * 1.7) });
    s += `<g transform="translate(900 600) scale(${r3(sc)}) translate(-900 -600)">${m}</g>`;
    // o barco na frente, remando para a direita
    const rem = t * 3.4, B = barcoGal(t, { x: lerp(980, 1380, ke), y: 880, s: 0.46, rot: balanco(t, 0.1).rot, vela: 'enrolada', hora: 'tarde', luz: 0.86, remo: REMO, remada: rem });
    const gente = fig({ x: -700, y: BARCO.PISO + 120, s: 1, c: JESUS, t, flip: true, face: { blink: piscar(t, 43), look: [-0.9, 0], curve: 0.3 } }).tudo +
      remador(t, DISC(0), -150, 0, rem, 0) + remador(t, DISC(2), 480, 1.3, rem, 2);
    s += B.tudo(gente) + ondaFrente(t, { y: 900, bravo: 0.1, hora: 'tarde', d: 0.6 }) + tinta('#E0806A', 0.16);
    return out(V(s, 960, 560, 1.0 + 0.03 * k), { vig: 1.2 });
  }

  // ================================================================ 12b. e levaram Jesus no barco, do jeito que ele estava
  // Perto do barco: os discípulos remando, Jesus sentado na popa como estava; a praia fica pequena lá atrás e a luz cai.
  function scLevam(t) {
    const k = prog(t, T.levaram, T.marcos), rem = t * 3.4;
    let s = ceu('sangue', t, { solX: 300, solY: lerp(500, 560, k) }) + montanhas(t, { y: 600, hora: 'tarde', alto: 0.5, seed: 63 });
    // a praia lá atrás, com o povo bem pequeno (à esquerda)
    s += `<path d="M -700 592 L ${f1(lerp(560, 470, k))} 590 Q ${f1(lerp(600, 510, k))} 604 ${f1(lerp(560, 470, k))} 612 L -700 614 Z" fill="${HORAS.tarde.areia}" ${stk(4)}/>`;
    s += multidao(t, { x0: -120, x1: lerp(520, 430, k), y0: 600, y1: 604, fileiras: 1, n: 9, s0: 0.1, s1: 0.1, c: POVO, seed: 8, bracos: 0.6 });
    s += marGal(t, { y: 614, bravo: 0.12, hora: 'tarde', reflexo: 300, ox: -t * 40 });
    const B = barcoGal(t, { x: 1080, y: 960, s: 0.74, rot: balanco(t, 0.12).rot, vela: 'enrolada', hora: 'tarde', luz: lerp(0.86, 0.74, k), remo: REMO, remada: rem });
    const senta = E.inOut(prog(t, T.jeito - 0.2, T.jeito + 0.5));
    const gente = fig({ x: -760, y: BARCO.PISO + 120 + 8 * senta, s: 1, c: JESUS, t, lean: -4 * senta,
        face: { blink: piscar(t, 44), look: L2([0.6, 0.1], [0.2, 0.25], senta), curve: 0.3, brow: [[0.05, 0.15], [0.05, 0.15]] }, armR: { to: [120, -150], hand: 'mitt' }, armL: { to: [-110, -150], hand: 'mitt' } }).tudo +
      remador(t, DISC(0), -150, 0, rem, 0) + remador(t, DISC(2), 480, 1.3, rem, 2);
    s += B.tudo(gente) + ondaFrente(t, { y: 980, bravo: 0.12, hora: 'tarde', d: 0.6 }) + tinta('#C0708A', lerp(0.16, 0.26, k));
    return out(V(s, lerp(940, 990, k), 600, 1.04), { vig: 1.3 });
  }

  // ================================================================ 13. Marcos registra um detalhe (Marcos 4:36)
  // O pergaminho de Marcos 4 abre; a lupa (que aumenta de verdade o que está embaixo) corre até um versículo perto do
  // fim do capítulo e o marca-texto passa nele em "quase ninguém nota".
  function scDetalhe(t) {
    const PY = 470, LN = 22, [lx, ly, lw] = linhaPergaminho(LN, { y: PY });
    const ab = E.out(prog(t, T.marcos, T.marcos + 0.55)), hl = E.inOut(prog(t, T.quase, T.nota + 0.3));
    const perg = (tt) => pergaminhoMarcos(tt, { y: PY, aberto: lerp(0.15, 1, ab), destaque: LN, destaqueP: hl });
    let s = mesa(t) + perg(t);
    // a lupa: entra pelo alto, vai até a linha em "detalhe" e corre com o marca-texto
    const vem = E.inOut(prog(t, T.marcos + 0.45, T.detalhe + 0.1)), corre = E.inOut(prog(t, T.quase, T.nota + 0.3));
    const alvo = [lx - lw / 2 + 110 + (lw - 220) * corre, ly], [x, y] = L2([620, 260], alvo, vem), R = 150, op = clamp(prog(t, T.marcos + 0.4, T.marcos + 0.6));
    if (op > 0) {
      const id = 'b2Lp' + (UID++);
      s += lupa(x, y, R, op * 0.85, { aro: false, escuro: 0.6 });
      s += OP(op, `<clipPath id="${id}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${R}"/></clipPath><g clip-path="url(#${id})">${rect(-600, -500, 3120, 2100, '#EBDCB8')}${cam(perg(t), x, y, 1.7)}</g>`);
      const a = PI / 4, x0 = x + Math.cos(a) * R, y0 = y + Math.sin(a) * R, x1 = x + Math.cos(a) * (R + 190), y1 = y + Math.sin(a) * (R + 190);
      s += OP(op, `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="44" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="#6B4A33" stroke-width="30" stroke-linecap="round"/>` +
        `<circle cx="${f1(x)}" cy="${f1(y)}" r="${R}" fill="none" stroke="${OL}" stroke-width="18"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${R}" fill="none" stroke="#E9C46A" stroke-width="9"/>` +
        `<path d="M ${f1(x - R * 0.62)} ${f1(y - R * 0.5)} A ${f1(R * 0.8)} ${f1(R * 0.8)} 0 0 1 ${f1(x - R * 0.1)} ${f1(y - R * 0.8)}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`);
    }
    const ir = E.inOut(prog(t, T.detalhe - 0.3, T.detalhe + 0.6)), z = lerp(1.0, 1.28, ir) + 0.04 * prog(t, T.detalhe + 0.6, T.outros);
    const [cx, cy] = L2([960, 500], [lerp(960, lx, 0.55), ly - 30], ir);
    return out(V(s, cx, cy, z), { vig: 1.4 });
  }

  // ================================================================ 14. outros barcos também acompanhavam a travessia
  // Fim da tarde: o nosso barco com a lamparina acesa; a câmera abre e mostra os outros barcos seguindo, cada um com
  // a sua lamparina.
  const FROTA = [[880, 618, 0.22], [1560, 624, 0.28], [1220, 640, 0.36], [1830, 668, 0.44], [1420, 712, 0.56], [1760, 790, 0.72]];
  function scOutros(t) {
    const k = prog(t, T.outros, T.duas), rev = E.inOut(prog(t, T.outros + 0.1, T.barcos + 0.6));
    let s = ceu('sangue', t, { solX: 200, solY: 600 }) + montanhas(t, { y: 600, hora: 'tarde', alto: 0.55, seed: 63 });
    s += marGal(t, { y: 600, bravo: 0.2, hora: 'tarde', reflexo: 200, ox: -t * 30 });
    FROTA.forEach(([x, y, sc], i) => { s += barquinho(x + (t - T.outros) * 14 * sc, y, sc, t, { bravo: 0.2, vela: 'cheia', cor: '#2A2230', lamp: 1, gente: 2 + (i % 2) }); });
    const B = barcoGal(t, { x: 560, y: 840, s: 0.42, rot: balanco(t, 0.15).rot, vela: 'cheia', hora: 'tarde', luz: 0.78, lamparina: 1, remos: false });
    const gente = fig({ x: -680, y: BARCO.PISO + 120, s: 1, c: JESUS, t, face: { blink: piscar(t, 45), look: [0.6, 0.1], curve: 0.2 } }).tudo +
      fig({ x: 300, y: BARCO.PISO, s: 1, c: DISC(3), t, face: { blink: piscar(t, 3), look: [0.9, -0.1] }, armR: { to: [150, -260], hand: 'open' } }).tudo +
      fig({ x: 760, y: BARCO.PISO + 120, s: 1, c: DISC(1), t, face: { blink: piscar(t, 1), look: [0.9, 0] } }).tudo;
    s += B.tudo(gente) + ondaFrente(t, { y: 860, bravo: 0.2, hora: 'tarde', d: 0.7 }) + tinta('#7A6A9A', 0.2 + 0.08 * k);
    const [cx, cy] = L2([560, 640], [1060, 580], rev), dr = prog(t, T.barcos + 0.6, T.duas);
    return out(V(s, cx + 50 * dr, cy, lerp(1.6, 1.0, rev) + 0.05 * dr), { vig: 1.3 });
  }

  // ================================================================ 15. isso mostra duas coisas
  // Duas lamparinas de barro na mesa escura: acendem uma depois da outra, em "duas" e em "coisas".
  function scDuas(t) {
    const k = prog(t, T.duas, T.prim);
    let s = mesa(t, 0.12) + rect(-600, 700, 3120, 900, '#3A281C') + `<line x1="-600" y1="700" x2="2520" y2="700" ${stk(6)}/>`;
    [[760, T.l1], [1160, T.l2]].forEach(([x, tl], i) => {
      const p = prog(t, tl - 0.04, tl + 0.18), ap = 1 - E.out(p), fl = Math.sin(PI * prog(t, tl, tl + 0.45));
      s += brilho(x, 600, 420 * (1 + 0.5 * fl), 0.35 * (1 - ap) + 0.45 * fl) + `<ellipse cx="${x}" cy="702" rx="130" ry="14" fill="#000" opacity="0.35"/>` + lamparina(x, 700, 1.7, t + i, ap);
    });
    return out(V(s, 960, 620, lerp(1.45, 1.55, k)), { vig: 1.5 });
  }

  // ================================================================ 16. a tempestade não pegou só os discípulos
  // Noite e tempestade: o nosso barco jogado, os discípulos com medo; o raio em "tempestade"; a câmera abre em "não
  // pegou só" e mostra os outros barcos jogados pelas mesmas ondas.
  const FROTA2 = [[1160, 600, 0.3], [1560, 590, 0.26], [1780, 660, 0.46], [1340, 690, 0.56], [-60, 640, 0.4], [1680, 800, 0.74]];
  function scTodos(t) {
    const fl = luzRelampago(t, T.temp), rev = E.inOut(prog(t, T.nao - 0.25, T.discip + 0.3)), Y = 560;
    const bl = balanco(t, 1), by = 820 + bl.dy;
    let s = marTempestade(t, { Y, fl }) + relampago(t, T.temp, { x: 1020, y1: Y, seed: 5, flash: 0 });
    FROTA2.forEach(([x, y, sc], i) => { s += barquinho(x, y, sc, t, { bravo: 1, vela: 'batendo', cor: '#10141A', aro: '#5A6670', lamp: 1, gente: 2 + (i % 2) }); });
    const B = barcoGal(t, { x: 640, y: by, s: 0.48, rot: bl.rot, vela: 'batendo', agua: 0.3, hora: 'tempestade', lamparina: 1, remos: false });
    const tira = tiraAgua(t, MOLHADO(DISC(1)), 640, 1, 0.3);
    s += B.tudo(jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3) + tira.fig) + B.dentro(tira.agua) + ondaFrente(t, { y: by + 14, bravo: 1, hora: 'tempestade' });
    s += respingo(t, T.temp + 0.2, ...B.pos(1000, -120), { s: 0.8, dir: 0.4, seed: 4 }) + respingo(t, T.discip - 0.2, 1340, 700, { s: 0.5, dir: -0.3, seed: 9 });
    const [cx, cy] = L2([560, 610], [960, 540], rev);
    return out(V(s, cx, cy, lerp(1.6, 1.0, rev), tremor(t, T.temp, 16, 0.4)) + chuva(t, { n: 220, op: 0.55, ang: 18 }) +
      vento(t, { n: 6, op: 0.35, seed: 3 }) + OP(0.35 * fl, rect(0, 0, 1920, 1080, '#E6EEFF')), { vig: 1.4 });
  }

  // ================================================================ 17. outros barcos enfrentaram o mesmo vento no mesmo lugar
  // Perto de outro barco (madeira mais cinza): outros pescadores, um agarrado ao mastro e um tirando água; em "o mesmo
  // vento" a câmera abre e mostra o nosso barco ali perto, as mesmas rajadas passando pelos dois.
  function scVizinho(t) {
    const fl = luzRelampago(t, T.lugar), rev = E.inOut(prog(t, T.mesmo - 0.45, T.mesmo + 0.6)), Y = 540;
    const b1 = balanco(t, 1, 2), b0 = balanco(t, 1);
    let s = marTempestade(t, { Y, fl, seed: 31 }) + relampago(t, T.lugar, { x: 760, y1: Y, seed: 8, flash: 0 });
    // o nosso barco, um pouco mais longe, à esquerda
    const B0 = barcoGal(t, { x: 330, y: 700 + b0.dy * 0.6, s: 0.27, rot: b0.rot, vela: 'batendo', agua: 0.3, hora: 'tempestade', lamparina: 1, remos: false });
    s += B0.tudo(jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3)) + ondaFrente(t, { y: 712, bravo: 1, hora: 'tempestade', d: 0.4, seed: 7 });
    // o outro barco, perto, com a proa para a esquerda
    const B = barcoGal(t, { x: 1320, y: 860 + b1.dy, s: 0.6, rot: b1.rot, flip: true, vela: 'batendo', agua: 0.4, hora: 'tempestade', cor: '#7A7064', lamparina: 1, remos: false });
    const tira = tiraAgua(t, MOLHADO(POVO(4)), 620, 21, 0.55, { ritmo: 1.05 });
    // o da popa puxa a corda da vela (do canto da verga até a mão dele e até o cunho na borda)
    const pu = Math.sin(t * 3), mao = [-560 - 190 + 10 * pu, BARCO.PISO - 250 + 10 * pu];
    const corda = `<path d="M -330 -1080 L ${f1(mao[0])} ${f1(mao[1])} L -880 -215" fill="none" stroke="#4A3A2A" stroke-width="8" stroke-linecap="round"/>`;
    const gente = noMastro(t, MOLHADO(POVO(1)), 22) + fig({ x: -560, y: BARCO.PISO, s: 1, c: MOLHADO(POVO(6)), t, lean: -10 + 3 * pu,
      face: medo(t, 23, { look: [-0.5, -0.6] }), armL: { to: [-190 + 10 * pu, -250 + 10 * pu], hand: 'fist' }, armR: { to: [-110 + 10 * pu, -235 + 10 * pu], hand: 'fist' } }).tudo + corda + tira.fig;
    s += B.tudo(gente) + B.dentro(tira.agua) + ondaFrente(t, { y: 880 + b1.dy * 0.5, bravo: 1, hora: 'tempestade', seed: 19 });
    s += respingo(t, T.out17 + 0.5, ...B.pos(-900, -120), { s: 0.8, dir: 0.5, seed: 6 }) + respingo(t, T.lugar + 0.1, ...B0.pos(800, -100), { s: 0.5, dir: -0.4, seed: 2 });
    const [cx, cy] = L2([1300, 600], [880, 560], rev);
    return out(V(s, cx, cy, lerp(1.5, 1.0, rev)) + vento(t, { n: 9, op: 0.55, seed: 11 }) + chuva(t, { n: 200, op: 0.5, ang: 20 }) + OP(0.3 * fl, rect(0, 0, 1920, 1080, '#E6EEFF')), { vig: 1.4 });
  }

  // ================================================================ 18. a travessia não foi acidente, foi obediência
  // Memória (película sépia): Jesus de pé na proa aponta o outro lado (boca fechada); a câmera abre em "acidente" e,
  // em "obediência", os discípulos começam a remar e o barco anda.
  function scMemoria(t) {
    const t0 = T.seg18, vai = E.inOut(prog(t, T.obed - 0.1, T.mapa)), rema = prog(t, T.obed - 0.1, T.obed + 0.3);
    const rem = (T.obed - 0.1) * 3.4 + Math.max(0, t - (T.obed - 0.1)) * 3.4 * rema;
    let s = ceu('sangue', t, { solX: 200, solY: 520 }) + montanhas(t, { y: 640, hora: 'tarde', alto: 0.45, seed: 77 });
    s += marGal(t, { y: 640, bravo: 0.1, hora: 'tarde', reflexo: 200, ox: -vai * 120 });
    const B = barcoGal(t, { x: lerp(820, 980, vai), y: 920, s: 0.66, rot: balanco(t, 0.08).rot * 0.6, vela: 'enrolada', hora: 'tarde', luz: 0.86, remo: REMO, remada: rem });
    const J = fig({ x: 960, y: BARCO.PISO, s: 1, c: JESUS, t, lean: 3, face: { blink: piscar(t, 46), look: [0.9, -0.1], curve: 0.2, brow: [[0.05, 0.15], [0.05, 0.15]] },
      armR: { to: [250, -380], hand: 'point' }, armL: { to: [-90, -160], hand: 'mitt' } }).tudo;
    const gente = remador(t, DISC(0), -150, 0, rem, 0, { face: { look: [0.6, -0.1] } }) + remador(t, DISC(2), 480, 1.3, rem, 2, { face: { look: [0.7, -0.2] } }) + J;
    s += B.tudo(gente) + ondaFrente(t, { y: 940, bravo: 0.1, hora: 'tarde', d: 0.6 });
    // a câmera começa no rosto e no braço dele e abre em "acidente", a tempo de ver os remos entrando na água
    const ab = E.inOut(prog(t, T.acid - 0.2, T.obed + 0.3)), [cx, cy] = L2([1480, 560], [1080, 560], ab);
    return memoria(V(s, cx, cy, lerp(1.45, 1.05, ab) + 0.03 * prog(t, t0, T.acid)), t, t0);
  }

  // ================================================================ 19. só estavam naquele mar porque Jesus mandou
  // O mapa do mar da Galileia: a rota pontilhada vai de uma margem à outra com o barquinho; a nuvem de tempestade
  // aparece no meio do lago em "naquele mar"; o anel marca o destino em "outro lado".
  function scMapa(t) {
    const ro = E.inOut(prog(t, T.estavam - 0.1, T.lado + 0.2)), tp = E.out(prog(t, T.mar - 0.1, T.mar + 0.4)), mk = E.out(prog(t, T.lado, T.lado + 0.35));
    const s = mapaGalileia(t, { rota: ro, tempestade: tp, marca: mk });
    const z = lerp(1.0, 1.12, E.inOut(prog(t, T.mapa, T.fim)));
    // pé escuro: o pergaminho é claro e a legenda branca precisa de fundo
    const pe = `<defs><linearGradient id="b2pe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E140E" stop-opacity="0"/><stop offset="0.6" stop-color="#1E140E" stop-opacity="0.45"/><stop offset="1" stop-color="#1E140E" stop-opacity="0.6"/></linearGradient></defs><rect x="0" y="760" width="1920" height="320" fill="url(#b2pe)"/>`;
    return out(V(s, 960, 470, z) + pe, { vig: 1.3 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: LIMITES[1], b: T.dia, f: scCap, ref: null, cut: true },
    { a: T.dia, b: T.anoit, f: scDia, ref: 'Mark 4:1', cut: true },
    { a: T.anoit, b: T.vamos, f: scAnoitece, ref: 'Mark 4:35-36' },
    { a: T.vamos, b: T.deixa, f: scFala, ref: null, cut: true },
    { a: T.deixa, b: T.levaram, f: scDeixa, ref: null, cut: true },
    { a: T.levaram, b: T.marcos, f: scLevam, ref: null, cut: true },
    { a: T.marcos, b: T.outros, f: scDetalhe, ref: 'Mark 4:36', cut: true },
    { a: T.outros, b: T.duas, f: scOutros, ref: null, cut: true },
    { a: T.duas, b: T.prim, f: scDuas, ref: null, cut: true },
    { a: T.prim, b: T.out17, f: scTodos, ref: null, cut: true },
    { a: T.out17, b: T.seg18, f: scVizinho, ref: null, cut: true },
    { a: T.seg18, b: T.mapa, f: scMemoria, ref: null, cut: true },
    { a: T.mapa, b: T.fim, f: scMapa, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [T.cap + 0.3, 'tambor', 0.6],
    [T.dia, 'multidao', 0.3, T.anoit - T.dia + 1.6], [T.dia + 0.2, 'passaros', 0.35],
    [T.anoit, 'brisa', 0.3, T.vamos - T.anoit], [T.olhou, 'pano', 0.35], [T.deu - 0.1, 'pano', 0.4],
    [T.atrav - 0.2, 'pano', 0.45], [T.atrav + 0.1, 'whoosh2', 0.25],
    [T.deixa, 'multidao', 0.28, T.levaram - T.deixa], [T.deixa + 0.3, 'agua', 0.3], [T.levaram + 0.4, 'agua', 0.3], [T.levaram + 1.6, 'agua', 0.25],
    [T.marcos + 0.05, 'pergaminho', 0.5], [T.marcos + 0.5, 'whoosh2', 0.3], [T.quase, 'escrita', 0.35],
    [T.outros, 'brisa', 0.3, T.duas - T.outros], [T.outros + 0.15, 'whoosh2', 0.25],
    [T.l1, 'tocha', 0.4], [T.l2, 'tocha', 0.4],
    [T.prim, 'chuva', 0.5, T.seg18 - T.prim], [T.prim, 'vento_a', 0.45, T.seg18 - T.prim], [T.temp, 'trovao', 0.85], [T.temp + 0.2, 'agua', 0.45], [T.nao - 0.2, 'whoosh2', 0.3],
    [T.out17 + 0.5, 'agua', 0.45], [T.mesmo - 0.4, 'whoosh2', 0.3], [T.lugar, 'trovao', 0.55],
    [T.seg18, 'projetor', 0.4], [T.obed, 'agua', 0.3],
    [T.mapa, 'pergaminho', 0.4], [T.estavam, 'escrita', 0.35], [T.mar, 'trovao', 0.25], [T.lado + 0.1, 'tinido_a', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 3
// Bloco 3: a 2ª resposta, "Por que Jesus dormia?" (frases 20 a 30; de LIMITES[2] a LIMITES[3]). Marcos 4:37-38.
// Planos: o cartão da 2ª resposta; o lago entre os montes ao entardecer; o vento frio descendo pelos vales; o céu
// fechando do nada; o vendaval (a vela estala; o relâmpago e o trovão caem na pausa depois da frase 23); as ondas
// batendo no costado, a água entrando por cima da borda e o barco enchendo; a memória (sépia) dos pescadores jogando a
// rede num dia de sol; o pescador experiente agarrado ao mastro; a câmera procurando Jesus pelo barco; a popa, Jesus
// dormindo com a cabeça no travesseiro; o relâmpago no rosto dele; o rosto sereno com a luz da lamparina e a onda que
// estoura sem acordá-lo.
const BLOCO_3 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(Math.min(1, op))}"/>` : '');
  const escurece = (op, cor = '#05080C') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  // o clarão do relâmpago por cima de tudo (o relampago() do comum fica atrás do mar, só no céu)
  const clarao = (I, k = 0.4) => (I > 0.01 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#E6EEFF" opacity="${r3(I * k)}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  // rostos
  const medo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), wide: 0.85 * k, brow: [[-0.75 * k, 0.55 * k], [-0.75 * k, 0.55 * k]], curve: -0.45 * k, mw: 22, ...o });
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), curve: 0.3, ...o });

  // ================================================================ tempos
  const T = {
    cap: LIMITES[2], lago: at(21), vale: at(22), nasce: wt(22, "a", -0.25), vend: at(23),
    bate: at(24), joga: wt(24, "and", -0.15), enche: wt(24, "filling", -0.2),
    mem: at(25), mem2: wt(25, "knew", -0.25), medo: at(26), onde: at(27),
    popa: at(28), dorme: wt(28, "sleeping", -0.25), ign: at(29), gov: at(30), ondas: wt(30, "doesn't", -0.25), fim: LIMITES[3],
  };
  const tRaio23 = fim(23) - 0.05;             // o relâmpago do vendaval cai na pausa de 0,6 s depois da frase 23
  const tRaio22 = wt(22, "violent");         // o primeiro, longe
  const tRaio26 = T.medo + 0.12, tRaio29 = wt(29, "danger", -0.05);
  const tCrista = lerp(wt(24, "boat") - 0.55, wt(24, "boat") + 1.3, 0.55); // a onda quebra dentro do barco

  // ================================================================ peças deste bloco
  // morro de perto num lado do lago (o lago cercado): a crista desce do alto do quadro até a água, e o pé do morro
  // segue a margem em diagonal para fora do quadro (o mar fica aberto na frente)
  function encosta(lado, cor, seed = 3) {
    const r = rng(seed), sg = lado === 'esq' ? 1 : -1, fx = (x) => (lado === 'esq' ? x : 1920 - x);
    const crista = [[-900, 40], [-520, 90], [-170, 230], [100, 420], [300, 580], [450, 676], [560, 712]];
    const margem = [[520, 750], [380, 820], [140, 930], [-200, 1080], [-900, 1300]];
    const pts = [...crista, ...margem];
    let s = `<path d="M ${fx(-900)} 1500 ` + pts.map(([x, y]) => `L ${f1(fx(x))} ${f1(y)}`).join(' ') + ` Z" fill="${cor}" ${stk(6)}/>`;
    s += `<path d="${margem.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(fx(x))} ${f1(y - 8)}`).join(' ')}" fill="none" stroke="#FFF1D8" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`;
    // riscos de encosta e arbustos escuros
    for (let i = 0; i < 9; i++) { const k = r(), x = lerp(-500, 400, k), y = lerp(150, 640, k) + 50 + r() * 90; s += `<path d="M ${f1(fx(x))} ${f1(y)} q ${f1(sg * (16 + r() * 20))} ${f1(30 + r() * 20)} ${f1(sg * (10 + r() * 24))} ${f1(60 + r() * 30)}" fill="none" stroke="${shade(cor, 0.7)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`; }
    for (let i = 0; i < 6; i++) { const k = r(), x = lerp(-600, 380, k), y = lerp(110, 600, k) + 20; s += `<circle cx="${f1(fx(x))}" cy="${f1(y)}" r="${f1(16 + r() * 16)}" fill="${shade(cor, 0.72)}" ${stk(4)}/>`; }
    return s;
  }
  // céu e mar da tempestade (de fundo), com o relâmpago de longe atrás do mar
  function fundoTempestade(t, o = {}) {
    const Y = o.y ?? 560, fl = o.tRaio != null ? luzRelampago(t, o.tRaio) : 0;
    let s = ceuTempestade(t, { y: Y, flash: fl, vento: o.vento ?? 110, seed: o.seed });
    if (o.tRaio != null) s += relampago(t, o.tRaio, { x: o.raioX ?? 520, y1: Y + 10, flash: 0.35, raio: o.raio });
    s += marGal(t, { y: Y, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed });
    return s;
  }
  // os discípulos do plano médio (coordenadas do barco): quem está em cada lugar
  // p: 0 a 1, o pânico (o rosto e os braços)
  function tripulacao(t, p, o = {}) {
    let g = '';
    const sob = Math.sin(t * 5);
    // 2: na popa do meio, segura a borda
    g += fig({ x: -230, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: 6 * p, face: medo(t, 2, p, { look: [0.6, -0.2] }),
      armL: { to: [-150, -150], hand: 'fist' }, armR: { to: [130, -170], hand: 'fist' } }).tudo;
    // 0: o mais velho, junto do mastro
    if (o.semVelho !== true) g += fig({ x: 300, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(0)), t, flip: true, face: medo(t, 0, p, { look: [-0.3, -0.5] }),
      armL: { to: [160, -420], hand: 'fist' }, armR: { to: [120, -250], hand: 'fist', front: true } }).tudo;
    // 1: puxa a escota da vela com força
    g += fig({ x: 560, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, lean: -8 - 4 * p * sob, face: medo(t, 1, p, { look: [-0.6, -0.6] }),
      armL: { to: [-170, -480 + 20 * sob], hand: 'fist' }, armR: { to: [-90, -400 + 20 * sob], hand: 'fist', front: true } }).tudo;
    // 3: na proa, o braço na frente do rosto
    g += fig({ x: 860, y: BARCO.PROA[1], s: 1, c: MOLHADO(DISC(3)), t, flip: true, tilt: -6 * p, face: medo(t, 3, p, { look: [0.6, 0] }),
      armL: { to: [60, -420], hand: 'open', front: true }, armR: { to: [130, -170], hand: 'fist' } }).tudo;
    return g;
  }
  // o barco no mar bravo: devolve { s, B }. o: x, y, s, bravo, rot (soma ao balanço), fase, vela, rasgo, agua, lamp,
  // gente (B) => svg nas coordenadas do barco, antes (svg dentro do barco desenhado antes das pessoas), onda (onda da frente)
  function barcoBravo(t, o) {
    const bl = balanco(t, o.bravo ?? 1, o.fase || 0), y = o.y + bl.dy * (o.dy ?? 1);
    const B = barcoGal(t, { x: o.x, y, s: o.s, rot: bl.rot * (o.rk ?? 1) + (o.rot || 0), vela: o.vela || 'batendo', rasgo: o.rasgo, vento: 1, agua: o.agua || 0,
      hora: 'tempestade', remos: false, lamparina: o.lamp, flip: o.flip });
    let s = (o.atras ? B.dentro(o.atras(B)) : '') + B.tras + (o.antes ? B.dentro(o.antes(B)) : '') + (o.gente ? B.dentro(o.gente(B)) : '') + B.casco + B.frente;
    if (o.depois) s += B.dentro(o.depois(B));
    if (o.frente) s += o.frente(B, y);
    if (o.onda !== false) s += ondaFrente(t, { y: y + 24, bravo: o.bravo ?? 1, hora: 'tempestade', d: o.d ?? 0.85, altura: o.altura ?? 1, seed: o.seedOnda });
    return { s, B, y };
  }
  // jarro de barro na mão (prop do braço), para tirar água
  const jarroMao = (cheio) => (x, y, a) => {
    let g = G(x + Math.cos(a) * 30, y + Math.sin(a) * 30, 1.2, `<path d="M -34 -40 Q -46 10 -22 40 L 22 40 Q 46 10 34 -40 Z" fill="#D39A62" ${stk(5)}/><ellipse cx="0" cy="-40" rx="36" ry="10" fill="#6A3A22" ${stk(4)}/>`, (a * 180) / PI - 90);
    return g;
  };
  // Uma onda só que cresce na frente do barco, passa da borda de perto e despenca dentro dele. É uma fileira do mar
  // do comum (_fileira: o mesmo corpo, o mesmo traço e a mesma crista de espuma) com uma lombada no lugar das ondas em
  // série. Coordenadas do quadro: xc, o centro; yb, a base (a linha d'água do barco); H, a altura da crista; sig, a
  // largura. Desenhe antes da onda da frente (o.frente do barcoBravo).
  function ondaSurge(t, xc, yb, H, sig) {
    if (H < 4) return '';
    const P = HORAS.tempestade, kk = sig * 0.7, g = (x) => Math.exp(-Math.pow((x - xc) / sig, 2));
    const w = { A: H * 1.6, lam: 2 * PI * kk, k: 1 / kk, yk: yb, pt: (x) => [x + 0.18 * H * g(x) * ((x - xc) / sig), yb - H * g(x)], cristas: () => [[xc, 7]] };
    return _fileira(t, w, P, mix3(P.mar, 0.72), 0.9, 1, xc - 2.6 * sig, xc + 2.6 * sig, 1500, 31);
  }
  // a tarrafa (rede de lançar) no ar, abrindo: centro em (x, y), raio r, abertura k (0 a 1), em perspectiva
  function tarrafa(x, y, r, k, hx, hy) {
    const id = 'b3tf' + (UID++), rx = r * lerp(0.25, 1, k), ry = r * lerp(0.2, 0.34, k);
    let m = '';
    for (let i = -10; i <= 10; i++) m += `M ${f1(x + i * 26 - 400)} ${f1(y - 400)} l 800 800 M ${f1(x + i * 26 + 400)} ${f1(y - 400)} l -800 800 `;
    let s = `<line x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(x)}" y2="${f1(y - ry * 0.2)}" stroke="#6A5A44" stroke-width="5"/>`;
    s += `<clipPath id="${id}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}"/></clipPath>`;
    s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#000" opacity="0.08"/><g clip-path="url(#${id})"><path d="${m}" stroke="#EDE6DC" stroke-width="4" fill="none" opacity="0.9"/></g>`;
    s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="none" ${stk(5)}/>`;
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI; s += `<circle cx="${f1(x + Math.cos(a) * rx)}" cy="${f1(y + Math.sin(a) * ry)}" r="8" fill="#8A8A90" ${stk(3)}/>`; }
    return s;
  }

  // ================================================================ 20. o cartão da 2ª resposta
  const scCartao = (t) => capitulo(t, at(20), 2, 'Why was Jesus | sleeping?');

  // ================================================================ 21. o mar da Galileia, cercado por montanhas
  function scLago(t) {
    const u = E.inOut(prog(t, T.lago, T.vale));
    let s = ceu('tarde', t, { solX: 1380, solY: 330 });
    s += montanhas(t, { y: 600, hora: 'tarde', alto: 1.25, vales: [430, 1500] });
    s += marGal(t, { y: 600, bravo: 0.12, hora: 'tarde', reflexo: 1380, seed: 21 });
    s += barquinho(400, 690, 0.3, t, { bravo: 0.15, lamp: 0.8 }) + barquinho(1540, 700, 0.34, t, { bravo: 0.15, lamp: 0.8, flip: true }) + barquinho(1260, 650, 0.2, t, { bravo: 0.15, lamp: 0.8 });
    const B = barcoGal(t, { x: 900, y: 780, s: 0.2, rot: balanco(t, 0.12).rot, vela: 'cheia', hora: 'tarde', remos: false });
    s += B.tudo(fig({ x: -200, y: BARCO.PISO, s: 1, c: DISC(2), t }).tudo + fig({ x: 400, y: BARCO.PISO, s: 1, c: DISC(1), t, flip: true }).tudo) + ondaFrente(t, { y: 780, bravo: 0.12, hora: 'tarde', d: 0.6 });
    s += encosta('esq', '#7C5E54', 3) + encosta('dir', '#6E5450', 5);
    return out(V(s, 960, lerp(600, 560, u), zl(u, 1.55, 1.0)), { vig: 1.1 });
  }

  // ================================================================ 22. o vento frio desce pelos vales; a tempestade nasce do nada
  // (a) de perto no vale: as linhas do vento descem o morro e se espalham na água; a câmera desce junto até o lago
  function scVale(t) {
    const u = E.inOut(prog(t, T.vale + 0.3, T.nasce)), frio = prog(t, T.vale, T.vend);
    let s = ceu('tarde', t, { solX: 1700, solY: 500 });
    s += montanhas(t, { y: 600, hora: 'tarde', alto: 1.25, vales: [430, 1500] });
    s += marGal(t, { y: 600, bravo: lerp(0.12, 0.35, u), hora: 'tarde', reflexo: 1700, seed: 21 });
    s += barquinho(820, 700, 0.3, t, { bravo: 0.3 * u, lamp: 0.8 });
    s += tinta('#6E7FA0', 0.35 * frio);
    s += ventoVale(t, T.vale - 0.1, 430, { y: 600, op: 1, n: 11 }) + ventoVale(t, T.vale + 0.4, 1500, { y: 600, op: 0.8, n: 9, lado: -1 });
    s += vento(t, { op: 0.35 * u, y0: 620, y1: 900, ang: 4, seed: 7 });
    return out(V(s, lerp(470, 820, u), lerp(420, 620, u), zl(u, 2.0, 1.3)), { vig: 1.2 });
  }
  // (b) o céu fecha de uma vez, o mar engrossa e o primeiro relâmpago cai longe
  function scNasce(t) {
    const fo = E.inOut(prog(t, T.nasce - 0.1, T.vend - 0.5)), bv = lerp(0.3, 0.75, E.in(prog(t, T.nasce, T.vend)));
    let s = ceu('tarde', t, { solX: 1700, solY: 520 }) + ceuTempestade(t, { y: 600, forma: fo, flash: luzRelampago(t, tRaio22) * 0.6, vento: 160 });
    s += relampago(t, tRaio22, { x: 1450, y0: -60, y1: 520, flash: 0.25 });
    s += montanhas(t, { y: 600, hora: 'tarde', alto: 1.25, vales: [430, 1500] }) + OP(fo, montanhas(t, { y: 600, hora: 'tempestade', alto: 1.25, vales: [430, 1500] }));
    s += marGal(t, { y: 600, bravo: bv, hora: 'tarde', seed: 21 }) + OP(fo, marGal(t, { y: 600, bravo: bv, hora: 'tempestade', seed: 21 }));
    s += barquinho(380, 700, 0.3, t, { bravo: bv, lamp: 1 }) + barquinho(1560, 710, 0.34, t, { bravo: bv, lamp: 1, flip: true, vela: 'batendo' });
    const B = barcoGal(t, { x: 960, y: 800, s: 0.24, rot: balanco(t, bv).rot, vela: fo > 0.6 ? 'batendo' : 'cheia', hora: fo > 0.5 ? 'tempestade' : 'tarde', remos: false });
    s += B.tudo('') + ondaFrente(t, { y: 800, bravo: bv, hora: fo > 0.5 ? 'tempestade' : 'tarde', d: 0.7 });
    s += vento(t, { op: 0.45, y0: 200, y1: 900, ang: 6, seed: 9 }) + chuva(t, { n: 120, op: 0.4 * prog(t, T.vend - 1.2, T.vend), ang: 20 });
    return out(V(s, 960, 560, zl(prog(t, T.nasce, T.vend), 1.0, 1.08)), { vig: 1.2 + 0.3 * fo });
  }

  // ================================================================ 23. "De repente, levantou-se um forte vendaval"
  // plano médio do barco: a rajada bate em "repente" (a vela estala e bate, a chuva vem de lado, o barco aderna);
  // na pausa depois da frase, o relâmpago, o trovão e o tremor
  function scVendaval(t) {
    const tr = wt(23, "Suddenly"), g = E.out(prog(t, tr - 0.1, tr + 0.4)), p = prog(t, tr, tr + 0.5);
    const I = luzRelampago(t, tRaio23), [tx, ty] = tremor(t, tRaio23, 18, 0.5), [gx, gy] = tremor(t, tr, 8, 0.3);
    let s = fundoTempestade(t, { y: 560, bravo: lerp(0.55, 1, g), tRaio: tRaio23, raioX: 1450 });
    const b = barcoBravo(t, { x: 1000, y: 840, s: 0.62, bravo: lerp(0.5, 1, g), rot: 7 * g, vela: g > 0.15 ? 'batendo' : 'cheia', gente: () => tripulacao(t, p), seedOnda: 3 });
    s += b.s;
    s += respingo(t, tr + 0.15, ...b.B.pos(980, -150), { s: 1.0, dir: 0.3, altura: 380 });
    s += vento(t, { op: 0.5 * g, ang: 10, seed: 3, sp: 2200 }) + chuva(t, { n: 220, ang: 24, op: 0.55 * g, vel: 2600 }) + clarao(I, 0.45);
    return out(V(s, 1130, 560, lerp(1.2, 1.28, prog(t, T.vend, T.bate)), [tx + gx, ty + gy]), { vig: 1.4 });
  }

  // ================================================================ 24. as ondas batem, a água entra, o barco enche
  // (a) de perto, rente à água: as ondas estouram no costado
  function scOndas(t) {
    const t1 = wt(24, "waves", 0.05), t2 = wt(24, "breaking", -0.05);
    const [tx, ty] = tremor(t, t1 + 0.05, 10, 0.3), [ux, uy] = tremor(t, t2 + 0.05, 12, 0.3);
    let s = fundoTempestade(t, { y: 430, bravo: 1, seed: 5 });
    const b = barcoBravo(t, { x: 820, y: 760, s: 1.0, bravo: 1, rk: 0.6, dy: 0.6, gente: () => tripulacao(t, 1), d: 0.92, altura: 1.5, seedOnda: 8 });
    s += b.s;
    s += respingo(t, t1, ...b.B.pos(-620, -170), { s: 1.3, dir: -0.3, altura: 360, n: 22 }) + respingo(t, t2, ...b.B.pos(1060, -160), { s: 1.4, dir: 0.3, altura: 380, n: 24, seed: 9 });
    s += chuva(t, { n: 220, ang: 24, op: 0.55, vel: 2600, seed: 8 });
    return out(V(s, 960, 470, 1.0 + 0.04 * prog(t, T.bate, T.joga), [tx + ux, ty + uy]), { vig: 1.4 });
  }
  // (b) a onda passa por cima da borda de longe e despeja água dentro do barco
  function scEntra(t) {
    const tj = wt(24, "boat"), k = prog(t, tj - 0.55, tj + 1.3), tc = tCrista;
    const H = 380 * E.out(prog(k, 0, 0.5)) * (1 - E.in(prog(k, 0.55, 0.85)));
    const ag = lerp(0.15, 0.45, E.inOut(prog(t, tc - 0.1, T.enche)));
    const [tx, ty] = tremor(t, tc, 12, 0.45);
    let s = fundoTempestade(t, { y: 470, bravo: 1, seed: 7 });
    const vira = (sd) => medo(t, sd, 1, { look: [0.2, 0.5] });
    const b = barcoBravo(t, { x: 960, y: 900, s: 0.78, bravo: 0.9, rk: 0.4, dy: 0.4, agua: ag, seedOnda: 4,
      frente: (B, y) => ondaSurge(t, B.pos(170, 0)[0], y + 30, H, 290),
      gente: () => fig({ x: -420, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: 10, face: vira(2), armL: { to: [-140, -380], hand: 'open', front: true }, armR: { to: [60, -440], hand: 'open', front: true } }).tudo +
        fig({ x: 660, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, flip: true, lean: -8, face: vira(1), armL: { to: [120, -470], hand: 'open', front: true }, armR: { to: [140, -200], hand: 'fist' } }).tudo });
    s += b.s;
    s += respingo(t, tc, ...b.B.pos(170, -300), { s: 1.5, dir: 0, altura: 420, n: 26, seed: 6 }) + respingo(t, tc + 0.1, ...b.B.pos(-250, -230), { s: 0.9, dir: -0.5, altura: 260, n: 12, seed: 8 });
    s += chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 9 });
    return out(V(s, 960, 500, lerp(1.1, 1.16, prog(t, T.joga, T.enche)), [tx, ty]), { vig: 1.4 });
  }
  // (c) a água sobe dentro do barco (os bancos somem), um tira água com o jarro e não adianta
  function scEnche(t) {
    const ag = lerp(0.38, 0.9, E.inOut(prog(t, T.enche, T.mem - 0.2)));
    const ph = (t - T.enche) * 4.2, sc = 0.5 + 0.5 * Math.sin(ph); // 0 = jarro na água, 1 = jarro jogando fora
    let s = fundoTempestade(t, { y: 470, bravo: 1, seed: 11 });
    const b = barcoBravo(t, { x: 920, y: 960, s: 0.85, bravo: 0.85, rk: 0.4, dy: 0.4, agua: ag, seedOnda: 6,
      gente: () => fig({ x: -300, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(4)), t, lean: lerp(24, 4, sc), face: medo(t, 4, 1, { look: [0.4, 0.6] }),
          armR: { to: L2([110, -110], [200, -430], sc), hand: 'fist', prop: jarroMao() }, armL: { to: L2([30, -120], [120, -380], sc), hand: 'fist', front: true } }).tudo +
        fig({ x: 300, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(0)), t, flip: true, face: medo(t, 0, 1, { look: [0.5, 0.6] }), armL: { to: [160, -420], hand: 'fist' }, armR: { to: [-60, -180], hand: 'open' } }).tudo +
        fig({ x: 700, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(3)), t, flip: true, lean: 14, face: medo(t, 3, 1, { look: [0.3, 0.8] }), armL: { to: [-60, -130], hand: 'open' }, armR: { to: [60, -120], hand: 'open', front: true } }).tudo });
    s += b.s;
    // a água que ele joga por cima da borda, no alto de cada braçada
    for (let n = 0; n < 4; n++) { const tt = T.enche + (PI / 2 + 2 * PI * n) / 4.2 - 0.08; s += respingo(t, tt, ...b.B.pos(-60, -580), { s: 0.7, dir: 0.8, altura: 200, n: 12, seed: 40 + n, dur: 0.8 }); }
    s += chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 10 });
    return out(V(s, 880, 540, lerp(1.15, 1.3, prog(t, T.enche, T.mem))), { vig: 1.4 });
  }

  // ================================================================ 25. memória: pescadores experientes, num dia de sol
  // (a) jogam a tarrafa com calma
  function scMemRede(t) {
    const tl = T.mem + 0.5, voo = E.out(prog(t, tl, tl + 1.3)), cai = prog(t, tl + 1.3, tl + 1.7);
    let s = ceu('dia', t, { solX: 1650, solY: 160 }) + montanhas(t, { y: 520, hora: 'dia', alto: 0.9 }) + marGal(t, { y: 520, bravo: 0.08, hora: 'dia', reflexo: 1650, seed: 31 });
    const B = barcoGal(t, { x: 820, y: 860, s: 0.6, rot: balanco(t, 0.08).rot, vela: 'enrolada', hora: 'dia', remos: true, remo: 40 });
    const ar = voo > 0.02 && voo < 0.98;
    const velho = fig({ x: 760, y: BARCO.PROA[1], s: 1, c: DISC(0), t, lean: lerp(-10, 12, E.out(prog(t, tl - 0.2, tl + 0.2))), face: calmo(t, 0, { look: [0.8, -0.1], curve: 0.4 }),
      armL: { to: L2([-150, -260], [190, -420], E.out(prog(t, tl - 0.2, tl + 0.2))), hand: 'open' }, armR: { to: L2([-120, -300], [200, -380], E.out(prog(t, tl - 0.2, tl + 0.2))), hand: 'open', front: true } });
    const outro = fig({ x: -320, y: BARCO.PISO + 120, s: 1, c: DISC(4), t, face: calmo(t, 4, { look: [0.8, -0.2], curve: 0.5 }), armR: { to: [130, -200], hand: 'fist' }, armL: { to: [100, -170], hand: 'fist', front: true } });
    s += B.tudo(outro.tudo + velho.tudo) + ondaFrente(t, { y: 860, bravo: 0.08, hora: 'dia', d: 0.6 });
    const [hx, hy] = B.pos(960, -470), alvo = [1520, 760];
    if (voo > 0.02) {
      const x = lerp(hx + 60, alvo[0], voo), y = lerp(hy - 40, alvo[1], voo) - Math.sin(voo * PI) * 260;
      s += cai < 0.99 ? OP(1 - cai, tarrafa(x, y + 40 * cai, 230, voo, hx, hy)) : '';
      if (cai > 0) s += `<ellipse cx="${alvo[0]}" cy="${alvo[1] + 30}" rx="${f1(240 + 120 * cai)}" ry="${f1(40 + 20 * cai)}" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="${r3(0.7 * (1 - cai * 0.6))}"/>`;
      if (ar || cai > 0) s += `<line x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(alvo[0])}" y2="${f1(alvo[1])}" stroke="#6A5A44" stroke-width="4" opacity="${r3(cai)}"/>`;
    }
    return memoria(V(s, 1050, 540, lerp(1.05, 1.12, prog(t, T.mem, T.mem2))), t, T.mem);
  }
  // (b) de perto: o mais velho puxa a rede cheia, tranquilo, olhando o mar que ele conhece
  function scMemPuxa(t) {
    const pu = 0.5 + 0.5 * Math.sin((t - T.mem2) * 3.2), sobe = E.inOut(prog(t, T.mem2, T.medo));
    let s = ceu('dia', t, { solX: 300, solY: 140 }) + montanhas(t, { y: 470, hora: 'dia', alto: 0.8 }) + marGal(t, { y: 470, bravo: 0.06, hora: 'dia', reflexo: 300, seed: 33 });
    const B = barcoGal(t, { x: 1250, y: 960, s: 1.0, rot: balanco(t, 0.06).rot * 0.5, vela: 'enrolada', hora: 'dia', remos: false });
    // as mãos dele na borda de perto, puxando a rede que sobe da água
    const mL = [-330, -250 - 40 * pu], mR = [-40, -250 - 40 * pu];
    const velho = fig({ x: -190, y: BARCO.PISO, s: 1, c: DISC(0), t, lean: 8 + 5 * pu, face: calmo(t, 0, { look: [0.1, 0.5], curve: 0.55, eyes: Math.sin(t * 1.3) > 0.6 ? 'feliz' : undefined }),
      armL: { to: [mL[0] + 190, mL[1] + 95], hand: 'fist', front: true }, armR: { to: [mR[0] + 190, mR[1] + 95], hand: 'fist', front: true } });
    const outro = fig({ x: 380, y: BARCO.PISO, s: 1, c: DISC(4), t, flip: true, face: calmo(t, 4, { look: [0.5, 0.3], curve: 0.5 }), armL: { to: [150, -250], hand: 'fist' }, armR: { to: [120, -200], hand: 'fist', front: true } });
    s += B.tras + B.dentro(outro.tudo + velho.tudo) + B.casco + B.frente;
    const [ax, ay] = B.pos(mL[0], mL[1]), [bx, by] = B.pos(mR[0], mR[1]);
    s += rede(ax, ay, bx, by, lerp(170, 120, sobe) + 20 * pu, 8, { id: 'b3rd' + (UID++), t, fs: 1.0, boias: true });
    s += ondaFrente(t, { y: 1000, bravo: 0.06, hora: 'dia', d: 0.75 });
    const [hx, hy] = B.pos(-200, -480);
    return memoria(V(s, hx + 80, hy + 170, lerp(1.25, 1.32, prog(t, T.mem2, T.medo))), t, T.mem2, { semClarao: true });
  }
  // ================================================================ 26. "Se eles acharam que iam morrer, não era exagero": o mais velho agarrado ao mastro
  function scMastro(t) {
    const tx0 = wt(26, "exaggerating", -0.1), I = luzRelampago(t, tRaio26), [tx, ty] = tremor(t, tRaio26, 14, 0.4), [ux, uy] = tremor(t, tx0 + 0.1, 12, 0.35);
    let s = fundoTempestade(t, { y: 520, bravo: 1, tRaio: tRaio26, raioX: 700, seed: 13 });
    const b = barcoBravo(t, { x: 900, y: 980, s: 0.9, bravo: 1, rk: 0.35, dy: 0.3, agua: 0.55, seedOnda: 12, d: 0.95,
      gente: () => fig({ x: 330, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(0)), t, flip: true, tilt: -5, lean: -4, face: medo(t, 0, 1, { look: [0.35, -0.35], wide: 1, sweat: true }),
        armL: { to: [190, -330], hand: 'fist', front: true }, armR: { to: [190, -250], hand: 'fist', front: true } }).tudo });
    s += b.s;
    const [mx, my] = b.B.pos(-300, -300);
    s += respingo(t, tx0, mx, my, { s: 2.0, dir: 0.3, altura: 620, n: 28, seed: 26 });
    s += chuva(t, { n: 240, ang: 24, op: 0.55, vel: 2700, seed: 26 }) + clarao(I, 0.5);
    const [hx, hy] = b.B.pos(300, -470);
    return out(V(s, hx - 60, hy + 60, lerp(1.45, 1.62, prog(t, T.medo, T.onde)), [tx + ux, ty + uy]), { vig: 1.45 });
  }
  // ================================================================ 27-30. a popa: onde Jesus estava
  // o barco visto de lado para a procura e a popa (proa à direita, popa à esquerda), com Jesus dormindo na popa
  function barcoPopa(t, o = {}) {
    return barcoBravo(t, { x: o.x ?? 1100, y: o.y ?? 900, s: o.s ?? 0.72, bravo: 0.95, rk: o.rk ?? 0.5, dy: o.dyk ?? 0.5, agua: o.agua ?? 0.6, lamp: 1, seedOnda: 14, d: o.d ?? 0.9,
      gente: () => jesusNaPopa(t, null, { face: o.face }) + (o.gente ? o.gente() : ''), depois: o.depois });
  }
  // 27. "E onde Jesus estava?": a câmera corre pelo barco, da proa à popa, através da chuva
  function scProcura(t) {
    const u = E.inOut(prog(t, T.onde + 0.15, T.popa + 0.05));
    let s = fundoTempestade(t, { y: 500, bravo: 1, seed: 15 });
    const gente = () => fig({ x: 820, y: BARCO.PROA[1], s: 1, c: MOLHADO(DISC(3)), t, flip: true, face: medo(t, 3, 1, { look: [0.5, 0] }), armL: { to: [60, -420], hand: 'open', front: true }, armR: { to: [130, -170], hand: 'fist' } }).tudo +
      fig({ x: 440, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, lean: -8, face: medo(t, 1, 1, { look: [-0.6, -0.6] }), armL: { to: [-170, -480], hand: 'fist' }, armR: { to: [-90, -400], hand: 'fist', front: true } }).tudo +
      fig({ x: -80, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(4)), t, lean: 20, face: medo(t, 4, 1, { look: [0.4, 0.6] }), armR: { to: [110, -110], hand: 'fist', prop: jarroMao() }, armL: { to: [30, -120], hand: 'fist', front: true } }).tudo;
    const b = barcoPopa(t, { x: 1100, y: 900, s: 0.72, gente });
    s += b.s + chuva(t, { n: 240, ang: 24, op: 0.55, vel: 2600, seed: 27 });
    const [ax, ay] = b.B.pos(760, -430), [bx, by] = b.B.pos(-700, -360);
    return out(V(s, lerp(ax, bx, u), lerp(ay, by, u), 1.9), { vig: 1.45 });
  }
  // 28. (a) "Na popa, a parte de trás do barco": a popa com a lamparina; Jesus deitado no convés
  function scPopa(t) {
    const u = prog(t, T.popa, T.dorme);
    let s = fundoTempestade(t, { y: 500, bravo: 1, seed: 15 });
    const b = barcoPopa(t, { x: 1100, y: 900, s: 0.72 });
    s += b.s + chuva(t, { n: 200, ang: 24, op: 0.5, vel: 2600, seed: 28 });
    const [bx, by] = b.B.pos(-700, -360);
    return out(V(s, lerp(bx, bx + 20, u), lerp(by, by + 10, u), zl(E.out(u), 1.9, 1.5)), { vig: 1.4 });
  }
  // (b) "dormindo com a cabeça apoiada num travesseiro": de perto, a cabeça na almofada
  function scTravesseiro(t) {
    const u = E.inOut(prog(t, T.dorme, T.ign));
    let s = fundoTempestade(t, { y: 420, bravo: 0.9, seed: 17 });
    const b = barcoPopa(t, { x: 1900, y: 1150, s: 1.5, rk: 0.3, dyk: 0.25, agua: 0.4, d: 0.95 });
    s += b.s + chuva(t, { n: 160, ang: 24, op: 0.4, vel: 2600, seed: 29 });
    const [ox, oy] = b.B.pos(-700, -330), [hx, hy] = b.B.pos(BARCO.TRAVESSEIRO[0], BARCO.TRAVESSEIRO[1] - 60);
    return out(V(s, lerp(ox, hx, u), lerp(oy, hy, u), zl(u, 1.0, 1.35)), { vig: 1.35 });
  }
  // 29. "Jesus não dormia porque ignorava o perigo": close, o relâmpago ilumina o rosto e ele não se mexe
  function scRelampago(t) {
    // o perigo em volta: o barco inteiro jogado, a água dentro, os discípulos lutando; ele dorme na popa
    const I = luzRelampago(t, tRaio29), [tx, ty] = tremor(t, tRaio29, 12, 0.4);
    let s = fundoTempestade(t, { y: 540, bravo: 1, tRaio: tRaio29, raioX: 1350, seed: 19 });
    const gente = () => fig({ x: 300, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(0)), t, flip: true, face: medo(t, 0, 1, { look: [-0.4, -0.4] }), armL: { to: [150, -300], hand: 'fist', front: true }, armR: { to: [150, -220], hand: 'fist', front: true } }).tudo +
      fig({ x: 620, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, lean: -8, face: medo(t, 1, 1, { look: [-0.6, -0.6] }), armL: { to: [-170, -480], hand: 'fist' }, armR: { to: [-90, -400], hand: 'fist', front: true } }).tudo +
      fig({ x: -230, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(4)), t, lean: 22, face: medo(t, 4, 1, { look: [0.4, 0.6] }), armR: { to: [110, -110], hand: 'fist', prop: jarroMao() }, armL: { to: [30, -120], hand: 'fist', front: true } }).tudo;
    const b = barcoPopa(t, { x: 1000, y: 860, s: 0.6, rk: 0.8, dyk: 0.8, agua: 0.65, gente });
    s += b.s + respingo(t, T.ign + 0.5, ...b.B.pos(900, -180), { s: 1.3, dir: 0.3, altura: 420, seed: 29 });
    s += chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 30 }) + clarao(I, 0.5);
    return out(V(s, lerp(900, 860, prog(t, T.ign, T.gov)), 560, lerp(1.0, 1.06, prog(t, T.ign, T.gov)), [tx, ty]), { vig: 1.4 });
  }
  // 30. (a) o rosto sereno: a tempestade atrás desfocada, a luz quente da lamparina, empurrão lento
  function scSereno(t) {
    const u = prog(t, T.gov, T.ondas);
    const b = barcoPopa(t, { x: 1900, y: 1150, s: 1.5, rk: 0.25, dyk: 0.2, agua: 0.4, d: 0.95 });
    const fundo = fundoTempestade(t, { y: 420, bravo: 0.9, seed: 19 }) + vento(t, { op: 0.4, ang: 8, seed: 30, y0: 0, y1: 700 });
    let s = desfoca(fundo, 'jzBlur16') + b.s;
    const [lx, ly] = b.B.pos(BARCO.LAMP[0] + 60, BARCO.LAMP[1]);
    s += brilho(lx + 260, ly + 140, 700, 0.25 + 0.04 * Math.sin(t * 9));
    s += desfoca(chuva(t, { n: 120, ang: 24, op: 0.35, vel: 2600, seed: 31 }), 'jzBlur3');
    const [hx, hy] = b.B.pos(-960, -390);
    return out(V(s, hx + 60, hy + 20, zl(u, 2.0, 2.2)), { vig: 1.5 });
  }
  // (b) "não perde o sono por causa das ondas": a onda estoura na popa, a água cai sobre ele, e ele dorme
  function scOnda(t) {
    const to = wt(30, "waves", -0.1), [tx, ty] = tremor(t, to + 0.1, 12, 0.4);
    let s = fundoTempestade(t, { y: 460, bravo: 1, seed: 21 });
    const b = barcoPopa(t, { x: 1500, y: 1000, s: 1.05, rk: 0.4, dyk: 0.35, agua: 0.5, d: 0.92 });
    s += b.s;
    s += respingo(t, to, ...b.B.pos(-1300, -230), { s: 2.0, dir: -0.25, altura: 560, n: 28, seed: 30 }) + respingo(t, to + 0.12, ...b.B.pos(-480, -210), { s: 1.2, dir: 0.45, altura: 380, n: 16, seed: 31 });
    s += chuva(t, { n: 200, ang: 24, op: 0.5, vel: 2600, seed: 32 });
    const [hx, hy] = b.B.pos(-780, -360);
    return out(V(s, hx + 80, hy - 20, lerp(1.35, 1.25, E.inOut(prog(t, T.ondas, T.fim))), [tx, ty]), { vig: 1.45 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.lago, f: scCartao, ref: null, cut: true },
    { a: T.lago, b: T.vale, f: scLago, ref: null, cut: true },
    { a: T.vale, b: T.nasce, f: scVale, ref: null, cut: true },
    { a: T.nasce, b: T.vend, f: scNasce, ref: null, cut: true },
    { a: T.vend, b: T.bate, f: scVendaval, ref: 'Mark 4:37', cut: true },
    { a: T.bate, b: T.joga, f: scOndas, ref: null, cut: true },
    { a: T.joga, b: T.enche, f: scEntra, ref: null, cut: true },
    { a: T.enche, b: T.mem, f: scEnche, ref: null, cut: true },
    { a: T.mem, b: T.mem2, f: scMemRede, ref: null, cut: true },
    { a: T.mem2, b: T.medo, f: scMemPuxa, ref: null, cut: true },
    { a: T.medo, b: T.onde, f: scMastro, ref: null, cut: true },
    { a: T.onde, b: T.popa, f: scProcura, ref: null, cut: true },
    { a: T.popa, b: T.dorme, f: scPopa, ref: 'Mark 4:38', cut: true },
    { a: T.dorme, b: T.ign, f: scTravesseiro, ref: null, cut: true },
    { a: T.ign, b: T.gov, f: scRelampago, ref: null, cut: true },
    { a: T.gov, b: T.ondas, f: scSereno, ref: null, cut: true },
    { a: T.ondas, b: T.fim, f: scOnda, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const som = [
    [at(20) + 0.3, 'tambor', 0.55],                                                        // o selo da 2ª resposta
    [T.lago, 'brisa', 0.3, T.vale - T.lago],
    [T.vale, 'vento_a', 0.45, T.vend - T.vale], [T.vale + 0.2, 'whoosh2', 0.3],
    [fim(22) - 2.3, 'riser', 0.35], [tRaio22, 'trovao', 0.35],
    // a tempestade: chuva e vento até a memória, e de novo depois dela
    [wt(23, "Suddenly"), 'chuva', 0.45, T.mem - wt(23, "Suddenly")], [wt(23, "Suddenly"), 'vento_a', 0.55, T.mem - wt(23, "Suddenly")],
    [wt(23, "Suddenly"), 'pano', 0.55], [wt(23, "Suddenly") + 0.15, 'agua', 0.35],
    [tRaio23, 'slam', 0.5], [tRaio23, 'trovao', 0.85],                                     // o raio na pausa
    [wt(24, "waves", 0.05), 'baque', 0.45], [wt(24, "waves", 0.05), 'agua', 0.45],
    [wt(24, "breaking", -0.05), 'baque', 0.5], [wt(24, "breaking", -0.05), 'agua', 0.5],
    [tCrista, 'agua', 0.6], [tCrista, 'baque', 0.4], [T.enche, 'agua', 0.3, T.mem - T.enche],
    [T.mem, 'projetor', 0.3], [T.mem, 'passaros', 0.3, T.medo - T.mem], [T.mem + 0.45, 'whoosh2', 0.3], [T.mem + 1.8, 'agua', 0.3],
    [T.medo, 'chuva', 0.45, T.fim - T.medo], [T.medo, 'vento_a', 0.5, T.fim - T.medo],
    [tRaio26, 'trovao', 0.7], [wt(26, "die"), 'coracao', 0.4], [wt(26, "exaggerating", -0.1), 'baque', 0.45], [wt(26, "exaggerating", -0.1), 'agua', 0.5],
    [T.onde + 0.1, 'whoosh2', 0.45],
    [T.popa + 0.1, 'sino_grave', 0.3],
    [tRaio29, 'trovao', 0.65], [T.ign + 0.6, 'agua', 0.35],
    [wt(30, "waves", -0.1), 'baque', 0.45], [wt(30, "waves", -0.1), 'agua', 0.55],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 4
// Bloco 4: a pausa rápida, com a chamada do app (frases 31 a 34; texto aprovado pelo Giovanni em 2026-12-04). De
// LIMITES[3] (at(31)) a LIMITES[4] (at(35)). Mesmo desenho da pausa aprovada em me-afastei-de-deus (cenas/5.js).
// Planos: a última cena do bloco 3 (Jesus dormindo) congela com o sinal de pausa; a pessoa de hoje, de dia, na sala,
// tira o celular do bolso; o celular de perto, com o app PregaAI montando o plano de leitura; o celular de lado e o
// símbolo de link ("o link tá na descrição", e na versão do TikTok "na bio": o desenho serve para as duas); o
// pergaminho com os selos 1 e 2 e os lugares vazios do 3 e do 4, que batem em "grito" e em "pergunta".
const BLOCO_4 = (() => {
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(Math.min(1, op))}"/>` : '');
  // A sala de dia: parede clara, janela com o céu, uma planta, o sofá. Chão a partir de y 820.
  function sala(t) {
    let s = rect(-600, -500, 3120, 1400, '#E8DCCB') + rect(-600, 820, 3120, 800, '#B98A62') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#9A6E4A" stroke-width="4" opacity="0.6"/>`;
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="#BFE0F8" ${stk(7)}/><line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>` + cloud(1390 + Math.sin(t * 0.3) * 20, 260, 0.5);
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#C9744A" ${stk(5)}/>` + brilho(1490, 370, 420, 0.25, 'jzGlowW');
    s += `<path d="M 240 820 L 270 690 L 350 690 L 380 820 Z" fill="#C46A3A" ${stk(5)}/>` + [[-30, -120], [10, -150], [40, -110], [-50, -90], [60, -80]].map(([dx, dy], i) => `<ellipse cx="${310 + dx}" cy="${680 + dy * 0.6}" rx="26" ry="60" fill="${i % 2 ? '#6E8A4E' : '#7E9A5A'}" ${stk(4)} transform="rotate(${dx * 0.6} ${310 + dx} ${680 + dy * 0.6})"/>`).join('');
    s += `<rect x="560" y="560" width="900" height="200" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="520" y="660" width="980" height="180" rx="36" fill="#6A8A9E" ${stk(7)}/>` +
      `<rect x="500" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="1400" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/>` + rect(560, 840, 30, 50, '#3A2A22', stk(4)) + rect(1430, 840, 30, 50, '#3A2A22', stk(4));
    return s;
  }
  // a tela do app: o peixe e o nome, "Seu plano" e os dias do plano marcando, um a um, a partir de t0
  function telaApp(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    const lg = E.out(prog(lt, 0, 0.4));
    g += `<g opacity="${r3(lg)}"><svg x="-54" y="-118" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg><svg x="-16" y="-115" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(C.ink)}</svg></g>`;
    g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Your plan</text>`;
    for (let i = 0; i < 5; i++) {
      const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
      if (k <= 0) continue;
      g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
        `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
        `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
    }
    return g;
  }

  // ---------------------------------------------------------------- 31. "Mas antes, uma pausa rápida."
  // A última cena do bloco 3 congela, perde a cor e escurece; o sinal de pausa entra no meio com um estalo.
  function scPausa(t) {
    const t0 = LIMITES[3], congela = typeof BLOCO_3 === 'undefined' ? null : BLOCO_3.cenas.find((c) => c.a <= t0 - 0.05 && c.b > t0 - 0.05);
    const k = E.out(prog(t, t0, t0 + 0.35)), ic = EZ.over(prog(t, t0 + 0.15, t0 + 0.45));
    const fundo = congela ? congela.f(t0 - 0.05).svg : '';
    let s = `<g filter="url(#jzSepia)">${fundo}</g>` + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic)})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: s, html: '' };
  }

  // ---------------------------------------------------------------- 32. o celular e o app
  // Plano médio: na sala, ele tira o celular do bolso e olha; corte para o celular de perto, com o plano montando.
  const T32 = wt(32, "app") - 0.2;
  function scSofa(t) {
    const tira = E.inOut(prog(t, at(32), at(32) + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)]; // o celular fica na altura do peito, abaixo do queixo
    s += fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } }).tudo;
    return out(cam(s, 1000, 560, 1.15 + 0.08 * prog(t, at(32), T32)), { vig: 0.9 });
  }
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T32 + 0.1));
    return out(cam(s, 960, 520, 1 + 0.05 * prog(t, T32, at(33))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 33. "O link tá na descrição." (TikTok: "na bio.")
  // A mão com o celular vai para a esquerda e encolhe; à direita, o símbolo de link (dois elos) entra com um estalo e
  // pulsa. Sem seta: o mesmo desenho serve para a descrição do YouTube e para a bio do TikTok.
  function elos(op) {
    const elo = (rot) => `<g transform="rotate(${rot})"><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${OL}" stroke-width="58"/><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${C.b500}" stroke-width="34"/></g>`;
    return OP(op, `<g transform="rotate(-35)"><g transform="translate(-50 0)">${elo(0)}</g><g transform="translate(50 0) rotate(180)">${elo(0)}</g></g>`);
  }
  function scLink(t) {
    const t0 = at(33), vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.25, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.65, t0 + 0.9));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 640, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, T32 + 0.1));
    if (lk > 0.01) s += brilho(1370, 470, 380, 0.55 * clamp(lk)) + G(1370, 470, lk * pulsa, elos(clamp(lk * 2)));
    return out(s, { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 34. "Agora faltam duas respostas..."
  // O pergaminho de Marcos 4 na mesa, com os selos 1 e 2 e os lugares vazios do 3 e do 4 (círculos tracejados);
  // o selo 3 bate em "grito" (um relâmpago curto no fundo) e o 4 em "pergunta". A câmera desce devagar até os selos.
  function mesa(t) {
    let s = rect(-600, -500, 3120, 2100, '#2E1F16');
    for (let i = 0; i < 12; i++) s += `<path d="M -600 ${i * 160 - 300} C 300 ${i * 160 - 340} 1500 ${i * 160 - 260} 2520 ${i * 160 - 310}" stroke="#23170F" stroke-width="7" fill="none" opacity="0.7"/>`;
    return s + brilho(960, 470, 1100, 0.32 + 0.03 * Math.sin(t * 3)) + ciscos(t, -200, -200, 2300, 1400, 24, 3, '#F6D9A0');
  }
  const PY = 430, T34 = { g: wt(34, "cry", -0.12), p: wt(34, "question", -0.12) };
  function scDuas(t) {
    const p3 = prog(t, T34.g, T34.g + 0.5), p4 = prog(t, T34.p, T34.p + 0.5);
    const seloPos = (i) => [-330 + i * 220, 292];
    let s = mesa(t) + pergaminhoMarcos(t, { y: PY, selos: 2 + p3 + (p3 >= 1 ? p4 : 0), seloS: 0.55 });
    // os lugares vazios do 3 e do 4, que somem quando o selo bate
    for (const [i, p] of [[2, p3], [3, p4]]) {
      const [x, y] = seloPos(i), op = 1 - clamp(p * 3);
      if (op > 0.01) s += `<circle cx="${960 + x}" cy="${PY + y}" r="66" fill="#000" opacity="${r3(0.18 * op)}"/><circle cx="${960 + x}" cy="${PY + y}" r="66" fill="none" stroke="#E4B750" stroke-width="6" stroke-dasharray="14 12" opacity="${r3(0.85 * op * (0.75 + 0.25 * Math.sin(t * 5 + i)))}"/>`;
    }
    const z = lerp(1.0, 1.16, E.inOut(prog(t, at(34), LIMITES[4]))), cy = lerp(470, 560, E.inOut(prog(t, at(34), LIMITES[4])));
    const sh = [tremor(t, T34.g + 0.15, 7, 0.3), tremor(t, T34.p + 0.15, 7, 0.3)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    const fl = clamp(1 - prog(t, T34.g + 0.1, T34.g + 0.45)) * (t >= T34.g + 0.1 ? 1 : 0);
    return out(V(s, 960, cy, z, sh) + (fl > 0.01 ? `<rect width="${W}" height="${H}" fill="#E6EEFF" opacity="${r3(0.22 * fl)}"/>` : ''), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[3], b: at(32), f: scPausa, ref: null, cut: true, dark: true },
    { a: at(32), b: T32, f: scSofa, ref: null, cut: true },
    { a: T32, b: at(33), f: scTela, ref: null, cut: true, dark: true },
    { a: at(33), b: at(34), f: scLink, ref: null, dark: true },
    { a: at(34), b: LIMITES[4], f: scDuas, ref: null, cut: true, dark: true },
  ];
  const som = [
    [LIMITES[3] + 0.15, 'sugada', 0.3], [LIMITES[3] + 0.3, 'toque', 0.5],
    [at(32) + 0.1, 'pano', 0.35], [at(32) + 0.7, 'toque', 0.4],
    [T32, 'whoosh2', 0.35], [T32 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T32 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(33) + 0.05, 'whoosh2', 0.3], [at(33) + 0.3, 'toque', 0.45],
    [at(34) + 0.05, 'whoosh2', 0.3], [T34.g + 0.12, 'carimbo', 0.5], [T34.g + 0.15, 'trovao', 0.22], [T34.p + 0.12, 'carimbo', 0.5],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 5
// Bloco 5: a 3ª resposta, "O grito" (frases 35 a 43; de LIMITES[4] a LIMITES[5]). Marcos 4:37-38.
// Planos: o cartão da 3ª resposta; a montagem do pânico (os discípulos desesperados no barco, a água subindo até os
// joelhos, a vela rasgando, e o corte para Jesus dormindo); eles vão pela água até a popa, sacodem Jesus, e o mais velho
// grita "Mestre, não te importas que morramos?" (boca a partir de "Mestre"); o cartão do versículo; o close dele,
// ofegante; os discípulos em volta de Jesus; o dedo apontado para o peito de Jesus; o grito visto de baixo, do lugar de
// Jesus (boca a partir de "Você"); a pessoa de hoje no quarto, com o celular apagado, olhando para cima.
const BLOCO_5 = (() => {
  // ================================================================ utilidades (as mesmas do bloco 3)
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(Math.min(1, op))}"/>` : '');
  const clarao = (I, k = 0.4) => (I > 0.01 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#E6EEFF" opacity="${r3(I * k)}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  // rostos (boca sempre fechada; só quem fala a frase entre aspas abre)
  const medo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), wide: 0.85 * k, brow: [[-0.75 * k, 0.55 * k], [-0.75 * k, 0.55 * k]], curve: -0.45 * k, mw: 22, ...o });
  const revolta = (t, seed, o = {}) => ({ blink: piscar(t, seed), wide: 0.35, lid: 0.25, brow: [[1.1, -0.1], [1.1, -0.1]], curve: -0.6, mw: 24, ...o });
  // Jesus acordado, deitado: olhos abertos, rosto calmo
  const acordado = (t, o = {}) => ({ blink: piscar(t, 7), brow: [[-0.05, 0.1], [-0.05, 0.1]], curve: 0.12, ...o });

  // ================================================================ tempos
  const T = {
    cap: LIMITES[4], panico: at(36), agua: wt(36, "water", -0.25), vela: wt(36, "wind", -0.2), dorme: wt(36, "and", -0.2),
    corre: at(37), sacode: wt(37, "woke", -0.2), grito: wt(37, "Teacher", -0.3), verso: at(38), fecha: at(39),
    volta: at(40), dedo: at(41), voce: at(42), hoje: at(43), tela: wt(43, "our", -0.4), olha: wt(43, "silence", -0.3), fim: LIMITES[5],
  };
  const tRasga = wt(36, "tearing"), tSacode = wt(37, "woke"), tAcorda = wt(37, "said");
  const tRaio33 = wt(37, "perishing", -0.05), tRaio38 = wt(42, "die", -0.05);
  const tAponta = wt(41, "accused"), tCoracao = wt(41, "heart");
  const tLonge39 = wt(43, "problem"), tRaio39 = wt(43, "God's", -0.15);

  // ================================================================ peças deste bloco
  // céu e mar da tempestade (de fundo), com o relâmpago atrás do mar
  function fundoTempestade(t, o = {}) {
    const Y = o.y ?? 560, fl = o.tRaio != null ? luzRelampago(t, o.tRaio) : 0;
    let s = ceuTempestade(t, { y: Y, flash: fl, vento: o.vento ?? 110, seed: o.seed });
    if (o.tRaio != null) s += relampago(t, o.tRaio, { x: o.raioX ?? 520, y1: Y + 10, flash: 0.35, raio: o.raio });
    s += marGal(t, { y: Y, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed });
    return s;
  }
  // o barco no mar bravo (como no bloco 3): devolve { s, B, y }
  function barcoBravo(t, o) {
    const bl = balanco(t, o.bravo ?? 1, o.fase || 0), y = o.y + bl.dy * (o.dy ?? 1);
    const B = barcoGal(t, { x: o.x, y, s: o.s, rot: bl.rot * (o.rk ?? 1) + (o.rot || 0), vela: o.vela || 'batendo', rasgo: o.rasgo, vento: 1, agua: o.agua || 0,
      hora: 'tempestade', remos: false, lamparina: o.lamp, flip: o.flip });
    let s = B.tras + (o.gente ? B.dentro(o.gente(B)) : '') + B.casco + B.frente;
    if (o.depois) s += B.dentro(o.depois(B));
    if (o.onda !== false) s += ondaFrente(t, { y: y + 24, bravo: o.bravo ?? 1, hora: 'tempestade', d: o.d ?? 0.85, altura: o.altura ?? 1, seed: o.seedOnda });
    return { s, B, y };
  }
  // o barco com a lamparina acesa e Jesus na popa (o.jesus: as opções do jesusNaPopa: face, sacode)
  function barcoPopa(t, o = {}) {
    return barcoBravo(t, { x: o.x ?? 1100, y: o.y ?? 900, s: o.s ?? 0.72, bravo: o.bravo ?? 0.95, rk: o.rk ?? 0.5, dy: o.dyk ?? 0.5, agua: o.agua ?? 0.7, lamp: 1, seedOnda: o.seedOnda ?? 14, d: o.d ?? 0.9,
      vela: o.vela, rasgo: o.rasgo, gente: () => jesusNaPopa(t, null, o.jesus || {}) + (o.gente ? o.gente() : ''), depois: o.depois });
  }
  // jarro de barro na mão (prop do braço) e o jarro boiando
  const jarroMao = () => (x, y, a) => G(x + Math.cos(a) * 30, y + Math.sin(a) * 30, 1.2, `<path d="M -34 -40 Q -46 10 -22 40 L 22 40 Q 46 10 34 -40 Z" fill="#D39A62" ${stk(5)}/><ellipse cx="0" cy="-40" rx="36" ry="10" fill="#6A3A22" ${stk(4)}/>`, (a * 180) / PI - 90);
  const jarroBoia = (x, y, rot) => G(x, y, 1.3, `<path d="M -34 -40 Q -46 10 -22 40 L 22 40 Q 46 10 34 -40 Z" fill="#B98456" ${stk(5)}/><ellipse cx="0" cy="-40" rx="36" ry="10" fill="#5A3020" ${stk(4)}/>`, rot);
  // o celular na mão (prop): tela apagada, ou acesa (lit 0 a 1) e vazia
  const telaCel = (lit) => (lit > 0.99 ? '' : `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#0E0E14" opacity="${r3(1 - lit)}"/>`);
  const celMao = (lit = 0) => (x, y) => celular(x - 6, y - 52, 0.34, telaCel(lit), 0);
  // o braço que acusa, sozinho, entrando de fora do quadro (coordenadas de quem chama): a manga de (ox, oy) ao punho
  // (wx, wy) e o dedo apontado para (fx, fy)
  function bracoAcusa(ox, oy, wx, wy, fx, fy, c) {
    const a = Math.atan2(fy - wy, fx - wx), dx = Math.cos(a), dy = Math.sin(a), hx = wx + dx * 40, hy = wy + dy * 40;
    let g = `<path d="M ${f1(ox)} ${f1(oy)} L ${f1(wx)} ${f1(wy)}" stroke="${OL}" stroke-width="96" stroke-linecap="round"/><path d="M ${f1(ox)} ${f1(oy)} L ${f1(wx)} ${f1(wy)}" stroke="${c.robe}" stroke-width="82" stroke-linecap="round"/>`;
    g += `<path d="M ${f1(ox + dx * 40)} ${f1(oy + dy * 40 - 18)} L ${f1(wx - dx * 60)} ${f1(wy - dy * 60 - 18)}" stroke="${shade(c.robe, 1.25)}" stroke-width="10" stroke-linecap="round" opacity="0.5"/>`;
    g += `<line x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(hx + dx * 100)}" y2="${f1(hy + dy * 100)}" stroke="${OL}" stroke-width="34" stroke-linecap="round"/>`;
    g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="42" fill="${c.skin}" ${stk(6)}/>`;
    g += `<line x1="${f1(hx + dx * 30)}" y1="${f1(hy + dy * 30)}" x2="${f1(hx + dx * 100)}" y2="${f1(hy + dy * 100)}" stroke="${c.skin}" stroke-width="22" stroke-linecap="round"/>`;
    g += `<path d="M ${f1(hx - dy * 22 - dx * 8)} ${f1(hy + dx * 22 - dy * 8)} q ${f1(dx * 14)} ${f1(dy * 14)} ${f1(dx * 26 - dy * 4)} ${f1(dy * 26 + dx * 4)}" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
    return g;
  }
  // o mastro e a vela rasgada vistos de baixo (o fundo do plano do grito, frase 42)
  function mastroDeBaixo(t) {
    const sw = Math.sin(t * 1.3) * 3;
    let g = `<g transform="rotate(${f1(sw)} 1500 1300)">`;
    g += `<path d="M 1470 1300 L 1440 -200 L 1500 -200 L 1540 1300 Z" fill="#4A3426" ${stk(6)}/><path d="M 1490 1300 L 1462 -200" stroke="#2E2018" stroke-width="8"/>`;
    g += `<path d="M 1460 40 C 1300 ${f1(120 + Math.sin(t * 9) * 30)} 1060 ${f1(60 + Math.sin(t * 7) * 40)} 900 ${f1(130 + Math.sin(t * 11) * 30)} L 980 ${f1(330 + Math.sin(t * 8) * 30)} C 1120 ${f1(300 + Math.sin(t * 10) * 30)} 1300 ${f1(340 + Math.sin(t * 6) * 20)} 1450 300 Z" fill="#7C7468" ${stk(6)}/>`;
    g += `</g>`;
    return g;
  }

  // ================================================================ 31. o cartão da 3ª resposta
  const scCartao = (t) => capitulo(t, at(35), 3, 'The cry');

  // ================================================================ 32. a montagem do pânico
  // (a) "O pânico tomou conta": o barco cheio de gente desesperada, a câmera inclinada e balançando
  function scPanico(t) {
    const [tx, ty] = tremor(t, T.panico + 0.75, 12, 0.4), inc = 3.5 * Math.sin(t * 1.6) - 2;
    const sob = Math.sin(t * 6), tira = 0.5 + 0.5 * Math.sin((t - T.panico) * 4.2);
    let s = fundoTempestade(t, { y: 500, bravo: 1, seed: 41 });
    const gente = () =>
      fig({ x: -470, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(4)), t, lean: lerp(24, 6, tira), face: medo(t, 4, 1, { look: [0.4, 0.6] }),
        armR: { to: L2([110, -110], [200, -430], tira), hand: 'fist', prop: jarroMao() }, armL: { to: L2([30, -120], [120, -380], tira), hand: 'fist', front: true } }).tudo +
      fig({ x: -90, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: 4 * sob, face: medo(t, 2, 1, { look: [0.2, -0.8] }),
        armL: { to: [-70, -470], hand: 'open', front: true }, armR: { to: [80, -480], hand: 'open', front: true } }).tudo +
      fig({ x: 380, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, lean: -10 - 4 * sob, face: medo(t, 1, 1, { look: [-0.6, -0.6] }),
        armL: { to: [-170, -480 + 20 * sob], hand: 'fist' }, armR: { to: [-90, -400 + 20 * sob], hand: 'fist', front: true } }).tudo +
      fig({ x: 760, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(3)), t, flip: true, lean: 12, face: medo(t, 3, 1, { look: [0.5, 0.7] }),
        armL: { to: [-150, -170], hand: 'fist' }, armR: { to: [130, -170], hand: 'fist', front: true } }).tudo;
    const b = barcoBravo(t, { x: 960, y: 960, s: 0.8, bravo: 1, rk: 0.7, agua: lerp(0.5, 0.62, prog(t, T.panico, T.agua)), gente, seedOnda: 41, vela: 'batendo' });
    s += b.s + respingo(t, T.panico + 0.75, ...b.B.pos(-1120, -170), { s: 1.3, dir: -0.6, altura: 380, n: 22, seed: 41 });
    s += vento(t, { op: 0.4, ang: 10, seed: 41, sp: 2200 }) + chuva(t, { n: 240, ang: 24, op: 0.55, vel: 2600, seed: 41 });
    const cena = V(s, 960, 520, 1.2, [tx, ty]);
    return out(`<g transform="rotate(${f1(inc)} 960 540)">${cena}</g>`, { vig: 1.45 });
  }
  // (b) "a água subindo": de perto, a água passa dos joelhos, cobre o banco e um jarro boia
  function scAgua(t) {
    const u = E.inOut(prog(t, T.agua - 0.1, T.vela + 0.15)), ag = lerp(0.42, 0.9, u), yw = lerp(-140, -318, ag);
    let s = fundoTempestade(t, { y: 330, bravo: 1, seed: 43 });
    const b = barcoBravo(t, { x: 1180, y: 1010, s: 1.5, bravo: 0.9, rk: 0.25, dy: 0.25, agua: ag, seedOnda: 43, d: 0.95,
      gente: () => fig({ x: -260, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: 5, face: medo(t, 2, 1, { look: [0.1, 0.9] }),
        armL: { to: [-170, -250], hand: 'open' }, armR: { to: [170, -260], hand: 'open' } }).tudo,
      depois: () => jarroBoia(160 + 40 * Math.sin(t * 1.1), yw - 6 + 7 * Math.sin(t * 3.1), 78 + 12 * Math.sin(t * 2.2)) });
    s += b.s + respingo(t, T.agua + 0.35, ...b.B.pos(420, -230), { s: 1.0, dir: -0.3, altura: 260, n: 16, seed: 43 });
    s += chuva(t, { n: 180, ang: 24, op: 0.5, vel: 2600, seed: 43 });
    const [cx, cy] = b.B.pos(-220, -330);
    return out(V(s, cx, cy, 1.0), { vig: 1.45 });
  }
  // (c) "o vento rasgando a vela": de baixo, a vela batendo se rasga no meio
  function scVela(t) {
    const rg = E.out(prog(t, tRasga - 0.05, tRasga + 0.45)), [tx, ty] = tremor(t, tRasga, 14, 0.4);
    let s = fundoTempestade(t, { y: 900, bravo: 1, seed: 45 });
    const b = barcoBravo(t, { x: 900, y: 1350, s: 0.8, bravo: 1, rk: 0.6, dy: 0.5, vela: 'rasgada', rasgo: rg, agua: 0.8, seedOnda: 45,
      gente: () => fig({ x: 330, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(1)), t, flip: true, face: medo(t, 1, 1, { look: [-0.4, -0.9], wide: 1 }),
        armL: { to: [-60, -440], hand: 'open', front: true }, armR: { to: [110, -200], hand: 'fist' } }).tudo });
    s += b.s + vento(t, { op: 0.55, ang: 8, seed: 45, sp: 2400 }) + chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 45 });
    return out(V(s, 1010, 760, lerp(1.22, 1.3, prog(t, T.vela, T.dorme)), [tx, ty]), { vig: 1.4 });
  }
  // (d) "e Jesus dormindo": corte seco para a popa; ele dorme, a lamparina balança
  function scDorme(t) {
    const u = E.inOut(prog(t, T.dorme, T.corre));
    let s = fundoTempestade(t, { y: 420, bravo: 0.9, seed: 47 });
    const b = barcoPopa(t, { x: 1700, y: 1080, s: 1.25, rk: 0.3, dyk: 0.25, agua: 0.8, d: 0.95, seedOnda: 47 });
    const [lx, ly] = b.B.pos(BARCO.LAMP[0] + 60, BARCO.LAMP[1]);
    s += b.s + brilho(lx + 200, ly + 120, 560, 0.2 + 0.04 * Math.sin(t * 9));
    s += chuva(t, { n: 160, ang: 24, op: 0.45, vel: 2600, seed: 47 });
    const [hx, hy] = b.B.pos(-900, -380);
    return out(V(s, hx + 40, hy + 10, zl(u, 1.3, 1.45)), { vig: 1.5 });
  }

  // ================================================================ 33. eles vão até a popa, sacodem Jesus e gritam
  // (a) "Eles correram até a popa": três discípulos atravessam a água dentro do barco, rumo à popa; a câmera vai junto
  function scCorrem(t) {
    const u = E.inOut(prog(t, T.corre, T.sacode + 0.2)), w = (t - T.corre) * 8;
    let s = fundoTempestade(t, { y: 500, bravo: 1, seed: 49 });
    const anda = (c, x0, x1, sd, fase) => fig({ x: lerp(x0, x1, u), y: BARCO.PISO, s: 1, c: MOLHADO(DISC(c)), t, flip: true, walk: w + fase, lean: -10,
      face: medo(t, sd, 1, { look: [-0.7, 0] }), armL: { to: [-170 + 30 * Math.sin(w + fase), -300], hand: 'open', front: true }, armR: { to: [120, -230 + 30 * Math.sin(w + fase)], hand: 'open' } }).tudo;
    const b = barcoPopa(t, { x: 1150, y: 900, s: 0.72, agua: 0.72, seedOnda: 49, gente: () => anda(1, 820, 160, 1, 2.1) + anda(2, 560, -140, 2, 1.0) + anda(0, 330, -420, 0, 0) });
    s += b.s + chuva(t, { n: 240, ang: 24, op: 0.55, vel: 2600, seed: 49 });
    const [ax, ay] = b.B.pos(380, -400), [bx, by] = b.B.pos(-480, -390);
    return out(V(s, lerp(ax, bx, u), lerp(ay, by, u), 1.5), { vig: 1.45 });
  }
  // (b) "sacudiram Jesus": o mais velho, encharcado, sacode Jesus pelo ombro; outro puxa o manto; Jesus abre os olhos
  function scSacode(t) {
    const k = E.out(prog(t, tSacode - 0.1, tSacode + 0.15)), sx = Math.sin(t * 31) * 10 * k, sy = Math.cos(t * 27) * 6 * k;
    const abre = E.out(prog(t, tAcorda - 0.1, tAcorda + 0.3));
    const [px, py] = BARCO.POPA, om = BARCO.OMBRO;
    const velho = fig({ x: px, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: -14, face: medo(t, 0, 1, { look: [-0.7, 0.3], wide: 0.9 }),
      armL: { to: [om[0] - px + sx, om[1] - py + sy], hand: 'open' }, armR: { to: [om[0] - px + 90 + sx, om[1] - py + 40 + sy], hand: 'open' } }).tudo;
    const outro = fig({ x: -330, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(2)), t, lean: -18, face: medo(t, 2, 1, { look: [-0.8, 0.2] }),
      armL: { to: [-230 + sx, -220 + sy], hand: 'fist' }, armR: { to: [-170 + sx, -210 + sy], hand: 'fist', front: true } }).tudo;
    let s = fundoTempestade(t, { y: 520, bravo: 0.9, seed: 51 });
    const b = barcoPopa(t, { x: 1500, y: 1010, s: 1.0, rk: 0.4, dyk: 0.4, agua: 0.6, d: 0.95, seedOnda: 51,
      jesus: { sacode: k, face: abre > 0.02 ? acordado(t, { blink: 1 - abre, look: [0.5, 0.7] }) : undefined }, gente: () => outro + velho });
    s += b.s + chuva(t, { n: 180, ang: 24, op: 0.5, vel: 2600, seed: 51 });
    const [cx, cy] = b.B.pos(-760, -420);
    return out(V(s, cx, cy, lerp(1.35, 1.45, prog(t, T.sacode, T.grito))), { vig: 1.45 });
  }
  // (c) "Mestre, não te importas que morramos?": de perto, o mais velho grita para Jesus (a boca a partir de "Mestre");
  // o relâmpago em "morramos"
  function scGrito(t) {
    const boca = falaEntre(t, wt(37, "Teacher"), fim(37)), I = luzRelampago(t, tRaio33), [tx, ty] = tremor(t, tRaio33, 10, 0.35);
    const [px, py] = BARCO.POPA, om = BARCO.OMBRO;
    const velho = fig({ x: px, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: -12 + 2 * Math.sin(t * 5), face: { blink: piscar(t, 0), wide: 0.9, brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: -0.3, mw: 30, open: boca, look: [-0.7, 0.35], sweat: true },
      armL: { to: [om[0] - px, om[1] - py], hand: 'open' }, armR: { to: [230, -400 + 30 * Math.sin(t * 4)], hand: 'open' } }).tudo;
    let s = fundoTempestade(t, { y: 560, bravo: 0.9, seed: 53, tRaio: tRaio33, raioX: 1300 });
    const b = barcoPopa(t, { x: 1500, y: 1060, s: 1.2, rk: 0.3, dyk: 0.3, agua: 0.6, d: 0.95, seedOnda: 53, jesus: { face: acordado(t, { look: [0.7, 0.6] }) }, gente: () => velho });
    s += b.s + chuva(t, { n: 200, ang: 24, op: 0.5, vel: 2600, seed: 53 }) + clarao(I, 0.45);
    const [cx, cy] = b.B.pos(-760, -440);
    return out(V(s, cx + 30, cy, lerp(1.6, 1.75, prog(t, T.grito, T.verso)), [tx, ty]), { vig: 1.5 });
  }

  // ================================================================ 34. "Repara no peso dessa frase": o versículo, palavra por palavra
  const scVerso = (t) => cartaoVersiculo(t, at(38), "Teacher, don't You care | that we are perishing?", 'MARK 4:38 · BSB', { passo: 0.2 });

  // ================================================================ 35. "Eles não pediram o milagre": o close do que gritou, ofegante
  function scOfega(t) {
    const resp = Math.sin((t - T.fecha) * 8);
    let s = desfoca(fundoTempestade(t, { y: 760, bravo: 1, seed: 55 }), 'jzBlur7');
    s += fig({ x: 960, y: 1200 + 6 * resp, s: 1.9, c: MOLHADO(DISC(0)), t, lean: -3 + 1.5 * resp, tilt: -4,
      face: { blink: piscar(t, 0), wide: 0.6, brow: [[0.9, 0.05], [0.9, 0.05]], curve: -0.65, mw: 26, look: [-0.5, 0.15], sweat: true },
      armL: { to: [-140, -120], hand: 'fist' }, armR: { to: [140, -120], hand: 'fist' } }).tudo;
    s += chuva(t, { n: 160, ang: 24, op: 0.45, vel: 2600, seed: 55, len: 70 });
    return out(V(s, 960, 520, lerp(1.0, 1.06, prog(t, T.fecha, T.volta))), { vig: 1.5 });
  }

  // ================================================================ 36. "Eles não disseram: Senhor, salva a gente": os quatro em volta de Jesus,
  // os braços abertos, revoltados (bocas fechadas: a frase entre aspas é a que eles NÃO disseram)
  function scVolta(t) {
    const g = (c, x, sd, fase, o = {}) => {
      const a = Math.sin(t * 4.5 + fase);
      return fig({ x, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(c)), t, flip: true, lean: -8 + 3 * a, face: (o.face || revolta)(t, sd, { look: [-0.7, 0.25] }),
        armL: { to: [-150 + 20 * a, -420 - 30 * a], hand: 'open', front: true }, armR: { to: [130, -300 + 40 * a], hand: 'open' } }).tudo;
    };
    let s = fundoTempestade(t, { y: 520, bravo: 0.95, seed: 57 });
    const b = barcoPopa(t, { x: 1350, y: 960, s: 0.85, rk: 0.4, dyk: 0.4, agua: 0.6, seedOnda: 57,
      jesus: { face: acordado(t, { look: [0.3, 0.9] }) },
      gente: () => g(3, -60, 3, 2.4) + g(1, -230, 1, 1.2, { face: (t, sd, o) => medo(t, sd, 1, o) }) + g(2, -400, 2, 0.5) + g(0, -575, 0, 3.3) });
    s += b.s + chuva(t, { n: 220, ang: 24, op: 0.5, vel: 2600, seed: 57 });
    const u = E.inOut(prog(t, T.volta, T.dedo)), [cx, cy] = b.B.pos(-560, -420);
    return out(V(s, cx + lerp(40, 0, u), cy, lerp(1.2, 1.32, u)), { vig: 1.45 });
  }

  // ================================================================ 37. "Eles acusaram o coração de Jesus": o dedo no peito dele; a câmera
  // empurra em "coração"
  function scDedo(t) {
    const ap = E.out(prog(t, tAponta - 0.35, tAponta)), tr = Math.sin(t * 9) * 4 * ap;
    const alvo = [-800, -360], w = L2([-260, -820], [-640 + tr, -470], ap);
    let s = desfoca(fundoTempestade(t, { y: 400, bravo: 0.9, seed: 59 }), 'jzBlur7');
    const b = barcoPopa(t, { x: 1750, y: 1150, s: 1.5, rk: 0.2, dyk: 0.2, agua: 0.55, d: 0.95, seedOnda: 59,
      jesus: { face: acordado(t, { look: [0.8, 0.5] }) }, depois: () => bracoAcusa(-60, -1000, w[0], w[1], alvo[0], alvo[1], MOLHADO(DISC(0))) });
    s += b.s + desfoca(chuva(t, { n: 140, ang: 24, op: 0.4, vel: 2600, seed: 59 }), 'jzBlur3');
    const pu = E.inOut(prog(t, tCoracao - 0.3, tCoracao + 0.5)), [cx, cy] = b.B.pos(lerp(-800, -770, pu), lerp(-430, -390, pu));
    return out(V(s, cx, cy, lerp(1.2, 1.5, pu)), { vig: 1.5 });
  }

  // ================================================================ 38. "Você não liga se a gente morrer aqui?": do lugar de Jesus, de baixo,
  // o mais velho debruçado, gritando (boca a partir de "Você"); o relâmpago em "morrer"
  function scVoce(t) {
    const boca = falaEntre(t, wt(42, "You"), fim(42)), I = luzRelampago(t, tRaio38), [tx, ty] = tremor(t, tRaio38, 12, 0.4);
    const ab = Math.sin(t * 3.2);
    let s = ceuTempestade(t, { y: 1300, flash: I, vento: 150, seed: 61 }) + relampago(t, tRaio38, { x: 420, y0: -60, y1: 1100, flash: 0.3 });
    s += mastroDeBaixo(t);
    s += fig({ x: 900, y: 1230, s: 2.0, c: MOLHADO(DISC(0)), t, lean: 4 + 2 * ab, tilt: 8,
      face: { blink: piscar(t, 0), wide: 0.9, brow: [[-0.4, 0.6], [-0.4, 0.6]], curve: -0.35, mw: 30, open: boca, look: [0.1, 0.75], sweat: true },
      armL: { to: [-300, -400 + 25 * ab], hand: 'open' }, armR: { to: [300, -410 - 25 * ab], hand: 'open' } }).tudo;
    s += chuva(t, { n: 200, ang: 14, op: 0.55, vel: 2800, seed: 61, len: 90 }) + clarao(I, 0.4);
    return out(V(s, 960, 540, lerp(1.0, 1.08, prog(t, T.voce, T.hoje)), [tx, ty]), { vig: 1.5 });
  }

  // ================================================================ 39. hoje: a pessoa no quarto, à noite, com o celular apagado
  // As duas mãos juntas na frente do peito, por dentro dos ombros (x ±84), para os cotovelos caírem para baixo (mão
  // fora do ombro abre o cotovelo para o lado); o celular fica abaixo do queixo.
  const pessoa = (t, o = {}) => sentado({ x: 700, y: 690, s: 0.9, c: HOJE, t, face: o.face,
    armR: { to: o.mao || [22, -196], hand: 'mitt', front: true, prop: celMao(o.lit || 0) }, armL: { to: o.maoL || [-30, -188], hand: 'mitt', front: true } }).tudo;
  // (a) de longe: sentado na beira da cama, olhando o celular apagado; um relâmpago longe na janela
  function scQuarto(t) {
    const Q = quartoHoje(t, { flash: luzRelampago(t, tLonge39) * 0.6, celular: false });
    const s = Q.fundo + pessoa(t, { face: { blink: piscar(t, 5), look: [0.15, 0.85], brow: [[-0.45, 0.35], [-0.45, 0.35]], curve: -0.3 } }) + Q.frente;
    return out(V(s, lerp(900, 840, E.inOut(prog(t, T.hoje, T.tela))), 560, lerp(1.0, 1.12, E.inOut(prog(t, T.hoje, T.tela)))), { vig: 1.3 });
  }
  // (b) de perto: o celular acende, a tela vazia, e apaga de novo
  function scTela(t) {
    const lit = E.out(prog(t, T.tela + 0.35, T.tela + 0.55)) * (1 - E.in(prog(t, T.olha - 0.9, T.olha - 0.45)));
    const Q = quartoHoje(t, { celular: false });
    let s = Q.fundo + pessoa(t, { lit, face: { blink: piscar(t, 5), look: [0.2, 0.8], brow: [[-0.5, 0.4], [-0.5, 0.4]], curve: -0.35 } }) + Q.frente;
    s += lit > 0.01 ? `<radialGradient id="b4Cel"><stop offset="0" stop-color="#CFE0FF" stop-opacity="0.55"/><stop offset="1" stop-color="#CFE0FF" stop-opacity="0"/></radialGradient><circle cx="712" cy="520" r="300" fill="url(#b4Cel)" opacity="${r3(0.6 * lit)}"/>` : '';
    // centro baixo o bastante para a mão e o celular ficarem acima da legenda (y 880 na tela)
    return out(V(s, 712, 500, lerp(2.0, 2.1, prog(t, T.tela, T.olha))), { vig: 1.45 });
  }
  // (c) o rosto para cima, para a janela: o relâmpago acende a janela em "Deus"; a câmera abre devagar até o quarto
  function scOlha(t) {
    const I = luzRelampago(t, tRaio39), Q = quartoHoje(t, { flash: I, celular: false });
    const sobe = E.inOut(prog(t, T.olha, T.olha + 0.6));
    const s = Q.fundo + pessoa(t, { mao: [26, -184], maoL: [-26, -178], face: { blink: piscar(t, 6), look: L2([0.2, 0.8], [0.85, -1], sobe), faceDy: lerp(6, -14, sobe), brow: [[-0.55, 0.45 + 0.3 * sobe], [-0.55, 0.45 + 0.3 * sobe]], curve: -0.3 } }) + Q.frente;
    const u = E.inOut(prog(t, wt(43, "caring", -0.3), T.fim - 0.1));
    return out(V(s, lerp(1040, 960, u), lerp(455, 540, u), zl(u, 1.7, 1.0)), { vig: 1.35 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.panico, f: scCartao, ref: null, cut: true },
    { a: T.panico, b: T.agua, f: scPanico, ref: 'Mark 4:37', cut: true },
    { a: T.agua, b: T.vela, f: scAgua, ref: null, cut: true },
    { a: T.vela, b: T.dorme, f: scVela, ref: null, cut: true },
    { a: T.dorme, b: T.corre, f: scDorme, ref: null, cut: true },
    { a: T.corre, b: T.sacode, f: scCorrem, ref: 'Mark 4:38', cut: true },
    { a: T.sacode, b: T.grito, f: scSacode, ref: null, cut: true },
    { a: T.grito, b: T.verso, f: scGrito, ref: null, cut: true },
    { a: T.verso, b: T.fecha, f: scVerso, ref: null, cut: true },
    { a: T.fecha, b: T.volta, f: scOfega, ref: null, cut: true },
    { a: T.volta, b: T.dedo, f: scVolta, ref: null, cut: true },
    { a: T.dedo, b: T.voce, f: scDedo, ref: null, cut: true },
    { a: T.voce, b: T.hoje, f: scVoce, ref: null, cut: true },
    { a: T.hoje, b: T.tela, f: scQuarto, ref: null, cut: true },
    { a: T.tela, b: T.olha, f: scTela, ref: null, cut: true },
    { a: T.olha, b: T.fim, f: scOlha, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const som = [
    [at(35) + 0.3, 'tambor', 0.55],                                                        // o selo da 3ª resposta
    // a tempestade, do pânico ao grito, e de novo do close ao grito visto de baixo
    [T.panico, 'chuva', 0.45, T.verso - T.panico], [T.panico, 'vento_a', 0.5, T.verso - T.panico],
    [T.panico, 'coracao', 0.35], [T.panico + 0.75, 'baque', 0.4], [T.panico + 0.75, 'agua', 0.45],
    [T.agua, 'agua', 0.4, T.vela - T.agua], [T.agua + 0.35, 'agua', 0.4],
    [tRasga, 'pano', 0.7], [tRasga, 'chicote_a', 0.5],
    [T.corre + 0.3, 'agua', 0.4], [T.corre + 1.1, 'agua', 0.35],                            // a água nas pernas
    [tSacode, 'agarra', 0.5], [tSacode + 0.05, 'pano', 0.4],
    [tRaio33, 'trovao', 0.75],
    [T.verso + 0.35, 'tambor', 0.5], ...[1, 2, 3, 4, 5].map((k) => [T.verso + 0.35 + k * 0.2, 'baque', 0.2]), // as palavras caindo
    [T.fecha, 'chuva', 0.4, T.hoje - T.fecha], [T.fecha, 'vento_a', 0.45, T.hoje - T.fecha],
    [T.fecha + 0.1, 'coracao', 0.4],
    [tAponta - 0.3, 'whoosh2', 0.4], [tCoracao, 'coracao', 0.5],
    [tRaio38, 'trovao', 0.8],
    // o quarto: a chuva na janela, o trovão longe, o sino no silêncio
    [T.hoje, 'chuva', 0.3, T.fim - T.hoje], [tLonge39, 'trovao', 0.3], [wt(43, "silence"), 'sino_grave', 0.35], [tRaio39, 'trovao', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 6
// Bloco 6: o mar se cala (frases 44 a 51; de LIMITES[5] = at(44) a LIMITES[6] = at(52)). Marcos 4:39.
// Jesus se levanta na popa, passa pelos discípulos que tiram água com baldes, vai até a proa, olha a tempestade,
// estende o braço e diz "Aquiete-se! Acalme-se!" (boca nas palavras dele). No golpe final da música (at(47) - 0,3) o
// corte seco: a chuva para no ar e cai, o manto desce, a vela murcha, a onda some. Depois a bonança: o céu abre, o mar
// fica como espelho sob as estrelas; uma onda que achata de uma vez; o barco imóvel com o reflexo; e a tela dividida
// que varre do caos ao silêncio. Sem halo e sem raio saindo da mão: o poder aparece só na tempestade obedecendo.
const BLOCO_6 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const tela = (op, c = '#05070C') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${c}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // respingos que se repetem: um a cada per segundos, a partir de fase
  const respRep = (t, per, fase, x, y, o = {}) => { const k = Math.floor((t - fase) / per); return respingo(t, fase + k * per, x, y, { seed: 7 + k * 13, ...o }); };

  // ================================================================ tempos
  const T = {
    ini: LIMITES[5], olhaCima: wt(44, "Jesus") - 0.1, sobe: wt(44, "up") - 0.25,
    passa: at(45), baldes: sub(45, 2)[0] - 0.2,
    olha: at(46), repr: wt(46, "rebuked") - 0.2, braco: wt(46, "rebuked"), aq: wt(46, "Silence") - 0.25,
    tc: at(47) - 0.3, // o golpe final da música: o vento para (corte seco)
    cai: wt(47, "At"), parou: wt(47, "died"),
    bon: at(48), onda: at(49), snap: wt(49, "little") - 0.05, imovel: at(50), divide: at(51), varre: wt(51, "next") - 0.15, silencio: wt(51, "silence") - 0.1,
    fim: LIMITES[6],
  };
  // os relâmpagos (cada um com o trovão no mesmo instante)
  const RAIO = { sobe: T.sobe + 0.55, passa: T.passa + 1.3, olhou: wt(46, "looked") + 0.15, vento: wt(46, "wind"), aq: wt(46, "Silence"), ac: wt(46, "still"), pausa: fim(46) + 0.3, caos: wt(51, "chaos") - 0.1 };

  // ================================================================ peças deste bloco
  // Jesus de pé (sem halo): rosto sereno, olhando para a frente; o manto batendo no vento (vento 0 a 1)
  function jesusPe(t, o) {
    return fig({ x: o.x, y: o.y ?? BARCO.PISO, s: o.s ?? 1, c: JESUS, t, flip: o.flip, walk: o.walk, lean: o.lean || 0, tilt: o.tilt || 0, hx: o.hx || 0, cloakWind: o.vento ?? 0.9,
      face: { blink: o.semPiscar ? 0 : piscar(t, 5), look: o.look || [0.85, -0.05], brow: o.brow || [[0.04, 0], [0.04, 0]], curve: o.curve ?? 0.12, lid: 0.1, mw: 22, open: o.boca || 0, ...(o.face || {}) },
      armL: o.armL, armR: o.armR });
  }
  // rosto de medo (boca fechada: só quem diz a frase entre aspas mexe a boca)
  const medo = (t, seed, o = {}) => ({ blink: piscar(t, seed), wide: 0.75, brow: [[-0.65, 0.45], [-0.65, 0.45]], curve: -0.35, mw: 20, ...o });
  // balde de madeira na mão (prop do braço): pendurado pela alça; incl: quanto ele tomba (0 a 1) para jogar a água
  const balde = (incl = 0) => (x, y) => {
    const r = incl * 120;
    return G(x, y + 6, 1.35, `<path d="M -34 0 Q 0 -40 34 0" fill="none" ${stk(6)}/><path d="M -40 6 L 40 6 L 30 92 L -30 92 Z" fill="#8A5A33" ${stk(6)}/>` +
      `<path d="M -38 28 L 38 28 M -34 62 L 34 62" stroke="#5A3A22" stroke-width="6"/><ellipse cx="0" cy="8" rx="38" ry="9" fill="#3E6A80" ${stk(4)}/>`, r);
  };
  // um discípulo tirando água do barco: ciclo de per segundos (enche lá embaixo, sobe, joga por cima da borda)
  function tiraAgua(t, o) {
    const p = ((((t - (o.fase || 0)) / o.per) % 1) + 1) % 1;
    const mao = kf2(p, [[0, [70, -150]], [0.35, [60, -60]], [0.6, [130, -360]], [0.72, [210, -430]], [1, [70, -150]]]);
    const incl = kf(p, [[0.55, 0], [0.7, 1], [0.9, 0]]), lean = kf(p, [[0, 10], [0.35, 18], [0.65, -4], [1, 10]]);
    return fig({ x: o.x, y: o.y ?? BARCO.PISO, s: 1, c: MOLHADO(DISC(o.i)), t, flip: o.flip, lean: o.flip ? -lean : lean,
      face: medo(t, o.i, { look: o.look || [0.6, 0.4] }), armR: { to: mao, hand: 'fist', prop: balde(incl) }, armL: { to: [-70 + mao[0] * 0.4, -170 + (mao[1] + 150) * 0.5], hand: 'fist' } });
  }
  // a água jogada por cima da borda (em coordenadas da tela, depois do casco): um jorro de gotas grandes em arco,
  // saindo da boca do balde no alto do movimento
  function aguaJogada(t, o, B) {
    const p = ((((t - (o.fase || 0)) / o.per) % 1) + 1) % 1, q = prog(p, 0.62, 1.0);
    if (q <= 0 || q >= 1) return '';
    const sd = o.flip ? -1 : 1, bx0 = o.x + sd * 230, by0 = (o.y ?? BARCO.PISO) - 400, r = rng(o.i * 17 + 3);
    let s = '';
    for (let i = 0; i < 12; i++) {
      const dt = (q - i * 0.035) * 0.75 * o.per;
      if (dt <= 0) continue;
      const [x, y] = B.pos(bx0 + sd * (420 + 80 * r()) * dt, by0 - (380 + 120 * r()) * dt + 0.5 * 2600 * dt * dt);
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1((26 - i * 1.2) * B.s)}" fill="#C8DCE6" stroke="#3E5A6A" stroke-width="${f1(4 * B.s)}" opacity="${r3(1 - q * 0.5)}"/>`;
    }
    return s;
  }
  // a onda gigante: uma parede de água que cresce e enrola para a esquerda (para o barco), com espuma na crista.
  // (x, y): o pé da crista na linha d'água; h: a altura; t para a espuma e o borrifo.
  function ondaGigante(t, x, y, h, o = {}) {
    if (h < 8) return '';
    const w = h * 1.1, bal = Math.sin(t * 1.7) * h * 0.02, r = rng(o.seed || 9), esp = '#EEF4F4', bd = '#22363C';
    const P = (dx, dy) => `${f1(x + dx * w)} ${f1(y + dy * h + (dy < -0.5 ? bal : 0))}`;
    // o corpo: frente côncava e íngreme (à esquerda, para onde ela anda), crista no alto, costas compridas à direita
    const corpo = `M ${P(-1.7, 0.12)} C ${P(-1.0, 0.1)} ${P(-0.52, -0.08)} ${P(-0.44, -0.58)} C ${P(-0.4, -0.92)} ${P(-0.12, -1.0)} ${P(0.06, -1.0)} C ${P(0.4, -1.0)} ${P(0.85, -0.5)} ${P(1.9, 0.06)} L ${P(1.9, 0.9)} L ${P(-1.7, 0.9)} Z`;
    const id = 'b5og' + (UID++);
    let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(y - h)}" x2="0" y2="${f1(y + 60)}"><stop offset="0" stop-color="${o.c0 || '#6E8E92'}"/><stop offset="0.45" stop-color="${o.c1 || '#34525A'}"/><stop offset="1" stop-color="${o.c2 || '#13232C'}"/></linearGradient>`;
    s += `<path d="${corpo}" fill="url(#${id})" ${stk(7, bd)}/>`;
    // o "tubo" escuro debaixo do lábio e as listras de espuma escorrendo pela frente
    s += `<path d="M ${P(-0.46, -0.5)} C ${P(-0.44, -0.75)} ${P(-0.3, -0.84)} ${P(-0.12, -0.86)} C ${P(-0.28, -0.7)} ${P(-0.36, -0.52)} ${P(-0.38, -0.3)} Z" fill="#0E1C22" opacity="0.55"/>`;
    for (let i = 0; i < 5; i++) { const k = i / 4, x0 = lerp(-0.4, 0.5, k), y0 = lerp(-0.55, -0.75, k); s += `<path d="M ${P(x0, y0)} Q ${P(x0 - 0.06, y0 + 0.25)} ${P(x0 - 0.18 - 0.1 * k, y0 + 0.55)}" fill="none" stroke="${esp}" stroke-width="${f1(4 + h * 0.008)}" stroke-linecap="round" opacity="${r3(0.35 - 0.04 * i)}"/>`; }
    // o lábio branco que enrola por cima da frente, com a ponta pingando
    const labio = `M ${P(0.32, -0.92)} C ${P(0.1, -1.1)} ${P(-0.38, -1.08)} ${P(-0.6, -0.86)} C ${P(-0.72, -0.74)} ${P(-0.7, -0.6)} ${P(-0.62, -0.52)} C ${P(-0.6, -0.62)} ${P(-0.52, -0.76)} ${P(-0.3, -0.85)} C ${P(-0.1, -0.9)} ${P(0.1, -0.86)} ${P(0.32, -0.92)} Z`;
    s += `<path d="${labio}" fill="${esp}" ${stk(7, bd)}/><path d="M ${P(0.18, -0.96)} C ${P(-0.05, -1.02)} ${P(-0.35, -1.0)} ${P(-0.52, -0.86)}" fill="none" stroke="#C9DADC" stroke-width="${f1(6 + h * 0.01)}" stroke-linecap="round"/>`;
    // gotas que caem da ponta do lábio e o borrifo que o vento arranca da crista
    for (let i = 0; i < 7; i++) { const q = (((t * (1.1 + r() * 0.6) + r()) % 1) + 1) % 1, gx = lerp(-0.66, -0.5, r()), gy = -0.55 + q * 0.4; s += `<ellipse cx="${f1(x + gx * w)}" cy="${f1(y + gy * h)}" rx="${f1(5 + h * 0.008)}" ry="${f1(8 + h * 0.012)}" fill="${esp}" stroke="${bd}" stroke-width="3" opacity="${r3(1 - q)}"/>`; }
    for (let i = 0; i < 18; i++) { const q = (((t * (0.8 + r()) + r()) % 1) + 1) % 1, gx = lerp(0.3, -0.6, r()) - q * 0.5, gy = -1.02 - 0.12 * r() - Math.sin(q * PI) * 0.15 + q * 0.12; s += `<circle cx="${f1(x + gx * w)}" cy="${f1(y + gy * h)}" r="${f1((3 + 6 * r()) * (1 - q * 0.7) * (h / 500 + 0.4))}" fill="${esp}" opacity="${r3(0.9 * (1 - q))}"/>`; }
    return s;
  }
  // o reflexo do barco (e de quem está nele) no mar liso: o desenho espelhado na linha d'água, recortado abaixo dela
  function reflexo(svg, yw, op = 0.32, o = {}) {
    const id = 'b5rf' + (UID++);
    let s = `<clipPath id="${id}"><rect x="-3000" y="${f1(yw + 2)}" width="8000" height="4000"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><g opacity="${r3(op)}" transform="translate(0 ${f1(2 * yw)}) scale(1 -1)">${svg}</g>`;
    // listras da água por cima do reflexo (ele "treme" de leve)
    const r = rng(o.seed || 3);
    for (let i = 0; i < 14; i++) { const y = yw + 8 + i * 22, x = (o.x0 ?? 300) + r() * (o.w ?? 1300), wd = 80 + r() * 220; s += `<line x1="${f1(x + Math.sin((o.t || 0) * 1.5 + i) * 8)}" y1="${f1(y)}" x2="${f1(x + wd)}" y2="${f1(y)}" stroke="${o.cor || '#9AA8C8'}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`; }
    return s + '</g>';
  }
  // a chuva parada no ar no instante tc; a partir de tq as gotas caem retas (sem vento) e somem no mar
  function chuvaParada(t, tc, tq, o = {}) {
    const dt = Math.max(0, t - tq), dy = 0.5 * 2600 * dt * dt, op = (o.op ?? 0.55) * (1 - prog(t, tq + 0.2, tq + 0.75));
    if (op <= 0.004) return '';
    return `<g transform="translate(0 ${f1(dy)})">${chuva(t, { tempo: tc, parada: 1, n: o.n ?? 200, op, ang: o.ang ?? 18, seed: o.seed })}</g>`;
  }
  // o céu e o mar da tempestade (fundo), para os planos de dentro da tormenta
  const fundoTormenta = (t, o = {}) => ceuTempestade(t, { y: o.y ?? 540, flash: o.flash || 0, vento: o.vento ?? 90, seed: o.seed }) + (o.montes ? montanhas(t, { y: o.y ?? 540, hora: 'tempestade', alto: 0.5 }) : '') + marGal(t, { y: o.y ?? 540, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed });
  // a luz do relâmpago mais forte entre os da cena
  const luzDe = (t, lista) => lista.reduce((m, x) => Math.max(m, luzRelampago(t, x)), 0);

  // ================================================================ 40. Jesus se levanta na popa
  function scLevanta(t) {
    const bl = balanco(t, 0.85, 1), sobe = E.inOut(prog(t, T.sobe, T.sobe + 0.6)), cima = E.out(prog(t, T.olhaCima, T.olhaCima + 0.4));
    const B = barcoGal(t, { x: 1380, y: 960 + bl.dy * 0.4, s: 1.0, rot: bl.rot * 0.35, vela: 'batendo', agua: 0.45, hora: 'tempestade', lamparina: 1, remos: false });
    const fl = luzDe(t, [RAIO.sobe]);
    // Jesus sentado no convés da popa, acordado; no "levantou" fica de pé (sentado: k de 1 a 0)
    const jx = -820, jy = BARCO.DECK - 8, k = 1 - sobe;
    const face = { blink: piscar(t, 5), look: L2([0.2, 0.5], [0.85, -0.2], cima), brow: [[0.04, 0], [0.04, 0]], curve: 0.12, lid: 0.1, mw: 22 };
    const braco = { armL: { to: [-110, -150 + 60 * k], hand: 'open' }, armR: { to: [110, -150 + 60 * k], hand: 'open' } };
    const J = k > 0.03 ? sentado({ x: jx, y: jy, s: 1, k, c: JESUS, t, cloakWind: 0.3 + 0.3 * sobe, face, ...braco }).tudo
      : jesusPe(t, { x: jx, y: jy, face, vento: 0.6, ...braco }).tudo;
    // o discípulo que o acordou, encharcado, recua um passo quando ele se levanta
    const [px, py] = BARCO.POPA;
    const d0 = fig({ x: px + 230 + 110 * sobe, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: lerp(-12, 4, sobe), face: medo(t, 1, { look: L2([-0.8, 0.2], [-0.7, -0.6], sobe) }),
      armL: { to: L2([-200, -260], [-120, -330], sobe), hand: 'open' }, armR: { to: L2([-110, -230], [40, -320], sobe), hand: 'open' } }).tudo;
    const d4 = tiraAgua(t, { x: 380, i: 4, per: 1.15, fase: 0.3, look: [0.5, 0.5] }).tudo;
    let s = fundoTormenta(t, { y: 470, flash: fl, bravo: 0.95 }) + B.tudo(d4 + J + d0) + ondaFrente(t, { y: B.y + 30, bravo: 0.95, hora: 'tempestade', d: 0.95 });
    s += respRep(t, 1.6, T.ini + 0.5, ...B.pos(-1100, 0), { s: 0.9, dir: -0.5 }) + vento(t, { ang: 186, n: 9, op: 0.35, sp: 1700, y0: 0, y1: 800 }) + chuva(t, { n: 200, op: 0.5, ang: -18 }) + relampago(t, RAIO.sobe, { x: 1500, y1: 470 });
    const [hx, hy] = B.pos(jx, jy - lerp(258, 398, sobe));
    const sh = tremor(t, RAIO.sobe, 8, 0.35);
    return out(V(s, hx + 330, lerp(hy + 170, hy + 250, sobe), lerp(1.12, 1.04, sobe), sh), { vig: 1.5 });
  }

  // ================================================================ 41. passa pelos discípulos sem discutir
  // (a) anda da popa para o meio; dois discípulos olham para ele e não dizem nada (ele não para)
  function scPassa(t) {
    const bl = balanco(t, 0.85, 2), u = prog(t, T.passa, T.baldes);
    const B = barcoGal(t, { x: 960, y: 900 + bl.dy * 0.5, s: 0.8, rot: bl.rot * 0.4, vela: 'batendo', agua: 0.5, hora: 'tempestade', lamparina: 1, remos: false });
    const fl = luzDe(t, [RAIO.passa]);
    const jx = lerp(-760, 120, u);
    const olhar = (x) => [clamp((jx - x) / 260, -1, 1), 0.1];
    const d0 = fig({ x: -330, y: BARCO.PISO - 40, s: 1, c: MOLHADO(DISC(0)), t, face: medo(t, 1, { look: olhar(-330) }), armL: { to: [-130, -250], hand: 'open' }, armR: { to: [120, -260], hand: 'open' } }).tudo;
    const d3 = fig({ x: 420, y: BARCO.PISO - 40, s: 1, c: MOLHADO(DISC(3)), t, face: medo(t, 3, { look: olhar(420) }), armL: { to: [-150, -300], hand: 'open' }, armR: { to: [60, -380], hand: 'fist' } }).tudo;
    const J = jesusPe(t, { x: jx, y: BARCO.PISO + 10, walk: t * 6.5, look: [0.9, -0.05], vento: 0.55 }).tudo;
    let s = fundoTormenta(t, { y: 430, flash: fl, bravo: 0.95, ox: -400 * u }) + B.tudo(d0 + d3 + J) + ondaFrente(t, { y: B.y + 30, bravo: 0.95, hora: 'tempestade', d: 0.92 });
    s += respRep(t, 1.4, T.passa + 0.2, ...B.pos(900, 0), { s: 0.8, dir: -0.3 }) + vento(t, { ang: 186, n: 9, op: 0.3, sp: 1700 }) + chuva(t, { n: 190, op: 0.5, ang: -18 }) + relampago(t, RAIO.passa, { x: 300, y1: 430 });
    const [hx, hy] = B.pos(jx, BARCO.PISO - 300);
    return out(V(s, hx + 80, hy, 1.15), { vig: 1.45 });
  }
  // (b) os outros tirando água com baldes; Jesus passa por eles até a proa e não pega balde nenhum
  const BALDES = [{ x: -470, i: 1, per: 1.25, fase: 0.1, y: BARCO.PISO + 35, flip: true }, { x: 470, i: 6, per: 1.15, fase: 0.6, y: BARCO.PISO + 35 }];
  function scBaldes(t) {
    const bl = balanco(t, 0.9, 3), u = prog(t, T.baldes, T.olha);
    const B = barcoGal(t, { x: 960, y: 900 + bl.dy * 0.5, s: 0.78, rot: bl.rot * 0.45, vela: 'batendo', agua: 0.6, hora: 'tempestade', lamparina: 1, remos: false });
    // Jesus passa do lado de lá (atrás deles), da popa para a proa, sem pegar balde
    const jx = lerp(-980, 900, E.inOut(u));
    const J = jesusPe(t, { x: jx, y: BARCO.PISO - 85, walk: u < 0.97 ? t * 6.5 : null, look: [0.9, -0.05], vento: 0.55 }).tudo;
    const gente = J + BALDES.map((o) => tiraAgua(t, { ...o, look: [0.4, 0.7] }).tudo).join('');
    let s = fundoTormenta(t, { y: 470, bravo: 1, ox: -300 * u }) + B.tudo(gente) + BALDES.map((o) => aguaJogada(t, o, B)).join('');
    s += ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.9 }) + respRep(t, 1.3, T.baldes + 0.4, ...B.pos(1100, 0), { s: 0.8, dir: -0.4 });
    s += vento(t, { ang: 186, n: 10, op: 0.3, sp: 1800 }) + chuva(t, { n: 220, op: 0.5, ang: -18 });
    const [hx] = B.pos(jx, 0);
    return out(V(s, lerp(880, 1060, E.inOut(u)) * 0.7 + hx * 0.3, 520, 1.1), { vig: 1.45 });
  }

  // ================================================================ 42. olha a tempestade, repreende o vento e diz ao mar
  // a cena da proa (o mesmo barco nos três planos): Jesus na proa, o braço; a onda gigante à frente
  const PROA = { x: 760, y: 900, s: 0.9 };
  function cenaProa(t, o) {
    const bv = o.bravo ?? 1, bl = o.parado ? { rot: 0, dy: 0 } : balanco(t, 0.9 * bv, 4);
    const B = barcoGal(o.tv ?? t, { x: o.x ?? PROA.x, y: (o.y ?? PROA.y) + bl.dy * 0.5, s: o.s ?? PROA.s, rot: bl.rot * 0.45, vela: o.vela || 'batendo', vento: o.velaVento ?? 1, agua: 0.55, hora: 'tempestade', lamparina: 1, remos: false, t: o.tv });
    const [px, py] = BARCO.PROA;
    const J = jesusPe(t, { x: px - 60, y: py, look: o.look || [0.95, -0.15], vento: o.manto ?? o.vento ?? 0.8, armR: o.armR, armL: o.armL || { to: [-100, -140], hand: 'mitt' }, boca: o.boca || 0, face: o.face, lean: o.lean || 0, semPiscar: o.semPiscar }).tudo;
    // atrás dele, os discípulos agarrados no mastro e no banco
    const [mx] = BARCO.MASTRO, olh = o.olhar ?? [0.9, -0.3];
    const d1 = fig({ x: mx - 130, y: BARCO.PISO - 30, s: 1, c: MOLHADO(DISC(1)), t, lean: 6, face: medo(t, 2, { look: olh, ...(o.faceD || {}) }), armL: { to: [210, -350], hand: 'fist' }, armR: { to: [200, -250], hand: 'fist' } }).tudo;
    const d2 = fig({ x: mx - 470, y: BARCO.PISO + 60, s: 1, c: MOLHADO(DISC(2)), t, lean: 10, face: medo(t, 6, { look: olh, ...(o.faceD || {}) }), armL: { to: [-90, -180], hand: 'fist' }, armR: { to: [150, -260], hand: 'open' } }).tudo;
    const d0 = fig({ x: mx - 800, y: BARCO.PISO - 20, s: 1, c: MOLHADO(DISC(0)), t, face: medo(t, 1, { look: olh, ...(o.faceD || {}) }), armL: { to: [-120, -220], hand: 'fist' }, armR: { to: [130, -230], hand: 'fist' } }).tudo;
    return { B, gente: d0 + d2 + d1 + J };
  }
  // (a) ele olha a tempestade: close do rosto, calmo; o relâmpago acende o rosto
  function scOlha(t) {
    const fl = luzDe(t, [RAIO.olhou]);
    const { B, gente } = cenaProa(t, { look: L2([0.3, 0.1], [0.95, -0.3], E.out(prog(t, T.olha + 0.3, T.olha + 0.8))), vento: 0.5 });
    let s = fundoTormenta(t, { y: 560, flash: fl, bravo: 1 }) + ondaGigante(t, 1960, 660, 330, { seed: 3 }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.9 });
    s += vento(t, { ang: 186, n: 10, op: 0.32, sp: 1800 }) + chuva(t, { n: 220, op: 0.55, ang: -18 }) + relampago(t, RAIO.olhou, { x: 2080, y1: 560 });
    const [hx, hy] = B.pos(BARCO.PROA[0] - 60, BARCO.PROA[1] - 398);
    return out(V(s, hx + 190, hy + 90, lerp(1.7, 1.82, prog(t, T.olha, T.repr)), tremor(t, RAIO.olhou, 6, 0.3)), { vig: 1.5 });
  }
  // (b) "repreendeu o vento": plano aberto; o braço sobe na direção da tempestade, o vento vem contra ele
  function scRepreende(t) {
    const fl = luzDe(t, [RAIO.vento]), ab = EZ.over(prog(t, T.braco - 0.05, T.braco + 0.45));
    const armR = { to: L2([90, -140], [255, -410], ab), hand: ab > 0.4 ? 'open' : 'mitt' };
    const { B, gente } = cenaProa(t, { x: 640, y: 860, s: 0.55, armR });
    const h = lerp(360, 470, prog(t, T.repr, T.aq));
    let s = fundoTormenta(t, { y: 600, flash: fl, bravo: 1 }) + ondaGigante(t, 1500, 640, h, { seed: 4 }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.85 });
    s += respRep(t, 1.1, T.repr + 0.3, ...B.pos(1150, 0), { s: 0.9, dir: -0.5, altura: 420 });
    s += vento(t, { ang: 186, n: 14, op: 0.42, sp: 2100, seed: 5 }) + chuva(t, { n: 240, op: 0.55, ang: -20 }) + relampago(t, RAIO.vento, { x: 1700, y1: 600 });
    return out(V(s, 1000, 520, lerp(1.0, 1.06, prog(t, T.repr, T.aq)), tremor(t, RAIO.vento, 10, 0.4)), { vig: 1.45 });
  }
  // (c) "Aquiete-se! Acalme-se!": mais perto, o braço estendido, a boca nas palavras dele; a onda no alto, a tormenta no auge
  const BRACO = { to: [255, -410], hand: 'open' };
  // o rosto de quem manda no vento: firme e sereno, sem raiva e sem medo
  const FIRME = { brow: [[0.18, 0.15], [0.18, 0.15]], curve: 0, lid: 0.1 };
  const ENQ_AQ = (t) => ({ wx: 1330, wy: 440, z: lerp(1.08, 1.2, E.inOut(prog(t, T.aq, T.tc))) });
  function scAquiete(t) {
    const fl = luzDe(t, [RAIO.aq, RAIO.ac, RAIO.pausa]), boca = falaEntre(t, wt(46, "Silence"), fim(46));
    const { B, gente } = cenaProa(t, { armR: BRACO, boca, look: [0.9, -0.45], vento: 0.75, face: FIRME, semPiscar: true });
    const h = lerp(430, 560, E.inOut(prog(t, T.aq, T.tc)));
    let s = fundoTormenta(t, { y: 560, flash: fl, bravo: 1 }) + ondaGigante(t, 1980, 640, h, { seed: 5 }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.9 });
    s += respRep(t, 0.9, T.aq + 0.15, ...B.pos(1180, 0), { s: 1.0, dir: -0.5, altura: 460 });
    s += vento(t, { ang: 186, n: 16, op: 0.45, sp: 2300, seed: 6 }) + chuva(t, { n: 260, op: 0.58, ang: -20 });
    s += relampago(t, RAIO.aq, { x: 1750, y1: 560 }) + relampago(t, RAIO.ac, { x: 1350, y1: 560, seed: 41 }) + relampago(t, RAIO.pausa, { x: 1800, y1: 560, seed: 77, raio: false });
    const e = ENQ_AQ(t), sh = L2(tremor(t, RAIO.aq, 9, 0.4), tremor(t, RAIO.ac, 9, 0.4), 0.5);
    const crescendo = prog(t, fim(46), T.tc), sh2 = [Math.sin(t * 71) * 5 * crescendo, Math.cos(t * 59) * 4 * crescendo];
    return out(V(s, e.wx, e.wy, e.z, [sh[0] * 2 + sh2[0], sh[1] * 2 + sh2[1]]), { vig: 1.5 });
  }

  // ================================================================ 43. na mesma hora, o vento parou (corte seco)
  // o mesmo enquadramento, tudo parado: a chuva para no ar e cai, o manto desce, a vela murcha; a câmera abre
  function scParou(t) {
    const manto = 0.75 * (1 - E.out(prog(t, T.tc + 0.05, T.tc + 1.1))), vela = 1 - E.inOut(prog(t, T.cai, T.parou + 0.3)), desce = E.inOut(prog(t, T.parou - 0.3, T.parou + 0.6));
    const armR = { to: L2(BRACO.to, [110, -150], desce), hand: desce > 0.6 ? 'mitt' : 'open' };
    const { B, gente } = cenaProa(t, { bravo: 0, parado: true, tv: T.tc, vela: 'cheia', velaVento: 0.6 * vela, manto, armR, look: L2([0.9, -0.45], [0.8, 0], desce), face: { ...FIRME, brow: [[0.18 * (1 - desce), 0.15], [0.18 * (1 - desce), 0.15]] }, semPiscar: t < T.parou, faceD: { look: [0.95, -0.3], wide: 0.9, brow: [[-0.4, 0.8], [-0.4, 0.8]], curve: -0.05 } });
    let s = ceuTempestade(T.tc, { y: 560, vento: 0 }) + marGal(t, { y: 560, bravo: 0, hora: 'tempestade' }) + B.tudo(gente);
    s += chuvaParada(t, T.tc, T.cai + 0.05, { n: 260, op: 0.6, ang: -20 });
    const e = ENQ_AQ(T.tc), ab = E.inOut(prog(t, T.cai + 0.4, T.bon));
    return out(V(s, lerp(e.wx, 960, ab), lerp(e.wy, 470, ab), lerp(e.z, 0.72, ab)), { vig: 1.4 });
  }

  // ================================================================ 44. completa bonança: o céu abre, o mar vira espelho
  function scBonanca(t) {
    const u = prog(t, T.bon, T.onda), abre = E.inOut(prog(t, T.bon, T.bon + 2.4));
    const B = barcoGal(T.tc, { x: 700, y: 720, s: 0.3, vela: 'cheia', vento: 0, agua: 0.5, hora: 'noite', lamparina: 1, remos: false });
    const [mx] = BARCO.MASTRO, [px, py] = BARCO.PROA;
    const gente = fig({ x: mx - 130, y: BARCO.PISO - 30, s: 1, c: MOLHADO(DISC(1)), t }).tudo + fig({ x: mx - 600, y: BARCO.PISO - 20, s: 1, c: MOLHADO(DISC(0)), t }).tudo + jesusPe(t, { x: px - 60, y: py, vento: 0 }).tudo;
    const barco = B.tudo(gente);
    let s = ceu('noite', t, { luaX: 1450, luaY: 190, estrelas: lerp(0.2, 1, abre) }) + ceuTempestade(t, { y: lerp(560, 300, abre), forma: 1 - abre, vento: 25 });
    s += montanhas(t, { y: 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1450, reflexoOp: abre, estrelas: Math.round(50 * abre) });
    s += reflexo(barco, 720, 0.3, { x0: 400, w: 600, t }) + barco;
    return out(V(s, 960, 520, lerp(1.0, 1.06, u)), { vig: 1.3 });
  }

  // ================================================================ 45. não foi aos poucos: a onda achata de uma vez
  function scOnda(t) {
    const k = t < T.snap ? 1 : 1 - E.out(prog(t, T.snap, T.snap + 0.14)), calmo = t >= T.snap;
    const h = lerp(0, lerp(520, 600, prog(t, T.onda, T.snap)), k);
    let s = ceuTempestade(calmo ? T.snap : t, { y: 640, vento: calmo ? 0 : 90 }) + marGal(t, { y: 640, bravo: calmo ? 0 : 0.95, hora: 'tempestade' });
    s += ondaGigante(t, 1080, 760, h, { seed: 8 });
    if (calmo) { const p = prog(t, T.snap, T.snap + 0.9); s += OP(1 - p, `<ellipse cx="1000" cy="770" rx="${f1(500 + 700 * p)}" ry="${f1(26 + 30 * p)}" fill="none" stroke="#DDE8EA" stroke-width="8"/>`); }
    s += calmo ? chuvaParada(t, T.snap, T.snap + 0.25, { n: 220, op: 0.55, ang: -20 }) : chuva(t, { n: 220, op: 0.55, ang: -20 }) + vento(t, { ang: 186, n: 10, op: 0.35, sp: 2000 });
    return out(V(s, 960, 540, lerp(1.0, 1.03, prog(t, T.onda, T.imovel)), tremor(t, T.snap, 10, 0.3)), { vig: 1.4 });
  }

  // ================================================================ 46. o barco imóvel, a água parada, o reflexo perfeito
  function scImovel(t) {
    const u = prog(t, T.imovel, T.divide), yw = 760, tg = T.imovel + 0.9;
    const B = barcoGal(T.tc, { x: 960, y: yw, s: 0.5, vela: 'cheia', vento: 0, agua: 0.5, hora: 'noite', lamparina: 1, remos: false });
    const [mx] = BARCO.MASTRO, [px, py] = BARCO.PROA;
    const quieto = (i, x, y, seed) => fig({ x, y, s: 1, c: MOLHADO(DISC(i)), t, face: { blink: piscar(t, seed), wide: 0.6, look: [0.9, -0.2], brow: [[-0.4, 0.7], [-0.4, 0.7]] } }).tudo;
    const gente = quieto(0, mx - 800, BARCO.PISO - 20, 1) + quieto(2, mx - 470, BARCO.PISO + 20, 6) + quieto(1, mx - 130, BARCO.PISO - 30, 2) + jesusPe(t, { x: px - 60, y: py, vento: 0, look: [0.9, 0.15] }).tudo;
    const barco = B.tudo(gente);
    // uma gota cai da verga na água: a única coisa que se mexe, em anéis
    const [gx, gy] = B.pos(560, -1080), gq = prog(t, tg, tg + 0.55), gyy = lerp(gy, yw + 40, gq * gq);
    let gota = '';
    if (gq > 0 && gq < 1) gota = `<ellipse cx="${f1(gx)}" cy="${f1(gyy)}" rx="7" ry="10" fill="#DDE8F4" ${stk(3)}/>`;
    for (let i = 0; i < 3; i++) { const p = prog(t, tg + 0.55 + i * 0.25, tg + 2.2 + i * 0.25); if (p > 0 && p < 1) gota += `<ellipse cx="${f1(gx)}" cy="${yw + 40}" rx="${f1(20 + 260 * p)}" ry="${f1(5 + 34 * p)}" fill="none" stroke="#C9D4EA" stroke-width="5" opacity="${r3(0.8 * (1 - p))}"/>`; }
    let s = ceu('noite', t, { luaX: 1500, luaY: 170 }) + montanhas(t, { y: 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1500, estrelas: 50 });
    s += reflexo(barco, yw, 0.35, { x0: 300, w: 1300, t }) + barco + gota;
    return out(V(s, lerp(900, 1020, E.inOut(u)), 540, 1.0 + 0.04 * u), { vig: 1.3 });
  }

  // ================================================================ 47. num segundo era caos, no outro silêncio: a tela dividida varre
  function scDivide(t) {
    const bl = balanco(t, 1, 5), yw = 800;
    const gente = (o) => { const [mx] = BARCO.MASTRO, [px, py] = BARCO.PROA; return fig({ x: mx - 130, y: BARCO.PISO - 30, s: 1, c: MOLHADO(DISC(1)), t, lean: o.caos ? 6 : 0, face: o.caos ? medo(t, 2, { look: [0.9, -0.3] }) : { blink: piscar(t, 2), wide: 0.5, look: [0.9, -0.2] }, armL: o.caos ? { to: [210, -350], hand: 'fist' } : null, armR: o.caos ? { to: [200, -250], hand: 'fist' } : null }).tudo +
      fig({ x: mx - 700, y: BARCO.PISO - 20, s: 1, c: MOLHADO(DISC(0)), t, face: o.caos ? medo(t, 1, { look: [0.9, -0.3] }) : { blink: piscar(t, 1), wide: 0.5, look: [0.9, -0.2] }, armL: o.caos ? { to: [-120, -220], hand: 'fist' } : null, armR: o.caos ? { to: [130, -230], hand: 'fist' } : null }).tudo +
      jesusPe(t, { x: px - 60, y: py, vento: o.caos ? 1 : 0, armR: o.caos ? BRACO : null }).tudo; };
    const caos = () => {
      const B = barcoGal(t, { x: 960, y: yw + bl.dy * 0.6, s: 0.5, rot: bl.rot * 0.6, vela: 'batendo', agua: 0.55, hora: 'tempestade', lamparina: 1, remos: false });
      const fl = luzDe(t, [RAIO.caos]);
      return fundoTormenta(t, { y: 600, flash: fl, bravo: 1 }) + B.tudo(gente({ caos: true })) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.85 }) +
        respRep(t, 1.2, T.divide + 0.3, ...B.pos(1100, 0), { s: 0.8, dir: -0.4 }) + vento(t, { ang: 186, n: 12, op: 0.4, sp: 2000 }) + chuva(t, { n: 240, op: 0.55, ang: -20 }) + relampago(t, RAIO.caos, { x: 1500, y1: 600 });
    };
    const calma = () => {
      const B = barcoGal(T.tc, { x: 960, y: yw, s: 0.5, vela: 'cheia', vento: 0, agua: 0.5, hora: 'noite', lamparina: 1, remos: false });
      const barco = B.tudo(gente({ caos: false }));
      return ceu('noite', t, { luaX: 1550, luaY: 170 }) + montanhas(t, { y: 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1550, estrelas: 50 }) + reflexo(barco, yw, 0.35, { x0: 300, w: 1300, t }) + barco;
    };
    // a linha que varre: da direita até o meio no "no outro", e do meio até a esquerda no "silêncio"
    const xm = kf(t, [[T.varre, 1940], [T.varre + 0.55, 960, E.out], [T.silencio, 960], [T.silencio + 0.7, -20, E.inOut]]);
    const idA = 'b5dA' + (UID++), idB = 'b5dB' + (UID++), z = 1.0 + 0.04 * prog(t, T.divide, T.fim);
    let s = '';
    if (xm > -10) s += `<clipPath id="${idA}"><rect x="-10" y="-10" width="${f1(xm + 10)}" height="1100"/></clipPath><g clip-path="url(#${idA})">${V(caos(), 960, 540, z)}</g>`;
    if (xm < 1930) s += `<clipPath id="${idB}"><rect x="${f1(xm)}" y="-10" width="1960" height="1100"/></clipPath><g clip-path="url(#${idB})">${V(calma(), 960, 540, z)}</g>`;
    if (xm > -10 && xm < 1930) s += `<line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" stroke="#F6EEDC" stroke-width="14"/><line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" ${stk(4)}/>`;
    return out(s, { vig: 1.3 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.ini, b: T.passa, f: scLevanta, ref: 'Mark 4:39', cut: true },
    { a: T.passa, b: T.baldes, f: scPassa, ref: null, cut: true },
    { a: T.baldes, b: T.olha, f: scBaldes, ref: null, cut: true },
    { a: T.olha, b: T.repr, f: scOlha, ref: null, cut: true },
    { a: T.repr, b: T.aq, f: scRepreende, ref: null, cut: true },
    { a: T.aq, b: T.tc, f: scAquiete, ref: null, cut: true },
    { a: T.tc, b: T.bon, f: scParou, ref: null, cut: true },
    { a: T.bon, b: T.onda, f: scBonanca, ref: null },
    { a: T.onda, b: T.imovel, f: scOnda, ref: null, cut: true },
    { a: T.imovel, b: T.divide, f: scImovel, ref: null, cut: true },
    { a: T.divide, b: T.fim, f: scDivide, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [T.ini, 'chuva', 0.55, T.tc - T.ini], [T.ini, 'vento_a', 0.5, T.tc - T.ini],
    ...Object.entries(RAIO).filter(([k]) => k !== 'caos').map(([, x]) => [x, 'trovao', 0.6]),
    [T.sobe + 0.1, 'pano', 0.45],
    [T.passa + 0.2, 'pano', 0.3], [T.passa + 0.9, 'agua', 0.3],
    // a água jogada: o ciclo do balde corre no tempo absoluto (fase + per * (n + 0,66) é o instante em que a água sai)
    ...BALDES.flatMap((o) => [0, 1, 2, 3, 4].map((k) => o.fase + o.per * (Math.ceil((T.baldes - o.fase) / o.per) + k + 0.66))).filter((x) => x < T.olha - 0.2).map((x) => [x, 'agua', 0.35]),
    [T.braco - 0.05, 'whoosh2', 0.45], [T.aq + 0.2, 'agua', 0.4],
    [T.tc - 2.4, 'riser', 0.4],
    [T.tc, 'sino_grave', 0.6],
    [T.tc + 0.1, 'pano', 0.25],
    [T.bon + 0.2, 'ceu_abre', 0.45],
    [T.onda, 'vento_a', 0.45, T.snap - T.onda], [T.onda, 'chuva', 0.45, T.snap - T.onda], [T.snap, 'baque', 0.55],
    [T.divide, 'chuva', 0.5, T.silencio - T.divide + 0.3], [T.divide, 'vento_a', 0.45, T.silencio - T.divide + 0.3], [RAIO.caos, 'trovao', 0.6],
    [T.varre, 'whoosh2', 0.45], [T.silencio, 'whoosh2', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 7
// Bloco 7: a 4ª resposta, a pergunta (frases 52 a 56; de LIMITES[6] = at(52) a LIMITES[7] = at(57)). Marcos 4:40 e 4:35.
// O cartão "4ª RESPOSTA"; o mar em paz e os discípulos encharcados; Jesus se vira para eles e pergunta com calma (boca
// a partir de "Por que"); a memória em sépia da praia ao anoitecer e o "Vamos atravessar" (boca nas palavras dele); o
// mapa: a rota até a outra margem, o barco no meio da tempestade e a chegada; o barco real enchendo de água; e as duas
// luzes: a lamparina perto de Jesus que continua acesa no vento e a lamparina na mão de um discípulo que o vento apaga.
const BLOCO_7 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // a n-ésima vez que a palavra aparece na frase i (o wt do comum.js devolve a primeira)
  function wtN(i, w, n, d = 0) {
    const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4], nm = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase();
    let c = 0;
    if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nm(ws[k]) === nm(w) && ++c === n) return ts[k] + d;
    return wt(i, w, d);
  }

  // ================================================================ tempos
  const T = {
    cap: LIMITES[6],
    paz: at(53), vira: wt(53, "look") - 0.1, olha: wt(53, "Jesus") - 0.25, fala: wt(53, "Why") - 0.3, ainda: wt(53, "still") - 0.3, fe: wt(53, "faith"),
    mem: at(54), vamos: wt(54, "Let") - 0.35,
    mapa: at(55), chegar: wt(55, "reach"), lado: wt(55, "side"), balanca: sub(55, 2)[0] - 0.25, enche: sub(55, 3)[0] - 0.25, mas: wt(55, "but") - 0.25, deus: wt(55, "God"),
    luz: at(56), apaga0: wt(56, "but") - 0.25, apagou: wtN(56, 'apagou', 2), duas: wt(56, "word") - 0.3,
    fim: LIMITES[7],
  };
  const RAIO = { balanca: T.balanca + 0.35, enche: T.enche + 0.5, luz: T.luz + 0.9, duas: T.duas + 1.2 };
  const luzDe = (t, lista) => lista.reduce((m, x) => Math.max(m, luzRelampago(t, x)), 0);

  // ================================================================ peças deste bloco
  // o reflexo do barco no mar liso (o desenho espelhado na linha d'água, recortado abaixo dela)
  function reflexo(svg, yw, op = 0.32, o = {}) {
    const id = 'b6rf' + (UID++), r = rng(o.seed || 3);
    let s = `<clipPath id="${id}"><rect x="-3000" y="${f1(yw + 2)}" width="8000" height="4000"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><g opacity="${r3(op)}" transform="translate(0 ${f1(2 * yw)}) scale(1 -1)">${svg}</g>`;
    for (let i = 0; i < 14; i++) { const y = yw + 8 + i * 22, x = (o.x0 ?? 300) + r() * (o.w ?? 1300), wd = 80 + r() * 220; s += `<line x1="${f1(x + Math.sin((o.t || 0) * 1.5 + i) * 8)}" y1="${f1(y)}" x2="${f1(x + wd)}" y2="${f1(y)}" stroke="#9AA8C8" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`; }
    return s + '</g>';
  }
  // pingos caindo de quem está encharcado (coordenadas do barco): a cada per segundos uma gota cai de (x, y)
  function pingos(t, x, y, seed, per = 0.9) {
    let s = '';
    for (let k = 0; k < 2; k++) { const q = ((((t + seed * 0.37 + k * per * 0.5) / per) % 1) + 1) % 1; s += `<ellipse cx="${f1(x + k * 26)}" cy="${f1(y + q * q * 90)}" rx="6" ry="9" fill="#C9D8EA" stroke="#2E3A4A" stroke-width="3" opacity="${r3(1 - q * 0.6)}"/>`; }
    return s;
  }
  // rosto do discípulo depois da tempestade: ainda assustado, envergonhado diante da pergunta
  const susto = (t, seed, o = {}) => ({ blink: piscar(t, seed), wide: 0.55, brow: [[-0.5, 0.55], [-0.5, 0.55]], curve: -0.18, mw: 18, ...o });
  // o barco parado no mar calmo, com os discípulos encharcados sentados nos bancos e Jesus de pé.
  // o.j: { x, flip, look, boca, armR, walk, face } (Jesus); o.d: (i) => opções do rosto de cada discípulo
  const SENTADOS = [{ i: 3, x: -700 }, { i: 0, x: -400 }, { i: 2, x: -100 }, { i: 1, x: 200 }];
  function barcoCalmo(t, o) {
    const B = barcoGal(o.tb ?? t, { x: o.x, y: o.y, s: o.s, vela: 'cheia', vento: 0.05, agua: 0.45, hora: 'noite', lamparina: 1, remos: false });
    let gente = '';
    SENTADOS.forEach((d, k) => {
      const yb = BARCO.PISO + 120;
      gente += fig({ x: d.x, y: yb, s: 1, c: MOLHADO(DISC(d.i)), t, face: susto(t, d.i + 2, o.d ? o.d(k) : {}), armL: { to: [-60, -150], hand: 'mitt' }, armR: { to: [70, -150], hand: 'mitt' } }).tudo;
      gente += pingos(t, d.x + 10, yb - 280, k);
    });
    const j = o.j || {};
    gente += fig({ x: j.x ?? BARCO.PROA[0] - 60, y: BARCO.PROA[1], s: 1, c: MOLHADO(JESUS), t, flip: j.flip, walk: j.walk, cloakWind: 0,
      face: { blink: j.semPiscar ? 0 : piscar(t, 5), look: j.look || [0.9, -0.05], brow: [[-0.12, 0.08], [-0.12, 0.08]], curve: 0.06, lid: 0.12, mw: 22, open: j.boca || 0, ...(j.face || {}) },
      armL: j.armL || { to: [-90, -140], hand: 'mitt' }, armR: j.armR || { to: [90, -140], hand: 'mitt' } }).tudo;
    return { B, barco: B.tudo(gente) };
  }
  // a noite calma: céu com lua e estrelas, os montes e o mar como espelho
  const noiteCalma = (t, o = {}) => ceu('noite', t, { luaX: o.luaX ?? 1500, luaY: o.luaY ?? 170 }) + montanhas(t, { y: o.y ?? 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: o.y ?? 600, bravo: 0, hora: 'noite', reflexo: o.luaX ?? 1500, estrelas: 50 });

  // ================================================================ 48. o cartão da 4ª resposta
  const scCartao = (t) => capitulo(t, at(52), 4, 'The question');

  // ================================================================ 49. só depois que tudo ficou em paz, Jesus pergunta
  // (a) "Só depois que tudo ficou em paz": o barco parado no espelho, os pingos caindo da vela e das roupas
  function scPaz(t) {
    const u = prog(t, T.paz, T.olha), yw = 800;
    const { B, barco } = barcoCalmo(t, { x: 900, y: yw, s: 0.6, d: () => ({ look: [0.3, 0.6] }) });
    // gotas pingando da borda da vela no mar, com anéis
    let gotas = '';
    [[-120, 0.0], [260, 0.7], [520, 1.3]].forEach(([lx, f]) => {
      const per = 1.8, q = ((((t + f) / per) % 1) + 1) % 1, [gx, gy] = B.pos(lx, -520), yy = lerp(gy, yw + 40, Math.min(1, q * 2.2) ** 2);
      if (q < 0.45) gotas += `<ellipse cx="${f1(gx)}" cy="${f1(yy)}" rx="6" ry="9" fill="#DDE8F4" ${stk(3)}/>`;
      const p = prog(q, 0.45, 1); if (p > 0 && p < 1) gotas += `<ellipse cx="${f1(gx)}" cy="${yw + 40}" rx="${f1(14 + 120 * p)}" ry="${f1(4 + 14 * p)}" fill="none" stroke="#C9D4EA" stroke-width="4" opacity="${r3(0.7 * (1 - p))}"/>`;
    });
    const s = noiteCalma(t) + reflexo(barco, yw, 0.33, { x0: 300, w: 1300, t }) + barco + gotas;
    return out(V(s, lerp(880, 940, E.inOut(u)), lerp(520, 560, u), lerp(1.0, 1.12, E.inOut(u))), { vig: 1.35 });
  }
  // o barco dos planos de perto (b, c, d): o mesmo lugar, Jesus se vira na proa e dá dois passos até eles
  const PERTO = { x: 760, y: 930, s: 0.85 };
  const passo = (t) => E.inOut(prog(t, T.vira + 0.35, T.vira + 1.25));
  const jesusPerto = (t, o = {}) => {
    const virado = t >= T.vira, p = passo(t);
    return { x: lerp(800, 560, p), flip: virado, walk: p > 0.02 && p < 0.98 ? t * 6.5 : null, look: virado ? [0.85, 0.3] : [0.9, -0.05], ...o };
  };
  // (b) "é que Jesus olhou para os discípulos e perguntou": ele se vira da proa para eles; eles levantam os olhos
  function scVira(t) {
    const olham = E.out(prog(t, T.vira + 0.1, T.vira + 0.5));
    const { barco } = barcoCalmo(t, { ...PERTO, j: jesusPerto(t), d: (k) => ({ look: L2([0.3, 0.6], [0.85, -0.45 - 0.1 * k], olham), wide: lerp(0.4, 0.75, olham) }) });
    const s = noiteCalma(t, { y: 560, luaX: 300, luaY: 170 }) + barco;
    return out(V(s, lerp(1020, 990, prog(t, T.olha, T.fala)), 560, lerp(1.02, 1.08, prog(t, T.olha, T.fala))), { vig: 1.35 });
  }
  // (c) "Por que vocês estão com tanto medo?": de perto, ele pergunta com calma (sem bronca); a mão aberta para eles
  function scPergunta(t) {
    const boca = falaEntre(t, wt(53, "Why"), fim(53));
    const { B, barco } = barcoCalmo(t, { ...PERTO, j: jesusPerto(t, { boca, armR: { to: [120, -210], hand: 'open' }, look: [0.85, 0.35], face: { brow: [[-0.22, 0.2], [-0.22, 0.2]], curve: 0.04 } }), d: () => ({ look: [0.85, -0.5] }) });
    const s = noiteCalma(t, { y: 560, luaX: 300, luaY: 170 }) + barco;
    const [hx, hy] = B.pos(560, BARCO.PROA[1] - 398);
    return out(V(s, hx - 60, hy + 120, lerp(1.95, 2.05, prog(t, T.fala, T.ainda))), { vig: 1.5 });
  }
  // (d) "Ainda não têm fé?": os dois juntos; ele ainda fala, e eles baixam os olhos no "fé"
  function scAinda(t) {
    const boca = falaEntre(t, wt(53, "Why"), fim(53)), baixa = E.inOut(prog(t, T.fe - 0.3, T.fe + 0.3));
    const { barco } = barcoCalmo(t, { ...PERTO, j: jesusPerto(t, { boca, armR: { to: [110, -180], hand: 'open' }, look: [0.85, 0.35], face: { brow: [[-0.22, 0.2], [-0.22, 0.2]], curve: 0.04 } }),
      d: (k) => ({ look: L2([0.85, -0.5], [0.4, 0.8], baixa), lid: 0.45 * baixa, wide: lerp(0.6, 0.2, baixa), brow: [[-0.6, 0.5], [-0.6, 0.5]] }) });
    const s = noiteCalma(t, { y: 560, luaX: 300, luaY: 170 }) + barco;
    return out(V(s, lerp(930, 910, prog(t, T.ainda, T.mem)), 590, lerp(1.38, 1.46, prog(t, T.ainda, T.mem))), { vig: 1.45 });
  }

  // ================================================================ 50. a memória: a praia ao anoitecer e o "Vamos atravessar"
  // (a) "Eles tinham acabado de ouvir Jesus dizer": a praia, a multidão, Jesus de pé no barco perto da margem
  function scPraia(t) {
    const u = prog(t, T.mem, T.vamos);
    const B = barcoGal(t, { x: 1380, y: 820, s: 0.46, rot: balanco(t, 0.05).rot, vela: 'enrolada', hora: 'tarde' });
    const gente = fig({ x: 200, y: BARCO.PISO, s: 1, c: JESUS, t, face: { blink: piscar(t, 5), look: [0.6, 0], curve: 0.15 }, armR: { to: [120, -170], hand: 'open' } }).tudo +
      fig({ x: -420, y: BARCO.PISO, s: 1, c: DISC(1), t, flip: false, face: { blink: piscar(t, 2), look: [0.8, -0.1] } }).tudo +
      fig({ x: 720, y: BARCO.PISO, s: 1, c: DISC(4), t, flip: true, face: { blink: piscar(t, 4), look: [0.8, -0.1] } }).tudo;
    let s = ceu('tarde', t, { solX: 1650, solY: 330 }) + montanhas(t, { y: 540, hora: 'tarde', alto: 0.6 }) + marGal(t, { y: 540, bravo: 0.08, hora: 'tarde', reflexo: 1650 });
    s += B.tudo(gente) + ondaFrente(t, { y: 820, bravo: 0.08, hora: 'tarde', d: 0.6 });
    s += praia(t, { lado: 'esq', yh: 540, topo: 760, base: 1180, hora: 'tarde' }) + multidao(t, { x0: -200, x1: 820, y0: 640, y1: 900, fileiras: 3, n: 7, s0: 0.3, s1: 0.52, c: POVO, olhar: 1, bracos: (i, tt) => (i % 5 === 1 ? 0.15 + 0.1 * Math.sin(tt * 3 + i) : 0) });
    return memoria(V(s, lerp(1000, 1150, E.inOut(u)), lerp(520, 560, u), lerp(1.0, 1.16, E.inOut(u))), t, T.mem);
  }
  // (b) "Vamos atravessar para o outro lado": de perto, ele aponta o outro lado do mar (boca nas palavras dele)
  function scVamos(t) {
    const u = prog(t, T.vamos, T.mapa), aponta = EZ.over(prog(t, T.vamos + 0.2, T.vamos + 0.55)), boca = falaEntre(t, wt(54, "Let"), fim(54));
    const B = barcoGal(t, { x: 820, y: 960, s: 0.9, rot: balanco(t, 0.05).rot * 0.5, vela: 'enrolada', hora: 'tarde', remos: false });
    const J = fig({ x: 300, y: BARCO.PISO, s: 1, c: JESUS, t, face: { blink: piscar(t, 5), look: [0.9, -0.1], curve: 0.18, open: boca },
      armR: { to: L2([110, -150], [300, -400], aponta), hand: aponta > 0.5 ? 'point' : 'mitt' }, armL: { to: [-100, -150], hand: 'mitt' } }).tudo;
    const d1 = fig({ x: -260, y: BARCO.PISO, s: 1, c: DISC(1), t, face: { blink: piscar(t, 2), look: L2([0.9, 0], [0.9, -0.5], aponta), wide: 0.3 * aponta } }).tudo;
    let s = ceu('tarde', t, { solX: 1700, solY: 380 }) + montanhas(t, { y: 600, hora: 'tarde', alto: 0.45 }) + marGal(t, { y: 600, bravo: 0.08, hora: 'tarde', reflexo: 1700 });
    s += B.tudo(d1 + J) + ondaFrente(t, { y: 980, bravo: 0.08, hora: 'tarde', d: 0.6 });
    const [hx, hy] = B.pos(300, BARCO.PISO - 398);
    return memoria(V(s, lerp(hx + 90, hx + 150, u), hy + 150, lerp(1.3, 1.26, u)), t, T.vamos, { semClarao: true });
  }

  // ================================================================ 51. o mapa: a rota, a tempestade no meio, a chegada
  // o barquinho do mapa (o mesmo desenho do mapaGalileia), na rota em u, com balanço bal (graus)
  function barcoMapa(u, bal = 0, s = 1) {
    const [bx, by] = rotaMapa(u), [nx, ny] = rotaMapa(Math.min(1, u + 0.02)), [qx, qy] = rotaMapa(Math.max(0, u - 0.02));
    const ang = (Math.atan2(ny - qy, nx - qx) * 180) / PI;
    return G(bx, by - 6, s, `<path d="M -34 0 L 34 0 Q 30 14 18 18 L -20 18 Q -30 12 -34 0 Z" fill="#7A5236" ${stk(4)}/><line x1="0" y1="0" x2="0" y2="-46" ${stk(4)}/><path d="M 2 -44 Q 26 -26 2 -6 Z" fill="#F4EAD2" ${stk(3.5)}/>`, ang * 0.3 + bal);
  }
  // o pé do quadro mais escuro nos planos do mapa (a legenda branca sobre o pergaminho claro)
  const PE_MAPA = `<defs><linearGradient id="b6pe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E140E" stop-opacity="0"/><stop offset="0.6" stop-color="#1E140E" stop-opacity="0.45"/><stop offset="1" stop-color="#1E140E" stop-opacity="0.6"/></linearGradient></defs><rect x="0" y="760" width="1920" height="320" fill="url(#b6pe)"/>`;
  // o anel dourado que acende no destino quando o barco chega
  const chegada = (t, t0) => { const p = prog(t, t0, t0 + 0.9), [ex, ey] = rotaMapa(1); return p > 0 && p < 1 ? `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="${f1(40 + 160 * E.out(p))}" fill="none" stroke="#E8B84A" stroke-width="${f1(12 * (1 - p) + 2)}" opacity="${r3(1 - p)}"/>` + brilho(ex, ey, 220, 0.6 * (1 - p)) : ''; };
  // (a) "Se Jesus disse que eles iam chegar do outro lado": a rota pontilhada corre até a outra margem, que ganha a marca
  function scRota(t) {
    const ro = E.inOut(prog(t, T.mapa + 0.25, T.chegar + 0.1)), mk = E.out(prog(t, T.chegar, T.chegar + 0.4));
    const s = mapaGalileia(t, { rota: ro, barco: false, marca: mk }) + barcoMapa(0.02) + chegada(t, T.lado - 0.1);
    return out(V(s, 960, lerp(548, 538, prog(t, T.mapa, T.balanca)), lerp(1.0, 1.04, prog(t, T.mapa, T.balanca))) + PE_MAPA, { vig: 1.3 });
  }
  // (b) "o barco podia balançar": perto do barquinho, debaixo da nuvem da tempestade, jogado de um lado para o outro
  const MEIO_ROTA = 0.47;
  function scBalanca(t) {
    const tp = E.out(prog(t, T.balanca - 0.1, T.balanca + 0.3)), bal = 22 * Math.sin(t * 7) * tp, fl = luzDe(t, [RAIO.balanca]);
    let s = mapaGalileia(t, { rota: 1, barco: false, marca: 1, tempestade: tp }) + barcoMapa(lerp(0.4, MEIO_ROTA, prog(t, T.balanca, T.enche)), bal, 1.1);
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="#E8F0FF" opacity="${r3(0.35 * fl)}"/>`;
    const [mx, my] = rotaMapa(MEIO_ROTA), ab = E.out(prog(t, T.balanca, T.balanca + 0.45));
    return out(V(s, lerp(960, mx, ab), lerp(538, my - 40, ab), lerp(1.04, 2.3, ab), tremor(t, RAIO.balanca, 8, 0.3)) + PE_MAPA, { vig: 1.4 });
  }
  // (c) "podia encher de água": o barco de verdade na tormenta, a água subindo dentro, Jesus dormindo na popa
  function scEnche(t) {
    const bl = balanco(t, 1, 2), u = prog(t, T.enche, T.mas), fl = luzDe(t, [RAIO.enche]);
    const B = barcoGal(t, { x: 1000, y: 840 + bl.dy * 0.6, s: 0.62, rot: bl.rot * 0.7, vela: 'batendo', agua: lerp(0.45, 0.85, E.inOut(u)), hora: 'tempestade', lamparina: 1, remos: false });
    const d = (i, x, seed) => fig({ x, y: BARCO.PISO, s: 1, c: MOLHADO(DISC(i)), t, lean: 8 * Math.sin(t * 3 + seed), face: { blink: piscar(t, seed), wide: 0.8, brow: [[-0.7, 0.5], [-0.7, 0.5]], curve: -0.35, look: [0.2, 0.7] }, armL: { to: [-110, -120], hand: 'fist' }, armR: { to: [120, -130], hand: 'fist' } }).tudo;
    const gente = jesusNaPopa(t) + d(2, -100, 1) + d(6, 380, 3) + d(1, 760, 5);
    let s = ceuTempestade(t, { y: 560, flash: fl }) + marGal(t, { y: 560, bravo: 1, hora: 'tempestade' }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 1, hora: 'tempestade', d: 0.9 });
    s += respingo(t, T.enche + 0.15, ...B.pos(700, -60), { s: 1.0, dir: -0.6, altura: 380 }) + respingo(t, T.enche + 0.95, ...B.pos(-200, -60), { s: 0.9, dir: -0.5, altura: 340, seed: 9 });
    s += vento(t, { ang: 186, n: 10, op: 0.35, sp: 1900 }) + chuva(t, { n: 220, op: 0.55, ang: -20 }) + relampago(t, RAIO.enche, { x: 1600, y1: 560 });
    return out(V(s, 960, lerp(520, 540, u), lerp(1.08, 1.16, u), tremor(t, T.enche + 0.15, 10, 0.4)), { vig: 1.45 });
  }
  // (d) "mas não ia afundar com o Filho de Deus dentro": o barquinho atravessa a nuvem e chega à outra margem
  function scChega(t) {
    const u = E.inOut(prog(t, T.mas + 0.15, T.deus)), tp = 1 - E.inOut(prog(t, T.mas + 0.9, T.deus - 0.1)), bal = 16 * Math.sin(t * 7) * tp;
    let s = mapaGalileia(t, { rota: 1, barco: false, marca: 1, tempestade: tp }) + barcoMapa(lerp(MEIO_ROTA, 1, u), bal, 1.1) + chegada(t, T.deus);
    const [mx, my] = rotaMapa(MEIO_ROTA), ab = E.inOut(prog(t, T.mas, T.mas + 1.1));
    return out(V(s, lerp(mx, 960, ab), lerp(my - 40, 540, ab), lerp(2.3, 1.04, ab) + 0.04 * prog(t, T.deus, T.luz)) + PE_MAPA, { vig: 1.35 });
  }

  // ================================================================ 52. as duas luzes
  // a lamparina de barro na mão, com a chama que o vento deita (dobra 0 a 1) e apaga (k 1 acesa, 0 apagada)
  function lampMao(x, y, s, t, k, dobra) {
    const fl = 1 + Math.sin(t * 23) * 0.12 + Math.sin(t * 9.1) * 0.1, h = 100 * fl * k, bx = 92, by = -24, dx = -dobra * h * 0.75, dy = -h * (1 - 0.4 * dobra);
    let g = `<path d="M -60 0 Q -60 -36 0 -36 Q 70 -36 92 -22 L 60 -10 Q 50 0 30 0 Z" fill="url(#jzBronze)" ${stk(5)}/><ellipse cx="0" cy="-36" rx="34" ry="9" fill="#8F6226" ${stk(4)}/>`;
    if (k > 0.03) {
      g += `<circle cx="${f1(bx + dx * 0.5)}" cy="${f1(by + dy * 0.5)}" r="${f1(h * 0.9)}" fill="url(#jzGlow)" opacity="0.8"/>`;
      g += `<path d="M ${bx - 14} ${by} C ${f1(bx - 20 + dx * 0.3)} ${f1(by + dy * 0.5)} ${f1(bx + dx * 0.8 - 8)} ${f1(by + dy * 0.8)} ${f1(bx + dx)} ${f1(by + dy)} C ${f1(bx + dx * 0.6 + 18)} ${f1(by + dy * 0.6)} ${f1(bx + 22)} ${f1(by + dy * 0.3)} ${bx + 14} ${by} Z" fill="#FFB43C" ${stk(4)}/>`;
      g += `<path d="M ${bx - 4} ${by - 4} C ${f1(bx - 6 + dx * 0.25)} ${f1(by + dy * 0.4)} ${f1(bx + dx * 0.5)} ${f1(by + dy * 0.55)} ${f1(bx + dx * 0.55)} ${f1(by + dy * 0.6)} C ${f1(bx + dx * 0.4 + 8)} ${f1(by + dy * 0.4)} ${bx + 8} ${f1(by + dy * 0.2)} ${bx + 4} ${by - 4} Z" fill="#FFF0B3"/>`;
    } else g += `<circle cx="${bx}" cy="${by}" r="5" fill="#3A2A22"/>`;
    return G(x, y, s, g);
  }
  // a fumaça que sobe do pavio apagado (coordenadas da tela), torcendo e indo com o vento
  function fumaca(t, t0, x, y, s = 1) {
    const p = prog(t, t0, t0 + 2.2);
    if (p <= 0 || p >= 1) return '';
    let d = `M ${f1(x)} ${f1(y)}`;
    for (let k = 1; k <= 10; k++) { const q = (k / 10) * Math.min(1, p * 2.2), yy = y - q * 260 * s, xx = x + q * 170 * s + Math.sin(q * 9 + t * 5) * 22 * s * q; d += ` L ${f1(xx)} ${f1(yy)}`; }
    return `<path d="${d}" fill="none" stroke="#B8BCC8" stroke-width="${f1(12 * s)}" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(0.6 * (1 - p))}"/>`;
  }
  // (a) "O medo não apagou o poder de Jesus": a lamparina da popa, junto de Jesus dormindo, segue acesa na tempestade
  function scLuzPopa(t) {
    const bl = balanco(t, 0.8, 1), u = prog(t, T.luz, T.apaga0), fl = luzDe(t, [RAIO.luz]);
    const B = barcoGal(t, { x: 2250, y: 1160 + bl.dy * 0.4, s: 1.5, rot: bl.rot * 0.4, vela: 'batendo', agua: 0.4, hora: 'tempestade', lamparina: 1, remos: false });
    let s = ceuTempestade(t, { y: 500, flash: fl }) + marGal(t, { y: 500, bravo: 0.9, hora: 'tempestade' }) + B.tudo(jesusNaPopa(t)) + ondaFrente(t, { y: B.y + 30, bravo: 0.9, hora: 'tempestade', d: 0.95 });
    s += vento(t, { ang: 186, n: 10, op: 0.32, sp: 1800 }) + chuva(t, { n: 200, op: 0.5, ang: -18 }) + relampago(t, RAIO.luz, { x: 1500, y1: 500, raio: false });
    const [lx, ly] = B.pos(BARCO.LAMP[0] + 60, BARCO.LAMP[1] + 60), [jx, jy] = B.pos(-900, -360);
    return out(V(s, lerp(lx * 0.5 + jx * 0.5 + 120, lx * 0.6 + jx * 0.4 + 60, E.inOut(u)), lerp(ly * 0.5 + jy * 0.5 + 60, ly * 0.55 + jy * 0.45 + 40, u), lerp(1.0, 1.14, E.inOut(u))), { vig: 1.45 });
  }
  // o discípulo com a lamparina na mão, no meio do barco (coordenadas do barco); k e dobra da chama
  const LAMP_D = { i: 3, x: 300, mao: [130, -205], s: 1.5 };
  // a chama na tela, para o barco B (y: o chão onde ele pisa): a boca da lamparina na mão
  const chamaD = (B, y = BARCO.PISO) => B.pos(LAMP_D.x + LAMP_D.mao[0] - 40 + 92 * LAMP_D.s, y + LAMP_D.mao[1] + 30 - 24 * LAMP_D.s);
  function discLamp(t, k, o = {}) {
    return fig({ x: LAMP_D.x, y: o.y ?? BARCO.PISO, s: 1, c: MOLHADO(DISC(LAMP_D.i)), t, lean: o.lean || 0,
      face: { blink: piscar(t, 3), wide: o.wide ?? 0.7, brow: [[-0.65, 0.5], [-0.65, 0.5]], curve: -0.3, mw: 18, look: o.look || [0.4, 0.5] },
      armR: { to: LAMP_D.mao, hand: 'mitt', prop: (x, y) => lampMao(x - 40, y + 30, LAMP_D.s, t, k, o.dobra || 0) }, armL: { to: [LAMP_D.mao[0] - 60, LAMP_D.mao[1] + 30], hand: 'mitt', front: true } }).tudo;
  }
  // (b) "mas apagou a confiança deles": o vento deita a chama na mão do discípulo e apaga no segundo "apagou"
  function scApaga(t) {
    const bl = balanco(t, 0.8, 3);
    const k = t < T.apagou - 0.1 ? 1 : 1 - prog(t, T.apagou - 0.1, T.apagou + 0.04), dobra = lerp(0.2, 0.85, prog(t, T.apaga0, T.apagou)) + 0.15 * Math.sin(t * 31);
    const B = barcoGal(t, { x: 1250, y: 1180 + bl.dy * 0.3, s: 1.0, rot: bl.rot * 0.3, vela: 'batendo', agua: 0.5, hora: 'tempestade', remos: false });
    const apagado = prog(t, T.apagou, T.apagou + 0.5);
    // de pé no banco (mais alto que a borda), para a lamparina ficar acima do costado
    const yD = BARCO.PISO - 110, D = discLamp(t, k, { y: yD, dobra, wide: lerp(0.7, 1, apagado), look: L2([0.75, 0.45], [0.8, 0.2], apagado) });
    let s = ceuTempestade(t, { y: 520 }) + marGal(t, { y: 520, bravo: 0.9, hora: 'tempestade' }) + B.tudo(D) + ondaFrente(t, { y: B.y + 30, bravo: 0.9, hora: 'tempestade', d: 0.95 });
    // a chama na tela (para a luz quente no rosto e a fumaça)
    const [cx, cy] = chamaD(B, yD);
    s += OP(0.55 * k, `<circle cx="${f1(cx - 60)}" cy="${f1(cy - 60)}" r="380" fill="url(#jzGlow)" style="mix-blend-mode:screen"/>`);
    s += tinta('#25304A', 0.4 * apagado) + fumaca(t, T.apagou, cx, cy - 6, 1.1);
    s += vento(t, { ang: 186, n: 12, op: 0.4, sp: 2100, seed: 8 }) + chuva(t, { n: 220, op: 0.55, ang: -20 });
    return out(V(s, cx - 150, cy - 110, lerp(1.5, 1.58, prog(t, T.apaga0, T.duas)), tremor(t, T.apagou - 0.05, 5, 0.3)), { vig: 1.5 });
  }
  // (c) "a confiança deles na palavra que ele já tinha dado": as duas luzes no mesmo barco: o discípulo no escuro, com a
  // fumaça ainda subindo, e a lamparina acesa junto de Jesus na popa. A câmera vai do escuro para a luz.
  function scDuas(t) {
    const bl = balanco(t, 0.85, 4), u = prog(t, T.duas, T.fim), fl = luzDe(t, [RAIO.duas]);
    const B = barcoGal(t, { x: 960, y: 830 + bl.dy * 0.5, s: 0.6, rot: bl.rot * 0.5, vela: 'batendo', agua: 0.55, hora: 'tempestade', lamparina: 1, remos: false });
    const outros = fig({ x: -160, y: BARCO.PISO + 60, s: 1, c: MOLHADO(DISC(0)), t, face: { blink: piscar(t, 1), wide: 0.7, brow: [[-0.65, 0.5], [-0.65, 0.5]], curve: -0.3, look: [0.6, 0.4] }, armL: { to: [-100, -170], hand: 'fist' }, armR: { to: [110, -180], hand: 'fist' } }).tudo +
      fig({ x: 760, y: BARCO.PISO + 40, s: 1, c: MOLHADO(DISC(1)), t, flip: true, face: { blink: piscar(t, 2), wide: 0.7, brow: [[-0.65, 0.5], [-0.65, 0.5]], curve: -0.3, look: [0.6, 0.4] }, armL: { to: [-100, -170], hand: 'fist' }, armR: { to: [110, -180], hand: 'fist' } }).tudo;
    const gente = jesusNaPopa(t) + outros + discLamp(t, 0, { wide: 0.9, look: [0.5, 0.6] });
    let s = ceuTempestade(t, { y: 560, flash: fl }) + marGal(t, { y: 560, bravo: 0.9, hora: 'tempestade' }) + B.tudo(gente) + ondaFrente(t, { y: B.y + 30, bravo: 0.9, hora: 'tempestade', d: 0.9 });
    s += vento(t, { ang: 186, n: 10, op: 0.32, sp: 1900 }) + chuva(t, { n: 200, op: 0.5, ang: -18 }) + relampago(t, RAIO.duas, { x: 1700, y1: 560, raio: false });
    // o escuro em volta e a poça de luz da lamparina da popa (que alcança Jesus)
    const [lx, ly] = B.pos(BARCO.LAMP[0] + 80, BARCO.LAMP[1] + 80), [cx, cy] = chamaD(B), id = 'b6lz' + (UID++);
    s += `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(lx + 150)}" cy="${f1(ly + 60)}" r="560"><stop offset="0.3" stop-color="#05070C" stop-opacity="0"/><stop offset="1" stop-color="#05070C" stop-opacity="0.7"/></radialGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
    s += `<circle cx="${f1(lx + 120)}" cy="${f1(ly + 60)}" r="360" fill="url(#jzGlow)" opacity="0.4" style="mix-blend-mode:screen"/>`;
    s += fumaca(t, T.apagou, cx, cy, 0.6);
    const p = E.inOut(prog(t, T.duas + 0.2, T.fim - 0.4));
    return out(V(s, lerp(cx - 40, lx + 260, p), lerp(cy - 60, ly + 80, p), lerp(1.25, 1.5, p)), { vig: 1.5 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.paz, f: scCartao, ref: null, cut: true },
    { a: T.paz, b: T.olha, f: scPaz, ref: 'Mark 4:40', cut: true },
    { a: T.olha, b: T.fala, f: scVira, ref: null, cut: true },
    { a: T.fala, b: T.ainda, f: scPergunta, ref: null, cut: true },
    { a: T.ainda, b: T.mem, f: scAinda, ref: null, cut: true },
    { a: T.mem, b: T.vamos, f: scPraia, ref: 'Mark 4:35', cut: true },
    { a: T.vamos, b: T.mapa, f: scVamos, ref: null, cut: true },
    { a: T.mapa, b: T.balanca, f: scRota, ref: null, cut: true },
    { a: T.balanca, b: T.enche, f: scBalanca, ref: null, cut: true },
    { a: T.enche, b: T.mas, f: scEnche, ref: null, cut: true },
    { a: T.mas, b: T.luz, f: scChega, ref: null, cut: true },
    { a: T.luz, b: T.apaga0, f: scLuzPopa, ref: null, cut: true },
    { a: T.apaga0, b: T.duas, f: scApaga, ref: null, cut: true },
    { a: T.duas, b: T.fim, f: scDuas, ref: null },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [T.cap + 0.3, 'tambor', 0.55],                                                    // o selo da 4ª resposta
    [T.vira, 'pano', 0.35], [T.vira + 0.4, 'passos_b', 0.25],                         // ele se vira e dá dois passos
    [T.mem, 'projetor', 0.3], [T.mem + 0.1, 'multidao', 0.2],                         // a memória da praia
    [T.vamos + 0.2, 'pano', 0.3],                                                     // o braço apontando
    [T.mapa, 'pergaminho', 0.4], [T.mapa + 0.25, 'escrita', 0.35], [T.chegar, 'carimbo', 0.35], [T.lado - 0.1, 'ceu_abre', 0.2],
    [T.balanca, 'whoosh2', 0.4], [T.balanca, 'vento_a', 0.35, T.enche - T.balanca], [RAIO.balanca, 'trovao', 0.45],
    [T.enche, 'chuva', 0.45, T.mas - T.enche], [T.enche, 'vento_a', 0.4, T.mas - T.enche], [T.enche + 0.15, 'agua', 0.45], [T.enche + 0.95, 'agua', 0.4], [RAIO.enche, 'trovao', 0.5],
    [T.mas, 'whoosh2', 0.4], [T.deus, 'ceu_abre', 0.35],                              // a câmera abre; o barco chega
    [T.luz, 'chuva', 0.4, T.fim - T.luz], [T.luz, 'vento_a', 0.35, T.fim - T.luz], [T.luz, 'tocha', 0.25, T.apaga0 - T.luz], [RAIO.luz, 'trovao', 0.45],
    [T.apaga0, 'tocha', 0.4, T.apagou - T.apaga0 + 0.05], [T.apagou - 0.12, 'whoosh2', 0.5], // a rajada apaga a chama
    [T.duas + 0.3, 'coracao', 0.3], [RAIO.duas, 'trovao', 0.35],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 8
// Bloco 8: o fim (frases 57 a 61; de LIMITES[7] = at(57) a LIMITES[8] = at(62), onde começa a chamada do bloco 9,
// pelo montar.cjs). Marcos 4:41 e a memória de Marcos 2:11-12.
// Os discípulos olham para Jesus, apavorados, e depois uns para os outros, cochichando a pergunta (bocas); a memória em
// sépia de Jesus curando um doente que se levanta da maca; o céu de estrelas descendo até o mar parado; os quatro
// selos que se juntam no pergaminho; a pessoa de hoje vendo a chuva parar na janela; o barco no mar calmo ao
// amanhecer, Jesus sentado entre os discípulos, o silêncio dele; e o sol nascendo, o barco chegando à outra margem.
const BLOCO_8 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');

  // ================================================================ tempos
  const T = {
    ini: LIMITES[7], apav: wt(57, "overwhelmed"), olhando: wt(57, "looking") - 0.25, quem: wt(57, "Who") - 0.3,
    cura: at(58), curar: wt(58, "heal"), mas: wt(58, "but") - 0.25,
    selos: at(59), junta: wt(59, "put"), quatro: wt(59, "four"), entende: wt(59, "understand") - 0.25, claro: wt(59, "night") - 0.3,
    aurora: at(60), com: wt(60, "with") - 0.25, silencio: wt(60, "His") - 0.3,
    sol: at(61), chega: wt(61, "word"),
    fim: LIMITES[8],
  };

  // ================================================================ peças deste bloco
  // o reflexo do barco no mar liso (o desenho espelhado na linha d'água, recortado abaixo dela)
  function reflexo(svg, yw, op = 0.32, o = {}) {
    const id = 'b7rf' + (UID++), r = rng(o.seed || 3);
    let s = `<clipPath id="${id}"><rect x="-3000" y="${f1(yw + 2)}" width="8000" height="4000"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><g opacity="${r3(op)}" transform="translate(0 ${f1(2 * yw)}) scale(1 -1)">${svg}</g>`;
    for (let i = 0; i < 14; i++) { const y = yw + 8 + i * 22, x = (o.x0 ?? 300) + r() * (o.w ?? 1300), wd = 80 + r() * 220; s += `<line x1="${f1(x + Math.sin((o.t || 0) * 1.5 + i) * 8)}" y1="${f1(y)}" x2="${f1(x + wd)}" y2="${f1(y)}" stroke="${o.cor || '#9AA8C8'}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`; }
    return s + '</g>';
  }
  // rosto de quem acabou de ver o mar obedecer: olho arregalado, sobrancelha lá em cima, boca fechada
  const pasmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), wide: 1, brow: [[-0.35, 0.9], [-0.35, 0.9]], curve: -0.12, mw: 16, ...o });
  // o barco parado na noite calma (o mesmo lugar do bloco 6): os quatro sentados e Jesus de pé na proa, olhando o mar.
  // o.d(k): opções de cada discípulo (face, lean, armR, boca...)
  const SENTADOS = [{ i: 3, x: -700 }, { i: 0, x: -400 }, { i: 2, x: -100 }, { i: 1, x: 200 }];
  const PERTO = { x: 760, y: 930, s: 0.85 };
  function barcoNoite(t, o = {}) {
    const B = barcoGal(t, { x: o.x ?? PERTO.x, y: o.y ?? PERTO.y, s: o.s ?? PERTO.s, vela: 'cheia', vento: 0.05, agua: 0.4, hora: 'noite', lamparina: 1, remos: false });
    let gente = '';
    SENTADOS.forEach((d, k) => {
      const e = o.d ? o.d(k) : {};
      gente += fig({ x: d.x, y: BARCO.PISO + 120, s: 1, c: MOLHADO(DISC(d.i)), t, lean: e.lean || 0, tilt: e.tilt || 0, face: pasmo(t, d.i + 2, e.face || {}),
        armL: e.armL || { to: [-60, -150], hand: 'mitt' }, armR: e.armR || { to: [70, -150], hand: 'mitt' } }).tudo;
    });
    gente += fig({ x: BARCO.PROA[0] - 60, y: BARCO.PROA[1], s: 1, c: MOLHADO(JESUS), t, cloakWind: 0, face: { blink: piscar(t, 5), look: [0.9, -0.05], brow: [[0, 0.18], [0, 0.18]], curve: 0.18, lid: 0.04, mw: 22 } }).tudo;
    return { B, barco: B.tudo(gente) };
  }
  const noiteCalma = (t, o = {}) => ceu('noite', t, { luaX: o.luaX ?? 300, luaY: o.luaY ?? 170 }) + montanhas(t, { y: o.y ?? 560, hora: 'noite', alto: 0.55 }) + marGal(t, { y: o.y ?? 560, bravo: 0, hora: 'noite', reflexo: o.luaX ?? 300, estrelas: 50 });
  // a mesa de madeira escura sob o pergaminho (a mesma do bloco 1)
  function mesa(t) {
    let s = rect(-600, -500, 3120, 2100, '#2E1F16');
    for (let i = 0; i < 12; i++) s += `<path d="M -600 ${i * 160 - 300} C 300 ${i * 160 - 340} 1500 ${i * 160 - 260} 2520 ${i * 160 - 310}" stroke="#23170F" stroke-width="7" fill="none" opacity="0.7"/>`;
    return s + brilho(960, 470, 1100, 0.32 + 0.03 * Math.sin(t * 3)) + ciscos(t, -200, -200, 2300, 1400, 24, 3, '#F6D9A0');
  }

  // ================================================================ 53. "Quem é este que até o vento e o mar lhe obedecem?"
  // (a) "Logo depois, os discípulos ficaram apavorados": começa em Jesus, de pé, olhando o mar parado; a câmera corre
  // até os discípulos, que não tiram os olhos dele
  function scApavorados(t) {
    const { barco } = barcoNoite(t, { d: (k) => ({ face: { look: [0.85, -0.45 - 0.08 * k] } }) });
    const s = noiteCalma(t) + barco;
    const p = E.inOut(prog(t, T.ini + 0.5, T.apav + 0.2));
    return out(V(s, lerp(1440, 760, p), lerp(560, 610, p), lerp(1.7, 1.5, p) + 0.04 * prog(t, T.apav, T.olhando)), { vig: 1.45 });
  }
  // (b) "olhando uns para os outros e perguntando": os olhos saem de Jesus e vão de um para o outro
  function scUnsOutros(t) {
    const q = (dt) => E.inOut(prog(t, T.olhando + dt, T.olhando + dt + 0.25));
    const aJesus = [0.85, -0.45];
    const olhar = [
      L2(aJesus, [0.9, 0.05], q(0.25)),                                                  // 3 olha para o 0
      L2(L2(aJesus, [0.9, 0.05], q(0.25)), [-0.9, 0.05], q(1.1)),                        // 0: para o 2, depois para o 3
      L2(L2(aJesus, [-0.9, 0.05], q(0.35)), [0.9, 0.05], q(1.3)),                        // 2: para o 0, depois para o 1
      L2(aJesus, [-0.9, 0.05], q(0.5)),                                                  // 1 olha para o 2
    ];
    const { barco } = barcoNoite(t, { d: (k) => ({ face: { look: olhar[k] }, tilt: olhar[k][0] * 5 }) });
    const s = noiteCalma(t) + barco;
    return out(V(s, lerp(620, 660, prog(t, T.olhando, T.quem)), 600, lerp(1.55, 1.62, prog(t, T.olhando, T.quem))), { vig: 1.45 });
  }
  // (c) "Quem é este...?": dois deles cochicham, de perto; o mais novo pergunta com a mão do lado da boca, o mais velho
  // completa, os dois espiando Jesus (fora do quadro, à direita)
  function scCochicho(t) {
    const bA = falaEntre(t, wt(57, "Who"), wt(57, "even") - 0.05), bB = falaEntre(t, wt(57, "even"), fim(57));
    const espia = Math.sin(PI * prog(t, wt(57, "wind") - 0.1, wt(57, "sea") + 0.5));
    const { B, barco } = barcoNoite(t, { d: (k) => {
      if (k === 2) return { lean: -4, tilt: -5, face: { look: L2([-0.9, 0.1], [0.9, -0.4], espia), open: bA, brow: [[-0.3, 0.8], [-0.3, 0.8]] }, armL: { to: [-118, -335], hand: 'open' } };
      if (k === 1) return { lean: 3, tilt: 5, face: { look: L2([0.9, 0.1], [0.9, -0.4], espia), open: bB, brow: [[-0.3, 0.8], [-0.3, 0.8]] } };
      return { face: { look: [0.85, -0.45] } };
    } });
    const s = noiteCalma(t) + barco;
    const [hx, hy] = B.pos(-250, BARCO.PISO + 120 - 398);
    return out(V(s, hx, hy + 40, lerp(2.0, 2.1, prog(t, T.quem, T.cura))), { vig: 1.5 });
  }

  // ================================================================ 54. já tinham visto Jesus curar doentes
  // (a) memória em sépia: o doente sentado na maca; Jesus estende a mão aberta e ele se levanta (Marcos 2:11-12)
  const DOENTE = { skin: '#C68B59', hair: '#3A2A22', hairType: 'short', beard: true, beardLen: 10, robe: '#9A8E7A', sash: '#6A5E4A', shoe: '#5A3A22' };
  function scCura(t) {
    const u = prog(t, T.cura, T.mas), k = 1 - E.inOut(prog(t, T.curar - 0.2, T.curar + 0.45)), alegria = E.out(prog(t, T.curar + 0.2, T.curar + 0.7));
    let s = ceu('dia', t, { nuvens: false }) + rect(-600, 560, 3120, 1100, '#D9BE8E');
    // a casa de fundo e o povo olhando
    s += `<rect x="200" y="210" width="760" height="380" fill="#E2CDA4" ${stk(6)}/><rect x="180" y="190" width="800" height="36" fill="#B89A6A" ${stk(5)}/><rect x="470" y="380" width="150" height="210" rx="70" fill="#5A4636" ${stk(5)}/><rect x="760" y="300" width="90" height="80" fill="#5A4636" ${stk(5)}/>`;
    s += `<rect x="1320" y="260" width="620" height="330" fill="#E8D6B0" ${stk(6)}/><rect x="1300" y="240" width="660" height="34" fill="#B89A6A" ${stk(5)}/>`;
    s += multidao(t, { x0: 100, x1: 1900, y0: 620, y1: 660, fileiras: 2, n: 9, s0: 0.42, s1: 0.5, c: POVO, olhar: 0.2, seed: 21, bracos: (i, tt) => alegria * (i % 3 === 0 ? 0.7 + 0.2 * Math.sin(tt * 6 + i) : 0) });
    // a maca (pano entre duas varas)
    s += `<line x1="1000" y1="836" x2="1460" y2="836" stroke="#6A4A2A" stroke-width="14" stroke-linecap="round"/><path d="M 1030 812 L 1430 812 L 1420 842 L 1040 842 Z" fill="#E8DFD3" ${stk(5)}/><line x1="1000" y1="806" x2="1460" y2="806" stroke="#6A4A2A" stroke-width="14" stroke-linecap="round"/>`;
    // o doente: sentado na maca (fraco) e, na palavra de Jesus, de pé, de braços para cima
    const face = { blink: piscar(t, 4), look: L2([-0.8, -0.2], [-0.7, -0.4], alegria), lid: 0.35 * (1 - alegria), wide: 0.7 * alegria, brow: [[-0.4 + 0.2 * alegria, 0.3 + 0.5 * alegria], [-0.4 + 0.2 * alegria, 0.3 + 0.5 * alegria]], curve: lerp(-0.15, 0.45, alegria), mw: 20 };
    const bracos = { armL: { to: L2([-70, -120], [-170, -470], alegria), hand: alegria > 0.5 ? 'open' : 'mitt' }, armR: { to: L2([70, -120], [170, -470], alegria), hand: alegria > 0.5 ? 'open' : 'mitt' } };
    const D = k > 0.03 ? sentado({ x: 1230, y: 812, s: 0.9, k, c: DOENTE, t, flip: true, face, ...bracos }).tudo : fig({ x: 1230, y: 812, s: 0.9, c: DOENTE, t, flip: true, face, ...bracos, bob: -Math.abs(Math.sin(t * 7)) * 10 * alegria }).tudo;
    // Jesus de pé, a mão aberta estendida para ele (sem luz nenhuma saindo da mão)
    const J = fig({ x: 700, y: 860, s: 0.95, c: JESUS, t, face: { blink: piscar(t, 5), look: [0.9, 0.2], curve: 0.3, brow: [[0.05, 0.2], [0.05, 0.2]], lid: 0.05 }, armR: { to: L2([110, -150], [250, -300], E.out(prog(t, T.cura + 0.2, T.cura + 0.7))), hand: 'open' } }).tudo;
    s += J + D;
    return memoria(V(s, lerp(980, 1000, u), lerp(560, 580, u), lerp(1.12, 1.2, E.inOut(u))), t, T.cura);
  }
  // (b) "mas nunca tinham visto ele mandar na natureza": do céu de estrelas a câmera desce até o mar parado e o barco
  function scNatureza(t) {
    const u = E.inOut(prog(t, T.mas, T.selos)), yw = 760;
    const B = barcoGal(t, { x: 960, y: yw, s: 0.32, vela: 'cheia', vento: 0.05, agua: 0.4, hora: 'noite', lamparina: 1, remos: false });
    const gente = SENTADOS.map((d) => fig({ x: d.x, y: BARCO.PISO + 120, s: 1, c: MOLHADO(DISC(d.i)), t }).tudo).join('') + fig({ x: BARCO.PROA[0] - 60, y: BARCO.PROA[1], s: 1, c: MOLHADO(JESUS), t, cloakWind: 0 }).tudo;
    const barco = B.tudo(gente);
    const s = ceu('noite', t, { luaX: 1380, luaY: 40 }) + montanhas(t, { y: 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1380, estrelas: 50 }) + reflexo(barco, yw, 0.33, { x0: 500, w: 900, t }) + barco;
    return out(V(s, 960, lerp(120, 600, u), lerp(1.05, 1.0, u)), { vig: 1.35 });
  }

  // ================================================================ 55. as quatro respostas juntas
  // (a) "Quando você junta essas quatro respostas": os quatro selos, cada um num canto do pergaminho, correm para o meio
  const CANTO = [[-440, -200], [440, -200], [-440, 210], [440, 210]], JUNTO = [[-86, -86], [86, -86], [-86, 86], [86, 86]];
  function scJuntas(t) {
    const k = E.inOut(prog(t, T.junta - 0.15, T.junta + 0.45)), bate = prog(t, T.junta + 0.45, T.junta + 1.2), PY = 460;
    let s = mesa(t) + pergaminhoMarcos(t, { y: PY, selos: 4, seloPos: (i) => L2(CANTO[i], JUNTO[i], k), seloS: lerp(0.5, 0.64, k) });
    if (bate > 0 && bate < 1) s += brilho(960, PY, 420 + 200 * bate, 0.7 * (1 - bate)) + `<circle cx="960" cy="${PY}" r="${f1(200 + 300 * E.out(bate))}" fill="none" stroke="#E8B84A" stroke-width="${f1(10 * (1 - bate) + 2)}" opacity="${r3(1 - bate)}"/>`;
    s += brilho(960, PY, 330, 0.35 * prog(t, T.junta + 0.45, T.quatro + 0.3) * (1 + 0.1 * Math.sin(t * 4)));
    const z = lerp(1.0, 1.28, E.inOut(prog(t, T.junta, T.entende)));
    return out(V(s, 960, lerp(470, PY, prog(t, T.selos, T.entende)), z, tremor(t, T.junta + 0.45, 7, 0.3)), { vig: 1.4 });
  }
  // (b) "entende o que aquela noite ensina para sua vida até hoje": a pessoa de hoje no quarto; no "noite" a chuva da
  // janela para, as nuvens abrem e aparece a lua; ela levanta os olhos e o rosto se acalma
  function janelaClara(t, k, jx = 1420) {
    if (k <= 0.01) return '';
    const x0 = jx - 230, x1 = jx + 230, y0 = 150, y1 = 640, id = 'b7jn' + (UID++), r = rng(17);
    let g = rect(x0, y0, x1 - x0, y1 - y0, '#1A2448');
    for (let i = 0; i < 26; i++) g += `<circle cx="${f1(x0 + r() * 460)}" cy="${f1(y0 + r() * 380)}" r="${f1(1.5 + r() * 2.5)}" fill="#F3EEDC" opacity="${r3(0.4 + 0.5 * r())}"/>`;
    g += `<circle cx="${jx + 90}" cy="260" r="150" fill="url(#jzGlowW)" opacity="0.4"/><circle cx="${jx + 90}" cy="260" r="40" fill="#F3EBD2"/><circle cx="${jx + 106}" cy="251" r="35" fill="#1A2448"/>`;
    g += `<path d="M ${x0} 560 L ${x0 + 90} 520 L ${x0 + 150} 540 L ${x0 + 240} 500 L ${x0 + 330} 530 L ${x1} 510 L ${x1} ${y1} L ${x0} ${y1} Z" fill="#070A12"/>`;
    let s = `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath><g clip-path="url(#${id})" opacity="${r3(k)}">${g}</g>`;
    // o caixilho por cima de novo
    s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="#3A3A44" stroke-width="22"/><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" ${stk(6)}/><line x1="${jx}" y1="${y0}" x2="${jx}" y2="${y1}" stroke="#3A3A44" stroke-width="16"/><line x1="${x0}" y1="${(y0 + y1) / 2}" x2="${x1}" y2="${(y0 + y1) / 2}" stroke="#3A3A44" stroke-width="16"/>`;
    // o luar entrando no quarto
    s += `<path d="M ${x0} ${y1 + 26} L ${x1} ${y1 + 26} L ${x1 + 260} 1500 L ${x0 - 420} 1500 Z" fill="#C8D6F0" opacity="${r3(0.1 * k)}"/>`;
    return s;
  }
  function scHoje(t) {
    const Q = quartoHoje(t), claro = E.inOut(prog(t, T.claro, T.claro + 1.4)), olha = E.inOut(prog(t, T.entende + 0.5, T.entende + 1.1));
    const face = { blink: piscar(t, 3), look: L2([0.1, 0.5], [0.9, -0.5], olha), brow: [[lerp(-0.5, -0.1, claro), lerp(0.4, 0.2, claro)], [lerp(-0.5, -0.1, claro), lerp(0.4, 0.2, claro)]], curve: lerp(-0.3, 0.2, claro), lid: lerp(0.25, 0.1, olha) };
    const p = sentado({ x: 700, y: 690, s: 0.9, c: HOJE, t, face, armL: { to: [-60, -170] }, armR: { to: [70, -170] } });
    const s = Q.fundo + janelaClara(t, claro) + p.tudo + Q.frente;
    const u = prog(t, T.entende, T.aurora);
    return out(V(s, lerp(900, 980, E.inOut(u)), lerp(520, 500, u), lerp(1.08, 1.2, E.inOut(u))), { vig: 1.4 });
  }

  // ================================================================ 56. ao amanhecer: Jesus no barco, com eles
  // o barco ao amanhecer, com os discípulos remando devagar e Jesus sentado no meio deles
  const REMAM = [{ i: 0, x: -660 }, { i: 2, x: -330 }, { i: 1, x: 330 }, { i: 4, x: 640 }];
  function barcoAurora(t, o = {}) {
    const rem = t * 2.2;
    const B = barcoGal(t, { x: o.x, y: o.y, s: o.s, rot: balanco(t, 0.06, 2).rot, vela: 'cheia', vento: 0.4, agua: 0.12, hora: 'aurora', remos: o.remos !== false, remada: rem, lamparina: 0.5 });
    let gente = '';
    REMAM.forEach((d, k) => {
      const ph = o.remos === false ? 0 : Math.sin(rem + k), mao = o.remos === false ? [130, -150] : [95 + 45 * ph, -190 + 18 * ph];
      gente += fig({ x: d.x, y: BARCO.PISO + 120, s: 1, c: DISC(d.i), t, lean: 5 * ph, face: { blink: piscar(t, d.i + 1), look: d.x < 0 ? [0.9, 0.1] : [-0.9, 0.1], curve: 0.12 }, flip: d.x > 0, armL: { to: [mao[0] - 150, mao[1]], hand: 'fist' }, armR: { to: mao, hand: 'fist' } }).tudo;
    });
    gente += fig({ x: 0, y: BARCO.PISO + 120, s: 1, c: JESUS, t, face: { blink: piscar(t, 5), look: o.look || [0.7, 0.2], curve: 0.25, brow: [[-0.1, 0.15], [-0.1, 0.15]], lid: 0.15, mw: 22, ...(o.face || {}) }, armL: { to: [-70, -150], hand: 'mitt' }, armR: { to: [80, -150], hand: 'mitt' } }).tudo;
    return { B, barco: B.tudo(gente) };
  }
  const manha = (t, o = {}) => ceu('aurora', t, { solX: o.solX ?? 1500, solY: o.solY ?? 640 }) + montanhas(t, { y: o.y ?? 600, hora: 'aurora', alto: 0.5 }) + marGal(t, { y: o.y ?? 600, bravo: 0, hora: 'aurora', reflexo: o.solX ?? 1500, reflexoOp: o.reflexoOp ?? 0.6 });
  // (a) "Se Jesus mandou você atravessar e está": o barco atravessa o lago parado na primeira luz
  function scAurora(t) {
    const u = prog(t, T.aurora, T.com), yw = 790;
    const { barco } = barcoAurora(t, { x: lerp(760, 960, u), y: yw, s: 0.36 });
    const s = manha(t) + reflexo(barco, yw, 0.3, { x0: 500, w: 900, t, cor: '#FFE8CC' }) + barco;
    return out(V(s, lerp(900, 1020, u), 520, lerp(1.0, 1.06, u)), { vig: 1.3 });
  }
  // (b) "com você no barco": de perto, ele sentado no meio deles
  const PERTO_A = { x: 960, y: 940, s: 0.8, remos: false };
  function scEntre(t) {
    const u = prog(t, T.com, T.silencio);
    const { barco } = barcoAurora(t, PERTO_A);
    const s = manha(t, { y: 560, solX: 1700 }) + barco;
    return out(V(s, 960, 600, lerp(1.2, 1.26, u)), { vig: 1.35 });
  }
  // (c) "o silêncio dele não é abandono": o rosto dele, calado e sereno, olhando para eles (boca fechada)
  function scSilencio(t) {
    const u = prog(t, T.silencio, T.sol);
    const { B, barco } = barcoAurora(t, { ...PERTO_A, look: L2([0.6, 0.3], [-0.6, 0.35], E.inOut(prog(t, T.silencio + 0.9, T.silencio + 1.5))), face: { curve: 0.42, brow: [[0, 0.32], [0, 0.32]], lid: 0 } });
    const s = manha(t, { y: 560, solX: 1700 }) + barco;
    const [hx, hy] = B.pos(0, BARCO.PISO + 120 - 398);
    return out(V(s, hx + 40, hy + 40, lerp(2.3, 2.45, E.inOut(u))), { vig: 1.45 });
  }

  // ================================================================ 57. o sol nasce e o barco chega à outra margem
  function scChegada(t) {
    const u = prog(t, T.sol, T.fim), sobe = E.out(prog(t, T.sol, T.sol + 3.4)), vai = E.out(prog(t, T.sol, T.chega)), yw = 800;
    const solY = lerp(640, 330, sobe), bx = lerp(520, 1120, vai);
    const B = barcoGal(t, { x: bx, y: yw, s: 0.42, rot: balanco(t, 0.04, 3).rot, vela: 'cheia', vento: 0.3, agua: 0.1, hora: 'aurora', remada: t * 2.2 * (1 - prog(t, T.chega - 0.4, T.chega)), lamparina: 0.3 });
    const gente = REMAM.map((d) => fig({ x: d.x, y: BARCO.PISO + 120, s: 1, c: DISC(d.i), t, flip: d.x > 0 }).tudo).join('') + fig({ x: 0, y: BARCO.PISO + 120, s: 1, c: JESUS, t, face: { look: [0.9, -0.1], curve: 0.25 } }).tudo;
    const barco = B.tudo(gente);
    let s = ceu('aurora', t, { solX: 1560, solY }) + montanhas(t, { y: 600, hora: 'aurora', alto: 0.5 }) + marGal(t, { y: 600, bravo: 0, hora: 'aurora', reflexo: 1560, reflexoOp: 0.4 + 0.6 * sobe });
    s += praia(t, { lado: 'dir', yh: 600, topo: 1750, base: 1100, hora: 'aurora' }) + reflexo(barco, yw, 0.28, { x0: 200, w: 1000, t, cor: '#FFE8CC' }) + barco;
    s += passaros(t, 4, 240, 7);
    return out(V(s, lerp(1180, 1140, E.inOut(u)), lerp(400, 560, E.inOut(prog(t, T.sol, T.chega))), lerp(1.08, 1.0, E.inOut(u))), { vig: 1.25 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.ini, b: T.olhando, f: scApavorados, ref: 'Mark 4:41', cut: true },
    { a: T.olhando, b: T.quem, f: scUnsOutros, ref: null, cut: true },
    { a: T.quem, b: T.cura, f: scCochicho, ref: null, cut: true },
    { a: T.cura, b: T.mas, f: scCura, ref: 'Mark 2:11-12', cut: true },
    { a: T.mas, b: T.selos, f: scNatureza, ref: null, cut: true },
    { a: T.selos, b: T.entende, f: scJuntas, ref: null, cut: true },
    { a: T.entende, b: T.aurora, f: scHoje, ref: null, cut: true },
    { a: T.aurora, b: T.com, f: scAurora, ref: null },
    { a: T.com, b: T.silencio, f: scEntre, ref: null, cut: true },
    { a: T.silencio, b: T.sol, f: scSilencio, ref: null, cut: true },
    { a: T.sol, b: T.fim, f: scChegada, ref: null },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [T.apav - 0.1, 'coracao', 0.35],                                                   // o susto de quem viu o mar obedecer
    [T.olhando + 0.25, 'pano', 0.25],                                                  // as cabeças virando
    [T.cura, 'projetor', 0.3], [T.curar - 0.2, 'pano', 0.35], [T.curar + 0.25, 'multidao', 0.3], // a memória da cura
    [T.mas + 0.1, 'whoosh2', 0.2],                                                     // a câmera desce do céu
    [T.selos, 'pergaminho', 0.35], [T.junta - 0.1, 'whoosh2', 0.35], [T.junta + 0.45, 'carimbo', 0.5], [T.quatro, 'ceu_abre', 0.3],
    [T.entende, 'chuva', 0.3, T.claro + 0.8 - T.entende], [T.claro + 0.3, 'ceu_abre', 0.25], // a chuva da janela para
    [T.aurora, 'brisa', 0.3, T.fim - T.aurora], [T.aurora + 0.2, 'passaros', 0.25],   // o amanhecer
    [T.sol + 0.3, 'ceu_abre', 0.35], [T.sol + 0.6, 'passaros', 0.3], [T.chega - 0.05, 'baque', 0.25], // o sol; o barco encosta na areia
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 9
// Bloco 9: a chamada do fim (frases 62 e 63; versão em inglês sem o pedido de inscrição; texto aprovado pelo Giovanni em 2026-12-04). De LIMITES[8] = at(62) a
// LIMITES[9] = AUDIO_END + 0,2, quando entra sozinho o cartão final com o app. Mesmo desenho da chamada aprovada no
// "Me afastei de Deus" (cenas/9.js de lá): lembrar de alguém, mandar o vídeo, o amigo recebe, o botão de inscrição.
// Planos: a pessoa de hoje, de manhã, na janela com o mar calmo, lembra de alguém (balão com o amigo sentado debaixo
// de uma nuvem de chuva: o problema que não passa); ela manda o vídeo pelo celular e o avião de papel atravessa a
// tela; no quarto do amigo, à noite, com chuva na janela, o celular acende e ilumina o rosto dele; o botão de
// inscrição é apertado e vira "inscrito".
const BLOCO_9 = (() => {
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // o amigo do balão e do quarto: roupa de hoje, outras cores
  const AMIGO = { skin: '#A86B3C', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 4, robe: '#8E3A3A', tee: '#2A2A30', jeans: '#3A3A44', shoe: '#2A2A30', moderno: true };
  const T = { lembra: at(62), envia: at(63), toca: wt(63, "Send", 0.4), recebe: wt(63, "No", -0.15), inscreve: LIMITES[9], fim: LIMITES[9] };

  // o avião de papel
  const aviao = (x, y, rot, s) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s)})"><path d="M -60 0 L 60 -30 L 0 30 Z" fill="#FFFFFF" ${stk(5)}/><path d="M 60 -30 L -10 10 L 0 30 Z" fill="#D9D3C8" ${stk(4)}/></g>`;
  // nuvenzinha de chuva em cima do amigo (no balão): a chuva cai só embaixo dela
  function nuvemChuva(t, x, y, s) {
    let g = '';
    const r = rng(17);
    for (let i = 0; i < 9; i++) { const gx = -70 + r() * 140, gy = ((r() * 150 + t * 260) % 150); g += `<line x1="${f1(gx)}" y1="${f1(30 + gy)}" x2="${f1(gx - 6)}" y2="${f1(54 + gy)}" stroke="#7E92B4" stroke-width="5" stroke-linecap="round"/>`; }
    g += `<path d="M -95 20 Q -110 -20 -70 -26 Q -60 -66 -16 -58 Q 10 -88 50 -62 Q 96 -66 98 -24 Q 122 0 96 24 Z" fill="#7A8296" ${stk(6)}/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)})">${g}</g>`;
  }
  // a sala de manhã: parede clara, janela com o céu limpo e o mar calmo (a tempestade passou)
  function salaManha(t) {
    let s = rect(-600, -500, 3120, 2100, '#E6DCCB');
    for (let i = 0; i < 18; i++) s += `<line x1="${-500 + i * 170}" y1="-500" x2="${-500 + i * 170}" y2="900" stroke="#D8CCB8" stroke-width="6"/>`;
    const id = 'b8Jn' + (UID++), x0 = 1080, x1 = 1640, y0 = 170, y1 = 640;
    s += `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath><g clip-path="url(#${id})">`;
    s += rect(x0, y0, x1 - x0, y1 - y0, '#A9D0EE') + brilho(1500, 260, 220, 0.7, 'jzGlowW') + `<circle cx="1500" cy="260" r="46" fill="#FFF8DC"/>`;
    s += `<path d="M ${x0} 520 L ${x0 + 140} 470 L ${x0 + 260} 500 L ${x0 + 400} 455 L ${x1} 495 L ${x1} ${y1} L ${x0} ${y1} Z" fill="#7E9A7A" ${stk(4)}/>`;
    s += rect(x0, 540, x1 - x0, 100, '#5E9CCB') + `<line x1="${x0 + 60}" y1="570" x2="${x0 + 200}" y2="570" stroke="#CFE6F6" stroke-width="5" stroke-linecap="round"/><line x1="${x0 + 300}" y1="600" x2="${x0 + 480}" y2="600" stroke="#CFE6F6" stroke-width="5" stroke-linecap="round"/>`;
    s += `</g><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="#FFFFFF" stroke-width="22"/><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" ${stk(6)}/><line x1="${(x0 + x1) / 2}" y1="${y0}" x2="${(x0 + x1) / 2}" y2="${y1}" stroke="#FFFFFF" stroke-width="16"/>`;
    s += `<rect x="${x0 - 30}" y="${y1}" width="${x1 - x0 + 60}" height="26" rx="6" fill="#F4EFE6" ${stk(5)}/>`;
    s += `<path d="M ${x0} ${y1 + 26} L ${x1} ${y1 + 26} L ${x1 + 260} 1500 L ${x0 - 420} 1500 Z" fill="#FFF6DC" opacity="0.22"/>`;
    s += rect(-600, 900, 3120, 700, '#B89C7E') + `<line x1="-600" y1="900" x2="2520" y2="900" ${stk(5)}/>`;
    return s;
  }

  // ---------------------------------------------------------------- 58. "Lembrou de alguém que está no meio de um problema que não passa?"
  function scLembra(t) {
    const t0 = T.lembra, bal = pop(t, t0 + 0.4, 0.4);
    let s = salaManha(t);
    const P = { x: 760, y: 920, s: 1.05 };
    s += fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2, face: { look: [-0.6, -0.6], curve: -0.05, brow: [[-0.3, 0.55], [-0.3, 0.55]], blink: piscar(t, 0.6) },
      armR: { to: [60, -330], hand: 'mitt', front: true }, armL: { to: [-70, -190], front: true } }).tudo;
    if (bal > 0.01) {
      const bx = 440, by = 300;
      // o amigo encolhido, sentado, de cabeça baixa, com a nuvem só em cima dele
      const amigo = sentado({ x: 0, y: 0, s: 1, c: AMIGO, t, noShadow: true, face: { look: [0, 0.8], lid: 0.45, curve: -0.45, brow: [[-0.5, 0.45], [-0.5, 0.45]], blink: piscar(t, 2) },
        armR: { to: [40, -180], hand: 'mitt', front: true }, armL: { to: [-40, -175], hand: 'mitt', front: true } }).tudo;
      s += `<g transform="translate(${bx} ${by}) scale(${r3(bal)})"><circle cx="238" cy="214" r="11" fill="#FFF6E8" ${stk(4)}/><circle cx="200" cy="176" r="18" fill="#FFF6E8" ${stk(4)}/><ellipse rx="220" ry="170" fill="#FFF6E8" ${stk(6)}/>` +
        `<g transform="translate(0 128) scale(0.48)">${amigo}</g>` + nuvemChuva(t, 0, -105, 0.7) + `</g>`;
    }
    return out(cam(s, 860, 540, 1.05 + 0.05 * prog(t, t0, T.envia)), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 59. "Compartilha esse vídeo com essa pessoa. Sem cobrança nenhuma, só manda."
  // Metade 1: ele toca no botão de enviar e o avião de papel sai voando. Metade 2: no quarto do amigo, à noite, com
  // chuva na janela, o avião chega, o celular acende e ilumina o rosto dele.
  function scEnvia(t) {
    const t0 = T.envia, toca = T.toca, sai = prog(t, toca, T.recebe);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    // na tela: a miniatura do vídeo (o barco na tempestade) e o botão de enviar
    const bt = 1 + 0.25 * Math.sin(clamp(prog(t, toca - 0.1, toca + 0.2)) * PI);
    const tela = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/><rect x="-56" y="-108" width="112" height="63" rx="6" fill="#2A3446"/>` +
      `<path d="M -40 -62 Q -20 -72 0 -62 Q 20 -52 40 -62 L 40 -45 L -40 -45 Z" fill="#4A6488"/><path d="M -22 -66 L 22 -66 L 16 -58 L -16 -58 Z" fill="#7A5236"/><line x1="0" y1="-66" x2="0" y2="-92" stroke="#E8E2D6" stroke-width="2"/>` +
      `<circle cx="0" cy="-80" r="12" fill="#FFFFFF" opacity="0.85"/><path d="M -4 -87 L 8 -80 L -4 -73 Z" fill="#2A3446"/>` +
      `<rect x="-56" y="-36" width="80" height="7" rx="3.5" fill="#B9B2A6"/><rect x="-56" y="-22" width="54" height="6" rx="3" fill="#D9D3C8"/>` +
      `<g transform="translate(0 70) scale(${r3(bt)})"><rect x="-50" y="-22" width="100" height="44" rx="22" fill="${C.b500}"/><path d="M -16 -10 L 20 0 L -16 10 L -10 0 Z" fill="#FFFFFF"/></g>`;
    s += celular(960, 470, 2.55, tela);
    // o dedo
    const dy = lerp(160, 0, E.inOut(prog(t, t0 + 0.1, toca))) + 30 * E.out(prog(t, toca, toca + 0.4));
    s += `<path d="M 935 ${f1(640 + dy)} L 935 ${f1(760 + dy)} L 995 ${f1(820 + dy)} L 995 1200 L 1075 1200 L 1075 ${f1(700 + dy)} Q 1075 ${f1(640 + dy)} 1005 ${f1(640 + dy)} Z" fill="${HOJE.skin}" ${stk(6)}/>`;
    if (sai > 0) s += aviao(lerp(960, 2300, E.in(sai)), lerp(650, 120, sai) - Math.sin(sai * PI) * 120, -20, 1.6);
    return out(s, { vig: 1.1 });
  }
  function scRecebe(t) {
    const t0 = T.recebe, luz = E.out(prog(t, t0 + 0.25, t0 + 0.6)), olha = E.inOut(prog(t, t0 + 0.5, t0 + 1.2));
    const Q = quartoHoje(t, { celular: false });
    const tela = `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="${luz > 0.5 ? '#F8F6F1' : '#0E0E14'}"/>` + (luz > 0.5 ? `<rect x="-56" y="-60" width="112" height="63" rx="6" fill="#2A3446"/><circle cx="0" cy="-28" r="14" fill="#FFFFFF"/>` : '');
    // o amigo sentado na cama, com as duas mãos no celular na frente do peito (por dentro dos ombros: cotovelos para baixo)
    const amigo = sentado({ x: 700, y: 690, s: 0.9, c: AMIGO, t, hy: 4 * olha,
      face: { look: [lerp(0.5, 0.15, olha), lerp(0.2, 0.85, olha)], lid: lerp(0.5, 0.15, olha), curve: lerp(-0.45, 0.05, olha), brow: [[-0.5, lerp(0.25, 0.6, olha)], [-0.5, lerp(0.25, 0.6, olha)]], blink: piscar(t, 1.2) },
      armR: { to: [22, -196], hand: 'mitt', front: true, prop: (x, y) => celular(x - 6, y - 52, 0.34, tela, 0) }, armL: { to: [-30, -188], hand: 'mitt', front: true } }).tudo;
    let s = Q.fundo + amigo + Q.frente + brilho(712, 520, 300, 0.5 * luz, 'jzGlowW');
    // o avião entra pela janela, à direita, e pousa no celular
    const av = prog(t, t0, t0 + 0.5);
    if (av < 1) s += aviao(lerp(1500, 730, E.out(av)), lerp(330, 600, av), lerp(200, 160, av), 1.0);
    return out(cam(s, 800, 500, 1.45 + 0.08 * prog(t, t0, T.inscreve)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 60. "E se inscreve no canal pra ver mais histórias da Bíblia contadas assim."
  // O botão de inscrição grande, vermelho; uma mão toca, ele vira cinza com o sino; brilho e partículas.
  function scInscreve(t) {
    const t0 = T.inscreve, toca = wt(64, 'inscreve', 0.15), vira = prog(t, toca, toca + 0.15), bt = 1 - 0.08 * Math.sin(clamp(prog(t, toca - 0.08, toca + 0.18)) * PI);
    const some = E.in(prog(t, T.fim - 0.5, T.fim));
    let s = rect(-600, -500, 3120, 2100, '#F4EFE6') + brilho(960, 470, 700, 0.25);
    const ent = EZ.over(prog(t, t0, t0 + 0.4));
    const cor = vira > 0.5 ? '#D9D3C8' : '#D93A2E', txt = vira > 0.5 ? 'INSCRITO' : 'INSCREVER-SE', tc = vira > 0.5 ? '#3A3A44' : '#FFFFFF';
    s += `<g transform="translate(960 470) scale(${r3(ent * bt)})"><rect x="-330" y="-80" width="660" height="160" rx="80" fill="${cor}" ${stk(9)}/><text x="${vira > 0.5 ? 40 : 0}" y="24" text-anchor="middle" font-family="Gasoek One" font-size="66" fill="${tc}">${txt}</text>` +
      (vira > 0.5 ? `<g transform="translate(-200 0) rotate(${f1(Math.sin((t - toca) * 18) * 18 * Math.max(0, 1 - (t - toca) * 1.5))})"><path d="M -30 20 L 30 20 L 22 6 L 22 -14 C 22 -34 -22 -34 -22 -14 L -22 6 Z" fill="#3A3A44"/><circle cx="0" cy="28" r="8" fill="#3A3A44"/></g>` : '') + `</g>`;
    if (vira > 0) { const r = rng(9); for (let i = 0; i < 14; i++) { const a = r() * 2 * PI, d = 380 + 260 * E.out(prog(t, toca, toca + 0.7)), op = 1 - prog(t, toca + 0.2, toca + 0.9); s += `<circle cx="${f1(960 + Math.cos(a) * d)}" cy="${f1(470 + Math.sin(a) * d * 0.5)}" r="${f1(6 + r() * 8)}" fill="${['#E4B750', C.b500, '#D93A2E'][i % 3]}" opacity="${r3(op)}"/>`; } }
    // a mão que toca
    // sobe, toca e desce até sair do quadro (não fica por cima da legenda)
    const my = lerp(1300, 560, E.inOut(prog(t, t0 + 0.2, toca))) + 800 * E.in(prog(t, toca + 0.25, toca + 0.8));
    s += `<path d="M 1040 ${f1(my)} L 1040 ${f1(my + 120)} L 1100 ${f1(my + 180)} L 1100 ${f1(my + 700)} L 1180 ${f1(my + 700)} L 1180 ${f1(my + 60)} Q 1180 ${f1(my)} 1110 ${f1(my)} Z" fill="${HOJE.skin}" ${stk(6)}/>`;
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="${C.paper}" opacity="${r3(some)}"/>`;
    return out(s, { vig: 0.6 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[8], b: T.envia, f: scLembra, ref: null, cut: true },
    { a: T.envia, b: T.recebe, f: scEnvia, ref: null, cut: true, dark: true },
    { a: T.recebe, b: T.inscreve, f: scRecebe, ref: null, cut: true, dark: true },
  ];
  const som = [
    [T.lembra, 'passaros', 0.25, T.envia - T.lembra], [T.lembra + 0.4, 'toque', 0.3],
    [T.toca, 'toque', 0.45], [T.toca + 0.1, 'whoosh2', 0.45],
    [T.recebe, 'chuva', 0.3, T.inscreve - T.recebe], [T.recebe + 0.25, 'notificacao', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
const SOM = [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som];
