/* POINT STUDIO 뮤즈 #087 고대 유적 탐험 ULTRA — 공용 에셋 추출본
 * 원본: games/087-relic-expedition-ultra.html (동작·파일명 유지, 원본 무수정)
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

const ZONES87=[
 {name:'1유적 · 태양의 피라미드',short:'피라미드',sky:'#f7d9a0',sky2:'#e89a5a',far:'#c97e4a',mid:'#a86436',ground:'#8a5a30',top:'#d9a75f',acc:'#c0392b',len:2600},
 {name:'2유적 · 강가의 신전',short:'강가 신전',sky:'#bfe3d9',sky2:'#6fae9e',far:'#4a7a72',mid:'#38635c',ground:'#5e5642',top:'#9aa578',acc:'#1a7a8a',len:3000},
 {name:'3유적 · 모래시계 궁전',short:'모래 궁전',sky:'#f2c98a',sky2:'#d97e4a',far:'#b85e34',mid:'#94461f',ground:'#7a4226',top:'#e0aa62',acc:'#7a2a8a',len:3400},
 {name:'4유적 · 별빛 지하묘',short:'지하묘',sky:'#2c2c54',sky2:'#171733',far:'#3a3a6e',mid:'#2c2c52',ground:'#3e3a4e',top:'#6e6488',acc:'#7fd4ff',len:3800},
 {name:'5유적 · 창세의 심장부',short:'심장부',sky:'#f7b88a',sky2:'#c94a3a',far:'#8a3428',mid:'#6e281e',ground:'#5e3226',top:'#c98a52',acc:'#ffd23f',len:4300}];
const ET87={scarab:{hp:24,score:130,cur:5},bat:{hp:18,score:160,cur:6},statue:{hp:64,score:320,cur:13},mummy:{hp:48,score:280,cur:11}};
const GAME={
 meta:{title:'고대 유적 탐험 ULTRA',icon:'🏺',sub:'#087 · 플랫포머 액션 RPG / 채찍 그래플 스윙',
  fun:'채찍을 걸고 그네처럼 날아올라, 정점에서 놓으면 로켓처럼 튀어나간다 — 체공 중 유물 체인이 점수 폭발!',
  how:['◀ ▶ 이동 · 점프(Shift/↑) · 채찍(J)','그래플(K): 빛나는 고리에 채찍을 걸고 스윙, 다시 누르거나 점프로 놓으면 가속 사출','공중에 떠 있는 동안 유물을 연속 획득하면 체인 배율 상승 (착지하면 초기화)','적 4종: 풍뎅이·박쥐·석상 포탑·미라 / 유적 끝 수호신 보스','5개 문명 유적 · 유물 도감 · 심층 무한 탐험'],
  currency:'🏺',saveKey:'point.087.relic-expedition.v1',baseHp:100,
  zones:ZONES87,
  buttons:[{id:'left',label:'◀',side:'L'},{id:'right',label:'▶',side:'L'},
   {id:'a',label:'채찍',side:'R'},{id:'b',label:'그래플',side:'R'},{id:'c',label:'점프',side:'R',big:1}],
  bgm:{bpm:105,roots:[196,174.6,220,164.8],bass:[0,-1,-1,7,-1,-1,10,-1,0,-1,-1,7,5,-1,3,-1],
   melody:[12,-1,10,12,-1,15,-1,12,10,-1,7,10,-1,-1,-1,-1,12,-1,10,12,17,-1,15,12,10,12,-1,7,-1,-1,-1,-1],
   arp:[0,12,7,12],bassWave:'sine',melWave:'triangle',perc:'shaker'},
  dex:[{id:'scarab',icon:'🪲',name:'황금 풍뎅이',desc:'바닥을 기며 돌진한다. 채찍 한 방이면 뒤집힌다.'},
   {id:'bat',icon:'🦇',name:'묘지 박쥐',desc:'물결치며 다가온다. 스윙 중에 채찍으로 쳐내면 체인 유지.'},
   {id:'statue',icon:'🗿',name:'상형 석상',desc:'눈이 붉어지면 화염탄 발사. 충전 중엔 약점.'},
   {id:'mummy',icon:'🧟',name:'미라 파수꾼',desc:'느리지만 끈질기게 쫓아온다.'},
   {id:'boss87',icon:'☀️',name:'수호신 골렘',desc:'주먹 내려찍기·화염탄·소환의 3페이즈.'},
   {id:'relic',icon:'💎',name:'고대 유물',desc:'체공 체인으로 먹을수록 배율이 오른다.'},
   {id:'anchor',icon:'⭕',name:'채찍 고리',desc:'그래플 지점. 정점 사출이 이 게임의 손맛.'},
   {id:'spike',icon:'⚠️',name:'가시 함정',desc:'스윙으로 넘어가거나 타이밍 점프.'}],
  upgrades:[
   {id:'whip',icon:'🪢',name:'강철 채찍',desc:'채찍 데미지 +40%, 사거리 증가.'},
   {id:'range',icon:'🎯',name:'긴 채찍',desc:'그래플 사거리 +35%. 더 먼 고리도 잡힌다.'},
   {id:'boots',icon:'🥾',name:'이단 점프 부츠',desc:'공중에서 한 번 더 점프 가능.',max:1},
   {id:'heart',icon:'❤️',name:'탐험가의 심장',desc:'최대 HP +30, 즉시 회복.'},
   {id:'magnet',icon:'🧲',name:'유물 자석',desc:'유물이 끌려온다. 체인 유지가 쉬워진다.'},
   {id:'swing',icon:'🌪️',name:'스윙 마스터',desc:'스윙 사출 속도 +30%, 체공 체인 배율 상승.'},
   {id:'greedy',icon:'🏺',name:'보물 감각',desc:'유물·처치 보상 +60%.'}]},
 resetRun(){},
 applyUpgrade(id){if(id==='heart'){G.maxHp+=30;G.hp=Math.min(G.maxHp,G.hp+30);}},
 init(z,endless){zonePal87=ZONES87[z];plats=[];anchors=[];enemies87=[];relics=[];shots87=[];boss87=null;spawnedBoss=false;
  levelLen=ZONES87[z].len*(endless?1.2:1);camX=0;checkpoint=80;grapple=null;
  Object.assign(P87,{x:80,y:520,vx:0,vy:0,face:1,airChain:0,flash:0});
  /* 첫 30초 훅: 바로 앞 구덩이 + 고리 + 유물 아치 */
  plats.push({x:-80,y:620,w:330,h:180});
  anchors.push({x:330,y:330});
  for(let i=0;i<5;i++){const a=Math.PI*(0.12+0.19*i);relics.push({x:330+Math.cos(a)*128,y:330+Math.sin(a)*128,r:16,t:rnd(0,6)});}
  plats.push({x:470,y:620,w:300,h:180});
  let x=770;
  const pool=['scarab','bat'];if(z>=1)pool.push('mummy');if(z>=2)pool.push('statue');if(z>=3)pool.push('mummy','bat');
  while(x<levelLen-620){const w=rnd(210,380),y=rnd(500,640);
   plats.push({x,y,w,h:800-y,spike:Math.random()<.3?{x:x+rnd(50,w-90),w:rnd(46,80)}:null});
   if(Math.random()<.82)anchors.push({x:x+w+rnd(40,130),y:y-rnd(210,290)});
   if(Math.random()<.75){const n=irnd(3,5);for(let i=0;i<n;i++)relics.push({x:x+50+i*44,y:y-86-Math.sin(i/(n-1)*Math.PI)*44,r:16,t:rnd(0,6)});}
   const ne=irnd(1,2)+(z>=2?1:0);
   for(let i=0;i<ne;i++)this.spawn(pool[irnd(0,pool.length-1)],x+rnd(70,w-60),y-40);
   if(Math.random()<.4)plats.push({x:x+rnd(30,w-120),y:y-rnd(120,170),w:rnd(96,150),h:22,float:1});
   x+=w+rnd(96,196);}
  plats.push({x:levelLen-560,y:620,w:760,h:180,arena:1});
  anchors.push({x:levelLen-380,y:320});anchors.push({x:levelLen-150,y:320});
  toast('⭕ 고리에 그래플(K)해 날아가라!');},
 spawn(type,x,y){const sc=1+G.zone*.25+(G.endless?.5:0);
  enemies87.push({type,x,y,baseY:y,hp:ET87[type].hp*sc,max:ET87[type].hp*sc,t:rnd(0,6),vx:0,flash:0,shootT:rnd(1,2),dir:-1});
  seeDex(type);},
 devBoss(){P87.x=levelLen-430;P87.y=520;P87.vx=P87.vy=0;camX=P87.x-140;},
 spawnBoss(){const sc=1+G.zone*.4+(G.endless?.9:0);
  boss87={type:'boss87',x:levelLen-190,y:520,hp:820*sc,max:820*sc,t:0,flash:0,phase:1,atkT:1.6,summonT:5,slamT:3,state:'idle',vy:0};
  seeDex('boss87');setBoss('수호신 골렘 — '+zonePal87.short,boss87.hp);toast('☀️ 수호신이 깨어났다!');},
 damage(e,dmg){e.hp-=dmg;e.flash=.13;addCombo(1);
  if(e===boss87)bossHp(e.hp);
  if(e.hp<=0&&!e.dead){e.dead=true;G.kills++;gainXP(e===boss87?20:2);SFX.play('boom');FX.hit(.06);FX.kick(7);
   FX.burst(e.x,e.y-10,36,e===boss87?'#ffd75a':'#d9a75f',290,.85,6,320);FX.ring(e.x,e.y-10,'#ffd23f',e===boss87?180:80);
   if(e===boss87){addScore(5000,e.x,e.y-90,'👑 수호신 붕괴!');gainCurrency(110,e.x,e.y);clearBoss();boss87=null;
    setTimeout(()=>{if(G.mode==='play')zoneCleared();},900);}
   else{addScore(ET87[e.type].score,e.x,e.y-46);gainCurrency(Math.round(ET87[e.type].cur*(1+.6*(G.up.greedy||0))),e.x,e.y);}}},
 hudExtra(){return boss87?'수호신의 코어를 노려라!':'유적 심부까지 '+Math.max(0,Math.ceil((levelLen-300-P87.x)/10))+'m · 체공 체인 ×'+(1+P87.airChain);},
 update(dt,inp){const P=P87;
  const move=(inp.held.right?1:0)-(inp.held.left?1:0);
  if(move)P.face=move;
  P.flash=Math.max(0,P.flash-dt);P.whip=Math.max(0,P.whip-dt);P.whipCd=Math.max(0,P.whipCd-dt);
  P.coyote=Math.max(0,P.coyote-dt);
  const grappleRange=300*(1+.35*(G.up.range||0));
  /* 그래플 토글 */
  if(inp.pressed.b){if(grapple){this.releaseGrapple(true);}
   else{let best=null,bd=grappleRange;
    for(const a of anchors){const d=dist(P.x,P.y-16,a.x,a.y);
     if(d<bd&&a.y<P.y-40){bd=d;best=a;}}
    if(best){grapple={ax:best.x,ay:best.y,len:Math.max(90,bd*.92)};seeDex('anchor');
     SFX.play('grapple');FX.sparks(best.x,best.y,8,'#ffd23f');}
    else{SFX.play('swing');FX.text(P.x,P.y-64,'고리가 멀다','#fff',14);}}}
  if(grapple){
   /* 진자 물리: 중력 + 좌우 펌핑으로 가속 */
   P.vy+=1500*dt;P.vx+=move*620*dt;
   P.x+=P.vx*dt;P.y+=P.vy*dt;
   const dx=P.x-grapple.ax,dy=(P.y-16)-grapple.ay,d=Math.hypot(dx,dy)||1;
   if(d>grapple.len){const nx=dx/d,ny=dy/d;
    P.x=grapple.ax+nx*grapple.len;P.y=grapple.ay+ny*grapple.len+16;
    const vr=P.vx*nx+P.vy*ny;P.vx-=vr*nx;P.vy-=vr*ny;}
   if(Math.random()<dt*26)FX.ghost(P.x,P.y,c=>window.GameSprites.hero(c,{run:0,air:1,whip:0},P.face,0));
   if(inp.pressed.c)this.releaseGrapple(true);
  }else{
   const accel=P.ground?2600:1500,max=P.ground?285:340;
   P.vx+=move*accel*dt;
   if(!move)P.vx*=Math.pow(P.ground?.0001:.35,dt);
   P.vx=clamp(P.vx,-max-260,max+260);
   P.vy+=1680*dt;P.vy=Math.min(P.vy,980);
   P.x+=P.vx*dt;P.y+=P.vy*dt;
   if(inp.pressed.c||inp.pressed.up){
    if(P.ground||P.coyote>0){P.vy=-660;P.ground=false;P.coyote=0;SFX.play('jump');
     FX.burst(P.x,P.y+28,8,'rgba(220,190,140,.8)',110,.4,4,60);}
    else if(G.up.boots&&P.jumps<1){P.jumps++;P.vy=-580;SFX.play('jump');FX.ring(P.x,P.y+26,'#aee9ff',46);}}
  }
  /* 지형 충돌 */
  const wasGround=P.ground;P.ground=false;
  for(const pl of plats){if(P.x>pl.x-14&&P.x<pl.x+pl.w+14){
   const feet=P.y+30;
   if(P.vy>=0&&feet>=pl.y&&feet<=pl.y+34+P.vy*dt){P.y=pl.y-30;P.vy=0;P.ground=true;}}}
  if(P.ground){if(!wasGround){if(P.airChain>=4){addScore(P.airChain*70,P.x,P.y-66,'🛬 체공 체인 '+P.airChain+' 착지!');SFX.play('power');}
    P.airChain=0;P.jumps=0;FX.burst(P.x,P.y+28,7,'rgba(220,190,140,.7)',90,.35,3.6,40);}
   checkpoint=Math.max(checkpoint,Math.min(P.x,levelLen-620));}
  else if(wasGround)P.coyote=.12;
  if(P.ground&&Math.abs(P.vx)>30)P.run+=dt*Math.abs(P.vx)*.055;
  P.x=clamp(P.x,26,levelLen+120);
  if(P.y>H+90){if(hurtPlayer(16))P.flash=.3;P.x=checkpoint;P.y=470;P.vx=0;P.vy=0;grapple=null;P.airChain=0;
   toast('구덩이에 빠졌다!');}
  /* 채찍 공격 */
  if(inp.pressed.a&&P.whipCd<=0){P.whip=.28;P.whipCd=.34;SFX.play('slash');
   const reach=86+18*(G.up.whip||0),hx=P.x+P.face*reach*.62,hy=P.y-14;
   const targets=boss87?enemies87.concat([boss87]):enemies87;
   for(const e of targets){if(dist(hx,hy,e.x,e.y-14)<(e===boss87?104:62)){
     this.damage(e,26*(1+.4*(G.up.whip||0)));FX.sparks(e.x,e.y-20,12,'#ffd23f');FX.hit(.04);
     if(e!==boss87)e.x+=P.face*26;}}}
  /* 가시 */
  for(const pl of plats)if(pl.spike&&P.ground&&P.x>pl.spike.x&&P.x<pl.spike.x+pl.spike.w){
   seeDex('spike');if(hurtPlayer(14)){P.flash=.3;P.vy=-520;P.vx=-P.face*220;}}
  /* 보스 트리거 */
  if(!spawnedBoss&&P.x>levelLen-560){spawnedBoss=true;this.spawnBoss();}
  /* 적 AI */
  for(const e of enemies87){e.t+=dt;e.flash=Math.max(0,e.flash-dt);
   if(Math.abs(e.x-P.x)>560)continue;
   if(e.type==='scarab'){e.x+=e.dir*86*dt;if(Math.random()<dt*.4)e.dir*=-1;
    if(Math.abs(P.x-e.x)<170)e.dir=Math.sign(P.x-e.x)||1;}
   if(e.type==='bat'){e.x+=clamp(P.x-e.x,-1,1)*118*dt;e.y=e.baseY+Math.sin(e.t*4.6)*34+clamp(P.y-30-e.y,-1,1)*46*dt;}
   if(e.type==='mummy'){e.x+=clamp(P.x-e.x,-1,1)*64*dt;}
   if(e.type==='statue'){e.shootT-=dt;e.charge=e.shootT<.55?1-e.shootT/.55:0;
    if(e.shootT<=0&&Math.abs(P.x-e.x)<430){e.shootT=rnd(2.1,2.9);
     const a=Math.atan2((P.y-16)-(e.y-40),P.x-e.x);
     shots87.push({x:e.x,y:e.y-40,vx:Math.cos(a)*265,vy:Math.sin(a)*265,r:9});SFX.play('shoot');}}
   if(dist(e.x,e.y-14,P.x,P.y)<44){if(hurtPlayer(e.type==='mummy'?16:12)){P.flash=.3;P.vx=(P.x<e.x?-1:1)*300;P.vy=-360;grapple=null;}}}
  enemies87=enemies87.filter(e=>!e.dead);
  /* 보스 AI */
  if(boss87){const b=boss87;b.t+=dt;b.flash=Math.max(0,b.flash-dt);
   const frac=b.hp/b.max;b.phase=frac>.66?1:frac>.33?2:3;
   b.x+=clamp(P.x-b.x,-1,1)*(b.phase===3?56:34)*dt;
   b.x=clamp(b.x,levelLen-520,levelLen-90);
   b.atkT-=dt;
   if(b.atkT<=0){b.atkT=b.phase===3?1.5:2.2;
    const n=b.phase===1?2:4;
    for(let i=0;i<n;i++){const a=Math.atan2((P.y-16)-(b.y-70),P.x-b.x)+(i-(n-1)/2)*.16;
     shots87.push({x:b.x,y:b.y-70,vx:Math.cos(a)*285,vy:Math.sin(a)*285,r:10});}
    SFX.play('cannon');}
   b.slamT-=dt;
   if(b.slamT<=0&&Math.abs(P.x-b.x)<230){b.slamT=b.phase===3?2.6:3.8;
    FX.kick(13);FX.hit(.06);SFX.play('slam');FX.ring(b.x,b.y+34,'#ff9a3c',170);
    FX.burst(b.x,b.y+34,30,'#d9a75f',320,.8,6,420);
    if(P.ground&&Math.abs(P.x-b.x)<190){if(hurtPlayer(20))P.flash=.3;}
    else addScore(120,P.x,P.y-70,'점프로 회피!');}
   b.summonT-=dt;
   if(b.summonT<=0&&b.phase>=2){b.summonT=6.5;this.spawn(b.phase===3?'mummy':'bat',b.x-120,b.y-120);
    toast('수호신이 파수꾼을 불렀다!');}
   if(dist(b.x,b.y-30,P.x,P.y)<78){if(hurtPlayer(18)){P.flash=.3;P.vx=(P.x<b.x?-1:1)*380;P.vy=-420;grapple=null;}}}
  for(const s of shots87){s.x+=s.vx*dt;s.y+=s.vy*dt;
   if(dist(s.x,s.y,P.x,P.y-10)<30){s.dead=true;if(hurtPlayer(12)){P.flash=.3;}}}
  shots87=shots87.filter(s=>!s.dead&&Math.abs(s.x-P.x)<700&&s.y<H+40);
  /* 유물: 체공 체인 */
  for(const r of relics){r.t+=dt;
   if(G.up.magnet&&dist(r.x,r.y,P.x,P.y)<170){r.x+=clamp(P.x-r.x,-1,1)*330*dt;r.y+=clamp(P.y-r.y,-1,1)*330*dt;}
   if(dist(r.x,r.y,P.x,P.y-8)<42){r.dead=true;seeDex('relic');
    if(!P.ground){P.airChain++;addCombo(2);}
    const chainBonus=1+P.airChain*(G.up.swing?.55:.38);
    addScore(Math.round(80*chainBonus*(1+.6*(G.up.greedy||0))),r.x,r.y-26,P.airChain>=3?'💎 체인 ×'+P.airChain:'💎');
    gainCurrency(3,r.x,r.y);SFX.play(P.airChain>=4?'power':'coin');
    FX.burst(r.x,r.y,13,'#ffd75a',165,.55,4,120);}}
  relics=relics.filter(r=>!r.dead);
  camX=lerp(camX,clamp(P.x-150,0,Math.max(0,levelLen-W+160)),1-Math.pow(.002,dt));
 },
 releaseGrapple(boost){if(!grapple)return;grapple=null;
  const sp=Math.hypot(P87.vx,P87.vy);
  if(boost){const k=(1.32+.3*(G.up.swing||0));P87.vx*=k;P87.vy=P87.vy*k-190;
   if(sp>430){FX.slowmo=.22;addScore(160,P87.x,P87.y-70,'🚀 정점 사출!');addCombo(3);SFX.play('crit');}
   else SFX.play('swing');}},
 draw(c){const pal=zonePal87||ZONES87[0],t=G.time,P=P87;
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,pal.sky);g.addColorStop(.62,pal.sky2);g.addColorStop(1,pal.mid);
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 미로풍 태양 + 떠다니는 상형문자 */
  ell(c,316,104,42,42,pal.acc);ell(c,316,104,58,58,'rgba(255,255,255,.16)');
  c.strokeStyle=pal.acc;c.lineWidth=3;c.beginPath();c.arc(316,104,50,t*.3,t*.3+4.4);c.stroke();
  c.font='900 21px sans-serif';c.textAlign='center';
  const glyphs=['◉','△','○','□','☀','〰','✦','♆'];
  for(let i=0;i<9;i++){const gx=((i*173-camX*.16)%(W+90)+(W+90))%(W+90)-45;
   const gy=88+(i%4)*74+Math.sin(t*.9+i*1.7)*9;
   c.globalAlpha=.34;c.fillStyle=i%2?pal.acc:'#20304a';c.fillText(glyphs[i%glyphs.length],gx,gy);}
  c.globalAlpha=1;
  /* 원경: 피라미드/신전 실루엣 (패럴랙스 0.3) */
  c.fillStyle=pal.far;
  for(let i=-1;i<4;i++){const bx=i*230-(camX*.3%230);
   c.beginPath();c.moveTo(bx,560);c.lineTo(bx+96,392);c.lineTo(bx+192,560);c.closePath();c.fill();
   c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.moveTo(bx+96,392);c.lineTo(bx+192,560);c.lineTo(bx+96,560);c.closePath();c.fill();
   c.fillStyle=pal.far;}
  /* 중경: 기둥 열 (패럴랙스 0.55) */
  for(let i=-1;i<5;i++){const bx=i*132-(camX*.55%132);
   c.fillStyle=pal.mid;c.fillRect(bx,452,26,190);
   c.fillRect(bx-6,438,38,16);c.fillRect(bx-6,628,38,14);
   c.fillStyle='rgba(255,255,255,.18)';c.fillRect(bx+4,452,5,190);
   c.fillStyle=pal.acc;c.font='900 15px sans-serif';c.fillText(glyphs[Math.abs(i)%glyphs.length],bx+13,520);}
  /* 모래 질감 점 */
  c.fillStyle='rgba(255,240,210,.35)';
  for(let i=0;i<46;i++){const sx=(i*97-camX*.8)%(W+20);ell(c,sx<0?sx+W+20:sx,600+(i*53)%140,2.2,1.4,'rgba(255,240,210,.3)');}
  c.save();c.translate(-camX,0);
  /* 발판 */
  for(const pl of plats){if(pl.x+pl.w<camX-40||pl.x>camX+W+40)continue;
   const pg=c.createLinearGradient(0,pl.y,0,pl.y+Math.min(pl.h,190));
   pg.addColorStop(0,pal.top);pg.addColorStop(.18,pal.ground);pg.addColorStop(1,'rgba(30,18,8,.92)');
   c.fillStyle=pg;c.strokeStyle='rgba(35,22,8,.85)';c.lineWidth=2.4;
   rr(c,pl.x,pl.y,pl.w,Math.min(pl.h,240),7);c.fill();c.stroke();
   c.fillStyle='rgba(255,255,255,.28)';c.fillRect(pl.x+3,pl.y+2,pl.w-6,4);
   c.strokeStyle='rgba(40,26,10,.5)';c.lineWidth=1.6;
   for(let bx=pl.x+34;bx<pl.x+pl.w-16;bx+=52){c.beginPath();c.moveTo(bx,pl.y+8);c.lineTo(bx,pl.y+Math.min(pl.h,120));c.stroke();
    c.fillStyle='rgba(40,26,10,.55)';c.font='900 14px sans-serif';c.fillText(glyphs[Math.floor(bx/52)%glyphs.length],bx+24,pl.y+34);}
   if(pl.spike){c.fillStyle='#cfd8dc';c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=1.4;
    for(let sx=pl.spike.x;sx<pl.spike.x+pl.spike.w;sx+=13){
     c.beginPath();c.moveTo(sx,pl.y+2);c.lineTo(sx+6.5,pl.y-24);c.lineTo(sx+13,pl.y+2);c.closePath();c.fill();c.stroke();}}}
  /* 고리 */
  let nearest=null,nd=1e9;
  for(const a of anchors){const d=dist(P.x,P.y,a.x,a.y);if(d<nd){nd=d;nearest=a;}}
  for(const a of anchors){if(a.x<camX-50||a.x>camX+W+50)continue;
   c.save();c.translate(a.x,a.y);window.GameSprites.anchor(c,t,a===nearest&&nd<300*(1+.35*(G.up.range||0)));c.restore();}
  for(const r of relics){if(r.x<camX-40||r.x>camX+W+40)continue;
   c.save();c.translate(r.x,r.y+Math.sin(r.t*3.4)*4);window.GameSprites.relic(c,r.t,pal.acc);c.restore();}
  for(const e of enemies87){if(Math.abs(e.x-P.x)>560)continue;
   c.save();c.translate(e.x,e.y);
   if(e.type==='scarab')window.GameSprites.scarab(c,e.t,e.flash);
   else if(e.type==='bat')window.GameSprites.bat(c,e.t,e.flash);
   else if(e.type==='statue')window.GameSprites.statue(c,e.t,e.flash,e.charge||0);
   else window.GameSprites.mummy(c,e.t,e.flash);
   c.restore();
   if(e.hp<e.max){c.fillStyle='#000a';c.fillRect(e.x-24,e.y-64,48,6);
    c.fillStyle='#ff5a5a';c.fillRect(e.x-23,e.y-63,46*clamp(e.hp/e.max,0,1),4);}}
  if(boss87){c.save();c.translate(boss87.x,boss87.y);window.GameSprites.boss(c,boss87.t,boss87.flash,boss87.phase);c.restore();}
  for(const s of shots87){ell(c,s.x,s.y,11,11,'rgba(255,110,40,.4)');ell(c,s.x,s.y,6.5,6.5,'#ff7a2a');ell(c,s.x,s.y,3,3,'#fff2cc');}
  /* 그래플 줄 */
  if(grapple){c.strokeStyle='#5a3a16';c.lineWidth=3.4;c.lineCap='round';
   c.beginPath();c.moveTo(P.x+P.face*14,P.y-22);
   c.quadraticCurveTo((P.x+grapple.ax)/2,(P.y+grapple.ay)/2+16,grapple.ax,grapple.ay);c.stroke();
   c.strokeStyle='rgba(255,210,63,.75)';c.lineWidth=1.6;c.stroke();}
  /* 채찍 휘두름 */
  if(P.whip>0){const k=1-P.whip/.28;c.strokeStyle='#4a2c12';c.lineWidth=4;c.lineCap='round';
   c.beginPath();c.moveTo(P.x+P.face*16,P.y-24);
   c.quadraticCurveTo(P.x+P.face*(46+40*k),P.y-58+44*k,P.x+P.face*(84+26*k),P.y-20+30*k);c.stroke();
   c.strokeStyle='rgba(255,220,140,.9)';c.lineWidth=1.8;c.stroke();}
  if(!(G.ifr>0&&Math.floor(t*16)%2===0)){c.save();c.translate(P.x,P.y);
   window.GameSprites.hero(c,{run:P.run,air:!P.ground,whip:P.whip},P.face,P.flash);c.restore();}
  c.restore();
  /* 체공 체인 표시 */
  if(P.airChain>=2){c.fillStyle='#ffd23f';c.font='900 19px sans-serif';c.textAlign='center';
   c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.7)';
   const msg='💎 체공 체인 ×'+P.airChain+' — 착지하면 초기화!';
   c.strokeText(msg,W/2,128);c.fillText(msg,W/2,128);}
  /* 진행 바 */
  c.fillStyle='#0009';rr(c,70,86,250,9,5);c.fill();
  const frac=clamp(P.x/(levelLen-260),0,1);c.fillStyle=pal.acc;rr(c,71,87,248*frac,7,4);c.fill();
  c.font='13px sans-serif';c.textAlign='center';c.fillText('🏺',70+250*frac,84);c.fillText('☀️',326,84);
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
 hero(c,anim,faceDir,flash){c.save();c.scale(faceDir||1,1);const run=anim.run||0,air=anim.air;
  shadow(c,0,30,20);
  const sw=air?0.5:Math.sin(run)*0.85,sw2=air?-0.35:Math.sin(run+Math.PI)*0.85;
  /* 다리: 바지+부츠 */
  limb(c,-3,8,-3+Math.sin(sw)*15,8+Math.cos(sw)*17,8,'#5a4632');
  limb(c,4,8,4+Math.sin(sw2)*15,8+Math.cos(sw2)*17,8,'#6e563e');
  ell(c,-3+Math.sin(sw)*17,26,7,4.5,'#3a2412');ell(c,4+Math.sin(sw2)*17,26,7,4.5,'#3a2412');
  /* 몸통: 탐험 재킷+벨트+가방 */
  const jg=c.createLinearGradient(-13,0,13,0);jg.addColorStop(0,'#8a5a2a');jg.addColorStop(.55,'#c98a45');jg.addColorStop(1,'#8a5a2a');
  c.fillStyle=flash>0?'#fff':jg;c.strokeStyle='rgba(40,20,0,.75)';c.lineWidth=2;
  rr(c,-13,-20,26,30,8);c.fill();c.stroke();
  c.fillStyle='#f2e2c4';c.beginPath();c.moveTo(-6,-20);c.lineTo(6,-20);c.lineTo(0,-4);c.closePath();c.fill();
  c.fillStyle='#4a2c12';c.fillRect(-13,4,26,6);ell(c,0,7,4.5,4.5,'#ffd23f');
  c.fillStyle='#6e8a3a';rr(c,-19,-14,9,17,3);c.fill();c.strokeRect(-19,-14,9,17);
  /* 팔 */
  const armA=anim.whip>0?-2.2+ (0.28-anim.whip)*9 : (air?-0.9:Math.sin(run+Math.PI)*0.7);
  limb(c,10,-14,10+Math.cos(armA)*17,-14+Math.sin(armA)*17,7,'#b87a3a');
  ell(c,10+Math.cos(armA)*18,-14+Math.sin(armA)*18,4.5,4.5,'#f2c49b');
  limb(c,-11,-14,-11+Math.sin(sw)*12,-14+15,7,'#a06a32');
  ell(c,-11+Math.sin(sw)*13,2,4.5,4.5,'#f2c49b');
  /* 얼굴+모자 */
  face(c,2,-31,11.5,'#f2c49b',flash>0?'hurt':'smile');
  c.fillStyle='#7a4a1e';ell(c,2,-39,19,5,'#7a4a1e');
  c.beginPath();c.arc(2,-39,11,Math.PI,TAU);c.fill();
  c.fillStyle='#c0392b';c.fillRect(-9,-43,22,4.5);
  c.restore();},
 scarab(c,t,flash){c.save();shadow(c,0,15,22);const leg=Math.sin(t*22)*4;
  c.strokeStyle='#2a1a3a';c.lineWidth=3.4;c.lineCap='round';
  for(let i=0;i<3;i++){c.beginPath();c.moveTo(-12,-2+i*7);c.lineTo(-24,4+i*7+leg*(i%2?1:-1));c.stroke();
   c.beginPath();c.moveTo(12,-2+i*7);c.lineTo(24,4+i*7-leg*(i%2?1:-1));c.stroke();}
  const g=c.createRadialGradient(-6,-10,4,0,0,26);g.addColorStop(0,'#7fd4c8');g.addColorStop(.55,'#1a7a8a');g.addColorStop(1,'#0d3a5e');
  c.fillStyle=flash>0?'#fff':g;c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=2;
  c.beginPath();c.ellipse(0,0,21,16,0,0,TAU);c.fill();c.stroke();
  c.beginPath();c.moveTo(0,-16);c.lineTo(0,16);c.stroke();
  c.strokeStyle='rgba(255,215,90,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(0,0,14,10,0,0,TAU);c.stroke();
  ell(c,17,-6,7,6,'#0d3a5e');ell(c,20,-8,2.4,2.4,'#ff3355');ell(c,14,-8,2,2,'#ff3355');
  c.strokeStyle='#ffd75a';c.lineWidth=2.6;c.beginPath();c.moveTo(22,-11);c.quadraticCurveTo(31,-19,35,-14);c.stroke();
  ell(c,35,-14,3.4,3.4,'#ffd75a');c.restore();},
 bat(c,t,flash){c.save();const flap=Math.sin(t*16)*0.75;shadow(c,0,34,16);
  for(const s of[-1,1]){c.save();c.scale(s,1);c.rotate(-flap*.55);
   const g=c.createLinearGradient(0,0,36,0);g.addColorStop(0,'#5a3a7a');g.addColorStop(1,'#2c1a47');
   c.fillStyle=flash>0?'#fff':g;c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=1.8;
   c.beginPath();c.moveTo(6,-4);c.quadraticCurveTo(26,-20,40,-8);c.quadraticCurveTo(31,-2,34,6);
   c.quadraticCurveTo(24,1,22,10);c.quadraticCurveTo(13,3,6,8);c.closePath();c.fill();c.stroke();c.restore();}
  ell(c,0,2,12,14,flash>0?'#fff':'#6e4a9e');ell(c,0,6,7.5,9,'#b89ad8');
  c.fillStyle='#4a2c6e';c.beginPath();c.moveTo(-9,-10);c.lineTo(-6,-22);c.lineTo(-1,-12);c.fill();
  c.beginPath();c.moveTo(9,-10);c.lineTo(6,-22);c.lineTo(1,-12);c.fill();
  ell(c,-4.5,-4,2.6,3.2,'#ffcf3f');ell(c,4.5,-4,2.6,3.2,'#ffcf3f');
  c.fillStyle='#1a1a22';ell(c,-4.5,-4,1.2,1.8,'#1a1a22');ell(c,4.5,-4,1.2,1.8,'#1a1a22');
  c.fillStyle='#fff';c.beginPath();c.moveTo(-4,4);c.lineTo(-2,9);c.lineTo(0,4);c.fill();
  c.beginPath();c.moveTo(4,4);c.lineTo(2,9);c.lineTo(0,4);c.fill();c.restore();},
 statue(c,t,flash,charge){c.save();shadow(c,0,34,26);
  const g=c.createLinearGradient(-22,0,22,0);g.addColorStop(0,'#6e6252');g.addColorStop(.5,'#a89a7e');g.addColorStop(1,'#5a5042');
  c.fillStyle=flash>0?'#fff':g;c.strokeStyle='rgba(30,22,10,.8)';c.lineWidth=2.2;
  rr(c,-24,16,48,18,4);c.fill();c.stroke();
  rr(c,-18,-26,36,46,9);c.fill();c.stroke();
  c.strokeStyle='rgba(60,48,28,.6)';c.lineWidth=1.4;
  for(let i=0;i<3;i++){c.beginPath();c.moveTo(-18,-12+i*13);c.lineTo(18,-12+i*13);c.stroke();}
  /* 머리: 상형문자 눈 */
  rr(c,-15,-52,30,29,8);c.fillStyle=flash>0?'#fff':g;c.fill();c.stroke();
  c.fillStyle='#2c2416';c.fillRect(-15,-52,30,7);
  const glow=charge>0?'#ff5a2a':'#ffd75a';
  ell(c,-7,-37,4.4,3,glow);ell(c,7,-37,4.4,3,glow);
  if(charge>0){ell(c,0,-26,4+charge*7,4+charge*7,'rgba(255,110,40,'+(.5+charge*.5)+')');}
  c.strokeStyle='#2c2416';c.lineWidth=2.4;c.beginPath();c.arc(0,-22,7,Math.PI*.1,Math.PI*.9);c.stroke();
  c.fillStyle='#c0392b';c.font='900 13px sans-serif';c.textAlign='center';c.fillText('◉',0,-2);
  c.fillStyle='#1a7a8a';c.fillText('△ ○ □',0,12);
  limb(c,-18,-18,-30,8,9,'#8a7c62');limb(c,18,-18,30,8,9,'#8a7c62');
  c.restore();},
 mummy(c,t,flash){c.save();shadow(c,0,32,19);const wob=Math.sin(t*7)*.07;c.rotate(wob);
  limb(c,-4,10,-8+Math.sin(t*7)*6,30,8,'#d8cdb2');limb(c,5,10,9-Math.sin(t*7)*6,30,8,'#c9bb9c');
  const g=c.createLinearGradient(-14,0,14,0);g.addColorStop(0,'#c9bb9c');g.addColorStop(.5,'#efe4c8');g.addColorStop(1,'#b8a888');
  c.fillStyle=flash>0?'#fff':g;c.strokeStyle='rgba(80,66,40,.8)';c.lineWidth=2;
  rr(c,-14,-20,28,34,9);c.fill();c.stroke();
  c.strokeStyle='rgba(120,100,66,.65)';c.lineWidth=2;
  for(let i=0;i<5;i++){c.beginPath();c.moveTo(-14,-14+i*7);c.quadraticCurveTo(0,-10+i*7,14,-14+i*7);c.stroke();}
  limb(c,11,-13,30,-18+Math.sin(t*7)*3,7.5,'#e2d5b4');limb(c,-11,-13,14,-6-Math.sin(t*7)*3,7.5,'#d8cdb2');
  ell(c,31,-18+Math.sin(t*7)*3,4.6,4.6,'#efe4c8');
  ell(c,0,-31,11.5,12.5,flash>0?'#fff':'#e8dcbc');c.strokeStyle='rgba(80,66,40,.8)';c.beginPath();c.ellipse(0,-31,11.5,12.5,0,0,TAU);c.stroke();
  c.strokeStyle='rgba(120,100,66,.7)';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-11,-38+i*7);c.lineTo(11,-40+i*7);c.stroke();}
  ell(c,-4,-31,2.6,3.4,'#201408');ell(c,5,-31,2.6,3.4,'#201408');
  ell(c,-4,-31,1.1,1.5,'#ffcf3f');ell(c,5,-31,1.1,1.5,'#ffcf3f');
  c.strokeStyle='#6e5636';c.beginPath();c.moveTo(-4,-22);c.lineTo(5,-23);c.stroke();
  c.restore();},
 boss(c,t,flash,phase){c.save();shadow(c,0,66,58);const bob=Math.sin(t*2.2)*3;c.translate(0,bob);
  limb(c,-24,26,-34,64,17,'#5a5042');limb(c,24,26,34,64,17,'#6e6252');
  ell(c,-36,66,15,7,'#453c2e');ell(c,36,66,15,7,'#453c2e');
  const g=c.createLinearGradient(-42,0,42,0);g.addColorStop(0,'#6e6252');g.addColorStop(.5,'#b3a37f');g.addColorStop(1,'#544a38');
  c.fillStyle=flash>0?'#fff':g;c.strokeStyle='rgba(25,18,8,.85)';c.lineWidth=3;
  rr(c,-42,-42,84,74,16);c.fill();c.stroke();
  c.strokeStyle='rgba(60,48,28,.65)';c.lineWidth=2;
  for(let i=0;i<4;i++){c.beginPath();c.moveTo(-42,-24+i*17);c.lineTo(42,-24+i*17);c.stroke();}
  /* 가슴 코어 */
  const core=phase===3?'#ff3355':phase===2?'#ff9a2a':'#ffd75a';
  ell(c,0,-6,17,17,'#2c2416');ell(c,0,-6,12+Math.sin(t*6)*2,12+Math.sin(t*6)*2,core);
  ell(c,0,-6,5.5,5.5,'#fff6d8');
  c.fillStyle='#1a7a8a';c.font='900 16px sans-serif';c.textAlign='center';c.fillText('◉ △ ○',0,26);
  /* 팔: 거대한 주먹 */
  const raise=phase>=2?Math.sin(t*3.4)*16:0;
  limb(c,-40,-30,-72,-2-raise,19,'#7d6f55');limb(c,40,-30,72,-2+raise,19,'#8a7c62');
  ell(c,-76,2-raise,17,15,'#5a5042');ell(c,76,2+raise,17,15,'#6e6252');
  c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2;
  for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(-76+i*9,-8-raise);c.lineTo(-76+i*9,10-raise);c.stroke();
   c.beginPath();c.moveTo(76+i*9,-8+raise);c.lineTo(76+i*9,10+raise);c.stroke();}
  /* 머리 */
  rr(c,-27,-92,54,52,12);c.fillStyle=flash>0?'#fff':g;c.fill();c.stroke();
  c.fillStyle='#c0392b';c.fillRect(-27,-92,54,11);
  c.fillStyle='#ffd75a';c.font='900 15px sans-serif';c.fillText('☀',0,-82);
  ell(c,-13,-64,6.5,4.4,phase===3?'#ff2233':'#ffd75a');ell(c,13,-64,6.5,4.4,phase===3?'#ff2233':'#ffd75a');
  c.strokeStyle='#2c2416';c.lineWidth=3.4;c.beginPath();
  c.moveTo(-21,-74);c.lineTo(-6,-68);c.moveTo(21,-74);c.lineTo(6,-68);c.stroke();
  c.fillStyle='#2c2416';rr(c,-14,-52,28,9,4);c.fill();
  c.fillStyle='#efe4c8';for(let i=0;i<4;i++)c.fillRect(-11+i*7,-52,4.5,8);
  c.restore();},
 relic(c,t,col){c.save();c.rotate(Math.sin(t*3)*.25);const s=1+Math.sin(t*5)*.1;c.scale(s,s);
  ell(c,0,0,17,17,'rgba(255,215,90,.28)');
  const g=c.createLinearGradient(-9,-13,9,13);g.addColorStop(0,'#fff6d8');g.addColorStop(.5,col);g.addColorStop(1,'#7a4a00');
  c.fillStyle=g;c.strokeStyle='rgba(70,45,0,.85)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(0,-14);c.lineTo(10,-3);c.lineTo(6,13);c.lineTo(-6,13);c.lineTo(-10,-3);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.3;
  c.beginPath();c.moveTo(0,-14);c.lineTo(0,13);c.moveTo(-10,-3);c.lineTo(10,-3);c.stroke();
  c.restore();},
 anchor(c,t,active){c.save();const p=1+Math.sin(t*4.4)*.09;c.scale(p,p);
  ell(c,0,0,active?26:19,active?26:19,active?'rgba(255,210,63,.4)':'rgba(255,255,255,.16)');
  c.strokeStyle=active?'#ffd23f':'#e8dcc0';c.lineWidth=4;
  c.beginPath();c.arc(0,0,11,0,TAU);c.stroke();
  c.fillStyle=active?'#ffd23f':'#c9a75a';ell(c,0,0,4.6,4.6,c.fillStyle);
  c.strokeStyle='rgba(70,45,10,.8)';c.lineWidth=3;c.beginPath();c.moveTo(0,-11);c.lineTo(0,-30);c.stroke();
  c.restore();}
};
try{window.GameSprites.__cfg=GAME;}catch(e){}
})();
