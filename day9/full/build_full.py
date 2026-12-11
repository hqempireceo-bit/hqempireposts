import sys,os;sys.path.insert(0,os.path.expanduser('~/HQEmpire/hqempireposts/toolkit'))
from audio import *
marks=dict(meet=2.4,years=5.2,diff=9.6,seven=11.9,opens=14.0,sat=15.8,sun=18.6,another=21.9,nobody=23.9,saw=25.8,stay=29.7,chase=31.0,filled=33.1,page=35.4,cta=38.8,intro=41.7)
caps=[(0,'Monday. Already full.'),(2.4,'Meet Kak Ros. She runs a small salon.'),(5.2,'For years, Monday meant two hours of weekend messages.'),(9.6,'This Monday is different.'),(11.9,'7am. Coffee in hand.'),(14.0,'She opens her booking page.'),(15.8,'Saturday night: a hair colour.'),(18.6,'Sunday, 11pm: a blow dry for a wedding.'),(21.9,'Another at 1am.'),(23.9,'Nobody waited for her to reply.'),(25.8,'They saw a free slot, picked it and got a confirmation.'),(29.7,'She did not stay up.'),(31.0,'She did not chase anyone.'),(33.1,'The week filled while she rested.'),(35.4,'A booking page works the hours you do not.'),(38.8,'Comment CONSULT for a free 30 minute consultation.')]
def d(M,I,add,mus):
    b=60/96
    ch=[(261.6,329.6,392),(220,261.6,329.6),(174.6,220,261.6),(196,246.9,293.7)]
    n=int((I-.2)/(b/2))
    for i in range(n):
        s=.2+i*b/2;c=ch[(i//8)%4]
        mus(s,tone(c[(i*2)%3]*2,.5,5,(1,2)),.07)
        if i%8==0: mus(s,sum(tone(f,b*4,.8) for f in c)/3,.12)
        if i>=16 and i%4==0: mus(s,kick(),.1)
        if i>=16: mus(s+b/4,hat(),.025)
    add(.05,tone(1568,.8,3,(1,2.7)),.2)
    add(M['meet'],whoosh(.5,14),.3); add(M['diff'],sweep(400,1200,.4),.15)
    add(M['seven'],tone(1318.5,.6,4),.2); add(M['opens'],click(2400),.4)
    for k in ('sat','sun','another'): add(M[k],tone(1760,.4,6,(1,2)),.22); add(M[k]+.08,click(2000),.3)
    add(M['saw']+1.4,tone(1318.5,.7,4,(1,2)),.25)
    add(M['filled'],whoosh(.8,20),.35); add(M['page'],tone(1046.5,.8,3,(1,2)),.2)
    add(M['cta'],tone(1318.5,.9,4,(1,2)),.25)
build('full',1.04,marks,caps,d)
