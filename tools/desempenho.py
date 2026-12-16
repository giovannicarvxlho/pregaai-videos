#!/usr/bin/env python3
"""Desempenho de um episódio nas redes: a aposta do roteiro contra o resultado.

Uso:
  python3 tools/desempenho.py --sql <ep>                  # imprime a consulta do banco
  python3 tools/desempenho.py <ep> --dados <arquivo.json>  # grava episodios/<ep>/desempenho.md
  (com <ep> = todos, a consulta traz todos os episódios ligados e grava um desempenho.md em cada)

Os números vêm do esquema `social` do Supabase do app (projeto bxemdgjuviwbdxsrdvzc), que é
fechado (RLS sem políticas). Quem gera roda a consulta do `--sql` pelo conector do Supabase
(execute_sql) e salva o resultado (a lista do campo `posts`) num arquivo .json. Os posts entram
no episódio pela tabela `social.episodio_posts` (plataforma, post_id, episodio, peca).

O que sai no desempenho.md:
  1. Uma linha por peça publicada: views, retenção em 3, 10 e 30 s, tempo médio, terminou e origem.
  2. A previsão do bloco Aposta do roteiro.md contra o longo do TikTok (ou o curto nativo).
  3. Onde o público sai: a retenção no começo de cada parte e as frases com a maior queda, com
     os tempos do data.js. Só nas peças com a mesma linha do tempo do data.js (longo, versão
     vertical do longo e curto nativo); recorte do corte.json fica só com 3, 10 e 30 s.
"""
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
BRT = timezone(timedelta(hours=-3))

SQL = """-- compacta: a curva de retenção só leva os pontos em que o valor muda (no YouTube, 1 em 2 ou 1 em 5),
-- e o diário só os 8 primeiros dias
select json_agg(x order by x->>'publicado_em') as posts from (
  select json_build_object(
    'episodio', e.episodio, 'plataforma', p.plataforma, 'post_id', p.post_id, 'peca', e.peca,
    'publicado_em', p.publicado_em, 'duracao_s', p.duracao_s, 'url', p.url,
    'leitura', (select json_build_object('lido_em', l.lido_em, 'views', l.views, 'extra', l.extra)
                 from social.leituras l where l.plataforma = p.plataforma and l.post_id = p.post_id
                 order by l.lido_em desc limit 1),
    'leitura_48h', (select json_build_object('lido_em', l.lido_em, 'views', l.views) from social.leituras l
                 where l.plataforma = p.plataforma and l.post_id = p.post_id
                   and l.lido_em between p.publicado_em + interval '40 hours' and p.publicado_em + interval '60 hours'
                 order by abs(extract(epoch from l.lido_em - (p.publicado_em + interval '48 hours'))) limit 1),
    'leitura_7d', (select json_build_object('lido_em', l.lido_em, 'views', l.views) from social.leituras l
                 where l.plataforma = p.plataforma and l.post_id = p.post_id
                   and l.lido_em between p.publicado_em + interval '6 days' and p.publicado_em + interval '8 days'
                 order by abs(extract(epoch from l.lido_em - (p.publicado_em + interval '7 days'))) limit 1),
    'relatorios', json_build_object(
      'retencao', json_build_object('linhas', (select json_agg(json_build_array(s, v) order by s) from (
          select round((a.e->>0)::numeric, 2) s, round((a.e->>1)::numeric, 2) v,
                 lag(round((a.e->>1)::numeric, 2)) over (order by a.n) pv, lead(a.n) over (order by a.n) nx
          from social.relatorios r, jsonb_array_elements(r.dados->'linhas') with ordinality a(e, n)
          where r.plataforma = p.plataforma and r.post_id = p.post_id and r.tipo = 'retencao'
            -- YouTube: 100 pontos por vídeo; fica 1 em 2 no longo e 1 em 5 no Short
            and (p.plataforma <> 'youtube' or a.n % (case when p.duracao_s > 180 then 2 else 5 end) = 1
                 or a.n = jsonb_array_length(r.dados->'linhas'))
            -- recorte do corte.json: só os 31 s iniciais (3, 10 e 30 s); a análise por frase é do longo e do curto nativo
            and (e.peca in ('longo', 'longo-vertical', 'curto')
                 or (a.e->>0)::numeric * (case when p.plataforma = 'youtube' then p.duracao_s else 1 end) <= 31)) q
        where pv is null or v <> pv or nx is null)),
      'origem', (select r.dados from social.relatorios r
                 where r.plataforma = p.plataforma and r.post_id = p.post_id and r.tipo = 'origem'),
      'diario', (select json_build_object('colunas', json_build_array('day', 'views', 'averageViewDuration'),
                   'linhas', json_agg(json_build_array(d->>0, (d->>1)::numeric, round((d->>4)::numeric)) order by d->>0))
                 from social.relatorios r, jsonb_array_elements(r.dados->'linhas') d
                 where r.plataforma = p.plataforma and r.post_id = p.post_id and r.tipo = 'diario'
                   and (d->>0)::date <= (p.publicado_em at time zone 'America/Sao_Paulo')::date + 8)),
    'comentarios', (select count(*) from social.comentarios c
                 where c.plataforma = p.plataforma and c.post_id = p.post_id)
  ) as x
  from social.episodio_posts e join social.posts p using (plataforma, post_id)
  where e.episodio = '{ep}' or '{ep}' = 'todos'
) t;"""

