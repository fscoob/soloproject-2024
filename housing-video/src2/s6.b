BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
TX(ctx,'يبغون أرض مجانية',540,370,K(ctx,t,'l9',3),{size:84});
AV(ctx,840,650,0.85,C.g,ctx.at(lt,0,0.3,'expoOut'),'أحمد');AV(ctx,640,650,0.85,C.g,ctx.at(lt,0.06,0.36,'expoOut'),'محمد');
const l=K(ctx,t,'l9',4,0.35);LINK(ctx,560,650,400,650,ctx.at(t,WS(ctx,'l9',3),WS(ctx,'l9',5),'cubicInOut'),C.y);CARD(ctx,260,650,250,230,l,{f:Y=>land(Y,0.75,C.g)});
const w=K(ctx,t,'l10',3,0.35),p=ctx.prog(t,WS(ctx,'l10',3),ctx.scene.end);
CARD(ctx,540,1050,560,240,w,{f:Y=>{Y.save();Y.translate(180,0);hourglass(Y,0.85,C.g,p);Y.restore();ctx.text(Y,'الانتظار',-70,22,{family:'body',weight:900,size:70,color:C.g,align:'center'});}});
PILL(ctx,'الأولوية',730,1320,K(ctx,t,'l11',2),{v:'y'});PILL(ctx,'الدور',350,1320,K(ctx,t,'l11',4),{v:'y'});TX(ctx,'أو',540,1334,K(ctx,t,'l11',3),{size:40,weight:800,color:C.g});
