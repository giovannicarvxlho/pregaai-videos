// ---- versão do Instagram (instagram.json): a fala acaba em "até o fim dos tempos." e corta para o cartão final, onde
// entra a chamada do app. Sai a cena da pergunta, para o fim do trecho não trazer a transição para ela.
(() => { const i = SCENES.findIndex((s) => s.f === scPergunta); SCENES[i - 1].b = SCENES[i].b; SCENES.splice(i, 1); })();
