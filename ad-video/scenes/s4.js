const BG=(ctx,t)=>{const{X,W,H,P}=ctx;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,"#211e45");g.addColorStop(1,"#12102a");X.fillStyle=g;X.fillRect(0,0,W,H);X.save();X.strokeStyle="rgba(255,255,255,0.045)";X.lineWidth=2;for(let y=260;y<H;y+=120){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke();}X.restore();};
const WK=(ctx,t,line,i,d=0.32)=>{const w=ctx.wordTime(line,i);return ctx.at(t,w.s-0.06,w.s-0.06+d,"expoOut");};
const TX=(ctx,s,x,y,k,o)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*60);const sc=0.95+0.05*k;X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:"center"},o));X.restore();};
const PILL=(ctx,s,x,y,k,o={})=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*40);X.font=ctx.font(o.family||"body",700,o.size||46);const w=X.measureText(s).width+64,h=(o.size||46)*1.9;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||"rgba(255,255,255,0.08)";X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,(o.size||46)*0.36,{family:o.family||"body",weight:700,size:o.size||46,color:o.color||"#f6f2ec",align:"center"});X.restore();};
const RING=(ctx,x,y,r,k,rot,label)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);X.scale(0.94+0.06*k,0.94+0.06*k);X.rotate(rot);X.setLineDash([22,16]);X.lineWidth=6;X.strokeStyle="rgba(246,242,236,0.75)";X.beginPath();X.arc(0,0,r,0,Math.PI*2);X.stroke();X.restore();if(label){ctx.text(X,label,x,y+14,{family:"body",weight:700,size:Math.round(r*0.2),color:"rgba(246,242,236,0.7)",align:"center",alpha:Math.min(1,k)});}};

MOTION.scene({ id:'s4',
  setup(ctx){ this.c=document.createElement('canvas'); this.c.width=1080; this.c.height=1920; },
  draw(t,lt,ctx){ const {X,P,at,hash01}=ctx;
    X.fillStyle='#2b2140'; X.fillRect(0,0,ctx.W,ctx.H);
    // bricks
    X.save(); for(let r=0;r<22;r++){ const y=180+r*70; const off=(r%2)*90; for(let c=-1;c<7;c++){ const x=c*180+off; const h=hash01(r,c); X.fillStyle='rgb('+Math.round(56+h*18)+','+Math.round(40+h*10)+','+Math.round(72+h*14)+')'; X.fillRect(x+4,y+4,172,62);} } X.restore();
    const s0=ctx.wordTime('l5',1).s-0.1, s1=ctx.wordTime('l5',2).e+0.1; const rk=at(t,s0,s1,'cubicInOut');
    // word on offscreen canvas, then RTL reveal mask
    const Y=this.c.getContext('2d'); Y.setTransform(1,0,0,1,0,0); Y.clearRect(0,0,1080,1920);
    ctx.text(Y,'جدار',540,980,{family:'display',size:400,color:P.acc,align:'center',stroke:{width:16,color:'#12102a'}});
    // drips
    Y.fillStyle=P.acc; for(let i=0;i<9;i++){ const x=220+hash01(i,7)*640, len=60+hash01(i,3)*220; const k=at(t,s0+0.3+hash01(i,9)*0.6,s1+0.9,'cubicOut'); Y.beginPath(); Y.roundRect(x,930,14,len*k+10,7); Y.fill(); Y.beginPath(); Y.arc(x+7,930+len*k+10,11,0,7); Y.fill(); }
    const edge=1000-920*rk;
    X.save(); X.beginPath(); X.rect(edge,0,1080-edge,1920); X.clip(); ctx.resetTransform(X); X.drawImage(this.c,0,0,X.canvas.width,X.canvas.height); X.restore();
    // spray mist at front
    if(rk>0&&rk<1){ for(let i=0;i<70;i++){ const a=hash01(i,Math.floor(t*30))*6.283, d=hash01(i+99,Math.floor(t*30))*70; X.fillStyle='rgba(255,75,43,'+(0.5*hash01(i,5))+')'; X.beginPath(); X.arc(edge+Math.cos(a)*d,830+hash01(i,1)*220+Math.sin(a)*d*0.5,2+hash01(i,2)*4,0,7); X.fill(); } }
    TX(ctx,'رسم وجرافيتي',540,360,at(lt,0.05,0.4,'expoOut'),{family:'body',weight:900,size:100,color:P.ink});
    PILL(ctx,'مخطوطة على الجدران والقماش',540,1330,WK(ctx,t,'l5',3),{size:42,bg:'rgba(18,16,42,0.85)'});
  }});
