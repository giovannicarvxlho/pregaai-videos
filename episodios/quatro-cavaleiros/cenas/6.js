// Bloco 6: o 4º selo, o cavalo amarelo, a Morte e o Hades (parte 6 do roteiro), de LIMITES[5] a LIMITES[6].
// Ap 6:7-8; Ez 14:21. O cartão do 4º selo racha em "selo"; em "amarelo", o cavalo amarelo anda na névoa doente;
// close no cavaleiro de capuz em silhueta (sem caveira), com impacto em "Morte"; no "Hades", uma massa de sombra vem
// atrás dele; a terra vista de cima, com um quarto escurecendo; os quatro ícones (espada, fome, pragas, animais
// selvagens) aparecem cada um na sua palavra e se juntam numa linha; o rolo de Ezequiel 14:21, com "meus quatro
// terríveis juízos" escrito à mão e os quatro ícones na ordem da fala de Ezequiel (espada, fome, animais, peste).
const BLOCO_6 = (() => {
  const K = 6, L = (j) => PARTS[K - 1] + j;           // frase j desta parte
  const T = {
    selo: pw(L(0), 'selo'), amarelo: pw(L(0), 'amarelo'),
    com: pw(L(1), 'com'), morte: pw(L(1), 'Morte'), hades: pw(L(1), 'Hades'), mundo: pw(L(1), 'mundo'), vinha: pw(L(1), 'vinha'),
    quarto: pw(L(2), 'quarto'), terra: pw(L(2), 'terra'), pra: pw(L(2), 'pra'), espada: pw(L(2), 'espada'), fome: pw(L(2), 'fome'),
    pragas: pw(L(2), 'pragas'), animais: pw(L(2), 'animais'),
    nova: pw(L(3), 'nova'),
    ezequiel: pw(L(4), 'Ezequiel'), deus: pw(L(4), 'Deus'), quatro: pw(L(4), 'quatro'), meus: pw(L(4), 'meus'),
    terriveis: pw(L(4), 'terríveis'), juizos: pw(L(4), 'juízos'),
    espada4: pw(L(4), 'espada'), fome4: pw(L(4), 'fome'), animais4: pw(L(4), 'animais'), peste: pw(L(4), 'peste'),
  };
  const C = [LIMITES[K - 1], T.amarelo, T.com, T.hades, at(L(2)), T.pra, T.pragas, at(L(3)), at(L(4)), T.meus, T.espada4,
    T.animais4, LIMITES[K]];

  // ---------------------------------------------------------------- peças do bloco
  // a névoa doente: céu verde-oliva desbotado, uma luz pálida e o chão escuro em Y
  function nevoa(t, o = {}) {
    const id = 'qc6N' + (UID++), Y = o.y ?? 790;
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262A20"/><stop offset="0.5" stop-color="#5E6246"/><stop offset="0.8" stop-color="#A29C6C"/><stop offset="1" stop-color="#6A6848"/></linearGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
    s += `<circle cx="${o.sx ?? 1300}" cy="${o.sy ?? 320}" r="560" fill="url(#jzGlowW)" opacity="0.2"/><circle cx="${o.sx ?? 1300}" cy="${o.sy ?? 320}" r="54" fill="#E8E6C8" opacity="0.35"/>`;
    s += `<path d="M -700 ${Y} C 200 ${Y - 20} 1300 ${Y + 16} 2620 ${Y - 8} L 2620 1600 L -700 1600 Z" fill="#3A3A2A" ${stk(5, '#15150E')}/>`;
    return s;
  }
  // faixas de névoa que correm devagar (desfocadas), em torno da altura y
  function faixas(t, y, op, seed, sp = 1) {
    const r = rng(seed);
    let g = '';
    for (let i = 0; i < 7; i++) {
      const x = ((r() * 3200 + t * sp * (30 + r() * 40)) % 3400) - 700, yy = y + (r() - 0.5) * 120;
      g += `<ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(320 + r() * 260)}" ry="${f1(50 + r() * 40)}" fill="#DCD9B4" opacity="${r3(0.35 + r() * 0.3)}"/>`;
    }
    return OP(op, `<g filter="url(#qcBlur)">${g}</g>`);
  }
  // o cavaleiro do cavalo amarelo (capuz, silhueta; sem caveira, sem item)
  const amarelo = (o) => cavaleiro({ ...o, cor: 'amarelo', item: null, braco: o.braco || [120, -190], sil: o.sil ?? 0.18, rim: 'pnRimF' });
  // a massa de sombra do Hades: manchas escuras desfocadas e formas vagas por dentro; centro em (x, y), k (0 a 1) o tamanho
  function sombraHades(t, x, y, k) {
    if (k < 0.01) return '';
    let g = '';
    for (let i = 0; i < 10; i++) {
      const cx = x + ((i % 5) - 2) * 120 * k + Math.sin(t * 0.9 + i) * 30, cy = y - Math.floor(i / 5) * 200 * k - Math.sin(t * 1.1 + i * 2) * 25 + 60;
      g += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1((170 + ((i * 37) % 90)) * k)}" ry="${f1((140 + ((i * 53) % 80)) * k)}" fill="#08070B" opacity="0.92"/>`;
    }
    let s = `<g filter="url(#qcBlur)">${g}</g>`;
    // formas vagas (cabeças e ombros sem rosto), quase sumidas no escuro
    let f = '';
    [[-190, -80, 1], [10, -150, 1.15], [190, -60, 0.9], [-60, 60, 0.8]].forEach(([dx, dy, sc], i) => {
      const fx = x + dx * k + Math.sin(t * 0.8 + i * 2) * 14, fy = y + dy * k + Math.cos(t * 0.7 + i) * 12, z = sc * k;
      f += `<path d="M ${f1(fx - 70 * z)} ${f1(fy + 90 * z)} C ${f1(fx - 70 * z)} ${f1(fy + 20 * z)} ${f1(fx - 40 * z)} ${f1(fy)} ${f1(fx - 26 * z)} ${f1(fy - 6 * z)} C ${f1(fx - 44 * z)} ${f1(fy - 40 * z)} ${f1(fx - 30 * z)} ${f1(fy - 76 * z)} ${f1(fx)} ${f1(fy - 78 * z)} C ${f1(fx + 30 * z)} ${f1(fy - 76 * z)} ${f1(fx + 44 * z)} ${f1(fy - 40 * z)} ${f1(fx + 26 * z)} ${f1(fy - 6 * z)} C ${f1(fx + 40 * z)} ${f1(fy)} ${f1(fx + 70 * z)} ${f1(fy + 20 * z)} ${f1(fx + 70 * z)} ${f1(fy + 90 * z)} Z" fill="#2E2A36"/>`;
    });
    s += OP(0.55 * k, `<g filter="url(#njBlur)">${f}</g>`);
    return s;
  }
  // a terra vista de cima: disco com mar e terras, centro (x, y), raio R; q (0 a 1): o quarto de cima à direita escurecendo
  function terra(t, x, y, R, q, op = 1) {
    const cl = 'qc6T' + (UID++), ox = (t * 6) % 400;
    let g = `<clipPath id="${cl}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath>`;
    g += brilho(x, y, R * 1.35, 0.35, 'jzGlowW');
    let in_ = `<circle cx="${x}" cy="${y}" r="${R}" fill="#2E5A86"/>`;
    const terras = [[-0.55, -0.35, 0.42, 0.3, '#7A9A5A'], [0.15, -0.55, 0.36, 0.22, '#B8A06A'], [0.5, 0.1, 0.4, 0.34, '#6E8E50'], [-0.25, 0.45, 0.46, 0.26, '#A8946A'], [-0.95, 0.2, 0.3, 0.4, '#7A9A5A'], [0.95, -0.45, 0.3, 0.3, '#A8946A']];
    for (const [a, b, rx, ry, c] of terras) {
      const cx = x + a * R + ox * R / 1000, cy = y + b * R;
      in_ += `<path d="M ${f1(cx - rx * R)} ${f1(cy)} C ${f1(cx - rx * R)} ${f1(cy - ry * R)} ${f1(cx - rx * R * 0.2)} ${f1(cy - ry * R * 1.2)} ${f1(cx + rx * R * 0.3)} ${f1(cy - ry * R * 0.8)} C ${f1(cx + rx * R)} ${f1(cy - ry * R * 0.6)} ${f1(cx + rx * R * 1.1)} ${f1(cy + ry * R * 0.4)} ${f1(cx + rx * R * 0.4)} ${f1(cy + ry * R * 0.9)} C ${f1(cx - rx * R * 0.3)} ${f1(cy + ry * R * 1.2)} ${f1(cx - rx * R * 1.1)} ${f1(cy + ry * R * 0.6)} ${f1(cx - rx * R)} ${f1(cy)} Z" fill="${c}" ${stk(4)}/>`;
    }
    in_ += `<g filter="url(#njBlur)" opacity="0.45">${[[-0.3, -0.1, 0.5], [0.35, 0.4, 0.4], [0.1, -0.75, 0.3]].map(([a, b, w]) => `<ellipse cx="${f1(x + a * R + ox * R / 700)}" cy="${f1(y + b * R)}" rx="${f1(w * R)}" ry="${f1(0.06 * R)}" fill="#FFFFFF"/>`).join('')}</g>`;
    // o quarto escuro: setor de -90° até -90° + 90° q (a partir do alto, no sentido do relógio)
    if (q > 0.005) {
      const a1 = -PI / 2 + (PI / 2) * q, ex = x + Math.cos(a1) * R * 1.1, ey = y + Math.sin(a1) * R * 1.1;
      in_ += `<path d="M ${x} ${y} L ${x} ${f1(y - R * 1.1)} A ${f1(R * 1.1)} ${f1(R * 1.1)} 0 0 1 ${f1(ex)} ${f1(ey)} Z" fill="#0A080C" opacity="0.78"/>`;
      in_ += `<path d="M ${x} ${f1(y - R)} L ${x} ${y} L ${f1(x + Math.cos(a1) * R)} ${f1(y + Math.sin(a1) * R)}" fill="none" stroke="#0A080C" stroke-width="6" stroke-linejoin="round"/>`;
    }
    in_ += `<circle cx="${f1(x - R * 0.35)}" cy="${f1(y - R * 0.35)}" r="${f1(R * 0.9)}" fill="#FFFFFF" opacity="0.08"/><circle cx="${f1(x + R * 0.3)}" cy="${f1(y + R * 0.35)}" r="${f1(R)}" fill="#000" opacity="0.18"/>`;
    g += `<g clip-path="url(#${cl})">${in_}</g><circle cx="${x}" cy="${y}" r="${R}" fill="none" ${stk(7)}/>`;
    return OP(op, g);
  }
  // os quatro ícones, num medalhão de pergaminho com aro de ouro (r = 80 em s = 1)
  const ICONE = {
    espada: () => G(0, 0, 0.46, espada(-55)(-64, 92, 0)),
    fome: () => `<path d="M -58 46 C -64 22 -50 6 -30 2 L -18 -12 L -4 -8 L -6 6 C 8 16 12 32 8 46 Z" fill="#D9C49A" ${stk(5)}/><path d="M -22 -10 L -6 -4" stroke="#8A5A2E" stroke-width="6" stroke-linecap="round"/><path d="M -40 30 q 10 -8 24 -2 M -46 14 q 8 -4 16 0" fill="none" stroke="#A8925E" stroke-width="3.5" stroke-linecap="round"/>`
      + `<path d="M 36 54 C 38 20 40 -10 30 -36 C 24 -50 10 -56 -2 -52" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M 36 54 C 38 20 40 -10 30 -36 C 24 -50 10 -56 -2 -52" fill="none" stroke="#9A7A44" stroke-width="4.5" stroke-linecap="round"/>`
      + [[26, -44, 30], [16, -52, 70], [6, -54, 90], [-4, -52, 110], [32, -30, 10]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="9" fill="#B39A62" ${stk(2.5)} transform="rotate(${r} ${x} ${y})"/>`).join('')
      + `<ellipse cx="-4" cy="58" rx="4" ry="6" fill="#B39A62" ${stk(2)} transform="rotate(70 -4 58)"/>`,
    peste: (t) => {
      let g = `<g filter="url(#njBlur)">${[[-20, 20, 40], [20, 10, 36], [0, -20, 34], [-28, -14, 24], [26, -26, 22]].map(([x, y, r], i) => `<circle cx="${f1(x + Math.sin(t * 1.3 + i) * 4)}" cy="${f1(y + Math.cos(t * 1.1 + i) * 4)}" r="${r}" fill="#9CC048" opacity="0.75"/>`).join('')}</g>`;
      for (let i = 0; i < 3; i++) {
        const x0 = -26 + i * 26, w = Math.sin(t * 2 + i) * 4;
        g += `<path d="M ${x0} 44 C ${f1(x0 - 14 + w)} 24 ${f1(x0 + 14 + w)} 8 ${x0} -10 C ${f1(x0 - 14 - w)} -26 ${f1(x0 + 10 - w)} -40 ${x0 + 2} -52" fill="none" stroke="#4E7A1E" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
      }
      return g;
    },
    fera: () => G(4, 6, 0.86, `<path d="M -66 10 C -64 -14 -44 -26 -12 -26 L 28 -28 C 38 -36 44 -48 48 -58 L 54 -78 L 62 -60 L 70 -60 L 74 -78 L 80 -56 C 84 -50 92 -46 102 -44 L 100 -34 C 90 -32 80 -32 72 -30 C 66 -16 60 0 56 12 L 58 46 L 46 46 L 42 16 L -30 16 L -34 46 L -46 46 L -48 16 C -64 24 -86 30 -100 22 C -86 16 -72 12 -66 10 Z" fill="#6A6A76" ${stk(5)}/><circle cx="72" cy="-48" r="3.5" fill="#F2E4C4"/>`),
  };
  function icone(tipo, x, y, k, t, s = 1) {
    if (k <= 0.005) return '';
    const g = `<circle cx="5" cy="9" r="84" fill="#000" opacity="0.3"/><circle r="80" fill="#F2E4C4" ${stk(6)}/><circle r="68" fill="none" stroke="#C9A45A" stroke-width="5"/>` + ICONE[tipo](t);
    return G(x, y, s * k, g);
  }
  const pop = (t, tw) => EZ.over(prog(t, tw, tw + 0.32));
  // o rolo aberto (centro 960, 480), k (0 a 1) abrindo; o papel ocupa x 510 a 1410, y 220 a 740 quando aberto
  function roloGrande(k) {
    const w = 900 * E.out(clamp(k)), h = 520;
    let g = `<rect x="${f1(960 - w / 2)}" y="${480 - h / 2}" width="${f1(w)}" height="${h}" fill="url(#qcPerg)" ${stk(7)}/>`;
    g += `<rect x="${f1(960 - w / 2)}" y="${480 - h / 2}" width="${f1(w)}" height="22" fill="#000" opacity="0.08"/>`;
    for (const sd of [-1, 1]) g += `<rect x="${f1(960 + sd * (w / 2 + 28) - 30)}" y="${480 - h / 2 - 30}" width="60" height="${h + 60}" rx="30" fill="#C9A46A" ${stk(7)}/><rect x="${f1(960 + sd * (w / 2 + 28) - 12)}" y="${480 - h / 2 - 22}" width="12" height="${h + 44}" rx="6" fill="#E8C88E" opacity="0.6"/>`;
    return g;
  }
  // texto escrito à mão no rolo, revelado da esquerda para a direita (k de 0 a 1)
  function escrito(txt, y, fs, k, x0, x1) {
    if (k <= 0.005) return '';
    const cl = 'qc6E' + (UID++);
    return `<clipPath id="${cl}"><rect x="${x0}" y="${y - fs * 1.2}" width="${f1((x1 - x0) * clamp(k))}" height="${f1(fs * 1.7)}"/></clipPath><text x="960" y="${y}" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="500" font-size="${fs}" fill="#4A2E1A" clip-path="url(#${cl})">${txt}</text>`;
  }
  const L_TIT = ['EZEQUIEL 14:21', 330, 78, 650, 1270], L_JUI = ['“meus quatro terríveis juízos”', 450, 56, 545, 1375];
  const EZ_ORD = ['espada', 'fome', 'fera', 'peste'], EZ_X = (i) => 960 + (i - 1.5) * 205, EZ_Y = 612;
  // os quatro lugares tracejados no rolo (aparecem em "quatro")
  const vagas = (t, op) => OP(op, [0, 1, 2, 3].map((i) => OP(clamp(prog(t, T.quatro + i * 0.08, T.quatro + i * 0.08 + 0.2)), `<circle cx="${EZ_X(i)}" cy="${EZ_Y}" r="74" fill="none" stroke="#8A6A3A" stroke-width="5" stroke-dasharray="14 10" opacity="0.7"/>`)).join(''));

  // ---------------------------------------------------------------- 0. o 4º selo (o selo racha em "selo")
  const scSelo = (t) => seloCartao(t, T.selo - 0.3, 4, 'O CAVALO AMARELO');

  // ---------------------------------------------------------------- 1. o cavalo amarelo na névoa
  // O cavalo amarelo anda devagar para a direita, saindo da névoa; a névoa da frente afina. A câmera aproxima devagar.
  function scCavalo(t) {
    const t0 = C[1], k = E.out(prog(t, t0, t0 + 1.2)), x = lerp(560, 820, E.inOut(prog(t, t0, C[2] + 0.4)));
    let s = nevoa(t, { y: 800 }) + faixas(t, 620, 0.8, 61, 1);
    s += amarelo({ x, y: 800, s: 1.0, t, galope: (t - t0) * 2.6 });
    s += faixas(t, 780, 0.95 - 0.35 * k, 62, 1.6) + escurece(0.55 * (1 - k), '#1A1C14');
    const z = lerp(1.05, 1.22, E.inOut(prog(t, t0, C[2]))) + empurra(t, t0, 0.04);
    return QC(olhar(s, x + 40, 500, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 2. close: o cavaleiro com nome, Morte
  // O cavaleiro de capuz, em silhueta, de perto. Em "Morte", o impacto: a câmera empurra, tudo treme e a névoa escurece.
  function scNome(t) {
    const t0 = C[2], im = E.out(prog(t, T.morte, T.morte + 0.5)), pv = pulso(t, T.morte, 0.6);
    let s = nevoa(t, { y: 1190, sx: 1240, sy: 300 }) + faixas(t, 760, 0.7, 63, 1);
    s += amarelo({ x: 840, y: 1190, s: 1.6, t, olhar: [lerp(0.6, 0.15, im), lerp(0, 0.15, im)], braco: [110, -180] });
    s += faixas(t, 1060, 0.85, 64, 1.4) + escurece(0.32 * im, '#0A0A08');
    const [sx, sy] = tremor(t, T.morte, 14, 0.6);
    const z = lerp(1.32, 1.44, prog(t, t0, C[3])) + 0.1 * im + empurra(t, T.morte, 0.07);
    return QC(olhar(s, 880, lerp(560, 530, im), z, sx, sy) + clarao(0.14 * pv, '#E8ECD8'), { vig: lerp(1.3, 1.6, im) });
  }

  // ---------------------------------------------------------------- 3. o Hades vinha logo atrás
  // Plano aberto: o cavaleiro anda para a direita; atrás dele (à esquerda) cresce uma massa de sombra com formas vagas,
  // que o segue. A câmera recua.
  function scHades(t) {
    const t0 = C[3], x = lerp(1060, 1230, prog(t, t0, C[4])), k = E.out(prog(t, t0 - 0.05, t0 + 1.0)) * (0.8 + 0.2 * E.inOut(prog(t, T.mundo, T.mundo + 1.2)));
    let s = nevoa(t, { y: 800, sx: 1500, sy: 300 }) + faixas(t, 600, 0.7, 65, 1);
    s += sombraHades(t, x - 560 - 60 * prog(t, T.vinha, C[4]), 560, k);
    s += amarelo({ x, y: 800, s: 0.78, t, galope: (t - t0) * 2.6 });
    s += faixas(t, 790, 0.8, 66, 1.4);
    const z = lerp(1.3, 1.0, E.inOut(prog(t, t0, C[4]))) + empurra(t, t0, 0.04), cx = lerp(1050, 900, E.inOut(prog(t, t0, C[4])));
    return QC(olhar(s, cx, 520, z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 4. um quarto da terra
  // A terra vista de cima, no escuro; em "quarto", um quarto dela escurece (o setor varre de cima para a direita).
  // A câmera aproxima, até o quarto escuro.
  function scTerra(t) {
    const t0 = C[4], q = E.inOut(prog(t, T.quarto - 0.05, T.quarto + 0.55)), a = E.inOut(prog(t, T.quarto, C[5]));
    let s = ceuApoc(t, { cor: '#3A4A3A', estrelas: 0.8, seed: 66 });
    s += terra(t, 960, 470, 330, q);
    const z = lerp(0.95, 1.12, prog(t, t0, T.quarto)) + 0.28 * a + empurra(t, T.quarto, 0.04);
    return QC(olhar(s, lerp(960, 1080, a), lerp(500, 380, a), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 5 e 6. espada, fome, pragas, animais selvagens
  // De perto, o quarto escuro da terra; cada ícone aparece na sua palavra, e a câmera vai até ele.
  const IC = { espada: [900, 330], fome: [1140, 370], peste: [880, 570], fera: [1130, 610] };
  const IC_T = () => ({ espada: T.espada, fome: T.fome, peste: T.pragas, fera: T.animais });
  function quadroIcones(t, extra = 0) {
    let s = ceuApoc(t, { cor: '#3A4A3A', estrelas: 0.8, seed: 67 }) + terra(t, 720, 720, 560, 1, 1 - 0.75 * extra);
    const tt = IC_T();
    for (const tipo of ['espada', 'fome', 'peste', 'fera']) {
      const k = pop(t, tt[tipo]), gl = pulso(t, tt[tipo], 0.6);
      s += brilho(IC[tipo][0], IC[tipo][1], 190, 0.35 * gl, 'jzGlowW') + icone(tipo, IC[tipo][0], IC[tipo][1], k, t);
    }
    return s;
  }
  function scIcones1(t) {
    const t0 = C[5];
    const cx = kf(t, [[t0, 1000], [T.espada, 930, EZ.snap], [T.fome, 1110, EZ.snap]]), cy = kf(t, [[t0, 470], [T.espada, 380, EZ.snap], [T.fome, 400, EZ.snap]]);
    const z = kf(t, [[t0, 1.15], [T.espada, 1.45, EZ.snap]]) + empurra(t, T.espada, 0.04) + empurra(t, T.fome, 0.04);
    return QC(olhar(quadroIcones(t), cx, cy, z), { vig: 1.2 });
  }
  function scIcones2(t) {
    const t0 = C[6];
    const cx = kf(t, [[t0, 900], [T.animais, 1110, EZ.snap], [T.animais + 0.5, 1110], [C[7], 1010]]), cy = kf(t, [[t0, 540], [T.animais, 580, EZ.snap], [T.animais + 0.5, 580], [C[7], 470]]);
    const z = kf(t, [[t0, 1.5], [T.animais + 0.5, 1.5], [C[7], 1.15]]) + empurra(t, t0, 0.04) + empurra(t, T.animais, 0.04);
    return QC(olhar(quadroIcones(t), cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 7. "E essa lista também não é nova."
  // Os quatro ícones saem de cima da terra e se juntam numa linha; a terra apaga; a câmera recua.
  function scLista(t) {
    const t0 = C[7], m = E.inOut(prog(t, t0 + 0.05, t0 + 1.0));
    let s = ceuApoc(t, { cor: '#3A4A3A', estrelas: 0.8, seed: 67 }) + terra(t, 720, 720, 560, 1, 1 - 0.75 * m);
    ['espada', 'fome', 'peste', 'fera'].forEach((tipo, i) => {
      const x = lerp(IC[tipo][0], 960 + (i - 1.5) * 230, m), y = lerp(IC[tipo][1], 480, m) - Math.sin(PI * m) * 30;
      s += icone(tipo, x, y, 1, t, 1 + 0.08 * pulso(t, T.nova, 0.4));
    });
    const z = lerp(1.15, 0.95, E.inOut(prog(t, t0, C[8]))), cx = lerp(1010, 960, m), cy = lerp(470, 500, m);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 8. o livro de Ezequiel
  // O rolo abre; em "Ezequiel" o nome e a referência são escritos à mão; em "Deus" a luz desce sobre o rolo;
  // em "quatro" aparecem quatro lugares vazios. A câmera aproxima devagar.
  function fundoRolo(t, luz) {
    let s = _fundoCartao(t, t - C[8], 77);
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen">${raiosLuz(t, 960, -120, 0.75 * luz, 0.6, 7, 900)}${brilho(960, 420, 620, 0.35 * luz, 'jzGlowW')}</g>`;
    return s;
  }
  function scRolo(t) {
    const t0 = C[8], ab = prog(t, t0, t0 + 0.5), luz = E.out(prog(t, T.deus - 0.05, T.deus + 0.6));
    let s = fundoRolo(t, luz) + roloGrande(ab);
    s += escrito(L_TIT[0], L_TIT[1], L_TIT[2], E.inOut(prog(t, T.ezequiel, T.ezequiel + 0.9)), L_TIT[3], L_TIT[4]);
    s += vagas(t, 1);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[9]))) + empurra(t, T.deus, 0.04);
    return QC(olhar(s, 960, lerp(480, 470, prog(t, t0, C[9])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 9. "meus quatro terríveis juízos"
  // De perto, a linha escrita à mão; a câmera acompanha a escrita; em "terríveis" o trovão e um tremor.
  function scMeus(t) {
    const t0 = C[9], w = E.inOut(prog(t, T.meus - 0.1, T.juizos + 0.45));
    let s = fundoRolo(t, 1) + roloGrande(1);
    s += escrito(L_TIT[0], L_TIT[1], L_TIT[2], 1, L_TIT[3], L_TIT[4]);
    s += escrito(L_JUI[0], L_JUI[1], L_JUI[2], w, L_JUI[3], L_JUI[4]);
    s += vagas(t, 1);
    const [sx, sy] = tremor(t, T.terriveis, 8, 0.5);
    const back = E.inOut(prog(t, T.juizos + 0.3, C[10]));
    const cx = lerp(lerp(720, 1200, w), 960, back), z = lerp(1.75, 1.35, back) + empurra(t, T.terriveis, 0.05);
    return QC(olhar(s, cx, lerp(440, 520, back), z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 10 e 11. a espada, a fome, os animais selvagens e a peste
  // O rolo inteiro; cada ícone entra no seu lugar na ordem da fala de Ezequiel. A câmera vai de um ao outro e, no fim, recua.
  function quadroEz(t) {
    let s = fundoRolo(t, 1) + roloGrande(1);
    s += escrito(L_TIT[0], L_TIT[1], L_TIT[2], 1, L_TIT[3], L_TIT[4]) + escrito(L_JUI[0], L_JUI[1], L_JUI[2], 1, L_JUI[3], L_JUI[4]);
    s += vagas(t, 1);
    const tw = [T.espada4, T.fome4, T.animais4, T.peste];
    EZ_ORD.forEach((tipo, i) => { s += brilho(EZ_X(i), EZ_Y, 170, 0.3 * pulso(t, tw[i], 0.6), 'jzGlowW') + icone(tipo, EZ_X(i), EZ_Y, pop(t, tw[i]), t, 0.9); });
    return s;
  }
  function scEz1(t) {
    const t0 = C[10];
    const cx = kf(t, [[t0, EZ_X(0) + 40], [T.fome4, EZ_X(1) - 20, EZ.snap]]), z = lerp(1.6, 1.5, prog(t, t0, C[11])) + empurra(t, T.fome4, 0.04);
    return QC(olhar(quadroEz(t), cx, 540, z), { vig: 1.2 });
  }
  function scEz2(t) {
    const t0 = C[11], back = E.inOut(prog(t, T.peste + 0.35, C[12]));
    const cx0 = kf(t, [[t0, EZ_X(2)], [T.peste, EZ_X(3), EZ.snap]]);
    const z = lerp(1.5, 1.0, back) + empurra(t, t0, 0.04) + empurra(t, T.peste, 0.04);
    return QC(olhar(quadroEz(t), lerp(cx0, 960, back), lerp(560, 490, back), z), { vig: 1.2 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:7']], cut: true },
    { a: C[1], b: C[2], f: scCavalo, ref: null, cut: true },
    { a: C[2], b: C[3], f: scNome, ref: [[seg(L(1)), 'Apocalipse 6:8']], cut: true },
    { a: C[3], b: C[4], f: scHades, ref: null, cut: true },
    { a: C[4], b: C[5], f: scTerra, ref: null, cut: true },
    { a: C[5], b: C[6], f: scIcones1, ref: null, cut: true },
    { a: C[6], b: C[7], f: scIcones2, ref: null, cut: true },
    { a: C[7], b: C[8], f: scLista, ref: null, cut: true },
    { a: C[8], b: C[9], f: scRolo, ref: [[seg(L(4)), 'Ezequiel 14:21']], cut: true },
    { a: C[9], b: C[10], f: scMeus, ref: null, cut: true },
    { a: C[10], b: C[11], f: scEz1, ref: null, cut: true },
    { a: C[11], b: C[12], f: scEz2, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha
    [T.selo, 'vidro', 0.4], [T.selo, 'tambor', 0.45],
    // 1. o cavalo na névoa (o vento corre até o Hades)
    [C[1] - 0.1, 'whoosh2', 0.3], [C[1], 'vento_a', 0.25, C[4] - C[1]], [C[1] + 0.1, 'passos_terra', 0.25, C[2] - C[1]], [C[1] + 0.8, 'bufo_a', 0.3],
    // 2. Morte
    [C[2] - 0.08, 'whoosh2', 0.25], [T.morte, 'tambor', 0.5], [T.morte, 'sino_grave', 0.45],
    // 3. o Hades
    [T.hades - 0.35, 'sugada', 0.4],
    // 4. um quarto da terra
    [C[4] - 0.1, 'whoosh2', 0.3], [T.quarto, 'slam', 0.3],
    // 5 e 6. os ícones
    [C[5] - 0.08, 'whoosh2', 0.25], [T.espada, 'espada', 0.35], [T.fome, 'pano', 0.3], [T.pragas, 'sugada', 0.25], [T.animais, 'rosnado', 0.35],
    // 7. a lista
    [C[7], 'whoosh2', 0.3],
    // 8 e 9. o rolo de Ezequiel
    [C[8], 'pergaminho', 0.4], [T.ezequiel, 'escrita', 0.3], [T.deus, 'ceu_abre', 0.3], [T.meus, 'escrita', 0.3], [T.terriveis, 'trovao', 0.3],
    // 10 e 11. os quatro juízos
    [T.espada4, 'espada', 0.3], [T.fome4, 'pano', 0.25], [T.animais4, 'rosnado', 0.3], [T.peste, 'sugada', 0.25],
  ];
  return { cenas, som };
})();
