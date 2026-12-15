
// ================= "She quit. Everything she knew left with her." (no voiceover, music driven, 120 BPM)
const TOM='#E8432E',OFF='#F6EFE6',INKK='#17120F',MINT='#3BB273',SAND='#E9DCCB',MUST='#F2B33D';
const fmt=v=>Math.round(v).toLocaleString('en-US');
function chip(p,text,top,{bg=TOM,c='#fff',fs=46}={}){return el('div','pill',p,text,{left:0,right:0,margin:'0 auto',width:'max-content',top:top+'px',padding:'14px 36px',background:bg,color:c,fontSize:fs+'px',opacity:0});}
function HD(p,text,top,fs,color,extra){return txt(p,text,Object.assign({top:top+'px',fontSize:fs+'px',color},extra||{}),'abs k ctr');}
function popIn(e,t,{from=0,dur=.45,ease='back.out(2.2)'}={}){tl.fromTo(e,{scale:from,opacity:0},{scale:1,opacity:1,duration:dur,ease,immediateRender:false},t);}
const AV=(bg,skin='#C98B62',hair='#17120F',scarf=null)=>`<svg viewBox="0 0 120 120" width="100%" height="100%"><circle cx="60" cy="60" r="60" fill="${bg}"/>${scarf?`<path d="M28 64Q30 22 60 20Q90 22 92 64L92 96Q60 112 28 96Z" fill="${scarf}"/>`:`<path d="M34 50Q36 20 60 20Q84 20 86 50L86 58Q60 40 34 58Z" fill="${hair}"/>`}<circle cx="60" cy="56" r="22" fill="${skin}"/><path d="M22 120Q26 86 60 84Q94 86 98 120Z" fill="#17120F"/></svg>`;

// ---------- background motion
tl.to('#blob1',{x:420,y:300,duration:7,repeat:7,yoyo:true,ease:'sine.inOut'},0);
tl.to('#blob2',{x:-520,y:-420,duration:9,repeat:5,yoyo:true,ease:'sine.inOut'},0);
tl.to('#blob3',{x:-380,y:520,duration:8,repeat:6,yoyo:true,ease:'sine.inOut'},0);
tl.to('#rays',{rotation:170,duration:DUR,ease:'none'},0);
tl.to('#grid',{backgroundPositionY:'1500px',duration:DUR,ease:'none'},0);

// =========== S1 hook: swinging badge flips to LAST DAY, door slams 0–3.2
const s1=scene(0,3.2,'radial-gradient(100% 70% at 50% 45%,#3A1A12 0%,#17120F 72%)');s1.style.visibility='visible';
tl.set('#rays',{opacity:.35},0);tl.to('#rays',{opacity:0,duration:.3},3.0);
const pend=el('div','abs',s1,null,{left:'340px',top:'-40px',width:'400px',height:'1300px',transformOrigin:'50% 0'});
el('div','abs',pend,null,{left:'180px',top:'0',width:'40px',height:'640px',background:`repeating-linear-gradient(180deg,${TOM} 0 40px,#B8301F 40px 80px)`});
el('div','abs',pend,null,{left:'170px',top:'620px',width:'60px',height:'60px',borderRadius:'14px',background:'#9a8f84'});
const flip=el('div','abs',pend,null,{left:'0',top:'660px',width:'400px',height:'560px',transformStyle:'preserve-3d'});
const front=el('div','abs',flip,`<div style="height:90px;background:${TOM};border-radius:30px 30px 0 0;font:700 34px Brico;color:#fff;display:flex;align-items:center;justify-content:center;letter-spacing:.06em">STAFF</div>
 <div style="width:190px;height:190px;margin:34px auto 0">${AV(SAND,'#C98B62','#17120F','#7A1E12')}</div>
 <div style="font:700 64px Brico;text-align:center;margin-top:20px;letter-spacing:-.03em">SITI</div>
 <div style="font:700 26px Inst;text-align:center;opacity:.6;letter-spacing:.1em">OPERATIONS · SINCE 2019</div>`,{left:0,top:0,width:'400px',height:'560px',borderRadius:'30px',background:OFF,color:INKK,backfaceVisibility:'hidden',boxShadow:'0 40px 80px -30px rgba(0,0,0,.8)'});
