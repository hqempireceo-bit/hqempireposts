const {chromium}=require('playwright');const fs=require('fs');const {spawn,execFileSync}=require('child_process');
const key=process.argv[2],mode=process.argv[3],NAME=process.argv[4]||key;
const path=require('path');const TK=__dirname;const nm=path.join(TK,'node_modules/@fontsource');
const css=[['Type','special-elite',400],['Hand','caveat',700],['Round','nunito',700],['Round','nunito',900],['Huge','anton',400],['Frau','fraunces',400],['Frau','fraunces',700],['Frau','fraunces',900],['Pixel','press-start-2p',400]].map(([f,p,w])=>`@font-face{font-family:'${f}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${nm}/${p}/files/${p}-latin-${w}-normal.woff2`).toString('base64')})}`).join('');
const src=fs.readFileSync(path.join(TK,'frames.js'),'utf8');const lib=src.slice(src.indexOf('function lib()'),src.indexOf('const F={'));
const spec=JSON.parse(fs.readFileSync(key+'.json'));const OUT=path.join(process.cwd(),'HQ_Empire_'+NAME);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log(key,e.message);process.exit(1)});
await p.setContent(`<style>${css}body{margin:0}</style><canvas width="2160" height="3840"></canvas>`);await p.evaluate(async()=>{await Promise.all([...document.fonts].map(f=>f.load()))});
await p.evaluate(`(${lib})();window.SPEC=${JSON.stringify(spec)};\n(()=>{${fs.readFileSync(path.join(TK,'common.js'),'utf8')}\n${fs.readFileSync(key+'.js','utf8')}})()`);
const grab=async(t,q=.97)=>Buffer.from((await p.evaluate(([t,q])=>{render(t);return c.toDataURL('image/jpeg',q)},[t,q])).split(',')[1],'base64');
if(mode==='cover'){fs.writeFileSync(OUT+'_cover.jpg',await grab(-1,.95))}
else if(mode==='stills'){const ts=process.argv.slice(5).map(Number);let i=0;for(const t of ts)fs.writeFileSync(`${key}_s${String(i++).padStart(2,'0')}.jpg`,await grab(t,.8));
 execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','1','-i',`${key}_s%02d.jpg`,'-vf','scale=360:-1,tile=6x2','-frames:v','1',`${key}_sheet.jpg`])}
else{const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p',key+'_main.mp4']);f.stderr.pipe(process.stderr);
 const CV=OUT+'_cover.jpg',cvb=fs.existsSync(CV)?fs.readFileSync(CV):null;// fixed template cover (toolkit/cover.js) is the first 0.35 s
 for(let i=0;i<Math.round(spec.intro*30);i++){if(!f.stdin.write(i/30<.35&&cvb?cvb:await grab(i/30)))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r));
 for(const [aud,suf] of [[key+'_final.wav',''],[key+'_mute.wav','_Facebook']])
 execFileSync('ffmpeg',['-y','-loglevel','error','-i',key+'_main.mp4','-i',path.join(TK,'ending4k.mp4'),'-i',aud,'-filter_complex','[0:v]setsar=1[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1:a=0[v];[2:a]loudnorm=I=-14:TP=-1.5:LRA=11[au]','-map','[v]','-map','[au]','-r','30','-c:v','libx264','-crf','16','-preset','medium','-profile:v','high','-level','5.2','-maxrate','45M','-bufsize','90M','-pix_fmt','yuv420p','-ar','48000','-ac','2','-c:a','aac','-b:a','256k','-movflags','+faststart',OUT+suf+'.mp4']);console.log(key,'done')}
await b.close()})();
