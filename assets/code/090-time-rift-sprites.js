/* POINT STUDIO 뮤즈 #090 시간의 균열 ULTRA — 공용 에셋 추출본
 * 원본: games/090-time-rift-ultra.html (동작·파일명 유지, 원본 무수정)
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

const ZONES90=[
 {name:'1시대 · 원시의 새벽',short:'원시',a:{sky:'#f7c98a',sky2:'#e87a4a',far:'#b85e34',mid:'#8a4226',ground:'#6e3a22',top:'#d9a75f',acc:'#37d0c4',prop:'🌋'},
  b:{sky:'#2c2c54',sky2:'#171733',far:'#3a3a6e',mid:'#2c2c52',ground:'#33334e',top:'#6e7ab8',acc:'#ff5a8a',prop:'🌙'},len:2500},
 {name:'2시대 · 중세의 황혼',short:'중세',a:{sky:'#f2b88a',sky2:'#c96e4a',far:'#8a5a6e',mid:'#6e4256',ground:'#54404e',top:'#c9a0a8',acc:'#37d0c4',prop:'🏰'},
  b:{sky:'#1e2c42',sky2:'#101a2c',far:'#2c4258',mid:'#22344a',ground:'#2c3644',top:'#7a93b8',acc:'#ff5a8a',prop:'🕯️'},len:2900},
 {name:'3시대 · 현대의 균열',short:'현대',a:{sky:'#a8d8f0',sky2:'#e8f2fa',far:'#7a93b8',mid:'#5a7296',ground:'#46586e',top:'#a8bfd8',acc:'#37d0c4',prop:'🏙️'},
  b:{sky:'#2c1e42',sky2:'#17102c',far:'#463266',mid:'#362652',ground:'#322848',top:'#8a6eb8',acc:'#ff5a8a',prop:'🌃'},len:3300},
 {name:'4시대 · 미래의 종말',short:'미래',a:{sky:'#8ae8dc',sky2:'#e2fbf6',far:'#4a9e94',mid:'#367a72',ground:'#2c5e58',top:'#8ad8cc',acc:'#37d0c4',prop:'🛸'},
  b:{sky:'#33182c',sky2:'#1a0d1c',far:'#54263e',mid:'#421e32',ground:'#3a2030',top:'#b85a7a',acc:'#ff5a8a',prop:'☄️'},len:3800}];
const ET90={gear:{hp:52,score:220,cur:8},wraith:{hp:34,score:260,cur:10},turret:{hp:78,score:360,cur:14},mirror:{hp:88,score:520,cur:20}};
const GAME={
 meta:{title:'시간의 균열 ULTRA',icon:'⏳',sub:'#090 · 시간 되감기 플랫포머 / 되감기·시대 교체·잔상',
  fun:'죽을 위기엔 시간을 되감아 탈출하고, 놓는 순간 카운터 폭발 — 잔상이 함께 싸운다!',
  how:['◀ ▶ 이동 · 점프(Shift) · 베기(J)','되감기(K) 꾹: 지나온 길로 역행 (무적) · 놓으면 되감은 만큼 카운터 폭발','시대 교체(시대 버튼): 발판·적·풍경이 과거↔미래로 바뀐다. 공중 교체로 착지!','시간 파편을 먹으면 게이지 충전. 게이지 가득이면 죽음도 1회 되감는다','4시대 12구역 감각의 긴 여정 · 크로노스 보스 · 균열 무한 러시'],
  currency:'⏳',saveKey:'point.090.time-rift.v1',baseHp:100,
  zones:ZONES90,
  buttons:[{id:'left',label:'◀',side:'L'},{id:'right',label:'▶',side:'L'},{id:'era',label:'시대교체',side:'L'},
   {id:'a',label:'베기',side:'R'},{id:'b',label:'되감기',side:'R'},{id:'c',label:'점프',side:'R',big:1}],
  bgm:{bpm:118,roots:[330,262,294,247],bass:[0,-1,12,-1,0,-1,10,-1,0,-1,12,-1,15,12,10,7],
   melody:[12,15,-1,19,-1,15,12,-1,17,-1,15,12,-1,10,-1,-1,12,15,-1,19,22,-1,19,15,17,15,12,10,7,-1,-1,-1],
   arp:[0,12,19,12,7,12,19,12],bassWave:'square',melWave:'sawtooth',perc:'shaker'},
  dex:[{id:'gear',icon:'⚙️',name:'톱니 병사',desc:'태엽으로 움직이는 보병. 베면 톱니가 튄다.'},
   {id:'wraith',icon:'👻',name:'모래 망령',desc:'날아다니며 다가온다. 되감기 카운터에 약하다.'},
   {id:'turret',icon:'🕰️',name:'시간 포탑',desc:'시계 문자판이 붉어지면 시간탄 발사.'},
   {id:'mirror',icon:'🪞',name:'거울 기사',desc:'시대를 바꿀 때마다 반대편에서 나타난다.'},
   {id:'boss90',icon:'◷',name:'크로노스',desc:'시계바늘 탄막·시대 강제 교체·소환.'},
   {id:'shard',icon:'◆',name:'시간 파편',desc:'되감기 게이지를 채운다.'},
   {id:'echo',icon:'👤',name:'잔상',desc:'되감기를 놓으면 남아서 함께 벤다.'},
   {id:'era',icon:'◐',name:'시대 교체',desc:'과거 발판과 미래 발판이 번갈아 실체화된다.'}],
  upgrades:[
   {id:'blade',icon:'🗡️',name:'시간 검 강화',desc:'베기·카운터 피해 +40%.'},
   {id:'gauge',icon:'⏳',name:'모래시계 확장',desc:'되감기 게이지 최대 +50, 재생 증가.',max:2},
   {id:'echo',icon:'👤',name:'잔상 군단',desc:'잔상이 더 오래, 더 세게 싸운다.',max:2},
   {id:'boots',icon:'🥾',name:'이단 점프',desc:'공중에서 한 번 더 점프.',max:1},
   {id:'heart',icon:'❤️',name:'불멸의 심장',desc:'최대 HP +30, 즉시 회복.'},
   {id:'swap',icon:'◐',name:'시대 공명',desc:'시대 교체 시 충격파로 주변 적을 민다.',max:1},
   {id:'greedy',icon:'◆',name:'시간 수집가',desc:'파편·처치 보상 +60%.'}]},
 resetRun(){gauge=70;},
 onLethal(){if(deathSave&&gauge>=this.maxGauge()*.92){deathSave=false;G.hp=Math.round(G.maxHp*.45);gauge=0;G.ifr=2;
   P90.x=checkpoint90;P90.y=470;P90.vx=P90.vy=0;history90.length=0;
   FX.doFlash('#37d0c4',.4);FX.slowmo=.45;SFX.play('rewind');toast('⏪ 죽음을 되감았다!');return true;}return false;},
 applyUpgrade(id){if(id==='heart'){G.maxHp+=30;G.hp=Math.min(G.maxHp,G.hp+30);}},
 maxGauge(){return 100+50*(G.up.gauge||0);},
 init(z,endless){zone90=ZONES90[z];plats90=[];enemies90=[];shards=[];shots90=[];echoes=[];history90=[];boss90=null;spawnedBoss90=false;
  levelLen90=ZONES90[z].len*(endless?1.2:1);camX90=0;checkpoint90=80;era=0;deathSave=true;rewinding=false;
  gauge=Math.max(gauge,70);
  Object.assign(P90,{x:80,y:520,vx:0,vy:0,face:1,flash:0});
  /* 첫 30초 훅: 과거엔 없는 발판 → 시대 교체 유도 + 톱니 병사 */
  plats90.push({x:-80,y:620,w:320,h:180,era:-1});
  plats90.push({x:330,y:560,w:170,h:26,era:1});
  plats90.push({x:580,y:620,w:340,h:180,era:-1});
  for(let i=0;i<4;i++)shards.push({x:360+i*44,y:500-Math.sin(i/3*Math.PI)*36,r:15,t:rnd(0,6),era:1});
  this.spawn('gear',760,580);
  let x=1010;
  const pool=['gear','wraith'];if(z>=1)pool.push('turret');if(z>=2)pool.push('mirror');if(z>=3)pool.push('mirror','wraith');
  while(x<levelLen90-620){const w=rnd(220,390),y=rnd(500,640),pe=Math.random()<.42?irnd(0,1):-1;
   plats90.push({x,y,w,h:800-y,era:pe});
   if(pe>=0)plats90.push({x:x+rnd(20,90),y:y-rnd(120,165),w:rnd(110,160),h:22,era:1-pe,float:1});
   if(Math.random()<.8){const n=irnd(3,5);for(let i=0;i<n;i++)shards.push({x:x+50+i*44,y:y-92-Math.sin(i/(n-1)*Math.PI)*42,r:15,t:rnd(0,6),era:pe});}
   const ne=irnd(1,2)+(z>=2?1:0);
   for(let i=0;i<ne;i++)this.spawn(pool[irnd(0,pool.length-1)],x+rnd(70,w-60),y-42);
   x+=w+rnd(92,188);}
  plats90.push({x:levelLen90-560,y:620,w:780,h:180,era:-1,arena:1});
  toast('◐ 발판이 없으면 시대교체!');},
 spawn(type,x,y){const sc=1+G.zone*.26+(G.endless?.55:0);
  enemies90.push({type,x,y,baseY:y,hp:ET90[type].hp*sc,max:ET90[type].hp*sc,t:rnd(0,6),flash:0,shootT:rnd(1,2),dir:-1,dashT:rnd(1.4,2.4)});
  seeDex(type);},
 devBoss(){P90.x=levelLen90-430;P90.y=520;P90.vx=P90.vy=0;camX90=P90.x-140;},
 spawnBoss(){const sc=1+G.zone*.4+(G.endless?.9:0);
  boss90={type:'boss90',x:levelLen90-190,y:516,hp:980*sc,max:980*sc,t:0,flash:0,phase:1,atkT:1.7,summonT:5.5,swapT:6};
  seeDex('boss90');setBoss('크로노스 — '+zone90.short,boss90.hp);toast('◷ 시간의 지배자 크로노스!');},
 damage(e,dmg){e.hp-=dmg;e.flash=.13;addCombo(1);
  if(e===boss90)bossHp(e.hp);
  if(e.hp<=0&&!e.dead){e.dead=true;G.kills++;gainXP(e===boss90?20:2);SFX.play('boom');FX.hit(.055);FX.kick(7);
   FX.burst(e.x,e.y-12,34,era?'#ff5a8a':'#37d0c4',290,.85,6,300);FX.ring(e.x,e.y-12,'#ffd23f',e===boss90?190:84);
   gauge=Math.min(this.maxGauge(),gauge+9);
   if(e===boss90){addScore(5500,e.x,e.y-100,'👑 크로노스 붕괴!');gainCurrency(120,e.x,e.y);clearBoss();boss90=null;
    setTimeout(()=>{if(G.mode==='play')zoneCleared();},950);}
   else{addScore(ET90[e.type].score,e.x,e.y-50);
    gainCurrency(Math.round(ET90[e.type].cur*(1+.6*(G.up.greedy||0))),e.x,e.y);}}},
 swapEra(forced){era=1-era;seeDex('era');SFX.play('swap');FX.doFlash(era?'#ff5a8a':'#37d0c4',.16);
  FX.ring(P90.x,P90.y-14,era?'#ff5a8a':'#37d0c4',120);
  toast(era?'◑ 미래 시대':'◐ 과거 시대');
  if(G.up.swap||forced){for(const e of enemies90)if(dist(e.x,e.y,P90.x,P90.y)<190){
    e.x+=(e.x<P90.x?-1:1)*64;this.damage(e,16*(1+.4*(G.up.blade||0)));}}},
 hudExtra(){return boss90?'크로노스를 멈춰라!':'균열 심부까지 '+Math.max(0,Math.ceil((levelLen90-300-P90.x)/10))+'m · '+(era?'◑ 미래':'◐ 과거')+' · 게이지 '+Math.floor(gauge);},
 update(dt,inp){const P=P90;
  swapCd=Math.max(0,swapCd-dt);
  if(inp.pressed.era&&swapCd<=0){swapCd=.42;this.swapEra(false);addCombo(1);}
  gauge=Math.min(this.maxGauge(),gauge+(2.2+1.4*(G.up.gauge||0))*dt);
  /* 되감기 */
  const wantRewind=inp.held.b&&gauge>2&&history90.length>8;
  if(wantRewind){if(!rewinding){rewinding=true;rewindAmt=0;SFX.play('rewind');
    echoes.push({x:P.x,y:P.y,face:P.face,t:0,life:2.6+1.1*(G.up.echo||0),atkT:.3});seeDex('echo');}
   gauge-=30*dt;rewindAmt+=dt;G.ifr=Math.max(G.ifr,.2);
   const steps=Math.max(1,Math.round(dt*150));
   for(let i=0;i<steps&&history90.length;i++){const h=history90.pop();P.x=h.x;P.y=h.y;P.face=h.face;}
   P.vx=0;P.vy=0;
   if(Math.random()<dt*40)FX.ghost(P.x,P.y,c=>window.GameSprites.hero(c,{run:0,air:1,slash:0,t:G.time},P.face,0,era));
   FX.burst(P.x,P.y-14,2,era?'#ff5a8a':'#37d0c4',120,.4,3.6,0);}
  else{if(rewinding){rewinding=false;
    /* 카운터 폭발: 되감은 시간에 비례 */
    const power=clamp(rewindAmt,0,2.2);
    if(power>.35){const dmg=(34+power*56)*(1+.4*(G.up.blade||0)),rad=110+power*80;
     FX.ring(P.x,P.y-14,'#ffd23f',rad+40);FX.kick(8+power*5);FX.hit(.06);
     if(power>1.1){FX.slowmo=.3;SFX.play('crit');addScore(260,P.x,P.y-84,'⏪ 시간 카운터!');}
     else SFX.play('boom');
     addCombo(Math.round(power*4));
     const targets=boss90?enemies90.concat([boss90]):enemies90;
     for(const e of targets)if(dist(e.x,e.y,P.x,P.y)<rad)this.damage(e,dmg);}
    rewindAmt=0;}
   const move=(inp.held.right?1:0)-(inp.held.left?1:0);
   if(move)P.face=move;
   const accel=P.ground?2600:1550,max=P.ground?292:352;
   P.vx+=move*accel*dt;
   if(!move)P.vx*=Math.pow(P.ground?.0001:.35,dt);
   P.vx=clamp(P.vx,-max-240,max+240);
   P.vy=Math.min(P.vy+1680*dt,980);
   P.x+=P.vx*dt;P.y+=P.vy*dt;
   if(inp.pressed.c||inp.pressed.up){
    if(P.ground||P.coyote>0){P.vy=-668;P.ground=false;P.coyote=0;SFX.play('jump');
     FX.burst(P.x,P.y+28,8,'rgba(200,210,255,.8)',110,.4,4,60);}
    else if(G.up.boots&&P.jumps<1){P.jumps++;P.vy=-585;SFX.play('jump');FX.ring(P.x,P.y+26,'#37d0c4',46);}}
   history90.push({x:P.x,y:P.y,face:P.face});
   if(history90.length>360)history90.shift();}
  P.flash=Math.max(0,P.flash-dt);P.slash=Math.max(0,P.slash-dt);P.slashCd=Math.max(0,P.slashCd-dt);
  P.coyote=Math.max(0,P.coyote-dt);
  const wasGround=P.ground;P.ground=false;
  for(const pl of plats90){if(pl.era>=0&&pl.era!==era)continue;
   if(P.x>pl.x-14&&P.x<pl.x+pl.w+14){const feet=P.y+30;
    if(P.vy>=0&&feet>=pl.y&&feet<=pl.y+34+Math.max(0,P.vy)*dt){P.y=pl.y-30;P.vy=0;P.ground=true;}}}
  if(P.ground){if(!wasGround){P.jumps=0;FX.burst(P.x,P.y+28,7,'rgba(200,210,255,.7)',90,.35,3.6,40);}
   checkpoint90=Math.max(checkpoint90,Math.min(P.x,levelLen90-620));}
  else if(wasGround)P.coyote=.12;
  if(P.ground&&Math.abs(P.vx)>30)P.run+=dt*Math.abs(P.vx)*.055;
  P.x=clamp(P.x,26,levelLen90+120);
  if(P.y>H+90){this.fallHurt();}
  /* 죽음 되감기 */
  if(G.hp<=0&&deathSave&&gauge>=this.maxGauge()*.92&&G.mode==='play'){
   deathSave=false;G.hp=Math.round(G.maxHp*.45);gauge=0;G.ifr=2;
   P.x=checkpoint90;P.y=470;P.vx=P.vy=0;history90.length=0;
   FX.doFlash('#37d0c4',.4);FX.slowmo=.45;SFX.play('rewind');
   toast('⏪ 죽음을 되감았다!');}
  /* 베기 */
  if(inp.pressed.a&&P.slashCd<=0&&!rewinding){P.slash=.28;P.slashCd=.32;SFX.play('slash');
   const hx=P.x+P.face*52,hy=P.y-14;
   const targets=boss90?enemies90.concat([boss90]):enemies90;
   for(const e of targets)if(dist(hx,hy,e.x,e.y-14)<(e===boss90?112:64)){
    this.damage(e,27*(1+.4*(G.up.blade||0)));FX.sparks(e.x,e.y-20,12,era?'#ff5a8a':'#37d0c4');FX.hit(.04);
    if(e!==boss90)e.x+=P.face*24;}}
  /* 잔상 협공 */
  for(const ec of echoes){ec.t+=dt;ec.atkT-=dt;
   let target=null,bd=300;
   for(const e of enemies90){const d=dist(ec.x,ec.y,e.x,e.y);if(d<bd){bd=d;target=e;}}
   if(boss90&&dist(ec.x,ec.y,boss90.x,boss90.y)<bd)target=boss90;
   if(target){ec.face=target.x<ec.x?-1:1;
    ec.x+=clamp(target.x-ec.x,-1,1)*205*dt;
    ec.y+=clamp(target.y-ec.y,-1,1)*160*dt;
    if(ec.atkT<=0&&bd<86){ec.atkT=.62;ec.slash=.28;
     this.damage(target,(15+7*(G.up.echo||0))*(1+.4*(G.up.blade||0)));
     FX.sparks(target.x,target.y-18,9,'#aee9ff');SFX.play('slash');}}
   ec.slash=Math.max(0,(ec.slash||0)-dt);}
  echoes=echoes.filter(e=>e.t<e.life);
  if(!spawnedBoss90&&P.x>levelLen90-560){spawnedBoss90=true;this.spawnBoss();}
  for(const e of enemies90){e.t+=dt;e.flash=Math.max(0,e.flash-dt);
   if(Math.abs(e.x-P.x)>560)continue;
   if(e.type==='gear'){e.x+=clamp(P.x-e.x,-1,1)*72*dt;}
   else if(e.type==='wraith'){e.x+=clamp(P.x-e.x,-1,1)*104*dt;
    e.y=e.baseY+Math.sin(e.t*3.6)*30+clamp(P.y-24-e.y,-1,1)*40*dt;}
   else if(e.type==='turret'){e.shootT-=dt;e.charge=e.shootT<.55?1-e.shootT/.55:0;
    if(e.shootT<=0&&Math.abs(P.x-e.x)<440){e.shootT=rnd(2,2.8);
     const a=Math.atan2((P.y-14)-(e.y-30),P.x-e.x);
     shots90.push({x:e.x,y:e.y-30,vx:Math.cos(a)*272,vy:Math.sin(a)*272,r:8.5});SFX.play('shoot');}}
   else if(e.type==='mirror'){e.dashT-=dt;
    if(e.dashT<=0){e.dashT=rnd(1.7,2.5);e.dash=.34;e.dashDir=Math.sign(P.x-e.x)||1;SFX.play('swing');}
    if(e.dash>0){e.dash-=dt;e.x+=e.dashDir*430*dt;
     if(Math.random()<dt*34)FX.ghost(e.x,e.y,c=>window.GameSprites.mirror(c,e.t,0,era));}
    else e.x+=clamp(P.x-e.x,-1,1)*58*dt;}
   if(!rewinding&&dist(e.x,e.y-14,P.x,P.y)<44){
    if(hurtPlayer(e.type==='mirror'?17:13)){P.flash=.3;P.vx=(P.x<e.x?-1:1)*310;P.vy=-370;}}}
  enemies90=enemies90.filter(e=>!e.dead);
  if(boss90){const b=boss90;b.t+=dt;b.flash=Math.max(0,b.flash-dt);
   const frac=b.hp/b.max;b.phase=frac>.66?1:frac>.33?2:3;
   b.x+=clamp(P.x-b.x,-1,1)*(b.phase===3?52:32)*dt;
   b.x=clamp(b.x,levelLen90-520,levelLen90-90);
   b.atkT-=dt;
   if(b.atkT<=0){b.atkT=b.phase===3?1.6:2.3;
    const n=b.phase===1?3:6;
    for(let i=0;i<n;i++){const a=Math.atan2((P.y-14)-(b.y-70),P.x-b.x)+(i-(n-1)/2)*.19;
     shots90.push({x:b.x,y:b.y-70,vx:Math.cos(a)*262,vy:Math.sin(a)*262,r:9});}
    SFX.play('cannon');}
   b.swapT-=dt;
   if(b.swapT<=0&&b.phase>=2){b.swapT=b.phase===3?4.4:6.2;this.swapEra(true);
    toast('◷ 크로노스가 시대를 뒤집었다!');}
   b.summonT-=dt;
   if(b.summonT<=0&&b.phase>=2){b.summonT=7;
    this.spawn(b.phase===3?'mirror':'wraith',b.x-130,b.y-110);toast('크로노스가 파수꾼을 불렀다!');}
   if(!rewinding&&dist(b.x,b.y-30,P.x,P.y)<82){
    if(hurtPlayer(19)){P.flash=.3;P.vx=(P.x<b.x?-1:1)*390;P.vy=-430;}}}
  for(const s of shots90){s.x+=s.vx*dt;s.y+=s.vy*dt;
   if(!rewinding&&dist(s.x,s.y,P.x,P.y-10)<30){s.dead=true;if(hurtPlayer(12))P.flash=.3;}}
  shots90=shots90.filter(s=>!s.dead&&Math.abs(s.x-P.x)<720&&s.y<H+40);
  for(const s of shards){s.t+=dt;
   if(s.era>=0&&s.era!==era)continue;
   if(dist(s.x,s.y,P.x,P.y-8)<44){s.dead=true;seeDex('shard');addCombo(2);
    gauge=Math.min(this.maxGauge(),gauge+17);
    addScore(Math.round(85*(1+.6*(G.up.greedy||0))),s.x,s.y-26,'◆');
    gainCurrency(4,s.x,s.y);SFX.play('coin');
    FX.burst(s.x,s.y,13,era?'#ff5a8a':'#37d0c4',165,.55,4,100);}}
  shards=shards.filter(s=>!s.dead);
  camX90=lerp(camX90,clamp(P.x-150,0,Math.max(0,levelLen90-W+160)),1-Math.pow(.002,dt));
 },
 fallHurt(){const P=P90;
  if(gauge>=34){gauge-=34;P.x=checkpoint90;P.y=460;P.vx=P.vy=0;history90.length=0;
   FX.doFlash('#37d0c4',.3);SFX.play('rewind');toast('⏪ 추락을 되감았다! (게이지 -34)');}
  else{if(hurtPlayer(16))P.flash=.3;P.x=checkpoint90;P.y=460;P.vx=P.vy=0;history90.length=0;
   toast('균열에 떨어졌다!');}},
 draw(c){const z=zone90||ZONES90[0],pal=era?z.b:z.a,t=G.time,P=P90;
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,pal.sky);g.addColorStop(.62,pal.sky2);g.addColorStop(1,pal.mid);
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 분할 하프톤: 오른쪽 절반 도트 패턴 */
  c.fillStyle=era?'rgba(255,90,138,.20)':'rgba(55,208,196,.20)';
  for(let yy=8;yy<H;yy+=17)for(let xx=W/2+((yy/17|0)%2)*8;xx<W;xx+=17){
   const r=1.6+2.4*(xx/W);ell(c,xx,yy,r,r,c.fillStyle);}
  /* 거대 시계 + 시대 소품 */
  c.save();c.translate(306,128);c.globalAlpha=.5;
  ell(c,0,0,62,62,'rgba(255,255,255,.75)');c.strokeStyle=pal.acc;c.lineWidth=5;
  c.beginPath();c.arc(0,0,62,0,TAU);c.stroke();
  for(let i=0;i<12;i++){const a=i/12*TAU;limb(c,Math.cos(a)*50,Math.sin(a)*50,Math.cos(a)*58,Math.sin(a)*58,3.4,'#33335c');}
  limb(c,0,0,Math.cos(t*.7)*40,Math.sin(t*.7)*40,5,'#c0392b');
  limb(c,0,0,Math.cos(-t*.2)*50,Math.sin(-t*.2)*50,4,'#33335c');
  c.restore();c.globalAlpha=1;
  c.font='34px sans-serif';c.textAlign='center';
  for(let i=0;i<4;i++){const px=((i*211-camX90*.18)%(W+110)+(W+110))%(W+110)-55;
   c.globalAlpha=.55;c.fillText(pal.prop,px,240+(i%2)*120+Math.sin(t+i*2)*6);}
  c.globalAlpha=1;
  /* 원경 실루엣 (패럴랙스) */
  c.fillStyle=pal.far;
  for(let i=-1;i<4;i++){const bx=i*216-(camX90*.3%216);
   c.beginPath();c.moveTo(bx,580);c.lineTo(bx+54,420);c.lineTo(bx+92,500);c.lineTo(bx+140,396);c.lineTo(bx+216,580);c.closePath();c.fill();}
  c.fillStyle=pal.mid;
  for(let i=-1;i<5;i++){const bx=i*128-(camX90*.55%128);
   c.fillRect(bx,486,22,160);c.fillRect(bx-5,472,32,15);
   c.fillStyle=pal.acc;c.font='900 14px sans-serif';c.fillText(era?'◑':'◐',bx+11,540);c.fillStyle=pal.mid;}
  /* 글리치 슬라이스 */
  if(Math.random()<.16){const gy=rnd(90,650),gh=rnd(5,16);
   c.fillStyle=era?'rgba(55,208,196,.30)':'rgba(255,90,138,.30)';
   c.fillRect(rnd(-14,14),gy,W,gh);}
  c.save();c.translate(-camX90,0);
  /* 되감기 궤적 */
  if(history90.length>4){c.strokeStyle=era?'rgba(255,90,138,.55)':'rgba(55,208,196,.55)';
   c.lineWidth=2.6;c.setLineDash([5,7]);c.beginPath();
   history90.forEach((h,i)=>{if(i%4)return;if(i===0)c.moveTo(h.x,h.y-10);else c.lineTo(h.x,h.y-10);});
   c.stroke();c.setLineDash([]);}
  for(const pl of plats90){if(pl.x+pl.w<camX90-40||pl.x>camX90+W+40)continue;
   const active=pl.era<0||pl.era===era;
   c.globalAlpha=active?1:.22;
   const pg=c.createLinearGradient(0,pl.y,0,pl.y+Math.min(pl.h,190));
   pg.addColorStop(0,pal.top);pg.addColorStop(.18,pal.ground);pg.addColorStop(1,'rgba(12,10,28,.94)');
   c.fillStyle=pg;c.strokeStyle=pl.era>=0?pal.acc:'rgba(10,10,30,.85)';c.lineWidth=pl.era>=0?3:2.4;
   if(!active)c.setLineDash([8,7]);
   rr(c,pl.x,pl.y,pl.w,Math.min(pl.h,240),7);c.fill();c.stroke();c.setLineDash([]);
   c.fillStyle='rgba(255,255,255,.3)';c.fillRect(pl.x+3,pl.y+2,pl.w-6,4);
   if(pl.era>=0){c.fillStyle=pal.acc;c.font='900 15px sans-serif';c.textAlign='center';
    c.fillText(pl.era?'◑ 미래 발판':'◐ 과거 발판',pl.x+pl.w/2,pl.y+24);}
   c.globalAlpha=1;}
  for(const s of shards){if(s.x<camX90-40||s.x>camX90+W+40)continue;
   c.globalAlpha=(s.era<0||s.era===era)?1:.25;
   c.save();c.translate(s.x,s.y+Math.sin(s.t*3.6)*4);window.GameSprites.shard(c,s.t,era);c.restore();
   c.globalAlpha=1;}
  for(const e of enemies90){if(Math.abs(e.x-P.x)>560)continue;
   c.save();c.translate(e.x,e.y);
   if(e.type==='gear')window.GameSprites.gear(c,e.t,e.flash);
   else if(e.type==='wraith')window.GameSprites.wraith(c,e.t,e.flash);
   else if(e.type==='turret')window.GameSprites.turret(c,e.t,e.flash,e.charge||0);
   else window.GameSprites.mirror(c,e.t,e.flash,era);
   c.restore();
   if(e.hp<e.max){c.fillStyle='#000a';c.fillRect(e.x-24,e.y-62,48,6);
    c.fillStyle='#ff5a5a';c.fillRect(e.x-23,e.y-61,46*clamp(e.hp/e.max,0,1),4);}}
  if(boss90){c.save();c.translate(boss90.x,boss90.y);window.GameSprites.boss(c,boss90.t,boss90.flash,boss90.phase);c.restore();}
  for(const s of shots90){ell(c,s.x,s.y,12,12,'rgba(255,90,138,.4)');ell(c,s.x,s.y,7,7,'#ff5a8a');ell(c,s.x,s.y,3.2,3.2,'#fff');}
  /* 잔상 */
  for(const ec of echoes){c.save();c.globalAlpha=.48*clamp(ec.life-ec.t,0,1);c.translate(ec.x,ec.y);
   window.GameSprites.hero(c,{run:t*9,air:1,slash:ec.slash||0,t},ec.face,0,1-era);c.restore();}
  c.globalAlpha=1;
  if(P.slash>0){const k=1-P.slash/.28;
   c.strokeStyle=era?'rgba(255,90,138,.9)':'rgba(55,208,196,.9)';c.lineWidth=6;c.lineCap='round';
   c.beginPath();c.arc(P.x+P.face*14,P.y-16,54,P.face>0?-1.5+k*2.4:Math.PI+1.5-k*2.4,
    P.face>0?-0.7+k*2.4:Math.PI+0.7-k*2.4,P.face<0);c.stroke();}
  if(!(G.ifr>0&&!rewinding&&Math.floor(t*16)%2===0)){c.save();c.translate(P.x,P.y);
   if(rewinding)c.globalAlpha=.75;
   window.GameSprites.hero(c,{run:P.run,air:!P.ground,slash:P.slash,t},P.face,P.flash,era);c.restore();}
  c.globalAlpha=1;c.restore();
  /* 게이지 바 */
  c.fillStyle='#0009';rr(c,86,86,218,13,7);c.fill();
  const gf=clamp(gauge/this.maxGauge(),0,1);
  c.fillStyle=gf>.92?'#ffd23f':era?'#ff5a8a':'#37d0c4';rr(c,87,87,216*gf,11,6);c.fill();
  c.fillStyle='#fff';c.font='900 11.5px sans-serif';c.textAlign='center';
  c.fillText('⏳ 되감기 게이지'+(gf>.92?' — 죽음 되감기 준비!':''),195,110);
  const frac=clamp(P.x/(levelLen90-260),0,1);
  c.fillStyle='#0009';rr(c,70,116,250,8,4);c.fill();
  c.fillStyle=pal.acc;rr(c,71,117,248*frac,6,3);c.fill();
  c.font='12px sans-serif';c.fillText('⏳',70+250*frac,114);c.fillText('◷',326,114);
  if(rewinding){c.fillStyle='#ffd23f';c.font='900 21px sans-serif';
   c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.75)';
   const msg='⏪ 되감는 중… 놓으면 카운터!';
   c.strokeText(msg,W/2,150);c.fillText(msg,W/2,150);}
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
 hero(c,anim,faceDir,flash,era){c.save();c.scale(faceDir||1,1);const run=anim.run||0,air=anim.air;
  shadow(c,0,30,20);
  const sw=air?0.55:Math.sin(run)*0.85,sw2=air?-0.4:Math.sin(run+Math.PI)*0.85;
  limb(c,-3,8,-3+Math.sin(sw)*15,8+Math.cos(sw)*17,8,'#2c2c44');
  limb(c,4,8,4+Math.sin(sw2)*15,8+Math.cos(sw2)*17,8,'#3a3a5c');
  ell(c,-3+Math.sin(sw)*17,26,7,4.5,'#14142a');ell(c,4+Math.sin(sw2)*17,26,7,4.5,'#14142a');
  /* 스카프 (시대색) */
  const scarf=era?'#ff5a8a':'#37d0c4';
  c.fillStyle=scarf;c.beginPath();c.moveTo(-8,-24);
  c.quadraticCurveTo(-30,-20+Math.sin(anim.t*7)*5,-36,-6+Math.sin(anim.t*7+1)*6);
  c.quadraticCurveTo(-22,-8,-9,-13);c.closePath();c.fill();
  /* 코트 */
  const cg=c.createLinearGradient(-13,0,13,0);cg.addColorStop(0,'#33335c');cg.addColorStop(.55,'#55558f');cg.addColorStop(1,'#2a2a4a');
  c.fillStyle=flash>0?'#fff':cg;c.strokeStyle='rgba(8,8,24,.85)';c.lineWidth=2;
  c.beginPath();c.moveTo(-12,-22);c.lineTo(12,-22);c.lineTo(15,14);c.lineTo(5,10);c.lineTo(0,17);c.lineTo(-6,10);c.lineTo(-15,14);c.closePath();c.fill();c.stroke();
  c.fillStyle='#e8e8f6';c.beginPath();c.moveTo(-5,-22);c.lineTo(6,-22);c.lineTo(0,-7);c.closePath();c.fill();
  /* 시계 엠블럼 */
  ell(c,0,-3,7,7,'#14142a');c.strokeStyle='#ffd23f';c.lineWidth=2;c.beginPath();c.arc(0,-3,7,0,TAU);c.stroke();
  limb(c,0,-3,0,-8,2,'#ffd23f');limb(c,0,-3,4,-1,2,'#ffd23f');
  /* 팔 + 시간 검 */
  const armA=anim.slash>0?-2.4+(0.28-anim.slash)*10:(air?-0.8:Math.sin(run+Math.PI)*0.7);
  limb(c,10,-16,10+Math.cos(armA)*16,-16+Math.sin(armA)*16,7,'#44447a');
  ell(c,10+Math.cos(armA)*17,-16+Math.sin(armA)*17,4.4,4.4,'#f2c49b');
  const hx=10+Math.cos(armA)*17,hy=-16+Math.sin(armA)*17;
  c.strokeStyle=scarf;c.lineWidth=4.4;c.lineCap='round';
  c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+Math.cos(armA)*27,hy+Math.sin(armA)*27);c.stroke();
  c.strokeStyle='#fff';c.lineWidth=1.8;c.beginPath();c.moveTo(hx,hy);
  c.lineTo(hx+Math.cos(armA)*27,hy+Math.sin(armA)*27);c.stroke();
  limb(c,-11,-16,-11+Math.sin(sw)*12,-1,7,'#3a3a6e');
  /* 얼굴 + 후드 + 고글 */
  face(c,2,-33,11,'#f2c49b',flash>0?'hurt':'smile');
  c.fillStyle='#2c2c52';c.beginPath();c.arc(1,-36,13.5,Math.PI*.92,Math.PI*2.08);c.fill();
  c.beginPath();c.moveTo(-11,-38);c.quadraticCurveTo(2,-56,15,-40);c.quadraticCurveTo(2,-45,-11,-38);c.fill();
  c.strokeStyle='#ffd23f';c.lineWidth=2.6;c.beginPath();c.moveTo(-8,-42);c.lineTo(12,-42);c.stroke();
  ell(c,-3,-43,4.6,4.6,'rgba(127,212,255,.85)');ell(c,7,-43,4.6,4.6,'rgba(127,212,255,.85)');
  c.restore();},
 gear(c,t,flash){c.save();shadow(c,0,28,20);
  limb(c,-4,12,-8+Math.sin(t*10)*5,28,7,'#5a4a2a');limb(c,4,12,8-Math.sin(t*10)*5,28,7,'#6e5a34');
  const bg=c.createLinearGradient(-13,0,13,0);bg.addColorStop(0,'#8a6a34');bg.addColorStop(.5,'#d9b86e');bg.addColorStop(1,'#75582a');
  c.fillStyle=flash>0?'#fff':bg;c.strokeStyle='rgba(40,26,5,.85)';c.lineWidth=2;
  rr(c,-13,-16,26,29,7);c.fill();c.stroke();
  /* 가슴 톱니 */
  c.save();c.translate(0,-2);c.rotate(t*2.6);c.fillStyle='#5a451e';
  for(let i=0;i<8;i++){c.rotate(TAU/8);c.fillRect(-2.6,-11,5.2,6);}
  ell(c,0,0,7.5,7.5,'#a8874a');ell(c,0,0,3,3,'#3a2c10');c.restore();
  limb(c,12,-10,23,-20,6.5,'#a8874a');
  c.strokeStyle='#cfd8dc';c.lineWidth=4;c.beginPath();c.moveTo(23,-20);c.lineTo(34,-38);c.stroke();
  ell(c,0,-27,10.5,11,flash>0?'#fff':'#c9a75a');c.strokeStyle='rgba(40,26,5,.85)';
  c.beginPath();c.ellipse(0,-27,10.5,11,0,0,TAU);c.stroke();
  ell(c,-4,-28,2.8,3.4,'#ff3355');ell(c,4,-28,2.8,3.4,'#ff3355');
  c.strokeStyle='#5a451e';c.lineWidth=2.2;c.beginPath();c.moveTo(-5,-20);c.lineTo(5,-20);c.stroke();
  /* 태엽 */
  c.save();c.translate(-15,-24);c.rotate(-t*3.4);c.strokeStyle='#8a6a34';c.lineWidth=3;
  c.beginPath();c.moveTo(0,0);c.lineTo(-9,0);c.stroke();
  ell(c,-12,-5,4.4,4.4,'rgba(0,0,0,0)');c.beginPath();c.arc(-12,-5,4.4,0,TAU);c.stroke();
  c.beginPath();c.arc(-12,5,4.4,0,TAU);c.stroke();c.restore();
  c.restore();},
 wraith(c,t,flash){c.save();const bob=Math.sin(t*3.4)*4;c.translate(0,bob);shadow(c,0,40-bob,17);
  const g=c.createLinearGradient(0,-34,0,30);g.addColorStop(0,'rgba(240,225,190,.96)');g.addColorStop(1,'rgba(200,170,110,.25)');
  c.fillStyle=flash>0?'#fff':g;c.strokeStyle='rgba(110,85,40,.7)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(-15,-24);c.quadraticCurveTo(0,-40,15,-24);
  c.quadraticCurveTo(19,6,13,28);c.quadraticCurveTo(7,17,2,29);c.quadraticCurveTo(-3,17,-8,28);
  c.quadraticCurveTo(-13,16,-15,2);c.closePath();c.fill();c.stroke();
  /* 모래시계 몸통 */
  c.strokeStyle='rgba(140,105,50,.85)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-8,-12);c.lineTo(8,-12);c.lineTo(-8,12);c.lineTo(8,12);c.closePath();c.stroke();
  c.fillStyle='#d9a75f';c.beginPath();c.moveTo(-6,10);c.lineTo(6,10);c.lineTo(0,1);c.closePath();c.fill();
  ell(c,-5,-26,3,4.2,'#241408');ell(c,5,-26,3,4.2,'#241408');
  ell(c,0,-17,3.4,4.6,'#241408');
  limb(c,-14,-8,-25,-18+Math.sin(t*5)*4,6,'rgba(230,210,170,.9)');
  limb(c,14,-8,25,-18-Math.sin(t*5)*4,6,'rgba(230,210,170,.9)');
  c.restore();},
 turret(c,t,flash,charge){c.save();shadow(c,0,32,25);
  c.fillStyle='#33335c';c.strokeStyle='rgba(8,8,24,.85)';c.lineWidth=2.2;
  rr(c,-24,14,48,18,5);c.fill();c.stroke();
  const bg=c.createLinearGradient(-19,0,19,0);bg.addColorStop(0,'#44447a');bg.addColorStop(.5,'#7a7ab8');bg.addColorStop(1,'#33335c');
  c.fillStyle=flash>0?'#fff':bg;rr(c,-19,-24,38,42,9);c.fill();c.stroke();
  /* 시계 문자판 */
  ell(c,0,-6,14.5,14.5,'#f2ead2');c.strokeStyle='#ffd23f';c.lineWidth=2.6;
  c.beginPath();c.arc(0,-6,14.5,0,TAU);c.stroke();
  for(let i=0;i<12;i++){const a=i/12*TAU;limb(c,Math.cos(a)*11,-6+Math.sin(a)*11,Math.cos(a)*13.4,-6+Math.sin(a)*13.4,1.8,'#33335c');}
  limb(c,0,-6,Math.cos(t*1.4)*8,-6+Math.sin(t*1.4)*8,2.6,'#c0392b');
  limb(c,0,-6,Math.cos(-t*.5)*10.5,-6+Math.sin(-t*.5)*10.5,2,'#33335c');
  if(charge>0)ell(c,0,-6,4+charge*8,4+charge*8,'rgba(255,90,138,'+(.45+charge*.5)+')');
  limb(c,-19,-14,-30,4,8,'#55558f');limb(c,19,-14,30,4,8,'#55558f');
  ell(c,0,-33,9,9,flash>0?'#fff':'#55558f');c.strokeStyle='rgba(8,8,24,.8)';
  c.beginPath();c.arc(0,-33,9,0,TAU);c.stroke();
  ell(c,-3.4,-34,2.2,2.8,'#ff5a8a');ell(c,3.4,-34,2.2,2.8,'#ff5a8a');
  c.restore();},
 mirror(c,t,flash,era){c.save();shadow(c,0,30,19);
  const col=era?'#37d0c4':'#ff5a8a';
  limb(c,-4,10,-8+Math.sin(t*11)*6,29,7,'#2a2a44');limb(c,4,10,8-Math.sin(t*11)*6,29,7,'#34345a');
  const bg=c.createLinearGradient(-13,0,13,0);bg.addColorStop(0,'#c9d4e8');bg.addColorStop(.5,'#ffffff');bg.addColorStop(1,'#93a5c4');
  c.fillStyle=flash>0?'#fff':bg;c.strokeStyle='rgba(20,26,50,.85)';c.lineWidth=2.2;
  rr(c,-13,-19,26,31,8);c.fill();c.stroke();
  c.fillStyle=col;c.fillRect(-13,-6,26,6);
  ell(c,0,3,5.5,5.5,'#14142a');c.strokeStyle='#ffd23f';c.lineWidth=1.8;c.beginPath();c.arc(0,3,5.5,0,TAU);c.stroke();
  limb(c,0,3,0,-1,1.8,'#ffd23f');
  face(c,0,-30,10.5,'#e8ecf6','angry');
  c.fillStyle='#93a5c4';c.beginPath();c.arc(0,-33,12,Math.PI,TAU);c.fill();
  c.fillStyle=col;c.fillRect(-2,-49,4.4,11);ell(c,0,-50,3.6,3.6,col);
  limb(c,12,-13,23,-24,6.5,'#c9d4e8');
  c.strokeStyle=col;c.lineWidth=4.4;c.lineCap='round';
  c.beginPath();c.moveTo(23,-24);c.lineTo(36,-42);c.stroke();
  c.restore();},
 boss(c,t,flash,phase){c.save();shadow(c,0,72,56);const bob=Math.sin(t*1.9)*4;c.translate(0,bob);
  /* 거대한 시계 등딱지 */
  ell(c,0,-34,52,52,'#f2ead2');c.strokeStyle=phase===3?'#ff3355':'#ffd23f';c.lineWidth=5;
  c.beginPath();c.arc(0,-34,52,0,TAU);c.stroke();
  for(let i=0;i<12;i++){const a=i/12*TAU;
   limb(c,Math.cos(a)*42,-34+Math.sin(a)*42,Math.cos(a)*49,-34+Math.sin(a)*49,i%3?2.4:4.4,'#33335c');}
  limb(c,0,-34,Math.cos(t*1.1)*34,-34+Math.sin(t*1.1)*34,5,'#c0392b');
  limb(c,0,-34,Math.cos(-t*.34)*42,-34+Math.sin(-t*.34)*42,4,'#33335c');
  ell(c,0,-34,7,7,'#ffd23f');
  /* 몸통 로브 */
  const rg=c.createLinearGradient(0,-30,0,66);rg.addColorStop(0,'#33335c');rg.addColorStop(1,'#14142e');
  c.fillStyle=flash>0?'#fff':rg;c.strokeStyle='rgba(5,5,18,.9)';c.lineWidth=2.8;
  c.beginPath();c.moveTo(-26,-26);c.quadraticCurveTo(-40,26,-32,64);c.lineTo(32,64);
  c.quadraticCurveTo(40,26,26,-26);c.closePath();c.fill();c.stroke();
  c.fillStyle='#37d0c4';c.font='900 15px sans-serif';c.textAlign='center';c.fillText('◷ ◐ ◑',0,34);
  c.fillStyle='#ff5a8a';c.fillText('✦',0,8);
  /* 팔: 시계바늘 창 */
  const raise=phase>=2?Math.sin(t*3)*15:0;
  limb(c,-27,-16,-56,-34-raise,13,'#3a3a6e');limb(c,27,-16,56,-34+raise,13,'#44447a');
  ell(c,-58,-36-raise,9,9,'#e8dcc8');ell(c,58,-36+raise,9,9,'#e8dcc8');
  c.strokeStyle='#ffd23f';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(58,-36+raise);c.lineTo(84,-74+raise);c.stroke();
  c.strokeStyle='#37d0c4';c.beginPath();c.moveTo(-58,-36-raise);c.lineTo(-84,-74-raise);c.stroke();
  /* 가면 얼굴 */
  ell(c,0,-52,17,19,flash>0?'#fff':'#f2ead2');c.strokeStyle='rgba(30,30,60,.85)';c.lineWidth=2.4;
  c.beginPath();c.ellipse(0,-52,17,19,0,0,TAU);c.stroke();
  ell(c,-6.5,-56,3.4,4.6,phase===3?'#ff2233':'#37d0c4');ell(c,6.5,-56,3.4,4.6,phase===3?'#ff2233':'#ff5a8a');
  c.strokeStyle='#33335c';c.lineWidth=2.6;c.beginPath();c.arc(0,-44,7,Math.PI*.12,Math.PI*.88);c.stroke();
  c.fillStyle='#33335c';c.beginPath();c.arc(0,-62,18,Math.PI*1.04,Math.PI*1.96);c.fill();
  ell(c,0,-79,4.6,4.6,'#ffd23f');
  c.restore();},
 shard(c,t,era){c.save();c.rotate(Math.sin(t*3.2)*.3);const s=1+Math.sin(t*5.2)*.1;c.scale(s,s);
  ell(c,0,0,17,17,era?'rgba(255,90,138,.3)':'rgba(55,208,196,.3)');
  const col=era?'#ff5a8a':'#37d0c4';
  const g=c.createLinearGradient(-9,-14,9,14);g.addColorStop(0,'#fff');g.addColorStop(.5,col);g.addColorStop(1,'#1c1c3c');
  c.fillStyle=g;c.strokeStyle='rgba(10,10,30,.85)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(0,-15);c.lineTo(9,0);c.lineTo(0,15);c.lineTo(-9,0);c.closePath();c.fill();c.stroke();
  ell(c,0,0,3.4,3.4,'#fff');c.restore();}
};
try{window.GameSprites.__cfg=GAME;}catch(e){}
})();
