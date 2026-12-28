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

/* ===== GameSFX (원본 추출) ===== */
window.GameSFX={
 ctx:null,master:null,muted:!!save.muted,step:0,nextT:0,timer:null,playing:false,
 layers:{drums:1,bass:1,chords:.8,lead:.9},intensity:1,
 unlock(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return;}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  this.ctx=new AC();this.master=this.ctx.createGain();
  this.master.gain.value=this.muted?0:.9;this.master.connect(this.ctx.destination);
  const len=this.ctx.sampleRate*.5,buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate),
  d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;this.noiseBuf=buf;},
 setMuted(m){this.muted=m;save.muted=m;persist();
  if(this.master)this.master.gain.value=m?0:.9;$('muteBtn').textContent=m?'🔇':'🔊';},
 tone(f,dur,type,vol,slide,when,dest){if(!this.ctx||this.muted)return;const t=when||this.ctx.currentTime;
  const o=this.ctx.createOscillator(),g=this.ctx.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+dur);
  g.gain.setValueAtTime(vol||.18,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  o.connect(g);g.connect(dest||this.master);o.start(t);o.stop(t+dur+.02);},
 noise(dur,vol,freq,type,when){if(!this.ctx||this.muted)return;const t=when||this.ctx.currentTime;
  const s=this.ctx.createBufferSource();s.buffer=this.noiseBuf;s.loop=true;
  const f=this.ctx.createBiquadFilter();f.type=type||'lowpass';f.frequency.value=freq||1200;
  const g=this.ctx.createGain();g.gain.setValueAtTime(vol||.2,t);
  g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  s.connect(f);f.connect(g);g.connect(this.master);s.start(t);s.stop(t+dur+.02);},
 mf(m){return 440*Math.pow(2,(m-69)/12);},
 play(name,opt){if(!this.ctx)return;opt=opt||{};const R=CFG.root;
  switch(name){
   case 'ui':this.tone(660,.07,'triangle',.12,880);break;
   case 'hit':this.noise(.08,.16,2600,'bandpass');this.tone(rand(180,240),.08,'square',.1,90);break;
   case 'kill':this.tone(rand(500,700),.16,'triangle',.16,120);this.noise(.14,.12,900);break;
   case 'hurt':this.tone(160,.22,'sawtooth',.2,70);this.noise(.15,.14,600);break;
   case 'dash':this.noise(.18,.12,1800,'bandpass');break;
   case 'pickup':{const n=opt.n||0;this.tone(this.mf(R+24+CFG.scale[n%CFG.scale.length]),.12,'sine',.16);break;}
   case 'summon':[0,4,7,12].forEach((s,i)=>setTimeout(()=>this.tone(this.mf(R+12+s),.22,'triangle',.15),i*55));break;
   case 'parry':this.tone(1560,.28,'square',.1,2200);this.noise(.1,.1,5000,'highpass');
    this.tone(this.mf(R+24),.4,'sine',.18);break;
   case 'shoot':this.tone(rand(700,900),.09,'square',.08,240);break;
   case 'boom':this.noise(.45,.32,420);this.tone(90,.4,'sine',.3,38);break;
   case 'flash':this.noise(.25,.2,6000,'highpass');this.tone(1200,.2,'sine',.1,2400);break;
   case 'perfect':this.tone(this.mf(R+24+(opt.n||0)),.18,'triangle',.18);this.noise(.05,.05,7000,'highpass');break;
   case 'good':this.tone(this.mf(R+19),.12,'triangle',.12);break;
   case 'miss':this.tone(140,.18,'sawtooth',.1,90);break;
   case 'unlock':[0,4,7,12,16].forEach((s,i)=>setTimeout(()=>this.tone(this.mf(R+12+s),.25,'sine',.15),i*70));break;
   case 'levelup':[0,4,7,12].forEach((s,i)=>setTimeout(()=>this.tone(this.mf(R+19+s),.3,'triangle',.16),i*80));break;
   case 'boss':this.tone(65,.9,'sawtooth',.26,49);this.tone(98,.9,'square',.14,73);this.noise(.7,.1,300);break;
   case 'coin':this.tone(1320,.08,'square',.09);setTimeout(()=>this.tone(1760,.14,'square',.09),55);break;
   case 'launch':this.noise(.2,.14,900,'bandpass');this.tone(300,.2,'sine',.12,700);break;
   case 'bounce':this.tone(rand(280,380),.07,'sine',.1,180);break;
   case 'ghost':this.tone(rand(600,900),.5,'sine',.07,rand(300,450));break;
   case 'era':this.noise(.3,.16,2400,'bandpass');this.tone(this.mf(R+12),.3,'triangle',.14,this.mf(R+24));break;
   case 'win':[0,4,7,12,16,19,24].forEach((s,i)=>setTimeout(()=>this.tone(this.mf(R+12+s),.4,'triangle',.17),i*110));break;
   case 'lose':[12,7,4,0].forEach((s,i)=>setTimeout(()=>this.tone(this.mf(R+s),.45,'triangle',.16),i*180));break;
  }},
 /* BGM: 16스텝 시퀀서, 드럼/베이스/코드/리드 레이어 (intensity·layers로 실시간 조절) */
 startBGM(){this.unlock();if(!this.ctx||this.playing)return;this.playing=true;
  this.step=0;this.nextT=this.ctx.currentTime+.06;
  this.timer=setInterval(()=>this._sched(),27);},
 stopBGM(){this.playing=false;if(this.timer)clearInterval(this.timer);this.timer=null;},
 _sched(){if(!this.ctx)return;const spb=60/CFG.bpm/4;
  while(this.nextT<this.ctx.currentTime+.14){this._step(this.step,this.nextT);
   this.nextT+=spb;this.step=(this.step+1)%64;}},
 _step(s,t){if(this.muted)return;const bar=(s/16)|0,st=s%16;
  const chord=CFG.prog[bar%CFG.prog.length]; // [rootSemi, [chordSemis]]
  const root=CFG.root+chord[0],L=this.layers,I=this.intensity;
  const style=CFG.drum; // 'marimba'|'jazz'|'dark'|'rock'|'bossa'
  if(L.drums>0){const v=L.drums*I;
   if(style==='jazz'){if(st%4===0)this.noise(.05,.05*v,6000,'highpass',t);
    if(st===4||st===12)this.noise(.09,.09*v,2200,'bandpass',t);
    if(st===0||st===7||st===10)this.tone(120,.12,'sine',.16*v,50,t);}
   else if(style==='dark'){if(st===0)this.tone(58,.5,'sine',.22*v,40,t);
    if(st===14)this.noise(.2,.05*v,900,'bandpass',t);}
   else if(style==='rock'){if(st%2===0)this.noise(.03,.045*v,8000,'highpass',t);
    if(st===4||st===12)this.noise(.1,.13*v,2000,'bandpass',t);
    if(st===0||st===8||st===10)this.tone(130,.13,'sine',.2*v,48,t);}
   else if(style==='bossa'){if([0,3,6,10,12].includes(st))this.noise(.04,.07*v,3500,'bandpass',t);
    if(st===0||st===8)this.tone(110,.16,'sine',.15*v,55,t);}
   else{if(st%4===2)this.noise(.04,.06*v,5000,'highpass',t);
    if(st===0||st===8)this.tone(140,.14,'sine',.15*v,60,t);
    if(st===12)this.noise(.07,.08*v,2400,'bandpass',t);}}
  if(L.bass>0){const pat=CFG.bassPat;const n=pat[st];
   if(n!==null&&n!==undefined)this.tone(this.mf(root-12+n),spbDur(CFG.bpm)*1.8,
    style==='dark'?'sine':'triangle',.2*L.bass*I,null,t);}
  if(L.chords>0&&(st===0||st===8||(style==='jazz'&&(st===6||st===14)))){
   chord[1].forEach(n=>this.tone(this.mf(root+n),spbDur(CFG.bpm)*7,CFG.wave,.045*L.chords*I,null,t));}
  if(L.lead>0){const pat=CFG.leadPat[(bar+ (G.chapter||0))%CFG.leadPat.length];
   const n=pat[st];if(n!==null&&n!==undefined)
    this.tone(this.mf(root+12+n),spbDur(CFG.bpm)*2.2,CFG.wave,.11*L.lead*I,null,t);}
 }
};
try{window.GameSFX.__cfg=CFG;}catch(e){}
})();
