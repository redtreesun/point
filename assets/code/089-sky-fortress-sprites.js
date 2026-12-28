/* POINT STUDIO 뮤즈 #089 하늘 성채 ULTRA — 공용 에셋 추출본
 * 원본: games/089-sky-fortress-ultra.html (동작·파일명 유지, 원본 무수정)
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

const ZONES89=[
 {name:'1섬 · 새벽 활주로',short:'새벽 활주로',sky:'#7ec8f7',sky2:'#dff3ff',grass:'#57bd6e',acc:'#e83a4a'},
 {name:'2섬 · 구름 정원',short:'구름 정원',sky:'#6eb8e8',sky2:'#ffe9f2',grass:'#74d488',acc:'#ff8fa3'},
 {name:'3섬 · 폭풍 회랑',short:'폭풍 회랑',sky:'#4a6e9e',sky2:'#9eb8d8',grass:'#4a8a72',acc:'#7fd4ff'},
 {name:'4섬 · 황혼 기지',short:'황혼 기지',sky:'#f79a5a',sky2:'#ffe3b3',grass:'#8ab86e',acc:'#ff7a2a'},
 {name:'5섬 · 별빛 고도',short:'별빛 고도',sky:'#2c3a6e',sky2:'#7a8ac8',grass:'#4a7a8a',acc:'#c9a7ff'},
 {name:'6섬 · 천둥 성역',short:'천둥 성역',sky:'#3a4a72',sky2:'#a8b8d8',grass:'#5e9e7a',acc:'#ffd23f'},
 {name:'7섬 · 하늘 성채',short:'하늘 성채',sky:'#5aa8e8',sky2:'#fff2cc',grass:'#57bd6e',acc:'#ff3355'}];
const EDEF89={drone:{hp:22,score:120,cur:4},fighter:{hp:48,score:240,cur:8},
 bomber:{hp:170,score:520,cur:18},ace:{hp:96,score:620,cur:22}};
const GAME={
 meta:{title:'하늘 성채 ULTRA',icon:'✈️',sub:'#089 · 공중 도그파이트 슈터 / 배럴롤·락온 미사일',
  fun:'탄막을 스치며 그레이즈를 쌓고, 배럴롤로 뚫고 들어가 락온 미사일 일제발사로 화면을 비운다!',
  how:['드래그 또는 ◀▶↑↓ 이동 · 발사(J)','배럴롤(K): 무적 회전 — 탄막을 뚫을 때, 스칠수록 그레이즈 콤보','락온(Shift) 꾹: 조준선 안 적을 차례로 고정, 떼면 미사일 일제발사','그레이즈로 락온 게이지가 찬다. 위험하게 붙을수록 강해진다','7개 하늘 섬 · 성채 보스 3페이즈 · 폭풍 무한 순찰'],
  currency:'⭐',saveKey:'point.089.sky-fortress.v1',baseHp:100,
  zones:ZONES89,
  buttons:[{id:'left',label:'◀',side:'L'},{id:'right',label:'▶',side:'L'},
   {id:'a',label:'발사',side:'R'},{id:'b',label:'배럴롤',side:'R'},{id:'c',label:'락온',side:'R',big:1}],
  bgm:{bpm:174,roots:[262,220,196,247],bass:[0,-1,0,12,-1,0,-1,10,0,-1,0,12,15,-1,12,10],
   melody:[12,-1,15,19,-1,15,12,-1,10,-1,12,15,-1,-1,-1,-1,12,-1,15,19,22,-1,19,15,17,-1,15,12,10,-1,-1,-1],
   arp:[0,12,7,12,0,12,7,12],bassWave:'sawtooth',melWave:'square',perc:'shaker'},
  dex:[{id:'drone',icon:'🛩️',name:'순찰 드론',desc:'물결 편대로 온다. 락온 연습 상대.'},
   {id:'fighter',icon:'✈️',name:'왕국 전투기',desc:'조준 사격을 한다. 탄을 스치면 그레이즈.'},
   {id:'bomber',icon:'🛬',name:'중폭격기',desc:'느리고 단단하다. 확산탄 주의.'},
   {id:'ace',icon:'★',name:'에이스 파일럿',desc:'급강하 돌진 후 탄막을 뿌린다.'},
   {id:'boss89',icon:'🏰',name:'하늘 성채 코어',desc:'포탑·탄막 링·소환의 3페이즈.'},
   {id:'star',icon:'⭐',name:'별 조각',desc:'락온 게이지와 점수를 준다.'},
   {id:'graze',icon:'💨',name:'그레이즈',desc:'탄을 아슬아슬 스치면 콤보+게이지.'},
   {id:'roll',icon:'🌀',name:'배럴롤',desc:'무적 회전. 탄막 한가운데서 쓰면 그레이즈 폭발.'}],
  upgrades:[
   {id:'guns',icon:'🔫',name:'쌍발 기관포',desc:'발사 탄수 +1 (최대 4연장).',max:3},
   {id:'missile',icon:'🚀',name:'미사일 강화',desc:'락온 미사일 피해 +45%, 최대 고정 수 +2.'},
   {id:'engine',icon:'💨',name:'그레이즈 엔진',desc:'그레이즈 판정 범위 확대, 게이지 획득 증가.'},
   {id:'roll',icon:'🌀',name:'롤 마스터',desc:'배럴롤 쿨다운 -40%, 롤 중 그레이즈 2배.'},
   {id:'heart',icon:'❤️',name:'강화 동체',desc:'최대 HP +30, 즉시 회복.'},
   {id:'magnet',icon:'🧲',name:'별 자석',desc:'별 조각이 끌려온다.'},
   {id:'greedy',icon:'⭐',name:'에이스의 긍지',desc:'격추 보상 +60%.'}]},
 resetRun(){P89.lockGauge=50;},
 applyUpgrade(id){if(id==='heart'){G.maxHp+=30;G.hp=Math.min(G.maxHp,G.hp+30);}},
 init(z,endless){zonePal89=ZONES89[z];foes89=[];shots89=[];eshots89=[];missiles=[];pickups89=[];boss89=null;
  wave89=0;waveT89=1.1;bossAt=4+Math.min(2,z);
  Object.assign(P89,{x:195,y:612,vx:0,vy:0,roll:0,rollCd:0,locks:[],locking:false,flash:0});
  clouds89=[];for(let i=0;i<12;i++)clouds89.push({x:rnd(0,390),y:rnd(0,760),s:rnd(.6,1.7),v:rnd(36,130),a:rnd(.35,.85)});
  islands89=[];for(let i=0;i<4;i++)islands89.push({x:i%2?rnd(300,410):rnd(-20,90),y:rnd(0,700),w:rnd(46,78),v:rnd(24,44)});
  /* 첫 30초 훅: 드론 편대 + 그레이즈용 탄줄 */
  for(let i=0;i<5;i++)this.spawn('drone',75+i*60,-50-Math.abs(i-2)*36);
  toast('✈️ 발사(J) · 탄을 스치면 그레이즈!');},
 spawn(type,x,y){const sc=1+G.zone*.24+(G.endless?.55:0);
  foes89.push({type,x:x===undefined?rnd(46,344):x,y:y===undefined?-56:y,baseX:x||195,
   hp:EDEF89[type].hp*sc,max:EDEF89[type].hp*sc,t:rnd(0,6),shootT:rnd(.9,1.9),flash:0,state:0,locked:0});
  seeDex(type);},
 devBoss(){foes89.length=0;wave89=bossAt;this.spawnBoss();},
 spawnBoss(){const sc=1+G.zone*.38+(G.endless?.9:0);
  boss89={type:'boss89',x:195,y:-130,hp:1250*sc,max:1250*sc,t:0,flash:0,phase:1,atkT:1.6,summonT:5,locked:0};
  seeDex('boss89');setBoss('하늘 성채 코어 — '+zonePal89.short,boss89.hp);toast('🏰 하늘 성채 출현!');},
 damage(e,dmg){e.hp-=dmg;e.flash=.12;addCombo(1);
  if(e===boss89)bossHp(e.hp);
  if(e.hp<=0&&!e.dead){e.dead=true;G.kills++;gainXP(e===boss89?20:2);SFX.play('boom');FX.hit(.055);FX.kick(e===boss89?17:6);
   FX.burst(e.x,e.y,e===boss89?90:34,'#ff9a3c',340,.95,7,200);
   FX.burst(e.x,e.y,22,'#fff2cc',220,.6,5,80);FX.ring(e.x,e.y,'#ffd23f',e===boss89?210:82);
   P89.locks=P89.locks.filter(l=>l!==e);
   if(e===boss89){addScore(6000,e.x,e.y+60,'👑 성채 함락!');gainCurrency(130,e.x,e.y);clearBoss();boss89=null;
    setTimeout(()=>{if(G.mode==='play')zoneCleared();},1000);}
   else{addScore(EDEF89[e.type].score,e.x,e.y-34);
    gainCurrency(Math.round(EDEF89[e.type].cur*(1+.6*(G.up.greedy||0))),e.x,e.y);
    if(Math.random()<.42)pickups89.push({x:e.x,y:e.y,t:0});}}},
 graze(x,y){addCombo(2);P89.lockGauge=Math.min(100,P89.lockGauge+(P89.roll>0?7:4.5)*(1+.5*(G.up.engine||0)));
  addScore(42,x,y-16,'아슬!');SFX.play('graze');FX.sparks(x,y,6,'#aee9ff');seeDex('graze');},
 hudExtra(){return boss89?'코어를 부숴라!':'웨이브 '+Math.min(wave89+1,bossAt+1)+'/'+(bossAt+1)+' · 락온 게이지 '+Math.floor(P89.lockGauge)+'%';},
 update(dt,inp){const P=P89;
  /* 이동: 드래그 우선 */
  if(inp.dragging&&inp.dragX!==undefined){P.vx=clamp((inp.dragX-P.x)*11,-560,560);
   P.vy=clamp((inp.dragY-46-P.y)*11,-560,560);}
  else{const mx=(inp.held.right?1:0)-(inp.held.left?1:0),my=(inp.held.down?1:0)-(inp.held.up?1:0);
   P.vx=lerp(P.vx,mx*348,1-Math.pow(.0005,dt));P.vy=lerp(P.vy,my*330,1-Math.pow(.0005,dt));}
  P.x=clamp(P.x+P.vx*dt,30,W-30);P.y=clamp(P.y+P.vy*dt,300,692);
  P.bank=lerp(P.bank,clamp(P.vx*.00085,-.42,.42),dt*8);
  P.flash=Math.max(0,P.flash-dt);P.rollCd=Math.max(0,P.rollCd-dt);
  if(P.roll>0){P.roll-=dt;if(Math.random()<dt*36)FX.ghost(P.x,P.y,c=>window.GameSprites.plane(c,'player',G.time,0,P.bank));}
  if(inp.pressed.b&&P.rollCd<=0){P.roll=.62;P.rollCd=1.7*(1-.4*(G.up.roll||0));G.ifr=Math.max(G.ifr,.66);
   seeDex('roll');SFX.play('roll');FX.ring(P.x,P.y,'#aee9ff',64);}
  /* 발사 */
  P.fireT-=dt;
  if(inp.held.a&&P.fireT<=0){P.fireT=.135;SFX.play('shoot');
   const n=1+(G.up.guns||0);
   for(let i=0;i<n;i++){const off=(i-(n-1)/2)*13;
    shots89.push({x:P.x+off,y:P.y-38,vx:off*2.4,vy:-640});}
   FX.burst(P.x,P.y-42,2,'#ffd23f',90,.14,3,0);}
  /* 락온: 꾹 누르면 고정, 떼면 일제발사 */
  const maxLocks=4+2*(G.up.missile||0);
  if(inp.held.c&&P.lockGauge>4){P.locking=true;
   const targets=(boss89?[boss89].concat(foes89):foes89)
    .filter(e=>!e.dead&&e.y>-30&&e.y<P.y-30&&Math.abs(e.x-P.x)<175&&!P.locks.includes(e))
    .sort((a,b)=>dist(P.x,P.y,a.x,a.y)-dist(P.x,P.y,b.x,b.y));
   if(targets.length&&P.locks.length<maxLocks){const t=targets[0];P.locks.push(t);t.locked=1;
    P.lockGauge=Math.max(0,P.lockGauge-7);SFX.play('lock');
    FX.text(t.x,t.y-44,'LOCK '+P.locks.length,'#ff5a6e',14);}}
  else if(P.locking){P.locking=false;
   if(P.locks.length){SFX.play('missile');FX.kick(5);
    const volley=P.locks.length;
    P.locks.forEach((t,i)=>{missiles.push({x:P.x+(i%2?26:-26),y:P.y+8,vx:(i%2?1:-1)*190,vy:60,
     tx:t,t:0,delay:i*.07,dmg:52*(1+.45*(G.up.missile||0))});t.locked=0;});
    if(volley>=4){addScore(volley*90,P.x,P.y-84,'🚀 락온 일제발사 ×'+volley+'!');addCombo(volley);}
    P.locks=[];}
   else FX.text(P.x,P.y-70,'고정된 적 없음','#fff',14);}
  /* 웨이브 */
  if(!boss89){waveT89-=dt;
   if(waveT89<=0&&foes89.length<7){wave89++;
    if(wave89>bossAt){this.spawnBoss();}
    else{waveT89=rnd(3.6,5.2);
     const pool=['drone','drone','fighter'];if(G.zone>=1)pool.push('fighter');if(G.zone>=2)pool.push('bomber');if(G.zone>=3)pool.push('ace');
     const n=3+Math.min(4,wave89);
     for(let i=0;i<n;i++)this.spawn(pool[irnd(0,pool.length-1)],rnd(46,344),-56-i*rnd(44,86));
     if(wave89===bossAt)toast('⚠ 다음은 성채다!');}}}
  /* 적 AI */
  for(const e of foes89){e.t+=dt;e.flash=Math.max(0,e.flash-dt);
   if(e.type==='drone'){e.y+=128*dt;e.x=e.baseX+Math.sin(e.t*2.6)*44;}
   else if(e.type==='fighter'){e.y+=92*dt;e.x+=Math.sin(e.t*1.7)*56*dt;
    e.shootT-=dt;if(e.shootT<=0&&e.y>20&&e.y<P.y-80){e.shootT=rnd(1.7,2.5);
     const a=Math.atan2(P.y-e.y,P.x-e.x);
     eshots89.push({x:e.x,y:e.y+30,vx:Math.cos(a)*238,vy:Math.sin(a)*238,r:6.5,grazed:false});SFX.play('shoot');}}
   else if(e.type==='bomber'){e.y+=44*dt;e.x+=Math.sin(e.t*.8)*30*dt;
    e.shootT-=dt;if(e.shootT<=0&&e.y>10){e.shootT=2.6;
     for(let i=-2;i<=2;i++){const a=Math.PI/2+i*.24;
      eshots89.push({x:e.x,y:e.y+42,vx:Math.cos(a)*205,vy:Math.sin(a)*205,r:7,grazed:false});}
     SFX.play('cannon');}}
   else if(e.type==='ace'){e.state+=dt;
    if(e.state<1.6){e.y+=118*dt;e.x+=Math.sin(e.t*3.2)*120*dt;}
    else if(e.state<2.3){e.x+=clamp(P.x-e.x,-1,1)*265*dt;e.y+=300*dt;
     if(Math.random()<dt*30)FX.ghost(e.x,e.y,c=>window.GameSprites.plane(c,'ace',e.t,0,Math.PI));}
    else{e.y-=150*dt;e.shootT-=dt;
     if(e.shootT<=0){e.shootT=.5;const a=Math.atan2(P.y-e.y,P.x-e.x);
      eshots89.push({x:e.x,y:e.y+26,vx:Math.cos(a)*275,vy:Math.sin(a)*275,r:6.5,grazed:false});}
     if(e.y<-70){e.state=0;e.y=-56;e.baseX=rnd(60,330);}}}
   e.x=clamp(e.x,28,W-28);
   if(e.y>H+70)e.dead=true;
   if(dist(e.x,e.y,P.x,P.y)<46){if(P.roll>0){this.damage(e,999);addScore(240,e.x,e.y,'🌀 롤 충돌 격추!');}
    else if(hurtPlayer(16))P.flash=.3;}}
  foes89=foes89.filter(e=>!e.dead);
  /* 보스 */
  if(boss89){const b=boss89;b.t+=dt;b.flash=Math.max(0,b.flash-dt);
   const frac=b.hp/b.max;b.phase=frac>.66?1:frac>.33?2:3;
   if(b.y<168)b.y+=56*dt;else b.y=168+Math.sin(b.t*.8)*16;
   b.x=195+Math.sin(b.t*(b.phase===3?.62:.4))*76;
   b.atkT-=dt;
   if(b.atkT<=0&&b.y>80){b.atkT=b.phase===3?1.35:1.95;
    if(b.phase===1){for(const s of[-1,1]){const a=Math.atan2(P.y-(b.y+20),P.x-(b.x+s*62));
      eshots89.push({x:b.x+s*62,y:b.y+22,vx:Math.cos(a)*248,vy:Math.sin(a)*248,r:7,grazed:false});}}
    else{const n=b.phase===3?18:13;
     for(let i=0;i<n;i++){const a=Math.PI*(0.08+0.84*i/(n-1))+Math.sin(b.t)*.14;
      eshots89.push({x:b.x,y:b.y-60,vx:Math.cos(a)*196,vy:Math.sin(a)*196,r:6.5,grazed:false});}}
    SFX.play('cannon');FX.kick(3.4);}
   b.summonT-=dt;
   if(b.summonT<=0&&b.phase>=2){b.summonT=6.4;
    this.spawn(b.phase===3?'fighter':'drone',b.x-110,b.y+40);
    this.spawn(b.phase===3?'fighter':'drone',b.x+110,b.y+40);
    toast('성채가 호위기를 내보냈다!');}}
  /* 탄 */
  for(const s of shots89){s.x+=s.vx*dt;s.y+=s.vy*dt;
   const targets=boss89?[boss89].concat(foes89):foes89;
   for(const e of targets){const r=e===boss89?96:e.type==='bomber'?46:32;
    if(!s.dead&&dist(s.x,s.y,e.x,e.y)<r){s.dead=true;this.damage(e,13);
     FX.sparks(s.x,s.y,6,'#ffd23f');SFX.play('hit');}}}
  shots89=shots89.filter(s=>!s.dead&&s.y>-30);
  for(const m of missiles){if(m.delay>0){m.delay-=dt;continue;}
   m.t+=dt;
   if(!m.tx||m.tx.dead){m.dead=true;continue;}
   const a=Math.atan2(m.tx.y-m.y,m.tx.x-m.x),sp=460;
   m.vx=lerp(m.vx,Math.cos(a)*sp,1-Math.pow(.002,dt));
   m.vy=lerp(m.vy,Math.sin(a)*sp,1-Math.pow(.002,dt));
   m.x+=m.vx*dt;m.y+=m.vy*dt;
   FX.burst(m.x,m.y,1,'rgba(255,220,180,.85)',26,.4,3.6,0);
   if(dist(m.x,m.y,m.tx.x,m.tx.y)<36){m.dead=true;this.damage(m.tx,m.dmg);
    FX.burst(m.x,m.y,20,'#ff9a3c',270,.65,6,120);SFX.play('boom');FX.hit(.035);}}
  missiles=missiles.filter(m=>!m.dead);
  const grazeR=52+16*(G.up.engine||0);
  for(const s of eshots89){s.x+=s.vx*dt;s.y+=s.vy*dt;
   const d=dist(s.x,s.y,P.x,P.y);
   if(d<24){s.dead=true;if(P.roll<=0&&hurtPlayer(12))P.flash=.3;
    else if(P.roll>0)this.graze(s.x,s.y);}
   else if(d<grazeR&&!s.grazed){s.grazed=true;this.graze(s.x,s.y);}}
  eshots89=eshots89.filter(s=>!s.dead&&s.y<H+30&&s.x>-30&&s.x<W+30);
  for(const p of pickups89){p.t+=dt;p.y+=118*dt;p.x+=Math.sin(p.t*4)*36*dt;
   if(G.up.magnet&&dist(p.x,p.y,P.x,P.y)<170){p.x+=clamp(P.x-p.x,-1,1)*360*dt;p.y+=clamp(P.y-p.y,-1,1)*360*dt;}
   if(dist(p.x,p.y,P.x,P.y)<44){p.dead=true;seeDex('star');addCombo(2);
    P.lockGauge=Math.min(100,P.lockGauge+16);addScore(90,p.x,p.y-22,'⭐');
    gainCurrency(5,p.x,p.y);SFX.play('coin');FX.burst(p.x,p.y,13,'#ffd23f',165,.55,4,60);}}
  pickups89=pickups89.filter(p=>!p.dead&&p.y<H+40);
  for(const cl of clouds89){cl.y+=cl.v*dt;if(cl.y>H+60){cl.y=-60;cl.x=rnd(0,390);}}
  for(const is of islands89){is.y+=is.v*dt;if(is.y>H+90){is.y=-90;is.x=Math.random()<.5?rnd(-20,90):rnd(300,410);}}
  G.scroll+=dt*220;
 },
 draw(c){const pal=zonePal89||ZONES89[0],t=G.time,P=P89;
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,pal.sky);g.addColorStop(.55,pal.sky2);g.addColorStop(1,'#fff8ec');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 드래곤볼풍 태양 + 집중선 */
  ell(c,64,86,34,34,'#fff3b8');ell(c,64,86,52,52,'rgba(255,243,184,.35)');
  c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2.4;
  for(let i=0;i<10;i++){const a=i/10*TAU+t*.14;
   c.beginPath();c.moveTo(64+Math.cos(a)*44,86+Math.sin(a)*44);
   c.lineTo(64+Math.cos(a)*66,86+Math.sin(a)*66);c.stroke();}
  for(const is of islands89){c.save();c.translate(is.x,is.y);window.GameSprites.island(c,is.w,pal);c.restore();}
  for(const cl of clouds89)if(cl.v<80){c.save();c.translate(cl.x,cl.y);window.GameSprites.cloud(c,cl.s,cl.a*.7);c.restore();}
  /* 속도선 */
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;
  for(let i=0;i<14;i++){const x=(i*83)%W,y=((i*173+G.scroll*2.4)%(H+90))-45;
   c.beginPath();c.moveTo(x,y);c.lineTo(x,y+34);c.stroke();}
  for(const p of pickups89){c.save();c.translate(p.x,p.y);c.rotate(Math.sin(p.t*4)*.4);
   ell(c,0,0,16,16,'rgba(255,210,63,.35)');
   c.fillStyle='#ffd23f';c.strokeStyle='rgba(120,80,0,.85)';c.lineWidth=1.8;c.font='900 21px sans-serif';
   c.textAlign='center';c.fillText('★',0,8);c.restore();}
  for(const e of foes89){c.save();c.translate(e.x,e.y);
   window.GameSprites.plane(c,e.type,e.t,e.flash,Math.PI+Math.sin(e.t*2.4)*.12);c.restore();
   if(e.hp<e.max){c.fillStyle='#000a';c.fillRect(e.x-24,e.y-52,48,6);
    c.fillStyle='#ff5a5a';c.fillRect(e.x-23,e.y-51,46*clamp(e.hp/e.max,0,1),4);}
   if(P.locks.includes(e)){c.strokeStyle='#ff3355';c.lineWidth=3;
    const r=40+Math.sin(t*12)*4;c.save();c.translate(e.x,e.y);c.rotate(t*2.6);
    for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(-r,-r+15);c.lineTo(-r,-r);c.lineTo(-r+15,-r);c.stroke();}
    c.restore();}}
  if(boss89){c.save();c.translate(boss89.x,boss89.y);c.scale(.94,.94);
   window.GameSprites.fortress(c,boss89.t,boss89.flash,boss89.phase);c.restore();
   if(P.locks.includes(boss89)){c.strokeStyle='#ff3355';c.lineWidth=3.4;
    c.beginPath();c.arc(boss89.x,boss89.y-60,52+Math.sin(t*12)*5,0,TAU);c.stroke();}
   c.fillStyle='#c0392b';c.font='900 14px sans-serif';c.textAlign='center';
   c.fillText('페이즈 '+boss89.phase,boss89.x,boss89.y+128);}
  /* 플레이어 (롤 회전) */
  const rollRot=P.roll>0?(0.62-P.roll)/0.62*TAU:0;
  if(!(G.ifr>0&&P.roll<=0&&Math.floor(t*16)%2===0)){c.save();c.translate(P.x,P.y);
   c.scale(Math.cos(rollRot)*.72+.28,1);
   window.GameSprites.plane(c,'player',t,P.flash,P.bank);c.restore();}
  if(P.rollCd<=0){c.fillStyle='rgba(32,48,74,.85)';c.font='900 11.5px sans-serif';c.textAlign='center';
   c.fillText('🌀 롤 준비',P.x,P.y+62);}
  /* 락온 게이지 */
  c.fillStyle='#0009';rr(c,P.x-42,P.y+68,84,9,5);c.fill();
  c.fillStyle=P.lockGauge>=28?'#ff5a6e':'#8a93a8';rr(c,P.x-41,P.y+69,82*P.lockGauge/100,7,4);c.fill();
  for(const s of shots89){ell(c,s.x,s.y,3.6,9,'#ffd23f');ell(c,s.x,s.y-4,1.8,4,'#fff');}
  for(const m of missiles){if(m.delay>0)continue;c.save();c.translate(m.x,m.y);
   c.rotate(Math.atan2(m.vy,m.vx)+Math.PI/2);
   c.fillStyle='#e8ecf6';c.strokeStyle='rgba(20,20,40,.8)';c.lineWidth=1.6;
   rr(c,-4.5,-13,9,24,4);c.fill();c.stroke();
   c.fillStyle='#ff3355';c.beginPath();c.moveTo(-4.5,-13);c.lineTo(0,-21);c.lineTo(4.5,-13);c.fill();
   c.fillStyle='#ff9a2a';c.beginPath();c.moveTo(-4,11);c.lineTo(0,21+Math.sin(t*40)*4);c.lineTo(4,11);c.fill();
   c.restore();}
  for(const s of eshots89){ell(c,s.x,s.y,s.r+3.4,s.r+3.4,'rgba(255,90,60,.4)');
   ell(c,s.x,s.y,s.r,s.r,'#ff5a3c');ell(c,s.x,s.y,s.r*.5,s.r*.5,'#fff2cc');}
  for(const cl of clouds89)if(cl.v>=80){c.save();c.translate(cl.x,cl.y);window.GameSprites.cloud(c,cl.s,cl.a*.55);c.restore();}
 }
};