REDES = {'youtube': 'YouTube', 'tiktok': 'TikTok', 'instagram': 'Instagram'}
ORIGEM_YT = {'SHORTS': 'feed de Shorts', 'RELATED_VIDEO': 'sugeridos', 'YT_SEARCH': 'busca',
             'BROWSE': 'início', 'SUBSCRIBER': 'inscritos', 'NO_LINK_OTHER': 'outros',
             'YT_CHANNEL': 'canal', 'NOTIFICATION': 'notificação', 'EXT_URL': 'link de fora',
             'PLAYLIST': 'playlist', 'END_SCREEN': 'tela final', 'YT_OTHER_PAGE': 'outra página'}
ORIGEM_TT = {'para_voce': 'Para Você', 'perfil': 'perfil', 'busca': 'busca', 'seguindo': 'seguindo',
             'mensagem': 'mensagem', 'outros': 'outros', 'som': 'som'}


def num(v):
    if v is None:
        return '—'
    v = float(v)
    if v >= 1_000_000:
        return f'{v / 1_000_000:.1f} mi'.replace('.', ',')
    if v >= 10_000:
        return f'{v / 1000:.0f} mil'
    return f'{v:,.0f}'.replace(',', '.')


def pct(v):
    return '—' if v is None else f'{v:.0f}%'


def data_br(iso):
    return datetime.fromisoformat(iso).astimezone(BRT)


# ---------- data.js ----------

def ler_data_js(ep):
    f = RAIZ / 'episodios' / ep / 'data.js'
    if not f.exists():
        return None
    txt = f.read_text(encoding='utf-8')
    segs = []
    for m in re.finditer(r"^\s*\[\s*([\d.]+),\s*([\d.]+),\s*(['\"])(.*?)(?<!\\)\3", txt, re.M):
        frase = re.sub(r'\s*\|\s*', ' ', m.group(4)).replace("\\'", "'").replace('\\"', '"')
        frase = re.sub(r'[*!]', '', frase).strip()
        segs.append((float(m.group(1)), float(m.group(2)), frase))
    partes = re.search(r'const PARTS\s*=\s*\[([^\]]*)\]', txt)
    speed = re.search(r'const SPEED\s*=\s*([\d.]+)', txt)
    return {
        'segs': segs,
        'partes': [int(x) for x in partes.group(1).split(',') if x.strip()] if partes else [0],
        'speed': float(speed.group(1)) if speed else 1.0,
    }


# ---------- curvas de retenção ----------

def curva(post):
    """Lista de (segundo do vídeo, % que ainda assiste), ou None."""
    rel = (post.get('relatorios') or {}).get('retencao') or {}
    linhas = rel.get('linhas') or []
    if not linhas:
        return None
    if post['plataforma'] == 'tiktok':
        return [(float(s), float(v)) for s, v in linhas]
    dur = post.get('duracao_s')
    if not dur:
        return None
    # YouTube: elapsedVideoTimeRatio (0 a 1) e audienceWatchRatio (fração de quem começou)
    return [(float(r[0]) * dur, float(r[1]) * 100) for r in linhas]


