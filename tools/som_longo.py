#!/usr/bin/env python3
"""Som da versão do Instagram de um longo (tools/instagram_longo.py): música da biblioteca, efeitos da animação e mixagem.

    python3 tools/som_longo.py episodios/<ep>/instagram.json [--so-fundo]

Entra out/<nome>.mp4, que o corte.cjs gera só com a voz (ele é guardado como out/<nome>-sem-trilha.mp4), e sai
out/<nome>.mp4 com o som final. O vídeo não é recodificado.

- Voz: o áudio do próprio vídeo, sempre na frente. A música abaixa quando a voz fala e sobe nas pausas e viradas.
- Música: nenhuma chamada à ElevenLabs. Trechos de peças já geradas para outros episódios (episodios/*/sons/*.mp3;
  o .json ao lado de cada uma diz as seções). Ver as peças e as seções: python3 tools/som_longo.py --pecas
- Efeitos: os da animação (passos, falas, grifos, cartões), pelo tools/eventos.cjs e o tools/trilha.py, sem a música
  sintetizada (volume 0), nos valores aprovados no salmo-22.
- Mixagem: -14 LUFS, pico em -1,2 dBFS (o mesmo molde do som da nova-jerusalem).

O plano fica no campo "som" do instagram.json:
  "musica": [[de, ate, peca, off, nivel, ent, sai, alinha], ...]
      de, ate   onde o trecho começa e acaba: um número (segundos da narração da versão, a de out/ig/<ep>), "f12" (início
                da frase 12), "F12" (fim da frase 12) ou "v30.5" (segundos do vídeo final)
      peca      "<ep>/sons/<nome>" (sem .mp3)
      off       o ponto da peça que toca em "de" (ou em "alinha", se houver: a peça é deslocada para esse ponto cair ali)
      nivel     LU em relação à voz enquanto ela fala (padrão -18); entre colchetes, ["pico", dB], o pico do trecho em
                relação ao pico da voz (trecho sem fala)
      ent, sai  fades em segundos (padrão 0,8 e 1,0)
  "golpes": [[quando, peca, off, dur, pico], ...]   um golpe de orquestra (as seções "capituloN" das peças: um golpe
                grave com taiko no começo), com o pico em dB em relação ao pico da voz
  "efeitos": {"passos": 0.3, "voz": 0.45, "grifa": 0.35, "cartao": 0.45}   volumes dos efeitos da animação (false: sem)
  "trilha": "episodios/<ep>/trilha.json"   usa o trilha.json da origem (efeitos marcados à mão) no lugar do padrão
"""
import json, os, subprocess, sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from instagram_longo import dados  # noqa: E402

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR, CR = 48000, 1000
db2 = lambda x: 10 ** (x / 20)
dB = lambda x: 20 * np.log10(np.maximum(x, 1e-9))
TETO = -1.2
DUCK = dict(medio=5.5, grave=1.0, agudo=2.0, peito=4.0)


def pecas():
    import glob
    for j in sorted(glob.glob(os.path.join(R, 'episodios', '*', 'sons', '*.json'))):
        d = json.load(open(j)); cp = d.get('composition_plan') or d; t = 0.0
        nome = os.path.relpath(j, os.path.join(R, 'episodios'))[:-5]
        if 'sections' not in cp: print(f'{nome}: {str(d.get("prompt", ""))[:120]}'); continue
        for s in cp['sections']:
            dur = s.get('duration_ms', 0) / 1000
            print(f"{nome} {t:5.1f}-{t + dur:5.1f} {s.get('section_name', '')}: {', '.join(s.get('positive_local_styles', [])[:2])[:100]}")
            t += dur


# ------------------------------------------------------------------ áudio
MARCA = 'som_longo'
def mixado(p):  # o vídeo saiu deste script (já tem música e efeitos)?
    if not os.path.exists(p): return False
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format_tags=comment', '-of', 'csv=p=0', p],
                       capture_output=True, text=True)
    return r.stdout.strip() == MARCA


def ler(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-af', f'aresample={SR}', '-ac', '2', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
CACHE = {}
def peca(nome):
    if nome not in CACHE: CACHE[nome] = ler(os.path.join(R, 'episodios', nome + '.mp3'))
    return CACHE[nome]
def gravar(x, caminho):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', caminho],
                   input=x.astype(np.float32).tobytes(), check=True)
def lufs(x):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128=peak=true',
                        '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True)
    txt = r.stderr.decode(); fm = txt[txt.rfind('Summary:'):]
    return float(fm.split('I:')[1].split('LUFS')[0]), float(fm.split('Peak:')[1].split('dBFS')[0])

