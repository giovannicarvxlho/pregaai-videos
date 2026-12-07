#!/usr/bin/env python3
# Som do curto 1 (recorte vertical do longo, layout foco), a partir da mixagem do longo (molde: jezabel-historia/som_curto.py):
#   node tools/corte.cjs episodios/pilatos-lavou-as-maos/corte.json      (out/<nome>.mp4 só com a voz e o mapa out/<nome>.corte.json)
#   python3 episodios/pilatos-lavou-as-maos/som_curto.py [nome-da-saida]  (padrão: pilatos-lavou-as-maos-curto-1-ig)
# Precisa de out/pilatos-lavou-as-maos-som-tiktok.wav (a mix do longo, sem perda; nos trechos do curto ela é igual à do
# YouTube, porque a versão do TikTok só troca a frase da pausa do app) e de out/pilatos-lavou-as-maos-fundo.wav (som.py
# --so-fundo: música e efeitos, no mesmo ganho da mix). A voz de cada trecho sai da mix menos o fundo, cortada seco nos
# mesmos pontos do vídeo (com 20 ms de rampa); o fundo é cortado nos mesmos pontos com 0,25 s de transição, para a música
# não pular. O cartão final é o trecho do cartão do longo, com o fundo dele.
# Grava out/<nome>-som.wav e troca o áudio do vídeo: out/<nome>.mp4 vira a versão com som, e a só com a voz fica em
# out/<nome>-sem-trilha.mp4.
import json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); OUT = os.path.join(RAIZ, 'out')
EP = os.path.basename(AQUI)
NOME = sys.argv[1] if len(sys.argv) > 1 else EP + '-curto-1-ig'
SR = 48000
db2 = lambda d: 10 ** (d / 20)

def ler(arq):
    cmd = ['ffmpeg', '-v', 'error', '-i', arq, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.check_output(cmd), np.float32).reshape(-1, 2).astype(np.float64)

mapa = json.load(open(os.path.join(OUT, NOME + '.corte.json'), encoding='utf-8'))
trechos = mapa['trechos']
mix_l, fundo_l = ler(os.path.join(OUT, EP + '-som-tiktok.wav')), ler(os.path.join(OUT, EP + '-fundo.wav'))
n = min(len(mix_l), len(fundo_l)); voz_l = mix_l[:n] - fundo_l[:n]; fundo_l = fundo_l[:n]
tot = int(round(sum(b - a for a, b in trechos) * SR))
voz, fundo = np.zeros((tot, 2)), np.zeros((tot + int(0.5 * SR), 2))
X = int(0.25 * SR)       # transição do fundo entre trechos
F = int(0.02 * SR)       # rampa da voz em cada corte

def rampa(m, sobe=True):
    r = np.sin(np.linspace(0, np.pi / 2, m)) ** 2
    return (r if sobe else r[::-1])[:, None]

def pega(x, i0, m):
    # trecho de x a partir da amostra i0 (antes do 0 ou depois do fim: silêncio)
    y = np.zeros((m, 2)); a, b = max(0, i0), min(len(x), i0 + m)
    if b > a: y[a - i0:b - i0] = x[a:b]
    return y

o = 0
for k, (a, b) in enumerate(trechos):
    m = int(round((b - a) * SR)); i0 = int(round(a * SR))
    v = pega(voz_l, i0, m)
    v[:F] *= rampa(F); v[-F:] *= rampa(F, False)
    voz[o:o + m] += v
    # fundo: começa X antes (sobrepõe o fim do trecho anterior) e entra em rampa; sai em rampa X depois do fim
    pre = X if k > 0 else 0
    f = pega(fundo_l, i0 - pre, m + pre + (X if k + 1 < len(trechos) else 0))
    if pre: f[:pre] *= rampa(pre)
    if k + 1 < len(trechos): f[-X:] *= rampa(X, False)
    fundo[o - pre:o - pre + len(f)] += f
    o += m
fundo = fundo[:tot]
# o 1º trecho começa no quadro 0 do longo: sem rampa de entrada (o golpe do 1º quadro fica)

mix = voz + fundo
# conferência sem ouvir: em cada trecho, o nível da voz e do fundo onde há fala (dB de RMS) e a diferença
o2 = 0
for (a2, b2) in trechos:
    m2 = int(round((b2 - a2) * SR)); v2, f2 = voz[o2:o2 + m2], fundo[o2:o2 + m2]
    if np.abs(v2).max() > 1e-3:
        h = 960; nb = len(v2) // h; ev = np.sqrt((v2[:nb * h] ** 2).mean(1).reshape(nb, h).mean(1)); ef = np.sqrt((f2[:nb * h] ** 2).mean(1).reshape(nb, h).mean(1))
        j = ev > ev.max() * 0.2; dv, df = 20 * np.log10(np.sqrt((ev[j] ** 2).mean())), 20 * np.log10(np.sqrt((ef[j] ** 2).mean()) + 1e-9)
        print(f'  {o2 / SR:5.1f} s (origem {a2:6.1f}): voz {dv:6.1f} dB, fundo {df:6.1f} dB, voz acima do fundo {dv - df:5.1f} dB')
    o2 += m2
# saltos nos cortes: a maior diferença entre amostras vizinhas em volta de cada corte, contra a do resto do áudio
d = np.abs(np.diff(mix, axis=0)).max(1); o2 = 0; base = np.percentile(d, 99.9)
for (a2, b2) in trechos[:-1]:
    o2 += int(round((b2 - a2) * SR)); j = d[max(0, o2 - 240):o2 + 240].max()
    print(f'  corte em {o2 / SR:5.2f} s: salto máx {j:.4f} (p99,9 do áudio {base:.4f})')
# fim: o som some no último 1,2 s do cartão
r = int(1.2 * SR); mix[-r:] *= rampa(r, False)

def gravar(x, arq):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', arq], input=x.astype(np.float32).tobytes(), check=True)
def medir(arq):
    med = subprocess.run(['ffmpeg', '-hide_banner', '-i', arq, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', med)[-1])
# nível: -14 LUFS integrados, pico até -1,6 dBFS (amostra; o pico real fica abaixo de -1)
tmp = os.path.join(OUT, NOME + '-som.wav'); gravar(mix, tmp)
mix = mix * db2(-14.0 - medir(tmp)[0])
pk = np.abs(mix).max(); teto = db2(-1.6)
if pk > teto:   # limitador simples: só nos picos que passam do teto
    h = 240; nb = len(mix) // h; env = np.abs(mix[: nb * h]).reshape(nb, h, 2).max((1, 2)); g = np.minimum(1, teto / np.maximum(env, 1e-9))
    g = np.minimum.reduce([np.roll(g, s) for s in range(-3, 2)]); g = np.convolve(g, np.ones(9) / 9, mode='same')
    g = np.concatenate([np.repeat(g, h), np.full(len(mix) - nb * h, g[-1])]); mix = np.clip(mix * g[:, None], -teto, teto)
gravar(mix, tmp)
I, P = medir(tmp)
print(f'{os.path.relpath(tmp, RAIZ)}: {len(mix) / SR:.2f} s, {I:.1f} LUFS, pico {P:.1f} dBFS')
mp4 = os.path.join(OUT, NOME + '.mp4'); seco = os.path.join(OUT, NOME + '-sem-trilha.mp4')
if os.path.exists(mp4):
    if not os.path.exists(seco) or os.path.getmtime(mp4) > os.path.getmtime(seco) + 1:
        os.replace(mp4, seco)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', seco, '-i', tmp, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4], check=True)
    print(os.path.relpath(mp4, RAIZ))
