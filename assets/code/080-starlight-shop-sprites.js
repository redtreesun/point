/* POINT STUDIO 뮤즈 #080 별빛 상점 ULTRA — 공용 에셋 추출본
 * 원본: games/080-starlight-shop-ultra.html (동작·파일명 유지, 원본 무수정)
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

const CFG={"num": "080", "slug": "starlight-shop", "title": "별빛 상점 ULTRA", "bpm": 124, "root": 60, "scale": [0, 2, 4, 7, 9, 12], "wave": "sine", "drum": "bossa", "theme": "space", "halftone": false, "prog": [[0, [0, 4, 7, 11]], [9, [0, 3, 7, 10]], [5, [0, 4, 7, 11]], [7, [0, 4, 7, 10]]], "bassPat": [0, null, null, 7, null, null, 12, null, null, 7, null, null, 10, null, 7, null], "leadPat": [[16, null, 19, null, null, 21, null, 19, 16, null, null, 14, null, null, null, null], [null, null, 24, null, 21, null, 19, null, null, 16, null, 19, null, null, null, null], [21, null, null, 19, 16, null, null, 14, 16, null, 19, null, null, null, null, null], [24, null, 21, null, 19, null, 16, null, 14, null, 16, null, 19, null, null, null]], "palette": {"bg1": "#0b1026", "bg2": "#2a1a5e", "ground": "#1b1440", "accent": "#ff6ec7", "accent2": "#00f5d4", "ink": "#ffffff", "hero": "#ff6ec7", "hero2": "#00f5d4", "enemy": "#fee440", "enemy2": "#9b5de5"}, "actions": ["발사", "대시", "폭탄"], "keymap": {"shift": 1, "k": 2, "b": 2}, "chapters": [{"name": "작은곰 상권", "sub": "연쇄 폭발의 기본"}, {"name": "백조 상권", "sub": "방패 손님 등장"}, {"name": "오리온 상권", "sub": "혜성 손님이 움직인다"}, {"name": "전갈 상권", "sub": "선반이 복잡해진다"}, {"name": "은하 중심가", "sub": "황금 간판과의 승부"}], "collect": [{"name": "별사탕", "icon": "🍬", "desc": "별빛 상점의 인기 상품", "col": "#ff6ec7", "col2": "#ffd6f2"}, {"name": "달쿠키", "icon": "🍪", "desc": "손님이 줄 서서 사 간다", "col": "#fee440", "col2": "#fff3b0"}, {"name": "혜성우산", "icon": "☂️", "desc": "밤하늘에서만 만들 수 있다", "col": "#00f5d4", "col2": "#c8fff5"}, {"name": "은하차", "icon": "🍵", "desc": "황금 손님이 좋아한다", "col": "#9b5de5", "col2": "#e0c8ff"}, {"name": "유성램프", "icon": "💡", "desc": "진열하면 반짝인다", "col": "#4aa8d8", "col2": "#cfeaff"}, {"name": "행성모자", "icon": "🎩", "desc": "은하 중심가에서도 귀하다", "col": "#ffd700", "col2": "#fff8d8"}, {"name": "별빛향수", "icon": "🌸", "desc": "별빛 상점의 인기 상품", "col": "#ff6ec7", "col2": "#ffd6f2"}, {"name": "우주젤리", "icon": "🍮", "desc": "손님이 줄 서서 사 간다", "col": "#fee440", "col2": "#fff3b0"}, {"name": "궤도시계", "icon": "🕰️", "desc": "밤하늘에서만 만들 수 있다", "col": "#00f5d4", "col2": "#c8fff5"}, {"name": "성운스카프", "icon": "🧣", "desc": "황금 손님이 좋아한다", "col": "#9b5de5", "col2": "#e0c8ff"}, {"name": "블랙홀가방", "icon": "👜", "desc": "진열하면 반짝인다", "col": "#4aa8d8", "col2": "#cfeaff"}, {"name": "태양안경", "icon": "🕶️", "desc": "은하 중심가에서도 귀하다", "col": "#ffd700", "col2": "#fff8d8"}, {"name": "달토끼인형", "icon": "🐰", "desc": "별빛 상점의 인기 상품", "col": "#ff6ec7", "col2": "#ffd6f2"}, {"name": "별지도", "icon": "🗺️", "desc": "손님이 줄 서서 사 간다", "col": "#fee440", "col2": "#fff3b0"}, {"name": "유리행성", "icon": "🪐", "desc": "밤하늘에서만 만들 수 있다", "col": "#00f5d4", "col2": "#c8fff5"}, {"name": "중력신발", "icon": "👟", "desc": "황금 손님이 좋아한다", "col": "#9b5de5", "col2": "#e0c8ff"}, {"name": "빛나는열쇠", "icon": "🔑", "desc": "진열하면 반짝인다", "col": "#4aa8d8", "col2": "#cfeaff"}, {"name": "우주망원경", "icon": "🔭", "desc": "은하 중심가에서도 귀하다", "col": "#ffd700", "col2": "#fff8d8"}, {"name": "별조각", "icon": "✨", "desc": "별빛 상점의 인기 상품", "col": "#ff6ec7", "col2": "#ffd6f2"}, {"name": "은하수병", "icon": "🍼", "desc": "손님이 줄 서서 사 간다", "col": "#fee440", "col2": "#fff3b0"}, {"name": "혜성꼬리", "icon": "☄️", "desc": "밤하늘에서만 만들 수 있다", "col": "#00f5d4", "col2": "#c8fff5"}, {"name": "오로라천", "icon": "🌌", "desc": "황금 손님이 좋아한다", "col": "#9b5de5", "col2": "#e0c8ff"}, {"name": "신성코어", "icon": "💎", "desc": "진열하면 반짝인다", "col": "#4aa8d8", "col2": "#cfeaff"}, {"name": "황금별상점", "icon": "🏪", "desc": "은하 중심가에서도 귀하다", "col": "#ffd700", "col2": "#fff8d8"}]};

/* ===== GameFX (원본 추출) ===== */
window.GameFX={
 parts:[],floats:[],rings:[],ghosts:[],
 burst(x,y,col,n,spd,life,size,grav){for(let i=0;i<(n||12);i++){const a=rand(0,Math.PI*2),s=rand(.3,1)*(spd||160);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,t:0,life:rand(.5,1)*(life||.55),
   col,size:rand(.5,1.2)*(size||4),grav:grav===undefined?260:grav,shape:Math.random()<.3?'star':'dot'});}},
 sparks(x,y,ang,col,n){for(let i=0;i<(n||10);i++){const a=ang+rand(-.7,.7),s=rand(120,340);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:0,life:rand(.15,.35),col,size:rand(2,4),grav:0,shape:'line'});}},
 ring(x,y,col,maxR,life){this.rings.push({x,y,col,t:0,life:life||.45,maxR:maxR||70});},
 floater(x,y,text,col,size){this.floats.push({x:x+rand(-6,6),y,text,col:col||'#fff',size:size||15,t:0,life:.95});},
 ghost(x,y,draw){this.ghosts.push({x,y,draw,t:0,life:.28});},
 shake(n){G.shake=Math.max(G.shake,n);},
 hitstop(sec){G.hitstop=Math.max(G.hitstop,sec);},
 slowmo(sec,scale){G.slowmo=Math.max(G.slowmo,sec);G.slowScale=scale||0.25;},
 flash(col,a){G.flash=Math.max(G.flash,a||.5);G.flashCol=col||'#fff';},
 update(dt){for(const p of this.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.grav*dt;p.vx*=.985;}
  this.parts=this.parts.filter(p=>p.t<p.life);
  for(const f of this.floats){f.t+=dt;f.y-=46*dt;}
  this.floats=this.floats.filter(f=>f.t<f.life);
  for(const r of this.rings)r.t+=dt;this.rings=this.rings.filter(r=>r.t<r.life);
  for(const g of this.ghosts)g.t+=dt;this.ghosts=this.ghosts.filter(g=>g.t<g.life);},
 draw(c){for(const g of this.ghosts){c.save();c.globalAlpha=.32*(1-g.t/g.life);g.draw(c,g.x,g.y);c.restore();}
  for(const r of this.rings){const t=r.t/r.life;c.save();c.globalAlpha=.8*(1-t);
   c.strokeStyle=r.col;c.lineWidth=3.5*(1-t)+1;c.beginPath();
   c.arc(r.x,r.y,r.maxR*easeOut(t),0,Math.PI*2);c.stroke();c.restore();}
  for(const p of this.parts){const t=p.t/p.life;c.save();c.globalAlpha=1-t;c.fillStyle=p.col;c.strokeStyle=p.col;
   if(p.shape==='line'){c.lineWidth=2;c.beginPath();c.moveTo(p.x,p.y);
    c.lineTo(p.x-p.vx*.03,p.y-p.vy*.03);c.stroke();}
   else if(p.shape==='star'){starPath(c,p.x,p.y,p.size*1.7,p.size*.75,p.t*6);c.fill();}
   else{c.beginPath();c.arc(p.x,p.y,p.size*(1-t*.6),0,Math.PI*2);c.fill();}
   c.restore();}
  c.textAlign='center';for(const f of this.floats){const t=f.t/f.life;
   c.save();c.globalAlpha=t<.7?1:1-(t-.7)/.3;
   c.font='900 '+f.size+'px system-ui,sans-serif';
   c.lineWidth=3.5;c.strokeStyle='rgba(0,0,0,.65)';c.strokeText(f.text,f.x,f.y);
   c.fillStyle=f.col;c.fillText(f.text,f.x,f.y);c.restore();}}
};

