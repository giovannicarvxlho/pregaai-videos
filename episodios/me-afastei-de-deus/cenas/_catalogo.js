// Catálogo das peças comuns (só para revisar: node episodios/me-afastei-de-deus/ver.cjs _catalogo)
const BLOCO__catalogo = (() => {
  const elenco = (t) => {
    let s = ceu('dia', t) + rect(-500, 760, 2920, 800, '#D9BE90');
    const L = [PAI, FILHO, FILHO_TRAPO, FILHO_FESTA, IRMAO, JESUS, PASTOR, MULHER, HOJE];
    L.forEach((c, i) => { s += fig({ x: 110 + i * 212, y: 900, s: 0.7, c, t, face: { blink: piscar(t, i) } }).tudo; });
    return out(s);
  };
  const grupos = (t) => {
    let s = ceu('tarde', t) + rect(-500, 760, 2920, 800, '#D9BE90');
    [RELIGIOSO(0), RELIGIOSO(1), RELIGIOSO(2), PECADOR(0), PECADOR(1), PECADOR(2), PECADOR(3), SERVO(0), SERVO(1)].forEach((c, i) => { s += fig({ x: 110 + i * 212, y: 900, s: 0.62, c, t }).tudo; });
    return out(s);
  };
  const objetos = (t) => out(rect(-500, -400, 2920, 1900, '#E9DCCB') + porco(300, 700, 1.2, t) + porco(600, 700, 1, t, -1) + moeda(900, 600, 2, 0.6) + candeia(1200, 700, 1.2, t, 1) + vassoura(1500, 450, -20, 1.2) + anel(300, 900, 3, 1) + sandalias(600, 950, 2, 1) + sheep(900, 950, 1.2, t) + celular(1600, 800, 1));
  const cap = (t) => capitulo(t, 3, 3, 'Quero me corrigir | antes de voltar');
  const L = [elenco, grupos, objetos, cap];
  return { cenas: L.map((f, i) => ({ a: i, b: i + 1, f, ref: null })), som: [] };
})();
