BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
stamp(ctx,'المشكلة',540,380,K(ctx,t,'l27',0,0.25),C.r,96,0);
const B=[[250,660],[830,640],[200,1040],[880,1020],[540,560]];const cx=540,cy=880;
const gk=K(ctx,t,'l29',2,0.35);
B.forEach(([x,y],i)=>{const k=KT(ctx,t,WS(ctx,'l27',4)+i*0.14,0.35);LINK(ctx,x,y,cx,cy,ctx.at(t,WS(ctx,'l29',2)-0.2+i*0.05,WS(ctx,'l29',2)+0.25+i*0.05,'cubicInOut'),C.y,{w:4,noEnd:true});CARD(ctx,x,y+Math.sin(t*3+i)*5,150,100,k,{r:28,f:Y=>dots3(Y,1,i%2?C.y:C.g)});});
CARD(ctx,cx,cy,300,280,gk,{border:C.r,bw:6,f:Y=>{Y.save();Y.translate(0,-20);gov(Y,0.85,C.g);Y.restore();}});
TX(ctx,'منتشر في المجالس',540,1230,K(ctx,t,'l27',4)*(1-ctx.at(t,WS(ctx,'l28',0)-0.1,WS(ctx,'l28',0))),{size:70});
TX(ctx,'وحديث الناس',540,1230,K(ctx,t,'l28',0)*(1-ctx.at(t,WS(ctx,'l29',0)-0.1,WS(ctx,'l29',0))),{size:70});
PILL(ctx,'خصوصاً موظفي القطاع العام',540,1230,K(ctx,t,'l29',0),{v:'r',size:46});
