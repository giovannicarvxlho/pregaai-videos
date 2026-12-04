#!/usr/bin/env python3
# Versão do TikTok do longo "Por que Jesus dormiu na tempestade?" (Giovanni, 2026-12-04):
#   - na pausa do app, "O link tá na bio." no lugar de "O link tá na descrição." (pausa-tiktok/, mesma voz e ajustes);
#   - termina em "Sem cobrança nenhuma, só manda.", sem o pedido de inscrição no canal, que é do YouTube.
# A frase da bio entra na mesma janela de tempo da frase da descrição (é mais curta: o resto vira silêncio), então nada
# mais se move: cenas, música e efeitos são os mesmos do longo do YouTube. Só a voz e a legenda dessa frase mudam, e só
# os quadros dessa janela são renderizados de novo.
#
#   python3 episodios/jesus-dormiu-na-tempestade/tiktok.py voz
#       grava out/jd/tk/ (data.js com a legenda nova, scenes.js do vídeo inteiro e narration.mp3 com a frase trocada)
#       e diz o T0 e o T1 da janela
#   T0=<T0> T1=<T1> bash build.sh ../out/jd/tk                                       -> out/jd/tk-<T0>.mp4
#   SOM_NARRACAO=out/jd/tk/narration.mp3 SOM_SAIDA=out/jesus-dormiu-na-tempestade-som-tiktok.wav \
#       python3 episodios/jesus-dormiu-na-tempestade/som.py --so-audio
#   python3 episodios/jesus-dormiu-na-tempestade/tiktok.py video
#       junta o vídeo do YouTube (out/jesus-dormiu-na-tempestade-sem-trilha.mp4), a janela nova e o som do TikTok, e
#       corta no fim de "só manda." -> out/jesus-dormiu-na-tempestade-tiktok.mp4
import json, os, re, shutil, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
EP = os.path.basename(AQUI)
TK = os.path.join(RAIZ, 'out', 'jd', 'tk')
SR, FPS = 44100, 30
FRASE = 33       # "O link tá na descrição." no SEGS do data.js (3ª linha da pausa)
SO_MANDA = 63    # "Compartilha esse vídeo com essa pessoa. Sem cobrança nenhuma, só manda."

src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
linhas = src.split('\n')
iseg = [i for i, l in enumerate(linhas) if l.strip().startswith('[') and "'" in l]
num = lambda k: [float(v) for v in re.match(r'\s*\[([\d.]+),\s*([\d.]+)', linhas[iseg[k]]).groups()]
assert "'O link tá na descrição.'" in linhas[iseg[FRASE]], linhas[iseg[FRASE]]
assert 'só manda.' in linhas[iseg[SO_MANDA]], linhas[iseg[SO_MANDA]]


def pcm(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).astype(np.float64)


