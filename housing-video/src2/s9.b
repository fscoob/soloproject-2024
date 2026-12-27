BG(ctx,lt);const X=ctx.X;shake(ctx,t,WS(ctx,'l17',0),16);
const q=K(ctx,t,'l16',1,0.3),o=ctx.at(t,WS(ctx,'l17',0)-0.12,WS(ctx,'l17',0),'cubicIn');
PILL(ctx,'ولكن',540,700,K(ctx,t,'l16',0)*(1-o),{v:'y',size:56});
CARD(ctx,540,960,820,300,q*(1-o),{f:Y=>{ctx.text(Y,'كيف استلمها',60,30,{family:'body',weight:900,size:100,color:C.g,align:'center'});ctx.text(Y,'؟؟',-300,40,{family:'body',weight:900,size:140,color:C.r,align:'center'});}});
const a=K(ctx,t,'l17',0,0.2);if(a>0){X.save();X.fillStyle=C.g;X.globalAlpha=Math.min(1,a);X.fillRect(0,860,1080*Math.min(1,a),220);X.restore();TX(ctx,'أنا راح أقولك',540,1000,a,{size:110,color:'#fff'});}
