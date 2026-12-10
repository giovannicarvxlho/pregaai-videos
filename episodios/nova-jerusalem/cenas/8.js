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
