#!/usr/bin/env python3
# Completa o data.js deste episódio depois do tools/tempos.py --novo e monta a versão do YouTube Shorts.
#   python3 episodios/reis-magos-dois-anos/boca.py        (só numpy e ffmpeg)
# 1. data.js: o boneco articulado (BONECO), o texto do gancho no 1º quadro (GANCHO), sem banner (CTA_CICLO) e a abertura
#    da boca medida na própria voz (BOCA, como no episodios/jezabel-detalhe/pausa.py).
# 2. shorts/: a mesma narração com a última frase trocada ("O link tá na bio." não serve no Shorts, onde o link da
#    descrição não abre): shorts/narration.mp3, shorts/data.js e shorts/scenes.js (que só carrega o scenes.js daqui).
#    Render: bash build.sh reis-magos-dois-anos/shorts
import json, os, re, subprocess
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); SH = os.path.join(AQUI, 'shorts'); SR = 44100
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
    return (EXTRA_INI + "\n// Texto do gancho no 1º quadro (volta como teste desde 2026-12-05); o trecho entre * fica em azul.\nconst GANCHO = 'POR QUE *DOIS ANOS*?';\n"
            "// Sem o banner do app durante o vídeo (regra de 30/11/2026): a chamada fica na fala do fim e na tela final.\nconst CTA_CICLO = false;\n"
            "// Legenda dos curtos (Anton, maiúsculas, borda preta; regra de 01/12/2026), também neste curto nativo.\nconst LEGENDA_ANTON = true;\n"
            "// Este episódio usa o boneco articulado e as peças do boneco-lib.js.\nconst BONECO = true;\n"
            "// Abertura da boca (0 a 9) a cada 1/30 s, medida na própria narração: quem fala mexe a boca no ritmo da voz.\nconst BOCA = '" + b + "';\n")

src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read().split(EXTRA_INI)[0].rstrip() + '\n'
y = le(os.path.join(AQUI, 'narration.mp3'))
open(os.path.join(AQUI, 'data.js'), 'w', encoding='utf-8').write(src + extra(boca(y)))
print(f'data.js: narração {len(y) / SR:.2f} s')

# versão do Shorts: corta antes de "O link tá na bio." e põe a frase nova no mesmo ponto
linhas = src.split('\n'); k = max(i for i, l in enumerate(linhas) if l.strip().startswith('['))
t0 = float(re.match(r'\s*\[(\d+\.\d+)', linhas[k]).group(1)) - 0.08
tj = json.load(open(os.path.join(SH, 'fim.tempos.json'), encoding='utf-8'))
al, txt = tj['alinhamento'], tj['texto'].replace('Prega aí', 'PregaAI')
ini, fim_ = al['character_start_times_seconds'], al['character_end_times_seconds']
pal, w, k0 = [], '', None
for i, ch in enumerate(al['characters'] + [' ']):
    if ch.strip():
        if k0 is None: k0 = i
        w += ch
    elif w: pal.append(ini[k0]); w, k0 = '', None
off = t0 + 0.08; fala = fim_[-1] + off
if 'Prega aí' in tj['texto']: del pal[tj['texto'].split().index('aí')]  # "Prega aí" vira uma palavra só na tela (PregaAI)
na = txt.split().index('na')
nova = f"  [{off:.2f}, {fala:.2f}, '{txt.replace(' na Google', ' | na Google')}', [[{off:.2f}, {off + pal[na]:.2f}], [{off + pal[na]:.2f}, {fala:.2f}]], [{', '.join(f'{off + p:.2f}' for p in pal)}]],"
linhas[k] = nova
sh = '\n'.join(linhas)
sh = re.sub(r'const AUDIO_END = [\d.]+;', f'const AUDIO_END = {fala:.2f};', sh)
dur = float(re.search(r'const DURATION = ([\d.]+)', src).group(1)) - float(re.search(r'const AUDIO_END = ([\d.]+)', src).group(1))
sh = re.sub(r'const DURATION = [\d.]+;', f'const DURATION = {fala + dur:.2f};', sh)
sh = sh.replace('// Narração da ElevenLabs.', '// Versão do YouTube Shorts (boca.py): a última frase é shorts/fim.mp3. Narração da ElevenLabs.', 1)
f = le(os.path.join(SH, 'fim.mp3')); a = y[:int(t0 * SR)].copy(); n = int(0.03 * SR); a[-n:] *= np.linspace(1, 0, n)
ys = np.concatenate([a, np.zeros(int((off - t0) * SR)), f, np.zeros(int(0.3 * SR))])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '160k', os.path.join(SH, 'narration.mp3')], input=ys.astype(np.float32).tobytes(), check=True)
open(os.path.join(SH, 'data.js'), 'w', encoding='utf-8').write(sh.rstrip() + '\n' + extra(boca(ys)))
open(os.path.join(SH, 'scenes.js'), 'w', encoding='utf-8').write("// Versão do YouTube Shorts: as mesmas cenas do episódio (só a última frase muda, no data.js desta pasta).\ndocument.write('<script src=\"episodios/reis-magos-dois-anos/scenes.js\"><\\/script>');\n")
print(f'shorts: fala até {fala:.2f} s, vídeo {(fala + dur) / 1.25:.1f} s')
