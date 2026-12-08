import base64,os
NM=os.path.expanduser('~/HQEmpire/hqempireposts/toolkit/node_modules/@fontsource')
def face(f,p,w): return "@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s)}"%(f,w,base64.b64encode(open(f'{NM}/{p}/files/{p}-latin-{w}-normal.woff2','rb').read()).decode())
fonts=face('Frau','fraunces',900)+face('Nunito','nunito',700)+face('Nunito','nunito',900)+face('Caveat','caveat',700)+face('Anton','anton',400)
SG,SGD,CR,BE,INK,WH='#B9CDB4','#5E7A5A','#FBF6EC','#9C2F5B','#1E2A22','#FFFFFF'
def svg(body,w=110,col=INK): return f'<svg viewBox="0 0 100 100" width="{w}" fill="none" stroke="{col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">{body}</svg>'
I={'eye':'<path d="M8 50s16-26 42-26 42 26 42 26-16 26-42 26S8 50 8 50z"/><circle cx="50" cy="50" r="12"/>','cal':'<rect x="14" y="20" width="72" height="66" rx="10"/><path d="M14 40h72M34 12v16M66 12v16M36 62l10 10 20-20"/>',
'chat':'<path d="M14 20h72v48H44l-18 16V68H14z"/>','pin':'<path d="M50 88s-28-28-28-48a28 28 0 0156 0c0 20-28 48-28 48z"/><circle cx="50" cy="40" r="10"/>','tick':'<path d="M22 52l18 18 38-40"/>','cross':'<path d="M28 28l44 44M72 28L28 72"/>'}
css=f'''{fonts}body{{margin:0}}.p{{width:1080px;height:1350px;position:relative;overflow:hidden;background:{SG};color:{INK};font-family:Nunito}}
.in{{position:absolute;left:76px;right:76px;top:80px;bottom:120px}}h2{{font:900 84px/1.06 Frau;margin:0;letter-spacing:-1px}}.o{{color:{BE}}}
.k{{display:inline-block;font:900 30px Nunito;letter-spacing:3px;padding:12px 24px;border-radius:40px;background:{INK};color:{SG}}}.b{{font:700 42px/1.35 Nunito}}
.tile{{background:{CR};border-radius:36px;padding:34px;border:5px solid {INK};box-shadow:10px 10px 0 {SGD}}}.hand{{font:700 58px/1.1 Caveat;color:{BE}}}
.foot{{position:absolute;left:76px;right:76px;bottom:44px;display:flex;justify-content:space-between;font:900 28px Nunito}}
.ph{{background:{INK};border-radius:64px;padding:20px;width:420px}}.scr{{background:{CR};border-radius:48px;padding:30px 24px;min-height:640px}}
.tap{{display:flex;align-items:center;gap:18px;background:#fff;border-radius:22px;padding:20px;margin-top:16px;font:900 30px Nunito}}.n{{width:56px;height:56px;border-radius:50%;background:{BE};color:#fff;display:flex;align-items:center;justify-content:center;font:900 30px Nunito;flex:none}}
.box{{width:70px;height:70px;border:6px solid {INK};border-radius:16px;flex:none;background:#fff}}'''
phone=f'''<div class="ph"><div class="scr"><div style="font:900 26px Nunito;color:#777">11:14 PM</div><div style="font:900 40px Frau;margin-top:6px">Sample salon</div>
<div class="tap"><div class="n">1</div>Bio link opens a menu photo</div><div class="tap"><div class="n">2</div>No times, no booking</div><div class="tap"><div class="n">3</div>"DM us for slots"</div>
<div class="tap" style="background:{BE};color:#fff;justify-content:center">She closed the app</div></div></div>'''
def item(num,icon,q,tip): return f'''<div class="tile" style="display:flex;gap:28px;align-items:flex-start;margin-top:30px"><div class="box"></div><div style="flex:1"><div style="display:flex;align-items:center;gap:16px">{svg(I[icon],64,BE)}<span style="font:900 30px Nunito;color:{SGD};letter-spacing:2px">CHECK {num}</span></div><div style="font:900 46px/1.15 Frau;margin-top:10px">{q}</div><div style="font:700 30px/1.35 Nunito;color:#4a5a4c;margin-top:10px">{tip}</div></div></div>'''
S=[None,
f'''<div class="in"><div class="k">FREE WEBSITE CHECK</div><h2 style="margin-top:30px">Three taps. <span class="o">Then she gave up.</span></h2>
<div style="display:flex;gap:40px;margin-top:44px;align-items:flex-start"><div style="transform:rotate(-4deg)">{phone}</div>
<div style="flex:1;padding-top:30px"><div class="b">She was ready to book a treatment.</div><div class="b" style="margin-top:28px">She could not find a time, so she found another salon.</div><div class="hand" style="margin-top:40px">Would your page keep her?</div></div></div></div>''',
f'''<div class="in"><div class="k">CHECK YOUR OWN PAGE TONIGHT</div><h2 style="margin-top:30px">Open it on your phone <span class="o">like a stranger.</span></h2>
{item(1,'eye','Can she see your services and hours without messaging you?','A clear list of treatments and your opening hours, right on the page.')}
{item(2,'cal','Can she book or send an enquiry in under a minute?','At 11pm, "DM us" means waiting. A form or booking page means done.')}</div>''',
f'''<div class="in"><div class="k">LAST CHECK</div>
{item(3,'pin','Do the WhatsApp button and the map work with one tap?','Test both on your phone. A dead link loses the customer who was nearly at your door.')}
<div class="tile" style="margin-top:44px;background:{INK};color:{CR};box-shadow:10px 10px 0 {BE}"><div style="font:900 30px Nunito;letter-spacing:3px;color:{SG}">YOUR SCORE</div>
<div style="display:flex;gap:30px;margin-top:20px;align-items:center">{svg(I['tick'],90,SG)}<div style="font:900 40px/1.2 Frau">3 ticks: you are ready for late night customers.</div></div>
<div style="display:flex;gap:30px;margin-top:20px;align-items:center">{svg(I['cross'],90,'#F4A6C0')}<div style="font:900 40px/1.2 Frau">Any cross: customers are leaving before they book.</div></div></div></div>''',
f'''<div class="in"><div class="k">WANT A SECOND PAIR OF EYES</div><h2 style="margin-top:30px">Comment <span class="o">CHECK</span> and we will look at your page.</h2>
<div class="hand" style="margin-top:34px;transform:rotate(-2deg)">A simple booking website fixes all three.</div>
<div class="tile" style="margin-top:46px;padding:46px"><div style="font:900 40px/1.3 Nunito">Comment CONSULT or DM us CONSULT for a free 30 minute consultation.</div>
<div style="font:900 46px/1.6 Nunito;margin-top:22px;color:{BE}">WhatsApp +60 11 6231 1501<br>hqempireconsultancy.com</div></div>
<div class="b" style="margin-top:30px">Send this to a salon owner you know.</div></div>''']
html=''.join(f'<div class="p">{s}<div class="foot"><span>HQ Empire</span><span>{i+1} / 5</span><span>{"Swipe" if i<4 else "Save this"}</span></div></div>' for i,s in enumerate(S) if s)
open('s.html','w',encoding='utf-8').write(f'<meta charset="utf-8"><style>{css}</style>{html}')
