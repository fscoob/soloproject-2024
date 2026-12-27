BG(ctx); const X=ctx.X;
TX(ctx,'وتسجّلت باسمه',540,370,K(ctx,t,'l20',0),{size:90});
const w=ctx.at(lt,0.05,0.4,'expoOut'); if(w>0){X.save();X.globalAlpha=w;X.translate(540,820+(1-w)*50);X.fillStyle=C.card;X.beginPath();X.roundRect(-420,-260,840,520,26);X.fill();X.fillStyle='#252a34';X.beginPath();X.roundRect(-420,-260,840,80,[26,26,0,0]);X.fill();['#e63946','#f2c14e','#8b8f98'].forEach((c,i)=>{X.fillStyle=c;X.beginPath();X.arc(380-i*40,-220,11,0,7);X.fill();});ctx.text(X,'النظام',-330,-206,{family:'body',weight:800,size:38,color:C.mut,align:'center'});
const rows=[['المالك','ماجد',K(ctx,t,'l20',1)],['النوع','أرض مجانية',K(ctx,t,'l20',3)],['الحالة','',K(ctx,t,'l20',4)]];
rows.forEach(([a,b,k],i)=>{if(k<=0)return;X.save();X.globalAlpha=w*Math.min(1,k);const y=-80+i*110;X.fillStyle='rgba(255,255,255,0.05)';X.fillRect(-380,y-50,760,90);ctx.text(X,a,300,y+12,{family:'body',weight:700,size:42,color:C.mut,align:'center'});if(b)ctx.text(X,b,-120,y+12,{family:'body',weight:800,size:46,color:C.ink,align:'center'});X.restore();});
X.restore();}
stamp(ctx,'نظامي',420,1080,K(ctx,t,'l20',5,0.25),C.acc,72,-0.08);
TX(ctx,'ويكمّل شروط الوزارة',540,1380,K(ctx,t,'l21',2),{size:72,color:C.sand});
