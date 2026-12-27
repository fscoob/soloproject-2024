BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;shake(ctx,t,WS(ctx,'l18',1),8);
AV(ctx,820,900,1,C.r,ctx.at(lt,0,0.25,'expoOut'),'ماجد',{nc:C.r});
AV(ctx,260,900,1,'#a9b4d6',ctx.at(lt,0.05,0.3,'expoOut'),'أحد الأشخاص',{nc:C.mut});
const m=ctx.at(t,WS(ctx,'l18',0)-0.1,WS(ctx,'l18',1)+0.15,'cubicInOut');
ARROW(ctx,[[720,860],[540,700],[360,860]],m,C.r,{dash:true,w:6});
const ex=720-360*m,ey=860-Math.sin(Math.PI*m)*160-40;if(m>0&&m<1){X.save();X.translate(ex,ey);envelope(X,0.6);X.restore();}else if(m>=1){X.save();X.translate(300,760);envelope(X,0.55);X.restore();}
stamp(ctx,'رشوة',540,500,K(ctx,t,'l18',1,0.25),C.r,120);
const L=K(ctx,t,'l19',1,0.35);ARROW(ctx,[[260,1060],[400,1260],[600,1290]],ctx.at(t,WS(ctx,'l19',0),WS(ctx,'l19',1)+0.2,'cubicInOut'),C.g,{w:6});
CARD(ctx,760,1290,260,200,L,{f:Y=>land(Y,0.65,C.r)});
PILL(ctx,'مقابل الأرض',540,1470,K(ctx,t,'l19',0),{v:'y',size:46});
