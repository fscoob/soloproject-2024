const BG=(ctx,t)=>{const{X,W,H,P}=ctx;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,"#211e45");g.addColorStop(1,"#12102a");X.fillStyle=g;X.fillRect(0,0,W,H);X.save();X.strokeStyle="rgba(255,255,255,0.045)";X.lineWidth=2;for(let y=260;y<H;y+=120){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke();}X.restore();};
const WK=(ctx,t,line,i,d=0.32)=>{const w=ctx.wordTime(line,i);return ctx.at(t,w.s-0.06,w.s-0.06+d,"expoOut");};
const TX=(ctx,s,x,y,k,o)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*60);const sc=0.95+0.05*k;X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:"center"},o));X.restore();};
const PILL=(ctx,s,x,y,k,o={})=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*40);X.font=ctx.font(o.family||"body",700,o.size||46);const w=X.measureText(s).width+64,h=(o.size||46)*1.9;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||"rgba(255,255,255,0.08)";X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,(o.size||46)*0.36,{family:o.family||"body",weight:700,size:o.size||46,color:o.color||"#f6f2ec",align:"center"});X.restore();};
const RING=(ctx,x,y,r,k,rot,label)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);X.scale(0.94+0.06*k,0.94+0.06*k);X.rotate(rot);X.setLineDash([22,16]);X.lineWidth=6;X.strokeStyle="rgba(246,242,236,0.75)";X.beginPath();X.arc(0,0,r,0,Math.PI*2);X.stroke();X.restore();if(label){ctx.text(X,label,x,y+14,{family:"body",weight:700,size:Math.round(r*0.2),color:"rgba(246,242,236,0.7)",align:"center",alpha:Math.min(1,k)});}};

MOTION.scene({ id:'s5',
  draw(t,lt,ctx){ const {X,P,at,E}=ctx; BG(ctx,t);
    TX(ctx,'مونتاج',540,330,WK(ctx,t,'l6',2),{family:'body',weight:900,size:104,color:P.ink});
    TX(ctx,'وإنترو لشعارك',540,450,WK(ctx,t,'l6',3),{family:'body',weight:700,size:70,color:P.acc});
    const sx=90,sy=560,sw=900,sh=506; const fk=at(lt,0,0.4,'expoOut');
    X.save(); X.globalAlpha=fk; X.fillStyle='#0b0a16'; X.beginPath(); X.roundRect(sx-14,sy-14,sw+28,sh+150,30); X.fill();
    X.beginPath(); X.roundRect(sx,sy,sw,sh,16); X.clip();
    const g=X.createRadialGradient(540,sy+sh*0.55,20,540,sy+sh*0.55,560); g.addColorStop(0,'#332f70'); g.addColorStop(1,'#0b0a16'); X.fillStyle=g; X.fillRect(sx,sy,sw,sh);
    const ti=ctx.wordTime('l6',3).s;
    // montage clips before intro
    if(t<ti+0.1){ for(let i=0;i<4;i++){ const c=['#5b4fd6','#2f9e8f','#ff4b2b','#8a7fe8'][i]; const k=at(t,ctx.wordTime('l6',2).s+i*0.18,ctx.wordTime('l6',2).s+i*0.18+0.3,'expoOut'); const out=at(t,ti-0.1,ti+0.1); X.globalAlpha=k*(1-out); X.fillStyle=c; X.beginPath(); X.roundRect(sx+40+i*215+(1-k)*80,sy+150,190,200,14); X.fill(); } X.globalAlpha=1; }
    const rk=at(t,ti-0.05,ti+0.4,'expoOut'); X.restore();
    if(rk>0){ RING(ctx,540,sy+sh/2,130,rk,(t-ti)*0.5,'شعارك'); const sw2=ctx.prog(t,ti+0.3,ti+1.1); if(sw2>0&&sw2<1){ X.save(); X.beginPath(); X.roundRect(sx,sy,sw,sh,16); X.clip(); const xx=sx+sw-(sw+400)*sw2; const lg=X.createLinearGradient(xx-150,0,xx+150,0); lg.addColorStop(0,'rgba(255,255,255,0)'); lg.addColorStop(0.5,'rgba(255,255,255,0.18)'); lg.addColorStop(1,'rgba(255,255,255,0)'); X.fillStyle=lg; X.fillRect(sx,sy,sw,sh); X.restore(); } }
    // timeline
    X.save(); X.globalAlpha=fk; const ty=sy+sh+30;
    const tr=[[[3,'#5b4fd6'],[2,'#8a7fe8'],[4,'#5b4fd6'],[1,'#ff4b2b']],[[5,'#2f9e8f'],[5,'#256f66']]];
    tr.forEach((row,r)=>{ let x=sx+10; const tot=row.reduce((a,b)=>a+b[0],0); row.forEach(([f,c],i)=>{ const w=(sw-20-(row.length-1)*6)*f/tot; const k=at(lt,0.2+i*0.08+r*0.1,0.5+i*0.08+r*0.1,'expoOut'); X.fillStyle=c; X.globalAlpha=fk*k; X.beginPath(); X.roundRect(x,ty+r*40,w*k,28,6); X.fill(); x+=w+6; }); });
    X.globalAlpha=fk; const ph=sx+10+(sw-20)*ctx.prog(lt,0.3,ctx.scene.dur); X.fillStyle=P.acc; X.fillRect(ph-2,ty-10,4,92); X.restore();
    PILL(ctx,'يوتيوب · ريلز · ستوري',540,1340,at(lt,0.6,0.9,'expoOut'),{size:40});
  }});
