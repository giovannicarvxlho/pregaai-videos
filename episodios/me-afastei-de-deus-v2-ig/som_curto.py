#!/usr/bin/env python3
# Som do curto 1 de me-afastei-de-deus, a partir da mixagem do longo (molde: episodios/jezabel-historia/som_curto3.py):
#   python3 episodios/me-afastei-de-deus-v2/som_curto.py [nome-da-saida]     (padrão: me-afastei-de-deus-curto-1-ig)
# O curto abre com uma frase nova (89, depois do fim do longo), com a voz da narração no nível da voz do longo e o fundo
# do longo que vem logo antes do 1º trecho do longo no curto. Depois, os trechos do longo e o cartão final.
# Precisa de out/me-afastei-de-deus-som.wav, -fundo.wav e -musica.wav (som.py --so-fundo --so-musica) e do mapa do corte
# (out/<nome>.corte.json, que o corte.cjs grava). Música a 50% nos curtos (pedido do Giovanni em 2026-12-01).
# Grava out/<nome>-som.wav e troca o áudio do vídeo: out/<nome>.mp4 vira a versão com som, e a só com a voz fica em
# out/<nome>-sem-trilha.mp4.
import json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); OUT = os.path.join(RAIZ, 'out')
NOME = sys.argv[1] if len(sys.argv) > 1 else 'me-afastei-de-deus-curto-1-ig'
SR = 48000
db2 = lambda d: 10 ** (d / 20)

def ler(arq, de=None, ate=None):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', f'{de:.4f}'] if de is not None else []) + ['-i', arq] + (['-t', f'{ate - (de or 0):.4f}'] if ate is not None else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.check_output(cmd), np.float32).reshape(-1, 2).astype(np.float64)

data = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
DUR = float(re.search(r'const DURATION = ([\d.]+)', data).group(1))
AUDIO_END = float(re.search(r'const AUDIO_END = ([\d.]+)', data).group(1))
# fim da última fala nova do curto (a frase 89, a abertura própria)
FIM_CURTO = float(re.search(r'const CURTO_FIM = ([\d.]+)', data).group(1))
mapa = json.load(open(os.path.join(OUT, NOME + '.corte.json'), encoding='utf-8'))
trechos = mapa['trechos']
mix_l, fundo_l = ler(os.path.join(OUT, 'me-afastei-de-deus-som.wav')), ler(os.path.join(OUT, 'me-afastei-de-deus-fundo.wav'))
n = min(len(mix_l), len(fundo_l)); voz_l = mix_l[:n] - fundo_l[:n]
# música a 50% (pedido do Giovanni em 2026-12-01: "ficou muito alta"); os efeitos ficam como estão
mus_l = ler(os.path.join(OUT, 'me-afastei-de-deus-musica.wav'))
m_ = min(len(fundo_l), len(mus_l)); fundo_l = fundo_l.copy(); fundo_l[:m_] -= 0.5 * mus_l[:m_]
tot = int(round(sum(b - a for a, b in trechos) * SR))
voz, fundo = np.zeros((tot, 2)), np.zeros((tot, 2))
X = int(0.25 * SR)       # transição do fundo entre trechos
F = int(0.02 * SR)       # fade da voz em cada corte

def rampa(m, sobe=True):
    r = np.sin(np.linspace(0, np.pi / 2, m)) ** 2
    return (r if sobe else r[::-1])[:, None]

