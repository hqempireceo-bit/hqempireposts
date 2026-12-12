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
const NV='#12355B',CO='#F28C6B',CR='#FFF6EC',INK='#0E2238',SK='#B98564',GR='#3DAA6B',FB='#4267B2';
const farid=(cx,cy,m,s)=>person(cx,cy,m,s,'#7FA6C9','#2A2A2A',false,INK,SK);
function sHook(){bg(NV,'#0B2442','rgba(242,140,107,.2)');farid(540,1050,'neutral',.9);O(540,780,90,null,CO,8);T('?',540,782,110,CO,'Huge');if(t>.35){slam('HE WANTED TO DONATE.',540,260,100,CR,.35);slam('COULD NOT FIND YOU.',540,400,100,CO,M.meet-1.6)}}
function sSearch(){bg(CR,'#F5E6D6');rise('Meet Encik Farid',540,170,84,NV,M.meet);phone(540,930,620,1080,INK,(a,b,w,h)=>{x.fillStyle='#fff';x.fillRect(a,b,w,h);R(a+30,b+40,w-60,80,40,'#F1F1F1');const s='Harapan Foundation';const n=Math.min(s.length,Math.floor((t-M.meet)*12));T(s.slice(0,n),a+70,b+82,32,INK,'Round',700,'left');
 if(t>M.searched+.8){R(a+30,b+170,w-60,300,20,'#F4F6FA');R(a+30,b+170,w-60,70,[20,20,0,0],FB);T('Harapan Foundation',a+60,b+205,30,'#fff','Round',900,'left');T('Last post: 2019',a+60,b+290,30,'#777','Round',900,'left');T('No website',a+60,b+350,30,'#C0392B','Round',900,'left');T('No way to donate',a+60,b+410,30,'#C0392B','Round',900,'left')}})}
function sGave(){bg(NV,'#0B2442');R(120,700,360,300,30,'#33506F');T('Old page',300,850,40,'#9DB0C5','Round',900);R(600,700,360,300,30,CR);T('Another',780,820,40,NV,'Round',900);T('charity',780,880,40,NV,'Round',900);const k=clamp((t-M.gave)/.9);const hx=300+480*k,hy=650-Math.sin(k*Math.PI)*200;x.fillStyle=CO;x.beginPath();x.moveTo(hx,hy+30);x.bezierCurveTo(hx-60,hy-10,hx-30,hy-60,hx,hy-25);x.bezierCurveTo(hx+30,hy-60,hx+60,hy-10,hx,hy+30);x.fill();rise('So he gave somewhere else.',540,300,64,CR,M.gave)}
function site(a,b,w,h,corp){x.fillStyle=CR;x.fillRect(a,b,w,h);R(a,b,w,100,0,NV);T(corp?'Lumen Group':'Harapan Foundation',a+w/2,b+50,34,'#fff','Round',900);sample(a+w/2,b+150,INK,CR);
 const items=corp?['Our services','Clients we help','Meet the team']:['Our mission','The work we do','How to help'];items.forEach((s,i)=>{const on=t>(corp?M.companies:M.clear)+.4+i*.7;R(a+30,b+210+i*120,w-60,100,20,on?'#fff':'#F2E8DC');if(on)T(s,a+60,b+260+i*120,34,NV,'Round',900,'left')});
 const bt=t>(corp?M.companies+2.5:M.clear+3);R(a+30,b+600,w-60,100,50,bt?CO:'#E9D6C6');T(corp?'Send an enquiry':'Donate now',a+w/2,b+650,36,'#fff','Round',900)}
function sClear(){bg(CR,'#F5E6D6');phone(540,880,620,1080,INK,(a,b,w,h)=>site(a,b,w,h,false));rise('A clear website',540,170,80,NV,M.clear)}
function sCorp(){bg(CR,'#F5E6D6');phone(540,880,620,1080,INK,(a,b,w,h)=>site(a,b,w,h,true));rise('Companies need the same',540,170,72,NV,M.companies)}
function sTrust(){bg(NV,'#0B2442','rgba(242,140,107,.25)');farid(540,520,'happy',.85);rise('Give them a site',540,1000,96,CR,M.trust);slam('THEY CAN TRUST.',540,1170,130,CO,M.trust+.4)}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;
 if(t<0){bg(CR,'#F5E6D6');farid(330,900,'stress',.95);phone(780,880,420,760,INK,(a,b,w,h)=>{x.fillStyle='#fff';x.fillRect(a,b,w,h);R(a+20,b+40,w-40,70,35,'#F1F1F1');T('Harapan Foundation',a+50,b+75,24,INK,'Round',700,'left');T('No way to donate',a+w/2,b+300,30,'#C0392B','Round',900)});return}
 if(t<M.meet-.05)sHook();else if(t<M.gave-.05)sSearch();else if(t<M.clear-.05)sGave();else if(t<M.companies-.05)sClear();else if(t<M.trust-.05)sCorp();else if(t<M.cta-.05)sTrust();else ctaScene(CO,'#E9785A',INK,'#fff');
 captions('rgba(14,34,56,.9)',CR);fadeOut('#1a0729')};
