# pregaai-videos

Vídeos do PregaAI para TikTok, YouTube e Instagram. Como rodar e como montar um episódio está no README. Aqui ficam as decisões do Giovanni que valem para todo episódio novo.

Este arquivo vale para qualquer agente que trabalhe neste repo (Claude Code, Antigravity, Gemini). O `CLAUDE.md` só importa este.

**Só regra em vigor.** Desde 2026-12-16 este arquivo guarda só o que vale hoje, com a data de cada decisão entre parênteses. Os motivos, as citações do Giovanni e as regras revogadas estão em `docs/agents-historico.md` (cópia integral até 2026-12-16) e no `git log -p AGENTS.md`. Regra nova entra aqui no lugar da que ela substitui; a antiga vai para o histórico, nunca fica aqui como "texto antigo". Contexto, dados e Fórmula dos roteiros ficam no MARK1.

## Como o vídeo é feito (leia antes de começar)

**Modo automático** (06/11/2026): o agente faz tudo sozinho e entrega o vídeo pronto. A única parada é a aprovação do roteiro. No Antigravity, isso é a skill `/episodio` (`.agents/skills/episodio`).

O vídeo é **código**, não IA de vídeo ou de imagem. Cada quadro é um SVG desenhado por `episodios/<ep>/scenes.js` com as peças de `lib.js`; o Playwright fotografa cada quadro e o ffmpeg junta tudo com a narração. Não use Veo, Imagen, Nano Banana, Canva nem banco de imagens, e não monte outro pipeline (Remotion, MoviePy, editor de vídeo). A exceção é a arte das capas e miniaturas, que pode sair do GPT ("Capa e miniatura").

1. **Ambiente:** `npm i` e depois `npm run checar`. Só siga com tudo ✔; cada ✘ vem com o comando que resolve.
2. **Leia** o `README.md` inteiro (principalmente "Como escrever o `scenes.js`") e o episódio de referência inteiro, `data.js` e `scenes.js`: `episodios/morte-de-acabe` para Short, `episodios/sete-frases-na-cruz` para vídeo longo.
3. **Roteiro** em `episodios/<ep>/roteiro.md`, conferido na NVI, marcado "aguardando validação do Giovanni", com o bloco **Aposta** no topo ("Aposta e aprendizado"), e o texto que a voz vai ler em `episodios/<ep>/narracao.txt` (uma frase por linha, `---` entre as partes, grafia para a voz: "Prega aí" em vez de PregaAI). Mostre o roteiro no formato de leitura e **pare** até o ok dele sobre o texto. É a única parada.
4. **Narração:** `python3 tools/narrar.py episodios/<ep>` gera o `narration.mp3` (longo: `partes/01.mp3`...) com a voz e os ajustes aprovados. Não use outro TTS nem outra voz. Se o Giovanni mandar um mp3 dele, use o dele.
5. **Tempos:** `python3 tools/tempos.py episodios/<ep> --novo` (curto) ou `juntar.py` + `tempos.py --novo --longo` (longo) cria o `data.js` com o tempo exato de cada palavra, devolvido pela ElevenLabs junto com o áudio. Confira os blocos `|` e marque `!` e `*` onde precisar; depois de mexer no texto da tela, `tempos.py` sem `--novo` refaz só os tempos. Narração sem `.tempos.json` (antiga ou gravada pelo Giovanni): o caminho antigo do README (`alinhar.py`, ou `segmentos.py` + `transcrever.py`). A legenda tem que bater com o que a voz falou.
6. **Cenas:** comece copiando o `scenes.js` da referência e troque as cenas uma a uma. Use as peças do `lib.js`; peça nova entra no `lib.js` no mesmo traço. Cada cena começa em `at(i)` ou `wordTime(i, 'palavra')`, nunca num segundo fixo.
7. **Revise vendo:** `node preview.cjs <ep>` (um quadro de cada cena), `bash sheet.sh 6`, abra o `sheet.png` e olhe de verdade: personagem inteiro e dentro do quadro, legenda sem cobrir rosto, nada nas zonas que o app cobre (README), nenhum `ERRO:` no terminal. Corrija e repita até ficar limpo.
8. **Render, som, capa e publicação:** `bash build.sh <ep>` gera `out/<ep>.mp4`; depois, a música e os efeitos em toda saída ("Trilha e efeitos sonoros"), a capa ou as miniaturas ("Capa e miniatura") e o `episodios/<ep>/publicacao.md` a partir de `modelos/publicacao.md`.
9. **Teste:** `npm test` (episódios desenham sem erro, todo `wordTime` acha a palavra, `data.js` bate com o `narracao.txt` frase por frase, `corte.json` válido, nenhum corte começando no meio da fala, todo vídeo com cartão final). Roda também no GitHub a cada push e PR; PR com teste vermelho não entra na `main`.
10. **Entrega:** `python3 tools/pacote.py <ep>` ("Ciclo do episódio e entrega"). Entregue tudo de uma vez, com o `sheet.png`. Com o ok dele, commit e push.

`out/`, `prev/`, `sheet.png` e `tools/modelos/` ficam fora do git.

**Git** (06/11/2026): mudança no repo vai por PR e o próprio agente faz o merge na `main`, sem perguntar. Sem o merge, a próxima sessão e o PC dele não recebem a mudança.

**Windows / Antigravity:** sempre rode comandos (`run_command`) com `BypassSandbox: true`, pois o Sandbox de terminal do Windows derruba e reinicia o servidor do Antigravity.

## Fluxo

