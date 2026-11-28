import numpy as np, wave, json, subprocess, re
sr=48000; LEAD=.35
def tt(d): return np.arange(int(d*sr))/sr
rng=np.random.default_rng(11)
def noise(d,k=1):
    n=rng.standard_normal(int(d*sr)); return np.convolve(n,np.ones(k)/k,'same') if k>1 else n
def tone(f,d,dec,h=(1,)): t=tt(d); return sum(np.sin(2*np.pi*f*i*t)/i for i in h)*np.exp(-t*dec)*np.minimum(1,t/.004)
def sq(f,d,dec=6): t=tt(d); return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*dec)*.5
def sweep(f0,f1,d,square=False):
    t=tt(d); ph=2*np.pi*np.cumsum(np.linspace(f0,f1,len(t)))/sr; s=np.sin(ph); return (np.sign(s)*.5 if square else s)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.05)
def whoosh(d=.3,k=20): t=tt(d); return noise(d,k)*np.sin(np.pi*t/d)**2
def click(f=1800): t=tt(.05); return noise(.05,3)*np.exp(-t*150)*.7+np.sin(2*np.pi*f*t)*np.exp(-t*180)*.5
def thud(f=90): t=tt(.35); return np.sin(2*np.pi*(f-60*t)*t)*np.exp(-t*14)+noise(.35,12)*np.exp(-t*40)
def paper(): t=tt(.3); return noise(.3,6)*np.exp(-t*14)*np.minimum(1,t/.012)
def kick(): t=tt(.22); return np.sin(2*np.pi*(110-250*t)*t)*np.exp(-t*20)
def hat(): t=tt(.06); n=noise(.06); return (n-np.convolve(n,np.ones(6)/6,'same'))*np.exp(-t*90)
def build(key,tempo,marks,caps,design):
    src=key+'.wav'
    o=subprocess.run(['ffmpeg','-i',src,'-af','silencedetect=noise=-38dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(a) for a in re.findall(r'silence_start: ([\d.]+)',o)]; en=[float(a) for a in re.findall(r'silence_end: ([\d.]+)',o)]
    cuts=[(a+.12,b-.12) for a,b in zip(st,en) if a>.4 and b-a>.3]
    w=wave.open(src); r=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768; w.close()
    parts=[];last=0
    for a,b in cuts: parts.append(x[int(last*r):int(a*r)].copy()); last=b
    parts.append(x[int(last*r):].copy())
    for g in parts:
        f=min(int(.005*r),len(g)); g[:f]*=np.linspace(0,1,f); g[-f:]*=np.linspace(1,0,f)
    y=np.concatenate(parts)
    with wave.open(key+'_trim.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(r);w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',key+'_trim.wav','-af',f'atempo={tempo}','-ar',str(sr),'-ac','1',key+'_fast.wav'],check=True)
    T=lambda t: round(LEAD+(t-sum(min(max(t-a,0),b-a) for a,b in cuts))/tempo,2)
    M={k:T(v) for k,v in marks.items()}
    INTRO=round(M['intro']*30)/30; DUR=round(INTRO+6,3)
    cs=[T(c[0]) for c in caps]
    CAP=[[cs[i],(cs[i+1]-.03) if i+1<len(cs) else INTRO,c[1]] for i,c in enumerate(caps)]
    json.dump(dict(M=M,caps=CAP,intro=INTRO,dur=DUR),open(key+'.json','w'))
    N=int(DUR*sr); mix=np.zeros(N); music=np.zeros(N)
    def add(t,s,g,bus=mix):
        i=int(t*sr); n=min(len(s),N-i)
        if n>0 and i>=0: bus[i:i+n]+=s[:n]*g
    design(M,INTRO,add,lambda t,s,g: add(t,s,g,music))
    add(INTRO,whoosh(1.6,18),.5)
    q=tt(4.4); add(INTRO+1.6,sum(np.sin(2*np.pi*f*q) for f in (220,277.18,329.63,440))/4*np.minimum(1,q/.25)*np.exp(-q*.45)*np.minimum(1,(4.4-q)/.8),.4)
    mix*=.7/np.abs(mix).max(); mix+=music*.5
    w=wave.open(key+'_fast.wav'); v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768; w.close()
    voice=np.zeros(N); j=int(LEAD*sr); v=v[:N-j]; voice[j:j+len(v)]=v; voice*=.85/np.abs(voice).max()
    n=int(.25*sr); c=np.concatenate([[0],np.cumsum((np.abs(voice)>.02).astype(float))]); idx=np.arange(N)
    env=(c[np.clip(idx+n//2,0,N)]-c[np.clip(idx-n//2,0,N)])/n
    final=voice+mix*.65*(1-.55*np.clip(env*1.5,0,1)); final*=min(1,.95/np.abs(final).max())
    mm=mix*.65; mm*=.95/np.abs(mm).max()
    with wave.open(key+'_mute.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mm*32767).astype(np.int16).tobytes())
    with wave.open(key+'_mix.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((final*32767).astype(np.int16).tobytes())
    print(key,'intro',INTRO,'speech ends',round(LEAD+len(y)/r/tempo,2),'total',DUR)
