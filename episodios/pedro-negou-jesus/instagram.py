#!/usr/bin/env python3
# Versão do Instagram do longo de Pedro (Giovanni, 2026-12-09): "O link tá na bio." no lugar de "O link tá na descrição.",
# com a frase recortada da pausa da tempestade (mesma voz, sem crédito novo). Grava out/pd/ig/voz.wav e out/pd/ig/data.js.
# Depois: T0=235.8333 T1=238 bash build.sh ../out/pd/ig (só a janela), overlay da janela sobre out/pedro-negou-jesus-sem-trilha.mp4
# com a voz nova -> out/pedro-negou-jesus-ig-sem-trilha.mp4, e
# VIDEO_VOZ=out/pedro-negou-jesus-ig-sem-trilha.mp4 SOM_SAIDA=out/pedro-negou-jesus-instagram.mp4 python3 episodios/pedro-negou-jesus/som.py
import json, re, subprocess, numpy as np, shutil, os
R='/home/user/pregaai-videos'; EP=R+'/episodios/pedro-negou-jesus'; TP=R+'/episodios/jesus-dormiu-na-tempestade/pausa-tiktok'
SR=48000
def pcm(p,ch=2):
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',p,'-vn','-ar',str(SR),'-ac',str(ch),'-f','f32le','-'])
    return np.frombuffer(raw,np.float32).astype(np.float64).reshape(-1,ch)
v=pcm(R+'/out/pedro-negou-jesus-sem-trilha.mp4')
tk=pcm(TP+'/narration.mp3',1)[:,0]
j=json.load(open(TP+'/narration.tempos.json'));a=j['alinhamento'];t=''.join(a['characters']);s=a['character_start_times_seconds'];e=a['character_end_times_seconds']
i=t.index('O link tá na bio.'); k=i+len('O link tá na bio')
pal=[s[i+m.start()] for m in re.finditer(r'\S+','O link tá na bio.')]
def quieto(x,a,b):
    h=SR//100;i0,i1=int(a*SR),int(b*SR);seg=x[i0:i1-(i1-i0)%h]
    if seg.ndim>1: seg=seg.mean(1)
    en=np.sqrt((seg**2).reshape(-1,h).mean(1));return (i0+int(np.argmin(en))*h+h//2)/SR
st=quieto(tk,s[i]-0.25,s[i]-0.02); et=quieto(tk,e[k-1]+0.03,s[t.index('Agora')]-0.03)
# janela no vídeo: silêncios em volta de "O link tá na descrição." (236.24-237.36)
mono=v.mean(1); A=quieto(mono,235.86,236.22); B=quieto(mono,237.40,237.98)
rms=lambda x:np.sqrt((x**2).mean())
ref=mono[int(236.24*SR):int(237.36*SR)]
clip=tk[int(st*SR):int(et*SR)]
g=rms(ref)/rms(tk[int(s[i]*SR):int(e[k-1]*SR)])
clip=clip*g
L=int((B-A)*SR); assert len(clip)<=L,(len(clip)/SR,L/SR)
# o clipe começa de modo que a 1ª palavra caia em 236.24
off=236.24-s[i]  # tempo do vídeo = tempo do clipe + off
k0=int((st+off)*SR); 
y=np.zeros((L,2)); 
n0=k0-int(A*SR); assert n0>=0
c=clip.copy(); r=int(0.01*SR); c[:r]*=np.linspace(0,1,r); c[-r:]*=np.linspace(1,0,r)
y[n0:n0+len(c)]=c[:,None]
nv=v.copy(); nv[int(A*SR):int(A*SR)+L]=y
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',R+'/out/pd/ig/voz.wav'],input=nv.tobytes(),check=True)
ini,fim=s[i]+off,e[k-1]+off; ps=', '.join(f'{p+off:.2f}' for p in pal)
src=open(EP+'/data.js',encoding='utf-8').read()
old=[l for l in src.split('\n') if "'O link tá na descrição.'" in l]; assert len(old)==1
new=f"  [{ini:.2f}, {fim:.2f}, 'O link tá na bio.', [[{ini:.2f}, {fim:.2f}]], [{ps}]],"
open(R+'/out/pd/ig/data.js','w',encoding='utf-8').write(src.replace(old[0],new))
shutil.copyfile(EP+'/scenes.js',R+'/out/pd/ig/scenes.js')
print(f'janela {A:.3f}-{B:.3f}; clipe {len(c)/SR:.2f}s ganho {20*np.log10(g):+.1f} dB; {new}')
