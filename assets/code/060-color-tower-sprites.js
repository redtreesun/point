/* POINT STUDIO — 060 컬러 타워 사수 v4 · 스프라이트 코드 (v4에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,tower,foe,boss,bolt,prism}(ctx, ...) */
/* bg(c,t,stage) · tower(c,x,y,aim,colorIdx,charge,t,hpRatio) · foe(c,enemy,t) · boss(c,boss,t) · bolt(c,bolt) · prism(c,x,y,r,colorIdx,t) */
(function(){
'use strict';
var W=390,H=800;
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
var COLORS=[
 {n:'빨강',c:'#ff2d55',dark:'#8f1230',note:0},
 {n:'파랑',c:'#4cc9f0',dark:'#1a5f7a',note:3},
 {n:'초록',c:'#2ee66b',dark:'#14703a',note:5},
 {n:'노랑',c:'#ffd60a',dark:'#8a7303',note:7},
 {n:'보라',c:'#b26bff',dark:'#5b2a8f',note:10},
 {n:'무지개',c:'#ffffff',dark:'#888888',note:12}];
var GameSprites=(function(){
 function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
 function glow(c,col,blur){c.shadowColor=col;c.shadowBlur=blur;}
 /* 결정적 의사난수 (건물·별 배치 고정) */
 function hash(n){var x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x);}
 function bg(c,t,stage){
  var g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#070716');g.addColorStop(.55,'#141433');g.addColorStop(1,'#2a1050');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 별 */
  c.fillStyle='#cfe8ff';
  for(var i=0;i<46;i++){var sx=hash(i)*W,sy=hash(i+99)*430,tw=.35+.65*Math.abs(Math.sin(t*1.4+i));
   c.globalAlpha=tw*.8;c.fillRect(sx,sy,hash(i+7)>.85?2.4:1.4,1.4);}
  c.globalAlpha=1;
  /* 거대 프리즘 달 */
  var mx=W-72,my=118;
  var mg=c.createRadialGradient(mx,my,6,mx,my,86);
  mg.addColorStop(0,'rgba(255,45,149,.5)');mg.addColorStop(1,'rgba(255,45,149,0)');
  c.fillStyle=mg;c.beginPath();c.arc(mx,my,86,0,6.283);c.fill();
  c.save();c.translate(mx,my);c.rotate(t*.05);
  for(var k=0;k<6;k++){c.fillStyle=COLORS[k].c;c.globalAlpha=.75;
   c.beginPath();c.moveTo(0,0);c.arc(0,0,34,k*1.047,(k+1)*1.047);c.closePath();c.fill();}
  c.globalAlpha=1;c.fillStyle='#0a0a18';c.beginPath();c.arc(0,0,15,0,6.283);c.fill();
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.6;c.beginPath();c.arc(0,0,34,0,6.283);c.stroke();
  c.restore();
  /* 스카이라인 2겹 */
  var layer;
  for(layer=0;layer<2;layer++){
   var base=layer?692:660,col=layer?'#10102a':'#0b0b20',seed=layer*40+((stage||1)*13);
   c.fillStyle=col;
   for(var b=0;b<9;b++){var bw=38+hash(seed+b)*30,bx=b*46-8,bh=(layer?90:150)+hash(seed+b+20)*(layer?120:190);
    c.fillRect(bx,base-bh,bw,bh);
    if(layer){for(var wy=0;wy<7;wy++)for(var wx=0;wx<3;wx++){
     if(hash(seed+b*31+wy*7+wx)>.55){c.fillStyle=hash(seed+wy+wx+b)>.8?'#ff2d95':'rgba(76,201,240,.75)';
      c.globalAlpha=.35+.5*Math.abs(Math.sin(t*.7+b+wy));c.fillRect(bx+5+wx*11,base-bh+8+wy*17,5,7);c.globalAlpha=1;c.fillStyle=col;}}}
   }
  }
  /* 원근 그리드 바닥 */
  c.strokeStyle='rgba(76,201,240,.28)';c.lineWidth=1;
  for(var v=-6;v<=6;v++){c.beginPath();c.moveTo(W/2+v*26,692);c.lineTo(W/2+v*86,H);c.stroke();}
  for(var hz=0;hz<5;hz++){var yy=692+Math.pow(hz/4,1.7)*108;c.beginPath();c.moveTo(0,yy);c.lineTo(W,yy);c.stroke();}
  /* 방어선 */
  glow(c,'#ff2d95',12);c.strokeStyle='#ff2d95';c.lineWidth=2.6;
  c.beginPath();c.moveTo(0,684);c.lineTo(W,684);c.stroke();c.shadowBlur=0;
  c.fillStyle='rgba(255,45,149,.10)';c.fillRect(0,684,W,38);
 }
 function prism(c,x,y,r,ci,t,alpha){
  var col=ci>=5?null:COLORS[ci].c;
  c.save();c.translate(x,y);if(alpha!==undefined)c.globalAlpha=alpha;
  if(ci>=5){for(var k=0;k<5;k++){c.fillStyle=COLORS[k].c;c.beginPath();c.moveTo(0,0);
    c.arc(0,0,r,-1.571+k*1.257,-1.571+(k+1)*1.257);c.closePath();c.fill();}}
  else{var g=c.createRadialGradient(-r*.35,-r*.4,r*.15,0,0,r);
   g.addColorStop(0,'#ffffff');g.addColorStop(.35,col);g.addColorStop(1,COLORS[ci].dark);
   c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,6.283);c.fill();}
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.6;c.beginPath();c.arc(0,0,r,0,6.283);c.stroke();
  c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(-r*.32,-r*.38,r*.2,0,6.283);c.fill();
  c.restore();
 }
 function tower(c,x,y,aim,ci,charge,t,hpR){
  /* y = 타워 베이스(방어선 아래) */
  c.save();
  /* 받침 그림자 + 플랫폼 */
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(x,y+8,86,15,0,0,6.283);c.fill();
  var pg=c.createLinearGradient(x-80,0,x+80,0);
  pg.addColorStop(0,'#14142e');pg.addColorStop(.5,'#2b2b58');pg.addColorStop(1,'#14142e');
  c.fillStyle=pg;rr(c,x-82,y-14,164,22,8);c.fill();
  c.strokeStyle='rgba(76,201,240,.6)';c.lineWidth=1.4;c.stroke();
  /* 몸통: 층층이 쌓인 네온 블록 타워 */
  var tiers=[[58,30],[46,28],[34,26]],ty=y-14;
  for(var i=0;i<tiers.length;i++){var tw=tiers[i][0],th=tiers[i][1];ty-=th;
   var tg=c.createLinearGradient(x-tw,0,x+tw,0);
   tg.addColorStop(0,'#191938');tg.addColorStop(.5,'#33336b');tg.addColorStop(1,'#191938');
   c.fillStyle=tg;rr(c,x-tw,ty,tw*2,th,6);c.fill();
   c.strokeStyle=i===1?'rgba(255,45,149,.75)':'rgba(76,201,240,.55)';c.lineWidth=1.6;c.stroke();
   /* 창문 불빛 */
   for(var wn=-1;wn<=1;wn++){c.fillStyle=(Math.sin(t*2+i*3+wn)>0)?'#ffd60a':'rgba(255,214,10,.35)';
    c.fillRect(x+wn*tw*.55-4,ty+th/2-4,8,8);}
  }
  /* 포탑 헤드 + 포신 */
  var hy=ty-16;
  c.save();c.translate(x,hy);c.rotate(aim||-1.571);
  var col=ci>=5?'#ffffff':COLORS[ci].c;
  glow(c,col,16);c.fillStyle='#22224a';rr(c,0,-8,52,16,7);c.fill();
  c.strokeStyle=col;c.lineWidth=2;c.stroke();c.shadowBlur=0;
  c.fillStyle=col;c.fillRect(40,-5,12,10);
  c.restore();
  glow(c,'#4cc9f0',14);c.fillStyle='#26265a';c.beginPath();c.arc(x,hy,24,0,6.283);c.fill();c.shadowBlur=0;
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.6;c.stroke();
  /* 회전 프리즘 코어 = 장전된 색 */
  var pulse=1+Math.sin(t*5)*.07+(charge||0)*.45;
  glow(c,ci>=5?'#fff':COLORS[ci].c,22+(charge||0)*30);
  prism(c,x,hy,14*pulse,ci,t);c.shadowBlur=0;
  if(charge>0){c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();
   c.arc(x,hy,30,-1.571,-1.571+charge*6.283);c.stroke();}
  /* 체력 링 */
  if(hpR!==undefined){c.strokeStyle=hpR>.35?'rgba(46,230,107,.85)':'rgba(255,45,85,.95)';c.lineWidth=3.4;
   c.beginPath();c.arc(x,hy,33,1.571,1.571+clamp(hpR,0,1)*6.283);c.stroke();}
  c.restore();
  return hy;
 }
 function foe(c,e,t){
  var ci=e.ci,col=ci>=5?'#fff':COLORS[ci].c;
  c.save();c.translate(e.x,e.y);
  var wob=Math.sin(t*4+e.seed)*.06;
  if(e.type==='shard'){ /* 빠른 파편: 삼각형 */
   c.rotate(Math.PI+wob*2);glow(c,col,15);c.fillStyle=col;
   c.beginPath();c.moveTo(0,-e.r);c.lineTo(e.r*.85,e.r*.8);c.lineTo(-e.r*.85,e.r*.8);c.closePath();c.fill();
   c.shadowBlur=0;c.strokeStyle='#fff';c.lineWidth=1.6;c.stroke();
   c.fillStyle='#0a0a18';c.beginPath();c.arc(0,e.r*.1,3.4,0,6.283);c.fill();
  }else if(e.type==='orb'){
   glow(c,col,20);prism(c,0,0,e.r,ci,t);c.shadowBlur=0;
   c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(0,0,e.r+6+Math.sin(t*6+e.seed)*2,0,6.283);c.stroke();
  }else{
   var r=e.r*(e.type==='tank'?1.15:1);
   c.rotate(wob+(e.type==='splitter'?Math.sin(t*3+e.seed)*.16:0));
   glow(c,col,e.type==='rainbow'?26:16);
   if(ci>=5){for(var k=0;k<5;k++){c.fillStyle=COLORS[k].c;
     c.fillRect(-r+k*(2*r/5),-r,2*r/5+1,2*r);}}
   else{var g=c.createLinearGradient(-r,-r,r,r);
    g.addColorStop(0,'#ffffff');g.addColorStop(.28,col);g.addColorStop(1,COLORS[ci].dark);
    c.fillStyle=g;rr(c,-r,-r,r*2,r*2,r*.32);c.fill();}
   c.shadowBlur=0;
   c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=2;rr(c,-r,-r,r*2,r*2,r*.32);c.stroke();
   /* 안쪽 코어 (탱크는 2번째 색) */
   if(e.type==='tank'&&e.ci2!==undefined&&e.hp>e.mhp*.45){
    c.fillStyle=COLORS[e.ci2].c;rr(c,-r*.52,-r*.52,r*1.04,r*1.04,r*.2);c.fill();
    c.strokeStyle='#fff';c.lineWidth=1.6;c.stroke();}
   else{c.fillStyle='rgba(10,10,24,.55)';rr(c,-r*.5,-r*.5,r,r,r*.22);c.fill();}
   /* 눈 */
   var ey=-r*.08;
   c.fillStyle='#fff';c.beginPath();c.arc(-r*.3,ey,r*.17,0,6.283);c.arc(r*.3,ey,r*.17,0,6.283);c.fill();
   c.fillStyle='#0a0a18';c.beginPath();c.arc(-r*.3,ey+r*.05,r*.09,0,6.283);c.arc(r*.3,ey+r*.05,r*.09,0,6.283);c.fill();
   /* 입: 화남 */
   c.strokeStyle='#0a0a18';c.lineWidth=2.2;c.beginPath();
   c.moveTo(-r*.3,r*.42);c.lineTo(-r*.1,r*.3);c.lineTo(r*.1,r*.42);c.lineTo(r*.3,r*.3);c.stroke();
   if(e.type==='mirror'){c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=2.4;
    c.beginPath();c.moveTo(-r*.7,r*.7);c.lineTo(r*.7,-r*.7);c.stroke();
    c.beginPath();c.moveTo(-r*.25,r*.75);c.lineTo(r*.75,-r*.25);c.stroke();}
   if(e.type==='splitter'){c.strokeStyle='rgba(10,10,24,.7)';c.lineWidth=2.4;
    c.beginPath();c.moveTo(0,-r);c.lineTo(-r*.18,-r*.2);c.lineTo(r*.15,r*.35);c.lineTo(0,r);c.stroke();}
  }
  c.restore();
  /* 피격 플래시 + 체력바 */
  if(e.flash>0){c.globalAlpha=e.flash*2.2;c.fillStyle='#fff';
   c.beginPath();c.arc(e.x,e.y,e.r*1.05,0,6.283);c.fill();c.globalAlpha=1;}
  if(e.mhp>1&&e.hp<e.mhp){var bw=e.r*1.7;
   c.fillStyle='rgba(0,0,0,.55)';c.fillRect(e.x-bw/2,e.y-e.r-11,bw,4.6);
   c.fillStyle=col;c.fillRect(e.x-bw/2,e.y-e.r-11,bw*clamp(e.hp/e.mhp,0,1),4.6);}
 }
 function boss(c,b,t){
  var col=COLORS[b.coreCi].c;
  c.save();c.translate(b.x,b.y);
  /* 오라 */
  var ag=c.createRadialGradient(0,0,b.r*.4,0,0,b.r*1.9);
  ag.addColorStop(0,b.stun>0?'rgba(255,214,10,.4)':'rgba(123,44,191,.45)');ag.addColorStop(1,'rgba(123,44,191,0)');
  c.fillStyle=ag;c.beginPath();c.arc(0,0,b.r*1.9,0,6.283);c.fill();
  /* 회전 육각 실드 */
  c.save();c.rotate(t*.7);
  glow(c,col,22);c.strokeStyle=col;c.lineWidth=4;c.beginPath();
  for(var i=0;i<6;i++){var a=i/6*6.283;c[i?'lineTo':'moveTo'](Math.cos(a)*b.r*1.18,Math.sin(a)*b.r*1.18);}
  c.closePath();c.stroke();c.shadowBlur=0;c.restore();
  /* 몸통 */
  var g=c.createLinearGradient(-b.r,-b.r,b.r,b.r);
  g.addColorStop(0,'#3a3a7a');g.addColorStop(.5,'#1a1a3a');g.addColorStop(1,'#0d0d24');
  c.fillStyle=g;rr(c,-b.r,-b.r*.92,b.r*2,b.r*1.84,18);c.fill();
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.stroke();
  /* 어깨 프리즘 */
  prism(c,-b.r*.95,-b.r*.55,15,(b.coreCi+1)%5,t);
  prism(c,b.r*.95,-b.r*.55,15,(b.coreCi+3)%5,t);
  /* 코어 = 지금 맞춰야 할 색 */
  var pulse=1+Math.sin(t*6)*.08;
  glow(c,col,34);prism(c,0,-b.r*.12,b.r*.44*pulse,b.coreCi,t);c.shadowBlur=0;
  /* 눈 */
  c.fillStyle=b.stun>0?'#ffd60a':'#ff2d55';
  glow(c,c.fillStyle,14);
  c.beginPath();c.arc(-b.r*.42,-b.r*.62,6,0,6.283);c.arc(b.r*.42,-b.r*.62,6,0,6.283);c.fill();c.shadowBlur=0;
  /* 입 */
  c.strokeStyle='#ff2d95';c.lineWidth=3.4;c.beginPath();
  if(b.stun>0){c.arc(0,b.r*.52,13,0,6.283);}else{c.moveTo(-22,b.r*.58);c.lineTo(-8,b.r*.44);c.lineTo(6,b.r*.58);c.lineTo(20,b.r*.44);}
  c.stroke();
  if(b.stun>0){c.fillStyle='#ffd60a';c.font='800 17px sans-serif';c.textAlign='center';
   c.fillText('★ 기절! 약점 노출 ★',0,-b.r*1.42);}
  c.restore();
  /* 보스 체력바 */
  c.fillStyle='rgba(0,0,0,.6)';rr(c,45,56,300,13,6);c.fill();
  var bg2=c.createLinearGradient(45,0,345,0);bg2.addColorStop(0,'#7b2cbf');bg2.addColorStop(1,'#ff2d95');
  c.fillStyle=bg2;if(b.hp>0){rr(c,47,58,296*clamp(b.hp/b.mhp,0,1),9,4);c.fill();}
  c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.2;rr(c,45,56,300,13,6);c.stroke();
  c.fillStyle='#fff';c.font='800 11px sans-serif';c.textAlign='center';
  c.fillText('프리즘 골렘 · 코어: '+COLORS[b.coreCi].n,195,52);
 }
 function bolt(c,b){
  var col=b.ci>=5?'#fff':COLORS[b.ci].c;
  c.save();glow(c,col,18);c.strokeStyle=col;c.lineWidth=b.charged?6:4;c.lineCap='round';
  c.beginPath();c.moveTo(b.x-b.vx*.045,b.y-b.vy*.045);c.lineTo(b.x,b.y);c.stroke();
  c.strokeStyle='#fff';c.lineWidth=b.charged?2.6:1.8;
  c.beginPath();c.moveTo(b.x-b.vx*.03,b.y-b.vy*.03);c.lineTo(b.x,b.y);c.stroke();
  c.shadowBlur=0;c.restore();
 }
 return{bg:bg,tower:tower,foe:foe,boss:boss,bolt:bolt,prism:prism,COLORS:COLORS};
})();
window.GameSprites=GameSprites;
window.POINT_SPRITES=window.GameSprites;
})();
