const BG=(ctx,t)=>{const{X,W,H,P}=ctx;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,"#211e45");g.addColorStop(1,"#12102a");X.fillStyle=g;X.fillRect(0,0,W,H);X.save();X.strokeStyle="rgba(255,255,255,0.045)";X.lineWidth=2;for(let y=260;y<H;y+=120){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke();}X.restore();};
const WK=(ctx,t,line,i,d=0.32)=>{const w=ctx.wordTime(line,i);return ctx.at(t,w.s-0.06,w.s-0.06+d,"expoOut");};
const TX=(ctx,s,x,y,k,o)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*60);const sc=0.95+0.05*k;X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:"center"},o));X.restore();};
const PILL=(ctx,s,x,y,k,o={})=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*40);X.font=ctx.font(o.family||"body",700,o.size||46);const w=X.measureText(s).width+64,h=(o.size||46)*1.9;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||"rgba(255,255,255,0.08)";X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,(o.size||46)*0.36,{family:o.family||"body",weight:700,size:o.size||46,color:o.color||"#f6f2ec",align:"center"});X.restore();};
const RING=(ctx,x,y,r,k,rot,label)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);X.scale(0.94+0.06*k,0.94+0.06*k);X.rotate(rot);X.setLineDash([22,16]);X.lineWidth=6;X.strokeStyle="rgba(246,242,236,0.75)";X.beginPath();X.arc(0,0,r,0,Math.PI*2);X.stroke();X.restore();if(label){ctx.text(X,label,x,y+14,{family:"body",weight:700,size:Math.round(r*0.2),color:"rgba(246,242,236,0.7)",align:"center",alpha:Math.min(1,k)});}};

MOTION.scene({ id:'s6',
  setup(ctx){ this.c=document.createElement('canvas'); this.c.width=1080; this.c.height=1920; },
  draw(t,lt,ctx){ const {X,P,at,hash01}=ctx;
    X.fillStyle='#2a1810'; X.fillRect(0,0,ctx.W,ctx.H);
    TX(ctx,'القص والنحت بالليزر',540,330,at(lt,0.05,0.4,'expoOut'),{family:'body',weight:900,size:92,color:'#f8ece0'});
    const bx=110,by=600,bw=860,bh=560;
    X.save(); X.fillStyle='rgba(0,0,0,0.35)'; X.beginPath(); X.ellipse(540,by+bh+40,470,26,0,0,7); X.fill();
    const wg=X.createLinearGradient(bx,by,bx+bw,by+bh); wg.addColorStop(0,'#e2a76d'); wg.addColorStop(1,'#b8743e'); X.fillStyle=wg; X.beginPath(); X.roundRect(bx,by,bw,bh,22); X.fill();
    X.fillStyle='#8d5428'; X.beginPath(); X.roundRect(bx,by+bh-18,bw,22,10); X.fill();
    X.strokeStyle='rgba(140,80,40,0.35)'; X.lineWidth=3; for(let i=0;i<6;i++){ X.beginPath(); for(let x=0;x<=bw;x+=20){ const y=by+60+i*90+Math.sin(x/90+i)*12; x?X.lineTo(bx+x,y):X.moveTo(bx,y);} X.stroke(); } X.restore();
    const c0=ctx.wordTime('l7',0).s-0.05, c1=ctx.wordTime('l7',1).s-0.05, e1=ctx.wordTime('l7',2).e+0.2;
    const ck=at(t,c0,c1,'cubicInOut'); let tip=null;
    const rp=[[bx+bw-70,by+60],[bx+70,by+60],[bx+70,by+bh-80],[bx+bw-70,by+bh-80],[bx+bw-70,by+60]];
    if(ck>0) tip=ctx.drawPath(X,rp,ck,{width:6,color:'#5a2d10',cap:'round'});
    // engraving revealed RTL
    const ek=at(t,c1,e1,'cubicInOut');
    const Y=this.c.getContext('2d'); Y.setTransform(1,0,0,1,0,0); Y.clearRect(0,0,1080,1920);
    ctx.text(Y,'الحرف',540,by+bh/2+80,{family:'Aref Ruqaa',weight:700,size:250,color:'#5a2d10',align:'center'});
    const ex=bx+bw-90-(bw-180)*ek;
    if(ek>0){ X.save(); X.beginPath(); X.rect(ex,0,1080-ex,1920); X.clip(); ctx.resetTransform(X); X.drawImage(this.c,0,0,X.canvas.width,X.canvas.height); X.restore(); if(ek<1) tip=[ex,by+bh/2+20+Math.sin(t*40)*60]; }
    const active=(ck>0&&ck<1)||(ek>0&&ek<1);
    const hx=tip?tip[0]:bx+bw-70;
    // head + beam
    X.save(); X.fillStyle='#2c2a52'; X.beginPath(); X.roundRect(hx-45,440,90,70,12); X.fill(); X.fillStyle='#3d3a6d'; X.fillRect(hx-15,510,30,24);
    if(active&&tip){ X.strokeStyle=P.acc; X.lineWidth=5; X.beginPath(); X.moveTo(hx,534); X.lineTo(tip[0],tip[1]); X.stroke(); X.fillStyle='#ffd2c6'; X.beginPath(); X.arc(tip[0],tip[1],12,0,7); X.fill(); X.fillStyle='#fff'; X.beginPath(); X.arc(tip[0],tip[1],5,0,7); X.fill();
      for(let i=0;i<16;i++){ const ph=ctx.fract(t*3+i/16), a=-Math.PI*hash01(i,4); X.fillStyle='rgba(255,'+Math.round(150+100*hash01(i,8))+',90,'+(1-ph)+')'; X.beginPath(); X.arc(tip[0]+Math.cos(a)*ph*90,tip[1]+Math.sin(a)*ph*90+ph*ph*60,3,0,7); X.fill(); } }
    X.restore();
    const wk=WK(ctx,t,'l7',4), ak=WK(ctx,t,'l7',5);
    PILL(ctx,'خشب وMDF',700,1330,wk,{bg:'#e0a66c',color:'#2a1810'});
    PILL(ctx,'أكريليك',380,1330,ak,{bg:'#d7e9f2',color:'#2a1810'});
  }});
