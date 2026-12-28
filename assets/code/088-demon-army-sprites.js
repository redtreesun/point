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
 unit(c,type,t,flash,atk){c.save();const bob=Math.abs(Math.sin(t*9))*3;c.translate(0,-bob);
  shadow(c,0,24+bob,type==='ogre'?30:19);
  const lunge=atk>0?Math.sin((0.3-atk)/0.3*Math.PI)*7:0;c.translate(0,-lunge);
  if(type==='imp'){limb(c,-4,8,-8+Math.sin(t*13)*5,22,6,'#8a2a3a');limb(c,4,8,8-Math.sin(t*13)*5,22,6,'#a83a4a');
   ell(c,0,-2,13,15,flash>0?'#fff':'#c23a4a');ell(c,0,3,8,10,'#e88a7a');
   face(c,0,-22,10,'#d95a5a','angry');
   c.fillStyle='#f2e2c4';c.beginPath();c.moveTo(-9,-29);c.lineTo(-15,-42);c.lineTo(-3,-33);c.fill();
   c.beginPath();c.moveTo(9,-29);c.lineTo(15,-42);c.lineTo(3,-33);c.fill();
   limb(c,-11,-8,-20,-18,5.5,'#a83a4a');limb(c,11,-8,20,-18,5.5,'#a83a4a');
   c.strokeStyle='#f2e2c4';c.lineWidth=2.2;
   for(const s of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(s*20,-18);c.lineTo(s*(24+i*2),-25-i*2);c.stroke();}
   c.strokeStyle='#8a2a3a';c.lineWidth=3.4;c.beginPath();c.moveTo(0,12);c.quadraticCurveTo(16,20,13,4);c.stroke();
   c.fillStyle='#8a2a3a';c.beginPath();c.moveTo(13,-3);c.lineTo(19,5);c.lineTo(8,6);c.fill();}
  else if(type==='skeleton'){limb(c,-4,8,-7+Math.sin(t*9)*4,23,6,'#d8d2c2');limb(c,4,8,7-Math.sin(t*9)*4,23,6,'#c9c2ae');
   const ag=c.createLinearGradient(-13,0,13,0);ag.addColorStop(0,'#3a4258');ag.addColorStop(.5,'#6e7a9e');ag.addColorStop(1,'#2c3247');
   c.fillStyle=flash>0?'#fff':ag;c.strokeStyle='rgba(0,0,0,.75)';c.lineWidth=2;
   rr(c,-13,-17,26,27,7);c.fill();c.stroke();
   c.fillStyle='#c0392b';c.beginPath();c.moveTo(-13,-17);c.lineTo(-24,12);c.lineTo(-9,10);c.closePath();c.fill();
   ell(c,0,-4,6,7,'#8a93b8');c.fillStyle='#ff3355';c.font='900 11px sans-serif';c.textAlign='center';c.fillText('☠',0,0);
   ell(c,0,-27,10.5,11.5,flash>0?'#fff':'#efe9d8');c.strokeStyle='rgba(60,55,40,.8)';c.beginPath();c.ellipse(0,-27,10.5,11.5,0,0,TAU);c.stroke();
   ell(c,-4,-28,3,3.8,'#14101e');ell(c,4,-28,3,3.8,'#14101e');
   ell(c,-4,-28,1.3,1.7,'#7fd4ff');ell(c,4,-28,1.3,1.7,'#7fd4ff');
   c.strokeStyle='#8a8272';c.lineWidth=1.6;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*3.4,-20);c.lineTo(i*3.4,-16);c.stroke();}
   limb(c,12,-12,22,-22,6,'#d8d2c2');
   c.strokeStyle='#cfd8dc';c.lineWidth=4;c.beginPath();c.moveTo(22,-22);c.lineTo(34,-42);c.stroke();
   c.strokeStyle='#8a6a2a';c.lineWidth=3;c.beginPath();c.moveTo(17,-27);c.lineTo(27,-18);c.stroke();
   c.fillStyle='#4a546e';c.strokeStyle='rgba(0,0,0,.7)';rr(c,-27,-16,13,24,5);c.fill();c.stroke();
   c.fillStyle='#ff3355';c.fillText('✦',-20,-1);}
  else if(type==='mage'){const robe=c.createLinearGradient(0,-24,0,24);robe.addColorStop(0,'#5a2a8a');robe.addColorStop(1,'#241040');
   c.fillStyle=flash>0?'#fff':robe;c.strokeStyle='rgba(0,0,0,.8)';c.lineWidth=2;
   c.beginPath();c.moveTo(-8,-20);c.quadraticCurveTo(-19,8,-16,24);c.lineTo(16,24);c.quadraticCurveTo(19,8,8,-20);c.closePath();c.fill();c.stroke();
   c.fillStyle='#c9a7ff';c.font='900 12px sans-serif';c.textAlign='center';c.fillText('✦ ☾',0,8);
   face(c,0,-29,10,'#c9a7d8','angry');
   c.fillStyle='#3a1a5e';c.beginPath();c.moveTo(-17,-35);c.quadraticCurveTo(0,-44,17,-35);c.quadraticCurveTo(0,-30,-17,-35);c.fill();
   c.beginPath();c.moveTo(-8,-38);c.quadraticCurveTo(2,-62,14,-58);c.quadraticCurveTo(8,-46,9,-37);c.closePath();c.fill();
   ell(c,14,-58,4,4,'#c9a7ff');
   limb(c,10,-14,21,-24,6,'#4a2272');
   limb(c,21,-24,25,-46,3.6,'#5a3a16');
   ell(c,25,-49,8,8,'rgba(180,120,255,.4)');ell(c,25,-49,4.6,4.6,'#c98aff');ell(c,25,-49,2,2,'#fff');}
  else if(type==='gargoyle'){const flap=Math.sin(t*11)*.6;
   for(const s of[-1,1]){c.save();c.scale(s,1);c.rotate(-flap*.5);
    c.fillStyle=flash>0?'#fff':'#4a4258';c.strokeStyle='rgba(0,0,0,.75)';c.lineWidth=1.8;
    c.beginPath();c.moveTo(7,-12);c.quadraticCurveTo(30,-30,42,-16);c.quadraticCurveTo(32,-9,35,1);
    c.quadraticCurveTo(25,-4,22,6);c.quadraticCurveTo(14,-1,7,3);c.closePath();c.fill();c.stroke();c.restore();}
   ell(c,0,0,13,16,flash>0?'#fff':'#6e6488');ell(c,0,5,8,10,'#9a8fb8');
   face(c,0,-23,10.5,'#8a7fae','angry');
   c.fillStyle='#3a3247';c.beginPath();c.moveTo(-9,-30);c.lineTo(-16,-44);c.lineTo(-2,-34);c.fill();
   c.beginPath();c.moveTo(9,-30);c.lineTo(16,-44);c.lineTo(2,-34);c.fill();
   limb(c,-11,-6,-19,6,6,'#5a5072');limb(c,11,-6,19,6,6,'#5a5072');
   c.strokeStyle='#e8e2d2';c.lineWidth=2.4;
   for(const s of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(s*19,6);c.lineTo(s*(23+i*2),13);c.stroke();}}
  else if(type==='ogre'){c.scale(1.45,1.45);
   limb(c,-7,10,-11+Math.sin(t*6)*4,26,10,'#4a6e3a');limb(c,7,10,11-Math.sin(t*6)*4,26,10,'#5a7e46');
   const bg=c.createRadialGradient(-8,-14,6,0,0,34);bg.addColorStop(0,'#8ab86e');bg.addColorStop(.6,'#5a8a46');bg.addColorStop(1,'#38582a');
   c.fillStyle=flash>0?'#fff':bg;c.strokeStyle='rgba(10,25,5,.85)';c.lineWidth=2.4;
   c.beginPath();c.ellipse(0,-2,21,22,0,0,TAU);c.fill();c.stroke();
   ell(c,0,6,13,13,'#c9d8a8');
   c.fillStyle='#6e4a22';c.fillRect(-19,12,38,8);ell(c,0,16,6,6,'#c9a75a');
   face(c,0,-29,12,'#7aa85e','angry');
   c.fillStyle='#efe9d8';c.beginPath();c.moveTo(-7,-20);c.lineTo(-5,-12);c.lineTo(-2,-20);c.fill();
   c.beginPath();c.moveTo(7,-20);c.lineTo(5,-12);c.lineTo(2,-20);c.fill();
   limb(c,-19,-12,-31,8,11,'#5a8a46');limb(c,19,-12,31,-24,11,'#679a50');
   limb(c,31,-24,38,-44,7,'#6e4a22');ell(c,39,-47,10,13,'#8a5f30');
   c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2;c.beginPath();c.moveTo(33,-56);c.lineTo(45,-38);c.stroke();}
  c.restore();},
 enemy(c,type,t,flash,atk){c.save();const bob=Math.abs(Math.sin(t*9+2))*3;c.translate(0,-bob);
  shadow(c,0,24+bob,type==='king'?34:19);
  const lunge=atk>0?Math.sin((0.3-atk)/0.3*Math.PI)*7:0;c.translate(0,lunge);
  const armor={soldier:'#7a8aa8',archer:'#5a7a46',paladin:'#d8c98a',wizard:'#3a5a9e',king:'#e8d8a0'}[type]||'#888';
  const cloth={soldier:'#3a5a8a',archer:'#7a5a2a',paladin:'#f2ead2',wizard:'#7fd4ff',king:'#c0392b'}[type]||'#555';
  if(type==='king')c.scale(1.5,1.5);
  limb(c,-4,8,-7+Math.sin(t*9)*4,23,7,'#4a4258');limb(c,4,8,7-Math.sin(t*9)*4,23,7,'#5a5268');
  const ag=c.createLinearGradient(-13,0,13,0);ag.addColorStop(0,armor);ag.addColorStop(.5,'#f2f4fa');ag.addColorStop(1,armor);
  c.fillStyle=flash>0?'#fff':ag;c.strokeStyle='rgba(10,14,30,.8)';c.lineWidth=2;
  rr(c,-13,-17,26,27,7);c.fill();c.stroke();
  c.fillStyle=cloth;c.fillRect(-13,-4,26,7);
  c.fillStyle=type==='paladin'||type==='king'?'#c9a227':'#20304a';
  c.font='900 12px sans-serif';c.textAlign='center';c.fillText(type==='paladin'?'✚':type==='king'?'♛':'✦',0,-7);
  face(c,0,-27,10.5,'#f2c49b',flash>0?'hurt':'angry');
  if(type==='soldier'){c.fillStyle='#8a99b8';c.beginPath();c.arc(0,-30,12,Math.PI,TAU);c.fill();c.fillRect(-12,-31,24,4);
   limb(c,12,-11,21,-20,6,armor);c.strokeStyle='#cfd8dc';c.lineWidth=3.6;c.beginPath();c.moveTo(21,-20);c.lineTo(31,-38);c.stroke();
   c.fillStyle='#5a6e94';rr(c,-26,-15,12,22,5);c.fill();c.strokeStyle='rgba(0,0,0,.6)';c.strokeRect(-26,-15,12,22);}
  else if(type==='archer'){c.fillStyle='#4a6e34';c.beginPath();c.arc(0,-29,12,Math.PI*.95,Math.PI*2.05);c.fill();
   c.beginPath();c.moveTo(-12,-29);c.lineTo(-16,-8);c.lineTo(-6,-16);c.closePath();c.fill();
   c.strokeStyle='#6e4a22';c.lineWidth=3.4;c.beginPath();c.arc(19,-16,17,-1.15,1.15);c.stroke();
   c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.4;c.beginPath();
   c.moveTo(19+Math.cos(-1.15)*17,-16+Math.sin(-1.15)*17);c.lineTo(19+Math.cos(1.15)*17,-16+Math.sin(1.15)*17);c.stroke();}
  else if(type==='paladin'){c.fillStyle='#e8d8a0';c.beginPath();c.arc(0,-30,12.5,Math.PI,TAU);c.fill();
   c.fillRect(-2.4,-48,4.8,13);ell(c,0,-49,4.4,4.4,'#fff2b8');
   limb(c,12,-11,22,-22,6.5,armor);
   c.strokeStyle='#ffe27a';c.lineWidth=5;c.beginPath();c.moveTo(22,-22);c.lineTo(34,-44);c.stroke();
   c.strokeStyle='rgba(255,240,170,.55)';c.lineWidth=10;c.beginPath();c.moveTo(26,-30);c.lineTo(34,-44);c.stroke();}
  else if(type==='wizard'){c.fillStyle='#2c4a8a';c.beginPath();c.moveTo(-16,-33);c.quadraticCurveTo(0,-42,16,-33);c.quadraticCurveTo(0,-28,-16,-33);c.fill();
   c.beginPath();c.moveTo(-7,-36);c.quadraticCurveTo(0,-60,13,-56);c.quadraticCurveTo(7,-44,8,-35);c.closePath();c.fill();
   c.fillStyle='#ffd75a';c.font='900 11px sans-serif';c.fillText('★',1,-44);
   limb(c,11,-13,20,-23,6,armor);limb(c,20,-23,24,-45,3.4,'#5a3a16');
   ell(c,24,-48,7.5,7.5,'rgba(127,212,255,.45)');ell(c,24,-48,4.2,4.2,'#aee9ff');}
  else if(type==='king'){c.fillStyle='#c0392b';c.beginPath();c.moveTo(-14,-17);c.lineTo(-27,16);c.lineTo(-10,12);c.closePath();c.fill();
   c.fillStyle='#ffd23f';c.strokeStyle='rgba(90,60,0,.8)';c.lineWidth=1.8;
   c.beginPath();c.moveTo(-12,-36);c.lineTo(-12,-49);c.lineTo(-5,-41);c.lineTo(0,-52);c.lineTo(5,-41);c.lineTo(12,-49);c.lineTo(12,-36);c.closePath();c.fill();c.stroke();
   ell(c,0,-41,3.4,3.4,'#ff3355');
   limb(c,13,-11,24,-23,7,armor);
   c.strokeStyle='#ffe27a';c.lineWidth=5.4;c.beginPath();c.moveTo(24,-23);c.lineTo(38,-48);c.stroke();
   ell(c,38,-50,5,5,'#fff2b8');}
  c.restore();},
 demonLord(c,t,flash,slam){c.save();const bob=Math.sin(t*2.4)*2.4;c.translate(0,bob);
  shadow(c,0,52,52);
  /* 망토 */
  c.fillStyle='#3a0d1e';c.beginPath();c.moveTo(-30,-34);c.quadraticCurveTo(-52,18,-40,52);
  c.quadraticCurveTo(0,40,40,52);c.quadraticCurveTo(52,18,30,-34);c.closePath();c.fill();
  c.fillStyle='rgba(255,51,85,.35)';c.beginPath();c.moveTo(-30,-34);c.quadraticCurveTo(-44,16,-34,48);
  c.quadraticCurveTo(-20,38,-16,-28);c.closePath();c.fill();
  limb(c,-13,22,-19,50,13,'#2c1420');limb(c,13,22,19,50,13,'#381a28');
  const ag=c.createLinearGradient(-30,0,30,0);ag.addColorStop(0,'#2c1420');ag.addColorStop(.5,'#5e2438');ag.addColorStop(1,'#200e18');
  c.fillStyle=flash>0?'#fff':ag;c.strokeStyle='rgba(0,0,0,.9)';c.lineWidth=2.8;
  rr(c,-30,-38,60,64,16);c.fill();c.stroke();
  c.strokeStyle='rgba(255,90,110,.65)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-30,-14);c.lineTo(30,-14);c.moveTo(-30,4);c.lineTo(30,4);c.stroke();
  ell(c,0,-5,11,13,'#1a0810');ell(c,0,-5,7+Math.sin(t*5)*1.4,8.5,'#ff3355');ell(c,0,-5,3,4,'#ffd9de');
  /* 어깨 갑옷 + 팔 (슬램 시 들어올림) */
  const raise=slam>0?Math.sin(slam*Math.PI)*44:Math.sin(t*2.4)*4;
  ell(c,-33,-34,15,13,'#451c2c');ell(c,33,-34,15,13,'#552438');
  c.fillStyle='#e8dcc8';
  for(const s of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(s*(26+i*8),-44);c.lineTo(s*(30+i*8),-58);c.lineTo(s*(34+i*8),-43);c.fill();}
  limb(c,-34,-28,-52,-2-raise,14,'#451c2c');limb(c,34,-28,52,-2-raise,14,'#552438');
  ell(c,-54,2-raise,11,10,'#8a3a4a');ell(c,54,2-raise,11,10,'#a8485a');
  c.strokeStyle='#f2e2c4';c.lineWidth=2.8;
  for(const s of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(s*54+(i-1)*6,8-raise);c.lineTo(s*54+(i-1)*8,17-raise);c.stroke();}
  /* 얼굴 + 뿔 + 왕관 */
  face(c,0,-58,17,'#c96a72','angry');
  c.fillStyle='#f2e2c4';
  c.beginPath();c.moveTo(-14,-70);c.quadraticCurveTo(-30,-88,-26,-104);c.quadraticCurveTo(-14,-90,-6,-76);c.closePath();c.fill();
  c.beginPath();c.moveTo(14,-70);c.quadraticCurveTo(30,-88,26,-104);c.quadraticCurveTo(14,-90,6,-76);c.closePath();c.fill();
  c.fillStyle='#1a0d16';c.beginPath();c.arc(0,-66,18,Math.PI*1.02,Math.PI*1.98);c.fill();
  ell(c,0,-84,5,5,'#ff3355');
  c.fillStyle='#fff';c.beginPath();c.moveTo(-8,-46);c.lineTo(-5,-38);c.lineTo(-2,-46);c.fill();
  c.beginPath();c.moveTo(8,-46);c.lineTo(5,-38);c.lineTo(2,-46);c.fill();
  c.restore();}
};
try{window.GameSprites.__cfg=GAME;}catch(e){}
})();