def _blocos(x, fn, bloco=30.0, borda=1.0):
    if len(x) <= int((bloco + 2 * borda) * SR): return fn(x)
    o = np.zeros_like(x); b, e = int(bloco * SR), int(borda * SR)
    for i in range(0, len(x), b):
        a0, a1 = max(0, i - e), min(len(x), i + b + e)
        y = fn(x[a0:a1]); o[i:min(len(x), i + b)] = y[i - a0:i - a0 + min(b, len(x) - i)]
    return o
def _fft(x):
    n = len(x); m = 1 << (n - 1).bit_length()
    return np.fft.rfft(x, m, axis=0), np.fft.rfftfreq(m, 1 / SR), n, m
def passa(x, lo=None, hi=None, ordem=3):
    def fn(y):
        X, f, n, m = _fft(y); g = np.ones_like(f)
        if lo: g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-6)) ** (2 * ordem))
        if hi: g *= 1 / np.sqrt(1 + (f / hi) ** (2 * ordem))
        return np.fft.irfft(X * (g[:, None] if y.ndim == 2 else g), m, axis=0)[:n]
    return _blocos(x, fn)
def eq(x, pontos):
    def fn(y):
        X, f, n, m = _fft(y)
        g = db2(np.interp(np.log10(np.maximum(f, 1)), np.log10([p[0] for p in pontos]), [p[1] for p in pontos]))
        return np.fft.irfft(X * (g[:, None] if y.ndim == 2 else g), m, axis=0)[:n]
    return _blocos(x, fn)
