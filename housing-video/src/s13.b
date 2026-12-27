BG(ctx); const X=ctx.X;
const qs=[[260,520],[820,600],[400,760],[700,430]]; qs.forEach(([x,y],i)=>{const k=ctx.at(t,WS(ctx,'l23',2)+i*0.12,WS(ctx,'l23',2)+0.3+i*0.12,'expoOut');const out=ctx.at(t,WS(ctx,'l24',1)-0.2,WS(ctx,'l24',1),'cubicIn');ctx.text(X,'؟',x,y,{family:'body',weight:900,size:120,color:i%2?C.acc:C.mut,align:'center',alpha:k*(1-out)});});
TX(ctx,'تساؤلات',540,380,K(ctx,t,'l23',2)*(1-ctx.at(t,WS(ctx,'l24',1)-0.2,WS(ctx,'l24',1))),{size:90});
PUSH(ctx,540,1020,K(ctx,t,'l23',6,0.35)*(1-ctx.at(t,WS(ctx,'l24',1)-0.2,WS(ctx,'l24',1))),Y=>gov(Y,1,C.ink));
TX(ctx,'الجهات المختصة',540,1230,K(ctx,t,'l23',6)*(1-ctx.at(t,WS(ctx,'l24',1)-0.2,WS(ctx,'l24',1))),{size:70,color:C.sand});
const iv=K(ctx,t,'l24',1,0.35);
if(iv>0){TX(ctx,'التحقيق',540,380,iv,{size:110,color:C.acc});
X.save();X.globalAlpha=Math.min(1,iv);X.translate(540,880);X.fillStyle=C.card;X.beginPath();X.roundRect(-400,-200,800,400,24);X.fill();
[['المالك','ماجد'],['التسجيل','']].forEach(([a,b],i)=>{const y=-80+i*130;X.fillStyle='rgba(255,255,255,0.05)';X.fillRect(-360,y-50,720,100);ctx.text(X,a,250,y+14,{family:'body',weight:700,size:44,color:C.mut,align:'center'});if(b)ctx.text(X,b,-120,y+14,{family:'body',weight:800,size:48,color:C.ink,align:'center'});});X.restore();
const sw=ctx.prog(t,WS(ctx,'l24',1),WS(ctx,'l25',4)); PUSH(ctx,700-460*Math.sin(sw*Math.PI)+(sw>0.5?0:0),820+80*Math.sin(sw*Math.PI*2),iv,Y=>magnifier(Y,1,C.ink));}
stamp(ctx,'نظامي',420,1010,K(ctx,t,'l25',6,0.25),C.acc,70,-0.08);
TX(ctx,'كل شي يبين نظامي',540,1400,K(ctx,t,'l25',4),{size:64,color:C.ink});
