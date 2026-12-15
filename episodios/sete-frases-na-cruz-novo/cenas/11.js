// Bloco 11: a sétima frase e o véu (frases 98 a 112; Lucas 23:46; Mateus 27:51; Hebreus 9:7; Hebreus 10:20;
// Marcos 15:39). De LIMITES[10] (at(98)) a LIMITES[11] (at(113)).
// Planos: o cartão da 7ª frase; a cruz de baixo com o vento crescendo e a cabeça erguendo; a silhueta brada (empurrão
// rápido em "Father", tremor e vento); a cabeça cai devagar em "breathed his last" e o vento para; o véu inteiro no
// templo; o rasgo descendo do alto ao chão com a câmera atrás dele; o Gólgota tremendo; uma rocha que racha; o véu
// inteiro de novo (a explicação); a luz do Lugar Santíssimo vazando por baixo do véu; o sumo sacerdote sozinho com a
// bacia coberta; a bacia de perto; gente parada diante do véu fechado ("you don't go"); o véu rasgando de novo na frente
// dela; o cartão de Hebreus 10:20; o véu aberto com o caminho de luz no chão; o centurião diante da cruz; o rosto dele;
// subindo da armadura ao rosto; ele diz a frase.
const BLOCO_11 = (() => {
  const K0 = LIMITES[10], K1 = LIMITES[11];
  // ---------------------------------------------------------------- tempos
  const T_HE = pw(98, 'ele');                                 // fim do cartão: "he spoke in a loud voice"
  const T_PAI = pw(99, 'pai'), T_EXP = pw(100, 'expirou'), T_LAST = pw(100, 'expirou');
  const T_RASGA = pw(101, 'rasgou'), T_FUNDO = pw(101, 'baixo'), T_VEU2 = T_RASGA - 0.35;
  const T_PEDRAS = pw(102, 'as'), T_RACHA = pw(102, 'partiram');
  const T_SANTO = pw(104, 'santo');
  const T_ONCE = pw(105, 'uma'), T_AND = pw(105, 'e');
  const T_PAST = pw(106, 'daqui'), T_POINT = pw(106, 'dentro'), T_DONT = pw(106, 'passa');
  const T_RASGA2 = pw(107, 'rasgou'), T_FUNDO2 = pw(107, 'baixo');
  const T_THROUGH = pw(109, 'meio');
  const T_SAW = pw(110, 'viu'), T_DIED = pw(110, 'morreu'), T_TRULY = pw(112, 'realmente');
  const PASSO_HB = 0.32;

  // ---------------------------------------------------------------- peças deste bloco
  const atras = (op = 1) => brilho(960, 300, 440, 0.34 * op, 'jzGlowW');
  // vento: riscos claros cruzando o céu (só no alto)
  const vento = (t, k) => (k > 0.02 ? riscos(t, { y0: -200, y1: 560, n: 12, sp: 2400, c: '#E8EEF8', op: 0.32 * k, seed: 11 }) : '');
  // tremor contínuo do terremoto (amplitude a)
  const sacode = (t, a) => [a * (Math.sin(t * 47) * 0.7 + Math.sin(t * 83) * 0.4), a * (Math.cos(t * 41) * 0.6 + Math.sin(t * 71) * 0.4)];
  // a rocha que racha (Mateus 27:51): pedra grande, base em (0, 0); k = a fenda descendo (0 a 1); sep = as metades
  // se afastando (0 a 1)
  const PEDRA = 'M -176 0 Q -196 -64 -156 -124 Q -112 -196 -20 -206 Q 84 -214 146 -152 Q 198 -100 182 -30 Q 178 0 156 0 Z';
  const FENDA = [[12, -210], [-8, -166], [16, -126], [-6, -86], [14, -44], [-4, 6]];
  function rocha(k, sep, t) {
    const fd = FENDA.map(([x, y]) => `${x} ${y}`).join(' L '), id = 'sf11r' + (UID++);
    const corpo = `<path d="${PEDRA}" fill="#9A8C7A" ${stk(6)}/><path d="${PEDRA}" fill="url(#jzShBody)"/><path d="M -120 -150 Q -70 -190 -10 -192" fill="none" stroke="#C9BBA6" stroke-width="10" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M -120 -60 q 30 -12 52 4 M 90 -110 q 26 6 40 28 M 60 -40 q 22 -8 40 4" fill="none" stroke="#6E6252" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`;
    let s = `<ellipse cx="0" cy="4" rx="200" ry="22" fill="#000" opacity="0.25"/>`;
    if (sep > 0.01) s += `<path d="M ${FENDA.map(([x, y]) => `${x - 18} ${y}`).join(' L ')} L ${FENDA.slice().reverse().map(([x, y]) => `${x + 18} ${y}`).join(' L ')} Z" fill="#1E1612"/>`;
    const lado = (sd) => `<clipPath id="${id}${sd}"><path d="M ${sd * 400} -400 L 12 -400 L ${fd} L -4 60 L ${sd * 400} 60 Z"/></clipPath>` +
      `<g transform="translate(${f1(sd * 16 * sep)} ${f1(sd < 0 ? 3 * sep : 0)}) rotate(${f1(sd * 5 * sep)} -4 0)"><g clip-path="url(#${id}${sd})">${corpo}</g>` +
      (sep > 0.01 ? `<path d="M ${fd}" fill="none" ${stk(6)}/>` : '') + `</g>`;
    s += lado(-1) + lado(1);
    if (k > 0.01 && sep < 0.02) s += `<path d="M ${fd}" fill="none" stroke="#1E1612" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${r3(k)} 1"/>`;
    // poeira saindo da fenda quando ela abre
    if (sep > 0.01) for (let i = 0; i < 6; i++) { const a = prog(sep, 0, 1); s += puff(-4 + (i - 2.5) * 30 * a, -30 - i * 30 - a * 60, 24 + a * 40, 0.75 * (1 - a), t, i, '#BFB2A0'); }
    return s;
  }
  // a luz do Lugar Santíssimo vazando por baixo do véu fechado (op 0 a 1)
  function vaza(op) {
    if (op <= 0.01) return '';
    return `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 40}" rx="820" ry="190" fill="url(#jzGlow)" opacity="${r3(0.85 * op)}"/>` +
      `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 6}" rx="640" ry="44" fill="url(#jzGlowW)" opacity="${r3(op)}"/>` +
      `<rect x="${VEU.x0}" y="${VEU.y1 - 6}" width="${VEU.x1 - VEU.x0}" height="12" fill="#FFF6DC" opacity="${r3(op)}"/>`;
  }
  // a bacia coberta com um pano (Hebreus 9:7: "nunca sem sangue"; nada vermelho na tela). Centro na borda, em (0, 0).
  function baciaCoberta() {
    return `<path d="M -95 0 Q -90 62 0 72 Q 90 62 95 0 Z" fill="url(#jzBronze)" ${stk(6)}/><path d="M -70 20 Q -40 50 10 54" fill="none" stroke="#F8E2AE" stroke-width="7" stroke-linecap="round" opacity="0.6"/>` +
      `<ellipse cx="0" cy="0" rx="100" ry="15" fill="#C8964E" ${stk(5)}/>` +
      `<path d="M -106 6 Q -102 -38 -52 -50 Q 0 -64 52 -50 Q 102 -38 106 6 Q 96 26 80 16 Q 60 32 40 18 Q 20 34 0 20 Q -20 34 -40 18 Q -60 32 -80 16 Q -96 26 -106 6 Z" fill="#F4EEE0" ${stk(5.5)}/>` +
      `<path d="M -60 -38 Q -54 -6 -62 14 M 0 -52 Q 6 -14 0 14 M 58 -40 Q 52 -8 60 12" fill="none" stroke="#CFC6B4" stroke-width="5" stroke-linecap="round"/>`;
  }
  // o sumo sacerdote com a bacia coberta nas duas mãos (camadas na ordem certa: corpo, bacia, braços)
  function sumo(t, o) {
    const L = fig({ s: 0.95, c: SUMO, t, ...o, armL: { to: [-98, -206], hand: 'mitt' }, armR: { to: [98, -206], hand: 'mitt' } });
    const s = o.s || 0.95, lean = o.lean || 0, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk), bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13);
    const bacia = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean + (wk == null ? 0 : sw * 4.5))}) scale(${r3(s)})"><g transform="translate(0 ${f1(bob - 214)}) scale(0.86)">${baciaCoberta()}</g></g>`;
    return L.sombra + L.tras + L.pes + L.corpo + L.ombros + L.cabeca + bacia + L.bracoL + L.bracoR;
  }
  // gente diante do véu, vista de costas (silhuetas); luz = o contorno claro (0 a 1); passo = 0 a 1 (o do meio avança)
  const GENTE = [{ x: 500, y: 1100, s: 1.86 }, { x: 800, y: 1076, s: 1.7 }, { x: 1110, y: 1092, s: 1.8 }, { x: 1420, y: 1104, s: 1.9 }];
  function genteDeCostas(t, luz, passo = 0) {
    let s = '';
    GENTE.forEach((g, i) => {
      const av = i === 1 ? passo : 0, y = g.y - 46 * av, sc = g.s * (1 - 0.05 * av), bob = i === 1 ? -Math.abs(Math.sin(passo * PI * 2)) * 10 * (passo < 1 ? 1 : 0) : 0;
      const c = i % 2 ? MULHER_J(i) : POVO(i), cor = mix('#C9B48E', '#FFF1CF', luz);
      s += OP(0.7 + 0.3 * luz, figP(g.x - 4, y - 4, sc, c, t, { sil: cor, bob }) + figP(g.x + 4, y - 4, sc, c, t, { sil: cor, bob }));
      s += figP(g.x, y, sc, c, t, { sil: '#150E10', bob });
    });
    return s;
  }
  // o caminho de luz no chão, do véu aberto até a câmera (Hebreus 10:20)
  function caminhoLuz(op) {
    if (op <= 0.01) return '';
    const id = 'sf11c' + (UID++);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1CF" stop-opacity="0.95"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></linearGradient>` +
      `<path d="M ${VEU.cx - 150} ${VEU.y1} L ${VEU.cx + 150} ${VEU.y1} L ${VEU.cx + 700} 1500 L ${VEU.cx - 700} 1500 Z" fill="url(#${id})" opacity="${r3(op)}"/>` +
      `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 20}" rx="520" ry="90" fill="url(#jzGlowW)" opacity="${r3(0.8 * op)}"/>`;
  }

  // ---------------------------------------------------------------- 98. "he spoke in a loud voice": o vento sobe
  function scVento(t) {
    const p = E.inOut(prog(t, T_HE, at(99) + 0.2)), v = lerp(0.2, 0.9, p);
    const g = golgota(t, { d: 0.66, vento: v, jesus: { cabeca: lerp(0.45, 0.12, p) } });
    return out(PL_DEFS + olhar(g.ceu + vento(t, v) + atras(0.6) + g.chao + g.cruzes, 960, lerp(560, 380, p), lerp(0.98, 1.4, p)), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 99. "Father, into Your hands I commit My Spirit."
  function scBrado(t) {
    const g = golgota(t, { d: 0.64, vento: 1, ladroes: false, jesus: { cabeca: 0.04, boca: bocaDe(t, 99) } });
    const z = lerp(1.9, 2.35, EZ.snap(prog(t, T_PAI - 0.06, T_PAI + 0.25))) + 0.08 * E.inOut(prog(t, T_PAI + 0.25, at(100)));
    const [a, b] = tremor(t, T_PAI, 12, 0.5), fala = bocaDe(t, 99) * 2.5;
    return out(PL_DEFS + olhar(g.ceu + vento(t, 1) + atras(1.2) + g.chao + g.jesus, 960, lerp(330, 300, prog(t, at(99), at(100))), z, a + Math.sin(t * 61) * fala, b + Math.cos(t * 53) * fala), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 100. "...he breathed his last." A cabeça cai
  function scExpira(t) {
    const cai = E.inOut(prog(t, T_EXP - 0.1, T_LAST + 0.7)), v = lerp(0.8, 0, E.inOut(prog(t, at(100), T_EXP + 0.2)));
    const g = golgota(t, { d: 0.66, vento: v, jesus: { cabeca: lerp(0.08, 1, cai), respira: 1 - cai } });
    const p = E.inOut(prog(t, at(100), at(101)));
    return out(PL_DEFS + olhar(g.ceu + vento(t, v) + atras(1 - 0.6 * cai) + g.chao + g.cruzes, 960, lerp(380, 430, p), lerp(1.62, 1.3, p)), { vig: 1.4 + 0.2 * cai });
  }

  // ---------------------------------------------------------------- 101. o véu do templo, inteiro, e o rasgo
  function scVeu(t) {
    const p = E.inOut(prog(t, at(101), T_VEU2)), tr = 0.25 * prog(t, T_VEU2 - 0.6, T_VEU2);
    const [a, b] = sacode(t, 3 * tr);
    return out(olhar(veu(t, { treme: tr }).tudo, 960, lerp(480, 440, p), lerp(0.94, 1.08, p), a, b), { vig: 1.35 });
  }
  function scRasgo(t) {
    const r = E.inOut(prog(t, T_RASGA, T_FUNDO)), ab = E.out(prog(t, T_FUNDO - 0.3, at(102) + 0.3)) * 0.75;
    const tr = 0.6 + 0.4 * prog(t, T_FUNDO - 0.4, T_FUNDO);
    const yr = VEU.y0 + r * (VEU.y1 - VEU.y0), volta = EZ.snap(prog(t, T_FUNDO, T_FUNDO + 0.55));
    const cy = lerp(clamp(yr - 40, 150, 760), 450, volta), z = lerp(1.95, 1.0, volta);
    const [a, b] = sacode(t, 4 + 6 * prog(t, T_FUNDO - 0.4, at(102)));
    return out(olhar(veu(t, { rasgo: r, abre: ab, treme: tr }).tudo, 960, cy, z, a, b), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 102. a terra tremeu; as rochas se partiram
  function scTerra(t) {
    const g = golgota(t, { d: 0.6, vento: 0.3, jesus: { cabeca: 1, respira: 0 } });
    const [a, b] = sacode(t, 16);
    let po = '';
    [[330, 900], [960, 905], [1590, 900], [-200, 960], [2100, 960], [640, 990], [1300, 990]].forEach(([x, y], i) => { const u = ((t * 0.9 + i * 0.37) % 1); po += puff(x + (i % 2 ? 1 : -1) * u * 60, y - u * 90, 34 + u * 70, 0.7 * (1 - u), t, i, '#9A8E7E'); });
    const p = E.inOut(prog(t, at(102), T_PEDRAS));
    return out(PL_DEFS + olhar(g.ceu + g.chao + g.cruzes + escurece(po, 0.3), 960, lerp(500, 470, p), lerp(0.98, 1.1, p), a, b), { vig: 1.4 });
  }
  function scRocha(t) {
    const g = golgota(t, { d: 0.6, jesus: { cabeca: 1, respira: 0 } });
    const k = prog(t, T_RACHA - 0.22, T_RACHA), sep = EZ.snap(prog(t, T_RACHA, T_RACHA + 0.4));
    const [a, b] = sacode(t, 7 * (1 - 0.6 * prog(t, T_RACHA + 0.4, at(103))));
    const [c, d] = tremor(t, T_RACHA, 18, 0.4);
    const s = g.ceu + g.chao + g.cruzes + escurece(G(1250, 1050, 1.15, rocha(k, sep, t)), 0.3);
    const z = lerp(1.9, 2.05, prog(t, T_PEDRAS, T_RACHA)) + 0.18 * EZ.snap(prog(t, T_RACHA, T_RACHA + 0.25));
    return out(PL_DEFS + olhar(s, 1250, lerp(880, 900, prog(t, T_PEDRAS, at(103))), z, a + c, b + d), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- 103 a 105. a explicação: o véu, o Lugar Santíssimo
  function scDetalhe(t) {
    const p = E.inOut(prog(t, at(103), at(104)));
    return out(olhar(veu(t, {}).tudo + vaza(0.25), lerp(930, 960, p), lerp(520, 470, p), lerp(0.88, 1.04, p)), { vig: 1.35 });
  }
  function scSantissimo(t) {
    const p = E.inOut(prog(t, at(104), at(105))), luz = 0.3 + 0.7 * E.inOut(prog(t, T_SANTO - 0.2, T_SANTO + 0.6));
    return out(olhar(veu(t, {}).tudo + vaza(luz), lerp(740, 960, p), lerp(880, 860, p), lerp(1.45, 1.58, p)), { vig: 1.4 });
  }
  // o sumo sacerdote anda sozinho até o véu (Hebreus 9:7) e para diante dele
  const SX = (t) => lerp(470, 880, E.inOut(prog(t, at(105) + 0.1, T_ONCE + 0.1)));
  function scSumo(t) {
    const anda = t < T_ONCE + 0.05, x = SX(t), olhaCima = E.inOut(prog(t, T_ONCE, T_ONCE + 0.5));
    let s = veu(t, {}).tudo + vaza(0.75);
    s += brilho(960, 1000, 700, 0.2, 'jzGlowW');
    s += sumo(t, { x, y: 1000, walk: anda ? (t - at(105)) * 7.5 : null, bob: anda ? 0 : Math.sin(t * 1.6) * 2,
      face: { look: [lerp(0.7, 0.25, olhaCima), lerp(-0.1, -0.75, olhaCima)], lid: 0.2, blink: piscar(t, 1.3), curve: -0.1, brow: [[-0.05, 0.15], [-0.05, 0.15]] } });
    const p = E.inOut(prog(t, at(105), T_AND));
    return out(olhar(s, lerp(640, 920, p), lerp(650, 620, p), lerp(1.22, 1.34, p)), { vig: 1.35 });
  }
  function scBacia(t) {
    const x = SX(t);
    let s = veu(t, {}).tudo + vaza(0.75) + brilho(x, 760, 520, 0.22, 'jzGlowW');
    s += sumo(t, { x, y: 1000, bob: Math.sin(t * 1.6) * 2, face: { look: [0.2, 0.6], lid: 0.45, blink: piscar(t, 0.3), curve: -0.15, brow: [[-0.05, 0.1], [-0.05, 0.1]] } });
    const p = E.inOut(prog(t, T_AND, at(106)));
    return out(olhar(s, x + 10, lerp(730, 760, p), lerp(2.0, 2.25, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 106 e 107. "past this point, you don't go"; o rasgo
  function scDiante(t) {
    const passo = E.inOut(prog(t, T_PAST - 0.05, T_POINT + 0.1));
    const z = lerp(0.86, 0.9, prog(t, at(106), T_DONT)) + 0.07 * E.inOut(prog(t, T_DONT - 0.1, at(107)));
    return out(olhar(veu(t, {}).tudo + vaza(0.55) + genteDeCostas(t, 0.15, passo), 960, lerp(530, 500, prog(t, at(106), at(107))), z), { vig: 1.4 });
  }
  function scRasgoGente(t) {
    const r = E.inOut(prog(t, T_RASGA2, T_FUNDO2)), ab = E.out(prog(t, T_FUNDO2 - 0.2, at(108))) * 0.9, luz = E.out(prog(t, T_RASGA2 + 0.2, T_FUNDO2 + 0.4));
    const [a, b] = tremor(t, T_FUNDO2, 10, 0.4);
    const s = veu(t, { rasgo: r, abre: ab, treme: 0.3 * (1 - prog(t, T_FUNDO2, at(108))) }).tudo + caminhoLuz(0.7 * luz) + genteDeCostas(t, luz, 1);
    const z = 0.97 + 0.04 * prog(t, at(107), T_RASGA2) - 0.06 * EZ.snap(prog(t, T_FUNDO2, T_FUNDO2 + 0.3));
    return out(olhar(s, 960, lerp(500, 480, prog(t, at(107), at(108))), z, a, b), { vig: 1.4 - 0.3 * luz });
  }

  // ---------------------------------------------------------------- 109. o caminho aberto (Hebreus 10:20)
  function scCaminho(t) {
    const p = E.inOut(prog(t, T_THROUGH, at(110)));
    const s = veu(t, { rasgo: 1, abre: 1, luz: 1 }).tudo + caminhoLuz(0.9);
    return out(olhar(s, 960, lerp(880, 820, p), lerp(1.05, 1.2, p)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 110 a 112. o centurião (Marcos 15:39)
  const CP = { x: 1230, y: 1130, s: 1.0 };
  function centuriao(t, f) {
    return fig({ ...CP, c: CENTURIAO, t, bob: Math.sin(t * 1.3) * 2, tilt: f.tilt || -4, hx: -4, cloakWind: 0.15,
      face: { blink: f.wide > 0.4 ? 0 : piscar(t, 0.9), ...f }, armL: { to: [-104, -132], hand: 'fist' }, armR: { to: [108, -128], hand: 'mitt' } }).tudo;
  }
  function golCent(t, d, blur) {
    const g = golgota(t, { d, vento: 0.1, jesus: { cabeca: 1, respira: 0 } });
    const fundo = g.ceu + atras(0.7) + g.chao + g.cruzes;
    return blur ? `<g filter="url(#jzBlur3)">${fundo}</g>` : fundo;
  }
  const rostoCent = (t, espanto, fala = 0) => ({ look: [-0.55, -0.85], wide: 0.15 + 0.4 * espanto, open: fala, curve: -0.25, mw: 24,
    brow: [[-0.25 - 0.4 * espanto, 0.3 + 0.4 * espanto], [-0.25 - 0.4 * espanto, 0.3 + 0.4 * espanto]] });
  function scCenturiao(t) {
    const p = E.inOut(prog(t, at(110), T_SAW));
    const s = golCent(t, 0.5, false) + escurece(centuriao(t, rostoCent(t, 0)), 0.25);
    return out(PL_DEFS + olhar(s, lerp(1030, 1090, p), lerp(610, 580, p), lerp(0.98, 1.12, p)), { vig: 1.35 });
  }
  function scOlha(t) {
    const esp = E.out(prog(t, T_DIED - 0.1, T_DIED + 0.4));
    const s = golCent(t, 0.48, true) + escurece(centuriao(t, rostoCent(t, esp)), 0.22);
    const p = E.inOut(prog(t, T_SAW, at(111)));
    return out(PL_DEFS + olhar(s, lerp(1200, 1215, p), lerp(770, 750, p), lerp(2.35, 2.55, p)), { vig: 1.45 });
  }
  function scOficial(t) {
    const s = golCent(t, 0.45, true) + escurece(centuriao(t, rostoCent(t, 0.6)), 0.2);
    const p = E.inOut(prog(t, at(111), at(112)));
    return out(PL_DEFS + olhar(s, lerp(1215, 1200, p), lerp(930, 760, p), lerp(2.2, 1.95, p)), { vig: 1.4 });
  }
  function scVerdade(t) {
    const s = golCent(t, 0.42, true) + escurece(centuriao(t, { ...rostoCent(t, 0.7, bocaDe(t, 112)), tilt: -7 }), 0.18);
    const z = lerp(1.95, 2.45, EZ.snap(prog(t, T_TRULY - 0.08, T_TRULY + 0.25))) + 0.06 * prog(t, T_TRULY, K1);
    const [a, b] = tremor(t, T_TRULY, 6, 0.3);
    return out(PL_DEFS + olhar(s, 1205, lerp(760, 745, prog(t, at(112), K1)), z, a, b), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_HE, f: (t) => capitulo(t, K0, 7, 'Pai, nas tuas mãos | entrego o meu espírito', { aspas: true }), ref: null, cut: true },
    { a: T_HE, b: at(99), f: scVento, ref: 'Lucas 23:46', cut: true },
    { a: at(99), b: at(100), f: scBrado, ref: null, cut: true },
    { a: at(100), b: at(101), f: scExpira, ref: null, cut: true },
    { a: at(101), b: T_VEU2, f: scVeu, ref: 'Mateus 27:51', cut: true },
    { a: T_VEU2, b: at(102), f: scRasgo, ref: null, cut: true },
    { a: at(102), b: T_PEDRAS, f: scTerra, ref: null, cut: true },
    { a: T_PEDRAS, b: at(103), f: scRocha, ref: null, cut: true },
    { a: at(103), b: at(104), f: scDetalhe, ref: null, cut: true },
    { a: at(104), b: at(105), f: scSantissimo, ref: 'Hebreus 9:3' },
    { a: at(105), b: T_AND, f: scSumo, ref: 'Hebreus 9:7', cut: true },
    { a: T_AND, b: at(106), f: scBacia, ref: null, cut: true },
    { a: at(106), b: at(107), f: scDiante, ref: null, cut: true },
    { a: at(107), b: at(108), f: scRasgoGente, ref: null },
    { a: at(108), b: T_THROUGH, f: (t) => cartaoVersiculo(t, at(108), 'um novo e vivo caminho | que ele nos abriu | por meio do véu, | isto é, do seu corpo.', 'HEBREUS 10:20 · NVI', { passo: PASSO_HB }), ref: null, cut: true },
    { a: T_THROUGH, b: at(110), f: scCaminho, ref: 'Hebreus 10:20', cut: true },
    { a: at(110), b: T_SAW, f: scCenturiao, ref: 'Marcos 15:39', cut: true },
    { a: T_SAW, b: at(111), f: scOlha, ref: null, cut: true },
    { a: at(111), b: at(112), f: scOficial, ref: null, cut: true },
    { a: at(112), b: K1, f: scVerdade, ref: null, cut: true },
  ];
  const som = [
    [K0 + 0.3, 'tambor', 0.5],
    [T_HE, 'rajada', 0.45, at(100) + 0.8 - T_HE], [T_PAI, 'golpe', 0.3],
    [T_RASGA, 'rasgo', 0.85, T_FUNDO - T_RASGA + 0.35], [T_FUNDO - 0.2, 'terremoto', 0.75, at(103) - T_FUNDO + 0.1],
    [T_RACHA, 'pedras', 0.6], [T_RACHA + 0.02, 'baque', 0.45],
    [at(105) + 0.15, 'passos_b', 0.26], [T_AND + 0.1, 'pano', 0.2],
    [T_PAST, 'passos_b', 0.2],
    [T_RASGA2, 'rasgo', 0.75, T_FUNDO2 - T_RASGA2 + 0.3], [T_FUNDO2 + 0.05, 'ceu_abre', 0.35],
    [at(108) + 0.35, 'tambor', 0.42], ...[5, 9, 13].map((k) => [at(108) + 0.35 + k * PASSO_HB, 'baque', 0.16]),
    [T_THROUGH, 'brisa', 0.25, at(110) - T_THROUGH],
    [at(110), 'vento_a', 0.14, at(112) - at(110)], [T_TRULY, 'coracao', 0.4],
  ];
  return { cenas, som };
})();
