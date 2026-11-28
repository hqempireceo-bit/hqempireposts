const TER='#C8553D',CLAY='#8E3B28',DK='#2B1209',CRM='#FFF4E8',SKY='#9AD6FF',BLU='#2A6FDB',NAVY='#163A6B',SKIN='#B97B55',SKIN2='#A66A47',WH='#ffffff',GRN='#2FBF71',GREY='#8A8F98';
const rg=(cx,cy,r,a,b)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const ease=(a,d)=>out(clamp((t-a)/d));
function slam(s,cx,cy,size,col,at,fam='Huge',w=400){if(t<at)return;const p=out(clamp((t-at)/.22));x.save();x.translate(cx,cy);const k=1.35-.35*p;x.scale(k,k);x.globalAlpha=clamp((t-at)/.08);T(s,0,0,size,col,fam,w,'center',1000);x.restore()}
function rise(s,cx,cy,size,col,at,fam='Frau',w=900){if(t<at)return;const p=out(clamp((t-at)/.3));x.save();x.translate(cx,cy+(1-p)*40);x.globalAlpha=p;T(s,0,0,size,col,fam,w,'center',1000);x.restore()}
// sky, wall and ground behind the technician
function yard(warm){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,warm?'#F2A07B':'#E9866A');g.addColorStop(1,TER);x.fillStyle=g;x.fillRect(0,0,1080,1920);
 O(860,330,120,'rgba(255,240,200,.55)');O(860,330,80,'#FFE2B0');
 R(0,700,1080,820,0,'#E7D3BC');for(let i=0;i<9;i++)L([[0,760+i*90],[1080,760+i*90]],'rgba(140,90,60,.12)',3);
 R(90,780,300,330,10,'#7FB7D9');R(105,795,270,300,6,'#A9D4EE');L([[240,795],[240,1095]],'#E7D3BC',12);L([[105,945],[375,945]],'#E7D3BC',12);
 R(0,1500,1080,420,0,'#6E7B4E');R(0,1500,1080,26,0,'#56613C')}
function aircon(cx,cy,spin){shadow(()=>R(cx-210,cy-170,420,340,18,'#ECEFF2'),30,16,'rgba(60,30,10,.3)');R(cx-210,cy-170,420,40,[18,18,0,0],'#D6DBE0');
 O(cx-40,cy+20,120,'#3B4048');O(cx-40,cy+20,120,null,'#C9CED4',10);for(let i=0;i<4;i++){const a=spin+i*Math.PI/2;rot(cx-40,cy+20,a,()=>{x.fillStyle='#9AA2AC';x.beginPath();x.ellipse(0,-55,30,60,.3,0,6.283);x.fill()})}O(cx-40,cy+20,20,'#C9CED4');
 for(let i=0;i<7;i++)R(cx+110,cy-110+i*36,70,14,7,'#C9CED4');R(cx-170,cy+170,40,40,4,'#9AA2AC');R(cx+130,cy+170,40,40,4,'#9AA2AC')}
function face(cx,cy,mood){
 if(mood==='happy'){x.lineWidth=5;x.strokeStyle=DK;x.lineCap='round';[-22,22].forEach(d=>{x.beginPath();x.arc(cx+d,cy+2,9,Math.PI*1.1,Math.PI*1.9);x.stroke()});x.beginPath();x.arc(cx,cy+18,18,.15*Math.PI,.85*Math.PI);x.stroke();O(cx-36,cy+20,10,'rgba(230,110,90,.35)');O(cx+36,cy+20,10,'rgba(230,110,90,.35)')}
 else if(mood==='worried'){[-22,22].forEach(d=>O(cx+d,cy+4,7,DK));L([[cx-36,cy-22],[cx-12,cy-14]],DK,5);L([[cx+36,cy-22],[cx+12,cy-14]],DK,5);L([[cx-18,cy+32],[cx-6,cy+27],[cx+6,cy+33],[cx+18,cy+28]],DK,5)}
 else{[-20,20].forEach(d=>O(cx+d,cy+4,7,DK));x.lineWidth=5;x.strokeStyle=DK;x.beginPath();x.arc(cx,cy+18,12,.2*Math.PI,.8*Math.PI);x.stroke()}}
