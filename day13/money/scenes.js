
// ================= "Busy month. Empty account." (no voiceover, music driven, 120 BPM)
const LIME='#C8FF3D',RED='#FF4D3D',CREAM='#F4F1E8',GREEN='#2FD47A',SLATE='#2A2E24',ORANGE='#FF9F1C';
const fmt=v=>Math.round(v).toLocaleString('en-US');
function chip(p,text,top,{bg=LIME,c=INK,fs=46}={}){return el('div','pill',p,text,{left:0,right:0,margin:'0 auto',width:'max-content',top:top+'px',padding:'14px 36px',background:bg,color:c,fontSize:fs+'px',opacity:0});}
function HD(p,text,top,fs,color,extra){return txt(p,text,Object.assign({top:top+'px',fontSize:fs+'px',color},extra||{}),'abs k ctr');}
function popIn(e,t,{from=0,dur=.45,ease='back.out(2.2)'}={}){tl.fromTo(e,{scale:from,opacity:0},{scale:1,opacity:1,duration:dur,ease,immediateRender:false},t);}

// ---------- background motion
tl.to('#blob1',{x:420,y:300,duration:7,repeat:7,yoyo:true,ease:'sine.inOut'},0);
tl.to('#blob2',{x:-520,y:-420,duration:9,repeat:5,yoyo:true,ease:'sine.inOut'},0);
tl.to('#blob3',{x:-380,y:520,duration:8,repeat:6,yoyo:true,ease:'sine.inOut'},0);
tl.to('#rays',{rotation:170,duration:DUR,ease:'none'},0);
tl.to('#grid',{backgroundPositionY:'1500px',duration:DUR,ease:'none'},0);

// =========== S1 hook: cash register, sales racing up 0–3.05
const s1=scene(0,3.05,'radial-gradient(110% 70% at 50% 62%,#252C1A 0%,#0C0D0A 70%)');s1.style.visibility='visible';
tl.set('#rays',{opacity:.55},0);tl.to('#rays',{opacity:0,duration:.3},2.85);
const regw=el('div','abs',s1,null,{left:'220px',top:'700px',width:'640px',height:'720px'});
let keys='';for(let r=0;r<3;r++)for(let c=0;c<4;c++)keys+=`<rect x="${300+c*64}" y="${222+r*62}" width="48" height="44" rx="10"/>`;
el('div','abs',regw,`<svg width="640" height="520" viewBox="0 0 640 520">
 <rect x="150" y="10" width="340" height="160" rx="24" fill="#1A1E14" stroke="${LIME}" stroke-width="7"/>
 <rect x="290" y="170" width="60" height="30" fill="#1A1E14"/>
 <rect x="60" y="195" width="520" height="250" rx="36" fill="${LIME}"/>
 <rect x="96" y="226" width="170" height="182" rx="18" fill="#0C0D0A"/>
 <text x="181" y="330" text-anchor="middle" font-family="Brico" font-weight="700" font-size="46" fill="${LIME}">SALE</text>
 <g fill="#0C0D0A">${keys}</g>
 <rect x="36" y="440" width="568" height="46" rx="14" fill="#9BC72A"/></svg>`,{left:0,top:0});
const disp=el('div','abs',regw,`<div style="font:700 26px Inst;letter-spacing:.2em;color:#9BC72A">SALES</div><div class="num" style="font:700 82px Outfit;color:${LIME};line-height:1">0</div>`,{left:'150px',top:'26px',width:'340px',textAlign:'center'});
const drawer=el('div','abs',regw,`<svg width="500" height="120" viewBox="0 0 500 120"><rect width="500" height="120" rx="16" fill="${CREAM}"/><g fill="#BDB9A8"><rect x="24" y="18" width="100" height="84" rx="10"/><rect x="142" y="18" width="100" height="84" rx="10"/><rect x="260" y="18" width="100" height="84" rx="10"/><rect x="378" y="18" width="100" height="84" rx="10"/></g><rect x="200" y="96" width="100" height="14" rx="7" fill="#0C0D0A"/></svg>`,{left:'70px',top:'470px',zIndex:-1});
tl.fromTo(regw,{scale:.55,rotation:-9,y:120},{scale:1,rotation:0,y:0,duration:.55,ease:'back.out(1.8)',immediateRender:true},0);
tl.fromTo(drawer,{y:0},{y:120,duration:.35,ease:'expo.out',immediateRender:false},.3);sfx('cash',.3,1);shake(.3,22,.3);
counter(disp.querySelector('.num'),.32,0,48210,1.7,fmt);
for(let i=0;i<12;i++)sfx('coin',.35+i*.13,.55);
// banknotes flying out of the drawer
for(let i=0;i<26;i++){const n=el('div','abs',s1,`<div style="width:120px;height:58px;border-radius:8px;background:${i%3?LIME:'#9BC72A'};border:3px solid #0C0D0A;font:700 26px Outfit;color:#0C0D0A;display:flex;align-items:center;justify-content:center">RM</div>`,{left:'480px',top:'1240px',opacity:0});
  const t0=.32+i*.075,a=-Math.PI/2+(rnd()-.5)*2.4,r=500+rnd()*500;
  tl.fromTo(n,{x:0,y:0,rotation:0,opacity:1,scale:.6},{x:Math.cos(a)*r,y:Math.sin(a)*r,rotation:(rnd()-.5)*720,scale:1,duration:1.2,ease:'expo.out',immediateRender:false},t0);
  tl.to(n,{opacity:0,duration:.3},t0+.95);}
