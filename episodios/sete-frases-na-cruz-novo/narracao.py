#!/usr/bin/env python3
# Narração e data.js do longo "As 7 frases de Jesus na cruz" no estilo novo (português), sem crédito novo da ElevenLabs:
# a narração é a do viral (episodios/sete-frases-na-cruz/partes/*.mp3, 02/11/2026), juntada como no tools/juntar.py,
# com dois cortes aprovados pelo Giovanni em 2026-12-15:
#   - sai a parte 6 (frases 71 e 72: "se inscreve no canal" e "me conta nos comentários");
#   - o fim para em "O caminho está aberto." (frase 123); saem 124 a 126 (a pergunta, "comenta" e "se inscreve").
# O SEGS mantém as 127 frases com os mesmos índices do longo em inglês (as cenas de cenas/ servem pelo índice): as frases
# cortadas ficam com duração zero (71 e 72 no início da 73; 124 a 126 depois do fim da fala) e não aparecem.
# Tempos de cada palavra (5º item do SEGS, que o wt() das cenas lê): a narração antiga não tem o .tempos.json da
# ElevenLabs, então o início de cada palavra é estimado dentro de cada bloco "|" medido (peso por sílaba, como o
# buildChunks do lib.js) e ajustado nas pausas reais da voz (vale depois de vírgula, dois-pontos e ponto).
#   python3 episodios/sete-frases-na-cruz-novo/narracao.py      (grava narration.mp3 e data.js; depois rode o boca.py)
import os, re, subprocess, unicodedata
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
ORIG = os.path.join(AQUI, '..', 'sete-frases-na-cruz')
SR, GAP = 44100, 0.8
CORTA_PARTE = 6                 # a pausa do canal
ULTIMA = 123                    # "O caminho está aberto."
# Respiros (2026-12-15, no molde do piloto aprovado em nomes-de-deus): silêncio depois da frase (índice do SEGS), para a
# música e a imagem respirarem depois de cada uma das 7 frases e das viradas. Não muda o texto: só a pausa.
RESPIROS = {
    3: 0.6,      # "De cima pra baixo."
    24: 1.0,     # "...mas sim como tu queres."
    35: 0.8,     # "Um inocente foi condenado."
    53: 0.6,     # "O que escrevi, escrevi."
    55: 1.8,     # 1ª frase: "Pai, perdoa-lhes..."
    59: 0.6,     # "Guarda esse salmo. Ele vai voltar."
    67: 1.6,     # 2ª frase: "Hoje você estará comigo no paraíso."
    70: 1.2,     # "Ele só pediu. E ouviu: hoje."
    78: 1.4,     # 3ª frase: "Aí está a sua mãe."
    80: 0.8,     # "Jesus ainda está cuidando de quem vai ficar."
    85: 1.8,     # 4ª frase: "Por que me abandonaste?"
    91: 1.4,     # 5ª frase: "Tenho sede."
    93: 0.8,     # silêncio antes de "Está consumado!"
    94: 1.8,     # 6ª frase
    97: 0.8,     # "...a obra que veio fazer."
    99: 1.0,     # 7ª frase: "Pai, nas tuas mãos entrego o meu espírito."
    100: 2.2,    # "E, tendo dito isso, expirou." (o silêncio antes do véu)
    102: 1.0,    # "A terra tremeu. As rochas se partiram."
    107: 1.0,    # "E ela se rasgou de alto a baixo."
    112: 1.8,    # "Realmente este homem era o Filho de Deus!"
    120: 1.2,    # fim da recapitulação
    122: 0.8,    # silêncio antes de "O caminho está aberto."
}


