const BG=(ctx,t)=>{const{X,W,H,P}=ctx;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,"#211e45");g.addColorStop(1,"#12102a");X.fillStyle=g;X.fillRect(0,0,W,H);X.save();X.strokeStyle="rgba(255,255,255,0.045)";X.lineWidth=2;for(let y=260;y<H;y+=120){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke();}X.restore();};
const WK=(ctx,t,line,i,d=0.32)=>{const w=ctx.wordTime(line,i);return ctx.at(t,w.s-0.06,w.s-0.06+d,"expoOut");};
const TX=(ctx,s,x,y,k,o)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*60);const sc=0.95+0.05*k;X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:"center"},o));X.restore();};
const PILL=(ctx,s,x,y,k,o={})=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*40);X.font=ctx.font(o.family||"body",700,o.size||46);const w=X.measureText(s).width+64,h=(o.size||46)*1.9;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||"rgba(255,255,255,0.08)";X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,(o.size||46)*0.36,{family:o.family||"body",weight:700,size:o.size||46,color:o.color||"#f6f2ec",align:"center"});X.restore();};
const RING=(ctx,x,y,r,k,rot,label)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);X.scale(0.94+0.06*k,0.94+0.06*k);X.rotate(rot);X.setLineDash([22,16]);X.lineWidth=6;X.strokeStyle="rgba(246,242,236,0.75)";X.beginPath();X.arc(0,0,r,0,Math.PI*2);X.stroke();X.restore();if(label){ctx.text(X,label,x,y+14,{family:"body",weight:700,size:Math.round(r*0.2),color:"rgba(246,242,236,0.7)",align:"center",alpha:Math.min(1,k)});}};

MOTION.scene({ id:'s1',
  setup(ctx){ this.dust=ctx.particles2D({count:50,seed:4,spawn:(i,r)=>({x:r.range(80,1000),y:r.range(300,1500),vx:r.gauss()*12,vy:-r.range(10,40),r:r.range(2,5),color:r.pick(['#ff4b2b','#f6f2ec','#9b97b8']),delay:r.range(0,1.5),life:3})}); },
  draw(t,lt,ctx){ const {X,P,E,at}=ctx; BG(ctx,t);
    this.dust.draw(X,lt,0.5);
    const words=['كل','هوية','تبدأ'];
    const L=ctx.text.layout(X,'كل هوية تبدأ',{family:'body',weight:900,size:110});
    ctx.text.drawLayout(X,L,540,470,{align:'center',color:P.ink,perWord:i=>{const k=WK(ctx,t,'l1',i);return{alpha:k>0?1:0,clipUp:1,dy:(1-k)*110};}});
    const ringK=at(lt,0,0.45,'expoOut'), fK=WK(ctx,t,'l1',3,0.5);
    RING(ctx,540,960,300,ringK,lt*0.25, fK<0.05?'مكان الشعار':null);
    // reed-pen stroke
    const pk=at(lt,0.2,1.7,'cubicInOut');
    ctx.drawPath(X,'M 900 1360 C 760 1200 600 1420 460 1300 S 220 1200 180 1340',pk,{width:16,color:P.acc,cap:'round',tip:{r:10,color:'#ffd2c6'}});
    if(fK>0){ X.save(); X.translate(540,1050); const s=0.94+0.06*fK; X.scale(s,s);
      ctx.text(X,'حرف',0,0,{family:'Aref Ruqaa',weight:700,size:330,color:P.ink,align:'center',alpha:Math.min(1,fK*1.5)}); X.restore();
      const d=E.springK(ctx.prog(t,ctx.wordTime('l1',3).s+0.25,ctx.wordTime('l1',3).s+0.7));
      if(d>0){X.fillStyle=P.acc;X.beginPath();X.arc(560,800,22*d,0,7);X.fill();}
    }
  }});
