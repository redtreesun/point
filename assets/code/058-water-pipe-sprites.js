/* POINT STUDIO — 058 물길 마법사 v4 · 스프라이트 코드 (v4에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,pipe,district,wizard,source,drop,boss} */
(function(){
var W=390,H=800,PAL=['#10101a','#f2c14e','#5fc9f8','#2d6a9f','#9b5de5'];
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
/* ---------- 아트 (GameSprites) — 스테인드글라스 도시 ---------- */
var GameSprites=(function(){
 function glass(c,x,y,r,col,alpha){c.save();if(alpha)c.globalAlpha=alpha;c.beginPath();
  for(var i=0;i<6;i++){var a=i/6*6.283+0.52;if(i===0)c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);else c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}
  c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='rgba(10,10,18,.85)';c.lineWidth=3;c.stroke();c.restore();}
 function bg(c,t,tint){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141a30');g.addColorStop(.55,'#10101a');g.addColorStop(1,'#0a1420');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  var cols=[PAL[3],PAL[4],'#1d4e6e','#3a2a6e'];
  for(var i=0;i<16;i++){var x=(i*83)%W,y=40+((i*137)%(H-80));
   glass(c,x,y,44+((i*29)%26),cols[i%4],0.34+0.1*Math.sin(t*0.7+i));}
  c.fillStyle='rgba(6,8,16,.55)';c.fillRect(0,0,W,H);
  if(tint){c.globalAlpha=.10;c.fillStyle=tint;c.fillRect(0,0,W,H);c.globalAlpha=1;}
  /* 별/물빛 반짝임 */
  c.fillStyle='#cfeaff';for(var s=0;s<36;s++){var sx=(s*97)%W,sy=(s*61)%300;
   c.globalAlpha=.25+.55*Math.abs(Math.sin(t*1.6+s*1.7));c.fillRect(sx,sy,2,2);}
  c.globalAlpha=1;
 }
 function pipe(c,x,y,size,mask,flowing,t,leaking){
  var h=size/2,w=size*0.34;
  c.save();c.translate(x,y);
  /* 외피 */
  c.strokeStyle='#0d1522';c.lineWidth=w+7;c.lineCap='round';
  var dirs=[[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]],i,d;
  for(i=0;i<4;i++){d=dirs[i];if(mask&d[2]){c.beginPath();c.moveTo(0,0);c.lineTo(d[0]*h,d[1]*h);c.stroke();}}
  c.beginPath();c.arc(0,0,w*0.62,0,6.283);c.fillStyle='#0d1522';c.fill();
  /* 금속 몸통 */
  var grad=c.createLinearGradient(-h,-h,h,h);
  grad.addColorStop(0,flowing?'#7fd4ff':'#5b6b82');grad.addColorStop(.5,flowing?'#2d8fc9':'#3d4a5f');grad.addColorStop(1,flowing?'#1668a8':'#2a3547');
  c.strokeStyle=grad;c.lineWidth=w;
  for(i=0;i<4;i++){d=dirs[i];if(mask&d[2]){c.beginPath();c.moveTo(0,0);c.lineTo(d[0]*h,d[1]*h);c.stroke();}}
  c.beginPath();c.arc(0,0,w*0.58,0,6.283);c.fillStyle=grad;c.fill();
  /* 이음쇠 볼트 */
  c.fillStyle='#f2c14e';c.beginPath();c.arc(0,0,3.4,0,6.283);c.fill();
  /* 흐르는 물: 빛줄기 + 기포 */
  if(flowing){c.strokeStyle='rgba(190,240,255,.9)';c.lineWidth=w*0.36;c.lineCap='round';
   for(i=0;i<4;i++){d=dirs[i];if(mask&d[2]){c.beginPath();c.moveTo(d[0]*-h*0.7,d[1]*-h*0.7);c.lineTo(d[0]*h*0.92,d[1]*h*0.92);c.stroke();}}
   c.fillStyle='#ffffff';
   for(i=0;i<4;i++){d=dirs[i];if(mask&d[2]){var ph=((t*1.5)+(x+y)*0.01)%1;
    c.globalAlpha=.95;c.beginPath();c.arc(d[0]*h*(ph*1.7-0.85),d[1]*h*(ph*1.7-0.85),2.6,0,6.283);c.fill();}}
   c.globalAlpha=1;}
  if(leaking){c.strokeStyle='#ff5a6e';c.lineWidth=3;c.beginPath();c.arc(0,0,w*0.85+Math.sin(t*10)*2,0,6.283);c.stroke();
   c.fillStyle='#ff5a6e';c.font='800 15px sans-serif';c.textAlign='center';c.fillText('!',0,-w-4);}
  c.restore();
 }
 var KIND_ART={house:['#f2c14e','#8a5a2b'],farm:['#7ee787','#2f7a3d'],clinic:['#ffffff','#e5534b'],
  bath:['#5fc9f8','#2d6a9f'],school:['#ffb86b','#9b5de5'],factory:['#c9d1d9','#57606a'],fountain:['#aee6ff','#2d6a9f']};
 function district(c,x,y,size,kind,supplied,thirst,t,abandoned){
  var a=KIND_ART[kind]||KIND_ART.house,s=size/48;
  c.save();c.translate(x,y);c.scale(s,s);
  if(abandoned)c.globalAlpha=.45;
  var bob=supplied?Math.sin(t*3+x*0.05)*1.4:0;c.translate(0,bob);
  /* 몸통 */
  c.fillStyle=supplied?a[0]:'#4a4a58';
  c.strokeStyle='#0d0d16';c.lineWidth=2.5;
  if(kind==='farm'){c.beginPath();c.moveTo(-17,14);c.lineTo(-17,-2);c.lineTo(0,-15);c.lineTo(17,-2);c.lineTo(17,14);c.closePath();c.fill();c.stroke();
   c.strokeStyle=supplied?'#2f7a3d':'#333';c.lineWidth=3;
   for(var i=-1;i<=1;i++){c.beginPath();c.moveTo(i*10,14);c.quadraticCurveTo(i*10-4,2,i*10,-6-Math.abs(Math.sin(t*2+i))*3);c.stroke();}}
  else if(kind==='fountain'){c.fillStyle=supplied?'#2d8fc9':'#444';c.beginPath();c.ellipse(0,12,18,7,0,0,6.283);c.fill();c.stroke();
   c.strokeStyle=supplied?'#aee6ff':'#666';c.lineWidth=3;
   for(var j=-1;j<=1;j++){c.beginPath();c.moveTo(0,10);c.quadraticCurveTo(j*11,-8-Math.sin(t*4+j)*3,j*15,10);c.stroke();}}
  else{c.beginPath();c.rect(-15,-4,30,19);c.fill();c.stroke();
   c.fillStyle=supplied?a[1]:'#33333f';c.beginPath();
   if(kind==='factory'){c.rect(-15,-14,12,10);c.rect(2,-19,9,15);}
   else{c.moveTo(-18,-4);c.lineTo(0,-18);c.lineTo(18,-4);c.closePath();}
   c.fill();c.stroke();
   /* 창문: 급수되면 켜진다 */
   c.fillStyle=supplied?'#fff3b0':'#22222e';
   c.fillRect(-10,1,7,7);c.fillRect(3,1,7,7);
   if(kind==='clinic'){c.fillStyle=supplied?'#e5534b':'#555';c.fillRect(-2.5,-13,5,11);c.fillRect(-5.5,-10,11,5);}
   if(kind==='bath'){c.strokeStyle=supplied?'#dff5ff':'#555';c.lineWidth=2.4;
    for(var k=-1;k<=1;k++){c.beginPath();c.moveTo(k*8,-16);c.quadraticCurveTo(k*8+4,-21,k*8,-26-Math.sin(t*3+k)*2);c.stroke();}}
  }
  /* 갈증 게이지 */
  if(!abandoned){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(-16,19,32,4.5);
   c.fillStyle=thirst>55?'#5fc9f8':(thirst>28?'#f2c14e':'#ff5a6e');
   c.fillRect(-16,19,32*clamp(thirst,0,100)/100,4.5);}
  c.restore();
 }
 function wizard(c,x,y,t,casting){
  c.save();c.translate(x,y+Math.sin(t*2.2)*2.2);
  c.fillStyle='#2d6a9f';c.strokeStyle='#0d0d16';c.lineWidth=2;
  c.beginPath();c.moveTo(-9,16);c.quadraticCurveTo(-11,-2,0,-6);c.quadraticCurveTo(11,-2,9,16);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffd9b3';c.beginPath();c.arc(0,-10,7.5,0,6.283);c.fill();c.stroke();
  c.fillStyle='#9b5de5';c.beginPath();c.moveTo(-11,-13);c.lineTo(2,-30-Math.sin(t*3)*1.5);c.lineTo(11,-13);c.closePath();c.fill();c.stroke();
  c.fillStyle='#f2c14e';c.fillRect(-11,-15,22,3.4);
  c.fillStyle='#222';c.beginPath();c.arc(-2.6,-10,1.3,0,6.283);c.arc(2.6,-10,1.3,0,6.283);c.fill();
  /* 지팡이 */
  var wa=casting?Math.sin(t*14)*0.5:-0.5;
  c.save();c.translate(9,-4);c.rotate(wa);c.strokeStyle='#8a5a2b';c.lineWidth=3;
  c.beginPath();c.moveTo(0,8);c.lineTo(7,-13);c.stroke();
  c.fillStyle='#5fc9f8';c.beginPath();c.arc(7,-15,4+Math.sin(t*6)*1,0,6.283);c.fill();
  c.fillStyle='rgba(174,230,255,.5)';c.beginPath();c.arc(7,-15,8+Math.sin(t*6)*2,0,6.283);c.fill();c.restore();
  c.restore();
 }
 function source(c,x,y,size,level,t){
  c.save();c.translate(x,y);
  /* 저수탑 */
  c.fillStyle='#1d3a55';c.strokeStyle='#0d0d16';c.lineWidth=2.5;
  c.beginPath();c.rect(-17,-20,34,38);c.fill();c.stroke();
  var lh=34*clamp(level,0,1);
  var g=c.createLinearGradient(0,18-lh,0,18);g.addColorStop(0,'#7fd4ff');g.addColorStop(1,'#1668a8');
  c.fillStyle=g;c.fillRect(-14,18-lh,28,lh);
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();
  for(var i=0;i<=4;i++){var wx=-14+i*7,wy=18-lh+Math.sin(t*4+i*1.6)*1.6;if(i===0)c.moveTo(wx,wy);else c.lineTo(wx,wy);}
  c.stroke();
  c.fillStyle='#f2c14e';c.beginPath();c.moveTo(-19,-20);c.lineTo(0,-33);c.lineTo(19,-20);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fff';c.font='800 13px sans-serif';c.textAlign='center';c.fillText('💧',0,8);
  c.restore();
 }
 function drop(c,x,y,r,t){c.save();c.translate(x,y+Math.sin((t||0)*3)*2);
  c.fillStyle=PAL[2];c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r,r*0.4,0,r);
  c.quadraticCurveTo(-r,r*0.4,0,-r);c.fill();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;c.stroke();
  c.fillStyle='#fff';c.beginPath();c.arc(-r*0.3,0,r*0.2,0,6.283);c.fill();c.restore();}
 function boss(c,b,t){ /* 가뭄왕 (사건 연출용) */
  var x=(b&&b.x)||0,y=(b&&b.y)||0,r=(b&&b.r)||34;
  c.save();c.translate(x,y+Math.sin(t*2)*3);glass(c,0,0,r,'#8a4b2b',0.95);glass(c,0,0,r*0.55,'#c97b3d',0.95);
  c.fillStyle='#fff';c.beginPath();c.arc(-r*.28,-r*.14,r*.14,0,6.283);c.fill();c.beginPath();c.arc(r*.28,-r*.14,r*.14,0,6.283);c.fill();
  c.fillStyle='#201503';c.beginPath();c.arc(-r*.28,-r*.14,r*.06,0,6.283);c.fill();c.beginPath();c.arc(r*.28,-r*.14,r*.06,0,6.283);c.fill();
  c.strokeStyle='#201503';c.lineWidth=3;c.beginPath();c.arc(0,r*.34,r*.3,3.5,5.9);c.stroke();c.restore();}
 return{bg:bg,pipe:pipe,district:district,wizard:wizard,source:source,drop:drop,boss:boss,glass:glass};
})();
window.GameSprites=GameSprites;
window.POINT_SPRITES=window.GameSprites;
})();
