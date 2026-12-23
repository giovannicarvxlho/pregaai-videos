#!/usr/bin/env python3
# Completa o data.js deste episódio depois dos tempos (voz.py): gancho, cartão, boneco articulado e a abertura da boca
# medida na voz com os respiros (out/belem-decreto-en/voz/narration.mp3), como no episodios/salmo-22-novo/boca.py.
#   python3 episodios/belem-decreto-en/voz.py && python3 episodios/belem-decreto-en/boca.py      (só numpy e ffmpeg)
import json, os, subprocess
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); SR = 44100
EXTRA_INI = '\n// ---- boca.py (não edite à mão daqui para baixo)'
VOZ = os.path.join(RAIZ, 'out', 'belem-decreto-en', 'voz', 'narration.mp3')
CTA = os.path.join(RAIZ, 'episodios', '_epoca', 'cta-voz-en', 'narration.tempos.json')

def le(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).astype(np.float64)

def boca(y):
    m = 1 << (len(y) - 1).bit_length(); Y = np.fft.rfft(y, m); fr = np.fft.rfftfreq(m, 1 / SR)
    z = np.fft.irfft(Y * ((fr > 150) & (fr < 3800)), m)[:len(y)]; h = SR // 30
    e = np.sqrt((z[:len(z) // h * h] ** 2).reshape(-1, h).mean(1)); e = np.clip((e / np.percentile(e[e > 0], 96) - 0.10) / 0.75, 0, 1)
    return ''.join(str(int(round(v * 9))) for v in e)

al = json.load(open(CTA, encoding='utf-8'))['alinhamento']; ch = ''.join(al['characters'])
cta_dur = al['character_end_times_seconds'][-1]; cta_baixe = al['character_start_times_seconds'][ch.index('Search')]

def extra(b, fim):
    ini = fim + 0.45           # a chamada falada entra 0,45 s depois da última frase (0,36 s no vídeo)
    return (EXTRA_INI +
            "\n// Chamada falada do cartão (episodios/_epoca/cta-voz-en, gerada uma vez): \"Start 2027 with a Bible plan made just for"
            "\n// you. Search Prega A.I. on the App Store or Google Play.\" Toca a 1,25x como a narração; o som.py mixa. Tempos da narração.\n"
            f"const CTA_INICIO = {ini:.2f};\nconst CTA_SEARCH = {ini + cta_baixe:.2f};\nconst CTA_FIM = {ini + cta_dur:.2f};\n"
            f"const DURATION = {ini + cta_dur + 3.6:.2f}; // a música sobe ~2,9 s depois da voz e fecha\n"
            "// Texto do gancho no 1º quadro (teste desde 2026-12-05); o trecho entre * fica em azul.\n"
            "const GANCHO = 'WHY WAS JESUS BORN IN *BETHLEHEM*?';\n"
            "// Sem o banner do app durante o vídeo (regra de 30/11/2026).\nconst CTA_CICLO = false;\nconst LEGENDA_ANTON = true;\n"
            "// Este episódio usa o boneco articulado e as peças do boneco-lib.js.\nconst BONECO = true;\n"
            "// Abertura da boca (0 a 9) a cada 1/30 s, medida na própria narração: quem fala mexe a boca no ritmo da voz.\nconst BOCA = '" + b + "';\n")

dj = os.path.join(AQUI, 'data.js')
src = open(dj, encoding='utf-8').read().split(EXTRA_INI)[0].rstrip() + '\n'
src = '\n'.join(l for l in src.split('\n') if not l.startswith('const DURATION'))
fim = float(src.split('const AUDIO_END = ')[1].split(';')[0])
y = le(VOZ)
open(dj, 'w', encoding='utf-8').write(src.rstrip() + '\n' + extra(boca(y), fim))
print(f'data.js: voz {len(y) / SR:.2f} s, fala até {fim:.2f} s, chamada {cta_dur:.2f} s')
