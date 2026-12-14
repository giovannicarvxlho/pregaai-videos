// Bloco 7: a volta nos quatro (parte 7 do roteiro, Ap 6:2-8 recapitulado), de LIMITES[6] a LIMITES[7].
// Os quatro cavaleiros parados lado a lado no horizonte escuro; a câmera passa de um para outro e em cada "dada" o
// objeto desce da luz (a coroa no branco, a espada no vermelho, a luz no amarelo com a sombra do Hades atrás); os quatro
// com o que receberam; parados e inquietos até o "Venha!"; o limite (a linha de luz, os jarros intocados, um quarto da
// terra); guerra, fome e morte passam pelo livro sem tocar nele; o Cordeiro diante do livro.
const BLOCO_7 = (() => {
  const L = (j) => PARTS[6] + j;
  const T = {
    quatro: pw(L(0), 'quatro'),
    dada1: pw(L(1), 'dada'), coroa: pw(L(1), 'coroa'), dada2: pwn(L(1), 'dada', 2), espada: pw(L(1), 'espada'),
    hades: pw(L(1), 'hades'), dado: pw(L(1), 'dado'), poder: pw(L(1), 'poder'),
    nenhum: pw(L(2), 'nenhum'), nada: pw(L(2), 'nada'), sozinho: pw(L(2), 'sozinho'),
    sai: pw(L(3), 'sai'), venha: pw(L(3), 'venha'),
    limite: pw(L(4), 'limite'), azeite: pw(L(4), 'azeite'), vinho: pw(L(4), 'vinho'), intocados: pw(L(4), 'intocados'),
    morte4: pw(L(4), 'morte'), quarto: pw(L(4), 'quarto'), nao: pw(L(4), 'não'), inteira: pw(L(4), 'inteira'),
    guerra: pw(L(5), 'guerra'), fome: pw(L(5), 'fome'), morte: pw(L(5), 'morte'), selo: pw(L(5), 'selo'), rompe5: pw(L(5), 'rompe'),
    rompe: pw(L(6), 'rompe'), cordeiro: pw(L(6), 'cordeiro'), morto: pw(L(6), 'morto'),
  };
  const C = [LIMITES[6], at(L(1)), pwn(L(1), 'ao', 2), pwn(L(1), 'ao', 3), at(L(2)), at(L(3)), at(L(4)), pw(L(4), 'o'), pw(L(4), 'a'),
    at(L(5)), pw(L(5), 'mas'), at(L(6)), LIMITES[7]];

  // ---------------------------------------------------------------- a fila dos quatro no horizonte
  const X = [330, 750, 1170, 1590], Y = 790, S = 0.62, COR = ['branco', 'vermelho', 'preto', 'amarelo'];
  const ITEM = ['arco', null, 'balanca', null];
  // onde fica a cabeça (para a coroa) e a mão do item (para a espada), no mundo, do cavaleiro i parado
  const cabeca = (i) => [X[i] + 6 * S, Y - 462 * S];
  const maoEsp = (i) => [X[i] + 71 * S, Y - 459 * S];
  function horizonte(t, o = {}) {
    let s = ceuApoc(t, { cor: o.cor || '#4A2A62', nevoa: 0.55, seed: 77, luz: o.luz });
    s += `<path d="M -700 ${Y - 26} C 200 ${Y - 52} 1500 ${Y - 48} 2600 ${Y - 22} L 2600 1600 L -700 1600 Z" fill="#120E18"/>`;
    s += `<path d="M -700 ${Y - 26} C 200 ${Y - 52} 1500 ${Y - 48} 2600 ${Y - 22}" fill="none" stroke="#6A5A8A" stroke-width="4" opacity="0.5"/>`;
    s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="${Y - 40}" rx="1500" ry="90" fill="url(#qcTrono)" opacity="0.18"/></g>`;
    return s;
  }
  // feixe de luz que desce do alto até (x, y)
  const feixe = (x, y, w, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen"><path d="M ${f1(x - w * 0.25)} -700 L ${f1(x + w * 0.25)} -700 L ${f1(x + w)} ${f1(y)} L ${f1(x - w)} ${f1(y)} Z" fill="url(#njRaio)" opacity="${r3(op)}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(w * 1.6)}" fill="url(#qcTrono)" opacity="${r3(0.55 * op)}"/></g>` : '');
  // a sombra do Hades: uma névoa escura, alta, atrás do cavaleiro (o texto não descreve o Hades)
  function hades(x, y, s, t, op) {
    if (op < 0.01) return '';
    let g = `<g filter="url(#qcBlur)"><ellipse cx="0" cy="-260" rx="230" ry="330" fill="#6A5A8E" opacity="0.32"/></g><g filter="url(#qcBlur)">`;
    for (let i = 0; i < 7; i++) {
      const ph = (t * 0.25 + i / 7) % 1, wx = Math.sin(t * 1.1 + i * 2.1) * 40, yy = -60 - i * 70 - ph * 40;
      g += `<ellipse cx="${f1(wx + (i % 2 ? 30 : -30))}" cy="${f1(yy)}" rx="${f1(120 - i * 9)}" ry="${f1(90 + (i % 3) * 20)}" fill="#05030A" opacity="${r3(0.55 - i * 0.03)}"/>`;
    }
    g += '</g>';
    // o vulto de capuz, sem rosto, bem apagado
    g += `<path d="M -70 -430 C -84 -540 70 -560 74 -450 C 80 -380 60 -330 90 -200 C 40 -170 -40 -170 -96 -200 C -66 -330 -76 -380 -70 -430 Z" fill="#07040C" opacity="0.55" filter="url(#njBlur)"/>`;
    return OP(op, G(x, y, s, g));
  }
  // um cavaleiro da fila; o: item, braco, coroa (desenhada à parte), galope, dx, nod
  function cav(i, t, o = {}) {
    return cavaleiro({ x: X[i] + (o.dx || 0), y: Y, s: S, t: t + i * 0.7, cor: COR[i], item: o.item === undefined ? ITEM[i] : o.item, braco: o.braco,
      galope: o.galope, nod: o.nod || 0, sil: 0.12 });
  }
  // ponto p do boneco do cavaleiro (coordenadas do fig) no mundo, para cavaleiro em (x, y, s), parado ou a galope (ph)
  function ptCav(x, y, s, p, ph = null) {
    const run = ph != null, bob = run ? Math.sin(ph * 2) * 7 : 0, inc = run ? (8 * PI) / 180 : 0;
    const qx = p[0] * 0.54, qy = p[1] * 0.54 + 150, c = Math.cos(inc), sn = Math.sin(inc);
    const rx = qx * c - qy * sn, ry = qx * sn + qy * c - 150;
    return [x + s * (6 + rx), y + s * (-286 + 81 + bob + ry), run ? 8 : 0];
  }
  // a espada do vermelho, desenhada por cima da silhueta (para ler como aço): na mão em [120, -470]
  const espadaNa = (x, y, s, ph = null, op = 1) => { const [wx, wy, rot] = ptCav(x, y, s, [120, -470], ph); return OP(op, G(wx, wy, 0.8 * s, espada(-80)(0, 0, 0), rot)); };
  const coroaNa = (i, dx = 0, dy = 0, k = 1) => coroinha(cabeca(i)[0] + dx, cabeca(i)[1] + dy, 0.95 * k);
  const espadaLivre = (x, y, op = 1) => OP(op, G(x, y, 0.8 * S, espada(-80)(0, 0, 0)));
  // a fila inteira, já com o que cada um recebeu (para j2 e j3)
  function fila(t, o = {}) {
    let s = '';
    const gal = o.galope, dx = o.dx || [0, 0, 0, 0];
    s += hades(X[3] - 250, Y, 0.75, t, 0.85);
    for (let i = 0; i < 4; i++) {
      const ph = gal == null ? null : gal + i * 0.9;
      s += cav(i, t, { braco: i === 1 ? [120, -470] : undefined, galope: ph, dx: dx[i], nod: o.nod ? o.nod(i) : 0 });
      if (i === 1) s += espadaNa(X[1] + dx[1], Y, S, ph);
      if (i === 0) { const [cx, cy, rot] = ptCav(X[0] + dx[0], Y, S, [0, -476], ph); s += G(cx, cy, 1, coroinha(0, 0, 0.95), rot); }
      if (i === 3) s += brilho(X[3] + dx[3] + 20, Y - 300 * S, 130, 0.35, 'jzGlowW');
    }
    return s;
  }

  // ---------------------------------------------------------------- j0. "Agora volta comigo nos quatro."
  // Os quatro parados lado a lado, de perfil, no horizonte; a câmera começa perto do branco e recua até mostrar os quatro.
  function scQuatro(t) {
    const t0 = C[0], k = E.inOut(prog(t, t0, T.quatro + 0.3));
    let s = horizonte(t);
    s += hades(X[3] - 250, Y, 0.75, t, 0.6);
    for (let i = 0; i < 4; i++) s += cav(i, t, { item: ITEM[i] });
    s += vento(t, { n: 5, op: 0.12, y0: 300, y1: 760, ang: -3, sp: 700, cor: '#C8C0E0', seed: 31 });
    const z = lerp(1.75, 1.0, k) - 0.02 * prog(t, T.quatro, C[1]), cx = lerp(X[0] + 120, 960, k), cy = lerp(Y - 150, 560, k);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j1. "Ao primeiro, foi dada uma coroa."
  // Câmera no branco; em "dada" a luz abre em cima dele e a coroa desce até a cabeça.
  function scCoroa(t) {
    const t0 = C[1], luz = E.out(prog(t, T.dada1 - 0.3, T.dada1 + 0.2)), desce = E.inOut(prog(t, T.dada1, T.coroa + 0.25));
    const [hx, hy] = cabeca(0);
    let s = horizonte(t, { luz: [hx, -260, 700, 0.7 * luz] });
    s += feixe(hx, hy, 120, 0.8 * luz);
    for (let i = 0; i < 3; i++) s += cav(i, t);
    s += coroinha(hx, lerp(hy - 560, hy, desce), 0.95 * (1 + 0.15 * (1 - desce)));
    const bate = pulso(t, T.coroa + 0.25, 0.5);
    s += brilho(hx, hy - 20, 160, 0.6 * bate, 'jzGlowW');
    const z = lerp(1.55, 1.9, E.inOut(prog(t, t0, C[2]))) + empurra(t, T.coroa + 0.2, 0.05);
    return QC(olhar(s, lerp(X[0] + 160, X[0] + 60, prog(t, t0, C[2])), lerp(Y - 150, Y - 170, desce), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j1. "Ao segundo, foi dada uma espada."
  // A câmera corre para o vermelho; em "dada" a espada desce da luz e ele ergue a mão para recebê-la.
  function scEspada(t) {
    const t0 = C[2], chega = T.espada + 0.2, desce = E.inOut(prog(t, T.dada2, chega)), luz = E.out(prog(t, T.dada2 - 0.3, T.dada2 + 0.2));
    const [mx, my] = maoEsp(1);
    let s = horizonte(t, { luz: [mx, -260, 700, 0.7 * luz], cor: '#5A2A44' });
    s += feixe(mx, my, 110, 0.8 * luz * (1 - 0.5 * prog(t, chega, chega + 0.6)));
    s += cav(0, t) + coroaNa(0);
    const ok = t >= chega;
    const braco = kf2(t, [[t0, [90, -230]], [chega - 0.45, [90, -230]], [chega, [120, -470], EZ.snap]]);
    s += cav(1, t, { braco: ok ? [120, -470] : braco });
    s += ok ? espadaNa(X[1], Y, S) : espadaLivre(mx, lerp(my - 620, my, desce));
    s += cav(2, t) + cav(3, t);
    const bate = pulso(t, chega, 0.45);
    s += brilho(mx + 20, my - 40, 150, 0.6 * bate, 'jzGlowW');
    const pan = E.out(prog(t, t0, t0 + 0.4));
    const z = 1.8 + 0.08 * E.inOut(prog(t, t0 + 0.4, C[3])) + empurra(t, chega, 0.05);
    const [sx, sy] = tremor(t, chega, 5, 0.3);
    return QC(olhar(s, lerp(X[0] + 60, X[1] + 60, pan), Y - 160, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j1. "Ao quarto, e ao Hades que vinha atrás, foi dado poder."
  // A câmera passa pelo preto e para no amarelo; em "Hades" a sombra cresce atrás dele; em "dado" a luz desce sobre ele.
  function scPoder(t) {
    const t0 = C[3], hd = E.inOut(prog(t, T.hades - 0.2, T.hades + 0.6)), luz = E.out(prog(t, T.dado - 0.2, T.poder + 0.2));
    const [hx, hy] = cabeca(3);
    let s = horizonte(t, { luz: [hx, -260, 800, 0.8 * luz], cor: '#4A4A2A' });
    s += feixe(hx + 20, Y - 120, 220, 0.85 * luz);
    s += hades(X[3] - 250, Y, 0.75 * lerp(0.7, 1, hd), t, hd);
    s += cav(0, t) + coroaNa(0) + cav(1, t, { braco: [120, -470] }) + espadaNa(X[1], Y, S) + cav(2, t) + cav(3, t);
    s += brilho(hx + 20, hy + 60, 260, 0.5 * luz * (0.85 + 0.15 * Math.sin(t * 5)), 'jzGlowW');
    const pan = E.inOut(prog(t, t0, T.hades + 0.2));
    const cx = lerp(X[1] + 60, X[3] - 60, pan), z = lerp(1.6, 1.45, pan) - lerp(0, 0.12, E.inOut(prog(t, T.dado - 0.3, C[4]))) + empurra(t, T.dado, 0.05);
    const [sx, sy] = tremor(t, T.dado, 6, 0.4);
    return QC(olhar(s, cx, Y - 185, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j2. "Nenhum deles pega nada sozinho."
  // Plano largo dos quatro com o que receberam; um fio de luz liga cada coisa ao alto: veio de cima. Câmera quase parada.
  function scNenhum(t) {
    const t0 = C[4], fio = E.out(prog(t, T.nada - 0.2, T.nada + 0.4));
    let s = horizonte(t, { luz: [960, -400, 1100, 0.35] });
    const alvo = [cabeca(0), maoEsp(1), [X[2] + 92 * S, Y - 300 * S], [X[3] + 20, Y - 300 * S]];
    alvo.forEach(([x, y], i) => { s += feixe(x, y - 20, 50, (0.35 + 0.2 * Math.sin(t * 2 + i)) * fio); });
    s += fila(t);
    const z = lerp(1.12, 1.03, E.inOut(prog(t, t0, C[5]))), cy = lerp(560, 540, prog(t, t0, C[5]));
    return QC(olhar(s, 960, cy, z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- j3. "Nenhum sai antes de ouvir 'Venha!'."
  // Os cavalos parados, inquietos (a cabeça sobe e desce); só no "Venha!" o trovão e eles saem a galope.
  function scVenha(t) {
    const t0 = C[5], tv = T.venha, sai = t >= tv;
    const nod = (i) => (sai ? 0 : (Math.sin(t * 4.5 + i * 1.9) > 0.6 ? -8 : 0) * Math.abs(Math.sin(t * 9 + i)));
    const corre = Math.max(0, t - tv), dx = [0, 1, 2, 3].map((i) => 900 * corre * corre * (1.1 + 0.15 * i) + 260 * corre);
    let s = horizonte(t, { luz: [960, -300, 900, 0.3 + 0.6 * pulso(t, tv, 0.6)] });
    s += fila(t, { galope: sai ? corre * 11 : null, dx, nod });
    s += clarao(0.55 * pulso(t, tv - 0.02, 0.35), '#E8E4FF');
    const [sx, sy] = tremor(t, tv, 14, 0.5);
    const z = lerp(1.15, 1.25, E.inOut(prog(t, t0, tv))) - 0.12 * E.out(prog(t, tv, C[6]));
    return QC(olhar(s, lerp(900, 1000, prog(t, t0, C[6])), 560, z, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- j4. "E todos têm limite."
  // Os quatro parados; em "limite" uma linha de luz risca o chão na frente deles, de ponta a ponta.
  function scLimite(t) {
    const t0 = C[6], k = E.inOut(prog(t, T.limite - 0.15, T.limite + 0.45));
    let s = horizonte(t, { luz: [960, -300, 900, 0.3] });
    s += fila(t);
    const xa = -200, xb = lerp(xa, 2200, k), yl = Y + 40;
    if (k > 0.01) s += `<g style="mix-blend-mode:screen"><path d="M ${xa} ${yl} L ${f1(xb)} ${yl}" stroke="#FFE08A" stroke-width="10" stroke-linecap="round" opacity="0.95"/><path d="M ${xa} ${yl} L ${f1(xb)} ${yl}" stroke="#FFF6DC" stroke-width="40" opacity="0.25" filter="url(#njBlur)"/>${brilho(xb, yl, 120, 0.8 * (1 - prog(t, T.limite + 0.4, T.limite + 0.7)), 'jzGlowW')}</g>`;
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[7]))) + empurra(t, T.limite + 0.3, 0.04);
    return QC(olhar(s, 960, lerp(560, 600, prog(t, t0, C[7])), z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- j4. "O azeite e o vinho ficam intocados."
  // Os dois jarros de barro (o azeite dourado, o vinho roxo), parados na luz; ninguém encosta. Câmera desce de um para o
  // outro e aproxima em "intocados".
  function jarro(x, y, s, liq, t) {
    let g = `<ellipse cx="0" cy="6" rx="120" ry="18" fill="#000" opacity="0.35"/>`;
    g += `<path d="M -54 -300 L 54 -300 L 46 -250 C 130 -220 140 -80 90 -20 C 60 10 -60 10 -90 -20 C -140 -80 -130 -220 -46 -250 Z" fill="#B2643A" ${stk(7)}/>`;
    g += `<path d="M -110 -150 C -60 -130 60 -130 110 -150" fill="none" stroke="#7A3E22" stroke-width="8" opacity="0.6"/><path d="M -100 -100 C -50 -84 50 -84 100 -100" fill="none" stroke="#7A3E22" stroke-width="6" opacity="0.45"/>`;
    g += `<path d="M -70 -220 C -100 -170 -100 -110 -80 -60" fill="none" stroke="#E8A070" stroke-width="10" stroke-linecap="round" opacity="0.5"/>`;
    g += `<ellipse cx="0" cy="-300" rx="58" ry="16" fill="${liq}" ${stk(6)}/><ellipse cx="${f1(-14 + Math.sin(t * 2) * 4)}" cy="-304" rx="18" ry="5" fill="#FFFFFF" opacity="0.45"/>`;
    return G(x, y, s, g);
  }
  function scJarros(t) {
    const t0 = C[7], k = E.inOut(prog(t, T.vinho - 0.3, T.vinho + 0.3));
    let s = ceuApoc(t, { cor: '#5A3A2A', nevoa: 0.4, seed: 12, estrelas: 0.5 });
    s += `<path d="M -700 700 L 2600 700 L 2600 1600 L -700 1600 Z" fill="#2A2026"/><path d="M -700 700 L 2600 700" stroke="#5A4A50" stroke-width="5"/>`;
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="460" r="620" fill="url(#qcTrono)" opacity="0.35"/></g>`;
    s += feixe(760, 690, 170, 0.45) + feixe(1170, 690, 170, 0.45 * (0.4 + 0.6 * k));
    s += jarro(760, 720, 1.05, '#D9A93A', t) + jarro(1170, 720, 1.05, '#5A1E3E', t);
    const bate = pulso(t, T.intocados, 0.6);
    s += brilho(760, 400, 220, 0.4 * bate, 'jzGlowW') + brilho(1170, 400, 220, 0.4 * bate, 'jzGlowW');
    const cx = lerp(760, 1170, k) * 0.7 + 965 * 0.3, z = lerp(1.35, 1.25, k) + 0.12 * E.inOut(prog(t, T.intocados - 0.2, C[8])) + empurra(t, T.intocados, 0.04);
    return QC(olhar(s, lerp(cx, 965, prog(t, T.intocados - 0.2, T.intocados + 0.5)), 525, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j4. "A Morte recebe um quarto da terra, não a terra inteira."
  // O disco da terra visto de cima; em "quarto" a sombra varre só um quarto; em "não a terra inteira" os outros três
  // quartos ficam claros e a câmera afasta.
  function scQuarto(t) {
    const t0 = C[8], cx = 960, cy = 420, R = 270;
    const varre = E.inOut(prog(t, T.quarto - 0.2, T.quarto + 0.5)), claro = E.out(prog(t, T.nao - 0.1, T.inteira + 0.3));
    let s = ceuApoc(t, { cor: '#2A3A6A', nevoa: 0.45, seed: 41 });
    s += `<g style="mix-blend-mode:screen"><circle cx="${cx}" cy="${cy}" r="${R * 1.9}" fill="url(#jzGlowW)" opacity="${r3(0.18 + 0.3 * claro)}"/></g>`;
    const cl = 'qc7terraClip';
    s += `<clipPath id="${cl}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>`;
    let terra = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#3A74A8"/>`;
    const r = rng(9);
    [[-150, -110, 120], [90, -150, 100], [140, 60, 130], [-120, 120, 110], [0, 10, 80], [-220, 10, 60], [230, -40, 60]].forEach(([dx, dy, rr], i) => {
      const pts = Array.from({ length: 9 }, (_, j) => { const a = (j / 9) * 2 * PI, q = rr * (0.7 + r() * 0.5); return [cx + dx + Math.cos(a) * q, cy + dy + Math.sin(a) * q * 0.8]; });
      terra += `<path d="${curva(pts)}" fill="${i % 2 ? '#7A9A5A' : '#9AA866'}" ${stk(4)}/>`;
    });
    terra += `<circle cx="${cx - 90}" cy="${cy - 110}" r="${R * 0.9}" fill="#FFFFFF" opacity="0.08"/>`;
    // a sombra varre de 12 h até 3 h (um quarto)
    const a1 = -PI / 2 + (PI / 2) * varre, big = R - 3;
    if (varre > 0.01) terra += `<path d="M ${cx} ${cy} L ${cx} ${cy - big} A ${big} ${big} 0 0 1 ${f1(cx + Math.cos(a1) * big)} ${f1(cy + Math.sin(a1) * big)} Z" fill="#140A1E" opacity="0.66"/>` +
      `<path d="M ${cx} ${cy} L ${f1(cx + Math.cos(a1) * R)} ${f1(cy + Math.sin(a1) * R)}" stroke="#C9B45E" stroke-width="6" opacity="0.7"/>`;
    s += `<g clip-path="url(#${cl})">${terra}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" ${stk(8)}/>`;
    // a borda do quarto escuro, em luz, para o quarto ler como fatia do círculo
    if (varre > 0.01) s += `<path d="M ${cx} ${cy} L ${cx} ${cy - R} A ${R} ${R} 0 0 1 ${f1(cx + Math.cos(a1) * R)} ${f1(cy + Math.sin(a1) * R)} Z" fill="none" stroke="#C9B45E" stroke-width="7" stroke-linejoin="round" opacity="${r3(0.85 * Math.min(1, varre * 3))}"/>`;
    // os outros três quartos acendem
    if (claro > 0.01) s += `<g style="mix-blend-mode:screen" clip-path="url(#${cl})"><path d="M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 1 1 ${cx} ${cy - R} Z" fill="#FFF1C0" opacity="${r3(0.28 * claro)}"/></g>`;
    const z = lerp(1.2, 1.35, E.inOut(prog(t, t0, T.quarto + 0.4))) - 0.3 * E.inOut(prog(t, T.nao - 0.1, C[9]));
    const fx = lerp(cx + 60, cx, prog(t, T.nao, C[9])), fy = lerp(cy + 50, cy + 60, prog(t, T.nao, C[9]));
    return QC(olhar(s, fx, fy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j5. "Guerra, fome e morte aparecem nesse capítulo."
  // O livro selado no alto, na luz; embaixo, o vermelho, o preto e o amarelo passam a galope, um em cada palavra, e
  // nenhum toca no livro.
  function scPassam(t) {
    const t0 = C[9];
    let s = ceuApoc(t, { cor: '#3A2A5A', nevoa: 0.5, seed: 52, luz: [960, 260, 700, 0.55] });
    s += `<path d="M -700 ${Y} L 2600 ${Y} L 2600 1600 L -700 1600 Z" fill="#120E18"/><path d="M -700 ${Y} L 2600 ${Y}" stroke="#4A3A5A" stroke-width="4"/>`;
    s += livroSelado(960, 270, 0.95, t, { rompidos: 4, brilho: 0.5 });
    const passa = (tc, cor, i, item) => {
      const u = (t - tc + 0.6) / 3.0;
      if (u < -0.05 || u > 1.05) return '';
      const x = lerp(-450, 2400, u);
      const ph = t * 11 + i;
      return cavaleiro({ x, y: Y, s: 0.6, t, cor, item: item === 'espada' ? null : item, galope: ph, sil: 0.2, braco: item === 'espada' ? [120, -470] : undefined }) + (item === 'espada' ? espadaNa(x, Y, 0.6, ph) : '') + (cor === 'amarelo' ? hades(x - 220, Y, 0.72, t, 0.8) : '');
    };
    s += passa(T.guerra, 'vermelho', 0, 'espada') + passa(T.fome, 'preto', 1, 'balanca') + passa(T.morte, 'amarelo', 2, null);
    s += ciscos(t, -200, 600, 2300, 260, 14, 33, '#8A7A9A');
    const z = lerp(1.0, 1.06, E.inOut(prog(t, t0, C[10])));
    return QC(olhar(s, 960, 525, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- j5. "Mas nenhuma delas rompe um selo."
  // De perto, o livro: os três selos que faltam continuam inteiros; em "selo" eles pulsam com a luz e a câmera aproxima.
  function scSelosInteiros(t) {
    const t0 = C[10], ac = pulso(t, T.selo, 0.7);
    let s = ceuApoc(t, { cor: '#3A2A5A', nevoa: 0.5, seed: 52, luz: [960, 470, 800, 0.5] });
    s += livroSelado(960, 470, 1.5, t, { rompidos: 4, brilho: 0.35 + 0.4 * ac });
    for (let i = 4; i < 7; i++) s += brilho(960 + (-270 + i * 90) * 1.5, 470, 120, 0.25 + 0.45 * ac, 'jzGlowW');
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[11]))) + empurra(t, T.selo, 0.05), cx = lerp(960, 960 + 180 * 1.5, E.inOut(prog(t, T.rompe5 - 0.3, T.selo + 0.3)));
    return QC(olhar(s, cx, 470, z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- j6. "Quem rompe é o Cordeiro que foi morto."
  // O Cordeiro de pé diante do livro, na luz; em "rompe" um selo racha e abre; em "morto" a luz bate e mostra a marca.
  function scCordeiro(t) {
    const t0 = C[11], q = clamp(prog(t, T.rompe - 0.05, T.rompe + 0.8)), bate = pulso(t, T.morto, 0.8);
    let s = ceuApoc(t, { cor: '#4A3A6A', nevoa: 0.45, seed: 64, luz: [1180, 360, 800, 0.55 + 0.25 * bate] });
    s += `<path d="M -700 800 C 400 780 1500 780 2600 800 L 2600 1600 L -700 1600 Z" fill="#1A1424"/>`;
    s += livroSelado(1230, 420, 0.85, t, { rompidos: 3, quebra: [3, q], brilho: 0.4 + 0.4 * q });
    s += cordeiro(640, 800, 1.0, t, { luz: 0.6 + 0.4 * bate, marca: 1, olha: -0.3 });
    const z = lerp(1.05, 1.22, E.inOut(prog(t, t0, C[12]))) + empurra(t, T.rompe, 0.04);
    const cx = lerp(1000, 820, E.inOut(prog(t, T.cordeiro - 0.3, T.morto + 0.4)));
    return QC(olhar(s, cx, lerp(520, 560, prog(t, t0, C[12])), z), { vig: 1.2 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scQuatro, ref: [[seg(L(0)), 'Apocalipse 6']], cut: true },
    { a: C[1], b: C[2], f: scCoroa, ref: [[seg(L(1)), 'Apocalipse 6:2']], cut: true },
    { a: C[2], b: C[3], f: scEspada, ref: [[C[2] + 0.1, 'Apocalipse 6:4']], cut: true },
    { a: C[3], b: C[4], f: scPoder, ref: [[C[3] + 0.1, 'Apocalipse 6:8']], cut: true },
    { a: C[4], b: C[5], f: scNenhum, ref: null, cut: true },
    { a: C[5], b: C[6], f: scVenha, ref: null },
    { a: C[6], b: C[7], f: scLimite, ref: null, cut: true },
    { a: C[7], b: C[8], f: scJarros, ref: [[C[7] + 0.1, 'Apocalipse 6:6']], cut: true },
    { a: C[8], b: C[9], f: scQuarto, ref: [[C[8] + 0.1, 'Apocalipse 6:8']], cut: true },
    { a: C[9], b: C[10], f: scPassam, ref: null, cut: true },
    { a: C[10], b: C[11], f: scSelosInteiros, ref: null, cut: true },
    { a: C[11], b: C[12], f: scCordeiro, ref: [[seg(L(6)), 'Apocalipse 6:1']], cut: true },
  ];
  const som = [
    // j0: o horizonte, o vento e um bufo
    [C[0] - 0.1, 'whoosh2', 0.3], [C[0], 'vento_a', 0.22, C[4] - C[0]], [C[0] + 0.7, 'bufo_a', 0.3],
    // j1: a coroa, a espada, o Hades e a luz
    [T.dada1 - 0.2, 'ceu_abre', 0.32], [T.coroa + 0.25, 'tinido_a', 0.42],
    [C[2] - 0.05, 'whoosh2', 0.32], [T.dada2 - 0.2, 'ceu_abre', 0.3], [T.espada + 0.2, 'espada', 0.45],
    [C[3] - 0.05, 'whoosh2', 0.3], [T.hades - 0.1, 'sugada', 0.35], [T.dado - 0.1, 'riser', 0.3], [T.dado + 0.05, 'trovao', 0.3],
    // j2 e j3: parados, inquietos; o "Venha!" e o galope
    [C[4] - 0.05, 'whoosh2', 0.25], [T.sai - 0.2, 'bufo_a', 0.35], [T.sai + 0.6, 'passos_terra', 0.25],
    [T.venha, 'trovao', 0.52], [T.venha + 0.08, 'corrida', 0.45],
    // j4: a linha do limite, os jarros, a sombra num quarto da terra
    [T.limite + 0.05, 'toque', 0.4], [C[7] - 0.05, 'whoosh2', 0.28], [T.azeite, 'oleo', 0.3], [T.intocados, 'sino_grave', 0.3],
    [C[8] - 0.05, 'whoosh2', 0.3], [T.quarto - 0.15, 'sugada', 0.35], [T.inteira - 0.1, 'ceu_abre', 0.3],
    // j5: os três passam, o livro intacto
    [T.guerra - 0.3, 'corrida', 0.38], [T.morte - 0.1, 'relincho', 0.28], [C[10] - 0.05, 'whoosh2', 0.28], [T.selo, 'toque', 0.38],
    // j6: o Cordeiro: o selo racha; a marca
    [T.rompe + 0.05, 'vidro', 0.4], [T.morto, 'sino_grave', 0.42],
  ];
  return { cenas, som };
})();