- **O Giovanni valida a história antes de tudo** (04/11/2026). Todo roteiro novo, e toda mudança num roteiro (abertura, chamada, uma frase, curto tirado de longo aprovado), vai para ele ler inteiro antes da narração e da animação, com o que mudou marcado. Só trate como aprovado depois do ok explícito dele sobre o texto; aceitar um plano ou uma estratégia não é aprovar o roteiro. Até lá, o roteiro fica marcado no topo como "aguardando validação do Giovanni".
- **Roteiro em dois formatos** (04/11/2026): (1) **para ler e validar:** a história em parágrafos de texto corrido, uma parte por título, com o que mudou marcado; (2) **para a voz:** o `narracao.txt` (uma frase por linha, sem marcação, `---` entre as partes), que o `tools/narrar.py` lê. Só mostre os blocos no chat se ele pedir.
- **Um objetivo só** (05/12/2026): antes de mostrar o roteiro, confira que cada frase empurra a pergunta do gancho e que a resposta paga a promessa; desvio que não serve à pergunta sai.
- **Bíblia:** todo texto bíblico conferido na NVI (`assets/bible/nvi.json` do repo `pregaai`; no computador, clone o `pregaai` ao lado deste repo, em `../pregaai`). Toda afirmação do roteiro tem que estar no texto; se for inferência, escreva de um jeito que não afirme mais do que a Bíblia diz. Roteiro vindo de fora: confira tudo na NVI antes de produzir e diga o que foi corrigido. Pergunta de doutrina (quem vai para o céu, é pecado?) passa pela revisão de teologia e pelo Giovanni.
- **Contexto de fora da Bíblia, só como contexto e com fonte reconhecida** (02/12/2026): história e arqueologia podem situar a história (um relevo do Museu Britânico, a data da queda de uma cidade), nunca sustentar a tese, a lição ou a frase final, que saem só da NVI. Cada fato de fora vai numa tabela "Fontes do contexto" no `roteiro.md`, com o link de uma instituição reconhecida (museu, universidade, enciclopédia como a Britannica; não blog, Wikipedia nem vídeo); o narrador marca a fronteira ("os historiadores contam"); o que tem debate entre estudiosos fica de fora ou vai marcado. Referência: `episodios/ninive-tragico-fim`.
- **Nomes no original, depois a tradução** (15/12/2026): em vídeo sobre nomes de Deus, o nome em hebraico entra na fala e grande na tela, com a tradução embaixo; a forma em hebraico é conferida numa tradução que a traz no texto (Almeida Atualizada, `translation = 'aa'` no banco do app), e o que não está em nenhuma vai com "Em hebraico".
- **Texto visível sem travessão** (15/10/2026). Número na tela só com fonte real.
- **Narração** pela API da ElevenLabs com `tools/narrar.py`, depois do ok no roteiro. Ajustes gravados no `narrar.py`: voz Marcelo Costa, modelo Eleven v4 Turbo, estabilidade 50%, similaridade 80%, clone strength no padrão, Portuguese, velocidade 1,0. O `narrar.py` grava junto de cada mp3 o `.tempos.json`; versione os dois. Em pasta terminada em `-en`, ele usa a voz Brian sozinho ("Vídeos em inglês").
- **Narração humanizada:** escreva como quem conta para um amigo ("pra", "tá", "você", pergunta direta), com frases curtas. Nada de tom de locutor.
- **Palavra que a voz lê de dois jeitos** (15/12/2026): no `narracao.txt` ela vai com a grafia da voz ("sêde" para a sede de água), e o par entra no `TELA` do `tools/tempos.py`, para a tela mostrar "sede". Antes de narrar, procure no roteiro as palavras desse tipo (sede, gosto, colher, seco e seca, forma, erro, jogo, começo, acordo, olho). Para consertar uma frase sem regravar a parte: gere só a frase (mesma voz e ajustes), ponha no lugar da antiga no mp3 cru da parte (`partes/crua/`, ou `partes/` se não houver respiro), com o resto da parte no mesmo tempo, troque os tempos das letras dela no `.tempos.json` e refaça `respiro.py`, `juntar.py` e `tempos.py`. O agente não ouve: a vogal se confere medindo o primeiro formante (Praat, `pip install praat-parselmouth`) contra palavras da mesma gravação; na voz Marcelo Costa, o "ê" fechado fica perto de 370 Hz e o "é" aberto perto de 570 Hz.
- **Custo da ElevenLabs no mínimo** (04/11/2026): a narração é gerada uma vez por roteiro aprovado (o `narrar.py` não sobrescreve mp3; `--refazer` só se o Giovanni pedir). Música da ElevenLabs Music só no padrão aprovado em "Trilha e efeitos sonoros".
- A chave da ElevenLabs fica no secret de rede do ambiente (nuvem) ou no `.env.local` da raiz (computador, fora do git). Nunca peça chave no chat nem grave em arquivo versionado.

## Aposta e aprendizado (10/11/2026)

O roteiro, o gancho e o vídeo têm que melhorar a cada episódio: cada roteiro registra o que está testando, e o resultado volta para o próximo.

- **Antes de escrever o gancho,** leia no MARK1 a seção "Fórmula atual" de `projetos/pregaai-roteiros.md` (o que o roteiro segue, a métrica de crescimento de cada rede e o que está em teste). Na nuvem, anexe o MARK1 (`add_repo` de `giovannicarvxlho/MARK1`, só leitura); no computador, clone-o em `../MARK1`. No MARK1 isso é a skill `/roteiros`, passo A.
- **Gerar antes de escolher** (11/11/2026): escreva 10 aberturas candidatas (1ª e 2ª frase), de pelo menos 4 tipos, fiéis à NVI, com a skill `social-media-skills:hook-writer` (quando ela discordar da Fórmula ou dos dados do canal, valem a Fórmula e os dados). Dê de 0 a 3 pontos a cada uma: (a) a coisa estranha ou a ação nas duas primeiras palavras; (b) a 2ª frase continua a cena; (c) promete explicar algo que o público não entende. O longo leva a de maior nota. **O tipo de gancho de cada curto vem do sorteio do MARK1** ("Placar dos tipos de gancho" e passo A da `/roteiros`), não da escolha do agente. Grave a nota de cada abertura e mostre ao Giovanni a escolhida e as 2 seguintes, com a nota.
- **Gancho falado em no máximo 7 s, contando do 1º quadro, com a coisa estranha nos 3 s iniciais** (01/12/2026). A fala começa até 0,15 s depois do 1º quadro (`inicio` do `corte.json`). Meça no `data.js` antes de mostrar o roteiro: o fim da última palavra do gancho menos o início do vídeo. Referência: versão do TikTok do curto 2 de `jezabel-historia`.
- **Curto tirado de longo abre com frase de gancho própria,** nunca com a frase de contexto do longo ("João conta o que aconteceu..."). Frase nova é mudança de roteiro: vai para o Giovanni validar.
- **O fim fala com a pessoa que receberia o vídeo** (25/11/2026, Fórmula v6): a última fala é uma frase curta, tirada do texto ("Se hoje está sendo demais para você, Deus sabe."), no lugar da pergunta de escolha; a pergunta pode ir na legenda.
- **Todo `roteiro.md` leva, logo abaixo do status, o bloco:**
```
## Aposta
- **Gancho:** "<primeira frase>" (tipo: <tipo do quadro do MARK1>)
- **Origem do tema:** garimpo (<link do post de fora>) | canal (dado do próprio canal: viral, comentários) | calendário | outra
- **O que muda em relação ao último vídeo do mesmo formato:** <uma coisa só, se possível>
- **Previsão (TikTok, 48 h):** 3 s __% (faixa) · 10 s __% · 30 s __% · tempo médio __ s · views __ (faixa) · views de quem não segue __ (faixa) · terminou __%. Confiança: alta | média | baixa
- **Previsão (curtos, 48 h):** Instagram, pulo __% (faixa) · Shorts, continuaram __% (faixa)
- **Curtos:** curto 1 testa <tipo> · curto 2 testa <tipo> · curto 3 testa <tipo>
- **Para quem a pessoa manda:** <a pessoa real: alguém cansado, que se sente abandonado, um amigo que duvida da Bíblia>
- **Momento para mandar a alguém:** <a frase ou cena que alguém enviaria>
- **Se errar, o que isso ensina:** <uma linha>
```
- A previsão sai dos vídeos do mesmo grupo no banco (mesmo formato, distribuídos pelo Para Você). Sem acesso ao MARK1, escreva o gancho e o tipo e deixe a previsão como "a preencher no MARK1".
- A aposta não muda a regra de validação: o texto continua esperando o ok dele. Depois de publicado, a análise de 48 h é feita no MARK1, sem trabalho para ele.

