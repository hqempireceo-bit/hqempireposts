const SL='#2F3A45',SL2='#46525E',SLD='#1E262E',MU='#E8B53A',MUD='#B98A1E',OFF='#F6F1E7',WH='#ffffff',SKIN='#C48A64',SKIN2='#A9714F',RED='#E0533D',GRN='#3DAA6B',HIJ='#7A9CC6';
const rg=(cx,cy,r,a,b)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const ease=(a,d)=>out(clamp((t-a)/d));
function slam(s,cx,cy,size,col,at,fam='Huge'){if(t<at)return;const p=out(clamp((t-at)/.22));x.save();x.translate(cx,cy);const k=1.35-.35*p;x.scale(k,k);x.globalAlpha=clamp((t-at)/.08);T(s,0,0,size,col,fam,400,'center',1000);x.restore()}
function rise(s,cx,cy,size,col,at,fam='Frau',w=900){if(t<at)return;const p=out(clamp((t-at)/.3));x.save();x.translate(cx,cy+(1-p)*40);x.globalAlpha=p;T(s,0,0,size,col,fam,w,'center',1000);x.restore()}
function face(cx,cy,mood){if(mood==='happy'){x.lineWidth=5;x.strokeStyle=SLD;x.lineCap='round';[-20,20].forEach(d=>{x.beginPath();x.arc(cx+d,cy+2,8,Math.PI*1.1,Math.PI*1.9);x.stroke()});x.beginPath();x.arc(cx,cy+16,16,.15*Math.PI,.85*Math.PI);x.stroke();O(cx-32,cy+18,9,'rgba(230,110,90,.35)');O(cx+32,cy+18,9,'rgba(230,110,90,.35)')}
 else{[-18,18].forEach(d=>O(cx+d,cy+4,6,SLD));L([[cx-10,cy+26],[cx+10,cy+26]],SLD,5)}}
// salon interior
function salon(lit){x.fillStyle=SL;x.fillRect(0,0,1080,1920);for(let i=0;i<12;i++)R(i*90,0,4,1300,0,'rgba(255,255,255,.04)');
 R(0,1300,1080,620,0,'#3A4650');for(let i=0;i<8;i++)for(let j=0;j<5;j++)if((i+j)%2)R(i*135,1300+j*124,135,124,0,'rgba(0,0,0,.12)');
 // mirror
 shadow(()=>R(300,330,480,620,240,MUD),30,14,'rgba(0,0,0,.4)');R(320,350,440,580,220,'#8FA7B8');x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(380,450);x.lineTo(470,400);x.lineTo(400,820);x.lineTo(350,850);x.fill();
 if(lit){x.fillStyle=rg(540,300,700,'rgba(232,181,58,.28)','rgba(232,181,58,0)');x.fillRect(0,0,1080,1300)}
 // shelf with bottles
 R(830,560,200,16,4,MUD);[['#E0533D',60],['#F6F1E7',80],['#7A9CC6',70]].forEach(([c,h],i)=>R(850+i*60,560-h,40,h,10,c));
 R(60,640,190,16,4,MUD);for(let i=0;i<3;i++)O(100+i*55,610,24,['#F6F1E7','#E8B53A','#7A9CC6'][i])}
function chair(cx,cy){R(cx-170,cy-260,340,300,60,'#C9463A');R(cx-150,cy-240,300,260,50,'#DE5A4B');R(cx-200,cy+20,400,70,30,'#B23A2F');R(cx-30,cy+90,60,160,10,'#9AA3AB');R(cx-150,cy+240,300,40,20,'#7E8790')}
function client(cx,cy,mood){x.save();x.translate(cx,cy);
 x.fillStyle='#E9E4DA';x.beginPath();x.moveTo(-150,280);x.quadraticCurveTo(-130,110,0,100);x.quadraticCurveTo(130,110,150,280);x.closePath();x.fill();
 x.fillStyle=HIJ;x.beginPath();x.ellipse(0,0,96,112,0,0,6.283);x.fill();x.beginPath();x.moveTo(-96,10);x.quadraticCurveTo(-110,140,0,170);x.quadraticCurveTo(110,140,96,10);x.fill();
 x.fillStyle=SKIN;x.beginPath();x.ellipse(0,10,60,72,0,0,6.283);x.fill();face(0,8,mood);x.restore()}