def em(cv, t):
    if not cv or t > cv[-1][0] + 1:
        return None
    ant = cv[0]
    for s, v in cv:
        if s >= t:
            if s == ant[0]:
                return v
            return ant[1] + (v - ant[1]) * (t - ant[0]) / (s - ant[0])
        ant = (s, v)
    return cv[-1][1]


def origem(post):
    rel = (post.get('relatorios') or {}).get('origem') or {}
    linhas = rel.get('linhas') or []
    if not linhas:
        return '—'
    if post['plataforma'] == 'tiktok':
        top = sorted(linhas, key=lambda r: -float(r[1] or 0))[:2]
        return ', '.join(f'{ORIGEM_TT.get(o, o)} {float(v):.0f}%' for o, v in top if v)
    total = sum(float(r[1] or 0) for r in linhas) or 1
    top = sorted(linhas, key=lambda r: -float(r[1] or 0))[:2]
    return ', '.join(f'{ORIGEM_YT.get(o, o.lower())} {100 * float(v) / total:.0f}%' for o, v, *_ in top)


def diario(post):
    rel = (post.get('relatorios') or {}).get('diario') or {}
    cols = rel.get('colunas') or []
    if 'day' not in cols:
        return []
    i_d, i_v = cols.index('day'), cols.index('views')
    i_m = cols.index('averageViewDuration') if 'averageViewDuration' in cols else None
    return [(r[i_d], r[i_v], r[i_m] if i_m is not None else None) for r in rel.get('linhas') or []]


