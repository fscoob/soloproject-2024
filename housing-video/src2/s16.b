BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
const end=ctx.scene.end,fo=ctx.at(t,end-1.0,end-0.1,'cubicIn');
PILL(ctx,'وما زال',540,390,K(ctx,t,'l30',0),{v:'y',size:56});
AV(ctx,780,820,1.05,C.g,K(ctx,t,'l30',2,0.35),'أحمد');AV(ctx,300,820,1.05,C.g,K(ctx,t,'l30',3,0.35),'محمد');
CARD(ctx,540,820,200,260,K(ctx,t,'l30',4,0.35),{f:Y=>hourglass(Y,0.95,C.g,0.2+0.6*ctx.prog(t,WS(ctx,'l30',4),end))});
TX(ctx,'ينتظرون أدوارهم',540,1170,K(ctx,t,'l30',4),{size:88});
PILL(ctx,'بشكل نظامي',540,1320,K(ctx,t,'l30',6,0.3),{v:'r',size:64,icon:(Y,s)=>WARN(Y,s/60,true)});
if(fo>0){X.fillStyle='rgba(222,230,255,'+fo+')';X.fillRect(-100,-100,1280,2120);}
