/* POINT STUDIO — 066 볼링 스트라이크 ULTRA v4.0 · 스프라이트 코드 (v4 게임에서 추출)
   사용: <script src="066-bowling-strike-sprites.js"></script>
   → window.GameSprites.{bg,lane,pin,boss,ball,hero} / window.POINT_SPRITES 동일 */
(function(){
'use strict';
var W=390,H=800;
var PAL=['#12002b','#ff00a8','#00fff0','#2b1a4a','#ffd319'];
function clamp(v,a,b){return v<a?a:(v>b?b:v);}

/* ---------- GameSprites: 레인 던전 · 핀 몬스터 · 볼 · 영웅 ---------- */
var GameSprites=(function(){
 function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
 function bg(c,t,floor){
  var g=c.createRadialGradient(W/2,300,60,W/2,420,560);
  g.addColorStop(0,'#33145e');g.addColorStop(.55,PAL[0]);g.addColorStop(1,'#070010');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  // 네온 간판 · 관중 실루엣
  c.save();c.globalAlpha=.85;c.font='900 15px sans-serif';c.textAlign='center';
  c.shadowColor=PAL[1];c.shadowBlur=14;c.fillStyle='#ff7ad0';
  c.fillText('★ PIN DUNGEON ★',W/2,118+Math.sin(t*2)*2);
  c.shadowColor=PAL[2];c.fillStyle='#9ffcff';c.font='800 10px sans-serif';
  c.fillText('FLOOR '+(floor||1)+' · STRIKE OR FALL',W/2,136);c.restore();
  for(var i=0;i<26;i++){var sx=(i*47)%W,sy=150+((i*89)%520);
   c.fillStyle=i%3?'rgba(0,255,240,.25)':'rgba(255,0,168,.3)';
   c.beginPath();c.arc(sx,sy,1.6+Math.sin(t*3+i)*0.7,0,6.283);c.fill();}
 }
 function lane(c,t,cond){
  // 원근 레인: 위 좁고 아래 넓음
  var topY=150,botY=760,tl=118,tr=272,bl=38,br=352;
  function lx(y,side){var k=(y-topY)/(botY-topY);return side<0?tl+(bl-tl)*k:tr+(br-tr)*k;}
  // 거터
  c.fillStyle='#1a0b33';
  c.beginPath();c.moveTo(tl-16,topY);c.lineTo(tl,topY);c.lineTo(bl,botY);c.lineTo(bl-22,botY);c.closePath();c.fill();
  c.beginPath();c.moveTo(tr,topY);c.lineTo(tr+16,topY);c.lineTo(br+22,botY);c.lineTo(br,botY);c.closePath();c.fill();
  // 레인 판
  var g=c.createLinearGradient(0,topY,0,botY);
  g.addColorStop(0,'#8a5a2b');g.addColorStop(.5,'#c98d45');g.addColorStop(1,'#e8b06a');
  c.fillStyle=g;c.beginPath();c.moveTo(tl,topY);c.lineTo(tr,topY);c.lineTo(br,botY);c.lineTo(bl,botY);c.closePath();c.fill();
  // 판자 결
  c.strokeStyle='rgba(90,50,15,.35)';c.lineWidth=1;
  for(var i=1;i<8;i++){var k=i/8;c.beginPath();c.moveTo(tl+(tr-tl)*k,topY);c.lineTo(bl+(br-bl)*k,botY);c.stroke();}
  // 화살표 마커
  c.fillStyle='rgba(70,35,10,.55)';
  [.18,.36,.5,.64,.82].forEach(function(k){var y=430,x=lx(y,-1)+(lx(y,1)-lx(y,-1))*k;
   c.beginPath();c.moveTo(x,y-16);c.lineTo(x+6,y+8);c.lineTo(x-6,y+8);c.closePath();c.fill();});
  // 핀덱 · 파울라인
  c.fillStyle='rgba(18,0,43,.35)';c.fillRect(tl,topY,tr-tl,96);
  c.fillStyle=PAL[1];c.fillRect(lx(688,-1),686,lx(688,1)-lx(688,-1),4);
  // 네온 레일
  c.save();c.shadowBlur=12;c.lineWidth=3;
  c.shadowColor=PAL[2];c.strokeStyle=PAL[2];
  c.beginPath();c.moveTo(tl,topY);c.lineTo(bl,botY);c.stroke();
  c.shadowColor=PAL[1];c.strokeStyle=PAL[1];
  c.beginPath();c.moveTo(tr,topY);c.lineTo(br,botY);c.stroke();c.restore();
  if(cond==='oil'){c.fillStyle='rgba(0,255,240,.13)';
   c.beginPath();c.ellipse(W/2,470,86,120,0,0,6.283);c.fill();}
  if(cond==='narrow'){c.fillStyle='rgba(255,0,168,.16)';
   c.fillRect(bl,topY,26,botY-topY);c.fillRect(br-26,topY,26,botY-topY);}
  // 하단 체커
  for(var j=0;j<10;j++){c.fillStyle=j%2?PAL[4]:PAL[1];c.fillRect(j*39,772,39,28);}
 }
 var PINCOL={normal:'#ffffff',shield:'#bfe9ff',healer:'#d8ffd8',bomb:'#ffe1c2',twin:'#f3d8ff',gold:'#fff3b0',boss:'#ffffff'};
 function pin(c,p,t){
  var s=p.r/15,x=p.x,y=p.y;
  c.save();c.translate(x,y);c.rotate(p.rot||0);
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,16*s,13*s,4.5*s,0,0,6.283);c.fill();
  if(p.frozen>0){c.fillStyle='rgba(140,230,255,.5)';c.beginPath();c.arc(0,0,22*s,0,6.283);c.fill();}
  // 몸통 (핀 실루엣)
  var g=c.createLinearGradient(-13*s,0,13*s,0);
  g.addColorStop(0,'#c9c2d8');g.addColorStop(.35,PINCOL[p.kind]||'#fff');g.addColorStop(1,'#a99fc0');
  c.fillStyle=g;c.beginPath();
  c.moveTo(-11*s,16*s);c.bezierCurveTo(-14*s,2*s,-6*s,-4*s,-5.5*s,-11*s);
  c.bezierCurveTo(-5*s,-19*s,5*s,-19*s,5.5*s,-11*s);
  c.bezierCurveTo(6*s,-4*s,14*s,2*s,11*s,16*s);c.closePath();c.fill();
  c.strokeStyle='rgba(40,20,70,.35)';c.lineWidth=1;c.stroke();
  // 목 띠
  c.fillStyle=p.kind==='boss'?PAL[4]:(p.kind==='healer'?'#22c55e':(p.kind==='bomb'?'#ff6a00':'#e11d48'));
  c.fillRect(-5.6*s,-12.5*s,11.2*s,3.4*s);c.fillRect(-5.2*s,-7.5*s,10.4*s,2.6*s);
  // 몬스터 얼굴
  var blink=(Math.sin(t*2.2+p.seed*7)>0.96)?0.15:1;
  c.fillStyle='#1c1030';
  c.beginPath();c.ellipse(-3.4*s,-1*s,1.7*s,2.3*s*blink,0,0,6.283);c.fill();
  c.beginPath();c.ellipse(3.4*s,-1*s,1.7*s,2.3*s*blink,0,0,6.283);c.fill();
  c.strokeStyle='#1c1030';c.lineWidth=1.4*s;c.beginPath();
  if(p.kind==='boss'){c.moveTo(-6*s,-6*s);c.lineTo(-1.5*s,-3.5*s);c.moveTo(6*s,-6*s);c.lineTo(1.5*s,-3.5*s);}
  c.stroke();
  c.beginPath();c.arc(0,5.5*s,3.2*s,0.15*Math.PI,0.85*Math.PI);c.stroke();
  // 팔
  var wav=Math.sin(t*4+p.seed*9)*3*s;
  c.strokeStyle='#e8e2f4';c.lineWidth=3.4*s;c.lineCap='round';
  c.beginPath();c.moveTo(-10*s,6*s);c.lineTo(-16*s,1*s+wav);c.stroke();
  c.beginPath();c.moveTo(10*s,6*s);c.lineTo(16*s,1*s-wav);c.stroke();
  if(p.kind==='shield'&&p.shieldUp){
   c.fillStyle='rgba(0,200,255,.4)';c.strokeStyle=PAL[2];c.lineWidth=2;
   c.beginPath();c.arc(0,10*s,17*s,0.1*Math.PI,0.9*Math.PI);c.closePath();c.fill();c.stroke();
   c.fillStyle='#e0fbff';c.font='900 '+(10*s)+'px sans-serif';c.textAlign='center';c.fillText('🛡',0,17*s);}
  if(p.kind==='healer'){c.fillStyle='#16a34a';c.font='900 '+(13*s)+'px sans-serif';c.textAlign='center';c.fillText('+',0,-20*s);}
  if(p.kind==='bomb'){c.fillStyle='#ff6a00';c.beginPath();c.arc(0,-21*s,4.5*s+Math.sin(t*8)*s,0,6.283);c.fill();}
  if(p.kind==='gold'){c.fillStyle=PAL[4];c.font='900 '+(12*s)+'px sans-serif';c.textAlign='center';c.fillText('★',0,-20*s);}
  if(p.kind==='boss'){
   c.fillStyle=PAL[4];c.beginPath();
   c.moveTo(-13*s,-18*s);c.lineTo(-13*s,-27*s);c.lineTo(-6*s,-21*s);c.lineTo(0,-29*s);
   c.lineTo(6*s,-21*s);c.lineTo(13*s,-27*s);c.lineTo(13*s,-18*s);c.closePath();c.fill();
   c.strokeStyle='#a16207';c.lineWidth=1.2;c.stroke();}
  c.restore();
  // HP 바
  if(p.hp<p.maxhp&&!p.dead){var w=Math.max(30,p.r*2);
   c.fillStyle='rgba(0,0,0,.55)';rr(c,x-w/2,y-p.r-16,w,5,3);c.fill();
   c.fillStyle=p.hp/p.maxhp>.35?'#39ff88':'#ff4757';
   rr(c,x-w/2,y-p.r-16,w*clamp(p.hp/p.maxhp,0,1),5,3);c.fill();}
 }
 var BALLCOL={house:['#ff2fb3','#7a0050'],fire:['#ffb03a','#c2410c'],ice:['#a5f3fc','#0369a1'],
  bolt:['#fde047','#a16207'],ghost:['#e9d5ff','#6d28d9'],heavy:['#94a3b8','#1e293b'],spin:['#5eead4','#0f766e']};
 function ball(c,b,t){
  var col=BALLCOL[b.type]||BALLCOL.house;
  c.save();c.translate(b.x,b.y);
  c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,b.r*.85,b.r*.95,b.r*.32,0,0,6.283);c.fill();
  var g=c.createRadialGradient(-b.r*.35,-b.r*.4,b.r*.15,0,0,b.r*1.15);
  g.addColorStop(0,'#ffffff');g.addColorStop(.28,col[0]);g.addColorStop(1,col[1]);
  c.save();c.shadowColor=col[0];c.shadowBlur=16;c.fillStyle=g;
  c.beginPath();c.arc(0,0,b.r,0,6.283);c.fill();c.restore();
  c.rotate(b.rot||0);c.fillStyle='rgba(10,0,26,.75)';
  [[-.3,-.25],[.22,-.38],[.02,.08]].forEach(function(h){
   c.beginPath();c.arc(h[0]*b.r,h[1]*b.r,b.r*.17,0,6.283);c.fill();});
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;
  c.beginPath();c.arc(0,0,b.r*.72,.4,2.2);c.stroke();
  c.restore();
 }
 function hero(c,x,y,t,throwing){
  c.save();c.translate(x,y+Math.sin(t*3)*2);
  c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,34,24,7,0,0,6.283);c.fill();
  // 망토 · 몸 · 머리 (볼링 기사)
  c.fillStyle='#7c3aed';c.beginPath();c.moveTo(-16,-6);c.lineTo(-24,32);c.lineTo(24,32);c.lineTo(16,-6);c.closePath();c.fill();
  c.fillStyle='#2b1a4a';rr(c,-14,-10,28,34,10);c.fill();
  c.fillStyle=PAL[1];c.fillRect(-14,12,28,5);
  c.fillStyle='#ffd9b3';c.beginPath();c.arc(0,-24,14,0,6.283);c.fill();
  c.fillStyle='#1c1030';c.beginPath();c.arc(0,-29,14,Math.PI,6.283);c.fill();
  c.fillStyle=PAL[4];c.fillRect(-14,-32,28,5);
  c.fillStyle='#1c1030';c.beginPath();c.arc(-5,-23,2,0,6.283);c.arc(5,-23,2,0,6.283);c.fill();
  c.strokeStyle='#1c1030';c.lineWidth=1.6;c.beginPath();c.arc(0,-18,4,.2*Math.PI,.8*Math.PI);c.stroke();
  var arm=throwing?-26:8+Math.sin(t*3)*3;
  c.strokeStyle='#ffd9b3';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(13,0);c.lineTo(24,arm);c.stroke();
  c.beginPath();c.moveTo(-13,0);c.lineTo(-22,14);c.stroke();
  c.restore();
 }
 return {bg:bg,lane:lane,pin:pin,boss:pin,ball:ball,hero:hero};
})();

window.GameSprites=GameSprites;
window.POINT_SPRITES=GameSprites;
})();
