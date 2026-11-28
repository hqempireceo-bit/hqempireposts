import base64,os
NM=os.path.expanduser('~/HQEmpire/hqempireposts/toolkit/node_modules/@fontsource')
def face(f,p,w): return "@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s)}"%(f,w,base64.b64encode(open(f'{NM}/{p}/files/{p}-latin-{w}-normal.woff2','rb').read()).decode())
fonts=face('Anton','anton',400)+face('Nunito','nunito',700)+face('Nunito','nunito',900)+face('Caveat','caveat',700)
MINT,INK,LAV,WH,DEEP='#BFF0D4','#141414','#B9A6FF','#FFFFFF','#5B3FD9'
def av(t,c,s=64): return f'<span class="av" style="width:{s}px;height:{s}px;background:{c};font-size:{s*.42}px">{t}</span>'
def msg(who,col,txt,me=False,time='9:41'):
    return f'<div class="m {"me" if me else ""}">{"" if me else av(who[0],col,56)}<div class="bb"><div class="who" style="color:{col}">{"" if me else who}</div>{txt}<span class="tm">{time}</span></div></div>'
def ic(k):
    p={'bury':'<rect x="18" y="12" width="64" height="18" rx="6"/><rect x="18" y="40" width="64" height="18" rx="6"/><rect x="18" y="68" width="64" height="18" rx="6" fill="#141414"/>',
       'who':'<circle cx="38" cy="34" r="14"/><path d="M14 82c3-16 13-24 24-24s21 8 24 24"/><path d="M66 30c0-8 6-12 12-12s12 4 12 11c0 9-12 9-12 18M78 62v2"/>',
       'clock':'<circle cx="50" cy="50" r="34"/><path d="M50 30v22l14 10"/>',
       'scroll':'<rect x="26" y="8" width="48" height="84" rx="10"/><path d="M50 30v40M38 58l12 12 12-12"/>',
       'bell':'<path d="M28 66V46a22 22 0 0144 0v20l8 8H20z"/><path d="M42 84a8 8 0 0016 0"/>'}[k]
    return f'<svg viewBox="0 0 100 100" width="104" fill="none" stroke="#141414" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">{p}</svg>'
