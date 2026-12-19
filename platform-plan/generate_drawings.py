import math, sys, random
LANG=sys.argv[1]; AR=LANG=="ar"
W,L,H=1030,850,100
TC=9; TT=18; TB=12          # side cladding, top, bottom thickness (mm)
B=45; FH=H-TT-TB            # frame 45 x 70
WI,LI=W-2*TC,L-2*TC         # inner 1012 x 832
GAP=(WI-4*B)/3
JX=[0,B+GAP,2*(B+GAP),WI-B]
def cm(mm): v=mm/10; return f"{v:.1f}".rstrip('0').rstrip('.')
def tr(ar,en): return ar if AR else en
NUM_AR="٠١٢٣٤٥٦٧٨٩"
def n(i): return NUM_AR[i] if AR else str(i)

out=[]
def a(s): out.append(s)
def text(x,y,s,size=3,align="middle",cls="t",rot=None):
    # align is VISUAL: left / right / middle
    if align=="middle": anc="middle"
    elif AR: anc="end" if align=="left" else "start"
    else: anc="start" if align=="left" else "end"
    t=f' transform="rotate({rot} {x:.2f} {y:.2f})"' if rot else ''
    a(f'<text x="{x:.2f}" y="{y:.2f}" font-size="{size}" text-anchor="{anc}" class="{cls}"{t}>{s}</text>')