/* ===== GameFX (원본 추출) ===== */
window.GameFX={
 parts:[],floats:[],ghosts:[],shake:0,hitstop:0,flash:0,flashCol:'#fff',slowmo:0,
 burst(x,y,n,col,sp,life,size,grav){for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(sp*.25,sp);this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,t:0,life:rnd(life*.5,life),col,size:rnd(size*.5,size),grav:grav||0});}},
 sparks(x,y,n,col){for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(120,380);this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:0,life:rnd(.12,.3),col,size:rnd(1.5,3),grav:0,line:1});}},
 ring(x,y,col,max){this.parts.push({x,y,vx:0,vy:0,t:0,life:.45,col,size:6,grav:0,ring:max||70});},
 text(x,y,str,col,size){this.floats.push({x,y,str,col:col||'#fff',size:size||17,t:0});},
 ghost(x,y,draw){this.ghosts.push({x,y,draw,t:0});},
 hit(s){this.hitstop=Math.max(this.hitstop,s||.05);},
 kick(s){this.shake=Math.max(this.shake,s||6);},
 doFlash(col,a){this.flashCol=col;this.flash=Math.max(this.flash,a||.35);},
 update(dt){this.shake*=Math.pow(.001,dt);if(this.shake<.1)this.shake=0;this.flash=Math.max(0,this.flash-dt*2.2);
  for(const p of this.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.grav||0)*dt;p.vx*=Math.pow(.1,dt);}
  this.parts=this.parts.filter(p=>p.t<p.life);
  for(const f of this.floats){f.t+=dt;f.y-=46*dt;}this.floats=this.floats.filter(f=>f.t<1.05);
  for(const g of this.ghosts)g.t+=dt;this.ghosts=this.ghosts.filter(g=>g.t<.32);},
 draw(c){for(const g of this.ghosts){c.save();c.globalAlpha=.34*(1-g.t/.32);c.translate(g.x,g.y);g.draw(c);c.restore();}
  for(const p of this.parts){const k=1-p.t/p.life;c.globalAlpha=k;
   if(p.ring){c.strokeStyle=p.col;c.lineWidth=4*k+1;c.beginPath();c.arc(p.x,p.y,p.ring*easeOut(p.t/p.life),0,TAU);c.stroke();}
   else if(p.line){c.strokeStyle=p.col;c.lineWidth=p.size;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.03,p.y-p.vy*.03);c.stroke();}
   else ell(c,p.x,p.y,p.size*k+0.5,p.size*k+0.5,p.col);}
  c.globalAlpha=1;c.textAlign='center';
  for(const f of this.floats){const k=f.t<.15?easeOut(f.t/.15):1;c.globalAlpha=clamp(1.15-f.t,0,1);
   c.font='900 '+(f.size*(0.7+0.3*k))+'px system-ui,sans-serif';c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.75)';
   c.strokeText(f.str,f.x,f.y);c.fillStyle=f.col;c.fillText(f.str,f.x,f.y);}
  c.globalAlpha=1;},
 vignette(c){const g=c.createRadialGradient(W/2,H/2,H*.34,W/2,H/2,H*.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.42)');c.fillStyle=g;c.fillRect(0,0,W,H);
  if(this.flash>0){c.globalAlpha=this.flash;c.fillStyle=this.flashCol;c.fillRect(0,0,W,H);c.globalAlpha=1;}}
};

