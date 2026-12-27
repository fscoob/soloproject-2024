BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
TX(ctx,'شروط البناء',540,370,K(ctx,t,'l22',0),{size:96});
const c=K(ctx,t,'l22',2,0.35);
ROW(ctx,540,720,820,'خلال فترة محددة',c,{icon:Y=>clock(Y,0.4,C.g,ctx.prog(t,WS(ctx,'l22',2),ctx.scene.end)*1.5),size:50});
const b=K(ctx,t,'l22',4,0.35),p=ctx.at(t,WS(ctx,'l22',4),ctx.scene.end-0.1,'cubicOut');
CARD(ctx,540,1000,820,250,b,{f:Y=>{ctx.text(Y,'وبنسبة محددة',300,-30,{family:'body',weight:800,size:50,color:C.g,align:'right'});Y.fillStyle='#eef2ff';Y.beginPath();Y.roundRect(-360,40,720,40,20);Y.fill();Y.fillStyle=C.g;Y.beginPath();Y.roundRect(360-720*0.7*p,40,720*0.7*p,40,20);Y.fill();Y.fillStyle=C.y;Y.beginPath();Y.arc(360-720*0.7,60,14,0,7);Y.fill();}});
CARD(ctx,540,1310,260,240,b,{f:Y=>{for(let i=0;i<6;i++){const k=ctx.at(t,WS(ctx,'l22',4)+i*0.22,WS(ctx,'l22',4)+0.25+i*0.22,'expoOut');if(k<=0)continue;Y.globalAlpha=k;Y.fillStyle=i%2?C.y:C.g;const r=Math.floor(i/2),cI=i%2;Y.fillRect(-80+cI*82,40-r*58-(1-k)*30,76,52);}Y.globalAlpha=1;}});
