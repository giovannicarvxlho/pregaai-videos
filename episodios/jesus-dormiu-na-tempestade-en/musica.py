#!/usr/bin/env python3
# Música do longo em inglês: as peças da ElevenLabs Music compostas para a versão em português
# (jesus-dormiu-na-tempestade/sons/), sem gerar nada novo (sem crédito). Cada seção de cada peça começava na frase em
# que a cena muda; aqui cada seção é esticada ou encolhida (ffmpeg atempo, sem mudar a altura) para caber no mesmo
# trecho da narração em inglês, que tem as mesmas frases (1:1, menos o pedido de inscrição do fim, que não existe aqui).
# Grava sons/<peça>.mp3 e sons/<peça>.json (com o inicio_no_video do inglês), que o som.py lê.
#   python3 episodios/jesus-dormiu-na-tempestade-en/musica.py
import json, os, re, subprocess
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
PT = os.path.join(os.path.dirname(AQUI), 'jesus-dormiu-na-tempestade')
SONS = os.path.join(AQUI, 'sons'); os.makedirs(SONS, exist_ok=True)
SR = 48000


def dados(pasta):
    src = open(os.path.join(pasta, 'data.js'), encoding='utf-8').read()
    segs = [tuple(map(float, re.match(r'\s*\[([\d.]+),\s*([\d.]+)', l).groups())) for l in src.split('\n') if l.strip().startswith('[') and "'" in l]
    fim = float(re.search(r'const AUDIO_END = ([\d.]+)', src).group(1))
    dur = float(re.search(r'const DURATION = ([\d.]+)', src).group(1))
    return segs, fim, dur


sp, fp, dp = dados(PT)
se, fe, de = dados(AQUI)
n = len(se)  # o português tem uma frase a mais no fim (a inscrição), que fica de fora
X, Y = [0.0], [0.0]
for i in range(n):
    X += [sp[i][0], sp[i][1]]; Y += [se[i][0], se[i][1]]
X += [fp + 0.2, dp + 30]; Y += [fe + 0.2, de + 30]
mapa = lambda t: float(np.interp(t, X, Y))


def pcm(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2)


def tempo(x, fator):
    """muda a duração por fator (>1 acelera), sem mudar a altura"""
    if abs(fator - 1) < 0.005: return x
    f, cad = fator, []
    while f > 2: cad.append('atempo=2'); f /= 2
    while f < 0.5: cad.append('atempo=0.5'); f /= 0.5
    cad.append(f'atempo={f:.5f}')
    out = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', ','.join(cad), '-f', 'f32le', '-'],
                         input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(out, np.float32).reshape(-1, 2)


for f in sorted(os.listdir(os.path.join(PT, 'sons'))):
    if not f.endswith('.json'): continue
    nome = f[:-5]
    js = json.load(open(os.path.join(PT, 'sons', f)))
    x = pcm(os.path.join(PT, 'sons', nome + '.mp3'))
    t0 = js['inicio_no_video']; ini_en = mapa(t0)
    partes, a, log = [], t0, []
    secs = js['composition_plan']['sections']
    for k, s in enumerate(secs):
        b = a + s['duration_ms'] / 1000
        ia, ib = int((a - t0) * SR), (int((b - t0) * SR) if k < len(secs) - 1 else len(x))
        pedaco = x[ia:ib]
        dur_pt = len(pedaco) / SR
        dur_en = (mapa(b) - mapa(a)) if k < len(secs) - 1 else dur_pt * (mapa(b) - mapa(a)) / (b - a)
        fator = dur_pt / max(dur_en, 0.05)
        if fator > 1.3:  # encolher muito acelera o andamento: corta o fim do trecho, com fusão de 0,6 s
            y = pedaco[:int(dur_en * SR)].copy(); m = min(len(y), int(0.6 * SR)); y[-m:] *= np.linspace(1, 0, m)[:, None]
        else:
            y = tempo(pedaco, fator)
        partes.append(y); log.append(f"{s['section_name']} {fator:.2f}")
        s['duration_ms'] = int(round(len(y) / SR * 1000))
        a = b
    y = np.concatenate(partes)
    js['inicio_no_video'] = round(ini_en, 2)
    js['origem'] = f'jesus-dormiu-na-tempestade/sons/{nome}.mp3, seções reajustadas ao tempo do inglês (musica.py)'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '192k', os.path.join(SONS, nome + '.mp3')],
                   input=y.astype(np.float32).tobytes(), check=True)
    json.dump(js, open(os.path.join(SONS, f), 'w'), ensure_ascii=False)
    print(f'{nome}: {t0:.2f} -> {ini_en:.2f} s · ' + ', '.join(log))
