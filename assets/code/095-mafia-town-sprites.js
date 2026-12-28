/* POINT STUDIO 뮤즈 #095 마피아 타운 ULTRA — 공용 에셋 추출본
 * 원본: games/095-mafia-town-ultra.html (동작·파일명 유지, 원본 무수정)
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

const CFG={"num": "095", "slug": "mafia-town", "title": "마피아 타운 ULTRA", "genre": "추리 액션 헌트 / 심문·지목·밤 추격 전투", "fun": "시민들 사이에 숨은 거짓말쟁이를 단서로 색출하는 심리전!", "story": "밤마다 사건이 벌어지는 마피아 타운. 시민을 심문해 단서를 모으고, 범인을 지목한 뒤 두목과 맞서세요.", "howto": "시민 곁에서 공격=심문(단서) · 특수=지목(오인 시 페널티!) · 총격 반짝임과 땀을 주목", "ending": "마피아 타운에 평화가 찾아왔습니다. 명탐정의 전설! 🕵️🌙", "mechanic": "mafia", "weapon": "gun", "specialName": "범인 지목", "specialIcon": "🎯", "specCd": 1.1, "heroDmg": 17, "bpm": 88, "root": 50, "minor": true, "prog": [0, 0, 5, 7], "leadWave": "triangle", "bassWave": "triangle", "padWave": "sine", "perc": "brush", "melody": [12, null, null, 11, null, 12, null, 15, null, null, 14, null, 12, null, null, null, 10, null, null, 12, null, 14, null, 15, 14, null, 12, null, 11, null, null, null], "bassline": [0, null, null, 7, null, null, null, null], "pal": {"accent": "#c77dff", "accent2": "#e63946", "bg1": "#1a1a2e", "bg2": "#3a2e4f", "ink": "#f4f1de", "paper": "#efe9dc"}, "hero": {"shirt": "#3a2e4f", "pants": "#1a1a2e", "hair": "#14151f", "skin": "#f2c79b", "hat": "fedora", "acc": "scarf", "weapon": "gun"}, "bossLook": {"shirt": "#14151f", "pants": "#0a0a12", "hair": "#d5d8dc", "skin": "#f2c79b", "hat": "fedora", "acc": "eyepatch", "weapon": "gun", "cape": "#641220"}, "enemies": {"chaser": {"shirt": "#5d4037", "pants": "#2b1d16", "hair": "#14100c", "skin": "#f2c79b", "hat": "cap", "weapon": "bat"}, "dasher": {"shirt": "#7f1d1d", "pants": "#2b0a0a", "hair": "#1a0505", "skin": "#f2c79b", "hat": "mohawk", "weapon": "sword"}, "shooter": {"shirt": "#334155", "pants": "#0f172a", "hair": "#020617", "skin": "#f2c79b", "hat": "fedora", "weapon": "gun"}, "tank": {"shirt": "#44403c", "pants": "#1c1917", "hair": "#0c0a09", "skin": "#f2c79b", "acc": "mask", "weapon": "hammer"}, "splitter": {"shirt": "#581c87", "pants": "#2e1065", "hair": "#170a33", "skin": "#f2c79b", "hat": "hood", "weapon": "fan"}, "mini": {"shirt": "#78716c", "pants": "#292524", "hair": "#1c1917", "skin": "#f2c79b", "hat": "cap"}}, "zones": [{"name": "뒷골목 사건", "desc": "첫 사건, 첫 단서", "sky": ["#1a1a2e", "#3a506b"], "floor": "#3d405b", "accent": "#ffd98a", "prop": "lamp", "sil": "town", "floorPat": "cobble", "goal": 7, "boss": "행동대장 칼잡이", "bossTitle": "골목의 그림자", "mix": ["chaser", "chaser", "dasher"], "night": true, "halftone": true, "glow": "rgba(220,225,255,.8)"}, {"name": "재즈 바 소동", "desc": "음악 뒤에 숨은 총성", "sky": ["#2b0a45", "#7b2cbf"], "floor": "#4a1942", "accent": "#ff9e00", "prop": "lamp", "sil": "town", "floorPat": "planks", "goal": 10, "boss": "재즈 킬러 색소폰", "bossTitle": "선율 속 암살자", "mix": ["chaser", "shooter", "dasher"], "night": true, "halftone": true}, {"name": "항구 밀수전", "desc": "안개 속 거래 현장", "sky": ["#0b2b3a", "#1d7874"], "floor": "#264653", "accent": "#a8dadc", "prop": "lamp", "sil": "mountain", "floorPat": "cobble", "goal": 13, "boss": "밀수왕 앵커", "bossTitle": "안개의 지배자", "mix": ["shooter", "splitter", "tank"], "night": true, "halftone": false}, {"name": "카지노 음모", "desc": "칩 뒤의 음모", "sky": ["#370617", "#9d0208"], "floor": "#641220", "accent": "#ffd23f", "prop": "coin", "sil": "town", "floorPat": "tiles", "goal": 16, "boss": "카지노 보스 루ーレット", "bossTitle": "확률의 악마", "mix": ["dasher", "tank", "shooter"], "night": true, "halftone": true}, {"name": "두목의 저택", "desc": "최종 대결의 밤", "sky": ["#0a0a12", "#3a2e4f"], "floor": "#23203a", "accent": "#e63946", "prop": "lamp", "sil": "town", "floorPat": "cobble", "goal": 19, "boss": "마피아 두목 돈 카를로", "bossTitle": "타운의 어둠 그 자체", "mix": ["tank", "shooter", "splitter", "dasher"], "night": true, "halftone": true, "glow": "rgba(220,225,255,.8)"}], "items": ["사건 파일 1호", "목격자 진술", "탄피", "반짝인 총구", "땀방울 단서", "재즈 악보", "밀수 장부", "카지노 칩", "두목의 반지", "탐정 수첩", "심문 기록", "오인 지목 사과문", "밤 순찰 일지", "명탐정 배지", "평화의 종", "타운 지도", "전설의 추리", "새벽의 빛"], "codexName": "사건 증거"};

/* ===== GameFX (원본 추출) ===== */
window.GameFX=(()=>{
  let parts=[],floats=[],rings=[],ghosts=[],shake=0,flash=0,flashCol='255,255,255',hitstop=0;
  function burst(x,y,n,col,spd,life,size,grav){
    for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(spd*0.25,spd);
      parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-rnd(0,60),t:0,life:rnd(life*0.5,life),col,size:rnd(size*0.5,size),grav:grav||0});}
    if(parts.length>520)parts.splice(0,parts.length-520);
  }
  function confetti(x,y,n){const cols=['#ff5964','#ffe74c','#35a7ff','#6bf178','#ff9f1c','#c77dff'];
    for(let i=0;i<n;i++)parts.push({x:x+rnd(-30,30),y,vx:rnd(-160,160),vy:rnd(-320,-90),t:0,life:rnd(0.7,1.4),col:cols[irnd(0,5)],size:rnd(3,6),grav:520,rect:true,rot:rnd(0,TAU)});}
  function floater(x,y,text,col,size){floats.push({x,y,text,col:col||'#fff',size:size||17,t:0,life:1.05});}
  function ring(x,y,r,col){rings.push({x,y,r0:8,r1:r,t:0,life:0.42,col});}
  function ghost(x,y,face,col,scale){ghosts.push({x,y,face,col,t:0,life:0.28,scale:scale||1});}
  function update(dt){
    for(const p of parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.grav||0)*dt;p.vx*=Math.pow(0.12,dt);if(p.rot!==undefined)p.rot+=dt*9;}
    parts=parts.filter(p=>p.t<p.life);
    for(const f of floats){f.t+=dt;f.y-=46*dt;}
    floats=floats.filter(f=>f.t<f.life);
    for(const r of rings)r.t+=dt; rings=rings.filter(r=>r.t<r.life);
    for(const g of ghosts)g.t+=dt; ghosts=ghosts.filter(g=>g.t<g.life);
    shake=Math.max(0,shake-dt*46); flash=Math.max(0,flash-dt*2.6);
  }
  function draw(ctx){
    for(const g of ghosts){ctx.save();ctx.globalAlpha=0.32*(1-g.t/g.life);
      window.GameSprites.figure(ctx,g.x,g.y,g.scale,{skin:g.col,shirt:g.col,pants:g.col,hair:g.col,face:g.face,walk:0,atk:0,ghost:true});ctx.restore();}
    for(const r of rings){const k=easeOut(r.t/r.life);ctx.save();ctx.globalAlpha=0.75*(1-k);
      ctx.strokeStyle=r.col;ctx.lineWidth=5*(1-k)+1;ctx.beginPath();
      ctx.ellipse(r.x,r.y,lerp(r.r0,r.r1,k),lerp(r.r0,r.r1,k)*0.55,0,0,TAU);ctx.stroke();ctx.restore();}
    for(const p of parts){ctx.save();ctx.globalAlpha=1-p.t/p.life;ctx.fillStyle=p.col;
      if(p.rect){ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillRect(-p.size/2,-p.size/3,p.size,p.size*0.66);}
      else{ctx.beginPath();ctx.arc(p.x,p.y,p.size*(1-p.t/p.life*0.5),0,TAU);ctx.fill();}
      ctx.restore();}
    ctx.save();ctx.textAlign='center';
    for(const f of floats){const k=f.t/f.life;ctx.globalAlpha=k<0.7?1:1-(k-0.7)/0.3;
      ctx.font='900 '+f.size+'px system-ui,sans-serif';ctx.lineWidth=4;ctx.strokeStyle='rgba(20,16,40,.85)';
      ctx.strokeText(f.text,f.x,f.y);ctx.fillStyle=f.col;ctx.fillText(f.text,f.x,f.y);}
    ctx.restore();
  }
  return{burst,confetti,floater,ring,ghost,update,draw,
    addShake(v){shake=Math.min(18,shake+v);},
    addFlash(v,col){flash=Math.min(0.85,flash+v);if(col)flashCol=col;},
    stop(t){hitstop=Math.max(hitstop,t);},
    consumeStop(dt){if(hitstop>0){hitstop-=dt;return true;}return false;},
    shakeOffset(){return shake>0?{x:rnd(-shake,shake),y:rnd(-shake,shake)*0.7}:{x:0,y:0};},
    flashAlpha(){return flash;},flashCol(){return flashCol;},
    clear(){parts=[];floats=[];rings=[];ghosts=[];shake=0;flash=0;hitstop=0;}};
})();