const h1a=HD(s1,'BUSY',150,240,CREAM),h1b=HD(s1,'MONTH.',370,240,LIME,{textShadow:'12px 12px 0 #3A4A12'});
slam(h1a,1.0,{from:3,g:.8});shake(1.0,20);slam(h1b,1.5,{from:3.4,rot:-6,g:1});rgb(h1b,1.5,.45,22,'12px 12px 0 #3A4A12');shake(1.5,30);strobe(1.5,LIME,.25,.35);
burst(1.55,540,520,{n:40,colors:[LIME,CREAM,'#9BC72A'],dist:700,shape:'bar'});
tl.to(regw,{scale:1.04,duration:.25,yoyo:true,repeat:3,ease:'sine.inOut'},2.0);
glitch(2.86,.2);

// =========== S2 smash cut: bank balance drains, phone cracks 3.05–6.6
const s2=scene(3.05,6.6,'#0C0D0A');
const t2a=HD(s2,'SAME MONTH.',150,120,CREAM);slam(t2a,3.1,{from:.3,g:.6});
const ph=phone(s2,null,{x:330,y:430});
tl.fromTo(ph.p,{y:900,rotation:14},{y:0,rotation:0,duration:.5,ease:'expo.out',immediateRender:true},3.05);sfx('whoosh',3.05);
ph.s.style.background=CREAM;
el('div','abs',ph.s,'My Bank',{left:'34px',top:'74px',font:'700 34px Brico',color:INK});
const bcard=el('div','abs',ph.s,`<div style="font:700 24px Inst;opacity:.7">Account balance</div><div class="bal" style="font:700 60px Outfit;line-height:1.1;margin-top:10px;white-space:nowrap">RM 48,210</div>`,{left:'24px',right:'24px',top:'140px',height:'200px',borderRadius:'30px',background:LIME,color:INK,padding:'30px 28px'});
const bal=bcard.querySelector('.bal');
const ob={v:48210};tl.fromTo(ob,{v:48210},{v:312,duration:1.25,ease:'power3.in',immediateRender:false,onUpdate:()=>{bal.textContent='RM '+fmt(ob.v)}},3.6);sfx('fall',3.6,1);
const outs=[['Supplier','8,420'],['Rent','6,500'],['Salaries','14,800'],['Delivery app','5,130'],['Utilities','1,940'],['Packaging','2,260'],['Ads','3,100'],['Loan','5,750']];
const list=el('div','abs',ph.s,null,{left:'24px',right:'24px',top:'370px',height:'470px',overflow:'hidden'});
outs.forEach((o,i)=>{const r=el('div','abs',list,`<span>${o[0]}</span><b style="color:${RED}">- RM ${o[1]}</b>`,{left:0,right:0,top:(i*76)+'px',height:'64px',borderRadius:'16px',background:'#fff',display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0 20px',font:'700 24px Inst',color:INK,opacity:0});
  tl.fromTo(r,{x:300,opacity:0},{x:0,opacity:1,duration:.25,ease:'expo.out',immediateRender:false},3.62+i*.14);sfx('pop',3.62+i*.14,.35);});
tl.to(list.children,{y:-230,duration:.9,ease:'power2.in'},4.3);
tl.set(bal,{color:RED},4.85);tl.set(bcard,{background:'#FFE1DC'},4.85);
const crack=el('div','abs',ph.s,`<svg width="390" height="850" viewBox="0 0 390 850" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M250 300L200 360L230 420L150 520L190 600L120 760"/><path d="M250 300L320 250L370 270"/><path d="M250 300L290 380L380 410"/><path d="M200 360L90 330L20 380"/><path d="M150 520L60 540"/><path d="M230 420L330 520L360 640"/><circle cx="250" cy="300" r="18" stroke-width="5"/></svg>`,{left:0,top:0,opacity:0,zIndex:6,filter:'drop-shadow(0 0 3px rgba(0,0,0,.6))'});
tl.set(crack,{opacity:1},4.86);flash(4.86,.9,.25);shake(4.86,44,.5);sfx('boom',4.86,1);sfx('glitch',4.86,.8);
hide(t2a,4.8,.1);
const h2a=HD(s2,'EMPTY',120,250,RED),h2b=HD(s2,'ACCOUNT.',1345,200,CREAM);
slam(h2a,4.9,{from:3.6,rot:6,g:.9});rgb(h2a,4.9,.5,26);slam(h2b,5.35,{from:.3,g:.8});rgb(h2b,5.35,.4,18);
tl.to(ph.p,{rotation:-3,duration:.12,yoyo:true,repeat:5},4.9);
glitch(6.38,.22);

// =========== S3 "So where did it go?" 6.6–9.6
const s3=scene(6.6,9.6,'#0C0D0A');
const q=txt(s3,'?',{left:'0',right:'0',top:'260px',fontSize:'1300px',color:LIME,opacity:0,textAlign:'center'},'abs k');
tl.fromTo(q,{opacity:0,scale:.4,rotation:-30},{opacity:.13,scale:1,rotation:0,duration:.6,ease:'expo.out',immediateRender:false},7.7);tl.to(q,{rotation:14,duration:1.6,ease:'sine.inOut'},8.3);
for(let i=0;i<30;i++){const c=el('div','abs',s3,`<div style="width:86px;height:86px;border-radius:50%;background:${LIME};border:8px solid #9BC72A;font:700 30px Outfit;color:#0C0D0A;display:flex;align-items:center;justify-content:center">RM</div>`,{left:(30+rnd()*960)+'px',top:'-140px',opacity:.85});
  const t0=6.6+rnd()*2.6;tl.fromTo(c,{y:0,rotationY:0},{y:2150,rotationY:720,duration:1.4+rnd()*.6,ease:'power1.in',immediateRender:false},t0);tl.set(c,{y:0},6.6);}
const w1=HD(s3,'SO WHERE',520,170,CREAM),w2=HD(s3,'DID IT',720,240,CREAM),w3=HD(s3,'GO?',960,400,LIME,{textShadow:'14px 14px 0 #3A4A12'});
slam(w1,6.7,{from:2.6,g:.7});slam(w2,7.2,{from:2.8,g:.8});shake(7.2,18);slam(w3,7.7,{from:4,rot:-8,g:1});rgb(w3,7.7,.5,28,'14px 14px 0 #3A4A12');shake(7.7,34);strobe(7.7,LIME,.3,.4);burst(7.75,540,1160,{n:50,colors:[LIME,CREAM],dist:900});
tl.to([w1,w2,w3],{scale:1.04,duration:.25,yoyo:true,repeat:3,ease:'sine.inOut',stagger:.05},8.4);
zoomThrough(9.2,540,1150);

// =========== S4 leaking bucket 9.6–13.1
const s4=scene(9.6,13.1,CREAM);
const h4a=HD(s4,'YOUR BUSINESS',150,120,INK),h4b=HD(s4,'IS LEAKING.',290,170,RED);
slam(h4a,9.7,{from:.3,g:.6});slam(h4b,10.2,{from:3.2,rot:5,g:1});shake(10.2,24);rgb(h4b,10.2,.4,18);
const bk=el('div','abs',s4,`<svg width="600" height="720" viewBox="0 0 600 720">
 <defs><clipPath id="bclip"><path d="M70 90L530 90L470 660L130 660Z"/></clipPath></defs>
 <path d="M70 90L530 90L470 660L130 660Z" fill="#0C0D0A"/>
 <g clip-path="url(#bclip)"><rect id="fillr" x="0" y="330" width="600" height="400" fill="${LIME}"/></g>
 <ellipse cx="300" cy="90" rx="236" ry="34" fill="none" stroke="#0C0D0A" stroke-width="14"/>
 <path d="M90 90Q300 -110 510 90" fill="none" stroke="#0C0D0A" stroke-width="10"/>
 <circle cx="150" cy="380" r="20" fill="${CREAM}" stroke="#0C0D0A" stroke-width="6"/>
 <circle cx="455" cy="470" r="20" fill="${CREAM}" stroke="#0C0D0A" stroke-width="6"/>
 <circle cx="210" cy="590" r="20" fill="${CREAM}" stroke="#0C0D0A" stroke-width="6"/></svg>`,{left:'240px',top:'640px'});
tl.fromTo(bk,{y:700,rotation:-6},{y:0,rotation:0,duration:.55,ease:'back.out(1.6)',immediateRender:true},9.6);sfx('whoosh',9.6);
tl.fromTo(bk.querySelector('#fillr'),{attr:{y:620}},{attr:{y:330},duration:1.2,ease:'power2.out',immediateRender:false},9.8);
for(let i=0;i<22;i++){const c=el('div','abs',s4,null,{left:(420+rnd()*240)+'px',top:'-80px',width:'54px',height:'54px',borderRadius:'50%',background:LIME,border:'6px solid #0C0D0A',opacity:0});
  const t0=9.75+i*.14;tl.fromTo(c,{y:0,opacity:1},{y:780,duration:.5,ease:'power2.in',immediateRender:false},t0);tl.set(c,{opacity:0},t0+.5);if(i%3==0)sfx('coin',t0+.5,.4);}
const holes=[[240+150,640+380,-1],[240+455,640+470,1],[240+210,640+590,-1]];
holes.forEach(([hx,hy,dir],k)=>{const st=10.5+k*.5;
  for(let j=0;j<16;j++){const d=el('div','abs',s4,null,{left:(hx-20)+'px',top:(hy-20)+'px',width:'40px',height:'40px',borderRadius:'50%',background:k==1?RED:LIME,border:'5px solid #0C0D0A',opacity:0});
    const t0=st+j*.13;tl.set(d,{opacity:1,x:0,y:0},t0);tl.to(d,{x:dir*(240+rnd()*120),duration:.8,ease:'power1.out'},t0);tl.to(d,{y:300+rnd()*200,duration:.8,ease:'power2.in'},t0);tl.set(d,{opacity:0},t0+.8);}
  const lab=el('div','pill',s4,'LEAK '+(k+1),{left:(dir<0?hx-330:hx+70)+'px',top:(hy-50)+'px',padding:'12px 28px',background:RED,color:'#fff',fontSize:'42px',opacity:0});
  popIn(lab,st);sfx('pop',st,.8);ring(s4,st,hx,hy,{c:RED,size:80,to:4,bw:8});});
tl.to(bk,{rotation:2,duration:.15,yoyo:true,repeat:7,ease:'sine.inOut'},11.6);
slats(12.85);

// =========== S5 leak 1: little discounts 13.1–17.0
const s5=scene(13.1,17.0,'#0C0D0A');
const c5=chip(s5,'LEAK 1',140,{bg:RED,c:'#fff'});popIn(c5,13.15);sfx('pop',13.15);
const h5a=HD(s5,'LITTLE',240,150,CREAM),h5b=HD(s5,'DISCOUNTS.',390,170,LIME,{textShadow:'10px 10px 0 #3A4A12'});
slam(h5a,13.35,{from:.3,g:.6});slam(h5b,13.8,{from:3.2,rot:-5,g:1});rgb(h5b,13.8,.4,20,'10px 10px 0 #3A4A12');shake(13.8,22);
const stamps=['-10%','FREE<br>DELIVERY','-15%','BUY 1<br>FREE 1','-20%'];const rx=[40,225,410,595,760],rr=[-11,-4,3,8,13];
stamps.forEach((s,i)=>{const r=el('div','abs',s5,`<div style="font:700 26px Inst;color:#0C0D0A;text-align:center;margin-bottom:16px">RECEIPT</div>
  ${[1,2,3,4,5].map(k=>`<div style="height:14px;border-radius:7px;background:#D6D3C5;margin:14px 0;width:${60+((k*37+i*13)%40)}%"></div>`).join('')}
  <div style="display:flex;justify-content:space-between;font:700 26px Outfit;color:#0C0D0A;margin-top:26px"><span>TOTAL</span><span>RM ${[86,142,64,210,98][i]}</span></div>`,
  {left:rx[i]+'px',top:'640px',width:'280px',height:'420px',background:'#fff',padding:'30px 26px',boxShadow:'0 30px 60px -20px rgba(0,0,0,.6)',clipPath:'polygon(0 0,100% 0,100% 96%,90% 100%,80% 96%,70% 100%,60% 96%,50% 100%,40% 96%,30% 100%,20% 96%,10% 100%,0 96%)',opacity:0});
  const t0=14.0+i*.22;tl.fromTo(r,{y:1300,rotation:rr[i]*3,opacity:1},{y:0,rotation:rr[i],opacity:1,duration:.45,ease:'expo.out',immediateRender:false},t0);sfx('whoosh',t0,.4);
  const st=el('div','abs',s5,s,{left:(rx[i]+30)+'px',top:'800px',width:'220px',padding:'14px 6px',border:`7px solid ${RED}`,borderRadius:'16px',color:RED,font:'700 44px Brico',lineHeight:'1',textAlign:'center',textTransform:'uppercase',opacity:0,background:'rgba(255,255,255,.85)'});
  tl.fromTo(st,{scale:2.6,opacity:0,rotation:rr[i]-20},{scale:1,opacity:1,rotation:rr[i]-14,duration:.22,ease:'power4.in',immediateRender:false},t0+.32);sfx('stamp',t0+.54,.9);});
const tally=el('div','abs',s5,`<div style="font:700 40px Inst;color:${CREAM};opacity:.8;letter-spacing:.06em">GIVEN AWAY THIS MONTH</div><div class="n" style="font:700 150px Outfit;color:${RED};line-height:1">RM 0</div>`,{left:0,right:0,top:'1170px',textAlign:'center',opacity:0});
tl.fromTo(tally,{y:60,opacity:0},{y:0,opacity:1,duration:.35,ease:'expo.out',immediateRender:false},15.25);
counter(tally.querySelector('.n'),15.35,0,3940,1.2,v=>'RM '+fmt(v));for(let i=0;i<8;i++)sfx('coin',15.4+i*.14,.45);
tl.to(tally.querySelector('.n'),{scale:1.12,duration:.18,yoyo:true,repeat:1},16.55);sfx('boom',16.55,.5);
slashWipe(16.75,RED);

// =========== S6 leak 2: stock that expired 17.0–20.9
const s6=scene(17.0,20.9,CREAM);
const c6=chip(s6,'LEAK 2',140,{bg:RED,c:'#fff'});popIn(c6,17.1);sfx('pop',17.1);
const h6a=HD(s6,'STOCK THAT',240,150,INK),h6b=HD(s6,'EXPIRED.',390,200,RED);
slam(h6a,17.3,{from:.3,g:.6});slam(h6b,17.7,{from:3.2,rot:5,g:1});shake(17.7,22);rgb(h6b,17.7,.4,18);
[860,1110].forEach(y=>{const pl=el('div','abs',s6,null,{left:'80px',top:y+'px',width:'920px',height:'24px',borderRadius:'12px',background:INK,transformOrigin:'0 50%'});tl.fromTo(pl,{scaleX:0},{scaleX:1,duration:.4,ease:'expo.out',immediateRender:true},17.0);});
const cols=[LIME,ORANGE,'#2EC4B6','#FF6B9A','#FFD23F'];const items=[];
for(let s=0;s<2;s++)for(let i=0;i<5;i++){const h=130+((i*53+s*29)%70),w=130+((i*31+s*17)%30),y=(s?1110:860)-h;
  const it=el('div','abs',s6,`<div style="position:absolute;left:18%;right:18%;top:-16px;height:22px;border-radius:6px;background:#0C0D0A"></div><div style="position:absolute;left:12px;right:12px;top:38%;height:34%;border-radius:10px;background:rgba(255,255,255,.75)"></div>`,{left:(110+i*178)+'px',top:y+'px',width:w+'px',height:h+'px',borderRadius:'20px 20px 14px 14px',background:cols[(i+s*2)%5],border:'5px solid #0C0D0A',opacity:0});items.push(it);}
tl.fromTo(items,{y:-200,opacity:0},{y:0,opacity:1,duration:.4,stagger:.05,ease:'back.out(2)',immediateRender:false},17.9);sfx('tiles',17.9);
tl.to(items,{filter:'grayscale(1) brightness(.85)',duration:.25,stagger:.06},18.6);
items.forEach((it,i)=>{const tg=el('div','abs',it,'EXP',{left:'50%',top:'30%',marginLeft:'-46px',width:'92px',padding:'6px 0',background:RED,color:'#fff',font:'700 30px Brico',textAlign:'center',borderRadius:'8px',transform:'rotate(-12deg)',opacity:0});popIn(tg,18.7+i*.06,{from:2});if(i%2==0)sfx('pop',18.7+i*.06,.4);});
const bin=el('div','abs',s6,`<svg width="320" height="300" viewBox="0 0 320 300"><path d="M30 60L290 60L260 290L60 290Z" fill="#0C0D0A"/><rect x="10" y="30" width="300" height="34" rx="12" fill="#2A2E24"/><path d="M110 110V250M160 110V250M210 110V250" stroke="${CREAM}" stroke-width="10" stroke-linecap="round" opacity=".35"/></svg>`,{left:'380px',top:'1250px',opacity:0});
tl.fromTo(bin,{y:300,opacity:0},{y:0,opacity:1,duration:.4,ease:'back.out(2)',immediateRender:false},19.2);
items.forEach((it,i)=>{const t0=19.6+i*.05;tl.to(it,{x:540-(110+(i%5)*178)-70,y:(i<5?560:330)+rnd()*40,rotation:(rnd()-.5)*300,scale:.55,duration:.55,ease:'power2.in'},t0);tl.to(it,{opacity:0,duration:.1},t0+.5);});
sfx('thud',20.15,1);tl.to(bin,{scaleY:.9,duration:.08,yoyo:true,repeat:3},20.15);burst(20.2,540,1300,{n:20,colors:['#999',INK],dist:300,s:false});
const h6c=HD(s6,'BOUGHT. NEVER SOLD.',1580,70,INK);slam(h6c,20.25,{from:.4,g:.5});
circleWipe(20.72,INK);

// =========== S7 leak 3: best seller loses money 20.9–26.4
const s7=scene(20.9,26.4,'#0C0D0A');
const c7=chip(s7,'LEAK 3',130,{bg:RED,c:'#fff'});popIn(c7,21.0);sfx('pop',21.0);
const h7=HD(s7,'YOUR BEST SELLER',225,110,CREAM);slam(h7,21.2,{from:.3,g:.7});
const card7=el('div','abs',s7,`<svg width="240" height="250" viewBox="0 0 240 250" style="display:block;margin:10px auto 0">
  <g class="steam" fill="none" stroke="#9C9886" stroke-width="8" stroke-linecap="round"><path d="M85 40q-14 -18 0 -36"/><path d="M120 40q-14 -18 0 -36"/><path d="M155 40q-14 -18 0 -36"/></g>
  <rect x="50" y="56" width="140" height="22" rx="8" fill="#0C0D0A"/><path d="M58 78L182 78L168 236L72 236Z" fill="${LIME}" stroke="#0C0D0A" stroke-width="6"/><rect x="66" y="130" width="108" height="50" fill="#0C0D0A"/><text x="120" y="166" text-anchor="middle" font-family="Brico" font-weight="700" font-size="30" fill="${LIME}">HQ</text></svg>
  <div style="font:700 44px Brico;text-align:center;letter-spacing:-.02em;margin-top:14px">Signature Latte</div>
  <div style="font:700 26px Inst;text-align:center;opacity:.6;margin-top:22px">SOLD THIS MONTH</div>
  <div class="sold" style="font:700 86px Outfit;text-align:center;line-height:1">0</div>`,
  {left:'60px',top:'430px',width:'460px',height:'650px',borderRadius:'40px',background:CREAM,color:INK,boxShadow:'0 40px 80px -30px rgba(0,0,0,.7)',opacity:0});
tl.fromTo(card7,{x:-640,rotation:-12,opacity:1},{x:0,rotation:0,opacity:1,duration:.55,ease:'back.out(1.6)',immediateRender:false},21.5);sfx('whoosh',21.5);
counter(card7.querySelector('.sold'),21.8,0,1240,.8,fmt);
tl.to(card7.querySelectorAll('.steam path'),{y:-10,opacity:.3,duration:.5,yoyo:true,repeat:7,stagger:.12,ease:'sine.inOut'},21.6);
const badge=el('div','pill',s7,'★ BEST SELLER',{left:'120px',top:'395px',padding:'12px 26px',background:LIME,color:INK,fontSize:'36px',opacity:0,zIndex:3});
slam(badge,22.05,{from:2.4,rot:-8,g:.6});burst(22.1,340,420,{n:24,colors:[LIME,CREAM],dist:300});
// stacked bar: what it takes to make one
const BASE=1200,PX=50,colx=590;
const line=el('div','abs',s7,null,{left:(colx-20)+'px',width:'270px',top:(BASE-12*PX)+'px',height:'0',borderTop:`6px dashed ${LIME}`,transformOrigin:'0 50%'});
const lineLab=el('div','abs',s7,'SELLS AT 12.00',{left:colx+'px',top:(BASE-12*PX-118)+'px',font:'700 36px Brico',color:LIME,opacity:0,whiteSpace:'nowrap'});
tl.fromTo(line,{scaleX:0},{scaleX:1,duration:.4,ease:'expo.out',immediateRender:true},22.6);tl.fromTo(lineLab,{opacity:0,x:-30},{opacity:1,x:0,duration:.3,immediateRender:false},22.65);sfx('whoosh',22.6,.5);
const segs=[['Ingredients','4.10',4.1,'#E3E0D3'],['Packaging','1.20',1.2,'#BDB9A8'],['Delivery app','3.60',3.6,ORANGE],['Staff time','3.90',3.9,'#9C9886']];let acc=0;
segs.forEach((s,i)=>{const h=s[2]*PX,top=BASE-(acc+s[2])*PX;acc+=s[2];const t0=22.9+i*.4;
  const sg=el('div','abs',s7,null,{left:colx+'px',top:top+'px',width:'200px',height:(h-4)+'px',borderRadius:'10px',background:s[3],transformOrigin:'50% 100%'});
  tl.fromTo(sg,{scaleY:0},{scaleY:1,duration:.3,ease:'back.out(1.6)',immediateRender:true},t0);sfx('pop',t0,.7);
  const lb=el('div','abs',s7,`<div style="font:700 24px Inst;opacity:.75">${s[0]}</div><div style="font:700 38px Outfit">${s[1]}</div>`,{left:(colx+215)+'px',top:(top+h/2-38)+'px',color:CREAM,opacity:0,whiteSpace:'nowrap',lineHeight:'1.1'});
  tl.fromTo(lb,{x:-20,opacity:0},{x:0,opacity:1,duration:.25,immediateRender:false},t0+.08);});
const over=el('div','abs',s7,null,{left:colx+'px',top:(BASE-12.8*PX)+'px',width:'200px',height:(0.8*PX)+'px',borderRadius:'10px',background:RED,opacity:0});
tl.set(line,{borderTopColor:RED},24.3);tl.set(lineLab,{color:RED},24.3);tl.fromTo(over,{opacity:0},{opacity:1,duration:.08,repeat:5,yoyo:true,immediateRender:false},24.3);tl.set(over,{opacity:1},24.8);
sfx('glitch',24.3,.7);shake(24.3,18);
const h7b=HD(s7,'-0.80 EACH',1250,150,RED,{textShadow:'10px 10px 0 #4A1410'});slam(h7b,24.5,{from:3.4,rot:-6,g:1});rgb(h7b,24.5,.45,22,'10px 10px 0 #4A1410');shake(24.5,30);strobe(24.5,RED,.25,.35);
const h7c=HD(s7,'IT LOSES MONEY.',1430,110,CREAM);slam(h7c,25.2,{from:.3,g:.7});
glitch(26.2,.22);

// =========== S8 BUSY ≠ PROFITABLE 26.4–29.5
const s8=scene(26.4,29.5,LIME);
const b8=HD(s8,'BUSY',360,330,INK);slam(b8,26.5,{from:3.4,g:1});shake(26.5,26);
const eq1=el('div','abs',s8,null,{left:'390px',top:'790px',width:'300px',height:'48px',borderRadius:'24px',background:INK,transformOrigin:'0 50%'});
const eq2=el('div','abs',s8,null,{left:'390px',top:'880px',width:'300px',height:'48px',borderRadius:'24px',background:INK,transformOrigin:'100% 50%'});
tl.fromTo([eq1,eq2],{scaleX:0},{scaleX:1,duration:.3,ease:'expo.out',immediateRender:true,stagger:.08},27.0);sfx('whoosh',27.0,.6);
const sl=el('div','abs',s8,null,{left:'516px',top:'700px',width:'48px',height:'320px',borderRadius:'24px',background:RED,transform:'rotate(32deg)',transformOrigin:'50% 0'});
tl.fromTo(sl,{scaleY:0},{scaleY:1,duration:.22,ease:'power4.in',immediateRender:true},27.45);sfx('boom',27.67,1);shake(27.67,30);flash(27.67,.6,.2);
const p8=HD(s8,'PROFITABLE.',1080,150,INK);slam(p8,27.95,{from:.2,g:.8});rgb(p8,27.95,.4,18);
tl.to([b8,p8],{scale:1.05,duration:.25,yoyo:true,repeat:3,ease:'sine.inOut'},28.4);
sfx('riser',28.2,1);
zoomThrough(29.12,540,860);

// =========== S9 the fix: profit by item 29.5–35.6
const s9=scene(29.5,35.6,'radial-gradient(110% 70% at 50% 40%,#20261A 0%,#0C0D0A 75%)');
tl.set('#grid',{opacity:.45},29.5);tl.set('#grid',{opacity:0},35.6);
const h9a=HD(s9,'SEE WHERE EVERY',130,96,CREAM),h9b=HD(s9,'RINGGIT GOES.',250,120,LIME,{textShadow:'10px 10px 0 #3A4A12'});
slam(h9a,29.6,{from:.3,g:.7});slam(h9b,30.0,{from:3,rot:-4,g:1});rgb(h9b,30.0,.4,20,'10px 10px 0 #3A4A12');shake(30.0,20);
const lp=laptop(s9,null,{x:60,y:450,url:'yourbusiness.app/profit'});
tl.fromTo(lp.r,{y:700,rotationX:50,opacity:0},{y:0,rotationX:0,opacity:1,duration:.6,ease:'expo.out',immediateRender:true},29.55);sfx('whoosh',29.55);
lp.con.style.background=CREAM;
el('div','abs',lp.con,`<span style="font:700 30px Brico;color:#0C0D0A">Profit by item</span> <span style="font:400 20px Inst;color:#7d826f;margin-left:10px">sample data</span>`,{left:'28px',top:'18px'});
const leakB=el('div','pill',lp.con,'LEAKS FOUND <b class="lk" style="background:#fff;color:#FF4D3D;border-radius:12px;padding:0 10px;margin-left:6px">3</b>',{right:'24px',top:'14px',padding:'8px 18px',background:RED,color:'#fff',fontSize:'22px'});
const rows=[['Nasi Lemak',2.4],['Iced Latte',3.1],['Signature Latte',-0.8],['Croissant',1.2],['Delivery orders',-1.5]];const ZX=520,SC=56;const rowEls=[];
rows.forEach((r,i)=>{const y=78+i*74;const row=el('div','abs',lp.con,null,{left:'20px',right:'20px',top:y+'px',height:'62px',borderRadius:'14px',background:'#fff',opacity:0});
  el('div','abs',row,r[0],{left:'18px',top:'16px',font:'700 24px Inst',color:INK,whiteSpace:'nowrap'});
  el('div','abs',row,null,{left:(ZX-20)+'px',top:'8px',width:'3px',height:'46px',background:'#D6D3C5'});
  const neg=r[1]<0;const bar=el('div','abs',row,null,{left:(neg?ZX-20-Math.abs(r[1])*SC:ZX-17)+'px',top:'15px',width:(Math.abs(r[1])*SC)+'px',height:'32px',borderRadius:'8px',background:neg?RED:GREEN,transformOrigin:neg?'100% 50%':'0 50%'});
  const val=el('div','abs',row,`<span class="o">${(neg?'-':'+')+Math.abs(r[1]).toFixed(2)}</span><span class="nw" style="position:absolute;right:0;top:0;opacity:0;color:#1E9E5A"></span>`,{right:'18px',top:'14px',font:'700 28px Outfit',color:neg?RED:'#1E9E5A'});
  tl.fromTo(row,{x:120,opacity:0},{x:0,opacity:1,duration:.3,ease:'expo.out',immediateRender:false},30.6+i*.12);
  tl.fromTo(bar,{scaleX:0},{scaleX:1,duration:.35,ease:'expo.out',immediateRender:true},30.75+i*.12);rowEls.push({row,bar,val,neg,v:r[1]});});
sfx('tiles',30.6);
const tot=el('div','abs',lp.con,`<span style="font:700 24px Inst;color:${CREAM};opacity:.8">REAL PROFIT THIS MONTH</span><span class="tp" style="font:700 40px Outfit;color:${LIME}">RM 0</span>`,{left:'20px',right:'20px',bottom:'14px',height:'60px',borderRadius:'14px',background:INK,display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0 22px',opacity:0});
tl.fromTo(tot,{y:40,opacity:0},{y:0,opacity:1,duration:.3,immediateRender:false},31.3);counter(tot.querySelector('.tp'),31.35,0,6480,.8,v=>'RM '+fmt(v));
const cu9=cursor(s9);const sigY=450+22+48+78+2*74+31;
tl.fromTo(cu9,{x:1100,y:1500,opacity:0},{x:640,y:sigY,opacity:1,duration:.55,ease:'power3.out',immediateRender:false},31.9);
click(cu9,32.5,650,sigY+10,s9);tl.to(rowEls[2].row,{boxShadow:`0 0 0 5px ${RED}`,duration:.15},32.5);
const fix=el('div','pill',s9,'FIX THIS FIRST',{left:'610px',top:(sigY-120)+'px',padding:'12px 26px',background:RED,color:'#fff',fontSize:'34px',opacity:0,zIndex:22});popIn(fix,32.6,{from:.2});sfx('pop',32.6);
tl.to(fix,{opacity:0,duration:.2},33.3);tl.to(cu9,{opacity:0,x:'+=200',duration:.4},33.0);
[2,4].forEach((k,j)=>{const r=rowEls[k];const nv=[1.1,0.6][j];const t0=33.2+j*.3;
  tl.to(r.bar,{scaleX:0,duration:.18,ease:'power2.in'},t0);
  tl.set(r.bar,{left:(ZX-17)+'px',width:(nv*SC)+'px',background:GREEN,transformOrigin:'0 50%'},t0+.19);
  tl.to(r.bar,{scaleX:1,duration:.3,ease:'back.out(2)'},t0+.2);
  r.val.querySelector('.nw').textContent='+'+nv.toFixed(2);tl.set(r.val.querySelector('.o'),{opacity:0},t0+.2);tl.set(r.val.querySelector('.nw'),{opacity:1},t0+.2);tl.to(r.row,{boxShadow:`0 0 0 5px ${GREEN}`,duration:.15},t0+.2);sfx('pop',t0+.2,.8);});
const lk=leakB.querySelector('.lk');tl.set(lk,{textContent:'1'},33.4);tl.set(lk,{textContent:'0'},33.7);tl.set(leakB,{background:GREEN},33.7);
const tp=tot.querySelector('.tp');const ot={v:6480};tl.fromTo(ot,{v:6480},{v:9870,duration:.9,ease:'power3.out',immediateRender:false,onUpdate:()=>{tp.textContent='RM '+fmt(ot.v)}},33.8);for(let i=0;i<7;i++)sfx('coin',33.8+i*.12,.5);
const fixed=el('div','pill',s9,'LEAKS FOUND. LEAKS FIXED.',{left:0,right:0,margin:'0 auto',width:'max-content',top:'1210px',padding:'18px 40px',background:LIME,color:INK,fontSize:'54px',opacity:0});
slam(fixed,34.05,{from:2.6,g:.9});burst(34.1,540,1250,{n:50,colors:[LIME,GREEN,CREAM],dist:800,shape:'bar'});shake(34.05,18);
sweep(lp.gi,34.4);
slats(35.35);

// =========== S10 triple statement 35.6–39.2
const s10=scene(35.6,39.2,null);
const bg10=el('div','full',s10,null,{background:CREAM,transform:'scale(1.2)'});
const trip=[[['WE BUILD','IT.'],CREAM,INK,RED,35.7],[['YOU SEE','IT.'],LIME,INK,'#fff',36.5],[['YOU KEEP','MORE.'],'#0C0D0A',CREAM,LIME,37.3]];
trip.forEach(([ls,bg,c1,c2,t0],i)=>{tl.set(bg10,{background:bg},t0-.02);if(i)flash(t0-.02,.4,.15);
  const a=HD(s10,ls[0],690,180,c1),b=HD(s10,ls[1],880,230,c2);slam(a,t0,{from:.3,g:.7});slam(b,t0+.22,{from:3.2,rot:(i%2?6:-6),g:1});shake(t0+.22,22);
  const end=i<2?trip[i+1][4]-.03:39.2;tl.set([a,b],{opacity:0},end);});
const mk10=el('img','abs',s10,null,{width:'210px',left:'435px',top:'1170px',opacity:0});mk10.src='brand/hq-mark.png';popIn(mk10,38.0,{from:0});sfx('spark',38.0);
const sub10=HD(s10,'SIMPLE SYSTEMS. REAL NUMBERS.',1410,58,CREAM);slam(sub10,38.25,{from:.4,g:.4});
circleWipe(38.98,INK);

// =========== S11 CTA 39.2–45
const s11=scene(39.2,DUR+1,'radial-gradient(110% 70% at 50% 35%,#252C1A 0%,#0C0D0A 72%)');
tl.set('#rays',{opacity:.5},39.2);
const mk11=el('img','abs',s11,null,{width:'230px',left:'425px',top:'150px',filter:'drop-shadow(0 0 40px rgba(200,255,61,.45))'});mk11.src='brand/hq-mark.png';
tl.fromTo(mk11,{scale:0,rotation:-180},{scale:1,rotation:0,duration:.55,ease:'back.out(2)',immediateRender:true},39.25);flash(39.25,.7,.3);sfx('boom',39.25,.8);
const c11a=HD(s11,'COMMENT',470,150,CREAM),c11b=HD(s11,'CONSULT',620,220,LIME,{textShadow:'12px 12px 0 #3A4A12'});
slam(c11a,39.5,{from:.3,g:.7});slam(c11b,39.9,{from:3.6,rot:-6,g:1});rgb(c11b,39.9,.5,24,'12px 12px 0 #3A4A12');shake(39.9,30);burst(40.0,540,740,{n:60,colors:[LIME,CREAM,'#9BC72A'],dist:900,shape:'bar'});
const pl11=chip(s11,'FREE 30 MINUTE CONSULTATION',890,{bg:'transparent',c:LIME,fs:46});pl11.style.border=`5px solid ${LIME}`;slam(pl11,40.5,{from:.2,g:.6});
const ab=el('div','abs',s11,`${LOCK.replace('16','34').replace('16','34')}<span class="u"></span>`,{left:'90px',top:'1030px',width:'900px',height:'116px',borderRadius:'58px',background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',gap:'14px',font:'700 50px Inst',color:INK,opacity:0});
tl.fromTo(ab,{scaleX:.1,opacity:0},{scaleX:1,opacity:1,duration:.35,ease:'expo.out',immediateRender:false},41.0);sfx('whoosh',41.0,.6);typeText(ab.querySelector('.u'),'hqempireconsultancy.com',41.3,18);
const wab=el('div','abs',s11,`<span style="display:inline-block;width:62px;height:62px">${ICON.wa}</span>+60 11 6231 1501`,{left:'110px',top:'1190px',width:'860px',height:'136px',borderRadius:'68px',background:'#25D366',display:'flex',alignItems:'center',justifyContent:'center',gap:'20px',font:'700 58px Brico',color:'#fff',opacity:0});
slam(wab,42.7,{from:.2,g:.8});ring(s11,42.9,540,1258,{c:'#25D366',size:300,to:4});
tl.to(wab,{boxShadow:'0 0 0 24px rgba(37,211,102,0)',duration:1,repeat:1,ease:'power1.out'},43.2);
tl.to(c11b,{scale:1.05,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},41.0);
for(let i=0;i<4;i++)burst(43.0+i*.5,200+rnd()*680,350+rnd()*250,{n:12,dist:240,s:false,colors:[LIME,CREAM]});

tl.set({},{},DUR);
window.seek=t=>{tl.seek(t,false)};window.ready=true;
