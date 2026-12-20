// ====================================================================== comum.js
// Peças comuns do longo "Quem deu um nome a Deus? Os 7 nomes" (16:9, 1920×1080), carregadas antes dos blocos de cenas
// pelo montar.cjs. Mesmo padrão do comum.js de pilatos-lavou-as-maos (de onde vêm os limites, os cartões, a memória, a
// tela final e a multidão) e de nova-jerusalem (céu, montanhas, fogo, rochedo, costas, silhueta). O boneco (fig,
// figGira), out(), kf, kf2, EZ, falar, piscar, tremor, riscos, raios, ciscos, passaros, muro, bandeira, cortina,
// lamparina, potinho estão no boneco-lib.js da raiz; cam, hills, cloud, rect, shade, rng, prog, lerp, clamp, E, f1, pop,
// flipX, measure, endCard no lib.js.
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda (Anton, duas linhas) fica em y ~868 a ~1040: rosto e mão que importam
// ficam acima de y 840. Os cenários desenham de x -600 a 2520 e y -500 a 1500, para a câmera poder afastar e tremer.
// Toda cena devolve out(olhar(svg, cx, cy, zoom)) (ou out(svg)); cada peça abaixo devolve um texto svg.
// Regras do episódio:
//  - Deus nunca aparece com corpo: é voz, luz e fogo (a sarça, o raio de luz que desce, o brilho que pulsa na fala).
//  - O Anjo do Senhor é uma figura de luz, sem rosto: anjo(...). Nada de asas (o texto não fala em asas).
//  - Mãos sem dedos (o boneco já faz); braço sem quebrar (a mão não atravessa o ombro em linha reta: contorne com uma
//    chave no meio); todo plano com movimento de câmera (aproxima na fala forte, afasta para revelar, empurrão no corte);
//    uma ideia por plano, poucos elementos; sem sangue (a faca de Abraão nunca encosta em Isaque); nada na tela que a
//    Bíblia não diga; texto escrito só nos cartões (nomeCard, cartaoVersiculo, placa).
//
// ÍNDICE (assinaturas; o = objeto de opções, tudo opcional salvo dito o contrário)
//  1. limites e fala
//     LIMITES[k]                  início do bloco k + 1 (bloco k vai de LIMITES[k - 1] a LIMITES[k]; bloco k = parte k do
//                                 roteiro; PARTS[k - 1] é a 1ª frase do bloco k)
//     seg(i), fim(i), at(i)       início e fim da frase i; at(i) = seg(i) - 0,25 (o corte entra um pouco antes da fala)
//     sub(i, k)                   [início, fim] do bloco k da legenda da frase i
//     wt(i, 'palavra', d) e pw(i, 'palavra', d)   instante da palavra na frase i (pw = wt - 0,04). Palavra repetida na
//                                 frase: wtn(i, 'palavra', n) (a n-ésima vez, a partir de 1)
//     bocaDe(t, i), falaEntre(t, a, b)  abertura da boca (0 a 1) de quem fala a frase i, ou entre a e b
//     PI, mix(a, b, k), mix3([c0, c1, c2], k), suave(pontos, fechado), curva(P, fechada), tinta(cor, op)
//     olhar(svg, wx, wy, z, sx, sy)  câmera: o ponto (wx, wy) vai ao centro do quadro, com zoom z e tremor (sx, sy)
//     brilho(x, y, r, op, id)     círculo de luz ('jzGlow' quente, 'jzGlowW' branca, 'pnFogo' fogo, 'pnLuzQ' calor)
//     iris(x, y, r), PE_LEGENDA, ND_DEFS (filtros pnSil, pnRimQ, pnRimF e os degradês pnFogo, pnLuzQ, njRaio):
//     ponha ND_DEFS no começo do svg de toda cena que usa sil(), fogueira(), raiosLuz() ou anjo()
//     ganchoTxt(t, 'LINHA 1|LINHA 2', tPulso, tSai)   o texto do gancho no 1º quadro (bloco 1)
//  2. personagens (objetos de cor e roupa para fig({ x, y, s, c, t, face, armL, armR, walk, flip, ... }).tudo):
//     MOISES, MOISES_JOVEM (o pastor em Horebe tinha 80 anos: o mesmo MOISES), JACO, ABRAAO, SARA, ISAQUE (menino,
//     desenhe com s menor), HAGAR, ISMAEL (menino), GIDEAO, ARAO, HUR, JOSUE, POVO(i), GUERREIRO(i) (amalequitas e
//     midianitas: roupas escuras), JOAO (João Batista, Jo 1:29), JESUS (de longe, sem close com expressão forte),
//     SALOMAO, HOJE (a pessoa de hoje, do bloco 7 e 13)
//     anjo(x, y, s, t, o)         o Anjo do Senhor: figura alta de luz, sem rosto (pés em (x, y); s = 1: ~520 px).
//                                 o.op, o.fala (0 a 1: o brilho pulsa enquanto ele fala), o.sentado (sob a árvore, Jz 6:11)
//     luzDoCeu(t, x, o)           a voz que vem do céu (Gn 22:11, Gn 21:17): raios de luz que descem até (x, o.y) e um
//                                 brilho no alto. o.op, o.fala (0 a 1)
//     costas(o)                   o mesmo fig, visto de costas
//     sil(svg, o)                 silhueta com contorno de luz (o.rim 'pnRimQ' quente ou 'pnRimF' frio)
//  3. céu, deserto e montanhas
//     HORAS, ceu(tipo, t, o)      'dia' | 'tarde' | 'sangue' | 'noite' | 'aurora' (o.solX, o.solY, o.lua, o.luaX...)
//     montanhas(t, o)             cadeias ao longe (o.hora, o.y, o.alto, o.vales, o.seed)
//     deserto(t, o)               a cena inteira: céu, montanhas e dunas. o.hora ('dia', 'tarde', 'noite', 'aurora',
//                                 'sangue'), o.y (horizonte, 600), o.seed, o.pedras (true), o.tufos (true), o.mont (true)
//     areia(hora)                 as três cores da areia daquela hora
//     raiosLuz(t, x, y, op, abre, n, alt), centelhas(cx, base, t, n, seed, w, alt, op)
//  4. fogo, sarça, rocha e altar
//     fogueira(x, y, w, h, t, seed, o)   fogo de três camadas (o.n, o.halo, o.semHalo, o.vento, o.op)
//     sarca(x, y, s, t, o)        a sarça que pega fogo e não se queima (Êx 3:2): o arbusto verde inteiro, o fogo por cima.
//                                 o.fogo (0 a 1), o.fala (0 a 1: o fogo cresce e clareia na voz). s = 1: ~460 px de largura
//     arbusto(x, y, s, t, seed)   arbusto verde (sem fogo)
//     rochedo(x, y, s, luz)       a rocha (Jz 6:21): ~900 px de largura em s = 1, base em y
//     altar(x, y, s, t, o)        altar de pedras empilhadas (base em y; s = 1: ~420 px). o.lenha (true: lenha em cima),
//                                 o.fogo (0 a 1), o.k (0 a 1: as pedras vão subindo, uma a uma)
//  5. tenda, árvore, lagar, fonte e objetos
//     tenda(x, y, s, t, o)        a tenda de pano escuro dos patriarcas (chão em y; s = 1: ~700 px). o.luz (0 a 1: a
//                                 lamparina acesa lá dentro), o.noite (0 a 1)
//     arvore(x, y, s, t, o)       a grande árvore (Jz 6:11; Gn 21:15 "debaixo de um arbusto" é o arbusto)
//     lagar(x, y, s, t)           o tanque de prensar uvas (Jz 6:11): devolve { fundo, frente }; quem está dentro vai
//                                 entre os dois (a borda da frente cobre da cintura para baixo). Boca em y; s = 1: ~620 px
//     fonte(x, y, s, t, o)        a fonte no deserto (Gn 16:7; 21:19): poça de água limpa entre pedras, com capim.
//                                 o.k (0 a 1: aparece), o.brilho (0 a 1: a luz da revelação)
//     vasilha(x, y, s, rot, o)    a vasilha de couro com água (Gn 21:14); o.vazia (true: murcha)
//     carneiro(x, y, s, t, o)     o carneiro de chifres torcidos (Gn 22:13); o.preso (0 a 1: os chifres presos no
//                                 arbusto e ele puxando); pés em y, olhando para a direita (o.flip)
//     faca(rot), brasas(t), lenhaFeixe(rot), vara(rot)   objetos para a mão (prop do braço) ou soltos com G(x, y, s, ...)
//     templo(x, y, s, o)          o templo de Salomão, pequeno, no alto do monte (2Cr 3:1)
//     estrelasN(t, o)             o céu de estrelas que Abrão contou (Gn 15:5): só as estrelas, por cima de ceu('noite')
//  6. cartões
//     NOMES[n - 1] = { nome, ref, quem }   os sete nomes ('deus': o próprio Deus disse; 'altar' | 'lugar')
//     nomeCard(t, t0, n, o)       abre cada nome: os sete selos numa fila, "1º NOME" e o nome. Selo bate em t0 + 0,3.
//     marca(x, y, n, k, anel)     o selo dourado do nome n (k = escala; anel 0 a 1: o anel saindo)
//     cartaoVersiculo(t, t0, texto, ref, o), capitulo(...), medalha(txt, fs), seloN(x, y, s, n, op), lupa(...)
//     placa(x, y, txt, k, o)      plaquinha de pedra com uma palavra (LUGAR, ALTAR); k = escala (entra com estalo)
//  7. memória, legenda, tela final e espera: memoria(inner, t, t0, o), comLegenda(cenas), telaFinal(t, t0), aguarda(t, k)
//  8. deitado e sentado: deita(o, rot, px, py, kx, ky, extra), sentado(o)
//  9. figurante e multidão: figP(x, y, s, c, t, o), multidao(t, o); celular(x, y, s, tela, rot)
//
// SONS (lista som de cada bloco: [instante, 'nome', volume 0 a 1] ou [t, 'nome', vol, duração] para ambiente): ver SONS
//   (fogo, brasas, vento_a, brisa, passaros, ovelha, passos_terra, passos_b, agua, gole, pedras, baque, tambor, carimbo,
//   whoosh2, sino_grave, riser, ceu_abre, coracao, multidao, clamor, espada, trompa_a, pano, pergaminho, tinido_a...).
// ---------------------------------------------------------------------- 1. limites e fala
// bloco k = parte k do roteiro (narracao.txt); o bloco 7 é a pausa do app; o 13 termina no fim da fala
const LIMITES = [0, ...PARTS.slice(1).map((i) => SEGS[i][0] - 0.25), AUDIO_END + 0.2];
// abertura da boca de quem fala a frase i (ou um trecho dela), medida na narração
const bocaDe = (t, i) => falar(t, seg(i), fim(i));
const falaEntre = (t, a, b) => falar(t, a, b);
// palavra exata com folga para o gesto chegar junto. Lê o início de cada palavra direto do SEGS (5º item), e não do
// wordTime do lib.js, porque o CHUNKS que ele usa só nasce no index.html depois do scenes.js: assim o wt também
// funciona na hora em que o bloco carrega (na lista som, numa constante). Sem a palavra, devolve o início da frase.
function wt(i, w, d = 0) {
  if (w.includes('#')) { const [p, n] = w.split('#'); return wtn(i, p, +n, d); } // 'palavra#2' = a 2ª vez na frase (versão em inglês)
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const n = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = n(w);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo) return ts[k] + d;
  if (typeof console !== 'undefined') console.log(`ERRO: palavra '${w}' não está na frase ${i}`);
  return s[0] + d;
}
// mistura de duas cores hex (k de 0 a 1) e de três (k de 0 a 1 passando pela do meio)

