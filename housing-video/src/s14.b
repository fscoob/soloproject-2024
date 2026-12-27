BG(ctx); const X=ctx.X;
TX(ctx,'وعلى هذا قِس',540,420,K(ctx,t,'l26',0),{size:110});
const s0=WS(ctx,'l26',3); let i=0;
for(let r=0;r<5;r++)for(let c=0;c<6;c++){const k=ctx.at(t,s0+i*0.035,s0+0.25+i*0.035,'expoOut');const red=ctx.hash01(r,c)<0.3;person(ctx,190+c*140,700+r*135,0.42,red?C.acc:'#9aa6c8',k,null);i++;}
TX(ctx,'مجموعة من الناس',540,1580-110,K(ctx,t,'l26',5),{size:64,color:C.sandT});
