/* ============================================================================
 * 028-flora-stick-sprites.v2.js — [028] 플로라 스틱 ULTRA v2.0 코드 아트 모듈
 * 「시든 유리 온실의 마지막 씨앗」 · 원본: games/028-flora-stick-v2.html
 *   v1.0 assets/code/028-flora-stick-sprites.js 는 그대로 보존(덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D · 수채 종이 질감 · 잉크 붓선 · 외부 이미지 0):
 *   · 초상화 6인(플로라·해솔·모슬·가시온·갈바람·설련) × 감정 11종
 *     (normal·happy·smile·calm·cry·surprise·scared·tired·sad·determined·angry)
 *   · 주인공 플로라(stick) · 식물 적 5종(bud·vine·beetle·moth·thorn) · 파수꾼 보스 4종(drawBoss z=0..3)
 *   · 배경 4계절 온실(drawZoneBG: 새싹 안개·한낮 장미·황혼 억새·달빛 유리돔) + 스토리 배경(drawStoryBG)·타이틀 BG
 *   · 씨앗 4종·정령·유물·도감 아트·마법진·양피지 · GameSprites
 *   · 팔레트/필터 스위처: none · neon · sepia · mono · ink · sunset
 * 사용: <script src="../code/028-flora-stick-sprites.v2.js"></script> → window.FloraStickSpritesV2
 *   예) FloraStickSpritesV2.drawZoneBG(ctx, t, dt, 0); FloraStickSpritesV2.stick(ctx, p, t);
 *       FloraStickSpritesV2.drawPortrait(ctx, 'flora', 'determined', 195, 330, 2.3, t);
 *       FloraStickSpritesV2.setFilter('sunset'); FloraStickSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/028-flora-stick-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
  /* 원본의 세이브 상태 참조(S.seed)는 독립 모듈에서 기본 씨앗으로 고정 */
  var S = { seed: 'pea' };
const W=390,H=800;
let DPR=1;
const SEEDS=[
  {k:'pea',  name:'완두 씨앗', dmg:2, rate:0.20, spd:440, col:'#8fd35e', pet:'#d7f5a8', pierce:0, splash:0,  txt:'빠르고 가벼운 기본 씨앗 · 연사'},
  {k:'rose', name:'장미 씨앗', dmg:4, rate:0.33, spd:420, col:'#ff5d8f', pet:'#ffc2d4', pierce:1, splash:0,  txt:'가시가 달려 적 하나를 꿰뚫는다'},
  {k:'pine', name:'솔방울',   dmg:8, rate:0.56, spd:370, col:'#c79a5b', pet:'#e8c98f', pierce:0, splash:52, txt:'명중하면 송진이 터져 주변을 휩쓴다'},
  {k:'lotus',name:'연꽃 씨앗',dmg:5, rate:0.26, spd:400, col:'#ff9fd6', pet:'#ffe0f4', pierce:2, splash:0,  txt:'연잎을 뚫고 최대 3체를 꿰뚫는 달빛'}
];
const SEED_ORDER=['pea','rose','pine','lotus'];
const ZONES=[
 {id:'spring', name:'1구역 · 새싹 안개 온실', short:'새싹 안개', season:'봄',
  bossTitle:'봄의 파수꾼', boss:'모슬', bossFull:'싹눈 파수꾼 · 모슬', relic:'이슬 맺힌 잎눈', unlock:'rose', unlockName:'장미 씨앗',
  pal:{sky1:'#e9f2df', sky2:'#bcd9bf', sky3:'#8fb79a', glass:'#f7fbf0', frame:'#4f6b55', frame2:'#6f8f73', floor1:'#93ad7d', floor2:'#5c7a5c',
       light:'#fff8d2', accent:'#6fae52', accent2:'#c9e79a', dark:'#22331f', fog:'#d9ead9', pet:'#dff3c4'}},
 {id:'summer', name:'2구역 · 한낮 장미 회랑', short:'한낮 장미', season:'여름',
  bossTitle:'여름의 파수꾼', boss:'가시온', bossFull:'가시 파수꾼 · 가시온', relic:'가시 왕관의 꽃잎', unlock:'pine', unlockName:'솔방울',
  pal:{sky1:'#fff0d4', sky2:'#f9c2a8', sky3:'#e08a86', glass:'#fff7e6', frame:'#7a4a45', frame2:'#9a6257', floor1:'#c99173', floor2:'#84504c',
       light:'#fff0b0', accent:'#ff5d8f', accent2:'#ffb4c8', dark:'#3a1d20', fog:'#ffe3cf', pet:'#ffc6d6'}},
 {id:'autumn', name:'3구역 · 황혼 억새 구릉', short:'황혼 억새', season:'가을',
  bossTitle:'가을의 파수꾼', boss:'갈바람', bossFull:'갈대 파수꾼 · 갈바람', relic:'억새의 깃털', unlock:'lotus', unlockName:'연꽃 씨앗',
  pal:{sky1:'#f8d08e', sky2:'#c97f7e', sky3:'#71457a', glass:'#ffe9c2', frame:'#54344f', frame2:'#76506a', floor1:'#a97a58', floor2:'#5b3f58',
       light:'#ffcf7a', accent:'#ff9a4d', accent2:'#ffd9a0', dark:'#2c1a2e', fog:'#e9b98f', pet:'#ffe0b0'}},
 {id:'winter', name:'4구역 · 달빛 유리 돔', short:'달빛 유리돔', season:'겨울',
  bossTitle:'겨울의 파수꾼', boss:'설련', bossFull:'빙련 파수꾼 · 설련', relic:'달빛 연잎', unlock:null, unlockName:null,
  pal:{sky1:'#1c3058', sky2:'#122046', sky3:'#0a1430', glass:'#cfe8ff', frame:'#3a5482', frame2:'#5878a8', floor1:'#2c4370', floor2:'#131e3c',
       light:'#bfe6ff', accent:'#7ad0ff', accent2:'#d6efff', dark:'#081024', fog:'#a9c8ef', pet:'#dff2ff'}}
];
const ENEMY_T={
 bud:   {hp:5,  spd:48, r:13, name:'싹령',      dmg:1, col:'#8fbf6a'},
 vine:  {hp:10, spd:34, r:15, name:'덩굴뱀',    dmg:1, col:'#3f7a4e'},
 beetle:{hp:8,  spd:78, r:12, name:'송진 갑충', dmg:1, col:'#b07a3c'},
 moth:  {hp:6,  spd:60, r:12, name:'꽃가루 나방',dmg:1, col:'#a48ad0'},
 thorn: {hp:4,  spd:150,r:10, name:'가시싹',    dmg:1, col:'#8fc7e8'}
};
const ZONE_MIX=[
 {bud:0.68, vine:0.32},
 {bud:0.42, vine:0.20, beetle:0.38},
 {bud:0.26, vine:0.16, beetle:0.26, moth:0.32},
 {bud:0.16, vine:0.12, beetle:0.22, moth:0.24, thorn:0.26}
];
const WHO={
 flora:{name:'플로라', col:'#3c8a4c'},
 haesol:{name:'해솔', col:'#8a6a3a'},
 mosul:{name:'모슬', col:'#4f9a5a'},
 gasion:{name:'가시온', col:'#c2456e'},
 galbaram:{name:'갈바람', col:'#b86a2c'},
 seollyeon:{name:'설련', col:'#4a8cc4'}
};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const lerp=(a,b,t)=>a+(b-a)*t;
const TAU=Math.PI*2;
function hexA(hex,a){
  const h=hex.replace('#',''); const n=h.length===3? h.split('').map(c=>c+c).join(''):h;
  const r=parseInt(n.slice(0,2),16), g2=parseInt(n.slice(2,4),16), b=parseInt(n.slice(4,6),16);
  return 'rgba('+r+','+g2+','+b+','+a+')';
}
function mix(c1,c2,t){
  const p=h=>{ const s=h.replace('#',''); return [parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]; };
  const a=p(c1), b=p(c2);
  return 'rgb('+Math.round(lerp(a[0],b[0],t))+','+Math.round(lerp(a[1],b[1],t))+','+Math.round(lerp(a[2],b[2],t))+')';
}
function rrect(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function wrapLines(c,text,maxW){
  const lines=[];
  for(const para of String(text).split('\n')){
    let line='';
    for(const ch of para){
      const test=line+ch;
      if(line && c.measureText(test).width>maxW){
        if('.,!?…~」』)▶'.includes(ch)){ lines.push(test); line=''; }
        else { lines.push(line); line=ch; }
      } else line=test;
    }
    lines.push(line);
  }
  return lines;
}
function mkCv(){
  const c=document.createElement('canvas'); c.width=Math.round(W*DPR); c.height=Math.round(H*DPR);
  const x=c.getContext('2d'); x.scale(DPR,DPR); return {cv:c, c:x};
}
function srnd(seed){ let s=seed>>>0||1; return function(){ s^=s<<13; s^=s>>>17; s^=s<<5; return ((s>>>0)%10000)/10000; }; }
function wblob(c,x,y,rx,ry,col,a,seed,rot){
  const R=srnd(seed||7); c.save(); c.translate(x,y); c.rotate(rot||0);
  c.globalAlpha=a; c.fillStyle=col; c.beginPath();
  const n=14;
  for(let i=0;i<=n;i++){ const ang=i/n*TAU, rr=0.78+0.34*R(); const px=Math.cos(ang)*rx*rr, py=Math.sin(ang)*ry*rr; if(i===0) c.moveTo(px,py); else c.lineTo(px,py); }
  c.closePath(); c.fill(); c.restore();
}
function lin(c,x0,y0,x1,y1,stops){ const gr=c.createLinearGradient(x0,y0,x1,y1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function rad(c,x0,y0,r0,x1,y1,r1,stops){ const gr=c.createRadialGradient(x0,y0,r0,x1,y1,r1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }

/* 수채 종이 그레인 (1회 생성, 곱하기 합성으로 배경 캐시에 굽는다) */
let paperCv=null;
function getPaper(){
  if(paperCv) return paperCv;
  const o=mkCv(), c=o.c, R=srnd(20261230);
  c.clearRect(0,0,W,H);
  // 섬유·반점
  for(let i=0;i<2600;i++){
    const x=R()*W, y=R()*H, r=0.4+R()*1.5;
    c.fillStyle=R()<0.55?'rgba(60,48,30,'+(0.035+R()*0.06)+')':'rgba(255,250,235,'+(0.05+R()*0.08)+')';
    c.beginPath(); c.arc(x,y,r,0,TAU); c.fill();
  }
  for(let i=0;i<160;i++){
    const x=R()*W, y=R()*H, len=6+R()*22, ang=R()*TAU;
    c.strokeStyle=R()<0.5?'rgba(70,55,35,0.05)':'rgba(255,252,240,0.08)';
    c.lineWidth=0.6+R(); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+Math.cos(ang)*len*0.5+R()*4,y+Math.sin(ang)*len*0.5,x+Math.cos(ang)*len,y+Math.sin(ang)*len); c.stroke();
  }
  // 큰 번짐 얼룩 (종이 물얼룩)
  for(let i=0;i<9;i++){
    wblob(c,R()*W,R()*H,40+R()*70,40+R()*70,'#6d5a3a',0.028+R()*0.02,(i+1)*911,R()*TAU);
  }
  for(let i=0;i<6;i++){
    wblob(c,R()*W,R()*H,50+R()*80,50+R()*80,'#fffbe8',0.05+R()*0.03,(i+1)*577,R()*TAU);
  }
  // 모서리 눌린 섬유
  for(let i=0;i<40;i++){
    const x=R()*W, y=R()*H, r=8+R()*26;
    c.strokeStyle='rgba(255,252,240,0.07)'; c.lineWidth=0.8; c.beginPath(); c.arc(x,y,r,R()*TAU,R()*TAU+0.8); c.stroke();
  }
  paperCv=o.cv; return paperCv;
}

/* 비네트 캐시 */
let vigCv=null;
function getVignette(){
  if(vigCv) return vigCv;
  const o=mkCv(), c=o.c;
  const gr=c.createRadialGradient(W/2,H*0.46,H*0.24,W/2,H*0.5,H*0.72);
  gr.addColorStop(0,'rgba(10,14,10,0)'); gr.addColorStop(0.62,'rgba(10,14,10,0.08)'); gr.addColorStop(1,'rgba(8,10,8,0.58)');
  c.fillStyle=gr; c.fillRect(0,0,W,H);
  vigCv=o.cv; return vigCv;
}

/* ---------- 온실 배경 캐시 ---------- */
const bgCache={};
function getBG(z){
  if(bgCache[z] && bgCache[z].dpr===DPR) return bgCache[z].cv;
  const o=mkCv(); buildZoneBG(o.c,z);
  bgCache[z]={cv:o.cv,dpr:DPR}; return o.cv;
}
function buildZoneBG(c,z){
  const P=ZONES[z].pal, R=srnd(1000+z*77);
  // 1) 하늘·유리 너머 빛
  c.fillStyle=lin(c,0,0,0,620,[[0,P.sky1],[0.5,P.sky2],[1,P.sky3]]);
  c.fillRect(0,0,W,640);
  // 2) 천체/태양
  c.save(); c.globalCompositeOperation='lighter';
  const sunX = z===3? 258 : (z===2? 250 : 195), sunY = z===3? 150 : (z===2? 400 : 180);
  c.fillStyle=rad(c,sunX,sunY,4,sunX,sunY,z===3?90:150,[[0,hexA(P.light,0.95)],[0.25,hexA(P.light,0.55)],[1,hexA(P.light,0)]]);
  c.beginPath(); c.arc(sunX,sunY,z===3?100:165,0,TAU); c.fill();
  if(z===3){ c.fillStyle=hexA('#e8f4ff',0.95); c.beginPath(); c.arc(sunX,sunY,34,0,TAU); c.fill(); c.fillStyle=hexA(P.sky2,0.55); c.beginPath(); c.arc(sunX-12,sunY-8,7,0,TAU); c.arc(sunX+10,sunY+9,5,0,TAU); c.fill(); }
  c.restore();
  if(z===3){ // 별
    for(let i=0;i<70;i++){ const x=R()*W,y=R()*360,r=0.5+R()*1.3; c.fillStyle='rgba(230,244,255,'+(0.3+R()*0.6)+')'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); }
  }
  // 3) 원경 유리 아치 (다층)
  function arch(cx, baseY, halfW, topY, fill, stroke, lw, ribs){
    c.beginPath(); c.moveTo(cx-halfW,baseY); c.lineTo(cx-halfW,topY+halfW*0.62);
    c.quadraticCurveTo(cx-halfW,topY,cx,topY); c.quadraticCurveTo(cx+halfW,topY,cx+halfW,topY+halfW*0.62);
    c.lineTo(cx+halfW,baseY); c.closePath();
    if(fill){ c.fillStyle=fill; c.fill(); }
    if(stroke){ c.strokeStyle=stroke; c.lineWidth=lw||2; c.stroke(); }
    if(ribs){
      c.strokeStyle=hexA(P.frame2,0.45); c.lineWidth=1.2;
      for(const k of [-0.5,-0.18,0.18,0.5]){ c.beginPath(); c.moveTo(cx+k*halfW,baseY); c.lineTo(cx+k*halfW,topY+halfW*0.35); c.stroke(); }
      for(const yy of [topY+halfW*0.42, topY+halfW*0.82]){ c.beginPath(); c.moveTo(cx-halfW,yy); c.lineTo(cx+halfW,yy); c.stroke(); }
      c.beginPath(); c.arc(cx,topY+halfW*0.62,halfW*0.62,Math.PI*1.05,Math.PI*1.95); c.stroke();
    }
  }
  // 원경 아치 3개 (중앙 + 좌우)
  arch(195, 610, 148, 58, hexA(P.glass,0.30), hexA(P.frame2,0.55), 2.2, true);
  arch(40, 600, 84, 190, hexA(P.glass,0.20), hexA(P.frame2,0.42), 1.8, true);
  arch(352, 600, 84, 190, hexA(P.glass,0.20), hexA(P.frame2,0.42), 1.8, true);
  // 4) 중경 – 안개/잿빛 공기층
  c.fillStyle=lin(c,0,300,0,620,[[0,hexA(P.fog,0)],[0.55,hexA(P.fog,0.28)],[1,hexA(P.fog,0.05)]]);
  c.fillRect(0,300,W,340);
  // 5) 철제 기둥·빔
  for(const side of [0,1]){
    const x=side? W-26:0;
    c.fillStyle=lin(c,x,0,x+26,0,[[0,hexA(P.frame,0.92)],[0.5,hexA(P.frame2,0.85)],[1,hexA(P.frame,0.95)]]);
    c.fillRect(x,0,26,640);
    c.fillStyle=hexA(P.dark,0.28); c.fillRect(side?x:x+20,0,6,640);
    c.strokeStyle=hexA(P.dark,0.5); c.lineWidth=1.5; c.strokeRect(x+0.5,0,25,640);
    for(let ry=40;ry<640;ry+=64){ c.fillStyle=hexA(P.light,0.22); c.beginPath(); c.arc(side?x+13:x+13,ry,3,0,TAU); c.fill(); }
  }
  c.fillStyle=hexA(P.frame,0.92); c.fillRect(0,112,W,16);
  c.fillStyle=hexA(P.frame2,0.6); c.fillRect(0,114,W,4);
  c.strokeStyle=hexA(P.dark,0.55); c.lineWidth=1.5; c.beginPath(); c.moveTo(0,128); c.lineTo(W,128); c.stroke();
  // 아치 리브 (지붕 골조)
  c.strokeStyle=hexA(P.frame,0.85); c.lineWidth=5;
  c.beginPath(); c.moveTo(26,128); c.quadraticCurveTo(52,26,195,26); c.quadraticCurveTo(338,26,364,128); c.stroke();
  c.strokeStyle=hexA(P.frame2,0.65); c.lineWidth=2;
  c.beginPath(); c.moveTo(26,142); c.quadraticCurveTo(60,48,195,48); c.quadraticCurveTo(330,48,364,142); c.stroke();
  c.strokeStyle=hexA(P.frame,0.5); c.lineWidth=2.2;
  for(const xx of [90,140,195,250,300]){ c.beginPath(); c.moveTo(xx,32); c.lineTo(xx,118); c.stroke(); }
  // 6) 매달린 덩굴 (정적)
  for(let i=0;i<11;i++){
    const hx=30+R()*(W-60), hy=128, len=50+R()*110, bend=(R()-0.5)*36;
    c.strokeStyle=hexA(P.dark,0.62); c.lineWidth=1.6+R()*1.2;
    c.beginPath(); c.moveTo(hx,hy); c.quadraticCurveTo(hx+bend,hy+len*0.55,hx+bend*0.3,hy+len); c.stroke();
    for(let k=0;k<5;k++){
      const tt=0.2+k*0.17, lx=hx+bend*tt*1.2, ly=hy+len*tt;
      wblob(c,lx+((k%2)?7:-7),ly,6+R()*3,4+R()*2,k%2?P.accent:P.accent2,0.55,(i*17+k)*33,(k%2?0.5:-0.5));
    }
  }
  // 7) 바닥 (원근 타일)
  c.fillStyle=lin(c,0,520,0,800,[[0,P.floor1],[0.5,mix(P.floor1,P.floor2,0.55)],[1,P.floor2]]);
  c.fillRect(0,540,W,260);
  // 바닥 반사광
  c.save(); c.globalCompositeOperation='lighter';
  c.fillStyle=rad(c,195,600,10,195,610,230,[[0,hexA(P.light,0.34)],[0.5,hexA(P.light,0.12)],[1,hexA(P.light,0)]]);
  c.fillRect(0,500,W,300); c.restore();
  c.strokeStyle=hexA(P.dark,0.22); c.lineWidth=1.4;
  for(let i=-6;i<=6;i++){ c.beginPath(); c.moveTo(195+i*14,540); c.lineTo(195+i*78,800); c.stroke(); }
  for(const yy of [566,610,672,748]){ const k=(yy-540)/260; c.beginPath(); c.moveTo(0,yy); c.lineTo(W,yy); c.stroke(); }
  // 8) 화단·식생 (계절별)
  function bed(x,y,rx,ry,seed){
    wblob(c,x,y,rx,ry,hexA(P.dark,0.5),0.55,seed||3);
    wblob(c,x-4,y-6,rx*0.85,ry*0.8,P.accent,0.35,(seed||3)+7);
  }
  bed(46,568,58,24,11); bed(344,572,58,24,23); bed(112,548,46,18,31); bed(282,548,46,18,41);
  if(z===0){ // 새싹·작은 흰꽃
    for(let i=0;i<26;i++){ const x=14+R()*362, y=545+R()*70; const h=8+R()*14;
      c.strokeStyle=hexA('#2f5a34',0.7); c.lineWidth=1.6; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+3,y-h*0.6,x+1,y-h); c.stroke();
      wblob(c,x-4,y-h*0.75,4.5,2.4,'#7fc05a',0.85,i*13,0.5); wblob(c,x+5,y-h*0.9,4.5,2.4,'#a8dd7e',0.85,i*19,-0.5);
    }
    for(let i=0;i<12;i++){ const x=20+R()*350,y=552+R()*60; c.fillStyle=hexA('#fffbe8',0.85); for(let k=0;k<5;k++){ c.beginPath(); c.arc(x+Math.cos(k/5*TAU)*3,y+Math.sin(k/5*TAU)*3,1.8,0,TAU); c.fill(); } c.fillStyle=hexA('#f2d06a',0.95); c.beginPath(); c.arc(x,y,1.6,0,TAU); c.fill(); }
  } else if(z===1){ // 장미 덤불
    for(let i=0;i<22;i++){ const x=12+R()*366, y=540+R()*78;
      wblob(c,x+((i%2)?4:-4),y-6,11,8,'#3f7a4e',0.7,i*17,(i%3-1)*0.4);
      wblob(c,x,y-14,7,6,i%3? '#e9567f':'#ff89a8',0.85,i*29,0.2);
      c.strokeStyle=hexA('#5a2a34',0.6); c.lineWidth=1.2; c.beginPath(); c.arc(x,y-14,4.5,0.4,3.2); c.stroke();
    }
  } else if(z===2){ // 억새 이삭
    for(let i=0;i<26;i++){ const x=10+R()*370, y=548+R()*66, h=22+R()*26, lean=-8+R()*16;
      c.strokeStyle=hexA('#5a3a2a',0.65); c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+lean*0.4,y-h*0.6,x+lean,y-h); c.stroke();
      for(let k=0;k<4;k++){ wblob(c,x+lean*(0.6+k*0.1)+((k%2)?3:-3),y-h+k*4,6,3.2,k%2?'#f2d8a8':'#e2b87a',0.75,i*31+k,0.3); }
    }
  } else { // 연못·얼음 연꽃
    c.save(); c.globalCompositeOperation='lighter';
    c.fillStyle=rad(c,195,600,6,195,600,190,[[0,hexA('#9fe0ff',0.35)],[0.6,hexA('#5f9fd8',0.12)],[1,'rgba(0,0,0,0)']]);
    c.fillRect(0,520,W,220); c.restore();
    for(let i=0;i<9;i++){ const x=40+R()*310, y=566+R()*54, r=9+R()*10;
      for(let k=0;k<7;k++){ wblob(c,x+Math.cos(k/7*TAU)*r*0.7,y+Math.sin(k/7*TAU)*r*0.42,7,3.6,k%2?'#bfe9ff':'#8fd0f5',0.55,i*13+k,k/7*TAU); }
      c.fillStyle=hexA('#e9f8ff',0.9); c.beginPath(); c.arc(x,y,2.2,0,TAU); c.fill();
    }
  }
  // 9) 수채 번짐 얼룩(계절 색)
  for(let i=0;i<8;i++){ wblob(c,R()*W,180+R()*380,48+R()*80,42+R()*70,i%2?P.accent:P.accent2,0.06+R()*0.05,(i+3)*77,R()*TAU); }
  // 10) 종이 그레인 (곱하기)
  c.save(); c.globalCompositeOperation='multiply'; c.globalAlpha=0.85; c.drawImage(getPaper(),0,0,W,H); c.restore();
  // 11) 비네트
  c.drawImage(getVignette(),0,0,W,H);
}

