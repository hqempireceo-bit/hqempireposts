const TEAL='#0B2A2E',TD='#071B1E',AMB='#FFB547',CRM='#FFF1DC',ROSE='#D98A9A',SKIN='#C68B67',SKIN2='#B57A57',WH='#ffffff',GRN='#34C759';
const rg=(cx,cy,r,a,b)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function room(warm){x.fillStyle=TD;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,520,900,warm?'rgba(255,181,71,.38)':'rgba(70,140,150,.25)','rgba(0,0,0,0)');x.fillRect(0,0,1080,1920);
 R(80,180,300,380,14,'#10363b');for(let i=0;i<14;i++)O(110+(i*53)%250,220+(i*71)%300,3,'rgba(255,220,150,.6)');L([[230,180],[230,560]],'#0b262a',10);L([[80,370],[380,370]],'#0b262a',10);
 R(720,300,200,150,10,'#123c41');R(735,315,170,120,6,'#1d5056');O(820,375,28,'rgba(255,181,71,.25)')}
function lamp(cx,on){L([[cx,0],[cx,330]],'#2b2b2b',4);x.fillStyle='#d9a441';x.beginPath();x.moveTo(cx-120,420);x.lineTo(cx-60,330);x.lineTo(cx+60,330);x.lineTo(cx+120,420);x.closePath();x.fill();
 if(on){x.fillStyle=rg(cx,430,700,'rgba(255,200,110,.45)','rgba(255,200,110,0)');x.fillRect(0,300,1080,1300)}}
function table(y){x.fillStyle='#5a3a24';x.beginPath();x.ellipse(540,y,520,150,0,0,6.283);x.fill();x.fillStyle='#6e4a30';x.beginPath();x.ellipse(540,y-12,500,135,0,0,6.283);x.fill();R(60,y,960,150,0,'#3b2617');R(0,y+150,1080,900,0,'#0d1f22')}
function plate(cx,cy,food){x.fillStyle='#f4efe6';x.beginPath();x.ellipse(cx,cy,70,26,0,0,6.283);x.fill();if(food){x.fillStyle='#fffaf0';x.beginPath();x.ellipse(cx-12,cy-6,34,14,0,0,6.283);x.fill();x.fillStyle='#b5562e';x.beginPath();x.ellipse(cx+24,cy-4,22,10,0,0,6.283);x.fill();O(cx+6,cy+6,7,'#4f9a3c')}}
function face(cx,cy,mood,s){const k=s||1;
 if(mood==='happy'){x.lineWidth=5*k;x.strokeStyle='#2a1a14';x.lineCap='round';[-22,22].forEach(d=>{x.beginPath();x.arc(cx+d*k,cy+2*k,9*k,Math.PI*1.1,Math.PI*1.9);x.stroke()});x.beginPath();x.arc(cx,cy+18*k,18*k,.15*Math.PI,.85*Math.PI);x.stroke();O(cx-34*k,cy+18*k,9*k,'rgba(230,110,110,.35)');O(cx+34*k,cy+18*k,9*k,'rgba(230,110,110,.35)')}
 else if(mood==='tired'){[-22,22].forEach(d=>{O(cx+d*k,cy+6*k,7*k,'#2a1a14');R(cx+d*k-12*k,cy-6*k,24*k,10*k,3*k,SKIN)});L([[cx-34*k,cy-14*k],[cx-12*k,cy-8*k]],'#2a1a14',4*k);L([[cx+34*k,cy-14*k],[cx+12*k,cy-8*k]],'#2a1a14',4*k);x.lineWidth=4*k;x.strokeStyle='#2a1a14';x.beginPath();x.arc(cx,cy+34*k,12*k,1.15*Math.PI,1.85*Math.PI);x.stroke();O(cx-26*k,cy+18*k,10*k,'rgba(60,60,90,.18)');O(cx+26*k,cy+18*k,10*k,'rgba(60,60,90,.18)')}
 else{[-20,20].forEach(d=>O(cx+d*k,cy+4*k,6*k,'#2a1a14'));x.lineWidth=4*k;x.strokeStyle='#2a1a14';x.beginPath();x.arc(cx,cy+18*k,12*k,.2*Math.PI,.8*Math.PI);x.stroke()}}
