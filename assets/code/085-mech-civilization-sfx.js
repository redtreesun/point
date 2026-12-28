/* POINT STUDIO 뮤즈 #085 기계 문명 ULTRA — 공용 에셋 추출본
 * 원본: games/085-mech-civilization-ultra.html (동작·파일명 유지, 원본 무수정)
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

const CFG={"num": "085", "slug": "mech-civilization", "title": "기계 문명 ULTRA", "icon": "🤖", "type": "mech", "style": "neon", "sub": "사이버 트윈스틱 슈터 · 메크 변형 + 과열 관리", "bpm": 135, "genre": "인더스트리얼 테크노", "fun": "과열 직전까지 쏠수록 강해지는 화력, 황금 구간 냉각으로 미사일 세례까지 여는 도박", "how": "이동 WASD/조이스틱 · A 사격(누른 채, 자동 조준) · B 냉각(게이지 황금 구간에서 누르면 PERFECT 냉각+미사일) · C 변형(워커↔호버)<br>열이 높을수록 공격력이 오릅니다. 과열되면 무기가 잠기니 아슬아슬하게 관리하세요.", "btns": ["🔫", "❄️", "🔄"], "btnNames": ["사격", "냉각", "변형"], "chapters": [{"name": "고철 항구 구역", "sky": ["#020d14", "#062a3a", "#0a4d5c", "#00e5ff"], "ground": "#04141c"}, {"name": "회로 시장", "sky": ["#0d0214", "#2a063a", "#4d0a5c", "#e500ff"], "ground": "#14041c"}, {"name": "냉각탑 지구", "sky": ["#02140d", "#063a2a", "#0a5c4d", "#00ff9d"], "ground": "#041c14"}, {"name": "데이터 성당", "sky": ["#140d02", "#3a2a06", "#5c4d0a", "#ffe500"], "ground": "#1c1404"}, {"name": "무기고 코어", "sky": ["#140202", "#3a0606", "#5c0a0a", "#ff3860"], "ground": "#1c0404"}, {"name": "궤도 엘리베이터", "sky": ["#020214", "#06063a", "#0a0a5c", "#4e7aff"], "ground": "#04041c"}, {"name": "기계 문명 심장부", "sky": ["#0d020d", "#2e0630", "#5c0a4d", "#ff00e5"], "ground": "#180418"}], "accent": "#00e5ff", "accent2": "#ffea00", "hero": "#00e5ff", "enemy": "#ff3860", "foes": ["정찰 드론", "돌격 봇", "저격 터렛", "장갑 운반체", "호버 헌터"], "boss": "문명 코어 가디언", "codex": ["플라즈마 캐논", "레일건", "미사일 포드", "실드 코어", "냉각 핀", "부스터 레그", "센서 아이", "아머 플레이트", "테슬라 코일", "나노 수리킷", "EMP 코어", "호버 유닛", "체인건", "레이저 블레이드", "반중력 코어", "AI 칩", "포스 필드", "스텔스 모듈", "오버드라이브", "문명 코어"], "scale": [0, 2, 3, 7, 9, 12, 15], "base": 87.3, "wave": "square"};

/* ===== GameSFX (원본 추출) ===== */
window.GameSFX={ac:null,master:null,muted:!!save.muted,bgmTimer:null,step:0,intensity:0,
 init(){if(this.ac){if(this.ac.state==="suspended")this.ac.resume();return;}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  this.ac=new AC();this.master=this.ac.createGain();this.master.gain.value=.5;
  const comp=this.ac.createDynamicsCompressor();this.master.connect(comp);comp.connect(this.ac.destination);},
 tone(f,dur,type,vol,slide,delay){if(!this.ac||this.muted)return;const t=this.ac.currentTime+(delay||0);
  const o=this.ac.createOscillator(),g=this.ac.createGain();o.type=type||"square";
  o.frequency.setValueAtTime(Math.max(24,f),t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(24,slide),t+dur);
  g.gain.setValueAtTime(vol||.16,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur+.03);},
 noise(dur,vol,fc,type,delay){if(!this.ac||this.muted)return;const t=this.ac.currentTime+(delay||0);
  const len=Math.max(1,(this.ac.sampleRate*dur)|0),buf=this.ac.createBuffer(1,len,this.ac.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
  const src=this.ac.createBufferSource();src.buffer=buf;
  const f=this.ac.createBiquadFilter();f.type=type||"lowpass";f.frequency.value=fc||1200;
  const g=this.ac.createGain();g.gain.value=vol||.22;
  src.connect(f);f.connect(g);g.connect(this.master);src.start(t);},
 kick(){this.tone(130,.16,"sine",.5,38);},snare(){this.noise(.11,.2,2600,"highpass");this.tone(190,.07,"triangle",.14,120);},
 hat(open){this.noise(open?.16:.035,open?.1:.06,8200,"highpass");},
 shoot(){this.tone(rnd(720,940),.08,"square",.07,190);},
 slash(){this.noise(.12,.16,3400,"bandpass");this.tone(rnd(900,1200),.1,"sawtooth",.05,240);},
 hit(){this.noise(.07,.18,2100);this.tone(165,.07,"triangle",.2,72);},
 crit(){this.tone(1560,.16,"square",.14,2400);this.noise(.14,.2,4200,"highpass");},
 boom(){this.noise(.5,.42,460);this.tone(92,.5,"sine",.44,30);},
 hurt(){this.tone(230,.18,"sawtooth",.2,78);this.noise(.12,.14,900);},
 pickup(){this.tone(880,.09,"sine",.15);this.tone(1318,.13,"sine",.15,null,.055);},
 coin(){this.tone(1174,.07,"square",.1);this.tone(1760,.14,"square",.1,null,.06);},
 skill(){this.tone(440,.32,"sawtooth",.15,1320);this.noise(.26,.11,3600,"highpass");},
 perfect(){[784,988,1175,1568].forEach((f,i)=>this.tone(f,.22,"triangle",.2,null,i*.06));this.noise(.3,.14,5200,"highpass");},
 dash(){this.noise(.17,.15,2600,"bandpass");},
 parry(){this.tone(2093,.2,"square",.16,1568);this.noise(.08,.16,6000,"highpass");},
 grapple(){this.tone(320,.2,"square",.13,980);this.noise(.18,.1,3000,"bandpass");},
 vent(){this.noise(.4,.2,5200,"highpass");this.tone(520,.3,"sine",.12,1560);},
 boost(){this.noise(.55,.24,1400,"bandpass");this.tone(220,.55,"sawtooth",.13,880);},
 drift(){this.noise(.2,.09,2400,"bandpass");},
 nearmiss(){this.noise(.22,.2,1800,"bandpass");this.tone(660,.16,"sine",.12,1320);},
 levelup(){[523,659,784,1046,1318].forEach((f,i)=>this.tone(f,.26,"triangle",.19,null,i*.075));},
 ui(){this.tone(660,.07,"sine",.13);},
 clear(){[523,659,784,1046,784,1046].forEach((f,i)=>this.tone(f,.34,"triangle",.21,null,i*.13));},
 over(){[392,330,262,196].forEach((f,i)=>this.tone(f,.4,"triangle",.2,null,i*.2));},
 boss(){this.tone(65,.9,"sawtooth",.3,49);this.tone(98,.9,"square",.16,73,.08);this.noise(.8,.16,500);},
 startBGM(){this.init();if(!this.ac||this.bgmTimer)return;
  const spb=60/CFG.bpm/2,scale=CFG.scale,bassLine=[0,0,7,0,5,5,3,7],chords=[[0,3,7],[5,8,12],[3,7,10],[7,10,14]];
  this.bgmTimer=setInterval(()=>{if(this.muted||document.hidden)return;const s=this.step++,bar=(s>>4)%4,inten=this.intensity;
   if(s%4===0)this.kick(); if(s%8===4)this.snare();
   if(s%2===0)this.hat(s%16===14); else if(inten>0)this.hat(false);
   if(s%4===0)this.tone(CFG.base*Math.pow(2,(bassLine[(s>>2)%8]+(bar===3?2:0))/12),spb*1.9,"triangle",.32);
   if(inten>1&&s%2===1)this.tone(CFG.base*2*Math.pow(2,bassLine[(s>>2)%8]/12),spb*.8,"square",.07);
   const n=scale[(s*3+bar*2+((s>>3)%3))%scale.length];
   if(s%2===0)this.tone(CFG.base*4*Math.pow(2,n/12),spb*1.5,CFG.wave,.062);
   if(inten>0&&s%4===2)this.tone(CFG.base*8*Math.pow(2,scale[(s+bar)%scale.length]/12),spb,.05,"sine");
   if(s%16===0)for(const iv of chords[bar])this.tone(CFG.base*4*Math.pow(2,iv/12),spb*13,"sine",.038);
  },spb*1000);},
 stopBGM(){if(this.bgmTimer){clearInterval(this.bgmTimer);this.bgmTimer=null;}},
 toggleMute(){this.muted=!this.muted;save.muted=this.muted;persist();return this.muted;}};
try{window.GameSFX.__cfg=CFG;}catch(e){}
})();