/* ===== GameSprites (원본 추출) ===== */
window.GameSprites={
 plane(c,type,t,flash,bank){c.save();c.rotate(bank||0);
  const body={player:'#e83a4a',drone:'#5a6e8a',fighter:'#3a5a9e',bomber:'#5e4a6e',ace:'#1c1c2c',turret:'#6e5a3a'}[type]||'#888';
  const wing={player:'#ffd23f',drone:'#8a99b8',fighter:'#7fd4ff',bomber:'#9a7ab8',ace:'#ff3355',turret:'#c9a75a'}[type]||'#aaa';
  shadow(c,6,30,type==='bomber'?44:30);
  const sc=type==='bomber'?1.35:type==='drone'?.82:1;c.scale(sc,sc);
  /* 날개 */
  const wg=c.createLinearGradient(-46,0,46,0);wg.addColorStop(0,wing);wg.addColorStop(.5,'#fff6e0');wg.addColorStop(1,wing);
  c.fillStyle=flash>0?'#fff':wg;c.strokeStyle='rgba(20,16,40,.8)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-8,-4);c.lineTo(-48,16);c.quadraticCurveTo(-50,24,-40,24);c.lineTo(-10,14);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(8,-4);c.lineTo(48,16);c.quadraticCurveTo(50,24,40,24);c.lineTo(10,14);c.closePath();c.fill();c.stroke();
  c.fillStyle=body;ell(c,-42,19,6,5,body);ell(c,42,19,6,5,body);
  /* 꼬리날개 */
  c.fillStyle=wing;c.beginPath();c.moveTo(-5,24);c.lineTo(-22,38);c.lineTo(-6,38);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(5,24);c.lineTo(22,38);c.lineTo(6,38);c.closePath();c.fill();c.stroke();
  /* 동체 */
  const bg=c.createLinearGradient(-13,0,13,0);bg.addColorStop(0,body);bg.addColorStop(.5,'#ffffff');bg.addColorStop(1,body);
  c.fillStyle=flash>0?'#fff':bg;
  c.beginPath();c.moveTo(0,-40);c.quadraticCurveTo(13,-26,12,6);c.quadraticCurveTo(11,30,5,40);
  c.lineTo(-5,40);c.quadraticCurveTo(-11,30,-12,6);c.quadraticCurveTo(-13,-26,0,-40);c.fill();c.stroke();
  c.fillStyle=body;c.fillRect(-12,16,24,6);
  /* 캐노피 + 파일럿 */
  const cg2=c.createRadialGradient(-3,-16,2,0,-10,15);cg2.addColorStop(0,'rgba(220,245,255,.95)');cg2.addColorStop(1,'rgba(70,140,200,.85)');
  c.fillStyle=cg2;c.beginPath();c.ellipse(0,-11,8.5,14,0,0,TAU);c.fill();c.stroke();
  if(type==='player'){face(c,0,-13,6,'#f2c49b','smile');
   c.fillStyle='#20304a';c.beginPath();c.arc(0,-16,6.4,Math.PI,TAU);c.fill();
   c.strokeStyle='#20304a';c.lineWidth=2.4;c.beginPath();c.moveTo(-6,-14);c.lineTo(6,-14);c.stroke();}
  else{ell(c,0,-12,4.6,5.4,'#ff5a3c');ell(c,0,-12,2,2.6,'#ffd23f');}
  /* 엔진 화염 */
  const fl=10+Math.sin(t*34)*4;
  const fg=c.createLinearGradient(0,38,0,38+fl+14);fg.addColorStop(0,'#fff2b8');fg.addColorStop(.45,'#ff9a2a');fg.addColorStop(1,'rgba(255,60,40,0)');
  c.fillStyle=fg;c.beginPath();c.moveTo(-5,38);c.quadraticCurveTo(0,44+fl+12,5,38);c.closePath();c.fill();
  if(type==='ace'){c.fillStyle='#ff3355';c.font='900 13px sans-serif';c.textAlign='center';c.fillText('★',0,10);}
  if(type==='bomber'){c.fillStyle='#2c2138';ell(c,-20,12,7,10,'#2c2138');ell(c,20,12,7,10,'#2c2138');
   c.fillStyle='#ffcf3f';c.font='900 11px sans-serif';c.textAlign='center';c.fillText('⚠',0,10);}
  c.restore();},
 fortress(c,t,flash,phase){c.save();shadow(c,10,86,120);
  /* 떠 있는 섬 바위 */
  const rg=c.createLinearGradient(0,30,0,110);rg.addColorStop(0,'#8a7a68');rg.addColorStop(1,'#453a30');
  c.fillStyle=rg;c.strokeStyle='rgba(20,14,8,.85)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(-128,26);c.lineTo(128,26);c.lineTo(74,74);c.lineTo(22,108);c.lineTo(-30,80);c.lineTo(-88,62);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=2;
  c.beginPath();c.moveTo(-70,32);c.lineTo(-44,66);c.moveTo(48,32);c.lineTo(30,80);c.stroke();
  ell(c,0,26,132,20,'#57bd6e');ell(c,0,20,118,16,'#74d488');
  /* 성채 본체 */
  const cg=c.createLinearGradient(-84,0,84,0);cg.addColorStop(0,'#6e7a94');cg.addColorStop(.5,'#e8ecf6');cg.addColorStop(1,'#5a6480');
  c.fillStyle=flash>0?'#fff':cg;c.strokeStyle='rgba(16,20,40,.9)';c.lineWidth=2.8;
  rr(c,-84,-52,168,80,12);c.fill();c.stroke();
  for(let i=0;i<7;i++){c.fillRect(-80+i*24,-68,16,18);c.strokeRect(-80+i*24,-68,16,18);}
  for(const s of[-1,1]){rr(c,s*104-20,-86,40,114,9);c.fill();c.stroke();
   c.fillStyle=phase===3?'#ff3355':'#3a5a9e';
   c.beginPath();c.moveTo(s*104-24,-86);c.lineTo(s*104,-122);c.lineTo(s*104+24,-86);c.closePath();c.fill();c.stroke();
   c.fillStyle=cg;}
  /* 중앙 탑 + 코어 */
  rr(c,-34,-118,68,72,11);c.fillStyle=flash>0?'#fff':cg;c.fill();c.stroke();
  c.fillStyle=phase===3?'#ff3355':'#20304a';
  c.beginPath();c.moveTo(-40,-118);c.lineTo(0,-158);c.lineTo(40,-118);c.closePath();c.fill();c.stroke();
  limb(c,0,-158,0,-182,3.4,'#4a3a22');
  c.fillStyle='#ffd23f';c.beginPath();c.moveTo(0,-182);
  c.quadraticCurveTo(20,-178+Math.sin(t*7)*3,30,-170);c.quadraticCurveTo(14,-166,0,-166);c.fill();
  const core=phase===3?'#ff2233':phase===2?'#ff9a2a':'#7fd4ff';
  ell(c,0,-84,25,25,'#141c30');ell(c,0,-84,18+Math.sin(t*6)*2.4,18+Math.sin(t*6)*2.4,core);
  ell(c,0,-84,8,8,'#fff');
  c.strokeStyle=core;c.lineWidth=3;c.beginPath();c.arc(0,-84,31,t*2.2,t*2.2+4.2);c.stroke();
  /* 포탑 */
  for(const s of[-1,1]){ell(c,s*62,-8,17,14,'#4a546e');c.strokeStyle='rgba(0,0,0,.7)';c.beginPath();c.ellipse(s*62,-8,17,14,0,0,TAU);c.stroke();
   limb(c,s*62,-2,s*62,26,9,'#2c3247');ell(c,s*62,-10,6,6,'#ff5a3c');}
  /* 창문 */
  c.fillStyle='#ffe9a3';
  for(const wx of[-58,-30,30,58]){rr(c,wx-6,-34,12,17,5);c.fill();}
  c.restore();},
 island(c,w,pal){c.save();shadow(c,8,44,w*.8);
  const rg=c.createLinearGradient(0,0,0,58);rg.addColorStop(0,'#9a8872');rg.addColorStop(1,'#55463a');
  c.fillStyle=rg;c.strokeStyle='rgba(25,18,10,.75)';c.lineWidth=2;
  c.beginPath();c.moveTo(-w,0);c.lineTo(w,0);c.lineTo(w*.42,34);c.lineTo(0,54);c.lineTo(-w*.5,30);c.closePath();c.fill();c.stroke();
  ell(c,0,0,w,w*.22,pal.grass);ell(c,0,-4,w*.8,w*.17,'rgba(255,255,255,.25)');
  /* 집/나무/풍차 소품 */
  c.fillStyle='#f2e2c4';rr(c,-w*.42,-26,26,22,3);c.fill();c.strokeRect(-w*.42,-26,26,22);
  c.fillStyle=pal.acc;c.beginPath();c.moveTo(-w*.42-4,-26);c.lineTo(-w*.42+13,-42);c.lineTo(-w*.42+30,-26);c.closePath();c.fill();
  c.fillStyle='#6e4a22';c.fillRect(-w*.42+9,-15,8,11);
  limb(c,w*.36,-4,w*.4,-30,4.4,'#6e4a22');
  ell(c,w*.4,-38,17,15,'#3f9e57');ell(c,w*.28,-30,12,10,'#57bd6e');ell(c,w*.52,-31,12,10,'#2e8b47');
  ell(c,w*.36,-42,3,3,'#ff5a6e');ell(c,w*.47,-34,3,3,'#ff5a6e');
  c.restore();},
 cloud(c,s,alpha){c.save();c.scale(s,s);c.globalAlpha=alpha;
  ell(c,0,0,40,17,'#fff');ell(c,-28,5,26,12,'#fff');ell(c,28,5,28,13,'#fff');ell(c,2,-11,27,16,'#fff');
  ell(c,0,9,38,11,'rgba(150,175,220,.45)');c.restore();}
};
try{window.GameSprites.__cfg=GAME;}catch(e){}
})();