function woman(cx,cy,s,mood,phone,glow){x.save();x.translate(cx,cy);x.scale(s,s);
 x.fillStyle=ROSE;x.beginPath();x.moveTo(-150,260);x.quadraticCurveTo(-130,90,0,80);x.quadraticCurveTo(130,90,150,260);x.lineTo(150,420);x.lineTo(-150,420);x.closePath();x.fill();
 x.fillStyle='#f1e6d2';x.beginPath();x.moveTo(-80,200);x.lineTo(80,200);x.lineTo(95,420);x.lineTo(-95,420);x.closePath();x.fill();
 x.fillStyle='#c97c8d';x.beginPath();x.ellipse(0,-20,98,112,0,0,6.283);x.fill();x.beginPath();x.moveTo(-98,0);x.quadraticCurveTo(-110,150,-40,170);x.lineTo(40,170);x.quadraticCurveTo(110,150,98,0);x.fill();
 x.fillStyle=SKIN;x.beginPath();x.ellipse(0,0,64,78,0,0,6.283);x.fill();face(0,0,mood);
 if(phone){x.fillStyle=ROSE;x.beginPath();x.moveTo(-120,240);x.quadraticCurveTo(-90,170,-10,175);x.lineTo(-10,215);x.quadraticCurveTo(-70,215,-80,260);x.fill();O(-6,190,22,SKIN);R(-40,120,70,120,12,'#111');R(-34,126,58,108,8,glow?'#8fd3ff':'#222')}
 x.restore();if(glow){x.fillStyle=rg(cx,cy+60*s,340*s,'rgba(140,210,255,.28)','rgba(140,210,255,0)');x.fillRect(cx-400*s,cy-300*s,800*s,700*s)}}
function man(cx,cy,s,mood){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#3f6b4f';x.beginPath();x.moveTo(-160,260);x.quadraticCurveTo(-140,90,0,85);x.quadraticCurveTo(140,90,160,260);x.lineTo(160,420);x.lineTo(-160,420);x.fill();R(-26,60,52,40,10,SKIN2);
 x.fillStyle=SKIN2;x.beginPath();x.ellipse(0,0,66,80,0,0,6.283);x.fill();x.fillStyle='#1d1410';x.beginPath();x.ellipse(0,-50,70,42,0,Math.PI,0);x.fill();R(-62,-56,124,26,12,'#1d1410');R(-40,40,80,30,15,'rgba(29,20,16,.25)');face(0,0,mood);x.restore()}
function kid(cx,cy,s,girl,mood){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle=girl?'#e8b04f':'#4d7fc4';x.beginPath();x.moveTo(-110,220);x.quadraticCurveTo(-95,80,0,75);x.quadraticCurveTo(95,80,110,220);x.lineTo(110,360);x.lineTo(-110,360);x.fill();
 x.fillStyle=SKIN;x.beginPath();x.ellipse(0,0,60,66,0,0,6.283);x.fill();x.fillStyle='#1d1410';x.beginPath();x.ellipse(0,-34,64,40,0,Math.PI,0);x.fill();if(girl){O(-66,-10,22,'#1d1410');O(66,-10,22,'#1d1410')}face(0,4,mood,.9);x.restore()}
function chair(cx,cy,s,glow){x.save();x.translate(cx,cy);x.scale(s,s);if(glow){x.fillStyle=rg(0,-40,380,'rgba(255,181,71,.28)','rgba(255,181,71,0)');x.fillRect(-400,-400,800,800)}
 R(-150,-300,300,40,12,'#7a5236');R(-150,-300,26,300,8,'#6a462d');R(124,-300,26,300,8,'#6a462d');for(let i=0;i<3;i++)R(-100+i*80,-260,24,240,6,'#6a462d');R(-170,0,340,40,12,'#7a5236');R(-160,40,22,240,6,'#5a3a24');R(138,40,22,240,6,'#5a3a24');x.restore()}
function dome(cx,cy){plate(cx,cy,true);x.fillStyle='rgba(220,240,255,.22)';x.beginPath();x.ellipse(cx,cy-6,78,62,0,Math.PI,0);x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=4;x.beginPath();x.ellipse(cx,cy-6,78,62,0,Math.PI,0);x.stroke();O(cx,cy-70,8,'rgba(255,255,255,.7)')}
function sceneEmpty(z){x.save();x.translate(540,1100);x.scale(z,z);x.translate(-540,-1100);room(true);lamp(540,true);
 man(540,760,.95,'neutral');kid(270,860,.8,false,'neutral');kid(810,860,.8,true,'neutral');table(1120);plate(320,1080,true);plate(540,1060,true);plate(760,1080,true);dome(540,1190);chair(540,1560,1.05,true);x.restore();
 x.fillStyle=rg(540,1000,1100,'rgba(0,0,0,0)','rgba(0,0,0,.55)');x.fillRect(0,0,1080,1920)}