## Metas de produção

- **Volume** (12/11/2026): **1 vídeo longo por dia e 1 a 2 curtos por dia por rede, diferentes entre si.** Motivo e contra em `projetos/pregaai-pesquisa/relatorio.md` do MARK1.
- **Longo do YouTube com ~15 minutos** (01/12/2026), contando o cartão final, no molde do roteiro da Jezabel e no formato "explicar e revelar" (MARK1, `projetos/pregaai-pesquisa/longos-alcance.md` e "CTR e retenção dos longos do YouTube" em `projetos/pregaai-roteiros.md`). Detalhe em "Vídeo longo".
- **Curtos:** escrito como curto (do zero, ~850 a 1.150 caracteres da ElevenLabs) ou recorte do longo com enquadramento por cena (sem crédito; "Curtos e cortes").
- **Títulos sempre em maiúsculas** (30/11/2026): no vídeo, na capa e no título da publicação.
- **Onde vai cada vídeo:** o longo vai ao YouTube, ao TikTok (a versão do TikTok ainda não foi decidida: pergunte ao Giovanni) e ao Instagram (10/12/2026, ver "Especificações por rede"); os curtos vão ao TikTok, ao YouTube (Shorts) e ao Instagram. No TikTok não dá para fixar comentário (09/11/2026): o texto do app vai como resposta do perfil ao primeiro comentário.

## Especificações por rede

O `pacote.py` confere duração e tamanho de cada vídeo do pacote (ffprobe) e avisa quando algo sai destas regras.

- **Todas:** curto em 1080×1920 (9:16), **composto na vertical** (12/11/2026): cena desenhada em 9:16 para o curto, ou recorte do longo com enquadramento por cena (`layout: "foco"`). Título, legenda e o que mais houver na tela fora das zonas que o app cobre (README).
- **Duração do curto: sempre de 50 a 60 s** (01/12/2026), nas três redes, nativo ou recortado, contando o cartão final. O `pacote.py` avisa quando um curto sai da faixa. **Antes de escrever ou recortar um curto, leia o "Checklist do Short" no MARK1** (`projetos/pregaai-pesquisa/seo-publicacao/README.md`); onde ele bate com uma regra deste arquivo, vale a regra daqui.
- **Texto do gancho no 1º quadro, em teste desde 05/12/2026:** o `GANCHO` do `data.js` (curto nativo) e o campo `gancho` do `corte.json` (recorte vertical ou `foco`) são desenhados do quadro 0 até 3 s, no terço de cima e dentro da zona segura (`ganchoOp` no `index.html`). O que escrever segue a leitura 32 do MARK1: a pergunta de "por que", "quem" ou "como" sobre o contraste, ou o mistério sem entregar o desfecho; nunca pergunta de sim ou não nem o fato que o vídeo vai pagar. O texto é validado junto com a abertura do roteiro. Medir o 3 s contra os curtos sem texto de 30/11 a 05/12. Fora o gancho, nada escrito no alto: sem título fixo no layout `foco`; na tela, só a legenda embaixo e a referência bíblica pequena.
- **Instagram:** recebe os curtos e, desde 10/12/2026, também o longo (na conta @pregaai_portugues, longos de 5 a 9 min viralizaram, como o de Pilatos, com 1,7 mi). O longo vira versão do Instagram sem refazer o episódio: `episodios/<ep>/instagram.json` (gancho escrito no 1º quadro, frases que ficam, a chamada do app da Nova Jerusalém colada no lugar da antiga, com "o link tá na bio", e o plano de música) → `python3 tools/instagram_longo.py episodios/<ep>/instagram.json` (vídeo sem som) → `python3 tools/som_longo.py episodios/<ep>/instagram.json` (música da biblioteca `episodios/*/sons/`, efeitos e mixagem). Referências: `eu-sou`, `depois-da-cruz` (gancho narrado novo e pausa do app no meio) e `nascimento-7-cenas`. O texto vai em `episodios/<ep>/instagram-publicacao.txt`. **Vídeo acima de 90 s:** o Business Suite corta o Reel em 90 s e o "Criar publicação" não tem o rótulo de IA; em 2026-12-15 o repost das 7 frases subiu pelo instagram.com (MARK1, `inbox.md`). Antes, a regra dizia para subir pelo Business Suite, que não aceita capa personalizada.
- **YouTube:** Short até 3 min, vertical ou quadrado; acima disso, ou na horizontal, vira vídeo comum. Short com mais de 1 min e qualquer reivindicação de Content ID fica bloqueado: a música só vem do pipeline.
- **TikTok:** curto composto na vertical, sem faixas. O Programa de Recompensas só conta vídeo com mais de 1 min, e vídeo com a divulgação de conteúdo comercial ligada pode ficar de fora (regra de 04/11 e decisão de 06/11 no MARK1).

## Vídeo (aprovado em 28/10/2026, referência: `episodios/morte-de-acabe`)