const PI = Math.PI;
// instante da palavra w na frase i (lê o SEGS; funciona na hora em que o bloco carrega)
const pw = (i, w, d = 0) => wt(i, w, d - 0.04); // = wordTime do lib.js (0,04 s antes do início medido), como no gancho aprovado
// câmera: o ponto (wx, wy) do cenário vai para o centro do quadro, com zoom z e tremor (sx, sy)
const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
const hex2 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
// íris: o quadro fica preto, menos um círculo de raio r em volta de (x, y)
const iris = (x, y, r) => (r > 1400 ? '' : r < 1 ? `<rect width="${W}" height="${H}" fill="#000"/>` : `<path d="M 0 0 H ${W} V ${H} H 0 Z M ${f1(x - r)} ${f1(y)} a ${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0 a ${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0 Z" fill="#000" fill-rule="evenodd"/>`);
// sombra embaixo, para a legenda ler em cima de qualquer cena
const PE_LEGENDA = `<defs><linearGradient id="plPeLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.55" stop-color="#000" stop-opacity="0.32"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient></defs><rect x="0" y="790" width="${W}" height="${H - 790}" fill="url(#plPeLeg)"/>`;
// silhueta (escura) e contorno de luz (claro) para quem está no monte
const PL_DEFS = `<defs><filter id="plSil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.05  0 0 0 0 0.06  0 0 0 1 0"/></filter><filter id="plRim" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.52  0 0 0 0 0.56  0 0 0 0 0.66  0 0 0 1 0"/></filter></defs>`;

// ---------------------------------------------------------------------- personagens

// a n-ésima vez que a palavra w aparece na frase i (n a partir de 1); sem ela, o início da frase
function wtn(i, w, n = 1, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const nn = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = nn(w);
  let c = 0;
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nn(ws[k]) === alvo && ++c === n) return ts[k] + d;
  if (typeof console !== 'undefined') console.log(`ERRO: palavra '${w}' (${n}ª) não está na frase ${i}`);
  return s[0] + d;
}
// filtros e degradês deste episódio (os ids pn* e nj* vêm do nova-jerusalem, para as peças copiadas de lá funcionarem)
const ND_DEFS = `<defs>
  <filter id="pnSil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.06  0 0 0 0 0.04  0 0 0 0 0.05  0 0 0 1 0"/></filter>
  <filter id="pnRimQ" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.66  0 0 0 0 0.32  0 0 0 1 0"/></filter>
  <filter id="pnRimF" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.58  0 0 0 0 0.64  0 0 0 0 0.8  0 0 0 1 0"/></filter>
  <radialGradient id="pnFogo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4C8" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFB040" stop-opacity="0.6"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></radialGradient>
  <radialGradient id="pnLuzQ" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FF9A3C" stop-opacity="0.55"/><stop offset="1" stop-color="#FF7A20" stop-opacity="0"/></radialGradient>
  <linearGradient id="njRaio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DC" stop-opacity="0.95"/><stop offset="1" stop-color="#FFF6DC" stop-opacity="0"/></linearGradient>
  <radialGradient id="ndAnjo" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/><stop offset="0.55" stop-color="#FFF4D6" stop-opacity="0.92"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0.75"/></radialGradient>
  <linearGradient id="ndAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0E8"/><stop offset="1" stop-color="#2F7FA8"/></linearGradient>
  <linearGradient id="ndAmarga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AA27A"/><stop offset="1" stop-color="#5E6644"/></linearGradient>
</defs>`;

// Texto do gancho no 1º quadro (do Pilatos, aprovado em 2026-12-07): duas linhas em Anton no terço de cima, a de cima
// branca e a de baixo maior e dourada, com borda preta grossa, sombra dura e uma faixa escura atrás. Entra com um soco
// de escala, dá um pulso em tPulso e sai subindo em tSai (padrão: o fim da 1ª frase).
function ganchoTxt(t, txt, tPulso = -9, tSai = fim(0)) {
  const sai = prog(t, tSai + 0.05, tSai + 0.35), op = 1 - sai;
  if (op <= 0) return '';
  const [l1, l2] = txt.split('|');
  const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, tPulso - 0.05, tPulso + 0.3)));
  const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt_) =>
    `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt_}</text>`;
  return `<defs><linearGradient id="ndOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
    `<linearGradient id="ndTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
    `<rect width="${W}" height="430" fill="url(#ndTopo)" opacity="${r3(op)}"/>` +
    `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
    `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 96, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#ndOuro)', l2)}</g></g>`;
}

// ---------------------------------------------------------------------- 2. personagens
// Moisés: velho (tinha 80 anos quando foi ao faraó, Êx 7:7), barba grisalha longa, pano claro na cabeça, túnica terra.
const MOISES = { skin: '#B98256', hair: '#D9D3C8', browCol: '#8A847C', hairType: 'cloth', cloth: '#E8DFD3', band: '#7B5A3A', beard: true, beardLen: 26, robe: '#7A5A3E', sash: '#C9A45A', shoe: '#4A3222' };
const MOISES_JOVEM = MOISES;
// Jacó: cabelo cheio escuro, barba média, túnica roxa gasta.
const JACO = { skin: '#C68B59', hair: '#3A2A22', hairType: 'wild', beard: true, beardLen: 14, robe: '#6E5A7A', sash: '#B89A5A', shoe: '#4A3222' };
// Abraão (e Abrão): muito velho, barba branca longa, pano claro com faixa vinho, túnica castanha com faixa dourada.
const ABRAAO = { skin: '#C08A5C', hair: '#EDE8DE', browCol: '#BDB6AA', hairType: 'cloth', cloth: '#F1EADC', band: '#8E2F45', beard: true, beardLen: 30, robe: '#8A5A3A', sash: '#E4B750', shoe: '#4A3222' };
// Sara (e Sarai): velha, véu azul sobre o cabelo grisalho.
const SARA = { skin: '#D7A577', hair: '#CFC8BC', hairType: 'cloth', cloth: '#5A6A8E', band: '#C9A45A', robe: '#5A6A8E', sash: '#C9A45A', shoe: '#5A3A22', blush: 0.22 };
// Isaque, menino (desenhe com s ~0,7 do adulto ao lado).
const ISAQUE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#C9B48E', sash: '#7B6A52', shoe: '#5A3A22', blush: 0.3 };
// Hagar, a serva egípcia: cabelo preto longo, brincos de ouro, túnica ocre com faixa turquesa.
const HAGAR = { skin: '#8D5524', hair: '#141010', hairType: 'jez', robe: '#C98A3A', sash: '#2F7A86', shoe: '#5A3A22', earrings: true, blush: 0.2, browCol: '#141010' };
// Ismael, menino (s menor).
const ISMAEL = { skin: '#A86B3C', hair: '#141010', hairType: 'short', robe: '#D9C8A8', sash: '#C98A3A', shoe: '#5A3A22', blush: 0.3 };
// Gideão: trabalhador do campo, braço de fora, barba curta.
const GIDEAO = { skin: '#C68B59', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 10, robe: '#7E8A6A', sash: '#6E5A3A', shoe: '#4A3222', bare: true };
// Arão (irmão de Moisés) e Hur.
const ARAO = { skin: '#B98256', hair: '#9C958C', hairType: 'cloth', cloth: '#F4EEE0', band: '#2E5A9E', beard: true, beardLen: 24, robe: '#3A5A8E', sash: '#C9A45A', shoe: '#4A3222' };
const HUR = { skin: '#A86B3C', hair: '#5A4636', hairType: 'cloth', cloth: '#D8C3A0', band: '#8E2F45', beard: true, beardLen: 16, robe: '#8E4A36', sash: '#D8C3A0', shoe: '#4A3222' };
// Josué, guerreiro de Israel.
const JOSUE = { skin: '#C68B59', hair: '#2A1D16', hairType: null, helmet: true, beard: true, beardLen: 8, robe: '#6E5A3A', costume: 'guerreiro', sleeve: '#5A4A30', trim: '#C9A45A', shoe: '#4A3222' };
const PELE = ['#A86B3C', '#E0AC69', '#8D5524', '#C68B59', '#B98256', '#D7A577'];
const POVO = (i) => ({ skin: PELE[(i + 5) % 6], hair: ['#2A1D16', '#5A4636', '#3A2A22', '#9C958C'][i % 4], hairType: ['cloth', 'short', 'cloth', 'short'][i % 4], cloth: ['#E8DFD3', '#C9B48E', '#D8C3A0'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], beard: i % 3 === 0, robe: ['#A88A6A', '#7E8A6A', '#8A6A5A', '#9A7A5A', '#6E7A8A'][i % 5], sash: '#7B6A52', shoe: '#4A3222' });
// os de fora (amalequitas, midianitas): roupas escuras e vermelhas, sem capacete romano
const GUERREIRO = (i) => ({ skin: PELE[(i + 3) % 6], hair: '#1E1612', hairType: 'cloth', cloth: ['#3A2A2A', '#5A2A2A', '#2E2A3A'][i % 3], band: '#8E2F3A', beard: i % 2 === 0, beardLen: 12, robe: ['#5A2A2A', '#4A3A2A', '#6E2E2E'][i % 3], sash: '#2A1E1A', shoe: '#2A1E1A' });
// João Batista (Mateus 3:4: roupas de pelos de camelo e cinto de couro).
const JOAO = { skin: '#A86B3C', hair: '#2A1D16', hairType: 'wild', beard: true, beardLen: 20, robe: '#A0784A', sash: '#5A3A22', shoe: '#4A3222', bare: true };
// Jesus: só de longe (o mesmo visual dos outros longos), sem halo.
const JESUS = { skin: '#B97A4A', hair: '#2F2622', hairType: 'wild', beard: true, beardLen: 16, robe: '#EFE6D6', cloak: '#A8483A', sash: '#C9A45A', shoe: '#5A3A22' };
const SALOMAO = { skin: '#C68B59', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 14, robe: '#5B3F7A', costume: 'rei', trim: '#E4B750', shoe: '#4A3222' };
// a pessoa de hoje (a mesma da pausa do Pilatos e da tempestade)
const HOJE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };

// O Anjo do Senhor: figura alta de luz, sem rosto. Pés em (x, y); s = 1: ~520 px de altura. A túnica é um sino de luz
// branca e dourada, a cabeça um círculo de luz mais forte; tudo flutua de leve, com um halo grande em volta e raios
// finos girando devagar. o.op (1), o.fala (0 a 1: o halo cresce e clareia na voz), o.sentado (true: a túnica mais
// baixa e larga, como quem está sentado sob a árvore, Jz 6:11), o.braco (0 a 1: um braço de luz se estende para a
// frente, para o lado de o.lado = 1 direita ou -1 esquerda; Jz 6:21 o toque com a ponta da vara).
function anjo(x, y, s, t, o = {}) {
  const op = o.op ?? 1;
  if (op <= 0.004) return '';
  const fl = Math.sin(t * 1.4) * 8, fa = clamp(o.fala || 0), sen = o.sentado ? 1 : 0, br = clamp(o.braco || 0), ld = o.lado || 1;
  const hTopo = sen ? -360 : -470, hCab = sen ? -420 : -530;
  let g = brilho(0, hTopo + 40, 520 + 140 * fa, 0.55 + 0.3 * fa, 'jzGlowW') + brilho(0, hTopo + 140, 320, 0.45, 'jzGlow');
  // raios finos girando
  let r = '';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI + t * 0.15, L = 380 + 60 * Math.sin(t * 2 + i) + 120 * fa; r += `<path d="M 0 ${hTopo + 60} L ${f1(Math.cos(a - 0.03) * L)} ${f1(hTopo + 60 + Math.sin(a - 0.03) * L)} L ${f1(Math.cos(a + 0.03) * L)} ${f1(hTopo + 60 + Math.sin(a + 0.03) * L)} Z" fill="#FFF6DC" opacity="${r3(0.18 + 0.12 * fa)}"/>`; }
  g += `<g style="mix-blend-mode:screen">${r}</g>`;
  // a túnica (um sino) e os ombros
  const lx = sen ? 210 : 150, robe = `M -70 ${hTopo + 40} Q -96 ${hTopo + 40} -104 ${hTopo + 90} L ${-lx} -10 Q ${-lx + 20} 10 0 12 Q ${lx - 20} 10 ${lx} -10 L 104 ${hTopo + 90} Q 96 ${hTopo + 40} 70 ${hTopo + 40} Z`;
  g += `<path d="${robe}" fill="url(#ndAnjo)" stroke="#FFE7A8" stroke-width="8" stroke-linejoin="round"/>`;
  g += `<path d="M -40 ${hTopo + 90} Q -60 ${(hTopo) / 2} -80 -20 M 40 ${hTopo + 90} Q 58 ${(hTopo) / 2} 76 -20" fill="none" stroke="#FFE2A0" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`;
  // o braço de luz
  if (br > 0.01) { const ex = ld * lerp(90, 250, br), ey = lerp(hTopo + 230, hTopo + 160, br); g += `<path d="M ${ld * 80} ${hTopo + 80} Q ${f1(ld * 140)} ${f1(hTopo + 140)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#FFE7A8" stroke-width="44" stroke-linecap="round"/><path d="M ${ld * 80} ${hTopo + 80} Q ${f1(ld * 140)} ${f1(hTopo + 140)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#FFFBEE" stroke-width="30" stroke-linecap="round"/>` + brilho(ex, ey, 70, 0.9, 'jzGlowW'); }
  // a cabeça: luz, sem rosto
  g += brilho(0, hCab, 170 + 40 * fa, 0.9, 'jzGlowW') + `<circle cx="0" cy="${hCab}" r="64" fill="#FFFDF4" stroke="#FFE7A8" stroke-width="7"/>`;
  return OP(op, G(x, y + fl * s * 0.3, s, `<g transform="translate(0 ${f1(fl)})">${g}</g>`));
}
// A voz que vem do céu (Gn 22:11; 21:17): raios que descem do alto até a altura y do chão, num leque estreito, e um
// brilho no alto do quadro que pulsa com a fala. x: o centro; o.op (1), o.fala (0 a 1), o.y (o fim dos raios, 900).
function luzDoCeu(t, x, o = {}) {
  const op = o.op ?? 1, fa = clamp(o.fala || 0);
  if (op <= 0.004) return '';
  return OP(op, brilho(x, -120, 700 + 200 * fa, 0.6 + 0.3 * fa, 'jzGlowW') + raiosLuz(t, x, -300, 0.9 + 0.6 * fa, 0.55, 9, (o.y ?? 900) + 300));
}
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

// A rocha grande (Jz 6:21: o fogo saiu da rocha). Chão em (x, y); s = 1: ~900 px de largura e ~470 de altura; luz (0 a 1):
// o lado direito clareia (o fogo em cima dela).
function rochedo(x, y, s, luz = 1) {
  let g = `<path d="M -440 0 C -450 -110 -400 -250 -320 -320 C -250 -410 -130 -470 -20 -462 C 110 -470 240 -410 320 -310 C 400 -220 440 -110 450 0 Z" fill="#8A6E54" ${stk(7)}/>`;
  g += `<path d="M 40 -460 C 160 -440 270 -380 330 -300 C 400 -210 436 -110 446 -4 L 200 -4 C 230 -140 190 -330 40 -460 Z" fill="${mix('#8A6E54', '#F2C58A', luz * 0.7)}"/>`;
  g += `<path d="M -330 -300 C -250 -260 -200 -200 -180 -120 M -60 -440 C -40 -380 -70 -300 -40 -240 M 140 -360 C 170 -300 160 -240 190 -180 M -250 -90 C -200 -70 -160 -76 -120 -60" fill="none" stroke="#5A4634" stroke-width="7" stroke-linecap="round"/>`;
  g += `<path d="M -440 0 C -380 -14 -300 -10 -220 0 Z" fill="#6E5440"/>` + `<path d="M -300 -330 C -220 -400 -120 -440 -40 -440" fill="none" stroke="#C9A884" stroke-width="9" stroke-linecap="round" opacity="0.6"/>`;
  return G(x, y, s, g);
}