function stylist(cx,cy,mood,s=1){x.save();x.translate(cx,cy);x.scale(s,s);
 R(-70,400,60,240,20,SLD);R(10,400,60,240,20,SLD);
 x.fillStyle='#ECE6DA';x.beginPath();x.moveTo(-150,260);x.quadraticCurveTo(-140,90,0,85);x.quadraticCurveTo(140,90,150,260);x.lineTo(140,430);x.lineTo(-140,430);x.closePath();x.fill();
 x.fillStyle=MU;x.beginPath();x.moveTo(-95,180);x.lineTo(95,180);x.lineTo(110,440);x.lineTo(-110,440);x.closePath();x.fill();R(-40,260,80,60,10,MUD);
 R(-26,60,52,40,10,SKIN2);x.fillStyle=SKIN2;x.beginPath();x.ellipse(0,0,64,78,0,0,6.283);x.fill();
 x.fillStyle='#2A1C16';x.beginPath();x.ellipse(0,-40,70,46,0,Math.PI,0);x.fill();O(0,-110,40,'#2A1C16');face(0,4,mood);x.restore()}
function scissors(cx,cy,a){rot(cx,cy,a,()=>{L([[0,0],[80,-14]],'#C9CED4',10);L([[0,0],[80,14]],'#C9CED4',10);O(-24,-14,16,null,MU,8);O(-24,14,16,null,MU,8)})}
// month strip at top
function months(filled,empties,at0){const n=12;for(let i=0;i<n;i++){const xx=78+i*78;const y=150;const k=i<filled?clamp((t-at0-i*.12)/.15):0;R(xx,y,64,84,12,'rgba(246,241,231,.12)',null);
  if(k>0){x.globalAlpha=k;R(xx,y,64,84,12,MU);O(xx+32,y+42,18,HIJ);O(xx+32,y+46,11,SKIN);x.globalAlpha=1}
  if(i>=filled&&i<filled+empties){x.setLineDash([8,8]);R(xx,y,64,84,12,null,RED,4);x.setLineDash([]);T('?',xx+32,y+44,40,RED,'Huge')}}
 T(['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'].join('     '),540,262,18,'rgba(246,241,231,.5)','Round',900)}
function sceneHappy(){const z=1.15+.04*clamp(t/M.then);x.save();x.translate(540,560);x.scale(z,z);x.translate(-540,-560);salon(true);chair(540,1150);client(540,860,'happy');stylist(250,880,'happy',1);scissors(410,820,-.4+Math.sin(t*14)*.15);x.restore();
 x.fillStyle='rgba(30,38,46,.55)';x.fillRect(0,0,1080,320);months(Math.min(12,1+Math.floor(t*6)),0,0);
 const v=Math.min(36,Math.floor(t*16));R(380,1340,320,90,45,MU);T(v+' visits',540,1386,44,SLD,'Round',900)}
function sceneEmpty(){x.save();x.translate(540,560);x.scale(1.15,1.15);x.translate(-540,-560);salon(false);chair(540,1150);x.fillStyle=rg(540,1000,420,'rgba(246,241,231,.18)','rgba(0,0,0,0)');x.fillRect(0,0,1080,1920);
 stylist(860,900,'neutral',.85);R(100,1260,230,40,8,'#5B4636');R(150,1150,120,110,14,SLD);R(160,1160,100,90,10,'#3A4650');T('0 calls',210,1206,24,OFF,'Round',900);x.restore();
 x.fillStyle='rgba(30,38,46,.55)';x.fillRect(0,0,1080,320);months(9,t>M.next?2:1,-5);
 if(t>M.called){x.fillStyle='rgba(30,38,46,.8)';x.fillRect(0,420,1080,330)}if(t>M.called)slam('NOBODY CALLED.',540,520,120,OFF,M.called);if(t>M.noticed)slam('NOBODY NOTICED.',540,660,120,MU,M.noticed);
}
function shopfront(cx,name,col,lit){R(cx-230,500,460,900,0,col);R(cx-230,500,460,140,0,'rgba(0,0,0,.25)');T(name,cx,570,54,OFF,'Frau',900,'center',420);R(cx-180,700,360,560,10,lit?'#FFE9B0':'#5E6B76');R(cx-60,980,120,280,8,lit?'#E8B53A':'#3E4A55');
 for(let i=0;i<5;i++){x.fillStyle=i%2?'#C9463A':OFF;x.beginPath();x.moveTo(cx-230+i*92,640);x.lineTo(cx-230+(i+1)*92,640);x.lineTo(cx-230+(i+1)*92-46,700);x.closePath();x.fill()}}
