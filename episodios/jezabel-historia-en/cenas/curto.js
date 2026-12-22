// ====================================================================== curto 1: frases 100 a 102 (só no curto)
// Depois do fim do longo (DURATION), a ponte para o vídeo completo e o app, aprovadas pelo Giovanni em 2026-11-29.
// O longo não chega aqui (o build.sh e o som.py param no DURATION); o curto pega estas cenas pelo corte.json.
// As cenas cabem na janela vertical do layout foco (x de 656 a 1264 da cena 16:9) e respeitam as zonas do app
// (coluna da direita e faixa de baixo do vertical).
const PRELOAD = ['episodios/jezabel-historia/miniatura-arte.jpg', 'assets/app-store-badge-en.svg', 'assets/google-play-badge-en.png'];
const BLOCO_CURTO = (() => {
  if (typeof CURTO_FIM === 'undefined') return { cenas: [], fim: null };
  const a100 = SEGS[100][0], a101 = SEGS[101][0], a102 = SEGS[102][0];
  // 100 "E por que só sobrou isso?": a cena da abertura (os homens diante do que sobrou), no mesmo ponto dela
  const ab = BLOCO_1.cenas.find((c) => c.a <= 3.0 && c.b > 3.0);
  const scSobrou = (t) => ab.f(3.0 + (t - a100) * 0.7);
  // 101 "Tá no vídeo completo, aqui no canal.": o vídeo completo como aparece no YouTube (a arte da miniatura)
  function scCompleto(t) {
    const lt = t - (a101 - 0.12), entra = E.out(prog(lt, 0, 0.45)), x0 = 690, w = 440, h = w * 9 / 16, y0 = 320 + (1 - entra) * 60;  // acima da legenda, que desde 30/11 fica embaixo (y > ~690 da cena)
    let s = `<rect x="-200" y="-200" width="2320" height="1480" fill="#0B1020"/>`;
    s += `<image href="${PRELOAD[0]}" x="-200" y="-100" width="2320" height="1305" preserveAspectRatio="xMidYMid slice" opacity="0.38" style="filter: blur(14px)"/>`;
    s += `<rect x="-200" y="-200" width="2320" height="1480" fill="#0B1020" opacity="0.35"/>`;
    s += `<g opacity="${r3(entra)}">`;
    s += `<rect x="${x0 - 6}" y="${f1(y0 - 6)}" width="${w + 12}" height="${f1(h + 12)}" rx="18" fill="#FFFFFF"/>`;
    s += `<clipPath id="jzCurtoT"><rect x="${x0}" y="${f1(y0)}" width="${w}" height="${f1(h)}" rx="13"/></clipPath>`;
    s += `<image href="${PRELOAD[0]}" x="${x0}" y="${f1(y0)}" width="${w}" height="${f1(h)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#jzCurtoT)"/>`;
    const px = x0 + w / 2, py = y0 + h / 2, pul = 1 + 0.06 * Math.sin(lt * 6);
    s += `<g transform="translate(${f1(px)} ${f1(py)}) scale(${r3(pul)})"><circle r="44" fill="#000" opacity="0.62"/><path d="M -14 -24 L 26 0 L -14 24 Z" fill="#FFFFFF"/></g>`;
    s += `<rect x="${x0 + w - 74}" y="${f1(y0 + h - 40)}" width="64" height="30" rx="6" fill="#000" opacity="0.85"/><text x="${x0 + w - 42}" y="${f1(y0 + h - 18)}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="20" fill="#FFFFFF">8:02</text>`;
    s += `<text x="${x0 + 2}" y="${f1(y0 + h + 42)}" font-family="Geist" font-weight="800" font-size="28" fill="#FFFFFF">WHY NO ONE COULD</text><text x="${x0 + 2}" y="${f1(y0 + h + 76)}" font-family="Geist" font-weight="800" font-size="28" fill="#FFFFFF">BURY JEZEBEL</text>`;
    s += `</g>`;
    const tag = pop(lt, 0.25, 0.4);
    s += `<g transform="translate(${x0 + 4} ${f1(y0 - 34)}) scale(${r3(tag)})"><rect x="0" y="-34" width="318" height="46" rx="10" fill="#FFE600" stroke="#120E0C" stroke-width="5"/><text x="159" y="-1" text-anchor="middle" font-family="'Gasoek One'" font-size="26" fill="#120E0C">FULL VIDEO</text></g>`;
    return { svg: s, html: '' };
  }
  // 102 "E, se você quer estudar a Bíblia com um plano feito sob medida pra você, o Prega aí monta o seu.": a tela
  // final (cartaoPlano, no fim deste arquivo) já durante a chamada falada, com a legenda; depois da fala, a mesma tela
  // parada até o fim do vídeo (pedido do Giovanni em 2026-11-30).
  const a102c = a102 - 0.12;
  const scApp = (t) => cartaoPlano(t, a102c);
  return {
    cenas: [
      { a: a100 - 0.3, b: a101 - 0.12, f: scSobrou, ref: null, dark: ab.dark, cut: true },
      { a: a101 - 0.12, b: a102 - 0.12, f: scCompleto, ref: null, dark: true, cut: true },
      { a: a102 - 0.12, b: CURTO_FIM + 0.2, f: scApp, ref: null, dark: true, cut: true, semCta: true, end: true, plano: true },
    ],
    // depois da fala, o cartão final padrão (o app e as referências), até o fim do vídeo
    fim: { a: CURTO_FIM + 0.2, b: CURTO_FIM + 9, f: (t) => cartaoPlano(t, a102c), ref: null, end: true, cut: true },
  };
})();

