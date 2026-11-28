import base64,os
NM=os.path.expanduser('~/HQEmpire/hqempireposts/toolkit/node_modules/@fontsource')
def face(f,p,w): return "@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s)}"%(f,w,base64.b64encode(open(f'{NM}/{p}/files/{p}-latin-{w}-normal.woff2','rb').read()).decode())
fonts=face('Frau','fraunces',900)+face('Frau','fraunces',700)+face('Nunito','nunito',700)+face('Nunito','nunito',900)+face('Caveat','caveat',700)
PER,INK,TAN,WH='#C9D7FF','#121212','#FF7A1A','#FFFFFF'
def svg(body,w=110,col=INK): return f'<svg viewBox="0 0 100 100" width="{w}" fill="none" stroke="{col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">{body}</svg>'
I={'chat':'<path d="M14 20h72v48H44l-18 16V68H14z"/>','book':'<path d="M16 18h30a8 8 0 018 8v58a6 6 0 00-6-6H16zM84 18H62a8 8 0 00-8 8v58a6 6 0 016-6h24z"/>',
'bank':'<path d="M12 40L50 16l38 24M20 44v32M40 44v32M60 44v32M80 44v32M12 84h76"/>','sheet':'<rect x="16" y="14" width="68" height="72" rx="8"/><path d="M16 38h68M16 62h68M42 14v72"/>','note':'<path d="M18 16h64v46L62 84H18z"/><path d="M62 84V62h20"/>',
'inbox':'<path d="M12 56l14-36h48l14 36v24H12z"/><path d="M12 56h22l6 10h20l6-10h22"/>','bag':'<path d="M20 34h60l-6 52H26z"/><path d="M36 34v-6a14 14 0 0128 0v6"/>','doc':'<path d="M24 12h36l18 18v58H24z"/><path d="M58 12v20h20M36 54h28M36 70h20"/>','box':'<path d="M14 32l36-18 36 18v40L50 90 14 72z"/><path d="M14 32l36 18 36-18M50 50v40"/>'}
def spark(pts,col): return f'<svg viewBox="0 0 200 60" width="200"><polyline points="{" ".join(f"{i*40},{60-p}" for i,p in enumerate(pts))}" fill="none" stroke="{col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
css=f'''{fonts}body{{margin:0}}.p{{width:1080px;height:1350px;position:relative;overflow:hidden;background:{PER};color:{INK};font-family:Nunito}}
.in{{position:absolute;left:76px;right:76px;top:80px;bottom:120px}}h1{{font:900 116px/1.02 Frau;margin:0;letter-spacing:-2px}}h2{{font:900 84px/1.06 Frau;margin:0;letter-spacing:-1px}}.o{{color:{TAN}}}
.k{{display:inline-block;font:900 30px Nunito;letter-spacing:3px;padding:12px 24px;border-radius:40px;background:{INK};color:{PER}}}.b{{font:700 44px/1.35 Nunito}}
.tile{{background:{WH};border-radius:36px;padding:34px;border:5px solid {INK}}}.big{{font:900 96px/1 Frau}}.lab{{font:900 36px Nunito;margin-top:8px}}
.hand{{font:700 60px/1.1 Caveat;color:{TAN}}}.foot{{position:absolute;left:76px;right:76px;bottom:44px;display:flex;justify-content:space-between;font:900 28px Nunito}}
.ph{{background:{INK};border-radius:70px;padding:22px;width:470px}}.scr{{background:#F7F8FC;border-radius:52px;padding:34px 28px;min-height:760px}}.row{{display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:22px;padding:22px 24px;margin-top:16px;font:900 30px Nunito;box-shadow:0 4px 0 rgba(0,0,0,.06)}}.row b{{font:900 46px Frau}}'''
phone=lambda st: f'''<div class="ph" style="{st}"><div class="scr"><div style="font:900 26px Nunito;color:#777">Good morning</div><div style="font:900 44px Frau;margin-top:6px">Yesterday</div>
<div class="row">New enquiries<b>12</b></div><div class="row">Orders<b>8</b></div><div class="row" style="background:#FFE9D9">Unpaid invoices<b class="o">3</b></div><div class="row">Running low<b>2</b></div>
<div style="margin-top:26px;font:900 26px Nunito;color:#777">TODAY'S ONE THING</div><div class="row" style="background:{TAN};color:#fff">Call back 2 enquiries</div></div></div>'''
S=[
f'''<div class="in"><div class="k">MORNING CHECK</div><h1 style="margin-top:36px">How did your business do <span class="o">yesterday?</span></h1>
<div class="b" style="margin-top:34px;width:470px">If answering takes three apps and an hour, swipe.</div>
<div style="position:absolute;left:30px;bottom:30px">{svg('<path d="M18 36h52v24a26 26 0 01-52 0z"/><path d="M70 42h8a10 10 0 010 20h-8"/><path d="M34 12c-4 6 4 10 0 16M50 12c-4 6 4 10 0 16"/>',230)}</div>
{phone('position:absolute;right:-10px;top:500px;transform:rotate(7deg) scale(.7);transform-origin:top right')}</div>''',
f'''<div class="in"><div class="k">THE MORNING SCRAMBLE</div><h2 style="margin-top:30px">The answers are scattered in <span class="o">five places.</span></h2>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:50px">'''+''.join(f'<div class="tile" style="text-align:center;transform:rotate({r}deg)">{svg(I[k],120)}<div class="lab">{s}</div></div>' for k,s,r in [('chat','Chats',-3),('book','Notebook',2),('bank','Bank app',-1),('sheet','Spreadsheet',3),('note','Sticky notes',-2)])+f'''<div class="tile" style="background:{TAN};color:#fff;display:flex;align-items:center;justify-content:center;font:900 150px Frau;border-color:{TAN}">?</div></div>
<div class="hand" style="margin-top:26px">By the time you add it up, the day has started without you.</div></div>''',
f'''<div class="in"><div class="k">WHAT TO SEE EVERY MORNING</div><h2 style="margin-top:30px">Four numbers, <span class="o">before your coffee</span> goes cold.</h2>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:36px">'''+''.join(f'<div class="tile" style="padding:26px 30px">{svg(I[k],70,c)}<div class="big" style="margin-top:4px;color:{c}">{n}</div><div class="lab">{s}</div><div style="margin-top:8px">{spark(p,c)}</div><div style="font:700 28px/1.3 Nunito;color:#555;margin-top:8px">{h}</div></div>' for k,n,s,p,h,c in [('inbox','12','New enquiries',[20,30,25,40,50],'Who needs a reply today',INK),('bag','8','Orders',[30,20,35,30,45],'Is this a normal day?',INK),('doc','3','Unpaid invoices',[10,20,15,30,40],'Who to remind',TAN),('box','2','Running low',[50,40,30,20,10],'What to reorder',INK)])+'''</div></div>''',
f'''<div class="in"><div class="k">MAKE IT A HABIT</div><h2 style="margin-top:30px">One screen. <span class="o">Every morning.</span></h2>
{phone('position:absolute;left:0;top:330px;transform:rotate(-4deg) scale(.9);transform-origin:top left')}
<div style="position:absolute;right:0;top:330px;width:400px">'''+''.join(f'<div class="tile" style="margin-bottom:24px;padding:28px"><div style="font:900 64px Frau;color:{TAN}">{i}</div><div style="font:900 38px/1.15 Nunito">{a}</div><div style="font:700 28px/1.3 Nunito;color:#555;margin-top:8px">{b}</div></div>' for i,a,b in [('1','Fewer numbers','Four you act on beat forty you ignore.'),('2','Same time daily','Before the shop opens.'),('3','Pick one action','Then get on with your day.')])+'''</div></div>''',
f'''<div class="in"><div class="k">YOUR NEXT STEP</div><h2 style="margin-top:30px">Start the day <span class="o">knowing</span>, not guessing.</h2>
<div class="hand" style="margin-top:40px;transform:rotate(-2deg)">A simple morning dashboard, built from the tools you already use.</div>
<div class="tile" style="margin-top:60px;padding:50px"><div style="font:900 76px/1.05 Frau">Talk to HQ Empire</div><div style="font:900 50px/1.6 Nunito;margin-top:18px">WhatsApp +60 11 6231 1501<br>hqempireconsultancy.com</div>
<div class="b" style="margin-top:14px;color:#444">Send this to an owner who starts every day with "So, how was yesterday?"</div></div></div>''']
html=''.join(f'<div class="p">{s}<div class="foot"><span>HQ Empire</span><span>{i+1} / 5</span><span>{"Swipe" if i<4 else "Save this"}</span></div></div>' for i,s in enumerate(S))
open('s.html','w',encoding='utf-8').write(f'<meta charset="utf-8"><style>{css}</style>{html}')
