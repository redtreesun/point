/* ============================================================================
 * 029-circus-blade-sprites.v2.js — [029] 서커스 블레이드 ULTRA v2.0 코드 아트 모듈
 * 「자정의 천막과 돌아오지 않는 박수」 · 원본: games/029-circus-blade-v2.html
 *   v1.0 assets/code/029-circus-blade-sprites.js 는 그대로 보존(덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D · 빈티지 석판화 포스터 × 벨벳 스포트라이트 × 네온 하프톤 · 외부 이미지 0):
 *   · 초상화 6인(아리·마리오·루미·세라·노아·아르고) × 감정 7종(normal·smile·angry·shock·sad·deter·smug)
 *   · 주인공 아리(drawAri)·마리오(drawMario) · 곡예단 3종(clown·acrobat·lion via drawUnit) · 보스 4인(루미·세라·노아·아르고)
 *   · 무대 배경 4구역(불의 텐트·거울의 돔·공중 그네·자정의 대천막) + dawn·midnight 특수 배경(drawBG)
 *   · 노트 3종·볼트·필살기 컷인(drawCutin) · GameFX · GameSprites
 *   · 팔레트/필터 스위처: none · neon · sepia · mono · ink · sunset
 * 사용: <script src="../code/029-circus-blade-sprites.v2.js"></script> → window.CircusBladeSpritesV2
 *   예) CircusBladeSpritesV2.drawBG(ctx, t, 0, {stage:true}); CircusBladeSpritesV2.drawAri(ctx, p, t);
 *       CircusBladeSpritesV2.drawPortrait(ctx, 'ari', 'smile', 195, 340, 2.0, t);
 *       CircusBladeSpritesV2.setFilter('ink'); CircusBladeSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/029-circus-blade-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
  /* 원본 게임의 비트 펄스(PULSE 0..1) — 독립 모듈에선 setPulse로 구동(기본 0) */
  var PULSE = 0;
const W=390,H=800,HIT_Y=640,TAU=Math.PI*2;
const LANES=[85,195,305];
const NOTE_SPEED=360;            // 노트 낙하 px/s
const WIN=0.12, PERF=0.055;      // 판정 창 (GREAT ±0.12s · PERFECT ±0.055s)
const SS=Math.min(2,Math.max(1,Math.round(window.devicePixelRatio||1)));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(rnd(a,b+1));
const lerp=(a,b,t)=>a+(b-a)*t;
const pick=a=>a[Math.floor(Math.random()*a.length)];
function hexA(hex,a){ let h=String(hex).replace('#',''); if(h.length===3) h=h.split('').map(x=>x+x).join(''); const n=parseInt(h,16); return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'; }
function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r); c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h); c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r); c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath(); }
function ol(c,lw){ c.strokeStyle='#160a0c'; c.lineWidth=lw||3; c.lineJoin='round'; c.lineCap='round'; }
function fillOl(c,fill,lw){ c.fillStyle=fill; c.fill(); ol(c,lw||3); c.stroke(); }
function lgrad(c,x0,y0,x1,y1,stops){ const gr=c.createLinearGradient(x0,y0,x1,y1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function rgrad(c,x,y,r0,r1,stops){ const gr=c.createRadialGradient(x,y,r0,x,y,r1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function seeded(seed){ let a=(seed>>>0)||1; return function(){ a|=0; a=(a+0x6D2B79F5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; }
const ZONES=[
 {name:'1구역 · 불의 텐트',short:'불의 텐트',bossName:'불꽃 광대 루미',bossShort:'루미',relic:'꺼지지 않는 횃불',
  relicDesc:'루미가 천 년 같은 밤 동안 삼키고 뱉던 횃불. 아직 온기가 식지 않았다.',
  tint:'#e2472e',
  pal:{bg0:'#1c0806',bg1:'#5e150e',glow:'#ff8a3c',accent:'#ffd24a',c1:'#a3241b',c2:'#e04a2a',cream:'#f3e2bd',haze:'#ffb070',floor:'#3a1410',beam:'#ffd08a'},
  songs:[{title:'불꽃 저글링 왈츠',bpm:150},{title:'불단 위의 스텝',bpm:156},{title:'재와 박수',bpm:162}]},
 {name:'2구역 · 거울의 돔',short:'거울의 돔',bossName:'거울의 여왕 세라',bossShort:'세라',relic:'금 간 거울 조각',
  relicDesc:'세라의 얼굴을 되비춘 마지막 거울 조각. 손끝이 닿으면 미소가 번진다.',
  tint:'#3f8fd8',
  pal:{bg0:'#07101f',bg1:'#1c3e64',glow:'#8fdcff',accent:'#e6f3ff',c1:'#274a8a',c2:'#4f86d6',cream:'#e8eef6',haze:'#a8dcff',floor:'#101c34',beam:'#cfeaff'},
  songs:[{title:'거울 속 왈츠',bpm:158},{title:'쌍둥이 스텝',bpm:164},{title:'금 간 행진곡',bpm:170}]},
 {name:'3구역 · 공중 그네',short:'공중 그네',bossName:'공중의 남작 노아',bossShort:'노아',relic:'끊어진 그네 줄',
  relicDesc:'노아가 끝내 놓지 못한 그네 줄. 끊어진 끝이 북극성 모양으로 말려 있다.',
  tint:'#a86ede',
  pal:{bg0:'#130a24',bg1:'#40206a',glow:'#ffb35c',accent:'#ffd76a',c1:'#5c2a84',c2:'#9a52c4',cream:'#f1e4c8',haze:'#ffc27a',floor:'#1e1236',beam:'#ffe0a0'},
  songs:[{title:'그네 위의 왈츠',bpm:166},{title:'공중 산책',bpm:172},{title:'낙하 직전',bpm:178}]},
 {name:'4구역 · 자정의 대천막',short:'자정의 대천막',bossName:'자정의 단장 아르고',bossShort:'아르고',relic:'자정의 시계 바늘',
  relicDesc:'11시 59분에서 12시를 가리키게 된 시계 바늘. 초침만은 아직 어색하게 떨린다.',
  tint:'#c03a6a',
  pal:{bg0:'#0b0418',bg1:'#2e1046',glow:'#ff5a7a',accent:'#ffd76a',c1:'#4d1236',c2:'#8f2150',cream:'#f0e0c4',haze:'#ff8aa0',floor:'#170a26',beam:'#ffd9a0'},
  songs:[{title:'11시 59분',bpm:174},{title:'멈춘 종의 노래',bpm:180},{title:'마지막 막의 왈츠',bpm:186}]}
];
const PAL_DAWN={bg0:'#221338',bg1:'#ff9a5a',glow:'#ffd88a',accent:'#ffe6a8',c1:'#b8452a',c2:'#e78a3a',cream:'#fff0d0',haze:'#ffd0a0',floor:'#3c2030',beam:'#ffe9b8'};
const PAL_MIDNIGHT={bg0:'#07040f',bg1:'#1d0c30',glow:'#8f7cff',accent:'#ffe08a',c1:'#321048',c2:'#5a2470',cream:'#ece0cc',haze:'#a99cff',floor:'#120a20',beam:'#cdbcff'};
function getPal(kind){ if(typeof kind==='number') return ZONES[Math.min(3,Math.max(0,kind))].pal; if(kind==='dawn') return PAL_DAWN; return PAL_MIDNIGHT; }
const CHARS={
 ari:{name:'아리',color:'#ff6b5a'},
 mario:{name:'마리오',color:'#f0b25a'},
 lumi:{name:'루미',color:'#ff8a3c'},
 sera:{name:'세라',color:'#8fdcff'},
 noa:{name:'노아',color:'#ffb35c'},
 argo:{name:'아르고',color:'#ffd76a'}
};
const EMO_NAME={normal:'보통',smile:'미소',angry:'격노',shock:'경악',sad:'슬픔',deter:'결의',smug:'여유'};
const GLOW={};
function glow(col){ if(GLOW[col]) return GLOW[col]; const c2=document.createElement('canvas'); c2.width=c2.height=64; const x=c2.getContext('2d'); const gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,255,255,.96)'); gr.addColorStop(0.22,hexA(col,0.86)); gr.addColorStop(0.58,hexA(col,0.26)); gr.addColorStop(1,hexA(col,0)); x.fillStyle=gr; x.fillRect(0,0,64,64); GLOW[col]=c2; return c2; }
function drawGlow(c,x,y,r,col,a){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=a==null?1:a; c.drawImage(glow(col),x-r,y-r,r*2,r*2); c.restore(); }
const FX={
  parts:[], rings:[], texts:[], slashes:[], ribbons:[], shk:0, hitStop:0, flash:0, flashCol:'#ffffff', focusN:0, focusLife:0, focusCol:'#ffffff',
  reset(){ this.parts.length=0; this.rings.length=0; this.texts.length=0; this.slashes.length=0; this.ribbons.length=0; this.shk=0; this.hitStop=0; this.flash=0; this.focusN=0; this.focusLife=0; },
  burst(x,y,col,n,spd){ n=n||10; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(0.25,1)*(spd||240); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,life:rnd(.22,.52),max:.52,col:col||'#ffd76a',g:620,r:rnd(1.6,3.4),shape:Math.random()<0.35?'conf':'dot'}); } },
  spark(x,y,dx,dy,col,n){ n=n||6; for(let i=0;i<n;i++){ const a=Math.atan2(dy,dx)+rnd(-0.8,0.8), s=rnd(140,420); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.14,.32),max:.32,col:col||'#ffe08a',g:500,r:rnd(1.2,2.6),shape:'dot'}); } },
  ring(x,y,r0,r1,col,life,lw){ this.rings.push({x,y,r:r0,r0,r1,col:col||'#ffffff',life:life||.36,max:life||.36,lw:lw||4}); },
  text(x,y,str,col,size,life,vy){ this.texts.push({x,y,str,col:col||'#ffffff',size:size||14,life:life||.7,max:life||.7,vy:vy==null?-44:vy}); },
  slashArc(x,y,dir,col,life,r){ this.slashes.push({x,y,dir:dir||1,col:col||'#ffe6b0',life:life||.2,max:life||.2,r:r||60}); },
  ribbon(x,y,col,life){ this.ribbons.push({x,y,ph:Math.random()*6.28,life:life||.32,max:life||.32,col:col||'#ff5a44'}); },
  shake(a){ this.shk=Math.max(this.shk,a); },
  hit(t){ this.hitStop=Math.max(this.hitStop,t); },
  flashS(a,col){ this.flash=Math.max(this.flash,a); this.flashCol=col||'#ffffff'; },
  focus(n,col){ this.focusN=n; this.focusLife=0.36; this.focusCol=col||'#ffffff'; },
  update(dt){
    for(let i=this.parts.length-1;i>=0;i--){ const p=this.parts[i]; p.life-=dt; p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.life<=0) this.parts.splice(i,1); }
    for(let i=this.rings.length-1;i>=0;i--){ const r=this.rings[i]; r.life-=dt; if(r.life<=0) this.rings.splice(i,1); }
    for(let i=this.texts.length-1;i>=0;i--){ const t=this.texts[i]; t.life-=dt; t.y+=t.vy*dt; if(t.life<=0) this.texts.splice(i,1); }
    for(let i=this.slashes.length-1;i>=0;i--){ const s=this.slashes[i]; s.life-=dt; if(s.life<=0) this.slashes.splice(i,1); }
    for(let i=this.ribbons.length-1;i>=0;i--){ const r=this.ribbons[i]; r.life-=dt; r.y+=26*dt; if(r.life<=0) this.ribbons.splice(i,1); }
    this.shk=Math.max(0,this.shk-dt*40); this.hitStop=Math.max(0,this.hitStop-dt); this.flash=Math.max(0,this.flash-dt*2.8);
    if(this.focusLife>0) this.focusLife-=dt;
  },
  draw(c){
    // 리본 잔상 (베기·이동 궤적)
    for(const r of this.ribbons){ const k=r.life/r.max; c.save(); c.globalAlpha=k*0.85; c.lineCap='round';
      c.strokeStyle=r.col; c.lineWidth=2+5*k; c.beginPath(); c.moveTo(r.x,r.y);
      c.bezierCurveTo(r.x-18*Math.sin(r.ph+k*5), r.y+16, r.x-30*Math.cos(r.ph+k*3), r.y+34, r.x-10*Math.sin(r.ph*2+k*6), r.y+58*(1-k)+10); c.stroke();
      c.strokeStyle='rgba(255,240,200,.55)'; c.lineWidth=1.2; c.stroke(); c.restore(); }
    // 베기 아크 스미어
    for(const s of this.slashes){ const k=1-s.life/s.max; c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=Math.sin(Math.min(1,k*1.3)*Math.PI)*0.95;
      const R0=30+k*18, a0=-1.15+k*0.7, a1=0.95+k*0.3;
      c.strokeStyle=s.col; c.lineCap='round'; c.lineWidth=Math.max(1,10*(1-k));
      c.beginPath(); c.ellipse(s.x, s.y, s.r, s.r*0.86, 0, s.dir>0?a0:a1, s.dir>0?a1:a0); c.stroke();
      c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=Math.max(1,4*(1-k));
      c.beginPath(); c.ellipse(s.x, s.y, s.r-5, s.r*0.86-5, 0, s.dir>0?a0+0.15:a1-0.15, s.dir>0?a1-0.1:a0+0.1); c.stroke(); c.restore(); }
    // 충격파 링
    for(const r of this.rings){ const k=1-r.life/r.max, rad=lerp(r.r0,r.r1,1-Math.pow(1-k,2.2)); c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=(1-k)*0.95;
      c.strokeStyle=r.col; c.lineWidth=Math.max(1,r.lw*(1-k*0.55)); c.beginPath(); c.arc(r.x,r.y,rad,0,TAU); c.stroke();
      c.globalAlpha=(1-k)*0.4; c.lineWidth=Math.max(1,r.lw*2.2*(1-k)); c.stroke(); c.restore(); }
    // 파티클 (가산 글로우 + 종이 조각)
    for(const p of this.parts){ const k=p.life/p.max;
      if(p.shape==='conf'){ c.save(); c.globalAlpha=Math.min(1,k*1.6); c.fillStyle=p.col; c.translate(p.x,p.y); c.rotate(p.x*0.1+p.y*0.06); c.fillRect(-p.r,-p.r*0.6,p.r*2,p.r*1.2); c.restore(); }
      else { drawGlow(c,p.x,p.y,p.r*3.2,p.col,k*0.75); c.save(); c.globalAlpha=Math.min(1,k*1.8); c.fillStyle=p.col; c.beginPath(); c.arc(p.x,p.y,p.r*0.9*k+0.4,0,TAU); c.fill(); c.restore(); } }
    // 집중선 (콤보·필살)
    if(this.focusLife>0&&this.focusN>0){ const k=this.focusLife/0.36; c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=k*0.55; c.fillStyle=this.focusCol;
      for(let i=0;i<this.focusN;i++){ const a=(i/this.focusN)*TAU+ (1-k)*0.5, r0=250+rnd(-14,14), r1=150+rnd(-20,10), w=0.012+Math.random()*0.01;
        c.beginPath(); c.moveTo(W/2+Math.cos(a)*r0, HIT_Y-90+Math.sin(a)*r0*1.15); c.lineTo(W/2+Math.cos(a-w)*r1, HIT_Y-90+Math.sin(a-w)*r1*1.15); c.lineTo(W/2+Math.cos(a+w)*r1, HIT_Y-90+Math.sin(a+w)*r1*1.15); c.closePath(); c.fill(); }
      c.restore(); }
    // 판정 텍스트
    for(const t of this.texts){ const k=t.life/t.max, pop=k>0.82?(1.25-(k-0.82)*1.4):1; c.save(); c.globalAlpha=Math.min(1,k*2.4); c.textAlign='center'; c.font='900 '+Math.round(t.size*pop)+'px system-ui,sans-serif';
      c.lineWidth=Math.max(3,t.size*0.28); c.strokeStyle='rgba(16,6,10,.9)'; c.lineJoin='round'; c.strokeText(t.str,t.x,t.y); c.fillStyle=t.col; c.fillText(t.str,t.x,t.y); c.restore(); }
    if(this.flash>0){ c.save(); c.globalAlpha=this.flash*0.6; c.fillStyle=this.flashCol; c.fillRect(0,0,W,H); c.restore(); }
  }
};
function off(){ const c2=document.createElement('canvas'); c2.width=W*SS; c2.height=H*SS; const x=c2.getContext('2d'); x.scale(SS,SS); return {c:c2,x:x}; }
const STATIC={}; let GRAIN=null, VIGN=null, POSTER=null;
function vig(){ if(VIGN) return VIGN; const o=off(); const gr=o.x.createRadialGradient(W/2,H*0.46,H*0.24,W/2,H*0.5,H*0.82); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(0.62,'rgba(0,0,0,.12)'); gr.addColorStop(1,'rgba(0,0,0,.66)'); o.x.fillStyle=gr; o.x.fillRect(0,0,W,H); VIGN=o.c; return VIGN; }
function grain(){
  if(GRAIN) return GRAIN;
  const o=off(), x=o.x, rng=seeded(4242);
  for(let i=0;i<2600;i++){ const px=rng()*W, py=rng()*H, s=rng()<0.5?1:2; x.fillStyle=rng()<0.5?'rgba(255,240,210,'+(0.03+rng()*0.05).toFixed(3)+')':'rgba(20,8,10,'+(0.03+rng()*0.06).toFixed(3)+')'; x.fillRect(px,py,s,s); }
  x.strokeStyle='rgba(20,10,8,.045)'; x.lineWidth=1; for(let y=0;y<H;y+=4){ x.beginPath(); x.moveTo(0,y+0.5); x.lineTo(W,y+0.5); x.stroke(); }
  for(let gy=0;gy<H;gy+=7){ for(let gx=(Math.floor(gy/7)%2)*3.5; gx<W; gx+=7){
    const dx=(gx-W/2)/W, dy=(gy-H/2)/H; const d=Math.sqrt(dx*dx+dy*dy);
    const a=clamp((d-0.34)*0.36,0,0.2); if(a>0.01){ x.fillStyle='rgba(12,6,8,'+a.toFixed(3)+')'; x.beginPath(); x.arc(gx,gy,1.15,0,TAU); x.fill(); }
  }}
  GRAIN=o.c; return GRAIN;
}
function posterFrame(){
  if(POSTER) return POSTER;
  const o=off(), x=o.x;
  x.strokeStyle='rgba(243,226,189,.7)'; x.lineWidth=3; x.strokeRect(5,5,W-10,H-10);
  x.strokeStyle='rgba(212,160,23,.85)'; x.lineWidth=1.2; x.strokeRect(9,9,W-18,H-18);
  const corners=[[17,17],[W-17,17],[17,H-17],[W-17,H-17]];
  for(const p of corners){ x.save(); x.translate(p[0],p[1]); x.fillStyle='rgba(255,215,106,.9)'; x.beginPath(); for(let i=0;i<8;i++){ const a=i/8*TAU, r=i%2?2.5:6; x.lineTo(Math.cos(a)*r,Math.sin(a)*r); } x.closePath(); x.fill(); x.restore(); }
  POSTER=o.c; return POSTER;
}
function drawClockHand(c,cx,cy,deg,len,col,w){ const a=(deg-90)*Math.PI/180; c.save(); c.lineCap='round'; c.strokeStyle='rgba(20,8,12,.8)'; c.lineWidth=w+3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*len, cy+Math.sin(a)*len); c.stroke(); c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*len, cy+Math.sin(a)*len); c.stroke(); c.restore(); }

