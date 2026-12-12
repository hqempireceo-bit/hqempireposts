const {chromium}=require('../../toolkit/node_modules/playwright');const fs=require('fs');const path=require('path');
const TK=path.join(__dirname,'../../toolkit'),nm=path.join(TK,'node_modules/@fontsource');const b64=f=>fs.readFileSync(f).toString('base64');
const font=(fam,p,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${b64(`${nm}/${p}/files/${p}-latin-${w}-normal.woff2`)})}`;
const items=[['Websites','for businesses, NGOs and corporates'],['Booking websites','customers book any time'],['Smart RSVP','for weddings and events'],['CRM and business systems','every lead and task in one place'],['Apps','built around how you work'],['Social media marketing','content that brings enquiries'],['Visa services','for companies and their staff']];
const html=`<meta charset="utf-8"><style>${font('Anton','anton',400)}${font('Nunito','nunito',900)}${font('Nunito','nunito',700)}
body{margin:0}.c{width:1080px;height:1350px;position:relative;overflow:hidden;background:#190627;font-family:Nunito}
.glow{position:absolute;inset:0;background:radial-gradient(circle at 50% 55%,rgba(140,60,210,.45),rgba(25,6,39,0) 60%)}
.grain{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:6px 6px}
.logo{position:absolute;left:50%;top:60px;transform:translateX(-50%);width:170px;-webkit-mask-image:radial-gradient(ellipse 62% 62% at 50% 50%,#000 72%,transparent 100%)}
.chip{position:absolute;left:50%;top:200px;transform:translateX(-50%);border:4px solid #F2B632;color:#F2B632;font:900 26px Nunito;letter-spacing:5px;padding:10px 28px;border-radius:40px;white-space:nowrap}
.hd{position:absolute;left:0;right:0;top:268px;text-align:center;font:400 92px/1 Anton;color:#fff;text-transform:uppercase}.hd span{color:#F2B632}
.list{position:absolute;left:90px;right:90px;top:400px}
.it{display:flex;align-items:center;gap:22px;background:rgba(255,255,255,.07);border:2px solid rgba(242,182,50,.35);border-radius:22px;padding:9px 24px;margin-bottom:10px}
.dot{width:46px;height:46px;border-radius:50%;background:#F2B632;color:#190627;font:900 26px Nunito;display:flex;align-items:center;justify-content:center;flex:none}
.t1{font:900 31px Nunito;color:#fff}.t2{font:700 21px Nunito;color:#CDBBE6}
.cta{position:absolute;left:90px;right:90px;bottom:60px;background:#F2B632;border-radius:60px;text-align:center;padding:20px 0;font:900 44px Nunito;color:#190627}
.url{position:absolute;left:0;right:0;bottom:16px;text-align:center;font:700 24px Nunito;color:#CDBBE6}
</style><div class="c"><div class="glow"></div><div class="grain"></div><img class="logo" src="data:image/png;base64,${b64(path.join(TK,'logo_crop.png'))}">
<div class="chip">OUR SERVICES</div><div class="hd">What we build <span>for you</span></div>
<div class="list">${items.map(([a,b],i)=>`<div class="it"><div class="dot">${i+1}</div><div><div class="t1">${a}</div><div class="t2">${b}</div></div></div>`).join('')}</div>
<div class="cta">Tap the link in our bio</div><div class="url">hqempireconsultancy.com</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
const ov=await p.evaluate(()=>{const l=document.querySelector('.list').getBoundingClientRect(),c=document.querySelector('.cta').getBoundingClientRect();return [l.bottom,c.top]});console.log('list bottom, cta top',ov);
await p.screenshot({path:'HQ_Empire_Our_Services.jpg',type:'jpeg',quality:95});await b.close()})();
