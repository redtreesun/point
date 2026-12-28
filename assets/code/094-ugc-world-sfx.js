/* POINT STUDIO 뮤즈 #094 UGC 게임 월드 ULTRA — 공용 에셋 추출본
 * 원본: games/094-ugc-world-ultra.html (동작·파일명 유지, 원본 무수정)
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

const CFG={"num": "094", "slug": "ugc-world", "title": "UGC 게임 월드 ULTRA", "genre": "빌드 앤 배틀 / 함정·터렛 배치 후 직접 전투", "fun": "내가 설계한 함정방에 적을 몰아넣고 구경하는 맛!", "story": "부품을 모아 나만의 월드를 짓고, 몰려오는 버그 군단을 설계의 힘으로 막아내세요.", "howto": "Q/🔧 버튼으로 구조물 선택 · 특수=배치 · 터렛·가시·폭발통·토템·자석·벽 조합이 핵심", "ending": "전설의 월드 크리에이터! 당신의 맵이 명예의 전당에 올랐습니다. 🛠️🏆", "mechanic": "ugc", "weapon": "wrench", "specialName": "배치하기", "specialIcon": "🔧", "specCd": 0.35, "heroDmg": 15, "bpm": 121, "root": 56, "minor": false, "prog": [0, 7, 9, 5], "leadWave": "square", "bassWave": "triangle", "padWave": "sine", "perc": "brush", "melody": [12, 16, null, 19, 16, null, 12, null, 14, 17, null, 21, 17, null, 14, null, 12, 16, null, 19, 24, null, 19, 16, 17, null, 14, null, 12, null, null, null], "bassline": [0, null, 12, null, 7, null, 12, null], "pal": {"accent": "#35a7ff", "accent2": "#ff5964", "bg1": "#a8dadc", "bg2": "#f1fa8c", "ink": "#1d3557", "paper": "#f4fbff"}, "hero": {"shirt": "#35a7ff", "pants": "#1d3557", "hair": "#33241a", "skin": "#f2c79b", "hat": "cap", "acc": "glasses", "weapon": "wrench"}, "bossLook": {"shirt": "#e63946", "pants": "#641220", "hair": "#ffd23f", "skin": "#f2c79b", "hat": "horns", "acc": "antenna", "weapon": "hammer", "cape": "#641220"}, "enemies": {"chaser": {"shirt": "#6bf178", "pants": "#14532d", "hair": "#052e16", "skin": "#f2c79b", "acc": "antenna", "weapon": "bat"}, "dasher": {"shirt": "#ff9f1c", "pants": "#7c2d12", "hair": "#431407", "skin": "#f2c79b", "hat": "mohawk", "weapon": "sword"}, "shooter": {"shirt": "#c77dff", "pants": "#3c096c", "hair": "#10002b", "skin": "#f2c79b", "acc": "antenna", "weapon": "wand"}, "tank": {"shirt": "#8d99ae", "pants": "#2b2d42", "hair": "#14151f", "skin": "#f2c79b", "hat": "horns", "weapon": "hammer"}, "splitter": {"shirt": "#ff8fab", "pants": "#590d22", "hair": "#2b0a14", "skin": "#f2c79b", "hat": "bun", "weapon": "fan"}, "mini": {"shirt": "#ffe74c", "pants": "#713f12", "hair": "#422006", "skin": "#f2c79b", "acc": "antenna"}}, "zones": [{"name": "튜토리얼 월드", "desc": "터렛부터 깔아보자", "sky": ["#8ecae6", "#e0fbfc"], "floor": "#a7c957", "accent": "#35a7ff", "prop": "block", "sil": "trees", "floorPat": "grid", "goal": 8, "boss": "버그 대장 글리치", "bossTitle": "월드 오염자", "mix": ["chaser", "chaser", "dasher"], "night": false, "halftone": false}, {"name": "사막 샌드박스", "desc": "함정 콤보 실험실", "sky": ["#ffb703", "#ffe5b4"], "floor": "#e9c46a", "accent": "#e76f51", "prop": "block", "sil": "mountain", "floorPat": "grid", "goal": 11, "boss": "모래 골렘 샌드킹", "bossTitle": "샌드박스 점령자", "mix": ["chaser", "splitter", "dasher"], "night": false, "halftone": false}, {"name": "네온 시티 맵", "desc": "자석장으로 끌어모아라", "sky": ["#0f0f2e", "#4361ee"], "floor": "#2b2d5c", "accent": "#4cc9f0", "prop": "block", "sil": "town", "floorPat": "grid", "goal": 14, "boss": "해커 퀸 바이러스", "bossTitle": "시스템 침입자", "mix": ["shooter", "dasher", "splitter"], "night": true, "halftone": false}, {"name": "용암 공장", "desc": "폭발통 연쇄 반응", "sky": ["#370617", "#dc2f02"], "floor": "#6a040f", "accent": "#ffba08", "prop": "block", "sil": "mountain", "floorPat": "tiles", "goal": 17, "boss": "용암 로봇 마그마", "bossTitle": "공장 폭주 코어", "mix": ["tank", "chaser", "shooter"], "night": false, "halftone": false}, {"name": "명예의 전당", "desc": "최고의 맵을 지켜라", "sky": ["#c77dff", "#ffe5ec"], "floor": "#e0aaff", "accent": "#5a189a", "prop": "banner", "sil": "town", "floorPat": "grid", "goal": 20, "boss": "삭제자 디리터", "bossTitle": "월드를 지우는 자", "mix": ["tank", "dasher", "shooter", "splitter"], "night": false, "halftone": false}], "items": ["나무 블록", "터렛 코어", "가시 부품", "폭발통", "치유 토템", "자석 코일", "벽돌 세트", "버그 리포트", "맵 설계도", "크리에이터 배지", "네온 간판", "용암 코어", "연쇄 반응기", "명예 트로피", "월드 열쇠", "무한 부품", "전설의 맵", "삭제 방지 실드"], "codexName": "창작 부품"};

/* ===== GameSFX (원본 추출) ===== */
window.GameSFX=(()=>{
  let ac=null,master=null,musicGain=null,sfxGain=null,muted=!!save.muted;
  let step=0,nextT=0,timer=null,intensity=0; // 0 menu 1 play 2 fever/boss
  const spb=60/CFG.bpm/2; // 8th notes
  function ensure(){
    if(ac){if(ac.state==='suspended')ac.resume();return true;}
    try{
      ac=new (window.AudioContext||window.webkitAudioContext)();
      master=ac.createGain();master.gain.value=muted?0:0.9;master.connect(ac.destination);
      musicGain=ac.createGain();musicGain.gain.value=0.34;musicGain.connect(master);
      sfxGain=ac.createGain();sfxGain.gain.value=0.9;sfxGain.connect(master);
      nextT=ac.currentTime+0.06;timer=setInterval(schedule,40);
      return true;
    }catch(e){return false;}
  }
  const mf=m=>440*Math.pow(2,(m-69)/12);
  function tone(freq,t,dur,type,vol,dest,slideTo){
    if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();
    o.type=type;o.frequency.setValueAtTime(freq,t);
    if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(dest||sfxGain);o.start(t);o.stop(t+dur+0.05);
  }
  function noise(t,dur,vol,freq,dest){
    if(!ac)return;const n=Math.max(1,(dur*ac.sampleRate)|0);
    const buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
    const src=ac.createBufferSource();src.buffer=buf;
    const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=0.8;
    const g=ac.createGain();g.gain.value=vol;
    src.connect(f);f.connect(g);g.connect(dest||sfxGain);src.start(t);
  }
  // chord progression (semitone offsets from root), 4 bars
  const PROG=CFG.prog, MEL=CFG.melody, BASS=CFG.bassline;
  function schedule(){
    if(!ac)return;
    while(nextT<ac.currentTime+0.14){
      const s=step%32, bar=(step/8|0)%4, chord=PROG[bar];
      const root=CFG.root+chord;
      // percussion
      if(intensity>0){
        if(s%4===0)tone(120,nextT,0.14,'sine',0.55,musicGain,42);            // kick
        if(s%8===4)noise(nextT,0.09,0.20,1900,musicGain);                     // snare/clap
        if(s%2===0||intensity>1)noise(nextT,0.03,s%2?0.05:0.09,7200,musicGain); // hats
        if(CFG.perc==='janggu'&&s%8===6)tone(210,nextT,0.1,'triangle',0.25,musicGain,150);
        if(CFG.perc==='brush'&&s%4===2)noise(nextT,0.12,0.07,4200,musicGain);
      }
      // bass
      const b=BASS[s%BASS.length];
      if(b!==null&&b!==undefined&&intensity>0)tone(mf(root-12+b),nextT,spb*0.92,CFG.bassWave,0.30,musicGain);
      // chord stabs / pads
      if(s%8===0){[0,CFG.minor?3:4,7].forEach(iv=>tone(mf(root+12+iv),nextT,spb*3.4,CFG.padWave,0.055,musicGain));}
      if(intensity>1&&s%4===2){[0,7].forEach(iv=>tone(mf(root+12+iv),nextT,spb*0.8,'square',0.045,musicGain));}
      // melody
      const m=MEL[step%MEL.length];
      if(m!==null&&m!==undefined&&(intensity>0||s%4===0))
        tone(mf(root+24+m),nextT,spb*1.7,CFG.leadWave,intensity>1?0.16:0.12,musicGain);
      nextT+=spb;step++;
    }
  }
  function sfx(name){
    if(!ensure())return;const t=ac.currentTime;
    switch(name){
      case 'shoot':tone(rnd(720,860),t,0.09,'square',0.10,sfxGain,320);break;
      case 'swing':noise(t,0.09,0.14,2600);break;
      case 'hit':noise(t,0.07,0.22,900);tone(180,t,0.07,'triangle',0.18,sfxGain,90);break;
      case 'crit':tone(1180,t,0.16,'square',0.16,sfxGain,1900);noise(t,0.1,0.2,3200);break;
      case 'kill':tone(520,t,0.14,'triangle',0.2,sfxGain,140);noise(t,0.16,0.2,700);break;
      case 'hurt':tone(220,t,0.18,'sawtooth',0.2,sfxGain,110);break;
      case 'dash':noise(t,0.16,0.16,1400);break;
      case 'pickup':tone(880,t,0.09,'sine',0.18);tone(1320,t+0.07,0.12,'sine',0.18);break;
      case 'coin':tone(1560,t,0.07,'square',0.10);tone(2090,t+0.06,0.14,'square',0.10);break;
      case 'explode':noise(t,0.45,0.5,220);tone(90,t,0.45,'sine',0.5,sfxGain,34);break;
      case 'ui':tone(660,t,0.06,'sine',0.12);break;
      case 'levelup':[0,4,7,12].forEach((iv,i)=>tone(mf(72+iv),t+i*0.09,0.22,'triangle',0.2));break;
      case 'boss':[0,0,6,0].forEach((iv,i)=>tone(mf(45+iv),t+i*0.16,0.3,'sawtooth',0.22));break;
      case 'perfect':tone(1046,t,0.1,'sine',0.2);tone(1568,t+0.05,0.16,'sine',0.2);break;
      case 'dice':for(let i=0;i<5;i++)noise(t+i*0.07,0.04,0.14,3000);break;
      case 'slot':for(let i=0;i<7;i++)tone(700+i*90,t+i*0.08,0.06,'square',0.08);break;
      case 'jackpot':[0,4,7,12,16,19,24].forEach((iv,i)=>tone(mf(72+iv),t+i*0.08,0.3,'square',0.14));break;
      case 'build':tone(340,t,0.08,'square',0.16,sfxGain,220);noise(t+0.05,0.06,0.14,1800);break;
      case 'clue':tone(988,t,0.12,'sine',0.16);tone(740,t+0.1,0.16,'sine',0.14);break;
      case 'accuse':tone(392,t,0.14,'square',0.2);tone(392,t+0.16,0.14,'square',0.2);tone(587,t+0.32,0.3,'square',0.2);break;
      case 'wrong':tone(196,t,0.3,'sawtooth',0.2,sfxGain,147);break;
      case 'drum':tone(160,t,0.2,'sine',0.45,sfxGain,60);noise(t,0.08,0.18,900);break;
      case 'warp':tone(300,t,0.25,'sine',0.18,sfxGain,1400);break;
      case 'heal':[0,7,12].forEach((iv,i)=>tone(mf(76+iv),t+i*0.08,0.2,'sine',0.14));break;
      case 'gameover':[12,7,3,0].forEach((iv,i)=>tone(mf(57+iv),t+i*0.22,0.34,'triangle',0.2));break;
      case 'win':[0,4,7,12,7,12,16].forEach((iv,i)=>tone(mf(69+iv),t+i*0.13,0.3,'triangle',0.2));break;
    }
  }
  return{
    ensure,sfx,
    setIntensity(v){intensity=v;},
    toggleMute(){muted=!muted;save.muted=muted;persist();if(master)master.gain.value=muted?0:0.9;return muted;},
    isMuted(){return muted;}
  };
})();
try{window.GameSFX.__cfg=CFG;}catch(e){}
})();