function drawCurtainSide(x,pal,left){
  x.save(); if(!left){ x.translate(W,0); x.scale(-1,1); }
  for(let f=0;f<5;f++){
    const w=11, x0=f*w;
    const gr=x.createLinearGradient(x0,0,x0+w,0); gr.addColorStop(0,hexA(pal.c1,0.96)); gr.addColorStop(0.45,hexA(pal.c2,0.92)); gr.addColorStop(0.7,hexA(pal.cream,0.26)); gr.addColorStop(1,hexA(pal.c1,0.96));
    x.fillStyle=gr; x.beginPath(); x.moveTo(x0,80); x.quadraticCurveTo(x0-4+f*1.5, 300, x0+2, 520); x.lineTo(x0+w+2,520); x.quadraticCurveTo(x0+w+4-f*1.2, 300, x0+w,80); x.closePath(); x.fill();
    x.strokeStyle='rgba(16,8,10,.26)'; x.lineWidth=1; x.stroke();
  }
  x.strokeStyle=hexA(pal.accent,0.85); x.lineWidth=5; x.beginPath(); x.moveTo(0,418); x.quadraticCurveTo(30,432,58,410); x.stroke();
  x.strokeStyle='rgba(16,8,10,.8)'; x.lineWidth=1.5; x.beginPath(); x.moveTo(0,414); x.quadraticCurveTo(30,428,58,406); x.stroke();
  x.fillStyle=pal.accent; x.beginPath(); x.ellipse(56,418,5,8,0.3,0,TAU); x.fill(); ol(x,1.6); x.stroke();
  x.restore();
}
function drawValance(x,pal){
  const n=10, w=W/n;
  for(let i=0;i<n;i++){
    const x0=i*w;
    x.beginPath(); x.moveTo(x0,72); x.lineTo(x0+w,72); x.lineTo(x0+w,92); x.quadraticCurveTo(x0+w/2, 120, x0, 92); x.closePath();
    x.fillStyle=(i%2)?pal.c1:pal.c2; x.fill();
    x.strokeStyle=hexA(pal.accent,0.9); x.lineWidth=2.4; x.stroke();
    x.strokeStyle=hexA(pal.cream,0.35); x.lineWidth=1; x.beginPath(); x.moveTo(x0+3,94); x.quadraticCurveTo(x0+w/2,115,x0+w-3,94); x.stroke();
    x.fillStyle=pal.accent; x.beginPath(); x.arc(x0,94,3.2,0,TAU); x.fill(); x.fillStyle=hexA(pal.accent,0.8); x.fillRect(x0-1.6,94,3.2,9);
  }
  x.fillStyle=pal.accent; x.fillRect(0,68,W,5); x.fillStyle=hexA(pal.cream,0.5); x.fillRect(0,68,W,1.5);
}
function drawBunting(x,pal,y0,sag){
  x.strokeStyle=hexA(pal.cream,0.55); x.lineWidth=1.6; x.beginPath(); x.moveTo(0,y0); x.quadraticCurveTo(W/2,y0+sag*2,W,y0); x.stroke();
  const n=11;
  for(let i=0;i<n;i++){ const t=(i+0.5)/n; const px=W*t; const py=(1-t)*(1-t)*y0 + 2*(1-t)*t*(y0+sag*2) + t*t*y0;
    const col=[pal.accent,pal.cream,pal.c2,pal.glow][i%4];
    x.beginPath(); x.moveTo(px-9,py); x.lineTo(px+9,py); x.lineTo(px,py+22); x.closePath(); x.fillStyle=col; x.fill(); x.strokeStyle='rgba(16,8,10,.5)'; x.lineWidth=1.2; x.stroke();
  }
}
function drawAudienceFar(x,pal,isDawn){
  const rows=[{y:500,n:16},{y:534,n:12}];
  for(const row of rows){
    for(let i=0;i<row.n;i++){
      const cx=(i+0.5)*(W/row.n), sw=W/row.n+2;
      x.fillStyle='rgba(10,5,14,.86)';
      rr(x, cx-sw*0.46, row.y, sw*0.92, 34, 8); x.fill();
      x.strokeStyle=hexA(pal.accent,0.16); x.lineWidth=1.2; x.stroke();
      x.fillStyle='rgba(8,4,12,.94)';
      x.beginPath(); x.arc(cx, row.y-8, row.n===16?7:9, 0, TAU); x.fill();
      x.beginPath(); x.ellipse(cx, row.y+8, row.n===16?12:15, 9, 0, Math.PI, 0); x.fill();
    }
  }
}
function drawMotif(x,pal,kind){
  if(kind===0){
    // 불의 텐트 — 화염 아치 토치들 + 화로
    for(let i=0;i<8;i++){ const a=Math.PI*(1.12+ i*0.77/7); const cx=195+Math.cos(a)*138, cy=330+Math.sin(a)*104;
      x.strokeStyle='rgba(16,8,10,.85)'; x.lineWidth=5; x.beginPath(); x.moveTo(cx,cy+18); x.lineTo(cx,cy-14); x.stroke();
      x.fillStyle=hexA('#ff8a3c',0.6); x.beginPath(); x.moveTo(cx-7,cy-12); x.quadraticCurveTo(cx,cy-34,cx+7,cy-12); x.closePath(); x.fill();
      x.fillStyle=hexA('#ffe08a',0.65); x.beginPath(); x.moveTo(cx-3.5,cy-12); x.quadraticCurveTo(cx,cy-24,cx+3.5,cy-12); x.closePath(); x.fill();
    }
    // 가운데 불꽃 소용돌이 (원형)
    x.strokeStyle=hexA('#ff8a3c',0.35); x.lineWidth=3; x.beginPath(); x.arc(195,300,72,0,TAU); x.stroke();
    x.strokeStyle=hexA('#ffd24a',0.28); x.lineWidth=2; x.beginPath(); x.arc(195,300,54,0,TAU); x.stroke();
    drawGlow(x,195,300,130,'#ff7a2a',0.32);
    for(const bx of [46,344]){ x.fillStyle='#3a2620'; x.beginPath(); x.moveTo(bx-22,468); x.lineTo(bx+22,468); x.lineTo(bx+12,486); x.lineTo(bx-12,486); x.closePath(); x.fill(); ol(x,2.4); x.stroke(); x.fillStyle='#8a5a2a'; x.fillRect(bx-4,486,8,18); }
  } else if(kind===1){
    // 거울의 돔 — 거대한 타원 거울 + 매달린 조각들
    drawGlow(x,195,258,190,'#8fdcff',0.24);
    const fr=x.createLinearGradient(80,140,310,380); fr.addColorStop(0,'#e8f4ff'); fr.addColorStop(0.5,'#7fa8d8'); fr.addColorStop(1,'#cfe4f8');
    x.fillStyle=fr; x.beginPath(); x.ellipse(195,262,112,134,0,0,TAU); x.fill(); ol(x,3); x.stroke();
    x.fillStyle='#1a3152'; x.beginPath(); x.ellipse(195,262,100,122,0,0,TAU); x.fill();
    const gl=x.createLinearGradient(95,140,295,384); gl.addColorStop(0,'#cfeaff'); gl.addColorStop(0.45,'#5f9ad0'); gl.addColorStop(1,'#274a8a');
    x.fillStyle=gl; x.beginPath(); x.ellipse(195,262,96,118,0,0,TAU); x.fill();
    // broken reflection stripes
    x.save(); x.beginPath(); x.ellipse(195,262,96,118,0,0,TAU); x.clip(); x.globalAlpha=0.22; for(let i=0;i<12;i++){ x.fillStyle=i%2?'#e8f4ff':'#274a8a'; x.beginPath(); x.moveTo(195,120); x.lineTo(195+Math.cos(i*0.2-1.2)*300, 120+Math.sin(i*0.2+0.4)*300); x.lineTo(195+Math.cos(i*0.2-1.0)*300, 120+Math.sin(i*0.2+0.5)*300); x.fill(); } x.restore();
    // glints
    x.save(); x.globalAlpha=0.5; x.strokeStyle='#ffffff'; x.lineWidth=7; x.lineCap='round'; x.beginPath(); x.moveTo(150,196); x.lineTo(196,150); x.moveTo(220,332); x.lineTo(262,290); x.stroke(); x.restore();
    // crack
    x.strokeStyle='rgba(10,20,40,.7)'; x.lineWidth=1.8; x.beginPath(); x.moveTo(170,200); x.lineTo(186,236); x.lineTo(176,262); x.lineTo(204,300); x.lineTo(196,338); x.moveTo(186,236); x.lineTo(226,250); x.lineTo(248,238); x.stroke();
    drawGlow(x,195,258,90,'#8fdcff',0.22);
    // hanging shards
    for(const s of [[58,124,16],[120,96,11],[262,104,13],[328,128,15],[300,74,8],[90,64,9]]){ x.strokeStyle='rgba(232,244,255,.5)'; x.lineWidth=1.2; x.beginPath(); x.moveTo(s[0],86); x.lineTo(s[0],s[1]); x.stroke(); x.fillStyle='rgba(207,234,255,.8)'; x.beginPath(); x.moveTo(s[0],s[1]); x.lineTo(s[0]+s[2]*0.6,s[1]+s[2]*1.4); x.lineTo(s[0],s[1]+s[2]*2.2); x.lineTo(s[0]-s[2]*0.6,s[1]+s[2]*1.4); x.closePath(); x.fill(); ol(x,1.4); x.stroke(); }
  } else if(kind===2){
    // 공중 그네 — 두 그네와 링, 별
    for(const tr of [[120,212],[270,252]]){ x.strokeStyle='rgba(16,8,10,.85)'; x.lineWidth=2.4; x.beginPath(); x.moveTo(tr[0]-34,86); x.lineTo(tr[0]-34,tr[1]); x.moveTo(tr[0]+34,86); x.lineTo(tr[0]+34,tr[1]); x.stroke(); x.strokeStyle=hexA(pal.accent,0.9); x.lineWidth=6; x.lineCap='round'; x.beginPath(); x.moveTo(tr[0]-44,tr[1]); x.lineTo(tr[0]+44,tr[1]); x.stroke(); x.strokeStyle='rgba(16,8,10,.8)'; x.lineWidth=1.2; x.beginPath(); x.moveTo(tr[0]-44,tr[1]-2.4); x.lineTo(tr[0]+44,tr[1]-2.4); x.stroke(); }
    x.strokeStyle='rgba(16,8,10,.85)'; x.lineWidth=2; x.beginPath(); x.moveTo(195,86); x.lineTo(195,296); x.stroke();
    x.strokeStyle=hexA(pal.accent,0.85); x.lineWidth=5; x.beginPath(); x.arc(195,330,34,0,TAU); x.stroke();
    drawGlow(x,195,330,70,'#ffb35c',0.2);
    // crescent moon
    x.fillStyle=hexA(pal.cream,0.75); x.beginPath(); x.arc(330,150,26,0.4,TAU-0.4); x.arc(340,142,22,TAU-0.4,0.4,true); x.fill();
    for(let i=0;i<14;i++){ const sx=(i*61+17)%W, sy=108+((i*37)%120); x.fillStyle=hexA(pal.accent,0.55+0.35*Math.sin(i*1.7)); x.beginPath(); x.arc(sx,sy,(i%3)*0.6+1.1,0,TAU); x.fill(); }
  } else {
    // 자정의 대천막 / midnight — 거대한 시계판 (11:59) + 별
    drawGlow(x,195,262,180,'#ffd76a',0.22);
    x.fillStyle='#f1e4c4'; x.beginPath(); x.arc(195,262,112,0,TAU); x.fill();
    x.strokeStyle='#d4a017'; x.lineWidth=9; x.stroke();
    x.strokeStyle='rgba(16,8,10,.85)'; x.lineWidth=2.2; x.beginPath(); x.arc(195,262,112,0,TAU); x.stroke();
    const fgx=x.createRadialGradient(195,262,10,195,262,112); fgx.addColorStop(0,'rgba(255,248,224,.9)'); fgx.addColorStop(0.7,'rgba(226,206,170,.75)'); fgx.addColorStop(1,'rgba(120,90,80,.7)');
    x.fillStyle=fgx; x.beginPath(); x.arc(195,262,104,0,TAU); x.fill();
    for(let i=0;i<12;i++){ const a=i/12*TAU; const r0=78, r1=(i%3===0)?94:88; x.strokeStyle='rgba(30,14,18,.85)'; x.lineWidth=(i%3===0)?5:2.6; x.lineCap='round'; x.beginPath(); x.moveTo(195+Math.cos(a)*r0,262+Math.sin(a)*r0); x.lineTo(195+Math.cos(a)*r1,262+Math.sin(a)*r1); x.stroke(); }
    x.strokeStyle='rgba(30,14,18,.35)'; x.lineWidth=1.4; x.beginPath(); x.arc(195,262,66,0,TAU); x.stroke();
    x.fillStyle='rgba(30,14,18,.55)'; x.font='900 11px Georgia,serif'; x.textAlign='center'; x.fillText('XII',195,190); x.fillText('XI',116,220); x.fillText('I',274,220);
    for(let i=0;i<26;i++){ const sx=(i*73+11)%W, sy=104+((i*41)%78); x.fillStyle=hexA('#ffe08a',0.35+0.4*Math.abs(Math.sin(i*1.3))); x.beginPath(); x.arc(sx,sy,(i%3)*0.5+1,0,TAU); x.fill(); }
  }
}
function makeFar(kind){
  const o=off(), x=o.x, pal=getPal(kind);
  const isDawn=kind==='dawn';
  const g1=x.createLinearGradient(0,0,0,H); g1.addColorStop(0,pal.bg1); g1.addColorStop(0.52,pal.bg0); g1.addColorStop(1,'#060309'); x.fillStyle=g1; x.fillRect(0,0,W,H);
  if(!isDawn){
    const ax=W/2, ay=44, RD=1100, N=18;
    for(let i=0;i<N;i++){
      const a0=Math.PI*(0.06+i*(0.88/N)), a1=Math.PI*(0.06+(i+1)*(0.88/N));
      x.beginPath(); x.moveTo(ax,ay); x.lineTo(ax+Math.cos(a0)*RD, ay+Math.sin(a0)*RD); x.lineTo(ax+Math.cos(a1)*RD, ay+Math.sin(a1)*RD); x.closePath();
      x.fillStyle=(i%2)?hexA(pal.c1,0.5):hexA(pal.c2,0.42); x.fill();
      x.strokeStyle=hexA(pal.cream,0.08); x.lineWidth=1; x.beginPath(); x.moveTo(ax,ay); x.lineTo(ax+Math.cos(a0)*RD, ay+Math.sin(a0)*RD); x.stroke();
    }
    const rg=x.createRadialGradient(W/2,260,40,W/2,260,360); rg.addColorStop(0,hexA(pal.glow,0.26)); rg.addColorStop(0.55,'rgba(0,0,0,0)'); rg.addColorStop(1,'rgba(6,3,8,.7)'); x.fillStyle=rg; x.fillRect(0,0,W,H);
    drawCurtainSide(x,pal,true); drawCurtainSide(x,pal,false);
    const pg=x.createLinearGradient(0,0,0,86); pg.addColorStop(0,hexA(pal.c1,0.95)); pg.addColorStop(1,hexA(pal.bg0,0.95)); x.fillStyle=pg; x.fillRect(0,0,W,86);
    drawValance(x,pal);
    drawBunting(x,pal,104,26);
    drawBunting(x,pal,150,20);
    drawMotif(x,pal,(kind==='midnight')?3:kind);
  } else {
    const sg=x.createLinearGradient(0,0,0,470); sg.addColorStop(0,'#2a1848'); sg.addColorStop(0.45,'#c0503a'); sg.addColorStop(0.78,'#ff9a5a'); sg.addColorStop(1,'#ffd88a'); x.fillStyle=sg; x.fillRect(0,0,W,470);
    for(let i=0;i<15;i++){ const a=-Math.PI/2+(i-7)*0.19; x.fillStyle=hexA('#ffe6a8',0.10); x.beginPath(); x.moveTo(195,470); x.lineTo(195+Math.cos(a-0.05)*700,470+Math.sin(a-0.05)*700); x.lineTo(195+Math.cos(a+0.05)*700,470+Math.sin(a+0.05)*700); x.closePath(); x.fill(); }
    const sun=x.createRadialGradient(195,470,10,195,470,170); sun.addColorStop(0,'rgba(255,246,214,.98)'); sun.addColorStop(0.35,'rgba(255,220,140,.8)'); sun.addColorStop(1,'rgba(255,170,90,0)'); x.fillStyle=sun; x.fillRect(0,170,W,420);
    x.fillStyle='rgba(255,220,190,.28)'; for(const cl of [[70,120,60,12],[300,90,80,14],[210,160,70,11],[110,300,90,14],[320,280,70,12]]){ x.beginPath(); x.ellipse(cl[0],cl[1],cl[2],cl[3],0,0,TAU); x.fill(); }
    drawCurtainSide(x,pal,true); drawCurtainSide(x,pal,false);
    drawBunting(x,pal,120,24);
  }
  drawAudienceFar(x,pal,isDawn);
  const fg=x.createLinearGradient(0,520,0,H); fg.addColorStop(0,'rgba(6,3,8,0)'); fg.addColorStop(0.32,hexA(pal.floor,0.92)); fg.addColorStop(1,'#060309'); x.fillStyle=fg; x.fillRect(0,520,W,H-520);
  const vg=x.createRadialGradient(W/2,H*0.45,H*0.24,W/2,H*0.5,H*0.8); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(0.7,'rgba(0,0,0,.14)'); vg.addColorStop(1,'rgba(0,0,0,.6)'); x.fillStyle=vg; x.fillRect(0,0,W,H);
  return o.c;
}
function getStatic(kind){ const k=String(kind); if(!STATIC[k]) STATIC[k]=makeFar(typeof kind==='number'?kind:kind); return STATIC[k]; }