def rms_fala(x):
    e = np.sqrt((x[: len(x) // 960 * 960] ** 2).mean(1).reshape(-1, 960).mean(1))
    return np.sqrt((e[e > e.max() * 0.1] ** 2).mean())

o = 0; fim_fundo = None; g_nova = None
# depois do último trecho do longo, o fundo continua sem transição: esse trecho não sai em rampa
# (menos antes do cartão: o cartão leva o fim do fundo do longo, a festa com o golpe final, em vez do que vinha depois do
# último trecho, que aqui é a entrada da pausa do app, com outra música e os toques)
continua = [k + 1 < len(trechos) and trechos[k][1] <= DUR + 0.01 and DUR + 1 < trechos[k + 1][0] < FIM_CURTO for k in range(len(trechos))]
for k, (a, b) in enumerate(trechos):
    m = int(round((b - a) * SR)); i0 = int(round(a * SR))
    if b <= DUR + 0.01:
        v = voz_l[i0:i0 + m].copy()
        v[:F] *= rampa(F); v[-F:] *= rampa(F, False)
        voz[o:o + len(v)] += v
        # fundo: começa X antes (sobrepõe o fim do trecho anterior) e entra em rampa; sai em rampa no fim
        pre = X if k > 0 and o >= X and not (k == 1 and trechos[0][0] > DUR + 1) else 0
        f = fundo_l[i0 - pre:i0 + m].copy()
        if pre: f[:pre] *= rampa(pre)
        if not continua[k]: f[-X:] *= rampa(X, False)
        fundo[o - pre:o - pre + len(f)] += f
        fim_fundo = i0 + m
    else:
        # frases do curto (depois do fim do longo) e o cartão: a voz da narração e o fundo continuando do trecho anterior
        if a < DUR + 1:
            continue
        if a >= FIM_CURTO:
            # o cartão: o fundo do fim do longo (a festa e o golpe final), entrando em transição sobre o fim do trecho anterior
            ini = int(round((AUDIO_END - 0.3) * SR))
            f = fundo_l[ini - X:ini + m].copy(); f[:X] *= rampa(X)
            fundo[o - X:o - X + len(f)] += f
            fim_fundo = ini + m; o += m
            continue
        abre = fim_fundo is None   # o gancho, antes de qualquer trecho do longo
        if abre:
            prox = next(x for x in trechos if x[1] <= DUR + 0.01)
            fim_fundo = int(round(prox[0] * SR)) - m
        # só o trecho com fala (o cartão, depois do fim da fala, fica sem voz); o ganho sai da fala nova, uma vez
        nv = ler(os.path.join(AQUI, 'narration.mp3'), a, min(b, FIM_CURTO + 0.25))[:m] if a < FIM_CURTO else np.zeros((0, 2))
        if len(nv) and np.abs(nv).max() < 1e-3:
            nv = np.zeros((0, 2))   # o cartão: depois da última fala, sem voz
        if len(nv):
            g_nova = rms_fala(voz_l[int((DUR - 24) * SR):int((DUR - 6) * SR)]) / rms_fala(nv)
            nv = nv * g_nova
            nv[:F] *= rampa(F); nv[-F:] *= rampa(F, False)
            voz[o:o + len(nv)] += nv
        f = fundo_l[fim_fundo:fim_fundo + m].copy()
        # a música do fim do longo foi abaixada para outras frases: aqui ela abaixa mais 4 dB onde a voz nova fala
        if len(nv):
            h = 480; ev = np.sqrt((nv[: len(nv) // h * h] ** 2).mean(1).reshape(-1, h).mean(1)); ev = np.clip(ev / (ev.max() * 0.25), 0, 1)
            sm = np.convolve(ev, np.ones(25) / 25, mode='same'); g = np.repeat(db2(-4 * sm), h)
            g = np.concatenate([g, np.ones(len(f) - len(g))])[:len(f)]
            f = f * g[:, None]
        if abre:
            f[:F] *= rampa(F)
        fundo[o:o + len(f)] += f
        fim_fundo += m
    o += m

mix = voz + fundo
# conferência sem ouvir: em cada trecho, o nível da voz e do fundo onde há fala (dB de RMS) e a diferença
o2 = 0
for (a2, b2) in trechos:
    m2 = int(round((b2 - a2) * SR)); v2, f2 = voz[o2:o2 + m2], fundo[o2:o2 + m2]
    if np.abs(v2).max() > 1e-4:
        h = 960; nb = len(v2) // h; ev = np.sqrt((v2[:nb * h] ** 2).mean(1).reshape(nb, h).mean(1)); ef = np.sqrt((f2[:nb * h] ** 2).mean(1).reshape(nb, h).mean(1))
        j = ev > ev.max() * 0.2; dv, df = 20 * np.log10(np.sqrt((ev[j] ** 2).mean())), 20 * np.log10(np.sqrt((ef[j] ** 2).mean()) + 1e-9)
        print(f'  {o2 / SR:5.1f} s (origem {a2:6.1f}): voz {dv:6.1f} dB, fundo {df:6.1f} dB, voz acima do fundo {dv - df:5.1f} dB')
    o2 += m2
# fim: o fundo some nos últimos 2 s do cartão (o golpe final decai junto)
r = int(2.0 * SR); mix[-r:] *= rampa(r, False)
# nível: -14 LUFS integrados (medido pelo ffmpeg), pico até -1,2 dBFS
def gravar(x, arq):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', arq], input=x.astype(np.float32).tobytes(), check=True)
tmp = os.path.join(OUT, NOME + '-som.wav'); gravar(mix, tmp)
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1])
mix = mix * db2(-14.0 - I)
pk = np.abs(mix).max(); teto = db2(-1.2)
if pk > teto:   # limitador simples: só nos picos que passam do teto
    h = 240; nb = len(mix) // h; env = np.abs(mix[: nb * h]).reshape(nb, h, 2).max((1, 2)); g = np.minimum(1, teto / np.maximum(env, 1e-9))
    g = np.minimum.reduce([np.roll(g, s) for s in range(-3, 2)]); g = np.convolve(g, np.ones(9) / 9, mode='same')
    g = np.concatenate([np.repeat(g, h), np.full(len(mix) - nb * h, g[-1])]); mix = np.clip(mix * g[:, None], -teto, teto)
gravar(mix, tmp)
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print(f'{tmp}: {len(mix) / SR:.2f} s, {re.findall(r"I:\s+(-?[\d.]+) LUFS", med)[-1]} LUFS, pico {re.findall(r"Peak:\s+(-?[\d.]+) dBFS", med)[-1]} dBFS')
mp4 = os.path.join(OUT, NOME + '.mp4'); seco = os.path.join(OUT, NOME + '-sem-trilha.mp4')
if os.path.exists(mp4):
    if not os.path.exists(seco) or os.path.getmtime(mp4) > os.path.getmtime(seco) + 1:
        os.replace(mp4, seco)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', seco, '-i', tmp, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4], check=True)
    print(mp4)
