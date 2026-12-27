BG(ctx); const X=ctx.X;
const end=ctx.scene.end, fo=ctx.at(t,end-1.0,end-0.1,'cubicIn');
TX(ctx,'وما زال',540,400,K(ctx,t,'l30',0),{size:80,color:C.mut});
person(ctx,700,860,1.05,PC.a,K(ctx,t,'l30',2,0.35),'أحمد'); person(ctx,380,860,1.05,PC.m,K(ctx,t,'l30',3,0.35),'محمد');
PUSH(ctx,540,840,K(ctx,t,'l30',4,0.35),Y=>hourglass(Y,0.8,C.ink,0.2+0.6*ctx.prog(t,WS(ctx,'l30',4),end),0));
TX(ctx,'ينتظرون أدوارهم',540,1200,K(ctx,t,'l30',4),{size:88});
const r=K(ctx,t,'l30',6,0.3); if(r>0){X.save();X.fillStyle=C.acc;X.translate(540,1330);X.scale(0.6+0.4*Math.min(1,r),1);X.globalAlpha=Math.min(1,r);X.beginPath();X.roundRect(-300,-75,600,140,18);X.fill();X.restore();TX(ctx,'بشكل نظامي',540,1370,r,{size:90,color:'#fff'});}
if(fo>0){X.fillStyle='rgba(222,230,255,'+fo+')';X.fillRect(0,0,1080,1920);}
