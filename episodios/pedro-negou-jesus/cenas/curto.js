// ====================================================================== curtos: as aberturas próprias
// Frases 158 a 161, depois do fim do longo (partes/11 e 12; pausas.json põe a parte 11 a ~13 s do fim da fala do longo,
// depois do DURATION, então o longo não muda). Aprovadas pelo Giovanni em 2026-12-09:
//   curto 1: "Jesus contou a um homem como ele ia morrer. O mesmo homem que tinha jurado morrer por ele."
//   curto 2: "Jesus mandou quem quisesse segui-lo negar uma pessoa. Pedro negou a pessoa errada."
// Sem desenho novo: cada abertura passa trechos de cenas do próprio longo (a origem de cada trecho em ORIGEM), para o
// curto mostrar só o que o vídeo mostra. O som do curto (som_curtos.py) usa o fundo do longo nos mesmos trechos.
const CURTO_ORIGEM = [
  // [frase, início do trecho no longo, referência]
  [158, 461.8, 'João 21:15-19'],   // na praia, Jesus e Pedro junto ao fogo
  [159, 145.0, 'Mateus 26:35'],    // a caminho do monte das Oliveiras: "Mesmo que seja preciso que eu morra contigo"
  [160, 84.6, 'Mateus 16:24'],     // Jesus aos discípulos: "negue-se a si mesmo"
  [161, 16.6, 'Mateus 26:74'],     // no pátio, junto à fogueira: "Não conheço esse homem"
];
function curtoCenas(base) {
  const em = (t) => base.find((c) => t >= c.a && t < c.b) || base[base.length - 1];
  return CURTO_ORIGEM.map(([i, t0, ref], k) => {
    const a = SEGS[i][0] - 0.2, b = k + 1 < CURTO_ORIGEM.length && CURTO_ORIGEM[k + 1][0] === i + 1 ? SEGS[i + 1][0] - 0.2 : SEGS[i][1] + 0.8;
    return { a, b, ref, dark: true, cut: true, origem: t0, f: (t) => { const u = t0 + (t - a); return em(u).f(u); } };
  });
}
