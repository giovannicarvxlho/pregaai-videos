#!/usr/bin/env python3
"""Versão do Instagram de um longo já narrado e animado, sem refazer o episódio:

    python3 tools/instagram_longo.py episodios/<ep>/instagram.json [--so-mapa]

Monta out/ig/<ep>/ com o data.js e o scenes.js da origem mais o que a versão acrescenta, e uma narração que é a da
origem com as frases novas coladas depois do fim dela (cada uma com a legenda e o tempo de cada palavra). Depois chama
o tools/corte.cjs, que escolhe as frases na ordem da "sequencia" e renderiza out/<nome>.mp4 (sem trilha; o som vem
depois, com o tools/som_longo.py).

Campos do instagram.json:
  fonte       episódio de origem (pasta em episodios/)
  nome        nome da saída (out/<nome>.mp4)
  sequencia   o que entra, na ordem: [a, b] (frases a até b da origem, inclusive), um número (uma frase) ou uma frase nova:
                {"de": "<ep>", "frases": [i, j]}   frases i até j de outro episódio, cortadas da narração dele (mesma voz)
                {"bio": true}                       "O link tá na bio.", recortada da pausa do TikTok da tempestade
                {"voz": "<mp3>", "texto": "..."}    narração nova (narrar.py ou ElevenLabs com o .tempos.json ao lado);
                                                    o texto pode ter "|" para os blocos da legenda
              qualquer frase nova pode ter "id": o tempo dela vai para IG_EXTRA[id] no data.js, para as cenas da versão.
              Frases novas seguidas formam um grupo, colado na narração com as pausas naturais entre elas.
  chamada_final  true: o último grupo de frases novas toca sobre o cartão final da origem, que passa a entrar ali
  cartao      segundos de cartão final depois da última fala (sem áudio)
  gancho, gancho_ate, refs   vão para o corte.json (texto do gancho em duas linhas com "|", até quando fica, referências do cartão)
  cenas       arquivo .js da pasta do episódio, colado no fim do scenes.js (cenas das frases novas)
"""
import json, os, re, subprocess, sys
import numpy as np

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
BIO_EP = os.path.join(R, 'episodios', 'jesus-dormiu-na-tempestade', 'pausa-tiktok')
BIO_TXT = 'O link tá na bio.'
GAP_GRUPO = 3.0      # silêncio entre a narração da origem e cada grupo de frases novas
GAP_FRASE = 0.45     # pausa entre duas frases novas de fontes diferentes


def pcm(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).astype(np.float64)


