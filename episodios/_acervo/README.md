# Acervo de trilhas livres

Músicas prontas, de uso livre, para compor a trilha dos vídeos sem gastar crédito da ElevenLabs. A regra de uso está no `AGENTS.md` ("Trilha e efeitos sonoros").

**As faixas ainda esperam o Giovanni ouvir** (22/12/2026). Foram escolhidas pelo gênero e pelo clima que a Biblioteca de Áudio informa e pela curva de volume medida, não de ouvido.

## Onde estão os mp3

Só os `.json` ficam no git. Os `.mp3` ficam fora, porque este repositório é público e os termos da Biblioteca de Áudio proíbem distribuir os arquivos de música separados do vídeo. Antes de usar, copie-os para `episodios/_acervo/sons/`:

- Na nuvem (conversas do projeto): `cp /mnt/project-files/trilhas-livres/*.mp3 episodios/_acervo/sons/`
- No computador do Giovanni: os arquivos estão em `C:\PregaAI\trilhas-livres\` (as 18 candidatas que ficaram de fora estão em `candidatas\`, com o nome original).

O `md5` de cada arquivo está no `.json` ao lado.

## Faixas

Todas da Biblioteca de Áudio do YouTube (YouTube Studio > Biblioteca de áudio), gênero "Trilha sonora de cinema", tipo de licença "Licença da Biblioteca de Áudio do YouTube" (atribuição não é necessária), baixadas em 2026-12-22 pelo canal PregaAI | Histórias da Bíblia.

| Arquivo | Faixa e artista | Duração |
|---|---|---|
| `tensao-a-hand-in-the-dark` | A Hand In The Dark, Underbelly & Ty Mayer | 2:45 |
| `tensao-hostile-planet` | Hostile Planet, Quincas Moreira | 6:45 |
| `tensao-in-battery` | In Battery, Density & Time | 3:04 |
| `tensao-missing-persons` | Missing Persons, Jeremy Blake | 3:35 |
| `tensao-risen` | Risen, Density & Time | 3:06 |
| `tristeza-curse-of-old` | Curse Of Old, Density & Time | 2:48 |
| `tristeza-hopeless` | Hopeless, Jimena Contreras | 4:12 |
| `tristeza-things-i-could-have-said` | Things I Could Have Said, Adam MacDougall | 4:04 |
| `triunfo-defying-gravity` | Defying Gravity, Density & Time | 3:34 |
| `triunfo-monument` | Monument, TrackTribe | 4:12 |
| `triunfo-scale-the-mountain` | Scale The Mountain, Density & Time | 2:58 |
| `espanto-crystalline` | Crystalline, Amulets | 2:48 |
| `espanto-gently-onwards` | Gently, Onwards, ELPHNT | 3:27 |
| `espanto-oceans-rivers-canyons` | Oceans, Rivers, Canyons, ELPHNT | 3:28 |
| `deserto-desert-planet` | Desert Planet, Quincas Moreira | 2:36 |

O clima é o prefixo do arquivo: `tensao`, `tristeza`, `triunfo`, `espanto` e `deserto` (ambiente de lugar). O clima que o YouTube informa, o nível médio (LUFS) e as seções (`baixo`, `corpo`, `cheio`: o volume de cada trecho em relação à mediana da faixa, em blocos de 5 s) estão no `.json`. `python3 tools/som_longo.py --pecas` lista as seções.

## Licença (conferida em 2026-12-22)

- Termos da Biblioteca de Áudio, lidos no YouTube Studio: as músicas "destinam-se exclusivamente ao uso nos vídeos e outros tipos de conteúdo criados por você" e podem ir em vídeo monetizado no YouTube. É proibido "disponibilizar, distribuir ou reproduzir os arquivos de música da biblioteca separadamente de vídeos e de conteúdo em que você tenha incorporado essas músicas".
- Ajuda do YouTube (support.google.com/youtube/answer/3376882): música baixada da Biblioteca de Áudio não recebe reivindicação do Content ID. Faixa com licença Creative Commons pede o crédito do artista na descrição; as deste acervo não são desse tipo.
- Os termos não citam Instagram, TikTok, Facebook nem X. O texto não limita o uso ao YouTube, mas a garantia contra reivindicação só vale lá.

## Fontes que ficaram de fora

- **Incompetech (Kevin MacLeod)** e **Scott Buckley**: CC BY 4.0, com crédito obrigatório, e as duas bibliotecas estão registradas no Content ID. As páginas dos autores dizem que vídeo sem o crédito na descrição recebe reivindicação, liberada depois por formulário. Short com mais de 1 min e reivindicação fica bloqueado, então o risco não compensa.
- **Pixabay Music**: sem crédito obrigatório, mas parte das faixas é registrada no Content ID pelos autores (ícone de escudo), e o próprio Pixabay avisa que faixa sem o escudo também pode ser reivindicada.

## Faixa nova

Baixe pelo YouTube Studio, só do tipo "Licença da Biblioteca de Áudio do YouTube", dê o nome `<clima>-<titulo>.mp3`, crie o `.json` ao lado com os mesmos campos dos outros (fonte, título, artista, licença, data, md5, seções), acrescente a linha na tabela e copie o mp3 para `/mnt/project-files/trilhas-livres/` e para `C:\PregaAI\trilhas-livres\`.
