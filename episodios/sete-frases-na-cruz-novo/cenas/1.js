// Bloco 1: o gancho (frases 0 a 12; Lucas 23:44-45; Mateus 27:50-51). Planos: o sol grande atrás da cruz em silhueta,
// a câmera recuando enquanto ele apaga; as nuvens correm e a escuridão cobre a terra; a cruz de longe e a cabeça que
// cai em "died"; o véu rasga de cima a baixo, com a câmera descendo junto com o rasgo; antes disso: a cruz em silhueta
// e as sete medalhas acendendo em fila; a mesa: a lupa passa pelas medalhas e os quatro rolos abrem; a medalha 4 entre
// Mateus e Marcos (a mesma frase nos dois); 1, 2 e 7 em Lucas; 3, 5 e 6 em João; Lucas e João lado a lado, sem nada em
// comum; os rolos se juntam e as sete medalhas formam uma cruz; o Gólgota de longe; o véu rasgado com a luz atrás.
const BLOCO_1 = (() => {
  const K0 = LIMITES[0], K1 = LIMITES[1];
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const tela = (cam, x, y) => [960 + (x - cam[0]) * cam[2], 540 + (y - cam[1]) * cam[2]]; // ponto do mundo -> quadro

  // ---------------------------------------------------------------- tempos (sempre das palavras)
  const T = {
    sun: pw(0, 'sol'), dark: pw(0, 'deixou'), tres: pw(1, 'três'), land: pw(1, 'terra'), trevas: pw(1, 'escuro'),
    morte: at(2), died: pw(2, 'morreu'), veu: pw(2, 'o') - 0.06, torn: pw(2, 'rasgou'), top: pw(3, 'cima'), bottom: pw(3, 'baixo'),
    antes: at(4), nailed: pw(4, 'pregado'), spoke: pw(4, 'falou'), seven: pw(4, 'sete'),
    det: at(5), almost: pw(5, 'quase'), notices: pw(5, 'percebe'), gospel: pw(5, 'evangelho'), all: pw(5, 'sete'),
    mat: at(6), luke: at(7), john: at(8), nao: at(9), junta: at(10), hoje: at(11), promessa: at(12),
  };

  // ================================================================ 0-1. "Around noon, the sun went dark." / "For three hours..."
  // O sol grande atrás da cruz (atrás do corpo, não da cabeça: nada de auréola). O quadro 0 já está em movimento: a
  // câmera recua desde o primeiro instante; em "dark" o disco apaga; em "three hours" as nuvens correm (o tempo passando)
  // e a escuridão cobre a terra até "darkness", com a câmera aberta mostrando o monte e o muro da cidade.
  const SOL = [960, 480], SOL_R = 140;
  const dSol = (t) => E.inOut(prog(t, T.sun - 0.12, T.dark + 0.32));
  const dTerra = (t) => 0.5 * dSol(t) + 0.42 * E.inOut(prog(t, T.tres - 0.15, T.trevas + 0.35));
  const corre = (t) => 1500 * E.inOut(prog(t, T.tres - 0.35, T.trevas + 0.7)); // deslocamento das nuvens (o tempo passando)
  function ceuSol(t, d, ds) {
    const id = 'b1c' + (UID++);
    const c0 = mix('#8EC2EE', '#0E1020', d), c1 = mix('#CFE3F4', '#262A3E', d), c2 = mix('#F2E8D6', '#4A4C5E', d);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="0.6" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><rect x="-900" y="-900" width="3720" height="2700" fill="url(#${id})"/>`;
    // o sol: o brilho some e o disco fica escuro ("the sun was darkened", Lucas 23:45)
    s += brilho(SOL[0], SOL[1], SOL_R * 5.4, 0.95 * (1 - ds), 'jzGlowW') + brilho(SOL[0], SOL[1], SOL_R * 2.5, 0.9 * (1 - ds), 'jzGlow');
    s += `<circle cx="${SOL[0]}" cy="${SOL[1]}" r="${SOL_R}" fill="${mix('#FFF8E2', '#2A2D40', ds)}"/>`;
    s += brilho(SOL[0], SOL[1], SOL_R * 1.6, 0.35 * Math.sin(PI * clamp(ds * 1.4)), 'jzGlowW');
    const dx = corre(t);
    for (let i = 0; i < 5; i++) s += cloud(((300 + i * 640 + t * 12 + dx * (0.8 + 0.12 * i)) % 3400) - 900, -120 + (i % 3) * 120, 1.3, mix('#FFFFFF', '#2C2F44', d), mix('#E3E7EE', '#1E2032', d));
    // ao longe, o muro da cidade (João 19:20)
    const cm = mix('#D9CBB0', '#2E303C', d), cl = mix('#B8A88C', '#22232D', d);
    let m = `<path d="M -900 812 C -300 800 300 806 900 804 C 1500 802 2200 808 2820 816 L 2820 900 L -900 900 Z" fill="${mix('#C9CBC6', '#3F4254', d)}"/><rect x="-900" y="790" width="3720" height="60" fill="${cm}"/>`;
    for (let x = -900; x < 2820; x += 36) m += `<rect x="${x}" y="780" width="20" height="14" fill="${cm}"/>`;
    [[-420, 60], [210, 74], [1720, 66], [2350, 58]].forEach(([x, h]) => { m += `<rect x="${x}" y="${790 - h}" width="70" height="${h + 10}" fill="${cl}"/>`; });
    return s + OP(0.9, m);
  }
  const cam1 = (t) => { const p = 0.3 * E.out(prog(t, 0, 2.4)) + 0.7 * E.inOut(prog(t, 2.2, T.morte)); return [960, lerp(440, 560, p), zl(p, 2.1, 0.64)]; };
  function scSol(t) {
    const ds = dSol(t), d = dTerra(t), g = golgota(t, { d, sol: null, cidade: false });
    let s = ceuSol(t, d, ds) + g.chao + g.cruzes;
    // a escuridão desce sobre a terra (Lucas 23:44: "darkness came over all the land")
    s += escuro(0.28 * E.inOut(prog(t, T.tres, T.trevas + 0.4)), '#05060E');
    const [cx, cy, z] = cam1(t), [sx, sy] = tremor(t, T.dark + 0.05, 7, 0.5);
    return out(PL_DEFS + olhar(s, cx, cy, z, sx, sy), { vig: 0.9 + 0.6 * d });
  }

  // ================================================================ 2. "And at the moment Jesus died,"
  // A cruz de longe, no escuro; a câmera chega devagar e, em "died", a cabeça cai (sem detalhe, em silhueta).
  function scMorte(t) {
    const cab = kf(t, [[T.died - 0.06, 0.42], [T.died + 0.38, 1, E.in]]);
    const g = golgota(t, { d: 0.93, jesus: { cabeca: cab } });
    const p = E.inOut(prog(t, T.morte, T.veu)), cai = Math.sin(PI * prog(t, T.died + 0.3, T.died + 0.9));
    return out(PL_DEFS + olhar(g.tudo + escuro(0.2, '#05060E'), 960, lerp(470, 400, p) + 10 * cai, zl(p, 0.96, 1.22)), { vig: 1.5 });
  }

  // ================================================================ 2-3. "the veil of the temple was torn in two. From top to bottom."
  // O véu inteiro; em "torn" a câmera sobe de um golpe e o pano rasga no alto; em "from top to bottom" a câmera desce
  // junto com o rasgo até o chão; o véu abre e a luz de trás aparece. Tremor leve (Mateus 27:51: a terra tremeu).
  const rasgo = (t) => kf(t, [[T.torn - 0.04, 0], [T.torn + 0.5, 0.3, EZ.snap], [T.top - 0.06, 0.4], [T.bottom + 0.24, 1, E.inOut]]);
  function scVeu(t) {
    const r = rasgo(t), ab = E.out(prog(t, T.bottom + 0.2, T.bottom + 0.85));
    const tr = (t > T.torn - 0.05 ? 1 : 0) * (1 - 0.75 * prog(t, T.bottom + 0.3, T.bottom + 1.0));
    const v = veu(t, { rasgo: r, abre: 0.1 * r + 0.62 * ab, treme: tr });
    const yr = VEU.y0 + r * (VEU.y1 - VEU.y0);
    const sobe = EZ.snap(prog(t, T.torn - 0.12, T.torn + 0.16)), volta = E.inOut(prog(t, T.bottom + 0.22, T.bottom + 0.8));
    let cy = lerp(lerp(440, 400, prog(t, T.veu, T.torn)), clamp(yr - 150, 150, 810), sobe), z = lerp(0.92 + 0.05 * prog(t, T.veu, T.torn), lerp(1.62, 1.28, prog(t, T.top, T.bottom + 0.2)), sobe);
    cy = lerp(cy, 450, volta); z = lerp(z, 0.95, volta);
    const sx = tr * (Math.sin(t * 53) * 6 + Math.sin(t * 31) * 4), sy = tr * Math.cos(t * 41) * 5;
    return out(olhar(v.tudo, 960, cy, z, sx, sy), { vig: 1.3 });
  }

  // ================================================================ 4. "Before that, nailed to a cross, he spoke seven sentences."
  // Antes disso: a escuridão volta para trás (o céu clareia), a cruz sozinha em silhueta; em "spoke" a cabeça se ergue;
  // em "seven" as sete medalhas acendem em fila, por cima da cruz, uma por uma.
  const camAntes = (t) => { const p = E.inOut(prog(t, T.antes, T.det)); return [960, lerp(530, 430, p), zl(p, 0.86, 1.06)]; };
  const CAM_FIM4 = camAntes(T.det);
  const SW = 0.42;                                                                   // tamanho da medalha no mundo do plano 4
  const ROW4 = (n) => [960 + (n - 4) * 240, CAM_FIM4[1] + (100 - 540) / CAM_FIM4[2]];  // a fila termina em y 100 do quadro
  const T_M = (n) => lerp(T.seven - 0.1, fim(4) + 0.05, (n - 1) / 6);
  // uma medalha que bate (entra grande e assenta) e solta um anel
  function med(x, y, s, n, t, t0, o = {}) {
    if (t < t0) return '';
    const k = lerp(1.9, 1, EZ.snap(prog(t, t0, t0 + 0.16))), anel = prog(t, t0 + 0.06, t0 + 0.5), pulso = o.pulso || 0;
    let g = brilho(x, y, 150 * s * 2.2, 0.35 + 0.35 * pulso);
    if (anel < 1) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s * (130 + 120 * E.out(anel)))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(10 * s * (1 - anel) + 1)}" opacity="${r3(1 - anel)}"/>`;
    return g + seloN(x, y, s * k * (1 + 0.14 * pulso), n, o.op ?? 1);
  }
  function scAntes(t) {
    const d = kf(t, [[T.antes, 0.85], [T.antes + 0.9, 0.3, E.inOut]]);
    const cab = kf(t, [[T.spoke - 0.2, 0.45], [T.spoke + 0.3, 0.12]]);
    const g = golgota(t, { d, ladroes: false, jesus: { cabeca: cab } });
    let s = g.tudo;
    for (let n = 1; n <= 7; n++) { const [x, y] = ROW4(n); s += med(x, y, SW, n, t, T_M(n)); }
    const [cx, cy, z] = camAntes(t);
    return out(PL_DEFS + olhar(s, cx, cy, z), { vig: 1.2 + 0.3 * d });
  }

  // ================================================================ 5-10. a mesa: as medalhas e os quatro evangelhos
  // Um mundo só (a mesa, os rolos e as sete medalhas) visto por câmeras diferentes, um corte por ideia.
  const MS = SW * CAM_FIM4[2];                                     // a fila começa onde o plano 4 terminou (corte casado)
  // quando os rolos chegam, a fila desce um pouco (para os planos de perto caberem entre a fila e a legenda)
  const ROW = (n, t) => { const [x, y] = tela(CAM_FIM4, ...ROW4(n)); return [x, y + 50 * E.inOut(prog(t, T.gospel - 0.2, T.gospel + 0.5))]; };
  const RY = 520;                                                  // centro dos rolos
  const T_ROLO = (i) => T.gospel - 0.1 + i * 0.13;
  // onde cada medalha pousa: a 4 entre Mateus e Marcos (a mesma frase nos dois), 1, 2 e 7 em Lucas, 3, 5 e 6 em João
  const ALVO = { 4: [540, 575, 0.46], 1: [1170, 478, 0.36], 2: [1170, 580, 0.36], 7: [1170, 682, 0.36], 3: [1590, 478, 0.36], 5: [1590, 580, 0.36], 6: [1590, 682, 0.36] };
  const DONO = { 4: [0, 1], 1: [2], 2: [2], 7: [2], 3: [3], 5: [3], 6: [3] };
  const tl = pw(7, 'guardou'), tj = pw(8, 'outras');
  const VOO = { 4: [pw(6, 'marcos') + 0.05, pw(6, 'uma') + 0.22], 1: [tl, tl + 0.55], 2: [tl + 0.13, tl + 0.68], 7: [tl + 0.26, tl + 0.81], 3: [tj - 0.12, tj + 0.43], 5: [tj + 0.01, tj + 0.56], 6: [tj + 0.14, tj + 0.69] };
  // a cruz de medalhas (plano 10): 1 no alto; 2, 3 e 4 nos braços; 5, 6 e 7 descendo
  const CRUZ7 = { 1: [960, 150], 2: [838, 272], 3: [960, 272], 4: [1082, 272], 5: [960, 394], 6: [960, 516], 7: [960, 638] };
  const tT = pw(10, 'relatos');
  const T_FORMA = (n) => tT + 0.02 + [0, 1, 3, 2, 4, 5, 6][n - 1] * 0.1;     // ordem em que sobem (de cima para baixo)
  const tem = (n, t) => t >= VOO[n][1];
  function rolos(t) {
    const sep = E.out(prog(t, pw(9, 'nenhuma') - 0.05, pw(9, 'nenhuma') + 0.45));
    const jun = E.inOut(prog(t, pw(10, 'juntando') - 0.12, tT + 0.18));
    const afunda = E.inOut(prog(t, tT + 0.35, pw(10, 'escuta') + 0.25));
    const hlVez = (a, b) => E.inOut(prog(t, a, a + 0.25)) * (1 - E.inOut(prog(t, b, b + 0.25)));
    const hl = [hlVez(VOO[4][1] - 0.05, T.luke), hlVez(VOO[4][1] - 0.05, T.luke), Math.max(hlVez(VOO[1][1] - 0.1, T.john), hlVez(T.nao, T.junta)), Math.max(hlVez(VOO[3][1] - 0.1, T.nao + 4), 0) * (1 - E.inOut(prog(t, T.junta, T.junta + 0.25)))];
    const dim = E.inOut(prog(t, T.nao, T.nao + 0.35)) * (1 - E.inOut(prog(t, T.junta, T.junta + 0.4)));
    return ROLOS.map((b, i) => {
      const dxSep = [0, 0, -50, 50][i] * sep * (1 - jun);
      const x = lerp(b.x + dxSep, 960 + (i - 1.5) * 70, jun), rot = lerp(0, (i - 1.5) * 7, jun), dy = lerp(0, Math.abs(i - 1.5) * 16, jun) + 560 * afunda;
      const cheio = Math.max(0, ...Object.keys(DONO).filter((n) => DONO[n].includes(i)).map((n) => (tem(n, t) ? 1 : 0)));
      return { x, rot, dy, cheio, hl: hl[i] * (1 - jun), dim: i < 2 ? dim : 0, k: pp(t, T_ROLO(i), 0.3) * lerp(1, 0.8, afunda), abre: t < T_ROLO(i) ? 0 : EZ.over(prog(t, T_ROLO(i) + 0.08, T_ROLO(i) + 0.6)), apaga: afunda };
    });
  }
  function posMed(n, t, R) {
    const [a, b] = VOO[n], p = prog(t, a, b), e = E.inOut(p), r0 = ROW(n, t), al = ALVO[n];
    const dono = DONO[n].map((i) => [R[i].x - ROLOS[i].x, R[i].dy]);
    const ox = dono.reduce((s, v) => s + v[0], 0) / dono.length, oy = dono.reduce((s, v) => s + v[1], 0) / dono.length;
    // desce primeiro (sai da fila) e depois atravessa: não passa por cima das outras medalhas da fila
    let x = lerp(r0[0], al[0] + ox, e), y = lerp(r0[1], al[1] + oy, E.out(p)), s = lerp(MS, al[2], e) * (1 + 0.25 * Math.sin(PI * p));
    const f = E.inOut(prog(t, T_FORMA(n), T_FORMA(n) + 0.75));
    if (f > 0) { const c = CRUZ7[n]; x = lerp(x, c[0], f); y = lerp(y, c[1], f) - 60 * Math.sin(PI * f); s = lerp(s, 0.4, f); }
    return [x, y, s];
  }
  function mesa(t) {
    let s = fundoMesa(t, 0.9);
    const R = rolos(t);
    R.forEach((r, i) => { if (r.k > 0.01) s += OP(1 - r.apaga, rolo(r.x, RY, r.k, ROLOS[i].nome, '', { hl: r.hl, dim: Math.max(r.dim, 0.6 * r.apaga), cheio: r.cheio, rot: r.rot, dy: r.dy, abre: r.abre })); });
    // a luz da cruz de medalhas (plano 10)
    const luz = E.inOut(prog(t, pw(10, 'inteira') - 0.3, pw(10, 'cruz') + 0.2));
    if (luz > 0.01) s += brilho(960, 390, 640, 0.6 * luz) + brilho(960, 390, 380, 0.35 * luz, 'jzGlowW');
    // pulsos: "all seven" (todas), "Luke's" (as de Lucas), "John" (as de João)
    const bate = (tb) => (t < tb ? 0 : Math.exp(-(t - tb) * 5) * Math.sin(Math.min(PI, (t - tb) * 9)));
    const pulso = (n) => bate(T.all + 0.05 * n) + ([1, 2, 7].includes(n) ? bate(pw(9, 'lucas') + 0.04) : 0) + ([3, 5, 6].includes(n) ? bate(pw(9, 'joão') + 0.04) : 0) + bate(pw(10, 'cruz') - 0.04);
    // as que estão voando vão por cima
    const voando = (n) => (t > VOO[n][0] && t < VOO[n][1]) || (t > T_FORMA(n) && t < T_FORMA(n) + 0.75);
    [1, 2, 3, 4, 5, 6, 7].sort((a, b) => voando(a) - voando(b)).forEach((n) => {
      const [x, y, sc] = posMed(n, t, R);
      s += med(x, y, sc, n, t, -10, { pulso: Math.max(0, pulso(n)) });
    });
    return s;
  }
  // lupa passando pela fila: "a detail almost nobody notices"
  function scDetalhe(t) {
    let s = mesa(t);
    const u = prog(t, T.almost - 0.15, T.notices + 0.45), op = Math.sin(PI * clamp(u * 1.15)) * (t < T.gospel ? 1 : 0);
    s += lupa(lerp(230, 1690, E.inOut(u)), 100, 115, op, { escuro: 0.6 });
    // a câmera sobe até a fila enquanto a lupa passa e, em "Gospel", recua para mostrar os rolos chegando
    const sobe = E.inOut(prog(t, T.det, T.almost + 0.3)), p = E.inOut(prog(t, T.gospel - 0.35, T.gospel + 0.55));
    return out(olhar(s, 960, lerp(lerp(540, 230, sobe), 470, p), lerp(zl(sobe, 1, 1.14) + 0.03 * prog(t, T.almost, T.gospel), 0.98, p)), { vig: 1.3 });
  }
  // câmera em um par de rolos, chegando devagar
  const perto = (cx, a, b) => (t) => out(olhar(mesa(t), cx, 505, lerp(1.1, 1.18, E.inOut(prog(t, a, b)))), { vig: 1.3 });
  const scMatMar = perto(545, T.mat, T.luke), scLucas = perto(1170, T.luke, T.john), scJoao = perto(1590, T.john, T.nao);
  function scLadoALado(t) { return out(olhar(mesa(t), lerp(1360, 1385, prog(t, T.nao, T.junta)), 480, lerp(1.02, 1.1, E.inOut(prog(t, T.nao, T.junta)))), { vig: 1.35 }); }
  function scJuntos(t) {
    const p = E.inOut(prog(t, T.junta, pw(10, 'inteira'))), soco = t < pw(10, 'cruz') ? 0 : 0.06 * EZ.snap(prog(t, pw(10, 'cruz'), pw(10, 'cruz') + 0.14));
    const [sx, sy] = tremor(t, pw(10, 'cruz'), 6, 0.35);
    return out(olhar(mesa(t), 960, lerp(470, 400, p), lerp(0.95, 1.05, p) + soco + 0.03 * prog(t, pw(10, 'cruz'), T.hoje), sx, sy), { vig: 1.35 });
  }

  // ================================================================ 11. "Today you're going to hear every one of those sentences."
  // O Gólgota de longe (a cruz no lugar da cruz de medalhas: corte casado); a câmera chega devagar e a cabeça se ergue.
  function scGolgota(t) {
    const cab = kf(t, [[pw(11, 'ouvir') - 0.2, 0.5], [pw(11, 'ouvir') + 0.5, 0.22]]);
    const g = golgota(t, { d: 0.72, jesus: { cabeca: cab } });
    const p = E.inOut(prog(t, T.hoje, T.promessa));
    return out(PL_DEFS + olhar(g.tudo + escuro(0.12, '#05060E'), 960, lerp(520, 470, p), zl(p, 0.62, 0.76)), { vig: 1.5 });
  }

  // ================================================================ 12. "And you'll understand why that torn veil still matters today."
  // O véu rasgado, aberto, com a luz atrás; a câmera entra devagar na fresta e, em "today", a luz cresce.
  function scPromessa(t) {
    const v = veu(t, { rasgo: 1, abre: 0.82 + 0.06 * prog(t, T.promessa, K1), luz: 1 });
    const p = E.inOut(prog(t, T.promessa, K1)), bloom = E.inOut(prog(t, pw(12, 'hoje') - 0.3, K1));
    let s = v.tudo + ciscos(t, 700, 0, 520, 900, 18, 41) + brilho(960, 430, 900, 0.45 * bloom, 'jzGlowW');
    return out(olhar(s, 960, lerp(470, 430, p), zl(p, 0.94, 1.38) + 0.03 * Math.sin(PI * prog(t, pw(12, 'rasgado'), pw(12, 'véu') + 0.5))), { vig: 1.4 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: K0, b: T.morte, f: scSol, ref: [[0, 'Lucas 23:44-45']] },
    { a: T.morte, b: T.veu, f: scMorte, ref: [[T.morte, 'Mateus 27:50-51']], cut: true },
    { a: T.veu, b: T.antes, f: scVeu, ref: null, cut: true },
    { a: T.antes, b: T.det, f: scAntes, ref: null, cut: true },
    { a: T.det, b: T.mat, f: scDetalhe, ref: null, cut: true },
    { a: T.mat, b: T.luke, f: scMatMar, ref: null, cut: true },
    { a: T.luke, b: T.john, f: scLucas, ref: null, cut: true },
    { a: T.john, b: T.nao, f: scJoao, ref: null, cut: true },
    { a: T.nao, b: T.junta, f: scLadoALado, ref: null, cut: true },
    { a: T.junta, b: T.hoje, f: scJuntos, ref: null, cut: true },
    { a: T.hoje, b: T.promessa, f: scGolgota, ref: null, cut: true },
    { a: T.promessa, b: K1, f: scPromessa, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const som = [
    [0, 'sino_grave', 0.42], [0, 'brisa', 0.36, T.dark + 0.2],                                   // o 1º quadro já tem peso
    [T.dark - 0.1, 'sugada', 0.42], [T.dark + 0.05, 'sino_grave', 0.35],                          // o sol apaga
    [T.tres - 0.35, 'rajada', 0.5, T.trevas + 0.7 - (T.tres - 0.35)], [T.land, 'vento_a', 0.34, T.morte - T.land + 0.3],
    [T.morte, 'vento_a', 0.3, T.veu - T.morte], [T.died + 0.05, 'sino_grave', 0.5],
    [T.veu, 'whoosh2', 0.26], [T.torn - 0.05, 'rasgo', 0.85, T.bottom + 0.3 - (T.torn - 0.05)], [T.torn - 0.05, 'terremoto', 0.45, T.antes - T.torn + 0.2],
    [T.torn - 0.12, 'whoosh2', 0.34], [T.bottom + 0.22, 'baque', 0.45], [T.bottom + 0.25, 'ceu_abre', 0.38],
    [T.antes, 'sugada', 0.3], [T.antes, 'vento_a', 0.22, T.det - T.antes],
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_M(n), 'marca', 0.3 + 0.03 * n]),
    [T.almost - 0.15, 'whoosh2', 0.28], ...[0, 1, 2, 3].map((i) => [T_ROLO(i) + 0.08, 'pergaminho', i ? 0.36 : 0.48]), [T.all, 'toque', 0.3],
    ...[4, 1, 2, 7, 3, 5, 6].flatMap((n) => [[VOO[n][0], 'whoosh2', 0.18], [VOO[n][1] - 0.04, 'marca', 0.36]]),
    [pw(9, 'nenhuma') - 0.05, 'whoosh2', 0.3], [pw(9, 'lucas'), 'toque', 0.3], [pw(9, 'joão'), 'toque', 0.3],
    [pw(10, 'juntando') - 0.1, 'pergaminho', 0.34], [tT, 'junta', 0.5], ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_FORMA(n) + 0.7, 'marca', 0.26]),
    [pw(10, 'cruz') - 0.04, 'sino_grave', 0.5],
    [T.hoje, 'vento_a', 0.26, T.promessa - T.hoje],
    [T.promessa, 'ceu_abre', 0.34], [pw(12, 'hoje') - 0.3, 'riser', 0.3],
  ];
  return { cenas, som };
})();
