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
