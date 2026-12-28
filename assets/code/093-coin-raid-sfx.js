/* POINT STUDIO 뮤즈 #093 코인 마스터 ULTRA — 공용 에셋 추출본
 * 원본: games/093-coin-raid-ultra.html (동작·파일명 유지, 원본 무수정)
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

const CFG={"num": "093", "slug": "coin-raid", "title": "코인 마스터 ULTRA", "genre": "슬롯 아레나 레이드 / 스핀 무기·마을 습격", "fun": "슬롯 777 대박이 터지면 운석이 마을을 습격한다!", "story": "코인을 모아 슬롯을 돌리고, 잭팟으로 부자 마을을 습격해 전설의 코인 마스터가 되세요.", "howto": "적 잡아 코인 수집 · 특수=슬롯 스핀(10코인) · 베팅 버튼으로 판돈 UP · 건물 직접 공격도 가능", "ending": "전설의 코인 마스터! 금고가 넘쳐흐릅니다. 🎰💰", "mechanic": "slot", "weapon": "coin", "specialName": "슬롯 스핀", "specialIcon": "🎰", "specCd": 0.6, "heroDmg": 16, "bpm": 115, "root": 53, "minor": true, "prog": [0, 0, 8, 10], "leadWave": "square", "bassWave": "sawtooth", "padWave": "triangle", "perc": "brush", "melody": [12, null, 15, null, 19, null, 15, 12, 10, null, 13, null, 17, null, 13, 10, 12, null, 15, null, 19, 22, null, 19, 15, null, 12, null, 10, null, null, null], "bassline": [0, 0, null, 0, 10, null, 12, null], "pal": {"accent": "#ffd23f", "accent2": "#e63946", "bg1": "#2b2140", "bg2": "#6a1b9a", "ink": "#221c35", "paper": "#fff6d8"}, "hero": {"shirt": "#ffd23f", "pants": "#5a189a", "hair": "#33241a", "skin": "#f2c79b", "acc": "glasses", "weapon": "coin"}, "bossLook": {"shirt": "#1a1a2e", "pants": "#0f0f1a", "hair": "#ffd23f", "skin": "#f2c79b", "hat": "crown", "acc": "eyepatch", "weapon": "gun", "cape": "#3c096c"}, "enemies": {"chaser": {"shirt": "#e63946", "pants": "#641220", "hair": "#1a1a2e", "skin": "#f2c79b", "hat": "cap", "weapon": "bat"}, "dasher": {"shirt": "#f77f00", "pants": "#7f4f24", "hair": "#9d0208", "skin": "#f2c79b", "hat": "mohawk", "weapon": "bat"}, "shooter": {"shirt": "#4361ee", "pants": "#1a1a40", "hair": "#0b0b2a", "skin": "#f2c79b", "acc": "glasses", "weapon": "gun"}, "tank": {"shirt": "#7209b7", "pants": "#2b0a45", "hair": "#10002b", "skin": "#f2c79b", "hat": "horns", "weapon": "hammer"}, "splitter": {"shirt": "#4cc9f0", "pants": "#123a5c", "hair": "#0a2472", "skin": "#f2c79b", "hat": "bun", "weapon": "coin"}, "mini": {"shirt": "#ffd60a", "pants": "#7f5539", "hair": "#5e503f", "skin": "#f2c79b"}}, "zones": [{"name": "초보 마을", "desc": "첫 습격 연습", "sky": ["#4361ee", "#bde0fe"], "floor": "#8ecae6", "accent": "#ffd23f", "prop": "coin", "sil": "town", "floorPat": "tiles", "goal": 8, "boss": "경비대장 실버", "bossTitle": "마을 수호자", "mix": ["chaser", "chaser", "dasher"], "night": false, "halftone": false}, {"name": "상점 거리", "desc": "금고가 보인다", "sky": ["#f77f00", "#ffe5b4"], "floor": "#fcbf49", "accent": "#e63946", "prop": "coin", "sil": "town", "floorPat": "tiles", "goal": 11, "boss": "상인왕 골드바", "bossTitle": "탐욕의 화신", "mix": ["chaser", "shooter", "splitter"], "night": false, "halftone": false}, {"name": "카지노 지구", "desc": "네온과 잭팟", "sky": ["#10002b", "#5a189a"], "floor": "#3c096c", "accent": "#ffd23f", "prop": "coin", "sil": "town", "floorPat": "grid", "goal": 14, "boss": "딜러 퀸 루비", "bossTitle": "확률 조작자", "mix": ["dasher", "shooter", "tank"], "night": true, "halftone": true}, {"name": "해적 항구", "desc": "보물섬으로 출항", "sky": ["#0077b6", "#90e0ef"], "floor": "#48cae4", "accent": "#ffb703", "prop": "banner", "sil": "mountain", "floorPat": "planks", "goal": 17, "boss": "해적왕 블랙코인", "bossTitle": "바다의 약탈자", "mix": ["chaser", "tank", "dasher"], "night": false, "halftone": false}, {"name": "황금 제국", "desc": "제국의 금고를 털어라", "sky": ["#ffb703", "#fff3b0"], "floor": "#e8a812", "accent": "#9d0208", "prop": "coin", "sil": "town", "floorPat": "tiles", "goal": 20, "boss": "황금 황제 미다스", "bossTitle": "손대면 금이 되는 자", "mix": ["tank", "shooter", "splitter", "dasher"], "night": false, "halftone": true}], "items": ["동전 한 닢", "은화 주머니", "금괴", "잭팟 칩", "루비", "다이아몬드", "마을 열쇠", "금고 설계도", "해적 지도", "황금 왕관", "슬롯 레버", "행운의 7", "보물 상자", "코인 자석", "습격 깃발", "미다스의 손", "전설의 금고", "무한 코인"], "codexName": "보물"};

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