function walker(cx,cy){x.save();x.translate(cx,cy);const sw=Math.sin(t*10)*14;R(-40,260,34,170,16,SLD);x.save();x.translate(0,0);x.restore();R(-50+sw,270,32,170,16,SLD);R(10-sw,270,32,170,16,SLD);client(0,0,'neutral');R(90,200,70,90,14,RED);L([[100,200],[125,170],[150,200]],RED,6);x.restore()}
function sceneStreet(){x.fillStyle='#8FA7B8';x.fillRect(0,0,1080,1920);R(0,1400,1080,520,0,'#5E6B76');R(0,1400,1080,24,0,'#B7C2CA');
 shopfront(270,'Your salon',SL2,false);shopfront(810,'New salon',MUD,true);
 const k=clamp((t-M.bytime)/(M.regulars-M.bytime));walker(380+380*k,1010);
 if(t>M.bytime+1){const p=ease(M.bytime+1,.2);x.save();x.translate(810,760);x.scale(p,p);R(-120,-40,240,80,40,GRN);T('Booked',0,4,36,WH,'Round',900);x.restore()}
 rise('By the time you noticed...',540,240,70,SLD,M.bytime+.1)}
function boat(cx,cy,name,al,s=1){x.save();x.globalAlpha=al;x.translate(cx,cy);x.scale(s,s);x.rotate(Math.sin(t*2+cx)*.06);x.fillStyle=OFF;x.beginPath();x.moveTo(-120,0);x.lineTo(120,0);x.lineTo(80,50);x.lineTo(-80,50);x.closePath();x.fill();x.beginPath();x.moveTo(-10,0);x.lineTo(-10,-130);x.lineTo(70,0);x.closePath();x.fillStyle='#E4DCCB';x.fill();T(name,0,90,34,OFF,'Round',900);x.restore()}
function sceneDrift(){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,SLD);g.addColorStop(1,SL2);x.fillStyle=g;x.fillRect(0,0,1080,1920);
 for(let i=0;i<14;i++){const y=900+i*70;x.beginPath();for(let xx=0;xx<=1080;xx+=20)x.lineTo(xx,y+Math.sin(xx/80+t*2+i)*8);x.strokeStyle=`rgba(143,167,184,${.15+i*.02})`;x.lineWidth=4;x.stroke()}
 const k=clamp((t-M.regulars)/(M.what-M.regulars));
 [['Kak Ina',260,1000],['Mr. Lim',640,1160],['Priya',330,1380],['Aunty Rose',780,900]].forEach(([n,a,b],i)=>boat(a+k*(260+i*60),b-200-k*40,n,1-k*.8,1.6-.4*k));
 rise('Regulars rarely leave angry.',540,300,70,OFF,M.regulars);if(t>M.drift)slam('THEY DRIFT.',540,470,150,MU,M.drift)}
function wipe(){x.fillStyle=SLD;x.fillRect(0,0,1080,1920);const r=1400*io(clamp((t-M.what)/.5));O(540,960,r,MU);rise('What if your business',540,830,82,SLD,M.what+.2);rise('noticed for you?',540,940,100,WH,M.what+.4)}
function sceneCRM(){x.fillStyle=MU;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,900,900,'rgba(255,255,255,.35)','rgba(255,255,255,0)');x.fillRect(0,0,1080,1920);
 const up=ease(M.notseen-.1,.4);x.save();x.translate(0,(1-up)*800);
 shadow(()=>R(80,200,920,620,40,WH),40,20,'rgba(60,40,0,.3)');R(80,200,920,100,[40,40,0,0],SL);T('Customers',130,250,40,OFF,'Round',900,'left');T('Last visit',900,250,28,MU,'Round',900,'right');
 [['Mr. Lim','6 days',false],['Priya','12 days',false],['Kak Ina','45 days',true],['Aunty Rose','20 days',false]].forEach(([n,d,f],i)=>{const y=320+i*120;const hot=f&&t>M.flag;R(100,y,880,100,20,hot?'#FDE8E4':'#F4F1EA');O(160,y+50,32,i===2?HIJ:['#C98A4F','#7A9CC6','',MUD][i]);T(n,215,y+50,38,SLD,'Round',900,'left');T(d,940,y+50,34,hot?RED:'#666','Round',900,'right');
  if(hot){const p=ease(M.flag,.2);x.save();x.translate(700,y+50);x.scale(p,p);R(-90,-28,180,56,28,RED);T('Flagged',0,3,26,WH,'Round',900);x.restore()}});
 x.restore();
 if(t>M.friendly){const p=ease(M.friendly,.35);x.save();x.translate(0,(1-p)*600);shadow(()=>R(150,900,780,620,50,'#111'),40,20,'rgba(60,40,0,.4)');R(166,916,748,588,40,'#EFE7DD');R(166,916,748,100,[40,40,0,0],SL);T('Kak Ina',540,966,36,OFF,'Round',900);
  R(400,1040,490,250,24,'#DCF8C6');['Hi Kak Ina, we miss you!','Your usual Thursday 3pm','slot is open this week.','Shall we keep it for you?'].forEach((s,i)=>T(s,425,1085+i*52,30,SLD,'Round',700,'left'));
  R(560,1300,330,44,22,SL);T('Sent automatically',725,1323,22,MU,'Round',900);
  if(t>M.books){const q=ease(M.books,.25);x.globalAlpha=q;R(190,1370,330,90,24,WH);T('Yes please!',225,1415,34,SLD,'Round',900,'left');x.globalAlpha=1}
  x.restore()}
 if(t>M.books+.3){const q=ease(M.books+.3,.25);x.save();x.translate(780,1480);x.scale(q,q);R(-170,-50,340,100,50,GRN);T('Booked: Thu 3pm',0,4,32,WH,'Round',900);x.restore()}}
