#!/usr/bin/env python3
# Prepara a narração deste episódio de teste a partir da de episodios/morte-de-jezabel (a mesma voz, o mesmo texto):
# insere uma pausa depois de "E eles jogaram.", para a queda ter tempo de acontecer, desloca os tempos do data.js
# e mede a abertura da boca na própria voz (BOCA), que as cenas usam para quem fala mexer a boca no ritmo certo.
#   python3 episodios/jezabel-detalhe/pausa.py        (só numpy e ffmpeg)
import os, re, subprocess
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(AQUI, '..', 'morte-de-jezabel')
CORTE, PAUSA, SR = 28.57, 1.6, 44100
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', os.path.join(SRC, 'narration.mp3'), '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'])
x = np.frombuffer(raw, np.float32).astype(np.float64); k, f = int(CORTE * SR), int(0.03 * SR)
a, b = x[:k].copy(), x[k:].copy(); a[-f:] *= np.linspace(1, 0, f); b[:f] *= np.linspace(0, 1, f)
y = np.concatenate([a, np.zeros(int(PAUSA * SR)), b])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '160k', os.path.join(AQUI, 'narration.mp3')], input=y.astype(np.float32).tobytes(), check=True)
src = open(os.path.join(SRC, 'data.js'), encoding='utf-8').read()
desloca = lambda m: f"{float(m.group(0)) + PAUSA:.2f}" if float(m.group(0)) > CORTE else m.group(0)
linhas = []
for l in src.split('\n'):
    if l.strip().startswith('['):
        i, j = l.index("'"), l.rindex("'")
        l = re.sub(r'\d+\.\d+', desloca, l[:i]) + l[i:j + 1] + re.sub(r'\d+\.\d+', desloca, l[j + 1:])
    elif l.startswith('const AUDIO_END') or l.startswith('const DURATION'):
        l = re.sub(r'\d+\.\d+', desloca, l)
    linhas.append(l)
src = '\n'.join(linhas).replace('// Narração da ElevenLabs (Carlos, 46,45 s).', f'// Narração da ElevenLabs (Carlos, 46,45 s), com {PAUSA:.1f} s de pausa inserida depois de "E eles jogaram." (28,57 s) pelo pausa.py.'.replace('.', ',', 1))
# abertura da boca: energia da voz (150 a 3800 Hz) a cada 1/30 s, de 0 a 9
m = 1 << (len(y) - 1).bit_length(); Y = np.fft.rfft(y, m); fr = np.fft.rfftfreq(m, 1 / SR)
z = np.fft.irfft(Y * ((fr > 150) & (fr < 3800)), m)[:len(y)]; h = SR // 30
e = np.sqrt((z[:len(z) // h * h] ** 2).reshape(-1, h).mean(1)); e = np.clip((e / np.percentile(e[e > 0], 96) - 0.10) / 0.75, 0, 1)
src += "\n// Este episódio usa o boneco articulado e as peças do boneco-lib.js.\nconst BONECO = true;\n"
src += "\n// Abertura da boca (0 a 9) a cada 1/30 s, medida na própria narração: quem fala mexe a boca no ritmo da voz.\nconst BOCA = '" + ''.join(str(int(round(v * 9))) for v in e) + "';\n"
open(os.path.join(AQUI, 'data.js'), 'w', encoding='utf-8').write(src)
print(f'narração: {len(y) / SR:.2f} s; BOCA: {len(e)} quadros')
