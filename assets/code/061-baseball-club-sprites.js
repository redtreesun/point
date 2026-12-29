/* POINT STUDIO — 061 야구단 타격 노트 v4 · 스프라이트 코드 (v4에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites / window.POINT_SPRITES
   bg(c,t,stage) · pitcher(c,x,y,scale,windup,face,t) · batter(c,x,y,scale,swingT,teamCol,t)
   ball(c,x,y,r,spin) · runner(c,x,y,col,t) — 만화 스크린톤 구장 */
(function(){
'use strict';
var W=390,H=800;
var STAGES=[['첫 구장',''],['붉은 흙',''],['야간 경기',''],['9회 2아웃',''],['전설의 타석','']];
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function rnd(a,b){return a+Math.random()*(b-a);}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
/* ===== 스프라이트: 만화 스크린톤 구장·투수·타자(분절 리그)·공·카드 ===== */
var GameSprites=(function(){
 function hash(n){var x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x);}
 function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
 var SKY=[['#bfe3f2','#f4f1ea'],['#f2b879','#f7e3c8'],['#1d2a4a','#3a4a7a'],['#141a30','#2a3358'],['#241430','#4a2450']];
 function bg(c,t,stage){
  var sky=SKY[clamp(stage-1,0,4)],g=c.createLinearGradient(0,0,0,492);
  g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);c.fillStyle=g;c.fillRect(0,0,W,492);
  /* 스크린톤 도트 */
  c.fillStyle=stage>=3?'rgba(255,255,255,.13)':'rgba(34,37,42,.08)';
  for(var i=0;i<28;i++)for(var j=0;j<12;j++){if((i+j)%2===0){c.beginPath();c.arc(i*15+7,j*15+7,2.1,0,6.283);c.fill();}}
  /* 전광판 */
  c.fillStyle='#22252a';rr(c,118,58,154,52,8);c.fill();c.strokeStyle='#f4f1ea';c.lineWidth=2.5;c.stroke();
  c.fillStyle='#ffd60a';c.font='900 15px sans-serif';c.textAlign='center';
  c.fillText(STAGES[clamp(stage-1,0,4)][0],195,80);
  c.fillStyle='#f4f1ea';c.font='800 10.5px sans-serif';c.fillText('POINT STADIUM · No.061',195,98);
  /* 관중석 */
  c.fillStyle=stage>=3?'#2c3550':'#c9c3b6';c.fillRect(0,118,W,86);
  for(var k=0;k<170;k++){var x=hash(k*3+stage)*W,y=124+hash(k*7)*72;
   var bob=Math.sin(t*4+k)*1.6;
   c.fillStyle=['#d7263d','#f4f1ea','#2470c9','#f5b921','#7a7f87'][k%5];
   c.beginPath();c.arc(x,y+bob,3.4,0,6.283);c.fill();}
  c.strokeStyle='#22252a';c.lineWidth=3;c.beginPath();c.moveTo(0,204);c.lineTo(W,204);c.stroke();
  /* 조명탑 */
  [36,354].forEach(function(lx){c.strokeStyle='#22252a';c.lineWidth=4;c.beginPath();c.moveTo(lx,204);c.lineTo(lx,86);c.stroke();
   c.fillStyle='#22252a';rr(c,lx-19,58,38,28,5);c.fill();
   c.fillStyle=stage>=3?'#fff6c9':'#f4f1ea';
   for(var a=0;a<3;a++)for(var b=0;b<2;b++){c.beginPath();c.arc(lx-11+a*11,66+b*12,4,0,6.283);c.fill();}
   if(stage>=3){var lg=c.createRadialGradient(lx,72,4,lx,72,150);lg.addColorStop(0,'rgba(255,246,180,.35)');lg.addColorStop(1,'rgba(255,246,180,0)');
    c.fillStyle=lg;c.beginPath();c.arc(lx,72,150,0,6.283);c.fill();}});
  /* 외야 펜스 + 그라운드 원근 */
  c.fillStyle='#2e7d4f';c.beginPath();c.moveTo(0,204);c.lineTo(W,204);c.lineTo(W,492);c.lineTo(0,492);c.closePath();c.fill();
  for(var s=0;s<6;s++){c.fillStyle=s%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)';
   c.beginPath();c.moveTo(195+(s-3)*30,240);c.lineTo(195+(s-2)*30,240);c.lineTo(195+(s-2)*130,492);c.lineTo(195+(s-3)*130,492);c.closePath();c.fill();}
  c.fillStyle='#256b42';c.fillRect(0,204,W,26);
  c.fillStyle='#f4f1ea';c.font='900 13px sans-serif';c.fillText('⚾ 061 BASEBALL CLUB ⚾',195,222);
  /* 내야 흙 다이아몬드 */
  c.fillStyle='#c98d5a';c.beginPath();c.moveTo(195,492);c.lineTo(300,392);c.lineTo(195,318);c.lineTo(90,392);c.closePath();c.fill();
  c.strokeStyle='rgba(244,241,234,.9)';c.lineWidth=3;c.stroke();
  c.fillStyle='#b57a48';c.beginPath();c.ellipse(195,352,42,15,0,0,6.283);c.fill(); /* 마운드 */
  c.fillStyle='#b57a48';c.beginPath();c.ellipse(195,472,66,22,0,0,6.283);c.fill(); /* 홈 */
  /* 베이스 */
  [[300,392],[195,318],[90,392]].forEach(function(b){c.save();c.translate(b[0],b[1]);c.rotate(Math.PI/4);
   c.fillStyle='#fff';c.fillRect(-7,-7,14,14);c.strokeStyle='#22252a';c.lineWidth=2;c.strokeRect(-7,-7,14,14);c.restore();});
  c.fillStyle='#fff';c.beginPath();c.moveTo(182,478);c.lineTo(208,478);c.lineTo(208,486);c.lineTo(195,494);c.lineTo(182,486);c.closePath();c.fill();
  c.strokeStyle='#22252a';c.lineWidth=2;c.stroke();
 }
 function limb(c,x1,y1,x2,y2,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
 function pitcher(c,x,y,scale,windup,face,t){
  c.save();c.translate(x,y);c.scale(scale,scale);
  var bob=Math.sin(t*3)*1.5,lean=windup*-.18;
  c.rotate(lean);
  limb(c,-6,26,-13,52,9,'#f4f1ea');limb(c,6,26,14,52,9,'#f4f1ea'); /* 다리 */
  c.fillStyle='#22252a';c.beginPath();c.ellipse(-14,54,8,4,0,0,6.283);c.fill();c.beginPath();c.ellipse(15,54,8,4,0,0,6.283);c.fill();
  c.fillStyle='#d7263d';rr(c,-17,-16+bob,34,44,10);c.fill();c.strokeStyle='#22252a';c.lineWidth=3;c.stroke();
  c.fillStyle='#fff';c.font='900 15px sans-serif';c.textAlign='center';c.fillText('61',0,10+bob);
  /* 던지는 팔: 와인드업 각도 */
  var ang=-2.4+windup*2.9;
  limb(c,14,-10+bob,14+Math.cos(ang)*30,-10+bob+Math.sin(ang)*30,8,'#f2c49b');
  limb(c,-14,-10+bob,-30,8+bob,8,'#f2c49b');
  c.fillStyle='#8a5a33';c.beginPath();c.arc(-32,12+bob,11,0,6.283);c.fill();c.strokeStyle='#22252a';c.lineWidth=2.5;c.stroke();
  c.fillStyle='#f2c49b';c.beginPath();c.arc(0,-30+bob,15,0,6.283);c.fill();c.strokeStyle='#22252a';c.lineWidth=3;c.stroke();
  c.fillStyle='#22252a';c.beginPath();c.arc(0,-36+bob,15,Math.PI,0);c.fill();c.fillRect(-4,-40+bob,24,5);
  c.font='13px sans-serif';c.fillText(face||'',0,-26+bob);
  c.restore();
 }
 function batter(c,x,y,scale,swingT,teamCol,t){
  /* swingT: 0 대기, 0~1 스윙 진행 */
  c.save();c.translate(x,y);c.scale(scale,scale);
  var idle=swingT<=0?Math.sin(t*2.6)*2:0;
  var rot=swingT<=0?-.12:(-.12+swingT*1.5);
  limb(c,-5,30,-16,58,10,'#f4f1ea');limb(c,7,30,20,56,10,'#f4f1ea');
  c.fillStyle='#22252a';c.beginPath();c.ellipse(-17,60,9,4.5,0,0,6.283);c.fill();c.beginPath();c.ellipse(21,58,9,4.5,0,0,6.283);c.fill();
  c.save();c.translate(0,26);c.rotate(rot*.55);c.translate(0,-26);
  c.fillStyle=teamCol||'#2470c9';rr(c,-18,-18+idle,36,48,11);c.fill();c.strokeStyle='#22252a';c.lineWidth=3;c.stroke();
  c.fillStyle='#fff';c.font='900 16px sans-serif';c.textAlign='center';c.fillText('4',0,12+idle);
  c.fillStyle='#f2c49b';c.beginPath();c.arc(2,-34+idle,15,0,6.283);c.fill();c.strokeStyle='#22252a';c.lineWidth=3;c.stroke();
  c.fillStyle=teamCol||'#2470c9';c.beginPath();c.arc(2,-40+idle,15.5,Math.PI,0);c.fill();c.fillRect(8,-44+idle,22,5);
  c.strokeStyle='#22252a';c.lineWidth=2.5;c.beginPath();c.arc(8,-32+idle,3,0,6.283);c.stroke(); /* 눈 */
  /* 팔+배트: 어깨 기준 회전 (분절) */
  var ba=swingT<=0?-2.25+Math.sin(t*2.6)*.08:(-2.25+swingT*3.4);
  var sx=12,sy=-12+idle,hx=sx+Math.cos(ba)*26,hy=sy+Math.sin(ba)*26;
  limb(c,sx,sy,hx,hy,9,'#f2c49b');
  limb(c,hx,hy,hx+Math.cos(ba)*52,hy+Math.sin(ba)*52,7,'#c98d5a');
  limb(c,hx+Math.cos(ba)*40,hy+Math.sin(ba)*40,hx+Math.cos(ba)*52,hy+Math.sin(ba)*52,9,'#a96f3e');
  c.restore();c.restore();
 }
 function ball(c,x,y,r,spin){
  c.save();c.translate(x,y);
  c.fillStyle='#fff';c.beginPath();c.arc(0,0,r,0,6.283);c.fill();c.strokeStyle='#22252a';c.lineWidth=Math.max(1.5,r*.14);c.stroke();
  c.strokeStyle='#d7263d';c.lineWidth=Math.max(1.2,r*.12);
  [-.55,.55].forEach(function(off){c.beginPath();c.arc(off*r,0,r*.72,-1.1+spin,1.1+spin);c.stroke();});
  c.restore();
 }
 function runner(c,x,y,col,t){c.save();c.translate(x,y+Math.abs(Math.sin(t*7+x))*-4);
  c.fillStyle=col;c.beginPath();c.arc(0,-12,7,0,6.283);c.fill();c.strokeStyle='#22252a';c.lineWidth=2;c.stroke();
  limb(c,0,-5,0,9,6,col);limb(c,0,9,-7,19,5,'#f4f1ea');limb(c,0,9,7,19,5,'#f4f1ea');c.restore();}
 return{bg:bg,pitcher:pitcher,batter:batter,ball:ball,runner:runner,rr:rr};
})();
/* ===== FX: 파티클·플로팅텍스트·집중선·흔들림·플래시 ===== */
var GameFX=(function(){
 var parts=[],texts=[],shake=0,flash=0,flashCol='#fff',lines=0;
 function burst(x,y,n,cols,spd){for(var i=0;i<n;i++){var a=Math.random()*6.283,s=rnd(.4,1)*(spd||3);
  parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.4,life:1,dec:rnd(.012,.03),r:rnd(2,5),col:pick(cols)});}}
 function confetti(x,y){for(var i=0;i<70;i++)parts.push({x:x+rnd(-120,120),y:y+rnd(-30,10),vx:rnd(-1,1),vy:rnd(.5,2.4),life:1,dec:.008,r:rnd(2.5,4.5),col:pick(['#d7263d','#f5b921','#2470c9','#2e7d4f','#fff']),rect:true,rot:rnd(0,6)});}
 function text(x,y,str,col,size){texts.push({x:x,y:y,str:str,col:col||'#d7263d',size:size||34,life:1});}
 function update(c,dt){
  parts=parts.filter(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=p.rect?.03:.14;p.life-=p.dec;return p.life>0;});
  parts.forEach(function(p){c.save();c.globalAlpha=Math.max(0,p.life);c.fillStyle=p.col;
   if(p.rect){c.translate(p.x,p.y);c.rotate((p.rot+=.1));c.fillRect(-p.r,-p.r/2,p.r*2,p.r);}
   else{c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.fill();}c.restore();});
  texts=texts.filter(function(t){t.y-=dt*36;t.life-=dt*.75;return t.life>0;});
  texts.forEach(function(t){c.save();c.globalAlpha=Math.min(1,t.life*1.6);c.font='900 '+t.size+'px sans-serif';c.textAlign='center';
   c.lineWidth=6;c.strokeStyle='#22252a';c.strokeText(t.str,t.x,t.y);c.fillStyle=t.col;c.fillText(t.str,t.x,t.y);c.restore();});
  if(lines>0){lines-=dt;c.save();c.strokeStyle='rgba(34,37,42,.5)';c.lineWidth=2.5;
   for(var i=0;i<26;i++){var a=i/26*6.283,r1=120+hashL(i)*60;c.beginPath();
    c.moveTo(195+Math.cos(a)*r1,330+Math.sin(a)*r1);c.lineTo(195+Math.cos(a)*(r1+70),330+Math.sin(a)*(r1+70));c.stroke();}c.restore();}
  if(flash>0){c.save();c.globalAlpha=flash;c.fillStyle=flashCol;c.fillRect(0,0,W,H);c.restore();flash-=dt*2.4;}
 }
 function hashL(n){var x=Math.sin(n*91.7)*24634.6;return x-Math.floor(x);}
 return{burst:burst,confetti:confetti,text:text,update:update,
  shake:function(v){shake=Math.max(shake,v);},getShake:function(){var s=shake;shake*=.86;if(shake<.2)shake=0;return s;},
  flash:function(col,v){flashCol=col||'#fff';flash=v||.5;},lines:function(){lines=.4;}};
})();

window.GameSprites=GameSprites;window.GameFX=GameFX;
window.POINT_SPRITES=GameSprites;window.POINT_FX=GameFX;
})();