/* ---------- 계절별 주변 입자 ---------- */
let amb=[], ambZ=-1;
function initAmb(z){
  ambZ=z; amb=[]; const R=srnd(500+z*13);
  const n = z===0? 26 : (z===1? 26 : (z===2? 30 : 34));
  for(let i=0;i<n;i++){
    const kind = z===0? (i%3===0?'mote':'mist') : z===1? (i%4===0?'mote':'petal') : z===2? (i%3===0?'petal':'fluff') : (i%3===0?'snow':'mote');
    amb.push({x:R()*W, y:R()*H, r:(kind==='mist'?30+R()*40:kind==='fluff'?3+R()*3:kind==='petal'?3+R()*3.5:1+R()*2.2),
      vx:(kind==='mist'? 6+R()*8 : kind==='fluff'? 18+R()*18 : kind==='snow'? -6+R()*12 : -8+R()*16),
      vy:(kind==='mist'? -2-R()*3 : kind==='petal'? 12+R()*16 : kind==='fluff'? -10-R()*12 : kind==='snow'? 14+R()*18 : -4+R()*8),
      ph:R()*TAU, sp:0.4+R()*1.2, kind:kind, a:0.25+R()*0.55 });
  }
}
function drawAmbient(c,t,dt,z){
  if(ambZ!==z) initAmb(z);
  const P=ZONES[z].pal;
  for(const p of amb){
    p.x+=p.vx*dt + Math.sin(t*p.sp+p.ph)*8*dt; p.y+=p.vy*dt;
    if(p.x<-50) p.x=W+40; if(p.x>W+50) p.x=-40; if(p.y<-50) p.y=H+40; if(p.y>H+50) p.y=-40;
    if(p.kind==='mist'){
      c.globalAlpha=p.a*0.22; c.fillStyle=P.fog; c.beginPath(); c.arc(p.x,p.y,p.r,0,TAU); c.fill();
    } else if(p.kind==='mote'){
      c.save(); c.globalCompositeOperation='lighter'; const tw=0.4+0.6*Math.abs(Math.sin(t*p.sp+p.ph));
      c.globalAlpha=p.a*tw; c.fillStyle=z===3?'#bfe6ff':P.light; c.beginPath(); c.arc(p.x,p.y,p.r*(0.8+tw*0.5),0,TAU); c.fill(); c.restore();
    } else if(p.kind==='petal'){
      c.save(); c.translate(p.x,p.y); c.rotate(t*0.8*(p.ph>3?-1:1)+p.ph); c.globalAlpha=p.a*0.9; c.fillStyle=z===2?'#ffd9a0':'#ffc6d6';
      c.beginPath(); c.ellipse(0,0,p.r*1.2,p.r*0.62,0,0,TAU); c.fill(); c.restore();
    } else if(p.kind==='fluff'){
      c.globalAlpha=p.a*0.85; c.strokeStyle='#f6e3bd'; c.lineWidth=1; c.beginPath(); c.moveTo(p.x,p.y); c.lineTo(p.x-3,p.y+7); c.stroke();
      c.fillStyle='rgba(250,236,205,0.8)'; c.beginPath(); c.arc(p.x,p.y,2.2,0,TAU); c.fill();
    } else if(p.kind==='snow'){
      c.globalAlpha=p.a*0.8; c.fillStyle='#e9f5ff'; c.beginPath(); c.arc(p.x,p.y,p.r,0,TAU); c.fill();
    }
  }
  c.globalAlpha=1;
}

/* ---------- 배경 드로잉 (캐시 + 고드레이 + 입자) ---------- */
function drawZoneBG(c,t,dt,z){
  const P=ZONES[z].pal;
  c.drawImage(getBG(z),0,0,W,H);
  // 빛내림 (가산 합성 · 5줄기)
  c.save(); c.globalCompositeOperation='lighter';
  const beamCol=P.light;
  for(let i=0;i<5;i++){
    const bx=86+i*52+Math.sin(t*0.23+i*1.7)*10;
    const topW=12+ (i%2)*6, botW=42+i*9;
    const sway=Math.sin(t*0.18+i*1.3)*22;
    const gx=c.createLinearGradient(bx,120,bx+sway-30,760);
    gx.addColorStop(0,hexA(beamCol,0.20)); gx.addColorStop(0.45,hexA(beamCol,0.085)); gx.addColorStop(1,hexA(beamCol,0));
    c.fillStyle=gx; c.beginPath();
    c.moveTo(bx-topW/2,120); c.lineTo(bx+topW/2,120); c.lineTo(bx+sway+botW/2,760); c.lineTo(bx+sway-botW/2,760); c.closePath(); c.fill();
  }
  // 중앙 반사광 호흡
  const pulse=0.07+0.035*Math.sin(t*0.9);
  c.fillStyle=rad(c,195,430,10,195,430,210,[[0,hexA(beamCol,pulse+0.08)],[0.6,hexA(beamCol,pulse)],[1,hexA(beamCol,0)]]);
  c.fillRect(0,180,W,520);
  c.restore();
  // 입자
  drawAmbient(c,t,dt,z);
}

/* ============================================================
   GameSprites — 잉크 붓선 캐릭터 · 꽃봉오리 씨앗 · 정령 · 파수꾼 · 초상화
   ============================================================ */
const INK='#161b13';
function ink(c,w,col){ c.lineWidth=w||3; c.strokeStyle=col||INK; c.lineCap='round'; c.lineJoin='round'; }
function leafShape(c,x,y,len,wid,ang,fill,stroke,lw){
  c.save(); c.translate(x,y); c.rotate(ang||0);
  c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(len*0.45,-wid,len,0); c.quadraticCurveTo(len*0.45,wid,0,0); c.closePath();
  if(fill){ c.fillStyle=fill; c.fill(); }
  if(stroke!==false){ ink(c,lw||2,stroke||INK); c.stroke(); }
  c.restore();
}
function glowDot(c,x,y,r,col,a){
  c.save(); c.globalCompositeOperation='lighter';
  c.fillStyle=rad(c,x,y,0,x,y,r,[[0,hexA(col,a==null?0.85:a)],[0.4,hexA(col,(a==null?0.85:a)*0.4)],[1,hexA(col,0)]]);
  c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); c.restore();
}