function drawBeams(c,t,kind,pal){
  const cols=[pal.beam, pal.glow, pal.accent];
  const srcs=[[70,62,-0.26],[320,62,0.26],[195,40,0.0]];
  for(let i=0;i<srcs.length;i++){
    const s=srcs[i], sway=Math.sin(t*0.5+i*1.9)*0.15+(i===2?Math.sin(t*0.33)*0.07:0), a=s[2]+sway, len=620, wTop=6, wBot=64;
    const tx=s[0]+Math.sin(a)*len, ty=s[1]+Math.cos(a)*len*0.95;
    const dx=Math.cos(a), dy=-Math.sin(a);
    c.save(); c.globalCompositeOperation='lighter';
    const gr=c.createLinearGradient(s[0],s[1],tx,ty); gr.addColorStop(0,hexA(cols[i],0.40)); gr.addColorStop(0.45,hexA(cols[i],0.13)); gr.addColorStop(1,hexA(cols[i],0));
    c.fillStyle=gr; c.beginPath(); c.moveTo(s[0]-wTop*dx,s[1]-wTop*dy); c.lineTo(s[0]+wTop*dx,s[1]+wTop*dy); c.lineTo(tx+wBot*dx,ty+wBot*dy); c.lineTo(tx-wBot*dx,ty-wBot*dy); c.closePath(); c.fill();
    drawGlow(c,s[0],s[1],24,cols[i],0.85); c.restore();
  }
  for(let i=0;i<3;i++) drawGlow(c, LANES[i], HIT_Y-8, 66+PULSE*14, pal.accent, 0.2+PULSE*0.16);
}
function drawAudienceLive(c,t,pal){
  const rows=[{y:500,n:16,hr:7,seed:1},{y:534,n:12,hr:9,seed:7}];
  for(const row of rows){
    for(let i=0;i<row.n;i++){
      const cx=(i+0.5)*(W/row.n), ph=i*1.7+row.seed;
      const bob=Math.sin(t*2.2+ph)*1.5+PULSE*2.6*Math.sin(t*9+ph);
      c.fillStyle='rgba(8,4,12,.94)'; c.beginPath(); c.arc(cx, row.y-8+bob, row.hr, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(cx, row.y+8+bob, row.hr*1.5, row.hr*1.1, 0, Math.PI, 0); c.fill();
      if(PULSE>0.2){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=PULSE*0.6; c.strokeStyle=pal.accent; c.lineWidth=1.4; c.beginPath(); c.arc(cx, row.y-8+bob, row.hr+0.8, Math.PI*1.15, Math.PI*1.85); c.stroke(); c.restore(); }
      if(PULSE>0.55 && ((i+row.seed)%3!==0)){
        const hy=row.y-22+bob-PULSE*8;
        c.fillStyle=hexA(pal.cream,0.8); c.beginPath(); c.arc(cx-4,hy,2.1,0,TAU); c.arc(cx+4,hy,2.1,0,TAU); c.fill();
        if(PULSE>0.8) drawGlow(c, cx, hy, 10, pal.accent, 0.55);
      }
    }
  }
  for(let i=0;i<6;i++){ const s=Math.sin(t*0.9+i*2.1); if(s>0.7&&PULSE>0.25){ const dy=((t*46+i*37)%70); drawGlow(c, 30+i*62+Math.sin(t*3+i)*10, 492-dy, 6, pal.accent, 0.5*(1-dy/70)); } }
}
function drawZoneLive(c,t,kind,pal){
  drawBeams(c,t,kind,pal);
  for(let i=0;i<16;i++){ const ph=i*1.37; const x=((i*67+Math.sin(t*0.4+ph)*40)%W+W)%W; const y=140+((i*53+t*(10+(i%4)*4))%420); const a=0.2+0.3*Math.abs(Math.sin(t*1.3+ph)); drawGlow(c,x,y,5+(i%3)*2,pal.haze,a*0.55); }
  const lx=[52,120,270,338];
  for(let i=0;i<lx.length;i++){ const x=lx[i], sway=Math.sin(t*1.3+i*1.7)*5, y=120+Math.sin(t*1.6+i)*2;
    c.strokeStyle='rgba(16,8,10,.8)'; c.lineWidth=1.4; c.beginPath(); c.moveTo(x,88); c.quadraticCurveTo(x+sway*0.5,100,x+sway,y-8); c.stroke();
    drawGlow(c, x+sway, y+2, 22+Math.sin(t*7+i)*2, pal.glow, 0.5);
    c.fillStyle=pal.accent; c.beginPath(); c.ellipse(x+sway,y,6,8,0,0,TAU); c.fill(); ol(c,1.6); c.stroke();
    c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.arc(x+sway-1.5,y-2,1.8,0,TAU); c.fill();
  }
  if(kind===0){
    for(const bx of [46,344]){
      for(let k=0;k<3;k++){ const fh=16+Math.sin(t*9+k*2+bx)*5; c.save(); c.globalCompositeOperation='lighter';
        c.fillStyle=k===0?'rgba(255,120,40,.75)':(k===1?'rgba(255,190,70,.7)':'rgba(255,240,180,.65)');
        c.beginPath(); c.moveTo(bx-10+k*4,468); c.quadraticCurveTo(bx-4+k*3+Math.sin(t*8+k)*4,468-fh*0.6,bx+Math.sin(t*7+k*2)*3,468-fh); c.quadraticCurveTo(bx+6-k*2,468-fh*0.5,bx+10-k*4,468); c.closePath(); c.fill(); c.restore(); }
      drawGlow(c,bx,452,44+Math.sin(t*8)*6,'#ff8a3c',0.6);
    }
  } else if(kind===1){
    for(let i=0;i<5;i++){ const gx=[80,150,250,320,205][i], gy=[170,120,140,200,90][i], s=0.5+0.5*Math.sin(t*1.8+i*1.3); if(s>0.55){ drawGlow(c,gx,gy,14*s,'#dff4ff',0.8); c.save(); c.globalCompositeOperation='lighter'; c.strokeStyle='rgba(230,246,255,.9)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx-10*s,gy); c.lineTo(gx+10*s,gy); c.moveTo(gx,gy-10*s); c.lineTo(gx,gy+10*s); c.stroke(); c.restore(); } }
    drawGlow(c,195,250,110+Math.sin(t*1.2)*10,'#8fdcff',0.18);
  } else if(kind===2){
    const sw=Math.sin(t*1.5)*24;
    c.strokeStyle='rgba(16,8,10,.85)'; c.lineWidth=2.2; c.beginPath(); c.moveTo(120,86); c.lineTo(120+sw,470); c.moveTo(270,86); c.lineTo(270+sw,470); c.stroke();
    c.strokeStyle=hexA(pal.accent,0.85); c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(106+sw,470); c.lineTo(284+sw,470); c.stroke();
    c.fillStyle='rgba(10,5,14,.9)'; c.beginPath(); c.arc(195+sw,486,10,0,TAU); c.fill(); c.beginPath(); c.ellipse(195+sw,510,9,20,0,0,TAU); c.fill();
    c.strokeStyle='rgba(10,5,14,.9)'; c.lineWidth=5; c.beginPath(); c.moveTo(195+sw,492); c.lineTo(180+sw,470); c.moveTo(195+sw,492); c.lineTo(210+sw,470); c.stroke();
    for(let i=0;i<8;i++){ const sx=[40,340,70,300,150,240,30,360][i], sy=[150,130,260,290,110,360,360,220][i], s=0.5+0.5*Math.sin(t*2+i*1.9); drawGlow(c,sx,sy,7*s+2,pal.accent,0.8*s+0.2); }
  } else if(kind===3||kind==='midnight'){
    drawClockHand(c,195,262,354+Math.sin(t*1.5)*0.6,78,'#ffd76a',4.5);
    drawClockHand(c,195,262,359.5,54,'#ffe6a8',5.5);
    drawGlow(c,195,262,26,'#ffd76a',0.7);
    c.fillStyle='#2a1020'; c.beginPath(); c.arc(195,262,7,0,TAU); c.fill(); c.fillStyle=pal.accent; c.beginPath(); c.arc(195,262,4,0,TAU); c.fill();
    for(let i=0;i<10;i++){ const sx=(i*97+31)%W, sy=120+((i*53)%90), s=0.5+0.5*Math.sin(t*2.4+i); drawGlow(c,sx,sy,5+3*s,pal.accent,0.5*s+0.2); }
  }
  drawAudienceLive(c,t,pal);
}
function laneHot(i){
  if(typeof R==='undefined'||!R||!R.notes) return false;
  for(const n of R.notes){ if(!n.resolved&&n.type!=='dodge'&&n.lane===i&&Math.abs(R.clock-n.t)<WIN) return true; }
  return false;
}
function drawPad(c,x,i,pal,t){
  const active=(typeof P!=='undefined'&&P&&P.lane===i&&typeof scene!=='undefined'&&scene==='play');
  const hot=laneHot(i), cy=HIT_Y+8;
  drawGlow(c, x, cy, 42+(hot?12:0)+PULSE*10, hot?'#fff2c8':pal.accent, active?0.5:0.26);
  c.save(); c.translate(x,cy);
  c.strokeStyle=hexA(hot?'#ffffff':pal.accent, active?0.95:0.55); c.lineWidth=active?3.2:2.2; c.beginPath(); c.ellipse(0,0,36,13,0,0,TAU); c.stroke();
  c.strokeStyle=hexA(pal.cream,0.35); c.lineWidth=1.2; c.beginPath(); c.ellipse(0,0,30,10.5,0,0,TAU); c.stroke();
  if(PULSE>0.02){ c.globalCompositeOperation='lighter'; c.globalAlpha=PULSE*0.7; c.strokeStyle='#fff0c8'; c.lineWidth=2; c.beginPath(); c.ellipse(0,0,36+PULSE*10,13+PULSE*4,0,0,TAU); c.stroke(); c.globalCompositeOperation='source-over'; c.globalAlpha=1; }
  c.fillStyle=hexA(pal.cream, active?0.95:0.6); c.font='900 11px system-ui,sans-serif'; c.textAlign='center'; c.fillText(['A','S','D'][i],0,3);
  c.restore();
}
function drawStage(c,t,kind){
  const pal=getPal(kind), TOP=196, BOT=HIT_Y;
  // 3-lane runway (perspective trapezoids)
  for(let i=0;i<3;i++){
    const cxB=LANES[i], cxT=W/2+(LANES[i]-W/2)*0.34;
    c.beginPath(); c.moveTo(cxT-13,TOP); c.lineTo(cxT+13,TOP); c.lineTo(cxB+44,BOT); c.lineTo(cxB-44,BOT); c.closePath();
    const gr=c.createLinearGradient(0,TOP,0,BOT); gr.addColorStop(0,'rgba(255,255,255,0)'); gr.addColorStop(0.5,hexA(pal.beam,0.05)); gr.addColorStop(1,hexA(pal.accent,0.17));
    c.fillStyle=gr; c.fill();
    c.strokeStyle=hexA(pal.cream,0.22); c.lineWidth=1.6; c.beginPath(); c.moveTo(cxT-13,TOP); c.lineTo(cxB-44,BOT); c.moveTo(cxT+13,TOP); c.lineTo(cxB+44,BOT); c.stroke();
    c.save(); c.setLineDash([8,10]); c.strokeStyle=hexA(pal.accent,0.26); c.lineWidth=1.4; c.beginPath(); c.moveTo(cxT,TOP); c.lineTo(cxB,BOT); c.stroke(); c.restore();
  }
  // runway floor sheen
  const sh=c.createLinearGradient(0,440,0,BOT); sh.addColorStop(0,'rgba(0,0,0,0)'); sh.addColorStop(1,hexA(pal.beam,0.09)); c.fillStyle=sh; c.fillRect(0,440,W,BOT-440);
  // judgement line
  c.fillStyle='rgba(10,5,8,.86)'; c.fillRect(0,HIT_Y-6,W,20);
  const lg=c.createLinearGradient(0,0,W,0); lg.addColorStop(0,hexA(pal.accent,0.35)); lg.addColorStop(0.5,pal.accent); lg.addColorStop(1,hexA(pal.accent,0.35));
  c.fillStyle=lg; c.fillRect(0,HIT_Y-2,W,4);
  c.fillStyle=hexA(pal.cream,0.85); c.fillRect(0,HIT_Y-5.5,W,1.5);
  for(let i=0;i<3;i++) drawPad(c, LANES[i], i, pal, t);
  // footlights along apron
  for(let i=0;i<13;i++){ const fx=15+i*30; drawGlow(c, fx, HIT_Y+17, 8+PULSE*4, pal.accent, 0.5+PULSE*0.3); c.fillStyle=hexA(pal.cream,0.9); c.beginPath(); c.arc(fx,HIT_Y+17,2.2,0,TAU); c.fill(); }
  // apron
  const ap=c.createLinearGradient(0,HIT_Y+18,0,H); ap.addColorStop(0,'#1a0b12'); ap.addColorStop(1,'#090408'); c.fillStyle=ap; c.fillRect(0,HIT_Y+18,W,H-HIT_Y-18);
  c.strokeStyle=hexA(pal.accent,0.32); c.lineWidth=2; c.beginPath(); for(let x=-13;x<=W;x+=26){ c.quadraticCurveTo(x+13,HIT_Y+30,x+26,HIT_Y+20); } c.stroke();
  // side pillars of the proscenium
  for(const side of [0,1]){ c.save(); if(side){ c.translate(W,0); c.scale(-1,1); } const pg=c.createLinearGradient(0,0,16,0); pg.addColorStop(0,hexA(pal.c1,0.9)); pg.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=pg; c.fillRect(0,HIT_Y-6,16,36); c.restore(); }
}
function drawBG(c,t,kind,opt){
  opt=opt||{}; const pal=getPal(kind);
  c.drawImage(getStatic(kind),0,0,W,H);
  drawZoneLive(c,t,kind,pal);
  if(opt.stage) drawStage(c,t,kind);
  if(opt.grain!==false) c.drawImage(grain(),0,0,W,H);
}

/* ---------- GameSprites : 캐릭터·적·보스·노트·필살 컷인 ---------- */
function shadow(c,x,y,rx,ry,a){ c.save(); c.fillStyle='rgba(0,0,0,'+(a==null?0.4:a)+')'; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,TAU); c.fill(); c.restore(); }
function limb(c,x1,y1,x2,y2,w,col){
  c.lineCap='round'; c.strokeStyle='#160a0c'; c.lineWidth=w+5; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
}
/* ----- 아리 : 관절형 칼춤 곡예사 (붉은 깃털·리본·커브드 블레이드) ----- */
function drawAri(c,p,t){
  const bx=p.x, by=HIT_Y+10;
  shadow(c,bx,by+1,26,7,0.46);
  const hurt=p.hurt>0, dodging=p.dodge>0, sl=p.slash>0?1-p.slash/0.24:0;
  const lunge=p.slash>0?Math.sin(sl*Math.PI):0;
  const stride=Math.sin((p.walkT||0)*10)*Math.min(1,(p.moving||0)*1.5);
  c.save(); c.translate(bx,by); c.scale(p.face||1,1);
  const crouch=dodging?Math.sin(clamp(1-p.dodge/0.3,0,1)*Math.PI):0;
  c.translate(0, crouch*12 + Math.sin(t*3)*0.8);
  const SK=hurt?'#ffffff':'#fbdcc0', DR=hurt?'#ffffff':'#c9281f', NV=hurt?'#ffffff':'#232a4a', GD=hurt?'#ffffff':'#ffd24a', BT=hurt?'#ffffff':'#3a2010';
  // 다리
  let fkx=9+lunge*3+stride*2, fky=-17, ffx=12+lunge*10+stride*4, ffy=-1;
  let bkx=-9-lunge*2-stride*2, bky=-17, bfx=-13-lunge*9-stride*4, bfy=-1;
  if(dodging){ fkx=13; fky=-22; ffx=7; ffy=-6; bkx=-9; bky=-22; bfx=-13; bfy=-4; }
  limb(c,-4,-34,bkx,bky,6.5,NV); limb(c,bkx,bky,bfx,bfy,5.5,SK);
  c.fillStyle=BT; c.beginPath(); c.ellipse(bfx-1,bfy+1,7.5,4,0,0,TAU); c.fill(); ol(c,2); c.stroke();
  limb(c,4,-34,fkx,fky,7,NV); limb(c,fkx,fky,ffx,ffy,6,SK);
  c.fillStyle=hurt?'#fff':'#5a3418'; c.beginPath(); c.ellipse(ffx+1,ffy+1,8,4.2,0,0,TAU); c.fill(); ol(c,2); c.stroke();
  c.fillStyle=GD; c.fillRect(ffx-4,ffy-4,8,2.4);
  // 스커트 (크림 줄무늬)
  const sway=Math.sin(t*4)*1.4 - lunge*5;
  c.beginPath(); c.moveTo(-10,-43); c.lineTo(10,-43); c.quadraticCurveTo(19+sway,-31,20+sway*1.6,-19);
  c.quadraticCurveTo(12+sway,-15,6+sway,-20); c.quadraticCurveTo(0+sway,-15,-6+sway,-20); c.quadraticCurveTo(-12+sway,-15,-20+sway*1.6,-19); c.quadraticCurveTo(-19+sway,-31,-10,-43); c.closePath();
  c.fillStyle=hurt?'#fff':lgrad(c,0,-43,0,-17,[[0,'#e03a2e'],[1,'#a31f1a']]); c.fill(); ol(c,2.6); c.stroke();
  c.save(); c.clip(); c.fillStyle=hurt?'#fff':'#f6e7c8';
  for(const sx of [-13,-3,7]){ c.beginPath(); c.moveTo(sx,-44); c.lineTo(sx+5,-44); c.lineTo(sx+5+sway,-15); c.lineTo(sx+sway,-15); c.closePath(); c.fill(); }
  c.restore();
  c.strokeStyle=GD; c.lineWidth=2; c.beginPath(); c.moveTo(-19+sway*1.6,-20); c.quadraticCurveTo(0+sway,-24,19+sway*1.6,-20); c.stroke();
  // 몸통 (크림 코르셋 + 붉은 옆판)
  c.beginPath(); c.moveTo(-12,-60); c.lineTo(12,-60); c.lineTo(9,-41); c.lineTo(-9,-41); c.closePath(); fillOl(c, hurt?'#fff':'#f6e7c8', 2.6);
  c.fillStyle=DR; c.beginPath(); c.moveTo(-12,-60); c.lineTo(-6,-60); c.lineTo(-4,-41); c.lineTo(-9,-41); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(12,-60); c.lineTo(6,-60); c.lineTo(4,-41); c.lineTo(9,-41); c.closePath(); c.fill();
  c.strokeStyle=DR; c.lineWidth=1.6; for(let k=0;k<3;k++){ const yy=-56+k*5; c.beginPath(); c.moveTo(-3,yy); c.lineTo(3,yy+3); c.moveTo(3,yy); c.lineTo(-3,yy+3); c.stroke(); }
  c.fillStyle=GD; c.beginPath(); c.arc(0,-46,2.2,0,TAU); c.fill();
  // 목 & 러프 칼라
  c.fillStyle=SK; c.fillRect(-3,-64,6,6);
  c.fillStyle=hurt?'#fff':'#f6e7c8'; for(let k=-2;k<=2;k++){ c.beginPath(); c.arc(k*4.2,-61+(k%2?1.4:0),4,0,TAU); c.fill(); ol(c,1.6); c.stroke(); }
  // 뒷팔
  limb(c,-10,-57,-17,-47,4.8,SK);
  // 머리 (뒷머리 → 얼굴 → 앞머리)
  c.fillStyle=NV; c.beginPath(); c.ellipse(-3,-72,13,14,0,0,TAU); c.fill(); ol(c,2.4); c.stroke();
  c.beginPath(); c.moveTo(-12,-72); c.quadraticCurveTo(-22,-64,-17,-50); c.quadraticCurveTo(-12,-56,-8,-64); c.closePath(); c.fill(); ol(c,2); c.stroke();
  c.beginPath(); c.arc(2,-72,10.5,0,TAU); fillOl(c, SK, 2.4);
  if(hurt){ c.strokeStyle='#160a0c'; c.lineWidth=1.8; c.beginPath(); c.moveTo(4,-75); c.lineTo(9,-70); c.moveTo(9,-75); c.lineTo(4,-70); c.stroke(); }
  else {
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(6,-73,3.2,3.8,0,0,TAU); c.fill();
    c.fillStyle=hurt?'#fff':'#c22e28'; c.beginPath(); c.arc(6.6,-73,2,0,TAU); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(5.8,-74.2,0.9,0,TAU); c.fill();
    c.strokeStyle=NV; c.lineWidth=1.6; c.beginPath(); c.moveTo(2.5,-78.5); c.lineTo(9.5,-77); c.stroke();
  }
  c.fillStyle='rgba(224,104,90,.55)'; c.beginPath(); c.arc(8,-67.5,2,0,TAU); c.fill();
  c.strokeStyle='#a3261f'; c.lineWidth=1.4; c.beginPath(); c.moveTo(5,-66); c.quadraticCurveTo(7,-65,9,-66.5); c.stroke();
  // 앞머리 + 붉은 머리카락
  c.fillStyle=NV; c.beginPath(); c.moveTo(-9,-76); c.quadraticCurveTo(-4,-86,6,-84); c.quadraticCurveTo(13,-82,12,-74); c.quadraticCurveTo(6,-79,2,-76); c.quadraticCurveTo(-3,-79,-9,-76); c.closePath(); c.fill(); ol(c,2); c.stroke();
  c.fillStyle=hurt?'#fff':'#e2372f'; c.beginPath(); c.moveTo(-6,-80); c.lineTo(-2,-83); c.lineTo(-1,-75); c.lineTo(-5,-74); c.closePath(); c.fill();
  // 모자 & 깃털
  c.fillStyle=DR; c.beginPath(); c.ellipse(-1,-84,9,3.4,-0.15,0,TAU); c.fill(); ol(c,2); c.stroke();
  c.beginPath(); c.moveTo(-8,-85); c.quadraticCurveTo(-7,-95,1,-95); c.quadraticCurveTo(7,-94,7,-85); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
  c.strokeStyle=GD; c.lineWidth=2; c.beginPath(); c.moveTo(-7,-87.5); c.quadraticCurveTo(0,-89.5,7,-87.5); c.stroke();
  const fw=Math.sin(t*5+(p.walkT||0)*6)*0.16 - lunge*0.55;
  c.save(); c.translate(-4,-91); c.rotate(-0.45+fw);
  c.beginPath(); c.moveTo(0,0); c.bezierCurveTo(-10,-16,-25,-27,-38,-21); c.bezierCurveTo(-27,-14,-14,-5,-2,4); c.closePath(); c.fillStyle=hurt?'#fff':'#e2372f'; c.fill(); ol(c,2.2); c.stroke();
  c.beginPath(); c.moveTo(-26,-24); c.bezierCurveTo(-31,-24,-35,-22,-38,-21); c.bezierCurveTo(-32,-18,-28,-18,-23,-19); c.closePath(); c.fillStyle=hurt?'#fff':'#f6e7c8'; c.fill();
  c.strokeStyle='rgba(255,225,190,.85)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-1,1); c.bezierCurveTo(-12,-8,-23,-16,-33,-20); c.stroke();
  c.strokeStyle='rgba(60,10,10,.35)'; c.lineWidth=1; c.beginPath(); c.moveTo(-3,2); c.bezierCurveTo(-14,-4,-24,-12,-32,-18); c.stroke();
  c.restore();
  // 앞팔 + 커브드 블레이드
  const ang=p.slash>0? lerp(-2.1,0.95,1-Math.pow(1-sl,3)) : (-0.42+Math.sin(t*2)*0.06+stride*0.05);
  const sx0=10, sy0=-56, hx=sx0+Math.cos(ang)*21, hy=sy0+Math.sin(ang)*21;
  limb(c,sx0,sy0,hx,hy,4.8,DR);
  c.fillStyle=SK; c.beginPath(); c.arc(hx,hy,4,0,TAU); c.fill(); ol(c,1.8); c.stroke();
  c.save(); c.translate(hx,hy); c.rotate(ang);
  c.fillStyle=hurt?'#fff':lgrad(c,0,-5,0,5,[[0,'#fff6d8'],[0.5,'#ffe7a0'],[1,'#c8962a']]);
  c.beginPath(); c.moveTo(3,-3.4); c.quadraticCurveTo(28,-11,54,-5); c.quadraticCurveTo(29,4,3,3.4); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1.4; c.beginPath(); c.moveTo(7,-1); c.quadraticCurveTo(28,-7,48,-4.4); c.stroke();
  c.fillStyle=GD; rr(c,-3,-7.5,6,15,3); c.fill(); ol(c,1.8); c.stroke();
  c.strokeStyle=DR; c.lineWidth=2; c.beginPath(); c.moveTo(-2,6); c.quadraticCurveTo(-9,10,-6,16); c.stroke();
  c.restore();
  c.restore();
  if(dodging){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.5*Math.sin(clamp(1-p.dodge/0.3,0,1)*Math.PI); c.strokeStyle='#9fe6ff'; c.lineWidth=2.6; c.beginPath(); c.arc(bx, by-36, 34, 0, TAU); c.stroke(); c.restore(); }
  if(p.inv>0&&p.hurt<=0&&!dodging){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.2; c.strokeStyle='#ffe6b0'; c.lineWidth=2; c.beginPath(); c.arc(bx,by-36,32,0,TAU); c.stroke(); c.restore(); }
}
/* ----- 마리오 : 복화술 나무 인형 (공중에 떠다니는 동반자) ----- */
function drawMario(c,p,t){
  const side=(p.face>=0)?-1:1;
  const mx=clamp(p.x+side*46+Math.sin(t*2.1)*4, 26, W-26);
  const my=HIT_Y-122+Math.sin(t*2.6)*5;
  c.save(); c.translate(mx,my);
  c.strokeStyle='rgba(243,226,189,.42)'; c.lineWidth=1; c.beginPath(); c.moveTo(-8,-6); c.lineTo(-14,-38); c.moveTo(8,-6); c.lineTo(14,-38); c.stroke();
  c.strokeStyle='#e8dcc0'; c.lineWidth=3.5; c.lineCap='round'; c.beginPath(); c.moveTo(-17,-38); c.lineTo(17,-38); c.stroke(); ol(c,1.5); c.stroke();
  drawGlow(c,0,4,26,'#ffd76a',0.32);
  c.beginPath(); rr(c,-11,-2,22,22,7); fillOl(c, lgrad(c,-11,0,11,0,[[0,'#d99a52'],[1,'#9a6028']]),2.4);
  c.fillStyle='#c0392b'; c.beginPath(); c.moveTo(0,3); c.lineTo(-8,-1); c.lineTo(-8,7); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0,3); c.lineTo(8,-1); c.lineTo(8,7); c.closePath(); c.fill(); ol(c,1.2); c.stroke();
  c.fillStyle='#ffd76a'; c.beginPath(); c.arc(0,12,1.8,0,TAU); c.fill(); c.beginPath(); c.arc(0,17,1.8,0,TAU); c.fill();
  c.beginPath(); rr(c,-10,-24,20,20,7); fillOl(c, lgrad(c,-10,-24,10,-4,[[0,'#e8b06a'],[1,'#b4763a']]),2.4);
  c.fillStyle='#3a2010'; c.beginPath(); rr(c,-9,-32,15,9,3); c.fill(); ol(c,1.8); c.stroke(); c.fillStyle='#c0392b'; c.fillRect(-9,-26,15,3);
  c.fillStyle='#fff8e8'; c.beginPath(); c.arc(4,-16,3.2,0,TAU); c.fill(); ol(c,1.2); c.stroke(); c.fillStyle='#2a1408'; c.beginPath(); c.arc(4.6,-16,1.5,0,TAU); c.fill();
  c.strokeStyle='#2a1408'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-5,-18); c.lineTo(-1,-14); c.moveTo(-1,-18); c.lineTo(-5,-14); c.stroke();
  c.fillStyle='rgba(224,104,90,.8)'; c.beginPath(); c.arc(-6,-11,2,0,TAU); c.fill(); c.beginPath(); c.arc(6,-11,2,0,TAU); c.fill();
  c.strokeStyle='#2a1408'; c.lineWidth=1.6; c.beginPath(); c.arc(0,-9,4.2,0.2,Math.PI-0.2); c.stroke();
  c.restore();
}
/* ----- 적 유닛 (노트와 함께 내려오는 저주받은 꼭두각시들) ----- */
function drawClownUnit(c,t,ph,hit){
  const FL=hit;
  c.beginPath(); c.moveTo(0,-2); c.lineTo(15,14); c.lineTo(0,32); c.lineTo(-15,14); c.closePath(); fillOl(c, FL?'#fff':'#c0392b',2.6);
  c.fillStyle=FL?'#fff':'#ffd24a'; c.beginPath(); c.moveTo(0,4); c.lineTo(8,14); c.lineTo(0,24); c.lineTo(-8,14); c.closePath(); c.fill();
  c.strokeStyle='#160a0c'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-13,7); c.lineTo(-24,-3); c.moveTo(13,7); c.lineTo(24,-3); c.stroke();
  c.strokeStyle=FL?'#fff':'#c0392b'; c.lineWidth=4.4; c.beginPath(); c.moveTo(-13,7); c.lineTo(-24,-3); c.moveTo(13,7); c.lineTo(24,-3); c.stroke();
  const fa=t*5+ph; const fx=Math.sin(fa)*16, fy=-16-Math.abs(Math.cos(fa))*8;
  drawGlow(c,fx,fy,12,'#ffb14a',0.9); c.fillStyle='#fff0b0'; c.beginPath(); c.arc(fx,fy,3.4,0,TAU); c.fill();
  c.fillStyle=FL?'#fff':'#f8efe0'; c.beginPath(); c.ellipse(0,-2,17,6,0,0,TAU); c.fill(); ol(c,2); c.stroke();
  c.beginPath(); c.arc(0,-15,13,0,TAU); fillOl(c, FL?'#fff':'#f8efe0',2.6);
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*2,-25); c.quadraticCurveTo(s*14,-38,s*19,-24); c.quadraticCurveTo(s*10,-26,s*3,-22); c.closePath(); fillOl(c, FL?'#fff':(s<0?'#c0392b':'#ffd24a'),2); c.fillStyle='#f8efe0'; c.beginPath(); c.arc(s*19,-24,3,0,TAU); c.fill(); ol(c,1.4); c.stroke(); }
  c.fillStyle='#1a0808'; c.beginPath(); c.arc(-5,-17,1.8,0,TAU); c.arc(5,-17,1.8,0,TAU); c.fill();
  c.fillStyle=FL?'#fff':'#e0312a'; c.beginPath(); c.arc(0,-12,3.6,0,TAU); c.fill(); ol(c,1.4); c.stroke();
  c.strokeStyle='#1a0808'; c.lineWidth=1.8; c.beginPath(); c.arc(0,-8,5,0.25,Math.PI-0.25); c.stroke();
}
function drawAcrobatUnit(c,t,ph,hit){
  const FL=hit, sw=Math.sin(t*5+ph);
  c.strokeStyle='#160a0c'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-2,16); c.lineTo(-4+sw*2,32); c.stroke();
  c.strokeStyle=FL?'#fff':'#4f86d6'; c.lineWidth=3.6; c.beginPath(); c.moveTo(-2,16); c.lineTo(-4+sw*2,32); c.stroke();
  c.strokeStyle=FL?'#fff':'#f3e2bd'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(10,8); c.bezierCurveTo(30+sw*6,2,26+sw*8,-14,14,-8); c.stroke();
  c.strokeStyle=FL?'#fff':'#4f86d6'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-10,8); c.bezierCurveTo(-30-sw*6,2,-26-sw*8,-14,-14,-8); c.stroke();
  c.beginPath(); c.ellipse(0,6,12,16,0,0,TAU); fillOl(c, FL?'#fff':'#4f86d6',2.6);
  c.fillStyle=FL?'#fff':'#f3e2bd'; c.beginPath(); c.moveTo(-9,2); c.lineTo(9,2); c.lineTo(0,16); c.closePath(); c.fill();
  c.strokeStyle='#160a0c'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-10,0); c.lineTo(-22,-14+sw*2); c.moveTo(10,0); c.lineTo(22,-14-sw*2); c.stroke();
  c.strokeStyle=FL?'#fff':'#f3e2bd'; c.lineWidth=3.6; c.beginPath(); c.moveTo(-10,0); c.lineTo(-22,-14+sw*2); c.moveTo(10,0); c.lineTo(22,-14-sw*2); c.stroke();
  c.beginPath(); c.arc(0,-14,11,0,TAU); fillOl(c, FL?'#fff':'#f8e2c6',2.6);
  c.fillStyle=FL?'#fff':'#2a3a6a'; c.beginPath(); c.arc(0,-24,6,0,TAU); c.fill(); ol(c,2); c.stroke();
  c.beginPath(); c.arc(0,-18,10.5,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#1a1018'; c.beginPath(); c.arc(-4,-14,1.7,0,TAU); c.arc(4,-14,1.7,0,TAU); c.fill();
  c.strokeStyle='#c0392b'; c.lineWidth=1.8; c.beginPath(); c.arc(0,-10,4,0.25,Math.PI-0.25); c.stroke();
}
function drawLionUnit(c,t,ph,hit){
  const FL=hit;
  c.fillStyle=FL?'#fff':'#d4a017';
  for(let i=0;i<14;i++){ const a=i/14*TAU; c.beginPath(); c.moveTo(Math.cos(a-0.16)*19,-8+Math.sin(a-0.16)*19); c.lineTo(Math.cos(a)*32,-8+Math.sin(a)*32); c.lineTo(Math.cos(a+0.16)*19,-8+Math.sin(a+0.16)*19); c.closePath(); c.fill(); }
  ol(c,1.6); c.stroke();
  c.beginPath(); c.arc(0,-8,20,0,TAU); fillOl(c, FL?'#fff':'#e0a03c',2.8);
  c.fillStyle=FL?'#fff':'#f6e7c8'; c.beginPath(); c.ellipse(0,-1,10,7,0,0,TAU); c.fill(); ol(c,1.8); c.stroke();
  c.fillStyle='#3a1a14'; c.beginPath(); c.moveTo(-4,-4); c.lineTo(4,-4); c.lineTo(0,0); c.closePath(); c.fill();
  c.fillStyle='#1a0808'; c.beginPath(); c.arc(-8,-12,2.2,0,TAU); c.arc(8,-12,2.2,0,TAU); c.fill();
  c.strokeStyle='#1a0808'; c.lineWidth=2; c.beginPath(); c.moveTo(-13,-17); c.lineTo(-4,-14); c.moveTo(13,-17); c.lineTo(4,-14); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-4,2); c.lineTo(-2,6); c.lineTo(0,2); c.lineTo(2,6); c.lineTo(4,2); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-14,14); c.quadraticCurveTo(0,26,14,14); c.quadraticCurveTo(10,32,0,34); c.quadraticCurveTo(-10,32,-14,14); c.closePath(); fillOl(c, FL?'#fff':'#8f2150',2.4);
}
function drawUnit(c,unit,x,y,t,ph,hit){ c.save(); c.translate(x,y); if(hit) c.translate(rnd(-2,2),rnd(-1,1)); if(unit==='acrobat') drawAcrobatUnit(c,t,ph,hit); else if(unit==='lion') drawLionUnit(c,t,ph,hit); else drawClownUnit(c,t,ph,hit); c.restore(); }
function drawDodgeNote(c,x,y,t){
  drawGlow(c,x,y,34,'#ff4a5a',0.6);
  c.save(); c.translate(x,y);
  const pulse=1+0.08*Math.sin(t*14);
  c.strokeStyle='#ff6a70'; c.lineWidth=3; c.beginPath(); c.arc(0,0,26*pulse,0,TAU); c.stroke();
  c.fillStyle='rgba(40,6,10,.92)'; c.beginPath(); c.moveTo(0,-24); c.lineTo(22,16); c.lineTo(-22,16); c.closePath(); c.fill(); c.strokeStyle='#ffd24a'; c.lineWidth=2.5; c.stroke();
  c.fillStyle='#ffd24a'; c.font='900 22px system-ui,sans-serif'; c.textAlign='center'; c.fillText('!',0,9); c.textAlign='left';
  for(let k=0;k<2;k++){ c.fillStyle=k?'rgba(255,200,90,.5)':'rgba(255,110,70,.45)'; c.beginPath(); c.moveTo(-10+k*4,16); c.quadraticCurveTo(0,26+Math.sin(t*12+k)*5,10-k*4,16); c.closePath(); c.fill(); }
  c.restore();
}
function drawGoldNote(c,x,y,t){
  c.save(); c.translate(x,y); c.rotate(Math.sin(t*3)*0.2);
  c.fillStyle='#ffd24a'; c.beginPath(); for(let i=0;i<10;i++){ const a=i/10*TAU-Math.PI/2, r=i%2?11:25; c.lineTo(Math.cos(a)*r,Math.sin(a)*r); } c.closePath(); c.fill(); ol(c,2.4); c.stroke();
  c.fillStyle='#fff6d8'; c.beginPath(); c.arc(0,0,9,0,TAU); c.fill();
  c.fillStyle='#c0392b'; c.font='900 15px Georgia,serif'; c.textAlign='center'; c.fillText('♪',0,5.5); c.textAlign='left';
  c.restore();
}
function drawNote(c,n,y,t){
  const x=LANES[n.lane];
  if(n.type==='dodge'){ drawDodgeNote(c,x,y,t); return; }
  const gold=n.type==='gold';
  drawGlow(c,x,y,30,gold?'#ffd24a':'#ffcf9a',gold?0.72:0.42);
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.55+0.3*Math.sin(t*8); c.strokeStyle=gold?'#ffd24a':'#ffe6b0'; c.lineWidth=2.4; c.beginPath(); c.arc(x,y,31,0,TAU); c.stroke(); c.restore();
  if(gold) drawGoldNote(c,x,y,t);
  else drawUnit(c, n.unit||'clown', x, y, t, n.ph||0, false);
}
/* ----- 보스 4인 ----- */
function drawLumi(c,b,t){
  const FL=b.hit>0, tele=b.state==='tele';
  c.save(); c.translate(b.x+(tele?rnd(-2,2):0), b.y+Math.sin(t*2.6)*5);
  drawGlow(c,0,10,92,'#ff8a3c',0.5);
  for(let k=0;k<3;k++){ const a=t*3.2+k*TAU/3; const fx=Math.cos(a)*66, fy=-6-Math.abs(Math.sin(a))*44; drawGlow(c,fx,fy,20,'#ffb14a',0.9); c.fillStyle='#fff0b0'; c.beginPath(); c.arc(fx,fy,5.5,0,TAU); c.fill(); }
  c.beginPath(); c.moveTo(-30,64); c.lineTo(30,64); c.lineTo(20,4); c.lineTo(-20,4); c.closePath(); fillOl(c, FL?'#fff':lgrad(c,0,0,0,64,[[0,'#ff9a3c'],[1,'#c0392b']]),3);
  c.fillStyle=FL?'#fff':'#ffd24a'; for(const d of [[-10,26],[10,44],[0,56]]){ c.beginPath(); c.moveTo(d[0],d[1]-8); c.lineTo(d[0]+7,d[1]); c.lineTo(d[0],d[1]+8); c.lineTo(d[0]-7,d[1]); c.closePath(); c.fill(); }
  for(let i=0;i<7;i++){ const a=Math.PI*(0.08+i*0.14); const rx=Math.cos(a)*34, ry=8+Math.sin(a)*12; c.beginPath(); c.arc(rx,6+ry*0.3,8,0,TAU); fillOl(c, FL?'#fff':(i%2?'#ffd24a':'#c0392b'),2.2); }
  c.beginPath(); c.arc(0,-26,24,0,TAU); fillOl(c, FL?'#fff':'#f8efe0',3);
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*4,-44); c.quadraticCurveTo(s*30,-70,s*40,-40); c.quadraticCurveTo(s*22,-44,s*6,-36); c.closePath(); fillOl(c, FL?'#fff':(s<0?'#c0392b':'#ffd24a'),2.6); c.fillStyle='#f8efe0'; c.beginPath(); c.arc(s*40,-40,5,0,TAU); c.fill(); ol(c,2); c.stroke(); }
  for(const s of [-1,1]){ c.fillStyle='#1a0808'; c.beginPath(); c.ellipse(s*9,-30,6,7,0,0,TAU); c.fill(); drawGlow(c,s*9,-30,9,'#ffd24a',0.9); c.fillStyle='#ffe9a0'; c.beginPath(); c.ellipse(s*9,-30,3,4,0,0,TAU); c.fill(); }
  c.strokeStyle='#8f1f1a'; c.lineWidth=2.4; c.lineCap='round'; c.beginPath(); if(tele){ c.moveTo(-16,-40); c.lineTo(-4,-36); c.moveTo(16,-40); c.lineTo(4,-36); } else { c.moveTo(-16,-38); c.quadraticCurveTo(-9,-43,-3,-39); c.moveTo(16,-38); c.quadraticCurveTo(9,-43,3,-39); } c.stroke();
  c.fillStyle=FL?'#fff':'#e0312a'; c.beginPath(); c.arc(0,-24,6.5,0,TAU); c.fill(); ol(c,2.2); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(-2,-26,2,0,TAU); c.fill();
  c.strokeStyle='#1a0808'; c.lineWidth=2.6; c.beginPath(); c.arc(0,-18,12,0.25,Math.PI-0.25); c.stroke();
  if(tele){ c.fillStyle='#1a0808'; c.beginPath(); c.arc(0,-14,9,0,Math.PI); c.fill(); c.fillStyle='#fff'; c.fillRect(-7,-14,14,3); }
  c.save(); c.translate(52,26); c.rotate(-0.3);
  c.strokeStyle='#3a2010'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,16); c.lineTo(0,-10); c.stroke();
  for(let k=0;k<3;k++){ const fh=20+Math.sin(t*10+k)*6+(tele?8:0); c.fillStyle=k===0?'rgba(255,120,40,.8)':(k===1?'rgba(255,190,70,.75)':'rgba(255,240,180,.7)'); c.beginPath(); c.moveTo(-9+k*3,-10); c.quadraticCurveTo(-3+Math.sin(t*9+k)*3,-10-fh*0.6,Math.sin(t*8+k*2)*3,-10-fh); c.quadraticCurveTo(6-k*2,-10-fh*0.5,9-k*3,-10); c.closePath(); c.fill(); }
  c.restore();
  drawGlow(c,52,14,26,'#ff8a3c',0.6);
  if(tele){ c.strokeStyle='rgba(255,240,200,.8)'; c.lineWidth=3; c.beginPath(); c.arc(0,-26,34+Math.sin(t*20)*2,0,TAU); c.stroke(); }
  c.restore();
}
function drawSera(c,b,t){
  const FL=b.hit>0, tele=b.state==='tele', p2=b.phase===2;
  c.save(); c.translate(b.x+(tele?rnd(-2,2):0), b.y+Math.sin(t*2.2)*5);
  drawGlow(c,0,0,96,'#8fdcff',0.45);
  c.save(); c.rotate(Math.sin(t*1.2)*0.05);
  c.fillStyle=FL?'#fff':'#dbeefa'; c.beginPath(); c.ellipse(0,-8,58,74,0,0,TAU); c.fill(); ol(c,3.5); c.stroke();
  const gl=lgrad(c,-50,-70,50,60,[[0,'#e6f6ff'],[0.45,'#7fb8e8'],[1,'#274a8a']]); c.fillStyle=gl; c.beginPath(); c.ellipse(0,-8,48,64,0,0,TAU); c.fill(); ol(c,2); c.stroke();
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-28,-30); c.lineTo(-8,-54); c.moveTo(16,34); c.lineTo(34,12); c.stroke();
  c.strokeStyle='rgba(10,20,40,.75)'; c.lineWidth=2; c.beginPath(); c.moveTo(-10,-26); c.lineTo(2,0); c.lineTo(-8,22); c.lineTo(12,46); c.moveTo(2,0); c.lineTo(24,10); c.stroke();
  c.restore();
  for(let k=0;k<5;k++){ const a=t*1.4+k*TAU/5; const sx=Math.cos(a)*70, sy=Math.sin(a)*26-6; drawGlow(c,sx,sy,10,'#cfeaff',0.6); c.save(); c.translate(sx,sy); c.rotate(a); c.fillStyle=FL?'#fff':hexA('#dff4ff',0.9); c.beginPath(); c.moveTo(0,-11); c.lineTo(6,0); c.lineTo(0,11); c.lineTo(-6,0); c.closePath(); c.fill(); ol(c,2); c.stroke(); c.restore(); }
  c.beginPath(); c.moveTo(-46,92); c.quadraticCurveTo(-30,40,-16,12); c.lineTo(16,12); c.quadraticCurveTo(30,40,46,92); c.closePath(); fillOl(c, FL?'#fff':lgrad(c,0,12,0,92,[[0,'#3f6fc0'],[1,'#1b2f5e']]),3);
  c.fillStyle=FL?'#fff':hexA('#cfeaff',0.7); for(const d of [[-16,44],[10,58],[0,76]]){ c.beginPath(); c.moveTo(d[0],d[1]-7); c.lineTo(d[0]+6,d[1]); c.lineTo(d[0],d[1]+7); c.lineTo(d[0]-6,d[1]); c.closePath(); c.fill(); }
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*8,14); c.quadraticCurveTo(s*34,6,s*40,-16); c.quadraticCurveTo(s*24,-4,s*10,6); c.closePath(); fillOl(c,FL?'#fff':'#dbeefa',2.4); }
  c.fillStyle=FL?'#fff':'#e9f3fb'; c.fillRect(-6,2,12,14); ol(c,2); c.strokeRect(-6,2,12,14);
  c.beginPath(); c.ellipse(0,-26,22,25,0,0,TAU); fillOl(c, FL?'#fff':'#eef6fd',3);
  c.fillStyle=FL?'#fff':'#a9c9e6'; c.beginPath(); c.moveTo(-24,-34); c.quadraticCurveTo(-30,-64,-4,-62); c.quadraticCurveTo(26,-66,26,-34); c.lineTo(22,-16); c.quadraticCurveTo(30,-6,22,18); c.lineTo(14,10); c.quadraticCurveTo(18,-8,14,-30); c.quadraticCurveTo(4,-50,-8,-36); c.quadraticCurveTo(-14,-28,-14,-8); c.quadraticCurveTo(-18,-4,-20,14); c.quadraticCurveTo(-30,-4,-22,-22); c.closePath(); c.fill(); ol(c,2.6); c.stroke();
  for(let k=-2;k<=2;k++){ c.save(); c.translate(k*11,-52); c.rotate(k*0.16); c.fillStyle=FL?'#fff':hexA('#dff4ff',0.95); c.beginPath(); c.moveTo(0,-19-(2-Math.abs(k))*3); c.lineTo(6,2); c.lineTo(0,7); c.lineTo(-6,2); c.closePath(); c.fill(); ol(c,2); c.stroke(); c.restore(); }
  for(const s of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(s*8,-27,5.4,4.2,0,0,TAU); c.fill(); ol(c,1.6); c.stroke(); if(tele){ c.fillStyle=hexA('#8fdcff',0.95); c.beginPath(); c.arc(s*8,-27,4.6,0,TAU); c.fill(); drawGlow(c,s*8,-27,9,'#8fdcff',0.9);} else { c.fillStyle='#3f7fd4'; c.beginPath(); c.arc(s*8,-27,2.6,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(s*8-1,-28.4,1,0,TAU); c.fill(); } }
  c.strokeStyle='#3a5a8a'; c.lineWidth=2; c.beginPath(); c.moveTo(-14,-35); c.lineTo(-4,-32); c.moveTo(14,-35); c.lineTo(4,-32); c.stroke();
  c.fillStyle='#8fb8e8'; c.beginPath(); c.ellipse(0,-17,3.4,2,0,0,TAU); c.fill();
  if(p2){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.5; c.strokeStyle='#ff8ad8'; c.lineWidth=3; c.beginPath(); c.arc(0,-8,84,0,TAU); c.stroke(); c.restore(); }
  if(tele){ c.strokeStyle='rgba(240,250,255,.85)'; c.lineWidth=3; c.beginPath(); c.arc(0,-8,64+Math.sin(t*20)*2,0,TAU); c.stroke(); }
  c.restore();
}
function drawNoa(c,b,t){
  const FL=b.hit>0, tele=b.state==='tele';
  const sw=Math.sin(t*1.9)*0.06;
  c.save(); c.translate(b.x, b.y+Math.sin(t*2.2)*6);
  drawGlow(c,0,0,92,'#ffb35c',0.42);
  c.save(); c.rotate(sw);
  c.strokeStyle='rgba(243,226,189,.65)'; c.lineWidth=2.6; c.beginPath(); c.moveTo(-34,-60); c.lineTo(-34,-190); c.moveTo(34,-60); c.lineTo(34,-190); c.stroke();
  c.strokeStyle='#160a0c'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(-52,30); c.lineTo(52,30); c.stroke();
  c.strokeStyle=FL?'#fff':hexA('#ffd76a',0.95); c.lineWidth=6; c.beginPath(); c.moveTo(-50,30); c.lineTo(50,30); c.stroke();
  c.beginPath(); c.moveTo(-26,24); c.quadraticCurveTo(-22,-18,0,-20); c.quadraticCurveTo(22,-18,26,24); c.closePath(); fillOl(c, FL?'#fff':lgrad(c,0,-20,0,24,[[0,'#7a4fc0'],[1,'#3d2066']]),3);
  c.beginPath(); c.moveTo(-22,24); c.quadraticCurveTo(-34,60,-20,74); c.lineTo(-8,40); c.closePath(); fillOl(c, FL?'#fff':'#8f2150',2.4);
  c.beginPath(); c.moveTo(22,24); c.quadraticCurveTo(34,60,20,74); c.lineTo(8,40); c.closePath(); fillOl(c, FL?'#fff':'#8f2150',2.4);
  c.fillStyle=FL?'#fff':'#ffd76a'; c.beginPath(); c.arc(0,-4,5,0,TAU); c.fill(); ol(c,2); c.stroke();
  c.beginPath(); c.arc(-10,10,2.4,0,TAU); c.fill(); c.beginPath(); c.arc(10,10,2.4,0,TAU); c.fill();
  c.strokeStyle='#160a0c'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-12,24); c.lineTo(-16,46+Math.sin(t*3)*4); c.moveTo(12,24); c.lineTo(16,46+Math.sin(t*3+1)*4); c.stroke();
  c.strokeStyle=FL?'#fff':'#d9c9a0'; c.lineWidth=5; c.beginPath(); c.moveTo(-12,24); c.lineTo(-16,46+Math.sin(t*3)*4); c.moveTo(12,24); c.lineTo(16,46+Math.sin(t*3+1)*4); c.stroke();
  for(const s of [-1,1]){ c.fillStyle=FL?'#fff':'#f0c79a'; c.beginPath(); c.arc(s*40,26,6.5,0,TAU); c.fill(); ol(c,2); c.stroke(); }
  c.beginPath(); c.arc(0,-34,20,0,TAU); fillOl(c, FL?'#fff':'#f0c79a',3);
  c.fillStyle=FL?'#fff':'#241a30'; c.beginPath(); c.moveTo(-20,-40); c.quadraticCurveTo(-14,-60,4,-56); c.quadraticCurveTo(22,-56,20,-38); c.quadraticCurveTo(6,-46,-6,-42); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
  c.save(); c.translate(-8,-54); c.rotate(-0.18);
  c.fillStyle=FL?'#fff':'#2a1a44'; rr(c,-17,-26,34,26,4); c.fill(); ol(c,2.6); c.stroke();
  c.fillStyle=FL?'#fff':'#ffd76a'; c.fillRect(-17,-8,34,5);
  c.beginPath(); c.ellipse(0,0,24,5.5,0,0,TAU); fillOl(c, FL?'#fff':'#2a1a44',2.4);
  c.restore();
  c.strokeStyle=FL?'#fff':'#ffd76a'; c.lineWidth=2; c.beginPath(); c.arc(8,-34,7,0,TAU); c.stroke(); drawGlow(c,8,-34,8,'#ffe9a0',0.8); c.fillStyle='#fff'; c.beginPath(); c.arc(8,-34,2.4,0,TAU); c.fill();
  c.strokeStyle='#241a30'; c.lineWidth=3.4; c.lineCap='round'; c.beginPath(); c.moveTo(0,-25); c.quadraticCurveTo(-10,-21,-19,-26); c.moveTo(0,-25); c.quadraticCurveTo(10,-21,19,-26); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(-7,-36,4.4,3.4,0,0,TAU); c.fill(); ol(c,1.4); c.stroke(); c.fillStyle=FL?'#fff':'#241a30'; c.beginPath(); c.arc(-6.4,-36,2,0,TAU); c.fill();
  if(tele){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.8; c.strokeStyle='#ffe08a'; c.lineWidth=3; c.beginPath(); c.arc(0,-20,58+Math.sin(t*20)*2,0,TAU); c.stroke(); c.restore(); }
  c.restore();
  if(tele){ for(const s of [-1,1]){ const wy=Math.sin(t*10+s)*8; c.fillStyle='#3a2620'; c.beginPath(); c.arc(s*70,-10+wy,10,0,TAU); c.fill(); ol(c,2.4); c.stroke(); drawGlow(c,s*70,-10+wy,16,'#ffb35c',0.6); } }
  c.restore();
}
function drawArgo(c,b,t){
  const FL=b.hit>0, tele=b.state==='tele', p2=b.phase===2, ph=b.endless;
  c.save(); c.translate(b.x+(tele?rnd(-2,2):0), b.y+Math.sin(t*2.2)*5);
  drawGlow(c,0,-6,104,ph?'#a98cff':'#ffd76a',0.42);
  c.save(); c.translate(0,-26); c.rotate(p2?Math.sin(t*20)*0.02:0);
  c.strokeStyle=FL?'#fff':hexA(p2?'#ff5a7a':'#ffd76a',0.9); c.lineWidth=7; c.beginPath(); c.arc(0,0,86,0,TAU); c.stroke();
  c.strokeStyle=hexA('#f1e4c4',0.28); c.lineWidth=2; c.beginPath(); c.arc(0,0,76,0,TAU); c.stroke();
  for(let i=0;i<12;i++){ const a=i/12*TAU; c.strokeStyle=hexA('#ffe6a8',0.7); c.lineWidth=(i%3===0)?4:2; c.beginPath(); c.moveTo(Math.cos(a)*68,Math.sin(a)*68); c.lineTo(Math.cos(a)*76,Math.sin(a)*76); c.stroke(); }
  drawClockHand(c,0,0,354,54,'#ffe6a8',4); drawClockHand(c,0,0,359.5,38,'#fff3c8',5);
  c.restore();
  c.beginPath(); c.moveTo(-52,88); c.quadraticCurveTo(-50,16,-22,2); c.lineTo(22,2); c.quadraticCurveTo(50,16,52,88); c.closePath(); fillOl(c, FL?'#fff':lgrad(c,0,0,0,88,[[0,'#a3264e'],[1,'#4d1236']]),3.2);
  c.fillStyle=FL?'#fff':'#ffd76a'; c.beginPath(); c.moveTo(-14,4); c.lineTo(0,34); c.lineTo(14,4); c.lineTo(8,4); c.lineTo(0,22); c.lineTo(-8,4); c.closePath(); c.fill();
  for(const by of [40,52,64,76]){ c.beginPath(); c.arc(0,by,3.2,0,TAU); c.fill(); ol(c,1.4); c.stroke(); }
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*40,6,17,8,s*0.25,0,TAU); fillOl(c, FL?'#fff':'#ffd76a',2.6); for(let k=0;k<4;k++){ c.fillStyle=FL?'#fff':'#ffd76a'; c.fillRect(s*40-12+k*7,12,2.4,10); } }
  c.fillStyle=FL?'#fff':'#f6ead0'; c.beginPath(); c.moveTo(-9,4); c.lineTo(9,4); c.lineTo(5,24); c.lineTo(0,18); c.lineTo(-5,24); c.closePath(); c.fill(); ol(c,2); c.stroke();
  c.fillStyle=FL?'#fff':'#e0312a'; c.beginPath(); c.arc(0,12,4.4,0,TAU); c.fill(); ol(c,1.6); c.stroke();
  c.beginPath(); c.ellipse(0,-30,21,23,0,0,TAU); fillOl(c, FL?'#fff':'#efd4b4',3);
  c.fillStyle=FL?'#fff':'#f2efe6'; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*20,-44); c.quadraticCurveTo(s*30,-30,s*24,-8); c.quadraticCurveTo(s*18,-20,s*16,-38); c.closePath(); c.fill(); ol(c,2); c.stroke(); }
  c.save(); c.translate(0,-52);
  c.fillStyle=FL?'#fff':'#1c1024'; rr(c,-17,-34,34,34,4); c.fill(); ol(c,2.8); c.stroke();
  c.fillStyle=FL?'#fff':'#c0392b'; c.fillRect(-17,-12,34,7);
  c.fillStyle=FL?'#fff':'#ffd76a'; rr(c,-6,-26,12,12,2); c.fill(); c.fillStyle='#1c1024'; c.beginPath(); c.arc(0,-20,1.6,0,TAU); c.fill();
  c.beginPath(); c.ellipse(0,0,25,6,0,0,TAU); fillOl(c, FL?'#fff':'#1c1024',2.4);
  c.restore();
  c.strokeStyle='#f2efe6'; c.lineWidth=3.4; c.lineCap='round'; c.beginPath(); c.moveTo(-17,-42); c.quadraticCurveTo(-9,-46,-3,-42); c.moveTo(17,-42); c.quadraticCurveTo(9,-46,3,-42); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(-8,-33,4.6,3.6,0,0,TAU); c.fill(); ol(c,1.6); c.stroke(); c.fillStyle=FL?'#fff':'#2a1020'; c.beginPath(); c.arc(-7.4,-33,2.1,0,TAU); c.fill();
  drawGlow(c,8,-33,10,'#ffd76a',0.9); c.fillStyle='#2a1020'; c.beginPath(); c.arc(8,-33,5.4,0,TAU); c.fill(); c.strokeStyle='#ffd76a'; c.lineWidth=1.8; c.beginPath(); c.arc(8,-33,5.4,0,TAU); c.stroke(); c.beginPath(); c.moveTo(8,-33); c.lineTo(8,-37); c.moveTo(8,-33); c.lineTo(11,-32); c.stroke();
  c.strokeStyle='#f2efe6'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(0,-21); c.quadraticCurveTo(-12,-16,-24,-23); c.moveTo(0,-21); c.quadraticCurveTo(12,-16,24,-23); c.stroke();
  c.strokeStyle='rgba(16,8,10,.5)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(0,-21); c.quadraticCurveTo(-12,-16,-24,-23); c.moveTo(0,-21); c.quadraticCurveTo(12,-16,24,-23); c.stroke();
  c.strokeStyle='#3a1818'; c.lineWidth=2; c.beginPath(); c.moveTo(-6,-15); c.quadraticCurveTo(0,-12,6,-15); c.stroke();
  c.strokeStyle='#160a0c'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(46,44); c.quadraticCurveTo(72,10+Math.sin(t*3)*6,88,-6+Math.sin(t*3+1)*8); c.stroke();
  c.strokeStyle=FL?'#fff':'#e8dcc0'; c.lineWidth=2.4; c.beginPath(); c.moveTo(46,44); c.quadraticCurveTo(72,10+Math.sin(t*3)*6,88,-6+Math.sin(t*3+1)*8); c.stroke();
  if(p2||ph){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.55+0.25*Math.sin(t*6); c.strokeStyle=ph?'#a98cff':'#ff5a7a'; c.lineWidth=3; c.beginPath(); c.arc(0,-6,98+Math.sin(t*16)*3,0,TAU); c.stroke(); c.restore(); }
  if(tele){ c.strokeStyle='rgba(255,235,170,.85)'; c.lineWidth=3; c.beginPath(); c.arc(0,-26,92+Math.sin(t*20)*2,0,TAU); c.stroke(); }
  c.restore();
}
function drawBolt(c,bl,t){
  const x=LANES[bl.lane], y=bl.y;
  if(bl.shape==='mirror'){ drawGlow(c,x,y,22,'#9fe0ff',0.9); c.save(); c.translate(x,y); c.rotate(t*5); c.fillStyle='#dff4ff'; c.beginPath(); c.moveTo(0,-15); c.lineTo(9,0); c.lineTo(0,15); c.lineTo(-9,0); c.closePath(); c.fill(); ol(c,2.2); c.stroke(); c.restore(); }
  else if(bl.shape==='weight'){ drawGlow(c,x,y,18,'#ffb35c',0.7); c.save(); c.translate(x,y); c.fillStyle='#3a2620'; c.beginPath(); c.moveTo(-9,-12); c.lineTo(9,-12); c.lineTo(12,4); c.lineTo(6,12); c.lineTo(-6,12); c.lineTo(-12,4); c.closePath(); c.fill(); ol(c,2.4); c.stroke(); c.strokeStyle='#ffd76a'; c.lineWidth=2.4; c.beginPath(); c.arc(0,-17,5,0,TAU); c.stroke(); c.restore(); }
  else if(bl.shape==='bell'){ drawGlow(c,x,y,26,'#ffd76a',0.8); c.save(); c.translate(x,y); c.strokeStyle='#ffe6a8'; c.lineWidth=5; c.beginPath(); c.arc(0,0,17+Math.sin(t*16)*2,0,TAU); c.stroke(); c.strokeStyle='#ffd76a'; c.lineWidth=2; c.beginPath(); c.arc(0,0,11,0,TAU); c.stroke(); c.fillStyle='#fff3c8'; c.beginPath(); c.arc(0,-4,4,0,TAU); c.fill(); c.restore(); }
  else { drawGlow(c,x,y,24,'#ff8a3c',0.9); c.save(); c.translate(x,y); c.fillStyle='#ff8a3c'; c.beginPath(); c.moveTo(0,-16-Math.sin(t*14)*3); c.quadraticCurveTo(11,-2,7,9); c.quadraticCurveTo(0,15,-7,9); c.quadraticCurveTo(-11,-2,0,-16-Math.sin(t*14)*3); c.fill(); c.fillStyle='#ffe6a8'; c.beginPath(); c.arc(0,3,5,0,TAU); c.fill(); c.restore(); }
}
/* ----- 필살기 무대 암전 컷인 ----- */
function drawCutin(c,t,R){
  const total=1.25, k=clamp(1-R.cutin/total,0,1);
  c.save();
  c.fillStyle='rgba(6,2,6,'+(0.68*Math.sin(Math.min(1,k*1.25)*Math.PI)+0.14).toFixed(3)+')'; c.fillRect(0,0,W,H);
  c.save(); c.globalCompositeOperation='lighter'; const gr=c.createLinearGradient(195,0,195,650); gr.addColorStop(0,'rgba(255,230,170,.46)'); gr.addColorStop(1,'rgba(255,200,120,0)');
  c.fillStyle=gr; c.beginPath(); c.moveTo(172,0); c.lineTo(218,0); c.lineTo(312,650); c.lineTo(78,650); c.closePath(); c.fill(); c.restore();
  c.save(); c.translate(195,470); c.rotate(k*2.4); c.globalCompositeOperation='lighter';
  for(let i=0;i<12;i++){ c.rotate(TAU/12); c.fillStyle='rgba(255,215,120,.12)'; c.beginPath(); c.moveTo(0,0); c.lineTo(380,-24); c.lineTo(380,24); c.closePath(); c.fill(); }
  c.restore();
  const fake={x:0, face:1, slash:0.24*(1-Math.min(1,k*1.1))+0.001, dodge:0, hurt:0, lane:1, combo:0, walkT:0, moving:0};
  c.save(); c.translate(195,600); c.scale(2.5,2.5); c.translate(0,-(HIT_Y+10)); drawAri(c,fake,t); c.restore();
  const sk=Math.sin(Math.min(1,k*1.15)*Math.PI);
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=sk; c.strokeStyle='#fff6d8'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-20,640-k*420); c.lineTo(410,180-k*420+250); c.stroke(); c.strokeStyle='rgba(255,120,80,.85)'; c.lineWidth=26; c.globalAlpha=sk*0.5; c.stroke(); c.restore();
  const bar=64*Math.sin(Math.min(1,k*3.5)*Math.PI/2);
  c.fillStyle='#0a0408'; c.fillRect(0,0,W,bar); c.fillRect(0,H-bar,W,bar);
  c.textAlign='center'; c.save(); c.translate(W/2,250); c.rotate(-0.06);
  c.font='900 46px Georgia,"Batang",serif'; c.lineWidth=10; c.strokeStyle='#160a0c'; c.lineJoin='round'; c.strokeText('앙코르!',0,0);
  const tg=c.createLinearGradient(0,-34,0,8); tg.addColorStop(0,'#fff6d8'); tg.addColorStop(0.5,'#ffd24a'); tg.addColorStop(1,'#e0692a'); c.fillStyle=tg; c.fillText('앙코르!',0,0); c.restore();
  c.font='900 13px system-ui,sans-serif'; c.lineWidth=4; c.strokeStyle='#160a0c'; c.strokeText('칼날의 마지막 박자',W/2,284); c.fillStyle='#ffe9b0'; c.fillText('칼날의 마지막 박자',W/2,284);
  c.textAlign='left'; c.restore();
}
/* ----- GameSprites 파사드 ----- */
const GameSprites={
  bg(c,t,z,opt){ drawBG(c,t,z,Object.assign({stage:true},opt||{})); },
  stage(c,t,kind){ drawStage(c,t,kind); },
  note(c,n,y,t){ drawNote(c,n,y,t); },
  enemy(c,unit,x,y,t,ph,hit){ drawUnit(c,unit,x,y,t,ph||0,!!hit); },
  bolt(c,bl,t){ drawBolt(c,bl,t); },
  player(c,p,t){ drawAri(c,p,t); },
  mario(c,p,t){ drawMario(c,p,t); },
  boss(c,b,t){ if(b.id===0) drawLumi(c,b,t); else if(b.id===1) drawSera(c,b,t); else if(b.id===2) drawNoa(c,b,t); else drawArgo(c,b,t); },
  portrait(c,who,emo,cx,cy,s,t){ drawPortrait(c,who,emo,cx,cy,s,t); },
  cutin(c,t,R){ drawCutin(c,t,R); }
};
/* window.GameSprites 전역 할당 제거(독립 모듈) */

