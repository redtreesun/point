/* POINT STUDIO 뮤즈 #096 레시피 파티 ULTRA — 공용 에셋 추출본
 * 원본: games/096-recipe-party-ultra.html (동작·파일명 유지, 원본 무수정)
 * 사용법: <script src="..."> 로 불러오면 window.GameSprites / GameFX / GameSFX 가 등록됩니다.
 * 일부 드로잉 헬퍼는 전역 ctx를 쓰므로, 필요하면 로드 전에 window.__pointCtx = canvas.getContext("2d") 를 지정하세요.
 */
(function(){
'use strict';

/* ---- 추출본 공용 스텁/헬퍼 (원본 게임의 전역 의존성 대체) ---- */
var W = (typeof window !== 'undefined' && window.__pointW) || 390;
var H = (typeof window !== 'undefined' && window.__pointH) || 760;
var ctx = (typeof window !== 'undefined' && window.__pointCtx) || null;
var G = (typeof window !== 'undefined' && window.G) || {time:0,state:'play',mode:'play',chapter:0,zone:0,combo:0,score:0,t:0,shake:0,flash:0,hitstop:0,slowmo:0,god:false,speed:1,endless:false};
var save = (typeof window !== 'undefined' && window.save) || {muted:false,unlocked:0,cleared:false,codex:[],currency:0,best:0};
var TAU = Math.PI * 2;
function clamp(v,a,b){return v<a?a:v>b?b:v;}
function lerp(a,b,t){return a+(b-a)*t;}
function rand(a,b){return a+Math.random()*(b-a);}
function rnd(a,b){return a+Math.random()*(b-a);}
function irand(a,b){return Math.floor(rand(a,b+1));}
function irnd(a,b){return Math.floor(rnd(a,b+1));}
function choice(a){return a[Math.floor(Math.random()*a.length)];}
function dist(x1,y1,x2,y2){return Math.hypot(x2-x1,y2-y1);}
function angTo(x1,y1,x2,y2){return Math.atan2(y2-y1,x2-x1);}
function angLerp(a,b,t){var d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return a+d*t;}
function easeOut(t){return 1-Math.pow(1-t,3);}
function easeIn(t){return t*t*t;}
function easeInOut(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
function easeBack(t){var c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);}
function hexRGB(h){h=String(h).replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c;}).join('');var n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255];}
function mix(c1,c2,t){var a=hexRGB(c1),b=hexRGB(c2);return 'rgb('+a.map(function(v,i){return Math.round(lerp(v,b[i],t));}).join(',')+')';}
function rgba(c,a){var v=hexRGB(c);return 'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')';}
function shade(hex,amt){try{var n=parseInt(String(hex).slice(1),16);var r=clamp((n>>16)+amt,0,255),g=clamp(((n>>8)&255)+amt,0,255),b=clamp((n&255)+amt,0,255);return 'rgb('+r+','+g+','+b+')';}catch(e){return hex;}}
function seeded(s){var x=s*9301+49297;return function(){x=(x*9301+49297)%233280;return x/233280;};}
function fmt(n){return Math.floor(n).toLocaleString('ko-KR');}
function __isCtx(o){return o && typeof o==='object' && typeof o.beginPath==='function';}
function rr(){var a=arguments,c,x,y,w,h,r;if(__isCtx(a[0])){c=a[0];x=a[1];y=a[2];w=a[3];h=a[4];r=a[5];}else{c=ctx;x=a[0];y=a[1];w=a[2];h=a[3];r=a[4];}
  if(!c)return;r=Math.min(r||0,Math.abs(w)/2,Math.abs(h)/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ell(){var a=arguments,c,x,y,rx,ry,col;if(__isCtx(a[0])){c=a[0];x=a[1];y=a[2];rx=a[3];ry=a[4];col=a[5];}else{c=ctx;x=a[0];y=a[1];rx=a[2];ry=a[3];col=a[4];}
  if(!c)return;if(col)c.fillStyle=col;c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),0,0,TAU);if(col||a.length>4)c.fill();}
function circ(){var a=arguments,c,x,y,r,col;if(__isCtx(a[0])){c=a[0];x=a[1];y=a[2];r=a[3];col=a[4];}else{c=ctx;x=a[0];y=a[1];r=a[2];col=a[3];}
  if(!c)return;if(col)c.fillStyle=col;c.beginPath();c.arc(x,y,Math.abs(r),0,TAU);if(col)c.fill();}
