BG(ctx); const X=ctx.X; const at=ctx.at;
TX(ctx,'من تزوج أول؟',540,360,ctx.at(lt,0,0.3,'expoOut'),{size:88});
const lk=at(lt,0.1,0.7,'cubicOut'); X.strokeStyle=C.mut;X.lineWidth=6;X.beginPath();X.moveTo(940,1000);X.lineTo(940-820*lk,1000);X.stroke();
if(lk>0.9){X.fillStyle=C.mut;X.beginPath();X.moveTo(110,1000);X.lineTo(140,982);X.lineTo(140,1018);X.fill();}
ctx.text(X,'الزمن',150,1060,{family:'body',weight:700,size:36,color:C.mut,align:'center',alpha:lk});
const a=K(ctx,t,'l5',0,0.35);
person(ctx,890,860,0.7,PC.a,a,null);person(ctx,770,860,0.7,PC.m,K(ctx,t,'l5',1,0.35),null);
TX(ctx,'أحمد ومحمد',830,1100,a,{size:44});
const kk=K(ctx,t,'l5',4,0.35); person(ctx,540,860,0.8,PC.k,kk,null); TX(ctx,'خالد',540,1100,kk,{size:44});
const jj=K(ctx,t,'l6',1,0.35); person(ctx,250,860,0.8,PC.j,jj,null); TX(ctx,'ماجد',250,1100,jj,{size:44});
[[830,540,'l5',5,'5 سنوات'],[540,250,'l6',5,'3 سنوات']].forEach(([x1,x2,l,i,s])=>{const b=K(ctx,t,l,i,0.4);if(b<=0)return;X.save();X.globalAlpha=b;X.strokeStyle=C.acc;X.lineWidth=6;X.beginPath();X.moveTo(x1,1170);X.lineTo(x1,1200);X.lineTo(x1+(x2-x1)*b,1200);if(b>0.99)X.lineTo(x2,1170);X.stroke();X.restore();PILL(ctx,s,(x1+x2)/2,1290,b,{bg:C.acc,size:46});});
TX(ctx,'قبل خالد',830,1410,K(ctx,t,'l5',3),{size:40,color:C.mut,weight:700});
TX(ctx,'بعد خالد',250,1410,K(ctx,t,'l6',3),{size:40,color:C.mut,weight:700});