const back=el('div','abs',flip,`<div style="width:300px;padding:26px 0;border:10px solid ${TOM};border-radius:26px;color:${TOM};font:700 92px Brico;line-height:.9;text-align:center;transform:rotate(-10deg)">LAST<br>DAY</div>`,{left:0,top:0,width:'400px',height:'560px',borderRadius:'30px',background:OFF,display:'flex',alignItems:'center',justifyContent:'center',backfaceVisibility:'hidden',transform:'rotateY(180deg)',boxShadow:'0 40px 80px -30px rgba(0,0,0,.8)'});
tl.fromTo(pend,{rotation:16},{rotation:-12,duration:.7,ease:'sine.inOut',immediateRender:true},0);tl.to(pend,{rotation:6,duration:.6,ease:'sine.inOut'},.7);tl.to(pend,{rotation:0,duration:.5,ease:'sine.out'},1.3);
tl.fromTo(flip,{rotationY:0},{rotationY:180,duration:.45,ease:'back.out(1.6)',immediateRender:true},.95);sfx('whoosh',.95,.7);sfx('stamp',1.2,1);
const h1=HD(s1,'SHE QUIT.',1300,215,OFF,{textShadow:'12px 12px 0 #7A1E12'});slam(h1,1.25,{from:3.4,rot:-6,g:1});rgb(h1,1.25,.45,24,'12px 12px 0 #7A1E12');shake(1.25,30);strobe(1.25,TOM,.25,.4);
burst(1.3,540,1400,{n:40,colors:[TOM,OFF,MUST],dist:700,shape:'bar'});
const door=el('div','abs',s1,`<div style="position:absolute;left:60px;top:900px;width:40px;height:120px;border-radius:20px;background:${MUST}"></div>`,{left:'0',top:'0',width:'1080px',height:'1920px',background:'linear-gradient(90deg,#2E2420,#17120F)',transformOrigin:'100% 50%',zIndex:30,opacity:0});
tl.fromTo(door,{rotationY:-88,opacity:1},{rotationY:0,opacity:1,duration:.34,ease:'power4.in',immediateRender:false},2.55);sfx('whoosh',2.55,.8);sfx('thud',2.89,1);shake(2.89,46,.45);flash(2.89,.5,.2);

// =========== S2 everything she knew walked out 3.2–7.0
const s2=scene(3.2,7.0,TOM);
const h2a=HD(s2,'EVERYTHING',140,150,OFF),h2b=HD(s2,'SHE KNEW',290,150,INKK);
slam(h2a,3.3,{from:.3,g:.6});slam(h2b,3.7,{from:3,rot:5,g:.9});shake(3.7,20);
const head=el('div','abs',s2,`<svg width="560" height="640" viewBox="0 0 560 640"><path d="M300 40C170 40 90 130 90 250c0 50 14 86 34 116l-40 70c-8 14 2 30 18 30h40v60c0 30 24 54 54 54h70v60h200V420c40-40 64-96 64-160C520 130 430 40 300 40z" fill="${OFF}"/></svg>`,{left:'-60px',top:'520px'});
tl.fromTo(head,{x:-500},{x:0,duration:.5,ease:'expo.out',immediateRender:true},3.2);
const dr=el('div','abs',s2,`<svg width="300" height="560" viewBox="0 0 300 560"><rect x="10" y="10" width="280" height="540" rx="14" fill="#17120F"/><rect x="40" y="40" width="220" height="490" fill="${MUST}" opacity=".9"/><circle cx="70" cy="300" r="10" fill="#17120F"/></svg>`,{left:'740px',top:'620px'});
tl.fromTo(dr,{x:400},{x:0,duration:.5,ease:'expo.out',immediateRender:true},3.25);
const kn=['Supplier contacts','Closing the till','Ordering stock','Payroll steps','Regular clients','Where the files are','The printer trick'];
kn.forEach((k,i)=>{const c=el('div','pill',s2,k,{left:'300px',top:(760+((i*97)%300))+'px',padding:'14px 26px',background:INKK,color:OFF,fontSize:'34px',opacity:0,zIndex:4});
  const t0=4.1+i*.28;tl.fromTo(c,{x:0,y:0,scale:.3,opacity:0,rotation:0},{x:120,y:-40,scale:1,opacity:1,rotation:(rnd()-.5)*10,duration:.3,ease:'back.out(2)',immediateRender:false},t0);sfx('pop',t0,.6);
  tl.to(c,{x:560,y:(rnd()-.5)*120,scale:.35,rotation:(rnd()-.5)*40,duration:.55,ease:'power3.in'},t0+.45);tl.set(c,{opacity:0},t0+1.0);});
