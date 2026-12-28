/* POINT STUDIO 뮤즈 #086 해적 제국 ULTRA — 공용 에셋 추출본
 * 원본: games/086-pirate-empire-ultra.html (동작·파일명 유지, 원본 무수정)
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

const ZONES86=[
 {name:'1해역 · 갈매기 만',short:'갈매기 만',sea:'#1b7fa8',deep:'#0d4d73',sky:'#bfe9ff',sand:'#f2dd9b',acc:'#ffb703',goal:2400},
 {name:'2해역 · 산호 협곡',short:'산호 협곡',sea:'#159a8c',deep:'#0a5f66',sky:'#c8f4e4',sand:'#ffe3b3',acc:'#ff8fa3',goal:2900},
 {name:'3해역 · 안개 해협',short:'안개 해협',sea:'#4a6b8a',deep:'#2c4258',sky:'#cfd8e6',sand:'#d9d2b8',acc:'#cfd8dc',goal:3400},
 {name:'4해역 · 폭풍의 눈',short:'폭풍의 눈',sea:'#274b73',deep:'#142c47',sky:'#8fa8c8',sand:'#c9bd9a',acc:'#7fd4ff',goal:3900},
 {name:'5해역 · 황금 항로',short:'황금 항로',sea:'#1a8a9e',deep:'#0d5a6e',sky:'#ffe9b8',sand:'#ffe9a3',acc:'#ffd23f',goal:4400},
 {name:'6해역 · 해적왕의 묘지',short:'해적왕 묘지',sea:'#3a2c5e',deep:'#1e1738',sky:'#6b5a9e',sand:'#9a8ab8',acc:'#ff3355',goal:5000}];
const ETYPES86={
 sloop:{hp:26,sp:118,r:30,score:120,cur:4,name:'쾌속 슬루프'},
 brig:{hp:55,sp:82,r:36,score:220,cur:8,name:'포격 브리그'},
 galleon:{hp:150,sp:52,r:46,score:480,cur:18,name:'중장 갤리온'},
 fireship:{hp:34,sp:150,r:32,score:300,cur:12,name:'화공선'}};
const GAME={
 meta:{title:'해적 제국 ULTRA',icon:'🏴‍☠️',sub:'#086 · 해상 레이싱·포격 / 바람 조타·현측 일제사격',
  fun:'바람띠를 타면 폭주 가속, 적이 옆에 붙은 순간 일제사격하면 "완벽한 현측포"로 한 방 침몰!',
  how:['◀ ▶ 조타 · 위/아래 돛 속도 조절','좌현포(J)/우현포(K): 적이 바로 옆일 때 쏘면 크리티컬 ×3 + 슬로모','하얀 바람띠를 타면 가속+콤보, 아슬아슬 스치면 그레이즈 보너스','돛 전개(Shift): 바람 게이지 소모해 돌진+무적','해역 끝에서 기함 보스전 — 6해역 정복 후 무한 보물 항로'],
  currency:'🪙',saveKey:'point.086.pirate-empire.v1',baseHp:110,
  zones:ZONES86,
  buttons:[{id:'left',label:'◀',side:'L'},{id:'right',label:'▶',side:'L'},
   {id:'a',label:'좌현포',side:'R'},{id:'b',label:'우현포',side:'R',big:1},{id:'c',label:'돛전개',side:'R'}],
  bgm:{bpm:168,roots:[220,174.6,196,164.8],bass:[0,-1,7,-1,0,-1,10,7,0,-1,7,-1,12,-1,10,7],
   melody:[12,-1,15,12,10,-1,12,-1,7,-1,10,12,15,-1,-1,-1,12,-1,15,19,15,12,10,7,5,-1,7,10,12,-1,-1,-1],
   arp:[0,7,12,7],bassWave:'triangle',melWave:'square',perc:'shaker'},
  dex:[{id:'sloop',icon:'⛵',name:'쾌속 슬루프',desc:'지그재그로 파고드는 소형선. 옆에 붙을 때 일제사격 각이 잘 나온다.'},
   {id:'brig',icon:'🚢',name:'포격 브리그',desc:'거리에서 포탄을 쏜다. 포탄을 스치면 그레이즈.'},
   {id:'galleon',icon:'🛳️',name:'중장 갤리온',desc:'느리지만 단단하고 양현 포격이 아프다.'},
   {id:'fireship',icon:'🔥',name:'화공선',desc:'붙으면 자폭한다. 멀리서 침몰시키면 보너스.'},
   {id:'boss',icon:'☠️',name:'해적왕 기함',desc:'페이즈마다 돌진·소환·화공선 파도가 바뀐다.'},
   {id:'barrel',icon:'⭐',name:'보물통',desc:'연속으로 먹으면 체인 보너스. 바람 게이지도 찬다.'},
   {id:'wind',icon:'🌬️',name:'바람띠',desc:'타는 동안 가속+점수. 레이싱의 핵심 라인.'},
   {id:'reef',icon:'🪨',name:'암초',desc:'부딪히면 아프지만 스치면 그레이즈 콤보.'}],
  upgrades:[
   {id:'cannon',icon:'💣',name:'대포 강화',desc:'일제사격 데미지 +35%. 완벽한 현측포가 더 시원해진다.'},
   {id:'reload',icon:'⏱️',name:'속사 장전',desc:'포격 쿨다운 -28%.'},
   {id:'hull',icon:'🛡️',name:'선체 보강',desc:'최대 HP +30, 즉시 30 회복.'},
   {id:'sail',icon:'🌬️',name:'폭풍 돛',desc:'바람 가속과 돛 전개 지속시간 +40%.'},
   {id:'crew',icon:'🔫',name:'선원 사격수',desc:'선원이 자동으로 가장 가까운 적을 쏜다.',max:3},
   {id:'magnet',icon:'🧲',name:'보물 자석',desc:'보물통이 끌려온다. 획득 반경 확대.'},
   {id:'greedy',icon:'🪙',name:'약탈 본능',desc:'침몰 시 금화 +60%.'}]},
 resetRun(){P.wind=0;},
 applyUpgrade(id){if(id==='hull'){G.maxHp+=30;G.hp=Math.min(G.maxHp,G.hp+30);}},
 applyPalette(p){if(zonePal&&p.sea)zonePal.sea=p.sea;},
 init(z,endless){zonePal=ZONES86[z];enemies=[];balls=[];eballs=[];props=[];pickups=[];windBands=[];bossEnt=null;
  P.x=195;P.y=596;P.vx=0;P.coolL=P.coolR=0;P.boost=0;distLeft=ZONES86[z].goal*(endless?1.25:1);
  spawnT=0.7;propT=0;windT=1.2;crewT=0;
  /* 첫 30초 훅: 시작하자마자 바람띠 + 옆에 붙는 슬루프 1척 */
  windBands.push({x:150,w:86,y:-80,h:520});
  this.spawnEnemy('sloop',86,-60);this.spawnEnemy('sloop',310,-260);
  for(let i=0;i<4;i++)pickups.push({x:195+Math.sin(i)*46,y:-90-i*64,r:17,t:rnd(0,6)});},
 spawnEnemy(type,x,y){const t=ETYPES86[type];const sc=1+G.zone*0.22+(G.endless?0.5:0);
  enemies.push({type,x:x===undefined?rnd(50,340):x,y:y===undefined?-70:y,hp:t.hp*sc,max:t.hp*sc,
   vx:0,phase:rnd(0,6),shootT:rnd(1.2,2.4),flash:0,grazed:false,tilt:0});seeDex(type);},
 devBoss(){distLeft=0;enemies.length=0;this.spawnBoss();},
 spawnBoss(){const sc=1+G.zone*0.35+(G.endless?0.8:0);
  bossEnt={type:'boss',x:195,y:-110,hp:900*sc,max:900*sc,phase:1,t:0,shootT:1.4,summonT:3,chargeT:4,flash:0,tilt:0,vx:0};
  seeDex('boss');setBoss('해적왕 기함 — '+zonePal.short,bossEnt.hp);toast('☠️ 기함 출현!');},
 fireBroadside(side){const cool=side<0?P.coolL:P.coolR;if(cool>0)return;
  const reload=0.85*Math.pow(0.72,G.up.reload||0);
  if(side<0)P.coolL=reload;else P.coolR=reload;
  /* 완벽한 현측포 판정: 적이 바로 옆(같은 높이)일 때 */
  let perfect=null;
  for(const e of enemies.concat(bossEnt?[bossEnt]:[])){
   if(Math.sign(e.x-P.x)===side&&Math.abs(e.y-P.y)<52&&Math.abs(e.x-P.x)<215)perfect=e;}
  const dmg=(26*(1+0.35*(G.up.cannon||0)))*(perfect?3:1);
  SFX.play('cannon');FX.kick(perfect?10:5);FX.burst(P.x+side*34,P.y,14,'rgba(255,220,160,.9)',170,.5,6,0);
  for(let i=0;i<5;i++)balls.push({x:P.x+side*32,y:P.y-24+i*13,vx:side*rnd(430,500),vy:rnd(-26,26),dmg:dmg/2.2,perfect:!!perfect});
  if(perfect){FX.slowmo=.32;FX.hit(.06);addCombo(3);addScore(150,P.x,P.y-70,'🎯 완벽한 현측포!');
   FX.text(perfect.x,perfect.y-56,'CRITICAL ×3','#ffd23f',21);SFX.play('crit');}},
 damageEnemy(e,dmg,perfect){e.hp-=dmg;e.flash=.12;addCombo(1);
  if(e===bossEnt)bossHp(e.hp);
  if(e.hp<=0&&!e.dead){e.dead=true;G.kills++;gainXP(e.type==='boss'?20:2);
   const t=ETYPES86[e.type];SFX.play('boom');FX.hit(.07);FX.kick(e.type==='boss'?16:8);
   FX.burst(e.x,e.y,42,'#ff9a3c',300,.9,7,260);FX.burst(e.x,e.y,26,'#fff2cc',200,.6,5,120);
   FX.ring(e.x,e.y,'#ffd23f',e.type==='boss'?190:90);
   if(e.type==='boss'){addScore(5000,e.x,e.y,'👑 기함 침몰!');gainCurrency(120,e.x,e.y);clearBoss();bossEnt=null;
    setTimeout(()=>{if(G.mode==='play')zoneCleared();},900);}
   else{addScore(t.score,e.x,e.y-30);gainCurrency(Math.round(t.cur*(1+0.6*(G.up.greedy||0))),e.x,e.y);
    if(Math.random()<.3)pickups.push({x:e.x,y:e.y,r:17,t:0});}}},
 hudExtra(){return bossEnt?'기함 격침하라!':'목적지까지 '+Math.max(0,Math.ceil(distLeft))+'m · 바람 '+Math.floor(P.wind)+'%';},
 update(dt,inp){const z=G.zone;
  /* 조타 + 바람 */
  const steer=(inp.held.right?1:0)-(inp.held.left?1:0);
  P.vx=lerp(P.vx,steer*265,1-Math.pow(.001,dt));P.x=clamp(P.x+P.vx*dt,42,W-42);
  P.tilt=lerp(P.tilt,steer*.16+P.vx*.0004,dt*7);
  P.y=clamp(P.y+((inp.held.down?1:0)-(inp.held.up?1:0))*190*dt,430,668);
  let inWind=false;
  for(const wb of windBands){wb.y+=scrollSpd()*dt;if(Math.abs(P.x-wb.x)<wb.w/2&&P.y>wb.y&&P.y<wb.y+wb.h)inWind=true;}
  windBands=windBands.filter(w=>w.y<H+60);
  windT-=dt;if(windT<=0){windT=rnd(3.4,5.2);windBands.push({x:rnd(70,320),w:rnd(70,105),y:-560,h:rnd(420,620)});seeDex('wind');}
  if(inWind){P.wind=Math.min(100,P.wind+26*dt);addCombo(0);G.comboT=Math.max(G.comboT,1.2);
   if(Math.random()<dt*9){addScore(18,P.x+rnd(-24,24),P.y-56,'🌬️');SFX.play('graze');}
   FX.burst(P.x+rnd(-26,26),P.y+34,1,'rgba(255,255,255,.8)',60,.5,4,0);}
  P.boost=Math.max(0,P.boost-dt);
  if(inp.pressed.c&&P.wind>=30&&P.boost<=0){P.wind-=30;P.boost=1.5*(1+0.4*(G.up.sail||0));G.ifr=Math.max(G.ifr,P.boost);
   SFX.play('roll');FX.ring(P.x,P.y,'#aee9ff',90);toast('🌬️ 돛 전개 돌진!');}
  const spd=scrollSpd();
  function scrollSpd(){return (150+z*12)*(inWind?1.75*(1+0.25*(G.up.sail||0)):1)*(P.boost>0?2.1:1);}
  G.scroll+=spd*dt;
  if(!bossEnt)distLeft-=spd*dt*.62;
  if(distLeft<=0&&!bossEnt)this.spawnBoss();
  P.coolL=Math.max(0,P.coolL-dt);P.coolR=Math.max(0,P.coolR-dt);P.flash=Math.max(0,P.flash-dt);
  P.grazeCd=Math.max(0,P.grazeCd-dt);
  if(inp.pressed.a)this.fireBroadside(-1);
  if(inp.pressed.b)this.fireBroadside(1);
  /* 선원 자동사격 */
  if(G.up.crew){crewT-=dt;if(crewT<=0){crewT=.55;let best=null,bd=1e9;
   for(const e of enemies){const d=dist(P.x,P.y,e.x,e.y);if(d<bd){bd=d;best=e;}}
   if(best&&bd<330){const a=Math.atan2(best.y-P.y,best.x-P.x);
    balls.push({x:P.x,y:P.y-30,vx:Math.cos(a)*520,vy:Math.sin(a)*520,dmg:7*G.up.crew,crew:1});SFX.play('shoot');}}}
  /* 스폰: 구역이 깊을수록 강한 적 */
  spawnT-=dt;
  if(spawnT<=0&&!bossEnt){spawnT=Math.max(.85,2.1-z*.2-(G.endless?.35:0))*rnd(.75,1.2);
   const pool=['sloop','sloop','brig'];if(z>=1)pool.push('fireship','brig');if(z>=2)pool.push('galleon');if(z>=3)pool.push('fireship','galleon');
   this.spawnEnemy(pool[irnd(0,pool.length-1)]);}
  propT-=dt;
  if(propT<=0){propT=rnd(.5,1.1);const r=Math.random();
   if(r<.34)props.push({kind:'reef',x:rnd(36,354),y:-50,seed:rnd(1,99),grazed:false}); 
   else if(r<.5)props.push({kind:'island',x:Math.random()<.5?rnd(-30,30):rnd(360,420),y:-90,w:rnd(52,86)});
   else if(r<.72)pickups.push({x:rnd(44,346),y:-40,r:17,t:rnd(0,6)});
   else props.push({kind:'cloud',x:rnd(0,390),y:-50,s:rnd(.7,1.5),v:rnd(8,26)});}
  /* 적 AI */
  for(const e of enemies){const t=ETYPES86[e.type];e.flash=Math.max(0,e.flash-dt);e.phase+=dt;
   e.y+=(t.sp+spd*.55)*dt;
   if(e.type==='sloop')e.x+=Math.sin(e.phase*2.6)*95*dt;
   if(e.type==='fireship'){e.x+=clamp(P.x-e.x,-1,1)*72*dt;
    if(dist(e.x,e.y,P.x,P.y)<62&&!e.dead){e.dead=true;FX.burst(e.x,e.y,46,'#ff6a2a',330,.8,8,200);SFX.play('boom');FX.kick(13);
     if(hurtPlayer(20))P.flash=.3;addScore(80,e.x,e.y,'자폭 회피 실패');}}
   if(e.type==='brig'||e.type==='galleon'){e.shootT-=dt;
    if(e.shootT<=0&&e.y>30&&e.y<P.y-60){e.shootT=e.type==='galleon'?2.2:2.8;
     const a=Math.atan2(P.y-e.y,P.x-e.x),n=e.type==='galleon'?3:1;
     for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*.17;eballs.push({x:e.x,y:e.y+30,vx:Math.cos(aa)*215,vy:Math.sin(aa)*215,r:7,grazed:false});}
     SFX.play('cannon');}}
   e.x=clamp(e.x,36,W-36);e.tilt=Math.sin(e.phase*2)*.05;
   /* 충돌 & 그레이즈 */
   const d=dist(e.x,e.y,P.x,P.y);
   if(d<t.r+30&&!e.dead){if(P.boost>0){this.damageEnemy(e,999);addScore(200,e.x,e.y,'💥 충각!');}
    else if(hurtPlayer(14)){P.flash=.3;e.y-=70;}}
   else if(d<t.r+58&&!e.grazed&&e.y>P.y-20){e.grazed=true;this.graze(e.x,e.y);}
   if(e.y>H+80)e.dead=true;}
  enemies=enemies.filter(e=>!e.dead);
  /* 보스 AI: 3페이즈 */
  if(bossEnt){const b=bossEnt;b.t+=dt;b.flash=Math.max(0,b.flash-dt);
   const frac=b.hp/b.max;b.phase=frac>.66?1:frac>.33?2:3;
   if(b.y<150)b.y+=62*dt;else b.y=150+Math.sin(b.t*.9)*26;
   b.x=195+Math.sin(b.t*(b.phase===3?.85:.5))*118;b.tilt=Math.cos(b.t*.6)*.06;
   b.shootT-=dt;
   if(b.shootT<=0&&b.y>60){b.shootT=b.phase===3?1.15:1.7;
    const n=b.phase===1?3:5,a=Math.atan2(P.y-b.y,P.x-b.x);
    for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*.15;eballs.push({x:b.x,y:b.y+44,vx:Math.cos(aa)*232,vy:Math.sin(aa)*232,r:8,grazed:false});}
    SFX.play('cannon');FX.kick(4);}
   b.summonT-=dt;
   if(b.summonT<=0){b.summonT=b.phase===3?4.2:6;
    if(b.phase>=2){this.spawnEnemy(b.phase===3?'fireship':'sloop',b.x-90,b.y+30);this.spawnEnemy(b.phase===3?'fireship':'sloop',b.x+90,b.y+30);
     toast(b.phase===3?'🔥 화공선 파도!':'⛵ 호위선 소환!');}}
   if(dist(b.x,b.y,P.x,P.y)<86&&hurtPlayer(18))P.flash=.3;}
  /* 포탄 */
  for(const bl of balls){bl.x+=bl.vx*dt;bl.y+=bl.vy*dt+spd*.12*dt;
   const targets=bossEnt?[bossEnt].concat(enemies):enemies;
   for(const e of targets){const r=e.type==='boss'?64:ETYPES86[e.type].r+8;
    if(!bl.dead&&dist(bl.x,bl.y,e.x,e.y)<r){bl.dead=true;this.damageEnemy(e,bl.dmg,bl.perfect);
     FX.sparks(bl.x,bl.y,bl.perfect?16:8,'#ffd23f');SFX.play(bl.perfect?'crit':'hit');FX.hit(bl.perfect?.045:.02);}}}
  balls=balls.filter(b=>!b.dead&&b.x>-30&&b.x<W+30&&b.y>-40&&b.y<H+40);
  for(const bl of eballs){bl.x+=bl.vx*dt;bl.y+=bl.vy*dt;
   const d=dist(bl.x,bl.y,P.x,P.y);
   if(d<30){bl.dead=true;if(P.boost<=0&&hurtPlayer(11))P.flash=.3;}
   else if(d<56&&!bl.grazed){bl.grazed=true;this.graze(bl.x,bl.y);}}
  eballs=eballs.filter(b=>!b.dead&&b.y<H+30&&b.x>-30&&b.x<W+30);
  /* 소품/픽업 */
  for(const p of props){p.y+=(p.kind==='cloud'?spd*.25+p.v:spd)*dt;
   if(p.kind==='reef'){const d=dist(p.x,p.y,P.x,P.y);seeDex('reef');
    if(d<52){if(P.boost<=0&&hurtPlayer(13)){P.flash=.3;P.x+=P.x<p.x?-46:46;}}
    else if(d<84&&!p.grazed&&p.y>P.y-14){p.grazed=true;this.graze(p.x,p.y);}}}
  props=props.filter(p=>p.y<H+120);
  for(const p of pickups){p.t+=dt;p.y+=spd*.82*dt;
   if(G.up.magnet&&dist(p.x,p.y,P.x,P.y)<150){p.x+=clamp(P.x-p.x,-1,1)*260*dt;p.y+=clamp(P.y-p.y,-1,1)*260*dt;}
   if(dist(p.x,p.y,P.x,P.y)<(G.up.magnet?52:42)){p.dead=true;seeDex('barrel');addCombo(2);
    addScore(90,p.x,p.y-24,'⭐');gainCurrency(6,p.x,p.y);P.wind=Math.min(100,P.wind+9);
    SFX.play('coin');FX.burst(p.x,p.y,14,'#ffd23f',170,.55,4,160);}}
  pickups=pickups.filter(p=>!p.dead&&p.y<H+50);
  if(P.boost>0&&Math.random()<dt*40)FX.ghost(P.x,P.y,c=>{c.globalAlpha=.5;window.GameSprites.ship(c,'player',.92,P.tilt,0,1);});
 },
 graze(x,y){if(P.grazeCd>0)return;P.grazeCd=.35;addCombo(2);P.wind=Math.min(100,P.wind+7);
  addScore(60,x,y-20,'아슬!');SFX.play('graze');FX.sparks(x,y,7,'#aee9ff');},
 draw(c){const pal=zonePal||ZONES86[0],t=G.time;
  /* 바다 그라데이션 + 목판화 파도선 */
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,pal.sky);g.addColorStop(.16,pal.sea);g.addColorStop(1,pal.deep);
  c.fillStyle=g;c.fillRect(0,0,W,H);
  ell(c,332,66,30,30,'rgba(255,240,190,.95)');ell(c,332,66,44,44,'rgba(255,240,190,.25)');
  c.strokeStyle='rgba(255,255,255,.30)';c.lineWidth=2.2;c.lineCap='round';
  for(let row=0;row<16;row++){const y=((row*56+G.scroll*1.0)%(H+56))-28;
   for(let i=0;i<4;i++){const x=((i*118+row*47)%(W+80))-40;
    c.beginPath();c.arc(x,y,17,Math.PI*1.08,Math.PI*1.72);c.stroke();
    c.beginPath();c.arc(x+24,y+7,12,Math.PI*1.1,Math.PI*1.7);c.stroke();}}
  c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=5;
  for(let row=0;row<8;row++){const y=((row*112+G.scroll*.55)%(H+112))-56;
   c.beginPath();c.moveTo(0,y);c.bezierCurveTo(120,y-18,270,y+18,W,y-8);c.stroke();}
  /* 바람띠 */
  for(const wb of windBands){const wg=c.createLinearGradient(wb.x-wb.w/2,0,wb.x+wb.w/2,0);
   wg.addColorStop(0,'rgba(255,255,255,0)');wg.addColorStop(.5,'rgba(255,255,255,.34)');wg.addColorStop(1,'rgba(255,255,255,0)');
   c.fillStyle=wg;c.fillRect(wb.x-wb.w/2,wb.y,wb.w,wb.h);
   c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.6;
   for(let i=0;i<6;i++){const yy=wb.y+((i*97+t*330)%Math.max(60,wb.h));
    c.beginPath();c.moveTo(wb.x-24,yy);c.quadraticCurveTo(wb.x,yy+16,wb.x+24,yy);c.stroke();}
   c.fillStyle='rgba(255,255,255,.9)';c.font='900 15px sans-serif';c.textAlign='center';
   if(wb.y+30>0&&wb.y<H)c.fillText('🌬️ 바람!',wb.x,clamp(wb.y+34,96,H-120));}
  for(const p of props)if(p.kind==='island'){c.save();c.translate(p.x,p.y);window.GameSprites.island(c,p.w,pal);c.restore();}
  for(const p of pickups){c.save();c.translate(p.x,p.y);window.GameSprites.barrel(c,Math.sin(p.t*4)*3);c.restore();}
  for(const p of props)if(p.kind==='reef'){c.save();c.translate(p.x,p.y);window.GameSprites.reef(c,1,p.seed);c.restore();}
  /* 적선 */
  for(const e of enemies){c.save();c.translate(e.x,e.y);c.rotate(Math.PI);
   window.GameSprites.ship(c,e.type,e.type==='galleon'?1.18:.94,e.tilt,e.flash,.55);c.restore();
   if(e.hp<e.max){c.fillStyle='#000a';c.fillRect(e.x-26,e.y-58,52,6);
    c.fillStyle='#ff5a5a';c.fillRect(e.x-25,e.y-57,50*clamp(e.hp/e.max,0,1),4);}
   /* 완벽한 현측포 각 표시 */
   if(Math.abs(e.y-P.y)<52&&Math.abs(e.x-P.x)<215){c.strokeStyle='rgba(255,210,63,'+(0.6+0.4*Math.sin(t*14))+')';
    c.lineWidth=3;c.setLineDash([7,6]);c.beginPath();c.moveTo(P.x,P.y);c.lineTo(e.x,e.y);c.stroke();c.setLineDash([]);
    c.fillStyle='#ffd23f';c.font='900 14px sans-serif';c.textAlign='center';c.fillText('지금 쏴!',e.x,e.y-66);}}
  if(bossEnt){c.save();c.translate(bossEnt.x,bossEnt.y);c.rotate(Math.PI);
   window.GameSprites.ship(c,'boss',1.85,bossEnt.tilt,bossEnt.flash,.8);c.restore();
   c.fillStyle='#ff3355';c.font='900 14px sans-serif';c.textAlign='center';
   c.fillText('페이즈 '+bossEnt.phase,bossEnt.x,bossEnt.y-104);}
  /* 플레이어 */
  if(!(G.ifr>0&&P.boost<=0&&Math.floor(t*16)%2===0)){c.save();c.translate(P.x,P.y+Math.sin(t*3.2)*2.4);
   window.GameSprites.ship(c,'player',1,P.tilt,P.flash,clamp(.45+P.wind/130+(P.boost>0?.5:0),0,1.25));c.restore();}
  /* 쿨다운 게이지 */
  for(const [side,cool] of [[-1,P.coolL],[1,P.coolR]]){const x=P.x+side*52,y=P.y+40;
   c.fillStyle='#000a';rr(c,x-17,y-5,34,9,4);c.fill();
   c.fillStyle=cool<=0?'#ffd23f':'#8a93a8';rr(c,x-16,y-4,32*(cool<=0?1:1-cool/.85),7,3);c.fill();
   c.fillStyle='#fff';c.font='900 10px sans-serif';c.textAlign='center';c.fillText(side<0?'좌현':'우현',x,y+17);}
  /* 바람 게이지 */
  c.fillStyle='#000a';rr(c,P.x-42,P.y+64,84,10,5);c.fill();
  c.fillStyle=P.wind>=30?'#aee9ff':'#5a7a9a';rr(c,P.x-41,P.y+65,82*P.wind/100,8,4);c.fill();
  c.fillStyle='#fff';c.font='800 10px sans-serif';c.textAlign='center';c.fillText('바람 게이지'+(P.wind>=30?' (돛전개 가능!)':''),P.x,P.y+88);
  for(const b of balls){ell(c,b.x,b.y,b.perfect?7:5.5,b.perfect?7:5.5,b.perfect?'#ffd23f':'#2b2b33');
   ell(c,b.x-2,b.y-2,2,2,'rgba(255,255,255,.8)');}
  for(const b of eballs){ell(c,b.x,b.y,b.r,b.r,'#ff5a3c');ell(c,b.x,b.y,b.r*.55,b.r*.55,'#ffd23f');}
  for(const p of props)if(p.kind==='cloud'){c.save();c.translate(p.x,p.y);window.GameSprites.cloud(c,p.s,.5);c.restore();}
  /* 진행 바 */
  if(!bossEnt){c.fillStyle='#0009';rr(c,70,86,250,9,5);c.fill();
   const frac=clamp(1-distLeft/(ZONES86[G.zone].goal*(G.endless?1.25:1)),0,1);
   c.fillStyle=pal.acc;rr(c,71,87,248*frac,7,4);c.fill();
   c.font='13px sans-serif';c.fillText('⛵',70+250*frac,84);c.fillText('☠️',326,84);}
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
 ship(c,type,s,tilt,flash,sail){c.save();c.scale(s,s);c.rotate(tilt||0);
  const hull={player:'#7a4a22',sloop:'#5d6b7a',brig:'#6b4a5a',galleon:'#4a3a6b',fireship:'#8a2a1a',boss:'#2c2140'}[type]||'#666';
  const trim={player:'#ffb703',sloop:'#cfd8dc',brig:'#ff8fa3',galleon:'#c9a7ff',fireship:'#ffcf3f',boss:'#ff3355'}[type]||'#fff';
  shadow(c,0,44,40);
  c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(0,48,34,7,0,0,TAU);c.fill();
  /* 선체: 목판 질감 + 음영 */
  const hg=c.createLinearGradient(-36,0,36,0);hg.addColorStop(0,hull);hg.addColorStop(.5,'#a9743c');hg.addColorStop(1,hull);
  c.fillStyle=flash>0?'#fff':hg;c.strokeStyle='rgba(20,10,0,.8)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(0,-52);c.quadraticCurveTo(34,-30,32,18);c.quadraticCurveTo(30,42,12,50);c.lineTo(-12,50);
  c.quadraticCurveTo(-30,42,-32,18);c.quadraticCurveTo(-34,-30,0,-52);c.fill();c.stroke();
  c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=1.4;
  for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*11,-38+Math.abs(i)*7);c.quadraticCurveTo(i*13,0,i*9,44);c.stroke();}
  c.fillStyle=trim;c.fillRect(-31,10,62,5);c.fillRect(-26,30,52,4);
  /* 대포 구멍 */
  c.fillStyle='#14100c';for(let i=0;i<3;i++){ell(c,-29,-6+i*15,4.5,4.5,'#14100c');ell(c,29,-6+i*15,4.5,4.5,'#14100c');
   c.fillStyle='#3a3f4a';c.fillRect(-36,-8+i*15,8,4);c.fillRect(28,-8+i*15,8,4);c.fillStyle='#14100c';}
  /* 갑판 + 선원 */
  ell(c,0,4,22,34,'#c99a5b');c.strokeStyle='rgba(90,50,10,.5)';c.lineWidth=1.2;
  for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*6,-26);c.lineTo(i*6,34);c.stroke();}
  if(type==='player'||type==='boss'){face(c,0,22,9,'#f2c49b',type==='boss'?'angry':'smile');
   c.fillStyle=type==='boss'?'#1c1030':'#20304a';c.beginPath();c.arc(0,17,11,Math.PI,TAU);c.fill();
   c.fillRect(-14,15,28,4);ell(c,0,10,4,4,trim);
   if(type==='boss'){c.fillStyle='#fff';c.font='900 9px sans-serif';c.textAlign='center';c.fillText('☠',0,20);}}
  else{face(c,-9,20,6.5,'#e8b088','angry');face(c,10,26,6.5,'#c98a5e','smile');
   c.fillStyle='#8a2a2a';c.fillRect(-16,11,14,4);c.fillStyle='#2a5a8a';c.fillRect(3,17,14,4);}
  /* 돛대 + 돛 (바람에 부풂) */
  const billow=(sail===undefined?.6:sail)*10;
  limb(c,0,-44,0,16,4.5,'#4a2c12');
  const sg=c.createLinearGradient(-26,0,26,0);sg.addColorStop(0,'#e8dcc0');sg.addColorStop(.5,'#fff8e8');sg.addColorStop(1,'#d8c8a4');
  c.fillStyle=flash>0?'#fff':sg;c.strokeStyle='rgba(60,40,10,.7)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(-25,-34);c.quadraticCurveTo(0,-40-billow*.4,25,-34);
  c.quadraticCurveTo(20+billow,-12,14,-2);c.quadraticCurveTo(0,-8-billow*.5,-14,-2);
  c.quadraticCurveTo(-20-billow,-12,-25,-34);c.fill();c.stroke();
  c.strokeStyle='rgba(120,90,40,.45)';c.lineWidth=1;
  for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*9,-35);c.quadraticCurveTo(i*10,-18,i*6,-4);c.stroke();}
  c.fillStyle=type==='player'?'#20304a':type==='boss'?'#c00':'#5a3a2a';
  c.font='900 17px sans-serif';c.textAlign='center';c.fillText(type==='fireship'?'🔥':'☠',0,-13);
  /* 깃발 */
  c.fillStyle=trim;c.beginPath();c.moveTo(0,-44);c.quadraticCurveTo(13,-46,19,-41);c.quadraticCurveTo(11,-38,0,-38);c.fill();
  if(type==='fireship'){for(let i=0;i<5;i++){ell(c,rnd(-20,20),rnd(-6,34),rnd(4,9),rnd(7,13),'rgba(255,'+irnd(90,170)+',30,.8)');}}
  if(type==='boss'){c.fillStyle='#ff3355';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-30+i*20,-30);c.lineTo(-20+i*20,-46);c.lineTo(-10+i*20,-30);c.fill();}}
  c.restore();},
 reef(c,s,seed){c.save();c.scale(s,s);shadow(c,0,16,30);
  const cols=['#5a6470','#6e7a86','#454e59'];
  for(let i=0;i<5;i++){const x=-24+i*12,y=8-((seed*(i+3))%17);c.fillStyle=cols[i%3];c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=1.6;
   c.beginPath();c.moveTo(x-11,16);c.lineTo(x-4,y-16);c.lineTo(x+5,y-22);c.lineTo(x+12,16);c.closePath();c.fill();c.stroke();
   c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(x-4,y-16);c.lineTo(x+5,y-22);c.lineTo(x+6,y-8);c.closePath();c.fill();}
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.4;c.beginPath();c.ellipse(0,17,34,7,0,0,TAU);c.stroke();c.restore();},
 barrel(c,bob){c.save();c.translate(0,bob||0);shadow(c,0,15,17);
  const g=c.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#7a4a1e');g.addColorStop(.5,'#c98a3f');g.addColorStop(1,'#7a4a1e');
  c.fillStyle=g;c.strokeStyle='rgba(40,20,0,.8)';c.lineWidth=2;rr(c,-14,-16,28,32,7);c.fill();c.stroke();
  c.fillStyle='#3a3f4a';c.fillRect(-14,-9,28,4);c.fillRect(-14,7,28,4);
  c.fillStyle='#ffd23f';c.font='900 15px sans-serif';c.textAlign='center';c.fillText('★',0,4);c.restore();},
 island(c,w,pal){c.save();ell(c,0,10,w,w*.2,'rgba(0,0,0,.25)');
  ell(c,0,0,w,w*.3,pal.sand);ell(c,0,-6,w*.72,w*.24,'#3f9e57');ell(c,-w*.3,-12,w*.4,w*.18,'#57bd6e');
  for(let i=0;i<3;i++){const x=(i-1)*w*.42;limb(c,x,-10,x+7,-34,4,'#6b4a22');
   c.strokeStyle='#2e8b47';c.lineWidth=3.4;c.lineCap='round';
   for(let j=0;j<5;j++){const a=-Math.PI*.15-j*.42;c.beginPath();c.moveTo(x+7,-34);
    c.quadraticCurveTo(x+7+Math.cos(a)*20,-34+Math.sin(a)*14,x+7+Math.cos(a)*30,-34+Math.sin(a)*20+9);c.stroke();}}
  c.restore();},
 cloud(c,s,alpha){c.save();c.scale(s,s);c.globalAlpha=alpha;
  ell(c,0,0,34,15,'#fff');ell(c,-24,4,22,11,'#fff');ell(c,24,4,24,12,'#fff');ell(c,2,-9,24,14,'#fff');
  ell(c,0,7,32,10,'rgba(160,180,210,.5)');c.restore();}
};
try{window.GameSprites.__cfg=GAME;}catch(e){}
})();
