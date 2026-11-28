const MAR='#4A0E1C',PEA='#FFB38A',CRM='#FFF4EA',INK='#2A0A12',ROSE='#E0566B',MINT='#3BB273',WH='#ffffff';
const BAD=['Passion. Quality. Excellence.','Turning dreams into reality.','DM for more info'],GOOD=["Men's haircuts and beard trims",'Section 7, Shah Alam','Book in one tap below'];
function bg(c){x.fillStyle=c||MAR;x.fillRect(0,0,1080,1920);for(let i=0;i<9;i++)O(540,960,300+i*170,null,'rgba(255,179,138,.05)',3)}
function phone(cx,top,s,fn){x.save();x.translate(cx,top);x.scale(s,s);shadow(()=>R(-330,0,660,1180,80,INK),50,26,'rgba(0,0,0,.45)');R(-306,24,612,1132,60,CRM);R(-70,44,140,30,15,INK);x.save();x.beginPath();x.rect(-306,24,612,1132);x.clip();fn();x.restore();x.restore()}
function profile(name,lines,typed,link,linkOn){O(-180,230,82,PEA);T(name[0],-180,236,70,MAR,'Frau',900);
 [['42','posts'],['1.2k','followers'],['310','following']].forEach(([a,b],i)=>{T(a,10+i*120,215,40,INK,'Round',900);T(b,10+i*120,262,24,'#8a6a70','Round',700)});
 T(name,-250,370,42,INK,'Round',900,'left');
 lines.forEach((s,i)=>{const n=typed?Math.floor(clamp(typed[i])*s.length):s.length;T(s.slice(0,n),-250,430+i*54,34,'#4a3036','Round',700,'left',520)});
 if(link){const k=linkOn?1:0;R(-250,600,500,84,42,k?MAR:'#e9dcd3');T(link,0,644,34,k?CRM:'#9a8a86','Round',900)}
 R(-250,720,240,70,20,'#efe4dc');T('Follow',-130,757,30,INK,'Round',900);R(10,720,240,70,20,'#efe4dc');T('Message',130,757,30,INK,'Round',900);
 for(let r=0;r<2;r++)for(let c=0;c<3;c++)R(-306+c*205,830+r*205,200,200,0,['#f2c4b0','#e8a990','#f6d9c9'][(r+c)%3])}
function ring(cx,cy,r,p,n){O(cx,cy,r,null,'rgba(255,244,234,.15)',22);x.save();x.strokeStyle=PEA;x.lineWidth=22;x.lineCap='round';x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*p);x.stroke();x.restore();T(n,cx,cy+8,150,CRM,'Huge',400)}
function captions(){const c0=cap();if(!c0)return;x.font='900 48px Round';const ls=wrap(c0[2],860);const h=ls.length*64+44;R(80,1680-h/2,920,h,30,CRM);ls.forEach((s,i)=>T(s,540,1680-h/2+54+i*64,48,MAR,'Round',900))}
function slamT(s,cx,cy,size,col,at,fam='Huge'){if(t<at)return;const p=out(clamp((t-at)/.22));x.save();x.translate(cx,cy);const k=1.5-.5*p;x.scale(k,k);x.globalAlpha=clamp((t-at)/.07);T(s,0,0,size,col,fam,fam==='Huge'?400:900,'center',1000);x.restore()}
function cover(){bg();T('YOUR BIO',540,330,190,CRM,'Huge',400);T('HAS 3 SECONDS.',540,520,150,PEA,'Huge',400,'center',1000);
 phone(540,660,.78,()=>profile('Example Studio',BAD,null,null));ring(860,760,110,.66,'3');R(370,1640,340,84,42,CRM);T('HQ Empire',540,1684,40,MAR,'Round',900)}
function intro(){bg();const up=out(clamp((t-.35)/.5));const z=t>M.tap?1+.05*out(clamp((t-M.tap)/.3)):1;
 phone(540,330+(1-up)*900,.9*z,()=>profile('Example Studio',BAD,null,null));
 if(t>M.tap-.4&&t<M.tap+.4){const q=io(clamp((t-M.tap+.4)/.4));O(900-260*q,1500-900*q,40,'rgba(255,179,138,.85)');if(t>M.tap){const r=pr(M.tap,.4);O(640,600,30+120*r,null,`rgba(255,179,138,${1-r})`,6)}}
 if(t>M.imagine){slamT('3 SECONDS.',540,200,170,PEA,M.imagine)}}
