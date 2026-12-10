#!/usr/bin/env python3
# Versão do TikTok e do Instagram do longo (molde: pedro-negou-jesus/instagram.py; sai em out/nova-jerusalem-tiktok.mp4,
# que o pacote.py usa nas duas redes): "O link tá na bio." no lugar de
# "O link tá na descrição." nas duas vezes (frases 41 e 78), com a frase recortada da pausa da tempestade (mesma voz,
# sem crédito novo). As cenas não escrevem "descrição" (o bloco 6 mostra só o ícone do link), então mudam só a voz e a
# legenda.
#   python3 episodios/nova-jerusalem/instagram.py
# Grava out/nj/ig/voz.wav, out/nj/ig/data.js e out/nj/ig/scenes.js; renderiza só as duas janelas (build.sh com T0/T1);
# cola as janelas e a voz nova sobre out/nova-jerusalem-sem-trilha.mp4 -> out/nova-jerusalem-ig-sem-trilha.mp4. Depois:
#   VIDEO_VOZ=out/nova-jerusalem-ig-sem-trilha.mp4 SOM_SAIDA=out/nova-jerusalem-tiktok.mp4 python3 episodios/nova-jerusalem/som.py
import json, math, os, re, shutil, subprocess
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(AQUI)); EP = os.path.basename(AQUI)
TP = os.path.join(R, 'episodios', 'jesus-dormiu-na-tempestade', 'pausa-tiktok')
IG = os.path.join(R, 'out', 'nj', 'ig'); os.makedirs(IG, exist_ok=True)
SR, FPS = 48000, 30
FRASES = (41, 78)
VELHA, NOVA = 'O link tá na descrição.', 'O link tá na bio.'