function sceneBack(){x.save();x.translate(540,560);x.scale(1.15,1.15);x.translate(-540,-560);salon(true);chair(540,1150);client(540,860,'happy');stylist(250,880,'happy',1);scissors(410,820,-.4+Math.sin(t*14)*.15);
 for(let i=0;i<6;i++){const a=t*1.5+i;const sx=540+Math.cos(a)*260,sy=760+Math.sin(a*1.3)*160;x.globalAlpha=.6+.4*Math.sin(t*6+i);rot(sx,sy,t+i,()=>{R(-6,-26,12,52,6,MU);R(-26,-6,52,12,6,MU)})}x.globalAlpha=1;x.restore();
 x.fillStyle='rgba(30,38,46,.55)';x.fillRect(0,0,1080,320);months(12,0,-5);if(t>M.back){x.fillStyle='rgba(30,38,46,.8)';x.fillRect(0,400,1080,200)}slam('BACK IN YOUR CHAIR.',540,500,104,MU,M.back)}
function sceneSend(){x.fillStyle=SL;x.fillRect(0,0,1080,1920);x.save();x.translate(540,560);x.scale(.75,.75);chair(0,200);client(0,-90,'happy');x.restore();
 rise('Send this to someone',540,1000,80,OFF,M.send);rise('with regulars',540,1110,80,OFF,M.send+.25);slam('WORTH KEEPING.',540,1260,130,MU,M.send+.5)}
function captions(){const c0=cap();if(!c0)return;x.font='900 46px Round';const ls=wrap(c0[2],860);const h=ls.length*62+42;R(80,1590-h/2,920,h,30,'rgba(30,38,46,.88)');ls.forEach((s,i)=>T(s,540,1590-h/2+52+i*62,46,OFF,'Round',900))}
function cover(){x.save();x.translate(540,560);x.scale(1.15,1.15);x.translate(-540,-560);salon(false);chair(540,1150);x.restore();x.fillStyle=rg(540,1000,420,'rgba(246,241,231,.18)','rgba(0,0,0,0)');x.fillRect(0,0,1080,1920);x.fillStyle='rgba(30,38,46,.7)';x.fillRect(0,0,1080,640);
 T('SHE STOPPED',540,200,150,OFF,'Huge');T('COMING.',540,370,170,MU,'Huge');T('And nobody noticed.',540,530,54,OFF,'Round',900);R(390,1700,300,74,37,OFF);T('HQ Empire',540,1739,36,SLD,'Round',900)}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;if(t<.35){cover();return}
 if(t<M.then-.05)sceneHappy();else if(t<M.bytime-.05)sceneEmpty();else if(t<M.regulars-.05)sceneStreet();else if(t<M.what-.05)sceneDrift();else if(t<M.notseen-.05)wipe();else if(t<M.back-.05)sceneCRM();else if(t<M.send-.05)sceneBack();else sceneSend();
 captions();fadeOut('#1a0729')};