function shadow(){var a=arguments;if(__isCtx(a[0])){ell(a[0],a[1],a[2],a[3],a[3]*0.32,'rgba(0,0,0,.35)');}else{ell(a[0],a[1],a[2],a[2]*0.32,'rgba(0,0,0,.35)');}}
function limb(){var a=arguments;
  if(!__isCtx(a[0])&&a.length>=8){ /* 두 마디 팔다리: limb(x1,y1,x2,y2,x3,y3,w,col,skin) */
    line(a[0],a[1],a[2],a[3],a[6],a[7]);line(a[2],a[3],a[4],a[5],a[6]*.82,a[8]||a[7]);
    circ(a[4],a[5],a[6]*.42);if(ctx){ctx.fillStyle=a[8]||a[7];ctx.fill();}return;}
  var c,x1,y1,x2,y2,w,col;if(__isCtx(a[0])){c=a[0];x1=a[1];y1=a[2];x2=a[3];y2=a[4];w=a[5];col=a[6];}else{c=ctx;x1=a[0];y1=a[1];x2=a[2];y2=a[3];w=a[4];col=a[5];}
  if(!c)return;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function line(){var a=arguments,c,x1,y1,x2,y2,w,col;if(__isCtx(a[0])){c=a[0];x1=a[1];y1=a[2];x2=a[3];y2=a[4];w=a[5];col=a[6];}else{c=ctx;x1=a[0];y1=a[1];x2=a[2];y2=a[3];w=a[4];col=a[5];}
  if(!c)return;c.strokeStyle=col||'#fff';c.lineWidth=w||2;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function face(c,x,y,r,skin,mood){if(!__isCtx(c))return;ell(c,x,y,r,r*1.08,skin||'#f2c79b');
  c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1.6;c.beginPath();c.ellipse(x,y,r,r*1.08,0,0,TAU);c.stroke();
  c.fillStyle='#222';c.beginPath();c.arc(x-r*.35,y-r*.1,Math.max(1.2,r*.09),0,TAU);c.arc(x+r*.35,y-r*.1,Math.max(1.2,r*.09),0,TAU);c.fill();
  c.strokeStyle='#222';c.lineWidth=1.6;c.beginPath();c.arc(x,y+r*.25,r*.4,0.15*Math.PI,0.85*Math.PI);c.stroke();}
function txt(s,x,y,size,col,align,weight){if(!ctx)return;ctx.fillStyle=col||'#fff';ctx.font=(weight||900)+' '+(size||16)+'px system-ui,sans-serif';ctx.textAlign=align||'center';ctx.textBaseline='middle';ctx.fillText(s,x,y);}
function outlineText(s,x,y,size,col){if(!ctx)return;ctx.font='900 '+(size||16)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=Math.max(3,(size||16)/6);ctx.strokeStyle='rgba(10,6,24,.9)';ctx.strokeText(s,x,y);ctx.fillStyle=col||'#fff';ctx.fillText(s,x,y);}
var assetOverride = {};
var assetTint = null, assetAccent = null;
var T = 0, shakeT = 0, hitstop = 0, flashT = 0, slowmo = 0;
if (typeof window !== 'undefined' && window.document) { setInterval(function(){ T += 1/60; if (G) { G.time = T; G.t = T; } }, 16); }
function pal(){ var base = {}; try { if (typeof DATA !== 'undefined' && DATA.palette) base = DATA.palette;
  else if (typeof CFG !== 'undefined' && CFG) base = CFG.palette || CFG.pal || {}; } catch(e) {}
  return Object.assign({}, base, (assetOverride && assetOverride.palette) || {}); }
function starPath(){ var a=arguments,c,x,y,rO,rI,rot;
  if (__isCtx(a[0])) { c=a[0];x=a[1];y=a[2];rO=a[3];rI=a[4];rot=a[5]||0; }
  else { c=ctx;x=a[0];y=a[1];rO=a[2];rI=a[3];rot=a[4]||0; }
  if(!c)return; c.beginPath();
  for(var i=0;i<10;i++){var r=i%2?rI:rO,ang=rot+i*Math.PI/5-Math.PI/2;
    var px=x+Math.cos(ang)*r,py=y+Math.sin(ang)*r;
    if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}
  c.closePath(); }

const DATA={"num": "096", "slug": "recipe-party", "theme": "kitchen", "bpm": 148, "root": 220, "wave": "triangle", "perc": true, "time": 78, "palette": {"a": "#ff5964", "b": "#ff9f1c", "c": "#ffd23f", "deep": "#7c2d3e", "sky": "#ffe8d6", "mid": "#ffb4a2", "ground": "#7c2d3e"}, "scale": [440, 0, 523, 587, 659, 0, 587, 523, 440, 0, 392, 440, 523, 0, 659, 784], "bass": [110, 110, 131, 98, 110, 110, 147, 98, 110, 110, 131, 98, 87, 98, 110, 110], "title": "레시피 파티", "sub": "요리 배틀 액션 · 재료 저글링 콤보 + 주문 러시", "fun": "주문 순서대로 재료를 받아내며, 떨어지는 순간 플립을 쳐 PERFECT 콤보를 터뜨리는 손맛!", "howto": "◀▶/드래그로 셰프 이동. 주문 순서대로 팬으로 받으세요. 재료가 닿기 직전 액션(플립)을 치면 PERFECT 보너스! 폭탄고추는 플립으로 튕겨내고, 교체는 폭탄 일괄 제거. 주문 3개마다 디너 러시, 마지막엔 라이벌 셰프전!", "tip": "주문 순서대로! 닿기 직전 플립=PERFECT", "actionLabel": "플립", "switchLabel": "폭탄제거", "choiceEvery": 850, "bgProps": ["table", "plant", "lamp", "box"], "loseText": "주방이 아수라장이 됐어요. 플립 타이밍으로 PERFECT를 노려보세요!", "upgrades": [{"icon": "🍳", "name": "팬 파워", "desc": "점수와 서빙 보너스 +9%/레벨", "cost": 90, "max": 5}, {"icon": "❤️", "name": "셰프 체력", "desc": "최대 체력 +14/레벨", "cost": 80, "max": 5}, {"icon": "🪙", "name": "팁 수집", "desc": "점수·코인 +10%/레벨", "cost": 100, "max": 5}], "zones": [{"sky": "#ffe8d6", "mid": "#ffb4a2", "ground": "#7c2d3e", "accent": "#ff5964"}, {"sky": "#d6f2ff", "mid": "#8fd3f4", "ground": "#1d6f8e", "accent": "#ff9f1c"}, {"sky": "#2b1a3d", "mid": "#7c2d5e", "ground": "#3a1c4d", "accent": "#ff4dcc"}, {"sky": "#f7e3c3", "mid": "#e8b4b8", "ground": "#6d3b47", "accent": "#e63946"}, {"sky": "#ffe5b4", "mid": "#f4a261", "ground": "#8a4b2a", "accent": "#37c978"}, {"sky": "#24163f", "mid": "#5b2ee5", "ground": "#170b33", "accent": "#ffd23f"}], "chapters": [{"name": "동네 분식 골목", "desc": "첫 주문 러시, 재료 속도 보통"}, {"name": "해변 시푸드 바", "desc": "새우 주문 폭주"}, {"name": "도쿄 라멘 골목", "desc": "면 저글링의 달인전"}, {"name": "파리 비스트로", "desc": "치즈와 허브의 향연"}, {"name": "멕시코 타코 광장", "desc": "폭탄고추 주의보"}, {"name": "월드 셰프 결승", "desc": "최고 속도의 디너 러시"}], "collection": [["토마토 파스타", "토마토 파스타 — 주문을 완성해 해금한 레시피"], ["치즈 오믈렛", "치즈 오믈렛 — 주문을 완성해 해금한 레시피"], ["새우 볶음밥", "새우 볶음밥 — 주문을 완성해 해금한 레시피"], ["허브 샐러드", "허브 샐러드 — 주문을 완성해 해금한 레시피"], ["라멘 스페셜", "라멘 스페셜 — 주문을 완성해 해금한 레시피"], ["타코 플래터", "타코 플래터 — 주문을 완성해 해금한 레시피"], ["에그 베네딕트", "에그 베네딕트 — 주문을 완성해 해금한 레시피"], ["치즈 퐁듀", "치즈 퐁듀 — 주문을 완성해 해금한 레시피"], ["새우 튀김", "새우 튀김 — 주문을 완성해 해금한 레시피"], ["토마토 수프", "토마토 수프 — 주문을 완성해 해금한 레시피"], ["허브 파스타", "허브 파스타 — 주문을 완성해 해금한 레시피"], ["면 요리 대가", "면 요리 대가 — 주문을 완성해 해금한 레시피"], ["브런치 세트", "브런치 세트 — 주문을 완성해 해금한 레시피"], ["시푸드 파에야", "시푸드 파에야 — 주문을 완성해 해금한 레시피"], ["치즈 버거", "치즈 버거 — 주문을 완성해 해금한 레시피"], ["달걀말이", "달걀말이 — 주문을 완성해 해금한 레시피"], ["새우 딤섬", "새우 딤섬 — 주문을 완성해 해금한 레시피"], ["토마토 카프레제", "토마토 카프레제 — 주문을 완성해 해금한 레시피"], ["허브 치킨", "허브 치킨 — 주문을 완성해 해금한 레시피"], ["냉면 한 그릇", "냉면 한 그릇 — 주문을 완성해 해금한 레시피"], ["셰프의 비밀 접시", "셰프의 비밀 접시 — 주문을 완성해 해금한 레시피"], ["황금 오믈렛", "황금 오믈렛 — 주문을 완성해 해금한 레시피"], ["바다의 선물", "바다의 선물 — 주문을 완성해 해금한 레시피"], ["전설의 풀코스", "전설의 풀코스 — 주문을 완성해 해금한 레시피"]], "collectionName": "레시피 도감"};
const CFG=DATA;

/* ===== GameFX (원본 추출) ===== */
window.GameFX={
 parts:[],floats:[],rings:[],ghosts:[],shake:0,freeze:0,flashA:0,flashCol:'#ffffff',slow:0,
 burst:function(x,y,col,n,sp,size){for(let i=0;i<(n||14);i++){const a=rnd(0,TAU),v=rnd(sp*.25,sp||160);this.parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,g:340,life:rnd(.35,.8),t:0,r:rnd(2,size||6),col:col,shape:Math.random()<.3?'star':'dot',rot:rnd(0,TAU)});}},
 confetti:function(x,y){const cols=[pal().a,pal().b,pal().c,'#37e08b','#4cc9f0','#fff'];for(let i=0;i<46;i++){const a=rnd(-Math.PI*.85,-Math.PI*.15),v=rnd(180,420);this.parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:520,life:rnd(.7,1.4),t:0,r:rnd(3,7),col:cols[i%cols.length],shape:'rect',rot:rnd(0,TAU),vr:rnd(-9,9)});}},
 trail:function(x,y,col){if(Math.random()<.55)this.parts.push({x:x+rnd(-5,5),y:y+rnd(-5,5),vx:rnd(-14,14),vy:rnd(-10,26),g:-30,life:.34,t:0,r:rnd(2,4.6),col:col,shape:'dot'});},
 ring:function(x,y,col,maxR){this.rings.push({x:x,y:y,r:6,max:maxR||56,col:col,t:0});},
 float:function(s,x,y,col,size){this.floats.push({s:s,x:x,y:y,col:col||'#fff',size:size||19,t:0});if(this.floats.length>14)this.floats.shift();},
 ghost:function(x,y,fn){this.ghosts.push({x:x,y:y,t:0,fn:fn});if(this.ghosts.length>10)this.ghosts.shift();},
 addShake:function(n){this.shake=Math.min(16,this.shake+n);},
 hitstop:function(t){this.freeze=Math.max(this.freeze,t||.05);},
 flash:function(col,a){this.flashCol=col||'#fff';this.flashA=Math.max(this.flashA,a||.35);},
 clear:function(){this.parts=[];this.floats=[];this.rings=[];this.ghosts=[];this.shake=0;this.freeze=0;this.flashA=0;},
 update:function(dt){
  for(const p of this.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt;p.vx*=(1-1.6*dt);p.rot=(p.rot||0)+(p.vr||0)*dt;}
  this.parts=this.parts.filter(p=>p.t<p.life);
  for(const f of this.floats){f.t+=dt;f.y-=44*dt;} this.floats=this.floats.filter(f=>f.t<1.05);
  for(const r of this.rings){r.t+=dt*3.2;r.r=lerp(6,r.max,easeOut(Math.min(1,r.t)));} this.rings=this.rings.filter(r=>r.t<1);
  for(const g of this.ghosts)g.t+=dt; this.ghosts=this.ghosts.filter(g=>g.t<.32);
  this.shake*=Math.pow(.0018,dt); if(this.shake<.15)this.shake=0;
  this.flashA=Math.max(0,this.flashA-dt*2.4);
  if(this.freeze>0){this.freeze-=dt;return 0;}
  return dt;
 },
 draw:function(){
  for(const g of this.ghosts){ctx.save();ctx.globalAlpha=.34*(1-g.t/.32);try{g.fn(g.x,g.y);}catch(e){}ctx.restore();}
  for(const r of this.rings){ctx.save();ctx.globalAlpha=.85*(1-r.t);ctx.strokeStyle=r.col;ctx.lineWidth=4*(1-r.t)+1;circ(r.x,r.y,r.r);ctx.stroke();ctx.restore();}
  for(const p of this.parts){const a=1-p.t/p.life;ctx.save();ctx.globalAlpha=a;ctx.translate(p.x,p.y);ctx.rotate(p.rot||0);ctx.fillStyle=p.col;
   if(p.shape==='rect')ctx.fillRect(-p.r,-p.r*.55,p.r*2,p.r*1.1);
   else if(p.shape==='star'){ctx.beginPath();for(let i=0;i<10;i++){const ang=i*Math.PI/5-Math.PI/2,rad=i%2?p.r*.45:p.r;const px=Math.cos(ang)*rad,py=Math.sin(ang)*rad;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.fill();}
   else{circ(0,0,p.r*a+ .6);ctx.fill();}
   ctx.restore();}
  for(const f of this.floats){const sc=f.t<.16?easeBack(f.t/.16):1;ctx.save();ctx.globalAlpha=f.t>.75?1-(f.t-.75)/.3:1;ctx.translate(f.x,f.y);ctx.scale(sc,sc);outlineText(f.s,0,0,f.size,f.col);ctx.restore();}
  if(this.flashA>0){ctx.save();ctx.globalAlpha=this.flashA;ctx.fillStyle=this.flashCol;ctx.fillRect(-30,-30,W+60,H+60);ctx.restore();}
 }
};