def pcm(p, ch=2):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-ar', str(SR), '-ac', str(ch), '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).astype(np.float64).reshape(-1, ch)
def quieto(x, a, b):
    """O instante mais quieto entre a e b (janelas de 10 ms)."""
    h = SR // 100; i0, i1 = int(a * SR), int(b * SR); seg = x[i0:i1 - (i1 - i0) % h]
    if seg.ndim > 1: seg = seg.mean(1)
    en = np.sqrt((seg ** 2).reshape(-1, h).mean(1)); return (i0 + int(np.argmin(en)) * h + h // 2) / SR
rms = lambda x: np.sqrt((x ** 2).mean())

# os tempos do episódio
src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
linhas = src.split('\n')
segs = [(i, float(m.group(1)), float(m.group(2))) for i, l in enumerate(linhas) for m in [re.match(r"\s*\[([\d.]+), ([\d.]+), '", l)] if m]
AUDIO_END = float(re.search(r'const AUDIO_END = ([\d.]+)', src).group(1))

# a frase nova, da pausa da tempestade
tk = pcm(os.path.join(TP, 'narration.mp3'), 1)[:, 0]
a = json.load(open(os.path.join(TP, 'narration.tempos.json')))['alinhamento']
txt, s, e = ''.join(a['characters']), a['character_start_times_seconds'], a['character_end_times_seconds']
i = txt.index(NOVA); k = i + len(NOVA) - 1
pal = [s[i + m.start()] - s[i] for m in re.finditer(r'\S+', NOVA)]     # início de cada palavra, contado da 1ª
st = quieto(tk, s[i] - 0.25, s[i] - 0.02); et = quieto(tk, e[k - 1] + 0.03, e[k - 1] + 0.25)
clip0 = tk[int(st * SR):int(et * SR)]; lead = s[i] - st

v = pcm(os.path.join(R, 'out', EP + '-sem-trilha.mp4')); mono = v.mean(1); nv = v.copy()
janelas = []
for f in FRASES:
    li, ini0, fim0 = segs[f]
    assert VELHA in linhas[li], (f, linhas[li])
    ant = segs[f - 1][2]; prox = segs[f + 1][1] if f + 1 < len(segs) else AUDIO_END + 0.5
    # a janela começa no silêncio antes da frase, antes do respiro que vem com a frase nova (a pausa entre 40 e 41 é curta)
    A = quieto(mono, ant + 0.02, max(ant + 0.03, ini0 - lead - 0.005)); B = quieto(mono, fim0 + 0.05, max(fim0 + 0.1, prox - 0.03))
    g = rms(mono[int(ini0 * SR):int(fim0 * SR)]) / rms(tk[int(s[i] * SR):int(e[k - 1] * SR)])
    c = clip0 * g; L = int((B - A) * SR); n0 = int((ini0 - lead - A) * SR)
    if n0 < 0: c, n0 = c[-n0:], 0                                         # sem espaço para o respiro inteiro: corta o começo dele
    # o volume vem do RMS da frase velha, mas a frase nova tem picos mais altos (passava de 0 dBFS): um limitador com
    # janela de 5 ms segura os picos no pico da frase velha, sem mudar o resto
    T = np.abs(mono[int(ini0 * SR):int(fim0 * SR)]).max(); h = int(0.005 * SR); nb = -(-len(c) // h)
    env = np.abs(np.pad(c, (0, nb * h - len(c)))).reshape(nb, h).max(1); gl = np.minimum(1, T / np.maximum(env, 1e-9))
    gl = np.minimum.reduce([np.roll(gl, d) for d in (-2, -1, 0, 1, 2)]); gl = np.convolve(gl, np.ones(5) / 5, mode='same')
    c = np.clip(c * np.repeat(gl, h)[:len(c)], -T, T)
    r = int(0.01 * SR); c[:r] *= np.linspace(0, 1, r); c[-r:] *= np.linspace(1, 0, r)
    assert n0 >= 0 and n0 + len(c) <= L, (f, A, B, len(c) / SR)
    y = np.zeros((L, 2)); y[n0:n0 + len(c)] = c[:, None]; nv[int(A * SR):int(A * SR) + L] = y
    fim1 = ini0 + (e[k - 1] - s[i])
    ps = ', '.join(f'{ini0 + p:.2f}' for p in pal)
    linhas[li] = re.sub(r"\[[\d.]+, [\d.]+, '" + re.escape(VELHA) + r"'.*\],", f"[{ini0:.2f}, {fim1:.2f}, '{NOVA}', [[{ini0:.2f}, {fim1:.2f}]], [{ps}]],", linhas[li])
    assert NOVA in linhas[li], linhas[li]
    t0 = math.floor((A - 0.1) * FPS) / FPS; t1 = math.ceil((max(B, fim0) + 0.1) * FPS) / FPS
    janelas.append((t0, t1))
    print(f'frase {f}: janela {A:.3f}-{B:.3f}; vídeo {t0:.4f}-{t1:.4f}; ganho {20 * np.log10(g):+.1f} dB; {linhas[li].strip()}')

subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', os.path.join(IG, 'voz.wav')], input=nv.tobytes(), check=True)
open(os.path.join(IG, 'data.js'), 'w', encoding='utf-8').write('\n'.join(linhas))
shutil.copyfile(os.path.join(AQUI, 'scenes.js'), os.path.join(IG, 'scenes.js'))
# o build.sh das janelas lê narration.mp3 da pasta (sem ela, monta com silêncio e o loudnorm do silêncio dá NaN)
nar = os.path.join(IG, 'narration.mp3')
if os.path.lexists(nar): os.remove(nar)
os.symlink('voz.wav', nar)

# as duas janelas, com a legenda nova, e a colagem sobre o vídeo
rel = os.path.relpath(IG, os.path.join(R, 'episodios'))
cl = []
for t0, t1 in janelas:
    subprocess.run(['bash', 'build.sh', rel], cwd=R, check=True, env={**os.environ, 'T0': f'{t0:.4f}', 'T1': f'{t1:.4f}'})
    cl.append((t0, t1, os.path.join(R, 'out', f'{rel}-{t0:.4f}.mp4')))
ins, fc, ult = ['-i', os.path.join(R, 'out', EP + '-sem-trilha.mp4')], '', '0:v'
for n, (t0, t1, p) in enumerate(cl, 1):
    ins += ['-i', p]
    fc += f"[{n}:v]setpts=PTS-STARTPTS+{t0:.4f}/TB[j{n}];[{ult}][j{n}]overlay=enable='between(t,{t0:.4f},{t1 - 0.001:.4f})':eof_action=pass[o{n}];"
    ult = f'o{n}'
ins += ['-i', os.path.join(IG, 'voz.wav')]
saida = os.path.join(R, 'out', EP + '-ig-sem-trilha.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', fc.rstrip(';'), '-map', f'[{ult}]', '-map', f'{len(cl) + 1}:a',
                '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.2', '-r', str(FPS),
                '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-movflags', '+faststart', saida], check=True)
print('->', os.path.relpath(saida, R))
