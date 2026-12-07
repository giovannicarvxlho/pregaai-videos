// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 10), aprovado pelo Giovanni em 2026-12-07 ("ficou TOP").
// Fica fora de um IIFE de propósito: T_PERF, T_MEIO, T_SETE e T_FIM são lidos pelo tempos_som.cjs (a música do som.py).
// quadro 0; entra com um soco de escala, dá um pulso quando a voz diz "mãos" e sai subindo.
function ganchoTxt(t, txt) {
  const sai = prog(t, fim(0) + 0.05, fim(0) + 0.35), op = 1 - sai;
  if (op <= 0) return '';
  const [l1, l2] = txt.split('|');
  const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, pw(0, 'mãos') - 0.05, pw(0, 'mãos') + 0.3)));
  const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt_) =>
    `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt_}</text>`;
  return `<defs><linearGradient id="plOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
    `<linearGradient id="plTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
    `<rect width="${W}" height="430" fill="url(#plTopo)" opacity="${r3(op)}"/>` +
    `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
    `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 86, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#plOuro)', l2)}</g></g>`;
}

// ====================================================================== 1. O GANCHO: a sacada do palácio
// Terceira pessoa, de dentro do palácio do governador: Pilatos lava as mãos numa sacada e, lá longe, depois da cidade,
// o monte da crucificação (montagem: Mateus 27:24, Lucas 23:44-45 e João 19:34). Poucos elementos: o arco, a
// balaustrada, Pilatos e a bacia; fora, o céu, a cidade e o monte.
const T_MEIO = () => pw(2, 'meiodia'), T_BRILHAR = () => pw(2, 'brilhar'), T_PERF = () => pw(3, 'perfurou');
// a passagem da cruz para a bacia: sem preto, a câmera mergulha na cruz e o corte cai no movimento (Giovanni, 2026-12-07:
// o preto depois da lança quebrava o ritmo; o único corte forte é o do fim do gancho)
const T_CORTE = () => fim(3) + 0.15;
// tempos do gesto de "Estou inocente": sai da água, mostra, acentua em "inocente", volta a lavar
const T_MOSTRA = () => pw(1, 'estou') - 0.55, T_VOLTA = () => fim(1) + 0.2;
function scPalacio(t) {
  const tM = T_MEIO(), tb = T_BRILHAR(), T = T_PERF(), tE = pw(1, 'estou'), tI = pw(1, 'inocente'), tF = fim(1);
  const d = E.inOut(prog(t, tM, tb + 0.5));
  const zIn = E.inOut(prog(t, seg(3) - 0.15, T - 0.1));        // o voo até a cruz termina antes do golpe
  const vento = E.inOut(prog(t, tM + 0.2, tb)) * (0.75 + 0.25 * Math.sin(t * 2.1));
  const far = fora(t, d, zIn);
  let mid = '', near = '';
  if (zIn < 0.97) {
    // Pilatos: lava as mãos; em "Estou inocente", ergue as mãos molhadas na frente do peito e mostra; volta a lavar;
    // quando escurece, para com as mãos no ar e olha o céu
    const para = E.inOut(prog(t, tM + 0.15, tM + 1.0)), ag = 1 - para;
    const bL = lavaL(t, ag), bR = lavaR(t, ag), t0 = T_MOSTRA(), t1 = T_VOLTA();
    let maoL = kf2(t, [[t0, bL], [t0 + 0.14, [bL[0], bL[1] + 9]], [t0 + 0.52, MAO.mostraL, EZ.over], [tI - 0.06, MAO.mostraL], [tI + 0.14, MAO.acentoL, EZ.over], [t1, MAO.mostraL], [t1 + 0.5, bL]]);
    let maoR = kf2(t, [[t0 + 0.04, bR], [t0 + 0.18, [bR[0], bR[1] + 9]], [t0 + 0.56, MAO.mostraR, EZ.over], [tI - 0.06, MAO.mostraR], [tI + 0.14, MAO.acentoR, EZ.over], [t1 + 0.05, MAO.mostraR], [t1 + 0.55, bR]]);
    const tre = para * Math.sin(t * 23) * 1.3;
    maoL = [lerp(maoL[0], MAO.arL[0], para) + tre, lerp(maoL[1], MAO.arL[1], para)]; maoR = [lerp(maoR[0], MAO.arR[0], para) - tre, lerp(maoR[1], MAO.arR[1], para)];
    const mostra = kf(t, [[t0, 0], [t0 + 0.5, 1], [t1, 1], [t1 + 0.5, 0]]);
    const look = kf2(t, [[t0 - 0.1, [0.3, 0.9]], [t0 + 0.35, [-0.2, 0.05]], [t1, [-0.2, 0.05]], [t1 + 0.5, [0.3, 0.9]], [tM + 0.2, [0.3, 0.9]], [tM + 0.55, [0.7, 0.1]], [tM + 1.0, [0.95, -0.7]]]);
    const susto = para;
    const ba = -0.5 - 0.15 * mostra - 0.1 * susto, bu = 0.3 + 0.4 * mostra + 0.5 * susto, voz = falar(t, tE, tF);
    const face = { look, lid: 0.3 * (1 - mostra) * (1 - susto), wide: 0.42 * susto, mouth: voz > 0.2 ? 'o' : null, blink: susto > 0.5 ? 0 : piscar(t, 0.4),
      open: Math.max(voz * 0.7, 0.14 * susto), curve: -0.4, mw: lerp(27, 21, Math.max(mostra, susto)), brow: [[ba, bu], [ba, bu]] };
    const nega = mostra * Math.sin((t - tE) * 8.5) * 2.2 * (1 - prog(t, tF - 0.4, tF));     // a cabeça nega de leve enquanto fala
    mid = sacada() + pilatosBacia(t, PP, { maoL, maoR, face, agito: ag * (1 - mostra), pingam: Math.max(mostra * ag, para * (1 - prog(t, tM + 1.0, tM + 2.4))),
      tilt: 4 - 7 * mostra * (1 - susto) - 9 * susto + nega, hx: 4 * (1 - mostra) + nega * 0.8, lean: 1.5 * (1 - mostra) - 2.2 * mostra - 2 * susto, bob: Math.sin(t * 2.2) * 2 + Math.sin(t * 8.2) * 1.5 * ag * (1 - mostra) }) +
      OP(0.5 * (1 - d), ciscos(t, 260, 100, 1400, 700, 16, 5));
    near = arcoPalacio(t, vento);
  }
  // câmera: pousa na sacada; aproxima em "Estou inocente"; quando o sol apaga, vai para o monte; depois voa até a cruz
  // do meio e chega antes do golpe. O arco, a sacada e a paisagem andam em velocidades diferentes (paralaxe).
  const [mx, my] = gw(1010, 400);
  const pouso = 1 - E.out(prog(t, 0, 1.2));
  const perto = E.inOut(prog(t, tE - 0.95, tE - 0.1)) * (1 - E.inOut(prog(t, tF + 0.15, tM + 0.4)));
  const p2 = E.inOut(prog(t, tM - 0.2, seg(3) - 0.15));
  let cx = lerp(960 - 235 * perto, 1000, p2), cy = lerp(540 + 44 * perto, 506, p2), z = lerp(1 + 0.07 * pouso + 0.36 * perto + 0.02 * prog(t, 0, tM), 1.2, p2);
  const soco = t < T + 0.02 ? 0 : 0.5 * EZ.snap(prog(t, T + 0.02, T + 0.14)) * (1 - 0.55 * E.inOut(prog(t, T + 0.14, T + 0.7)));
  cx = lerp(cx, mx, zIn); cy = lerp(cy, my, zIn); z = (lerp(z, 5.2, zIn) + soco + 0.4 * prog(t, T + 0.14, fim(3) + 0.4)) * (1 + 1.5 * E.in(prog(t, T_CORTE() - 0.34, T_CORTE())));
  const [sx, sy] = tremor(t, T + 0.1, 24, 0.5);
  const kF = lerp(0.9, 1, zIn), ver = (inner, k, kz) => olhar(inner, 960 + (cx - 960) * k, 540 + (cy - 540) * k, 1 + (z - 1) * kz, sx, sy);
  let svg = PL_DEFS + ver(far, kF, kF);
  if (zIn < 0.97) svg += ver(mid, 1, 1) + ver(near, 1.28, 1.2);
  // a escuridão chega até a sacada (Lucas 23:44: "trevas sobre toda a terra"), primeiro do lado do sol
  if (d > 0.004) {
    const k = lerp(0.5, 0.16, zIn), id = 'plTrv' + (UID++);
    svg += `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0A0C18" stop-opacity="${r3(k * E.inOut(prog(d, 0.3, 1)))}"/><stop offset="1" stop-color="#0A0C18" stop-opacity="${r3(k * E.inOut(prog(d, 0, 0.7)))}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  }
  // o golpe: clarão, riscos de impacto saindo do lado e, no fim da frase, a íris fecha na cruz
  const lw = gw(LADO[0], LADO[1]), px = 960 + (lw[0] - cx) * z + sx, py = 540 + (lw[1] - cy) * z + sy;
  const flash = prog(t, T + 0.08, T + 0.12) * (1 - prog(t, T + 0.12, T + 0.5));
  if (flash > 0) svg += `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(flash * 0.45)}"/>`;
  const ri = prog(t, T + 0.09, T + 0.36);
  if (ri > 0 && ri < 1) {
    const R = rng(11); let g = '';
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI + R() * 0.3, r1 = 70 + 240 * ri + R() * 60, r2 = r1 + (160 + R() * 260) * (1 - ri * 0.5), wd = 0.012 + R() * 0.012;
      g += `<path d="M ${f1(px + Math.cos(a - wd) * r1)} ${f1(py + Math.sin(a - wd) * r1)} L ${f1(px + Math.cos(a) * r2)} ${f1(py + Math.sin(a) * r2)} L ${f1(px + Math.cos(a + wd) * r1)} ${f1(py + Math.sin(a + wd) * r1)} Z"/>`; }
    svg += `<g fill="#F2F5FF" opacity="${r3((1 - ri) * 0.85)}">${g}</g>`;
  }
  const r = out(svg, { vig: 0.9 + 0.5 * d });
  return { svg: r.svg + ganchoTxt(t, 'POR QUE QUEM MANDOU CRUCIFICAR|LAVOU AS MÃOS?'), html: '' };
}

