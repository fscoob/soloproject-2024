BG(ctx); const X=ctx.X; shake(ctx,t,WS(ctx,'l1',5));
TX(ctx,'خلوني',540,620,K(ctx,t,'l1',0),{size:120});
TX(ctx,'أقول قصة',540,780,K(ctx,t,'l1',1),{size:150});
const k=K(ctx,t,'l1',3); TX(ctx,'وأنت اضربها',540,1010,k,{size:96,color:C.mut});
const r=K(ctx,t,'l1',5,0.25);
if(r>0){X.save();X.fillStyle=C.acc;X.translate(540,1170);X.scale(0.6+0.4*r,1);X.beginPath();X.roundRect(-330,-95,660,170,20);X.fill();X.restore();TX(ctx,'بالواقع',540,1210,r,{size:130,color:'#fff'});}
// story book icon
PUSH(ctx,540,370,ctx.at(lt,0,0.35,'expoOut'),Y=>{Y.fillStyle=C.ink;Y.beginPath();Y.moveTo(0,-50);Y.quadraticCurveTo(-60,-70,-110,-50);Y.lineTo(-110,60);Y.quadraticCurveTo(-60,40,0,60);Y.quadraticCurveTo(60,40,110,60);Y.lineTo(110,-50);Y.quadraticCurveTo(60,-70,0,-50);Y.fill();Y.strokeStyle=C.bg;Y.lineWidth=5;Y.beginPath();Y.moveTo(0,-50);Y.lineTo(0,60);Y.stroke();});
