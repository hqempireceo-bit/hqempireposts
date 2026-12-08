const NV='#14213D',NV2='#1F3157',NVD='#0C1529',BL='#F4A6B7',BLD='#D9778C',CR='#FFF4E6',MN='#4CC9A0',MO='#FFE7A3',WH='#ffffff',SK='#E7B98F',SK2='#C9956B',HR='#1B1414',RD='#E25C5C';
const rg=(cx,cy,r,a,b)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const ease=(a,d)=>out(clamp((t-a)/d));
function slam(s,cx,cy,size,col,at,fam='Huge'){if(t<at)return;const p=out(clamp((t-at)/.22));x.save();x.translate(cx,cy);const k=1.35-.35*p;x.scale(k,k);x.globalAlpha=clamp((t-at)/.08);T(s,0,0,size,col,fam,400,'center',1000);x.restore()}
function rise(s,cx,cy,size,col,at,fam='Frau',w=900){if(t<at)return;const p=out(clamp((t-at)/.3));x.save();x.translate(cx,cy+(1-p)*40);x.globalAlpha=p;T(s,0,0,size,col,fam,w,'center',1000);x.restore()}
function stars(n=70){let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const a=r()*1080,b=r()*1300,k=.4+.6*Math.abs(Math.sin(t*1.5+i));x.globalAlpha=k*.8;O(a,b,r()>.85?4:2,CR)}x.globalAlpha=1}
function night(){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,NVD);g.addColorStop(1,NV2);x.fillStyle=g;x.fillRect(0,0,1080,1920);stars()}
function moon(cx,cy,r){O(cx,cy,r*1.8,'rgba(255,231,163,.08)');O(cx,cy,r,MO);O(cx+r*.4,cy-r*.25,r*.85,NVD)}
function face(cx,cy,mood){x.lineCap='round';if(mood==='happy'){x.lineWidth=5;x.strokeStyle=HR;[-20,20].forEach(d=>{x.beginPath();x.arc(cx+d,cy+2,8,Math.PI*1.1,Math.PI*1.9);x.stroke()});x.beginPath();x.arc(cx,cy+16,16,.15*Math.PI,.85*Math.PI);x.stroke();O(cx-32,cy+18,9,'rgba(230,110,120,.35)');O(cx+32,cy+18,9,'rgba(230,110,120,.35)')}
 else if(mood==='sad'){[-18,18].forEach(d=>O(cx+d,cy+4,6,HR));x.lineWidth=5;x.strokeStyle=HR;x.beginPath();x.arc(cx,cy+36,14,1.15*Math.PI,1.85*Math.PI);x.stroke()}
 else{[-18,18].forEach(d=>O(cx+d,cy+4,6,HR));L([[cx-10,cy+26],[cx+10,cy+26]],HR,5)}}
// Mei: bob hair, cardigan, lit by her phone
function mei(cx,cy,mood,s=1,glow=true){x.save();x.translate(cx,cy);x.scale(s,s);
 if(glow){x.fillStyle=rg(0,80,300,'rgba(244,166,183,.28)','rgba(244,166,183,0)');x.fillRect(-320,-240,640,640)}
 x.fillStyle=BLD;x.beginPath();x.moveTo(-170,330);x.quadraticCurveTo(-160,110,0,100);x.quadraticCurveTo(160,110,170,330);x.closePath();x.fill();
 x.fillStyle=CR;x.beginPath();x.moveTo(-40,110);x.lineTo(40,110);x.lineTo(20,330);x.lineTo(-20,330);x.closePath();x.fill();
 R(-24,60,48,50,10,SK2);x.fillStyle=HR;x.beginPath();x.ellipse(0,-6,84,96,0,Math.PI*.95,Math.PI*2.05);x.fill();R(-86,-10,40,110,18,HR);R(46,-10,40,110,18,HR);
 x.fillStyle=SK;x.beginPath();x.ellipse(0,10,62,74,0,0,6.283);x.fill();x.fillStyle=HR;x.beginPath();x.ellipse(-10,-48,70,36,-.2,Math.PI,0);x.fill();face(0,8,mood);
 // phone in hands
 R(-60,200,120,90,16,SK);R(-46,170,92,130,14,'#0A0F1F');R(-38,178,76,112,10,BL);x.restore()}
