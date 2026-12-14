// Catálogo das peças comuns (só para revisar: node episodios/jezabel-historia/ver.cjs _catalogo)
const BLOCO__catalogo = (() => {
  const elenco = (t) => {
    let s = ceu('dia', t) + rect(-500, 760, 2920, 800, '#D9BE90');
    const L = [[JEZ, 'Jezabel'], [ACABE, 'Acabe'], [ELIAS, 'Elias'], [JEU, 'Jeú'], [JORAO, 'Jorão'], [NABOTE, 'Nabote'], [OBADIAS, 'Obadias'], [ETBAAL, 'Etbaal']];
    L.forEach(([c], i) => { s += fig({ x: 130 + i * 236, y: 900, s: 0.78, c, t, face: { blink: piscar(t, i), open: bocaDe(t, 5) } }).tudo; });
    return out(s);
  };
  const elenco2 = (t) => {
    let s = ceu('tarde', t) + rect(-500, 760, 2920, 800, '#D9BE90');
    const L = [JOVEM, MENSAGEIRO, ANJO, SERVO(0), PROFETA(0), BAALITA(0), ANCIAO(0), VADIO(0), VADIO(1), SOLDADO(0), POVO(0), ACABE_SOLDADO];
    L.forEach((c, i) => { s += fig({ x: 100 + i * 158, y: 900, s: 0.56, c, t }).tudo; });
    return out(s);
  };
  const salao = (t) => out(salaoW(t) + fig({ x: 960, y: 900, s: 0.95, c: JEZ, t }).tudo);
  const salaoN = (t) => out(salaoW(t, { noite: true }) + fig({ x: 960, y: 900, s: 0.95, c: JORAO, t }).tudo);
  const quarto = (t) => { const q = quartoW(t, { bandeja: 0 }); return out(q.fundo + figGira({ x: 0, y: 0, s: 0.8, c: ACABE, t, face: { look: [1, 0], curve: -0.6 } }, -90, 960, 640).tudo + q.frente); };
  const vinha = (t) => out(vinhaW(t) + fig({ x: 1100, y: 880, s: 0.9, c: NABOTE, t }).tudo);
  const vinhaT = (t) => out(vinhaW(t, { hora: 'tarde', seca: 0.8 }) + fig({ x: 1100, y: 880, s: 0.9, c: JEU, t }).tudo);
  const vinhaN = (t) => out(vinhaW(t, { hora: 'noite' }));
  const campo = (t) => out(campoMuro(t, { portao: 300 }) + multidao(t, { x0: 700, x1: 1700, y0: 860, y1: 1000, fileiras: 2, n: 6, s0: 0.6, s1: 0.85, c: SERVO }));
  const fora = (t) => out(palacioFora(t, fig({ x: JANW.x, y: JANW.base + 360, s: 0.9, c: JEZ, t }).tudo, {}) + parapeitoW());
  const longe = (t) => out(ceu('tarde', t) + hills(820, 60, 0.003, 3, '#C8B48C') + jezreel(960, 820, 1.4, t, { janela: 1 }));
  const objetos = (t) => out(`<rect x="-500" y="-400" width="2920" height="1900" fill="#5A3E2C"/>` + pergaminho(300, 500, 1, { selo: true }) + anelSelo(700, 500, 2) + seloCera(1000, 500, 1.2) + seloCera(1300, 500, 1.2, { n: 4 }) + jarroSvg(1600, 600, 1.4) + paoSvg(300, 900, 1.5) + tacaSvg(700, 950, 1.5) + bolsaMoedas(1000, 950, 1.5, t, 1));
  const baal = (t) => out(ceu('tarde', t) + rect(-500, 700, 2920, 800, '#C8A27A') + multidao(t, { x0: -100, x1: 2000, y0: 720, y1: 960, fileiras: 4, n: 14, s0: 0.35, s1: 0.8, c: BAALITA, bracos: 0.8, pula: 20, silFileiras: 1, sil: '#7A3A2A' }));
  const sel = (t) => selo(t, 13.0, 2);
  const mem = (t) => memoria(vinhaW(t) + fig({ x: 900, y: 880, s: 1, c: ELIAS, t, face: { open: 0.5 } }).tudo, t, 14.0);
  const L = [elenco, elenco2, salao, salaoN, quarto, vinha, vinhaT, vinhaN, campo, fora, longe, objetos, baal, sel, mem];
  return { cenas: L.map((f, i) => ({ a: i, b: i + 1, f, ref: null })), som: [] };
})();