function kitchen(){room(false);R(0,1180,1080,740,0,'#24343a');R(0,1150,1080,40,0,'#3b4d53');
 const tt9=clamp((t-M.because)/(M.what-M.because));const mins=9*60+160*tt9;const hr=Math.floor(mins/60)%12,mn=mins%60;
 O(860,420,95,CRM);O(860,420,95,null,'#2a2a2a',8);L([[860,420],[860+Math.sin((hr+mn/60)/12*6.283)*50,420-Math.cos((hr+mn/60)/12*6.283)*50]],'#2a2a2a',9);L([[860,420],[860+Math.sin(mn/60*6.283)*72,420-Math.cos(mn/60*6.283)*72]],'#2a2a2a',5);O(860,420,8,'#2a2a2a');
 T(String(hr===0?12:hr)+':'+String(Math.floor(mn)).padStart(2,'0')+' PM',860,560,44,AMB,'Round',900);
 for(let i=0;i<3;i++){R(700,980-i*70,240,64,8,'#f4efe6');L([[700,1012-i*70],[940,1012-i*70]],'#e3dccf',3)}
 R(110,1110,360,60,10,'#8a8f96');for(let i=0;i<5;i++)R(130+i*68,1080,56,40,8,['#57a957','#f2c94c','#ffffff','#57a957','#e98a9a'][i]);
 woman(540,900,1.15,'tired',true,true)}
function bubble(s,cx,cy,at,k){if(t<at)return;const p=out(clamp((t-at)/.25));x.save();x.translate(cx,cy+(1-p)*60);x.scale(.8+.2*p,.8+.2*p);x.globalAlpha=clamp((t-at)/.1);x.font='800 40px Round';const w=x.measureText(s).width+70;shadow(()=>R(-w/2,-46,w,92,46,WH),20,8,'rgba(0,0,0,.35)');T(s,0,4,40,'#1c2b2d','Round',900);x.restore()}
function sceneLate(){kitchen();bubble('Are you open tomorrow?',360,300,M.q1);bubble('Do you deliver?',700,190,M.q2);bubble('Where are you?',300,170,M.q3);
 if(t>M.every){const n=Math.min(47,3+Math.floor((t-M.every)*28));const reps=['Are you open tomorrow?','Do you deliver?','Where are you?'];const PS=[[260,660],[820,720],[250,800],[830,860],[260,940],[820,1000],[250,1080],[830,1140]];for(let i=0;i<Math.min(8,Math.floor((t-M.every)*6));i++){x.save();const [px,py]=PS[i];x.translate(px,py);x.scale(.72,.72);x.translate(-px,-py);bubble(reps[i%3],px,py,M.every+i/6);x.restore()}
  R(610,1260,230,84,42,'#FF3B30');T(n+' unread',725,1304,38,WH,'Round',900)}
 const hd=t<M.again+.2?'':t<M.every?'9 PM. Still replying.':'Every night. Same messages.';if(hd){x.globalAlpha=pr(M.because,.3);T(hd,540,90,60,CRM,'Round',900);x.globalAlpha=1}}
