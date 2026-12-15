// Bloco 3: o primeiro nome, na sarça (parte 3 do roteiro, frases 14 a 24; Êxodo 3:1-14).
// Planos: Moisés pastoreando no deserto, com três ovelhas, até o Horebe; ele vê a sarça; a sarça pega fogo e não se
// queima; ele chega perto e a voz chama do meio do fogo ("Moisés, Moisés!", o fogo pulsa); tira as sandálias; a sarça
// fala; uma memória em sépia do povo no Egito carregando tijolos (sem violência), que levanta o rosto no "clamor";
// "Visto. Escutado." no fogo; Moisés olha para trás (o Egito) e faz as duas perguntas, com boca e gesto; a luta de Jacó
// lembrada em sépia; a sarça responde e entra o cartão do 1º nome; a sarça termina a frase; e volta tudo: a sarça
// acesa diante do monte. Deus não aparece: só a voz (o fogo pulsando) e a luz.
const BLOCO_3 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const mundo = (P, L) => { const a = ((P.lean || 0) * PI) / 180, lx = L[0] * P.s * (P.flip ? -1 : 1), ly = L[1] * P.s; return [P.x + lx * Math.cos(a) - ly * Math.sin(a), P.y + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const local = (P, M) => { const a = (-(P.lean || 0) * PI) / 180, dx = M[0] - P.x, dy = M[1] - P.y; return [((dx * Math.cos(a) - dy * Math.sin(a)) / P.s) * (P.flip ? -1 : 1), (dx * Math.sin(a) + dy * Math.cos(a)) / P.s]; };
  const DESCALCO = { ...MOISES, shoe: MOISES.skin };
  const comVara = { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) };

  // ================================================================ peças deste bloco
  // ovelha (sem chifre): lã em bolas, cabeça escura com orelhas. Pés em (x, y); s = 1: ~230 px. o.anda (fase), o.flip,
  // o.pasta (0 a 1: a cabeça desce até o chão).
  function ovelha(x, y, s, t, o = {}) {
    const an = o.anda, pa = clamp(o.pasta || 0);
    const perna = (px, ph) => { const a = an == null ? 0 : Math.sin(an + ph) * 18; return `<g transform="rotate(${f1(a)} ${px} -60)"><line x1="${px}" y1="-60" x2="${px}" y2="-4" ${stk(15)}/><line x1="${px}" y1="-60" x2="${px}" y2="-4" stroke="#3A2E28" stroke-width="7" stroke-linecap="round"/></g>`; };
    const bob = an == null ? Math.sin(t * 2 + x) * 1.5 : Math.abs(Math.sin(an)) * -4;
    let g = `<ellipse cx="0" cy="0" rx="105" ry="12" fill="#000" opacity="0.16"/>` + perna(-62, 0) + perna(-36, PI) + perna(46, PI) + perna(70, 0);
    const L = [[-70, -96, 38], [-28, -112, 44], [22, -112, 44], [62, -98, 38], [-46, -74, 34], [34, -72, 36], [-90, -82, 28], [0, -88, 42]];
    let la = L.map(([a, b, rr]) => `<circle cx="${a}" cy="${b + 5}" r="${rr + 5}" fill="${OL}"/>`).join('') + L.map(([a, b, rr]) => `<circle cx="${a}" cy="${b}" r="${rr}" fill="#F1EADC"/>`).join('') +
      L.map(([a, b, rr]) => `<path d="M ${a - rr * 0.5} ${b - rr * 0.2} q ${rr * 0.25} -${rr * 0.3} ${rr * 0.5} 0" fill="none" stroke="#C9BFA8" stroke-width="4" stroke-linecap="round"/>`).join('');
    g += `<g transform="translate(0 ${f1(bob)})">${la}</g>`;
    const hx = 104, hy = lerp(-118, -40, pa) + bob, rot = lerp(14, 58, pa);
    g += `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(rot)})"><ellipse cx="-18" cy="-14" rx="18" ry="9" fill="#3A2E28" ${stk(4)} transform="rotate(-30 -18 -14)"/>` +
      `<path d="M -26 -18 Q 8 -34 40 -8 Q 52 10 38 22 Q 8 32 -20 18 Z" fill="#3A2E28" ${stk(5)}/><circle cx="16" cy="-6" r="4.5" fill="#F1EADC"/><circle cx="-24" cy="-26" r="20" fill="#F1EADC" ${stk(4)}/></g>`;
    return G(x, y, s * (o.flip ? -1 : 1), g, 0, s);
  }

  // o Horebe, "o monte de Deus" (Êx 3:1): um monte grande e pedregoso. Base no meio em (x, y); s = 1: ~1500 px de
  // largura e ~620 px de altura.
  function horebe(x, y, s) {
    const P = 'M -820 30 L -640 -90 L -520 -150 L -380 -300 L -300 -330 L -170 -500 L -60 -590 L 20 -620 L 110 -560 L 230 -470 L 330 -350 L 470 -260 L 610 -150 L 760 -60 L 860 30 Z';
    let g = `<path d="${P}" fill="#B48A78" ${stk(7, '#6E5048')}/>`;
    const id = 'hrb' + (UID++);
    g += `<clipPath id="${id}"><path d="${P}"/></clipPath><g clip-path="url(#${id})">`;
    g += `<path d="M 20 -640 L 110 -560 L 230 -470 L 330 -350 L 470 -260 L 610 -150 L 760 -60 L 900 40 L 120 40 L 60 -300 Z" fill="#8C6A5C" opacity="0.75"/>`;
    g += `<path d="M -300 -330 L -230 -160 L -260 30 M -60 -590 L -110 -380 L -40 -150 M 230 -470 L 170 -300 L 220 -100 M 470 -260 L 430 -120" fill="none" stroke="#6E5048" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`;
    g += `<path d="M -520 -150 q 40 30 30 90 M -380 -300 q 30 40 10 110 M 330 -350 q -20 60 10 120 M 610 -150 q -10 40 20 90" fill="none" stroke="#E2B8A0" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`;
    g += `<rect x="-900" y="-60" width="1800" height="100" fill="#F0C48E" opacity="0.35"/></g>`;
    return G(x, y, s, g);
  }

  // o deserto do Horebe à tarde: céu, o monte, as colinas e as dunas (as dunas iguais às do deserto() do comum)
  function paisagem(t, o = {}) {
    const Y = o.y ?? 600, A = areia('tarde'), r = rng(o.seed || 31);
    let s = ceu('tarde', t, { solX: o.solX ?? 360, solY: o.solY ?? 280 });
    if (o.horebe !== false) s += horebe(o.hx ?? 1300, Y + 20, o.hs ?? 0.8);
    s += montanhas(t, { hora: 'tarde', y: Y + 10, alto: 0.4, seed: 37, vales: [o.hx ?? 1300] });
    const duna = (y0, amp, f, ph, cor, linha) => { let d = `M -700 ${y0 + 40}`; for (let x = -700; x <= 2620; x += 40) d += ` L ${x} ${f1(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + ph)) - amp * 0.25 * Math.sin(x * f * 2.7 + ph * 2))}`; return `<path d="${d} L 2620 1700 L -700 1700 Z" fill="${cor}" stroke="${linha}" stroke-width="4" stroke-linejoin="round"/>`; };
    s += duna(Y + 20, 30, 0.0024, r() * 6, A[0], shade(A[0], 0.85));
    s += duna(Y + 110, 50, 0.0017, r() * 6, A[1], shade(A[1], 0.8));
    s += duna(Y + 260, 60, 0.0012, r() * 6, A[2], shade(A[2], 0.7));
    for (let i = 0; i < 22; i++) { const x = -500 + r() * 2900, y = Y + 160 + r() * 700, w = 60 + r() * 110; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w / 2)} -10 ${f1(w)} 0" fill="none" stroke="${shade(A[2], 0.82)}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`; }
    for (let i = 0; i < 6; i++) { const x = -400 + r() * 2700, y = Y + 140 + r() * 650, k = 0.6 + r() * 0.6; let g = ''; for (let j = -3; j <= 3; j++) g += `<path d="M 0 0 Q ${j * 6} -20 ${j * 14} ${-30 - Math.abs(3 - Math.abs(j)) * 10}" fill="none" stroke="#8A7A4A" stroke-width="4" stroke-linecap="round"/>`; s += G(x, y, k, g); }
    return s;
  }
  // a luz quente da sarça no chão e no ar (por cima do cenário, por baixo dos bonecos)
  const luzChao = (x, y, r, op) => `<g style="mix-blend-mode:screen">${brilho(x, y, r, op, 'pnLuzQ')}</g>`;

  // a fala do fogo (0 a 1), suavizada: o falar() do boneco, mas o fogo não fecha de uma vez
  const voz = (t, a, b) => Math.max(falaEntre(t, a, b), 0.55 * clamp(prog(t, a - 0.1, a + 0.1)) * clamp(1 - prog(t, b, b + 0.3)));

  // sandália (de cima): sola e duas tiras. Centro em (0, 0), comprimento ~260
  const sandalia = (rot = 0) => `<g transform="rotate(${f1(rot)})"><ellipse cx="0" cy="22" rx="138" ry="48" fill="#5A3A22" ${stk(6)}/><ellipse cx="0" cy="12" rx="126" ry="40" fill="#8A5A33"/>` +
    `<path d="M -40 -26 Q -30 30 -46 54 M 44 -30 Q 54 26 40 54" fill="none" ${stk(26)}/><path d="M -40 -26 Q -30 30 -46 54 M 44 -30 Q 54 26 40 54" fill="none" stroke="#6B4A33" stroke-width="15" stroke-linecap="round"/></g>`;
  // pé (de lado, grande): Centro em (0, 0)
  const pe = (c, sola) => (sola ? `<ellipse cx="0" cy="52" rx="140" ry="34" fill="#5A3A22" ${stk(6)}/>` : '') +
    `<path d="M -110 30 Q -126 -10 -96 -40 L -60 -150 L 20 -150 L 30 -60 Q 110 -50 140 4 Q 150 40 110 46 L -96 46 Q -116 44 -110 30 Z" fill="${c}" ${stk(6)}/>` +
    (sola ? `<path d="M -40 -40 Q -20 30 -50 46 M 50 -50 Q 66 10 44 46" fill="none" ${stk(26)}/><path d="M -40 -40 Q -20 30 -50 46 M 50 -50 Q 66 10 44 46" fill="none" stroke="#6B4A33" stroke-width="15" stroke-linecap="round"/>` : '');

  // a sandália vazia, de lado: a sola e as tiras em arco
  const solaVazia = `<ellipse cx="0" cy="52" rx="140" ry="30" fill="#5A3A22" ${stk(6)}/><ellipse cx="0" cy="46" rx="128" ry="18" fill="#8A5A33"/>` +
    `<path d="M -60 48 Q -56 -30 -20 -30 Q 6 -30 4 48 M 20 48 Q 30 -50 70 -40 Q 96 -30 84 48" fill="none" ${stk(24)}/><path d="M -60 48 Q -56 -30 -20 -30 Q 6 -30 4 48 M 20 48 Q 30 -50 70 -40 Q 96 -30 84 48" fill="none" stroke="#6B4A33" stroke-width="13" stroke-linecap="round"/>`;

  // os trabalhadores no Egito (Êx 1:14; 3:7): tijolos nos braços, o corpo curvado
  const tijolos = `<rect x="-62" y="-30" width="124" height="30" fill="#B5653E" ${stk(5)}/><rect x="-54" y="-60" width="108" height="30" fill="#C2744A" ${stk(5)}/><path d="M -10 -30 L -10 0 M 20 -60 L 20 -30" stroke="${OL}" stroke-width="4"/>`;
  function trabalhador(x, y, s, i, t, o = {}) {
    const P = { x, y, s, lean: o.lean ?? 7, flip: o.flip };
    const c = POVO(i + 2), sobe = clamp(o.sobe || 0);
    const F = fig({ ...P, c, t, walk: o.anda, bob: o.anda == null ? Math.sin(t * 1.6 + i) * 2 : 0,
      face: { look: lerp2([0.7, 0.45], [0.15, -0.95], sobe), blink: Math.max(piscar(t, i * 0.9), 0.45 * sobe), brow: [[lerp(-0.4, -0.8, sobe), lerp(0.15, 0.8, sobe)], [lerp(-0.4, -0.8, sobe), lerp(0.15, 0.8, sobe)]], curve: -0.45, open: o.open || 0, mouth: (o.open || 0) > 0.05 ? 'o' : undefined, tilt: lerp(8, -10, sobe) },
      armR: { to: [44, -196], hand: 'mitt', front: true }, armL: { to: [-44, -196], hand: 'mitt', front: true } });
    const [bx, by] = mundo(P, [0, -206]);
    return F.sombra + F.tras + F.pes + F.corpo + F.ombros + F.cabeca + G(bx, by, s, tijolos, P.lean) + F.bracoL + F.bracoR;
  }
  function egito(t, o = {}) {
    let s = ceu('dia', t, { nuvens: false });
    s += `<rect x="-600" y="380" width="3200" height="300" fill="#C9A06A" ${stk(6)}/>`;
    for (let r = 0; r < 6; r++) for (let k = -12; k < 40; k++) s += `<rect x="${k * 96 + (r % 2) * 48}" y="${390 + r * 46}" width="96" height="46" fill="none" stroke="#8A6A44" stroke-width="4"/>`;
    s += `<rect x="-600" y="660" width="3200" height="900" fill="#D9BC8C" ${stk(6)}/>`;
    s += `<path d="M -400 760 q 60 -8 120 0 M 500 820 q 50 -8 100 0 M 1400 790 q 60 -8 120 0" fill="none" stroke="#B8986A" stroke-width="5" stroke-linecap="round"/>`;
    // pilhas de tijolos no chão
    [[180, 700], [1700, 690]].forEach(([px, py]) => { s += G(px, py, 0.9, tijolos) + G(px + 30, py - 60, 0.9, tijolos); });
    return s;
  }

  // a luta de Jacó lembrada (Gn 32:24), em silhueta contra o amanhecer: a mesma do bloco 2, mais simples
  const HOMEM = { skin: '#7A5A44', hair: '#2A1D16', hairType: 'cloth', cloth: '#4E423C', band: '#3A2E28', beard: true, beardLen: 12, robe: '#463A36', sash: '#2E2622', shoe: '#2A1E1A' };
  function lutaLembrada(t) {
    const s = 0.82, dx = Math.sin(t * 1.7) * 18 * s, osc = Math.sin(t * 2.3) * 4;
    const J = { x: 960 - 205 * s + dx, y: 900, s, lean: 9 + osc }, Hm = { x: 960 + 205 * s + dx, y: 900, s, flip: true, lean: -(9 - osc) };
    const fJ = fig({ ...J, c: JACO, t, bob: Math.sin(t * 3.1) * 3, face: { look: [0.8, -0.2], brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3 },
      armR: { to: local(J, mundo(Hm, [30, -282])), hand: 'fist' }, armL: { to: local(J, mundo(Hm, [76, -190])), hand: 'fist', front: true } });
    const fH = fig({ ...Hm, c: HOMEM, t, bob: Math.sin(t * 3.1 + 1) * 3, face: {},
      armR: { to: local(Hm, mundo(J, [30, -282])), hand: 'fist' }, armL: { to: local(Hm, mundo(J, [76, -190])), hand: 'fist', front: true } });
    let g = ceu('aurora', t, { solX: 960, solY: 650 }) + montanhas(t, { hora: 'aurora', y: 720, alto: 0.45, seed: 14, vales: [960] });
    g += `<path d="M -600 1500 L -600 900 Q 300 880 960 905 Q 1600 925 2520 885 L 2520 1500 Z" fill="#4A3640" ${stk(6)}/>`;
    g += sil(fH.sombra + fH.tras + fH.pes + fH.corpo + fH.ombros + fH.cabeca + fH.bracoL, { rim: 'pnRimQ', dx: -5, dy: -4 });
    g += sil(fJ.tudo, { rim: 'pnRimQ', dx: 5, dy: -4 }) + sil(fH.bracoR, { rim: 'pnRimQ', dx: -5, dy: -4 });
    return ND_DEFS + g;
  }

  // ================================================================ 14. "O primeiro nome nasce num deserto"
  // Moisés atravessa o deserto com a vara, atrás de três ovelhas; a câmera vai junto (Êx 3:1)
  function scDeserto(t) {
    const t0 = LIMITES[2], t1 = pw(14, 'perto'), p = prog(t, t0, t1 + 2.6), ph = t * 5.2;
    const x = lerp(420, 860, p);
    let s = paisagem(t, { y: 580, hx: 1750, hs: 0.75 });
    s += ovelha(x + 470, 905, 0.5, t, { anda: ph + 1 }) + ovelha(x + 640, 925, 0.52, t, { anda: ph + 2.2 }) + ovelha(x + 300, 935, 0.48, t, { anda: ph + 0.4 });
    s += fig({ x, y: 945, s: 0.62, c: MOISES, t, walk: ph, face: { look: [0.9, 0.1], blink: piscar(t, 0.2) }, armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, t1)), 1.22, 1.08);
    return quadro(olhar(s, x + 260, 720, z), { vig: 1.3 });
  }

  // ================================================================ 14. "...perto de Horebe, o monte de Deus."
  // a câmera recua e sobe: o monte enorme, Moisés e as ovelhas pequenos lá embaixo
  function scHorebe(t) {
    const t0 = pw(14, 'perto'), tH = pw(14, 'horebe'), ph = t * 5.2, x = lerp(860, 1000, prog(t, t0, at(15)));
    let s = paisagem(t, { y: 600, hx: 1250, hs: 0.95, solX: 300, solY: 260 });
    s += ovelha(x + 190, 800, 0.26, t, { anda: ph + 1 }) + ovelha(x + 270, 808, 0.27, t, { anda: ph + 2.2 }) + ovelha(x + 110, 812, 0.25, t, { anda: ph + 0.4 });
    s += fig({ x, y: 818, s: 0.33, c: MOISES, t, walk: ph, face: { look: [0.9, -0.2] }, armR: comVara }).tudo;
    const k = E.inOut(prog(t, t0, tH + 1.2));
    const z = zl(k, 1.5, 1.0) + 0.03 * EZ.snap(prog(t, tH - 0.08, tH + 0.12));
    return quadro(olhar(s, lerp(x + 120, 1150, k), lerp(720, 540, k), z), { vig: 1.3 });
  }

  // ================================================================ 15. "Aí ele vê uma sarça pegando fogo."
  // de perto: Moisés vira o rosto para a direita e arregala os olhos; a luz quente chega pela direita
  function scVe(t) {
    const t0 = at(15), tV = pw(15, 'vê'), v = E.out(prog(t, tV - 0.15, tV + 0.25));
    let s = paisagem(t, { y: 560, hx: 600, hs: 0.8 });
    s += luzChao(2000, 600, 900, 0.3 + 0.5 * v);
    s += fig({ x: 820, y: 1090, s: 1.05, c: MOISES, t, lean: -3 * v, face: { look: lerp2([-0.35, 0.15], [0.95, -0.05], v), blink: v > 0.5 ? 0 : piscar(t, 0.5), wide: 0.55 * v, brow: [[-0.1, lerp(0.2, 0.9, v)], [-0.1, lerp(0.2, 0.9, v)]], curve: lerp(0, -0.2, v) }, armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, pw(15, 'pegando'))), 1.12, 1.3);
    return quadro(olhar(s, lerp(860, 900, v), 600, z), { vig: 1.35 });
  }

  // ================================================================ 15. "...pegando fogo. Só que a sarça não se queimava."
  // a sarça pega fogo; no "não se queimava" a câmera entra nas folhas verdes, inteiras debaixo do fogo (Êx 3:2)
  function scSarca(t) {
    const t0 = pw(15, 'pegando'), tS = pw(15, 'só'), fo = EZ.over(prog(t, t0 + 0.1, t0 + 0.6));
    let s = paisagem(t, { y: 560, hx: 1500, hs: 0.8 }) + luzChao(1080, 700, 700 * fo, 0.7 * fo);
    s += sarca(1080, 860, 1.0, t, { fogo: fo });
    const k = E.inOut(prog(t, tS, pw(15, 'queimava') + 0.2));
    const z = zl(k, 1.05, 1.75) + 0.03 * EZ.snap(prog(t, t0 + 0.05, t0 + 0.25)), [tx, ty] = tremor(t, t0 + 0.1, 8, 0.35);
    return quadro(olhar(s, lerp(1040, 1080, k), lerp(600, 760, k), z, tx, ty), { vig: 1.35 });
  }

  // ================================================================ 16. "Ele chega perto e uma voz chama do meio do fogo:"
  // Moisés anda até a sarça e para; na "voz" ele estanca, e o fogo cresce
  function scChega(t) {
    const t0 = at(16), tP = pw(16, 'perto') + 0.5, tV = pw(16, 'voz'), pa = prog(t, t0, tP), anda = t < tP;
    const x = lerp(470, 860, E.out(pa)), susto = E.out(prog(t, tV - 0.1, tV + 0.3));
    const fala = voz(t, pw(16, 'chama'), pw(16, 'fogo') + 0.4) * 0.5;
    let s = paisagem(t, { y: 560, hx: 1700, hs: 0.75 }) + luzChao(1400, 760, 700, 0.6 + 0.2 * fala);
    s += sarca(1400, 900, 0.78, t, { fala });
    s += fig({ x, y: 950, s: 0.72, c: MOISES, t, walk: anda ? t * 5 : null, lean: -4 * susto, bob: anda ? 0 : Math.sin(t * 1.5) * 2,
      face: { look: [0.95, -0.1], blink: susto > 0.5 ? 0 : piscar(t, 0.3), wide: 0.5 * susto, brow: [[-0.1, 0.3 + 0.5 * susto], [-0.1, 0.3 + 0.5 * susto]] }, armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, pw(16, 'moisés'))), 1.0, 1.16);
    return quadro(olhar(s, lerp(860, 1080, E.inOut(pa)), 640, z), { vig: 1.3 });
  }

  // ================================================================ 16. "'Moisés, Moisés!'"
  // por cima do ombro de Moisés (de costas): o fogo pulsa em cada "Moisés", com um empurrão de câmera (Êx 3:4)
  function scChama(t) {
    const m1 = pw(16, 'moisés'), m2 = wtn(16, 'moisés', 2, -0.04);
    const fala = Math.max(voz(t, m1, m1 + 0.75), voz(t, m2, fim(16)));
    let s = paisagem(t, { y: 560, hx: 1550, hs: 0.8 }) + luzChao(1240, 700, 800, 0.7 + 0.25 * fala);
    s += sarca(1240, 820, 0.85, t, { fala });
    s += costas({ x: 600, y: 1130, s: 1.05, c: MOISES, t, bob: Math.sin(t * 1.4) * 2, lean: -2 + 2 * fala, luz: [1, 0.7 + 0.3 * fala], armR: comVara, armL: { to: [-90, -140] } }).tudo;
    const z = 1.12 + 0.07 * E.inOut(prog(t, m1, at(17))) + 0.07 * EZ.snap(prog(t, m1 - 0.06, m1 + 0.14)) + 0.07 * EZ.snap(prog(t, m2 - 0.06, m2 + 0.14));
    return quadro(olhar(s, lerp(960, 1080, prog(t, m1, at(17))), 610, z), { vig: 1.35 });
  }

  // ================================================================ 17. "'Tire as sandálias dos pés...'"
  // os pés de Moisés, de perto: a mão desce e tira a sandália; o pé fica descalço na areia (Êx 3:5)
  function scSandalia(t) {
    const t0 = at(17), tS = pw(17, 'sandálias'), tP = pw(17, 'pés'), A = areia('tarde');
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="${A[1]}"/>`;
    s += `<rect x="-600" y="-500" width="3120" height="560" fill="${A[0]}" ${stk(5)}/>`;
    for (let i = 0; i < 9; i++) { const r = rng(70 + i), x = -200 + r() * 2300, y = 120 + r() * 900, w = 80 + r() * 120; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w / 2)} -12 ${f1(w)} 0" fill="none" stroke="${shade(A[1], 0.82)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`; }
    s += luzChao(2100, 500, 1100, 0.6);
    // as sandálias ficam no chão; cada pé sai da sua e pisa descalço na areia ao lado
    s += G(1130, 690, 1, solaVazia) + G(700, 700, 1, solaVazia);
    const passo = (tA, de, para) => { const P = kf2(t, [[tA, de], [tA + 0.3, [lerp(de[0], para[0], 0.35), de[1] - 110], E.out], [tA + 0.65, para, E.in]]); return [P, 16 * Math.sin(PI * prog(t, tA, tA + 0.65))]; };
    const [PR, rR] = passo(tS + 0.05, [1130, 690], [1300, 700]), [PL, rL] = passo(tP + 0.05, [700, 700], [520, 712]);
    s += G(PL[0], PL[1], 1, pe(MOISES.skin, false), -rL) + G(PR[0], PR[1], 1, pe(MOISES.skin, false), -rR);
    s += `<path d="M 380 -300 L 1480 -300 L 1490 520 Q 1390 560 1290 530 Q 1180 570 1060 535 Q 940 565 830 530 Q 720 560 600 528 Q 480 555 370 520 Z" fill="${MOISES.robe}" ${stk(7)}/>`;
    s += `<path d="M 560 300 L 580 520 M 860 260 L 850 535 M 1180 280 L 1200 540" fill="none" stroke="${shade(MOISES.robe, 0.75)}" stroke-width="6" stroke-linecap="round"/>`;
    const k = E.inOut(prog(t, t0, pw(17, 'pois')));
    const z = zl(k, 1.0, 1.12) + 0.03 * EZ.snap(prog(t, tS + 0.6, tS + 0.8));
    return quadro(olhar(s, lerp(1000, 900, k), 520, z), { vig: 1.35 });
  }

  // ================================================================ 17. "'...pois o lugar em que você está é terra santa.'"
  // Moisés descalço, de cabeça baixa, as sandálias no chão; o fogo fala; a câmera recua e mostra os dois
  function scDescalco(t) {
    const t0 = pw(17, 'pois'), fala = voz(t, seg(17), fim(17)), k = E.inOut(prog(t, t0, at(18)));
    let s = paisagem(t, { y: 560, hx: 1500, hs: 0.8 }) + luzChao(1330, 720, 800, 0.65 + 0.25 * fala);
    s += sarca(1330, 900, 0.8, t, { fala });
    s += G(600, 962, 0.32, solaVazia) + G(680, 985, 0.32, solaVazia);
    s += fig({ x: 780, y: 950, s: 0.85, c: DESCALCO, t, lean: 4, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.6, 0.85], blink: 0.35 + 0.3 * piscar(t, 0.8), brow: [[-0.3, 0.25], [-0.3, 0.25]], tilt: 10 },
      armR: { to: [40, -190], hand: 'mitt', front: true }, armL: { to: [-40, -186], hand: 'mitt', front: true } }).tudo;
    const z = zl(k, 1.45, 1.05);
    return quadro(olhar(s, lerp(820, 1040, k), lerp(640, 640, k), z), { vig: 1.35 });
  }

  // ================================================================ 18. "E Deus disse: 'De fato tenho visto...'"
  // a sarça de frente, falando; a câmera entra devagar (Êx 3:7)
  function scVoz(t) {
    const t0 = at(18), fala = voz(t, pw(18, 'de'), fim(18));
    let s = paisagem(t, { y: 560, hx: 960, hs: 0.95 }) + luzChao(960, 700, 900, 0.7 + 0.25 * fala);
    s += sarca(960, 900, 1.1, t, { fala });
    const z = zl(E.inOut(prog(t, t0, pw(18, 'visto') + 0.3)), 1.08, 1.38);
    return quadro(olhar(s, 960, lerp(560, 640, prog(t, t0, pw(18, 'visto'))), z), { vig: 1.35 });
  }

  // ================================================================ 18. "...a opressão sobre o meu povo no Egito..."
  // memória em sépia: o povo carregando tijolos junto de um muro, curvado e cansado (sem violência)
  function scEgito(t) {
    const t0 = pw(18, 'visto'), p = prog(t, t0, wtn(18, 'e', 2, -0.04) + 1);
    let g = egito(t);
    [[-60, 0, 0.66, 2.1], [330, 1, 0.7, 0.6], [720, 2, 0.68, 3.3], [1110, 3, 0.72, 1.4], [1500, 4, 0.66, 2.7]].forEach(([x0, i, sc, ph]) => {
      const x = x0 + p * 220;
      g += trabalhador(x, 880 + (i % 2) * 22, sc, i, t, { anda: t * 3.2 + ph, lean: 9 });
    });
    const z = zl(E.inOut(p), 1.05, 1.16);
    return memoria(olhar(g, lerp(820, 1020, p), 560, z), t, t0);
  }

  // ================================================================ 18. "...e também tenho escutado o seu clamor."
  // a memória mais de perto: dois deles param e, no "clamor", levantam o rosto e gritam
  function scClamor(t) {
    const t0 = wtn(18, 'e', 2, -0.04), tC = pw(18, 'clamor'), sobe = E.out(prog(t, tC - 0.35, tC + 0.25));
    const grito = t > tC - 0.1 && t < fim(18) + 0.4 ? 0.6 + 0.3 * Math.sin(t * 9) : 0;
    let g = egito(t);
    g += trabalhador(760, 900, 0.95, 1, t, { sobe, open: grito, lean: lerp(9, 2, sobe) });
    g += trabalhador(1160, 920, 0.98, 3, t + 0.7, { sobe: E.out(prog(t, tC - 0.25, tC + 0.35)), open: grito * 0.9, lean: lerp(9, 2, sobe), flip: true });
    const z = zl(E.inOut(prog(t, t0, at(19))), 1.12, 1.32) + 0.04 * EZ.snap(prog(t, tC - 0.05, tC + 0.15));
    return memoria(olhar(g, 960, lerp(600, 560, sobe), z), t, t0, { semClarao: true });
  }

  // ================================================================ 19. "Visto. Escutado. Guarda essas duas palavras."
  // de volta ao fogo: um clarão e um empurrão de câmera em cada palavra
  function scDuas(t) {
    const tA = pw(19, 'visto'), tB = pw(19, 'escutado');
    const fa = Math.max(0.35 * clamp(1 - Math.abs(t - tA - 0.2) / 0.5), 0.35 * clamp(1 - Math.abs(t - tB - 0.25) / 0.6));
    let s = paisagem(t, { y: 560, hx: 1100, hs: 0.95 }) + luzChao(960, 720, 900, 0.7 + 0.4 * fa);
    s += sarca(960, 880, 1.1, t, { fala: fa });
    const z = zl(E.inOut(prog(t, at(19), at(20))), 1.3, 1.62) + 0.1 * EZ.snap(prog(t, tA - 0.06, tA + 0.14)) + 0.1 * EZ.snap(prog(t, tB - 0.06, tB + 0.14));
    return quadro(olhar(s, 960, 680, z), { vig: 1.4 });
  }

  // ================================================================ 20. "Deus mandou Moisés de volta ao Egito. E Moisés fez duas perguntas."
  // Moisés de plano médio; no "Egito" olha para trás (para a esquerda); depois volta à sarça (Êx 3:10)
  function scVolta(t) {
    const t0 = at(20), tE = pw(20, 'egito'), tB = pw(20, 'e'), tP = pw(20, 'perguntas');
    const tras = E.inOut(prog(t, tE - 0.3, tE + 0.2)) * (1 - E.inOut(prog(t, tB - 0.1, tB + 0.35)));
    let s = paisagem(t, { y: 560, hx: 700, hs: 0.8 }) + luzChao(1900, 760, 900, 0.75);
    s += sarca(1640, 930, 0.75, t, { fala: 0 });
    s += fig({ x: 800, y: 1080, s: 1.0, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2, lean: -2 * tras,
      face: { look: lerp2([0.9, -0.05], [-0.95, 0.05], tras), blink: piscar(t, 0.9), brow: [[lerp(-0.1, -0.45, tras), lerp(0.4, 0.6, tras)], [lerp(-0.1, -0.45, tras), lerp(0.4, 0.6, tras)]], curve: -0.25 * tras, tilt: -6 * tras },
      armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, at(21))), 1.12, 1.28) + 0.05 * EZ.snap(prog(t, tP - 0.06, tP + 0.14));
    return quadro(olhar(s, lerp(980, 880, tras), 600, z), { vig: 1.35 });
  }

  // ================================================================ 21. "A primeira: 'Quem sou eu?'"
  // de perto: Moisés põe a mão no peito e pergunta (Êx 3:11)
  function scQuem(t) {
    const t0 = at(21), tQ = pw(21, 'quem'), fala = falaEntre(t, tQ, fim(21)), mao = E.inOut(prog(t, tQ - 0.5, tQ));
    let s = paisagem(t, { y: 520, hx: 600, hs: 0.8 }) + luzChao(1900, 640, 900, 0.75);
    const toR = lerp2([108, -128], [14, -250], mao);
    s += fig({ x: 840, y: 1110, s: 1.3, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.85, -0.15], blink: piscar(t, 0.15), brow: [[-0.45, 0.6], [-0.45, 0.6]], open: fala * 0.8, curve: -0.35, mw: 22 },
      armR: { to: toR, hand: 'mitt', front: mao > 0.3 } }).tudo;
    const z = zl(E.inOut(prog(t, t0, at(22))), 1.22, 1.42);
    return quadro(olhar(s, 900, 640, z), { vig: 1.35 });
  }

  // ================================================================ 22. "A segunda é a mesma de Jacó:"
  // memória: a luta de Jacó, em sépia
  function scLembra(t) {
    const t0 = at(22), z = zl(E.inOut(prog(t, t0, pw(22, 'qual'))), 1.0, 1.15);
    return memoria(olhar(lutaLembrada(t), 960, 640, z), t, t0);
  }

  // ================================================================ 22. "'Qual é o nome dele?'"
  // Moisés estende a mão aberta para a sarça e pergunta; depois espera (Êx 3:13)
  function scQual(t) {
    const t0 = pw(22, 'qual'), fala = falaEntre(t, t0, fim(22)), mao = E.out(prog(t, t0 - 0.1, t0 + 0.35));
    let s = paisagem(t, { y: 540, hx: 700, hs: 0.8 }) + luzChao(1900, 700, 900, 0.75);
    s += fig({ x: 820, y: 1130, s: 1.15, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2, lean: -2 * mao,
      face: { look: [0.9, -0.2], blink: piscar(t, 0.6), brow: [[-0.3, 0.75], [-0.3, 0.75]], open: fala * 0.85, curve: -0.1, mw: 22 },
      armR: { to: lerp2([108, -128], [196, -236], mao), hand: 'open' } }).tudo;
    const z = zl(E.inOut(prog(t, t0, pw(23, 'vez'))), 1.2, 1.36);
    return quadro(olhar(s, 940, 640, z), { vig: 1.35 });
  }

  // ================================================================ 23. "Dessa vez veio resposta:"
  // o fogo cresce e a câmera entra nele, até o clarão que abre o cartão
  function scResposta(t) {
    const t0 = pw(23, 'vez'), tR = pw(23, 'resposta'), tE = pw(23, 'eu');
    const fa = E.inOut(prog(t, tR - 0.3, tE));
    let s = paisagem(t, { y: 560, hx: 1000, hs: 0.95 }) + luzChao(960, 700, 900 + 300 * fa, 0.7 + 0.3 * fa);
    s += sarca(960, 900, 1.1, t, { fala: fa });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 640, 1400, 0.6 * E.in(prog(t, tE - 0.6, tE)), 'jzGlowW')}</g>`;
    const [tx, ty] = tremor(t, tR, 6, 0.6);
    const z = zl(E.in(prog(t, t0, tE)), 1.1, 1.65);
    return quadro(olhar(s, 960, lerp(620, 680, prog(t, t0, tE)), z, tx, ty), { vig: 1.35 });
  }

  // ================================================================ 23. "'Eu Sou o que Sou.'" — o cartão do 1º nome
  const scNome = (t) => nomeCard(t, pw(23, 'eu'), 1);

  // ================================================================ 23. "'Diga: Eu Sou me enviou a vocês.'"
  // os dois no quadro: o fogo termina a frase e Moisés escuta, de olhos abertos (Êx 3:14)
  function scEnviou(t) {
    const t0 = wtn(23, 'eu', 2, -0.04), fala = voz(t, t0, fim(23));
    let s = paisagem(t, { y: 560, hx: 1500, hs: 0.8 }) + luzChao(1300, 720, 800, 0.7 + 0.25 * fala);
    s += sarca(1300, 900, 0.85, t, { fala });
    s += fig({ x: 700, y: 960, s: 0.85, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.9, -0.15], blink: piscar(t, 0.4), wide: 0.35, brow: [[-0.15, 0.7], [-0.15, 0.7]], curve: 0.05 }, armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, at(24))), 1.2, 1.06);
    return quadro(olhar(s, lerp(900, 980, prog(t, t0, at(24))), 640, z), { vig: 1.35 });
  }

  // ================================================================ 24. "Moisés perguntou quem ele era."
  // o rosto de Moisés, com a luz do fogo de um lado
  function scPerguntou(t) {
    const t0 = at(24);
    let s = paisagem(t, { y: 520, hx: 600, hs: 0.8 }) + luzChao(1900, 640, 1000, 0.8);
    s += fig({ x: 860, y: 1230, s: 1.35, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.85, -0.2], blink: piscar(t, 0.1), brow: [[-0.15, 0.4], [-0.15, 0.4]], curve: 0.1 } }).tudo;
    const z = zl(E.inOut(prog(t, t0, pw(24, 'deus'))), 1.3, 1.45);
    return quadro(olhar(s, lerp(880, 920, prog(t, t0, pw(24, 'deus'))), 620, z), { vig: 1.4 });
  }

  // ================================================================ 24. "Deus respondeu quem Deus é."
  // a câmera recua: a sarça acesa, Moisés pequeno de costas, e o monte atrás
  function scFinal(t) {
    const t0 = pw(24, 'deus'), k = E.inOut(prog(t, t0, LIMITES[3]));
    let s = paisagem(t, { y: 600, hx: 1160, hs: 1.0, solX: 300, solY: 240 }) + luzChao(1160, 820, 800, 0.8);
    s += sarca(1160, 900, 0.62, t, { fala: 0.15 });
    s += costas({ x: 800, y: 1000, s: 0.62, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2, luz: [1, 0.85], armR: comVara, armL: { to: [-90, -140] } }).tudo;
    const z = zl(k, 1.55, 1.0);
    return quadro(olhar(s, lerp(1000, 1060, k), lerp(760, 560, k), z), { vig: 1.35 });
  }

  // ================================================================ som
  const som = [
    [LIMITES[2], 'vento_a', 0.22, at(15) - LIMITES[2]], [LIMITES[2] + 0.1, 'passos_terra', 0.25, at(15) - LIMITES[2]],
    [LIMITES[2] + 0.6, 'ovelha', 0.3], [pw(14, 'horebe') + 0.4, 'ovelha', 0.22], [pw(14, 'horebe'), 'brisa', 0.28, 3],
    [pw(15, 'vê'), 'whoosh2', 0.25],
    [pw(15, 'pegando'), 'fogo_cai', 0.45], [pw(15, 'pegando') + 0.2, 'fogo', 0.3, pw(18, 'visto') - pw(15, 'pegando')], [pw(15, 'não'), 'tocha', 0.3],
    [at(16), 'passos_terra', 0.28, 1.4], [pw(16, 'voz'), 'riser', 0.3],
    [pw(16, 'moisés'), 'tocha', 0.45], [pw(16, 'moisés'), 'sino_grave', 0.3], [wtn(16, 'moisés', 2), 'tocha', 0.45],
    [pw(17, 'sandálias') + 0.1, 'pano', 0.3], [pw(17, 'sandálias') + 0.65, 'passos_terra', 0.35, 0.4], [pw(17, 'pés') + 0.65, 'passos_terra', 0.35, 0.4],
    [pw(17, 'santa'), 'sino_grave', 0.28],
    [pw(18, 'de'), 'tocha', 0.3],
    [pw(18, 'visto'), 'projetor', 0.3, at(19) - pw(18, 'visto')], [pw(18, 'visto') + 0.1, 'multidao', 0.2, at(19) - pw(18, 'visto')], [pw(18, 'clamor'), 'clamor', 0.4],
    [at(19), 'fogo', 0.3, LIMITES[3] - at(19)], [pw(19, 'visto'), 'tambor', 0.45], [pw(19, 'escutado'), 'tambor', 0.45],
    [pw(20, 'egito'), 'whoosh2', 0.25], [pw(20, 'perguntas'), 'tinido_a', 0.25],
    [pw(21, 'quem') - 0.4, 'pano', 0.25],
    [at(22), 'projetor', 0.28, pw(22, 'qual') - at(22)], [at(22) + 0.25, 'agarra', 0.3],
    [pw(23, 'veio'), 'riser', 0.4], [pw(23, 'resposta'), 'fogo_cai', 0.4],
    [pw(23, 'eu') + 0.3, 'carimbo', 0.45], [pw(23, 'eu') + 0.3, 'sino_grave', 0.4],
    [wtn(23, 'eu', 2), 'tocha', 0.3],
    [pw(24, 'deus'), 'ceu_abre', 0.35],
  ];

  return { som, cenas: [
    { a: LIMITES[2], b: pw(14, 'perto'), f: scDeserto, ref: [[LIMITES[2], 'Êxodo 3:1']], cut: true },
    { a: pw(14, 'perto'), b: at(15), f: scHorebe, ref: null, cut: true },
    { a: at(15), b: pw(15, 'pegando'), f: scVe, ref: [[at(15), 'Êxodo 3:2']], cut: true },
    { a: pw(15, 'pegando'), b: at(16), f: scSarca, ref: null, cut: true },
    { a: at(16), b: pw(16, 'moisés'), f: scChega, ref: [[at(16), 'Êxodo 3:4']], cut: true },
    { a: pw(16, 'moisés'), b: at(17), f: scChama, ref: null, cut: true },
    { a: at(17), b: pw(17, 'pois'), f: scSandalia, ref: [[at(17), 'Êxodo 3:5']], cut: true },
    { a: pw(17, 'pois'), b: at(18), f: scDescalco, ref: null, cut: true },
    { a: at(18), b: pw(18, 'visto'), f: scVoz, ref: [[at(18), 'Êxodo 3:7']], cut: true },
    { a: pw(18, 'visto'), b: wtn(18, 'e', 2, -0.04), f: scEgito, ref: null, cut: true },
    { a: wtn(18, 'e', 2, -0.04), b: at(19), f: scClamor, ref: null, cut: true },
    { a: at(19), b: at(20), f: scDuas, ref: null, cut: true },
    { a: at(20), b: at(21), f: scVolta, ref: [[at(20), 'Êxodo 3:10']], cut: true },
    { a: at(21), b: at(22), f: scQuem, ref: [[at(21), 'Êxodo 3:11']], cut: true },
    { a: at(22), b: pw(22, 'qual'), f: scLembra, ref: [[at(22), 'Gênesis 32:29']], cut: true },
    { a: pw(22, 'qual'), b: pw(23, 'vez'), f: scQual, ref: [[pw(22, 'qual'), 'Êxodo 3:13']], cut: true },
    { a: pw(23, 'vez'), b: pw(23, 'eu'), f: scResposta, ref: [[pw(23, 'vez'), 'Êxodo 3:14']], cut: true },
    { a: pw(23, 'eu'), b: wtn(23, 'eu', 2, -0.04), f: scNome, ref: null, cut: true, dark: true },
    { a: wtn(23, 'eu', 2, -0.04), b: at(24), f: scEnviou, ref: null, cut: true },
    { a: at(24), b: pw(24, 'deus'), f: scPerguntou, ref: null, cut: true },
    { a: pw(24, 'deus'), b: LIMITES[3], f: scFinal, ref: null, cut: true },
  ] };
})();
