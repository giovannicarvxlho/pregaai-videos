import numpy as np
sr=48000; N=int(462.05*sr)
out=np.zeros((N,2),np.float32)
def rms(y): return np.sqrt(np.mean(y**2)+1e-9)
P=[('caps/c1.f32',0,27,0),('caps/c2.f32',27,99,0),('caps/c3-jesse.f32',100.2,156.2,-1.5),('caps/c4.f32',156.2,243.4,-2),('caps/c5.f32',243.4,318,-1.5),('caps/c6.f32',318,357,1),('conf.f32',357,414,5),('caps/c7.f32',414,462,-3.5)]
alvo=0.2
for f,a,b,db in P:
    y=np.fromfile(f,dtype=np.float32).reshape(-1,2); L=min(len(y),int((b-a)*sr)); y=y[:L].copy()
    y*=alvo/rms(y)*10**(db/20)
    fi,fo=int(0.35*sr),int(0.6*sr)
    y[:fi]*=np.linspace(0,1,fi,dtype=np.float32)[:,None]; y[-fo:]*=np.linspace(1,0,fo,dtype=np.float32)[:,None]
    i0=int(a*sr); out[i0:i0+L]+=y
    # perfil interno do capítulo, em terços
    t=[20*np.log10(rms(y[int(k*L/3):int((k+1)*L/3)])) for k in range(3)]
    print('%-18s %5.1f-%5.1f  nível %.1f dB  terços %s'%(f,a,b,20*np.log10(rms(y)),' '.join('%.1f'%x for x in t)))
out.tofile('musN5.f32')
