BG(ctx); const X=ctx.X;
const k=ctx.at(lt,0,0.3,'expoOut'); person(ctx,700,900,1.2,PC.k,k,'خالد');
const b=K(ctx,t,'l12',4,0.4); PUSH(ctx,350,860,b,Y=>building(Y,1.15,PC.a));
const c=K(ctx,t,'l12',5,0.3); PUSH(ctx,440,700,c,Y=>check(Y,0.9,C.acc));
TX(ctx,'خالد استفاد',540,420,K(ctx,t,'l12',0),{size:96});
TX(ctx,'شقة سكنية',540,1330,K(ctx,t,'l12',5),{size:86,color:C.acc});