def pcm(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'aresample={SR},aformat=channel_layouts=mono', '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768


def ler_data(p):
    src = open(p, encoding='utf-8').read()
    parts = [int(x) for x in re.search(r'const PARTS = \[([^\]]*)\]', src).group(1).split(',')]
    corpo = re.search(r'const SEGS = \[\n(.*?)\n\];', src, re.S).group(1)
    segs = []
    for ln in corpo.split('\n'):
        m = re.match(r"\s*\[([\d.]+), ([\d.]+), '((?:[^'\\]|\\.)*)'(?:, (\[\[.*\]\]))?\],?\s*$", ln)
        assert m, ln
        spans = eval(m.group(4)) if m.group(4) else None
        segs.append([float(m.group(1)), float(m.group(2)), m.group(3).replace("\\'", "'"), spans])
    return parts, segs


def syl(w):
    w = unicodedata.normalize('NFD', w.lower())
    w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    return max(1, len(re.findall(r'[aeiouy]+', w)))


def env(y, a, b):
    """energia (RMS) a cada 10 ms entre a e b"""
    h = SR // 100
    x = y[int(a * SR):int(b * SR)]
    n = len(x) // h
    return np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) if n else np.zeros(0)


def palavras(y, a, b, ws):
    """início estimado de cada palavra de um bloco que vai de a a b"""
    pesos = [syl(w) + 0.35 + (0.6 if i < len(ws) - 1 and re.search(r'[,:;.!?]["”]?$', w) else 0) for i, w in enumerate(ws)]
    tot, acc, ts = sum(pesos), 0.0, []
    for p in pesos:
        ts.append(a + acc / tot * (b - a)); acc += p
    # depois de pontuação, a voz para: se houver um vale de energia perto da estimativa, a palavra seguinte começa no fim dele
    e = env(y, a, b)
    if len(e):
        lim = max(np.percentile(e, 90) * 0.12, 1e-4)
        for i in range(1, len(ws)):
            if not re.search(r'[,:;.!?]["”]?$', ws[i - 1]):
                continue
            c = int((ts[i] - a) * 100)
            lo, hi = max(0, c - 30), min(len(e), c + 30)
            quieto = np.where(e[lo:hi] < lim)[0]
            if len(quieto) >= 6:
                # o fim do trecho calado mais próximo
                grupos = np.split(quieto, np.where(np.diff(quieto) > 1)[0] + 1)
                g = min((g for g in grupos if len(g) >= 6), key=lambda g: abs(lo + g[-1] - c), default=None)
                if g is not None:
                    novo = a + (lo + g[-1] + 1) / 100
                    if ts[i - 1] + 0.08 < novo < (ts[i + 1] if i + 1 < len(ts) else b) - 0.05:
                        ts[i] = float(novo)
    return [round(t, 2) for t in ts]


