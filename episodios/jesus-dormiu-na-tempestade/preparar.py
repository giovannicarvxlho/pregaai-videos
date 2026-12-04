#!/usr/bin/env python3
# Prepara a narração do longo "Por que Jesus dormiu na tempestade?" (refeito no formato novo em 2026-12-04, com a
# mesma narração do vídeo do Felipe, de 16/11/2026). A voz é a original: narration-original.mp3, o áudio do longo
# que o Giovanni mandou (mp3 mono 64 kbps; sem música nem efeitos). Não há .tempos.json da ElevenLabs, então:
#   0. corta o original nas 7 partes (os silêncios de ~0,8 s que o juntar.py tinha posto entre elas) e grava
#      partes/NN.mp3 e partes/NN.tempos.json, com o tempo de cada palavra medido aqui: a voz é cortada nas pausas,
#      cada trecho é transcrito pelo Whisper (tools/modelos, ver tools/baixar_modelo.py), as palavras transcritas
#      são casadas com as do narracao.txt e o tempo de cada trecho é repartido pelas sílabas;
#   1. junta as partes (tools/juntar.py) e cria o data.js (tools/tempos.py --novo --longo);
#   2. insere pausas depois de algumas frases, para a animação ter tempo, e desloca os tempos do data.js;
#   3. mede a abertura da boca na própria voz (BOCA).
# A pausa do app no meio (parte 4) e a chamada do fim (parte 9), textos aprovados pelo Giovanni em 2026-12-04, não
# estão no original: são gerados pelo tools/narrar.py em pausa/ e cta/ (mesma voz e ajustes) e entram como
# partes/04.mp3 e partes/09.mp3, no volume das partes vizinhas. As 7 partes do original são as 1, 2, 3, 5, 6, 7 e 8.
# A versão do TikTok troca "O link tá na descrição." por "O link tá na bio." (pausa-tiktok/): ver tiktok.py.
#   python3 episodios/jesus-dormiu-na-tempestade/preparar.py            (numpy, ffmpeg e sherpa-onnx)
#   python3 episodios/jesus-dormiu-na-tempestade/preparar.py --partes   refaz o passo 0 (as partes e os tempos)
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
SR = 44100
ORIGINAL = os.path.join(AQUI, 'narration-original.mp3')
# frase (índice do SEGS) -> segundos de silêncio depois dela
PAUSAS = {
    11: 0.5,   # "Vamos atravessar para o outro lado.": o barco sai da praia
    23: 0.6,   # "De repente, levantou-se um forte vendaval."
    46: 0.8,   # "Aquiete-se! Acalme-se!": o vento para
    47: 0.4,   # "Na mesma hora, o vento parou."
}

# as 7 partes do áudio original, na ordem: os índices delas no narracao.txt (a 4ª parte do texto é a pausa do app)
ORIG = [0, 1, 2, 4, 5, 6, 7]

NUM = {'1': 'um', '2': 'dois', '3': 'tres', '4': 'quatro'}


def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    w = re.sub(r'[^a-z0-9]', '', w)
    return NUM.get(w, w)


def syl(w):
    return max(1, len(re.findall(r'[aeiouy]+', norm(w))))


def pcm(p, sr):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(sr), '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).astype(np.float64)