/* ===== GameSprites (원본 추출) ===== */
window.GameSprites={
 char:function(x,y,s,o){o=o||{};const t=o.t||0,face=o.face||1,walk=o.walk||0,pose=o.pose||'stand';
  const skin=o.flash?'#ffffff':(o.skin||'#f2b183'),hair=o.flash?'#fff':(o.hair||'#3b2314');
  const top=o.flash?'#fff':(o.top||pal().a),bot=o.flash?'#eee':(o.bot||'#33224d'),shoe=o.flash?'#fff':(o.shoe||'#1b1430');
  const bob=pose==='walk'?Math.abs(Math.sin(walk))*-3:(pose==='dance'?Math.abs(Math.sin(t*7))*-5:Math.sin(t*2.4+(o.phase||0))*1.6);
  const squash=clamp(o.squash||1,.9,1.1);
  ctx.save();ctx.translate(x,y);ctx.scale(s*face,s*squash);
  ell(0,2,26,7);ctx.fillStyle='rgba(8,4,20,.34)';ctx.fill();
  ctx.rotate((o.lean||0)*face);
  const hipY=-44+bob,shY=-78+bob;
  let f1x,f1y,f2x,f2y;
  if(pose==='walk'){const sw=Math.sin(walk)*17;f1x=sw;f1y=-Math.max(0,Math.cos(walk))*9;f2x=-sw;f2y=-Math.max(0,-Math.cos(walk))*9;}
  else if(pose==='dance'){const sw=Math.sin(t*7)*19;f1x=sw;f1y=-Math.max(0,Math.sin(t*7+1))*11;f2x=-sw*.8;f2y=-Math.max(0,Math.cos(t*7))*11;}
  else if(pose==='kick'){f1x=30;f1y=-34;f2x=-7;f2y=0;}
  else if(pose==='crouch'){f1x=17;f1y=0;f2x=-16;f2y=0;}
  else if(pose==='fall'){f1x=18;f1y=-16;f2x=-14;f2y=-6;}
  else{f1x=13;f1y=0;f2x=-13;f2y=0;}
  const crouch=pose==='crouch'?12:0;
  // back leg + front leg (thigh, shin, shoe)
  limb(-6,hipY+crouch,(-6+f2x)/2-3,(hipY+f2y)/2+4,f2x,f2y-3,11,shade(bot.charAt(0)==='#'?bot:'#33224d',-26));
  limb(6,hipY+crouch,(6+f1x)/2+3,(hipY+f1y)/2+4,f1x,f1y-3,11,bot);
  ell(f2x+4,f2y-2,10,4.6);ctx.fillStyle=shoe;ctx.fill();ell(f1x+5,f1y-2,10.5,4.8);ctx.fillStyle=shoe;ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(f1x-3,f1y-6,15,2.6);
  // torso with shading, collar, belt, emblem
  const tw=o.bulk?27:22;
  rr(-tw,shY+crouch,tw*2,42,13);ctx.fillStyle=top;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(12,6,26,.85)';ctx.stroke();
  rr(2,shY+crouch+3,tw-4,36,10);ctx.fillStyle='rgba(0,0,0,.16)';ctx.fill();
  rr(-tw+3,shY+crouch+3,9,34,6);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fill();
  ctx.fillStyle=shade(top.charAt(0)==='#'?top:'#888888',-38);ctx.fillRect(-tw,hipY+crouch-4,tw*2,7);
  circ(0,shY+crouch+17,7);ctx.fillStyle=o.emblem||pal().c;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(12,6,26,.7)';ctx.stroke();
  txt(o.mark||'★',0,shY+crouch+17.5,9,'rgba(20,10,30,.85)');
  // arms: shoulder-elbow-hand, sleeve then skin
  let aF=o.armF,aB=o.armB;
  if(aF===undefined){if(pose==='dance'){aF=-120+Math.sin(t*7)*55;aB=-30+Math.cos(t*7)*55;}
   else if(pose==='walk'){aF=-90+Math.sin(walk)*38;aB=-90-Math.sin(walk)*38;}
   else if(pose==='attack'){aF=-8;aB=-150;}
   else if(pose==='hurt'){aF=-165;aB=-15;}
   else{aF=-72+Math.sin(t*2.4)*7;aB=-108-Math.sin(t*2.4)*7;}}
  if(aB===undefined)aB=aF-38;
  function arm(ang,front){const shx=front?tw-3:-tw+3,shy2=shY+crouch+9;const rad=ang*Math.PI/180;
   const ex=shx+Math.cos(rad)*19,ey=shy2+Math.sin(rad)*19;const bend=front?.5:-.45;
   const hx=ex+Math.cos(rad+bend)*17,hy=ey+Math.sin(rad+bend)*17;
   limb(shx,shy2,ex,ey,hx,hy,10.5,front?top:shade(top.charAt(0)==='#'?top:'#888888',-30),skin);}
  arm(aB,false);
  // head
  const hy2=shY+crouch-22+(o.headDy||0);
  circ(-17,hy2+2,5.4);ctx.fillStyle=skin;ctx.fill();circ(17,hy2+2,5.4);ctx.fill();
  circ(0,hy2,19);ctx.fillStyle=skin;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(12,6,26,.85)';ctx.stroke();
  ctx.save();circ(0,hy2,19);ctx.clip();ell(9,hy2+7,15,17);ctx.fillStyle='rgba(120,60,20,.14)';ctx.fill();ell(-7,hy2-8,11,9);ctx.fillStyle='rgba(255,255,255,.28)';ctx.fill();ctx.restore();
  // hair / headgear
  const hat=o.hat||'spiky';
  ctx.fillStyle=hair;
  if(hat==='spiky'){ctx.beginPath();ctx.moveTo(-19,hy2-4);for(let i=0;i<6;i++){const hx=-19+i*7.6;ctx.lineTo(hx+3,hy2-25-((i%2)*7));ctx.lineTo(hx+7.6,hy2-7);}ctx.lineTo(19,hy2+1);ctx.quadraticCurveTo(0,hy2-13,-19,hy2-4);ctx.closePath();ctx.fill();ctx.lineWidth=2.4;ctx.strokeStyle='rgba(12,6,26,.8)';ctx.stroke();}
  else if(hat==='bun'){circ(0,hy2-23,9);ctx.fill();ctx.beginPath();ctx.arc(0,hy2-3,19,Math.PI,TAU);ctx.quadraticCurveTo(0,hy2-15,-19,hy2-3);ctx.fill();}
  else if(hat==='long'){rr(-21,hy2-16,10,42,5);ctx.fill();rr(11,hy2-16,10,42,5);ctx.fill();ctx.beginPath();ctx.arc(0,hy2-3,19.5,Math.PI,TAU);ctx.quadraticCurveTo(0,hy2-16,-19.5,hy2-3);ctx.fill();}
  else if(hat==='chef'){rr(-15,hy2-24,30,15,5);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='rgba(12,6,26,.8)';ctx.lineWidth=2.4;ctx.stroke();
   circ(-10,hy2-27,10);ctx.fill();circ(0,hy2-32,12);ctx.fill();circ(10,hy2-27,10);ctx.fill();ctx.fillStyle=pal().a;ctx.fillRect(-15,hy2-13,30,5);}
  else if(hat==='cap'){ctx.beginPath();ctx.arc(0,hy2-4,19,Math.PI,TAU);ctx.closePath();ctx.fillStyle=o.capCol||pal().b;ctx.fill();ctx.strokeStyle='rgba(12,6,26,.8)';ctx.lineWidth=2.4;ctx.stroke();
   ell(17,hy2-6,15,4.6);ctx.fillStyle=shade((o.capCol||pal().b).charAt(0)==='#'?(o.capCol||pal().b):'#888888',-30);ctx.fill();circ(0,hy2-22,4);ctx.fillStyle=pal().c;ctx.fill();}
  else if(hat==='crown'){ctx.beginPath();ctx.moveTo(-16,hy2-13);ctx.lineTo(-16,hy2-30);ctx.lineTo(-7,hy2-19);ctx.lineTo(0,hy2-34);ctx.lineTo(7,hy2-19);ctx.lineTo(16,hy2-30);ctx.lineTo(16,hy2-13);ctx.closePath();ctx.fillStyle='#ffd23f';ctx.fill();ctx.strokeStyle='#8a5a00';ctx.lineWidth=2.4;ctx.stroke();
   circ(0,hy2-19,3.4);ctx.fillStyle='#ff3355';ctx.fill();circ(-10,hy2-17,2.6);ctx.fillStyle='#4cc9f0';ctx.fill();circ(10,hy2-17,2.6);ctx.fillStyle='#37e08b';ctx.fill();}
  else if(hat==='horns'){ctx.beginPath();ctx.moveTo(-13,hy2-14);ctx.quadraticCurveTo(-26,hy2-30,-19,hy2-38);ctx.quadraticCurveTo(-9,hy2-27,-6,hy2-16);ctx.closePath();ctx.fillStyle='#f4f1de';ctx.fill();ctx.strokeStyle='rgba(12,6,26,.8)';ctx.stroke();
   ctx.beginPath();ctx.moveTo(13,hy2-14);ctx.quadraticCurveTo(26,hy2-30,19,hy2-38);ctx.quadraticCurveTo(9,hy2-27,6,hy2-16);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.beginPath();ctx.arc(0,hy2-4,19,Math.PI*1.05,Math.PI*1.95);ctx.quadraticCurveTo(0,hy2-15,-18,hy2-8);ctx.fillStyle=hair;ctx.fill();}
  else if(hat==='robot'){rr(-18,hy2-20,36,36,9);ctx.fillStyle=o.metal||'#9fb3c8';ctx.fill();ctx.strokeStyle='rgba(12,6,26,.85)';ctx.lineWidth=3;ctx.stroke();
   line(0,hy2-20,0,hy2-34,3.4,'#5b6b7d');circ(0,hy2-37,4.6);ctx.fillStyle=pal().a;ctx.fill();
   rr(-14,hy2-9,28,13,6);ctx.fillStyle='#12233a';ctx.fill();circ(-7,hy2-2.5,3.6);ctx.fillStyle=o.eyeCol||'#7fe7ff';ctx.fill();circ(7,hy2-2.5,3.6);ctx.fill();
   ctx.fillStyle='#5b6b7d';for(let i=0;i<4;i++)ctx.fillRect(-9+i*5,hy2+8,3,5);}
  else if(hat==='hood'){ctx.beginPath();ctx.arc(0,hy2-2,23,Math.PI*.95,Math.PI*2.05);ctx.quadraticCurveTo(20,hy2+16,12,hy2+13);ctx.quadraticCurveTo(0,hy2+4,-12,hy2+13);ctx.quadraticCurveTo(-20,hy2+16,-22,hy2-2);ctx.closePath();ctx.fillStyle=o.hoodCol||top;ctx.fill();ctx.strokeStyle='rgba(12,6,26,.8)';ctx.lineWidth=2.6;ctx.stroke();}
  else if(hat==='headband'){ctx.beginPath();ctx.arc(0,hy2-4,19,Math.PI,TAU);ctx.quadraticCurveTo(0,hy2-15,-19,hy2-4);ctx.fillStyle=hair;ctx.fill();
   ctx.fillStyle=o.bandCol||pal().a;ctx.fillRect(-19,hy2-13,38,7);circ(0,hy2-9.5,4);ctx.fillStyle='#fff';ctx.fill();
   line(-17,hy2-10,-27,hy2+6+Math.sin(t*6)*3,4,o.bandCol||pal().a);}
  if(hat!=='robot'){
   const blink=(t*0.7+(o.phase||0))%3.4<.12, mood=o.mood||'smile';
   ctx.fillStyle='rgba(255,120,150,.5)';ell(-11,hy2+7,4.6,3);ctx.fill();ell(12,hy2+7,4.6,3);ctx.fill();
   if(mood==='hurt'||mood==='ko'){line(-10,hy2-4,-3,hy2+3,2.8,'#1b1430');line(-3,hy2-4,-10,hy2+3,2.8,'#1b1430');line(4,hy2-4,11,hy2+3,2.8,'#1b1430');line(11,hy2-4,4,hy2+3,2.8,'#1b1430');}
   else if(blink||mood==='happy'){ctx.strokeStyle='#1b1430';ctx.lineWidth=2.8;ctx.beginPath();ctx.arc(-6.5,hy2+1,4,Math.PI*1.08,Math.PI*1.92);ctx.stroke();ctx.beginPath();ctx.arc(7.5,hy2+1,4,Math.PI*1.08,Math.PI*1.92);ctx.stroke();}
   else{ell(-6.5,hy2,3.4,4.6);ctx.fillStyle='#1b1430';ctx.fill();ell(7.5,hy2,3.4,4.6);ctx.fill();
    circ(-5.4,hy2-1.8,1.3);ctx.fillStyle='#fff';ctx.fill();circ(8.6,hy2-1.8,1.3);ctx.fill();
    if(mood==='angry'){line(-11,hy2-8,-2,hy2-5,3,'#1b1430');line(12,hy2-8,3,hy2-5,3,'#1b1430');}
    else{ctx.strokeStyle='rgba(27,20,48,.75)';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(-6.5,hy2-4.5,4.4,Math.PI*1.15,Math.PI*1.8);ctx.stroke();ctx.beginPath();ctx.arc(7.5,hy2-4.5,4.4,Math.PI*1.2,Math.PI*1.85);ctx.stroke();}}
   ctx.strokeStyle='#7c3f2a';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();
   if(mood==='wow'){circ(1,hy2+10,4.4);ctx.fillStyle='#7c3f2a';ctx.fill();}
   else if(mood==='angry'||mood==='hurt'){ctx.arc(1,hy2+15,6,Math.PI*1.15,Math.PI*1.85);ctx.stroke();}
   else if(mood==='grin'){rr(-6,hy2+6,14,7,3);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#7c3f2a';ctx.stroke();line(1,hy2+6,1,hy2+13,1.6,'#d8c9c0');}
   else{ctx.arc(1,hy2+5,7,Math.PI*.18,Math.PI*.82);ctx.stroke();}
  }
  arm(aF,true);
  if(o.aura){ctx.save();ctx.globalAlpha=.5+Math.sin(t*9)*.18;ctx.strokeStyle=o.aura;ctx.lineWidth=3.4;ell(0,-52,42,58);ctx.stroke();ctx.restore();}
  ctx.restore();
 },
 prop:function(kind,x,y,s,col,t){t=t||0;ctx.save();ctx.translate(x,y);ctx.scale(s,s);col=col||pal().b;
  ell(0,3,24,6);ctx.fillStyle='rgba(8,4,20,.28)';ctx.fill();
  const ink='rgba(12,6,26,.85)';
  if(kind==='lamp'){line(0,0,0,-56,6,'#3a2b4d');ctx.beginPath();ctx.moveTo(-17,-54);ctx.lineTo(17,-54);ctx.lineTo(10,-80);ctx.lineTo(-10,-80);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=2.6;ctx.strokeStyle=ink;ctx.stroke();
   ctx.save();ctx.globalAlpha=.24+Math.sin(t*3)*.05;ctx.beginPath();ctx.moveTo(-14,-52);ctx.lineTo(14,-52);ctx.lineTo(34,2);ctx.lineTo(-34,2);ctx.closePath();ctx.fillStyle='#ffd23f';ctx.fill();ctx.restore();circ(0,-60,6);ctx.fillStyle='#fff3b0';ctx.fill();}
  else if(kind==='plant'){ctx.beginPath();ctx.moveTo(-15,-24);ctx.lineTo(15,-24);ctx.lineTo(11,0);ctx.lineTo(-11,0);ctx.closePath();ctx.fillStyle='#c65d3b';ctx.fill();ctx.lineWidth=2.6;ctx.strokeStyle=ink;ctx.stroke();
   for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.42;ctx.save();ctx.translate(0,-24);ctx.rotate(a+Math.sin(t*2+i)*.06);ell(0,-19,7,20);ctx.fillStyle=i%2?'#2f9e5f':'#37c978';ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=1.8;ctx.stroke();ctx.restore();}}
  else if(kind==='sofa'){rr(-34,-38,68,34,12);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();
   rr(-40,-30,16,30,8);ctx.fill();ctx.stroke();rr(24,-30,16,30,8);ctx.fill();ctx.stroke();
   rr(-26,-30,24,20,7);ctx.fillStyle='rgba(255,255,255,.24)';ctx.fill();rr(2,-30,24,20,7);ctx.fill();
   ctx.fillStyle='#2b1d3d';ctx.fillRect(-30,0,7,7);ctx.fillRect(23,0,7,7);}
  else if(kind==='tv'){rr(-32,-64,64,44,6);ctx.fillStyle='#1b1430';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();
   rr(-27,-59,54,34,4);const g=ctx.createLinearGradient(0,-59,0,-25);g.addColorStop(0,'#7fe7ff');g.addColorStop(1,col);ctx.fillStyle=g;ctx.fill();
   txt('▶',0,-42,20,'rgba(255,255,255,.9)');line(-14,-20,-24,-2,5,'#1b1430');line(14,-20,24,-2,5,'#1b1430');}
  else if(kind==='speaker'){rr(-20,-72,40,72,7);ctx.fillStyle='#24163f';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();
   circ(0,-50,13);ctx.fillStyle='#3d2a63';ctx.fill();circ(0,-50,7);ctx.fillStyle=col;ctx.fill();
   circ(0,-20,16);ctx.fillStyle='#3d2a63';ctx.fill();circ(0,-20,8+Math.sin(t*8)*1.6);ctx.fillStyle=pal().a;ctx.fill();}
  else if(kind==='table'){ell(0,-40,38,11);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();line(0,-34,0,-4,8,'#5b3a29');ell(0,-2,20,5);ctx.fillStyle='#5b3a29';ctx.fill();}
  else if(kind==='box'){rr(-24,-46,48,46,5);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();line(-24,-32,24,-32,3,'rgba(0,0,0,.25)');line(0,-46,0,0,3,'rgba(0,0,0,.2)');}
  else if(kind==='door'){rr(-26,-96,52,96,7);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3.4;ctx.strokeStyle=ink;ctx.stroke();rr(-18,-86,36,34,5);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fill();circ(16,-46,4.4);ctx.fillStyle='#ffd23f';ctx.fill();}
  else if(kind==='trophy'){ctx.beginPath();ctx.moveTo(-17,-72);ctx.lineTo(17,-72);ctx.quadraticCurveTo(15,-40,0,-36);ctx.quadraticCurveTo(-15,-40,-17,-72);ctx.fillStyle='#ffd23f';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#8a5a00';ctx.stroke();
   ctx.beginPath();ctx.arc(-19,-62,9,Math.PI*.5,Math.PI*1.55);ctx.stroke();ctx.beginPath();ctx.arc(19,-62,9,-Math.PI*.55,Math.PI*.5);ctx.stroke();
   txt('★',0,-57,17,'#b97e00');ctx.fillStyle='#8a5a00';ctx.fillRect(-4,-36,8,14);rr(-16,-22,32,9,3);ctx.fillStyle='#5b3a29';ctx.fill();}
  else if(kind==='mic'){line(0,0,7,-48,6,'#24163f');circ(10,-58,14);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();
   ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;for(let i=-1;i<2;i++){ctx.beginPath();ctx.arc(10,-58,9,Math.PI*(.15+i*.3),Math.PI*(.5+i*.3));ctx.stroke();}}
  else if(kind==='key'){ctx.save();ctx.rotate(-.5+Math.sin(t*3)*.12);circ(-12,-34,13);ctx.strokeStyle='#ffd23f';ctx.lineWidth=7;ctx.stroke();
   line(-2,-26,24,-4,7,'#ffd23f');line(15,-12,23,-20,6,'#ffd23f');line(22,-5,31,-13,6,'#ffd23f');ctx.restore();}
  else if(kind==='star'){ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?13:30;const px=Math.cos(a)*r,py=-34+Math.sin(a)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();
   circ(-5,-38,2.6);ctx.fillStyle=ink;ctx.fill();circ(6,-38,2.6);ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,-32,6,Math.PI*.15,Math.PI*.85);ctx.stroke();}
  else if(kind==='note'){ctx.save();ctx.translate(0,-40+Math.sin(t*4)*4);ctx.rotate(Math.sin(t*3)*.14);
   ell(-9,16,9,7);ctx.fillStyle=col;ctx.fill();ell(15,11,9,7);ctx.fill();line(0,14,0,-22,5,col);line(24,9,24,-27,5,col);
   ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(24,-27);ctx.lineTo(24,-14);ctx.lineTo(0,-9);ctx.closePath();ctx.fill();ctx.restore();}
  else if(kind==='fridge'){rr(-24,-86,48,86,8);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();line(-24,-56,24,-56,3,'rgba(0,0,0,.22)');
   line(15,-74,15,-62,4,'#5b6b7d');line(15,-48,15,-24,4,'#5b6b7d');txt('❄',-6,-70,17,'rgba(255,255,255,.9)');}
  else if(kind==='bookshelf'){rr(-30,-88,60,88,5);ctx.fillStyle='#6b4429';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=ink;ctx.stroke();
   const cols=['#ff5964','#ffd23f','#4cc9f0','#37e08b','#c77dff','#ff9f1c'];
   for(let rI=0;rI<3;rI++){for(let i=0;i<6;i++){ctx.fillStyle=cols[(i+rI*2)%6];ctx.fillRect(-25+i*9,-80+rI*28,7,20);}ctx.fillStyle='#4a2d1a';ctx.fillRect(-28,-59+rI*28,56,4);}}
  ctx.restore();
 },
 bg:function(chapter,t,camX){const z=(DATA.zones&&DATA.zones[chapter%DATA.zones.length])||DATA.palette;const p=pal();
  const sky=z.sky||p.sky,mid=z.mid||p.mid,ground=z.ground||p.ground,acc=z.accent||p.a;
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,sky);g.addColorStop(.58,mid);g.addColorStop(.581,ground);g.addColorStop(1,shade(ground.charAt(0)==='#'?ground:'#333333',-34));
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const par=((camX||0)*.16+t*4)%130;
  ctx.save();ctx.globalAlpha=.5;
  if(DATA.theme==='club'||DATA.theme==='quiz'){
   for(let i=-1;i<5;i++){const bx=i*118-par*.6,bh=150+((i*53+chapter*37)%110);ctx.fillStyle='rgba(10,5,28,.55)';ctx.fillRect(bx,462-bh,86,bh);
    ctx.fillStyle='rgba(255,210,63,.75)';for(let rI=0;rI<6;rI++)for(let cI=0;cI<3;cI++)if((i+rI+cI+chapter)%3)ctx.fillRect(bx+12+cI*24,478-bh+rI*24,11,13);}
   circ(322,108,34);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fill();circ(310,98,30);ctx.fillStyle=sky;ctx.fill();
   for(let i=0;i<36;i++){const sx=(i*97+chapter*31)%390,sy=(i*57)%300+30;ctx.globalAlpha=.35+((i*13)%10)/16;circ(sx,sy,i%5?1.4:2.4);ctx.fillStyle='#fff';ctx.fill();}
   ctx.globalAlpha=.5;
  }else if(DATA.theme==='blueprint'){
   ctx.strokeStyle='rgba(127,231,255,.20)';ctx.lineWidth=1.4;
   for(let x=-((camX||0)*.2%39);x<W;x+=39){line(x,0,x,470,1.2,'rgba(127,231,255,.17)');}
   for(let y=24;y<470;y+=39)line(0,y,W,y,1.2,'rgba(127,231,255,.13)');
   for(let i=-1;i<4;i++){const bx=i*150-par;ctx.strokeStyle='rgba(127,231,255,.5)';ctx.lineWidth=3;ctx.strokeRect(bx,150+(i%2)*70,104,180);
    circ(bx+52,205+(i%2)*70,26);ctx.stroke();line(bx+52,150+(i%2)*70,bx+52,330+(i%2)*70,2,'rgba(127,231,255,.4)');}
  }else{
   circ(66,104,42);ctx.fillStyle='rgba(255,236,170,.95)';ctx.fill();circ(66,104,58);ctx.fillStyle='rgba(255,220,120,.22)';ctx.fill();
   for(let i=-1;i<5;i++){const bx=i*124-par*.55;ctx.fillStyle='rgba(60,30,50,.34)';
    ctx.beginPath();ctx.moveTo(bx,462);ctx.lineTo(bx,356-((i*29)%50));ctx.lineTo(bx+46,312-((i*29)%50));ctx.lineTo(bx+92,356-((i*29)%50));ctx.lineTo(bx+92,462);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,240,200,.75)';ctx.fillRect(bx+16,382,17,22);ctx.fillRect(bx+56,382,17,22);}
   for(let i=0;i<4;i++){const cx2=((i*173+t*9)%520)-70;ell(cx2,86+i*44,42,15);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fill();ell(cx2+26,78+i*44,30,13);ctx.fill();}
  }
  ctx.restore();
  // mid layer: theme props silhouettes / set dressing
  const props=DATA.bgProps||['plant','lamp','box'];
  for(let i=0;i<4;i++){const px=((i*137-((camX||0)*.42)%548)+548)%548-70;
   ctx.save();ctx.globalAlpha=.82;this.prop(props[(i+chapter)%props.length],px,468,.92,i%2?acc:p.b,t+i);ctx.restore();}
  // floor
  ctx.fillStyle=ground;ctx.fillRect(0,462,W,H-462);
  const fg=ctx.createLinearGradient(0,462,0,H);fg.addColorStop(0,'rgba(255,255,255,.20)');fg.addColorStop(.25,'rgba(255,255,255,0)');fg.addColorStop(1,'rgba(0,0,0,.34)');
  ctx.fillStyle=fg;ctx.fillRect(0,462,W,H-462);
  ctx.strokeStyle='rgba(0,0,0,.20)';ctx.lineWidth=2;
  for(let i=0;i<9;i++){const y=486+i*38;line(0,y,W,y,2,'rgba(0,0,0,.16)');}
  const off=((camX||0)%64+64)%64;
  for(let x=-off;x<W;x+=64)line(x,462,x-26,H,2,'rgba(0,0,0,.13)');
  ell(195,486,215,26);ctx.fillStyle='rgba(255,255,255,.10)';ctx.fill();
  // spotlights
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<2;i++){const sx=i?330:60,sw=Math.sin(t*.9+i*2.4)*46;
   const lg=ctx.createLinearGradient(sx,40,sx+sw,560);lg.addColorStop(0,'rgba(255,240,190,.20)');lg.addColorStop(1,'rgba(255,240,190,0)');
   ctx.fillStyle=lg;ctx.beginPath();ctx.moveTo(sx-13,34);ctx.lineTo(sx+13,34);ctx.lineTo(sx+sw+96,566);ctx.lineTo(sx+sw-96,566);ctx.closePath();ctx.fill();}
  ctx.restore();
  // halftone corners + vignette
  ctx.save();ctx.fillStyle='rgba(10,5,24,.16)';
  for(let y=0;y<7;y++)for(let x=0;x<7-y;x++){circ(8+x*17,8+y*17,2.6);ctx.fill();circ(W-8-x*17,8+y*17,2.6);ctx.fill();}
  const vg=ctx.createRadialGradient(195,400,250,195,420,560);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,2,16,.42)');
  ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);ctx.restore();
 },
 hpBar:function(x,y,w,h,frac,col,label){rr(x,y,w,h,h/2);ctx.fillStyle='rgba(8,4,20,.72)';ctx.fill();ctx.lineWidth=2.4;ctx.strokeStyle='#fff';ctx.stroke();
  if(frac>0){rr(x+2,y+2,Math.max(h-4,(w-4)*clamp(frac,0,1)),h-4,(h-4)/2);ctx.fillStyle=col;ctx.fill();
   rr(x+3,y+3,Math.max(4,(w-6)*clamp(frac,0,1)),(h-4)/2.6,4);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fill();}
  if(label)txt(label,x+w/2,y+h/2+.5,11,'#fff');}
};
try{window.GameSprites.__cfg=DATA;}catch(e){}
})();
