BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
const out=ctx.at(t,WS(ctx,'l24',1)-0.25,WS(ctx,'l24',1),'cubicIn');
TX(ctx,'تساؤلات',540,370,K(ctx,t,'l23',2)*(1-out),{size:90});
[[270,600],[810,640],[420,780],[700,520]].forEach(([x,y],i)=>{const k=KT(ctx,t,WS(ctx,'l23',2)+i*0.12,0.35)*(1-out);CARD(ctx,x,y,120,120,k,{r:60,f:Y=>ctx.text(Y,'؟',0,30,{family:'body',weight:900,size:80,color:i%2?C.y:C.g,align:'center'})});});
const gk=K(ctx,t,'l23',6,0.35)*(1-out);CARD(ctx,540,1080,520,300,gk,{f:Y=>{Y.save();Y.translate(0,-30);gov(Y,0.8,C.g);Y.restore();ctx.text(Y,'الجهات المختصة',0,115,{family:'body',weight:800,size:46,color:C.g,align:'center'});}});
const iv=K(ctx,t,'l24',1,0.35);
if(iv>0){TX(ctx,'التحقيق',540,370,iv,{size:110,color:C.r});
CARD(ctx,540,850,860,420,iv,{f:Y=>{Y.fillStyle='#eef2ff';Y.beginPath();Y.roundRect(-430,-210,860,80,[30,30,0,0]);Y.fill();ctx.text(Y,'السجل',-340,-158,{family:'body',weight:800,size:36,color:C.g,align:'center'});}});
ROW(ctx,540,800,760,'المالك: ماجد',iv,{h:100,size:42,col:C.r,tc:C.r});
ROW(ctx,540,925,760,'التسجيل: نظامي',K(ctx,t,'l25',6,0.3),{h:100,size:42});
const sw=ctx.prog(t,WS(ctx,'l24',1),WS(ctx,'l25',5));X.save();X.globalAlpha=Math.min(1,iv);X.translate(760-480*Math.sin(sw*Math.PI),820+90*Math.sin(sw*Math.PI*2));magnifier(X,0.9,C.g);X.restore();}
PILL(ctx,'كل شي يبين نظامي',540,1330,K(ctx,t,'l25',4),{size:50,icon:(Y,s)=>WARN(Y,s/60),v:'w',color:C.r});
