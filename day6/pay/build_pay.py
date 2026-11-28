import sys,os;sys.path.insert(0,os.path.expanduser('~/HQEmpire/hqempireposts/toolkit'))
from audio import *
marks=dict(still=2.8,type=5.3,hi=6.9,del1=9.1,gentle=10.1,del2=11.9,asking=13.2,d7=16.8,d14=18.1,d30=19.5,nothing=20.9,what=22.5,invoice=24.6,remind=27.0,tap=29.3,ping=30.8,send=34.3,intro=36.45)
caps=[(0,'You finished the job a week ago.'),(2.8,'And you are still waiting to be paid.'),(5.3,'So you type a message.'),(6.9,'"Hi, sorry to disturb..."'),(9.1,'Delete.'),(10.1,'"Just a gentle reminder..."'),(11.9,'Delete.'),(13.2,'Asking for your own money should not feel this awkward.'),(16.8,'Day 7.'),(18.1,'Day 14.'),(19.5,'Day 30.'),(20.9,'Still nothing.'),(22.5,'What if your business asked for you?'),(24.6,'The invoice goes out the moment the job is done.'),(27.0,'A polite reminder sends itself.'),(29.3,'One tap to pay.'),(30.8,'And you get the ping, not the stress.'),(34.3,'Send this to someone who hates chasing payments.')]
def d(M,I,add,mus):
    def pluck(f,dd=.9): return tone(f,dd,5,(1,2,3))
    minor=[220,261.6,329.6,246.9,196,246.9,293.7,261.6]
    b=60/84
    for i in range(int((M['what']-.3)/b)): mus(.2+i*b,pluck(minor[i%8]),.12);
    for i in range(int((M['what']-.3)/(b*2))): mus(.2+i*b*2,tone(110 if (i//2)%2==0 else 98,1.6,1.5),.18)
    # ticking clock under awkward part
    s=M['asking']
    while s<M['what']-.3: add(s,click(3200),.18); s+=.5
    # typing
    for a,e in (('hi','del1'),('gentle','del2')):
        s=M[a]-.25
        while s<M[e]-.35: add(s,click(1500+rng.integers(0,900)),.32); s+=.085+rng.random()*.06
        s=M[e]
        for j in range(10): add(s+j*.045,click(900),.28)
        add(M[e]+.5,thud(70),.3)
    for k in ('d7','d14','d30'): add(M[k],paper(),.6); add(M[k]+.05,thud(80),.35)
    add(M['nothing'],tone(185,1.4,1.2,(1,2)),.3)
    add(M['what']-.3,sweep(200,900,.5),.25); add(M['what']-.2,whoosh(.7,10),.5)
    maj=[(261.6,329.6,392),(349.2,440,523.3),(392,493.9,587.3),(261.6,329.6,392)]
    b2=60/112; n=int((I-M['what'])/(b2/2))
    for i in range(n):
        s=M['what']+.1+i*b2/2; ch=maj[(i//8)%4]
        mus(s,pluck(ch[i%3]*2,.45),.07)
        if i%4==0: mus(s,kick(),.13)
        if i%4==2: mus(s,noise(.08,2)*np.exp(-tt(.08)*45),.05)
        mus(s+b2/4,hat(),.03)
    for k,c in enumerate(maj*2): mus(M['what']+k*b2*4,sum(tone(f,b2*4,.6) for f in c)/3,.12)
    add(M['invoice'],whoosh(.45,14),.45); add(M['invoice']+.35,tone(660,.4,8),.25)
    add(M['remind']+.1,tone(988,.3,10),.22); add(M['remind']+.25,tone(1319,.35,10),.18)
    add(M['tap']+.25,click(2400),.6)
    add(M['ping'],tone(1568,.9,4,(1,2)),.35); add(M['ping']+.12,tone(2093,1.0,4,(1,2)),.3)
    add(M['send']-.1,whoosh(.5,16),.45)
build('pay',1.07,marks,caps,d)