def quieto(x, a, b):
    """O instante mais quieto entre a e b (janelas de 10 ms)."""
    h = SR // 100; i0, i1 = max(0, int(a * SR)), min(len(x), int(b * SR))
    if i1 - i0 < h: return (i0 + i1) / 2 / SR
    seg = x[i0:i1 - (i1 - i0) % h]
    en = np.sqrt((seg ** 2).reshape(-1, h).mean(1)); return (i0 + int(np.argmin(en)) * h + h // 2) / SR


def dados(ep_dir):
    """SEGS, AUDIO_END e DURATION do data.js (pelo node, como o corte.cjs)."""
    js = ("const fs=require('fs');const s=fs.readFileSync(process.argv[1],'utf8').replace(/^const FORMAT.*$/m,'');"
          "const D=new Function(s+';return {SEGS,AUDIO_END,DURATION}')();console.log(JSON.stringify(D));")
    return json.loads(subprocess.check_output(['node', '-e', js, os.path.join(ep_dir, 'data.js')]))


def narracao(ep_dir):
    p = os.path.join(ep_dir, 'narration.mp3')
    if not os.path.exists(p): subprocess.run(['python3', os.path.join(R, 'tools', 'juntar.py'), ep_dir], check=True)
    return pcm(p)


def fala_rms(x, segs):
    """RMS da voz só nos trechos com fala (a referência de volume para as frases novas)."""
    v = np.concatenate([x[int(a * SR):int(b * SR)] for a, b, *_ in segs if b * SR <= len(x)])
    return np.sqrt((v ** 2).mean())


def limita(c, teto):
    """Segura os picos em teto (janela de 5 ms), sem mexer no resto."""
    h = int(0.005 * SR); nb = -(-len(c) // h)
    env = np.abs(np.pad(c, (0, nb * h - len(c)))).reshape(nb, h).max(1); g = np.minimum(1, teto / np.maximum(env, 1e-9))
    g = np.minimum.reduce([np.roll(g, d) for d in (-2, -1, 0, 1, 2)]); g = np.convolve(g, np.ones(5) / 5, mode='same')
    return np.clip(c * np.repeat(g, h)[:len(c)], -teto, teto)


def blocos(texto, wst, wend):
    """spans de cada bloco "|" a partir do início e do fim de cada palavra."""
    partes = [p.split() for p in texto.split('|')]; spans = []; k = 0
    for p in partes:
        spans.append([round(wst[k], 2), round(wend[k + len(p) - 1], 2)]); k += len(p)
    return spans


def de_alinhamento(audio, alin, texto):
    """Recorta "texto" (sem os "|") de uma narração com o alinhamento por letra da ElevenLabs."""
    txt, s, e = ''.join(alin['characters']), alin['character_start_times_seconds'], alin['character_end_times_seconds']
    limpo = re.sub(r'\s*\|\s*', ' ', texto).strip()
    i = txt.index(limpo); k = i + len(limpo) - 1
    pal = [(i + m.start(), i + m.end() - 1) for m in re.finditer(r'\S+', limpo)]
    ultima = k - 1 if not txt[k].isalnum() else k
    a = quieto(audio, s[i] - 0.25, s[i] - 0.02) if s[i] > 0.05 else max(0, s[i] - 0.05)
    b = quieto(audio, e[ultima] + 0.03, e[ultima] + 0.3)
    wst = [s[p0] - a for p0, _ in pal]; wend = [e[p1 if txt[p1].isalnum() else p1 - 1] - a for _, p1 in pal]
    seg = [round(s[i] - a, 2), round(e[ultima] - a, 2), texto, blocos(texto, wst, wend), [round(w, 2) for w in wst]]
    return audio[int(a * SR):int(b * SR)].copy(), [seg]


def de_episodio(ep, i, j):
    d = os.path.join(R, 'episodios', ep); D = dados(d); x = narracao(d); S = D['SEGS']
    ant = S[i - 1][1] if i > 0 else 0.0; prox = S[j + 1][0] if j + 1 < len(S) else S[j][1] + 0.5
    a = quieto(x, max(ant + 0.02, S[i][0] - 0.3), S[i][0] - 0.02); b = quieto(x, S[j][1] + 0.03, min(prox - 0.02, S[j][1] + 0.4))
    segs = []
    for k in range(i, j + 1):
        s = list(S[k]); s[0] = round(s[0] - a, 2); s[1] = round(s[1] - a, 2)
        if len(s) > 3 and s[3]: s[3] = [[round(p - a, 2), round(q - a, 2)] for p, q in s[3]]
        if len(s) > 4 and s[4]: s[4] = [round(w - a, 2) for w in s[4]]
        segs.append(s)
    return x[int(a * SR):int(b * SR)].copy(), segs, fala_rms(x, S[i:j + 1])


def main():
    cfg_path = sys.argv[1]; so_mapa = '--so-mapa' in sys.argv
    cfg = json.load(open(cfg_path, encoding='utf-8')); ep_dir = os.path.dirname(os.path.abspath(cfg_path))
    fonte = os.path.join(R, 'episodios', cfg['fonte']); D = dados(fonte); S = D['SEGS']; n0 = len(S)
    voz = narracao(fonte); ref = fala_rms(voz, S); teto = np.abs(voz).max()
    pos = max(len(voz) / SR, D['DURATION']) + GAP_GRUPO

    # a sequência: frases da origem pelo índice; frases novas, coladas depois do fim da narração
    frases, novos, ids, grupos, aberto = [], [], {}, [], False
    pista = [voz, np.zeros(int((pos - len(voz) / SR) * SR))]; cursor = pos
    for item in cfg['sequencia']:
        if isinstance(item, int): frases.append(item); aberto = False; continue
        if isinstance(item, list): frases += list(range(item[0], item[1] + 1)); aberto = False; continue
        if not aberto:
            if grupos: cursor += GAP_GRUPO; pista.append(np.zeros(int(GAP_GRUPO * SR)))
            grupos.append([cursor, cursor]); aberto = True
        else:
            cursor += GAP_FRASE; pista.append(np.zeros(int(GAP_FRASE * SR)))
        if 'de' in item:
            clip, segs, r = de_episodio(item['de'], *item['frases'])
        elif item.get('bio'):
            a = json.load(open(os.path.join(BIO_EP, 'narration.tempos.json')))['alinhamento']
            clip, segs = de_alinhamento(pcm(os.path.join(BIO_EP, 'narration.mp3')), a, BIO_TXT); r = None
        else:
            mp3 = os.path.join(R, item['voz']); a = json.load(open(re.sub(r'\.mp3$', '.tempos.json', mp3)))['alinhamento']
            clip, segs = de_alinhamento(pcm(mp3), a, item['texto']); r = None
        if r is None:   # volume pela fala do próprio recorte
            fal = np.concatenate([clip[int(s[0] * SR):int(s[1] * SR)] for s in segs]); r = np.sqrt((fal ** 2).mean())
        clip = limita(clip * (ref / r), teto)
        m = int(0.01 * SR); clip[:m] *= np.linspace(0, 1, m); clip[-m:] *= np.linspace(1, 0, m)
        for s in segs:
            s = list(s); s[0] = round(s[0] + cursor, 2); s[1] = round(s[1] + cursor, 2)
            if len(s) > 3 and s[3]: s[3] = [[round(p + cursor, 2), round(q + cursor, 2)] for p, q in s[3]]
            if len(s) > 4 and s[4]: s[4] = [round(w + cursor, 2) for w in s[4]]
            frases.append(n0 + len(novos)); novos.append(s)
        if 'id' in item: ids[item['id']] = [novos[-len(segs)][0], novos[-1][1]]
        pista.append(clip); cursor += len(clip) / SR; grupos[-1][1] = novos[-1][1]
    pista.append(np.zeros(int(4 * SR)))
    nova = np.concatenate(pista)

    out = os.path.join(R, 'out', 'ig', cfg['fonte']); os.makedirs(out, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s24le',
                    os.path.join(out, 'narration.wav')], input=nova.tobytes(), check=True)
    nar = os.path.join(out, 'narration.mp3')
    if os.path.lexists(nar): os.remove(nar)
    os.symlink('narration.wav', nar)

    cartao_ig = round(grupos[-1][0] - 0.15, 3) if cfg.get('chamada_final') and grupos else None
    js = open(os.path.join(fonte, 'data.js'), encoding='utf-8').read()
    js += '\n// ---- versão do Instagram (tools/instagram_longo.py): frases novas, coladas depois do fim da narração da origem\n'
    js += ''.join(f'SEGS.push({json.dumps(s, ensure_ascii=False)});\n' for s in novos)
    js += f'const IG_EXTRA = {json.dumps(ids)};\nconst IG_GRUPOS = {json.dumps(grupos)};\n'
    if cartao_ig is not None: js += f'const IG_CARTAO = {cartao_ig};\n'
    open(os.path.join(out, 'data.js'), 'w', encoding='utf-8').write(js)

    sc = open(os.path.join(fonte, 'scenes.js'), encoding='utf-8').read()
    if cartao_ig is not None:
        sc += ('\n// ---- versão do Instagram: o cartão final entra com a chamada do app (o último grupo de frases novas)\n'
               '(() => { const k = SCENES.findIndex((s) => s.end); const s0 = SCENES[k], d = IG_CARTAO - s0.a, f0 = s0.f;\n'
               '  SCENES[k] = { ...s0, a: IG_CARTAO, cut: true, f: (t) => f0(t - d) }; })();\n')
    if cfg.get('cenas'): sc += '\n' + open(os.path.join(ep_dir, cfg['cenas']), encoding='utf-8').read()
    open(os.path.join(out, 'scenes.js'), 'w', encoding='utf-8').write(sc)

    saida = {'nome': cfg['nome'], 'frases': frases, 'cta': False}
    for k in ('gancho', 'gancho_ate', 'refs', 'folga'):
        if k in cfg: saida[k] = cfg[k]
    if cfg.get('cartao'):
        saida['cartao'] = cfg['cartao']; saida['cartao_inicio'] = round(novos[-1][1] + 0.6 if novos else D['AUDIO_END'] + 0.2, 3)
    corte = {'fonte': os.path.relpath(out, os.path.join(R, 'episodios')), 'saidas': [saida]}
    cj = os.path.join(out, 'corte.json'); json.dump(corte, open(cj, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for s in novos: print(f'  + [{s[0]:.2f}, {s[1]:.2f}] {s[2]}')
    print(f'{len(frases)} frases ({len(novos)} novas); cartão no fim: {cartao_ig}; ids: {ids}')
    subprocess.run(['node', os.path.join(R, 'tools', 'corte.cjs'), cj], cwd=R, check=True, env={**os.environ, **({'SO_MAPA': '1'} if so_mapa else {})})


if __name__ == '__main__':
    main()
