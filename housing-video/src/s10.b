BG(ctx); const X=ctx.X; shake(ctx,t,WS(ctx,'l18',1));
person(ctx,800,980,1,PC.j,ctx.at(lt,0,0.25,'expoOut'),'ماجد',{nameCol:C.acc});
// faceless receiver
PUSH(ctx,280,980,ctx.at(lt,0.05,0.3,'expoOut'),Y=>{Y.fillStyle='#9aa6c8';Y.beginPath();Y.arc(0,-62,34,0,7);Y.fill();Y.beginPath();Y.roundRect(-58,-16,116,92,[52,52,14,14]);Y.fill();ctx.text(Y,'؟',0,-45,{family:'body',weight:900,size:52,color:C.ink,align:'center'});ctx.text(Y,'أحد الأشخاص',0,140,{family:'body',weight:800,size:40,color:C.mut,align:'center'});});
const m=ctx.at(t,WS(ctx,'l18',0)-0.05,WS(ctx,'l18',1)+0.1,'cubicInOut');
PUSH(ctx,720-370*m,900-Math.sin(Math.PI*m)*150,ctx.at(t,WS(ctx,'l18',0)-0.1,WS(ctx,'l18',0)+0.1),Y=>envelope(Y,0.8));
stamp(ctx,'رشوة',540,520,K(ctx,t,'l18',1,0.25),C.acc,130);
const L=K(ctx,t,'l19',1,0.35); PUSH(ctx,540,1340,L,Y=>land(Y,0.8,C.sand));
TX(ctx,'مقابل الأرض',540,1530,K(ctx,t,'l19',0),{size:60,color:C.sandT});
