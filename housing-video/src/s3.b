BG(ctx); const X=ctx.X;
const P=[['أحمد',PC.a,840],['محمد',PC.m,640],['خالد',PC.k,440],['ماجد',PC.j,240]];
P.forEach(([nm,c,x],i)=>{person(ctx,x,760,0.85,c,ctx.at(lt,i*0.05,0.3+i*0.05,'expoOut'),nm);PUSH(ctx,x,560,ctx.at(t,WS(ctx,'l4',1)-0.05+i*0.07,WS(ctx,'l4',1)+0.25+i*0.07,'expoOut'),Y=>rings(Y,0.9,C.hi));});
TX(ctx,'كلهم متزوجين',540,370,K(ctx,t,'l4',0),{size:92});
const h=K(ctx,t,'l4',3,0.4); PUSH(ctx,540,1110,h,Y=>house(Y,1.1,C.acc));
TX(ctx,'مستحقين الدعم السكني',540,1330,K(ctx,t,'l4',2),{size:66,maxWidth:880});
P.forEach(([nm,c,x],i)=>PUSH(ctx,x+50,700,ctx.at(t,WS(ctx,'l4',4)+i*0.08,WS(ctx,'l4',4)+0.25+i*0.08,'expoOut'),Y=>check(Y,0.6,C.acc)));
