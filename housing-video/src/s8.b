BG(ctx); const X=ctx.X; const E=ctx.E;
PUSH(ctx,160,1000,ctx.at(lt,0,0.3,'expoOut'),Y=>land(Y,0.75,C.sand));
TX(ctx,'الدور',160,1160,ctx.at(lt,0.1,0.4),{size:40,color:C.mut,weight:700});
person(ctx,440,1000,0.8,PC.a,ctx.at(lt,0,0.3,'expoOut'),'أحمد'); person(ctx,620,1000,0.8,PC.m,ctx.at(lt,0.05,0.35,'expoOut'),'محمد');
TX(ctx,'ينتظرون أدوارهم',540,420,K(ctx,t,'l13',4),{size:84});
PUSH(ctx,530,760,K(ctx,t,'l13',4,0.35),Y=>clock(Y,0.6,C.ink,ctx.prog(t,WS(ctx,'l13',4),WS(ctx,'l14',0))));
const ent=K(ctx,t,'l14',1,0.35); const j0=WS(ctx,'l14',4)-0.1, jk=ctx.at(t,j0,j0+0.55,'cubicInOut');
const jx=820+(290-820)*jk, jy=1000-Math.sin(Math.PI*jk)*330;
person(ctx,jx,jy,0.8,PC.j,ent,'ماجد',{nameCol:C.acc});
TX(ctx,'تزوج بعدهم',540,560,K(ctx,t,'l14',4),{size:60,color:C.acc});
const g=K(ctx,t,'l15',1,0.35); if(g>0){X.save();X.globalAlpha=g;X.strokeStyle=C.acc;X.lineWidth=8;X.beginPath();X.arc(225,1000,190*(0.9+0.1*g),0,7);X.stroke();X.restore();}
TX(ctx,'استلم أرض مجانية',540,1400,g,{size:80,color:C.acc});