/* ---------- 얼굴 파츠 (초상화 공용) ---------- */
function drawEyes(c, emo, ey, spread, r, col){
  col=col||INK;
  for(const s of [-1,1]){
    const x=s*spread;
    if(emo==='happy'||emo==='smile'||emo==='calm'){
      ink(c,3.4,col); c.beginPath();
      const h = emo==='calm'? r*0.35 : r*0.62;
      c.moveTo(x-r*0.8,ey+1); c.quadraticCurveTo(x,ey-h*1.5,x+r*0.8,ey+1); c.stroke();
    } else if(emo==='cry'){
      ink(c,3.2,col); c.beginPath(); c.moveTo(x-r*0.75,ey+2); c.quadraticCurveTo(x,ey-r*0.7,x+r*0.75,ey+2); c.stroke();
      c.fillStyle='rgba(140,200,240,0.9)'; c.beginPath(); c.ellipse(x+s*2,ey+11,r*0.36,r*0.62,0,0,TAU); c.fill();
      c.strokeStyle='rgba(90,160,215,0.8)'; c.lineWidth=1.4; c.stroke();
    } else if(emo==='surprise'){
      c.fillStyle='#fbf7e7'; c.beginPath(); c.arc(x,ey,r*0.92,0,TAU); c.fill();
      ink(c,2.4,col); c.stroke();
      c.fillStyle=col; c.beginPath(); c.arc(x,ey,r*0.3,0,TAU); c.fill();
    } else if(emo==='scared'){
      c.fillStyle='#fbf7e7'; c.beginPath(); c.arc(x,ey,r*0.82,0,TAU); c.fill();
      ink(c,2.2,col); c.stroke();
      c.fillStyle=col; c.beginPath(); c.arc(x,ey+1,r*0.26,0,TAU); c.fill();
    } else if(emo==='tired'){
      c.fillStyle=col; c.beginPath(); c.ellipse(x,ey+2,r*0.55,r*0.42,0,0,TAU); c.fill();
      ink(c,2.8,col); c.beginPath(); c.moveTo(x-r*0.8,ey-1); c.lineTo(x+r*0.8,ey-1); c.stroke();
    } else {
      // normal / determined / angry / sad
      c.fillStyle=col; c.beginPath(); c.ellipse(x,ey+(emo==='sad'?2:0),r*0.58,r*(emo==='sad'?0.62:0.8),0,0,TAU); c.fill();
      c.fillStyle='rgba(255,255,255,0.92)'; c.beginPath(); c.arc(x-r*0.2,ey-r*0.3,r*0.2,0,TAU); c.fill();
      if(emo==='sad'){ ink(c,2.6,col); c.beginPath(); c.moveTo(x-r*0.8,ey-r*0.25); c.quadraticCurveTo(x,ey-r*0.05,x+r*0.8,ey-r*0.25); c.stroke(); }
      if(emo==='angry'||emo==='determined'){ ink(c,3,col); const k=emo==='angry'?1:0.6; c.beginPath(); c.moveTo(x+s*r*0.95,ey-r*0.95*k); c.lineTo(x-s*r*0.85,ey-r*1.55*k); c.stroke(); }
    }
  }
}
function drawBrows(c, emo, ey, spread, col, w, arch){
  col=col||INK;
  ink(c,w||3.2,col);
  for(const s of [-1,1]){
    const x=s*spread;
    if(emo==='angry'){ c.beginPath(); c.moveTo(x+s*10,ey-(arch||16)-7); c.lineTo(x-s*8,ey-(arch||16)+2); c.stroke(); }
    else if(emo==='determined'){ c.beginPath(); c.moveTo(x+s*10,ey-(arch||16)-5); c.lineTo(x-s*8,ey-(arch||16)); c.stroke(); }
    else if(emo==='sad'||emo==='cry'){ c.beginPath(); c.moveTo(x-s*8,ey-(arch||16)-7); c.lineTo(x+s*10,ey-(arch||16)-1); c.stroke(); }
    else if(emo==='surprise'||emo==='scared'){ c.beginPath(); c.moveTo(x-8,ey-(arch||16)-7); c.quadraticCurveTo(x,ey-(arch||16)-12,x+8,ey-(arch||16)-7); c.stroke(); }
    else if(emo==='tired'){ c.beginPath(); c.moveTo(x-9,ey-(arch||16)); c.lineTo(x+9,ey-(arch||16)-2); c.stroke(); }
    else if(emo!=='happy'&&emo!=='smile'&&emo!=='calm'){ c.beginPath(); c.moveTo(x-8,ey-(arch||16)-3); c.quadraticCurveTo(x,ey-(arch||16)-7,x+8,ey-(arch||16)-3); c.stroke(); }
  }
}
function drawMouth(c, emo, my, w, col, lw){
  col=col||INK; w=w||10;
  c.save(); c.lineCap='round'; c.lineJoin='round';
  if(emo==='happy'){
    c.fillStyle='#7a2f38'; c.beginPath(); c.moveTo(-w,my); c.quadraticCurveTo(0,my+w*1.15,w,my); c.closePath(); c.fill();
    ink(c,lw||2.6,col); c.stroke();
  } else if(emo==='smile'){ ink(c,(lw||2.8)+0.4,col); c.beginPath(); c.moveTo(-w,my-1); c.quadraticCurveTo(0,my+w*0.85,w,my-1); c.stroke(); }
  else if(emo==='surprise'){ c.fillStyle='#7a2f38'; c.beginPath(); c.ellipse(0,my+2,w*0.36,w*0.5,0,0,TAU); c.fill(); ink(c,2,col); c.stroke(); }
  else if(emo==='sad'||emo==='cry'){ ink(c,lw||2.8,col); c.beginPath(); c.moveTo(-w,my+w*0.4); c.quadraticCurveTo(0,my-w*0.45,w,my+w*0.4); c.stroke(); if(emo==='cry'){ c.fillStyle='#7a2f38'; c.beginPath(); c.moveTo(-w*0.7,my+w*0.25); c.quadraticCurveTo(0,my+w*0.95,w*0.7,my+w*0.25); c.quadraticCurveTo(0,my+w*0.1,-w*0.7,my+w*0.25); c.fill(); } }
  else if(emo==='angry'){ c.fillStyle='#7a2f38'; c.beginPath(); c.moveTo(-w,my+w*0.3); c.lineTo(w,my+w*0.3); c.quadraticCurveTo(0,my-w*0.55,-w,my+w*0.3); c.fill(); ink(c,2.4,col); c.stroke(); }
  else if(emo==='determined'){ ink(c,lw||3,col); c.beginPath(); c.moveTo(-w*0.8,my); c.quadraticCurveTo(0,my+w*0.35,w*0.9,my-w*0.2); c.stroke(); }
  else if(emo==='calm'){ ink(c,lw||2.4,col); c.beginPath(); c.moveTo(-w*0.55,my); c.quadraticCurveTo(0,my+w*0.4,w*0.55,my); c.stroke(); }
  else if(emo==='tired'){ ink(c,lw||2.4,col); c.beginPath(); c.moveTo(-w*0.7,my+w*0.1); c.quadraticCurveTo(0,my-w*0.15,w*0.7,my+w*0.15); c.stroke(); }
  else { ink(c,lw||2.8,col); c.beginPath(); c.moveTo(-w*0.7,my); c.quadraticCurveTo(0,my+w*0.55,w*0.7,my); c.stroke(); }
  c.restore();
}

/* ---------- 초상화: 플로라 ---------- */
function portraitFlora(c, emo, t){
  // 후광
  wblob(c,0,-4,128,124,'#e3f0d2',0.5,11,0);
  wblob(c,-20,6,108,106,'#bfe2a8',0.38,22,0.7);
  glowDot(c,0,-60,150,'#fff6cc',0.28);
  // 망토(잎사귀 망토)
  const sw=Math.sin(t*1.4)*3;
  leafShape(c,-86,86,78,34,-0.92,'#6aa85c',INK,3.6);
  leafShape(c,86,86,78,34,Math.PI+0.92,'#6aa85c',INK,3.6);
  leafShape(c,-58,104,74,36,-0.5,'#86c46e',INK,3.6);
  leafShape(c,58,104,74,36,Math.PI+0.5,'#86c46e',INK,3.6);
  // 몸통 망토
  c.beginPath(); c.moveTo(-52,50); c.quadraticCurveTo(-74,104+sw,-40,124);
  c.quadraticCurveTo(0,138+sw,40,124); c.quadraticCurveTo(74,104+sw,52,50);
  c.quadraticCurveTo(0,68,-52,50); c.closePath();
  c.fillStyle='#a6d98b'; c.fill(); ink(c,3.8); c.stroke();
  // 망토 잎맥
  ink(c,2,'#3f6f3a'); c.beginPath(); c.moveTo(0,66); c.lineTo(0,122); c.stroke();
  c.beginPath(); c.moveTo(0,90); c.lineTo(-22,108); c.moveTo(0,90); c.lineTo(22,108); c.stroke();
  // 목
  ink(c,3.4); c.beginPath(); c.moveTo(-9,40); c.lineTo(-8,58); c.moveTo(9,40); c.lineTo(8,58); c.stroke();
  // 머리
  c.fillStyle='#fbf7e6'; c.beginPath(); c.arc(0,0,46,0,TAU); c.fill(); ink(c,4.2); c.stroke();
  // 앞머리 잉크 붓선
  ink(c,4.2); c.beginPath(); c.moveTo(-40,-18); c.quadraticCurveTo(-24,-36,-2,-30); c.quadraticCurveTo(4,-22,10,-28); c.quadraticCurveTo(28,-36,40,-16); c.stroke();
  c.beginPath(); c.moveTo(-34,-12); c.quadraticCurveTo(-26,-22,-14,-20); c.stroke();
  c.beginPath(); c.moveTo(16,-22); c.quadraticCurveTo(28,-24,33,-12); c.stroke();
  // 새싹 머리 장식
  const sway=Math.sin(t*2.2)*0.16;
  c.save(); c.translate(2,-44);
  ink(c,4.4,'#3f7a3f'); c.beginPath(); c.moveTo(0,2); c.quadraticCurveTo(4,-16,10+sway*20,-24); c.stroke();
  leafShape(c,8,-22,30,10,-0.55+sway,'#7fc05a',INK,3);
  leafShape(c,6,-16,24,8,Math.PI+0.85+sway,'#a8dd7e',INK,3);
  c.restore();
  // 볼터치
  c.fillStyle='rgba(240,140,140,0.35)'; c.beginPath(); c.arc(-28,15,9,0,TAU); c.arc(28,15,9,0,TAU); c.fill();
  // 눈·입
  drawEyes(c,emo||'normal',2,18,7.6,INK);
  drawBrows(c,emo||'normal',2,18,INK,3.2,17);
  drawMouth(c,emo||'normal',24,9,INK,3);
  // 잉크 반점
  c.fillStyle='rgba(22,27,19,0.5)'; c.beginPath(); c.arc(34,-8,2,0,TAU); c.arc(-37,6,1.6,0,TAU); c.fill();
}

/* ---------- 초상화: 해솔 ---------- */
function portraitHaesol(c, emo, t){
  wblob(c,0,0,128,122,'#f3e2bd',0.5,31,0);
  wblob(c,18,10,108,104,'#e4c78f',0.35,42,0.5);
  glowDot(c,0,-40,150,'#ffe9b0',0.22);
  // 외투 어깨
  c.beginPath(); c.moveTo(-104,118); c.quadraticCurveTo(-96,74,-44,64); c.lineTo(44,64); c.quadraticCurveTo(96,74,104,118); c.closePath();
  c.fillStyle='#8a6d4a'; c.fill(); ink(c,4); c.stroke();
  c.beginPath(); c.moveTo(-30,66); c.lineTo(0,96); c.lineTo(30,66); ink(c,2.6,'#4f3c26'); c.stroke();
  // 목 스카프
  c.beginPath(); c.ellipse(0,62,50,18,0,0,TAU); c.fillStyle='#6f8a5c'; c.fill(); ink(c,3.4); c.stroke();
  ink(c,2,'#3f5233'); c.beginPath(); c.moveTo(-26,60); c.quadraticCurveTo(0,70,26,60); c.stroke();
  // 흰 머리 (옆·뒤)
  wblob(c,-52,8,20,26,'#f4f0e4',0.95,51,0.2); wblob(c,52,8,20,26,'#f4f0e4',0.95,52,-0.2);
  c.strokeStyle='#cfc9b8'; c.lineWidth=1.6;
  c.beginPath(); c.moveTo(-58,-8); c.quadraticCurveTo(-64,10,-58,26); c.moveTo(58,-8); c.quadraticCurveTo(64,10,58,26); c.stroke();
  // 얼굴
  c.fillStyle='#f2ddbd'; c.beginPath(); c.ellipse(0,2,45,51,0,0,TAU); c.fill(); ink(c,4); c.stroke();
  // 주름
  ink(c,2,'#a5875f'); c.beginPath(); c.moveTo(-22,-26); c.quadraticCurveTo(0,-32,22,-26); c.moveTo(-18,-18); c.quadraticCurveTo(0,-23,18,-18); c.stroke();
  c.beginPath(); c.moveTo(-30,20); c.quadraticCurveTo(-36,26,-31,32); c.moveTo(30,20); c.quadraticCurveTo(36,26,31,32); c.stroke();
  // 볼·잉크 자국
  c.fillStyle='rgba(232,150,130,0.32)'; c.beginPath(); c.arc(-28,24,9,0,TAU); c.arc(28,24,9,0,TAU); c.fill();
  c.fillStyle='rgba(40,40,60,0.45)'; c.beginPath(); c.arc(36,30,2.2,0,TAU); c.fill();
  // 안경
  ink(c,3.4); c.beginPath(); c.arc(-19,2,17,0,TAU); c.stroke(); c.beginPath(); c.arc(19,2,17,0,TAU); c.stroke();
  c.beginPath(); c.moveTo(-2,2); c.quadraticCurveTo(0,-2,2,2); c.moveTo(-36,0); c.lineTo(-47,-4); c.moveTo(36,0); c.lineTo(47,-4); c.stroke();
  c.strokeStyle='rgba(255,255,255,0.55)'; c.lineWidth=2; c.beginPath(); c.arc(-22,-3,8,Math.PI*1.05,Math.PI*1.5); c.stroke(); c.beginPath(); c.arc(16,-3,8,Math.PI*1.05,Math.PI*1.5); c.stroke();
  // 눈 (안경 안)
  drawEyes(c,emo||'smile',2,19,5.2,'#2a2418');
  // 흰 눈썹
  c.fillStyle='#f6f2e6'; c.strokeStyle=INK; c.lineWidth=2.6; c.lineCap='round';
  for(const s of [-1,1]){
    c.save(); c.translate(s*20,-20); c.rotate(s*(emo==='sad'||emo==='tired'?-0.18:(emo==='angry'||emo==='determined'?0.2:0.05)));
    c.beginPath(); c.ellipse(0,0,13,5,0,0,TAU); c.fill(); c.stroke(); c.restore();
  }
  // 코
  ink(c,2.6,'#8a6a4a'); c.beginPath(); c.moveTo(-2,10); c.quadraticCurveTo(2,18,-4,20); c.stroke();
  // 콧수염 · 수염
  wblob(c,-15,33,18,9,'#f6f2e6',0.98,61,0.25); wblob(c,15,33,18,9,'#f6f2e6',0.98,62,-0.25);
  ink(c,2.6); c.beginPath(); c.moveTo(-31,33); c.quadraticCurveTo(0,26,31,33); c.stroke();
  wblob(c,0,52,24,22,'#f4f0e4',0.96,63,0); ink(c,3); c.beginPath(); c.moveTo(-22,46); c.quadraticCurveTo(0,80,22,46); c.stroke();
  // 입 (수염 아래)
  if(emo==='happy'||emo==='smile'){ drawMouth(c,'smile',42,8,'#6a3a2a',2.8); } else if(emo==='tired'||emo==='sad'){ drawMouth(c,'sad',42,7,'#6a3a2a',2.6); } else { drawMouth(c,'normal',42,6,'#6a3a2a',2.6); }
  // 밀짚모자
  c.save(); c.translate(0,-40);
  c.beginPath(); c.ellipse(0,6,86,26,0,0,TAU); c.fillStyle='#dcb96e'; c.fill(); ink(c,4); c.stroke();
  c.beginPath(); c.moveTo(-44,4); c.quadraticCurveTo(-40,-44,0,-46); c.quadraticCurveTo(40,-44,44,4); c.quadraticCurveTo(0,18,-44,4); c.fillStyle='#e8c880'; c.fill(); ink(c,4); c.stroke();
  c.beginPath(); c.moveTo(-42,-4); c.quadraticCurveTo(0,8,42,-4); ink(c,7,'#6f8a5c'); c.stroke();
  ink(c,1.6,'#b8944a'); c.beginPath(); c.moveTo(-28,10); c.lineTo(-20,16); c.moveTo(18,12); c.lineTo(28,6); c.stroke();
  c.restore();
}

