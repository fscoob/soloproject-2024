BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
TX(ctx,'وتسجّلت باسمه',540,360,K(ctx,t,'l20',0),{size:90});
const w=ctx.at(lt,0.05,0.4,'expoOut');
CARD(ctx,540,800,860,520,w,{f:Y=>{Y.fillStyle='#eef2ff';Y.beginPath();Y.roundRect(-430,-260,860,84,[30,30,0,0]);Y.fill();[C.r,C.y,C.g].forEach((c,i)=>{Y.fillStyle=c;Y.beginPath();Y.arc(390-i*38,-218,10,0,7);Y.fill();});ctx.text(Y,'النظام',-340,-204,{family:'body',weight:800,size:36,color:C.g,align:'center'});}});
const rows=[['المالك: ماجد','l20',1],['النوع: أرض مجانية','l20',3],['التسجيل: نظامي','l20',5]];
rows.forEach(([s,l,i],j)=>ROW(ctx,540,690+j*125,760,s,K(ctx,t,l,i,0.35)*w,{h:100,size:42,col:j==0?C.r:C.g,tc:j==0?C.r:C.g}));
PILL(ctx,'ويكمّل شروط الوزارة',540,1270,K(ctx,t,'l21',2),{v:'y',size:48});
CURSOR(ctx,620,1300,K(ctx,t,'l21',3),false);
