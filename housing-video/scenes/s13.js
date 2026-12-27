const C={bg:'#0b4a30',ink:'#f2f0ea',acc:'#ff4d57',mut:'#8b8f98',card:'#125c3c',sand:'#d9b77a',hi:'#f2c14e',line:'#1f6b48'};
const PC={a:'#4ea8de',m:'#9d8df1',k:'#d9b77a',j:'#e63946'};
const WS=(ctx,l,i)=>ctx.wordTime(l,i).s;
const K=(ctx,t,l,i,d=0.3)=>{const s=ctx.wordTime(l,i).s-0.06;return ctx.at(t,s,s+d,'expoOut');};
function BG(ctx,tint){const X=ctx.X;const g=X.createLinearGradient(0,0,0,1920);g.addColorStop(0,tint||'#0f5c3b');g.addColorStop(1,tint||'#083622');X.fillStyle=g;X.fillRect(0,0,1080,1920);X.fillStyle='rgba(255,255,255,0.045)';for(let y=180;y<1740;y+=60)for(let x=30;x<1080;x+=60)X.fillRect(x,y,3,3);}
function TX(ctx,s,x,y,k,o){if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*50);const sc=0.95+0.05*Math.min(1,k);X.scale(sc,sc);ctx.text(X,s,0,0,Object.assign({align:'center',family:'body',weight:900,size:90,color:C.ink},o));X.restore();}
function PILL(ctx,s,x,y,k,o={}){if(k<=0)return;const X=ctx.X,sz=o.size||44;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y+(1-k)*30);X.font=ctx.font('body',700,sz);const w=X.measureText(s).width+sz*1.4,h=sz*1.85;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fillStyle=o.bg||C.card;X.fill();if(o.line){X.strokeStyle=o.line;X.lineWidth=3;X.stroke();}ctx.text(X,s,0,sz*0.36,{family:'body',weight:700,size:sz,color:o.color||C.ink,align:'center'});X.restore();}
function PUSH(ctx,x,y,k,f){if(k<=0)return;const X=ctx.X;X.save();X.globalAlpha=Math.min(1,k);X.translate(x,y);const s=0.92+0.08*Math.min(1,k);X.scale(s,s);f(X);X.restore();}
function person(ctx,x,y,s,col,k,name,o={}){PUSH(ctx,x,y,k,X=>{X.scale(s,s);X.fillStyle=col;X.globalAlpha*=o.dim?0.3:1;X.beginPath();X.arc(0,-62,34,0,7);X.fill();X.beginPath();X.roundRect(-58,-16,116,92,[52,52,14,14]);X.fill();if(name)ctx.text(X,name,0,140,{family:'body',weight:800,size:46,color:o.nameCol||C.ink,align:'center'});});}
function house(X,s,col){X.save();X.scale(s,s);X.fillStyle=col;X.beginPath();X.moveTo(-90,-10);X.lineTo(0,-90);X.lineTo(90,-10);X.closePath();X.fill();X.fillRect(-68,-12,136,96);X.fillStyle=C.bg;X.beginPath();X.roundRect(-18,30,36,54,[18,18,0,0]);X.fill();X.restore();}
function building(X,s,col){X.save();X.scale(s,s);X.fillStyle=col;X.beginPath();X.roundRect(-70,-130,140,230,8);X.fill();X.fillStyle=C.bg;for(let r=0;r<5;r++)for(let c=0;c<3;c++)X.fillRect(-50+c*38,-110+r*38,24,24);X.fillRect(-16,62,32,38);X.restore();}
function land(X,s,col,flag){X.save();X.scale(s,s);X.fillStyle=col+'33';X.strokeStyle=col;X.lineWidth=5;X.setLineDash([14,10]);X.beginPath();X.moveTo(-110,40);X.lineTo(-60,-40);X.lineTo(110,-40);X.lineTo(60,40);X.closePath();X.fill();X.stroke();X.setLineDash([]);if(flag!==false){X.strokeStyle=C.ink;X.lineWidth=5;X.beginPath();X.moveTo(10,0);X.lineTo(10,-120);X.stroke();X.fillStyle=col;X.beginPath();X.moveTo(10,-120);X.lineTo(70,-100);X.lineTo(10,-80);X.fill();}X.restore();}
function hourglass(X,s,col,p,rot){X.save();X.scale(s,s);X.rotate(rot||0);X.strokeStyle=col;X.lineWidth=7;X.lineJoin='round';X.beginPath();X.moveTo(-50,-80);X.lineTo(50,-80);X.lineTo(6,0);X.lineTo(50,80);X.lineTo(-50,80);X.lineTo(-6,0);X.closePath();X.stroke();X.fillStyle=C.sand;const a=1-p;X.beginPath();X.moveTo(-40*a,-8-62*a);X.lineTo(40*a,-8-62*a);X.lineTo(0,-6);X.closePath();X.fill();X.beginPath();X.moveTo(-42*p,74);X.lineTo(42*p,74);X.lineTo(0,74-56*p);X.closePath();X.fill();if(p>0&&p<1){X.fillRect(-2,-4,4,76);}X.restore();}
function envelope(X,s){X.save();X.scale(s,s);X.fillStyle=C.hi;X.fillRect(-60,-70,120,70);X.fillStyle='#b38b2a';X.font='bold 40px Inter';X.textAlign='center';X.fillText('$',0,-22);X.fillStyle='#efe6d2';X.fillRect(-90,-40,180,110);X.strokeStyle='#c9bda3';X.lineWidth=4;X.beginPath();X.moveTo(-90,-40);X.lineTo(0,20);X.lineTo(90,-40);X.stroke();X.restore();}
function rings(X,s,col){X.save();X.scale(s,s);X.strokeStyle=col;X.lineWidth=9;X.beginPath();X.arc(-20,0,32,0,7);X.stroke();X.beginPath();X.arc(20,0,32,0,7);X.stroke();X.restore();}
function check(X,s,col,k=1){X.save();X.scale(s,s);X.fillStyle=col;X.beginPath();X.arc(0,0,40,0,7);X.fill();X.strokeStyle='#fff';X.lineWidth=9;X.lineCap='round';X.lineJoin='round';X.beginPath();X.moveTo(-18,0);X.lineTo(-5,14);if(k>0.5)X.lineTo(20,-14);X.stroke();X.restore();}
function clock(X,s,col,p){X.save();X.scale(s,s);X.strokeStyle=col;X.lineWidth=8;X.beginPath();X.arc(0,0,70,0,7);X.stroke();X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(0,-44);X.stroke();X.save();X.rotate(p*Math.PI*2);X.beginPath();X.moveTo(0,0);X.lineTo(0,-56);X.strokeStyle=C.acc;X.stroke();X.restore();X.restore();}
function magnifier(X,s,col){X.save();X.scale(s,s);X.strokeStyle=col;X.lineWidth=12;X.fillStyle='rgba(255,255,255,0.08)';X.beginPath();X.arc(0,0,80,0,7);X.fill();X.stroke();X.lineCap='round';X.lineWidth=20;X.beginPath();X.moveTo(58,58);X.lineTo(130,130);X.stroke();X.restore();}
function bubble(X,s,col){X.save();X.scale(s,s);X.fillStyle=col;X.beginPath();X.roundRect(-80,-55,160,100,30);X.fill();X.beginPath();X.moveTo(-30,40);X.lineTo(-50,80);X.lineTo(5,42);X.fill();X.fillStyle=C.bg;for(let i=-1;i<=1;i++){X.beginPath();X.arc(i*36,-5,10,0,7);X.fill();}X.restore();}
function gov(X,s,col){X.save();X.scale(s,s);X.fillStyle=col;X.beginPath();X.moveTo(-110,-50);X.lineTo(0,-110);X.lineTo(110,-50);X.closePath();X.fill();for(let i=0;i<4;i++)X.fillRect(-90+i*55,-40,24,110);X.fillRect(-115,72,230,22);X.restore();}
function stamp(ctx,s,x,y,k,col,size=110,rot=-0.12){if(k<=0)return;const X=ctx.X;X.save();X.translate(x,y);X.rotate(rot);const sc=1+0.35*(1-Math.min(1,k));X.scale(sc,sc);X.globalAlpha=Math.min(1,k*1.4);X.font=ctx.font('body',900,size);const w=X.measureText(s).width+size*0.8,h=size*1.5;X.strokeStyle=col;X.lineWidth=10;X.beginPath();X.roundRect(-w/2,-h/2,w,h,18);X.stroke();ctx.text(X,s,0,size*0.36,{family:'body',weight:900,size,color:col,align:'center'});X.restore();}
function shake(ctx,t,t0,amp=14){const k=ctx.prog(t,t0,t0+0.35);if(k<=0||k>=1)return;const a=amp*(1-k);ctx.X.translate(Math.sin(t*90)*a,Math.cos(t*77)*a);}