// Raios de luz que descem de (x, y) em leque (o.abre 0 a 1), com o brilho mudando devagar; op: força; alt: comprimento.
function raiosLuz(t, x, y, op, abre = 1, n = 9, alt = 1700) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i - (n - 1) / 2) * 0.16 * abre, w = 46 + 26 * Math.sin(i * 2.3), k = 0.55 + 0.45 * Math.sin(t * 0.9 + i * 1.7);
    const x1 = x + Math.sin(a) * alt, y1 = y + Math.cos(a) * alt;
    s += `<path d="M ${f1(x - w * 0.3)} ${f1(y)} L ${f1(x + w * 0.3)} ${f1(y)} L ${f1(x1 + w * 2.4)} ${f1(y1)} L ${f1(x1 - w * 2.4)} ${f1(y1)} Z" fill="url(#njRaio)" opacity="${r3(op * 0.32 * k)}"/>`;
  }
  return `<g style="mix-blend-mode:screen">${s}</g>`;
}
// Arbusto verde (Gn 21:15, o menino debaixo de um arbusto): bolas de folhas que balançam. Chão em (x, y); s = 1: ~560 px.
function arbusto(x, y, s, t, seed = 1) {
  const r = rng(seed), bal = Math.sin(t * 1.2 + seed) * 4;
  const B = [[-200, -90, 120], [-70, -160, 150], [90, -150, 140], [210, -80, 110], [0, -60, 130]];
  let g = '';
  B.forEach(([bx, by, br]) => (g += `<circle cx="${bx}" cy="${by + 9}" r="${br + 6}" fill="${OL}"/>`));
  B.forEach(([bx, by, br], i) => (g += `<circle cx="${bx + (i % 2 ? bal : -bal)}" cy="${by}" r="${br}" fill="${['#4E7E3C', '#5A8C44', '#4A7638', '#568A42', '#5E9248'][i]}"/>`));
  for (let i = 0; i < 16; i++) g += `<path d="M ${f1((r() - 0.5) * 420)} ${f1(-40 - r() * 220)} q 12 -14 24 0" fill="none" stroke="#3A5E2C" stroke-width="4" stroke-linecap="round"/>`;
  return G(x, y, s, g);
}
// As costas da roupa (túnica comum e roupa de hoje; os outros trajes devolvem '' e ficam com a frente do fig).
function costasTorso(c) {
  if (c.costume && c.costume !== 'moderno') return '';
  const robe = c.robe, id = 'jc' + (UID++);
  let g = `<path d="${ROBE}" fill="${robe}" ${stk(6.5)}/><clipPath id="${id}"><path d="${ROBE}"/></clipPath><g clip-path="url(#${id})">`;
  if (c.costume === 'moderno' || c.moderno) {
    const jeans = c.jeans || '#2E3A52';
    g += `<path d="M -130 -150 L 130 -150 L 130 -20 L -130 -20 Z" fill="${jeans}"/><path d="M 0 -146 L 0 -24" stroke="${shade(jeans, 0.7)}" stroke-width="7"/>` +
      `<path d="M -132 -158 L 132 -158" stroke="${shade(robe, 0.72)}" stroke-width="9"/><path d="M 0 -322 L 0 -164" stroke="${shade(robe, 0.84)}" stroke-width="5"/>` +
      `<path d="M -70 -120 l 44 0 l 0 34 q -22 12 -44 0 Z M 26 -120 l 44 0 l 0 34 q -22 12 -44 0 Z" fill="none" stroke="${shade(jeans, 0.7)}" stroke-width="4"/>`;
  } else {
    g += `<path d="M -52 -150 Q -46 -100 -54 -42 M 50 -156 Q 44 -100 54 -42 M 0 -160 L 0 -42" fill="none" stroke="${shade(robe, 0.84)}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M -62 -322 Q 0 -296 62 -322" fill="none" stroke="${shade(robe, 0.84)}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M -124 -190 L 124 -190 L 124 -166 L -124 -166 Z" fill="${c.sash || '#9C8268'}" ${stk(4.5)}/>`;
  }
  g += `<rect x="-130" y="-340" width="260" height="320" fill="url(#jzShBody)"/></g>`;
  return g + `<path d="${ROBE}" fill="none" ${stk(6.5)}/>`;
}
// O boneco visto de costas (mesmas opções do fig; o.luz [lado, força]: contorno de luz na nuca). Devolve as camadas + tudo.
function costas(o) {
  const c = o.c, longo = c.hairType === 'jez', F = fig({ ...o, face: {}, c: { ...c, beard: false, hairType: longo ? null : c.hairType } });
  const s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
  const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), sq = o.squash || 0, lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
  const hc = c.hair || '#2A1D16', luz = o.luz || [0, 0];
  let h = `<ellipse cx="-100" cy="8" rx="17" ry="25" fill="${c.skin}" ${stk(5.5)}/><ellipse cx="100" cy="8" rx="17" ry="25" fill="${c.skin}" ${stk(5.5)}/>`;
  if (c.hairType === 'cloth') h += `<path d="M -104 -20 C -118 40 -128 96 -116 138 Q 0 156 116 138 C 128 96 118 40 104 -20 A 106 106 0 0 0 -104 -20 Z" fill="${c.cloth}" ${stk(6.5)}/>`;
  if (c.mechas) h += `<circle r="100" fill="${shade(c.skin, 0.85)}" ${stk(6.5)}/>` + cabeloCostas(hc);
  else if (c.hairType !== 'cloth') h += `<circle r="100" fill="${hc}" ${stk(6.5)}/>`;
  if (c.mechas) {} else if (c.hairType !== 'cloth') h += `<path d="M -54 70 Q 0 104 54 70 Q 40 96 0 99 Q -40 96 -54 70 Z" fill="${shade(c.skin, 0.8)}"/>` +
    `<path d="M -60 -60 Q -20 -40 -30 20 M 10 -80 Q 40 -40 26 30 M 56 -50 Q 70 -10 60 40" fill="none" stroke="${shade(hc, 1.6)}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`;
  else h += `<path d="M -74 -10 Q -66 60 -80 132 M -26 -24 Q -20 60 -28 142 M 26 -24 Q 20 60 28 142 M 74 -10 Q 66 60 80 132" fill="none" stroke="${shade(c.cloth, 0.8)}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M -102 -34 C -70 -60 70 -60 102 -34" fill="none" stroke="${c.band || '#7B7471'}" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M -5 -50 Q -16 -30 -14 -12 M 5 -50 Q 16 -32 17 -16" fill="none" stroke="${c.band || '#7B7471'}" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-50" r="9" fill="${c.band || '#7B7471'}" ${stk(4)}/>`;
  // cabelo comprido: de costas ele cai por cima das costas, numa peça só com a cabeça (sem orelha nem nuca à mostra)
  // (mais estreito que os ombros, para o braço sair do ombro e não do meio das costas)
  if (longo) h = `<path d="M -92 -30 C -108 -150 108 -150 92 -30 C 88 30 72 90 64 150 Q 42 170 20 162 Q 0 176 -20 162 Q -42 170 -64 150 C -72 90 -88 30 -92 -30 Z" fill="${hc}" ${stk(6.5)}/>` +
    `<path d="M -58 10 Q -62 80 -50 140 M -22 30 Q -24 95 -18 156 M 22 30 Q 24 95 18 156 M 58 10 Q 62 80 50 140" fill="none" stroke="#4A4A5A" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M -58 -62 Q -25 -90 25 -86" fill="none" stroke="#6A6A7A" stroke-width="7" stroke-linecap="round" opacity="0.35"/>`;
  else h += `<circle r="96.5" fill="url(#jzShHead)"/>`;
  if (luz[1] > 0.01) h += `<path d="M ${f1(luz[0] * 30)} -96 A 98 98 0 0 ${luz[0] > 0 ? 1 : 0} ${f1(luz[0] * 98)} 20" fill="none" stroke="#FFB866" stroke-width="9" stroke-linecap="round" opacity="${r3(luz[1])}"/>`;
  const nuca = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})"><g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${h}</g></g></g>`;
  // as costas da roupa: sem o nó da faixa nem as dobras da frente (o fig só desenha a frente)
  const env = (inner) => `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})">${inner}</g></g>`;
  const dorso = costasTorso(c);
  if (dorso) F.corpo = env(dorso + `<ellipse cx="${f1(o.hx || 0)}" cy="-304" rx="74" ry="15" fill="#000" opacity="0.16"/>`);
  // a mão que está na frente do peito fica escondida pelo corpo
  const naFrente = (a) => a && a.to && !a.front && Math.abs(a.to[0]) < 96 && a.to[1] > -330 && a.to[1] < -40;
  const R = { ...F, cabeca: nuca };
  const bk = (a) => (a && a.back) || naFrente(a), fr = (a) => a && a.front;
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
// lua cheia com o halo
const luaCheia = (x, y, r = 58, op = 1) => OP(op, `<circle cx="${x}" cy="${y}" r="${f1(r * 4)}" fill="url(#jzGlowW)" opacity="0.32"/><circle cx="${x}" cy="${y}" r="${r}" fill="#F3EBD2"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.15}" r="${f1(r * 0.22)}" fill="#E2D6B8" opacity="0.7"/><circle cx="${x + r * 0.32}" cy="${y + r * 0.3}" r="${f1(r * 0.16)}" fill="#E2D6B8" opacity="0.6"/>`);
// línguas de fogo (da jezabel-historia): base em y, largura w, altura h
const _lingua = (x, y, w, h, lean, fill) => `<path d="M ${f1(x - w)} ${f1(y)} C ${f1(x - w)} ${f1(y - h * 0.45)} ${f1(x - w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + lean)} ${f1(y - h)} C ${f1(x + w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + w)} ${f1(y - h * 0.45)} ${f1(x + w)} ${f1(y)} Q ${f1(x)} ${f1(y + w * 0.3)} ${f1(x - w)} ${f1(y)} Z" fill="${fill}"/>`;
const centelhas = (cx, base, t, n, seed, w, alt = 600, op = 1) => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const off = r(), sp = 0.35 + r() * 0.4, sx = (r() - 0.5) * w, ph = (t * sp + off) % 1; g += `<circle cx="${f1(cx + sx + Math.sin(t * 3 + i) * 22 + ph * 60 * (r() - 0.3))}" cy="${f1(base - ph * alt)}" r="${f1(2.5 + r() * 4)}" fill="${i % 3 ? '#FFC04A' : '#FFF0B3'}" opacity="${r3((1 - ph) * op)}"/>`; } return g; };

