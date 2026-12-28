/* POINT STUDIO 뮤즈 #084 신화의 귀환 ULTRA — 공용 에셋 추출본
 * 원본: games/084-myth-raid-ultra.html (동작·파일명 유지, 원본 무수정)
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

const CFG={"num": "084", "slug": "myth-raid", "title": "신화의 귀환 ULTRA", "icon": "🏛️", "type": "raid", "style": "mural", "sub": "신화 보스 레이드 · 사슬 그래플링 + 약점 등반", "bpm": 90, "genre": "합창 트랩", "fun": "거신의 몸에 사슬을 걸어 약점까지 기어올라 황금 타이밍에 부위파괴를 꽂는 맛", "how": "이동 WASD/조이스틱 · A 타격 · B 사슬 그래플링(빛나는 약점으로 날아감) · C 회피 구르기<br>약점에 매달리면 링이 줄어듭니다. 황금 링에 닿을 때 A를 누르면 부위파괴! 붉은 원은 거신의 강타 예고입니다.", "btns": ["🔱", "⛓️", "💨"], "btnNames": ["타격", "사슬", "회피"], "chapters": [{"name": "올림포스: 제우스", "sky": ["#1a0f2e", "#3d2b5c", "#8e6cc8", "#f2c14e"], "ground": "#2e2140"}, {"name": "올림포스: 아레스", "sky": ["#2e0f14", "#5c2b2b", "#a83a3a", "#f28a4e"], "ground": "#401f24"}, {"name": "북유럽: 토르", "sky": ["#0a1626", "#1f3a5c", "#4a7ab0", "#a8d8f0"], "ground": "#16263a"}, {"name": "북유럽: 펜리르", "sky": ["#0d1a1a", "#1f3d3a", "#3a7a6a", "#a8e8c8"], "ground": "#1a2e2a"}, {"name": "이집트: 아누비스", "sky": ["#241408", "#4a2e14", "#a87a3a", "#f2d98a"], "ground": "#38240f"}, {"name": "이집트: 라의 분노", "sky": ["#2e0d00", "#5c2408", "#c85c1c", "#ffd94e"], "ground": "#40200a"}], "accent": "#f2c14e", "accent2": "#e74c3c", "hero": "#f9e79f", "enemy": "#922b21", "foes": ["하피", "켄타우로스", "고르곤 사수", "미노타우로스", "스핑크스 새끼"], "boss": "거신 타이탄", "codex": ["제우스의 번개", "포세이돈 삼지창", "아테나 방패", "토르의 묠니르", "오딘의 궁니르", "프레이야 목걸이", "아누비스 저울", "라의 태양원반", "이시스 날개", "하데스 투구", "아르테미스 활", "발키리 창", "스핑크스 수수께끼", "미드가르드 비늘", "신들의 왕관"], "scale": [0, 3, 5, 7, 10, 12, 15], "base": 65.4, "wave": "sine"};

/* ===== GameFX (원본 추출) ===== */
window.GameFX={parts:[],texts:[],trails:[],rings:[],
 burst(x,y,col,n,spd,grav){for(let i=0;i<(n||16);i++){const a=Math.random()*6.283,s=rnd(.3,1)*(spd||4.5);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.2,life:rnd(22,55),max:55,col,r:rnd(2,5),g:grav==null?.13:grav});}
  if(this.parts.length>420)this.parts.splice(0,this.parts.length-420);},
 sparks(x,y,col,n,dir){for(let i=0;i<(n||10);i++){const a=(dir||0)+rnd(-.7,.7),s=rnd(3,8);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(10,24),max:24,col,r:rnd(1.5,3),g:.05});}},
 ring(x,y,col,max){this.rings.push({x,y,col,r:6,max:max||90,life:26});},
 trail(x,y,col,r){this.trails.push({x,y,life:15,col,r:r||10});if(this.trails.length>110)this.trails.shift();},
 text(x,y,str,col,size){this.texts.push({x:x+rnd(-6,6),y,str,col:col||"#fff",life:52,size:size||19});},
 shake(n){shakeT=Math.max(shakeT,n||8);},hitstop(n){hitstop=Math.max(hitstop,n||4);},
 flash(){flashT=Math.max(flashT,6);},slow(n){slowmo=Math.max(slowmo,n||30);},
 update(){this.parts=this.parts.filter(p=>--p.life>0);
  for(const p of this.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.965;}
  this.texts=this.texts.filter(t=>--t.life>0);for(const t of this.texts)t.y-=1.15;
  this.trails=this.trails.filter(t=>--t.life>0);
  this.rings=this.rings.filter(r=>--r.life>0);for(const r of this.rings)r.r+=(r.max-r.r)*.22;},
 draw(c){for(const t of this.trails){c.globalAlpha=t.life/30;c.fillStyle=t.col;c.beginPath();c.arc(t.x,t.y,t.r*(t.life/15),0,7);c.fill();}
  c.globalAlpha=1;
  for(const r of this.rings){c.globalAlpha=r.life/26*.9;c.strokeStyle=r.col;c.lineWidth=4;c.beginPath();c.arc(r.x,r.y,r.r,0,7);c.stroke();}
  c.globalAlpha=1;
  for(const p of this.parts){c.globalAlpha=Math.max(0,p.life/p.max);c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();}
  c.globalAlpha=1;c.textAlign="center";
  for(const t of this.texts){c.font="900 "+t.size+"px system-ui";c.lineWidth=4;c.strokeStyle="rgba(0,0,0,.85)";
   c.strokeText(t.str,t.x,t.y);c.fillStyle=t.col;c.fillText(t.str,t.x,t.y);}}};

