#!/usr/bin/env python3
# Prepara a narração do longo em inglês "Why did Jesus sleep in the storm?" (cópia enxuta de
# jesus-dormiu-na-tempestade/preparar.py): a voz é da ElevenLabs (tools/narrar.py, voz Brian), com o tempo de cada letra
# devolvido pela API, então não há Whisper. Passos:
#   1. junta as partes (tools/juntar.py) e cria o data.js (tools/tempos.py --novo --longo);
#   2. insere as mesmas pausas do português depois das mesmas frases (as frases são 1:1) e desloca os tempos;
#   3. mede a abertura da boca na própria voz (BOCA), liga o boneco e tira o banner.
#   python3 episodios/jesus-dormiu-na-tempestade-en/preparar.py      (numpy e ffmpeg)
import json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
SR = 44100
# frase (índice do SEGS) -> segundos de silêncio depois dela
PAUSAS = {
    11: 0.5,   # "Let us cross to the other side.": o barco sai da praia
    23: 0.6,   # "Suddenly, a violent windstorm came up."
    46: 0.8,   # "Silence! Be still!": o vento para
    47: 0.4,   # "At once, the wind died down."
}



def pcm(p, sr):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(sr), '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).astype(np.float64)



subprocess.run([sys.executable, os.path.join(RAIZ, 'tools', 'juntar.py'), AQUI], check=True)
dj = os.path.join(AQUI, 'data.js')
if os.path.exists(dj):
    os.remove(dj)  # o tempos.py --novo não sobrescreve
subprocess.run([sys.executable, os.path.join(RAIZ, 'tools', 'tempos.py'), AQUI, '--novo', '--longo'], check=True)

src = open(dj, encoding='utf-8').read()
linhas = src.split('\n')
segs = [i for i, l in enumerate(linhas) if l.strip().startswith('[') and "'" in l]
ini_de = lambda k: float(re.match(r'\s*\[([\d.]+)', linhas[segs[k]]).group(1))
fim_de = lambda k: float(re.match(r'\s*\[([\d.]+),\s*([\d.]+)', linhas[segs[k]]).group(2))
x = pcm(os.path.join(AQUI, 'narration.mp3'), SR)
# o corte fica no trecho mais silencioso perto da fronteira entre as frases (até 0,35 s para cada lado): os tempos do
# fim de uma frase e do início da seguinte são estimados, e a pausa não pode cair no meio de uma palavra
q = int(0.02 * SR)
en = np.sqrt((x[:len(x) // q * q] ** 2).reshape(-1, q).mean(1))


def quieto(t):
    a, b = max(0, int((t - 0.35) / 0.02)), min(len(en), int((t + 0.35) / 0.02) + 1)
    return (a + int(np.argmin(en[a:b]))) * 0.02 + 0.01


cortes = [(quieto((fim_de(k) + ini_de(k + 1)) / 2), p) for k, p in sorted(PAUSAS.items())]


def desloca(v):
    return v + sum(p for c, p in cortes if v > c)

pedacos, ult = [], 0
for c, p in cortes:
    k = int(c * SR)
    pedacos += [x[ult:k].copy(), np.zeros(int(p * SR))]
    ult = k
pedacos.append(x[ult:])
y = np.concatenate(pedacos)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '192k',
                os.path.join(AQUI, 'narration.mp3')], input=y.astype(np.float32).tobytes(), check=True)

# os tempos de cada lado do corte vêm estimados: a frase de antes termina no máximo no corte, e a de depois começa
# no fim do silêncio inserido (sem isso, a 1ª palavra dela ficava parada dentro da pausa)
corte_de = dict(zip(sorted(PAUSAS), (c for c, p in cortes)))


def num_de(s):
    def num(m):
        v = float(m.group(0))
        if s in corte_de:
            v = min(v, corte_de[s])
        if s - 1 in corte_de:
            v = max(v, corte_de[s - 1] + 0.001)
        return f'{desloca(v):.2f}'
    return num


out = []
for l in linhas:
    if l.strip().startswith('[') and "'" in l:
        num = num_de(segs.index(len(out)))
        i, j = l.index("'"), l.rindex("'")
        l = re.sub(r'\d+\.\d+', num, l[:i]) + l[i:j + 1] + re.sub(r'\d+\.\d+', num, l[j + 1:])
    elif l.startswith('const AUDIO_END'):
        l = re.sub(r'\d+\.\d+', lambda m: f'{desloca(float(m.group(0))):.2f}', l, count=1)
    out.append(l)
src = '\n'.join(out)
src = src.replace('// Narração da ElevenLabs. Tempos de cada palavra devolvidos pela própria API (tools/tempos.py --novo);',
                  '// Narração da ElevenLabs (voz Brian), tempos devolvidos pela API, com pausas\n'
                  '// inseridas (' + ', '.join(f'{p:.1f} s depois da frase {k}'.replace('.', ',', 1) for k, p in sorted(PAUSAS.items())) + ');', 1)
fim_fala = float(re.search(r'const AUDIO_END = ([\d.]+)', src).group(1))
src = re.sub(r'const DURATION = [\d.]+;.*', f'const DURATION = {fim_fala + 6.0:.2f}; // fala + cartão final', src)

# boca: energia da voz (150 a 3800 Hz) a cada 1/30 s, de 0 a 9
m = 1 << (len(y) - 1).bit_length(); Y = np.fft.rfft(y, m); fr = np.fft.rfftfreq(m, 1 / SR)
z = np.fft.irfft(Y * ((fr > 150) & (fr < 3800)), m)[:len(y)]; h = SR // 30
e = np.sqrt((z[:len(z) // h * h] ** 2).reshape(-1, h).mean(1))
e = np.clip((e / np.percentile(e[e > 0], 96) - 0.10) / 0.75, 0, 1)
src += "\n// Este episódio usa o boneco articulado e as peças do boneco-lib.js.\nconst BONECO = true;\n"
src += "\n// Sem banner do app durante o vídeo (pedido do Giovanni em 2026-11-30).\nconst CTA_CICLO = false;\n"
src += "\n// Abertura da boca (0 a 9) a cada 1/30 s, medida na própria narração: quem fala mexe a boca no ritmo da voz.\nconst BOCA = '" + ''.join(str(int(round(v * 9))) for v in e) + "';\n"
open(dj, 'w', encoding='utf-8').write(src)
print(f'narração com pausas: {len(y) / SR:.2f} s; BOCA: {len(e)} quadros')
