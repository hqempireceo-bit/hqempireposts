const LV='#B9A6D8',LVD='#7E68A8',SD='#E9D3B4',SW='#FBF8F3',INK='#2F2A3A',WG='#25D366',WGD='#128C7E',SKIN='#B98564',TUD='#5E7FA8',NIGHT='#2B2540',BUB='#DCF8C6';
const ease=(a,d)=>out(clamp((t-a)/d));
const rg=(cx,cy,r,a,b)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function slam(s,cx,cy,size,col,at){if(t<at)return;const p=out(clamp((t-at)/.22));x.save();x.translate(cx,cy);const k=1.35-.35*p;x.scale(k,k);x.globalAlpha=clamp((t-at)/.08);T(s,0,0,size,col,'Huge',400,'center',980);x.restore()}
function rise(s,cx,cy,size,col,at,w=900){if(t<at)return;const p=out(clamp((t-at)/.3));x.save();x.translate(cx,cy+(1-p)*40);x.globalAlpha=p;T(s,0,0,size,col,'Round',w,'center',980);x.restore()}
function sample(cx,cy){R(cx-80,cy-22,160,44,22,INK);T('SAMPLE',cx,cy+1,22,SW,'Round',900)}
function night(){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,NIGHT);g.addColorStop(1,'#4A3F6B');x.fillStyle=g;x.fillRect(0,0,1080,1920);for(let i=0;i<30;i++){x.globalAlpha=.25+.25*Math.sin(t*2+i);O((i*197)%1080,(i*331)%700,3,'#F3E9C9')}x.globalAlpha=1;x.fillStyle=rg(300,900,600,'rgba(255,214,150,.25)','rgba(0,0,0,0)');x.fillRect(0,0,1080,1920)}
function face(cx,cy,mood){x.lineWidth=5;x.strokeStyle=INK;x.lineCap='round';if(mood==='happy'){[-20,20].forEach(d=>{x.beginPath();x.arc(cx+d,cy+2,8,Math.PI*1.1,Math.PI*1.9);x.stroke()});x.beginPath();x.arc(cx,cy+16,16,.15*Math.PI,.85*Math.PI);x.stroke()}
 else if(mood==='unsure'){[-18,18].forEach(d=>O(cx+d,cy+4,7,INK));x.beginPath();x.moveTo(cx-14,cy+30);x.quadraticCurveTo(cx-4,cy+22,cx+4,cy+30);x.quadraticCurveTo(cx+10,cy+36,cx+16,cy+28);x.stroke();L([[cx-30,cy-18],[cx-8,cy-12]],INK,4);L([[cx+30,cy-18],[cx+8,cy-12]],INK,4)}
 else{[-20,20].forEach(d=>L([[cx+d-9,cy+4],[cx+d+9,cy+4]],INK,5));x.beginPath();x.arc(cx,cy+30,12,1.15*Math.PI,1.85*Math.PI);x.stroke()}}
function siti(cx,cy,mood,s=1){x.save();x.translate(cx,cy);x.scale(s,s);
 x.fillStyle=LV;x.beginPath();x.moveTo(-170,330);x.quadraticCurveTo(-150,120,0,110);x.quadraticCurveTo(150,120,170,330);x.closePath();x.fill();
 x.fillStyle=TUD;x.beginPath();x.ellipse(0,0,100,116,0,0,6.283);x.fill();x.beginPath();x.moveTo(-100,10);x.quadraticCurveTo(-118,150,0,180);x.quadraticCurveTo(118,150,100,10);x.fill();
 x.fillStyle=SKIN;x.beginPath();x.ellipse(0,12,62,74,0,0,6.283);x.fill();face(0,10,mood);x.restore()}