function sweat(cx,cy,k){for(let i=0;i<2;i++){const ph=((t*1.3+i*.5)%1);x.globalAlpha=1-ph;x.fillStyle='#7EC8F2';x.beginPath();const a=cx+i*26,b=cy+ph*60*k;x.moveTo(a,b-18*k);x.quadraticCurveTo(a+12*k,b,a,b+10*k);x.quadraticCurveTo(a-12*k,b,a,b-18*k);x.fill()}x.globalAlpha=1}
function tech(cx,cy,s,mood,phone,glow){x.save();x.translate(cx,cy);x.scale(s,s);
 x.fillStyle=NAVY;R(-95,400,80,260,20,NAVY);R(15,400,80,260,20,NAVY);R(-110,640,100,40,18,DK);R(10,640,100,40,18,DK);
 x.fillStyle=BLU;x.beginPath();x.moveTo(-160,260);x.quadraticCurveTo(-140,90,0,85);x.quadraticCurveTo(140,90,160,260);x.lineTo(150,430);x.lineTo(-150,430);x.closePath();x.fill();
 R(-150,380,300,40,8,DK);R(-20,384,40,32,6,'#D9A441');R(60,200,60,70,8,'#1F56B0');
 R(-26,60,52,40,10,SKIN2);x.fillStyle=SKIN;x.beginPath();x.ellipse(0,0,66,80,0,0,6.283);x.fill();
 x.fillStyle=TER;x.beginPath();x.ellipse(0,-48,72,40,0,Math.PI,0);x.fill();R(-10,-60,120,22,11,CLAY);
 face(0,0,mood);if(mood==='worried')sweat(62,-30,1);
 if(phone){x.fillStyle='#1F4FA8';x.beginPath();x.moveTo(140,250);x.quadraticCurveTo(110,170,30,175);x.lineTo(30,215);x.quadraticCurveTo(90,215,100,260);x.fill();O(28,192,24,SKIN);R(-6,110,74,124,12,'#111');R(0,116,62,112,8,glow?SKY:'#333')}
 else{R(110,180,46,200,22,'#1F4FA8');O(133,385,26,SKIN)}
 x.restore();if(glow){x.fillStyle=rg(cx+30*s,cy+170*s,300*s,'rgba(154,214,255,.3)','rgba(154,214,255,0)');x.fillRect(cx-300*s,cy-200*s,700*s,700*s)}}
function toolbox(cx,cy){shadow(()=>R(cx-110,cy-60,220,120,12,'#D9412B'),16,8,'rgba(40,10,0,.3)');R(cx-110,cy-60,220,30,[12,12,0,0],'#B8321F');L([[cx-50,cy-60],[cx-50,cy-95],[cx+50,cy-95],[cx+50,cy-60]],DK,10);R(cx-20,cy-36,40,16,4,'#F2C14E')}
function sceneJob(){const z=1+.05*clamp(t/M.type);x.save();x.translate(540,1100);x.scale(z,z);x.translate(-540,-1100);yard(true);aircon(780,1180,t*9);tech(330,1000,1.05,t<M.still?'neutral':'worried',true,true);toolbox(640,1460);x.restore();
 if(t>.5){const p=ease(.5,.3);x.save();x.translate(800,930);x.scale(p,p);shadow(()=>R(-150,-46,300,92,46,GRN),16,8);T('Job done',30,4,40,WH,'Round',900);O(-100,0,26,WH);L([[-112,0],[-102,12],[-86,-10]],GRN,7);x.restore()}
 x.fillStyle='rgba(43,18,9,.45)';x.fillRect(0,0,1080,560);
 rise('You did the job.',540,200,92,CRM,.4);
 if(t>M.still){slam('STILL',540,340,160,'#FFE2B0',M.still);slam('NOT PAID.',540,480,160,CRM,M.still+.2)}}
