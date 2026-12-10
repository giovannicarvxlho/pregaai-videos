// ---- versão do Instagram (instagram.json): a fala acaba em "As sete estão no evangelho de João." e corta para o cartão
// final, onde entra a chamada nova do app. Saem as cenas da chamada antiga e da pergunta, para o fim do trecho não trazer
// a transição para elas.
(() => { const i = SCENES.findIndex((s) => s.f === scLer); SCENES[i - 1].b = SCENES[i + 1].b; SCENES.splice(i, 2); })();
