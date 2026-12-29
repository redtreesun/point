/* POINT STUDIO — 075 별자리 기사 v4 · 황도 12궁 레이드 */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,wheel,boss,knight,starNode} */
(function(){
var W=390,H=800,PAL=['#06081c','#f6f1d1','#ffd166','#1b2450','#8ecae6'];
function rnd(a,b){return a+Math.random()*(b-a);}
var ZODIAC=[
 {n:'양자리',g:'♈',el:'불',col:'#ff8a5c',pat:'charge',hp:1.0,atk:1.0,d:'뿔을 낮추고 돌진한다. 수호별을 이어 받아내라.',shape:[[.15,.75],[.38,.55],[.55,.62],[.72,.35],[.88,.28]]},
 {n:'황소자리',g:'♉',el:'땅',col:'#ffb35c',pat:'charge',hp:1.25,atk:1.1,d:'대지를 울리는 돌진. 브레이크가 늦으면 뭉개진다.',shape:[[.1,.3],[.3,.45],[.5,.5],[.68,.38],[.85,.2],[.9,.55]]},
 {n:'쌍둥이자리',g:'♊',el:'바람',col:'#8ecae6',pat:'mirror',hp:1.15,atk:1.0,d:'분신이 가짜 별을 흩뿌린다. 진짜 순서만 이어라.',shape:[[.2,.85],[.22,.5],[.35,.25],[.62,.3],[.75,.55],[.78,.85]]},
 {n:'게자리',g:'♋',el:'물',col:'#6fd3e7',pat:'wave',hp:1.35,atk:1.05,d:'집게 파도가 가로로 밀려온다.',shape:[[.5,.15],[.48,.42],[.3,.6],[.15,.85],[.68,.62],[.85,.82]]},
 {n:'사자자리',g:'♌',el:'불',col:'#ffd166',pat:'rain',hp:1.5,atk:1.2,d:'갈기에서 유성이 쏟아진다.',shape:[[.15,.7],[.32,.45],[.3,.22],[.55,.18],[.72,.4],[.88,.62]]},
 {n:'처녀자리',g:'♍',el:'땅',col:'#b8e986',pat:'venom',hp:1.45,atk:1.1,d:'독 안개가 기사단을 갉아먹는다. 빨리 끝내라.',shape:[[.12,.25],[.3,.4],[.45,.3],[.6,.52],[.75,.45],[.88,.7]]},
 {n:'천칭자리',g:'♎',el:'바람',col:'#c3a6ff',pat:'mirror',hp:1.6,atk:1.15,d:'저울이 기울면 가짜 별이 진짜처럼 빛난다.',shape:[[.15,.35],[.35,.35],[.5,.6],[.65,.35],[.85,.35],[.5,.85]]},
 {n:'전갈자리',g:'♏',el:'물',col:'#ff5a6e',pat:'venom',hp:1.8,atk:1.3,d:'독침 예고 뒤 맹독이 번진다. 패링이 생명줄.',shape:[[.12,.3],[.28,.42],[.42,.55],[.58,.6],[.74,.5],[.86,.28],[.8,.12]]},
 {n:'궁수자리',g:'♐',el:'불',col:'#ff9e64',pat:'rain',hp:1.9,atk:1.35,d:'별 화살이 비처럼 내린다. 수호별을 놓치지 마라.',shape:[[.15,.85],[.38,.62],[.55,.68],[.7,.42],[.88,.18],[.62,.25]]},
 {n:'염소자리',g:'♑',el:'땅',col:'#d9c08a',pat:'charge',hp:2.15,atk:1.4,d:'절벽을 거슬러 돌진하는 고집. 체력이 두껍다.',shape:[[.15,.6],[.35,.35],[.55,.45],[.72,.25],[.88,.45],[.7,.75]]},
 {n:'물병자리',g:'♒',el:'바람',col:'#7ab8ff',pat:'wave',hp:2.2,atk:1.45,d:'은하수를 쏟아 파도를 만든다.',shape:[[.1,.4],[.28,.28],[.45,.42],[.62,.3],[.8,.42],[.9,.65]]},
 {n:'물고기자리',g:'♓',el:'물',col:'#6fe7c8',pat:'mirror',hp:2.4,atk:1.5,d:'두 마리가 서로를 비추며 별을 숨긴다.',shape:[[.18,.2],[.3,.45],[.5,.55],[.7,.45],[.82,.2],[.5,.85]]},
 {n:'용자리',g:'🐉',el:'별',col:'#ffe29a',pat:'rain',hp:3.2,atk:1.7,d:'황도를 감싼 마지막 별. 모든 패턴을 쓴다.',shape:[[.08,.7],[.25,.45],[.42,.58],[.55,.32],[.72,.42],[.85,.2],[.92,.45]]}
];
var GameSprites=(function(){
 var stars=[];for(var i=0;i<150;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:rnd(.6,2.2),p:Math.random()*6.28,l:i%3});
 function bg(c,t,stage){
  var g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,PAL[0]);g.addColorStop(.55,PAL[3]);g.addColorStop(1,'#0a0d2e');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 성운 */
  var neb=[[90,180,'rgba(80,90,220,.20)'],[320,120,'rgba(190,90,200,.14)'],[200,560,'rgba(50,160,200,.13)'],[60,700,'rgba(255,180,90,.10)']];
  for(var i=0;i<neb.length;i++){var n=neb[i],rg=c.createRadialGradient(n[0]+Math.sin(t*.11+i)*16,n[1],8,n[0],n[1],190);
   rg.addColorStop(0,n[2]);rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(0,0,W,H);}
  /* 패럴랙스 별 */
  for(i=0;i<stars.length;i++){var s=stars[i],y=(s.y+t*(3+s.l*5))%H;
   c.globalAlpha=.35+.65*Math.abs(Math.sin(t*1.3+s.p));c.fillStyle=s.l===2?'#ffe9b0':'#eaf2ff';
   c.beginPath();c.arc(s.x,y,s.r,0,6.283);c.fill();
   if(s.r>1.9){c.fillRect(s.x-s.r*3,y-.6,s.r*6,1.2);c.fillRect(s.x-.6,y-s.r*3,1.2,s.r*6);}}
  c.globalAlpha=1;
  /* 지면: 별빛 평원 */
  var gg=c.createLinearGradient(0,H-120,0,H);gg.addColorStop(0,'rgba(10,14,44,0)');gg.addColorStop(1,'rgba(6,8,28,.95)');
  c.fillStyle=gg;c.fillRect(0,H-120,W,120);
  c.strokeStyle='rgba(142,202,230,.16)';c.lineWidth=1;
  c.beginPath();c.ellipse(W/2,H-52,190,34,0,0,6.283);c.stroke();
  c.beginPath();c.ellipse(W/2,H-52,140,24,0,0,6.283);c.stroke();
 }
 function wheel(c,x,y,r,t,active){
  c.save();c.translate(x,y);c.rotate(t*.045);
  c.strokeStyle='rgba(255,209,102,.30)';c.lineWidth=1.6;
  c.beginPath();c.arc(0,0,r,0,6.283);c.stroke();
  c.strokeStyle='rgba(142,202,230,.20)';
  c.beginPath();c.arc(0,0,r*.82,0,6.283);c.stroke();
  c.textAlign='center';c.textBaseline='middle';
  for(var i=0;i<12;i++){var a=i/12*6.283;
   c.strokeStyle='rgba(255,209,102,.18)';c.beginPath();
   c.moveTo(Math.cos(a)*r*.82,Math.sin(a)*r*.82);c.lineTo(Math.cos(a)*r,Math.sin(a)*r);c.stroke();
   c.save();c.translate(Math.cos(a+.26)*r*.91,Math.sin(a+.26)*r*.91);c.rotate(-t*.045);
   c.font=(i===active?'800 17px':'13px')+' sans-serif';
   c.fillStyle=i===active?'#ffd166':'rgba(246,241,209,.55)';
   c.fillText(ZODIAC[i].g,0,0);c.restore();}
  c.restore();
 }
 function boss(c,z,x,y,r,t,phase,flash,staggered){
  var bob=Math.sin(t*1.7)*5,tilt=Math.sin(t*.9)*.05;
  c.save();c.translate(x,y+bob);c.rotate(staggered?.22*Math.sin(t*3):tilt);
  if(phase>=2){var ag=c.createRadialGradient(0,0,r*.4,0,0,r*1.9);
   ag.addColorStop(0,'rgba(255,90,110,.28)');ag.addColorStop(1,'rgba(255,90,110,0)');
   c.fillStyle=ag;c.beginPath();c.arc(0,0,r*1.9,0,6.283);c.fill();}
  var idx=ZODIAC.indexOf(z);
  /* 날개 (쌍둥이·천칭·물병·용) */
  if(idx===2||idx===6||idx===10||idx===12){
   c.fillStyle='rgba(142,202,230,.30)';
   [-1,1].forEach(function(sd){c.save();c.scale(sd,1);c.rotate(-.25+Math.sin(t*3.2)*.14);
    c.beginPath();c.moveTo(r*.5,-r*.2);c.quadraticCurveTo(r*1.7,-r*1.05,r*1.95,-r*.15);
    c.quadraticCurveTo(r*1.35,-r*.28,r*1.5,r*.28);c.quadraticCurveTo(r*.95,r*.05,r*.55,r*.35);
    c.closePath();c.fill();c.restore();});}
  /* 꼬리 (전갈·사자·용·물고기) */
  if(idx===7||idx===4||idx===12||idx===11){
   c.strokeStyle=z.col;c.lineWidth=r*.16;c.lineCap='round';c.beginPath();
   c.moveTo(r*.75,r*.45);c.quadraticCurveTo(r*1.65,r*.35,r*1.55,-r*.75);c.stroke();
   c.fillStyle=idx===7?'#ff5a6e':z.col;c.beginPath();
   c.moveTo(r*1.55,-r*1.15);c.lineTo(r*1.78,-r*.68);c.lineTo(r*1.32,-r*.66);c.closePath();c.fill();}
  /* 다리 */
  c.strokeStyle='rgba(10,12,40,.9)';c.lineWidth=r*.2;c.lineCap='round';
  [-.55,-.2,.25,.6].forEach(function(lx,i){c.beginPath();c.moveTo(r*lx,r*.62);
   c.lineTo(r*lx+Math.sin(t*4+i*1.7)*4,r*1.02);c.stroke();});
  /* 몸통 */
  var bg2=c.createRadialGradient(-r*.35,-r*.45,r*.2,0,0,r*1.25);
  bg2.addColorStop(0,flash>0?'#ffffff':z.col);bg2.addColorStop(.55,z.col);bg2.addColorStop(1,'#141a48');
  c.fillStyle=bg2;c.beginPath();c.ellipse(0,0,r*1.02,r*.8,0,0,6.283);c.fill();
  c.strokeStyle='rgba(246,241,209,.75)';c.lineWidth=2;c.stroke();
  /* 몸 위 별자리 선화 */
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.6;c.beginPath();
  z.shape.forEach(function(p,i){var px=(p[0]-.5)*r*1.5,py=(p[1]-.5)*r*1.15;
   if(i===0)c.moveTo(px,py);else c.lineTo(px,py);});
  c.stroke();
  z.shape.forEach(function(p){c.fillStyle='#fff';c.beginPath();
   c.arc((p[0]-.5)*r*1.5,(p[1]-.5)*r*1.15,2.6,0,6.283);c.fill();});
  /* 갈기 (사자) / 집게 (게) */
  if(idx===4){c.strokeStyle='#e8a33d';c.lineWidth=5;
   for(var m=0;m<12;m++){var ma=m/12*6.283;c.beginPath();
    c.moveTo(-r*.72+Math.cos(ma)*r*.34,-r*.42+Math.sin(ma)*r*.34);
    c.lineTo(-r*.72+Math.cos(ma)*r*.55,-r*.42+Math.sin(ma)*r*.55);c.stroke();}}
  if(idx===3){[-1,1].forEach(function(sd){c.fillStyle=z.col;c.beginPath();
   c.arc(sd*r*1.05,-r*.15,r*.3,0,6.283);c.fill();
   c.fillStyle=PAL[0];c.beginPath();c.moveTo(sd*r*1.05,-r*.15);
   c.lineTo(sd*r*1.42,-r*.42);c.lineTo(sd*r*1.4,r*.05);c.closePath();c.fill();});}
  /* 머리 */
  var hx=-r*.78,hy=-r*.42;
  var hg=c.createRadialGradient(hx-r*.15,hy-r*.2,r*.1,hx,hy,r*.62);
  hg.addColorStop(0,flash>0?'#ffffff':z.col);hg.addColorStop(1,'#1b2450');
  c.fillStyle=hg;c.beginPath();c.arc(hx,hy,r*.5,0,6.283);c.fill();
  c.strokeStyle='rgba(246,241,209,.8)';c.lineWidth=2;c.stroke();
  /* 뿔 (양·황소·염소·용) / 귀 */
  if(idx===0||idx===1||idx===9||idx===12){
   c.strokeStyle='#f6f1d1';c.lineWidth=r*.11;c.lineCap='round';
   [-1,1].forEach(function(sd){c.beginPath();c.moveTo(hx+sd*r*.3,hy-r*.38);
    c.quadraticCurveTo(hx+sd*r*.85,hy-r*.95,hx+sd*r*1.0,hy-r*.35);c.stroke();});}
  else{c.fillStyle=z.col;[-1,1].forEach(function(sd){c.beginPath();
   c.moveTo(hx+sd*r*.28,hy-r*.4);c.lineTo(hx+sd*r*.52,hy-r*.85);c.lineTo(hx+sd*r*.05,hy-r*.52);
   c.closePath();c.fill();});}
  /* 눈 (페이즈·무력화) */
  var eyeCol=staggered?'#8ecae6':(phase>=3?'#ff3355':(phase===2?'#ff8a5c':'#fff3c4'));
  c.shadowColor=eyeCol;c.shadowBlur=14;c.fillStyle=eyeCol;
  [-1,1].forEach(function(sd){c.beginPath();
   c.ellipse(hx+sd*r*.19,hy-r*.05,r*.085,staggered?r*.03:r*.11,0,0,6.283);c.fill();});
  c.shadowBlur=0;
  /* 입 */
  c.strokeStyle='rgba(6,8,28,.85)';c.lineWidth=3;c.beginPath();
  if(staggered)c.arc(hx,hy+r*.34,r*.14,3.4,6.0);else c.arc(hx,hy+r*.16,r*.17,.3,2.85);
  c.stroke();
  if(phase>=2){c.fillStyle='#fff';[-.12,0,.12].forEach(function(fx){c.beginPath();
   c.moveTo(hx+fx*r-r*.045,hy+r*.28);c.lineTo(hx+fx*r+r*.045,hy+r*.28);c.lineTo(hx+fx*r,hy+r*.44);
   c.closePath();c.fill();});}
  /* 이마 보석 = 약점 */
  c.fillStyle='#fff';c.shadowColor=z.col;c.shadowBlur=16;c.beginPath();
  c.moveTo(hx,hy-r*.52);c.lineTo(hx+r*.11,hy-r*.34);c.lineTo(hx,hy-r*.16);c.lineTo(hx-r*.11,hy-r*.34);
  c.closePath();c.fill();c.shadowBlur=0;
  c.restore();
 }
 function knight(c,x,y,s,col,plume,t,swing,hurt){
  var bob=Math.sin(t*3.4+x)*2.2;
  c.save();c.translate(x,y+bob);c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,30-bob,20,5,0,0,6.283);c.fill();
  /* 망토 */
  c.fillStyle=plume;c.globalAlpha=.85;c.beginPath();
  c.moveTo(-9,-8);c.quadraticCurveTo(-24+Math.sin(t*5+x)*3,14,-15,30);
  c.lineTo(4,30);c.quadraticCurveTo(-4,8,-2,-8);c.closePath();c.fill();c.globalAlpha=1;
  /* 다리·몸통 갑옷 */
  c.fillStyle='#2a3266';c.fillRect(-9,14,7,16);c.fillRect(3,14,7,16);
  var ag=c.createLinearGradient(-13,0,13,0);
  ag.addColorStop(0,'#39427e');ag.addColorStop(.5,hurt>0?'#ff8a9a':'#dfe6ff');ag.addColorStop(1,'#39427e');
  c.fillStyle=ag;c.beginPath();c.moveTo(-12,-10);c.lineTo(12,-10);c.lineTo(9,17);c.lineTo(-9,17);c.closePath();c.fill();
  c.strokeStyle=col;c.lineWidth=2;c.stroke();
  c.fillStyle=col;c.beginPath(); /* 가슴 별 문장 */
  for(var i=0;i<8;i++){var a=i/8*6.283-Math.PI/2,rr=i%2?2.4:6;
   var px=Math.cos(a)*rr,py=2+Math.sin(a)*rr;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}
  c.closePath();c.fill();
  /* 방패 */
  c.fillStyle='#1b2450';c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();
  c.moveTo(-24,-8);c.lineTo(-11,-8);c.lineTo(-11,8);c.quadraticCurveTo(-17,17,-24,8);c.closePath();c.fill();c.stroke();
  c.fillStyle=col;c.beginPath();c.arc(-17.5,1,3.4,0,6.283);c.fill();
  /* 검 (swing 0~1) */
  c.save();c.translate(13,-4);c.rotate(swing>0?(-2.1+swing*2.6):-.5+Math.sin(t*2.4+x)*.08);
  c.strokeStyle='#f4f8ff';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.moveTo(0,0);c.lineTo(30,0);c.stroke();
  c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(3,-6);c.lineTo(3,6);c.stroke();
  c.fillStyle=col;c.beginPath();c.arc(-3,0,3,0,6.283);c.fill();c.restore();
  /* 투구 + 깃털 */
  c.fillStyle=ag;c.beginPath();c.arc(0,-19,11,3.14,0);c.lineTo(11,-12);c.lineTo(-11,-12);c.closePath();c.fill();
  c.strokeStyle=col;c.lineWidth=2;c.stroke();
  c.fillStyle='#0a0d2e';c.fillRect(-8,-18,16,3.4);
  c.fillStyle='#ffe9b0';c.fillRect(-6,-17.4,3,2);c.fillRect(3,-17.4,3,2);
  c.strokeStyle=plume;c.lineWidth=4.4;c.lineCap='round';c.beginPath();
  c.moveTo(0,-29);c.quadraticCurveTo(-4,-40+Math.sin(t*6+x)*2,-13,-38);c.stroke();
  c.restore();
 }
 function starNode(c,x,y,r,col,t,next,guard){
  c.save();c.translate(x,y);
  var pulse=next?1+Math.sin(t*7)*.14:1;
  c.shadowColor=col;c.shadowBlur=next?26:14;
  c.fillStyle=col;c.beginPath();
  for(var i=0;i<8;i++){var a=i/8*6.283-Math.PI/2,rr=(i%2?r*.42:r)*pulse;
   var px=Math.cos(a)*rr,py=Math.sin(a)*rr;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}
  c.closePath();c.fill();c.shadowBlur=0;
  c.fillStyle='#fff';c.beginPath();c.arc(0,0,r*.3*pulse,0,6.283);c.fill();
  if(guard){c.strokeStyle='#fff3c4';c.lineWidth=2.4;c.beginPath();c.arc(0,0,r*1.25,0,6.283);c.stroke();}
  c.restore();
 }
 return{bg:bg,wheel:wheel,boss:boss,knight:knight,starNode:starNode};
})();
window.GameSprites=GameSprites;

window.POINT_SPRITES=window.GameSprites;window.POINT_ZODIAC=ZODIAC;
})();