/* ===== GameSprites (원본 추출) ===== */
window.GameSprites={
 pal:Object.assign({},CFG.palette),
 shadow(c,x,y,r,a){c.save();c.fillStyle=`rgba(0,0,0,${a===undefined?.28:a})`;
  c.beginPath();c.ellipse(x,y,r,r*.34,0,0,Math.PI*2);c.fill();c.restore();},
 /* 사람형 캐릭터: 머리/머리카락/얼굴/몸통 옷/팔/다리, 걷기·공격·피격 포즈
    o:{r,skin,hair,cloth,cloth2,face(1|-1),walk(위상),moving,atk(0~1),hurt,hat:'cap'|'hood'|'crown'|'horn'|null,weapon:'sword'|'wand'|'gun'|'spear'|null,alpha} */
 hero(c,x,y,o){o=o||{};const r=o.r||20,f=o.face||1;
  const bob=o.moving?Math.abs(Math.sin(o.walk||0))*r*.1:Math.sin(G.time*2.4+x)*r*.03;
  const sq=o.squash||0;c.save();c.translate(x,y-bob);c.scale(f*(1+sq*.12),1-sq*.12);
  if(o.alpha!==undefined)c.globalAlpha=o.alpha;
  const ink='rgba(10,10,24,.85)';c.lineWidth=Math.max(2,r*.09);c.strokeStyle=ink;c.lineJoin='round';
  const hurt=o.hurt>0,skin=hurt?'#ff8a8a':(o.skin||'#ffd9b3'),
   cloth=hurt?'#ff5252':(o.cloth||this.pal.hero),cloth2=o.cloth2||this.pal.hero2,
   hair=o.hair||'#3a2a4a';
  const legSwing=o.moving?Math.sin(o.walk||0)*r*.5:0;
  // 다리 + 신발
  c.fillStyle=mix(cloth,'#000000',.35);
  for(const s of[-1,1]){const lx=s*r*.28+(s>0?legSwing:-legSwing)*.7;
   c.beginPath();c.roundRect(lx-r*.17,r*.62,r*.34,r*.62,r*.14);c.fill();c.stroke();
   c.fillStyle=cloth2;c.beginPath();c.ellipse(lx+r*.08,r*1.26,r*.24,r*.12,0,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle=mix(cloth,'#000000',.35);}
  // 뒷팔
  const armSwing=o.moving?Math.sin(o.walk||0)*r*.4:Math.sin(G.time*2.4)*r*.06;
  c.strokeStyle=mix(cloth,'#000000',.25);c.lineWidth=r*.3;c.lineCap='round';
  c.beginPath();c.moveTo(-r*.42,-r*.05);c.lineTo(-r*.62-armSwing*.5,r*.5);c.stroke();
  c.fillStyle=skin;c.beginPath();c.arc(-r*.62-armSwing*.5,r*.55,r*.16,0,Math.PI*2);c.fill();
  // 몸통 (옷: 그라데이션 + 벨트 + 문양)
  const grd=c.createLinearGradient(0,-r*.55,0,r*.75);
  grd.addColorStop(0,mix(cloth,'#ffffff',.28));grd.addColorStop(.55,cloth);grd.addColorStop(1,mix(cloth,'#000000',.3));
  c.fillStyle=grd;c.strokeStyle=ink;c.lineWidth=Math.max(2,r*.09);
  c.beginPath();c.moveTo(-r*.55,r*.72);c.quadraticCurveTo(-r*.62,-r*.3,-r*.34,-r*.52);
  c.lineTo(r*.34,-r*.52);c.quadraticCurveTo(r*.62,-r*.3,r*.55,r*.72);
  c.quadraticCurveTo(0,r*.86,-r*.55,r*.72);c.closePath();c.fill();c.stroke();
  c.fillStyle=cloth2;c.fillRect(-r*.52,r*.42,r*1.04,r*.2);
  c.strokeRect(-r*.52,r*.42,r*1.04,r*.2);
  starPath(c,0,-r*.05,r*.26,r*.12,-.4);c.fillStyle=cloth2;c.fill();c.stroke();
  // 앞팔 + 무기 (공격 시 휘두르기)
  const atk=o.atk||0,shX=r*.44,shY=-r*.28;
  let handX,handY;
  if(atk>0){const a=lerp(-2.1,.75,easeOut(atk));handX=shX+Math.cos(a)*r*.95;handY=shY+Math.sin(a)*r*.95;}
  else{handX=r*.66+armSwing*.5;handY=r*.48;}
  c.strokeStyle=cloth;c.lineWidth=r*.3;c.lineCap='round';
  c.beginPath();c.moveTo(shX,shY);c.lineTo(handX,handY);c.stroke();
  c.fillStyle=skin;c.beginPath();c.arc(handX,handY,r*.17,0,Math.PI*2);c.fill();
  c.strokeStyle=ink;c.lineWidth=1.6;c.stroke();
  if(o.weapon){c.save();c.translate(handX,handY);
   const wa=atk>0?lerp(-2.1,.75,easeOut(atk))+.5:-.5;c.rotate(wa);
   if(o.weapon==='sword'||o.weapon==='spear'){const L=o.weapon==='spear'?r*2.1:r*1.5;
    c.fillStyle='#5a3a22';c.fillRect(-r*.1,-r*.09,r*.34,r*.18);
    const bg=c.createLinearGradient(0,-r*.14,0,r*.14);
    bg.addColorStop(0,'#ffffff');bg.addColorStop(.5,'#c8d4ea');bg.addColorStop(1,'#7d8aa5');
    c.fillStyle=bg;c.strokeStyle=ink;c.lineWidth=1.8;c.beginPath();
    c.moveTo(r*.2,-r*.13);c.lineTo(r*.2+L,-r*.05);c.lineTo(r*.2+L+r*.22,0);
    c.lineTo(r*.2+L,r*.05);c.lineTo(r*.2,r*.13);c.closePath();c.fill();c.stroke();
    c.fillStyle=cloth2;c.fillRect(r*.14,-r*.26,r*.13,r*.52);c.strokeRect(r*.14,-r*.26,r*.13,r*.52);}
   else if(o.weapon==='wand'){c.strokeStyle='#5a3a22';c.lineWidth=r*.13;c.lineCap='round';
    c.beginPath();c.moveTo(-r*.2,0);c.lineTo(r*.95,0);c.stroke();
    starPath(c,r*1.1,0,r*.34,r*.16,G.time*2);c.fillStyle=cloth2;c.fill();
    c.strokeStyle=ink;c.lineWidth=1.6;c.stroke();}
   else if(o.weapon==='gun'){c.fillStyle='#2c2c3a';c.strokeStyle=ink;c.lineWidth=1.8;
    c.beginPath();c.roundRect(-r*.1,-r*.16,r*1.05,r*.3,r*.08);c.fill();c.stroke();
    c.fillStyle=cloth2;c.fillRect(r*.78,-r*.1,r*.24,r*.18);c.strokeRect(r*.78,-r*.1,r*.24,r*.18);}
   c.restore();}
  // 머리: 얼굴 + 머리카락 + 눈/볼/입
  const hy=-r*1.02;c.fillStyle=skin;c.strokeStyle=ink;c.lineWidth=Math.max(2,r*.09);
  c.beginPath();c.arc(0,hy,r*.62,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle=hair;c.beginPath();
  c.arc(0,hy-r*.1,r*.64,Math.PI*1.02,Math.PI*2.02);
  c.quadraticCurveTo(r*.4,hy-r*.52,r*.12,hy-r*.34);
  c.quadraticCurveTo(-r*.15,hy-r*.6,-r*.42,hy-r*.3);
  c.quadraticCurveTo(-r*.62,hy-r*.44,-r*.64,hy-r*.1);c.closePath();c.fill();c.stroke();
  c.fillStyle=ink;
  const blink=(G.time*0.7+x*.01)%3.4<.12;
  for(const ex of[-r*.24,r*.26]){if(blink){c.fillRect(ex-r*.09,hy+r*.02,r*.18,2.4);}
   else{c.beginPath();c.ellipse(ex,hy+r*.02,r*.085,r*.13,0,0,Math.PI*2);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(ex+r*.03,hy-r*.03,r*.035,0,Math.PI*2);c.fill();c.fillStyle=ink;}}
  c.fillStyle='rgba(255,120,150,.55)';
  c.beginPath();c.ellipse(-r*.4,hy+r*.26,r*.13,r*.08,0,0,Math.PI*2);c.fill();
  c.beginPath();c.ellipse(r*.42,hy+r*.26,r*.13,r*.08,0,0,Math.PI*2);c.fill();
  c.strokeStyle=ink;c.lineWidth=2;c.beginPath();
  if(hurt)c.arc(r*.02,hy+r*.42,r*.1,Math.PI,Math.PI*2);
  else c.arc(r*.02,hy+r*.3,r*.13,.15*Math.PI,.85*Math.PI);c.stroke();
  if(o.hat==='cap'){c.fillStyle=cloth2;c.strokeStyle=ink;c.lineWidth=2;
   c.beginPath();c.arc(0,hy-r*.34,r*.58,Math.PI,Math.PI*2);c.closePath();c.fill();c.stroke();
   c.beginPath();c.ellipse(r*.52,hy-r*.36,r*.42,r*.13,0,0,Math.PI*2);c.fill();c.stroke();}
  else if(o.hat==='hood'){c.strokeStyle=cloth;c.lineWidth=r*.3;
   c.beginPath();c.arc(0,hy-r*.05,r*.72,Math.PI*.85,Math.PI*2.15);c.stroke();}
  else if(o.hat==='crown'){c.fillStyle='#ffd700';c.strokeStyle=ink;c.lineWidth=2;
   c.beginPath();c.moveTo(-r*.45,hy-r*.62);c.lineTo(-r*.45,hy-r*1.0);c.lineTo(-r*.2,hy-r*.72);
   c.lineTo(0,hy-r*1.08);c.lineTo(r*.2,hy-r*.72);c.lineTo(r*.45,hy-r*1.0);c.lineTo(r*.45,hy-r*.62);
   c.closePath();c.fill();c.stroke();}
  else if(o.hat==='horn'){c.fillStyle='#f5e9d0';c.strokeStyle=ink;c.lineWidth=2;
   for(const s of[-1,1]){c.beginPath();c.moveTo(s*r*.4,hy-r*.5);
    c.quadraticCurveTo(s*r*.85,hy-r*.95,s*r*.62,hy-r*1.15);
    c.quadraticCurveTo(s*r*.5,hy-r*.8,s*r*.22,hy-r*.62);c.closePath();c.fill();c.stroke();}}
  c.restore();},
 /* 크리처: kind별 귀/뿔/날개/꼬리/눈 개수 변주. o:{r,col,col2,face,walk,moving,hurt,kind,alpha,glow} */
 creature(c,x,y,o){o=o||{};const r=o.r||18,f=o.face||1,kind=(o.kind||0)%6;
  const bob=Math.sin((o.walk||0)+G.time*3+x*.05)*r*.09;
  c.save();c.translate(x,y-bob);c.scale(f,1);
  if(o.alpha!==undefined)c.globalAlpha=o.alpha;
  const ink='rgba(10,10,24,.85)',col=o.hurt>0?'#ff8a8a':(o.col||this.pal.enemy),
   col2=o.col2||this.pal.enemy2;
  if(o.glow){const g=c.createRadialGradient(0,0,r*.3,0,0,r*2.1);
   g.addColorStop(0,rgba(o.glow,.4));g.addColorStop(1,rgba(o.glow,0));
   c.fillStyle=g;c.beginPath();c.arc(0,0,r*2.1,0,Math.PI*2);c.fill();}
  // 꼬리
  c.strokeStyle=mix(col,'#000000',.2);c.lineWidth=r*.24;c.lineCap='round';
  const wag=Math.sin(G.time*6+x)*r*.25;
  c.beginPath();c.moveTo(-r*.8,r*.25);
  c.quadraticCurveTo(-r*1.35,r*.1+wag,-r*1.5,-r*.35+wag);c.stroke();
  c.fillStyle=col2;c.beginPath();c.arc(-r*1.5,-r*.4+wag,r*.2,0,Math.PI*2);c.fill();
  // 날개 (kind 2,5)
  if(kind===2||kind===5){const flap=Math.sin(G.time*14+x)*.5;
   c.fillStyle=rgba(col2==='#ffffff'?'#a8dadc':col2,.85);c.strokeStyle=ink;c.lineWidth=1.8;
   for(const s of[-1,1]){c.save();c.scale(s,1);c.rotate(-.5-flap*.6);
    c.beginPath();c.moveTo(r*.3,-r*.3);
    c.quadraticCurveTo(r*1.5,-r*1.1,r*1.7,-r*.25);
    c.quadraticCurveTo(r*1.05,-r*.45,r*.85,-r*.05);
    c.quadraticCurveTo(r*.55,-r*.3,r*.3,-r*.05);c.closePath();c.fill();c.stroke();c.restore();}}
  // 발
  c.fillStyle=mix(col,'#000000',.3);c.strokeStyle=ink;c.lineWidth=1.8;
  const step=o.moving?Math.sin(o.walk||0)*r*.3:0;
  for(const s of[-1,1]){c.beginPath();
   c.ellipse(s*r*.4+(s>0?step:-step),r*.92,r*.3,r*.16,0,0,Math.PI*2);c.fill();c.stroke();}
  // 몸통: 배 그라데이션 + 무늬
  const grd=c.createLinearGradient(0,-r,0,r);
  grd.addColorStop(0,mix(col,'#ffffff',.35));grd.addColorStop(.6,col);grd.addColorStop(1,mix(col,'#000000',.28));
  c.fillStyle=grd;c.strokeStyle=ink;c.lineWidth=Math.max(2,r*.1);
  c.beginPath();c.ellipse(0,0,r,r*.92,0,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle=rgba('#ffffff',.5);c.beginPath();
  c.ellipse(r*.12,r*.42,r*.52,r*.42,0,0,Math.PI*2);c.fill();
  c.fillStyle=rgba(col2,.75);
  if(kind===1){for(let i=0;i<3;i++){c.beginPath();
   c.arc(-r*.45+i*r*.4,-r*.55+((i%2)*r*.18),r*.15,0,Math.PI*2);c.fill();}}
  else if(kind===3){starPath(c,-r*.1,-r*.45,r*.3,r*.14,.4);c.fill();}
  else if(kind===4){c.save();c.beginPath();c.ellipse(0,0,r,r*.92,0,0,Math.PI*2);c.clip();
   for(let i=-1;i<2;i++){c.fillRect(i*r*.55-r*.12,-r,r*.24,r*1.1);}c.restore();}
  // 귀/뿔/싹
  c.strokeStyle=ink;c.lineWidth=2;
  if(kind===0){c.fillStyle=col;for(const s of[-1,1]){c.beginPath();
    c.moveTo(s*r*.35,-r*.78);c.lineTo(s*r*.62,-r*1.5);c.lineTo(s*r*.85,-r*.62);
    c.closePath();c.fill();c.stroke();
    c.fillStyle=col2;c.beginPath();c.moveTo(s*r*.48,-r*.85);c.lineTo(s*r*.6,-r*1.28);
    c.lineTo(s*r*.72,-r*.78);c.closePath();c.fill();c.fillStyle=col;}}
  else if(kind===1){c.strokeStyle='#3f7a3a';c.lineWidth=r*.14;c.lineCap='round';
   c.beginPath();c.moveTo(0,-r*.9);c.quadraticCurveTo(r*.05,-r*1.25,r*.2,-r*1.4);c.stroke();
   c.fillStyle='#69c24a';c.strokeStyle=ink;c.lineWidth=1.6;
   c.beginPath();c.ellipse(r*.42,-r*1.42,r*.34,r*.17,-.5,0,Math.PI*2);c.fill();c.stroke();
   c.beginPath();c.ellipse(-r*.05,-r*1.5,r*.3,r*.15,.6,0,Math.PI*2);c.fill();c.stroke();}
  else if(kind===3||kind===4){c.fillStyle='#f5e9d0';
   for(const s of[-1,1]){c.beginPath();c.moveTo(s*r*.42,-r*.72);
    c.quadraticCurveTo(s*r*.95,-r*1.2,s*r*.7,-r*1.55);
    c.quadraticCurveTo(s*r*.48,-r*1.05,s*r*.18,-r*.88);c.closePath();c.fill();c.stroke();}}
  else if(kind===5){c.fillStyle=col2;starPath(c,0,-r*1.25,r*.36,r*.17,G.time*1.5);c.fill();c.stroke();}
  // 팔
  c.strokeStyle=mix(col,'#000000',.15);c.lineWidth=r*.26;c.lineCap='round';
  const as=o.moving?Math.sin(o.walk||0)*r*.35:Math.sin(G.time*3+x)*r*.1;
  c.beginPath();c.moveTo(r*.82,r*.05);c.lineTo(r*1.12,r*.45-as*.6);c.stroke();
  c.beginPath();c.moveTo(-r*.82,r*.05);c.lineTo(-r*1.05,r*.45+as*.6);c.stroke();
  // 얼굴: 눈(흰자+동공+하이라이트), 볼, 입/이빨
  const ey=-r*.18;
  for(const ex of[-r*.34,r*.36]){c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=1.8;
   c.beginPath();c.ellipse(ex,ey,r*.21,r*.26,0,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle=o.angry?'#e01e26':ink;
   c.beginPath();c.arc(ex+r*.06,ey+r*.03,r*.1,0,Math.PI*2);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(ex+r*.1,ey-r*.03,r*.04,0,Math.PI*2);c.fill();}
  if(o.angry){c.strokeStyle=ink;c.lineWidth=r*.11;c.lineCap='round';
   c.beginPath();c.moveTo(-r*.55,ey-r*.42);c.lineTo(-r*.16,ey-r*.28);c.stroke();
   c.beginPath();c.moveTo(r*.58,ey-r*.42);c.lineTo(r*.2,ey-r*.28);c.stroke();}
  c.fillStyle='rgba(255,120,150,.5)';
  c.beginPath();c.ellipse(-r*.62,r*.18,r*.16,r*.1,0,0,Math.PI*2);c.fill();
  c.beginPath();c.ellipse(r*.66,r*.18,r*.16,r*.1,0,0,Math.PI*2);c.fill();
  c.strokeStyle=ink;c.lineWidth=2;c.beginPath();
  if(o.angry){c.arc(r*.02,r*.42,r*.2,Math.PI*1.1,Math.PI*1.9);}
  else c.arc(r*.02,r*.22,r*.18,.15*Math.PI,.85*Math.PI);c.stroke();
  if(kind===4){c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=1.4;
   for(const tx of[-r*.14,r*.16]){c.beginPath();c.moveTo(tx,r*.34);
    c.lineTo(tx+r*.09,r*.56);c.lineTo(tx+r*.18,r*.34);c.closePath();c.fill();c.stroke();}}
  c.restore();},
 /* 보스: 크리처 베이스 + 왕관/갑옷/오라 + 페이즈 균열 */
 boss(c,x,y,o){o=o||{};const r=o.r||52;
  c.save();const pulse=1+Math.sin(G.time*3)*.03;
  const g=c.createRadialGradient(x,y,r*.4,x,y,r*2.3);
  g.addColorStop(0,rgba(o.aura||this.pal.accent,.34));g.addColorStop(1,rgba(o.aura||this.pal.accent,0));
  c.fillStyle=g;c.beginPath();c.arc(x,y,r*2.3*pulse,0,Math.PI*2);c.fill();
  c.strokeStyle=rgba(o.aura||this.pal.accent,.55);c.lineWidth=2.5;
  c.setLineDash([10,14]);c.lineDashOffset=-G.time*40;
  c.beginPath();c.arc(x,y,r*1.55*pulse,0,Math.PI*2);c.stroke();c.setLineDash([]);
  c.restore();
  this.creature(c,x,y,Object.assign({},o,{r,angry:true}));
  c.save();c.translate(x,y);const f=o.face||1;c.scale(f,1);
  const ink='rgba(10,10,24,.9)';
  // 갑옷 흉갑
  const grd=c.createLinearGradient(0,r*.1,0,r*1.0);
  grd.addColorStop(0,'#e8edf7');grd.addColorStop(.5,'#9aa7c4');grd.addColorStop(1,'#5d6a8a');
  c.fillStyle=grd;c.strokeStyle=ink;c.lineWidth=2.5;
  c.beginPath();c.moveTo(-r*.62,r*.28);c.quadraticCurveTo(0,r*.05,r*.62,r*.28);
  c.quadraticCurveTo(r*.55,r*.85,0,r*1.02);c.quadraticCurveTo(-r*.55,r*.85,-r*.62,r*.28);
  c.closePath();c.fill();c.stroke();
  starPath(c,0,r*.55,r*.3,r*.14,0);c.fillStyle=o.aura||this.pal.accent;c.fill();c.stroke();
  // 왕관
  c.fillStyle='#ffd700';c.beginPath();
  c.moveTo(-r*.55,-r*1.05);c.lineTo(-r*.55,-r*1.55);c.lineTo(-r*.26,-r*1.22);
  c.lineTo(0,-r*1.68);c.lineTo(r*.26,-r*1.22);c.lineTo(r*.55,-r*1.55);c.lineTo(r*.55,-r*1.05);
  c.closePath();c.fill();c.stroke();
  c.fillStyle='#e01e26';c.beginPath();c.arc(0,-r*1.28,r*.11,0,Math.PI*2);c.fill();c.stroke();
  if(o.phase>=2){c.strokeStyle='rgba(255,60,60,.9)';c.lineWidth=2.4;
   c.beginPath();let px=-r*.5,py=-r*.6;c.moveTo(px,py);
   for(let i=0;i<5;i++){px+=r*.22;py+=r*.3*(i%2?-.5:1);c.lineTo(px,py);}c.stroke();
   c.beginPath();px=r*.55;py=-r*.3;c.moveTo(px,py);
   for(let i=0;i<4;i++){px-=r*.2;py+=r*.34*(i%2?-.4:1);c.lineTo(px,py);}c.stroke();}
  c.restore();},
 /* 배경: 다층 패럴랙스 + 테마 소품 + 지면 질감 + 비네트. theme: forest|stage|horror|castle|space */
 background(c,theme,chapter,camX,camY){const P=this.pal;
  const hueShift=chapter*14;
  const sky=c.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,mix(P.bg1,chapter%2?'#000000':'#ffffff',.08));
  sky.addColorStop(.62,P.bg2);sky.addColorStop(1,P.ground);
  c.fillStyle=sky;c.fillRect(0,0,W,H);
  const rnd=seeded(1000+chapter*77);
  // 먼 층: 별/달/산/건물 실루엣
  c.save();
  if(theme==='space'||theme==='castle'||theme==='horror'){
   for(let i=0;i<70;i++){const sx=rnd()*W,sy=rnd()*H*.62,tw=.4+.6*Math.abs(Math.sin(G.time*1.5+i));
    c.fillStyle=`rgba(255,255,255,${.35*tw+.2})`;
    c.beginPath();c.arc(sx,sy,rnd()*1.7+.6,0,Math.PI*2);c.fill();}
   const mx=W*.8,my=H*.14;c.fillStyle=theme==='horror'?'#e8e4d8':'#fff6d8';
   c.beginPath();c.arc(mx,my,30,0,Math.PI*2);c.fill();
   c.fillStyle=rgba(P.bg1,.85);c.beginPath();c.arc(mx-13,my-7,26,0,Math.PI*2);c.fill();
  }
  if(theme==='forest'){c.fillStyle=rgba('#ffffff',.5);
   for(let i=0;i<6;i++){const cx=((rnd()*W*1.4 - camX*.08)%(W+160)+W+160)%(W+160)-80,cy=34+rnd()*90;
    for(let j=0;j<4;j++){c.beginPath();c.ellipse(cx+j*26-38,cy+((j%2)*7),30,15,0,0,Math.PI*2);c.fill();}}}
  // 중간 실루엣 층 (패럴랙스)
  const baseY=H*.66;
  c.fillStyle=mix(P.bg2,'#000000',.32);
  c.beginPath();c.moveTo(0,baseY);
  for(let x=0;x<=W;x+=24){const wx=x+camX*.25;
   c.lineTo(x,baseY-46-Math.abs(Math.sin(wx*.011+chapter))*86-Math.sin(wx*.004)*30);}
  c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
  // 테마 소품 층
  const off=camX*.55;
  for(let i=0;i<9;i++){const px=((i*137+chapter*53-off)%(W+180)+W+180)%(W+180)-90;
   const py=baseY+16+((i*61)%40),s=.8+((i*37)%50)/60;
   this.prop(c,theme,px,py,s,i+chapter*3);}
  // 지면
  const gg=c.createLinearGradient(0,baseY+34,0,H);
  gg.addColorStop(0,mix(P.ground,'#ffffff',.14));gg.addColorStop(1,mix(P.ground,'#000000',.34));
  c.fillStyle=gg;c.fillRect(0,baseY+34,W,H-baseY-34);
  c.fillStyle=rgba('#ffffff',.16);c.fillRect(0,baseY+34,W,3);
  const r2=seeded(500+chapter);
  for(let i=0;i<90;i++){const gx=r2()*W,gy=baseY+44+r2()*(H-baseY-52);
   c.fillStyle=i%5?rgba('#000000',.13):rgba(P.accent2,.35);
   c.beginPath();c.ellipse(gx,gy,2+r2()*5,1.4+r2()*2.4,0,0,Math.PI*2);c.fill();}
  c.restore();
  // 조명/비네트
  const vg=c.createRadialGradient(W/2,H*.44,Math.min(W,H)*.42,W/2,H*.5,Math.max(W,H)*.78);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');
  c.fillStyle=vg;c.fillRect(0,0,W,H);
  if(CFG.halftone){c.fillStyle='rgba(0,0,0,.14)';
   for(let y=6;y<H;y+=13)for(let x=6+((y/13|0)%2)*6;x<W;x+=13){
    c.beginPath();c.arc(x,y,1.5,0,Math.PI*2);c.fill();}}
 },
 prop(c,theme,x,y,s,kind){const P=this.pal;c.save();c.translate(x,y);c.scale(s,s);
  const dark=mix(P.bg2,'#000000',.48),ink='rgba(8,8,20,.8)';
  c.lineWidth=2;c.strokeStyle=ink;
  if(theme==='forest'){ // 나무/버섯/꽃
   if(kind%3===0){c.fillStyle='#5a4030';c.fillRect(-6,-52,12,54);c.strokeRect(-6,-52,12,54);
    c.fillStyle=mix(P.ground,'#000000',.18);
    for(const[ox,oy,r]of[[0,-78,36],[-26,-58,26],[26,-58,26]]){
     c.beginPath();c.arc(ox,oy,r,0,Math.PI*2);c.fill();c.stroke();}
    c.fillStyle=rgba(P.accent,.85);
    for(let i=0;i<5;i++){c.beginPath();c.arc(-24+i*12,-84+((i*17)%26),4,0,Math.PI*2);c.fill();}}
   else if(kind%3===1){c.fillStyle='#f2e4c8';c.fillRect(-7,-26,14,28);c.strokeRect(-7,-26,14,28);
    c.fillStyle=P.accent;c.beginPath();c.arc(0,-26,27,Math.PI,Math.PI*2);c.closePath();c.fill();c.stroke();
    c.fillStyle='#fff';for(const[ox,oy]of[[-13,-38],[4,-46],[15,-34]]){
     c.beginPath();c.arc(ox,oy,4.4,0,Math.PI*2);c.fill();}}
   else{c.strokeStyle='#3f7a3a';c.lineWidth=3.4;c.lineCap='round';
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(3,-20,0,-36);c.stroke();
    for(let i=0;i<6;i++){const a=i*Math.PI/3;c.fillStyle=i%2?P.accent:P.accent2;
     c.beginPath();c.ellipse(Math.cos(a)*11,-42+Math.sin(a)*11,8,5.4,a,0,Math.PI*2);c.fill();c.stroke();}
    c.fillStyle='#fff3b0';c.beginPath();c.arc(0,-42,7,0,Math.PI*2);c.fill();c.stroke();}}
  else if(theme==='stage'){ // 스피커/조명/간판
   if(kind%3===0){c.fillStyle='#1c1c28';c.fillRect(-24,-78,48,80);c.strokeRect(-24,-78,48,80);
    for(const[oy,r]of[[-56,15],[-22,19]]){c.fillStyle='#33334a';
     c.beginPath();c.arc(0,oy,r,0,Math.PI*2);c.fill();c.stroke();
     c.fillStyle=P.accent;c.beginPath();c.arc(0,oy,r*.42,0,Math.PI*2);c.fill();}}
   else if(kind%3===1){c.strokeStyle=dark;c.lineWidth=5;c.lineCap='round';
    c.beginPath();c.moveTo(0,0);c.lineTo(0,-92);c.stroke();
    const sway=Math.sin(G.time*1.6+x)*.24;
    c.save();c.translate(0,-92);c.rotate(sway);
    const lg=c.createLinearGradient(0,0,0,120);
    lg.addColorStop(0,rgba(P.accent2,.5));lg.addColorStop(1,rgba(P.accent2,0));
    c.fillStyle=lg;c.beginPath();c.moveTo(-9,0);c.lineTo(9,0);c.lineTo(40,124);c.lineTo(-40,124);
    c.closePath();c.fill();
    c.fillStyle=P.accent;c.beginPath();c.arc(0,0,11,0,Math.PI*2);c.fill();c.stroke();c.restore();}
   else{c.fillStyle='#14141f';c.fillRect(-30,-96,60,40);c.strokeRect(-30,-96,60,40);
    c.fillStyle=P.accent;for(let i=0;i<6;i++){const on=Math.sin(G.time*4+i*1.3+x)>0;
     c.globalAlpha=on?1:.3;c.beginPath();c.arc(-24+i*9.6,-88,3.2,0,Math.PI*2);c.fill();}
    c.globalAlpha=1;c.fillStyle='#fff';c.font='900 17px system-ui';c.textAlign='center';
    c.fillText('JAZZ',0,-66);}}
  else if(theme==='horror'){ // 창문/문/묘비/나무
   if(kind%3===0){c.fillStyle='#0d0d12';c.fillRect(-27,-104,54,106);c.strokeRect(-27,-104,54,106);
    c.fillStyle=Math.sin(G.time*.7+x)>0.6?'#3a0d10':'#1e2430';
    c.fillRect(-19,-94,38,52);c.strokeRect(-19,-94,38,52);
    c.strokeStyle=ink;c.beginPath();c.moveTo(0,-94);c.lineTo(0,-42);
    c.moveTo(-19,-68);c.lineTo(19,-68);c.stroke();}
   else if(kind%3===1){c.fillStyle='#3c3c44';c.beginPath();
    c.moveTo(-19,2);c.lineTo(-19,-38);c.quadraticCurveTo(0,-58,19,-38);c.lineTo(19,2);
    c.closePath();c.fill();c.stroke();
    c.strokeStyle='#191920';c.lineWidth=2.4;c.beginPath();
    c.moveTo(-10,-34);c.lineTo(8,-16);c.lineTo(-2,-4);c.stroke();}
   else{c.strokeStyle='#101014';c.lineWidth=7;c.lineCap='round';
    c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(-4,-46,2,-84);c.stroke();
    c.lineWidth=4;for(const[dx,dy]of[[-34,-104],[30,-112],[-22,-128],[18,-88]]){
     c.beginPath();c.moveTo(0,-70);c.quadraticCurveTo(dx*.6,dy*.85,dx,dy);c.stroke();}}}
  else if(theme==='castle'){ // 탑/깃발/수정
   if(kind%3===0){c.fillStyle=dark;c.fillRect(-26,-118,52,120);c.strokeRect(-26,-118,52,120);
    for(let i=0;i<4;i++)c.fillRect(-26+i*14,-132,9,16);
    c.fillStyle=P.accent2;c.fillRect(-8,-96,16,26);c.strokeRect(-8,-96,16,26);
    c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.moveTo(0,-132);c.lineTo(0,-160);c.stroke();
    c.fillStyle=P.accent;c.beginPath();c.moveTo(0,-160);
    c.quadraticCurveTo(20,-154+Math.sin(G.time*5+x)*3,34,-148);
    c.quadraticCurveTo(18,-142,0,-138);c.closePath();c.fill();c.stroke();}
   else if(kind%3===1){c.fillStyle=rgba(P.accent2,.8);
    c.beginPath();c.moveTo(0,-86);c.lineTo(17,-30);c.lineTo(8,2);c.lineTo(-12,2);c.lineTo(-19,-34);
    c.closePath();c.fill();c.stroke();
    c.fillStyle='rgba(255,255,255,.55)';c.beginPath();
    c.moveTo(0,-86);c.lineTo(7,-34);c.lineTo(-3,-30);c.closePath();c.fill();}
   else{c.strokeStyle=dark;c.lineWidth=5;c.lineCap='round';
    c.beginPath();c.moveTo(0,2);c.lineTo(0,-78);c.stroke();
    c.fillStyle=P.accent;c.beginPath();c.moveTo(0,-78);c.lineTo(38,-66);c.lineTo(0,-52);
    c.closePath();c.fill();c.stroke();
    starPath(c,13,-65,7,3,0);c.fillStyle='#fff';c.fill();}}
  else{ // space: 상점/행성/간판
   if(kind%3===0){c.fillStyle='#1d1445';c.fillRect(-34,-72,68,74);c.strokeRect(-34,-72,68,74);
    c.fillStyle=P.accent;c.beginPath();c.moveTo(-40,-72);c.lineTo(0,-98);c.lineTo(40,-72);
    c.closePath();c.fill();c.stroke();
    c.fillStyle='#ffe9a8';c.fillRect(-24,-52,20,24);c.strokeRect(-24,-52,20,24);
    c.fillRect(6,-52,20,24);c.strokeRect(6,-52,20,24);
    starPath(c,0,-84,9,4,G.time);c.fillStyle=P.accent2;c.fill();}
   else if(kind%3===1){const g=c.createRadialGradient(-9,-78,4,0,-66,30);
    g.addColorStop(0,'#ffd6f2');g.addColorStop(.6,P.enemy2);g.addColorStop(1,'#3a1a6e');
    c.fillStyle=g;c.beginPath();c.arc(0,-66,27,0,Math.PI*2);c.fill();c.stroke();
    c.strokeStyle=P.accent2;c.lineWidth=4;c.beginPath();
    c.ellipse(0,-62,44,11,-.32,0,Math.PI*2);c.stroke();}
   else{c.fillStyle='#120c30';c.fillRect(-30,-104,60,34);c.strokeRect(-30,-104,60,34);
    c.fillStyle=P.accent;c.font='900 16px system-ui';c.textAlign='center';
    c.shadowColor=P.accent;c.shadowBlur=12;c.fillText('★ SHOP',0,-82);c.shadowBlur=0;
    c.strokeStyle=dark;c.lineWidth=5;c.beginPath();c.moveTo(0,-70);c.lineTo(0,2);c.stroke();}}
  c.restore();}
};
try{window.GameSprites.__cfg=CFG;}catch(e){}
})();
