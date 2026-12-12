import sys,os,json;sys.path.insert(0,os.path.expanduser('~/HQEmpire/hqempireposts/toolkit'))
from audio import *
V={
'rsvp':dict(marks=dict(meet=3.4,chase=5.6,who=11.1,sends=14.1,guests=16.4,counts=20.3,total=23.2,cta=27.9,intro=30.5),
 caps=[(0,'200 guests. 40 replies.'),(3.4,'Meet Aina, a wedding planner.'),(5.6,'Three days before the wedding, still chasing guests on WhatsApp.'),(11.1,'Who is coming? How many? Any allergies?'),(14.1,'Then she sends one link instead.'),(16.4,'Guests add their name, how many are coming and their meal.'),(20.3,'Her screen counts every reply, live.'),(23.2,'Every answer in one place. No more chasing.'),(27.9,'Comment CONSULT for a free 30 minute consultation.')]),
'ngo':dict(marks=dict(meet=3.2,searched=4.6,gave=10.1,clear=12.2,companies=19.6,trust=23.8,cta=25.6,intro=28.4),
 caps=[(0,'He wanted to donate. He could not find you.'),(3.2,'Meet Encik Farid.'),(4.6,'He found an old Facebook page, and no way to give.'),(10.1,'So he gave somewhere else.'),(12.2,'A clear website shows who you are, your work and how to help.'),(19.6,'Companies need the same.'),(21.1,'Clients check you out before every meeting.'),(23.8,'Give them a site they can trust.'),(25.6,'Comment CONSULT for a free 30 minute consultation.')]),
'visa':dict(marks=dict(ready=1.4,meet=3.6,chasing=5.8,stuck=9.0,handle=12.0,one=16.8,hr=21.5,cta=23.7,intro=26.8),
 caps=[(0,'New hire starts Monday.'),(1.4,'Her visa is not ready.'),(3.6,'Meet Daniel, an HR manager.'),(5.8,'Chasing forms, letters and appointments.'),(9.0,'His new engineer is stuck waiting abroad.'),(12.0,'We handle visas for companies: staff coming to Malaysia and staff going abroad.'),(16.8,'One contact, a clear checklist, an update at every step.'),(21.5,'So HR gets back to HR.'),(23.7,'Comment CONSULT for a free 30 minute consultation.')])}
k=sys.argv[1];v=V[k]
def d(M,I,add,mus):
    b=60/100;ch=[(261.6,329.6,392),(220,261.6,329.6),(174.6,220,261.6),(196,246.9,293.7)]
    n=int((I-.2)/(b/2))
    for i in range(n):
        s=.2+i*b/2;c=ch[(i//8)%4]
        mus(s,tone(c[(i*2)%3]*2,.5,5,(1,2)),.07)
        if i%8==0: mus(s,sum(tone(f,b*4,.8) for f in c)/3,.12)
        if i>=8 and i%4==0: mus(s,kick(),.1)
        if i>=8: mus(s+b/4,hat(),.025)
    add(.05,tone(1568,.6,4,(1,2.7)),.2)
    for kk,t in M.items():
        if kk!='intro': add(t-.05,whoosh(.4,14),.25)
    add(M['cta'],tone(1318.5,.9,4,(1,2)),.25)
os.chdir(k);build(k,1.03,v['marks'],v['caps'],d)
