import sys,os;sys.path.insert(0,os.path.expanduser('~/HQEmpire/hqempireposts/toolkit'))
from audio import *
marks=dict(then=2.5,next=4.9,called=6.3,noticed=7.5,bytime=9.0,regulars=11.8,drift=13.9,what=15.8,notseen=18.1,flag=20.2,friendly=21.6,books=24.7,back=25.9,send=28.2,intro=30.5)
caps=[(0,'She came every month for three years.'),(2.5,'Then one month, she did not.'),(4.9,'Or the next.'),(6.3,'Nobody called.'),(7.5,'Nobody noticed.'),(9.0,'By the time you did, she had a new salon.'),(11.8,'Regulars rarely leave angry.'),(13.9,'They just drift away.'),(15.8,'What if your business noticed for you?'),(18.1,'Not seen in 45 days?'),(20.2,'She gets flagged.'),(21.6,'A friendly message goes out, with a slot this week.'),(24.7,'She books.'),(25.9,'And she is back in your chair.'),(28.2,'Send this to someone with regulars worth keeping.')]
def d(M,I,add,mus):
    box=lambda f,dd=1.2: tone(f,dd,3.5,(1,4.2))*.6
    mel=[659.3,587.3,523.3,493.9,440,493.9,523.3,440,392,440,493.9,329.6]
    b=60/100
    for i in range(int((M['what']-.4)/b)):
        mus(.2+i*b,box(mel[i%12]),.12)
        if i%3==0: mus(.2+i*b,tone([110,98,87.3,82.4][(i//6)%4],2.2,1.2,(1,2)),.16)
    for k in ('then','next'): add(M[k],paper(),.5)
    add(M['called'],tone(440,.5,6),.15); add(M['noticed'],tone(392,.7,4),.15)
    add(M['bytime'],tone(1975,1.2,3,(1,2.7)),.18); add(M['bytime']+.12,tone(1568,1.3,3,(1,2.7)),.15)
    add(M['drift'],whoosh(1.2,30),.35)
    add(M['what']-.25,whoosh(.6,10),.5); add(M['what']-.1,sweep(300,1200,.45),.18)
    b2=60/116;n=int((I-M['what'])/(b2/2));ch=[(293.7,370,440),(392,493.9,587.3),(329.6,415.3,493.9),(440,554.4,659.3)]
    for i in range(n):
        s=M['what']+.1+i*b2/2;c=ch[(i//8)%4]
        mus(s,box(c[(i*2)%3]*2,.5),.08)
        if i%4==0: mus(s,kick(),.12)
        mus(s+b2/4,hat(),.03)
    for k,c in enumerate(ch*2): mus(M['what']+k*b2*4,sum(tone(f,b2*4,.7) for f in c)/3,.1)
    add(M['notseen'],tone(330,.25,12),.3); add(M['notseen']+.2,tone(330,.25,12),.3)
    add(M['flag'],thud(110),.3); add(M['flag']+.05,click(2600),.4)
    add(M['friendly']+.2,whoosh(.4,14),.4); add(M['friendly']+.55,tone(1175,.4,8),.22)
    add(M['books'],tone(1318.5,.8,4,(1,2)),.3); add(M['books']+.12,tone(1760,.9,4,(1,2)),.25)
    add(M['back'],tone(2637,1.4,2.5,(1,2.7)),.15)
    add(M['send']-.1,whoosh(.5,16),.45)
build('reg',1.07,marks,caps,d)
