#!/usr/bin/env python3
# Música composta para o repost "Deus abandonou Jesus na cruz? (Salmo 22)" (molde: nomes-de-deus/musica.py, aprovado pelo Giovanni
# em 2026-12-15): peças da ElevenLabs Music (music_v1, plano de composição com seções), uma por bloco, cada seção com a
# duração do trecho da narração que ela acompanha, para a música mudar onde a cena muda. Gera só o que ainda não existe
# em sons/ (cada geração gasta crédito).
#   python3 episodios/salmo-22-novo/musica.py [--so-plano] [--so gancho,trevas] [--refazer gancho]
# O tema: quatro notas simples e tristes, que voltam em cada uma das 7 frases, cada vez com uma cor (perdão, promessa,
# cuidado, abandono, sede, vitória, entrega), e abrem inteiras em "O caminho está aberto".
# Antes de rodar: node episodios/salmo-22-novo/tempos_som.cjs
import json, os, re, subprocess, sys, time, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
SONS = os.path.join(AQUI, 'sons')
os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'

D = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))
SEGS, FIM = D['SEGS'], D['DURATION']
at = lambda i: SEGS[i][0] - 0.25


def pw(i, w, n=1, d=0.0):
    """instante da n-ésima vez da palavra w na frase i"""
    nz = lambda x: re.sub(r'[^\w]', '', x, flags=re.U).lower()
    ws = [x for x in SEGS[i][2].replace('|', ' ').split() if x]
    ks = [k for k, x in enumerate(ws) if nz(x) == nz(w)]
    if len(ks) < n: sys.exit(f'✘ frase {i}: sem a palavra "{w}" ({n}ª vez)')
    return SEGS[i][4][ks[n - 1]] + d


GLOBAL = ['cinematic film score for an animated biblical story: Jesus on the cross and Psalm 22',
          'reverent, intimate and deeply emotional, one simple sorrowful four-note theme that returns and changes colour',
          'ancient Middle East colour: duduk, ney flute, oud, harp, solo cello, warm string orchestra, soft frame drum',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'choir', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar',
       'modern drum kit', 'solo piano', 'epic trailer hits', 'bombastic brass', 'christmas', 'jingle']
TEMA = 'the simple sorrowful four-note theme'
FIM_V = FIM

PECAS = [
    ('abertura', [
        ('pergunta', 0.0, at(2), ['D minor', 'starts immediately, no fade in', 'a cry of abandonment in the darkness', 'a deep low string drone and one soft frame drum hit, a lone duduk phrase, ominous and still'], ['happy', 'bright', 'fast']),
        ('salmo', at(2), at(5), ['hush, a secret', 'a solo cello plays ' + TEMA + ' once, quietly, over a soft drone', 'an ancient scroll, written centuries before'], ['loud', 'drums', 'full orchestra']),
        ('quatro', at(5), at(6), ['four soft frame drum beats, one for each scene, plucked oud between them', 'curiosity'], ['happy', 'loud']),
        ('promessa', at(6), at(8), ['warm strings swell slowly and stay unresolved', 'anticipation'], ['resolution', 'final chord', 'drums']),
    ]),
    ('cenas', [
        ('insultos', at(8), at(12), ['D minor', 'starts immediately, no fade in', 'a hill outside the city, a mocking crowd', 'low strings with uneasy plucked oud, a slow heavy frame drum'], ['happy', 'heroic', 'fast']),
        ('lideres', at(12), at(17), ['cold mockery', 'dissonant sustained strings, a duduk moans', 'oppressive weight'], ['happy', 'warm']),
        ('maos', at(17), at(21), ['solemn and tender', 'solo cello and harp, quiet', 'at the end a faint warm glow of hope'], ['loud', 'drums', 'happy']),
        ('roupas', at(21), at(29), ['soldiers casting lots at the foot of the cross', 'a dry rhythmic pattern of frame drum and plucked oud like dice, low strings underneath, indifferent and grim'], ['happy', 'epic']),
        ('veu', at(29), at(30), ['a sudden dramatic swell: tremolo strings rise and tear upward', 'a great curtain ripping from top to bottom'], ['happy', 'calm']),
    ]),
    ('grito', [
        ('grito', at(30), at(33), ['A minor', 'starts immediately, no fade in', 'three in the afternoon, darkness, a loud cry', 'a tremendous low string swell with a deep drum hit, then a raw duduk playing ' + TEMA], ['happy', 'bright']),
        ('peso', at(33), at(35), ['the weight of carrying what was not his', 'heavy slow low strings, aching'], ['happy', 'fast']),
        ('paulo', at(35), at(39), ['grave and reverent', 'warm strings and solo cello, slow, a sacrifice', 'deep compassion'], ['happy', 'drums', 'loud']),
        ('meu', at(39), at(42), ['intimate and tender, one small word: my', 'a solo ney flute plays ' + TEMA + ' softly with harp, almost a lullaby'], ['loud', 'drums']),
    ]),
    ('resposta', [
        ('virada', at(42), at(44), ['F major', 'starts immediately, no fade in', 'hush, the prayer is about to change', 'a single held string note, soft harp'], ['loud', 'sad']),
        ('respondeste', at(44), at(46), ['light dawning', 'warm strings open into major, ' + TEMA + ' now hopeful on the cello'], ['dark', 'sad', 'drums']),
        ('hebreus', at(46), at(48), ['tender and confident', 'harp, oud and warm strings, gentle movement'], ['loud', 'dark']),
        ('agiu', at(48), at(50), ['he has done it', 'a rising build with frame drum and full strings, triumphant but reverent'], ['sad', 'dark']),
        ('tumulo', at(50), at(51), ['the empty tomb at dawn', 'bright full orchestra, ' + TEMA + ' in glorious major'], ['sad', 'dark']),
        ('resposta', at(51), at(54), ['warm and quiet again', 'solo cello and strings, assurance, love'], ['loud', 'dark', 'drums']),
        ('hoje', at(54), FIM_V, ['a final warm statement of ' + TEMA + ' in major, strings and harp, resolves on a soft final chord'], ['dark', 'abrupt ending']),
    ]),
]

