BG(ctx); const X=ctx.X;
TX(ctx,'لنفترض',540,380,K(ctx,t,'l2',0),{size:80,color:C.mut});
const n=K(ctx,t,'l2',3,0.4);
if(n>0){ctx.text(X,'4',540,640+(1-n)*60,{family:'num',weight:900,size:260,color:C.acc,align:'center',dir:'ltr',alpha:n});}
TX(ctx,'أشخاص',540,760,K(ctx,t,'l2',4),{size:90});
const P=[['أحمد',PC.a,840],['محمد',PC.m,640],['خالد',PC.k,440],['ماجد',PC.j,240]];
P.forEach(([nm,c,x],i)=>person(ctx,x,1080,1,c,K(ctx,t,'l3',i,0.35),nm));
