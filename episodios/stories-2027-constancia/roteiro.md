# Stories: "2027 não precisa ser igual" (o Mateus e o PregaAI)

**Status: v3 aprovada pelo Giovanni em 2026-12-08 ("isso legal")**, depois de ver a v2 produzida: a meta passa a ser a Bíblia inteira, o texto fica só no plano de leitura e o gravador de culto vai num vídeo à parte ("aí fazemos um vídeo à parte sobre a funcionalidade de gravar pregações"). Na v2, a marca soou diferente dos outros vídeos; na v3 ela vem como "aplicativo Prega aí", o molde dos vídeos em que soou bem.
(v2, 2026-12-08: gancho trocado para a pergunta-paradoxo, pedido do Giovanni: "o mesmo gancho que entendemos ser o que retém melhor nos reels".)

## Aposta
- **Gancho:** "O Mateus prometeu ler a Bíblia inteira em 2026. Então por que, em março, ele ainda tava em Gênesis três?" (tipo: pergunta-paradoxo, o molde das tentações, que teve o menor pulo do Instagram desde 09/11, 39,5%, e da leitura 32 do MARK1)
- **Origem do tema:** outra (pedido do Giovanni, 2026-12-08: divulgar as funcionalidades do app nos destaques do Instagram e no feed)
- **O que muda em relação ao último vídeo do mesmo formato:** primeiro vídeo do canal que é sobre o app, não sobre uma história bíblica; personagem de hoje, não bíblico.
- **Previsão (stories, 7 dias):** sem base no canal (primeiro destaque da conta); a medir: toques para avançar, saídas e cliques no link por story. Confiança: baixa
- **Previsão (Reel, 48 h):** a preencher no MARK1. Confiança: baixa
- **Curtos:** uma saída só, cortada em 3 stories; não há teste de tipo de gancho.
- **Para quem a pessoa manda:** o amigo da igreja que também larga o plano de leitura todo ano.
- **Momento para mandar a alguém:** "Então por que, em março, ele ainda tava em Gênesis três?"
- **Se errar, o que isso ensina:** se a maioria sai no story 1, vídeo de produto não segura sem o gancho bíblico; se passa do 1 e não clica no 3, o problema é a chamada ou o link.

## Formato
- 1080×1920, cena desenhada em 9:16 (não é recorte de longo), legenda em Anton no padrão dos curtos.
- **Uma narração, duas saídas:** o Reel inteiro para o feed (~55 a 60 s com o cartão final, dentro da regra de 50 a 60 s) e o mesmo vídeo cortado em 4 stories, um por parte, para o destaque. Cada story fica com 10 a 20 s (o Instagram aceita até 60 s por story).
- Stories: nada importante nos 250 px de cima (barra de progresso e perfil) nem nos ~300 px de baixo (campo de resposta). No story 4, um espaço vazio no miolo para o adesivo de link, colocado no app.

## Para ler e validar (v3)

**Story 1. 2026**
O Mateus prometeu ler a Bíblia inteira em 2026. Então por que, em março, ele ainda tava em Gênesis três? Ele abria numa página qualquer e não sabia por onde seguir. Em 2027, ele vai fazer diferente.

**Story 2. O plano**
Ele contou pro aplicativo Prega aí que tinha quinze minutos por dia e queria ler a Bíblia inteira no ano. E ganhou um plano só pra ele: uns três capítulos por dia. Cada dia lido, a ofensiva cresce e aparece um peixe novo no aquário. A meta é chegar em dezembro tendo lido do Gênesis ao Apocalipse.

**Story 3. Você**
Se 2026 foi assim pra você, 2027 não precisa ser. Baixa o aplicativo Prega aí e monta o seu plano.
*(cartão final: logo, "Faça seu plano sob medida", selo da Google Play, "No iPhone: app.pregaai.com")*

**Texto do 1º quadro (teste em curso):** "POR QUE ELE PAROU EM GÊNESIS 3?"

Fala de 43 s; com `SPEED = 1.05` (e não 1,2, que deixaria o Reel abaixo de 50 s), o gancho falado termina em 6,9 s e o Reel tem 50,2 s.

## O que cada frase promete e onde está no app (conferido no código do `pregaai` em 2026-12-08)
- "Contou pro aplicativo Prega aí que tinha quinze minutos por dia e queria ler a Bíblia inteira no ano... ganhou um plano só pra ele": onboarding em conversa (minutos por dia e o pedido da pessoa); a IA gera o plano (`docs/pregaai-funcionalidades-para-influencer.md`, seções 3 e 8). O app já mostra o pedido de terminar a Bíblia em um ano na demo do onboarding (`DemoScreen.tsx`: "365 dias", 1.189 capítulos dão pouco mais de 3 por dia).
- "A ofensiva cresce e aparece um peixe novo no aquário": `StreakAquariumCard.tsx` (ofensiva é o termo do app).
- "A meta é chegar em dezembro...": é a meta do personagem, não um resultado do app.
- Nada promete "grátis" nem número de resultado (regra do `PRODUCT.md`).

## Plano visual (v3)
- Mateus no boneco articulado (`boneco-lib.js`), roupa de hoje, mãos sem dedos.
- S1: o réveillon de 2026 com a Bíblia levantada; a Bíblia empoeirada com a fita em "GÊNESIS 3" e o calendário virando até março; ele folheando sem rumo; a folha de 2026 cai, entra 2027 e a Bíblia limpa.
- S2: o celular em close com as telas do app redesenhadas no traço (branco, azul `#2383E2`): a conversa, o plano de 365 dias com Gênesis 1 a 3 no Dia 1, o aquário da ofensiva ganhando peixes; depois, o caminho do GÊNESIS à bandeira do APOCALIPSE, com o calendário de dezembro de 2027.
- S3: Mateus olha para a câmera; cartão final.

## 10 aberturas candidatas (nota: a + b + c, de 0 a 3 cada)
v2: escolhida a pergunta-paradoxo, "O Mateus prometeu ler a Bíblia todo dia. Então por que, em março, o marcador ainda tava em Gênesis três?" (a1 b3 c3 = 7; a rubrica dá pouco em (a) a esta forma, como nas tentações). A 2ª frase começa a responder: "Ele abria numa página qualquer e não sabia por onde seguir."
1. "Março de 2026, e o marcador da Bíblia do Mateus ainda tá em Gênesis três. Ele tinha prometido ler todo dia." (a3 b3 c2 = 8) escolhida na v1
2. "No domingo, o pastor pregou uma mensagem que mexeu com o Mateus. Na segunda, ele não lembrava nem do versículo." (a2 b3 c2 = 7)
3. "Quantos dias você abriu a Bíblia em 2026? O Mateus parou em Gênesis três." (a2 b2 c2 = 6)
4. "O Mateus começou o ano com um plano de leitura. Durou nove dias." (a1 b3 c2 = 6)
5. "Todo ano, o Mateus prometia ler a Bíblia inteira. Todo ano, parava em Levítico." (a1 b3 c1 = 5)
6. "Gênesis três. Foi até aí que o Mateus chegou em 2026." (a3 b1 c1 = 5)
7. "Esse é o Mateus, e esse foi o devocional dele em 2026: nenhum." (a1 b2 c1 = 4)
8. "Ele anotava a pregação no celular. Depois, nunca mais abria a nota." (a2 b2 c1 = 5)
9. "Por que o seu plano de leitura morre em março?" (a1 b0 c3 = 4)
10. "Em 2027, o Mateus ganhou um aquário. Ele não comprou nenhum peixe." (a3 b1 c3 = 7; entrega o app cedo demais)
