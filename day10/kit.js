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