def main():
    parts_idx, segs = ler_data(os.path.join(ORIG, 'data.js'))
    arq = sorted(f for f in os.listdir(os.path.join(ORIG, 'partes')) if f.endswith('.mp3'))
    audios = [pcm(os.path.join(ORIG, 'partes', f)) for f in arq]
    ini_v, t = [], 0.0
    for x in audios:
        ini_v.append(t); t += len(x) / SR + GAP
    parte_de = lambda i: max(k for k, p in enumerate(parts_idx) if p <= i)   # 0-based
    # confere: cada parte começa logo antes da 1ª frase dela no data.js antigo
    for k, p in enumerate(parts_idx):
        assert 0 <= segs[p][0] - ini_v[k] < 1.0, (k, segs[p][0], ini_v[k])

    # monta a narração nova
    fim_ult = segs[ULTIMA][1]
    novo_ini, pedacos, t = {}, [], 0.0
    for k, x in enumerate(audios):
        if k + 1 == CORTA_PARTE:
            continue
        if k == len(audios) - 1:
            corte = int((fim_ult - ini_v[k] + 0.25) * SR)
            x = x[:corte].copy()
            n = int(0.03 * SR); x[-n:] *= np.linspace(1, 0, n)
        novo_ini[k] = t
        pedacos += [x, np.zeros(int(round(GAP * SR)))]
        t += len(x) / SR + GAP
    y = np.concatenate(pedacos)

    mv = lambda i, v: round(v - ini_v[parte_de(i)] + novo_ini[parte_de(i)], 2)
    audio_end = mv(ULTIMA, segs[ULTIMA][1])
    linhas = []
    rows = []
    for i, (a, b, txt, spans) in enumerate(segs):
        txt = txt.lstrip('!')          # como no longo em inglês: a legenda aparece também no cartão do Salmo 22
        blocos = [p.strip().split() for p in txt.split('|')]
        if parte_de(i) + 1 == CORTA_PARTE or i > ULTIMA:
            z = mv(parts_idx[CORTA_PARTE], segs[parts_idx[CORTA_PARTE]][0]) if i <= ULTIMA else round(audio_end + 0.45, 2)
            na, nb, nspans = z, z, [[z, z] for _ in blocos]
            ws = [z] * sum(len(b_) for b_ in blocos)
        else:
            na, nb = mv(i, a), mv(i, b)
            nspans = [[mv(i, p), mv(i, q)] for p, q in spans] if spans else [[na, nb]]
            ws = []
            for (p, q), b_ in zip(nspans, blocos):
                ws += palavras(y, p, q, b_)
        rows.append([na, nb, txt, nspans, ws])

    # respiros: corta no meio da pausa natural depois da frase e empurra tudo o que vem depois
    cortes = []
    for i in sorted(RESPIROS):
        j = next(k for k in range(i + 1, len(rows)) if rows[k][1] > rows[k][0] or k > ULTIMA)
        prox = rows[j][0] if j <= ULTIMA else audio_end
        cortes.append(((rows[i][1] + prox) / 2, RESPIROS[i]))
    pedacos, a, f = [], 0, int(0.008 * SR)
    for t, seg in cortes:
        k = int(t * SR); p = y[a:k].copy(); p[-f:] *= np.linspace(1, 0, f)
        pedacos += [p, np.zeros(int(round(seg * SR)))]; y[k:k + f] *= np.linspace(0, 1, f); a = k
    pedacos.append(y[a:]); y = np.concatenate(pedacos)
    desl = lambda v: round(v + sum(seg for t, seg in cortes if t <= v), 2)
    for r in rows:
        r[0], r[1] = desl(r[0]), desl(r[1])
        r[3] = [[desl(p), desl(q)] for p, q in r[3]]
        r[4] = [desl(w) for w in r[4]]
    audio_end = desl(audio_end)
    for r in rows[ULTIMA + 1:]:
        z = round(audio_end + 0.45, 2); r[0] = r[1] = z; r[3] = [[z, z] for _ in r[3]]; r[4] = [z] * len(r[4])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k',
                    os.path.join(AQUI, 'narration.mp3')], input=(np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
    for na, nb, txt, nspans, ws in rows:
        esc = txt.replace("'", "\\'")
        linhas.append(f"  [{na:.2f}, {nb:.2f}, '{esc}', {nspans}, {ws}],")
    corpo = '\n'.join(linhas)
    src = f"""// Narração do viral de 02/11/2026 (episodios/sete-frases-na-cruz/partes), juntada e cortada pelo narracao.py deste
// episódio: sem a parte 6 ("se inscreve no canal") e com o fim em "O caminho está aberto." (Giovanni, 2026-12-15).
// As frases cortadas (71, 72, 124 a 126) ficam com duração zero, para os índices baterem com as cenas do longo em
// inglês. O 5º item de cada frase é o início estimado de cada palavra (narracao.py).
const FORMAT = 'wide';
// Índice da primeira frase de cada parte do roteiro.
const PARTS = [{', '.join(map(str, parts_idx))}];
const SEGS = [
{corpo}
];
const AUDIO_END = {audio_end:.2f};
const DURATION = {audio_end + 5.7:.2f}; // fala + 5,7 s da tela final
const SPEED = 1;
"""
    open(os.path.join(AQUI, 'data.js'), 'w', encoding='utf-8').write(src)
    print(f'narration.mp3: {len(y) / SR:.2f} s; fala até {audio_end:.2f} s; {len(cortes)} respiros, {sum(s for _, s in cortes):.1f} s')


main()
