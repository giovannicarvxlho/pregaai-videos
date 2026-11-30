// ====================================================================== curto 1: frases 100 a 102 (só no curto)
// Depois do fim do longo (DURATION), a ponte para o vídeo completo e o app, aprovadas pelo Giovanni em 2026-11-29.
// O longo não chega aqui (o build.sh e o som.py param no DURATION); o curto pega estas cenas pelo corte.json.
// As cenas cabem na janela vertical do layout foco (x de 656 a 1264 da cena 16:9) e respeitam as zonas do app
// (coluna da direita e faixa de baixo do vertical).
const PRELOAD = ['episodios/jezabel-historia/miniatura-arte.jpg', 'assets/google-play-badge.png'];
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
    s += `<rect x="${x0 + w - 74}" y="${f1(y0 + h - 40)}" width="64" height="30" rx="6" fill="#000" opacity="0.85"/><text x="${x0 + w - 42}" y="${f1(y0 + h - 18)}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="20" fill="#FFFFFF">7:53</text>`;
    s += `<text x="${x0 + 2}" y="${f1(y0 + h + 42)}" font-family="Geist" font-weight="800" font-size="28" fill="#FFFFFF">O pecado que DESTRUIU</text><text x="${x0 + 2}" y="${f1(y0 + h + 76)}" font-family="Geist" font-weight="800" font-size="28" fill="#FFFFFF">Jezabel</text>`;
    s += `</g>`;
    const tag = pop(lt, 0.25, 0.4);
    s += `<g transform="translate(${x0 + 4} ${f1(y0 - 34)}) scale(${r3(tag)})"><rect x="0" y="-34" width="318" height="46" rx="10" fill="#FFE600" stroke="#120E0C" stroke-width="5"/><text x="159" y="-1" text-anchor="middle" font-family="'Gasoek One'" font-size="26" fill="#120E0C">VÍDEO COMPLETO</text></g>`;
    return { svg: s, html: '' };
  }
  // 102 "E, se você quer estudar a Bíblia com um plano feito sob medida pra você, o PregaAI monta o seu.": o app, com a
  // legenda (o cartão final, que vem depois, não tem legenda). O selo da Google Play entra inteiro, sem mudar cor nem
  // proporção, com respiro de 1/4 da altura; a linha das marcas da Google fica no cartão final.
  function scApp(t) {
    const lt = t - (a102 - 0.12), ic = pop(lt, 0.15, 0.45), nm = E.out(prog(lt, 0.45, 0.85)), sb = E.out(prog(lt, 0.7, 1.1)), bd = pop(lt, 1.0, 0.45), ip = E.out(prog(lt, 1.4, 1.8));
    let s = `<defs><radialGradient id="jzCurtoApp" cx="50%" cy="48%" r="60%"><stop offset="0" stop-color="#1E3F8F"/><stop offset="1" stop-color="#0B1020"/></radialGradient></defs><rect x="-200" y="-200" width="2320" height="1480" fill="url(#jzCurtoApp)"/>`;
    // de cima para baixo, entre o alto da tela e a legenda, que desde 30/11 fica embaixo (y > ~690 da cena)
    s += `<g transform="translate(960 328) scale(${r3(ic)})"><rect x="-62" y="-62" width="124" height="124" rx="29" fill="#2383E2" stroke="#FFFFFF" stroke-width="5"/><g transform="translate(-46 -23) scale(0.23)">${fishGlyph('#FFFFFF', '#2383E2')}</g></g>`;
    s += `<text x="960" y="${f1(442 + (1 - nm) * 14)}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="50" fill="#FFFFFF" opacity="${r3(nm)}">PregaAI</text>`;
    s += `<text x="960" y="480" text-anchor="middle" font-family="Geist" font-weight="600" font-size="23" fill="#BFD8FF" opacity="${r3(sb)}">Plano de leitura bíblica com IA</text>`;
    s += `<g transform="translate(960 537) scale(${r3(bd)})"><image href="${PRELOAD[1]}" x="-101" y="-30" width="202" height="60" preserveAspectRatio="xMidYMid meet"/></g>`;
    s += `<text x="960" y="606" text-anchor="middle" font-family="Geist" font-weight="600" font-size="23" fill="#FFFFFF" opacity="${r3(ip)}">No iPhone: <tspan font-weight="800" fill="#7FB8FF">app.pregaai.com</tspan></text>`;
    return { svg: s, html: '' };
  }
  return {
    cenas: [
      { a: a100 - 0.3, b: a101 - 0.12, f: scSobrou, ref: null, dark: ab.dark, cut: true },
      { a: a101 - 0.12, b: a102 - 0.12, f: scCompleto, ref: null, dark: true, cut: true },
      { a: a102 - 0.12, b: CURTO_FIM + 0.2, f: scApp, ref: null, dark: true, cut: true, semCta: true },
    ],
    // depois da fala, o cartão final padrão (o app e as referências), até o fim do vídeo
    fim: { a: CURTO_FIM + 0.2, b: CURTO_FIM + 9, f: (t) => endCard(t, CURTO_FIM + 0.2, ['1 Reis 21', '2 Reis 9']), ref: null, end: true, cut: true },
  };
})();