/* ---------- 초상화: 파수꾼 4종 ---------- */
function portraitMosul(c, emo, t){
  wblob(c,0,2,128,122,'#d6ebc2',0.5,71,0); wblob(c,-16,12,108,104,'#a9d39a',0.35,72,0.6);
  glowDot(c,0,-50,140,'#e9ffd0',0.22);
  // 고사리 뿔 (양쪽)
  for(const s of [-1,1]){
    c.save(); c.translate(s*20,-36); c.rotate(s*0.22); c.scale(s,1);
    ink(c,5,'#356b3a'); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(10,-52,44+Math.sin(t*1.5)*3,-84); c.stroke();
    for(let i=1;i<=7;i++){ const u=i/8, px=10*u*u*1.6+44*u*u*0.9, py=-84*u*u*0.6-40*u*0.4; leafShape(c,px,py,20-i*1.2,5.5,-0.5-i*0.06,'#86c46e',INK,2.2); leafShape(c,px,py,16-i,4.6,Math.PI+0.6+i*0.05,'#a8dd7e',INK,2); }
    c.restore();
  }
  // 어깨·몸
  c.beginPath(); c.moveTo(-70,122); c.quadraticCurveTo(-58,58,-20,44); c.lineTo(20,44); c.quadraticCurveTo(58,58,70,122); c.closePath(); c.fillStyle='#9fcf86'; c.fill(); ink(c,4); c.stroke();
  wblob(c,-36,96,26,20,'#6aa85c',0.8,73,0.4); wblob(c,38,98,26,20,'#6aa85c',0.8,74,-0.4); wblob(c,0,110,30,18,'#7fb86a',0.75,75,0);
  // 귀 (잎)
  leafShape(c,-40,-2,34,12,-2.85,'#8fc97a',INK,3.2); leafShape(c,40,-2,34,12,-0.29,'#8fc97a',INK,3.2);
  // 얼굴 (길쭉한 사슴)
  c.beginPath(); c.moveTo(0,-46); c.quadraticCurveTo(36,-42,36,-6); c.quadraticCurveTo(34,26,14,42); c.quadraticCurveTo(0,52,-14,42); c.quadraticCurveTo(-34,26,-36,-6); c.quadraticCurveTo(-36,-42,0,-46); c.closePath();
  c.fillStyle='#f6f0da'; c.fill(); ink(c,4.2); c.stroke();
  // 이마 무늬
  c.fillStyle='#a8d98c'; c.beginPath(); c.ellipse(0,-32,14,10,0,0,TAU); c.fill(); ink(c,2); c.stroke();
  // 볼터치·주둥이
  c.fillStyle='rgba(240,150,140,0.3)'; c.beginPath(); c.arc(-24,12,8,0,TAU); c.arc(24,12,8,0,TAU); c.fill();
  c.fillStyle='#2c3a26'; c.beginPath(); c.ellipse(0,34,8,5.5,0,0,TAU); c.fill();
  // 눈 (호박빛)
  for(const s of [-1,1]){
    const x=s*16, y=-6;
    if(emo==='calm'||emo==='smile'||emo==='happy'){ ink(c,3.4,'#2a2a18'); c.beginPath(); c.moveTo(x-8,y+1); c.quadraticCurveTo(x,y-6,x+8,y+1); c.stroke(); }
    else { glowDot(c,x,y,14,'#ffcf5a',0.6); c.fillStyle=emo==='angry'?'#a84a1a':'#d9902a'; c.beginPath(); c.ellipse(x,y,6.5,emo==='angry'?5:7,0,0,TAU); c.fill(); ink(c,2.4,'#2a2a18'); c.stroke(); c.fillStyle=INK; c.beginPath(); c.arc(x+(s*-1),y,2,0,TAU); c.fill(); }
    if(emo==='angry'){ ink(c,3.2,INK); c.beginPath(); c.moveTo(x+s*10,y-13); c.lineTo(x-s*8,y-8); c.stroke(); }
    else if(emo==='sad'||emo==='cry'){ ink(c,3,INK); c.beginPath(); c.moveTo(x-s*8,y-13); c.lineTo(x+s*10,y-8); c.stroke(); }
  }
  if(emo==='cry'){ c.fillStyle='rgba(140,200,240,0.9)'; c.beginPath(); c.ellipse(-18,10,3,6,0,0,TAU); c.fill(); }
  // 입
  if(emo==='angry'){ c.fillStyle='#5a2a2a'; c.beginPath(); c.moveTo(-10,24); c.lineTo(10,24); c.lineTo(0,32); c.closePath(); c.fill(); ink(c,2,INK); c.stroke(); }
  else drawMouth(c,emo==='smile'?'smile':emo==='calm'?'calm':emo==='sad'?'sad':'normal',23,8,'#3a3a2a',2.6);
  // 이끼 수염
  wblob(c,-26,40,12,14,'#6aa85c',0.8,76,0.3); wblob(c,26,40,12,14,'#6aa85c',0.8,77,-0.3);
}

function portraitGasion(c, emo, t){
  wblob(c,0,0,128,124,'#f7d3da',0.5,81,0); wblob(c,14,8,110,106,'#e59aae',0.34,82,0.5);
  glowDot(c,0,-20,150,'#ffd9e4',0.22);
  // 뒤 가시 왕관 (5개)
  for(let i=-2;i<=2;i++){
    const a=-Math.PI/2+i*0.36+Math.sin(t*1.2+i)*0.03;
    c.save(); c.rotate(a+Math.PI/2+ (i===0?0:0));
    c.beginPath(); c.moveTo(-11,10); c.quadraticCurveTo(-5,-52+(i===0?0:14), i*4,-96+Math.abs(i)*14); c.quadraticCurveTo(5,-50+(i===0?0:14),11,10); c.closePath();
    c.fillStyle=i===0?'#9c2f52':'#b84266'; c.fill(); ink(c,3.4,'#3a1422'); c.stroke();
    c.restore();
  }
  // 뒤꽃잎 2겹
  for(let ring=0;ring<2;ring++){
    const n=ring?7:8, rad2=ring?92:74;
    for(let i=0;i<n;i++){
      const a=i/n*TAU+(ring?0.22:0)+Math.sin(t*0.9+i)*0.02;
      c.save(); c.rotate(a);
      c.beginPath(); c.moveTo(0,-rad2*0.55); c.quadraticCurveTo(26,-rad2*0.82,0,-rad2); c.quadraticCurveTo(-26,-rad2*0.82,0,-rad2*0.55); c.closePath();
      c.fillStyle=ring? '#e2658a' : '#f29cb5'; c.fill(); ink(c,3.2,'#5a1f30'); c.stroke();
      c.restore();
    }
  }
  // 얼굴
  c.fillStyle='#fbeee2'; c.beginPath(); c.arc(0,-2,44,0,TAU); c.fill(); ink(c,4.2,'#3a1422'); c.stroke();
  // 장미 이마 무늬
  c.fillStyle='#c2456e'; c.beginPath(); c.arc(0,-34,6,0,TAU); c.fill();
  c.strokeStyle='#c2456e'; c.lineWidth=2.2; c.beginPath(); c.arc(0,-34,10,0.5,4.6); c.stroke();
  // 눈 (장밋빛)
  drawEyes(c,emo||'angry',2,17,7.4,'#3a1422');
  // 장미빛 눈동자 덧칠
  if(!['happy','smile','calm','cry'].includes(emo||'angry')){ c.fillStyle='rgba(210,70,110,0.85)'; for(const s of [-1,1]){ c.beginPath(); c.arc(s*17,2,4.4,0,TAU); c.fill(); } }
  drawBrows(c,emo||'angry',2,17,'#3a1422',3.4,18);
  c.fillStyle='rgba(240,140,150,0.3)'; c.beginPath(); c.arc(-27,16,8,0,TAU); c.arc(27,16,8,0,TAU); c.fill();
  drawMouth(c,emo||'angry',24,8,'#3a1422',2.8);
  // 볼 가시 자국
  ink(c,2,'#7a2740'); c.beginPath(); c.moveTo(-36,8); c.lineTo(-31,15); c.moveTo(36,8); c.lineTo(31,15); c.stroke();
}

function portraitGalbaram(c, emo, t){
  wblob(c,0,0,128,122,'#f6d8a8',0.5,91,0); wblob(c,-14,10,110,104,'#dba667',0.34,92,0.5);
  glowDot(c,0,-30,150,'#ffd98a',0.22);
  // 억새 깃 (어깨 양옆)
  for(const s of [-1,1]){
    for(let k=0;k<3;k++){
      const sway=Math.sin(t*1.3+k+s)*5;
      c.strokeStyle='#6a4a2a'; c.lineWidth=2.6; c.beginPath(); c.moveTo(s*54,100); c.quadraticCurveTo(s*(88+k*10),50+k*6,s*(100+k*12)+sway,4+k*10); c.stroke();
      wblob(c,s*(98+k*12)+sway,10+k*12,15,7,'#f4e0b8',0.85,93+k+s, s*0.5);
    }
  }
  // 망토 어깨
  c.beginPath(); c.moveTo(-92,122); c.quadraticCurveTo(-70,64,-30,54); c.lineTo(30,54); c.quadraticCurveTo(70,64,92,122); c.closePath();
  c.fillStyle='#b98f5e'; c.fill(); ink(c,4); c.stroke();
  // 누더기 패치·꿰맨 실
  ink(c,2,'#5a3d24'); c.beginPath(); c.moveTo(-46,72); c.lineTo(-34,96); c.moveTo(-34,72); c.lineTo(-46,96); c.moveTo(34,80); c.lineTo(48,104); c.moveTo(48,80); c.lineTo(34,104); c.stroke();
  c.beginPath(); c.moveTo(-8,58); c.lineTo(-4,118); c.stroke();
  // 헝겊 얼굴
  c.fillStyle='#e6c79a'; c.beginPath(); c.ellipse(0,0,44,48,0,0,TAU); c.fill(); ink(c,4.2); c.stroke();
  // 짚 머리카락
  ink(c,2.4,'#a67c3c'); for(const k of [-36,-24,-12,0,12,24,36]){ c.beginPath(); c.moveTo(k*0.9,-38); c.lineTo(k*1.05,-30+Math.abs(k)*0.08); c.stroke(); }
  // 단추 눈 (호박 등불)
  for(const s of [-1,1]){
    const x=s*17, y=-4;
    glowDot(c,x,y,17,'#ffbf4a',0.65);
    c.fillStyle='#3a2a14'; c.beginPath(); c.arc(x,y,8.5,0,TAU); c.fill(); ink(c,2.4,INK); c.stroke();
    if(emo==='calm'||emo==='smile'||emo==='happy'){ ink(c,2.8,'#ffd27a'); c.beginPath(); c.moveTo(x-5,y+1); c.quadraticCurveTo(x,y-4,x+5,y+1); c.stroke(); }
    else if(emo==='sad'||emo==='cry'){ ink(c,2.8,'#ffd27a'); c.beginPath(); c.moveTo(x-5,y-1); c.quadraticCurveTo(x,y+4,x+5,y-1); c.stroke(); }
    else { c.fillStyle='#ffcf5a'; c.beginPath(); c.arc(x,y,4,0,TAU); c.fill(); if(emo==='angry'){ ink(c,3,'#3a2a14'); c.beginPath(); c.moveTo(x+s*9,y-11); c.lineTo(x-s*7,y-7); c.stroke(); } }
  }
  // 바느질 입
  ink(c,2.8,'#3a2a14'); c.beginPath(); c.moveTo(-18,24); c.lineTo(18,24); c.stroke();
  for(let k=-12;k<=12;k+=8){ c.beginPath(); c.moveTo(k-3,19); c.lineTo(k+3,29); c.moveTo(k+3,19); c.lineTo(k-3,29); c.stroke(); }
  // 밀짚모자
  c.save(); c.translate(0,-44); c.rotate(-0.04+Math.sin(t*1.1)*0.015);
  c.beginPath(); c.ellipse(0,8,92,24,0,0,TAU); c.fillStyle='#cfa964'; c.fill(); ink(c,4); c.stroke();
  c.beginPath(); c.moveTo(-42,4); c.quadraticCurveTo(-36,-40,0,-42); c.quadraticCurveTo(36,-40,42,4); c.quadraticCurveTo(0,16,-42,4); c.fillStyle='#dcbb76'; c.fill(); ink(c,4); c.stroke();
  c.beginPath(); c.moveTo(-40,0); c.quadraticCurveTo(0,10,40,0); ink(c,6,'#8a4a2a'); c.stroke();
  c.restore();
}

function portraitSeollyeon(c, emo, t){
  wblob(c,0,0,128,124,'#cfe6fb',0.46,101,0); wblob(c,12,8,110,106,'#8fb9e6',0.32,102,0.5);
  glowDot(c,0,-20,155,'#d8f0ff',0.26);
  // 얼음 수정 왕관 (뒤)
  for(const [dx,h] of [[-34,74],[0,112],[34,74]]){
    c.beginPath(); c.moveTo(dx-13,-40); c.lineTo(dx,-40-h); c.lineTo(dx+13,-40); c.closePath();
    c.fillStyle='#d6eeff'; c.fill(); ink(c,3,'#2a4a6e'); c.stroke();
    c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=2; c.beginPath(); c.moveTo(dx-4,-48); c.lineTo(dx-1,-40-h*0.7); c.stroke();
  }
  // 겉꽃잎 (연꽃 · 9장)
  for(let i=0;i<9;i++){
    const a=i/9*TAU+Math.PI/2+Math.sin(t*0.8+i)*0.03;
    c.save(); c.rotate(a);
    c.beginPath(); c.moveTo(0,-52); c.quadraticCurveTo(32,-92,0,-120); c.quadraticCurveTo(-32,-92,0,-52); c.closePath();
    c.fillStyle=i%2? '#b6dcf8':'#d9efff'; c.fill(); ink(c,3,'#2a4a6e'); c.stroke();
    c.restore();
  }
  // 안꽃잎 (6장 후광)
  for(let i=0;i<6;i++){
    const a=(i+0.5)/6*TAU+Math.PI/2;
    c.save(); c.rotate(a);
    c.beginPath(); c.moveTo(0,-40); c.quadraticCurveTo(22,-66,0,-88); c.quadraticCurveTo(-22,-66,0,-40); c.closePath();
    c.fillStyle='#eef8ff'; c.fill(); ink(c,2.6,'#33587f'); c.stroke();
    c.restore();
  }
  // 얼굴
  c.fillStyle='#f2f9ff'; c.beginPath(); c.ellipse(0,-2,40,44,0,0,TAU); c.fill(); ink(c,4,'#1e3a5c'); c.stroke();
  // 이마 눈꽃
  ink(c,2.2,'#5a9cd0'); for(let k=0;k<3;k++){ const a=k/3*Math.PI; c.beginPath(); c.moveTo(-7*Math.cos(a),-30-7*Math.sin(a)); c.lineTo(7*Math.cos(a),-30+7*Math.sin(a)); c.stroke(); }
  // 눈 (서리빛)
  drawEyes(c,emo||'calm',2,16,7,'#1e3a5c');
  if(!['happy','smile','calm','cry'].includes(emo||'calm')){ c.fillStyle='rgba(90,170,230,0.9)'; for(const s of [-1,1]){ c.beginPath(); c.arc(s*16,2,4.4,0,TAU); c.fill(); } }
  drawBrows(c,emo||'calm',2,16,'#1e3a5c',3,17);
  // 서리 속눈썹
  ink(c,2,'#5a9cd0'); c.beginPath(); c.moveTo(-24,8); c.lineTo(-27,12); c.moveTo(24,8); c.lineTo(27,12); c.stroke();
  c.fillStyle='rgba(150,190,240,0.32)'; c.beginPath(); c.arc(-26,16,8,0,TAU); c.arc(26,16,8,0,TAU); c.fill();
  drawMouth(c,emo||'calm',24,7,'#1e3a5c',2.6);
  // 수정 귀걸이
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*44,10); c.lineTo(s*48,22); c.lineTo(s*44,34); c.lineTo(s*40,22); c.closePath(); c.fillStyle='#bfe4ff'; c.fill(); ink(c,2,'#2a4a6e'); c.stroke(); }
}

function drawPortrait(c, who, emo, cx, cy, sc, t){
  c.save(); c.translate(cx,cy);
  const k=Math.min(1.08,sc||1);
  c.scale(k,k);
  if(who==='flora') portraitFlora(c,emo,t);
  else if(who==='haesol') portraitHaesol(c,emo,t);
  else if(who==='mosul') portraitMosul(c,emo,t);
  else if(who==='gasion') portraitGasion(c,emo,t);
  else if(who==='galbaram') portraitGalbaram(c,emo,t);
  else if(who==='seollyeon') portraitSeollyeon(c,emo,t);
  c.restore();
}