css=f'''{fonts}body{{margin:0}}.p{{width:1080px;height:1350px;position:relative;overflow:hidden;background:{MINT};color:{INK};font-family:Nunito}}
.in{{position:absolute;left:76px;right:76px;top:80px;bottom:120px}}h1{{font:400 112px/1.14 Anton;margin:0;text-transform:uppercase}}h2{{font:400 88px/1.14 Anton;margin:0;text-transform:uppercase}}
.k{{display:inline-block;font:900 30px Nunito;letter-spacing:3px;padding:12px 24px;border-radius:40px;background:{INK};color:{MINT}}}.l{{background:{LAV};padding:0 12px;box-decoration-break:clone;-webkit-box-decoration-break:clone}}
.b{{font:700 44px/1.35 Nunito}}.av{{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;color:#fff;font-weight:900;flex:none}}
.chat{{background:#F4F1EA;border:6px solid {INK};border-radius:40px;overflow:hidden;box-shadow:16px 16px 0 {INK}}}.top{{background:{INK};color:#fff;display:flex;align-items:center;gap:20px;padding:22px 30px;font:900 38px Nunito}}.top small{{display:block;font:700 24px Nunito;color:#9FD9B8}}
.m{{display:flex;gap:16px;align-items:flex-end;padding:10px 26px}}.m.me{{justify-content:flex-end}}.bb{{background:#fff;border-radius:26px;padding:16px 26px 14px;font:700 36px/1.25 Nunito;max-width:640px;position:relative}}.me .bb{{background:#D8F7C9}}.who{{font:900 24px Nunito}}.tm{{font:700 20px Nunito;color:#8a8a8a;margin-left:16px}}
.note{{position:absolute;font:700 62px/1.05 Caveat;background:{LAV};padding:26px 34px;transform:rotate(-4deg);box-shadow:10px 10px 0 {INK};border:5px solid {INK}}}
.card{{background:#fff;border:6px solid {INK};border-radius:32px;padding:36px 32px;display:flex;gap:28px;align-items:center;box-shadow:12px 12px 0 {INK};margin-top:42px}}.card b{{display:block;font:400 50px/1.05 Anton;text-transform:uppercase}}.card span{{font:700 32px/1.3 Nunito}}
.box{{width:62px;height:62px;border:6px solid {INK};border-radius:14px;flex:none;display:flex;align-items:center;justify-content:center;background:{LAV}}}
.board{{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:40px}}.col{{background:#fff;border:6px solid {INK};border-radius:28px;padding:20px;min-height:500px;box-shadow:10px 10px 0 {INK}}}.col h3{{margin:0 0 14px;font:400 40px Anton;text-transform:uppercase}}
.t{{background:#F4F1EA;border-radius:20px;padding:16px;margin-top:16px;font:900 28px/1.2 Nunito}}.t .meta{{display:flex;justify-content:space-between;align-items:center;margin-top:12px;font:700 22px Nunito;color:#555}}
.foot{{position:absolute;left:76px;right:76px;bottom:44px;display:flex;justify-content:space-between;font:900 28px Nunito}}'''
tick='<svg viewBox="0 0 40 40" width="38"><path d="M8 21l8 8 16-18" fill="none" stroke="#141414" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
S=[
f'''<div class="in"><div class="k">TEAM CHAT CHECK</div><h1 style="margin-top:34px">"Noted, boss."<br><span class="l">Then nobody</span><br>did it.</h1>
<div class="chat" style="margin-top:36px"><div class="top">{av("T",DEEP,64)}<div>Team Kedai<small>Ali, Siti, Ravi, Mei</small></div></div><div style="padding:8px 0">
{msg("You","#000","Can someone call the supplier today?",True,"9:02")}{msg("Ali","#D9412B","Noted boss",time="9:05")}{msg("Siti","#2A6FDB","Ok",time="9:06")}</div></div>
<div class="note" style="right:-10px;bottom:10px">Supplier never got a call.</div></div>''',
f'''<div class="in"><div class="k">SIGNS 1 TO 3</div><h2 style="margin-top:30px">You have outgrown <span class="l">the group</span> if...</h2>
<div class="card"><div class="box">{tick}</div>{ic("bury")}<div><b>Tasks get buried</b><span>Under stickers, voice notes and "good morning" messages.</span></div></div>
<div class="card"><div class="box">{tick}</div>{ic("who")}<div><b>Nobody owns it</b><span>Everyone read it. Everyone thought someone else had it.</span></div></div>
<div class="card"><div class="box">{tick}</div>{ic("clock")}<div><b>Deadlines live in your head</b><span>Only you know when it is due, so only you notice when it is late.</span></div></div></div>''',
f'''<div class="in"><div class="k">SIGNS 4 AND 5</div>
<div class="card" style="margin-top:40px"><div class="box">{tick}</div>{ic("scroll")}<div><b>New staff scroll for days</b><span>To learn how things are done, they dig through months of chat.</span></div></div>
<div class="card"><div class="box">{tick}</div>{ic("bell")}<div><b>You are the reminder system</b><span>Chasing every task yourself, every single day.</span></div></div>
<div style="position:relative;height:215px;margin-top:20px"><div class="note" style="left:0;top:30px;transform:rotate(-6deg)">Done yet?</div><div class="note" style="left:310px;top:110px;transform:rotate(3deg);background:#fff">Any update?</div><div class="note" style="left:640px;top:20px;transform:rotate(-2deg)">Sent it?</div></div><div style="margin-top:30px;background:{INK};color:{MINT};border-radius:36px;padding:44px 48px;box-shadow:14px 14px 0 {LAV}"><div style="font:400 74px/1.05 Anton;text-transform:uppercase">Ticked 3 or more?</div><div class="b" style="color:#fff;margin-top:14px">Your team is not lazy. Your tasks just have nowhere to live.</div></div></div>''',
f'''<div class="in"><div class="k">THE FIX</div><h2 style="margin-top:30px">Give every task <span class="l">an owner</span> and a date.</h2>
<div class="board"><div class="col"><h3>To do</h3><div class="t">Call supplier about flour<div class="meta">{av("A","#D9412B",44)}<span>Today</span></div></div><div class="t">Update menu photos<div class="meta">{av("M","#C2185B",44)}<span>Fri</span></div></div></div>
<div class="col"><h3>Doing</h3><div class="t">Restock packaging<div class="meta">{av("S","#2A6FDB",44)}<span>Thu</span></div></div><div class="t">Reply to bulk order<div class="meta">{av("R","#1E9A58",44)}<span>Today</span></div></div></div>
<div class="col" style="background:{LAV}"><h3>Done</h3><div class="t">Send weekly report<div class="meta">{av("A","#D9412B",44)}<span>Mon</span></div></div><div class="t">Fix shop signboard<div class="meta">{av("R","#1E9A58",44)}<span>Tue</span></div></div></div></div>
<div class="b" style="margin-top:36px">Keep the group for chatting. Put the work where everyone can see who, what and when.</div></div>''',
f'''<div class="in"><div class="k">YOUR NEXT STEP</div><h2 style="margin-top:30px">Stop being the <span class="l">reminder</span> for everything.</h2>
<div class="note" style="position:relative;display:inline-block;margin-top:50px;transform:rotate(-3deg)">Simple task system for your team, built around how you already work.</div>
<div style="margin-top:70px;background:#fff;border:6px solid {INK};border-radius:40px;padding:48px;box-shadow:16px 16px 0 {INK}"><div style="font:400 78px/1.05 Anton;text-transform:uppercase">Talk to HQ Empire</div>
<div style="font:900 50px/1.6 Nunito;margin-top:18px">WhatsApp +60 11 6231 1501<br>hqempireconsultancy.com</div><div class="b" style="margin-top:10px;color:#444">Send this to a boss who still says "Done yet?"</div></div></div>''']
html=''.join(f'<div class="p">{s}<div class="foot"><span>HQ Empire</span><span>{i+1} / 5</span><span>{"Swipe" if i<4 else "Save this"}</span></div></div>' for i,s in enumerate(S))
open('s.html','w',encoding='utf-8').write(f'<meta charset="utf-8"><style>{css}</style>{html}')