/* ===== GameSprites (원본 추출) ===== */
window.GameSprites=(()=>{
  const INK='#221c35';
  function shade(hex,amt){ // amt -1..1
    const n=parseInt(hex.slice(1),16);let r=n>>16&255,g=n>>8&255,b=n&255;
    if(amt>=0){r+=(255-r)*amt;g+=(255-g)*amt;b+=(255-b)*amt;}else{r*=1+amt;g*=1+amt;b*=1+amt;}
    return 'rgb('+(r|0)+','+(g|0)+','+(b|0)+')';
  }
  function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
  function ell(ctx,x,y,rx,ry,col){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fill();}

  /* Detailed little figure: shadow, legs+shoes, torso w/ shading+belt,
     arms (weapon arm swings on atk), head w/ face, hair/hat/accessory.
     o:{skin,shirt,pants,hair,face(-1|1),walk(phase),atk(0..1),hurt,hat,acc,weapon,cape,scaleY} */
  function figure(ctx,x,y,s,o){
    const f=o.face||1, walk=o.walk||0, atk=o.atk||0;
    const bob=Math.abs(Math.sin(walk))*2.2*s, sq=o.squash||0;
    ctx.save();ctx.translate(x,y);
    ell(ctx,0,2,17*s,5.5*s,'rgba(15,10,35,.30)');
    ctx.scale(f*s*(1+sq*0.5),s*(1-sq*0.6));
    ctx.translate(0,-bob/s);
    ctx.lineJoin='round';
    if(o.cape){ctx.fillStyle=shade(o.cape,-0.15);ctx.strokeStyle=INK;ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(-6,-46);ctx.quadraticCurveTo(-26,-30+Math.sin(walk*0.7)*3,-22,-4);
      ctx.quadraticCurveTo(-12,-10,-5,-8);ctx.closePath();ctx.fill();ctx.stroke();}
    // legs
    const sw=Math.sin(walk)*9, sw2=Math.sin(walk+Math.PI)*9;
    ctx.lineCap='round';
    [[sw2,shade(o.pants,-0.25)],[sw,o.pants]].forEach(([off,col],i)=>{
      ctx.strokeStyle=INK;ctx.lineWidth=9.5;ctx.beginPath();ctx.moveTo(i?3:-3,-20);ctx.lineTo(off*0.7,-9);ctx.lineTo(off,-1);ctx.stroke();
      ctx.strokeStyle=col;ctx.lineWidth=6.5;ctx.beginPath();ctx.moveTo(i?3:-3,-20);ctx.lineTo(off*0.7,-9);ctx.lineTo(off,-1);ctx.stroke();
      // shoe
      ctx.fillStyle=i?'#fff6e8':'#e8dcc4';ctx.strokeStyle=INK;ctx.lineWidth=1.8;
      rr(ctx,off-3,-4.5,12,5,2.4);ctx.fill();ctx.stroke();
    });
    // back arm
    const armSwing=Math.sin(walk+Math.PI)*7;
    ctx.strokeStyle=INK;ctx.lineWidth=8.5;ctx.beginPath();ctx.moveTo(-4,-40);ctx.lineTo(-9+armSwing*0.4,-27);ctx.stroke();
    ctx.strokeStyle=shade(o.shirt,-0.3);ctx.lineWidth=5.5;ctx.beginPath();ctx.moveTo(-4,-40);ctx.lineTo(-9+armSwing*0.4,-27);ctx.stroke();
    ell(ctx,-9+armSwing*0.4,-26,3.4,3.4,o.skin);
    // torso with gradient shading
    const g=ctx.createLinearGradient(-11,-48,11,-18);
    g.addColorStop(0,shade(o.shirt,0.28));g.addColorStop(0.55,o.shirt);g.addColorStop(1,shade(o.shirt,-0.32));
    ctx.fillStyle=g;ctx.strokeStyle=INK;ctx.lineWidth=2.4;
    ctx.beginPath();ctx.moveTo(-10,-46);ctx.quadraticCurveTo(0,-50,10,-46);
    ctx.lineTo(8.5,-19);ctx.quadraticCurveTo(0,-16,-8.5,-19);ctx.closePath();ctx.fill();ctx.stroke();
    // collar + belt + emblem
    ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.moveTo(-5,-47);ctx.lineTo(5,-47);ctx.lineTo(0,-41);ctx.closePath();ctx.fill();
    ctx.fillStyle=shade(o.pants,-0.35);ctx.fillRect(-8.6,-23,17.2,4.4);
    ctx.fillStyle='#ffd23f';rr(ctx,-2.6,-23.4,5.2,5.2,1.2);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.stroke();
    if(o.emblem){ctx.fillStyle=o.emblem;ctx.beginPath();ctx.arc(0,-34,4.6,0,TAU);ctx.fill();ctx.stroke();}
    // front (weapon) arm: swings with atk easing
    const swing=atk>0?Math.sin(atk*Math.PI)*-1.9:Math.sin(walk)*0.35;
    const ax=8,ay=-41, hx=ax+Math.cos(0.7+swing)*13, hy=ay+Math.sin(0.7+swing)*13;
    ctx.strokeStyle=INK;ctx.lineWidth=8.5;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(hx,hy);ctx.stroke();
    ctx.strokeStyle=o.shirt;ctx.lineWidth=5.5;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(hx,hy);ctx.stroke();
    ell(ctx,hx,hy,3.6,3.6,o.skin);
    if(o.weapon)drawWeapon(ctx,hx,hy,0.7+swing,o.weapon);
    // head
    const hyy=-58;
    ell(ctx,0,hyy,11,11.5,o.skin);
    ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(0,hyy,11,11.5,0,0,TAU);ctx.stroke();
    ell(ctx,-10.5,hyy+1,2.6,3.4,o.skin); // ear
    // cheek shade
    ctx.save();ctx.globalAlpha=0.16;ell(ctx,6,hyy+3,5,7,'#7a3b12');ctx.restore();
    // eyes / brows / mouth (expression by state)
    ctx.fillStyle=INK;
    if(o.hurt>0){ // X eyes
      ctx.strokeStyle=INK;ctx.lineWidth=2;
      [[2,-2],[8,-2]].forEach(([ex,ey])=>{ctx.beginPath();ctx.moveTo(ex-2,hyy+ey-2);ctx.lineTo(ex+2,hyy+ey+2);ctx.moveTo(ex+2,hyy+ey-2);ctx.lineTo(ex-2,hyy+ey+2);ctx.stroke();});
      ctx.beginPath();ctx.arc(5,hyy+6,2.6,0,TAU);ctx.stroke();
    }else{
      ell(ctx,3.4,hyy-1.6,1.7,2.4,INK);ell(ctx,8.6,hyy-1.6,1.7,2.4,INK);
      ell(ctx,4,hyy-2.4,0.6,0.8,'#fff');ell(ctx,9.2,hyy-2.4,0.6,0.8,'#fff');
      ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.beginPath();
      if(o.angry){ctx.moveTo(1,hyy-6);ctx.lineTo(5.4,hyy-4.4);ctx.moveTo(10.6,hyy-6);ctx.lineTo(7,hyy-4.4);}
      else{ctx.moveTo(1.4,hyy-5.6);ctx.quadraticCurveTo(3.4,hyy-6.6,5.4,hyy-5.6);ctx.moveTo(6.8,hyy-5.6);ctx.quadraticCurveTo(8.6,hyy-6.6,10.4,hyy-5.6);}
      ctx.stroke();
      ctx.beginPath();
      if(o.angry){ctx.arc(5.8,hyy+7.4,3,Math.PI*1.15,Math.PI*1.85);}
      else ctx.arc(5.8,hyy+3.4,3.2,Math.PI*0.15,Math.PI*0.8);
      ctx.stroke();
      ctx.save();ctx.globalAlpha=0.5;ell(ctx,-3.4,hyy+3.6,2.6,1.7,'#ff9e9e');ctx.restore();
    }
    drawHairHat(ctx,hyy,o);
    if(o.acc)drawAcc(ctx,hyy,o);
    if(o.hurt>0){ctx.save();ctx.globalAlpha=Math.min(0.55,o.hurt*2.2);ctx.fillStyle='#fff';
      ctx.beginPath();ctx.ellipse(0,-34,17,36,0,0,TAU);ctx.fill();ctx.restore();}
    ctx.restore();
  }
  function drawHairHat(ctx,hyy,o){
    ctx.strokeStyle=INK;ctx.lineWidth=2;
    const hat=o.hat;
    if(hat==='crown'){
      ctx.fillStyle='#ffd23f';ctx.beginPath();
      ctx.moveTo(-9,hyy-8);ctx.lineTo(-9,hyy-17);ctx.lineTo(-4,hyy-11);ctx.lineTo(0,hyy-19);ctx.lineTo(4.5,hyy-11);ctx.lineTo(9,hyy-17);ctx.lineTo(9,hyy-8);ctx.closePath();ctx.fill();ctx.stroke();
      ell(ctx,0,hyy-10.5,2,2,'#e63946');
    }else if(hat==='cap'||hat==='fedora'||hat==='straw'){
      const col=hat==='fedora'?'#3a2e4f':hat==='straw'?'#f2d38a':o.hair;
      ell(ctx,1,hyy-8.6,hat==='cap'?11.5:15,3.6,col);ctx.strokeStyle=INK;ctx.stroke();
      ctx.fillStyle=shade(col==='#f2d38a'?'#f2d38a':col,0.12);
      ctx.beginPath();ctx.ellipse(0,hyy-9,9.5,7.5,0,Math.PI,TAU);ctx.fill();ctx.stroke();
      if(hat==='fedora'){ctx.fillStyle='#e63946';ctx.fillRect(-9.5,hyy-11.4,19,3);}
      if(hat==='cap'){ell(ctx,12.5,hyy-7.6,5,2,col);}
      // side hair
      ctx.fillStyle=o.hair;ctx.fillRect(-11,hyy-9,3.4,9);
    }else if(hat==='hood'){
      ctx.fillStyle=o.shirt;ctx.strokeStyle=INK;
      ctx.beginPath();ctx.ellipse(-1,hyy-1,13.5,14.5,0,Math.PI*0.72,Math.PI*1.95);ctx.lineTo(-11,hyy+9);ctx.lineTo(-4,hyy+7);ctx.closePath();ctx.fill();ctx.stroke();
    }else if(hat==='horns'){
      ctx.fillStyle=o.hair;ctx.beginPath();ctx.ellipse(-1,hyy-6,11,7,0,Math.PI,TAU);ctx.fill();
      ctx.fillStyle='#fff3d6';ctx.strokeStyle=INK;
      [[-8,-1],[7,1]].forEach(([hx])=>{ctx.beginPath();ctx.moveTo(hx-3,hyy-10);ctx.quadraticCurveTo(hx,hyy-22,hx+4,hyy-11);ctx.closePath();ctx.fill();ctx.stroke();});
    }else if(hat==='mohawk'){
      ctx.fillStyle=o.hair;ctx.strokeStyle=INK;ctx.beginPath();
      ctx.moveTo(-9,hyy-9);ctx.lineTo(-4,hyy-21);ctx.lineTo(0,hyy-12);ctx.lineTo(4,hyy-23);ctx.lineTo(8,hyy-12);ctx.lineTo(10,hyy-8);ctx.quadraticCurveTo(0,hyy-13,-9,hyy-9);ctx.closePath();ctx.fill();ctx.stroke();
    }else if(hat==='bun'){
      ctx.fillStyle=o.hair;ctx.beginPath();ctx.ellipse(-1,hyy-6.4,11.4,7.6,0,Math.PI*0.95,TAU*1.02);ctx.fill();
      ell(ctx,-9,hyy-13,4.6,4.6,o.hair);ctx.strokeStyle=INK;ctx.stroke();
      ctx.fillRect(-11.4,hyy-8,3.6,12);
    }else{ // spiky / plain hair
      ctx.fillStyle=o.hair;ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.beginPath();
      ctx.moveTo(-11,hyy-3);ctx.lineTo(-10,hyy-12);ctx.lineTo(-5,hyy-9);ctx.lineTo(-3,hyy-16);ctx.lineTo(1.5,hyy-10);
      ctx.lineTo(5,hyy-16.5);ctx.lineTo(7.5,hyy-10);ctx.lineTo(11.5,hyy-12);ctx.lineTo(11,hyy-3);
      ctx.quadraticCurveTo(5,hyy-8,-1,hyy-6.4);ctx.quadraticCurveTo(-7,hyy-8,-11,hyy-3);ctx.closePath();ctx.fill();ctx.stroke();
    }
  }
  function drawAcc(ctx,hyy,o){
    ctx.strokeStyle=INK;ctx.lineWidth=1.8;
    if(o.acc==='mask'){ctx.fillStyle='#f4f1de';rr(ctx,-2,hyy-6,14,8.4,4);ctx.fill();ctx.stroke();
      ell(ctx,3.4,hyy-1.8,1.7,2.2,INK);ell(ctx,8.6,hyy-1.8,1.7,2.2,INK);}
    else if(o.acc==='glasses'){ctx.strokeRect(0.4,hyy-4.6,6,5.6);ctx.strokeRect(6.6,hyy-4.6,6,5.6);ctx.beginPath();ctx.moveTo(6.4,hyy-2);ctx.lineTo(6.6,hyy-2);ctx.stroke();}
    else if(o.acc==='antenna'){ctx.beginPath();ctx.moveTo(0,hyy-11);ctx.lineTo(2,hyy-21);ctx.stroke();ell(ctx,2.4,hyy-22.4,3,3,'#ff5964');ctx.stroke();}
    else if(o.acc==='eyepatch'){ctx.fillStyle=INK;ell(ctx,8.6,hyy-1.6,3.2,3.2,INK);ctx.beginPath();ctx.moveTo(-10,hyy-8);ctx.lineTo(11,hyy+2);ctx.stroke();}
    else if(o.acc==='scarf'){ctx.fillStyle='#e63946';rr(ctx,-8,hyy+8,17,5.4,2.6);ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.moveTo(-7,hyy+12);ctx.quadraticCurveTo(-14,hyy+18,-12,hyy+26);ctx.lineTo(-6,hyy+24);ctx.closePath();ctx.fill();ctx.stroke();}
    else if(o.acc==='sweat'){ctx.fillStyle='#7fd4ff';ctx.beginPath();ctx.moveTo(13,hyy-8);
      ctx.quadraticCurveTo(17,hyy-1,13,hyy+1);ctx.quadraticCurveTo(9,hyy-1,13,hyy-8);ctx.fill();}
  }
  function drawWeapon(ctx,x,y,ang,kind){
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.lineCap='round';
    if(kind==='sword'){ctx.strokeStyle='#8a5a2b';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(3,0);ctx.stroke();
      const g=ctx.createLinearGradient(3,0,26,0);g.addColorStop(0,'#dfe9f5');g.addColorStop(1,'#8fb3d9');
      ctx.fillStyle=g;ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(3,-3);ctx.lineTo(22,-2);ctx.lineTo(27,0);ctx.lineTo(22,2);ctx.lineTo(3,3);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle='#ffd23f';ctx.fillRect(2,-5,3,10);}
    else if(kind==='bat'||kind==='hammer'){ctx.strokeStyle='#8a5a2b';ctx.lineWidth=4.4;ctx.beginPath();ctx.moveTo(-2,0);ctx.lineTo(15,0);ctx.stroke();
      ctx.fillStyle=kind==='hammer'?'#9aa7b8':'#e0aa6e';ctx.strokeStyle=INK;rr(ctx,13,-6,13,12,3);ctx.fill();ctx.stroke();}
    else if(kind==='gun'){ctx.fillStyle='#3a3f4b';rr(ctx,-2,-3.4,17,6.4,2);ctx.fill();ctx.stroke();ctx.fillRect(1,2.6,4.4,7);ctx.fillStyle='#ffd23f';ctx.fillRect(13,-3.4,3,6.4);}
    else if(kind==='wand'){ctx.strokeStyle='#6b4226';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(16,0);ctx.stroke();
      ctx.fillStyle='#ffe74c';ctx.strokeStyle=INK;ctx.lineWidth=1.6;star(ctx,20,0,7,3.2);ctx.fill();ctx.stroke();}
    else if(kind==='fan'){ctx.fillStyle='#ff8fab';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,17,-0.75,0.75);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.strokeStyle='rgba(34,28,53,.5)';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(i*0.34)*16,Math.sin(i*0.34)*16);ctx.stroke();}}
    else if(kind==='dice'){ctx.fillStyle='#fff';rr(ctx,2,-8,16,16,4);ctx.fill();ctx.stroke();
      ctx.fillStyle='#e63946';[[7,-3],[13,3],[7,3],[13,-3]].forEach(([dx,dy])=>{ctx.beginPath();ctx.arc(dx,dy,2,0,TAU);ctx.fill();});}
    else if(kind==='coin'){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(11,0,8,0,TAU);ctx.fill();ctx.stroke();
      ctx.fillStyle='#b8860b';ctx.font='900 10px system-ui';ctx.textAlign='center';ctx.fillText('$',11,3.6);}
    else if(kind==='wrench'){ctx.strokeStyle='#9aa7b8';ctx.lineWidth=4.6;ctx.beginPath();ctx.moveTo(-2,0);ctx.lineTo(14,0);ctx.stroke();
      ctx.fillStyle='#c7d2e0';ctx.strokeStyle=INK;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(18,0,6,0.7,TAU-0.7);ctx.lineTo(18,0);ctx.closePath();ctx.fill();ctx.stroke();}
    ctx.restore();
  }
  function star(ctx,x,y,r,r2){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r2:r;
    const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();}

  /* ---------- background: 3 parallax layers + themed floor & props ---------- */
  function background(ctx,W,H,zone,t,camX){
    const sky=ctx.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,zone.sky[0]);sky.addColorStop(0.62,zone.sky[1]);sky.addColorStop(1,zone.floor);
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    // sun / moon glow
    const sx=W*0.8,sy=H*0.16;
    const glow=ctx.createRadialGradient(sx,sy,4,sx,sy,150);
    glow.addColorStop(0,zone.glow||'rgba(255,240,190,.85)');glow.addColorStop(1,'rgba(255,240,190,0)');
    ctx.fillStyle=glow;ctx.fillRect(sx-160,sy-160,320,320);
    ell(ctx,sx,sy,zone.night?24:30,zone.night?24:30,zone.night?'#f4f1de':'#ffe9a3');
    if(zone.night){ell(ctx,sx-10,sy-6,20,20,zone.sky[0]);}
    // stars / confetti specks far layer
    ctx.save();
    for(let i=0;i<46;i++){const px=((i*173.3-camX*0.08)%(W+40)+(W+40))%(W+40)-20,py=(i*97.7)%(H*0.42);
      ctx.globalAlpha=zone.night?0.5+0.5*Math.sin(t*2+i):0.16;ctx.fillStyle='#fff';
      ctx.fillRect(px,py,2.4,2.4);}
    ctx.restore();
    // far silhouettes
    silhouettes(ctx,W,H,zone,camX*0.22,0.46,shade(zone.sky[1],-0.28),1);
    silhouettes(ctx,W,H,zone,camX*0.45,0.58,shade(zone.sky[1],-0.48),0.72);
    // floor
    const fy=H*0.60;
    const fg=ctx.createLinearGradient(0,fy,0,H);fg.addColorStop(0,shade(zone.floor,0.14));fg.addColorStop(1,shade(zone.floor,-0.3));
    ctx.fillStyle=fg;ctx.fillRect(0,fy,W,H-fy);
    ctx.fillStyle='rgba(255,255,255,.20)';ctx.fillRect(0,fy,W,3);
    drawFloorPattern(ctx,W,H,fy,zone,camX);
    // arena boundary glow ellipse
    ctx.save();ctx.strokeStyle=zone.accent;ctx.globalAlpha=0.5;ctx.lineWidth=3;ctx.setLineDash([14,10]);
    ctx.lineDashOffset=-t*30;ctx.beginPath();ctx.ellipse(W/2,H*0.80,W*0.46,H*0.185,0,0,TAU);ctx.stroke();ctx.restore();
    if(zone.halftone){ctx.save();ctx.fillStyle='rgba(20,14,40,.13)';
      for(let y=8;y<H;y+=17)for(let x=((y/17|0)%2)*8+4;x<W;x+=17){ctx.beginPath();ctx.arc(x,y,2.1,0,TAU);ctx.fill();}
      ctx.restore();}
    // vignette
    const vg=ctx.createRadialGradient(W/2,H/2,H*0.42,W/2,H/2,H*0.95);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(8,4,24,.42)');
    ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
    if(assetTint){ctx.save();ctx.globalAlpha=0.18;ctx.fillStyle=assetTint;ctx.fillRect(0,0,W,H);ctx.restore();}
  }
  function silhouettes(ctx,W,H,zone,off,baseY,col,scale){
    ctx.fillStyle=col;const by=H*baseY+34*scale;
    const kind=zone.sil||'town';
    for(let i=-1;i<9;i++){
      const bw=110*scale,bx=i*bw-((off%(bw)))-20,bh=(70+((i*53)%70))*scale;
      if(kind==='mountain'){ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+bw*0.55,by-bh*1.5);ctx.lineTo(bx+bw*1.15,by);ctx.closePath();ctx.fill();
        ctx.save();ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();
        ctx.moveTo(bx+bw*0.44,by-bh*1.22);ctx.lineTo(bx+bw*0.55,by-bh*1.5);ctx.lineTo(bx+bw*0.66,by-bh*1.22);
        ctx.lineTo(bx+bw*0.58,by-bh*1.3);ctx.lineTo(bx+bw*0.52,by-bh*1.24);ctx.closePath();ctx.fill();ctx.restore();}
      else if(kind==='trees'){ctx.fillRect(bx+bw*0.46,by-bh*0.5,7*scale,bh*0.5);
        ell(ctx,bx+bw*0.5,by-bh*0.72,bw*0.34,bh*0.42,col);ell(ctx,bx+bw*0.28,by-bh*0.55,bw*0.24,bh*0.3,col);ell(ctx,bx+bw*0.72,by-bh*0.55,bw*0.24,bh*0.3,col);}
      else{ // town / casino / blocks
        ctx.fillRect(bx+6,by-bh,bw-14,bh);
        ctx.beginPath();ctx.moveTo(bx+2,by-bh);ctx.lineTo(bx+bw/2,by-bh-20*scale);ctx.lineTo(bx+bw-4,by-bh);ctx.closePath();ctx.fill();
        ctx.save();ctx.fillStyle=zone.night?'rgba(255,214,120,.9)':'rgba(255,255,255,.35)';
        for(let wy=0;wy<3;wy++)for(let wx=0;wx<3;wx++)if((i+wx+wy)%2===0)
          ctx.fillRect(bx+16+wx*26*scale,by-bh+14+wy*24*scale,10*scale,13*scale);
        ctx.restore();
      }
    }
  }
  function drawFloorPattern(ctx,W,H,fy,zone,camX){
    ctx.save();ctx.beginPath();ctx.rect(0,fy,W,H-fy);ctx.clip();
    const pat=zone.floorPat||'tiles';
    if(pat==='board'){ // checker board
      const cw=64,ch=30,ox=-((camX*0.8)%(cw*2));
      for(let r=0;r<9;r++)for(let c=-1;c<W/cw+1;c++){
        ctx.fillStyle=(r+c)%2?'rgba(255,255,255,.13)':'rgba(20,10,50,.13)';
        ctx.fillRect(ox+c*cw,fy+r*ch,cw,ch);}
    }else if(pat==='planks'){
      ctx.strokeStyle='rgba(60,32,10,.35)';ctx.lineWidth=2;
      for(let y=fy+16;y<H;y+=26){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
      for(let i=0;i<26;i++){const x=((i*149-camX*0.8)%(W+80)+(W+80))%(W+80)-40;
        ctx.beginPath();ctx.moveTo(x,fy+((i*37)%(H-fy)));ctx.lineTo(x,fy+((i*37)%(H-fy))+26);ctx.stroke();}
    }else if(pat==='cobble'){
      ctx.strokeStyle='rgba(10,8,30,.35)';ctx.lineWidth=2;
      for(let r=0;r<7;r++)for(let c=-1;c<16;c++){
        ctx.beginPath();ctx.ellipse(c*72+((r%2)*36)-((camX*0.8)%72),fy+18+r*32,34,15,0,0,TAU);ctx.stroke();}
    }else if(pat==='grid'){
      ctx.strokeStyle='rgba(255,255,255,.20)';ctx.lineWidth=2;
      for(let x=-((camX*0.8)%56);x<W;x+=56){ctx.beginPath();ctx.moveTo(x,fy);ctx.lineTo(x-40,H);ctx.stroke();}
      for(let y=fy+12;y<H;y+=30){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    }else{ // confetti dots
      const cols=['rgba(255,89,100,.4)','rgba(255,231,76,.4)','rgba(53,167,255,.4)','rgba(107,241,120,.4)'];
      for(let i=0;i<70;i++){const x=((i*131.7-camX*0.8)%(W+30)+(W+30))%(W+30)-15,y=fy+((i*61.3)%(H-fy));
        ctx.fillStyle=cols[i%4];ctx.save();ctx.translate(x,y);ctx.rotate(i);ctx.fillRect(-4,-1.6,8,3.2);ctx.restore();}
    }
    ctx.restore();
  }
  /* themed foreground props along arena edge */
  function prop(ctx,x,y,s,kind,t){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.lineJoin='round';
    if(kind==='lantern'){ctx.strokeStyle='rgba(34,28,53,.7)';ctx.beginPath();ctx.moveTo(0,-64);ctx.lineTo(0,-34);ctx.stroke();
      const sway=Math.sin(t*1.7+x)*0.06;ctx.rotate(sway);
      const g=ctx.createRadialGradient(0,-18,2,0,-18,30);g.addColorStop(0,'rgba(255,190,90,.75)');g.addColorStop(1,'rgba(255,190,90,0)');
      ctx.fillStyle=g;ctx.fillRect(-32,-50,64,64);
      ctx.fillStyle='#ff5964';ctx.strokeStyle=INK;ctx.beginPath();ctx.ellipse(0,-18,13,15,0,0,TAU);ctx.fill();ctx.stroke();
      ctx.strokeStyle='rgba(120,20,30,.6)';[-7,0,7].forEach(dx=>{ctx.beginPath();ctx.ellipse(dx*0.4,-18,Math.abs(dx)+2,15,0,0,TAU);ctx.stroke();});
      ctx.fillStyle='#ffd23f';ctx.fillRect(-6,-35,12,4);ctx.fillRect(-6,-5,12,4);}
    else if(kind==='dice'){ctx.rotate(-0.12);ctx.fillStyle='#fffaf0';rr(ctx,-17,-34,34,34,7);ctx.fill();ctx.stroke();
      ctx.fillStyle='#e63946';[[-8,-26],[8,-10],[-8,-10],[8,-26],[0,-18]].forEach(([dx,dy])=>{ctx.beginPath();ctx.arc(dx,dy,3.6,0,TAU);ctx.fill();});}
    else if(kind==='coin'){const bobY=Math.sin(t*2.4+x)*3;ctx.translate(0,bobY);
      const g=ctx.createRadialGradient(-4,-24,2,0,-18,20);g.addColorStop(0,'#ffe98a');g.addColorStop(1,'#e8a812');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,-18,15,17,0,0,TAU);ctx.fill();ctx.stroke();
      ctx.strokeStyle='#b8860b';ctx.beginPath();ctx.ellipse(0,-18,10.5,12.5,0,0,TAU);ctx.stroke();
      ctx.fillStyle='#b8860b';ctx.font='900 15px system-ui';ctx.textAlign='center';ctx.fillText('$',0,-13);}
    else if(kind==='block'){ctx.fillStyle='#35a7ff';rr(ctx,-17,-34,34,34,5);ctx.fill();ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.35)';rr(ctx,-17,-34,34,11,5);ctx.fill();
      ctx.fillStyle='#fff';ctx.font='900 19px system-ui';ctx.textAlign='center';ctx.fillText('?',0,-11);}
    else if(kind==='lamp'){ctx.fillStyle='#2c2742';ctx.fillRect(-2.4,-58,4.8,58);rr(ctx,-9,-4,18,5,2);ctx.fill();
      const g=ctx.createRadialGradient(0,-64,2,0,-64,44);g.addColorStop(0,'rgba(255,214,130,.8)');g.addColorStop(1,'rgba(255,214,130,0)');
      ctx.fillStyle=g;ctx.fillRect(-46,-110,92,92);
      ctx.fillStyle='#ffd98a';ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(-8,-58);ctx.lineTo(8,-58);ctx.lineTo(5.4,-74);ctx.lineTo(-5.4,-74);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle='#2c2742';ctx.beginPath();ctx.moveTo(-10,-74);ctx.lineTo(0,-82);ctx.lineTo(10,-74);ctx.closePath();ctx.fill();}
    else if(kind==='banner'){ctx.fillStyle='#6b4226';ctx.fillRect(-2,-72,4,72);
      const cols=['#ff5964','#ffe74c','#35a7ff','#6bf178'];
      for(let i=0;i<4;i++){ctx.fillStyle=cols[i];const fx=i*17,wave=Math.sin(t*3+i+x)*2.4;
        ctx.beginPath();ctx.moveTo(fx,-70);ctx.lineTo(fx+16,-68+wave);ctx.lineTo(fx+8,-56+wave);ctx.closePath();ctx.fill();ctx.stroke();}}
    else if(kind==='tree'){ctx.fillStyle='#6b4226';ctx.fillRect(-4,-30,8,30);
      ell(ctx,0,-48,24,22,'#3d9970');ctx.strokeStyle=INK;ctx.stroke();
      ell(ctx,-16,-36,15,13,'#2f7d5c');ell(ctx,16,-36,15,13,'#48b183');
      ctx.fillStyle='#ff8fab';[[-10,-52],[8,-44],[0,-60]].forEach(([dx,dy])=>{ctx.beginPath();ctx.arc(dx,dy,3.4,0,TAU);ctx.fill();});}
    ctx.restore();
  }
  return{figure,background,prop,rr,ell,star,shade,
    setTint(c){assetTint=c;},getTint(){return assetTint;}};
})();
try{window.GameSprites.__cfg=CFG;}catch(e){}
})();
