// Planos 9: a chamada do app, o cartão final e a lista de efeitos.
// A chamada já gravada (episodios/_epoca/cta-voz) entra no som.py em T_CTA (tempo da narração), tocada a 1,25x como
// a narração. Até "Baixe", o celular com o plano do app (o de stories-2027-constancia); em "Baixe", o cartão abre
// em círculo por cima: logo, "Faça seu plano sob medida", os dois selos oficiais e as linhas de marca.
const T_CTA = AUDIO_END + 0.64;
const CTA_BAIXE = 5.12;                    // "Baixe" no tempos.json da chamada
const T_BAIXE = T_CTA + CTA_BAIXE - 0.12;
function scCelular(t) {
  const T0 = AUDIO_END + 0.2, abre = E.out(prog(t, T_CTA + 2.0, T_CTA + 2.6)), caps = prog(t, T_CTA + 2.4, T_CTA + 3.8) * 3;
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#EAF3FD"/><circle cx="540" cy="800" r="760" fill="url(#jzGlowW)" opacity="0.9"/>`;
  const rot = lerp(-7, -1.5, EZ.over(prog(t, T0, T0 + 0.5))) + Math.sin(t * 1.3) * 0.5;
  s += celularGrande(540, 780, 1.12, telaPlano(t, T0, { abre, caps }), { rot });
  const z = kfe(t, [[T0, 1.4], [T0 + 0.35, 0.98], [T_BAIXE, 1.08]], EZ.snap);
  return out(cam(s, 540, 780, z), { vig: 0.4 });
}
function cartaoPlano(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.15, 1.0)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.6, 1.1)), hd = E.out(prog(lt, 0.9, 1.3)), bd = pop(lt, 1.25, 0.45), gp = pop(lt, 1.45, 0.45), lg = E.out(prog(lt, 1.85, 2.25));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div style="opacity:${f1(prog(lt, 0.1, 0.3) * 100) / 100}"><div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px">Faça seu plano sob medida</div>
    <img class="play" src="assets/app-store-badge.svg" style="margin-top:70px;width:auto;height:166px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <img class="play" src="assets/google-play-badge.png" style="margin-top:17px;width:560px;opacity:${f1(clamp(gp) * 100) / 100};transform:scale(${f1(gp * 100) / 100})">
  </div>
  <div class="legal" style="opacity:${lg}">Apple, o logotipo da Apple e App Store são marcas da Apple Inc.,<br>registradas nos EUA e em outros países.<br>Google Play e o logotipo do Google Play são marcas da Google LLC.</div></div>`;
  const abre = E.out(prog(lt, 0, 0.42));
  const svg = abre >= 1 ? `<rect width="${W}" height="${H}" fill="${C.paper}"/>` : scCelular(t0 - 0.01).svg + `<circle cx="540" cy="900" r="${f1(1250 * abre)}" fill="${C.paper}"/>`;
  return { svg, html: corpo };
}
const scApp = (t) => cartaoPlano(t, T_BAIXE);
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png'];

const FIM = [{ a: AUDIO_END + 0.2, b: T_BAIXE, f: scCelular, cut: true, dark: false, semCta: true }, { a: T_BAIXE, b: DURATION + 1, f: scApp, end: true, cut: true }];
// ------------------------------------------------------------------ efeitos: [t (narração), 'nome' de assets/sons, volume 0 a 1, duração se for ambiente]
// O instante vem das próprias cenas; o tempos_som.cjs grava a lista em som.json para o som.py.
const SOM = (() => {
  const w = wtp, d = (a, b) => b - a;
  return [
    // o presépio, a Bíblia, a sala
    [0.0, 'grilos', 0.3, at(1)], [w(0, 'três') + 0.05, 'whoosh2', 0.3], [w(0, 'três') + 0.15, 'toque', 0.35],
    [at(1) + 0.1, 'pergaminho', 0.35], [w(1, 'desse') - 0.05, 'pergaminho', 0.5],
    [at(2), 'grilos', 0.4, d(at(2), at(4))], [w(2, 'nem') - 0.05, 'whoosh2', 0.4], [w(2, 'nem') + 0.1, 'toque', 0.3],
    [w(3, 'estrebaria') - 0.05, 'baque', 0.35],
    [at(4), 'lenha', 0.25, d(at(4), T_PORQUE)], [w(4, 'colocou'), 'pano', 0.35],
    [T_PORQUE, 'cidade_manha', 0.25, d(T_PORQUE, at(5))], [w(4, 'lugar'), 'porta', 0.4],
    [at(5), 'comer', 0.35, d(at(5), at(6))], [w(5, 'animais'), 'ovelha', 0.35],
    [at(6), 'pergaminho', 0.35], [w(6, 'texto'), 'toque', 0.3], [w(6, 'boi') + 0.05, 'whoosh2', 0.3], [w(6, 'burrinho') + 0.05, 'whoosh2', 0.3],
    // os magos longe, os pastores, a viagem
    [at(7), 'grilos', 0.35, d(at(7), at(8))], [at(8) + 0.1, 'passos_terra', 0.35],
    [T_CAMPOS, 'grilos', 0.35, d(T_CAMPOS, at(9))], [T_CAMPOS + 0.1, 'brasas', 0.3, d(T_CAMPOS, at(9))], [T_CAMPOS + 0.4, 'ovelha', 0.3],
    [at(9), 'vento_deserto', 0.3, d(at(9), at(10))], [at(9) + 0.2, 'areia_passos', 0.35],
    [at(10), 'grilos', 0.3, d(at(10), T_VIRAM)], [w(10, 'casa') - 0.1, 'whoosh2', 0.35], [T_VIRAM, 'porta', 0.35], [T_VIRAM + 0.1, 'brasas', 0.2, d(T_VIRAM, at(11))],
    [w(11, 'casa') - 0.05, 'toque', 0.4], [w(12, 'menino') - 0.1, 'whoosh2', 0.4], [w(12, 'menino') + 0.2, 'luz_surge', 0.3],
    // quantos, os presentes, as coroas, o Oriente
    [w(13, 'três') - 0.05, 'whoosh2', 0.3], [w(14, 'ouro') - 0.05, 'moeda_cai', 0.45], [w(14, 'incenso') - 0.05, 'toque', 0.4], [w(14, 'mirra') - 0.05, 'potinho_a', 0.4],
    [at(15), 'vento_deserto', 0.3, d(at(15), at(16))], [at(15) + 0.3, 'caminhada_povo', 0.25, d(at(15), at(16))],
    [w(16, 'reis') - 0.05, 'whoosh2', 0.4], [w(16, 'reis') + 0.5, 'moeda_cai', 0.35],
    [at(17), 'grilos', 0.3, d(at(17), at(18))], [w(17, 'oriente') - 0.1, 'luz_surge', 0.4],
    // Herodes
    [at(18), 'tocha', 0.35, d(at(18), at(19))], [w(18, 'herodes') - 0.05, 'tambor', 0.55],
    [w(19, 'mostra') - 0.2, 'trevas_vento', 0.3, d(w(19, 'mostra') - 0.2, at(20))],
    [at(20), 'grilos', 0.3, d(at(20), T_ONDE)], [at(20) + 0.2, 'passos_terra', 0.4],
    [T_ONDE, 'tocha', 0.3, d(T_ONDE, at(21))], [w(20, 'rei') - 0.1, 'luz_surge', 0.3], [w(20, 'estrela') - 0.2, 'whoosh2', 0.3],
    [at(21), 'tocha', 0.3, d(at(21), at(22))], [w(21, 'perturbado') - 0.05, 'tambor', 0.5],
    [at(22), 'multidao', 0.25, d(at(22), at(23))],
    [at(23), 'tocha', 0.3, d(at(23), at(25))], [w(23, 'sacerdotes') - 0.3, 'passos_pedra', 0.35], [w(23, 'mestres') - 0.3, 'passos_pedra', 0.35],
    [at(24), 'pergaminho', 0.5], [w(26, 'endereço') - 0.05, 'baque', 0.4],
    [at(25), 'tocha', 0.3, d(at(25), at(27))],
    [at(27), 'grilos', 0.35, d(at(27), at(28))], [at(27) + 0.1, 'passos_terra', 0.4],
    [at(28), 'brasas', 0.3, d(at(28), T_QUIS)], [at(28) + 0.2, 'pano', 0.35],
    [T_QUIS, 'tocha', 0.3, d(T_QUIS, at(30))], [w(28, 'estrela') - 0.25, 'whoosh2', 0.3], [w(28, 'estrela') - 0.1, 'luz_surge', 0.35],
    // a estrela, a casa, o sonho
    [at(30), 'grilos', 0.35, d(at(30), at(31))], [at(30), 'passos_terra', 0.4], [w(30, 'parar') - 0.1, 'luz_surge', 0.4],
    [w(31, 'júbilo') - 0.05, 'ceu_abre', 0.4],
    [at(32), 'brasas', 0.25, d(at(32), at(33))], [w(32, 'prostramse') - 0.05, 'pano', 0.4], [w(32, 'abrem') - 0.05, 'moedas', 0.4],
    [at(33), 'grilos', 0.35, d(at(33), at(34))], [w(33, 'sonho') - 0.3, 'ceu_abre', 0.45],
    [at(34), 'passaros', 0.3, d(at(34), at(35))], [at(34), 'passos_terra', 0.35],
    [at(35), 'grilos', 0.3, d(at(35), T_PROCURA)], [w(35, 'anjo') - 0.3, 'ceu_abre', 0.45],
    [T_PROCURA, 'tochas_multidao', 0.3, d(T_PROCURA, at(36))], [T_PROCURA + 0.2, 'passos_b', 0.4],
    [at(36), 'grilos', 0.35, d(at(36), at(37))], [at(36), 'passos_terra', 0.4],
    // a fúria
    [at(37), 'trovao', 0.4], [w(37, 'furioso') + 0.1, 'baque', 0.6], [w(37, 'furioso') + 0.1, 'tambor', 0.5],
    [at(38), 'tocha', 0.35, d(at(38), T_BELEM)], [w(38, 'manda') - 0.05, 'slam', 0.55], [w(38, 'manda') + 0.3, 'passos_b', 0.4],
    [T_BELEM, 'vento_a', 0.35, d(T_BELEM, at(39))],
    [w(39, 'dois') - 0.06, 'baque', 0.5], [w(39, 'dois') + 0.28, 'baque', 0.5], [w(39, 'magos') - 0.3, 'whoosh2', 0.3],
    // o fim
    [at(40), 'lenha', 0.2, d(at(40), at(41))],
    [at(41), 'tocha', 0.3, d(at(41), at(42))], [w(41, 'medo') - 0.1, 'coracao', 0.5],
    [at(42), 'vento_deserto', 0.3, d(at(42), T_GENTE)], [T_GENTE, 'grilos', 0.3, d(T_GENTE, at(43))], [w(42, 'encontrar') - 0.1, 'luz_surge', 0.4],
    [at(43), 'lenha', 0.2, d(at(43), at(44))], [w(43, 'lembra') - 0.2, 'luz_surge', 0.35],
    [at(44), 'vento_deserto', 0.3, d(at(44), at(45))], [at(45), 'brasas', 0.25, d(at(45), AUDIO_END + 0.2)],
    // a chamada e o cartão
    [AUDIO_END + 0.2, 'whoosh2', 0.4], [T_CTA + 2.0, 'notificacao', 0.35], [T_BAIXE, 'whoosh2', 0.45], [T_BAIXE + 1.25, 'toque', 0.4], [T_BAIXE + 1.45, 'toque', 0.3],
  ].filter((c) => c[2] > 0.001);
})();