// chat close up with typing and deleting
function typed(full,a,e){const k=clamp((t-a)/((e-a)*.8));const n=Math.floor(full.length*k);if(t<e)return full.slice(0,n);const dk=clamp((t-e)/.4);return full.slice(0,Math.floor(full.length*(1-dk)))}
function scenePhone(){x.fillStyle=TER;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,900,1100,'rgba(255,226,176,.35)','rgba(0,0,0,0)');x.fillRect(0,0,1080,1920);
 const up=ease(M.type-.05,.4);x.save();x.translate(0,(1-up)*700);
 shadow(()=>R(150,120,780,1360,90,'#111'),50,30,'rgba(40,10,0,.5)');R(172,142,736,1316,70,'#EFE7DD');R(172,142,736,150,[70,70,0,0],'#2E5E4E');
 O(250,217,40,'#F2C14E');T('R',250,221,40,DK,'Frau',900);T('Puan Rohani',310,200,38,WH,'Round',900,'left');T('Customer',310,242,26,'#CFE6DC','Round',700,'left');
 R(440,330,200,48,24,'rgba(0,0,0,.08)');T('7 days ago',540,354,24,'#6F6A62','Round',700);
 const b=(s,me,y,ticks)=>{x.font='700 32px Round';const w=x.measureText(s).width+60;const bx=me?880-w:200;R(bx,y,w,84,24,me?'#DCF8C6':WH);T(s,bx+30,y+42,32,'#1E2B26','Round',700,'left');if(ticks){L([[bx+w-62,y+64],[bx+w-54,y+72],[bx+w-40,y+56]],'#34B7F1',4);L([[bx+w-46,y+64],[bx+w-38,y+72],[bx+w-24,y+56]],'#34B7F1',4)}};
 b('Servicing done. Thank you!',true,410,true);b('Thanks, all good!',false,520);b('Invoice No. 0142 attached',true,630,true);
 R(200,1330,580,96,48,WH);let s='';if(t>=M.hi&&t<M.gentle)s=typed('Hi, sorry to disturb...',M.hi,M.del1);if(t>=M.gentle)s=typed('Just a gentle reminder...',M.gentle,M.del2);
 x.font='700 34px Round';T(s,240,1378,34,'#1E2B26','Round',700,'left');const cw=x.measureText(s).width;if(Math.floor(t*3)%2===0)R(242+cw,1356,4,44,2,BLU);
 O(830,1378,46,'#2E5E4E');x.fillStyle=WH;x.beginPath();x.moveTo(812,1358);x.lineTo(856,1378);x.lineTo(812,1398);x.lineTo(820,1378);x.closePath();x.fill();
 // keyboard
 R(172,990,736,320,0,'#D5CEC4');for(let r=0;r<3;r++)for(let i=0;i<8;i++)R(200+i*84+(r%2)*30,1010+r*96,66,80,12,WH);
 x.restore();
 [M.del1,M.del2].forEach(at=>{if(t>at&&t<at+.75){const p=ease(at,.18);x.save();x.translate(540,860);x.rotate(-.12);x.scale(1.4-.4*p,1.4-.4*p);x.globalAlpha=clamp((t-at)/.08)*(1-clamp((t-at-.55)/.2));R(-300,-90,600,180,18,null,'#D9412B',14);T('DELETE',0,8,120,'#D9412B','Huge');x.restore()}})}
function sceneAwk(){x.fillStyle=CLAY;x.fillRect(0,0,1080,1920);for(let i=0;i<10;i++){x.globalAlpha=.08;O(540,980,200+i*90,null,CRM,4)}x.globalAlpha=1;
 const z=1+.08*clamp((t-M.asking)/(M.d7-M.asking));x.save();x.translate(540,1000);x.scale(z,z);x.translate(-540,-1000);tech(540,760,1.5,'worried',true,true);x.restore();
 rise('Asking for your own money',540,170,64,CRM,M.asking+.05);slam('AWKWARD.',540,400,190,'#FFE2B0',M.asking+.6)}
function sceneDays(){x.fillStyle=TER;x.fillRect(0,0,1080,1920);
 const days=[[M.d7,'7'],[M.d14,'14'],[M.d30,'30']];let cur=0;days.forEach((d,i)=>{if(t>=d[0])cur=i});
 const pad=(n,ang,dx,dy,al)=>{x.save();x.globalAlpha=al;x.translate(540+dx,620+dy);x.rotate(ang);shadow(()=>R(-300,-280,600,600,30,CRM),40,20,'rgba(40,10,0,.4)');R(-300,-280,600,150,[30,30,0,0],'#D9412B');T('DAY',0,-205,70,CRM,'Huge');T(n,0,90,300,DK,'Huge');x.restore()};
 for(let i=0;i<6;i++)O(340+i*80,350,14,DK);
 pad(days[cur][1],0,0,0,1);
 if(cur>0){const k=clamp((t-days[cur][0])/.45);pad(days[cur-1][1],k*.9,k*500,-k*300+k*k*900,1-k)}
 // chat stub: seen, no reply
 shadow(()=>R(150,1080,780,300,40,WH),24,12,'rgba(40,10,0,.3)');R(190,1120,500,84,24,'#DCF8C6');T('Invoice attached',220,1162,34,'#1E2B26','Round',700,'left');L([[620,1182],[628,1190],[642,1174]],'#34B7F1',4);L([[636,1182],[644,1190],[658,1174]],'#34B7F1',4);
 T('Seen',830,1162,30,GREY,'Round',900);x.globalAlpha=.4+.4*Math.abs(Math.sin(t*4));O(240,1290,12,GREY);O(280,1290,12,GREY);O(320,1290,12,GREY);x.globalAlpha=1;T('No reply',470,1292,32,GREY,'Round',900);
 if(t>M.nothing)slam('STILL NOTHING.',540,1460,130,CRM,M.nothing)}
