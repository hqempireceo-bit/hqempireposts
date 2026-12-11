const {chromium}=require('../../toolkit/node_modules/playwright');const fs=require('fs');const path=require('path');
const nm=path.join(__dirname,'../../toolkit/node_modules/@fontsource');const f=(n,p,w)=>`@font-face{font-family:'${n}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${nm}/${p}/files/${p}-latin-${w}-normal.woff2`).toString('base64')})}`;
const html=`<style>${f('Round','nunito',900)}body{margin:0}</style><canvas id=c width=1200 height=1200></canvas><script>
window.draw=()=>{const x=c.getContext('2d');const R=(a,b,w,h,r,fl)=>{x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=fl;x.fill()};const T=(s,a,b,sz,col,al='center')=>{x.font='900 '+sz+'px Round';x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(s,a,b)};
const g=x.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#1F2440');g.addColorStop(1,'#3A3560');x.fillStyle=g;x.fillRect(0,0,1200,1200);
for(let i=0;i<40;i++){x.fillStyle='rgba(243,233,201,.5)';x.beginPath();x.arc((i*197)%1200,(i*131)%420,3,0,7);x.fill()}
x.fillStyle='#F3E9C9';x.beginPath();x.arc(980,170,70,0,7);x.fill();x.fillStyle='#1F2440';x.beginPath();x.arc(1010,150,62,0,7);x.fill();
R(80,380,700,760,0,'#4A4470');R(80,380,700,130,0,'#2B2847');T('SALON',430,445,70,'#B9A6D8');
for(let i=0;i<14;i++)R(120,540+i*42,620,30,6,i%2?'#5D5788':'#6A6496');T('CLOSED',430,1000,60,'#F3E9C9');
R(0,1140,1200,60,0,'#2B2847');
x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=50;x.shadowOffsetY=20;R(690,300,440,820,56,'#2F2A3A');x.restore();
R(712,322,396,776,36,'#FBF8F3');R(712,322,396,110,[36,36,0,0],'#7E68A8');T('Bookings',910,377,40,'#fff');
R(830,455,160,46,23,'#2F2A3A');T('SAMPLE',910,479,24,'#FBF8F3');
[['Sat 10:00 AM','booked 11:42 PM'],['Sat 2:30 PM','booked 12:15 AM'],['Sun 11:00 AM','booked 1:05 AM']].forEach(([a,b],i)=>{R(740,530+i*170,340,140,24,i?'#F1ECF7':'#B9A6D8');T(a,910,575+i*170,38,'#2F2A3A');T(b,910,630+i*170,30,'#5E4F86')});
R(760,1030,300,52,26,'#25D366');T('Booked',910,1057,30,'#fff');}
</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1200}});await p.setContent(html);await p.evaluate(async()=>{await document.fonts.load('900 40px Round');draw()});await p.waitForTimeout(300);
const d=await p.evaluate(()=>c.toDataURL('image/jpeg',.93));fs.writeFileSync('pic.jpg',Buffer.from(d.split(',')[1],'base64'));await b.close();console.log('pic')})();
