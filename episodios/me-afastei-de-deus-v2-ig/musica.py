#!/usr/bin/env python3
# Música do longo "Me afastei de Deus" (copiado de jezabel-historia/musica.py): peças da ElevenLabs Music (music_v1, plano de composição com seções), cada seção com a
# duração do trecho da narração que ela acompanha, para a música mudar onde a cena muda. Gera só o que ainda não
# existe em sons/ (cada geração gasta crédito); --refazer <nome> gera aquela de novo.
#   python3 episodios/me-afastei-de-deus-v2/musica.py [--so-plano] [--so ato1,vinha] [--refazer ato1]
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

GLOBAL = ['cinematic orchestral film score for an animated biblical parable', 'emotional and intimate, ancient Middle East colour: oud, duduk, ney flute, soft frame drums',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar', 'modern drum kit', 'solo piano']
HIT = ['one deep cinematic orchestral hit with taiko at the very start, then quiet sustain']

# (nome, [(seção, início, fim, estilos +, estilos -)]); o arco do vídeo vai da vergonha (ré menor) à festa (ré maior)
PECAS = [
    ('gancho', [
        ('sozinho', 0.0, at(2), ['D minor', 'lonely night', 'lone duduk lament over a low cello drone', 'very sparse and sad', 'quiet'], ['drums', 'loud']),
        ('historia', at(2), at(3), ['a warm gentle turn', 'soft harp and high strings', 'a story is about to be told'], ['dark', 'drums']),
        ('cinco', at(3), at(6), ['mysterious and intriguing', 'soft ticking pizzicato and low string pulse', 'building suspense', 'unresolved at the end'], ['happy', 'loud']),
    ]),
    ('vergonha', [
        ('capitulo1', at(6), at(7), HIT + ['D minor'], ['happy']),
        ('porta', at(7), at(8), ['hesitant and fragile', 'soft sustained strings', 'night', 'held breath'], ['drums']),
        ('heranca', at(8), at(10), ['pastoral home in the countryside', 'oud and ney flute melody', 'then a small uneasy turn'], ['epic']),
        ('esbanjar', at(10), at(11), ['reckless decadent feast in a far country', 'lively frame drums and oud', 'souring at the end'], ['sad']),
        ('fome', at(11), at(12), ['desolate famine', 'empty fields', 'lone duduk over a thin drone', 'very sad and slow'], ['drums', 'happy']),
        ('cai_em_si', at(12), at(15), ['quiet realization', 'tender cello melody', 'fragile hope starting'], ['loud', 'drums']),
        ('corrida', at(15), at(18), ['the father sees his son from far away and runs', 'strings swelling and accelerating', 'building to a big warm emotional climax with full orchestra and soft wordless choir at the embrace', 'D major'], ['dark']),
        ('abraco', at(18), at(20), ['warm tender resolution', 'soft strings and harp', 'D major', 'gentle'], ['drums', 'dark']),
    ]),
    ('longe', [
        ('capitulo2', at(20), at(21), HIT + ['D minor'], ['happy']),
        ('distancia', at(21), at(23), ['vast lonely distance', 'wide open road', 'slow low strings and ney flute', 'melancholic'], ['drums']),
        ('olhar', at(23), at(25), ['a father keeps looking at the road', 'longing and tender', 'solo duduk with warm strings'], ['loud']),
        ('correu', at(25), at(26), ['sudden running', 'strings rushing forward', 'hopeful burst'], ['dark']),
        ('procura', at(26), at(29), ['a shepherd searching for a lost sheep until dark', 'persistent walking pulse', 'soft frame drum and pizzicato', 'evening falls', 'determined'], ['happy', 'epic']),
        ('achou', at(29), at(31), ['joy of finding what was lost', 'bright pastoral oud and flute melody', 'D major', 'warm and light'], ['dark']),
        ('passo', at(31), at(32), ['warm resolution', 'gentle strings', 'D major'], ['drums']),
    ]),
    ('conserto', [
        ('capitulo3', at(32), at(33), HIT + ['D minor'], ['happy']),
        ('lista', at(33), at(35), ['anxious and restless', 'nervous pizzicato strings', 'a mind full of conditions'], ['epic', 'happy']),
        ('plano', at(35), at(38), ['hunger and a humble plan', 'sad duduk', 'slow and heavy'], ['happy']),
        ('levantou', at(38), at(40), ['getting up and walking home', 'steady walking pulse with frame drum', 'determined and humble', 'rising'], ['epic']),
        ('discurso', at(40), at(42), ['fragile confession', 'very soft sustained strings', 'hushed'], ['drums', 'loud']),
        ('depressa', at(42), at(44), ['sudden joyful bustle', 'bright strings and hand drums', 'servants running', 'D major', 'celebratory'], ['dark', 'sad']),
        ('contraste', at(44), at(46), ['warm and generous', 'full strings and oud', 'D major'], ['dark']),
        ('conserto_final', at(46), at(47), ['gentle warm cadence that settles', 'D major'], ['drums']),
    ]),
    ('pausa', [
        ('app', at(47), at(50), ['light warm and calm', 'soft harp and gentle strings', 'modern and simple', 'quiet'], ['dark', 'drums', 'epic']),
        ('faltam', at(50), at(51), ['mysterious tension returns', 'low string pulse', 'suspense'], ['happy']),
    ]),
    ('irmao', [
        ('capitulo4', at(51), at(52), HIT + ['D minor'], ['happy']),
        ('olhares', at(52), at(54), ['judgmental whispers', 'cold uneasy strings', 'tension'], ['happy', 'epic']),
        ('campo', at(54), at(56), ['an older brother comes from the field at dusk', 'distant muffled festive music from a house', 'oud and hand drums far away'], ['epic']),
        ('raiva', at(56), at(59), ['anger and resentment', 'dark low strings', 'tense frame drum'], ['happy']),
        ('reclama', at(59), at(62), ['bitter complaint', 'heavy cello', 'sad and hard'], ['happy']),
        ('pai', at(62), at(64), ['a father pleading with tenderness', 'warm strings and solo duduk', 'gentle'], ['drums']),
        ('aberto', at(64), at(66), ['open ending', 'unresolved suspended chord', 'quiet and searching'], ['resolution', 'drums']),
    ]),
    ('salvacao', [
        ('capitulo5', at(66), at(67), HIT + ['D minor', 'solemn'], ['happy']),
        ('serio', at(67), at(69), ['reverent and serious', 'soft low strings', 'calm'], ['drums', 'epic']),
        ('indigno', at(69), at(71), ['shame and unworthiness', 'fragile cello', 'sad'], ['happy']),
        ('meu_filho', at(71), at(74), ['radiant revelation', 'strings swelling into a warm major chord', 'soft wordless choir', 'D major', 'tender and powerful'], ['dark']),
        ('repete', at(74), at(77), ['the same words repeated', 'steady warm build', 'D major'], ['dark']),
        ('moeda', at(77), at(78), ['a woman searching her house by candlelight', 'intimate pizzicato and flute', 'searching'], ['epic']),
        ('anjos', at(78), at(79), ['heavenly joy', 'shimmering high strings and harp', 'light'], ['dark']),
        ('tres', at(79), at(80), ['three lost things found', 'building warm orchestra', 'D major'], ['dark']),
        ('porta', at(80), at(81), ['an open door with light', 'hopeful sustained chord', 'D major'], ['drums']),
    ]),
    ('festa', [
        ('critica', at(81), at(82), ['tension of criticism at a dinner table', 'low strings with a hint of oud'], ['epic']),
        ('centro', at(82), at(84), ['warm celebration', 'oud, hand drums and strings', 'D major', 'joyful'], ['dark']),
        ('convite', at(84), at(85), ['tender invitation', 'soft strings', 'D major'], ['drums']),
        ('correu', at(85), at(86), ['final emotional climax', 'full orchestra and wordless choir', 'D major', 'the father runs'], ['dark']),
        ('pedido', at(86), AUDIO_END + 0.2, ['gentle and hopeful', 'soft harp and strings', 'D major', 'quiet'], ['drums', 'epic']),
        ('cartao', AUDIO_END + 0.2, DURATION, ['soft gentle closing', 'warm harp and strings', 'calm ending that fades out'], ['drums']),
    ]),
    # Regeradas em 2026-12-02 (as primeiras versões tinham silêncio no meio: vergonha 58,8 a 69,9 s, a corrida; longe
    # 38,3 a 49,8 s, a procura; conserto 38,7 a 63,3 s, o discurso e o "depressa"). Peças curtas, de 1 ou 2 seções.
    ('corrida2', [
        ('corrida', at(15), at(18), ['the father sees his son from far away and runs to him', 'strings swelling and accelerating with soft frame drums', 'building to a big warm emotional orchestral climax at the embrace', 'D major', 'continuous, no pauses'], ['choir', 'vocals', 'explosion', 'silence']),
        ('abraco', at(18), at(20), ['warm tender resolution after the embrace', 'soft strings and harp', 'D major', 'continuous'], ['drums', 'choir', 'silence']),
    ]),
    ('procura2', [
        ('procura', at(26), at(29), ['a shepherd searching for a lost sheep until dark', 'persistent walking pulse', 'soft frame drum and pizzicato with ney flute', 'evening falls', 'continuous, no pauses'], ['happy', 'epic', 'silence', 'choir']),
        ('achou', at(29), at(31), ['joy of finding what was lost', 'bright pastoral oud and flute melody', 'D major', 'warm and light'], ['dark', 'silence', 'choir']),
    ]),
    ('depressa2', [
        ('depressa', at(42), at(44), ['sudden joyful bustle in a house', 'bright strings and hand drums', 'servants running', 'D major', 'celebratory', 'continuous, no pauses'], ['dark', 'sad', 'silence', 'choir']),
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
