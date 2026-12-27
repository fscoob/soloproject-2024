BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
PILL(ctx,'لنفترض',540,370,K(ctx,t,'l2',0),{v:'y',size:48});
const n=K(ctx,t,'l2',3,0.35);
CARD(ctx,540,620,500,200,n,{f:Y=>{ctx.text(Y,'4',160,52,{family:'num',weight:900,size:150,color:C.g,align:'center',dir:'ltr'});ctx.text(Y,'أشخاص',-55,28,{family:'body',weight:900,size:76,color:C.g,align:'center'});}});
const P=[['أحمد',C.g,850],['محمد',C.g,645],['خالد',C.y,440],['ماجد',C.r,235]];
P.forEach(([nm,c,x],i)=>{const k=K(ctx,t,'l3',i,0.35);LINK(ctx,540,720,x,980,ctx.at(t,WS(ctx,'l3',i)-0.25,WS(ctx,'l3',i)+0.05,'cubicInOut'),C.y,{vert:true,noEnd:true});AV(ctx,x,1050,0.95,c,k,nm,{nc:i==3?C.r:C.g});});