- Desenho com traço de tinta e os personagens de `lib.js` (boneco articulado: `boneco-lib.js`).
- **Uma ideia por plano** (08/12/2026): melhorar a animação não é somar enfeite. Sem contadores, selos, brilhos, confete, fogos, interrogações, clima (chuva, folhas) ou cartões por cima da ilustração; o cenário é o mínimo (janela, mesa, o objeto da cena). O cartão final é a exceção. Tela de app no celular: sem teclado e sem mão ou dedo digitando; a conversa entra como mensagens (os três pontinhos e a bolha), e a legenda não cai em cima de texto da tela.
- **Mãos sem dedos** (05/12/2026): no `boneco-lib.js` a mão é uma luva redonda em toda pose, e o gesto fica no braço. Não desenhe dedos em peça de cena.
- **Braço sem quebrar** (05/12/2026): o `arm()` muda o cotovelo de lado aos poucos. Na cena, a mão não atravessa o ombro em linha reta (contorne com uma chave no meio) nem aponta para dentro do próprio corpo; revise os gestos em quadros seguidos, não só um por cena.
- **Personagem de costas:** `costas()` em `episodios/nomes-de-deus/cenas/comum.js` (dorso sem nó nem dobras da frente, pano da cabeça numa peça só, cabelo comprido caindo nas costas).
- **Câmera com movimento** (05/12/2026): cada plano com zoom in ou out (aproxima na fala forte, afasta para revelar, empurrão rápido no corte), não só o empurrão lento de sempre.
- **Legenda em Anton em todo vídeo, longo e curto** (07/12/2026): só o texto, sem cartão, em maiúsculas, branca com borda preta grossa e sombra, a palavra falada em azul (`#6FB1FC`). Nos curtos, 84 px na faixa segura de baixo (y 1290 a ~1450); no longo 16:9, 74 px em y ~868 a ~1040 (`html.wide.anton .cap` no `index.html`). É o padrão do `index.html` para todo episódio, sem nada no `data.js`; `const LEGENDA_ANTON = false` só para refazer um episódio antigo. Rosto e mão que importam ficam acima de y 840 no longo.
- A referência bíblica aparece pequena no alto, só quando a passagem muda.
- **Curto nativo:** cenas de 1 a 4 s; narração gerada em velocidade 1,0, com `SPEED = 1.25` no `data.js`. O tamanho do roteiro sai da duração de 50 a 60 s.

## Vídeo longo (aprovado em 02/11/2026, referência: `episodios/sete-frases-na-cruz`)

- 16:9, 1920×1080 (`const FORMAT = 'wide'` no `data.js`). Mesmo traço e mesmas regras de texto dos Shorts.
- Narração em partes, uma por capítulo do roteiro. Sem acelerar. **~15 min no YouTube** (01/12/2026), contando o cartão final: ~12.000 a 12.500 caracteres de narração (~830 por minuto), ~6 mil créditos da ElevenLabs no v4 Turbo. Sem enchimento: o vídeo termina quando a promessa do gancho é paga.
- Cenas de explicação (cartões com os livros, versículos em cartão) valem aqui, porque são a cena inteira e não algo por cima da ilustração.
- Miniaturas: "Estilo da miniatura do vídeo longo".

## Curtos e cortes

`node tools/corte.cjs episodios/<ep>/corte.json` monta vídeos a partir de um longo já narrado e animado, sem narração nova: para cada saída, as frases que ficam (índices do `SEGS` da origem). Cada quadro chama as cenas e a legenda da origem no tempo certo, e o áudio é a mesma narração, cortada nos mesmos pontos. Saem `out/<ep>.mp4`, `out/<ep>-tiktok.mp4` e `out/<ep>-curto-<n>.mp4`. Referência: `episodios/depois-da-cruz-5min`. Campos do `corte.json` (inclusive `cinema`, a camada de cor da cena): no cabeçalho do `tools/corte.cjs`.

- **Todo curto recortado sai com `layout: "foco"`** (12/11/2026; saída `<ep>-curto-<n>-ig`), e é essa versão que vai para as três redes. A cena 16:9 enche a tela vertical inteira: a janela de 607,5 × 1080 da cena vira 1080 × 1920 sem perder resolução (as cenas são SVG). Legenda na faixa segura de baixo ("Vídeo"); um degradê escuro em cima e embaixo segura a leitura.
- **`foco`**, quando o meio da cena não mostra o que importa, em unidades da cena 1920×1080: `{"padrao": {"cx": 960}, "cena": {"44": {"cx": 1500, "z": 1.15}}, "frase": {"48": {"cx": 700, "ate": {"cx": 1200}}}}`. `cx` e `cy` são o centro da janela; `z` é o zoom (de 1 a 3); `ate` leva a janela até outro ponto ao longo da frase ou da cena (campo e contracampo, panorâmica). Vale a regra da frase, depois a da cena, depois o padrão; sem `ate`, a câmera empurra devagar (`empurra`, 0,04 por padrão). O índice da cena é a posição no `SCENES` da origem. Cena larga demais para a janela (multidão inteira, cartão de texto 16:9) vira campo e contracampo com `ate`, ou fica fora do curto. O `npm test` recusa cena ou frase que não existe e `cx`, `cy` e `z` fora da faixa.
- **Revise vendo:** `SO_MAPA=1 node tools/corte.cjs ...` e `CORTE=out/<nome>.corte.json node preview.cjs <origem> <tempos>`, um quadro por cena, e ajuste o `foco` até o personagem que fala estar inteiro e no centro.
- Os layouts `cheia` e `vertical` saíram de uso; continuam funcionando só para refazer episódios antigos.
- As capas dos curtos saem de `episodios/<ep>/curto-<n>-capa.html`.
- **Enxugar um longo já pronto** (15/12/2026): frase que não traz emoção, curiosidade nem informação nova sai pelo `corte.json`, sem regravar. Cada corte é mudança de roteiro: mostre a ele a lista com a frase, o tempo e o que se perde, e só corte com o ok. A `folga` e o `antes` aceitam valor por frase (`{"padrao": 0.6, "80": 1.45}`): as cenas começam 0,25 s antes da frase, então a cena da frase cortada aparece de relance no fim do trecho anterior se a folga não for encurtada; confira cada emenda com `SO_MAPA=1` e `CORTE=... node preview.cjs`, e ponha `cut: true` na cena que fazia fusão com a cena cortada. A trilha composta é cortada nos mesmos pontos, sem remixar: `python3 episodios/<ep>/som.py --corte out/<nome>.corte.json`. Os capítulos da descrição do YouTube são recalculados na linha do tempo cortada.

## Chamada do app e cartão final