/* ---------- 잉크 스틱 요정 플로라 (게임 스프라이트) ---------- */
function drawRibbon(c, p, t){
  if(!p.ribbon||p.ribbon.length<2) return;
  const R=p.ribbon;
  c.save(); c.lineCap='round'; c.lineJoin='round';
  for(let i=R.length-1;i>0;i--){
    const a=R[i], b=R[i-1], k=1-i/R.length;
    c.strokeStyle='#6aa85c'; c.lineWidth=2+6*k; c.beginPath(); c.moveTo(a.x,a.y); c.lineTo(b.x,b.y); c.stroke();
  }
  for(let i=R.length-1;i>0;i--){
    const a=R[i], b=R[i-1], k=1-i/R.length;
    if(i%2===0){ c.fillStyle='#a6d98b'; c.beginPath(); c.ellipse((a.x+b.x)/2,(a.y+b.y)/2, 3.5+3*k, 2.2+1.8*k, Math.atan2(b.y-a.y,b.x-a.x)+0.5, 0, TAU); c.fill(); c.strokeStyle=INK; c.lineWidth=1.3; c.stroke(); }
  }
  c.restore();
}
function stick(c,p,t){
  if(!p) return;
  const t25=t*25;
  // 그림자
  c.save(); c.fillStyle='rgba(20,26,18,0.26)'; c.beginPath(); c.ellipse(p.x,p.y+3,17,6.5,0,0,TAU); c.fill(); c.restore();
  drawRibbon(c,p,t);
  c.save(); c.translate(p.x,p.y);
  if(p.inv>0 && Math.floor(t*18)%2===0) c.globalAlpha=0.45;
  if(p.dash>0) c.globalAlpha=0.85;
  const walk=p.moving?1:0;
  const ph=p.walk||0;
  const sw=Math.sin(ph)*8*walk;
  const bob=Math.abs(Math.sin(ph))*2*walk + Math.sin(t*2.1)*1.2;
  const lean=clamp((p.vx||0)*0.018,-3,3);
  // 다리
  ink(c,3.6,INK);
  c.beginPath(); c.moveTo(0,-16); c.quadraticCurveTo(-3+sw*0.4,-8,-4+sw,bob*0); c.stroke();
  c.beginPath(); c.moveTo(0,-16); c.quadraticCurveTo(3+sw*0.4,-8,4-sw,0); c.stroke();
  // 발
  c.fillStyle=INK; c.beginPath(); c.ellipse(-5+sw,1.5,4,2,0,0,TAU); c.ellipse(5-sw,1.5,4,2,0,0,TAU); c.fill();
  // 망토(잎) – 뒤로 펄럭
  const flap=Math.sin(t*6)*2.4*walk+Math.sin(t*2)*1.6;
  c.save(); c.translate(-p.face*3,-30);
  c.beginPath(); c.moveTo(4,0); c.quadraticCurveTo(-10-p.face*4,-8-flap, -14-p.face*6,10+flap); c.quadraticCurveTo(-4,8,2,16); c.closePath();
  c.fillStyle='#86c46e'; c.fill(); ink(c,2.4,INK); c.stroke(); c.restore();
  // 몸통(붓선)
  ink(c,4,INK); c.beginPath(); c.moveTo(lean*0.3,-16); c.quadraticCurveTo(lean,-25,lean*0.5,-33); c.stroke();
  // 잎 깃털 옷깃
  leafShape(c,lean*0.5-3,-32,11,4.6,Math.PI+0.5,'#a6d98b',INK,2);
  leafShape(c,lean*0.5+3,-32,11,4.6,-0.5,'#a6d98b',INK,2);
  // 머리
  c.save(); c.translate(lean*0.6,-45-bob);
  c.fillStyle='#fbf7e6'; c.beginPath(); c.arc(0,0,11.5,0,TAU); c.fill(); ink(c,3.4,INK); c.stroke();
  // 앞머리·새싹
  ink(c,2.6,INK); c.beginPath(); c.moveTo(-9,-4); c.quadraticCurveTo(-2,-10,9,-5); c.stroke();
  const sway=Math.sin(t*2.6)*2;
  ink(c,2.8,'#3f7a3f'); c.beginPath(); c.moveTo(0,-11); c.quadraticCurveTo(2,-18,5+sway*0.4,-22); c.stroke();
  leafShape(c,4+sway*0.3,-21,10,3.6,-0.5+sway*0.04,'#7fc05a',INK,1.8);
  leafShape(c,3+sway*0.3,-18,8,3,Math.PI+0.9,'#a8dd7e',INK,1.6);
  // 눈
  c.fillStyle=INK; c.beginPath(); c.arc(p.face*3.4,-0.5,1.9,0,TAU); c.arc(p.face*8.4,-0.5,1.7,0,TAU); c.fill();
  c.fillStyle='rgba(240,140,140,0.4)'; c.beginPath(); c.arc(p.face*2,4,2.6,0,TAU); c.fill();
  c.restore();
  // 비조준 팔 (뒤)
  ink(c,3.2,INK); c.beginPath(); c.moveTo(lean*0.5,-30); c.quadraticCurveTo(-8, -24+sw*0.4, -10-sw*0.3, -15); c.stroke();
  c.restore();
  // 조준 팔 + 씨앗 주머니 (월드 좌표 · 조준 각도)
  const ang=(typeof p.aimAng==='number')?p.aimAng:(p.face>0?0:Math.PI);
  const sx=p.x+lean*0.5, sy=p.y-30-bob;
  const kick=p.kick>0? -5*p.kick : 0;
  const hx=sx+Math.cos(ang)*(15+kick), hy=sy+Math.sin(ang)*(15+kick)*0.85;
  ink(c,3.4,INK); c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo((sx+hx)/2+Math.sin(ang)*3,(sy+hy)/2-Math.cos(ang)*3,hx,hy); c.stroke();
  // 씨앗 주머니 (꽃봉오리)
  const sc=S.seed&&SEEDS.find(x=>x.k===S.seed)?SEEDS.find(x=>x.k===S.seed):SEEDS[0];
  if(p.pouchCol) { /* override */ }
  const pc=p.pouchCol||sc.col;
  glowDot(c,hx,hy,12,pc,0.45);
  c.save(); c.translate(hx,hy); c.rotate(ang);
  c.fillStyle=pc; c.beginPath(); c.ellipse(3,0,5.5,4,0,0,TAU); c.fill(); ink(c,1.8,INK); c.stroke();
  c.restore();
  // 정령 오라
  if(p.spirit>0){
    c.save(); c.globalCompositeOperation='lighter';
    const a=0.16+0.06*Math.sin(t*7);
    c.fillStyle=rad(c,p.x,p.y-26,2,p.x,p.y-26,30,[[0,hexA('#ffe6a0',a+0.12)],[1,hexA('#ffe6a0',0)]]);
    c.beginPath(); c.arc(p.x,p.y-26,30,0,TAU); c.fill(); c.restore();
  }
}

/* ---------- 적 스프라이트 ---------- */
function drawBud(c,e,t){
  const hop=Math.abs(Math.sin(t*5+e.ph))*3.5;
  c.save(); c.translate(e.x,e.y-hop);
  if(e.hit>0){ c.globalCompositeOperation='lighter'; }
  c.fillStyle='rgba(20,26,18,0.22)'; c.beginPath(); c.ellipse(0,hop+2,12,4.5,0,0,TAU); c.fill();
  const col=e.hit>0?'#ffffff':(e.c||'#8fbf6a');
  // 몸통(씨앗)
  c.fillStyle=col; c.beginPath(); c.ellipse(0,-10,11,12,0,0,TAU); c.fill(); ink(c,2.6,INK); c.stroke();
  // 배색
  c.fillStyle='rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(-3,-14,4,5,0,0,TAU); c.fill();
  // 새싹
  ink(c,2.2,'#2f5a34'); c.beginPath(); c.moveTo(0,-21); c.quadraticCurveTo(1,-27+Math.sin(t*4+e.ph)*1.5,3,-29); c.stroke();
  leafShape(c,2,-28,9,3.2,-0.5+Math.sin(t*4+e.ph)*0.15,'#7fc05a',INK,1.6);
  leafShape(c,1,-25,7,2.6,Math.PI+0.8,'#a8dd7e',INK,1.5);
  // 눈
  c.fillStyle=INK; c.beginPath(); c.arc(-3.5,-11,1.7,0,TAU); c.arc(3.5,-11,1.7,0,TAU); c.fill();
  c.restore();
}
function drawVine(c,e,t){
  c.save(); c.translate(e.x,e.y);
  c.fillStyle='rgba(20,26,18,0.22)'; c.beginPath(); c.ellipse(0,3,15,5,0,0,TAU); c.fill();
  const col=e.hit>0?'#ffffff':(e.c||'#3f7a4e');
  const w=Math.sin(t*4+e.ph)*4;
  ink(c,3,INK); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-8+w,-12,0,-24); c.quadraticCurveTo(10-w*0.6,-34,2+w*0.4,-42); c.stroke();
  c.strokeStyle=col; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-8+w,-12,0,-24); c.quadraticCurveTo(10-w*0.6,-34,2+w*0.4,-42); c.stroke();
  ink(c,2.2,INK); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-8+w,-12,0,-24); c.quadraticCurveTo(10-w*0.6,-34,2+w*0.4,-42); c.stroke();
  // 가시
  for(const yy of [-8,-18,-30]){ c.beginPath(); c.moveTo(-4,yy); c.lineTo(-11,yy-4); c.lineTo(-3,yy-6); c.fillStyle=col; c.fill(); c.stroke(); }
  // 머리 꽃봉오리
  c.fillStyle=e.hit>0?'#fff':'#d96a8e'; c.beginPath(); c.ellipse(2+w*0.4,-46,9,8,0,0,TAU); c.fill(); ink(c,2.4,INK); c.stroke();
  c.fillStyle=INK; c.beginPath(); c.arc(-1+w*0.3,-47,1.6,0,TAU); c.arc(5+w*0.4,-47,1.6,0,TAU); c.fill();
  // 꽃잎
  leafShape(c,3+w*0.4,-54,7,3,Math.sin(t*3+e.ph)*0.3,'#ff9ab8',INK,1.5);
  c.restore();
}
function drawBeetle(c,e,t){
  c.save(); c.translate(e.x,e.y);
  c.fillStyle='rgba(20,26,18,0.22)'; c.beginPath(); c.ellipse(0,2,14,4.5,0,0,TAU); c.fill();
  const col=e.hit>0?'#ffffff':(e.c||'#b07a3c');
  // 다리
  ink(c,2,INK);
  for(const s of [-1,1]){ for(let k=0;k<3;k++){ const lw=Math.sin(t*16+e.ph+k)*2.5; c.beginPath(); c.moveTo(s*7,-8+k*4); c.lineTo(s*13,-5+k*5+lw); c.stroke(); } }
  // 등딱지
  c.fillStyle=col; c.beginPath(); c.ellipse(0,-9,13,10,0,0,TAU); c.fill(); ink(c,2.6,INK); c.stroke();
  c.beginPath(); c.moveTo(0,-19); c.lineTo(0,-1); c.stroke();
  c.fillStyle='rgba(255,255,255,0.4)'; c.beginPath(); c.ellipse(-5,-13,4,2.5,-0.4,0,TAU); c.fill();
  // 뿔
  c.beginPath(); c.moveTo(0,-18); c.lineTo(4,-25); c.lineTo(-2,-19); c.fillStyle=col; c.fill(); c.stroke();
  // 송진 주머니
  glowDot(c,-9,-6,8,'#ffc44d',0.6);
  c.fillStyle='#ffc44d'; c.beginPath(); c.arc(-9,-6,3.2,0,TAU); c.fill();
  // 눈
  c.fillStyle=INK; c.beginPath(); c.arc(7,-10,1.6,0,TAU); c.fill();
  c.restore();
}
function drawMoth(c,e,t){
  c.save(); c.translate(e.x,e.y);
  c.fillStyle='rgba(20,26,18,0.16)'; c.beginPath(); c.ellipse(0,6,11,3.5,0,0,TAU); c.fill();
  const col=e.hit>0?'#ffffff':(e.c||'#a48ad0');
  const flap=0.35+0.65*Math.abs(Math.sin(t*11+e.ph));
  for(const s of [-1,1]){
    c.save(); c.translate(0,-12); c.scale(s*flap,1);
    c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(16,-14,22,-2); c.quadraticCurveTo(14,6,0,4); c.closePath();
    c.fillStyle=col; c.fill(); ink(c,2.2,INK); c.stroke();
    c.fillStyle='rgba(255,230,160,0.6)'; c.beginPath(); c.arc(13,-3,2.4,0,TAU); c.fill();
    c.restore();
  }
  // 몸통
  c.fillStyle=e.hit>0?'#fff':'#6e5c8e'; c.beginPath(); c.ellipse(0,-11,4.5,7.5,0,0,TAU); c.fill(); ink(c,2.2,INK); c.stroke();
  // 더듬이
  ink(c,1.8,INK); c.beginPath(); c.moveTo(-2,-18); c.quadraticCurveTo(-6,-26,-10,-24); c.moveTo(2,-18); c.quadraticCurveTo(6,-26,10,-24); c.stroke();
  c.fillStyle='#ffe9a8'; c.beginPath(); c.arc(-2,-12,1.6,0,TAU); c.arc(2,-12,1.6,0,TAU); c.fill();
  // 꽃가루
  c.fillStyle='rgba(220,200,250,0.55)'; for(let k=0;k<3;k++){ c.beginPath(); c.arc(Math.sin(t*3+e.ph+k)*8, -2+k*3+Math.cos(t*5+k)*1.5, 1.3,0,TAU); c.fill(); }
  c.restore();
}
function drawThorn(c,e,t){
  c.save(); c.translate(e.x,e.y); c.rotate(e.spin||0);
  const col=e.hit>0?'#ffffff':(e.c||'#8fc7e8');
  c.fillStyle=col;
  for(let i=0;i<8;i++){ const a=i/8*TAU; c.beginPath(); c.moveTo(Math.cos(a-0.22)*9,Math.sin(a-0.22)*9); c.lineTo(Math.cos(a)*17,Math.sin(a)*17); c.lineTo(Math.cos(a+0.22)*9,Math.sin(a+0.22)*9); c.closePath(); c.fill(); }
  c.beginPath(); c.arc(0,0,9,0,TAU); c.fill(); ink(c,2.4,INK); c.stroke();
  c.fillStyle=INK; c.beginPath(); c.arc(0,0,2.4,0,TAU); c.fill();
  c.fillStyle='rgba(255,255,255,0.5)'; c.beginPath(); c.arc(-3,-3,2,0,TAU); c.fill();
  c.restore();
}