function wipe(){x.fillStyle=TER;x.fillRect(0,0,1080,1920);const r=1400*io(clamp((t-M.what)/.5));O(540,960,r,SKY);
 rise('What if your business',540,820,84,NAVY,M.what+.2);rise('asked for you?',540,930,100,BLU,M.what+.4)}
function miniPhone(cx,cy,s,title,fn){x.save();x.translate(cx,cy);x.scale(s,s);shadow(()=>R(-190,-380,380,760,50,'#111'),30,16,'rgba(10,30,70,.35)');R(-176,-366,352,732,40,'#F7F9FC');R(-176,-366,352,90,[40,40,0,0],NAVY);T(title,0,-320,28,WH,'Round',900);fn();x.restore()}
function invoiceCard(sc){R(-150,-120,300,240,20,WH,'#D8DEE8',3);R(-150,-120,300,56,[20,20,0,0],TER);T('INVOICE',0,-92,26,WH,'Round',900);T('No. 0142',-120,-35,24,DK,'Round',900,'left');T('Aircon servicing',-120,5,22,'#555','Round',700,'left');T('Due 5 Dec',-120,42,22,'#555','Round',700,'left');R(-120,70,240,40,20,GRN);T('Pay now',0,91,22,WH,'Round',900)}
function sceneSystem(){x.fillStyle=SKY;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,1000,900,'rgba(255,255,255,.5)','rgba(255,255,255,0)');x.fillRect(0,0,1080,1920);
 rise(t<M.remind?'Invoice sends itself':t<M.tap?'Reminder sends itself':'One tap to pay',540,180,76,NAVY,M.invoice);
 const L1=ease(M.invoice-.1,.35);
 // your phone
 miniPhone(285,860+(1-L1)*900,1.25,'Your business',()=>{T('Job: Aircon servicing',0,-220,24,DK,'Round',900);T('Puan Rohani',0,-180,22,'#555','Round',700);
  const pressed=t>M.invoice+.1&&t<M.invoice+.35;R(-140,-110,280,80,40,pressed?'#1E9A58':GRN);T('Mark job done',0,-70,26,WH,'Round',900);
  if(t>M.invoice+.3){O(0,40,46,GRN);L([[-20,40],[-4,56],[24,24]],WH,9);T('Invoice sent',0,120,24,DK,'Round',900)}
  if(t>M.remind+.1){R(-150,170,300,120,20,'#FFF4E8');T('Reminder sent',0,210,24,CLAY,'Round',900);T('automatically',0,250,22,CLAY,'Round',700)}});
 // customer phone
 miniPhone(795,860+(1-L1)*900,1.25,'Customer',()=>{if(t>M.invoice+.85){x.save();x.translate(0,-120);invoiceCard();x.restore()}
  if(t>M.remind){const p=ease(M.remind,.3);x.globalAlpha=p;R(-160,40+(1-p)*30,320,130,22,'#E6F0FF');T('Friendly reminder:',-135,80,22,NAVY,'Round',900,'left');T('invoice 0142 is due',-135,115,22,NAVY,'Round',700,'left');T('soon. Thank you!',-135,145,22,NAVY,'Round',700,'left');x.globalAlpha=1}
  if(t>M.tap+.25){const k=clamp((t-M.tap-.25)/.5);x.globalAlpha=1-k;O(0,-29,30+k*120,null,GRN,8);x.globalAlpha=1}});
 // flying invoice
 if(t>M.invoice+.3&&t<M.invoice+.9){const k=io(clamp((t-M.invoice-.3)/.55));const px=285+510*k,py=900-300*Math.sin(Math.PI*k);x.save();x.translate(px,py);x.rotate(.3*Math.sin(Math.PI*k));x.scale(.55,.55);invoiceCard();x.restore()}
 // finger tap
 if(t>M.tap-.4){const k=out(clamp((t-M.tap+.4)/.6));const fx=800,fy=765+(1-k)*400+(t>M.tap+.2&&t<M.tap+.4?12:0);x.save();x.translate(fx,fy+60);x.fillStyle=SKIN;R(-30,0,60,160,30,SKIN);R(-46,110,120,180,50,SKIN);R(-20,10,40,40,18,'#E9B596');x.restore()}}