// ---------------------------------------------------------------------- deserto
// as três cores da areia (longe, meio, perto) por hora do dia
const AREIA = {
  dia: ['#E9D3AE', '#DCC08E', '#C9A473'], tarde: ['#F0C48E', '#D9A06A', '#B8784A'], aurora: ['#E2B896', '#C99A7A', '#A8785A'],
  noite: ['#4A4458', '#3A3448', '#2A2638'], sangue: ['#C9845A', '#A8603E', '#7A4030'],
};
const areia = (hora) => AREIA[hora] || AREIA.dia;
// O deserto inteiro (céu, montanhas ao longe, três faixas de dunas, pedras e tufos secos). o.hora ('dia'), o.y
// (horizonte, 600), o.seed, o.pedras, o.tufos, o.mont (false: sem montanhas), o.solX/o.solY/o.lua (passam para o céu).
function deserto(t, o = {}) {
  const hora = o.hora || 'dia', Y = o.y ?? 600, A = areia(hora), r = rng(o.seed || 23);
  let s = ceu(hora === 'sangue' ? 'sangue' : hora, t, o);
  if (o.mont !== false) s += montanhas(t, { hora: HORAS[hora] ? hora : 'tarde', y: Y + 10, alto: o.alto ?? 0.7, seed: (o.seed || 23) + 3, vales: o.vales || [200, 1700] });
  const duna = (y0, amp, f, ph, cor, linha) => { let d = `M -700 ${y0 + 40}`; for (let x = -700; x <= 2620; x += 40) d += ` L ${x} ${f1(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + ph)) - amp * 0.25 * Math.sin(x * f * 2.7 + ph * 2))}`; return `<path d="${d} L 2620 1600 L -700 1600 Z" fill="${cor}" stroke="${linha}" stroke-width="4" stroke-linejoin="round"/>`; };
  s += duna(Y + 20, 40, 0.0024, r() * 6, A[0], shade(A[0], 0.85));
  s += duna(Y + 120, 70, 0.0017, r() * 6, A[1], shade(A[1], 0.8));
  s += duna(Y + 300, 90, 0.0012, r() * 6, A[2], shade(A[2], 0.7));
  // ondulações do vento na areia
  for (let i = 0; i < 26; i++) { const x = -500 + r() * 2900, y = Y + 160 + r() * 700, w = 60 + r() * 110; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w / 2)} -10 ${f1(w)} 0" fill="none" stroke="${shade(A[2], 0.82)}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`; }
  if (o.pedras !== false) for (let i = 0; i < 7; i++) { const x = -400 + r() * 2700, y = Y + 200 + r() * 600, w = 40 + r() * 70; s += `<path d="M ${f1(x - w)} ${f1(y)} Q ${f1(x - w * 0.8)} ${f1(y - w * 0.7)} ${f1(x)} ${f1(y - w * 0.75)} Q ${f1(x + w * 0.9)} ${f1(y - w * 0.6)} ${f1(x + w)} ${f1(y)} Z" fill="${shade(A[1], 0.8)}" ${stk(4)}/>`; }
  if (o.tufos !== false) for (let i = 0; i < 9; i++) { const x = -400 + r() * 2700, y = Y + 140 + r() * 650, k = 0.6 + r() * 0.6; let g = ''; for (let j = -3; j <= 3; j++) g += `<path d="M 0 0 Q ${j * 6} -20 ${j * 14} ${-30 - Math.abs(3 - Math.abs(j)) * 10}" fill="none" stroke="${hora === 'noite' ? '#3A3A3A' : '#8A7A4A'}" stroke-width="4" stroke-linecap="round"/>`; s += G(x, y, k, g); }
  if (hora === 'noite') s += tinta('#3A4A70', 0.25);
  return s;
}
// estrelas por cima de ceu('noite') (Gn 15:5): muitas, piscando; o.n (220), o.op (1), o.yMax (800)
function estrelasN(t, o = {}) {
  const r = rng(o.seed || 41), n = o.n || 220, op = o.op ?? 1;
  let s = '';
  for (let i = 0; i < n; i++) { const x = -500 + r() * 2900, y = -400 + r() * ((o.yMax ?? 800) + 400), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 3) + i), rr = 1.2 + r() * r() * 4.5; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="#FFF8E6" opacity="${r3(op * (0.35 + 0.65 * k))}"/>`; if (rr > 4.2) s += `<path d="M ${f1(x - rr * 3)} ${f1(y)} L ${f1(x + rr * 3)} ${f1(y)} M ${f1(x)} ${f1(y - rr * 3)} L ${f1(x)} ${f1(y + rr * 3)}" stroke="#FFF8E6" stroke-width="2" opacity="${r3(op * 0.6 * k)}"/>`; }
  return s;
}