/* ---------- 파수꾼 보스 4종 ---------- */
function drawBoss(c,b,t,z){
  const dir=b.dir||1, ph2=b.hp<b.max*0.5;
  const bob=Math.sin(t*2.2+b.ph)*5;
  c.save(); c.translate(b.x,b.y);
  // 그림자
  c.fillStyle='rgba(15,20,14,0.28)'; c.beginPath(); c.ellipse(0,74,58,16,0,0,TAU); c.fill();
  if(ph2){ c.save(); c.globalCompositeOperation='lighter'; c.fillStyle=rad(c,0,0,10,0,0,120,[[0,hexA(ZONES[z].pal.accent,0.22)],[1,hexA(ZONES[z].pal.accent,0)]]); c.beginPath(); c.arc(0,0,120,0,TAU); c.fill(); c.restore(); }
  c.save(); c.scale(dir,1); c.translate(0,bob);
  if(z===0){
    // 모슬 — 고사리 사슴
    const hit=false;
    // 다리
    ink(c,4.5,INK);
    for(const [lx,sw] of [[-30,1],[24,-1],[38,1],[-16,-1]]){
      const k=Math.sin(t*6*sw+b.ph)*6;
      c.beginPath(); c.moveTo(lx,26); c.quadraticCurveTo(lx+k*0.5,46,lx+k,68); c.stroke();
      c.fillStyle=INK; c.beginPath(); c.ellipse(lx+k+2,69,6,3,0,0,TAU); c.fill();
    }
    // 몸
    c.fillStyle=hit?'#fff':'#b9dd9b'; c.beginPath(); c.ellipse(-2,22,48,32,-0.06,0,TAU); c.fill(); ink(c,4.2,INK); c.stroke();
    c.fillStyle='rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(-14,12,22,10,-0.2,0,TAU); c.fill();
    // 이끼 갈기
    wblob(c,-40,8,18,14,hit?'#fff':'#6aa85c',0.85,301,0.4); wblob(c,-28,-8,14,12,'#7fb86a',0.8,302,0.2);
    // 목
    ink(c,4.2,INK); c.beginPath(); c.moveTo(26,4); c.quadraticCurveTo(40,-16,42,-38); c.stroke();
    c.strokeStyle=hit?'#fff':'#b9dd9b'; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(26,4); c.quadraticCurveTo(40,-16,42,-38); c.stroke();
    // 머리
    c.save(); c.translate(44,-46);
    c.fillStyle=hit?'#fff':'#f6f0da'; c.beginPath(); c.ellipse(4,0,24,17,0.1,0,TAU); c.fill(); ink(c,4,INK); c.stroke();
    // 주둥이
    c.beginPath(); c.ellipse(22,4,10,8,0.15,0,TAU); c.fillStyle=hit?'#fff':'#f6f0da'; c.fill(); ink(c,3.4,INK); c.stroke();
    c.fillStyle=INK; c.beginPath(); c.ellipse(30,3,3.6,2.8,0,0,TAU); c.fill();
    // 귀
    leafShape(c,-6,-10,22,8,-2.4,hit?'#fff':'#8fc97a',INK,3);
    // 고사리 뿔 (양쪽)
    for(const [ax,br] of [[-2,-1],[8,1]]){
      c.save(); c.translate(ax,-14); c.rotate(br*0.16);
      ink(c,4.5,'#2f5a34'); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(br*10,-42,br*16,-64); c.stroke();
      for(let i=1;i<=6;i++){ const u=i/7, px=br*16*u*u*1.4, py=-64*u; leafShape(c,px,py,13-i,4,-0.5-i*0.06,hit?'#fff':'#86c46e',INK,2); leafShape(c,px,py,11-i,3.6,Math.PI+0.6+i*0.05,hit?'#fff':'#a8dd7e',INK,1.8); }
      c.restore();
    }
    // 눈
    if(hit||b.state==='charge'){ c.fillStyle='#ffdf8a'; c.beginPath(); c.arc(0,-2,4.6,0,TAU); c.fill(); }
    else { glowDot(c,0,-2,12,'#ffcf5a',0.7); c.fillStyle='#d9902a'; c.beginPath(); c.ellipse(0,-2,4.8,5.4,0,0,TAU); c.fill(); c.fillStyle=INK; c.beginPath(); c.ellipse(0.5,-2,1.6,3.4,0,0,TAU); c.fill(); }
    c.restore();
  } else if(z===1){
    // 가시온 — 장미 덩굴 여왕
    const hit=false;
    // 줄기 기둥
    ink(c,4.5,INK); c.beginPath(); c.moveTo(-6,72); c.quadraticCurveTo(-22,40,-8,8); c.quadraticCurveTo(4,-8,0,-18); c.stroke();
    c.strokeStyle=hit?'#fff':'#4f8a52'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-6,72); c.quadraticCurveTo(-22,40,-8,8); c.quadraticCurveTo(4,-8,0,-18); c.stroke();
    ink(c,4,INK); c.beginPath(); c.moveTo(-6,72); c.quadraticCurveTo(-22,40,-8,8); c.quadraticCurveTo(4,-8,0,-18); c.stroke();
    // 팔 덩굴
    for(const s of [-1,1]){
      const w=Math.sin(t*1.8+s)*8;
      ink(c,3.6,INK); c.beginPath(); c.moveTo(s*24,-14); c.quadraticCurveTo(s*66,-30+w,s*78,-6+w); c.quadraticCurveTo(s*84,10,s*70,14+w*0.5); c.stroke();
      c.strokeStyle=hit?'#fff':'#4f8a52'; c.lineWidth=8; c.beginPath(); c.moveTo(s*24,-14); c.quadraticCurveTo(s*66,-30+w,s*78,-6+w); c.quadraticCurveTo(s*84,10,s*70,14+w*0.5); c.stroke();
      leafShape(c,s*74,4+w*0.5,16,6,s>0?-0.6:Math.PI+0.6,hit?'#fff':'#86c46e',INK,2.4);
    }
    // 가시 왕관 (머리 위 5개)
    for(let i=-2;i<=2;i++){
      const a=-Math.PI/2+i*0.42;
      c.save(); c.translate(Math.cos(a)*30,-30+Math.sin(a)*30+4); c.rotate(a+Math.PI/2);
      c.beginPath(); c.moveTo(-9,0); c.quadraticCurveTo(-3,-30,i*3,-48); c.quadraticCurveTo(4,-30,9,0); c.closePath();
      c.fillStyle=hit?'#fff':(i===0?'#9c2f52':'#b84266'); c.fill(); ink(c,3.2,'#3a1422'); c.stroke(); c.restore();
    }
    // 꽃잎(뒤 2겹)
    for(let ring=0;ring<2;ring++){
      const n=ring?6:8, rr=ring?52:40;
      for(let i=0;i<n;i++){ const a=i/n*TAU+(ring?0.26:0)+Math.sin(t*1.1+i)*0.03;
        c.save(); c.rotate(a);
        c.beginPath(); c.moveTo(0,-rr*0.55); c.quadraticCurveTo(17,-rr*0.85,0,-rr); c.quadraticCurveTo(-17,-rr*0.85,0,-rr*0.55); c.closePath();
        c.fillStyle=hit?'#fff':(ring?'#e2658a':'#f29cb5'); c.fill(); ink(c,3,'#5a1f30'); c.stroke(); c.restore();
      }
    }
    // 얼굴
    c.fillStyle=hit?'#fff':'#fbeee2'; c.beginPath(); c.arc(0,-14,24,0,TAU); c.fill(); ink(c,3.8,'#3a1422'); c.stroke();
    // 눈
    c.fillStyle='#3a1422'; c.beginPath(); c.ellipse(-9,-16,3.6,4.6,0.2,0,TAU); c.ellipse(9,-16,3.6,4.6,-0.2,0,TAU); c.fill();
    c.fillStyle=b.state==='spiral'?'#ffdf8a':'#e0507e'; c.beginPath(); c.arc(-9,-15,2,0,TAU); c.arc(9,-15,2,0,TAU); c.fill();
    ink(c,2.6,'#3a1422'); c.beginPath(); c.moveTo(-15,-23); c.lineTo(-5,-20); c.moveTo(15,-23); c.lineTo(5,-20); c.stroke();
    // 입
    ink(c,2.4,'#3a1422'); c.beginPath(); c.moveTo(-6,-5); c.quadraticCurveTo(0,-1,6,-5); c.stroke();
  } else if(z===2){
    // 갈바람 — 억새 허수아비
    const hit=false;
    // 십자 기둥
    c.fillStyle=hit?'#fff':'#8a6a44'; c.fillRect(-5,-6,10,78); ink(c,3.4,INK); c.strokeRect(-5,-6,10,78);
    c.fillRect(-62,-16,124,9); c.fillStyle=hit?'#fff':'#8a6a44'; c.fillRect(-62,-16,124,9); ink(c,3.4,INK); c.strokeRect(-62,-16,124,9);
    // 짚 손
    for(const s of [-1,1]){
      c.strokeStyle='#d9b86a'; c.lineWidth=2.6; c.lineCap='round';
      for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(s*62,-12); c.lineTo(s*(62+8), -12+k*6+Math.sin(t*3+k)*1.5); c.stroke(); }
    }
    // 망토 몸통
    c.beginPath(); c.moveTo(-30,-12); c.lineTo(30,-12); c.lineTo(40,40); c.lineTo(14,32); c.lineTo(0,46); c.lineTo(-14,32); c.lineTo(-40,40); c.closePath();
    c.fillStyle=hit?'#fff':'#c8a06a'; c.fill(); ink(c,3.8,INK); c.stroke();
    ink(c,2,'#5a3d24'); c.beginPath(); c.moveTo(-14,0); c.lineTo(-6,22); c.moveTo(-6,0); c.lineTo(-14,22); c.moveTo(12,8); c.lineTo(22,26); c.moveTo(22,8); c.lineTo(12,26); c.stroke();
    // 억새 깃 (어깨)
    for(const s of [-1,1]){
      const w=Math.sin(t*2+s)*5;
      c.strokeStyle='#6a4a2a'; c.lineWidth=2.4; c.beginPath(); c.moveTo(s*34,-8); c.quadraticCurveTo(s*58,-36+w,s*66,-58+w); c.stroke();
      wblob(c,s*64,-60+w,13,6,'#f4e0b8',0.85,311+s,s*0.4);
      wblob(c,s*56,-46+w,10,5,'#e8cfa0',0.8,313+s,s*0.4);
    }
    // 머리 (헝겊 자루)
    c.fillStyle=hit?'#fff':'#e6c79a'; c.beginPath(); c.ellipse(0,-44,25,26,0,0,TAU); c.fill(); ink(c,4,INK); c.stroke();
    // 눈 (등불)
    for(const s of [-1,1]){
      glowDot(c,s*10,-48,11,'#ffbf4a',0.75);
      c.fillStyle='#3a2a14'; c.beginPath(); c.arc(s*10,-48,5,0,TAU); c.fill();
      if(b.state==='gust'){ c.fillStyle='#ffdf8a'; c.beginPath(); c.arc(s*10,-48,2.6,0,TAU); c.fill(); }
    }
    // 바느질 입
    ink(c,2.4,'#3a2a14'); c.beginPath(); c.moveTo(-11,-32); c.lineTo(11,-32); c.stroke();
    for(let k=-6;k<=6;k+=6){ c.beginPath(); c.moveTo(k-2.6,-36); c.lineTo(k+2.6,-28); c.moveTo(k+2.6,-36); c.lineTo(k-2.6,-28); c.stroke(); }
    // 밀짚모자
    c.beginPath(); c.ellipse(0,-62,46,12,0,0,TAU); c.fillStyle=hit?'#fff':'#cfa964'; c.fill(); ink(c,3.6,INK); c.stroke();
    c.beginPath(); c.moveTo(-22,-64); c.quadraticCurveTo(-18,-86,0,-86); c.quadraticCurveTo(18,-86,22,-64); c.quadraticCurveTo(0,-56,-22,-64); c.fillStyle=hit?'#fff':'#dcbb76'; c.fill(); ink(c,3.6,INK); c.stroke();
    c.beginPath(); c.moveTo(-21,-66); c.quadraticCurveTo(0,-60,21,-66); ink(c,5,'#8a4a2a'); c.stroke();
  } else {
    // 설련 — 달빛 연꽃
    const hit=false;
    const fl=Math.sin(t*1.7)*4;
    // 띄워진 연꽃 (뒤 꽃잎 9장)
    for(let i=0;i<9;i++){
      const a=i/9*TAU+Math.PI/2+Math.sin(t*0.8+i)*0.04;
      c.save(); c.rotate(a); c.translate(0,fl*0.4);
      c.beginPath(); c.moveTo(0,-30); c.quadraticCurveTo(24,-58,0,-78); c.quadraticCurveTo(-24,-58,0,-30); c.closePath();
      c.fillStyle=hit?'#fff':(i%2?'#a9d6f7':'#d6eeff'); c.fill(); ink(c,3,'#22436a'); c.stroke(); c.restore();
    }
    // 안 꽃잎 6장
    for(let i=0;i<6;i++){
      const a=(i+0.5)/6*TAU+Math.PI/2;
      c.save(); c.rotate(a); c.translate(0,fl*0.4);
      c.beginPath(); c.moveTo(0,-22); c.quadraticCurveTo(17,-40,0,-56); c.quadraticCurveTo(-17,-40,0,-22); c.closePath();
      c.fillStyle=hit?'#fff':'#eef8ff'; c.fill(); ink(c,2.6,'#2c527c'); c.stroke(); c.restore();
    }
    // 얼음 수정 왕관
    for(const [dx,h] of [[-18,30],[0,46],[18,30]]){
      c.beginPath(); c.moveTo(dx-7,-50); c.lineTo(dx,-50-h); c.lineTo(dx+7,-50); c.closePath();
      c.fillStyle=hit?'#fff':'#cfeaff'; c.fill(); ink(c,2.8,'#22436a'); c.stroke();
    }
    // 얼굴 코어
    glowDot(c,0,-16+fl*0.4,42,'#9fdcff',0.45);
    c.fillStyle=hit?'#fff':'#f2f9ff'; c.beginPath(); c.arc(0,-16+fl*0.4,19,0,TAU); c.fill(); ink(c,3.6,'#1e3a5c'); c.stroke();
    c.fillStyle='#1e3a5c'; c.beginPath(); c.ellipse(-7,-18+fl*0.4,2.8,3.6,0.15,0,TAU); c.ellipse(7,-18+fl*0.4,2.8,3.6,-0.15,0,TAU); c.fill();
    c.fillStyle=b.state==='petals'?'#bff0ff':'#6ab8ee'; c.beginPath(); c.arc(-7,-17+fl*0.4,1.5,0,TAU); c.arc(7,-17+fl*0.4,1.5,0,TAU); c.fill();
    ink(c,2,'#1e3a5c'); c.beginPath(); c.moveTo(-8,-5+fl*0.35); c.quadraticCurveTo(0,-2+fl*0.35,8,-5+fl*0.35); c.stroke();
    // 공중 수정 파편 4개
    for(let i=0;i<4;i++){
      const a=t*0.9+i/4*TAU, ox=Math.cos(a)*54, oy=-14+Math.sin(a)*30;
      c.save(); c.translate(ox,oy); c.rotate(a);
      c.beginPath(); c.moveTo(-4,0); c.lineTo(0,-11); c.lineTo(4,0); c.lineTo(0,9); c.closePath();
      c.fillStyle=hit?'#fff':'#c4e6ff'; c.fill(); ink(c,2,'#2a4a6e'); c.stroke(); c.restore();
    }
  }
  // 히트 플래시
  if(b.hit>0.04){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.2; c.fillStyle='#ffffff'; c.beginPath(); c.arc(0,-10,56,0,TAU); c.fill(); c.restore(); }
  c.restore();
  c.restore();
}

