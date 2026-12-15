#!/usr/bin/env python3
# Música composta para o longo "Os 7 nomes de Deus" (molde: pilatos-lavou-as-maos/musica.py): peças da ElevenLabs Music
# (music_v1, plano de composição com seções), cada seção com a duração do trecho da narração que ela acompanha, para a
# música mudar onde a cena muda. Gera só o que ainda não existe em sons/ (cada geração gasta crédito).
#   python3 episodios/nomes-de-deus/musica.py [--so-plano] [--so hagar] [--refazer hagar]
# Piloto (2026-12-15): só a peça do bloco 11 (Hagar). O tema: quatro notas simples, que aparecem tímidas na fonte e
# inteiras em "Tu és o Deus que me vê".
import json, os, re, subprocess, sys, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
SONS = os.path.join(AQUI, 'sons')
os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'

src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
SEG = [tuple(map(float, re.match(r'\s*\[([\d.]+),\s*([\d.]+)', l).groups())) for l in src.split('\n') if l.strip().startswith('[') and "'" in l]
at = lambda i: SEG[i][0] - 0.25

GLOBAL = ['cinematic film score for an animated biblical story', 'intimate and emotional, one simple memorable four-note theme that returns and grows',
          'ancient Middle East colour: duduk, ney flute, oud, harp, warm string orchestra, soft frame drum',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'choir', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar', 'modern drum kit', 'solo piano', 'epic trailer hits', 'bombastic brass']

# (nome, [(seção, início, fim, estilos +, estilos -)])
# Hagar (bloco 11): a pergunta · a casa de Abrão (incômodo) · a fuga e o deserto (solidão) · "ela não tem nome" (quase
# silêncio) · a fonte e o anjo que a chama pelo nome (o tema nasce) · "o Senhor a ouviu" (cresce) · a frase suspensa
# antes do nome · "Tu és o Deus que me vê" (o tema inteiro) · "Visto. Escutado." (resolve e fica num acorde).
PECAS = [
    ('hagar', [
        ('pergunta', at(87) - 0.0, at(88), ['D minor', 'starts immediately, no fade in', 'quiet and curious', 'a low cello drone and a few soft single harp notes', 'intimate, a secret about to be told'], ['loud', 'fast', 'drums']),
        ('casa', at(88), at(91), ['uneasy calm inside a tent', 'slow plucked oud over low sustained strings', 'a ney flute hints at a sad four-note theme', 'restrained, something is wrong in this house'], ['loud', 'happy', 'epic']),
        ('fuga', at(91), at(94), ['tension rises for a few seconds with a soft frame drum pulse and trembling strings, then it empties out', 'a lone duduk lament over a wide desolate drone', 'a pregnant woman alone in the desert', 'lonely, exposed'], ['happy', 'resolution', 'full orchestra']),
        ('sem_nome', at(94), at(96), ['almost silent', 'one very quiet high sustained violin note', 'emptiness, nobody calls her by her name', 'no melody', 'no percussion'], ['loud', 'drums', 'melody', 'hit']),
        ('fonte', at(96), at(98), ['wonder at a spring of water in the desert', 'gentle harp arpeggios enter', 'warm strings slowly swell', 'a solo cello plays the four-note theme tenderly for the first time', 'someone finally says her name'], ['dark', 'tense', 'loud']),
        ('ouviu', at(98), 498.36, ['tender and hopeful', 'strings rising step by step', 'harp continues', 'growing warmth, building toward a revelation'], ['dark', 'sad ending']),
        ('suspenso', 498.36, 502.1, ['a held suspended chord', 'anticipation, held breath before the answer', 'crescendo on high strings', 'no percussion'], ['resolution', 'melody']),
        ('deus_me_ve', 502.1, at(102), ['D major', 'the emotional climax: the four-note theme in full, warm strings and harp', 'noble, luminous, moving, tears of relief', 'starts with a full warm bloom then settles into a gentle flowing accompaniment'], ['dark', 'tense', 'bombastic']),
        ('visto', at(102), 529.6, ['resolution', 'the four-note theme one last time, softly, on harp and solo cello', 'peaceful, seen and heard', 'ends on one long warm sustained string chord that fades out'], ['tension', 'loud', 'drums']),
    ]),
    # o clímax à parte: na peça inteira o modelo calou a seção do nome (quase 10 s de silêncio); sozinha, ela começa
    # cheia no instante de "Tu és o Deus que me vê"
    ('hagar_nome', [
        ('deus_me_ve', 502.1, at(102), ['D major', 'starts immediately at full warmth, no fade in, no silence', 'the emotional climax: a simple noble four-note theme in full on warm strings with harp arpeggios', 'luminous, moving, tears of relief', 'continuous sound from the first instant, then settles into a gentle flowing accompaniment'], ['dark', 'tense', 'bombastic', 'silence', 'pause']),
        ('visto', at(102), 529.6, ['resolution', 'the same four-note theme one last time, softly, on harp and solo cello over sustained strings', 'peaceful, seen and heard', 'continuous, no silence', 'ends on one long warm sustained string chord that fades out'], ['tension', 'loud', 'drums', 'silence']),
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
    for nome, secoes in PECAS:
        mp3, js = os.path.join(SONS, nome + '.mp3'), os.path.join(SONS, nome + '.json')
        corpo = {'model_id': 'music_v1', 'composition_plan': plano(secoes), 'respect_sections_durations': True}
        dur = sum(b - a for _, a, b, _, _ in secoes)
        if any(b - a < 3 for _, a, b, _, _ in secoes):
            sys.exit(f'✘ {nome}: seção com menos de 3 s')
        print(f'{nome}: {dur:.1f} s, início {secoes[0][1]:.2f} s, {len(secoes)} seções')
        if so_plano or (so and nome not in so) or (os.path.exists(mp3) and refazer != nome):
            continue
        req = urllib.request.Request(API + '/v1/music?output_format=mp3_44100_192', data=json.dumps(corpo).encode(),
                                     headers={'xi-api-key': chave(), 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=900) as r:
                open(mp3, 'wb').write(r.read())
        except urllib.error.HTTPError as e:
            sys.exit(f'✘ {nome}: ElevenLabs {e.code}: {e.read().decode(errors="replace")[:500]}')
        json.dump({**corpo, 'inicio_no_video': secoes[0][1]}, open(js, 'w'), ensure_ascii=False)
        real = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
        print(f'  ✔ {os.path.relpath(mp3)}: {real:.1f} s')
