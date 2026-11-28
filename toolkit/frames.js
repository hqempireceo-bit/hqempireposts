const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
const face=(fam,pkg,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${pkg}/files/${pkg}-latin-${w}-normal.woff2`).toString('base64')})}`;
const css=[face('Type','special-elite',400),face('Hand','caveat',700),face('Round','nunito',700),face('Round','nunito',900),face('Huge','anton',400),face('Frau','fraunces',400),face('Frau','fraunces',700),face('Frau','fraunces',900),face('Pixel','press-start-2p',400)].join('');
function lib(){
 window.c=document.querySelector('canvas');window.x=c.getContext('2d');
 window.R=(a,b,w,h,r,f,s,l)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=l||3;x.stroke()}};
 window.O=(a,b,r,f,s,l)=>{x.beginPath();x.arc(a,b,r,0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=l||3;x.stroke()}};
 window.T=(s,a,b,size,col,fam,w=400,al='center',max)=>{x.font=`${w} ${size}px ${fam}`;if(max){const m=x.measureText(s).width;if(m>max)x.font=`${w} ${size*max/m}px ${fam}`}x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(s,a,b)};
 window.L=(pts,col,w)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.stroke()};
 window.rot=(a,b,ang,fn)=>{x.save();x.translate(a,b);x.rotate(ang);fn();x.restore()};
 window.shadow=(fn,b=34,y=18,col='rgba(0,0,0,.45)')=>{x.save();x.shadowColor=col;x.shadowBlur=b;x.shadowOffsetY=y;fn();x.restore()};
 let s=7;window.rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 window.grain=(n,col)=>{for(let i=0;i<n;i++){x.fillStyle=col;x.fillRect(rnd()*1080,rnd()*1920,2,2)}};
}
const F={
detective(){
 R(0,0,1080,1920,0,'#1b1611');const g=x.createRadialGradient(430,620,80,540,900,1350);g.addColorStop(0,'rgba(255,214,150,.34)');g.addColorStop(1,'rgba(0,0,0,.75)');x.fillStyle=g;x.fillRect(0,0,1080,1920);grain(9000,'rgba(255,230,190,.07)');
 T('CASE FILE No. 01',540,150,40,'#c9a56b','Type');T('THE MISSING LEAD',540,248,88,'#f2e6cc','Type',400,'center',960);
 const paper=(a,b,w,h,an,col,fn)=>rot(a,b,an,()=>{shadow(()=>R(-w/2,-h/2,w,h,6,col));fn(w,h)});
 paper(325,610,470,470,-.07,'#f4efe2',()=>{R(-205,-205,410,330,2,'#34302a');R(-150,-130,300,190,34,'#e9e4d8');L([[-70,60],[-100,105],[-20,60]],'#e9e4d8',22);T('?',0,-35,150,'#34302a','Type');T('Last message: 9:14',0,180,52,'#2b2620','Hand',700)});
 paper(780,820,430,330,.06,'#e8d7ae',()=>{T('WITNESS NOTE',0,-105,36,'#6b4a22','Type');['"I asked about','your service.','No one replied."'].forEach((s,i)=>T(s,0,-30+i*70,60,'#2b2620','Hand',700))});
 paper(500,1300,800,520,-.025,'#efe6d0',()=>{T('EXHIBIT A',-340,-205,38,'#8a1f17','Type',400,'left');T('23%',0,-55,220,'#201b15','Type');T('of 2,241 US companies never',0,105,40,'#201b15','Type');T('responded to a test lead',0,162,40,'#201b15','Type');T('Harvard Business Review, 2011',0,228,28,'#6d604c','Type')});
 const pins=[[330,385],[760,670],[480,1045]];L([pins[0],pins[1],pins[2],pins[0]],'#b3261e',6);pins.forEach(([a,b])=>shadow(()=>O(a,b,19,'#d83a2e'),10,8));
 rot(780,1630,-.12,()=>{x.globalAlpha=.88;R(-215,-62,430,124,8,null,'#ff5a47',9);T('UNSOLVED',0,5,70,'#ff5a47','Type')});x.globalAlpha=1;
 T('Who forgot to follow up?',540,1790,58,'#f2e6cc','Type');},
race(){
 R(0,0,540,1920,0,'#ffe3d3');R(540,0,540,1920,0,'#d4f3e6');
 shadow(()=>O(540,320,205,'#fff'),30,14,'rgba(20,30,60,.2)');O(540,320,180,null,'#17213b',12);for(let i=0;i<12;i++){const a=i*Math.PI/6;L([[540+Math.sin(a)*148,320-Math.cos(a)*148],[540+Math.sin(a)*165,320-Math.cos(a)*165]],'#17213b',8)}
 L([[540,320],[540+Math.sin(-Math.PI*.25+Math.PI*2*0)*0-0,320]],'#17213b',1);L([[540,320],[442,263]],'#17213b',18);L([[540,320],[540,178]],'#17213b',10);O(540,320,20,'#ff5d3b');
 R(390,545,300,90,45,'#17213b');T('10:00 AM',540,592,48,'#fff','Round',900);
 T('SHOP A',270,740,76,'#c23616','Round',900);T('Chat only',270,815,40,'#7a3a2b','Round',700);T('SHOP B',810,740,76,'#087f5b','Round',900);T('With an app',810,815,40,'#1d5c48','Round',700);
 ['Can I book?','Hello?','Any slot today?','Where is my order?','Are you open?','Hello??'].forEach((s,i)=>rot(270+(i%2?22:-22),920+i*108,(i%2?.05:-.045),()=>{shadow(()=>R(-210,-46,420,92,46,'#fff'),18,10,'rgba(90,30,10,.22)');T(s,0,3,38,'#17213b','Round',700)}));
 [['Booking','10:00 confirmed'],['Order','Ready to collect'],['Update','Sent to customer']].forEach(([a,b],i)=>{const y=905+i*190;shadow(()=>R(590,y,440,160,36,'#fff'),18,10,'rgba(10,70,45,.2)');O(665,y+80,44,'#12b886');L([[645,y+80],[660,y+96],[688,y+63]],'#fff',12);T(a,732,y+55,44,'#17213b','Round',900,'left');T(b,732,y+110,31,'#46716a','Round',700,'left')});
 L([[540,660],[540,1560]],'#17213b',6);
 R(70,1640,940,170,50,'#17213b');T('Two shops. One day.',540,1725,70,'#fff','Round',900,'center',860);},
scroll(){
 R(0,0,1080,1920,0,'#050505');
 const card=(y,al)=>{x.globalAlpha=al;R(90,y,900,330,44,'#1d1d1d');O(170,y+75,38,'#3a3a3a');R(235,y+50,280,24,12,'#3a3a3a');R(235,y+90,180,18,9,'#2b2b2b');R(135,y+145,810,150,24,'#272727')};
 card(-150,.55);card(220,.8);for(let i=0;i<9;i++){x.globalAlpha=.05+i*.012;R(140+i*95,200+(i%3)*40,6,360,3,'#fff')}x.globalAlpha=1;
 rot(540,1010,-.075,()=>{R(-640,-440,1280,880,0,'#d7ff1f');T("DON'T",0,-210,360,'#050505','Huge');T('SCROLL.',0,175,330,'#050505','Huge',400,'center',960)});
 rot(540,1525,.045,()=>{R(-640,-62,1280,124,0,'#ff2e88');T('WAIT.  WAIT.  THIS ONE.',0,5,74,'#fff','Huge',400,'center',960)});
 T('WHY DID YOU',540,1700,96,'#fff','Huge');T('STOP HERE?',540,1815,96,'#d7ff1f','Huge');},
desk(){
 const g=x.createLinearGradient(0,0,1080,1920);g.addColorStop(0,'#b98255');g.addColorStop(1,'#8a5733');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 for(let i=0;i<150;i++){const y=rnd()*1920;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(300,y+rnd()*50-25,700,y+rnd()*50-25,1080,y+rnd()*30-15);x.strokeStyle=`rgba(70,35,12,${.05+rnd()*.12})`;x.lineWidth=1+rnd()*4;x.stroke()}
 shadow(()=>R(110,90,860,260,18,'#fbf5e9'));T('The Messy Desk',540,185,98,'#3b2314','Frau',900,'center',780);T('Where did that order go?',540,285,44,'#7a5236','Frau',400);
 rot(330,720,-.13,()=>{shadow(()=>R(-235,-295,470,590,14,'#f7f1e3'));for(let i=0;i<10;i++){L([[-190,-190+i*47],[190,-190+i*47]],'#b9cfe0',3);O(-235,-255+i*57,9,'#6b6256')}['Customers','Aina: wants blue','Ravi: call back','Mei: paid?','Mr. Tan: Friday'].forEach((s,i)=>T(s,-185,-215+i*94,i?54:66,'#23395b','Hand',700,'left'))});
 rot(790,640,.15,()=>{shadow(()=>{x.beginPath();x.moveTo(-135,-250);x.lineTo(135,-250);x.lineTo(135,230);for(let i=0;i<9;i++){x.lineTo(135-i*30-15,255);x.lineTo(135-(i+1)*30,230)}x.closePath();x.fillStyle='#fffefa';x.fill()});T('RECEIPT',0,-195,44,'#222','Type');for(let i=0;i<7;i++){R(-95,-120+i*44,120+(i*37)%70,12,6,'#8c8c86');R(60,-120+i*44,40,12,6,'#8c8c86')}T('PAID ?',0,190,50,'#b3261e','Hand',700)});
 const note=(a,b,an,col,l1,l2)=>rot(a,b,an,()=>{shadow(()=>R(-150,-140,300,280,4,col),24,14);T(l1,0,-30,62,'#2d2418','Hand',700,'center',270);T(l2,0,45,62,'#2d2418','Hand',700,'center',270)});
 note(760,1100,-.1,'#ffe066','Order 2:','tomorrow!');note(300,1230,.12,'#ffadc6','Call her','back');note(640,1380,.06,'#a8e6cf','Who has','the file?');
 rot(210,1500,-.5,()=>{shadow(()=>R(-190,-20,350,40,20,'#24476b'),14,10);x.beginPath();x.moveTo(160,-20);x.lineTo(225,0);x.lineTo(160,20);x.fillStyle='#d9c29a';x.fill()});
 shadow(()=>O(910,1500,135,'#f3ece0'));O(910,1500,105,'#5b3319');O(880,1470,30,'rgba(255,255,255,.12)');
 shadow(()=>R(110,1665,860,170,18,'#3b2314'));T('Orders. Details. Payments.',540,1750,58,'#fbf5e9','Frau',700,'center',790);},
arcade(){
 R(0,0,1080,1920,0,'#0b0d2a');for(let i=0;i<120;i++){x.fillStyle=rnd()>.8?'#ffe45e':'#7c83c9';const s=rnd()>.9?10:5;x.fillRect(rnd()*1080,rnd()*1920,s,s)}
 T('TIME 00:07',60,100,38,'#fff','Pixel',400,'left');T('LIVES',760,100,38,'#fff','Pixel',400,'right');for(let i=0;i<3;i++){const a=800+i*80;['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r,j)=>[...r].forEach((v,k)=>{if(v==='1'){x.fillStyle=i<1?'#ff4d6d':'#3a3f73';x.fillRect(a+k*9,73+j*9,9,9)}}))}
 T('LEVEL 2',540,245,48,'#3df5ff','Pixel');T('REACH THE',540,350,82,'#fff','Pixel',400,'center',960);T('BUTTON!',540,465,96,'#ffe45e','Pixel',400,'center',960);
 R(100,590,880,990,0,'#14183f','#3df5ff',10);
 const block=(a,b,w,h,col,s,s2)=>{R(a+14,b+14,w,h,0,'#05061a');R(a,b,w,h,0,col,'#fff',6);T(s,a+w/2,b+h/2-(s2?24:0),34,'#0b0d2a','Pixel',400,'center',w-40);if(s2)T(s2,a+w/2,b+h/2+32,34,'#0b0d2a','Pixel',400,'center',w-40)};
 block(140,630,560,180,'#ff9f1c','HUGE','IMAGE');block(430,880,500,200,'#ff4d6d','POPUP!','CLOSE ME');block(150,1140,430,130,'#b388ff','tiny text');for(let i=0;i<5;i++)R(180,1300+i*18,360-(i*53)%140,6,0,'#8d93c9');
 R(300,1425,480,110,0,'#2ee59d','#fff',8);T('CONTACT US',540,1483,36,'#0b0d2a','Pixel');
 ['10000000000','11000000000','11100000000','11110000000','11111000000','11111100000','11111110000','11111111000','11111100000','11011100000','10001110000','00001110000','00000110000'].forEach((r,j)=>[...r].forEach((v,k)=>{if(v==='1'){x.fillStyle='#fff';x.fillRect(790+k*13,1180+j*13,13,13)}}));
 for(let i=0;i<9;i++){R(930-i*0,1385+i*0,0,0,0)}
 T('LOADING',540,1665,40,'#fff','Pixel');R(190,1720,700,60,0,null,'#fff',8);for(let i=0;i<7;i++)R(206+i*62,1736,48,28,0,'#ffe45e');
 T('Slow site loses.',540,1850,36,'#ff4d6d','Pixel');}
};
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
for(const [i,k] of Object.keys(F).entries()){await p.setContent(`<style>${css}</style><canvas width="1080" height="1920"></canvas>`);await p.evaluate(async()=>{await Promise.all([...document.fonts].map(f=>f.load()))});await p.evaluate(`(${lib})();(function ${F[k].toString().replace(/^\w+\(\)/,'f()')})()`);
const u=await p.evaluate(()=>c.toDataURL('image/png'));fs.writeFileSync(`${i+1}.png`,Buffer.from(u.split(',')[1],'base64'))}await b.close()})();