const h2c=HD(s2,'WALKED OUT WITH HER.',1320,84,OFF);slam(h2c,5.9,{from:.3,g:.8});rgb(h2c,5.9,.4,16);shake(5.9,22);
tl.to(dr,{rotation:-2,duration:.1,yoyo:true,repeat:3},6.0);
glitch(6.8,.2);

// =========== S3 Monday: the questions pile up 7.0–11.2
const s3=scene(7.0,11.2,OFF);
const h3=HD(s3,'MONDAY.',120,220,INKK,{textShadow:'12px 12px 0 #E8432E'});slam(h3,7.1,{from:3.4,rot:-5,g:1});rgb(h3,7.1,.45,22,'12px 12px 0 #E8432E');shake(7.1,28);
const ph3=phone(s3,null,{x:330,y:420});tl.fromTo(ph3.p,{y:900,rotation:10},{y:0,rotation:0,duration:.5,ease:'expo.out',immediateRender:true},7.0);ph3.s.style.background='#EFE7DC';
el('div','abs',ph3.s,`<b style="font:700 30px Brico;color:#17120F">Team chat</b><div style="font:400 20px Inst;color:#857a6e">Aiman, Mei, Raj, Farah</div>`,{left:'0',right:'0',top:'0',height:'130px',padding:'64px 30px 0',background:'#fff'});
const qs=[['Aiman','Who orders the stock now?'],['Mei','What is the supplier number?'],['Raj','How do I close the till?'],['Farah','Where are the invoices saved?'],['Aiman','Customer asking for Siti...'],['Mei','The printer is stuck again'],['Raj','Payroll is due Friday?'],['Farah','Which client gets a discount?']];
const qbox=el('div','abs',ph3.s,null,{left:'16px',right:'16px',top:'140px',bottom:'16px',overflow:'hidden'});const qin=el('div','abs',qbox,null,{left:0,right:0,top:0});
qs.forEach((q,i)=>{const b=el('div','abs',qin,`<div style="font:700 18px Inst;color:${['#E8432E','#3BB273','#5B6CFF','#C77D00'][i%4]}">${q[0]}</div><div style="font:400 24px Inst;color:#17120F;line-height:1.25">${q[1]}</div>`,{left:'0',top:(i*104)+'px',maxWidth:'330px',padding:'12px 18px',borderRadius:'6px 22px 22px 22px',background:'#fff',boxShadow:'0 4px 10px rgba(0,0,0,.06)',opacity:0});
  const t0=7.6+i*.32;tl.fromTo(b,{scale:.4,opacity:0,transformOrigin:'0 0'},{scale:1,opacity:1,duration:.25,ease:'back.out(2.5)',immediateRender:false},t0);sfx('pop',t0,.6);});
tl.to(qin,{y:-420,duration:1.4,ease:'power2.inOut'},9.3);
const qc=el('div','abs',s3,`<div style="font:700 30px Inst;letter-spacing:.08em;color:#857a6e">QUESTIONS TODAY</div><div class="n" style="font:700 140px Outfit;color:${TOM};line-height:1">0</div>`,{left:0,right:0,top:'1330px',textAlign:'center',opacity:0});
tl.fromTo(qc,{y:40,opacity:0},{y:0,opacity:1,duration:.3,immediateRender:false},7.7);counter(qc.querySelector('.n'),7.75,0,27,3.0,fmt);
tl.to(ph3.p,{rotation:2.5,duration:.06,yoyo:true,repeat:11,ease:'none'},10.1);sfx('glitch',10.1,.5);
slashWipe(10.95,TOM);

