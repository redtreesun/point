/* POINT STUDIO 뮤즈 #088 마왕 군대 ULTRA — 공용 에셋 추출본
 * 원본: games/088-demon-army-ultra.html (동작·파일명 유지, 원본 무수정)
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

const ZONES88=[
 {name:'1왕국 · 새벽의 변경',short:'새벽 변경',sky:'#3a2438',sky2:'#7a3040',ground:'#4a3040',lane:'#5e3a4a',acc:'#ff5a6e',castle:'#8a93b8'},
 {name:'2왕국 · 강철 요새',short:'강철 요새',sky:'#232838',sky2:'#4a4258',ground:'#38323e',lane:'#4a4250',acc:'#cfd8dc',castle:'#6e7a94'},
 {name:'3왕국 · 성기사단령',short:'성기사단령',sky:'#2e2a1e',sky2:'#6e5a28',ground:'#453c28',lane:'#574a32',acc:'#ffd75a',castle:'#c9b888'},
 {name:'4왕국 · 마법 학원 도시',short:'마법 도시',sky:'#1c1c42',sky2:'#3a2a6e',ground:'#2e2850',lane:'#3e3666',acc:'#c98aff',castle:'#7a6eb8'},
 {name:'5왕국 · 황금 수도',short:'황금 수도',sky:'#38241c',sky2:'#8a4a24',ground:'#50362a',lane:'#664638',acc:'#ffb703',castle:'#d9a75f'},
 {name:'6왕국 · 빛의 옥좌',short:'빛의 옥좌',sky:'#2c2030',sky2:'#9e3040',ground:'#422a34',lane:'#553844',acc:'#ff3355',castle:'#efe4c8'}];
const EDEF88={soldier:{hp:95,atk:13,sp:38,range:36,cd:.85,score:130,cur:5},
 archer:{hp:62,atk:15,sp:36,range:155,cd:1.3,score:170,cur:7},
 paladin:{hp:230,atk:22,sp:34,range:38,cd:.9,score:340,cur:14,holy:1},
 wizard:{hp:85,atk:30,sp:32,range:165,cd:1.5,score:360,cur:15,splash:48},
 king:{hp:1500,atk:40,sp:26,range:52,cd:1,score:5000,cur:120,splash:44}};
const LANES=[78,195,312];
const ROSTER=[
 {type:'imp',name:'임프 떼',cost:20,n:3,hp:42,atk:11,sp:66,range:34,cd:.55,desc:'싸고 빠름'},
 {type:'skeleton',name:'해골 기사',cost:35,n:1,hp:190,atk:17,sp:44,range:36,cd:.8,desc:'탱커'},
 {type:'mage',name:'다크 메이지',cost:45,n:1,hp:70,atk:26,sp:40,range:150,cd:1.25,splash:52,desc:'광역 원거리'},
 {type:'gargoyle',name:'가고일',cost:50,n:2,hp:96,atk:19,sp:78,range:36,cd:.7,fly:1,desc:'공중·근접 무효'},
 {type:'ogre',name:'오우거',cost:90,n:1,hp:560,atk:44,sp:30,range:46,cd:1.15,splash:40,desc:'거대 광역'}];
const GAME={
 meta:{title:'마왕 군대 ULTRA',icon:'😈',sub:'#088 · 역타워 어썰트 / 부대 지휘·마왕 직접 참전',
  fun:'상성 맞춰 부대를 쏟아붓고, 적이 뭉친 순간 마왕 슬램으로 한꺼번에 쓸어버리는 쾌감!',
  how:['◀ ▶ 레인 선택 · 선택(J)으로 부대 교체 · 소환(K) — 화면 레인 탭도 소환','상성: 가고일은 지상 근접 무효 / 성기사는 해골에 강함 / 메이지는 뭉친 적에 광역','연쇄 처치하면 마나 서지! 더 많이 쏟아부어라','마왕 슬램(Shift): 적이 뭉쳤을 때 쓰면 오버킬 콤보','성문을 부수면 승리 — 6왕국 침공 후 무한 반란 진압'],
  currency:'💀',saveKey:'point.088.demon-army.v1',baseHp:100,
  zones:ZONES88,
  buttons:[{id:'left',label:'◀레인',side:'L'},{id:'right',label:'레인▶',side:'L'},
   {id:'a',label:'부대선택',side:'R'},{id:'b',label:'소환!',side:'R',big:1},{id:'c',label:'슬램',side:'R'}],
  bgm:{bpm:82,roots:[110,98,87.3,98],bass:[0,-1,0,-1,3,-1,0,-1,0,-1,0,-1,6,-1,5,3],
   melody:[12,-1,-1,15,-1,-1,12,-1,10,-1,-1,-1,7,-1,-1,-1,12,-1,-1,15,19,-1,15,12,10,-1,7,-1,5,-1,-1,-1],
   bassWave:'sawtooth',melWave:'sawtooth',perc:'taiko'},
  dex:[{id:'imp',icon:'👺',name:'임프 떼',desc:'한 번에 3마리. 궁수에게 붙으면 녹인다.'},
   {id:'skeleton',icon:'💀',name:'해골 기사',desc:'단단한 탱커. 성기사 신성 공격엔 약하다.'},
   {id:'mage',icon:'🧙',name:'다크 메이지',desc:'뭉친 적에게 광역 마법. 뒤에서 지켜라.'},
   {id:'gargoyle',icon:'🦇',name:'가고일',desc:'날아서 지상 근접 공격을 무시한다. 궁수·마법사 주의.'},
   {id:'ogre',icon:'👹',name:'오우거',desc:'비싸지만 전선을 혼자 밀어붙인다.'},
   {id:'soldier',icon:'⚔️',name:'왕국 병사',desc:'기본 보병. 임프 떼로 감싸라.'},
   {id:'archer',icon:'🏹',name:'왕국 궁수',desc:'가고일과 메이지의 천적.'},
   {id:'paladin',icon:'✚',name:'성기사',desc:'언데드(해골)에게 2배 피해.'},
   {id:'wizard',icon:'🔮',name:'궁정 마법사',desc:'광역 마법. 임프 떼가 한 번에 녹는다.'},
   {id:'king',icon:'♛',name:'빛의 왕',desc:'성문이 반쯤 무너지면 직접 출진한다.'}],
  upgrades:[
   {id:'mana',icon:'🔮',name:'마나 샘',desc:'마나 재생 +45%. 더 쏟아부어라.'},
   {id:'atk',icon:'⚔️',name:'어둠의 축복',desc:'전 부대 공격력 +30%.'},
   {id:'hp',icon:'🛡️',name:'불사의 군단',desc:'전 부대 체력 +35%.'},
   {id:'slam',icon:'💥',name:'대지 분쇄',desc:'마왕 슬램 피해 +60%, 쿨다운 감소.'},
   {id:'swarm',icon:'👺',name:'임프 증식',desc:'임프 소환 수 +2.',max:2},
   {id:'evolve',icon:'😈',name:'마족 진화',desc:'전 부대 공·체 +20%, 이동 속도 상승.',max:2},
   {id:'heart',icon:'❤️',name:'마왕의 심장',desc:'최대 HP +30, 즉시 회복.'}]},
 resetRun(){},
 applyUpgrade(id){if(id==='heart'){G.maxHp+=30;G.hp=Math.min(G.maxHp,G.hp+30);}},
 init(z,endless){zonePal88=ZONES88[z];allies=[];foes=[];shots88=[];
  mana=85;selUnit=0;selLane=1;waveT=2.2;waveN=0;slamCd=0;kingSpawned=false;killStreak=0;deployCd=0;
  castleMax=castleHp=Math.round((950+z*320)*(endless?1.35:1));
  /* 첫 30초 훅: 병사 무리가 바로 내려오고 마나 가득 */
  for(let i=0;i<3;i++)this.spawnFoe('soldier',i,215+i*26);
  this.spawnFoe('archer',1,150);
  toast('👺 임프 떼를 소환(K)해 덮쳐라!');},
 spawnFoe(type,lane,y){const d=EDEF88[type],sc=1+G.zone*.28+(G.endless?.55:0);
  foes.push({type,lane,x:LANES[lane]+rnd(-16,16),y:y===undefined?168:y,hp:d.hp*sc,max:d.hp*sc,
   t:rnd(0,6),atkCd:rnd(.2,.7),atk:0,flash:0});seeDex(type);
  if(type==='king')setBoss('빛의 왕 — '+zonePal88.short,foes[foes.length-1].hp);},
 deploy(lane){const u=ROSTER[selUnit];
  if(deployCd>0)return;
  if(mana<u.cost){FX.text(LANES[lane],560,'마나 부족!','#c98aff',17);SFX.play('ui');return;}
  mana-=u.cost;deployCd=.32;seeDex(u.type);SFX.play('deploy');
  const n=u.n+(u.type==='imp'?2*(G.up.swarm||0):0);
  const hpMul=(1+.35*(G.up.hp||0))*(1+.2*(G.up.evolve||0));
  for(let i=0;i<n;i++){allies.push({type:u.type,lane,x:LANES[lane]+(i-(n-1)/2)*30+rnd(-6,6),y:612+rnd(0,26),
   hp:u.hp*hpMul,max:u.hp*hpMul,t:rnd(0,6),atkCd:rnd(.1,.5),atk:0,flash:0,fly:u.fly||0});
   FX.burst(LANES[lane]+(i-(n-1)/2)*30,606,12,'#c98aff',150,.55,4.5,80);}
  FX.ring(LANES[lane],606,'#ff5a6e',58);addCombo(1);},
 slam(){if(slamCd>0){FX.text(195,540,'슬램 쿨다운 '+slamCd.toFixed(1),'#fff',15);return;}
  slamCd=Math.max(4.5,8-1.2*(G.up.slam||0));slamAnim=1;SFX.play('slam');
  FX.kick(16);FX.hit(.09);FX.doFlash('#ff3355',.22);
  const dmg=150*(1+.6*(G.up.slam||0));let hit=0;
  for(const f of foes){if(f.y>330){hit++;this.damageFoe(f,dmg*(f.y>470?1.4:1),true);}}
  FX.ring(195,520,'#ff5a6e',250);FX.burst(195,560,52,'#ff8a5a',380,.9,7,380);
  if(hit>=4){FX.slowmo=.3;addScore(hit*140,195,430,'💥 오버킬 슬램 ×'+hit+'!');addCombo(hit*2);SFX.play('crit');}
  else if(hit>0)addScore(hit*70,195,450,'💥 슬램 ×'+hit);
  else FX.text(195,450,'적이 뭉쳤을 때 써라!','#ffd9de',16);},
 damageFoe(f,dmg,bySlam){f.hp-=dmg;f.flash=.13;
  if(f.type==='king')bossHp(f.hp);
  if(f.hp<=0&&!f.dead){f.dead=true;G.kills++;gainXP(f.type==='king'?20:1);
   killStreak++;streakT=2.4;addCombo(2);
   SFX.play('boom');FX.burst(f.x,f.y-14,26,'#ff8a7a',260,.75,6,300);
   const d=EDEF88[f.type];addScore(d.score,f.x,f.y-52);gainCurrency(d.cur,f.x,f.y-20);
   mana=Math.min(160,mana+4);
   if(killStreak>0&&killStreak%6===0){mana=Math.min(160,mana+34);SFX.play('power');
    FX.text(195,360,'🔮 마나 서지! +34','#c98aff',22);FX.ring(195,430,'#c98aff',150);addScore(220,195,392,'연쇄 처치!');}
   if(f.type==='king'){clearBoss();addScore(3000,f.x,f.y-80,'♛ 왕을 쓰러뜨렸다!');castleHp=Math.min(castleHp,castleMax*.18);}}},
 damageAlly(a,dmg,srcType){let d=dmg;
  if(srcType==='paladin'&&a.type==='skeleton')d*=2;
  a.hp-=d;a.flash=.13;
  if(a.hp<=0&&!a.dead){a.dead=true;FX.burst(a.x,a.y-14,16,'#9a8fb8',200,.6,5,260);SFX.play('hit');}},
 hudExtra(){const u=ROSTER[selUnit];
  return '🔮 '+Math.floor(mana)+' · '+u.name+'('+u.cost+') '+u.desc+' · 성문 '+Math.ceil(castleHp/castleMax*100)+'%'+(slamCd<=0?' · 슬램 준비!':'');},
 devBoss(){castleHp=castleMax*.45;if(!kingSpawned){kingSpawned=true;this.spawnFoe('king',1,190);}},
 update(dt,inp){mana=Math.min(160,mana+(9+4.2*(G.up.mana||0))*dt);
  deployCd=Math.max(0,deployCd-dt);slamCd=Math.max(0,slamCd-dt);
  slamAnim=Math.max(0,slamAnim-dt*2.2);
  streakT-=dt;if(streakT<=0)killStreak=0;
  if(inp.pressed.left){selLane=(selLane+2)%3;SFX.play('ui');}
  if(inp.pressed.right){selLane=(selLane+1)%3;SFX.play('ui');}
  if(inp.pressed.a){selUnit=(selUnit+1)%ROSTER.length;SFX.play('ui');
   const u=ROSTER[selUnit];toast(u.name+' · 마나 '+u.cost+' · '+u.desc);}
  if(inp.pressed.b)this.deploy(selLane);
  if(inp.pressed.c)this.slam();
  if(inp.pressed.tap&&inp.tapY>190&&inp.tapY<660){
   let lane=0,bd=1e9;LANES.forEach((x,i)=>{const d=Math.abs(x-inp.tapX);if(d<bd){bd=d;lane=i;}});
   selLane=lane;this.deploy(lane);}
  /* 웨이브 */
  waveT-=dt;
  if(waveT<=0){waveT=Math.max(3.4,6.2-G.zone*.4-(G.endless?.8:0));waveN++;
   const pool=['soldier','soldier','archer'];if(G.zone>=1)pool.push('paladin');if(G.zone>=2)pool.push('wizard','archer');if(G.zone>=3)pool.push('paladin','wizard');
   const n=2+Math.min(4,(waveN/2)|0)+ (G.zone>=3?1:0);
   for(let i=0;i<n;i++)this.spawnFoe(pool[irnd(0,pool.length-1)],irnd(0,2),150-rnd(0,50));
   if(waveN%4===0)toast('⚔️ 왕국군 제'+waveN+'파!');}
  if(!kingSpawned&&castleHp<castleMax*.5){kingSpawned=true;this.spawnFoe('king',1,180);
   toast('♛ 빛의 왕이 직접 출진했다!');SFX.play('boss');}
  const atkMul=(1+.3*(G.up.atk||0))*(1+.2*(G.up.evolve||0));
  const spMul=1+.14*(G.up.evolve||0);
  /* 아군 AI: 위로 진군, 사거리 내 적 공격, 성문 공격 */
  for(const a of allies){a.t+=dt;a.flash=Math.max(0,a.flash-dt);a.atk=Math.max(0,a.atk-dt);
   const u=ROSTER.find(r=>r.type===a.type);a.atkCd-=dt;
   let target=null,bd=1e9;
   for(const f of foes){if(f.dead)continue;const d=dist(a.x,a.y,f.x,f.y);
    if(d<bd){bd=d;target=f;}}
   if(target&&bd<=u.range+22){if(a.atkCd<=0){a.atkCd=u.cd;a.atk=.3;
     if(u.range>80){shots88.push({x:a.x,y:a.y-38,tx:target,side:'ally',dmg:u.atk*atkMul,splash:u.splash||0,col:'#c98aff',sp:330});SFX.play('shoot');}
     else{this.damageFoe(target,u.atk*atkMul);FX.sparks(target.x,target.y-18,7,'#ff8a7a');SFX.play('hit');
      if(u.splash)for(const f of foes)if(f!==target&&dist(f.x,f.y,target.x,target.y)<u.splash)this.damageFoe(f,u.atk*atkMul*.55);}}}
   else if(a.y<=212){if(a.atkCd<=0){a.atkCd=u.cd;a.atk=.3;castleHp-=u.atk*atkMul*1.15;
     FX.sparks(a.x,168,10,'#ffd75a');FX.kick(2.4);SFX.play('hit');addCombo(1);
     if(Math.random()<.3)addScore(46,a.x,196,'성문 타격');
     if(castleHp<=0&&G.mode==='play'){castleHp=0;SFX.play('boom');FX.kick(18);FX.doFlash('#fff',.4);
      FX.burst(195,150,90,'#ffb703',420,1.2,8,320);addScore(4000,195,240,'🏰 성문 함락!');
      gainCurrency(90,195,280);clearBoss();setTimeout(()=>{if(G.mode==='play')zoneCleared();},1000);}}}
   else{a.y-=u.sp*spMul*dt;a.x+=clamp(LANES[a.lane]-a.x,-1,1)*26*dt;}}
  allies=allies.filter(a=>!a.dead);
  /* 적 AI: 아래로 진군, 마왕 게이트 공격 */
  for(const f of foes){f.t+=dt;f.flash=Math.max(0,f.flash-dt);f.atk=Math.max(0,f.atk-dt);
   const d=EDEF88[f.type];f.atkCd-=dt;
   let target=null,bd=1e9;
   for(const a of allies){if(a.dead)continue;
    if(a.fly&&d.range<80)continue; /* 지상 근접은 가고일을 못 때림 */
    const dd=dist(f.x,f.y,a.x,a.y);if(dd<bd){bd=dd;target=a;}}
   if(target&&bd<=d.range+22){if(f.atkCd<=0){f.atkCd=d.cd;f.atk=.3;
     if(d.range>80){shots88.push({x:f.x,y:f.y-38,tx:target,side:'foe',dmg:d.atk,splash:d.splash||0,col:'#aee9ff',sp:310,src:f.type});SFX.play('shoot');}
     else{this.damageAlly(target,d.atk,f.type);FX.sparks(target.x,target.y-18,7,'#ffe27a');
      if(d.splash)for(const a of allies)if(a!==target&&dist(a.x,a.y,target.x,target.y)<d.splash)this.damageAlly(a,d.atk*.55,f.type);}}}
   else if(f.y>=600){if(f.atkCd<=0){f.atkCd=d.cd;f.atk=.3;
     if(hurtPlayer(Math.round(d.atk*.42))){FX.kick(7);toast('마왕 게이트가 공격받는다!');}}}
   else{f.y+=d.sp*dt;f.x+=clamp(LANES[f.lane]-f.x,-1,1)*22*dt;}}
  foes=foes.filter(f=>!f.dead);
  for(const s of shots88){if(!s.tx||s.tx.dead){s.dead=true;continue;}
   const a=Math.atan2((s.tx.y-18)-s.y,s.tx.x-s.x);
   s.x+=Math.cos(a)*s.sp*dt;s.y+=Math.sin(a)*s.sp*dt;
   if(dist(s.x,s.y,s.tx.x,s.tx.y-18)<24){s.dead=true;
    if(s.side==='ally'){this.damageFoe(s.tx,s.dmg);
     if(s.splash){FX.ring(s.tx.x,s.tx.y-14,'#c98aff',s.splash+18);FX.burst(s.tx.x,s.tx.y-14,18,'#c98aff',240,.6,5,160);
      for(const f of foes)if(f!==s.tx&&dist(f.x,f.y,s.tx.x,s.tx.y)<s.splash)this.damageFoe(f,s.dmg*.6);}}
    else{this.damageAlly(s.tx,s.dmg,s.src);
     if(s.splash)for(const a2 of allies)if(a2!==s.tx&&dist(a2.x,a2.y,s.tx.x,s.tx.y)<s.splash)this.damageAlly(a2,s.dmg*.6,s.src);}
    SFX.play('hit');}}
  shots88=shots88.filter(s=>!s.dead);
 },
 draw(c){const pal=zonePal88||ZONES88[0],t=G.time;
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,pal.sky);g.addColorStop(.45,pal.sky2);g.addColorStop(1,'#180c14');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 붉은 달 + 구름 */
  ell(c,322,84,34,34,'#e83a4a');ell(c,322,84,50,50,'rgba(232,58,74,.22)');
  ell(c,310,76,7,7,'rgba(120,20,34,.6)');ell(c,334,94,5,5,'rgba(120,20,34,.6)');
  c.fillStyle='rgba(20,10,24,.72)';
  for(let i=0;i<4;i++){const cx=((i*149+t*9)%(W+150))-75,cy=54+i*30;
   ell(c,cx,cy,52,13,'rgba(20,10,24,.72)');ell(c,cx+34,cy+5,36,10,'rgba(20,10,24,.72)');}
  /* 먼 산 + 죽은 나무 */
  c.fillStyle='rgba(16,8,20,.85)';
  c.beginPath();c.moveTo(0,300);c.lineTo(58,196);c.lineTo(116,300);c.lineTo(196,214);c.lineTo(272,300);c.lineTo(336,202);c.lineTo(390,300);c.lineTo(390,760);c.lineTo(0,760);c.fill();
  for(const tx of[26,364]){c.strokeStyle='#120818';c.lineWidth=5;c.lineCap='round';
   c.beginPath();c.moveTo(tx,470);c.quadraticCurveTo(tx+4,400,tx-4,352);c.stroke();c.lineWidth=3.4;
   c.beginPath();c.moveTo(tx,392);c.lineTo(tx-26,362);c.moveTo(tx,378);c.lineTo(tx+24,346);c.moveTo(tx-2,360);c.lineTo(tx-18,332);c.stroke();}
  /* 전장 지면 + 레인 */
  const gg=c.createLinearGradient(0,180,0,H);gg.addColorStop(0,pal.ground);gg.addColorStop(1,'#1c0f16');
  c.fillStyle=gg;c.fillRect(0,186,W,H-186);
  LANES.forEach((x,i)=>{c.fillStyle=i===selLane?'rgba(255,90,110,.20)':pal.lane;
   c.beginPath();c.moveTo(x-44,760);c.lineTo(x-30,196);c.lineTo(x+30,196);c.lineTo(x+44,760);c.closePath();c.fill();
   if(i===selLane){c.strokeStyle='rgba(255,90,110,.8)';c.lineWidth=2.4;c.setLineDash([9,8]);c.stroke();c.setLineDash([]);}});
  /* 용암 균열 */
  c.strokeStyle='rgba(255,90,40,'+(.45+.3*Math.sin(t*3))+')';c.lineWidth=2.2;
  for(let i=0;i<5;i++){const y=300+i*96;c.beginPath();c.moveTo(6,y);
   c.lineTo(52,y+16);c.lineTo(96,y+4);c.stroke();
   c.beginPath();c.moveTo(384,y+30);c.lineTo(338,y+46);c.lineTo(296,y+34);c.stroke();}
  /* 성 (위) */
  c.save();c.translate(195,150);
  const cg=c.createLinearGradient(-150,0,150,0);cg.addColorStop(0,pal.castle);cg.addColorStop(.5,'#f2ead2');cg.addColorStop(1,pal.castle);
  c.fillStyle=cg;c.strokeStyle='rgba(20,16,30,.85)';c.lineWidth=2.6;
  rr(c,-152,-58,304,86,8);c.fill();c.stroke();
  for(let i=0;i<9;i++){c.fillRect(-148+i*35,-74,22,18);c.strokeRect(-148+i*35,-74,22,18);}
  for(const s of[-1,1]){rr(c,s*150-24,-104,48,132,8);c.fill();c.stroke();
   c.fillStyle=pal.acc;c.beginPath();c.moveTo(s*150-28,-104);c.lineTo(s*150,-140);c.lineTo(s*150+28,-104);c.closePath();c.fill();c.stroke();
   c.fillStyle='#2c2416';rr(c,s*150-7,-76,14,24,6);c.fill();c.fillStyle=cg;}
  /* 성문 */
  const gateFrac=castleHp/castleMax;
  c.fillStyle='#3a2412';rr(c,-42,-34,84,62,9);c.fill();c.stroke();
  c.strokeStyle='rgba(0,0,0,.65)';c.lineWidth=2;
  for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*12,-34);c.lineTo(i*12,28);c.stroke();}
  c.fillStyle='#8a93a8';c.fillRect(-42,-16,84,6);c.fillRect(-42,10,84,6);
  if(gateFrac<.6){c.strokeStyle='rgba(20,10,5,.9)';c.lineWidth=2.6;
   c.beginPath();c.moveTo(-24,-32);c.lineTo(-8,-8);c.lineTo(-20,16);c.moveTo(18,-30);c.lineTo(6,-2);c.lineTo(22,22);c.stroke();}
  if(gateFrac<.3&&Math.random()<.3)FX.burst(195+rnd(-36,36),150,2,'rgba(90,90,100,.8)',50,1,6,-60);
  /* 깃발 */
  for(const fx of[-96,0,96]){limb(c,fx,-74,fx,-112,3.4,'#4a3a22');
   c.fillStyle=pal.acc;c.beginPath();c.moveTo(fx,-112);
   c.quadraticCurveTo(fx+22,-108+Math.sin(t*6+fx)*3,fx+34,-100);c.quadraticCurveTo(fx+16,-96,fx,-94);c.fill();}
  c.fillStyle='#fff';c.font='900 14px sans-serif';c.textAlign='center';
  c.fillText('🏰 '+pal.short+' 성문 '+Math.ceil(gateFrac*100)+'%',0,-122);
  c.restore();
  /* 성문 HP 바 */
  c.fillStyle='#000a';rr(c,80,196,230,10,5);c.fill();
  c.fillStyle=gateFrac>.5?'#7dff8a':gateFrac>.25?'#ffb703':'#ff5a5a';
  rr(c,81,197,228*gateFrac,8,4);c.fill();
  /* 유닛 (y 정렬) */
  const all=allies.map(a=>({e:a,ally:1})).concat(foes.map(f=>({e:f,ally:0}))).sort((p,q)=>p.e.y-q.e.y);
  for(const {e,ally} of all){c.save();c.translate(e.x,e.y-(e.fly?26+Math.sin(e.t*6)*5:0));
   if(ally)window.GameSprites.unit(c,e.type,e.t,e.flash,e.atk);
   else window.GameSprites.enemy(c,e.type,e.t,e.flash,e.atk);
   c.restore();
   if(e.hp<e.max){c.fillStyle='#000a';c.fillRect(e.x-20,e.y-56-(e.type==='king'?36:0),40,5.5);
    c.fillStyle=ally?'#c98aff':'#ff5a5a';
    c.fillRect(e.x-19,e.y-55-(e.type==='king'?36:0),38*clamp(e.hp/e.max,0,1),3.6);}}
  for(const s of shots88){ell(c,s.x,s.y,9,9,s.col);ell(c,s.x,s.y,4,4,'#fff');}
  /* 마왕 게이트 + 마왕 */
  c.fillStyle='#241019';c.strokeStyle='rgba(255,90,110,.55)';c.lineWidth=2.4;
  rr(c,18,664,354,96,14);c.fill();c.stroke();
  c.strokeStyle='rgba(255,90,40,.7)';c.lineWidth=2;
  c.beginPath();c.moveTo(30,742);c.lineTo(90,724);c.lineTo(150,740);c.stroke();
  c.beginPath();c.moveTo(360,742);c.lineTo(300,724);c.lineTo(240,740);c.stroke();
  c.save();c.translate(195,712);c.scale(.82,.82);
  window.GameSprites.demonLord(c,t,0,slamAnim);c.restore();
  /* 마나 바 + 선택 부대 카드 */
  c.fillStyle='#000b';rr(c,14,612,150,34,10);c.fill();c.strokeStyle='#c98aff';c.lineWidth=1.8;rr(c,14,612,150,34,10);c.stroke();
  c.fillStyle='#3a2458';rr(c,20,630,138,10,5);c.fill();
  c.fillStyle='#c98aff';rr(c,20,630,138*clamp(mana/160,0,1),10,5);c.fill();
  c.fillStyle='#fff';c.font='900 12.5px sans-serif';c.textAlign='left';
  c.fillText('🔮 마나 '+Math.floor(mana),20,626);
  const u=ROSTER[selUnit];
  c.fillStyle='#000b';rr(c,226,612,150,34,10);c.fill();
  c.strokeStyle=mana>=u.cost?'#ffd23f':'#666';rr(c,226,612,150,34,10);c.stroke();
  c.fillStyle='#fff';c.textAlign='center';
  c.fillText(u.name+' · '+u.cost,301,626);
  c.font='800 11px sans-serif';c.fillStyle='#ffd9de';c.fillText(u.desc+' (선택 J)',301,641);
  if(slamCd<=0){c.fillStyle='rgba(255,51,85,'+(.65+.35*Math.sin(t*7))+')';
   c.font='900 15px sans-serif';c.fillText('💥 슬램 준비 완료!',195,602);}
 }
};