function phone(cx,cy,w,h,fn){shadow(()=>R(cx-w/2,cy-h/2,w,h,50,INK),40,18,'rgba(0,0,0,.45)');x.save();x.beginPath();x.roundRect(cx-w/2+18,cy-h/2+18,w-36,h-36,34);x.clip();fn(cx-w/2+18,cy-h/2+18,w-36,h-36);x.restore()}
function chatTop(a,b,w,name){R(a,b,w,110,0,WGD);O(a+70,b+55,32,'#9CC9BE');T(name,a+120,b+55,36,'#fff','Round',900,'left')}
function sceneHook(){night();phone(540,820,600,940,(a,b,w,h)=>{x.fillStyle='#EFE7DD';x.fillRect(a,b,w,h);chatTop(a,b,w,'Spa');R(a+w-200,b+h-360,160,80,22,BUB);T('hi',a+w-120,b+h-320,40,INK,'Round',900);T('✓',a+w-60,b+h-298,22,'#8a8a8a','Round',900);
 if(Math.floor(t*2)%2)R(a+40,b+h-100,4,50,2,INK);R(a+20,b+h-120,w-40,90,45,'#fff')});
 if(t>.35){slam('HI.',540,230,190,'#fff',.35);slam('THEN NOTHING.',540,1420,120,LV,M.nothing)}}
function sceneSiti(){night();R(0,1180,1080,740,0,'#3C3358');R(60,1100,960,180,60,'#6E5E95');siti(540,820,'tired');
 if(t>M.back){x.globalAlpha=.6+.4*Math.sin(t*8);for(let i=0;i<3;i++)L([[700+i*30,1020-i*20],[740+i*30,990-i*20]],'#FF8A8A',8);x.globalAlpha=1}
 rise('Meet Siti',540,240,96,LV,M.meet);rise('10:18 PM',540,360,60,'#F3E9C9',M.meet+.3);if(t>M.back+1)rise('Massage on Saturday',540,480,56,'#fff',M.back+1)}
function sceneEmpty(){night();phone(540,760,600,1040,(a,b,w,h)=>{x.fillStyle='#EFE7DD';x.fillRect(a,b,w,h);chatTop(a,b,w,'Spa 1');
 if(t>M.types){const s='hi'.slice(0,Math.min(2,Math.floor((t-M.types)*6)+1));R(a+20,b+h-120,w-40,90,45,'#fff');T(s,a+70,b+h-75,40,INK,'Round',700,'left');if(Math.floor(t*2)%2)R(a+70+x.measureText(s).width+8,b+h-100,4,50,2,INK)}
 else{R(a+20,b+h-120,w-40,90,45,'#fff');if(Math.floor(t*2)%2)R(a+70,b+h-100,4,50,2,INK)}});
 siti(170,1360,'unsure',.5);if(t>M.which){['Which treatment?','What do I ask?'].forEach((q,i)=>{if(t>M.which+i*.5){const p=ease(M.which+i*.5,.25);x.save();x.globalAlpha=p;R(360+i*80,1320+i*120,460,96,40,'#fff');T(q,590+i*80,1368+i*120,40,LVD,'Round',900);x.restore()}})}
 rise('An empty chat',540,170,72,'#fff',M.empty)}
function sceneClose(){night();const k=clamp((t-M.closes)/.5);x.save();x.translate(540,880);x.scale(1-k*.5,1-k*.5);x.globalAlpha=1-k*.8;phone(0,0,640,1180,(a,b,w,h)=>{x.fillStyle='#EFE7DD';x.fillRect(a,b,w,h);chatTop(a,b,w,'Spa 1')});x.restore();x.globalAlpha=1;
 if(t>M.sees){x.fillStyle='rgba(43,37,64,.85)';x.fillRect(0,600,1080,560);rise('The spa sees:',540,720,64,'#fff',M.sees);R(400,800,280,130,40,BUB);T('hi',540,866,70,INK,'Round',900);rise('and no way to help.',540,1040,60,LV,M.sees+.6)}
 else rise('Chat closed',540,200,80,'#fff',M.closes)}
