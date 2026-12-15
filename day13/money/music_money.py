import numpy as np, wave, sys
SR=44100; DUR=51.0; N=int(SR*DUR)
L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(3)
def add(sig,t,pan=0.0,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if i>=N: return
    s=sig[:j-i]*g
    L[i:j]+=s*(1-max(0,pan)); R[i:j]+=s*(1+min(0,pan))
def env(n,a=0.005,d=0.2):
    t=np.arange(n)/SR; e=np.minimum(1,t/a)*np.exp(-t/d); return e
def kick():
    n=int(.45*SR); t=np.arange(n)/SR
    f=45+120*np.exp(-t*28); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*7.5)*1.0 + 0.3*np.tanh(4*np.sin(ph))*np.exp(-t*30)
def clap():
    n=int(.25*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    x=np.convolve(x,[1,-.9],'same'); e=np.exp(-t*22)
    for k in (0.0,.012,.024): e+=np.where(t>k,np.exp(-(t-k)*90),0)*.6
    return x*e*.35
def hat(o=False):
    n=int((.18 if o else .05)*SR); x=rng.standard_normal(n); x=np.diff(np.append(x,0))
    return x*env(n,.001,.06 if o else .015)*.18
def note(f,dur,kind='saw',a=.01,d=None,g=.2):
    n=int(dur*SR); t=np.arange(n)/SR
    if kind=='saw':
        x=sum(np.sin(2*np.pi*f*k*t)/k*(1 if k%2 else .7) for k in range(1,9))
    elif kind=='sub': x=np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t)
    elif kind=='pluck': x=sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,6))
    else: x=np.sin(2*np.pi*f*t)
    e=np.minimum(1,t/a)*(np.exp(-t/d) if d else np.minimum(1,(dur-t)/.08).clip(0,1))
    return x*e*g
def midi(m): return 440*2**((m-69)/12)
def whoosh(dur=.6,up=True):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    # moving lowpass via one-pole with varying coefficient
    c=np.linspace(.02,.5,n) if up else np.linspace(.5,.02,n); y=np.zeros(n); acc=0
    for i in range(n): acc+=c[i]*(x[i]-acc); y[i]=acc
    e=np.sin(np.pi*t/dur)**2
    return y*e*.9
def boom():
    n=int(1.6*SR); t=np.arange(n)/SR
    f=30+90*np.exp(-t*10); ph=2*np.pi*np.cumsum(f)/SR
    x=np.sin(ph)*np.exp(-t*2.2)*1.1; nz=rng.standard_normal(n)*np.exp(-t*14)*.35
    return x+nz
def riser(dur):
    n=int(dur*SR); t=np.arange(n)/SR; f=200*2**(t/dur*3)
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*.15+rng.standard_normal(n)*.12*(t/dur)
    return x*(t/dur)**2

import json
def pop():
    n=int(.12*SR); t=np.arange(n)/SR; f=500+1400*np.exp(-t*40)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*30)*.5
def key():
    n=int(.03*SR); x=rng.standard_normal(n); return np.diff(np.append(x,0))*env(n,.0005,.006)*.5
def mclick():
    n=int(.05*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*2200*t)*.5+rng.standard_normal(n)*.4)*np.exp(-t*120)
def glitchs():
    n=int(.25*SR); x=rng.standard_normal(n); hold=int(SR/900)
    x=np.repeat(x[::hold],hold)[:n]; x=np.round(x*3)/3
    gate=(np.floor(np.arange(n)/(SR*.02))%2==0).astype(float)
    return x*gate*.35*np.linspace(1,.3,n)
def shutter():
    a=mclick(); b=mclick(); out=np.zeros(int(.12*SR)); out[:len(a)]+=a; out[int(.06*SR):int(.06*SR)+len(b)]+=b*.8; return out
BPM=120; B=60/BPM
start=0.0; end_groove=44.0
prog=[(50,[50,53,57]),(46,[46,50,53]),(53,[53,57,60]),(48,[48,52,55])]
bar=0; t=start
while t<end_groove-1e-6:
    root,ch=prog[bar%4]
    for b in range(4):
        tb=t+b*B
        if tb>=end_groove: break
        breakdown = 28.0<=tb<29.5
        if not breakdown: add(kick(),tb,g=.95)
        if b in (1,3): add(clap(),tb,g=.85,pan=.1)
        add(hat(),tb+B/2,pan=-.3); add(hat(),tb+B/4,g=.5,pan=.3); add(hat(),tb+3*B/4,g=.5,pan=.3)
        if not breakdown:
            add(note(midi(root-24),B*.45,'sub',a=.005,d=.25,g=.42),tb+B/2)
            add(np.tanh(3*note(midi(root-12),B*.3,'saw',a=.005,d=.08,g=.08)),tb+B/2)
    arp=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+12,ch[0]+24,ch[2]+12,ch[1]+12,ch[2]+12]
    for k in range(16):
        tk=t+k*B/4
        if tk>=end_groove: break
        add(note(midi(arp[k%8]),.18,'pluck',a=.002,d=.07,g=.07),tk,pan=(-.4 if k%2 else .4))
    for m in ch: add(note(midi(m),2*1.0,'saw',a=.3,g=.025),t,pan=rng.uniform(-.5,.5))
    bar+=1; t+=4*B
