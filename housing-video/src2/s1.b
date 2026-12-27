BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;shake(ctx,t,WS(ctx,'l1',5),8);
TX(ctx,'خلوني أقول قصة',540,400,K(ctx,t,'l1',0,0.35),{size:100});
const a=K(ctx,t,'l1',2,0.35),b=K(ctx,t,'l1',4,0.35);
CARD(ctx,760,860,330,330,a,{f:Y=>{book(Y,0.95,C.g);ctx.text(Y,'القصة',0,120,{family:'body',weight:800,size:44,color:C.g,align:'center'});}});
LINK(ctx,595,860,485,860,ctx.at(t,WS(ctx,'l1',3)-0.05,WS(ctx,'l1',4)+0.2,'cubicInOut'),C.y,{w:6});
CARD(ctx,320,860,330,330,b,{border:b>0?C.g:null,f:Y=>{globe(Y,1,C.g);ctx.text(Y,'الواقع',0,120,{family:'body',weight:800,size:44,color:C.g,align:'center'});}});
PILL(ctx,'وأنت اضربها',540,1180,K(ctx,t,'l1',3),{v:'y',size:50});
PILL(ctx,'بالواقع',540,1330,K(ctx,t,'l1',5,0.25),{size:66});
