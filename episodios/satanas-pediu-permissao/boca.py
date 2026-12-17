#!/usr/bin/env python3
# Completa o data.js deste episódio depois do tools/tempos.py --novo (só YouTube Shorts: a chamada já fecha na Google Play).
#   python3 episodios/satanas-pediu-permissao/boca.py        (só numpy e ffmpeg)
# 1. data.js: o boneco articulado (BONECO), o texto do gancho no 1º quadro (GANCHO), sem banner (CTA_CICLO) e a abertura
#    da boca medida na própria voz (BOCA, como no episodios/jezabel-detalhe/pausa.py).
import json, os, re, subprocess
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
    return (EXTRA_INI + "\n// Texto do gancho no 1º quadro (volta como teste desde 2026-12-05); o trecho entre * fica em azul.\nconst GANCHO = 'O DIABO TEM QUE PEDIR *PERMISSÃO*';\n"
            "// Sem o banner do app durante o vídeo (regra de 30/11/2026): a chamada fica na fala do fim e na tela final.\nconst CTA_CICLO = false;\n"
            "// Legenda dos curtos (Anton, maiúsculas, borda preta; regra de 01/12/2026), também neste curto nativo.\nconst LEGENDA_ANTON = true;\n"
            "// Este episódio usa o boneco articulado e as peças do boneco-lib.js.\nconst BONECO = true;\n"
            "// Abertura da boca (0 a 9) a cada 1/30 s, medida na própria narração: quem fala mexe a boca no ritmo da voz.\nconst BOCA = '" + b + "';\n")

src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read().split(EXTRA_INI)[0].rstrip() + '\n'
y = le(os.path.join(AQUI, 'narration.mp3'))
open(os.path.join(AQUI, 'data.js'), 'w', encoding='utf-8').write(src + extra(boca(y)))
print(f'data.js: narração {len(y) / SR:.2f} s')