for m in [50,53,57,62]: add(note(midi(m),6.5,'saw',a=.05,g=.06),44.0)
add(boom(),44.0,g=.6)
add(riser(1.0),8.4,g=.4)
def cash():
    n=int(1.2*SR); t=np.arange(n)/SR
    bell=(np.sin(2*np.pi*1318*t)+.6*np.sin(2*np.pi*1760*t)+.3*np.sin(2*np.pi*2637*t))*np.exp(-t*3.5)*.35
    out=bell.copy(); d=mclick(); out[:len(d)]+=d*1.2; return out
def coin():
    n=int(.35*SR); t=np.arange(n)/SR; f=2400+rng.uniform(-200,300)
    return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*14)*.22
def stamp():
    n=int(.4*SR); t=np.arange(n)/SR; f=60+80*np.exp(-t*40)
    x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*12)*.9+rng.standard_normal(n)*np.exp(-t*60)*.5
    return x
def fall(dur=1.3):
    n=int(dur*SR); t=np.arange(n)/SR; f=900*2**(-t/dur*3)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*.25*(1-t/dur)
cues=json.load(open('sfx_money.json'))
for k,tt,g in cues:
    if k=='boom': add(boom(),tt,g=.7*g)
    elif k=='whoosh': add(whoosh(.5),max(0,tt-.15),g=.75*g,pan=rng.uniform(-.4,.4))
    elif k=='swipe': add(whoosh(.3),tt,g=.6*g)
    elif k=='riser': add(riser(.95),tt,g=.9*g)
    elif k=='spark':
        for j,m in enumerate([84,88,91,96]): add(note(midi(m),.25,'sine',a=.002,d=.12,g=.045),tt+j*.04,pan=(j%2-.5))
    elif k=='pop': add(pop(),tt,g=.5*g)
    elif k=='key': add(key(),tt,g=.6*g,pan=rng.uniform(-.2,.2))
    elif k=='click': add(mclick(),tt,g=.8*g)
    elif k=='glitch': add(glitchs(),tt,g=.8*g)
    elif k=='shutter': add(shutter(),tt,g=.8*g)
    elif k=='cash': add(cash(),tt,g=.9*g)
    elif k=='coin': add(coin(),tt,g=g,pan=rng.uniform(-.5,.5))
    elif k=='stamp': add(stamp(),tt,g=.9*g)
    elif k=='fall': add(fall(),tt,g=g)
    elif k=='thud': add(stamp(),tt,g=g); add(boom(),tt,g=.4*g)
    elif k=='tiles':
        for j in range(18): add(key(),tt+j*.035,g=.8,pan=rng.uniform(-.6,.6))
def verb(x):
    y=x.copy()
    for dly,g in [(.031,.35),(.047,.3),(.073,.25),(.113,.2),(.167,.15),(.25,.12)]:
        d=int(dly*SR); y[d:]+=x[:-d]*g
    return y
L=verb(L); R=verb(R)
fo=int(2.0*SR); fade=np.ones(N); fade[-fo:]=np.linspace(1,0,fo)**1.5
L*=fade; R*=fade
mus=np.stack([L,R],1); mus/=np.max(np.abs(mus))+1e-9; mus*=0.6
mix=mus
import subprocess
subprocess.run(['/Users/Hamza/HQEmpire/bin/ffmpeg','-y','-loglevel','error','-i','/Users/Hamza/HQEmpire/hqempireposts/toolkit/tagline.wav','-ar','44100','-ac','1','tag44.wav'],check=True)
tw=wave.open('tag44.wav');tg=np.frombuffer(tw.readframes(tw.getnframes()),np.int16).astype(float)/32768;tg*=.8/np.abs(tg).max()
TAG=len(sys.argv)<2
ti=int((45.0+2.2)*SR);tn=min(len(tg),N-ti)
if TAG:
    mix[ti:ti+tn]*=.5;mix[ti:ti+tn]+=np.stack([tg[:tn],tg[:tn]],1)*.9
mix=np.tanh(mix*1.15)/np.tanh(1.15)
# loudness: gated block RMS (BS.1770-style gating, no K-weighting) to -14 dB, then limit to -1 dBFS
blk=int(.4*SR);hop=int(.1*SR);mono=mix.mean(1)
ms=np.array([np.mean(mono[i:i+blk]**2) for i in range(0,len(mono)-blk,hop)])
lv=10*np.log10(ms+1e-12);g1=ms[lv>-70];rel=10*np.log10(g1.mean())-10;g2=ms[10*np.log10(ms+1e-12)>max(-70,rel)]
cur=10*np.log10(g2.mean());gain=10**((-14-cur)/20);mix=mix*gain
ceil=10**(-1/20);mix=np.where(np.abs(mix)>ceil*.8,np.sign(mix)*(ceil*.8+(ceil*.2)*np.tanh((np.abs(mix)-ceil*.8)/(ceil*.2))),mix)
print('loudness before',round(cur,2),'gain dB',round(20*np.log10(gain),2),'peak',round(float(np.max(np.abs(mix))),3))
out=(mix*32767).astype(np.int16)
wf=wave.open('mix_money.wav' if TAG else 'mix_money_fb.wav','wb'); wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(out.tobytes()); wf.close()
print('done')
