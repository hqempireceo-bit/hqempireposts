const CR='#FFF4E6',PE='#FFB48A',PE2='#F08A5D',SG='#8FB39A',SGD='#5E8A6C',INK='#3B2F2A',WH='#ffffff',SKIN='#C48A64',TUD='#C97B8E',NIGHT='#2E3550',MOON='#F6E7B0';
const ease=(a,d)=>out(clamp((t-a)/d));
const rg=(cx,cy,r,a,b)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function slam(s,cx,cy,size,col,at){if(t<at)return;const p=out(clamp((t-at)/.22));x.save();x.translate(cx,cy);const k=1.35-.35*p;x.scale(k,k);x.globalAlpha=clamp((t-at)/.08);T(s,0,0,size,col,'Huge',400,'center',980);x.restore()}
function rise(s,cx,cy,size,col,at,w=900){if(t<at)return;const p=out(clamp((t-at)/.3));x.save();x.translate(cx,cy+(1-p)*40);x.globalAlpha=p;T(s,0,0,size,col,'Round',w,'center',980);x.restore()}
function sky(){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#FFD9B8');g.addColorStop(.55,CR);g.addColorStop(1,'#F3E3CC');x.fillStyle=g;x.fillRect(0,0,1080,1920);x.fillStyle=rg(820,380,520,'rgba(255,180,138,.55)','rgba(255,180,138,0)');x.fillRect(0,0,1080,1920);O(820,380,110,'#FFC79E')}
function sample(cx,cy){R(cx-80,cy-22,160,44,22,INK);T('SAMPLE',cx,cy+1,22,CR,'Round',900)}
function face(cx,cy,mood){x.lineWidth=5;x.strokeStyle=INK;x.lineCap='round';if(mood==='happy'){[-20,20].forEach(d=>{x.beginPath();x.arc(cx+d,cy+2,8,Math.PI*1.1,Math.PI*1.9);x.stroke()});x.beginPath();x.arc(cx,cy+16,16,.15*Math.PI,.85*Math.PI);x.stroke();O(cx-32,cy+18,9,'rgba(230,110,90,.35)');O(cx+32,cy+18,9,'rgba(230,110,90,.35)')}
 else if(mood==='tired'){[-20,20].forEach(d=>L([[cx+d-9,cy+4],[cx+d+9,cy+4]],INK,5));x.beginPath();x.arc(cx,cy+30,12,1.15*Math.PI,1.85*Math.PI);x.stroke()}
 else{[-18,18].forEach(d=>O(cx+d,cy+4,6,INK));L([[cx-10,cy+26],[cx+10,cy+26]],INK,5)}}
function ros(cx,cy,mood,s=1){x.save();x.translate(cx,cy);x.scale(s,s);
 x.fillStyle=SG;x.beginPath();x.moveTo(-170,330);x.quadraticCurveTo(-150,120,0,110);x.quadraticCurveTo(150,120,170,330);x.closePath();x.fill();
 x.fillStyle=TUD;x.beginPath();x.ellipse(0,0,100,116,0,0,6.283);x.fill();x.beginPath();x.moveTo(-100,10);x.quadraticCurveTo(-118,150,0,180);x.quadraticCurveTo(118,150,100,10);x.fill();
 x.fillStyle=SKIN;x.beginPath();x.ellipse(0,12,62,74,0,0,6.283);x.fill();face(0,10,mood);x.restore()}
function mug(cx,cy){R(cx-50,cy-60,100,120,18,WH,INK,6);O(cx+60,cy,26,null,INK,8);for(let i=0;i<3;i++){const ph=t*2+i;x.globalAlpha=.5;L([[cx-25+i*25,cy-75],[cx-35+i*25+Math.sin(ph)*8,cy-115],[cx-25+i*25,cy-155]],'#C9B8A8',6);x.globalAlpha=1}}
function counter(){R(0,1250,1080,670,0,'#E2C9A6');R(0,1250,1080,40,0,'#C9A97E')}
function sceneHook(){sky();counter();cal(540,820,7,0,true);if(t<.35)return;slam('MONDAY.',540,250,170,INK,.35);slam('ALREADY FULL.',540,420,130,PE2,.9)}
function cal(cx,cy,filled,at,moon){const days=['MON','TUE','WED','THU','FRI','SAT'];shadow(()=>R(cx-430,cy-300,860,600,40,WH),30,14,'rgba(120,70,40,.25)');R(cx-430,cy-300,860,100,[40,40,0,0],SGD);T('This week',cx,cy-250,40,CR,'Round',900);sample(cx+330,cy-250);
 days.forEach((d,i)=>{const xx=cx-400+i*135;T(d,xx+60,cy-165,24,INK,'Round',900);for(let j=0;j<3;j++){const k=i*3+j;const on=k<filled*2.6&&t>at+k*.05;R(xx,cy-130+j*135,120,115,16,on?PE:'#F3EBE0');if(on){O(xx+92,cy-105+j*135,12,NIGHT);O(xx+97,cy-110+j*135,10,on?PE:'#F3EBE0')}}})}
function sceneBefore(){sky();counter();ros(330,860,'tired');R(560,820,360,560,40,INK);R(578,850,324,500,24,'#EFE7DD');
 const n=Math.min(9,Math.floor((t-M.meet)*3));for(let i=0;i<n;i++){R(600,870+i*52,200+((i*53)%80),40,18,i%2?'#DCF8C6':WH)}
 if(t>M.years){const p=ease(M.years,.3);x.save();x.translate(820,700);x.scale(p,p);O(0,0,110,WH,INK,8);const a=t*3;L([[0,0],[Math.cos(a)*70,Math.sin(a)*70]],INK,8);L([[0,0],[0,-50]],INK,8);x.restore();rise('2 hours of messages',540,300,72,INK,M.years+.2)}
 rise('Meet Kak Ros',540,180,80,PE2,M.meet)}
function sceneMorning(){sky();counter();ros(300,860,'happy');mug(300+150,1180);
 const p=ease(M.opens,.4);x.save();x.translate(0,(1-p)*500);tablet(720,980);x.restore();
 rise('7:00 AM',540,200,110,INK,M.seven);rise('Monday',540,320,60,PE2,M.seven+.2)}
function tablet(cx,cy){shadow(()=>R(cx-220,cy-300,440,600,36,INK),30,14,'rgba(0,0,0,.3)');R(cx-200,cy-280,400,560,20,CR);R(cx-200,cy-280,400,80,[20,20,0,0],SGD);T('Bookings',cx,cy-240,30,CR,'Round',900);sample(cx,cy+240);
 for(let i=0;i<4;i++)R(cx-170,cy-180+i*95,340,75,14,i<Math.min(4,Math.floor((t-M.opens)*2))?PE:'#F3EBE0')}
function card(y,when,what,at){if(t<at)return;const p=ease(at,.35);x.save();x.translate((1-p)*1100,0);shadow(()=>R(110,y,860,170,30,WH),24,10,'rgba(120,70,40,.25)');O(200,y+85,48,NIGHT);O(214,y+72,40,WH);O(210,y+76,32,MOON);T(when,290,y+60,40,INK,'Round',900,'left');T(what,290,y+115,40,PE2,'Round',900,'left');R(780,y+60,150,54,27,SG);T('Booked',855,y+88,28,WH,'Round',900);x.restore()}
function sceneCards(){x.fillStyle=NIGHT;x.fillRect(0,0,1080,1920);for(let i=0;i<40;i++){x.globalAlpha=.3+.3*Math.sin(t*2+i);O((i*197)%1080,(i*331)%900,3,MOON)}x.globalAlpha=1;
 rise('While she slept',540,240,84,MOON,M.sat-.2);sample(540,350);
 card(480,'Sat, 9:42 PM','Hair colour',M.sat);card(720,'Sun, 11:05 PM','Blow dry for a wedding',M.sun);card(960,'Mon, 1:10 AM','Treatment',M.another)}
function sceneSlot(){sky();shadow(()=>R(190,300,700,1180,60,INK),40,20,'rgba(0,0,0,.35)');R(210,330,660,1120,40,CR);R(210,330,660,110,[40,40,0,0],PE2);T('Book a slot',540,385,42,WH,'Round',900);sample(540,480);
 ['10:00','11:30','2:00','3:30','5:00','6:30'].forEach((s,i)=>{const xx=250+(i%2)*300,yy=560+Math.floor(i/2)*150;const pick=i===3&&t>M.saw+.6;R(xx,yy,280,120,20,pick?SG:WH,SGD,4);T(s,xx+140,yy+60,44,pick?WH:INK,'Round',900)});
 if(t>M.saw+.6){const k=Math.min(1,(t-M.saw-.6)/.3);O(700,770,40*k,'rgba(59,47,42,.25)')}
 if(t>M.saw+1.4){const p=ease(M.saw+1.4,.3);x.save();x.translate(540,1200);x.scale(p,p);O(0,0,110,SG);L([[-45,0],[-10,38],[52,-40]],WH,18);x.restore();rise('Confirmed',540,1370,60,SGD,M.saw+1.6)}
 rise('Nobody waited',540,180,80,INK,M.nobody)}
function sceneRest(){sky();cal(540,900,7,M.filled,true);ros(540,260,'happy',.75);if(t<M.filled){const zz=Math.floor(t*2)%3;T('z z z'.slice(0,1+zz*2),760,200,60,SGD,'Round',900)}
 if(t>M.stay)rise('No staying up. No chasing.',540,1290,62,INK,M.stay);if(t>M.filled)slam('THE WEEK FILLED.',540,1430,104,PE2,M.filled)}
function scenePage(){x.fillStyle=SGD;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,900,900,'rgba(255,255,255,.25)','rgba(255,255,255,0)');x.fillRect(0,0,1080,1920);
 rise('A booking page',540,640,100,CR,M.page);rise('works the hours',540,780,100,CR,M.page+.25);slam('YOU DO NOT.',540,950,150,PE,M.page+.5)}
