BG(ctx); const X=ctx.X;
TX(ctx,'برامج الدعم السكني',540,360,K(ctx,t,'l7',0),{size:84});
const f=ctx.at(t,WS(ctx,'l8',4)-0.05,WS(ctx,'l8',4)+0.35,'expoOut');
const cards=[{y:640,k:K(ctx,t,'l7',5,0.35),ic:Y=>building(Y,0.55,PC.a),s:'وحدة سكنية جاهزة من السوق',sel:false},{y:930,k:K(ctx,t,'l8',1,0.35),ic:Y=>land(Y,0.6,C.sand),s:'الأراضي المجانية',sel:true},{y:1220,k:K(ctx,t,'l8',3,0.35),ic:Y=>{Y.fillStyle=C.mut;for(let i=-1;i<=1;i++){Y.beginPath();Y.arc(i*40,0,14,0,7);Y.fill();}},s:'وغيرها',sel:false}];
cards.forEach(c=>{if(c.k<=0)return;const dim=c.sel?1:1-0.65*f;const sc=c.sel?1+0.06*f:1;X.save();X.globalAlpha=Math.min(1,c.k)*dim;X.translate(540,c.y+(1-c.k)*40);X.scale(sc,sc);X.fillStyle=C.card;X.shadowColor='rgba(22,33,62,0.12)';X.shadowBlur=24;X.shadowOffsetY=8;X.beginPath();X.roundRect(-430,-120,860,240,28);X.fill();X.shadowColor='transparent';if(c.sel&&f>0){X.strokeStyle=C.acc;X.lineWidth=7*f;X.stroke();}X.save();X.translate(300,10);c.ic(X);X.restore();ctx.text(X,c.s,-40,18,{family:'body',weight:800,size:52,color:C.ink,align:'center',maxWidth:560});X.restore();});
TX(ctx,'نركّز هنا',540,1430,f,{size:56,color:C.acc});