// =========== S4 it all lands on you 11.2–15.0
const s4=scene(11.2,15.0,'radial-gradient(100% 70% at 50% 55%,#3A1A12 0%,#17120F 72%)');
const h4a=HD(s4,'AND NOW IT ALL',130,120,OFF),h4b=HD(s4,'LANDS ON YOU.',265,128,TOM,{textShadow:'10px 10px 0 #7A1E12'});
slam(h4a,11.3,{from:.3,g:.6});slam(h4b,11.7,{from:3.2,rot:5,g:1});rgb(h4b,11.7,.4,20,'10px 10px 0 #7A1E12');shake(11.7,24);
const own=el('div','abs',s4,AV(MUST,'#B07A55','#17120F'),{left:'390px',top:'760px',width:'300px',height:'300px'});popIn(own,11.4,{from:.2});
const orbit=el('div','abs',s4,null,{left:'540px',top:'910px',width:'0',height:'0'});
const glyph=[`<svg viewBox="0 0 24 24" fill="none" stroke="#17120F" stroke-width="2.2"><path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/></svg>`,
 `<svg viewBox="0 0 24 24" fill="none" stroke="#17120F" stroke-width="2.2"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>`,
 `<svg viewBox="0 0 24 24" fill="none" stroke="#17120F" stroke-width="2.2"><path d="M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>`,
 `<svg viewBox="0 0 24 24" fill="none" stroke="#17120F" stroke-width="2.2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>`,
 `<svg viewBox="0 0 24 24" fill="none" stroke="#17120F" stroke-width="2.2"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/></svg>`,
 `<svg viewBox="0 0 24 24" fill="none" stroke="#17120F" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/></svg>`];
glyph.forEach((g,i)=>{const o=el('div','abs',orbit,`<div style="width:110px;height:110px;border-radius:30px;background:${OFF};padding:22px;box-shadow:0 20px 40px -10px rgba(0,0,0,.6)">${g}</div>`,{left:'-55px',top:'-55px',opacity:0});
  const a0=i/6*Math.PI*2;const p={a:a0};const R=330;
  tl.fromTo(o,{scale:0,opacity:0},{scale:1,opacity:1,duration:.3,ease:'back.out(2)',immediateRender:false},11.9+i*.12);sfx('pop',11.9+i*.12,.5);
  tl.fromTo(p,{a:a0},{a:a0+Math.PI*2.2,duration:3.0,ease:'power1.in',immediateRender:true,onUpdate:()=>{gsap.set(o,{x:Math.cos(p.a)*R,y:Math.sin(p.a)*R*.75})}},11.9);});
const meter=el('div','abs',s4,`<div style="font:700 26px Inst;color:${OFF};opacity:.7;letter-spacing:.08em;text-align:center">STRESS</div><div style="position:relative;margin:10px auto 0;width:640px;height:56px;border-radius:28px;background:#2E2420;overflow:hidden"><div class="f" style="position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,${MUST},${TOM});transform-origin:0 50%;transform:scaleX(0)"></div></div>`,{left:0,right:0,top:'1370px',opacity:0});
tl.fromTo(meter,{opacity:0},{opacity:1,duration:.3,immediateRender:false},12.2);tl.fromTo(meter.querySelector('.f'),{scaleX:0},{scaleX:1,duration:2.2,ease:'power2.in',immediateRender:false},12.3);sfx('riser',12.6,.7);
tl.to(own,{x:'+=8',duration:.05,yoyo:true,repeat:15,ease:'none'},13.9);shake(14.5,30);flash(14.5,.4,.2);sfx('boom',14.5,.9);
zoomThrough(14.62,540,910);