// Tela final dos curtos (pedido do Giovanni em 2026-11-30): o logo do PregaAI uma vez só, "Faça seu plano sob
// medida", o selo oficial da Google Play inteiro (respiro de 1/4 da altura) e o endereço do iPhone; sem as
// referências e sem o cartão com o ícone, que repetia o logo. Tudo acima da legenda (y < ~1230 do vertical).
// janela: true desenha na janela da cena 16:9 que o layout foco mostra (x 656 a 1264, escala 0,5625), para a cena
// poder ter legenda; sem janela, é o cartão final (end: true), já em 1080 × 1920. titulo troca "Faça seu plano sob medida"
// (o curto 2 no TikTok usa o do plano de Elias, pedido do Giovanni em 2026-12-01).
function cartaoPlano(t, t0, o = {}) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), ip = E.out(prog(lt, 1.6, 2.0)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // cartão de 2027 (o mesmo do sete-frases-na-cruz-en-antigo), em pé: carimbo com o ano e os selos em inglês, App Store primeiro
  const st = clamp(prog(lt, 0.35, 0.6)), sc = lerp(1.8, 1, E.out(st)), tinta = '#C62A2A';
  const carimbo = `<svg viewBox="0 0 520 230" style="width:560px;height:248px;opacity:${f1(st * 0.92 * 100) / 100};transform:rotate(-6deg) scale(${f1(sc * 100) / 100})">
    <defs><filter id="tinta27"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.7 1.3"/><feComposite in="SourceGraphic" operator="in"/></filter></defs>
    <g filter="url(#tinta27)" fill="none" stroke="${tinta}"><rect x="10" y="10" width="500" height="210" rx="22" stroke-width="10"/><rect x="28" y="28" width="464" height="174" rx="12" stroke-width="4"/>
      <text x="260" y="168" text-anchor="middle" font-family="Gasoek One" font-size="150" fill="${tinta}" stroke="none" letter-spacing="6">2027</text></g></svg>`;
  const corpo = `<div class="end" style="top:220px">
    ${carimbo}
    <div class="logo" style="margin-top:50px">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:44px;text-align:center;font-size:66px">${o.titulo || 'Start 2027 with a Bible plan<br>made just for you'}</div>
    <div style="display:flex;gap:34px;margin-top:54px;justify-content:center;align-items:center;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
      <img src="assets/app-store-badge-en.svg" style="height:126px;width:auto"><img src="assets/google-play-badge-en.png" style="height:189px;width:auto;margin:-31px">
    </div>
    <div class="end-web" style="${up(ip)};margin-top:40px">Search <b>PregaAI</b></div>
  </div>
  <div class="legal" style="opacity:${lg}">Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.</div>`;
  if (!o.janela) return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html: corpo };
  return {
    svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="${C.paper}"/>`,
    html: `<div style="position:absolute;left:656.25px;top:0;width:1080px;height:1920px;transform:scale(0.5625);transform-origin:0 0">${corpo}</div>`,
  };
}
