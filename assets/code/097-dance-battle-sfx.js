/* POINT STUDIO 뮤즈 #097 댄스 배틀 ULTRA — 공용 에셋 추출본
 * 원본: games/097-dance-battle-ultra.html (동작·파일명 유지, 원본 무수정)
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

const DATA={"num": "097", "slug": "dance-battle", "theme": "club", "bpm": 126, "root": 196, "wave": "sawtooth", "perc": false, "time": 85, "palette": {"a": "#ff4dcc", "b": "#7b2ff7", "c": "#ffd23f", "deep": "#24163f", "sky": "#2b1055", "mid": "#5b2ee5", "ground": "#170b33"}, "scale": [392, 0, 440, 494, 587, 0, 494, 440, 392, 0, 330, 392, 440, 0, 494, 587], "bass": [98, 98, 98, 98, 87, 87, 87, 87, 110, 110, 110, 110, 98, 98, 131, 98], "title": "댄스 배틀", "sub": "리듬 격투 · 방향 입력 댄스 공격 + 피니시 포즈", "fun": "비트에 정확히 맞춰 방향을 눌러 라이벌을 춤으로 때리는 쾌감 — PERFECT가 쌓이면 피니시 포즈 한 방!", "howto": "노트가 링에 닿을 때 같은 방향(◀▼▲▶/레인 탭)을 누르세요. PERFECT일수록 큰 데미지. 교체로 파워/스피드 스타일 전환, 게이지가 차면 액션으로 피니시 포즈! 회색 가짜 노트는 누르지 마세요.", "tip": "노트가 링에 닿는 순간 방향 입력!", "actionLabel": "피니시", "switchLabel": "스타일", "choiceEvery": 900, "bgProps": ["speaker", "note", "star", "mic"], "loseText": "비트에 밀렸어요. PERFECT 판정으로 피니시 게이지를 채워보세요!", "upgrades": [{"icon": "💥", "name": "댄스 파워", "desc": "노트 데미지 +9%/레벨", "cost": 90, "max": 5}, {"icon": "❤️", "name": "무대 체력", "desc": "최대 체력 +14/레벨", "cost": 80, "max": 5}, {"icon": "⭐", "name": "팬덤", "desc": "점수·코인 +10%/레벨", "cost": 100, "max": 5}], "zones": [{"sky": "#2b1055", "mid": "#5b2ee5", "ground": "#170b33", "accent": "#ff4dcc"}, {"sky": "#1a2a6c", "mid": "#b21f66", "ground": "#24163f", "accent": "#ffd23f"}, {"sky": "#3a1c71", "mid": "#d76d77", "ground": "#2b1055", "accent": "#7fe7ff"}, {"sky": "#12002f", "mid": "#7b2ff7", "ground": "#1c0b3d", "accent": "#ff8fab"}, {"sky": "#0f2027", "mid": "#2c5364", "ground": "#12233a", "accent": "#37e08b"}, {"sky": "#1a0533", "mid": "#8e2de2", "ground": "#0d0221", "accent": "#ffd700"}], "chapters": [{"name": "네온 지하 클럽", "desc": "첫 배틀, 비트에 몸을 맡겨라"}, {"name": "루프탑 파티", "desc": "도시 야경 아래 댄스 대결"}, {"name": "레트로 디스코홀", "desc": "미러볼 아래 클래식 무브"}, {"name": "K-POP 쇼케이스", "desc": "칼군무의 압박"}, {"name": "힙합 배틀 아레나", "desc": "프리스타일 대결"}, {"name": "월드 댄스 파이널", "desc": "전설의 댄서와 최종전"}], "collection": [["윈드밀", "윈드밀 — 배틀에서 빛난 무브"], ["헤드스핀", "헤드스핀 — 배틀에서 빛난 무브"], ["웨이브", "웨이브 — 배틀에서 빛난 무브"], ["팝핀 락", "팝핀 락 — 배틀에서 빛난 무브"], ["브레이크 프리즈", "브레이크 프리즈 — 배틀에서 빛난 무브"], ["셔플 스텝", "셔플 스텝 — 배틀에서 빛난 무브"], ["보깅 포즈", "보깅 포즈 — 배틀에서 빛난 무브"], ["크럼프 스톰프", "크럼프 스톰프 — 배틀에서 빛난 무브"], ["재즈 턴", "재즈 턴 — 배틀에서 빛난 무브"], ["힙합 바운스", "힙합 바운스 — 배틀에서 빛난 무브"], ["로봇 댄스", "로봇 댄스 — 배틀에서 빛난 무브"], ["문워크", "문워크 — 배틀에서 빛난 무브"], ["스핀 킥", "스핀 킥 — 배틀에서 빛난 무브"], ["플로어 워크", "플로어 워크 — 배틀에서 빛난 무브"], ["에어 체어", "에어 체어 — 배틀에서 빛난 무브"], ["토프로크", "토프로크 — 배틀에서 빛난 무브"], ["업록", "업록 — 배틀에서 빛난 무브"], ["파워 무브", "파워 무브 — 배틀에서 빛난 무브"], ["피니시 포즈", "피니시 포즈 — 배틀에서 빛난 무브"], ["전설의 그루브", "전설의 그루브 — 배틀에서 빛난 무브"]], "collectionName": "댄서·무브 도감"};
const CFG=DATA;

/* ===== GameSFX (원본 추출) ===== */
window.GameSFX={
 ctx:null,master:null,muted:!!save.muted,step:0,nextT:0,timer:null,playing:false,intensity:0,
 ensure:function(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return true;}
  try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;this.ctx=new AC();
   this.master=this.ctx.createGain();this.master.gain.value=this.muted?0:.9;
   const comp=this.ctx.createDynamicsCompressor();this.master.connect(comp);comp.connect(this.ctx.destination);return true;}catch(e){return false;}},
 setMuted:function(m){this.muted=m;save.muted=m;persist();if(this.master)this.master.gain.value=m?0:.9;},
 tone:function(freq,dur,type,vol,when,slide){if(!this.ensure())return;const t=when||this.ctx.currentTime;const o=this.ctx.createOscillator(),g=this.ctx.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(freq,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.16,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  o.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur+.03);},
 noise:function(dur,vol,fc,when,type){if(!this.ensure())return;const t=when||this.ctx.currentTime;const len=Math.max(1,(this.ctx.sampleRate*dur)|0);
  const buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
  const src=this.ctx.createBufferSource();src.buffer=buf;const f=this.ctx.createBiquadFilter();f.type=type||'lowpass';f.frequency.value=fc||900;
  const g=this.ctx.createGain();g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  src.connect(f);f.connect(g);g.connect(this.master);src.start(t);},
 play:function(name){if(this.muted)return;if(!this.ensure())return;const t=this.ctx.currentTime,R=DATA.root||220;
  const seq=function(notes,step,type,vol){notes.forEach(function(f,i){if(f)GameSFX.tone(f,step*1.7,type,vol,t+i*step);});};
  switch(name){
   case 'select':this.tone(660,.09,'triangle',.14);this.tone(880,.12,'triangle',.12,t+.06);break;
   case 'hit':this.tone(210,.1,'square',.13,t,90);this.noise(.07,.1,1800,t,'highpass');break;
   case 'perfect':seq([880,1174,1568],.055,'triangle',.16);break;
   case 'great':seq([740,988],.06,'triangle',.14);break;
   case 'coin':this.tone(988,.08,'square',.1);this.tone(1318,.16,'square',.1,t+.07);break;
   case 'hurt':this.tone(180,.22,'sawtooth',.16,t,70);this.noise(.16,.14,700);break;
   case 'boom':this.noise(.42,.34,420);this.tone(72,.4,'sine',.3,t,34);break;
   case 'jump':this.tone(330,.16,'triangle',.13,t,660);break;
   case 'dash':this.noise(.18,.12,2400,t,'bandpass');break;
   case 'shoot':this.tone(920,.09,'square',.08,t,320);break;
   case 'place':this.tone(180,.1,'triangle',.18,t,120);this.noise(.06,.08,900);break;
   case 'good':seq([523,659,784,1046],.09,'triangle',.15);break;
   case 'bad':seq([330,262,196],.13,'sawtooth',.11);break;
   case 'win':seq([523,659,784,1046,784,1046,1318],.12,'triangle',.17);break;
   case 'lose':seq([392,330,262,196],.18,'triangle',.15);break;
   case 'power':seq([440,554,659,880,1108],.06,'square',.09);break;
   case 'alarm':this.tone(1046,.14,'square',.1);this.tone(1046,.14,'square',.1,t+.18);break;
   case 'switch':this.tone(520,.08,'sine',.13,t,780);break;
   case 'key':seq([1046,1318,1568],.07,'sine',.14);break;
   case 'freeze':this.tone(1568,.3,'sine',.1,t,784);break;
   default:this.tone(R,.12,'triangle',.12);
  }},
 startBGM:function(){if(!this.ensure()||this.playing)return;this.playing=true;this.step=0;this.nextT=this.ctx.currentTime+.06;
  const self=this;this.timer=setInterval(function(){self.schedule();},27);},
 stopBGM:function(){this.playing=false;if(this.timer)clearInterval(this.timer);this.timer=null;},
 schedule:function(){if(!this.playing||!this.ctx)return;const spb=60/(DATA.bpm||120)/2;
  while(this.nextT<this.ctx.currentTime+.14){this.playStep(this.step,this.nextT,spb);this.step=(this.step+1)%64;this.nextT+=spb;}},
 playStep:function(s,t,spb){if(this.muted)return;const bar=(s/16)|0,i=s%16,inten=this.intensity;
  const mel=DATA.scale[i%DATA.scale.length],bas=DATA.bass[i%DATA.bass.length];
  const lift=bar===3?1.122:1;
  if(bas)this.tone(bas*lift,spb*1.8,'triangle',.20,t);
  if(mel)this.tone(mel*lift,spb*1.55,DATA.wave||'triangle',.105,t);
  if(inten>0&&mel&&i%2===0)this.tone(mel*2*lift,spb*.9,'sine',.045,t+spb*.5);
  if(i===0){const R=DATA.root||220;[1,1.25,1.5].forEach(function(m){GameSFX.tone(R*m*lift,spb*14,'sine',.028,t);});}
  if(DATA.perc||inten>0){
   if(i%8===0)this.tone(120,spb*1.1,'sine',.30,t,42);
   if(i===4||i===12)this.noise(spb*.9,.13,1900,t,'bandpass');
   if(i%2===1)this.noise(spb*.45,inten>1?.075:.045,7200,t,'highpass');
   if(inten>1&&i%4===2)this.tone(98,spb,'sine',.2,t,50);
  } else if(i%4===2){this.noise(spb*.4,.035,6500,t,'highpass');}
 }
};
try{window.GameSFX.__cfg=DATA;}catch(e){}
})();