def nivel(x, jan=0.03):
    m = x.mean(1) if x.ndim == 2 else x
    h = SR // CR; n = len(m) // h
    p = (m[:n * h] ** 2).reshape(n, h).mean(1); k = max(1, int(jan * CR))
    c = np.cumsum(np.concatenate([np.zeros(1), p])); i = np.arange(n)
    a, b = np.maximum(0, i - k // 2), np.minimum(n, i + k // 2 + 1)
    return np.sqrt((c[b] - c[a]) / (b - a))
def seguidor(e, ataque=0.01, solta=0.25):
    ka, ks = np.exp(-1 / (ataque * CR)), np.exp(-1 / (solta * CR)); o = np.empty_like(e); y = 0.0
    for i, x in enumerate(e):
        y = ka * y + (1 - ka) * x if x > y else ks * y + (1 - ks) * x
        o[i] = y
    return o
def subir(g, n):
    return np.interp(np.arange(n) / SR, (np.arange(len(g)) + 0.5) / CR, g)
def rampa(n, sobe=True):
    r = 0.5 - 0.5 * np.cos(np.pi * np.arange(n) / max(1, n))
    return r if sobe else r[::-1]
def fades(x, ent, sai):
    x = x.copy(); a, b = min(len(x), int(ent * SR)), min(len(x), int(sai * SR))
    if a: x[:a] *= rampa(a)[:, None]
    if b: x[-b:] *= rampa(b, False)[:, None]
    return x
def celular(x):
    """Harmônicos do grave, para a música não sumir no alto-falante do celular."""
    lo_ = passa(x, hi=170); pk = np.abs(lo_).max() * 0.3 + 1e-9
    h = passa(np.tanh(lo_ / pk) * pk, lo=230, hi=1500, ordem=2)
    return eq(x + h, [(20, 0), (250, 0), (450, -1.5), (700, 0), (1200, 0), (2500, 3), (9000, 3), (16000, 0)])


def main():
    if '--pecas' in sys.argv: return pecas()
    cfg_path = sys.argv[1]; cfg = json.load(open(cfg_path, encoding='utf-8')); som = cfg.get('som', {})
    nome = cfg['nome']; var = os.path.join(R, 'out', 'ig', cfg['fonte'])
    S = dados(var)['SEGS']
    corte = json.load(open(os.path.join(R, 'out', nome + '.corte.json')))
    tre = corte['trechos']
    cru, final = os.path.join(R, 'out', nome + '-sem-trilha.mp4'), os.path.join(R, 'out', nome + '.mp4')
    # out/<nome>.mp4 novo do corte.cjs (só a voz) vira o cru; o que este script gravou (marcado no comment) não
    if os.path.exists(final) and not mixado(final) and (not os.path.exists(cru) or os.path.getmtime(final) > os.path.getmtime(cru)):
        os.replace(final, cru)
    if mixado(cru): sys.exit(f'{cru} já tem música: refaça a voz com o corte.cjs (instagram_longo.py) antes')

    def vt(t):
        """Tempo da narração da versão -> tempo do vídeo. Os trechos podem vir fora de ordem (o gancho novo, gravado
        depois do fim da narração, abre o vídeo); fora deles, a borda do trecho mais perto."""
        acc, perto = 0.0, None
        for a, b in tre:
            if a <= t <= b: return acc + t - a
            d, borda = (a - t, acc) if t < a else (t - b, acc + b - a)
            if perto is None or d < perto[0]: perto = (d, borda)
            acc += b - a
        return perto[1]
    def quando(x):
        if isinstance(x, str):
            if x[0] == 'v': return float(x[1:])
            if x[0] == 'f': return vt(S[int(x[1:])][0])
            if x[0] == 'F': return vt(S[int(x[1:])][1])
        return vt(float(x))

    # ------------------------------------------------------------ voz
    voz = ler(cru); N = len(voz); DUR = N / SR
    ev = nivel(passa(voz, lo=150, hi=5000), 0.02); ref = np.percentile(dB(ev[ev > ev.max() * 0.03]), 80)
    fala = seguidor(np.clip((dB(ev) - (ref - 28)) / 16, 0, 1), 0.012, 0.22)
    LENTA = subir(seguidor(fala, 0.04, 0.4), N)
    JF = np.repeat(fala > 0.5, SR // CR)[:N]; JF = np.concatenate([JF, np.zeros(N - len(JF), bool)])
    Lv = lufs(voz[JF])[0]; PV = np.abs(voz).max()
    def abaixar(x, medio=4.0, grave=0.8, agudo=1.5, peito=3.0, i0=0):
        lo_, hi_ = passa(x, hi=150), passa(x, lo=5000); pe = passa(x, hi=400) - lo_; me = x - lo_ - pe - hi_
        E = LENTA[i0:i0 + len(x)]
        return lo_ * db2(-grave * E)[:, None] + pe * db2(-peito * E)[:, None] + me * db2(-medio * E)[:, None] + hi_ * db2(-agudo * E)[:, None]

    # ------------------------------------------------------------ música
    MUS = np.zeros((N, 2)); rel = []
    for m in som.get('musica', []):
        de, ate, nome_p, off = m[:4]; alvo = m[4] if len(m) > 4 and m[4] is not None else -18
        ent = m[5] if len(m) > 5 else 0.8; sai = m[6] if len(m) > 6 else 1.0
        t0, t1 = quando(de), min(DUR, quando(ate))
        if len(m) > 7 and m[7] is not None: off = off + (t0 - quando(m[7]))
        x = peca(nome_p); i0 = int(off * SR); n = int((t1 - t0) * SR)
        y = np.zeros((n, 2)); c = x[max(0, i0):max(0, i0) + n]; y[:len(c)] = c; y = fades(y, ent, sai)
        i = int(t0 * SR); y = y[:N - i]
        j = np.zeros(N, bool); j[i:i + len(y)] = True; jf = j & JF
        if isinstance(alvo, list): g = dB(PV) + alvo[1] - dB(np.abs(y).max())
        elif jf.sum() > SR * 1.5: g = (Lv + alvo) - lufs(abaixar(y, i0=i, **DUCK)[jf[i:i + len(y)]])[0]
        else: g = (Lv + alvo) - lufs(y)[0]
        g = float(np.clip(g, -30, 12)); MUS[i:i + len(y)] += y * db2(g); rel.append((t0, t1, nome_p.split('/')[-1], off, g))
    MUS = abaixar(celular(eq(MUS, [(20, -4), (60, -1), (120, 0), (16000, 0)])), **DUCK) if rel else MUS
    for q in som.get('golpes', []):
        t, nome_p, off, dur, pico = q
        x = peca(nome_p)[int(off * SR):int((off + dur) * SR)]; x = fades(x, 0.004, dur * 0.6)
        i = int(quando(t) * SR); x = x[:N - i]
        MUS[i:i + len(x)] += x / (np.abs(x).max() + 1e-9) * PV * db2(pico)

    # ------------------------------------------------------------ efeitos da animação
    EF = np.zeros((N, 2)); efs = som.get('efeitos', {'passos': 0.3, 'voz': 0.45, 'grifa': 0.35, 'cartao': 0.45})
    if efs is not False:
        ep_rel = os.path.relpath(var, os.path.join(R, 'episodios'))
        if som.get('trilha'): tj = json.load(open(os.path.join(R, som['trilha']), encoding='utf-8'))
        else: tj = {'volume': 0, 'efeitos_volume': 4.0, 'piano': False, 'eventos': efs, 'secoes': []}
        tj['volume'] = 0
        json.dump(tj, open(os.path.join(var, 'trilha.json'), 'w'), ensure_ascii=False)
        if not os.path.exists(os.path.join(var, 'eventos.json')) or '--eventos' in sys.argv:
            subprocess.run(['node', 'tools/eventos.cjs', ep_rel], cwd=R, check=True)
        sai_ef = os.path.join(R, 'out', nome + '-efeitos.mp4')
        subprocess.run(['python3', 'tools/trilha.py', cru, sai_ef, '--roteiro', os.path.join(var, 'trilha.json'),
                        '--corte', os.path.join(R, 'out', nome + '.corte.json'), '--so-fundo'], cwd=R, check=True)
        e = ler(sai_ef)[:N]; EF[:len(e)] = e
        # os efeitos abrem espaço para a voz só na faixa em que ela mora
        EF = abaixar(EF, medio=3.0, grave=0.0, agudo=1.0, peito=2.0)

    # ------------------------------------------------------------ mixagem
    fundo = MUS + EF
    def picos(y):
        h = SR // CR; n = N // h
        return np.abs(y[:n * h]).reshape(n, h, 2).max((1, 2))
    def caber(voz_, fundo_, solta=0.12):
        pv, pf, pm = picos(voz_), picos(fundo_), picos(voz_ + fundo_)
        g_ = np.where(pm > db2(TETO), np.clip((db2(TETO) - pv) / np.maximum(pf, 1e-9), 0.2, 1), 1.0)
        g_ = np.minimum.reduce([np.roll(g_, s_) for s_ in range(-5, 2)])
        o = np.empty_like(g_); y = 1.0; ks = np.exp(-1 / (solta * CR))
        for i, a in enumerate(g_):
            y = a if a < y else ks * y + (1 - ks) * a; o[i] = y
        return fundo_ * subir(o, N)[:, None], o
    def limitar(x, solta=0.08):
        pk = picos(x); g = np.minimum(1, db2(TETO) / np.maximum(pk, 1e-9))
        g = np.minimum.reduce([np.roll(g, s) for s in range(-4, 2)])
        o = np.empty_like(g); y = 1.0; ks = np.exp(-1 / (solta * CR))
        for i, a in enumerate(g):
            y = a if a < y else ks * y + (1 - ks) * a; o[i] = y
        return np.clip(x * subir(o, N)[:, None], -db2(TETO), db2(TETO))
    g = min(-14.0 - lufs(voz + fundo)[0], TETO - 0.1 - dB(PV))
    fundo_f, red = caber(voz * db2(g), fundo * db2(g))
    mix = limitar(voz * db2(g) + fundo_f)

    L, P = lufs(mix)
    print(f'voz {Lv:.1f} LUFS | mix {L:.1f} LUFS, pico {P:.1f} dBFS | o fundo cedeu à voz em {100 * (red < 0.9).mean():.1f}% do tempo')
    for t0, t1, n_, off, gl in rel:
        j = np.zeros(N, bool); j[int(t0 * SR):int(t1 * SR)] = True; jm, jp = j & JF, j & ~JF
        lin = f'  {n_:12s} {t0:6.1f}-{t1:6.1f} s (peça {off:5.1f} s, ganho {gl:+5.1f} dB):'
        if jm.sum() > SR: lin += f' na fala {lufs(MUS[jm])[0] - lufs(voz[jm])[0]:+5.1f} LU;'
        if jp.sum() > SR * 0.5: lin += f' nas pausas {lufs(MUS[jp])[0] - Lv:+5.1f} LU'
        print(lin)
    print(f'  fundo inteiro (música + efeitos) na fala: {lufs(fundo[JF])[0] - lufs(voz[JF])[0]:+5.1f} LU em relação à voz')
    wav = os.path.join(R, 'out', nome + '-som.wav'); gravar(mix, wav)
    if '--so-fundo' in sys.argv: gravar(fundo_f, os.path.join(R, 'out', nome + '-fundo.wav'))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', cru, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac',
                    '-b:a', '256k', '-ar', str(SR), '-metadata', f'comment={MARCA}', '-movflags', '+faststart', final], check=True)
    print('->', os.path.relpath(final, R))


if __name__ == '__main__':
    main()
