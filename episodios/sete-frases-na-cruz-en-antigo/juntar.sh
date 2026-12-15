# Monta o longo das 7 frases em inglês na animação antiga, com a chamada do app no estilo novo:
#   1. render da animação antiga inteira (este episódio)
#   2. render, do estilo novo (episodios/sete-frases-na-cruz-en), só da pausa do app (frases 71 e 72) e do fim
#      (frase 126, a pessoa no sofá com o app, e a tela final com os dois selos). A pausa sai de uma cópia temporária
#      do estilo novo (pausa.cjs) que congela o último quadro da animação antiga, não o do bloco 6 novo.
#   3. emenda quadro a quadro (a narração e os tempos são os mesmos nos dois) -> out/sete-frases-na-cruz-en-antigo.mp4
#   bash episodios/sete-frases-na-cruz-en-antigo/juntar.sh       (o som vem depois: som.py deste episódio)
set -e
cd "$(dirname "$0")/../.."
A=sete-frases-na-cruz-en-antigo
B=sete-frases-na-cruz-en
FPS=30
# Quadros (30 fps) onde entra o estilo novo: de at(71) = 300,87 s a at(73) = 312,95 s, e de at(126) = 499,51 s ao fim.
P0=9027; P1=9389; F0=14986
FIM=$(node -e "const fs=require('fs');eval(fs.readFileSync('episodios/$A/data.js','utf8').replace(/const /g,'var '));console.log(Math.round(DURATION*$FPS))")
t() { node -e "console.log(($1/$FPS).toFixed(6).replace(/0+\$/,''))"; }
[ -f out/$A-so-antigo.mp4 ] || { bash build.sh $A && mv out/$A.mp4 out/$A-so-antigo.mp4; }
TP0=$(t $P0); TP1=$(t $P1); TF0=$(t $F0)
if [ ! -f "out/$A-pausa-$TP0.mp4" ]; then
  node episodios/$A/pausa.cjs
  T0=$TP0 T1=$TP1 bash build.sh $A-pausa
  rm -r episodios/$A-pausa
fi
[ -f "out/$B-$TF0.mp4" ] || T0=$TF0 T1=$(t $FIM) bash build.sh $B
# Cada trecho é codificado à parte e os quatro são emendados sem recodificar: um filtro só, com a mesma entrada
# usada duas vezes, guardava os quadros na memória até o processo ser morto.
D=out/$A-trechos; mkdir -p $D
V="-c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -profile:v high -level 4.2 -r $FPS -an"
trecho() { ffmpeg -v error -y -i "$1" -vf "trim=start_frame=$2:end_frame=$3,setpts=PTS-STARTPTS" $V "$D/$4.mp4"; }
trecho out/$A-so-antigo.mp4 0 $P0 1
trecho "out/$A-pausa-$TP0.mp4" 0 $((P1 - P0)) 2
trecho out/$A-so-antigo.mp4 $P1 $F0 3
trecho "out/$B-$TF0.mp4" 0 $((FIM - F0)) 4
printf "file '%s'\n" 1.mp4 2.mp4 3.mp4 4.mp4 > $D/lista.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/lista.txt -i out/$A-so-antigo.mp4 -map 0:v -map 1:a -c copy -movflags +faststart out/$A.mp4
rm -r $D
ls -la out/$A.mp4