const T_ROLO = (i) => (i === 0 ? pw(4, 'mateus') - 0.15 : seg(5) + 0.05 + i * 0.13);
const T_GOTAS = () => [seg(4) + 0.5, pw(4, 'água', 0.05)];
function scEvangelhos(t) {
  const tMat = pw(4, 'mateus'), junta = E.inOut(prog(t, seg(9) + 0.1, seg(9) + 1.1));
  let s = fundoMesa(t, 1);
  // 1º a bacia sozinha; some quando o rolo de Mateus chega
  const solo = (1 - prog(t, tMat - 0.25, tMat + 0.1));  // a bacia já está lá no corte
  if (solo > 0.01) { const z = 1 + 0.1 * E.inOut(prog(t, seg(4) - 0.2, tMat)); s += OP(solo, G(960, 560, z, brilho(0, 60, 620, 0.5 + 0.25 * pp(t, pw(4, 'água'), 0.3)) + baciaGrande(t, { cai: T_GOTAS() }))); }
  const vez = [[tMat - 0.1, seg(5) - 0.1], [seg(6), seg(7) - 0.2], null, [seg(7), seg(8) - 0.2], [seg(8), seg(9) - 0.1]];
  const ativo = (a) => (a ? E.inOut(prog(t, a[0] - 0.05, a[0] + 0.3)) * (1 - E.inOut(prog(t, a[1], a[1] + 0.3))) : 0);
  const hlAll = [Math.max(ativo(vez[0]), ativo(vez[1])), 0, ativo(vez[3]), ativo(vez[4])];
  const algum = Math.max(...hlAll) * (1 - junta);
  ROLOS.forEach((b, i) => {
    const tk = T_ROLO(i), k = pp(t, tk, 0.3), abre = t < tk ? 0 : EZ.over(prog(t, tk + 0.08, tk + 0.6)), hl = hlAll[i] * (1 - junta);
    let dentro = '', cheio = 0;
    if (i === 0) { const a = pp(t, tMat + 0.05), b2 = pp(t, pw(6, 'recado', -0.05)); cheio = a; dentro = G(-10 - 50 * b2, 60 - 10 * b2, 1, miniBacia(a * (1 - 0.18 * b2))) + G(84, 150, 1, miniRecado(b2 * 0.95)); }
    if (i === 2) { const a = pp(t, pw(7, 'herodes', -0.1)); cheio = a; if (a > 0.01) dentro = G(0, 20, a, busto(HERODES, 0.62, { crown: true, t, face: { look: [-0.5, 0], smirk: 0.6, lid: 0.3, brow: [[0.4, 0.2], [-0.2, 0.6]] } })); }
    if (i === 3) {
      const a = pp(t, pw(8, 'conversa', -0.1)); cheio = a;
      if (a > 0.01) dentro = G(0, 190, a, fig({ x: -78, y: 0, s: 0.34, c: PILATOS, t, noShadow: true, face: { look: [0.9, 0], brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.3 }, armR: { to: [150, -230], hand: 'open' } }).tudo +
        fig({ x: 80, y: 0, s: 0.34, c: JESUS, t, noShadow: true, flip: true, face: { look: [0.8, 0], curve: 0 } }).tudo);
    }
    // "juntando os quatro": os rolos vêm para o meio e se empilham em leque
    const x = lerp(b.x, 960 + (i - 1.5) * 70, junta), rot = lerp(0, (i - 1.5) * 7, junta), dy = lerp(0, Math.abs(i - 1.5) * 16, junta);
    s += rolo(x, ROLO.y, k, b.nome, dentro, { hl, dim: algum * (1 - hlAll[i]), cheio, rot, dy, abre });
  });
  if (junta > 0.3) s += brilho(960, ROLO.y, 700, 0.5 * E.inOut(prog(t, seg(9) + 0.8, seg(9) + 1.6)));
  const chega = 1 - EZ.snap(prog(t, T_CORTE(), T_CORTE() + 0.55));
  const z = 1.0 + 0.04 * prog(t, seg(4), seg(9)) + 0.08 * junta + 0.42 * chega;
  const fade = prog(t, sub(9, 2)[0] - 0.45, sub(9, 2)[0] - 0.22);
  const r = out(olhar(s, 960, 540, z) + (chega > 0.6 ? `<rect width="${W}" height="${H}" fill="#FFE2A8" opacity="${r3((chega - 0.6) * 0.5)}"/>` : '') + (fade > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(fade)}"/>` : ''), { vig: 1.3 });
  return r;
}

const T_SETE = () => sub(9, 2)[0];
const T_MARCA = (n) => lerp(pw(9, 'tentou') + 0.1, pw(9, 'sete') + 0.35, (n - 1) / 6);
function scSete(t) {
  const t0 = T_SETE(), tT = pw(9, 'tentou'), t1 = T_MARCA(1), t7 = T_MARCA(7);
  let s = `<g filter="url(#jzBlur3)">${salaJulgamento(t)}</g>`;
  // olhos de um lado para o outro, sem saída; quando as marcas acendem, ele acompanha uma por uma, da esquerda para a direita
  const conta = prog(t, tT, fim(9)), sobe = E.inOut(prog(t, tT - 0.1, t1 + 0.1));
  const lx = lerp(Math.sin((t - t0) * 2.6) * 0.8, lerp(-0.85, 0.85, E.sine(prog(t, t1, t7 + 0.1))), sobe), look = [lx, lerp(0.1, -0.85, sobe)];
  const P = { x: 960, y: 1300, s: 1.9 };
  const aperta = Math.sin(t * 7) * 6, bate = [1, 2, 3, 4, 5, 6, 7].reduce((a, n) => a + (t >= T_MARCA(n) ? Math.max(0, 1 - (t - T_MARCA(n)) / 0.22) : 0), 0);
  const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 2.4) * 3 + bate * 5, tilt: lx * 3.5,
    face: { look, wide: 0.45 + 0.3 * conta, blink: sobe > 0.5 ? 0 : piscar(t, 0.7), sweat: true, curve: -0.6, mw: 24, open: 0.1 * conta, brow: [[-0.75, 0.55 + 0.2 * conta], [-0.75, 0.55 + 0.2 * conta]] },
    armL: { to: [-30 + aperta, -236], hand: 'fist', front: true }, armR: { to: [30 - aperta, -240], hand: 'fist', front: true } });
  s += brilho(P.x, 540, 760, 0.3) + L.tudo;
  // as sete marcas, em arco por cima da cabeça: cada uma bate (entra grande e assenta) e solta um anel
  for (let n = 1; n <= 7; n++) {
    const a = (n - 4) / 3, x = 960 + a * 660, y = 130 + a * a * 170, tn = T_MARCA(n);
    if (t >= tn) s += marca(x, y, n, lerp(1.9, 1, EZ.snap(prog(t, tn, tn + 0.16))) * (n === 7 ? 1.12 : 1), prog(t, tn + 0.08, tn + 0.5));
  }
  const z = lerp(1.0, 1.09, E.inOut(prog(t, t0 - 0.2, fim(9) + 0.4))) + 0.014 * bate;
  const [sx, sy] = tremor(t, t7 + 0.1, 12, 0.4);
  const abre = 1 - prog(t, t0 - 0.22, t0 + 0.05);
  const r = out(olhar(s, 960, 520, z, sx, sy) + (abre > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(abre)}"/>` : ''), { vig: 1.2 });
  return r;
}