/* ---------- 씨앗 탄 · 정령 · 마법진 ---------- */
function drawSeed(c,s,t){
  const spd=Math.hypot(s.vx||0,s.vy||0)||1;
  const ux=(s.vx||0)/spd, uy=(s.vy||0)/spd;
  // 꼬리 glow
  c.save(); c.globalCompositeOperation='lighter';
  for(let k=1;k<=3;k++){
    const a=0.26/k;
    c.fillStyle=rad(c,s.x-ux*k*7,s.y-uy*k*7,0,s.x-ux*k*7,s.y-uy*k*7,10-k,[[0,hexA(s.col,a)],[1,hexA(s.col,0)]]);
    c.beginPath(); c.arc(s.x-ux*k*7,s.y-uy*k*7,10-k,0,TAU); c.fill();
  }
  c.restore();
  c.save(); c.translate(s.x,s.y); c.rotate(Math.atan2(s.vy||0,s.vx||1));
  if(s.spirit){ // 정령 빛살
    c.fillStyle='#fff3c4'; c.beginPath(); c.moveTo(7,0); c.lineTo(0,-4); c.lineTo(-6,0); c.lineTo(0,4); c.closePath(); c.fill();
    ink(c,1.4,'#a8802a'); c.stroke();
  } else {
    // 꽃봉오리
    c.fillStyle=s.col||'#8fd35e'; c.beginPath(); c.ellipse(0,0,7.5,5.2,0,0,TAU); c.fill(); ink(c,1.8,INK); c.stroke();
    leafShape(c,-4,0,8,3,Math.PI+0.5,s.pet||'#d7f5a8',INK,1.4);
    leafShape(c,-4,0,8,3,Math.PI-0.5,s.pet||'#d7f5a8',INK,1.4);
    c.fillStyle='rgba(255,255,255,0.7)'; c.beginPath(); c.arc(2.4,-1.6,1.7,0,TAU); c.fill();
  }
  c.restore();
}
function magicCircle(c,x,y,r,t,alpha,col){
  c.save(); c.translate(x,y); c.globalAlpha=alpha; c.strokeStyle=col||'#ffe6a0'; c.fillStyle=col||'#ffe6a0'; c.lineCap='round';
  c.lineWidth=1.8; c.beginPath(); c.ellipse(0,0,r,r*0.42,0,0,TAU); c.stroke();
  c.lineWidth=1.1; c.beginPath(); c.ellipse(0,0,r*0.72,r*0.3,0,0,TAU); c.stroke();
  for(let i=0;i<8;i++){
    const a=t*0.9+i/8*TAU, px=Math.cos(a)*r*0.86, py=Math.sin(a)*r*0.36;
    c.save(); c.translate(px,py); c.rotate(a*0.4); c.beginPath(); c.ellipse(0,0,6,2.6,0,0,TAU); c.fill(); c.restore();
  }
  for(let i=0;i<12;i++){ const a=-t*0.6+i/12*TAU; c.beginPath(); c.moveTo(Math.cos(a)*r*0.7,Math.sin(a)*r*0.29); c.lineTo(Math.cos(a)*r*0.76,Math.sin(a)*r*0.32); c.stroke(); }
  c.restore();
}
function drawSpirit(c,x,y,t,trail){
  // 궤적
  if(trail){ for(let i=0;i<trail.length;i++){ const p=trail[i], k=i/trail.length; c.save(); c.globalCompositeOperation='lighter'; c.fillStyle=rad(c,p.x,p.y,0,p.x,p.y,10*k+2,[[0,hexA('#ffe39a',0.35*k)],[1,hexA('#ffe39a',0)]]); c.beginPath(); c.arc(p.x,p.y,10*k+2,0,TAU); c.fill(); c.restore(); } }
  c.save(); c.translate(x,y); c.globalCompositeOperation='lighter';
  c.fillStyle=rad(c,0,0,0,0,0,24,[[0,'rgba(255,240,190,0.95)'],[0.4,'rgba(255,210,120,0.5)'],[1,'rgba(255,200,100,0)']]);
  c.beginPath(); c.arc(0,0,24,0,TAU); c.fill();
  c.restore();
  c.save(); c.translate(x,y); c.rotate(t*2);
  c.fillStyle='#fff6d6'; c.beginPath(); for(let i=0;i<8;i++){ const a=i/8*TAU, rr=i%2?3.2:9; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill();
  c.restore();
  c.save(); c.translate(x,y);
  c.fillStyle='#2a2414'; c.beginPath(); c.arc(-2.6,0,1.5,0,TAU); c.arc(2.6,0,1.5,0,TAU); c.fill();
  c.restore();
}

/* ---------- 유물 일러스트 ---------- */
function drawRelic(c, idx, x, y, s, t){
  c.save(); c.translate(x,y); c.scale(s||1,s||1);
  const bob=Math.sin(t*2+idx)*3;
  if(idx===0){ // 이슬 맺힌 잎눈
    glowDot(c,0,bob,54,'#c9f5a8',0.5);
    leafShape(c,-6,30+bob,70,26,-0.95+Math.sin(t*1.4)*0.05,'#86c46e',INK,3.4);
    leafShape(c,10,30+bob,50,18,-0.5,'#a8dd7e',INK,3);
    glowDot(c,18,-4+bob,20,'#e8ffcf',0.85);
    c.fillStyle='#e9ffd8'; c.beginPath(); c.moveTo(18,-18+bob); c.quadraticCurveTo(29,-4+bob,18,6+bob); c.quadraticCurveTo(7,-4+bob,18,-18+bob); c.fill(); ink(c,2.4,'#356b3a'); c.stroke();
  } else if(idx===1){ // 가시 왕관의 꽃잎
    glowDot(c,0,bob,56,'#ffd3de',0.5);
    for(const [dx,rot] of [[-22,0.5],[0,0],[22,-0.5]]){
      c.save(); c.translate(dx,bob+4); c.rotate(rot+Math.sin(t*1.5+dx)*0.04);
      c.beginPath(); c.moveTo(0,26); c.quadraticCurveTo(24,-2,0,-30); c.quadraticCurveTo(-24,-2,0,26); c.closePath();
      c.fillStyle=dx===0?'#f07c9f':'#e2658a'; c.fill(); ink(c,3,'#5a1f30'); c.stroke();
      c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(0,18); c.quadraticCurveTo(6,0,0,-20); c.stroke();
      c.restore();
    }
    ink(c,3,'#7a2740'); c.beginPath(); c.moveTo(-40,22); c.lineTo(-28,30); c.moveTo(40,22); c.lineTo(28,30); c.stroke();
  } else if(idx===2){ // 억새의 깃털
    glowDot(c,0,bob,52,'#ffe2ae',0.5);
    c.save(); c.translate(0,bob); c.rotate(-0.5+Math.sin(t*1.2)*0.06);
    c.strokeStyle='#6a4a2a'; c.lineWidth=3.4; c.lineCap='round'; c.beginPath(); c.moveTo(-34,36); c.quadraticCurveTo(0,0,34,-40); c.stroke();
    for(let k=0;k<8;k++){ const u=k/8, px=-34+u*68, py=36-u*76; wblob(c,px+((k%2)?9:-9),py,17-u*5,6,'#f6e6c4',0.9,401+k,(k%2?0.5:-0.5)); }
    c.restore();
  } else { // 달빛 연잎
    glowDot(c,0,bob,56,'#bfe8ff',0.55);
    c.save(); c.translate(0,bob+8);
    c.beginPath(); c.ellipse(0,10,44,28,0,0.3,TAU-0.3); c.lineTo(0,10); c.closePath();
    c.fillStyle='#8fd0f5'; c.fill(); ink(c,3.4,'#1e3a5c'); c.stroke();
    ink(c,1.8,'#2c527c'); for(let k=0;k<5;k++){ const a=-1.2+k*0.6; c.beginPath(); c.moveTo(0,10); c.lineTo(Math.cos(a)*40,10+Math.sin(a)*25); c.stroke(); }
    // 연꽃
    for(let k=0;k<5;k++){ c.save(); c.translate(2,-14); c.rotate((k-2)*0.42); c.beginPath(); c.moveTo(0,10); c.quadraticCurveTo(12,-10,0,-30); c.quadraticCurveTo(-12,-10,0,10); c.closePath(); c.fillStyle=k===2?'#eef9ff':'#cfe9ff'; c.fill(); ink(c,2.4,'#2a4a6e'); c.stroke(); c.restore(); }
    c.restore();
  }
  c.restore();
}

/* ---------- 스토리 배경 ---------- */
const THEME_PAL={
 prologue:{a:'#98a19b', b:'#6a726c', c:'#303632', light:'#f2c98a', pet:'#d5dad5', ink:'#181c1a', kind:'ash'},
 0:{a:'#e9f2df', b:'#bcd9bf', c:'#7aa388', light:'#fff8d2', pet:'#dff3c4', ink:'#1d2c1e', kind:'mote'},
 1:{a:'#fff0d4', b:'#f9c2a8', c:'#d77f80', light:'#fff0b0', pet:'#ffc6d6', ink:'#3a1d20', kind:'petal'},
 2:{a:'#f8d08e', b:'#c97f7e', c:'#643c6e', light:'#ffcf7a', pet:'#ffe0b0', ink:'#2c1a2e', kind:'fluff'},
 3:{a:'#22386a', b:'#152450', c:'#0a1430', light:'#bfe6ff', pet:'#dff2ff', ink:'#081024', kind:'mote'},
 ending:{a:'#ffe9b5', b:'#f6b0a2', c:'#8d7ec0', light:'#fff7d4', pet:'#ffe2ec', ink:'#3a2c4a', kind:'petal'}
};
function themePal(theme){ return THEME_PAL[theme===undefined?'prologue':theme]||THEME_PAL.prologue; }
function drawStoryBG(c, theme, t, dt){
  const P=themePal(theme);
  // 하늘
  c.fillStyle=lin(c,0,0,0,H,[[0,P.a],[0.55,P.b],[1,P.c]]); c.fillRect(0,0,W,H);
  // 거대한 원형 창/천체
  const cx=195, cy=268, R=180;
  c.save();
  c.fillStyle=rad(c,cx,cy,10,cx,cy,R,[[0,hexA(P.light,0.95)],[0.45,hexA(P.light,0.45)],[1,hexA(P.light,0.05)]]);
  c.beginPath(); c.arc(cx,cy,R,0,TAU); c.fill();
  // 유리 리브
  c.strokeStyle=hexA(P.ink,0.34); c.lineWidth=2.4; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.stroke();
  c.lineWidth=1.4; for(let i=0;i<8;i++){ const a=i/8*TAU+t*0.02; c.beginPath(); c.moveTo(cx+Math.cos(a)*46,cy+Math.sin(a)*46); c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R); c.stroke(); }
  c.beginPath(); c.arc(cx,cy,112,0,TAU); c.stroke(); c.beginPath(); c.arc(cx,cy,46,0,TAU); c.stroke();
  // 테마 모티프
  if(theme==='prologue'){
    // 재 내리는 창 · 꺼져가는 등불
    c.fillStyle='rgba(40,46,42,0.5)'; c.beginPath(); c.ellipse(cx,cy+R-36,190,40,0,0,TAU); c.fill();
    c.fillStyle='rgba(30,34,31,0.6)'; for(let i=0;i<6;i++){ const x=70+i*50; c.fillRect(x,cy+70,12,84); }
    glowDot(c,195,596,64,'#f2b96a',0.55);
    c.fillStyle='#4a3826'; c.fillRect(187,600,16,34); c.beginPath(); c.ellipse(195,600,16,10,0,0,TAU); c.fill();
  } else if(theme===0){
    // 새싹 실루엣
    c.fillStyle='rgba(40,70,44,0.42)'; c.beginPath(); c.ellipse(cx,cy+R-20,200,52,0,0,TAU); c.fill();
    for(let i=0;i<9;i++){ const x=56+i*35, h=40+((i*37)%30); ink(c,3,'rgba(40,70,44,0.55)'); c.beginPath(); c.moveTo(x,cy+R-14); c.quadraticCurveTo(x+6,cy+R-14-h*0.6,x+2,cy+R-14-h); c.stroke(); }
  } else if(theme===1){
    for(let i=0;i<10;i++){ const x=54+i*32; c.strokeStyle='rgba(90,40,44,0.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(x,cy+R-10); c.quadraticCurveTo(x+18,cy+90,x+6,cy+30+i*8%40); c.stroke(); wblob(c,x+6,cy+70+(i*13)%50,13,10,'rgba(210,70,110,0.55)',0.6,501+i,0); }
  } else if(theme===2){
    c.fillStyle='rgba(255,200,120,0.5)'; c.beginPath(); c.arc(cx,cy+60,110,0,TAU); c.fill();
    for(let i=0;i<12;i++){ const x=36+i*29; c.strokeStyle='rgba(70,40,42,0.5)'; c.lineWidth=2.4; c.beginPath(); c.moveTo(x,cy+R-4); c.quadraticCurveTo(x+8,cy+R-60,x+(i%2?14:-10),cy+R-100-((i*17)%30)); c.stroke(); wblob(c,x+8,cy+R-104-((i*17)%30),12,5,'rgba(250,228,190,0.6)',0.75,601+i,0.4); }
  } else if(theme===3){
    for(let i=0;i<44;i++){ const x=(i*83)%W, y=(i*47)%(cy+R); c.fillStyle='rgba(230,244,255,'+(0.25+((i*7)%5)/10)+')'; c.beginPath(); c.arc(x,y,0.8+((i*3)%3)*0.5,0,TAU); c.fill(); }
    c.fillStyle='rgba(220,240,255,0.9)'; c.beginPath(); c.arc(cx,cy,52,0,TAU); c.fill();
    c.fillStyle='rgba(20,36,70,0.35)'; c.beginPath(); c.arc(cx-16,cy-8,10,0,TAU); c.arc(cx+14,cy+12,7,0,TAU); c.fill();
    // 얼음 연꽃 실루엣
    for(let i=0;i<7;i++){ c.save(); c.translate(cx,cy+R-40); c.rotate((i-3)*0.32); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(18,-40,0,-84); c.quadraticCurveTo(-18,-40,0,0); c.fillStyle='rgba(190,230,255,0.3)'; c.fill(); c.restore(); }
  } else { // ending
    for(let i=0;i<10;i++){ const a=i/10*TAU+t*0.05; c.save(); c.translate(cx,cy); c.rotate(a); c.fillStyle='rgba(255,250,220,0.14)'; c.beginPath(); c.moveTo(0,0); c.lineTo(320,-26); c.lineTo(320,26); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle='rgba(255,250,235,0.9)'; c.beginPath(); c.arc(cx,cy,60,0,TAU); c.fill();
  }
  c.restore();
  // 좌우 아치 기둥 실루엣
  c.fillStyle=hexA(P.ink,0.55); c.fillRect(0,0,18,H); c.fillRect(W-18,0,18,H);
  c.fillStyle=hexA(P.ink,0.42); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(60,40,195,36); c.quadraticCurveTo(330,40,W,0); c.lineTo(W,0); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(0,H); c.quadraticCurveTo(195,H-70,W,H); c.lineTo(W,H); c.closePath(); c.fill();
  // 입자 (결정적 궤적)
  const kind=P.kind;
  for(let i=0;i<30;i++){
    const sp=0.4+((i*7)%5)*0.18, dir=kind==='ash'?1:-1;
    let x=(i*137+41+t*(18+i%5*10))%W;
    let y=((i*211+ (kind==='ash'? 1:0.2)*t*(26+i%4*14))%H);
    if(kind==='ash'){ y=(i*97+t*(34+i%5*16))%H; x=(i*151+Math.sin(t*0.7+i)*24)%W; c.fillStyle='rgba(220,224,220,'+(0.3+((i*3)%5)*0.1)+')'; c.beginPath(); c.arc(x,y,1.3+((i*5)%3)*0.6,0,TAU); c.fill(); }
    else if(kind==='petal'){ c.save(); c.translate(x,y); c.rotate(t*(0.6+i%3*0.3)+i); c.fillStyle=hexA(P.pet,0.66); c.beginPath(); c.ellipse(0,0,5+((i*3)%3),2.6,0,0,TAU); c.fill(); c.restore(); }
    else if(kind==='fluff'){ c.strokeStyle='rgba(250,236,205,0.55)'; c.lineWidth=1; c.beginPath(); c.moveTo(x,y); c.lineTo(x-3,y+6); c.stroke(); c.fillStyle='rgba(250,236,205,0.7)'; c.beginPath(); c.arc(x,y,1.8,0,TAU); c.fill(); }
    else { c.save(); c.globalCompositeOperation='lighter'; c.fillStyle=hexA(P.light,0.55*(0.4+0.6*Math.abs(Math.sin(t*1.3+i)))); c.beginPath(); c.arc(x,y,1.6+((i*3)%3)*0.7,0,TAU); c.fill(); c.restore(); }
  }
  // 상하 레터박스(옅게) + 비네트
  c.fillStyle=lin(c,0,0,0,110,[[0,'rgba(8,10,8,0.62)'],[1,'rgba(8,10,8,0)']]); c.fillRect(0,0,W,110);
  c.fillStyle=lin(c,0,H-120,0,H,[[0,'rgba(8,10,8,0)'],[1,'rgba(8,10,8,0.66)']]); c.fillRect(0,H-120,W,120);
  c.drawImage(getVignette(),0,0,W,H);
}

/* ---------- 타이틀 배경 캐시 ---------- */
let titleCache=null;
function getTitleBG(){
  if(titleCache && titleCache.dpr===DPR) return titleCache.cv;
  const o=mkCv(), c=o.c, R=srnd(4242), P=ZONES[0].pal;
  // 하늘
  c.fillStyle=lin(c,0,0,0,560,[[0,'#f2f7e3'],[0.45,'#cfe7c8'],[1,'#8bb794']]); c.fillRect(0,0,W,560);
  // 태양
  c.save(); c.globalCompositeOperation='lighter';
  c.fillStyle=rad(c,195,180,10,195,180,240,[[0,'rgba(255,250,214,0.95)'],[0.3,'rgba(255,244,190,0.5)'],[1,'rgba(255,240,180,0)']]);
  c.beginPath(); c.arc(195,180,240,0,TAU); c.fill(); c.restore();
  // 원경 유리 돔
  c.save(); c.globalAlpha=0.55; c.strokeStyle=hexA(P.frame2,0.8); c.lineWidth=3;
  for(const [cx,w,top] of [[195,168,44],[54,70,220],[336,70,220]]){
    c.beginPath(); c.moveTo(cx-w,470); c.lineTo(cx-w,top+w*0.62); c.quadraticCurveTo(cx-w,top,cx,top); c.quadraticCurveTo(cx+w,top,cx+w,top+w*0.62); c.lineTo(cx+w,470); c.stroke();
    c.lineWidth=1.4; for(const k of [-0.5,-0.17,0.17,0.5]){ c.beginPath(); c.moveTo(cx+k*w,470); c.lineTo(cx+k*w,top+w*0.36); c.stroke(); }
    c.lineWidth=3;
  }
  c.restore();
  // 유리 돔 내부 빛
  c.fillStyle=rad(c,195,300,20,195,300,160,[[0,'rgba(255,252,225,0.55)'],[1,'rgba(255,252,225,0)']]); c.fillRect(20,140,W-40,360);
  // 꽃 피는 나뭇가지 (좌상·우상)
  function branch(sx,sy,dirSign,seed){
    const r2=srnd(seed);
    c.strokeStyle='#6a4a36'; c.lineCap='round';
    for(let b=0;b<3;b++){
      const h0=sy+b*16, w0=dirSign*(sx+b*10);
      c.lineWidth=10-b*2.4; c.beginPath(); c.moveTo(dirSign*10,h0); c.quadraticCurveTo(dirSign*(46+b*24),h0-26,dirSign*(110+b*30),h0-10+r2()*18); c.stroke();
      for(let k=0;k<7;k++){
        const u=0.2+k*0.12, px=dirSign*(10+u*(100+b*30)), py=h0-24*Math.sin(u*Math.PI)*0.9+ (r2()-0.5)*16;
        wblob(c,px,py,9+r2()*7,7+r2()*5,k%3===0?'#ffd3e0':(k%3===1?'#fff4e8':'#f7a8c0'),0.95,(b*13+k)*37,r2()*TAU);
        c.fillStyle='#f2c24a'; c.beginPath(); c.arc(px,py,2,0,TAU); c.fill();
        leafShape(c,px+6,py+6,10,4,(k%2?0.6:-0.6)+r2()*0.4,k%2?'#7fc05a':'#a8dd7e',false,0);
      }
    }
  }
  branch(0,64,1,11); branch(W,70,-1,23);
  // 원경 언덕
  c.fillStyle='#a9cf9a'; c.beginPath(); c.ellipse(195,520,290,90,0,0,TAU); c.fill();
  c.fillStyle='#8cbc7e'; c.beginPath(); c.ellipse(110,548,220,70,0,0,TAU); c.fill();
  // 중경 땅 (잔디)
  c.fillStyle=lin(c,0,470,0,800,[[0,'#8cbc7e'],[0.35,'#6fa062'],[1,'#3f6a44']]);
  c.beginPath(); c.moveTo(0,520); c.quadraticCurveTo(120,470,195,472); c.quadraticCurveTo(280,474,W,520); c.lineTo(W,800); c.lineTo(0,800); c.closePath(); c.fill();
  // 플로라가 설 작은 언덕
  c.fillStyle='#7cb06c'; c.beginPath(); c.ellipse(195,486,96,22,0,0,TAU); c.fill();
  // 풀·꽃
  for(let i=0;i<90;i++){
    const x=R()*W, y=486+R()*300, h=5+R()*12;
    c.strokeStyle=hexA(R()<0.5?'#4f8250':'#6aa35c',0.75); c.lineWidth=1.4; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+2,y-h*0.6,x+(R()-0.5)*6,y-h); c.stroke();
    if(i%6===0){ wblob(c,x,y-h,4,3,i%12===0?'#ffe6f0':'#fff6d8',0.9,i*17,0); c.fillStyle='#f2c24a'; c.beginPath(); c.arc(x,y-h,1.4,0,TAU); c.fill(); }
  }
  // 빛내림
  c.save(); c.globalCompositeOperation='lighter';
  for(let i=0;i<4;i++){ const bx=120+i*48; const gx=c.createLinearGradient(bx,90,bx+20,600); gx.addColorStop(0,'rgba(255,250,210,0.24)'); gx.addColorStop(1,'rgba(255,250,210,0)'); c.fillStyle=gx; c.beginPath(); c.moveTo(bx-10,90); c.lineTo(bx+10,90); c.lineTo(bx+44,600); c.lineTo(bx-18,600); c.closePath(); c.fill(); }
  c.restore();
  // 종이 그레인 + 비네트
  c.save(); c.globalCompositeOperation='multiply'; c.globalAlpha=0.8; c.drawImage(getPaper(),0,0,W,H); c.restore();
  c.drawImage(getVignette(),0,0,W,H);
  titleCache={cv:o.cv,dpr:DPR}; return o.cv;
}

/* ---------- 도감 일러스트 ---------- */
function codexArt(c,id,cx,cy,sc,t){
  const flat=(k)=>({x:0,y:0,t:k,ph:0.4,hit:0,spin:t*0.8,hp:10,max:10,state:'idle',dir:1});
  c.save(); c.translate(cx,cy); c.scale(sc,sc);
  if(id==='bud'){ c.translate(0,30); drawBud(c,flat('bud'),t); }
  else if(id==='vine'){ c.translate(0,50); drawVine(c,flat('vine'),t); }
  else if(id==='beetle'){ c.translate(0,24); drawBeetle(c,flat('beetle'),t); }
  else if(id==='moth'){ c.translate(0,28); drawMoth(c,flat('moth'),t); }
  else if(id==='thorn'){ c.translate(0,0); drawThorn(c,flat('thorn'),t); }
  else if(id==='boss0'){ drawBoss(c,flat('boss'),t,0); }
  else if(id==='boss1'){ drawBoss(c,flat('boss'),t,1); }
  else if(id==='boss2'){ drawBoss(c,flat('boss'),t,2); }
  else if(id==='boss3'){ drawBoss(c,flat('boss'),t,3); }
  else if(id==='relic0'){ drawRelic(c,0,0,0,1.15,t); }
  else if(id==='relic1'){ drawRelic(c,1,0,0,1.15,t); }
  else if(id==='relic2'){ drawRelic(c,2,0,0,1.15,t); }
  else if(id==='relic3'){ drawRelic(c,3,0,0,1.15,t); }
  c.restore();
}

/* ---------- 공용 UI 카드(양피지 + 잉크 테두리) ---------- */
function parchment(c,x,y,w,h,r,opt){
  opt=opt||{};
  c.save();
  c.shadowColor='rgba(0,0,0,0.35)'; c.shadowBlur=12; c.shadowOffsetY=4;
  rrect(c,x,y,w,h,r||10); c.fillStyle=opt.fill||'rgba(250,245,228,0.94)'; c.fill();
  c.shadowColor='transparent'; c.shadowBlur=0; c.shadowOffsetY=0;
  ink(c,opt.lw||2.6,opt.stroke||INK); c.stroke();
  if(opt.inner!==false){ rrect(c,x+4,y+4,w-8,h-8,Math.max(2,(r||10)-4)); ink(c,1,'rgba(22,27,19,0.22)'); c.stroke(); }
  if(opt.press){ rrect(c,x,y,w,h,r||10); c.fillStyle='rgba(22,27,19,0.12)'; c.fill(); }
  c.restore();
}

/* ---------- GameSprites 공개 (에셋 스왑 훅 대상) ---------- */
const GameSprites={
  bg(c,t,dt,z){ drawZoneBG(c,t,dt,z); },
  stick(c,p,t){ stick(c,p,t); },
  plant(c,e,t){
    if(e.t==='bud') drawBud(c,e,t);
    else if(e.t==='vine') drawVine(c,e,t);
    else if(e.t==='beetle') drawBeetle(c,e,t);
    else if(e.t==='moth') drawMoth(c,e,t);
    else if(e.t==='thorn') drawThorn(c,e,t);
    else drawBud(c,e,t);
    // 체력 막대
    if(e.max&&e.hp<e.max&&e.hp>0&&e.t!=='boss'){
      const w=22,x=e.x-w/2,y=e.y-(e.t==='vine'?58:34);
      c.fillStyle='rgba(22,27,19,0.55)'; c.fillRect(x-1,y-1,w+2,5);
      c.fillStyle='#d94a4a'; c.fillRect(x,y,w*clamp(e.hp/e.max,0,1),3);
    }
  },
  boss(c,b,t,z){ drawBoss(c,b,t,z); },
  seed(c,s,t){ drawSeed(c,s,t); },
  bud(c,e,t){ drawBud(c,e,t); },
  spirit(c,x,y,t,trail){ drawSpirit(c,x,y,t,trail); },
  magicCircle(c,x,y,r,t,alpha,col){ magicCircle(c,x,y,r,t,alpha,col); },
  portrait(c,who,emo,cx,cy,sc,t){ drawPortrait(c,who,emo,cx,cy,sc,t); },
  storyBG(c,theme,t,dt){ drawStoryBG(c,theme,t,dt); },
  titleBG(c,t){ c.drawImage(getTitleBG(),0,0,W,H); },
  relic(c,idx,x,y,s,t){ drawRelic(c,idx,x,y,s,t); },
  codexArt(c,id,cx,cy,sc,t){ codexArt(c,id,cx,cy,sc,t); },
  parchment(c,x,y,w,h,r,opt){ parchment(c,x,y,w,h,r,opt); }
};

/* ============================================================================
 *  팔레트/필터 스위처 (v2.0 공통) — none · neon · sepia · mono · ink · sunset
 *  사용: Art.setFilter('neon') → 매 프레임 마지막에 Art.applyFilter(ctx, W, H)
 *  (ctx.filter 지원 브라우저는 GPU 필터, 미지원 브라우저는 픽셀 폴백)
 * ========================================================================== */
var FILTERS = [
  { id: 'none',   name: '원본',   en: 'ORIGINAL', glyph: '◉', css: 'none', note: '원본 색감 그대로' },
  { id: 'neon',   name: '네온',   en: 'NEON',     glyph: '⚡', css: 'saturate(1.9) contrast(1.22) brightness(1.06) hue-rotate(-14deg)', note: '채도 폭발 · 사이버 펑크 네온' },
  { id: 'sepia',  name: '세피아', en: 'SEPIA',    glyph: '📜', css: 'sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)', note: '빛바랜 고문서 · 오래된 추억' },
  { id: 'mono',   name: '모노',   en: 'MONO',     glyph: '◐', css: 'grayscale(1) contrast(1.2) brightness(1.05)', note: '흑백 필름 누아르' },
  { id: 'ink',    name: '잉크',   en: 'INK',      glyph: '🖋', css: 'grayscale(1) contrast(2.1) brightness(1.12)', note: '먹선 강조 · 만화 잉크 인쇄' },
  { id: 'sunset', name: '선셋',   en: 'SUNSET',   glyph: '🌇', css: 'sepia(.4) saturate(1.65) hue-rotate(-22deg) contrast(1.1) brightness(1.05)', note: '노을빛 주황 · 보랏빛 그림자' }
];
var _curFilter = 'none';
var _filterSnap = null;
function setFilter(id) {
  var ok = false;
  for (var i = 0; i < FILTERS.length; i++) if (FILTERS[i].id === id) ok = true;
  _curFilter = ok ? id : 'none';
  return _curFilter;
}
function getFilter() { return _curFilter; }
function applyFilter(ctx, w, h, id) {
  id = (id == null) ? _curFilter : id;
  if (id === 'none') return;
  var def = null;
  for (var i = 0; i < FILTERS.length; i++) if (FILTERS[i].id === id) def = FILTERS[i];
  if (!def) return;
  var cv2 = ctx && ctx.canvas; if (!cv2) return;
  var pw = cv2.width, ph = cv2.height; if (!pw || !ph) return;
  if (typeof document === 'undefined') return;
  if (!_filterSnap) _filterSnap = document.createElement('canvas');
  if (_filterSnap.width !== pw || _filterSnap.height !== ph) { _filterSnap.width = pw; _filterSnap.height = ph; }
  var sx = _filterSnap.getContext('2d');
  sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalAlpha = 1; sx.globalCompositeOperation = 'source-over'; sx.filter = 'none';
  sx.clearRect(0, 0, pw, ph);
  try { sx.drawImage(cv2, 0, 0); } catch (e) { return; }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (typeof ctx.filter === 'string') {
    ctx.clearRect(0, 0, pw, ph);
    ctx.filter = def.css;
    ctx.drawImage(_filterSnap, 0, 0);
    ctx.filter = 'none';
  } else {
    /* 픽셀 폴백 (ctx.filter 미지원 브라우저) */
    try {
      var im = sx.getImageData(0, 0, pw, ph), d = im.data, mode = def.id;
      for (var k = 0; k < d.length; k += 4) {
        var r = d[k], g = d[k + 1], b = d[k + 2], gr;
        if (mode === 'mono' || mode === 'ink') {
          gr = 0.299 * r + 0.587 * g + 0.114 * b;
          gr = mode === 'ink' ? (gr - 128) * 2.1 + 140 : (gr - 128) * 1.2 + 134;
          gr = gr < 0 ? 0 : (gr > 255 ? 255 : gr);
          d[k] = d[k + 1] = d[k + 2] = gr;
        } else if (mode === 'neon') {
          gr = 0.299 * r + 0.587 * g + 0.114 * b;
          r = (gr + (r - gr) * 1.9) * 1.08 + 6; g = (gr + (g - gr) * 1.9); b = (gr + (b - gr) * 1.9) * 1.05 + 8;
          d[k] = r < 0 ? 0 : (r > 255 ? 255 : r); d[k + 1] = g < 0 ? 0 : (g > 255 ? 255 : g); d[k + 2] = b < 0 ? 0 : (b > 255 ? 255 : b);
        } else {
          var sr = 0.393 * r + 0.769 * g + 0.189 * b, sg = 0.349 * r + 0.686 * g + 0.168 * b, sb = 0.272 * r + 0.534 * g + 0.131 * b;
          if (mode === 'sunset') { sr *= 1.12; sg *= 1.0; sb *= 0.82; }
          d[k] = sr < 0 ? 0 : (sr > 255 ? 255 : sr); d[k + 1] = sg < 0 ? 0 : (sg > 255 ? 255 : sg); d[k + 2] = sb < 0 ? 0 : (sb > 255 ? 255 : sb);
        }
      }
      sx.putImageData(im, 0, 0);
      ctx.drawImage(_filterSnap, 0, 0);
    } catch (e2) { ctx.drawImage(_filterSnap, 0, 0); }
  }
  /* 필터별 색조 오버레이 */
  if (id === 'neon') {
    var g1 = ctx.createLinearGradient(0, 0, 0, ph);
    g1.addColorStop(0, 'rgba(0,255,255,.10)'); g1.addColorStop(.5, 'rgba(120,60,255,.06)'); g1.addColorStop(1, 'rgba(255,0,200,.12)');
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g1; ctx.fillRect(0, 0, pw, ph);
  } else if (id === 'sunset') {
    var g2 = ctx.createLinearGradient(0, 0, 0, ph);
    g2.addColorStop(0, 'rgba(255,120,60,.16)'); g2.addColorStop(.55, 'rgba(255,70,120,.10)'); g2.addColorStop(1, 'rgba(80,20,120,.18)');
    ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = g2; ctx.fillRect(0, 0, pw, ph);
  } else if (id === 'sepia') {
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(120,80,40,.10)'; ctx.fillRect(0, 0, pw, ph);
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,210,150,.08)'; ctx.fillRect(0, 0, pw, ph);
  } else if (id === 'ink') {
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(245,240,225,.10)'; ctx.fillRect(0, 0, pw, ph);
  } else if (id === 'mono') {
    ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(0, 0, pw, ph);
  }
  ctx.restore();
}


