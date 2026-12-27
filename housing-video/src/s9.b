BG(ctx,'#073020'); const X=ctx.X; shake(ctx,t,WS(ctx,'l17',0),20);
const q=K(ctx,t,'l16',1,0.3), o=ctx.at(t,WS(ctx,'l17',0)-0.12,WS(ctx,'l17',0),'cubicIn');
if(q>0&&o<1){TX(ctx,'ولكن',540,640,K(ctx,t,'l16',0)*(1-o),{size:80,color:C.mut});TX(ctx,'كيف استلمها؟',540,960,q*(1-o),{size:140});ctx.text(X,'؟؟',540,1260,{family:'body',weight:900,size:220,color:C.acc,align:'center',alpha:q*(1-o)});}
if(t<WS(ctx,'l16',1)-0.06) TX(ctx,'ولكن',540,640,K(ctx,t,'l16',0),{size:80,color:C.mut});
const a=K(ctx,t,'l17',0,0.2); if(a>0){X.save();X.fillStyle=C.acc;X.fillRect(0,820*1,1080,300*a);X.restore();TX(ctx,'أنا راح أقولك',540,1010,a,{size:120,color:'#fff'});}
