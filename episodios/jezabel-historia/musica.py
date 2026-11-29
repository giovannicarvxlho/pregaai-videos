#!/usr/bin/env python3
# Música do longo da Jezabel: peças da ElevenLabs Music (music_v1, plano de composição com seções), cada seção com a
# duração do trecho da narração que ela acompanha, para a música mudar onde a cena muda. Gera só o que ainda não
# existe em sons/ (cada geração gasta crédito); --refazer <nome> gera aquela de novo.
# A janela e a queda (bloco 6) reaproveitam as duas peças aprovadas no jezabel-detalhe (sons/ daquele episódio).
#   python3 episodios/jezabel-historia/musica.py [--so-plano] [--so ato1,vinha] [--refazer ato1]
import json, os, re, subprocess, sys, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
SONS = os.path.join(AQUI, 'sons')
os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'

# tempos das frases (data.js) para cortar as seções no lugar certo
src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
SEG = [tuple(map(float, re.match(r'\s*\[([\d.]+),\s*([\d.]+)', l).groups())) for l in src.split('\n') if l.strip().startswith('[') and "'" in l]
AUDIO_END = float(re.search(r'AUDIO_END = ([\d.]+)', src).group(1)); DURATION = float(re.search(r'DURATION = ([\d.]+)', src).group(1))
at = lambda i: SEG[i][0] - 0.25

GLOBAL = ['cinematic orchestral film score for an animated biblical drama', 'ancient Middle East colour: oud, duduk, ney flute, frame drums',
          'D minor', 'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar', 'modern drum kit']

# (nome, [(seção, início, fim, estilos +, estilos -)])
PECAS = [
    ('ato1', [
        ('noite', 0.0, at(5), ['very sparse dark mysterious night', 'low cello drone', 'lone duduk phrases', 'distant soft frame drum', 'eerie and quiet'], ['loud', 'fast']),
        ('pergunta', at(5), at(6), ['tension rising', 'airy string swell growing', 'suspended unresolved chord'], ['drums']),
        ('tema', at(6), at(10), ['one big orchestral hit with taiko at the very start', 'then a regal dark queen theme', 'low strings and oud melody', 'sensual and dangerous', 'medium slow'], ['happy']),
        ('perseguicao', at(10), at(14), ['urgent pursuit', 'driving frame drums and taiko ostinato', 'staccato low strings', 'night chase', 'fast'], ['calm']),
        ('banquete_heroi', at(14), at(17), ['decadent dark feast motif with oud and hand percussion', 'then it stops and a lone noble horn call rises', 'heroic and solitary at the end'], ['cheerful']),
    ]),
    ('carmelo', [
        ('desafio', at(17), at(21), ['tense standoff on a mountain', 'ritual frame drums slowly building', 'low brass pedal', 'choir pads without words', 'growing pressure'], ['resolution']),
        ('fogo', at(21), at(22), ['explosive epic climax', 'full orchestra and massive wordless choir', 'thundering timpani and taiko', 'brass fanfare', 'awe and power'], ['soft']),
        ('depois', at(22), at(25), ['aftermath', 'brooding low strings', 'dark and uneasy', 'slow'], ['triumphant']),
        ('ameaca', at(25), at(27), ['menacing threat', 'deep heartbeat drum', 'dissonant low strings', 'cold and venomous', 'very dark'], ['bright']),
        ('fuga', at(27), at(29), ['frantic flight at night', 'urgent running string ostinato', 'pulsing drums', 'fear'], ['calm']),
        ('deserto', at(29), at(32), ['desolate desert', 'lone duduk lament over a soft drone', 'exhausted and sad', 'very sparse', 'slow'], ['drums', 'loud']),
        ('anjo', at(32), at(33), ['gentle warm light', 'soft harp and high strings shimmer', 'tender hope'], ['dark']),
        ('selo', at(33), at(34), ['sinister turn', 'low strings creeping', 'ends on one dark deep hit'], ['happy']),
    ]),
    ('vinha', [
        ('vinhedo', at(34), at(40), ['warm pastoral vineyard', 'light oud and ney flute melody', 'gentle hand percussion', 'peaceful, then a touch of tension'], ['epic', 'dark']),
        ('birra', at(40), at(41), ['comedic sulking', 'playful pizzicato strings', 'light and ironic'], ['epic']),
        ('trama', at(41), at(49), ['sinister plotting', 'ticking pizzicato and low clarinet', 'mocking oud figures', 'slowly building intrigue', 'dark'], ['happy', 'heroic']),
        ('tragedia', at(49), at(51), ['tragic and mournful', 'slow cello lament', 'grief'], ['drums', 'fast']),
        ('posse', at(51), at(54), ['cold irony', 'uneasy sustained strings', 'hollow victory'], ['triumphant']),
        ('juizo', at(54), at(59), ['ominous judgment', 'deep drum hits', 'low brass and dark wordless choir', 'prophetic and grave'], ['happy']),
    ]),
    ('jeu', [
        ('lamparinas', at(59), at(61), ['quiet suspense', 'soft low drone', 'fragile'], ['drums']),
        ('app', at(61), at(63), ['light warm and gentle', 'soft harp and strings', 'calm'], ['dark', 'drums']),
        ('anos', at(63), at(65), ['time passing', 'steady soft pulse', 'mysterious low strings'], ['loud']),
        ('uncao', at(65), at(68), ['mystical rising swell', 'shimmering high strings and choir pads', 'a destiny revealed'], ['sad']),
        ('perseguicao', at(68), at(73), ['driving action', 'galloping taiko and frame drums', 'urgent brass stabs', 'confrontation', 'one huge hit near the end'], ['calm']),
        ('a_mae', at(73), at(77), ['eerie memory', 'dark sustained strings', 'ends with one deep ominous hit'], ['happy']),
    ]),
    ('fecho', [
        ('sentenca', at(93), at(96), ['solemn and reflective', 'slow strings and duduk', 'quiet gravity turning toward warmth'], ['drums']),
        ('deus_viu', at(96), at(97), ['warm hopeful peak', 'full strings and soft wordless choir', 'radiant sustained major chord'], ['dark']),
        ('isca', at(97), AUDIO_END + 0.2, ['tense battle approaching', 'war drums and low brass', 'building', 'cuts off abruptly at the end'], ['resolution']),
        ('cartao', AUDIO_END + 0.2, DURATION, ['soft gentle closing', 'warm harp and strings', 'calm ending that fades out'], ['drums']),
    ]),
]


def chave():
    if os.environ.get('ELEVENLABS_API_KEY'):
        return os.environ['ELEVENLABS_API_KEY']
    return 'sem-chave'  # na nuvem a rede troca pela chave de verdade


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
