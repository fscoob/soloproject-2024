BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
TX(ctx,'كلهم متزوجين',540,360,K(ctx,t,'l4',0),{size:90});
const P=[[C.g,850],[C.g,645],[C.y,440],[C.r,235]];
P.forEach(([c,x],i)=>{AV(ctx,x,640,0.8,c,ctx.at(lt,i*0.05,0.3+i*0.05,'expoOut'),null);const r=ctx.at(t,WS(ctx,'l4',1)-0.05+i*0.07,WS(ctx,'l4',1)+0.25+i*0.07,'expoOut');if(r>0){X.save();X.globalAlpha=r;X.translate(x+50,560);rings(X,0.55,C.y);X.restore();}
LINK(ctx,x,705,540,1010,ctx.at(t,WS(ctx,'l4',2)+i*0.06,WS(ctx,'l4',3)+0.1+i*0.06,'cubicInOut'),C.g,{vert:true,noEnd:true,w:4});});
const h=K(ctx,t,'l4',3,0.35);CARD(ctx,540,1110,300,220,h,{f:Y=>house(Y,0.95,C.g)});
ROW(ctx,540,1340,700,'مستحقين الدعم السكني',K(ctx,t,'l4',4,0.35));
