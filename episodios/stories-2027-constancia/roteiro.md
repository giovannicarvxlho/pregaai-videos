# Stories: "2027 não precisa ser igual" (o Mateus e o PregaAI)

**Status: aguardando validação do Giovanni** (roteiro v1, 2026-12-08)

## Aposta
- **Gancho:** "Março de 2026, e o marcador da Bíblia do Mateus ainda tá em Gênesis três." (tipo: cena estranha, detalhe concreto)
- **Origem do tema:** outra (pedido do Giovanni, 2026-12-08: divulgar as funcionalidades do app nos destaques do Instagram e no feed)
- **O que muda em relação ao último vídeo do mesmo formato:** primeiro vídeo do canal que é sobre o app, não sobre uma história bíblica; personagem de hoje, não bíblico.
- **Previsão (stories, 7 dias):** sem base no canal (primeiro destaque da conta); a medir: toques para avançar, saídas e cliques no link por story. Confiança: baixa
- **Previsão (Reel, 48 h):** a preencher no MARK1. Confiança: baixa
- **Curtos:** uma saída só, cortada em 4 stories; não há teste de tipo de gancho.
- **Para quem a pessoa manda:** o amigo da igreja que também larga o plano de leitura todo ano.
- **Momento para mandar a alguém:** "Na segunda, ele não lembrava nem do versículo."
- **Se errar, o que isso ensina:** se a maioria sai no story 1, vídeo de produto não segura sem o gancho bíblico; se passa do 1 e não clica no 4, o problema é a chamada ou o link.

## Formato
- 1080×1920, cena desenhada em 9:16 (não é recorte de longo), legenda em Anton no padrão dos curtos.
- **Uma narração, duas saídas:** o Reel inteiro para o feed (~55 a 60 s com o cartão final, dentro da regra de 50 a 60 s) e o mesmo vídeo cortado em 4 stories, um por parte, para o destaque. Cada story fica com 10 a 20 s (o Instagram aceita até 60 s por story).
- Stories: nada importante nos 250 px de cima (barra de progresso e perfil) nem nos ~300 px de baixo (campo de resposta). No story 4, um espaço vazio no miolo para o adesivo de link, colocado no app.

## Para ler e validar

**Story 1. 2026**
Março de 2026, e o marcador da Bíblia do Mateus ainda tá em Gênesis três. Ele tinha prometido ler todo dia. No domingo, o pastor pregou uma mensagem que mexeu com ele. Na segunda, ele não lembrava nem do versículo. Em 2027, ele mudou duas coisas.

**Story 2. O plano**
A primeira: parou de escolher na hora o que ler. Contou pro Prega aí que tinha quinze minutos de manhã, e ganhou um plano só pra ele. Cada dia que termina, aparece um peixe novo no aquário. No fim de janeiro, a tela dizia: um mês com Deus.

**Story 3. O culto**
A segunda: no culto, ele aperta gravar. O Prega aí devolve o texto base, os pontos principais e como aplicar. Na segunda-feira, ele lembra.

**Story 4. Você**
Se 2026 foi assim pra você, 2027 não precisa ser. Baixa o Prega aí e monta o seu plano.
*(cartão final: logo, "Faça seu plano sob medida", selo da Google Play, "No iPhone: app.pregaai.com")*

**Texto do 1º quadro (teste em curso):** "POR QUE O PLANO MORRE EM MARÇO?"

~138 palavras; a conferir no `data.js` depois da narração (gancho falado até 7 s).

## O que cada frase promete e onde está no app (conferido no código do `pregaai` em 2026-12-08)
- "Contou pro Prega aí que tinha quinze minutos... ganhou um plano só pra ele": onboarding em conversa pergunta minutos por dia, dias da semana e componentes; a IA gera o plano (`docs/pregaai-funcionalidades-para-influencer.md`, seções 3 e 8).
- "Aparece um peixe novo no aquário" e "um mês com Deus": `StreakAquariumCard.tsx` (texto exato do app a partir de 30 dias).
- "Aperta gravar... texto base, pontos principais e como aplicar": `ListenerDetailScreen.tsx` (resumo com `passage`, `keyPoints`, `application`, mais a transcrição). Funciona também na web (iPhone). No plano grátis, a cota é de 60 min de gravação.
- Nada promete "grátis" nem número de resultado (regra do `PRODUCT.md`).

## Plano visual (sugestão)
- Mateus no boneco articulado (`boneco-lib.js`), roupa de hoje, mãos sem dedos.
- S1: a Bíblia na mesa com o marcador saindo das primeiras páginas, "GÊNESIS 3" na fita; o calendário de 2026 virando; o culto e, na segunda, ele coçando a cabeça.
- S2: o calendário vira 2027; o celular em close com as telas do app redesenhadas no traço (branco, azul `#2383E2`): a conversa do plano, a lista de dias, o aquário ganhando peixes.
- S3: o celular gravando no banco da igreja; a tela de resumo com os três blocos; na segunda, ele sorri.
- S4: Mateus olha para a câmera; cartão final.
- Efeitos: virar página, calendário, pop dos peixes, bolha, toque no botão de gravar.

## 10 aberturas candidatas (nota: a + b + c, de 0 a 3 cada)
1. "Março de 2026, e o marcador da Bíblia do Mateus ainda tá em Gênesis três. Ele tinha prometido ler todo dia." (a3 b3 c2 = 8) **escolhida**
2. "No domingo, o pastor pregou uma mensagem que mexeu com o Mateus. Na segunda, ele não lembrava nem do versículo." (a2 b3 c2 = 7)
3. "Quantos dias você abriu a Bíblia em 2026? O Mateus parou em Gênesis três." (a2 b2 c2 = 6)
4. "O Mateus começou o ano com um plano de leitura. Durou nove dias." (a1 b3 c2 = 6)
5. "Todo ano, o Mateus prometia ler a Bíblia inteira. Todo ano, parava em Levítico." (a1 b3 c1 = 5)
6. "Gênesis três. Foi até aí que o Mateus chegou em 2026." (a3 b1 c1 = 5)
7. "Esse é o Mateus, e esse foi o devocional dele em 2026: nenhum." (a1 b2 c1 = 4)
8. "Ele anotava a pregação no celular. Depois, nunca mais abria a nota." (a2 b2 c1 = 5)
9. "Por que o seu plano de leitura morre em março?" (a1 b0 c3 = 4)
10. "Em 2027, o Mateus ganhou um aquário. Ele não comprou nenhum peixe." (a3 b1 c3 = 7; entrega o app cedo demais)
