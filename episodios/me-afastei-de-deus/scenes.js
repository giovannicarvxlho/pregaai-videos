// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/me-afastei-de-deus/montar.cjs`.
// ====================================================================== comum.js
// Peças comuns do longo "Me afastei de Deus" (16:9, 1920×1080), carregadas antes dos blocos de cenas pelo montar.cjs.
// Copiado do comum.js da jezabel-historia (o padrão aprovado em 28/11/2026) e adaptado:
//   1. limites de cada bloco e atalhos de fala
//   2. personagens: o pai, o filho mais novo (rico, em trapos, de festa), o irmão mais velho, os servos, Jesus,
//      os religiosos, os publicanos e "pecadores", o homem da ovelha, a mulher da moeda e a pessoa de hoje
//   3. cenários (os da Jezabel continuam aqui; os novos vêm no fim: a propriedade do pai, a região distante e o
//      chiqueiro, a estrada, a igreja de hoje, a casa da mulher, o pasto das ovelhas)
//   4. objetos (pergaminho, jarro, pão, taça, bolsa de moedas, lamparina...) e os novos: porco, ovelha, moeda,
//      vassoura, candeia, anel, sandálias, celular
//   5. figurante leve (figP) e multidão
//   6. o selo dos capítulos (aqui, "1ª frase" ...) e a película da memória
// O boneco, o cavalo, o carro, os cães e os efeitos de cenário estão no boneco-lib.js da raiz.
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda fica em y 920 a ~990: rosto e mão que importam ficam acima
// de y 880. Sem banner do app durante o vídeo (CTA_CICLO = false).
// Os cenários desenham de x -500 a 2420 e y -400 a 1480, para a câmera (cam) poder afastar e tremer.

// ---------------------------------------------------------------------- 1. limites e fala
// Início de cada bloco de cenas (montar.cjs): bloco k vai de LIMITES[k - 1] a LIMITES[k].
// 1 gancho (0-5) · 2 a 1ª frase, vergonha (6-19) · 3 a 2ª, longe demais, com a ovelha (20-31) · 4 a 3ª, me corrigir (32-46)
// 5 a pausa rápida do app (47-50) · 6 a 4ª, o pessoal da igreja e o irmão mais velho (51-65) · 7 a 5ª, a salvação, com a moeda (66-80)
// 8 a festa (81-85) · 9 o pedido de compartilhar (86-88)
const LIMITES = [0, at(6), at(20), at(32), at(47), at(51), at(66), at(81), at(86), AUDIO_END + 0.2];
// abertura da boca de quem fala a frase i (ou um trecho dela), medida na narração
const bocaDe = (t, i) => falar(t, seg(i), fim(i));
const falaEntre = (t, a, b) => falar(t, a, b);
// palavra exata com folga para o gesto chegar junto. Lê o início de cada palavra direto do SEGS (5º item), e não do
// wordTime do lib.js, porque o CHUNKS que ele usa só nasce no index.html depois do scenes.js: assim o wt também
// funciona na hora em que o bloco carrega (na lista som, numa constante). Sai 0,04 s depois do wordTime (que adianta a palavra).
function wt(i, w, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const n = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = n(w);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo) return ts[k] + d;
  return s[0] + d;
}
const PI = Math.PI;

// ---------------------------------------------------------------------- 2. personagens
// O pai: mais velho, cabelo e barba brancos, manto vinho com faixa clara (a mesma figura do começo ao fim).
const PAI = { skin: '#C08A5C', hair: '#E8E2D6', hairType: 'short', beard: true, beardLen: 30, robe: '#7A3B3B', sash: '#E8D9B0', trim: '#E8D9B0', shoe: '#5A3A22', browCol: '#B8B2A8' };
// O filho mais novo, nas três fases: quando pede a herança (roupa boa, azul, faixa dourada), nos porcos (trapos
// cinza-marrom, sem faixa, descalço) e na festa (a melhor roupa, branca e dourada, anel e sandálias; Lucas 15:22).
const FILHO = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#2F5E8E', sash: '#E4B750', trim: '#E4B750', shoe: '#4A3222' };
const FILHO_TRAPO = { ...FILHO, robe: '#7E7062', sash: null, trim: null, shoe: '#C9A27E' };
const FILHO_FESTA = { ...FILHO, robe: '#F3EAD3', sash: '#E4B750', trim: '#E4B750', shoe: '#8A5A33' };
// O irmão mais velho: barba curta, roupa de trabalho no campo, verde-oliva.
const IRMAO = { skin: '#C68B59', hair: '#2F2622', hairType: 'cloth', cloth: '#D8C3A0', band: '#6E5A3A', beard: true, beardLen: 10, robe: '#5E6B3C', sash: '#8A6A3A', shoe: '#4A3222' };
// Jesus: túnica clara e manto vermelho-terra; no quadro geral, de perfil ou de longe (critério das capas).
const JESUS = { skin: '#B97A4A', hair: '#2F2622', hairType: 'wild', beard: true, beardLen: 16, robe: '#EFE6D6', cloak: '#A8483A', sash: '#C9A45A', shoe: '#5A3A22' };
// os religiosos (fariseus e mestres da lei, Lucas 15:2): mantos escuros, franja e faixa na cabeça
const RELIGIOSO = (i) => ({ skin: PELE[(i + 3) % 6], hair: ['#E8E2D6', '#3A2A22', '#9C958C'][i % 3], hairType: 'cloth', cloth: ['#EDE4D2', '#DCCFB6'][i % 2], band: ['#3F4A6B', '#5B3F7A'][i % 2], beard: true, beardLen: 18 + (i % 3) * 8, robe: ['#3F4A6B', '#5B3F7A', '#4E4660'][i % 3], sash: '#C9A45A', trim: '#C9A45A', shoe: '#2A1D16' });
// publicanos e "pecadores" que chegavam perto pra ouvir (Lucas 15:1): roupas variadas
const PECADOR = (i) => ({ skin: PELE[(i + 1) % 6], hair: ['#2A1D16', '#5A4636', '#3A2A22'][i % 3], hairType: ['short', 'cloth', 'short'][i % 3], cloth: ['#C9B48E', '#E8DFD3'][i % 2], band: '#7B7471', beard: i % 2 === 0, beardLen: 8, robe: ['#8A6A4A', '#6E7A8A', '#9A5A4A', '#7A7A52'][i % 4], sash: ['#C9A45A', null, '#5A4A3A'][i % 3], shoe: '#4A3222' });
// o homem das cem ovelhas (Lucas 15:4) e a mulher das dez moedas (Lucas 15:8)
const PASTOR = { skin: '#A86B3C', hair: '#191919', hairType: 'cloth', cloth: '#E3D5B8', band: '#7E6A4A', beard: true, beardLen: 14, robe: '#9A8A6A', sash: '#6E5A3A', shoe: '#4A3222' };
const MULHER = { skin: '#C68B59', hair: '#2A1D16', hairType: 'jez', earrings: false, robe: '#8E5A3A', trim: '#E4B750', costume: 'rainha', shoe: '#5A3A22', gems: ['#E4B750', '#E4B750'] };
// A pessoa de hoje (a que se afastou): jaqueta azul por cima de camiseta, calça escura, tênis; sem traje de época.
// Aparece no gancho, na porta da igreja, na pausa do app e no fim. Se o boneco não tiver roupa moderna, o bloco
// desenha a jaqueta por cima (cenas de hoje são curtas).
const HOJE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
// os de várias pessoas: passe um índice (cada um sai diferente, sempre igual para o mesmo índice)
const PELE = ['#A86B3C', '#E0AC69', '#8D5524', '#C68B59', '#B98256', '#D7A577'];
const SERVO = (i) => ({ skin: PELE[i % 6], hair: '#2F2622', hairType: 'cloth', cloth: ['#E8DFD3', '#D8CBBB', '#EFE6DA'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], robe: ['#D9CEC0', '#C9BBAE', '#E3D9CC'][i % 3], sash: ['#9C8268', '#7B8A6A', '#A2653F'][i % 3], shoe: '#6B4A33' });
// profetas do Senhor (os cem escondidos): mantos simples, terra e cinza
const PROFETA = (i) => ({ skin: PELE[(i + 2) % 6], hair: ['#3A2A22', '#5A4636', '#2A1D16'][i % 3], hairType: i % 2 ? 'cloth' : 'short', cloth: ['#CDBFA6', '#B9AE9A'][i % 2], band: '#7E6A4A', beard: i % 3 !== 1, robe: ['#7E6A52', '#6A6458', '#8A7660', '#5E5A50'][i % 4], costume: 'profeta', shoe: '#4A3222' });
// profetas de Baal: vermelho e laranja, faixa dourada na cabeça
const BAALITA = (i) => ({ skin: PELE[(i + 1) % 6], hair: '#1E1612', hairType: 'cloth', cloth: ['#C2502E', '#B4472C', '#D2683A'][i % 3], band: '#E4B750', beard: i % 2 === 0, robe: ['#B4472C', '#9E3B26', '#C2502E', '#A8442A'][i % 4], sash: '#E4B750', shoe: '#5A2A1A' });
// autoridades e nobres de Jezreel (1 Reis 21:8): mais velhos, mantos escuros e franja
const ANCIAO = (i) => ({ skin: PELE[(i + 3) % 6], hair: ['#E8E2D6', '#C9C2B6', '#9C958C'][i % 3], hairType: 'cloth', cloth: ['#EDE4D2', '#DCCFB6'][i % 2], band: ['#5A4A6A', '#6A4A3A'][i % 2], beard: true, beardLen: 18 + (i % 3) * 8, robe: ['#4E4660', '#5E4A3E', '#4A5A5A'][i % 3], sash: '#B89A5A', shoe: '#3A2A22', browCol: '#8A847A' });
// os dois homens sem caráter (1 Reis 21:10): marrom-escuro e cinza sujo
const VADIO = (i) => ({ skin: ['#9A6A44', '#B88A5E'][i % 2], hair: ['#2A1D16', '#3A2A22'][i % 2], hairType: i ? 'short' : 'cloth', cloth: '#6A5A4A', band: '#3A3028', beard: i === 0, beardLen: 4, robe: ['#5A4A3E', '#4A4A48'][i % 2], sash: ['#3A3028', '#6A5038'][i % 2], shoe: '#2A2018' });
// soldados (de Jezabel, de Jeú, da batalha final)
const SOLDADO = (i) => ({ skin: PELE[(i + 4) % 6], hair: '#2A1D16', hairType: null, beard: i % 2 === 0, helmet: true, faceDy: 8, robe: ['#5E6B4C', '#6B5A44', '#4C5A6B'][i % 3], costume: 'guerreiro', sleeve: '#4E5A40', trim: '#C9A45A', shoe: '#4A3222' });
// povo de Israel
const POVO = (i) => ({ skin: PELE[(i + 5) % 6], hair: ['#2A1D16', '#5A4636', '#3A2A22', '#9C958C'][i % 4], hairType: ['cloth', 'short', 'cloth', 'short'][i % 4], cloth: ['#E8DFD3', '#C9B48E', '#D8C3A0'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], beard: i % 3 === 0, robe: ['#A88A6A', '#7E8A6A', '#8A6A5A', '#B8A07E', '#6A7A8A'][i % 5], sash: ['#7B5A3A', '#5A6A4A', '#8A4A3A'][i % 3], shoe: '#5A3A22' });

// ---------------------------------------------------------------------- 3. cenários
// céu: 'dia' | 'tarde' | 'sangue' | 'noite' | 'aurora'
function ceu(tipo, t = 0, o = {}) {
  if (tipo === 'aurora') {
    const id = 'jzAur' + (UID++);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3050"/><stop offset="0.55" stop-color="#C98A7A"/><stop offset="1" stop-color="#F6D3A0"/></linearGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
  }
  const id = { dia: 'jzSkyDay', tarde: 'jzSkyGold', sangue: 'jzSkyRed', noite: 'jzSkyNight' }[tipo] || 'jzSkyDay';
  let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
  if (tipo === 'noite') {
    const r = rng(o.seed || 7);
    for (let i = 0; i < 110; i++) { const x = -400 + r() * 2720, y = -300 + r() * (o.yMax || 700), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.2 + r() * 2.2)}" fill="#F3EEDC" opacity="${r3(0.35 + 0.55 * k * r())}"/>`; }
    if (o.lua !== false) { const lx = o.luaX ?? 1560, ly = o.luaY ?? 150; s += `<circle cx="${lx}" cy="${ly}" r="190" fill="url(#jzGlowW)" opacity="0.35"/><circle cx="${lx}" cy="${ly}" r="54" fill="#F3EBD2"/><circle cx="${lx + 22}" cy="${ly - 12}" r="48" fill="#22223A"/>`; }
  }
  if (tipo === 'dia' && o.nuvens !== false) s += cloud(((200 + t * 12) % 2700) - 400, 150, 1.1) + cloud(((1300 + t * 8) % 2700) - 400, 90, 0.8) + cloud(((2100 + t * 10) % 2700) - 400, 230, 0.6);
  if (tipo === 'tarde' && o.sol !== false) { const sx = o.solX ?? 1500, sy = o.solY ?? 330; s += `<circle cx="${sx}" cy="${sy}" r="360" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="${sx}" cy="${sy}" r="70" fill="#FFF6D6"/>`; }
  if (tipo === 'sangue' && o.sol !== false) { const sx = o.solX ?? 1400, sy = o.solY ?? 560; s += `<circle cx="${sx}" cy="${sy}" r="420" fill="url(#jzGlow)" opacity="0.5"/><circle cx="${sx}" cy="${sy}" r="90" fill="#FFE2A0"/>`; }
  return s;
}

// Salão do trono do palácio de Jezreel, de frente. Chão a partir de y 700; o trono no centro (x 960), com o
// assento em y ~800 e o encosto até y ~300. Quem "senta" fica de pé na frente do trono, em y ~880.
// o: noite (paredes mais escuras e lamparinas acesas), trono (false tira o trono), cor (parede), janelas ('tarde' | 'noite' | 'dia')
function salaoW(t, o = {}) {
  const parede = o.cor || (o.noite ? '#5A2830' : '#7C3A3C'), pd = shade(parede, 0.78), ceuJ = o.janelas || (o.noite ? 'noite' : 'tarde');
  let s = rect(-500, -400, 2920, 1900, parede);
  for (let r = 0; r < 7; r++) for (let c = 0; c < 17; c++) { const x = c * 170 - (r % 2) * 85 - 300, y = 40 + r * 100; s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="${shade(parede, 1.12)}" opacity="0.7"/>`; }
  s += rect(-500, -400, 2920, 420, pd) + rect(-500, 4, 2920, 26, 'url(#jzGold)', stk(4.5));
  // janelas em arco, com o céu de fora e a luz que entra
  const fundoJ = ceuJ === 'noite' ? '#22223A' : ceuJ === 'dia' ? '#BFE0F8' : 'url(#jzSkyGold)';
  [300, 1620].forEach((jx, k) => {
    s += `<path d="M ${jx - 120} 640 L ${jx - 120} 260 A 120 120 0 0 1 ${jx + 120} 260 L ${jx + 120} 640 Z" fill="${fundoJ}" ${stk(8)}/>`;
    if (ceuJ === 'noite') s += `<circle cx="${jx + (k ? -40 : 40)}" cy="300" r="26" fill="#F3EBD2" opacity="${k ? 0 : 1}"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${jx - 80 + i * 50}" cy="${200 + (i % 2) * 60}" r="2.5" fill="#F3EEDC"/>`).join('');
    else s += `<circle cx="${jx}" cy="330" r="34" fill="#FFF3C4" opacity="0.85"/>`;
    s += `<rect x="${jx - 144}" y="632" width="288" height="30" rx="8" fill="#B9894A" ${stk(6)}/>`;
    if (ceuJ !== 'noite') s += `<path d="M ${jx - 116} 290 L ${jx + 116} 290 L ${jx + 360 * (k ? -1 : 1) + 200} 1480 L ${jx + 360 * (k ? -1 : 1) - 380} 1480 Z" fill="url(#jzBeam)" opacity="0.45"/>`;
  });
  // colunas
  [-60, 620, 1300, 1980].forEach((x) => {
    s += `<rect x="${x - 58}" y="30" width="116" height="700" fill="#C9A77E" ${stk(7)}/><rect x="${x + 14}" y="33.5" width="40.5" height="693" fill="#000" opacity="0.14"/>` +
      `<rect x="${x - 80}" y="26" width="160" height="44" rx="10" fill="#B9894A" ${stk(6)}/><rect x="${x - 80}" y="690" width="160" height="46" rx="10" fill="#B9894A" ${stk(6)}/>` +
      [-28, 0, 28].map((d) => `<line x1="${x + d}" y1="72" x2="${x + d}" y2="686" stroke="#A98A62" stroke-width="5"/>`).join('');
  });
  // piso em perspectiva
  s += rect(-500, 730, 2920, 760, 'url(#jzPiso)') + `<line x1="-500" y1="730" x2="2420" y2="730" ${stk(7)}/>`;
  for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 170}" y1="730" x2="${960 + i * 520}" y2="1480" stroke="#22141A" stroke-width="4" opacity="0.55"/>`;
  [790, 870, 990, 1160, 1400].forEach((y) => { s += `<line x1="-500" y1="${y}" x2="2420" y2="${y}" stroke="#22141A" stroke-width="4" opacity="0.55"/>`; });
  // tapete do estrado até a câmera
  s += `<path d="M 800 820 L 1120 820 L 1400 1480 L 520 1480 Z" fill="#8E2F45" ${stk(6)}/><path d="M 830 820 L 860 820 L 640 1480 L 580 1480 Z M 1060 820 L 1090 820 L 1340 1480 L 1280 1480 Z" fill="#E4B750" opacity="0.85"/>`;
  if (o.trono !== false) {
    s += `<path d="M 640 830 L 1280 830 L 1250 760 L 670 760 Z" fill="#8A6642" ${stk(7)}/><rect x="620" y="826" width="680" height="34" rx="8" fill="#6B4A33" ${stk(7)}/>`;
    s += `<path d="M 760 770 L 760 330 C 760 230 1160 230 1160 330 L 1160 770 Z" fill="url(#jzGold)" ${stk(8)}/><path d="M 800 770 L 800 350 C 800 276 1120 276 1120 350 L 1120 770 Z" fill="#8E2F45" ${stk(6)}/>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s += `<circle cx="${880 + c * 80}" cy="${380 + r * 95}" r="7" fill="#6B2434"/>`;
    s += `<circle cx="960" cy="250" r="30" fill="url(#jzGold)" ${stk(6)}/><circle cx="960" cy="250" r="12" fill="#2383E2" ${stk(4)}/>`;
    s += `<rect x="726" y="600" width="64" height="170" rx="14" fill="url(#jzGold)" ${stk(7)}/><rect x="1130" y="600" width="64" height="170" rx="14" fill="url(#jzGold)" ${stk(7)}/><circle cx="758" cy="600" r="34" fill="url(#jzGold)" ${stk(7)}/><circle cx="1162" cy="600" r="34" fill="url(#jzGold)" ${stk(7)}/>`;
  }
  // lamparinas de pé dos dois lados do estrado
  s += lampPe(470, 860, 1, t, !o.noite && !o.lampAcesa) + lampPe(1450, 860, 1, t + 1, !o.noite && !o.lampAcesa);
  if (o.noite) s += `<rect x="-500" y="-400" width="2920" height="1900" fill="#0E0A18" opacity="0.28"/>`;
  return s;
}
// lamparina num pé alto de bronze (base em x, y). apagada: só o pé.
function lampPe(x, y, s, t, apagada = false) {
  let g = `<path d="M -50 0 L 50 0 L 20 -30 L -20 -30 Z" fill="url(#jzBronze)" ${stk(5)}/><rect x="-9" y="-300" width="18" height="272" fill="url(#jzBronze)" ${stk(4.5)}/><path d="M -46 -300 Q 0 -270 46 -300 Z" fill="url(#jzBronze)" ${stk(4.5)}/>`;
  let glow = '';
  if (!apagada) {
    const fl = 1 + Math.sin(t * 17) * 0.08 + Math.sin(t * 7.3) * 0.06;
    glow = `<circle cx="${x}" cy="${f1(y - 330 * s)}" r="${f1(230 * s * fl)}" fill="url(#jzGlow)" opacity="0.7"/>`;
    g += `<path d="M 0 -304 C -18 ${f1(-336 * fl)} 6 ${f1(-366 * fl)} 2 ${f1(-392 * fl)} C 20 ${f1(-360 * fl)} 18 -330 0 -304 Z" fill="#FFB43C" ${stk(4)}/><path d="M 1 -310 C -6 -328 3 -340 2 -352 C 10 -338 9 -322 1 -310 Z" fill="#FFF0B3"/>`;
  }
  return glow + G(x, y, s, g);
}

// Quarto do rei: parede, janela, cama com dossel. Devolve { fundo, frente }: o boneco deitado vai entre os dois.
// A cama ocupa x 520 a 1400; o colchão fica em y ~690. o: noite, bandeja (a comida recusada, 0 a 1 empurrada)
function quartoW(t, o = {}) {
  const parede = o.noite ? '#4A3040' : '#7E5A5E';
  let f = rect(-500, -400, 2920, 1900, parede) + rect(-500, -400, 2920, 260, shade(parede, 0.8)) + rect(-500, -144, 2920, 22, 'url(#jzGold)', stk(4));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 15; c++) f += `<circle cx="${c * 190 - 300 + (r % 2) * 95}" cy="${20 + r * 120}" r="9" fill="${shade(parede, 1.15)}"/>`;
  f += `<path d="M 1580 760 L 1580 300 A 140 140 0 0 1 1860 300 L 1860 760 Z" fill="${o.noite ? '#22223A' : 'url(#jzSkyGold)'}" ${stk(8)}/><rect x="1556" y="752" width="328" height="28" rx="8" fill="#B9894A" ${stk(6)}/>`;
  f += cortina(1530, 180, 130, 600, t, '#8E2F45') + cortina(1780, 180, 130, 600, t + 2, '#8E2F45', -1);
  f += rect(-500, 780, 2920, 700, '#5A3A30') + `<line x1="-500" y1="780" x2="2420" y2="780" ${stk(7)}/>`;
  for (let i = -6; i <= 8; i++) f += `<line x1="${960 + i * 200}" y1="780" x2="${960 + i * 520}" y2="1480" stroke="#3A241E" stroke-width="4" opacity="0.6"/>`;
  // dossel e cabeceira
  f += `<rect x="500" y="60" width="40" height="760" fill="#6B4A33" ${stk(6)}/><rect x="1380" y="60" width="40" height="760" fill="#6B4A33" ${stk(6)}/><path d="M 470 40 L 1450 40 L 1450 120 Q 960 190 470 120 Z" fill="#4B3A6B" ${stk(6)}/><path d="M 470 120 Q 960 190 1450 120" fill="none" stroke="#E4B750" stroke-width="10"/>`;
  f += `<path d="M 540 700 L 540 360 Q 560 320 600 320 L 760 320 Q 800 320 800 360 L 800 700 Z" fill="#8A6642" ${stk(7)}/><circle cx="670" cy="420" r="34" fill="url(#jzGold)" ${stk(5)}/>`;
  // colchão e travesseiro (atrás de quem deita)
  f += `<rect x="560" y="640" width="840" height="80" rx="30" fill="#EDE4D2" ${stk(6)}/><path d="M 600 610 Q 590 560 650 556 L 770 556 Q 820 560 810 612 Q 760 640 700 636 Q 630 640 600 610 Z" fill="#F6F1E4" ${stk(6)}/>`;
  // na frente: o cobertor e o pé da cama
  let fr = `<path d="M 820 652 L 1400 652 L 1410 760 L 830 760 Z" fill="#4B3A6B" ${stk(6)}/><path d="M 840 690 L 1396 690" stroke="#E4B750" stroke-width="9"/>`;
  fr += `<rect x="520" y="720" width="900" height="70" rx="10" fill="#6B4A33" ${stk(7)}/><rect x="540" y="790" width="40" height="70" fill="#6B4A33" ${stk(6)}/><rect x="1360" y="790" width="40" height="70" fill="#6B4A33" ${stk(6)}/>`;
  // a mesinha com a bandeja de comida
  if (o.bandeja != null) {
    const bx = 1520 + o.bandeja * 60, by = 860;
    fr += `<rect x="1460" y="790" width="240" height="24" rx="6" fill="#8A6642" ${stk(6)}/><rect x="1480" y="814" width="22" height="120" fill="#6B4A33" ${stk(5)}/><rect x="1658" y="814" width="22" height="120" fill="#6B4A33" ${stk(5)}/>`;
    fr += G(bx, by - 74, 1, `<ellipse cx="0" cy="0" rx="90" ry="18" fill="url(#jzBronze)" ${stk(5)}/>` + paoSvg(-34, -10, 0.8) + `<circle cx="20" cy="-14" r="14" fill="#6B4A7A" ${stk(3)}/><circle cx="36" cy="-10" r="12" fill="#6B4A7A" ${stk(3)}/><circle cx="28" cy="-26" r="12" fill="#6B4A7A" ${stk(3)}/>` + tacaSvg(60, 0, 0.7), o.bandeja * 8);
  }
  return { fundo: f, frente: fr };
}

// Vinha de Nabote, ao lado do palácio de Jezreel (1 Reis 21:1). O muro e a torre do palácio ficam à esquerda
// (até x ~560); as fileiras de parreiras em perspectiva vão do horizonte (y ~560) até a frente (y ~1060).
// O caminho de terra entre as fileiras passa em y ~880 (onde as pessoas andam).
// o: hora ('dia' | 'tarde' | 'aurora' | 'noite' | 'sangue'), seca (0 a 1: abandonada, sem uva), semPalacio, semCerca
function vinhaW(t, o = {}) {
  const hora = o.hora || 'dia', noite = hora === 'noite', seca = o.seca || 0;
  const folha = noite ? '#2E3A2A' : seca > 0.5 ? '#9A8A5A' : '#6E8A4A', folhaDk = shade(folha, 0.82), uva = noite ? '#3A2A44' : '#6B4A7A';
  const terra = noite ? '#3A3036' : hora === 'sangue' ? '#9A5A44' : '#D9BE90', terraDk = shade(terra, 0.86);
  let s = ceu(hora, t, o);
  s += hills(470, 60, 0.0026, 11, noite ? '#3A3446' : hora === 'sangue' ? '#7A3B33' : '#C8B48C', 0, -500, 2420);
  s += hills(530, 40, 0.004, 13, noite ? '#332E3C' : hora === 'sangue' ? '#6A3430' : '#B9A27A', t * 2, -500, 2420);
  s += rect(-500, 560, 2920, 920, terra) + `<path d="M -500 560 L 2420 560" stroke="${terraDk}" stroke-width="5"/>`;
  // o palácio à esquerda: muro alto, ameias, uma torre e o telhado do salão atrás
  if (!o.semPalacio) {
    const pal = noite ? MURO_N : MURO;
    s += rect(-500, 60, 820, 140, noite ? '#4A3E48' : '#D7C2A4', stk(6)) + `<path d="M -500 60 L 320 60 L 280 0 L -460 0 Z" fill="${noite ? '#3A2E36' : '#B8865A'}" ${stk(6)}/>`;
    s += muro(-500, 200, 560, 860, pal, 41, 74) + `<path d="M -500 200 L 560 200 L 560 860 L -500 860" fill="none" ${stk(7)}/>`;
    for (let i = 0; i < 7; i++) s += rect(-480 + i * 150, 150, 90, 56, pal.base, stk(6));
    s += muro(380, -60, 560, 860, pal, 43, 70) + `<rect x="380" y="-60" width="180" height="920" fill="none" ${stk(7)}/>` + [0, 1, 2].map((i) => rect(372 + i * 66, -104, 44, 50, pal.base, stk(5))).join('');
    s += `<path d="M 440 120 L 440 60 A 30 30 0 0 1 500 60 L 500 120 Z" fill="${noite ? '#FFC870' : '#3A2228'}" ${stk(5)}/>`;
    s += bandeira(470, -190, 56, t, '#8E2F45');
    s += `<rect x="560" y="200" width="20" height="660" fill="#000" opacity="0.12"/>`;
  }
  // mureta de pedra baixa que separa a vinha do palácio, e a cabana de vigia ao fundo
  if (!o.semCerca) s += `<path d="M 580 860 L 600 620 L 2420 620 L 2420 650 L 640 650 L 620 880 Z" fill="${noite ? '#5A4A52' : '#CDB38E'}" ${stk(5)}/>`;
  s += G(1700, 600, 0.7, `<path d="M -70 0 L -70 -110 L 70 -110 L 70 0 Z" fill="${noite ? '#5A4A52' : '#D9C4A2'}" ${stk(6)}/><path d="M -90 -106 L 0 -170 L 90 -106 Z" fill="${noite ? '#3A2E36' : '#A8784E'}" ${stk(6)}/><rect x="-18" y="-60" width="36" height="60" fill="#5A4636" ${stk(5)}/>`);
  // fileiras de parreiras: de trás para a frente
  const fil = [[640, 0.42], [700, 0.58], [790, 0.8], [960, 1.12], [1130, 1.5]];
  fil.forEach(([y, k], fi) => {
    if (y === 960) { s += `<path d="M -500 ${880 + 30} Q 960 ${860} 2420 ${900}" fill="none" stroke="${terraDk}" stroke-width="${f1(70)}" opacity="0.35"/>`; }
    const passo = 150 * k, x0 = fi % 2 ? -480 : -400;
    // arame
    s += `<path d="M ${x0} ${f1(y - 96 * k)} L 2420 ${f1(y - 96 * k)}" stroke="#5A4630" stroke-width="${f1(3 * k)}" opacity="0.7"/>`;
    for (let x = x0, j = 0; x < 2460; x += passo, j++) {
      if (!o.semPalacio && x < 600 && y < 900) continue;
      const r = rng(fi * 100 + j), bal = Math.sin(t * 1.4 + j * 0.7 + fi) * 2 * k;
      s += `<line x1="${f1(x)}" y1="${y}" x2="${f1(x)}" y2="${f1(y - 104 * k)}" stroke="${noite ? '#2A2018' : '#5A4630'}" stroke-width="${f1(9 * k)}" stroke-linecap="round"/>`;
      const nf = seca > 0.7 ? 1 : 3;
      for (let q = 0; q < nf; q++) { const fx = x + (q - 1) * 34 * k + bal, fy = y - (96 + (q % 2) * 18) * k; s += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1((30 - seca * 10) * k)}" fill="${q % 2 ? folha : folhaDk}" ${stk(3.5 * k)}/>`; }
      if (seca < 0.4 && r() < 0.8) { const ux = x + (r() - 0.5) * 50 * k + bal, uy = y - 66 * k; s += [[0, 0], [-9, -10], [9, -10], [-5, -20], [5, -20], [0, 10]].map(([a, b]) => `<circle cx="${f1(ux + a * k)}" cy="${f1(uy - b * k)}" r="${f1(8.5 * k)}" fill="${uva}"/>`).join(''); }
      if (seca > 0.3) s += `<path d="M ${f1(x - 30 * k)} ${y} q ${f1(10 * k)} ${f1(-40 * k)} ${f1(-4 * k)} ${f1(-70 * k)} M ${f1(x + 20 * k)} ${y} q ${f1(-6 * k)} ${f1(-30 * k)} ${f1(10 * k)} ${f1(-54 * k)}" stroke="#8A7A4A" stroke-width="${f1(4 * k)}" fill="none" opacity="${r3(seca)}"/>`;
    }
  });
  if (noite) s += `<rect x="-500" y="-400" width="2920" height="1900" fill="#0E0E24" opacity="0.32"/>`;
  return s;
}

// Jezreel ao longe, no alto do morro, com a torre da sentinela (2 Reis 9:17). x, y = pé do morro no centro.
// o: wall, shade, hill, ol, janela (a janela dela acesa, 0 a 1)
function jezreel(x, y, s, t, o = {}) {
  const w = o.wall || '#EFE3D0', sh = o.shade || '#D6C4A8', ol = o.ol || OL;
  let g = `<path d="M -330 20 C -220 -60 220 -60 330 20 Z" fill="${o.hill || '#C79A6E'}" ${stk(5, ol)}/>`;
  [[-200, 120, 110], [-96, 170, 96], [0, 210, 120], [116, 150, 100]].forEach(([hx, hh, hw]) => { g += rect(hx, -hh - 40, hw, hh, w, stk(5, ol)) + rect(hx + hw * 0.64, -hh - 37.5, hw * 0.36 - 2.5, hh - 2.5, sh) + rect(hx + hw * 0.2, -hh - 12, 16, 22, '#7B7471', `rx="4"`); });
  g += rect(-270, -140, 540, 100, w, stk(5, ol)) + rect(120, -137.5, 147.5, 95, sh);
  for (let i = 0; i < 12; i++) g += rect(-270 + i * 46, -164, 26, 26, i > 8 ? sh : w, stk(5, ol));
  g += rect(200, -330, 74, 290, w, stk(5, ol)) + rect(246, -327.5, 25.5, 285, sh) + [0, 1, 2].map((i) => rect(196 + i * 30, -352, 20, 24, w, stk(4, ol))).join('');
  g += `<path d="M -46 -40 L -46 -92 C -46 -128 46 -128 46 -92 L 46 -40 Z" fill="#5A4636" ${stk(5, ol)}/>`;
  if (o.janela) g += `<rect x="16" y="-232" width="24" height="30" rx="4" fill="#FFC870" opacity="${r3(o.janela)}"/><circle cx="28" cy="-217" r="40" fill="url(#jzGlow)" opacity="${r3(0.6 * o.janela)}"/>`;
  g += bandeira(-150, -250, 60, t, '#8E2F45') + bandeira(60, -290, 60, t + 1, '#8E2F45');
  return G(x, y, s, g);
}

// Campo junto ao muro de Jezreel (2 Reis 9:35-37): o muro escuro atrás (até y 700), o terreno de terra na
// frente, com mato ralo e pedras. o: hora ('noite' | 'aurora' | 'dia'), portao (x de um portão no muro, ou null)
function campoMuro(t, o = {}) {
  const hora = o.hora || 'noite', noite = hora === 'noite', pal = noite ? MURO_N : MURO;
  let s = ceu(hora, t, { luaX: 1640, luaY: 120, ...o });
  s += muro(-500, 250, 2420, 720, pal, 61, 76) + `<path d="M -500 250 L 2420 250" ${stk(7)}/>`;
  for (let i = 0; i < 20; i++) s += rect(-480 + i * 150, 196, 92, 58, pal.base, stk(6));
  if (o.portao != null) s += `<path d="M ${o.portao - 110} 720 L ${o.portao - 110} 470 C ${o.portao - 110} 380 ${o.portao + 110} 380 ${o.portao + 110} 470 L ${o.portao + 110} 720 Z" fill="${noite ? '#140E14' : '#3A2A22'}" ${stk(7)}/>`;
  s += `<rect x="-500" y="660" width="2920" height="60" fill="#000" opacity="0.12"/>`;
  s += rect(-500, 720, 2920, 760, noite ? '#2E2830' : hora === 'aurora' ? '#9A7E70' : '#CDB38E') + `<line x1="-500" y1="720" x2="2420" y2="720" ${stk(6)}/>`;
  const r = rng(o.seed || 23);
  for (let i = 0; i < 40; i++) { const x = -400 + r() * 2720, y = 740 + r() * 700, k = 0.5 + (y - 720) / 700; s += r() < 0.5 ? `<path d="M ${f1(x)} ${f1(y)} q ${f1(4 * k)} ${f1(-22 * k)} ${f1(-6 * k)} ${f1(-38 * k)} M ${f1(x + 8 * k)} ${f1(y)} q ${f1(2 * k)} ${f1(-18 * k)} ${f1(12 * k)} ${f1(-30 * k)}" stroke="${noite ? '#4A4A3A' : '#8A8A5A'}" stroke-width="${f1(3.5 * k)}" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 * k)}" ry="${f1(8 * k)}" fill="${noite ? '#3E3640' : '#B8A07E'}" ${stk(2.5 * k)}/>`; }
  if (noite) s += `<ellipse cx="1500" cy="900" rx="900" ry="260" fill="#9FB3E6" opacity="0.12"/>`;
  return s;
}

// Palácio por fora, visto do pátio (2 Reis 9:30-31): muro alto com a janela dela no alto (centro em JANW)
// e o portão embaixo. dentro: svg do que se vê pela janela (recortado no vão). o: noite
const JANW = { x: 1180, w: 300, topo: 40, base: 430, portao: 560, chao: 960 };
const arcoW = (x, w, topo, base) => `M ${x - w / 2} ${base} L ${x - w / 2} ${topo + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${topo + w / 2} L ${x + w / 2} ${base} Z`;
function palacioFora(t, dentro = '', o = {}) {
  const pal = o.noite ? MURO_N : MURO;
  let s = ceu(o.noite ? 'noite' : 'tarde', t, { solX: 300, solY: 200 });
  s += muro(-500, -300, 2420, JANW.chao, pal, 77);
  for (let i = 0; i < 16; i++) s += rect(-460 + i * 180, -370, 100, 74, pal.base, stk(7));
  s += `<rect x="-500" y="-304" width="2920" height="34" fill="${shade(pal.base, 0.86)}" ${stk(7)}/><rect x="-500" y="-270" width="2920" height="140" fill="#000" opacity="0.07"/>`;
  const d = arcoW(JANW.x, JANW.w, JANW.topo, JANW.base), id = 'jfw' + (UID++);
  s += `<path d="${arcoW(JANW.x, JANW.w + 50, JANW.topo - 26, JANW.base)}" fill="${shade(pal.base, 0.88)}" ${stk(7)}/>`;
  s += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${o.noite ? '#0E0A10' : '#3A2228'}"/><g clip-path="url(#${id})">${dentro}</g><path d="${d}" fill="none" ${stk(8)}/>`;
  // o portão
  const p = JANW.portao;
  s += `<path d="M ${p - 170} ${JANW.chao} L ${p - 170} 640 C ${p - 170} 500 ${p + 170} 500 ${p + 170} 640 L ${p + 170} ${JANW.chao} Z" fill="${shade(pal.base, 0.8)}" ${stk(7)}/>`;
  s += `<path d="M ${p - 130} ${JANW.chao} L ${p - 130} 660 C ${p - 130} 550 ${p + 130} 550 ${p + 130} 660 L ${p + 130} ${JANW.chao} Z" fill="${o.noite ? '#120C10' : '#4A3428'}" ${stk(6)}/>`;
  s += rect(-500, JANW.chao, 2920, 600, o.noite ? '#2A2228' : '#DCC8A8') + `<line x1="-500" y1="${JANW.chao}" x2="2420" y2="${JANW.chao}" ${stk(7)}/>`;
  return s;
}
// parapeito da janela de fora, com o pano pendurado (vai por cima de quem está na janela)
function parapeitoW(o = {}) {
  const pal = o.noite ? MURO_N : MURO, x0 = JANW.x - JANW.w / 2 - 40, w = JANW.w + 80, b = JANW.base;
  return `<path d="M ${x0 + 44} ${b + 24} L ${x0 + w - 44} ${b + 24} L ${x0 + w - 44} ${b + 230} L ${JANW.x} ${b + 282} L ${x0 + 44} ${b + 230} Z" fill="${o.noite ? '#4A1C2A' : '#8E2F45'}" ${stk(6)}/><path d="M ${x0 + 44} ${b + 212} L ${JANW.x} ${b + 264} L ${x0 + w - 44} ${b + 212}" fill="none" stroke="${o.noite ? '#8A6A2E' : '#E4B750'}" stroke-width="10"/>` +
    `<rect x="${x0}" y="${b - 6}" width="${w}" height="36" rx="10" fill="${shade(pal.base, 0.82)}" ${stk(6)}/>`;
}

// ---------------------------------------------------------------------- 4. objetos
// pergaminho: aberto (0 fechado/enrolado a 1 aberto), com linhas de escrita e, se selo, a marca de cera embaixo
function pergaminho(x, y, s, o = {}) {
  const a = o.aberto ?? 1, w = 120 + 200 * a, h = o.h || 300, rot = o.rot || 0;
  let g = '';
  if (a > 0.05) {
    g += `<rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${h}" fill="#EBDCB8" ${stk(5)}/>`;
    const nl = Math.floor((h - 70) / 26);
    for (let i = 0; i < nl; i++) { const lw = (w - 60) * (i === nl - 1 ? 0.5 : 0.8 + 0.2 * Math.sin(i * 3.1)); if (lw > 10 && (o.escrito ?? 1) > i / nl) g += `<path d="M ${f1(-w / 2 + 30)} ${f1(-h / 2 + 40 + i * 26)} l ${f1(lw)} 0" stroke="#6A5A44" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 7 22 6 9 6" opacity="0.8"/>`; }
    if (o.selo) g += seloCera(0, h / 2 - 34, 0.45, { n: 0 });
  }
  [-1, 1].forEach((sd) => { const cx = sd * (w / 2 + 6); g += `<rect x="${f1(cx - 16)}" y="${f1(-h / 2 - 16)}" width="32" height="${h + 32}" rx="14" fill="#D9C79E" ${stk(5)}/><rect x="${f1(cx - 10)}" y="${f1(-h / 2 - 28)}" width="20" height="14" rx="5" fill="#8A6642" ${stk(4)}/><rect x="${f1(cx - 10)}" y="${f1(h / 2 + 14)}" width="20" height="14" rx="5" fill="#8A6642" ${stk(4)}/>`; });
  return G(x, y, s, g, rot);
}
// anel de selo do rei (sinete), visto de lado
function anelSelo(x, y, s, rot = 0) {
  return G(x, y, s, `<circle cx="0" cy="0" r="30" fill="none" stroke="${OL}" stroke-width="22"/><circle cx="0" cy="0" r="30" fill="none" stroke="url(#jzGold)" stroke-width="12"/><rect x="-26" y="-62" width="52" height="34" rx="8" fill="url(#jzGold)" ${stk(5)}/><circle cx="0" cy="-45" r="9" fill="#BB515E" ${stk(3)}/>`, rot);
}
// marca de cera vermelha com o emblema do rei (um leão estilizado) ou o número do capítulo (n de 1 a 4)
function seloCera(x, y, s, o = {}) {
  let g = `<path d="M -92 6 C -100 -60 -50 -98 6 -96 C 70 -94 104 -50 96 8 C 92 66 46 100 -6 96 C -64 94 -86 56 -92 6 Z" fill="#9E2A2E" ${stk(6)}/>`;
  g += `<circle cx="0" cy="0" r="68" fill="#B8343A" stroke="#7E1E22" stroke-width="5"/><circle cx="0" cy="0" r="56" fill="none" stroke="#7E1E22" stroke-width="3" stroke-dasharray="4 7"/>`;
  g += `<path d="M -40 -70 Q -30 -86 -14 -80" stroke="#E8787A" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.7"/>`;
  const n = o.n || 0;
  if (n) {
    const I = (cx) => `<rect x="${cx - 7}" y="-34" width="14" height="68" rx="3" fill="#6E1A1E"/><rect x="${cx - 13}" y="-38" width="26" height="9" rx="3" fill="#6E1A1E"/><rect x="${cx - 13}" y="29" width="26" height="9" rx="3" fill="#6E1A1E"/>`;
    const V = (cx) => `<path d="M ${cx - 24} -36 L ${cx - 12} -36 L ${cx} 14 L ${cx + 12} -36 L ${cx + 24} -36 L ${cx + 6} 36 L ${cx - 6} 36 Z" fill="#6E1A1E"/>`;
    g += n === 1 ? I(0) : n === 2 ? I(-14) + I(14) : n === 3 ? I(-26) + I(0) + I(26) : I(-22) + V(14);
  } else {
    // leão de perfil, simples
    g += `<path d="M -30 22 C -34 -4 -20 -22 2 -22 C 20 -36 40 -24 36 -6 C 46 4 40 20 28 22 L 24 34 L 14 34 L 14 24 L -12 24 L -14 34 L -24 34 Z" fill="#6E1A1E"/><circle cx="22" cy="-14" r="16" fill="none" stroke="#6E1A1E" stroke-width="6"/><path d="M -30 10 Q -46 0 -40 -16" stroke="#6E1A1E" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }
  return G(x, y, s, g, o.rot || 0);
}
function jarroSvg(x, y, s, rot = 0) {
  return G(x, y, s, `<path d="M -34 0 Q -50 -60 -26 -96 L -18 -120 L 18 -120 L 26 -96 Q 50 -60 34 0 Z" fill="#B8643E" ${stk(5)}/><path d="M -34 0 Q -50 -60 -26 -96 L -18 -120 L 18 -120 L 26 -96 Q 50 -60 34 0 Z" fill="url(#jzShBody)"/><path d="M -40 -60 L 40 -60" stroke="#8A4A2E" stroke-width="5"/><path d="M 26 -100 Q 60 -96 46 -56" fill="none" ${stk(9)}/><path d="M 26 -100 Q 60 -96 46 -56" fill="none" stroke="#B8643E" stroke-width="4"/>`, rot);
}
function paoSvg(x, y, s) {
  return G(x, y, s, `<ellipse cx="0" cy="0" rx="46" ry="22" fill="#D9A55A" ${stk(5)}/><path d="M -26 -10 q 8 -8 16 0 M -4 -12 q 8 -8 16 0 M 18 -10 q 8 -8 16 0" stroke="#A8743A" stroke-width="4" fill="none" stroke-linecap="round"/>`);
}
function tacaSvg(x, y, s) {
  return G(x, y, s, `<path d="M -30 -80 L 30 -80 Q 30 -36 0 -30 Q -30 -36 -30 -80 Z" fill="url(#jzGold)" ${stk(5)}/><rect x="-5" y="-32" width="10" height="26" fill="url(#jzGold)" ${stk(3.5)}/><ellipse cx="0" cy="-4" rx="22" ry="7" fill="url(#jzGold)" ${stk(4)}/><ellipse cx="0" cy="-78" rx="26" ry="6" fill="#7A1E2E"/>`);
}
function bolsaMoedas(x, y, s, t = 0, abre = 0) {
  let g = `<path d="M -50 0 C -70 -50 -44 -90 -18 -96 L 18 -96 C 44 -90 70 -50 50 0 Q 0 16 -50 0 Z" fill="#8A5A33" ${stk(5)}/><path d="M -20 -96 Q 0 -86 20 -96" stroke="#E4B750" stroke-width="7" fill="none"/>`;
  for (let i = 0; i < 4 * abre; i++) g += `<ellipse cx="${-30 + i * 20}" cy="${-104 - Math.abs(Math.sin(t * 6 + i)) * 10}" rx="13" ry="6" fill="url(#jzGold)" ${stk(3)}/>`;
  return G(x, y, s, g);
}

// ---------------------------------------------------------------------- 5. figurante e multidão
// Figurante leve: para multidão de fundo (dezenas ou centenas na tela). Pés em (x, y); ~260 px de altura em s = 1.
// o: bracos (0 a 1, levantados), olhar (-1 a 1), bob, flip, sil (cor de silhueta), boca (0 a 1)
function figP(x, y, s, c, t = 0, o = {}) {
  const b = o.bracos || 0, bob = o.bob || 0, sil = o.sil, lk = (o.olhar || 0) * 6;
  const robe = sil || c.robe, skin = sil || c.skin, hc = sil || c.hair || '#2A1D16', cl = sil || c.cloth || hc;
  let g = '';
  const braco = (sd) => { const ang = sd * (30 + b * 120) * (PI / 180); const hx = sd * 52 + Math.sin(ang) * 70 * sd * 0, ex = sd * 54 + sd * Math.sin((20 + b * 130) * PI / 180) * 70, ey = -178 - Math.cos((20 + b * 130) * PI / 180) * 70; return `<line x1="${sd * 46}" y1="-170" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${sd * 46}" y1="-170" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${shade(robe, 0.85)}" stroke-width="18" stroke-linecap="round"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="13" fill="${skin}" ${stk(4)}/>`; };
  g += `<path d="M -50 -186 Q -50 -200 -30 -200 L 30 -200 Q 50 -200 50 -186 L 64 -12 Q 64 0 52 0 L -52 0 Q -64 0 -64 -12 Z" fill="${robe}" ${stk(5)}/>`;
  if (!sil && c.sash) g += `<rect x="-60" y="-110" width="120" height="16" fill="${c.sash}" ${stk(3)}/>`;
  g += braco(-1) + braco(1);
  const hy = -238;
  if (c.hairType === 'cloth') g += `<path d="M -50 ${hy - 4} C -56 ${hy + 30} -58 ${hy + 50} -52 ${hy + 64} L 52 ${hy + 64} C 58 ${hy + 50} 56 ${hy + 30} 50 ${hy - 4} Z" fill="${cl}" ${stk(4)}/>`;
  if (c.helmet) g += '';
  g += `<circle cx="0" cy="${hy}" r="46" fill="${skin}" ${stk(5)}/>`;
  if (!sil) {
    g += `<circle cx="${f1(-16 + lk)}" cy="${hy - 2}" r="5" fill="${C.d1}"/><circle cx="${f1(16 + lk)}" cy="${hy - 2}" r="5" fill="${C.d1}"/>`;
    if (c.beard) g += `<path d="M -44 ${hy + 4} C -46 ${hy + 46} -20 ${hy + 64} 0 ${hy + 66} C 20 ${hy + 64} 46 ${hy + 46} 44 ${hy + 4} C 30 ${hy + 30} 16 ${hy + 32} 0 ${hy + 32} C -16 ${hy + 32} -30 ${hy + 30} -44 ${hy + 4} Z" fill="${hc}" ${stk(3.5)}/>`;
    if (o.boca > 0.1) g += `<ellipse cx="${f1(lk * 0.4)}" cy="${hy + (c.beard ? 26 : 22)}" rx="9" ry="${f1(4 + 9 * o.boca)}" fill="#4A1A20" ${stk(3)}/>`;
    else if (!c.beard) g += `<path d="M ${-10 + lk * 0.4} ${hy + 20} q 10 5 20 0" stroke="${C.d1}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  if (c.hairType === 'cloth') g += `<path d="M -50 ${hy - 6} C -52 ${hy - 50} -26 ${hy - 56} 0 ${hy - 56} C 26 ${hy - 56} 52 ${hy - 50} 50 ${hy - 6} C 30 ${hy - 22} -30 ${hy - 22} -50 ${hy - 6} Z" fill="${cl}" ${stk(4)}/>` + (sil ? '' : `<path d="M -48 ${hy - 16} C -30 ${hy - 30} 30 ${hy - 30} 48 ${hy - 16}" stroke="${c.band || '#7B7471'}" stroke-width="7" fill="none"/>`);
  else if (c.helmet) g += `<path d="M -52 ${hy - 6} C -54 ${hy - 60} 54 ${hy - 60} 52 ${hy - 6} Z" fill="${sil || '#B88A4A'}" ${stk(4)}/>`;
  else g += `<path d="M -48 ${hy - 4} C -50 ${hy - 50} 50 ${hy - 50} 48 ${hy - 4} C 36 ${hy - 26} -36 ${hy - 26} -48 ${hy - 4} Z" fill="${hc}" ${stk(4)}/>`;
  return `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)})">${g}</g>`;
}
// Multidão em fileiras, do fundo para a frente. o: x0, x1, y0 (fileira do fundo), y1 (da frente), fileiras, n (por
// fileira), s0, s1 (escala no fundo e na frente), c (i) => personagem, seed, bracos (0 a 1 ou função (i, t)),
// pula (amplitude), olhar, sil (cor de silhueta para as fileiras do fundo)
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

// ---------------------------------------------------------------------- 6. selo dos capítulos e memória
// "Primeira cena", "Segunda cena"...: a mão com o anel do rei carimba a cera num pergaminho e, quando o anel
// sobe, aparece o número do capítulo em algarismo romano (n de 1 a 4). O selo é o fio da história: é com ele
// que Jezabel escreve as cartas. t0: início da cena; carimba em t0 + 0,35 s. Som: 'carimbo' em t0 + 0,35.
function selo(t, t0, n) {
  const T = t - t0, desce = E.in(prog(T, 0.1, 0.35)), sobe = E.out(prog(T, 0.75, 1.15)), bate = T > 0.35;
  const esp = bate ? EZ.over(prog(T, 0.35, 0.6)) : 0;
  const [tx, ty] = tremor(t, t0 + 0.35, 10, 0.35);
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#2A1C16"/>`;
  // a mesa e o pergaminho aberto
  s += `<rect x="-500" y="-400" width="2920" height="1900" fill="#5A3E2C"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M -500 ${i * 190 - 120} C 400 ${i * 190 - 160} 1400 ${i * 190 - 80} 2420 ${i * 190 - 130}" stroke="#4A3222" stroke-width="6" fill="none" opacity="0.6"/>`).join('');
  s += `<g transform="rotate(-3 960 540)"><rect x="440" y="120" width="1040" height="840" fill="#EADBB8" ${stk(7)}/>`;
  const r = rng(5);
  for (let i = 0; i < 9; i++) s += `<path d="M ${f1(520 + r() * 40)} ${f1(190 + i * 34)} l ${f1(340 + r() * 520)} 0" stroke="#7A6A50" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 8 30 7 12 9" opacity="0.55"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M ${f1(520 + r() * 40)} ${f1(760 + i * 34)} l ${f1(240 + r() * 300)} 0" stroke="#7A6A50" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 8 30 7 12 9" opacity="0.55"/>`;
  s += [[440, 120], [1480, 120], [440, 960], [1480, 960]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#8A6642" ${stk(4)}/>`).join('') + `</g>`;
  // a cera: pinga antes, espalha no impacto
  const cs = bate ? lerp(0.62, 1, esp) : 0.5;
  s += `<ellipse cx="972" cy="${560 + 132 * cs}" rx="${f1(200 * cs)}" ry="${f1(30 * cs)}" fill="#000" opacity="0.18"/>` + seloCera(960, 560, 1.9 * cs, { n: bate && sobe > 0.15 ? n : 0, rot: -3 });
  // a mão com o anel: desce, carimba, sobe
  const hy = lerp(-420, 330, desce) - sobe * 820, hx = 960 + sobe * 160;
  if (hy > -700) {
    s += `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(sobe * 14)})">`;
    s += `<path d="M -150 -900 L -120 -40 L 120 -40 L 150 -900 Z" fill="${PAI.robe}" ${stk(7)}/><path d="M -126 -110 L 126 -110" stroke="#E4B750" stroke-width="16"/>`;
    s += `<path d="M -110 -50 C -130 60 -96 150 0 152 C 96 150 130 60 110 -50 Z" fill="${PAI.skin}" ${stk(7)}/>`;
    s += [-60, -20, 20, 60].map((x) => `<path d="M ${x} 120 q 0 30 ${x > 0 ? 6 : -6} 50" stroke="${OL}" stroke-width="5" fill="none" opacity="0.4"/>`).join('');
    s += `<rect x="-62" y="140" width="124" height="70" rx="18" fill="url(#jzGold)" ${stk(6)}/><circle cx="0" cy="175" r="18" fill="#BB515E" ${stk(4)}/>`;
    s += `</g>`;
  }
  // o número aparece com um brilho
  if (bate && sobe > 0.15) { const k = 1 - prog(T, 0.8, 1.4); s += `<circle cx="960" cy="560" r="${f1(220 + 120 * (1 - k))}" fill="url(#jzGlowW)" opacity="${r3(0.5 * k)}"/>`; }
  const z = 1.0 + 0.05 * prog(T, 0, 1.6);
  return out(cam(s, 960, 560, z, tx, ty), { vig: 1.3 });
}

// Película da memória: sépia, grão, riscos, luz tremendo, moldura escura e um clarão no começo.
// inner: o svg da cena (coordenadas do quadro); t0: início da memória. Devolve { svg, html }.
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
// todas as cenas (dark), aplicados pelo montar.cjs a todos os blocos. Antes, legenda escura sobre parreira e céu claro
// e legenda clara sobre fundo claro ficavam difíceis de ler.
// Cartão de capítulo das cinco frases: fundo escuro e quente, o número ("1ª frase") num selo dourado que entra com
// um estalo e a frase entre aspas, escrita como quem pensa (Gasoek One, branca). t0: início da cena; o selo bate em
// t0 + 0,3 s (som 'tambor' ou 'carimbo' em t0 + 0,3); a frase aparece palavra por palavra até t0 + 1,4 s.
// n: 1 a 5; frase: texto curto (até ~32 letras por linha; use '|' para quebrar). ultima: true marca "5ª e última".
function capitulo(t, t0, n, frase, o = {}) {
  const T = t - t0, bate = EZ.over(prog(T, 0.15, 0.45)), [tx, ty] = tremor(t, t0 + 0.3, 8, 0.3);
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/>` +
    `<circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.22 + 0.06 * Math.sin(t * 2))}"/>`;
  const r = rng(11 + n);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 12 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.12 + 0.25 * k)}"/>`; }
  const sc = lerp(1.6, 1, bate), op = clamp(prog(T, 0.1, 0.3));
  const rot = o.ultima ? '5ª E ÚLTIMA' : `${n}ª FRASE`;
  s += `<g transform="translate(960 300) scale(${r3(sc)})" opacity="${r3(op)}"><circle r="118" fill="url(#jzGold)" ${stk(8)}/><circle r="96" fill="none" stroke="#8A5A1A" stroke-width="5" stroke-dasharray="6 9"/>` +
    `<text x="0" y="34" text-anchor="middle" font-family="Gasoek One" font-size="${n ? 108 : 80}" fill="#3A2410">${n}ª</text></g>`;
  s += `<text x="960" y="480" text-anchor="middle" font-family="Gasoek One" font-size="46" letter-spacing="6" fill="#E4B750" opacity="${r3(op)}">${rot}</text>`;
  const linhas = frase.split('|').map((x) => x.trim()), palavras = linhas.map((l) => l.split(' '));
  const total = palavras.flat().length; let k = 0;
  linhas.forEach((l, li) => {
    const y = 620 + li * 104, ws = palavras[li];
    let txt = '';
    ws.forEach((w, wi) => { const a = clamp(prog(T, 0.45 + (k / total) * 0.9, 0.6 + (k / total) * 0.9)); k++; txt += `<tspan opacity="${r3(a)}">${(li === 0 && wi === 0 ? '“' : '') + w + (li === linhas.length - 1 && wi === ws.length - 1 ? '”' : '')} </tspan>`; });
    s += `<text x="960" y="${y}" text-anchor="middle" font-family="Gasoek One" font-size="84" fill="#FFF6E8" stroke="#1E1418" stroke-width="10" paint-order="stroke">${txt}</text>`;
  });
  const z = 1 + 0.04 * prog(T, 0, 3);
  return out(cam(s, 960, 540, z, tx, ty), { vig: 1.3 });
}

const PE_LEGENDA = `<defs><linearGradient id="jzPeLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.55" stop-color="#000" stop-opacity="0.32"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient></defs><rect x="0" y="790" width="${W}" height="${H - 790}" fill="url(#jzPeLeg)"/>`;
function comLegenda(cenas) {
  // a tela final (end) não tem legenda nem a sombra dela
  return cenas.map((c) => (c.end ? c : { ...c, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: r.html || '' }; } }));
}

// Cartão de espera (para bloco ainda sem cenas): fundo escuro com o número do bloco.
function aguarda(t, k) {
  return out(`<rect width="${W}" height="${H}" fill="#2A1C16"/>` + seloCera(960, 480, 1.4, { n: Math.min(4, k) }) + `<text x="960" y="760" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#EADBB8">bloco ${k}</text>`);
}

// Sons disponíveis para a lista som de cada bloco ([instante, 'nome', volume 0 a 1]). Os que estão em
// assets/sons/ já existem; os outros são gerados para este episódio (efeitos.tsv do episódio).
const SONS = ['abertura', 'agarra', 'baque', 'biga', 'bufo_a', 'chicote_a', 'corvos', 'grilos', 'lambida', 'pano', 'passos_b', 'passos_terra', 'pergaminho', 'pincel', 'potinho_a',
  'relincho', 'riser', 'rosnado', 'slam', 'sugada', 'tambor', 'tinido_a', 'tocha', 'trompa_a', 'trovao', 'vento_a', 'whoosh2',
  'carimbo', 'fogo_cai', 'fogo', 'multidao', 'clamor', 'pedras', 'flecha', 'arco', 'porta', 'corrida', 'moedas', 'gole', 'comer', 'taca', 'oleo', 'folhas', 'brisa', 'passaros',
  'coracao', 'brasas', 'agua', 'espada', 'escrita', 'pena', 'sino_grave', 'vidro', 'ceu_abre'];

// ---------------------------------------------------------------------- 7. peças de Lucas 15
// Copiadas do episódio lucas-15-perdidos (traço do lib.js: ink, C, opg, flame, sheep). O brilho virou brilhoEstrela,
// para não confundir com os brilhos locais dos blocos.
// Notas de música saindo da casa (a festa): sobem e somem.
function notas(x, y, t, op = 1, n = 5) {
  if (op <= 0) return '';
  let g = '';
  for (let i = 0; i < n; i++) {
    const p = (t * 0.35 + i / n) % 1, nx = x + Math.sin(p * 6 + i * 2) * 50 + (i - n / 2) * 34, ny = y - p * 330;
    const a = Math.sin(p * Math.PI) * op;
    if (a <= 0.02) continue;
    g += `<g opacity="${f1(a * 100) / 100}" transform="translate(${f1(nx)} ${f1(ny)}) scale(${1 + (i % 2) * 0.25})"><ellipse cx="0" cy="0" rx="14" ry="10" fill="${C.a300}" ${ink(3)} transform="rotate(-20)"/><line x1="12" y1="-4" x2="12" y2="-48" stroke="${C.a300}" stroke-width="6" stroke-linecap="round"/><path d="M 12 -48 q 20 6 18 24" stroke="${C.a300}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  }
  return g;
}

// Moeda (o.brilho põe a luz em volta).
function moeda(x, y, s = 1, brilhoOp = 0) {
  let g = '';
  if (brilhoOp > 0) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(80 * s)}" fill="url(#gAmber)" opacity="${f1(brilhoOp * 100) / 100}"/>`;
  g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(22 * s)}" fill="${C.a400}" ${ink(4)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(13 * s)}" fill="none" stroke="${C.a600}" stroke-width="${f1(3 * s)}"/>`;
  return g;
}

// Estrela de brilho (achou, anel, roupa nova).
function brilhoEstrela(x, y, s, op) {
  if (op <= 0) return '';
  const p = (dx, dy) => `${f1(x + dx * s)} ${f1(y + dy * s)}`;
  return opg(op, `<path d="M ${p(0, -40)} L ${p(9, -9)} L ${p(40, 0)} L ${p(9, 9)} L ${p(0, 40)} L ${p(-9, 9)} L ${p(-40, 0)} L ${p(-9, -9)} Z" fill="#FFFFFF" ${ink(3)}/>`);
}

// Porco de lado, com o pé em (x, base). Sempre de longe.
function porco(x, base, s, t = 0, look = 1) {
  const b = Math.sin(t * 3 + x * 0.01) * 3;
  return `<g transform="translate(${f1(x)} ${f1(base)}) scale(${f1(look * s * 100) / 100} ${s})">
    ${[-36, -16, 16, 36].map((lx) => `<rect x="${lx - 6}" y="-30" width="12" height="30" rx="5" fill="#D98E99" ${ink(3)}/>`).join('')}
    <ellipse cx="0" cy="-50" rx="62" ry="36" fill="${C.r300}" ${ink(4)}/>
    <circle cx="58" cy="${f1(-52 + b)}" r="26" fill="${C.r300}" ${ink(4)}/>
    <ellipse cx="82" cy="${f1(-46 + b)}" rx="10" ry="12" fill="#D98E99" ${ink(3)}/>
    <path d="M 46 ${f1(-74 + b)} l 8 -18 l 10 16 Z" fill="#D98E99" ${ink(3)}/>
    <path d="M -62 -56 q -16 -6 -10 -20" stroke="${C.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>`;
}

// Moedas voando da bolsa (gastou tudo), a partir de t0.
function moedasVoando(x, y, t, t0, n = 7) {
  let g = '';
  for (let i = 0; i < n; i++) {
    const p = prog(t, t0 + i * 0.12, t0 + i * 0.12 + 0.9);
    if (p <= 0 || p >= 1) continue;
    const dx = (i % 2 ? 1 : -1) * (50 + i * 22);
    g += opg(1 - p * p, moeda(x + dx * p, y - Math.sin(p * Math.PI) * (150 + i * 10) + p * 120, 0.8));
  }
  return g;
}

// Vassoura com o cabo em (x, y), inclinada ang graus.
function vassoura(x, y, ang, s = 1) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${s})"><line x1="0" y1="0" x2="0" y2="200" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="200" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/><path d="M -32 252 L -12 196 L 12 196 L 32 252 Z" fill="${C.a400}" ${ink(4)}/></g>`;
}

// Candeia de barro sobre a mesa (Lucas 15:8). acesa (0..1) põe a chama e a luz.
function candeia(x, y, s, t, acesa) {
  let g = '';
  if (acesa > 0) g += `<circle cx="${f1(x + 40 * s)}" cy="${f1(y - 60 * s)}" r="${f1(420 * s)}" fill="url(#gAmber)" opacity="${f1(acesa * 0.9 * 100) / 100}"/>`;
  g += `<path d="M ${f1(x - 70 * s)} ${f1(y)} C ${f1(x - 74 * s)} ${f1(y - 40 * s)} ${f1(x + 46 * s)} ${f1(y - 44 * s)} ${f1(x + 72 * s)} ${f1(y - 24 * s)} L ${f1(x + 108 * s)} ${f1(y - 30 * s)} C ${f1(x + 116 * s)} ${f1(y - 20 * s)} ${f1(x + 108 * s)} ${f1(y - 8 * s)} ${f1(x + 70 * s)} ${f1(y - 2 * s)} C ${f1(x + 50 * s)} ${f1(y + 16 * s)} ${f1(x - 60 * s)} ${f1(y + 20 * s)} ${f1(x - 70 * s)} ${f1(y)} Z" fill="${C.p400}" ${ink(5)}/>`;
  g += `<ellipse cx="${f1(x - 8 * s)}" cy="${f1(y - 26 * s)}" rx="${f1(20 * s)}" ry="${f1(6 * s)}" fill="${C.p600}" ${ink(3)}/>`;
  if (acesa > 0) {
    const h = (56 + 6 * Math.sin(t * 9) + 4 * Math.sin(t * 17)) * s * acesa, fx = x + 104 * s, fy = y - 30 * s;
    g += flame(fx, fy, 16 * s, h, C.r400) + flame(fx, fy, 11 * s, h * 0.75, C.p300) + flame(fx, fy, 6 * s, h * 0.45, C.a300);
  }
  return g;
}

// Sandálias no chão, junto dos pés (Lucas 15:22).
function sandalias(x, y, s, op) {
  if (op <= 0) return '';
  return opg(op, [-1, 1].map((d) => `<ellipse cx="${f1(x + d * 15 * s)}" cy="${f1(y - 2 * s)}" rx="${f1(18 * s)}" ry="${f1(7 * s)}" fill="${C.wood}" ${ink(3)}/>`).join(''));
}

// Anel no dedo, com brilho.
function anel(x, y, s, op) {
  if (op <= 0) return '';
  return opg(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(9 * s)}" fill="none" stroke="${C.a300}" stroke-width="${f1(5 * s)}"/>`) + brilhoEstrela(x + 18 * s, y - 18 * s, 0.6 * s, op * 0.8);
}

// Celular na mão da pessoa de hoje (a pausa do app e o pedido de compartilhar). Centro em (x, y), s = 1: ~150 × 300.
// tela: svg desenhado dentro da tela (coordenadas de -64 a 64 em x e de -128 a 128 em y), ou nada (tela acesa vazia).
function celular(x, y, s, tela = '', rot = 0) {
  const g = `<rect x="-76" y="-148" width="152" height="296" rx="24" fill="#1E1E24" ${stk(6)}/>` +
    `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#F4F1EA"/>` + `<g>${tela}</g>` +
    `<rect x="-20" y="-140" width="40" height="7" rx="3.5" fill="#3A3A44"/>`;
  return G(x, y, s, g, rot);
}


// ====================================================================== bloco 1
// Bloco 1: o gancho (frases 0 a 5). De LIMITES[0] (0 s) a LIMITES[1] (at(6)).
// Planos: a pessoa de hoje na chuva, de noite, do lado de fora de uma igreja com a porta acesa; o close do rosto
// com o celular ("perdi a salvação"); ela olha para a porta; Jesus contando a história para um grupo misturado
// (de longe, de perfil); as cinco frases como cinco balões de pensamento em volta da cabeça; a última cresce;
// o pai da história de costas, na porta de casa, olhando a estrada, com duas ondas iguais saindo dele.
const BLOCO_1 = (() => {
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);
  const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  function escuro(x, y, r, op = 0.55, cor = '#0B0F22') {
    const id = 'b1e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="0.25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${op}"/></radialGradient><rect x="-1600" y="-1200" width="5200" height="3600" fill="url(#${id})"/>`;
  }
  // chuva fina: riscos inclinados que caem; perto (k = 1) são mais grossos
  function chuva(t, n, seed, k = 1, op = 0.5) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const x0 = r() * 2600 - 340, v = 1500 + r() * 700, y = ((r() * 1500 + t * v) % 1500) - 260, x = x0 - (y + 260) * 0.18, L = (40 + r() * 50) * k;
      s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - L * 0.18)}" y2="${f1(y + L)}" stroke="#BFD3F2" stroke-width="${f1(1.6 * k + r())}" stroke-linecap="round" opacity="${r3(op * (0.4 + r() * 0.6))}"/>`;
    }
    return s;
  }
  // respingos no chão molhado
  function respingos(t, y0, y1, n, seed) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const ph = (t * (1.5 + r()) + r()) % 1, x = r() * 2400 - 240, y = y0 + r() * (y1 - y0), rr = 4 + ph * 26;
      s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rr)}" ry="${f1(rr * 0.28)}" fill="none" stroke="#9FB6DA" stroke-width="2" opacity="${r3(0.5 * (1 - ph))}"/>`;
    }
    return s;
  }
  // lágrima (ou gota de chuva) que escorre do ponto (x, y) do quadro, a cada ~1,4 s
  function gota(x, y, s, t, op = 1, seed = 0) {
    if (op <= 0.01) return '';
    const ph = (t * 0.7 + seed) % 1, yy = y + ph * 70 * s, a = op * (1 - ph * ph);
    return `<path d="M ${f1(x)} ${f1(yy - 14 * s)} q ${f1(-8 * s)} ${f1(14 * s)} 0 ${f1(20 * s)} q ${f1(8 * s)} ${f1(-6 * s)} 0 ${f1(-20 * s)} Z" fill="#9FC2F0" stroke="${OL}" stroke-width="${f1(2.5 * s)}" opacity="${r3(a)}"/>`;
  }
  // A igreja de hoje vista da calçada, de noite: fachada clara, telhado em ponta, cruz, vitrais acesos e a porta
  // dupla entreaberta com a luz quente saindo e deitando na calçada molhada. Porta no centro em (px, 760).
  function igrejaNoite(t, o = {}) {
    const px = o.px ?? 1220, abre = o.abre ?? 0.35;
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#jzSkyNight)"/>`;
    s += stars(t, 40, 5, 300, 0.5);
    // prédios ao fundo
    const r = rng(3);
    for (let i = 0; i < 9; i++) { const x = -500 + i * 340, h = 260 + r() * 260; s += rect(x, 760 - h, 300, h, '#1C1A2C'); for (let k = 0; k < 6; k++) if (r() < 0.45) s += rect(x + 30 + (k % 3) * 86, 760 - h + 40 + Math.floor(k / 3) * 90, 44, 54, '#E9C77A', `opacity="${r3(0.35 + r() * 0.4)}"`); }
    // a igreja
    s += `<path d="M ${px - 420} 760 L ${px - 420} 330 L ${px} 110 L ${px + 420} 330 L ${px + 420} 760 Z" fill="#D9CFC0" ${stk(8)}/>`;
    s += `<path d="M ${px - 450} 342 L ${px} 92 L ${px + 450} 342" fill="none" stroke="#5A3A2E" stroke-width="34" stroke-linejoin="round"/><path d="M ${px - 450} 342 L ${px} 92 L ${px + 450} 342" fill="none" ${stk(6)}/>`;
    s += `<rect x="${px - 12}" y="-30" width="24" height="120" fill="#E8E2D6" ${stk(5)}/><rect x="${px - 44}" y="2" width="88" height="22" fill="#E8E2D6" ${stk(5)}/>`;
    // rosácea e vitrais acesos
    const vit = (x, y, w, h) => `<path d="M ${x - w / 2} ${y + h} L ${x - w / 2} ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y + w / 2} L ${x + w / 2} ${y + h} Z" fill="#F2C46A" ${stk(5)}/><path d="M ${x} ${y} L ${x} ${y + h} M ${x - w / 2} ${y + h * 0.55} L ${x + w / 2} ${y + h * 0.55}" stroke="#8A5A2A" stroke-width="4"/>`;
    s += brilho(px, 260, 140, 0.5) + `<circle cx="${px}" cy="260" r="62" fill="#F2C46A" ${stk(6)}/>` + [0, 1, 2, 3, 4, 5].map((k) => `<line x1="${px}" y1="260" x2="${f1(px + Math.cos(k * PI / 3) * 60)}" y2="${f1(260 + Math.sin(k * PI / 3) * 60)}" stroke="#8A5A2A" stroke-width="4"/>`).join('');
    [-300, 300].forEach((dx) => { s += brilho(px + dx, 470, 120, 0.4) + vit(px + dx, 380, 90, 200); });
    // a porta: batente, folhas que abrem para dentro e a luz quente
    const dw = 230, dh = 330, dt = 760 - dh;
    s += `<rect x="${px - dw / 2 - 26}" y="${dt - 26}" width="${dw + 52}" height="${dh + 26}" fill="#B9A890" ${stk(6)}/>`;
    s += `<rect x="${px - dw / 2}" y="${dt}" width="${dw}" height="${dh}" fill="#FFE4A8"/>` + brilho(px, dt + dh * 0.6, 260, 0.75);
    const fw = (dw / 2) * (1 - 0.82 * abre);
    s += `<rect x="${px - dw / 2}" y="${dt}" width="${f1(fw)}" height="${dh}" fill="#6B3E2A" ${stk(5)}/><rect x="${f1(px + dw / 2 - fw)}" y="${dt}" width="${f1(fw)}" height="${dh}" fill="#6B3E2A" ${stk(5)}/>`;
    s += `<circle cx="${f1(px - dw / 2 + fw - 16)}" cy="${dt + dh * 0.55}" r="7" fill="url(#jzGold)"/><circle cx="${f1(px + dw / 2 - fw + 16)}" cy="${dt + dh * 0.55}" r="7" fill="url(#jzGold)"/>`;
    // escada e calçada molhada (o reflexo da porta)
    s += rect(px - 260, 760, 520, 30, '#A89A86', stk(5)) + rect(-600, 790, 3120, 800, '#2C2E3E');
    s += `<path d="M ${px - 120} 790 L ${px + 120} 790 L ${px + 340} 1200 L ${px - 340} 1200 Z" fill="#FFD27A" opacity="${r3(0.18 + 0.22 * abre)}"/>`;
    s += `<line x1="-600" y1="790" x2="2520" y2="790" ${stk(6)}/>`;
    // poste com a luz fria
    const lx = o.posteX ?? 250;
    s += `<rect x="${lx - 10}" y="300" width="20" height="490" fill="#2A2A36" ${stk(5)}/><path d="M ${lx} 306 Q ${lx + 70} 270 ${lx + 120} 300" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M ${lx + 92} 300 L ${lx + 152} 300 L ${lx + 140} 324 L ${lx + 104} 324 Z" fill="#CFE0F5" ${stk(4)}/>`;
    s += `<path d="M ${lx + 104} 324 L ${lx + 140} 324 L ${lx + 330} 790 L ${lx - 90} 790 Z" fill="#CFE0F5" opacity="0.12"/>` + brilho(lx + 122, 320, 110, 0.35, 'jzGlowW');
    return s;
  }

  // ---------------------------------------------------------------- 0. "Me afastei de Deus."
  // Plano aberto na chuva: a pessoa de hoje parada na calçada, de lado para a igreja, olhando para baixo. A porta
  // acesa fica atrás dela, à direita. A câmera desce e se aproxima devagar.
  const HS = { x: 700, y: 900, s: 0.92 };
  function scChuva(t) {
    let s = igrejaNoite(t, { abre: 0.3 }) + chuva(t, 90, 7, 0.6, 0.35);
    s += `<ellipse cx="${HS.x}" cy="${HS.y + 4}" rx="140" ry="20" fill="#000" opacity="0.35"/>`;
    const L = fig({ ...HS, c: HOJE, t, noShadow: true, bob: Math.sin(t * 2.2) * 2, lean: 3,
      face: { look: [0.3, 0.9], lid: 0.45, curve: -0.5, brow: [[-0.7, 0.5], [-0.7, 0.5]], blink: piscar(t, 0.3) },
      armL: { to: [-60, -150], hand: 'fist', front: true }, armR: { to: [60, -150], hand: 'fist', front: true } });
    s += L.tudo;
    // gotas escorrendo do cabelo molhado
    s += gota(HS.x + 70 * HS.s, HS.y - 440 * HS.s, 1.2, t, 0.8) + gota(HS.x - 80 * HS.s, HS.y - 430 * HS.s, 1.2, t, 0.8, 0.5);
    s += respingos(t, 800, 1080, 22, 4) + chuva(t, 60, 9, 1.2, 0.5) + escuro(HS.x, 520, 1100, 0.5);
    const p = E.inOut(prog(t, 0, at(1)));
    return out(olhar(s, lerp(860, 760, p), lerp(460, 560, p), lerp(1.0, 1.12, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1. "E acho que posso ter perdido a salvação."
  // Close do rosto, de lado, molhado; a luz fria do celular por baixo. Na palavra "salvação" o olhar desce e ele
  // fecha os olhos (a batida do coração).
  function scRosto(t) {
    const tS = wordTime(1, 'salvação'), fecha = E.inOut(prog(t, tS + 0.1, tS + 0.5));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#141526"/>`;
    // fundo: a porta acesa desfocada atrás
    s += `<g filter="url(#jzBlur16)"><rect x="1240" y="80" width="420" height="640" fill="#FFE4A8"/>${brilho(1450, 420, 500, 0.6)}<rect x="1180" y="40" width="40" height="760" fill="#6B3E2A"/></g>`;
    s += chuva(t, 70, 13, 0.7, 0.3);
    const P = { x: 860, y: 1500, s: 2.3 };
    const L = fig({ ...P, c: HOJE, t, noShadow: true, bob: Math.sin(t * 2) * 3, hx: -6, tilt: -4 + 3 * fecha,
      face: { look: [0.35, lerp(0.7, 1, fecha)], lid: lerp(0.35, 0.6, fecha), blink: fecha > 0.6 ? 1 : piscar(t, 1.1), curve: -0.6, brow: [[-0.8, 0.6], [-0.8, 0.6]] },
      armR: { to: [96, -300], hand: 'mitt', front: true, prop: (x, y) => celular(x - 10, y - 60, 0.62, `<rect x="-64" y="-128" width="128" height="256" fill="#DCE8FA"/>`, -18) } });
    s += L.tudo;
    // a luz do celular no rosto
    s += brilho(P.x + 150, P.y - 760, 360, 0.25, 'jzGlowW');
    // a lágrima sai do olho de perto da câmera (olho direito do boneco: x + 37, y - 402, na escala dele)
    s += gota(P.x + (37 - 6) * P.s, P.y + (-398 + 18) * P.s, 2.2, t, 0.3 + 0.6 * fecha);
    s += escuro(900, 400, 1150, 0.55);
    const [tx, ty] = tremor(t, tS + 0.05, 6, 0.3);
    return out(cam(s, 900, 560, 1 + 0.05 * prog(t, at(1), at(2)), tx, ty), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 2a. "Se você já pensou isso,"
  // Plano médio: ele levanta o rosto e olha para a porta acesa, que abre mais um pouco.
  const T2 = wt(2, 'Jesus') - 0.18;
  function scPorta(t) {
    const olha = E.inOut(prog(t, at(2) + 0.2, at(2) + 0.9)), abre = lerp(0.3, 0.55, E.inOut(prog(t, at(2), T2)));
    let s = igrejaNoite(t, { abre, px: 1300, posteX: -100 }) + chuva(t, 80, 21, 0.7, 0.32);
    const P = { x: 620, y: 1010, s: 1.25 };
    s += `<ellipse cx="${P.x}" cy="${P.y + 4}" rx="190" ry="26" fill="#000" opacity="0.35"/>`;
    const L = fig({ ...P, c: HOJE, t, noShadow: true, bob: Math.sin(t * 2.2) * 2,
      face: { look: [lerp(0.2, 1, olha), lerp(0.9, -0.2, olha)], lid: lerp(0.45, 0.1, olha), curve: -0.35, brow: [[-0.5, lerp(0.4, 0.8, olha)], [-0.5, lerp(0.4, 0.8, olha)]], blink: piscar(t, 2.3) },
      armL: { to: [-60, -150], hand: 'fist', front: true }, armR: { to: [lerp(60, 88, olha), lerp(-150, -170, olha)], hand: 'fist', front: true } });
    s += L.tudo + respingos(t, 800, 1080, 18, 8) + chuva(t, 50, 23, 1.2, 0.45) + escuro(1100, 560, 1200, 0.45);
    return out(olhar(s, lerp(860, 980, olha), 560, 1.05), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2b. "Jesus contou uma história pra você."
  // De dia, na encosta: Jesus sentado numa pedra debaixo de uma oliveira, contando, com a mão aberta; em volta,
  // gente simples perto dele e, mais atrás, os religiosos de braços cruzados. Plano aberto, de lado.
  function scJesus(t) {
    const conta = Math.sin(t * 2.6) * 0.5 + 0.5;
    let s = ceu('tarde', t, { solX: 1650, solY: 260 }) + hills(560, 70, 0.003, 5, '#C9B48C') + hills(640, 50, 0.005, 7, '#B89E72');
    s += rect(-600, 680, 3120, 900, '#D2B488') + `<line x1="-600" y1="680" x2="2520" y2="680" stroke="#A88A5E" stroke-width="4"/>`;
    // a oliveira: tronco torto e copa em tufos
    s += `<path d="M 380 900 C 400 780 350 700 410 600 C 430 560 470 560 470 600 C 450 680 500 760 470 900 Z" fill="#7A5A3E" ${stk(6)}/>`;
    [[300, 520, 120], [430, 460, 140], [560, 520, 120], [380, 590, 100], [520, 600, 96]].forEach(([x, y, r], i) => { s += `<circle cx="${x + Math.sin(t * 1.2 + i) * 3}" cy="${y}" r="${r}" fill="${i % 2 ? '#7E8A5A' : '#6E7A4E'}" ${stk(6)}/>`; });
    // os religiosos ao fundo, de braços cruzados, conversando entre si
    [0, 1, 2].forEach((i) => { s += fig({ x: 1560 + i * 140, y: 760, s: 0.46, c: RELIGIOSO(i), t, flip: true, face: { look: [-0.6, 0], curve: -0.4, brow: [[0.5, 0], [0.5, 0]], blink: piscar(t, i + 4) }, armL: { to: [30, -200], front: true }, armR: { to: [-30, -200], front: true } }).tudo; });
    // a pedra e Jesus
    s += `<path d="M 470 900 C 470 820 520 790 640 790 C 760 790 800 830 800 900 Z" fill="#9A8C78" ${stk(6)}/>`;
    const J = fig({ x: 640, y: 900, s: 0.82, c: JESUS, t, noShadow: true, hy: 6,
      face: { look: [0.8, 0.1], open: 0.25 * conta, curve: 0.25, blink: piscar(t, 0.4) },
      armR: { to: [lerp(150, 190, conta), lerp(-260, -300, conta)], hand: 'open' }, armL: { to: [-60, -170], hand: 'mitt' } });
    s += J.tudo;
    // quem escuta, sentado e de pé, olhando para ele
    const L = [[1080, 850, 0.56, PECADOR(3)], [1260, 860, 0.56, SERVO(2)], [960, 940, 0.68, PECADOR(0)], [1150, 960, 0.72, PECADOR(1)], [1340, 950, 0.68, PECADOR(2)]];
    L.forEach(([x, y, sc, c], i) => { s += fig({ x, y, s: sc, c, t, flip: true, bob: Math.sin(t * 1.5 + i) * 2, face: { look: [-0.8, -0.2], blink: piscar(t, i + 1.3), curve: 0.1 } }).tudo; });
    const p = E.inOut(prog(t, T2, at(3)));
    return out(olhar(s, lerp(900, 820, p), 600, lerp(1.0, 1.08, p)), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 3 e 4. as cinco frases e a última
  // Fundo escuro, a pessoa de hoje no centro, do peito para cima. Na palavra "cinco", os cinco balões de
  // pensamento aparecem um por um em volta da cabeça, cada um com um ícone: o rosto escondido (vergonha), a
  // estrada (longe), a ferramenta (me corrigir), os olhos (os olhares da igreja) e o cadeado (a salvação).
  // Em "sem coragem" os balões pesam e escurecem; na frase 4, os quatro primeiros somem e o último vem para o meio.
  const ICONES = [
    () => `<circle cx="0" cy="0" r="38" fill="#E9C29A" ${stk(5)}/><path d="M -38 -4 C -40 -46 40 -46 38 -4 C 26 -24 -26 -24 -38 -4 Z" fill="#2A1D16" ${stk(4)}/>` +
      [-1, 1].map((sd) => `<ellipse cx="${sd * 20}" cy="2" rx="22" ry="17" fill="#E9C29A" ${stk(4.5)} transform="rotate(${sd * -20} ${sd * 20} 2)"/><path d="M ${sd * 8} -8 l ${sd * 4} 16 M ${sd * 20} -12 l ${sd * 3} 18" stroke="${OL}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`).join('') +
      `<path d="M -12 26 q 12 -6 24 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    () => `<path d="M -10 40 L 10 40 L 4 -40 L -4 -40 Z" fill="#B89E72" ${stk(4)}/><path d="M -60 40 L -14 -40 M 60 40 L 14 -40" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M 0 30 L 0 18 M 0 4 L 0 -6 M 0 -18 L 0 -26" stroke="#FFF6E0" stroke-width="4" stroke-linecap="round"/>`,
    () => `<path d="M -40 34 L 20 -26" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M -40 34 L 20 -26" stroke="#8A6A4A" stroke-width="12" stroke-linecap="round"/><path d="M 4 -30 C 4 -50 30 -56 40 -44 L 26 -32 L 32 -18 L 46 -30 C 56 -18 46 4 26 2 Z" fill="#B8BDC6" ${stk(5)}/>`,
    () => [-24, 24].map((x) => `<ellipse cx="${x}" cy="0" rx="20" ry="13" fill="#FFFFFF" ${stk(4.5)}/><circle cx="${x + 5}" cy="2" r="7" fill="${OL}"/>`).join('') + `<path d="M -46 -22 L -6 -16 M 46 -22 L 6 -16" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`,
    () => `<path d="M -22 -8 L -22 -26 C -22 -52 22 -52 22 -26 L 22 -8" fill="none" stroke="${OL}" stroke-width="16"/><path d="M -22 -8 L -22 -26 C -22 -52 22 -52 22 -26 L 22 -8" fill="none" stroke="#B8BDC6" stroke-width="8"/><rect x="-34" y="-10" width="68" height="54" rx="10" fill="url(#jzGold)" ${stk(5)}/><circle cx="0" cy="12" r="7" fill="${OL}"/><rect x="-3" y="12" width="6" height="16" fill="${OL}"/>`,
  ];
  function balao(x, y, r, k, icone, cauda) {
    if (k <= 0.01) return '';
    const sc = EZ.over(clamp(k));
    let g = `<circle cx="${f1(cauda[0])}" cy="${f1(cauda[1])}" r="10" fill="#FFF6E8" ${stk(4)}/><circle cx="${f1(cauda[0] * 0.55)}" cy="${f1(cauda[1] * 0.55)}" r="16" fill="#FFF6E8" ${stk(4)}/>`;
    g += `<circle r="${r}" fill="#FFF6E8" ${stk(6)}/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${f1(Math.cos(i * PI / 4) * r * 0.86)}" cy="${f1(Math.sin(i * PI / 4) * r * 0.86)}" r="${f1(r * 0.34)}" fill="#FFF6E8"/>`).join('') + `<circle r="${r - 3}" fill="#FFF6E8"/>`;
    g += `<g transform="scale(${r3(r / 70)})">${icone}</g>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(sc)})">${g}</g>`;
  }
  const POS = [[560, 230], [760, 120], [1160, 120], [1360, 230], [960, 70]];
  function scFrases(t) {
    const t0 = wordTime(3, 'cinco'), tC = wordTime(3, 'coragem'), ult = E.inOut(prog(t, at(4) + 0.2, wordTime(4, 'principal')));
    const pesa = E.inOut(prog(t, tC - 0.1, tC + 0.6));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1B1626"/>` + brilho(960, 560, 900, 0.18 + 0.15 * ult);
    const r = rng(31);
    for (let i = 0; i < 40; i++) s += `<circle cx="${f1(r() * 1920)}" cy="${f1(r() * 1080 - t * 6 * r())}" r="${f1(1.5 + r() * 2.5)}" fill="#F6D9A0" opacity="${r3(0.08 + 0.2 * r())}"/>`;
    const P = { x: 960, y: 1290, s: 1.45 };
    const L = fig({ ...P, c: HOJE, t, noShadow: true, bob: Math.sin(t * 2) * 3, hy: 10 * pesa,
      face: { look: [Math.sin(t * 1.3) * 0.5, -0.6 + 0.9 * pesa], lid: 0.3 + 0.3 * pesa, curve: -0.4, brow: [[-0.6, 0.4], [-0.6, 0.4]], blink: piscar(t, 0.9) },
      armL: { to: [-70, -190], front: true }, armR: { to: [70, -190], front: true } });
    s += L.tudo;
    for (let i = 0; i < 5; i++) {
      const ti = t0 + i * 0.22, k = clamp(prog(t, ti, ti + 0.3)) * (i < 4 ? 1 - ult : 1);
      let [x, y] = POS[i];
      y += 40 * pesa + Math.sin(t * 1.6 + i) * 8;
      let rr = 70;
      if (i === 4) { x = lerp(x, 960, ult); y = lerp(y, 230, ult); rr = lerp(70, 140, ult); }
      const icone = ICONES[i](1);
      s += OP(1 - 0.35 * pesa * (i < 4 ? 1 : 1 - ult), balao(x, y, rr, k, icone, [lerp(960 - x, 0, 0.4) * 0.5, 120]));
    }
    s += brilho(960, 230, 260, 0.45 * ult);
    const [tx, ty] = tremor(t, wordTime(4, 'principal'), 7, 0.3);
    return out(cam(s, 960, 540, 1 + 0.04 * prog(t, at(3), at(5)) + 0.06 * ult, tx, ty), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 5. "E a resposta dela tá numa frase que o personagem..."
  // Fim de tarde: o pai da história de costas, em silhueta, na porta de casa, olhando a estrada que some no
  // horizonte. Em "repete duas vezes", saem dele duas ondas iguais; em "palavra por palavra", as duas se
  // sobrepõem certinho. Ninguém revela a frase.
  function scPai(t) {
    const t2 = wordTime(5, 'duas'), tP = wordTime(5, 'palavra');
    let s = ceu('sangue', t, { solX: 1250, solY: 640 });
    s += hills(640, 60, 0.003, 11, '#5A3A3A') + hills(700, 40, 0.006, 13, '#4A2E30');
    // a estrada que sai da porta e some
    s += rect(-600, 720, 3120, 900, '#6A4636') + `<path d="M 1180 720 L 1300 720 L 1700 1480 L 760 1480 Z" fill="#8A6246"/>`;
    // a casa (parede de pedra) à esquerda, com a porta acesa por dentro
    const idc = 'b1c' + (UID++);
    s += `<clipPath id="${idc}"><rect x="-600" y="120" width="1160" height="1000"/></clipPath><g clip-path="url(#${idc})">` + muro(-600, 120, 560, 1120, { base: '#4A3430', line: '#2E201C' }, 7, 90) + `</g><rect x="-600" y="120" width="1160" height="1000" fill="none" ${stk(8)}/>`;
    s += `<rect x="150" y="300" width="340" height="560" fill="#FFD9A0" ${stk(7)}/>` + brilho(320, 620, 460, 0.6);
    // o pai em silhueta, de pé na porta, olhando a estrada (de costas para nós)
    const P = { x: 330, y: 860, s: 1.0 };
    const L = fig({ ...P, c: PAI, t, noShadow: true, bob: Math.sin(t * 1.4) * 2, face: { look: [1, -0.1] }, armL: { to: [-80, -170] }, armR: { to: [96, -240], hand: 'mitt' } });
    s += `<g filter="url(#jzSil)">${L.tudo}</g>`;
    // as duas ondas
    const onda = (k, d) => (k > 0 ? `<circle cx="${f1(P.x + 40)}" cy="${f1(P.y - 400)}" r="${f1(80 + 420 * k)}" fill="none" stroke="#FFE9B8" stroke-width="${f1(10 * (1 - k) + 2)}" opacity="${r3(0.8 * (1 - k))}" transform="translate(${d} 0)"/>` : '');
    const k1 = prog(t, t2 - 0.1, t2 + 1.4), k2 = prog(t, t2 + 0.35, t2 + 1.85), junta = E.inOut(prog(t, tP - 0.2, tP + 0.5));
    s += onda(k1, 0) + onda(k2, lerp(40, 0, junta));
    // e, em "palavra por palavra", duas falas iguais de reticências no ar, uma sobre a outra
    const fala = (x, y, op) => (op > 0.01 ? `<g transform="translate(${f1(x)} ${f1(y)})" opacity="${r3(op)}"><path d="M -120 -60 Q -120 -96 -84 -96 L 84 -96 Q 120 -96 120 -60 L 120 0 Q 120 36 84 36 L -40 36 L -70 70 L -64 36 L -84 36 Q -120 36 -120 0 Z" fill="#FFF6E8" ${stk(6)}/>` +
      [-50, 0, 50].map((dx) => `<circle cx="${dx}" cy="-30" r="12" fill="${OL}"/>`).join('') + `</g>` : '');
    const f1o = clamp(prog(t, t2, t2 + 0.3)), f2o = clamp(prog(t, t2 + 0.35, t2 + 0.65));
    s += fala(lerp(640, 600, junta), lerp(360, 380, junta), f1o * (1 - 0.3 * junta)) + fala(lerp(560, 600, junta), lerp(400, 380, junta), f2o);
    const p = E.inOut(prog(t, at(5), LIMITES[1]));
    return out(olhar(s, lerp(760, 600, p), lerp(520, 560, p), lerp(1.0, 1.12, p)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const T34 = at(4);
  const cenas = [
    { a: LIMITES[0], b: at(1), f: scChuva, ref: null, cut: true, dark: true },
    { a: at(1), b: at(2), f: scRosto, ref: null, cut: true, dark: true },
    { a: at(2), b: T2, f: scPorta, ref: null, cut: true, dark: true },
    { a: T2, b: at(3), f: scJesus, ref: 'Lucas 15:1-3', cut: true },
    { a: at(3), b: at(5), f: scFrases, ref: null, cut: true, dark: true },
    { a: at(5), b: LIMITES[1], f: scPai, ref: 'Lucas 15:11-32', cut: true, dark: true },
  ];
  const som = [
    [0, 'abertura', 0.6], [0, 'chuva', 0.5, at(2) + 1.6], [0.15, 'sino_grave', 0.25],
    [pw(1, 'salvação', -0.02), 'coracao', 0.55],
    [at(2) + 0.1, 'porta', 0.3],
    [T2 - 0.1, 'whoosh2', 0.45], [T2, 'brisa', 0.35, at(3) - T2], [T2 + 0.4, 'passaros', 0.25, at(3) - T2 - 0.4],
    ...[0, 1, 2, 3, 4].map((i) => [pw(3, 'cinco', i * 0.22), 'toque', 0.32]),
    [pw(3, 'coragem', -0.1), 'riser', 0.3],
    [pw(4, 'principal', -0.02), 'tambor', 0.55],
    [at(5), 'vento_a', 0.3, 6.6], [pw(5, 'duas', -0.1), 'ceu_abre', 0.3], [pw(5, 'palavra', 0.0), 'coracao', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 2
// Bloco 2: a 1ª frase, "tenho vergonha de voltar" (frases 6 a 19; de LIMITES[1] a LIMITES[2]).
// A pessoa de hoje na porta da igreja; a história do filho (Lucas 15:11-20): a herança, a região distante, a fome,
// os porcos, o "caiu em si", o discurso ensaiado e a volta: o pai vê de longe, corre, abraça e beija antes de o filho
// falar. Fecha de volta na porta da igreja, com a pessoa de hoje empurrando a porta.
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  // câmera: o ponto (wx, wy) do mundo fica no centro do quadro, com zoom z e tremor sh
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const hx2 = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => { k = clamp(k); const A = hx2(a), B = hx2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const glow = (x, y, r, op, id = 'jzGlow') => OP(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})"/>`);
  const tela = (op, c = '#0E0A16') => (op > 0.004 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${c}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const clarao = (t, t0, d = 0.35, op = 0.9, c = '#FFF8E8') => { const k = op * (1 - prog(t, t0, t0 + d)); return t >= t0 && k > 0.005 ? tela(k, c) : ''; };
  const SIL = (inner) => `<g filter="url(#b2Sil)">${inner}</g>`;
  // escuridão em volta de uma luz (o que está perto dela fica claro)
  function escuro(x, y, r, cor, op, r0 = 0.25) {
    const id = 'b2e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="${r0}" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${r3(op)}"/></radialGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  // céu em degradê vertical calculado no quadro (o dia passando)
  function gradV(stops, y1 = -500, y2 = 1100) {
    const id = 'b2g' + (UID++);
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  const DEFS2 = `<defs>
    <filter id="b2Sil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 1 0"/></filter>
    <linearGradient id="b2Porta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE7B0" stop-opacity="0.9"/><stop offset="1" stop-color="#FFC870" stop-opacity="0"/></linearGradient>
    <linearGradient id="b2Feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A8" stop-opacity="0.7"/><stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/></linearGradient>
    <linearGradient id="b2Seca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C27A"/><stop offset="0.6" stop-color="#F7DDB0"/><stop offset="1" stop-color="#FBEBD0"/></linearGradient>
  </defs>`;
  const O = (svg, o = {}) => out(DEFS2 + svg, o);

  // ================================================================ peças deste bloco
  // A casa do pai, com o pé em (x, base): paredes de pedra clara, teto plano com mureta, porta em arco, janela,
  // escada de dois degraus e uma oliveira ao lado. o: luz (0 a 1, a porta e a janela acesas), noite, porta (0 a 1, aberta)
  function casaPai(x, base, s, t, o = {}) {
    const P = o.noite ? '#8A7868' : '#E2CBA4', Pd = shade(P, 0.82), luz = o.luz || 0;
    let g = '';
    if (luz > 0) g += glow(0, -200, 700, 0.5 * luz);
    // a oliveira atrás, à direita
    g += `<path d="M 330 0 C 320 -80 350 -170 320 -250 C 300 -300 340 -330 360 -360" fill="none" ${stk(26)}/><path d="M 330 0 C 320 -80 350 -170 320 -250 C 300 -300 340 -330 360 -360" fill="none" stroke="#6B5238" stroke-width="16" stroke-linecap="round"/>`;
    [[300, -420, 120], [400, -380, 100], [230, -360, 90], [360, -470, 80]].forEach(([cx, cy, r], i) => { g += `<circle cx="${cx + Math.sin(t * 1.3 + i) * 3}" cy="${cy}" r="${r}" fill="${o.noite ? '#3E4A38' : ['#7E8A5A', '#8E9A66', '#6E7A4E', '#9AA672'][i]}" ${stk(6)}/>`; });
    // corpo da casa
    g += `<rect x="-300" y="-360" width="600" height="360" fill="${P}" ${stk(7)}/>`;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const bx = -290 + c * 100 + (r % 2) * 50, by = -350 + r * 60; if (bx > 270) continue; g += `<rect x="${bx}" y="${by}" width="88" height="50" rx="8" fill="none" stroke="${Pd}" stroke-width="4"/>`; }
    g += `<rect x="-330" y="-400" width="660" height="50" rx="8" fill="${Pd}" ${stk(6)}/><rect x="-310" y="-440" width="80" height="44" fill="${P}" ${stk(5)}/><rect x="230" y="-440" width="80" height="44" fill="${P}" ${stk(5)}/>`;
    // a janela e a porta
    const dentro = luz > 0 ? mix('#2A1C16', '#FFD98A', luz) : (o.noite ? '#1E1612' : '#3A2A22');
    g += `<path d="M 130 -270 L 130 -190 L 230 -190 L 230 -270 A 50 50 0 0 0 130 -270 Z" fill="${dentro}" ${stk(6)}/><path d="M 180 -310 L 180 -190 M 130 -240 L 230 -240" stroke="${OL}" stroke-width="5"/>`;
    g += `<path d="M -150 0 L -150 -200 A 75 75 0 0 1 0 -200 L 0 0 Z" fill="${dentro}" ${stk(7)}/>`;
    const ab = o.porta ?? 0;
    g += `<path d="M -150 0 L -150 -200 A 75 75 0 0 1 ${f1(lerp(0, -120, ab))} ${f1(-200 - 20 * ab)} L ${f1(lerp(0, -120, ab))} ${f1(-6 * ab)} Z" fill="#7A5236" ${stk(6)}/>`;
    g += `<rect x="-200" y="-12" width="250" height="24" rx="6" fill="${Pd}" ${stk(5)}/><rect x="-230" y="10" width="310" height="24" rx="6" fill="${shade(P, 0.74)}" ${stk(5)}/>`;
    // jarros na porta
    g += jarroSvg(80, 0, 0.7) + jarroSvg(140, 0, 0.55);
    return G(x, base, s, g);
  }
  // Chão de terra com relva e pedrinhas, de x0 a x1 a partir de y.
  function chaoTerra(y, cor = '#C9AE82', x0 = -1500, x1 = 3500, seed = 7, o = {}) {
    let s = rect(x0, y, x1 - x0, 1600, cor) + `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" ${stk(6)}/>`;
    const r = rng(seed);
    for (let i = 0; i < (o.n || 30); i++) { const x = x0 + r() * (x1 - x0), yy = y + 30 + r() * 400; s += r() < 0.5 ? `<ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(10 + r() * 16)}" ry="${f1(6 + r() * 6)}" fill="${shade(cor, 0.86)}" stroke="${shade(cor, 0.6)}" stroke-width="3"/>` : (o.seco ? `<path d="M ${f1(x)} ${f1(yy)} l 30 6 l 18 -10 l 26 12" fill="none" stroke="${shade(cor, 0.62)}" stroke-width="4"/>` : `<path d="M ${f1(x)} ${f1(yy)} q 4 -20 0 -32 M ${f1(x + 10)} ${f1(yy)} q 2 -22 8 -36" stroke="#7E8A4A" stroke-width="5" fill="none" stroke-linecap="round"/>`); }
    return s;
  }
  // A igreja de hoje à noite: fachada de alvenaria, telhado de duas águas, cruz, porta dupla de madeira com vidro,
  // dois degraus e um poste de luz na calçada. abre: 0 a 1 (a porta da direita abre e a luz de dentro sai).
  function igreja(t, o = {}) {
    const abre = o.abre || 0, chao = 880;
    let s = gradV([[0, '#0E1024'], [0.6, '#232544'], [1, '#3E3550']]);
    const r = rng(3);
    for (let i = 0; i < 60; i++) { const k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(-400 + r() * 2720)}" cy="${f1(-300 + r() * 700)}" r="${f1(1.2 + r() * 2)}" fill="#F3EEDC" opacity="${r3(0.3 + 0.5 * k)}"/>`; }
    // prédios atrás, apagados
    s += `<path d="M -500 ${chao} L -500 420 L -120 420 L -120 300 L 260 300 L 260 ${chao} Z" fill="#1C1C30" ${stk(5)}/><path d="M 1700 ${chao} L 1700 340 L 2100 340 L 2100 460 L 2500 460 L 2500 ${chao} Z" fill="#1C1C30" ${stk(5)}/>`;
    [[-420, 460], [-300, 560], [-200, 460], [60, 360], [160, 480], [1780, 400], [1900, 520], [2200, 520]].forEach(([x, y], i) => { s += `<rect x="${x}" y="${y}" width="50" height="64" fill="${i % 3 ? '#2A2A40' : '#C9A35A'}" opacity="${i % 3 ? 1 : 0.7}" ${stk(3)}/>`; });
    // a igreja
    const P = '#C9BFB0';
    s += `<path d="M 420 ${chao} L 420 330 L 960 40 L 1500 330 L 1500 ${chao} Z" fill="${P}" ${stk(8)}/><path d="M 380 350 L 960 10 L 1540 350" fill="none" stroke="#6A5A52" stroke-width="30" stroke-linejoin="round"/><path d="M 380 350 L 960 10 L 1540 350" fill="none" ${stk(8)} />`;
    s += `<rect x="940" y="-130" width="40" height="150" fill="#E8E2D6" ${stk(6)}/><rect x="900" y="-90" width="120" height="36" fill="#E8E2D6" ${stk(6)}/>`;
    s += `<circle cx="960" cy="230" r="64" fill="${mix('#3A3450', '#FFD98A', 0.5 + 0.5 * abre)}" ${stk(6)}/><path d="M 960 166 L 960 294 M 896 230 L 1024 230" stroke="${OL}" stroke-width="6"/>`;
    // janelas laterais acesas por dentro (culto lá dentro)
    [560, 1300].forEach((x) => { s += `<path d="M ${x} 700 L ${x} 470 A 60 60 0 0 1 ${x + 120} 470 L ${x + 120} 700 Z" fill="#E9B866" ${stk(6)}/><path d="M ${x + 60} 410 L ${x + 60} 700 M ${x} 560 L ${x + 120} 560" stroke="${OL}" stroke-width="5"/>` + glow(x + 60, 560, 220, 0.35); });
    // a porta dupla; a da direita abre para dentro e solta a luz
    s += `<rect x="760" y="400" width="400" height="${chao - 400}" fill="#1A1210" ${stk(8)}/>`;
    if (abre > 0) s += `<rect x="960" y="404" width="${f1(196 * abre)}" height="${chao - 404}" fill="#FFE3A8"/>` + `<path d="M 960 ${chao} L ${f1(960 + 196 * abre)} ${chao} L ${f1(960 + 700 * abre)} 1480 L 760 1480 Z" fill="url(#b2Feixe)" opacity="${r3(abre)}"/>` + glow(1060, 640, 620, 0.6 * abre);
    s += `<rect x="764" y="404" width="192" height="${chao - 404}" fill="#6E4A30" ${stk(6)}/><rect x="800" y="450" width="120" height="120" rx="8" fill="#F2C878" opacity="0.8" ${stk(4)}/>`;
    const pw = 192 * (1 - abre);
    if (pw > 4) s += `<rect x="964" y="404" width="${f1(pw)}" height="${chao - 404}" fill="#6E4A30" ${stk(6)}/>` + (pw > 60 ? `<rect x="${f1(964 + pw * 0.2)}" y="450" width="${f1(pw * 0.62)}" height="120" rx="8" fill="#F2C878" opacity="0.8" ${stk(4)}/>` : '');
    // a fresta de luz entre as portas
    if (abre < 0.05) s += `<rect x="955" y="410" width="10" height="${chao - 420}" fill="#FFE7B0"/>` + glow(960, 640, 160, 0.5 + 0.1 * Math.sin(t * 3));
    // maçanetas
    s += `<circle cx="935" cy="660" r="11" fill="url(#jzGold)" ${stk(4)}/>` + (pw > 30 ? `<circle cx="${f1(964 + Math.min(pw, 30))}" cy="660" r="11" fill="url(#jzGold)" ${stk(4)}/>` : '');
    // degraus e calçada
    s += `<rect x="700" y="${chao - 10}" width="520" height="34" rx="6" fill="#9A9088" ${stk(6)}/><rect x="660" y="${chao + 20}" width="600" height="34" rx="6" fill="#8A8078" ${stk(6)}/>`;
    s += rect(-600, chao + 50, 3200, 1000, '#3A3640') + `<line x1="-600" y1="${chao + 50}" x2="2600" y2="${chao + 50}" ${stk(6)}/>`;
    // o poste
    s += `<rect x="1720" y="300" width="22" height="${chao + 60 - 300}" fill="#2A2A34" ${stk(5)}/><path d="M 1731 300 Q 1731 240 1660 240" fill="none" ${stk(14)}/><path d="M 1731 300 Q 1731 240 1660 240" fill="none" stroke="#2A2A34" stroke-width="7"/><path d="M 1620 236 L 1700 236 L 1680 262 L 1640 262 Z" fill="#2A2A34" ${stk(4)}/>` + glow(1660, 300, 300, 0.45, 'jzGlowW') + `<path d="M 1640 262 L 1680 262 L 1820 ${chao + 60} L 1500 ${chao + 60} Z" fill="url(#jzBeam)" opacity="0.5"/>`;
    return s;
  }
  // a pessoa de hoje (HOJE), de pé; o: x, y, s, olha, brow, k (0 a 1 = estica a mão para a maçaneta), flip
  function pessoa(t, o) {
    const k = o.k || 0;
    return fig({ x: o.x, y: o.y, s: o.s, c: HOJE, t, flip: o.flip, lean: o.lean || 0, tilt: o.tilt ?? -4, hy: o.hy || 0, walk: o.walk, noShadow: o.noShadow,
      face: { look: o.olha || [0.4, 0.5], brow: o.brow || [[-0.6, 0.4], [-0.6, 0.4]], curve: o.curve ?? -0.35, lid: o.lid ?? 0.25, blink: piscar(t, 4.2), ...(o.face || {}) },
      armR: o.armR || { to: lerp2([96, -150], [190, -240], k), hand: k > 0.5 ? 'open' : 'mitt' }, armL: o.armL || { to: [-100, -150] } });
  }
  // a cerca do chiqueiro (de x0 a x1, base em y)
  function cerca(x0, x1, y, h = 150, cor = '#8A6642') {
    let s = '';
    for (let x = x0; x <= x1; x += 120) s += `<rect x="${x - 12}" y="${y - h}" width="24" height="${h + 20}" rx="5" fill="${cor}" ${stk(5)}/>`;
    s += [0.3, 0.7].map((k) => `<rect x="${x0 - 20}" y="${f1(y - h * (1 - k) - 10)}" width="${x1 - x0 + 40}" height="20" rx="6" fill="${shade(cor, 1.08)}" ${stk(5)}/>`).join('');
    return s;
  }
  // o cocho com as vagens de alfarroba (Lucas 15:16)
  function cocho(x, y, s) {
    let g = `<path d="M -150 -70 L 150 -70 L 126 0 L -126 0 Z" fill="#7A5236" ${stk(6)}/><path d="M -136 -70 L 136 -70" stroke="#5A3A22" stroke-width="10"/>`;
    for (let i = 0; i < 9; i++) g += `<path d="M ${-110 + i * 26} -66 q 14 -30 34 -26" fill="none" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M ${-110 + i * 26} -66 q 14 -30 34 -26" fill="none" stroke="${i % 2 ? '#6B3A22' : '#7E4A2A'}" stroke-width="9" stroke-linecap="round"/>`;
    return G(x, y, s, g);
  }
  // os porcos do chiqueiro, de longe
  const porcada = (t, x0, y0, n, s) => { let g = ''; for (let i = 0; i < n; i++) g += porco(x0 + i * 170 * s + (i % 2) * 40, y0 + (i % 3) * 26 * s, s * (0.9 + 0.1 * (i % 2)), t + i, i % 2 ? -1 : 1); return g; };
  // a pessoa da história (FILHO e as roupas dele)
  const filho = (o) => fig({ c: FILHO, ...o });
  // gota de lágrima ou de suor na bochecha, em coordenadas do quadro
  const gota = (x, y, s, op = 1) => OP(op, `<path d="M ${f1(x)} ${f1(y - 16 * s)} C ${f1(x - 9 * s)} ${f1(y)} ${f1(x - 8 * s)} ${f1(y + 10 * s)} ${f1(x)} ${f1(y + 10 * s)} C ${f1(x + 8 * s)} ${f1(y + 10 * s)} ${f1(x + 9 * s)} ${f1(y)} ${f1(x)} ${f1(y - 16 * s)} Z" fill="#AAD1FF" stroke="${OL}" stroke-width="${f1(3 * s)}"/>`);

  // ================================================================ tempos
  const T = {
    cap: LIMITES[1], ig: at(7), mao: sub(7, 1)[0] - 0.1, rosto: sub(7, 3)[0] - 0.15,
    jes: at(8), her: at(9), herC: sub(9, 1)[0] - 0.15,
    bol: at(10), par: sub(10, 1)[0] - 0.15, gas: sub(10, 2)[0] - 0.12,
    vaz: at(11), fom: sub(11, 1)[0] - 0.15, chi: sub(11, 2)[0] - 0.15, von: sub(11, 3)[0] + 0.5, nin: sub(11, 5)[0] - 0.15,
    cai: at(12), ens: at(13), ens2: sub(13, 2)[0] - 0.15, verg: at(14), ord: at(15),
    ve: at(16), cor: sub(16, 2)[0] - 0.25, abr: sub(16, 3)[0] - 0.2,
    boca: at(17), ant: at(18), volta: at(19), empurra: wt(19, 'Volte') - 0.1, fim: LIMITES[2],
  };

  // ================================================================ 7. a pessoa de hoje na porta da igreja
  // (a) de longe: chega à porta e para
  function scIgreja(t) {
    const t0 = T.ig, anda = E.inOut(prog(t, t0, t0 + 1.2)), x = lerp(560, 840, anda);
    let s = igreja(t);
    s += pessoa(t, { x, y: 905, s: 0.62, walk: anda < 1 ? t * 9 : null, olha: [0.2, -0.3], brow: [[-0.3, 0.2], [-0.3, 0.2]] }).tudo;
    s += escuro(960, 600, 1100, '#06060F', 0.4, 0.4);
    return O(V(s, 960, 560, lerp(1.0, 1.08, prog(t, t0, T.mao))), { vig: 1.3 });
  }
  // (b) a mão na maçaneta, que não gira
  function scMao(t) {
    const t0 = T.mao, k = E.out(prog(t, t0, t0 + 0.7)), hes = Math.sin(prog(t, t0 + 0.9, T.rosto) * PI * 3) * 0.06;
    let s = igreja(t);
    s += pessoa(t, { x: 720, y: 905, s: 0.95, k: clamp(k - hes), olha: [0.7, 0.2], brow: [[-0.6, 0.5], [-0.6, 0.5]], armR: { to: lerp2([96, -150], [228, -260], clamp(k - hes)), hand: 'open' } }).tudo;
    s += escuro(935, 660, 700, '#06060F', 0.45, 0.3);
    return O(V(s, 900, 620, lerp(1.7, 1.9, prog(t, t0, T.rosto))), { vig: 1.4 });
  }
  // (c) o rosto, de perto: olha para baixo, a luz da fresta no rosto
  function scRostoHoje(t) {
    const t0 = T.rosto, baixa = E.inOut(prog(t, wt(7, 'vergonha') - 0.2, wt(7, 'vergonha') + 0.5));
    let s = igreja(t);
    s += pessoa(t, { x: 900, y: 905, s: 1.25, k: 0.9, tilt: lerp(-3, 6, baixa), hy: 8 * baixa, olha: lerp2([0.6, 0], [0.1, 0.95], baixa), brow: [[-0.8, 0.6], [-0.8, 0.6]], curve: -0.5, lid: lerp(0.2, 0.5, baixa), armR: { to: [228, -260], hand: 'open' } }).tudo;
    s += `<rect x="955" y="0" width="14" height="1100" fill="#FFE7B0" opacity="0.25"/>`;
    s += escuro(960, 400, 800, '#06060F', 0.5, 0.25);
    return O(V(s, 900, 420, lerp(2.1, 2.3, prog(t, t0, T.jes))), { vig: 1.5 });
  }

  // ================================================================ 8. Jesus contando
  function scJesus(t) {
    const t0 = T.jes;
    let s = ceu('tarde', t, { solX: 1650, solY: 260 }) + hills(640, 50, 0.003, 41, '#D8BE98', 0, -600, 2520) + chaoTerra(780, '#CDB088', -600, 2520, 41);
    s += `<path d="M -600 640 C 0 600 600 680 1200 640 C 1700 610 2200 660 2520 640 L 2520 790 L -600 790 Z" fill="#C2A47C" opacity="0.6"/>`;
    // quem ouve: os de perto (cobradores e "pecadores") e, de lado, os religiosos
    const ouv = [[360, 0], [560, 1], [210, 2], [1520, 0], [1700, 1]];
    ouv.forEach(([x, i], k) => { const rel = k >= 3; s += fig({ x, y: 900 + (k % 2) * 16, s: 0.62, c: rel ? RELIGIOSO(i) : PECADOR(i), t, flip: !rel, face: { look: [rel ? -0.9 : 0.9, 0], blink: piscar(t, k), brow: rel ? [[0.6, 0], [0.6, 0]] : [[0, 0.3], [0, 0.3]], curve: rel ? -0.3 : 0.2 }, armL: rel ? { to: [-40, -200] } : undefined, armR: rel ? { to: [40, -200] } : undefined }).tudo; });
    const gest = Math.sin(t * 2.6) * 0.5 + 0.5;
    s += fig({ x: 1000, y: 920, s: 0.86, c: JESUS, t, lean: Math.sin(t * 1.3) * 1.5, face: { look: [-0.4, 0], open: bocaDe(t, 8), blink: piscar(t, 1.3), curve: 0.25, brow: [[-0.1, 0.2], [-0.1, 0.2]] },
      armR: { to: [lerp(150, 230, gest), lerp(-230, -300, gest)], hand: 'open' }, armL: { to: [-130, -170], hand: 'open' } }).tudo;
    return O(V(s, 960, 560, lerp(1.0, 1.06, prog(t, t0, T.her))));
  }

  // ================================================================ 9. "Pai, quero a minha parte da herança"
  function quintal(t, o = {}) {
    let s = ceu('dia', t) + hills(640, 60, 0.003, 17, '#C9C7A0', 0, -900, 2820) + chaoTerra(800, '#D9BE90', -900, 2820, 17);
    s += casaPai(1250, 800, 1, t, o);
    s += muro(-900, 650, 540, 800, { base: '#CDB48A', line: '#8A7050' }, 77, 50) + `<path d="M -900 650 L 540 650 L 540 800" fill="none" ${stk(6)}/>`;
    return s;
  }
  // (a) o filho chega no pai
  function scHeranca(t) {
    const t0 = T.her, anda = E.inOut(prog(t, t0, t0 + 1.1)), x = lerp(420, 760, anda);
    let s = quintal(t);
    s += fig({ x: 1060, y: 905, s: 0.8, c: PAI, t, face: { look: [-0.7, 0], blink: piscar(t, 2), curve: 0.3 }, armL: { to: [-110, -150] }, armR: { to: [110, -150] } }).tudo;
    s += filho({ x, y: 910, s: 0.8, t, walk: anda < 1 ? t * 10 : null, face: { look: [0.8, 0], blink: piscar(t, 0.4), open: falar(t, wt(9, 'disse') - 0.05, wt(9, 'disse') + 0.25) }, armR: anda >= 1 ? { to: [150, -200], hand: 'open' } : undefined }).tudo;
    return O(V(s, 900, 560, lerp(1.0, 1.08, prog(t, t0, T.herC))));
  }
  // (b) de perto: a mão aberta; o rosto do pai cai
  function scHerancaC(t) {
    const t0 = T.herC, cai = E.inOut(prog(t, wt(9, 'herança') - 0.1, wt(9, 'herança') + 0.6));
    let s = quintal(t);
    s += fig({ x: 1080, y: 905, s: 1.2, c: PAI, t, tilt: 4 * cai, hy: 6 * cai, face: { look: [-0.6, lerp(0, 0.4, cai)], blink: piscar(t, 2), curve: lerp(0.2, -0.45, cai), brow: [[lerp(0, -0.7, cai), lerp(0, 0.5, cai)], [lerp(0, -0.7, cai), lerp(0, 0.5, cai)]], lid: 0.3 * cai } }).tudo;
    s += filho({ x: 720, y: 910, s: 1.2, t, face: { look: [0.6, -0.2], blink: piscar(t, 0.4), open: falar(t, seg(9), fim(9)), brow: [[0.2, 0], [0.2, 0]], curve: 0.1 }, armR: { to: [210, -240], hand: 'open' } }).tudo;
    return O(V(s, 900, 470, lerp(1.6, 1.75, prog(t, t0, T.bol))), { vig: 1.2 });
  }

  // ================================================================ 10. pegou tudo, foi, gastou tudo
  // (a) a bolsa de moedas passa da mão do pai para a do filho
  function scBolsa(t) {
    const t0 = T.bol, k = E.inOut(prog(t, t0 + 0.2, t0 + 1.1));
    let s = quintal(t);
    const bolsa = (x, y) => bolsaMoedas(x, y + 60, 0.9, t, 0);
    s += fig({ x: 1090, y: 905, s: 1.15, c: PAI, t, face: { look: [-0.7, 0.2], blink: piscar(t, 2), curve: -0.4, brow: [[-0.7, 0.4], [-0.7, 0.4]], lid: 0.3 }, armL: { to: lerp2([-200, -220], [-150, -150], k), hand: 'open', prop: k < 0.55 ? bolsa : null } }).tudo;
    s += filho({ x: 730, y: 910, s: 1.15, t, face: { look: [0.7, 0.3], blink: piscar(t, 0.4), curve: lerp(0.1, 0.6, k), eyes: k > 0.7 ? 'feliz' : undefined }, armR: { to: lerp2([210, -230], [110, -170], k), hand: 'open', prop: k >= 0.55 ? bolsa : null } }).tudo;
    return O(V(s, 900, 560, lerp(1.45, 1.55, prog(t, t0, T.par))));
  }
  // (b) a partida: o filho vai embora pela estrada; o pai fica na porta
  function scPartida(t) {
    const t0 = T.par, u = t - t0;
    let s = ceu('tarde', t, { solX: 300, solY: 300 }) + hills(620, 70, 0.0024, 23, '#D2B488', 0, -900, 2820) + hills(700, 40, 0.004, 29, '#C9A87A', 0, -900, 2820) + chaoTerra(800, '#D9BE90', -900, 2820, 23);
    // a estrada que vai para o horizonte à esquerda
    s += `<path d="M 700 1480 C 600 1100 360 900 120 820 C 0 790 -200 780 -400 776 L -380 770 C -150 772 60 780 160 800 C 420 860 760 1080 1100 1480 Z" fill="#E6D2AC" ${stk(5)}/>`;
    s += casaPai(1520, 820, 0.75, t, { porta: 1 });
    s += fig({ x: 1410, y: 830, s: 0.42, c: PAI, t, face: { look: [-1, 0], curve: -0.4, brow: [[-0.6, 0.4], [-0.6, 0.4]] }, armR: { to: [100, -220], hand: 'open' } }).tudo;
    const p = prog(t, t0, T.gas), x = lerp(780, 260, p), y = lerp(1000, 830, p), sc = lerp(0.62, 0.36, p);
    s += filho({ x, y, s: sc, t, flip: true, walk: t * 9, lean: -4, face: { look: [-1, 0], curve: 0.4 }, armR: { to: [130, -230], hand: 'fist', prop: (hx, hy) => bolsaMoedas(hx, hy + 40, 0.5, t, 0) } }).tudo;
    return O(V(s, 900, 620, lerp(1.0, 1.05, u / 2)));
  }
  // (c) gastou tudo: noite de festa na região distante, moedas voando
  function scGasta(t) {
    const t0 = T.gas, u = t - t0;
    let s = ceu('noite', t, { luaX: 1600, luaY: 120, seed: 5 });
    s += rect(-600, 780, 3200, 900, '#3A2A36') + `<line x1="-600" y1="780" x2="2600" y2="780" ${stk(6)}/>`;
    // lanternas penduradas e a luz quente
    for (let i = 0; i < 9; i++) { const x = -200 + i * 300, y = 220 + Math.sin(i * 1.7) * 30 + Math.sin(t * 2 + i) * 6; s += `<path d="M ${x - 150} ${y - 40} Q ${x} ${y + 30} ${x + 150} ${y - 40}" fill="none" stroke="#2A1C20" stroke-width="4"/>` + glow(x, y, 120, 0.55) + `<circle cx="${x}" cy="${y}" r="18" fill="${['#FFB43C', '#FF7A5A', '#FFE27A'][i % 3]}" ${stk(4)}/>`; }
    // os que dançam em volta, em silhueta
    s += SIL(multidao(t, { x0: -300, x1: 2200, y0: 760, y1: 820, fileiras: 2, n: 10, s0: 0.45, s1: 0.6, c: PECADOR, seed: 51, bracos: (i, tt) => 0.4 + 0.5 * Math.abs(Math.sin(tt * 5 + i)), pula: 18 }));
    // a mesa com taças
    s += `<rect x="1180" y="760" width="520" height="40" rx="10" fill="#6A4A3A" ${stk(6)}/>` + tacaSvg(1260, 760, 1) + tacaSvg(1420, 760, 1) + paoSvg(1580, 750, 1) + jarroSvg(1650, 760, 0.8);
    const dan = Math.sin(t * 7);
    s += filho({ x: 900, y: 905, s: 0.95, t, lean: dan * 4, bob: -Math.abs(dan) * 12, face: { eyes: 'feliz', open: 0.4 + 0.3 * Math.abs(dan), curve: 0.8, mw: 30 },
      armL: { to: [-170 + dan * 30, -380], hand: 'open', prop: (hx, hy) => tacaSvg(hx, hy - 10, 0.8) }, armR: { to: [200, -300 - dan * 40], hand: 'open' } }).tudo;
    s += moedasVoando(1060, 560, t, t0 + 0.1, 9) + moedasVoando(800, 520, t, t0 + 0.5, 7);
    s += escuro(960, 520, 1100, '#0A0612', 0.4, 0.4);
    return O(V(s, 960, 540, lerp(1.05, 1.15, prog(t, t0, T.vaz)), [Math.sin(t * 7) * 3, 0]), { vig: 1.35 });
  }

  // ================================================================ 11. a fome e os porcos
  // (a) a bolsa vazia: sacode e cai uma moeda só
  function scVazia(t) {
    const t0 = T.vaz, sac = Math.sin(t * 22) * prog(t, t0, t0 + 0.3) * (1 - prog(t, t0 + 0.7, t0 + 0.8));
    let s = `<rect x="-600" y="-500" width="3200" height="2100" fill="#2A1E1E"/>` + glow(960, 400, 700, 0.35);
    s += filho({ x: 960, y: 1040, s: 1.5, t, c: FILHO, face: { look: [0, 0.6], wide: 0.4, brow: [[-0.7, 0.6], [-0.7, 0.6]], curve: -0.4, open: 0.2 },
      armR: { to: [190 + sac * 20, -330], hand: 'fist', prop: (hx, hy) => G(hx, hy + 90, 1, bolsaMoedas(0, 0, 1.1, t, 0), sac * 20) } }).tudo;
    const cai = prog(t, t0 + 0.75, t0 + 1.2);
    if (cai > 0 && cai < 1) s += moeda(1060, lerp(640, 1000, cai * cai), 1.2, 0.4);
    return O(V(s, 960, 520, 1.05));
  }
  // (b) a fome grande: chão rachado, sol forte, árvore seca; ele caminha curvado, já em trapos
  function scFome(t) {
    const t0 = T.fom, u = t - t0;
    let s = `<rect x="-600" y="-500" width="3200" height="2100" fill="url(#b2Seca)"/>` + glow(1500, 230, 500, 0.7, 'jzGlowW') + `<circle cx="1500" cy="230" r="80" fill="#FFF6D6"/>`;
    s += hills(660, 40, 0.003, 61, '#E2C08A', 0, -900, 2820) + chaoTerra(780, '#D7B27A', -900, 2820, 61, { seco: true, n: 50 });
    s += `<path d="M 300 780 C 290 700 320 620 300 540 M 300 620 L 220 560 M 310 580 L 390 520 M 300 540 L 260 470" fill="none" ${stk(18)}/><path d="M 300 780 C 290 700 320 620 300 540 M 300 620 L 220 560 M 310 580 L 390 520 M 300 540 L 260 470" fill="none" stroke="#7A5A3A" stroke-width="9" stroke-linecap="round"/>`;
    s += `<g filter="url(#jzBlurH)" opacity="0.25">${rect(-600, 700, 3200, 60, '#FFFFFF')}</g>`;
    const x = lerp(700, 1150, prog(t, t0, T.chi));
    s += fig({ x, y: 910, s: 0.8, c: FILHO_TRAPO, t, walk: t * 6, lean: 8, tilt: 6, face: { look: [0.4, 0.6], lid: 0.45, brow: [[-0.6, 0.4], [-0.6, 0.4]], curve: -0.4, sweat: true }, armL: { to: [-40, -150] }, armR: { to: [40, -150] } }).tudo;
    return O(V(s, 960, 560, lerp(1.0, 1.05, u / 1.3)), { vig: 1.2 });
  }
  // (c) o chiqueiro, de longe: cerca, lama, porcos; ele lá dentro com um cajado
  function scChiqueiro(t) {
    const t0 = T.chi, u = t - t0;
    let s = ceu('dia', t, { nuvens: false }) + OP(0.6, `<rect x="-600" y="-500" width="3200" height="2100" fill="url(#b2Seca)"/>`) + hills(620, 50, 0.003, 63, '#D6B884', 0, -900, 2820) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true });
    s += `<ellipse cx="960" cy="900" rx="900" ry="110" fill="#7A6044" opacity="0.7"/>`;
    s += porcada(t, 300, 900, 4, 1) + porcada(t, 1260, 930, 3, 1);
    s += fig({ x: 1060, y: 880, s: 0.62, c: FILHO_TRAPO, t, tilt: 6, face: { look: [-0.6, 0.6], lid: 0.5, brow: [[-0.5, 0.3], [-0.5, 0.3]], curve: -0.45 }, armR: { to: [120, -200], hand: 'fist', prop: (hx, hy) => `<line x1="${f1(hx + 20)}" y1="${f1(hy - 240)}" x2="${f1(hx - 10)}" y2="${f1(hy + 230)}" ${stk(14)}/><line x1="${f1(hx + 20)}" y1="${f1(hy - 240)}" x2="${f1(hx - 10)}" y2="${f1(hy + 230)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>` } }).tudo;
    s += cerca(-500, 2400, 1010, 170);
    return O(V(s, 960, 600, lerp(1.0, 1.08, prog(t, t0, T.von))));
  }
  // (d) a vontade de comer a comida dos porcos: o cocho, ele olhando
  function scVontade(t) {
    const t0 = T.von;
    let s = ceu('dia', t, { nuvens: false }) + OP(0.6, `<rect x="-600" y="-500" width="3200" height="2100" fill="url(#b2Seca)"/>`) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true });
    s += cocho(1150, 950, 1.3) + porco(1420, 960, 1.1, t, -1) + porco(900, 990, 1, t, 1);
    s += fig({ x: 760, y: 920, s: 1.25, c: FILHO_TRAPO, t, tilt: 8, hy: 8, face: { look: [0.8, 0.8], lid: 0.35, brow: [[-0.8, 0.6], [-0.8, 0.6]], open: 0.15 + 0.1 * Math.sin(t * 3), curve: -0.3, sweat: true }, armL: { to: [-30, -170] }, armR: { to: [60, -170] } }).tudo;
    return O(V(s, 1000, 600, lerp(1.4, 1.55, prog(t, t0, T.nin))), { vig: 1.2 });
  }
  // (e) ninguém dava nada: o dono passa de largo com um cesto de pão
  function scNinguem(t) {
    const t0 = T.nin, x = lerp(1250, 1800, prog(t, t0, T.cai));
    let s = ceu('tarde', t, { sol: false }) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true });
    s += cerca(-500, 2400, 1000, 170);
    s += fig({ x: 700, y: 930, s: 1.0, c: FILHO_TRAPO, t, tilt: 4, face: { look: [0.9, 0], brow: [[-0.8, 0.6], [-0.8, 0.6]], curve: -0.4, lid: 0.3 }, armR: { to: [180, -250], hand: 'open' } }).tudo;
    s += fig({ x, y: 900, s: 0.9, c: SERVO(2), t, flip: true, walk: t * 8, face: { look: [0.8, 0], curve: -0.1 }, armL: { to: [-150, -280], hand: 'open', prop: (hx, hy) => paoSvg(hx, hy - 30, 1) + paoSvg(hx + 30, hy - 50, 0.9) } }).tudo;
    s += escuro(700, 500, 1100, '#2A1410', 0.35, 0.35);
    return O(V(s, 960, 580, lerp(1.1, 1.15, prog(t, t0, T.cai))), { vig: 1.3 });
  }

  // ================================================================ 12. caiu em si
  function scCaiEmSi(t) {
    const t0 = T.cai, tc = wt(12, 'caiu') - 0.05, acorda = E.out(prog(t, tc, tc + 0.35));
    let s = ceu('tarde', t, { solX: 1500, solY: 300 }) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true }) + cerca(-500, 2400, 1000, 170);
    s += glow(1000, 380, 600, 0.35 * acorda, 'jzGlowW');
    s += fig({ x: 960, y: 1000, s: 1.7, c: FILHO_TRAPO, t, tilt: lerp(6, 0, acorda), hy: lerp(8, -4, acorda),
      face: { look: [lerp(0.3, 0, acorda), lerp(0.7, -0.1, acorda)], lid: lerp(0.5, 0, acorda), wide: 0.5 * acorda, brow: [[lerp(-0.7, -0.2, acorda), lerp(0.4, 0.9, acorda)], [lerp(-0.7, -0.2, acorda), lerp(0.4, 0.9, acorda)]], curve: lerp(-0.4, 0, acorda), blink: t < tc ? piscar(t, 3) : 0 } }).tudo;
    return O(V(s, 960, 430, kf(t, [[t0, 1.25], [tc, 1.3], [tc + 0.3, 1.5, E.out], [T.ens, 1.55]])), { vig: 1.3 });
  }

  // ================================================================ 13. ensaia o discurso
  // (a) sentado na cerca, falando sozinho, contando nos dedos
  function scEnsaia(t) {
    const t0 = T.ens, fala = falar(t, sub(13, 1)[0], fim(13));
    let s = ceu('tarde', t, { solX: 300, solY: 330 }) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true });
    s += cerca(-500, 2400, 990, 200);
    s += porcada(t, 1300, 1040, 3, 0.8);
    const g = Math.sin(t * 3.2);
    s += fig({ x: 820, y: 860, s: 1.0, c: FILHO_TRAPO, t, tilt: -3, face: { look: [0.4, -0.2], brow: [[-0.4, 0.5], [-0.4, 0.5]], curve: -0.2, open: fala * 0.8, blink: piscar(t, 1) },
      armR: { to: [130 + g * 20, -260 + g * 20], hand: 'open' }, armL: { to: [-130, -190] } }).tudo;
    return O(V(s, 900, 560, lerp(1.15, 1.25, prog(t, t0, T.ens2))));
  }
  // (b) de perto: "pequei" (mão no peito) e "não sou mais digno" (olha para baixo)
  function scEnsaia2(t) {
    const t0 = T.ens2, peito = E.inOut(prog(t, wt(13, 'pequei') - 0.2, wt(13, 'pequei') + 0.3)), baixa = E.inOut(prog(t, wt(13, 'Não') - 0.2, wt(13, 'Não') + 0.5));
    let s = ceu('tarde', t, { solX: 300, solY: 330 }) + cerca(-500, 2400, 990, 200);
    s += fig({ x: 900, y: 1000, s: 1.7, c: FILHO_TRAPO, t, tilt: 6 * baixa, hy: 6 * baixa, face: { look: [0.2, lerp(0, 0.8, baixa)], brow: [[-0.8, 0.6], [-0.8, 0.6]], curve: -0.4, lid: 0.35 * baixa, open: falar(t, sub(13, 2)[0], fim(13)) * 0.8, blink: piscar(t, 1) },
      armR: { to: lerp2([110, -150], [20, -270], peito), hand: 'open' }, armL: { to: [-110, -150] } }).tudo;
    s += gota(960, 400, 1.2, 0.8 * baixa);
    return O(V(s, 900, 420, lerp(1.55, 1.65, prog(t, t0, T.verg))), { vig: 1.3 });
  }

  // ================================================================ 14. a vergonha toda ali: anda pela estrada, cabeça baixa
  function estradaVolta(t, o = {}) {
    let s = (o.ceu || ceu('tarde', t, { solX: 1500, solY: 380 })) + hills(600, 70, 0.0024, 71, '#D2B488', 0, -900, 2820) + hills(680, 40, 0.004, 73, '#C9A87A', 0, -900, 2820) + chaoTerra(780, '#D9BE90', -900, 2820, 71);
    s += `<path d="M 1100 1480 C 1000 1100 760 900 520 820 C 400 790 200 780 0 776 L 20 770 C 250 772 460 780 560 800 C 820 860 1160 1080 1500 1480 Z" fill="#E6D2AC" ${stk(5)}/>`;
    return s;
  }
  function scVergonha(t) {
    const t0 = T.verg, x = lerp(560, 860, prog(t, t0, T.ord));
    let s = estradaVolta(t);
    s += fig({ x, y: 920, s: 0.95, c: FILHO_TRAPO, t, walk: t * 6, tilt: 8, hy: 10, face: { look: [0.3, 0.9], lid: 0.5, brow: [[-0.8, 0.5], [-0.8, 0.5]], curve: -0.4, open: falar(t, seg(14), fim(14)) * 0.3 }, armL: { to: [-60, -150] }, armR: { to: [60, -150] } }).tudo;
    return O(V(s, 900, 560, lerp(1.2, 1.3, prog(t, t0, T.ord))));
  }

  // ================================================================ 15. "a ordem do que acontece quando ele chega": de longe, a estrada até a casa
  function scOrdem(t) {
    const t0 = T.ord;
    let s = estradaVolta(t, { ceu: ceu('tarde', t, { solX: 300, solY: 380 }) });
    s += casaPai(1450, 790, 0.6, t);
    const x = lerp(120, 200, prog(t, t0, T.ve));
    s += fig({ x, y: 790, s: 0.22, c: FILHO_TRAPO, t, walk: t * 6, tilt: 8, flip: true }).tudo;
    return O(V(s, lerp(700, 960, E.inOut(prog(t, t0, T.ve))), 600, 1.0));
  }

  // ================================================================ 16. o pai vê de longe, corre, abraça e beija
  // (a) o pai na porta, a mão na testa; no "viu", os olhos se abrem
  function scPaiVe(t) {
    const t0 = T.ve, tv = wt(16, 'viu') - 0.05, ve = E.out(prog(t, tv, tv + 0.3)), comp = E.inOut(prog(t, wt(16, 'compaixão') - 0.2, wt(16, 'compaixão') + 0.5));
    let s = quintal(t, { porta: 1 });
    s += fig({ x: 1000, y: 920, s: 1.35, c: PAI, t, tilt: -3, hy: -4 * ve, face: { look: [-0.9, -0.1], wide: 0.6 * ve - 0.3 * comp, brow: [[lerp(-0.1, -0.6, comp), lerp(0.2, 0.8, ve)], [lerp(-0.1, -0.6, comp), lerp(0.2, 0.8, ve)]], curve: lerp(-0.2, 0.3, comp), open: 0.25 * ve * (1 - comp), blink: t < tv ? piscar(t, 2) : 0 },
      armR: { to: lerp2([-40, -430], [110, -160], ve), hand: 'open' }, armL: { to: [-110, -150] } }).tudo;
    s += gota(1040, 430, 1.1, 0.8 * comp);
    return O(V(s, 980, 400, kf(t, [[t0, 1.6], [tv, 1.65], [tv + 0.3, 1.85, E.out], [T.cor, 1.9]])), { vig: 1.2 });
  }
  // (b) a corrida: o pai corre pela estrada, a câmera vai junto; ao fundo o filho chegando
  function scCorre(t) {
    const t0 = T.cor, u = t - t0, ph = t * 15;
    let s = estradaVolta(t, { ceu: ceu('tarde', t, { solX: 300, solY: 380 }) });
    const px = lerp(1250, 700, E.inOut(prog(t, t0, T.abr + 0.2))), fx = 520;
    s += fig({ x: fx, y: 850, s: 0.55, c: FILHO_TRAPO, t, walk: t * 5, tilt: 8, flip: false, face: { look: [0.9, 0], wide: 0.4 * prog(t, t0 + 0.5, t0 + 1), brow: [[-0.6, 0.6], [-0.6, 0.6]] } }).tudo;
    s += rastro(px + 70, 920, t, { n: 7, len: 300, s: 0.6, rate: 2.4, c: '#C2A47C' });
    s += fig({ x: px, y: 900, s: 0.9, c: PAI, t, flip: true, walk: ph, legs: ph, lean: -11, cloakWind: 0.4, tilt: 3, face: { look: [-1, 0], eyes: 'feliz', open: 0.35, curve: 0.6, brow: [[-0.4, 0.8], [-0.4, 0.8]] },
      armL: { to: [-96 + 30 * Math.sin(ph), -210 - 44 * Math.sin(ph)], hand: 'open' }, armR: { to: [96 + 30 * Math.sin(ph), -210 + 44 * Math.sin(ph)], hand: 'open' } }).tudo;
    s += riscos(t, { seed: 6, n: 7, y0: 380, y1: 900, sp: -1400, c: '#FFF4DA', op: 0.25 });
    return O(V(s, lerp(px - 60, 740, prog(t, t0, T.abr)), 600, lerp(1.25, 1.35, prog(t, t0, T.abr)), [Math.sin(ph * 2) * 3, 0]));
  }
  // (c) o abraço e o beijo: o pai chega, os dois se abraçam; a câmera gira devagar e a luz da tarde aquece
  function abraco(t, o = {}) {
    const k = o.k ?? 1, bj = o.beijo || 0, x0 = o.x || 960, y = o.y || 920, sc = o.s || 1.25;
    const fs = { x: x0 - lerp(170, 95, k), y: y + 6, s: sc * 0.96, c: FILHO_TRAPO, t, lean: 6 * k, tilt: lerp(0, 14, k), hx: 12 * k, flip: false,
      face: { look: [0.8, 0.2], blink: o.olhosF ? 1 : piscar(t, 3), brow: [[-0.8, 0.7], [-0.8, 0.7]], curve: o.curveF ?? -0.3, lid: 0.3, open: o.bocaF || 0 },
      armR: { to: lerp2([110, -150], [175, -285], k), hand: 'open' }, armL: { to: lerp2([-110, -150], [-60, -190], k), hand: 'open' } };
    const ps = { x: x0 + lerp(220, 70, k), y, s: sc, c: PAI, t, lean: -6 * k, tilt: lerp(0, -12, k) - 6 * bj, hx: -14 * k - 16 * bj,
      face: { eyes: k > 0.6 ? 'feliz' : undefined, curve: 0.6, brow: [[-0.5, 0.8], [-0.5, 0.8]], open: 0.15 * k },
      armL: { to: lerp2([-110, -150], [-205, -280], k), hand: 'open' }, armR: { to: lerp2([110, -150], [-30, -200], k), hand: 'open' } };
    const F = fig(fs), P = fig(ps);
    const tx = fs.x + 12 * k * fs.s - 40 * fs.s, ty = y - 372 * fs.s;
    return F.sombra + P.sombra + P.tras + F.tras + P.pes + F.pes + P.corpo + P.bracoR + P.cabeca + F.corpo + F.bracoL + F.cabeca + F.bracoR + P.bracoL + gota(tx, ty, 1.2 * sc, o.lagrima || 0);
  }
  function scAbraco(t) {
    const t0 = T.abr, k = EZ.over(prog(t, t0, t0 + 0.5)), bj = E.inOut(prog(t, wt(16, 'beijou') - 0.15, wt(16, 'beijou') + 0.35)) * (1 - E.inOut(prog(t, wt(16, 'beijou') + 0.8, wt(16, 'beijou') + 1.4)));
    let s = estradaVolta(t, { ceu: gradV([[0, '#E79A62'], [0.55, '#F5C98C'], [1, '#FBE7C4']]) });
    s += glow(960, 520, 900, 0.5 + 0.2 * k, 'jzGlowW');
    s += abraco(t, { k, beijo: bj, lagrima: prog(t, t0 + 0.8, t0 + 1.4), olhosF: k > 0.8 });
    s += ciscos(t, 400, 200, 1200, 600, 16, 21);
    return O(V(s, 960, 520, kf(t, [[t0, 1.15], [t0 + 0.4, 1.35, EZ.snap], [T.boca, 1.55]]), tremor(t, t0 + 0.32, 10, 0.3)), { vig: 1.1 });
  }

  // ================================================================ 17. só depois disso o filho abre a boca
  function scBoca(t) {
    const t0 = T.boca, tb = wt(17, 'abre') - 0.1, ab = E.out(prog(t, tb, tb + 0.3));
    let s = gradV([[0, '#E79A62'], [0.55, '#F5C98C'], [1, '#FBE7C4']]) + glow(960, 400, 800, 0.6, 'jzGlowW');
    s += abraco(t, { k: 1, s: 2.1, y: 1240, curveF: -0.1, bocaF: 0.35 * ab * (0.6 + 0.4 * Math.abs(Math.sin(t * 9))), lagrima: 1 });
    return O(V(s, 940, 360, lerp(1.0, 1.06, prog(t, t0, T.ant))), { vig: 1.2 });
  }

  // ================================================================ 18. o abraço veio antes do discurso: de longe, no pôr do sol
  function scAntes(t) {
    const t0 = T.ant;
    let s = gradV([[0, '#C9705A'], [0.5, '#F0B07A'], [1, '#F8DDB0']]) + glow(960, 640, 700, 0.8, 'jzGlowW') + `<circle cx="960" cy="640" r="110" fill="#FFF3D0"/>`;
    s += hills(700, 50, 0.003, 81, '#8A5A4A', 0, -900, 2820) + rect(-900, 780, 3800, 900, '#6A4038') + `<line x1="-900" y1="780" x2="2900" y2="780" ${stk(5)}/>`;
    s += SIL(abraco(t, { k: 1, s: 0.75, y: 800 }));
    return O(V(s, 960, 600, lerp(1.0, 1.12, prog(t, t0, T.volta))), { vig: 1.2 });
  }

  // ================================================================ 19. volte mesmo com vergonha: a pessoa de hoje empurra a porta
  function scVolta(t) {
    const t0 = T.volta, te = T.empurra, abre = E.inOut(prog(t, te, te + 1.1)), entra = E.inOut(prog(t, te + 0.8, T.fim));
    let s = igreja(t, { abre });
    s += pessoa(t, { x: lerp(820, 1010, entra), y: 905 - 12 * entra, s: lerp(0.95, 0.85, entra), k: 1, walk: entra > 0 && entra < 1 ? t * 8 : null,
      olha: [lerp(0.6, 0.9, abre), lerp(0.4, -0.1, abre)], brow: [[lerp(-0.6, -0.2, abre), lerp(0.4, 0.6, abre)], [lerp(-0.6, -0.2, abre), lerp(0.4, 0.6, abre)]], curve: lerp(-0.35, 0.1, abre), lid: lerp(0.3, 0, abre),
      armR: { to: lerp2([200, -250], [250, -230], abre), hand: 'open' } }).tudo;
    s += escuro(1060, 640, 1200, '#06060F', 0.45 * (1 - 0.6 * abre), 0.3);
    return O(V(s, lerp(880, 980, abre), 600, lerp(1.45, 1.25, abre)), { vig: 1.3 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.ig, f: (t) => capitulo(t, at(6), 1, 'Tenho vergonha | de voltar'), ref: null, cut: true, dark: true },
    { a: T.ig, b: T.mao, f: scIgreja, ref: null, cut: true, dark: true },
    { a: T.mao, b: T.rosto, f: scMao, ref: null, cut: true, dark: true },
    { a: T.rosto, b: T.jes, f: scRostoHoje, ref: null, cut: true, dark: true },
    { a: T.jes, b: T.her, f: scJesus, ref: 'Lucas 15:1-3', cut: true },
    { a: T.her, b: T.herC, f: scHeranca, ref: 'Lucas 15:11-12', cut: true },
    { a: T.herC, b: T.bol, f: scHerancaC, ref: null, cut: true },
    { a: T.bol, b: T.par, f: scBolsa, ref: null, cut: true },
    { a: T.par, b: T.gas, f: scPartida, ref: 'Lucas 15:13', cut: true },
    { a: T.gas, b: T.vaz, f: scGasta, ref: null, cut: true, dark: true },
    { a: T.vaz, b: T.fom, f: scVazia, ref: 'Lucas 15:14-16', cut: true, dark: true },
    { a: T.fom, b: T.chi, f: scFome, ref: null, cut: true },
    { a: T.chi, b: T.von, f: scChiqueiro, ref: null, cut: true },
    { a: T.von, b: T.nin, f: scVontade, ref: null, cut: true },
    { a: T.nin, b: T.cai, f: scNinguem, ref: null, cut: true },
    { a: T.cai, b: T.ens, f: scCaiEmSi, ref: 'Lucas 15:17', cut: true },
    { a: T.ens, b: T.ens2, f: scEnsaia, ref: 'Lucas 15:18-19', cut: true },
    { a: T.ens2, b: T.verg, f: scEnsaia2, ref: null, cut: true },
    { a: T.verg, b: T.ord, f: scVergonha, ref: null, cut: true },
    { a: T.ord, b: T.ve, f: scOrdem, ref: null, cut: true },
    { a: T.ve, b: T.cor, f: scPaiVe, ref: 'Lucas 15:20', cut: true },
    { a: T.cor, b: T.abr, f: scCorre, ref: null, cut: true },
    { a: T.abr, b: T.boca, f: scAbraco, ref: null, cut: true },
    { a: T.boca, b: T.ant, f: scBoca, ref: 'Lucas 15:21', cut: true },
    { a: T.ant, b: T.volta, f: scAntes, ref: null, cut: true },
    { a: T.volta, b: T.fim, f: scVolta, ref: null, cut: true, dark: true },
  ];
  const som = [
    [at(6) + 0.3, 'tambor', 0.55],
    [T.ig, 'grilos', 0.3, 7.6], [T.ig + 0.1, 'passos_b', 0.35], [T.mao + 0.6, 'pano', 0.3], [wt(7, 'vergonha') - 0.1, 'coracao', 0.45],
    [T.jes, 'brisa', 0.3, 3.5], [T.jes + 0.2, 'whoosh2', 0.25],
    [T.her, 'passaros', 0.3, 4.5], [T.her + 0.1, 'passos_terra', 0.35], [wt(9, 'herança') - 0.05, 'coracao', 0.35],
    [T.bol + 0.5, 'moedas', 0.55], [T.par, 'passos_terra', 0.35], [T.par, 'vento_a', 0.25, 1.5],
    [T.gas, 'festa', 0.5, 1.6], [T.gas + 0.1, 'moedas', 0.5], [T.gas + 0.5, 'taca', 0.45],
    [T.vaz, 'moedas', 0.35], [T.vaz + 0.8, 'moeda_cai', 0.55], [T.fom, 'vento_a', 0.4, 1.4],
    [T.chi, 'porcos', 0.5, 3.2], [T.chi, 'corvos', 0.3], [T.von + 0.2, 'porcos', 0.35], [T.nin, 'passos_terra', 0.35],
    [wt(12, 'caiu') - 0.05, 'ceu_abre', 0.45], [wt(12, 'caiu'), 'coracao', 0.5],
    [T.ens, 'brisa', 0.25, 4.3], [wt(13, 'pequei') - 0.1, 'pano', 0.3], [T.verg, 'passos_terra', 0.35],
    [T.ord, 'vento_a', 0.3, 2.6], [wt(16, 'viu') - 0.05, 'whoosh2', 0.4], [T.cor, 'corrida', 0.6], [T.cor + 0.6, 'riser', 0.35],
    [T.abr + 0.3, 'pano', 0.55], [T.abr + 0.3, 'coracao', 0.6], [T.abr + 0.4, 'ceu_abre', 0.5],
    [T.ant, 'brisa', 0.3, 2.2], [T.volta, 'grilos', 0.25, 4.8], [T.empurra, 'porta', 0.6], [T.empurra + 0.3, 'ceu_abre', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 3
// Bloco 3: a 2ª frase, "eu fui longe demais" (frases 20 a 31; de LIMITES[2] a LIMITES[3]).
// A pessoa de hoje e a distância; o mapa até a região distante (Lucas 15:13); o pai que vê primeiro e corre
// (Lucas 15:20); a ovelha perdida (Lucas 15:4-6): as noventa e nove no campo, a procura até escurecer, a ovelha nos
// ombros. Fecha com o filho dando o passo de volta e o pai cobrindo o último trecho correndo.
const BLOCO_3 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const hx2 = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => { k = clamp(k); const A = hx2(a), B = hx2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const glow = (x, y, r, op, id = 'jzGlow') => OP(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})"/>`);
  const tela = (op, c = '#0E0A16') => (op > 0.004 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${c}" opacity="${r3(Math.min(1, op))}"/>` : '');
  function escuro(x, y, r, cor, op, r0 = 0.25) {
    const id = 'b3e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="${r0}" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${r3(op)}"/></radialGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  function gradV(stops, y1 = -500, y2 = 1100) {
    const id = 'b3g' + (UID++);
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  // o céu do dia que vai escurecendo: k = 0 tarde, 1 noite
  const ceuHora = (k) => gradV([[0, mix('#EFA765', '#141526', k)], [0.5, mix('#F7D29C', '#2A2238', k)], [1, mix('#FBEBD0', '#5A3440', k)]]);
  const DEFS3 = `<defs>
    <filter id="b3Sil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 1 0"/></filter>
    <linearGradient id="b3Mapa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1E2BE"/><stop offset="1" stop-color="#DCC394"/></linearGradient>
  </defs>`;
  const O = (svg, o = {}) => out(DEFS3 + svg, o);
  const SIL = (inner) => `<g filter="url(#b3Sil)">${inner}</g>`;

  // ================================================================ peças deste bloco
  function chaoTerra(y, cor = '#C9AE82', x0 = -1500, x1 = 3500, seed = 7, o = {}) {
    let s = rect(x0, y, x1 - x0, 1600, cor) + `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" ${stk(6)}/>`;
    const r = rng(seed);
    for (let i = 0; i < (o.n || 30); i++) { const x = x0 + r() * (x1 - x0), yy = y + 30 + r() * 400; s += r() < 0.5 ? `<ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(10 + r() * 16)}" ry="${f1(6 + r() * 6)}" fill="${shade(cor, 0.86)}" stroke="${shade(cor, 0.6)}" stroke-width="3"/>` : `<path d="M ${f1(x)} ${f1(yy)} q 4 -20 0 -32 M ${f1(x + 10)} ${f1(yy)} q 2 -22 8 -36" stroke="${o.relva || '#7E8A4A'}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // a casa do pai (a mesma do bloco 2, mais simples aqui): pé em (x, base)
  function casa(x, base, s, t, o = {}) {
    const P = '#E2CBA4', Pd = shade(P, 0.82), ab = o.porta ?? 0;
    let g = `<path d="M 330 0 C 320 -80 350 -170 320 -250 C 300 -300 340 -330 360 -360" fill="none" ${stk(26)}/><path d="M 330 0 C 320 -80 350 -170 320 -250 C 300 -300 340 -330 360 -360" fill="none" stroke="#6B5238" stroke-width="16" stroke-linecap="round"/>`;
    [[300, -420, 120], [400, -380, 100], [230, -360, 90], [360, -470, 80]].forEach(([cx, cy, r], i) => { g += `<circle cx="${cx + Math.sin(t * 1.3 + i) * 3}" cy="${cy}" r="${r}" fill="${['#7E8A5A', '#8E9A66', '#6E7A4E', '#9AA672'][i]}" ${stk(6)}/>`; });
    g += `<rect x="-300" y="-360" width="600" height="360" fill="${P}" ${stk(7)}/>`;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const bx = -290 + c * 100 + (r % 2) * 50, by = -350 + r * 60; if (bx > 270) continue; g += `<rect x="${bx}" y="${by}" width="88" height="50" rx="8" fill="none" stroke="${Pd}" stroke-width="4"/>`; }
    g += `<rect x="-330" y="-400" width="660" height="50" rx="8" fill="${Pd}" ${stk(6)}/>`;
    g += `<path d="M 130 -270 L 130 -190 L 230 -190 L 230 -270 A 50 50 0 0 0 130 -270 Z" fill="#3A2A22" ${stk(6)}/>`;
    g += `<path d="M -150 0 L -150 -200 A 75 75 0 0 1 0 -200 L 0 0 Z" fill="#2A1C16" ${stk(7)}/><path d="M -150 0 L -150 -200 A 75 75 0 0 1 ${f1(lerp(0, -120, ab))} ${f1(-200 - 20 * ab)} L ${f1(lerp(0, -120, ab))} ${f1(-6 * ab)} Z" fill="#7A5236" ${stk(6)}/>`;
    g += `<rect x="-200" y="-12" width="250" height="24" rx="6" fill="${Pd}" ${stk(5)}/>` + jarroSvg(80, 0, 0.7);
    return G(x, base, s, g);
  }
  // a estrada que sai da porta e some no horizonte (visão do pai, de cima da casa)
  function estrada(t, o = {}) {
    let s = (o.ceu || ceu('tarde', t, { solX: 400, solY: 360 })) + hills(600, 70, 0.0024, 71, '#D2B488', 0, -900, 2820) + hills(680, 40, 0.004, 73, '#C9A87A', 0, -900, 2820) + chaoTerra(780, '#D9BE90', -900, 2820, 71);
    s += `<path d="M 700 1480 C 760 1200 900 980 920 860 C 935 820 950 800 960 782 L 968 782 C 980 800 1000 830 1020 860 C 1080 980 1220 1200 1300 1480 Z" fill="#E6D2AC" ${stk(5)}/>`;
    return s;
  }
  // a pessoa de hoje
  const pessoa = (t, o) => fig({ x: o.x, y: o.y, s: o.s, c: HOJE, t, flip: o.flip, tilt: o.tilt ?? -3, walk: o.walk,
    face: { look: o.olha || [0.3, 0.3], brow: o.brow || [[-0.5, 0.4], [-0.5, 0.4]], curve: o.curve ?? -0.3, lid: o.lid ?? 0.25, blink: piscar(t, 4.2) }, armL: o.armL || { to: [-100, -150] }, armR: o.armR || { to: [100, -150] } });
  // o pastor com a ovelha nos ombros (Lucas 15:5): a ovelha atrás da cabeça, as mãos seguram as patas
  function pastorOvelha(t, o) {
    const sc = o.s, P = fig({ x: o.x, y: o.y, s: sc, c: PASTOR, t, walk: o.walk, lean: o.lean || 0, flip: o.flip,
      face: { eyes: 'feliz', curve: 0.8, open: o.ri || 0.3, mw: 28, brow: [[-0.3, 0.7], [-0.3, 0.7]] },
      armL: { to: [-150, -380], hand: 'open' }, armR: { to: [150, -380], hand: 'open' } });
    const ov = sheep(o.x - (o.flip ? -40 : 40) * sc, o.y - 300 * sc - (o.walk != null ? Math.abs(Math.sin(o.walk)) * 13 * sc : 0), 2.3 * sc, t, o.flip ? -1 : 1);
    return P.sombra + P.tras + P.pes + P.corpo + ov + P.cabeca + P.bracoL + P.bracoR;
  }
  // pasto com pedras e espinheiros
  function pasto(t, o = {}) {
    let s = (o.ceu || ceu('dia', t)) + hills(600, 70, 0.0025, 91, o.noite ? '#3A3A4A' : '#9AA66E', 0, -1200, 3200) + hills(690, 40, 0.004, 93, o.noite ? '#2E2E3E' : '#8A9A5E', 0, -1200, 3200);
    s += chaoTerra(780, o.noite ? '#3A4030' : '#A8B07A', -1200, 3200, 91, { relva: o.noite ? '#2A3020' : '#6E7A3E' });
    return s;
  }
  const pedra = (x, y, s, cor = '#A89C88') => G(x, y, s, `<path d="M -90 0 C -100 -60 -50 -110 10 -100 C 70 -96 104 -50 96 0 Z" fill="${cor}" ${stk(6)}/><path d="M -40 -70 Q -10 -92 30 -84" fill="none" stroke="${shade(cor, 1.2)}" stroke-width="6" stroke-linecap="round"/>`);
  function espinheiro(x, y, s, t, cor = '#6E5A3A') {
    let g = '';
    const r = rng(17);
    for (let i = 0; i < 14; i++) { const a = -PI / 2 + (r() - 0.5) * 2.6, L = 80 + r() * 90, x1 = Math.cos(a) * L, y1 = Math.sin(a) * L; g += `<path d="M 0 0 Q ${f1(x1 * 0.5 + 10)} ${f1(y1 * 0.6)} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M 0 0 Q ${f1(x1 * 0.5 + 10)} ${f1(y1 * 0.6)} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${cor}" stroke-width="5" stroke-linecap="round"/>`; for (let k = 1; k < 4; k++) { const px = x1 * k / 4, py = y1 * k / 4; g += `<path d="M ${f1(px)} ${f1(py)} l ${f1(10 * (k % 2 ? 1 : -1))} -10" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`; } }
    return G(x, y, s, g);
  }

  // ================================================================ tempos
  const T = {
    cap: LIMITES[2], rua: at(21), linha: sub(21, 2)[0] - 0.15, tempo: sub(21, 3)[0] - 0.15, coisa: sub(21, 4)[0] - 0.15,
    mapa: at(22), ve: at(23), olha: at(24), prim: sub(24, 2)[0] - 0.15, cor: at(25), corre: sub(25, 1)[0] + 0.3,
    reb: at(26), perde: sub(26, 2)[0] - 0.15, sai: at(27), proc: at(28), esc: sub(28, 1)[0] - 0.2,
    acha: at(29), ombro: sub(29, 1)[0] + 0.2, casa: sub(29, 2)[0] - 0.1,
    sozinha: at(30), dono: sub(30, 2)[0] - 0.15, passo: at(31), trecho: sub(31, 1)[0] - 0.2, fim: LIMITES[3],
  };

  // ================================================================ 21. a distância
  // (a) a pessoa de hoje no ponto de ônibus à noite, olhando a rua comprida
  function scRua(t) {
    const t0 = T.rua;
    let s = gradV([[0, '#0E1024'], [0.6, '#232544'], [1, '#3E3550']]);
    // a rua em perspectiva, os postes indo embora até o ponto de fuga
    s += rect(-900, 640, 3800, 1000, '#2A2632') + `<path d="M 700 1480 L 940 640 L 980 640 L 1220 1480 Z" fill="#3A3542"/>`;
    for (let i = 0; i < 8; i++) { const k = Math.pow(0.72, i), x = lerp(960, 1700, k), y = lerp(640, 1180, k), h = 520 * k; s += `<rect x="${f1(x - 6 * k)}" y="${f1(y - h)}" width="${f1(12 * k + 2)}" height="${f1(h)}" fill="#2A2A34" ${stk(3)}/>` + glow(x, y - h, 140 * k + 10, 0.5, 'jzGlowW'); }
    for (let i = 0; i < 6; i++) { const k = Math.pow(0.7, i); s += `<rect x="${f1(960 - 6 * k)}" y="${f1(lerp(640, 1400, k) - 30 * k)}" width="${f1(12 * k)}" height="${f1(60 * k)}" fill="#E8E2D6" opacity="0.6"/>`; }
    s += `<line x1="-900" y1="640" x2="2900" y2="640" ${stk(5)}/>`;
    s += pessoa(t, { x: 560, y: 960, s: 1.05, olha: [0.9, -0.2], brow: [[-0.6, 0.4], [-0.6, 0.4]], curve: -0.35, armL: { to: [-60, -150] }, armR: { to: [60, -150] } }).tudo;
    return O(V(s, 960, 600, lerp(1.0, 1.08, prog(t, t0, T.linha))), { vig: 1.3 });
  }
  // (b) "não dá mais pra voltar": a linha da estrada estica até sumir
  function scLinha(t) {
    const t0 = T.linha, k = E.inOut(prog(t, t0, T.tempo));
    let s = gradV([[0, '#1A1830'], [1, '#4A3448']]) + rect(-900, 560, 3800, 1000, '#2A2632') + `<line x1="-900" y1="560" x2="2900" y2="560" ${stk(5)}/>`;
    const x = lerp(1300, 4200, k);
    s += `<path d="M 300 760 L ${f1(x)} 760" stroke="#E8E2D6" stroke-width="14" stroke-dasharray="60 40" stroke-linecap="round"/>`;
    s += pessoa(t, { x: 560, y: 900, s: 0.72, olha: [1, 0], curve: -0.4 }).tudo;
    return O(V(s, lerp(960, 1500, k), 600, lerp(1.0, 0.92, k)), { vig: 1.4 });
  }
  // (c) "faz tempo demais": as folhas do calendário caindo
  function scTempo(t) {
    const t0 = T.tempo, u = t - t0;
    let s = rect(-600, -500, 3200, 2100, '#2E2638') + glow(960, 480, 700, 0.3);
    s += `<rect x="760" y="200" width="400" height="460" rx="20" fill="#E8E2D6" ${stk(8)}/><rect x="760" y="200" width="400" height="110" rx="20" fill="#B8343A" ${stk(8)}/>`;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) s += `<rect x="${800 + i * 70}" y="${350 + j * 70}" width="50" height="50" rx="8" fill="#C9C2B6"/>`;
    for (let i = 0; i < 10; i++) { const p = prog(t, t0 + i * 0.13, t0 + i * 0.13 + 1.2); if (p <= 0 || p >= 1) continue; const x = 960 + Math.sin(i * 2.1 + p * 4) * (100 + p * 300), y = 420 + p * 600, rot = (i % 2 ? 1 : -1) * p * 260; s += G(x, y, 0.7, `<rect x="-200" y="-230" width="400" height="460" rx="20" fill="#F3EEE4" ${stk(8)}/><rect x="-200" y="-230" width="400" height="110" rx="20" fill="#B8343A" ${stk(8)}/>`, rot); }
    s += pessoa(t, { x: 380, y: 1000, s: 1.0, olha: [0.8, -0.4], curve: -0.4 }).tudo;
    return O(V(s, 900, 520, 1.0 + 0.03 * u), { vig: 1.4 });
  }
  // (d) "já fez coisa demais": o rastro de pegadas indo embora no chão escuro
  function scCoisa(t) {
    const t0 = T.coisa, u = t - t0;
    let s = gradV([[0, '#1E1A2A'], [1, '#3A2E3A']]) + rect(-900, 500, 3800, 1200, '#2E2834') + `<line x1="-900" y1="500" x2="2900" y2="500" ${stk(5)}/>`;
    for (let i = 0; i < 24; i++) { const k = i / 24, x = lerp(300, 1700, k) + (i % 2 ? 26 : -26), y = lerp(1000, 560, k), sc = lerp(1, 0.35, k), a = clamp((u * 14 - i) / 2); if (a <= 0) continue; s += OP(a * 0.8, G(x, y, sc, `<ellipse cx="0" cy="0" rx="22" ry="34" fill="#4A4250"/><circle cx="-14" cy="-40" r="7" fill="#4A4250"/><circle cx="0" cy="-46" r="7" fill="#4A4250"/><circle cx="14" cy="-40" r="7" fill="#4A4250"/>`, -20)); }
    s += pessoa(t, { x: 1720, y: 560, s: 0.32, walk: t * 7, flip: false, olha: [1, 0] }).tudo;
    return O(V(s, 960, 640, lerp(1.0, 1.06, prog(t, t0, T.mapa))), { vig: 1.4 });
  }

  // ================================================================ 22. o mapa: da casa à região distante
  function scMapa(t) {
    const t0 = T.mapa, p = E.inOut(prog(t, t0 + 0.4, wt(22, 'distante') + 0.2));
    let s = rect(-600, -500, 3200, 2100, '#5A3E2C');
    s += `<g transform="rotate(-2 960 540)"><rect x="300" y="150" width="1320" height="780" fill="url(#b3Mapa)" ${stk(8)}/>`;
    // morros, rio e as duas marcas: a casa (esquerda) e a região distante (direita)
    s += [[600, 380], [880, 300], [1120, 420], [1380, 330]].map(([x, y]) => `<path d="M ${x - 70} ${y} l 70 -80 l 70 80" fill="none" stroke="#8A6A4A" stroke-width="8" stroke-linejoin="round"/>`).join('');
    s += `<path d="M 700 920 C 760 760 900 700 980 600 C 1060 500 1060 380 1120 160" fill="none" stroke="#6AA0C8" stroke-width="14" stroke-linecap="round"/>`;
    s += G(460, 700, 0.35, `<rect x="-150" y="-180" width="300" height="180" fill="#E2CBA4" ${stk(14)}/><path d="M -60 0 L -60 -90 A 40 40 0 0 1 20 -90 L 20 0 Z" fill="#3A2A22" ${stk(10)}/>`);
    s += G(1480, 560, 0.6, `<circle r="70" fill="#B8343A" opacity="0.25"/><circle r="40" fill="#B8343A" ${stk(8)}/>`);
    // o caminho pontilhado que vai crescendo
    const pts = [[500, 690], [650, 640], [800, 700], [980, 640], [1150, 560], [1300, 600], [1460, 560]];
    let d = '', L = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    let alvo = L * p, acc = 0; d = `M ${pts[0][0]} ${pts[0][1]}`; let fim = pts[0];
    for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] <= alvo) { d += ` L ${pts[i][0]} ${pts[i][1]}`; fim = pts[i]; acc += seg[i - 1]; } else { const k = (alvo - acc) / seg[i - 1]; fim = lerp2(pts[i - 1], pts[i], k); d += ` L ${f1(fim[0])} ${f1(fim[1])}`; break; } }
    s += `<path d="${d}" fill="none" stroke="#3A2410" stroke-width="10" stroke-dasharray="22 18" stroke-linecap="round"/>`;
    s += G(fim[0], fim[1] + 10, 0.32, fig({ x: 0, y: 0, s: 1, c: FILHO, t, walk: p < 1 ? t * 9 : null, noShadow: true }).tudo);
    s += `</g>`;
    return O(V(s, lerp(700, 1150, p), 560, lerp(1.25, 1.35, prog(t, t0, T.ve))));
  }

  // ================================================================ 23-24. o pai vê primeiro
  // (a) de trás do pai, no alto da casa: a estrada e, lá longe, um pontinho
  function scVe(t) {
    const t0 = T.ve, aparece = prog(t, wt(23, 'filho') - 0.3, wt(23, 'filho'));
    let s = estrada(t);
    s += OP(aparece, fig({ x: 960, y: 800, s: 0.08, c: FILHO_TRAPO, t, walk: t * 6, noShadow: true }).tudo);
    // o pai de costas, em silhueta contra o céu, no primeiro plano
    s += SIL(fig({ x: 360, y: 1230, s: 1.15, c: PAI, t, tilt: 4, face: { look: [0.6, 0] }, armR: { to: [-30, -440], hand: 'open' } }).tudo);
    return O(V(s, lerp(780, 900, prog(t, t0, T.olha)), 640, lerp(1.0, 1.12, prog(t, t0, T.olha))), { vig: 1.2 });
  }
  // (b) os olhos do pai: firmes na estrada; no "primeiro", se abrem
  function scOlha(t) {
    const t0 = T.olha, tp = wt(24, 'primeiro') - 0.1, ab = E.out(prog(t, tp, tp + 0.3));
    let s = ceu('tarde', t, { solX: 1500, solY: 300 }) + hills(680, 40, 0.004, 73, '#C9A87A', 0, -900, 2820) + chaoTerra(780, '#D9BE90', -900, 2820, 71);
    s += casa(1500, 900, 0.9, t);
    s += fig({ x: 900, y: 1120, s: 1.9, c: PAI, t, tilt: -2, face: { look: [-0.9, -0.15], wide: 0.6 * ab, lid: 0.3 * (1 - ab), brow: [[lerp(0.1, -0.4, ab), lerp(0, 0.8, ab)], [lerp(0.1, -0.4, ab), lerp(0, 0.8, ab)]], curve: lerp(-0.1, 0.35, ab), blink: t < tp ? piscar(t, 2) : 0 },
      armR: { to: [-20, -440], hand: 'open' } }).tudo;
    return O(V(s, 880, 380, kf(t, [[t0, 1.7], [tp, 1.85], [tp + 0.3, 2.05, E.out], [T.cor, 2.1]])), { vig: 1.2 });
  }

  // ================================================================ 25. não esperou: passa pela porta correndo
  function scPorta(t) {
    const t0 = T.cor, ph = t * 15, x = lerp(1250, 360, E.in(prog(t, t0 + 0.4, T.reb)));
    let s = ceu('tarde', t, { solX: 300, solY: 340 }) + hills(640, 50, 0.003, 17, '#C9C7A0', 0, -900, 2820) + chaoTerra(800, '#D9BE90', -900, 2820, 17);
    s += casa(1450, 820, 1.05, t, { porta: 1 });
    s += rastro(x + 80, 900, t, { n: 7, len: 300, s: 0.6, rate: 2.4, c: '#C2A47C' });
    s += fig({ x, y: 900, s: 0.9, c: PAI, t, flip: true, walk: ph, legs: ph, lean: -11, tilt: 3, face: { look: [-1, 0], eyes: 'feliz', open: 0.3, curve: 0.6, brow: [[-0.4, 0.8], [-0.4, 0.8]] },
      armL: { to: [-96 + 30 * Math.sin(ph), -210 - 44 * Math.sin(ph)], hand: 'open' }, armR: { to: [96 + 30 * Math.sin(ph), -210 + 44 * Math.sin(ph)], hand: 'open' } }).tudo;
    s += riscos(t, { seed: 8, n: 7, y0: 380, y1: 900, sp: -1400, c: '#FFF4DA', op: 0.25 * prog(t, t0 + 0.4, t0 + 0.8) });
    return O(V(s, lerp(1150, 700, prog(t, t0, T.reb)), 600, lerp(1.2, 1.1, prog(t, t0, T.reb)), [Math.sin(ph * 2) * 3 * prog(t, t0 + 0.4, t0 + 0.6), 0]));
  }

  // ================================================================ 26-28. a ovelha perdida
  // (a) o rebanho no pasto; o pastor conta; uma ovelha some atrás do morro
  function scRebanho(t) {
    const t0 = T.reb, tp = T.perde, vai = E.in(prog(t, tp, tp + 1.2));
    let s = pasto(t);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = 160 + c * 120 + (r % 2) * 60, y = 820 + r * 50; s += sheep(x, y, 0.62 + r * 0.06, t + r * 3 + c, (r + c) % 3 ? 1 : -1); }
    s += sheep(lerp(1500, 1900, vai), lerp(830, 770, vai), 0.62, t, 1);
    s += fig({ x: 1320, y: 960, s: 0.85, c: PASTOR, t, flip: true, face: { look: [-0.9, 0.3], curve: 0.3, blink: piscar(t, 1), open: 0 },
      armR: { to: [150, -230], hand: 'point' }, armL: { to: [-120, -150], hand: 'fist', prop: (hx, hy) => `<line x1="${f1(hx)}" y1="${f1(hy - 260)}" x2="${f1(hx)}" y2="${f1(hy + 160)}" ${stk(14)}/><line x1="${f1(hx)}" y1="${f1(hy - 260)}" x2="${f1(hx)}" y2="${f1(hy + 160)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>` } }).tudo;
    return O(V(s, lerp(860, 1100, prog(t, tp, T.sai)), 640, lerp(1.0, 1.08, prog(t, t0, T.sai))));
  }
  // (b) deixa as noventa e nove e vai atrás: sobe o caminho de pedras
  function scSai(t) {
    const t0 = T.sai, p = prog(t, t0, T.proc);
    let s = pasto(t, { ceu: ceu('tarde', t, { solX: 1600, solY: 320 }) });
    s += `<path d="M -1200 1480 L -1200 760 C 0 720 600 560 1400 420 C 1800 360 2400 300 3200 280 L 3200 1480 Z" fill="#B8A07E" ${stk(6)}/>`;
    s += pedra(500, 900, 1.2) + pedra(1400, 640, 0.9) + pedra(2000, 520, 0.8) + espinheiro(1100, 700, 0.8, t);
    for (let c = 0; c < 6; c++) s += sheep(-900 + c * 110, 900 + (c % 2) * 30, 0.6, t + c, 1);
    const x = lerp(200, 1250, p), y = lerp(990, 760, p);
    s += fig({ x, y, s: 0.8, c: PASTOR, t, walk: t * 8, lean: 6, flip: false, face: { look: [0.9, -0.2], brow: [[0.3, 0.3], [0.3, 0.3]], curve: 0.1, blink: piscar(t, 1) },
      armL: { to: [-130, -230], hand: 'fist', prop: (hx, hy) => `<line x1="${f1(hx + 20)}" y1="${f1(hy - 250)}" x2="${f1(hx - 10)}" y2="${f1(hy + 170)}" ${stk(14)}/><line x1="${f1(hx + 20)}" y1="${f1(hy - 250)}" x2="${f1(hx - 10)}" y2="${f1(hy + 170)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>` } }).tudo;
    return O(V(s, lerp(700, 1150, p), lerp(640, 560, p), 1.05));
  }
  // (c) "até encontrar. Não é até cansar. Não é até escurecer.": procura entre as pedras, o céu vai escurecendo
  function scProcura(t) {
    const t0 = T.proc, k = E.inOut(prog(t, t0, T.acha)), noite = E.inOut(prog(t, T.esc - 0.3, T.acha));
    let s = ceuHora(noite) + hills(640, 60, 0.003, 97, mix('#B8A07E', '#3A3448', noite), 0, -1200, 3200) + chaoTerra(800, mix('#B8A07E', '#3E3A44', noite), -1200, 3200, 97);
    if (noite > 0.4) { const r = rng(5); for (let i = 0; i < 50; i++) s += `<circle cx="${f1(-400 + r() * 2720)}" cy="${f1(-300 + r() * 800)}" r="${f1(1.2 + r() * 2)}" fill="#F3EEDC" opacity="${r3((noite - 0.4) * 1.4 * (0.4 + 0.6 * r()))}"/>`; }
    s += pedra(300, 900, 1.6, mix('#A89C88', '#4A4656', noite)) + pedra(1650, 880, 1.4, mix('#A89C88', '#4A4656', noite)) + espinheiro(1300, 860, 1, t, mix('#6E5A3A', '#2A2430', noite));
    const ph = t * 7, x = lerp(500, 1150, k), olha = Math.sin(t * 2.2);
    s += fig({ x, y: 960, s: 0.95, c: { ...PASTOR, robe: mix(PASTOR.robe, '#4A4452', noite * 0.6) }, t, walk: ph, lean: 4, tilt: 4 * olha, face: { look: [olha, 0.3], brow: [[-0.3, 0.5], [-0.3, 0.5]], curve: -0.1, sweat: noite > 0.2, blink: piscar(t, 1) },
      armL: { to: [-130, -230], hand: 'fist', prop: (hx, hy) => `<line x1="${f1(hx + 20)}" y1="${f1(hy - 250)}" x2="${f1(hx - 10)}" y2="${f1(hy + 170)}" ${stk(14)}/><line x1="${f1(hx + 20)}" y1="${f1(hy - 250)}" x2="${f1(hx - 10)}" y2="${f1(hy + 170)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>` }, armR: { to: [170, -330 + 30 * olha], hand: 'open' } }).tudo;
    s += tela(0.25 * noite, '#0E0A1E');
    return O(V(s, lerp(800, 1100, k), 600, lerp(1.1, 1.2, k)), { vig: 1.2 + 0.3 * noite });
  }

  // ================================================================ 29. encontra, não briga, põe nos ombros, leva pra casa
  function scAcha(t) {
    const t0 = T.acha, ta = wt(29, 'encontra') - 0.1, ach = E.out(prog(t, ta, ta + 0.4)), ombro = E.inOut(prog(t, T.ombro - 0.2, T.ombro + 0.5));
    let s = ceuHora(1) + hills(640, 60, 0.003, 97, '#3A3448', 0, -1200, 3200) + chaoTerra(800, '#3E3A44', -1200, 3200, 97);
    s += glow(1100, 500, 600, 0.35, 'jzGlowW') + `<circle cx="1500" cy="160" r="54" fill="#F3EBD2"/>`;
    s += espinheiro(1200, 900, 1.2, t, '#2A2430');
    if (ombro < 0.5) {
      s += sheep(1200, 900 - 120 * ombro, 1.1, t, -1);
      s += fig({ x: 860, y: 960, s: 1.05, c: PASTOR, t, lean: 6 * ombro, face: { look: [0.9, 0.3], eyes: ach > 0.5 ? 'feliz' : undefined, wide: 0.4 * (1 - ach), curve: lerp(0, 0.8, ach), open: 0.3 * ach, brow: [[-0.3, 0.7], [-0.3, 0.7]] },
        armR: { to: lerp2([140, -200], [300, -160], ach), hand: 'open' }, armL: { to: [-120, -160] } }).tudo;
    } else s += pastorOvelha(t, { x: lerp(980, 1010, ombro), y: 960, s: 1.05, ri: 0.4 });
    return O(V(s, 1030, 560, lerp(1.25, 1.35, prog(t, t0, T.casa))), { vig: 1.3 });
  }
  // (b) volta pra casa de noite, alegre, a ovelha nos ombros; a casa e o rebanho com luz ao fundo
  function scLeva(t) {
    const t0 = T.casa, p = prog(t, t0, T.sozinha);
    let s = ceuHora(1) + hills(640, 60, 0.003, 97, '#3A3448', 0, -1200, 3200) + chaoTerra(800, '#3E3A44', -1200, 3200, 97);
    s += `<circle cx="300" cy="160" r="54" fill="#F3EBD2"/>` + glow(1600, 700, 500, 0.6) + G(1600, 800, 0.5, `<rect x="-200" y="-260" width="400" height="260" fill="#8A7868" ${stk(10)}/><rect x="-60" y="-160" width="100" height="160" fill="#FFD98A" ${stk(8)}/>`);
    s += pastorOvelha(t, { x: lerp(500, 1150, p), y: 960, s: 0.95, walk: t * 8, ri: 0.4 + 0.2 * Math.abs(Math.sin(t * 6)) });
    return O(V(s, lerp(700, 1150, p), 580, 1.1), { vig: 1.3 });
  }

  // ================================================================ 30. a ovelha não achou o caminho; quem foi atrás foi o dono
  function scSozinha(t) {
    const t0 = T.sozinha, u = t - t0;
    let s = ceuHora(0.8) + hills(640, 60, 0.003, 97, '#4A4256', 0, -1200, 3200) + chaoTerra(800, '#4A4450', -1200, 3200, 97);
    s += espinheiro(800, 900, 1.3, t, '#2A2430') + pedra(1300, 900, 1.5, '#5A5466');
    const vira = Math.sin(t * 1.8);
    s += sheep(1000, 920, 1.5, t, vira > 0 ? 1 : -1);
    s += escuro(1000, 760, 900, '#06060F', 0.55, 0.3);
    return O(V(s, 1000, 700, lerp(1.4, 1.5, prog(t, t0, T.dono))), { vig: 1.5 });
  }
  function scDono(t) {
    const t0 = T.dono, p = prog(t, t0, T.passo);
    let s = ceuHora(0.9) + hills(640, 60, 0.003, 97, '#3A3448', 0, -1200, 3200) + chaoTerra(800, '#3E3A44', -1200, 3200, 97) + glow(960, 600, 600, 0.3, 'jzGlowW');
    s += pastorOvelha(t, { x: 960, y: 1060, s: 1.5, walk: t * 7, ri: 0.45 });
    return O(V(s, 960, 520, lerp(1.0, 1.06, p)), { vig: 1.3 });
  }

  // ================================================================ 31. o filho deu o passo de volta; o último trecho, o pai cobriu correndo
  // (a) os pés do filho, descalço e sujo, no primeiro passo de volta
  function scPasso(t) {
    const t0 = T.passo, p = prog(t, t0, T.trecho);
    let s = estrada(t, { ceu: ceu('tarde', t, { solX: 960, solY: 500 }) });
    s += fig({ x: 960, y: lerp(1500, 1320, p), s: 2.2, c: FILHO_TRAPO, t, walk: t * 5, tilt: 6, face: { look: [0, -0.2], brow: [[-0.4, 0.6], [-0.4, 0.6]], curve: -0.2, lid: 0.2 } }).tudo;
    return O(V(s, 960, 700, lerp(1.0, 1.05, p)), { vig: 1.2 });
  }
  // (b) de cima e de longe: o filho vem andando pela estrada, o pai vem correndo e cobre o último trecho
  function scTrecho(t) {
    const t0 = T.trecho, run = E.inOut(prog(t, wt(31, 'cobriu') - 0.4, T.fim - 0.2)), ph = t * 15;
    let s = ceu('tarde', t, { solX: 1700, solY: 260 }) + hills(560, 50, 0.003, 61, '#D2B488', 0, -900, 2820) + chaoTerra(640, '#D9BE90', -900, 2820, 61);
    s += `<path d="M -900 920 C 0 900 600 820 960 800 C 1320 780 1800 760 2820 740 L 2820 790 C 1800 810 1320 830 960 850 C 600 870 0 960 -900 980 Z" fill="#E6D2AC" ${stk(5)}/>`;
    s += casa(1950, 760, 0.5, t, { porta: 1 });
    // o caminho que o filho já andou (pegadas)
    const fx = lerp(420, 640, prog(t, t0, T.fim));
    for (let i = 0; i < 12; i++) { const x = -300 + i * 60; if (x > fx - 40) break; s += `<ellipse cx="${x}" cy="${f1(lerp(960, 900, (x + 900) / 1860))}" rx="12" ry="7" fill="#B89A6A"/>`; }
    s += fig({ x: fx, y: lerp(920, 880, (fx + 900) / 1860), s: 0.42, c: FILHO_TRAPO, t, walk: t * 6, tilt: 6 }).tudo;
    const px = lerp(1820, 760, run);
    s += rastro(px + 50, 840, t, { n: 6, len: 200, s: 0.4, rate: 2.4, c: '#C2A47C' });
    s += fig({ x: px, y: lerp(770, 860, run), s: 0.45, c: PAI, t, flip: true, walk: run > 0 && run < 1 ? ph : null, legs: run > 0 && run < 1 ? ph : null, lean: -10 * Math.sin(run * PI), face: { eyes: 'feliz', curve: 0.6 } }).tudo;
    return O(V(s, 1100, 640, lerp(1.0, 1.1, prog(t, t0, T.fim))));
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.rua, f: (t) => capitulo(t, at(20), 2, 'Eu fui | longe demais'), ref: null, cut: true, dark: true },
    { a: T.rua, b: T.linha, f: scRua, ref: null, cut: true, dark: true },
    { a: T.linha, b: T.tempo, f: scLinha, ref: null, cut: true, dark: true },
    { a: T.tempo, b: T.coisa, f: scTempo, ref: null, cut: true, dark: true },
    { a: T.coisa, b: T.mapa, f: scCoisa, ref: null, cut: true, dark: true },
    { a: T.mapa, b: T.ve, f: scMapa, ref: 'Lucas 15:13', cut: true, dark: true },
    { a: T.ve, b: T.olha, f: scVe, ref: 'Lucas 15:20', cut: true },
    { a: T.olha, b: T.cor, f: scOlha, ref: null, cut: true },
    { a: T.cor, b: T.reb, f: scPorta, ref: null, cut: true },
    { a: T.reb, b: T.sai, f: scRebanho, ref: 'Lucas 15:3-4', cut: true },
    { a: T.sai, b: T.proc, f: scSai, ref: null, cut: true },
    { a: T.proc, b: T.acha, f: scProcura, ref: null, cut: true, dark: (t) => t > T.esc },
    { a: T.acha, b: T.casa, f: scAcha, ref: 'Lucas 15:5-6', cut: true, dark: true },
    { a: T.casa, b: T.sozinha, f: scLeva, ref: null, cut: true, dark: true },
    { a: T.sozinha, b: T.dono, f: scSozinha, ref: null, cut: true, dark: true },
    { a: T.dono, b: T.passo, f: scDono, ref: null, cut: true, dark: true },
    { a: T.passo, b: T.trecho, f: scPasso, ref: 'Lucas 15:20', cut: true },
    { a: T.trecho, b: T.fim, f: scTrecho, ref: null, cut: true },
  ];
  const som = [
    [at(20) + 0.3, 'tambor', 0.55],
    [T.rua, 'grilos', 0.25, 4.6], [T.rua, 'vento_a', 0.25, 4.6], [T.linha + 0.2, 'whoosh2', 0.35],
    [T.tempo + 0.05, 'pergaminho', 0.4], [T.tempo + 0.6, 'pergaminho', 0.3], [T.coisa, 'passos_terra', 0.35],
    [T.mapa + 0.2, 'pergaminho', 0.5], [T.mapa + 0.5, 'escrita', 0.35],
    [T.ve, 'brisa', 0.3, 4.6], [wt(24, 'primeiro') - 0.1, 'coracao', 0.5], [T.cor + 0.4, 'porta', 0.5], [T.cor + 0.45, 'corrida', 0.6],
    [T.reb, 'ovelha', 0.45], [T.reb, 'passaros', 0.3, 4.8], [T.perde, 'ovelha', 0.35], [T.sai, 'passos_terra', 0.4],
    [T.proc, 'vento_a', 0.35, 4.4], [T.esc, 'grilos', 0.3, 2.5],
    [wt(29, 'encontra') - 0.05, 'ovelha', 0.5], [wt(29, 'encontra'), 'ceu_abre', 0.4], [T.ombro, 'pano', 0.4], [T.casa, 'passos_terra', 0.35],
    [T.sozinha + 0.3, 'ovelha', 0.45], [T.sozinha, 'vento_a', 0.3, 2.5], [T.dono, 'passos_terra', 0.35],
    [T.passo, 'passos_terra', 0.45], [wt(31, 'cobriu') - 0.3, 'corrida', 0.55], [T.fim - 0.6, 'riser', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 4
const BLOCO_4 = (() => {
  // ====================================================================== bloco 4: a 3ª frase, "quero me corrigir antes de voltar"
  // Frases 32 a 46 (Lucas 15:17-24), de LIMITES[3] a LIMITES[4].
  // Peças próprias: o quarto de hoje com o caderno da lista, o chiqueiro (cerca, cocho, lama, porcos), a casa do pai
  // por fora (de dia e com a festa), o balão de pensamento, o pergaminho do texto (as linhas e o vazio), o novilho e
  // os closes da roupa, do anel e das sandálias.
  // Fidelidade: o pai não interrompe nem tapa a boca do filho (o texto só não registra a parte do empregado); na
  // chegada, o filho fala de cabeça baixa e o pai já se vira para os servos.

  // ---------------------------------------------------------------- atalhos
  const V = (svg, x, y, z, tx = 0, ty = 0) => cam(`<g transform="translate(${f1(960 - x)} ${f1(540 - y)})">${svg}</g>`, 960, 540, z, tx, ty);
  const resp = (t, k = 0, a = 2) => Math.sin(t * 2.2 + k) * a;
  const BIG = 'x="-3000" y="-3000" width="8000" height="7000"';
  const veu = (op, c = '#0E0A18') => (op <= 0.004 ? '' : `<rect ${BIG} fill="${c}" opacity="${r3(Math.min(1, op))}"/>`);
  const brilhoC = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  const TRISTE = { look: [0.1, 0.7], brow: [[-0.55, 0.85], [-0.55, 0.85]], curve: -0.55 };
  const bocaQ = (t, i, w) => falaEntre(t, wt(i, w) - 0.05, fim(i));   // boca só no trecho entre aspas

  // ---------------------------------------------------------------- cenários
  // campo aberto: céu, morros e chão a partir de y 640. o.seco: a região da fome (terra pálida, capim seco)
  function campo4(t, hora = 'dia', o = {}) {
    const noite = hora === 'noite', seco = !!o.seco;
    let s = ceu(hora, t, o);
    s += hills(520, 60, 0.0026, o.seed || 7, noite ? '#3A3446' : seco ? '#D7C49A' : '#BFB58A', 0, -500, 2420);
    s += hills(590, 40, 0.004, (o.seed || 7) + 4, noite ? '#332E3C' : seco ? '#C9B184' : '#A9A274', t * 2, -500, 2420);
    s += rect(-500, 640, 2920, 900, noite ? '#3A3036' : seco ? '#D9C49C' : '#CFC08E') + `<path d="M -500 640 L 2420 640" stroke="${noite ? '#2A2228' : '#A8955E'}" stroke-width="5"/>`;
    const r = rng((o.seed || 7) * 3);
    for (let i = 0; i < 26; i++) { const x = -400 + r() * 2720, y = 680 + r() * 520, d = 0.6 + r(); s += `<path d="M ${f1(x - 10 * d)} ${f1(y)} q ${f1(4 * d)} ${f1(-16 * d)} 0 ${f1(-26 * d)} M ${f1(x)} ${f1(y)} q ${f1(2 * d)} ${f1(-20 * d)} ${f1(6 * d)} ${f1(-32 * d)} M ${f1(x + 10 * d)} ${f1(y)} q 0 ${f1(-14 * d)} ${f1(8 * d)} ${f1(-22 * d)}" stroke="${noite ? '#2A2420' : seco ? '#B39A72' : '#7E8A4A'}" stroke-width="${f1(4 * d)}" fill="none" stroke-linecap="round"/>`; }
    if (noite) s += veu(0.25, '#0E0E24');
    return s;
  }
  // casa do pai por fora, pé em (x, base). o.luz (0..1): porta e janelas acesas (a festa). o.porta: 0 fechada, 1 aberta
  function casaPai(x, base, s, t, o = {}) {
    const luz = o.luz || 0, noite = !!o.noite, par = noite ? '#8A7468' : '#E7D6B8', lado = noite ? '#6A564C' : '#CDB794', ol = OL;
    let g = '';
    if (luz > 0) g += brilhoC(0, -200, 760, 0.55 * luz);
    g += `<rect x="-330" y="-380" width="660" height="380" fill="${par}" ${stk(7)}/><rect x="170" y="-376" width="156" height="372" fill="${lado}"/>`;
    g += `<rect x="-356" y="-410" width="712" height="40" rx="8" fill="${noite ? '#5A4636' : '#A8784E'}" ${stk(6)}/>`;
    // vigas do telhado plano e a escada externa (casa da época)
    g += [-280, -160, -40, 80, 200].map((vx) => `<rect x="${vx}" y="-402" width="26" height="22" fill="#6B4A33" ${stk(3)}/>`).join('');
    g += `<path d="M 330 0 L 330 -40 L 380 -40 L 380 -80 L 430 -80 L 430 -120 L 480 -120 L 480 0 Z" fill="${lado}" ${stk(5)}/>`;
    // pedras desenhadas na parede
    const r = rng(77);
    for (let i = 0; i < 18; i++) { const px = -300 + r() * 560, py = -350 + r() * 320; g += `<path d="M ${f1(px)} ${f1(py)} q 18 -8 36 0" stroke="${shade(par, 0.82)}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
    const vao = noite ? '#1A1512' : '#4A3526';
    const portaD = 'M -70 0 L -70 -190 C -70 -250 70 -250 70 -190 L 70 0 Z';
    g += `<path d="${portaD}" fill="${luz > 0 ? '#FFE3A3' : vao}" ${stk(6)}/>`;
    if (luz > 0) g += `<path d="${portaD}" fill="#FFD27A" opacity="${r3(0.5 * luz)}"/>`;
    const ab = o.porta ?? 0;
    if (ab < 0.98) g += `<path d="M -70 0 L ${f1(-70 + 140 * (1 - ab))} 0 L ${f1(-70 + 140 * (1 - ab))} -226 C ${f1(-70 + 100 * (1 - ab))} -246 -70 -250 -70 -190 Z" fill="#7A5236" ${stk(5)}/>`;
    [-220, 160].forEach((dx) => { g += `<rect x="${dx}" y="-300" width="70" height="80" rx="8" fill="${luz > 0 ? '#F9D779' : vao}" ${stk(5)}/>`; });
    if (luz > 0) g += `<path d="M -70 0 L 70 0 L ${f1(220 + 80 * luz)} 260 L ${f1(-220 - 80 * luz)} 260 Z" fill="#FFE3A3" opacity="${r3(0.35 * luz)}"/>`;
    // oliveira ao lado
    g += `<path d="M -470 0 C -476 -80 -440 -150 -470 -230" stroke="${ol}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M -470 0 C -476 -80 -440 -150 -470 -230" stroke="#6B5238" stroke-width="18" fill="none" stroke-linecap="round"/>`;
    g += [[-520, -260, 80], [-430, -290, 70], [-480, -330, 66], [-400, -230, 54]].map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${noite ? '#2E3A2A' : '#7E8A5A'}" ${stk(5)}/>`).join('');
    return G(x, base, s, g);
  }
  // o chiqueiro: cerca de madeira, cocho com as vagens, lama e porcos (Lucas 15:15-16). sempre de média distância
  function chiqueiro(t, o = {}) {
    let s = campo4(t, o.hora || 'tarde', { seco: true, seed: 19, sol: o.sol });
    s += `<ellipse cx="1100" cy="820" rx="980" ry="150" fill="#8A7458" opacity="0.6"/><ellipse cx="1200" cy="860" rx="560" ry="80" fill="#6E5A44" opacity="0.6"/>`;
    // porcos ao fundo e no meio
    const P = o.porcos || [[1240, 760, 0.85, 1], [1520, 790, 0.95, -1], [1820, 740, 0.75, 1], [980, 800, 0.9, -1], [1680, 860, 1.05, 1]];
    P.forEach(([x, y, k, d], i) => { s += porco(x + Math.sin(t * 0.7 + i) * 18, y, k, t + i, d); });
    // cocho com as vagens de alfarrobeira
    s += `<path d="M ${o.cx ?? 1300} 880 l 260 0 l -20 60 l -220 0 Z" fill="#7A5236" ${stk(5)}/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M ${(o.cx ?? 1300) + 30 + i * 36} 878 q 14 -18 30 -4" stroke="#5A3A22" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('');
    // cerca
    s += [-200, 140, 480, 820].map((x) => `<rect x="${x}" y="660" width="26" height="250" rx="6" fill="#8A6642" ${stk(5)}/>`).join('');
    s += `<rect x="-300" y="700" width="1180" height="22" rx="8" fill="#9A7650" ${stk(5)}/><rect x="-300" y="790" width="1180" height="22" rx="8" fill="#9A7650" ${stk(5)}/>`;
    return s;
  }
  // o quarto de hoje: parede, janela de noite, mesa com abajur. A pessoa de hoje fica em pé em (x, 900)
  function quartoHoje(t, o = {}) {
    let s = rect(-500, -400, 2920, 1900, '#3E4A5E') + rect(-500, 760, 2920, 760, '#5A4A40') + `<line x1="-500" y1="760" x2="2420" y2="760" ${stk(6)}/>`;
    s += `<rect x="1280" y="180" width="420" height="320" rx="10" fill="#1E2438" ${stk(8)}/><line x1="1490" y1="180" x2="1490" y2="500" ${stk(6)}/><line x1="1280" y1="340" x2="1700" y2="340" ${stk(6)}/>`;
    s += `<circle cx="1610" cy="250" r="26" fill="#F3EBD2"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${1320 + i * 90}" cy="${300 + (i % 2) * 120}" r="3" fill="#F3EEDC"/>`).join('');
    s += brilhoC(420, 560, 560, 0.45) + `<rect x="160" y="620" width="560" height="26" rx="6" fill="#8A6642" ${stk(6)}/><rect x="190" y="646" width="22" height="240" fill="#6B4A33" ${stk(4)}/><rect x="668" y="646" width="22" height="240" fill="#6B4A33" ${stk(4)}/>`;
    s += `<path d="M 380 620 L 400 470 L 440 470 L 460 620 Z" fill="#E4B750" ${stk(5)}/><path d="M 360 470 L 480 470 L 450 400 L 390 400 Z" fill="#F4EEE2" ${stk(5)}/>`;
    if (!o.semVeu) s += veu(0.15, '#0E0A18');
    return s;
  }
  // balão de pensamento, centro (x, y), raio r, de quem pensa em (px, py): bolinhas que sobem até o balão
  function balao(x, y, rx, ry, px, py, op, inner = '') {
    if (op <= 0.01) return '';
    const id = 'b4c' + (UID++);
    const bol = [0.25, 0.5, 0.72].map((k, i) => `<circle cx="${f1(lerp(px, x, k))}" cy="${f1(lerp(py, y + ry, k))}" r="${10 + i * 7}" fill="#FFFDF6" ${stk(4)}/>`).join('');
    const b = `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FFFDF6" ${stk(7)}/><clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx - 8}" ry="${ry - 8}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
    const k = EZ.over(clamp(op));
    return `<g opacity="${r3(clamp(op * 1.4))}" transform="translate(${f1(x)} ${f1(y)}) scale(${r3(k)}) translate(${f1(-x)} ${f1(-y)})">${bol + b}</g>`;
  }
  // novilho (Lucas 15:23), de lado, pé em (x, y), olhando para a direita (d = -1 vira)
  function novilho(x, y, s, t, d = 1, walk = null) {
    const b = walk == null ? 0 : Math.sin(walk) * 4, pe = (lx, k) => { const a = walk == null ? 0 : Math.sin(walk + k) * 16; return `<g transform="rotate(${f1(a)} ${lx} -70)"><rect x="${lx - 11}" y="-74" width="22" height="74" rx="9" fill="#8A5A33" ${stk(4)}/><rect x="${lx - 12}" y="-12" width="24" height="14" rx="4" fill="#2A1D16"/></g>`; };
    let g = pe(-70, 0) + pe(-40, PI) + pe(46, PI) + pe(76, 0);
    g += `<ellipse cx="0" cy="${f1(-110 + b)}" rx="120" ry="58" fill="#9A6A40" ${stk(5)}/><ellipse cx="-30" cy="${f1(-120 + b)}" rx="40" ry="26" fill="#F4EEE2" opacity="0.8"/>`;
    g += `<path d="M -118 ${f1(-120 + b)} q -26 10 -18 48" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    g += `<g transform="translate(118 ${f1(-136 + b)})"><ellipse cx="22" cy="0" rx="44" ry="36" fill="#9A6A40" ${stk(5)}/><ellipse cx="52" cy="14" rx="22" ry="16" fill="#D9A58A" ${stk(4)}/><circle cx="20" cy="-8" r="5" fill="${OL}"/><path d="M -2 -30 q -8 -20 6 -26 M 34 -32 q 4 -22 18 -18" stroke="#E8DFC8" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
    return G(x, y, s * d, g, 0, s);
  }
  // pergaminho com o texto: n linhas escritas, depois o vazio. vazio (0..1) marca o espaço onde a frase não aparece
  function pergTexto(t, linhas, vazio = 0) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#5A3E2C"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M -500 ${i * 200 - 100} C 400 ${i * 200 - 140} 1400 ${i * 200 - 60} 2420 ${i * 200 - 110}" stroke="#4A3222" stroke-width="6" fill="none" opacity="0.6"/>`).join('');
    s += `<g transform="rotate(-2 960 520)"><rect x="420" y="90" width="1080" height="780" fill="#EADBB8" ${stk(7)}/>`;
    const r = rng(9);
    for (let i = 0; i < 9; i++) {
      const k = clamp(linhas - i);
      if (k <= 0) continue;
      const w = (i === 8 ? 420 : 760 + r() * 160) * k;
      s += `<path d="M 500 ${150 + i * 52} l ${f1(w)} 0" stroke="#5A4A3A" stroke-width="9" stroke-linecap="round" stroke-dasharray="22 9 36 8 14 10" opacity="0.75"/>`;
    }
    if (vazio > 0.01) {
      const p = 0.55 + 0.45 * Math.sin(t * 5);
      s += `<rect x="490" y="${150 + 9 * 52 - 22}" width="900" height="150" rx="14" fill="none" stroke="#B67700" stroke-width="6" stroke-dasharray="18 14" opacity="${r3(vazio * (0.5 + 0.4 * p))}"/>`;
    }
    s += `</g>`;
    return s;
  }

  // ---------------------------------------------------------------- personagens nesta parte
  const FT = FILHO_TRAPO, FF = FILHO_FESTA;
  // sujeira no rosto e na roupa (de quem saiu do chiqueiro): manchas por cima do boneco, no sistema dele
  const sujo = (x, y, s, op = 1) => (op <= 0.01 ? '' : G(x, y, s, `<g opacity="${r3(op)}"><ellipse cx="-40" cy="-120" rx="26" ry="16" fill="#6E5A44" opacity="0.55"/><ellipse cx="50" cy="-210" rx="20" ry="12" fill="#6E5A44" opacity="0.5"/><ellipse cx="-20" cy="-60" rx="34" ry="12" fill="#6E5A44" opacity="0.45"/><circle cx="-46" cy="-376" r="10" fill="#6E5A44" opacity="0.45"/></g>`));

  // ---------------------------------------------------------------- 32. o cartão da 3ª frase
  const scCap = (t) => capitulo(t, at(32), 3, 'Quero me corrigir | antes de voltar');

  // ---------------------------------------------------------------- 33. a lista de hoje: o que consertar antes; "volto pra Deus" vai pro fim
  function scLista(t) {
    const T0 = at(33), t1 = wt(33, 'primeiro'), t2 = sub(33, 2)[0], t3 = sub(33, 3)[0];
    const bloco = clamp(prog(t, T0 + 0.1, T0 + 0.6));
    // o caderno: a cada "primeiro" entra uma linha nova; depois a lista cresce sozinha e empurra o último item
    const n = kf(t, [[t1 - 0.2, 0], [t1 + 0.3, 1, EZ.snap], [t2 - 0.1, 1], [t2 + 0.3, 2, EZ.snap], [t3 - 0.1, 2], [t3 + 1.3, 7, E.inOut]]);
    const fimLista = E.inOut(prog(t, t3 + 0.2, fim(33)));
    const olha = kf2(t, [[T0, [0.4, 0.5]], [t1, [0.5, 0.6]], [t3, [0.2, 0.2]], [fim(33), [-0.3, -0.2]]]);
    const hoje = fig({ x: 760, y: 900, s: 0.92, c: HOJE, t, bob: resp(t), tilt: -4 + 6 * fimLista, lean: 3,
      face: { look: olha, brow: [[-0.3, 0.5 + 0.3 * fimLista], [-0.3, 0.5 + 0.3 * fimLista]], curve: -0.25 - 0.2 * fimLista, blink: piscar(t, 3) },
      armL: { to: [-30, -230], hand: 'mitt', front: true }, armR: { to: [120, -250], hand: 'point', front: true } });
    // caderno na mão esquerda (coordenadas da tela)
    let cad = `<g transform="translate(1180 520) rotate(${f1(-4 + 2 * Math.sin(t))})"><rect x="-210" y="-300" width="420" height="560" rx="16" fill="#FFFDF6" ${stk(7)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<line x1="-180" y1="${-240 + i * 52}" x2="180" y2="${-240 + i * 52}" stroke="#AAD1FF" stroke-width="3"/>`).join('');
    for (let i = 0; i < 8; i++) {
      const k = clamp(n - i);
      if (k <= 0) continue;
      cad += `<rect x="-176" y="${-262 + i * 52}" width="26" height="26" rx="5" fill="none" stroke="${OL}" stroke-width="4"/><path d="M -136 ${-248 + i * 52} l ${f1(240 * k + (i % 3) * 30 * k)} 0" stroke="#37352F" stroke-width="7" stroke-linecap="round" stroke-dasharray="20 8 30 8 12 9"/>`;
    }
    // o "volto pra Deus": uma igrejinha no pé da página, cada vez mais pra baixo e menor
    const igY = 230 + 260 * fimLista, igS = lerp(0.55, 0.28, fimLista), igOp = clamp(prog(t, t3, t3 + 0.3));
    cad += OP(igOp, G(0, igY, igS, `<path d="M -70 0 L -70 -90 L 0 -150 L 70 -90 L 70 0 Z" fill="#F3EAD3" ${stk(7)}/><path d="M -20 0 L -20 -50 Q 0 -70 20 -50 L 20 0 Z" fill="#7A5236" ${stk(5)}/><path d="M 0 -150 L 0 -210 M -22 -186 L 22 -186" ${stk(9)}/>`));
    cad += `</g>`;
    const s = quartoHoje(t) + hoje.tudo + OP(bloco, cad);
    return out(V(s, lerp(980, 1020, prog(t, T0, fim(33))), 520, lerp(1.05, 1.16, prog(t, T0, fim(33)))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 34. "O filho também tinha um plano assim": sentado na cerca, pensando
  function scPlano(t) {
    const T0 = at(34), k = prog(t, T0, at(35));
    const pensa = E.inOut(prog(t, wt(34, 'plano') - 0.3, wt(34, 'plano') + 0.2));
    const fl = fig({ x: 560, y: 720, s: 0.82, c: FT, t, bob: resp(t, 1, 1.5), tilt: 6 * pensa,
      face: { look: [lerp(0.2, 0.7, pensa), lerp(0.5, -0.4, pensa)], brow: [[-0.3, 0.6], [0.1, 0.4 + 0.4 * pensa]], curve: -0.3, blink: piscar(t, 1) },
      armL: { to: [-70, -150] }, armR: { to: [lerp(108, 30, pensa), lerp(-128, -330, pensa)], hand: 'fist', front: true } });
    const s = chiqueiro(t) + fl.tudo + sujo(560, 720, 0.82, 0.9);
    return out(V(s, lerp(760, 720, k), lerp(560, 520, k), lerp(1.12, 1.24, k)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 35. a fome; no balão, os empregados do pai comendo; "e eu aqui"
  function scFome(t) {
    const T0 = at(35), tF = wt(35, 'fome'), tQ = sub(35, 2)[0], tE = sub(35, 4)[0], boca = bocaQ(t, 35, 'quantos');
    const bal = kf(t, [[tQ - 0.25, 0], [tQ + 0.15, 1, E.out], [tE - 0.1, 1], [tE + 0.2, 0, E.in]]);
    const ronca = Math.sin(prog(t, tF - 0.1, tF + 0.5) * PI);
    const olhaCocho = E.inOut(prog(t, tE - 0.05, tE + 0.4));
    const fl = fig({ x: 760, y: 900, s: 0.95, c: FT, t, bob: resp(t, 2, 1.5), squash: 0.04 * ronca, hy: boca * 4,
      tilt: lerp(-4, 10, olhaCocho), lean: -3 * ronca,
      face: { look: kf2(t, [[T0, [0.3, 0.6]], [tQ, [0.7, -0.6]], [tE, [0.7, -0.6]], [tE + 0.3, [0.8, 0.7]]]), ...{ brow: [[-0.6, 0.9], [-0.6, 0.9]] }, curve: -0.6, open: boca, mw: 24, wide: 0.3 * olhaCocho, blink: piscar(t, 4) },
      armL: { to: [lerp(-108, -40, ronca), lerp(-128, -150, ronca)], front: ronca > 0.2 }, armR: { to: [lerp(108, 40, ronca), lerp(-128, -140, ronca)], front: ronca > 0.2 } });
    // dentro do balão: a casa do pai, mesa farta, empregados comendo
    const dentro = (() => {
      let g = rect(940, 0, 1000, 520, '#F6E7C6') + brilhoC(1440, 260, 400, 0.6);
      g += `<rect x="1080" y="330" width="720" height="40" rx="10" fill="#8A6642" ${stk(6)}/><rect x="1110" y="370" width="660" height="60" fill="#6B4A33" ${stk(5)}/>`;
      [0, 1, 2].forEach((i) => { g += figP(1180 + i * 230, 340, 0.55, SERVO(i), t, { bracos: 0.25 + 0.2 * Math.sin(t * 6 + i), boca: 0.4 + 0.4 * Math.sin(t * 9 + i) }); });
      g += paoSvg(1250, 330, 0.9) + paoSvg(1490, 330, 0.9) + jarroSvg(1380, 330, 0.55) + paoSvg(1660, 330, 0.8);
      return g;
    })();
    let s = chiqueiro(t, { cx: 1050, porcos: [[1380, 820, 0.9, -1], [1680, 790, 0.85, 1], [1920, 760, 0.7, -1]] }) + fl.tudo + sujo(760, 900, 0.95, 1);
    s += balao(1440, 250, 470, 230, 900, 430, bal, dentro);
    const [tx, ty] = tremor(t, tF, 5, 0.4);
    return out(V(s, lerp(1000, 980, olhaCocho), lerp(500, 560, olhaCocho), lerp(1.02, 1.18, olhaCocho), tx, ty), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 36-37. o ensaio: voltar como empregado; no balão, a roupa de filho some e fica a de servo
  function scEnsaio(t) {
    const T0 = at(36), tT = wt(36, 'tratame'), tF = wt(37, 'filho'), tS = wt(37, 'só'), boca = bocaQ(t, 36, 'tratame');
    const curva = EZ.over(prog(t, tT - 0.2, tT + 0.35)) * (1 - E.inOut(prog(t, fim(36), fim(36) + 0.5)));
    const fl = fig({ x: 720, y: 900, s: 0.95, c: FT, t, bob: resp(t, 1, 1.5), lean: -16 * curva, hy: 30 * curva + boca * 3, tilt: -6 * curva,
      face: { look: [0.2, lerp(0.3, 0.9, curva)], brow: [[-0.5, 0.8], [-0.5, 0.8]], curve: -0.35, open: boca, mw: 22, blink: piscar(t, 1.5) },
      armL: { to: [lerp(-108, -20, curva), lerp(-128, -190, curva)], front: curva > 0.2 }, armR: { to: [lerp(108, 20, curva), lerp(-128, -180, curva)], front: curva > 0.2 } });
    // balão (37): duas roupas penduradas; a de filho apaga, a de empregado fica
    const bal = kf(t, [[at(37) - 0.1, 0], [at(37) + 0.25, 1, E.out]]);
    const apaga = E.inOut(prog(t, tF - 0.1, tF + 0.5)), destaca = EZ.over(prog(t, tS - 0.1, tS + 0.4));
    const roupa = (x, cor, faixa, k) => G(x, 300, k, `<path d="M -10 -150 L 10 -150 L 10 -130" ${stk(6)}/><path d="M -70 -120 L 70 -120 L 100 120 L -100 120 Z" fill="${cor}" ${stk(6)}/>` + (faixa ? `<rect x="-86" y="-10" width="172" height="20" fill="${faixa}" ${stk(4)}/>` : '') + `<path d="M -70 -120 L -110 -40 L -84 -30 L -56 -80 Z M 70 -120 L 110 -40 L 84 -30 L 56 -80 Z" fill="${cor}" ${stk(5)}/>`);
    const dentro = rect(960, 0, 1000, 560, '#F6EFE0') + `<line x1="1080" y1="140" x2="1800" y2="140" stroke="#8A6642" stroke-width="8"/>` +
      OP(1 - apaga * 0.85, roupa(1260, FILHO.robe, FILHO.sash, 1)) + (apaga > 0.5 ? `<path d="M 1170 200 L 1350 420 M 1350 200 L 1170 420" stroke="#BB515E" stroke-width="14" stroke-linecap="round" opacity="${r3(apaga - 0.5)}"/>` : '') +
      roupa(1600, SERVO(0).robe, null, lerp(1, 1.12, destaca));
    const s = chiqueiro(t, { cx: 1500, porcos: [[1320, 820, 0.8, 1], [1660, 780, 0.75, -1]] }) + fl.tudo + sujo(720, 900, 0.95, 1) + balao(1450, 300, 450, 240, 860, 420, bal, dentro);
    return out(V(s, lerp(860, 1040, bal), 520, lerp(1.16, 1.04, bal)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 38. "Mas olha o que acontece.": a câmera vira rápida para a estrada
  function scOlha(t) {
    const T0 = at(38), k = E.inOut(prog(t, T0, fim(38)));
    const s = chiqueiro(t) + fig({ x: 600, y: 900, s: 0.95, c: FT, t, bob: resp(t), face: { look: [0.9, 0], brow: [[-0.2, 0.6], [-0.2, 0.6]], curve: -0.2, blink: piscar(t) } }).tudo + sujo(600, 900, 0.95);
    const borr = Math.sin(k * PI);
    return out(V(s, lerp(700, 1500, k), 520, lerp(1.1, 1.0, k), -60 * borr, 0) + (borr > 0.05 ? `<rect x="0" y="0" width="1920" height="1080" fill="#FFF4DA" opacity="${r3(0.08 * borr)}"/>` : ''), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 39. sai do meio dos porcos, levanta e vai, do jeito que estava
  function scLevanta(t) {
    const T0 = at(39), tS = wt(39, 'saiu'), tL = wt(39, 'levantou'), tF = wt(39, 'foi');
    const sobe = EZ.over(prog(t, tL - 0.15, tL + 0.35)), anda = prog(t, tF - 0.2, LIMITES[3] + 999) > 0 ? t - (tF - 0.2) : 0;
    const x = 760 + Math.max(0, anda) * 190;
    // antes de levantar ele está agachado entre os porcos (o corpo desce)
    const ag = 1 - sobe;
    const fl = fig({ x, y: 900 + 70 * ag, s: 0.95, c: FT, t, walk: anda > 0 ? t * 9 : null, bob: anda > 0 ? 0 : resp(t), squash: 0.18 * ag, lean: anda > 0 ? 5 : -6 * ag,
      face: { look: [lerp(0.2, 0.9, sobe), lerp(0.6, 0, sobe)], brow: [[-0.4, 0.7], [-0.4, 0.7]], curve: -0.3 + 0.15 * sobe, blink: piscar(t, 2) } });
    const lama = `<ellipse cx="${f1(x - 60)}" cy="905" rx="40" ry="8" fill="#6E5A44" opacity="${r3(anda > 0 ? 0.5 : 0)}"/>`;
    const s = chiqueiro(t, { porcos: [[520, 870, 0.95, 1], [1060, 860, 1.05, -1], [1380, 800, 0.9, 1], [1700, 830, 0.8, -1]] }) + lama + fl.tudo + sujo(x, 900 + 70 * ag, 0.95, 1);
    const k = prog(t, T0, at(40));
    return out(V(s, lerp(900, x + 120, E.inOut(prog(t, tF - 0.3, at(40)))), lerp(540, 520, k), lerp(1.12, 1.0, prog(t, tS, at(40)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 40. a chegada: o filho, de cabeça baixa, diz o discurso; o pai segura os ombros dele
  // (o abraço já aconteceu, na 1ª frase; aqui é o depois do abraço, os dois ainda juntos na estrada)
  function scDiscurso(t) {
    const T0 = at(40), tN = wt(40, 'não'), boca = falaEntre(t, tN - 0.05, fim(40));
    const fl = fig({ x: 1060, y: 900, s: 0.95, c: FT, t, bob: resp(t, 1, 1.2), lean: 8, hy: 18 + boca * 3, tilt: 10,
      face: { look: [-0.3, 0.9], ...TRISTE, open: boca, mw: 20, blink: piscar(t, 5) },
      armL: { to: [-40, -170], front: true }, armR: { to: [40, -170], front: true } });
    const pai = fig({ x: 760, y: 900, s: 1.0, c: PAI, t, bob: resp(t, 3, 1.5), lean: 6, tilt: 6,
      face: { look: [0.8, 0.4], brow: [[-0.25, 0.4], [-0.25, 0.4]], curve: 0.25, lid: 0.2, blink: piscar(t, 0.7) },
      armL: { to: [230, -300], hand: 'open', front: true }, armR: { to: [300, -280], hand: 'open', front: true } });
    const s = campo4(t, 'tarde', { seed: 23 }) + casaPai(320, 640, 0.55, t) + pai.tudo + fl.tudo + sujo(1060, 900, 0.95, 0.9);
    const k = prog(t, T0, tN);
    return out(V(s, lerp(860, 940, k), lerp(540, 470, k), lerp(1.08, 1.4, E.inOut(k))), { vig: 1.15 });
  }
  // ---------------------------------------------------------------- 40 (o texto registra só até...) e 41: o pergaminho; a parte do empregado não aparece
  function scPergaminho(t) {
    const T0 = wt(40, 'mas') - 0.15, tS = wt(40, 'só'), tN = wt(40, 'não');
    const lin = kf(t, [[T0, 4], [tS, 6, E.inOut], [fim(40), 9, E.inOut]]);
    const vazio = clamp(prog(t, at(41), at(41) + 0.4));
    const s = pergTexto(t, lin, vazio);
    const z = lerp(1.02, 1.3, E.inOut(prog(t, T0, fim(41))));
    return out(V(s, 960, lerp(520, 640, E.inOut(prog(t, tN, fim(41)))), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 42. o pai se vira para os servos: "Depressa!"; eles correm; roupa, anel, sandálias
  function scDepressa(t) {
    const T0 = at(42), tD = wt(42, 'depressa'), tR = wt(42, 'roupa'), tA = wt(42, 'anel'), tC = wt(42, 'calçados'), boca = bocaQ(t, 42, 'depressa');
    const vira = E.inOut(prog(t, T0 + 0.2, tD));
    const pai = fig({ x: 960, y: 900, s: 1.0, c: PAI, t, bob: resp(t, 3), flip: vira > 0.5, hy: boca * 4, lean: -4 * vira,
      face: { look: [vira > 0.5 ? 0.8 : 0.6, 0], brow: [[0.2, 0.6], [0.2, 0.6]], curve: 0.35, open: boca, mw: 28, wide: 0.3 * Math.sin(prog(t, tD - 0.1, tD + 0.4) * PI), blink: piscar(t, 2) },
      armR: { to: [lerp(108, 280, EZ.over(prog(t, tD - 0.15, tD + 0.2))), lerp(-128, -380, EZ.over(prog(t, tD - 0.15, tD + 0.2)))], hand: 'open' } });
    const fl = fig({ x: 1300, y: 900, s: 0.92, c: FT, t, bob: resp(t, 1, 1.2), tilt: 8, face: { look: [-0.6, 0.6], ...TRISTE, blink: piscar(t, 5) } });
    // servos entram correndo da casa (à esquerda) depois do "Depressa"
    const corr = (i) => { const p = prog(t, tD + 0.1 + i * 0.25, tD + 1.4 + i * 0.25); return p > 0 ? fig({ x: lerp(200, 520 - i * 120, E.out(p)), y: 900, s: 0.82, c: SERVO(i), t, walk: p < 1 ? t * 14 + i : null, lean: p < 1 ? 10 : 0, face: { look: [0.8, 0], curve: 0.3, blink: piscar(t, i) } }).tudo : ''; };
    const s = campo4(t, 'tarde', { seed: 23 }) + casaPai(80, 640, 0.6, t, { porta: 1 }) + corr(1) + corr(0) + pai.tudo + fl.tudo + sujo(1300, 900, 0.92, 0.9);
    const k = prog(t, T0, tR);
    return out(V(s, lerp(1000, 760, E.inOut(prog(t, tD, tR))), 520, lerp(1.15, 1.0, E.inOut(k))), { vig: 1.1 });
  }
  // a roupa: um servo veste a melhor roupa por cima dele (a cor passa de trapo a festa, de cima para baixo)
  function scRoupa(t) {
    const T0 = wt(42, 'roupa') - 0.2, k = E.inOut(prog(t, T0 + 0.1, wt(42, 'vistam') + 0.4));
    const id = 'b4r' + (UID++);
    const base = fig({ x: 960, y: 900, s: 1.0, c: FT, t, bob: resp(t), face: { look: [0.2, -0.2], brow: [[-0.3, 0.7], [-0.3, 0.7]], curve: lerp(-0.3, 0.1, k), wide: 0.3 * k, blink: piscar(t, 3) } });
    const nova = fig({ x: 960, y: 900, s: 1.0, c: FF, t, bob: resp(t), face: { look: [0.2, -0.2], brow: [[-0.3, 0.7], [-0.3, 0.7]], curve: lerp(-0.3, 0.1, k), wide: 0.3 * k, blink: piscar(t, 3) } });
    const yC = lerp(300, 920, k);
    const servo = fig({ x: 700, y: 900, s: 0.9, c: SERVO(0), t, bob: resp(t, 2), lean: 6, face: { look: [0.8, -0.2], curve: 0.4, blink: piscar(t, 1) }, armR: { to: [300, lerp(-420, -150, k)], hand: 'open', front: true } });
    let s = campo4(t, 'tarde', { seed: 23 }) + casaPai(-200, 640, 0.6, t, { porta: 1 }) + servo.tudo + base.tudo +
      `<clipPath id="${id}"><rect x="0" y="0" width="1920" height="${f1(yC)}"/></clipPath><g clip-path="url(#${id})">${nova.tudo}</g>` +
      `<path d="M 760 ${f1(yC)} L 1160 ${f1(yC)}" stroke="#E4B750" stroke-width="10" stroke-linecap="round" opacity="${r3(Math.sin(k * PI))}"/>`;
    s += brilhoC(960, 600, 360, 0.25 * k);
    return out(V(s, 900, 560, lerp(1.05, 1.15, k)), { vig: 1.1 });
  }
  // o anel: close das mãos (no traço do boneco: manga grossa, mão redonda); o pai põe o anel no dedo do filho
  const capsula = (x0, y0, x1, y1, w, cor) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="${f1(w + 14)}" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${cor}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
  function scAnel(t) {
    const T0 = wt(42, 'anel') - 0.3, k = E.inOut(prog(t, T0 + 0.1, wt(42, 'dedo') + 0.1));
    let s = rect(-500, -400, 2920, 1900, '#4A3428') + brilhoC(960, 520, 760, 0.55);
    // a mão do filho: manga clara vindo da esquerda, mão aberta e o dedo esticado para a direita
    s += capsula(-300, 760, 700, 620, 150, FF.robe) + capsula(560, 640, 700, 620, 150, FF.trim);
    s += `<circle cx="790" cy="610" r="92" fill="${FF.skin}" ${stk(8)}/>` + capsula(860, 588, 1080, 560, 46, FF.skin) + capsula(760, 530, 800, 490, 40, FF.skin) + `<path d="M 840 640 q 40 10 60 -20 M 830 670 q 40 8 56 -18" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    // a mão do pai desce de cima à direita, segurando o anel entre os dedos
    const ax = lerp(1240, 1000, k), ay = lerp(240, 560, k);
    s += capsula(ax + 520, ay - 620, ax + 130, ay - 150, 170, PAI.robe) + capsula(ax + 200, ay - 230, ax + 130, ay - 150, 170, PAI.sash);
    s += `<circle cx="${f1(ax + 70)}" cy="${f1(ay - 80)}" r="96" fill="${PAI.skin}" ${stk(8)}/>` + capsula(ax + 20, ay - 40, ax + 6, ay + 4, 40, PAI.skin) + capsula(ax + 70, ay - 20, ax + 56, ay + 20, 40, PAI.skin);
    s += `<ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="24" ry="30" fill="none" stroke="${OL}" stroke-width="22"/><ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="24" ry="30" fill="none" stroke="url(#jzGold)" stroke-width="13"/>`;
    const brilha = Math.sin(prog(t, wt(42, 'dedo'), wt(42, 'dedo') + 0.6) * PI);
    s += brilhoEstrela(ax + 46, ay - 40, 1.3, brilha) + brilhoC(ax, ay, 170, 0.6 * brilha, 'jzGlowW');
    return out(V(s, 980, 520, lerp(1.0, 1.1, k)), { vig: 1.3 });
  }
  // as sandálias: a barra da roupa nova, as canelas e os pés descalços; um servo calça as sandálias
  function scSandalias(t) {
    const T0 = wt(42, 'calçados') - 0.25, k = E.inOut(prog(t, T0 + 0.1, fim(42) - 0.1));
    let s = rect(-500, -400, 2920, 1900, '#CFC08E') + rect(-500, 640, 2920, 900, '#BFAE7E') + `<line x1="-500" y1="640" x2="2420" y2="640" stroke="#A8955E" stroke-width="5"/>` + brilhoC(960, 600, 720, 0.3);
    [[790, 0], [1130, 1]].forEach(([x, i]) => { s += capsula(x, 300, x + (i ? 10 : -10), 690, 96, FF.skin); });
    s += `<path d="M 560 -200 L 1360 -200 L 1420 360 Q 960 420 500 360 Z" fill="${FF.robe}" ${stk(8)}/><path d="M 512 340 Q 960 400 1408 340" stroke="${FF.trim}" stroke-width="18" fill="none"/>`;
    [[780, 730], [1140, 730]].forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y}" rx="120" ry="56" fill="${FF.skin}" ${stk(8)}/><ellipse cx="${x - 30}" cy="${y - 6}" rx="40" ry="14" fill="#6E5A44" opacity="${r3(0.5 * (1 - k))}"/>`; });
    const sy = lerp(1000, 760, k);
    [[780, sy], [1140, sy + 24 * (1 - k)]].forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${f1(y + 20)}" rx="140" ry="34" fill="#8A5A33" ${stk(7)}/><path d="M ${x - 96} ${f1(y - 4)} Q ${x} ${f1(y - 64)} ${x + 96} ${f1(y - 4)}" fill="none" stroke="#6B4224" stroke-width="22" stroke-linecap="round"/>`; });
    // as mãos do servo, trazendo as sandálias de baixo
    s += capsula(200, sy + 260, 620, sy + 90, 130, SERVO(0).robe) + `<circle cx="660" cy="${f1(sy + 70)}" r="70" fill="${SERVO(0).skin}" ${stk(7)}/>`;
    return out(V(s, 960, 520, lerp(1.0, 1.06, k)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 43. "Tragam o novilho... festa e comemorar": o novilho vem, as luzes acendem, o pai abre os braços
  function scNovilho(t) {
    const T0 = at(43), tN = wt(43, 'novilho'), tV = wt(43, 'vamos'), tC = wt(43, 'comemorar'), boca = bocaQ(t, 43, 'tragam');
    const nv = prog(t, tN - 0.3, tV + 0.4);
    const luz = E.inOut(prog(t, tV - 0.1, tC + 0.3));
    const abre = EZ.over(prog(t, tC - 0.25, tC + 0.25));
    const pai = fig({ x: 1180, y: 900, s: 0.95, c: PAI, t, bob: resp(t, 1), hy: boca * 4, tilt: 4 * abre,
      face: { look: [-0.5, -0.1], brow: [[0.1, 0.7], [0.1, 0.7]], curve: 0.5 + 0.3 * abre, open: boca, mw: 28, eyes: abre > 0.6 && boca < 0.2 ? 'feliz' : null, blink: piscar(t, 2) },
      armL: { to: [lerp(-108, -300, abre), lerp(-128, -420, abre)], hand: 'open' }, armR: { to: [lerp(108, 300, abre), lerp(-128, -420, abre)], hand: 'open' } });
    const servo = fig({ x: lerp(-200, 480, E.out(nv)), y: 900, s: 0.82, c: SERVO(2), t, walk: nv > 0 && nv < 1 ? t * 9 : null, face: { look: [0.6, 0], curve: 0.4, blink: piscar(t, 3) }, armR: { to: [170, -200], hand: 'fist' } });
    const nvx = lerp(-480, 220, E.out(nv));
    const corda = `<path d="M ${f1(lerp(-200, 480, E.out(nv)) + 140)} 720 Q ${f1(nvx + 330)} 790 ${f1(nvx + 230)} 760" stroke="#8A6642" stroke-width="6" fill="none"/>`;
    let s = campo4(t, 'tarde', { seed: 23, sol: true }) + veu(0.25 * luz, '#2A1830') + casaPai(1500, 660, 0.62, t, { luz, porta: 1 });
    s += [[1100, 640], [1900, 650]].map(([x, y], i) => lampPe(x, y, 0.6, t + i, luz < 0.3)).join('');
    s += novilho(nvx, 900, 0.9, t, 1, nv > 0 && nv < 1 ? t * 8 : null) + corda + servo.tudo + pai.tudo + notas(1500, 380, t, luz, 5);
    return out(V(s, lerp(860, 1040, E.inOut(prog(t, T0, tC))), 520, lerp(1.0, 1.06, prog(t, T0, fim(43)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 44. o contraste: no chiqueiro, ninguém dava nada; em casa, roupa, anel, sandália e festa
  function scContraste(t) {
    const T0 = at(44), tE = wt(44, 'em'), div = E.inOut(prog(t, tE - 0.3, tE + 0.3));
    const tR = wt(44, 'roupa'), tA = wt(44, 'anel'), tS = wt(44, 'sandália'), tF = wt(44, 'festa');
    // metade de cima, à esquerda: o chiqueiro, ele sozinho
    const L = chiqueiro(t, { hora: 'tarde' }) + fig({ x: 760, y: 900, s: 0.95, c: FT, t, bob: resp(t), tilt: 6, face: { ...TRISTE, blink: piscar(t, 2) } }).tudo + sujo(760, 900, 0.95);
    // à direita: a casa com a festa, ele vestido
    const pop = (tt) => EZ.over(prog(t, tt - 0.1, tt + 0.25));
    const icones = [[tR, (x, y, k) => G(x, y, k, `<path d="M -50 -70 L 50 -70 L 70 70 L -70 70 Z" fill="${FF.robe}" ${stk(5)}/><rect x="-60" y="-6" width="120" height="14" fill="${FF.sash}" ${stk(3)}/>`)],
      [tA, (x, y, k) => G(x, y, k, `<ellipse cx="0" cy="0" rx="40" ry="44" fill="none" stroke="${OL}" stroke-width="22"/><ellipse cx="0" cy="0" rx="40" ry="44" fill="none" stroke="url(#jzGold)" stroke-width="13"/>`)],
      [tS, (x, y, k) => G(x, y, k, `<ellipse cx="-30" cy="10" rx="30" ry="56" fill="#8A5A33" ${stk(5)}/><ellipse cx="34" cy="0" rx="30" ry="56" fill="#8A5A33" ${stk(5)}/>`)],
      [tF, (x, y, k) => G(x, y, k, `<circle cx="0" cy="0" r="56" fill="url(#jzGold)" ${stk(5)}/><path d="M -20 -20 l 0 40 m 20 -50 l 0 50 m 20 -40 l 0 40" ${stk(8)}/>`)]];
    let R = campo4(t, 'tarde', { seed: 31 }) + veu(0.2, '#2A1830') + casaPai(1450, 660, 0.6, t, { luz: 1, porta: 1 }) + notas(1450, 380, t, 1, 4);
    R += fig({ x: 1200, y: 900, s: 0.95, c: FF, t, bob: resp(t, 1), face: { look: [0.3, -0.2], curve: 0.3, brow: [[-0.1, 0.6], [-0.1, 0.6]], blink: piscar(t, 4) } }).tudo;
    R += fig({ x: 980, y: 900, s: 0.98, c: PAI, t, bob: resp(t, 3), face: { look: [0.6, 0], curve: 0.5, blink: piscar(t, 1) }, armR: { to: [200, -250], hand: 'open', front: true } }).tudo;
    icones.forEach(([tt, f], i) => { const k = pop(tt); if (k > 0.01) R += OP(clamp(k * 1.5), f(780 + i * 190, 190, k * 0.85)); });
    const id = 'b4d' + (UID++), xd = lerp(1920, 960, div);
    const s = V(L, 900, 540, 1.05) + `<clipPath id="${id}"><rect x="${f1(xd)}" y="0" width="1920" height="1080"/></clipPath><g clip-path="url(#${id})">${V(R, 600, 540, 1.0)}</g>` +
      (div > 0.01 ? `<line x1="${f1(xd)}" y1="0" x2="${f1(xd)}" y2="1080" stroke="#FFF6E8" stroke-width="10"/>` : '');
    return out(s, { vig: 1 });
  }

  // ---------------------------------------------------------------- 45. "Tudo antes de qualquer conserto.": o pai abraçando o filho de roupa nova, ainda abatido
  function scAntes(t) {
    const T0 = at(45), k = prog(t, T0, at(46));
    const fl = fig({ x: 1010, y: 900, s: 0.98, c: FF, t, bob: resp(t, 1), tilt: -6, face: { look: [-0.4, 0.3], brow: [[-0.4, 0.7], [-0.4, 0.7]], curve: -0.05, lid: 0.3, blink: piscar(t, 3) } });
    const pai = fig({ x: 820, y: 900, s: 1.0, c: PAI, t, bob: resp(t, 2), tilt: 8, lean: 4, face: { look: [0.6, 0.2], curve: 0.45, lid: 0.25, blink: piscar(t, 1) }, armR: { to: [260, -300], hand: 'open', front: true } });
    const s = campo4(t, 'tarde', { seed: 31 }) + veu(0.2, '#2A1830') + casaPai(1550, 660, 0.6, t, { luz: 1, porta: 1 }) + notas(1550, 380, t, 0.7, 4) + pai.tudo + fl.tudo + sujo(1010, 900, 0.98, 0.4);
    return out(V(s, 920, lerp(560, 480, E.inOut(k)), lerp(1.12, 1.45, E.inOut(k))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 46. arrependido, mas não consertado; e a festa não esperou o conserto
  function scConserto(t) {
    const T0 = at(46), tM = wt(46, 'mas'), tE = wt(46, 'e'), tN = wt(46, 'esperou');
    const curva = EZ.over(prog(t, T0 + 0.1, T0 + 0.6)) * (1 - E.inOut(prog(t, tE - 0.2, tE + 0.4)));
    const festa = E.inOut(prog(t, tE - 0.1, tN + 0.3));
    const fl = fig({ x: 960, y: 900, s: 1.0, c: FF, t, bob: resp(t, 1), lean: -12 * curva, hy: 24 * curva, tilt: -6 * curva,
      face: { look: [0, lerp(0.2, 0.8, curva)], brow: [[-0.5, 0.8], [-0.5, 0.8]], curve: lerp(-0.3, 0.2, festa), lid: 0.3 * curva, blink: piscar(t, 2) },
      armL: { to: [-30, -250], hand: 'open', front: true }, armR: { to: [lerp(108, 30, curva), lerp(-128, -260, curva)], front: curva > 0.2 } });
    // a festa entra em volta dele: os servos, as lamparinas, as notas
    const svc = (i, x, d) => OP(festa, fig({ x, y: 900, s: 0.8, c: SERVO(i), t, flip: d < 0, bob: -Math.abs(Math.sin(t * 6 + i)) * 10, face: { curve: 0.5, eyes: 'feliz', blink: 0 }, armL: { to: [-200, -380], hand: 'open' }, armR: { to: [200, -380], hand: 'open' } }).tudo);
    let s = campo4(t, 'noite', { seed: 31, lua: false }) + brilhoC(960, 500, 900, 0.35 + 0.4 * festa) + casaPai(960, 640, 0.55, t, { luz: lerp(0.3, 1, festa), porta: 1, noite: true });
    s += [[300, 660], [1620, 660]].map(([x, y], i) => lampPe(x, y, 0.65, t + i, festa < 0.4)).join('') + svc(0, 520, 1) + svc(1, 1400, -1) + fl.tudo + sujo(960, 900, 1.0, 0.35) + notas(960, 330, t, festa, 6);
    return out(V(s, 960, lerp(520, 540, festa), lerp(1.35, 1.0, E.inOut(prog(t, tM, tN + 0.4)))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[3], b: at(33), f: scCap, ref: null, cut: true, dark: true },
    { a: at(33), b: at(34), f: scLista, ref: null, cut: true, dark: true },
    { a: at(34), b: at(35), f: scPlano, ref: 'Lucas 15:17-19', cut: true, dark: false },
    { a: at(35), b: at(36), f: scFome, ref: null, cut: true, dark: false },
    { a: at(36), b: at(38), f: scEnsaio, ref: null, cut: true, dark: false },
    { a: at(38), b: at(39), f: scOlha, ref: null, cut: true, dark: false },
    { a: at(39), b: at(40), f: scLevanta, ref: 'Lucas 15:20', cut: true, dark: false },
    { a: at(40), b: wt(40, 'mas') - 0.15, f: scDiscurso, ref: 'Lucas 15:21', cut: true, dark: false },
    { a: wt(40, 'mas') - 0.15, b: at(42), f: scPergaminho, ref: null, cut: true, dark: true },
    { a: at(42), b: wt(42, 'roupa') - 0.2, f: scDepressa, ref: 'Lucas 15:22', cut: true, dark: false },
    { a: wt(42, 'roupa') - 0.2, b: wt(42, 'anel') - 0.3, f: scRoupa, ref: null, cut: true, dark: false },
    { a: wt(42, 'anel') - 0.3, b: wt(42, 'calçados') - 0.25, f: scAnel, ref: null, cut: true, dark: true },
    { a: wt(42, 'calçados') - 0.25, b: at(43), f: scSandalias, ref: null, cut: true, dark: false },
    { a: at(43), b: at(44), f: scNovilho, ref: 'Lucas 15:23', cut: true, dark: false },
    { a: at(44), b: at(45), f: scContraste, ref: null, cut: true, dark: false },
    { a: at(45), b: at(46), f: scAntes, ref: null, cut: true, dark: false },
    { a: at(46), b: LIMITES[4], f: scConserto, ref: null, cut: true, dark: true },
  ];

  // ---------------------------------------------------------------- efeitos sonoros, no quadro da animação
  const som = [
    [at(32) + 0.3, 'tambor', 0.55],
    [wt(33, 'primeiro') + 0.05, 'escrita', 0.4, 1.2], [sub(33, 2)[0] + 0.05, 'escrita', 0.4, 1.2], [sub(33, 3)[0] + 0.2, 'escrita', 0.45, 1.6],
    [at(34) + 0.05, 'porcos', 0.35, 3.0],
    [wt(35, 'fome') - 0.05, 'coracao', 0.4], [sub(35, 2)[0] - 0.1, 'whoosh2', 0.35], [sub(35, 2)[0] + 0.4, 'comer', 0.3], [sub(35, 4)[0] + 0.1, 'porcos', 0.4, 2.0],
    [wt(37, 'filho') + 0.1, 'whoosh2', 0.3],
    [at(38) + 0.05, 'whoosh2', 0.5],
    [wt(39, 'saiu') + 0.1, 'porcos', 0.35, 1.5], [wt(39, 'levantou') - 0.05, 'pano', 0.45], [wt(39, 'foi') - 0.1, 'passos_terra', 0.4, 2.0],
    [wt(40, 'mas') - 0.1, 'pergaminho', 0.5], [at(41) + 0.1, 'coracao', 0.35],
    [wt(42, 'depressa') - 0.05, 'corrida', 0.5], [wt(42, 'roupa') - 0.05, 'pano', 0.6], [wt(42, 'dedo') - 0.05, 'tinido_a', 0.5], [wt(42, 'calçados') + 0.1, 'pano', 0.35],
    [wt(43, 'novilho') - 0.2, 'passos_terra', 0.35, 1.6], [wt(43, 'vamos') - 0.1, 'festa', 0.35, 3.0], [wt(43, 'comemorar'), 'ceu_abre', 0.35],
    [wt(44, 'em') - 0.25, 'whoosh2', 0.45], [wt(44, 'roupa'), 'tinido_a', 0.25], [wt(44, 'anel'), 'tinido_a', 0.3], [wt(44, 'sandália'), 'tinido_a', 0.25], [wt(44, 'festa'), 'festa', 0.4, 2.0],
    [wt(46, 'e') - 0.05, 'festa', 0.45, 4.0],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 5
// Bloco 5: a pausa rápida, com a chamada do app (frases 47 a 50). De LIMITES[4] (at(47)) a LIMITES[5] (at(51)).
// Planos: a cena anterior congela com o sinal de pausa; a pessoa de hoje, de dia, no sofá, pega o celular; o
// celular de perto, com o app PregaAI montando o plano de leitura; o celular desce e uma seta aponta para baixo
// ("o link tá na descrição"); dois cartões, as duas frases que faltam: a igreja com olhares e o cadeado (a principal).
const BLOCO_5 = (() => {
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // A sala de dia: parede clara, janela com o céu, uma planta, o sofá. Chão a partir de y 820.
  function sala(t) {
    let s = rect(-600, -500, 3120, 1400, '#E8DCCB') + rect(-600, 820, 3120, 800, '#B98A62') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#9A6E4A" stroke-width="4" opacity="0.6"/>`;
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="#BFE0F8" ${stk(7)}/><line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>` + cloud(1390 + Math.sin(t * 0.3) * 20, 260, 0.5);
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#C9744A" ${stk(5)}/>` + brilho(1490, 370, 420, 0.25, 'jzGlowW');
    s += `<path d="M 240 820 L 270 690 L 350 690 L 380 820 Z" fill="#C46A3A" ${stk(5)}/>` + [[-30, -120], [10, -150], [40, -110], [-50, -90], [60, -80]].map(([dx, dy], i) => `<ellipse cx="${310 + dx}" cy="${680 + dy * 0.6}" rx="26" ry="60" fill="${i % 2 ? '#6E8A4E' : '#7E9A5A'}" ${stk(4)} transform="rotate(${dx * 0.6} ${310 + dx} ${680 + dy * 0.6})"/>`).join('');
    // o sofá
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

  // ---------------------------------------------------------------- 47. "Mas antes, uma pausa rápida."
  // A última cena do bloco 4 congela, perde a cor e escurece; o sinal de pausa entra no meio com um estalo.
  function scPausa(t) {
    const t0 = LIMITES[4], congela = typeof BLOCO_4 === 'undefined' ? null : BLOCO_4.cenas.find((c) => c.a <= t0 - 0.05 && c.b > t0 - 0.05);
    const k = E.out(prog(t, t0, t0 + 0.35)), ic = EZ.over(prog(t, t0 + 0.15, t0 + 0.45));
    const fundo = congela ? congela.f(t0 - 0.05).svg : '';
    let s = `<g filter="url(#jzSepia)">${fundo}</g>` + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic)})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: s, html: '' };
  }

  // ---------------------------------------------------------------- 48. o celular e o app
  // Plano médio: no sofá, ele tira o celular do bolso e olha; corte para o celular de perto, com o plano montando.
  const T48 = wt(48, 'aplicativo') - 0.2;
  function scSofa(t) {
    const tira = E.inOut(prog(t, at(48), at(48) + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 50, tira), lerp(-120, -236, tira)];
    const L = fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } });
    s += L.tudo;
    return out(cam(s, 1000, 560, 1.15 + 0.08 * prog(t, at(48), T48)), { vig: 0.9 });
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    // a mão segurando o celular grande no centro
    s += `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    s += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    s += celular(960, 470, 2.55, telaApp(t, T48 + 0.1), Math.sin(t * 1.3) * 1.5);
    s += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return out(cam(s, 960, 520, 1 + 0.05 * prog(t, T48, at(49))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 49. "O link tá na descrição."
  // O celular sai por baixo e fica a sala desfocada; uma seta grossa, de traço, aponta para baixo e quica.
  function scLink(t) {
    const t0 = at(49), sai = E.in(prog(t, t0, t0 + 0.3)), seta = pop(t, t0 + 0.2, 0.35), q = Math.abs(Math.sin((t - t0) * 7)) * 22;
    let s = `<g filter="url(#jzBlur7)">${sala(t)}</g>` + rect(-600, -500, 3120, 2100, '#1E2430', 'opacity="0.45"');
    s += celular(960, 470 + 900 * sai, 2.55, telaApp(t, T48 + 0.1));
    s += `<g transform="translate(960 ${f1(560 + q)}) scale(${r3(seta)})"><path d="M -40 -200 L 40 -200 L 40 20 L 110 20 L 0 150 L -110 20 L -40 20 Z" fill="#FFE600" ${stk(10)}/></g>`;
    return out(s, { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 50. "Agora faltam duas frases..."
  // Dois cartões viram de costas para a frente: o primeiro, a igreja com olhos nas janelas ("o pessoal da
  // igreja"); o segundo, o cadeado brilhando ("a principal"), que fica mais pesado e afunda em "a que mais pesa".
  function cartao(x, y, w, h, vira, inner, o = {}) {
    const sx = Math.cos((1 - clamp(vira)) * PI);
    const frente = sx >= 0;
    let g = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${frente ? '#FFF6E8' : '#8E2F45'}" ${stk(8)}/>`;
    if (frente) g += inner; else g += `<circle r="${f1(w * 0.2)}" fill="none" stroke="#E4B750" stroke-width="10"/><text y="${f1(w * 0.09)}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(w * 0.26)}" fill="#E4B750">?</text>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${r3(Math.max(0.02, Math.abs(sx)))} 1)">${g}</g>`;
  }
  const IGREJA = `<path d="M -150 140 L -150 -10 L 0 -130 L 150 -10 L 150 140 Z" fill="#D9CFC0" ${stk(7)}/><rect x="-8" y="-210" width="16" height="80" fill="#E8E2D6" ${stk(4)}/><rect x="-30" y="-186" width="60" height="16" fill="#E8E2D6" ${stk(4)}/>` +
    [-80, 80].map((x) => `<path d="M ${x - 34} 70 L ${x - 34} 0 A 34 34 0 0 1 ${x + 34} 0 L ${x + 34} 70 Z" fill="#FFFFFF" ${stk(5)}/><circle cx="${x + 8}" cy="30" r="13" fill="${OL}"/>`).join('') +
    `<path d="M -40 140 L -40 40 A 40 40 0 0 1 40 40 L 40 140 Z" fill="#6B3E2A" ${stk(5)}/>`;
  const CADEADO = (g) => `<circle r="160" fill="url(#jzGlow)" opacity="${r3(0.5 * g)}"/><path d="M -60 -10 L -60 -60 C -60 -140 60 -140 60 -60 L 60 -10" fill="none" stroke="${OL}" stroke-width="40"/><path d="M -60 -10 L -60 -60 C -60 -140 60 -140 60 -60 L 60 -10" fill="none" stroke="#B8BDC6" stroke-width="22"/>` +
    `<rect x="-96" y="-20" width="192" height="160" rx="24" fill="url(#jzGold)" ${stk(8)}/><circle cx="0" cy="44" r="20" fill="${OL}"/><rect x="-8" y="44" width="16" height="50" rx="4" fill="${OL}"/>`;
  function scDuas(t) {
    const tI = wordTime(50, 'igreja'), tP = wordTime(50, 'principal'), tM = wordTime(50, 'pesa');
    const v1 = E.inOut(prog(t, tI - 0.6, tI - 0.1)), v2 = E.inOut(prog(t, tP - 0.6, tP - 0.1)), pesa = EZ.over(prog(t, tM - 0.1, tM + 0.4));
    const entra = E.out(prog(t, at(50), at(50) + 0.5));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 470, 900, 0.22);
    const r = rng(17);
    for (let i = 0; i < 36; i++) s += `<circle cx="${f1(r() * 1920)}" cy="${f1(r() * 1080 - (t - at(50)) * 10 * r())}" r="${f1(1.5 + r() * 2.5)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.22 * r())}"/>`;
    s += OP(entra, cartao(620, 440 - 40 * (1 - entra), 520, 600, v1, IGREJA, { rot: -3 }));
    s += OP(entra, cartao(1300, 440 + 50 * pesa - 40 * (1 - entra), 520, 600, v2, CADEADO(v2), { rot: 3 }));
    const [tx, ty] = tremor(t, tM, 8, 0.35);
    return out(cam(s, 960, 470, 1 + 0.03 * prog(t, at(50), LIMITES[5]), tx, ty), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[4], b: at(48), f: scPausa, ref: null, cut: true, dark: true },
    { a: at(48), b: T48, f: scSofa, ref: null, cut: true },
    { a: T48, b: at(49), f: scTela, ref: null, cut: true, dark: true },
    { a: at(49), b: at(50), f: scLink, ref: null, cut: true, dark: true },
    { a: at(50), b: LIMITES[5], f: scDuas, ref: null, cut: true, dark: true },
  ];
  const som = [
    [LIMITES[4] + 0.15, 'sugada', 0.3], [LIMITES[4] + 0.3, 'toque', 0.5],
    [at(48) + 0.1, 'pano', 0.35], [at(48) + 0.7, 'toque', 0.4],
    [T48, 'whoosh2', 0.35], [T48 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T48 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(49) + 0.2, 'whoosh2', 0.3],
    [pw(50, 'igreja', -0.5), 'whoosh2', 0.35], [pw(50, 'principal', -0.5), 'whoosh2', 0.35], [pw(50, 'pesa', -0.02), 'tambor', 0.5],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 6
// Bloco 6: a 4ª frase, "o que o pessoal da igreja vai dizer?" (frases 51 a 65). De LIMITES[5] (at(51)) a LIMITES[6] (at(66)).
// Planos: o cartão da 4ª frase; a igreja de hoje (a pessoa de hoje senta no banco e a fileira da frente cochicha);
// Jesus comendo com publicanos e "pecadores" e os religiosos reclamando (Lucas 15:1-2); o religioso de braços cruzados
// e, num giro de câmera, o filho mais velho igual; ele volta do campo ao entardecer e ouve a festa; pergunta a um servo;
// a raiva e o "não quis entrar"; o pai sai pela porta, a memória da corrida e a saída devagar até o mais velho;
// a reclamação ("como um escravo"); a tela dividida (os dois filhos e o trabalho); "esse seu filho"; a resposta do pai;
// "este seu irmão"; a história sem fim (a porta acesa, ele do lado de fora); a igreja de novo e, por último, o pai
// com a mão no ombro do mais velho.
const BLOCO_6 = (() => {
  // ---------------------------------------------------------------- atalhos
  const ctr = (s, cx, cy, z, tx = 0, ty = 0) => cam(s, cx, cy, z, 960 - cx + tx, 540 - cy + ty);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  // ponto do quadro -> coordenadas do boneco (para mirar a mão)
  const local = (o, wx, wy) => { const a = -(o.lean || 0) * PI / 180, dx = wx - o.x, dy = wy - o.y, rx = (dx * Math.cos(a) - dy * Math.sin(a)) / o.s, ry = (dx * Math.sin(a) + dy * Math.cos(a)) / o.s; return [o.flip ? -rx : rx, ry]; };
  const escurece = (op, cor = '#08040A') => (op > 0.004 ? `<rect x="-700" y="-600" width="3320" height="2300" fill="${cor}" opacity="${r3(op)}"/>` : '');
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // os braços cruzados no peito (coordenadas do boneco)
  const CRUZA = { armL: { to: [52, -196], front: true, hand: 'fist' }, armR: { to: [-52, -206], front: true, hand: 'fist' } };
  // face de quem reclama
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.55 * k, 0], [0.55 * k, 0]], curve: -0.35 * k, ...o });

  // ---------------------------------------------------------------- gente da igreja de hoje (roupa comum)
  const IGREJA = (i) => ({ skin: PELE[(i + 2) % 6], hair: ['#2A1D16', '#5A4636', '#9C958C', '#1E1612'][i % 4], hairType: ['short', 'jez', 'short', 'jez'][i % 4],
    earrings: i % 2 === 1, beard: i === 2, beardLen: 4, robe: ['#6E7A8A', '#A0526A', '#5E6B4C', '#8A6A9A'][i % 4], sleeve: ['#5E6878', '#8A465A', '#4E5A40', '#765A84'][i % 4], shoe: '#2A2A2A' });

  // ---------------------------------------------------------------- cenários
  // A igreja de hoje, vista do altar para os bancos: parede clara, janelas altas com luz, uma cruz simples de madeira.
  function igreja(t) {
    let s = rect(-500, -400, 2920, 1900, '#EDE3D2');
    s += rect(-500, -400, 2920, 260, '#D9CBB2') + `<line x1="-500" y1="-140" x2="2420" y2="-140" ${stk(6)}/>`;
    [140, 560, 1360, 1780].forEach((x) => {
      s += `<path d="M ${x - 80} 470 L ${x - 80} 40 A 80 80 0 0 1 ${x + 80} 40 L ${x + 80} 470 Z" fill="#CFE4F2" ${stk(7)}/><line x1="${x}" y1="-40" x2="${x}" y2="470" stroke="${OL}" stroke-width="5"/><line x1="${x - 80}" y1="230" x2="${x + 80}" y2="230" stroke="${OL}" stroke-width="5"/>`;
      s += `<path d="M ${x - 76} 60 L ${x + 76} 60 L ${x + 230} 1300 L ${x - 330} 1300 Z" fill="url(#jzBeam)" opacity="0.35"/>`;
    });
    // a cruz simples na parede do fundo
    s += `<rect x="938" y="40" width="44" height="300" rx="6" fill="#8A5A33" ${stk(6)}/><rect x="870" y="110" width="180" height="40" rx="6" fill="#8A5A33" ${stk(6)}/>`;
    s += rect(-500, 520, 2920, 1000, '#C9B08A') + `<line x1="-500" y1="520" x2="2420" y2="520" ${stk(6)}/>`;
    return s;
  }
  // banco de madeira: o encosto cobre quem está sentado atrás dele. topo: y do alto do encosto.
  function banco(x0, x1, topo, alto = 1100) {
    return `<rect x="${x0}" y="${topo}" width="${x1 - x0}" height="${alto}" rx="10" fill="#8A5A33" ${stk(7)}/><rect x="${x0 + 14}" y="${topo + 10}" width="${x1 - x0 - 28}" height="14" rx="6" fill="#A8743F"/>` +
      `<line x1="${x0}" y1="${topo + 70}" x2="${x1}" y2="${topo + 70}" stroke="#6B4426" stroke-width="5"/>`;
  }
  // Casa do pai à noite, com o pé em (x, base): paredes de pedra clara, teto plano, porta em arco e duas janelas.
  // o: porta (0 a 1: a luz que sai), festa (0 a 1: sombras dançando nas janelas), notas (0 a 1)
  function casaPai(t, x, base, s, o = {}) {
    const P = (dx, dy) => `${f1(x + dx * s)} ${f1(base + dy * s)}`;
    const luz = o.porta ?? 1, festa = o.festa ?? 1;
    let g = brilho(x, base - 220 * s, 900 * s, 0.35 * luz + 0.15 * festa);
    g += `<path d="M ${P(-420, 0)} L ${P(-420, -420)} L ${P(420, -420)} L ${P(420, 0)} Z" fill="#8E7A66" ${stk(8 * s)}/>`;
    g += `<path d="M ${P(-450, -420)} L ${P(450, -420)} L ${P(450, -380)} L ${P(-450, -380)} Z" fill="#6E5A48" ${stk(7 * s)}/>`;
    const r = rng(17);
    for (let i = 0; i < 18; i++) { const bx = -390 + r() * 760, by = -380 + r() * 340; g += `<rect x="${f1(x + bx * s)}" y="${f1(base + by * s)}" width="${f1(70 * s)}" height="${f1(34 * s)}" rx="${f1(6 * s)}" fill="#7E6A56" opacity="0.6"/>`; }
    // as janelas: luz quente e sombras de gente dançando
    [-250, 250].forEach((dx, k) => {
      const jx = x + dx * s, jy = base - 270 * s, id = 'b6j' + (UID++);
      g += `<clipPath id="${id}"><rect x="${f1(jx - 75 * s)}" y="${f1(jy - 70 * s)}" width="${f1(150 * s)}" height="${f1(140 * s)}" rx="${f1(10 * s)}"/></clipPath>`;
      g += `<rect x="${f1(jx - 75 * s)}" y="${f1(jy - 70 * s)}" width="${f1(150 * s)}" height="${f1(140 * s)}" rx="${f1(10 * s)}" fill="#FFD98A"/>`;
      g += `<g clip-path="url(#${id})">`;
      for (let d = 0; d < 3; d++) {
        const ph = t * 6 + d * 2.1 + k, bx = jx + (-50 + d * 50 + Math.sin(ph * 0.5) * 16) * s, by = jy + (40 - Math.abs(Math.sin(ph)) * 18 * festa) * s;
        g += `<circle cx="${f1(bx)}" cy="${f1(by - 70 * s)}" r="${f1(16 * s)}" fill="#6A3A22" opacity="${r3(0.55 * festa)}"/><rect x="${f1(bx - 18 * s)}" y="${f1(by - 54 * s)}" width="${f1(36 * s)}" height="${f1(90 * s)}" rx="${f1(14 * s)}" fill="#6A3A22" opacity="${r3(0.55 * festa)}"/>`;
        g += `<line x1="${f1(bx - 16 * s)}" y1="${f1(by - 40 * s)}" x2="${f1(bx - (34 + 14 * Math.sin(ph)) * s)}" y2="${f1(by - (80 + 20 * Math.sin(ph)) * s)}" stroke="#6A3A22" stroke-width="${f1(10 * s)}" stroke-linecap="round" opacity="${r3(0.55 * festa)}"/>`;
      }
      g += `</g><rect x="${f1(jx - 75 * s)}" y="${f1(jy - 70 * s)}" width="${f1(150 * s)}" height="${f1(140 * s)}" rx="${f1(10 * s)}" fill="none" ${stk(7 * s)}/>`;
    });
    // a porta em arco, aberta, com a luz da festa
    const pd = `M ${P(-90, 0)} L ${P(-90, -190)} A ${f1(90 * s)} ${f1(90 * s)} 0 0 1 ${P(90, -190)} L ${P(90, 0)} Z`;
    g += `<path d="${pd}" fill="#2A1A14" ${stk(7 * s)}/><path d="${pd}" fill="#FFE3A0" opacity="${r3(luz)}"/>`;
    if (luz > 0.05) g += `<path d="M ${P(-90, 0)} L ${P(90, 0)} L ${P(330, 260)} L ${P(-330, 260)} Z" fill="#FFD98A" opacity="${r3(0.35 * luz)}"/>`;
    if ((o.notas ?? 1) > 0) g += notas(x + 260 * s, base - 380 * s, t, o.notas ?? 1, 5) + notas(x - 280 * s, base - 380 * s, t + 1.3, (o.notas ?? 1) * 0.8, 4);
    return g;
  }
  // a noite do lado de fora da casa (céu, morros, chão)
  function noiteFora(t, o = {}) {
    let s = ceu('noite', t, { luaX: o.luaX ?? 300, luaY: 170, yMax: 520 });
    s += hills(620, 50, 0.003, 61, '#2A2330', 0, -700, 2620) + hills(680, 30, 0.005, 63, '#241E2A', 0, -700, 2620);
    s += rect(-700, 700, 3320, 900, '#3A2E28') + `<line x1="-700" y1="700" x2="2620" y2="700" ${stk(6)}/>`;
    return s;
  }
  // o campo ao entardecer (o mais velho volta do trabalho)
  function campoTarde(t, o = {}) {
    let s = ceu('tarde', t, { solX: o.solX ?? 1650, solY: 360 });
    s += hills(600, 60, 0.0028, 71, '#C8A47C', 0, -700, 2620) + hills(650, 40, 0.004, 73, '#B48E66', 0, -700, 2620);
    s += rect(-700, 680, 3320, 900, '#A88A5A') + `<line x1="-700" y1="680" x2="2620" y2="680" ${stk(6)}/>`;
    const r = rng(77);
    for (let i = 0; i < 9; i++) { const y = 720 + i * 46; s += `<path d="M -700 ${y} Q 960 ${y - 20} 2620 ${y}" stroke="#8E7048" stroke-width="${f1(4 + i)}" fill="none" opacity="0.5"/>`; }
    for (let i = 0; i < 26; i++) { const x = -600 + r() * 3100, y = 700 + r() * 420; s += `<path d="M ${f1(x)} ${f1(y)} q 4 -22 0 -36 M ${f1(x + 8)} ${f1(y)} q 6 -18 12 -30" stroke="#6E5A34" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // enxada na mão (prop do braço): cabo comprido e lâmina
  const enxada = (ang = 0) => (x, y, a) => {
    const b = a + ang, cx = Math.cos(b), sy = Math.sin(b), x1 = x + cx * 150, y1 = y + sy * 150, x0 = x - cx * 90, y0 = y - sy * 90;
    return `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="#9A6A3A" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M ${f1(x1)} ${f1(y1)} l ${f1(-sy * 50 + cx * 8)} ${f1(cx * 50 + sy * 8)} l ${f1(cx * 34)} ${f1(sy * 34)} Z" fill="#8A8A90" ${stk(5)}/>`;
  };

  // ================================================================ 51. o cartão da 4ª frase
  const scCartao = (t) => capitulo(t, at(51), 4, 'O que o pessoal da | igreja vai dizer?');

  // ================================================================ 52 e 65. a igreja de hoje
  // a fileira do fundo (A, topo do banco em y 600) e a da frente (B, topo em y 800)
  const RA = 600, SA = 0.6, RB = 800, SB = 0.82;
  function cenaIgreja(t, o) {
    let s = igreja(t);
    // fileira A: dois desconhecidos e a pessoa de hoje
    s += fig({ x: 380, y: RA + 240 * SA, s: SA, c: IGREJA(3), t, face: { blink: piscar(t, 3), look: [0.2, 0] } }).tudo;
    s += fig({ x: 640, y: RA + 240 * SA, s: SA, c: IGREJA(2), t, face: { blink: piscar(t, 4), look: [0.1, 0] } }).tudo;
    const hx = o.hx, hy = RA + lerp(110, 240, o.senta) * SA;
    const hoje = fig({ x: hx, y: hy, s: SA, c: HOJE, t, walk: o.andando ? t * 9 : null, flip: o.andando, lean: o.andando ? 3 : 0,
      face: { blink: piscar(t, 1), look: o.hojeLook || [-0.2, 0.3], brow: [[-0.4, 0.3], [-0.4, 0.3]], curve: -0.25, lid: 0.15 } });
    s += hoje.tudo;
    s += banco(-300, 2220, RA);
    // fileira B: três pessoas da igreja, que se viram para olhar e cochicham
    const v = o.vira, c = o.cochicha;
    const P1 = { x: 620, y: RB + 240 * SB, s: SB }, P2 = { x: 940, y: RB + 240 * SB, s: SB }, P3 = { x: 1290, y: RB + 240 * SB, s: SB };
    const a1 = fig({ ...P1, c: IGREJA(1), t, lean: 8 * c, hx: 10 * c, tilt: lerp(0, 9, c) + lerp(0, -6, v),
      face: { blink: piscar(t, 6), look: L2([0, 0], [0.85, -0.55], Math.max(v, c * 0.3)), brow: [[0.25 * v, 0.1], [-0.2 * v, 0.5 * v]], smirk: 0.6 * c, open: c > 0.3 ? 0.25 + 0.2 * Math.abs(Math.sin(t * 16)) : 0 },
      armR: c > 0.02 ? { to: L2([108, -128], [52, -360], c), front: true, hand: 'open' } : null });
    const a2 = fig({ ...P2, c: IGREJA(0), t, tilt: lerp(0, -7, c), hx: -6 * c,
      face: { blink: piscar(t, 7), look: L2([0, 0], [0.75, -0.6], v), brow: [[-0.1, 0.4 * v], [0.3 * v, 0.2]], curve: lerp(0, -0.2, v) } });
    const a3 = fig({ ...P3, c: IGREJA(2), t, tilt: lerp(0, 6, v),
      face: { blink: piscar(t, 8), look: L2([0, 0], [-0.1, -0.85], v), brow: [[0.4 * v, 0], [0.4 * v, 0]], curve: -0.3 * v, lid: 0.25 * v },
      ...(v > 0.5 ? CRUZA : {}) });
    s += a1.tudo + a2.tudo + a3.tudo;
    s += banco(-300, 2220, RB);
    return s;
  }
  function scIgreja(t) {
    const T0 = at(52), tOl = wt(52, 'olhares') - 0.1, tCo = wt(52, 'cochichar') - 0.1, tSe = wt(52, 'sentar') - 0.15;
    const anda = E.inOut(prog(t, T0, tSe)), senta = E.inOut(prog(t, tSe, tSe + 0.6));
    const hx = lerp(-200, 1480, anda);
    const s = cenaIgreja(t, { hx, senta, andando: anda > 0.01 && anda < 0.99, vira: E.inOut(prog(t, tOl, tOl + 0.45)), cochicha: E.inOut(prog(t, tCo, tCo + 0.4)), hojeLook: [lerp(0.6, -0.3, senta), lerp(0, 0.4, senta)] });
    const u = prog(t, T0, at(53));
    return out(ctr(s, lerp(960, 1060, E.inOut(u)), lerp(520, 600, E.inOut(u)), zl(E.inOut(u), 1.0, 1.18)), { vig: 1.05 });
  }
  function scIgrejaFim(t) {
    const T0 = at(65), tTo = wt(65, 'torto') - 0.1;
    const v = 1, c = E.inOut(prog(t, tTo, tTo + 0.4));
    const s = cenaIgreja(t, { hx: 1480, senta: 1, andando: false, vira: v, cochicha: c, hojeLook: [-0.1, 0.55] });
    const u = prog(t, T0, sub(65, 1)[0]);
    return out(ctr(s, lerp(1150, 1300, u), lerp(520, 470, u), zl(E.inOut(u), 1.35, 1.6)), { vig: 1.15 });
  }

  // ================================================================ 53. Jesus come com eles; os religiosos reclamam (Lucas 15:1-2)
  function patio(t) {
    let s = ceu('dia', t, { nuvens: true });
    s += hills(560, 40, 0.003, 91, '#D8C49C', 0, -700, 2620);
    // muro de casa e uma figueira
    s += rect(-700, 360, 3320, 380, '#D9C2A0') + `<line x1="-700" y1="360" x2="2620" y2="360" ${stk(6)}/>`;
    const r = rng(93);
    for (let i = 0; i < 24; i++) s += `<rect x="${f1(-600 + r() * 3000)}" y="${f1(380 + r() * 320)}" width="80" height="36" rx="7" fill="#C8AE88" opacity="0.6"/>`;
    s += rect(-700, 740, 3320, 900, '#CDB38E') + `<line x1="-700" y1="740" x2="2620" y2="740" ${stk(6)}/>`;
    return s;
  }
  const mesa = (x, y, s) => `<rect x="${f1(x - 300 * s)}" y="${f1(y - 40 * s)}" width="${f1(600 * s)}" height="${f1(40 * s)}" rx="${f1(10 * s)}" fill="#8A5A33" ${stk(6 * s)}/>` +
    `<rect x="${f1(x - 270 * s)}" y="${f1(y)}" width="${f1(540 * s)}" height="${f1(70 * s)}" fill="#5A3A22" ${stk(6 * s)}/>` + paes(x - 120 * s, y - 40 * s, 0.9 * s, 3) + jar(x + 150 * s, y - 40 * s, 0.7 * s) + tacaSvg(x + 40 * s, y - 40 * s, 0.8 * s);
  function scComem(t) {
    const T0 = at(53), tRe = wt(53, 'religiosos') - 0.15;
    let s = patio(t);
    const ri = E.inOut(prog(t, T0 + 0.2, T0 + 1.2));
    // Jesus no meio, de pé, com o pão na mão; publicanos e "pecadores" em volta, rindo e comendo
    const J = { x: 760, y: 900, s: 0.95 };
    const pao = EZ.over(prog(t, T0 + 0.3, T0 + 0.8));
    const jesus = fig({ ...J, c: JESUS, t, bob: Math.sin(t * 1.8) * 2,
      face: { blink: piscar(t, 2), look: [lerp(-0.4, 0.3, ri), 0.1], curve: 0.45, eyes: Math.sin(t * 0.9) > 0.6 ? 'feliz' : null },
      armR: { to: L2([108, -128], [150, -250], pao), hand: 'mitt', prop: (x, y) => paoSvg(x + 10, y - 18, 0.55) }, armL: { to: [-112, -150] } });
    const P = [[330, 860, 0.8, 0], [520, 920, 0.88, 1], [1010, 920, 0.88, 2], [1200, 870, 0.78, 3]];
    let gente = '';
    P.forEach(([x, y, sc, i]) => {
      const rindo = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
      gente += fig({ x, y, s: sc, c: PECADOR(i), t, flip: x > J.x, bob: -Math.abs(Math.sin(t * 4 + i)) * 4 * rindo,
        face: { blink: piscar(t, 10 + i), look: [x < J.x ? 0.6 : -0.6, 0.1], curve: 0.5, open: 0.25 * rindo, eyes: rindo > 0.85 ? 'feliz' : null },
        armR: i % 2 ? { to: [70, -330], front: true, prop: (hx, hy) => paoSvg(hx, hy - 14, 0.45) } : null }).tudo;
    });
    s += gente + jesus.tudo + mesa(760, 1010, 0.95);
    // os religiosos à direita, de braços cruzados, cochichando entre si
    const rl = E.inOut(prog(t, tRe, tRe + 0.4));
    [[1460, 880, 0.8, 0], [1630, 900, 0.84, 1]].forEach(([x, y, sc, i]) => {
      s += fig({ x, y, s: sc, c: RELIGIOSO(i), t, flip: true, tilt: i ? -6 * rl : 6 * rl,
        face: bravo(t, 20 + i, 0.4 + 0.6 * rl, { look: [i ? 0.5 : 0.9, 0.1] }), ...CRUZA }).tudo;
    });
    const u = prog(t, T0, tRe + 0.6);
    return out(ctr(s, lerp(860, 1180, E.inOut(prog(t, tRe - 0.4, tRe + 0.8))), 600, zl(E.inOut(u), 1.08, 1.12)), { vig: 1 });
  }
  function scReclamam(t) {
    const T0 = wt(53, 'Este') - 0.3, tQ = wt(53, 'Este'), tPe = wt(53, 'pecadores');
    let s = patio(t) + escurece(0.08, '#3A2010');
    // de perto: o que fala aponta para o lado de Jesus (fora do quadro, à esquerda); o outro concorda
    const A = { x: 820, y: 1080, s: 1.25 }, B = { x: 1260, y: 1110, s: 1.15 };
    const ap = EZ.over(prog(t, tPe - 0.25, tPe + 0.1));
    const fala = falaEntre(t, tQ, fim(53));
    s += fig({ ...B, c: RELIGIOSO(1), t, flip: true, tilt: -5, face: bravo(t, 31, 0.8, { look: [-0.7, 0.1], lid: 0.3 }), ...CRUZA }).tudo;
    s += fig({ ...A, c: RELIGIOSO(0), t, tilt: 4, lean: -3 * ap,
      face: bravo(t, 30, 1, { look: [-0.85, 0], open: fala, lid: 0.2 }),
      armR: { to: [100, -200] }, armL: { to: L2([-110, -140], [-240, -300], ap), hand: ap > 0.3 ? 'point' : 'mitt' } }).tudo;
    return out(ctr(s, 1000, 600, 1.0 + 0.05 * prog(t, T0, at(54))), { vig: 1.2 });
  }

  // ================================================================ 54. parecido com eles: o religioso de braços cruzados e o mais velho
  function scParecido(t) {
    const T0 = at(54), tGi = sub(54, 2)[0] - 0.35, giro = E.inOut(prog(t, tGi, tGi + 0.4)), vel = Math.sin(giro * PI);
    // à esquerda do "mundo", o religioso no pátio; à direita (x + 2000), o mais velho no campo, na mesma pose
    let esq = patio(t) + fig({ x: 960, y: 960, s: 1.15, c: RELIGIOSO(0), t, face: bravo(t, 40, 0.8, { look: [0.3, 0.05] }), ...CRUZA }).tudo;
    let dir = campoTarde(t, { solX: 1500 }) + fig({ x: 960, y: 960, s: 1.15, c: IRMAO, t, face: bravo(t, 41, 0.7, { look: [-0.3, 0.05] }), ...CRUZA }).tudo;
    const dx = -2200 * giro, idC = 'b6c' + (UID++);
    const clip = `<clipPath id="${idC}"><rect x="-20" y="-20" width="1960" height="1120"/></clipPath>`;
    let s = clip + `<g transform="translate(${f1(dx)} 0)"><g clip-path="url(#${idC})">${esq}</g></g><g transform="translate(${f1(dx + 2200)} 0)"><g clip-path="url(#${idC})">${dir}</g></g>`;
    if (vel > 0.05) s = `<g filter="url(#jzBlurH)" opacity="${r3(1)}">${s}</g>`;
    return out(ctr(s, 960, 560, 1.0 + 0.04 * prog(t, T0, at(55))), { vig: 1 });
  }

  // ================================================================ 55. ele volta do campo e ouve a música
  function scVolta(t) {
    const T0 = at(55), tOu = wt(55, 'ouviu') - 0.1, para = E.inOut(prog(t, tOu - 0.2, tOu + 0.2));
    let s = campoTarde(t, { solX: 1700 });
    s += `<g opacity="0.95">${casaPai(t, 420, 700, 0.62, { porta: 0.6, festa: 1, notas: clamp(prog(t, tOu - 0.6, tOu)) })}</g>`;
    const anda = prog(t, T0, tOu), x = lerp(1500, 1080, anda);
    const ir = fig({ x, y: 900, s: 0.9, c: IRMAO, t, walk: para < 0.98 ? t * 8 : null, flip: true, tilt: lerp(0, -8, para),
      face: { blink: piscar(t, 42), look: [lerp(-0.2, -0.9, para), lerp(0.1, -0.2, para)], brow: [[-0.2 * para, 0.4 * para], [-0.2 * para, 0.4 * para]], open: 0 },
      armR: { to: [60, -330], hand: 'mitt', prop: enxada(1.6) } });
    s += ir.tudo;
    return out(ctr(s, lerp(1150, 900, prog(t, T0, at(56))), 560, zl(prog(t, T0, at(56)), 1.0, 1.08)), { vig: 1.05 });
  }

  // ================================================================ 56. pergunta a um servo
  function scServo(t) {
    const T0 = at(56), tE = sub(56, 1)[0], tFe = wt(56, 'festa');
    let s = noiteFora(t, { luaX: 1650 });
    s += casaPai(t, 960, 700, 0.75, { porta: 0.8, festa: 1 });
    const fSv = falaEntre(t, tE, fim(56)), fIr = falaEntre(t, seg(56), sub(56, 0)[1]);
    const sv = fig({ x: 1300, y: 940, s: 0.95, c: SERVO(1), t, flip: true, bob: -Math.abs(Math.sin(t * 5)) * 3,
      face: { blink: piscar(t, 50), look: [-0.7, 0], curve: 0.55, open: fSv },
      armL: { to: [-230, -330], hand: 'open', front: true } });
    const zang = E.inOut(prog(t, tFe - 0.2, tFe + 0.4));
    const ir = fig({ x: 640, y: 950, s: 1.0, c: IRMAO, t,
      face: { blink: piscar(t, 51), look: [0.7, lerp(0, 0.15, zang)], open: fIr, brow: [[0.6 * zang, 0], [0.6 * zang, 0]], curve: lerp(0, -0.45, zang), lid: 0.2 * zang },
      armR: { to: [96, -150], prop: enxada(1.5) } });
    s += sv.tudo + ir.tudo;
    return out(ctr(s, 970, 610, 1.15 + 0.06 * prog(t, T0, at(57))), { vig: 1.2 });
  }

  // ================================================================ 57. "não quis entrar"
  function scRaiva(t) {
    const T0 = at(57), tNa = wt(57, 'não') - 0.05, vira = E.inOut(prog(t, tNa, tNa + 0.45));
    let s = noiteFora(t, { luaX: 1700 });
    s += casaPai(t, 400, 760, 0.85, { porta: 1, festa: 1 });
    s += escurece(0.25, '#0A0612');
    const ir = fig({ x: 1180, y: 1180, s: 1.5, c: IRMAO, t, flip: vira > 0.5, tilt: lerp(-4, 3, vira),
      face: { blink: piscar(t, 60), look: [lerp(-0.6, 0.3, vira), 0.1], brow: [[0.8, 0], [0.8, 0]], curve: -0.55, lid: 0.25 },
      ...(vira > 0.5 ? CRUZA : { armL: { to: [-100, -110], hand: 'fist' }, armR: { to: [100, -110], hand: 'fist' } }) });
    s += ir.tudo;
    const [tx, ty] = tremor(t, tNa + 0.1, 6, 0.3);
    return out(ctr(s, 1080, 560, 1.0 + 0.05 * prog(t, T0, at(58)), tx, ty), { vig: 1.4 });
  }

  // ================================================================ 58. o pai sai pela segunda vez
  function scPaiSai(t) {
    const T0 = at(58), sai = E.inOut(prog(t, T0 + 0.2, T0 + 1.6));
    let s = noiteFora(t, { luaX: 1600 });
    s += casaPai(t, 960, 760, 1.0, { porta: 1, festa: 1, notas: 0.7 });
    const pai = fig({ x: 960, y: lerp(740, 900, sai), s: lerp(0.78, 0.95, sai), c: PAI, t, walk: sai < 0.98 ? t * 7 : null,
      face: { blink: piscar(t, 70), look: [0.5, 0.1], brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: 0.05 } });
    s += pai.tudo;
    return out(ctr(s, 960, 560, 1.12), { vig: 1.2 });
  }
  function scMemoriaCorre(t) {
    const t0 = wt(58, 'Saiu') - 0.2, k = prog(t, t0, wt(58, 'Agora') - 0.2);
    let s = ceu('dia', t) + hills(600, 50, 0.003, 101, '#CDB98E', 0, -700, 2620) + rect(-700, 700, 3320, 900, '#D9BE90');
    s += `<path d="M -700 1000 C 300 900 900 780 2620 720" stroke="#C6A574" stroke-width="140" fill="none"/>`;
    const px = lerp(300, 1050, E.inOut(k));
    s += fig({ x: px, y: 880, s: 0.85, c: PAI, t, walk: t * 16, lean: 12, cloakWind: 0.6,
      face: { look: [0.8, 0], open: 0.35, brow: [[-0.4, 0.5], [-0.4, 0.5]] },
      armL: { to: [60, -260] }, armR: { to: [210, -300], hand: 'open', front: true } }).tudo;
    s += fig({ x: 1560, y: 820, s: 0.62, c: FILHO_TRAPO, t, face: { look: [-0.6, 0.1], lid: 0.3, curve: -0.2 } }).tudo;
    return memoria(ctr(s, 960, 560, 1.05), t, t0);
  }
  function scPaiVai(t) {
    const T0 = wt(58, 'Agora') - 0.2, anda = E.inOut(prog(t, T0, at(59) - 0.1));
    let s = noiteFora(t, { luaX: 1700 });
    s += casaPai(t, 1500, 760, 0.8, { porta: 1, festa: 1, notas: 0.6 });
    const pai = fig({ x: lerp(1380, 900, anda), y: 920, s: 0.95, c: PAI, t, flip: true, walk: anda < 0.98 ? t * 5 : null,
      face: { blink: piscar(t, 71), look: [-0.7, 0.1], brow: [[-0.35, 0.35], [-0.35, 0.35]], curve: 0 } });
    const ir = fig({ x: 420, y: 930, s: 0.98, c: IRMAO, t, face: { blink: piscar(t, 72), look: [-0.3, 0.1], brow: [[0.6, 0], [0.6, 0]], curve: -0.4 }, ...CRUZA });
    s += escurece(0.15, '#0A0612') + ir.tudo + pai.tudo;
    return out(ctr(s, lerp(1000, 760, anda), 570, 1.08), { vig: 1.25 });
  }

  // ================================================================ 59. "como um escravo"
  function scReclama(t) {
    const T0 = at(59), tQ = wt(59, 'todos'), tEs = wt(59, 'escravo'), tNu = wt(59, 'nunca');
    let s = noiteFora(t, { luaX: 1750 }) + casaPai(t, 1650, 740, 0.7, { porta: 1, festa: 1, notas: 0.5 });
    const fala = falaEntre(t, tQ, fim(59)), bate = EZ.over(prog(t, tEs - 0.15, tEs + 0.15)), conta = E.inOut(prog(t, tNu - 0.1, tNu + 0.3));
    const ir = fig({ x: 760, y: 1050, s: 1.25, c: IRMAO, t, tilt: 3 - 6 * bate,
      face: { blink: piscar(t, 80), look: [0.6, 0], open: fala, brow: [[0.7, 0.1], [0.7, 0.1]], curve: -0.4 },
      armL: { to: L2([-110, -140], [-20, -230], bate), hand: 'fist', front: bate > 0.5 },
      armR: { to: L2([110, -150], [210, -330], conta), hand: conta > 0.4 ? 'point' : 'mitt' } });
    const pai = fig({ x: 1380, y: 1030, s: 1.1, c: PAI, t, flip: true,
      face: { blink: piscar(t, 81), look: [-0.7, 0.1], brow: [[-0.4, 0.3], [-0.4, 0.3]], curve: -0.05, lid: 0.15 } });
    s += escurece(0.12) + pai.tudo + ir.tudo;
    return out(ctr(s, lerp(900, 1000, prog(t, T0, at(60))), 600, 1.12), { vig: 1.25 });
  }

  // ================================================================ 60. os dois filhos: trabalho e pagamento (tela dividida)
  function painelIrmao(t) {
    let s = ceu('dia', t, { nuvens: false }) + `<circle cx="1500" cy="160" r="90" fill="#FFF3C4"/>` + rect(-700, 640, 3320, 900, '#A88A5A');
    const sw = Math.sin(t * 4), golpe = Math.max(0, sw);
    s += fig({ x: 960, y: 940, s: 1.05, c: IRMAO, t, lean: 6 * golpe, bob: 6 * golpe,
      face: { blink: piscar(t, 90), look: [0.2, 0.6], brow: [[0.3, 0], [0.3, 0]], curve: -0.3, sweat: true, t },
      armR: { to: L2([120, -330], [150, -90], golpe), prop: enxada(lerp(-1.3, 0.6, golpe)) }, armL: { to: L2([40, -300], [60, -120], golpe), front: true } }).tudo;
    return s;
  }
  function painelNovo(t, tEm) {
    let s = ceu('tarde', t, { solX: 1500 }) + hills(600, 50, 0.003, 111, '#C8A47C', 0, -700, 2620) + rect(-700, 680, 3320, 900, '#B49A6E');
    const fala = falaEntre(t, tEm - 0.4, tEm + 0.6);
    s += fig({ x: 960, y: 940, s: 1.05, c: FILHO_TRAPO, t, walk: t * 5, lean: 5,
      face: { blink: piscar(t, 91), look: [0.1, 0.65], lid: 0.35, curve: -0.3, open: fala, brow: [[-0.5, 0.4], [-0.5, 0.4]] },
      armL: { to: [-80, -150] }, armR: { to: [80, -150] } }).tudo;
    return s;
  }
  function scDivide(t) {
    const T0 = at(60), tSp = sub(60, 1)[0] - 0.1, tEm = wt(60, 'empregado'), tPa = wt(60, 'Parece') - 0.1, tPg = wt(60, 'pagamento') - 0.1;
    const div = E.inOut(prog(t, tSp, tSp + 0.5));
    const xm = lerp(1920, 960, div);
    const idA = 'b6dA' + (UID++), idB = 'b6dB' + (UID++);
    let s = `<clipPath id="${idA}"><rect x="-10" y="-10" width="${f1(xm + 10)}" height="1100"/></clipPath><clipPath id="${idB}"><rect x="${f1(xm)}" y="-10" width="1940" height="1100"/></clipPath>`;
    s += `<g clip-path="url(#${idA})"><g transform="translate(${f1(lerp(0, -480, div))} 0)">${painelIrmao(t)}</g></g>`;
    if (div > 0.01) s += `<g clip-path="url(#${idB})"><g transform="translate(${f1(lerp(960, 480, div))} 0)">${painelNovo(t, tEm)}</g></g>`;
    if (div > 0.01) s += `<line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" stroke="#F6EEDC" stroke-width="14"/><line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" ${stk(4)}/>`;
    // "trabalho e pagamento": uma moeda cai na linha do meio
    const pg = prog(t, tPg, tPg + 0.5), apaga = E.inOut(prog(t, tPa, tPa + 0.4));
    s += escurece(0.18 * apaga, '#1A1008');
    if (pg > 0) s += moeda(xm, lerp(-80, 470, EZ.over(pg)), 3.2, 0.5 * pg) + brilhoEstrela(xm + 60, 410, 1.1, Math.sin(pg * PI));
    return out(s, { vig: 1.1 });
  }

  // ================================================================ 61. "esse seu filho"
  function scEsseFilho(t) {
    const T0 = at(61), tQ = wt(61, 'esse'), tIr = sub(61, 2)[0] - 0.1, close = tIr;
    if (t < close) {
      let s = noiteFora(t, { luaX: 300 }) + casaPai(t, 1500, 740, 0.85, { porta: 1, festa: 1 });
      // na porta acesa, o mais novo de roupa nova (pequeno, de longe)
      s += fig({ x: 1500, y: 735, s: 0.4, c: FILHO_FESTA, t, bob: -Math.abs(Math.sin(t * 5)) * 4, face: { curve: 0.5, eyes: 'feliz' } }).tudo;
      const ap = EZ.over(prog(t, tQ - 0.25, tQ + 0.1)), fala = falaEntre(t, tQ, sub(61, 1)[1]);
      s += fig({ x: 760, y: 1040, s: 1.2, c: IRMAO, t, face: { blink: piscar(t, 100), look: [0.8, -0.1], open: fala, brow: [[0.75, 0], [0.75, 0]], curve: -0.5 },
        armR: { to: L2([110, -140], [250, -310], ap), hand: ap > 0.3 ? 'point' : 'mitt' }, armL: { to: [-104, -140], hand: 'fist' } }).tudo;
      s += fig({ x: 300, y: 1030, s: 1.05, c: PAI, t, face: { blink: piscar(t, 101), look: [0.8, 0], brow: [[-0.35, 0.3], [-0.35, 0.3]] } }).tudo;
      return out(ctr(s, 980, 580, 1.05), { vig: 1.2 });
    }
    // de perto: ele vira o rosto, a boca apertada
    let s = noiteFora(t, { luaX: 1700 }) + escurece(0.2);
    const vira = E.inOut(prog(t, close, close + 0.4));
    s += fig({ x: 960, y: 1300, s: 1.9, c: IRMAO, t, tilt: lerp(0, -9, vira),
      face: { blink: piscar(t, 102), look: [lerp(0.5, -0.9, vira), 0.2], brow: [[0.8, 0], [0.8, 0]], curve: -0.6, lid: 0.35 } }).tudo;
    return out(ctr(s, 960, 560, 1.0 + 0.04 * prog(t, close, at(62))), { vig: 1.4 });
  }

  // ================================================================ 62. "Meu filho, você está sempre comigo, e tudo o que tenho é seu"
  function scTudoSeu(t) {
    const T0 = at(62), tQ = wt(62, 'Meu'), tTu = wt(62, 'tudo') - 0.15, abre = E.inOut(prog(t, tTu, tTu + 0.5));
    let s = noiteFora(t, { luaX: 1500 });
    s += casaPai(t, 360, 720, 0.6, { porta: 1, festa: 1, notas: 0.5 });
    const P = { x: 820, y: 1060, s: 1.25 }, I = { x: 1420, y: 1080, s: 1.22 };
    const ombro = local(P, I.x - 84 * I.s, I.y - 292 * I.s + 10);
    const fala = falaEntre(t, tQ, fim(62));
    const pai = fig({ ...P, c: PAI, t, tilt: -4,
      face: { blink: piscar(t, 110), look: [0.6, 0], open: fala, curve: 0.35, brow: [[-0.35, 0.3], [-0.35, 0.3]] },
      armR: { to: ombro, hand: 'open', front: true }, armL: { to: L2([-104, -140], [-250, -300], abre), hand: abre > 0.3 ? 'open' : 'mitt' } });
    const ir = fig({ ...I, c: IRMAO, t, flip: true, face: { blink: piscar(t, 111), look: [-0.4, 0.3], brow: [[0.4 - 0.4 * abre, 0.2 * abre], [0.4 - 0.4 * abre, 0.2 * abre]], curve: lerp(-0.45, -0.15, abre) }, ...CRUZA });
    s += escurece(0.1) + ir.tudo + pai.tudo;
    return out(ctr(s, lerp(1020, 900, abre), 580, lerp(1.12, 1.02, abre)), { vig: 1.2 });
  }

  // ================================================================ 63. "este seu irmão estava morto e voltou à vida"
  function scSeuIrmao(t) {
    const T0 = at(63), tQ = wt(63, 'este'), tVo = wt(63, 'voltou') - 0.1, ap = EZ.over(prog(t, tQ - 0.2, tQ + 0.15));
    let s = noiteFora(t, { luaX: 300 }) + casaPai(t, 1450, 740, 0.85, { porta: 1, festa: 1 });
    const luz = clamp(prog(t, tVo, tVo + 0.6));
    s += brilho(1450, 640, 300, 0.4 * luz, 'jzGlowW');
    s += fig({ x: 1450, y: 735, s: 0.4, c: FILHO_FESTA, t, bob: -Math.abs(Math.sin(t * 5)) * 4, face: { curve: 0.5, eyes: 'feliz' } }).tudo;
    const fala = falaEntre(t, tQ, fim(63));
    s += fig({ x: 820, y: 1040, s: 1.15, c: PAI, t, face: { blink: piscar(t, 120), look: [0.8, -0.1], open: fala, curve: 0.3 },
      armR: { to: L2([110, -140], [250, -320], ap), hand: ap > 0.3 ? 'open' : 'mitt' } }).tudo;
    s += fig({ x: 420, y: 1060, s: 1.12, c: IRMAO, t, face: { blink: piscar(t, 121), look: [0.9, -0.15], brow: [[0.3, 0.1], [0.3, 0.1]], curve: -0.3 }, ...CRUZA }).tudo;
    return out(ctr(s, 960, 570, 1.04 + 0.04 * prog(t, T0, at(64))), { vig: 1.2 });
  }

  // ================================================================ 64. a história não termina: a porta acesa e ele do lado de fora
  function scSemFim(t) {
    const T0 = at(64), tNt = wt(64, 'Não') - 0.1, u = prog(t, T0, at(65));
    let s = noiteFora(t, { luaX: 1700 }) + casaPai(t, 1200, 720, 1.0, { porta: 1, festa: 1, notas: 1 });
    const para = E.inOut(prog(t, tNt, tNt + 0.6));
    s += fig({ x: 560, y: 880, s: 0.72, c: IRMAO, t, face: { blink: piscar(t, 130), look: [0.7, -0.2], curve: -0.25, brow: [[0.2, 0.2], [0.2, 0.2]] }, ...CRUZA }).tudo;
    s += fig({ x: 790, y: 875, s: 0.72, c: PAI, t, flip: true, face: { blink: piscar(t, 131), look: [-0.7, 0], curve: 0.05, brow: [[-0.35, 0.3], [-0.35, 0.3]] },
      armL: { to: [-200, -210], hand: 'open' } }).tudo;
    s += escurece(0.25 * para, '#06030A');
    return out(ctr(s, lerp(860, 900, u), lerp(560, 520, u), zl(E.inOut(u), 1.35, 1.0)), { vig: 1.3 });
  }

  // ================================================================ 65. "E até pra ele o pai saiu e insistiu."
  function scInsistiu(t) {
    const T0 = sub(65, 1)[0] - 0.15, tFo = wt(65, 'fora') - 0.1, tIn = wt(65, 'insistiu') - 0.2;
    let s = noiteFora(t, { luaX: 1650 }) + casaPai(t, 1450, 740, 0.85, { porta: 1, festa: 1, notas: 0.7 });
    const chega = E.inOut(prog(t, wt(65, 'pai') - 0.4, tIn));
    const I = { x: 760, y: 1040, s: 1.15 }, P = { x: lerp(1300, 1060, chega), y: 1030, s: 1.12, flip: true };
    const ombro = local(P, I.x + 84 * I.s, I.y - 292 * I.s + 12);
    const mao = EZ.over(prog(t, tIn, tIn + 0.35)), fala = falaEntre(t, tIn + 0.2, tIn + 1.4);
    s += fig({ ...I, c: IRMAO, t, tilt: lerp(0, 4, mao), face: { blink: piscar(t, 140), look: [lerp(-0.3, 0.6, mao), 0.2], brow: [[0.5 - 0.3 * mao, 0.1], [0.5 - 0.3 * mao, 0.1]], curve: -0.35 }, ...CRUZA }).tudo;
    s += fig({ ...P, c: PAI, t, walk: chega > 0.02 && chega < 0.98 ? t * 6 : null, tilt: -3 * mao,
      face: { blink: piscar(t, 141), look: [-0.7, 0.1], open: fala * 0.6, curve: 0.25, brow: [[-0.4, 0.35], [-0.4, 0.35]] },
      armR: mao > 0.01 ? { to: L2([108, -128], ombro, mao), hand: 'open', front: true } : null, armL: { to: [-110, -150] } }).tudo;
    const fora = E.inOut(prog(t, tFo, tFo + 0.6));
    return out(ctr(s, lerp(900, 980, chega), 580, lerp(1.2, 1.1, fora)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const T_RC = wt(53, 'Este') - 0.3, T_ME = wt(58, 'Saiu') - 0.2, T_PV = wt(58, 'Agora') - 0.2, T_IF = sub(65, 1)[0] - 0.15;
  const cenas = [
    { a: LIMITES[5], b: at(52), f: scCartao, ref: null, cut: true, dark: true },
    { a: at(52), b: at(53), f: scIgreja, ref: null, cut: true },
    { a: at(53), b: T_RC, f: scComem, ref: 'Lucas 15:1-2', cut: true },
    { a: T_RC, b: at(54), f: scReclamam, ref: null, cut: true },
    { a: at(54), b: at(55), f: scParecido, ref: 'Lucas 15:25', cut: true },
    { a: at(55), b: at(56), f: scVolta, ref: null, cut: true },
    { a: at(56), b: at(57), f: scServo, ref: 'Lucas 15:26-27', cut: true, dark: true },
    { a: at(57), b: at(58), f: scRaiva, ref: 'Lucas 15:28', cut: true, dark: true },
    { a: at(58), b: T_ME, f: scPaiSai, ref: null, cut: true, dark: true },
    { a: T_ME, b: T_PV, f: scMemoriaCorre, ref: 'Lucas 15:20', cut: true, dark: true },
    { a: T_PV, b: at(59), f: scPaiVai, ref: 'Lucas 15:28', cut: true, dark: true },
    { a: at(59), b: at(60), f: scReclama, ref: 'Lucas 15:29', cut: true, dark: true },
    { a: at(60), b: at(61), f: scDivide, ref: null, cut: true },
    { a: at(61), b: at(62), f: scEsseFilho, ref: 'Lucas 15:30', cut: true, dark: true },
    { a: at(62), b: at(63), f: scTudoSeu, ref: 'Lucas 15:31', cut: true, dark: true },
    { a: at(63), b: at(64), f: scSeuIrmao, ref: 'Lucas 15:32', cut: true, dark: true },
    { a: at(64), b: at(65), f: scSemFim, ref: null, cut: true, dark: true },
    { a: at(65), b: T_IF, f: scIgrejaFim, ref: null, cut: true },
    { a: T_IF, b: LIMITES[6], f: scInsistiu, ref: null, cut: true, dark: true },
  ];
  // efeitos no instante da animação: [t, nome, volume]
  const som = [
    [at(51) + 0.3, 'tambor', 0.45],                                         // o selo da 4ª frase
    [at(52) + 0.1, 'passos_b', 0.35], [wt(52, 'olhares') - 0.05, 'pano', 0.3], [wt(52, 'cochichar'), 'multidao', 0.25],
    [wt(52, 'sentar') - 0.1, 'pano', 0.35],
    [at(53), 'multidao', 0.3], [wt(53, 'Este') - 0.2, 'whoosh2', 0.3],
    [sub(54, 2)[0] - 0.35, 'whoosh2', 0.45],                                // o giro para o mais velho
    [at(55), 'passos_terra', 0.35], [wt(55, 'ouviu') - 0.2, 'festa', 0.4],
    [at(56), 'festa', 0.3], [at(57), 'festa', 0.2], [wt(57, 'não'), 'coracao', 0.45],
    [at(58) + 0.15, 'porta', 0.45], [wt(58, 'Saiu') - 0.2, 'projetor', 0.3], [wt(58, 'Saiu'), 'corrida', 0.4],
    [wt(58, 'Agora') - 0.15, 'passos_terra', 0.35], [wt(58, 'Agora') - 0.15, 'grilos', 0.3],
    [wt(59, 'escravo') - 0.1, 'pano', 0.35],
    [at(60) + 0.2, 'passos_terra', 0.25], [sub(60, 1)[0] - 0.1, 'whoosh2', 0.4], [wt(60, 'pagamento'), 'moeda_cai', 0.5],
    [sub(61, 2)[0] - 0.1, 'whoosh2', 0.3],
    [wt(62, 'tudo') - 0.1, 'pano', 0.3],
    [wt(63, 'voltou') - 0.1, 'ceu_abre', 0.3],
    [at(64), 'festa', 0.3], [wt(64, 'Não'), 'sino_grave', 0.35],
    [at(65) + 0.1, 'multidao', 0.2], [sub(65, 1)[0] - 0.1, 'grilos', 0.3], [wt(65, 'insistiu') - 0.1, 'pano', 0.35],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 7
// Bloco 7: a 5ª e última frase, "acho que perdi a salvação" (frases 66 a 80). De LIMITES[6] (at(66)) a LIMITES[7] (at(81)).
// Planos: o cartão da 5ª e última; a pessoa de hoje de noite, com a Bíblia aberta (a pergunta séria, sem símbolo de
// nenhuma igreja); a página que vira e a luz; o filho diante do pai ("não sou mais digno"); o título que ele achava
// perdido; o pai que se vira para os servos e a frase dele num pergaminho ("este meu filho"); o pai que não discute;
// os dois filhos com o pai no meio; a mesma frase dita aos servos e ao mais velho (tela dividida); o caminho de volta
// (da sombra para a luz); a luz que procura; a mulher das dez moedas (Lucas 15:8-10); Jesus e a alegria (luz, sem
// anjos com asas); os três perdidos e procurados; e a porta aberta.
const BLOCO_7 = (() => {
  // ---------------------------------------------------------------- atalhos
  const ctr = (s, cx, cy, z, tx = 0, ty = 0) => cam(s, cx, cy, z, 960 - cx + tx, 540 - cy + ty);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const local = (o, wx, wy) => { const a = -(o.lean || 0) * PI / 180, dx = wx - o.x, dy = wy - o.y, rx = (dx * Math.cos(a) - dy * Math.sin(a)) / o.s, ry = (dx * Math.sin(a) + dy * Math.cos(a)) / o.s; return [o.flip ? -rx : rx, ry]; };
  const escurece = (op, cor = '#08040A') => (op > 0.004 ? `<rect x="-700" y="-600" width="3320" height="2300" fill="${cor}" opacity="${r3(op)}"/>` : '');
  const flash = (op) => (op > 0.004 ? `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#FFF8E8" opacity="${r3(op)}"/>` : '');
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  const CRUZA = { armL: { to: [52, -196], front: true, hand: 'fist' }, armR: { to: [-52, -206], front: true, hand: 'fist' } };
  // raios de luz do alto (a alegria, sem anjos)
  function raiosAlto(t, cx, op) {
    if (op < 0.01) return '';
    let g = '';
    for (let i = 0; i < 9; i++) { const a = (-50 + i * 12.5 + Math.sin(t * 0.6 + i) * 2) * PI / 180, L = 1500; g += `<path d="M ${cx} -200 L ${f1(cx + Math.sin(a - 0.05) * L)} ${f1(-200 + Math.cos(a - 0.05) * L)} L ${f1(cx + Math.sin(a + 0.05) * L)} ${f1(-200 + Math.cos(a + 0.05) * L)} Z" fill="#FFF2C8" opacity="${r3(op * (0.18 + 0.08 * Math.sin(t * 2 + i)))}"/>`; }
    return g + brilho(cx, -100, 900, 0.5 * op, 'jzGlowW');
  }

  // ---------------------------------------------------------------- cenários
  // quarto de hoje, de noite: parede azul-escura, janela com a lua, mesa e luminária
  function quartoHoje(t, luz = 0) {
    let s = rect(-500, -400, 2920, 1900, '#2C3048') + rect(-500, 700, 2920, 900, '#3A3040') + `<line x1="-500" y1="700" x2="2420" y2="700" ${stk(6)}/>`;
    s += `<rect x="1320" y="120" width="380" height="320" rx="12" fill="#1A1E34" ${stk(8)}/><line x1="1510" y1="120" x2="1510" y2="440" stroke="${OL}" stroke-width="6"/><circle cx="1600" cy="210" r="34" fill="#F3EBD2"/><circle cx="1614" cy="200" r="30" fill="#1A1E34"/>`;
    s += brilho(560, 560, 760, 0.55 + 0.35 * luz);
    s += escurece(0.25 * (1 - luz), '#080A18');
    return s;
  }
  function mesaHoje(x, y, s, aberta = 1, folha = 0) {
    let g = `<rect x="${f1(x - 420 * s)}" y="${f1(y)}" width="${f1(840 * s)}" height="${f1(40 * s)}" rx="${f1(8 * s)}" fill="#7A5236" ${stk(6 * s)}/><rect x="${f1(x - 400 * s)}" y="${f1(y + 40 * s)}" width="${f1(800 * s)}" height="${f1(500 * s)}" fill="#5A3A26" ${stk(6 * s)}/>`;
    // a Bíblia aberta
    const bx = x + 60 * s, by = y - 6 * s;
    g += `<path d="M ${f1(bx - 190 * s)} ${f1(by)} Q ${f1(bx - 100 * s)} ${f1(by - 40 * s)} ${f1(bx)} ${f1(by - 10 * s)} Q ${f1(bx + 100 * s)} ${f1(by - 40 * s)} ${f1(bx + 190 * s)} ${f1(by)} L ${f1(bx + 190 * s)} ${f1(by + 14 * s)} L ${f1(bx - 190 * s)} ${f1(by + 14 * s)} Z" fill="#F6EEDC" ${stk(5 * s)}/>`;
    for (let i = 0; i < 4; i++) g += `<line x1="${f1(bx - 160 * s)}" y1="${f1(by - (24 - i * 6) * s)}" x2="${f1(bx - 30 * s)}" y2="${f1(by - (14 - i * 6) * s)}" stroke="#B9A88A" stroke-width="${f1(3 * s)}"/><line x1="${f1(bx + 30 * s)}" y1="${f1(by - (14 - i * 6) * s)}" x2="${f1(bx + 160 * s)}" y2="${f1(by - (24 - i * 6) * s)}" stroke="#B9A88A" stroke-width="${f1(3 * s)}"/>`;
    // luminária de mesa
    const lx = x - 320 * s, ly = y;
    g += `<rect x="${f1(lx - 50 * s)}" y="${f1(ly - 16 * s)}" width="${f1(100 * s)}" height="${f1(16 * s)}" rx="${f1(6 * s)}" fill="#3A3A44" ${stk(4 * s)}/><line x1="${f1(lx)}" y1="${f1(ly - 16 * s)}" x2="${f1(lx + 40 * s)}" y2="${f1(ly - 200 * s)}" stroke="${OL}" stroke-width="${f1(14 * s)}" stroke-linecap="round"/>` +
      `<path d="M ${f1(lx)} ${f1(ly - 190 * s)} L ${f1(lx + 120 * s)} ${f1(ly - 240 * s)} L ${f1(lx + 150 * s)} ${f1(ly - 170 * s)} Z" fill="#C9A45A" ${stk(5 * s)}/>`;
    return g;
  }
  // a frente da casa do pai, de dia ou ao entardecer: muro claro, porta em arco
  function frenteCasa(t, o = {}) {
    let s = ceu(o.ceu || 'tarde', t, { solX: o.solX ?? 1700, solY: 330 });
    s += hills(600, 50, 0.003, 121, '#C8A47C', 0, -700, 2620);
    s += rect(-700, 300, 3320, 460, '#D9C2A0') + `<line x1="-700" y1="300" x2="2620" y2="300" ${stk(6)}/>`;
    const r = rng(123);
    for (let i = 0; i < 22; i++) s += `<rect x="${f1(-600 + r() * 3000)}" y="${f1(320 + r() * 400)}" width="80" height="36" rx="7" fill="#C8AE88" opacity="0.6"/>`;
    const px = o.portaX ?? 1500;
    s += `<path d="M ${px - 110} 760 L ${px - 110} 520 A 110 110 0 0 1 ${px + 110} 520 L ${px + 110} 760 Z" fill="#FFE3A0" ${stk(7)}/>` + brilho(px, 620, 380, 0.4);
    s += rect(-700, 760, 3320, 900, '#CDB38E') + `<line x1="-700" y1="760" x2="2620" y2="760" ${stk(6)}/>`;
    return s;
  }
  // a casa da mulher, por dentro (Lucas 15:8): parede de barro, prateleira com jarros, mesa baixa, chão de terra
  function casaMulher(t, luz) {
    let s = rect(-500, -400, 2920, 1900, '#6A5444');
    s += OP(luz, rect(-500, -400, 2920, 1900, '#D9C2A0'));
    s += rect(-500, 720, 2920, 900, '#4A3A30') + OP(luz, rect(-500, 720, 2920, 900, '#B89A74')) + `<line x1="-500" y1="720" x2="2420" y2="720" ${stk(6)}/>`;
    s += `<rect x="200" y="300" width="420" height="22" rx="6" fill="#7A5236" ${stk(5)}/>` + jar(290, 300, 0.7) + jar(400, 300, 0.55) + jar(520, 300, 0.65);
    s += `<rect x="1380" y="160" width="220" height="260" rx="14" fill="#2A2440" ${stk(7)}/>` + `<circle cx="1490" cy="250" r="22" fill="#F3EBD2" opacity="0.8"/>`;
    return s;
  }
  const mesaBaixa2 = (x, y, s) => `<rect x="${f1(x - 260 * s)}" y="${f1(y - 34 * s)}" width="${f1(520 * s)}" height="${f1(34 * s)}" rx="${f1(8 * s)}" fill="#8A5A33" ${stk(5 * s)}/><rect x="${f1(x - 230 * s)}" y="${f1(y)}" width="${f1(460 * s)}" height="${f1(120 * s)}" fill="#5A3A22" ${stk(5 * s)}/>`;
  // a estrada de volta (o filho de longe)
  function estrada(t, k) {
    const ceuT = k < 0.5 ? 'noite' : 'aurora';
    let s = ceu(ceuT, t, { lua: k < 0.5, luaX: 1600 });
    s += OP(clamp((k - 0.4) * 2), `<circle cx="1500" cy="560" r="520" fill="url(#jzGlow)" opacity="0.7"/><circle cx="1500" cy="560" r="80" fill="#FFF2C8"/>`);
    s += hills(620, 60, 0.003, 131, k < 0.5 ? '#3A3040' : '#B8906A', 0, -700, 2620) + rect(-700, 700, 3320, 900, k < 0.5 ? '#2E2620' : '#B89A6E');
    s += `<path d="M -700 1180 C 300 980 1000 800 1600 720" stroke="${k < 0.5 ? '#3E342C' : '#D6BA8C'}" stroke-width="150" fill="none"/>`;
    return s;
  }

  // ================================================================ 66. o cartão da 5ª e última
  const scCartao = (t) => capitulo(t, at(66), 5, 'Acho que perdi | a salvação', { ultima: true });

  // ================================================================ 67. a pergunta séria: de noite, com a Bíblia aberta
  function scPergunta(t) {
    const T0 = at(67), u = prog(t, T0, at(68));
    let s = quartoHoje(t, 0);
    const H0 = { x: 900, y: 1020, s: 1.1 };
    s += fig({ ...H0, c: HOJE, t, tilt: 6 + Math.sin(t * 0.8) * 2, face: { blink: piscar(t, 1), look: [0.3, 0.75], lid: 0.35, brow: [[-0.55, 0.45], [-0.55, 0.45]], curve: -0.3 },
      armL: { to: [-60, -150] }, armR: { to: [130, -170], hand: 'mitt' } }).tudo;
    s += mesaHoje(960, 820, 1.1);
    return out(ctr(s, lerp(960, 1000, u), lerp(560, 600, u), zl(E.inOut(u), 1.05, 1.2)), { vig: 1.35 });
  }
  // ================================================================ 68. a página vira e a luz chega
  function scPagina(t) {
    const T0 = at(68), vira = E.inOut(prog(t, T0 + 0.5, T0 + 1.5)), luz = E.inOut(prog(t, T0 + 1.2, at(69) - 0.1));
    let s = rect(-500, -400, 2920, 1900, '#3A2E2A') + brilho(960, 520, 900, 0.4 + 0.5 * luz);
    // o livro aberto de perto
    s += `<path d="M 260 760 Q 600 640 960 700 Q 1320 640 1660 760 L 1660 820 Q 1320 700 960 760 Q 600 700 260 820 Z" fill="#7A5236" ${stk(7)}/>`;
    s += `<path d="M 300 740 Q 620 620 960 680 L 960 300 Q 620 240 300 360 Z" fill="#F6EEDC" ${stk(6)}/><path d="M 1620 740 Q 1300 620 960 680 L 960 300 Q 1300 240 1620 360 Z" fill="#F6EEDC" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M 360 ${400 + i * 34} Q 640 ${340 + i * 34} 900 ${380 + i * 34}" stroke="#B9A88A" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="40 10 60 8 30 12"/><path d="M 1020 ${380 + i * 34} Q 1280 ${340 + i * 34} 1560 ${400 + i * 34}" stroke="#B9A88A" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="40 10 60 8 30 12"/>`;
    if (vira > 0 && vira < 1) { const k = Math.cos(vira * PI); s += `<g transform="translate(960 0) scale(${r3(k)} 1) translate(-960 0)"><path d="M 1620 740 Q 1300 620 960 680 L 960 300 Q 1300 240 1620 360 Z" fill="${k > 0 ? '#F6EEDC' : '#EADFC6'}" ${stk(6)}/></g>`; }
    s += escurece(0.3 * (1 - luz), '#0A0610') + flash(0.4 * clamp(prog(t, at(69) - 0.35, at(69))));
    return out(ctr(s, 960, 520, 1.05 + 0.08 * prog(t, T0, at(69))), { vig: 1.3 });
  }

  // ================================================================ 69 e 70. "Não sou mais digno de ser chamado teu filho"
  function scDigno(t) {
    const T0 = at(69), tQ = wt(69, 'Não'), fala = falaEntre(t, tQ, fim(69));
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 1650 });
    const F = { x: 760, y: 1000, s: 1.15 };
    s += fig({ x: 1260, y: 990, s: 1.1, c: PAI, t, flip: true, face: { blink: piscar(t, 11), look: [-0.7, 0.2], curve: 0.35, brow: [[-0.4, 0.4], [-0.4, 0.4]] }, armL: { to: [-150, -200], hand: 'open' } }).tudo;
    s += fig({ ...F, c: FILHO_TRAPO, t, tilt: 8, face: { blink: piscar(t, 12), look: [0.4, 0.8], lid: 0.45, open: fala, brow: [[-0.6, 0.45], [-0.6, 0.45]], curve: -0.35 },
      armL: { to: [-40, -170], front: true }, armR: { to: [40, -175], front: true } }).tudo;
    const u = prog(t, T0, at(70));
    return out(ctr(s, lerp(1000, 900, u), 580, zl(E.inOut(u), 1.04, 1.18)), { vig: 1.15 });
  }
  function scTitulo(t) {
    const T0 = at(70), tAc = wt(70, 'acabado') - 0.1, apaga = E.inOut(prog(t, tAc, tAc + 0.6));
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 1650 }) + escurece(0.15 + 0.3 * apaga, '#1A0E10');
    s += fig({ x: 960, y: 1380, s: 2.0, c: FILHO_TRAPO, t, tilt: 10, face: { blink: piscar(t, 13), look: [0.3, 0.9], lid: 0.55, brow: [[-0.7, 0.5], [-0.7, 0.5]], curve: -0.45 } }).tudo;
    return out(ctr(s, 960, 520, 1.0 + 0.05 * prog(t, T0, at(71))), { vig: 1.45 });
  }

  // ================================================================ 71. o pai se vira para os servos; a frase dele num pergaminho
  function scVoltaServos(t) {
    const T0 = at(71), vira = E.inOut(prog(t, T0 + 0.3, T0 + 1.0));
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 1650 });
    const sv = [[1500, 960, 0.9, 0], [1700, 980, 0.92, 1]];
    sv.forEach(([x, y, sc, i]) => { s += fig({ x, y, s: sc, c: SERVO(i), t, flip: true, face: { blink: piscar(t, 20 + i), look: [-0.6, 0], curve: 0.3 } }).tudo; });
    s += fig({ x: 600, y: 980, s: 1.0, c: FILHO_TRAPO, t, tilt: 6, face: { blink: piscar(t, 22), look: [0.6, 0.5], lid: 0.3, curve: -0.1 } }).tudo;
    s += fig({ x: 1000, y: 990, s: 1.05, c: PAI, t, flip: vira < 0.5, face: { blink: piscar(t, 23), look: [lerp(-0.6, 0.8, vira), 0], curve: 0.5 },
      armR: { to: L2([108, -128], [220, -300], vira), hand: 'open' }, armL: { to: [-110, -140] } }).tudo;
    return out(ctr(s, 1080, 580, 1.08), { vig: 1.05 });
  }
  // pergaminho com a frase, linha por linha; "meu filho" em dourado
  function pergaminhoFrase(t, linhas, tempos, o = {}) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#3A2A20"/>` + brilho(960, 500, 1000, 0.45);
    s += `<g transform="rotate(-1.5 960 500)"><rect x="300" y="110" width="1320" height="720" rx="10" fill="#EADBB8" ${stk(8)}/>` +
      `<rect x="270" y="90" width="50" height="760" rx="24" fill="#B88A56" ${stk(6)}/><rect x="1600" y="90" width="50" height="760" rx="24" fill="#B88A56" ${stk(6)}/></g>`;
    linhas.forEach((l, i) => {
      const op = clamp(prog(t, tempos[i] - 0.15, tempos[i] + 0.25)), y = 300 + i * 160 - 10 * (1 - op);
      const html = l.replace(/\[([^\]]+)\]/g, '<tspan fill="#B67700">$1</tspan>');
      s += `<text x="960" y="${f1(y)}" text-anchor="middle" font-family="Lora" font-weight="600" font-size="78" fill="#3A2410" opacity="${r3(op)}">${html}</text>`;
    });
    if (o.ref) s += `<text x="1540" y="790" text-anchor="end" font-family="Geist" font-weight="600" font-size="34" fill="#7A6A50">${o.ref}</text>`;
    return s;
  }
  function scFrasePai(t) {
    const T0 = wt(71, 'Pois') - 0.3;
    const s = pergaminhoFrase(t, ['Pois este [meu filho]', 'estava morto e voltou à vida;', 'estava perdido e foi achado.'], [wt(71, 'Pois'), wt(71, 'morto'), sub(71, 4)[0]], { ref: 'Lucas 15:24' });
    return out(ctr(s, 960, 470, 1.0 + 0.05 * prog(t, T0, at(72))), { vig: 1.2 });
  }

  // ================================================================ 72. o pai nem discutiu
  function scNemDiscutiu(t) {
    const T0 = at(72), tMe = sub(72, 1)[0], tDi = wt(72, 'discutiu') - 0.2, tCh = wt(72, 'chamando') - 0.1;
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 300 });
    const P = { x: 1120, y: 1010, s: 1.12, flip: true }, F = { x: 760, y: 1020, s: 1.1 };
    const protesta = E.inOut(prog(t, tMe, tMe + 0.3)) * (1 - E.inOut(prog(t, tDi, tDi + 0.3)));
    const fala = falaEntre(t, tMe, sub(72, 1)[1]) * 0.8;
    const roupa = t > tCh ? FILHO_FESTA : FILHO_TRAPO;
    const abraco = E.inOut(prog(t, tDi, tDi + 0.5));
    const ombroF = local(P, F.x + 84 * F.s, F.y - 292 * F.s + 10);
    s += fig({ ...F, c: roupa, t, tilt: lerp(6, 0, abraco), face: { blink: piscar(t, 30), look: [0.7, lerp(0.4, -0.1, abraco)], open: fala, brow: [[-0.5 + 0.5 * abraco, 0.4], [-0.5 + 0.5 * abraco, 0.4]], curve: lerp(-0.3, 0.3, abraco) },
      armR: protesta > 0.02 ? { to: L2([108, -128], [190, -260], protesta), hand: 'open' } : null }).tudo;
    s += fig({ ...P, c: PAI, t, tilt: Math.sin(t * 7) * 3 * protesta, face: { blink: piscar(t, 31), look: [-0.7, 0.1], curve: 0.45 + 0.2 * abraco, eyes: abraco > 0.6 ? 'feliz' : null },
      armR: { to: L2([108, -128], ombroF, abraco), hand: 'open', front: true } }).tudo;
    if (t > tCh) s += brilhoEstrela(F.x, F.y - 380, 1.2, Math.sin(clamp(prog(t, tCh, tCh + 0.6)) * PI)) + brilho(F.x, F.y - 300, 300, 0.3 * clamp(prog(t, tCh, tCh + 0.4)), 'jzGlowW');
    const u = prog(t, T0, at(73));
    return out(ctr(s, 940, 590, zl(E.inOut(u), 1.12, 1.2)), { vig: 1.1 });
  }

  // ================================================================ 73. os dois filhos com o pai no meio
  function scDois(t) {
    const T0 = at(73), tRe = wt(73, 'região') - 0.2, tFe = wt(73, 'entrar') - 0.2, tMf = sub(73, 4)[0] - 0.1;
    let s = frenteCasa(t, { ceu: 'tarde', portaX: 1780 });
    const P = { x: 960, y: 1000, s: 1.08 }, A = { x: 560, y: 1010, s: 1.0 }, B = { x: 1360, y: 1010, s: 1.04 };
    const olha = t < tRe ? 0 : t < tFe ? -1 : t < tMf ? 1 : 0, maos = E.inOut(prog(t, tMf, tMf + 0.4));
    const oA = local(P, A.x + 84 * A.s, A.y - 292 * A.s + 10), oB = local(P, B.x - 84 * B.s, B.y - 292 * B.s + 10);
    s += fig({ ...A, c: FILHO_FESTA, t, face: { blink: piscar(t, 40), look: [0.6, 0], curve: 0.4 } }).tudo;
    s += fig({ ...B, c: IRMAO, t, flip: true, face: { blink: piscar(t, 41), look: [-0.6, 0], curve: lerp(-0.3, 0, maos), brow: [[0.3 * (1 - maos), 0.1], [0.3 * (1 - maos), 0.1]] } }).tudo;
    s += fig({ ...P, c: PAI, t, tilt: olha * -4, face: { blink: piscar(t, 42), look: [olha * 0.8, 0.1], curve: 0.5, open: falaEntre(t, sub(73, 4)[0], fim(73)) * 0.6 },
      armL: { to: L2([-110, -150], oA, maos), hand: 'open', front: true }, armR: { to: L2([110, -150], oB, maos), hand: 'open', front: true } }).tudo;
    return out(ctr(s, 960 + olha * 120 * (1 - maos), 600, lerp(1.15, 1.02, maos)), { vig: 1.05 });
  }

  // ================================================================ 74. a mesma frase aos servos e ao mais velho (tela dividida)
  function scRepete(t) {
    const T0 = at(74), tSv = sub(74, 1)[0] - 0.1, tVe = sub(74, 2)[0] - 0.1, tQ = sub(74, 3)[0];
    const fala = falaEntre(t, tQ, fim(74));
    const div = E.inOut(prog(t, tVe, tVe + 0.5)), xm = lerp(1920, 960, div);
    const esq = (() => {
      let s = frenteCasa(t, { ceu: 'dia', portaX: 1700 });
      [[1180, 990, 0], [1380, 1000, 1]].forEach(([x, y, i]) => { s += fig({ x, y, s: 0.95, c: SERVO(i), t, flip: true, face: { blink: piscar(t, 50 + i), look: [-0.6, 0], curve: 0.3 } }).tudo; });
      s += fig({ x: 760, y: 1000, s: 1.05, c: PAI, t, face: { blink: piscar(t, 52), look: [0.7, 0], curve: 0.5, open: fala }, armR: { to: [230, -280], hand: 'open' } }).tudo;
      return s;
    })();
    const dir = (() => {
      let s = ceu('noite', t, { luaX: 1600 }) + hills(620, 50, 0.003, 61, '#2A2330', 0, -700, 2620) + rect(-700, 700, 3320, 900, '#3A2E28');
      s += fig({ x: 1180, y: 1000, s: 1.0, c: IRMAO, t, flip: true, face: { blink: piscar(t, 53), look: [-0.6, 0.1], curve: -0.2 }, ...CRUZA }).tudo;
      s += fig({ x: 760, y: 1000, s: 1.05, c: PAI, t, face: { blink: piscar(t, 54), look: [0.7, 0], curve: 0.3, open: fala, brow: [[-0.35, 0.3], [-0.35, 0.3]] }, armR: { to: [200, -250], hand: 'open' } }).tudo;
      return s;
    })();
    const idA = 'b7rA' + (UID++), idB = 'b7rB' + (UID++);
    let s = `<clipPath id="${idA}"><rect x="-10" y="-10" width="${f1(xm + 10)}" height="1100"/></clipPath><clipPath id="${idB}"><rect x="${f1(xm)}" y="-10" width="1940" height="1100"/></clipPath>`;
    s += `<g clip-path="url(#${idA})"><g transform="translate(${f1(lerp(0, -440, div))} 0)">${ctr(esq, 960, 600, 1.0 + 0.04 * prog(t, tSv, at(75)))}</g></g>`;
    if (div > 0.01) s += `<g clip-path="url(#${idB})"><g transform="translate(${f1(lerp(960, 520, div))} 0)">${dir}</g></g>` + `<line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" stroke="#F6EEDC" stroke-width="14"/><line x1="${f1(xm)}" y1="-10" x2="${f1(xm)}" y2="1100" ${stk(4)}/>`;
    return out(s, { vig: 1.05 });
  }

  // ================================================================ 75. "estava morto... voltou à vida... voltar pra casa"
  function scCaminho(t) {
    const T0 = at(75), tVo = wt(75, 'voltou') - 0.2, tCa = wt(75, 'casa') - 0.3;
    const k = E.inOut(prog(t, tVo, tVo + 1.2)), ca = E.inOut(prog(t, tCa, tCa + 0.6));
    let s = estrada(t, k);
    s += OP(ca, `<g>${(() => { const x = 1560, b = 720, sc = 0.32; return `<rect x="${x - 200 * sc}" y="${b - 260 * sc}" width="${400 * sc}" height="${260 * sc}" fill="#C9B08A" ${stk(4)}/><path d="M ${x - 40 * sc} ${b} L ${x - 40 * sc} ${b - 110 * sc} A ${40 * sc} ${40 * sc} 0 0 1 ${x + 40 * sc} ${b - 110 * sc} L ${x + 40 * sc} ${b} Z" fill="#FFE3A0" ${stk(3)}/>` + brilho(x, b - 60 * sc, 160, 0.5); })()}</g>`);
    const anda = prog(t, T0, at(76)), x = lerp(300, 900, anda), y = lerp(1060, 880, anda), sc = lerp(1.0, 0.72, anda);
    s += fig({ x, y, s: sc, c: FILHO_TRAPO, t, walk: t * 6, lean: 3, face: { blink: piscar(t, 60), look: [0.8, lerp(0.5, -0.1, k)], lid: lerp(0.45, 0.1, k), curve: lerp(-0.35, 0.15, k) } }).tudo;
    s += escurece(0.35 * (1 - k), '#05030A');
    return out(ctr(s, lerp(760, 1000, anda), 560, 1.05), { vig: 1.3 - 0.2 * k });
  }

  // ================================================================ 76. "Perdido é o que alguém ainda procura": a luz que procura
  function scProcura(t) {
    const T0 = at(76), tPr = wt(76, 'procura') - 0.2, ac = E.inOut(prog(t, tPr, tPr + 0.5));
    let s = rect(-500, -400, 2920, 1900, '#120C10') + rect(-500, 700, 2920, 900, '#1E1612');
    const lx = lerp(200, 1180, E.inOut(prog(t, T0, tPr + 0.3))) + Math.sin(t * 2.3) * 30, ly = 760;
    s += brilho(lx, ly, 460, 0.75);
    s += candeia(lx - 100, ly - 40, 1.1, t, 1);
    s += moeda(1260, 850, 1.6, 0.6 * ac) + brilhoEstrela(1300, 810, 0.8, ac * (0.6 + 0.4 * Math.sin(t * 6)));
    return out(ctr(s, 900, 600, 1.05), { vig: 1.5 });
  }

  // ================================================================ 77. a mulher das dez moedas (Lucas 15:8)
  function scJesusConta(t) {
    let s = ceu('dia', t) + hills(560, 40, 0.003, 91, '#D8C49C', 0, -700, 2620) + rect(-700, 740, 3320, 900, '#CDB38E');
    [[400, 960, 0.85, 0], [1520, 960, 0.85, 1], [1720, 980, 0.9, 2]].forEach(([x, y, sc, i]) => { s += fig({ x, y, s: sc, c: PECADOR(i), t, flip: x > 960, face: { blink: piscar(t, 70 + i), look: [x < 960 ? 0.6 : -0.6, 0], curve: 0.3 } }).tudo; });
    s += fig({ x: 960, y: 980, s: 1.0, c: JESUS, t, face: { blink: piscar(t, 73), look: [0.3, 0.1], curve: 0.4, open: 0.2 + 0.2 * Math.abs(Math.sin(t * 9)) }, armR: { to: [210, -260], hand: 'open' } }).tudo;
    return out(ctr(s, 960, 600, 1.06), { vig: 1 });
  }
  function scMoeda(t) {
    const T0 = wt(77, 'Uma') - 0.3, tPe = wt(77, 'perde') - 0.1, tAc = wt(77, 'Acende') - 0.1, tVa = wt(77, 'varre') - 0.1, tPr = wt(77, 'procura') - 0.1, tEn = wt(77, 'encontrar') - 0.1;
    const luz = E.inOut(prog(t, tAc, tAc + 0.5)), cai = prog(t, tPe, tPe + 0.7);
    let s = casaMulher(t, luz);
    s += mesaBaixa2(620, 720, 1.0);
    // as dez moedas na mesa (uma rola e cai)
    for (let i = 0; i < 10; i++) {
      const x = 420 + i * 44, y = 676;
      if (i === 9 && cai > 0) { const xx = x + 160 * cai, yy = y + 200 * Math.min(1, cai * 1.4) * cai; if (cai < 1) s += moeda(xx, yy, 0.8); continue; }
      s += moeda(x, y, 0.8, 0);
    }
    s += candeia(840, 690, 1.0, t, luz);
    const varre = t > tVa, procura = E.inOut(prog(t, tPr, tPr + 0.4)), achou = E.inOut(prog(t, tEn, tEn + 0.4));
    const mx = varre ? lerp(1100, 1300, E.inOut(prog(t, tVa, tPr))) : 1000;
    const sw = varre && achou < 0.5 ? Math.sin(t * 7) : 0;
    const vas = (x, y, a) => vassoura(x, y - 40, 20 + sw * 18, 0.95);
    s += fig({ x: mx, y: 1000 + 60 * procura * (1 - achou), s: 1.05, c: MULHER, t, lean: 10 * procura * (1 - achou) + sw * 3,
      face: { blink: piscar(t, 80), look: [0.3 * sw, lerp(0.2, 0.9, procura * (1 - achou)) - 0.6 * achou], curve: lerp(-0.1, 0.6, achou), brow: [[-0.4 * (1 - achou), 0.4], [-0.4 * (1 - achou), 0.4]], eyes: achou > 0.6 ? 'feliz' : null },
      armR: achou > 0.05 ? { to: L2([110, -150], [120, -420], achou), hand: 'mitt', prop: (x, y) => moeda(x, y - 30, 1.3, 0.6) + brilhoEstrela(x + 30, y - 60, 0.7, 0.8) } : varre ? { to: [70, -120], prop: vas, front: true } : null,
      armL: varre && achou < 0.05 ? { to: [-30, -150], front: true } : null }).tudo;
    if (cai >= 1 && achou < 0.1) s += moeda(1300, 880, 0.8, 0.2 * procura) + (procura > 0.5 ? brilhoEstrela(1320, 860, 0.5, 0.6 + 0.4 * Math.sin(t * 8)) : '');
    if (varre && achou < 0.3) { const r = rng(Math.floor(t * 10)); for (let i = 0; i < 6; i++) s += `<circle cx="${f1(mx + 140 + r() * 120)}" cy="${f1(1000 - r() * 60)}" r="${f1(6 + r() * 10)}" fill="#C8A87C" opacity="${r3(0.5 * r())}"/>`; }
    return out(ctr(s, lerp(860, 1100, prog(t, tVa, tEn)), 600, 1.05), { vig: 1.2 - 0.15 * luz });
  }

  // ================================================================ 78. "há alegria na presença dos anjos de Deus" (luz, sem anjos)
  function scAlegria(t) {
    const T0 = at(78), tQ = wt(78, 'há'), luz = E.inOut(prog(t, tQ, tQ + 1.2));
    let s = ceu('dia', t) + raiosAlto(t, 960, luz) + hills(560, 40, 0.003, 91, '#D8C49C', 0, -700, 2620) + rect(-700, 740, 3320, 900, '#CDB38E');
    s += fig({ x: 960, y: 1000, s: 1.1, c: JESUS, t, face: { blink: piscar(t, 90), look: [0.2, -0.1], curve: 0.35, open: falaEntre(t, tQ, fim(78)) * 0.7 }, armL: { to: [-200, -300], hand: 'open' }, armR: { to: [200, -300], hand: 'open' } }).tudo;
    const r = rng(7);
    for (let i = 0; i < 26; i++) { const x = 200 + r() * 1520, y = 900 - ((t * 60 + r() * 900) % 900); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2 + r() * 4)}" fill="#FFF4DA" opacity="${r3(0.6 * luz)}"/>`; }
    return out(ctr(s, 960, 560, 1.04 + 0.05 * prog(t, T0, at(79))), { vig: 0.9 });
  }

  // ================================================================ 79. os três perdidos e procurados
  function scOvelha(t) {
    let s = ceu('tarde', t, { solX: 1600 }) + hills(600, 60, 0.003, 141, '#B4A06E', 0, -700, 2620) + rect(-700, 700, 3320, 900, '#9AA06A');
    const x = lerp(500, 1000, prog(t, at(79), sub(79, 2)[0]));
    const pastor = fig({ x, y: 990, s: 1.05, c: PASTOR, t, walk: t * 7, face: { blink: piscar(t, 100), look: [0.5, 0], curve: 0.6, eyes: 'feliz' },
      armL: { to: [-150, -330], front: true }, armR: { to: [150, -330], front: true } });
    s += pastor.sombra + pastor.tras + pastor.pes + pastor.corpo + pastor.ombros + sheep(x - 50, 990 - 300 * 1.05 + 70, 3.0, t) + pastor.cabeca + pastor.bracoL + pastor.bracoR;
    return out(ctr(s, x + 80, 560, 1.08), { vig: 1 });
  }
  function scMoedaAchada(t) {
    let s = casaMulher(t, 1) + candeia(500, 700, 1.0, t, 1) + mesaBaixa2(500, 720, 0.9);
    s += fig({ x: 1060, y: 1000, s: 1.1, c: MULHER, t, bob: -Math.abs(Math.sin(t * 5)) * 5, face: { blink: piscar(t, 101), look: [-0.2, -0.3], curve: 0.6, eyes: 'feliz' },
      armR: { to: [150, -430], prop: (x, y) => moeda(x, y - 30, 1.4, 0.7) + brilhoEstrela(x + 30, y - 60, 0.7, 0.6 + 0.4 * Math.sin(t * 8)) }, armL: { to: [-60, -140], front: true, prop: (x, y) => vassoura(x, y - 40, 15, 0.9) } }).tudo;
    return out(ctr(s, 960, 580, 1.05), { vig: 1.05 });
  }
  function scPaiCorre(t) {
    const t0 = wt(79, 'filho') - 0.2, k = prog(t, t0, at(80));
    let s = ceu('aurora', t) + hills(600, 50, 0.003, 151, '#B8906A', 0, -700, 2620) + rect(-700, 700, 3320, 900, '#B89A6E');
    s += `<path d="M -700 1100 C 300 950 900 800 2620 740" stroke="#D6BA8C" stroke-width="150" fill="none"/>`;
    const px = lerp(500, 1080, E.inOut(k)), enc = E.inOut(prog(t, wt(79, 'correu') - 0.1, wt(79, 'correu') + 0.4));
    s += fig({ x: 1380, y: 860, s: 0.85, c: FILHO_TRAPO, t, face: { blink: piscar(t, 102), look: [-0.6, 0.2], lid: 0.3, curve: lerp(-0.2, 0.3, enc), brow: [[-0.5, 0.5], [-0.5, 0.5]] } }).tudo;
    s += fig({ x: px, y: 900, s: 0.95, c: PAI, t, walk: t * 16, lean: 12, cloakWind: 0.6,
      face: { look: [0.8, 0], open: 0.3, curve: 0.3, brow: [[-0.4, 0.5], [-0.4, 0.5]] },
      armL: { to: [60, -260] }, armR: { to: [230, -300], hand: 'open', front: true } }).tudo;
    return out(ctr(s, lerp(900, 1150, k), 560, 1.05), { vig: 1 });
  }

  // ================================================================ 80. "E a porta dessa história ficou aberta."
  function scPorta(t) {
    const T0 = at(80), u = prog(t, T0, LIMITES[7]);
    let s = ceu('tarde', t, { solX: 300, solY: 420 }) + hills(600, 50, 0.003, 161, '#C8A47C', 0, -700, 2620);
    s += rect(560, 260, 800, 520, '#D9C2A0') + `<rect x="560" y="260" width="800" height="520" fill="none" ${stk(8)}/>` + rect(530, 230, 860, 50, '#B89A74') + `<rect x="530" y="230" width="860" height="50" fill="none" ${stk(7)}/>`;
    s += `<path d="M 860 780 L 860 470 A 100 100 0 0 1 1060 470 L 1060 780 Z" fill="#FFE3A0" ${stk(8)}/>` + brilho(960, 600, 520, 0.7, 'jzGlowW');
    s += `<path d="M 860 780 L 860 470 A 100 100 0 0 1 900 395 L 900 780 Z" fill="#6E4A2E" ${stk(6)}/>`;
    s += rect(-700, 780, 3320, 900, '#CDB38E') + `<line x1="-700" y1="780" x2="2620" y2="780" ${stk(6)}/>` + `<path d="M 860 780 L 1060 780 L 1460 1300 L 460 1300 Z" fill="#FFE8B0" opacity="0.45"/>`;
    s += `<path d="M 700 1300 C 820 1000 900 860 960 790" stroke="#D6BA8C" stroke-width="90" fill="none" opacity="0.7"/>`;
    return out(ctr(s, 960, lerp(600, 580, u), zl(E.inOut(u), 1.0, 1.35)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const T_FR = wt(71, 'Pois') - 0.3, T_MU = wt(77, 'Uma') - 0.3, T_MO = sub(79, 2)[0] - 0.12, T_FI = wt(79, 'filho') - 0.2;
  const cenas = [
    { a: LIMITES[6], b: at(67), f: scCartao, ref: null, cut: true, dark: true },
    { a: at(67), b: at(68), f: scPergunta, ref: null, cut: true, dark: true },
    { a: at(68), b: at(69), f: scPagina, ref: null, cut: true, dark: true },
    { a: at(69), b: at(70), f: scDigno, ref: 'Lucas 15:21', cut: true },
    { a: at(70), b: at(71), f: scTitulo, ref: null, cut: true, dark: true },
    { a: at(71), b: T_FR, f: scVoltaServos, ref: 'Lucas 15:22', cut: true },
    { a: T_FR, b: at(72), f: scFrasePai, ref: null, cut: true, dark: true },
    { a: at(72), b: at(73), f: scNemDiscutiu, ref: null, cut: true },
    { a: at(73), b: at(74), f: scDois, ref: 'Lucas 15:24, 31', cut: true },
    { a: at(74), b: at(75), f: scRepete, ref: 'Lucas 15:24, 32', cut: true },
    { a: at(75), b: at(76), f: scCaminho, ref: null, cut: true, dark: true },
    { a: at(76), b: at(77), f: scProcura, ref: null, cut: true, dark: true },
    { a: at(77), b: T_MU, f: scJesusConta, ref: 'Lucas 15:8', cut: true },
    { a: T_MU, b: at(78), f: scMoeda, ref: null, cut: true, dark: true },
    { a: at(78), b: at(79), f: scAlegria, ref: 'Lucas 15:10', cut: true },
    { a: at(79), b: T_MO, f: scOvelha, ref: 'Lucas 15:5', cut: true },
    { a: T_MO, b: T_FI, f: scMoedaAchada, ref: 'Lucas 15:9', cut: true },
    { a: T_FI, b: at(80), f: scPaiCorre, ref: 'Lucas 15:20', cut: true },
    { a: at(80), b: LIMITES[7], f: scPorta, ref: null, cut: true },
  ];
  const som = [
    [at(66) + 0.3, 'tambor', 0.55],                                          // o selo da 5ª e última
    [at(67), 'grilos', 0.25], [at(68) + 0.5, 'pergaminho', 0.35], [at(69) - 0.3, 'ceu_abre', 0.35],
    [at(69), 'brisa', 0.25], [wt(70, 'acabado'), 'coracao', 0.35],
    [at(71) + 0.3, 'pano', 0.3], [wt(71, 'Pois') - 0.25, 'pergaminho', 0.4], [wt(71, 'Pois'), 'whoosh2', 0.25],
    [wt(72, 'discutiu') - 0.2, 'pano', 0.35], [wt(72, 'chamando'), 'tinido_a', 0.3],
    [wt(73, 'meu') - 0.1, 'pano', 0.3],
    [sub(74, 2)[0] - 0.1, 'whoosh2', 0.4],
    [wt(75, 'voltou') - 0.2, 'ceu_abre', 0.4], [at(75), 'passos_terra', 0.3],
    [at(76), 'brasas', 0.25], [wt(76, 'procura'), 'moeda_cai', 0.3],
    [wt(77, 'perde'), 'moeda_cai', 0.5], [wt(77, 'Acende'), 'brasas', 0.35], [wt(77, 'varre'), 'vassoura', 0.45], [wt(77, 'encontrar'), 'moedas', 0.45],
    [wt(78, 'há'), 'ceu_abre', 0.45],
    [at(79), 'ovelha', 0.4], [sub(79, 2)[0] - 0.1, 'moedas', 0.35], [wt(79, 'filho') - 0.2, 'corrida', 0.45],
    [at(80), 'porta', 0.4], [at(80) + 0.2, 'brisa', 0.25],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 8
const BLOCO_8 = (() => {
  // ====================================================================== bloco 8: a festa
  // Frases 81 a 85 (Lucas 15:1-2, 25-32 e 20), de LIMITES[7] a LIMITES[8].
  // Peças próprias: o campo e a casa do pai (cópia das do bloco 4, para o bloco valer sozinho), a mesa de Jesus com
  // publicanos e "pecadores", os religiosos de braços cruzados, a festa à noite com o pai insistindo com o mais velho,
  // a porta de hoje e a corrida do pai, mais curta, que fecha no abraço.

  // ---------------------------------------------------------------- atalhos
  const V = (svg, x, y, z, tx = 0, ty = 0) => cam(`<g transform="translate(${f1(960 - x)} ${f1(540 - y)})">${svg}</g>`, 960, 540, z, tx, ty);
  const resp = (t, k = 0, a = 2) => Math.sin(t * 2.2 + k) * a;
  const BIG = 'x="-3000" y="-3000" width="8000" height="7000"';
  const veu = (op, c = '#0E0A18') => (op <= 0.004 ? '' : `<rect ${BIG} fill="${c}" opacity="${r3(Math.min(1, op))}"/>`);
  const brilhoC = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  const bocaQ = (t, i, w) => falaEntre(t, wt(i, w) - 0.05, fim(i));
  const CRUZA = { armL: { to: [70, -200], front: true }, armR: { to: [-70, -214], front: true } };   // braços cruzados
  const TRISTE = { look: [0.1, 0.7], brow: [[-0.55, 0.85], [-0.55, 0.85]], curve: -0.55 };

  // ---------------------------------------------------------------- cenários
  // campo aberto: céu, morros e chão a partir de y 640. o.seco: a região da fome (terra pálida, capim seco)
  function campo8(t, hora = 'dia', o = {}) {
    const noite = hora === 'noite', seco = !!o.seco;
    let s = ceu(hora, t, o);
    s += hills(520, 60, 0.0026, o.seed || 7, noite ? '#3A3446' : seco ? '#D7C49A' : '#BFB58A', 0, -500, 2420);
    s += hills(590, 40, 0.004, (o.seed || 7) + 4, noite ? '#332E3C' : seco ? '#C9B184' : '#A9A274', t * 2, -500, 2420);
    s += rect(-500, 640, 2920, 900, noite ? '#3A3036' : seco ? '#D9C49C' : '#CFC08E') + `<path d="M -500 640 L 2420 640" stroke="${noite ? '#2A2228' : '#A8955E'}" stroke-width="5"/>`;
    const r = rng((o.seed || 7) * 3);
    for (let i = 0; i < 26; i++) { const x = -400 + r() * 2720, y = 680 + r() * 520, d = 0.6 + r(); s += `<path d="M ${f1(x - 10 * d)} ${f1(y)} q ${f1(4 * d)} ${f1(-16 * d)} 0 ${f1(-26 * d)} M ${f1(x)} ${f1(y)} q ${f1(2 * d)} ${f1(-20 * d)} ${f1(6 * d)} ${f1(-32 * d)} M ${f1(x + 10 * d)} ${f1(y)} q 0 ${f1(-14 * d)} ${f1(8 * d)} ${f1(-22 * d)}" stroke="${noite ? '#2A2420' : seco ? '#B39A72' : '#7E8A4A'}" stroke-width="${f1(4 * d)}" fill="none" stroke-linecap="round"/>`; }
    if (noite) s += veu(0.25, '#0E0E24');
    return s;
  }
  // casa do pai por fora, pé em (x, base). o.luz (0..1): porta e janelas acesas (a festa). o.porta: 0 fechada, 1 aberta
  function casa8(x, base, s, t, o = {}) {
    const luz = o.luz || 0, noite = !!o.noite, par = noite ? '#8A7468' : '#E7D6B8', lado = noite ? '#6A564C' : '#CDB794', ol = OL;
    let g = '';
    if (luz > 0) g += brilhoC(0, -200, 760, 0.55 * luz);
    g += `<rect x="-330" y="-380" width="660" height="380" fill="${par}" ${stk(7)}/><rect x="170" y="-376" width="156" height="372" fill="${lado}"/>`;
    g += `<rect x="-356" y="-410" width="712" height="40" rx="8" fill="${noite ? '#5A4636' : '#A8784E'}" ${stk(6)}/>`;
    // vigas do telhado plano e a escada externa (casa da época)
    g += [-280, -160, -40, 80, 200].map((vx) => `<rect x="${vx}" y="-402" width="26" height="22" fill="#6B4A33" ${stk(3)}/>`).join('');
    g += `<path d="M 330 0 L 330 -40 L 380 -40 L 380 -80 L 430 -80 L 430 -120 L 480 -120 L 480 0 Z" fill="${lado}" ${stk(5)}/>`;
    // pedras desenhadas na parede
    const r = rng(77);
    for (let i = 0; i < 18; i++) { const px = -300 + r() * 560, py = -350 + r() * 320; g += `<path d="M ${f1(px)} ${f1(py)} q 18 -8 36 0" stroke="${shade(par, 0.82)}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
    const vao = noite ? '#1A1512' : '#4A3526';
    const portaD = 'M -70 0 L -70 -190 C -70 -250 70 -250 70 -190 L 70 0 Z';
    g += `<path d="${portaD}" fill="${luz > 0 ? '#FFE3A3' : vao}" ${stk(6)}/>`;
    if (luz > 0) g += `<path d="${portaD}" fill="#FFD27A" opacity="${r3(0.5 * luz)}"/>`;
    const ab = o.porta ?? 0;
    if (ab < 0.98) g += `<path d="M -70 0 L ${f1(-70 + 140 * (1 - ab))} 0 L ${f1(-70 + 140 * (1 - ab))} -226 C ${f1(-70 + 100 * (1 - ab))} -246 -70 -250 -70 -190 Z" fill="#7A5236" ${stk(5)}/>`;
    [-220, 160].forEach((dx) => { g += `<rect x="${dx}" y="-300" width="70" height="80" rx="8" fill="${luz > 0 ? '#F9D779' : vao}" ${stk(5)}/>`; });
    if (luz > 0) g += `<path d="M -70 0 L 70 0 L ${f1(220 + 80 * luz)} 260 L ${f1(-220 - 80 * luz)} 260 Z" fill="#FFE3A3" opacity="${r3(0.35 * luz)}"/>`;
    // oliveira ao lado
    g += `<path d="M -470 0 C -476 -80 -440 -150 -470 -230" stroke="${ol}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M -470 0 C -476 -80 -440 -150 -470 -230" stroke="#6B5238" stroke-width="18" fill="none" stroke-linecap="round"/>`;
    g += [[-520, -260, 80], [-430, -290, 70], [-480, -330, 66], [-400, -230, 54]].map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${noite ? '#2E3A2A' : '#7E8A5A'}" ${stk(5)}/>`).join('');
    return G(x, base, s, g);
  }
  // pátio de uma casa de Cafarnaum, de tarde: parede de pedra, porta, uma parreira. A mesa baixa fica em y ~820
  function patio(t) {
    let s = rect(-500, -400, 2920, 1900, '#E2CDA8') + rect(-500, 700, 2920, 900, '#CDB38E') + `<line x1="-500" y1="700" x2="2420" y2="700" ${stk(6)}/>`;
    const r = rng(31);
    for (let i = 0; i < 40; i++) { const x = -400 + r() * 2720, y = 40 + r() * 620; s += `<path d="M ${f1(x)} ${f1(y)} q 22 -10 44 0" stroke="#C4AD86" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    s += `<path d="M 1500 700 L 1500 360 C 1500 290 1680 290 1680 360 L 1680 700 Z" fill="#5A3E2C" ${stk(7)}/>`;
    s += `<path d="M -500 120 C 0 60 400 160 900 90" stroke="#6B5238" stroke-width="16" fill="none"/>` + [[-300, 110], [0, 90], [300, 120], [600, 100], [820, 92]].map(([x, y], i) => `<circle cx="${x}" cy="${y + 20}" r="${48 + (i % 2) * 12}" fill="#7E8A5A" ${stk(5)}/>`).join('');
    s += brilhoC(1100, 200, 900, 0.35);
    return s;
  }
  // mesa baixa de comer, com tampo em y, do x0 ao x1, com pão, jarro e taças
  function mesa(x0, x1, y) {
    let s = `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="40" rx="10" fill="#8A6642" ${stk(7)}/><rect x="${x0 + 20}" y="${y + 40}" width="${x1 - x0 - 40}" height="70" fill="#6B4A33" ${stk(6)}/>`;
    const n = Math.floor((x1 - x0) / 200);
    for (let i = 0; i < n; i++) { const x = x0 + 100 + i * 200; s += i % 3 === 1 ? jarroSvg(x, y + 4, 0.5) : i % 3 === 2 ? tacaSvg(x, y + 4, 0.8) : paoSvg(x, y - 8, 0.9); }
    return s;
  }
  // a porta de hoje: parede de rua à noite, porta de madeira com luz pelas frestas. abre (0..1)
  function portaHoje(t, abre) {
    let s = rect(-500, -400, 2920, 1900, '#2A3042') + rect(-500, 820, 2920, 700, '#3A3A40') + `<line x1="-500" y1="820" x2="2420" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 22; j++) s += `<rect x="${-500 + j * 140 + (i % 2) * 70}" y="${i * 92}" width="134" height="86" fill="none" stroke="#232838" stroke-width="5"/>`;
    s += brilhoC(1160, 480, 600 + 500 * abre, 0.25 + 0.6 * abre);
    s += `<rect x="960" y="160" width="400" height="660" fill="#FFE3A3"/><rect x="960" y="160" width="400" height="660" fill="url(#jzGlowW)" opacity="${r3(0.5 * abre)}"/>`;
    const w = 400 * (1 - abre * 0.85);
    s += `<rect x="960" y="160" width="${f1(w)}" height="660" fill="#7A5236" ${stk(7)}/>` + (w > 60 ? `<circle cx="${f1(960 + w - 40)}" cy="500" r="14" fill="url(#jzGold)" ${stk(4)}/>` : '');
    s += `<rect x="940" y="140" width="440" height="690" fill="none" ${stk(9)}/>`;
    if (abre > 0.05) s += `<path d="M ${f1(960 + w)} 820 L 1360 820 L ${f1(1560 + 300 * abre)} 1200 L ${f1(900 + w)} 1200 Z" fill="#FFE3A3" opacity="${r3(0.45 * abre)}"/>`;
    return s;
  }

  // ---------------------------------------------------------------- 81. "Este homem recebe pecadores e come com eles": Jesus à mesa; os religiosos de braços cruzados
  function scReclama(t) {
    const T0 = LIMITES[7], tE = wt(81, 'este'), boca = bocaQ(t, 81, 'este');
    const aponta = EZ.over(prog(t, tE - 0.1, tE + 0.3));
    const RX = 330;
    const rel0 = fig({ x: RX, y: 900, s: 0.95, c: RELIGIOSO(0), t, bob: resp(t, 1), hy: boca * 4, lean: -3 * aponta,
      face: { look: [0.8, 0.1], brow: [[0.55, 0.3], [0.55, 0.3]], curve: -0.4, lid: 0.3, open: boca, mw: 24, blink: piscar(t, 2) },
      armL: { to: [70, -200], front: true }, armR: aponta > 0.05 ? { to: [lerp(-70, 300, aponta), lerp(-214, -330, aponta)], hand: 'point', front: true } : { to: [-70, -214], front: true } });
    const rel1 = fig({ x: RX - 230, y: 910, s: 0.9, c: RELIGIOSO(1), t, bob: resp(t, 3), face: { look: [0.8, 0], brow: [[0.5, 0.2], [0.5, 0.2]], curve: -0.35, lid: 0.35, blink: piscar(t, 4) }, ...CRUZA });
    // a mesa: Jesus no meio, publicanos e "pecadores" dos lados, comendo e rindo (corpo cortado pela mesa)
    const conv = [[860, PECADOR(0)], [1080, PECADOR(1)], [1500, PECADOR(2)], [1720, PECADOR(3)]];
    let s = patio(t);
    conv.forEach(([x, c], i) => { s += fig({ x, y: 900, s: 0.82, c, t, bob: resp(t, i), tilt: 4 * Math.sin(t * 1.5 + i), face: { look: [i < 2 ? 0.6 : -0.6, 0.1], curve: 0.45, open: 0.25 * Math.max(0, Math.sin(t * 7 + i * 2)), eyes: i === 1 && Math.sin(t * 2) > 0.6 ? 'feliz' : null, blink: piscar(t, i + 1) }, armR: { to: [i < 2 ? 160 : -160, -170 + 20 * Math.sin(t * 5 + i)], hand: 'mitt', front: true } }).tudo; });
    s += fig({ x: 1290, y: 900, s: 0.88, c: JESUS, t, bob: resp(t, 5), tilt: -3, face: { look: [-0.4, 0.1], curve: 0.4, brow: [[-0.1, 0.4], [-0.1, 0.4]], blink: piscar(t, 6) }, armL: { to: [-160, -170], hand: 'open', front: true } }).tudo;
    s += mesa(700, 1900, 760) + rel1.tudo + rel0.tudo;
    const k = prog(t, T0, tE);
    return out(V(s, lerp(520, 980, E.inOut(prog(t, tE - 0.2, fim(81) - 0.2))), 520, lerp(1.25, 1.0, E.inOut(prog(t, tE - 0.2, fim(81) - 0.2))) + 0.02 * k), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 82. o centro da história: a festa, a comida, o pai insistindo com o mais velho
  function scCentro(t) {
    const T0 = at(82), tU = wt(82, 'uma'), tC = wt(82, 'comida'), tP = wt(82, 'pai'), tI = wt(82, 'insistindo');
    const luz = 1, ins = Math.sin(prog(t, tI - 0.1, fim(82)) * PI * 3);
    let s = campo8(t, 'noite', { seed: 41, lua: false }) + brilhoC(1100, 520, 1000, 0.5) + casa8(1100, 660, 0.7, t, { luz, porta: 1, noite: true });
    s += [[560, 680], [1640, 680]].map(([x, y], i) => lampPe(x, y, 0.7, t + i)).join('') + notas(1100, 320, t, 1, 6);
    // dança no pátio: servos e convidados em roda
    for (let i = 0; i < 5; i++) { const a = t * 1.4 + i * 1.25, x = 1100 + Math.cos(a) * 260, y = 760 + Math.sin(a) * 30; s += figP(x, y, 0.42, SERVO(i), t, { bracos: 0.7, bob: -Math.abs(Math.sin(t * 6 + i)) * 10, flip: Math.sin(a) < 0, boca: 0.4 }); }
    // a mesa com comida na frente
    s += mesa(880, 1320, 860);
    // à esquerda, do lado de fora da luz: o mais velho de braços cruzados e o pai insistindo
    const pai = fig({ x: 470, y: 900, s: 0.92, c: PAI, t, bob: resp(t, 2), lean: 6, tilt: 6 + 3 * ins,
      face: { look: [-0.8, 0.1], brow: [[-0.4, 0.7], [-0.4, 0.7]], curve: 0.15, open: 0.25 * Math.max(0, ins), blink: piscar(t, 1) },
      armL: { to: [-230 - 30 * ins, -300 + 20 * ins], hand: 'open', front: true }, armR: { to: [200, -330], hand: 'open' } });
    const irm = fig({ x: 190, y: 900, s: 0.95, c: IRMAO, t, flip: true, bob: resp(t, 4), face: { look: [0.6, 0.2], brow: [[0.6, 0.2], [0.6, 0.2]], curve: -0.5, lid: 0.3, blink: piscar(t, 3) }, ...CRUZA });
    s += veu(0.2, '#0E0E24') + irm.tudo + pai.tudo;
    const cx = kf(t, [[T0, 1100], [tU, 1100], [tC + 0.2, 1100, E.inOut], [tP - 0.1, 1100], [tP + 0.6, 420, E.inOut]]);
    const cy = kf(t, [[T0, 480], [tC - 0.1, 480], [tC + 0.3, 720, E.inOut], [tP - 0.1, 720], [tP + 0.6, 560, E.inOut]]);
    const z = kf(t, [[T0, 0.95], [tU + 0.3, 1.0, E.out], [tC - 0.1, 1.0], [tC + 0.3, 1.45, E.inOut], [tP - 0.1, 1.45], [tP + 0.6, 1.3, E.inOut]]);
    return out(V(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 83. "era um defeito de Jesus" / "é assim que o Pai faz": Jesus se vira para eles
  function scDefeito(t) {
    const T0 = at(83), tJ = wt(83, 'respondeu') - 0.2, tA = wt(83, 'assim'), boca = falaEntre(t, tJ, fim(83));
    const vira = E.inOut(prog(t, tJ - 0.2, tJ + 0.3)), mostra = EZ.over(prog(t, tA - 0.2, tA + 0.3));
    let s = patio(t);
    // a visão do pai correndo: um clarão na parede, ao fundo (é o que a história mostra)
    const vis = clamp(prog(t, tA - 0.3, tA + 0.4));
    if (vis > 0.01) {
      const id = 'b8v' + (UID++);
      let dentro = rect(1180, 150, 660, 440, '#F7D29C') + `<rect x="1180" y="430" width="660" height="160" fill="#D9C49C"/>` + brilhoC(1510, 380, 400, 0.6);
      dentro += fig({ x: 1440, y: 560, s: 0.42, c: PAI, t, lean: 8, face: { curve: 0.5, eyes: 'feliz' }, armL: { to: [180, -300], front: true }, armR: { to: [220, -260], front: true } }).tudo + fig({ x: 1580, y: 560, s: 0.4, c: FILHO_TRAPO, t, flip: true, tilt: 8, face: { curve: -0.2, lid: 0.4 } }).tudo;
      s += OP(vis, `<ellipse cx="1510" cy="370" rx="340" ry="230" fill="#FFF6E8" ${stk(7)}/><clipPath id="${id}"><ellipse cx="1510" cy="370" rx="330" ry="220"/></clipPath><g clip-path="url(#${id})">${dentro}</g>`);
    }
    const rel = [0, 1].map((i) => fig({ x: 300 - i * 220, y: 900 + i * 10, s: 0.95 - i * 0.05, c: RELIGIOSO(i), t, bob: resp(t, i), face: { look: [0.8, 0], brow: [[0.5, 0.25], [0.5, 0.25]], curve: -0.4, lid: 0.3, blink: piscar(t, i + 2) }, ...CRUZA }).tudo).reverse().join('');
    const jes = fig({ x: 880, y: 900, s: 0.98, c: JESUS, t, bob: resp(t, 5), flip: vira < 0.5, hy: boca * 3,
      face: { look: [vira < 0.5 ? 0.5 : -0.7, 0], curve: 0.35, brow: [[-0.1, 0.5], [-0.1, 0.5]], open: boca, mw: 22, blink: piscar(t, 3) },
      armR: { to: [lerp(108, 280, mostra), lerp(-128, -320, mostra)], hand: 'open' } });
    s += mesa(1000, 1900, 780) + rel + jes.tudo;
    return out(V(s, lerp(640, 900, vis), 520, lerp(1.15, 1.0, vis)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 84. a porta de hoje: não precisa chegar consertado... só precisa voltar
  function scPorta(t) {
    const T0 = at(84), t1 = wt(84, 'consertado'), t2 = wt(84, 'vergonha'), t3 = wt(84, 'respostas'), tS = wt(84, 'só'), tC = wt(84, 'como');
    const abre = E.inOut(prog(t, tS - 0.1, tS + 0.8)), entra = E.inOut(prog(t, tC - 0.1, fim(84) + 0.3));
    const olhaSi = Math.sin(prog(t, t1 - 0.3, t1 + 0.6) * PI), baixa = Math.sin(prog(t, t2 - 0.3, t2 + 0.6) * PI), ombro = Math.sin(prog(t, t3 - 0.3, t3 + 0.6) * PI);
    const x = lerp(700, 1160, entra);
    const hoje = fig({ x, y: 880, s: 0.95, c: HOJE, t, walk: entra > 0.02 && entra < 0.98 ? t * 9 : null, bob: resp(t), tilt: 8 * baixa - 4 * olhaSi,
      face: { look: [lerp(0.5, 0.8, abre), 0.7 * olhaSi + 0.6 * baixa - 0.3 * abre], brow: [[-0.4, 0.6 + 0.3 * baixa], [-0.4 + 0.5 * ombro, 0.6]], curve: lerp(-0.3, 0.3, abre), wide: 0.4 * abre, blink: piscar(t, 4) },
      armL: { to: [lerp(-108, -150, ombro), lerp(-128, -280, ombro)], hand: ombro > 0.3 ? 'open' : 'mitt' }, armR: { to: [lerp(108, 150, ombro), lerp(-128, -280, ombro)], hand: ombro > 0.3 ? 'open' : 'mitt' } });
    let s = portaHoje(t, abre) + hoje.tudo;
    // ao entrar, a luz de dentro cobre a silhueta
    s += OP(clamp((entra - 0.6) * 2.5), `<rect x="960" y="160" width="400" height="660" fill="#FFE9B8" opacity="0.7"/>`);
    return out(V(s, lerp(860, 1120, abre), 500, lerp(1.08, 1.0, abre) + 0.15 * entra), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 85. com fome, dos porcos, com o discurso ensaiado. E o pai correu.
  function scCorre(t) {
    const T0 = at(85), tE = wt(85, 'e'), tP = wt(85, 'correu');
    const p = prog(t, tE - 0.2, tP + 1.1);
    const xp = lerp(-260, 1080, E.inOut(p)), xf = lerp(1500, 1260, E.inOut(prog(t, T0, tP + 1.1)));
    const junto = prog(t, tP + 0.9, tP + 1.3) > 0;
    const corre = p > 0.02 && p < 0.98;
    const fl = fig({ x: xf, y: 900, s: 0.92, c: FILHO_TRAPO, t, flip: true, walk: !junto ? t * 7 : null, bob: resp(t, 1, 1.2), tilt: junto ? -8 : 6,
      face: { look: [0.5, junto ? 0.2 : 0.6], ...(junto ? { brow: [[-0.5, 0.9], [-0.5, 0.9]], curve: -0.2, lid: 0.6 } : TRISTE), blink: junto ? 0 : piscar(t, 3) },
      armL: junto ? { to: [150, -290], front: true } : null, armR: junto ? { to: [190, -250], front: true } : null });
    const pai = fig({ x: xp, y: 900, s: 1.0, c: PAI, t, walk: corre ? t * 15 : null, lean: corre ? 12 : 4, bob: corre ? 0 : resp(t, 2), tilt: junto ? 10 : 0,
      face: { look: [0.8, 0.1], brow: junto ? [[-0.2, 0.4], [-0.2, 0.4]] : [[-0.5, 0.9], [-0.5, 0.9]], curve: junto ? 0.6 : 0.2, wide: corre ? 0.3 : 0, eyes: junto ? 'feliz' : null, blink: junto ? 0 : piscar(t, 1) },
      armL: junto ? { to: [260, -290], hand: 'open', front: true } : corre ? { to: [-90 + 60 * Math.sin(t * 15), -160] } : null,
      armR: junto ? { to: [300, -250], hand: 'open', front: true } : corre ? { to: [90 - 60 * Math.sin(t * 15), -160] } : null });
    let s = campo8(t, 'tarde', { seed: 47 }) + casa8(220, 660, 0.55, t, { porta: 1 }) + brilhoC(lerp(1300, 1170, prog(t, tP, tP + 1.4)), 600, 700, 0.15 + 0.45 * clamp(prog(t, tP + 0.9, tP + 1.6)), 'jzGlowW');
    s += `<path d="M -500 980 C 300 880 900 900 2420 920" stroke="#E0CBA0" stroke-width="80" fill="none" opacity="0.6"/>` + fl.tudo + pai.tudo;
    if (corre) s += puff(xp - 120, 900, 30, 0.5 * (1 - p), t, 1);
    const zx = kf(t, [[T0, 1420], [tE - 0.1, 1380], [tE + 0.4, 1000, E.inOut], [tP + 1.1, 1170, E.inOut]]), z = kf(t, [[T0, 1.25], [tE - 0.1, 1.15], [tE + 0.4, 0.82, E.inOut], [tP + 0.4, 0.9, E.inOut], [tP + 1.5, 1.3, E.inOut], [LIMITES[8], 1.38, EZ.lin]]);
    return out(V(s, zx, kf(t, [[T0, 520], [tP + 1.5, 470, E.inOut]]), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[7], b: at(82), f: scReclama, ref: 'Lucas 15:1-2', cut: true, dark: false },
    { a: at(82), b: at(83), f: scCentro, ref: 'Lucas 15:25-28', cut: true, dark: true },
    { a: at(83), b: at(84), f: scDefeito, ref: null, cut: true, dark: false },
    { a: at(84), b: at(85), f: scPorta, ref: null, cut: true, dark: true },
    { a: at(85), b: LIMITES[8], f: scCorre, ref: 'Lucas 15:20', cut: true, dark: false },
  ];

  // ---------------------------------------------------------------- efeitos sonoros
  const tP = wt(85, 'correu');
  const som = [
    [LIMITES[7] + 0.1, 'multidao', 0.25, 5.5], [wt(81, 'come') + 0.1, 'comer', 0.35],
    [at(82) + 0.05, 'festa', 0.5, 6.5], [wt(82, 'comida') + 0.05, 'taca', 0.35], [wt(82, 'insistindo'), 'passos_terra', 0.3, 1.2],
    [wt(83, 'assim') - 0.2, 'ceu_abre', 0.35],
    [wt(84, 'só') - 0.05, 'porta', 0.5], [wt(84, 'como'), 'ceu_abre', 0.4],
    [at(85) + 0.1, 'passos_terra', 0.3, 2.0], [wt(85, 'e') - 0.05, 'corrida', 0.55], [tP + 1.0, 'pano', 0.55], [tP + 1.05, 'coracao', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 9
// Bloco 9: o pedido de compartilhar e de inscrição (frases 86 a 88). De LIMITES[8] (at(86)) a LIMITES[9]
// (AUDIO_END + 0.2), quando entra sozinho o cartão final com o app.
// Planos: a pessoa de hoje, de dia, na porta aberta da igreja, lembra de alguém (balão com outra pessoa); ela
// manda o vídeo pelo celular e o avião de papel atravessa a tela até outra casa, à noite, onde o celular do amigo
// acende; o botão de inscrição é apertado e vira "inscrito".
const BLOCO_9 = (() => {
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // o amigo que se afastou: roupa de hoje, outras cores
  const AMIGO = { skin: '#A86B3C', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 4, robe: '#8E3A3A', tee: '#2A2A30', jeans: '#3A3A44', shoe: '#2A2A30', moderno: true };
  // a fachada da igreja de dia, com a porta aberta e a luz saindo (a mesma da chuva do bloco 1, clara)
  function igrejaDia(t) {
    let s = ceu('dia', t) + rect(-600, 790, 3120, 800, '#C9C2B4') + `<line x1="-600" y1="790" x2="2520" y2="790" ${stk(6)}/>`;
    const px = 1240;
    s += `<path d="M ${px - 420} 790 L ${px - 420} 360 L ${px} 140 L ${px + 420} 360 L ${px + 420} 790 Z" fill="#EFE8DC" ${stk(8)}/>`;
    s += `<path d="M ${px - 450} 372 L ${px} 122 L ${px + 450} 372" fill="none" stroke="#7A4A36" stroke-width="34" stroke-linejoin="round"/><path d="M ${px - 450} 372 L ${px} 122 L ${px + 450} 372" fill="none" ${stk(6)}/>`;
    s += `<rect x="${px - 12}" y="0" width="24" height="120" fill="#FFFFFF" ${stk(5)}/><rect x="${px - 44}" y="32" width="88" height="22" fill="#FFFFFF" ${stk(5)}/>`;
    const dw = 240, dh = 340, dt = 790 - dh;
    s += `<rect x="${px - dw / 2 - 26}" y="${dt - 26}" width="${dw + 52}" height="${dh + 26}" fill="#C9B9A0" ${stk(6)}/><rect x="${px - dw / 2}" y="${dt}" width="${dw}" height="${dh}" fill="#FFE4A8"/>` + brilho(px, dt + dh * 0.6, 260, 0.6);
    s += `<rect x="${px - dw / 2}" y="${dt}" width="34" height="${dh}" fill="#7A4A30" ${stk(5)}/><rect x="${px + dw / 2 - 34}" y="${dt}" width="34" height="${dh}" fill="#7A4A30" ${stk(5)}/>`;
    [-300, 300].forEach((dx) => { s += `<path d="M ${px + dx - 45} 620 L ${px + dx - 45} 470 A 45 45 0 0 1 ${px + dx + 45} 470 L ${px + dx + 45} 620 Z" fill="#9CC4E8" ${stk(5)}/>`; });
    return s;
  }
  // quarto à noite, com a luz do celular acendendo no rosto de quem recebe
  function quartoNoite(t, luz) {
    let s = rect(-600, -500, 3120, 2100, '#1E2236') + `<rect x="1300" y="180" width="380" height="380" rx="10" fill="#2A3A60" ${stk(7)}/>` + `<circle cx="1560" cy="290" r="40" fill="#F3EBD2"/>` + stars(t, 12, 3, 540, 0.6);
    s += rect(-600, 820, 3120, 800, '#2A2430') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    s += `<rect x="300" y="640" width="900" height="200" rx="30" fill="#3A3A5A" ${stk(7)}/><rect x="320" y="600" width="260" height="90" rx="30" fill="#E8E2D6" ${stk(6)}/>`;
    s += brilho(820, 470, 420, 0.5 * luz, 'jzGlowW');
    return s;
  }

  // ---------------------------------------------------------------- 86. "Lembrou de alguém que se afastou?"
  function scLembra(t) {
    const t0 = at(86), bal = pop(t, t0 + 0.4, 0.4);
    let s = igrejaDia(t);
    const P = { x: 700, y: 900, s: 1.05 };
    const L = fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2, face: { look: [-0.6, -0.6], curve: 0.1, brow: [[-0.3, 0.5], [-0.3, 0.5]], blink: piscar(t, 0.6) },
      armR: { to: [60, -330], hand: 'mitt', front: true }, armL: { to: [-70, -190], front: true } });
    s += L.tudo;
    if (bal > 0.01) {
      const bx = 420, by = 270;
      s += `<g transform="translate(${bx} ${by}) scale(${r3(bal)})"><circle cx="150" cy="190" r="12" fill="#FFF6E8" ${stk(4)}/><circle cx="110" cy="150" r="20" fill="#FFF6E8" ${stk(4)}/><ellipse rx="160" ry="120" fill="#FFF6E8" ${stk(6)}/>` +
        `<g transform="scale(0.34) translate(0 300)">${fig({ x: 0, y: 0, s: 1, c: AMIGO, t, noShadow: true, face: { look: [0, 0.6], lid: 0.4, curve: -0.4, blink: piscar(t, 2) } }).tudo}</g></g>`;
    }
    return out(cam(s, 820, 540, 1.05 + 0.05 * prog(t, t0, at(87))), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 87. "Compartilha esse vídeo com essa pessoa..."
  // Metade 1: ele toca no celular (botão de enviar). O avião de papel sai voando. Metade 2: na casa do amigo, de
  // noite, o celular acende e ilumina o rosto dele, que olha para a tela.
  const T87 = wt(87, 'sem') - 0.15;
  function scEnvia(t) {
    const t0 = at(87), toca = wordTime(87, 'compartilha') + 0.4, sai = prog(t, toca, T87);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    // na tela: a miniatura do vídeo e o botão de enviar
    const bt = 1 + 0.25 * Math.sin(clamp(prog(t, toca - 0.1, toca + 0.2)) * PI);
    const tela = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/><rect x="-56" y="-108" width="112" height="63" rx="6" fill="#3A2A26"/><circle cx="0" cy="-76" r="14" fill="#FFFFFF" opacity="0.9"/><path d="M -5 -84 L 9 -76 L -5 -68 Z" fill="#3A2A26"/>` +
      `<rect x="-56" y="-36" width="80" height="7" rx="3.5" fill="#B9B2A6"/><rect x="-56" y="-22" width="54" height="6" rx="3" fill="#D9D3C8"/>` +
      `<g transform="translate(0 70) scale(${r3(bt)})"><rect x="-50" y="-22" width="100" height="44" rx="22" fill="${C.b500}"/><path d="M -16 -10 L 20 0 L -16 10 L -10 0 Z" fill="#FFFFFF"/></g>`;
    s += celular(960, 470, 2.55, tela);
    // o dedo
    const dy = lerp(160, 0, E.inOut(prog(t, t0 + 0.1, toca))) + 30 * E.out(prog(t, toca, toca + 0.4));
    s += `<path d="M 935 ${f1(640 + dy)} L 935 ${f1(760 + dy)} L 995 ${f1(820 + dy)} L 995 1200 L 1075 1200 L 1075 ${f1(700 + dy)} Q 1075 ${f1(640 + dy)} 1005 ${f1(640 + dy)} Z" fill="${HOJE.skin}" ${stk(6)}/>`;
    // o avião de papel
    if (sai > 0) {
      const x = lerp(960, 2300, E.in(sai)), y = lerp(650, 120, sai) - Math.sin(sai * PI) * 120;
      s += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(-20) scale(1.6)"><path d="M -60 0 L 60 -30 L 0 30 Z" fill="#FFFFFF" ${stk(5)}/><path d="M 60 -30 L -10 10 L 0 30 Z" fill="#D9D3C8" ${stk(4)}/></g>`;
    }
    return out(s, { vig: 1.1 });
  }
  function scRecebe(t) {
    const t0 = T87, luz = E.out(prog(t, t0 + 0.2, t0 + 0.6)), olha = E.inOut(prog(t, t0 + 0.5, t0 + 1.1));
    let s = quartoNoite(t, luz);
    // o avião entra pela esquerda e pousa no celular
    const av = prog(t, t0, t0 + 0.5);
    if (av < 1) s += `<g transform="translate(${f1(lerp(-200, 880, E.out(av)))} ${f1(lerp(150, 470, av))}) rotate(${f1(lerp(-20, 20, av))}) scale(1.3)"><path d="M -60 0 L 60 -30 L 0 30 Z" fill="#FFFFFF" ${stk(5)}/></g>`;
    const P = { x: 820, y: 900, s: 1.0 };
    const L = fig({ ...P, c: AMIGO, t, bob: Math.sin(t * 1.6) * 2, hy: 6 * olha,
      face: { look: [lerp(-0.6, 0.15, olha), lerp(-0.2, 1, olha)], lid: lerp(0.5, 0.15, olha), curve: lerp(-0.4, 0.05, olha), brow: [[-0.5, lerp(0.2, 0.6, olha)], [-0.5, lerp(0.2, 0.6, olha)]], blink: piscar(t, 1.2) },
      armR: { to: [50, -236], hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="${luz > 0.5 ? '#F8F6F1' : '#1E1E24'}"/>` + (luz > 0.5 ? `<rect x="-56" y="-60" width="112" height="63" rx="6" fill="#3A2A26"/><circle cx="0" cy="-28" r="14" fill="#FFFFFF"/>` : ''), -8) },
      armL: { to: [-70, -200], front: true } });
    s += L.tudo + brilho(P.x + 40, P.y - 300, 260, 0.35 * luz, 'jzGlowW');
    return out(cam(s, 840, 540, 1.1 + 0.06 * prog(t, t0, at(88))), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 88. "E se inscreve no canal..."
  // O botão de inscrição grande, vermelho; uma mão toca, ele vira cinza com o sino; brilho e partículas.
  function scInscreve(t) {
    const t0 = at(88), toca = wordTime(88, 'inscreve') + 0.15, vira = prog(t, toca, toca + 0.15), bt = 1 - 0.08 * Math.sin(clamp(prog(t, toca - 0.08, toca + 0.18)) * PI);
    const some = E.in(prog(t, LIMITES[9] - 0.5, LIMITES[9]));
    let s = rect(-600, -500, 3120, 2100, '#F4EFE6') + brilho(960, 470, 700, 0.25);
    const ent = EZ.over(prog(t, t0, t0 + 0.4));
    const cor = vira > 0.5 ? '#D9D3C8' : '#D93A2E', txt = vira > 0.5 ? 'INSCRITO' : 'INSCREVER-SE', tc = vira > 0.5 ? '#3A3A44' : '#FFFFFF';
    s += `<g transform="translate(960 470) scale(${r3(ent * bt)})"><rect x="-330" y="-80" width="660" height="160" rx="80" fill="${cor}" ${stk(9)}/><text x="${vira > 0.5 ? 40 : 0}" y="24" text-anchor="middle" font-family="Gasoek One" font-size="66" fill="${tc}">${txt}</text>` +
      (vira > 0.5 ? `<g transform="translate(-200 0) rotate(${f1(Math.sin((t - toca) * 18) * 18 * Math.max(0, 1 - (t - toca) * 1.5))})"><path d="M -30 20 L 30 20 L 22 6 L 22 -14 C 22 -34 -22 -34 -22 -14 L -22 6 Z" fill="#3A3A44"/><circle cx="0" cy="28" r="8" fill="#3A3A44"/></g>` : '') + `</g>`;
    if (vira > 0) { const r = rng(9); for (let i = 0; i < 14; i++) { const a = r() * 2 * PI, d = 380 + 260 * E.out(prog(t, toca, toca + 0.7)), op = 1 - prog(t, toca + 0.2, toca + 0.9); s += `<circle cx="${f1(960 + Math.cos(a) * d)}" cy="${f1(470 + Math.sin(a) * d * 0.5)}" r="${f1(6 + r() * 8)}" fill="${['#E4B750', C.b500, '#D93A2E'][i % 3]}" opacity="${r3(op)}"/>`; } }
    // a mão que toca
    const my = lerp(1300, 560, E.inOut(prog(t, t0 + 0.2, toca))) + 260 * E.in(prog(t, toca + 0.25, toca + 0.7));
    s += `<path d="M 1040 ${f1(my)} L 1040 ${f1(my + 120)} L 1100 ${f1(my + 180)} L 1100 ${f1(my + 700)} L 1180 ${f1(my + 700)} L 1180 ${f1(my + 60)} Q 1180 ${f1(my)} 1110 ${f1(my)} Z" fill="${HOJE.skin}" ${stk(6)}/>`;
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="${C.paper}" opacity="${r3(some)}"/>`;
    return out(s, { vig: 0.6 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[8], b: at(87), f: scLembra, ref: null, cut: true },
    { a: at(87), b: T87, f: scEnvia, ref: null, cut: true, dark: true },
    { a: T87, b: at(88), f: scRecebe, ref: null, cut: true, dark: true },
    { a: at(88), b: LIMITES[9], f: scInscreve, ref: null, cut: true },
  ];
  const som = [
    [at(86), 'passaros', 0.25, 1.8], [at(86) + 0.4, 'toque', 0.3],
    [pw(87, 'compartilha', 0.4), 'toque', 0.45], [pw(87, 'compartilha', 0.5), 'whoosh2', 0.45],
    [T87 + 0.2, 'notificacao', 0.45], [T87, 'grilos', 0.25, at(88) - T87],
    [pw(88, 'inscreve', 0.15), 'toque', 0.5], [pw(88, 'inscreve', 0.2), 'ceu_abre', 0.25],
  ];
  return { cenas, som };
})();


// ====================================================================== curto: a frase 89 (só no curto)
// "Um filho gastou a herança e voltou pedindo pra ser empregado. O pai mandou trazer um anel." É a abertura
// própria do Short (aprovada pelo Giovanni em 2026-12-02), que fica depois do fim do longo (preparar.py, parte 10).
// O longo não chega aqui (o build.sh e o som.py param no DURATION); o curto pega estas cenas pelo corte.json.
// Tudo o que importa fica na janela vertical do layout foco (x de 656 a 1264 da cena 16:9) e acima da faixa da
// legenda do vertical (y < ~700 da cena).
const BLOCO_CURTO = (() => {
  if (typeof CURTO_FIM === 'undefined') return { cenas: [], fim: null };
  const a89 = at(89), tPed = wt(89, 'pedindo') - 0.15, tPai = wt(89, 'pai') - 0.3;
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // o campo da fome, seco, ao entardecer; porcos dos lados
  function campoSeco(t) {
    let s = ceu('sangue', t, { solX: 960, solY: 420 }) + hills(560, 50, 0.004, 9, '#8A5A44') + rect(-600, 620, 3120, 900, '#B08A5E') + `<line x1="-600" y1="620" x2="2520" y2="620" stroke="#7A5A3E" stroke-width="4"/>`;
    const r = rng(5);
    for (let i = 0; i < 26; i++) s += `<path d="M ${f1(r() * 2000 - 40)} ${f1(640 + r() * 420)} q 6 -18 2 -30" stroke="#7A5A3E" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return s;
  }

  // ---------------------------------------------------------------- "Um filho gastou a herança e voltou"
  // O filho em trapos, no meio dos porcos, vira a bolsa de cabeça para baixo e sacode: não cai nada. A câmera
  // aproxima do rosto.
  function scBolsa(t) {
    const tG = wt(89, 'gastou'), sac = prog(t, tG, tG + 1.0), sh = Math.sin(t * 28) * 10 * Math.sin(sac * PI);
    let s = campoSeco(t);
    s += porco(700, 760, 0.9, t, 1) + porco(1240, 780, 0.95, t + 1, -1) + porco(1150, 690, 0.7, t + 2, -1);
    const P = { x: 960, y: 820, s: 0.92 };
    const L = fig({ ...P, c: FILHO_TRAPO, t, bob: Math.sin(t * 2) * 2, hy: 8,
      face: { look: [0.6, 0.3], curve: -0.6, brow: [[-0.8, 0.6], [-0.8, 0.6]], lid: 0.2, blink: piscar(t, 0.4) },
      armR: { to: [150 + sh, -250], hand: 'fist', front: true, prop: (x, y) => G(x + 4, y + 18, 0.75, `<g transform="rotate(180)">${bolsaMoedas(0, 0, 1, t, 0)}</g>`) },
      armL: { to: [-60, -170], hand: 'open', front: true } });
    s += L.tudo;
    // uma mosca dá voltas
    s += `<circle cx="${f1(960 + Math.cos(t * 5) * 140)}" cy="${f1(400 + Math.sin(t * 7) * 60)}" r="5" fill="${OL}"/>`;
    return out(cam(s, 960, 520, 1.0 + 0.1 * prog(t, a89, tPed)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- "pedindo pra ser empregado."
  // Diante da porta de casa: o filho curvado, mãos juntas, cabeça baixa; o pai de frente para ele, a mão no peito.
  function scPede(t) {
    let s = ceu('tarde', t, { solX: 1300, solY: 320 }) + rect(-600, 640, 3120, 900, '#C9A878') + `<line x1="-600" y1="640" x2="2520" y2="640" stroke="#9A7A52" stroke-width="4"/>`;
    s += `<rect x="1060" y="180" width="700" height="470" fill="#B89A74" ${stk(7)}/><rect x="1190" y="330" width="170" height="320" fill="#5A3A2A" ${stk(6)}/>` + brilho(1275, 520, 200, 0.4);
    const curva = E.inOut(prog(t, tPed, tPed + 0.5));
    const F = { x: 800, y: 800, s: 0.86 }, Pp = { x: 1135, y: 800, s: 0.92 };
    const LF = fig({ ...F, c: FILHO_TRAPO, t, lean: 16 * curva, hy: 10 * curva, bob: Math.sin(t * 2) * 1.5,
      face: { look: [0.6, lerp(0, 0.9, curva)], lid: 0.35 * curva, curve: -0.5, brow: [[-0.7, 0.5], [-0.7, 0.5]], blink: piscar(t, 1.3), open: falar(t, wt(89, 'pedindo'), wt(89, 'empregado') + 0.5) * 0.5 },
      armL: { to: [10, -240], hand: 'mitt', front: true }, armR: { to: [30, -230], hand: 'mitt', front: true } });
    const LP = fig({ ...Pp, c: PAI, t, flip: true, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.7, 0.5], curve: -0.1, brow: [[-0.4, 0.4], [-0.4, 0.4]], blink: piscar(t, 2.6) },
      armL: { to: [-40, -280], hand: 'mitt', front: true }, armR: { to: [100, -170] } });
    s += LP.tudo + LF.tudo;
    return out(cam(s, 960, 540, 1.05 + 0.05 * prog(t, tPed, tPai)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- "O pai mandou trazer um anel."
  // Close das mãos: a mão do filho, suja, estendida; a do pai segura o anel e o coloca no dedo; brilho.
  function scAnel(t) {
    const tA = wt(89, 'anel'), poe = E.inOut(prog(t, tA - 0.5, tA + 0.15)), luz = E.out(prog(t, tA, tA + 0.5));
    let s = rect(-600, -500, 3120, 2100, '#3A2622') + brilho(960, 420, 700, 0.35 + 0.3 * luz);
    // a mão do filho, vindo de baixo à esquerda, palma para baixo, dedos estendidos
    s += `<path d="M 560 1100 L 760 560 L 900 600 L 760 1100 Z" fill="#7E7062" ${stk(7)}/>`;
    s += `<path d="M 760 560 C 800 500 900 470 980 490 L 1120 500 C 1150 502 1150 540 1120 542 L 1000 548 L 1100 560 C 1130 563 1128 600 1098 600 L 990 596 L 1080 612 C 1108 617 1102 652 1074 650 L 970 636 C 960 660 900 680 840 660 Z" fill="${FILHO.skin}" ${stk(7)}/>`;
    s += `<path d="M 830 560 q 20 10 40 0 M 850 620 q 20 6 36 -4" stroke="#6A5A4A" stroke-width="5" fill="none" opacity="0.5"/>`;
    // o anel vai até o dedo do meio (x ~1060, y ~ 580)
    const ax = lerp(1330, 1062, poe), ay = lerp(380, 580, poe);
    s += `<ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="14" ry="26" fill="none" stroke="${OL}" stroke-width="16"/><ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="14" ry="26" fill="none" stroke="url(#jzGold)" stroke-width="9"/>`;
    // a mão do pai, vindo de cima à direita, com a manga vinho
    const hx = ax + 60, hy = ay - 70;
    s += `<path d="M ${f1(hx + 140)} ${f1(hy - 380)} L ${f1(hx + 300)} ${f1(hy - 360)} L ${f1(hx + 120)} ${f1(hy + 40)} L ${f1(hx - 10)} ${f1(hy - 20)} Z" fill="${PAI.robe}" ${stk(7)}/>`;
    s += `<path d="M ${f1(hx - 10)} ${f1(hy - 20)} C ${f1(hx - 70)} ${f1(hy + 10)} ${f1(hx - 80)} ${f1(hy + 60)} ${f1(hx - 40)} ${f1(hy + 76)} C ${f1(hx - 10)} ${f1(hy + 86)} ${f1(hx + 50)} ${f1(hy + 70)} ${f1(hx + 120)} ${f1(hy + 40)} Z" fill="${PAI.skin}" ${stk(7)}/>`;
    if (luz > 0.02) {
      s += brilhoEstrela(1090, 540, 1.3, luz) + brilhoEstrela(1030, 520, 0.8, luz * 0.7);
      const r = rng(3);
      for (let i = 0; i < 10; i++) { const a = r() * 2 * PI, d = 60 + 140 * luz; s += `<circle cx="${f1(1062 + Math.cos(a) * d)}" cy="${f1(580 + Math.sin(a) * d)}" r="${f1(4 + r() * 5)}" fill="#FFE9B8" opacity="${r3(1 - luz * 0.8)}"/>`; }
    }
    return out(cam(s, 980, 540, 1.0 + 0.06 * prog(t, tPai, CURTO_FIM)), { vig: 1.3 });
  }

  return {
    cenas: [
      { a: a89, b: tPed, f: scBolsa, ref: 'Lucas 15:13-14', dark: true, cut: true },
      { a: tPed, b: tPai, f: scPede, ref: 'Lucas 15:19', cut: true },
      { a: tPai, b: CURTO_FIM + 0.2, f: scAnel, ref: 'Lucas 15:22', dark: true, cut: true },
    ],
    // depois da fala, a tela final dos curtos (o app), até o fim do vídeo
    fim: { a: CURTO_FIM + 0.2, b: CURTO_FIM + 9, f: (t) => cartaoPlano(t, CURTO_FIM + 0.2), ref: null, end: true, cut: true },
    som: [
      [a89, 'porcos', 0.35, tPed - a89], [wt(89, 'gastou', 0.1), 'moedas', 0.25], [wt(89, 'gastou', 0.5), 'vento_a', 0.25, 1.4],
      [tPed, 'whoosh2', 0.3], [tPed + 0.3, 'pano', 0.35],
      [tPai, 'whoosh2', 0.3], [wt(89, 'anel', 0.0), 'tinido_a', 0.45], [wt(89, 'anel', 0.05), 'ceu_abre', 0.3],
    ],
  };
})();

// Tela final dos curtos (pedido do Giovanni em 2026-11-30), copiada de jezabel-historia/cenas/curto.js: o logo do
// PregaAI uma vez só, "Faça seu plano sob medida", o selo oficial da Google Play e o endereço do iPhone.
function cartaoPlano(t, t0, o = {}) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), ip = E.out(prog(lt, 1.6, 2.0)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px${o.titulo ? ';text-align:center' : ''}">${o.titulo || 'Faça seu plano sob medida'}</div>
    <img class="play" src="assets/google-play-badge.png" style="margin-top:70px;width:560px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <div class="end-web" style="${up(ip)};margin-top:44px">No iPhone: <b>app.pregaai.com</b></div>
  </div>
  <div class="legal" style="opacity:${lg}">Google Play e o logotipo do Google Play são marcas da Google LLC.</div>`;
  if (!o.janela) return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html: corpo };
  return {
    svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="${C.paper}"/>`,
    html: `<div style="position:absolute;left:656.25px;top:0;width:1080px;height:1920px;transform:scale(0.5625);transform-origin:0 0">${corpo}</div>`,
  };
}


// ====================================================================== linha do tempo
const scFim = (t) => endCard(t, AUDIO_END + 0.2, ['Lucas 15']);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true },
  ...comLegenda(BLOCO_CURTO.cenas), ...(BLOCO_CURTO.fim ? [BLOCO_CURTO.fim] : [])];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
const SOM = [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som];