/* ---------- 초상화 (감정 표정 변화 7종 지원) ---------- */
function pEye(c,x,y,rx,ry,emo,iris,skin){
  c.save();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,TAU); c.fill();
  if(emo==='smile'){ c.strokeStyle='#160a0c'; c.lineWidth=3.2; c.lineCap='round'; c.beginPath(); c.arc(x,y+ry*0.45,rx*0.85,Math.PI*1.15,Math.PI*1.85); c.stroke(); }
  else if(emo==='shock'){ c.fillStyle=iris; c.beginPath(); c.arc(x,y,rx*0.32,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x-rx*0.12,y-ry*0.12,rx*0.14,0,TAU); c.fill(); }
  else {
    const ir=Math.min(rx,ry)*0.72; c.fillStyle=iris; c.beginPath(); c.arc(x,y,ir,0,TAU); c.fill();
    c.fillStyle='#160a0c'; c.beginPath(); c.arc(x,y,ir*0.55,0,TAU); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(x-rx*0.26,y-ry*0.3,rx*0.28,0,TAU); c.fill();
  }
  const lid = emo==='smug'?0.44:(emo==='angry'?0.30:(emo==='sad'?0.38:(emo==='deter'?0.30:0)));
  if(lid>0){ c.fillStyle=skin; c.fillRect(x-rx-1.5,y-ry-1.5,rx*2+3,ry*2*lid+1.5); }
  c.strokeStyle='#160a0c'; c.lineWidth=2.4; c.lineCap='round';
  if(emo!=='smile'){ c.beginPath(); c.ellipse(x,y,rx,ry,0,Math.PI*1.05,Math.PI*1.95); c.stroke(); }
  c.restore();
}
function pBrow(c,x,y,rx,emo,col,side){
  let t=0.06; if(emo==='angry') t=0.42; else if(emo==='sad') t=-0.34; else if(emo==='deter') t=0.2; else if(emo==='shock') t=-0.22; else if(emo==='smug') t=0.12;
  const lift=emo==='shock'?8:((emo==='smug'&&side>0)?5:0);
  const ix=x-side*rx*0.95, ox=x+side*rx*0.95;
  c.strokeStyle=col||'#160a0c'; c.lineWidth=3.6; c.lineCap='round';
  c.beginPath(); c.moveTo(ix, y+t*6-lift); c.lineTo(ox, y-t*6-lift-((emo==='smug'&&side>0)?2:0)); c.stroke();
}
function pMouth(c,emo,y,w){
  c.strokeStyle='#4a1818'; c.lineWidth=3.2; c.lineCap='round'; c.beginPath();
  if(emo==='smile'){ c.fillStyle='#8f1f1a'; c.beginPath(); c.moveTo(-w*0.75,y-2); c.quadraticCurveTo(0,y+12,w*0.75,y-2); c.closePath(); c.fill(); c.stroke(); }
  else if(emo==='angry'){ c.fillStyle='#5a1014'; c.beginPath(); c.moveTo(-w*0.85,y-2); c.quadraticCurveTo(0,y-10,w*0.85,y-2); c.quadraticCurveTo(0,y+9,-w*0.85,y-2); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-w*0.55,y-4,w*1.1,3); }
  else if(emo==='shock'){ c.fillStyle='#3a0c10'; c.beginPath(); c.ellipse(0,y+2,w*0.4,w*0.55,0,0,TAU); c.fill(); c.stroke(); }
  else if(emo==='sad'){ c.moveTo(-w*0.75,y+5); c.quadraticCurveTo(0,y-5,w*0.75,y+5); c.stroke(); }
  else if(emo==='deter'){ c.moveTo(-w*0.75,y); c.lineTo(w*0.75,y); c.stroke(); }
  else if(emo==='smug'){ c.moveTo(-w*0.75,y+2); c.quadraticCurveTo(0,y+4,w*0.8,y-6); c.stroke(); }
  else { c.moveTo(-w*0.45,y); c.quadraticCurveTo(0,y+4,w*0.45,y); c.stroke(); }
}
function pTear(c,x,y){ c.fillStyle='rgba(140,210,255,.85)'; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x-4,y+11,x,y+13); c.quadraticCurveTo(x+4,y+11,x,y); c.fill(); }