MOTION.scene({ id:'s13', draw(t,lt,ctx){
BG(ctx); const X=ctx.X;
const qs=[[260,520],[820,600],[400,760],[700,430]]; qs.forEach(([x,y],i)=>{const k=ctx.at(t,WS(ctx,'l23',2)+i*0.12,WS(ctx,'l23',2)+0.3+i*0.12,'expoOut');const out=ctx.at(t,WS(ctx,'l24',1)-0.2,WS(ctx,'l24',1),'cubicIn');ctx.text(X,'؟',x,y,{family:'body',weight:900,size:120,color:i%2?C.hi:C.mut,align:'center',alpha:k*(1-out)});});
TX(ctx,'تساؤلات',540,380,K(ctx,t,'l23',2)*(1-ctx.at(t,WS(ctx,'l24',1)-0.2,WS(ctx,'l24',1))),{size:90});
PUSH(ctx,540,1020,K(ctx,t,'l23',6,0.35)*(1-ctx.at(t,WS(ctx,'l24',1)-0.2,WS(ctx,'l24',1))),Y=>gov(Y,1,C.ink));
TX(ctx,'الجهات المختصة',540,1230,K(ctx,t,'l23',6)*(1-ctx.at(t,WS(ctx,'l24',1)-0.2,WS(ctx,'l24',1))),{size:70,color:C.sand});
const iv=K(ctx,t,'l24',1,0.35);
if(iv>0){TX(ctx,'التحقيق',540,380,iv,{size:110,color:C.hi});
X.save();X.globalAlpha=Math.min(1,iv);X.translate(540,880);X.fillStyle=C.card;X.beginPath();X.roundRect(-400,-200,800,400,24);X.fill();
[['المالك','ماجد'],['التسجيل','']].forEach(([a,b],i)=>{const y=-80+i*130;X.fillStyle='rgba(255,255,255,0.05)';X.fillRect(-360,y-50,720,100);ctx.text(X,a,250,y+14,{family:'body',weight:700,size:44,color:C.mut,align:'center'});if(b)ctx.text(X,b,-120,y+14,{family:'body',weight:800,size:48,color:C.ink,align:'center'});});X.restore();
const sw=ctx.prog(t,WS(ctx,'l24',1),WS(ctx,'l25',4)); PUSH(ctx,700-460*Math.sin(sw*Math.PI)+(sw>0.5?0:0),820+80*Math.sin(sw*Math.PI*2),iv,Y=>magnifier(Y,1,C.ink));}
stamp(ctx,'نظامي',420,1010,K(ctx,t,'l25',6,0.25),C.acc,70,-0.08);
TX(ctx,'كل شي يبين نظامي',540,1400,K(ctx,t,'l25',4),{size:64,color:C.ink});

} });