/* ============================================================================
 *  v2.0 독립 모듈 공개 API — window.FloraStickSpritesV2
 * ========================================================================== */
global.FloraStickSpritesV2 = {
  VERSION: 'v2.0',
  W: W, H: H,
  ZONES: ZONES, WHO: WHO, WHO_IDS: ['flora', 'haesol', 'mosul', 'gasion', 'galbaram', 'seollyeon'],
  SEEDS: SEEDS, ENEMY_T: ENEMY_T,
  EMOS: ['normal', 'happy', 'smile', 'calm', 'cry', 'surprise', 'scared', 'tired', 'sad', 'determined', 'angry'],
  EMO_NAMES: {
    normal: '보통', happy: '기쁨', smile: '미소', calm: '평온', cry: '울음', surprise: '놀람',
    scared: '두려움', tired: '지침', sad: '슬픔', determined: '결의', angry: '분노'
  },
  STORY_THEMES: ['prologue', 'spring', 'summer', 'autumn', 'winter', 'ending'],
  drawPortrait: drawPortrait,
  drawZoneBG: drawZoneBG, drawAmbient: drawAmbient, getBG: getBG,
  stick: stick, drawBud: drawBud, drawVine: drawVine, drawBeetle: drawBeetle, drawMoth: drawMoth, drawThorn: drawThorn,
  drawBoss: drawBoss, drawSeed: drawSeed, drawSpirit: drawSpirit, drawRelic: drawRelic,
  drawStoryBG: drawStoryBG, getTitleBG: getTitleBG, codexArt: codexArt, magicCircle: magicCircle,
  parchment: parchment, glowDot: glowDot,
  GameSprites: GameSprites,
  FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, applyFilter: applyFilter,
};

})(typeof window !== 'undefined' ? window : this);