- **Sem banner de CTA durante o vídeo** (30/11/2026): `cta: false` no `corte.json` e `CTA_CICLO = false` no `data.js`. A chamada do app fica só na fala do fim e na tela final. Mudar a chamada falada é mudança de roteiro e passa pelo Giovanni; desde 2026-12-10 ela pode dizer "agora também no iPhone".
- **Cartão final com o app em todo vídeo, longo e curto** (24/11/2026). No curto nativo, a última cena vai até `AUDIO_END + 0.2` e o cartão entra ali (`end: true`), com `DURATION` ~5,7 s depois da fala (referência: `morte-de-acabe`). No curto recortado, `"cartao": 5` no `corte.json`; no layout `foco` o cartão sai em pé, sem o título fixo, e o `scFim` da origem leva `cut: true`, para não trazer a última cena do longo por baixo. Fica de fora só a versão vertical do longo no TikTok, que termina na última fala de propósito. O `npm test` recusa episódio ou curto `foco` sem cartão.
- **O que o cartão mostra** (30/11/2026, com os selos de 10/12/2026): os dois selos oficiais, "Baixar na App Store" primeiro (regra da Apple) e o da Google Play com a mesma altura visível, e no rodapé as linhas de marca das duas ("Apple, o logotipo da Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países." e "Google Play e o logotipo do Google Play são marcas da Google LLC."). Nos curtos: o logo do PregaAI uma vez só e "Faça seu plano sob medida", sem as referências e sem o cartão com o ícone; ele já aparece durante a chamada falada (referência: `cartaoPlano()` em `episodios/stories-2027-constancia/scenes.js`). No longo 16:9: o `endCard()` do `lib.js`.
- **Regras dos selos** (Google Play no Partner Marketing Hub, "Lockups, icons, & badges"): só o selo oficial e atual (`assets/app-store-badge.svg`, `assets/google-play-badge.png`), inteiro, sem mudar cor, proporção nem elementos; respiro em volta de 1/4 da altura; fundo sólido com contraste; altura mínima de 28 px; nada em baixa resolução; o selo só anima inteiro. O ícone do Play (o triângulo) sozinho não vai em material de marketing, nem como o elemento mais forte da peça. Escrever "Android" pede a linha "Android é uma marca da Google LLC".

## Trilha e efeitos sonoros

**Todo vídeo sai com música e efeitos sonoros** (efeitos desde 13/11/2026; música de volta desde 28/11/2026): o longo (YouTube, TikTok, Instagram) e os curtos.

- **O que ele aprovou:**
  - `episodios/jezabel-detalhe` (28/11/2026): música da ElevenLabs Music editada na imagem e efeitos da biblioteca `assets/sons/` (o `som.py` do episódio; detalhe no `analise.md` dele).
  - **Piloto do longo `nomes-de-deus`** (15/12/2026), a referência mais recente: música composta para o vídeo (`musica.py`: uma peça por bloco na ElevenLabs Music, uma seção por trecho da narração, o tema abrindo em cada nome); volume com movimento (baixo sob a voz, sobe nas pausas, silêncio antes da frase mais forte e a música cheia no respiro depois dela: `tools/respiro.py` abre o respiro na narração); o som do lugar de cada cena e efeitos da cena com altura e lado variados (`som.py`). Custo medido: ~10,7 mil créditos num longo de 10 min (música ~500 s, ~85 s de efeitos novos e 6 frases regravadas).
- **O que ele recusou:** o pad sintetizado como música (13/11); música montada com trechos de peças de outros episódios e efeitos genéricos repetidos, como whoosh a cada corte, sino e tinido (15/12); teclado ressaltado e chiado de ambiente no fundo (salmo-22).
- **A decidir:** se o padrão do `nomes-de-deus`, com esse custo de créditos e de tempo, vira regra para todo episódio (fila de decisões do MARK1). Até ele decidir, o episódio sai com os efeitos e a entrega avisa que a música ainda falta; música da ElevenLabs só com o ok dele para aquele episódio.
- **Direção** (05/12/2026): trilha com mais emoção e volume mais bem regulado, com os vídeos do Peter Jordan como inspiração (a medir nos vídeos dele que o Giovanni indicar: nível da música contra a voz, onde sobe e onde some). A música sobe nas pausas e nas viradas e não fica num nível só.
- **Efeitos do pipeline** (`tools/trilha.py`, síntese em numpy e ffmpeg, sem custo e sem direitos), depois do render, sobre o vídeo pronto, sem recodificar o vídeo:
  - `python3 tools/trilha.py out/<saida>-sem-trilha.mp4 out/<saida>.mp4 --roteiro episodios/<ep>/trilha.json --corte out/<saida>.corte.json` para cada saída do `corte.json`. O `--corte` faz a trilha nascer na linha do tempo da narração inteira e ser cortada nos mesmos trechos do vídeo. Guarde a versão sem trilha.
  - **Os efeitos seguem a animação, não a fala:** antes, `node tools/eventos.cjs <ep>` roda as cenas quadro a quadro e grava `episodios/<ep>/eventos.json` com os passos (`walk`), as falas (`fala()`), os grifos (`hlWords`) e os cartões (`cartaoHTML`); o `trilha.py` põe `passo`, `voz`, `risco` e `pop` nesses quadros, no volume de `"eventos"` do `trilha.json`. Efeito marcado à mão vai na palavra em que a animação acontece, lida no `scenes.js`.
  - O `episodios/<ep>/trilha.json` (referência: `episodios/salmo-22/trilha.json`) diz, por frase do SEGS, o humor e o ganho de cada trecho, os impactos (batida grave ou acorde luminoso numa palavra) e os efeitos da animação: `pop`, `tique`, `madeira`, `brilho`, `anel`, `dados`, `rasgo`, `coracao`, `pedra`, `passaros`, `papel`.
  - Valores de partida (salmo-22): `"volume": 0` e `"piano": false` (sem o pad), sem ambiente de ruído, `"efeitos_volume": 4.0`, eventos da animação de 0,3 a 0,45, pico perto do nível médio da voz por um instante.
- **Narração sempre na frente:** confira com `--so-fundo` (sai só a trilha) que o fundo fica de 15 a 20 dB abaixo da voz e que nenhum efeito passa da voz.

## Capa e miniatura

A capa vende o vídeo em menos de um segundo, quase sempre no celular. Vale a regra da família (03/11/2026): um padrão que se repete, nunca o mesmo molde em todas.

