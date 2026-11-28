from audio import *
marks=dict(tap=1.6,imagine=3.0,three=5.3,two=7.3,one=9.9,gone=10.7,fix=11.7,l1=12.8,l2=14.4,l3=16.3,link=18.4,check=21.7,send=23.2,intro=25.4)
caps=[(0,'Someone finds you and taps your profile.'),(3.0,'Imagine you only get three seconds.'),(5.3,'Three. They read your bio.'),(7.3,"Two. They still don't know what you do."),(9.9,'One.'),(10.7,'Gone.'),(11.7,'Now fix it.'),(12.8,'Line one: what you do.'),(14.4,'Line two: where you are.'),(16.3,'Line three: how to book.'),(18.4,'Then add a link that opens straight to booking or WhatsApp.'),(21.7,'Check your bio right now.'),(23.2,'And send this to a friend whose bio needs help.')]
def d(M,I,add,mus):
    b=60/84
    for i in range(int((I-.3)/(b/2))):
        s=.1+i*b/2
        if M['three']-.2<s<M['gone']+.3:
            if i%2==0: mus(s,tone(55,.3,9,(1,2)),.16)
            continue
        if i%4==0: mus(s,kick(),.18)
        if i%2==0: mus(s,tone([130.8,130.8,146.8,116.5][(i//8)%4],.6,4,(1,2,3)),.11)
        mus(s+b/4,hat(),.04)
    add(.05,whoosh(.4,8),.5); add(M['tap'],click(1600),.6)
    for k,f in (('three',440),('two',415),('one',392)): add(M[k],tone(f,.5,5,(1,2)),.4); add(M[k],thud(80),.6)
    s=M['three']
    while s<M['gone']: add(s,click(900),.18); s+=.5
    add(M['gone'],whoosh(.6,6),.7); add(M['gone']+.05,thud(50),.9)
    for k in ('l1','l2','l3'):
        for j in range(8): add(M[k]+.1+j*.06,click(2800),.15)
        add(M[k],tone(784,.3,10),.25)
    add(M['link']+.4,click(1500),.6); add(M['link']+.5,tone(1047,.4,8),.25)
    add(M['check']-.1,whoosh(.4,14),.45); add(M['send']-.1,whoosh(.5,16),.5)
build('bio',1.0,marks,caps,d)
