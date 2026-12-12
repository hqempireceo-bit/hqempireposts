const ease=(a,d)=>out(clamp((t-a)/d));
const rg=(cx,cy,r,a,b)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function slam(s,cx,cy,size,col,at){if(t<at)return;const p=out(clamp((t-at)/.22));x.save();x.translate(cx,cy);const k=1.35-.35*p;x.scale(k,k);x.globalAlpha=clamp((t-at)/.08);T(s,0,0,size,col,'Huge',400,'center',980);x.restore()}
function rise(s,cx,cy,size,col,at,w=900){if(t<at)return;const p=out(clamp((t-at)/.3));x.save();x.translate(cx,cy+(1-p)*40);x.globalAlpha=p;T(s,0,0,size,col,'Round',w,'center',980);x.restore()}
function sample(cx,cy,ink,bg){R(cx-80,cy-22,160,44,22,ink);T('SAMPLE',cx,cy+1,22,bg,'Round',900)}
function bg(c1,c2,glow){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,1080,1920);if(glow){x.fillStyle=rg(540,800,800,glow,'rgba(0,0,0,0)');x.fillRect(0,0,1080,1920)}}
function face(cx,cy,mood,ink){x.lineWidth=5;x.strokeStyle=ink;x.lineCap='round';if(mood==='happy'){[-20,20].forEach(d=>{x.beginPath();x.arc(cx+d,cy+2,8,Math.PI*1.1,Math.PI*1.9);x.stroke()});x.beginPath();x.arc(cx,cy+16,16,.15*Math.PI,.85*Math.PI);x.stroke()}
 else if(mood==='stress'){[-18,18].forEach(d=>O(cx+d,cy+4,7,ink));x.beginPath();x.arc(cx,cy+32,12,1.1*Math.PI,1.9*Math.PI);x.stroke();L([[cx-30,cy-14],[cx-8,cy-20]],ink,4);L([[cx+30,cy-14],[cx+8,cy-20]],ink,4)}
 else{[-18,18].forEach(d=>O(cx+d,cy+4,6,ink));L([[cx-10,cy+26],[cx+10,cy+26]],ink,5)}}
function person(cx,cy,mood,s,shirt,head,tudung,ink,skin){x.save();x.translate(cx,cy);x.scale(s,s);
 x.fillStyle=shirt;x.beginPath();x.moveTo(-170,330);x.quadraticCurveTo(-150,120,0,110);x.quadraticCurveTo(150,120,170,330);x.closePath();x.fill();
 if(tudung){x.fillStyle=head;x.beginPath();x.ellipse(0,0,100,116,0,0,6.283);x.fill();x.beginPath();x.moveTo(-100,10);x.quadraticCurveTo(-118,150,0,180);x.quadraticCurveTo(118,150,100,10);x.fill()}
 x.fillStyle=skin;x.beginPath();x.ellipse(0,12,62,74,0,0,6.283);x.fill();
 if(!tudung){x.fillStyle=head;x.beginPath();x.ellipse(0,-40,70,46,0,Math.PI,0);x.fill()}
 face(0,10,mood,ink);x.restore()}