def line(x1,y1,x2,y2,cls="th"): a(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" class="{cls}"/>')
def rect(x,y,w,h,cls): a(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" class="{cls}"/>')
def arrow(x1,y1,x2,y2): a(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" class="dl" marker-start="url(#ar)" marker-end="url(#ar)"/>')
def dimh(x1,x2,y,ext,lab,size=2.5):
    line(x1,ext,x1,y+1.2,"dl"); line(x2,ext,x2,y+1.2,"dl"); arrow(x1,y,x2,y); text((x1+x2)/2,y-0.9,lab,size,cls="d")
def dimv(y1,y2,x,ext,lab,size=2.5):
    e=x-1.2 if x<ext else x+1.2
    line(ext,y1,e,y1,"dl"); line(ext,y2,e,y2,"dl"); arrow(x,y1,x,y2); text(x-0.9,(y1+y2)/2,lab,size,cls="d",rot=-90)
def leader(x1,y1,x2,y2,s,size=2.2,align="left"):
    line(x1,y1,x2,y2,"dl"); text(x2+(0.8 if align=="left" else -0.8),y2+0.8,s,size,align=align)
def title(x,y,s,sub): text(x,y,s,4,cls="h"); text(x,y+4.5,sub,2.6,cls="s")

DEFS='''<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,2 L10,5 L0,8 z" fill="#1d3557"/></marker>
<pattern id="hatch" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.5" stroke="#b58c55" stroke-width="0.35"/></pattern>
<linearGradient id="gtop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8ebcf"/><stop offset="1" stop-color="#ecd3a2"/></linearGradient>
<linearGradient id="gfront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcb27a"/><stop offset="1" stop-color="#c3935a"/></linearGradient>
<linearGradient id="gside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79a62"/><stop offset="1" stop-color="#a87a43"/></linearGradient></defs>
<style>
text{font-family:"DejaVu Sans",sans-serif;direction:%s}
.t{fill:#222}.h{fill:#1d3557;font-weight:bold}.s{fill:#666}.d{fill:#1d3557}
.th{stroke:#222;stroke-width:0.35;fill:none}.dl{stroke:#1d3557;stroke-width:0.18;fill:none}
.ply{fill:#f3e2c0;stroke:#222;stroke-width:0.35}.frm{fill:#d9a96a;stroke:#222;stroke-width:0.3}
.cld{fill:#c9955a;stroke:#222;stroke-width:0.3}.bot{fill:#ebe5d8;stroke:#222;stroke-width:0.3}
.hid{fill:none;stroke:#555;stroke-width:0.25;stroke-dasharray:1.5 1}
.frame{fill:none;stroke:#1d3557;stroke-width:0.6}
</style>'''%("rtl" if AR else "ltr")
def page_open():
    a('<svg xmlns="http://www.w3.org/2000/svg" width="420mm" height="297mm" viewBox="0 0 420 297">'); a(DEFS); rect(6,6,408,285,"frame")
def header(t,sub):
    x=408 if AR else 14
    text(x,17,t,7,align="right" if AR else "left",cls="h"); text(x,24,sub,3.2,align="right" if AR else "left",cls="s"); line(12,28,408,28,"dl")
def titleblock(l2,l3):
    rect(12,270,140,17,"th"); x=146 if AR else 16; al="right" if AR else "left"
    text(x,275,tr("المشروع: منصة خشبية مقفلة 103 × 85 × 10 سم","Project: Closed wooden platform 103 × 85 × 10 cm"),2.8,align=al,cls="h")
    text(x,280,l2,2.5,align=al); text(x,285,l3,2.5,align=al,cls="s")

# ---------- iso helpers
c30,s30=math.cos(math.radians(30)),math.sin(math.radians(30))
ISO={"s":0.07,"x":0,"y":0}
def P(x,y,z): return (ISO["x"]+(x-y)*c30*ISO["s"], ISO["y"]+(x+y)*s30*ISO["s"]-z*ISO["s"])
def poly(pts,fill,sw=0.2,extra=""):
    a('<polygon points="'+" ".join(f"{p[0]:.2f},{p[1]:.2f}" for p in pts)+f'" fill="{fill}" stroke="#2b1d0e" stroke-width="{sw}" stroke-linejoin="round" {extra}/>')
def box(x,y,z,dx,dy,dz,top,side,front=None):
    X,Y,Z=x+dx,y+dy,z+dz
    poly([P(x,Y,z),P(X,Y,z),P(X,Y,Z),P(x,Y,Z)],front or side)
    poly([P(X,y,z),P(X,Y,z),P(X,Y,Z),P(X,y,Z)],side)
    poly([P(x,y,Z),P(X,y,Z),P(X,Y,Z),P(x,Y,Z)],top)
def iline(p1,p2,cls="hid"):
    q1=P(*p1);q2=P(*p2); a(f'<line x1="{q1[0]:.2f}" y1="{q1[1]:.2f}" x2="{q2[0]:.2f}" y2="{q2[1]:.2f}" class="{cls}"/>')
def final_shape(fs=2.4,big=False):
    sw=0.25 if big else 0.12
    poly([P(-20,30,0),P(W+40,30,0),P(W+60,L+60,0),P(20,L+60,0)],"#000",0,'opacity="0.10"')
    poly([P(W,0,0),P(W,L,0),P(W,L,H),P(W,0,H)],"url(#gside)")       # right: D + end of C
    poly([P(0,L,0),P(W,L,0),P(W,L,H),P(0,L,H)],"url(#gfront)")      # front: C
    poly([P(0,0,H),P(W,0,H),P(W,L,H),P(0,L,H)],"#d6aa70",0.3)          # top incl. cladding edges
    poly([P(TC,TC,H),P(W-TC,TC,H),P(W-TC,L-TC,H),P(TC,L-TC,H)],"url(#gtop)",sw)  # top panel
    iline((W,L-TC,0),(W,L-TC,H),"th"); iline((W,TC,0),(W,TC,H),"th")
    random.seed(4)
    for i in range(1,26):
        y=TC+i*LI/26+random.uniform(-8,8); x1=random.uniform(30,140); x2=W-random.uniform(30,140)
        q1=P(x1,y,H);q2=P(x2,y,H); a(f'<line x1="{q1[0]:.2f}" y1="{q1[1]:.2f}" x2="{q2[0]:.2f}" y2="{q2[1]:.2f}" stroke="#c9a36b" stroke-width="{sw}" opacity="0.55"/>')
    for k in range(3):
        p=P(random.uniform(150,W-150),random.uniform(150,L-150),H)
        a(f'<ellipse cx="{p[0]:.2f}" cy="{p[1]:.2f}" rx="{70*ISO["s"]:.2f}" ry="{18*ISO["s"]:.2f}" fill="none" stroke="#b98d55" stroke-width="{sw}" opacity="0.5" transform="rotate(30 {p[0]:.2f} {p[1]:.2f})"/>')
    for u,v in [((0,L,H),(W,L,H)),((W,0,H),(W,L,H))]:
        q1=P(*u);q2=P(*v); a(f'<line x1="{q1[0]:.2f}" y1="{q1[1]:.2f}" x2="{q2[0]:.2f}" y2="{q2[1]:.2f}" stroke="#fff3da" stroke-width="{sw*2.4}"/>')
    off=90 if big else 120
    def idim(p1,p2,lab,ang,dx,dy):
        q1=P(*p1);q2=P(*p2); arrow(q1[0],q1[1],q2[0],q2[1]); text((q1[0]+q2[0])/2+dx,(q1[1]+q2[1])/2+dy,lab,fs,cls="d",rot=ang)
    idim((0,L+off,0),(W,L+off,0),tr("103 سم","103 cm"),30,-1.2,fs+0.3)
    idim((W+off,0,0),(W+off,L,0),tr("85 سم","85 cm"),-30,1.2,fs+0.3)
    q=P(0,L,0);q2=P(0,L,H);x=q[0]-6
    for qq in (q,q2): line(qq[0]-1,qq[1],x-1,qq[1],"dl")
    arrow(x,q[1],x,q2[1]); text(x-1.5,(q[1]+q2[1])/2+1,tr("10 سم","10 cm"),fs,cls="d",align="right" if not AR else "left") if False else None
    a(f'<text x="{x-1.5:.2f}" y="{(q[1]+q2[1])/2+1:.2f}" font-size="{fs}" text-anchor="{"start" if AR else "end"}" class="d">{tr("10 سم","10 cm")}</text>')

# =================== SHEET 1
page_open()
header(tr("مخطط تنفيذي — منصة خشبية مقفلة","SHOP DRAWING — CLOSED WOODEN PLATFORM"),
       tr("صندوق مقفل من الأعلى والأسفل والجوانب   |   الأبعاد الخارجية: الطول 85 × العرض 103 × الارتفاع 10 سم   |   الأبعاد بالسنتيمتر",
          "Fully enclosed box: top, bottom and all sides   |   Outer size: Length 85 × Width 103 × Height 10 cm   |   Dimensions in cm"))
S=0.1
colR,colM,colL=292,160,78
num={"R":1,"M":2,"L":3} if AR else {"L":1,"M":2,"R":3}
num2={"R":4,"M":5,"L":6} if AR else {"L":4,"M":5,"R":6}
# --- top view (R)
ox,oy=colR,48
title(ox+W*S/2,36,f'{n(num["R"])}) '+tr("المسقط العلوي","TOP VIEW"),tr("مقياس 1:10","Scale 1:10"))
rect(ox,oy,W*S,L*S,"cld"); rect(ox+TC*S,oy+TC*S,WI*S,LI*S,"ply")
for x in JX: rect(ox+(TC+x)*S,oy+(TC+B)*S,B*S,(LI-2*B)*S,"hid")
rect(ox+TC*S,oy+TC*S,WI*S,B*S,"hid"); rect(ox+TC*S,oy+(L-TC-B)*S,WI*S,B*S,"hid")
text(ox+W*S/2,oy+L*S/2-2,tr("السطح P: أبلكاش 1.8","Deck P: plywood 1.8"),2.6)
text(ox+W*S/2,oy+L*S/2+2,tr("المتقطع = الهيكل الداخلي","Dashed = internal frame"),2.2,cls="s")
dimh(ox,ox+W*S,oy+L*S+7,oy+L*S,tr("103 (العرض)","103 (WIDTH)"))
dimv(oy,oy+L*S,ox-6,ox,tr("85 (الطول)","85 (LENGTH)"))
leader(ox+W*S-0.4,oy+0.4,ox+W*S-3,oy-4,tr("لوح جانبي 0.9","Side panel 0.9"),2.1,align="right")
# --- frame plan (M)
ox2,oy2=colM,48
title(ox2+W*S/2,36,f'{n(num["M"])}) '+tr("مسقط الهيكل (بدون السطح)","FRAME PLAN (DECK REMOVED)"),tr("مقياس 1:10","Scale 1:10"))
rect(ox2,oy2,W*S,L*S,"cld"); rect(ox2+TC*S,oy2+TC*S,WI*S,LI*S,"bot")
rect(ox2+TC*S,oy2+TC*S,WI*S,B*S,"frm"); rect(ox2+TC*S,oy2+(L-TC-B)*S,WI*S,B*S,"frm")
for x in JX: rect(ox2+(TC+x)*S,oy2+(TC+B)*S,B*S,(LI-2*B)*S,"frm")
text(ox2+W*S/2,oy2+(TC+B/2)*S+1,"A",2.4); text(ox2+W*S/2,oy2+(L-TC-B/2)*S+1,"A",2.4)
for x in JX: text(ox2+(TC+x+B/2)*S,oy2+L*S/2-3,"B",2.4)
for i in range(3): text(ox2+(TC+JX[i]+B+GAP/2)*S,oy2+L*S/2+1,tr("قاع Q","Bottom Q"),2,cls="s")
text(ox2+W*S/2,oy2-0.6,"C",2.2); text(ox2-1.5,oy2+L*S/2,"D",2.2)
yy=oy2+L*S+6
for i in range(3): dimh(ox2+(TC+JX[i]+B)*S,ox2+(TC+JX[i+1])*S,yy,oy2+L*S,cm(GAP),2.2)
dimh(ox2+TC*S,ox2+(TC+WI)*S,yy+6,oy2+L*S,cm(WI)+tr(" (داخلي)"," (inner)"),2.2)
dimh(ox2,ox2+W*S,yy+12,oy2+L*S,"103",2.4)
dimv(oy2+(TC+B)*S,oy2+(L-TC-B)*S,ox2-6,ox2,cm(LI-2*B)+tr(" (طول B)"," (length B)"),2.2)
# --- finished iso (L)
title(colL,36,f'{n(num["L"])}) '+tr("الشكل النهائي (صندوق مقفل)","FINISHED SHAPE (CLOSED BOX)"),tr("بعد التجميع — للتوضيح","Assembled — for reference"))
ISO.update(s=0.068,x=80,y=62); final_shape(2.4)
# --- front elevation (R)
fy=172
title(ox+W*S/2,160,f'{n(num2["R"])}) '+tr("الواجهة الأمامية","FRONT ELEVATION"),tr("مقياس 1:10","Scale 1:10"))
rect(ox,fy,W*S,H*S,"cld")
line(ox+TC*S,fy+(H-TB)*S,ox+(W-TC)*S,fy+(H-TB)*S,"hid"); line(ox+TC*S,fy+TT*S,ox+(W-TC)*S,fy+TT*S,"hid")
dimh(ox,ox+W*S,fy+H*S+6,fy+H*S,"103"); dimv(fy,fy+H*S,ox-5,ox,"10",2.3)
text(ox+W*S/2,fy+H*S/2+1,tr("لوح جانبي C (مقفل)","Side panel C (closed)"),2.2)
# --- side elevation (M)
sx=ox2+(W-L)*S/2
title(ox2+W*S/2,160,f'{n(num2["M"])}) '+tr("الواجهة الجانبية","SIDE ELEVATION"),tr("مقياس 1:10","Scale 1:10"))
rect(sx,fy,L*S,H*S,"cld"); line(sx+TC*S,fy,sx+TC*S,fy+H*S); line(sx+(L-TC)*S,fy,sx+(L-TC)*S,fy+H*S)
dimh(sx,sx+L*S,fy+H*S+6,fy+H*S,"85"); dimv(fy,fy+H*S,sx-5,sx,"10",2.3)
text(sx+L*S/2,fy+H*S/2+1,tr("لوح جانبي D","Side panel D"),2.2)
# --- section (L)
title(colL,160,f'{n(num2["L"])}) '+tr("مقطع تفصيلي عند الحافة","EDGE SECTION DETAIL"),tr("مقياس 1:2.5","Scale 1:2.5"))
D=0.4; dx,dy=52,172; ww=95
rect(dx,dy,TC*D,H*D,"cld")
rect(dx+TC*D,dy,(ww-TC)*D,TT*D,"ply"); a(f'<rect x="{dx+TC*D:.2f}" y="{dy:.2f}" width="{(ww-TC)*D:.2f}" height="{TT*D:.2f}" fill="url(#hatch)"/>')
rect(dx+TC*D,dy+TT*D,B*D,FH*D,"frm")
rect(dx+TC*D,dy+(H-TB)*D,(ww-TC)*D,TB*D,"bot"); a(f'<rect x="{dx+TC*D:.2f}" y="{dy+(H-TB)*D:.2f}" width="{(ww-TC)*D:.2f}" height="{TB*D:.2f}" fill="url(#hatch)"/>')
bx=dx+ww*D; a(f'<line x1="{bx:.2f}" y1="{dy-2:.2f}" x2="{bx:.2f}" y2="{dy+H*D+2:.2f}" stroke="#222" stroke-width="0.3" stroke-dasharray="3 1 0.5 1"/>')
dimv(dy,dy+TT*D,dx-4,dx,"1.8",2); dimv(dy+TT*D,dy+(H-TB)*D,dx-4,dx,cm(FH),2); dimv(dy+(H-TB)*D,dy+H*D,dx-4,dx,"1.2",2)
dimh(dx,dx+TC*D,dy+H*D+4,dy+H*D,"0.9",1.9); dimh(dx+TC*D,dx+(TC+B)*D,dy+H*D+4,dy+H*D,"4.5",1.9)
lx=bx+2
leader(dx+60*D,dy+TT*D/2,lx+4,dy+1,tr("P سطح أبلكاش 1.8","P deck plywood 1.8"),1.9)
leader(dx+(TC+B/2)*D,dy+H*D/2,lx+4,dy+H*D/2,tr("A/B هيكل 4.5×7","A/B frame 4.5×7"),1.9)
leader(dx+60*D,dy+(H-TB/2)*D,lx+4,dy+H*D-1,tr("Q قاع أبلكاش 1.2","Q bottom plywood 1.2"),1.9)
leader(dx+TC*D/2,dy+H*D*0.3,dx-10,dy-6,tr("C/D لوح جانبي 0.9","C/D side panel 0.9"),1.9,align="right")
# --- cutting list
ty=222; tx0,tx1=240,408
text(tx1 if AR else tx0,ty,tr("جدول القطع والمواد","CUTTING LIST & MATERIALS"),4,align="right" if AR else "left",cls="h")
cols=[408,395,338,318,283,240] if AR else [240,253,310,330,365,408]
heads=[tr("الرمز","Mark"),tr("الوصف","Description"),tr("العدد","Qty"),tr("المقاس (سم)","Size (cm)"),tr("السماكة/المقطع","Thick./Section")]
rows=[["P",tr("السطح العلوي — أبلكاش","Top deck — plywood"),"1",f"{cm(WI)} × {cm(LI)}","1.8"],
      ["Q",tr("القاع السفلي — أبلكاش","Bottom — plywood"),"1",f"{cm(WI)} × {cm(LI)}","1.2"],
      ["A",tr("عارضة طولية للهيكل","Frame long rail"),"2",cm(WI),"4.5 × 7"],
      ["B",tr("عارضة عرضية (طرفين + وسط)","Cross joist (2 ends + 2 mid)"),"4",cm(LI-2*B),"4.5 × 7"],
      ["C",tr("لوح جانبي طويل — أبلكاش","Long side panel — plywood"),"2","103 × 10","0.9"],
      ["D",tr("لوح جانبي قصير — أبلكاش","Short side panel — plywood"),"2",f"{cm(LI)} × 10","0.9"]]
rh=5.6; y=ty+3
rect(tx0,y,tx1-tx0,rh,"ply")
for r in [heads]+rows:
    for i,c in enumerate(r): text((cols[i]+cols[i+1])/2,y+3.9,c,2.35 if r is not heads else 2.4,cls="h" if r is heads else "t")
    y+=rh
for k in range(len(rows)+2): line(tx0,ty+3+k*rh,tx1,ty+3+k*rh,"th")
for c in cols: line(c,ty+3,c,y,"th")
fx=tx1 if AR else tx0; fa="right" if AR else "left"
text(fx,y+5,tr("مثبتات: براغي 5×70 مم للهيكل (2 لكل وصلة)، براغي 3.5×40 للسطح و3.5×30 للقاع كل 20 سم،",
               "Fixings: 5×70 mm screws for frame (2 per joint), 3.5×40 deck / 3.5×30 bottom screws @ 20 cm,"),2.3,align=fa)
text(fx,y+9.5,tr("مسامير دبوس 30 مم + غراء للألواح الجانبية. اختياري: لباد أسفل القاع.",
               "30 mm brad nails + glue for side panels. Optional: felt pads under the bottom."),2.3,align=fa)
# --- notes
nx=228 if AR else 104; na="right" if AR else "left"
text(nx,ty,tr("ملاحظات للنجار","NOTES FOR THE CARPENTER"),4,align=na,cls="h")
notes=tr(["١. المنصة صندوق مقفل بالكامل: سطح P + قاع Q + أربعة ألواح جانبية C و D.",
          "٢. الارتفاع 10 = سطح 1.8 + هيكل 7 + قاع 1.2 (الألواح الجانبية بارتفاع 10 كامل).",
          "٣. المقاس الخارجي 103 × 85 يشمل الألواح الجانبية (0.9 من كل جهة).",
          "٤. يُجمَّع الهيكل A+B ثم يُثبَّت القاع Q ثم السطح P بالغراء والبراغي.",
          "٥. الألواح C بطول 103 كامل، والألواح D بينها (83.2)، وحوافها العليا",
          "    مستوية مع السطح. توزيع العوارض B بمسافات متساوية (27.7 صافي).",
          "٦. معجون لفتحات المسامير، صنفرة، تدوير الحواف ~3 مم، ثم ورنيش أو دهان.",
          "٧. خشب جاف ومستقيم، والتأكد من تعامد الزوايا واستواء الصندوق."],
         ["1. The platform is a fully closed box: deck P + bottom Q + four side panels C & D.",
          "2. Height 10 = deck 1.8 + frame 7 + bottom 1.2 (side panels are full 10 high).",
          "3. Outer size 103 × 85 includes the side panels (0.9 on each side).",
          "4. Build frame A+B, fix bottom Q, then deck P with glue and screws.",
          "5. Panels C run the full 103; panels D fit between them (83.2); top edges",
          "    flush with the deck. Space joists B equally (27.7 clear).",
          "6. Fill nail holes, sand, round edges approx. 3 mm, then varnish or paint.",
          "7. Use dry, straight timber; check the box is square and flat."])
for i,s_ in enumerate(notes): text(nx,ty+7+i*5.1,s_,2.45,align=na)
titleblock(tr("المواد: أبلكاش للسطح والقاع والجوانب + خشب طبيعي للهيكل","Materials: plywood deck, bottom & sides + solid timber frame"),
           tr("التاريخ: 2026/12/19  ·  اللوحة 1 من 2  ·  ورق A3","Date: 2026-12-19  ·  Sheet 1 of 2  ·  Paper A3"))
a('</svg>'); page1="\n".join(out); out.clear()

# =================== SHEET 2
page_open()
header(tr("الشكل النهائي — منصة خشبية مقفلة","FINISHED SHAPE — CLOSED WOODEN PLATFORM"),
       tr("مقفلة من الأعلى والأسفل وجميع الجوانب   |   الأبعاد: 103 × 85 × 10 سم","Closed on top, bottom and all sides   |   Size: 103 × 85 × 10 cm"))
ISO.update(s=0.145,x=262,y=72)
text(262,42,tr("المنصة بعد التجميع والتشطيب","Platform after assembly and finishing"),4.2,cls="h")
final_shape(3.6,big=True)
q=P(W*0.55,L*0.4,H); leader(q[0],q[1],q[0]+40,q[1]-30,tr("سطح أبلكاش 1.8 سم — مصنفر ومدوّر الحواف","1.8 cm plywood deck — sanded, rounded edges"),3)
q=P(W,L*0.75,H/2); leader(q[0],q[1],q[0]+8,q[1]+34,tr("جوانب مقفلة بألواح أبلكاش 0.9 سم","Sides closed with 0.9 cm plywood panels"),3,align="right")
q=P(W*0.3,L,H/2); line(q[0],q[1],q[0]-10,q[1]+55,"dl"); text(q[0]-10,q[1]+59,tr("قاع مقفل أبلكاش 1.2 سم (من الأسفل)","Closed bottom: 1.2 cm plywood (underside)"),3)
# exploded
ISO.update(s=0.055,x=78,y=152)
text(78,104,tr("طريقة التركيب (منظر مفكك)","Assembly (exploded view)"),3.8,cls="h")
Zf,Zt,PO=230,520,180
box(0,-PO,0,W,TC,H,"#d6aa70","#b98443","url(#gfront)")          # back C pulled
box(-PO,TC,0,TC,LI,H,"#d6aa70","#b98443")                         # left D pulled
box(TC,TC,0,WI,LI,TB,"#ebe5d8","#cfc6b4")                          # Q bottom
parts=[(TC,TC,Zf,WI,B,FH)]+[(TC+x,TC+B,Zf,B,LI-2*B,FH) for x in JX]+[(TC,L-TC-B,Zf,WI,B,FH)]
for p in sorted(parts,key=lambda p:(p[1]+p[4]/2)+(p[0]+p[3]/2)*1e-4): box(*p,"#e7bf85","#c58f4f")
box(TC,TC,Zt,WI,LI,TT,"#f6e7c8","#dcc394")                         # P top
for (x,y) in [(TC,TC),(W-TC,TC),(W-TC,L-TC),(TC,L-TC)]:
    iline((x,y,TB),(x,y,Zf)); iline((x,y,Zf+FH),(x,y,Zt))
box(W-TC+PO,TC,0,TC,LI,H,"#d6aa70","#b98443")                      # right D pulled
box(0,L-TC+PO,0,W,TC,H,"#d6aa70","#b98443","url(#gfront)")         # front C pulled
for p1,p2 in [((W,L/2,H/2),(W-TC+PO,L/2,H/2)),((W/2,L,H/2),(W/2,L-TC+PO,H/2)),((0,L/2,H/2),(-PO+TC,L/2,H/2)),((W/2,0,H/2),(W/2,-PO+TC,H/2))]: iline(p1,p2)
def lab(p,s,dx=0,dy=0,size=2.8): q=P(*p); text(q[0]+dx,q[1]+dy,s,size,cls="h")
lab((W/2,L/2,Zt+TT),"P",0,1); lab((W-TC,L/2,Zf+FH),"A / B",9,2)
lab((W-TC,L-TC,TB),"Q",3,3); lab((W/2,L+PO,H),"C",0,-1.5); lab((W+PO,L/2,H),"D",2.5,-1.5)
lab((W/2,-PO,H),"C",0,-1.5); lab((-PO,L/2,H),"D",-2.5,-1.5)
steps=tr(["خطوات التنفيذ:","١. تجميع الهيكل: العارضتان A مع العوارض B الأربع.","٢. تثبيت القاع Q أسفل الهيكل (غراء + براغي كل 20 سم).",
          "٣. تثبيت السطح P أعلى الهيكل بنفس الطريقة.","٤. تركيب الألواح الطويلة C ثم القصيرة D بينها (غراء + مسامير).",
          "٥. معجون، صنفرة، تدوير الحواف، ثم التشطيب."],
         ["Assembly steps:","1. Build the frame: rails A with the four joists B.","2. Fix bottom Q under the frame (glue + screws @ 20 cm).",
          "3. Fix deck P on top of the frame the same way.","4. Fit long panels C, then short panels D between them (glue + nails).",
          "5. Fill, sand, round the edges, then apply finish."])
sxp=148 if AR else 16
for i,st in enumerate(steps): text(sxp,224+i*6.6,st,3 if i else 3.6,align="right" if AR else "left",cls="h" if i==0 else "t")
titleblock(tr("اللوحة 2 من 2 — الشكل النهائي وطريقة التركيب","Sheet 2 of 2 — Finished shape & assembly"),
           tr("التاريخ: 2026/12/19  ·  ورق A3","Date: 2026-12-19  ·  Paper A3"))
a('</svg>'); page2="\n".join(out)
base="/workspace/soloproject-2024/platform-plan/"+("" if AR else "en/")
open(base+("plan.svg" if AR else "plan-en.svg"),"w").write(page1)
open(base+("final-shape.svg" if AR else "final-shape-en.svg"),"w").write(page2)
open(f"/tmp/claude-0/s/616175327320/scratchpad/box_{LANG}.html","w").write(
 f'<!DOCTYPE html><html lang="{LANG}"><head><meta charset="utf-8"><style>@page{{size:A3 landscape;margin:0}}body{{margin:0}}svg{{display:block;page-break-after:always}}</style></head><body>'+page1+page2+'</body></html>')