// =========== S5 it only lived in one head 15.0–18.6
const s5=scene(15.0,18.6,'#17120F');
const h5a=HD(s5,'IT ONLY LIVED',150,140,OFF),h5b=HD(s5,'IN ONE HEAD.',300,146,TOM,{textShadow:'10px 10px 0 #7A1E12'});
slam(h5a,15.1,{from:.3,g:.6});slam(h5b,15.5,{from:3.2,rot:-5,g:1});rgb(h5b,15.5,.4,20,'10px 10px 0 #7A1E12');shake(15.5,24);
const glow=el('div','abs',s5,null,{left:'240px',top:'640px',width:'600px',height:'600px',borderRadius:'50%',background:'radial-gradient(circle,rgba(242,179,61,.55),transparent 65%)'});
const head5=el('div','abs',s5,`<svg width="560" height="640" viewBox="0 0 560 640"><path d="M300 40C170 40 90 130 90 250c0 50 14 86 34 116l-40 70c-8 14 2 30 18 30h40v60c0 30 24 54 54 54h70v60h200V420c40-40 64-96 64-160C520 130 430 40 300 40z" fill="none" stroke="${OFF}" stroke-width="12"/></svg>`,{left:'250px',top:'560px'});
const bulb=el('div','abs',s5,`<svg width="200" height="260" viewBox="0 0 200 260"><path class="g" d="M100 10a80 80 0 0 0-48 144c12 10 18 24 18 38h60c0-14 6-28 18-38A80 80 0 0 0 100 10z" fill="${MUST}"/><rect x="70" y="200" width="60" height="18" rx="6" fill="#857a6e"/><rect x="74" y="224" width="52" height="16" rx="6" fill="#857a6e"/></svg>`,{left:'445px',top:'720px'});
popIn(head5,15.2,{from:.6});popIn(bulb,15.4,{from:0});popIn(glow,15.4,{from:.2});
tl.to(glow,{scale:1.08,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},15.9);
tl.to(bulb.querySelector('.g'),{attr:{fill:'#4A3E36'},duration:.06,yoyo:true,repeat:5},17.0);tl.set(bulb.querySelector('.g'),{attr:{fill:'#3A302A'}},17.4);tl.set(glow,{opacity:0},17.4);sfx('click',17.0,1);sfx('click',17.2,.7);sfx('fall',17.4,.6);
const h5c=HD(s5,'AND THEN IT WALKED OUT.',1380,74,OFF);slam(h5c,17.5,{from:.4,g:.5});
glitch(18.4,.2);

// =========== S6 what if it lived here 18.6–21.0
const s6=scene(18.6,21.0,MUST);
const h6a=HD(s6,'WHAT IF IT',150,150,INKK),h6b=HD(s6,'LIVED HERE?',300,150,OFF,{textShadow:'10px 10px 0 #17120F'});
slam(h6a,18.7,{from:.3,g:.6});slam(h6b,19.1,{from:3.2,rot:5,g:1});rgb(h6b,19.1,.4,20,'10px 10px 0 #17120F');shake(19.1,22);
const lp6=laptop(s6,null,{x:60,y:640,url:'team.yourbusiness.app'});lp6.con.style.background=OFF;
el('div','abs',lp6.con,`<div style="font:700 60px Brico;color:${TOM};text-align:center;margin-top:150px">TEAM GUIDE</div><div style="font:400 28px Inst;color:#857a6e;text-align:center;margin-top:10px">Everything your team needs to know</div>`,{left:0,right:0,top:0});
tl.fromTo(lp6.r,{y:900,rotationX:60},{y:0,rotationX:0,duration:.6,ease:'expo.out',immediateRender:true},18.7);sfx('whoosh',18.7);
tl.fromTo(lp6.lid,{rotationX:-90},{rotationX:0,duration:.5,ease:'back.out(1.4)',immediateRender:true},19.3);sweep(lp6.gi,19.8);
zoomThrough(20.62,540,940);

// =========== S7 the team guide 21.0–29.0
const s7=scene(21.0,29.0,'radial-gradient(110% 70% at 50% 40%,#3A1A12 0%,#17120F 75%)');
tl.set('#grid',{opacity:.35},21.0);tl.set('#grid',{opacity:0},29.0);
const h7a=HD(s7,'WRITE IT DOWN ONCE.',130,84,OFF),h7b=HD(s7,'TRAIN EVERY NEW HIRE.',240,76,TOM,{textShadow:'8px 8px 0 #7A1E12'});
slam(h7a,21.1,{from:.3,g:.7});slam(h7b,25.0,{from:3,rot:-4,g:1});rgb(h7b,25.0,.4,18,'8px 8px 0 #7A1E12');shake(25.0,20);
const lp=laptop(s7,null,{x:60,y:420,url:'team.yourbusiness.app'});lp.con.style.background=OFF;
tl.fromTo(lp.r,{scale:1.25,opacity:0},{scale:1,opacity:1,duration:.5,ease:'expo.out',immediateRender:true},21.0);
const side=el('div','abs',lp.con,null,{left:0,top:0,bottom:0,width:'270px',background:'#17120F',padding:'22px 16px'});
el('div',null,side,'TEAM GUIDE',{font:'700 26px Brico',color:TOM,marginBottom:'18px',letterSpacing:'.02em'});
const cats=['Opening up','Closing the till','Ordering stock','Supplier contacts','Payroll steps','Regular clients'];const catEls=[];
cats.forEach((c,i)=>{const e=el('div',null,side,c,{font:'700 21px Inst',color:OFF,padding:'11px 14px',borderRadius:'12px',marginBottom:'6px',opacity:0});catEls.push(e);
  tl.fromTo(e,{x:-40,opacity:0},{x:0,opacity:.85,duration:.25,ease:'expo.out',immediateRender:false},21.4+i*.08);});
