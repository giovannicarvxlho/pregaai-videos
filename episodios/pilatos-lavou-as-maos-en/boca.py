#!/usr/bin/env python3
# Completa o data.js deste episódio depois do tools/tempos.py --novo: liga o boneco articulado (BONECO), tira o banner
# (CTA_CICLO) e mede a abertura da boca na própria voz (BOCA), como no episodios/herodes-dois-anos/boca.py.
#   python3 episodios/pilatos-lavou-as-maos-en/boca.py        (só numpy e ffmpeg)
# Lê narration.mp3; enquanto só existe a prévia do gancho, lê partes/01.mp3.
import os, subprocess
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); SR = 44100
EXTRA_INI = '\n// ---- boca.py (não edite à mão daqui para baixo)'

def le(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).astype(np.float64)

def boca(y):
    m = 1 << (len(y) - 1).bit_length(); Y = np.fft.rfft(y, m); fr = np.fft.rfftfreq(m, 1 / SR)
    z = np.fft.irfft(Y * ((fr > 150) & (fr < 3800)), m)[:len(y)]; h = SR // 30
    e = np.sqrt((z[:len(z) // h * h] ** 2).reshape(-1, h).mean(1)); e = np.clip((e / np.percentile(e[e > 0], 96) - 0.10) / 0.75, 0, 1)
    return ''.join(str(int(round(v * 9))) for v in e)

def extra(b):
    return (EXTRA_INI + "\n// Sem o banner do app durante o vídeo (regra de 30/11/2026).\nconst CTA_CICLO = false;\n"
            "// Este episódio usa o boneco articulado e as peças do boneco-lib.js.\nconst BONECO = true;\n"
            "// Abertura da boca (0 a 9) a cada 1/30 s, medida na própria narração: quem fala mexe a boca no ritmo da voz.\nconst BOCA = '" + b + "';\n")

src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read().split(EXTRA_INI)[0].rstrip() + '\n'
audio = os.path.join(AQUI, 'narration.mp3')
if not os.path.exists(audio): audio = os.path.join(AQUI, 'partes', '01.mp3')
y = le(audio)
open(os.path.join(AQUI, 'data.js'), 'w', encoding='utf-8').write(src + extra(boca(y)))
print(f'data.js: narração {len(y) / SR:.2f} s ({os.path.basename(audio)})')