def chave():
    return os.environ.get('ELEVENLABS_API_KEY') or 'sem-chave'  # na nuvem a rede troca pela chave de verdade


def plano(secoes):
    return {'positive_global_styles': GLOBAL, 'negative_global_styles': NEG,
            'sections': [{'section_name': n, 'positive_local_styles': p, 'negative_local_styles': ng,
                          'duration_ms': int(round((b - a) * 1000)), 'lines': []} for n, a, b, p, ng in secoes]}


if __name__ == '__main__':
    so_plano = '--so-plano' in sys.argv
    refazer = sys.argv[sys.argv.index('--refazer') + 1] if '--refazer' in sys.argv else None
    so = sys.argv[sys.argv.index('--so') + 1].split(',') if '--so' in sys.argv else None
    tot, erro = 0.0, False
    for k, (nome, secoes) in enumerate(PECAS):
        dur = sum(b - a for _, a, b, _, _ in secoes); tot += dur
        curtas = [f'{n} {b - a:.2f}' for n, a, b, _, _ in secoes if b - a < 3]
        buraco = [f'{secoes[j][0]}' for j in range(1, len(secoes)) if abs(secoes[j][1] - secoes[j - 1][2]) > 0.01]
        if k and abs(secoes[0][1] - PECAS[k - 1][1][-1][2]) > 0.01: buraco.append('início da peça')
        print(f'{nome}: {dur:.1f} s, de {secoes[0][1]:.2f} a {secoes[-1][2]:.2f} s, {len(secoes)} seções'
              + (f'  ✘ curtas: {curtas}' if curtas else '') + (f'  ✘ buraco: {buraco}' if buraco else ''))
        erro |= bool(curtas or buraco)
    print(f'total {tot:.1f} s de música')
    if erro: sys.exit('✘ corrija as seções antes de gerar')
    if so_plano: sys.exit()
    for nome, secoes in PECAS:
        mp3, js = os.path.join(SONS, nome + '.mp3'), os.path.join(SONS, nome + '.json')
        if (so and nome not in so) or (os.path.exists(mp3) and refazer != nome):
            continue
        corpo = {'model_id': 'music_v1', 'composition_plan': plano(secoes), 'respect_sections_durations': True}
        req = urllib.request.Request(API + '/v1/music?output_format=mp3_44100_192', data=json.dumps(corpo).encode(),
                                     headers={'xi-api-key': chave(), 'Content-Type': 'application/json'})
        for tentativa in range(8):              # 429 (serviço ocupado): espera e tenta de novo
            try:
                with urllib.request.urlopen(req, timeout=900) as r:
                    open(mp3, 'wb').write(r.read())
                break
            except urllib.error.HTTPError as e:
                txt = e.read().decode(errors='replace')[:500]
                if e.code != 429 or tentativa == 7: sys.exit(f'✘ {nome}: ElevenLabs {e.code}: {txt}')
                time.sleep(25 + 15 * tentativa)
        json.dump({**corpo, 'inicio_no_video': secoes[0][1]}, open(js, 'w'), ensure_ascii=False)
        real = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
        print(f'  ✔ {os.path.relpath(mp3)}: {real:.1f} s')
