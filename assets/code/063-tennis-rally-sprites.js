/* POINT STUDIO — 063 테니스 랠리 ULTRA v4 · 스프라이트 코드
   점묘화 코트 5종 · 분절 선수 · 네트 · 공 · 관중
   사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,court,net,athlete,ball}(ctx,...)
         window.GameFX.{burst,confetti,dust,ring,text,update,draw} */
(function(){
'use strict';
var W=390,H=800;
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function lerp(a,b,t){return a+(b-a)*t;}
function rnd(a,b){return a+Math.random()*(b-a);}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
var COURTS=[
 {name:'클레이 코트',surf:'#c96f4a',surf2:'#a8542f',line:'#fbf7ef',sky:'#2a1a12',stand:'#3a2418',note:'탑스핀 바운드가 높다'},
 {name:'잔디 코트',surf:'#3e9b4f',surf2:'#2c7439',line:'#fbf7ef',sky:'#0d2b16',stand:'#173d20',note:'빠르고 낮은 바운드'},
 {name:'하드 코트',surf:'#3a7bd5',surf2:'#2b5da3',line:'#ffffff',sky:'#0e2038',stand:'#18324f',note:'정직한 스피드'},
 {name:'실내 코트',surf:'#7a5fa8',surf2:'#5b4484',line:'#f3eaff',sky:'#1d1430',stand:'#2c1f45',note:'슬라이스가 미끄러진다'},
 {name:'센터 코트',surf:'#1f7a46',surf2:'#145c32',line:'#fff8e1',sky:'#06150d',stand:'#0f2c1a',note:'플래시와 함성, 마지막 랠리'}
];
var GameFX=(function(){
 var parts=[],texts=[],rings=[];
 function burst(x,y,col,n,spd){for(var i=0;i<(n||14);i++){var a=Math.random()*6.283,v=rnd(40,spd||220);
  parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,life:rnd(.35,.8),t:0,r:rnd(2,5),col:col,grav:320});}}
 function confetti(x,y){var cols=['#ffca28','#81c784','#4fc3f7','#f48fb1','#fbf7ef'];
  for(var i=0;i<46;i++)parts.push({x:x+rnd(-90,90),y:y,vx:rnd(-60,60),vy:rnd(-260,-90),life:rnd(.8,1.5),t:0,r:rnd(2.5,5),col:pick(cols),grav:300});}
 function dust(x,y,col){for(var i=0;i<8;i++)parts.push({x:x+rnd(-8,8),y:y,vx:rnd(-50,50),vy:rnd(-46,-8),life:rnd(.3,.6),t:0,r:rnd(2,4.5),col:col,grav:60});}
 function ring(x,y,col,max){rings.push({x:x,y:y,col:col,t:0,max:max||56});}
 function text(x,y,str,col,size){texts.push({x:x,y:y,str:str,col:col||'#fff',size:size||17,t:0});}
 function update(dt){
  parts=parts.filter(function(p){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.grav*dt;return p.t<p.life;});
  texts=texts.filter(function(t){t.t+=dt;t.y-=42*dt;return t.t<1.15;});
  rings=rings.filter(function(r){r.t+=dt;return r.t<0.45;});
 }
 function draw(c){
  rings.forEach(function(r){var k=r.t/0.45;c.globalAlpha=1-k;c.strokeStyle=r.col;c.lineWidth=3;
   c.beginPath();c.ellipse(r.x,r.y,r.max*k,r.max*k*0.42,0,0,6.283);c.stroke();c.globalAlpha=1;});
  parts.forEach(function(p){c.globalAlpha=1-p.t/p.life;c.fillStyle=p.col;
   c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.fill();c.globalAlpha=1;});
  texts.forEach(function(t){c.globalAlpha=t.t<0.85?1:1-(t.t-0.85)/0.3;
   c.font='900 '+t.size+'px sans-serif';c.textAlign='center';
   c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.65)';c.strokeText(t.str,t.x,t.y);
   c.fillStyle=t.col;c.fillText(t.str,t.x,t.y);c.globalAlpha=1;});
 }
 return{burst:burst,confetti:confetti,dust:dust,ring:ring,text:text,update:update,draw:draw,
  clear:function(){parts=[];texts=[];rings=[];}};
})();
window.GameFX=GameFX;