function phone(cx,cy,w,h,fn){shadow(()=>R(cx-w/2,cy-h/2,w,h,70,'#0A0F1F'),50,24,'rgba(0,0,0,.55)');R(cx-w/2+20,cy-h/2+20,w-40,h-40,54,CR);R(cx-60,cy-h/2+34,120,26,13,'#0A0F1F');x.save();x.beginPath();x.roundRect(cx-w/2+20,cy-h/2+20,w-40,h-40,54);x.clip();fn(cx-w/2+20,cy-h/2+20,w-40,h-40);x.restore()}
function bubble(s,a,b,me,col){x.font='700 34px Round';const w=Math.min(560,x.measureText(s).width+60);const bx=me?a-w:a;R(bx,b,w,74,30,col||(me?BL:WH));T(s,bx+30,b+38,34,NV,'Round',700,'left')}
function clock(cx,cy,r,hh,mm,col=CR){O(cx,cy,r,NV2,col,8);for(let i=0;i<12;i++){const a=i*Math.PI/6;L([[cx+Math.sin(a)*(r-24),cy-Math.cos(a)*(r-24)],[cx+Math.sin(a)*(r-10),cy-Math.cos(a)*(r-10)]],col,6)}
 const ha=(hh%12+mm/60)*Math.PI/6,ma=mm*Math.PI/30;L([[cx,cy],[cx+Math.sin(ha)*r*.5,cy-Math.cos(ha)*r*.5]],col,12);L([[cx,cy],[cx+Math.sin(ma)*r*.78,cy-Math.cos(ma)*r*.78]],BL,8);O(cx,cy,10,BL)}
