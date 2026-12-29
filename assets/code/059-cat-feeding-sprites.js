/* POINT STUDIO — 059 고양이 밥 배달 v4 · 스프라이트 코드 (v4 게임에서 추출)
   사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,cat,bowl,courier,base,dog}
   bg(ctx,t,alleyIndex,rain) · cat(ctx,x,y,scale,typeIndex,t,mood) · courier(ctx,x,y,t,moving,carry,cap) */
(function(){
'use strict';
var W=390,H=800;
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
var CATS=[
 {n:'치즈냥',body:'#f0a35e',dark:'#d97f3e',belly:'#ffe3c2',need:2,rate:1.05,coin:1.5,trust:1,desc:'많이 먹지만 동전을 물어온다'},
 {n:'까망냥',body:'#3a3a4a',dark:'#262633',belly:'#5a5a70',need:1,rate:0.72,coin:1,trust:1,desc:'밤에 강해 허기가 느리다'},
 {n:'삼색냥',body:'#fdf3e0',dark:'#e07a5f',belly:'#ffffff',need:1,rate:1,coin:1,trust:1.8,desc:'신뢰를 듬뿍 준다',patch:'#3d405b'},
 {n:'턱시도냥',body:'#2e2e3e',dark:'#1d1d29',belly:'#fdf0d5',need:1,rate:1.3,coin:1.2,trust:1,desc:'성격 급함. 허기가 빠르다'},
 {n:'고등어냥',body:'#9db4c0',dark:'#6d8797',belly:'#e8f0f2',need:1,rate:0.95,coin:1,trust:1.2,desc:'이웃 고양이 허기도 조금 채워준다',stripe:1},
 {n:'대장냥',body:'#c96f4a',dark:'#9c4f30',belly:'#f2cc8f',need:3,rate:1.45,coin:3,trust:3,desc:'골목의 왕. 밥 3그릇을 요구한다',king:1}
];
var ALLEYS=[
 {n:'첫 골목',sub:'배고픈 고양이가 나타났다',sky:['#2b2a52','#4a4470'],roof:'#1d1b36',spots:[[70,180],[320,170],[105,320],[290,330],[65,475],[325,480],[195,255]]},
 {n:'좁은 담장',sub:'밥그릇이 하나씩 늘어난다',sky:['#26304f','#3f5a6b'],roof:'#182238',spots:[[60,165],[195,150],[330,175],[85,330],[305,320],[70,490],[320,495]]},
 {n:'시장 뒤편',sub:'고양이들이 줄을 선다',sky:['#3a2a4d','#6b4460'],roof:'#241a33',spots:[[75,175],[315,160],[195,270],[60,380],[330,390],[110,510],[285,515]]},
 {n:'지붕 위',sub:'대장냥의 등장',sky:['#1f2a4a','#33506b'],roof:'#141d33',spots:[[65,155],[325,150],[120,300],[270,295],[195,410],[70,520],[320,525]]},
 {n:'골목의 왕',sub:'대장냥에게 밥을 배달하라',sky:['#2a2145','#5a3a5e'],roof:'#1a1530',spots:[[195,150],[65,270],[325,270],[95,430],[295,430],[70,545],[320,545]]}
];
/* ===== 아트: 밤 골목·고양이·배달원 (GameSprites) ===== */
var GameSprites=(function(){
 function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);
  c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
 function bg(c,t,alley,rain){
  var A=ALLEYS[alley]||ALLEYS[0];
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,A.sky[0]);g.addColorStop(.62,A.sky[1]);g.addColorStop(1,'#241d38');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 별·달 */
  for(var i=0;i<70;i++){var sx=(i*53)%W,sy=(i*97)%330;
   c.globalAlpha=.35+.55*Math.abs(Math.sin(t*1.3+i));c.fillStyle='#fff6d8';
   c.fillRect(sx,sy,i%5===0?2.4:1.4,i%5===0?2.4:1.4);}
  c.globalAlpha=1;
  var mg=c.createRadialGradient(332,86,8,332,86,58);
  mg.addColorStop(0,'rgba(253,240,213,.5)');mg.addColorStop(1,'rgba(253,240,213,0)');
  c.fillStyle=mg;c.beginPath();c.arc(332,86,58,0,6.29);c.fill();
  c.fillStyle='#fdf0d5';c.beginPath();c.arc(332,86,24,0,6.29);c.fill();
  c.fillStyle=A.sky[0];c.beginPath();c.arc(343,79,20,0,6.29);c.fill();
  /* 지붕·건물 실루엣 + 창문 */
  c.fillStyle=A.roof;
  var roofs=[[0,300,86,360],[58,238,78,420],[300,252,90,410],[248,318,70,340],[0,470,52,240],[340,462,50,248]];
  roofs.forEach(function(r){c.fillRect(r[0],r[1],r[2],r[3]);
   c.beginPath();c.moveTo(r[0]-5,r[1]);c.lineTo(r[0]+r[2]/2,r[1]-26);c.lineTo(r[0]+r[2]+5,r[1]);c.closePath();c.fill();});
  for(var wI=0;wI<42;wI++){var bx=roofs[wI%roofs.length];
   var wx=bx[0]+8+((wI*29)%Math.max(20,bx[2]-24)),wy=bx[1]+22+((wI*47)%Math.max(40,bx[3]-70));
   c.fillStyle=(wI%4===0)?'rgba(120,130,170,.5)':'rgba(242,204,143,'+(0.55+0.35*Math.sin(t+wI))+')';
   c.fillRect(wx,wy,9,12);}
  /* 골목 바닥 */
  var fg=c.createLinearGradient(0,560,0,H);fg.addColorStop(0,'#3a3358');fg.addColorStop(1,'#241d38');
  c.fillStyle=fg;c.beginPath();c.moveTo(28,800);c.lineTo(105,560);c.lineTo(285,560);c.lineTo(362,800);c.closePath();c.fill();
  c.strokeStyle='rgba(253,240,213,.13)';c.lineWidth=2;
  for(var s=0;s<6;s++){var yy=585+s*38;c.beginPath();c.moveTo(96-s*11,yy);c.lineTo(294+s*11,yy);c.stroke();}
  /* 가로등·전선 */
  c.strokeStyle='rgba(15,12,30,.8)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(0,150);c.quadraticCurveTo(195,205,390,140);c.stroke();
  c.beginPath();c.moveTo(0,205);c.quadraticCurveTo(195,255,390,198);c.stroke();
  [[46,168],[195,190],[344,162]].forEach(function(L,i){
   var flick=rain?(0.75+0.25*Math.sin(t*23+i*9)):1;
   var lg=c.createRadialGradient(L[0],L[1],3,L[0],L[1],66);
   lg.addColorStop(0,'rgba(242,204,143,'+(0.55*flick)+')');lg.addColorStop(1,'rgba(242,204,143,0)');
   c.fillStyle=lg;c.beginPath();c.arc(L[0],L[1],66,0,6.29);c.fill();
   c.strokeStyle='#17122a';c.lineWidth=3;c.beginPath();c.moveTo(L[0],L[1]-16);c.lineTo(L[0],L[1]-4);c.stroke();
   c.fillStyle='#f2cc8f';rr(c,L[0]-7,L[1]-5,14,17,5);c.fill();
   c.strokeStyle='#17122a';c.lineWidth=1.6;rr(c,L[0]-7,L[1]-5,14,17,5);c.stroke();});
  /* 담장·화분 */
  c.fillStyle='#2c2547';c.fillRect(0,648,86,10);c.fillRect(304,648,86,10);
  for(var f=0;f<7;f++){c.fillRect(4+f*12,624,6,34);c.fillRect(308+f*12,624,6,34);}
  [[28,712],[352,718],[52,758],[330,762]].forEach(function(p,i){
   c.fillStyle='#b85c43';c.beginPath();c.moveTo(p[0]-11,p[1]);c.lineTo(p[0]+11,p[1]);
   c.lineTo(p[0]+8,p[1]+17);c.lineTo(p[0]-8,p[1]+17);c.closePath();c.fill();
   c.strokeStyle='#81b29a';c.lineWidth=3;c.lineCap='round';
   for(var l=-1;l<=1;l++){c.beginPath();c.moveTo(p[0],p[1]);
    c.quadraticCurveTo(p[0]+l*9,p[1]-13,p[0]+l*14,p[1]-19-Math.abs(l)*-3+Math.sin(t*2+i)*2);c.stroke();}});
 }
 function cat(c,x,y,s,type,t,mood){
  var C=CATS[type]||CATS[0],bob=Math.sin(t*2.4+x)*1.6*s;
  c.save();c.translate(x,y+bob);c.scale(s,s);
  c.fillStyle='rgba(10,8,24,.35)';c.beginPath();c.ellipse(0,17-bob,25,6,0,0,6.29);c.fill();
  /* 꼬리 */
  c.strokeStyle=C.dark;c.lineWidth=6;c.lineCap='round';c.beginPath();
  c.moveTo(17,9);c.quadraticCurveTo(34,4,31,-15+Math.sin(t*3.2+x)*5);c.stroke();
  c.strokeStyle=C.body;c.lineWidth=4;c.beginPath();
  c.moveTo(17,9);c.quadraticCurveTo(33,3,30,-14+Math.sin(t*3.2+x)*5);c.stroke();
  /* 몸통·배 */
  c.fillStyle=C.body;c.beginPath();c.ellipse(0,6,23,16,0,0,6.29);c.fill();
  c.fillStyle=C.belly;c.beginPath();c.ellipse(-3,11,13,9,0,0,6.29);c.fill();
  if(C.patch){c.fillStyle=C.patch;c.beginPath();c.ellipse(11,0,9,8,.5,0,6.29);c.fill();
   c.fillStyle=C.dark;c.beginPath();c.ellipse(-13,2,8,7,-.4,0,6.29);c.fill();}
  if(C.stripe){c.strokeStyle=C.dark;c.lineWidth=3;
   [-10,0,10].forEach(function(sx){c.beginPath();c.moveTo(sx,-7);c.quadraticCurveTo(sx+3,2,sx,10);c.stroke();});}
  /* 발 */
  c.fillStyle=C.dark;[-13,9].forEach(function(fx){c.beginPath();c.ellipse(fx,20,7,4,0,0,6.29);c.fill();});
  /* 머리·귀 */
  c.fillStyle=C.body;
  [[-13,-24],[7,-24]].forEach(function(e){c.beginPath();c.moveTo(e[0],e[1]+8);
   c.lineTo(e[0]+4,e[1]-6);c.lineTo(e[0]+11,e[1]+7);c.closePath();c.fill();
   c.fillStyle='#f4a7b9';c.beginPath();c.moveTo(e[0]+3,e[1]+5);c.lineTo(e[0]+5,e[1]-2);
   c.lineTo(e[0]+8,e[1]+5);c.closePath();c.fill();c.fillStyle=C.body;});
  c.beginPath();c.arc(-2,-13,17,0,6.29);c.fill();
  if(C.patch){c.fillStyle=C.dark;c.beginPath();c.arc(8,-19,7,0,6.29);c.fill();}
  if(C.stripe){c.strokeStyle=C.dark;c.lineWidth=2.4;
   [-7,-2,3].forEach(function(sx){c.beginPath();c.moveTo(sx,-29);c.lineTo(sx,-22);c.stroke();});}
  /* 얼굴 */
  var blink=(Math.sin(t*0.9+x*1.7)>0.96),happy=mood==='happy',angry=mood==='angry';
  c.strokeStyle='#221d33';c.fillStyle='#221d33';c.lineWidth=2.2;c.lineCap='round';
  [-9,5].forEach(function(ex){
   if(happy||blink){c.beginPath();c.arc(ex,-14,3.4,3.4,6.0);c.stroke();}
   else{c.beginPath();c.ellipse(ex,-14,2.6,3.6,0,0,6.29);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(ex+0.9,-15.4,0.9,0,6.29);c.fill();c.fillStyle='#221d33';}});
  if(angry){c.beginPath();c.moveTo(-13,-20);c.lineTo(-5,-17);c.moveTo(9,-20);c.lineTo(1,-17);c.stroke();}
  c.fillStyle='#e07a8a';c.beginPath();c.moveTo(-4,-9);c.lineTo(0,-9);c.lineTo(-2,-6.4);c.closePath();c.fill();
  c.strokeStyle='#221d33';c.lineWidth=1.7;c.beginPath();
  if(happy){c.arc(-2,-7,4.5,0.25,2.9);}else if(angry){c.arc(-2,-1.5,3.6,3.5,5.9);}
  else{c.moveTo(-2,-6.4);c.quadraticCurveTo(-2,-4,-5,-4.4);c.moveTo(-2,-6.4);c.quadraticCurveTo(-2,-4,1,-4.4);}
  c.stroke();
  c.strokeStyle='rgba(34,29,51,.45)';c.lineWidth=1.2;
  [-1,1].forEach(function(d){for(var wi=0;wi<2;wi++){c.beginPath();
   c.moveTo(-2+d*8,-8+wi*3.4);c.lineTo(-2+d*19,-10+wi*5);c.stroke();}});
  if(C.king){c.fillStyle='#f2cc8f';c.beginPath();
   c.moveTo(-14,-31);c.lineTo(-11,-41);c.lineTo(-5,-33);c.lineTo(-1,-43);c.lineTo(4,-33);
   c.lineTo(9,-41);c.lineTo(11,-30);c.closePath();c.fill();
   c.fillStyle='#e07a5f';c.beginPath();c.arc(-1,-34,2.6,0,6.29);c.fill();
   c.fillStyle='#81b29a';c.beginPath();c.arc(-1,2,4.6,0,6.29);c.fill();
   c.fillStyle='#fdf0d5';c.font='900 7px sans-serif';c.textAlign='center';c.fillText('王',-1,4.6);}
  c.restore();
 }
 function bowl(c,x,y,fill,t){
  c.save();c.translate(x,y);
  c.fillStyle='rgba(10,8,24,.3)';c.beginPath();c.ellipse(0,7,19,4.5,0,0,6.29);c.fill();
  c.fillStyle='#3d405b';c.beginPath();c.moveTo(-19,-3);c.lineTo(19,-3);
  c.quadraticCurveTo(15,9,0,9);c.quadraticCurveTo(-15,9,-19,-3);c.fill();
  c.fillStyle='#e07a5f';c.fillRect(-19,-6,38,4.5);
  if(fill>0){c.fillStyle='#a9713f';c.beginPath();c.ellipse(0,-6,15,4.6,0,0,6.29);c.fill();
   c.fillStyle='#c98d52';[-8,-2,5].forEach(function(kx,i){
    c.beginPath();c.arc(kx,-7.6-(i%2),3.1,0,6.29);c.fill();});}
  c.fillStyle='#fdf0d5';c.font='900 8px sans-serif';c.textAlign='center';c.fillText('🐾',0,5.5);
  c.restore();
 }
 function courier(c,x,y,t,moving,carry,cap){
  var bob=moving?Math.abs(Math.sin(t*11))*3:Math.sin(t*2.2)*1.2;
  c.save();c.translate(x,y-bob);
  c.fillStyle='rgba(10,8,24,.38)';c.beginPath();c.ellipse(0,24+bob,24,5.5,0,0,6.29);c.fill();
  /* 자전거 */
  c.strokeStyle='#17122a';c.lineWidth=3.4;
  [-17,17].forEach(function(wx){c.beginPath();c.arc(wx,17,10.5,0,6.29);c.stroke();
   c.lineWidth=1.4;for(var sp=0;sp<3;sp++){var a=t*(moving?9:0)+sp*2.1;
    c.beginPath();c.moveTo(wx,17);c.lineTo(wx+Math.cos(a)*10,17+Math.sin(a)*10);c.stroke();}c.lineWidth=3.4;});
  c.strokeStyle='#e07a5f';c.lineWidth=3.6;c.lineCap='round';c.beginPath();
  c.moveTo(-17,17);c.lineTo(-3,1);c.lineTo(13,2);c.lineTo(17,17);c.moveTo(-3,1);c.lineTo(3,17);c.lineTo(17,17);c.stroke();
  /* 다리 페달 */
  var pa=moving?t*11:0.6;
  c.strokeStyle='#3d405b';c.lineWidth=5;c.beginPath();
  c.moveTo(-2,-8);c.lineTo(3+Math.cos(pa)*7,13+Math.sin(pa)*5);
  c.moveTo(-2,-8);c.lineTo(3+Math.cos(pa+3.14)*7,13+Math.sin(pa+3.14)*5);c.stroke();
  /* 몸통·배낭 */
  c.fillStyle='#81b29a';rr(c,-11,-27,19,21,7);c.fill();
  c.fillStyle='#f2cc8f';rr(c,-19,-25,11,17,5);c.fill();
  c.fillStyle='#e07a5f';c.fillRect(-19,-19,11,4);
  c.strokeStyle='#f2c49b';c.lineWidth=5;c.beginPath();
  c.moveTo(5,-22);c.quadraticCurveTo(15,-16,15,-4);c.stroke();
  /* 머리·모자 */
  c.fillStyle='#f2c49b';c.beginPath();c.arc(0,-35,10.5,0,6.29);c.fill();
  c.fillStyle='#3d405b';c.beginPath();c.arc(0,-38,10.8,3.3,6.1);c.fill();
  c.fillRect(2,-40,15,4);
  c.fillStyle='#221d33';c.beginPath();c.arc(4.5,-34,1.7,0,6.29);c.fill();
  c.strokeStyle='#221d33';c.lineWidth=1.6;c.beginPath();c.arc(4,-30.5,3.4,0.3,2.2);c.stroke();
  /* 휴대 사료 게이지 */
  if(cap>0){c.fillStyle='rgba(20,16,38,.75)';rr(c,-17,-58,34,9,4.5);c.fill();
   c.fillStyle=carry>0?'#f2cc8f':'#e07a5f';if(carry>0){rr(c,-15.5,-56.5,31*clamp(carry/cap,0,1),6,3);c.fill();}
   c.fillStyle='#fff';c.font='900 8px sans-serif';c.textAlign='center';c.fillText('🍚'+carry,0,-49.5);}
  c.restore();
 }
 function base(c,x,y,t){
  c.save();c.translate(x,y);
  var g=c.createRadialGradient(0,-18,6,0,-18,86);
  g.addColorStop(0,'rgba(242,204,143,.5)');g.addColorStop(1,'rgba(242,204,143,0)');
  c.fillStyle=g;c.beginPath();c.arc(0,-18,86,0,6.29);c.fill();
  c.fillStyle='#4a3a5e';rr(c,-52,-52,104,58,9);c.fill();
  c.fillStyle='#2c2547';c.beginPath();c.moveTo(-60,-50);c.lineTo(0,-82);c.lineTo(60,-50);c.closePath();c.fill();
  c.fillStyle='#f2cc8f';rr(c,-38,-40,24,24,4);c.fill();rr(c,16,-40,24,24,4);c.fill();
  c.strokeStyle='#4a3a5e';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-26,-40);c.lineTo(-26,-16);c.moveTo(-38,-28);c.lineTo(-14,-28);
  c.moveTo(28,-40);c.lineTo(28,-16);c.moveTo(16,-28);c.lineTo(40,-28);c.stroke();
  c.fillStyle='#e07a5f';rr(c,-13,-34,26,40,6);c.fill();
  c.fillStyle='#fdf0d5';c.beginPath();c.arc(7,-15,2.6,0,6.29);c.fill();
  c.fillStyle='#fdf0d5';rr(c,-34,-76,68,19,9);c.fill();
  c.fillStyle='#3d405b';c.font='900 12px sans-serif';c.textAlign='center';c.fillText('🏠 아지트',0,-62.5);
  c.restore();
 }
 function dog(c,x,y,t){
  c.save();c.translate(x,y+Math.sin(t*6)*1.5);
  c.fillStyle='rgba(10,8,24,.35)';c.beginPath();c.ellipse(0,19,27,6,0,0,6.29);c.fill();
  c.strokeStyle='#8a6a4a';c.lineWidth=6;c.lineCap='round';c.beginPath();
  c.moveTo(20,2);c.quadraticCurveTo(34,-6,32,-18+Math.sin(t*9)*4);c.stroke();
  c.fillStyle='#a9825c';c.beginPath();c.ellipse(0,5,26,16,0,0,6.29);c.fill();
  c.fillStyle='#8a6a4a';[-16,13].forEach(function(lx){rr(c,lx-4,13,8,13,3);c.fill();});
  c.fillStyle='#b89368';c.beginPath();c.arc(-24,-9,15,0,6.29);c.fill();
  c.fillStyle='#6e5236';c.beginPath();c.ellipse(-31,-17,6,11,.5,0,6.29);c.fill();
  c.fillStyle='#c9a678';c.beginPath();c.ellipse(-36,-3,9,6.5,0,0,6.29);c.fill();
  c.fillStyle='#221d33';c.beginPath();c.arc(-43,-5,3,0,6.29);c.fill();
  c.beginPath();c.arc(-27,-12,2.6,0,6.29);c.fill();
  c.strokeStyle='#221d33';c.lineWidth=2.2;c.beginPath();
  c.moveTo(-33,-18);c.lineTo(-22,-15);c.stroke();
  c.fillStyle='#e07a5f';rr(c,-34,1,17,6,3);c.fill();
  c.restore();
 }
 return{bg:bg,cat:cat,bowl:bowl,courier:courier,base:base,dog:dog,rr:rr};
})();
window.GameSprites=GameSprites;

window.POINT_SPRITES=window.GameSprites;
window.POINT_CATS=CATS;
window.POINT_ALLEYS=ALLEYS;
})();
