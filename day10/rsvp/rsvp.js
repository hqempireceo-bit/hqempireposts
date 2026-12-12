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
const IV='#FFF8EE',BL='#F4C7C3',WN='#6B2D3C',GD='#C9A44C',INK='#3A1F27',SK='#C48A64',GR='#3DAA6B';
const aina=(cx,cy,m,s)=>person(cx,cy,m,s,BL,'#8E4B5E',true,INK,SK);
function counter(n,cx,cy,sz){T(n+' / 200',cx,cy,sz,WN,'Huge')}
function sHook(){bg(IV,'#F7E3DC');R(140,620,800,560,40,'#fff');T('RSVP so far',540,700,48,INK,'Round',900);counter(40,540,880,170);R(200,1040,680,40,20,'#F3E6E2');R(200,1040,136,40,20,WN);
 if(t>.35){slam('200 GUESTS.',540,250,150,WN,.35);slam('40 REPLIES.',540,420,130,GD,.9)}}
function chat(a,b,w,h,n){x.fillStyle='#EFE7DD';x.fillRect(a,b,w,h);R(a,b,w,100,0,'#128C7E');T('Guests',a+w/2,b+50,36,'#fff','Round',900);for(let i=0;i<n;i++){R(a+w-380,b+130+i*80,350,60,18,'#DCF8C6');T(['Coming on Saturday?','How many of you?','Any allergies?'][i%3],a+w-205,b+160+i*80,26,INK,'Round',900)}}
function sChase(){bg(IV,'#F7E3DC');aina(250,1000,'stress',.9);const n=Math.min(9,Math.floor((t-M.chase)*3)+1);phone(720,820,520,980,INK,(a,b,w,h)=>chat(a,b,w,h,n));rise('Meet Aina',540,180,92,WN,M.meet);rise('3 days to the wedding',540,300,54,GD,M.chase)}
function sQ(){bg(IV,'#F7E3DC');aina(540,560,'stress',.8);['Who is coming?','How many?','Any allergies?'].forEach((q,i)=>{if(t>M.who+i*.6){const p=ease(M.who+i*.6,.25);x.save();x.globalAlpha=p;R(170+i*40,900+i*150,620,120,50,'#fff');T(q,480+i*40,960+i*150,50,WN,'Round',900);x.restore()}})}
function sLink(){bg(WN,'#4A1E2A','rgba(244,199,195,.25)');const p=ease(M.sends,.4);x.save();x.translate(540,860);x.scale(.6+.4*p,.6+.4*p);shadow(()=>R(-380,-200,760,400,40,IV),40,20,'rgba(0,0,0,.4)');T('Sara & Amir',0,-110,60,WN,'Huge');T('Saturday, 3pm',0,-30,40,INK,'Round',900);R(-260,50,520,96,48,GD);T('RSVP here',0,98,44,'#fff','Round',900);sample(0,170,INK,IV);x.restore();rise('One link instead',540,260,84,IV,M.sends+.2)}
function sForm(){bg(IV,'#F7E3DC');phone(540,880,600,1100,INK,(a,b,w,h)=>{x.fillStyle=IV;x.fillRect(a,b,w,h);R(a,b,w,110,0,WN);T('RSVP',a+w/2,b+55,44,'#fff','Round',900);sample(a+w/2,b+160,INK,IV);
 [['Name','Nurul Huda'],['Guests','2'],['Meal','Vegetarian']].forEach(([l,v],i)=>{const on=t>M.guests+.5+i*.8;T(l,a+50,b+240+i*170,32,INK,'Round',900,'left');R(a+40,b+265+i*170,w-80,90,20,'#fff',on?GD:'#E5D6CF',4);if(on)T(v,a+70,b+310+i*170,38,WN,'Round',900,'left')});
 if(t>M.guests+3){R(a+40,b+800,w-80,100,50,GR);T('Sent',a+w/2,b+850,40,'#fff','Round',900)}});rise('Tap. Fill in. Done.',540,180,72,WN,M.guests)}
function sCount(){bg(IV,'#F7E3DC');const k=clamp((t-M.counts)/2.2);const n=Math.round(40+160*k);R(120,420,840,900,40,'#fff');T('Live RSVP',540,500,50,INK,'Round',900);sample(540,570,INK,IV);counter(n,540,740,150);R(200,880,680,44,22,'#F3E6E2');R(200,880,680*n/200,44,22,WN);
 [['Coming',Math.round(n*.86)],['Not coming',Math.round(n*.14)],['Vegetarian',Math.round(n*.18)]].forEach(([l,v],i)=>{T(l,220,1010+i*90,40,INK,'Round',900,'left');T(String(v),860,1010+i*90,44,WN,'Round',900,'right')})}
function sTotal(){bg(WN,'#4A1E2A','rgba(244,199,195,.25)');aina(540,520,'happy',.85);rise('Every answer',540,1000,96,IV,M.total);rise('in one place.',540,1110,96,IV,M.total+.2);slam('NO MORE CHASING.',540,1290,110,GD,M.total+.6)}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;
 if(t<0){bg(IV,'#F7E3DC');aina(330,880,'happy',.95);phone(780,880,420,760,INK,(a,b,w,h)=>{x.fillStyle=IV;x.fillRect(a,b,w,h);T('200 / 200',a+w/2,b+h/2-40,70,WN,'Huge');R(a+30,b+h/2+40,w-60,30,15,WN)});return}
 if(t<M.meet-.05)sHook();else if(t<M.who-.05)sChase();else if(t<M.sends-.05)sQ();else if(t<M.guests-.05)sLink();else if(t<M.counts-.05)sForm();else if(t<M.total-.05)sCount();else if(t<M.cta-.05)sTotal();else ctaScene(BL,'#EFB2AC',INK,WN);
 captions('rgba(58,31,39,.9)',IV);fadeOut('#1a0729')};