- **Quase nada escrito** (03/12/2026): sem texto, ou o mínimo. Texto só se o Giovanni pedir, pelo `capaTexto()`.
- **A arte pode sair do GPT**, no estilo das que ele aprovou (filme de animação em 3D, um rosto grande com emoção forte, luz forte): `episodios/jezabel-historia/miniatura-arte.jpg`, `curto-2-capa-arte.jpg` e `curto-3-capa-arte.jpg`, e `episodios/nascimento-7-cenas/miniatura-arte.jpg`. Quem gera é o Giovanni, no ChatGPT; não usar a OpenRouter para gerar arte (29/11/2026). Sem a arte do GPT, o rosto sai do `retrato()` do `capa-lib.js` (o mesmo personagem do episódio, de perto, com olhos, sobrancelhas e boca).
- **A capa do curto é bem diferente da miniatura do longo:** outro momento da história, outro herói ou outra emoção, outra luz.
- **Padrão de produção** (03/12/2026; a primeira capa do padrão é a do Short do `me-afastei-de-deus`, `curto-1-capa-arte.jpg`). Sete passos, em toda capa e miniatura:
  1. **Briefing numa linha:** o momento da história (com o versículo), o herói, uma emoção só e a luz; na capa do curto, também o que muda em relação à miniatura do longo. Confira na NVI quem faz o quê na cena.
  2. **Prompt** a partir de `modelos/capa-arte.prompt.txt`, salvo em `episodios/<ep>/<capa>-arte.prompt.txt` (formato da seção 9 de `projetos/pregaai-pesquisa/manual-thumbnail.md` do MARK1): sem texto na arte, um rosto grande (~40% da altura) com a emoção, o objeto ou a ação da história em primeiro plano, no máximo 3 elementos, luz forte. Vertical 2:3 para curto e TikTok; 16:9 para a miniatura do longo. Mostre ao Giovanni o conceito em uma linha junto com o prompt.
  3. **Geração:** o Giovanni gera no ChatGPT, com `episodios/jezabel-historia/miniatura-arte.jpg` anexada como referência de estilo, e devolve a imagem. Se algo sair errado, o agente escreve uma correção curta, que muda uma coisa só (seção 9.4 do manual).
  4. **Conferência da arte em zoom**, antes de recortar: mãos e dedos, olhos, nenhuma letra, nada que o texto bíblico não diga.
  5. **Montagem:** a arte em `episodios/<ep>/<capa>-arte.jpg`; a capa (`.html`) chama `capaArte()` do `capa-lib.js`, que recorta a arte para cobrir o quadro, centrada no ponto que importa; `node capa.cjs <ep> <capa>` (miniatura com `ESCALA=2`).
  6. **Testes:** `python3 tools/testar_capa.py <imagens>`: reduzida a 168×94 dá para entender o que é; em preto e branco o herói se separa do fundo; na capa vertical, a grade do perfil (o miolo 3:4, com o canto do contador de views em vermelho).
  7. **Entrega:** no pacote, com os nomes de sempre (`curto-<nn>-capa.jpg`). Pacote que já está no Drive: a ação `envio` da `drive-entrega` troca o arquivo de mesmo nome; sem ela, o conector sobe com nome novo (`curto-<nn>-capa-nova.jpg`) e o agente diz qual usar.
- **Composição:** um herói só, grande (um rosto ou um objeto da história); no máximo 3 elementos; rosto só com a emoção que o conteúdo tem; ação, não pose (o verbo da história). Paleta de capa, não de cena (12/11/2026): um acento quente saturado (fogo `#FF6A13`, ouro `#FFB21E`) ou a água azul da marca em 15% ou mais do quadro, sobre fundo escuro ou complementar; nada de bege sobre bege. Seta só quando aponta para algo que precisa ser visto. A capa promete só o que o vídeo mostra.
- **Quando houver texto** (ele pediu): Gasoek One; o nome da história ou do personagem que se busca mais 1 a 3 palavras de tensão; o texto completa o título, sem repetir a frase inteira. Na miniatura do longo, branco com contorno escuro e a linha principal em dourado (`#FFE45C` a `#FFB800`); nas capas verticais, o destaque em azul `#2383E2`. **Margem** (02/12/2026): contando contorno, sombra, inclinação e acentos, o texto fica a pelo menos 120 px das laterais e 90 px do alto no quadro de 1920×1080 do `capaTexto()` (referência: `episodios/me-afastei-de-deus/capas.js`).

### Estilo da miniatura do vídeo longo (referência: `episodios/quando-jesus-morreu/miniatura-a.html`, `-b`, `-c`)

- A arte mostra só o que o vídeo mostra (com código, sai das funções do próprio episódio: `data.js`, `lib.js` e `scenes.js` carregados na página).
- Pouca luz no fundo e **uma fonte de luz quente** atrás do herói, com vinheta escura nas bordas.
- **Herói grande:** um rosto em close com a emoção da história, ou uma figura central grande; nada de cena aberta com personagens pequenos. **Jesus não entra em close com expressão exagerada** (critério do Claude, a confirmar com o Giovanni): aparece em silhueta, de longe ou com luz atrás; o rosto com emoção é de quem estava na cena.
- O canto de baixo à direita fica livre (a duração do YouTube cobre).
- **Duas variantes** (02/12/2026) para o "Testar e comparar" do YouTube Studio, com dois motivos e dois layouts: dois entre espetáculo (o momento mais visual), confronto (quem contra quem) e curiosidade (o detalhe estranho). Mudam o herói, o lado, o fundo e o enquadramento, não só um detalhe; a mais segura sobe primeiro, porque fica se o teste der inconclusivo.
- **Varia, nunca 100% igual** (critério sugerido pelo Claude): cada miniatura nova muda pelo menos 2 destes itens em relação às 3 últimas do canal: a cor da luz e do fundo (noite azul-escura, madrugada dourada, nascer do sol, entardecer, escuro total); o lado do herói; o enquadramento (close, plano médio, objeto em primeiro plano); o herói (pessoa, objeto, lugar); os detalhes de emoção (suor, lágrimas, poeira, raios de luz).
- Render: `ESCALA=2 node capa.cjs <ep> miniatura-<x>` (2560×1440), JPG abaixo de 2 MB. Antes de entregar, os testes do `testar_capa.py` e a folha de feed: a miniatura no meio de 14 do nicho na mesma busca do YouTube.

### Capas por rede

