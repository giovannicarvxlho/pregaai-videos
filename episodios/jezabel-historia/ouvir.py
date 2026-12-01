#!/usr/bin/env python3
# Ouvido de conferência: manda um trecho de áudio a um modelo que ouve (Gemini, pela OpenRouter) com perguntas
# fechadas. Quem monta a trilha não ouve; isto serve para achar defeito (voz dentro da música, corte que soa a
# erro, efeito que não parece o que deveria), não para dizer que ficou bom: quem decide é o Giovanni, ouvindo.
#   python3 episodios/jezabel-historia/ouvir.py <arquivo> "<perguntas>" [--de 30 --ate 60]
# Na nuvem do Claude Code a rede injeta a chave da OpenRouter.
import base64, json, os, subprocess, sys, tempfile, urllib.request

MODELO = os.environ.get('OUVIDO', 'google/gemini-3.8-flash')
arq, perg = sys.argv[1], sys.argv[2]
de = float(sys.argv[sys.argv.index('--de') + 1]) if '--de' in sys.argv else None
ate = float(sys.argv[sys.argv.index('--ate') + 1]) if '--ate' in sys.argv else None
with tempfile.TemporaryDirectory() as d:
    tmp = os.path.join(d, 'a.mp3')
    cmd = ['ffmpeg', '-v', 'error', '-y'] + (['-ss', str(de)] if de is not None else []) + ['-i', arq] + (['-t', str(ate - (de or 0))] if ate is not None else []) + ['-vn', '-ac', '2', '-b:a', '128k', tmp]
    subprocess.run(cmd, check=True)
    b64 = base64.b64encode(open(tmp, 'rb').read()).decode()
corpo = {'model': MODELO, 'temperature': 0.2, 'messages': [{'role': 'user', 'content': [
    {'type': 'text', 'text': 'Você é um editor de som de cinema. Ouça o áudio inteiro com atenção e responda em português, em tópicos curtos, citando o instante (mm:ss do arquivo) de cada coisa. Não elogie; aponte defeitos. ' + perg},
    {'type': 'input_audio', 'input_audio': {'data': b64, 'format': 'mp3'}}]}]}
req = urllib.request.Request('https://openrouter.ai/api/v1/chat/completions', data=json.dumps(corpo).encode(),
                             headers={'Authorization': 'Bearer sem-chave', 'Content-Type': 'application/json'})
with urllib.request.urlopen(req, timeout=600) as r:
    d = json.loads(r.read())
print(d['choices'][0]['message']['content'])
