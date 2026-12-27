BG(ctx,lt);CAM(ctx,lt);const X=ctx.X;
PILL(ctx,'برامج الدعم السكني',540,370,K(ctx,t,'l7',0,0.35),{size:52});
const f=ctx.at(t,WS(ctx,'l8',4)-0.05,WS(ctx,'l8',5)+0.2,'expoOut');
const rows=[[660,'l7',5,'وحدة سكنية جاهزة من السوق',Y=>building(Y,0.3,C.g)],[880,'l8',1,'الأراضي المجانية',Y=>land(Y,0.32,C.g,false)],[1100,'l8',3,'وغيرها',Y=>dots3(Y,1,C.y)]];
rows.forEach(([y,l,i,s,ic],j)=>{const k=K(ctx,t,l,i,0.35);const sel=j==1;ROW(ctx,540,y,820,s,k,{icon:ic,alpha:sel?1:1-0.6*f,border:sel&&f>0?C.g:null,size:46});});
CURSOR(ctx,560+120*(1-f),930+60*(1-f),f,ctx.prog(t,WS(ctx,'l8',5),WS(ctx,'l8',5)+0.15)>0&&ctx.prog(t,WS(ctx,'l8',5),WS(ctx,'l8',5)+0.15)<1);RIPPLE(ctx,560,930,t,WS(ctx,'l8',5));
PILL(ctx,'نركّز هنا',540,1330,f,{v:'y',size:46});