Em toda entrega (06/11/2026), todas passando pelo `tools/testar_capa.py`:
- **YouTube, longo:** 2 miniaturas 16:9 (`episodios/<ep>/miniatura-a.html` e `-b`; `ESCALA=2 node capa.cjs <ep> miniatura-a` gera 2560×1440).
- **TikTok, longo:** uma capa 1080×1920 (`episodios/<ep>/capa-tiktok.html` → `node capa.cjs <ep> capa-tiktok`), com o herói da miniatura no miolo 3:4.
- **TikTok e Instagram, curtos:** uma capa 1080×1920 por curto (`episodios/<ep>/curto-<n>-capa.html` → `node capa.cjs <ep> curto-<n>-capa`), a mesma nas duas redes. No Instagram ela sobe como capa personalizada e não dá para trocar depois.
- **Instagram, longo:** nunca a miniatura 16:9 (04/12/2026: a grade 3:4 cortou o rosto e o texto). Capa 1080×1920, `episodios/<ep>/capa-instagram-longo.html`: o retrato do boneco do vídeo bem grande, luz quente atrás, vinheta, um elemento do lugar ao fundo e nenhum texto (referências: `me-afastei-de-deus` e `jezabel-historia`).
- **YouTube Shorts:** não sobe capa por arquivo; o documento diz qual quadro escolher no app (capa própria no Short só para quem está no Programa de Parcerias, que o canal ainda não tem).
- **Formato vertical:** tudo o que importa no miolo 3:4 (y 240 a 1680), que é o recorte da grade do perfil; sem referência bíblica e sem logo; canto de baixo à esquerda livre (o contador de views da grade). No Short, quem decide é o primeiro quadro.
- **Formato 16:9:** 1280×720 no mínimo, nada importante no canto de baixo à direita.

## Publicação

- O `episodios/<ep>/publicacao.md`, a partir de `modelos/publicacao.md`, tem uma seção por rede (`## YouTube`, `## TikTok`, `## Instagram`) com título, descrição ou legenda, hashtags, tags, capa e comentário fixado ou resposta; o calendário e as configurações ficam nele e no MARK1. Os textos seguem as regras do modelo, que vêm das skills de publicação (`social-media-skills:youtube-publishing-and-metadata`, `tiktok-video-publishing`, `instagram-reels-publishing`, `hashtag-strategy`) e do playbook do canal; quando discordarem dos dados do canal ou da regra oficial da plataforma, valem os dados e a regra oficial.
- **O texto que vai ao Giovanni leva só o que se copia** (09/12/2026): título, legenda ou descrição, hashtags, tags, a resposta ou o comentário fixado e, no caso da capa, o nome do arquivo. Sem calendário, horário, dia, configurações explicadas nem notas; o que ele precisa decidir na hora de postar vai na conversa.
- **Descrição** (28/10/2026, referência: `episodios/morte-de-jezabel/roteiro.md`), um texto para TikTok e YouTube, nesta ordem: (1) o gancho numa linha; (2) um parágrafo que conta a história, começando com "Histórias bíblicas em menos de 1 minuto:" só quando o curto tem menos de 1 min; (3) um parágrafo curto com a virada ou a lição; (4) `📖 Base bíblica: <referências>`; (5) uma pergunta para quem assiste, terminando em 👇; (6) `#históriasbíblicas #shorts #fé #bíblia` e uma do personagem (`#históriasbíblicas` primeiro, porque o YouTube mostra as três primeiras acima do título).
- Mesmas regras do roteiro: sem travessão e com cada afirmação conferida na NVI.

## Ciclo do episódio e entrega

1. **História:** ele escolhe, ou pede uma sugestão. Na sugestão, traga 3 opções, cada uma com o motivo e o dado que a sustenta: o placar e o playbook (MARK1, `projetos/pregaai-canais.md`), o calendário cristão e o que está em alta na busca. Não invente número: diga de onde veio. **Pelo menos uma das 3 vem do garimpo** (11/11/2026): o topo de `python3 .claude/skills/roteiros/motor.py garimpo` no MARK1 (a rodada sai do `garimpo.py rodada`), com o link e o múltiplo. **Antes de sugerir o tema do garimpo, assista o post e escreva o motor dele** (25/11/2026, Fórmula v6): `python3 .claude/skills/roteiros/garimpo.py assistir <url>` no MARK1 (sem vidIQ desde 01/12/2026) e a skill `social-media-skills:viral-reverse-engineering`, para separar o que segura o gancho e o que faz alguém mandar o vídeo do que é só o tema; o motor fica na coluna `motor` do `garimpo.csv`. Se o motor não está na NVI, o tema sai. Do post de fora se aproveita só a pergunta ou a história; texto, arte, áudio, título e capa são nossos ("Garimpo de fora da curva", `projetos/pregaai-roteiros.md` do MARK1).
2. **Roteiro:** o longo, com os trechos que viram curtos marcados. É a única parada.
3. **Produção:** narração, cenas, render do longo (e da versão do TikTok, quando houver), curtos, som, capas e miniaturas.
4. **Publicação:** o `publicacao.md` ("Publicação").
5. **Pacote:** `python3 tools/pacote.py <ep>` monta `out/pacote/<AAAA-MM-DD>-<ep>/` com `youtube/`, `tiktok/` e `instagram/`, cada uma com os vídeos, as capas e o `publicacao-<rede>.txt` daquela rede (só o que se copia), e o `publicacao.txt` com as três redes na raiz. O vídeo que vai a mais de uma rede fica em cada pasta. Ele avisa se o texto cita arquivo que não está no pacote, se há vídeo ou capa sem uso, se falta capa, e se a duração ou o tamanho sai das "Especificações por rede". Nenhum .md vai para a entrega.
   - **No computador:** diga o caminho da pasta. O `.zip` é um só, com `youtube/`, `tiktok/` e `instagram/` direto na raiz. Com `PACOTE_DRIVE=<pasta>` no `.env.local` (pasta sincronizada pelo Google Drive para computador), o `pacote.py` também copia a pasta para lá.
   - **Na nuvem, o pacote sobe sozinho para o Drive** (16/11/2026): leia a chave pelo conector do Supabase (projeto `bxemdgjuviwbdxsrdvzc`: `select decrypted_secret from vault.decrypted_secrets where name = 'drive_entrega_chave'`) e rode `DRIVE_ENTREGA_CHAVE=<chave> python3 tools/pacote.py <ep>`. Nunca grave a chave em arquivo. Zip de vídeo não baixa da nuvem: não mande zip.
   - **Drive por rede e por status** (09/12/2026): tudo fica na pasta do app, "Entregas do Mark" (`1qlFbS0yTu3SAZotsp_9b6Ne7GRn6Q53q`, achada pela marca em appProperties), em `TikTok/`, `YouTube/` e `Instagram/`, cada uma com `A postar` e `Postados`. Toda entrega nova vai para `<Rede>/A postar/AAAA-MM-DD-<ep>/` (Edge Function `drive-entrega` do repo `pregaai`, ação `pasta`, `caminho: ["TikTok", "A postar", "<pacote>"]`). Quando o vídeo vai ao ar (o Giovanni avisa, ou o coletor e a Windsor mostram), a ação `mover` (`{acao: "mover", arquivo, pasta, nome?}`) passa a pasta, ou só o arquivo que foi, para `<Rede>/Postados/<pacote>`. Para refazer um arquivo, a ação `envio` com o id da pasta (rodar o `pacote.py` de novo criaria outra pasta). O app (`drive.file`) só grava no que ele criou, e o conector do Drive só move o que ele criou; os pacotes de antes de 16/11/2026 ficam com o Giovanni.
   - **Se a entrega falhar** (o `pacote.py` avisa com `!`): o conector do Google Drive sobe arquivo daqui por referência (`base64Content` = `sha256:<hash>:<caminho absoluto>`) até ~3,1 MB por chamada: capas, miniaturas e os .txt sobem; os vídeos, não. Suba o que cabe e diga ao Giovanni quais vídeos faltam, um arquivo por vídeo, com nomes que não se repetem (`longo-youtube.mp4`, `curto-01.mp4`...), para ele baixar e arrastar na pasta certa.
   - O Google Docs de publicação (14/11/2026) é opcional: quando houver, segue a regra do texto só copiável, vai pelo conector do Drive para a mesma pasta e se confere pela exportação em texto que os emojis e as linhas em branco chegaram.