// ====================================================================== 4. "por que aquela água não lavou nada"
// De volta à sacada, já no escuro e mais de perto: Pilatos olha as mãos molhadas; atrás dele, lá longe, as cruzes.
const T_FIM = () => fim(10) + 0.14;
function scAgua(t) {
  const tA = pw(10, 'água'), tN = pw(10, 'não'), tZ = T_FIM();
  let fundo = fora(t, 1, 0) + sacada() + `<rect x="-1300" y="-1100" width="4520" height="3100" fill="#0A0C18" opacity="0.4"/>`;
  let s = olhar(fundo, 1080, 560, 1.5);
  // ele tira as mãos da água e olha para elas; em "não lavou nada", as mãos tremem e ele ergue o olhar
  const P = { x: 580, y: 1130, s: 1.6 };
  const sobe = E.inOut(prog(t, seg(10) + 0.1, seg(10) + 0.9)), treme = prog(t, tN, tN + 0.3) * (1 - prog(t, tZ + 0.3, tZ + 1.2)) * Math.sin(t * 38) * 4;
  const maoL = kf2(t, [[seg(10) + 0.1, lavaL(t, 0)], [seg(10) + 0.9, [-46, -244], EZ.over], [tZ, [-46, -244]], [tZ + 0.9, [-40, -226]]]);
  const maoR = kf2(t, [[seg(10) + 0.16, lavaR(t, 0)], [seg(10) + 0.96, [58, -242], EZ.over], [tZ, [58, -242]], [tZ + 0.9, [54, -224]]]);
  const olha = E.inOut(prog(t, tN + 0.5, tN + 1.1));
  const face = { look: [lerp(0.2, 0.1, olha), lerp(0.95, -0.1, olha)], wide: 0.35 + 0.35 * prog(t, tN, tN + 0.4), blink: piscar(t, 0.2), curve: -0.6, mw: 24, brow: [[-0.8, 0.6], [-0.8, 0.6]] };
  s += `<g>${pilatosBacia(t, P, { maoL: [maoL[0] + treme, maoL[1]], maoR: [maoR[0] - treme, maoR[1]], face, agito: 0.25 * (1 - sobe), pingam: sobe * (1 - 0.6 * prog(t, tZ, tZ + 1)), tilt: lerp(7, 0, olha), bob: Math.sin(t * 2) * 2.5 })}</g>`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#0A0C18" opacity="${r3(0.36 + 0.2 * E.inOut(prog(t, tZ, tZ + 1.2)))}"/>`;
  // a luz fria que vem do monte pega no contorno dele
  s += brilho(1330, 380, 620, 0.22, 'jzGlowW');
  const k = E.inOut(prog(t, seg(10) - 0.2, tZ + 1.6)), soco = t < tZ ? 0 : 0.07 * EZ.snap(prog(t, tZ, tZ + 0.12));
  const fadeIn = 1 - prog(t, seg(10) - 0.2, seg(10) + 0.2), fadeOut = E.inOut(prog(t, tZ + 1.1, tZ + 2.0));
  const [sx, sy] = tremor(t, tZ, 9, 0.4);
  const r = out(PL_DEFS + cam(s, 1050, 520, lerp(1.0, 1.14, k) + soco, sx, sy) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(Math.max(fadeIn, fadeOut))}"/>`, { vig: 1.5 + 0.8 * prog(t, tZ, tZ + 0.4) });
  return r;
}