def partes():
    """Passo 0: partes/NN.mp3 e partes/NN.tempos.json a partir do áudio original."""
    import sherpa_onnx
    textos = [p.strip() for p in open(os.path.join(AQUI, 'narracao.txt'), encoding='utf-8').read().split('\n---\n') if p.strip()]
    textos = [textos[i] for i in ORIG]
    x = pcm(ORIGINAL, 16000)
    # energia a cada 10 ms
    h = 160
    e = 20 * np.log10(np.sqrt((x[:len(x) // h * h] ** 2).reshape(-1, h).mean(1)) + 1e-9)
    fala = e > e.max() - 42
    # limites das partes: o silêncio digital (abaixo de -65 dBFS) de 0,6 s ou mais que o juntar.py pôs entre elas;
    # as pausas entre frases têm o ruído da voz e ficam acima disso
    som = e > -65
    trechos, on, ult = [], None, 0
    for i, v in enumerate(som):
        if v:
            if on is None:
                on = i
            ult = i
        elif on is not None and i - ult > 60:
            trechos.append((on, ult + 1)); on = None
    if on is not None:
        trechos.append((on, ult + 1))
    if len(trechos) != len(textos):
        sys.exit(f'✘ achei {len(trechos)} partes no áudio e {len(textos)} no narracao.txt')
    mdir = os.path.join(RAIZ, 'tools', 'modelos', 'sherpa-onnx-whisper-small')
    rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{mdir}/small-encoder.int8.onnx', decoder=f'{mdir}/small-decoder.int8.onnx',
                                                     tokens=f'{mdir}/small-tokens.txt', language='pt', task='transcribe', num_threads=4)
    os.makedirs(os.path.join(AQUI, 'partes'), exist_ok=True)
    for (a, b), texto, n in zip(trechos, textos, [i + 1 for i in ORIG]):
        ini, fim = max(0, a - 3) / 100, (b + 3) / 100   # 30 ms de folga
        mp3 = os.path.join(AQUI, 'partes', f'{n:02d}.mp3')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ini:.3f}', '-to', f'{fim:.3f}', '-i', ORIGINAL,
                        '-ar', str(SR), '-ac', '1', '-b:a', '192k', mp3], check=True)
        # trechos de fala dentro da parte: pausas de 120 ms ou mais
        fa, segs, on = fala[a:b], [], None
        for i, v in enumerate(fa):
            if v:
                if on is None:
                    on = i
                ult = i
            elif on is not None and i - ult > 12:
                segs.append((on, ult + 1)); on = None
        if on is not None:
            segs.append((on, ult + 1))
        tw = []  # (palavra transcrita, início, fim), em segundos desde o começo da parte
        for s, t in segs:
            s0, t0 = (a + s) * h, (a + t) * h
            st = rec.create_stream()
            st.accept_waveform(16000, x[max(0, s0 - 1600):t0 + 1600].astype(np.float32))
            rec.decode_stream(st)
            ws = [w for w in re.split(r'[\s-]+', st.result.text) if norm(w)]
            tot = sum(syl(w) for w in ws) or 1
            acc, base, dur = 0, s / 100 + (a / 100 - ini), (t - s) / 100
            for w in ws:
                k = syl(w)
                tw.append((norm(w), base + dur * acc / tot, base + dur * (acc + k) / tot)); acc += k
        palavras = texto.split()
        sw = [norm(w) for w in palavras]
        sm = difflib.SequenceMatcher(None, sw, [w for w, _, _ in tw], autojunk=False)
        par = {}
        for blk in sm.get_matching_blocks():
            for k in range(blk.size):
                par[blk.a + k] = blk.b + k
        achadas = sum(1 for i, w in enumerate(sw) if w and i in par)
        total = sum(1 for w in sw if w)
        print(f'parte {n:02d}: {ini:7.2f} a {fim:7.2f} s, {achadas}/{total} palavras achadas no áudio', flush=True)
        # palavras sem par: entre as vizinhas com par, repartidas pelas sílabas
        tempos = [None] * len(palavras)
        for i in par:
            tempos[i] = list(tw[par[i]][1:])
        i = 0
        while i < len(palavras):
            if tempos[i] is not None:
                i += 1; continue
            j = i
            while j < len(palavras) and tempos[j] is None:
                j += 1
            esq = tempos[i - 1][1] if i > 0 else 0.0
            dir_ = tempos[j][0] if j < len(palavras) else fim - ini
            tot = sum(syl(w) for w in palavras[i:j]) or 1
            acc = 0
            for k in range(i, j):
                s_ = syl(palavras[k])
                tempos[k] = [esq + (dir_ - esq) * acc / tot, esq + (dir_ - esq) * (acc + s_) / tot]; acc += s_
            i = j
        # fronteira de frase dentro de um trecho sem pausa: o Whisper não separa as frases e a repartição por sílabas
        # erra o começo da seguinte em até 1 s. A fronteira vai para o ponto mais silencioso perto dela (até 0,4 s
        # para cada lado), e as palavras de cada lado são repartidas de novo.
        inicio_frase, k = set(), 0
        for ln in texto.split('\n'):
            if k:
                inicio_frase.add(k)
            k += len(ln.split())
        corrido = lambda j: tempos[j][0] - tempos[j - 1][1] < 0.12
        j = 1
        while j < len(palavras):
            if not corrido(j):
                j += 1; continue
            r0 = j - 1
            while r0 > 0 and corrido(r0):
                r0 -= 1
            r1 = j
            while r1 + 1 < len(palavras) and corrido(r1 + 1):
                r1 += 1
            cortes_run = [r0]
            for b in range(r0 + 1, r1 + 1):
                if b in inicio_frase:
                    meio = (tempos[b - 1][1] + tempos[b][0]) / 2 + ini
                    fa_, fb_ = max(0, int((meio - 0.4) * 100)), min(len(e), int((meio + 0.4) * 100) + 1)
                    cortes_run.append((b, (fa_ + int(np.argmin(e[fa_:fb_]))) / 100 + 0.005 - ini))
            if len(cortes_run) > 1:
                limites = [(r0, tempos[r0][0])] + cortes_run[1:] + [(r1 + 1, tempos[r1][1])]
                for (w0, t0), (w1, t1) in zip(limites, limites[1:]):
                    tot = sum(syl(w) for w in palavras[w0:w1]) or 1
                    acc = 0
                    for w in range(w0, w1):
                        s_ = syl(palavras[w])
                        tempos[w] = [t0 + (t1 - t0) * acc / tot, t0 + (t1 - t0) * (acc + s_) / tot]; acc += s_
            j = r1 + 1
        chars, cs, ce = [], [], []
        for k, (w, (s, t)) in enumerate(zip(palavras, tempos)):
            if k:
                chars.append(' '); cs.append(tempos[k - 1][1]); ce.append(s)
            for c in w:
                chars.append(c); cs.append(round(s, 3)); ce.append(round(t, 3))
        json.dump({'texto': texto, 'alinhamento': {'characters': chars, 'character_start_times_seconds': cs,
                                                    'character_end_times_seconds': ce},
                   'origem': 'Whisper (sherpa-onnx) sobre narration-original.mp3; preparar.py'},
                  open(mp3[:-4] + '.tempos.json', 'w', encoding='utf-8'), ensure_ascii=False)