function scenePing(){yard(true);x.fillStyle='rgba(255,226,176,.25)';x.fillRect(0,0,1080,1920);
 // kopitiam table and drink
 R(120,1340,840,40,14,'#7A4B2C');R(180,1380,30,300,8,'#5E3820');R(870,1380,30,300,8,'#5E3820');
 tech(420,880,1.05,'happy',true,true);
 R(720,1190,110,150,16,'rgba(255,255,255,.7)');R(726,1230,98,104,12,'#C98A4F');R(726,1218,98,22,8,'#F3E1C4');
 if(t>M.ping){const p=ease(M.ping,.3);x.save();x.translate(540,250-(1-p)*200);x.globalAlpha=p;shadow(()=>R(-440,-90,880,180,40,WH),30,14,'rgba(40,10,0,.3)');O(-350,0,50,GRN);L([[-372,0],[-354,18],[-324,-16]],WH,10);T('Payment received',-280,-28,42,DK,'Round',900,'left');T('Invoice 0142 is paid.',-280,30,32,'#555','Round',700,'left');x.restore()}
 if(t>M.ping+.5){x.save();x.translate(820,820);x.rotate(-.16);const k=1.6-.6*ease(M.ping+.5,.18);x.scale(k,k);x.globalAlpha=clamp((t-M.ping-.5)/.08);R(-170,-70,340,140,16,null,GRN,12);T('PAID',0,6,110,GRN,'Huge');x.restore()}
 x.fillStyle='rgba(43,18,9,.4)';x.fillRect(0,430,1080,210);rise('The ping. Not the stress.',540,535,76,CRM,M.ping+.9)}
function sceneSend(){x.fillStyle=CLAY;x.fillRect(0,0,1080,1920);x.save();x.translate(540,470);x.rotate(-.04);x.scale(2.1,2.1);shadow(()=>invoiceCard(),20,8,'rgba(40,10,0,.4)');x.restore();
 x.save();x.translate(740,660);x.rotate(-.18);R(-180,-75,360,150,16,'rgba(255,255,255,.85)',GRN,12);T('PAID',0,6,120,GRN,'Huge');x.restore();
 rise('Send this to someone',540,940,80,CRM,M.send);rise('who hates chasing',540,1050,80,CRM,M.send+.25);slam('PAYMENTS.',540,1200,150,'#FFE2B0',M.send+.5)}
function captions(){const c0=cap();if(!c0)return;x.font='900 46px Round';const ls=wrap(c0[2],860);const h=ls.length*62+42;R(80,1560-h/2,920,h,30,'rgba(43,18,9,.85)');ls.forEach((s,i)=>T(s,540,1560-h/2+52+i*62,46,CRM,'Round',900))}
function cover(){yard(true);aircon(780,1180,.4);tech(330,1000,1.05,'worried',true,true);toolbox(640,1460);x.fillStyle='rgba(43,18,9,.6)';x.fillRect(0,0,1080,640);
 T('JOB DONE.',540,210,150,CRM,'Huge');T('STILL NOT PAID?',540,400,150,'#FFE2B0','Huge',400,'center',1000);T('How to stop chasing customers',540,550,46,CRM,'Round',900);R(390,1700,300,74,37,CRM);T('HQ Empire',540,1739,36,DK,'Round',900)}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;if(t<.35){cover();return}
 if(t<M.type-.05)sceneJob();else if(t<M.asking-.05)scenePhone();else if(t<M.d7-.05)sceneAwk();else if(t<M.what-.05)sceneDays();else if(t<M.invoice-.05)wipe();else if(t<M.ping-.05)sceneSystem();else if(t<M.send-.05)scenePing();else sceneSend();
 captions();fadeOut('#1a0729')};
