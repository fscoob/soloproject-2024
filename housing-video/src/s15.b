BG(ctx); const X=ctx.X;
stamp(ctx,'المشكلة',540,400,K(ctx,t,'l27',0,0.25),C.acc,100,0);
const B=[[300,700,0.9],[760,660,1],[540,880,1.1],[230,1000,0.8],[840,960,0.85],[620,1150,0.75]];
B.forEach(([x,y,s],i)=>{const k=ctx.at(t,WS(ctx,'l27',4)+i*0.12,WS(ctx,'l27',4)+0.3+i*0.12,'expoOut');PUSH(ctx,x,y+Math.sin(t*3+i)*6,k,Y=>bubble(Y,s,i%2?C.ink:C.sand));});
TX(ctx,'منتشر في المجالس',540,1330,K(ctx,t,'l27',4)*(1-ctx.at(t,WS(ctx,'l28',0)-0.1,WS(ctx,'l28',0))),{size:70});
TX(ctx,'وحديث الناس',540,1330,K(ctx,t,'l28',0)*(1-ctx.at(t,WS(ctx,'l29',0)-0.1,WS(ctx,'l29',0))),{size:70});
const g=K(ctx,t,'l29',2,0.35); if(g>0){X.save();X.globalAlpha=g;X.fillStyle='rgba(222,230,255,0.93)';X.fillRect(0,560,1080,700);X.restore();PUSH(ctx,540,880,g,Y=>gov(Y,1.3,C.ink));}
TX(ctx,'خصوصاً موظفي القطاع العام',540,1330,K(ctx,t,'l29',0),{size:56,color:C.acc,maxWidth:840});
