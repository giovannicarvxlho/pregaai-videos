# Sobe a pasta de um pacote (out/pacote/<AAAA-MM-DD>-<ep>/) para o Google Drive do Giovanni:
#   DRIVE_ENTREGA_CHAVE=<chave> python3 tools/drive_entrega.py out/pacote/<AAAA-MM-DD>-<ep>
# O pacote.py chama sozinho no fim, quando acha DRIVE_ENTREGA_CHAVE no ambiente ou no .env.local.
#
# Destino, desde 2026-12-09 (AGENTS.md, "Drive por rede e por status"): dentro de "Entregas do Mark", uma pasta por
# rede, com "A postar" e "Postados": <Rede>/A postar/<AAAA-MM-DD>-<ep>/<arquivo>, com os vídeos, as capas e o texto
# daquela rede (as subpastas youtube/, tiktok/ e instagram/ do pacote). O que está na raiz do pacote (o
# publicacao.txt com as três redes) fica só no zip. Quando o vídeo vai ao ar, a ação "mover" passa a pasta (ou o
# arquivo) para <Rede>/Postados. "Entregas do Mark" é a pasta do app no Drive dele: com a permissão drive.file, o app
# só enxerga o que ele mesmo cria. Arquivo de mesmo nome é substituído, então dá para rodar de novo depois de refazer
# um vídeo.
#
# O vídeo vai direto para o Google: a Edge Function drive-entrega, no Supabase do PregaAI (repo pregaai), só abre
# cada envio. A chave é a drive_entrega_chave do Vault desse Supabase; na nuvem, o agente lê a chave pelo conector
# do Supabase na hora e passa só para o comando. Nunca grave a chave em arquivo versionado.
import json, mimetypes, os, sys, urllib.error, urllib.request

FUNCAO = 'https://bxemdgjuviwbdxsrdvzc.supabase.co/functions/v1/drive-entrega'
REDES = {'youtube': 'YouTube', 'tiktok': 'TikTok', 'instagram': 'Instagram'}


def chamar(chave, corpo):
    req = urllib.request.Request(FUNCAO, data=json.dumps(corpo).encode(), method='POST', headers={
        'Authorization': f'Bearer {chave}', 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'drive-entrega respondeu {e.code}: {e.read().decode(errors="replace")[:300]}') from None


def enviar(chave, pasta_id, arq):
    a = os.path.basename(arq)
    tipo = mimetypes.guess_type(a)[0] or 'application/octet-stream'
    if a.endswith('.txt'): tipo = 'text/plain'
    tamanho = os.path.getsize(arq)
    url = chamar(chave, {'acao': 'envio', 'pasta': pasta_id, 'nome': a, 'tipo': tipo, 'tamanho': tamanho})['url']
    with open(arq, 'rb') as f:  # os bytes vão direto ao Google, no endereço que a função abriu
        req = urllib.request.Request(url, data=f, method='PUT', headers={'Content-Type': tipo, 'Content-Length': str(tamanho)})
        with urllib.request.urlopen(req, timeout=900) as r:
            r.read()
    return tamanho


def subir(dest, chave, mostrar=print):
    """Sobe cada rede do pacote para <Rede>/A postar/<pacote>/. Devolve {rede: (caminho no Drive, id da pasta)}."""
    nome = os.path.basename(os.path.normpath(dest))
    feitas = {}
    for sub, rede in REDES.items():
        origem = os.path.join(dest, sub)
        if not os.path.isdir(origem):
            continue
        caminho = [rede, 'A postar', nome]
        raiz = chamar(chave, {'acao': 'pasta', 'caminho': caminho})['id']
        pastas = {'.': raiz}
        for pasta, _, arquivos in sorted(os.walk(origem)):
            rel = os.path.relpath(pasta, origem)
            if rel not in pastas:
                pastas[rel] = chamar(chave, {'acao': 'pasta', 'caminho': caminho + rel.split(os.sep)})['id']
            for a in sorted(arquivos):
                tamanho = enviar(chave, pastas[rel], os.path.join(pasta, a))
                mostrar(f'  drive: {rede}/A postar/{nome}/{"" if rel == "." else rel + "/"}{a} ({tamanho / 1e6:.1f} MB)')
        feitas[rede] = ('Entregas do Mark/' + '/'.join(caminho), raiz)
    return feitas


if __name__ == '__main__':
    if len(sys.argv) != 2 or not os.path.isdir(sys.argv[1]):
        sys.exit('uso: DRIVE_ENTREGA_CHAVE=<chave> python3 tools/drive_entrega.py out/pacote/<AAAA-MM-DD>-<ep>')
    chave = os.environ.get('DRIVE_ENTREGA_CHAVE', '').strip()
    if not chave:
        sys.exit('✘ falta DRIVE_ENTREGA_CHAVE (a drive_entrega_chave do Vault do Supabase do PregaAI)')
    for rede, (caminho, pasta_id) in subir(sys.argv[1], chave).items():
        print(f'drive: {caminho} (pasta {pasta_id})')
