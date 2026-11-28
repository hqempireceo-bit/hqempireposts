from audio import *
marks=dict(again=2.0,because=2.9,q1=6.0,q2=7.0,q3=7.9,every=9.2,what=11.9,auto=14.2,menu=16.0,orders=17.8,same=20.0,table=21.0,send=23.2,intro=25.0)
caps=[(0,'Your family ate dinner without you.'),(2.0,'Again.'),(2.9,'Because at nine at night, you were still answering the same questions.'),(6.0,'"Are you open tomorrow?"'),(7.0,'"Do you deliver?"'),(7.9,'"Where are you?"'),(9.2,'Every night, the same messages.'),(11.9,'What if your business could answer them for you?'),(14.2,'Auto replies for common questions.'),(16.0,'A menu link that shows everything.'),(17.8,'Orders that confirm themselves.'),(20.0,'Same customers.'),(21.0,'And you, back at the table.'),(23.2,'Send this to someone who always works too late.')]
def d(M,I,add,mus):
    def pad(fs,dd):
        t=tt(dd); s=sum(np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*f*2.002*t) for f in fs)/len(fs); return s*np.minimum(1,t/1.0)*np.minimum(1,(dd-t)/1.0)
    sad=[(110,130.8,164.8),(98,123.5,146.8),(87.3,110,130.8),(98,123.5,146.8)]
    for k,c in enumerate(sad):
        s=k*3.0
        if s<M['what']-.5: mus(s,pad(c,3.6),.3)
    for j in range(int(M['what']/1.5)): mus(.2+j*1.5,tone([440,392,349.2,329.6][j%4],1.8,2.2,(1,2)),.06)
    hap=[(130.8,164.8,196),(146.8,174.6,220),(174.6,220,261.6),(130.8,164.8,196)]
    b=60/96
    for i in range(int((I-M['what'])/(b/2))):
        s=M['what']+.2+i*b/2
        if i%2==0: mus(s,tone([261.6,329.6,392,329.6][(i//2)%4],.5,5,(1,2)),.07)
        if i%4==0: mus(s,kick(),.12)
        mus(s+b/4,hat(),.03)
    for k,c in enumerate(hap): mus(M['what']+k*2.6,pad(c,3.0),.2)
    for k in ('q1','q2','q3'):
        for j in range(3): add(M[k]+j*.12,tone(1320,.1,40,(1,2)),.25)
    s=M['q3']+.3
    while s<M['what']-.4: add(s,tone(1320,.08,45),.12); s+=.18
    add(M['what']-.1,whoosh(.8,8),.45)
    for k in ('auto','menu','orders'): add(M[k]+.1,tone(880,.35,9),.25); add(M[k]+.1,click(2200),.4)
    add(M['table'],tone(523,1.4,2,(1,2)),.25); add(M['send']-.1,whoosh(.5,16),.45)
build('dinner',1.0,marks,caps,d)
