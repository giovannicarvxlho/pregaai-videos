# Versão de Ano Novo do longo das 7 frases em inglês: o mesmo vídeo pronto (com som), só com a tela final trocada pelo
# cartão de 2027 (cartao2027.cjs). Sem narração nova e sem remixar: o áudio sai do vídeo original, copiado.
#   bash episodios/sete-frases-na-cruz-en-antigo/ano-novo.sh <video-original.mp4> <saida.mp4>
set -e
cd "$(dirname "$0")/../.."
ORIG=${1:?uso: ano-novo.sh <video-original.mp4> <saida.mp4>}
OUT=${2:?uso: ano-novo.sh <video-original.mp4> <saida.mp4>}
P=sete-frases-na-cruz-en-antigo-2027
FPS=30
# O cartão entra em AUDIO_END + 0,2 = 505,48 s; a troca começa no quadro 15150 (505,00 s), ainda na cena do sofá, que é
# a mesma nos dois, para a emenda cair num quadro igual.
Q0=15150
node episodios/sete-frases-na-cruz-en-antigo/cartao2027.cjs
T0=$(node -e "console.log($Q0/$FPS)")
T1=$(node -e "const fs=require('fs');eval(fs.readFileSync('episodios/$P/data.js','utf8').replace(/const /g,'var '));console.log(DURATION)")
T0=$T0 T1=$T1 bash build.sh $P
FIM="out/$P-$T0.mp4"
ffmpeg -v error -y -i "$ORIG" -i "$FIM" -filter_complex \
  "[0:v]trim=end_frame=$Q0,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0[v]" \
  -map "[v]" -map 0:a -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -profile:v high -level 4.2 -r $FPS \
  -c:a copy -shortest -movflags +faststart "$OUT"
rm -r "episodios/$P" "$FIM"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