sfx('tiles',21.4);
const main=el('div','abs',lp.con,null,{left:'290px',top:'18px',right:'22px',bottom:'18px'});
const search=el('div','abs',main,`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#857a6e" stroke-width="2.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span class="u" style="font:700 22px Inst;color:#17120F"></span>`,{left:0,right:0,top:0,height:'52px',borderRadius:'26px',background:'#fff',display:'flex',alignItems:'center',gap:'10px',padding:'0 18px',boxShadow:'inset 0 0 0 2px #DDD4C8'});
const page=el('div','abs',main,null,{left:0,right:0,top:'68px',bottom:0});
el('div',null,page,'Closing the till',{font:'700 32px Brico',color:INKK,marginBottom:'6px'});
el('div',null,page,'5 steps · 4 minutes',{font:'400 20px Inst',color:'#857a6e',marginBottom:'12px'});
const steps=['Count the cash drawer','Print the end of day report','Match card payments','Lock the safe','Message the owner: done'];
steps.forEach((s,i)=>{const r=el('div',null,page,`<span class="bx" style="display:inline-flex;width:30px;height:30px;border-radius:9px;border:3px solid #DDD4C8;align-items:center;justify-content:center;margin-right:14px;vertical-align:middle;background:#fff"></span><span style="font:700 22px Inst;color:#17120F;vertical-align:middle">${i+1}. ${s}</span>`,{padding:'8px 0',opacity:0});
  tl.fromTo(r,{x:60,opacity:0},{x:0,opacity:1,duration:.25,ease:'expo.out',immediateRender:false},21.9+i*.1);
  const bx=r.querySelector('.bx');const t0=23.0+i*.32;tl.set(bx,{background:MINT,borderColor:MINT,innerHTML:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>'},t0);
  tl.fromTo(bx,{scale:1.6},{scale:1,duration:.25,ease:'back.out(3)',immediateRender:false},t0);sfx('pop',t0,.7);});
tl.set(catEls[1],{background:TOM,opacity:1},21.85);
// new hire progress under the laptop
const hire=el('div','abs',s7,`<div style="width:120px;height:120px;flex:none">${AV('#9DB8FF','#8A5A3C','#17120F')}</div>
 <div style="flex:1"><div style="display:flex;justify-content:space-between;font:700 30px Inst;color:${OFF}"><span>Aiman · new hire</span><span class="pc" style="color:${MINT}">0%</span></div>
 <div style="margin-top:14px;height:30px;border-radius:15px;background:#2E2420;overflow:hidden"><div class="f" style="height:100%;width:100%;background:${MINT};transform-origin:0 50%;transform:scaleX(0)"></div></div>
 <div style="margin-top:10px;font:400 24px Inst;color:${OFF};opacity:.7">Day 1 training</div></div>`,{left:'70px',right:'70px',top:'1180px',display:'flex',gap:'30px',alignItems:'center',padding:'26px 30px',borderRadius:'30px',background:'#241A16',boxShadow:'0 30px 60px -20px rgba(0,0,0,.7)',opacity:0});
tl.fromTo(hire,{y:120,opacity:0},{y:0,opacity:1,duration:.4,ease:'expo.out',immediateRender:false},22.9);sfx('whoosh',22.9,.5);
tl.fromTo(hire.querySelector('.f'),{scaleX:0},{scaleX:1,duration:2.0,ease:'power1.inOut',immediateRender:false},23.0);counter(hire.querySelector('.pc'),23.0,0,100,2.0,v=>Math.round(v)+'%');
tl.to(hire,{boxShadow:`0 0 0 6px ${MINT},0 30px 60px -20px rgba(0,0,0,.7)`,duration:.2},25.0);burst(25.05,540,1270,{n:30,colors:[MINT,OFF],dist:500});
// search for a supplier
const cu=cursor(s7);tl.fromTo(cu,{x:1100,y:1500,opacity:0},{x:700,y:500,opacity:1,duration:.5,ease:'power3.out',immediateRender:false},25.9);click(cu,26.4,710,510,s7);
const done=typeText(search.querySelector('.u'),'supplier rice',26.5,16);
const res=el('div','abs',main,`<div style="font:700 26px Brico;color:#17120F">Rice supplier</div><div style="font:400 22px Inst;color:#857a6e;margin-top:4px">Order by Tuesday 5pm · 20 bags · call Mr Lim</div><div style="display:inline-block;margin-top:12px;padding:8px 18px;border-radius:999px;background:#25D366;color:#fff;font:700 20px Inst">WhatsApp supplier</div>`,{left:0,right:0,top:'68px',padding:'22px 24px',borderRadius:'20px',background:'#fff',boxShadow:'0 20px 40px -16px rgba(0,0,0,.35)',opacity:0,zIndex:3});
tl.fromTo(res,{y:30,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},done+.1);sfx('pop',done+.1,.8);
tl.set(catEls[1],{background:'transparent',opacity:.85},done+.1);tl.set(catEls[3],{background:TOM,opacity:1},done+.1);
tl.to(cu,{opacity:0,duration:.3},27.6);sweep(lp.gi,28.0);
slats(28.75);

// =========== S8 day 1, already useful 29.0–32.6
const s8=scene(29.0,32.6,OFF);
const h8a=HD(s8,'DAY 1.',170,260,TOM,{textShadow:'12px 12px 0 #17120F'}),h8b=HD(s8,'ALREADY USEFUL.',420,104,INKK);
slam(h8a,29.1,{from:3.4,rot:-6,g:1});rgb(h8a,29.1,.45,22,'12px 12px 0 #17120F');shake(29.1,26);slam(h8b,29.6,{from:.3,g:.7});
const av8=el('div','abs',s8,AV('#9DB8FF','#8A5A3C','#17120F'),{left:'340px',top:'640px',width:'400px',height:'400px'});popIn(av8,29.4,{from:.2});
const tasks8=['Opened up','Closed the till','Ordered stock'];
tasks8.forEach((t,i)=>{const c=el('div','pill',s8,`<span style="display:inline-flex;width:48px;height:48px;border-radius:50%;background:${MINT};align-items:center;justify-content:center"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>${t}`,{left:0,right:0,margin:'0 auto',width:'max-content',top:(1090+i*110)+'px',padding:'14px 34px 14px 16px',background:'#fff',color:INKK,fontSize:'46px',boxShadow:'0 16px 30px -14px rgba(0,0,0,.3)',opacity:0});
  slam(c,30.2+i*.4,{from:.3,g:.5});sfx('pop',30.2+i*.4,.8);});
const q8=el('div','pill',s8,'QUESTIONS TODAY: 0',{left:0,right:0,margin:'0 auto',width:'max-content',top:'1440px',padding:'14px 34px',background:INKK,color:MINT,fontSize:'48px',opacity:0});slam(q8,31.5,{from:2.4,g:.8});burst(31.55,540,1480,{n:40,colors:[MINT,TOM,MUST],dist:700,shape:'bar'});
circleWipe(32.38,INKK);

// =========== S9 staff leave, systems stay 32.6–36.4
const s9=scene(32.6,36.4,null);const bg9=el('div','full',s9,null,{background:'#17120F',transform:'scale(1.2)'});
const a9=HD(s9,'STAFF',560,250,OFF),b9=HD(s9,'LEAVE.',790,250,TOM,{textShadow:'12px 12px 0 #7A1E12'});
slam(a9,32.7,{from:.3,g:.7});slam(b9,33.1,{from:3.4,rot:-6,g:1});rgb(b9,33.1,.45,22,'12px 12px 0 #7A1E12');shake(33.1,26);
tl.to(b9,{x:1200,rotation:20,duration:.4,ease:'power3.in'},34.0);sfx('whoosh',34.0,.8);
tl.set(bg9,{background:TOM},34.4);flash(34.4,.5,.15);tl.set(a9,{opacity:0},34.4);
const c9=HD(s9,'SYSTEMS',570,215,OFF),d9=HD(s9,'STAY.',790,280,INKK,{textShadow:'12px 12px 0 #F6EFE6'});
slam(c9,34.45,{from:.3,g:.7});slam(d9,34.85,{from:3.6,rot:6,g:1});rgb(d9,34.85,.45,22,'12px 12px 0 #F6EFE6');shake(34.85,30);burst(34.9,540,940,{n:60,colors:[OFF,INKK,MUST],dist:900,shape:'bar'});
tl.to([c9,d9],{scale:1.05,duration:.25,yoyo:true,repeat:1,ease:'sine.inOut'},35.5);
circleWipe(36.18,INKK);

// =========== S10 CTA 36.4–43
const s10=scene(36.4,DUR+1,'radial-gradient(110% 70% at 50% 35%,#3A1A12 0%,#17120F 72%)');
tl.set('#rays',{opacity:.45},36.4);
const mk=el('img','abs',s10,null,{width:'230px',left:'425px',top:'150px',filter:'drop-shadow(0 0 40px rgba(232,67,46,.45))'});mk.src='brand/hq-mark.png';
tl.fromTo(mk,{scale:0,rotation:-180},{scale:1,rotation:0,duration:.55,ease:'back.out(2)',immediateRender:true},36.45);flash(36.45,.7,.3);sfx('boom',36.45,.8);
const ca=HD(s10,'COMMENT',470,150,OFF),cb=HD(s10,'CONSULT',620,220,TOM,{textShadow:'12px 12px 0 #7A1E12'});
slam(ca,36.7,{from:.3,g:.7});slam(cb,37.1,{from:3.6,rot:-6,g:1});rgb(cb,37.1,.5,24,'12px 12px 0 #7A1E12');shake(37.1,30);burst(37.2,540,740,{n:60,colors:[TOM,OFF,MUST],dist:900,shape:'bar'});
const pl=chip(s10,'FREE 30 MINUTE CONSULTATION',890,{bg:'transparent',c:OFF,fs:46});pl.style.border=`5px solid ${OFF}`;slam(pl,37.7,{from:.2,g:.6});
const ab=el('div','abs',s10,`${LOCK.replace('16','34').replace('16','34')}<span class="u"></span>`,{left:'90px',top:'1030px',width:'900px',height:'116px',borderRadius:'58px',background:'#fff',display:'flex',alignItems:'center',justifyContent:'center',gap:'14px',font:'700 50px Inst',color:INKK,opacity:0});
tl.fromTo(ab,{scaleX:.1,opacity:0},{scaleX:1,opacity:1,duration:.35,ease:'expo.out',immediateRender:false},38.2);sfx('whoosh',38.2,.6);typeText(ab.querySelector('.u'),'hqempireconsultancy.com',38.5,18);
const wab=el('div','abs',s10,`<span style="display:inline-block;width:62px;height:62px">${ICON.wa}</span>+60 11 6231 1501`,{left:'110px',top:'1190px',width:'860px',height:'136px',borderRadius:'68px',background:'#25D366',display:'flex',alignItems:'center',justifyContent:'center',gap:'20px',font:'700 58px Brico',color:'#fff',opacity:0});
slam(wab,39.9,{from:.2,g:.8});ring(s10,40.1,540,1258,{c:'#25D366',size:300,to:4});
tl.to(wab,{boxShadow:'0 0 0 24px rgba(37,211,102,0)',duration:1,repeat:1,ease:'power1.out'},40.4);
tl.to(cb,{scale:1.05,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},38.2);
for(let i=0;i<4;i++)burst(40.8+i*.5,200+rnd()*680,350+rnd()*250,{n:12,dist:240,s:false,colors:[TOM,OFF]});

tl.set({},{},DUR);
window.seek=t=>{tl.seek(t,false)};window.ready=true;
