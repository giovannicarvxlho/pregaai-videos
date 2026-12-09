# Publicação: "2027 não precisa ser igual" (o Mateus e o PregaAI)

Instagram só: o Reel no feed e os 4 stories no destaque. Roteiro v3 (2026-12-08): só o plano de leitura; o gravador de culto vai num vídeo à parte. Data: a definir pelo Giovanni (ele falou em 2026-12-09).

Desde 2026-12-09 o app está na App Store (publicado nesse dia, versão 1.3.3): o cartão final traz o selo "Baixar na App Store" (o primeiro, regra da Apple) e o da Google Play, no lugar de "No iPhone: app.pregaai.com", com as linhas de marca da Apple e do Google no rodapé. No Drive: `Instagram/A postar/2026-12-08-stories-2027-constancia/`.

Arquivos (pasta `instagram/` do pacote):
- `reel.mp4`: o vídeo inteiro, 49 s, para o feed.
- `story-1.mp4` a `story-4.mp4`: o mesmo vídeo cortado entre as partes (14 s, 22 s, 5 s e 12 s). O story 4 é só o cartão do app, parado por mais 4 s, para o link não ficar por cima do vídeo (Giovanni, 2026-12-09: o adesivo de link não pode aparecer no vídeo inteiro).
- `destaque-capa.jpg`: capa do destaque (peixe branco no azul da marca).
- `reel-capa.jpg`: quando a arte do GPT chegar (prompt em `curto-1-capa-arte.prompt.txt`). Sem ela, escolher no app o quadro do calendário de 2027.

## Reel (feed)

**Legenda**
```
Ele prometeu ler a Bíblia inteira em 2026. Em março, ainda estava em Gênesis 3.

Se você também abre a Bíblia e não sabe por onde seguir, o PregaAI monta um plano de leitura sob medida: você diz quanto tempo tem por dia e o que quer ler, e ele organiza o resto. Dá para ler a Bíblia inteira em um ano, uns três capítulos por dia.

Cada dia lido, a ofensiva cresce e um peixe novo aparece no aquário.

"A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho." Salmos 119:105 (NVI)

Manda pra quem também prometeu ler a Bíblia inteira em 2026. 👇

Baixe na App Store ou na Google Play. Link na bio.

#bíblia #devocional #planodeleitura #fé #cristão

Apple e App Store são marcas da Apple Inc. Google Play e o logotipo do Google Play são marcas da Google LLC.
```

**Configurações:** "Informação de IA" ligado (a narração é voz de IA; regra da conta nova desde 2026-12-02). "Compartilhar no feed" ligado. A música é a trilha do próprio vídeo (ElevenLabs Music): não somar música do Instagram por cima. Link da bio: `pregaai.com/?utm_source=instagram&utm_medium=bio`.

**Comentário do perfil no lançamento:**
```
Quer testar? Procura PregaAI na App Store ou na Google Play.
```

## Stories e destaque

1. Postar os 4 stories em ordem, no mesmo dia, depois do Reel.
2. Só no **story 4**, colocar o adesivo de **link** no espaço livre do cartão, logo abaixo dos dois selos, com o endereço `pregaai.com/?utm_source=instagram&utm_medium=destaque` e o texto "Baixar o app". O site manda o Android para a Play e o iPhone para a App Store (conferido em 2026-12-09: `ct=instagram-destaque` na App Store, `referrer` com as UTMs na Play).
3. Criar o destaque com os 4 stories. Nome: **APP** (COMO FUNCIONA, com 13 letras, corre o risco de aparecer cortado embaixo do círculo). Capa: `destaque-capa.jpg`.
4. Ligar "Informação de IA" em cada story, se o app oferecer.

**Contra registrado:** a fala diz "2026" e "2027"; no destaque, o vídeo envelhece em 2028. Refazer em dezembro de 2027. (Na v3 a fala está no futuro, "em 2027, ele vai fazer diferente", e não fala mais de um ano que ainda não começou.)

## O que medir (7 dias)
- Stories: por story, avanços, saídas e respostas; no 4, cliques no link (Insights do story). A taxa de saída no story 1 diz se o vídeo de produto segura sem o gancho bíblico.
- Reel: taxa de pulo e envios por alcance, contra os Reels de histórias.
- Negócio: aberturas de `utm_medium=destaque` (tabela `analytics_events`, `site_visita`) e contas novas com "Instagram" no "Como você conheceu".

## Conferência

| Trecho | Fonte |
|---|---|
| plano montado a partir do tempo por dia e do que a pessoa pede, inclusive a Bíblia inteira em um ano | app: onboarding em conversa e a demo do plano cronológico ("365 dias", pouco mais de 3 capítulos por dia; `src/screens/onboarding/screens/DemoScreen.tsx`, repo `pregaai`) |
| um peixe por dia no aquário e a ofensiva; "Conquiste seu primeiro peixe hoje", "Peixe diário conquistado", "Uma semana no aquário" | `src/components/ui/streak/StreakAquariumCard.tsx` |
| "A tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho." | Salmos 119:105 (NVI) |
| nada de "grátis" nem número de resultado | `PRODUCT.md` do repo `pregaai` |