function site(a,b,w,h){x.fillStyle=SW;x.fillRect(a,b,w,h);R(a,b,w,110,0,LVD);T('Spa 2',a+w/2,b+55,40,'#fff','Round',900);sample(a+w/2,b+160);
 ['Back massage','Facial','Body scrub'].forEach((s,i)=>{R(a+30,b+220+i*110,w-60,90,20,i?'#F1ECF7':LV);T(s,a+60,b+265+i*110,36,INK,'Round',900,'left')});
 R(a+30,b+580,w-60,110,55,WG);T('Book on WhatsApp',a+w/2,b+635,38,'#fff','Round',900)}
function sceneNext(){x.fillStyle=SD;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,800,800,'rgba(255,255,255,.4)','rgba(255,255,255,0)');x.fillRect(0,0,1080,1920);
 const chat=t>M.msg-.4;phone(540,900,640,1180,(a,b,w,h)=>{if(!chat){site(a,b,w,h);if(t>M.next+1.2){const k=(t*3)%1;O(a+w/2+120,b+635,30+k*30,`rgba(47,42,58,${.3*(1-k)})`)}}
  else{x.fillStyle='#EFE7DD';x.fillRect(a,b,w,h);chatTop(a,b,w,'Spa 2');
   const sent=t>M.send;R(a+(sent?w-560:20),b+(sent?h-560:h-260),540,sent?150:220,24,sent?BUB:'#fff');
   ['Hi! I would like to book:','Back massage, Saturday, 3pm'].forEach((s,i)=>T(s,a+(sent?w-540:50),b+(sent?h-520:h-210)+i*56,32,INK,'Round',i?900:700,'left'));
   if(!sent){R(a+w-150,b+h-140,110,110,55,WG);L([[a+w-120,b+h-85],[a+w-80,b+h-85],[a+w-95,b+h-100]],'#fff',8)}
   if(t>M.knows+.6){const p=ease(M.knows+.6,.3);x.save();x.globalAlpha=p;R(a+20,b+h-370,560,150,24,'#fff');T('Confirmed: Saturday, 3pm.',a+50,b+h-325,32,INK,'Round',900,'left');T('See you then!',a+50,b+h-270,32,WGD,'Round',900,'left');x.restore()}}});
 rise(chat?'Already written for her':'The next spa',540,170,70,INK,chat?M.msg-.4:M.next)}
function sceneEasy(){x.fillStyle=LVD;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,900,900,'rgba(255,255,255,.25)','rgba(255,255,255,0)');x.fillRect(0,0,1080,1920);siti(540,520,'happy',.9);
 rise('Make the',540,1000,100,SW,M.easy);slam('FIRST MESSAGE EASY.',540,1150,120,'#F3E9C9',M.easy+.3)}
function sceneCTA(){x.fillStyle=LV;x.fillRect(0,0,1080,1920);x.fillStyle=rg(540,800,800,'rgba(255,255,255,.35)','rgba(255,255,255,0)');x.fillRect(0,0,1080,1920);
 rise('Comment',540,600,100,INK,M.cta);slam('CONSULT',540,780,200,'#fff',M.cta+.25);rise('for a free 30 minute',540,980,64,INK,M.cta+.5);rise('consultation',540,1070,64,INK,M.cta+.6)}
function captions(){const c0=cap();if(!c0)return;x.font='900 46px Round';const ls=wrap(c0[2],860);const h=ls.length*62+42;R(80,1640-h/2,920,h,30,'rgba(47,42,58,.9)');ls.forEach((s,i)=>T(s,540,1640-h/2+52+i*62,46,SW,'Round',900))}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;
 if(t<0){night();siti(380,900,'unsure');phone(760,900,400,720,(a,b,w,h)=>{x.fillStyle='#EFE7DD';x.fillRect(a,b,w,h);chatTop(a,b,w,'Spa');R(a+w-150,b+h-260,120,70,20,BUB);T('hi',a+w-90,b+h-225,36,INK,'Round',900)});return}
 if(t<M.meet-.05)sceneHook();else if(t<M.taps-.05)sceneSiti();else if(t<M.closes-.05)sceneEmpty();else if(t<M.next-.05)sceneClose();else if(t<M.easy-.05)sceneNext();else if(t<M.cta-.05)sceneEasy();else sceneCTA();
 captions();fadeOut('#1a0729')};