function seeded(n){var x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x);}
var CROWD=[];for(var ci=0;ci<300;ci++)CROWD.push({x:seeded(ci)*W,y:46+seeded(ci+900)*92,c:['#fbf7ef','#ffca28','#81c784','#4fc3f7','#f48fb1','#c8e6c9'][ci%6],ph:seeded(ci+400)*6.28,r:2.2+seeded(ci+700)*2.4});
var DOTS=[];for(var di=0;di<520;di++)DOTS.push({u:seeded(di+31),v:seeded(di+733),r:1.4+seeded(di+99)*2.6,l:seeded(di+55)});
function courtHalf(y){return lerp(112,166,clamp((y-150)/(695-150),0,1));}
var GameSprites=(function(){
 function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,6.283);c.fill();}
 function bg(c,t,courtIdx,excite){
  var ct=COURTS[courtIdx||0];
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,ct.sky);g.addColorStop(0.22,ct.stand);g.addColorStop(1,'#08130c');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 관중석 점묘 */
  CROWD.forEach(function(p,i){var bob=Math.sin(t*3.2+p.ph)*(excite?3.4:1.1);
   dot(c,p.x,p.y+bob,p.r,p.c);});
  c.fillStyle='rgba(0,0,0,.28)';c.fillRect(0,138,W,10);
  /* 배너 */
  c.fillStyle='rgba(251,247,239,.92)';c.font='900 13px sans-serif';c.textAlign='center';
  c.fillText('🎾 '+ct.name+' · POINT TOUR',W/2,36);
  if(courtIdx===4){ /* 센터 코트 플래시 */
   for(var i=0;i<7;i++){if(seeded(Math.floor(t*2)+i*17)>0.82)dot(c,seeded(i*31+Math.floor(t*2))*W,60+seeded(i*7)*70,5,'rgba(255,255,255,.9)');}
   var fg=c.createRadialGradient(W/2,420,60,W/2,420,430);
   fg.addColorStop(0,'rgba(255,248,200,.20)');fg.addColorStop(1,'rgba(0,0,0,0)');
   c.fillStyle=fg;c.fillRect(0,0,W,H);
  }
 }
 function court(c,t,courtIdx){
  var ct=COURTS[courtIdx||0];
  /* 코트 면 (원근 사다리꼴) */
  var g=c.createLinearGradient(0,150,0,695);g.addColorStop(0,ct.surf2);g.addColorStop(1,ct.surf);
  c.fillStyle=g;c.beginPath();
  c.moveTo(W/2-courtHalf(150)-26,150);c.lineTo(W/2+courtHalf(150)+26,150);
  c.lineTo(W/2+courtHalf(695)+22,712);c.lineTo(W/2-courtHalf(695)-22,712);c.closePath();c.fill();
  /* 점묘 질감 */
  DOTS.forEach(function(d){var y=152+d.v*552,hw=courtHalf(y)+22,x=W/2+(d.u*2-1)*hw;
   dot(c,x,y,d.r*(0.6+d.v*0.8),d.l>0.5?'rgba(255,255,255,.13)':'rgba(0,0,0,.14)');});
  /* 라인 */
  c.strokeStyle=ct.line;c.lineWidth=3;c.globalAlpha=.92;
  function line(x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
  function lx(f,y){return W/2+f*courtHalf(y);}
  line(lx(-1,168),168,lx(1,168),168);            /* 상대 베이스라인 */
  line(lx(-1,678),678,lx(1,678),678);            /* 내 베이스라인 */
  line(lx(-1,168),168,lx(-1,678),678);line(lx(1,168),168,lx(1,678),678);
  line(lx(-0.72,168),168,lx(-0.72,678),678);line(lx(0.72,168),168,lx(0.72,678),678);
  line(lx(-0.72,300),300,lx(0.72,300),300);      /* 서비스 라인 */
  line(lx(-0.72,505),505,lx(0.72,505),505);
  line(W/2,300,W/2,505);
  c.globalAlpha=1;
 }
 function net(c,t,ripple){
  var y=398,hw=courtHalf(y)+16;
  c.fillStyle='rgba(10,20,14,.55)';c.fillRect(W/2-hw,y-16,hw*2,26);
  c.strokeStyle='rgba(251,247,239,.4)';c.lineWidth=1;
  for(var x=-hw;x<=hw;x+=11){c.beginPath();c.moveTo(W/2+x,y-16+Math.sin(x*0.2+t*8)*(ripple||0));c.lineTo(W/2+x,y+10);c.stroke();}
  for(var yy=0;yy<3;yy++){c.beginPath();c.moveTo(W/2-hw,y-9+yy*8);c.lineTo(W/2+hw,y-9+yy*8);c.stroke();}
  c.fillStyle='#fbf7ef';c.fillRect(W/2-hw,y-19,hw*2,5);
  dot(c,W/2-hw,y-8,5,'#37474f');dot(c,W/2+hw,y-8,5,'#37474f');
 }
 function athlete(c,x,y,scale,shirt,skin,swing,runPh,facing,capCol){
  c.save();c.translate(x,y);c.scale(scale,scale);
  /* 그림자 */
  c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,4,24,7,0,0,6.283);c.fill();
  var stride=Math.sin(runPh)*9,bob=Math.abs(Math.sin(runPh))*2.4;
  c.lineCap='round';
  /* 다리 */
  c.strokeStyle=skin;c.lineWidth=7;
  c.beginPath();c.moveTo(-4,-26-bob);c.lineTo(-7+stride,-2);c.stroke();
  c.beginPath();c.moveTo(4,-26-bob);c.lineTo(7-stride,-2);c.stroke();
  /* 신발 */
  dot(c,-7+stride,-2,4.4,'#fbf7ef');dot(c,7-stride,-2,4.4,'#fbf7ef');
  /* 반바지+몸통 */
  c.fillStyle='#263238';c.fillRect(-10,-38-bob,20,15);
  c.fillStyle=shirt;
  c.beginPath();c.moveTo(-11,-62-bob);c.lineTo(11,-62-bob);c.lineTo(9,-36-bob);c.lineTo(-9,-36-bob);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-11,-48-bob,22,4);
  /* 왼팔 */
  c.strokeStyle=skin;c.lineWidth=6;
  c.beginPath();c.moveTo(-10,-58-bob);c.lineTo(-19,-42-bob+Math.sin(runPh)*4);c.stroke();
  /* 라켓 팔: 스윙 각도 */
  var ang=swing!==null&&swing!==undefined?swing:(-0.5+Math.sin(runPh)*0.15);
  var hx=11+Math.cos(ang)*17,hy=-58-bob+Math.sin(ang)*17;
  c.beginPath();c.moveTo(10,-58-bob);c.lineTo(hx,hy);c.stroke();
  /* 라켓 */
  var rx=hx+Math.cos(ang)*17,ry=hy+Math.sin(ang)*17;
  c.strokeStyle='#5d4037';c.lineWidth=3.4;
  c.beginPath();c.moveTo(hx,hy);c.lineTo(rx,ry);c.stroke();
  c.save();c.translate(rx+Math.cos(ang)*11,ry+Math.sin(ang)*11);c.rotate(ang+Math.PI/2);
  c.strokeStyle='#eceff1';c.lineWidth=3;
  c.beginPath();c.ellipse(0,0,13,17,0,0,6.283);c.stroke();
  c.strokeStyle='rgba(236,239,241,.65)';c.lineWidth=1;
  for(var i=-2;i<=2;i++){c.beginPath();c.moveTo(i*5,-15);c.lineTo(i*5,15);c.stroke();
   c.beginPath();c.moveTo(-11,i*6);c.lineTo(11,i*6);c.stroke();}
  c.restore();
  /* 머리+캡 */
  dot(c,0,-72-bob,10,skin);
  c.fillStyle=capCol||'#2e7d32';
  c.beginPath();c.arc(0,-74-bob,10.4,Math.PI,0);c.fill();
  c.fillRect(facing>0?2:-16,-76-bob,14,3.6);
  c.restore();
 }
 function ball(c,x,y,z,spin){
  var r=6.5+z*0.028;
  c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(x,y+3,r*0.95,r*0.36,0,0,6.283);c.fill();
  var by=y-z;
  var g=c.createRadialGradient(x-r*0.35,by-r*0.35,1,x,by,r);
  g.addColorStop(0,'#f4ff81');g.addColorStop(1,'#c0ca33');
  c.fillStyle=g;c.beginPath();c.arc(x,by,r,0,6.283);c.fill();
  c.strokeStyle='rgba(251,247,239,.9)';c.lineWidth=1.6;
  c.beginPath();c.arc(x-r*0.55,by,r*0.72,-1.1+spin,1.1+spin);c.stroke();
  c.beginPath();c.arc(x+r*0.55,by,r*0.72,Math.PI-1.1+spin,Math.PI+1.1+spin);c.stroke();
 }
 return{bg:bg,court:court,net:net,athlete:athlete,ball:ball,dot:dot,courtHalf:courtHalf};
})();
window.GameSprites=GameSprites;


window.POINT_SPRITES=window.GameSprites;
window.POINT_FX=window.GameFX;
window.POINT_COURTS=COURTS;
})();
