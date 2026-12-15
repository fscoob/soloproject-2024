const BG=(ctx,t)=>{const{X,W,H,P}=ctx;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,"#211e45");g.addColorStop(1,"#12102a");X.fillStyle=g;X.fillRect(0,0,W,H);X.save();X.strokeStyle="rgba(255,255,255,0.045)";X.lineWidth=2;for(let y=260;y<H;y+=120){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke();}X.restore();};
const WK=(ctx,t,line,i,d=0.32)=>{const w=ctx.wordTime(line,i);return ctx.at(t,w.s-0.06,w.s-0.06+d,"expoOut");};
const TX=(ctx,s,x,y,k,o)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*60);const sc=0.95+0.05*k;X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:"center"},o));X.restore();};
const PILL=(ctx,s,x,y,k,o={})=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*40);X.font=ctx.font(o.family||"body",700,o.size||46);const w=X.measureText(s).width+64,h=(o.size||46)*1.9;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||"rgba(255,255,255,0.08)";X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,(o.size||46)*0.36,{family:o.family||"body",weight:700,size:o.size||46,color:o.color||"#f6f2ec",align:"center"});X.restore();};
const RING=(ctx,x,y,r,k,rot,label)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);X.scale(0.94+0.06*k,0.94+0.06*k);X.rotate(rot);X.setLineDash([22,16]);X.lineWidth=6;X.strokeStyle="rgba(246,242,236,0.75)";X.beginPath();X.arc(0,0,r,0,Math.PI*2);X.stroke();X.restore();if(label){ctx.text(X,label,x,y+14,{family:"body",weight:700,size:Math.round(r*0.2),color:"rgba(246,242,236,0.7)",align:"center",alpha:Math.min(1,k)});}};
MOTION.scene({ id:'s4',
  draw(t,lt,ctx){ const {X,P,at,E}=ctx; BG(ctx,t);
    TX(ctx,'مخطوطة يدوية',540,330,at(lt,0.05,0.4,'expoOut'),{family:'body',weight:900,size:100,color:P.ink});
    const cx=540,cy=900,S=820; const pk=at(lt,0,0.45,'expoOut');
    // paper
    X.save(); X.globalAlpha=pk; X.translate(cx,cy+(1-pk)*60); X.rotate(-0.03*(1-pk));
    X.fillStyle='rgba(0,0,0,0.35)'; X.beginPath(); X.roundRect(-S/2+14,-S/2+22,S,S,18); X.fill();
    X.fillStyle='#f6f1e8'; X.beginPath(); X.roundRect(-S/2,-S/2,S,S,18); X.fill();
    X.strokeStyle='#d8cdbb'; X.lineWidth=3; X.beginPath(); X.roundRect(-S/2+28,-S/2+28,S-56,S-56,10); X.stroke(); X.restore();
    // pen-drawn outer ring
    const w1=ctx.wordTime('l5',1).s, w5=ctx.wordTime('l5',5);
    const rk=at(t,w1-0.1,w1+1.1,'cubicInOut'); const pts=[]; for(let i=0;i<=72;i++){const a=-Math.PI/2-i/72*Math.PI*2; pts.push([cx+Math.cos(a)*330,cy+Math.sin(a)*330]);}
    if(rk>0) ctx.drawPath(X,pts,rk,{width:7,color:'#1c1a3a',cap:'round',tip:rk<1?{r:9,color:P.acc}:null});
    // rosette of words, appearing one by one
    const N=8; for(let i=0;i<N;i++){ const s0=ctx.wordTime('l5',2).s+i*((w5.s+0.2-ctx.wordTime('l5',2).s)/N); const k=at(t,s0-0.05,s0+0.35,'expoOut'); if(k<=0)continue;
      X.save(); X.translate(cx,cy); X.rotate(i*Math.PI*2/N); X.globalAlpha=k; const sc=0.94+0.06*k; X.scale(sc,sc);
      ctx.text(X,'الحرف',0,-190,{family:'Aref Ruqaa',weight:700,size:96,color:i%2?'#c8402a':'#1c1a3a',align:'center'}); X.restore(); }
    // center
    const ck=at(t,w5.s-0.05,w5.s+0.4,'expoOut');
    if(ck>0){ X.save(); X.globalAlpha=ck; X.fillStyle='#1c1a3a'; X.beginPath(); X.arc(cx,cy,92*(0.94+0.06*ck),0,7); X.fill(); ctx.text(X,'خط',cx,cy+34,{family:'Aref Ruqaa',weight:700,size:110,color:'#f6f1e8',align:'center'}); X.restore();
      for(let i=0;i<N;i++){ const a=(i+0.5)*Math.PI*2/N; X.fillStyle=P.acc; X.globalAlpha=ck; X.beginPath(); X.arc(cx+Math.cos(a)*275,cy+Math.sin(a)*275,8,0,7); X.fill(); } X.globalAlpha=1; }
    PILL(ctx,'بتأليف متناسق',540,1400,WK(ctx,t,'l5',4),{size:48,bg:P.acc});
  }});