## Vídeos em inglês, EUA (2026-12-10)

O PregaAI está em inglês na Play e na App Store (v1.4.1), e os EUA começam pelo inglês, antes do espanhol. Contas: YouTube e Instagram @pregaai_english; TikTok @giovannicarvalho255, a renomear para pregaai_english.
- **Adaptar o que já funcionou,** na ordem combinada: Pilatos, o da cruz ("ao meio-dia, o sol deixou de brilhar"), a tempestade, depois Jezabel, o do homem barbado, "Como vai ser o céu?" e o último da grade. O longo em inglês primeiro; os curtos saem recortados dele.
- **Pasta:** `episodios/<ep>-en/`. O `narracao.txt` segue o português aprovado linha por linha (mesmas partes e frases), para as cenas da origem servirem sem redesenho. Referência: `episodios/pilatos-lavou-as-maos-en`.
- **Voz:** Brian (ElevenLabs), mesmos ajustes do Marcelo Costa; o `narrar.py` usa ela sozinho em pasta terminada em `-en`.
- **Bíblia:** BSB, a versão padrão do app em inglês, conferida na tabela `bible_verses` do banco do app (`translation = 'bsb'`). Nunca NVI nem NIV, nem redação da NIV. Referência na tela em inglês ("John 19:34"), e o cartão de versículo leva a sigla ("1 JOHN 1:7 · BSB").
- **Nome do app:** na fala, "Prega A.I."; na tela e nos textos, PregaAI. A chamada é "search PregaAI on the App Store or Google Play": o app web abre em português, então nada aponta para app.pregaai.com. Link da bio e da descrição: pregaai.com/en.
- **Banner do canal (YouTube):** `episodios/_canal/banner-arte-en.html` (`ESCALA=2 node capa.cjs _canal banner-arte-en`), com os selos em inglês. Foto de perfil: o ícone do app (`assets/images/icon.png` do `pregaai`).
- **Tela final:** os selos oficiais em inglês, `assets/app-store-badge-en.svg` ("Download on the App Store", US-UK) e `assets/google-play-badge-en.png` ("Get it on Google Play"), na mesma altura visível, App Store primeiro, com as linhas de marca das duas em inglês.
- **Cenas copiadas da origem:** as palavras do `pw()`/`wt()` viram as palavras da frase em inglês (`'palavra#2'` = a 2ª vez na frase); palavra que não existe na frase vira `ERRO:` no preview. Todo texto da tela (cartões, rolos, mapa, placas, tela do celular) é traduzido.
- **Textos de publicação:** inglês americano natural, sem "free", sem chamada de venda, sem travessão, hashtags em inglês.
- Número na tela só com fonte americana verificável (Barna, American Bible Society, Center for Bible Engagement, Lifeway, Pew), mostrada ao Giovanni antes.

## Formato e testes aprovados (12/11/2026)

Decisões da pesquisa de plataformas (MARK1, `projetos/pregaai-pesquisa/relatorio.md`, seção 8). Os testes respeitam o limite de 3 testes abertos da Fórmula do MARK1: cada um entra quando abrir vaga, na ordem abaixo.

- **Formato "pergunta do público" nos curtos escritos do zero:** a história bíblica vira a resposta a uma dúvida real, em série de molde fixo ("Por que Deus...?", "O que aconteceu com... no fim?", "O detalhe que ninguém repara em..."). A pergunta vai no título, na 1ª frase e no texto do 1º quadro, e é sempre respondida pelo texto bíblico. Comece por uma série só. Nos recortes do longo, o gancho segue o sorteio da Fórmula.
- **Fila de testes:**
  1. **Carrossel no Instagram:** 3 por semana durante 2 semanas, 6 a 8 quadros 4:5 (1080×1350), com trilha instrumental, em lista fechada ("As 7 frases de Jesus na cruz", uma por quadro) ou pergunta com resposta no fim. Gerado como as capas (HTML com as peças do `lib.js` e `capa.cjs`). Mede alcance, salvamentos e envios contra a mediana dos Reels.
  2. **"História completa" da Paixão, 10 a 20 min, só no YouTube:** as narrações que já existem (as 7 frases, quando Jesus morreu, depois da cruz, a ressurreição, "tu me amas?"), mais abertura nova, pontes narradas entre as partes e capítulos. A abertura e as pontes são roteiro novo e passam pelo Giovanni. Mede em 4 semanas contra os longos anteriores.

## A decidir (pergunte ao Giovanni antes de assumir)

- Se o padrão de som do `nomes-de-deus` (música composta, ~10,7 mil créditos por longo de 10 min) vira regra para todo episódio.
- A versão do longo no TikTok.
- Se Jesus pode aparecer em close na miniatura, e o critério de variar 2 itens por miniatura (os dois são critérios do Claude).
- Se o texto do gancho no 1º quadro fica (teste aberto desde 05/12/2026).
- A chave da API da OpenAI para o agente gerar a arte das capas sozinho (fila de decisões do MARK1).
