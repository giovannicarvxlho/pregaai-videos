#!/usr/bin/env python3
# Troca do gancho (24/12/2026): as frases 3 e 4 da narração de 21/12 ("Todo Natal a gente vê ela montada no presépio."
# e "Mas, se você ler Mateus devagar, a visita dos magos não é como você imagina.") saem, e entra uma frase só,
# "Os magos nem estavam lá.", gravada à parte com a mesma voz e os mesmos ajustes (gancho/narration.mp3, pelo narrar.py).
# O resto da narração não é regravado: só anda para trás.
#   python3 episodios/magos-casa/gancho/emenda.py <narration.mp3 de 21/12> <narration.tempos.json de 21/12>
# (os dois originais: `git show 2c39283:episodios/magos-casa/narration.mp3 > /tmp/n.mp3`, idem o .tempos.json)
# Grava episodios/magos-casa/narration.mp3 e narration.tempos.json; depois, `python3 tools/tempos.py episodios/magos-casa`.
import json, os, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(AQUI); SR = 44100
VELHAS = 'Todo Natal a gente vê ela montada no presépio.\nMas, se você ler Mateus devagar, a visita dos magos não é como você imagina.\n'
PAUSA = 0.6     # entre o fim da frase nova e "Primeiro," (a pausa que havia antes de "Primeiro,")


def ler(p):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']), np.float32).astype(np.float64)


def lufs(x):
    p = subprocess.run(['ffmpeg', '-v', 'info', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True)
    return float(p.stderr.decode().split('I:')[-1].split('LUFS')[0])


velho, tv = ler(sys.argv[1]), json.load(open(sys.argv[2], encoding='utf-8'))
novo, tn = ler(os.path.join(AQUI, 'narration.mp3')), json.load(open(os.path.join(AQUI, 'narration.tempos.json'), encoding='utf-8'))
a, an = tv['alinhamento'], tn['alinhamento']
i0 = tv['texto'].index(VELHAS); i1 = i0 + len(VELHAS)
ini, fim = a['character_start_times_seconds'], a['character_end_times_seconds']
t0 = ini[i0]                       # onde a frase antiga começava: a nova começa no mesmo instante
t1 = ini[i1]                       # início de "Primeiro,"
# a frase nova, sem o silêncio das pontas, no volume do começo da narração
letras = [k for k, c in enumerate(an['characters']) if c.strip()]
n0, n1 = an['character_start_times_seconds'][letras[0]], an['character_end_times_seconds'][letras[-1]]
fr = novo[int(max(0, n0 - 0.03) * SR):int((n1 + 0.12) * SR)].copy()
ref = velho[:int(ini[i0] * SR)]
fr *= 10 ** ((lufs(ref) - lufs(np.concatenate([fr] * 4))) / 20)
r = int(0.01 * SR); fr[:r] *= np.linspace(0, 1, r); fr[-r:] *= np.linspace(1, 0, r)
d = n1 - n0
cab = velho[:int(t0 * SR)].copy(); cab[-r:] *= np.linspace(1, 0, r)
cau = velho[int((t1 - PAUSA) * SR):].copy(); cau[:r] *= np.linspace(0, 1, r)
meio = np.zeros(int(round((d + 0.0) * SR)))
pos = int(0.03 * SR)               # a frase foi recortada 0,03 s antes da 1ª letra
junto = np.concatenate([cab, meio, cau]); p0 = len(cab) - pos
junto[p0:p0 + len(fr)] += fr
saida = os.path.join(EP, 'narration.mp3')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '128k', saida], input=junto.astype(np.float32).tobytes(), check=True)
# os tempos das letras: cabeça igual, frase nova a partir de t0, resto puxado para trás
anda = (t1 - PAUSA) - (t0 + d)
texto = tv['texto'][:i0] + tn['texto'].strip() + '\n' + tv['texto'][i1:]
chars = a['characters'][:i0] + list(tn['texto'].strip()) + ['\n'] + a['characters'][i1:]
k0 = letras[0]; nn = len(tn['texto'].strip())
si = [round(t0 + an['character_start_times_seconds'][k0 + k] - n0, 3) for k in range(nn)] + [round(t0 + d, 3)]
sf = [round(t0 + an['character_end_times_seconds'][k0 + k] - n0, 3) for k in range(nn)] + [round(t1 - anda, 3)]
out = {'texto': texto, 'alinhamento': {'characters': chars,
       'character_start_times_seconds': ini[:i0] + si + [round(x - anda, 3) for x in ini[i1:]],
       'character_end_times_seconds': fim[:i0] + sf + [round(x - anda, 3) for x in fim[i1:]]}}
assert len(out['texto']) == len(chars) == len(out['alinhamento']['character_start_times_seconds']) == len(out['alinhamento']['character_end_times_seconds'])
json.dump(out, open(os.path.join(EP, 'narration.tempos.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print(f'frase nova: {d:.2f} s, de {t0:.2f} a {t0 + d:.2f} s; o resto andou {anda:.2f} s para trás; narração com {len(junto) / SR:.2f} s')
