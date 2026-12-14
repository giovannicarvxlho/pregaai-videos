// Bloco 12: o fechamento (frases 113 a 126; Lucas 23:46; Marcos 15:38). De LIMITES[11] (at(113)) a LIMITES[12]
// (AUDIO_END + 0,2); a tela final do app vem depois, sozinha, pelo montar.cjs.
// Planos: as sete medalhas numa fila, vazias em "Seven sentences"; cada uma acende na sua frase, com uma palavra curta
// embaixo (FORGIVE, TODAY, MOTHER, WHY, THIRST, FINISHED, HANDS), a câmera indo de uma para a outra; na 7ª, a câmera
// afasta e mostra as sete acesas; gente parada diante do véu fechado (ninguém entra por mérito); o véu rasga de cima a
// baixo e abre, e a luz bate na gente; "The way is open": a luz forte e um deles anda para a abertura; a câmera atravessa
// a abertura até a luz; as três cruzes de longe, no entardecer, calmas; hoje: a pessoa no sofá tira o celular; o
// celular de perto, com o PregaAI montando o plano de leitura (termina em LIMITES[12]).
const BLOCO_12 = (() => {
  const K0 = LIMITES[11], K1 = LIMITES[12];
  // ---------------------------------------------------------------- tempos
  // cada medalha acende na primeira palavra da sua frase (114 a 120; a 7ª em "spirit")
  const T_ACENDE = [pw(114, 'forgiveness'), pw(115, 'promise'), pw(116, 'care'), pw(117, 'cry'), pw(118, 'thirst'), pw(119, 'it'), pw(120, 'spirit')];
  const T_VOLTA = pw(120, 'fathers') - 0.1;
  const T_PASSO = pw(121, 'someone'), T_PARA = pw(121, 'deserved');
  const T_RASGA = pw(122, 'torn'), T_FUNDO = pw(122, 'moment') + 0.12, T_MORREU = pw(122, 'jesus');
  const T_OPEN = pw(123, 'open');
  const T_TELA = pw(126, 'pregaai') - 0.25;

  // ---------------------------------------------------------------- as sete medalhas
  const MX = (n) => 960 + (n - 4) * 260, MY = 420, MS = 0.62;
  const ROTULO = ['FORGIVE', 'TODAY', 'MOTHER', 'WHY', 'THIRST', 'FINISHED', 'HANDS'];
  function medalhas(t) {
    let s = `<rect x="-900" y="-600" width="3720" height="2300" fill="#1E1418"/>` + brilho(960, MY, 1100, 0.2 + 0.04 * Math.sin(t * 2)) + ciscos(t, -600, -400, 3100, 1800, 46, 113, '#F6D9A0');
    for (let n = 1; n <= 7; n++) {
      const x = MX(n), tl = T_ACENDE[n - 1], ap = EZ.over(prog(t, K0 + 0.1 + (n - 1) * 0.07, K0 + 0.4 + (n - 1) * 0.07));
      if (t < tl - 0.02) {
        // o lugar vazio: entra em "Seven sentences" e respira
        const r = 84 * ap * (1 + 0.04 * Math.sin(t * 4 + n));
        if (ap > 0.01) s += `<circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.22"/><circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.55"/>`;
        continue;
      }
      const k = lerp(1.6, 1, EZ.snap(prog(t, tl - 0.02, tl + 0.16))), anel = prog(t, tl, tl + 0.55);
      const ativa = n === 7 ? 1 - prog(t, T_VOLTA, T_VOLTA + 0.8) : 1 - prog(t, T_ACENDE[n] - 0.3, T_ACENDE[n]);
      s += brilho(x, MY, 300, 0.45 * ativa);
      if (anel > 0 && anel < 1) s += `<circle cx="${x}" cy="${MY}" r="${f1(90 + 90 * E.out(anel))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(8 * (1 - anel))}" opacity="${r3(1 - anel)}"/>`;
      s += seloN(x, MY, MS * k, n);
      // a palavra embaixo (Gasoek One), cabendo no espaço da medalha
      const op = E.out(prog(t, tl + 0.05, tl + 0.35)), txt = ROTULO[n - 1], fs = 40, w = measure(txt, `${fs}px "Gasoek One"`);
      const aj = w > 228 ? ` textLength="228" lengthAdjust="spacingAndGlyphs"` : '';
      s += `<text x="${x}" y="${f1(MY + 160 + (1 - op) * 14)}" text-anchor="middle" font-family="Gasoek One" font-size="${fs}"${aj} fill="#FFF6E8" stroke="#1E1418" stroke-width="8" paint-order="stroke" opacity="${r3(op)}">${txt}</text>`;
    }
    return s;
  }
  // a câmera: geral em "Seven sentences"; em cada frase, um empurrão rápido para a medalha da vez; no fim, volta a geral
  function camMedalhas(t) {
    let cx = 960, z = lerp(0.96, 1.02, prog(t, K0, at(114)));
    for (let n = 1; n <= 7; n++) {
      const ta = n === 1 ? at(114) : T_ACENDE[n - 1] - 0.3, k = EZ.snap(prog(t, ta, ta + 0.32));
      if (k <= 0) break;
      const alvo = clamp(MX(n), 560, 1360) + 30 * prog(t, ta, ta + 3);
      cx = lerp(cx, alvo, k); z = lerp(z, 1.55, k);
    }
    const volta = E.inOut(prog(t, T_VOLTA, T_VOLTA + 0.9));
    cx = lerp(cx, 960, volta); z = lerp(z, 1.0, volta) + 0.03 * prog(t, T_VOLTA + 0.9, at(121));
    const [a, b] = T_ACENDE.reduce((acc, tl) => { const [x, y] = tremor(t, tl, 6, 0.22); return [acc[0] + x, acc[1] + y]; }, [0, 0]);
    return [cx, lerp(MY + 40, MY + 50, volta), z, a, b];
  }
  function scSete(t) {
    const [cx, cy, z, a, b] = camMedalhas(t);
    return out(olhar(medalhas(t), cx, cy, z, a, b), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- o véu e a gente diante dele (o mesmo do bloco 11)
  const vaza = (op) => (op <= 0.01 ? '' : `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 40}" rx="820" ry="190" fill="url(#jzGlow)" opacity="${r3(0.85 * op)}"/>` +
    `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 6}" rx="640" ry="44" fill="url(#jzGlowW)" opacity="${r3(op)}"/><rect x="${VEU.x0}" y="${VEU.y1 - 6}" width="${VEU.x1 - VEU.x0}" height="12" fill="#FFF6DC" opacity="${r3(op)}"/>`);
  function caminhoLuz(op) {
    if (op <= 0.01) return '';
    const id = 'sf12c' + (UID++);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1CF" stop-opacity="0.95"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></linearGradient>` +
      `<path d="M ${VEU.cx - 150} ${VEU.y1} L ${VEU.cx + 150} ${VEU.y1} L ${VEU.cx + 700} 1500 L ${VEU.cx - 700} 1500 Z" fill="url(#${id})" opacity="${r3(op)}"/>` +
      `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 20}" rx="520" ry="90" fill="url(#jzGlowW)" opacity="${r3(0.8 * op)}"/>`;
  }
  // vistos de costas (silhuetas com contorno de luz). passo: o 2º avança um pouco (0 a 1); vai: ele anda até a abertura
  const GENTE = [{ x: 420, y: 1100, s: 1.86 }, { x: 800, y: 1076, s: 1.7 }, { x: 1300, y: 1092, s: 1.8 }, { x: 1580, y: 1104, s: 1.9 }];
  function genteDeCostas(t, luz, passo = 0, vai = 0) {
    let s = '';
    const um = (g, i, y, sc, bob) => {
      const c = i % 2 ? MULHER_J(i) : POVO(i), cor = mix('#C9B48E', '#FFF1CF', luz);
      return OP(0.7 + 0.3 * luz, figP(g.x - 4, y - 4, sc, c, t, { sil: cor, bob }) + figP(g.x + 4, y - 4, sc, c, t, { sil: cor, bob })) + figP(g.x, y, sc, c, t, { sil: '#150E10', bob });
    };
    // o que anda está mais longe da câmera: desenha primeiro, atrás dos outros
    const g1 = GENTE[1], av = clamp(passo), iv = E.inOut(vai), x1 = lerp(g1.x, VEU.cx, iv), y1 = lerp(g1.y - 46 * av, 960, iv), s1 = lerp(g1.s * (1 - 0.05 * av), 0.9, iv);
    const andando = (passo > 0 && passo < 1) || (vai > 0 && vai < 1);
    s += um({ ...g1, x: x1 }, 1, y1, s1, andando ? -Math.abs(Math.sin(t * 7)) * 10 * s1 : 0);
    GENTE.forEach((g, i) => { if (i !== 1) s += um(g, i, g.y, g.s, 0); });
    return s;
  }

  // ---------------------------------------------------------------- 121. "The veil wasn't torn because someone finally deserved to go in."
  function scFechado(t) {
    const passo = E.inOut(prog(t, T_PASSO, T_PARA));
    const p = E.inOut(prog(t, at(121), at(122)));
    return out(olhar(veu(t, {}).tudo + vaza(0.55) + genteDeCostas(t, 0.15, passo), 960, lerp(430, 445, p), lerp(0.9, 0.97, p)), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 122. "It was torn the moment Jesus died." O rasgo de perto,
  // a câmera descendo junto; corte no fim do rasgo para o plano aberto: o véu abre e a luz bate na gente
  function scRasga(t) {
    const r = E.inOut(prog(t, T_RASGA, T_FUNDO)), yr = VEU.y0 + r * (VEU.y1 - VEU.y0);
    const s = veu(t, { rasgo: r, abre: 0.16 * r, treme: 0.4 }).tudo;
    return out(olhar(s, 960, clamp(yr - 40, 120, 620), lerp(1.7, 1.6, r), ...tremor(t, T_RASGA, 5, 0.25)), { vig: 1.4 });
  }
  function scAbre(t) {
    const ab = E.out(prog(t, T_FUNDO - 0.1, at(123) + 0.3)), luz = E.out(prog(t, T_FUNDO, T_MORREU + 0.4));
    const s = veu(t, { rasgo: 1, abre: ab, treme: 0.4 * (1 - luz) }).tudo + caminhoLuz(0.7 * luz) + genteDeCostas(t, luz, 1);
    return out(olhar(s, 960, 505, lerp(1.0, 0.95, E.out(prog(t, T_FUNDO, at(123)))), ...tremor(t, T_FUNDO, 8, 0.35)), { vig: 1.4 - 0.3 * luz });
  }
  // ---------------------------------------------------------------- 123. "The way is open." A luz forte; um deles anda para a abertura
  function scAberto(t) {
    const vai = prog(t, T_OPEN - 0.1, at(125) - 0.2);
    const z = lerp(0.95, 1.08, EZ.snap(prog(t, T_OPEN - 0.05, T_OPEN + 0.3))) + 0.03 * prog(t, T_OPEN, at(124));
    const s = veu(t, { rasgo: 1, abre: 1, luz: 1 }).tudo + caminhoLuz(0.95) + genteDeCostas(t, 1, 1, vai);
    return out(olhar(s, 960, 500, z, ...tremor(t, T_OPEN, 6, 0.3)), { vig: 1.0 });
  }
  // ---------------------------------------------------------------- 124. a câmera atravessa a abertura até a luz
  function scEntra(t) {
    const p = E.inOut(prog(t, at(124), at(125))), vai = prog(t, T_OPEN - 0.1, at(125) - 0.2);
    let s = veu(t, { rasgo: 1, abre: 1, luz: 1 }).tudo + caminhoLuz(0.95) + genteDeCostas(t, 1, 1, vai);
    // a câmera vai atrás de quem entra: fecha nele, de costas na abertura, e a luz toma o quadro
    const z = lerp(1.1, 2.6, p);
    const branco = `<rect width="${W}" height="${H}" fill="#FFF6E2" opacity="${r3(0.85 * E.in(prog(t, at(124) + 1.8, at(125))))}"/>`;
    return { svg: out(olhar(s, 960, lerp(500, 660, p), z), { vig: 1.0 - 0.4 * p }).svg + branco, html: '' };
  }

  // ---------------------------------------------------------------- 125. as três cruzes de longe, no entardecer (Marcos 15:42)
  function scEntardecer(t) {
    const id = 'sf12e' + (UID++), p = E.inOut(prog(t, at(125), at(126)));
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2440"/><stop offset="0.45" stop-color="#9A4E52"/><stop offset="0.75" stop-color="#E89A5E"/><stop offset="1" stop-color="#F7D29C"/></linearGradient>`;
    s += `<rect x="-900" y="-900" width="3720" height="2700" fill="url(#${id})"/>`;
    s += brilho(1460, 560, 700, 0.7) + `<circle cx="1460" cy="${f1(560 + 8 * p)}" r="74" fill="#FFE2A8"/>`;
    s += cloud(((200 + t * 8) % 2600) - 400, 160, 1.1, '#C97A6A', '#A0585A') + cloud(((1300 + t * 6) % 2600) - 400, 260, 0.8, '#D98E70', '#B0665E');
    s += monteChao(true);
    const col = '#140C10';
    s += cruzSil(690, 600, 0.5, col, { bow: 0.35 }) + cruzSil(1230, 600, 0.5, col, { bow: -0.35 }) + cruzSil(CRUZ.x, CRUZ.base, CRUZ.s, col, { placa: true });
    return out(olhar(s, 960, lerp(470, 455, p), lerp(1.12, 1.02, p)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 126. hoje: o celular e o app (como a pausa do bloco 7
  // de pilatos-lavou-as-maos-en: a sala, a pessoa de hoje, o celular de perto com o plano montando)
  const HOJE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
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
  function scSofa(t) {
    const t0 = at(126), tira = E.inOut(prog(t, t0, t0 + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)];
    s += fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } }).tudo;
    return out(cam(s, 1000, 560, 1.12 + 0.1 * E.inOut(prog(t, t0, T_TELA))), { vig: 0.9 });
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
    s += maoCelular(t, 960, 470, 1, telaApp(t, T_TELA + 0.1));
    const z = 1 + 0.06 * E.inOut(prog(t, T_TELA, K1)) + 0.03 * EZ.snap(prog(t, T_TELA, T_TELA + 0.3));
    return out(cam(s, 960, 520, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: at(114), f: scSete, ref: null, cut: true },
    ...[114, 115, 116, 117, 118, 119].map((i) => ({ a: i === 114 ? at(114) : T_ACENDE[i - 114] - 0.3, b: T_ACENDE[i - 113] - 0.3, f: scSete, ref: null, cut: true })),
    { a: T_ACENDE[6] - 0.3, b: at(121), f: scSete, ref: null, cut: true },
    { a: at(121), b: T_RASGA - 0.3, f: scFechado, ref: 'Mark 15:38', cut: true },
    { a: T_RASGA - 0.3, b: T_FUNDO, f: scRasga, ref: null, cut: true },
    { a: T_FUNDO, b: at(123), f: scAbre, ref: null, cut: true },
    { a: at(123), b: at(124), f: scAberto, ref: null, cut: true },
    { a: at(124), b: at(125), f: scEntra, ref: null },
    { a: at(125), b: at(126), f: scEntardecer, ref: null, cut: true },
    { a: at(126), b: T_TELA, f: scSofa, ref: null, cut: true },
    { a: T_TELA, b: K1, f: scTela, ref: null, cut: true },
  ];
  const som = [
    [K0 + 0.1, 'whoosh2', 0.22],
    ...T_ACENDE.map((tl, i) => [tl, 'marca', 0.28 + 0.02 * i]),
    [T_VOLTA, 'riser', 0.2],
    [T_PASSO, 'passos_b', 0.18],
    [T_RASGA, 'rasgo', 0.75, T_FUNDO - T_RASGA + 0.3], [T_MORREU, 'ceu_abre', 0.3],
    [T_OPEN, 'ceu_abre', 0.45], [T_OPEN + 0.3, 'passos_b', 0.14],
    [at(124) + 0.2, 'riser', 0.25],
    [at(125), 'brisa', 0.22, at(126) - at(125)],
    [at(126) + 0.1, 'pano', 0.3], [at(126) + 0.7, 'toque', 0.35],
    [T_TELA, 'whoosh2', 0.28], [T_TELA + 0.12, 'notificacao', 0.32], ...[0, 1, 2, 3, 4].map((i) => [T_TELA + 0.1 + 1.1 + i * 0.35, 'toque', 0.24]),
  ];
  return { cenas, som };
})();