if '--partes' in sys.argv or not os.path.exists(os.path.join(AQUI, 'partes', '08.tempos.json')):
    partes()

def lufs(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(r[r.rfind('Summary:'):].split('I:')[1].split('LUFS')[0])


# partes 4 (a pausa do app) e 9 (a chamada): o mp3 da ElevenLabs só com ganho (o tempo de cada letra continua valendo),
# no volume da parte de antes
import shutil
for pasta, n, viz in (('pausa', 4, 3), ('cta', 9, 8)):
    mp3 = os.path.join(AQUI, pasta, 'narration.mp3')
    if not os.path.exists(mp3):
        sys.exit(f'✘ falta {mp3} (python3 tools/narrar.py episodios/jesus-dormiu-na-tempestade/{pasta})')
    ganho = lufs(os.path.join(AQUI, 'partes', f'{viz:02d}.mp3')) - lufs(mp3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-af', f'volume={ganho:.2f}dB', '-ar', str(SR), '-ac', '1', '-b:a', '192k',
                    os.path.join(AQUI, 'partes', f'{n:02d}.mp3')], check=True)
    shutil.copyfile(mp3[:-4] + '.tempos.json', os.path.join(AQUI, 'partes', f'{n:02d}.tempos.json'))
    print(f'parte {n} ({pasta}): {ganho:+.1f} dB')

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
                  '// Narração original do vídeo de 16/11/2026 (voz da ElevenLabs), com os tempos medidos pelo preparar.py (Whisper) e pausas\n'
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
