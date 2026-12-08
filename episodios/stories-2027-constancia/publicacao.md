# Publicação: "2027 não precisa ser igual" (o Mateus e o PregaAI)

Instagram só: o Reel no feed e os 4 stories no destaque. Data: a definir pelo Giovanni (ele falou em 2026-12-09).

Arquivos (pasta `instagram/` do pacote):
- `reel.mp4`: o vídeo inteiro, ~52 s, para o feed.
- `story-1.mp4` a `story-4.mp4`: o mesmo vídeo cortado entre as partes (18 s, 12 s, 9 s e 13 s).
- `destaque-capa.jpg`: capa do destaque (peixe branco no azul da marca).
- `reel-capa.jpg`: quando a arte do GPT chegar (prompt em `curto-1-capa-arte.prompt.txt`). Sem ela, escolher no app o quadro do calendário de 2027.

## Reel (feed)

**Legenda**
```
Ele prometeu ler a Bíblia todo dia. Em março, o marcador ainda estava em Gênesis 3.

Se você também abre a Bíblia e não sabe por onde seguir, o PregaAI monta um plano de leitura sob medida: você diz quanto tempo tem por dia, e ele organiza o que ler. Cada dia concluído ganha um peixe no aquário.

E no culto, é só gravar a pregação: o app devolve o texto base, os pontos principais e como aplicar na semana.

"A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho." Salmos 119:105 (NVI)

Manda pra quem também prometeu ler a Bíblia em 2026. 👇

Link na bio. No iPhone: app.pregaai.com

#bíblia #devocional #planodeleitura #fé #cristão

Google Play e o logotipo do Google Play são marcas da Google LLC.
```

**Configurações:** "Informação de IA" ligado (a narração é voz de IA; regra da conta nova desde 2026-12-02). "Compartilhar no feed" ligado. A música é a trilha do próprio vídeo (ElevenLabs Music): não somar música do Instagram por cima. Link da bio: `pregaai.com/?utm_source=instagram&utm_medium=bio`.

**Comentário do perfil no lançamento:**
```
Quer testar? No Android, procura PregaAI na Google Play. No iPhone, abre app.pregaai.com no Safari.
```

## Stories e destaque

1. Postar os 4 stories em ordem, no mesmo dia, depois do Reel.
2. No **story 4**, colocar o adesivo de **link** no espaço livre do cartão final, logo abaixo de "No iPhone: app.pregaai.com", com o endereço `pregaai.com/?utm_source=instagram&utm_medium=destaque` e o texto "Baixar o app". No Android, esse link abre a Play direto (pregaai-site#5).
3. Criar o destaque com os 4 stories. Nome sugerido: **COMO FUNCIONA** (até 15 letras). Capa: `destaque-capa.jpg`.
4. Ligar "Informação de IA" em cada story, se o app oferecer.

**Contra registrado:** a fala diz "2026" e "2027". Postado em dezembro, "Em 2027, ele mudou" fala de um ano que ainda não começou; no destaque, o vídeo envelhece em 2028. Refazer em dezembro de 2027.

## O que medir (7 dias)
- Stories: por story, avanços, saídas e respostas; no 4, cliques no link (Insights do story). A taxa de saída no story 1 diz se o vídeo de produto segura sem o gancho bíblico.
- Reel: taxa de pulo e envios por alcance, contra os Reels de histórias.
- Negócio: aberturas de `utm_medium=destaque` (tabela `analytics_events`, `site_visita`) e contas novas com "Instagram" no "Como você conheceu".

## Conferência

| Trecho | Fonte |
|---|---|
| plano montado a partir do tempo por dia, com Leitura, Meditação e Oração | app: onboarding e plano (`docs/pregaai-funcionalidades-para-influencer.md`, seções 3 e 8, repo `pregaai`) |
| um peixe por dia no aquário; "Peixe diário conquistado", "Uma semana no aquário", "Um mês com Deus" | `src/components/ui/streak/StreakAquariumCard.tsx` |
| gravação do culto com resumo: texto base, pontos principais, aplicação, e transcrição | `src/screens/sermons/ListenerDetailScreen.tsx` (funciona também na web) |
| "A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho." | Salmos 119:105 (NVI) |
| nada de "grátis" nem número de resultado | `PRODUCT.md` do repo `pregaai` |