// ---------------------------------------------------------------------- fogo, sarça e altar
// A sarça (Êx 3:2): o arbusto continua verde e inteiro; o fogo dança por cima dele sem consumir nada. (x, y): o chão no
// meio da sarça; s = 1: ~460 px de largura. o.fogo (0 a 1), o.fala (0 a 1: o fogo sobe e o brilho abre na voz).
function sarca(x, y, s, t, o = {}) {
  const fo = clamp(o.fogo ?? 1), fa = clamp(o.fala || 0);
  let g = '';
  if (fo > 0.01) g += brilho(0, -180, 520 + 160 * fa, (0.7 + 0.25 * fa) * fo, 'pnFogo');
  // galhos e o arbusto (verde: não se queima)
  g += `<path d="M -40 0 L -30 -70 M 30 0 L 22 -70 M 0 0 L 0 -90" ${stk(16)}/><path d="M -40 0 L -30 -70 M 30 0 L 22 -70 M 0 0 L 0 -90" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>`;
  const B = [[-150, -90, 70], [150, -94, 72], [-70, -150, 84], [74, -156, 82], [0, -100, 92], [-190, -40, 50], [196, -42, 50], [0, -200, 64]];
  g += B.map(([bx, by, rr]) => `<circle cx="${bx}" cy="${by + 8}" r="${rr + 7}" fill="${OL}"/>`).join('');
  g += B.map(([bx, by, rr], i) => `<circle cx="${bx + Math.sin(t * 2 + i) * 2}" cy="${by}" r="${rr}" fill="${['#5E7A48', '#6E8A55', '#56723F', '#668650'][i % 4]}"/>`).join('');
  g += B.map(([bx, by, rr], i) => `<circle cx="${bx - rr * 0.3}" cy="${by - rr * 0.35}" r="${rr * 0.35}" fill="#8AAA66" opacity="0.5"/>`).join('');
  // o fogo: línguas sobre o arbusto inteiro, e a luz quente nas folhas
  if (fo > 0.01) {
    const h = (260 + 120 * fa) * fo;
    g += `<g style="mix-blend-mode:screen">${brilho(0, -140, 300, 0.5 * fo, 'pnLuzQ')}</g>`;
    g += fogueira(-120, -110, 170 * fo, h * 0.7, t, 3, { semHalo: true, n: 3 }) + fogueira(120, -115, 170 * fo, h * 0.72, t + 0.4, 5, { semHalo: true, n: 3 });
    g += fogueira(0, -150, 260 * fo, h, t + 0.2, 7, { semHalo: true, n: 5 });
    g += centelhas(0, -300, t, 14, 9, 300, 380, fo);
  }
  return G(x, y, s, g);
}
// Altar de pedras empilhadas (Êx 17:15; Jz 6:24; Gn 22:9): três fileiras de pedras brutas. Base em (x, y); s = 1:
// ~420 px de largura e ~200 px de altura. o.k (0 a 1: as pedras sobem uma a uma, cada uma caindo no lugar), o.lenha
// (true: a lenha arrumada em cima), o.fogo (0 a 1: fogo em cima), o.luz (0 a 1: contorno quente).
function altar(x, y, s, t, o = {}) {
  const k = clamp(o.k ?? 1), r = rng(o.seed || 17);
  const P = [];
  [[-190, -44, 5], [-140, -128, 4], [-84, -206, 3]].forEach(([x0, y0, n], fi) => { const w = (2 * -x0) / n; for (let j = 0; j < n; j++) P.push([x0 + w * (j + 0.5), y0, w * 0.56, 50 - fi * 3]); });
  let g = `<ellipse cx="0" cy="6" rx="230" ry="22" fill="#000" opacity="0.2"/>`;
  P.forEach(([px, py, rw, rh], i) => {
    const tk = i / P.length, p = prog(k, tk, tk + 1.5 / P.length);
    if (p <= 0) return;
    const dy = -120 * (1 - EZ.snap(p)), cor = ['#A8977E', '#9A8A72', '#B3A288', '#8E7E68'][i % 4], rr = r();
    g += `<path d="M ${f1(px - rw)} ${f1(py + dy + rh * 0.5)} Q ${f1(px - rw * 1.08)} ${f1(py + dy - rh * 0.6)} ${f1(px - rw * 0.3)} ${f1(py + dy - rh * (0.75 + rr * 0.2))} Q ${f1(px + rw * 0.6)} ${f1(py + dy - rh * 0.85)} ${f1(px + rw * 1.05)} ${f1(py + dy - rh * 0.3)} Q ${f1(px + rw * 1.1)} ${f1(py + dy + rh * 0.5)} ${f1(px)} ${f1(py + dy + rh * 0.55)} Z" fill="${cor}" ${stk(5)}/>`;
    g += `<path d="M ${f1(px - rw * 0.6)} ${f1(py + dy - rh * 0.45)} Q ${f1(px)} ${f1(py + dy - rh * 0.7)} ${f1(px + rw * 0.5)} ${f1(py + dy - rh * 0.5)}" fill="none" stroke="#D9CBB0" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
  });
  if (o.lenha && k >= 1) { [[-110, -262, 110, -268], [-90, -282, 100, -278], [-120, -272, 80, -296]].forEach(([a, b, c, d], i) => { g += tora(a, b, c, d, 22, t, i); }); }
  if ((o.fogo || 0) > 0.01) g += fogueira(0, -270, 240 * o.fogo, 300 * o.fogo, t, 13, { halo: 1.3 });
  return G(x, y, s, g);
}

// ---------------------------------------------------------------------- tenda, árvore, lagar, fonte
// A tenda dos patriarcas (Gn 18:1, 10): pano escuro de pelo de cabra, esticado em estacas, com a entrada aberta à
// frente. Chão em (x, y); s = 1: ~700 px de largura. o.luz (0 a 1: lamparina acesa dentro, a entrada brilha), o.noite.
function tenda(x, y, s, t, o = {}) {
  const luz = clamp(o.luz || 0), nt = clamp(o.noite || 0), pano = mix('#4A3A30', '#2A2230', nt), pano2 = mix('#5E4A3C', '#342A3A', nt);
  const ond = Math.sin(t * 1.3) * 4;
  let g = `<ellipse cx="0" cy="8" rx="380" ry="30" fill="#000" opacity="0.2"/>`;
  g += `<path d="M -350 0 L -300 -230 Q -150 ${-300 + ond} 0 -320 Q 150 ${-300 - ond} 300 -230 L 350 0 Z" fill="${pano}" ${stk(7)}/>`;
  for (let i = -5; i <= 5; i++) g += `<line x1="${i * 60}" y1="${-310 + Math.abs(i) * 14}" x2="${i * 66}" y2="-4" stroke="${pano2}" stroke-width="10" opacity="0.7"/>`;
  // a entrada: vão escuro (ou aceso), com a aba levantada
  g += `<path d="M -90 0 L -80 -210 Q 0 -232 80 -210 L 90 0 Z" fill="${mix('#1A120E', '#E8A050', luz * 0.85)}" ${stk(6)}/>`;
  if (luz > 0.01) g += brilho(0, -100, 260, 0.7 * luz, 'pnLuzQ');
  g += `<path d="M 80 -210 Q 150 -190 170 -120 L 100 -60 Z" fill="${pano2}" ${stk(6)}/>`;
  // estacas e cordas
  [-1, 1].forEach((sd) => { g += `<line x1="${sd * 300}" y1="-230" x2="${sd * 300}" y2="-260" ${stk(10)}/><line x1="${sd * 300}" y1="-240" x2="${sd * 440}" y2="0" stroke="${OL}" stroke-width="4"/><line x1="${sd * 440}" y1="0" x2="${sd * 440}" y2="-24" ${stk(9)}/>`; });
  return G(x, y, s, g);
}
// A grande árvore (Jz 6:11, em Ofra): tronco grosso, copa larga de bolas verdes que balançam. Pé do tronco em (x, y);
// s = 1: ~760 px de largura e ~720 de altura. o.hora para escurecer (o.noite 0 a 1).
function arvore(x, y, s, t, o = {}) {
  const nt = clamp(o.noite || 0), bal = Math.sin(t * 1.1) * 5;
  let g = `<ellipse cx="0" cy="6" rx="300" ry="26" fill="#000" opacity="0.18"/>`;
  g += `<path d="M -60 0 Q -40 -180 -70 -360 L -20 -380 Q 10 -250 20 -380 L 70 -370 Q 40 -200 60 0 Z" fill="${mix('#6B4A33', '#2E2420', nt)}" ${stk(7)}/>`;
  g += `<path d="M -30 -300 Q -120 -380 -190 -400 M 30 -320 Q 120 -400 200 -410" fill="none" ${stk(26)}/><path d="M -30 -300 Q -120 -380 -190 -400 M 30 -320 Q 120 -400 200 -410" fill="none" stroke="${mix('#6B4A33', '#2E2420', nt)}" stroke-width="16" stroke-linecap="round"/>`;
  const B = [[-250, -430, 140], [-110, -540, 170], [70, -560, 170], [240, -450, 150], [0, -420, 160], [-170, -360, 110], [180, -360, 110], [-20, -650, 120]];
  g += B.map(([bx, by, rr]) => `<circle cx="${bx}" cy="${by + 10}" r="${rr + 7}" fill="${OL}"/>`).join('');
  g += B.map(([bx, by, rr], i) => `<circle cx="${f1(bx + (i % 2 ? bal : -bal))}" cy="${by}" r="${rr}" fill="${mix(['#4E7E3C', '#5A8C44', '#4A7638', '#568A42'][i % 4], '#1E2A22', nt)}"/>`).join('');
  g += B.map(([bx, by, rr], i) => `<circle cx="${f1(bx - rr * 0.3 + (i % 2 ? bal : -bal))}" cy="${by - rr * 0.35}" r="${f1(rr * 0.4)}" fill="#8ABA66" opacity="${r3(0.35 * (1 - nt))}"/>`).join('');
  return G(x, y, s, g);
}
// O tanque de prensar uvas (Jz 6:11): um buraco largo cavado na rocha, com borda de pedra. Devolve { fundo, frente }:
// fundo = a parede de trás e o chão de dentro; frente = a borda da frente (cobre quem está dentro da cintura para baixo).
// Boca do tanque em y (a linha da borda); s = 1: ~620 px de largura; quem está dentro: pés em y + 60·s.
function lagar(x, y, s, t) {
  const fundo = G(x, y, s, `<ellipse cx="0" cy="0" rx="330" ry="70" fill="#7A6A56" ${stk(7)}/><ellipse cx="0" cy="8" rx="290" ry="52" fill="#3A3028"/><path d="M -290 8 Q 0 120 290 8" fill="#2A221C"/>` +
    // palha de trigo no chão de dentro
    Array.from({ length: 14 }, (_, i) => `<path d="M ${-200 + i * 30} ${40 + (i % 3) * 6} l ${12 + (i % 4) * 4} -18" stroke="#D9B85A" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`).join(''));
  const frente = G(x, y, s, `<path d="M -330 0 Q 0 150 330 0 L 340 170 Q 0 260 -340 170 Z" fill="#9A8A72" ${stk(7)}/>` +
    `<path d="M -300 40 Q 0 170 300 40" fill="none" stroke="#C2B398" stroke-width="7" stroke-linecap="round" opacity="0.7"/>` +
    [[-220, 120], [-60, 170], [120, 160], [260, 110]].map(([a, b]) => `<path d="M ${a} ${b} l 30 -6" stroke="#6E5E4A" stroke-width="5" stroke-linecap="round"/>`).join(''));
  return { fundo, frente };
}
// A fonte no deserto (Gn 16:7: "junto a uma fonte no deserto"; Gn 21:19): uma poça de água limpa entre pedras, com capim
// verde em volta. Centro da água em (x, y); s = 1: ~560 px de largura. o.k (0 a 1: a fonte aparece crescendo do chão),
// o.brilho (0 a 1: a luz que se abre sobre ela), o.amarga (true: a água turva de Mara, Êx 15:23).
function fonte(x, y, s, t, o = {}) {
  const k = clamp(o.k ?? 1), bri = clamp(o.brilho || 0);
  if (k <= 0.01) return '';
  let g = '';
  if (bri > 0.01) g += brilho(0, -40, 520, 0.7 * bri, 'jzGlowW');
  // capim
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI, px = Math.cos(a) * 300, py = Math.sin(a) * 70 - 10; g += `<path d="M ${f1(px)} ${f1(py)} q -8 -30 -16 -46 M ${f1(px)} ${f1(py)} q 4 -34 2 -54 M ${f1(px)} ${f1(py)} q 12 -28 22 -40" fill="none" stroke="#5E8A44" stroke-width="6" stroke-linecap="round"/>`; }
  g += `<ellipse cx="0" cy="0" rx="270" ry="64" fill="#7A6A56" ${stk(6)}/>`;
  g += `<ellipse cx="0" cy="4" rx="236" ry="48" fill="url(#${o.amarga ? 'ndAmarga' : 'ndAgua'})"/>`;
  // ondinhas e brilho na água
  for (let i = 0; i < 3; i++) { const p = ((t * 0.5 + i / 3) % 1); g += `<ellipse cx="0" cy="4" rx="${f1(40 + 180 * p)}" ry="${f1(10 + 36 * p)}" fill="none" stroke="#E6F6FF" stroke-width="3" opacity="${r3((1 - p) * (o.amarga ? 0.2 : 0.6))}"/>`; }
  if (!o.amarga) g += `<path d="M -120 -14 q 30 -6 60 0 M 40 -20 q 26 -5 52 0" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.5 + 0.3 * Math.sin(t * 3))}"/>`;
  // pedras na borda
  [[-260, 10, 40], [-200, 50, 34], [210, 46, 38], [266, 4, 30], [-40, 62, 30], [90, 64, 34]].forEach(([px, py, rr], i) => { g += `<ellipse cx="${px}" cy="${py}" rx="${rr}" ry="${rr * 0.62}" fill="${['#A8977E', '#9A8A72', '#B3A288'][i % 3]}" ${stk(5)}/>`; });
  return G(x, y, s * EZ.over(k), g);
}
// A vasilha de couro com água (Gn 21:14-15): um odre com gargalo amarrado. Centro em (x, y); s = 1: ~150 px.
// o.vazia (true: murcha, dobrada, sem brilho), rot em graus.
function vasilha(x, y, s, rot = 0, o = {}) {
  const v = o.vazia ? 1 : 0, sx = lerp(1, 0.8, v), sy = lerp(1, 0.55, v);
  const g = `<g transform="scale(${sx} ${sy})"><path d="M -70 -10 C -80 -70 -30 -90 0 -86 C 40 -90 84 -60 74 0 C 70 50 30 66 0 66 C -40 66 -64 40 -70 -10 Z" fill="#8A5A33" ${stk(6)}/>` +
    `<path d="M -40 -50 C -20 -64 10 -66 30 -58" fill="none" stroke="#B07A4A" stroke-width="7" stroke-linecap="round" opacity="${r3(1 - v * 0.7)}"/></g>` +
    `<path d="M -14 ${f1(-86 * sy)} L -10 ${f1(-86 * sy - 40)} L 10 ${f1(-86 * sy - 40)} L 14 ${f1(-86 * sy)} Z" fill="#7A4A2A" ${stk(5)}/><line x1="-14" y1="${f1(-86 * sy - 20)}" x2="14" y2="${f1(-86 * sy - 20)}" stroke="#D9C8A8" stroke-width="6"/>` +
    (v ? `<path d="M -40 ${f1(10 * sy)} l 20 -12 l 14 14 l 18 -10" fill="none" stroke="#5A3A22" stroke-width="4" stroke-linecap="round"/>` : '');
  return G(x, y, s, g, rot);
}
// O carneiro (Gn 22:13): corpo de lã (bolas), cabeça escura com chifres torcidos, pernas finas. Pés em (x, y), olhando
// para a direita (o.flip: esquerda); s = 1: ~300 px de comprimento. o.preso (0 a 1: a cabeça baixa puxando, os chifres
// presos no arbusto), o.anda (fase das pernas, ou null).
function carneiro(x, y, s, t, o = {}) {
  const pr = clamp(o.preso || 0), pu = pr * Math.sin(t * 7) * 6, an = o.anda;
  const perna = (px, ph) => { const a = an == null ? 0 : Math.sin(an + ph) * 16; return `<g transform="rotate(${f1(a)} ${px} -70)"><line x1="${px}" y1="-70" x2="${px}" y2="-4" ${stk(16)}/><line x1="${px}" y1="-70" x2="${px}" y2="-4" stroke="#3A2E28" stroke-width="8" stroke-linecap="round"/></g>`; };
  let g = `<ellipse cx="0" cy="0" rx="130" ry="14" fill="#000" opacity="0.18"/>` + perna(-80, 0) + perna(-50, PI) + perna(60, PI) + perna(90, 0);
  const L = [[-90, -110, 46], [-40, -130, 52], [20, -132, 52], [70, -116, 46], [-60, -86, 40], [40, -84, 42], [-110, -96, 34], [0, -100, 50]];
  g += L.map(([a, b, rr]) => `<circle cx="${a}" cy="${b + 6}" r="${rr + 6}" fill="${OL}"/>`).join('') + L.map(([a, b, rr]) => `<circle cx="${a}" cy="${b}" r="${rr}" fill="#F1EADC"/>`).join('') +
    L.map(([a, b, rr]) => `<path d="M ${a - rr * 0.5} ${b - rr * 0.2} q ${rr * 0.25} -${rr * 0.3} ${rr * 0.5} 0" fill="none" stroke="#C9BFA8" stroke-width="5" stroke-linecap="round"/>`).join('');
  // cabeça: baixa e puxando quando preso
  const hx = 128 + pu * 0.5, hy = -140 + 36 * pr, rot = 10 + 22 * pr;
  g += `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(rot)})"><path d="M -30 -22 Q 10 -40 46 -10 Q 60 10 44 26 Q 10 40 -24 22 Z" fill="#4A3E36" ${stk(5)}/><circle cx="18" cy="-8" r="5" fill="#F1EADC"/>` +
    `<path d="M -16 -26 C -60 -60 -70 10 -30 14 C -6 16 -10 -12 -24 -8" fill="none" ${stk(20)}/><path d="M -16 -26 C -60 -60 -70 10 -30 14 C -6 16 -10 -12 -24 -8" fill="none" stroke="#C9B48E" stroke-width="11" stroke-linecap="round"/></g>`;
  return G(x, y, s * (o.flip ? -1 : 1), g, 0, s);
}
// objetos: devolvem um svg com o cabo em (0, 0) e a ponta para cima (use G(x, y, s, faca(rot)) solto no chão, ou na mão:
// armR: { to, prop: naMao(faca(), dr, k) }, que alinha o objeto com o antebraço; dr gira mais dr graus, k é a escala)
const naMao = (svg, dr = 0, k = 1) => (x, y, a) => G(x, y, k, svg, (a * 180) / PI + 90 + dr);
const faca = (rot = 0) => `<g transform="rotate(${f1(rot)})"><rect x="-8" y="-10" width="16" height="44" rx="6" fill="#5A3A22" ${stk(4)}/><path d="M -9 -10 L -6 -96 Q 0 -112 6 -96 L 9 -10 Z" fill="#D9DDE4" ${stk(4)}/><path d="M -2 -18 L 0 -94" stroke="#FFFFFF" stroke-width="3" opacity="0.7"/></g>`;
const lenhaFeixe = (rot = 0) => `<g transform="rotate(${f1(rot)})">${[-18, 0, 18].map((dy, i) => `<rect x="-110" y="${dy - 9}" width="220" height="18" rx="9" fill="${['#6B4A33', '#7A5A3A', '#5E4430'][i]}" ${stk(4)}/>`).join('')}<path d="M -40 -30 L -40 30 M 40 -30 L 40 30" stroke="#C9A06A" stroke-width="7"/></g>`;
const vara = (rot = 0) => `<g transform="rotate(${f1(rot)})"><line x1="0" y1="140" x2="0" y2="-200" ${stk(16)}/><line x1="0" y1="140" x2="0" y2="-200" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/><path d="M 0 -200 Q 0 -236 26 -236 Q 46 -232 40 -210" fill="none" ${stk(16)}/><path d="M 0 -200 Q 0 -236 26 -236 Q 46 -232 40 -210" fill="none" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/></g>`;
// o vaso de brasas que Abraão levava (Gn 22:6): pote de barro com brasas acesas e um fio de fumaça
const brasas = (t) => `<path d="M -40 -40 Q -46 10 -26 26 L 26 26 Q 46 10 40 -40 Z" fill="#B0643A" ${stk(5)}/><ellipse cx="0" cy="-40" rx="42" ry="12" fill="#3A2018" ${stk(4)}/>` +
  [[-16, -42], [4, -44], [20, -40]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="8" fill="#FF6A1E" opacity="${r3(0.6 + 0.4 * Math.sin(t * 6 + i))}"/>`).join('') +
  `<path d="M 0 -50 q -14 -30 4 -56 q 16 -24 0 -50" fill="none" stroke="#B8AFA6" stroke-width="7" stroke-linecap="round" opacity="0.35"/>`;
// O templo de Salomão, pequeno, no alto do monte (2Cr 3:1): fachada clara com o pórtico e as duas colunas. Base em
// (x, y); s = 1: ~360 px de largura. o.luz (0 a 1: brilho dourado em volta).
function templo(x, y, s, o = {}) {
  let g = (o.luz || 0) > 0.01 ? brilho(0, -150, 380, 0.5 * o.luz) : '';
  g += `<rect x="-180" y="-160" width="360" height="160" fill="#EAD9BF" ${stk(6)}/><rect x="-70" y="-290" width="140" height="290" fill="#F1E2C8" ${stk(6)}/>`;
  g += `<rect x="-36" y="-120" width="72" height="120" fill="#4A3426" ${stk(5)}/><rect x="-60" y="-140" width="16" height="140" fill="#C9A45A" ${stk(4)}/><rect x="44" y="-140" width="16" height="140" fill="#C9A45A" ${stk(4)}/>`;
  g += `<path d="M -190 -160 L 190 -160 M -80 -290 L 80 -290" ${stk(8)}/>`;
  return G(x, y, s, g);
}

// ---------------------------------------------------------------------- os sete nomes
// n, nome ('|' quebra a linha), referência, quem deu o nome (deus: Deus disse; altar; lugar; hagar: uma pessoa a Deus)
const NOMES = [null,
  { nome: 'I AM', ref: 'Exodus 3:14', quem: 'deus' },
  { nome: 'GOD|ALMIGHTY', heb: 'EL SHADDAI', ref: 'Genesis 17:1', quem: 'deus' },
  { nome: 'THE LORD|WHO HEALS YOU', heb: 'JEHOVAH RAPHA', ref: 'Exodus 15:26', quem: 'deus' },
  { nome: 'THE LORD IS|MY BANNER', heb: 'JEHOVAH NISSI', ref: 'Exodus 17:15', quem: 'altar' },
  { nome: 'THE LORD|IS PEACE', heb: 'JEHOVAH SHALOM', ref: 'Judges 6:24', quem: 'altar' },
  { nome: 'THE LORD|WILL PROVIDE', heb: 'JEHOVAH JIREH', ref: 'Genesis 22:14', quem: 'lugar' },
  { nome: 'THE GOD|WHO SEES ME', heb: 'EL ROI', ref: 'Genesis 16:13', quem: 'hagar' },
];
// Cartão de cada nome (cena inteira, devolve out()): fundo escuro e quente; em cima, as sete marcas numa fila (as de
// antes acesas, a de agora batendo com um anel, as que faltam tracejadas); no meio, "1º NOME" em dourado; embaixo, o
// nome em Gasoek One, palavra por palavra, e a referência pequena. t0: início; a marca bate em t0 + 0,3 s (som 'marca'
// em t0 + 0,3); o nome entra até t0 + 1,3 s. o.sub: linha pequena no lugar da referência (ex.: 'NOME DE UM ALTAR').
// o.heb: o instante em que o nome em hebraico é falado (ele entra grande, e a tradução fica embaixo); o.trad: o
// instante da tradução, quando ela vem depois do hebraico (o.dur: quanto dura a fala dela). o.tempos: o instante de
// cada palavra da tradução grande, para ela entrar junto com a fala (sem isso, entra de t0 + 0,45 a t0 + 1,4).
// o.ouro (true: o nome em dourado, para o 7º).
function nomeCard(t, t0, n, o = {}) {
  const N = NOMES[n], T = t - t0, [tx, ty] = tremor(t, t0 + 0.3, 9, 0.3);
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1C1620"/><circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.2 + 0.05 * Math.sin(t * 2))}"/>`;
  const r = rng(51 + n);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 12 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.12 + 0.25 * k)}"/>`; }
  for (let i = 1; i <= 7; i++) {
    const x = 960 + (i - 4) * 190, y = 200;
    if (i < n) s += marca(x, y, i, 1);
    else if (i === n) { const tn = t0 + 0.3; if (t >= tn - 0.12) s += marca(x, y, i, lerp(2.3, 1.15, EZ.snap(prog(t, tn - 0.12, tn + 0.06))) * (1 + 0.04 * Math.sin(T * 4)), prog(t, tn, tn + 0.55)); else s += `<circle cx="${x}" cy="${y}" r="54" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.6"/>`; }
    else s += `<circle cx="${x}" cy="${y}" r="54" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${y}" r="54" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.45"/>`;
  }
  const op = clamp(prog(T, 0.2, 0.45));
  s += `<text x="960" y="400" text-anchor="middle" font-family="Gasoek One" font-size="54" letter-spacing="7" fill="#E4B750" opacity="${r3(op)}">${['', '1ST', '2ND', '3RD', '4TH', '5TH', '6TH', '7TH'][n]} NAME</text>`;
  const linhas = N.nome.split('|'), palavras = linhas.map((l) => l.split(' ')), total = palavras.flat().length; let k = 0;
  const fs = Math.min(124, Math.floor(1500 / Math.max(...linhas.map((l) => l.length)) * 1.15));
  const cor = o.ouro ? '#FFD45C' : '#FFF6E8';
  // a tradução em duas linhas grandes (o cartão de antes): palavra por palavra a partir de T = 0,45
  const grande = () => { let g = ''; linhas.forEach((l, li) => {
    let txt = '';
    palavras[li].forEach((w) => { const a = o.tempos ? clamp(prog(t, o.tempos[k] - 0.05, o.tempos[k] + 0.12)) : clamp(prog(T, 0.45 + (k / total) * 0.8, 0.6 + (k / total) * 0.8)); k++; txt += `<tspan opacity="${r3(a)}">${w} </tspan>`; });
    g += `<text x="960" y="${560 + li * (fs + 16)}" text-anchor="middle" font-family="Gasoek One" font-size="${fs}" fill="${cor}" stroke="#1C1620" stroke-width="12" paint-order="stroke">${txt}</text>`;
  }); return g; };
  const sub = (y, a) => `<text x="960" y="${y}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="40" letter-spacing="4" fill="#E4B750" opacity="${r3(a * 0.9)}">${(o.sub || N.ref).toUpperCase()}</text>`;
  let tx2 = 0, ty2 = 0;
  if (N.heb && o.heb != null) {
    // com o nome em hebraico: ele grande e dourado, carimbado quando é falado (o.heb), e a tradução numa linha embaixo.
    // o.trad (a tradução vem depois): ela entra palavra por palavra a partir de o.trad. Sem o.trad (a tradução veio
    // antes, na fala de Deus): o cartão abre com a tradução grande, que encolhe para baixo quando o hebraico chega.
    const fsH = Math.min(168, Math.floor(1500 / N.heb.length * 1.15)), kH = prog(t, o.heb - 0.06, o.heb + 0.16);
    const uma = N.nome.replace('|', ' '), pal = uma.split(' '), fsT = Math.min(70, Math.floor(1500 / uma.length * 1.5));
    [tx2, ty2] = tremor(t, o.heb + 0.08, 7, 0.28);
    let yH = 590, aT = 1;
    if (o.trad != null) {
      const sobe = E.inOut(prog(t, o.trad - 0.3, o.trad + 0.15)); yH = lerp(650, 590, sobe);
      let txt = ''; pal.forEach((w, wi) => { const d = (o.dur || 0.9) * wi / pal.length; txt += `<tspan opacity="${r3(clamp(prog(t, o.trad + d - 0.05, o.trad + d + 0.12)))}">${w} </tspan>`; });
      s += `<text x="960" y="712" text-anchor="middle" font-family="Gasoek One" font-size="${fsT}" fill="#FFF6E8" stroke="#1C1620" stroke-width="9" paint-order="stroke">${txt}</text>`;
      aT = clamp(prog(t, o.trad + (o.dur || 0.9) + 0.1, o.trad + (o.dur || 0.9) + 0.4));
    } else {
      const troca = E.inOut(prog(t, o.heb - 0.34, o.heb - 0.04));
      if (troca < 1) s += `<g opacity="${r3(1 - troca)}" transform="translate(960 ${f1(lerp(600, 700, troca))}) scale(${r3(lerp(1, 0.56, troca))}) translate(-960 -600)">${grande()}</g>`;
      if (troca > 0) s += `<text x="960" y="712" text-anchor="middle" font-family="Gasoek One" font-size="${fsT}" fill="#FFF6E8" stroke="#1C1620" stroke-width="9" paint-order="stroke" opacity="${r3(troca)}">${uma}</text>`;
      aT = clamp(prog(t, o.heb + 0.5, o.heb + 0.8));
    }
    if (kH > 0) s += `<g transform="translate(960 ${f1(yH)}) scale(${r3(lerp(1.55, 1, EZ.snap(kH)))})" opacity="${r3(clamp(kH * 3))}"><text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="${fsH}" fill="#FFD45C" stroke="#1C1620" stroke-width="14" paint-order="stroke">${N.heb}</text></g>`;
    s += sub(796, aT);
  } else {
    s += grande();
    const fimT = o.tempos ? o.tempos[o.tempos.length - 1] + 0.3 - t0 : 1.2;
    s += sub(560 + linhas.length * (fs + 16) + 10, clamp(prog(T, fimT, fimT + 0.3)));
  }
  const z = 1 + 0.045 * prog(T, 0, 3) + 0.03 * (1 - EZ.snap(prog(T, 0.2, 0.4)));
  return out(cam(s, 960, 540, z, tx + tx2, ty + ty2), { vig: 1.3 });
}
// As sete marcas pequenas numa fila, para a recapitulação (bloco 10): acesas até n, com o rótulo de quem deu o nome
// embaixo de cada uma quando o.rotulo. (x, y): o centro da fila; k: escala; o.k (0 a 1: entram uma a uma).
function filaNomes(x, y, k, n, o = {}) {
  let s = '';
  for (let i = 1; i <= 7; i++) {
    const p = clamp(prog(o.k ?? 1, (i - 1) / 8, i / 8 + 0.05)), cx = x + (i - 4) * 190 * k;
    if (i <= n && p > 0) s += G(cx, y, EZ.over(p), marca(0, 0, i, k));
    else s += `<circle cx="${f1(cx)}" cy="${y}" r="${f1(54 * k)}" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.45"/>`;
  }
  return s;
}
// Placa de madeira com um nome escrito (o nome do altar ou do lugar): tábua presa numa estaca. (x, y): o pé da estaca;
// k (0 a 1): a placa sobe do chão; txt ('|' quebra). o.s (escala, 1).
function placa(x, y, txt, k = 1, o = {}) {
  if (k <= 0.01) return '';
  const L = txt.split('|'), w = Math.max(...L.map((l) => l.length)) * 30 + 80, h = L.length * 52 + 40;
  let g = `<rect x="-12" y="${-h - 160}" width="24" height="${h + 160}" fill="#6B4A33" ${stk(5)}/>`;
  g += `<rect x="${-w / 2}" y="${-h - 200}" width="${w}" height="${h}" rx="10" fill="#C9A06A" ${stk(6)}/><rect x="${-w / 2 + 12}" y="${-h - 188}" width="${w - 24}" height="${h - 24}" rx="6" fill="none" stroke="#8A6640" stroke-width="3"/>`;
  L.forEach((l, i) => { g += `<text x="0" y="${-h - 200 + 64 + i * 52}" text-anchor="middle" font-family="Gasoek One" font-size="42" fill="#3A2416">${l}</text>`; });
  return G(x, y + (1 - EZ.over(k)) * 60, o.s || 1, OP(clamp(k * 3), g));
}
function marca(x, y, n, k, anel = 1) {
  if (k <= 0.01) return '';
  let g = brilho(0, 0, 120, 0.6) + `<circle cy="8" r="54" fill="#000" opacity="0.3"/><circle r="54" fill="url(#jzGold)" ${stk(6)}/><circle r="41" fill="#8E2F45" ${stk(4.5)}/><text y="19" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#FFF3D6">${n}</text>`;
  if (anel < 1) g += `<circle r="${f1(56 + 110 * E.out(anel))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(9 * (1 - anel))}" opacity="${r3(1 - anel)}"/>`;
  return G(x, y, k, g);
}
const _hx = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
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
  s += `<g transform="translate(960 270) scale(${r3(sc)})" opacity="${r3(op)}">${medalha(`${n}ª`, 104)}</g>`;
  s += `<text x="960" y="480" text-anchor="middle" font-family="Gasoek One" font-size="46" letter-spacing="6" fill="#E4B750" opacity="${r3(op)}">${o.rotulo || `${n}ª RESPOSTA`}</text>`;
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
function comLegenda(cenas) {
  // a tela final (end) não tem legenda nem a sombra dela
  return cenas.map((c) => (c.end ? c : { ...c, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: r.html || '' }; } }));
}
// Tela final com os dois selos (regra de 2026-12-10, o app na App Store desde 2026-12-09): o logo do PregaAI uma vez só,
// "Faça seu plano sob medida", "Baixar na App Store" primeiro (regra da Apple) e o da Google Play ao lado, com a mesma
// altura visível (o PNG da Google tem margem: 1,307 vezes a altura do selo da Apple), e as linhas de marca das duas no
// pé. Mesma animação do cartaoPlano() de stories-2027-constancia (vertical), deitada no 16:9.
const PRELOAD = ['assets/app-store-badge-en.svg', 'assets/google-play-badge-en.png'];
function selosLojas(lt, h = 124) {
  const bd = pop(lt, 0, 0.45), gp = pop(lt, 0.2, 0.45);
  const sc = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:scale(${f1(p * 100) / 100})`;
  return `<div style="display:flex;align-items:center;justify-content:center;gap:26px">` +
    `<img src="assets/app-store-badge-en.svg" style="height:${h}px;width:auto;${sc(bd)}">` +
    `<img src="assets/google-play-badge-en.png" style="height:${f1(h * 1.5)}px;width:auto;margin:${f1(-0.247 * h)}px;${sc(gp)}"></div>`;
}
const LEGAL_LOJAS = 'Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.';
function telaFinal(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // nos curtos (layout foco) o cartão sai em pé: os selos um embaixo do outro, como o cartaoPlano() de stories-2027-constancia
  const vert = typeof FOCO !== 'undefined' && FOCO;
  const selos = vert ? `<div style="display:flex;flex-direction:column;align-items:center;gap:22px">` +
    `<img src="assets/app-store-badge-en.svg" style="height:150px;width:auto;opacity:${f1(clamp(pop(lt - 1.2, 0, 0.45)) * 100) / 100};transform:scale(${f1(pop(lt - 1.2, 0, 0.45) * 100) / 100})">` +
    `<img src="assets/google-play-badge-en.png" style="height:225px;width:auto;margin:-37px;opacity:${f1(clamp(pop(lt - 1.2, 0.2, 0.45)) * 100) / 100};transform:scale(${f1(pop(lt - 1.2, 0.2, 0.45) * 100) / 100})"></div>` : selosLojas(lt - 1.2, 124);
  const html = `<div class="end" style="left:0;right:0;width:auto;top:${vert ? 360 : 210}px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:56px;font-size:72px">Your Bible reading plan, made for you</div>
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

// Celular na mão (ou na mesa). Centro em (x, y), s = 1: ~150 × 300. tela: svg desenhado dentro da tela (coordenadas
// de -64 a 64 em x e de -128 a 128 em y), ou nada (tela acesa vazia). rot em graus (90 = deitado).
function celular(x, y, s, tela = '', rot = 0) {
  const g = `<rect x="-76" y="-148" width="152" height="296" rx="24" fill="#1E1E24" ${stk(6)}/>` +
    `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#F4F1EA"/>` + `<g>${tela}</g>` +
    `<rect x="-20" y="-140" width="40" height="7" rx="3.5" fill="#3A3A44"/>`;
  return G(x, y, s, g, rot);
}
// quadro pronto com os filtros deste episódio (ND_DEFS): use no lugar de out() em toda cena
const quadro = (svg, o = {}) => out(ND_DEFS + svg, o);