function phoneUI(){x.fillStyle=rg(540,900,1200,'#14474d',TD);x.fillRect(0,0,1080,1920);
 x.globalAlpha=pr(M.what,.3);T('What if your business',540,150,70,CRM,'Round',900);T('answered for you?',540,240,70,AMB,'Round',900);x.globalAlpha=1;
 const up=out(clamp((t-M.what-.2)/.5));x.save();x.translate(0,(1-up)*900);shadow(()=>R(230,330,620,1220,80,'#0c0c0f'),50,30,'rgba(0,0,0,.5)');R(252,352,576,1176,60,'#ece5dd');R(252,352,576,130,[60,60,0,0],'#0e5e56');O(320,418,32,AMB);T('K',320,422,32,TD,'Frau',900);T("Kak Aina's Kuih",370,405,34,WH,'Round',900,'left');T('Business account',370,445,24,'#bde3dc','Round',700,'left');
 const msg=(s,me,y,at,col)=>{if(t<at)return;const p=out(clamp((t-at)/.25));x.save();x.globalAlpha=p;x.font='700 30px Round';const ls=wrap(s,380);const w=Math.max(...ls.map(q=>x.measureText(q).width))+50,h=ls.length*40+34;const bx=me?828-24-w:276;R(bx,y,w,h,22,col||(me?'#d9fdd3':WH));ls.forEach((q,i)=>T(q,bx+25,y+40+i*40,30,'#1c2b2d','Round',700,'left'));x.restore()};
 msg('Are you open tomorrow?',false,520,M.what+.6);msg('Yes, 9am to 6pm! See our menu and order here:',true,620,M.auto+.15);
 if(t>M.auto+.15&&t<M.auto+1.6){x.globalAlpha=1-clamp((t-M.auto-1.1)/.5);R(560,580,250,44,22,AMB);T('Auto reply',685,604,24,TD,'Round',900);x.globalAlpha=1}
 if(t>M.menu){const p=out(clamp((t-M.menu)/.3));x.save();x.globalAlpha=p;x.translate((1-p)*80,0);R(420,780,384,300,24,WH);T('MENU',612,825,28,'#0e5e56','Round',900);[['Kuih lapis','#e98a9a'],['Seri muka','#57a957'],['Onde onde','#7fc36b']].forEach(([s,c],i)=>{O(470,885+i*62,20,c);T(s,505,888+i*62,30,'#1c2b2d','Round',700,'left');R(700,866+i*62,80,40,20,'#0e5e56');T('Add',740,887+i*62,22,WH,'Round',900)});x.restore()}
 if(t>M.orders){msg('Order confirmed. Pick up Saturday, 10am.',true,1110,M.orders+.1,'#d9fdd3');const p=pr(M.orders+.3,.3);x.globalAlpha=p;O(540,1330,58,GRN);L([[512,1332],[534,1354],[572,1306]],WH,12);T('Confirmed automatically',540,1430,32,'#1c2b2d','Round',900);x.globalAlpha=1}
 x.restore()}
function sceneHappy(){room(true);lamp(540,true);man(760,760,.95,'happy');kid(260,880,.78,false,'happy');kid(950,900,.72,true,'happy');table(1150);woman(470,770,1.0,'happy',false,false);table(1150);
 plate(300,1110,true);plate(500,1090,true);plate(720,1110,true);R(590,1150,110,52,10,'#111');x.fillStyle='rgba(7,27,30,.7)';x.fillRect(0,0,1080,320);
 slamText('Same customers.',540,140,84,CRM,M.same);slamText('And you, back at the table.',540,250,64,AMB,M.table)}
function slamText(s,cx,cy,size,col,at){if(t<at)return;const p=out(clamp((t-at)/.25));x.save();x.translate(cx,cy+(1-p)*30);x.globalAlpha=p;T(s,0,0,size,col,'Round',900,'center',1000);x.restore()}
function sceneSend(){x.fillStyle=AMB;x.fillRect(0,0,1080,1920);x.save();x.translate(540,330);x.scale(.55,.55);chair(0,300,1,false);x.restore();
 slamText('Send this to someone',540,940,80,TD,M.send);slamText('who always works',540,1050,80,TD,M.send+.25);slamText('too late.',540,1180,130,'#7a1f1f',M.send+.5)}
function captions(){const c0=cap();if(!c0)return;x.font='900 46px Round';const ls=wrap(c0[2],860);const h=ls.length*62+42;R(80,1690-h/2,920,h,30,'rgba(7,27,30,.82)');ls.forEach((s,i)=>T(s,540,1690-h/2+52+i*62,46,CRM,'Round',900))}
function cover(){sceneEmpty(1.06);x.fillStyle='rgba(7,27,30,.55)';x.fillRect(0,0,1080,620);T('THEY ATE',540,250,150,CRM,'Huge',400);T('WITHOUT YOU.',540,420,150,AMB,'Huge',400,'center',1000);R(390,1760,300,74,37,CRM);T('HQ Empire',540,1799,36,TD,'Round',900)}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;if(t<.35){cover();return}
 if(t<M.because-.05){sceneEmpty(1+.06*clamp(t/M.because));slamText('Your family ate dinner',540,210,70,CRM,.4);slamText('without you.',540,300,70,CRM,.8);if(t>M.again){x.save();x.translate(540,470);const k=1.6-.6*out(clamp((t-M.again)/.2));x.scale(k,k);T('AGAIN.',0,0,170,AMB,'Huge',400);x.restore()}}
 else if(t<M.what-.05)sceneLate();else if(t<M.same-.05)phoneUI();else if(t<M.send-.05)sceneHappy();else sceneSend();
 captions();fadeOut('#1a0729')};