def lufs(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(r[r.rfind('Summary:'):].split('I:')[1].split('LUFS')[0])


def frases(pasta):
    """(início, fim da última letra) de cada linha do narracao.txt da tomada, pelo .tempos.json da ElevenLabs."""
    j = json.load(open(os.path.join(AQUI, pasta, 'narration.tempos.json'), encoding='utf-8'))
    a = j['alinhamento']; txt = ''.join(a['characters']); s, e = a['character_start_times_seconds'], a['character_end_times_seconds']
    out, k = [], 0
    for ln in j['texto'].split('\n'):
        i = txt.index(ln, k); k = i + len(ln)
        u = max(q for q in range(i, k) if txt[q].isalnum())
        palavras = [i + m.start() for m in re.finditer(r'\S+', ln)]
        out.append((s[i], e[u], [s[p] for p in palavras]))
    return out


def quieto(x, a, b):
    """O instante mais silencioso (janelas de 10 ms) entre a e b, em segundos."""
    h = SR // 100; i0, i1 = int(a * SR), int(b * SR)
    en = np.sqrt((x[i0:i1 - (i1 - i0) % h] ** 2).reshape(-1, h).mean(1))
    return (i0 + int(np.argmin(en)) * h + h // 2) / SR


def voz():
    final = pcm(os.path.join(AQUI, 'narration.mp3'))
    yt, tk = pcm(os.path.join(AQUI, 'pausa', 'narration.mp3')), pcm(os.path.join(AQUI, 'pausa-tiktok', 'narration.mp3'))
    g = 10 ** ((lufs(os.path.join(AQUI, 'partes', '03.mp3')) - lufs(os.path.join(AQUI, 'pausa', 'narration.mp3'))) / 20)  # o mesmo ganho do preparar.py
    fy, ft = frases('pausa'), frases('pausa-tiktok')
    # onde a tomada do YouTube está na narração final: o data.js põe a 3ª linha em SEGS[FRASE][0]; a correlação acerta
    # os milissegundos (o mp3 é recodificado no caminho)
    off = num(FRASE)[0] - fy[2][0]
    i0, n = int((off + 2.0) * SR), int(6.0 * SR)
    ref = yt[int(2.0 * SR):int(2.0 * SR) + n] * g
    lags = range(-int(0.05 * SR), int(0.05 * SR))
    c = [float(np.dot(final[i0 + d:i0 + d + n], ref)) for d in lags[::10]]
    d0 = list(lags[::10])[int(np.argmax(c))]
    c2 = [float(np.dot(final[i0 + d:i0 + d + n], ref)) for d in range(d0 - 10, d0 + 11)]
    off += (d0 - 10 + int(np.argmax(c2))) / SR
    # a janela: dos silêncios em volta da 3ª linha na tomada do YouTube
    a = quieto(yt, fy[1][1] + 0.03, fy[2][0] - 0.03)
    b = quieto(yt, fy[2][1] + 0.03, fy[3][0] - 0.03)
    L = int(round((b - a) * SR))
    # o trecho da tomada do TikTok: a 1ª palavra cai no mesmo instante da 1ª palavra da frase do YouTube
    st = ft[2][0] - (fy[2][0] - a)
    assert ft[1][1] < st, f'o trecho do TikTok começaria antes do fim da 2ª linha ({st:.3f} s)'
    et = quieto(tk, ft[2][1] + 0.03, ft[3][0] - 0.03)
    y = np.zeros(L); pedaco = tk[int(st * SR):int(et * SR)] * g
    assert len(pedaco) <= L, 'a frase da bio não cabe na janela da frase da descrição'
    y[:len(pedaco)] = pedaco
    r = int(0.01 * SR); rampa = np.linspace(0, 1, r)
    y[:r] *= rampa; y[len(pedaco) - r:len(pedaco)] *= rampa[::-1]
    k0 = int(round((off + a) * SR))
    nova = final.copy(); nova[k0:k0 + L] = y
    os.makedirs(TK, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '192k', os.path.join(TK, 'narration.mp3')],
                   input=nova.tobytes(), check=True)
    # a legenda: os tempos de cada palavra da frase da bio, no tempo do vídeo
    desl = off + a - st
    ini, fim = ft[2][0] + desl, ft[2][1] + desl
    pal = ', '.join(f'{v + desl:.2f}' for v in ft[2][2])
    yt_fim = fy[2][1] + off
    print(f'janela {off + a:.3f} a {off + b:.3f} s; "descrição": {num(FRASE)[0]:.2f}-{num(FRASE)[1]:.2f} no data.js, {fy[2][0] + off:.2f}-{yt_fim:.2f} medido; "bio": {ini:.2f}-{fim:.2f}')
    nl = linhas[:]
    nl[iseg[FRASE]] = f"  [{ini:.2f}, {fim:.2f}, 'O link tá na bio.', [[{ini:.2f}, {fim:.2f}]], [{pal}]],"
    open(os.path.join(TK, 'data.js'), 'w', encoding='utf-8').write('\n'.join(nl))
    subprocess.run(['node', os.path.join(AQUI, 'montar.cjs')], check=True)
    shutil.copyfile(os.path.join(AQUI, 'scenes.js'), os.path.join(TK, 'scenes.js'))
    # T0 e T1: do fim da frase de antes ao começo da seguinte, em quadros inteiros
    t0, t1 = np.floor(num(FRASE - 1)[1] * FPS) / FPS, np.ceil(num(FRASE + 1)[0] * FPS) / FPS
    json.dump({'T0': round(t0, 4), 'T1': round(t1, 4)}, open(os.path.join(TK, 'janela.json'), 'w'))
    print(f'T0={t0:g} T1={t1:g} bash build.sh ../out/jd/tk')


def video():
    jan = json.load(open(os.path.join(TK, 'janela.json')))
    f0, f1 = round(jan['T0'] * FPS), round(jan['T1'] * FPS)
    base = os.path.join(RAIZ, 'out', f'{EP}-sem-trilha.mp4')
    trecho = os.path.join(RAIZ, 'out', 'jd', f"tk-{jan['T0']:g}.mp4")
    wav = os.path.join(RAIZ, 'out', f'{EP}-som-tiktok.wav')
    corte = num(SO_MANDA)[1] + 0.2
    fc = corte - 0.2
    saida = os.path.join(RAIZ, 'out', f'{EP}-tiktok.mp4')
    # a janela nova entra por cima do vídeo do YouTube (overlay só nos quadros dela): um passo só, sem guardar quadros na
    # memória (o concat com o mesmo vídeo duas vezes estourou a memória da sessão em 2026-12-04)
    # o enable vai pelo tempo (t): com o contador de quadros (n) o overlay não entrou em nenhum quadro (testado em 2026-12-04)
    filtro = (f"[1:v]setpts=PTS-STARTPTS+{f0}/{FPS}/TB[tk];[0:v][tk]overlay=enable='between(t,{f0 / FPS:.4f},{(f1 - 0.5) / FPS:.4f})':eof_action=pass,"
              f'trim=duration={corte:.3f}[v];[2:a]atrim=duration={corte:.3f},afade=t=out:st={fc:.3f}:d=0.2[s]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-threads', '2', '-i', base, '-i', trecho, '-i', wav, '-filter_complex', filtro, '-map', '[v]', '-map', '[s]',
                    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.2', '-r', str(FPS),
                    '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', saida], check=True)
    print(saida, f'{corte:.2f} s')


{'voz': voz, 'video': video}[sys.argv[1] if len(sys.argv) > 1 else 'voz']()
