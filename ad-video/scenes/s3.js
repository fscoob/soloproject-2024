const BG=(ctx,t)=>{const{X,W,H,P}=ctx;const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,"#211e45");g.addColorStop(1,"#12102a");X.fillStyle=g;X.fillRect(0,0,W,H);X.save();X.strokeStyle="rgba(255,255,255,0.045)";X.lineWidth=2;for(let y=260;y<H;y+=120){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke();}X.restore();};
const WK=(ctx,t,line,i,d=0.32)=>{const w=ctx.wordTime(line,i);return ctx.at(t,w.s-0.06,w.s-0.06+d,"expoOut");};
const TX=(ctx,s,x,y,k,o)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*60);const sc=0.95+0.05*k;X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:"center"},o));X.restore();};
const PILL=(ctx,s,x,y,k,o={})=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*40);X.font=ctx.font(o.family||"body",700,o.size||46);const w=X.measureText(s).width+64,h=(o.size||46)*1.9;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||"rgba(255,255,255,0.08)";X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,(o.size||46)*0.36,{family:o.family||"body",weight:700,size:o.size||46,color:o.color||"#f6f2ec",align:"center"});X.restore();};
const RING=(ctx,x,y,r,k,rot,label)=>{if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);X.scale(0.94+0.06*k,0.94+0.06*k);X.rotate(rot);X.setLineDash([22,16]);X.lineWidth=6;X.strokeStyle="rgba(246,242,236,0.75)";X.beginPath();X.arc(0,0,r,0,Math.PI*2);X.stroke();X.restore();if(label){ctx.text(X,label,x,y+14,{family:"body",weight:700,size:Math.round(r*0.2),color:"rgba(246,242,236,0.7)",align:"center",alpha:Math.min(1,k)});}};

MOTION.scene({ id:'s3',
  draw(t,lt,ctx){ const {X,P,at,E}=ctx; BG(ctx,t);
    const items=[{w:'نسخ',f:'Amiri',n:'النسخ',ln:'l3',i:2,sz:300,y:1010},{w:'رقعة',f:'Aref Ruqaa',n:'الرقعة',ln:'l3',i:3,sz:300,y:1000},{w:'كوفي',f:'Reem Kufi',n:'الكوفي',ln:'l3',i:4,sz:280,y:1000},{w:'ديوان',f:'Rakkas',n:'الديواني',ln:'l4',i:0,sz:280,y:1000},{w:'عشق',f:'Nastaliq',n:'الفارسي',ln:'l4',i:1,sz:190,y:960}];
    items.forEach(o=>o.s=ctx.wordTime(o.ln,o.i).s);
    TX(ctx,'مخطوطتك',540,330,WK(ctx,t,'l3',1),{family:'body',weight:900,size:104,color:P.ink});
    TX(ctx,'بالخط العربي',540,440,WK(ctx,t,'l3',1,0.45),{family:'body',weight:700,size:60,color:'#9b97b8'});
    let a=-1; items.forEach((o,i)=>{if(t>=o.s-0.08)a=i;});
    // card
    const cw=820,ch=620,cx=540,cy=860;
    X.save(); X.globalAlpha=at(lt,0,0.4); X.fillStyle='rgba(255,255,255,0.05)'; X.strokeStyle='rgba(255,255,255,0.12)'; X.lineWidth=2; X.beginPath(); X.roundRect(cx-cw/2,cy-ch/2,cw,ch,40); X.fill(); X.stroke(); X.restore();
    items.forEach((o,i)=>{
      const kin=at(t,o.s-0.08,o.s+0.3,'expoOut'); const nx=items[i+1]; const kout=nx?at(t,nx.s-0.1,nx.s+0.12,'cubicIn'):0;
      if(kin<=0||kout>=1)return;
      X.save(); X.beginPath(); X.roundRect(cx-cw/2,cy-ch/2,cw,ch,40); X.clip();
      X.globalAlpha=kin*(1-kout); X.translate(cx,o.y-140+(1-kin)*120-kout*160); const s=0.95+0.05*kin; X.scale(s,s);
      ctx.text(X,o.w,0,0,{family:o.f,weight:o.f=='Nastaliq'?500:700,size:o.sz,color:P.ink,align:'center'}); X.restore();
      const lk=kin*(1-kout); if(lk>0) ctx.text(X,o.n,cx,cy+ch/2-60,{family:'body',weight:700,size:54,color:P.acc,align:'center',alpha:lk});
    });
    // row
    const xs=[860,700,540,380,220];
    items.forEach((o,i)=>{const k=at(t,o.s-0.08,o.s+0.25,'expoOut'); const on=i==a; PILL(ctx,o.n,xs[i],1390,Math.max(0.35,k)*at(lt,0.1,0.5),{size:36,bg:on?'#ff4b2b':'rgba(255,255,255,0.08)'});});
  }});