def views_ate(post, horas):
    """Views até N horas depois de publicar: leitura mais perto, ou o diário do YouTube."""
    chave = {48: 'leitura_48h', 168: 'leitura_7d'}[horas]
    if post.get(chave):
        return post[chave]['views']
    dias = diario(post)
    if not dias:
        return None
    pub = data_br(post['publicado_em']).date()
    limite = pub + timedelta(days=horas // 24)
    hoje = datetime.now(BRT).date()
    if limite >= hoje:
        return None
    return sum(v for d, v, _ in dias if d <= limite.isoformat())


def tempo_medio(post):
    extra = (post.get('leitura') or {}).get('extra') or {}
    if extra.get('tempo_medio_s') is not None:
        return float(extra['tempo_medio_s'])
    if extra.get('ig_reels_avg_watch_time') is not None:  # Instagram: em milissegundos
        return float(extra['ig_reels_avg_watch_time']) / 1000
    dias = diario(post)
    tot = sum(v for _, v, _ in dias if v)
    if tot:
        return sum(v * (m or 0) for _, v, m in dias) / tot
    return None


def ficou_3s(post, cv):
    """Retenção em 3 s; no Instagram, 100 menos a taxa de pulo (quem saiu antes dos 3 s)."""
    v = em(cv, 3)
    if v is None and post['plataforma'] == 'instagram':
        pulo = ((post.get('leitura') or {}).get('extra') or {}).get('reels_skip_rate')
        v = None if pulo is None else 100 - float(pulo)
    return v


def terminou(post):
    extra = (post.get('leitura') or {}).get('extra') or {}
    t = extra.get('terminou')
    return None if t is None else float(t) * 100


# ---------- aposta ----------

def ler_aposta(ep):
    f = RAIZ / 'episodios' / ep / 'roteiro.md'
    if not f.exists():
        return None, {}
    txt = f.read_text(encoding='utf-8')
    m = re.search(r'^## Aposta\s*\n(.*?)(?=^## |\Z)', txt, re.S | re.M)
    if not m:
        return None, {}
    bloco = m.group(1).strip()
    prev = re.search(r'\*\*Previs[aã]o \(TikTok, 48 h\):\*\*(.*)', bloco)
    itens = {}
    if prev:
        for parte in prev.group(1).split('·'):
            parte = parte.strip()
            mm = re.match(r'(3 s|10 s|30 s|tempo m[ée]dio|views de quem n[aã]o segue|views|terminou)\s+(.+)', parte)
            if mm:
                itens[mm.group(1).replace('é', 'e')] = mm.group(2).split('Confiança')[0].strip(' .')
    return bloco, itens


def valor(txt):
    """'40 mil' -> 40000; '60%' -> 60; '90 s' -> 90; '1,5 mi' -> 1500000."""
    m = re.match(r'([\d.,]+)\s*(mil|mi)?', txt.strip())
    if not m:
        return None
    v = float(m.group(1).replace('.', '').replace(',', '.'))
    return v * {'mil': 1e3, 'mi': 1e6}.get(m.group(2), 1)


def faixa(txt):
    m = re.search(r'\(([^)]*?)\s+a\s+([^)]*?)\)', txt)
    if not m:
        return None, None
    a, b = m.group(1), m.group(2)
    unid = re.search(r'(mil|mi)\s*$', b)
    if unid and not re.search(r'(mil|mi)', a):
        a += ' ' + unid.group(1)
    return valor(a), valor(b)


# ---------- saída ----------

def linha_mesma_do_data(post, ep):
    """A peça segue a linha do tempo do data.js? (longo, vertical do longo ou curto nativo)."""
    if post['peca'] in ('longo', 'longo-vertical'):
        return True
    if post['peca'] == 'curto':
        return not (RAIZ / 'episodios' / ep / 'corte.json').exists()
    return False


def queda_por_frase(cv, dados, n=5):
    speed = dados['speed']
    segs = dados['segs']
    fim = cv[-1][0]
    quedas = []
    for i, (a, b, frase) in enumerate(segs):
        ini, fim_f = a / speed, (segs[i + 1][0] if i + 1 < len(segs) else b) / speed
        if ini < 3 or fim_f > fim:
            continue
        va, vb = em(cv, ini), em(cv, fim_f)
        if va is None or vb is None:
            continue
        dur = fim_f - ini
        # a curva do TikTok vem em % inteiros: frase curta ou queda de 1 ponto é arredondamento
        if dur < 2 or va - vb < 1.5:
            continue
        quedas.append(((va - vb) / dur * 10, va - vb, ini, i, frase))
    quedas.sort(reverse=True)
    return quedas[:n]


def corta(txt, n):
    txt = txt.strip()
    return txt if len(txt) <= n else txt[:n].rstrip(' ,.;') + '…'


def views_txt(p, agora):
    lei = p.get('leitura') or {}
    if lei.get('views') is None:
        return '—'
    lido = data_br(lei['lido_em'])
    return num(lei['views']) + (f' (até {lido:%d/%m})' if (agora - lido).days >= 2 else '')


def gerar(ep, posts):
    dados = ler_data_js(ep)
    bloco, prev = ler_aposta(ep)
    agora = datetime.now(BRT)
    lido = max((p['leitura']['lido_em'] for p in posts if p.get('leitura')), default=None)
    out = [f'# Desempenho: {ep}', '',
           f'Gerado por `tools/desempenho.py` em {agora:%Y-%m-%d %H:%M} (Brasília), com os dados do banco '
           f'(`social`, leitura mais recente {data_br(lido):%Y-%m-%d %H:%M}). '
           'Não edite à mão: rode o script de novo.' if lido else
           f'Gerado por `tools/desempenho.py` em {agora:%Y-%m-%d %H:%M} (Brasília). Sem leituras no banco ainda.', '']

    out += ['## Peças publicadas', '',
            '| Rede | Peça | Publicado | Idade | Views | 48 h | 7 dias | 3 s | 10 s | 30 s | Tempo médio | Terminou | Origem |',
            '|---|---|---|---|---|---|---|---|---|---|---|---|---|']
    for p in sorted(posts, key=lambda p: (list(REDES).index(p['plataforma']), p['publicado_em'])):
        pub = data_br(p['publicado_em'])
        idade = (agora - pub).days
        cv = curva(p)
        tm = tempo_medio(p)
        dur = p.get('duracao_s')
        tm_txt = '—' if tm is None else f'{tm:.0f} s' + (f' ({100 * tm / dur:.0f}%)' if dur else '')
        out.append('| ' + ' | '.join([
            REDES[p['plataforma']],
            f"[{p['peca']}]({p['url']})" if p.get('url') else p['peca'],
            f'{pub:%Y-%m-%d %H:%M}', f'{idade} d',
            views_txt(p, agora),
            num(views_ate(p, 48)), num(views_ate(p, 168)),
            pct(ficou_3s(p, cv)), pct(em(cv, 10)), pct(em(cv, 30)),
            tm_txt, pct(terminou(p)), origem(p),
        ]) + ' |')
    out += ['', 'Retenção em 3, 10 e 30 s: a % de quem começou o vídeo e ainda estava assistindo naquele segundo '
            '(TikTok pela Windsor; YouTube pelo relatório de retenção, que só vem em vídeo com views suficientes). '
            '"48 h" e "7 dias" saem da leitura mais perto dessa idade ou, no YouTube, da soma do relatório diário. '
            'No Instagram, o 3 s é 100% menos a taxa de pulo do Reel, e a API não dá a curva nem a duração. '
            'Nos Shorts do YouTube a curva passa de 100% quando o público volta e reassiste o começo. '
            'Views com "(até dd/mm)" vêm da última leitura que o banco tem daquela rede.', '']

    # aposta
    out += ['## Aposta e resultado', '']
    if not bloco:
        out += ['O `roteiro.md` não tem o bloco Aposta.', '']
    else:
        alvo = next((p for p in posts if p['plataforma'] == 'tiktok' and p['peca'] in ('longo', 'longo-vertical')), None) \
            or next((p for p in posts if p['plataforma'] == 'tiktok' and p['peca'] == 'curto'), None)
        if not prev:
            out += ['O bloco Aposta não tem a linha "Previsão (TikTok, 48 h)" no formato do AGENTS.md.', '']
        elif not alvo:
            out += ['Ainda não há peça do TikTok ligada a este episódio para comparar com a previsão.', '']
        else:
            idade_h = (agora - data_br(alvo['publicado_em'])).total_seconds() / 3600
            cv = curva(alvo)
            real = {
                '3 s': em(cv, 3), '10 s': em(cv, 10), '30 s': em(cv, 30),
                'tempo medio': tempo_medio(alvo), 'terminou': terminou(alvo),
                'views': views_ate(alvo, 48) if views_ate(alvo, 48) is not None else (alvo.get('leitura') or {}).get('views'),
            }
            nota_views = 'em 48 h' if alvo.get('leitura_48h') else f'agora, com {int(idade_h // 24)} d (sem leitura de 48 h no banco)'
            out += [f"Comparado com o {alvo['peca']} do TikTok. Retenção e tempo médio são do total até hoje; views {nota_views}.", '',
                    '| Métrica | Previsto | Real | |', '|---|---|---|---|']
            for k, rotulo in [('3 s', '3 s'), ('10 s', '10 s'), ('30 s', '30 s'), ('tempo medio', 'Tempo médio'),
                              ('views', 'Views'), ('terminou', 'Terminou')]:
                if k not in prev:
                    continue
                lo, hi = faixa(prev[k])
                r = real.get(k)
                if r is None:
                    veredito = 'sem dado'
                elif lo is not None and hi is not None:
                    veredito = 'dentro da faixa' if lo <= r <= hi else ('acima da faixa' if r > hi else 'abaixo da faixa')
                else:
                    veredito = ''
                if r is None:
                    r_txt = '—'
                elif k == 'views':
                    r_txt = num(r)
                elif k == 'tempo medio':
                    r_txt = f'{r:.0f} s'
                else:
                    r_txt = f'{r:.0f}%'
                out.append(f'| {rotulo} | {prev[k]} | {r_txt} | {veredito} |')
            out.append('')
        out += ['<details><summary>Bloco Aposta do roteiro</summary>', '', bloco, '', '</details>', '']

    # onde sai
    out += ['## Onde o público sai', '']
    feitas = 0
    for p in posts:
        cv = curva(p)
        if not cv or not dados or not linha_mesma_do_data(p, ep):
            continue
        feitas += 1
        speed = dados['speed']
        segs = dados['segs']
        out += [f"### {REDES[p['plataforma']]}, {p['peca']}", '',
                f'Abertura: {pct(em(cv, 0))} no início, {pct(em(cv, 3))} em 3 s, {pct(em(cv, 10))} em 10 s.', '']
        if len(dados['partes']) > 1:
            out += ['| Parte | Começa em | Ainda assistindo | Primeira frase |', '|---|---|---|---|']
            for n, i in enumerate(dados['partes']):
                if i >= len(segs):
                    continue
                t = segs[i][0] / speed
                v = em(cv, t)
                if v is None:
                    continue
                out.append(f'| {n + 1} | {int(t // 60)}:{int(t % 60):02d} | {v:.0f}% | {corta(segs[i][2], 80)} |')
            out.append('')
        quedas = queda_por_frase(cv, dados)
        if quedas:
            out += ['Frases com a maior queda (pontos perdidos por 10 s, depois dos 3 s iniciais):', '']
            for taxa, perda, t, i, frase in quedas:
                out.append(f'- {int(t // 60)}:{int(t % 60):02d}, frase {i} do SEGS: "{corta(frase, 110)}" ({perda:.1f} pontos, {taxa:.1f} por 10 s)')
            out.append('')
    if not feitas:
        out += ['Sem curva de retenção que siga a linha do tempo do `data.js` (longo ou curto nativo) por enquanto.', '']

    faltas = []
    if any(p['plataforma'] == 'tiktok' and not p.get('leitura_48h') for p in posts):
        faltas.append('TikTok: o banco só tem leituras a partir de 2026-12-16; vídeos anteriores ficam sem o número de 48 h.')
    if any(p['plataforma'] == 'instagram' for p in posts):
        faltas.append('Instagram: a conta antiga tem leituras só até 2026-11-30, e a @pregaai_portugues entrou no coletor em 2026-12-16; Reels anteriores ficam sem o número de 48 h e de 7 dias.')
    if not any(p.get('comentarios') for p in posts):
        faltas.append('Comentários: nenhum guardado para este episódio ainda.')
    if faltas:
        out += ['## O que ainda falta nos dados', ''] + [f'- {f}' for f in faltas] + ['']
    return '\n'.join(out)


def main():
    args = sys.argv[1:]
    if not args or args[0] in ('-h', '--help'):
        print(__doc__)
        return 1
    if '--sql' in args:  # aceita `--sql <ep>` e `<ep> --sql`
        resto = [a for a in args if a != '--sql']
        print(SQL.replace('{ep}', resto[0].replace("'", "''")))
        return 0
    ep = args[0]
    if '--dados' not in args:
        print('Falta --dados <arquivo.json> (resultado da consulta de --sql).', file=sys.stderr)
        return 1
    bruto = json.loads(Path(args[args.index('--dados') + 1]).read_text(encoding='utf-8'))
    if isinstance(bruto, list) and bruto and isinstance(bruto[0], dict) and 'posts' in bruto[0]:
        bruto = bruto[0]['posts']
    elif isinstance(bruto, dict) and 'posts' in bruto:
        bruto = bruto['posts']
    posts = bruto or []
    if not posts:
        print(f'Nenhum post ligado a {ep} em social.episodio_posts.', file=sys.stderr)
        return 1
    grupos = {}
    for p in posts:
        grupos.setdefault(p.get('episodio') or ep, []).append(p)
    if ep != 'todos':
        grupos = {ep: grupos.get(ep, posts)}
    for nome, lista in sorted(grupos.items()):
        pasta = RAIZ / 'episodios' / nome
        if not pasta.is_dir():
            print(f'! {nome}: pasta não existe, pulei', file=sys.stderr)
            continue
        (pasta / 'desempenho.md').write_text(gerar(nome, lista), encoding='utf-8')
        print(f'episodios/{nome}/desempenho.md: {len(lista)} peças')
    return 0


if __name__ == '__main__':
    sys.exit(main())