function pAri(c,emo,t){
  const skin='#fbe1c6';
  // 뒷머리
  c.fillStyle='#232a4a'; c.beginPath(); c.moveTo(-52,-28); c.quadraticCurveTo(-64,-92,0,-100); c.quadraticCurveTo(64,-92,52,-28); c.quadraticCurveTo(60,26,34,52); c.lineTo(20,30); c.quadraticCurveTo(40,-4,36,-30); c.lineTo(-36,-30); c.quadraticCurveTo(-40,-4,-20,30); c.lineTo(-34,52); c.quadraticCurveTo(-60,26,-52,-28); c.closePath(); c.fill(); ol(c,3); c.stroke();
  // 어깨 · 붉은 무대 의상
  c.beginPath(); c.moveTo(-72,108); c.quadraticCurveTo(-70,56,-32,46); c.lineTo(32,46); c.quadraticCurveTo(70,56,72,108); c.closePath(); fillOl(c, lgrad(c,0,46,0,108,[[0,'#e03a2e'],[1,'#8f1a16']]),3.2);
  c.fillStyle='#f6e7c8'; c.beginPath(); c.moveTo(-30,48); c.lineTo(-8,48); c.lineTo(-18,96); c.closePath(); c.fill(); ol(c,2); c.stroke();
  c.beginPath(); c.moveTo(30,48); c.lineTo(8,48); c.lineTo(18,96); c.closePath(); c.fill(); ol(c,2); c.stroke();
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*50,54,16,8,s*0.3,0,TAU); fillOl(c,'#ffd24a',2.6); }
  c.fillStyle=skin; c.fillRect(-10,18,20,28); ol(c,2.4); c.strokeRect(-10,18,20,28);
  for(let k=-3;k<=3;k++){ c.beginPath(); c.arc(k*11,44+(k%2?3:0),11,0,TAU); fillOl(c,'#f6e7c8',2.4); }
  // 얼굴
  c.beginPath(); c.ellipse(0,-24,40,44,0,0,TAU); fillOl(c, skin, 3.2);
  // 앞머리
  c.fillStyle='#232a4a'; c.beginPath(); c.moveTo(-44,-36); c.quadraticCurveTo(-40,-76,2,-76); c.quadraticCurveTo(44,-76,44,-32); c.quadraticCurveTo(34,-46,24,-48); c.quadraticCurveTo(16,-30,4,-42); c.quadraticCurveTo(-8,-30,-16,-46); c.quadraticCurveTo(-30,-38,-44,-36); c.closePath(); c.fill(); ol(c,3); c.stroke();
  c.fillStyle='#e2372f'; c.beginPath(); c.moveTo(-30,-70); c.quadraticCurveTo(-22,-56,-18,-44); c.quadraticCurveTo(-28,-52,-36,-62); c.closePath(); c.fill();
  // 볼터치
  c.fillStyle='rgba(224,104,90,.34)'; c.beginPath(); c.ellipse(-24,-8,9,5,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(24,-8,9,5,0,0,TAU); c.fill();
  pEye(c,-17,-24,10,12,emo,'#c22e28',skin); pEye(c,17,-24,10,12,emo,'#c22e28',skin);
  pBrow(c,-17,-42,11,emo,'#232a4a',-1); pBrow(c,17,-42,11,emo,'#232a4a',1);
  c.strokeStyle='rgba(160,90,70,.7)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-1,-12); c.lineTo(2,-8); c.stroke();
  pMouth(c,emo,0,10);
  if(emo==='sad') pTear(c,-27,-10);
  // 모자 & 깃털
  c.save(); c.translate(-10,-74); c.rotate(-0.22);
  c.fillStyle='#c9281f'; c.beginPath(); c.ellipse(0,0,32,7,0,0,TAU); c.fill(); ol(c,2.8); c.stroke();
  c.beginPath(); c.moveTo(-20,-2); c.quadraticCurveTo(-18,-26,0,-26); c.quadraticCurveTo(18,-26,20,-2); c.closePath(); c.fill(); ol(c,3); c.stroke();
  c.strokeStyle='#ffd24a'; c.lineWidth=3.4; c.beginPath(); c.moveTo(-19,-8); c.quadraticCurveTo(0,-13,19,-8); c.stroke();
  c.restore();
  const wv=Math.sin(t*3)*0.08+(emo==='angry'||emo==='deter'?-0.1:0)+(emo==='sad'||emo==='shock'?0.22:0);
  c.save(); c.translate(-24,-92); c.rotate(-0.5+wv);
  c.beginPath(); c.moveTo(0,0); c.bezierCurveTo(-8,-26,-30,-48,-58,-44); c.bezierCurveTo(-40,-30,-20,-12,-2,6); c.closePath(); fillOl(c,'#e2372f',3);
  c.beginPath(); c.moveTo(-42,-46); c.bezierCurveTo(-49,-46,-55,-45,-58,-44); c.bezierCurveTo(-52,-40,-47,-39,-40,-40); c.closePath(); c.fillStyle='#f6e7c8'; c.fill();
  c.strokeStyle='rgba(255,228,196,.9)'; c.lineWidth=1.8; c.beginPath(); c.moveTo(-2,2); c.bezierCurveTo(-16,-12,-34,-30,-52,-42); c.stroke();
  c.restore();
}
function pMario(c,emo,t){
  // 마리오네트 조종봉 + 줄
  c.strokeStyle='rgba(243,226,189,.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(-34,-104); c.lineTo(-16,-64); c.moveTo(34,-104); c.lineTo(16,-64); c.moveTo(-34,-104); c.lineTo(-18,-8); c.moveTo(34,-104); c.lineTo(18,-8); c.stroke();
  c.strokeStyle='#e8dcc0'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-42,-104); c.lineTo(42,-104); c.stroke(); ol(c,2.4); c.stroke();
  // 나무 재킷 어깨
  c.beginPath(); c.moveTo(-66,108); c.quadraticCurveTo(-64,58,-28,48); c.lineTo(28,48); c.quadraticCurveTo(64,58,66,108); c.closePath(); fillOl(c, lgrad(c,0,48,0,108,[[0,'#b4763a'],[1,'#7a4a20']]),3.2);
  for(const s of [-1,1]){ c.fillStyle='#ffd76a'; c.beginPath(); c.arc(s*34,62,5,0,TAU); c.fill(); ol(c,2); c.stroke(); }
  c.fillStyle='#c0392b'; c.beginPath(); c.moveTo(0,52); c.lineTo(-26,40); c.lineTo(-26,64); c.closePath(); c.fill(); ol(c,2.4); c.stroke();
  c.beginPath(); c.moveTo(0,52); c.lineTo(26,40); c.lineTo(26,64); c.closePath(); c.fill(); ol(c,2.4); c.stroke();
  c.beginPath(); c.arc(0,52,6,0,TAU); fillOl(c,'#e0312a',2);
  c.strokeStyle='#7a4a20'; c.lineWidth=3; for(let k=0;k<3;k++){ c.beginPath(); c.ellipse(0,30+k*6,9,3,0,0,TAU); c.stroke(); }
  // 나무 머리
  rr(c,-42,-52,84,80,22); fillOl(c, lgrad(c,-42,-52,42,28,[[0,'#e8b06a'],[1,'#a86c34']]),3.4);
  c.strokeStyle='rgba(90,50,20,.35)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-36,-30); c.quadraticCurveTo(-30,-34,-22,-30); c.moveTo(28,-44); c.quadraticCurveTo(34,-40,36,-32); c.moveTo(-34,8); c.quadraticCurveTo(-24,4,-16,8); c.stroke();
  c.fillStyle='#4a2a12'; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*40,-46); c.quadraticCurveTo(s*56,-36,s*44,-22); c.quadraticCurveTo(s*38,-32,s*34,-44); c.closePath(); c.fill(); ol(c,2.4); c.stroke(); }
  c.save(); c.translate(14,-52); c.rotate(0.14);
  c.fillStyle='#3a2010'; c.beginPath(); c.ellipse(0,0,26,6,0,0,TAU); c.fill(); ol(c,2.4); c.stroke();
  rr(c,-14,-20,28,20,6); c.fill(); ol(c,2.4); c.stroke(); c.fillStyle='#c0392b'; c.fillRect(-14,-7,28,5); c.restore();
  c.fillStyle='rgba(224,96,80,.65)'; c.beginPath(); c.arc(-28,-4,8,0,TAU); c.fill(); c.beginPath(); c.arc(28,-4,8,0,TAU); c.fill();
  // 왼쪽 눈: 둥근 단추눈 / 오른쪽 눈: 금 간 X 단추
  c.fillStyle='#fff8e8'; c.beginPath(); c.arc(-15,-22,10,0,TAU); c.fill(); ol(c,2.4); c.stroke();
  if(emo==='smile'){ c.strokeStyle='#160a0c'; c.lineWidth=3; c.beginPath(); c.arc(-15,-18,7,Math.PI*1.15,Math.PI*1.85); c.stroke(); }
  else if(emo==='shock'){ c.fillStyle='#2a1408'; c.beginPath(); c.arc(-15,-22,3.2,0,TAU); c.fill(); }
  else { c.fillStyle='#2a1408'; c.beginPath(); c.arc(-14,-22,4.6,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-16,-24,1.6,0,TAU); c.fill(); }
  c.fillStyle='#2a1408'; c.beginPath(); c.arc(15,-22,10,0,TAU); c.fill(); ol(c,2.4); c.stroke();
  c.strokeStyle='#e8dcc0'; c.lineWidth=2.8; c.beginPath(); c.moveTo(10,-27); c.lineTo(20,-17); c.moveTo(20,-27); c.lineTo(10,-17); c.stroke();
  pBrow(c,-15,-38,10,emo,'#4a2a12',-1); pBrow(c,15,-38,10,emo,'#4a2a12',1);
  c.fillStyle='#b4763a'; c.beginPath(); c.ellipse(0,-8,7,6,0,0,TAU); c.fill(); ol(c,2); c.stroke();
  // 경첩 턱
  const jaw=emo==='shock'?10:(emo==='angry'?8:(emo==='smile'?4:0));
  c.fillStyle=(emo==='angry'||emo==='shock')?'#3a0c10':'#e8dcc0';
  rr(c,-20,4+jaw,40,14,5); c.fill(); ol(c,2.4); c.stroke();
  if(emo==='angry'||emo==='shock'){ c.fillStyle='#fff8e8'; c.fillRect(-14,5+jaw,28,3.4); }
  else { c.strokeStyle='#4a1818'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-12,10+jaw); c.quadraticCurveTo(0,15+jaw,12,10+jaw); c.stroke(); }
  for(const s of [-1,1]){ c.fillStyle='#ffd76a'; c.beginPath(); c.arc(s*22,10+jaw*0.4,3.2,0,TAU); c.fill(); ol(c,1.6); c.stroke(); }
  if(emo==='sad') pTear(c,-25,-10);
}
function pLumi(c,emo,t){
  const white='#f8efe0';
  c.beginPath(); c.moveTo(-66,108); c.quadraticCurveTo(-64,54,-30,44); c.lineTo(30,44); c.quadraticCurveTo(64,54,66,108); c.closePath(); fillOl(c, lgrad(c,0,44,0,108,[[0,'#ff9a3c'],[1,'#c0392b']]),3.2);
  c.fillStyle='#ffd24a'; for(const d of [[-28,74],[0,90],[28,74]]){ c.beginPath(); c.moveTo(d[0],d[1]-12); c.lineTo(d[0]+11,d[1]); c.lineTo(d[0],d[1]+12); c.lineTo(d[0]-11,d[1]); c.closePath(); c.fill(); ol(c,2); c.stroke(); }
  for(let k=-3;k<=3;k++){ c.beginPath(); c.arc(k*13,42+(k%2?4:0),13,0,TAU); fillOl(c, (k%2)?'#ffd24a':'#c0392b', 2.4); }
  for(const s of [-1,1]){ for(let k=0;k<2;k++){ const fh=24+Math.sin(t*6+k+s)*6; c.fillStyle=k?'rgba(255,200,90,.55)':'rgba(255,120,40,.55)'; c.beginPath(); c.moveTo(s*(44+k*10),58); c.quadraticCurveTo(s*(58+k*8)-6,58-fh*0.6, s*(50+k*8),58-fh); c.quadraticCurveTo(s*(64+k*8),58-fh*0.4, s*(58+k*10),58); c.closePath(); c.fill(); } }
  c.beginPath(); c.arc(0,-22,42,0,TAU); fillOl(c, white, 3.2);
  c.fillStyle='#c0392b'; c.beginPath(); c.moveTo(-26,-46); c.lineTo(-12,-34); c.lineTo(-26,-22); c.lineTo(-40,-34); c.closePath(); c.fill();
  c.fillStyle='#2f8f8f'; c.beginPath(); c.moveTo(26,-46); c.lineTo(12,-34); c.lineTo(26,-22); c.lineTo(40,-34); c.closePath(); c.fill();
  pEye(c,-22,-34,9,10,emo,'#ff9a2a',white); pEye(c,22,-34,9,10,emo,'#ff9a2a',white);
  pBrow(c,-22,-50,10,emo,'#8f1f1a',-1); pBrow(c,22,-50,10,emo,'#8f1f1a',1);
  c.fillStyle='#e0312a'; c.beginPath(); c.arc(0,-20,12,0,TAU); c.fill(); ol(c,2.8); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.arc(-4,-24,3.4,0,TAU); c.fill();
  if(emo==='smile'||emo==='smug'){ c.fillStyle='#5a1014'; c.beginPath(); c.moveTo(-26,2); c.quadraticCurveTo(0,26,26,2); c.closePath(); c.fill(); ol(c,2.8); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-20,4); c.lineTo(20,4); c.lineTo(16,10); c.lineTo(-16,10); c.closePath(); c.fill(); }
  else if(emo==='angry'){ c.fillStyle='#5a1014'; c.beginPath(); c.moveTo(-24,10); c.quadraticCurveTo(0,-2,24,10); c.quadraticCurveTo(0,24,-24,10); c.closePath(); c.fill(); ol(c,2.8); c.stroke(); c.fillStyle='#fff'; c.fillRect(-18,6,36,4); }
  else pMouth(c,emo,6,16);
  c.fillStyle='#c0392b'; c.beginPath(); c.ellipse(-32,-6,7,4,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(32,-6,7,4,0,0,TAU); c.fill();
  c.beginPath(); c.moveTo(-36,-54); c.quadraticCurveTo(-70,-108,-84,-64); c.quadraticCurveTo(-62,-70,-30,-46); c.closePath(); fillOl(c,'#c0392b',3.2);
  c.beginPath(); c.moveTo(36,-54); c.quadraticCurveTo(70,-108,84,-64); c.quadraticCurveTo(62,-70,30,-46); c.closePath(); fillOl(c,'#ffd24a',3.2);
  c.fillStyle='#f8efe0'; c.beginPath(); c.arc(-84,-62,8,0,TAU); c.fill(); ol(c,2.6); c.stroke(); c.beginPath(); c.arc(84,-62,8,0,TAU); c.fill(); ol(c,2.6); c.stroke();
  c.beginPath(); c.moveTo(-34,-52); c.quadraticCurveTo(0,-70,34,-52); c.quadraticCurveTo(0,-60,-34,-52); c.closePath(); fillOl(c,'#ffd24a',2.6);
  for(let i=0;i<4;i++){ const sx=Math.sin(t*2+i*1.9)*70, sy=-40-Math.abs(Math.cos(t*2.4+i))*40; drawGlow(c,sx,sy,9,'#ffb14a',0.6); }
}
function pSera(c,emo,t){
  const skin='#eef6fd';
  c.fillStyle='#dbeefa'; c.beginPath(); c.ellipse(0,-26,74,84,0,0,TAU); c.fill(); ol(c,3.4); c.stroke();
  const gl=lgrad(c,-64,-100,64,48,[[0,'#e6f6ff'],[0.45,'#7fb8e8'],[1,'#274a8a']]); c.fillStyle=gl; c.beginPath(); c.ellipse(0,-26,64,74,0,0,TAU); c.fill(); ol(c,2.2); c.stroke();
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-42,-72); c.lineTo(-16,-96); c.moveTo(30,-8); c.lineTo(48,-32); c.stroke();
  c.strokeStyle='rgba(10,20,40,.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(-18,-64); c.lineTo(-4,-30); c.lineTo(-16,-8); c.moveTo(-4,-30); c.lineTo(20,-22); c.stroke();
  c.beginPath(); c.moveTo(-70,108); c.quadraticCurveTo(-64,56,-28,46); c.lineTo(28,46); c.quadraticCurveTo(64,56,70,108); c.closePath(); fillOl(c, lgrad(c,0,46,0,108,[[0,'#3f6fc0'],[1,'#1b2f5e']]),3.2);
  c.fillStyle=hexA('#cfeaff',0.75); for(const d of [[-30,80],[0,92],[30,80]]){ c.beginPath(); c.moveTo(d[0],d[1]-10); c.lineTo(d[0]+9,d[1]); c.lineTo(d[0],d[1]+10); c.lineTo(d[0]-9,d[1]); c.closePath(); c.fill(); }
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*12,50); c.quadraticCurveTo(s*54,38,s*64,4); c.quadraticCurveTo(s*38,18,s*14,36); c.closePath(); fillOl(c,'#dbeefa',2.8); }
  c.fillStyle='#a9c9e6'; c.beginPath(); c.moveTo(-50,-40); c.quadraticCurveTo(-62,-106,0,-108); c.quadraticCurveTo(62,-106,50,-40); c.lineTo(46,10); c.quadraticCurveTo(60,48,40,84); c.lineTo(28,56); c.quadraticCurveTo(40,20,36,-26); c.lineTo(-36,-26); c.quadraticCurveTo(-40,20,-28,56); c.lineTo(-40,84); c.quadraticCurveTo(-60,48,-46,10); c.closePath(); c.fill(); ol(c,3); c.stroke();
  c.fillStyle=skin; c.fillRect(-10,22,20,26); ol(c,2.4); c.strokeRect(-10,22,20,26);
  c.beginPath(); c.ellipse(0,-22,37,42,0,0,TAU); fillOl(c, skin, 3.2);
  c.fillStyle='#a9c9e6'; c.beginPath(); c.moveTo(-38,-32); c.quadraticCurveTo(-36,-74,0,-76); c.quadraticCurveTo(36,-74,38,-32); c.lineTo(32,-30); c.quadraticCurveTo(26,-52,12,-56); c.quadraticCurveTo(2,-44,-10,-56); c.quadraticCurveTo(-26,-52,-32,-30); c.closePath(); c.fill(); ol(c,2.8); c.stroke();
  for(let k=-2;k<=2;k++){ c.save(); c.translate(k*15,-70); c.rotate(k*0.17); c.fillStyle=hexA('#dff4ff',0.96); c.beginPath(); c.moveTo(0,-30-(2-Math.abs(k))*6); c.lineTo(9,4); c.lineTo(0,10); c.lineTo(-9,4); c.closePath(); c.fill(); ol(c,2.6); c.stroke(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=2; c.beginPath(); c.moveTo(-2,-6); c.lineTo(-2,-20); c.stroke(); c.restore(); }
  pEye(c,-16,-24,10,11,emo,'#3f7fd4',skin); pEye(c,16,-24,10,11,emo,'#3f7fd4',skin);
  pBrow(c,-16,-42,11,emo,'#5a7ab0',-1); pBrow(c,16,-42,11,emo,'#5a7ab0',1);
  c.strokeStyle='#4f6fb8'; c.lineWidth=3.2; c.lineCap='round'; c.beginPath();
  if(emo==='smile'){ c.arc(0,-6,10,0.25,Math.PI-0.25); c.stroke(); }
  else if(emo==='smug'){ c.moveTo(-9,-2); c.quadraticCurveTo(0,-1,10,-9); c.stroke(); }
  else if(emo==='angry'){ c.fillStyle='#2a3558'; c.beginPath(); c.moveTo(-11,-4); c.quadraticCurveTo(0,-10,11,-4); c.quadraticCurveTo(0,8,-11,-4); c.closePath(); c.fill(); c.stroke(); }
  else if(emo==='shock'){ c.fillStyle='#2a3558'; c.beginPath(); c.ellipse(0,-1,6,8,0,0,TAU); c.fill(); c.stroke(); }
  else if(emo==='sad'){ c.moveTo(-9,-2); c.quadraticCurveTo(0,-7,9,-2); c.stroke(); }
  else if(emo==='deter'){ c.moveTo(-8,-3); c.lineTo(8,-3); c.stroke(); }
  else { c.moveTo(-6,-3); c.quadraticCurveTo(0,-5,6,-3); c.stroke(); }
  c.fillStyle='rgba(143,220,255,.35)'; c.beginPath(); c.ellipse(-26,-8,8,5,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(26,-8,8,5,0,0,TAU); c.fill();
  c.save(); c.translate(48,10); c.rotate(0.4); c.fillStyle=hexA('#dff4ff',0.9); c.beginPath(); c.moveTo(0,-12); c.lineTo(6,0); c.lineTo(0,12); c.lineTo(-6,0); c.closePath(); c.fill(); ol(c,2.2); c.stroke(); c.restore();
  if(emo==='sad'){ c.fillStyle='rgba(190,235,255,.9)'; c.beginPath(); c.moveTo(-26,-6); c.quadraticCurveTo(-30,5,-26,7); c.quadraticCurveTo(-22,5,-26,-6); c.fill(); }
  for(let i=0;i<3;i++){ const gx=[-64,66,52][i], gy=[-60,-70,40][i], s=0.5+0.5*Math.sin(t*2+i*2); drawGlow(c,gx,gy,10*s+3,'#dff4ff',0.7*s); }
}
function pNoa(c,emo,t){
  const skin='#f0c79a';
  c.strokeStyle='rgba(243,226,189,.6)'; c.lineWidth=3; c.beginPath(); c.moveTo(-56,-108); c.lineTo(-44,66); c.lineTo(44,66); c.lineTo(56,-108); c.stroke();
  c.strokeStyle='#ffd76a'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-52,70); c.lineTo(52,70); c.stroke(); ol(c,2.4); c.stroke();
  c.beginPath(); c.moveTo(-78,108); c.quadraticCurveTo(-72,38,-30,38); c.lineTo(30,38); c.quadraticCurveTo(72,38,78,108); c.closePath(); fillOl(c, lgrad(c,0,38,0,108,[[0,'#7a4fc0'],[1,'#3d2066']]),3.2);
  c.fillStyle='#8f2150'; c.beginPath(); c.moveTo(-30,38); c.lineTo(-8,38); c.lineTo(-26,96); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
  c.beginPath(); c.moveTo(30,38); c.lineTo(8,38); c.lineTo(26,96); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
  c.fillStyle='#ffd76a'; for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*52,46,17,8,s*0.3,0,TAU); c.fill(); ol(c,2.4); c.stroke(); for(let k=0;k<4;k++) c.fillRect(s*(40+k*7)-1,52,2.6,10); }
  c.beginPath(); c.arc(0,62,7,0,TAU); c.fill(); ol(c,2.2); c.stroke();
  c.fillStyle=skin; c.fillRect(-10,16,20,28); ol(c,2.4); c.strokeRect(-10,16,20,28);
  c.beginPath(); c.ellipse(0,-24,36,40,0,0,TAU); fillOl(c, skin, 3.2);
  c.fillStyle='#241a30'; c.beginPath(); c.moveTo(-36,-34); c.quadraticCurveTo(-36,-76,6,-78); c.quadraticCurveTo(44,-78,38,-36); c.quadraticCurveTo(20,-52,2,-48); c.quadraticCurveTo(-14,-44,-36,-34); c.closePath(); c.fill(); ol(c,2.8); c.stroke();
  c.save(); c.translate(-22,-66); c.rotate(-0.2);
  c.fillStyle='#2a1a44'; rr(c,-30,-52,60,48,8); c.fill(); ol(c,3.2); c.stroke();
  c.fillStyle='#ffd76a'; c.fillRect(-30,-24,60,10); c.fillStyle='#c0392b'; c.fillRect(-30,-24,60,3);
  c.beginPath(); c.ellipse(0,0,44,10,0,0,TAU); fillOl(c,'#2a1a44',3);
  c.restore();
  pEye(c,-15,-26,9,10,emo,'#5a3418',skin);
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(16,-26,10,11,0,0,TAU); c.fill(); ol(c,2.2); c.stroke();
  if(emo==='shock'){ c.fillStyle='#5a3418'; c.beginPath(); c.arc(16,-26,3.2,0,TAU); c.fill(); }
  else { c.fillStyle='#5a3418'; c.beginPath(); c.arc(15.4,-26,5.2,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(13.6,-28,1.8,0,TAU); c.fill(); }
  c.strokeStyle='#ffd76a'; c.lineWidth=3.4; c.beginPath(); c.arc(16,-26,14,0,TAU); c.stroke(); ol(c,1.4); c.stroke();
  drawGlow(c,16,-26,14,'#ffe9a0',0.5);
  c.strokeStyle='#ffd76a'; c.lineWidth=2; c.beginPath(); c.moveTo(28,-18); c.quadraticCurveTo(46,-4,44,26); c.stroke();
  pBrow(c,-15,-44,11,emo,'#241a30',-1); pBrow(c,16,-45,11,emo,'#241a30',1);
  c.strokeStyle='#241a30'; c.lineWidth=5.5; c.lineCap='round'; c.beginPath(); c.moveTo(0,-8); c.quadraticCurveTo(-16,-2,-34,-12); c.moveTo(0,-8); c.quadraticCurveTo(16,-2,34,-12); c.stroke();
  c.fillStyle='#241a30'; c.beginPath(); c.arc(-35,-12,3,0,TAU); c.fill(); c.beginPath(); c.arc(35,-12,3,0,TAU); c.fill();
  c.beginPath(); c.moveTo(-6,12); c.quadraticCurveTo(0,28,6,12); c.closePath(); c.fillStyle='#241a30'; c.fill();
  if(emo==='shock'){ c.fillStyle='#3a0c10'; c.beginPath(); c.ellipse(0,9,6,7,0,0,TAU); c.fill(); }
  else if(emo==='smug'){ c.strokeStyle='#4a1818'; c.lineWidth=2.8; c.beginPath(); c.moveTo(-8,9); c.quadraticCurveTo(2,11,10,3); c.stroke(); }
  else if(emo==='angry'){ c.fillStyle='#3a0c10'; c.beginPath(); c.moveTo(-10,5); c.quadraticCurveTo(0,13,10,5); c.quadraticCurveTo(0,3,-10,5); c.fill(); }
  else pMouth(c,emo,9,9);
  c.fillStyle='rgba(224,104,90,.25)'; c.beginPath(); c.ellipse(-22,-10,8,5,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(22,-10,8,5,0,0,TAU); c.fill();
  if(emo==='sad') pTear(c,-25,-8);
}
function pArgo(c,emo,t){
  const skin='#efd4b4';
  c.save(); c.translate(0,-22);
  c.strokeStyle='#ffd76a'; c.lineWidth=8; c.beginPath(); c.arc(0,0,86,0,TAU); c.stroke(); ol(c,2.4); c.stroke();
  c.fillStyle='rgba(241,228,196,.22)'; c.beginPath(); c.arc(0,0,82,0,TAU); c.fill();
  for(let i=0;i<12;i++){ const a=i/12*TAU; c.strokeStyle=hexA('#ffe6a8',0.8); c.lineWidth=(i%3===0)?4.5:2.2; c.beginPath(); c.moveTo(Math.cos(a)*70,Math.sin(a)*70); c.lineTo(Math.cos(a)*80,Math.sin(a)*80); c.stroke(); }
  drawClockHand(c,0,0,354,56,'#ffe6a8',4.4); drawClockHand(c,0,0,359.5,40,'#fff3c8',5.6);
  c.fillStyle='#2a1020'; c.beginPath(); c.arc(0,0,7,0,TAU); c.fill(); c.fillStyle='#ffd76a'; c.beginPath(); c.arc(0,0,4,0,TAU); c.fill();
  c.restore();
  c.beginPath(); c.moveTo(-84,108); c.quadraticCurveTo(-78,42,-34,36); c.lineTo(34,36); c.quadraticCurveTo(78,42,84,108); c.closePath(); fillOl(c, lgrad(c,0,36,0,108,[[0,'#a3264e'],[1,'#4d1236']]),3.4);
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*56,44,20,9,s*0.28,0,TAU); fillOl(c,'#ffd76a',2.8); for(let k=0;k<5;k++){ c.fillStyle='#ffd76a'; c.fillRect(s*(42+k*6)-1.2,50,2.6,13); } }
  c.fillStyle='#ffd76a'; c.beginPath(); c.moveTo(-24,38); c.lineTo(0,80); c.lineTo(24,38); c.lineTo(14,38); c.lineTo(0,64); c.lineTo(-14,38); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
  for(const by of [88,101]){ c.fillStyle='#ffd76a'; c.beginPath(); c.arc(0,by,4.2,0,TAU); c.fill(); ol(c,1.8); c.stroke(); }
  c.fillStyle='#f6ead0'; c.beginPath(); c.moveTo(-16,36); c.lineTo(16,36); c.lineTo(9,60); c.lineTo(0,50); c.lineTo(-9,60); c.closePath(); c.fill(); ol(c,2.4); c.stroke();
  c.fillStyle='#e0312a'; c.beginPath(); c.arc(0,46,6.4,0,TAU); c.fill(); ol(c,2.2); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(-2,44,2,0,TAU); c.fill();
  c.fillStyle=skin; c.fillRect(-10,14,20,24); ol(c,2.4); c.strokeRect(-10,14,20,24);
  c.beginPath(); c.ellipse(0,-24,36,40,0,0,TAU); fillOl(c, skin, 3.2);
  c.fillStyle='#f2efe6'; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*34,-52); c.quadraticCurveTo(s*54,-30,s*42,8); c.quadraticCurveTo(s*32,-12,s*28,-42); c.closePath(); c.fill(); ol(c,2.6); c.stroke(); }
  c.save(); c.translate(0,-64);
  c.fillStyle='#1c1024'; rr(c,-30,-56,60,56,8); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#c0392b'; c.fillRect(-30,-22,60,12); c.fillStyle='#ffd76a'; c.fillRect(-30,-22,60,3);
  c.fillStyle='#ffd76a'; c.beginPath(); c.arc(0,-36,12,0,TAU); c.fill(); ol(c,2.4); c.stroke(); c.fillStyle='#1c1024'; c.lineWidth=2.4; c.beginPath(); c.moveTo(0,-36); c.lineTo(0,-44); c.moveTo(0,-36); c.lineTo(6,-34); c.stroke();
  c.beginPath(); c.ellipse(0,0,44,10,0,0,TAU); fillOl(c,'#1c1024',3);
  c.restore();
  c.strokeStyle='#f2efe6'; c.lineWidth=6; c.lineCap='round'; c.beginPath();
  if(emo==='angry'){ c.moveTo(-28,-46); c.lineTo(-8,-40); c.moveTo(28,-46); c.lineTo(8,-40); }
  else if(emo==='sad'){ c.moveTo(-28,-40); c.lineTo(-8,-46); c.moveTo(28,-40); c.lineTo(8,-46); }
  else { c.moveTo(-28,-44); c.quadraticCurveTo(-18,-50,-8,-44); c.moveTo(28,-44); c.quadraticCurveTo(18,-50,8,-44); }
  c.stroke();
  pEye(c,-15,-28,9,10,emo,'#5a3418',skin);
  drawGlow(c,16,-28,16,'#ffd76a',0.75);
  c.fillStyle='#2a1020'; c.beginPath(); c.arc(16,-28,12,0,TAU); c.fill();
  c.strokeStyle='#ffd76a'; c.lineWidth=3; c.beginPath(); c.arc(16,-28,12,0,TAU); c.stroke();
  c.beginPath(); c.moveTo(16,-28); c.lineTo(16,-37); c.moveTo(16,-28); c.lineTo(23,-25); c.stroke();
  c.strokeStyle='#f2efe6'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(0,-8); c.quadraticCurveTo(-20,2,-42,-12); c.moveTo(0,-8); c.quadraticCurveTo(20,2,42,-12); c.stroke();
  c.strokeStyle='rgba(16,8,10,.35)'; c.lineWidth=2; c.beginPath(); c.moveTo(0,-8); c.quadraticCurveTo(-20,2,-42,-12); c.moveTo(0,-8); c.quadraticCurveTo(20,2,42,-12); c.stroke();
  c.fillStyle='#f2efe6'; c.beginPath(); c.arc(-43,-12,4,0,TAU); c.fill(); c.beginPath(); c.arc(43,-12,4,0,TAU); c.fill();
  if(emo==='angry'){ c.fillStyle='#3a0c10'; c.beginPath(); c.moveTo(-14,6); c.quadraticCurveTo(0,16,14,6); c.quadraticCurveTo(0,4,-14,6); c.fill(); }
  else if(emo==='smile'){ c.strokeStyle='#4a1818'; c.lineWidth=3.2; c.beginPath(); c.arc(0,2,13,0.25,Math.PI-0.25); c.stroke(); }
  else if(emo==='shock'){ c.fillStyle='#3a0c10'; c.beginPath(); c.ellipse(0,8,7,9,0,0,TAU); c.fill(); }
  else pMouth(c,emo,6,10);
  if(emo==='sad') pTear(c,-25,-12);
}
function drawPortrait(c,who,emo,cx,cy,s,t){
  const ch=CHARS[who]||CHARS.ari;
  c.save(); c.translate(cx,cy); c.scale(s,s);
  drawGlow(c,0,6,118,ch.color,0.42);
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.5;
  for(let i=0;i<16;i++){ const a=i/16*TAU+t*0.15; c.fillStyle=hexA(ch.color,0.10); c.beginPath(); c.moveTo(Math.cos(a)*42,6+Math.sin(a)*42); c.lineTo(Math.cos(a-0.05)*130,6+Math.sin(a-0.05)*130); c.lineTo(Math.cos(a+0.05)*130,6+Math.sin(a+0.05)*130); c.closePath(); c.fill(); }
  c.restore();
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.45; c.strokeStyle=ch.color; c.lineWidth=3; c.beginPath(); c.arc(0,8,106,0,TAU); c.stroke(); c.restore();
  if(who==='ari') pAri(c,emo,t);
  else if(who==='mario') pMario(c,emo,t);
  else if(who==='lumi') pLumi(c,emo,t);
  else if(who==='sera') pSera(c,emo,t);
  else if(who==='noa') pNoa(c,emo,t);
  else pArgo(c,emo,t);
  c.restore();
}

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
 *  v2.0 독립 모듈 공개 API — window.CircusBladeSpritesV2
 * ========================================================================== */
global.CircusBladeSpritesV2 = {
  VERSION: 'v2.0',
  W: W, H: H, HIT_Y: HIT_Y, LANES: LANES,
  ZONES: ZONES, CHARS: CHARS, WHO_IDS: ['ari', 'mario', 'lumi', 'sera', 'noa', 'argo'],
  EMOS: ['normal', 'smile', 'angry', 'shock', 'sad', 'deter', 'smug'], EMO_NAME: EMO_NAME,
  drawPortrait: drawPortrait,
  drawBG: drawBG, drawStage: drawStage,
  drawAri: drawAri, drawMario: drawMario, drawUnit: drawUnit,
  drawLumi: drawLumi, drawSera: drawSera, drawNoa: drawNoa, drawArgo: drawArgo,
  drawBolt: drawBolt, drawCutin: drawCutin, drawNote: drawNote, drawDodgeNote: drawDodgeNote, drawGoldNote: drawGoldNote,
  setPulse: function(v){ PULSE = Math.max(0, Math.min(1, +v || 0)); }, getPulse: function(){ return PULSE; },
  GameSprites: GameSprites, FX: FX, drawGlow: drawGlow,
  FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, applyFilter: applyFilter,
};

})(typeof window !== 'undefined' ? window : this);
