const SPEC=window.SPEC,M=SPEC.M;let t=0;
const clamp=v=>Math.max(0,Math.min(1,v));
const bez=(a,b,c2,d)=>p=>{if(p<=0)return 0;if(p>=1)return 1;let l=0,h=1,u;for(let i=0;i<24;i++){u=(l+h)/2;const v=3*(1-u)*(1-u)*u*a+3*(1-u)*u*u*c2+u*u*u;v<p?l=u:h=u}return 3*(1-u)*(1-u)*u*b+3*(1-u)*u*u*d+u*u*u};
const out=bez(.23,1,.32,1),io=bez(.77,0,.175,1);
const pr=(at,d=.26)=>out(clamp((t-at)/d));
// appear from slightly small, with a little rise
const pop=(at,a,b,fn,s0=.9,dy=24)=>{if(t<at)return;const p=pr(at);x.save();x.translate(a,b+(1-p)*dy);const s=s0+(1-s0)*p;x.scale(s,s);const ga=x.globalAlpha;x.globalAlpha=ga*clamp((t-at)/.12);fn();x.restore()};
const wrap=(s,max)=>{const L=[''];s.split(' ').forEach(w=>{const n=(L[L.length-1]+' '+w).trim();if(x.measureText(n).width>max&&L[L.length-1])L.push(w);else L[L.length-1]=n});return L};
const cap=()=>SPEC.caps.find(c=>t>=c[0]&&t<c[1]);
const fadeOut=col=>{const f=clamp((t-(SPEC.intro-.22))/.22);if(f>0){x.globalAlpha=f;R(0,0,1080,1920,0,col);x.globalAlpha=1}};
