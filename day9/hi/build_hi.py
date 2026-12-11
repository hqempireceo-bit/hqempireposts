import sys,os;sys.path.insert(0,os.path.expanduser('~/HQEmpire/hqempireposts/toolkit'))
from audio import *
marks=dict(nothing=1.2,meet=3.1,back=4.2,taps=9.4,empty=12.1,types=13.3,which=16.1,closes=18.3,sees=19.9,next=23.9,msg=27.5,send=30.3,knows=31.6,easy=35.5,cta=37.2,intro=39.7)
caps=[(0,'Hi.'),(1.2,'Then nothing.'),(3.1,'Meet Siti.'),(4.2,'Her back has ached all week. She wants a massage on Saturday.'),(9.4,'She taps the WhatsApp button on a spa page.'),(12.1,'An empty chat.'),(13.3,'She types hi, and freezes.'),(16.1,'Which treatment? What do I even ask?'),(18.3,'She closes the chat.'),(19.9,'The spa sees one word, and no way to help.'),(23.9,'The next spa: the button opens with the message already written.'),(27.5,'Back massage, Saturday, 3pm.'),(30.3,'She taps send.'),(31.6,'The spa confirms in one reply.'),(35.5,'Make the first message easy.'),(37.2,'Comment CONSULT for a free 30 minute consultation.')]
def d(M,I,add,mus):
    b=60/84
    ch=[(220,277.2,329.6),(196,246.9,293.7),(174.6,220,261.6),(164.8,207.7,246.9)]
    for i in range(int((M['next']-.3)/(b*2))):
        c=ch[i%4]; mus(.2+i*b*2,sum(tone(f,2.2,.9,(1,2)) for f in c)/3*.5,.14)
    add(.05,click(2600),.4); add(M['nothing'],tone(330,1,3),.15)
    add(M['meet'],whoosh(.5,14),.3); add(M['taps'],click(2200),.4); add(M['empty'],tone(660,.3,10),.12)
    for k in range(3): add(M['types']+k*.15,click(3000),.25)
    add(M['closes'],sweep(900,300,.3),.18); add(M['sees'],thud(80),.3)
    add(M['next']-.2,whoosh(.6,10),.5)
    b2=60/112;n=int((I-M['next'])/(b2/2));ch2=[(293.7,370,440),(392,493.9,587.3),(329.6,415.3,493.9),(440,554.4,659.3)]
    for i in range(n):
        s=M['next']+.1+i*b2/2;c=ch2[(i//8)%4]
        mus(s,tone(c[(i*2)%3]*2,.4,6,(1,2)),.07)
        if i%4==0: mus(s,kick(),.12)
        mus(s+b2/4,hat(),.03)
    add(M['send'],sweep(600,1500,.25),.15); add(M['knows']+.8,tone(1318.5,.7,4,(1,2)),.25)
    add(M['cta'],tone(1318.5,.9,4,(1,2)),.25)
build('hi',1.04,marks,caps,d)