function phone(cx,cy,w,h,ink,fn){shadow(()=>R(cx-w/2,cy-h/2,w,h,50,ink),40,18,'rgba(0,0,0,.4)');x.save();x.beginPath();x.roundRect(cx-w/2+18,cy-h/2+18,w-36,h-36,34);x.clip();fn(cx-w/2+18,cy-h/2+18,w-36,h-36);x.restore()}
function captions(ink,fg){const c0=cap();if(!c0)return;x.font='900 46px Round';const ls=wrap(c0[2],860);const h=ls.length*62+42;R(80,1640-h/2,920,h,30,ink);ls.forEach((s,i)=>T(s,540,1640-h/2+52+i*62,46,fg,'Round',900))}
function ctaScene(c1,c2,ink,pop){bg(c1,c2,'rgba(255,255,255,.3)');rise('Comment',540,600,100,ink,M.cta);slam('CONSULT',540,780,200,pop,M.cta+.25);rise('for a free 30 minute',540,980,64,ink,M.cta+.5);rise('consultation',540,1070,64,ink,M.cta+.6)}
const CH='#23262E',EM='#2BB673',WH='#F5F7F6',INK='#16181D',SK='#C8946C',RD='#E5533D';
const dan=(cx,cy,m,s)=>person(cx,cy,m,s,'#4F6D8C','#2B1E16',false,INK,SK);
function cal(cx,cy,bad){R(cx-260,cy-240,520,480,40,WH);R(cx-260,cy-240,520,110,[40,40,0,0],EM);T('MONDAY',cx,cy-185,56,'#fff','Huge');T('First day',cx,cy-40,50,INK,'Round',900);T('New engineer',cx,cy+30,40,'#555','Round',900);if(bad){R(cx-200,cy+90,400,90,45,RD);T('Visa not ready',cx,cy+135,38,'#fff','Round',900)}}
function sHook(){bg(CH,'#15171C','rgba(43,182,115,.15)');cal(540,880,t>M.ready);if(t>.35){slam('NEW HIRE.',540,240,150,WH,.35);slam('VISA NOT READY.',540,400,120,RD,M.ready)}}
function paper(xx,yy,a,lbl){rot(xx,yy,a,()=>{R(-110,-140,220,280,12,WH);for(let i=0;i<5;i++)R(-80,-90+i*40,160,14,7,'#CCD3DA');T(lbl,0,-115,24,INK,'Round',900)})}
function sChase(){bg(WH,'#E6ECEA');R(80,1150,920,40,10,'#C9B79C');dan(540,900,'stress',.9);['Form','Letter','Booking'].forEach((l,i)=>{const k=(t*.6+i*.33)%1;paper(220+i*320,430+Math.sin(t*2+i)*30,Math.sin(t+i)*.3,l)});rise('Meet Daniel, HR manager',540,160,64,CH,M.meet)}
function sStuck(){bg(CH,'#15171C');R(0,1150,1080,770,0,'#2E323B');for(let i=0;i<4;i++)R(120+i*230,900,160,250,10,'#3A3F49');person(540,860,'neutral',.75,EM,'#4A2E1E',true,INK,'#B98564');R(660,1000,120,170,20,'#C0392B');R(700,980,40,30,8,'#7A2A20');R(200,300,680,180,30,'#33373F');T('DEPARTURES',540,350,40,EM,'Round',900);T('Waiting for visa',540,420,44,RD,'Round',900);rise('Stuck waiting abroad',540,160,72,WH,M.stuck)}
function plane(cx,cy,a,c){rot(cx,cy,a,()=>{x.fillStyle=c;x.beginPath();x.moveTo(60,0);x.lineTo(-50,-14);x.lineTo(-50,14);x.closePath();x.fill();x.beginPath();x.moveTo(5,0);x.lineTo(-25,-55);x.lineTo(-40,-55);x.lineTo(-15,0);x.lineTo(-40,55);x.lineTo(-25,55);x.closePath();x.fill()})}
function sHandle(){bg(WH,'#E6ECEA');rise('We handle visas for companies',540,180,58,CH,M.handle);R(120,420,840,330,40,'#fff');T('Coming to Malaysia',540,500,48,CH,'Round',900);const k=(t*.5)%1;plane(200+680*k,640,0,EM);R(120,820,840,330,40,'#fff');T('Going abroad',540,900,48,CH,'Round',900);plane(880-680*k,1040,Math.PI,EM)}
function sCheck(){bg(WH,'#E6ECEA');R(140,360,800,960,40,'#fff');T('Your visa checklist',540,450,48,CH,'Round',900);sample(540,515,INK,WH);
 ['Documents collected','Application submitted','Appointment booked','Visa approved: you are notified'].forEach((s,i)=>{const on=t>M.one+.6+i*.8;O(240,640+i*170,40,on?EM:'#E3E8E6');if(on)L([[222,640+i*170],[236,656+i*170],[262,624+i*170]],'#fff',8);T(s,310,640+i*170,36,on?CH:'#9AA3AB','Round',900,'left')});rise('One contact. Clear steps.',540,200,64,CH,M.one)}
function sHR(){bg(CH,'#15171C','rgba(43,182,115,.25)');dan(540,520,'happy',.85);rise('So HR',540,1000,110,WH,M.hr);slam('GETS BACK TO HR.',540,1160,120,EM,M.hr+.4)}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;
 if(t<0){bg(WH,'#E6ECEA');dan(330,900,'stress',.95);cal(780,880,true);return}
 if(t<M.meet-.05)sHook();else if(t<M.stuck-.05)sChase();else if(t<M.handle-.05)sStuck();else if(t<M.one-.05)sHandle();else if(t<M.hr-.05)sCheck();else if(t<M.cta-.05)sHR();else ctaScene(EM,'#22995F',INK,'#fff');
 captions('rgba(22,24,29,.9)',WH);fadeOut('#1a0729')};
