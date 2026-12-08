import sys,os;sys.path.insert(0,os.path.expanduser('~/HQEmpire/hqempireposts/toolkit'))
from audio import *
marks=dict(replied=2.4,booked=4.7,meet=7.7,wedding=8.8,kids=12.8,send=16.6,anyslot=18.0,waits=20.0,one=21.3,five=22.3,nothing=23.3,taps=24.4,site=26.8,picks=29.5,confirm=31.2,nine=34.7,yes=36.3,writes=38.0,sorry=38.9,notslow=41.2,asleep=43.5,fix=46.3,slots=50.2,cta=54.1,intro=58.6)
caps=[(0,'She messaged you at 11pm.'),(2.4,'You replied at 9am.'),(4.7,'She had already booked someone else.'),(7.7,'Meet Mei.'),(8.8,"Her sister's wedding is on Saturday. She needs a facial."),(12.8,'The kids are finally asleep. Her only free moment.'),(16.6,'She sends you a message.'),(20.0,'Then she waits.'),(21.3,'One minute. Five.'),(23.3,'Nothing.'),(24.4,'So she taps the next salon.'),(26.8,'Saturday, 10am. Open.'),(29.5,'She picks it and adds her name.'),(31.2,'Confirmed before she puts her phone down.'),(34.7,'At 9am, you reply.'),(38.0,'She writes back.'),(38.9,'Sorry, already booked.'),(41.2,'You did not lose her because you were slow.'),(43.5,'Your business was asleep with you.'),(46.3,'A booking page keeps your door open at 11pm.'),(50.2,'Real free slots, booked in seconds, while you rest.'),(54.1,'Comment CONSULT for a free 30 minute consultation.')]
def d(M,I,add,mus):
    pad=lambda f,dd=2.4: tone(f,dd,.9,(1,2,3))*.5
    b=60/72
    ch=[(196,246.9,293.7),(174.6,220,261.6),(164.8,196,246.9),(146.8,185,220)]
    for i in range(int((M['fix']-.3)/(b*2))):
        c=ch[i%4]; mus(.2+i*b*2,sum(pad(f) for f in c)/3,.16)
        mus(.2+i*b*2+b,tone(c[2]*2,.9,4,(1,2.7)),.05)
    add(.05,tone(1318.5,.5,6),.18); add(M['replied'],tone(880,.4,7),.15)
    add(M['booked'],thud(80),.35)
    add(M['meet'],whoosh(.6,14),.35)
    add(M['send'],sweep(600,1400,.25),.15); add(M['send']+.25,click(2200),.35)
    for k in ('one','five'): add(M[k],tone(1046.5,.18,20),.18)
    add(M['nothing'],tone(220,1.2,2.5),.15)
    add(M['taps'],click(1800),.4); add(M['site'],whoosh(.4,12),.35)
    add(M['picks'],click(2400),.4); add(M['confirm'],tone(1318.5,.7,4,(1,2)),.28); add(M['confirm']+.12,tone(1760,.8,4,(1,2)),.24)
    add(M['nine'],tone(1568,1,3,(1,2.7)),.15)
    add(M['sorry'],thud(70),.4)
    add(M['asleep'],whoosh(1,30),.3)
    add(M['fix']-.25,whoosh(.6,10),.5); add(M['fix']-.1,sweep(300,1200,.45),.18)
    b2=60/112;n=int((I-M['fix'])/(b2/2));ch2=[(293.7,370,440),(392,493.9,587.3),(329.6,415.3,493.9),(440,554.4,659.3)]
    for i in range(n):
        s=M['fix']+.1+i*b2/2;c=ch2[(i//8)%4]
        mus(s,tone(c[(i*2)%3]*2,.4,6,(1,2)),.07)
        if i%4==0: mus(s,kick(),.12)
        mus(s+b2/4,hat(),.03)
    add(M['slots'],tone(1175,.4,8),.2); add(M['cta'],tone(1318.5,.9,4,(1,2)),.25)
build('mei',1.07,marks,caps,d)
