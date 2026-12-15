const BG=(ctx,t)=>{const{X,W,H,P}=ctx;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,"#211e45");g.addColorStop(1,"#12102a");X.fillStyle=g;X.fillRect(0,0,W,H);X.save();X.strokeStyle="rgba(255,255,255,0.045)";X.lineWidth=2;for(let y=260;y<H;y+=120){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke();}X.restore();};
const WK=(ctx,t,line,i,d=0.32)=>{const w=ctx.wordTime(line,i);return ctx.at(t,w.s-0.06,w.s-0.06+d,"expoOut");};
const TX=(ctx,s,x,y,k,o)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*60);const sc=0.95+0.05*k;X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:"center"},o));X.restore();};
const PILL=(ctx,s,x,y,k,o={})=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*40);X.font=ctx.font(o.family||"body",700,o.size||46);const w=X.measureText(s).width+64,h=(o.size||46)*1.9;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||"rgba(255,255,255,0.08)";X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,(o.size||46)*0.36,{family:o.family||"body",weight:700,size:o.size||46,color:o.color||"#f6f2ec",align:"center"});X.restore();};
const RING=(ctx,x,y,r,k,rot,label)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);X.scale(0.94+0.06*k,0.94+0.06*k);X.rotate(rot);X.setLineDash([22,16]);X.lineWidth=6;X.strokeStyle="rgba(246,242,236,0.75)";X.beginPath();X.arc(0,0,r,0,Math.PI*2);X.stroke();X.restore();if(label){ctx.text(X,label,x,y+14,{family:"body",weight:700,size:Math.round(r*0.2),color:"rgba(246,242,236,0.7)",align:"center",alpha:Math.min(1,k)});}};

MOTION.scene({ id:'s7',
  draw(t,lt,ctx){ const {X,P,at,E}=ctx; BG(ctx,t);
    const hk=WK(ctx,t,'l8',0,0.5);
    if(hk>0){ X.save(); X.translate(540,500+(1-hk)*80); X.globalAlpha=hk; ctx.text(X,'حرفك',0,0,{family:'Aref Ruqaa',weight:700,size:240,color:P.ink,align:'center'}); X.restore(); }
    TX(ctx,'قطعة تبقى',540,660,WK(ctx,t,'l8',1),{family:'body',weight:900,size:96,color:P.acc});
    RING(ctx,540,960,160,WK(ctx,t,'l8',2,0.45),lt*0.3,'مكان الشعار');
    TX(ctx,'اسم الاستوديو',540,1215,WK(ctx,t,'l8',2,0.6),{family:'body',weight:900,size:76,color:P.ink});
    const ck=WK(ctx,t,'l8',3); const pulse=1+0.04*ctx.beatPulse(t,7)*(ck>=1?1:0);
    if(ck>0){ X.save(); X.translate(540,1390); X.scale(pulse,pulse); PILL(ctx,'تواصل معنا',0,0,ck,{size:58,bg:P.acc}); X.restore(); }
  }});
