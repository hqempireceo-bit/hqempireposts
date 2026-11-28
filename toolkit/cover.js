// HQ Empire fixed cover template (same look on every post; only words and the round picture change).
// Usage: node toolkit/cover.js spec.json
// spec: {"out":"file.jpg","format":"video"|"slide","chip":"GETTING PAID","lines":[["JOB DONE."],["STILL NOT PAID?",1]],
//        "img":"scene.jpg","pos":"50% 40%","zoom":1.3}
// A line with a second value of 1 is drawn in gold. video = 1080x1920, slide = 1080x1350, both rendered at 2x.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const TK=__dirname,nm=path.join(TK,'node_modules/@fontsource');
const b64=f=>fs.readFileSync(f).toString('base64');
const font=(fam,p,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${b64(`${nm}/${p}/files/${p}-latin-${w}-normal.woff2`)})}`;
const S=JSON.parse(fs.readFileSync(process.argv[2]));const V=S.format!=='slide';
const W=1080,H=V?1920:1350;
// grid safe area: Instagram and TikTok grids show the middle 3:4 (1080x1440) of a 9:16 video
const top=V?310:100,bot=V?1660:1290;
const img=S.img?`data:image/jpeg;base64,${b64(S.img)}`:'';
const lines=S.lines.map(([t,g])=>`<div class="ln${g?' g':''}">${t}</div>`).join('');
const hs=S.size||(V?150:128),cs=V?640:440;
const html=`<meta charset="utf-8"><style>${font('Anton','anton',400)}${font('Nunito','nunito',900)}
body{margin:0}.c{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#190627;font-family:Nunito}
.glow{position:absolute;inset:0;background:radial-gradient(circle at 50% ${V?58:62}%,rgba(140,60,210,.45),rgba(25,6,39,0) 60%)}
.grain{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:6px 6px}
.logo{position:absolute;left:50%;top:${top}px;transform:translateX(-50%);width:${V?260:210}px;-webkit-mask-image:radial-gradient(ellipse 62% 62% at 50% 50%,#000 72%,transparent 100%)}
.chip{position:absolute;left:50%;top:${top+(V?190:150)}px;transform:translateX(-50%);border:4px solid #F2B632;color:#F2B632;font:900 30px Nunito;letter-spacing:5px;padding:12px 30px;border-radius:40px;white-space:nowrap}
.hd{position:absolute;left:60px;right:60px;top:${top+(V?280:230)}px;text-align:center}.ln{font:400 ${hs}px/1.02 Anton;color:#fff;text-transform:uppercase}.g{color:#F2B632}
.pic{position:absolute;left:50%;bottom:${H-bot+(V?40:20)}px;transform:translateX(-50%);width:${cs}px;height:${cs}px;border-radius:50%;overflow:hidden;border:10px solid #F2B632;box-shadow:0 0 0 14px rgba(242,182,50,.18),0 30px 60px rgba(0,0,0,.5);background:#2a0d45}
.pic img{width:100%;height:100%;object-fit:cover;object-position:${S.pos||'50% 50%'};transform:scale(${S.zoom||1})}
</style><div class="c"><div class="glow"></div><div class="grain"></div><img class="logo" src="data:image/png;base64,${b64(path.join(TK,'logo_crop.png'))}">
<div class="chip">${S.chip}</div><div class="hd">${lines}</div>${img?`<div class="pic"><img src="${img}"></div>`:''}</div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:2});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
// shrink the headline if it would run into the picture
await p.evaluate(([limit])=>{const h=document.querySelector('.hd');const pic=document.querySelector('.pic');const lim=pic?pic.getBoundingClientRect().top-30:limit;let s=parseFloat(getComputedStyle(h.firstChild).fontSize);while(h.getBoundingClientRect().bottom>lim&&s>60){s-=4;h.querySelectorAll('.ln').forEach(e=>e.style.fontSize=s+'px')}},[bot-20]);
await p.screenshot({path:S.out,type:'jpeg',quality:95});await b.close();console.log('cover',S.out)})();