// 0.35 to 6: hook
function sceneHook(){night();moon(860,260,70);
 const sun=clamp((t-M.replied+.1)/.5);if(sun>0){x.globalAlpha=sun;const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#FFD9A8');g.addColorStop(1,'#F7B5A6');x.fillStyle=g;x.fillRect(0,0,1080,1920);O(860,260,90,'#FFF1C9');x.globalAlpha=1}
 const hh=t<M.replied?23:9,mm=t<M.replied?2+Math.floor(t*3):0;clock(540,420,150,hh,mm,sun>.5?NV:CR);
 T(t<M.replied?'11:02 PM':'9:00 AM',540,640,64,sun>.5?NV:CR,'Round',900);
 phone(540,1130,620,780,(a,b,w,h)=>{R(a,b,w,110,0,NV);T('Your salon',a+w/2,b+70,34,CR,'Round',900);
  pop(.4,0,0,()=>bubble('Any slot on Saturday?',a+w-30,b+150,true));
  pop(M.replied,0,0,()=>bubble('Hi! Yes, we have 10am',a+30,b+260,false));
  if(t>M.booked)pop(M.booked,0,0,()=>bubble('Sorry, already booked.',a+w-30,b+370,true,'#FFD0D0'))});
 if(t>M.booked){x.fillStyle='rgba(12,21,41,.55)';x.fillRect(0,1350,1080,220)}slam('TOO LATE.',540,1440,150,RD,M.booked)}
// 6 to 13: meet Mei, wedding, kids asleep
function sofa(){R(140,1180,800,260,80,NV2);R(100,1260,880,220,70,'#2A4170');R(130,1460,60,80,10,NVD);R(890,1460,60,80,10,NVD);R(200,1200,240,150,50,BLD)}
function sceneMei(){night();moon(860,240,60);R(0,1420,1080,500,0,'#101A33');
 // window
 R(90,240,330,420,20,null,CR,10);L([[255,240],[255,660]],CR,8);L([[90,450],[420,450]],CR,8);
 sofa();mei(560,1000,t>M.kids?'happy':'neutral',1);
 rise('Meet Mei.',540,200,96,CR,M.meet,'Frau',900);
 if(t>M.wedding){const p=ease(M.wedding,.35);x.save();x.translate(820,560);x.rotate(.08);x.scale(p,p);shadow(()=>R(-170,-120,340,240,14,CR));R(-150,-100,300,200,10,null,BL,4);T('Wedding',0,-38,48,BLD,'Hand',700);T('Saturday',0,18,40,NV,'Round',900);x.fillStyle=BL;x.beginPath();x.moveTo(0,80);x.bezierCurveTo(-30,50,-30,30,0,48);x.bezierCurveTo(30,30,30,50,0,80);x.fill();x.restore()}
 if(t>M.kids){const p=ease(M.kids,.35);x.globalAlpha=p;R(80,700,330,240,24,'rgba(12,21,41,.85)');T('Kids asleep',245,760,40,CR,'Round',900);for(let i=0;i<3;i++){const z=(t*1.2+i*.4)%1.2;x.globalAlpha=p*(1-z/1.2);T('z',200+i*50+z*30,860-z*60,46+i*8,MO,'Round',900)}x.globalAlpha=1}}
// 13 to 17.8: she sends, then waits
function sceneWait(){night();
 phone(540,900,700,1060,(a,b,w,h)=>{R(a,b,w,120,0,NV);O(a+80,b+70,34,BL);T('Your salon',a+140,b+60,36,CR,'Round',900,'left');T(t>M.nothing?'last seen yesterday':'offline',a+140,b+96,24,'rgba(255,244,230,.6)','Round',700,'left');
  pop(M.send,0,0,()=>bubble('Hi, I need a facial',a+w-30,b+170,true));
  pop(M.anyslot,0,0,()=>bubble('Any slot on Saturday?',a+w-30,b+265,true));
  if(t>M.anyslot+.3)T('Sent 11:02 PM',a+w-40,b+370,24,'#8A90A0','Round',700,'right');
  // typing dots that never come
  if(t>M.waits&&t<M.nothing){R(a+30,b+430,150,64,30,WH);for(let i=0;i<3;i++)O(a+70+i*36,b+462,9,'rgba(20,33,61,'+(.3+.5*Math.abs(Math.sin(t*5+i)))+')')}
 });
 const mm=t<M.one?2:t<M.five?3:t<M.nothing?7:7+Math.floor((t-M.nothing)*6);
 R(340,1480,400,90,45,BL);T('11:'+String(mm).padStart(2,'0')+' PM',540,1526,46,NV,'Round',900);
 if(t>M.one&&t<M.nothing)slam(t>M.five?'5 MINUTES':'1 MINUTE',540,240,110,MO,t>M.five?M.five:M.one);slam('NOTHING.',540,240,150,RD,M.nothing)}
// 17.8 to 25.8: the next salon's booking page (sample)
function sceneBook(){night();
 phone(540,860,720,1240,(a,b,w,h)=>{R(a,b,w,h,0,CR);R(a,b,w,150,0,BL);T('Next salon',a+40,b+70,40,NV,'Frau',900,'left');R(a+w-200,b+50,160,48,24,NV);T('SAMPLE',a+w-120,b+75,24,CR,'Round',900);
  T('Book a facial',a+40,b+200,40,NV,'Round',900,'left');
  const days=['Thu','Fri','Sat','Sun'];days.forEach((d,i)=>{const sel=i===2&&t>M.site;R(a+40+i*150,b+240,130,110,24,sel?NV:WH,sel?null:'#E6DCCF',3);T(d,a+105+i*150,b+278,30,sel?CR:NV,'Round',900);T(String(3+i),a+105+i*150,b+320,30,sel?BL:'#8A90A0','Round',900)});
  ['9:00','10:00','11:30','2:00','3:30','5:00'].forEach((s,i)=>{const cx=a+40+(i%3)*210,cy=b+400+Math.floor(i/3)*100;const sel=i===1&&t>M.picks;R(cx,cy,190,80,40,sel?MN:WH,sel?null:'#E6DCCF',3);T(s+(i<2?' am':' pm'),cx+95,cy+40,30,sel?WH:NV,'Round',900)});
  if(t>M.picks){const p=ease(M.picks,.3);x.globalAlpha=p;R(a+40,b+640,w-80,84,20,WH,'#E6DCCF',3);T('Name   Mei',a+70,b+682,32,NV,'Round',700,'left');R(a+40,b+745,w-80,84,20,WH,'#E6DCCF',3);T('Phone  01X XXX XXXX',a+70,b+787,32,NV,'Round',700,'left');x.globalAlpha=1}
  R(a+40,b+870,w-80,110,55,t>M.confirm?MN:NV);T(t>M.confirm?'Confirmed':'Book Saturday 10am',a+w/2,b+925,40,WH,'Round',900);
  if(t>M.confirm){const p=ease(M.confirm,.3);x.save();x.translate(a+w/2,b+1060);x.scale(p,p);O(0,0,62,MN);L([[-26,0],[-6,22],[28,-20]],WH,12);x.restore()}});
 if(t<M.site){const k=ease(M.taps,.3);x.globalAlpha=1-k*.0;R(240,1470,600,96,48,BL);T('Next salon in search',540,1518,36,NV,'Round',900);x.globalAlpha=1}
 if(t>M.confirm+.4)rise('11:04 PM. Done.',540,180,80,MO,M.confirm+.4)}
// 25.8 to 30.3: morning, you reply, too late
function sceneMorning(){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#FFD9A8');g.addColorStop(1,'#F7B5A6');x.fillStyle=g;x.fillRect(0,0,1080,1920);O(860,240,110,'#FFF1C9');
 clock(220,250,120,9,0,NV);
 phone(540,1050,700,900,(a,b,w,h)=>{R(a,b,w,120,0,NV);O(a+80,b+70,34,BL);T('Mei',a+140,b+70,36,CR,'Round',900,'left');
  bubble('Any slot on Saturday?',a+30,b+160,false);T('11:02 PM',a+40,b+258,22,'#8A90A0','Round',700,'left');
  pop(M.yes,0,0,()=>bubble('Hi! Yes, we have 10am',a+w-30,b+300,true));pop(M.yes,0,0,()=>T('9:00 AM',a+w-40,b+398,22,'#8A90A0','Round',700,'right'));
  pop(M.sorry,0,0,()=>bubble('Sorry, already booked.',a+30,b+450,false,'#FFD0D0'))});
 if(t>M.sorry+.2){x.fillStyle='rgba(12,21,41,.6)';x.fillRect(0,420,1080,170)}slam('SHE BOOKED AT 11:04.',540,505,96,CR,M.sorry+.2)}
// 30.3 to 34.6: your business was asleep
function sceneAsleep(){night();moon(540,330,90);R(0,1420,1080,500,0,'#101A33');
 R(190,640,700,800,0,NV2);R(190,640,700,150,0,BLD);T('YOUR SALON',540,715,62,CR,'Huge');R(260,860,560,420,12,'#0A0F1F');R(460,1000,160,280,8,'#1A2440');
 rot(540,1060,Math.sin(t*2)*.05,()=>{R(-130,-50,260,100,14,CR);T('CLOSED',0,4,50,RD,'Huge')});
 for(let i=0;i<3;i++){const z=(t*.9+i*.5)%1.5;x.globalAlpha=1-z/1.5;T('Z',700+i*60+z*40,880-z*110,60+i*14,MO,'Huge')}x.globalAlpha=1;
 x.fillStyle='rgba(12,21,41,.75)';x.fillRect(0,120,1080,320);rise('You were not slow.',540,210,78,CR,M.notslow);rise('Your business was asleep.',540,330,78,BL,M.asleep)}
// 34.6 to 41.3: the fix
function sceneFix(){x.fillStyle=NVD;x.fillRect(0,0,1080,1920);const r=1400*io(clamp((t-M.fix+.25)/.5));O(540,960,r,BL);
 if(t<M.fix+.2)return;
 rise('A booking page',540,200,84,NV,M.fix+.1);rise('keeps your door open.',540,300,72,NV,M.fix+.3);
 phone(540,1000,640,960,(a,b,w,h)=>{R(a,b,w,h,0,CR);R(a,b,w,120,0,NV);T('Your salon',a+40,b+62,36,CR,'Frau',900,'left');R(a+w-190,b+38,150,46,23,BL);T('SAMPLE',a+w-115,b+62,22,NV,'Round',900);
  T('Saturday',a+40,b+170,36,NV,'Round',900,'left');
  const slots=['9:00','10:00','11:30','1:00','2:30','4:00','5:30','7:00'];const bt=[M.fix+1,M.slots,M.slots+.6,M.slots+1.1,M.slots+1.6,M.slots+2.1];
  slots.forEach((s,i)=>{const cx=a+40+(i%2)*(w/2-30),cy=b+220+Math.floor(i/2)*150;const bk=i<6&&t>bt[i];R(cx,cy,w/2-70,120,24,bk?MN:WH,bk?null:'#E6DCCF',3);T(s,cx+30,cy+40,32,bk?WH:NV,'Round',900,'left');T(bk?'Booked':'Open',cx+30,cy+84,26,bk?WH:'#8A90A0','Round',700,'left');
   if(bk&&t<bt[i]+.5){x.globalAlpha=1-(t-bt[i])/.5;O(cx+(w/2-70)/2,cy+60,90*(t-bt[i])/.5+30,null,MN,6);x.globalAlpha=1}})});
 if(t>M.slots){R(300,1520,480,76,38,NV);T('11:42 PM  booked',540,1558,34,MO,'Round',900)}}
// 41.3 to end: CTA
function sceneCTA(){x.fillStyle=NV;x.fillRect(0,0,1080,1920);stars(50);x.fillStyle=rg(540,900,700,'rgba(244,166,183,.3)','rgba(244,166,183,0)');x.fillRect(0,0,1080,1920);
 mei(540,560,'happy',.9);
 rise('Comment',540,960,90,CR,M.cta,'Frau');slam('CONSULT',540,1140,200,BL,M.cta+.3);rise('for a free 30 minute consultation',540,1290,46,CR,M.cta+.6,'Round');
 rise('HQ Empire',540,1400,44,MO,M.cta+.9,'Round')}
function captions(){const c0=cap();if(!c0)return;x.font='900 46px Round';const ls=wrap(c0[2],860);const h=ls.length*62+42;R(80,1680-h/2,920,h,30,'rgba(12,21,41,.88)');ls.forEach((s,i)=>T(s,540,1680-h/2+52+i*62,46,CR,'Round',900))}
function coverPic(){night();moon(860,260,70);sofa();mei(540,1000,'neutral',1.2)}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;if(t<0){coverPic();return}if(t<.35){sceneHook();return}
 if(t<M.meet-.05)sceneHook();else if(t<M.send-.05)sceneMei();else if(t<M.taps-.05)sceneWait();else if(t<M.nine-.05)sceneBook();else if(t<M.notslow-.05)sceneMorning();else if(t<M.fix-.3)sceneAsleep();else if(t<M.cta-.05)sceneFix();else sceneCTA();
 captions();fadeOut('#0C1529')};
