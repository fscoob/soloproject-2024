const BG=(ctx,t)=>{const{X,W,H,P}=ctx;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,"#211e45");g.addColorStop(1,"#12102a");X.fillStyle=g;X.fillRect(0,0,W,H);X.save();X.strokeStyle="rgba(255,255,255,0.045)";X.lineWidth=2;for(let y=260;y<H;y+=120){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke();}X.restore();};
const WK=(ctx,t,line,i,d=0.32)=>{const w=ctx.wordTime(line,i);return ctx.at(t,w.s-0.06,w.s-0.06+d,"expoOut");};
const TX=(ctx,s,x,y,k,o)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*60);const sc=0.95+0.05*k;X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:"center"},o));X.restore();};
const PILL=(ctx,s,x,y,k,o={})=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*40);X.font=ctx.font(o.family||"body",700,o.size||46);const w=X.measureText(s).width+64,h=(o.size||46)*1.9;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||"rgba(255,255,255,0.08)";X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,(o.size||46)*0.36,{family:o.family||"body",weight:700,size:o.size||46,color:o.color||"#f6f2ec",align:"center"});X.restore();};
const RING=(ctx,x,y,r,k,rot,label)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);X.scale(0.94+0.06*k,0.94+0.06*k);X.rotate(rot);X.setLineDash([22,16]);X.lineWidth=6;X.strokeStyle="rgba(246,242,236,0.75)";X.beginPath();X.arc(0,0,r,0,Math.PI*2);X.stroke();X.restore();if(label){ctx.text(X,label,x,y+14,{family:"body",weight:700,size:Math.round(r*0.2),color:"rgba(246,242,236,0.7)",align:"center",alpha:Math.min(1,k)});}};

MOTION.scene({ id:'s2',
  draw(t,lt,ctx){ const {X,P,at}=ctx; BG(ctx,t);
    TX(ctx,'تصميم الشعارات',540,360,WK(ctx,t,'l2',0),{family:'body',weight:900,size:104,color:P.ink});
    // construction guides
    const cx=540,cy=930; X.save(); X.lineWidth=3;
    const circ=[[300,0.0],[185,0.15],[115,0.3],[300*0.618,0.45]];
    circ.forEach(([r,d],i)=>{const k=at(lt,0.15+d,0.95+d,'cubicInOut'); if(k<=0)return; X.strokeStyle=i==3?'rgba(255,75,43,0.8)':'rgba(155,151,184,0.55)'; X.beginPath(); X.arc(cx+(i==3?-60:0),cy+(i==2?-80:0),r,-Math.PI/2,-Math.PI/2+Math.PI*2*k); X.stroke();});
    const gk=at(lt,0.1,0.8,'cubicOut'); X.strokeStyle='rgba(155,151,184,0.35)'; X.setLineDash([10,12]);
    X.beginPath(); X.moveTo(cx-420*gk,cy); X.lineTo(cx+420*gk,cy); X.moveTo(cx,cy-420*gk); X.lineTo(cx,cy+420*gk); X.stroke(); X.restore();
    RING(ctx,cx,cy,150,at(lt,0.5,0.9,'expoOut'),-lt*0.3,'شعارك');
    // idea -> file
    const ik=WK(ctx,t,'l2',3); PILL(ctx,'الفكرة',cx,1330,ik*(1-WK(ctx,t,'l2',5)),{line:'#9b97b8'});
    ['PNG','SVG','PDF'].forEach((s,i)=>{const w=ctx.wordTime('l2',5).s; PILL(ctx,s,[760,540,320][i],1330,at(t,w-0.05+i*0.07,w+0.27+i*0.07,'expoOut'),{family:'num',bg:i==1?'#ff4b2b':'rgba(255,255,255,0.1)'});});
  }});