function count(){bg(t>M.one?'#5c1020':MAR);const p=1-clamp((t-M.three)/(M.gone-M.three));const n=t<M.two?'3':t<M.one?'2':'1';const sh=t>M.one?Math.sin(t*80)*8:0;
 x.save();x.translate(sh,0);phone(540,330,.9,()=>{profile('Example Studio',BAD,null,null);if(t>M.three&&t<M.two){const y=380+((t-M.three)/(M.two-M.three))*220;R(-306,y,612,8,4,'rgba(224,86,107,.6)')}});x.restore();
 ring(870,250,110,p,n);
 if(t>M.two){[['What do you do?',220,1000,-.06],['Where are you?',760,1120,.05],['How do I book?',300,1290,.04]].forEach(([s,a,b,r],i)=>{const at=M.two+.25+i*.25;if(t<at)return;pop(at,a,b,()=>{x.rotate(r);R(-200,-50,400,100,50,ROSE);T(s,0,4,38,WH,'Round',900)})})}}
function gone(){bg();const q=io(clamp((t-M.gone)/.35));x.save();x.globalAlpha=1-q;x.translate(0,-q*900);x.rotate(-q*.3);phone(540,330,.9,()=>profile('Example Studio',BAD,null,null));x.restore();slamT('GONE.',540,860,330,PEA,M.gone+.1)}
function fix(){bg();slamT('NOW FIX IT.',540,190,150,PEA,M.fix);
 const ty=[M.l1,M.l2,M.l3].map(a=>(t-a-.1)/.6);phone(540,330,.9,()=>profile('Example Barber',GOOD,ty,t>M.link?'Book on WhatsApp':null,t>M.link+.4));
 [['1. What you do',M.l1,717],['2. Where you are',M.l2,766],['3. How to book',M.l3,814],['4. One clear link',M.link+.3,910]].forEach(([s,at,y])=>{if(t<at)return;const p=out(clamp((t-at)/.3));x.save();x.globalAlpha=p;x.translate((1-p)*60,0);R(852,y-22,206,44,22,PEA);T(s,955,y+2,22,MAR,'Round',900);x.restore()});
 if(t>M.link){const p=out(clamp((t-M.link)/.3));
  if(t>M.link+.25&&t<M.link+.9){const r=pr(M.link+.4,.4);O(540,910,30+110*r,null,`rgba(255,179,138,${1-r})`,6)}}}
function check(){bg();slamT('CHECK YOURS',540,190,150,CRM,M.check);slamT('RIGHT NOW.',540,340,150,PEA,M.check+.25);
 phone(290,470,.62,()=>profile('Example Studio',BAD,null,null));phone(790,470,.62,()=>profile('Example Barber',GOOD,null,'Book on WhatsApp',true));
 const a=pr(M.check+.4,.3);x.globalAlpha=a;O(290,1260,62,ROSE);L([[262,1232],[318,1288]],WH,12);L([[318,1232],[262,1288]],WH,12);O(790,1260,62,MINT);L([[760,1262],[783,1285],[822,1238]],WH,12);
 T('Before',290,1370,44,CRM,'Round',900);T('After',790,1370,44,CRM,'Round',900);x.globalAlpha=1}
function send(){x.fillStyle=PEA;x.fillRect(0,0,1080,1920);slamT('SEND THIS TO',540,620,140,MAR,M.send);slamT('A FRIEND WHOSE',540,790,140,MAR,M.send+.25);slamT('BIO NEEDS HELP.',540,960,140,INK,M.send+.5)}
window.render=time=>{t=time;x.setTransform(2,0,0,2,0,0);x.globalAlpha=1;if(t<.35){cover();return}
 if(t<M.three-.05)intro();else if(t<M.gone)count();else if(t<M.fix-.05)gone();else if(t<M.check-.05)fix();else if(t<M.send-.05)check();else send();
 captions();fadeOut('#1a0729')};