/* ===== GameSFX (원본 추출) ===== */
window.GameSFX={
 ac:null,master:null,muted:false,step:0,nextT:0,timer:null,cfg:null,
 init(cfg){this.cfg=cfg;if(this.ac)return;try{this.ac=new (window.AudioContext||window.webkitAudioContext)();
  this.master=this.ac.createGain();this.master.gain.value=.5;
  const comp=this.ac.createDynamicsCompressor();this.master.connect(comp);comp.connect(this.ac.destination);}catch(e){}},
 resume(){if(this.ac&&this.ac.state==='suspended')this.ac.resume();},
 tone(f,dur,type,vol,slide,when){if(!this.ac||this.muted)return;const t=when||this.ac.currentTime;
  const o=this.ac.createOscillator(),g=this.ac.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+dur);
  g.gain.setValueAtTime(vol||.15,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur+.02);},
 noise(dur,vol,freq,when){if(!this.ac||this.muted)return;const t=when||this.ac.currentTime;
  const len=Math.max(1,this.ac.sampleRate*dur|0),buf=this.ac.createBuffer(1,len,this.ac.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
  const s=this.ac.createBufferSource();s.buffer=buf;const f=this.ac.createBiquadFilter();f.type='lowpass';f.frequency.value=freq||1200;
  const g=this.ac.createGain();g.gain.value=vol||.2;s.connect(f);f.connect(g);g.connect(this.master);s.start(t);},
 play(name){if(!this.ac||this.muted)return;const T=(f,d,ty,v,s)=>this.tone(f,d,ty,v,s);
  switch(name){
   case 'shoot':T(rnd(700,900),.09,'square',.07,240);break;
   case 'cannon':this.noise(.35,.5,500);T(90,.35,'sine',.5,38);break;
   case 'hit':this.noise(.08,.22,2400);T(220,.07,'square',.1,110);break;
   case 'crit':T(1320,.16,'square',.16,1980);this.noise(.14,.3,3200);break;
   case 'boom':this.noise(.55,.6,420);T(70,.55,'sine',.6,30);break;
   case 'hurt':T(320,.2,'sawtooth',.2,90);break;
   case 'jump':T(300,.16,'square',.1,640);break;
   case 'swing':this.noise(.16,.16,3600);break;
   case 'grapple':T(500,.12,'square',.12,1100);break;
   case 'pickup':T(880,.1,'sine',.16);setTimeout(()=>T(1320,.16,'sine',.16),60);break;
   case 'coin':T(1560,.07,'square',.1);setTimeout(()=>T(2090,.14,'square',.1),55);break;
   case 'power':[523,659,784,1046].forEach((f,i)=>setTimeout(()=>T(f,.18,'square',.14),i*70));break;
   case 'graze':T(rnd(1700,2100),.07,'sine',.09,2600);break;
   case 'roll':this.noise(.22,.2,1800);T(400,.22,'sine',.12,900);break;
   case 'lock':T(1900,.06,'square',.09);break;
   case 'missile':this.noise(.3,.25,900);T(300,.3,'sawtooth',.08,900);break;
   case 'deploy':T(180,.15,'triangle',.25,90);this.noise(.12,.2,700);break;
   case 'slam':this.noise(.4,.55,350);T(60,.45,'sine',.6,28);break;
   case 'rewind':T(1400,.4,'sawtooth',.1,180);break;
   case 'swap':T(600,.14,'square',.12,1200);setTimeout(()=>T(1200,.14,'square',.12,600),80);break;
   case 'boss':[110,110,165,110].forEach((f,i)=>setTimeout(()=>T(f,.3,'sawtooth',.22),i*190));break;
   case 'clear':[523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>T(f,.26,'triangle',.2),i*110));break;
   case 'over':[392,330,262,196].forEach((f,i)=>setTimeout(()=>T(f,.34,'triangle',.2),i*180));break;
   case 'ui':T(760,.07,'square',.09);break;
   case 'heal':T(660,.2,'sine',.15,990);break;
   case 'slash':this.noise(.13,.28,4200);T(900,.1,'square',.07,300);break;
  }},
 startBGM(){if(!this.ac||this.timer)return;this.step=0;this.nextT=this.ac.currentTime+.06;
  const spb=60/this.cfg.bpm/2; /* 8분음표 */
  this.timer=setInterval(()=>{if(!this.ac)return;
   while(this.nextT<this.ac.currentTime+.18){this.scheduleStep(this.step,this.nextT);this.step=(this.step+1)%64;this.nextT+=spb;}},40);},
 scheduleStep(s,t){if(this.muted)return;const c=this.cfg,bar=(s/16)|0,beat=s%16;
  const root=c.roots[bar% c.roots.length];
  if(beat%2===0){const b=c.bass[(s>>1)%c.bass.length];if(b>=0)this.tone(root*Math.pow(2,b/12)/2,60/c.bpm*.9,c.bassWave||'triangle',.20,null,t);}
  const m=c.melody[s%c.melody.length];
  if(m>=0)this.tone(root*Math.pow(2,m/12),60/c.bpm*.85,c.melWave||'square',.085,null,t);
  if(c.arp&&beat%2===1){const a=c.arp[s%c.arp.length];if(a>=0)this.tone(root*2*Math.pow(2,a/12),.12,'sine',.045,null,t);}
  if(beat%8===0)this.tone(58,.16,'sine',.5,40,t);               /* 킥 */
  if(beat%8===4)this.noise(.09,.16,3000,t);                      /* 스네어 */
  if(beat%2===1)this.noise(.03,.045,8000,t);                     /* 햇 */
  if(c.perc==='shaker'&&beat%2===0)this.noise(.05,.05,6000,t);
  if(c.perc==='taiko'&&beat%16===12)this.tone(75,.3,'sine',.55,45,t);},
 toggleMute(){this.muted=!this.muted;return this.muted;}
};
try{window.GameSFX.__cfg=GAME;}catch(e){}
})();
