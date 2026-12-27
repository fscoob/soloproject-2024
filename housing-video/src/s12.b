BG(ctx); const X=ctx.X;
TX(ctx,'البناء',540,380,K(ctx,t,'l22',0),{size:110});
const c=K(ctx,t,'l22',2,0.35); PUSH(ctx,760,820,c,Y=>clock(Y,1.2,C.ink,ctx.prog(t,WS(ctx,'l22',2),ctx.scene.end)*1.5));
TX(ctx,'خلال فترة محددة',760,1040,K(ctx,t,'l22',2),{size:50,weight:800});
// house building up in blocks
const hb=ctx.prog(t,WS(ctx,'l22',4)-0.1,ctx.scene.end-0.2); const n=Math.floor(hb*6);
for(let i=0;i<6;i++){const k=ctx.at(t,WS(ctx,'l22',4)-0.1+i*0.25,WS(ctx,'l22',4)+0.15+i*0.25,'expoOut');if(k<=0)continue;X.save();X.globalAlpha=k;X.fillStyle=i%2?C.sand:'#c49a5a';const r=Math.floor(i/2),cI=i%2;X.fillRect(250+cI*110-110,940-r*90-(1-k)*60,104,84);X.restore();}
X.strokeStyle=C.mut;X.lineWidth=4;X.strokeRect(135,760,220,270);
TX(ctx,'وبنسبة محددة',250,1110,K(ctx,t,'l22',4),{size:50,weight:800});
const pb=K(ctx,t,'l22',4,0.3); if(pb>0){X.save();X.globalAlpha=pb;X.fillStyle=C.card;X.beginPath();X.roundRect(140,1260,800,40,20);X.fill();X.fillStyle=C.acc;X.beginPath();X.roundRect(940-800*Math.min(1,hb)*0.7,1260,800*Math.min(1,hb)*0.7,40,20);X.fill();X.restore();}