// ====================================================================== efeitos sonoros: o instante vem da animação
// [t, nome, volume (0 a 1), duração (só ambiente)]. Nomes da biblioteca assets/sons/ ou feitos no som.py (lavar, gota,
// rajada, lanca, golpe, fecha, junta, fim).
// É uma função porque os tempos de palavra só existem depois de a página montar a legenda; o tempos_som.cjs a chama.
const SOM_1 = () => {
  const T = T_PERF(), tM = T_MEIO(), t0 = T_MOSTRA(), t1 = T_VOLTA(), tMat = pw(4, 'mateus'), s = [];
  // 1. a sacada
  s.push([0, 'sino_grave', 0.42]);                                        // o 1º quadro já tem peso
  s.push([0, 'brisa', 0.44, tM + 0.7]);                                   // dia: brisa e pássaros, que se calam quando o sol apaga
  s.push([0.05, 'lavar', 0.48, t0 - 0.05], [t1 + 0.4, 'lavar', 0.5, tM + 0.5 - (t1 + 0.4)]);
  s.push([t0 + 0.16, 'sai_agua', 0.5], [t0 + 0.7, 'gota', 0.42], [t0 + 1.25, 'gota', 0.34], [t0 + 1.9, 'gota', 0.28], [t1 + 0.42, 'entra_agua', 0.42]);
  s.push([tM + 0.2, 'rajada', 0.62, seg(3) + 0.5 - (tM + 0.2)], [tM + 1.2, 'gota', 0.34], [tM + 2.1, 'gota', 0.26]);
  s.push([seg(3) - 0.15, 'voo', 0.5, T - 0.1 - (seg(3) - 0.15)], [T + 0.02, 'lanca', 0.8], [T + 0.1, 'golpe', 1], [T_CORTE() - 0.42, 'whoosh2', 0.5]);
  // 2. a mesa: a gota na bacia, os rolos desenrolando, a pena a cada pedaço que um evangelho guardou
  T_GOTAS().forEach((tg, i) => s.push([tg, 'gota', i ? 0.6 : 0.72]));
  [0, 1, 2, 3].forEach((i) => s.push([T_ROLO(i) + 0.08, 'pergaminho', i ? 0.4 : 0.55]));
  s.push([tMat + 0.05, 'pena', 0.36], [pw(6, 'recado', -0.05), 'pena', 0.4], [pw(7, 'herodes', -0.1), 'pena', 0.4], [pw(8, 'conversa', -0.1), 'pena', 0.4]);
  s.push([seg(9) + 0.1, 'junta', 0.5]);
  // 3. as sete tentativas: o coração, cada marca batendo, a sétima com o tambor
  s.push([T_SETE() - 0.2, 'whoosh2', 0.36], [T_SETE() + 0.1, 'coracao', 0.5], [T_SETE() + 1.25, 'coracao', 0.5]);
  for (let n = 1; n <= 7; n++) s.push([T_MARCA(n), 'marca', 0.46 + 0.05 * n]);
  s.push([T_MARCA(7) + 0.02, 'tambor', 0.62]);
  // 4. a sacada no escuro: vento, as gotas das mãos e a batida depois de "nada"
  s.push([seg(10) - 0.2, 'vento_a', 0.4, LIMITES[1] - seg(10) + 0.2], [seg(10) + 0.3, 'sai_agua', 0.4], [seg(10) + 1.2, 'gota', 0.36], [seg(10) + 2.0, 'gota', 0.3], [pw(10, 'água', -0.3), 'gota', 0.3]);
  s.push([T_FIM(), 'fim', 1]);
  return s;
};

const BLOCO_1 = { som: SOM_1(), cenas: [
  { a: 0, b: T_CORTE(), f: scPalacio, ref: [[seg(1), 'Mateus 27:24'], [seg(2), 'Lucas 23:44-45'], [seg(3), 'João 19:34']], dark: true },
  { a: T_CORTE(), b: sub(9, 2)[0] - 0.22, f: scEvangelhos, ref: null, cut: true, dark: true },
  { a: sub(9, 2)[0] - 0.22, b: seg(10) - 0.2, f: scSete, ref: null, dark: true },
  { a: seg(10) - 0.2, b: LIMITES[1], f: scAgua, ref: null, dark: true },
] };