/* ===== GameSprites (원본 추출) ===== */
window.GameSprites={
 /* 사람형: 얼굴/머리/옷/팔다리/무기, 걷기·공격·피격 포즈. o={face,walk,atk(0~1),hurt,dead,gear,kind,flash,scale} */
 humanoid(c,x,y,s,pal,o){o=o||{};const f=o.face||1,walk=o.walk||0,atk=o.atk||0;
  const bob=Math.abs(Math.sin(walk))*2.2*s, sq=o.hurt?0.94:1;
  c.save();c.translate(x,y);c.scale(f*s,s*sq);
  c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.ellipse(0,2,17,5.5,0,0,7);c.fill();
  c.translate(0,-bob);if(o.dead)c.rotate(-1.35);
  const legSwing=Math.sin(walk)*9, armSwing=Math.sin(walk)*7;
  const skin=pal.skin||"#f2c49b",cloth=pal.cloth,clothD=shade(pal.clothHex||"#888888",-42),trim=pal.trim;
  c.lineCap="round";
  // 뒷다리/뒷팔 (어둡게)
  c.strokeStyle=shade(pal.pantsHex||"#444455",-30);c.lineWidth=7.5;
  c.beginPath();c.moveTo(-2,-24);c.lineTo(-2-legSwing,-12);c.lineTo(-2-legSwing*1.15,0);c.stroke();
  c.strokeStyle=clothD;c.lineWidth=6.5;
  c.beginPath();c.moveTo(-4,-44);c.lineTo(-8-armSwing,-32);c.lineTo(-6-armSwing*1.2,-22);c.stroke();
  // 망토/도포 자락
  if(o.gear==="cape"||o.gear==="robe"){c.fillStyle=shade(pal.trimHex||"#aa3344",-26);
   c.beginPath();c.moveTo(-6,-50);c.quadraticCurveTo(-20-Math.sin(walk)*3,-26,-14,-4);
   c.quadraticCurveTo(-6,-10,-2,-4);c.lineTo(-1,-48);c.closePath();c.fill();}
  // 앞다리 + 신발
  c.strokeStyle=pal.pants;c.lineWidth=8;
  c.beginPath();c.moveTo(3,-24);c.lineTo(3+legSwing,-12);c.lineTo(3+legSwing*1.15,0);c.stroke();
  c.fillStyle="#2a2018";rr(c,legSwing*1.15-2,-4,11,5,2);c.fill();
  rr(c,-legSwing*1.15-7,-4,11,5,2);c.fill();
  // 몸통: 옷 + 음영 + 벨트 + 가슴 장식
  const grd=c.createLinearGradient(-11,0,12,0);grd.addColorStop(0,clothD);grd.addColorStop(.45,cloth);grd.addColorStop(1,clothD);
  c.fillStyle=grd;rr(c,-11,-52,22,30,7);c.fill();
  c.strokeStyle="rgba(20,12,8,.65)";c.lineWidth=2;rr(c,-11,-52,22,30,7);c.stroke();
  c.fillStyle=trim;c.fillRect(-11,-31,22,4.5);
  c.fillStyle="#ffd94e";rr(c,-3,-31,7,5,1.5);c.fill();
  c.strokeStyle=trim;c.lineWidth=2.4;c.beginPath();c.moveTo(-8,-50);c.lineTo(0,-40);c.lineTo(8,-50);c.stroke();
  if(o.kind==="shield"){c.fillStyle=shade(pal.trimHex||"#8899aa",-10);rr(c,8,-50,15,34,6);c.fill();
   c.strokeStyle="#e8eef4";c.lineWidth=2.5;rr(c,8,-50,15,34,6);c.stroke();
   c.fillStyle=trim;c.beginPath();c.arc(15.5,-33,5,0,7);c.fill();}
  // 앞팔 + 무기 (공격 시 휘두름)
  const swing=atk>0?Math.sin(atk*Math.PI)*-2.1+0.5:armSwing*.06;
  const shX=7,shY=-46,elX=shX+Math.cos(.7+swing)*11,elY=shY+Math.sin(.7+swing)*11;
  const haX=elX+Math.cos(.35+swing)*10,haY=elY+Math.sin(.35+swing)*10;
  c.strokeStyle=cloth;c.lineWidth=7;c.beginPath();c.moveTo(shX,shY);c.lineTo(elX,elY);c.stroke();
  c.strokeStyle=skin;c.lineWidth=5.5;c.beginPath();c.moveTo(elX,elY);c.lineTo(haX,haY);c.stroke();
  this.weapon(c,haX,haY,swing,o.weapon||"sword",trim);
  // 머리: 얼굴, 눈, 머리/투구
  c.fillStyle=skin;c.beginPath();c.arc(1,-62,10.5,0,7);c.fill();
  c.strokeStyle="rgba(20,12,8,.55)";c.lineWidth=1.8;c.beginPath();c.arc(1,-62,10.5,0,7);c.stroke();
  c.fillStyle="#241a12";c.beginPath();c.arc(5.5,-62,1.7,0,7);c.fill();
  c.strokeStyle="#8a4a3a";c.lineWidth=1.6;c.beginPath();
  if(o.hurt){c.moveTo(3,-55);c.lineTo(8,-56.5);}else{c.arc(5,-57,3,.2,2.4);}c.stroke();
  c.fillStyle="rgba(255,120,120,.35)";c.beginPath();c.arc(8,-58,2.6,0,7);c.fill();
  if(o.gear==="helm"){c.fillStyle="#c8d2dc";c.beginPath();c.arc(1,-64,11,Math.PI,0);c.fill();
   c.fillRect(-10,-66,22,4);c.fillStyle=trim;
   c.beginPath();c.moveTo(-2,-75);c.quadraticCurveTo(4,-86,13,-80);c.quadraticCurveTo(5,-76,3,-72);c.closePath();c.fill();}
  else if(o.gear==="topknot"){c.fillStyle=pal.hair||"#241a12";
   c.beginPath();c.arc(0,-68,10,Math.PI*1.02,Math.PI*2.05);c.fill();
   c.beginPath();c.arc(-1,-79,4.6,0,7);c.fill();
   c.strokeStyle=trim;c.lineWidth=2;c.beginPath();c.moveTo(-8,-82);c.lineTo(7,-76);c.stroke();
   c.fillStyle=pal.hair||"#241a12";c.fillRect(-10,-68,4,14);}
  else if(o.gear==="laurel"){c.fillStyle=pal.hair||"#3a2412";
   c.beginPath();c.arc(0,-67,10.4,Math.PI*.95,Math.PI*2.08);c.fill();
   c.fillStyle="#7ab648";for(let i=0;i<6;i++){const a=Math.PI*(1.08+i*.17);
    c.save();c.translate(1+Math.cos(a)*11,-63+Math.sin(a)*11);c.rotate(a+1.2);
    c.beginPath();c.ellipse(0,0,4.4,2,0,0,7);c.fill();c.restore();}}
  else if(o.gear==="horns"){c.fillStyle=pal.hair||"#1c1420";
   c.beginPath();c.arc(0,-67,10.4,Math.PI*.95,Math.PI*2.08);c.fill();
   c.strokeStyle="#e8dcc4";c.lineWidth=4;c.lineCap="round";
   c.beginPath();c.moveTo(-8,-70);c.quadraticCurveTo(-16,-78,-14,-87);c.stroke();
   c.beginPath();c.moveTo(9,-70);c.quadraticCurveTo(17,-78,15,-87);c.stroke();}
  else if(o.gear==="hood"){c.fillStyle=clothD;c.beginPath();c.arc(0,-63,12.5,Math.PI*.85,Math.PI*2.15);
   c.quadraticCurveTo(13,-50,8,-50);c.lineTo(-8,-50);c.quadraticCurveTo(-13,-52,-11,-62);c.closePath();c.fill();
   c.fillStyle=skin;c.beginPath();c.arc(2,-61,8,0,7);c.fill();
   c.fillStyle="#241a12";c.beginPath();c.arc(6,-61,1.6,0,7);c.fill();}
  else{c.fillStyle=pal.hair||"#33241a";c.beginPath();c.arc(0,-67,10.4,Math.PI*.92,Math.PI*2.1);c.fill();
   c.beginPath();c.moveTo(-10,-66);c.lineTo(-4,-60);c.lineTo(0,-67);c.lineTo(5,-60);c.lineTo(10,-66);
   c.lineTo(10,-70);c.lineTo(-10,-70);c.closePath();c.fill();}
  if(o.kind==="flyer"){c.fillStyle="rgba(230,240,255,.75)";
   const flap=Math.sin(walk*2.2)*.5;
   c.save();c.translate(-6,-46);c.rotate(-.7-flap);
   c.beginPath();c.ellipse(-13,0,15,5.5,-.4,0,7);c.fill();c.restore();}
  if(o.flash>0){c.globalAlpha=Math.min(.85,o.flash/5);c.fillStyle="#fff";
   c.beginPath();c.ellipse(0,-38,17,40,0,0,7);c.fill();c.globalAlpha=1;}
  c.restore();},
 weapon(c,x,y,ang,kind,trim){c.save();c.translate(x,y);c.rotate(ang-.5);
  if(kind==="bow"){c.strokeStyle="#7a4a24";c.lineWidth=3.4;c.beginPath();c.arc(0,0,15,-1.25,1.25);c.stroke();
   c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=1.4;c.beginPath();
   c.moveTo(Math.cos(-1.25)*15,Math.sin(-1.25)*15);c.lineTo(Math.cos(1.25)*15,Math.sin(1.25)*15);c.stroke();}
  else if(kind==="staff"){c.strokeStyle="#6a4226";c.lineWidth=4;c.beginPath();c.moveTo(-4,16);c.lineTo(8,-20);c.stroke();
   c.fillStyle=trim;c.beginPath();c.arc(9,-23,6,0,7);c.fill();
   c.fillStyle="rgba(255,255,255,.85)";c.beginPath();c.arc(7,-25,2.2,0,7);c.fill();}
  else if(kind==="spear"||kind==="trident"){c.strokeStyle="#7a5a34";c.lineWidth=3.6;
   c.beginPath();c.moveTo(-8,14);c.lineTo(14,-22);c.stroke();c.fillStyle="#dfe8f0";
   if(kind==="trident"){for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(13+i*5,-20);
     c.lineTo(17+i*5,-33);c.lineTo(20+i*5,-20);c.closePath();c.fill();}}
   else{c.beginPath();c.moveTo(11,-20);c.lineTo(19,-34);c.lineTo(20,-18);c.closePath();c.fill();}}
  else if(kind==="hammer"){c.strokeStyle="#6a4226";c.lineWidth=4.4;c.beginPath();c.moveTo(-6,12);c.lineTo(9,-14);c.stroke();
   c.fillStyle="#9aa8b8";rr(c,1,-24,19,13,3);c.fill();c.strokeStyle="#4a5566";c.lineWidth=2;rr(c,1,-24,19,13,3);c.stroke();}
  else if(kind==="fist"){c.fillStyle="#f2c49b";c.beginPath();c.arc(3,-2,5.5,0,7);c.fill();
   c.strokeStyle=trim;c.lineWidth=3;c.beginPath();c.arc(3,-2,7,-.6,2.4);c.stroke();}
  else{const grd=c.createLinearGradient(0,0,30,0);grd.addColorStop(0,"#aebccb");grd.addColorStop(.5,"#f4f9ff");grd.addColorStop(1,"#8fa2b5");
   c.fillStyle=grd;c.beginPath();c.moveTo(2,-2.6);c.lineTo(27,-1.4);c.lineTo(33,0);c.lineTo(27,1.8);c.lineTo(2,2.8);c.closePath();c.fill();
   c.fillStyle=trim;rr(c,-2,-6,4.5,12,2);c.fill();
   c.strokeStyle="#4a3421";c.lineWidth=4;c.beginPath();c.moveTo(-8,0);c.lineTo(-2,0);c.stroke();}
  c.restore();},
 mech(c,x,y,s,pal,o){o=o||{};const f=o.face||1,walk=o.walk||0,hover=o.hover;
  c.save();c.translate(x,y);c.scale(f*s,s);
  c.fillStyle="rgba(0,0,0,.4)";c.beginPath();c.ellipse(0,3,20,6,0,0,7);c.fill();
  const bob=hover?Math.sin(T*.14)*3:Math.abs(Math.sin(walk))*2;
  c.translate(0,-bob-(hover?9:0));
  const body=pal.cloth,dark=shade(pal.clothHex||"#226688",-46),trim=pal.trim;
  if(hover){c.fillStyle="rgba(120,240,255,.5)";
   c.beginPath();c.moveTo(-12,-8);c.lineTo(0,8+Math.sin(T*.6)*4);c.lineTo(12,-8);c.closePath();c.fill();
   c.fillStyle=dark;rr(c,-17,-16,34,10,5);c.fill();}
  else{const sw=Math.sin(walk)*8;c.strokeStyle=dark;c.lineWidth=8;c.lineCap="round";
   c.beginPath();c.moveTo(-6,-24);c.lineTo(-6-sw,-12);c.lineTo(-6-sw*1.1,0);c.stroke();
   c.beginPath();c.moveTo(7,-24);c.lineTo(7+sw,-12);c.lineTo(7+sw*1.1,0);c.stroke();
   c.fillStyle="#1a2430";rr(c,sw*1.1, -5,13,6,2);c.fill();rr(c,-sw*1.1-13,-5,13,6,2);c.fill();}
  const grd=c.createLinearGradient(-16,0,17,0);grd.addColorStop(0,dark);grd.addColorStop(.45,body);grd.addColorStop(1,dark);
  c.fillStyle=grd;rr(c,-16,-54,33,32,8);c.fill();
  c.strokeStyle="rgba(0,10,16,.8)";c.lineWidth=2.2;rr(c,-16,-54,33,32,8);c.stroke();
  c.fillStyle=dark;rr(c,-11,-47,22,15,4);c.fill();
  c.fillStyle=trim;c.beginPath();c.arc(0,-39,5.4+Math.sin(T*.2)*.8,0,7);c.fill();
  c.fillStyle="#fff";c.beginPath();c.arc(0,-39,2.2,0,7);c.fill();
  c.fillStyle=trim;c.fillRect(-16,-28,33,3.4);
  // 어깨 + 팔 + 캐논
  c.fillStyle=dark;c.beginPath();c.arc(-16,-50,8.5,0,7);c.fill();c.beginPath();c.arc(17,-50,8.5,0,7);c.fill();
  c.strokeStyle=dark;c.lineWidth=7.5;c.lineCap="round";
  c.beginPath();c.moveTo(-16,-46);c.lineTo(-21,-30);c.stroke();
  const aim=o.aim==null?-.25:o.aim;
  c.beginPath();c.moveTo(17,-46);c.lineTo(17+Math.cos(aim)*13,-46+Math.sin(aim)*13);c.stroke();
  c.save();c.translate(17+Math.cos(aim)*13,-46+Math.sin(aim)*13);c.rotate(aim);
  c.fillStyle="#26313f";rr(c,0,-5,25,10,3);c.fill();c.fillStyle=trim;c.fillRect(19,-5,5,10);
  c.fillStyle="#0a121c";c.beginPath();c.arc(25,0,3.4,0,7);c.fill();c.restore();
  // 머리 센서
  c.fillStyle=dark;rr(c,-8,-70,17,15,5);c.fill();
  c.strokeStyle="rgba(0,10,16,.8)";c.lineWidth=2;rr(c,-8,-70,17,15,5);c.stroke();
  c.fillStyle=o.flash>0?"#fff":trim;rr(c,-4,-65,13,4.6,2.3);c.fill();
  c.strokeStyle=trim;c.lineWidth=2;c.beginPath();c.moveTo(-5,-70);c.lineTo(-11,-82);c.stroke();
  c.fillStyle=trim;c.beginPath();c.arc(-11,-83,2.8,0,7);c.fill();
  if(o.flash>0){c.globalAlpha=Math.min(.8,o.flash/5);c.fillStyle="#fff";
   c.beginPath();c.ellipse(0,-38,22,40,0,0,7);c.fill();c.globalAlpha=1;}
  c.restore();},
 drone(c,x,y,s,pal,o){o=o||{};c.save();c.translate(x,y+Math.sin(T*.16+x)*3);c.scale(s,s);
  c.fillStyle="rgba(0,0,0,.32)";c.beginPath();c.ellipse(0,34,15,4.5,0,0,7);c.fill();
  const dark=shade(pal.clothHex||"#883344",-44);
  c.strokeStyle=dark;c.lineWidth=3.4;c.lineCap="round";
  for(const d of[-1,1]){c.beginPath();c.moveTo(d*8,-8);c.lineTo(d*22,-16);c.stroke();
   c.strokeStyle="rgba(220,240,255,.75)";c.lineWidth=3;
   const rx=d*24;c.beginPath();c.moveTo(rx-11,-18);c.lineTo(rx+11,-18);c.stroke();c.strokeStyle=dark;c.lineWidth=3.4;}
  const grd=c.createLinearGradient(-15,0,15,0);grd.addColorStop(0,dark);grd.addColorStop(.5,pal.cloth);grd.addColorStop(1,dark);
  c.fillStyle=grd;c.beginPath();c.ellipse(0,0,16,12,0,0,7);c.fill();
  c.strokeStyle="rgba(0,0,0,.65)";c.lineWidth=2;c.beginPath();c.ellipse(0,0,16,12,0,0,7);c.stroke();
  c.fillStyle=o.flash>0?"#fff":pal.trim;c.beginPath();c.arc(3,0,5.6,0,7);c.fill();
  c.fillStyle="#160a10";c.beginPath();c.arc(4.4,0,2.4,0,7);c.fill();
  c.fillStyle=dark;rr(c,-4,9,9,9,2);c.fill();
  c.restore();},
 ship(c,x,y,s,pal,o){o=o||{};c.save();c.translate(x,y);c.rotate(o.tilt||0);c.scale(s,s);
  c.fillStyle="rgba(0,0,0,.45)";c.beginPath();c.ellipse(0,30,27,8,0,0,7);c.fill();
  if(o.boost){const fl=26+Math.sin(T*.9)*9;
   const fg=c.createLinearGradient(0,24,0,24+fl+22);fg.addColorStop(0,"#fff");fg.addColorStop(.35,pal.trim);fg.addColorStop(1,"rgba(255,80,180,0)");
   c.fillStyle=fg;c.beginPath();c.moveTo(-9,24);c.lineTo(0,26+fl+20);c.lineTo(9,24);c.closePath();c.fill();}
  const dark=shade(pal.clothHex||"#226688",-48);
  // 날개
  c.fillStyle=dark;c.beginPath();c.moveTo(-9,2);c.lineTo(-34,24);c.lineTo(-30,31);c.lineTo(-8,20);c.closePath();c.fill();
  c.beginPath();c.moveTo(9,2);c.lineTo(34,24);c.lineTo(30,31);c.lineTo(8,20);c.closePath();c.fill();
  c.fillStyle=pal.trim;c.fillRect(-33,25,6,4);c.fillRect(27,25,6,4);
  // 동체
  const grd=c.createLinearGradient(-15,0,15,0);grd.addColorStop(0,dark);grd.addColorStop(.42,pal.cloth);grd.addColorStop(.58,"#ffffff");grd.addColorStop(.72,pal.cloth);grd.addColorStop(1,dark);
  c.fillStyle=grd;c.beginPath();c.moveTo(0,-40);c.quadraticCurveTo(14,-16,13,12);
  c.quadraticCurveTo(12,27,6,29);c.lineTo(-6,29);c.quadraticCurveTo(-12,27,-13,12);
  c.quadraticCurveTo(-14,-16,0,-40);c.closePath();c.fill();
  c.strokeStyle="rgba(0,0,20,.7)";c.lineWidth=2;c.stroke();
  c.fillStyle="rgba(10,20,44,.92)";c.beginPath();c.ellipse(0,-9,7.4,13,0,0,7);c.fill();
  c.fillStyle="rgba(180,240,255,.85)";c.beginPath();c.ellipse(-2.4,-14,2.6,6,-.25,0,7);c.fill();
  c.fillStyle=pal.trim;c.fillRect(-2.4,-36,4.8,20);
  c.fillStyle="#101828";rr(c,-10,21,20,8,3);c.fill();
  c.fillStyle=o.boost?"#fff":pal.trim;c.beginPath();c.arc(-5,25,3,0,7);c.arc(5,25,3,0,7);c.fill();
  if(o.flash>0){c.globalAlpha=.7;c.fillStyle="#fff";c.beginPath();c.ellipse(0,0,18,36,0,0,7);c.fill();c.globalAlpha=1;}
  c.restore();}
};
try{window.GameSprites.__cfg=CFG;}catch(e){}
})();
