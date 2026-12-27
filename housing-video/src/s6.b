BG(ctx); const X=ctx.X;
const a=ctx.at(lt,0,0.3,'expoOut'); person(ctx,780,700,0.9,PC.a,a,'أحمد'); person(ctx,600,700,0.9,PC.m,ctx.at(lt,0.06,0.36,'expoOut'),'محمد');
const l=K(ctx,t,'l9',4,0.35); PUSH(ctx,300,700,l,Y=>land(Y,0.9,C.sand));
TX(ctx,'يبغون أرض مجانية',540,400,K(ctx,t,'l9',3),{size:80});
const w=K(ctx,t,'l10',3,0.35); const p=ctx.prog(t,WS(ctx,'l10',3),ctx.scene.end);
PUSH(ctx,540,1110,w,Y=>hourglass(Y,1,C.ink,p,0));
TX(ctx,'الانتظار',540,1300,w,{size:72,color:C.sandT});
PILL(ctx,'الأولوية',700,1430,K(ctx,t,'l11',2),{line:C.mut}); PILL(ctx,'الدور',380,1430,K(ctx,t,'l11',4),{line:C.mut});
TX(ctx,'أو',540,1445,K(ctx,t,'l11',3),{size:40,color:C.mut,weight:700});
