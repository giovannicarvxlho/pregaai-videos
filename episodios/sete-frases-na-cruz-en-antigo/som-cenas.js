// Efeitos sonoros da animação antiga ([t, 'nome', volume] ou [t, 'nome', volume, duração]), no instante em que a coisa
// acontece na tela (as mesmas funções de tempo do scenes.js: L, at, seg, fim, wordTime). Carregado só pelo tempos_som.cjs,
// depois do scenes.js. Os efeitos da pausa do app e do fim vêm do estilo novo (som.json do sete-frases-na-cruz-en).
const SOM_ANTIGO = () => {
  const w = (i, p) => wordTime(i, p);
  const s = [
    // 1. abertura: o sol apaga, o véu rasga, os quatro evangelhos e as sete bolinhas
    [0, 'sino_grave', 0.4], [0, 'vento_a', 0.28, at(L(1, 2))], [w(L(1, 0), 'dark') - 0.4, 'sugada', 0.4],
    [w(L(1, 2), 'torn') - 0.1, 'rasgo', 0.85, 2.4], [w(L(1, 2), 'torn') - 0.1, 'terremoto', 0.4, 3.0],
    ...[0, 1, 2, 3].map((i) => [seg(L(1, 5)) + 0.4 + i * 0.12, 'pergaminho', 0.34]),
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [w(L(1, 4), 'seven') - 0.1 + (n - 1) * 0.1, 'marca', 0.26]),
    [seg(L(1, 6)) + 0.1, 'marca', 0.38], [seg(L(1, 7)), 'marca', 0.38], [seg(L(1, 7)) + 0.12, 'marca', 0.38], [seg(L(1, 7)) + 0.24, 'marca', 0.38],
    [seg(L(1, 8)), 'marca', 0.38], [seg(L(1, 8)) + 0.12, 'marca', 0.38], [seg(L(1, 8)) + 0.24, 'marca', 0.38],
    [at(L(1, 12)), 'ceu_abre', 0.35], [at(L(1, 12)), 'sino_grave', 0.3],
    // 2. a cruz romana
    [at(L(2, 0)), 'vento_a', 0.22, at(L(2, 3)) - at(L(2, 0))], [at(L(2, 0)) + 0.4, 'baque', 0.35],
    [w(L(2, 3), 'slaves'), 'toque', 0.3], [w(L(2, 3), 'rebels'), 'toque', 0.3], [w(L(2, 3), 'bandits'), 'toque', 0.3],
    [at(L(2, 5)) + 0.2, 'pergaminho', 0.4], [at(L(2, 5)), 'multidao', 0.14, at(L(2, 6)) - at(L(2, 5))],
    [at(L(2, 6)), 'vento_a', 0.2, at(L(3, 0)) - at(L(2, 6))],
    // 3. Getsêmani, a prisão, Pilatos, a coroa e o caminho
    [at(L(3, 0)), 'grilos', 0.3, at(L(3, 4)) - at(L(3, 0))],
    [at(L(3, 4)), 'tocha', 0.3, at(L(3, 11)) - at(L(3, 4))], [seg(L(3, 5)), 'passos_b', 0.35, 2.4], [seg(L(3, 5)), 'multidao', 0.22, 5.5],
    [w(L(3, 7), 'kissed'), 'coracao', 0.4], [w(L(3, 8), 'sword'), 'espada', 0.6],
    [at(L(3, 11)), 'multidao', 0.2, at(L(3, 15)) - at(L(3, 11))], [seg(L(3, 13)), 'clamor', 0.55, 3.2],
    [seg(L(3, 15)) + 0.2, 'agua', 0.4], [seg(L(3, 15)) + 1.2, 'gota', 0.3],
    [w(L(3, 16), 'flogged'), 'chicote_a', 0.35], [seg(L(3, 17)) + 0.4, 'pano', 0.35],
    [at(L(3, 18)), 'multidao', 0.22, at(L(3, 20)) - at(L(3, 18))], [seg(L(3, 20)) + 0.2, 'escrita', 0.3],
    [at(L(3, 21)), 'passos_terra', 0.3, at(L(3, 24)) - at(L(3, 21))], [at(L(3, 24)), 'multidao', 0.15, at(L(4, 0)) - at(L(3, 24))],
    // 4. a 1ª frase
    [at(L(4, 0)), 'vento_a', 0.2, at(L(5, 0)) - at(L(4, 0))], [seg(L(4, 0)) + 0.5, 'baque', 0.35],
    [seg(L(4, 2)) + 0.2, 'escrita', 0.35], [seg(L(4, 5)), 'marca', 0.45],
    [seg(L(4, 7)) + 0.3, 'tinido_a', 0.28], [seg(L(4, 7)) + 1.0, 'tinido_a', 0.3], [seg(L(4, 7)) + 1.7, 'tinido_a', 0.32],
    [at(L(4, 8)) + 0.2, 'pergaminho', 0.4],
    // 5. a 2ª frase
    [at(L(5, 0)), 'multidao', 0.2, at(L(5, 2)) - at(L(5, 0))], [at(L(5, 2)), 'vento_a', 0.16, at(L(6, 0)) - at(L(5, 2))],
    [seg(L(5, 6)), 'marca', 0.45], [w(L(5, 10), 'today'), 'ceu_abre', 0.3],
    // 7. a 3ª frase
    [at(L(7, 0)), 'brisa', 0.2, at(L(8, 0)) - at(L(7, 0))], [seg(L(7, 3)), 'marca', 0.45],
    // 8. a 4ª frase
    [at(L(8, 0)), 'vento_a', 0.24, at(L(8, 5)) - at(L(8, 0))], [w(L(8, 0), 'darkness') - 0.4, 'sugada', 0.35],
    [at(L(8, 1)) + 0.2, 'sino_grave', 0.3], [seg(L(8, 2)), 'marca', 0.45],
    [at(L(8, 5)) + 0.4, 'pergaminho', 0.4], [at(L(8, 8)), 'multidao', 0.14, at(L(9, 0)) - at(L(8, 8))],
    // 9. a 5ª e a 6ª frases
    [seg(L(9, 0)) + 0.6, 'marca', 0.45], [w(L(9, 3), 'sixth') - 0.1, 'marca', 0.45],
    [at(L(9, 5)) + 0.1, 'marca', 0.32], [at(L(9, 6)), 'ceu_abre', 0.4],
    // 10. a 7ª frase, o véu, as rochas, o templo, o centurião
    [seg(L(10, 0)) + 0.3, 'marca', 0.45], [w(L(10, 2), 'breathed') - 0.2, 'sino_grave', 0.35],
    [w(L(10, 3), 'torn') - 0.1, 'rasgo', 0.85, w(L(10, 3), 'bottom') - w(L(10, 3), 'torn') + 0.6],
    [w(L(10, 4), 'quaked') - 0.2, 'terremoto', 0.75, fim(L(10, 4)) + 0.8 - w(L(10, 4), 'quaked')], [w(L(10, 4), 'rocks'), 'pedras', 0.6],
    [seg(L(10, 7)), 'passos_b', 0.22, w(L(10, 7), 'year') - seg(L(10, 7))],
    [w(L(10, 9), 'torn') - 0.1, 'rasgo', 0.75, 1.6], [w(L(10, 9), 'torn') + 0.4, 'ceu_abre', 0.35],
    [seg(L(10, 11)) + 0.6, 'passos_b', 0.18, 2.0],
    [at(L(10, 12)), 'vento_a', 0.16, at(L(11, 0)) - at(L(10, 12))], [w(L(10, 14), 'son') - 0.3, 'ceu_abre', 0.35],
    // 11. as sete de novo, o caminho aberto, você
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [seg(L(11, n)) - 0.1, 'marca', 0.28 + 0.02 * n]),
    [at(L(11, 9)), 'sino_grave', 0.3], [at(L(11, 10)), 'ceu_abre', 0.45], [at(L(11, 10)) + 0.3, 'passos_b', 0.14, 1.6],
    [at(L(11, 11)) + 0.2, 'passos_b', 0.16, 1.6],
  ];
  return s.filter((c) => !(c[0] >= LIMITES_CTA[0][0] && c[0] < LIMITES_CTA[0][1]) && c[0] < LIMITES_CTA[1][0]);
};
// Trechos em que o vídeo final mostra o estilo novo (juntar.sh): a pausa do app e o fim.
const LIMITES_CTA = [[at(L(6, 0)), at(L(7, 0))], [at(L(11, 13)), 1e9]];