function sceneCTA(){x.fillStyle=PE;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,800,800,'rgba(255,255,255,.35)','rgba(255,255,255,0)');x.fillRect(0,0,1080,1920);
 rise('Comment',540,600,100,INK,M.cta);slam('CONSULT',540,780,200,WH,M.cta+.25);rise('for a free 30 minute',540,980,64,INK,M.cta+.5);rise('consultation',540,1070,64,INK,M.cta+.6)}
function captions(){const c0=cap();if(!c0)return;x.font='900 46px Round';const ls=wrap(c0[2],860);const h=ls.length*62+42;R(80,1590-h/2,920,h,30,'rgba(59,47,42,.88)');ls.forEach((s,i)=>T(s,540,1590-h/2+52+i*62,46,CR,'Round',900))}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;
 if(t<0){sky();counter();ros(380,860,'happy');mug(560,1180);tablet(800,1000);return}
 if(t<M.meet-.05)sceneHook();else if(t<M.diff-.05)sceneBefore();else if(t<M.sat-.05)sceneMorning();else if(t<M.nobody-.05)sceneCards();else if(t<M.stay-.05)sceneSlot();else if(t<M.page-.05)sceneRest();else if(t<M.cta-.05)scenePage();else sceneCTA();
 captions();fadeOut('#1a0729')};
